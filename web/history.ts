import { blame, unfold } from "../src/history.ts";
import type { Decision, Moment, Outcome } from "../src/history.ts";
import { momentsIn, stories } from "../src/stories.ts";
import type { Section } from "../src/stories.ts";

const wanted = new URLSearchParams(location.search).get("story");
const story = stories.find((s) => s.id === wanted) ?? stories[0]!;
const { moments, sections } = story;

const list = document.getElementById("moments")!;
const status = document.querySelector<HTMLElement>("#summary p")!;
const reset = document.getElementById("reset") as HTMLButtonElement;
const decisions = moments.filter((m) => m.kind === "decision");
const real = unfold(moments, new Set());
let flipped = new Set<string>();
let shown = real;
let section = sections?.[0];
const sectionNav = document.getElementById("sections")!;
const next = document.getElementById("next")!;

function h<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className: string,
  ...children: (Node | string)[]
): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (className) e.className = className;
  e.append(...children);
  return e;
}

const and = (words: string[]) => new Intl.ListFormat("en").format(words);
const choice = (id: string) => decisions.find((d) => d.id === id)!;

/** The curve where your timeline leaves the real one. */
function branch(): SVGElement {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("class", "branch");
  svg.setAttribute("viewBox", "0 0 100 100");
  svg.setAttribute("preserveAspectRatio", "none");
  svg.setAttribute("aria-hidden", "true");
  const path = document.createElementNS(ns, "path");
  path.setAttribute("d", "M0.6 0C0.6 70 99.4 30 99.4 100");
  svg.append(path);
  return svg;
}

function choose(id: string, flip: boolean): void {
  if (flip) flipped.add(id);
  else flipped.delete(id);
  render();
}

function buttons(d: Decision): HTMLElement {
  const option = (o: Decision["real"], flip: boolean) => {
    const b = h("button", "", o.label);
    b.type = "button";
    b.id = `${d.id}-${flip ? "other" : "real"}`;
    b.setAttribute("aria-pressed", String(flipped.has(d.id) === flip));
    b.onclick = () => choose(d.id, flip);
    return b;
  };
  return h("div", "options", option(d.real, false), option(d.other, true));
}

function row(m: Moment, now: Outcome | null, forked: boolean): HTMLLIElement {
  const was = real.get(m.id);
  const changed = now !== was;
  const classes = ["moment", m.kind];
  if (forked) classes.push("forked");
  if (changed) classes.push("changed");
  if (now !== shown.get(m.id)) classes.push("fresh");

  const body = h("div", "yours");
  body.append(h("span", "year", m.when ?? String(m.year)));
  if (m.kind === "decision" && now && !was) body.append(h("p", "secret", "A choice the original never had"));
  if (m.kind === "decision" && now) body.append(h("p", "question", h("b", "", m.who), ` ${m.question}`), buttons(m));
  body.append(h("h2", "", now?.title ?? (m.kind === "decision" ? `${m.who} never faces this choice` : "This never happens")));
  if (now) body.append(h("p", "", now.text));
  if (m.kind === "decision" && now && m.credit) {
    const link = h("a", "", m.credit.title);
    link.href = m.credit.url;
    body.append(h("p", "credit", "Inspired by ", link, `, fan fiction by ${m.credit.author}`));
  }
  // A decision you changed yourself needs no explanation. One that is new does.
  if (changed && !(m.kind === "decision" && now && was)) {
    // Explain why a new choice came up, not what you then chose.
    const others = new Set([...flipped].filter((id) => id !== m.id));
    const causes = blame(moments, others, m.id).map((id) => {
      const d = choice(id);
      return `${d.who.replace(/^The /, "the ")} chose “${d.other.label}” ${d.when ? `(${d.when.replace(/^(Season|Series|Before|The|That|In|On|Opening|Years|Five|Eight|First|Third|Fourth|Fifth|Sixth|Seventh)\b/, (word) => word.toLowerCase())})` : `in ${d.year}`}`;
    });
    body.append(h("p", "because", `Because ${and(causes)}.`));
  }
  const li = h("li", classes.join(" "));
  li.id = `moment-${m.id}`;
  if (forked) li.append(h("div", "was", h("span", "sr", story.original), was?.title ?? "Never came up"));
  li.append(body);
  return li;
}

/** The address of a section, with your changes. */
function address(s: Section | undefined): string {
  const query = new URLSearchParams(location.search);
  if (s) query.set("era", s.id);
  const search = query.size ? `?${query}` : "";
  return `${location.pathname}${search}${flipped.size ? `#${[...flipped].join(".")}` : ""}`;
}

function open(s: Section): void {
  section = s;
  history.pushState({ era: s.id }, "", address(s));
  render();
  sectionNav.scrollIntoView();
  sectionNav.querySelector<HTMLElement>("[aria-current]")!.focus({ preventScroll: true });
}

