import type { Moment } from "../history.ts";

// The first outcome of every moment is the one that aired. The rest are guesses.
// Some choices only come up once the story has changed. A choice that borrows the
// premise of a piece of fan fiction credits it. The words are ours.
export const friends: readonly Moment[] = [
  {
    kind: "decision", id: "barry", year: 1994, when: "Season 1 opening", who: "Rachel Green",
    question: "She is about to marry Barry, an orthodontist, and has just realised that she would rather not. What does she do?",
    credit: { title: "Yours Truly", author: "2good2betrue", url: "https://www.fanfiction.net/s/7952309/1/Yours-Truly" },
    real: {
      label: "Climb out of the window",
      title: "Rachel runs into Central Perk in a wedding dress",
      text: "She only knows one person in the city. Monica lets her have the spare room.",
      makes: ["ny"],
    },
    other: {
      label: "Marry him",
      title: "Rachel marries Barry",
      text: "It is a lovely wedding. Everyone's teeth are perfect.",
      makes: ["barry"],
    },
  },
  {
    kind: "decision", id: "slip", year: 1995, when: "Season 1 finale", who: "Chandler Bing", needs: ["ny"],
    question: "Rachel is opening a birthday present from Ross, who is on his way to China. Chandler knows that Ross is in love with her. What does he say?",
    real: {
      label: "Too much",
      title: "Chandler lets it slip",
      text: "Rachel goes to meet Ross at the airport. He gets off the plane with a girlfriend called Julie.",
      makes: ["knows"],
    },
    other: {
      label: "Nice present",
      title: "Chandler makes a joke instead",
      text: "It is not one of his best. Nobody notices why.",
    },
  },
  {
    kind: "event", id: "tape", year: 1996, when: "Season 2",
    outcomes: [
      { if: ["knows"], title: "Ross and Rachel get together", text: "An old video shows that he was ready to take her to the prom when her date was late. She crosses the room and kisses him.", makes: ["couple"] },
      { if: ["ny"], title: "Ross and Julie get a cat", text: "Then they get another one, to keep it company." },
      { title: "Ross goes on a lot of first dates", text: "He tells all of them about dinosaurs." },
    ],
  },
  {
    kind: "decision", id: "prom", year: 1996, when: "Season 2", who: "Ross Geller", needs: ["ny"], unless: ["knows"],
    question: "He is helping Monica to clear out a cupboard, and finds the video of her prom night with Rachel. He knows what is on it. What does he do?",
    real: {
      label: "Put it back",
      title: "The tape goes back in its box",
      text: "He writes “Taxes” on the label, so that nobody will look.",
    },
    other: {
      label: "Play it for everyone",
      title: "Rachel watches it twice",
      text: "Julie is very kind about it. She keeps the cats.",
      makes: ["couple"],
    },
  },
  {
    kind: "decision", id: "late", year: 1997, when: "Season 3", who: "Rachel Green", needs: ["couple"],
    question: "She has to work late on their anniversary. Ross arrives at her office with a picnic, and sets fire to some of it. What does she do?",
    real: {
      label: "Send him home",
      title: "Ross and Rachel have a row",
      text: "It goes on until she says that they should take a break.",
      makes: ["break"],
    },
    other: {
      label: "Eat the picnic",
      title: "Rachel has dinner on her desk with Ross",
      text: "The work is late. Nobody at the office can remember why it mattered.",
      makes: ["steady"],
    },
  },
  {
    kind: "decision", id: "chloe", year: 1997, when: "Season 3", who: "Ross Geller", needs: ["break"],
    question: "Rachel has asked for a break, and he is in a bar feeling sorry for himself. Chloe from the copy shop wants to dance. What does he do?",
    real: {
      label: "Stay and dance",
      title: "Ross spends the night with Chloe",
      text: "Rachel rings in the morning to make up. By the evening she knows, and it is over.",
      makes: ["split"],
    },
    other: {
      label: "Go and say sorry",
      title: "Ross walks forty blocks in the rain",
      text: "Rachel has been trying to ring him all night.",
      makes: ["steady"],
    },
  },
  {
    kind: "decision", id: "letter", year: 1997, when: "Season 4 opening", who: "Ross Geller", needs: ["split"],
    question: "Rachel will take him back if he accepts everything in her letter. It is eighteen pages long, and he fell asleep reading it. What does he tell her?",
    real: {
      label: "They were on a break",
      title: "Ross cannot let it go",
      text: "They break up again. The whole building hears why.",
    },
    other: {
      label: "The truth",
      title: "Ross admits that he fell asleep",
      text: "Rachel is furious, and then reads it to him out loud. It takes until two in the morning.",
      makes: ["steady"],
    },
  },
  {
    kind: "decision", id: "london", year: 1998, when: "Season 4 finale", who: "Joey Tribbiani", needs: ["split"], unless: ["steady"],
    question: "It is the night before Ross marries Emily in London. Joey is homesick, and a bridesmaid offers to cheer him up. Where does he go?",
    real: {
      label: "With the bridesmaid",
      title: "Monica knocks, and only Chandler is in",
      text: "She was looking for Joey. She stays anyway.",
      makes: ["night"],
    },
    other: {
      label: "Back to his room",
      title: "Monica knocks, and Joey opens the door",
      text: "It lasts for two weeks, and most of the food in her fridge.",
    },
  },
  {
    kind: "decision", id: "altar", year: 1998, when: "Season 4 finale", who: "Ross Geller", needs: ["split"], unless: ["steady"],
    question: "He is at the altar with Emily, and only has to repeat her name. What does he say?",
    real: {
      label: "Rachel",
      title: "Ross says the wrong name",
      text: "Emily finishes the ceremony, hits him, and leaves through a bathroom window.",
      makes: ["said"],
    },
    other: {
      label: "Emily",
      title: "Ross says the right name",
      text: "Rachel, who has flown over to stop the wedding, claps with everyone else.",
      makes: ["emily"],
    },
  },
  {
    kind: "decision", id: "again", year: 1998, when: "Season 5 opening", who: "Chandler Bing", needs: ["night"],
    question: "He and Monica agreed that it was only a London thing. Now they are home. What does he do?",
    credit: { title: "London Baby", author: "newreader81", url: "https://www.fanfiction.net/s/14373560/1/London-Baby" },
    real: {
      label: "Say he is still on London time",
      title: "Chandler and Monica keep it a secret",
      text: "They hide it from the others for months, mostly in cupboards.",
      makes: ["mondler"],
    },
    other: {
      label: "Leave it in London",
      title: "Chandler never brings it up",
      text: "Neither does Monica. They are both very polite about it.",
    },
  },
  {
    kind: "decision", id: "ban", year: 1998, when: "Season 5", who: "Ross Geller", needs: ["emily"],
    question: "Emily will only be happy if he promises never to see Rachel again. Does he?",
    real: {
      label: "Promise",
      title: "Ross moves to London",
      text: "He tells Rachel in a letter. It is one page long, and she reads all of it.",
    },
    other: {
      label: "Refuse",
      title: "Ross flies home on his own",
      text: "He has been divorced twice, and has a suitcase of Emily's by mistake.",
      makes: ["free"],
    },
  },
  {
    kind: "decision", id: "leave", year: 1999, when: "Season 5", who: "Rachel Green", needs: ["barry"],
    question: "She has been married to Barry for five years. She walks past a coffee house and sees Monica laughing with people that she does not know. What does she do?",
    real: {
      label: "Keep walking",
      title: "Rachel is late for lunch",
      text: "She thinks about it all afternoon.",
    },
    other: {
      label: "Go in",
      title: "Rachel does not go home",
      text: "She orders a coffee, and then asks if they need a waitress.",
      makes: ["ny", "escape"],
    },
  },
  {
    kind: "decision", id: "meddle", year: 1999, when: "Season 5", who: "Rachel Green", needs: ["ny"], unless: ["mondler"],
    question: "She has noticed how Chandler looks at Monica when he thinks nobody can see. What does she do about it?",
    credit: { title: "The One Where Rachel Meddles", author: "Oldreruns", url: "https://www.fanfiction.net/s/13477046/1/The-One-Where-Rachel-Meddles" },
    real: {
      label: "Mind her own business",
      title: "Rachel says nothing",
      text: "It is the hardest thing that she has ever done.",
    },
    other: {
      label: "Meddle",
      title: "Rachel locks them both on the balcony",
      text: "She says that she has lost the key. It takes them an hour, and they do not want to come in.",
      makes: ["mondler"],
    },
  },
  {
    kind: "decision", id: "vegas", year: 1999, when: "Season 6 opening", who: "Ross Geller", needs: ["said"],
    question: "He and Rachel got married in Las Vegas, and were too drunk to notice. He has promised to get it cancelled. Does he?",
    real: {
      label: "Only say that he has",
      title: "Ross is married, and Rachel does not know",
      text: "She finds out. It ends in his third divorce.",
    },
    other: {
      label: "Get it cancelled",
      title: "Ross fills in the form",
      text: "He is so proud of it that he shows people.",
    },
  },
  {
    kind: "decision", id: "richard", year: 2000, when: "Season 6 finale", who: "Monica Geller", needs: ["mondler"],
    question: "Chandler has been pretending that he never wants to get married, to surprise her. Now Richard, whom she once loved, offers her a wedding and children. Whom does she choose?",
    real: {
      label: "Chandler",
      title: "Monica proposes to Chandler",
      text: "She cannot finish the question, so he asks it for her.",
      makes: ["engaged"],
    },
    other: {
      label: "Richard",
      title: "Monica says yes to Richard",
      text: "Chandler still has the ring in his pocket.",
      makes: ["richard"],
    },
  },
  {
    kind: "decision", id: "aisle", year: 2001, when: "Season 7 finale", who: "Chandler Bing", needs: ["engaged"],
    question: "It is the morning of the wedding, and he has run away. Does he come back?",
    real: {
      label: "Come back",
      title: "Chandler and Monica get married",
      text: "Joey performs the ceremony, dressed as a soldier.",
      makes: ["married"],
    },
    other: {
      label: "Keep going",
      title: "Chandler gets as far as Yemen",
      text: "It is the only place that he has ever told people he was going.",
      makes: ["yemen"],
    },
  },
  {
    kind: "event", id: "baby", year: 2002, when: "Season 8 finale",
    outcomes: [
      { if: ["said"], title: "Rachel has a baby called Emma", text: "Ross is the father. They are not together, and explain this to everybody.", makes: ["emma"] },
      { if: ["steady"], title: "Ross and Rachel have a baby called Emma", text: "Ross has bought her a book about dinosaurs. She eats it." },
      { if: ["emily"], unless: ["free"], title: "Ross and Emily have a baby boy", text: "He will grow up to say “divorced” in a beautiful accent." },
      { if: ["ny"], unless: ["free"], title: "Rachel is promoted", text: "She has an office with a door, and somebody to bring the coffee." },
      { if: ["free"], title: "Rachel is a godmother again", text: "Ross holds the baby as well. For a moment neither of them says anything." },
      { title: "Rachel and Barry have a daughter", text: "She has a brace by the age of six." },
    ],
  },
  {
    kind: "decision", id: "minsk", year: 2003, when: "Season 9 finale", who: "Phoebe Buffay",
    question: "Mike loves her. So does David, a scientist who once left her to work in Minsk. Whom does she choose?",
    real: {
      label: "Mike",
      title: "Phoebe marries Mike in the snow",
      text: "It is in the street outside Central Perk, and it is perfect.",
    },
    other: {
      label: "David",
      title: "Phoebe moves to Minsk",
      text: "She learns the language in a week, and writes songs in it.",
      makes: ["minsk"],
    },
  },
  {
    kind: "decision", id: "joey", year: 2003, when: "Season 10 opening", who: "Joey Tribbiani", needs: ["emma"],
    question: "He and Rachel have finally kissed, but whenever they try to go further, they get the giggles. What do they do?",
    real: {
      label: "Stay friends",
      title: "Joey and Rachel give up",
      text: "They are both relieved. Ross is more relieved.",
    },
    other: {
      label: "Keep trying",
      title: "Joey and Rachel stop laughing",
      text: "It happens on a Tuesday, over a pizza. He gives her the last slice.",
      makes: ["joeyrachel"],
    },
  },
  {
    kind: "event", id: "twins", year: 2004, when: "Series finale",
    outcomes: [
      { if: ["married"], title: "Monica and Chandler adopt twins", text: "They were only expecting one.", makes: ["twins"] },
      { if: ["richard"], title: "Monica and Richard have a daughter", text: "She tidies her own toys." },
      { if: ["yemen"], title: "Monica returns the last wedding present", text: "She has kept a list. It is in alphabetical order." },
      { title: "Monica opens a restaurant", text: "Chandler eats there every night. He says that it is for the soup." },
    ],
  },
  {
    kind: "decision", id: "plane", year: 2004, when: "Series finale", who: "Rachel Green", needs: ["emma"], unless: ["joeyrachel"],
    question: "She has a new job in Paris. Ross has run through the airport to say that he loves her, and she is already on the plane. What does she do?",
    credit: { title: "One With The Birthday Party", author: "melynn36", url: "https://www.fanfiction.net/s/14231062/1/One-With-The-Birthday-Party" },
    real: {
      label: "Get off the plane",
      title: "Rachel turns up at Ross's door",
      text: "They agree that this time there will be no breaks.",
      makes: ["together"],
    },
    other: {
      label: "Stay in her seat",
      title: "Rachel flies to Paris",
      text: "She cries until somewhere over Ireland.",
      makes: ["paris"],
    },
  },
  {
    kind: "decision", id: "party", year: 2009, when: "Five years later", who: "Ross Geller", needs: ["paris", "twins"],
    question: "Rachel has flown back from Paris with Emma, for the twins' fifth birthday. Her flight home is in the morning. What does he say?",
    real: {
      label: "Have a good flight",
      title: "Ross carries her bags to the taxi",
      text: "He is the last person to stop waving.",
    },
    other: {
      label: "Please stay",
      title: "Ross says it before the cake is cut",
      text: "Rachel says that she cancelled the flight on Thursday.",
      makes: ["stayed"],
    },
  },
  {
    kind: "event", id: "ending", year: 2009, when: "The end",
    outcomes: [
      { if: ["together", "twins"], unless: ["minsk"], title: "Six friends go out for one last coffee", text: "They leave their keys on the kitchen counter. Then Chandler asks where they should go." },
      { if: ["together", "twins"], title: "Five friends go out for one last coffee", text: "They ring Phoebe in Minsk, and put the phone on the arm of the sofa." },
      { if: ["paris", "yemen", "minsk"], title: "Gunther has the sofa to himself", text: "He sits on it for a minute. Then he puts the chairs up and turns off the light." },
      { if: ["stayed"], title: "Rachel comes home", text: "Emma teaches her father to say “we were on a break” in French." },
      { if: ["paris"], title: "Emma has two bedrooms and two passports", text: "Ross is learning French. Everyone in Paris has asked him to stop." },
      { if: ["joeyrachel"], title: "Joey and Rachel buy a very large fridge", text: "Ross says that he is fine. He says it several times, in a high voice." },
      { if: ["together", "richard"], title: "Chandler comes to dinner at Monica and Richard's", text: "He is very funny, and he goes home early." },
      { if: ["together", "yemen"], title: "Chandler is still in Yemen", text: "He posts them jokes. They arrive in the wrong order." },
      { if: ["together"], title: "Nobody has to give back a key", text: "Monica keeps the apartment. Ross and Rachel move in across the hall." },
      { if: ["steady", "twins"], title: "Two families live next door to each other", text: "Rachel says that she arranged the whole thing. For once, she did." },
      { if: ["steady"], title: "Ross and Rachel have been married for years", text: "Everyone else finds it a little boring. They could not be happier." },
      { if: ["emily"], unless: ["free"], title: "Ross lives in London", text: "The others come at Christmas. There is always one person that nobody mentions." },
      { if: ["free"], title: "Rachel meets Ross at the airport", text: "She has brought coffee, and no flowers. It is a start." },
      { if: ["escape"], title: "Rachel gets her first job at thirty", text: "She is a terrible waitress. She has never been so happy." },
      { if: ["ny"], title: "Ross and Julie have nine cats", text: "Chandler has still not told him how close it was." },
      { title: "There is an empty seat on the sofa", text: "Nobody at Central Perk can say who it is for." },
    ],
  },
];
