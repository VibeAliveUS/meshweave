import { publicUrl } from "./public-url";
import { mountConcordance } from "./fcc-concordance";

type FccItem = { date: string; docket: string; kind: string; summary: string; url: string };
type FccData = {
  generatedAt: string;
  total: number;
  firstDate: string | null;
  years: { year: string; count: number; cumulative: number }[];
  months: { month: string; count: number }[];
  recent: FccItem[];
  method: string;
  excludes: string;
  clusters?: FccClusters;
};
type FccBucket = {
  id: string;
  label: string;
  description?: string;
  count: number;
  topDockets: { docket: string; count: number }[];
  newest: { date: string; summary: string; url: string }[];
  monthly?: number[];
  fronts?: { month: string; count: number; mean: number }[];
};
type FccClusters = {
  buckets: FccBucket[];
  monthRange?: { first: string | null; last: string | null };
  frontRule?: string;
  unknown: { none: number; conflict: number; pairs: Record<string, number> };
  rules: { bucket: string; why: string }[];
  unknownRule: string;
};
type FccStatus = { lastRun: string; status: string; newFilings: number; unknownCount: number | null; dataAsOf?: string | null };

const SHORT: Record<string, string> = {
  d2c: "Satellite-to-phone",
  launch: "Launch spectrum",
  intl: "International",
  transfer: "Transfers",
  ghzmid: "12 GHz & mid-band",
  debris: "Orbital debris",
  unknown: "Unknown",
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function esc(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

function niceDate(d: string): string {
  const [y, m, day] = d.split("-");
  return `${MONTHS[Number(m) - 1]} ${Number(day)}, ${y}`;
}

/** Bars per year with a cumulative line, then the last twelve months as small bars. */
function charts(data: FccData): string {
  const W = 300;
  const H = 82;
  const ys = data.years;
  const maxY = Math.max(1, ...ys.map((y) => y.count));
  const bw = W / Math.max(1, ys.length);
  const yearBars = ys
    .map((y, k) => {
      const h = (y.count / maxY) * (H - 26);
      return `<rect x="${(k * bw + 1.5).toFixed(1)}" y="${(H - 12 - h).toFixed(1)}" width="${(bw - 3).toFixed(1)}" height="${h.toFixed(1)}" rx="1.5"><title>${y.year}: ${y.count} (running ${y.cumulative})</title></rect><text x="${(k * bw + bw / 2).toFixed(1)}" y="${(H - 14 - h).toFixed(1)}" text-anchor="middle" class="v">${y.count}</text>`;
    })
    .join("");
  const line = ys
    .map((y, k) => `${(k * bw + bw / 2).toFixed(1)},${(H - 12 - (y.cumulative / Math.max(1, data.total)) * (H - 26)).toFixed(1)}`)
    .join(" ");
  const yearLabels = ys
    .filter((_, k) => k === 0 || k === ys.length - 1 || k % 3 === 0)
    .map((y) => {
      const k = ys.indexOf(y);
      return `<text x="${(k * bw + bw / 2).toFixed(1)}" y="${H - 2}" text-anchor="middle">${y.year}</text>`;
    })
    .join("");
  const ms = data.months;
  const maxM = Math.max(1, ...ms.map((m) => m.count));
  const mw = W / Math.max(1, ms.length);
  const monthBars = ms
    .map((m, k) => {
      const h = (m.count / maxM) * 34;
      return `<rect x="${(k * mw + 2).toFixed(1)}" y="${(46 - h).toFixed(1)}" width="${(mw - 4).toFixed(1)}" height="${h.toFixed(1)}" rx="1.5"><title>${m.month}: ${m.count}</title></rect><text x="${(k * mw + mw / 2).toFixed(1)}" y="${(44 - h).toFixed(1)}" text-anchor="middle" class="v">${m.count}</text><text x="${(k * mw + mw / 2).toFixed(1)}" y="58" text-anchor="middle">${MONTHS[Number(m.month.slice(5)) - 1][0]}</text>`;
    })
    .join("");
  return `
    <svg class="fcc-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="SpaceX ECFS filings per year with running total">
      <g class="bars">${yearBars}</g>
      <polyline class="cum" points="${line}"/>
      <g class="lbl">${yearLabels}</g>
    </svg>
    <svg class="fcc-chart" viewBox="0 0 ${W} 60" role="img" aria-label="SpaceX ECFS filings per month, last twelve months">
      <g class="bars">${monthBars}</g>
    </svg>`;
}

function monthLabel(m: string): string {
  const [y, mo] = m.split("-");
  return `${MONTHS[Number(mo) - 1]} ${y}`;
}

/** Faint filings-per-month line for one group over every month of the data, with new-front marks. */
function sparkline(b: FccBucket, range: FccClusters["monthRange"]): string {
  const s = b.monthly ?? [];
  if (!s.length || !range?.first || !range.last) return "";
  const W = s.length;
  const H = 22;
  const max = Math.max(1, ...s);
  const y = (n: number) => (H - 1 - (n / max) * (H - 6)).toFixed(2);
  const pts = s.map((n, i) => `${i + 0.5},${y(n)}`).join(" ");
  const first = range.first;
  const index = (m: string) => {
    const [y0, m0] = first.split("-").map(Number);
    const [y1, m1] = m.split("-").map(Number);
    return (y1 - y0) * 12 + (m1 - m0);
  };
  const fronts = b.fronts ?? [];
  const marks = fronts
    .map((f) => {
      const x = index(f.month) + 0.5;
      return `<line class="fcc-front" x1="${x}" x2="${x}" y1="0" y2="3.5"><title>${esc(monthLabel(f.month))}: ${f.count} filings (12-month mean ${f.mean})</title></line>`;
    })
    .join("");
  const label = `${b.label}: filings per month, ${monthLabel(first)} to ${monthLabel(range.last)}, peak ${max}`;
  const frontText = fronts.length ? `New front${fronts.length > 1 ? "s" : ""}: ${fronts.map((f) => `${monthLabel(f.month)} (${f.count})`).join(", ")}` : "No new-front months";
  return `<div class="fcc-spark">
    <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="${esc(label)}">
      <polyline points="${pts}" />${marks}
    </svg>
    <div class="fcc-spark-axis"><span>${esc(first.slice(0, 4))}</span><span>${esc(frontText)}</span><span>${esc(range.last.slice(0, 4))}</span></div>
  </div>`;
}

/** One proportional strip plus a row per bucket: count, share, busiest dockets, newest three filings. */
function clusterView(c: FccClusters, total: number): string {
  const label = (id: string) => SHORT[id] ?? id;
  const strip = c.buckets
    .filter((b) => b.count > 0)
    .map((b) => `<span class="fcc-seg b-${esc(b.id)}" style="flex:${b.count}" title="${esc(b.label)}: ${b.count}"></span>`)
    .join("");
  const rows = c.buckets
    .map((b) => {
      const pct = total ? Math.round((b.count / total) * 100) : 0;
      const dockets = b.topDockets.map((d) => `${esc(d.docket)} (${d.count})`).join(", ");
      const newest = b.newest
        .map((n) => `<li><span class="fcc-date">${esc(niceDate(n.date))}</span> <a href="${esc(n.url)}" target="_blank" rel="noreferrer">${esc(n.summary)}</a></li>`)
        .join("");
      const extra =
        b.id === "unknown"
          ? `<p class="fcc-note">${c.unknown.none} matched no rule · ${c.unknown.conflict} matched rules from more than one bucket${
              Object.keys(c.unknown.pairs).length
                ? ` (${Object.entries(c.unknown.pairs).map(([k, n]) => `${esc(k.split("+").map(label).join(" + "))}: ${n}`).join("; ")})`
                : ""
            }.</p>`
          : "";
      return `<li class="fcc-bucket b-${esc(b.id)}">
        ${b.description ? `<div class="fcc-up"><p class="fcc-desc">${esc(b.description)}</p></div>` : ""}
        <div class="fcc-down">
          <div class="fcc-bucket-head"><b>${esc(b.label)}</b><span class="fcc-count">${b.count} · ${pct}%</span></div>
          ${sparkline(b, c.monthRange)}
          ${dockets ? `<div class="fcc-note">Busiest dockets: ${dockets}</div>` : ""}
          ${extra}
          ${newest ? `<details><summary>Newest ${b.newest.length}</summary><ol class="fcc-list">${newest}</ol></details>` : ""}
        </div>
      </li>`;
    })
    .join("");
  const rules = c.rules.map((r) => `<li><b>${esc(label(r.bucket))}</b>: ${esc(r.why)}</li>`).join("");
  return `
    <h3 class="fcc-sub">By technology</h3>
    <div class="fcc-strip" role="img" aria-label="Filings per technology bucket">${strip}</div>
    <ul class="fcc-buckets">${rows}</ul>
    <details class="fcc-rules"><summary>How filings are grouped</summary>
      <p class="fcc-note">Each filing is matched on its docket numbers, the FCC's docket descriptions, its document file names, submission type and file number, nothing else. ${esc(c.unknownRule)}</p>
      ${c.frontRule ? `<p class="fcc-note">Each row's faint line is that group's filings per month since ${esc(monthLabel(c.monthRange?.first ?? ""))}, scaled to its own busiest month; small marks above it are new-front months. ${esc(c.frontRule)}</p>` : ""}
      <ul class="fcc-note">${rules}</ul>
    </details>`;
}

function updatedLine(s: FccStatus | null, data: FccData): string {
  const when = (s?.dataAsOf ?? data.generatedAt).slice(0, 10);
  const checked = s?.lastRun ? s.lastRun.slice(0, 10) : null;
  const state = s && s.status !== "ok" ? ` · last check ${esc(niceDate(checked ?? when))} failed, showing earlier data` : "";
  return `<p class="fcc-updated">FCC data updated ${esc(niceDate(when))}${state}</p>`;
}

export async function fillFccSection(root: ParentNode): Promise<void> {
  const box = root.querySelector<HTMLElement>("#fcc-box");
  if (!box) return;
  try {
    const res = await fetch(publicUrl("data/fcc.json"));
    if (!res.ok) throw new Error(String(res.status));
    const data = (await res.json()) as FccData;
    const status = await fetch(publicUrl("data/fcc-status.json"))
      .then((r) => (r.ok ? (r.json() as Promise<FccStatus>) : null))
      .catch(() => null);
    const last12 = data.months.reduce((a, m) => a + m.count, 0);
    const list = data.recent
      .map(
        (r) =>
          `<li><span class="fcc-date">${esc(niceDate(r.date))}</span>${r.docket ? ` <span class="fcc-docket">${esc(r.docket)}</span>` : ""}${r.kind === "Order" ? ` <span class="fcc-order">FCC order</span>` : ""}<br><a href="${esc(r.url)}" target="_blank" rel="noreferrer">${esc(r.summary)}</a></li>`,
      )
      .join("");
    box.innerHTML = `
      <p class="fcc-total"><b>${data.total.toLocaleString()}</b> ECFS filings by SpaceX since ${esc(niceDate(data.firstDate ?? ""))} ·
        <b>${data.years.at(-1)?.count ?? 0}</b> in ${esc(data.years.at(-1)?.year ?? "")} · <b>${last12}</b> in the last 12 months</p>
      ${charts(data)}
      <p class="fcc-note">Bars: filings per year (number above each bar), line: running total. Lower chart: per month, last 12 months (the current month is partial).</p>
      ${data.clusters ? clusterView(data.clusters, data.total) : ""}
      <div id="fcc-conc" class="fcc-conc"></div>
      <h3 class="fcc-sub">Latest filings and orders</h3>
      <ol class="fcc-list">${list}</ol>
      <p class="fcc-note">${esc(data.method)} ${esc(data.excludes)} Built ${esc(niceDate(data.generatedAt.slice(0, 10)))} by <code>npm run fetch-data</code>.
        Source: <a href="https://www.fcc.gov/ecfs/" target="_blank" rel="noreferrer">FCC ECFS</a> and
        <a href="https://docs.fcc.gov/" target="_blank" rel="noreferrer">FCC EDOCS</a>.</p>
      ${updatedLine(status, data)}`;
    const conc = box.querySelector<HTMLElement>("#fcc-conc");
    if (conc) mountConcordance(conc);
  } catch {
    box.textContent = "FCC filing list unavailable in this build.";
  }
}
