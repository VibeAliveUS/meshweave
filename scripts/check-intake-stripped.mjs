#!/usr/bin/env node
/*
 * Fails if a public / Release web output still carries the umbrella data intake panel or its extractor.
 *   node scripts/check-intake-stripped.mjs [dir ...]     (default: dist and MeshWeave/Web)
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
/* Words from the panel, its CSS, the extractor and the queue file. */
export const MARKERS = /umbrella|intake|PaidSource|ix-fig|free sources only|needs-approval|single news report/i;

export function scan(dir) {
  const hits = [];
  const walk = (d) => {
    for (const name of readdirSync(d)) {
      const p = join(d, name);
      if (statSync(p).isDirectory()) walk(p);
      else if (MARKERS.test(name)) hits.push(`${relative(root, p)} (file name)`);
      else if (/\.(js|mjs|css|html|json|map|txt)$/i.test(name)) {
        const m = readFileSync(p, "utf8").match(MARKERS);
        if (m) hits.push(`${relative(root, p)}: “${m[0]}”`);
      }
    }
  };
  walk(dir);
  return hits;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const dirs = process.argv.slice(2).length ? process.argv.slice(2) : [join(root, "dist"), join(root, "MeshWeave", "Web")];
  let bad = 0;
  for (const d of dirs) {
    if (!existsSync(d)) {
      console.error(`${relative(root, d) || d}: missing (build it first)`);
      bad++;
      continue;
    }
    const hits = scan(d);
    console.log(`${relative(root, d)}: ${hits.length ? `${hits.length} intake marker(s)` : "no intake code"}`);
    for (const h of hits) console.log(`  ${h}`);
    bad += hits.length;
  }
  process.exit(bad ? 1 : 0);
}
