import assert from "node:assert/strict";
import { test } from "node:test";
import { blame, influences, unfold } from "../src/history.ts";
import { stories } from "../src/stories.ts";
import { walk } from "./walk.ts";

for (const { name, moments } of stories) {
  test(`${name}: blame is always sufficient, and no part of it can be dropped`, () => {
    const behind = [...influences(moments)];
    // history-timelines.test.ts shows that decisions outside a moment's
    // influences cannot matter, so each combination within them is checked once.
    const done = new Set<string>();
    for (const all of walk(moments)) {
      for (const [id, relevant] of behind) {
        const flipped = new Set([...all].filter((d) => relevant.has(d)));
        const key = `${id}:${[...flipped]}`;
        if (done.has(key)) continue;
        done.add(key);
        const actual = unfold(moments, flipped).get(id);
        const causes = blame(moments, flipped, id);
        if (unfold(moments, new Set(causes)).get(id) !== actual) assert.fail(`${key} is not explained by ${causes}`);
        for (const c of causes) {
          if (unfold(moments, new Set(causes.filter((x) => x !== c))).get(id) === actual) assert.fail(`${key} does not need ${c}`);
        }
      }
    }
  });
}
