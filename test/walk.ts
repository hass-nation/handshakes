import type { Moment } from "../src/history.ts";
import { answer, choices, unfold } from "../src/history.ts";

/**
 * Every distinct timeline, once each, as the set of answers changed to get it.
 * Only decisions that come up are flipped, because the rest have no effect.
 * Given `only`, no other decision is flipped, which is how a test can look at
 * everything that could happen to one moment without playing out the rest.
 */
export function* walk(history: readonly Moment[], only?: ReadonlySet<string>, from = 0, flipped: ReadonlySet<string> = new Set()): Generator<ReadonlySet<string>> {
  const timeline = unfold(history, flipped);
  for (let i = from; i < history.length; i++) {
    const m = history[i]!;
    if (m.kind === "decision" && (!only || only.has(m.id)) && timeline.get(m.id)) {
      for (let c = 1; c < choices(m).length; c++) yield* walk(history, only, i + 1, new Set([...flipped, answer(m.id, c)]));
    }
  }
  yield flipped;
}

/**
 * The part of a history that can matter to one moment: nothing after it, and no
 * decisions outside its influences. A test of its own checks that those have no effect.
 */
export function upTo(history: readonly Moment[], id: string, relevant: ReadonlySet<string>): Moment[] {
  const end = history.findIndex((m) => m.id === id);
  return history.slice(0, end + 1).filter((m) => m.id === id || m.kind === "event" || relevant.has(m.id));
}

/** Sets of decisions picked at random, the same ones on every run. */
export function* samples(history: readonly Moment[], count: number): Generator<ReadonlySet<string>> {
  const decisions = history.filter((m) => m.kind === "decision");
  let seed = 1;
  const random = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  for (let i = 0; i < count; i++) {
    const often = random();
    yield new Set(decisions.flatMap((d) => (random() < often ? [answer(d.id, 1 + Math.floor(random() * (choices(d).length - 1)))] : [])));
  }
}
