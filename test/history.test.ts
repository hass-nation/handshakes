import assert from "node:assert/strict";
import { test } from "node:test";
import { blame, unfold } from "../src/history.ts";
import type { Moment } from "../src/history.ts";
import { stories } from "../src/stories.ts";
import { century } from "../src/stories/century.ts";
import { friends } from "../src/stories/friends.ts";
import { mentalist } from "../src/stories/mentalist.ts";

const title = (story: readonly Moment[], flipped: string[], id: string) => unfold(story, new Set(flipped)).get(id)?.title;

for (const { name, moments } of stories) {
  test(`${name}: changing nothing gives the original`, () => {
    const timeline = unfold(moments, new Set());
    for (const m of moments) {
      const actual = timeline.get(m.id);
      // Hidden moments do not come up. The test below lists them all.
      if (actual) assert.equal(actual, m.kind === "event" ? m.outcomes[0] : m.real, m.id);
    }
  });

  test(`${name}: moments are in order, and only depend on facts set earlier`, () => {
    const known = new Set<string>();
    let year = 0;
    for (const m of moments) {
      assert.ok(m.year >= year, m.id);
      year = m.year;
      const outcomes = m.kind === "event" ? m.outcomes : [m.real, m.other];
      const uses = m.kind === "event" ? m.outcomes.flatMap((o) => [...(o.if ?? []), ...(o.unless ?? [])]) : [...(m.needs ?? []), ...(m.unless ?? [])];
      for (const f of uses) assert.ok(known.has(f), `${m.id} uses unknown fact "${f}"`);
      for (const o of outcomes) for (const f of o.makes ?? []) known.add(f);
    }
  });
}

test("buying Google in 1999 means no ChatGPT in 2022", () => {
  assert.equal(title(century, ["excite"], "transformer"), undefined);
  assert.equal(title(century, ["excite"], "chatgpt"), "Chatbots still cannot chat");
});

test("one turning in Sarajevo reaches the present day", () => {
  assert.equal(title(century, ["sarajevo"], "today"), "This page is a booklet");
  assert.equal(title(century, ["sarajevo"], "petrov"), undefined);
  assert.deepEqual(blame(century, new Set(["sarajevo", "fleming"]), "today"), ["sarajevo"]);
});

test("a decision that never comes up changes nothing", () => {
  assert.deepEqual(unfold(century, new Set(["sarajevo", "petrov"])), unfold(century, new Set(["sarajevo"])));
});

test("only the shows have moments that stay hidden until something changes", () => {
  const hidden = (story: readonly Moment[]) => story.filter((m) => !unfold(story, new Set()).get(m.id)).map((m) => m.id);
  assert.deepEqual(hidden(century), []);
  assert.deepEqual(hidden(friends), ["prom", "ban", "leave", "meddle", "party"]);
  assert.deepEqual(hidden(mentalist), ["clinic", "recruit", "suspect", "letter", "cult", "eyes", "house", "dark", "errand", "visit", "island"]);
});

test("if Jane never mocks Red John, it depends on whom Lisbon calls", () => {
  assert.equal(title(mentalist, ["taunt"], "join"), undefined);
  assert.equal(title(mentalist, ["taunt"], "ending"), "Patrick Jane is home for dinner");
  assert.equal(title(mentalist, ["taunt", "letter"], "ending"), "It happened anyway");
  assert.equal(title(mentalist, ["taunt", "recruit"], "ending"), "Patrick Jane, psychic, is on tour");
});

test("if Lisbon dies, Jane can become Red John", () => {
  assert.equal(title(mentalist, ["hardy", "dark"], "ending"), "Red John is Patrick Jane");
});

test("a decision that never came up is not blamed", () => {
  assert.deepEqual(blame(mentalist, new Set(["taunt", "hardy"]), "offer"), ["taunt"]);
});

test("if Red John takes Charlotte, Jane can find her", () => {
  assert.equal(title(mentalist, ["spare"], "ending"), "Jane and Lisbon get married");
  assert.equal(title(mentalist, ["spare", "eyes"], "ending"), "Charlotte is the bridesmaid");
});

test("without Lisbon, Red John is never found", () => {
  assert.equal(title(mentalist, ["hardy"], "unmasked"), "Red John is still a smiling face on a wall");
  assert.equal(title(mentalist, ["hardy"], "ending"), "Jane has three graves to visit");
});

test("sparing Red John still leads to the wedding", () => {
  assert.equal(title(mentalist, ["revenge"], "fbi"), undefined);
  assert.equal(title(mentalist, ["revenge"], "ending"), "Jane and Lisbon get married");
});

test("if Rachel marries Barry, she can still walk out", () => {
  assert.equal(title(friends, ["barry"], "altar"), undefined);
  assert.equal(title(friends, ["barry"], "ending"), "There is an empty seat on the sofa");
  assert.equal(title(friends, ["barry", "leave"], "ending"), "Rachel gets her first job at thirty");
});

test("without London, Rachel can still bring Monica and Chandler together", () => {
  assert.equal(title(friends, ["london"], "twins"), "Monica opens a restaurant");
  assert.equal(title(friends, ["london", "meddle"], "ending"), "Six friends go out for one last coffee");
});

test("the introductions count choices and endings correctly", () => {
  const words = ["", "", "", "", "", "five", "", "", "", "", "ten", "", "", "", "fourteen", "", "sixteen", "", "eighteen"];
  for (const { lead, moments } of stories.filter((s) => s.id !== "history")) {
    const original = unfold(moments, new Set());
    const decisions = moments.filter((m) => m.kind === "decision");
    const hidden = decisions.filter((m) => !original.get(m.id)).length;
    const last = moments.at(-1)!;
    assert.ok(last.kind === "event");
    for (const n of [decisions.length - hidden, hidden, last.outcomes.length]) assert.ok(words[n] && lead.toLowerCase().includes(words[n]), `${n}: ${lead}`);
  }
});
