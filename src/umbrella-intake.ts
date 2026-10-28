/*
 * Umbrella data intake: a review queue for Tesla / SpaceX / xAI figures that Mo pastes in or uploads.
 * No account sign-ins, free sources only. Shared by the in-app Info panel (src/umbrella-ui.ts) and the
 * node script (scripts/umbrella-intake.mjs). Pure functions, no DOM and no node APIs, so both can use it.
 *
 * Rules (Mo, 2026-10-28):
 *  - Free sources only. Paywalled outlets are refused, not fetched or parsed.
 *  - A figure backed by one news report is an estimate and stays unconfirmed until a second,
 *    independent source (a different outlet, or a filing) gives the same figure.
 *  - Merger and deal-term figures always wait for Mo's approval, corroborated or not.
 *  - Everything lands in the queue (public/data/umbrella-intake.json). Nothing here writes chart data;
 *    promoting a figure into the umbrella data Page is a separate, manual step.
 */

/** Same vocabulary as the umbrella data Page: filing, company statement, credible press, estimate. */
export type Basis = "filing" | "company" | "reported" | "estimate";
export type Metric = "revenue" | "valuation" | "funding" | "deal" | "land" | "other";
export type SourceKind = "filing" | "company" | "county" | "news";
export type FigureStatus = "unconfirmed" | "corroborated" | "ready" | "needs-approval";
export type Unit = "USD" | "EUR" | "GBP" | "acres";

export interface IntakeSource {
  id: string;
  title: string;
  outlet: string;
  url: string | null;
  date: string | null;
  kind: SourceKind;
  via: "paste" | "url" | "file" | "import";
  fileName?: string;
  /** Company the whole source is about, when the text itself does not say (e.g. an SEC table page). */
  company?: string;
  addedAt: string;
}

export interface Figure {
  id: string;
  company: string | null;
  metric: Metric;
  amount: number;
  unit: Unit;
  /** Money only: the amount in millions of its own currency (USD M matches the Page's units). */
  valueM: number | null;
  date: string | null;
  period: string | null;
  snippet: string;
  sourceId: string;
  basis: Basis;
  status: FigureStatus;
  needsApproval: boolean;
  corroboratedBy: string[];
  flags: string[];
}

export interface IntakeQueue {
  version: 1;
  updatedAt: string | null;
  note: string;
  rules: string[];
  sources: IntakeSource[];
  figures: Figure[];
}

export const QUEUE_NOTE =
  "Review queue only. Nothing here is in the umbrella chart until Mo promotes it by hand.";
export const QUEUE_RULES = [
  "Free sources only; paywalled outlets are refused.",
  "One news report = estimate, unconfirmed until a second independent source gives the same figure (within 2%).",
  "Merger and deal-term figures always wait for Mo's approval, even when corroborated.",
  "Filings (SEC, FCC, county records) and company statements are ready for review but still not applied automatically.",
];

export function emptyQueue(): IntakeQueue {
  return { version: 1, updatedAt: null, note: QUEUE_NOTE, rules: [...QUEUE_RULES], sources: [], figures: [] };
}

/* ---------- sources ---------- */

/** Paid or hard-paywalled outlets. Mo: free sources only, so these are refused outright. */
export const PAID_HOSTS = [
  "bloomberg.com", "wsj.com", "theinformation.com", "ft.com", "barrons.com", "economist.com",
  "pitchbook.com", "crunchbase.com", "nytimes.com", "washingtonpost.com", "businessinsider.com",
];
const FILING_HOSTS = ["sec.gov", "fcc.gov", "uspto.gov"];
const COMPANY_HOSTS = ["spacex.com", "starlink.com", "x.ai", "tesla.com", "neuralink.com", "boringcompany.com"];
/** Official county record portals for the three sites in scripts/umbrella-counties.json. */
export const COUNTY_HOSTS = ["assessor.shelbycountytn.gov", "cameroncad.org", "cameron.prodigycad.com", "bastropcad.org"];

const onHost = (host: string, list: string[]) => list.some((h) => host === h || host.endsWith(`.${h}`));
const bare = (h: string) => h.trim().toLowerCase().replace(/^www\./, "");

export function hostOf(url: string | null | undefined): string {
  if (!url) return "";
  try {
    return bare(new URL(url).hostname);
  } catch {
    return "";
  }
}

export function isPaidHost(host: string): boolean {
  return onHost(bare(host), PAID_HOSTS);
}

