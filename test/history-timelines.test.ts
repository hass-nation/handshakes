import assert from "node:assert/strict";
import { test } from "node:test";
import { asks, endings, influences, unfold } from "../src/history.ts";
import type { Timeline } from "../src/history.ts";
import { stories, trunk } from "../src/stories.ts";
import { samples, upTo, walk } from "./walk.ts";

for (const { name, moments } of stories) {
  test(`${name}: every outcome can happen`, () => {
    const behind = influences(moments);
    for (const m of moments) {
      const seen = new Set<unknown>();
      const part = upTo(moments, m.id, behind.get(m.id)!);
      for (const flipped of walk(part, behind.get(m.id)!)) seen.add(unfold(part, flipped).get(m.id));
      for (const o of endings(m)) assert.ok(seen.has(o), `${m.id}: ${o.title}`);
    }
  });

  // This is what lets the other tests take one moment at a time.
  test(`${name}: only a moment's influences can change it`, () => {
    const behind = [...influences(moments)];
    for (const flipped of samples(moments, 2000)) {
      const timeline = unfold(moments, flipped);
      const given = new Map([...flipped].map((key) => [asks(key), key]));
      // Moments with the same influences changed share a timeline, so each is played once.
      const played = new Map<string, Timeline>();
      for (const [id, relevant] of behind) {
        const kept = [...relevant].flatMap((d) => given.get(d) ?? []);
        const name = kept.join(".");
        if (!played.has(name)) played.set(name, unfold(moments, new Set(kept)));
        if (played.get(name)!.get(id) !== timeline.get(id)) assert.fail(`${id} depends on something outside its influences`);
      }
    }
  });
}
