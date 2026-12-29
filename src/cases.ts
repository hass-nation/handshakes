import { season1 } from "./cases/season1.ts";
import { season2 } from "./cases/season2.ts";
import { season3 } from "./cases/season3.ts";
import { season4 } from "./cases/season4.ts";
import { season5 } from "./cases/season5.ts";
import { season6 } from "./cases/season6.ts";
import { season7 } from "./cases/season7.ts";

export interface Suspect {
  id: string;
  name: string;
  /** What anyone could tell you about them before a single question is asked. */
  who: string;
}

export interface Lead {
  /** What the player sees before following it. */
  name: string;
  text: string;
  /** Suspects this rules out, and suspects it counts against. */
  clears?: readonly string[];
  points?: readonly string[];
}

export interface Case {
  /** Season and episode, such as 1x04. */
  id: string;
  title: string;
  scene: string;
  /** What to work out, when it isn't simply who did it. */
  ask?: string;
  suspects: readonly Suspect[];
  leads: readonly Lead[];
  killer: string;
  /** What happened, and how Jane proved it. */
  truth: string;
}

export const seasons: readonly { name: string; cases: readonly Case[] }[] = [
  { name: "Season 1", cases: season1 },
  { name: "Season 2", cases: season2 },
  { name: "Season 3", cases: season3 },
  { name: "Season 4", cases: season4 },
  { name: "Season 5", cases: season5 },
  { name: "Season 6", cases: season6 },
  { name: "Season 7", cases: season7 },
];
export const cases: readonly Case[] = seasons.flatMap((s) => s.cases);

/** Wrong accusations you can survive. */
export const SLIPS = 1;
/** Leads a wrong accusation costs you, so that guessing first is no shortcut. */
export const SLIP_COST = 2;

/** One attempt at a case. */
export class Attempt {
  readonly case: Case;
  readonly read = new Set<number>();
  readonly accused: string[] = [];

  constructor(c: Case) {
    this.case = c;
  }

  get solved(): boolean {
    return this.accused.includes(this.case.killer);
  }

  get over(): boolean {
    return this.solved || this.accused.length > SLIPS;
  }

  /** What is left of your tea: one sip gone for each lead, and more for each mistake. */
  get spare(): number {
    const wrong = this.accused.filter((id) => id !== this.case.killer).length;
    return Math.max(0, this.case.leads.length - this.read.size - wrong * SLIP_COST);
  }

  follow(lead: number): void {
    if (!this.over && lead in this.case.leads) this.read.add(lead);
  }

  accuse(id: string): void {
    if (!this.over && !this.accused.includes(id) && this.case.suspects.some((s) => s.id === id)) this.accused.push(id);
  }
}

/** Who is still possible once these leads have been followed. */
export function remaining(c: Case, read: Iterable<number>): string[] {
  const cleared = new Set([...read].flatMap((i) => c.leads[i]?.clears ?? []));
  return c.suspects.map((s) => s.id).filter((id) => !cleared.has(id));
}
