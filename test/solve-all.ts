import assert from "node:assert/strict";
import { test } from "node:test";
import { Investigation, Mysteries, SPARE, par, solve } from "../src/mystery.ts";
import type { World } from "../src/mystery.ts";
import { stories, trunk } from "../src/stories.ts";

export function solveAll(mysteries: Mysteries, cases: readonly World[]): void {
  assert.ok(cases.length >= 8, `only ${cases.length} cases`);
  for (const c of cases) {
    const game = new Investigation(mysteries, c, par(mysteries, c) + SPARE);
    solve(game);
    assert.ok(game.fixed && game.fuel === SPARE, c.flipped.join());
    assert.deepEqual(game.world.timeline, mysteries.real);
  }
}

const PARTS = 4;

/** There are thousands of cases with three wrong, so each test file takes a share and they run side by side. */
export function solveShare(part: number): void {
  const mysteries = new Mysteries(trunk(stories[0]!.moments));
  test(`every case with 3 wrong can be solved with fuel to spare, part ${part} of ${PARTS}`, () =>
    solveAll(mysteries, mysteries.cases(3).filter((_, i) => i % PARTS === part - 1)));
}
