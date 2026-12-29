import type { Moment } from "../src/history.ts";
import { unfold } from "../src/history.ts";

/**
 * Every distinct timeline, once each, as the set of decisions flipped to get it.
 * Only decisions that come up are flipped, because the rest have no effect.
 * history-timelines.test.ts checks that too.
 */
export function* walk(history: readonly Moment[], from = 0, flipped: ReadonlySet<string> = new Set()): Generator<ReadonlySet<string>> {
  const timeline = unfold(history, flipped);
  for (let i = from; i < history.length; i++) {
    const m = history[i]!;
    if (m.kind === "decision" && timeline.get(m.id)) yield* walk(history, i + 1, new Set([...flipped, m.id]));
  }
  yield flipped;
}