/** Outlet names typed without a URL. */
const PAID_NAMES = /^(bloomberg(?: news)?|the wall street journal|wall street journal|wsj|the information|financial times|ft|barron'?s|the economist|pitchbook)$/i;

/** True when the URL's host or the typed outlet is a paid source. */
export function isPaidSource(url: string | null, outlet: string | null): boolean {
  const host = hostOf(url);
  const o = bare(outlet ?? "");
  return (!!host && isPaidHost(host)) || (!!o && (isPaidHost(o) || PAID_NAMES.test(o)));
}

export function sourceKind(host: string): SourceKind {
  const h = bare(host);
  if (onHost(h, COUNTY_HOSTS)) return "county";
  if (onHost(h, FILING_HOSTS)) return "filing";
  if (onHost(h, COMPANY_HOSTS)) return "company";
  return "news";
}

export function baseBasis(kind: SourceKind): Basis {
  return kind === "filing" || kind === "county" ? "filing" : kind === "company" ? "company" : "estimate";
}

/** Small stable hash for ids (FNV-1a, hex). */
export function hashId(s: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(16).padStart(8, "0");
}

/* ---------- HTML and text ---------- */

const ENT: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", rsquo: "’", lsquo: "‘", rdquo: "”", ldquo: "“", mdash: "—", ndash: "–", hellip: "…" };

export function decodeEntities(s: string): string {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e: string) => {
    if (e[0] === "#") {
      const n = e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return Number.isFinite(n) ? String.fromCodePoint(n) : m;
    }
    return ENT[e.toLowerCase()] ?? m;
  });
}

export interface HtmlMeta { title: string | null; outlet: string | null; date: string | null }

function metaContent(html: string, key: string): string | null {
  const re = new RegExp(`<meta[^>]+(?:property|name|itemprop)=["']${key}["'][^>]*>`, "i");
  const tag = html.match(re)?.[0];
  const c = tag?.match(/content=["']([^"']*)["']/i)?.[1];
  return c ? decodeEntities(c).trim() : null;
}

export function htmlMeta(html: string): HtmlMeta {
  const title = metaContent(html, "og:title") ?? html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.trim() ?? null;
  const outlet = metaContent(html, "og:site_name");
  const raw = metaContent(html, "article:published_time") ?? metaContent(html, "datePublished") ?? metaContent(html, "date") ??
    html.match(/<time[^>]+datetime=["']([^"']+)["']/i)?.[1] ?? null;
  const date = raw?.match(/\d{4}-\d{2}-\d{2}/)?.[0] ?? null;
  return { title: title ? decodeEntities(title).replace(/\s+/g, " ") : null, outlet, date };
}

export function htmlToText(html: string): string {
  return decodeEntities(
    html
      .replace(/<(script|style|noscript|svg|nav|footer|header|form)[\s\S]*?<\/\1>/gi, " ")
      .replace(/<!--[\s\S]*?-->/g, " ")
      .replace(/<(br|\/p|\/div|\/li|\/h[1-6]|\/tr)[^>]*>/gi, "\n")
      .replace(/<[^>]+>/g, " "),
  )
    .replace(/[ \t\u00a0]+/g, " ")
    .replace(/\s*\n\s*/g, "\n")
    .trim();
}

export function looksLikeHtml(s: string): boolean {
  return /<(html|body|article|p|div)[\s>]/i.test(s.slice(0, 5000));
}

/* ---------- PDF (best effort, no dependencies) ---------- */

export type Inflate = (data: Uint8Array) => Promise<Uint8Array>;

function latin1(u: Uint8Array): string {
  let s = "";
  for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode(...u.subarray(i, i + 0x8000));
  return s;
}

function pdfString(s: string): string {
  return s.replace(/\\([nrtbf()\\]|[0-7]{1,3}|\r?\n)/g, (_m, e: string) => {
    if (/^[0-7]+$/.test(e)) return String.fromCharCode(parseInt(e, 8));
    return ({ n: "\n", r: "\r", t: "\t", b: "", f: "", "(": "(", ")": ")", "\\": "\\" } as Record<string, string>)[e] ?? "";
  });
}

