import assert from "node:assert/strict";
import { test } from "node:test";
import { inferClass } from "../src/capacity.ts";
import { flattenPairs, islFromPairs, linkChance, linkLive, meshPairs, moveIslEnds, MESH_DEGREE, ROLL_MS, SHELL_HOP_EVERY } from "../src/links.ts";
import { EARTH_R_KM, latLonToScene } from "../src/math.ts";
import type { SatMeta, SkyKind } from "../src/types.ts";

const ON = { leo53: true, leo43: true, vleo: true, polar: true, raising: true, deorbit: true };

function meta(kind: SkyKind, i: number): SatMeta {
  return {
    name: `${kind}-${i}`, norad: i, objectId: "x", kind, inc: 53, raan: 0, ma0: 0, meanMotion: 15,
    epochMs: 0, plane: 5300, altEpochKm: 550, launch: "2024-001", launchDate: "2024-01-03", dtc: false, newest: false,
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

/** A lat/lon grid patch of one shell, plus an optional patch of a second shell below it. */
function patch(rows: number, cols: number, alt: number, kind: SkyKind, start = 0) {
  const pts: [number, number, number][] = [];
  const sats: SatMeta[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      pts.push(latLonToScene(-20 + r * 2.1, c * 2.3, alt));
      sats.push(meta(kind, start + sats.length));
    }
  }
  return { pts, sats };
}

test("no bird carries more than three in-shell lasers, and most carry exactly three", () => {
  const { pts, sats } = patch(12, 12, 550, "leo53");
  const { pairs, hop } = meshPairs(ecefOf(pts), sats, ON);
  const degree = new Array(sats.length).fill(0);
  for (const [i, j] of pairs.slice(0, hop)) {
    degree[i]++;
    degree[j]++;
  }
  assert.ok(Math.max(...degree) <= MESH_DEGREE);
  assert.ok(degree.filter((d) => d === 3).length / sats.length > 0.8);
});

test("only every 100th bird hops to the next shell, and only there", () => {
  const top = patch(15, 14, 550, "leo53");
  const low = patch(10, 10, 350, "vleo", top.sats.length);
  const sats = [...top.sats, ...low.sats];
  const { pairs, hop } = meshPairs(ecefOf([...top.pts, ...low.pts]), sats, ON);
  for (const [i, j] of pairs.slice(0, hop)) assert.equal(sats[i].kind, sats[j].kind);
  const hops = pairs.slice(hop);
  assert.ok(hops.length >= 1 && hops.length <= Math.ceil(sats.length / SHELL_HOP_EVERY));
  for (const [i, j] of hops) {
    assert.notEqual(sats[i].kind, sats[j].kind);
    assert.equal(i % SHELL_HOP_EVERY, 0);
  }
});

test("organic roll holds steady inside its window and favours short links", () => {
  let same = 0;
  for (let k = 0; k < 200; k++) {
    if (linkLive(k, k + 1, 0.1, "leo53", 3, 3, 1000, false) === linkLive(k, k + 1, 0.1, "leo53", 3, 3, 1500, false)) same++;
  }
  assert.ok(same >= 195);
  let flips = 0;
  for (let k = 0; k < 200; k++) {
    if (linkLive(k, k + 1, 0.3, "leo53", 3, 3, 0, false) !== linkLive(k, k + 1, 0.3, "leo53", 3, 3, 3 * ROLL_MS, false)) flips++;
  }
  assert.ok(flips > 10);
  assert.ok(linkChance(0.05, "leo53", 3, 3, false) > linkChance(0.35, "leo53", 3, 3, false));
  assert.ok(linkChance(0.1, "leo53", 3, 3, false) > linkChance(0.1, "leo53", 1, 1, false));
});

test("organic mesh lights fewer links than the full topology", () => {
  const { pts, sats } = patch(12, 12, 550, "leo53");
  const ecef = ecefOf(pts);
  const full = meshPairs(ecef, sats, ON).pairs.length;
  const organic = meshPairs(ecef, sats, ON, { now: 0, cls: new Uint8Array(sats.length).fill(3) }).pairs.length;
  assert.ok(organic < full && organic > full * 0.4);
});

test("moving line ends writes exactly the links that were drawn", () => {
  const { pts, sats } = patch(6, 6, 550, "leo53");
  const ecef = ecefOf(pts);
  const { pairs, hop } = meshPairs(ecef, sats, ON);
  const idx = flattenPairs(pairs);
  const lines = islFromPairs(ecef, sats, idx, hop, ON);
  const out = new Float32Array(lines.xyz.length);
  assert.equal(moveIslEnds(ecef, sats, idx, ON, out), lines.xyz.length / 6);
  for (let k = 0; k < out.length; k++) assert.ok(Math.abs(out[k] - lines.xyz[k]) < 1e-6);
});

test("class is inferred from launch date", () => {
  assert.equal(inferClass({ launch: "2020-001", launchDate: "2020-01-07" }), "v1.0");
  assert.equal(inferClass({ launch: "2022-010", launchDate: "2022-02-03" }), "v1.5");
  assert.equal(inferClass({ launch: "2023-026", launchDate: "2023-02-27" }), "V2 Mini");
  assert.equal(inferClass({ launch: "" }), "unknown");
});

test("solar estimates follow area × 1361 W/m² × 18–22 %", async () => {
  const { solarKw, capacityLine } = await import("../src/capacity.ts");
  const [lo, hi] = solarKw(104.96);
  assert.ok(Math.abs(lo - 25.71) < 0.05 && Math.abs(hi - 31.43) < 0.05);
  assert.match(capacityLine({ launch: "2024-001", launchDate: "2024-01-03", dtc: false }), /est\. 26–31 kW/);
  assert.match(capacityLine({ launch: "2024-001", launchDate: "2024-01-03", dtc: false }), /inferred/);
});
