import assert from "node:assert/strict";
import { test } from "node:test";
import { classifyOmm } from "../src/classify.ts";
import { EARTH_R_KM, MU_KM3_S2 } from "../src/math.ts";
import type { Omm } from "../src/types.ts";

function meanMotionForAlt(altKm: number): number {
  const a = EARTH_R_KM + altKm;
  const period = 2 * Math.PI * Math.sqrt(a ** 3 / MU_KM3_S2);
  return 86400 / period;
}

function omm(altKm: number, inc: number): Omm {
  return {
    OBJECT_NAME: "STARLINK-TEST",
    OBJECT_ID: "2026-000A",
    EPOCH: "2026-09-08T00:00:00.000",
    MEAN_MOTION: meanMotionForAlt(altKm),
    ECCENTRICITY: 0.0001,
    INCLINATION: inc,
    RA_OF_ASC_NODE: 10,
    ARG_OF_PERICENTER: 0,
    MEAN_ANOMALY: 0,
    EPHEMERIS_TYPE: 0,
    CLASSIFICATION_TYPE: "U",
    NORAD_CAT_ID: 99999,
    ELEMENT_SET_NO: 1,
    REV_AT_EPOCH: 1,
    BSTAR: 0,
    MEAN_MOTION_DOT: 0,
    MEAN_MOTION_DDOT: 0,
  };
}

test("V3 / DTC band at 53° is the VLEO shell, not deorbit or raising", () => {
  assert.equal(classifyOmm(omm(340, 53)).kind, "vleo");
  assert.equal(classifyOmm(omm(360, 53)).kind, "vleo");
});

test("VLEO includes the 43° DTC inclination", () => {
  assert.equal(classifyOmm(omm(358, 43)).kind, "vleo");
});

test("below 315 km is still deorbit", () => {
  assert.equal(classifyOmm(omm(300, 53)).kind, "deorbit");
});

test("400–430 km at mid inclination is still raising toward the 450 km shells", () => {
  assert.equal(classifyOmm(omm(420, 53)).kind, "raising");
});

test("lowered 53° / 43° broadband shells stay in their tiles", () => {
  assert.equal(classifyOmm(omm(463, 53)).kind, "leo53");
  assert.equal(classifyOmm(omm(485, 43)).kind, "leo43");
});

test("polar inclination is never classified as VLEO", () => {
  assert.equal(classifyOmm(omm(360, 70)).kind, "raising");
  assert.equal(classifyOmm(omm(472, 70)).kind, "polar");
});
