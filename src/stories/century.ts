import type { Moment } from "../history.ts";

// The first outcome of every moment is what really happened. The rest are
// guesses: plausible ones, but guesses.
export const century: readonly Moment[] = [
  {
    kind: "decision", id: "sarajevo", year: 1914, who: "Franz Ferdinand's driver",
    question: "The route has changed, but nobody told the driver. Where does he go?",
    real: {
      label: "Take the old turning",
      title: "The car stops in front of an assassin",
      text: "Told he has gone the wrong way, the driver brakes beside Gavrilo Princip, who shoots the Archduke and his wife Sophie.",
      makes: ["assassination"],
    },
    other: {
      label: "Stay by the river",
      title: "The Archduke reaches the hospital",
      text: "He visits an officer hurt by a bomb that morning, then leaves Sarajevo alive.",
    },
  },
  {
    kind: "event", id: "war1", year: 1914,
    outcomes: [
      { if: ["assassination"], title: "The First World War begins", text: "Austria-Hungary blames Serbia. Within weeks, alliances pull in most of Europe.", makes: ["war1"] },
      { title: "The summer stays quiet", text: "The rivalries and the arms race are still there, but nothing sets them off." },
    ],
  },
  {
    kind: "decision", id: "lenin", year: 1917, who: "The German government", needs: ["war1"],
    question: "Lenin is stuck in Switzerland. Should Germany help him get home to Russia?",
    real: {
      label: "Give him a train",
      title: "Lenin crosses Germany by train",
      text: "Germany hopes he will take Russia out of the war.",
      makes: ["lenin"],
    },
    other: {
      label: "Leave him there",
      title: "Lenin stays in Zurich",
      text: "He follows the revolution in the newspapers.",
    },
  },
  {
    kind: "decision", id: "zimmermann", year: 1917, who: "Arthur Zimmermann", needs: ["war1"],
    question: "American newspapers have printed his secret telegram, which offers Mexico an alliance against America. Many readers think that Britain made it up. What does he tell the press?",
    real: {
      label: "It is real",
      title: "Zimmermann says that he cannot deny it",
      text: "Nobody has to argue about the telegram any more.",
      makes: ["telegram"],
    },
    other: {
      label: "It is a fake",
      title: "Zimmermann calls it a British trick",
      text: "Britain cannot easily prove otherwise. It found the telegram by reading other countries' cables.",
    },
  },
  {
    kind: "event", id: "america", year: 1917,
    outcomes: [
      { if: ["war1", "telegram"], title: "America joins the war", text: "Congress votes for it in April. German submarines were already sinking American ships." },
      { if: ["war1"], title: "America is still arguing about it", text: "Submarines are sinking American ships, so it will probably join. It has not yet." },
    ],
  },
  {
    kind: "event", id: "october", year: 1917,
    outcomes: [
      { if: ["lenin"], title: "The Bolsheviks take power", text: "Lenin talks his party into an uprising. The Soviet Union follows in 1922.", makes: ["soviets"] },
      { if: ["war1"], title: "Russia's new government limps on", text: "The Tsar is gone, but with nobody pushing for an uprising, the Bolsheviks hesitate and miss their moment." },
      { title: "The Tsar keeps his throne", text: "Without a war to break it, the old order bends and carries on." },
    ],
  },
  {
    kind: "decision", id: "versailles", year: 1919, who: "The Allied leaders", needs: ["war1"],
    question: "Germany has lost. What should the peace treaty demand?",
    real: {
      label: "Make Germany pay",
      title: "The Treaty of Versailles punishes Germany",
      text: "Germany loses land and most of its army, and is billed for the damage.",
      makes: ["harsh"],
    },
    other: {
      label: "Go easy",
      title: "A milder peace is signed",
      text: "The treaty redraws borders but asks for no payments and lays no blame.",
    },
  },
  {
    kind: "decision", id: "fleming", year: 1928, who: "Alexander Fleming",
    question: "Back from holiday, he finds a dish of bacteria spoiled by mould. What does he do with it?",
    real: {
      label: "Look closer",
      title: "Fleming discovers penicillin",
      text: "The bacteria around the mould are dead. He wants to know why.",
      makes: ["penicillin"],
    },
    other: {
      label: "Wash it up",
      title: "The dish goes in the sink",
      text: "Mould gets into dishes all the time.",
    },
  },
  {
    kind: "event", id: "hitler", year: 1933,
    outcomes: [
      { if: ["harsh"], title: "Hitler becomes chancellor", text: "He feeds on mass unemployment and on anger over Versailles.", makes: ["hitler"] },
      { if: ["war1"], title: "German democracy survives", text: "The slump still hurts, but the extremists have one grievance fewer to use." },
      { title: "The Kaiser still reigns", text: "Germany never lost a war, so nobody is promising revenge for one." },
    ],
  },
  {
    kind: "decision", id: "einstein", year: 1939, who: "Albert Einstein", needs: ["hitler"],
    question: "Physicists fear Germany could build an atomic bomb. Will he put his name to a warning?",
    real: {
      label: "Sign the letter",
      title: "Einstein writes to Roosevelt",
      text: "Leo Szilard drafts the letter and Einstein signs it. It starts American work on uranium.",
      makes: ["letter"],
    },
    other: {
      label: "Stay out of it",
      title: "The warning goes out unsigned",
      text: "Without a famous name on it, Szilard's letter sits in a pile.",
    },
  },
  {
    kind: "event", id: "war2", year: 1939,
    outcomes: [
      { if: ["hitler"], title: "The Second World War begins", text: "Germany invades Poland. Tens of millions of people will die.", makes: ["war2"] },
      { title: "Poland is not invaded", text: "There are border disputes, but no second world war." },
    ],
  },
  {
    kind: "decision", id: "halifax", year: 1940, who: "Lord Halifax", needs: ["war2"],
    question: "Britain needs a new prime minister, and many people want him. The thought gives him a stomach ache. Does he take the job?",
    real: {
      label: "No",
      title: "Winston Churchill becomes prime minister",
      text: "Halifax thinks that he will have more influence as his deputy.",
    },
    other: {
      label: "Yes",
      title: "Lord Halifax becomes prime minister",
      text: "He puts Churchill in charge of the war, and hopes that it will be a short one.",
      makes: ["halifax"],
    },
  },
  {
    kind: "event", id: "alone", year: 1940,
    outcomes: [
      { if: ["war2"], unless: ["halifax"], title: "Britain fights on", text: "Halifax wants to ask Italy to help find peace terms. Churchill wins the argument, in three days of secret meetings." },
      { if: ["war2"], title: "Britain makes peace", text: "Italy passes the terms on. Hitler keeps Europe, and Britain keeps its empire.", makes: ["terms"] },
    ],
  },
  {
    kind: "decision", id: "eisenhower", year: 1944, who: "Dwight D. Eisenhower", needs: ["war2"], unless: ["terms"],
    question: "The invasion of France is set for 5 June. His weather forecaster says that a storm is coming. What does he do?",
    real: {
      label: "Wait a day",
      title: "D-Day moves to 6 June",
      text: "The forecaster has spotted a gap in the storm. The Germans expect two weeks of bad weather, and some of their commanders are away.",
      makes: ["gap"],
    },
    other: {
      label: "Go anyway",
      title: "The landing craft sail into the storm",
      text: "Every plan needed calm water and a clear sky.",
    },
  },
  {
    kind: "event", id: "normandy", year: 1944,
    outcomes: [
      { if: ["gap"], title: "The Allies land in Normandy", text: "It is the largest invasion by sea in history." },
      { if: ["war2"], unless: ["terms"], title: "The landing fails", text: "It takes months to gather the ships again. The Red Army gets further west while it waits." },
    ],
  },
  {
    kind: "event", id: "medicine", year: 1944,
    outcomes: [
      { if: ["penicillin", "war2"], unless: ["terms"], title: "Penicillin reaches the front", text: "Wartime factories make enough to treat the wounded of D-Day." },
      { if: ["penicillin", "war2"], title: "Penicillin reaches the Pacific", text: "America is still at war with Japan, and makes enough for its own troops." },
      { if: ["penicillin"], title: "Penicillin is still rare", text: "With no war to pay for factories, it remains a laboratory curiosity for years longer." },
      { title: "A scratch can still kill", text: "Until someone else notices the right mould, infections go on killing people antibiotics would have saved." },
    ],
  },
  {
    kind: "event", id: "bomb", year: 1945,
    outcomes: [
      { if: ["war2", "letter"], title: "Atomic bombs destroy Hiroshima and Nagasaki", text: "The war ends, and the nuclear age begins." },
      { if: ["war2"], title: "The war ends without the bomb", text: "America's project began too late. Atomic weapons arrive a few years after the peace." },
      { title: "Nobody has built a bomb", text: "Splitting the atom is a matter for physicists and power stations." },
    ],
  },
  {
    kind: "event", id: "coldwar", year: 1947,
    outcomes: [
      { if: ["war2", "soviets"], unless: ["terms"], title: "The Cold War sets in", text: "The United States and the Soviet Union divide Europe and point missiles at each other.", makes: ["coldwar"] },
      { if: ["war2", "soviets"], title: "The Iron Curtain runs down the English Channel", text: "The Red Army beat Germany without help from the west, and did not stop at Berlin.", makes: ["coldwar"] },
      { if: ["soviets"], title: "The Soviet Union keeps to itself", text: "Its armies never reached Berlin, so there is no Iron Curtain." },
      { title: "There is no Iron Curtain", text: "Without a Soviet Union, the great powers compete but do not split the world in two." },
    ],
  },
  {
    kind: "decision", id: "parks", year: 1955, who: "Rosa Parks",
    question: "The driver of a bus in Montgomery, Alabama, tells her to give up her seat to a white passenger. What does she do?",
    real: {
      label: "Stay seated",
      title: "Rosa Parks is arrested",
      text: "Others had refused before her. This time, local campaigners have the case that they were waiting for.",
      makes: ["parks"],
    },
    other: {
      label: "Stand up",
      title: "The bus drives on",
      text: "Claudette Colvin, who is fifteen, was arrested for refusing in March. Somebody will refuse again.",
    },
  },
  {
    kind: "event", id: "boycott", year: 1956,
    outcomes: [
      { if: ["parks"], title: "Montgomery's buses are desegregated", text: "Black passengers stayed off them for more than a year. A young minister called Martin Luther King Jr. led the boycott." },
      { title: "Montgomery's campaigners are still waiting", text: "They have been ready for a boycott since before Parks got on the bus. It will start with somebody else's arrest." },
    ],
  },
  {
    kind: "event", id: "sputnik", year: 1957,
    outcomes: [
      { if: ["coldwar"], title: "Sputnik goes into orbit", text: "The first satellite shocks America, which sets up NASA and the research agency ARPA.", makes: ["spacerace"] },
      { title: "The sky is empty", text: "With no missile race to pay for big rockets, spaceflight is a hobby." },
    ],
  },
  {
    kind: "decision", id: "volvo", year: 1959, who: "Volvo",
    question: "Its engineer Nils Bohlin has designed a seat belt with three fixing points, and Volvo has the patent. Who can use it?",
    real: {
      label: "Everyone",
      title: "Volvo lets its rivals use the belt for free",
      text: "It is in almost every car today, and is credited with saving at least a million lives.",
    },
    other: {
      label: "Only Volvo",
      title: "Volvo sells the safest car in the world",
      text: "The others go on fitting a strap across the lap, or nothing.",
    },
  },
  {
    kind: "decision", id: "kelsey", year: 1960, who: "Frances Kelsey",
    question: "She is new at America's drug regulator. A company wants her to approve a sleeping pill that is already sold in more than twenty countries. What does she say?",
    real: {
      label: "Show me the evidence",
      title: "Kelsey refuses to approve thalidomide",
      text: "The company tries again and again. She keeps asking for proper trials.",
      makes: ["kelsey"],
    },
    other: {
      label: "Approved",
      title: "Thalidomide goes on sale in America",
      text: "It is said to be safe for everyone, and it helps with morning sickness.",
    },
  },
  {
    kind: "decision", id: "kennedy", year: 1961, who: "John F. Kennedy", needs: ["spacerace"],
    question: "The Soviets have put the first man in space. How should America answer?",
    real: {
      label: "Promise the Moon",
      title: "Kennedy aims for the Moon",
      text: "He asks Congress to land a man there before the decade is out.",
      makes: ["moonshot"],
    },
    other: {
      label: "Stay in orbit",
      title: "Kennedy picks a cheaper goal",
      text: "NASA is told to catch up in Earth orbit instead.",
    },
  },
  {
    kind: "event", id: "thalidomide", year: 1962,
    outcomes: [
      { if: ["kelsey"], title: "America is mostly spared from thalidomide", text: "The drug harmed more than 10,000 babies around the world. Kennedy gives Kelsey a medal." },
      { title: "Thalidomide harms thousands of American babies", text: "It is withdrawn when doctors in Germany and Australia work out the cause." },
    ],
  },
  {
    kind: "decision", id: "arkhipov", year: 1962, who: "Vasily Arkhipov", needs: ["coldwar"],
    question: "Off Cuba, US ships are dropping charges on his submarine. The captain wants to fire a nuclear torpedo. Does Arkhipov agree?",
    real: {
      label: "Say no",
      title: "Submarine B-59 surfaces",
      text: "By most accounts Arkhipov talks the captain down.",
    },
    other: {
      label: "Say yes",
      title: "B-59 fires a nuclear torpedo",
      text: "A US fleet disappears. Washington has minutes to decide what it means.",
      makes: ["launch"],
    },
  },
  {
    kind: "event", id: "cuba", year: 1962,
    outcomes: [
      { if: ["coldwar"], unless: ["launch"], title: "The Cuban missile crisis ends", text: "Khrushchev agrees to take the missiles home." },
      { if: ["launch"], title: "Nuclear war", text: "Each side strikes before it can be struck. There is no second week.", makes: ["ashes"] },
      { title: "Nothing happens in Cuba", text: "There were never any missiles there to argue about." },
    ],
  },
  {
    kind: "event", id: "moon", year: 1969,
    outcomes: [
      { if: ["moonshot"], unless: ["ashes"], title: "People walk on the Moon", text: "Neil Armstrong and Buzz Aldrin land in July." },
      { if: ["ashes"], title: "Nobody is looking up", text: "The people who would have built the rocket are gone." },
      { if: ["spacerace"], title: "The Moon can wait", text: "Crews circle the Earth. Landing is always twenty years away." },
      { title: "The Moon is out of reach", text: "Nobody has even been to orbit." },
    ],
  },
  {
    kind: "event", id: "arpanet", year: 1969,
    outcomes: [
      { if: ["spacerace"], unless: ["ashes"], title: "Two computers talk to each other", text: "ARPA, set up because of Sputnik, links UCLA to Stanford. It grows into the internet.", makes: ["internet"] },
      { if: ["ashes"], title: "The computers are silent", text: "There is no power to run them." },
      { title: "Computers stay on their own", text: "Phone companies sell separate networks that do not connect." },
    ],
  },
  {
    kind: "decision", id: "petrov", year: 1983, who: "Stanislav Petrov", needs: ["coldwar"], unless: ["ashes"],
    question: "His screen says five American missiles are on their way to the Soviet Union. What does he report?",
    real: {
      label: "A false alarm",
      title: "Petrov trusts his gut",
      text: "Five missiles make no sense as a first strike, he reasons. He is right: it was sunlight on clouds.",
    },
    other: {
      label: "An attack",
      title: "Petrov reports an attack",
      text: "The warning goes up the chain at one of the tensest moments of the Cold War.",
      makes: ["alarm"],
    },
  },
  {
    kind: "event", id: "alert", year: 1983,
    outcomes: [
      { if: ["coldwar"], unless: ["alarm", "ashes"], title: "Nobody hears about it", text: "The false alarm stays secret for years." },
      { if: ["alarm"], title: "Nuclear war", text: "This time the leadership believes it, and answers an attack that never came.", makes: ["ashes"] },
    ],
  },
  {
    kind: "decision", id: "schabowski", year: 1989, who: "Günter Schabowski", needs: ["coldwar"], unless: ["ashes", "terms"],
    question: "He is telling the press that East Germans will be allowed to travel. He has not been told when it starts, and a reporter asks. What does he say?",
    real: {
      label: "Right away",
      title: "Schabowski says “immediately, without delay”",
      text: "It was meant to start the next day, with paperwork. Thousands of people go straight to the Wall.",
      makes: ["immediately"],
    },
    other: {
      label: "I will find out",
      title: "Schabowski promises to check",
      text: "The evening news leads with something else.",
    },
  },
  {
    kind: "event", id: "wall", year: 1989,
    outcomes: [
      { if: ["immediately"], unless: ["ashes"], title: "The Berlin Wall falls", text: "The Cold War ends, mostly in the streets." },
      { if: ["coldwar"], unless: ["ashes", "terms"], title: "The Berlin Wall opens by appointment", text: "There is a form, and a queue. The Wall comes down a little at a time." },
      { if: ["coldwar"], unless: ["ashes"], title: "The ferry to Calais starts again", text: "It is the first in more than forty years. People on both sides bring flowers." },
      { if: ["ashes"], title: "Berlin is rubble", text: "East and west look the same now." },
      { title: "Berlin was never divided", text: "There is no wall to bring down." },
    ],
  },
  {
    kind: "decision", id: "torvalds", year: 1992, who: "Linus Torvalds", needs: ["internet"], unless: ["ashes"],
    question: "He is a student in Helsinki, and has written the core of an operating system. Anyone may copy it, but nobody may sell it. Should he change that?",
    real: {
      label: "Let people sell it",
      title: "Linux gets a new licence",
      text: "Anyone can use it, change it and sell it, as long as they share their changes in the same way.",
      makes: ["linux"],
    },
    other: {
      label: "Keep the rule",
      title: "Linux stays a hobby",
      text: "Companies look at it, read the licence, and buy something else.",
    },
  },
  {
    kind: "decision", id: "web", year: 1993, who: "CERN", needs: ["internet"], unless: ["ashes"],
    question: "Tim Berners-Lee's World Wide Web is catching on. Should CERN charge for it?",
    real: {
      label: "Give it away",
      title: "The web is free for everyone",
      text: "CERN puts the software in the public domain.",
      makes: ["web"],
    },
    other: {
      label: "Charge for it",
      title: "The web needs a licence",
      text: "Most people stick with the paid services they already have.",
    },
  },
  {
    kind: "decision", id: "apple", year: 1996, who: "Apple", needs: ["internet"], unless: ["ashes"],
    question: "It is losing money and needs a new operating system. Whose company should it buy?",
    real: {
      label: "Steve Jobs's",
      title: "Apple buys NeXT, and Jobs comes with it",
      text: "Eleven years after he was pushed out, he is back. Within a year he is running the company.",
      makes: ["jobs"],
    },
    other: {
      label: "A rival's",
      title: "Apple buys Be instead",
      text: "The software is good. Jobs stays at Pixar and makes films.",
    },
  },
  {
    kind: "decision", id: "excite", year: 1999, who: "Excite", needs: ["web"], unless: ["ashes"],
    question: "Two students will sell their search engine, Google, for under a million dollars. Does the web portal want it?",
    real: {
      label: "Turn it down",
      title: "Excite says no to Google",
      text: "Larry Page and Sergey Brin keep the company and carry on.",
      makes: ["google"],
    },
    other: {
      label: "Buy it",
      title: "Excite buys Google",
      text: "The search box moves to a corner of the Excite home page, under the horoscopes.",
    },
  },
  {
    kind: "decision", id: "blockbuster", year: 2000, who: "Blockbuster", needs: ["web"], unless: ["ashes"],
    question: "A struggling DVD-by-post company called Netflix offers itself for $50 million. Should the video rental giant buy it?",
    real: {
      label: "Turn it down",
      title: "Blockbuster says no to Netflix",
      text: "Netflix's founders fly home without a deal.",
      makes: ["netflix"],
    },
    other: {
      label: "Buy it",
      title: "Blockbuster buys Netflix",
      text: "It becomes the postal department of a chain of shops.",
    },
  },
  {
    kind: "event", id: "search", year: 2004,
    outcomes: [
      { if: ["google"], unless: ["ashes"], title: "Google goes public", text: "Its name is already a verb." },
      { if: ["web"], unless: ["ashes"], title: "Finding things online is a chore", text: "Portals sell the top results to whoever pays most." },
    ],
  },
  {
    kind: "decision", id: "zuckerberg", year: 2006, who: "Mark Zuckerberg", needs: ["web"], unless: ["ashes"],
    question: "Yahoo has offered a billion dollars for Facebook. He is 22, and some of his board want him to take it. What does he say?",
    real: {
      label: "No",
      title: "Zuckerberg turns Yahoo down",
      text: "He is said to have told them that he would only build another one.",
      makes: ["facebook"],
    },
    other: {
      label: "Yes",
      title: "Yahoo buys Facebook",
      text: "Everyone who works there can buy a house.",
    },
  },
  {
    kind: "event", id: "iphone", year: 2007,
    outcomes: [
      { if: ["jobs"], unless: ["ashes"], title: "Apple releases the iPhone", text: "Within a few years most people carry the internet in a pocket." },
      { unless: ["ashes"], title: "Phones keep their buttons", text: "They are for calls, texts and a game about a snake." },
    ],
  },
  {
    kind: "event", id: "streaming", year: 2007,
    outcomes: [
      { if: ["netflix"], unless: ["ashes"], title: "Netflix starts streaming", text: "Three years later, Blockbuster files for bankruptcy." },
      { unless: ["ashes"], title: "Friday night means the video shop", text: "The film you wanted is out until Tuesday." },
    ],
  },
  {
    kind: "decision", id: "lehman", year: 2008, who: "The US government", needs: ["war2"], unless: ["ashes"],
    question: "Lehman Brothers is about to run out of money, and no buyer can be found. Should the state step in?",
    real: {
      label: "Let it fail",
      title: "Lehman Brothers goes bankrupt",
      text: "It is the largest bankruptcy in American history.",
      makes: ["lehman"],
    },
    other: {
      label: "Rescue it",
      title: "Lehman Brothers is bailed out",
      text: "The public is furious, and other banks start asking for the same.",
    },
  },
  {
    kind: "event", id: "crash", year: 2008,
    outcomes: [
      { if: ["lehman"], unless: ["ashes"], title: "The financial crisis goes global", text: "Banks stop lending to each other, and governments spend fortunes to keep them open." },
      { if: ["war2"], unless: ["ashes"], title: "The crisis comes slowly", text: "The bad loans are still there. There is a recession, but no single week of panic." },
    ],
  },
  {
    kind: "decision", id: "sully", year: 2009, who: "Chesley Sullenberger", unless: ["ashes"],
    question: "Geese have stopped both engines of his plane, just after it took off from New York. There are 155 people on board. Where does he land?",
    real: {
      label: "On the river",
      title: "The plane lands on the Hudson",
      text: "All 155 people survive. Boats reach them within minutes.",
    },
    other: {
      label: "Back at the airport",
      title: "The plane turns back, and does not reach the runway",
      text: "Investigators later tried this in a simulator. With the time that a real crew needs to decide, it crashed.",
    },
  },
  {
    kind: "event", id: "facebook", year: 2012,
    outcomes: [
      { if: ["facebook"], unless: ["ashes"], title: "Facebook has a billion users", text: "One of them is probably your aunt." },
      { if: ["web"], unless: ["ashes"], title: "Yahoo closes Facebook", text: "It had been a button on Yahoo's home page for years. Few people pressed it." },
    ],
  },
  {
    kind: "decision", id: "cameron", year: 2013, who: "David Cameron", needs: ["war2"], unless: ["ashes", "terms"],
    question: "His party is split over the European Union. Should he promise the country a vote on leaving?",
    real: {
      label: "Promise a vote",
      title: "Cameron promises a referendum",
      text: "He plans to win it and settle the argument.",
      makes: ["referendum"],
    },
    other: {
      label: "Refuse",
      title: "Cameron rules out a referendum",
      text: "The argument inside his party goes on.",
    },
  },
  {
    kind: "event", id: "brexit", year: 2016,
    outcomes: [
      { if: ["referendum"], unless: ["ashes"], title: "Britain votes to leave the EU", text: "The result is 52% to 48%. Britain leaves in 2020." },
      { if: ["war2"], unless: ["ashes", "terms"], title: "Britain is still in the EU", text: "It is still complaining about it, too." },
      { if: ["terms"], unless: ["ashes"], title: "There is no EU to leave", text: "Britain spent forty years on its own side of the Channel. It is thinking of starting a club." },
    ],
  },
  {
    kind: "decision", id: "transformer", year: 2017, who: "Google", needs: ["google"], unless: ["ashes"],
    question: "Its researchers have found a much better way for computers to handle language. Should they tell everyone?",
    real: {
      label: "Publish it",
      title: "Google publishes the transformer",
      text: "The paper is called “Attention Is All You Need”. Anyone can build on it, and rivals do.",
      makes: ["transformer"],
    },
    other: {
      label: "Keep it secret",
      title: "The transformer stays inside Google",
      text: "It makes search and translation better. Nobody outside knows why.",
    },
  },
  {
    kind: "event", id: "linux", year: 2017,
    outcomes: [
      { if: ["linux"], unless: ["ashes"], title: "The 500 fastest computers all run Linux", text: "It is free, so every one of them could change it to fit." },
      { if: ["internet"], unless: ["ashes"], title: "Every fast computer runs something different", text: "Each system comes with its own licence, and its own salesman." },
    ],
  },
  {
    kind: "decision", id: "genome", year: 2020, who: "Zhang Yongzhen", needs: ["internet"], unless: ["ashes"],
    question: "His lab in Shanghai has decoded a new virus from Wuhan, but he has no permission to share it. Does he?",
    real: {
      label: "Share it now",
      title: "The virus's genome goes online",
      text: "A colleague in Australia posts it on 11 January. Vaccine design starts within days.",
      makes: ["genome"],
    },
    other: {
      label: "Wait for approval",
      title: "The genome stays in Shanghai",
      text: "Other labs have to get hold of the virus and decode it themselves.",
    },
  },
  {
    kind: "event", id: "vaccine", year: 2020,
    outcomes: [
      { if: ["genome"], unless: ["ashes"], title: "Covid vaccines arrive within the year", text: "The first people outside trials are vaccinated in December." },
      { if: ["internet"], unless: ["ashes"], title: "The Covid vaccine is late", text: "Tests and vaccines both start behind, and the virus uses the time." },
      { unless: ["ashes"], title: "A new virus spreads in the dark", text: "Laboratories swap samples and results by post." },
    ],
  },
  {
    kind: "event", id: "chatgpt", year: 2022,
    outcomes: [
      { if: ["transformer"], unless: ["ashes"], title: "ChatGPT is released", text: "It is built on Google's published idea, by somebody else.", makes: ["chatgpt"] },
      { if: ["google"], unless: ["ashes"], title: "Only Google has a computer that can chat", text: "It is cautious about letting anyone try it." },
      { if: ["internet"], unless: ["ashes"], title: "Chatbots still cannot chat", text: "“Sorry, I did not understand that. Please choose from the menu.”" },
    ],
  },
  {
    kind: "decision", id: "altman", year: 2023, who: "OpenAI's board", needs: ["chatgpt"], unless: ["ashes"],
    question: "It has just sacked the chief executive, Sam Altman. Nearly all of the staff say that they will leave unless he comes back. What does it do?",
    real: {
      label: "Bring him back",
      title: "Sam Altman is back after five days",
      text: "Most of the board leaves instead.",
    },
    other: {
      label: "Stand firm",
      title: "The staff move to Microsoft",
      text: "It had offered jobs to all of them. The board still has a company, and a very quiet office.",
    },
  },
  {
    kind: "event", id: "today", year: 2026, when: "Today",
    outcomes: [
      { if: ["web"], unless: ["ashes"], title: "You are reading this page", text: "A stranger made it, and it cost you nothing to open." },
      { if: ["ashes"], title: "Nobody is reading this", text: "Undo something." },
      { if: ["internet"], title: "You are reading this for a fee", text: "It is listed in your provider's catalogue, under History." },
      { title: "This page is a booklet", text: "You found it in a library. The buttons do not work." },
    ],
  },
];
