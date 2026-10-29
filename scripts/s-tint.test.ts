import assert from "node:assert/strict";
import { test } from "node:test";
import { tintSegments } from "../src/s-tint.ts";

const cats = (s: string) => tintSegments(s).filter((x) => x.cat).map((x) => `${x.cat}:${x.text}`);

test("units, devices, places, months and years are tinted by category", () => {
  assert.deepEqual(cats("a V2 Mini serves about 96 Gbps of downlink"), ["device:V2 Mini", "data:96 Gbps", "data:downlink"]);
  assert.deepEqual(cats("array area × 1,361 W/m² gives est. 3–4 kW"), ["power:1,361 W/m²", "power:3–4 kW"]);
  assert.deepEqual(cats("340 km at 53°, released January 9, 2026"), ["orbit:340 km", "place:53°", "month:January", "year:2026"]);
  assert.deepEqual(cats("Gen2 shells over the U.S."), ["device:Gen2", "place:shells", "place:U.S."]);
});

test("bare numbers, dockets, ids and frequency ranges are not years", () => {
  assert.deepEqual(cats("1990–1995 MHz down"), ["data:1990–1995 MHz"]);
  assert.deepEqual(cats("DA 26-36 · GN 14-177 · 60001303071 · 18–22 %"), []);
  assert.deepEqual(cats("about 9,000 in 2024"), ["year:2024"]);
});
