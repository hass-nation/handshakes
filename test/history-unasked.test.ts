import assert from "node:assert/strict";
import { test } from "node:test";
import { unfold } from "../src/history.ts";
import { stories } from "../src/stories.ts";
import { walk } from "./walk.ts";

// This is what lets the other tests skip decisions that never come up. Flipping
// one gives the same timeline, so by repetition flipping any number does.
for (const { name, moments } of stories) {
  test(`${name}: flipping a decision that never comes up changes nothing`, () => {
    for (const flipped of walk(moments)) {
      const timeline = unfold(moments, flipped);
      for (const d of moments) {
        if (d.kind !== "decision" || timeline.get(d.id)) continue;
        for (const [id, outcome] of unfold(moments, new Set([...flipped, d.id]))) {
          if (outcome !== timeline.get(id)) assert.fail(`${d.id} changed ${id}`);
        }
      }
    }
  });
}
