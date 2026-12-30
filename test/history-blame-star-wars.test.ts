import { test } from "node:test";
import { stories } from "../src/stories.ts";
import { blameAll } from "./blame-all.ts";

const { moments } = stories.find((s) => s.id === "star-wars")!;
test("Star Wars: blame is always sufficient, and no part of it can be dropped", () => blameAll(moments));
