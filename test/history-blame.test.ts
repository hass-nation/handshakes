import { test } from "node:test";
import { stories } from "../src/stories.ts";
import { blameAll } from "./blame-all.ts";

for (const { id, name, moments } of stories) {
  // The Mentalist has the most timelines, and is split between files of its own.
  if (id !== "mentalist") test(`${name}: blame is always sufficient, and no part of it can be dropped`, () => blameAll(moments));
}
