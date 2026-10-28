/*
 * "Starlink at the FCC": SpaceX filings in ECFS (the FCC's docketed-proceedings system) plus a short
 * hand-checked list of FCC orders (scripts/fcc-orders.json, EDOCS has no simple public filer API).
 * Counts are every ECFS filing whose filer is exactly one of FILERS, de-duplicated by submission id.
 * Not counted: satellite and earth-station applications in ICFS/IBFS, ULS licence filings, FCC
 * orders themselves, and filings made under other names (law firms, affiliates).
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const FILERS = ["Space Exploration Technologies Corp.", "Space Exploration Holdings, LLC", "Starlink"];
const API = "https://publicapi.fcc.gov/ecfs/filings";
const KEY = process.env.FCC_API_KEY || "DEMO_KEY";
const PREFIX = { WTB: "WT", WCB: "WC", OET: "ET", IB: "IB", SB: "SB", GN: "GN", MB: "MB", PSHSB: "PS", CGB: "CG", EB: "EB", OGC: "GC" };

async function page(name, offset) {
  const q = new URLSearchParams({ api_key: KEY, "filers.name": name, sort: "date_received,DESC", limit: "100", offset: String(offset) });
  for (let tryNo = 0; tryNo < 4; tryNo++) {
    const res = await fetch(`${API}?${q}`);
    if (res.ok) return (await res.json()).filing ?? [];
    await new Promise((r) => setTimeout(r, 3000 * (tryNo + 1)));
  }
  throw new Error(`ECFS ${name} @${offset} failed`);
}

/** ECFS stamps receipt in UTC; the FCC's own pages date filings in Eastern time. */
function eastern(iso) {
  return new Date(iso).toLocaleDateString("en-CA", { timeZone: "America/New_York" });
}

function docket(p) {
  if (/^[A-Z]{2,}-/.test(p.name)) return p.name;
  return `${PREFIX[p.bureau_code] ?? p.bureau_code ?? ""} ${p.name}`.trim();
}

function title(filing) {
  const doc = filing.documents?.[0];
  const name = (doc?.filename ?? doc?.description ?? "").replace(/\.(pdf|docx?|txt)$/i, "").replace(/\s+/g, " ").replace(/^(\d{4}-\d{2}-\d{2}|\d{8})\s*-?\s*/, "").trim();
  const type = (filing.submissiontype?.description ?? "Filing").replace(/EXPARTE/i, "EX PARTE");
  const nice = type.charAt(0) + type.slice(1).toLowerCase();
  return name ? `${nice} · ${name}` : nice;
}

const seen = new Map();
try {
  for (const name of FILERS) {
    for (let offset = 0; ; offset += 100) {
      const rows = await page(name, offset);
      for (const row of rows) seen.set(row.id_submission, row);
      if (rows.length < 100) break;
    }
  }
} catch (err) {
  /* DEMO_KEY is rate-limited (about 30 calls an hour); keep the last good fcc.json rather than a partial count. */
  console.warn(`fcc.json not refreshed: ${err.message}. Set FCC_API_KEY (api.data.gov) to avoid DEMO_KEY limits.`);
  process.exit(0);
}
const filings = [...seen.values()]
  .filter((f) => f.date_received && !f.date_received.startsWith("3"))
  .sort((a, b) => b.date_received.localeCompare(a.date_received));

const byYear = {};
const byMonth = {};
for (const f of filings) {
  const d = eastern(f.date_received);
  byYear[d.slice(0, 4)] = (byYear[d.slice(0, 4)] ?? 0) + 1;
  byMonth[d.slice(0, 7)] = (byMonth[d.slice(0, 7)] ?? 0) + 1;
}
const now = new Date();
const months = [];
for (let k = 11; k >= 0; k--) {
  const m = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - k, 1)).toISOString().slice(0, 7);
  months.push({ month: m, count: byMonth[m] ?? 0 });
}
let running = 0;
const years = Object.keys(byYear)
  .sort()
  .map((y) => ({ year: y, count: byYear[y], cumulative: (running += byYear[y]) }));

const ecfsRecent = filings.slice(0, 20).map((f) => ({
  date: eastern(f.date_received),
  docket: (f.proceedings ?? []).slice(0, 2).map(docket).join(", "),
  kind: "ECFS",
  summary: title(f),
  url: `https://www.fcc.gov/ecfs/document/${f.id_submission}/1`,
  id: f.id_submission,
}));
const orders = JSON.parse(readFileSync(join(root, "scripts", "fcc-orders.json"), "utf8"));
const recent = [...ecfsRecent, ...orders].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 13);

const out = {
  generatedAt: new Date().toISOString(),
  filers: FILERS,
  total: filings.length,
  firstDate: filings.length ? eastern(filings[filings.length - 1].date_received) : null,
  years,
  months,
  recent,
  method:
    "Every ECFS filing whose filer name is exactly one of the three SpaceX names, from publicapi.fcc.gov/ecfs/filings, de-duplicated by submission id and dated by receipt in U.S. Eastern time. Orders are a short hand-checked list from docs.fcc.gov.",
  excludes:
    "Not counted: satellite and earth-station applications in ICFS/IBFS, ULS licence filings, FCC orders, and filings submitted under other names (law firms, affiliates).",
};
writeFileSync(join(root, "public", "data", "fcc.json"), JSON.stringify(out, null, 1));
console.log(`fcc.json: ${out.total} ECFS filings since ${out.firstDate}; ${recent.length} recent items`);
