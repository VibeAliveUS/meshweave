/*
 * "Starlink at the FCC": SpaceX filings in ECFS (the FCC's docketed-proceedings system) plus a short
 * hand-checked list of FCC orders (scripts/fcc-orders.json, EDOCS has no simple public filer API).
 * Counts are every ECFS filing whose filer is exactly one of FILERS, de-duplicated by submission id.
 * Not counted: satellite and earth-station applications in ICFS/IBFS, ULS licence filings, FCC
 * orders themselves, and filings made under other names (law firms, affiliates).
 *
 * Also groups every filing into technology buckets with scripts/fcc-classify.mjs and writes
 * public/data/fcc-status.json for the unattended weekly run, and public/data/fcc-concordance.json
 * (the info page's loop diagram, scripts/fcc-concordance.mjs):
 *   FCC_API_KEY=<api.data.gov key> node scripts/fetch-fcc.mjs        (falls back to DEMO_KEY)
 *   node scripts/fetch-fcc.mjs --from build/ecfs.json                  (classify a saved raw pull, no network)
 *   node scripts/fetch-fcc.mjs --save-raw build/ecfs.json              (also keep the raw pull)
 */
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { clusterFilings } from "./fcc-classify.mjs";
import { buildConcordance } from "./fcc-concordance.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const FILERS = ["Space Exploration Technologies Corp.", "Space Exploration Holdings, LLC", "Starlink"];
const API = "https://publicapi.fcc.gov/ecfs/filings";
const KEY = process.env.FCC_API_KEY?.trim() || "DEMO_KEY";
const arg = (flag) => {
  const k = process.argv.indexOf(flag);
  return k > 0 ? process.argv[k + 1] : undefined;
};
const FROM = arg("--from");
const SAVE_RAW = arg("--save-raw");
const dataDir = join(root, "public", "data");
const fccPath = join(dataDir, "fcc.json");
const statusPath = join(dataDir, "fcc-status.json");
const prev = existsSync(fccPath) ? JSON.parse(readFileSync(fccPath, "utf8")) : null;
const runAt = new Date().toISOString();

function writeStatus(status, extra) {
  const out = { lastRun: runAt, status, newFilings: 0, unknownCount: prev?.clusters?.unknown ? prev.clusters.buckets.find((b) => b.id === "unknown")?.count ?? null : null,
    dataAsOf: prev?.generatedAt ?? null, total: prev?.total ?? null, key: KEY === "DEMO_KEY" ? "DEMO_KEY" : "FCC_API_KEY", ...extra };
  writeFileSync(statusPath, JSON.stringify(out, null, 1) + "\n");
}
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
  if (FROM) {
    for (const row of JSON.parse(readFileSync(FROM, "utf8"))) seen.set(row.id_submission, row);
  } else for (const name of FILERS) {
    for (let offset = 0; ; offset += 100) {
      const rows = await page(name, offset);
      for (const row of rows) seen.set(row.id_submission, row);
      if (rows.length < 100) break;
    }
  }
} catch (err) {
  /* DEMO_KEY is rate-limited (about 30 calls an hour); keep the last good fcc.json rather than a partial count. */
  console.warn(`fcc.json not refreshed: ${err.message}. Set FCC_API_KEY (api.data.gov) to avoid DEMO_KEY limits.`);
  writeStatus("error", { error: String(err.message).slice(0, 200) });
  process.exit(0);
}
if (SAVE_RAW && !FROM) mkdirSync(dirname(SAVE_RAW), { recursive: true }), writeFileSync(SAVE_RAW, JSON.stringify([...seen.values()]));
/* A saved pull keeps the date it was fetched (the file time), so a re-classify does not pretend to be new data. */
const asOf = FROM ? (prev?.generatedAt ?? statSync(FROM).mtime.toISOString()) : runAt;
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
const now = new Date(asOf);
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

const clusters = clusterFilings(filings, { eastern, docket, title });
const { perFiling, ...clusterSummary } = clusters;

const out = {
  generatedAt: asOf,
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
  clusters: clusterSummary,
  filings: perFiling,
};
const prevIds = new Set((prev?.filings ?? []).map((f) => f.id));
const newFilings = prev?.filings ? perFiling.filter((f) => !prevIds.has(f.id)).length : Math.max(0, out.total - (prev?.total ?? 0));
writeFileSync(fccPath, JSON.stringify(out, null, 1));
const concordance = buildConcordance(filings, new Map(perFiling.map((f) => [f.id, f.bucket])), { eastern, docket, title });
writeFileSync(join(dataDir, "fcc-concordance.json"), JSON.stringify({ generatedAt: asOf, ...concordance }) + "\n");
writeStatus("ok", {
  newFilings,
  unknownCount: clusterSummary.buckets.find((b) => b.id === "unknown").count,
  dataAsOf: asOf,
  total: out.total,
  source: FROM ? "saved ECFS pull" : "ECFS public API",
});
console.log(`fcc.json: ${out.total} ECFS filings since ${out.firstDate}; ${recent.length} recent items; ${newFilings} new`);
console.log(`fcc-concordance.json: ${concordance.counts.pruned.total} loops drawn (${concordance.counts.pruned.sameDocket} docket, ${concordance.counts.pruned.sameGroup} group, ${concordance.counts.pruned.loose} loose) of ${concordance.counts.unpruned.total} links`);
console.log(clusterSummary.buckets.map((b) => `${b.id} ${b.count}`).join(" · "), `(unknown: ${clusterSummary.unknown.none} no rule, ${clusterSummary.unknown.conflict} conflict)`);