/** Text from PDF content-stream operators (Tj, TJ, ', "). Good for simple text PDFs; scans give nothing. */
export function pdfContentText(content: string): string {
  const out: string[] = [];
  const re = /\[((?:\((?:\\.|[^\\)])*\)|[^\]])*)\]\s*TJ|\(((?:\\.|[^\\)])*)\)\s*(?:Tj|'|")|(?<!\w)(T\*|ET|Td|TD)(?!\w)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(content))) {
    if (m[1] != null) {
      const parts = [...m[1].matchAll(/\(((?:\\.|[^\\)])*)\)|(-?\d+(?:\.\d+)?)/g)];
      out.push(parts.map((p) => (p[1] != null ? pdfString(p[1]) : Number(p[2]) < -200 ? " " : "")).join(""));
    } else if (m[2] != null) out.push(pdfString(m[2]));
    else out.push(m[3] === "ET" ? "\n" : " ");
  }
  return out.join("").replace(/[ \t]+/g, " ").replace(/\s*\n\s*/g, "\n").trim();
}

export async function pdfToText(bytes: Uint8Array, inflate: Inflate): Promise<string> {
  const raw = latin1(bytes);
  const texts: string[] = [];
  const re = /<<((?:[^<>]|<<[^<>]*>>|<[0-9a-fA-F]*>)*)>>\s*stream\r?\n/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(raw))) {
    const start = m.index + m[0].length;
    const end = raw.indexOf("endstream", start);
    if (end < 0) break;
    re.lastIndex = end;
    const dict = m[1];
    if (/\/(Subtype\s*\/Image|Length1|Length2|Length3)|\/Type\s*\/(XObject|XRef|ObjStm|Metadata)/.test(dict)) continue;
    let body = bytes.subarray(start, end);
    try {
      if (/\/FlateDecode/.test(dict)) body = await inflate(body);
      else if (/\/Filter/.test(dict)) continue;
    } catch {
      continue;
    }
    const t = pdfContentText(latin1(body));
    if (t) texts.push(t);
  }
  return texts.join("\n");
}

/* ---------- extraction ---------- */

export const COMPANIES: { id: string; re: RegExp }[] = [
  { id: "SpaceX", re: /\b(SpaceX|Space Exploration Technologies|Starlink|Starship|Starbase)\b/gi },
  { id: "xAI", re: /\b(xAI|X\.AI|Grok|Colossus)\b/g },
  { id: "Tesla", re: /\b(Tesla|TSLA|Giga ?Texas|Megapacks?)\b/gi },
  { id: "X", re: /\b(X Corp\.?|X Holdings|Twitter)\b/g },
  { id: "Neuralink", re: /\bNeuralink\b/gi },
  { id: "Boring Co.", re: /\b(Boring Co(?:mpany|\.)?)\b/gi },
];

const METRIC_WORDS: [Metric, RegExp][] = [
  ["deal", /\b(acqui\w*|merg\w*|buyout|takeover|deal|purchase[sd]?|buy(?:s|ing)?|bought|s(?:old|ells?|ale)|share exchange|exchange ratio|tender offer)\b/gi],
  ["valuation", /\b(valu(?:ed|ation|ing)|worth|market cap\w*)\b/gi],
  ["funding", /\b(rais(?:ed|es|ing)|funding|round|financing|invest(?:ed|ment|s)?)\b/gi],
  ["revenue", /\b(revenues?|sales|turnover|top line|bookings)\b/gi],
];

const MULT: Record<string, number> = { trillion: 1e12, tn: 1e12, t: 1e12, billion: 1e9, bn: 1e9, b: 1e9, million: 1e6, mn: 1e6, mm: 1e6, m: 1e6, thousand: 1e3, k: 1e3 };
const MONEY = /(US\$|\$|USD\s?|€|EUR\s?|£|GBP\s?)(\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+(?:\.\d+)?)(?:\s*(trillion|billion|million|thousand|tn|bn|mn|mm)\b|([TBMK])\b)?/gi;
const MONEY_WORDS = /\b(\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+(?:\.\d+)?)\s*(trillion|billion|million)\s+(dollars|euros|pounds)\b/gi;
const ACRES = /\b(\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+(?:\.\d+)?)[\s-]*acres?\b/gi;

const MONTHS = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];
const MON = "(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\\.?";
const monthNo = (m: string) => MONTHS.findIndex((x) => x.startsWith(m.toLowerCase().slice(0, 3))) + 1;
const pad = (n: number) => String(n).padStart(2, "0");

