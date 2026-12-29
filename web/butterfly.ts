import { pick, picked, unfold } from "../src/history.ts";
import type { Decision, Moment, Outcome } from "../src/history.ts";
import { stories, trunk } from "../src/stories.ts";
import { RADIUS, lit, name, reach, spin, strands } from "../src/web.ts";
import { answers, because, flippedInAddress, h, pageAddress, wantedStory } from "./shared.ts";

const story = wantedStory();
// The map shows the main story. The choices that an answer opens are on the timeline.
const everything = story.moments;
const moments = trunk(everything);
const real = unfold(everything, new Set());
const all = strands(moments);
const spots = spin(moments, all);
const place = new Map(moments.map((m, i) => [m.id, i]));
const isHistory = story === stories[0];

const svg = document.querySelector<SVGSVGElement>("#web")!;
const detail = document.getElementById("detail")!;
let flipped = flippedInAddress(everything);
let selected: string | null = null;

function draw<K extends keyof SVGElementTagNameMap>(tag: K, attributes: Record<string, string | number>, ...children: (Node | string)[]): SVGElementTagNameMap[K] {
  const e = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [k, v] of Object.entries(attributes)) e.setAttribute(k, String(v));
  e.append(...children);
  return e;
}

const when = (m: Moment) => m.when ?? String(m.year);

