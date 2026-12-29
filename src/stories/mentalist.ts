import type { Moment } from "../history.ts";

// As with real history, the first outcome of every moment is the one that
// aired. The rest are guesses.
export const mentalist: readonly Moment[] = [
  {
    kind: "decision", id: "taunt", year: 2003, when: "Before season 1", who: "Patrick Jane",
    question: "He is a fake psychic with a television audience, and they want to hear about the serial killer Red John. What does he say?",
    real: {
      label: "Mock him",
      title: "Jane insults Red John on television",
      text: "It gets a good reaction from the audience, and a worse one from Red John.",
      makes: ["taunted"],
    },
    other: {
      label: "Change the subject",
      title: "Jane talks to somebody's dead aunt instead",
      text: "The aunt forgives everyone. Red John is not mentioned.",
    },
  },
  {
    kind: "event", id: "family", year: 2003, when: "Before season 1",
    outcomes: [
      { if: ["taunted"], title: "Red John murders Jane's wife and daughter", text: "Jane comes home to a smiling face painted on the wall." },
      { title: "Jane goes home to his family", text: "It is an ordinary evening." },
    ],
  },
  {
    kind: "decision", id: "join", year: 2003, when: "Before season 1", who: "Patrick Jane", needs: ["taunted"],
    question: "He wants to find Red John. How does he go about it?",
    real: {
      label: "Help the police",
      title: "Jane becomes a consultant to the CBI",
      text: "He solves cases for Teresa Lisbon's team, annoys everyone they interview, and gets close to the Red John files.",
      makes: ["cbi"],
    },
    other: {
      label: "Hunt alone",
      title: "Jane goes after Red John by himself",
      text: "He has no files, no badge and nobody to stop him doing something stupid.",
    },
  },
  {
    kind: "decision", id: "hardy", year: 2009, when: "Season 1 finale", who: "Patrick Jane", needs: ["cbi"],
    question: "Sheriff Hardy works for Red John and could lead Jane to him. He is also about to shoot Lisbon. Does Jane fire?",
    real: {
      label: "Save Lisbon",
      title: "Jane shoots Hardy",
      text: "Lisbon lives. The best lead he has ever had does not.",
      makes: ["lisbon"],
    },
    other: {
      label: "Keep the lead alive",
      title: "Hardy shoots Lisbon",
      text: "He is arrested a minute later, and never says a word about Red John.",
    },
  },
  {
    kind: "decision", id: "mall", year: 2011, when: "Season 3 finale", who: "Patrick Jane", needs: ["cbi"],
    question: "A stranger in a shopping mall says he is Red John, and knows things only the killer could. What does Jane do?",
    real: {
      label: "Shoot him",
      title: "Jane kills Timothy Carter",
      text: "Then he sits back down and waits to be arrested.",
      makes: ["shot"],
    },
    other: {
      label: "Have him arrested",
      title: "Timothy Carter leaves in handcuffs",
      text: "He smiles the whole way to the car.",
    },
  },
  {
    kind: "event", id: "trial", year: 2011, when: "Season 4 opening",
    outcomes: [
      { if: ["shot"], title: "Jane is tried for murder, and walks free", text: "But Carter was not Red John. He only worked for him." },
      { if: ["cbi"], title: "Carter turns out to be a follower", text: "Jane finds that out from an interview room instead of a prison cell. Red John is still free." },
    ],
  },
  {
    kind: "decision", id: "offer", year: 2012, when: "Season 4 finale", who: "Patrick Jane", needs: ["cbi", "lisbon"],
    question: "Red John offers his friendship. The price is Lisbon's body. How does Jane answer?",
    real: {
      label: "Fake her death",
      title: "Jane pretends to have killed Lisbon",
      text: "Red John sees through it and gets away, but Lorelei Martins, who works for him, is caught.",
      makes: ["lorelei"],
    },
    other: {
      label: "Refuse",
      title: "Jane turns the offer down",
      text: "Lorelei is gone by morning. So is any trace of who sent her.",
    },
  },
  {
    kind: "decision", id: "breakout", year: 2012, when: "Season 5", who: "Patrick Jane", needs: ["lorelei"],
    question: "Lorelei knows who Red John is and will not talk in prison. Does Jane break her out?",
    real: {
      label: "Break her out",
      title: "Lorelei lets something slip",
      text: "On the run, she tells Jane that he and Red John have already met, and shaken hands.",
      makes: ["handshake"],
    },
    other: {
      label: "Leave her there",
      title: "Lorelei says nothing",
      text: "She has all the time in the world.",
    },
  },
  {
    kind: "event", id: "list", year: 2013, when: "Season 5 finale",
    outcomes: [
      { if: ["handshake"], title: "Jane has a list of seven names", text: "Everyone else he has ever shaken hands with is ruled out.", makes: ["list"] },
      { if: ["cbi"], title: "Jane has a list of everyone in California", text: "Without knowing that they have met, he has nowhere to start." },
    ],
  },
  {
    kind: "event", id: "unmasked", year: 2013, when: "Season 6",
    outcomes: [
      { if: ["list"], title: "Red John is Sheriff Thomas McAllister", text: "He faked his death in an explosion, then came to meet Jane in a chapel." },
      { if: ["taunted"], title: "Red John is still a smiling face on a wall", text: "Nobody knows his name, and he goes on killing." },
      { title: "Red John is someone else's problem", text: "Jane sees the name in the paper now and then, and turns the page." },
    ],
  },
  {
    kind: "decision", id: "revenge", year: 2013, when: "Season 6", who: "Patrick Jane", needs: ["list"],
    question: "Red John is wounded and begging for his life, and nobody is watching. What does Jane do?",
    real: {
      label: "Kill him",
      title: "Jane strangles Red John",
      text: "He leaves Lisbon a message to say it is over, and runs.",
      makes: ["killer"],
    },
    other: {
      label: "Hand him over",
      title: "Jane calls Lisbon and waits",
      text: "It is the hardest thing he has ever done, and it takes her eleven minutes to get there.",
      makes: ["near"],
    },
  },
  {
    kind: "event", id: "after", year: 2013, when: "Season 6",
    outcomes: [
      { if: ["killer"], title: "Jane hides on an island for two years", text: "It has a beach, no extradition, and nobody who speaks much English." },
      { if: ["list"], title: "Red John goes on trial", text: "Half the police in California turn out to have worked for him, and the other half have to arrest them." },
      { if: ["cbi"], title: "The case stays open", text: "Jane still sleeps on the couch in the office, when he sleeps." },
    ],
  },
  {
    kind: "decision", id: "fbi", year: 2013, when: "Season 6", who: "Patrick Jane", needs: ["killer"],
    question: "The FBI will drop the charges if he comes home and works for them. Does he?",
    real: {
      label: "Go home",
      title: "Jane joins the FBI",
      text: "He argues about the terms for three months, from a cell.",
      makes: ["near"],
    },
    other: {
      label: "Stay on the island",
      title: "Jane tears up the offer",
      text: "The tea is terrible, but the FBI is worse.",
    },
  },
  {
    kind: "decision", id: "plane", year: 2014, when: "Season 6 finale", who: "Patrick Jane", needs: ["near", "lisbon"],
    question: "Lisbon is on a plane, leaving for a new life with another man. Does Jane tell her how he feels?",
    real: {
      label: "Tell her",
      title: "Jane says it, in front of the whole plane",
      text: "It may be the first thing he has said in years that is not a trick.",
      makes: ["love"],
    },
    other: {
      label: "Let her go",
      title: "Jane watches the plane take off",
      text: "He tells himself she will be happier. He is good at making people believe things.",
    },
  },
  {
    kind: "event", id: "ending", year: 2015, when: "Series finale",
    outcomes: [
      { if: ["love"], title: "Jane and Lisbon get married", text: "It is a small wedding by a lake, and she has some news for him." },
      { if: ["near", "lisbon"], title: "Lisbon starts again in Washington", text: "She and Jane talk on the phone, about work." },
      { if: ["killer", "lisbon"], title: "Lisbon only gets letters", text: "They have no return address." },
      { if: ["cbi"], unless: ["lisbon"], title: "Jane has three graves to visit", text: "His wife's, his daughter's and Lisbon's." },
      { if: ["cbi"], title: "Jane is still looking for Red John", text: "Lisbon still pretends not to worry about what happens if he finds him." },
      { if: ["taunted"], title: "Jane is still alone", text: "He has followed Red John for twelve years and is no closer." },
      { title: "Patrick Jane, psychic, is on tour", text: "He is still a fraud. His daughter is grown up, and finds the whole thing embarrassing." },
    ],
  },
];
