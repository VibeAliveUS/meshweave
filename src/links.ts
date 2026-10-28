import { EARTH_R_KM, ecefKmToScene, latLonToScene, segmentClearsEarth, wrap360 } from "./math.ts";
import { CLASS_CODE, CLASS_WEIGHT, inferClass } from "./capacity.ts";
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

/** Lasers per bird in the drawn mesh (round 2 drew ~4: two in-plane plus two cross-plane). */
export const MESH_DEGREE = 3;
/** Every Nth meshed bird also gets one laser to the nearest bird in the shell above or below. */
export const SHELL_HOP_EVERY = 100;
/** How many nearest candidates each bird nominates before the degree cap is applied. */
const MESH_CANDIDATES = 6;
const CELL = 0.1;
const MAX_RING = Math.ceil(MAX_ISL / CELL);

const MESH_SHELLS: SkyKind[] = ["vleo", "leo53", "leo43", "polar"];

type Grid = Map<number, number[]>;

function cellKey(ix: number, iy: number, iz: number): number {
  return ((ix + 64) * 128 + (iy + 64)) * 128 + (iz + 64);
}

function gridOf(ids: number[], pos: Float32Array): Grid {
  const grid: Grid = new Map();
  for (const i of ids) {
    const k = cellKey(Math.floor(pos[i * 3] / CELL), Math.floor(pos[i * 3 + 1] / CELL), Math.floor(pos[i * 3 + 2] / CELL));
    const list = grid.get(k);
    if (list) list.push(i);
    else grid.set(k, [i]);
  }
  return grid;
}

const hitJ = new Int32Array(MESH_CANDIDATES);
const hitD = new Float64Array(MESH_CANDIDATES);

/**
 * Up to `k` nearest birds to `i` in `grid` within laser range, nearest first, written to hitJ/hitD;
 * returns how many. Scans growing cube shells of cells and stops once the k-th hit is closer than
 * any cell not yet scanned.
 */
function nearestIn(grid: Grid, pos: Float32Array, i: number, k: number): number {
  const ax = pos[i * 3];
  const ay = pos[i * 3 + 1];
  const az = pos[i * 3 + 2];
  const cx = Math.floor(ax / CELL);
  const cy = Math.floor(ay / CELL);
  const cz = Math.floor(az / CELL);
  let got = 0;
  for (let r = 0; r <= MAX_RING; r++) {
    for (let dx = -r; dx <= r; dx++) {
      const edgeX = dx === -r || dx === r;
      for (let dy = -r; dy <= r; dy++) {
        const edgeXY = edgeX || dy === -r || dy === r;
        const step = edgeXY ? 1 : 2 * r;
        for (let dz = -r; dz <= r; dz += step || 1) {
          const list = grid.get(cellKey(cx + dx, cy + dy, cz + dz));
          if (!list) continue;
          for (let q = 0; q < list.length; q++) {
            const j = list[q];
            if (j === i) continue;
            const ex = ax - pos[j * 3];
            const ey = ay - pos[j * 3 + 1];
            const ez = az - pos[j * 3 + 2];
            const d2 = ex * ex + ey * ey + ez * ez;
            if (d2 > MAX_ISL2 || d2 < 1e-6) continue;
            if (got === k && d2 >= hitD[k - 1]) continue;
            let at = got < k ? got++ : k - 1;
            while (at > 0 && hitD[at - 1] > d2) {
              hitD[at] = hitD[at - 1];
              hitJ[at] = hitJ[at - 1];
              at--;
            }
            hitD[at] = d2;
            hitJ[at] = j;
          }
        }
      }
    }
    /* Every bird not yet scanned is at least r*CELL away. */
    const reach = r * CELL;
    if (got === k && hitD[k - 1] <= reach * reach) break;
  }
  return got;
}

/** How long one link keeps its live/idle roll; each link re-rolls at its own offset. */
export const ROLL_MS = 45000;

