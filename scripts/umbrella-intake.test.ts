import assert from "node:assert/strict";
import { test } from "node:test";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { deflateSync, inflateSync } from "node:zlib";
import {
  emptyQueue, extractFigures, findDate, formatAmount, htmlMeta, htmlToText, intake, isPaidSource, makeSource,
  mergeQueues, PaidSourceError, pdfToText, sourceKind,
} from "../src/umbrella-intake.ts";
// @ts-ignore plain JS module
import { checkLookup, countyFor, PoliteLimiter, COUNTIES } from "./county-lookup.mjs";

const NOW = "2026-10-28T16:00:00.000Z";
const news = (outlet: string, url: string, text: string, date = "2026-10-20") => ({ text, outlet, url, date, via: "paste" as const, title: `${outlet} story` });

test("extracts amount, currency, company, metric, date and snippet", () => {
  const src = makeSource(news("Reuters", "https://www.reuters.com/a", ""), NOW);
  const [f, ...rest] = extractFigures("SpaceX reported revenue of $18.7 billion in 2025, up from 2024.", src);
  assert.equal(rest.length, 0);
  assert.deepEqual([f.company, f.metric, f.amount, f.unit, f.valueM, f.date], ["SpaceX", "revenue", 18.7e9, "USD", 18700, "2025"]);
  assert.match(f.snippet, /\$18\.7 billion/);
});

test("two amounts in one sentence get the nearest metric", () => {
  const src = makeSource(news("CNBC", "https://www.cnbc.com/x", ""), NOW);
  const figs = extractFigures("xAI raised $6 billion in a round that valued xAI at $50 billion in December 2024.", src);
  assert.deepEqual(figs.map((f) => [f.metric, f.amount]), [["funding", 6e9], ["valuation", 50e9]]);
  assert.ok(figs.every((f) => f.company === "xAI" && f.date === "2024-12"));
});

test("land acres, euros and word amounts", () => {
  const src = makeSource({ text: "", via: "paste", outlet: "Commercial Appeal" }, NOW);
  const figs = extractFigures("xAI bought 186.13 acres for Colossus 2. Tesla will spend 4 billion euros in Berlin.", src);
  assert.deepEqual(figs.map((f) => [f.company, f.metric, f.amount, f.unit]), [["xAI", "land", 186.13, "acres"], ["Tesla", "other", 4e9, "EUR"]]);
  assert.equal(formatAmount(figs[0]), "186.13 acres");
  assert.equal(formatAmount({ amount: 18.674e9, unit: "USD" }), "$18.7B");
  assert.equal(formatAmount({ amount: 6e9, unit: "USD" }), "$6B");
});

test("dates and periods", () => {
  assert.deepEqual(findDate("on June 10, 2026 the company"), { date: "2026-06-10", period: null });
  assert.deepEqual(findDate("revenue in Q3 2026 rose"), { date: "2026", period: "Q3 2026" });
  assert.deepEqual(findDate("for fiscal 2025"), { date: "2025", period: "FY2025" });
  assert.deepEqual(findDate("FY25 sales"), { date: "2025", period: "FY2025" });
  assert.deepEqual(findDate("SpaceX had 2025 revenue of $18.6 billion"), { date: "2025", period: null });
  assert.deepEqual(findDate("no date here, $2025 million"), { date: null, period: null });
});

test("one news report is an estimate, unconfirmed", () => {
  const r = intake(emptyQueue(), news("Reuters", "https://www.reuters.com/a", "SpaceX revenue was $18.7 billion in 2025."), NOW);
  const [f] = r.queue.figures;
  assert.deepEqual([f.basis, f.status], ["estimate", "unconfirmed"]);
  assert.ok(f.flags.includes("single news report"));
});

test("a second independent outlet corroborates (within 2%)", () => {
  let q = intake(emptyQueue(), news("Reuters", "https://www.reuters.com/a", "SpaceX revenue was $18.7 billion in 2025."), NOW).queue;
  q = intake(q, news("SpaceNews", "https://spacenews.com/b", "SpaceX had 2025 revenue of about $18.6 billion."), NOW).queue;
  assert.deepEqual(q.figures.map((f) => [f.status, f.basis]), [["corroborated", "reported"], ["corroborated", "reported"]]);
  assert.equal(q.figures[0].corroboratedBy[0], q.sources[1].id);
});

test("the same outlet twice does not corroborate", () => {
  let q = intake(emptyQueue(), news("Reuters", "https://www.reuters.com/a", "SpaceX revenue was $18.7 billion in 2025."), NOW).queue;
  q = intake(q, news("Reuters", "https://www.reuters.com/b", "In 2025 SpaceX revenue reached $18.7 billion."), NOW).queue;
  assert.ok(q.figures.every((f) => f.status === "unconfirmed" && f.flags.includes("same outlet only")));
});