function sectionLink(s: Section, ...children: (Node | string)[]): HTMLAnchorElement {
  const a = h("a", "", ...children);
  a.href = address(s);
  a.onclick = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    open(s);
  };
  return a;
}

/** The eras on a small timeline of their own, showing how far your changes reach. */
function renderSections(now: ReadonlyMap<string, Outcome | null>): void {
  if (!sections || !section) return;
  const changes = (s: Section) => momentsIn(story, s).filter((m) => now.get(m.id) !== real.get(m.id)).length;
  sectionNav.hidden = false;
  sectionNav.replaceChildren(
    ...sections.map((s) => {
      const count = changes(s);
      const a = sectionLink(s, h("b", "", s.name), h("span", "", s.years), h("span", "count", count ? `${count} changed` : ""));
      a.id = `era-${s.id}`;
      if (count) a.classList.add("altered");
      if (s === section) a.setAttribute("aria-current", "page");
      return a;
    }),
  );
  const after = sections[sections.indexOf(section) + 1];
  next.hidden = !after;
  if (after) {
    const count = changes(after);
    next.replaceChildren(sectionLink(after, `Go on to ${after.name.replace(/^The /, "the ").replace(/^Our /, "our ")}`), count ? `, where ${count} ${count === 1 ? "thing has" : "things have"} changed` : "");
  }
}

function render(): void {
  const focus = document.activeElement?.id;
  const now = unfold(moments, flipped);
  let forked = false;
  const visible = new Set(momentsIn(story, section));
  list.replaceChildren(
    // Choices the original never had stay hidden until something brings them up.
    ...moments.filter((m) => now.get(m.id) || real.get(m.id)).map((m) => {
      const first = !forked && now.get(m.id) !== real.get(m.id);
      forked ||= first;
      const li = row(m, now.get(m.id) ?? null, forked);
      if (first) {
        li.classList.add("fork");
        li.prepend(branch());
      }
      return visible.has(m) ? li : "";
    }),
  );
  renderSections(now);
  if (focus) document.getElementById(focus)?.focus({ preventScroll: true });

  // Only count choices that still come up. The rest have no effect.
  const hidden = decisions.filter((d) => !real.get(d.id));
  const found = hidden.filter((d) => now.get(d.id)).length;
  const made = decisions.filter((d) => flipped.has(d.id) && now.get(d.id)).length;
  const events = moments.filter((m) => m.kind === "event" && (now.get(m.id) || real.get(m.id)));
  const different = events.filter((m) => now.get(m.id) !== real.get(m.id)).length;
  status.textContent = made
    ? `You changed ${made} ${made === 1 ? "decision" : "decisions"}. ${different} of ${events.length} events turned out differently.${found ? ` You found ${found} of ${hidden.length} hidden choices.` : ""}`
    : story.unchanged;
  reset.hidden = !flipped.size;
  shown = now;
  history.replaceState({ era: section?.id }, "", address(new URLSearchParams(location.search).has("era") ? section : undefined));
}

function fromAddress(): void {
  const ids = location.hash.slice(1).split(".");
  flipped = new Set(decisions.map((d) => d.id).filter((id) => ids.includes(id)));
  // A link without an era opens at the first change.
  const era = new URLSearchParams(location.search).get("era");
  section =
    sections?.find((s) => s.id === era) ??
    sections?.find((s) => momentsIn(story, s).some((m) => flipped.has(m.id))) ??
    sections?.[0];
  render();
}

reset.onclick = () => {
  flipped.clear();
  render();
  list.querySelector<HTMLElement>(".options button")?.focus({ preventScroll: true });
};

document.title = story === stories[0] ? document.title : `${story.name}: ${story.title}`;
document.querySelector("h1")!.textContent = story.title;
document.querySelector(".lead")!.textContent = story.lead;
document.getElementById("note")!.textContent = story.note;
reset.textContent = story.undo;
document.getElementById("stories")!.replaceChildren(
  ...stories.map((s) => {
    const a = h("a", "", s.name);
    a.href = s === stories[0] ? "history.html" : `history.html?story=${s.id}`;
    if (s === story) a.setAttribute("aria-current", "page");
    return a;
  }),
);
{
  // On a phone the stories are one long row, so bring the current one into view.
  const row = document.getElementById("stories")!;
  const current = row.querySelector<HTMLElement>("[aria-current]");
  if (current) row.scrollLeft = current.offsetLeft - (row.clientWidth - current.offsetWidth) / 2;
}
addEventListener("popstate", (e) => {
  // Going back moves between eras, and keeps the changes you have made since.
  const era = (e.state as { era?: string } | null)?.era;
  if (!era) return fromAddress();
  section = sections?.find((s) => s.id === era);
  render();
});
fromAddress();
