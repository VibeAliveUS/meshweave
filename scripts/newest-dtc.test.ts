import assert from "node:assert/strict";
import { test } from "node:test";
import { classifyOmm, launchKey, markNewest } from "../src/classify.ts";
import type { Omm } from "../src/types.ts";

function omm(name: string, id: string, norad: number): Omm {
  return {
    OBJECT_NAME: name,
    OBJECT_ID: id,
    EPOCH: "2026-10-28T03:11:42.000000",
    MEAN_MOTION: 15.3,
    ECCENTRICITY: 0.0003,
    INCLINATION: 53.2,
    RA_OF_ASC_NODE: 94.5,
    ARG_OF_PERICENTER: 271.5,
    MEAN_ANOMALY: 140.5,
    EPHEMERIS_TYPE: 0,
    CLASSIFICATION_TYPE: "C",
    NORAD_CAT_ID: norad,
    ELEMENT_SET_NO: 1,
    REV_AT_EPOCH: 1,
    BSTAR: 0,
    MEAN_MOTION_DOT: 0,
    MEAN_MOTION_DDOT: 0,
  };
}

test("launch key from designator", () => {
  assert.equal(launchKey("2026-242AB"), "2026-242");
  assert.equal(launchKey(""), "");
});

test("[DTC] name flags Direct to Cell", () => {
  assert.equal(classifyOmm(omm("STARLINK-11123 [DTC]", "2024-001A", 1)).dtc, true);
  assert.equal(classifyOmm(omm("STARLINK-38128", "2026-160A", 2)).dtc, false);
});

test("newest = three most recent designators, dates attached", () => {
  const ids = ["2025-300A", "2026-100A", "2026-200A", "2026-242A", "2026-244A", "2026-244B"];
  const sats = ids.map((id, i) => classifyOmm(omm(`STARLINK-${i}`, id, i + 1)));
  const keys = markNewest(sats, 3, { "2026-242": "2026-10-23" });
  assert.deepEqual(keys, ["2026-244", "2026-242", "2026-200"]);
  assert.deepEqual(sats.map((s) => s.newest), [false, false, true, true, true, true]);
  assert.equal(sats[3].launchDate, "2026-10-23");
  assert.equal(sats[4].launchDate, undefined);
});
