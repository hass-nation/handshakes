import { test } from "node:test";
import { stories } from "../src/stories.ts";
import { blameAll } from "./blame-all.ts";

const { moments } = stories.find((s) => s.id === "mentalist")!;
test("The Mentalist: blame is always sufficient, and no part of it can be dropped, part 4 of 4", () => blameAll(moments, 3, 4));
