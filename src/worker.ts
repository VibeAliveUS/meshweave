/// <reference lib="webworker" />

import { eciToEcf, gstime, json2satrec, propagate } from "satellite.js";
import type { Omm } from "./types";

type SatRec = ReturnType<typeof json2satrec>;

let recs: (SatRec | null)[] = [];

/* A stale TLE can propagate to absurd radii (millions of km) or inside Earth. Treat those as
   "no position" so feeders, ISLs, trails and points never draw rays out to them. */
const R_MIN_KM = 6378.137 + 80;
const R_MAX_KM = 6378.137 + 3000;

function plausible(p: { x: number; y: number; z: number }): boolean {
  if (!Number.isFinite(p.x) || !Number.isFinite(p.y) || !Number.isFinite(p.z)) return false;
  const r = Math.hypot(p.x, p.y, p.z);
  return r >= R_MIN_KM && r <= R_MAX_KM;
}
let scratch = new Float32Array(0);

function tick(t: number): Float32Array {
  const date = new Date(t);
  const gmst = gstime(date);
  const xyz = scratch;
  const n = recs.length;
  for (let i = 0; i < n; i++) {
    const rec = recs[i];
    const o = i * 3;
    if (!rec) {
      xyz[o] = xyz[o + 1] = xyz[o + 2] = 0;
      continue;
    }
    const pv = propagate(rec, date);
    const p = pv?.position;
    if (!p || typeof p === "boolean" || !plausible(p)) {
      xyz[o] = xyz[o + 1] = xyz[o + 2] = 0;
      continue;
    }
    const ecf = eciToEcf(p, gmst);
    xyz[o] = ecf.x;
    xyz[o + 1] = ecf.y;
    xyz[o + 2] = ecf.z;
  }
  return xyz;
}

function trail(index: number, t: number, minutes: number, samples: number): Float32Array | null {
  const rec = recs[index];
  if (!rec) return null;
  const out = new Float32Array(samples * 3);
  const span = minutes * 60 * 1000;
  for (let s = 0; s < samples; s++) {
    const tt = t - span + (span * s) / (samples - 1);
    const date = new Date(tt);
    const gmst = gstime(date);
    const pv = propagate(rec, date);
    const p = pv?.position;
    const o = s * 3;
    if (!p || typeof p === "boolean" || !plausible(p)) {
      out[o] = out[o + 1] = out[o + 2] = 0;
      continue;
    }
    const ecf = eciToEcf(p, gmst);
    out[o] = ecf.x;
    out[o + 1] = ecf.y;
    out[o + 2] = ecf.z;
  }
  return out;
}

self.onmessage = (ev: MessageEvent) => {
  const msg = ev.data as
    | { type: "init"; omm: Omm[] }
    | { type: "tick"; t: number }
    | { type: "trail"; index: number; t: number; minutes: number; samples: number };

  if (msg.type === "init") {
    recs = msg.omm.map((row) => {
      try {
        return json2satrec(row as Parameters<typeof json2satrec>[0]);
      } catch {
        return null;
      }
    });
    scratch = new Float32Array(recs.length * 3);
    const ok = recs.filter(Boolean).length;
    self.postMessage({ type: "ready", count: recs.length, ok });
    return;
  }

  if (msg.type === "tick") {
    const xyz = tick(msg.t);
    self.postMessage({ type: "state", t: msg.t, xyz }, [xyz.buffer]);
    scratch = new Float32Array(recs.length * 3);
    return;
  }

  if (msg.type === "trail") {
    const xyz = trail(msg.index, msg.t, msg.minutes, msg.samples);
    if (!xyz) {
      self.postMessage({ type: "trail", index: msg.index, xyz: null });
      return;
    }
    self.postMessage({ type: "trail", index: msg.index, xyz }, [xyz.buffer]);
  }
};
