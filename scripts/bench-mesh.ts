/* Offline timing of the laser-mesh build on the bundled catalog. Usage:
   node --experimental-strip-types --no-warnings scripts/bench-mesh.ts [../src/links.ts] */
import { readFileSync } from "node:fs";
import { eciToEcf, gstime, json2satrec, propagate } from "satellite.js";
import { classifyOmm } from "../src/classify.ts";
import type { Omm } from "../src/types.ts";

const mod = await import(process.argv[2] ?? "../src/links.ts");
const raw = JSON.parse(readFileSync(new URL("../public/data/starlink-omm.json", import.meta.url), "utf8"));
const omm: Omm[] = Array.isArray(raw) ? raw : raw.omm ?? raw.data;
const sats = omm.map(classifyOmm);
const now = Date.parse(process.argv[3] ?? "2026-10-28T13:00:00Z");
const date = new Date(now);
const gmst = gstime(date);
const ecef = new Float32Array(omm.length * 3);
omm.forEach((row, i) => {
  try {
    const p = propagate(json2satrec(row as never), date)?.position;
    if (!p || typeof p === "boolean") return;
    const r = Math.hypot(p.x, p.y, p.z);
    if (!(r > 6458 && r < 9378)) return;
    const e = eciToEcf(p, gmst);
    ecef.set([e.x, e.y, e.z], i * 3);
  } catch { /* skip */ }
});
const on = { leo53: true, leo43: true, vleo: true, polar: true, raising: true, deorbit: true };
let out = mod.buildIsl(ecef, sats, now, on);
const runs = 15;
const t0 = performance.now();
for (let k = 0; k < runs; k++) out = mod.buildIsl(ecef, sats, now, on);
const ms = (performance.now() - t0) / runs;
const links = out.xyz.length / 6;
let cross = 0;
for (const c of out.cross) if (c) cross++;
const meshed = sats.filter((s, i) => s.kind !== "raising" && s.kind !== "deorbit" && ecef[i * 3] !== 0).length;
console.log(JSON.stringify({ sats: sats.length, meshed, links, flagged: cross, avgDegree: +(2 * links / meshed).toFixed(2), buildMs: +ms.toFixed(1) }));
if (mod.islFromPairs && mod.meshPairs) {
  const { pairs, hop } = mod.meshPairs(ecef, sats, on, { now, cls: new Uint8Array(sats.length).fill(3) });
  const idx = mod.flattenPairs(pairs);
  let t = performance.now();
  let lines = mod.islFromPairs(ecef, sats, idx, hop, on);
  for (let k = 0; k < runs; k++) lines = mod.islFromPairs(ecef, sats, idx, hop, on);
  const rebuildMs = (performance.now() - t) / runs;
  const outBuf = new Float32Array(lines.xyz.length);
  t = performance.now();
  for (let k = 0; k < runs; k++) mod.moveIslEnds(ecef, sats, idx, on, outBuf);
  const moveMs = (performance.now() - t) / runs;
  console.log(JSON.stringify({ mainThreadRebuildMs: +rebuildMs.toFixed(2), mainThreadMoveMs: +moveMs.toFixed(2) }));
}
