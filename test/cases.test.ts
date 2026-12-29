import assert from "node:assert/strict";
import { test } from "node:test";
import { Attempt, SLIPS, SLIP_COST, cases, remaining } from "../src/cases.ts";

test("season 1 has all 23 episodes, in order", () => {
  const ids = cases.filter((c) => c.id.startsWith("1x")).map((c) => c.id);
  assert.deepEqual(ids, Array.from({ length: 23 }, (_, i) => `1x${String(i + 1).padStart(2, "0")}`));
});

for (const c of cases) {
  test(`${c.id} ${c.title} can be solved fairly`, () => {
    const ids = c.suspects.map((s) => s.id);
    assert.ok(ids.length >= 3);
    assert.equal(new Set(ids).size, ids.length);
    assert.ok(ids.includes(c.killer));
    for (const id of c.leads.flatMap((l) => [...(l.clears ?? []), ...(l.points ?? [])])) assert.ok(ids.includes(id), id);

    // Following every lead leaves the culprit and nobody else.
    assert.deepEqual(remaining(c, c.leads.keys()), [c.killer]);
    assert.ok(c.leads.some((l) => l.points?.includes(c.killer)), "nothing points at the culprit");
    // No single lead settles it by elimination.
    for (const i of c.leads.keys()) assert.ok(remaining(c, [i]).length > 1, c.leads[i]!.name);
    // A lead can't both clear somebody and count against them.
    for (const l of c.leads) assert.ok(!l.clears?.some((id) => l.points?.includes(id)));
  });
}

test("an attempt ends when you are right, or wrong once too often", () => {
  for (const c of cases) {
    const right = new Attempt(c);
    right.follow(0);
    right.follow(0);
    right.follow(99);
    assert.equal(right.spare, c.leads.length - 1);
    right.accuse("nobody");
    assert.equal(right.accused.length, 0);
    right.accuse(c.killer);
    assert.ok(right.solved && right.over);
    right.follow(1);
    assert.equal(right.read.size, 1);

    const wrong = new Attempt(c);
    const innocent = c.suspects.filter((s) => s.id !== c.killer).map((s) => s.id);
    wrong.accuse(innocent[0]!);
    wrong.accuse(innocent[0]!);
    assert.equal(wrong.accused.length, 1);
    assert.ok(!wrong.over);
    assert.equal(wrong.spare, Math.max(0, c.leads.length - SLIP_COST));
    for (const id of innocent.slice(1, SLIPS + 1)) wrong.accuse(id);
    assert.ok(wrong.over && !wrong.solved);
  }
});
