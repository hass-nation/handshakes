import type { Decision, Event } from "../src/history.ts";
import { HINT, HINT_SIZE, Investigation, Mysteries, SPARE, TRIP, par } from "../src/mystery.ts";
import { stories, trunk } from "../src/stories.ts";
import { h, pageAddress } from "./shared.ts";

const story = stories[0]!;
const mysteries = new Mysteries(trunk(story.moments));
const byId = (id: string) => document.getElementById(id)!;
const levels = ["One wrong", "Two wrong", "Three wrong"];
const words = ["none", "one", "two", "three"];

let level = 1;
let number = 1;
let best = 0;
let game: Investigation;
let news = "";

/** The level and case in the address, such as #2-41. */
function open(): void {
  const [, l, n] = /^#([1-3])-(\d+)$/.exec(location.hash) ?? [];
  level = Number(l ?? 1);
  const cases = mysteries.cases(level);
  number = n && Number(n) >= 1 && Number(n) <= cases.length ? Number(n) : 1 + Math.floor(Math.random() * cases.length);
  history.replaceState(null, "", `#${level}-${number}`);
  start();
}

function start(): void {
  const world = mysteries.cases(level)[number - 1]!;
  best = par(mysteries, world);
  game = new Investigation(mysteries, world, best + SPARE);
  news = `You turn on the news. ${symptom()}`;
  render();
}

/** What is wrong with the latest thing you noticed. */
function symptom(): string {
  const [e] = mysteries.broken(game.world).filter((x) => game.known.has(x.id));
  return e ? broken(e) : "";
}

function broken(e: Event): string {
  const now = game.world.timeline.get(e.id);
  const should = mysteries.real.get(e.id)!.title;
  return now ? `It says “${now.title}”. You remember “${should}”.` : `Nobody has heard of “${should}”.`;
}

function another(l: number): void {
  const total = mysteries.cases(l).length;
  let n = 1 + Math.floor(Math.random() * total);
  if (l === level && n === number) n = (n % total) + 1;
  location.hash = `${l}-${n}`;
}

function button(label: string, act: () => void): HTMLButtonElement {
  const b = h("button", "", label);
  b.type = "button";
  b.onclick = act;
  return b;
}

const when = (m: Event | Decision) => h("span", "year", m.when ?? String(m.year));

function record(e: Event): HTMLLIElement {
  const real = game.mysteries.real.get(e.id)!;
  const now = game.world.timeline.get(e.id) ?? null;
  const row = h("li", "", when(e));
  row.id = `record-${e.id}`;
  row.tabIndex = -1;
  if (!game.known.has(e.id) && !game.over) {
    const b = button("Look it up", () => {
      game.lookUp(e.id);
      const found = game.world.timeline.get(e.id);
      news = found === real ? `${real.title}. That is as it should be.` : `Something is wrong. ${broken(e)}`;
      render(row.id);
    });
    b.setAttribute("aria-label", `Look up: ${real.title}`);
    row.append(h("h3", "", real.title), b);
  } else if (now === real) {
    row.className = "right";
    row.append(h("h3", "", real.title), h("p", "verdict", "As it should be"));
  } else {
    row.className = "wrong";
    row.append(h("h3", "", h("s", "", real.title)), h("p", "verdict", now ? now.title : "This never happens"));
    if (now) row.append(h("p", "", now.text));
  }
  return row;
}

function person(d: Decision): HTMLLIElement {
  const finding = game.findings.get(d.id);
  const row = h("li", "", when(d), h("h3", "", d.who));
  row.id = `person-${d.id}`;
  row.tabIndex = -1;
  row.append(h("p", "", d.question));
  if (finding === "wrong") {
    row.className = "wrong";
    row.append(h("p", "verdict", `Chose “${d.other.label}”, until you came`));
  } else if (finding === "right") {
    row.className = "right";
    row.append(h("p", "verdict", `Chose “${d.real.label}”, as in real history`));
  } else if (finding === "never") {
    row.append(h("p", "verdict", "Was never asked. Something earlier is wrong"));
  } else if (game.crossedOut.has(d.id)) {
    row.className = "out";
    row.append(h("p", "verdict", "Does not fit the records"));
  } else if (!game.over) {
    const b = button("Travel back", () => {
      game.visit(d.id);
      const f = game.findings.get(d.id);
      news =
        f === "wrong"
          ? `Found one. ${d.who} chose “${d.other.label}”, and you put it right.${game.fixed ? "" : ` But something is still wrong. ${symptom()}`}`
          : f === "right"
            ? `${d.who} chose “${d.real.label}”, as in real history. The trip was wasted.`
            : `${d.who} never faced this choice here. Look for something earlier.`;
      render(row.id);
    });
    b.setAttribute("aria-label", `Travel back to ${d.who}`);
    row.append(b);
  }
  return row;
}

