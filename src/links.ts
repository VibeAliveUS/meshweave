import { ecefKmToScene, latLonToScene, segmentClearsEarth, wrap360 } from "./math.ts";
import type { Gateway, SatMeta, SkyKind } from "./types.ts";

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
  const planes = new Map<string, number[]>();
  for (let i = 0; i < n; i++) {
    const sat = sats[i];
    if (sat.kind === "deorbit" || sat.kind === "raising") continue;
    if (!kindOn[sat.kind]) continue;
    const x = ecef[i * 3];
    if (x === 0 && ecef[i * 3 + 1] === 0 && ecef[i * 3 + 2] === 0) continue;
    const key = `${sat.kind}:${sat.plane}`;
    const list = planes.get(key);
    if (list) list.push(i);
    else planes.set(key, [i]);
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

  for (const ids of planes.values()) {
    ids.sort((a, b) => meanAnomalyNow(sats[a], now) - meanAnomalyNow(sats[b], now));
    const m = ids.length;
    if (m < 2) continue;
    for (let k = 0; k < m - 1; k++) pushIf(ids[k], ids[k + 1]);
    if (m >= 3) pushIf(ids[0], ids[m - 1]);
  }

  return pairs;
}

export type FeederLock = {
  gateway: Gateway;
  sat: number;
  gwPos: [number, number, number];
  satPos: [number, number, number];
};

export function matchFeeders(
  ecef: Float32Array,
  sats: SatMeta[],
  gateways: Gateway[],
  kindOn: Record<SkyKind, boolean>,
): FeederLock[] {
  const n = sats.length;
  type Cand = { gi: number; sat: number; sinEl: number; gwPos: [number, number, number]; satPos: [number, number, number] };
  const cands: Cand[] = [];
  const live: Gateway[] = [];
  for (const gw of gateways) {
    if (gw.status !== "operational") continue;
    live.push(gw);
  }
  for (let gi = 0; gi < live.length; gi++) {
    const gw = live[gi];
    const gwPos = latLonToScene(gw.lat, gw.lon, 18);
    const sl = Math.hypot(gwPos[0], gwPos[1], gwPos[2]) || 1;
    const ux = gwPos[0] / sl;
    const uy = gwPos[1] / sl;
    const uz = gwPos[2] / sl;
    for (let i = 0; i < n; i++) {
      const sat = sats[i];
      if (sat.kind === "deorbit" || sat.kind === "raising") continue;
      if (!kindOn[sat.kind]) continue;
      const satPos = scenePos(ecef, i);
      if (satPos[0] === 0 && satPos[1] === 0 && satPos[2] === 0) continue;
      const rx = satPos[0] - gwPos[0];
      const ry = satPos[1] - gwPos[1];
      const rz = satPos[2] - gwPos[2];
      const rl = Math.hypot(rx, ry, rz) || 1;
      const sinEl = (rx * ux + ry * uy + rz * uz) / rl;
      if (sinEl < FEEDER_SIN_EL) continue;
      if (!segmentClearsEarth(gwPos[0], gwPos[1], gwPos[2], satPos[0], satPos[1], satPos[2], 0.99)) continue;
      cands.push({ gi, sat: i, sinEl, gwPos, satPos });
    }
  }
  cands.sort((a, b) => b.sinEl - a.sinEl);
  const usedGw = new Set<number>();
  const usedSat = new Set<number>();
  const locks: FeederLock[] = [];
  for (const c of cands) {
    if (usedGw.has(c.gi) || usedSat.has(c.sat)) continue;
    usedGw.add(c.gi);
    usedSat.add(c.sat);
    locks.push({ gateway: live[c.gi], sat: c.sat, gwPos: c.gwPos, satPos: c.satPos });
  }
  return locks;
}

const KIND_CODE: Record<SkyKind, number> = {
  leo53: 0,
  leo43: 1,
  polar: 2,
  raising: 3,
  deorbit: 4,
  vleo: 5,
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
  const locks = matchFeeders(ecef, sats, gateways, kindOn);
  const pairs = new Float32Array(locks.length * 6);
  let p = 0;
  for (const lock of locks) {
    pairs[p++] = lock.gwPos[0];
    pairs[p++] = lock.gwPos[1];
    pairs[p++] = lock.gwPos[2];
    pairs[p++] = lock.satPos[0];
    pairs[p++] = lock.satPos[1];
    pairs[p++] = lock.satPos[2];
  }
  return pairs;
}