test("a far-off figure does not corroborate", () => {
  let q = intake(emptyQueue(), news("Reuters", "https://www.reuters.com/a", "SpaceX revenue was $18.7 billion in 2025."), NOW).queue;
  q = intake(q, news("CNBC", "https://www.cnbc.com/b", "SpaceX revenue was $15.5 billion in 2025."), NOW).queue;
  assert.ok(q.figures.every((f) => f.status === "unconfirmed"));
});

test("a filing is ready and corroborates news", () => {
  let q = intake(emptyQueue(), news("Reuters", "https://www.reuters.com/a", "SpaceX revenue was $18.7 billion in 2025."), NOW).queue;
  q = intake(q, { text: "Space Exploration Technologies total revenue for fiscal 2025 was $18,674 million.", url: "https://www.sec.gov/Archives/x.htm", via: "url" }, NOW).queue;
  const [n, s] = q.figures;
  assert.equal(s.basis, "filing");
  assert.equal(s.status, "ready");
  assert.equal(n.status, "corroborated");
});

test("merger and deal terms always wait for approval, even when corroborated", () => {
  const t = "SpaceX agreed to acquire xAI in a share exchange valuing the deal at $250 billion in February 2026.";
  let q = intake(emptyQueue(), news("Reuters", "https://www.reuters.com/m", t), NOW).queue;
  q = intake(q, news("CNBC", "https://www.cnbc.com/m", t.replace("agreed to acquire", "will merge with")), NOW).queue;
  assert.ok(q.figures.length >= 2);
  for (const f of q.figures) {
    assert.equal(f.needsApproval, true);
    assert.equal(f.status, "needs-approval");
    assert.ok(f.flags.includes("merger or deal terms"));
  }
});

test("a land sale price is a deal and waits; its acreage is land", () => {
  const t = "An affiliate of Phoenix Investors sold the 217 acres Colossus I data center site in Memphis to a subsidiary of SpaceX for $185 million in May 2026.";
  const r = intake(emptyQueue(), { text: t, via: "paste", outlet: "PR Newswire", url: "https://www.prnewswire.com/news-releases/x.html" }, NOW);
  const price = r.figures.find((f) => f.unit === "USD")!;
  const land = r.figures.find((f) => f.unit === "acres")!;
  assert.deepEqual([price.company, price.metric, price.valueM, price.status], ["SpaceX", "deal", 185, "needs-approval"]);
  assert.deepEqual([land.metric, land.amount, land.status], ["land", 217, "unconfirmed"]);
});

test("paid sources are refused, by URL or outlet name", () => {
  assert.throws(() => intake(emptyQueue(), news("Bloomberg", "https://www.bloomberg.com/news/x", "SpaceX revenue was $18.7 billion.")), PaidSourceError);
  assert.throws(() => makeSource({ text: "x", via: "paste", outlet: "The Information" }), PaidSourceError);
  assert.throws(() => makeSource({ text: "x", via: "paste", url: "https://www.wsj.com/articles/y" }), PaidSourceError);
  assert.equal(isPaidSource("https://www.reuters.com/a", "Reuters"), false);
  const bad = { ...emptyQueue(), sources: [{ ...makeSource({ text: "y", via: "paste", outlet: "Reuters" }), outlet: "Bloomberg" }] };
  assert.throws(() => mergeQueues(emptyQueue(), bad), PaidSourceError);
});

test("source kinds", () => {
  assert.equal(sourceKind("www.sec.gov"), "filing");
  assert.equal(sourceKind("efts.sec.gov"), "filing");
  assert.equal(sourceKind("x.ai"), "company");
  assert.equal(sourceKind("www.assessor.shelbycountytn.gov"), "county");
  assert.equal(sourceKind("esearch.bastropcad.org"), "county");
  assert.equal(sourceKind("electrek.co"), "news");
});

test("HTML pages give text plus title, outlet and date", () => {
  const html = `<html><head><title>T</title><meta property="og:site_name" content="SpaceNews"><meta property="article:published_time" content="2026-10-21T10:00:00Z"></head>
    <body><script>var a = "$9 billion";</script><article><p>Starlink revenue hit $11.8 billion in 2025.</p></article></body></html>`;
  assert.deepEqual(htmlMeta(html), { title: "T", outlet: "SpaceNews", date: "2026-10-21" });
  assert.equal(htmlToText(html).includes("$9 billion"), false);
  const r = intake(emptyQueue(), { text: html, via: "file", fileName: "a.html" }, NOW);
  assert.equal(r.source.outlet, "SpaceNews");
  assert.deepEqual(r.figures.map((f) => [f.company, f.metric, f.amount]), [["SpaceX", "revenue", 11.8e9]]);
});

