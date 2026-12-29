import { chats, lastDay, read } from "../src/chats.ts";
import type { Chat, Line, Shown } from "../src/chats.ts";
import { unfold } from "../src/history.ts";
import type { Decision } from "../src/history.ts";
import { stories } from "../src/stories.ts";
import { because, flippedInAddress, h, pageAddress } from "./shared.ts";

const story = stories[0]!;
const moments = story.moments;
const byId = (id: string) => document.getElementById(id)!;
const inks = ["#a3261c", "#1c5c3c", "#6b2a86", "#8a4500", "#1f4f9e", "#7a1f55"];

let flipped = flippedInAddress(moments);
let current: Chat | undefined;

const address = (chat: Chat | undefined) =>
  `chat.html${chat ? `?chat=${chat.id}` : ""}${flipped.size ? `#${[...flipped].join(".")}` : ""}`;
const wanted = () => chats.find((c) => c.id === new URLSearchParams(location.search).get("chat"));
const members = (chat: Chat) =>
  [...new Set(chat.parts.flatMap((p) => [p.ask ?? [], ...p.then, p.never ?? []].flat()).map(([who]) => who))].filter(Boolean);
const text = (shown: readonly Shown[]) => JSON.stringify(shown.map((s) => [s.ask, s.then]));
const real = unfold(moments, new Set());
const original = new Map(chats.map((c) => [c.id, text(read(c, moments, real))]));

function log(chat: Chat, lines: readonly Line[], arriving: boolean): HTMLElement {
  const people = members(chat);
  const list = h("ol", arriving ? "log arriving" : "log");
  lines.forEach(([who, said], i) => {
    const li = h("li", who ? "" : "notice");
    if (who) {
      const first = lines[i - 1]?.[0] !== who;
      li.classList.toggle("mine", who === chat.me);
      li.classList.toggle("first", first);
      const name = h("b", "", who);
      name.style.setProperty("--ink", inks[people.indexOf(who) % inks.length]!);
      if (first) li.append(name);
    }
    li.append(said);
    li.style.setProperty("--i", String(i));
    list.append(li);
  });
  return list;
}

function choice(d: Decision): HTMLElement {
  const button = (label: string, other: boolean) => {
    const b = h("button", "", label);
    b.type = "button";
    b.setAttribute("aria-pressed", String(flipped.has(d.id) === other));
    b.onclick = () => {
      if (flipped.has(d.id) === other) return;
      if (other) flipped.add(d.id);
      else flipped.delete(d.id);
      flipped = new Set(moments.filter((m) => flipped.has(m.id)).map((m) => m.id));
      history.replaceState(null, "", address(wanted()));
      render(d.id);
      document.querySelector<HTMLElement>(`[data-on="${d.id}"] [aria-pressed="true"]`)?.focus({ preventScroll: true });
    };
    return b;
  };
  const box = h("div", "choice", h("p", "", `${d.who} decides`), h("div", "", button(d.real.label, false), button(d.other.label, true)));
  box.setAttribute("role", "group");
  box.setAttribute("aria-label", `${d.who} decides`);
  return box;
}

function render(justChanged?: string): void {
  const timeline = unfold(moments, flipped);
  const end = lastDay(moments, timeline);
  const chat = (current = wanted() ?? chats[0]!);
  document.body.classList.toggle("reading", Boolean(wanted()));

  let rewritten = 0;
  byId("chats").querySelector("ol")!.replaceChildren(
    ...chats.map((c) => {
      const shown = read(c, moments, timeline);
      const last = shown.at(-1)?.then.at(-1);
      const changed = text(shown) !== original.get(c.id);
      if (changed) rewritten++;
      const year = moments.find((m) => m.id === c.parts[0]!.on)!.year;
      const a = h("a", "", h("b", "", c.name), h("span", "year", String(year)),
        h("span", "last", last ? `${last[0] ? `${last[0]}: ` : ""}${last[1]}` : "No messages"));
      if (changed) a.append(h("span", "rewritten", "Rewritten"));
      a.href = address(c);
      if (c === chat) a.setAttribute("aria-current", "page");
      a.onclick = (e) => {
        if (e.ctrlKey || e.metaKey || e.shiftKey) return;
        e.preventDefault();
        go(c);
      };
      return h("li", "", a);
    }),
  );

  byId("changes").querySelector("p")!.textContent = !flipped.size
    ? "This is history as it happened."
    : `You changed ${flipped.size === 1 ? "one decision" : `${flipped.size} decisions`}, which rewrote ${rewritten === 1 ? "one chat" : `${rewritten} of ${chats.length} chats`}.`;
  byId("reset").hidden = !flipped.size;
  (byId("back") as HTMLAnchorElement).href = address(undefined);
  (byId("to-timeline") as HTMLAnchorElement).href = pageAddress("history.html", story, flipped);

  byId("name").textContent = chat.name;
  byId("members").textContent = new Intl.ListFormat("en").format(members(chat));
  const parts = read(chat, moments, timeline).map((s) => {
    const m = moments.find((x) => x.id === s.on)!;
    const box = h("div", "", h("p", "day", m.when ?? String(m.year)));
    box.dataset["on"] = s.on;
    if (s.ask.length) box.append(log(chat, s.ask, false));
    if (m.kind === "decision" && s.came) box.append(choice(m));
    else if (s.changed) box.append(h("p", "why", because(moments, flipped, s.on)));
    box.append(log(chat, s.then, s.on === justChanged));
    return box;
  });
  if (!parts.length && end) {
    parts.push(h("div", "", h("p", "day", `Nobody has written anything, anywhere, since ${end.year}`), h("p", "why", because(moments, flipped, end.id))));
  }
  byId("log").replaceChildren(...parts);
}

function go(chat: Chat | undefined): void {
  history.pushState(null, "", address(chat));
  render();
  if (chat) {
    byId("name").focus({ preventScroll: true });
    // Show the chat from its start, just under the bar that sticks to the top.
    const top = byId("open").getBoundingClientRect().top - byId("changes").offsetHeight;
    if (top < 0) scrollBy(0, top);
  }
}

byId("lead").textContent = `A century of big moments, told as ${chats.length} group chats between the people who were there. Change what somebody decided, and every chat that depended on it is rewritten.`;
byId("back").onclick = (e) => {
  e.preventDefault();
  const from = current;
  go(undefined);
  document.querySelector<HTMLElement>(`#chats a[href*="chat=${from?.id}"]`)?.focus();
};
byId("reset").onclick = () => {
  flipped = new Set();
  history.replaceState(null, "", address(wanted()));
  render();
  byId("name").focus({ preventScroll: true });
};
const fromAddress = () => {
  flipped = flippedInAddress(moments);
  render();
};
addEventListener("popstate", fromAddress);
fromAddress();
// A link can open a chat far down the list, so bring its name into view.
const open = byId("chats").querySelector<HTMLElement>("[aria-current]");
if (open) byId("chats").scrollTop = open.offsetTop - byId("chats").clientHeight / 3;
