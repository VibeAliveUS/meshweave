import { ecefKmToScene, latLonToScene } from "./math";
import { islNeighborPairs } from "./links";
import type { Gateway, SatMeta, SkyKind } from "./types";

const USER_SIN_EL = Math.sin((25 * Math.PI) / 180);

export type UserPin = {
  id: number;
  lat: number;
  lon: number;
  lockedServe?: number;
  dish?: boolean;
  label?: string;
};

export type RouteHop = {
  kind: "user" | "sat" | "gateway";
  name: string;
};

export type UserRoute = {
  pin: UserPin;
  hops: RouteHop[];
  line: number[];
};

function satScene(ecef: Float32Array, i: number): [number, number, number] {
  return ecefKmToScene(ecef[i * 3], ecef[i * 3 + 1], ecef[i * 3 + 2]);
}

function sinElevation(
  ground: [number, number, number],
  sat: [number, number, number],
): number {
  const gl = Math.hypot(ground[0], ground[1], ground[2]) || 1;
  const ux = ground[0] / gl;
  const uy = ground[1] / gl;
  const uz = ground[2] / gl;
  const rx = sat[0] - ground[0];
  const ry = sat[1] - ground[1];
  const rz = sat[2] - ground[2];
  const rl = Math.hypot(rx, ry, rz) || 1;
  return (rx * ux + ry * uy + rz * uz) / rl;
}

function usable(sat: SatMeta, kindOn: Record<SkyKind, boolean>): boolean {
  if (sat.kind === "deorbit" || sat.kind === "raising") return false;
  return kindOn[sat.kind];
}

export function bestSatOver(
  ground: [number, number, number],
  ecef: Float32Array,
  sats: SatMeta[],
  kindOn: Record<SkyKind, boolean>,
): number {
  let best = -1;
  let bestSin = USER_SIN_EL;
  for (let i = 0; i < sats.length; i++) {
    if (!usable(sats[i], kindOn)) continue;
    const p = satScene(ecef, i);
    if (p[0] === 0 && p[1] === 0 && p[2] === 0) continue;
    const s = sinElevation(ground, p);
    if (s > bestSin) {
      bestSin = s;
      best = i;
    }
  }
  return best;
}

function dijkstra(adj: Map<number, number[]>, start: number, goals: Set<number>): number[] | null {
  if (goals.has(start)) return [start];
  const dist = new Map<number, number>();
  const prev = new Map<number, number>();
  const heap: { i: number; d: number }[] = [{ i: start, d: 0 }];
  dist.set(start, 0);
  while (heap.length) {
    let m = 0;
    for (let k = 1; k < heap.length; k++) if (heap[k].d < heap[m].d) m = k;
    const cur = heap.splice(m, 1)[0];
    if (cur.d !== dist.get(cur.i)) continue;
    if (goals.has(cur.i)) {
      const path = [cur.i];
      let p = prev.get(cur.i);
      while (p !== undefined) {
        path.push(p);
        p = prev.get(p);
      }
      path.reverse();
      return path;
    }
    const nbrs = adj.get(cur.i);
    if (!nbrs) continue;
    for (const n of nbrs) {
      const nd = cur.d + 1;
      if (nd < (dist.get(n) ?? 1e9)) {
        dist.set(n, nd);
        prev.set(n, cur.i);
        heap.push({ i: n, d: nd });
      }
    }
  }
  return null;
}

export function routeUsers(
  pins: UserPin[],
  ecef: Float32Array,
  sats: SatMeta[],
  gateways: Gateway[],
  now: number,
  kindOn: Record<SkyKind, boolean>,
): UserRoute[] {
  const pairs = islNeighborPairs(ecef, sats, now, kindOn);
  const adj = new Map<number, number[]>();
  const add = (a: number, b: number) => {
    const list = adj.get(a);
    if (list) {
      if (!list.includes(b)) list.push(b);
    } else adj.set(a, [b]);
  };
  for (const [a, b] of pairs) {
    add(a, b);
    add(b, a);
  }

  const exits = new Map<number, Gateway>();
  for (const gw of gateways) {
    if (gw.status !== "operational") continue;
    const gpos = latLonToScene(gw.lat, gw.lon, 18);
    let best = -1;
    let bestSin = USER_SIN_EL;
    for (let i = 0; i < sats.length; i++) {
      if (!usable(sats[i], kindOn)) continue;
      const p = satScene(ecef, i);
      if (p[0] === 0 && p[1] === 0 && p[2] === 0) continue;
      const s = sinElevation(gpos, p);
      if (s > bestSin) {
        bestSin = s;
        best = i;
      }
    }
    if (best >= 0 && !exits.has(best)) exits.set(best, gw);
  }
  const goalSet = new Set(exits.keys());

  const routes: UserRoute[] = [];
  for (const pin of pins) {
    const userPos = latLonToScene(pin.lat, pin.lon, 8);
    let serve = -1;
    if (pin.lockedServe != null && pin.lockedServe >= 0 && pin.lockedServe < sats.length) {
      const p = satScene(ecef, pin.lockedServe);
      if (!(p[0] === 0 && p[1] === 0 && p[2] === 0)) serve = pin.lockedServe;
    }
    if (serve < 0) serve = bestSatOver(userPos, ecef, sats, kindOn);
    if (serve < 0) continue;
    const satPath = dijkstra(adj, serve, goalSet) ?? [serve];
    const last = satPath[satPath.length - 1];
    const gw = exits.get(last);
    const hops: RouteHop[] = [
      { kind: "user", name: pin.label ?? `User ${pin.lat.toFixed(2)}°, ${pin.lon.toFixed(2)}°` },
    ];
    const pts: [number, number, number][] = [userPos];
    for (const idx of satPath) {
      hops.push({ kind: "sat", name: sats[idx].name });
      pts.push(satScene(ecef, idx));
    }
    if (gw) {
      hops.push({ kind: "gateway", name: gw.name });
      pts.push(latLonToScene(gw.lat, gw.lon, 18));
    }
    const line: number[] = [];
    const start = pin.dish ? 1 : 0;
    for (let i = start; i < pts.length - 1; i++) {
      line.push(pts[i][0], pts[i][1], pts[i][2], pts[i + 1][0], pts[i + 1][1], pts[i + 1][2]);
    }
    routes.push({ pin, hops, line });
  }
  return routes;
}
