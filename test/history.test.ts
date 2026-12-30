import assert from "node:assert/strict";
import { test } from "node:test";
import { answer, blame, choices, endings, picked, unfold } from "../src/history.ts";
import type { Decision, Moment } from "../src/history.ts";
import { momentsIn, stories } from "../src/stories.ts";
import { avengers } from "../src/stories/avengers.ts";
import { breakingBad } from "../src/stories/breaking-bad.ts";
import { century } from "../src/stories/century.ts";
import { friends } from "../src/stories/friends.ts";
import { harryPotter } from "../src/stories/harry-potter.ts";
import { jurassicPark } from "../src/stories/jurassic-park.ts";
import { lionKing } from "../src/stories/lion-king.ts";
import { mentalist } from "../src/stories/mentalist.ts";
import { shrek } from "../src/stories/shrek.ts";
import { starWars } from "../src/stories/star-wars.ts";
import { theOffice } from "../src/stories/the-office.ts";
import { thrones } from "../src/stories/thrones.ts";
import { titanic } from "../src/stories/titanic.ts";
import { samples } from "./walk.ts";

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
      const outcomes = endings(m);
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

test("only the shows and films have moments that stay hidden until something changes", () => {
  const hidden = (story: readonly Moment[]) => story.filter((m) => !unfold(story, new Set()).get(m.id)).map((m) => m.id);
  assert.deepEqual(hidden(century), []);
  assert.deepEqual(hidden(breakingBad), ["patent", "leave"]);
  assert.deepEqual(hidden(thrones), ["mother", "march"]);
  assert.deepEqual(hidden(titanic), ["cheque", "pier"]);
  assert.deepEqual(hidden(starWars), ["tell", "sister"]);
  assert.deepEqual(hidden(harryPotter), ["christmas"]);
  assert.deepEqual(hidden(theOffice), ["roy", "film"]);
  assert.deepEqual(hidden(avengers), ["thor", "photo"]);
  assert.deepEqual(hidden(shrek), ["spa", "sunset"]);
  assert.deepEqual(hidden(lionKing), ["job", "sarabi", "hammock"]);
  assert.deepEqual(hidden(jurassicPark), ["crate", "show"]);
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
  const small = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(" ");
  const words = [...small, "twenty", ...small.slice(1, 10).map((n) => `twenty-${n}`)];
  for (const n of [30, 40]) words.push(...["", ...small.slice(1, 10)].map((x) => `${{ 30: "thirty", 40: "forty" }[n]}${x ? `-${x}` : ""}`));
  for (const { lead, moments } of stories.filter((s) => s.id !== "history")) {
    const original = unfold(moments, new Set());
    const decisions = moments.filter((m) => m.kind === "decision");
    const hidden = decisions.filter((m) => !original.get(m.id)).length;
    const last = moments.at(-1)!;
    assert.ok(last.kind === "event");
    assert.ok(lead.includes(` ${hidden} in all`), `${hidden}: ${lead}`);
    for (const n of [decisions.length - hidden, last.outcomes.length]) assert.ok(words[n] && lead.toLowerCase().includes(` ${words[n]} `) || lead.startsWith(`${words[n]?.[0]?.toUpperCase()}${words[n]?.slice(1)} `), `${n}: ${lead}`);
  }
});

test("if the Titanic hits the iceberg head on, it does not matter who fits on the door", () => {
  assert.equal(title(titanic, ["iceberg"], "sinking"), "The Titanic limps towards New York");
  assert.equal(title(titanic, ["iceberg"], "door"), undefined);
  assert.equal(title(titanic, ["iceberg"], "ending"), "Rose walks off the ship with Jack");
  // The ship meets the iceberg whether or not Jack is on it.
  assert.equal(title(titanic, ["ticket"], "sinking"), "The Titanic sinks");
});

test("one choice early on is enough to keep the peace", () => {
  assert.equal(title(breakingBad, ["job"], "planes"), "Two planes pass each other above Walt's house");
  assert.equal(title(thrones, ["window"], "night"), "The Wall holds");
  assert.equal(title(starWars, ["windu"], "empire"), "The war is over by the end of the week");
});

test("the eras cover every moment once, and each has something to decide", () => {
  for (const story of stories) {
    if (!story.sections) continue;
    const parts = story.sections.map((s) => momentsIn(story, s));
    assert.deepEqual(parts.flat(), story.moments);
    for (const part of parts) assert.ok(part.some((m) => m.kind === "decision"));
  }
});

test("if Halifax makes peace in 1940, the Cold War reaches the Channel", () => {
  assert.equal(title(century, ["halifax"], "eisenhower"), undefined);
  assert.equal(title(century, ["halifax"], "coldwar"), "The Iron Curtain runs down the English Channel");
  assert.equal(title(century, ["halifax"], "wall"), "The ferry to Calais starts again");
  assert.equal(title(century, ["halifax"], "brexit"), "There is no EU to leave");
});

test("a student's licence in 1992 decides what the fastest computers run in 2017", () => {
  assert.equal(title(century, ["torvalds"], "linux"), "Every fast computer runs something different");
  assert.deepEqual(blame(century, new Set(["torvalds", "parks"]), "linux"), ["torvalds"]);
});

