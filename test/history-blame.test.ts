import assert from "node:assert/strict";
import { test } from "node:test";
import { blame, influences, unfold } from "../src/history.ts";
import { stories } from "../src/stories.ts";
import { subsets } from "./subsets.ts";

for (const { name, moments } of stories) {
  test(`${name}: blame is always sufficient, and no part of it can be dropped`, () => {
    // history-timelines.test.ts shows that the other decisions cannot matter.
    for (const [id, relevant] of influences(moments)) {
      for (const [flipped] of subsets([...relevant])) {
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
