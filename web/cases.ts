import { Attempt, cases, seasons } from "../src/cases.ts";
import type { Case, Lead, Suspect } from "../src/cases.ts";
import { h } from "./shared.ts";

const byId = (id: string) => document.getElementById(id)!;
const home = document.title;
const KEY = "casebook";

/** Sips left for each solved case, or -1 for one that got away. */
type Results = Record<string, number>;

function results(): Results {
  try {
    return (JSON.parse(localStorage.getItem(KEY) ?? "{}") as Results | null) ?? {};
  } catch {
    return {};
  }
}

function save(c: Case, score: number): void {
  try {
    const all = results();
    localStorage.setItem(KEY, JSON.stringify({ ...all, [c.id]: Math.max(score, all[c.id] ?? -1) }));
  } catch {
    // Private windows may refuse storage. The game still works.
  }
}

/** Most cases ask who. A few ask where or what, and need different words. */
const person = (c: Case) => !c.ask || c.ask.startsWith("Who");
const sips = (n: number) => `${n} ${n === 1 ? "sip" : "sips"}`;
const episode = (c: Case) => `Season ${c.id[0]}, episode ${Number(c.id.slice(2))}`;

let attempt: Attempt | undefined;
let doubted = new Set<string>();
let asking = "";

function button(id: string, text: string, press: () => void): HTMLButtonElement {
  const b = h("button", "", text);
  b.type = "button";
  b.id = id;
  b.onclick = press;
  return b;
}

function board(): void {
  document.title = home;
  const done = results();
  const solved = cases.filter((c) => (done[c.id] ?? -1) >= 0).length;
  byId("progress").textContent = solved ? `You have solved ${solved} of ${cases.length}.` : `There are ${cases.length} cases.`;
  byId("seasons").replaceChildren(
    ...seasons.flatMap((s) => [
      h("h2", "", s.name),
      h(
        "ol",
        "",
        ...s.cases.map((c) => {
          const a = h("a", "", c.title);
          a.href = `#${c.id}`;
          const score = done[c.id];
          const state = score === undefined ? "" : score < 0 ? "Got away" : `Solved, ${sips(score)} left`;
          return h("li", score === undefined ? "" : score < 0 ? "lost" : "won", a, h("span", "", state));
        }),
      ),
    ]),
  );
}

function lead(l: Lead, i: number, game: Attempt): HTMLElement {
  const read = game.read.has(i);
  if (read || game.over) return h("li", read ? "read" : "unread", h("h3", "", l.name), h("p", "", l.text));
  const b = button(`lead-${i}`, l.name, () => {
    game.follow(i);
    asking = "";
    render();
    const row = byId("leads").children[i] as HTMLElement;
    row.tabIndex = -1;
    row.focus({ preventScroll: true });
  });
  return h("li", "", b);
}

function suspect(s: Suspect, game: Attempt): HTMLElement {
  const wrong = game.accused.includes(s.id) && s.id !== game.case.killer;
  const guilty = game.over && s.id === game.case.killer;
  const out = !game.over && (doubted.has(s.id) || wrong);
  const row = h("li", guilty ? "guilty" : out ? "out" : "", h("h3", "", s.name), h("p", "", s.who));
  if (guilty) row.append(h("p", "mark", person(game.case) ? "It was them." : "This was it."));
  else if (wrong) row.append(h("p", "mark", person(game.case) ? "Not them." : "Not this."));
  if (game.over || wrong) return row;

  const rule = button(`rule-${s.id}`, doubted.has(s.id) ? "Bring back" : "Rule out", () => {
    if (!doubted.delete(s.id)) doubted.add(s.id);
    asking = "";
    render(`rule-${s.id}`);
  });
  const sure = asking === s.id;
  const accuse = button(`accuse-${s.id}`, person(game.case) ? (sure ? "Yes, accuse them" : "Accuse") : sure ? "Yes, I'm sure" : "Choose this", () => {
    if (!sure) {
      asking = s.id;
      return render(`accuse-${s.id}`);
    }
    asking = "";
    game.accuse(s.id);
    if (game.over) save(game.case, game.solved ? game.spare : -1);
    render();
    const target = byId(game.over ? "answer-title" : "verdict");
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: "center" });
  });
  accuse.className = sure ? "sure" : "accuse";
  accuse.setAttribute("aria-label", `${accuse.textContent}: ${s.name}`);
  rule.setAttribute("aria-label", `${rule.textContent}: ${s.name}`);
  row.append(h("div", "", rule, accuse));
  return row;
}

