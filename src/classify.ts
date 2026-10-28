import { altitudeFromMeanMotion } from "./math.ts";
import type { Omm, SatMeta, SkyKind } from "./types.ts";

export function classifyOmm(omm: Omm): SatMeta {
  const alt = altitudeFromMeanMotion(omm.MEAN_MOTION);
  const inc = omm.INCLINATION;
  let kind: SkyKind;
  if (alt < 315) kind = "deorbit";
  else if (alt < 400 && inc < 68) kind = "vleo";
  else if (alt < 430) kind = "raising";
  else if (inc >= 68) kind = "polar";
  else if (inc < 48) kind = "leo43";
  else kind = "leo53";

  const epochMs = Date.parse(omm.EPOCH);
  const incBucket = Math.round(inc);
  const raanBucket = Math.round(((((omm.RA_OF_ASC_NODE % 360) + 360) % 360) / 5)) % 72;

  return {
    name: omm.OBJECT_NAME.trim(),
    norad: omm.NORAD_CAT_ID,
    objectId: omm.OBJECT_ID,
    kind,
    inc,
    raan: omm.RA_OF_ASC_NODE,
    ma0: omm.MEAN_ANOMALY,
    meanMotion: omm.MEAN_MOTION,
    epochMs: Number.isFinite(epochMs) ? epochMs : Date.now(),
    plane: incBucket * 100 + raanBucket,
    altEpochKm: alt,
    launch: launchKey(omm.OBJECT_ID),
    dtc: /\[DTC\]/i.test(omm.OBJECT_NAME),
    newest: false,
  };
}

/** "2026-242A" → "2026-242"; empty when the designator is missing. */
export function launchKey(objectId: string | undefined): string {
  const m = /^(\d{4})-(\d{3})/.exec((objectId ?? "").trim());
  return m ? `${m[1]}-${m[2]}` : "";
}

/** Flag the sats from the `count` most recent launch designators. Returns those keys, newest first. */
export function markNewest(sats: SatMeta[], count = 3, dates: Record<string, string> = {}): string[] {
  const keys = [...new Set(sats.map((s) => s.launch).filter(Boolean))].sort().reverse().slice(0, count);
  const pick = new Set(keys);
  for (const s of sats) {
    s.newest = pick.has(s.launch);
    const d = dates[s.launch];
    if (d) s.launchDate = d;
  }
  return keys;
}
