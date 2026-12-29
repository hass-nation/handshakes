import type { Moment } from "../history.ts";

// The first outcome of every moment is the original. The rest are guesses. A
// choice that borrows the premise of a piece of fan fiction credits it. The words
// are ours.
export const avengers: readonly Moment[] = [
  {
    kind: "decision", id: "quill", year: 2018, when: "Infinity War, on Titan", who: "Peter Quill",
    question: "They have almost pulled the glove off Thanos. Then Quill finds out that Thanos has killed the woman he loves. What does he do?",
    real: {
      label: "Hit him",
      title: "Thanos wakes up",
      text: "He keeps the glove. They were about two seconds away.",
      makes: ["awake"],
    },
    other: {
      label: "Wait two seconds",
      title: "The glove comes off",
      text: "Then Quill hits him, for quite a long time.",
      makes: ["glove"],
    },
    more: [{
      label: "Start dancing",
      title: "Quill dances, and everybody else pulls",
      text: "It is mostly to calm himself down. The glove comes off in the second verse.",
      makes: ["danced"],
    }],
  },
  {
    kind: "decision", id: "stone", year: 2018, when: "Infinity War, on Titan", who: "Doctor Strange", needs: ["awake"],
    question: "He has looked at fourteen million futures, and they win in one. Thanos will kill Tony Stark unless Strange gives him the Time Stone. What does he do?",
    real: {
      label: "Hand it over",
      title: "Thanos lets Tony live",
      text: "Strange says that there was no other way. He does not say what he means.",
      makes: ["traded"],
    },
    other: {
      label: "Keep it",
      title: "Tony dies, and Strange disappears with the stone",
      text: "That was not the one.",
      makes: ["kept"],
    },
    more: [{
      label: "Give him a fake",
      title: "Thanos puts a green paperweight in his glove",
      text: "He goes away very pleased. Strange tells the others to act surprised.",
      makes: ["fake"],
    }],
  },
  {
    kind: "decision", id: "axe", year: 2018, when: "Infinity War, in Wakanda", who: "Thor", needs: ["traded"],
    question: "He is falling out of the sky towards Thanos, with the best axe in the universe. Where does he aim?",
    credit: { title: "Too Close for Comfort", author: "Jerry236", url: "https://www.fanfiction.net/s/13452848/1/Too-Close-for-Comfort" },
    real: {
      label: "The chest",
      title: "The axe goes in, and Thanos smiles",
      text: "He says that Thor should have gone for the head. Then he snaps his fingers.",
      makes: ["snap"],
    },
    other: {
      label: "The head",
      title: "Thor goes for the head",
      text: "It is over before Thanos can say anything about it.",
      makes: ["head"],
    },
    more: [{
      label: "The hand",
      title: "Thor cuts off the glove",
      text: "It lands in a tree. A raccoon has it within a minute.",
      makes: ["raccoon"],
    }],
  },
  {
    kind: "event", id: "dust", year: 2018, when: "Infinity War",
    outcomes: [
      { if: ["snap"], title: "Half of everyone turns to dust", text: "It is random, and it is fair. Thanos is very proud of that." },
      { title: "Everyone is still here", text: "The traffic is terrible. For a day or two, people do not mind." },
    ],
  },
  {
    kind: "decision", id: "thor", year: 2018, when: "That evening", who: "Thor", needs: ["head"],
    question: "He is holding a glove that can do anything at all, and nobody is looking. What does he do?",
    real: {
      label: "Give it to someone sensible",
      title: "Thor hands it to Captain America",
      text: "Captain America holds it a long way from his body.",
    },
    other: {
      label: "Try it on",
      title: "Thor makes one small wish",
      text: "Every cup in the universe is now full of beer.",
      makes: ["beer"],
    },
    more: [{
      label: "Wish for his brother",
      title: "Loki is standing right behind him",
      text: "He says that he was never really dead. He asks if he can see the glove.",
      makes: ["loki"],
    }],
  },
  {
    kind: "decision", id: "mouse", year: 2023, when: "Five years later", who: "A rat", needs: ["snap"],
    question: "It is walking about in a van, in a storage unit in San Francisco. There is a button. What does it do?",
    real: {
      label: "Step on it",
      title: "Ant-Man falls out of the van",
      text: "He thinks that he has been away for five hours. He has an idea about time travel.",
      makes: ["scott"],
    },
    other: {
      label: "Step round it",
      title: "The rat finds half a biscuit",
      text: "It is a good day for the rat.",
      makes: ["biscuit"],
    },
    more: [{
      label: "Chew the wires",
      title: "The van starts by itself",
      text: "Ant-Man comes out backwards, and rather small. It is a minute before anyone sees him.",
      makes: ["scott"],
    }],
  },
  {
    kind: "decision", id: "tony", year: 2023, when: "Endgame", who: "Tony Stark", needs: ["scott"],
    question: "He has a daughter now, and a house by a lake. His old friends want him to risk all of it to bring everybody back. What does he do?",
    real: {
      label: "Work it out",
      title: "Tony invents time travel before bed",
      text: "He sits down when he sees the answer. He swears, and so does his daughter.",
      makes: ["plan"],
    },
    other: {
      label: "Send them home",
      title: "Tony makes everyone lunch",
      text: "They eat it on the porch. Nobody says very much.",
      makes: ["lake"],
    },
    more: [{
      label: "Ask his daughter",
      title: "Morgan says yes",
      text: "She is four. She also says yes to an ice lolly, and Tony has to do both.",
      makes: ["plan"],
    }],
  },
  {
    kind: "decision", id: "photo", year: 2023, when: "That night", who: "Tony Stark", needs: ["lake"],
    question: "He is washing up. There is a photograph of him and Peter Parker behind the plates. What does he do with it?",
    real: {
      label: "Put it back",
      title: "Tony finishes the dishes",
      text: "He turns it to face the wall. Then he turns it round again.",
    },
    other: {
      label: "Take it to the garage",
      title: "Tony does it all by himself",
      text: "He is gone for eleven seconds. He comes back with grey hair, six stones and a boy.",
      makes: ["alone"],
    },
    more: [{
      label: "Show it to his daughter",
      title: "Tony tells Morgan about Peter",
      text: "She asks when he is coming to visit. Tony says that it is time for bed.",
    }],
  },
  {
    kind: "decision", id: "cliff", year: 2023, when: "Endgame, on Vormir", who: "Natasha Romanoff", needs: ["plan"],
    question: "She and Clint have come for the Soul Stone. One of them has to die for it, and they are fighting over who it will be. What does she do?",
    real: {
      label: "Let go of his hand",
      title: "Natasha falls",
      text: "She tells him that it is all right.",
    },
    other: {
      label: "Hold on to the rock",
      title: "Clint falls",
      text: "He was always slightly faster than he let her think.",
      makes: ["clint"],
    },
    more: [{
      label: "Push the guide",
      title: "The man with the red face falls",
      text: "It does not count, because nobody loves him. While Clint is laughing, Natasha lets go.",
    }],
  },
  {
    kind: "decision", id: "snap", year: 2023, when: "Endgame", who: "Tony Stark", needs: ["plan"],
    question: "Thanos is back, and Tony has just stolen the stones from him. They will kill anyone who uses them, or anyone human. What does he do?",
    real: {
      label: "Snap his fingers",
      title: "Tony wins the war",
      text: "He tells Thanos who he is first. He does not live long after that.",
      makes: ["hero"],
    },
    other: {
      label: "Throw them to Captain Marvel",
      title: "Captain Marvel wins the war",
      text: "She catches them with one hand. She says that it tickles.",
      makes: ["home"],
    },
    more: [{
      label: "Throw them to the Hulk",
      title: "The Hulk wins the war",
      text: "He had already ruined one arm doing this. He says that he was only using the other one for lunch.",
      makes: ["home"],
    }],
  },
  {
    kind: "decision", id: "dance", year: 2023, when: "Endgame", who: "Steve Rogers", needs: ["plan"],
    question: "He has to take the stones back to where they came from. It will take five seconds. In 1948 there is a woman who is still waiting for a dance. What does he do?",
    real: {
      label: "Stay for the dance",
      title: "Steve comes back seventy years older",
      text: "He is sitting on a bench by the lake. He will not say how it was.",
      makes: ["bench"],
    },
    other: {
      label: "Come straight back",
      title: "Steve is back in five seconds",
      text: "He looks as if he has been crying. He says that it was the wind.",
      makes: ["prompt"],
    },
    more: [{
      label: "Do both",
      title: "Steve is back in five seconds, with lipstick on his collar",
      text: "He says that they are taking it slowly. He would like to borrow the machine again on Saturday.",
      makes: ["saturday"],
    }],
  },
  {
    kind: "event", id: "ending", year: 2023, when: "The end",
    outcomes: [
      { if: ["hero", "bench"], unless: ["clint"], title: "Steve gives his shield to Sam", text: "There is music playing in an old house. He got his dance." },
      { if: ["home"], title: "Tony is home in time for dinner", text: "He tells the story every night. In his version, the throw was much harder." },
      { if: ["clint"], title: "Natasha teaches Clint's children to shoot", text: "She drives out to the farm every Sunday. She is never late." },
      { if: ["saturday"], title: "Captain America is always busy on Saturdays", text: "Nobody asks. He comes back humming, and the songs are all from 1948." },
      { if: ["prompt"], title: "Captain America is back at work on Monday", text: "He has put his watch away. There is a photograph in it." },
      { if: ["alone"], title: "Tony says that it was nothing", text: "He has already told eleven people how much of a nothing it was. Peter has missed five years of homework." },
      { if: ["lake"], title: "It is quiet at the lake", text: "There are a great many birds now. Tony has learned their names." },
      { if: ["biscuit"], title: "The rat has eleven children", text: "None of them will ever know." },
      { if: ["loki"], title: "There is a gold statue of Loki in every town", text: "He says that he is only looking after the glove. Thor has asked for it back eleven times." },
      { if: ["beer"], title: "Nobody can find any water", text: "Thor says that he will fix it tomorrow. He has said that since Tuesday." },
      { if: ["head"], title: "Thor is unbearable at parties", text: "He has had the axe mounted. There is a plaque, and it says “the head”." },
      { if: ["raccoon"], title: "Rocket owns half of everything", text: "He did not need to snap his fingers. He had a lawyer do it." },
      { if: ["fake"], title: "Thanos is still snapping his fingers", text: "He has tried the other hand. Doctor Strange says that it may need time to warm up." },
      { if: ["kept"], title: "Thanos has five stones and a problem", text: "He is looking for a man in a cape. He has looked in fourteen million places." },
      { if: ["danced"], title: "Thanos would like a rematch", text: "He is in a cell, and he has been practising. The guards say that he is getting quite good." },
      { title: "Peter Quill has saved the universe", text: "He tells everyone that waiting was his idea. For once, it was." },
    ],
  },
];
