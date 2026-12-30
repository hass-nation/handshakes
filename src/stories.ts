import { grow } from "./branches.ts";
import { avengersBranches } from "./branches/avengers.ts";
import { breakingBadBranches } from "./branches/breaking-bad.ts";
import { centuryBranches } from "./branches/century.ts";
import { friendsBranches } from "./branches/friends.ts";
import { harryPotterBranches } from "./branches/harry-potter.ts";
import { jurassicParkBranches } from "./branches/jurassic-park.ts";
import { lionKingBranches } from "./branches/lion-king.ts";
import { mentalistBranches } from "./branches/mentalist.ts";
import { shrekBranches } from "./branches/shrek.ts";
import { starWarsBranches } from "./branches/star-wars.ts";
import { theOfficeBranches } from "./branches/the-office.ts";
import { thronesBranches } from "./branches/thrones.ts";
import { titanicBranches } from "./branches/titanic.ts";
import type { Moment } from "./history.ts";
import { avengers } from "./stories/avengers.ts";
import { breakingBad } from "./stories/breaking-bad.ts";
import { century } from "./stories/century.ts";
import { friends } from "./stories/friends.ts";
import { harryPotter } from "./stories/harry-potter.ts";
import { jurassicPark } from "./stories/jurassic-park.ts";
import { lionKing } from "./stories/lion-king.ts";
import { mentalist } from "./stories/mentalist.ts";
import { shrek } from "./stories/shrek.ts";
import { starWars } from "./stories/star-wars.ts";
import { theOffice } from "./stories/the-office.ts";
import { thrones } from "./stories/thrones.ts";
import { titanic } from "./stories/titanic.ts";

/** Part of a story that is too long to show at once. It runs until the next one starts. */
export interface Section {
  readonly id: string;
  readonly name: string;
  readonly from: number;
  readonly years: string;
}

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
  /** In order. A change in one section still changes the sections after it. */
  readonly sections?: readonly Section[];
  readonly moments: readonly Moment[];
}

