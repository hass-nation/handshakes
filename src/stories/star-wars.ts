import type { Moment } from "../history.ts";

// The first outcome of every moment is the original. The rest are guesses. A
// choice that borrows the premise of a piece of fan fiction credits it. The words
// are ours. The years count
// from the first film in the story, and are never shown.
export const starWars: readonly Moment[] = [
  {
    kind: "decision", id: "train", year: 1, when: "Episode I", who: "Obi-Wan Kenobi",
    question: "His dying teacher has asked him to train a boy called Anakin. The Jedi Council thinks that the boy is dangerous. What does he do?",
    real: {
      label: "Train him",
      title: "Anakin becomes a Jedi",
      text: "He is brilliant, and he does not like being told what to do.",
      makes: ["jedi"],
    },
    other: {
      label: "Send him home",
      title: "Anakin goes back to his mother",
      text: "Obi-Wan buys her freedom, and feels a little better.",
      makes: ["home"],
    },
    more: [{
      label: "Ask Yoda to do it",
      title: "Yoda trains the boy himself",
      text: "Anakin is allowed to complain for one minute a day. He looks forward to it.",
      makes: ["yoda"],
    }],
  },
  {
    kind: "decision", id: "windu", year: 14, when: "Episode III", who: "Anakin Skywalker", needs: ["jedi"],
    question: "Palpatine has turned out to be the enemy, and Mace Windu is about to kill him. But Palpatine says that only he can save Anakin's wife. What does Anakin do?",
    credit: { title: "Star Wars: What If?", author: "DarthTindalus", url: "https://www.fanfiction.net/s/13519514/2/Star-Wars-What-If" },
    real: {
      label: "Save Palpatine",
      title: "Anakin becomes Darth Vader",
      text: "He did it to save Padmé. She dies because of it.",
      makes: ["vader"],
    },
    other: {
      label: "Let Windu finish",
      title: "Palpatine dies",
      text: "Padmé is fine. She was always going to be fine.",
      makes: ["light"],
    },
    more: [{
      label: "Arrest Palpatine",
      title: "Palpatine goes on trial",
      text: "He is his own lawyer. He is extremely good at it.",
      makes: ["light", "court"],
    }],
  },
  {
    kind: "event", id: "empire", year: 14, when: "Episode III",
    outcomes: [
      { if: ["vader"], title: "The Republic becomes an empire", text: "The Senate claps." },
      { if: ["light"], title: "The war is over by the end of the week", text: "The Senate argues about who should get the credit." },
      { title: "Palpatine becomes emperor by himself", text: "He keeps looking for an apprentice. None of them last." },
    ],
  },
  {
    kind: "decision", id: "lava", year: 14, when: "Episode III", who: "Obi-Wan Kenobi", needs: ["vader"],
    question: "He has beaten Vader, who was his best friend and is now on fire. What does he do?",
    real: {
      label: "Walk away",
      title: "The Emperor finds Vader alive",
      text: "He is put into a black suit, and never takes it off.",
      makes: ["suit"],
    },
    other: {
      label: "Finish it",
      title: "Obi-Wan buries his friend",
      text: "He says a few words. Nobody else will ever know where it is.",
    },
    more: [{
      label: "Take him to a hospital",
      title: "Obi-Wan signs him in under a false name",
      text: "The Emperor finds him within a week. The black suit was the only thing in his size.",
      makes: ["suit"],
    }],
  },
  {
    kind: "decision", id: "twins", year: 14, when: "Episode III", who: "Yoda", needs: ["vader"],
    question: "Anakin's children must be hidden from the Emperor. How?",
    real: {
      label: "Apart",
      title: "Luke goes to a farm, and Leia to a palace",
      text: "Neither of them is told about the other.",
      makes: ["apart"],
    },
    other: {
      label: "Together",
      title: "Yoda raises them both in a swamp",
      text: "Leia can lift a spaceship by the age of six. Luke can lift Leia.",
      makes: ["pair"],
    },
    more: [{
      label: "Apart, but the other way round",
      title: "Leia goes to the farm, and Luke to the palace",
      text: "She has mended everything on the farm by the age of nine. He is very good at waving.",
      makes: ["swapped"],
    }],
  },
  {
    kind: "decision", id: "tell", year: 14, when: "Episode III", who: "Anakin Skywalker", needs: ["light"],
    question: "Jedi are not allowed to marry, and he has a wife and is about to have twins. Does he tell the Council?",
    real: {
      label: "Keep it quiet",
      title: "Anakin says that they are his cousin's",
      text: "Everybody knows. Obi-Wan has known for years.",
    },
    other: {
      label: "Tell them",
      title: "The Council changes the rule",
      text: "Yoda says that it was a silly rule. He is nearly nine hundred years old, and nobody had asked him.",
      makes: ["rule"],
    },
    more: [{
      label: "Let them find out",
      title: "The twins float into a Council meeting",
      text: "Nobody says anything. Then Yoda says that they have their father's landing.",
      makes: ["rule"],
    }],
  },
  {
    kind: "decision", id: "droid", year: 33, when: "Episode IV", who: "Owen Lars", needs: ["apart"],
    question: "Luke's uncle needs a droid for the farm, and the red one that he bought has just broken down. What does he do?",
    real: {
      label: "Take the blue one",
      title: "R2-D2 comes home with Luke",
      text: "He is carrying a message from a princess, and the plans for the Death Star.",
      makes: ["message"],
    },
    other: {
      label: "Fix the red one",
      title: "The red droid only needed a new fuse",
      text: "It is a very good droid. The blue one is still beeping when they drive away.",
      makes: ["farm"],
    },
    more: [{
      label: "Walk off without one",
      title: "Owen says that the price is a joke",
      text: "The sellers are so offended that they leave the blue one behind. R2-D2 follows Luke home.",
      makes: ["message"],
    }],
  },
  {
    kind: "decision", id: "han", year: 33, when: "Episode IV", who: "Han Solo", needs: ["message"],
    question: "He has been paid, and he does not owe anybody anything. Luke is attacking the Death Star without him. Where does he go?",
    real: {
      label: "Back",
      title: "Han clears the way, and Luke destroys the Death Star",
      text: "He says that he only came to look after his reward.",
      makes: ["boom"],
    },
    other: {
      label: "Away",
      title: "Han pays off his debts",
      text: "He hears about it on the radio. He turns the radio off.",
      makes: ["lost"],
    },
    more: [{
      label: "Nowhere, but Chewbacca has the keys",
      title: "Chewbacca goes back without him",
      text: "He clears the way, and Luke destroys the Death Star. Han watches from the landing pad, with his reward.",
      makes: ["boom"],
    }],
  },
  {
    kind: "decision", id: "swamp", year: 36, when: "Episode V", who: "Luke Skywalker", needs: ["boom", "suit"],
    question: "He is training with Yoda when he sees his friends in pain, far away. Yoda says that it is a trap. What does he do?",
    real: {
      label: "Go to them",
      title: "Luke walks into the trap",
      text: "He loses the fight and his right hand. Vader says that he is his father.",
      makes: ["duel"],
    },
    other: {
      label: "Finish his training",
      title: "Luke stays in the swamp",
      text: "Leia gets out without him. She has some things to say about it.",
      makes: ["trained"],
    },
    more: [{
      label: "Take Yoda with him",
      title: "Yoda gets into the backpack",
      text: "Darth Vader sees who is in there, and says that he will come back another day.",
      makes: ["backpack"],
    }],
  },
  {
    kind: "decision", id: "join", year: 36, when: "Episode V", who: "Luke Skywalker", needs: ["duel"],
    question: "He is hanging over a very long drop. Vader holds out a hand, and says that they could rule the galaxy together. What does Luke do?",
    real: {
      label: "Let go",
      title: "Luke falls, and Leia comes back for him",
      text: "She says that she just knew where he was.",
    },
    other: {
      label: "Take his hand",
      title: "Luke goes with his father",
      text: "It is a long walk to the ship. Neither of them knows what to say.",
      makes: ["heir"],
    },
    more: [{
      label: "Ask about his mother",
      title: "Vader starts to tell him",
      text: "He gets as far as the part about sand. Luke lets go.",
    }],
  },
  {
    kind: "decision", id: "sister", year: 37, when: "Episode VI", who: "Luke Skywalker", needs: ["trained"],
    question: "He has learned that Leia is his sister, and that she could be a Jedi too. What does he do before he faces Vader?",
    real: {
      label: "Go by himself",
      title: "Luke tells her not to follow him",
      text: "She does not say yes.",
    },
    other: {
      label: "Ask her to come",
      title: "Leia builds a lightsaber in an afternoon",
      text: "It took Luke a month. She does not mention this more than twice.",
      makes: ["both"],
    },
    more: [{
      label: "Leave her a note",
      title: "Leia finds it within a minute",
      text: "It says “You are my sister, do not follow me”. She has several questions about the first half.",
    }],
  },
  {
    kind: "decision", id: "strike", year: 37, when: "Episode VI", who: "Luke Skywalker", needs: ["boom", "suit"], unless: ["heir", "both", "backpack"],
    question: "He has beaten Vader, and the Emperor tells him to kill his father. What does he do?",
    real: {
      label: "Throw his lightsaber away",
      title: "Luke says no",
      text: "The Emperor starts to kill him instead.",
      makes: ["refused"],
    },
    other: {
      label: "Strike",
      title: "Luke kills Darth Vader",
      text: "The Emperor is delighted.",
      makes: ["fallen"],
    },
    more: [{
      label: "Sit down",
      title: "Luke sits down on the floor",
      text: "The Emperor had a plan for anger, and another one for fear. He does not have one for this, and he loses his temper.",
      makes: ["refused"],
    }],
  },
  {
    kind: "decision", id: "shaft", year: 37, when: "Episode VI", who: "Darth Vader", needs: ["refused"],
    question: "The Emperor is killing his son in front of him. What does he do?",
    real: {
      label: "Pick up the Emperor",
      title: "Vader throws the Emperor down a shaft",
      text: "It kills him as well. He asks Luke to take off his mask.",
      makes: ["saved"],
    },
    other: {
      label: "Watch",
      title: "Vader does nothing",
      text: "He has had a great deal of practice.",
      makes: ["watched"],
    },
    more: [{
      label: "Stand in the way",
      title: "Vader takes the lightning himself",
      text: "It is very bad for the suit. He falls on the Emperor, and they both go down the shaft as far as the first ledge. Only Vader climbs back.",
      makes: ["saved"],
    }],
  },
  {
    kind: "event", id: "ending", year: 37, when: "The end",
    outcomes: [
      { if: ["saved"], title: "The Empire falls, and Luke sees his father smile", text: "There is a party in a forest. The small furry ones play the drums." },
      { if: ["watched"], title: "Leia is the last Skywalker", text: "Yoda did say that there was another. She is much angrier than Luke was." },
      { if: ["fallen"], title: "The Emperor has a new apprentice", text: "Luke was already wearing black. It saves time." },
      { if: ["both"], title: "Luke and Leia walk in together", text: "Vader looks at one of them, and then at the other. He turns round to face the Emperor." },
      { if: ["backpack"], title: "Yoda has one last fight", text: "He beats the Emperor in four minutes. It takes him eleven to get out of the backpack." },
      { if: ["heir"], title: "Vader and Luke rule the galaxy", text: "It is orderly, and very quiet at dinner." },
      { if: ["boom"], title: "Luke never finds out who his father was", text: "Obi-Wan says that he was a good friend and the best pilot he ever knew. That is all he says." },
      { if: ["lost"], title: "Han Solo has no debts and no friends", text: "He has plenty of room on the ship. Chewbacca is not speaking to him." },
      { if: ["farm"], title: "Luke has a good harvest", text: "He watches the two suns go down, and wonders if anything will ever happen." },
      { if: ["swapped"], title: "Leia only went out to buy a part for the tractor", text: "She came back having destroyed the Death Star. Prince Luke gives her a medal, and asks if they have met." },
      { if: ["pair"], title: "Two Jedi come out of the swamp", text: "They argue all the way to the Emperor's door. They both say that winning was their plan." },
      { if: ["rule"], title: "The Jedi Temple opens a nursery", text: "The furniture has been nailed down. It does not help." },
      { if: ["court"], title: "Palpatine is still appealing", text: "It has been twenty-three years. He says that he is an old man, and that the lightning was an accident." },
      { if: ["light"], title: "Anakin and Padmé live by a lake", text: "The twins can already lift the boat. There is not much sand." },
      { if: ["yoda"], title: "Anakin and Yoda share a hut in a swamp", text: "They are waiting for the right moment to face the Emperor. It has been twenty-three years, and they have only ever argued about the soup." },
      { title: "Anakin Skywalker wins the race again", text: "He is the fastest pilot on the planet, and his mother is in the front row." },
    ],
  },
];