const SHELL_WEIGHT: Partial<Record<SkyKind, number>> = { leo53: 1, leo43: 1, polar: 0.85, vleo: 0.8 };

function hash01(a: number, b: number, c: number): number {
  const h = Math.sin(a * 12.9898 + b * 78.233 + c * 37.719) * 43758.5453;
  return h - Math.floor(h);
}

/** Chance a laser is lit: shorter links, the main shells and higher-capacity classes win. */
export function linkChance(dist: number, kind: SkyKind, clsA: number, clsB: number, hop: boolean): number {
  const w = (CLASS_WEIGHT[clsA] ?? 0.85) * (CLASS_WEIGHT[clsB] ?? 0.85);
  const near = 1.08 - 1.6 * Math.min(1, dist / MAX_ISL);
  const p = (hop ? 0.8 : near) * (SHELL_WEIGHT[kind] ?? 0.9) * Math.sqrt(w);
  return Math.max(0.06, Math.min(0.96, p));
}

/** Stable live/idle roll for link (i, j): the same for ROLL_MS, staggered per link. */
export function linkLive(i: number, j: number, dist: number, kind: SkyKind, clsA: number, clsB: number, now: number, hop: boolean): boolean {
  const a = Math.min(i, j);
  const b = Math.max(i, j);
  const bucket = Math.floor(now / ROLL_MS + hash01(a, b, 0.5));
  return hash01(a, b, bucket) < linkChance(dist, kind, clsA, clsB, hop);
}

/** Candidate sort key: quantised length in the high bits, candidate index in the low 21 bits. */
const IDX_BITS = 2 ** 21;
const D2_LEVELS = 2 ** 24;

/**
 * The drawn laser mesh. Each working bird nominates its nearest same-shell neighbours; links are
 * then accepted shortest first while both ends have fewer than MESH_DEGREE lasers, so every bird
 * carries at most three (most carry exactly three). Every SHELL_HOP_EVERY-th bird also reaches the
 * nearest bird in the next shell up or down by altitude, when that shell is in range.
 * Links that would pass through Earth are dropped. Pairs from index `hop` on are shell-to-shell.
 * A connectivity cartoon for the picture, not real routing.
 */
