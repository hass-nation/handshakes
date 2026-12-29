import assert from "node:assert/strict";
import { test } from "node:test";
import { influences, unfold } from "../src/history.ts";
import { stories } from "../src/stories.ts";
import { walk } from "./walk.ts";

for (const { name, moments } of stories) {
  test(`${name}: across every possible timeline, each outcome can happen, and only influences matter`, () => {
    const decisions = moments.filter((m) => m.kind === "decision").map((m) => m.id);
    const behind = influences(moments);
    const seen = new Set<unknown>();
    const checks = moments.map((m) => ({
      id: m.id,
      relevant: decisions.map((d) => behind.get(m.id)!.has(d)),
      outcomes: new Map<number, unknown>(),
    }));
    for (const flipped of walk(moments)) {
      const timeline = unfold(moments, flipped);
      for (const { id, relevant, outcomes } of checks) {
        const outcome = timeline.get(id);
        seen.add(outcome);
        // Same relevant choices, same outcome, whatever else was changed.
        let key = 0;
        decisions.forEach((d, i) => { if (relevant[i] && flipped.has(d)) key |= 1 << i; });
        if (!outcomes.has(key)) outcomes.set(key, outcome);
        else if (outcomes.get(key) !== outcome) assert.fail(`${id} depends on something outside its influences`);
      }
    }
    for (const m of moments) {
      for (const o of m.kind === "event" ? m.outcomes : [m.real, m.other]) assert.ok(seen.has(o), `${m.id}: ${o.title}`);
    }
  });
}
