/*
 * FCC "concordance": every SpaceX ECFS filing as a small cell (oldest top-left), with squiggly loops
 * between related filings, like a Bible cross-reference arc diagram. Data: public/data/fcc-concordance.json
 * from scripts/fcc-concordance.mjs (pruned loops plus every filing's full connection lists).
 * The loops are drawn once into an offscreen layer and blitted; the layer is rebuilt only when the
 * width or pixel ratio changes. A tap dims the layer and draws just the tapped filing's loops.
 */
import { publicUrl } from "./public-url";

type Node = { id: string; date: string; title: string; dockets: string[]; bucket: string };
type Data = {
  generatedAt: string;
  nodes: Node[];
  loops: [number, number, 0 | 1 | 2][];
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

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const niceDate = (d: string) => {
  const [y, m, day] = d.split("-");
  return `${MONTHS[Number(m) - 1]} ${Number(day)}, ${y}`;
};
const url = (id: string) => `https://www.fcc.gov/ecfs/document/${encodeURIComponent(id)}/1`;

type Layout = { w: number; h: number; dpr: number; cols: number; px: number; py: number; cell: number; x0: number; y0: number; top: number; bottom: number };

function layoutFor(w: number, n: number, dpr: number): Layout {
  const padX = 6;
  const cols = Math.max(12, Math.floor((w - padX * 2) / 18));
  const px = (w - padX * 2) / cols;
  const cell = Math.max(8, Math.min(13, px - 5));
  const py = cell + 15; // room under each row for a year label
  const top = 34; // headroom so loops above the first row stay on the canvas
  const rows = Math.ceil(n / cols);
  const y0 = top + cell / 2;
  const bottom = y0 + (rows - 1) * py + cell / 2 + 15;
  return { w, h: Math.ceil(bottom + 30), dpr, cols, px, py, cell, x0: padX + px / 2, y0, top, bottom };
}

function rng(seed: number): () => number {
  let s = seed >>> 0 || 1;
  return () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296;
}

type Loop = { path: Path2D; len: number };

export function mountConcordance(host: HTMLElement): void {
  host.innerHTML = `
    <h3 class="fcc-sub">Concordance</h3>
    <p class="fcc-note">Every filing as a cell, oldest top-left, coloured by group (Unknown grey). Loops link related filings:
      <span class="fcc-conc-key k0"></span> same docket, chained to the nearest earlier filing ·
      <span class="fcc-conc-key k1"></span> same group, joining each docket thread ·
      <span class="fcc-conc-key k2"></span> loose: a shared secondary docket, band or topic, or the same day. Tap a filing to see all its links.</p>
    <div class="fcc-conc-wrap"><canvas class="fcc-conc-canvas" role="img" aria-label="Loop diagram linking related SpaceX FCC filings"></canvas><div class="fcc-conc-mark" aria-hidden="true"></div></div>
    <p class="fcc-note fcc-conc-counts">Loading…</p>
    <div class="fcc-conc-readout" hidden></div>`;
  const wrap = host.querySelector<HTMLElement>(".fcc-conc-wrap")!;
  const canvas = host.querySelector<HTMLCanvasElement>(".fcc-conc-canvas")!;
  const mark = host.querySelector<HTMLElement>(".fcc-conc-mark")!;
  const countsEl = host.querySelector<HTMLElement>(".fcc-conc-counts")!;
  const readout = host.querySelector<HTMLElement>(".fcc-conc-readout")!;
  const ctx = canvas.getContext("2d")!;

  let data: Data | null = null;
  let L: Layout | null = null;
  let layer: HTMLCanvasElement | null = null;
  let pos: { x: number; y: number }[] = [];
  let loopCache = new Map<string, Loop>();
  let sel = -1;
  let progress = 1;
  let anim = 0;
  const expanded = new Set<number>();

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
    const k = a < b ? `${a}-${b}` : `${b}-${a}`;
    let v = loopCache.get(k);
    if (!v) loopCache.set(k, (v = buildPath(Math.min(a, b), Math.max(a, b), true)));
    return v;
  }

  function cellRect(c: CanvasRenderingContext2D, i: number, inset = 0) {
    const { x, y } = pos[i], s = L!.cell - inset * 2;
    c.beginPath();
    if (c.roundRect) c.roundRect(x - s / 2, y - s / 2, s, s, Math.min(3, s / 4));
    else c.rect(x - s / 2, y - s / 2, s, s);
  }

  function drawYears(c: CanvasRenderingContext2D) {
    const d = data!, l = L!;
    c.font = "600 8.5px ui-monospace, Menlo, monospace";
    c.textBaseline = "alphabetic";
    let lastRow = -1, lastRight = -1e9, prevYear = "";
    d.nodes.forEach((n, i) => {
      const y = n.date.slice(0, 4);
      if (y === prevYear) return;
      prevYear = y;
      const row = Math.floor(i / l.cols);
      const text = "’" + y.slice(2);
      const tw = c.measureText(text).width;
      let x = pos[i].x - l.cell / 2;
      if (row === lastRow && x < lastRight + 3) x = lastRight + 3;
      const by = pos[i].y + l.cell / 2 + 10.5;
      c.fillStyle = "rgba(5,5,6,0.82)";
      c.fillRect(x - 1.5, by - 8, tw + 3, 10);
      c.fillStyle = "#a8a397";
      c.fillText(text, x, by);
      // tick on the first cell of the year
      c.fillRect(pos[i].x - l.cell / 2, pos[i].y + l.cell / 2 + 1.5, 1, 2.5);
      lastRow = row;
      lastRight = x + tw;
    });
  }

  function buildLayer() {
    const d = data!, l = L!;
    const lc = document.createElement("canvas");
    lc.width = Math.round(l.w * l.dpr);
    lc.height = Math.round(l.h * l.dpr);
    const c = lc.getContext("2d")!;
    c.scale(l.dpr, l.dpr);
    c.lineCap = "round";
    const style = [
      { w: 1.6, a: 0.55 },
      { w: 1.0, a: 0.4 },
      { w: 0.6, a: 0.22 },
    ];
    for (const kind of [2, 1, 0] as const) {
      c.lineWidth = style[kind].w;
      c.globalAlpha = style[kind].a;
      for (const [a, b, k] of d.loops) {
        if (k !== kind) continue;
        const ba = d.nodes[a].bucket, bb = d.nodes[b].bucket;
        c.strokeStyle = kind === 2 ? LOOSE : kind === 1 ? COLOR[bb] : ba === bb ? COLOR[bb] : "#9a978f";
        c.stroke(loop(a, b).path);
      }
    }
    c.globalAlpha = 1;
    d.nodes.forEach((n, i) => {
      c.fillStyle = COLOR[n.bucket] ?? COLOR.unknown;
      cellRect(c, i);
      c.fill();
    });
    drawYears(c);
    layer = lc;
  }

  function related(i: number): { kind: number; j: number }[] {
    const [dk, gr, lo] = data!.links[i];
    return [...lo.map(([j]) => ({ kind: 2, j })), ...gr.map((j) => ({ kind: 1, j })), ...dk.map((j) => ({ kind: 0, j }))];
  }

  function draw() {
    const t0 = performance.now();
    paint();
    canvas.dataset.drawMs = (performance.now() - t0).toFixed(2);
  }

  function paint() {
    if (!data || !L || !layer) return;
    const l = L;
    ctx.setTransform(l.dpr, 0, 0, l.dpr, 0, 0);
    ctx.globalAlpha = 1;
    ctx.fillStyle = BG;
    ctx.fillRect(0, 0, l.w, l.h);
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
    for (const { j } of rel) {
      ctx.fillStyle = COLOR[data.nodes[j].bucket] ?? COLOR.unknown;
      cellRect(ctx, j);
      ctx.fill();
    }
    ctx.fillStyle = own;
    cellRect(ctx, sel);
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    const { x, y } = pos[sel], s = l.cell + 6;
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(x - s / 2, y - s / 2, s, s, 5);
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
    loopCache = new Map();
    canvas.width = Math.round(L.w * dpr);
    canvas.height = Math.round(L.h * dpr);
    canvas.style.width = `${L.w}px`;
    canvas.style.height = `${L.h}px`;
    const t0 = performance.now();
    buildLayer();
    canvas.dataset.layerMs = (performance.now() - t0).toFixed(1); // read by the headless perf check
    draw();
    if (sel >= 0) placeMark(sel);
  }

  /** Nearest cell centre within the 44pt target: grid index, then the 3×3 neighbourhood. */
  function hit(x: number, y: number): number {
    const l = L!, n = data!.nodes.length;
    const c0 = Math.round((x - l.x0) / l.px), r0 = Math.round((y - l.y0) / l.py);
    let best = -1, bd = TOUCH * TOUCH;
    for (let r = r0 - 1; r <= r0 + 1; r++)
      for (let c = c0 - 1; c <= c0 + 1; c++) {
        if (r < 0 || c < 0 || c >= l.cols) continue;
        const i = r * l.cols + c;
        if (i >= n) continue;
        const dd = (pos[i].x - x) ** 2 + (pos[i].y - y) ** 2;
        if (dd < bd) { bd = dd; best = i; }
      }
    return best;
  }

  function placeMark(i: number) {
    const s = 44;
    mark.style.left = `${pos[i].x - s / 2}px`;
    mark.style.top = `${pos[i].y - s / 2}px`;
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
    const [dk, gr, lo] = d.links[sel];
    const newest = (a: number, b: number) => d.nodes[b].date.localeCompare(d.nodes[a].date);
    const primary = n.dockets[0] ?? "no docket";
    readout.hidden = false;
    readout.innerHTML = `
      <div class="fcc-conc-top">
        <span class="fcc-conc-dot" style="background:${COLOR[n.bucket] ?? COLOR.unknown}"></span>
        <span class="fcc-date">${esc(niceDate(n.date))}</span>
        <button type="button" class="fcc-conc-close" aria-label="Clear selection">×</button>
      </div>
      <div class="fcc-conc-title">${esc(n.title)}</div>
      <div class="fcc-note">Docket${n.dockets.length === 1 ? "" : "s"}: ${n.dockets.length ? esc(n.dockets.join(", ")) : "none"} · Group: ${esc(LABEL[n.bucket] ?? n.bucket)}</div>
      <a class="fcc-conc-link" href="${esc(url(n.id))}" target="_blank" rel="noreferrer">Open on FCC ECFS</a>
      ${section(0, `Same docket · ${primary}`, [...dk].sort(newest).map((j) => ({ j })), "No other filing has this primary docket.")}
      ${section(1, `Same group · ${LABEL[n.bucket] ?? n.bucket}`, [...gr].sort(newest).map((j) => ({ j })), n.bucket === "unknown" ? "Unknown is not a group, so it has no group links." : "No other filing in this group outside its docket.")}
      ${section(2, "Loose association · strongest first", lo.map(([j, r]) => ({ j, note: d.reasons[r] })), "No loose associations.")}`;
  }

  function select(i: number, scroll: boolean) {
    sel = i;
    renderReadout();
    if (i >= 0) {
      placeMark(i);
      if (scroll) mark.scrollIntoView({ block: "center", behavior: "smooth" });
      cancelAnimationFrame(anim);
      const t0 = performance.now();
      const step = (t: number) => {
        progress = Math.min(1, (t - t0) / 320);
        draw();
        if (progress < 1) anim = requestAnimationFrame(step);
      };
      progress = 0;
      anim = requestAnimationFrame(step);
    } else {
      progress = 1;
      draw();
    }
  }

  canvas.addEventListener("click", (e) => {
    if (!data || !L) return;
    const r = canvas.getBoundingClientRect();
    const i = hit(((e.clientX - r.left) * L.w) / r.width, ((e.clientY - r.top) * L.h) / r.height);
    expanded.clear();
    select(i === sel ? -1 : i, false);
  });
  readout.addEventListener("click", (e) => {
    const t = (e.target as HTMLElement).closest<HTMLElement>("button");
    if (!t) return;
    if (t.classList.contains("fcc-conc-close")) { expanded.clear(); select(-1, false); return; }
    if (t.classList.contains("fcc-conc-more")) {
      const k = Number(t.dataset.k);
      if (expanded.has(k)) expanded.delete(k); else expanded.add(k);
      renderReadout();
      return;
    }
    if (t.dataset.i) { expanded.clear(); select(Number(t.dataset.i), true); }
  });

  fetch(publicUrl("data/fcc-concordance.json"))
    .then((r) => (r.ok ? (r.json() as Promise<Data>) : Promise.reject(new Error(String(r.status)))))
    .then((d) => {
      data = d;
      const c = d.counts;
      countsEl.textContent = `${c.nodes} filings · ${c.pruned.total} loops drawn (${c.pruned.sameDocket} same docket, ${c.pruned.sameGroup} same group, ${c.pruned.loose} loose) out of ${c.unpruned.total.toLocaleString()} links.`;
      new ResizeObserver(() => relayout()).observe(wrap);
      window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`).addEventListener?.("change", () => relayout());
      relayout();
    })
    .catch(() => {
      host.querySelector(".fcc-conc-wrap")?.remove();
      countsEl.textContent = "Concordance data unavailable in this build.";
    });
}
