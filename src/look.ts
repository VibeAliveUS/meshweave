import { latLonToScene } from "./math";

/** Local east, north, up. Azimuth 0 = north, clockwise; elevation 0 = horizon. */
export function lookEnu(azDeg: number, elDeg: number): [number, number, number] {
  const az = (azDeg * Math.PI) / 180;
  const el = (elDeg * Math.PI) / 180;
  const ce = Math.cos(el);
  return [Math.sin(az) * ce, Math.cos(az) * ce, Math.sin(el)];
}

/** Unit look direction in scene coordinates (x, z, −y from ECEF). */
export function lookSceneDir(lat: number, lon: number, azDeg: number, elDeg: number): [number, number, number] {
  const [e, n, u] = lookEnu(azDeg, elDeg);
  const φ = (lat * Math.PI) / 180;
  const λ = (lon * Math.PI) / 180;
  const sφ = Math.sin(φ);
  const cφ = Math.cos(φ);
  const sλ = Math.sin(λ);
  const cλ = Math.cos(λ);
  const east = [-sλ, cλ, 0];
  const north = [-sφ * cλ, -sφ * sλ, cφ];
  const up = [cφ * cλ, cφ * sλ, sφ];
  const x = e * east[0] + n * north[0] + u * up[0];
  const y = e * east[1] + n * north[1] + u * up[1];
  const z = e * east[2] + n * north[2] + u * up[2];
  const sx = x;
  const sy = z;
  const sz = -y;
  const len = Math.hypot(sx, sy, sz) || 1;
  return [sx / len, sy / len, sz / len];
}

import { rankLookSats, type LookMatch } from "./look-rank";
export { rankLookSats, type LookMatch };

export function dishOrigin(lat: number, lon: number, altKm = 0.008): [number, number, number] {
  return latLonToScene(lat, lon, altKm);
}

/** Azimuth / elevation of a scene point as seen from lat/lon (0° az = north, clockwise). */
export function azElToScenePoint(
  lat: number,
  lon: number,
  target: [number, number, number],
): { az: number; el: number } {
  const origin = latLonToScene(lat, lon, 0.01);
  const sx = target[0] - origin[0];
  const sy = target[1] - origin[1];
  const sz = target[2] - origin[2];
  const ex = sx;
  const ey = -sz;
  const ez = sy;
  const φ = (lat * Math.PI) / 180;
  const λ = (lon * Math.PI) / 180;
  const sφ = Math.sin(φ);
  const cφ = Math.cos(φ);
  const sλ = Math.sin(λ);
  const cλ = Math.cos(λ);
  const east = [-sλ, cλ, 0];
  const north = [-sφ * cλ, -sφ * sλ, cφ];
  const up = [cφ * cλ, cφ * sλ, sφ];
  const e = ex * east[0] + ey * east[1] + ez * east[2];
  const n = ex * north[0] + ey * north[1] + ez * north[2];
  const u = ex * up[0] + ey * up[1] + ez * up[2];
  const el = (Math.atan2(u, Math.hypot(e, n)) * 180) / Math.PI;
  let az = (Math.atan2(e, n) * 180) / Math.PI;
  if (az < 0) az += 360;
  return { az, el };
}
