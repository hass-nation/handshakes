import type { Moment } from "../history.ts";

// The first outcome of every moment is the original. The rest are guesses. A
// choice that borrows the premise of a piece of fan fiction credits it. The words
// are ours.
export const titanic: readonly Moment[] = [
  {
    kind: "decision", id: "ticket", year: 1912, when: "Southampton", who: "Jack Dawson",
    question: "He is in a pub, with five minutes until the ship sails. Someone has bet two tickets on a game of cards. What does he do?",
    real: {
      label: "Bet everything",
      title: "Jack wins with a full house",
      text: "He runs all the way to the ship.",
      makes: ["aboard"],
    },
    other: {
      label: "Keep his money",
      title: "Jack watches the ship leave",
      text: "He has enough for a bed and a pie. He is furious.",
    },
    more: [{
      label: "Cheat",
      title: "Jack wins with five aces",
      text: "There are only supposed to be four. He is on the ship before anyone counts them.",
      makes: ["aboard"],
    }],
  },
  {
    kind: "decision", id: "rail", year: 1912, when: "The second night", who: "Jack Dawson", needs: ["aboard"],
    question: "A young woman has climbed over the rail at the back of the ship. What does he do?",
    real: {
      label: "Talk to her",
      title: "Rose climbs back",
      text: "He tells her how cold the water is. She tells him that he is very rude.",
      makes: ["met"],
    },
    other: {
      label: "Run for an officer",
      title: "An officer helps her back",
      text: "She is at breakfast the next day. Jack never learns her name.",
    },
    more: [{
      label: "Climb over as well",
      title: "They both hang off the back of the ship",
      text: "He says that the view is better from here. She laughs, and then has to be helped back.",
      makes: ["met"],
    }],
  },
  {
    kind: "decision", id: "tea", year: 1912, when: "The fourth day", who: "Rose DeWitt Bukater", needs: ["met"],
    question: "She has told Jack that she is engaged, and that he must leave her alone. She is having tea with her mother. What does she do next?",
    real: {
      label: "Go and find him",
      title: "Rose finds Jack at the front of the ship",
      text: "She says that she has changed her mind. The sun is going down.",
      makes: ["love"],
    },
    other: {
      label: "Finish her tea",
      title: "Rose finishes her tea",
      text: "They are discussing the invitations.",
    },
    more: [{
      label: "Tell the whole table",
      title: "Rose says that she is in love with a man from third class",
      text: "Her mother drops a scone. Rose goes to find him with cream on her glove.",
      makes: ["love"],
    }],
  },
  {
    kind: "decision", id: "iceberg", year: 1912, when: "11.40 at night", who: "William Murdoch",
    question: "He is the officer in charge, and there is an iceberg straight ahead. What does he order?",
    real: {
      label: "Turn",
      title: "The iceberg tears open the side",
      text: "The ship can float with four compartments flooded. It has five.",
    },
    other: {
      label: "Hit it head on",
      title: "The front of the ship is crushed",
      text: "Everyone is thrown out of bed. The rest of the ship stays dry.",
      makes: ["afloat"],
    },
    more: [{
      label: "Full speed backwards",
      title: "The ship stops with a small bump",
      text: "A passenger leans over the rail, and gets some ice for his drink.",
      makes: ["afloat", "bump"],
    }],
  },
  {
    kind: "event", id: "sinking", year: 1912, when: "2.20 in the morning",
    outcomes: [
      { unless: ["afloat"], title: "The Titanic sinks", text: "About 1,500 people die. There were never enough lifeboats." },
      { if: ["bump"], title: "The Titanic spends the night next to an iceberg", text: "The captain says that it is for the view. The band plays until two, because people keep asking." },
      { title: "The Titanic limps towards New York", text: "The passengers complain about the delay." },
    ],
  },
  {
    kind: "decision", id: "lifeboat", year: 1912, when: "The lifeboats", who: "Rose DeWitt Bukater", needs: ["love"], unless: ["afloat"],
    question: "She is in a lifeboat, and it is being lowered. Jack is still on the deck, and says that he will be fine. What does she do?",
    real: {
      label: "Jump back",
      title: "Rose jumps back onto the ship",
      text: "Jack calls her stupid, several times, while he kisses her.",
      makes: ["stayed"],
    },
    other: {
      label: "Stay in the boat",
      title: "Rose watches the ship go down",
      text: "She does not know that Jack has found a door, and has it all to himself.",
      makes: ["parted"],
    },
    more: [{
      label: "Pull him in",
      title: "Rose pulls Jack into the lifeboat",
      text: "He lands on a countess. An officer looks at him, and then looks the other way.",
      makes: ["both"],
    }],
  },
  {
    kind: "decision", id: "door", year: 1912, when: "In the water", who: "Jack Dawson", needs: ["stayed"],
    question: "He and Rose have found a wooden panel. It tips over when they both climb on. What does he do?",
    credit: { title: "A Love That Never Fades", author: "DawsonGurl", url: "https://www.fanfiction.net/s/2007062/1/A-Love-That-Never-Fades" },
    real: {
      label: "Stay in the water",
      title: "Jack makes Rose promise to live",
      text: "A boat comes back. It is too late for him.",
      makes: ["alone"],
    },
    other: {
      label: "Try again",
      title: "They work out how to balance",
      text: "Rose ties her lifejacket underneath. They are both blue, and both alive.",
      makes: ["both"],
    },
    more: [{
      label: "Find some more furniture",
      title: "Jack collects two chairs, a barrel and a cello",
      text: "He ties them together with his braces. It is the ugliest boat in the Atlantic, and it floats.",
      makes: ["both"],
    }],
  },
  {
    kind: "decision", id: "cheque", year: 1912, when: "New York", who: "Jack Dawson", needs: ["love", "afloat"],
    question: "The ship has docked, three days late. Cal offers him a great deal of money to walk away from Rose. What does he do?",
    real: {
      label: "Tear it up",
      title: "Jack hands back the pieces",
      text: "It is a very good moment. They have eleven dollars.",
    },
    other: {
      label: "Take it",
      title: "Jack takes the cheque, and Rose's hand",
      text: "He says that Cal never told him which way to walk.",
      makes: ["rich"],
    },
    more: [{
      label: "Ask for another nought",
      title: "Cal is so angry that he writes it",
      text: "He breaks the pen. Jack thanks him, and leaves with the cheque and Rose.",
      makes: ["rich"],
    }],
  },
  {
    kind: "decision", id: "pier", year: 1912, when: "New York", who: "Rose DeWitt Bukater", needs: ["parted"],
    question: "Cal has a car waiting. Then she sees somebody at the end of the pier, in a borrowed coat, drawing the crowd. What does she do?",
    real: {
      label: "Get into the car",
      title: "Rose tells herself that it was not him",
      text: "She looks out of the back window until they turn the corner.",
    },
    other: {
      label: "Run",
      title: "Rose loses both of her shoes",
      text: "Jack has already drawn her. He had to guess the expression.",
      makes: ["reunited"],
    },
    more: [{
      label: "Send Cal to buy a drawing",
      title: "Cal comes back with a picture of Rose",
      text: "He says that the man would not take any money for it. He thinks that it is a poor likeness.",
      makes: ["sketch"],
    }],
  },
  {
    kind: "decision", id: "name", year: 1912, when: "New York", who: "Rose DeWitt Bukater", needs: ["alone"],
    question: "Cal is looking for her among the survivors. A man with a list asks for her name. What does she say?",
    real: {
      label: "Rose Dawson",
      title: "Rose Dawson walks off the ship",
      text: "Cal never finds her.",
      makes: ["free"],
    },
    other: {
      label: "Rose DeWitt Bukater",
      title: "Cal takes Rose home",
      text: "Her mother cries, and then asks about the wedding.",
    },
    more: [{
      label: "Jack Dawson",
      title: "The man writes down “Jack Dawson”",
      text: "He looks at her over his glasses. She looks back at him until he turns the page.",
      makes: ["free"],
    }],
  },
  {
    kind: "decision", id: "diamond", year: 1996, when: "Eighty-four years later", who: "Rose Dawson", needs: ["free"],
    question: "She is a hundred years old, and has had the diamond all along. The man who has spent years looking for it is asleep downstairs. What does she do with it?",
    real: {
      label: "Drop it in the sea",
      title: "Rose lets it go",
      text: "She makes a small noise, as if she had surprised herself.",
    },
    other: {
      label: "Leave it on his pillow",
      title: "Brock Lovett wakes up with a diamond on his face",
      text: "He sits very still for some time.",
      makes: ["given"],
    },
    more: [{
      label: "Give it to her granddaughter",
      title: "Lizzy says that it is lovely, and is it glass?",
      text: "Rose says that it was a present from somebody awful.",
      makes: ["lizzy"],
    }],
  },
  {
    kind: "event", id: "ending", year: 1996, when: "The end",
    outcomes: [
      { if: ["free"], unless: ["given", "lizzy"], title: "Rose falls asleep, and Jack is waiting on the stairs", text: "The photographs by her bed show everything that she promised to do." },
      { if: ["lizzy"], title: "The most famous diamond in the world is in a bowl of keys", text: "Lizzy wears it to the supermarket. Rose is asleep, and somebody is waiting for her on the stairs." },
      { if: ["free"], title: "The diamond is in a museum", text: "The label says that it was found at sea. Rose thinks that this is very funny." },
      { if: ["alone"], title: "Rose has a very large house", text: "There are no photographs by her bed." },
      { if: ["both"], title: "Jack draws Rose again", text: "She is seventy. He tells her to keep still, and she tells him to hurry up." },
      { if: ["reunited"], title: "The drawing hangs in their kitchen", text: "It has a shoe in it. Nobody believes the story." },
      { if: ["sketch"], title: "There is a drawing on Rose's bedroom wall", text: "Cal has never looked at the back of it. There is an address there, and she knows it by heart." },
      { if: ["parted"], title: "Jack sells drawings in New York", text: "He is good at faces. One of them keeps turning up." },
      { if: ["rich"], title: "Jack and Rose buy an aeroplane", text: "They name it after Cal. It makes a terrible noise." },
      { if: ["love"], title: "Rose walks off the ship with Jack", text: "It is just what she said that she would do." },
      { if: ["aboard"], title: "Rose marries Cal", text: "It is a big wedding. Everybody says how calm she looks." },
      { if: ["afloat"], title: "Jack catches the next ship", text: "It is slower, and the food is better. He wins the ticket at cards." },
      { title: "Jack reads about it in the newspaper", text: "He keeps the money that he did not bet for the rest of his life." },
    ],
  },
];
