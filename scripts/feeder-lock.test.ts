import assert from "node:assert/strict";
import { test } from "node:test";
import { matchFeeders } from "../src/links.ts";
import { EARTH_R_KM, latLonToScene } from "../src/math.ts";
import type { Gateway, SatMeta, SkyKind } from "../src/types.ts";

const KIND_ON = {
  leo53: true,
  leo43: true,
  vleo: true,
  polar: true,
  raising: true,
  deorbit: true,
};

function sat(kind: SkyKind, name: string): SatMeta {
  return {
    name,
    norad: 1,
    objectId: name,
    kind,
    inc: 53,
    raan: 0,
    ma0: 0,
    meanMotion: 15,
    epochMs: 0,
    plane: 5300,
    altEpochKm: 550,
  };
}

function sceneToEcef(s: readonly [number, number, number]): [number, number, number] {
  return [s[0] * EARTH_R_KM, -s[2] * EARTH_R_KM, s[1] * EARTH_R_KM];
}

test("each gateway and each satellite appear in at most one feeder lock", () => {
  const gws: Gateway[] = [
    { name: "A", lat: 0, lon: 0, status: "operational" },
    { name: "B", lat: 1, lon: 0.5, status: "operational" },
  ];
  const high = latLonToScene(0.4, 0.2, 550);
  const side = latLonToScene(8, 2, 550);
  const ecef = new Float32Array(6);
  ecef.set(sceneToEcef(high), 0);
  ecef.set(sceneToEcef(side), 3);
  const locks = matchFeeders(ecef, [sat("leo53", "HIGH"), sat("leo53", "SIDE")], gws, KIND_ON);
  assert.equal(locks.length, 2);
  const sats = locks.map((l) => l.sat);
  const gwNames = locks.map((l) => l.gateway.name);
  assert.equal(new Set(sats).size, 2);
  assert.equal(new Set(gwNames).size, 2);
});
