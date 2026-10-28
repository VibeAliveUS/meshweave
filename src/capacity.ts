import type { SatMeta } from "./types";

/**
 * Satellite class guessed from launch date (SATCAT), not read from any SpaceX record: v1.5
 * from Sep 2021 and V2 Mini from 27 Feb 2023 (first V2 Mini launch). Some 2023 launches still
 * carried v1.5, and V3 (Starship) birds cannot be told apart from launch dates here, so every
 * class shown is labelled "inferred".
 */
export type SatClass = "v1.0" | "v1.5" | "V2 Mini" | "unknown";

export const CLASS_CODE: Record<SatClass, number> = { unknown: 0, "v1.0": 1, "v1.5": 2, "V2 Mini": 3 };

/** Relative laser/backhaul weight for the organic mesh (v1.0 mostly flew without lasers). */
export const CLASS_WEIGHT = [0.85, 0.35, 0.75, 1] as const;

export function inferClass(sat: Pick<SatMeta, "launchDate" | "launch">): SatClass {
  const date = sat.launchDate ?? (/^\d{4}-\d{3}/.test(sat.launch) ? `${sat.launch.slice(0, 4)}-07-01` : "");
  if (!date) return "unknown";
  if (date < "2021-09-01") return "v1.0";
  if (date < "2023-02-27") return "v1.5";
  return "V2 Mini";
}

export const CAPACITY = {
  v2MiniDownGbps: 96,
  v3DownGbps: 1024,
  laserSustainedGbps: 100,
  laserPeakGbps: 200,
  lasersInFleet: 9000,
  laserPbPerDay: 42,
} as const;

/**
 * Solar power is not published by SpaceX for any Starlink class, so every figure is an estimate:
 * array area × 1361 W/m² (AM0 solar constant, sun-normal, beginning of life) × 18–22 % (assumed
 * cell efficiency for the silicon cells Starlink reportedly flies, not triple-junction GaAs at
 * ~30 %). It ignores packing, wiring, temperature, ageing and SpaceX's terminator off-pointing,
 * all of which lower real output, and it is not orbit-average power (eclipse is ~⅓ of each orbit).
 * Areas are SpaceX's own dimensions as filed with the FCC (Gen2 SCS amendment, 2023; also quoted
 * by Mallama 2023, arXiv 2306.06657) and, for v1.0, SpaceX via J. McDowell (2020).
 */
export const SOLAR_CONSTANT = 1361;
export const SI_EFF_LOW = 0.18;
export const SI_EFF_HIGH = 0.22;

export function solarKw(areaM2: number): [number, number] {
  return [(areaM2 * SOLAR_CONSTANT * SI_EFF_LOW) / 1000, (areaM2 * SOLAR_CONSTANT * SI_EFF_HIGH) / 1000];
}

export type ClassSpec = {
  id: string;
  name: string;
  arrays: string;
  areaM2: number | null;
  areaNote: string;
  comms: string;
};

export const CLASS_SPECS: ClassSpec[] = [
  {
    id: "v1",
    name: "v1.0 / v1.5",
    arrays: "one wing, 8.1 × 2.8 m",
    areaM2: 22.68,
    areaNote: "SpaceX to J. McDowell (2020); SpaceX FCC filing (F9-1)",
    comms: "Ku/Ka; v1.5 added lasers, v1.0 mostly flew without",
  },
  {
    id: "v2mini",
    name: "V2 Mini",
    arrays: "two wings, 12.8 × 4.1 m each (≈52.5 m²)",
    areaM2: 104.96,
    areaNote: "SpaceX FCC filing (F9-2); Mallama 2023",
    comms: `~${CAPACITY.v2MiniDownGbps} Gbps downlink (SpaceX); lasers ${CAPACITY.laserSustainedGbps} Gbps sustained, ${CAPACITY.laserPeakGbps} Gbps peak`,
  },
  {
    id: "v2opt",
    name: "V2 Mini optimized",
    arrays: "array size not published; assumed same as V2 Mini",
    areaM2: 104.96,
    areaNote: "assumption, not a filed figure",
    comms: `V2 Mini class (~${CAPACITY.v2MiniDownGbps} Gbps per SpaceX)`,
  },
  {
    id: "dtc",
    name: "Direct to Cell (V2 Mini bus)",
    arrays: "two wings, 12.8 × 4.1 m each",
    areaM2: 105,
    areaNote: "SpaceX FCC filing (F9-3 SCS)",
    comms: "phone-band payload plus V2 Mini backhaul and lasers",
  },
  {
    id: "v3",
    name: "V3 (Starship)",
    arrays: "two wings, 20.2 × 6.36 m each (Starship form factor as filed)",
    areaM2: 256.94,
    areaNote: "SpaceX FCC filing (Starship-1, 2023); flown V3 dimensions not published",
    comms: `>1 Tbps downlink (${CAPACITY.v3DownGbps} Gbps design target, SpaceX); not yet in service`,
  },
];

export function specFor(id: string): ClassSpec | undefined {
  return CLASS_SPECS.find((c) => c.id === id);
}

export function powerText(spec: ClassSpec): string {
  if (spec.areaM2 == null) return "solar power not published";
  const [lo, hi] = solarKw(spec.areaM2);
  return `solar est. ${lo.toFixed(0)}–${hi.toFixed(0)} kW (BOL, ${spec.areaM2} m²)`;
}

/** One line for the tap card. */
export function capacityLine(sat: Pick<SatMeta, "launchDate" | "launch" | "dtc">): string {
  const cls = inferClass(sat);
  if (sat.dtc) {
    const s = specFor("dtc")!;
    return `Direct to Cell on a V2 Mini bus · ${powerText(s)} · lasers ${CAPACITY.laserSustainedGbps} Gbps sustained`;
  }
  if (cls === "V2 Mini") {
    return `V2 Mini or V2 Mini optimized (inferred from launch date) · ~${CAPACITY.v2MiniDownGbps} Gbps downlink · lasers ${CAPACITY.laserSustainedGbps} Gbps sustained · ${powerText(specFor("v2mini")!)}`;
  }
  if (cls === "v1.5") return `v1.5 (inferred from launch date) · laser links · ${powerText(specFor("v1")!)}`;
  if (cls === "v1.0") return `v1.0 (inferred from launch date) · most flew without lasers · ${powerText(specFor("v1")!)}`;
  return "Class unknown (no launch date)";
}

/** Gen2 shells authorized in FCC DA 26-36 (Space Bureau, Jan 9, 2026). 365/475 km: 32° or 28°. */
export const FCC_SHELLS: { altKm: number; incDeg: number; note?: string }[] = [
  { altKm: 340, incDeg: 53 },
  { altKm: 345, incDeg: 48 },
  { altKm: 350, incDeg: 38 },
  { altKm: 355, incDeg: 43 },
  { altKm: 360, incDeg: 96.9 },
  { altKm: 365, incDeg: 32, note: "or 28°" },
  { altKm: 475, incDeg: 32, note: "or 28°" },
  { altKm: 480, incDeg: 53 },
  { altKm: 485, incDeg: 43 },
];
