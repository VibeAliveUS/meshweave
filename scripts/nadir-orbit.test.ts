import assert from "node:assert/strict";
import { test } from "node:test";
import { latLonToScene, nadirOrbitCamera, POLE_MARGIN } from "../src/math.ts";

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

for (const lat of [90, -90]) {
  test(`locate camera at lat ${lat} stays off the up axis, so lookAt is non-degenerate`, () => {
    const origin = latLonToScene(lat, 0, 0);
    const cam: [number, number, number] = [0.2, 0.45, 1];
    const pos = nadirOrbitCamera({ camera: cam, location: origin, minDist: 1.048, maxDist: 4 });
    const plen = Math.hypot(...pos);
    assert.ok(Math.abs(plen - Math.hypot(...cam)) < 1e-9, `distance kept, got ${plen}`);
    /* Off the axis by the margin, on the same pole's side. */
    const off = Math.hypot(pos[0], pos[2]) / plen;
    assert.ok(off >= Math.sin(POLE_MARGIN) - 1e-9, `camera must sit off the Y axis, sin(angle)=${off}`);
    assert.ok(Math.sign(pos[1]) === Math.sign(lat), `camera on the ${lat > 0 ? "north" : "south"} side`);
    /* lookAt(0,0,0) with up=(0,1,0): view direction must not be parallel to up. */
    const d = [-pos[0] / plen, -pos[1] / plen, -pos[2] / plen];
    const cross = Math.hypot(d[2], d[0]); // |(0,1,0) × d|
    assert.ok(cross > 1e-3, `lookAt degenerate, |up×dir|=${cross}`);
    /* Tilted toward the camera's current azimuth. */
    const az = Math.atan2(pos[0], pos[2]);
    assert.ok(Math.abs(az - Math.atan2(cam[0], cam[2])) < 1e-9, `azimuth ${az} should match camera's`);
  });
}

test("camera already on the axis still gets a defined azimuth at the pole", () => {
  const pos = nadirOrbitCamera({ camera: [0, 2, 0], location: latLonToScene(90, 0, 0), minDist: 1.048, maxDist: 4 });
  assert.ok(pos.every(Number.isFinite));
  assert.ok(Math.hypot(pos[0], pos[2]) / Math.hypot(...pos) >= Math.sin(POLE_MARGIN) - 1e-9);
});
