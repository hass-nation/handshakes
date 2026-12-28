import type { Person } from "./people.ts";

export interface Placed {
  readonly person: Person;
  readonly lane: number;
}

/**
 * Choose who is visible at a given zoom, and in which lane.
 *
 * `fixed` lives (the chain) are placed first. Everyone else is offered a lane in
 * the order given, most widely known first, and is left out if none is free.
 * Zooming in frees up room, so more people appear. The result depends on the
 * zoom but not the scroll position, so nothing jumps while panning.
 */
export function layout(
  people: readonly Person[],
  fixed: readonly Placed[],
  lanes: number,
  pxPerYear: number,
  labelWidth: (p: Person) => number,
): Placed[] {
  const gap = 10;
  // Per lane, the taken [start, end] spans in px, sorted and not overlapping.
  const taken: [number, number][][] = Array.from({ length: lanes }, () => []);
  const span = (p: Person): [number, number] => {
    const start = p.birth * pxPerYear;
    return [start, start + Math.max((p.death - p.birth) * pxPerYear, labelWidth(p)) + gap];
  };
  const claim = (lane: number, [start, end]: [number, number]): boolean => {
    const row = taken[lane]!;
    let lo = 0;
    let hi = row.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (row[mid]![0] < start) lo = mid + 1;
      else hi = mid;
    }
    if ((row[lo - 1]?.[1] ?? -Infinity) > start || (row[lo]?.[0] ?? Infinity) < end) return false;
    row.splice(lo, 0, [start, end]);
    return true;
  };

  const out: Placed[] = [...fixed];
  for (const f of fixed) claim(f.lane, span(f.person));
  const skip = new Set(fixed.map((f) => f.person.id));
  for (const person of people) {
    if (skip.has(person.id)) continue;
    const s = span(person);
    // Start from a lane that varies by person, to avoid stacking the best known on top.
    const from = Number(person.id.slice(1)) % lanes;
    for (let i = 0; i < lanes; i++) {
      const lane = (from + i) % lanes;
      if (claim(lane, s)) {
        out.push({ person, lane });
        break;
      }
    }
  }
  return out;
}
