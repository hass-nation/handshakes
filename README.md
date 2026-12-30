# handshakes

**How many lifetimes separate you from Cleopatra?**

If you were born in 2000, the answer is 31. Shakespeare is only 6.

### [Try it with your birth year](https://hass-nation.github.io/handshakes/)

[![A timeline of lives, with a chain of 31 overlapping ones running from Cleopatra down to the present](docs/cleopatra.jpg)](https://hass-nation.github.io/handshakes/)

Handshakes is a zoomable timeline of 14,061 people. Pick anyone and it finds the shortest chain of overlapping lifetimes between the two of you, where each person was old enough to have met the one before. Zoom in and more people appear. If you doubt someone in the chain, skip them and it finds another route.

## Change history

[![A map of Shrek with a timeline three branches deep, above the choices that opened it](docs/change-history.jpg)](https://hass-nation.github.io/handshakes/history.html?story=shrek#donkey.donkey-then-1.donkey-then-1-then-1.dragon.windmill~2.windmill-then-2)

[The second section](https://hass-nation.github.io/handshakes/history.html) has 40 real decisions, from a wrong turning in Sarajevo to the scientist who shared the Covid genome, with three choices for each. Change one and your timeline splits from the real one. Later events rewrite themselves, some decisions never come up, and each change names the choice that caused it. It is divided into four eras, and a small map stays at the top of the page, splitting and adding a line for every timeline you open.

Every changed answer also opens a timeline of its own, with a choice that exists nowhere else. Leave Lenin in Zurich, and you decide what he does there. Some of those choices lead back to the history that you left, and some never do. There are 1,774 of them, in [`src/branches`](src/branches). In the shows and films, such as [Shrek](https://hass-nation.github.io/handshakes/history.html?story=shrek#donkey.donkey-then-1.donkey-then-1-then-1), they go three deep: an answer inside a new timeline opens another one.

[`src/history.ts`](src/history.ts) knows no history. Each moment in [`src/stories/century.ts`](src/stories/century.ts) lists the facts it needs and the facts it creates, and the engine plays them forward. To find what caused a change, it looks for the smallest set of your decisions that would produce the same outcome alone.

### Butterfly map

[![A web of moments from 1914 to today, most of it lit up by one different turning in Sarajevo](docs/butterfly-map.jpg)](https://hass-nation.github.io/handshakes/butterfly.html#sarajevo)

[The butterfly map](https://hass-nation.github.io/handshakes/butterfly.html) is a page of its own that shows the same history as a web, with 1914 in the middle and today at the edge. Change a decision and light runs along every thread that carries the change. If Franz Ferdinand's driver stays by the river, 52 other moments change.

Nobody drew the threads. [`src/web.ts`](src/web.ts) finds them by matching the facts one moment creates with the facts a later one looks for. It then places each dot at the angle that keeps its threads short without crowding the others. The tests check that no moment ever changes without a lit thread reaching it, unless you changed it yourself.

### Fix the timeline

[![A broken world with a fuel gauge, a list of records to look up and a list of people to visit](docs/fix-the-timeline.jpg)](https://hass-nation.github.io/handshakes/fix.html#2-3)

[Fix the timeline](https://hass-nation.github.io/handshakes/fix.html) plays it backwards. You wake up in a world that is already wrong, because one, two or three people decided differently. Look up events, work out who it was, and travel back before your fuel runs out. There are 3,834 cases, and each has its own link.

[`src/mystery.ts`](src/mystery.ts) works out every world that up to three wrong decisions can lead to, and only uses those that a single explanation fits. A solver plays each case first: it looks up whatever splits the remaining explanations best, and travels only when sure or when the records can tell it nothing more. You get the fuel it needed, plus 6. The tests solve all 3,834, and play 1,500 random games to check that the people to blame are never ruled out.

### History's group chat

[![A group chat between the Tsar, the Kaiser and King George V in the summer of 1914](docs/group-chat.jpg)](https://hass-nation.github.io/handshakes/chat.html?chat=cousins)

[History's group chat](https://hass-nation.github.io/handshakes/chat.html) tells the same history as 44 group chats between the people who were there. Change a decision inside a chat, and every chat that depended on it is rewritten. If Franz Ferdinand's driver stays by the river, 30 of them change.

The messages in [`src/chats.ts`](src/chats.ts) are attached to the outcomes in the history, so the engine decides which ones you see. The tests check that every outcome has its own messages, that no chat goes quiet in any history that could affect it, and that after a nuclear war nobody writes at all, except History. The messages are made up. The events and decisions are real.

### The Mentalist casebook

[![A murder case with a list of leads, a list of suspects and a teacup that empties as you play](docs/casebook.jpg)](https://hass-nation.github.io/handshakes/cases.html#1x13)

[The casebook](https://hass-nation.github.io/handshakes/cases.html) turns every episode of The Mentalist into a case to solve. Follow the leads, rule people out and name the killer. Every lead costs a sip of tea, and you can be wrong once. All seven seasons are in, 151 cases in total, and each case has its own link.

Each lead in [`src/cases`](src/cases) lists who it clears and who it counts against. The tests use that to check that every case is fair: following every lead leaves the culprit and nobody else, and no single lead gives it away by elimination. The plots were checked against the [Mentalist fan wiki](https://thementalist.fandom.com/). The wording is new, and some details are simplified.

### Shows and films

It works for fiction too, and spoils all of it:

| Story | Choices | Hidden choices | Endings |
| --- | --- | --- | --- |
| [The Mentalist](https://hass-nation.github.io/handshakes/history.html?story=mentalist) | 14 | 276 | 26 |
| [Friends](https://hass-nation.github.io/handshakes/history.html?story=friends) | 14 | 180 | 20 |
| [Breaking Bad](https://hass-nation.github.io/handshakes/history.html?story=breaking-bad) | 9 | 142 | 17 |
| [Game of Thrones](https://hass-nation.github.io/handshakes/history.html?story=thrones) | 10 | 149 | 17 |
| [Titanic](https://hass-nation.github.io/handshakes/history.html?story=titanic) | 8 | 121 | 13 |
| [Star Wars](https://hass-nation.github.io/handshakes/history.html?story=star-wars) | 10 | 149 | 16 |
| [Harry Potter](https://hass-nation.github.io/handshakes/history.html?story=harry-potter) | 9 | 134 | 15 |
| [The Office](https://hass-nation.github.io/handshakes/history.html?story=the-office) | 8 | 128 | 16 |
| [Avengers](https://hass-nation.github.io/handshakes/history.html?story=avengers) | 8 | 128 | 16 |
| [Shrek](https://hass-nation.github.io/handshakes/history.html?story=shrek) | 6 | 100 | 13 |
| [The Lion King](https://hass-nation.github.io/handshakes/history.html?story=lion-king) | 6 | 101 | 14 |
| [Jurassic Park](https://hass-nation.github.io/handshakes/history.html?story=jurassic-park) | 7 | 121 | 12 |

Every choice has three answers. Hidden choices only come up once something else has changed, and every changed answer opens at least one. Some choices borrow the premise of a piece of fan fiction, and credit and link it.

To add another story, write its moments in `src/stories/` and list it in [`src/stories.ts`](src/stories.ts). The tests pick it up by themselves.

In the real history, the decisions are real, but the consequences are guesses, and heavily simplified ones. Sources for the newest eleven: [the Zimmermann telegram](https://en.wikipedia.org/wiki/Zimmermann_telegram), [Lord Halifax](https://en.wikipedia.org/wiki/Edward_Wood,_1st_Earl_of_Halifax), [the 1940 war cabinet](https://en.wikipedia.org/wiki/May_1940_British_war_cabinet_crisis), [James Stagg](https://en.wikipedia.org/wiki/James_Stagg), [the Montgomery bus boycott](https://en.wikipedia.org/wiki/Montgomery_bus_boycott), [Nils Bohlin](https://en.wikipedia.org/wiki/Nils_Bohlin), [Frances Kelsey](https://en.wikipedia.org/wiki/Frances_Oldham_Kelsey), [Günter Schabowski](https://en.wikipedia.org/wiki/G%C3%BCnter_Schabowski), [Linux](https://en.wikipedia.org/wiki/History_of_Linux), [Flight 1549](https://en.wikipedia.org/wiki/US_Airways_Flight_1549), [Sam Altman](https://en.wikipedia.org/wiki/Removal_of_Sam_Altman_from_OpenAI), and [Yahoo's offer for Facebook](https://techcrunch.com/2006/12/12/yahoos-project-fraternity-docs-leaked/).

## How it works

**One pass finds the chain to everyone.** Two people can be linked if the younger was at least 10 when the elder died. Checking every pair would mean about 100 million comparisons. Instead, [`src/chain.ts`](src/chain.ts) goes through people from youngest to oldest and asks one question of each: of everyone born early enough to have met them, who has the shortest chain so far? That is a prefix minimum over birth years, which a [Fenwick tree](https://en.wikipedia.org/wiki/Fenwick_tree) answers in O(log n). All 14,000 chains take about 10 ms. Among equally short chains, it picks the better-known people.

**Zooming changes who you see, and panning never does.** [`src/layout.ts`](src/layout.ts) gives people a lane in order of how widely known they are, and leaves out whoever does not fit. It runs once per zoom step, across all of history, so nothing jumps around as you drag.

**The data is a query you can rerun.** [`scripts/people.rq`](scripts/people.rq) asks Wikidata for everyone who has died and has pages on at least 35 Wikipedia language editions and sister projects.

## Problems the data caused

- **Chains attract legends.** The search wants long lives, so it kept choosing people like Emperor Seimu, said to have lived from 83 to 191. Anyone born before 1800 with a claimed age of 100 or more is now shown but never used as a link.
- **There was no year 0.** Wikidata's query service counts 1 BCE as 0 and 44 BCE as -43. That makes arithmetic across the boundary correct, as long as labels are converted back.
- **Dates are disputed.** When Wikidata gives several, the shortest possible life is used. Dates known only to the decade or century are never used as links.
- **Kobe Bryant was missing.** Wikidata stores some names once for all languages, so asking for English names silently dropped 210 people.

## Limits

- These people *could* have met. Most did not, and many lived continents apart.
- Overlap is worked out in whole years, so an age can be off by one.
- Many ancient birth years are estimates, even when Wikidata lists a single year.
- Being on many Wikipedias is a biased measure of who matters. It favours rulers, popes and Europe. Better coverage would shorten some chains.

## Tests

The fast search is checked against plain breadth-first search for every person, with three different birth years and ages. That caught a real bug: people born in the same year were handled in an arbitrary order, which made one person unreachable.

Leaving out the choices inside branches, the 40 real decisions can be combined in 12 quintillion ways. An early change cancels many later choices, but that still leaves about 10 quadrillion different histories. Nobody could play them all, so the tests take one moment at a time and try everything that could affect it. They check that every outcome can be reached, and that every stated cause is both enough and necessary. Random histories, the same ones on every run, check that nothing else could have mattered.

## Run it

Needs Node 24 or newer. There are no runtime dependencies.

```sh
npm ci
npm run dev    # http://localhost:4174
npm test
npm run data   # refresh from Wikidata
```

Code is MIT licensed. Data is from [Wikidata](https://www.wikidata.org/), under CC0.
