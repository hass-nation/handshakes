import type { Moment } from "./history.ts";
import { century } from "./stories/century.ts";
import { friends } from "./stories/friends.ts";
import { mentalist } from "./stories/mentalist.ts";

export interface Story {
  readonly id: string;
  readonly name: string;
  readonly title: string;
  readonly lead: string;
  /** Shown while nothing has been changed. */
  readonly unchanged: string;
  /** Introduces the original outcome to screen readers. */
  readonly original: string;
  readonly undo: string;
  readonly note: string;
  readonly jump?: { readonly label: string; readonly year: number };
  readonly moments: readonly Moment[];
}

export const stories: readonly Story[] = [
  {
    id: "history",
    name: "Real history",
    title: "What if they had decided differently?",
    lead: "Sixteen people and groups made choices that shaped the world since 1914. Change any of them, and everything that depended on it changes too.",
    unchanged: "This is history as it happened.",
    original: "What really happened: ",
    undo: "Put history back",
    note: "The decisions are real. What follows from changing them is a guess, and historians would argue with every line of it. Big events have many causes, and this keeps only a few.",
    jump: { label: "Jump to the 1990s", year: 1990 },
    moments: century,
  },
  {
    id: "mentalist",
    name: "The Mentalist",
    title: "What if Patrick Jane had kept quiet?",
    lead: "Fourteen choices carry The Mentalist from its first scene to its last. Change them to uncover ten more that the show never had, and eighteen different endings. This gives away everything, including who Red John is.",
    unchanged: "This is the show as it aired.",
    original: "In the show: ",
    undo: "Put the show back",
    note: "The original events are from the series. Everything else is made up, with a nod to the theories and what-ifs fans enjoy. The fan fiction credited above belongs to its authors, and some of it is for adults. This is a fan project with no connection to the makers of the show.",
    moments: mentalist,
  },
  {
    id: "friends",
    name: "Friends",
    title: "What if Rachel had married Barry?",
    lead: "Fourteen choices carry Friends from the wedding dress to the last cup of coffee. Change them to uncover five more that the show never had, and sixteen different endings. This gives away how everything turns out.",
    unchanged: "This is the show as it aired.",
    original: "In the show: ",
    undo: "Put the show back",
    note: "The original events are from the series. Everything else is made up. The fan fiction credited above belongs to its authors, and some of it is for adults. This is a fan project with no connection to the makers of the show.",
    moments: friends,
  },
];
