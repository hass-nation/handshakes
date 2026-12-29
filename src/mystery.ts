import type { Decision, Event, Moment, Timeline } from "./history.ts";
import { unfold } from "./history.ts";

/** Looking up one event in the records. */
export const LOOKUP = 1;
/** Travelling back to one decision. */
export const TRIP = 2;
/** Crossing out some people who cannot be to blame. */
export const HINT = 2;
export const HINT_SIZE = 8;
/** What you get on top of the fuel that the solver needed. */
export const SPARE = 6;

/** A set of decisions that went the wrong way, and the world it leads to. */
export interface World {
  readonly flipped: readonly string[];
  readonly timeline: Timeline;
}

export type Finding = "wrong" | "right" | "never";

const keyOf = (ids: readonly string[]) => [...ids].sort().join(".");

/** The same shuffle every time, so that a case number always means the same case. */
function shuffled<T>(items: readonly T[], seed: number): T[] {
  const out = [...items];
  let state = seed;
  for (let i = out.length - 1; i > 0; i--) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const j = Math.floor((state / 2 ** 32) * (i + 1));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}

/** Everything that can go wrong in a history, up to `most` decisions at a time. */
export class Mysteries {
  readonly events: readonly Event[];
  readonly decisions: readonly Decision[];
  readonly real: Timeline;
  readonly most: number;
  readonly #worlds = new Map<string, World>();
  readonly #cases = new Map<number, World[]>();

  constructor(history: readonly Moment[], most = 3) {
    this.most = most;
    this.events = history.filter((m) => m.kind === "event");
    this.decisions = history.filter((m) => m.kind === "decision");
    this.real = unfold(history, new Set());
    this.#worlds.set("", { flipped: [], timeline: this.real });
    let last: World[] = [this.world([])!];
    for (let size = 1; size <= most; size++) {
      const next: World[] = [];
      for (const { flipped } of last) {
        const from = flipped.length ? this.decisions.findIndex((d) => d.id === flipped.at(-1)) + 1 : 0;
        for (const d of this.decisions.slice(from)) {
          const ids = [...flipped, d.id];
          // Whichever is put right first, the rest must still be there to find.
          if (!ids.every((id) => this.world(ids.filter((x) => x !== id)))) continue;
          const timeline = unfold(history, new Set(ids));
          if (!ids.every((id) => timeline.get(id))) continue;
          const world = { flipped: ids, timeline };
          this.#worlds.set(keyOf(ids), world);
          next.push(world);
        }
      }
      last = next;
    }
  }

  world(flipped: readonly string[]): World | undefined {
    return this.#worlds.get(keyOf(flipped));
  }

  /** Every world with this many wrong decisions. */
  suspects(size: number): World[] {
    return [...this.#worlds.values()].filter((w) => w.flipped.length === size);
  }

  /** Events that turned out differently, the latest first. */
  broken(world: World): Event[] {
    return this.events.filter((e) => world.timeline.get(e.id) !== this.real.get(e.id)).reverse();
  }

  /** Worlds that make a fair case: enough has changed, and only one explanation fits all the records. */
  cases(size: number): World[] {
    let found = this.#cases.get(size);
    if (!found) {
      const all = this.suspects(size);
      const print = (w: World) => this.events.map((e) => w.timeline.get(e.id)?.title ?? "").join("|");
      const seen = new Map<string, number>();
      for (const w of all) seen.set(print(w), (seen.get(print(w)) ?? 0) + 1);
      found = shuffled(all.filter((w) => seen.get(print(w)) === 1 && this.broken(w).length >= 2), size);
      this.#cases.set(size, found);
    }
    return found;
  }
}

/** One game. It keeps track of what you know, and of who could still be to blame. */
export class Investigation {
  readonly mysteries: Mysteries;
  readonly start: World;
  world: World;
  fuel: number;
  readonly known = new Set<string>();
  readonly findings = new Map<string, Finding>();
  readonly crossedOut = new Set<string>();
  /** Every explanation that fits what you know. */
  fits: World[];

  constructor(mysteries: Mysteries, world: World, fuel: number) {
    this.mysteries = mysteries;
    this.start = this.world = world;
    this.fuel = fuel;
    this.fits = mysteries.suspects(world.flipped.length);
    this.#wakeUp();
  }

  get fixed(): boolean {
    return this.world.flipped.length === 0;
  }

  get over(): boolean {
    return this.fixed || this.fuel < TRIP;
  }

  /** Decisions that could still be to blame. */
  get possible(): Set<string> {
    return new Set(this.fits.flatMap((w) => w.flipped));
  }

  /** You always notice the latest thing that is wrong. */
  #wakeUp(): void {
    const [latest] = this.mysteries.broken(this.world);
    if (latest) this.known.add(latest.id);
    this.#narrow();
  }

  #narrow(): void {
    this.fits = this.fits.filter((w) =>
      [...this.known].every((id) => w.timeline.get(id) === this.world.timeline.get(id)),
    );
  }

  lookUp(id: string): void {
    if (this.over || this.known.has(id)) return;
    this.fuel -= LOOKUP;
    this.known.add(id);
    this.#narrow();
  }

  visit(id: string): void {
    if (this.over || this.findings.has(id)) return;
    this.fuel -= TRIP;
    const finding: Finding = this.world.flipped.includes(id) ? "wrong" : this.world.timeline.get(id) ? "right" : "never";
    this.findings.set(id, finding);
    if (finding === "wrong") {
      const without = (w: World) => this.mysteries.world(w.flipped.filter((x) => x !== id))!;
      this.fits = this.fits.filter((w) => w.flipped.includes(id)).map(without);
      this.world = without(this.world);
      // With the past changed, a choice that never came up may come up now.
      for (const [other, f] of this.findings) if (f === "never") this.findings.delete(other);
      this.#wakeUp();
    } else {
      this.fits = this.fits.filter((w) => !w.flipped.includes(id) && !!w.timeline.get(id) === (finding === "right"));
    }
  }

  /** Who the next hint would cross out, in an order that gives nothing away. */
  get nextHint(): string[] {
    const possible = this.possible;
    return shuffled(this.mysteries.decisions, 11)
      .map((d) => d.id)
      .filter((id) => !possible.has(id) && !this.crossedOut.has(id) && !this.findings.has(id))
      .slice(0, HINT_SIZE);
  }

  crossOut(): void {
    if (this.over || this.fuel < HINT) return;
    this.fuel -= HINT;
    for (const id of this.nextHint) this.crossedOut.add(id);
  }
}

/** Plays a game well: look up whatever splits the explanations best, and travel only when sure. */
export function solve(game: Investigation): void {
  while (!game.over) {
    const sure = game.fits[0]!.flipped.find((id) => game.fits.every((w) => w.flipped.includes(id)));
    if (sure) {
      game.visit(sure);
      continue;
    }
    let best = "";
    let fewest = game.fits.length;
    for (const e of game.mysteries.events) {
      if (game.known.has(e.id)) continue;
      const groups = new Map<unknown, number>();
      for (const w of game.fits) groups.set(w.timeline.get(e.id), (groups.get(w.timeline.get(e.id)) ?? 0) + 1);
      const worst = Math.max(...groups.values());
      if (worst < fewest) [best, fewest] = [e.id, worst];
    }
    if (best) game.lookUp(best);
    else game.visit([...game.possible][0]!);
  }
}

/** The fuel that good play needs for a case. */
export function par(mysteries: Mysteries, world: World): number {
  const game = new Investigation(mysteries, world, 1000);
  solve(game);
  return 1000 - game.fuel;
}
