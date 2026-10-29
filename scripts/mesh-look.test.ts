import assert from "node:assert/strict";
import { test } from "node:test";
import { MESH_BASE, linksPerKind, meshAlpha, pathOpacity } from "../src/mesh-look.ts";

const near = (a: number, b: number, eps = 1e-4) => assert.ok(Math.abs(a - b) < eps, `${a} vs ${b}`);

test("factory luminosity 1 keeps the mesh at 0.24", () => {
  near(meshAlpha(1, 1), 0.24);
  near(MESH_BASE, 0.24);
});

test("luminosity raises the mesh on the old curve up to about 0.78 at the slider top (2.25)", () => {
  near(meshAlpha(2.25, 1), 0.24 * Math.pow(2.25, 1.45));
  assert.ok(meshAlpha(2.25, 1) > 0.77 && meshAlpha(2.25, 1) < 0.79);
  assert.ok(meshAlpha(1.5, 1) > meshAlpha(1, 1));
  near(meshAlpha(0, 1), 0);
});

test("opacity scales the mesh and the cap is 1", () => {
  near(meshAlpha(1, 0.5), 0.12);
  near(meshAlpha(1, 0), 0);
  assert.equal(meshAlpha(10, 1), 1);
});

test("gold path follows the mean of the mesh shells on its old curve", () => {
  near(pathOpacity([{ lum: 1, opacity: 1 }, { lum: 1, opacity: 1 }]), 0.95);
  near(pathOpacity([{ lum: 2, opacity: 1 }, { lum: 1, opacity: 1 }]), Math.min(1, 0.95 * Math.pow(1.5, 1.25)));
  near(pathOpacity([{ lum: 0.5, opacity: 0.5 }]), 0.95 * Math.pow(0.5, 1.25) * 0.5);
  assert.equal(pathOpacity([{ lum: 2.25, opacity: 1 }]), 1);
});

test("links per shell: in-shell counts once, cross-shell counts for both", () => {
  // codes: 0 leo53, 1 leo43, 2 polar; links: 0-0, 0-1, 2-2
  assert.deepEqual(linksPerKind(new Uint8Array([0, 0, 0, 1, 2, 2]), 6), [2, 1, 1, 0, 0, 0]);
  assert.deepEqual(linksPerKind(new Uint8Array([]), 6), [0, 0, 0, 0, 0, 0]);
});
