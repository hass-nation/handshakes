import assert from "node:assert/strict";
import { blame, influences, unfold } from "../src/history.ts";
import type { Moment } from "../src/history.ts";
import { upTo, walk } from "./walk.ts";

/** Checks blame in every timeline that could matter, or in one share of them so that files can split the work. */
export function blameAll(story: readonly Moment[], part = 0, parts = 1): void {
  let n = 0;
  for (const [id, relevant] of influences(story)) {
    const moments = upTo(story, id, relevant);
    for (const flipped of walk(moments, relevant)) {
      if (n++ % parts !== part) continue;
      const actual = unfold(moments, flipped, id).get(id);
      const causes = blame(moments, flipped, id);
      if (unfold(moments, new Set(causes), id).get(id) !== actual) assert.fail(`${id} is not explained by ${causes}`);
      for (const c of causes) {
        if (unfold(moments, new Set(causes.filter((x) => x !== c)), id).get(id) === actual) assert.fail(`${id} does not need ${c}`);
      }
    }
  }
}
