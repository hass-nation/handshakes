import { test } from "node:test";
import { stories } from "../src/stories.ts";
import { blameAll } from "./blame-all.ts";

for (const { id, name, moments } of stories) {
  // The longest stories are split between files of their own, so that they can run side by side.
  if (!["mentalist", "history", "friends", "star-wars", "titanic"].includes(id)) test(`${name}: blame is always sufficient, and no part of it can be dropped`, () => blameAll(moments));
}
