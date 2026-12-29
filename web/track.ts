/** A small map of a story: the original line, yours where it splits off, and a twig for each branch. */
export interface Stop {
  readonly id: string;
  readonly name: string;
  readonly decision: boolean;
  readonly changed: boolean;
  readonly fresh: boolean;
  /** 0 on the main line, 1 in a branch, 2 in a branch of that. */
  readonly depth: number;
}

interface Track {
  readonly stops: readonly Stop[];
  /** Whether anything has changed by the end of this part. */
  readonly changed: boolean;
  /** Whether the lines split in this part, and not before it. */
  readonly split: boolean;
  readonly deepest: number;
}

const width = 1000;
const top = 14;
const yours = 40;
const twig = 20;
/** Room before the first dot, for a line that splits there. */
const margin = 34;

function s(tag: string, attributes: Record<string, string | number>, ...children: Node[]): SVGElement {
  const e = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [name, value] of Object.entries(attributes)) e.setAttribute(name, String(value));
  e.append(...children);
  return e;
}

const line = (d: string, name: string): SVGElement => s("path", { d, class: name, pathLength: 1 });

/** Everything here is also in the list below it, so it is hidden from screen readers. */
export function drawTrack({ stops, changed, split, deepest }: Track): SVGElement {
  // Drawn at the size it is shown, so that the dots stay round.
  const wide = Math.min(document.getElementById("track")!.clientWidth || width, 1600);
  const main = stops.filter((x) => !x.depth);
  const gap = (wide - margin - 10) / Math.max(main.length - 1, 1);
  const reach = Math.min(gap * 0.3, 16);
  const height = changed ? yours + twig * deepest + 10 : top + 14;
  const svg = s("svg", { viewBox: `0 0 ${wide} ${height}`, height, "aria-hidden": "true" });

  const first = main.findIndex((x) => x.changed);
  const forkAt = split ? margin + gap * first : -1;
  svg.append(line(`M0 ${top}H${wide}`, changed ? "before" : ""));
  if (changed) {
    const from = Math.max(forkAt - Math.min(gap, 60), 0);
    svg.append(split ? line(`M${from} ${top}C${(from + forkAt) / 2} ${top} ${(from + forkAt) / 2} ${yours} ${forkAt} ${yours}H${wide}`, "d0") : line(`M0 ${yours}H${wide}`, "d0"));
  }

  const dots: SVGElement[] = [];
  let column = -1;
  const columns = stops.map((x) => (x.depth ? column : ++column));
  for (const [i, x] of stops.entries()) {
    const column = columns[i]!;
    const onYours = changed && (!split || column >= first);
    const cx = margin + gap * column + reach * x.depth;
    const cy = onYours ? yours + twig * x.depth : top;
    if (x.depth) {
      // A branch runs on beside your line, until another one takes its place.
      const next = stops.findIndex((y, j) => j > i && y.depth === x.depth);
      const end = next < 0 ? wide : margin + gap * columns[next]! + reach * x.depth - 14;
      const path = `M${cx - reach} ${cy - twig}C${cx - reach} ${cy - twig / 3} ${cx} ${cy - twig / 1.5} ${cx} ${cy}H${Math.max(end, cx)}`;
      svg.append(line(path, `d${x.depth}${x.fresh ? " fresh" : ""}`));
      const light = line(path, "runner");
      // The same speed on every line, however long it is.
      light.style.animationDuration = `${(1.2 + (end - cx) / 140).toFixed(2)}s`;
      svg.append(light);
    }
    const title = s("title", {});
    title.textContent = x.name;
    const dot = s("g", { "data-to": `moment-${x.id}`, class: x.depth || (onYours && x.changed) ? `d${x.depth}` : "" },
      title,
      s("circle", { cx, cy, r: 11, class: "halo" }),
      x.decision ? s("circle", { cx, cy, r: 5, class: "ring" }) : s("circle", { cx, cy, r: 3.5, class: "dot" }),
      s("circle", { cx, cy, r: Math.max(8, Math.min(gap / 2, 11)), class: "hit" }));
    dot.onclick = () => document.getElementById(`moment-${x.id}`)?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    dots.push(dot);
  }
  svg.append(...dots);
  return svg;
}
