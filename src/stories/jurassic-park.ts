import type { Moment } from "../history.ts";

// The first outcome of every moment is the original. The rest are guesses. A
// choice that borrows the premise of a piece of fan fiction credits it. The words
// are ours. The years count
// from the start of the film, and are never shown.
export const jurassicPark: readonly Moment[] = [
  {
    kind: "decision", id: "grant", year: 1, when: "Montana", who: "Alan Grant",
    question: "A rich old man has landed a helicopter on his dig, and opened his champagne. He will pay for three more years of digging if Grant spends a weekend at his park. What does Grant say?",
    real: {
      label: "Yes",
      title: "Grant gets into the helicopter",
      text: "His seat belt has two ends that do not fit. He ties them together.",
      makes: ["came"],
    },
    other: {
      label: "Get off my dig",
      title: "Grant goes back to his bones",
      text: "He makes John Hammond pay for the champagne.",
    },
    more: [{
      label: "Ask for ten years",
      title: "Hammond says yes before Grant can finish",
      text: "Grant spends the whole flight wishing that he had said twenty.",
      makes: ["came"],
    }],
  },
  {
    kind: "decision", id: "crate", year: 1, when: "Montana, a month later", who: "Alan Grant", unless: ["came"],
    question: "A crate has arrived from John Hammond, with holes in it. Inside is something small, with feathers on its head and a great many teeth. What does Grant do?",
    real: {
      label: "Send it back",
      title: "Grant nails the crate shut",
      text: "He looks through the holes for an hour first.",
    },
    other: {
      label: "Let it out",
      title: "Grant gives it half of his sandwich",
      text: "It takes the sandwich, and then his hat.",
      makes: ["pet"],
    },
    more: [{
      label: "Give it to a museum",
      title: "The museum puts it next to the skeletons",
      text: "It stands very still until everybody has gone home.",
      makes: ["museum"],
    }],
  },
  {
    kind: "decision", id: "pay", year: 1, when: "The control room", who: "John Hammond", needs: ["came"],
    question: "He says that he has spared no expense. But the man who runs all the computers, Dennis Nedry, says that he is not paid enough. What does Hammond say?",
    real: {
      label: "That is not my problem",
      title: "Nedry goes to see another company",
      text: "They give him a can of shaving foam, with a secret inside.",
      makes: ["bribed"],
    },
    other: {
      label: "How much would you like?",
      title: "Hammond spares no expense",
      text: "It costs less than the ice cream.",
      makes: ["paid", "open"],
    },
    more: [{
      label: "Offer him shares",
      title: "Nedry now owns two per cent of a dinosaur",
      text: "He would like to know which two per cent.",
      makes: ["paid", "open"],
    }],
  },
  {
    kind: "decision", id: "vending", year: 1, when: "The control room", who: "Ray Arnold", needs: ["bribed"],
    question: "There is a storm coming. Nedry has stood up, and is explaining too carefully that he is only going to get a drink. What does Arnold do?",
    credit: { title: "Jurassic Park: Chaos is Inevitable", author: "Anguirus111", url: "https://www.fanfiction.net/s/2016469/1/Jurassic-Park-Chaos-is-Inevitable" },
    real: {
      label: "Let him go",
      title: "The fences go off",
      text: "Nedry never reaches the boat. He meets something small with a frill.",
      makes: ["off"],
    },
    other: {
      label: "Go with him",
      title: "Arnold catches Nedry in the freezer",
      text: "He has fifteen embryos and no drink.",
      makes: ["caught", "open"],
    },
    more: [{
      label: "Ask for a coffee",
      title: "Nedry writes down the order, and does not come back",
      text: "The fences go off. He never reaches the boat, and Arnold never gets his coffee.",
      makes: ["off"],
    }],
  },
  {
    kind: "decision", id: "flare", year: 1, when: "In the rain", who: "Ian Malcolm", needs: ["off"],
    question: "The tyrannosaurus is out. Grant has made it look the other way with a flare, and is shouting at him to stay still. What does Malcolm do?",
    real: {
      label: "Light another flare",
      title: "The tyrannosaurus chases Malcolm",
      text: "It throws him through a toilet. The lawyer was hiding in there, and is eaten.",
      makes: ["leg"],
    },
    other: {
      label: "Stay still",
      title: "The tyrannosaurus wanders off",
      text: "Malcolm does not say anything for eleven minutes. It is his record.",
      makes: ["still"],
    },
    more: [{
      label: "Explain chaos to it",
      title: "Malcolm gives the tyrannosaurus a lecture",
      text: "It listens for longer than most people do. Then it throws him through a toilet.",
      makes: ["leg"],
    }],
  },
  {
    kind: "event", id: "malcolm", year: 1, when: "That night",
    outcomes: [
      { if: ["leg"], title: "Malcolm lies on a table with his shirt open", text: "He has a broken leg. Nobody knows what happened to the buttons." },
      { if: ["still"], title: "Malcolm explains chaos to the lawyer", text: "The lawyer is still alive. He is beginning to wish that he was not." },
      { title: "Everybody sleeps well", text: "The dinosaurs do as well." },
    ],
  },
  {
    kind: "decision", id: "reboot", year: 1, when: "The control room", who: "John Hammond", needs: ["off"],
    question: "Nedry has locked the computers with a password, and he is dead. Hammond could turn off the whole park, and turn it on again. What does he do?",
    real: {
      label: "Turn it off and on again",
      title: "The raptor fence goes off too",
      text: "It was the only one that Nedry had left on.",
      makes: ["raptors"],
    },
    other: {
      label: "Keep guessing the password",
      title: "Hammond tries “password”",
      text: "The computer says that he did not say the magic word.",
      makes: ["guessing"],
    },
    more: [{
      label: "Ring Nedry's mother",
      title: "Nedry's mother knows the password",
      text: "It is the name of his first hamster. She asks if he is eating properly, and nobody knows what to say.",
      makes: ["hamster"],
    }],
  },
  {
    kind: "decision", id: "lex", year: 1, when: "The control room", who: "Lex Murphy", needs: ["raptors"],
    question: "There are raptors at the door, and they have learned to use the handle. She is twelve, and she is the only person there who understands the computer. Her brother wants a turn. What does she do?",
    real: {
      label: "Do it herself",
      title: "Lex locks the doors",
      text: "She says that it is a Unix system, and that she knows this.",
      makes: ["locked"],
    },
    other: {
      label: "Let Tim have a go",
      title: "Tim opens every gate on the island",
      text: "He says that the button was green.",
      makes: ["gates"],
    },
    more: [{
      label: "Turn off the lights",
      title: "The raptors walk into each other",
      text: "They had only just learned about doors. Lex locks them all in the dark, because she can type without looking.",
      makes: ["locked"],
    }],
  },
  {
    kind: "decision", id: "endorse", year: 1, when: "On the way out", who: "Alan Grant", needs: ["locked"],
    question: "They have all nearly been eaten. Hammond has come to fetch them in a jeep. Will Grant recommend the park?",
    real: {
      label: "No",
      title: "Grant decides not to endorse the park",
      text: "Hammond says that so has he.",
      makes: ["closed"],
    },
    other: {
      label: "With some changes",
      title: "Grant gives the park three stars",
      text: "He takes off one for the raptors, and one for the toilets.",
      makes: ["stars"],
    },
    more: [{
      label: "Ask for his money back",
      title: "Hammond gets out his cheque book",
      text: "Grant did not pay to get in. He takes the money anyway, and nobody mentions the park again.",
      makes: ["closed"],
    }],
  },
  {
    kind: "decision", id: "show", year: 2, when: "Opening day", who: "John Hammond", needs: ["open"],
    question: "The visitors love the tyrannosaurus, but they keep asking to see the raptors. The raptors keep asking to see the visitors. What does Hammond do?",
    real: {
      label: "Keep the fence up",
      title: "Hammond sells raptor hats instead",
      text: "The raptors watch the shop.",
    },
    other: {
      label: "Put on a show",
      title: "The raptors do two shows a day",
      text: "They learn everything very quickly. They have begun to count the audience.",
      makes: ["show"],
    },
    more: [{
      label: "Put in a window",
      title: "Hammond puts in a very thick window",
      text: "The visitors look at the raptors. The raptors look at the hinges.",
      makes: ["window"],
    }],
  },
  {
    kind: "event", id: "ending", year: 2, when: "The end",
    outcomes: [
      { if: ["closed"], title: "The helicopter leaves, and the dinosaurs keep the island", text: "Grant has two children asleep on him. He looks out at some pelicans." },
      { if: ["stars"], title: "The park opens with a longer form to sign", text: "Page nine is about legs. Malcolm wrote it." },
      { if: ["gates"], title: "The dinosaurs run the park", text: "They have learned to use the ice-cream machine. Nobody has gone back to ask how." },
      { if: ["guessing"], title: "Hammond is still guessing", text: "He is on his nine-thousandth try. It was his own birthday, and Nedry had thought that he would get it at once." },
      { if: ["hamster"], title: "There is a statue of a hamster at the gate", text: "It saved everybody's lives. It is slightly bigger than the tyrannosaurus." },
      { if: ["show"], title: "The raptors have the best reviews on the island", text: "There were two hundred people at the last show. The raptors counted a hundred and ninety-nine on the way out." },
      { if: ["window"], title: "The raptors have opened the window", text: "It took them until August. They were seen leaving through the shop, and two of them were wearing hats." },
      { if: ["caught"], title: "The park is full by the summer", text: "The queue for the tyrannosaurus is three hours. Nedry sees the advert from prison." },
      { if: ["paid"], title: "Dennis Nedry is employee of the month", text: "He has a new chair. Every fence works, and nobody says thank you." },
      { if: ["pet"], title: "Grant digs with some help", text: "It is very good at finding bones. It is not so good at leaving them alone." },
      { if: ["museum"], title: "The museum is looking for a night guard", text: "It has already had eleven this year. Visitors say that the raptor looks very well." },
      { title: "Grant finds a perfect raptor in the rock", text: "It took him three years, with a small brush. He says that there is no better way to see one." },
    ],
  },
];
