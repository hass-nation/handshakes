import assert from "node:assert/strict";
import { test } from "node:test";
import { asks, unfold } from "../src/history.ts";
import { stories, trunk } from "../src/stories.ts";
import { samples } from "./walk.ts";

// This is what lets the other tests skip decisions that never come up.
for (const { name, moments } of stories) {
  test(`${name}: flipping a decision that never comes up changes nothing`, () => {
    for (const flipped of samples(moments, 2000)) {
      const timeline = unfold(moments, flipped);
      const asked = new Set([...flipped].filter((d) => timeline.get(asks(d))));
      for (const [id, outcome] of unfold(moments, asked)) {
        if (outcome !== timeline.get(id)) assert.fail(`${id} depends on a decision that never came up`);
      }
    }
  });
}