function ending(): void {
  const box = byId("ending");
  box.hidden = !game.over;
  if (!game.over) return;
  const used = best + SPARE - game.fuel;
  const culprits = game.start.flipped.map((id) => mysteries.decisions.find((d) => d.id === id)!);
  const list = h(
    "ul",
    "",
    ...culprits.map((d) => h("li", "", h("b", "", d.who), ` chose “${d.other.label}” (${d.when ?? d.year}).`)),
  );
  const score = !game.fixed
    ? "There is not enough fuel for another trip, so you live here now."
    : used < best
      ? `You used ${used} fuel. The computer needed ${best}, so you beat it.`
      : used === best
        ? `You used ${used} fuel, exactly as much as the computer.`
        : `You used ${used} fuel. The computer needed ${best}.`;
  const map = h("a", "", "See the damage on the butterfly map");
  map.href = pageAddress("butterfly.html", story, new Set(game.start.flipped));
  const copy = button("Copy result", async () => {
    const result = `Fix the timeline, case ${level}-${number}: ${game.fixed ? `fixed with ${used} fuel` : "stranded"}. The computer needed ${best}.\n${location.href}`;
    try {
      await navigator.clipboard.writeText(result);
      copy.textContent = "Copied";
    } catch {
      copy.replaceWith(h("p", "", result));
    }
  });
  const buttons = h("div", "options", button("Next case", () => another(level)), copy);
  if (game.fixed && level < 3) buttons.prepend(button(`Try ${words[level + 1]} at once`, () => another(level + 1)));
  if (!game.fixed) buttons.prepend(button("Try this case again", start));
  box.className = game.fixed ? "right" : "wrong";
  box.replaceChildren(h("h2", "", game.fixed ? "The timeline is fixed" : "Stranded"), h("p", "", score), list, buttons, h("p", "", map));
}

function render(focus?: string): void {
  const left = game.world.flipped.length;
  byId("story").textContent = `You wake up today, and the world is wrong. ${level === 1 ? "One person in the past" : `${level === 2 ? "Two" : "Three"} people in the past`} chose differently. Work out who, and put it right before your fuel runs out.`;
  byId("levels").replaceChildren(
    ...levels.map((name, i) => {
      const b = button(name, () => another(i + 1));
      b.setAttribute("aria-pressed", String(level === i + 1));
      return b;
    }),
  );
  const total = best + SPARE;
  const cells = Array.from({ length: total }, (_, i) => h("i", i < game.fuel ? "full" : ""));
  const pips = h("span", "pips", ...cells);
  pips.setAttribute("aria-hidden", "true");
  byId("gauge").replaceChildren(h("b", "", `Fuel ${game.fuel}`), pips);
  const n = game.possible.size;
  byId("fits").textContent = game.over ? `Case ${level}-${number}` : `${n} ${n === 1 ? "person fits" : "people fit"} what you know, and ${words[left]} ${left === 1 ? "is" : "are"} to blame.`;
  const hint = byId("hint") as HTMLButtonElement;
  const crossable = game.nextHint.length;
  hint.textContent = `Cross out ${crossable || HINT_SIZE} people (${HINT} fuel)`;
  hint.hidden = game.over;
  // Not worth buying when it would tell you nothing, or leave no fuel for a trip.
  hint.disabled =
    game.fuel < HINT + TRIP || !crossable;
  byId("news").textContent = news;
  byId("records").replaceChildren(...mysteries.events.map(record));
  byId("people").replaceChildren(...mysteries.decisions.map(person));
  ending();
  if (game.over && focus) {
    byId("ending").scrollIntoView({ block: "center" });
    byId("ending").querySelector("button")?.focus({ preventScroll: true });
  } else if (focus) byId(focus).focus({ preventScroll: true });
}

byId("hint").onclick = () => {
  const n = game.nextHint.length;
  game.crossOut();
  news = `${n} ${n === 1 ? "person who does" : "people who do"} not fit the records ${n === 1 ? "is" : "are"} crossed out.`;
  render();
};
addEventListener("hashchange", open);
open();
