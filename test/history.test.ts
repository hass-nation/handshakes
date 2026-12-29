import assert from "node:assert/strict";
import { test } from "node:test";
import { blame, influences, unfold } from "../src/history.ts";
import { moments } from "../src/moments.ts";

const decisions = moments.filter((m) => m.kind === "decision").map((m) => m.id);
/** Every way to flip some of these decisions. */
function* subsets(ids: readonly string[]): Generator<Set<string>> {
  for (let bits = 0; bits < 2 ** ids.length; bits++) yield new Set(ids.filter((_, i) => bits & (1 << i)));
}
const title = (flipped: string[], id: string) => unfold(moments, new Set(flipped)).get(id)?.title;

test("changing nothing gives the history that happened", () => {
  const timeline = unfold(moments, new Set());
  for (const m of moments) assert.equal(timeline.get(m.id), m.kind === "event" ? m.outcomes[0] : m.real, m.id);
});

test("moments are in order, and only depend on facts set earlier", () => {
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

test("across all 65,536 histories, every outcome can happen, and only influences matter", () => {
  assert.equal(2 ** decisions.length, 65_536);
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

test("blame is always sufficient, and no part of it can be dropped", () => {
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

test("buying Google in 1999 means no ChatGPT in 2022", () => {
  assert.equal(title(["excite"], "transformer"), undefined);
  assert.equal(title(["excite"], "chatgpt"), "Chatbots still cannot chat");
});

test("one turning in Sarajevo reaches the present day", () => {
  assert.equal(title(["sarajevo"], "today"), "This page is a booklet");
  assert.equal(title(["sarajevo"], "petrov"), undefined);
  assert.deepEqual(blame(moments, new Set(["sarajevo", "fleming"]), "today"), ["sarajevo"]);
});

test("a decision that never comes up changes nothing", () => {
  assert.deepEqual(unfold(moments, new Set(["sarajevo", "petrov"])), unfold(moments, new Set(["sarajevo"])));
});
