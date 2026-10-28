#!/usr/bin/env node
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dir = join(root, "public", "data");
mkdirSync(dir, { recursive: true });

async function grab(url, dest, label) {
  const res = await fetch(url, { headers: { "User-Agent": "MeshWeave/1.0" } });
  if (!res.ok) throw new Error(`${label} ${res.status} ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  writeFileSync(dest, buf);
  console.log(`${label}: ${buf.length} bytes → ${dest}`);
}

await grab(
  "https://celestrak.org/NORAD/elements/supplemental/sup-gp.php?FILE=starlink&FORMAT=json",
  join(dir, "starlink-omm.json"),
  "SupGP",
);

// Launch designator → launch date from the CelesTrak SATCAT, for the Newest launches layer.
{
  const url = "https://celestrak.org/satcat/records.php?GROUP=starlink&FORMAT=json";
  const res = await fetch(url, { headers: { "User-Agent": "MeshWeave/1.0" } });
  if (!res.ok) throw new Error(`SATCAT ${res.status} ${url}`);
  const rows = await res.json();
  const dates = {};
  for (const r of rows) {
    const key = String(r.OBJECT_ID ?? "").slice(0, 8);
    if (/^\d{4}-\d{3}$/.test(key) && r.LAUNCH_DATE && !dates[key]) dates[key] = r.LAUNCH_DATE;
  }
  const sorted = Object.fromEntries(Object.entries(dates).sort(([a], [b]) => a.localeCompare(b)));
  writeFileSync(join(dir, "launch-dates.json"), JSON.stringify(sorted));
  console.log(`SATCAT: ${Object.keys(sorted).length} launch dates → launch-dates.json`);
}

console.log("Gateways are vendored from HuggingFace (CC-BY-4.0). Re-fetch parquet separately if needed.");

await import("./fetch-fcc.mjs");
