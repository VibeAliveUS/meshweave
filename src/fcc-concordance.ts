/*
 * FCC "concordance": every SpaceX ECFS filing as a small cell (oldest top-left), with squiggly loops
 * between related filings, like a Bible cross-reference arc diagram. Data: public/data/fcc-concordance.json
 * from scripts/fcc-concordance.mjs (pruned loops plus every filing's full connection lists).
 *
 * - The loops are drawn once into an offscreen layer and blitted; the layer is rebuilt only when the
 *   width or pixel ratio changes.
 * - Cell size follows each filing's strong links (same docket + same group), square-root scale.
 * - Timeline: play sweeps through the filings in date order (~12 s), looping until paused, drawing only the newly revealed
 *   loops and cells into two accumulation layers each frame; scrub, pause, jump to today. With
 *   prefers-reduced-motion it steps a year at a time instead.
 * - A tap on a cell (block) dims the layer and draws just that filing's loops; the readout lists all its
 *   associations (same docket, same group, shared secondary docket / band / topic, same day). In the S page a
 *   cell tap also opens the focused view: only the matrix on top and that readout below.
 */
import { publicUrl } from "./public-url";
import { associations, clearViewDelta, densitySizes, loopsByReveal, nextStop, revealCount, sweepIndex, yearStops } from "./fcc-concordance-math";

type Node = { id: string; date: string; title: string; dockets: string[]; bucket: string };
type LoopT = [number, number, 0 | 1 | 2];
type Data = {
  generatedAt: string;
  nodes: Node[];
  loops: LoopT[];
  links: [number[], number[], [number, number][]][];
  reasons: string[];
  counts: { nodes: number; unpruned: { total: number; sameDocket: number; sameGroup: number; loose: number }; pruned: { total: number; sameDocket: number; sameGroup: number; loose: number } };
};

const COLOR: Record<string, string> = {
  d2c: "#6fd3ff",
  launch: "#ff9a5c",
  intl: "#b59cff",
  transfer: "#ffd36a",
  ghzmid: "#5fe0a8",
  debris: "#c9c3a8",
  unknown: "#6e6e74",
};
const LABEL: Record<string, string> = {
  d2c: "Satellite-to-phone",
  launch: "Launch spectrum",
  intl: "International coordination",
  transfer: "Third-party transfers",
  ghzmid: "12 GHz & mid-band spectrum",
  debris: "Orbital debris",
  unknown: "Unknown",
};
const LOOSE = "#cfc9bb";
const BG = "#050506";
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const TOUCH = 22; // 44pt touch target radius
const SHOW = 6; // connections listed before "Show all"
const SWEEP_MS = 12000;
const STEP_MS = 900; // reduced motion: one year per step
const LOOP_HOLD_MS = 900; // playback loops: the full set holds this long, then the sweep restarts from the start
const MIN_CELL = 5;
const STYLE = [
  { w: 1.6, a: 0.55 },
  { w: 1.0, a: 0.4 },
  { w: 0.6, a: 0.22 },
];
const ICON = {
  play: `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3.2v9.6L12.6 8z" fill="currentColor"/></svg>`,
  pause: `<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="4" y="3.5" width="2.6" height="9" rx="0.8" fill="currentColor"/><rect x="9.4" y="3.5" width="2.6" height="9" rx="0.8" fill="currentColor"/></svg>`,
};

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const niceDate = (d: string) => {
  const [y, m, day] = d.split("-");
  return `${MONTHS[Number(m) - 1]} ${Number(day)}, ${y}`;
};
const url = (id: string) => `https://www.fcc.gov/ecfs/document/${encodeURIComponent(id)}/1`;
const reducedMotion = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

type Layout = { w: number; h: number; dpr: number; cols: number; px: number; py: number; cell: number; x0: number; y0: number };
type YearLabel = { i: number; x: number; y: number; text: string; w: number };

function layoutFor(w: number, n: number, dpr: number): Layout {
  const padX = 6;
  const cols = Math.max(12, Math.floor((w - padX * 2) / 18));
  const px = (w - padX * 2) / cols;
  const cell = Math.max(8, Math.min(13, px - 5)); // the largest cell; density sizes run MIN_CELL..cell
  const py = cell + 15; // room under each row for a year label
  const top = 34; // headroom so loops above the first row stay on the canvas
  const rows = Math.ceil(n / cols);
  const y0 = top + cell / 2;
  const bottom = y0 + (rows - 1) * py + cell / 2 + 15;
  return { w, h: Math.ceil(bottom + 30), dpr, cols, px, py, cell, x0: padX + px / 2, y0 };
}

