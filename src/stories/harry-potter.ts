import type { Moment } from "../history.ts";

// The first outcome of every moment is the original. The rest are guesses. A
// choice that borrows the premise of a piece of fan fiction credits it. The words
// are ours.
export const harryPotter: readonly Moment[] = [
  {
    kind: "decision", id: "sorting", year: 1991, when: "First year", who: "Harry Potter",
    question: "The Sorting Hat is on his head. It says that he would do well in Slytherin. What does Harry think?",
    credit: { title: "Better Be Slytherin!", author: "jharad17", url: "https://www.fanfiction.net/s/3736151/1/Better-Be-Slytherin" },
    real: {
      label: "Not Slytherin",
      title: "The hat shouts “Gryffindor!”",
      text: "He sits down next to a boy called Ron, who has gravy on his sleeve.",
      makes: ["red"],
    },
    other: {
      label: "If you say so",
      title: "The hat shouts “Slytherin!”",
      text: "Nobody claps for some time. Then Snape does, once.",
      makes: ["green"],
    },
    more: [{
      label: "What about Hufflepuff?",
      title: "The hat shouts “Hufflepuff!”",
      text: "They have already saved him a seat, and some cake.",
      makes: ["yellow"],
    }],
  },
  {
    kind: "decision", id: "troll", year: 1991, when: "First year", who: "Ron Weasley", needs: ["red"],
    question: "There is a troll in the school, and Hermione does not know. She is crying in the bathroom, because of something that Ron said. What does he do?",
    real: {
      label: "Go and find her",
      title: "Ron knocks the troll out with its own club",
      text: "There are some things that you cannot do together without becoming friends.",
      makes: ["trio"],
    },
    other: {
      label: "Go to bed",
      title: "A teacher finds Hermione",
      text: "She is fine. She sits somewhere else after that.",
      makes: ["duo"],
    },
    more: [{
      label: "Tell a teacher",
      title: "Professor McGonagall knocks out the troll",
      text: "Ron goes with her, to say sorry. He does it so badly that Hermione laughs.",
      makes: ["trio"],
    }],
  },
  {
    kind: "decision", id: "christmas", year: 1991, when: "First year", who: "Harry Potter", needs: ["green"],
    question: "Draco Malfoy has invited him home for Christmas. There will be peacocks. What does Harry say?",
    real: {
      label: "No, thank you",
      title: "Harry stays at school",
      text: "He gets a jumper from Ron's mother, whom he has never met.",
    },
    other: {
      label: "Yes",
      title: "Harry goes to stay with the Malfoys",
      text: "Draco has never had a friend who was not paid to be there. They stay up until four.",
      makes: ["malfoy"],
    },
    more: [{
      label: "Only if Hagrid can come",
      title: "Hagrid meets the peacocks",
      text: "He goes home with one under his coat. Draco has never laughed so much, and does not tell his father.",
      makes: ["malfoy"],
    }],
  },
  {
    kind: "decision", id: "rat", year: 1994, when: "Third year", who: "Harry Potter", unless: ["duo"],
    question: "Ron's rat is really the man who betrayed Harry's parents. Two of their old friends are about to kill him. What does Harry do?",
    real: {
      label: "Stop them",
      title: "The rat escapes",
      text: "He goes to look for his old master.",
      makes: ["rat"],
    },
    other: {
      label: "Look away",
      title: "The rat never leaves the room",
      text: "Sirius Black is a free man by breakfast. Ron needs a new pet.",
      makes: ["justice"],
    },
    more: [{
      label: "Let the cat in",
      title: "Hermione's cat has been waiting for this all year",
      text: "It carries the rat to the Minister for Magic, and drops him on the desk. Sirius Black is a free man by lunchtime.",
      makes: ["justice"],
    }],
  },
  {
    kind: "decision", id: "cup", year: 1995, when: "Fourth year", who: "Harry Potter", needs: ["rat"],
    question: "He and Cedric have reached the winner's cup at the same moment. Cedric says that Harry should have it. What does Harry say?",
    real: {
      label: "We take it together",
      title: "The cup is a trap, and Cedric is killed",
      text: "It carries them to a graveyard, where somebody is waiting for Harry.",
      makes: ["trap"],
    },
    other: {
      label: "You take it",
      title: "Cedric vanishes, and comes back ten minutes later",
      text: "He says that some people in a graveyard were very disappointed to see him.",
      makes: ["wrong"],
    },
    more: [{
      label: "Leave it there",
      title: "They both walk out without it",
      text: "The judges are furious. One of the teachers is a great deal more upset than the others.",
      makes: ["left"],
    }],
  },
  {
    kind: "event", id: "return", year: 1995, when: "Fourth year",
    outcomes: [
      { if: ["trap"], title: "Voldemort is back", text: "The government says that he is not. It says so for a whole year." },
      { if: ["wrong"], title: "Voldemort is still the size of a baby", text: "He needs Harry's blood. He has been sent Cedric's." },
      { title: "Exams are held as usual", text: "Nobody has ever been so happy to sit one." },
    ],
  },
  {
    kind: "decision", id: "tower", year: 1997, when: "Sixth year", who: "Severus Snape", needs: ["trap"],
    question: "Dumbledore is dying already, and has made Snape promise to be the one who kills him. Now they are at the top of the tower. What does Snape do?",
    real: {
      label: "Keep his promise",
      title: "Snape kills Dumbledore",
      text: "Everybody hates him for it. That was the plan.",
      makes: ["alone"],
    },
    other: {
      label: "Break it",
      title: "Snape turns his wand on the Death Eaters",
      text: "He is a much better fighter than he has ever let on.",
      makes: ["alive"],
    },
    more: [{
      label: "Miss",
      title: "Snape misses by a metre",
      text: "He says that it was the wind. Dumbledore lies down anyway, to be polite.",
      makes: ["alive"],
    }],
  },
  {
    kind: "decision", id: "locket", year: 1997, when: "Seventh year", who: "Ron Weasley", needs: ["alone", "trio"],
    question: "They have been camping for months with a cursed necklace and no food. Ron has walked out. He wants to go back. Does he?",
    real: {
      label: "Yes",
      title: "Ron pulls Harry out of a frozen pond",
      text: "Harry says that he took his time.",
    },
    other: {
      label: "No",
      title: "Ron sleeps on his brother's sofa",
      text: "He listens to the news every night. He tells himself that they are better off.",
      makes: ["sofa"],
    },
    more: [{
      label: "Send a message first",
      title: "A small silver dog arrives at the tent",
      text: "It says sorry in Ron's voice, and asks if there is anything to eat. Harry sends back a map.",
    }],
  },
  {
    kind: "decision", id: "forest", year: 1998, when: "Seventh year", who: "Harry Potter", needs: ["alone"],
    question: "He has found out that a piece of Voldemort lives inside him. It will die only if he does. What does he do?",
    real: {
      label: "Walk into the forest",
      title: "Harry lets Voldemort kill him",
      text: "It does not work. It only kills the piece.",
      makes: ["walked"],
    },
    other: {
      label: "Run",
      title: "Harry leaves through a secret passage",
      text: "It comes out in the cellar of a sweet shop. He sits there for some time.",
      makes: ["ran"],
    },
    more: [{
      label: "Say goodbye first",
      title: "Harry's friends walk with him as far as the trees",
      text: "Nobody can think of a joke. He goes on by himself, and it does not kill him after all.",
      makes: ["walked"],
    }],
  },
  {
    kind: "decision", id: "neville", year: 1998, when: "Seventh year", who: "Neville Longbottom", needs: ["walked"],
    question: "Everybody thinks that Harry is dead. Voldemort is inviting them to join him, and Neville has limped to the front. What does he do?",
    real: {
      label: "Tell him no",
      title: "Neville pulls a sword out of a hat",
      text: "He cuts off the snake's head. Six years ago he was afraid of his own toad.",
      makes: ["snake"],
    },
    other: {
      label: "Kneel",
      title: "Neville kneels",
      text: "His grandmother is watching.",
      makes: ["knelt"],
    },
    more: [{
      label: "Ask about the holidays",
      title: "Neville asks how many days off they get",
      text: "Voldemort begins to answer. It gives Harry time to stand up.",
      makes: ["stalled"],
    }],
  },
  {
    kind: "decision", id: "name", year: 2006, when: "Eight years later", who: "Harry Potter", needs: ["snake", "trio"], unless: ["sofa"],
    question: "He has a new son, and Ginny is too tired to argue. What does he call him?",
    real: {
      label: "Albus Severus",
      title: "He is named after two headmasters",
      text: "Ginny gives Harry a look, and lets him have it.",
      makes: ["albus"],
    },
    other: {
      label: "Rubeus",
      title: "He is named after Hagrid",
      text: "Hagrid cries so much that a window breaks.",
      makes: ["rubeus"],
    },
    more: [{
      label: "Dobby",
      title: "He is named after an elf",
      text: "Everyone sends him socks.",
      makes: ["dobby"],
    }],
  },
  {
    kind: "event", id: "ending", year: 2017, when: "The end",
    outcomes: [
      { if: ["albus"], title: "Harry sees his son off to school", text: "His scar has not hurt for nineteen years. All is well." },
      { if: ["rubeus"], title: "Rubeus Potter takes something alive to school", text: "It is in his trunk. It has eaten his socks." },
      { if: ["dobby"], title: "Dobby Potter wears eleven hats to school", text: "He has odd socks on, and nobody has told him to change. His father could not be prouder." },
      { if: ["sofa", "snake"], title: "Harry and Hermione win without Ron", text: "They invite him to everything. He always brings a present, and it is always too expensive." },
      { if: ["malfoy", "snake"], title: "Draco Malfoy is godfather to all of Harry's children", text: "He sends each of them a peacock. Nobody has asked him to stop." },
      { if: ["yellow", "snake"], title: "Hufflepuff wins the war", text: "They have not made a fuss about it. There was a small buffet." },
      { if: ["snake"], title: "Slytherin puts up a statue of Harry", text: "It is the first one that they have had to dust for years. People keep touching it for luck." },
      { if: ["stalled"], title: "Voldemort is beaten in the middle of a sentence", text: "It was about unpaid leave. Neville says that he would not have taken the job." },
      { if: ["knelt"], title: "Harry sits up", text: "He had been pretending. He asks Neville what he thinks he is doing." },
      { if: ["ran"], title: "There is a new man at the sweet shop", text: "He has a fringe, and he will not say where he is from. He gives the children extra." },
      { if: ["alive"], title: "Dumbledore explains everything", text: "He has one good month left. It takes him all of it, and there are slides." },
      { if: ["wrong"], title: "Cedric Diggory plays for England", text: "He still has the cup. He picks it up with tongs." },
      { if: ["left"], title: "The cup is still in the maze", text: "Three gardeners have gone in to fetch it. The school has stopped asking for a fourth." },
      { if: ["justice"], title: "Harry lives with Sirius", text: "Neither of them can cook. They have a motorcycle that flies." },
      { title: "Harry and Ron never get past the riddle", text: "It was made of logic. Behind the next door, Professor Quirrell is still staring at the mirror." },
    ],
  },
];
