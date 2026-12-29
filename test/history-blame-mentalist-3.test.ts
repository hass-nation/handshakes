import { test } from "node:test";
import { mentalist } from "../src/stories/mentalist.ts";
import { blameAll } from "./blame-all.ts";

test("The Mentalist: blame is always sufficient, and no part of it can be dropped, part 3 of 3", () => blameAll(mentalist, 2, 3));
