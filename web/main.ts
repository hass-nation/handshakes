import { findChains } from "../src/chain.ts";
import { fromRow, showLife } from "../src/people.ts";
import type { Person, Row } from "../src/people.ts";
import { Timeline } from "./timeline.ts";

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const [born, target, age] = [$<HTMLInputElement>("born"), $<HTMLInputElement>("target"), $<HTMLInputElement>("age")];
const thisYear = new Date().getFullYear();
born.max = String(thisYear);

/** Lower case, no accents, so "bronte" finds Brontë. */
const plain = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

const response = await fetch("people.json");
if (!response.ok) {
  $("answer").textContent = "The list of lives did not load. Reload the page to try again.";
  throw new Error(`people.json: ${response.status}`);
}
const people = ((await response.json()) as Row[]).map(fromRow);
const byId = new Map(people.map((p) => [p.id, p]));
const index = people.map((p) => [plain(p.name), p] as const);

const state = { born: 2000, age: 10, to: "Q635", skip: new Set<string>() };
const timeline = new Timeline($<HTMLCanvasElement>("timeline"), people, thisYear);

function readHash(): void {
  const q = new URLSearchParams(location.hash.slice(1));
  const number = (key: string, el: HTMLInputElement, fallback: number) => {
    const n = Number(q.get(key) ?? fallback);
    return Number.isInteger(n) && n >= Number(el.min) && n <= Number(el.max) ? n : fallback;
  };
  state.born = number("born", born, 2000);
  state.age = number("age", age, 10);
  state.to = byId.has(q.get("to") ?? "") ? q.get("to")! : "Q635"; // Cleopatra
  state.skip = new Set((q.get("skip") ?? "").split(".").filter((id) => byId.has(id)));
}

function writeHash(): void {
  const q = new URLSearchParams({ born: String(state.born), to: state.to });
  if (state.age !== 10) q.set("age", String(state.age));
  if (state.skip.size) q.set("skip", [...state.skip].join("."));
  history.replaceState(null, "", `#${q}`);
}

function why(to: Person): string {
  if (!to.exact) return `The dates for ${to.name} are too uncertain to link.`;
  if (to.birth > state.born) return `${to.name} was born after you.`;
  return `No chain reaches ${to.name}. Try a lower age.`;
}

function item(p: Person, younger: Person | null): HTMLLIElement {
  const li = document.createElement("li");
  const link = Object.assign(document.createElement("a"), {
    href: `https://www.wikidata.org/wiki/Special:GoToLinkedPage/enwiki/${p.id}`,
    textContent: p.name,
  });
  const title = document.createElement("p");
  title.append(link, ` ${showLife(p)}`);
  const about = Object.assign(document.createElement("p"), { textContent: p.about });
  const then = p.death - (younger?.birth ?? state.born);
  const note = Object.assign(document.createElement("p"), {
    className: "link",
    textContent: `${younger?.name ?? "You"} turned ${then} the year ${p.name} died.`,
  });
  li.append(title, about, note);
  if (p.id !== state.to) {
    const skip = Object.assign(document.createElement("button"), { type: "button", textContent: "Skip" });
    skip.setAttribute("aria-label", `Skip ${p.name}`);
    skip.onclick = () => {
      state.skip.add(p.id);
      update();
    };
    li.append(skip);
  }
  return li;
}

function update(animate = true): void {
  const to = byId.get(state.to)!;
  born.value = String(state.born);
  age.value = String(state.age);
  target.value = to.name;
  target.style.width = `min(${Math.max(8, to.name.length + 1)}ch, 100%)`;
  writeHash();

  const usable = people.filter((p) => !state.skip.has(p.id) || p === to);
  const chain = findChains(usable, state.born, state.age).get(to.id) ?? [];
  $("answer").textContent = chain.length
    ? `That is ${chain.length} ${chain.length === 1 ? "handshake" : "handshakes"} away.`
    : why(to);
  $("chain").replaceChildren(...chain.map((p, i) => item(p, chain[i - 1] ?? null)));
  if (state.skip.size) {
    const undo = Object.assign(document.createElement("button"), {
      type: "button",
      textContent: `Bring back ${state.skip.size} skipped`,
    });
    undo.onclick = () => {
      state.skip.clear();
      update();
    };
    const li = document.createElement("li");
    li.append(undo);
    $("chain").append(li);
  }
  timeline.setChain(chain, state.born);
  if (chain.length) timeline.fit(animate);
}

function pick(p: Person): void {
  state.to = p.id;
  state.skip.delete(p.id);
  update();
}

function search(text: string): Person[] {
  const words = plain(text).split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  // The list is sorted by fame, so the first matches are the likely ones.
  const hits = index.filter(([name]) => words.every((w) => name.includes(w)));
  const starts = hits.filter(([name]) => name.startsWith(words[0]!));
  return [...new Set([...starts, ...hits])].slice(0, 12).map(([, p]) => p);
}

target.addEventListener("focus", () => target.select());
target.addEventListener("input", () => {
  target.style.width = "min(18ch, 100%)";
  $("matches").replaceChildren(
    ...search(target.value).map((p) => Object.assign(document.createElement("option"), { value: p.name, label: showLife(p) })),
  );
});
target.addEventListener("change", () => {
  const hits = search(target.value);
  const exact = hits.find((p) => plain(p.name) === plain(target.value.trim()));
  const hit = exact ?? hits[0];
  if (hit) return pick(hit);
  $("answer").textContent = target.value.trim() ? `Nobody here is called ${target.value.trim()}.` : "Type a name, or pick someone on the timeline.";
});
for (const [el, key] of [[born, "born"], [age, "age"]] as const) {
  el.addEventListener("change", () => {
    if (el.value && el.checkValidity()) state[key] = Math.round(Number(el.value));
    update();
  });
}
$("ask").addEventListener("submit", (e) => {
  e.preventDefault();
  (document.activeElement as HTMLElement | null)?.blur(); // fires "change"
});

for (const name of ["Genghis Khan", "William Shakespeare", "Joan of Arc", "Confucius"]) {
  const p = people.find((x) => x.name === name);
  if (!p) continue;
  const b = Object.assign(document.createElement("button"), { type: "button", textContent: name });
  b.onclick = () => pick(p);
  $("try").append(" ", b);
  $("try").hidden = false;
}

timeline.onPick = pick;
timeline.onHover = (p, x, y) => {
  const tip = $("tip");
  tip.hidden = !p;
  if (!p) return;
  const name = Object.assign(document.createElement("b"), { textContent: p.name });
  tip.replaceChildren(name, showLife(p), document.createElement("br"), p.about);
  const { clientWidth, clientHeight } = $("stage");
  tip.style.left = `${Math.min(x + 14, clientWidth - tip.offsetWidth - 8)}px`;
  tip.style.top = `${y + 24 + tip.offsetHeight > clientHeight ? y - tip.offsetHeight - 12 : y + 24}px`;
};
for (const b of document.querySelectorAll<HTMLElement>("[data-zoom]")) b.onclick = () => timeline.zoomBy(Number(b.dataset.zoom));
$("fit").onclick = () => timeline.fit();
addEventListener("hashchange", () => (readHash(), update()));
void document.fonts.load('700 15px "Alegreya Sans"').then(() => timeline.remeasure());

readHash();
update(false);
