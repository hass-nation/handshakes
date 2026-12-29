import type { Moment } from "../history.ts";

// The first outcome of every moment is the original. The rest are guesses. A
// choice that borrows the premise of a piece of fan fiction credits it. The words
// are ours. The years count
// from the start of the film, and are never shown.
export const shrek: readonly Moment[] = [
  {
    kind: "decision", id: "donkey", year: 1, when: "In the forest", who: "Shrek",
    question: "A donkey who can talk has followed him home, and will not stop. What does Shrek do?",
    real: {
      label: "Let him stay outside",
      title: "Donkey sleeps by the front door",
      text: "He says that they can stay up late and swap manly stories. Shrek shuts the window.",
      makes: ["donkey"],
    },
    other: {
      label: "Chase him away",
      title: "Donkey goes to talk to somebody else",
      text: "It is wonderfully quiet. It lasts for one night.",
    },
    more: [{
      label: "Try to sell him",
      title: "Nobody will buy Donkey",
      text: "He does his own advert, and it has four verses. Shrek is given ten coins to take him away again.",
      makes: ["donkey"],
    }],
  },
  {
    kind: "decision", id: "swamp", year: 1, when: "The swamp", who: "Shrek", needs: ["donkey"],
    question: "Every fairy-tale creature in the country has been sent to live in his swamp. There are three blind mice in his dinner. What does he do?",
    real: {
      label: "Go and complain",
      title: "Shrek sets off to see Lord Farquaad",
      text: "The creatures think that he is their champion. He tells them that he is not.",
      makes: ["quest"],
    },
    other: {
      label: "Charge them rent",
      title: "Shrek puts up a sign with prices on it",
      text: "The three little pigs pay in bricks.",
      makes: ["landlord"],
    },
    more: [{
      label: "Move out",
      title: "Shrek lets them keep the swamp",
      text: "He takes his chair and a jar of eyeballs. Donkey carries the jar, and has questions about it.",
      makes: ["moved"],
    }],
  },
  {
    kind: "decision", id: "spa", year: 1, when: "The swamp, a month later", who: "Shrek", needs: ["landlord"],
    question: "The wolf says that the mud has done wonders for his skin. The mirror wants to know if there is a towel. What does Shrek say?",
    real: {
      label: "There is no towel",
      title: "Shrek throws the mirror out",
      text: "It says that he is still the fairest landlord of them all.",
    },
    other: {
      label: "Towels are extra",
      title: "Shrek opens a spa",
      text: "The mud is free. Getting out of it is not.",
      makes: ["spa"],
    },
    more: [{
      label: "Ask the wolf",
      title: "The wolf gets a job at the front desk",
      text: "He is wearing the nightgown. Shrek has not had to speak to anyone since Tuesday.",
      makes: ["hotel"],
    }],
  },
  {
    kind: "decision", id: "dragon", year: 1, when: "The castle", who: "Donkey", needs: ["quest"],
    question: "He has been cornered by a dragon, and has just noticed her eyelashes. What does he do?",
    real: {
      label: "Say something nice",
      title: "The dragon falls in love",
      text: "He only said that she had lovely teeth. It has got out of hand.",
      makes: ["dragon"],
    },
    other: {
      label: "Run",
      title: "Donkey gets out with half a tail",
      text: "He says that he was never in any danger.",
      makes: ["singed"],
    },
    more: [{
      label: "Tell her a joke",
      title: "The dragon laughs",
      text: "It burns down the curtains. She would like to hear another one.",
      makes: ["dragon"],
    }],
  },
  {
    kind: "decision", id: "windmill", year: 1, when: "The windmill", who: "Donkey", needs: ["quest"],
    question: "Princess Fiona turns into an ogre every night, and he has just found out. She makes him promise not to tell. Shrek is right outside. What does Donkey do?",
    real: {
      label: "Keep the secret",
      title: "Donkey says nothing",
      text: "It is the hardest thing that he has ever done. He walks about with his mouth full of grass.",
    },
    other: {
      label: "Tell him",
      title: "Donkey tells Shrek everything",
      text: "It takes him about four seconds.",
      makes: ["told"],
    },
    more: [{
      label: "Give him a hint",
      title: "Donkey says that he is not saying anything",
      text: "He says it eleven times. Shrek asks if he has eaten something.",
    }],
  },
  {
    kind: "decision", id: "door", year: 1, when: "The windmill", who: "Shrek", needs: ["quest"], unless: ["told"],
    question: "He has picked a flower for Fiona. Through the door, he hears her say that nobody could love an ugly beast. What does he do?",
    real: {
      label: "Walk away",
      title: "Shrek fetches Lord Farquaad",
      text: "She was talking about herself. He never asked.",
      makes: ["hurt"],
    },
    other: {
      label: "Knock",
      title: "Fiona opens the door before she remembers",
      text: "They look at each other for a while. He gives her the flower.",
      makes: ["knock"],
    },
    more: [{
      label: "Shout back",
      title: "Shrek and Fiona have a row through a door",
      text: "It takes them ten minutes to find out that they are on the same side.",
      makes: ["knock"],
    }],
  },
  {
    kind: "decision", id: "wedding", year: 1, when: "The wedding", who: "Shrek", needs: ["hurt"],
    question: "Fiona is about to marry Lord Farquaad. Shrek is at the church, and he has not planned what to say. What does he do?",
    credit: { title: "Better Late than Never", author: "Spaztic Arwen", url: "https://www.fanfiction.net/s/2119166/1/Better-Late-than-Never" },
    real: {
      label: "Shout “I object!”",
      title: "Shrek stops the wedding",
      text: "He says that he loves her. The crowd is told to laugh, and does.",
      makes: ["object"],
    },
    other: {
      label: "Look for a side door",
      title: "The guards catch him",
      text: "By the time that anyone listens to him, there is cake.",
      makes: ["late"],
    },
    more: [{
      label: "Send Donkey in",
      title: "Donkey objects for forty minutes",
      text: "There are songs. In the end, Shrek has to come in and say the important part himself.",
      makes: ["object"],
    }],
  },
  {
    kind: "event", id: "farquaad", year: 1, when: "The wedding",
    outcomes: [
      { if: ["object", "dragon"], title: "The dragon eats Lord Farquaad", text: "She comes in through the window. It was a nice window." },
      { if: ["object"], title: "Lord Farquaad calls the guards", text: "He is standing on a box. The box is on another box." },
      { if: ["late"], title: "Lord Farquaad is king", text: "He has ordered a taller crown." },
      { title: "Lord Farquaad waits at the church", text: "He has been there since nine. Nobody wants to be the one to tell him." },
    ],
  },
  {
    kind: "decision", id: "sunset", year: 1, when: "The wedding feast", who: "Queen Fiona", needs: ["late"],
    question: "The sun is going down. In a minute, everyone in the room will see what she really is. What does she do?",
    real: {
      label: "Go to bed early",
      title: "Fiona says that she has a headache",
      text: "She will have one every night for the rest of her life.",
    },
    other: {
      label: "Stay for the pudding",
      title: "Fiona turns into an ogre at the table",
      text: "Lord Farquaad faints. She is still the queen, so she finishes his pudding.",
      makes: ["queen"],
    },
    more: [{
      label: "Say that green is in fashion",
      title: "Fiona turns into an ogre, and says that it is the new look",
      text: "By the end of the week, the whole court has painted itself green.",
      makes: ["fashion"],
    }],
  },
  {
    kind: "event", id: "ending", year: 2, when: "The end",
    outcomes: [
      { if: ["object", "dragon"], title: "Shrek and Fiona live happily ever after", text: "They leave in an onion. Donkey sings, and there is nothing that anyone can do about it." },
      { if: ["object"], title: "Shrek and Fiona share a cell", text: "They kissed as the door shut. It is damp, and there are rats, and they have never been so happy." },
      { if: ["queen"], title: "Queen Fiona throws out the king", text: "He fits through the cat door. She sends a carriage to the swamp, with a note." },
      { if: ["fashion"], title: "Everyone in Duloc is green", text: "Shrek came to town for some onions. A stranger stopped him, and asked who does his ears." },
      { if: ["late"], title: "Shrek has his swamp to himself", text: "It is just what he asked for. He has laid the table for two." },
      { if: ["told", "dragon"], title: "Shrek says that he guessed days ago", text: "She had burped louder than he did. They fly home by dragon." },
      { if: ["told"], title: "Shrek says that he guessed days ago, and they walk home", text: "She had burped louder than he did. Donkey tells everyone that he meets on the way." },
      { if: ["knock"], title: "Shrek and Fiona never get to Duloc", text: "They stopped for breakfast at the windmill. That was a year ago." },
      { if: ["spa"], title: "The swamp has a waiting list", text: "It has five stars. Shrek screams at the guests, and they pay more for that." },
      { if: ["hotel"], title: "The swamp is run by a wolf in a nightgown", text: "The three little pigs have written a complaint. Shrek is in the bath, and will not be reading it." },
      { if: ["landlord"], title: "Shrek has forty-one tenants", text: "One of them lives in a shoe, and wants a bigger shoe. He has never been so tired." },
      { if: ["moved"], title: "Shrek has a nice little house in Duloc", text: "It has a lawn. He is doing what he can about that, and the neighbours have sent a letter." },
      { title: "Shrek is lost", text: "He has gone to complain to Lord Farquaad. Only one person knew the way, and Shrek had chased him off." },
    ],
  },
];
