import type { Moment } from "../history.ts";

// The first outcome of every moment is the original. The rest are guesses. A
// choice that borrows the premise of a piece of fan fiction credits it. The words
// are ours.
export const theOffice: readonly Moment[] = [
  {
    kind: "decision", id: "transfer", year: 2006, when: "Season 2 finale", who: "Jim Halpert",
    question: "He has told Pam that he loves her, and she has kissed him. She is still going to marry Roy. There is a job for him in another town. What does he do?",
    credit: { title: "The Office: Engaged Ain't Married", author: "Donnamour1969", url: "https://www.fanfiction.net/s/13371847/1/The-Office-Engaged-Ain-t-Married" },
    real: {
      label: "Take the job",
      title: "Jim moves to Stamford",
      text: "He has a desk by the window. A man called Andy sings at him.",
      makes: ["stamford"],
    },
    other: {
      label: "Stay",
      title: "Jim comes in on Monday as usual",
      text: "So does Pam. Neither of them does any work, but nobody can tell.",
      makes: ["stayed"],
    },
    more: [{
      label: "Ask Michael what to do",
      title: "Michael asks everybody else, over the loudspeaker",
      text: "Jim is in Stamford by the end of the week.",
      makes: ["stamford"],
    }],
  },
  {
    kind: "decision", id: "roy", year: 2006, when: "That summer", who: "Pam Beesly", needs: ["stayed"],
    question: "The wedding is on Saturday. Jim is two metres away, and is pretending to read a fax. What does she do?",
    real: {
      label: "Call it off",
      title: "Pam cancels the wedding",
      text: "She keeps the ovens. They were a very good price.",
    },
    other: {
      label: "Marry Roy",
      title: "Pam marries Roy",
      text: "He writes his vows on the way there. One of them is about jet skis.",
      makes: ["roy"],
    },
    more: [{
      label: "Ask what the fax says",
      title: "Jim is holding it upside down",
      text: "He has been reading it for an hour. The wedding is off by lunchtime.",
    }],
  },
  {
    kind: "decision", id: "newyork", year: 2007, when: "Season 3 finale", who: "Jim Halpert", needs: ["stamford"],
    question: "He is being interviewed for a big job in New York. In his folder is a note from Pam, with a yoghurt lid that she has made into a medal. What does he do?",
    real: {
      label: "Drive back",
      title: "Jim asks Pam to dinner",
      text: "She was in the middle of an interview. She forgets the question.",
      makes: ["dinner"],
    },
    other: {
      label: "Take the job",
      title: "Jim moves to New York",
      text: "He puts the medal in a drawer. It is a very big drawer.",
      makes: ["corporate"],
    },
    more: [{
      label: "Say that Dwight should get it",
      title: "Jim recommends Dwight, and drives home to Pam",
      text: "He thinks that it is the best joke of his life. Then they ring Dwight.",
      makes: ["dinner", "dwight"],
    }],
  },
  {
    kind: "event", id: "ryan", year: 2007, when: "Season 3 finale",
    outcomes: [
      { unless: ["corporate", "dwight"], title: "Ryan the temp gets the big job", text: "He grows a beard. He tells everyone to call him sir." },
      { if: ["dwight"], title: "Dwight gets the big job", text: "He has banned lunch. Ryan is his temp, and has to carry the sword." },
      { title: "Ryan is still the temp", text: "He tells people that he turned something down." },
    ],
  },
  {
    kind: "decision", id: "quit", year: 2009, when: "Season 5", who: "Michael Scott",
    question: "He has given the company fifteen years, and it has sent a man called Charles to watch him. Charles has cancelled his party. What does Michael do?",
    real: {
      label: "Quit",
      title: "Michael starts his own paper company",
      text: "It is in a cupboard. There is a toilet in it.",
      makes: ["own"],
    },
    other: {
      label: "Cancel the party",
      title: "Michael does what he is told",
      text: "He is quiet for a whole week. People start to miss it.",
      makes: ["charles"],
    },
    more: [{
      label: "Have the party anyway",
      title: "Michael holds the party in the lift",
      text: "Charles has to use the stairs for a week. He asks to be sent back to New York.",
      makes: ["back"],
    }],
  },
  {
    kind: "decision", id: "join", year: 2009, when: "Season 5", who: "Pam Beesly", needs: ["own"],
    question: "Michael is being marched out of the building, and wants to know who is coming with him. Nobody moves. What does Pam do?",
    real: {
      label: "Go with him",
      title: "Pam leaves reception for ever",
      text: "By the time that they reach the car park, she feels sick.",
    },
    other: {
      label: "Look at her phone",
      title: "Pam says that she has a call",
      text: "It is not ringing. Michael waits by the lift for a minute.",
      makes: ["solo"],
    },
    more: [{
      label: "Ask about the pay",
      title: "Michael offers her a pancake a day",
      text: "Pam gets him up to three, and picks up her bag.",
    }],
  },
  {
    kind: "decision", id: "buyout", year: 2009, when: "Season 5", who: "Michael Scott", needs: ["own"], unless: ["solo"],
    question: "His company is a month from failing, but his old boss does not know that, and offers to buy it. What does Michael ask for?",
    real: {
      label: "Their jobs back",
      title: "Michael gets his desk back",
      text: "It is the best deal that he has ever made. He does not know how he did it.",
      makes: ["back"],
    },
    other: {
      label: "Money",
      title: "Michael takes sixty thousand dollars",
      text: "He asks for it in an oversized cheque. He cannot get it into the car.",
      makes: ["rich"],
    },
    more: [{
      label: "The whole company",
      title: "Michael offers to buy them instead",
      text: "They laugh for a long time. Then somebody looks at their accounts, and they stop.",
      makes: ["owner"],
    }],
  },
  {
    kind: "decision", id: "film", year: 2010, when: "The next year", who: "Michael Scott", needs: ["rich"],
    question: "He has some money left, and a script called “Threat Level Midnight 2”. What does he do?",
    real: {
      label: "Save the money",
      title: "Michael opens a savings account",
      text: "He asks the bank if the money gets lonely.",
    },
    other: {
      label: "Make the film",
      title: "Michael hires a helicopter",
      text: "That is the whole budget. The rest of the film happens in the helicopter.",
      makes: ["film"],
    },
    more: [{
      label: "Give it to Ryan",
      title: "Ryan has an idea for a website",
      text: "It sends one message to your phone, your fax and your printer, all at once. Then it barks.",
      makes: ["bark"],
    }],
  },
  {
    kind: "decision", id: "holly", year: 2011, when: "Season 7", who: "Michael Scott", needs: ["back"],
    question: "Holly has said yes. But her parents are getting old, and she needs to move to Colorado. What does he do?",
    real: {
      label: "Go with her",
      title: "Michael says goodbye to everyone",
      text: "He gives his microphone back at the airport.",
      makes: ["colorado"],
    },
    other: {
      label: "Ask her to stay",
      title: "Holly stays in Scranton",
      text: "Her parents move in as well. Michael has always wanted an audience.",
      makes: ["scranton"],
    },
    more: [{
      label: "Drive there at weekends",
      title: "Michael sets off for Colorado every Friday",
      text: "It takes him twenty-six hours. He says hello, and has to set off again.",
      makes: ["commute"],
    }],
  },
  {
    kind: "decision", id: "philly", year: 2013, when: "Season 9", who: "Jim Halpert", needs: ["dinner"],
    question: "He has helped to start a company in Philadelphia, and it is going well. His marriage is not. Where does he go on Monday?",
    real: {
      label: "Home",
      title: "Jim goes back to the paper company",
      text: "He tells Pam that she is enough. He shows her the tape to prove it.",
    },
    other: {
      label: "Philadelphia",
      title: "Jim takes the early train",
      text: "He says that it is only for now. He has said that before.",
      makes: ["philly"],
    },
    more: [{
      label: "Ask Pam to come too",
      title: "The whole family moves to Philadelphia",
      text: "Pam is asked to paint the side of a building. It is four floors high, and she does not look down.",
    }],
  },
  {
    kind: "decision", id: "angela", year: 2013, when: "Season 9", who: "Dwight Schrute",
    question: "He has a ring that was his grandmother's. He could give it to Esther, whose father owns the farm next door, or to Angela. Which?",
    real: {
      label: "Angela",
      title: "Dwight stops Angela's car and proposes",
      text: "He does it through a loudspeaker.",
      makes: ["wedding"],
    },
    other: {
      label: "Esther",
      title: "Dwight gains twelve hectares",
      text: "They shake hands on it. The beets have never looked better.",
      makes: ["beets"],
    },
    more: [{
      label: "Hold a contest",
      title: "Dwight sets nine tests",
      text: "One of them is a goat. Angela wins them all, and says yes before he has asked.",
      makes: ["wedding"],
    }],
  },
  {
    kind: "event", id: "ending", year: 2014, when: "The end",
    outcomes: [
      { if: ["colorado", "dinner", "wedding"], unless: ["philly"], title: "Michael comes back to be Dwight's best man", text: "He has photographs of his children on two phones. One phone was not enough." },
      { if: ["film"], title: "“Threat Level Midnight 2” wins a prize", text: "It is for best helicopter. Michael's speech is longer than the film." },
      { if: ["bark"], title: "Every phone in Scranton barks at three in the morning", text: "So do the printers. Nobody knows how to turn it off, and Michael says that this means it is working." },
      { if: ["rich"], title: "Michael is a guest speaker", text: "Nobody has invited him. He just turns up at schools." },
      { if: ["owner"], title: "Michael Scott owns the whole company", text: "There is a party every day, and there is a committee to plan it. It has never made any money." },
      { if: ["solo"], title: "The Michael Scott Paper Company is still open", text: "It has one member of staff. There are pancakes on Thursdays." },
      { if: ["charles"], title: "Scranton is the most efficient branch in the company", text: "The film crew packed up and left years ago. There was nothing to film." },
      { if: ["commute"], title: "Michael knows everyone at a petrol station in Iowa", text: "It is halfway. He and Holly were married there, between the ice and the crisps." },
      { if: ["scranton"], title: "Michael Scott is still the manager", text: "This is his thirtieth year. He has given himself a prize for it." },
      { if: ["roy"], title: "Pam still answers the phones", text: "Jim still walks past to get a sweet. There are nine years of sweets in his desk." },
      { if: ["corporate"], title: "Jim runs the whole company", text: "He puts Dwight's stapler in jelly from two hours away. It takes a great deal of paperwork." },
      { if: ["philly"], title: "Jim watches the last episode on a train", text: "Pam looks happy in it. It was filmed some time ago." },
      { if: ["dwight", "beets"], title: "The head office is now a barn", text: "Dwight runs the company from there, with Esther. Everyone is paid in beets, and nobody has dared to complain." },
      { if: ["beets", "stayed"], title: "Jim and Pam run the office, and nobody else comes", text: "Dwight has a farm to look after. Jim sends him a fax from the future every Friday." },
      { if: ["stayed"], title: "Jim and Pam have been married for years", text: "The film crew says that it was a very short love story. They mostly filmed Kevin." },
      { title: "Dwight owns every beet in Pennsylvania", text: "Angela has eleven cats. She has named the meanest one after him." },
    ],
  },
];