export const stories: readonly Story[] = [
  {
    id: "history",
    name: "Real history",
    title: "What if they had decided differently?",
    lead: "Forty people and groups made choices that shaped the world since 1914. Change any of them, and everything that depended on it changes too, however many years later. Each new answer also opens a timeline of its own, with a choice that history never had.",
    unchanged: "This is history as it happened.",
    original: "What really happened: ",
    undo: "Put history back",
    note: "The decisions are real. What follows from changing them is a guess, and historians would argue with every line of it. Big events have many causes, and this keeps only a few.",
    sections: [
      { id: "world-wars", name: "The World Wars", from: 1914, years: "1914 to 1945" },
      { id: "cold-war", name: "The Cold War", from: 1946, years: "1947 to 1989" },
      { id: "internet", name: "The internet age", from: 1990, years: "1992 to 2007" },
      { id: "our-times", name: "Our own times", from: 2008, years: "2008 to today" },
    ],
    moments: grow(century, centuryBranches),
  },
  {
    id: "mentalist",
    name: "The Mentalist",
    title: "What if Patrick Jane had kept quiet?",
    lead: "Fourteen choices carry The Mentalist from its first scene to its last. Every answer you change opens a timeline with choices of its own, 276 in all, and there are twenty-six different endings. This gives away everything, including who Red John is.",
    unchanged: "This is the show as it aired.",
    original: "In the show: ",
    undo: "Put the show back",
    note: "The original events are from the series. Everything else is made up, with a nod to the theories and what-ifs fans enjoy. The fan fiction credited above belongs to its authors, and some of it is for adults. This is a fan project with no connection to the makers of the show.",
    moments: grow(mentalist, mentalistBranches),
  },
  {
    id: "friends",
    name: "Friends",
    title: "What if Rachel had married Barry?",
    lead: "Fourteen choices carry Friends from the wedding dress to the last cup of coffee. Every answer you change opens a timeline with choices of its own, 180 in all, and there are twenty different endings. This gives away how everything turns out.",
    unchanged: "This is the show as it aired.",
    original: "In the show: ",
    undo: "Put the show back",
    note: "The original events are from the series. Everything else is made up. The fan fiction credited above belongs to its authors, and some of it is for adults. This is a fan project with no connection to the makers of the show.",
    moments: grow(friends, friendsBranches),
  },
  {
    id: "breaking-bad",
    name: "Breaking Bad",
    title: "What if Walter White had taken the job?",
    lead: "Nine choices carry Breaking Bad from a diagnosis to a machine gun. Every answer you change opens a timeline with choices of its own, 142 in all, and there are seventeen different endings. This gives away everything, including who dies.",
    unchanged: "This is the show as it aired.",
    original: "In the show: ",
    undo: "Put the show back",
    note: "The original events are from the series. Everything else is made up. The fan fiction credited above belongs to its author. This is a fan project with no connection to the makers of the show.",
    moments: grow(breakingBad, breakingBadBranches),
  },
  {
    id: "thrones",
    name: "Game of Thrones",
    title: "What if Ned Stark had stayed at home?",
    lead: "Ten choices carry Game of Thrones from a tower window to an empty throne. Every answer you change opens a timeline with choices of its own, 149 in all, and there are seventeen different endings. This gives away everything, including who dies and who wins.",
    unchanged: "This is the show as it aired.",
    original: "In the show: ",
    undo: "Put the show back",
    note: "The original events are from the series. Everything else is made up. The fan fiction credited above belongs to its author. This is a fan project with no connection to the makers of the show.",
    moments: grow(thrones, thronesBranches),
  },
  {
    id: "titanic",
    name: "Titanic",
    title: "What if there had been room for two?",
    lead: "Eight choices carry Titanic from a game of cards to the bottom of the sea. Every answer you change opens a timeline with choices of its own, 121 in all, and there are thirteen different endings. This gives away everything, and not only that the ship sinks.",
    unchanged: "This is the film as it was released.",
    original: "In the film: ",
    undo: "Put the film back",
    note: "The original events are from the film. Everything else is made up. The fan fiction credited above belongs to its author. This is a fan project with no connection to the makers of the film.",
    moments: grow(titanic, titanicBranches),
  },
  {
    id: "star-wars",
    name: "Star Wars",
    title: "What if Anakin had let Windu win?",
    lead: "Ten choices carry the Star Wars films from a boy on a desert planet to the end of the Empire. Every answer you change opens a timeline with choices of its own, 149 in all, and there are sixteen different endings. This gives away everything, including who is whose father.",
    unchanged: "These are the films as they were released.",
    original: "In the films: ",
    undo: "Put the films back",
    note: "The original events are from the films. Everything else is made up. The fan fiction credited above belongs to its author. This is a fan project with no connection to the makers of the films.",
    moments: grow(starWars, starWarsBranches),
  },
  {
    id: "harry-potter",
    name: "Harry Potter",
    title: "What if the hat had said Slytherin?",
    lead: "Nine choices carry Harry Potter from a talking hat to a railway platform. Every answer you change opens a timeline with choices of its own, 134 in all, and there are fifteen different endings. This gives away everything, including who dies and who only looks dead.",
    unchanged: "This is the story as it was written.",
    original: "In the books: ",
    undo: "Put the books back",
    note: "The original events are from the books. Everything else is made up. The fan fiction credited above belongs to its author. This is a fan project with no connection to the makers of the books.",
    moments: grow(harryPotter, harryPotterBranches),
  },
  {
    id: "the-office",
    name: "The Office",
    title: "What if Jim had stayed in Scranton?",
    lead: "Eight choices carry The Office from a casino night to a wedding. Every answer you change opens a timeline with choices of its own, 128 in all, and there are sixteen different endings. This gives away who ends up together, and who comes back.",
    unchanged: "This is the show as it aired.",
    original: "In the show: ",
    undo: "Put the show back",
    note: "The original events are from the series. Everything else is made up. The fan fiction credited above belongs to its author, and one version of it is for adults. This is a fan project with no connection to the makers of the show.",
    moments: grow(theOffice, theOfficeBranches),
  },
  {
    id: "avengers",
    name: "Avengers",
    title: "What if Thor had gone for the head?",
    lead: "Eight choices carry Infinity War and Endgame from a stolen glove to a dance. Every answer you change opens a timeline with choices of its own, 128 in all, and there are sixteen different endings. This gives away everything, including who does not come home.",
    unchanged: "These are the films as they were released.",
    original: "In the films: ",
    undo: "Put the films back",
    note: "The original events are from the films. Everything else is made up. The fan fiction credited above belongs to its author. This is a fan project with no connection to the makers of the films.",
    moments: grow(avengers, avengersBranches),
  },
  {
    id: "shrek",
    name: "Shrek",
    title: "What if Shrek had knocked on the door?",
    lead: "Six choices carry Shrek from a noisy donkey to a wedding. Every answer you change opens a timeline with choices of its own, 100 in all, and there are thirteen different endings. This gives away the ending, and what happens to Lord Farquaad.",
    unchanged: "This is the film as it was released.",
    original: "In the film: ",
    undo: "Put the film back",
    note: "The original events are from the film. Everything else is made up. The fan fiction credited above belongs to its author. This is a fan project with no connection to the makers of the film.",
    moments: grow(shrek, shrekBranches),
  },
  {
    id: "lion-king",
    name: "The Lion King",
    title: "What if Scar had pulled him up?",
    lead: "Six choices carry The Lion King from a cliff to a cub. Every answer you change opens a timeline with choices of its own, 101 in all, and there are fourteen different endings. This gives away everything, and yes, that scene is in it.",
    unchanged: "This is the film as it was released.",
    original: "In the film: ",
    undo: "Put the film back",
    note: "The original events are from the film. Everything else is made up. The fan fiction credited above belongs to its author. This is a fan project with no connection to the makers of the film.",
    moments: grow(lionKing, lionKingBranches),
  },
  {
    id: "jurassic-park",
    name: "Jurassic Park",
    title: "What if they had paid the computer man?",
    lead: "Seven choices carry Jurassic Park from a helicopter to a helicopter. Every answer you change opens a timeline with choices of its own, 121 in all, and there are twelve different endings. This gives away who gets eaten.",
    unchanged: "This is the film as it was released.",
    original: "In the film: ",
    undo: "Put the film back",
    note: "The original events are from the film. Everything else is made up. The fan fiction credited above belongs to its author. This is a fan project with no connection to the makers of the film.",
    moments: grow(jurassicPark, jurassicParkBranches),
  },
];

/** The moments in one section, or all of them if the story is not divided. */
export function momentsIn(story: Story, section?: Section): readonly Moment[] {
  if (!section) return story.moments;
  const next = story.sections![story.sections!.indexOf(section) + 1];
  return story.moments.filter((m) => m.year >= section.from && (!next || m.year < next.from));
}

/** A story without the choices that only exist in a timeline that a changed answer opened. */
export const trunk = (moments: readonly Moment[]): Moment[] => moments.filter((m) => m.kind === "event" || !m.from);
