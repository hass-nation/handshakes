import { endings } from "./history.ts";
import type { Moment, Timeline } from "./history.ts";

/** Who says it, and what. With nobody's name it is a notice, such as "Nicky left". */
export type Line = readonly [who: string, text: string];

/** The messages about one moment in history. */
export interface Part {
  readonly on: string;
  /** Said before a decision is made. */
  readonly ask?: readonly Line[];
  /** What is said for each way it can turn out, the real one first. */
  readonly then: readonly (readonly Line[])[];
  /** Said if the moment never comes about at all. */
  readonly never?: readonly Line[];
}

export interface Chat {
  readonly id: string;
  readonly name: string;
  /** Whose phone you are holding. */
  readonly me: string;
  readonly parts: readonly Part[];
}

export interface Shown {
  readonly on: string;
  readonly year: number;
  readonly ask: readonly Line[];
  readonly then: readonly Line[];
  /** Whether it turned out differently from what really happened. */
  readonly changed: boolean;
  /** False if the moment never came about. */
  readonly came: boolean;
}

/** The moment that ended the world, if one did. */
export function lastDay(history: readonly Moment[], timeline: Timeline): Moment | undefined {
  return history.find((m) => timeline.get(m.id)?.makes?.includes("ashes"));
}

/** What a chat says in this timeline. Nobody writes anything after a nuclear war, except History. */
export function read(chat: Chat, history: readonly Moment[], timeline: Timeline): Shown[] {
  const end = lastDay(history, timeline);
  const over = end ? history.indexOf(end) : Infinity;
  return chat.parts.flatMap((p) => {
    const at = history.findIndex((m) => m.id === p.on);
    const m = history[at]!;
    const outcome = timeline.get(p.on);
    const which = outcome ? endings(m).indexOf(outcome) : -1;
    if (at > over && p.on !== "today") return [];
    const then = which < 0 ? (p.never ?? []) : p.then[which]!;
    if (!then.length) return [];
    return [{ on: p.on, year: m.year, ask: which < 0 ? [] : (p.ask ?? []), then, changed: which !== 0, came: which >= 0 }];
  });
}