function rng(seed: number): () => number {
  let s = seed >>> 0 || 1;
  return () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296;
}

function sizedCanvas(l: Layout): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement("canvas");
  c.width = Math.round(l.w * l.dpr);
  c.height = Math.round(l.h * l.dpr);
  const x = c.getContext("2d")!;
  x.scale(l.dpr, l.dpr);
  x.lineCap = "round";
  return [c, x];
}

/** Nearest scrolling ancestor (the info panel), or the document. */
function scroller(el: HTMLElement): HTMLElement {
  for (let e: HTMLElement | null = el.parentElement; e; e = e.parentElement) {
    const oy = getComputedStyle(e).overflowY;
    if ((oy === "auto" || oy === "scroll") && e.scrollHeight > e.clientHeight + 2) return e;
  }
  return (document.scrollingElement as HTMLElement) ?? document.documentElement;
}

type Loop = { path: Path2D; len: number };

/* Each mounted matrix (the S page's, and the C page's) is its own instance with its own selection,
   timeline and timers. The module-level calls below drive the PRIMARY instance (the S page's), so the
   S page's filing links and block focus work exactly as before; other instances use their handle. */
export type ConcordanceHandle = {
  /** Select and highlight filing `id` (now, or as soon as the data has loaded). */
  focus(id: string): void;
  /** Drop the selection. */
  clear(): void;
  /** Stop the timeline playback (if running). */
  pause(): void;
};
export type ConcordanceOptions = {
  /** Called with the filing id whenever a block is tapped (and selected). */
  onCellTap?: (id: string) => void;
  /** Drive this instance from the module-level calls (focusConcordance, clearConcordanceSelection, onConcordanceCellTap). */
  primary?: boolean;
};

let primary: ConcordanceHandle | null = null;
let pendingFocus: string | null = null;
let knownIds: Set<string> | null = null;
let primaryCellTap: ((id: string) => void) | null = null;

/** One fetch of the (read-only) data, shared by every instance. */
let dataLoad: Promise<Data> | null = null;
const loadData = () =>
  (dataLoad ??= fetch(publicUrl("data/fcc-concordance.json")).then((r) =>
    r.ok ? (r.json() as Promise<Data>) : Promise.reject(new Error(String(r.status))),
  ));
