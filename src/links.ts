import { deltaDeg, ecefKmToScene, latLonToScene, segmentClearsEarth, wrap360 } from "./math";
import type { Gateway, SatMeta, SkyKind } from "./types";

const MAX_ISL = 0.48;
const MAX_ISL2 = MAX_ISL * MAX_ISL;
const FEEDER_SIN_EL = Math.sin((25 * Math.PI) / 180);

function scenePos(ecef: Float32Array, i: number): [number, number, number] {
  return ecefKmToScene(ecef[i * 3], ecef[i * 3 + 1], ecef[i * 3 + 2]);
}

function meanAnomalyNow(sat: SatMeta, now: number): number {
  const days = (now - sat.epochMs) / 86400000;
  return wrap360(sat.ma0 + sat.meanMotion * 360 * days);
}

export function islNeighborPairs(
  ecef: Float32Array,
  sats: SatMeta[],
  now: number,
  kindOn: Record<SkyKind, boolean>,
): [number, number][] {
  const n = sats.length;
  const planes = new Map<number, number[]>();
  for (let i = 0; i < n; i++) {
    const sat = sats[i];
    if (sat.kind === "deorbit") continue;
    if (!kindOn[sat.kind]) continue;
    const x = ecef[i * 3];
    if (x === 0 && ecef[i * 3 + 1] === 0 && ecef[i * 3 + 2] === 0) continue;
    const list = planes.get(sat.plane);
    if (list) list.push(i);
    else planes.set(sat.plane, [i]);
  }

  const byInc = new Map<number, { raan: number; ids: number[] }[]>();
  for (const [plane, ids] of planes) {
    const incBucket = Math.floor(plane / 100);
    const raan = plane % 100;
    const arr = byInc.get(incBucket);
    const entry = { raan, ids };
    if (arr) arr.push(entry);
    else byInc.set(incBucket, [entry]);
  }

  const pairs: [number, number][] = [];

  const pushIf = (i: number, j: number) => {
    const [ax, ay, az] = scenePos(ecef, i);
    const [bx, by, bz] = scenePos(ecef, j);
    const dx = ax - bx;
    const dy = ay - by;
    const dz = az - bz;
    const d2 = dx * dx + dy * dy + dz * dz;
    if (d2 > MAX_ISL2 || d2 < 1e-6) return;
    if (!segmentClearsEarth(ax, ay, az, bx, by, bz, 1.03)) return;
    pairs.push([i, j]);
  };

  for (const groups of byInc.values()) {
    for (const g of groups) {
      g.ids.sort((a, b) => meanAnomalyNow(sats[a], now) - meanAnomalyNow(sats[b], now));
      const m = g.ids.length;
      if (m < 2) continue;
      for (let k = 0; k < m - 1; k++) pushIf(g.ids[k], g.ids[k + 1]);
      if (m >= 8) pushIf(g.ids[0], g.ids[m - 1]);
    }

    groups.sort((a, b) => a.raan - b.raan);
    for (let p = 0; p < groups.length; p++) {
      const a = groups[p];
      const b = groups[(p + 1) % groups.length];
      if (a === b) continue;
      const maB = b.ids.map((id) => meanAnomalyNow(sats[id], now));
      for (let n = 0; n < a.ids.length; n += 2) {
        const i = a.ids[n];
        const ma = meanAnomalyNow(sats[i], now);
        let best = -1;
        let bestD = 8;
        for (let k = 0; k < b.ids.length; k++) {
          const d = deltaDeg(ma, maB[k]);
          if (d < bestD) {
            bestD = d;
            best = b.ids[k];
          }
        }
        if (best >= 0) pushIf(i, best);
      }
    }
  }

  return pairs;
}

const KIND_CODE: Record<SkyKind, number> = {
  leo53: 0,
  leo43: 1,
  polar: 2,
  raising: 3,
  deorbit: 4,
};

export function buildIsl(
  ecef: Float32Array,
  sats: SatMeta[],
  now: number,
  kindOn: Record<SkyKind, boolean>,
): { xyz: Float32Array; kind: Uint8Array } {
  const idx = islNeighborPairs(ecef, sats, now, kindOn);
  const xyz = new Float32Array(idx.length * 6);
  const kind = new Uint8Array(idx.length * 2);
  let p = 0;
  let v = 0;
  for (const [i, j] of idx) {
    const [ax, ay, az] = scenePos(ecef, i);
    const [bx, by, bz] = scenePos(ecef, j);
    xyz[p++] = ax;
    xyz[p++] = ay;
    xyz[p++] = az;
    xyz[p++] = bx;
    xyz[p++] = by;
    xyz[p++] = bz;
    kind[v++] = KIND_CODE[sats[i].kind];
    kind[v++] = KIND_CODE[sats[j].kind];
  }
  return { xyz, kind };
}

export function buildFeeders(
  ecef: Float32Array,
  sats: SatMeta[],
  gateways: Gateway[],
  kindOn: Record<SkyKind, boolean>,
  gwOn: boolean,
): Float32Array {
  if (!gwOn) return new Float32Array(0);
  const n = sats.length;
  const pairs: number[] = [];

  for (const gw of gateways) {
    if (gw.status !== "operational") continue;
    const [sx, sy, sz] = latLonToScene(gw.lat, gw.lon, 18);
    const sl = Math.hypot(sx, sy, sz) || 1;
    const ux = sx / sl;
    const uy = sy / sl;
    const uz = sz / sl;
    let best = -1;
    let bestSin = FEEDER_SIN_EL;
    for (let i = 0; i < n; i++) {
      const sat = sats[i];
      if (sat.kind === "deorbit" || sat.kind === "raising") continue;
      if (!kindOn[sat.kind]) continue;
      const [px, py, pz] = scenePos(ecef, i);
      if (px === 0 && py === 0 && pz === 0) continue;
      const rx = px - sx;
      const ry = py - sy;
      const rz = pz - sz;
      const rl = Math.hypot(rx, ry, rz) || 1;
      const sinEl = (rx * ux + ry * uy + rz * uz) / rl;
      if (sinEl > bestSin) {
        bestSin = sinEl;
        best = i;
      }
    }
    if (best < 0) continue;
    const [px, py, pz] = scenePos(ecef, best);
    if (!segmentClearsEarth(sx, sy, sz, px, py, pz, 0.99)) continue;
    pairs.push(sx, sy, sz, px, py, pz);
  }

  return new Float32Array(pairs);
}


