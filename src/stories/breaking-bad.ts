import type { Moment } from "../history.ts";

// The first outcome of every moment is the original. The rest are guesses. A
// choice that borrows the premise of a piece of fan fiction credits it. The words
// are ours.
export const breakingBad: readonly Moment[] = [
  {
    kind: "decision", id: "job", year: 2008, when: "Season 1", who: "Walter White",
    question: "He has cancer, and has started making drugs to pay for his treatment. Now a rich old friend offers him a job and says he will cover the bills. What does Walt say?",
    real: {
      label: "No",
      title: "Walt says that he can manage",
      text: "He would rather be a criminal than be grateful.",
      makes: ["cook"],
    },
    other: {
      label: "Yes",
      title: "Walt goes to work in an office",
      text: "He has good insurance and a parking space. He tells nobody about the desert.",
      makes: ["job"],
    },
  },
  {
    kind: "decision", id: "patent", year: 2009, when: "Season 2", who: "Walter White", needs: ["job"],
    question: "The company was built on research that he did when he was young. He finds his own handwriting in an old file. What does he do?",
    real: {
      label: "Put it back",
      title: "Walt closes the drawer",
      text: "He opens it again most days.",
    },
    other: {
      label: "Call a lawyer",
      title: "Walt hires Saul Goodman",
      text: "Saul has a bus bench, a loud tie, and an excellent case.",
      makes: ["sued"],
    },
  },
  {
    kind: "decision", id: "jane", year: 2009, when: "Season 2", who: "Walter White", needs: ["cook"],
    question: "Jesse and his girlfriend Jane are unconscious after taking heroin, and she has begun to choke. She has been blackmailing Walt. What does he do?",
    credit: { title: "Mi calma en la tormenta", author: "Chisheccid", url: "https://www.fanfiction.net/s/14088654/1/Mi-calma-en-la-tormenta" },
    real: {
      label: "Nothing",
      title: "Jane dies while Walt watches",
      text: "He cries. He could have reached her in two steps.",
      makes: ["alone"],
    },
    other: {
      label: "Turn her on her side",
      title: "Jane lives",
      text: "She never knows how close it was. Walt never mentions it.",
      makes: ["jane"],
    },
  },
  {
    kind: "event", id: "planes", year: 2009, when: "Season 2 finale",
    outcomes: [
      { if: ["alone"], title: "Two planes collide above Walt's house", text: "Jane's father was an air traffic controller. He went back to work too soon." },
      { title: "Two planes pass each other above Walt's house", text: "Nobody on the ground looks up." },
    ],
  },
  {
    kind: "decision", id: "leave", year: 2009, when: "Season 2 finale", who: "Jesse Pinkman", needs: ["jane"],
    question: "He has a bag of money, and Jane wants to go to New Zealand. When do they leave?",
    real: {
      label: "Next month",
      title: "Jane takes a look at the accounts",
      text: "She has some questions. By Friday she has some ideas.",
      makes: ["partner"],
    },
    other: {
      label: "Tonight",
      title: "Jesse and Jane fly to New Zealand",
      text: "They do not leave an address.",
      makes: ["away"],
    },
  },
  {
    kind: "decision", id: "gale", year: 2010, when: "Season 3 finale", who: "Jesse Pinkman", needs: ["alone"],
    question: "Walt is about to be killed and replaced by a gentle chemist called Gale. If Gale is dead, they will have to keep Walt. Jesse is standing at Gale's door. What does he do?",
    real: {
      label: "Shoot",
      title: "Jesse kills Gale",
      text: "Walt lives. Jesse is never the same.",
      makes: ["needed"],
    },
    other: {
      label: "Put the gun down",
      title: "Gale offers Jesse a cup of coffee",
      text: "It is the best coffee that he has ever had. Walt's phone rings and rings.",
      makes: ["replaced"],
    },
  },
  {
    kind: "decision", id: "ted", year: 2011, when: "Season 4", who: "Skyler White", needs: ["needed"],
    question: "Her old boss Ted owes a fortune in tax, and an investigation would lead to her. She could pay it with Walt's money. Does she?",
    real: {
      label: "Pay it",
      title: "The money is gone when Walt needs it",
      text: "He had meant to buy his family new names. He lies under the house and laughs.",
      makes: ["trapped"],
    },
    other: {
      label: "Let Ted worry about it",
      title: "The Whites disappear overnight",
      text: "A man who sells vacuum cleaners drives them away. There are plates still on the table.",
      makes: ["vanished"],
    },
  },
  {
    kind: "decision", id: "brock", year: 2011, when: "Season 4 finale", who: "Walter White", needs: ["trapped"],
    question: "Gus Fring wants him dead, and Walt cannot win without Jesse. How does he get Jesse back on his side?",
    real: {
      label: "Poison a child",
      title: "Jesse thinks that Gus did it",
      text: "He helps Walt to kill Gus. The boy recovers.",
      makes: ["won"],
    },
    other: {
      label: "Ask him",
      title: "Jesse says no",
      text: "It is the first honest talk that they have had for a year. It is also the last.",
      makes: ["lost"],
    },
  },
  {
    kind: "decision", id: "empire", year: 2012, when: "Season 5", who: "Walter White", needs: ["won"],
    question: "His partners want to sell up, and his share is five million dollars. What does he do?",
    real: {
      label: "Keep going",
      title: "Walt says that he is building an empire",
      text: "Nobody in his family will eat with him.",
      makes: ["empire"],
    },
    other: {
      label: "Take the money",
      title: "Walt retires",
      text: "He is home by six. Skyler checks the locks anyway.",
      makes: ["retired"],
    },
  },
  {
    kind: "decision", id: "book", year: 2012, when: "Season 5", who: "Hank Schrader", needs: ["empire"],
    question: "Walt's brother-in-law has been hunting him for a year without knowing who he is. He is in Walt's bathroom, and wants something to read. What does he pick up?",
    real: {
      label: "The book of poems",
      title: "Hank finds a note from Gale inside",
      text: "He sits there for a long time.",
      makes: ["found"],
    },
    other: {
      label: "A fishing magazine",
      title: "Hank reads about trout",
      text: "He washes his hands and goes back to the barbecue.",
      makes: ["lucky"],
    },
  },
  {
    kind: "decision", id: "desert", year: 2013, when: "Season 5", who: "Walter White", needs: ["found"],
    question: "Hank has tracked him to the place in the desert where he buried his money. Walt has a gang on the phone. What does he say?",
    real: {
      label: "Come and get me",
      title: "The gang kills Hank",
      text: "Walt changes his mind and tells them to stay away. They come anyway.",
      makes: ["gang"],
    },
    other: {
      label: "Nothing",
      title: "Walt puts the phone down and his hands up",
      text: "Hank reads him his rights twice, because he enjoyed it the first time.",
      makes: ["arrested"],
    },
  },
  {
    kind: "decision", id: "bar", year: 2013, when: "Series finale", who: "Walter White", needs: ["gang"],
    question: "He is hiding in New Hampshire, and has just told the police where he is. He has time to finish his drink. What does he do?",
    real: {
      label: "Go home",
      title: "Walt drives back with a machine gun",
      text: "He tells Skyler the truth. He did it because he liked it.",
      makes: ["back"],
    },
    other: {
      label: "Finish the drink",
      title: "The police find Walt at the bar",
      text: "He asks them to turn the television up.",
      makes: ["caught"],
    },
  },
  {
    kind: "event", id: "ending", year: 2013, when: "The end",
    outcomes: [
      { if: ["back"], title: "Walt dies in a laboratory, and Jesse drives away", text: "Jesse is laughing and crying. He does not look back." },
      { if: ["caught"], title: "Nobody comes for Jesse", text: "Walt tells the police everything. He leaves Jesse until last, and by then it is too late." },
      { if: ["arrested"], title: "Walt goes to prison, and Hank goes to visit", text: "He brings his mineral collection. Walt cannot leave." },
      { if: ["lucky"], title: "Hank is still looking", text: "He tells Walt all about it on Sundays, over a barbecue." },
      { if: ["retired"], title: "Walt owns a car wash", text: "There are five million dollars under it. He hates every single car." },
      { if: ["lost"], title: "Gus opens his fifteenth restaurant", text: "The chicken is excellent. Nobody asks what happened to that teacher." },
      { if: ["vanished"], title: "A quiet family lives in Nebraska", text: "At every parents' evening, the father corrects the chemistry teacher." },
      { if: ["replaced"], title: "Gale runs the laboratory", text: "He has put up a poster about safety. He sings while he works." },
      { if: ["partner"], title: "Walt works for Jane", text: "She has redesigned the label and doubled the profits. He has to ask for days off." },
      { if: ["away"], title: "A postcard comes from New Zealand", text: "It has a drawing of a sheep on it, and no name." },
      { if: ["sued"], title: "Walt's name is on the building", text: "He is still angry about the size of the letters." },
      { title: "Walter White dies at home", text: "The street is full of cars. Jesse stands at the back, in a borrowed suit." },
    ],
  },
];
