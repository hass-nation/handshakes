import assert from "node:assert/strict";
import { test } from "node:test";
import { chats, lastDay, read } from "../src/chats.ts";
import { asks, endings, influences, unfold } from "../src/history.ts";
import { century } from "../src/stories/century.ts";
import { samples, walk } from "./walk.ts";

const moment = (id: string) => century.find((m) => m.id === id)!;

test("every chat has its own id, and its moments are real and in order", () => {
  assert.equal(new Set(chats.map((c) => c.id)).size, chats.length);
  for (const c of chats) {
    const at = c.parts.map((p) => century.findIndex((m) => m.id === p.on));
    assert.ok(!at.includes(-1), c.id);
    assert.deepEqual(at, [...at].sort((a, b) => a - b), c.id);
  }
});

test("every decision is in exactly one chat, with something said before it", () => {
  const parts = chats.flatMap((c) => c.parts);
  for (const m of century) {
    const about = parts.filter((p) => p.on === m.id);
    if (m.kind === "decision") {
      assert.equal(about.length, 1, m.id);
      assert.ok(about[0]!.ask?.length, m.id);
    } else assert.ok(about.length <= 1, m.id);
  }
});

test("every way a moment can turn out has its own messages", () => {
  for (const p of chats.flatMap((c) => c.parts)) assert.equal(p.then.length, endings(moment(p.on)).length, p.on);
});

test("the owner of each phone says something", () => {
  for (const c of chats) {
    const senders = c.parts.flatMap((p) => [p.ask ?? [], ...p.then, p.never ?? []].flat()).map(([who]) => who);
    assert.ok(senders.includes(c.me), c.id);
  }
});

test("no chat is ever empty before the world ends, in any history that could affect it", () => {
  const behind = influences(century);
  const enders = ["cuba", "alert"].flatMap((id) => [...behind.get(id)!]);
  for (const c of chats) {
    const only = new Set([...c.parts.flatMap((p) => [...behind.get(p.on)!]), ...enders]);
    for (const flipped of walk(century, only)) {
      const timeline = unfold(century, flipped);
      const shown = read(c, century, timeline);
      const end = lastDay(century, timeline);
      const started = !end || century.indexOf(moment(c.parts[0]!.on)) <= century.indexOf(end);
      if (started) assert.ok(shown.length, `${c.id} with ${[...flipped]}`);
      for (const s of shown) {
        // A moment that came about always has messages, unless there is nobody left to write them.
        if (s.came) assert.ok(s.then.length, `${s.on} with ${[...flipped]}`);
      }
      for (const p of c.parts) {
        const at = century.indexOf(moment(p.on));
        if (timeline.get(p.on) && (!end || at <= century.indexOf(end))) assert.ok(shown.some((s) => s.on === p.on), `${p.on} with ${[...flipped]}`);
      }
    }
  }
});

test("only a change that reaches a chat rewrites it", () => {
  const behind = influences(century);
  const real = unfold(century, new Set());
  for (const flipped of samples(century, 1000)) {
    const timeline = unfold(century, flipped);
    if (lastDay(century, timeline)) continue;
    const chosen = new Set([...flipped].map(asks));
    for (const c of chats) {
      if (c.parts.some((p) => [...behind.get(p.on)!].some((id) => chosen.has(id)))) continue;
      assert.deepEqual(read(c, century, timeline), read(c, century, real), c.id);
    }
  }
});

test("after a nuclear war, only History writes", () => {
  const timeline = unfold(century, new Set(["arkhipov"]));
  const talking = chats.filter((c) => read(c, century, timeline).some((s) => s.year > 1962));
  assert.deepEqual(talking.map((c) => c.id), ["today"]);
});
