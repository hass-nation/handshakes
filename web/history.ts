import { choices, pick, picked, unfold } from "../src/history.ts";
import type { Decision, Moment, Outcome } from "../src/history.ts";
import { momentsIn, stories, trunk } from "../src/stories.ts";
import type { Section } from "../src/stories.ts";
import { drawTrack } from "./track.ts";
import { answers, because, carry, flippedInAddress, h, storyMenu, wantedStory } from "./shared.ts";

const story = wantedStory();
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
const outcome = document.getElementById("outcome")!;
const track = document.getElementById("track")!;

/** How many timelines deep a moment is: 0 on the main line, 1 in a branch, 2 in a branch of that. */
const depths = new Map<string, number>();
for (const m of moments) depths.set(m.id, m.kind === "decision" && m.from ? depths.get(m.from.id)! + 1 : 0);
const deepest = Math.max(...depths.values());

/** The curve where one timeline leaves another. */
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

function choose(d: Decision, index: number): void {
  const place = () => document.getElementById(`${d.id}-${index}`)!.getBoundingClientRect().top;
  const before = place();
  flipped = pick(flipped, d, index);
  render();
  // What you pressed stays where it was, however much the page above it grew.
  scrollBy({ top: place() - before, behavior: "instant" });
}

/** The answers to a decision, with what came of it under the one that was given. */
function paths(d: Decision, now: Outcome): HTMLElement {
  const given = picked(d, flipped);
  return h("div", "paths", ...answers(d, flipped, (index) => choose(d, index)).map((button, i) => {
    if (!i && real.get(d.id)) button.append(" ", h("span", "", story === stories[0] ? "What really happened" : "In the original"));
    return i === given ? h("div", "path given", button, h("h2", "", now.title), h("p", "", now.text)) : h("div", "path", button);
  }));
}

