import { blame, unfold } from "../src/history.ts";
import type { Decision, Moment, Outcome } from "../src/history.ts";
import { moments } from "../src/moments.ts";

const list = document.getElementById("moments")!;
const status = document.querySelector<HTMLElement>("#summary p")!;
const reset = document.getElementById("reset") as HTMLButtonElement;
const decisions = moments.filter((m) => m.kind === "decision");
const real = unfold(moments, new Set());
let flipped = new Set<string>();
let shown = real;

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
  const was = real.get(m.id)!;
  const changed = now !== was;
  const classes = ["moment", m.kind];
  if (forked) classes.push("forked");
  if (changed) classes.push("changed");
  if (now !== shown.get(m.id)) classes.push("fresh");

  const body = h("div", "yours");
  body.append(h("span", "year", m.id === "today" ? "Today" : String(m.year)));
  if (m.kind === "decision" && now) body.append(h("p", "question", h("b", "", m.who), ` ${m.question}`), buttons(m));
  body.append(h("h2", "", now?.title ?? (m.kind === "decision" ? `${m.who} never faces this choice` : "This never happens")));
  if (now) body.append(h("p", "", now.text));
  if (changed && !(m.kind === "decision" && now)) {
    const causes = blame(moments, flipped, m.id).map((id) => {
      const d = choice(id);
      return `${d.who.replace(/^The /, "the ")} chose “${d.other.label}” in ${d.year}`;
    });
    body.append(h("p", "because", `Because ${and(causes)}.`));
  }
  const li = h("li", classes.join(" "));
  li.id = `moment-${m.id}`;
  if (forked) li.append(h("div", "was", h("span", "sr", "What really happened: "), was.title));
  li.append(body);
  return li;
}

function render(): void {
  const focus = document.activeElement?.id;
  const now = unfold(moments, flipped);
  let forked = false;
  list.replaceChildren(
    ...moments.map((m) => {
      const first = !forked && now.get(m.id) !== real.get(m.id);
      forked ||= first;
      const li = row(m, now.get(m.id)!, forked);
      if (first) {
        li.classList.add("fork");
        li.prepend(branch());
      }
      return li;
    }),
  );
  if (focus) document.getElementById(focus)?.focus({ preventScroll: true });

  // Only count choices that still come up. The rest have no effect.
  const made = decisions.filter((d) => flipped.has(d.id) && now.get(d.id)).length;
  const events = moments.filter((m) => m.kind === "event");
  const different = events.filter((m) => now.get(m.id) !== real.get(m.id)).length;
  status.textContent = made
    ? `You changed ${made} ${made === 1 ? "decision" : "decisions"}. ${different} of ${events.length} events turned out differently.`
    : "This is history as it happened.";
  reset.hidden = !flipped.size;
  shown = now;
  history.replaceState(null, "", flipped.size ? `#${[...flipped].join(".")}` : location.pathname + location.search);
}

function fromHash(): void {
  const ids = location.hash.slice(1).split(".");
  flipped = new Set(decisions.map((d) => d.id).filter((id) => ids.includes(id)));
  render();
}

reset.onclick = () => {
  flipped.clear();
  render();
  document.getElementById(`${decisions[0]!.id}-other`)?.focus({ preventScroll: true });
};
document.getElementById("recent")!.onclick = () => {
  const first = moments.find((m) => m.year >= 1990)!;
  document.getElementById(`moment-${first.id}`)!.scrollIntoView({
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
  });
};
addEventListener("hashchange", fromHash);
fromHash();