test("a third choice can lead somewhere that neither of the others does", () => {
  assert.equal(title(century, ["kennedy~2"], "moon"), "Two people step onto the Moon at the same time");
  assert.deepEqual(blame(century, new Set(["kennedy~2", "salk"]), "moon"), ["kennedy~2"]);
  // Winding up with the same history by a different road is possible too.
  assert.equal(title(century, ["halifax~2"], "wall"), title(century, [], "wall"));
});

test("every decision has at least three choices, each with its own name", () => {
  for (const { name, moments } of stories) {
    for (const m of moments) {
      if (m.kind !== "decision") continue;
      const labels = choices(m).map((c) => c.label);
      assert.ok(labels.length >= 3 && new Set(labels).size === labels.length, `${name}: ${m.id}`);
    }
  }
});

test("no two endings of a story share a title", () => {
  for (const { name, moments } of stories) {
    const titles = endings(moments.at(-1)!).map((o) => o.title);
    assert.equal(new Set(titles).size, titles.length, name);
  }
});

test("a third choice in a show or film can lead somewhere new", () => {
  assert.equal(title(mentalist, ["spare~2"], "ending"), "Charlotte is the bridesmaid");
  assert.equal(title(mentalist, ["hardy", "dark~2"], "ending"), "Jane keeps the seat next to him empty");
  assert.equal(title(titanic, ["door~2"], "ending"), "Jack draws Rose again");
  assert.equal(title(thrones, ["robb~2", "march~2"], "tywin"), "Tywin Lannister is staying with a cousin");
  assert.equal(title(starWars, ["swamp~2"], "strike"), undefined);
  assert.equal(title(theOffice, ["newyork~2"], "ryan"), "Dwight gets the big job");
  assert.equal(title(jurassicPark, ["reboot~2"], "ending"), "There is a statue of a hamster at the gate");
});

test("every changed answer opens a timeline with a choice that the original never had", () => {
  for (const { name, moments } of stories) {
    const real = unfold(moments, new Set());
    const decisions = moments.filter((m) => m.kind === "decision");
    for (const d of decisions) {
      if (d.from) continue;
      choices(d).forEach((_, i) => {
        if (!i) return;
        const key = answer(d.id, i);
        const branch = decisions.find((x) => x.from?.id === d.id && x.from.index === i);
        const now = unfold(moments, new Set([key]));
        assert.ok(branch || decisions.some((x) => x !== d && !real.get(x.id) && now.get(x.id)), `${name}: ${key}`);
      });
    }
  }
});

test("a branch comes up only in the timeline it belongs to, straight after the choice that opened it", () => {
  for (const { name, moments } of stories) {
    for (const flipped of samples(moments, 2000)) {
      const now = unfold(moments, flipped);
      for (const m of moments) {
        if (m.kind !== "decision" || !m.from) continue;
        const parent = moments.find((x): x is Decision => x.id === m.from!.id)!;
        const open = !!now.get(parent.id) && picked(parent, flipped) === m.from.index;
        if (!!now.get(m.id) !== open) assert.fail(`${name}: ${m.id}`);
      }
    }
    moments.forEach((m, i) => {
      if (m.kind !== "decision" || !m.from) return;
      const before = moments[i - 1]!;
      assert.ok(before.id === m.from.id || (before.kind === "decision" && before.from), `${name}: ${m.id}`);
    });
  }
});

test("a choice inside a branch can change the rest of the story", () => {
  const grown = (id: string) => stories.find((s) => s.id === id)!.moments;
  assert.equal(title(grown("shrek"), ["donkey"], "ending"), "Shrek is lost");
  assert.equal(title(grown("shrek"), ["donkey", "donkey-then-1"], "ending"), "Shrek and Fiona live happily ever after");
  assert.equal(title(grown("star-wars"), ["han", "han-then-1"], "ending"), title(grown("star-wars"), [], "ending"));
  assert.equal(title(grown("history"), ["sarajevo"], "war1"), "The summer stays quiet");
  assert.equal(title(grown("history"), ["sarajevo", "sarajevo-then-1"], "war1"), "The First World War begins");
  assert.deepEqual(blame(grown("shrek"), new Set(["windmill", "donkey", "donkey-then-1"]), "swamp"), []);
});

test("in every show and film, every changed answer opens another choice, three timelines deep", () => {
  for (const { id, moments } of stories.filter((s) => s.id !== "history")) {
    const decisions = moments.filter((m) => m.kind === "decision");
    const depth = (d: Decision): number => (d.from ? depth(decisions.find((x) => x.id === d.from!.id)!) + 1 : 0);
    const inside = decisions.filter((d) => d.from);
    const [first, second, third] = [1, 2, 3].map((n) => inside.filter((d) => depth(d) === n).length);
    assert.ok(first! > 0, id);
    assert.deepEqual([second, third], [first! * 2, first! * 4], id);
    for (const d of inside) {
      const opened = decisions.filter((x) => x.from?.id === d.id).map((x) => x.from!.index);
      assert.deepEqual(opened, depth(d) < 3 ? [1, 2] : [], d.id);
    }
  }
});
