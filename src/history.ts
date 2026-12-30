// A small cause-and-effect engine. History is an ordered list of moments. Each
// moment looks at the facts established so far and establishes more. Flip one
// decision and everything downstream of it is worked out again.

export type Facts = ReadonlySet<string>;

export interface Outcome {
  readonly title: string;
  readonly text: string;
  /** Facts this outcome makes true for everything after it. */
  readonly makes?: readonly string[];
}

/** One answer to a decision. */
export interface Choice extends Outcome {
  readonly label: string;
}

export interface Decision {
  readonly kind: "decision";
  readonly id: string;
  readonly year: number;
  /** Shown instead of the year, such as "Season 1 finale". */
  readonly when?: string;
  readonly who: string;
  readonly question: string;
  /** Without these facts the decision never comes up. If the original never has
   *  them, the choice is a hidden one, found only by changing something else. */
  readonly needs?: readonly string[];
  /** With any of these it never comes up either. */
  readonly unless?: readonly string[];
  /** The answer that opened the timeline this choice belongs to. */
  readonly from?: { readonly id: string; readonly index: number };
  /** A story by someone else that the idea came from. */
  readonly credit?: { readonly title: string; readonly author: string; readonly url: string };
  readonly real: Choice;
  readonly other: Choice;
  /** Any further answers. */
  readonly more?: readonly Choice[];
}

export interface Event {
  readonly kind: "event";
  readonly id: string;
  readonly year: number;
  /** Shown instead of the year, such as "Season 1 finale". */
  readonly when?: string;
  /** The first whose conditions hold is what happens. The first of all is what really did. */
  readonly outcomes: readonly (Outcome & { readonly if?: readonly string[]; readonly unless?: readonly string[] })[];
}

export type Moment = Decision | Event;

/** What each moment turned into, or null if it never came about. */
export type Timeline = ReadonlyMap<string, Outcome | null>;

/** Every answer to a decision, the real one first. */
export const choices = (d: Decision): readonly Choice[] => [d.real, d.other, ...(d.more ?? [])];

/** How a moment can turn out, the real way first. */
export const endings = (m: Moment): readonly Outcome[] => (m.kind === "event" ? m.outcomes : choices(m));

/**
 * The name of an answer that is not the real one, as it appears in a link: the
 * decision's id for the first, then "id~2" for the second, and so on.
 */
export const answer = (id: string, index: number): string => (index === 1 ? id : `${id}~${index}`);

/** The decision that an answer belongs to. */
export const asks = (key: string): string => key.split("~")[0]!;

/** Which answer was given to a decision. 0 is the real one. */
export function picked(d: Decision, flipped: ReadonlySet<string>): number {
  for (let i = 1; i < choices(d).length; i++) if (flipped.has(answer(d.id, i))) return i;
  return 0;
}

/** The same answers, except for this one decision. */
export function pick(flipped: ReadonlySet<string>, d: Decision, index: number): Set<string> {
  const next = new Set([...flipped].filter((key) => asks(key) !== d.id));
  if (index) next.add(answer(d.id, index));
  return next;
}

const holds = (facts: Facts, all: readonly string[] = [], none: readonly string[] = []): boolean =>
  all.every((f) => facts.has(f)) && !none.some((f) => facts.has(f));

/** Play history forward with the given answers changed, as far as one moment if that is all you need. */
export function unfold(history: readonly Moment[], flipped: ReadonlySet<string>, until?: string): Timeline {
  const facts = new Set<string>();
  const timeline = new Map<string, Outcome | null>();
  for (const m of history) {
    let outcome: Outcome | null;
    if (m.kind === "event") outcome = m.outcomes.find((o) => holds(facts, o.if, o.unless)) ?? null;
    else if (!holds(facts, m.needs, m.unless)) outcome = null;
    else outcome = choices(m)[picked(m, flipped)]!;
    timeline.set(m.id, outcome);
    if (m.id === until) break;
    for (const f of outcome?.makes ?? []) facts.add(f);
  }
  return timeline;
}

const worked = new WeakMap<readonly Moment[], ReadonlyMap<string, ReadonlySet<string>>>();

/** For each moment, the decisions that could possibly affect it, itself included. Worked out once for each history. */
export function influences(history: readonly Moment[]): ReadonlyMap<string, ReadonlySet<string>> {
  const known = worked.get(history);
  if (known) return known;
  const behindFact = new Map<string, Set<string>>();
  const behindMoment = new Map<string, Set<string>>();
  for (const m of history) {
    const conditions = m.kind === "event" ? m.outcomes.map((o) => [o.if, o.unless]) : [[m.needs, m.unless]];
    const uses = conditions.flat().flatMap((facts) => facts ?? []);
    const behind = new Set(uses.flatMap((f) => [...(behindFact.get(f) ?? [])]));
    if (m.kind === "decision") behind.add(m.id);
    behindMoment.set(m.id, behind);
    for (const o of endings(m)) {
      for (const f of o.makes ?? []) behindFact.set(f, new Set([...(behindFact.get(f) ?? []), ...behind]));
    }
  }
  worked.set(history, behindMoment);
  return behindMoment;
}

/**
 * Which of the changed answers are to blame for how a moment turned out: the
 * smallest set of them that is enough, alone, to bring about the same outcome.
 * Empty if it turned out as it really did. Answers to decisions that never came up
 * are not to blame for anything.
 */
export function blame(history: readonly Moment[], flipped: ReadonlySet<string>, id: string): string[] {
  const timeline = unfold(history, flipped);
  const actual = timeline.get(id);
  const relevant = influences(history).get(id)!;
  const order = history.flatMap((m) => {
    if (m.kind !== "decision" || !relevant.has(m.id) || !timeline.get(m.id)) return [];
    const index = picked(m, flipped);
    return index ? [{ key: answer(m.id, index), opener: m.from && answer(m.from.id, m.from.index) }] : [];
  });
  const search = (size: number, from: number, chosen: string[]): string[] | null => {
    if (chosen.length === size) {
      return unfold(history, new Set(chosen), id).get(id) === actual ? chosen : null;
    }
    for (let i = from; i < order.length; i++) {
      const { key, opener } = order[i]!;
      // Without the answer that opened its timeline this one never comes up, so it adds nothing.
      if (opener && !chosen.includes(opener)) continue;
      const found = search(size, i + 1, [...chosen, key]);
      if (found) return found;
    }
    return null;
  };
  for (let size = 0; size <= order.length; size++) {
    const found = search(size, 0, []);
    if (found) return found;
  }
  return order.map((o) => o.key);
}
