import assert from "node:assert/strict";
import { test } from "node:test";
import { islNeighborPairs } from "../src/links.ts";
import { EARTH_R_KM, latLonToScene } from "../src/math.ts";
import type { SatMeta, SkyKind } from "../src/types.ts";

const KIND_ON = {
  leo53: true,
  leo43: true,
  vleo: true,
  polar: true,
  raising: true,
  deorbit: true,
};

function meta(kind: SkyKind, ma0: number): SatMeta {
  return {
    name: kind,
    norad: 1,
    objectId: kind,
    kind,
    inc: 53,
    raan: 0,
    ma0,
    meanMotion: 15,
    epochMs: 0,
    plane: 5300,
    altEpochKm: kind === "vleo" ? 350 : 550,
  };
}

function sceneToEcef(s: readonly [number, number, number]): [number, number, number] {
  return [s[0] * EARTH_R_KM, -s[2] * EARTH_R_KM, s[1] * EARTH_R_KM];
}

test("VLEO in-plane mesh does not use 53° birds as neighbors", () => {
  const a = latLonToScene(0, 0, 350);
  const mid = latLonToScene(0, 8, 550);
  const b = latLonToScene(0, 16, 350);
  const ecef = new Float32Array(9);
  ecef.set(sceneToEcef(a), 0);
  ecef.set(sceneToEcef(mid), 3);
  ecef.set(sceneToEcef(b), 6);
  const pairs = islNeighborPairs(
    ecef,
    [meta("vleo", 0), meta("leo53", 10), meta("vleo", 20)],
    0,
    KIND_ON,
  );
  const keys = pairs.map(([i, j]) => `${Math.min(i, j)}-${Math.max(i, j)}`).sort();
  assert.deepEqual(keys, ["0-2"]);
});

test("raising and deorbit birds do not join the laser mesh", () => {
  const a = latLonToScene(0, 0, 420);
  const b = latLonToScene(0, 8, 420);
  const ecef = new Float32Array(6);
  ecef.set(sceneToEcef(a), 0);
  ecef.set(sceneToEcef(b), 3);
  const raising = islNeighborPairs(
    ecef,
    [meta("raising", 0), meta("raising", 10)],
    0,
    KIND_ON,
  );
  const deorbit = islNeighborPairs(
    ecef,
    [meta("deorbit", 0), meta("deorbit", 10)],
    0,
    KIND_ON,
  );
  assert.deepEqual(raising, []);
  assert.deepEqual(deorbit, []);
});