/** Why the last person you accused can't have done it. */
function mistake(game: Attempt): string {
  const id = game.accused.at(-1);
  const s = game.case.suspects.find((x) => x.id === id);
  if (!s || game.solved) return "";
  const i = game.case.leads.findIndex((l) => l.clears?.includes(s.id));
  const l = game.case.leads[i]!;
  const why = game.read.has(i) ? `Look again at “${l.name}”.` : `You would know that from “${l.name}”.`;
  const wrong = person(game.case) ? `It wasn't ${s.name}.` : `“${s.name}” is wrong.`;
  return `${wrong} ${why}${game.over ? "" : " One more mistake and the case is lost."}`;
}

function answer(game: Attempt): void {
  const box = byId("answer-box");
  box.hidden = !game.over;
  if (!game.over) return box.replaceChildren();
  const c = game.case;
  const killer = c.suspects.find((s) => s.id === c.killer)!;
  const heading = h("h2", "", game.solved ? `You got it: ${killer.name}` : person(c) ? `It was ${killer.name}` : `The answer: ${killer.name}`);
  heading.id = "answer-title";
  const next = cases[(cases.indexOf(c) + 1) % cases.length]!;
  const on = h("a", "", `Next case: ${next.title}`);
  on.href = `#${next.id}`;
  const again = button("again", "Try again", () => {
    start(c);
    byId("title").focus({ preventScroll: true });
  });
  const copy = button("copy", "Copy result", async () => {
    const text = `${game.solved ? `I solved “${c.title}” with ${sips(game.spare)} of tea left.` : `“${c.title}” got away from me.`} Can you do better? ${location.href}`;
    try {
      await navigator.clipboard.writeText(text);
      copy.textContent = "Copied";
    } catch {
      copy.textContent = "Couldn't copy";
    }
  });
  const score = game.spare === 0 ? "Your cup is empty." : `You had ${sips(game.spare)} left.`;
  box.className = game.solved ? "won" : "lost";
  box.replaceChildren(heading, h("p", "", c.truth), h("p", "mark", game.solved ? score : mistake(game)), h("div", "", on, again, copy));
}

function render(focus = ""): void {
  const game = attempt!;
  const c = game.case;
  byId("sips").textContent = `${sips(game.spare)} left`;
  byId("level").style.transform = `translateY(${22 + 58 * (1 - game.spare / c.leads.length)}px)`;
  byId("verdict").textContent = game.over ? "" : mistake(game);
  byId("leads").replaceChildren(...c.leads.map((l, i) => lead(l, i, game)));
  byId("suspects-title").textContent = c.ask ?? "Who did it?";
  byId("suspects").replaceChildren(...c.suspects.map((s) => suspect(s, game)));
  answer(game);
  if (focus) byId(focus).focus({ preventScroll: true });
}

function start(c: Case): void {
  attempt = new Attempt(c);
  doubted = new Set();
  asking = "";
  document.title = `${c.title}: a case from The Mentalist`;
  byId("title").textContent = c.title;
  byId("scene").textContent = c.scene;
  byId("to-board").textContent = `All cases (this is ${episode(c).toLowerCase()})`;
  render();
  scrollTo(0, 0);
}

function open(): void {
  const c = cases.find((x) => x.id === location.hash.slice(1));
  byId("board").hidden = !!c;
  byId("case").hidden = !c;
  if (c) start(c);
  else {
    board();
    scrollTo(0, 0);
  }
}

addEventListener("hashchange", () => {
  open();
  if (!byId("case").hidden) byId("title").focus({ preventScroll: true });
});
byId("to-board").onclick = (e) => {
  if (e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  location.hash = "";
};
open();
