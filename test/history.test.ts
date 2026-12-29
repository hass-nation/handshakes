import assert from "node:assert/strict";
import { test } from "node:test";
import { blame, influences, unfold } from "../src/history.ts";
import type { Moment } from "../src/history.ts";
import { stories } from "../src/stories.ts";
import { century } from "../src/stories/century.ts";
import { mentalist } from "../src/stories/mentalist.ts";

/** Every way to flip some of these decisions. */
function* subsets(ids: readonly string[]): Generator<Set<string>> {
  for (let bits = 0; bits < 2 ** ids.length; bits++) yield new Set(ids.filter((_, i) => bits & (1 << i)));
}
const title = (story: readonly Moment[], flipped: string[], id: string) => unfold(story, new Set(flipped)).get(id)?.title;

for (const { name, moments } of stories) {
  test(`${name}: changing nothing gives the original`, () => {
    const timeline = unfold(moments, new Set());
    for (const m of moments) assert.equal(timeline.get(m.id), m.kind === "event" ? m.outcomes[0] : m.real, m.id);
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

  test(`${name}: across every possible timeline, each outcome can happen, and only influences matter`, () => {
    const decisions = moments.filter((m) => m.kind === "decision").map((m) => m.id);
    const behind = influences(moments);
    const seen = new Set<unknown>();
    const outcomes = new Map<string, unknown>();
    for (const flipped of subsets(decisions)) {
      for (const [id, outcome] of unfold(moments, flipped)) {
        seen.add(outcome);
        // Same relevant choices, same outcome, whatever else was changed.
        const key = `${id}:${[...behind.get(id)!].filter((d) => flipped.has(d))}`;
        if (!outcomes.has(key)) outcomes.set(key, outcome);
        else if (outcomes.get(key) !== outcome) assert.fail(`${id} depends on something outside its influences`);
      }
    }
    for (const m of moments) {
      for (const o of m.kind === "event" ? m.outcomes : [m.real, m.other]) assert.ok(seen.has(o), `${m.id}: ${o.title}`);
    }
  });

  test(`${name}: blame is always sufficient, and no part of it can be dropped`, () => {
    // The test above shows that the other decisions cannot matter.
    for (const [id, relevant] of influences(moments)) {
      for (const flipped of subsets([...relevant])) {
        const actual = unfold(moments, flipped).get(id);
        const causes = blame(moments, flipped, id);
        assert.equal(unfold(moments, new Set(causes)).get(id), actual);
        for (const c of causes) {
          assert.notEqual(unfold(moments, new Set(causes.filter((x) => x !== c))).get(id), actual);
        }
      }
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

test("if Jane never mocks Red John, there is no show", () => {
  assert.equal(title(mentalist, ["taunt"], "ending"), "Patrick Jane, psychic, is on tour");
  assert.equal(title(mentalist, ["taunt"], "join"), undefined);
});

test("without Lisbon, Red John is never found", () => {
  assert.equal(title(mentalist, ["hardy"], "unmasked"), "Red John is still a smiling face on a wall");
  assert.equal(title(mentalist, ["hardy"], "ending"), "Jane has three graves to visit");
});

test("sparing Red John still leads to the wedding", () => {
  assert.equal(title(mentalist, ["revenge"], "fbi"), undefined);
  assert.equal(title(mentalist, ["revenge"], "ending"), "Jane and Lisbon get married");
});
