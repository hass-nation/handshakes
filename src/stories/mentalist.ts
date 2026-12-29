import type { Moment } from "../history.ts";

// As with real history, the first outcome of every moment is the one that
// aired. The rest are guesses, some of them inspired by ideas that fans of the
// show like to write about: Frye getting the job, Jane going bad, Jane being Red
// John all along. Some choices only come up once the story has changed. A choice
// that borrows the premise of a particular story credits it. The words are ours.
export const mentalist: readonly Moment[] = [
  {
    kind: "decision", id: "taunt", year: 2003, when: "Before season 1", who: "Patrick Jane",
    question: "He is a fake psychic with a television audience, and they want to hear about the serial killer Red John. What does he say?",
    real: {
      label: "Mock him",
      title: "Jane insults Red John on television",
      text: "It gets a good reaction from the audience, and a worse one from Red John.",
      makes: ["taunted"],
    },
    other: {
      label: "Change the subject",
      title: "Jane talks to somebody's dead aunt instead",
      text: "The aunt forgives everyone. Red John is not mentioned.",
    },
  },
  {
    kind: "decision", id: "spare", year: 2003, when: "Before season 1", who: "Red John", needs: ["taunted"],
    question: "Patrick Jane has insulted him on television, so he drives to Jane's house. Jane is out. His wife and daughter are not. What does he do?",
    credit: { title: "The Same Blue Eyes", author: "lisbonandjanealways", url: "https://www.fanfiction.net/s/6759285/1/The-Same-Blue-Eyes" },
    real: {
      label: "Leave nobody alive",
      title: "Red John is gone before Jane gets home",
      text: "He leaves a note on the bedroom door.",
    },
    other: {
      label: "Take the daughter",
      title: "Red John carries Charlotte out to his car",
      text: "He wants Jane to spend the rest of his life wondering.",
      makes: ["taken"],
    },
  },
  {
    kind: "event", id: "family", year: 2003, when: "Before season 1",
    outcomes: [
      { if: ["taunted"], unless: ["taken"], title: "Red John murders Jane's wife and daughter", text: "Jane comes home to a smiling face painted on the wall." },
      { if: ["taunted"], title: "Red John murders Jane's wife, and Charlotte is missing", text: "The police search for a year. Jane never stops." },
      { title: "Jane goes home to his family", text: "It is an ordinary evening." },
    ],
  },
  {
    kind: "decision", id: "join", year: 2003, when: "Before season 1", who: "Patrick Jane", needs: ["taunted"],
    question: "He wants to find Red John. How does he go about it?",
    real: {
      label: "Help the police",
      title: "Jane becomes a consultant to the CBI",
      text: "He solves cases for Teresa Lisbon's team, annoys everyone they interview, and gets close to the Red John files.",
      makes: ["cbi"],
    },
    other: {
      label: "Hunt alone",
      title: "Jane goes after Red John by himself",
      text: "He has no files, no badge and nobody to stop him doing something stupid.",
    },
  },
  {
    kind: "decision", id: "clinic", year: 2004, when: "Before season 1", who: "Patrick Jane", unless: ["taunted"],
    question: "He is tired of lying to sad people for money. What does he do about it?",
    credit: { title: "The Psychologist", author: "Donnamour1969", url: "https://www.fanfiction.net/s/9706131/1/The-Mentalist-The-Psychologist" },
    real: {
      label: "Keep going",
      title: "Jane signs up for another season",
      text: "It is a lot of money.",
    },
    other: {
      label: "Get a real degree",
      title: "Patrick Jane becomes a psychologist",
      text: "He is still guessing, but now he has to write down why.",
      makes: ["doctor"],
    },
  },
  {
    kind: "decision", id: "recruit", year: 2008, when: "Season 1", who: "Teresa Lisbon", unless: ["taunted", "doctor"],
    question: "The Red John case is going nowhere, and her boss suggests trying a psychic. Whom does she call?",
    real: {
      label: "Patrick Jane",
      title: "The famous Patrick Jane comes in for a day",
      text: "He admits in the car that he is a fake, solves the case before lunch, and asks if he can come back.",
      makes: ["guest"],
    },
    other: {
      label: "Kristina Frye",
      title: "Kristina Frye joins the team",
      text: "She says the dead tell her things. Lisbon does not believe it, but the arrests are real.",
      makes: ["frye"],
    },
  },
  {
    kind: "event", id: "suspect", year: 2009, when: "Season 1",
    outcomes: [
      { if: ["taunted"], unless: ["cbi"], title: "Lisbon opens a file on Patrick Jane", text: "He keeps reaching Red John's crime scenes before the police do. She begins to wonder if he is Red John." },
    ],
  },
  {
    kind: "decision", id: "hardy", year: 2009, when: "Season 1 finale", who: "Patrick Jane", needs: ["cbi"],
    question: "Sheriff Hardy works for Red John and could lead Jane to him. He is also about to shoot Lisbon. Does Jane fire?",
    real: {
      label: "Save Lisbon",
      title: "Jane shoots Hardy",
      text: "Lisbon lives. The best lead he has ever had does not.",
      makes: ["lisbon"],
    },
    other: {
      label: "Keep the lead alive",
      title: "Hardy shoots Lisbon",
      text: "He is arrested a minute later, and never says a word about Red John.",
    },
  },
  {
    kind: "decision", id: "frye", year: 2010, when: "Season 2 finale", who: "Kristina Frye", needs: ["cbi"],
    question: "She is a psychic who believes she can reach Red John. Should she speak to him on television?",
    real: {
      label: "Go on television",
      title: "Red John takes Kristina Frye",
      text: "She tells him she understands him. He comes to hear the rest in person.",
    },
    other: {
      label: "Stay off the air",
      title: "Kristina Frye keeps it to herself",
      text: "She sends Jane a note instead. It says he will shake the killer's hand, or already has.",
      makes: ["note"],
    },
  },
  {
    kind: "decision", id: "letter", year: 2010, when: "Season 2", who: "Patrick Jane", needs: ["guest"],
    question: "Jane is now a star who solves murders. A fan letter arrives, signed with a smiling face. What does he do with it?",
    real: {
      label: "Give it to Lisbon",
      title: "Lisbon puts a guard on Jane's house",
      text: "Jane thinks it is a fuss over nothing. He sleeps badly anyway.",
      makes: ["guarded"],
    },
    other: {
      label: "Read it on air",
      title: "Jane reads it out in a silly voice",
      text: "The audience loves it.",
      makes: ["fate"],
    },
  },
  {
    kind: "decision", id: "proposal", year: 2011, when: "Season 3", who: "Grace Van Pelt", needs: ["cbi"],
    question: "Craig O'Laughlin, a charming FBI agent, has asked her to marry him. What does she say?",
    real: {
      label: "Yes",
      title: "Van Pelt gets engaged",
      text: "Being so close to the team helps O'Laughlin do his other job. He works for Red John.",
      makes: ["mole"],
    },
    other: {
      label: "No",
      title: "Van Pelt gives the ring back",
      text: "O'Laughlin takes it well, asks for a transfer, and is never suspected of anything.",
    },
  },
  {
    kind: "decision", id: "cult", year: 2011, when: "Season 3", who: "Patrick Jane", needs: ["taunted"], unless: ["cbi"],
    question: "Bret Stiles, who leads a church called Visualize, says he knows things about Red John. He wants Jane to join him. Does he?",
    real: {
      label: "Walk away",
      title: "Jane says no to Stiles",
      text: "He has run a con like that himself, and knows how it ends.",
    },
    other: {
      label: "Join",
      title: "Jane joins Visualize",
      text: "He says it is only to look through their records. Stiles says that is what everyone says.",
      makes: ["cult"],
    },
  },
  {
    kind: "decision", id: "eyes", year: 2011, when: "Season 3", who: "Patrick Jane", needs: ["taken", "cbi"],
    question: "A teenage witness keeps guessing what he is about to say. She remembers nothing from before she was six. What does he do?",
    real: {
      label: "Let her go home",
      title: "Jane tells himself it was a coincidence",
      text: "He has thought he saw Charlotte before. He is always wrong.",
    },
    other: {
      label: "Show her a coin trick",
      title: "She knows how the trick ends",
      text: "He made it up himself, and only ever taught it to one person.",
      makes: ["found"],
    },
  },
  {
    kind: "decision", id: "house", year: 2011, when: "Season 3", who: "Teresa Lisbon", needs: ["found", "lisbon"],
    question: "Jane has moved back into his old house with Charlotte. It is large, dark and far too quiet, and he asks Lisbon to stay for a while. Does she?",
    credit: { title: "Jane's Error", author: "Donnamour1969", url: "https://www.fanfiction.net/s/11081040/1/The-Mentalist-Jane-s-Error" },
    real: {
      label: "Say no",
      title: "Lisbon comes for dinner instead",
      text: "She says she would be no use with teenagers. Charlotte asks when she is coming back.",
    },
    other: {
      label: "Move in",
      title: "Lisbon takes the room at the end of the corridor",
      text: "She says it is for security. She paints the bedroom wall herself.",
      makes: ["household"],
    },
  },
  {
    kind: "decision", id: "mall", year: 2011, when: "Season 3 finale", who: "Patrick Jane", needs: ["mole"],
    question: "A call to O'Laughlin's phone leads Jane to a stranger in a shopping mall, who says he is Red John and knows things only the killer could. What does Jane do?",
    real: {
      label: "Shoot him",
      title: "Jane kills Timothy Carter",
      text: "Then he sits back down and waits to be arrested.",
      makes: ["shot"],
    },
    other: {
      label: "Have him arrested",
      title: "Timothy Carter leaves in handcuffs",
      text: "He smiles the whole way to the car.",
    },
  },
  {
    kind: "event", id: "trial", year: 2011, when: "Season 4 opening",
    outcomes: [
      { if: ["shot"], title: "Jane is tried for murder, and walks free", text: "But Carter was not Red John. He only worked for him." },
      { if: ["mole"], title: "Carter turns out to be a follower", text: "Jane finds that out from an interview room instead of a prison cell. Red John is still free." },
      { if: ["cbi"], title: "There is still a spy in the building", text: "Red John knows about every raid before it happens, and nobody can work out how." },
      { if: ["fate"], title: "Red John visits Jane's house after all", text: "It comes eight years later than it might have. His wife is home, and so is his daughter.", makes: ["grief"] },
      { if: ["guarded"], title: "A man is caught in Jane's garden", text: "He has a knife and a sheriff's badge. His name is Thomas McAllister.", makes: ["caught"] },
    ],
  },
  {
    kind: "decision", id: "panzer", year: 2011, when: "Season 4", who: "Patrick Jane", needs: ["cbi"],
    question: "He knows the blogger James Panzer is a serial killer, but cannot prove it. They are about to go on television together. What does Jane do?",
    real: {
      label: "Bait him",
      title: "Panzer calls Red John a nobody",
      text: "Jane talks him into it, live. Red John kills Panzer that night, which proves he is still alive.",
    },
    other: {
      label: "Play it straight",
      title: "Panzer has a lovely interview",
      text: "His blog doubles its readers. A month later there is another body.",
    },
  },
  {
    kind: "decision", id: "offer", year: 2012, when: "Season 4 finale", who: "Patrick Jane", needs: ["cbi", "lisbon"],
    question: "Red John offers his friendship. The price is Lisbon's body. How does Jane answer?",
    real: {
      label: "Fake her death",
      title: "Jane pretends to have killed Lisbon",
      text: "Red John sees through it and gets away, but Lorelei Martins, who works for him, is caught.",
      makes: ["lorelei"],
    },
    other: {
      label: "Refuse",
      title: "Jane turns the offer down",
      text: "Lorelei is gone by morning. So is any trace of who sent her.",
    },
  },
  {
    kind: "decision", id: "dark", year: 2012, when: "Season 4 finale", who: "Patrick Jane", needs: ["cbi"], unless: ["lisbon"],
    question: "Lisbon is dead, and Red John offers Jane his friendship. There is nobody left whose opinion he minds. How does he answer?",
    real: {
      label: "Tell him to go to hell",
      title: "Jane says no, and loses a finger for it",
      text: "It is the last time Red John asks.",
    },
    other: {
      label: "Take his hand",
      title: "Jane shakes Red John's hand",
      text: "He tells himself it is a trick. He used to be able to tell.",
      makes: ["apprentice"],
    },
  },
  {
    kind: "decision", id: "breakout", year: 2012, when: "Season 5", who: "Patrick Jane", needs: ["lorelei"],
    question: "Lorelei knows who Red John is and will not talk in prison. Does Jane break her out?",
    real: {
      label: "Break her out",
      title: "Lorelei lets something slip",
      text: "On the run, she tells Jane that he and Red John have already met, and shaken hands.",
      makes: ["handshake"],
    },
    other: {
      label: "Leave her there",
      title: "Lorelei says nothing",
      text: "She has all the time in the world.",
    },
  },
  {
    kind: "event", id: "list", year: 2013, when: "Season 5 finale",
    outcomes: [
      { if: ["handshake"], title: "Jane has a list of seven names", text: "Everyone else he has ever shaken hands with is ruled out.", makes: ["list"] },
      { if: ["note", "lisbon"], title: "Jane finally understands Frye's note", text: "He writes down everyone whose hand he has shaken. It comes to seven names.", makes: ["list"] },
      { if: ["apprentice"], title: "Jane does not need a list", text: "He has the phone number." },
      { if: ["cbi"], title: "Jane has a list of everyone in California", text: "Without knowing that they have met, he has nowhere to start." },
    ],
  },
  {
    kind: "event", id: "unmasked", year: 2013, when: "Season 6",
    outcomes: [
      { if: ["list"], title: "Red John is Sheriff Thomas McAllister", text: "He faked his death in an explosion, then came to meet Jane in a chapel." },
      { if: ["apprentice"], title: "The smiling faces start to look different", text: "They are drawn more neatly now, by someone left-handed. Van Pelt has seen that handwriting on a whiteboard.", makes: ["exposed"] },
      { if: ["cult"], title: "Jane finds Red John in the church records", text: "He was a member once, before he was a sheriff. Jane does not tell anybody.", makes: ["leverage"] },
      { if: ["caught"], title: "McAllister confesses to everything", text: "He asks for Jane to be in the room. Jane sends a signed photograph." },
      { if: ["frye"], title: "Kristina Frye says his name out loud", text: "She shakes hands with Sheriff McAllister at a crime scene and will not let go." },
      { if: ["taunted"], title: "Red John is still a smiling face on a wall", text: "Nobody knows his name, and he goes on killing." },
      { title: "Red John is someone else's problem", text: "Jane sees the name in the paper now and then, and turns the page." },
    ],
  },
  {
    kind: "decision", id: "revenge", year: 2013, when: "Season 6", who: "Patrick Jane", needs: ["list"],
    question: "Red John is wounded and begging for his life, and nobody is watching. What does Jane do?",
    real: {
      label: "Kill him",
      title: "Jane strangles Red John",
      text: "He leaves Lisbon a message to say it is over, and runs.",
      makes: ["killer"],
    },
    other: {
      label: "Hand him over",
      title: "Jane calls Lisbon and waits",
      text: "It is the hardest thing he has ever done, and it takes her eleven minutes to get there.",
      makes: ["near", "prisoner"],
    },
  },
  {
    kind: "event", id: "after", year: 2013, when: "Season 6",
    outcomes: [
      { if: ["killer"], unless: ["found"], title: "Jane hides on an island for two years", text: "It has a beach, no extradition, and nobody who speaks much English." },
      { if: ["killer"], title: "Jane and Charlotte hide on an island for two years", text: "She speaks Spanish within a month. He still points at things." },
      { if: ["list"], title: "Red John goes on trial", text: "Half the police in California turn out to have worked for him, and the other half have to arrest them." },
      { if: ["cbi"], title: "The case stays open", text: "Jane still sleeps on the couch in the office, when he sleeps." },
    ],
  },
  {
    kind: "decision", id: "fetch", year: 2013, when: "Season 6", who: "Dennis Abbott", needs: ["killer"],
    question: "He runs an FBI team, and he wants Jane to come and work for it. Whom should he send to the island?",
    credit: { title: "That Certain Smile", author: "Donnamour1969", url: "https://www.fanfiction.net/s/9966274/1/The-Mentalist-That-Certain-Smile" },
    real: {
      label: "Kim Fischer",
      title: "A woman called Kim makes friends with Jane",
      text: "She does not mention that she works for the FBI.",
    },
    other: {
      label: "Teresa Lisbon",
      title: "Lisbon gets off the boat",
      text: "She says she is on holiday. She has brought handcuffs.",
      makes: ["sent"],
    },
  },
  {
    kind: "decision", id: "fbi", year: 2013, when: "Season 6", who: "Patrick Jane", needs: ["killer"], unless: ["sent"],
    question: "The FBI will drop the charges if he comes home and works for them. Does he?",
    real: {
      label: "Go home",
      title: "Jane joins the FBI",
      text: "He argues about the terms for three months, from a cell.",
      makes: ["near"],
    },
    other: {
      label: "Stay on the island",
      title: "Jane tears up the offer",
      text: "The tea is terrible, but the FBI is worse.",
      makes: ["castaway"],
    },
  },
  {
    kind: "decision", id: "errand", year: 2013, when: "Season 6", who: "Teresa Lisbon", needs: ["sent"],
    question: "She was sent to bring Jane back. He makes her a cup of tea, and does not ask why she came. What does she do?",
    real: {
      label: "Tell him the truth",
      title: "Jane is packed before she finishes",
      text: "He says he worked it out when he saw her shoes.",
      makes: ["near"],
    },
    other: {
      label: "Drink the tea",
      title: "Lisbon's week off lasts a month",
      text: "The FBI stops calling after that.",
      makes: ["reunion"],
    },
  },
  {
    kind: "decision", id: "visit", year: 2014, when: "Season 6", who: "Patrick Jane", needs: ["prisoner"],
    question: "Red John is in prison, and offers to explain how he knew all seven names on Jane's list. The price is one visit. Does Jane go?",
    real: {
      label: "Stay away",
      title: "Jane never finds out how he did it",
      text: "It bothers him less every year. That bothers Red John a great deal.",
    },
    other: {
      label: "Go and see him",
      title: "Red John says it was a magic trick",
      text: "He will not explain it. Jane drives home angry, then starts to laugh, because he used to say the same thing.",
    },
  },
  {
    kind: "decision", id: "island", year: 2014, when: "Season 6", who: "Teresa Lisbon", needs: ["castaway", "lisbon"],
    question: "She has worked out from his letters which island Jane is on. What does she do about it?",
    real: {
      label: "Leave him be",
      title: "Lisbon puts the letters in a drawer",
      text: "She locks it, and keeps the key where she can see it.",
    },
    other: {
      label: "Buy a ticket",
      title: "Lisbon walks up the beach in work shoes",
      text: "Jane has already put a second cup out. He says he does it every day.",
      makes: ["reunion"],
    },
  },
  {
    kind: "decision", id: "plane", year: 2014, when: "Season 6 finale", who: "Patrick Jane", needs: ["near", "lisbon"],
    question: "Lisbon is on a plane, leaving for a new life with another man. Does Jane tell her how he feels?",
    real: {
      label: "Tell her",
      title: "Jane says it, in front of the whole plane",
      text: "It may be the first thing he has said in years that is not a trick.",
      makes: ["love"],
    },
    other: {
      label: "Let her go",
      title: "Jane watches the plane take off",
      text: "He tells himself she will be happier. He is good at making people believe things.",
    },
  },
  {
    kind: "event", id: "ending", year: 2015, when: "Series finale",
    outcomes: [
      { if: ["love"], unless: ["found"], title: "Jane and Lisbon get married", text: "It is a small wedding by a lake, and she has some news for him." },
      { if: ["love"], title: "Charlotte is the bridesmaid", text: "She knew that he would propose before he did. She also knows Lisbon's news." },
      { if: ["reunion", "found"], title: "There are three people on the island", text: "Charlotte is teaching Lisbon to cheat at cards. Jane says he has never been so proud." },
      { if: ["reunion"], title: "There are two people on the island", text: "She is the new chief of police. There is no crime, apart from what he does at cards." },
      { if: ["near", "lisbon"], title: "Lisbon starts again in Washington", text: "She and Jane talk on the phone, about work." },
      { if: ["killer", "lisbon"], title: "Lisbon only gets letters", text: "They have no return address." },
      { if: ["exposed"], title: "Red John is Patrick Jane", text: "The old one died quietly last spring. Van Pelt comes to arrest the new one, and he offers her tea." },
      { if: ["household"], unless: ["castaway"], title: "Three people live in the old house", text: "Red John is still out there. There are new locks, a large dog, and a light in every window." },
      { if: ["found"], unless: ["castaway"], title: "Jane has stopped looking", text: "Red John is still out there. Jane drives Charlotte to school, and drives her home again." },
      { if: ["taken", "cbi"], unless: ["lisbon"], title: "Jane has two graves to visit", text: "His wife's and Lisbon's. He looks at every girl he passes on the way." },
      { if: ["cbi"], unless: ["lisbon"], title: "Jane has three graves to visit", text: "His wife's, his daughter's and Lisbon's." },
      { if: ["cbi"], title: "Jane is still looking for Red John", text: "Lisbon still pretends not to worry about what happens if he finds him." },
      { if: ["leverage"], title: "Patrick Jane leads Visualize", text: "He has half a million followers and one very obedient sheriff. He cannot remember which of them he came for." },
      { if: ["taunted"], title: "Jane is still alone", text: "He has followed Red John for twelve years and is no closer." },
      { if: ["grief"], title: "It happened anyway", text: "Jane sits under a smiling face on a bedroom wall. Tomorrow he will ask Lisbon for a job." },
      { if: ["caught"], title: "Patrick Jane is home for dinner", text: "He has told his audience he was never psychic. Lisbon comes round on Sundays, and his daughter wants to join the police." },
      { if: ["doctor"], title: "Dr Jane has a new patient", text: "She is a tired police officer called Teresa Lisbon. She says that she is fine, and he writes it down." },
      { title: "Patrick Jane, psychic, is on tour", text: "He tells every audience that Kristina Frye is a fraud. He would know. She has solved forty murders." },
    ],
  },
];