export function meshPairs(
  ecef: Float32Array,
  sats: SatMeta[],
  kindOn: Record<SkyKind, boolean>,
  organic?: { now: number; cls?: Uint8Array },
): { pairs: [number, number][]; hop: number } {
  const n = sats.length;
  const pos = new Float32Array(n * 3);
  const byShell = new Map<SkyKind, number[]>();
  const meshed: number[] = [];
  for (let i = 0; i < n; i++) {
    const sat = sats[i];
    if (sat.kind === "deorbit" || sat.kind === "raising") continue;
    if (!kindOn[sat.kind]) continue;
    if (ecef[i * 3] === 0 && ecef[i * 3 + 1] === 0 && ecef[i * 3 + 2] === 0) continue;
    const [x, y, z] = scenePos(ecef, i);
    pos[i * 3] = x;
    pos[i * 3 + 1] = y;
    pos[i * 3 + 2] = z;
    const list = byShell.get(sat.kind);
    if (list) list.push(i);
    else byShell.set(sat.kind, [i]);
    meshed.push(i);
  }
  const clears = (i: number, j: number) =>
    segmentClearsEarth(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2], pos[j * 3], pos[j * 3 + 1], pos[j * 3 + 2], 1.03);

  const cap = Math.min(meshed.length * MESH_CANDIDATES, IDX_BITS - 1);
  const ca = new Int32Array(cap);
  const cb = new Int32Array(cap);
  const keys = new Float64Array(cap);
  let nc = 0;
  const grids = new Map<SkyKind, Grid>();
  for (const [kind, ids] of byShell) {
    const grid = gridOf(ids, pos);
    grids.set(kind, grid);
    for (const i of ids) {
      const got = nearestIn(grid, pos, i, MESH_CANDIDATES);
      for (let h = 0; h < got && nc < cap; h++) {
        const j = hitJ[h];
        ca[nc] = i < j ? i : j;
        cb[nc] = i < j ? j : i;
        keys[nc] = Math.floor((hitD[h] / MAX_ISL2) * (D2_LEVELS - 1)) * IDX_BITS + nc;
        nc++;
      }
    }
  }
  const order0 = keys.subarray(0, nc).sort();
  const degree = new Uint8Array(n);
  const links = new Int32Array(n * MESH_DEGREE).fill(-1);
  const pairs: [number, number][] = [];
  for (let q = 0; q < nc; q++) {
    const c = order0[q] % IDX_BITS;
    const i = ca[c];
    const j = cb[c];
    if (degree[i] >= MESH_DEGREE || degree[j] >= MESH_DEGREE) continue;
    let dup = false;
    for (let s = 0; s < degree[i]; s++) if (links[i * MESH_DEGREE + s] === j) dup = true;
    if (dup || !clears(i, j)) continue;
    links[i * MESH_DEGREE + degree[i]++] = j;
    links[j * MESH_DEGREE + degree[j]++] = i;
    /* An idle laser still uses its slot, so the organic mesh stays unsaturated instead of refilling. */
    if (organic) {
      const dist = Math.hypot(pos[i * 3] - pos[j * 3], pos[i * 3 + 1] - pos[j * 3 + 1], pos[i * 3 + 2] - pos[j * 3 + 2]);
      if (!linkLive(i, j, dist, sats[i].kind, organic.cls?.[i] ?? 0, organic.cls?.[j] ?? 0, organic.now, false)) continue;
    }
    pairs.push([i, j]);
  }
  const hopStart = pairs.length;

  /* Shells ordered by median radius, so "above" and "below" follow real altitude. */
  const order = [...byShell.keys()]
    .filter((k) => MESH_SHELLS.includes(k))
    .map((k) => {
      const r = byShell.get(k)!.map((i) => Math.hypot(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2])).sort((a, b) => a - b);
      return { k, r: r[r.length >> 1] };
    })
    .sort((a, b) => a.r - b.r)
    .map((e) => e.k);
  for (let m = 0; m < meshed.length; m += SHELL_HOP_EVERY) {
    const i = meshed[m];
    const at = order.indexOf(sats[i].kind);
    let best = -1;
    let bestD = Infinity;
    for (const o of [at - 1, at + 1]) {
      const grid = o >= 0 && o < order.length ? grids.get(order[o]) : undefined;
      if (!grid) continue;
      if (nearestIn(grid, pos, i, 1) && hitD[0] < bestD && clears(i, hitJ[0])) {
        bestD = hitD[0];
        best = hitJ[0];
      }
    }
    if (best >= 0 && (!organic || linkLive(i, best, Math.sqrt(bestD), sats[i].kind, organic.cls?.[i] ?? 0, organic.cls?.[best] ?? 0, organic.now, true))) {
      pairs.push([i, best]);
    }
  }
  return { pairs, hop: hopStart };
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

export type IslLines = { xyz: Float32Array; kind: Uint8Array; cross: Uint8Array; seed: Float32Array };

/** Flat [i0, j0, i1, j1, …] index pairs for the mesh worker to post back cheaply. */
export function flattenPairs(pairs: [number, number][]): Int32Array {
  const out = new Int32Array(pairs.length * 2);
  for (let k = 0; k < pairs.length; k++) {
    out[k * 2] = pairs[k][0];
    out[k * 2 + 1] = pairs[k][1];
  }
  return out;
}

/** Stable per-link pulse seed from the two bird indices, so pulses don't jump when lines move. */
export function linkSeed(i: number, j: number): number {
  const a = Math.min(i, j);
  const b = Math.max(i, j);
  return Math.abs(Math.sin(a * 12.9898 + b * 78.233) * 43758.5453) % 1;
}

