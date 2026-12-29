import type { Moment } from "../history.ts";

// The first outcome of every moment is the original. The rest are guesses. A
// choice that borrows the premise of a piece of fan fiction credits it. The words
// are ours. The years count
// from the start of the film, and are never shown.
export const lionKing: readonly Moment[] = [
  {
    kind: "decision", id: "cliff", year: 1, when: "The gorge", who: "Scar",
    question: "His brother the king is hanging from a cliff, and is asking for help. There is a stampede underneath. What does Scar do?",
    credit: { title: "What Might Have Been", author: "KungPowKitty", url: "https://www.fanfiction.net/s/2162851/1/What-Might-Have-Been" },
    real: {
      label: "Let him fall",
      title: "Scar throws Mufasa into the stampede",
      text: "He says “Long live the king.” Then he goes to find the boy.",
      makes: ["dead"],
    },
    other: {
      label: "Pull him up",
      title: "Scar pulls Mufasa up",
      text: "He does not know why. He is furious about it for days.",
      makes: ["spared"],
    },
    more: [{
      label: "Ask what is in it for him",
      title: "Mufasa offers Scar half of the kingdom",
      text: "Scar pulls him up at once. He wants it in writing, but none of them can write.",
      makes: ["half"],
    }],
  },
  {
    kind: "decision", id: "job", year: 1, when: "That evening", who: "Scar", needs: ["spared"],
    question: "Mufasa thinks that Scar has saved his life. He wants him to help to run the kingdom. What does Scar say?",
    real: {
      label: "Something sarcastic",
      title: "Scar goes back to his cave",
      text: "He has a new plan. It has antelopes in it.",
    },
    other: {
      label: "Yes",
      title: "Scar takes the job",
      text: "It turns out that he likes lists.",
      makes: ["job"],
    },
    more: [{
      label: "Yes, if his friends can come",
      title: "Three hyenas join the meetings",
      text: "They laugh at everything. Mufasa thinks that it is his jokes.",
      makes: ["council"],
    }],
  },
  {
    kind: "decision", id: "run", year: 1, when: "The gorge", who: "Simba", needs: ["dead"],
    question: "His father is dead, and his uncle says that it is his fault. His uncle tells him to run away and never come back. What does he do?",
    real: {
      label: "Run",
      title: "Simba runs into the desert",
      text: "Three hyenas are sent after him. They say that they caught him.",
      makes: ["ran"],
    },
    other: {
      label: "Go home to his mother",
      title: "Simba tells his mother everything",
      text: "He tells her that he killed his father. She asks him who said so.",
      makes: ["told"],
    },
    more: [{
      label: "Hide and listen",
      title: "Simba hears Scar talking to himself",
      text: "He does it a lot, and it is mostly about how clever he is. Simba tells his mother every word.",
      makes: ["told"],
    }],
  },
  {
    kind: "decision", id: "sarabi", year: 1, when: "Pride Rock", who: "Sarabi", needs: ["told"],
    question: "She knows that Scar is lying, and she cannot prove it. He is already sitting in the king's place. What does she do?",
    real: {
      label: "Wait",
      title: "Sarabi keeps Simba close",
      text: "She counts the hyenas every night. There are more each time.",
    },
    other: {
      label: "Say so in front of everyone",
      title: "Sarabi asks Scar one question",
      text: "She asks how he knew that there would be a stampede. Eleven lionesses stand up.",
      makes: ["sarabi"],
    },
    more: [{
      label: "Ask the hyenas",
      title: "The hyenas tell her everything for half an antelope",
      text: "Scar had promised them a whole one, and had not paid.",
      makes: ["sarabi"],
    }],
  },
  {
    kind: "decision", id: "timon", year: 1, when: "The desert", who: "Timon", needs: ["ran"],
    question: "He and Pumbaa have found a lion cub, half dead. Lions eat people like them. What does Timon do?",
    real: {
      label: "Keep him",
      title: "Simba grows up on beetles",
      text: "Timon says that it was his idea to have a lion on their side.",
      makes: ["bugs"],
    },
    other: {
      label: "Back away slowly",
      title: "An old baboon picks Simba up",
      text: "Rafiki had been following him the whole time, and complaining about the sand.",
      makes: ["monk"],
    },
    more: [{
      label: "Make him promise",
      title: "Simba puts his paw print on a leaf",
      text: "It says that he will not eat them. Pumbaa eats the leaf.",
      makes: ["bugs"],
    }],
  },
  {
    kind: "event", id: "rain", year: 2, when: "Years later",
    outcomes: [
      { if: ["ran"], title: "The rain stops, and the herds leave", text: "The hyenas say that there is no food. Scar says that this is their fault." },
      { if: ["told"], unless: ["sarabi"], title: "The rain stops, and the herds leave", text: "Simba watches from the back of the cave. He has begun to grow a mane." },
      { title: "It rains, and the grass grows back", text: "There are zebras as far as you can see. Nobody writes a song about it." },
    ],
  },
  {
    kind: "decision", id: "nala", year: 2, when: "The jungle", who: "Nala", needs: ["bugs"],
    question: "She has found Simba alive, and he sleeps in a hammock. At home, everyone is starving. What does she do?",
    real: {
      label: "Tell him to come home",
      title: "Nala and Simba have a fight",
      text: "She says that he is not the lion that she remembers. He says that this is the point.",
    },
    other: {
      label: "Ask if there is another hammock",
      title: "Nala stays",
      text: "She tells herself that it is just for one night.",
      makes: ["hammock"],
    },
    more: [{
      label: "Say that she will do it herself",
      title: "Nala leaves without him",
      text: "It is about an hour before Simba starts to feel silly.",
    }],
  },
  {
    kind: "decision", id: "sky", year: 2, when: "The jungle", who: "Simba", needs: ["bugs"], unless: ["hammock"],
    question: "His father has just spoken to him from a cloud. It was not a short speech. What does Simba do?",
    real: {
      label: "Go home",
      title: "Simba goes back to face Scar",
      text: "Rafiki hits him on the head with a stick, to help him decide.",
      makes: ["back"],
    },
    other: {
      label: "Go back to bed",
      title: "Simba decides that it was something he ate",
      text: "It had been a very large beetle.",
      makes: ["bed"],
    },
    more: [{
      label: "Argue with it",
      title: "Simba argues with a cloud",
      text: "He makes some good points. It rains on him, and only on him, until he agrees to go home.",
      makes: ["back"],
    }],
  },
  {
    kind: "decision", id: "mercy", year: 2, when: "Pride Rock", who: "Scar", needs: ["back"],
    question: "Simba has won. He tells Scar to run away, and never come back. What does Scar do?",
    real: {
      label: "Attack him",
      title: "Scar falls, and the hyenas are waiting",
      text: "He had just told everyone that it was all the hyenas' idea. They heard him.",
      makes: ["fell"],
    },
    other: {
      label: "Run away",
      title: "Scar runs into the desert",
      text: "It is a long way. He had always wondered how far the boy got.",
      makes: ["exile"],
    },
    more: [{
      label: "Say sorry",
      title: "Scar apologises",
      text: "It is the worst apology that anyone has ever heard. Most of it is about how hard this has been for him.",
      makes: ["sorry"],
    }],
  },
  {
    kind: "decision", id: "hammock", year: 2, when: "The desert", who: "Timon", needs: ["exile"],
    question: "He and Pumbaa have found an old lion, half dead. He is rude to both of them. What does Timon do?",
    real: {
      label: "Not again",
      title: "Timon backs away slowly",
      text: "He says that one was plenty.",
    },
    other: {
      label: "Offer him a beetle",
      title: "Scar says that it is disgusting",
      text: "Then he asks if there are any more.",
      makes: ["worries"],
    },
    more: [{
      label: "Use him as a rug",
      title: "Scar lies on the floor, and Timon calls it a rug",
      text: "Scar agrees to it, as long as nobody stands on his face.",
      makes: ["rug"],
    }],
  },
  {
    kind: "event", id: "ending", year: 3, when: "The end",
    outcomes: [
      { if: ["fell"], title: "Simba holds up a cub of his own", text: "It is raining at last. Everyone sings, including the ones who will be eaten." },
      { if: ["worries"], title: "Scar has no worries", text: "He has a hammock and a small circle of friends. He still does the voice." },
      { if: ["rug"], title: "Scar is a very handsome rug", text: "He has shade, and three meals a day. Pumbaa always wipes his feet." },
      { if: ["sorry"], title: "Scar tells the cubs a bedtime story", text: "In his version, there was no stampede, and he was very brave. They never let him finish." },
      { if: ["exile"], title: "Simba is king, and he checks the horizon", text: "He sleeps with one eye open. It gives him something in common with his father." },
      { if: ["hammock"], title: "There are two lions in the jungle, and then five", text: "They are the fattest lions in Africa. None of them has ever seen a zebra." },
      { if: ["bed"], title: "Simba is still in his hammock", text: "There is a cloud that follows him about. He has bought a hat." },
      { if: ["monk"], title: "A lion lives in the baboon's tree", text: "He knows a great deal about painting. He falls out twice a week." },
      { if: ["sarabi"], title: "Queen Sarabi rules, and nobody argues", text: "Simba will be king one day. She says that he can start by tidying his cave." },
      { if: ["told"], title: "Simba waits until he is bigger than Scar", text: "It takes four years. He says good morning to him every day, and he smiles a little more each time." },
      { if: ["council"], title: "The hyenas are in charge of lunch", text: "There is a lot less of it than there used to be. Everyone agrees that the meetings are more fun." },
      { if: ["job"], title: "Scar has reorganised the kingdom", text: "The antelopes now arrive in alphabetical order. Mufasa is a little afraid of him." },
      { if: ["half"], title: "There is a line down the middle of the kingdom", text: "Scar has the half with the shade. The zebras walk all the way round it." },
      { title: "Mufasa is alive, and Scar is still plotting", text: "This is his ninth plan. Zazu keeps a list of them, and Mufasa thinks that they are games." },
    ],
  },
];