/** Threads bend slightly towards the middle, like a web under its own weight. */
function thread(from: string, to: string): string {
  const a = spots.get(from)!;
  const b = spots.get(to)!;
  return `M${a.x.toFixed(1)} ${a.y.toFixed(1)}Q${((a.x + b.x) * 0.44).toFixed(1)} ${((a.y + b.y) * 0.44).toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
}

// Everything is drawn once. Changes only switch classes, so that they animate.
const rings = [0.25, 0.5, 0.75, 1].map((share) => draw("circle", { class: "ring", r: 60 + (RADIUS - 60) * Math.sqrt(share) }));
const threads = new Map(
  all.map((s) => [s, draw("path", { class: s.threat ? "thread threat" : "thread", d: thread(s.from, s.to) })]),
);
const lights = new Map(all.map((s) => [s, draw("path", { class: "light", d: thread(s.from, s.to), pathLength: 1 })]));
const dots = new Map(
  moments.map((m) => {
    const { x, y } = spots.get(m.id)!;
    const dot = draw(
      "g",
      { class: `dot ${m.kind}`, transform: `translate(${x.toFixed(1)} ${y.toFixed(1)})`, tabindex: 0, role: "button" },
      draw("circle", { class: "touch", r: 40 }),
      draw("circle", { class: "glow", r: 26 }),
      draw("circle", { class: "mark", r: m.kind === "decision" ? 11 : 8 }),
    );
    dot.id = `dot-${m.id}`;
    dot.onclick = () => select(m.id);
    dot.onkeydown = (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      e.preventDefault();
      select(m.id);
    };
    return [m.id, dot];
  }),
);
const names = draw("g", { class: "names", "aria-hidden": "true" });
const tip = draw("text", { class: "tip", "text-anchor": "middle", "aria-hidden": "true" });
svg.append(...rings, ...threads.values(), ...lights.values(), names, ...dots.values(), tip);

// The busiest moments are named first.
const busy = new Map(moments.map((m) => [m.id, all.filter((s) => !s.threat && (s.from === m.id || s.to === m.id)).length]));

for (const m of moments) {
  const dot = dots.get(m.id)!;
  const show = () => {
    const { x, y } = spots.get(m.id)!;
    const words = `${when(m)}: ${title(m, unfold(everything, flipped).get(m.id) ?? null)}`;
    tip.textContent = words;
    // Keep the whole label inside the picture.
    const half = tip.getComputedTextLength() / 2;
    tip.setAttribute("x", String(Math.max(-515 + half, Math.min(515 - half, x))));
    tip.setAttribute("y", String(y < -440 ? y + 44 : y - 26));
  };
  dot.onpointerenter = show;
  dot.onfocus = show;
  dot.onpointerleave = dot.onblur = () => (tip.textContent = "");
}

function title(m: Moment, now: Outcome | null): string {
  return now?.title ?? (m.kind === "decision" ? `${m.who} never faces this choice` : "This never happens");
}

function select(id: string | null): void {
  selected = id;
  render();
}

/** A link to the timeline, at the choice that this answer opened. */
function opens(d: Decision): HTMLAnchorElement {
  const link = h("a", "", "This opens a timeline with a choice of its own");
  link.href = pageAddress("history.html", story, flipped);
  return link;
}

const altered = (m: Moment) => m.kind === "decision" && picked(m, flipped) > 0;

function choose(d: Decision, index: number): void {
  flipped = pick(flipped, d, index);
  // Light spreads outwards from the choice, one moment after another.
  const start = place.get(d.id)!;
  for (const [s, e] of lights) e.style.setProperty("--wait", `${Math.max(0, place.get(s.from)! - start) * 45}ms`);
  for (const [m, e] of dots) e.style.setProperty("--wait", `${Math.max(0, place.get(m)! - start) * 45}ms`);
  render();
  document.getElementById(`${d.id}-${index}`)?.focus({ preventScroll: true });
}

const count = (n: number, thing: string) => `${n} ${thing}${n === 1 ? "" : "s"}`;

function describe(now: ReturnType<typeof unfold>, changed: number): void {
  const m = moments.find((x) => x.id === selected);
  const summary = h("p", "total", flipped.size && changed ? `${count(changed, "moment")} changed so far.` : story.unchanged);
  if (!m) {
    // Suggest the choice with the longest reach.
    const [first] = moments
      .filter((d): d is Decision => d.kind === "decision" && !!now.get(d.id) && !altered(d))
      .map((d) => ({ d, n: reach(moments, flipped, d.id) }))
      .sort((a, b) => b.n - a.n);
    detail.replaceChildren(summary);
    if (first) {
      const go = h("button", "", `Start with ${first.d.who.replace(/^The /, "the ")}`);
      go.type = "button";
      go.onclick = () => select(first.d.id);
      detail.append(h("p", "", isHistory ? "Choose a ringed dot to change a decision." : "Choose a ringed dot to change a choice."), h("div", "options", go));
    }
  } else {
    const outcome = now.get(m.id) ?? null;
    const was = real.get(m.id) ?? null;
    const body: Node[] = [h("span", "year", when(m))];
    if (m.kind === "decision" && outcome) {
      const n = reach(moments, flipped, m.id);
      body.push(
        h("p", "question", h("b", "", m.who), ` ${m.question}`),
        h("div", "options", ...answers(m, flipped, (index) => choose(m, index))),
        h("h2", "", outcome.title),
        h("p", "", outcome.text),
        ...(altered(m) ? [h("p", "opened", opens(m))] : []),
        h("p", "reach", n ? `Changing your answer can change ${count(n, "other moment")}.` : "Nothing else here depends on it."),
      );
    } else {
      body.push(h("h2", "", title(m, outcome)));
      if (outcome) body.push(h("p", "", outcome.text));
    }
    if (outcome !== was) {
      if (was && !altered(m)) body.push(h("p", "reach", `${story.original}${was.title}.`));
      if (!(m.kind === "decision" && outcome && was)) body.push(h("p", "because", because(everything, flipped, m.id)));
    }
    detail.replaceChildren(h("div", outcome !== was ? "card changed" : "card", ...body), summary);
  }
  if (flipped.size) {
    const undo = h("button", "", story.undo);
    undo.type = "button";
    undo.onclick = () => {
      flipped.clear();
      select(null);
    };
    detail.append(h("div", "options", undo));
  }
}

/** Drawn by hand, because the outline that keeps names readable hides a normal strikethrough. */
function crossOut(): void {
  for (const e of names.querySelectorAll(".strike")) e.remove();
  for (const e of names.querySelectorAll<SVGTextElement>(".never")) {
    const { x, y, width, height } = e.getBBox();
    names.append(draw("line", { class: "strike", x1: x - 3, x2: x + width + 3, y1: y + height * 0.56, y2: y + height * 0.56 }));
  }
}

function render(): void {
  const now = unfold(everything, flipped);
  const live = lit(all, real, now);
  // A choice that the original never had appears when something brings it up.
  const visible = (id: string) => !!(now.get(id) || real.get(id));
  for (const [s, e] of threads) e.classList.toggle("gone", !visible(s.from) || !visible(s.to));
  for (const [s, e] of lights) e.classList.toggle("on", live.has(s));
  let changed = 0;
  for (const m of moments) {
    const e = dots.get(m.id)!;
    const differs = now.get(m.id) !== real.get(m.id);
    if (differs) changed++;
    e.classList.toggle("gone", !visible(m.id));
    e.classList.toggle("on", differs);
    e.classList.toggle("selected", m.id === selected);
    e.setAttribute("tabindex", visible(m.id) ? "0" : "-1");
    e.setAttribute("aria-label", `${when(m)}: ${title(m, now.get(m.id) ?? null)}${differs ? ", changed" : ""}`);
  }
  const shown = new Map([...spots].filter(([id]) => visible(id)));
  const rank = (m: Moment) => (m.id === selected ? 1000 : 0) + (altered(m) ? 500 : 0) + busy.get(m.id)!;
  // Something that never happens keeps its old name, crossed out.
  const words = new Map(moments.map((m) => [m.id, isHistory && m.kind === "decision" ? m.who : (now.get(m.id) ?? real.get(m.id))?.title ?? ""]));
  const order = moments.filter((m) => shown.has(m.id)).sort((a, b) => rank(b) - rank(a));
  names.replaceChildren(
    ...name(shown, order.map((m) => [m.id, words.get(m.id)!])).map((l) => {
      const differs = now.get(l.id) !== real.get(l.id);
      return draw("text", { x: l.x.toFixed(1), y: l.y.toFixed(1), "text-anchor": l.anchor, class: `${differs ? "on" : ""} ${now.get(l.id) ? "" : "never"}` }, words.get(l.id)!);
    }),
  );
  crossOut();
  describe(now, changed);
  history.replaceState(null, "", location.pathname + location.search + (flipped.size ? `#${[...flipped].join(".")}` : ""));
  document.querySelector<HTMLAnchorElement>("#to-timeline")!.href = pageAddress("history.html", story, flipped);
}

if (!isHistory) document.title = `${story.name}: butterfly map`;
document.getElementById("how")!.textContent = isHistory
  ? "Every dot is something that happened, from 1914 in the middle to today at the edge. Threads join causes to what they led to. Change one decision, and watch how far it spreads."
  : `Every dot is a moment in ${story.name}, from the first in the middle to the ending at the edge. Threads join causes to what they led to. This gives away everything.`;
document.getElementById("note")!.textContent = story.note.replace("The fan fiction credited above", "The fan fiction credited on the timeline");
const picker = document.querySelector<HTMLSelectElement>("#story")!;
picker.append(...stories.map((s) => new Option(s.name, s.id, s === story, s === story)));
picker.onchange = () => location.assign(pageAddress("butterfly.html", stories.find((s) => s.id === picker.value)!, new Set()));
// Coming back with the Back button can leave the picker on the story you left for.
addEventListener("pageshow", () => (picker.value = story.id));
addEventListener("hashchange", () => {
  flipped = flippedInAddress(everything);
  render();
});
render();
// Names change width when their font arrives.
document.fonts.addEventListener("loadingdone", crossOut);
