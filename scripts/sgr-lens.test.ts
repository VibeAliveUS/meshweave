import assert from "node:assert/strict";
import { test } from "node:test";
import {
  BH_DIST,
  defaultLensDiscScale,
  LENS_B_SH,
  LENS_SCALE_MIN_FRAC,
  lensDiscScale,
  minLensDiscScale,
  SGR_A_SHADOW_ARCSEC,
  trueLensDiscScale,
} from "../src/math.ts";

const FAR = 12;

test("default lens scale makes the shadow match Earth's apparent radius at the camera", () => {
  const scale = defaultLensDiscScale(FAR);
  const rShadow = scale * LENS_B_SH;
  const rEarth = (FAR + BH_DIST) / Math.sqrt(FAR * FAR - 1);
  assert.ok(Math.abs(rShadow - rEarth) < 1e-9);
});

test("true lens scale makes the shadow ~50 μas as seen from the camera", () => {
  const scale = trueLensDiscScale(FAR);
  const rShadow = scale * LENS_B_SH;
  const theta = 2 * Math.atan(rShadow / (FAR + BH_DIST));
  const arcsec = (theta * 180 * 3600) / Math.PI;
  assert.ok(Math.abs(arcsec - SGR_A_SHADOW_ARCSEC) < 1e-12);
});

test("true 50 μas scale is orders of magnitude below the 1/500 didactic floor", () => {
  const hi = defaultLensDiscScale(FAR);
  const floor = minLensDiscScale(FAR);
  const real = trueLensDiscScale(FAR);
  assert.equal(LENS_SCALE_MIN_FRAC, 1 / 500);
  assert.ok(Math.abs(floor / hi - 1 / 500) < 1e-12);
  assert.ok(hi / real > 1e8);
  assert.ok(floor > real);
});

test("slider t=1 is the Earth-occulting default and t=0 is 1/500 of that; in between is linear", () => {
  const lo = minLensDiscScale(FAR);
  const hi = defaultLensDiscScale(FAR);
  assert.ok(Math.abs(lensDiscScale(0, FAR) - lo) / lo < 1e-12);
  assert.ok(Math.abs(lensDiscScale(1, FAR) - hi) / hi < 1e-12);
  const mid = lensDiscScale(0.5, FAR);
  assert.ok(Math.abs(mid - 0.5 * (lo + hi)) / hi < 1e-12);
});
