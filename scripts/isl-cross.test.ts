import assert from "node:assert/strict";
import { test } from "node:test";
import { buildIsl, islCrossPairs } from "../src/links.ts";
import { EARTH_R_KM, latLonToScene } from "../src/math.ts";
import type { SatMeta, SkyKind } from "../src/types.ts";

const ON = { leo53: true, leo43: true, vleo: true, polar: true, raising: true, deorbit: true };

function meta(kind: SkyKind, plane: number, ma0: number): SatMeta {
  return {
    name: `${kind}-${plane}`, norad: plane, objectId: "x", kind, inc: 53, raan: 0, ma0, meanMotion: 15,
    epochMs: 0, plane, altEpochKm: 550, launch: "", dtc: false, newest: false,
  };
}

function ecefOf(points: (readonly [number, number, number])[]): Float32Array {
  const out = new Float32Array(points.length * 3);
  points.forEach((s, i) => {
    out[i * 3] = s[0] * EARTH_R_KM;
    out[i * 3 + 1] = -s[2] * EARTH_R_KM;
    out[i * 3 + 2] = s[1] * EARTH_R_KM;
  });
  return out;
}

test("each bird links to the nearest bird of the same shell in the next plane", () => {
  const sats = [meta("leo53", 5310, 0), meta("leo53", 5311, 0), meta("leo53", 5311, 90)];
  const ecef = ecefOf([latLonToScene(0, 0, 550), latLonToScene(0, 4, 550), latLonToScene(40, 60, 550)]);
  assert.deepEqual(islCrossPairs(ecef, sats, ON), [[0, 1]]);
});

test("no cross links between different shells, and plane 71 wraps to 0", () => {
  const sats = [meta("leo53", 5371, 0), meta("leo43", 5300, 0), meta("leo53", 5300, 0)];
  const ecef = ecefOf([latLonToScene(0, 0, 550), latLonToScene(0, 2, 550), latLonToScene(0, 4, 550)]);
  assert.deepEqual(islCrossPairs(ecef, sats, ON), [[0, 2]]);
});

test("buildIsl flags cross-plane links after in-plane ones", () => {
  const sats = [meta("leo53", 5310, 0), meta("leo53", 5311, 0)];
  const ecef = ecefOf([latLonToScene(0, 0, 550), latLonToScene(0, 4, 550)]);
  const out = buildIsl(ecef, sats, 0, ON);
  assert.equal(out.cross.length, out.xyz.length / 6);
  assert.deepEqual([...out.cross], [1]);
});