function row(m: Moment, now: Outcome | null, forked: boolean): HTMLLIElement {
  const was = real.get(m.id);
  const changed = now !== was;
  const classes = ["moment", m.kind];
  const from = m.kind === "decision" ? m.from : undefined;
  if (from) classes.push("offshoot");
  if (forked) classes.push("forked");
  if (changed) classes.push("changed");
  if (now !== shown.get(m.id)) classes.push("fresh");

  const body = h("div", "yours");
  body.append(h("span", "year", m.when ?? String(m.year)));
  if (from) {
    const parent = decisions.find((d) => d.id === from.id)!;
    body.append(h("p", "secret", `Only because ${parent.who.replace(/^The /, "the ")} chose “${choices(parent)[from.index]!.label}”`));
  } else if (m.kind === "decision" && now && !was) body.append(h("p", "secret", "A choice the original never had"));
  if (m.kind === "decision" && now) body.append(h("p", "question", h("b", "", m.who), ` ${m.question}`), paths(m, now));
  else {
    body.append(h("h2", "", now?.title ?? (m.kind === "decision" ? `${m.who} never faces this choice` : "This never happens")));
    if (now) body.append(h("p", "", now.text));
  }
  if (m.kind === "decision" && now && m.credit) {
    const link = h("a", "", m.credit.title);
    link.href = m.credit.url;
    body.append(h("p", "credit", "Inspired by ", link, `, fan fiction by ${m.credit.author}`));
  }
  // A decision you changed yourself needs no explanation. One that is new does.
  if (changed && !from && !(m.kind === "decision" && now && was)) {
    body.append(h("p", "because", because(moments, flipped, m.id)));
  }
  const li = h("li", classes.join(" "));
  li.id = `moment-${m.id}`;
  li.dataset.depth = String(depths.get(m.id));
  if (from) li.append(branch());
  else if (forked) li.append(h("div", "was", h("span", "", `${story.original} `), was?.title ?? "Never came up"));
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

/** Beside the timeline on a wide screen: how it all ends, and what else you changed. */
function renderOutcome(now: ReadonlyMap<string, Outcome | null>): void {
  const last = moments.at(-1)!;
  const [end, was] = [now.get(last.id), real.get(last.id)];
  const others = moments.filter((m) => m.kind === "event" && m !== last && now.get(m.id) && now.get(m.id) !== real.get(m.id));
  outcome.classList.toggle("changed", end !== was);
  outcome.replaceChildren(
    h("p", "", story === stories[0] ? "Where it leads" : "How it ends"),
    h("h2", "", end?.title ?? "This never happens"),
    h("p", "", end?.text ?? ""),
  );
  if (end !== was && was) outcome.append(h("p", "before", `${story.original}${was.title}`));
  if (!flipped.size) outcome.append(h("p", "before", "Change an answer, and watch whether this changes too."));
  if (!others.length) return;
  const most = 7;
  outcome.append(h("h3", "", "Also different"), h("ul", "", ...others.slice(0, most).map((m) => {
    const link = h("a", "", now.get(m.id)!.title);
    link.href = `#moment-${m.id}`;
    link.onclick = (e) => {
      e.preventDefault();
      const s = sections?.find((x) => momentsIn(story, x).includes(m));
      if (s && s !== section) open(s);
      document.getElementById(`moment-${m.id}`)?.scrollIntoView();
    };
    return h("li", "", h("span", "year", `${m.when ?? m.year} `), link);
  })));
  if (others.length > most) outcome.append(h("p", "before", `And ${others.length - most} more.`));
}

/** The eras on a small timeline of their own, showing how far your changes reach. */
function renderSections(now: ReadonlyMap<string, Outcome | null>): void {
  if (!sections || !section) return;
  const changes = (s: Section) => trunk(momentsIn(story, s)).filter((m) => now.get(m.id) !== real.get(m.id)).length;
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
  let split = false;
  const visible = new Set(momentsIn(story, section));
  list.replaceChildren(
    // Choices the original never had stay hidden until something brings them up.
    ...moments.filter((m) => now.get(m.id) || real.get(m.id)).map((m) => {
      const first = !forked && now.get(m.id) !== real.get(m.id);
      forked ||= first;
      if (first && visible.has(m)) split = true;
      const li = row(m, now.get(m.id) ?? null, forked);
      if (first) {
        li.classList.add("fork");
        li.prepend(branch());
      }
      return visible.has(m) ? li : "";
    }),
  );
  track.replaceChildren(drawTrack({
    stops: moments.filter((m) => visible.has(m) && (now.get(m.id) || real.get(m.id))).map((m) => ({
      id: m.id,
      name: now.get(m.id)?.title ?? "This never happens",
      decision: m.kind === "decision",
      changed: now.get(m.id) !== real.get(m.id),
      fresh: now.get(m.id) !== shown.get(m.id),
      depth: depths.get(m.id)!,
    })),
    changed: forked && flipped.size > 0,
    split,
    deepest,
  }));
  mark();
  renderOutcome(now);
  renderSections(now);
  if (focus) document.getElementById(focus)?.focus({ preventScroll: true });

  // Only count choices that still come up. The rest have no effect.
  const hidden = decisions.filter((d) => !real.get(d.id));
  const found = hidden.filter((d) => now.get(d.id)).length;
  const made = decisions.filter((d) => picked(d, flipped) && now.get(d.id)).length;
  const events = moments.filter((m) => m.kind === "event" && (now.get(m.id) || real.get(m.id)));
  const different = events.filter((m) => now.get(m.id) !== real.get(m.id)).length;
  const news = h("span", "", found ? ` ${found} of ${hidden.length} new choices found.` : "");
  status.replaceChildren(made
    ? `${made} ${made === 1 ? "decision" : "decisions"} changed. ${different} of ${events.length} events different.`
    : story.unchanged, made ? news : "");
  reset.hidden = !flipped.size;
  shown = now;
  carry(story, flipped);
  history.replaceState({ era: section?.id }, "", address(new URLSearchParams(location.search).has("era") ? section : undefined));
}

/** Shows on the small map which moment you are reading. */
function mark(): void {
  const top = document.getElementById("summary")!.getBoundingClientRect().bottom + 80;
  const rows = [...list.children] as HTMLElement[];
  const here = rows.findLast((li) => li.getBoundingClientRect().top <= top);
  for (const stop of track.querySelectorAll<SVGElement>("[data-to]")) stop.classList.toggle("here", stop.dataset.to === here?.id);
}

function fromAddress(): void {
  flipped = flippedInAddress(moments);
  // A link without an era opens at the first change.
  const era = new URLSearchParams(location.search).get("era");
  section =
    sections?.find((s) => s.id === era) ??
    sections?.find((s) => momentsIn(story, s).some((m) => m.kind === "decision" && picked(m, flipped))) ??
    sections?.[0];
  render();
}

reset.onclick = () => {
  flipped.clear();
  render();
  list.querySelector<HTMLElement>(".paths button")?.focus({ preventScroll: true });
};

document.title = story === stories[0] ? document.title : `${story.name}: ${story.title}`;
document.querySelector("h1")!.textContent = story.title;
document.querySelector(".lead")!.textContent = story.lead;
document.getElementById("note")!.textContent = story.note;
reset.textContent = story.undo;
storyMenu(story);
document.getElementById("solve")!.hidden = story.id !== "mentalist";
addEventListener("scroll", mark, { passive: true });
addEventListener("resize", render);
addEventListener("popstate", (e) => {
  // Going back moves between eras, and keeps the changes you have made since.
  const era = (e.state as { era?: string } | null)?.era;
  if (!era) return fromAddress();
  section = sections?.find((s) => s.id === era);
  render();
});
fromAddress();