test("SEC statement table pages: scale, column dates, row labels", () => {
  const text = [
    "Summary of Significant Accounting Policies - Schedule of Disaggregation of Revenue by Major Source (Details) - USD ($)",
    "$ in Millions", "12 Months Ended", "Dec. 31, 2025", "Dec. 31, 2024",
    "Disaggregation Of Revenue [Line Items]", "Revenues", "$ 94,827", "$ 97,690",
    "Automotive sales", "Disaggregation Of Revenue [Line Items]", "Revenues", "65,821", "(72,480)",
    "X", "- Definition Line items represent financial concepts 1,234",
  ].join("\n");
  const r = intake(emptyQueue(), { text, via: "url", url: "https://www.sec.gov/Archives/edgar/data/1318605/x/R44.htm", company: "Tesla" }, NOW);
  assert.deepEqual(r.figures.map((f) => [f.company, f.metric, f.valueM, f.date, f.status]), [
    ["Tesla", "revenue", 94827, "2025-12-31", "ready"],
    ["Tesla", "revenue", 97690, "2024-12-31", "ready"],
    ["Tesla", "revenue", 65821, "2025-12-31", "ready"],
    ["Tesla", "revenue", -72480, "2024-12-31", "ready"],
  ]);
  assert.match(r.figures[0].snippet, /^Revenues: \$ 94,827 \(2025-12-31\), \$ in Millions/);
  assert.equal(r.source.company, "Tesla");
});

test("re-adding the same source adds nothing", () => {
  const input = news("Reuters", "https://www.reuters.com/a", "SpaceX revenue was $18.7 billion in 2025.");
  const a = intake(emptyQueue(), input, NOW);
  const b = intake(a.queue, input, NOW);
  assert.equal(b.duplicate, true);
  assert.equal(b.added, 0);
  assert.equal(b.queue.figures.length, 1);
});

function tinyPdf(content: string): Uint8Array {
  const z = deflateSync(Buffer.from(content, "latin1"));
  const head = Buffer.from(`%PDF-1.4\n1 0 obj\n<< /Type /Catalog >>\nendobj\n4 0 obj\n<< /Length ${z.length} /Filter /FlateDecode >>\nstream\n`, "latin1");
  return new Uint8Array(Buffer.concat([head, z, Buffer.from("\nendstream\nendobj\n%%EOF\n", "latin1")]));
}

test("PDF text layer, flate-compressed, Tj and TJ", async () => {
  const pdf = tinyPdf("BT /F1 12 Tf 72 712 Td (Tesla total revenues were ) Tj [($94,827 million) -300 (for fiscal 2025.)] TJ ET");
  const text = await pdfToText(pdf, async (u) => new Uint8Array(inflateSync(u)));
  assert.match(text, /Tesla total revenues were \$94,827 million for fiscal 2025\./);
});

test("CLI writes only the queue file it is given", () => {
  const dir = mkdtempSync(join(tmpdir(), "umbrella-"));
  const queue = join(dir, "q.json");
  const art = join(dir, "a.txt");
  writeFileSync(art, "SpaceX revenue was $18.7 billion in 2025.");
  const out = execFileSync(process.execPath, ["scripts/umbrella-intake.mjs", "--file", art, "--outlet", "Reuters", "--url", "https://www.reuters.com/a", "--queue", queue], { encoding: "utf8" });
  assert.match(out, /unconfirmed/);
  const q = JSON.parse(readFileSync(queue, "utf8"));
  assert.equal(q.figures.length, 1);
  assert.equal(q.sources[0].url, "https://www.reuters.com/a");
  const dry = join(dir, "dry.json");
  execFileSync(process.execPath, ["scripts/umbrella-intake.mjs", "--text", "Tesla revenue was $94.8 billion in 2025.", "--outlet", "CNBC", "--queue", dry, "--dry-run"]);
  assert.equal(existsSync(dry), false);
});

test("shipped queue file is a valid, empty-or-reviewable queue", () => {
  // The shipped queue is kept locally and not published; fall back to an empty queue when absent.
  const shipped = "public/data/umbrella-intake.json";
  const q = existsSync(shipped) ? JSON.parse(readFileSync(shipped, "utf8")) : emptyQueue();
  assert.equal(q.version, 1);
  assert.ok(Array.isArray(q.figures) && Array.isArray(q.sources));
  for (const f of q.figures) if (f.needsApproval) assert.equal(f.status, "needs-approval");
});

test("county lookups: allowlist and polite pace", async () => {
  assert.equal(countyFor("https://www.assessor.shelbycountytn.gov/propertySearch").id, "shelby-tn");
  assert.equal(countyFor("https://cameroncad.org/property-search").id, "cameron-tx");
  assert.equal(countyFor("https://esearch.bastropcad.org/").id, "bastrop-tx");
  assert.throws(() => checkLookup("https://www.traviscad.org/"), /not one of the approved/);
  assert.equal(COUNTIES.counties.length, 3);
  let t = 0;
  const waits: number[] = [];
  const lim = new PoliteLimiter({ minIntervalMs: 10000, maxRequestsPerRun: 2 }, { now: () => t, sleep: async (ms: number) => { waits.push(ms); t += ms; } });
  await lim.take();
  t += 3000;
  await lim.take();
  assert.deepEqual(waits, [7000]);
  await assert.rejects(lim.take(), /limit/);
});
