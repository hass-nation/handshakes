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
  /** A story by someone else that the idea came from. */
  readonly credit?: { readonly title: string; readonly author: string; readonly url: string };
  readonly real: Outcome & { readonly label: string };
  readonly other: Outcome & { readonly label: string };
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

const holds = (facts: Facts, all: readonly string[] = [], none: readonly string[] = []): boolean =>
  all.every((f) => facts.has(f)) && !none.some((f) => facts.has(f));

/** Play history forward with the given decisions flipped. */
export function unfold(history: readonly Moment[], flipped: ReadonlySet<string>): Timeline {
  const facts = new Set<string>();
  const timeline = new Map<string, Outcome | null>();
  for (const m of history) {
    let outcome: Outcome | null;
    if (m.kind === "event") outcome = m.outcomes.find((o) => holds(facts, o.if, o.unless)) ?? null;
    else if (!holds(facts, m.needs, m.unless)) outcome = null;
    else outcome = flipped.has(m.id) ? m.other : m.real;
    timeline.set(m.id, outcome);
    for (const f of outcome?.makes ?? []) facts.add(f);
  }
  return timeline;
}

/** For each moment, the decisions that could possibly affect it, itself included. */
export function influences(history: readonly Moment[]): ReadonlyMap<string, ReadonlySet<string>> {
  const behindFact = new Map<string, Set<string>>();
  const behindMoment = new Map<string, Set<string>>();
  for (const m of history) {
    const conditions = m.kind === "event" ? m.outcomes.map((o) => [o.if, o.unless]) : [[m.needs, m.unless]];
    const uses = conditions.flat().flatMap((facts) => facts ?? []);
    const behind = new Set(uses.flatMap((f) => [...(behindFact.get(f) ?? [])]));
    if (m.kind === "decision") behind.add(m.id);
    behindMoment.set(m.id, behind);
    for (const o of m.kind === "event" ? m.outcomes : [m.real, m.other]) {
      for (const f of o.makes ?? []) behindFact.set(f, new Set([...(behindFact.get(f) ?? []), ...behind]));
    }
  }
  return behindMoment;
}

/**
 * Which of the flipped decisions are to blame for how a moment turned out: the
 * smallest set of them that is enough, alone, to bring about the same outcome.
 * Empty if it turned out as it really did. Flipped decisions that never came up
 * are not to blame for anything.
 */
export function blame(history: readonly Moment[], flipped: ReadonlySet<string>, id: string): string[] {
  const timeline = unfold(history, flipped);
  const actual = timeline.get(id);
  const relevant = influences(history).get(id)!;
  const order = history.filter((m) => flipped.has(m.id) && relevant.has(m.id) && timeline.get(m.id)).map((m) => m.id);
  const search = (size: number, from: number, chosen: string[]): string[] | null => {
    if (chosen.length === size) {
      return unfold(history, new Set(chosen)).get(id) === actual ? chosen : null;
    }
    for (let i = from; i < order.length; i++) {
      const found = search(size, i + 1, [...chosen, order[i]!]);
      if (found) return found;
    }
    return null;
  };
  for (let size = 0; size <= order.length; size++) {
    const found = search(size, 0, []);
    if (found) return found;
  }
  return order;
}
