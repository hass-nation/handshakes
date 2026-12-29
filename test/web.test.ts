import assert from "node:assert/strict";
import { test } from "node:test";
import { asks, influences, unfold } from "../src/history.ts";
import { stories, trunk } from "../src/stories.ts";
import { RADIUS, boxOf, lit, name as nameDots, reach, spin, strands } from "../src/web.ts";
import { samples } from "./walk.ts";

for (const { name, moments: everything } of stories) {
  const moments = trunk(everything);
  const all = strands(moments);

  test(`${name}: every change is reached by light, and light only leads to changes`, () => {
    const real = unfold(moments, new Set());
    for (const flipped of samples(moments, 1000)) {
      const now = unfold(moments, flipped);
      const chosen = new Set([...flipped].map(asks));
      const reached = new Set([...lit(all, real, now)].map((s) => s.to));
      for (const m of moments) {
        const changed = now.get(m.id) !== real.get(m.id);
        // A decision you changed yourself is where light starts.
        if (changed && !reached.has(m.id) && !chosen.has(m.id)) assert.fail(`${m.id} changed in the dark`);
        if (!changed && reached.has(m.id)) assert.fail(`${m.id} is lit but did not change`);
      }
    }
  });

  test(`${name}: following the threads back from a moment finds everything that influences it`, () => {
    const behind = influences(moments);
    const found = new Map(moments.map((m) => [m.id, new Set(m.kind === "decision" ? [m.id] : [])]));
    for (const s of all) for (const d of found.get(s.from)!) found.get(s.to)!.add(d);
    for (const m of moments) assert.deepEqual([...found.get(m.id)!].sort(), [...behind.get(m.id)!].sort(), m.id);
  });

  test(`${name}: the web fits its circle, runs outwards, and leaves room around each dot`, () => {
    const web = spin(moments, all);
    const spots = moments.map((m) => web.get(m.id)!);
    const from = spots.map((p) => Math.hypot(p.x, p.y));
    from.forEach((r, i) => assert.ok(r <= RADIUS + 0.01 && (i === 0 || r >= from[i - 1]!)));
    spots.forEach((a, i) => spots.slice(i + 1).forEach((b) => assert.ok(Math.hypot(a.x - b.x, a.y - b.y) > 50, moments[i]!.id)));
  });
}

test("names never cover a dot or each other", () => {
  for (const { moments: everything } of stories) {
    const moments = trunk(everything);
    const spots = spin(moments, strands(moments));
    const real = unfold(moments, new Set());
    for (const flipped of samples(moments, 100)) {
      const now = unfold(moments, flipped);
      const words = new Map(moments.map((m) => [m.id, (now.get(m.id) ?? real.get(m.id))?.title ?? "A choice nobody had"]));
      const boxes = nameDots(spots, [...words]).map((l) => boxOf(l, words.get(l.id)!));
      assert.ok(boxes.length > 3);
      boxes.forEach((a, i) => {
        for (const p of spots.values()) assert.ok(p.x < a.left || p.x > a.right || p.y < a.top || p.y > a.bottom);
        for (const b of boxes.slice(i + 1)) assert.ok(a.right <= b.left || b.right <= a.left || a.bottom <= b.top || b.bottom <= a.top);
      });
    }
  }
});

test("one turning in Sarajevo reaches further than one bus seat in Montgomery", () => {
  const moments = trunk(stories[0]!.moments);
  assert.equal(reach(moments, new Set(), "parks"), 1);
  assert.ok(reach(moments, new Set(), "sarajevo") > 30);
  assert.equal(reach(moments, new Set(["sarajevo"]), "sarajevo"), reach(moments, new Set(), "sarajevo"));
});
