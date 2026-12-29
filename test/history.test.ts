import assert from "node:assert/strict";
import { test } from "node:test";
import { blame, unfold } from "../src/history.ts";
import { moments } from "../src/moments.ts";

const decisions = moments.filter((m) => m.kind === "decision").map((m) => m.id);
/** All 512 ways to decide. */
const worlds = Array.from({ length: 2 ** decisions.length }, (_, bits) => new Set(decisions.filter((_, i) => bits & (1 << i))));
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

test("every outcome that was written can happen", () => {
  const seen = new Set(worlds.flatMap((w) => [...unfold(moments, w).values()]));
  for (const m of moments) {
    for (const o of m.kind === "event" ? m.outcomes : [m.real, m.other]) assert.ok(seen.has(o), `${m.id}: ${o.title}`);
  }
});

test("in every history, blame is sufficient, and no part of it can be dropped", () => {
  for (const flipped of worlds) {
    const timeline = unfold(moments, flipped);
    for (const { id } of moments) {
      const causes = blame(moments, flipped, id);
      assert.equal(unfold(moments, new Set(causes)).get(id), timeline.get(id));
      for (const c of causes) {
        assert.notEqual(unfold(moments, new Set(causes.filter((x) => x !== c))).get(id), timeline.get(id));
      }
    }
  }
});

test("one turning in Sarajevo reaches the present day", () => {
  assert.equal(title(["sarajevo"], "today"), "This page is a booklet");
  assert.equal(title(["sarajevo"], "petrov"), undefined);
  assert.deepEqual(blame(moments, new Set(["sarajevo", "fleming"]), "today"), ["sarajevo"]);
});

test("a decision that never comes up changes nothing", () => {
  assert.deepEqual(unfold(moments, new Set(["sarajevo", "petrov"])), unfold(moments, new Set(["sarajevo"])));
});