/**
 * Line vertices for a mesh topology at the current positions. Links touching a hidden shell, a
 * bird without a position, or (when positions moved) the inside of Earth are skipped.
 */
export function islFromPairs(
  ecef: Float32Array,
  sats: SatMeta[],
  idx: Int32Array,
  hop: number,
  kindOn: Record<SkyKind, boolean>,
): IslLines {
  const links = idx.length >> 1;
  const xyz = new Float32Array(links * 6);
  const kind = new Uint8Array(links * 2);
  const cross = new Uint8Array(links);
  const seed = new Float32Array(links);
  let m = 0;
  for (let k = 0; k < links; k++) {
    const i = idx[k * 2];
    const j = idx[k * 2 + 1];
    const si = sats[i];
    const sj = sats[j];
    if (!si || !sj || !kindOn[si.kind] || !kindOn[sj.kind]) continue;
    if (ecef[i * 3] === 0 && ecef[i * 3 + 1] === 0 && ecef[i * 3 + 2] === 0) continue;
    if (ecef[j * 3] === 0 && ecef[j * 3 + 1] === 0 && ecef[j * 3 + 2] === 0) continue;
    const [ax, ay, az] = scenePos(ecef, i);
    const [bx, by, bz] = scenePos(ecef, j);
    const p = m * 6;
    xyz[p] = ax;
    xyz[p + 1] = ay;
    xyz[p + 2] = az;
    xyz[p + 3] = bx;
    xyz[p + 4] = by;
    xyz[p + 5] = bz;
    kind[m * 2] = KIND_CODE[si.kind];
    kind[m * 2 + 1] = KIND_CODE[sj.kind];
    cross[m] = k >= hop ? 1 : 0;
    seed[m] = linkSeed(i, j);
    m++;
  }
  return { xyz: xyz.subarray(0, m * 6), kind: kind.subarray(0, m * 2), cross: cross.subarray(0, m), seed: seed.subarray(0, m) };
}

/** Rewrites line ends in place for the same topology (same skips as islFromPairs). */
export function moveIslEnds(
  ecef: Float32Array,
  sats: SatMeta[],
  idx: Int32Array,
  kindOn: Record<SkyKind, boolean>,
  out: Float32Array,
): number {
  const links = idx.length >> 1;
  let m = 0;
  for (let k = 0; k < links && m * 6 < out.length; k++) {
    const i = idx[k * 2];
    const j = idx[k * 2 + 1];
    const si = sats[i];
    const sj = sats[j];
    if (!si || !sj || !kindOn[si.kind] || !kindOn[sj.kind]) continue;
    if (ecef[i * 3] === 0 && ecef[i * 3 + 1] === 0 && ecef[i * 3 + 2] === 0) continue;
    if (ecef[j * 3] === 0 && ecef[j * 3 + 1] === 0 && ecef[j * 3 + 2] === 0) continue;
    const s = 1 / EARTH_R_KM;
    const p = m * 6;
    out[p] = ecef[i * 3] * s;
    out[p + 1] = ecef[i * 3 + 2] * s;
    out[p + 2] = -ecef[i * 3 + 1] * s;
    out[p + 3] = ecef[j * 3] * s;
    out[p + 4] = ecef[j * 3 + 2] * s;
    out[p + 5] = -ecef[j * 3 + 1] * s;
    m++;
  }
  return m;
}

/** Topology plus vertices in one call (tests and the offline bench). */
export function buildIsl(
  ecef: Float32Array,
  sats: SatMeta[],
  now: number,
  kindOn: Record<SkyKind, boolean>,
): IslLines {
  const cls = new Uint8Array(sats.map((s) => CLASS_CODE[inferClass(s)]));
  const { pairs, hop } = meshPairs(ecef, sats, kindOn, { now, cls });
  return islFromPairs(ecef, sats, flattenPairs(pairs), hop, kindOn);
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


