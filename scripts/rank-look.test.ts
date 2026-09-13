import assert from "node:assert/strict";
import { test } from "node:test";
import { dishLockSlots, EMPTY_DISH_LOCKS, fillDishLocks } from "../src/dish-locks.ts";
import { rankLookSats } from "../src/look-rank.ts";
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

function meta(name: string, kind: SkyKind = "leo53"): SatMeta {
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
    plane: 0,
    altEpochKm: 550,
  };
}

function sceneToEcef(s: readonly [number, number, number]): [number, number, number] {
  return [s[0] * EARTH_R_KM, -s[2] * EARTH_R_KM, s[1] * EARTH_R_KM];
}

test("rankLookSats always returns one or two birds above the horizon", () => {
  const dish = latLonToScene(39.1, -94.6, 0.3);
  const a = latLonToScene(40.0, -94.6, 550);
  const b = latLonToScene(38.2, -93.0, 550);
  const buried = latLonToScene(-40.0, 80.0, 550);
  const packed = new Float32Array(9);
  packed.set(sceneToEcef(a), 0);
  packed.set(sceneToEcef(b), 3);
  packed.set(sceneToEcef(buried), 6);
  const look: [number, number, number] = [a[0] - dish[0], a[1] - dish[1], a[2] - dish[2]];
  const len = Math.hypot(...look) || 1;
  const ranked = rankLookSats(
    dish,
    [look[0] / len, look[1] / len, look[2] / len],
    packed,
    [meta("A"), meta("B"), meta("C")],
    KIND_ON,
    2,
  );
  assert.equal(ranked.length, 2);
  assert.equal(ranked[0].index, 0);
  assert.equal(ranked[1].index, 1);
});

test("fillDishLocks seeds a second bird so the list is never empty after a lock", () => {
  const s = fillDishLocks(EMPTY_DISH_LOCKS, [10, 20], 1000);
  const slots = dishLockSlots(s, 1000);
  assert.deepEqual(
    slots.map((x) => [x.role, x.index]),
    [
      ["active", 10],
      ["previous", 20],
    ],
  );
});
