#!/usr/bin/env node
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dir = join(root, "public", "data");
mkdirSync(dir, { recursive: true });

async function grab(url, dest, label) {
  const res = await fetch(url, { headers: { "User-Agent": "StarlinkConstellation/1.0" } });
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

console.log("Gateways are vendored from HuggingFace (CC-BY-4.0). Re-fetch parquet separately if needed.");
