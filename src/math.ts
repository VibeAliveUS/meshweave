export const EARTH_R_KM = 6378.137;
export const MU_KM3_S2 = 398600.4418;
/** Mean obliquity of the ecliptic (IAU 2006, J2000). */
export const OBLIQUITY_DEG = 23.439;
export const OBLIQUITY_RAD = (OBLIQUITY_DEG * Math.PI) / 180;

export function altitudeFromMeanMotion(revPerDay: number): number {
  const period = 86400 / revPerDay;
  const a = Math.cbrt(MU_KM3_S2 * (period / (2 * Math.PI)) ** 2);
  return a - EARTH_R_KM;
}

export function ecefKmToScene(x: number, y: number, z: number): [number, number, number] {
  const s = 1 / EARTH_R_KM;
  return [x * s, z * s, -y * s];
}

/** Half-angle of the dish look volume; same gate used to lock a TLE bird. */
export const LOOK_LOCK_HALF_RAD = (8 * Math.PI) / 180;
export const HOLO_CONE_TOP = 0.0042;
export const HOLO_CONE_BASE = 0.001;

/** World scale for the unit hologram cone so the mouth is an 8° lock volume. */
export function holoConeScale(beamLen: number): {
  radial: number;
  length: number;
  satR: number;
  dishR: number;
} {
  const satR = Math.max(0.0025, beamLen * Math.tan(LOOK_LOCK_HALF_RAD));
  const radial = satR / HOLO_CONE_TOP;
  return { radial, length: beamLen, satR, dishR: HOLO_CONE_BASE * radial };
}

export function holoRingRadius(beamLen: number, along: number): number {
  const { satR, dishR } = holoConeScale(beamLen);
  const u = Math.max(0, Math.min(1, along));
  return dishR + (satR - dishR) * u;
}

export function latLonToScene(latDeg: number, lonDeg: number, altKm = 0): [number, number, number] {
  const lat = (latDeg * Math.PI) / 180;
  const lon = (lonDeg * Math.PI) / 180;
  const r = (EARTH_R_KM + altKm) / EARTH_R_KM;
  const cl = Math.cos(lat);
  const x = r * cl * Math.cos(lon);
  const y = r * cl * Math.sin(lon);
  const z = r * Math.sin(lat);
  return [x, z, -y];
}

/** Camera on the location zenith at the current orbital distance, looking at Earth's center. */
export function nadirOrbitCamera(args: {
  location: readonly [number, number, number];
  camera: readonly [number, number, number];
  minDist: number;
  maxDist: number;
}): [number, number, number] {
  const [lx, ly, lz] = args.location;
  const len = Math.hypot(lx, ly, lz);
  if (len < 1e-8) return [args.camera[0], args.camera[1], args.camera[2]];
  const dist = clamp(Math.hypot(args.camera[0], args.camera[1], args.camera[2]), args.minDist, args.maxDist);
  const s = dist / len;
  return [lx * s, ly * s, lz * s];
}

export function sceneLengthToKm(len: number): number {
  return len * EARTH_R_KM;
}

export function clamp(v: number, a: number, b: number): number {
  return Math.max(a, Math.min(b, v));
}

/** Didactic Sgr A* distance in Earth radii (just inside the Gaia shell). */
export const BH_DIST = 26.2;
/** Shadow edge in disc UV — sized so it matches Earth at max zoom when scale t=1. */
export const LENS_B_SH = 0.54;
/** EHT Sgr A* shadow angular diameter (~50 μas). */
export const SGR_A_SHADOW_ARCSEC = 50e-6;
/**
 * Slider floor as a fraction of the Earth-occulting default.
 * True 50 μas is ~10⁸–10⁹× smaller and disappears; 500× is the didactic “approximate actual.”
 */
export const LENS_SCALE_MIN_FRAC = 1 / 500;

function shadowThetaRad(): number {
  return (SGR_A_SHADOW_ARCSEC * Math.PI) / (180 * 3600);
}

/** Disc scale so the photon-ring hole matches Earth's apparent radius at camera distance d. */
export function defaultLensDiscScale(cameraDist: number): number {
  const d = Math.max(cameraDist, 1.01);
  const rEarth = (d + BH_DIST) / Math.sqrt(Math.max(d * d - 1, 0.01));
  return rEarth / LENS_B_SH;
}

/** Disc scale so the shadow subtends the true ~50 μas from the camera. */
export function trueLensDiscScale(cameraDist: number): number {
  const d = Math.max(cameraDist, 1.01);
  const rShadow = (d + BH_DIST) * Math.tan(shadowThetaRad() / 2);
  return rShadow / LENS_B_SH;
}

/** Smallest slider scale: 1/500 of the Earth-occulting default. */
export function minLensDiscScale(cameraDist: number): number {
  return defaultLensDiscScale(cameraDist) * LENS_SCALE_MIN_FRAC;
}

/** t=0 approximate actual (1/500 default), t=1 Earth-occulting default. */
export function lensDiscScale(t: number, cameraDist: number): number {
  const lo = minLensDiscScale(cameraDist);
  const hi = defaultLensDiscScale(cameraDist);
  const u = clamp(t, 0, 1);
  return lo + u * (hi - lo);
}

export function wrap360(deg: number): number {
  const x = deg % 360;
  return x < 0 ? x + 360 : x;
}

export function deltaDeg(a: number, b: number): number {
  return Math.abs(((a - b + 540) % 360) - 180);
}

export function julianDate(date: Date): number {
  return date.getTime() / 86400000 + 2440587.5;
}

export function gmstRad(date: Date): number {
  const jd = julianDate(date);
  const t = (jd - 2451545.0) / 36525;
  let gmst =
    67310.54841 +
    (876600 * 3600 + 8640184.812866) * t +
    0.093104 * t * t -
    6.2e-6 * t * t * t;
  gmst = ((gmst % 86400) + 86400) % 86400;
  return (gmst / 240) * (Math.PI / 180);
}

export function sunSceneDir(date: Date): [number, number, number] {
  const jd = julianDate(date);
  const n = jd - 2451545.0;
  const L = ((280.46 + 0.9856474 * n) % 360) * (Math.PI / 180);
  const g = ((357.528 + 0.9856003 * n) % 360) * (Math.PI / 180);
  const lambda = L + (1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * (Math.PI / 180);
  const eps = (23.439 - 0.0000004 * n) * (Math.PI / 180);
  const xEci = Math.cos(lambda);
  const yEci = Math.cos(eps) * Math.sin(lambda);
  const zEci = Math.sin(eps) * Math.sin(lambda);
  const gmst = gmstRad(date);
  const cos = Math.cos(gmst);
  const sin = Math.sin(gmst);
  const x = xEci * cos + yEci * sin;
  const y = -xEci * sin + yEci * cos;
  const z = zEci;
  const [sx, sy, sz] = ecefKmToScene(x, y, z);
  const len = Math.hypot(sx, sy, sz) || 1;
  return [sx / len, sy / len, sz / len];
}

export function segmentClearsEarth(
  ax: number,
  ay: number,
  az: number,
  bx: number,
  by: number,
  bz: number,
  minR = 1.02,
): boolean {
  const abx = bx - ax;
  const aby = by - ay;
  const abz = bz - az;
  const ab2 = abx * abx + aby * aby + abz * abz;
  if (ab2 < 1e-12) return false;
  let t = -(ax * abx + ay * aby + az * abz) / ab2;
  t = clamp(t, 0, 1);
  const cx = ax + abx * t;
  const cy = ay + aby * t;
  const cz = az + abz * t;
  return cx * cx + cy * cy + cz * cz > minR * minR;
}
