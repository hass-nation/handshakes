import assert from "node:assert/strict";
import { test } from "node:test";
import { HINT_SIZE, Investigation, Mysteries, TRIP } from "../src/mystery.ts";
import { stories, trunk } from "../src/stories.ts";
import { solveAll } from "./solve-all.ts";

const mysteries = new Mysteries(trunk(stories[0]!.moments));

for (const size of [1, 2]) test(`every case with ${size} wrong can be solved with fuel to spare`, () => solveAll(mysteries, mysteries.cases(size)));

for (const size of [1, 2, 3]) {
  test(`with ${size} wrong, no two cases look the same in the records`, () => {
    const prints = mysteries.cases(size).map((c) => mysteries.events.map((e) => c.timeline.get(e.id)?.title).join("|"));
    assert.equal(new Set(prints).size, prints.length);
  });
}

test("the people to blame always fit what you know, whatever you do", () => {
  let state = 7;
  const random = (n: number) => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return Math.floor((state / 2 ** 32) * n);
  };
  for (let round = 0; round < 1500; round++) {
    const cases = mysteries.cases(1 + (round % 3));
    const game = new Investigation(mysteries, cases[random(cases.length)]!, 40);
    while (!game.over) {
      const before = game.fuel;
      const move = random(5);
      if (move === 0) game.crossOut();
      else if (move < 3) game.visit(mysteries.decisions[random(mysteries.decisions.length)]!.id);
      else game.lookUp(mysteries.events[random(mysteries.events.length)]!.id);
      assert.ok(game.fuel <= before);
      assert.ok(game.fits.some((w) => w.flipped.join() === game.world.flipped.join()));
      for (const id of game.world.flipped) assert.ok(!game.crossedOut.has(id) && game.findings.get(id) !== "right");
    }
  }
});

test("a hint never crosses out more than eight, and never anyone who fits", () => {
  const game = new Investigation(mysteries, mysteries.cases(1)[0]!, 20);
  const possible = game.possible;
  game.crossOut();
  assert.equal(game.crossedOut.size, HINT_SIZE);
  for (const id of game.crossedOut) assert.ok(!possible.has(id));
});

test("asking twice is free", () => {
  const game = new Investigation(mysteries, mysteries.cases(1)[0]!, 20);
  const innocent = mysteries.decisions.find((d) => !game.world.flipped.includes(d.id))!.id;
  game.visit(innocent);
  game.visit(innocent);
  assert.equal(game.fuel, 20 - TRIP);
});
