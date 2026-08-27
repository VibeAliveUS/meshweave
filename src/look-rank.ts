import { ecefKmToScene } from "./math.ts";
import type { SatMeta, SkyKind } from "./types.ts";

export type LookMatch = {
  index: number;
  angleDeg: number;
};

function satScene(
  ecef: Float32Array,
  i: number,
): [number, number, number] | null {
  const p = ecefKmToScene(ecef[i * 3], ecef[i * 3 + 1], ecef[i * 3 + 2]);
  if (p[0] === 0 && p[1] === 0 && p[2] === 0) return null;
  return p;
}

function lookDot(
  dish: readonly [number, number, number],
  look: readonly [number, number, number],
  p: readonly [number, number, number],
): number {
  const rx = p[0] - dish[0];
  const ry = p[1] - dish[1];
  const rz = p[2] - dish[2];
  const rl = Math.hypot(rx, ry, rz) || 1;
  return (rx * look[0] + ry * look[1] + rz * look[2]) / rl;
}

function sinElevation(dish: readonly [number, number, number], p: readonly [number, number, number]): number {
  const ul = Math.hypot(dish[0], dish[1], dish[2]) || 1;
  const rx = p[0] - dish[0];
  const ry = p[1] - dish[1];
  const rz = p[2] - dish[2];
  const rl = Math.hypot(rx, ry, rz) || 1;
  return (rx * dish[0] + ry * dish[1] + rz * dish[2]) / (ul * rl);
}

/** Closest operational birds to the look vector that are still above the horizon. Always 0–2. */
export function rankLookSats(
  dish: readonly [number, number, number],
  look: readonly [number, number, number],
  ecef: Float32Array,
  sats: SatMeta[],
  kindOn: Record<SkyKind, boolean>,
  limit = 2,
): LookMatch[] {
  const ranked: LookMatch[] = [];
  for (let i = 0; i < sats.length; i++) {
    const sat = sats[i];
    if (sat.kind === "deorbit" || sat.kind === "raising") continue;
    if (!kindOn[sat.kind]) continue;
    const p = satScene(ecef, i);
    if (!p) continue;
    if (sinElevation(dish, p) < 0.02) continue;
    const d = lookDot(dish, look, p);
    ranked.push({
      index: i,
      angleDeg: (Math.acos(Math.min(1, Math.max(-1, d))) * 180) / Math.PI,
    });
  }
  ranked.sort((a, b) => a.angleDeg - b.angleDeg);
  return ranked.slice(0, Math.max(0, limit));
}
