import { layout } from "../src/layout.ts";
import type { Placed } from "../src/layout.ts";
import { showYear } from "../src/people.ts";
import type { Person } from "../src/people.ts";

const LANE = 19;
const AXIS = 30;
const MIN_ZOOM = 0.12; // px per year
const MAX_ZOOM = 40;
const YOU = "you";
const FIRST_YEAR = -3200;
const FONT = '500 14px "Alegreya Sans", sans-serif';
const FONT_CHAIN = '700 15px "Alegreya Sans", sans-serif';

export class Timeline {
  onPick: (p: Person) => void = () => {};
  onHover: (p: Person | null, x: number, y: number) => void = () => {};

  readonly #canvas: HTMLCanvasElement;
  readonly #ctx: CanvasRenderingContext2D;
  readonly #people: readonly Person[];
  readonly #lastYear: number;
  readonly #widths = new Map<string, number>();
  readonly #layouts = new Map<number, Placed[]>();
  #chain: readonly Person[] = [];
  #born = 2000;
  #zoom = 0.5;
  #left = 0; // year at the left edge
  #width = 0;
  #height = 0;
  #queued = false;
  #hover: Person | null = null;
  #flight = 0;

  constructor(canvas: HTMLCanvasElement, people: readonly Person[], lastYear: number) {
    this.#canvas = canvas;
    this.#ctx = canvas.getContext("2d")!;
    this.#people = people;
    this.#lastYear = lastYear;
    this.#listen();
    new ResizeObserver(() => this.#resize()).observe(canvas);
    this.#resize();
  }

  /** Label widths were measured with a fallback font until the real one loads. */
  remeasure(): void {
    this.#widths.clear();
    this.#invalidate();
  }

  setChain(chain: readonly Person[], born: number): void {
    this.#chain = chain;
    this.#born = born;
    this.#hover = null;
    this.onHover(null, 0, 0);
    this.#invalidate();
  }

  /** Glide until the whole chain is in view. */
  fit(animate = true): void {
    const from = this.#chain.at(-1)?.birth ?? this.#born - 300;
    const pad = 30;
    const zoom = this.#clampZoom((this.#width - pad * 2) / Math.max(this.#lastYear - from, 40));
    this.#flyTo(from - pad / zoom, zoom, animate);
  }

  zoomBy(factor: number, x = this.#width / 2): void {
    this.#flight++;
    const year = this.#left + x / this.#zoom;
    this.#zoom = this.#clampZoom(this.#zoom * factor);
    this.#left = year - x / this.#zoom;
    this.#moved();
  }

  #pan(px: number): void {
    this.#flight++;
    this.#left -= px / this.#zoom;
    this.#moved();
  }

  #clampZoom = (z: number) => Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, z));

