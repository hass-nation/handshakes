import type { Moment } from "../history.ts";

// The first outcome of every moment is the original. The rest are guesses. A
// choice that borrows the premise of a piece of fan fiction credits it. The words
// are ours.
export const thrones: readonly Moment[] = [
  {
    kind: "decision", id: "window", year: 2011, when: "Season 1 opening", who: "Jaime Lannister",
    question: "A boy has climbed a tower and seen Jaime with the queen, who is his sister. What does Jaime do?",
    real: {
      label: "Push him",
      title: "Bran Stark falls, and lives",
      text: "He will never walk again. He starts to dream about a raven with three eyes.",
      makes: ["raven"],
    },
    other: {
      label: "Let him climb down",
      title: "Bran tells his mother at dinner",
      text: "So the king hears it as well. The Lannisters leave before the pudding.",
      makes: ["told"],
    },
  },
  {
    kind: "decision", id: "hand", year: 2011, when: "Season 1", who: "Ned Stark", needs: ["raven"],
    question: "His old friend the king wants him to come south and run the country. What does he say?",
    real: {
      label: "Yes",
      title: "Ned takes his daughters to the capital",
      text: "The last man to have the job was poisoned.",
      makes: ["south"],
    },
    other: {
      label: "No",
      title: "Ned stays in Winterfell",
      text: "The king sulks for a week, then gives the job to someone who wants it.",
      makes: ["home"],
    },
  },
  {
    kind: "decision", id: "warn", year: 2011, when: "Season 1", who: "Ned Stark", needs: ["south"],
    question: "He knows that the king's children are not the king's. Whom does he tell first?",
    real: {
      label: "The queen",
      title: "Ned gives Cersei time to run",
      text: "She does not run. The king is dead within days, and Ned is in a cell.",
      makes: ["cell"],
    },
    other: {
      label: "The king",
      title: "Robert breaks a table",
      text: "Then he breaks another one. Cersei is on a ship by the morning.",
      makes: ["exposed"],
    },
  },
  {
    kind: "decision", id: "head", year: 2011, when: "Season 1 finale", who: "Joffrey Baratheon", needs: ["cell"],
    question: "The new king is a boy. Ned has confessed to save his family, and everyone has agreed to let him live. What does Joffrey say?",
    credit: { title: "Ned Stark Lives!", author: "cbstevp", url: "https://www.fanfiction.net/s/8149463/1/Ned-Stark-Lives" },
    real: {
      label: "Cut off his head",
      title: "Ned Stark is executed",
      text: "The North goes to war, and makes Ned's son Robb its king.",
      makes: ["war"],
    },
    other: {
      label: "Send him to the Wall",
      title: "Ned Stark takes the black",
      text: "Joffrey is told that it was his own idea.",
      makes: ["wall"],
    },
  },
  {
    kind: "decision", id: "mother", year: 2012, when: "Season 2", who: "Ned Stark", needs: ["wall"],
    question: "He once promised to tell Jon Snow about his mother. Now they are on the Wall together, and it is a long night. Does he?",
    real: {
      label: "It can wait",
      title: "Ned talks about the weather",
      text: "Jon can tell that there is something else. There is always something else.",
    },
    other: {
      label: "Tell him",
      title: "Jon finds out who he is",
      text: "He says nothing for an hour. Then he asks if she was kind.",
      makes: ["truth"],
    },
  },
  {
    kind: "decision", id: "robb", year: 2012, when: "Season 2", who: "Robb Stark", needs: ["war"],
    question: "He has promised to marry one of Walder Frey's daughters, in return for a bridge. Now he is in love with somebody else. Whom does he marry?",
    real: {
      label: "The woman he loves",
      title: "Robb breaks his promise",
      text: "Walder Frey forgives him, and invites the whole family to a wedding. Almost nobody leaves it.",
      makes: ["wedding"],
    },
    other: {
      label: "Roslin Frey",
      title: "Robb keeps his promise",
      text: "She turns out to be funny. He is annoyed at how wrong he was.",
      makes: ["promise"],
    },
  },
  {
    kind: "decision", id: "march", year: 2013, when: "Season 3", who: "Robb Stark", needs: ["promise"],
    question: "He has never lost a battle, and the road to the capital is open. Where does he take his army?",
    real: {
      label: "Home",
      title: "Robb goes north",
      text: "There is snow on the road, and something behind the snow.",
    },
    other: {
      label: "To the capital",
      title: "Robb takes the Iron Throne",
      text: "He sits on it once. It is very uncomfortable.",
      makes: ["throne"],
    },
  },
  {
    kind: "decision", id: "oberyn", year: 2014, when: "Season 4", who: "Oberyn Martell", needs: ["wedding"],
    question: "He is fighting the Mountain to prove that Tyrion Lannister is innocent. The Mountain is on his back. What does Oberyn do?",
    real: {
      label: "Demand a confession",
      title: "Oberyn gets one, and dies",
      text: "He stood too close.",
      makes: ["condemned"],
    },
    other: {
      label: "Finish it",
      title: "Oberyn wins",
      text: "He bows to the crowd. Tyrion remembers how to breathe.",
      makes: ["innocent"],
    },
  },
  {
    kind: "event", id: "tywin", year: 2014, when: "Season 4 finale",
    outcomes: [
      { if: ["condemned"], title: "Tyrion kills his father and escapes", text: "He leaves the country in a crate." },
      { if: ["innocent"], title: "Tywin congratulates his son", text: "He says it as if it hurts. Tyrion asks him to say it again." },
      { title: "Tywin Lannister writes letters", text: "The war that he planned for has not come. He finds this very suspicious." },
    ],
  },
  {
    kind: "decision", id: "shireen", year: 2015, when: "Season 5", who: "Stannis Baratheon", needs: ["wedding"],
    question: "His army is trapped in the snow. A priestess says that it will melt if he burns his daughter alive. What does he do?",
    real: {
      label: "Burn her",
      title: "The snow melts, and half of the army deserts",
      text: "The rest are dead by nightfall, and so is he.",
      makes: ["burned"],
    },
    other: {
      label: "Send the priestess away",
      title: "Stannis waits for the weather",
      text: "It takes nine days. Shireen teaches the soldiers to read.",
      makes: ["stannis"],
    },
  },
  {
    kind: "decision", id: "raise", year: 2016, when: "Season 6", who: "Melisandre", needs: ["burned"],
    question: "Jon Snow has been murdered by his own men. She has said every prayer that she knows, and nothing has happened. What does she do?",
    real: {
      label: "Ask once more",
      title: "Jon Snow wakes up",
      text: "He is as surprised as anybody.",
      makes: ["jon"],
    },
    other: {
      label: "Give up",
      title: "Jon Snow is burned with the others",
      text: "It is snowing. Nobody makes a speech.",
      makes: ["dead"],
    },
  },
  {
    kind: "event", id: "night", year: 2019, when: "Season 8",
    outcomes: [
      { if: ["jon"], title: "Arya Stark kills the king of the dead", text: "He never sees her coming." },
      { if: ["dead"], title: "The dead walk into Winterfell", text: "Nobody had warned the South. Nobody had asked for help." },
      { title: "The Wall holds", text: "There are enough people to defend it, because they have not spent eight years killing each other." },
    ],
  },
  {
    kind: "decision", id: "bells", year: 2019, when: "Season 8", who: "Daenerys Targaryen", needs: ["jon"],
    question: "She has won. The capital has surrendered, and the bells are ringing. She is on a dragon. What does she do?",
    real: {
      label: "Burn it",
      title: "Daenerys destroys the city",
      text: "It takes an afternoon.",
      makes: ["ashes"],
    },
    other: {
      label: "Land",
      title: "Daenerys walks in through the gate",
      text: "People come out to look at the dragon. A child asks its name.",
      makes: ["queen"],
    },
  },
  {
    kind: "decision", id: "kneel", year: 2019, when: "Series finale", who: "Jon Snow", needs: ["ashes"],
    question: "He loves her, and she says that she is only getting started. What does he do?",
    real: {
      label: "Kill her",
      title: "Jon kills Daenerys",
      text: "Her dragon melts the throne, and carries her away.",
      makes: ["killed"],
    },
    other: {
      label: "Kneel",
      title: "Jon says that she is his queen",
      text: "He has said it so often that it comes out by itself.",
      makes: ["knelt"],
    },
  },
  {
    kind: "event", id: "ending", year: 2019, when: "The end",
    outcomes: [
      { if: ["killed"], title: "Bran Stark is king", text: "Jon goes back to the Wall. They say that nobody has a better story than Bran." },
      { if: ["knelt"], title: "Daenerys sails off to free the rest of the world", text: "The rest of the world has not been asked." },
      { if: ["queen"], title: "Daenerys is queen", text: "Winning was the easy part. On Monday there is a meeting about drains." },
      { if: ["dead"], title: "It is very quiet in the Seven Kingdoms", text: "There is nobody left to sing about it." },
      { if: ["stannis"], title: "King Stannis corrects everyone's grammar", text: "He is fair, and nobody likes him. Shireen will be better." },
      { if: ["throne"], title: "Robb Stark leaves the throne to somebody else", text: "He is home in time for the harvest. The chair is still in the capital, if anyone wants it." },
      { if: ["promise"], title: "Robb is King in the North", text: "He has four children and a very useful bridge." },
      { if: ["truth"], title: "Daenerys gets a letter from her nephew", text: "It is the first one in years that is not a threat. She reads it to the dragons." },
      { if: ["wall"], title: "Ned Stark commands the Wall", text: "He and Jon have the same argument about duty every night. They both look forward to it." },
      { if: ["exposed"], title: "King Robert marries again", text: "Joffrey has been sent to sea. He is sick every day." },
      { if: ["home"], title: "Winter comes, and all the Starks are at home", text: "The rest of the country is on fire. Ned has closed the gate." },
      { title: "King Robert rules for twenty more years", text: "He is bored for all of them. Bran still climbs everything." },
    ],
  },
];
