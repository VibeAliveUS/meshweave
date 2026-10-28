import { publicUrl } from "./public-url";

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

export async function fillFccSection(root: ParentNode): Promise<void> {
  const box = root.querySelector<HTMLElement>("#fcc-box");
  if (!box) return;
  try {
    const res = await fetch(publicUrl("data/fcc.json"));
    if (!res.ok) throw new Error(String(res.status));
    const data = (await res.json()) as FccData;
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
      <ol class="fcc-list">${list}</ol>
      <p class="fcc-note">${esc(data.method)} ${esc(data.excludes)} Built ${esc(niceDate(data.generatedAt.slice(0, 10)))} by <code>npm run fetch-data</code>.
        Source: <a href="https://www.fcc.gov/ecfs/" target="_blank" rel="noreferrer">FCC ECFS</a> and
        <a href="https://docs.fcc.gov/" target="_blank" rel="noreferrer">FCC EDOCS</a>.</p>`;
  } catch {
    box.textContent = "FCC filing list unavailable in this build.";
  }
}
