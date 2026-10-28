#!/usr/bin/env node
/*
 * Umbrella data intake (Tesla / SpaceX / xAI): paste text, give a free URL, or upload a file, and the
 * candidate figures land in a review queue with their source attached. No account sign-ins.
 * The queue (public/data/umbrella-intake.json) is never the chart: Mo promotes figures into the
 * umbrella data Page by hand. Deal and merger figures always wait for his approval.
 *
 *   node scripts/umbrella-intake.mjs --text "SpaceX revenue was $18.7 billion in 2025." --outlet Reuters --url https://...
 *   node scripts/umbrella-intake.mjs --stdin --outlet "SpaceNews" --title "..." --date 2026-10-20 < article.txt
 *   node scripts/umbrella-intake.mjs --url https://www.sec.gov/...      (fetches free pages only, politely)
 *   node scripts/umbrella-intake.mjs --file filing.pdf|page.html|notes.txt [--url original-link]
 *   node scripts/umbrella-intake.mjs --import meshweave-umbrella-intake.json   (the Info panel's export)
 *   node scripts/umbrella-intake.mjs --list
 * Source details: --title, --outlet, --date, --company (when the text does not name it, e.g. an SEC table page).
 * Options: --queue <path> (default public/data/umbrella-intake.json), --dry-run (print, do not write).
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { inflateSync } from "node:zlib";
import {
  emptyQueue, formatAmount, hostOf, intake, isPaidSource, mergeQueues, PaidSourceError, pdfToText,
} from "../src/umbrella-intake.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
export const DEFAULT_QUEUE = join(root, "public", "data", "umbrella-intake.json");
/* SEC asks automated clients to name themselves with a contact address. */
export const USER_AGENT = "MeshWeave umbrella-intake/1.0 (support@vibealive.us)";

const argv = process.argv.slice(2);
const flag = (f) => argv.includes(f);
const arg = (f) => {
  const k = argv.indexOf(f);
  return k >= 0 ? argv[k + 1] : undefined;
};

export function readQueue(path) {
  return existsSync(path) ? JSON.parse(readFileSync(path, "utf8")) : emptyQueue();
}

export function writeQueue(path, queue) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, JSON.stringify(queue, null, 1) + "\n");
}

const inflate = async (u8) => new Uint8Array(inflateSync(u8));

export async function fileText(path) {
  const ext = extname(path).toLowerCase();
  const bytes = new Uint8Array(readFileSync(path));
  if (ext === ".pdf") {
    const text = await pdfToText(bytes, inflate);
    if (!text.trim()) throw new Error(`${basename(path)}: no text layer found (scanned PDF?). Paste the text instead.`);
    return text;
  }
  return new TextDecoder().decode(bytes);
}

export async function fetchFree(url) {
  if (isPaidSource(url, null)) throw new PaidSourceError(hostOf(url));
  const res = await fetch(url, { headers: { "User-Agent": USER_AGENT, Accept: "text/html,application/pdf,text/plain" }, redirect: "follow" });
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}. If it needs a sign-in or subscription it is out of scope; paste free text instead.`);
  if (isPaidSource(res.url, null)) throw new PaidSourceError(hostOf(res.url));
  const type = res.headers.get("content-type") ?? "";
  const bytes = new Uint8Array(await res.arrayBuffer());
  if (/pdf/i.test(type) || /\.pdf$/i.test(new URL(res.url).pathname)) return pdfToText(bytes, inflate);
  return new TextDecoder().decode(bytes);
}

function line(f, sources) {
  const s = sources.find((x) => x.id === f.sourceId);
  const when = f.period ?? f.date ?? "no date";
  return `  [${f.status}] ${f.company ?? "?"} · ${f.metric} · ${formatAmount(f)} · ${when} · ${f.basis}` +
    (f.flags.length ? ` (${f.flags.join("; ")})` : "") + `\n      “${f.snippet}”\n      — ${s?.title ?? "?"}, ${s?.outlet ?? "?"}${s?.url ? `, ${s.url}` : ""}`;
}

async function main() {
  const queuePath = arg("--queue") ?? DEFAULT_QUEUE;
  const dry = flag("--dry-run");
  let queue = readQueue(queuePath);

  if (flag("--list")) {
    const n = (st) => queue.figures.filter((f) => f.status === st).length;
    console.log(`${queue.figures.length} figures from ${queue.sources.length} sources: ${n("ready")} ready, ${n("corroborated")} corroborated, ${n("unconfirmed")} unconfirmed, ${n("needs-approval")} need Mo's approval.`);
    for (const f of queue.figures) console.log(line(f, queue.sources));
    return;
  }

  if (arg("--import")) {
    const other = JSON.parse(readFileSync(arg("--import"), "utf8"));
    const before = queue.figures.length;
    queue = mergeQueues(queue, other);
    console.log(`imported ${queue.figures.length - before} new figures`);
    if (!dry) writeQueue(queuePath, queue);
    return;
  }

  const url = arg("--url") ?? null;
  const file = arg("--file");
  let text = arg("--text");
  let via = "paste";
  if (flag("--stdin")) text = readFileSync(0, "utf8");
  if (file) {
    text = await fileText(file);
    via = "file";
  } else if (!text && url) {
    text = await fetchFree(url);
    via = "url";
  }
  if (!text) {
    console.error("Nothing to read. Use --text, --stdin, --file or --url (see the header of this script).");
    process.exit(2);
  }
  const res = intake(queue, { text, url, via, title: arg("--title"), outlet: arg("--outlet"), date: arg("--date"), company: arg("--company"), fileName: file ? basename(file) : undefined });
  console.log(`${res.duplicate ? "source already queued; " : ""}${res.added} new candidate figure(s) from ${res.source.outlet} (${res.source.kind}):`);
  for (const f of res.queue.figures.filter((x) => x.sourceId === res.source.id)) console.log(line(f, res.queue.sources));
  if (!res.figures.length) console.log("  (no amounts found)");
  if (!dry) writeQueue(queuePath, res.queue);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  main().catch((err) => {
    console.error(err instanceof Error ? err.message : err);
    process.exit(1);
  });
}
