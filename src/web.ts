import type { Moment, Timeline } from "./history.ts";
import { choices, endings, pick, picked, unfold } from "./history.ts";

/** One moment feeding into a later one. */
export interface Strand {
  readonly from: string;
  readonly to: string;
  readonly facts: readonly string[];
  /** It can only get in the way, such as a nuclear war. Nothing depends on it. */
  readonly threat: boolean;
}

/** Every way that one moment can directly affect another, in order. */
export function strands(history: readonly Moment[]): Strand[] {
  const found: Strand[] = [];
  history.forEach((to, i) => {
    const conditions = to.kind === "event" ? to.outcomes.map((o) => [o.if, o.unless]) : [[to.needs, to.unless]];
    const wants = new Set(conditions.flatMap(([yes]) => yes ?? []));
    const fears = new Set(conditions.flatMap(([, no]) => no ?? []));
    for (const from of history.slice(0, i)) {
      const made = new Set(endings(from).flatMap((o) => o.makes ?? []));
      const facts = [...made].filter((f) => wants.has(f) || fears.has(f));
      if (facts.length) found.push({ from: from.id, to: to.id, facts, threat: !facts.some((f) => wants.has(f)) });
    }
  });
  return found;
}

/** The strands that carried a change: both ends turned out differently, and so did a fact between them. */
export function lit(all: readonly Strand[], before: Timeline, after: Timeline): Set<Strand> {
  const made = (t: Timeline, id: string, fact: string) => t.get(id)?.makes?.includes(fact) ?? false;
  return new Set(
    all.filter(
      (s) =>
        before.get(s.to) !== after.get(s.to) &&
        s.facts.some((f) => made(before, s.from, f) !== made(after, s.from, f)),
    ),
  );
}

/** The most other moments that would change if this one decision were answered differently. */
export function reach(history: readonly Moment[], flipped: ReadonlySet<string>, id: string): number {
  const d = history.find((m) => m.id === id);
  if (d?.kind !== "decision") return 0;
  const now = unfold(history, flipped);
  const current = picked(d, flipped);
  const changes = choices(d).map((_, i) => {
    if (i === current) return 0;
    const then = unfold(history, pick(flipped, d, i));
    return history.filter((m) => m.id !== id && now.get(m.id) !== then.get(m.id)).length;
  });
  return Math.max(...changes);
}

export interface Point {
  readonly x: number;
  readonly y: number;
}

/** The web is drawn inside a circle of this radius. */
export const RADIUS = 480;
const CORE = 60;
const ANGLES = 90;

/**
 * Time runs outwards from the middle, spaced so that every ring has the same
 * room. Only the angle is free. Each moment takes turns to move to the angle
 * that keeps its strands short without crowding its neighbours or tipping the web
 * to one side. There is nothing random in it, so a web always looks the same.
 */
export function spin(history: readonly Moment[], all: readonly Strand[]): Map<string, Point> {
  const n = history.length;
  // Smaller webs spread out to fill the same circle.
  const room = (1.6 * RADIUS) / Math.sqrt(n);
  const index = new Map(history.map((m, i) => [m.id, i]));
  const radius = history.map((_, i) => CORE + (RADIUS - CORE) * Math.sqrt(i / Math.max(1, n - 1)));
  const at = (i: number, angle: number): Point => ({ x: radius[i]! * Math.cos(angle), y: radius[i]! * Math.sin(angle) });
  const spots = history.map((_, i) => at(i, i * 2.399963));
  const linked: number[][] = history.map(() => []);
  for (const s of all) {
    if (s.threat) continue;
    linked[index.get(s.from)!]!.push(index.get(s.to)!);
    linked[index.get(s.to)!]!.push(index.get(s.from)!);
  }
  const cost = (i: number, p: Point) => {
    let sum = 0;
    let { x, y } = p;
    for (const j of linked[i]!) sum += Math.hypot(p.x - spots[j]!.x, p.y - spots[j]!.y) / 300;
    for (let j = 0; j < n; j++) {
      if (j === i) continue;
      const gap = Math.hypot(p.x - spots[j]!.x, p.y - spots[j]!.y);
      if (gap < room) sum += 40 * (1 - gap / room) ** 2;
      x += spots[j]!.x;
      y += spots[j]!.y;
    }
    return sum + Math.hypot(x, y) / 300;
  };
  for (let round = 0; round < 14; round++) {
    for (let i = 0; i < n; i++) {
      let best = cost(i, spots[i]!);
      for (let a = 0; a < ANGLES; a++) {
        const p = at(i, (a / ANGLES) * 2 * Math.PI);
        const c = cost(i, p);
        if (c < best) [best, spots[i]] = [c, p];
      }
    }
  }
  return new Map(history.map((m, i) => [m.id, spots[i]!]));
}

export interface Label {
  readonly id: string;
  readonly x: number;
  readonly y: number;
  readonly anchor: "start" | "middle" | "end";
}

export interface Box {
  readonly left: number;
  readonly right: number;
  readonly top: number;
  readonly bottom: number;
}

const LETTER = 11.5;
const LINE = 26;
const DOT = 17;

/** Roughly where the words go. A little generous, as real letters vary. */
export function boxOf(l: Label, words: string): Box {
  const width = words.length * LETTER;
  const left = l.anchor === "start" ? l.x : l.anchor === "end" ? l.x - width : l.x - width / 2;
  return { left, right: left + width, top: l.y - LINE * 0.75, bottom: l.y + LINE * 0.25 };
}

/**
 * Name as many dots as possible, the most important first, without covering a
 * dot or another name. Whatever does not fit is left out.
 */
export function name(spots: ReadonlyMap<string, Point>, wanted: readonly (readonly [id: string, words: string])[]): Label[] {
  const edge = RADIUS + 35;
  const taken: Box[] = [...spots.values()].map(({ x, y }) => ({ left: x - DOT, right: x + DOT, top: y - DOT, bottom: y + DOT }));
  const placed: Label[] = [];
  for (const [id, words] of wanted) {
    const { x, y } = spots.get(id)!;
    const options: Label[] = [
      { id, x: x + DOT + 4, y: y + 8, anchor: "start" },
      { id, x: x - DOT - 4, y: y + 8, anchor: "end" },
      { id, x, y: y - DOT - 9, anchor: "middle" },
      { id, x, y: y + DOT + 22, anchor: "middle" },
    ];
    for (const l of options) {
      const b = boxOf(l, words);
      if (b.left < -edge || b.right > edge || b.top < -edge || b.bottom > edge) continue;
      if (taken.some((t) => b.left < t.right && b.right > t.left && b.top < t.bottom && b.bottom > t.top)) continue;
      taken.push(b);
      placed.push(l);
      break;
    }
  }
  return placed;
}
