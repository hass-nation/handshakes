# handshakes

**How many lifetimes separate you from Cleopatra?**

If you were born in 2000, the answer is 31. Shakespeare is only 6.

### [Try it with your birth year](https://hass-nation.github.io/handshakes/)

[![A timeline of lives, with a chain of 31 overlapping ones running from Cleopatra down to the present](docs/cleopatra.jpg)](https://hass-nation.github.io/handshakes/)

Handshakes is a zoomable timeline of 14,061 people. Pick anyone and it finds the shortest chain of overlapping lifetimes between the two of you, where each person was old enough to have met the one before. Zoom in and more people appear. If you doubt someone in the chain, skip them and it finds another route.

## Change history

[![A timeline splitting in two after a milder Treaty of Versailles](docs/change-history.jpg)](https://hass-nation.github.io/handshakes/history.html)

[The second section](https://hass-nation.github.io/handshakes/history.html) has sixteen real decisions, from a wrong turning in Sarajevo to the scientist who shared the Covid genome. Change one and your timeline splits from the real one. Later events rewrite themselves, some decisions never come up, and each change names the choice that caused it. It is divided into four eras, and a small timeline at the top shows how far your changes have spread.

[`src/history.ts`](src/history.ts) knows no history. Each moment in [`src/stories/century.ts`](src/stories/century.ts) lists the facts it needs and the facts it creates, and the engine plays them forward. To find what caused a change, it looks for the smallest set of your decisions that would produce the same outcome alone.

It works for fiction too, and spoils all of it:

| Story | Choices | Hidden choices | Endings |
| --- | --- | --- | --- |
| [The Mentalist](https://hass-nation.github.io/handshakes/history.html?story=mentalist) | 14 | 10 | 18 |
| [Friends](https://hass-nation.github.io/handshakes/history.html?story=friends) | 14 | 5 | 16 |
| [Breaking Bad](https://hass-nation.github.io/handshakes/history.html?story=breaking-bad) | 9 | 2 | 12 |
| [Game of Thrones](https://hass-nation.github.io/handshakes/history.html?story=thrones) | 10 | 2 | 12 |
| [Titanic](https://hass-nation.github.io/handshakes/history.html?story=titanic) | 8 | 2 | 11 |
| [Star Wars](https://hass-nation.github.io/handshakes/history.html?story=star-wars) | 10 | 2 | 12 |
| [Harry Potter](https://hass-nation.github.io/handshakes/history.html?story=harry-potter) | 9 | 1 | 11 |
| [The Office](https://hass-nation.github.io/handshakes/history.html?story=the-office) | 8 | 2 | 12 |
| [Avengers](https://hass-nation.github.io/handshakes/history.html?story=avengers) | 8 | 2 | 11 |
| [Shrek](https://hass-nation.github.io/handshakes/history.html?story=shrek) | 6 | 2 | 10 |
| [The Lion King](https://hass-nation.github.io/handshakes/history.html?story=lion-king) | 6 | 3 | 10 |
| [Jurassic Park](https://hass-nation.github.io/handshakes/history.html?story=jurassic-park) | 7 | 2 | 9 |

Hidden choices only come up once something else has changed. Some choices borrow the premise of a piece of fan fiction, and credit and link it.

To add another story, write its moments in `src/stories/` and list it in [`src/stories.ts`](src/stories.ts). The tests pick it up by themselves.

In the real history, the decisions are real, but the consequences are guesses, and heavily simplified ones.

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

Sixteen decisions can be combined in 65,536 ways, but an early change cancels many later choices, so only 934 of the histories are different. The Mentalist has 1,184, Friends has 442, and the others have fewer. The tests walk through each one once, instead of trying every combination. They check that every outcome can be reached, and that every stated cause is both enough and necessary.

## Run it

Needs Node 24 or newer. There are no runtime dependencies.

```sh
npm ci
npm run dev    # http://localhost:4174
npm test
npm run data   # refresh from Wikidata
```

Code is MIT licensed. Data is from [Wikidata](https://www.wikidata.org/), under CC0.