  #moved(): void {
    const view = this.#width / this.#zoom;
    this.#left = Math.min(this.#lastYear + view * 0.2 - view * 0.5, Math.max(FIRST_YEAR - view * 0.5, this.#left));
    this.#draw();
  }

  #flyTo(left: number, zoom: number, animate: boolean): void {
    const flight = ++this.#flight;
    const land = () => {
      this.#left = left;
      this.#zoom = zoom;
      this.#draw();
    };
    if (!animate || matchMedia("(prefers-reduced-motion: reduce)").matches) return land();
    // Interpolate the right edge and log zoom, so far-off targets do not swoop.
    const [z0, r0] = [this.#zoom, this.#left + this.#width / this.#zoom];
    const r1 = left + this.#width / zoom;
    const start = performance.now();
    const frame = (now: number) => {
      if (flight !== this.#flight) return;
      const t = Math.min(1, Math.max(0, (now - start) / 900));
      if (t === 1) return land();
      const e = 1 - (1 - t) ** 3;
      this.#zoom = z0 * (zoom / z0) ** e;
      this.#left = r0 + (r1 - r0) * e - this.#width / this.#zoom;
      this.#draw();
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }

  #resize(): void {
    const { clientWidth: w, clientHeight: h } = this.#canvas;
    if (w === this.#width && h === this.#height) return;
    [this.#width, this.#height] = [w, h];
    this.#canvas.width = w * devicePixelRatio;
    this.#canvas.height = h * devicePixelRatio;
    this.#invalidate();
  }

  #invalidate(): void {
    this.#layouts.clear();
    this.#draw();
  }

  #label(p: Person): number {
    let w = this.#widths.get(p.id);
    if (w === undefined) {
      this.#ctx.font = FONT_CHAIN; // the wider of the two
      this.#widths.set(p.id, (w = this.#ctx.measureText(p.name).width + 8));
    }
    return w;
  }

  /** Layouts are made for zoom steps of a quarter octave, then reused while panning. */
  #placed(): Placed[] {
    const step = Math.floor(Math.log2(this.#zoom) * 4);
    let placed = this.#layouts.get(step);
    if (!placed) {
      const lanes = Math.max(4, Math.floor((this.#height - AXIS) / LANE));
      // The chain steps down from its oldest member towards you, bottom right.
      const n = this.#chain.length;
      const stride = Math.max(1, Math.floor((lanes - 2) / Math.max(n, 1)));
      const fixed = this.#chain.toReversed().map((person, i) => ({ person, lane: (i * stride) % (lanes - 1) }));
      const pxPerYear = 2 ** (step / 4);
      if (n) {
        // Keep the corner clear for you and your label.
        const you = { id: YOU, name: "You", about: "", birth: this.#born - 45 / pxPerYear, death: this.#lastYear + 100, links: 0, exact: true };
        fixed.push({ person: you, lane: lanes - 1 });
      }
      placed = layout(this.#people, fixed, lanes, pxPerYear, (p) => this.#label(p)).filter((p) => p.person.id !== YOU);
      this.#layouts.set(step, placed);
    }
    return placed;
  }

  #x = (year: number) => (year - this.#left) * this.#zoom;

  #draw(): void {
    if (this.#queued) return;
    this.#queued = true;
    requestAnimationFrame(() => {
      this.#queued = false;
      this.#paint();
    });
  }

  #paint(): void {
    const c = this.#ctx;
    c.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
    c.clearRect(0, 0, this.#width, this.#height);
    c.textBaseline = "middle";
    this.#paintAxis();

    const chain = new Set(this.#chain.map((p) => p.id));
    const placed = this.#placed();
    const onScreen = placed.filter(({ person: p }) => {
      const x = this.#x(p.birth);
      return x < this.#width && Math.max(this.#x(p.death), x + this.#label(p)) > 0;
    });
    const lanes = new Map(placed.slice(0, this.#chain.length).map((p) => [p.person.id, p.lane]));
    this.#links(lanes);
    c.font = FONT;
    for (const { person, lane } of onScreen) if (!chain.has(person.id)) this.#bar(person, lane, false);

    c.font = FONT_CHAIN;
    for (const p of this.#chain) this.#bar(p, lanes.get(p.id)!, true);
  }

  #bar(p: Person, lane: number, linked: boolean): void {
    const c = this.#ctx;
    const [x, y] = [this.#x(p.birth), lane * LANE + 3];
    const w = Math.max(3, (p.death - p.birth) * this.#zoom);
    c.fillStyle = linked ? "#ffb3a1" : p === this.#hover ? "#5b9489" : "#2c625b";
    c.fillRect(x, y, w, LANE - 4);
    // Keep the name in view while any of the life is.
    const tx = Math.max(x, Math.min(0, x + w - this.#label(p))) + 4;
    const inside = tx - x + this.#label(p) - 4 <= w;
    c.fillStyle = linked ? (inside ? "#163b38" : "#ffd9cf") : p === this.#hover ? "#ffffff" : "#a9c7bf";
    if (linked && !inside && w > 8) {
      // Dark where the name crosses its bar, light where it runs past the end.
      for (const [colour, from, to] of [["#163b38", x, x + w], ["#ffd9cf", x + w, x + w + 400]] as const) {
        c.save();
        c.beginPath();
        c.rect(from, y, to - from, LANE);
        c.clip();
        c.fillStyle = colour;
        c.fillText(p.name, tx, y + LANE / 2 - 1.5);
        c.restore();
      }
      return;
    }
    c.fillText(p.name, tx, y + LANE / 2 - 1.5);
  }

  /** A vertical line in the middle of the years each pair shared. */
  #links(lanes: ReadonlyMap<string, number>): void {
    const c = this.#ctx;
    const you = (Math.max(4, Math.floor((this.#height - AXIS) / LANE)) - 1) * LANE;
    c.font = FONT_CHAIN;
    c.strokeStyle = "#ffb3a1";
    c.lineWidth = 2;
    c.beginPath();
    this.#chain.forEach((elder, i) => {
      const younger = this.#chain[i - 1];
      const x = this.#x(((younger?.birth ?? this.#born) + Math.min(elder.death, younger?.death ?? Infinity)) / 2);
      c.moveTo(x, lanes.get(elder.id)! * LANE + LANE / 2);
      c.lineTo(x, younger ? lanes.get(younger.id)! * LANE + LANE / 2 : you + LANE / 2);
    });
    c.stroke();
    if (!this.#chain.length) return;
    const x = this.#x(this.#born);
    c.fillStyle = "#eef5f0";
    c.fillRect(x, you + 3, Math.max(4, (this.#lastYear - this.#born) * this.#zoom), LANE - 4);
    c.textAlign = "right";
    c.fillText("You", x - 6, you + LANE / 2 + 1.5);
    c.textAlign = "left";
  }

  #paintAxis(): void {
    const c = this.#ctx;
    const step = [1, 5, 10, 25, 50, 100, 250, 500, 1000].find((s) => s * this.#zoom >= 80) ?? 1000;
    c.font = FONT;
    c.textAlign = "center";
    const end = this.#left + this.#width / this.#zoom;
    for (let mark = Math.floor(this.#left / step) * step; mark <= end; mark += step) {
      // Round BCE years are off by one in astronomical counting, which has a year 0.
      const year = mark < 0 ? mark + 1 : mark === 0 ? 1 : mark;
      if (year > this.#lastYear) break;
      const x = Math.round(this.#x(year));
      c.fillStyle = "#24544f";
      c.fillRect(x, 0, 1, this.#height - AXIS + 4);
      c.fillStyle = "#a9c7bf";
      c.fillText(showYear(year), x, this.#height - AXIS / 2);
    }
    c.textAlign = "left";
  }

  #at(x: number, y: number): Person | null {
    const lane = Math.floor(y / LANE);
    const hit = this.#placed().find(({ person: p, lane: l }) => {
      const from = this.#x(p.birth);
      return l === lane && x >= from && x <= Math.max(this.#x(p.death), from + this.#label(p));
    });
    return hit?.person ?? null;
  }

  #listen(): void {
    const el = this.#canvas;
    const pointers = new Map<number, number>();
    let travelled = 0;
    const hover = (p: Person | null, x = 0, y = 0) => {
      if (p !== this.#hover) {
        this.#hover = p;
        this.#draw();
      }
      this.onHover(p, x, y);
    };

    el.addEventListener("wheel", (e) => {
      e.preventDefault();
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) this.#pan(-e.deltaX);
      else this.zoomBy(Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.002)), e.offsetX);
    }, { passive: false });

    el.addEventListener("pointerdown", (e) => {
      el.setPointerCapture(e.pointerId);
      pointers.set(e.pointerId, e.offsetX);
      travelled = pointers.size > 1 ? Infinity : 0;
    });
    el.addEventListener("pointermove", (e) => {
      const before = pointers.get(e.pointerId);
      if (before === undefined) return hover(this.#at(e.offsetX, e.offsetY), e.offsetX, e.offsetY);
      const other = [...pointers].find(([id]) => id !== e.pointerId)?.[1];
      pointers.set(e.pointerId, e.offsetX);
      const dx = e.offsetX - before;
      travelled += Math.abs(dx);
      if (other === undefined) this.#pan(dx);
      else {
        const spread = Math.max(20, Math.abs(before - other));
        this.zoomBy(Math.max(20, Math.abs(e.offsetX - other)) / spread, other);
      }
      if (travelled > 5) hover(null);
    });
    const release = (e: PointerEvent) => pointers.delete(e.pointerId);
    el.addEventListener("pointerup", (e) => {
      release(e);
      const p = travelled <= 5 ? this.#at(e.offsetX, e.offsetY) : null;
      if (p) this.onPick(p);
    });
    el.addEventListener("pointercancel", release);
    el.addEventListener("pointerleave", () => hover(null));

    el.addEventListener("keydown", (e) => {
      const act = {
        ArrowLeft: () => this.#pan(80),
        ArrowRight: () => this.#pan(-80),
        "+": () => this.zoomBy(1.3),
        "=": () => this.zoomBy(1.3),
        "-": () => this.zoomBy(1 / 1.3),
        "0": () => this.fit(),
      }[e.key];
      if (!act || e.ctrlKey || e.metaKey) return;
      e.preventDefault();
      act();
    });
  }
}