/** ECFS document id in a filing URL (www.fcc.gov/ecfs/document/<id>/…), or null. */
export function ecfsFilingId(href: string): string | null {
  const m = /fcc\.gov\/ecfs\/document\/([^/?#]+)/i.exec(href);
  return m ? decodeURIComponent(m[1]) : null;
}

/** False only once the data is loaded and the id is not one of its filings. */
export function concordanceMayHave(id: string): boolean {
  return knownIds == null || knownIds.has(id);
}

/** Called with the filing id whenever a block of the primary (S page) matrix is tapped. */
export function onConcordanceCellTap(fn: (id: string) => void): void {
  primaryCellTap = fn;
}

/** Drop the primary matrix selection (used when leaving the S page's focused view). */
export function clearConcordanceSelection(): void {
  primary?.clear();
}

/** Select and highlight filing `id` in the primary matrix (now, or as soon as it has loaded). */
export function focusConcordance(id: string): void {
  if (primary) primary.focus(id);
  else pendingFocus = id;
}

export function mountConcordance(host: HTMLElement, opts: ConcordanceOptions = { primary: true }): ConcordanceHandle {
  host.innerHTML = `
    <h3 class="fcc-sub">Concordance</h3>
    <p class="fcc-note">Every filing as a cell, oldest top-left, coloured by group (Unknown grey). Loops link related filings:
      <span class="fcc-conc-key k0"></span> same docket, chained to the nearest earlier filing ·
      <span class="fcc-conc-key k1"></span> same group, joining each docket thread ·
      <span class="fcc-conc-key k2"></span> loose: a shared secondary docket, band or topic, or the same day. Tap a filing to see all its links.</p>
    <div class="fcc-conc-wrap"><canvas class="fcc-conc-canvas" role="img" aria-label="Loop diagram linking related SpaceX FCC filings"></canvas><div class="fcc-conc-mark" aria-hidden="true"></div></div>
    <div class="fcc-conc-tl" hidden>
      <button type="button" class="fcc-conc-play" aria-label="Play timeline">${ICON.play}</button>
      <input type="range" class="fcc-conc-scrub" min="0" value="0" step="1" aria-label="Timeline: filings shown up to">
      <span class="fcc-conc-when" aria-live="polite"></span>
      <button type="button" class="fcc-conc-today">Today</button>
    </div>
    <p class="fcc-note fcc-conc-counts">Loading…</p>
    <div class="fcc-conc-readout" hidden></div>`;
  const wrap = host.querySelector<HTMLElement>(".fcc-conc-wrap")!;
  const canvas = host.querySelector<HTMLCanvasElement>(".fcc-conc-canvas")!;
  const mark = host.querySelector<HTMLElement>(".fcc-conc-mark")!;
  const countsEl = host.querySelector<HTMLElement>(".fcc-conc-counts")!;
  const readout = host.querySelector<HTMLElement>(".fcc-conc-readout")!;
  const tlBar = host.querySelector<HTMLElement>(".fcc-conc-tl")!;
  const playBtn = host.querySelector<HTMLButtonElement>(".fcc-conc-play")!;
  const scrub = host.querySelector<HTMLInputElement>(".fcc-conc-scrub")!;
  const when = host.querySelector<HTMLElement>(".fcc-conc-when")!;
  const todayBtn = host.querySelector<HTMLButtonElement>(".fcc-conc-today")!;
  const ctx = canvas.getContext("2d")!;

  let data: Data | null = null;
  let L: Layout | null = null;
  let layer: HTMLCanvasElement | null = null;
  let pos: { x: number; y: number }[] = [];
  let sizes: number[] = [];
  let years: YearLabel[] = [];
  let byReveal: LoopT[] = [];
  let stops: number[] = [];
  let loopCache = new Map<string, Loop>();
  let sel = -1;
  let progress = 1;
  let anim = 0;
  const expanded = new Set<number>();
  // timeline: k filings revealed (k === n means the whole static diagram)
  let k = 0;
  let playing = false;
  let playRaf = 0;
  let stepTimer = 0;
  let acc: { loops: HTMLCanvasElement; lctx: CanvasRenderingContext2D; cells: HTMLCanvasElement; cctx: CanvasRenderingContext2D; k: number; l: number } | null = null;

  const N = () => data?.nodes.length ?? 0;
  const cellTap = (id: string) => (opts.primary ? primaryCellTap : opts.onCellTap)?.(id);
  const hasCellTap = () => (opts.primary ? primaryCellTap : opts.onCellTap) != null;
  let focusImpl: ((id: string) => boolean) | null = null;
  let waiting: string | null = null;

  function buildPath(a: number, b: number, squiggle: boolean): Loop {
    const A = pos[a], B = pos[b], l = L!;
    const r = rng(a * 7919 + b * 104729);
    const p = new Path2D();
    const dx = B.x - A.x, dy = B.y - A.y, d = Math.hypot(dx, dy) || 1;
    const nx = -dy / d, ny = dx / d;
    const yMin = 5, yMax = l.h - 5, xMin = 3, xMax = l.w - 3;
    const cy = (v: number) => Math.max(yMin, Math.min(yMax, v));
    const cx = (v: number) => Math.max(xMin, Math.min(xMax, v));
    if (d < l.px * 1.2) {
      // neighbours: a small loop-de-loop above the pair
      const mx = (A.x + B.x) / 2, my = Math.max(yMin + 10, (A.y + B.y) / 2 - l.cell * 0.55);
      p.moveTo(A.x, A.y);
      p.bezierCurveTo(A.x, my - 6, mx + 6, my - 9, mx + 3, my);
      p.bezierCurveTo(mx, my + 6, mx - 7, my - 4, mx - 2, my - 7);
      p.bezierCurveTo(mx + 4, my - 11, B.x, my - 6, B.x, B.y);
      return { path: p, len: d + 40 };
    }
    const bulge = Math.min(90, 10 + d * 0.32) * (r() < 0.5 ? 1 : -1) * (0.75 + r() * 0.5);
    const c1x = cx(A.x + dx * 0.25 + nx * bulge), c1y = cy(A.y + dy * 0.25 + ny * bulge);
    const c2x = cx(A.x + dx * 0.75 + nx * bulge), c2y = cy(A.y + dy * 0.75 + ny * bulge);
    if (!squiggle) {
      p.moveTo(A.x, A.y);
      p.bezierCurveTo(c1x, c1y, c2x, c2y, B.x, B.y);
      return { path: p, len: d * 1.3 };
    }
    const steps = Math.max(10, Math.min(48, Math.round(d / 9)));
    const waves = 1.5 + r() * 2.5, amp = 1 + Math.min(3.2, d / 90), ph = r() * 6.283;
    let lx = A.x, ly = A.y, len = 0;
    p.moveTo(A.x, A.y);
    for (let s = 1; s <= steps; s++) {
      const t = s / steps, u = 1 - t;
      const x = u * u * u * A.x + 3 * u * u * t * c1x + 3 * u * t * t * c2x + t * t * t * B.x;
      const y = u * u * u * A.y + 3 * u * u * t * c1y + 3 * u * t * t * c2y + t * t * t * B.y;
      const tx = 3 * u * u * (c1x - A.x) + 6 * u * t * (c2x - c1x) + 3 * t * t * (B.x - c2x);
      const ty = 3 * u * u * (c1y - A.y) + 6 * u * t * (c2y - c1y) + 3 * t * t * (B.y - c2y);
      const tl = Math.hypot(tx, ty) || 1;
      const wob = Math.sin(t * Math.PI) * amp * Math.sin(ph + t * waves * 6.283);
      const X = Math.max(xMin, Math.min(xMax, x - (ty / tl) * wob)), Y = Math.max(yMin, Math.min(yMax, y + (tx / tl) * wob));
      if (s === steps) p.quadraticCurveTo(lx, ly, B.x, B.y);
      else p.quadraticCurveTo(lx, ly, (lx + X) / 2, (ly + Y) / 2);
      len += Math.hypot(X - lx, Y - ly);
      lx = X;
      ly = Y;
    }
    return { path: p, len };
  }

  function loop(a: number, b: number): Loop {
    const key = a < b ? `${a}-${b}` : `${b}-${a}`;
    let v = loopCache.get(key);
    if (!v) loopCache.set(key, (v = buildPath(Math.min(a, b), Math.max(a, b), true)));
    return v;
  }

  function cellRect(c: CanvasRenderingContext2D, i: number) {
    const { x, y } = pos[i], s = sizes[i] ?? L!.cell;
    c.beginPath();
    if (c.roundRect) c.roundRect(x - s / 2, y - s / 2, s, s, Math.min(3, s / 4));
    else c.rect(x - s / 2, y - s / 2, s, s);
  }

  function fillCell(c: CanvasRenderingContext2D, i: number) {
    c.fillStyle = COLOR[data!.nodes[i].bucket] ?? COLOR.unknown;
    cellRect(c, i);
    c.fill();
  }

  function strokeLoop(c: CanvasRenderingContext2D, [a, b, kind]: LoopT) {
    const d = data!;
    const ba = d.nodes[a].bucket, bb = d.nodes[b].bucket;
    c.lineWidth = STYLE[kind].w;
    c.globalAlpha = STYLE[kind].a;
    c.strokeStyle = kind === 2 ? LOOSE : kind === 1 ? COLOR[bb] : ba === bb ? COLOR[bb] : "#9a978f";
    c.stroke(loop(a, b).path);
    c.globalAlpha = 1;
  }

  /** Year labels sit in the row gap under each year's first cell, shifted right when they would collide. */
  function placeYears(c: CanvasRenderingContext2D) {
    const d = data!, l = L!;
    c.font = "600 8.5px ui-monospace, Menlo, monospace";
    years = [];
    let lastRow = -1, lastRight = -1e9, prev = "";
    d.nodes.forEach((n, i) => {
      const y = n.date.slice(0, 4);
      if (y === prev) return;
      prev = y;
      const row = Math.floor(i / l.cols);
      const text = "’" + y.slice(2);
      const w = c.measureText(text).width;
      let x = pos[i].x - l.cell / 2;
      if (row === lastRow && x < lastRight + 3) x = lastRight + 3;
      years.push({ i, x, y: pos[i].y + l.cell / 2 + 10.5, text, w });
      lastRow = row;
      lastRight = x + w;
    });
  }

  function drawYear(c: CanvasRenderingContext2D, y: YearLabel) {
    const l = L!;
    c.font = "600 8.5px ui-monospace, Menlo, monospace";
    c.textBaseline = "alphabetic";
    c.fillStyle = "rgba(5,5,6,0.82)";
    c.fillRect(y.x - 1.5, y.y - 8, y.w + 3, 10);
    c.fillStyle = "#a8a397";
    c.fillText(y.text, y.x, y.y);
    c.fillRect(pos[y.i].x - l.cell / 2, pos[y.i].y + l.cell / 2 + 1.5, 1, 2.5);
  }

  function buildLayer() {
    const d = data!;
    const [lc, c] = sizedCanvas(L!);
    placeYears(c);
    for (const kind of [2, 1, 0] as const) for (const lp of d.loops) if (lp[2] === kind) strokeLoop(c, lp);
    d.nodes.forEach((_, i) => fillCell(c, i));
    for (const y of years) drawYear(c, y);
    layer = lc;
  }

  // ---- timeline accumulation: only the newly revealed loops and cells are drawn each frame ----
  function resetAcc() {
    const [loops, lctx] = sizedCanvas(L!);
    const [cells, cctx] = sizedCanvas(L!);
    acc = { loops, lctx, cells, cctx, k: 0, l: 0 };
  }

  function advanceAcc(to: number) {
    if (!acc || to < acc.k) resetAcc();
    const a = acc!;
    const upto = revealCount(byReveal, to);
    for (; a.l < upto; a.l++) strokeLoop(a.lctx, byReveal[a.l]);
    for (const y of years) if (y.i >= a.k && y.i < to) drawYear(a.cctx, y);
    for (; a.k < to; a.k++) fillCell(a.cctx, a.k);
  }

  function related(i: number): { kind: number; j: number }[] {
    const [dk, gr, lo] = data!.links[i];
    return [...lo.map(([j]) => ({ kind: 2, j })), ...gr.map((j) => ({ kind: 1, j })), ...dk.map((j) => ({ kind: 0, j }))];
  }

  function draw() {
    const t0 = performance.now();
    paint();
    const ms = performance.now() - t0;
    canvas.dataset.drawMs = ms.toFixed(2); // read by the headless perf check
    if (playing) canvas.dataset.playMaxMs = Math.max(Number(canvas.dataset.playMaxMs ?? 0), ms).toFixed(2);
  }

  function paint() {
    if (!data || !L || !layer) return;
    const l = L;
    ctx.setTransform(l.dpr, 0, 0, l.dpr, 0, 0);
    ctx.globalAlpha = 1;
    ctx.fillStyle = BG;
    ctx.fillRect(0, 0, l.w, l.h);
    if (k < N()) {
      advanceAcc(k);
      ctx.drawImage(acc!.loops, 0, 0, l.w, l.h);
      ctx.drawImage(acc!.cells, 0, 0, l.w, l.h);
      if (k > 0) {
        // the sweep's front: a faint ring on the newest revealed filing
        const { x, y } = pos[k - 1], s = l.cell + 5;
        ctx.strokeStyle = "rgba(231,228,220,0.55)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(x - s / 2, y - s / 2, s, s, 4);
        else ctx.rect(x - s / 2, y - s / 2, s, s);
        ctx.stroke();
      }
      return;
    }
    ctx.drawImage(layer, 0, 0, l.w, l.h);
    if (sel < 0) return;
    ctx.fillStyle = "rgba(5,5,6,0.8)";
    ctx.fillRect(0, 0, l.w, l.h);
    const rel = related(sel);
    const own = COLOR[data.nodes[sel].bucket] ?? COLOR.unknown;
    ctx.lineCap = "round";
    for (const { kind, j } of rel) {
      const lp = loop(sel, j);
      ctx.globalAlpha = kind === 2 ? 0.45 : 0.92;
      ctx.strokeStyle = kind === 2 ? LOOSE : kind === 0 ? "#ffffff" : own;
      ctx.lineWidth = kind === 0 ? 2 : kind === 1 ? 1.4 : 0.9;
      if (progress < 1) ctx.setLineDash([lp.len * progress, lp.len + 50]);
      ctx.stroke(lp.path);
    }
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;
    for (const { j } of rel) fillCell(ctx, j);
    fillCell(ctx, sel);
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    const { x, y } = pos[sel], s = Math.max(sizes[sel], 7) + 6;
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(x - s / 2, y - s / 2, s, s, 4);
    else ctx.rect(x - s / 2, y - s / 2, s, s);
    ctx.stroke();
  }

  function relayout() {
    if (!data) return;
    const w = Math.floor(wrap.clientWidth);
    const dpr = Math.min(3, window.devicePixelRatio || 1);
    if (w < 120 || (L && L.w === w && L.dpr === dpr)) return;
    L = layoutFor(w, data.nodes.length, dpr);
    pos = data.nodes.map((_, i) => ({ x: L!.x0 + (i % L!.cols) * L!.px, y: L!.y0 + Math.floor(i / L!.cols) * L!.py }));
    sizes = densitySizes(data.links, MIN_CELL, L.cell).sizes;
    loopCache = new Map();
    canvas.width = Math.round(L.w * dpr);
    canvas.height = Math.round(L.h * dpr);
    canvas.style.width = `${L.w}px`;
    canvas.style.height = `${L.h}px`;
    const t0 = performance.now();
    buildLayer();
    canvas.dataset.layerMs = (performance.now() - t0).toFixed(1);
    acc = null;
    draw();
    if (sel >= 0) placeMark(sel);
  }

  /** Nearest cell centre within the 44pt target: grid index, then the 3×3 neighbourhood. */
  function hit(x: number, y: number): number {
    const l = L!, n = N();
    const c0 = Math.round((x - l.x0) / l.px), r0 = Math.round((y - l.y0) / l.py);
    let best = -1, bd = TOUCH * TOUCH;
    for (let r = r0 - 1; r <= r0 + 1; r++)
      for (let c = c0 - 1; c <= c0 + 1; c++) {
        if (r < 0 || c < 0 || c >= l.cols) continue;
        const i = r * l.cols + c;
        if (i >= n || i >= k) continue;
        const dd = (pos[i].x - x) ** 2 + (pos[i].y - y) ** 2;
        if (dd < bd) { bd = dd; best = i; }
      }
    return best;
  }

  function placeMark(i: number) {
    mark.style.left = `${pos[i].x - 22}px`;
    mark.style.top = `${pos[i].y - 22}px`;
  }

  /** Scroll so cell i sits in the clear band above the sticky readout (re-measured: the readout may unstick). */
  function revealCell(i: number, centre: boolean) {
    placeMark(i);
    const sc = scroller(host);
    const isDoc = sc === document.scrollingElement || sc === document.documentElement;
    let moved = centre;
    for (let pass = 0; pass < 3; pass++) {
      const m = mark.getBoundingClientRect();
      const viewTop = isDoc ? 0 : sc.getBoundingClientRect().top;
      const viewBottom = isDoc ? window.innerHeight : sc.getBoundingClientRect().bottom;
      const rr = readout.hidden ? null : readout.getBoundingClientRect();
      const coverTop = rr && rr.top < viewBottom ? Math.max(viewTop + 60, rr.top) : viewBottom;
      // once we have scrolled, the readout may have unstuck and moved: recentre in the new clear band
      const delta = clearViewDelta(m.top + 8, m.bottom - 8, viewTop, coverTop, 12, moved);
      if (Math.abs(delta) < 4) break;
      const before = sc.scrollTop;
      sc.scrollTop += delta;
      if (sc.scrollTop === before) break;
      moved = true;
    }
  }

  function item(j: number, note?: string): string {
    const n = data!.nodes[j];
    return `<li><button type="button" class="fcc-conc-item" data-i="${j}"><span class="fcc-conc-dot" style="background:${COLOR[n.bucket] ?? COLOR.unknown}"></span><span class="fcc-date">${esc(niceDate(n.date))}</span> <span class="fcc-conc-t">${esc(n.title)}</span>${note ? `<span class="fcc-conc-why">${esc(note)}</span>` : ""}</button></li>`;
  }

  function section(kind: number, head: string, list: { j: number; note?: string }[], empty: string): string {
    const all = expanded.has(kind);
    const shown = all ? list : list.slice(0, SHOW);
    return `<section class="fcc-conc-sec k${kind}">
      <div class="fcc-conc-head"><span class="fcc-conc-key k${kind}"></span><b>${esc(head)}</b><span class="fcc-count">${list.length}</span></div>
      ${list.length ? `<ol class="fcc-conc-list">${shown.map((x) => item(x.j, x.note)).join("")}</ol>` : `<p class="fcc-note">${esc(empty)}</p>`}
      ${list.length > SHOW ? `<button type="button" class="fcc-conc-more" data-k="${kind}">${all ? "Show fewer" : `Show all ${list.length}`}</button>` : ""}
    </section>`;
  }

  function renderReadout() {
    if (sel < 0) { readout.hidden = true; readout.innerHTML = ""; return; }
    const d = data!, n = d.nodes[sel];
    const a = associations(d.nodes.map((x) => x.date), d.links, d.reasons, sel);
    const primary = n.dockets[0] ?? "no docket";
    const total = new Set([...a.docket, ...a.group, ...a.shared.map((x) => x.j), ...a.sameDay]).size;
    readout.hidden = false;
    readout.innerHTML = `
      <div class="fcc-conc-top">
        <span class="fcc-conc-dot" style="background:${COLOR[n.bucket] ?? COLOR.unknown}"></span>
        <span class="fcc-date">${esc(niceDate(n.date))}</span>
        <span class="fcc-count fcc-conc-total">${total} related</span>
        <button type="button" class="fcc-conc-close" aria-label="Clear selection">×</button>
      </div>
      <div class="fcc-conc-title">${esc(n.title)}</div>
      <div class="fcc-note">Docket${n.dockets.length === 1 ? "" : "s"}: ${n.dockets.length ? esc(n.dockets.join(", ")) : "none"} · Group: ${esc(LABEL[n.bucket] ?? n.bucket)}</div>
      <a class="fcc-conc-link" href="${esc(url(n.id))}" target="_blank" rel="noreferrer">Open on FCC ECFS</a>
      ${section(0, `Same docket chain · ${primary}`, a.docket.map((j) => ({ j })), "No other filing has this primary docket.")}
      ${section(1, `Same group · ${LABEL[n.bucket] ?? n.bucket}`, a.group.map((j) => ({ j })), n.bucket === "unknown" ? "Unknown is not a group, so it has no group links." : "No other filing in this group outside its docket.")}
      ${section(2, "Shared secondary docket, band or topic", a.shared, "No shared secondary docket, band or topic.")}
      ${section(3, `Same day · ${niceDate(n.date)}`, a.sameDay.map((j) => ({ j })), "No other filing on this day.")}`;
  }

  const focused = () => host.closest(".conc-focus") != null;

  function select(i: number, jump = false) {
    sel = i;
    renderReadout();
    cancelAnimationFrame(anim);
    if (i < 0) { progress = 1; draw(); return; }
    // focused S page: the matrix stays put on a cell tap; a jump from the details brings its cell into view.
    // Otherwise a jump centres the cell above the sticky readout; a tap only scrolls if the readout covers it.
    if (focused()) {
      placeMark(i);
      if (jump) mark.scrollIntoView({ block: "nearest" });
    } else revealCell(i, jump);
    if (reducedMotion()) { progress = 1; draw(); return; }
    const t0 = performance.now();
    const step = (t: number) => {
      progress = Math.min(1, (t - t0) / 320);
      draw();
      if (progress < 1) anim = requestAnimationFrame(step);
    };
    progress = 0;
    anim = requestAnimationFrame(step);
  }

  // ---- timeline controls ----
  function syncControls() {
    const n = N();
    scrub.max = String(n);
    scrub.value = String(k);
    playBtn.innerHTML = playing ? ICON.pause : ICON.play;
    playBtn.setAttribute("aria-label", playing ? "Pause timeline" : "Play timeline");
    playBtn.classList.toggle("on", playing);
    todayBtn.disabled = k >= n && !playing;
    when.textContent = k >= n ? `All ${n} · to ${niceDate(data!.nodes[n - 1].date)}` : k === 0 ? "Start" : `${k} · ${niceDate(data!.nodes[k - 1].date)}`;
  }

  function stopPlay() {
    playing = false;
    cancelAnimationFrame(playRaf);
    clearTimeout(stepTimer);
  }

  function setK(v: number) {
    k = Math.max(0, Math.min(N(), v));
    if (k < N() && sel >= 0) { sel = -1; renderReadout(); }
    draw();
    syncControls();
  }

  function play() {
    if (!data) return;
    if (k >= N()) setK(0);
    playing = true;
    canvas.dataset.playMaxMs = "0";
    syncControls();
    /* At the end, hold the full set briefly, then start over; keeps cycling until paused or scrubbed. */
    const loop = () => {
      stepTimer = window.setTimeout(() => {
        if (!playing) return;
        setK(0);
        play();
      }, LOOP_HOLD_MS);
    };
    if (reducedMotion()) {
      const tick = () => {
        setK(nextStop(stops, k));
        if (k >= N()) { loop(); return; }
        stepTimer = window.setTimeout(tick, STEP_MS);
      };
      stepTimer = window.setTimeout(tick, 0);
      return;
    }
    const from = k, t0 = performance.now();
    const frame = (t: number) => {
      if (!playing) return;
      const next = sweepIndex(from, N(), t - t0, SWEEP_MS * ((N() - from) / N()));
      if (next !== k) setK(next);
      if (k >= N()) { loop(); return; }
      playRaf = requestAnimationFrame(frame);
    };
    playRaf = requestAnimationFrame(frame);
  }

  playBtn.addEventListener("click", () => {
    if (playing) { stopPlay(); syncControls(); } else play();
  });
  scrub.addEventListener("input", () => {
    stopPlay();
    setK(Number(scrub.value));
  });
  todayBtn.addEventListener("click", () => {
    stopPlay();
    setK(N());
  });

  canvas.addEventListener("click", (e) => {
    if (!data || !L) return;
    const r = canvas.getBoundingClientRect();
    const i = hit(((e.clientX - r.left) * L.w) / r.width, ((e.clientY - r.top) * L.h) / r.height);
    if (k < N()) {
      // tapping during the timeline pauses it, shows everything and selects the filing
      if (i < 0) return;
      stopPlay();
      setK(N());
    }
    if (i < 0) {
      if (!focused()) { expanded.clear(); select(-1); }
      return;
    }
    // a block tap opens (or updates) the focused view; outside it, tapping the selected block again clears it
    if (i === sel && !focused() && !hasCellTap()) { expanded.clear(); select(-1); return; }
    cellTap(data.nodes[i].id);
    if (i === sel) return;
    expanded.clear();
    select(i);
  });
  readout.addEventListener("click", (e) => {
    const t = (e.target as HTMLElement).closest<HTMLElement>("button");
    if (!t) return;
    if (t.classList.contains("fcc-conc-close")) { expanded.clear(); select(-1); return; }
    if (t.classList.contains("fcc-conc-more")) {
      const kk = Number(t.dataset.k);
      if (expanded.has(kk)) expanded.delete(kk); else expanded.add(kk);
      renderReadout();
      return;
    }
    if (t.dataset.i) { expanded.clear(); select(Number(t.dataset.i), true); }
  });

  const handle: ConcordanceHandle = {
    focus(id: string) {
      if (focusImpl && focusImpl(id)) return;
      waiting = id;
    },
    clear() {
      expanded.clear();
      if (sel >= 0) select(-1);
    },
    pause() {
      if (!playing) return;
      stopPlay();
      if (data) syncControls();
    },
  };
  if (opts.primary) {
    primary = handle;
    if (pendingFocus) {
      waiting = pendingFocus;
      pendingFocus = null;
    }
  }

  loadData()
    .then((d) => {
      data = d;
      k = d.nodes.length;
      byReveal = loopsByReveal(d.loops);
      stops = yearStops(d.nodes.map((n) => n.date));
      const c = d.counts;
      const { maxDegree } = densitySizes(d.links, 0, 1);
      countsEl.innerHTML = `${c.nodes} filings · ${c.pruned.total} loops drawn (${c.pruned.sameDocket} same docket, ${c.pruned.sameGroup} same group, ${c.pruned.loose} loose) out of ${c.unpruned.total.toLocaleString()} links.
        <span class="fcc-conc-size">Cell size: <i class="s0"></i><i class="s1"></i><i class="s2"></i> 0 to ${maxDegree} same-docket and same-group links (square-root scale).</span>`;
      tlBar.hidden = false;
      syncControls();
      new ResizeObserver(() => relayout()).observe(wrap);
      window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`).addEventListener?.("change", () => relayout());
      relayout();
      knownIds = new Set(d.nodes.map((nd) => nd.id));
      focusImpl = (id: string) => {
        const i = d.nodes.findIndex((nd) => nd.id === id);
        if (i < 0) return false;
        stopPlay();
        if (k < N()) setK(N());
        expanded.clear();
        select(i);
        return true;
      };
      if (waiting) {
        const id = waiting;
        waiting = null;
        requestAnimationFrame(() => focusImpl?.(id));
      }
    })
    .catch(() => {
      host.querySelector(".fcc-conc-wrap")?.remove();
      tlBar.remove();
      countsEl.textContent = "Concordance data unavailable in this build.";
    });
  return handle;
}
