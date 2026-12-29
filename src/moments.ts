import type { Moment } from "./history.ts";

// The first outcome of every moment is what really happened. The rest are
// guesses: plausible ones, but guesses.
export const moments: readonly Moment[] = [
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
    kind: "event", id: "medicine", year: 1944,
    outcomes: [
      { if: ["penicillin", "war2"], title: "Penicillin reaches the front", text: "Wartime factories make enough to treat the wounded of D-Day." },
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
      { if: ["war2", "soviets"], title: "The Cold War sets in", text: "The United States and the Soviet Union divide Europe and point missiles at each other.", makes: ["coldwar"] },
      { if: ["soviets"], title: "The Soviet Union keeps to itself", text: "Its armies never reached Berlin, so there is no Iron Curtain." },
      { title: "There is no Iron Curtain", text: "Without a Soviet Union, the great powers compete but do not split the world in two." },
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
    kind: "event", id: "wall", year: 1989,
    outcomes: [
      { if: ["coldwar"], unless: ["ashes"], title: "The Berlin Wall falls", text: "The Cold War ends, mostly in the streets." },
      { if: ["ashes"], title: "Berlin is rubble", text: "East and west look the same now." },
      { title: "Berlin was never divided", text: "There is no wall to bring down." },
    ],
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
    kind: "event", id: "today", year: 2026,
    outcomes: [
      { if: ["web"], unless: ["ashes"], title: "You are reading this page", text: "A stranger made it, and it cost you nothing to open." },
      { if: ["ashes"], title: "Nobody is reading this", text: "Undo something." },
      { if: ["internet"], title: "You are reading this for a fee", text: "It is listed in your provider's catalogue, under History." },
      { title: "This page is a booklet", text: "You found it in a library. The buttons do not work." },
    ],
  },
];
