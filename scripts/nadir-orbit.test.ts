import assert from "node:assert/strict";
import { test } from "node:test";
import { latLonToScene, nadirOrbitCamera } from "../src/math.ts";

test("locate camera sits on the location zenith, not the Atlantic equatorial limb", () => {
  const origin = latLonToScene(39.1, -94.6, 0);
  const cam: [number, number, number] = [0.2, 0.45, 1];
  const pos = nadirOrbitCamera({ camera: cam, location: origin, minDist: 1.048, maxDist: 4 });
  const olen = Math.hypot(...origin);
  const plen = Math.hypot(...pos);
  const clen = Math.hypot(...cam);
  const dot = (origin[0] * pos[0] + origin[1] * pos[1] + origin[2] * pos[2]) / (olen * plen);
  assert.ok(dot > 0.999, `expected nadir alignment, got dot=${dot}`);
  assert.ok(Math.abs(plen - clen) < 1e-9, `expected same orbital distance ${clen}, got ${plen}`);
  const east: [number, number, number] = [origin[2] / olen, 0, -origin[0] / olen];
  const eastLen = Math.hypot(...east);
  const eastDot = (pos[0] * east[0] + pos[1] * east[1] + pos[2] * east[2]) / (plen * eastLen);
  assert.ok(eastDot < 0.3, `must not sit on equatorial limb, eastDot=${eastDot}`);
});