/** A date or period in one sentence: ISO, "June 10, 2026", "June 2026", "Q3 2026", "fiscal 2025", "FY25", "in 2024". */
export function findDate(s: string): { date: string | null; period: string | null } {
  let m = s.match(/\b((?:19|20)\d{2})-(\d{2})-(\d{2})\b/);
  if (m) return { date: m[0], period: null };
  m = s.match(new RegExp(`\\b${MON}\\s+(\\d{1,2}),?\\s+((?:19|20)\\d{2})\\b`, "i"));
  if (m) return { date: `${m[3]}-${pad(monthNo(m[1]))}-${pad(Number(m[2]))}`, period: null };
  m = s.match(/\b(?:Q([1-4])|([1-4])Q|(first|second|third|fourth) quarter)\s*(?:of\s*)?(?:FY\s?)?((?:19|20)\d{2})\b/i);
  if (m) {
    const q = m[1] ?? m[2] ?? String(["first", "second", "third", "fourth"].indexOf(m[3]!.toLowerCase()) + 1);
    return { date: m[4], period: `Q${q} ${m[4]}` };
  }
  m = s.match(new RegExp(`\\b${MON}\\s+((?:19|20)\\d{2})\\b`, "i"));
  if (m) return { date: `${m[2]}-${pad(monthNo(m[1]))}`, period: null };
  m = s.match(/\b(?:fiscal(?: year)?|FY)\s?'?((?:19|20)?\d{2})\b/i);
  if (m) {
    const y = m[1].length === 2 ? `20${m[1]}` : m[1];
    return { date: y, period: `FY${y}` };
  }
  m = s.match(/\b(?:in|for|during|since|by|of)\s+((?:19|20)\d{2})\b/i);
  if (m) return { date: m[1], period: null };
  m = s.match(/(?<![$€£\d.,])\b((?:19|20)\d{2})\b(?![\d,.]*\s*(?:million|billion|acres))/i);
  if (m) return { date: m[1], period: null };
  return { date: null, period: null };
}

export function splitSentences(text: string): string[] {
  return text
    .replace(/\r/g, "")
    .split(/(?<=[.!?])\s+(?=[A-Z“"(])|\n+/)
    .map((s) => s.replace(/\s+/g, " ").trim())
    .filter((s) => s.length > 3);
}

type Hit = { at: number; v: string };

function nearest(positions: Hit[], at: number): string | null {
  let best: Hit | null = null;
  for (const p of positions) if (!best || Math.abs(p.at - at) < Math.abs(best.at - at)) best = p;
  return best?.v ?? null;
}

function hits(s: string, list: [string, RegExp][]): Hit[] {
  const out: Hit[] = [];
  for (const [v, re] of list) for (const m of s.matchAll(new RegExp(re.source, re.flags))) out.push({ at: m.index ?? 0, v });
  return out;
}

function snippetAround(s: string, at: number, max = 280): string {
  if (s.length <= max) return s;
  const from = Math.max(0, Math.min(at - max / 2, s.length - max));
  return `${from > 0 ? "…" : ""}${s.slice(from, from + max).trim()}${from + max < s.length ? "…" : ""}`;
}

const num = (s: string) => Number(s.replace(/,/g, ""));

interface RawFigure { amount: number; unit: Unit; valueM: number | null; at: number }

function amountsIn(s: string): RawFigure[] {
  const out: RawFigure[] = [];
  for (const m of s.matchAll(MONEY)) {
    const sym = m[1].trim().toUpperCase();
    const unit: Unit = sym === "€" || sym === "EUR" ? "EUR" : sym === "£" || sym === "GBP" ? "GBP" : "USD";
    const scale = MULT[(m[3] ?? m[4] ?? "").toLowerCase()] ?? 1;
    const amount = num(m[2]) * scale;
    if (amount < 1e5) continue; /* share prices and small change are not umbrella figures */
    out.push({ amount, unit, valueM: amount / 1e6, at: m.index ?? 0 });
  }
  for (const m of s.matchAll(MONEY_WORDS)) {
    const at = m.index ?? 0;
    const unit: Unit = /euro/i.test(m[3]) ? "EUR" : /pound/i.test(m[3]) ? "GBP" : "USD";
    const amount = num(m[1]) * MULT[m[2].toLowerCase()];
    out.push({ amount, unit, valueM: amount / 1e6, at });
  }
  for (const m of s.matchAll(ACRES)) out.push({ amount: num(m[1]), unit: "acres", valueM: null, at: m.index ?? 0 });
  return out.sort((a, b) => a.at - b.at);
}

/** Article-level fallback: the company named most often. */
export function mainCompany(text: string): string | null {
  let best: string | null = null;
  let bestN = 0;
  for (const c of COMPANIES) {
    const n = [...text.matchAll(new RegExp(c.re.source, c.re.flags))].length;
    if (n > bestN) [best, bestN] = [c.id, n];
  }
  return best;
}

const TABLE_SCALE = /\$\s*in\s+(Millions|Thousands|Billions)\b/i;
const NUM_LINE = /^(\(?)\$?\s*(\(?)(-?\d{1,3}(?:,\d{3})*(?:\.\d+)?)\)?$/;
const COL_DATE = new RegExp(`^${MON}\\s+\\d{1,2},\\s+(?:19|20)\\d{2}$`, "i");
const TABLE_NOISE = /\[(Line Items|Abstract|Member|Axis|Domain|Table)\]|^(\d+ Months Ended|USD \(\$\)|\$\s*in\s+\w+)$/i;

/**
 * SEC financial-statement pages (the EDGAR "R" pages, e.g. .../R44.htm) are tables, not prose:
 * "$ in Millions", column dates, then a row label and one number per column. Each cell becomes a figure,
 * dated by its column, with "label: value (column date)" as the quoted snippet.
 */
export function extractStatementTable(text: string, source: IntakeSource, company: string | null): Figure[] {
  const sm = text.match(TABLE_SCALE);
  if (!sm) return [];
  const scale = ({ millions: 1e6, thousands: 1e3, billions: 1e9 } as Record<string, number>)[sm[1].toLowerCase()];
  const all = text.split("\n").map((l) => l.trim()).filter(Boolean);
  /* Start at the "$ in Millions" line; the statement title sits just above it, viewer chrome above that. */
  const at = Math.max(0, all.findIndex((l) => TABLE_SCALE.test(l)));
  const title = at > 0 && !TABLE_SCALE.test(all[at - 1]) ? all[at - 1] : "";
  const lines = all.slice(at);
  const months = Number(lines.find((l) => /^\d+ Months Ended$/i.test(l))?.match(/^\d+/)?.[0] ?? 0);
  const cols: string[] = [];
  const out: Figure[] = [];
  let label: string[] = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line === "X" || /^- Definition\b/.test(line)) break;
    if (COL_DATE.test(line)) {
      if (!out.length) cols.push(findDate(line).date!);
      continue;
    }
    if (!NUM_LINE.test(line)) {
      if (line !== title && !TABLE_NOISE.test(line)) label = [...label, line].slice(-2);
      continue;
    }
    const group: string[] = [];
    while (i < lines.length && NUM_LINE.test(lines[i])) group.push(lines[i++]);
    i--;
    const name = label.join(" · ");
    const metricHits = hits(`${name} ${title}`, METRIC_WORDS);
    const metric = (metricHits[0]?.v as Metric | undefined) ?? "other";
    group.forEach((cell, k) => {
      const m = cell.match(NUM_LINE)!;
      const neg = !!(m[1] || m[2]) || m[3].startsWith("-");
      const amount = Math.abs(Number(m[3].replace(/,/g, ""))) * scale * (neg ? -1 : 1);
      if (!amount) return;
      const date = cols[k] ?? source.date;
      const flags = ["from a statement table"];
      if (!cols[k]) flags.push("date from source");
      if (!company) flags.push("company unclear");
      if (metric === "other") flags.push("metric unclear");
      if (source.kind === "news") flags.push("single news report");
      const needsApproval = metric === "deal";
      out.push({
        id: hashId(`${source.id}|table|${name}|${k}|${cell}`),
        company, metric, amount, unit: "USD", valueM: amount / 1e6, date, period: cols[k] && months === 12 ? `FY${cols[k].slice(0, 4)}` : null,
        snippet: `${name}: ${cell} (${cols[k] ?? "column " + (k + 1)}), ${sm[0]}${title ? ` — ${title}` : ""}`.slice(0, 280),
        sourceId: source.id, basis: baseBasis(source.kind),
        status: needsApproval ? "needs-approval" : source.kind === "news" ? "unconfirmed" : "ready",
        needsApproval, corroboratedBy: [], flags,
      });
    });
  }
  return out;
}

/** Candidate figures in a text, each with its sentence as the quoted snippet. */
export function extractFigures(text: string, source: IntakeSource): Figure[] {
  const fallbackCompany = source.company ?? mainCompany(`${source.title}\n${text}`);
  const out: Figure[] = extractStatementTable(text, source, fallbackCompany);
  const seen = new Set<string>(out.map((f) => `${f.company}|${f.metric}|${f.amount}|${f.unit}|${f.date}`));
  for (const s of splitSentences(text)) {
    const raws = amountsIn(s);
    if (!raws.length) continue;
    const companies = hits(s, COMPANIES.map((c) => [c.id, c.re]));
    const metrics = hits(s, METRIC_WORDS);
    const when = findDate(s);
    const merger = /\b(merg\w*|acqui\w*|takeover|buyout|share exchange|exchange ratio)\b/i.test(s);
    for (const r of raws) {
      const flags: string[] = [];
      let company = nearest(companies, r.at);
      if (!company) {
        company = fallbackCompany;
        flags.push(company ? "company from article" : "company unclear");
      }
      const metric: Metric = r.unit === "acres" ? "land" : ((nearest(metrics, r.at) as Metric | null) ?? "other");
      if (metric === "other") flags.push("metric unclear");
      let { date } = when;
      const { period } = when;
      if (!date && source.date) {
        date = source.date;
        flags.push("date from source");
      }
      if (merger) flags.push("merger or deal terms");
      const kind = source.kind;
      if (kind === "news") flags.push("single news report");
      const needsApproval = metric === "deal" || merger;
      const status: FigureStatus = needsApproval ? "needs-approval" : kind === "news" ? "unconfirmed" : "ready";
      const key = `${company}|${metric}|${r.amount}|${r.unit}|${date}`;
      if (seen.has(key)) continue;
      seen.add(key);
      out.push({
        id: hashId(`${source.id}|${key}|${s}`),
        company, metric, amount: r.amount, unit: r.unit, valueM: r.valueM, date, period,
        snippet: snippetAround(s, r.at), sourceId: source.id, basis: baseBasis(kind), status, needsApproval,
        corroboratedBy: [], flags,
      });
    }
  }
  return out;
}

/* ---------- queue ---------- */

export interface SourceInput {
  title?: string | null;
  outlet?: string | null;
  url?: string | null;
  date?: string | null;
  via: IntakeSource["via"];
  fileName?: string;
  company?: string | null;
  text: string;
}

export class PaidSourceError extends Error {
  constructor(host: string) {
    super(`${host} is a paid source. Umbrella data uses free sources only.`);
    this.name = "PaidSourceError";
  }
}

export function makeSource(input: SourceInput, now = new Date().toISOString()): IntakeSource {
  const host = hostOf(input.url);
  const outletHost = bare(input.outlet ?? "");
  if (isPaidSource(input.url ?? null, input.outlet ?? null)) throw new PaidSourceError(host || input.outlet!.trim());
  const outlet = input.outlet?.trim() || host || "pasted text";
  const kind = sourceKind(host || outletHost);
  const id = hashId(input.url ? `url:${input.url.replace(/[#?].*$/, "")}` : `text:${input.text.slice(0, 4000)}`);
  return {
    id,
    title: input.title?.trim() || input.fileName || input.url || input.text.slice(0, 80).replace(/\s+/g, " ").trim(),
    outlet,
    url: input.url ?? null,
    date: input.date?.match(/\d{4}(-\d{2}(-\d{2})?)?/)?.[0] ?? null,
    kind,
    via: input.via,
    ...(input.fileName ? { fileName: input.fileName } : {}),
    ...(input.company?.trim() ? { company: input.company.trim() } : {}),
    addedAt: now,
  };
}


/** Outlet identity for independence: hostname when known, else the outlet name. */
function outletKey(s: IntakeSource): string {
  return hostOf(s.url) || bare(s.outlet);
}

function sameFigure(a: Figure, b: Figure): boolean {
  if (!a.company || a.company !== b.company || a.metric !== b.metric || a.unit !== b.unit) return false;
  if (a.metric === "other") return false;
  if (a.date && b.date && a.date.slice(0, 4) !== b.date.slice(0, 4)) return false;
  if (a.period && b.period && a.period !== b.period) return false;
  const tol = Math.max(Math.abs(a.amount), Math.abs(b.amount)) * 0.02;
  return Math.abs(a.amount - b.amount) <= tol;
}

/**
 * Recompute corroboration across the whole queue. A news figure becomes "corroborated" (basis
 * "reported") only when a source from a different outlet, or any filing / company statement, gives the
 * same figure. Deal and merger figures stay "needs-approval" whatever happens.
 */
export function corroborate(queue: IntakeQueue): IntakeQueue {
  const src = new Map(queue.sources.map((s) => [s.id, s]));
  const figures = queue.figures.map((f) => {
    const me = src.get(f.sourceId);
    const matches = queue.figures.filter((o) => o.id !== f.id && o.sourceId !== f.sourceId && sameFigure(f, o));
    const independent = matches.filter((o) => {
      const them = src.get(o.sourceId);
      return !!me && !!them && (them.kind !== "news" || outletKey(them) !== outletKey(me));
    });
    const corroboratedBy = [...new Set(independent.map((o) => o.sourceId))];
    const kind = me?.kind ?? "news";
    const flags = f.flags.filter((x) => x !== "single news report" && x !== "same outlet only");
    let basis = baseBasis(kind);
    let status: FigureStatus = kind === "news" ? "unconfirmed" : "ready";
    if (kind === "news") {
      if (corroboratedBy.length) {
        basis = "reported";
        status = "corroborated";
      } else {
        flags.push("single news report");
        if (matches.length) flags.push("same outlet only");
      }
    }
    if (f.needsApproval) status = "needs-approval";
    return { ...f, basis, status, corroboratedBy, flags };
  });
  return { ...queue, figures };
}

export function addToQueue(queue: IntakeQueue, source: IntakeSource, figures: Figure[], now = new Date().toISOString()): { queue: IntakeQueue; added: number; duplicate: boolean } {
  const duplicate = queue.sources.some((s) => s.id === source.id);
  const known = new Set(queue.figures.map((f) => f.id));
  const fresh = figures.filter((f) => !known.has(f.id));
  const next: IntakeQueue = {
    ...queue,
    note: QUEUE_NOTE,
    rules: [...QUEUE_RULES],
    updatedAt: now,
    sources: duplicate ? queue.sources : [...queue.sources, source],
    figures: [...queue.figures, ...fresh],
  };
  return { queue: corroborate(next), added: fresh.length, duplicate };
}

/** Merge another queue (e.g. an export from the in-app panel) into this one. */
export function mergeQueues(a: IntakeQueue, b: IntakeQueue, now = new Date().toISOString()): IntakeQueue {
  const ids = new Set(a.sources.map((s) => s.id));
  const fids = new Set(a.figures.map((f) => f.id));
  const incoming = b.sources.filter((s) => !ids.has(s.id));
  for (const s of incoming) if (isPaidSource(s.url, s.outlet)) throw new PaidSourceError(hostOf(s.url) || s.outlet);
  return corroborate({
    ...a,
    note: QUEUE_NOTE,
    rules: [...QUEUE_RULES],
    updatedAt: now,
    sources: [...a.sources, ...incoming],
    figures: [...a.figures, ...b.figures.filter((f) => !fids.has(f.id))],
  });
}

/** Paste / upload text (plain or HTML) → source + candidate figures, queued. */
export function intake(queue: IntakeQueue, input: SourceInput, now?: string) {
  const html = looksLikeHtml(input.text);
  const text = html ? htmlToText(input.text) : input.text;
  const meta = html ? htmlMeta(input.text) : { title: null, outlet: null, date: null };
  const source = makeSource({ ...input, title: input.title || meta.title, outlet: input.outlet || meta.outlet, date: input.date || meta.date, text }, now);
  const figures = extractFigures(text, source);
  return { source, figures, ...addToQueue(queue, source, figures, now) };
}

export function formatAmount(f: Pick<Figure, "amount" | "unit">): string {
  if (f.unit === "acres") return `${f.amount.toLocaleString("en-US")} acres`;
  const sym = f.unit === "EUR" ? "€" : f.unit === "GBP" ? "£" : "$";
  const a = Math.abs(f.amount);
  const [d, u] = a >= 1e12 ? [1e12, "T"] : a >= 1e9 ? [1e9, "B"] : a >= 1e6 ? [1e6, "M"] : [1, ""];
  const v = f.amount / d;
  return `${sym}${Number.isInteger(v) ? v : v.toFixed(v >= 100 ? 0 : v >= 10 ? 1 : 2)}${u}`;
}
