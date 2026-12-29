import { answer, asks, blame, choices, picked } from "../src/history.ts";
import type { Decision, Moment } from "../src/history.ts";
import { stories } from "../src/stories.ts";
import type { Story } from "../src/stories.ts";

export function h<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className: string,
  ...children: (Node | string)[]
): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (className) e.className = className;
  e.append(...children);
  return e;
}

export function wantedStory(): Story {
  const wanted = new URLSearchParams(location.search).get("story");
  return stories.find((s) => s.id === wanted) ?? stories[0]!;
}

/** The changed answers named in the address, in order. */
export function flippedInAddress(moments: readonly Moment[]): Set<string> {
  return inOrder(moments, new Set(decodeURIComponent(location.hash.slice(1)).split(".")));
}

/** Changed answers in the order that they come up, without any that do not exist. */
export function inOrder(moments: readonly Moment[], flipped: ReadonlySet<string>): Set<string> {
  return new Set(
    moments.flatMap((m) => {
      const index = m.kind === "decision" ? picked(m, flipped) : 0;
      return index ? [answer(m.id, index)] : [];
    }),
  );
}

/** A button for each answer to a decision, with the current one pressed. */
export function answers(d: Decision, flipped: ReadonlySet<string>, choose: (index: number) => void): HTMLButtonElement[] {
  return choices(d).map((o, i) => {
    const b = h("button", "", o.label);
    b.type = "button";
    b.id = `${d.id}-${i}`;
    b.setAttribute("aria-pressed", String(picked(d, flipped) === i));
    b.onclick = () => choose(i);
    return b;
  });
}

/** Another page about the same story, with the same changes. */
export function pageAddress(page: string, story: Story, flipped: ReadonlySet<string>): string {
  return `${page}${story === stories[0] ? "" : `?story=${story.id}`}${flipped.size ? `#${[...flipped].join(".")}` : ""}`;
}

/** Points the links at the top of the page to the same story, with the same changes. */
export function carry(story: Story, flipped: ReadonlySet<string>): void {
  const point = (id: string, href: string) => ((document.getElementById(id) as HTMLAnchorElement).href = href);
  point("to-timeline", pageAddress("history.html", story, flipped));
  point("to-map", pageAddress("butterfly.html", story, flipped));
  // The group chats are only about real history.
  point("to-chats", pageAddress("chat.html", stories[0]!, story === stories[0] ? flipped : new Set()));
}

export function storyMenu(current: Story): void {
  const select = document.getElementById("story") as HTMLSelectElement;
  select.replaceChildren(
    ...stories.map((s) => {
      const option = h("option", "", s.name);
      option.value = s.id;
      option.selected = s === current;
      return option;
    }),
  );
  select.onchange = () => {
    location.href = pageAddress("history.html", stories.find((s) => s.id === select.value)!, new Set());
  };
}

const smallWord = /^(Season|Series|Before|The|That|In|On|Opening|Years|Five|Eight|First|Third|Fourth|Fifth|Sixth|Seventh)\b/;

/** Which of your choices made a moment turn out differently, in a sentence. */
export function because(moments: readonly Moment[], flipped: ReadonlySet<string>, id: string): string {
  // Explain why a new choice came up, not what you then chose.
  const others = new Set([...flipped].filter((x) => asks(x) !== id));
  const causes = blame(moments, others, id).map((x) => {
    const d = moments.find((m): m is Decision => m.id === asks(x))!;
    const when = d.when ? `(${d.when.replace(smallWord, (word) => word.toLowerCase())})` : `in ${d.year}`;
    return `${d.who.replace(/^The /, "the ")} chose “${choices(d)[picked(d, flipped)]!.label}” ${when}`;
  });
  return `Because ${new Intl.ListFormat("en").format(causes)}.`;
}