export const chats: readonly Chat[] = [
  {
    id: "sarajevo", name: "Sarajevo day trip", me: "Leopold (driver)",
    parts: [
      {
        on: "sarajevo",
        ask: [
          ["Franz", "Somebody has just thrown a bomb at my car"],
          ["Governor Potiorek", "I am so sorry. This never happens"],
          ["Sophie", "Can we visit the officer who was hurt?"],
          ["Governor Potiorek", "Of course. We will stay by the river, it's safer. Has somebody told the driver?"],
          ["", "Seen by nobody"],
        ],
        then: [
          [
            ["Leopold (driver)", "Turning right 👍"],
            ["Governor Potiorek", "NO. Stop. This is the wrong way"],
            ["Leopold (driver)", "OK stopping"],
            ["Leopold (driver)", "The engine has stalled. Outside a delicatessen"],
            ["Leopold (driver)", "There's a man here who looks very surprised to see us"],
            ["", "Franz and Sophie are offline"],
          ],
          [
            ["Leopold (driver)", "Staying by the river 👍"],
            ["Franz", "Well, that was easy"],
            ["Sophie", "The officer says thank you for the grapes"],
            ["Franz", "Two stars. Would not visit again"],
          ],
          [
            ["Leopold (driver)", "Turning right 👍"],
            ["Governor Potiorek", "Wrong way, but KEEP GOING"],
            ["Franz", "OW"],
            ["Leopold (driver)", "There was a man outside the delicatessen. He's behind us now"],
            ["Sophie", "It's only his arm"],
            ["Franz", "It is my GOOD JACKET"],
          ],
        ],
      },
    ],
  },
  {
    id: "cousins", name: "Cousins 👑", me: "Georgie (UK)",
    parts: [
      {
        on: "war1",
        then: [
          [
            ["Nicky (Russia)", "Willy, please stop your allies from going too far"],
            ["Willy (Germany)", "I'm TRYING, Nicky. Why is your army moving?"],
            ["Nicky (Russia)", "That's only a precaution"],
            ["Willy (Germany)", "OK well mine is only a precaution too"],
            ["Georgie (UK)", "Could everybody please just go on holiday"],
            ["Willy (Germany)", "I was ON holiday"],
            ["", "Willy left the group"],
          ],
          [
            ["Willy (Germany)", "My friend in Vienna would like to invade Serbia"],
            ["Nicky (Russia)", "Please don't"],
            ["Willy (Germany)", "Franz says no. He's typing with one hand"],
            ["Georgie (UK)", "So what are they doing instead?"],
            ["Willy (Germany)", "A letter. Eleven pages"],
          ],
          [
            ["Willy (Germany)", "Look at my boat"],
            ["Georgie (UK)", "It's a warship, Willy"],
            ["Willy (Germany)", "It's a big boat"],
            ["Nicky (Russia)", "Lovely summer. Nothing to report"],
            ["Georgie (UK)", "Same. Shot some birds"],
          ],
        ],
      },
      {
        on: "october",
        then: [
          [
            ["Nicky (Russia)", "Georgie, about coming to stay with you"],
            ["Georgie (UK)", "It's a bit awkward at the moment"],
            ["", "Nicky's phone now belongs to the people"],
            ["Nicky (Russia)", "Hello, cousin. This is the people"],
          ],
          [
            ["Nicky (Russia)", "They've arrested the man from the train"],
            ["Georgie (UK)", "So are you back in charge?"],
            ["Nicky (Russia)", "No. I'm allowed to use the garden"],
          ],
          [
            ["Nicky (Russia)", "I've been replaced by a committee"],
            ["Georgie (UK)", "How is it going?"],
            ["Nicky (Russia)", "They've been in a meeting since March"],
          ],
          [
            ["Nicky (Russia)", "They would like me to have a parliament"],
            ["Willy (Germany)", "I have one. I don't read it"],
            ["Georgie (UK)", "I have one. It doesn't read me"],
          ],
        ],
      },
    ],
  },
  {
    id: "train", name: "Zurich ➡️ Petrograd", me: "German ambassador",
    parts: [
      {
        on: "lenin",
        ask: [
          ["Lenin", "There's a revolution at home and I'm stuck in SWITZERLAND"],
          ["Nadya", "He has been pacing for three days. The neighbours have complained"],
          ["Lenin", "I could go in disguise, as a Swede who can't speak"],
          ["Nadya", "You'd start shouting at people in your sleep"],
        ],
        then: [
          [
            ["German ambassador", "We have a train for you"],
            ["Lenin", "We must not be seen with you. Seal the doors"],
            ["German ambassador", "Done. There are 30 of you and two toilets"],
            ["Lenin", "I have written some rules about the toilets"],
            ["Nadya", "There are tickets now"],
            ["German ambassador", "What could possibly go wrong"],
          ],
          [
            ["German ambassador", "Sorry, there are no trains"],
            ["Lenin", "Then I shall write a very angry article"],
            ["Nadya", "He's on page 400"],
            ["Lenin", "The library here closes at SIX"],
          ],
          [
            ["German ambassador", "We have a train for you"],
            ["Lenin", "Nobody must ever find out"],
            ["German ambassador", "We've invited a few journalists"],
            ["Nadya", "There's a brass band on the platform. It's playing the GERMAN one"],
            ["Lenin", "Turn the train round"],
          ],
        ],
        never: [
          ["Lenin", "Any news from Russia?"],
          ["Nadya", "None"],
          ["Lenin", "Any today?"],
          ["Nadya", "Vladimir, it's a nice day. Go for a walk up the mountain"],
        ],
      },
    ],
  },
  {
    id: "telegram", name: "TOP SECRET (Mexico)", me: "Zimmermann",
    parts: [
      {
        on: "zimmermann",
        ask: [
          ["Zimmermann", "Hi Mexico. If America joins the war, do you want to fight them with us? You can have Texas 🤠"],
          ["Mexico", "How many people are in this group?"],
          ["Zimmermann", "Just us"],
          ["", "British Intelligence is typing…"],
          ["America", "WHAT did you say about Texas"],
        ],
        then: [
          [
            ["Zimmermann", "Yes, I wrote that"],
            ["British Intelligence", "You're not even going to say it was fake??"],
            ["British Intelligence", "We had a whole cover story ready"],
            ["Mexico", "We don't want Texas btw"],
          ],
          [
            ["Zimmermann", "Fake. I've never even heard of Texas"],
            ["America", "Britain, is this real?"],
            ["British Intelligence", "Yes"],
            ["America", "How do you know?"],
            ["British Intelligence", "We'd rather not say. By the way, happy birthday to your ambassador's wife"],
            ["America", "…are you reading OUR messages?"],
          ],
          [
            ["", "Zimmermann has turned off his phone"],
            ["America", "He's seen it. There are two blue ticks"],
            ["British Intelligence", "Interesting. How do you feel about that?"],
            ["America", "Half of us are furious and the other half are asking what a blue tick is"],
          ],
        ],
        never: [
          ["Zimmermann", "Hi Mexico. How's the weather?"],
          ["Mexico", "Good, thanks. Who is this?"],
        ],
      },
      {
        on: "america",
        then: [
          [
            ["America", "Right. We're coming"],
            ["", "America joined the war"],
            ["Zimmermann", "In hindsight I should have rung"],
          ],
          [
            ["America", "We're having a debate about it"],
            ["British Intelligence", "When does it finish?"],
            ["America", "It's a debate about when to have the debate"],
          ],
        ],
      },
    ],
  },
  {
    id: "versailles", name: "Peace conference 🕊️", me: "David (UK)",
    parts: [
      {
        on: "versailles",
        ask: [
          ["Woodrow (USA)", "I have made a list of fourteen points"],
          ["Georges (France)", "God only needed ten"],
          ["Maynard (Treasury)", "Can I just say something about the bill"],
          ["Georges (France)", "It should be bigger"],
        ],
        then: [
          [
            ["David (UK)", "Fine. They'll pay"],
            ["Maynard (Treasury)", "They can't. I've done the sums"],
            ["", "Maynard left the group"],
            ["Maynard (Treasury)", "I've written a book about you all"],
          ],
          [
            ["David (UK)", "New borders. No bill"],
            ["Georges (France)", "NO BILL?"],
            ["Maynard (Treasury)", "👏"],
            ["Georges (France)", "I'll remember this at dinner"],
          ],
          [
            ["Georges (France)", "I love Germany so much that I would like there to be five of them"],
            ["Woodrow (USA)", "That isn't one of my points"],
            ["David (UK)", "Who gets the trains?"],
            ["", "David (UK) added Bavaria, Prussia, Saxony, Hanover and the Rhineland"],
            ["Maynard (Treasury)", "Which one do I send the bill to?"],
          ],
        ],
        never: [
          ["", "This group has no messages. There was nothing to make peace about"],
        ],
      },
      {
        on: "hitler",
        then: [
          [
            ["Maynard (Treasury)", "Have you seen the news from Berlin?"],
            ["David (UK)", "Yes"],
            ["Maynard (Treasury)", "I did write it down, in 1919"],
          ],
          [
            ["Bavaria", "There's a man here who shouts in beer halls"],
            ["Prussia", "That sounds like a Bavaria problem"],
            ["Rhineland", "Has he paid for the beer?"],
            ["", "Four people muted Bavaria"],
          ],
          [
            ["Maynard (Treasury)", "Germany has had another election"],
            ["David (UK)", "Who won?"],
            ["Maynard (Treasury)", "Eleven parties. It's very boring"],
            ["David (UK)", "Good"],
          ],
          [
            ["David (UK)", "The Kaiser has sent everybody a photo of himself on a horse"],
            ["Maynard (Treasury)", "Again?"],
          ],
        ],
      },
    ],
  },
  {
    id: "tomb", name: "Dig update 🏺", me: "Howard",
    parts: [
      {
        on: "carnarvon",
        ask: [
          ["Lord Carnarvon", "Howard, I've been looking at the bills"],
          ["Howard", "I've been looking at the map. There's one corner that we haven't tried"],
          ["Lord Carnarvon", "You said that last year"],
          ["Howard", "It was a different corner"],
        ],
        then: [
          [
            ["Howard", "At last we have made wonderful discovery in Valley"],
            ["Lord Carnarvon", "What is it??"],
            ["Howard", "A step"],
            ["Lord Carnarvon", "One step?"],
            ["Howard", "There are more under it. I've covered them up again until you get here"],
            ["Lord Carnarvon", "You've WHAT"],
          ],
          [
            ["Lord Carnarvon", "That's it, I'm afraid. It's been a lovely few years of sand"],
            ["Howard", "There's only the one corner left"],
            ["Lord Carnarvon", "Is there anything on it?"],
            ["Howard", "Some old huts"],
            ["Lord Carnarvon", "Well then"],
          ],
          [
            ["Lord Carnarvon", "Let's try a different valley. One with something in it"],
            ["Howard", "I've found a jar"],
            ["Lord Carnarvon", "What's in the jar?"],
            ["Howard", "Sand"],
          ],
        ],
      },
      {
        on: "egypt",
        then: [
          [
            ["Lady Evelyn", "There are reporters in the hotel, in the garden and in the tomb"],
            ["Howard", "One of them asked me whether the mummy is angry"],
            ["Lady Evelyn", "I've been sent four hats shaped like a pyramid"],
            ["", "Lord Carnarvon is offline"],
            ["Newspapers", "IT'S A CURSE"],
          ],
          [
            ["Newspapers", "Any news from Egypt?"],
            ["Howard", "I've drawn a very good map of where nothing is"],
            ["Lady Evelyn", "He's shown it to everybody"],
          ],
        ],
      },
    ],
  },
  {
    id: "mould", name: "Lab clean-up rota 🧽", me: "Alec",
    parts: [
      {
        on: "fleming",
        ask: [
          ["The lab", "Welcome back, Alec. WHOSE DISHES ARE THESE"],
          ["Alec", "Mine. I've been in Suffolk"],
          ["Merlin", "One of them has gone furry"],
        ],
        then: [
          [
            ["Alec", "That's funny"],
            ["Merlin", "That's what you said the last time you discovered something"],
            ["Alec", "I'm calling it mould juice"],
            ["The lab", "Please don't call it mould juice"],
          ],
          [
            ["Alec", "Washed it 👍"],
            ["The lab", "THANK you"],
            ["Merlin", "Shame. It was quite pretty"],
          ],
          [
            ["Alec", "I'll look at it properly later"],
            ["The lab", "Later WHEN"],
            ["Merlin", "He's put a note on it. The note is going furry as well"],
          ],
        ],
      },
      {
        on: "medicine",
        then: [
          [
            ["Merlin", "They're making your mould juice by the tankful"],
            ["Alec", "How?"],
            ["Merlin", "The best strain came off a melon, from a market in Illinois"],
            ["Alec", "I'd like to shake that melon by the hand"],
          ],
          [
            ["Merlin", "The Americans are making it by the tankful"],
            ["Alec", "Can we have some?"],
            ["Merlin", "It's all going to the Pacific"],
          ],
          [
            ["Alec", "I have made some more"],
            ["Merlin", "How much?"],
            ["Alec", "A teaspoon"],
          ],
          [
            ["The lab", "We're clearing out the cupboards. Alec, is this yours? It says LOOK AT THIS"],
            ["Alec", "Oh"],
            ["Merlin", "Oh?"],
            ["Alec", "Nobody clean ANYTHING"],
          ],
          [
            ["The lab", "Reminder: if you cut yourself, even slightly, go to hospital"],
            ["Merlin", "What can they do?"],
            ["The lab", "They can be very kind"],
          ],
        ],
      },
    ],
  },
  {
    id: "superman", name: "Comic idea (please reply)", me: "Jerry",
    parts: [
      {
        on: "superman",
        ask: [
          ["Jerry", "So he's from another planet, and he can lift a car"],
          ["Publisher", "Why are his pants on the outside?"],
          ["Joe", "Movement"],
          ["Publisher", "OK. $130, and we own him"],
        ],
        then: [
          [
            ["Jerry", "We've signed. $130!!"],
            ["Joe", "That's $65 each"],
            ["Publisher", "😊"],
            ["Joe", "What does “forever” mean on page 1?"],
          ],
          [
            ["Jerry", "You can print him, but he's ours"],
            ["Publisher", "Nobody has ever asked for that"],
            ["Joe", "That's because nobody ever reads the contract"],
            ["Publisher", "Please don't tell the others"],
          ],
          [
            ["Jerry", "No deal"],
            ["Publisher", "That's all right. We've got a magician"],
            ["Joe", "Can he lift a car?"],
            ["Publisher", "He can say a word backwards"],
          ],
        ],
      },
      {
        on: "superhero",
        then: [
          [
            ["Joe", "I've just been to see it. I believed that he could fly"],
            ["Jerry", "Our names are on the screen"],
            ["Joe", "I know. I stayed for all of the credits"],
            ["Publisher", "We're so proud of what you two made"],
            ["Jerry", "Now he says it"],
          ],
          [
            ["Joe", "I want the cape longer"],
            ["Jerry", "He owns the studio, so it's getting longer"],
            ["Publisher", "Could I have two tickets?"],
            ["Jerry", "It'll cost you $130"],
          ],
          [
            ["Joe", "Saw a film about a cowboy"],
            ["Jerry", "Another one?"],
            ["Joe", "He couldn't even lift the horse"],
          ],
        ],
      },
    ],
  },
  {
    id: "physicists", name: "Worried physicists", me: "Albert",
    parts: [
      {
        on: "einstein",
        ask: [
          ["Leo", "Albert, uranium can make a bomb"],
          ["Albert", "I had not thought of that at all"],
          ["Leo", "Germany might have. Somebody has to tell the President, and nobody has heard of me"],
          ["Edward", "I can drive you to his house. It's the only reason I'm in this group"],
        ],
        then: [
          [
            ["Albert", "Where do I sign?"],
            ["Leo", "There's a short one and a long one"],
            ["Albert", "I've signed both. Now I am going sailing"],
          ],
          [
            ["Albert", "I would rather not"],
            ["Leo", "OK. I'll sign it myself"],
            ["", "The White House: Thank you for your message. We get a lot of messages"],
          ],
          [
            ["Albert", "I've told a journalist. It's faster"],
            ["Leo", "Albert, the whole point was that Germany mustn't hear about it"],
            ["Albert", "It was only a small newspaper"],
            ["Edward", "It's on the front page of all of them"],
          ],
        ],
        never: [
          ["Leo", "I've had a frightening idea"],
          ["Albert", "Is anybody going to use it?"],
          ["Leo", "I can't think who"],
          ["Albert", "Then come sailing"],
        ],
      },
      {
        on: "war2",
        then: [
          [["Leo", "It has started"], ["Albert", "Yes"]],
          [["Edward", "Does anybody still need a lift?"], ["Leo", "No. It's September and nothing has happened"]],
        ],
      },
      {
        on: "bomb",
        then: [
          [
            ["Leo", "They used it. Twice"],
            ["Albert", "I know"],
            ["Leo", "I wrote to ask them not to"],
            ["Albert", "I wish that I had not signed"],
            ["", "Nobody has written anything here for a long time"],
          ],
          [
            ["Leo", "It's over. Nobody finished one"],
            ["Edward", "We were THREE WEEKS away"],
            ["Leo", "So were the Russians. And the British. And someone in a shed in Ohio"],
            ["Albert", "This is the last time that I talk to a journalist"],
          ],
          [
            ["Leo", "It's over, and nobody built one"],
            ["Edward", "I nearly have"],
            ["Albert", "Edward, no"],
          ],
          [
            ["Edward", "I've done some sums and it would definitely work"],
            ["Leo", "Lovely. Put them in a drawer"],
          ],
        ],
      },
    ],
  },
  {
    id: "cabinet", name: "Who wants to be PM?", me: "Edward (Halifax)",
    parts: [
      {
        on: "halifax",
        ask: [
          ["Neville", "I'm stepping down. One of you two should do it"],
          ["", "Nobody has typed for two minutes"],
          ["Neville", "Winston? You're never this quiet"],
          ["Winston", "…"],
          ["Neville", "Edward?"],
        ],
        then: [
          [
            ["Edward (Halifax)", "I have a tummy ache"],
            ["Winston", "WELL if nobody else wants it"],
            ["", "Winston is now an admin"],
            ["", "Winston changed the group name to “NEVER”"],
          ],
          [
            ["Edward (Halifax)", "Very well. I'll do it"],
            ["Winston", "Fine"],
            ["Winston", "I am completely fine about it"],
            ["", "Winston has sent a voice message (47:12)"],
          ],
          [
            ["Edward (Halifax)", "Fine, but only until somebody better turns up"],
            ["Winston", "I'm outside"],
            ["Edward (Halifax)", "Somebody better, Winston"],
            ["Edward (Halifax)", "Right. The whole army is stuck on a beach. Are you still outside?"],
            ["Winston", "I never left"],
          ],
        ],
        never: [
          ["Neville", "Good news. I've fixed the budget for drains"],
          ["Winston", "I'm so bored"],
          ["Edward (Halifax)", "Have you tried painting?"],
        ],
      },
      {
        on: "alone",
        then: [
          [
            ["Edward (Halifax)", "Couldn't we just ASK Italy what the terms are?"],
            ["Winston", "No"],
            ["Edward (Halifax)", "We've been talking about this for three days"],
            ["Winston", "And I've enjoyed every minute"],
          ],
          [
            ["Edward (Halifax)", "Italy has passed on the terms. I've signed"],
            ["Winston", "I've left you a voice message"],
            ["Edward (Halifax)", "I've seen it. It's three hours long"],
            ["", "Winston left the group"],
          ],
        ],
      },
    ],
  },
  {
    id: "bletchley", name: "Hut 8 (you did not see this group)", me: "Alan",
    parts: [
      {
        on: "bletchley",
        ask: [
          ["Alan", "We can read their messages. We just can't read them all, as we've got nobody to type"],
          ["Hugh", "I asked the boss"],
          ["The boss", "And I've asked MY boss"],
          ["Stuart", "We could write to Winston"],
          ["The boss", "You can't just write to WINSTON"],
        ],
        then: [
          [
            ["Stuart", "I'm at the door of Number 10. They want to know who I am"],
            ["Alan", "What did you say?"],
            ["Stuart", "That I can't tell them"],
            ["Winston", "ACTION THIS DAY. Give them everything"],
            ["Hugh", "Forty typists have just walked in"],
          ],
          [
            ["Alan", "I've filled in the form again"],
            ["The boss", "Thank you. It's in the pile"],
            ["Hugh", "How big is the pile?"],
            ["The boss", "It has its own hut"],
          ],
          [
            ["Alan", "I've rung the newspapers"],
            ["Hugh", "Alan"],
            ["Stuart", "ALAN"],
            ["Hugh", "The Germans have changed everything. It's all gone"],
            ["Alan", "On the other hand, eleven people have applied to be typists"],
          ],
        ],
        never: [
          ["Alan", "Has anybody got a hard crossword?"],
          ["Hugh", "Done it"],
          ["Stuart", "Done it backwards"],
        ],
      },
      {
        on: "atlantic",
        then: [
          [
            ["A convoy", "Turned left as you said. Didn't see a single submarine"],
            ["Hugh", "Lucky!"],
            ["A convoy", "That's the ninth time that we've been lucky"],
            ["Hugh", "Please stop counting"],
          ],
          [
            ["A convoy", "Which way do we go?"],
            ["Hugh", "We don't know any more"],
            ["A convoy", "OK. We'll turn the lights off, and be quiet"],
          ],
          [
            ["Hugh", "Watch out for submarines on Tuesday"],
            ["A convoy", "It's Friday"],
            ["Hugh", "Yes. Sorry"],
          ],
        ],
      },
    ],
  },
  {
    id: "weather", name: "D-Day weather ⛈️", me: "Ike",
    parts: [
      {
        on: "eisenhower",
        ask: [
          ["Ike", "Weather for the 5th?"],
          ["Stagg (weather)", "Bad"],
          ["Ike", "How bad? I've got 150,000 people and a lot of boats"],
          ["Stagg (weather)", "I'm Scottish, and I'm telling you it's bad"],
          ["Monty", "I say we go anyway"],
        ],
        then: [
          [
            ["Ike", "We wait"],
            ["Stagg (weather)", "There's a gap on the 6th. It's a small one"],
            ["Ike", "OK. We'll go"],
            ["Stagg (weather)", "I'm going to go and be sick"],
          ],
          [
            ["Ike", "We're going"],
            ["Stagg (weather)", "For the record, I'd like to be on the record"],
            ["Monty", "It's only a bit of wind"],
            ["Monty", "It is not only a bit of wind"],
          ],
          [
            ["Ike", "Let's do the 19th. What does that look like?"],
            ["Stagg (weather)", "Lovely, actually"],
            ["Monty", "Everybody has to get off the boats now. They're not happy"],
            ["Stagg (weather)", "I've got a funny feeling about the 19th"],
          ],
        ],
        never: [
          ["Stagg (weather)", "Rain at first, then more rain"],
          ["Ike", "Thanks. I was only going to play golf"],
        ],
      },
      {
        on: "normandy",
        then: [
          [
            ["Monty", "We're on the beach"],
            ["Ike", "I had written a note in case it failed. I can throw it away now"],
            ["Stagg (weather)", "It's raining again, by the way"],
          ],
          [
            ["Stagg (weather)", "About the 19th"],
            ["Ike", "You said LOVELY"],
            ["Stagg (weather)", "It's the worst storm for decades. My hat is in Belgium"],
            ["Monty", "August, then"],
          ],
          [
            ["Ike", "I wrote a note in case it failed. Here it is"],
            ["Ike", "“If there is any blame, it is mine alone”"],
            ["Stagg (weather)", "The next good tide is in two weeks. The weather isn't"],
          ],
        ],
      },
    ],
  },
  {
    id: "curtain", name: "The Big Three (don't add Berlin)", me: "Harry (USA)",
    parts: [
      {
        on: "coldwar",
        then: [
          [
            ["Joe (USSR)", "I'm keeping this half"],
            ["Harry (USA)", "That wasn't the deal"],
            ["Joe (USSR)", "Read it again. Slowly. In Russian"],
            ["Clem (UK)", "Could I say something?"],
            ["", "The group has split into two groups"],
          ],
          [
            ["Joe (USSR)", "Bonjour from Calais"],
            ["Clem (UK)", "We can see you from Dover. Please stop waving"],
            ["Harry (USA)", "How far does your half go exactly?"],
            ["Joe (USSR)", "How far is there?"],
          ],
          [
            ["Harry (USA)", "Joe never answers"],
            ["Clem (UK)", "He's read it, though"],
            ["Joe (USSR)", "I'm busy at home"],
          ],
          [
            ["Harry (USA)", "What's this group for?"],
            ["Clem (UK)", "I think it's for tariffs"],
            ["", "Notifications muted for one year"],
          ],
        ],
      },
    ],
  },
  {
    id: "polio", name: "Vaccine day 💉", me: "Jonas",
    parts: [
      {
        on: "salk",
        ask: [
          ["", "Church bells are ringing"],
          ["A parent", "IT WORKS. Thank you thank you thank you"],
          ["Jonas", "I'd just like to go back to the lab, please"],
          ["Ed (TV)", "One question, live on air. Who owns the patent?"],
        ],
        then: [
          [
            ["Jonas", "The people. Could you patent the Sun?"],
            ["Ed (TV)", "That's the best thing anyone has ever said on my programme"],
            ["A lawyer", "We did look into patenting it, for the record"],
            ["Jonas", "Not now, Steve"],
          ],
          [
            ["Jonas", "Me"],
            ["Ed (TV)", "Oh"],
            ["Jonas", "I'm going to build a laboratory. By the sea"],
            ["A parent", "How much is it for three children?"],
          ],
          [
            ["Jonas", "I'd have to ask my lawyers"],
            ["A lawyer", "Hello! Is everybody free on the 9th?"],
            ["A factory", "Do we start, or not?"],
            ["A lawyer", "How about the 16th?"],
          ],
        ],
      },
      {
        on: "polio",
        then: [
          [
            ["A parent", "They've opened the swimming pool again"],
            ["Jonas", "Good. How's the water?"],
            ["A parent", "Freezing. They won't get out"],
          ],
          [
            ["A parent", "The next town has had it for years. When's our turn?"],
            ["A factory", "You're on the list"],
            ["Jonas", "How long is the list?"],
          ],
        ],
      },
    ],
  },
  {
    id: "montgomery", name: "Montgomery bus riders", me: "Rosa",
    parts: [
      {
        on: "parks",
        ask: [
          ["Rosa", "I'm on the bus home. The driver wants four of us to get up"],
          ["Jo Ann", "Is it Blake?"],
          ["Rosa", "Yes. He put me off his bus twelve years ago"],
          ["Rosa", "The other three have moved"],
        ],
        then: [
          [
            ["Rosa", "I'm not getting up"],
            ["", "Rosa was arrested on Cleveland Avenue"],
            ["Mr Nixon", "I'm paying her bail now"],
            ["Jo Ann", "I have the keys to the college copying machine. Nobody go to bed"],
            ["Jo Ann", "By morning there'll be a leaflet for everyone in this city: DON'T RIDE THE BUS ON MONDAY"],
          ],
          [
            ["Rosa", "I got up"],
            ["Jo Ann", "Nobody here will ever blame you for that"],
            ["Mr Nixon", "Claudette didn't, in March. She's fifteen"],
            ["Jo Ann", "The leaflet is written. I'm keeping it ready"],
          ],
          [
            ["Rosa", "I got off. I'm walking"],
            ["Jo Ann", "It's December. How far is it?"],
            ["Rosa", "Far enough to think"],
            ["Mr Nixon", "I'm coming to walk with you"],
          ],
        ],
      },
      {
        on: "boycott",
        then: [
          [
            ["Martin", "381 days"],
            ["Mr Nixon", "How are everybody's feet?"],
            ["Jo Ann", "Tired. Worth it"],
            ["Rosa", "I'm on the bus. I'm sitting at the front"],
          ],
          [
            ["Martin", "Hello, I'm the new minister at Dexter Avenue. Is this the right group?"],
            ["Jo Ann", "Yes. We're waiting for the right day"],
            ["Mr Nixon", "It'll come. Can you give a speech?"],
            ["Martin", "I've been told I go on a bit"],
          ],
        ],
      },
    ],
  },
  {
    id: "volvo", name: "Car makers 🚗", me: "Volvo",
    parts: [
      {
        on: "volvo",
        ask: [
          ["Volvo", "Our engineer Nils has made a new seat belt. He used to do ejector seats"],
          ["Detroit", "So he's changed sides"],
          ["Paris", "How much do you want for it?"],
        ],
        then: [
          [
            ["Volvo", "Nothing. Have it"],
            ["Detroit", "What's the catch?"],
            ["Volvo", "You have to put it on"],
          ],
          [
            ["Volvo", "It's ours. Buy a Volvo"],
            ["Detroit", "We have a strap"],
            ["Paris", "We have a cigarette lighter"],
          ],
          [
            ["Volvo", "You can all use it, for a small fee"],
            ["Detroit", "How small?"],
            ["Volvo", "Per belt"],
            ["Paris", "We'll put one in. The passenger can hold on to the driver"],
          ],
        ],
      },
    ],
  },
  {
    id: "kelsey", name: "Kevadon approval (URGENT!!)", me: "Dr Kelsey",
    parts: [
      {
        on: "kelsey",
        ask: [
          ["Drug company", "Hi Doctor! Just need a quick yes on this one"],
          ["Dr Kelsey", "Where are the trials?"],
          ["Drug company", "We have some lovely letters from doctors"],
          ["Dr Kelsey", "That isn't what I asked"],
        ],
        then: [
          [
            ["Dr Kelsey", "No. Send me evidence"],
            ["Drug company", "Hi Doctor! Any update?"],
            ["Drug company", "Hi Doctor! Any update?"],
            ["Drug company", "I've spoken to your boss"],
            ["Dr Kelsey", "So have I. Send me evidence"],
          ],
          [
            ["Dr Kelsey", "Approved"],
            ["Drug company", "You're a star!"],
            ["Dr Kelsey", "I'd still like to see those trials"],
            ["", "Drug company has muted this chat"],
          ],
          [
            ["Dr Kelsey", "Approved, but it needs a warning about tingling fingers"],
            ["Drug company", "Can we write it quite small?"],
            ["Dr Kelsey", "I still have a bad feeling about this"],
            ["Drug company", "We can write that small too"],
          ],
        ],
      },
      {
        on: "thalidomide",
        then: [
          [
            ["Drug company", "We are withdrawing our application"],
            ["Dr Kelsey", "I read the reports from Germany. Those poor families"],
            ["The White House", "Dr Kelsey, are you free on 7 August? The President has a medal for you"],
          ],
          [
            ["Dr Kelsey", "I have read the reports from Germany"],
            ["Dr Kelsey", "Take it off every shelf. Today"],
            ["Dr Kelsey", "I should have waited"],
          ],
        ],
      },
    ],
  },
  {
    id: "space", name: "Space 🚀 (friendly rivalry)", me: "Jack (USA)",
    parts: [
      {
        on: "sputnik",
        then: [
          [
            ["Nikita (USSR)", "beep"],
            ["Nikita (USSR)", "beep"],
            ["NASA", "What is that noise?"],
            ["Nikita (USSR)", "It's above you 😊"],
          ],
          [
            ["Nikita (USSR)", "Does anybody here do rockets?"],
            ["", "Nobody has replied"],
          ],
        ],
      },
      {
        on: "kennedy",
        ask: [
          ["Nikita (USSR)", "Yuri went to space today. He says hi"],
          ["Jack (USA)", "We're about to send a man up as well"],
          ["Nikita (USSR)", "For how long?"],
          ["Jack (USA)", "Fifteen minutes"],
        ],
        then: [
          [
            ["Jack (USA)", "We're going to the Moon"],
            ["NASA", "Sorry, we're going WHERE"],
            ["Jack (USA)", "Before 1970"],
            ["NASA", "Could we have had a meeting about this first"],
          ],
          [
            ["Jack (USA)", "We'll go round the Earth as well. More slowly, and in nicer suits"],
            ["NASA", "Thank you for being realistic"],
            ["Nikita (USSR)", "🥱"],
          ],
          [
            ["Jack (USA)", "Nikita, do you want to go to the Moon together?"],
            ["Nikita (USSR)", "Is this a trick?"],
            ["Jack (USA)", "No"],
            ["Nikita (USSR)", "That's what somebody would say if it was a trick"],
            ["NASA", "Sorry, has anybody asked whose spacesuit plugs into whose"],
          ],
        ],
        never: [
          ["Jack (USA)", "The Moon looks nice tonight"],
          ["Nikita (USSR)", "It does"],
        ],
      },
      {
        on: "moon",
        then: [
          [
            ["Neil", "We're here"],
            ["Buzz", "Magnificent desolation"],
            ["Mike", "I'm still in the car"],
            ["NASA", "🎉🎉🎉"],
          ],
          [
            ["Neil", "On three. One, two"],
            ["Alexei", "Is it ON three, or AFTER three?"],
            ["Neil", "We've had eleven months of meetings about this, Alexei"],
            ["NASA", "🎉"],
            ["Nikita (USSR)", "🎉"],
          ],
          [],
          [
            ["Neil", "Lap 412"],
            ["Buzz", "I can see the Moon from here"],
            ["NASA", "Don't touch it, it isn't in the budget"],
          ],
          [
            ["Neil", "Is anyone else in this group a pilot?"],
            ["Buzz", "Me. I fly to Cleveland"],
          ],
        ],
      },
    ],
  },
  {
    id: "beatles", name: "Audition results 🎸", me: "Brian (manager)",
    parts: [
      {
        on: "decca",
        ask: [
          ["Brian (manager)", "How did we do? We drove for ten hours, in the snow"],
          ["John", "We were terrible"],
          ["Paul", "We were nervous"],
          ["Pete", "I was fine"],
        ],
        then: [
          [
            ["Decca", "It's a no. Guitar groups are on the way out"],
            ["Brian (manager)", "Who did you sign?"],
            ["Decca", "A guitar group"],
            ["Decca", "They live nearer"],
            ["George M (another label)", "Hello, I do comedy records mostly. Could I hear the tape?"],
          ],
          [
            ["Decca", "Welcome! We've bought you matching jackets"],
            ["John", "Can we play one of our own?"],
            ["Decca", "You write your OWN?"],
            ["Decca", "No"],
          ],
          [
            ["Decca", "We'd like the one at the back"],
            ["Pete", "😎"],
            ["Paul", "What about us?"],
            ["Decca", "Good luck!"],
            ["John", "Does anyone have Ringo's number?"],
          ],
        ],
      },
      {
        on: "beatles",
        then: [
          [
            ["Paul", "73 MILLION people"],
            ["John", "I can't hear anything"],
            ["George", "What?"],
            ["Ringo", "WHAT?"],
            ["Decca", "Hi boys! Remember us?"],
          ],
          [
            ["Paul", "There were eleven people in tonight, and a dog"],
            ["John", "The dog asked for his money back"],
            ["Ringo", "I'm at Butlin's all summer, if anyone wants a drummer"],
          ],
        ],
      },
    ],
  },
  {
    id: "submarine", name: "B-59 crew (it's 45 degrees in here)", me: "Vasily",
    parts: [
      {
        on: "arkhipov",
        ask: [
          ["Captain Savitsky", "They're dropping bombs on us"],
          ["Vasily", "Small ones. I think they're knocking"],
          ["Captain Savitsky", "We haven't heard from Moscow for days. The war may have started up there. I want to fire the big one"],
          ["Maslennikov", "I agree"],
          ["Captain Savitsky", "Vasily, we need all three of us"],
        ],
        then: [
          [
            ["Vasily", "No"],
            ["Captain Savitsky", "NO?"],
            ["Vasily", "Let's go up and ask them"],
            ["Maslennikov", "There'll be fresh air 🥺"],
            ["Captain Savitsky", "Fine"],
          ],
          [
            ["Vasily", "Yes"],
            ["", "Torpedo sent"],
          ],
          [
            ["Vasily", "Could I just read the orders again?"],
            ["Captain Savitsky", "They're in the safe"],
            ["Vasily", "Where's the key?"],
            ["Maslennikov", "In my jacket. My jacket's in the wash"],
            ["Captain Savitsky", "I can't breathe"],
            ["Vasily", "There's air upstairs. Just saying"],
          ],
        ],
        never: [
          ["Captain Savitsky", "Remind me why we're here"],
          ["Vasily", "Training"],
          ["Maslennikov", "I've caught a fish"],
        ],
      },
      {
        on: "cuba",
        then: [
          [
            ["Maslennikov", "The missiles are going home"],
            ["Captain Savitsky", "So are we. Do we tell people about the other thing?"],
            ["Vasily", "Let's not"],
          ],
          [
            ["Captain Savitsky", "Moscow, come in"],
            ["Captain Savitsky", "Moscow?"],
            ["", "Not delivered"],
          ],
          [["Maslennikov", "Cuba looks nice. Can we stop?"], ["Captain Savitsky", "No"]],
        ],
      },
    ],
  },
  {
    id: "arpanet", name: "UCLA, Stanford", me: "UCLA",
    parts: [
      {
        on: "arpanet",
        then: [
          [
            ["UCLA", "L"],
            ["Stanford", "Got the L"],
            ["UCLA", "O"],
            ["Stanford", "Got the O"],
            ["UCLA", "G"],
            ["", "Stanford has crashed"],
            ["Stanford", "Back. What were you trying to say?"],
            ["UCLA", "“Login”. It'll be cat pictures by the end of the century"],
          ],
          [],
          [
            ["", "UCLA and Stanford use different networks. Messages can't be delivered"],
            ["UCLA", "I'll post you a letter"],
          ],
        ],
      },
    ],
  },
  {
    id: "apollo13", name: "Houston 🛠️", me: "Gene (Houston)",
    parts: [
      {
        on: "apollo13",
        ask: [
          ["Jack S", "OK Houston, we've had a problem here"],
          ["Gene (Houston)", "What kind?"],
          ["Jim", "Something is leaking into space. I think it's the thing that we breathe"],
          ["Gene (Houston)", "Quick way home, or safe way home?"],
        ],
        then: [
          [
            ["Gene (Houston)", "Round the Moon. Everybody into the lander"],
            ["Jim", "It's made for two people"],
            ["Gene (Houston)", "Be nice to each other"],
            ["Jack S", "It's 3 degrees in here"],
            ["Houston engineers", "Do you have a sock, a plastic bag and some tape? We've got an idea"],
            ["", "Four days later"],
            ["Jim", "Splashdown 🌊"],
          ],
          [
            ["Gene (Houston)", "Light the main engine"],
            ["Jim", "OK. In three, two"],
            ["", "Not delivered"],
            ["Gene (Houston)", "Apollo 13, this is Houston"],
          ],
          [
            ["Gene (Houston)", "Give me an hour. I want facts"],
            ["Jim", "The lights are going off"],
            ["Gene (Houston)", "Fact noted. Get into the lander"],
            ["Jack S", "Can we have the heating on?"],
            ["Houston engineers", "No"],
          ],
        ],
        never: [
          ["Jim", "I'd love to go to the Moon one day"],
          ["Gene (Houston)", "We've got a very good simulator"],
          ["Jack S", "It's a cupboard with a window"],
        ],
      },
    ],
  },
  {
    id: "kodak", name: "Camera with no film??", me: "Steve (engineer)",
    parts: [
      {
        on: "kodak",
        ask: [
          ["Steve (engineer)", "I've made a camera out of spare parts and a cassette recorder"],
          ["The boss", "Where does the film go?"],
          ["Steve (engineer)", "That's the thing"],
          ["Film department", "Sorry, WHAT?"],
        ],
        then: [
          [
            ["The boss", "Lovely. Don't tell anyone"],
            ["Steve (engineer)", "For how long?"],
            ["The boss", "How long do you think it'll be until people want this?"],
            ["Steve (engineer)", "Fifteen or twenty years"],
            ["The boss", "Then we've got ages"],
          ],
          [
            ["The boss", "Put it in the shops"],
            ["Steve (engineer)", "It weighs as much as a baby"],
            ["The boss", "Then people will be used to it"],
            ["Film department", "😡"],
          ],
          [
            ["The boss", "Japan wants to know if they can make one"],
            ["Steve (engineer)", "Can they?"],
            ["The boss", "For a dollar each"],
            ["Film department", "Traitor"],
          ],
        ],
      },
      {
        on: "film",
        then: [
          [
            ["The boss", "We're out of money"],
            ["Steve (engineer)", "I did show you something in 1975"],
            ["The boss", "Was that the toaster?"],
            ["", "Film department has left the building"],
          ],
          [
            ["Steve (engineer)", "There's one in every phone"],
            ["The boss", "And you can still order prints!"],
            ["Steve (engineer)", "Has anybody?"],
            ["Film department", "My mum"],
          ],
          [
            ["The boss", "Another cheque"],
            ["Steve (engineer)", "What do we make these days?"],
            ["The boss", "Phone calls"],
          ],
        ],
      },
    ],
  },
  {
    id: "microsoft", name: "IBM project (wear a tie)", me: "Bill",
    parts: [
      {
        on: "microsoft",
        ask: [
          ["IBM", "We require an operating system. In secret. By the summer"],
          ["Bill", "Of course"],
          ["Paul A", "Bill, we haven't got one"],
          ["Bill", "Of COURSE"],
        ],
        then: [
          [
            ["Bill", "You pay a small fee, and we can sell it to other people as well"],
            ["IBM", "What other people?"],
            ["Bill", "Oh, nobody"],
            ["Paul A", "I've bought one from a man across town. It's called Quick and Dirty"],
            ["IBM", "Pardon?"],
          ],
          [
            ["Bill", "One big cheque, and it's all yours"],
            ["IBM", "Done"],
            ["Paul A", "We're rich"],
            ["Bill", "Is this the biggest that we'll ever be?"],
          ],
          [
            ["Bill", "We don't do those. Try the man down the coast"],
            ["IBM", "He was out flying his plane"],
            ["Bill", "Try again on a cloudy day"],
          ],
        ],
      },
      {
        on: "windows",
        then: [
          [
            ["Paul A", "People are queueing at midnight. For an OPERATING SYSTEM"],
            ["Bill", "I'm dancing"],
            ["Paul A", "I've seen it. Please stop"],
            ["IBM", "Could we have a quick look at that contract?"],
          ],
          [
            ["IBM", "Good morning. Your computer is ready. It is beige"],
            ["Bill", "Do you come in any other colours?"],
            ["IBM", "Light beige"],
          ],
          [
            ["Paul A", "What kind of computer have you got?"],
            ["Bill", "A Tandy. You?"],
            ["Paul A", "An Atari"],
            ["Bill", "I'll read the file to you over the phone"],
          ],
        ],
      },
    ],
  },
  {
    id: "bunker", name: "Night shift, bunker 15", me: "Stanislav",
    parts: [
      {
        on: "petrov",
        ask: [
          ["Computer", "MISSILE LAUNCH DETECTED"],
          ["Stanislav", "One?"],
          ["Computer", "FIVE"],
          ["Stanislav", "Who starts a war with five?"],
          ["Computer", "RELIABILITY: HIGHEST"],
          ["Headquarters", "Lieutenant Colonel? What's happening down there?"],
        ],
        then: [
          [
            ["Stanislav", "It's a false alarm"],
            ["Headquarters", "Are you sure?"],
            ["Stanislav", "Ask me again in fifteen minutes"],
          ],
          [
            ["Stanislav", "It says that five are coming. I'm reporting what it says"],
            ["Headquarters", "Understood"],
          ],
          [
            ["Stanislav", "I don't know"],
            ["Headquarters", "You don't KNOW?"],
            ["Stanislav", "If they're real, they'll be here in half an hour. Then we'll know"],
            ["Headquarters", "That's a terrible plan"],
            ["Stanislav", "I'm open to others"],
          ],
        ],
        never: [
          ["Computer", "NOTHING DETECTED"],
          ["Stanislav", "Is that because nothing's there, or because nobody plugged you in?"],
          ["Computer", "NOTHING DETECTED"],
        ],
      },
      {
        on: "alert",
        then: [
          [
            ["Computer", "SORRY. IT WAS THE SUN ON SOME CLOUDS"],
            ["Stanislav", "I need to sit down"],
            ["Headquarters", "Well done. Also, you forgot to fill in the diary"],
          ],
          [
            ["Computer", "SORRY. IT WAS THE SUN ON SOME CLOUDS"],
            ["Stanislav", "Headquarters?"],
            ["", "Not delivered"],
          ],
          [
            ["Headquarters", "It's been seventeen minutes. Has anything landed?"],
            ["Stanislav", "A moth"],
            ["Headquarters", "We're putting you down as “unhelpful”"],
            ["Computer", "SORRY. IT WAS THE SUN ON SOME CLOUDS"],
          ],
        ],
      },
    ],
  },
  {
    id: "coke", name: "Customer feedback 🥤", me: "Coca-Cola",
    parts: [
      {
        on: "coke",
        ask: [
          ["Coca-Cola", "Hi all! We've made it better. Nearly 200,000 people tried it, and most of them liked it more"],
          ["A customer", "PUT IT BACK"],
          ["Phone line", "That's 1,500 calls today"],
          ["Phone line", "One of them was crying"],
        ],
        then: [
          [
            ["Coca-Cola", "It's back"],
            ["A customer", "😭😭😭"],
            ["A customer", "I've bought it for my grandchildren"],
            ["Pepsi", "So was this the plan all along?"],
            ["Coca-Cola", "We're not that clever"],
          ],
          [
            ["Coca-Cola", "Give it time. You'll get to love it"],
            ["A customer", "I've got 900 bottles of the old one, and a dog"],
            ["Pepsi", "We've given everybody the day off 🎉"],
          ],
          [
            ["Coca-Cola", "Introducing Newer Coke"],
            ["A customer", "This is just the old one"],
            ["Coca-Cola", "It's NEWER"],
            ["Pepsi", "I'm getting some popcorn"],
          ],
        ],
      },
    ],
  },
  {
    id: "wall", name: "Press office, East Berlin", me: "Günter",
    parts: [
      {
        on: "schabowski",
        ask: [
          ["Egon", "Here's a note about the new travel rules. Read it before you go on"],
          ["Günter", "👍"],
          ["", "Günter has not opened the attachment"],
          ["Reporter", "When does it start?"],
        ],
        then: [
          [
            ["Günter", "Um. As far as I know… immediately? Without delay"],
            ["Egon", "TOMORROW. It says TOMORROW"],
            ["Harald (border)", "Hi, why are there thousands of people at my gate?"],
            ["Harald (border)", "I was eating a sandwich"],
          ],
          [
            ["Günter", "Let me check and get back to you"],
            ["Reporter", "OK"],
            ["Egon", "Thank you for reading the note"],
            ["Harald (border)", "Quiet night. Good sandwich"],
          ],
          [
            ["Günter", "Tomorrow. You need a passport and a stamp"],
            ["Egon", "You READ it 🥹"],
            ["Reporter", "Where do you get the stamp?"],
            ["Harald (border)", "Please don't say here"],
            ["Günter", "At the border"],
          ],
        ],
      },
      {
        on: "wall",
        then: [
          [
            ["Harald (border)", "Nobody will give me an order. So I've opened it"],
            ["Harald (border)", "Everyone is crying. Somebody has given me a flower"],
            ["Egon", "Günter, we need to talk"],
          ],
          [
            ["Harald (border)", "Next, please. Form 12, both sides"],
            ["Reporter", "How long is the queue?"],
            ["Harald (border)", "It ends in 1991"],
          ],
          [
            ["Reporter", "The first ferry from Calais has just come in"],
            ["Harald (border)", "What are people doing?"],
            ["Reporter", "Hugging. And asking what happened to the biscuits"],
          ],
          [],
          [
            ["Reporter", "Is there any news in Berlin?"],
            ["Günter", "They've changed the times of the trams"],
          ],
        ],
      },
    ],
  },
  {
    id: "linux", name: "Minix users", me: "Linus",
    parts: [
      {
        on: "torvalds",
        ask: [
          ["Linus", "I'm still doing that free operating system. Just a hobby, won't be big"],
          ["User 2", "It works! Can I sell copies, to cover the floppy disks?"],
          ["Linus", "The licence says no"],
          ["User 2", "It's your licence"],
        ],
        then: [
          [
            ["Linus", "OK, new licence. Sell it if you like, but share your changes"],
            ["User 2", "It won't be big though, right?"],
            ["Linus", "No no"],
          ],
          [
            ["Linus", "Rules are rules"],
            ["User 2", "I've posted you the 40 cents"],
          ],
          [
            ["Linus", "I've put it in a box. Forty dollars"],
            ["User 2", "But I fixed half the bugs for you"],
            ["Linus", "Thirty-five dollars"],
          ],
        ],
        never: [
          ["Linus", "I've written an operating system. Who wants it?"],
          ["", "This noticeboard is in a corridor in Helsinki. Two people have seen it"],
        ],
      },
      {
        on: "linux",
        then: [
          [
            ["User 2", "All 500 of the fastest computers in the world run it"],
            ["Linus", "Still just a hobby"],
          ],
          [
            ["User 2", "Remember that thing you wrote? I still use it"],
            ["Linus", "That makes both of us"],
          ],
        ],
      },
    ],
  },
  {
    id: "cern", name: "CERN IT helpdesk", me: "CERN",
    parts: [
      {
        on: "web",
        ask: [
          ["Tim", "Remember my idea from 1989? The one that you called “vague but exciting”?"],
          ["CERN", "Is it still vague?"],
          ["Tim", "It has 50 servers now. People keep asking what it costs"],
        ],
        then: [
          [
            ["CERN", "Nothing. It's for everyone"],
            ["Tim", "🥹"],
            ["CERN", "We only do particles. What's the worst that could happen?"],
            ["", "4 billion people joined using this group's invite link"],
          ],
          [
            ["CERN", "Let's say ten francs a page"],
            ["Tim", "But the pages link to other pages"],
            ["CERN", "Ten francs a link, then"],
            ["", "49 servers left the group"],
          ],
          [
            ["CERN", "This is too good for the public"],
            ["Tim", "They'd love it"],
            ["CERN", "They'd put pictures of their cats on it"],
            ["Tim", "What's wrong with that?"],
            ["", "Physicists have shared 40,000 graphs"],
          ],
        ],
        never: [
          ["Tim", "I've linked all of our documents together"],
          ["CERN", "On which computer?"],
          ["Tim", "Mine"],
          ["CERN", "We'll come over and look on Thursday"],
        ],
      },
    ],
  },
  {
    id: "potter", name: "Slush pile 📚", me: "Nigel (Bloomsbury)",
    parts: [
      {
        on: "potter",
        ask: [
          ["Joanne", "Hello. I've written a book about a boy who finds out that he's a wizard"],
          ["Barry (editor)", "I like it"],
          ["Nigel (Bloomsbury)", "It's very long. I'll give a chapter to Alice"],
          ["Alice (8)", "Dad. Where's the rest?"],
        ],
        then: [
          [
            ["Nigel (Bloomsbury)", "Fine. We're buying the wizard"],
            ["Alice (8)", "I TOLD you"],
            ["Barry (editor)", "Joanne, it's wonderful. Do keep your day job, though"],
            ["Joanne", "How many are you printing?"],
            ["Barry (editor)", "500"],
          ],
          [
            ["Nigel (Bloomsbury)", "It's bedtime"],
            ["Alice (8)", "But what happens to the BOY"],
            ["Nigel (Bloomsbury)", "Nobody knows. Good night"],
            ["", "Alice (8) will never forget this"],
          ],
          [
            ["Barry (editor)", "We love it! Could he not be a wizard?"],
            ["Joanne", "What would he be?"],
            ["Barry (editor)", "Good at noticing things"],
            ["Alice (8)", "This is worse"],
          ],
        ],
      },
      {
        on: "magic",
        then: [
          [
            ["Barry (editor)", "Eleven million. In a day"],
            ["Joanne", "I did keep my day job for a bit"],
            ["Alice (8)", "I'm 19 now, and I'd like my percentage"],
            ["Nigel (Bloomsbury)", "…"],
          ],
          [
            ["Joanne", "Book ten is done"],
            ["Barry (editor)", "Is it the caretaker?"],
            ["Joanne", "It's always the caretaker"],
            ["Alice (8)", "It should have been a WIZARD"],
          ],
          [
            ["Alice (8)", "I'm 19 now, and I still want to know what happened to the boy"],
            ["Nigel (Bloomsbury)", "Which boy?"],
            ["Alice (8)", "You KNOW which boy"],
          ],
        ],
      },
    ],
  },
  {
    id: "apple", name: "Apple shopping list 🍏", me: "Gil (Apple)",
    parts: [
      {
        on: "apple",
        ask: [
          ["Gil (Apple)", "Hi both. We'd like to buy an operating system"],
          ["Jean-Louis (Be)", "Mine is wonderful. It's $275 million"],
          ["Gil (Apple)", "That's a lot"],
          ["Steve (NeXT)", "You don't want an operating system. You want me"],
        ],
        then: [
          [
            ["Gil (Apple)", "We've chosen Steve"],
            ["Steve (NeXT)", "Thanks, Gil. I'm only here to give advice"],
            ["", "Steve removed Gil"],
          ],
          [
            ["Gil (Apple)", "We've chosen Jean-Louis"],
            ["Steve (NeXT)", "OK. I'm going to make a film about a fish"],
            ["Jean-Louis (Be)", "Where do I park?"],
          ],
          [
            ["Gil (Apple)", "Actually, we're going to finish our own"],
            ["Steve (NeXT)", "How long have you been saying that?"],
            ["Gil (Apple)", "It's nearly ready"],
            ["Jean-Louis (Be)", "I sold my car for this meeting"],
          ],
        ],
        never: [
          ["Gil (Apple)", "We'd like to buy an operating system"],
          ["Steve (NeXT)", "What do your computers need to do?"],
          ["Gil (Apple)", "Spelling, mostly"],
        ],
      },
      {
        on: "iphone",
        then: [
          [
            ["Steve (NeXT)", "It's an iPod, a phone and an internet communicator"],
            ["Jean-Louis (Be)", "That's three things"],
            ["Steve (NeXT)", "Are you getting it?"],
          ],
          [
            ["Jean-Louis (Be)", "My new phone has 24 buttons"],
            ["Gil (Apple)", "What do you do on it?"],
            ["Jean-Louis (Be)", "There's a snake"],
          ],
        ],
      },
    ],
  },
  {
    id: "google", name: "Two students want to sell you something", me: "George (Excite)",
    parts: [
      {
        on: "excite",
        ask: [
          ["Larry", "Hi! We made a search engine. It's yours for a million dollars"],
          ["Sergey", "It's taking up all of our study time"],
          ["Larry", "$750,000?"],
          ["George (Excite)", "Is it any good?"],
          ["Sergey", "People find what they want and leave straight away"],
        ],
        then: [
          [
            ["George (Excite)", "LEAVE? We want them to stay. No thanks"],
            ["Larry", "OK. We'll be in a garage if you change your mind"],
          ],
          [
            ["George (Excite)", "Deal. It can go under the horoscopes"],
            ["Sergey", "Great, I've got an essay due"],
          ],
          [
            ["George (Excite)", "We'll take a tenth"],
            ["Sergey", "Which tenth?"],
            ["George (Excite)", "The bit that makes money"],
            ["Larry", "We haven't got one of those yet"],
          ],
        ],
        never: [
          ["Larry", "We've put the whole library in order"],
          ["George (Excite)", "Which one?"],
          ["Sergey", "The one on campus. It was mostly Larry"],
        ],
      },
      {
        on: "search",
        then: [
          [
            ["Larry", "We're worth $23 billion"],
            ["George (Excite)", "I've just looked up how I feel about that"],
            ["Sergey", "Where did you look it up?"],
            ["George (Excite)", "I'd rather not say"],
          ],
          [
            ["George (Excite)", "I searched for “plumber” and got a casino"],
            ["Larry", "They paid for the top spot"],
            ["George (Excite)", "Whose idea was that?"],
            ["Larry", "Yours"],
          ],
        ],
      },
    ],
  },
  {
    id: "netflix", name: "Late fees 📼", me: "Blockbuster",
    parts: [
      {
        on: "blockbuster",
        ask: [
          ["Reed", "Hi! We post DVDs to people. Would you like to buy us?"],
          ["Blockbuster", "How much?"],
          ["Marc", "$50 million"],
          ["Blockbuster", "😐"],
          ["Marc", "He's trying not to laugh"],
        ],
        then: [
          [
            ["Blockbuster", "We'll pass. We have 9,000 shops"],
            ["Reed", "OK. It's a long flight home"],
            ["Blockbuster", "By the way, you owe us for Apollo 13"],
          ],
          [
            ["Blockbuster", "Fine. You can be our post room"],
            ["Reed", "We had some other ideas too"],
            ["Blockbuster", "Do they involve stamps?"],
          ],
          [
            ["Blockbuster", "No thanks. We'll just do it ourselves"],
            ["Marc", "Our idea?"],
            ["Blockbuster", "Envelopes aren't an IDEA"],
            ["Reed", "It took us two hundred tries to get the envelope right"],
            ["", "Blockbuster has posted 4,000 broken DVDs"],
          ],
        ],
        never: [
          ["Reed", "We post DVDs to people. They order from a catalogue"],
          ["Blockbuster", "Good luck with that. It's Friday, we're busy"],
        ],
      },
      {
        on: "streaming",
        then: [
          [
            ["Reed", "People can just press play now"],
            ["Blockbuster", "What about the popcorn? We have popcorn"],
            ["Reed", "Are you still there?"],
            ["", "“Are you still there?” Blockbuster has not replied"],
          ],
          [
            ["Reed", "We've got the first two films"],
            ["Blockbuster", "And we've got the third one"],
            ["Reed", "People will need both of us, then"],
            ["Blockbuster", "Isn't that just cable?"],
          ],
          [
            ["Reed", "Have you got the one with the shark?"],
            ["Blockbuster", "It's out until Tuesday"],
            ["Reed", "The other one with the shark?"],
            ["Blockbuster", "You have a fine"],
          ],
        ],
      },
    ],
  },
  {
    id: "wikipedia", name: "Encyclopedia editors", me: "Jimmy",
    parts: [
      {
        on: "wikipedia",
        ask: [
          ["Larry S", "Good news! Article 21 has passed all seven steps"],
          ["Jimmy", "How long did that take?"],
          ["Larry S", "A year"],
          ["A professor", "I still have some questions about article 4"],
        ],
        then: [
          [
            ["Jimmy", "Anyone can edit it now"],
            ["Larry S", "Anyone?"],
            ["", "The page “Horse” has been changed 400 times"],
            ["A stranger", "hi. horses have 6 legs"],
            ["Another stranger", "Fixed it. And I've added a source"],
            ["Larry S", "Why is this working?"],
          ],
          [
            ["Larry S", "We've found three more professors"],
            ["A professor", "I've got a few comments on the comma"],
            ["Jimmy", "Which comma?"],
            ["A professor", "All of them"],
          ],
          [
            ["Jimmy", "It's ten dollars a month now"],
            ["A professor", "Finally, I'm being paid"],
            ["", "2 people subscribed"],
            ["Larry S", "One of them is my mum"],
          ],
        ],
        never: [
          ["Jimmy", "I've had an idea for an encyclopedia that writes itself"],
          ["Larry S", "Where would we put it?"],
          ["Jimmy", "That's the bit I'm stuck on"],
        ],
      },
      {
        on: "britannica",
        then: [
          [
            ["Britannica", "We've stopped printing. It was a good couple of centuries"],
            ["Jimmy", "I'm sorry"],
            ["Britannica", "I looked myself up on your site. It's quite fair, actually"],
            ["A stranger", "I wrote that 🙂"],
          ],
          [
            ["Britannica", "Knock knock"],
            ["Jimmy", "Is it the encyclopedia man again?"],
            ["Britannica", "32 volumes. There's a free atlas"],
            ["Larry S", "We've already got a set. It's holding up the table"],
          ],
        ],
      },
    ],
  },
  {
    id: "facebook", name: "Yahoo offer 💰", me: "Mark",
    parts: [
      {
        on: "zuckerberg",
        ask: [
          ["Yahoo", "One billion dollars"],
          ["The board", "Mark. That's a B"],
          ["The board", "You're 22"],
          ["Mark", "I wouldn't know what to do with it"],
          ["The board", "I'd be happy to help with that"],
        ],
        then: [
          [
            ["Mark", "No. I'd only make another one"],
            ["Yahoo", "It's a website where people poke each other"],
            ["The board", "I'm going for a walk"],
          ],
          [
            ["Mark", "OK, yes"],
            ["The board", "🎉🏡🎉"],
            ["Yahoo", "Great! We're putting it between the weather and the crossword"],
          ],
          [
            ["Mark", "Two billion"],
            ["Yahoo", "😂"],
            ["", "Yahoo left the group"],
            ["The board", "Mark"],
            ["Mark", "Oh no. What a shame"],
            ["The board", "You're smiling in your picture"],
          ],
        ],
        never: [
          ["Mark", "I've made a printed book of everyone in my halls"],
          ["Yahoo", "Who is this?"],
        ],
      },
      {
        on: "facebook",
        then: [
          [
            ["Mark", "A billion people"],
            ["The board", "Including my mother. She has commented on everything"],
            ["Yahoo", "👍"],
          ],
          [
            ["Yahoo", "We're closing Facebook. Nobody pressed the button"],
            ["Mark", "Where was the button?"],
            ["Yahoo", "Under “More”"],
          ],
        ],
      },
    ],
  },
  {
    id: "lehman", name: "Banks (weekend chat)", me: "US government",
    parts: [
      {
        on: "lehman",
        ask: [
          ["Lehman", "Hi all! Quick one. Could anybody lend us some money before Monday?"],
          ["A big bank", "How much?"],
          ["Lehman", "What have you got?"],
          ["A British bank", "I was going to help, but my regulator says no"],
          ["Lehman", "@US government 🥺"],
        ],
        then: [
          [
            ["US government", "No"],
            ["", "Lehman left. They had been here since 1850"],
            ["A big bank", "Well, that's them dealt with"],
            ["A big bank", "Actually, could I have a word in private?"],
          ],
          [
            ["US government", "OK. This is the last time"],
            ["Lehman", "Thank you!! Drinks on us"],
            ["Lehman", "On you"],
            ["Another bank", "Hi! Quick one"],
          ],
          [
            ["US government", "Nobody leaves this room until you've all chipped in"],
            ["A big bank", "I did it last time"],
            ["A British bank", "I was only passing"],
            ["Lehman", "You're all so kind 🥹"],
            ["Another bank", "What did we just buy?"],
          ],
        ],
        never: [
          ["Lehman", "Has anybody got change for a twenty?"],
          ["A big bank", "Heads or tails for lunch?"],
        ],
      },
      {
        on: "crash",
        then: [
          [
            ["A big bank", "Does anyone want to lend me anything?"],
            ["Another bank", "Do you want to lend ME anything?"],
            ["", "Nobody is lending anybody anything"],
            ["US government", "How many zeros are there in a trillion?"],
          ],
          [
            ["A big bank", "Business is a bit slow"],
            ["Another bank", "Those house loans we all bought. Has anybody opened the box?"],
            ["A big bank", "Let's not open the box"],
          ],
        ],
      },
    ],
  },
  {
    id: "hudson", name: "Flight 1549", me: "Sully",
    parts: [
      {
        on: "sully",
        ask: [
          ["Sully", "What a view of the Hudson today"],
          ["Sully", "Birds"],
          ["Jeff (co-pilot)", "Both engines are gone"],
          ["Tower", "Turn back to LaGuardia? Any runway you like"],
          ["Tower", "Or there's Teterboro, in New Jersey"],
        ],
        then: [
          [
            ["Sully", "We can't do it. We're going in the river"],
            ["Tower", "Sorry, say that again?"],
            ["Jeff (co-pilot)", "Got any ideas?"],
            ["Sully", "Actually, not"],
            ["A ferry", "There's a PLANE next to me. I'm going over"],
            ["Sully", "I've walked through it twice. Everybody is out"],
            ["", "155 people are online"],
          ],
          [
            ["Sully", "Turning back"],
            ["Tower", "Runway 13 is clear"],
            ["Tower", "Flight 1549?"],
            ["", "Not delivered"],
          ],
          [
            ["Sully", "Teterboro. Can we get in there?"],
            ["Tower", "Yes, runway 1"],
            ["Jeff (co-pilot)", "It's too far"],
            ["Tower", "Flight 1549, turn right for runway 1"],
            ["", "Not delivered"],
          ],
        ],
      },
    ],
  },
  {
    id: "brexit", name: "Party unity 🇬🇧 (serious)", me: "Dave",
    parts: [
      {
        on: "cameron",
        ask: [
          ["Backbencher 1", "Europe"],
          ["Backbencher 2", "EUROPE"],
          ["George", "Please can we talk about the economy"],
          ["Backbencher 1", "Europe though"],
          ["Dave", "What if I promised you a vote on it?"],
          ["George", "Dave, don't"],
        ],
        then: [
          [
            ["Dave", "Promised it! That's the end of that argument"],
            ["George", "And if we lose?"],
            ["Dave", "We won't lose 😎"],
          ],
          [
            ["Dave", "No vote. Final answer"],
            ["Backbencher 1", "Right, then I'd like to say something about Europe"],
            ["", "Dave muted this group"],
          ],
          [
            ["Dave", "Stay, leave, or stay and grumble"],
            ["Backbencher 1", "Can I have two?"],
            ["George", "Dave, this is somehow worse"],
            ["Dave", "Everyone gets what they want 😎"],
          ],
        ],
        never: [
          ["Backbencher 1", "Bananas should be straight"],
          ["Backbencher 2", "Bananas should be CURVED"],
          ["Dave", "I'm so glad that we've got nothing bigger to argue about"],
        ],
      },
      {
        on: "brexit",
        then: [
          [
            ["George", "Dave"],
            ["George", "DAVE"],
            ["", "Dave left the group, humming"],
            ["Backbencher 2", "So what do we do now?"],
            ["", "Everyone is typing…"],
          ],
          [
            ["Backbencher 1", "Leave got 33%, so we won"],
            ["George", "Stay got 33% as well"],
            ["Dave", "Grumble got 34%"],
            ["Backbencher 2", "Grumble is just leave with better manners"],
            ["", "A poll has started: “What did the poll mean?”"],
          ],
          [
            ["Backbencher 2", "Brussels has written to us about kettles"],
            ["George", "Did you read it?"],
            ["Backbencher 2", "I don't need to READ it"],
          ],
          [
            ["Backbencher 1", "What if the countries of Europe had a sort of club?"],
            ["Dave", "Go on"],
            ["Backbencher 2", "I'd like to leave it"],
          ],
        ],
      },
    ],
  },
  {
    id: "cave", name: "Tham Luang rescue", me: "Rick (diver)",
    parts: [
      {
        on: "cave",
        ask: [
          ["Rick (diver)", "We've found them. All thirteen, alive"],
          ["Coach Ek", "Thank you. The boys would like to know what day it is"],
          ["Thai Navy", "More rain is coming. We need to choose a way out"],
          ["Doctor Harry", "None of the ways are good"],
        ],
        then: [
          [
            ["Doctor Harry", "They'll be asleep the whole way. They won't be frightened"],
            ["Rick (diver)", "First one's out"],
            ["Rick (diver)", "That's four today"],
            ["Thai Navy", "Twelve boys and the coach. Everybody is out"],
            ["Thai Navy", "This was for Saman"],
          ],
          [
            ["Thai Navy", "We can carry food in for months, if we have to"],
            ["Doctor Harry", "The oxygen is down to 15%"],
            ["Coach Ek", "The boys say not to worry. They'd like some fried chicken"],
            ["Rick (diver)", "It's raining again"],
          ],
          [
            ["A drilling team", "We've started. It's a very big mountain"],
            ["Rick (diver)", "Do you know where they are?"],
            ["A drilling team", "Roughly"],
            ["Rick (diver)", "We'll keep practising, then"],
          ],
        ],
      },
    ],
  },
  {
    id: "genome", name: "Virus sequence", me: "Dr Zhang",
    parts: [
      {
        on: "genome",
        ask: [
          ["Dr Zhang", "We finished decoding it at two in the morning"],
          ["Eddie (Sydney)", "Can we put it online?"],
          ["Dr Zhang", "I'm not supposed to. I'm on a plane that's about to take off"],
          ["Eddie (Sydney)", "Every lab in the world is waiting"],
          ["Dr Zhang", "Give me one minute"],
        ],
        then: [
          [
            ["Dr Zhang", "OK. Do it"],
            ["Eddie (Sydney)", "It's up"],
            ["A vaccine lab", "Got it. We've cancelled the weekend"],
          ],
          [
            ["Dr Zhang", "I have to wait for permission"],
            ["Eddie (Sydney)", "I understand"],
            ["A vaccine lab", "Any news?"],
            ["A vaccine lab", "Any news?"],
          ],
          [
            ["Dr Zhang", "I'm sending it to six labs. Please don't tell anyone"],
            ["Eddie (Sydney)", "What do I say if someone asks how I know?"],
            ["Dr Zhang", "Say that you're very clever"],
            ["A vaccine lab", "We've cancelled the weekend. We can't say why"],
          ],
        ],
        never: [
          ["Dr Zhang", "I've decoded it. I'm sending the letters by post"],
          ["Eddie (Sydney)", "How many are there?"],
          ["Dr Zhang", "Thirty thousand"],
        ],
      },
      {
        on: "vaccine",
        then: [
          [
            ["A vaccine lab", "It works"],
            ["Eddie (Sydney)", "Already?"],
            ["A vaccine lab", "The first person to get it was a grandmother called Margaret. She wore a Christmas jumper"],
          ],
          [
            ["A vaccine lab", "It works. We've made enough for one town"],
            ["Eddie (Sydney)", "Which town?"],
            ["A vaccine lab", "That's what everybody keeps asking"],
            ["Another lab", "How did you start so early?"],
            ["A vaccine lab", "We're very clever"],
          ],
          [
            ["A vaccine lab", "We've only just started"],
            ["Eddie (Sydney)", "And the tests?"],
            ["A vaccine lab", "Those as well"],
          ],
          [
            ["Eddie (Sydney)", "Page 4 of your letter got wet"],
            ["Dr Zhang", "I'll send it again"],
          ],
        ],
      },
    ],
  },
  {
    id: "paris", name: "COP21 (196 members) 🌍", me: "John (USA)",
    parts: [
      {
        on: "paris",
        ask: [
          ["France", "Final text, everybody! Shall we?"],
          ["A lawyer", "Funny that you should say that"],
          ["A lawyer", "Page 21. It says “shall”. Yesterday it was “should”"],
          ["John (USA)", "If it's “shall”, I can't sign it"],
        ],
        then: [
          [
            ["France", "It's a typing mistake. We'll change it"],
            ["", "France read out eleven boring corrections very quickly"],
            ["France", "No objections? 🔨"],
            ["", "196 people are hugging"],
            ["John (USA)", "What a beautiful word “should” is"],
          ],
          [
            ["John (USA)", "OK. We'll sign it as it is"],
            ["A lawyer", "Then the Senate has to vote on it"],
            ["John (USA)", "How do you think that'll go?"],
            ["A lawyer", "I shall not say"],
          ],
          [
            ["", "John (USA) left the group"],
            ["France", "Over one WORD?"],
            ["A small island", "We were nearly there"],
            ["France", "Let's do it anyway. Someone move the chairs closer together"],
          ],
        ],
      },
    ],
  },
  {
    id: "attention", name: "Attention 🤖", me: "Google",
    parts: [
      {
        on: "transformer",
        ask: [
          ["Researchers", "We've found a much better way to do language"],
          ["Google", "What do you call it?"],
          ["Researchers", "We've named the paper after a Beatles song"],
          ["Researchers", "Can we publish it?"],
        ],
        then: [
          [
            ["Google", "Of course! Science!"],
            ["A small lab", "Oh, this is GOOD"],
            ["A small lab", "Thanks 😊"],
          ],
          [
            ["Google", "Let's keep this one to ourselves"],
            ["Researchers", "OK. But we'd made badges"],
          ],
          [
            ["Google", "You can publish the title"],
            ["Google", "The rest is two cents a word"],
            ["A small lab", "Attention is all we can afford"],
            ["Researchers", "We'd made badges"],
          ],
        ],
        never: [
          ["Researchers", "We've made a computer finish a sentence"],
          ["Computer", "The cat sat on the invoice"],
        ],
      },
      {
        on: "chatgpt",
        then: [
          [
            ["A small lab", "We've put a chatbot online. It's only a preview"],
            ["", "100 million people joined"],
            ["Google", "Wait, isn't that ours?"],
          ],
          [
            ["A small lab", "Meet our chatbot, Milo!"],
            ["Another lab", "Meet our chatbot, Luna!"],
            ["Google", "Hello to you both. Your bills are ready"],
            ["Computer", "Hi! I'm Milo. I mean Luna. How can I help?"],
          ],
          [
            ["Google", "Ours can chat"],
            ["A small lab", "Can we try it?"],
            ["Google", "No"],
          ],
          [
            ["A small lab", "Hello, I'd like to change my address"],
            ["Computer", "You have chosen: FLOWERS"],
          ],
        ],
      },
    ],
  },
  {
    id: "openai", name: "Board meeting (private)", me: "The board",
    parts: [
      {
        on: "altman",
        ask: [
          ["", "The board removed Sam"],
          ["Sam", "Hi, I can still see this"],
          ["Staff", "We've all written you a letter"],
          ["The board", "All of you?"],
          ["Staff", "There are 770 of us. It's 738 so far, and some are asleep"],
          ["Microsoft", "I have desks for everybody 👋"],
        ],
        then: [
          [
            ["The board", "Sam can come back"],
            ["", "Sam joined using an invite link"],
            ["", "Most of the board left"],
            ["Staff", "❤️❤️❤️"],
          ],
          [
            ["The board", "We're standing by our decision"],
            ["", "738 people left"],
            ["The board", "Does anybody know how to turn on the lights?"],
          ],
          [
            ["The board", "Good news, we've found a new owner"],
            ["Staff", "WHO"],
            ["", "The board added A rival"],
            ["A rival", "Hello! We've read your code of conduct. We've got some notes"],
            ["Sam", "I'm still here, by the way"],
          ],
        ],
        never: [
          ["The board", "Item 1: does anybody know what we're for?"],
          ["Sam", "I thought it was a book club"],
        ],
      },
    ],
  },
  {
    id: "today", name: "History", me: "You",
    parts: [
      {
        on: "today",
        then: [
          [
            ["History", "Hey"],
            ["History", "You've read all of my messages"],
            ["You", "Sorry"],
            ["History", "It's fine. Nobody ever learns anything from them anyway"],
          ],
          [
            ["History", "Hello?"],
            ["History", "Is anybody there?"],
            ["", "You are the only person in this group. Undo something"],
          ],
          [
            ["History", "Hey"],
            ["", "To read the next message, pay 10 francs"],
            ["History", "It was only “how are you?”"],
          ],
          [
            ["", "This is a noticeboard in a library"],
            ["History", "Please don't take the pins"],
          ],
        ],
      },
    ],
  },
];
