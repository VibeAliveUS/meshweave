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
  };
}
