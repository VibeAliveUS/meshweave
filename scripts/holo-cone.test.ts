import assert from "node:assert/strict";
import { test } from "node:test";
import { holoConeScale, LOOK_LOCK_HALF_RAD } from "../src/math.ts";

test("look cone is an 8° lock volume, not a needle, and ignores connection count", () => {
  const near = holoConeScale(0.086);
  const far = holoConeScale(0.12);
  const nearDeg = (Math.atan(near.satR / 0.086) * 180) / Math.PI;
  const farDeg = (Math.atan(far.satR / 0.12) * 180) / Math.PI;
  assert.ok(Math.abs(nearDeg - 8) < 0.05, `near half-angle ${nearDeg}`);
  assert.ok(Math.abs(farDeg - 8) < 0.05, `far half-angle ${farDeg}`);
  assert.ok(far.satR > near.satR, "mouth opens with range");
  assert.equal(LOOK_LOCK_HALF_RAD, (8 * Math.PI) / 180);
});
