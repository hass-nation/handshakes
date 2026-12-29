import assert from "node:assert/strict";
import { test } from "node:test";
import { blame, influences, unfold } from "../src/history.ts";
import { stories } from "../src/stories.ts";
import { walk } from "./walk.ts";

for (const { name, moments } of stories) {
  test(`${name}: blame is always sufficient, and no part of it can be dropped`, () => {
    for (const [id, relevant] of influences(moments)) {
      for (const flipped of walk(moments, relevant)) {
        const actual = unfold(moments, flipped).get(id);
        const causes = blame(moments, flipped, id);
        if (unfold(moments, new Set(causes)).get(id) !== actual) assert.fail(`${id} is not explained by ${causes}`);
        for (const c of causes) {
          if (unfold(moments, new Set(causes.filter((x) => x !== c))).get(id) === actual) assert.fail(`${id} does not need ${c}`);
        }
      }
    }
  });
}
