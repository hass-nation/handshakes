import { blame } from "../src/history.ts";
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

/** The decisions named in the address, in order. */
export function flippedInAddress(moments: readonly Moment[]): Set<string> {
  const ids = location.hash.slice(1).split(".");
  return new Set(moments.filter((m) => m.kind === "decision" && ids.includes(m.id)).map((m) => m.id));
}

/** Another page about the same story, with the same changes. */
export function pageAddress(page: string, story: Story, flipped: ReadonlySet<string>): string {
  return `${page}${story === stories[0] ? "" : `?story=${story.id}`}${flipped.size ? `#${[...flipped].join(".")}` : ""}`;
}

export function storyMenu(page: string, current: Story): void {
  const row = document.getElementById("stories")!;
  row.replaceChildren(
    ...stories.map((s) => {
      const a = h("a", "", s.name);
      a.href = pageAddress(page, s, new Set());
      if (s === current) a.setAttribute("aria-current", "page");
      return a;
    }),
  );
  // On a phone the stories are one long row, so bring the current one into view.
  const pill = row.querySelector<HTMLElement>("[aria-current]");
  if (pill) row.scrollLeft = pill.offsetLeft - (row.clientWidth - pill.offsetWidth) / 2;
}

const smallWord = /^(Season|Series|Before|The|That|In|On|Opening|Years|Five|Eight|First|Third|Fourth|Fifth|Sixth|Seventh)\b/;

/** Which of your choices made a moment turn out differently, in a sentence. */
export function because(moments: readonly Moment[], flipped: ReadonlySet<string>, id: string): string {
  // Explain why a new choice came up, not what you then chose.
  const others = new Set([...flipped].filter((x) => x !== id));
  const causes = blame(moments, others, id).map((x) => {
    const d = moments.find((m): m is Decision => m.id === x)!;
    const when = d.when ? `(${d.when.replace(smallWord, (word) => word.toLowerCase())})` : `in ${d.year}`;
    return `${d.who.replace(/^The /, "the ")} chose “${d.other.label}” ${when}`;
  });
  return `Because ${new Intl.ListFormat("en").format(causes)}.`;
}
