import assert from "node:assert/strict";
import { test } from "node:test";
import { FACTORY_SGR_SCALE, factoryState } from "../src/factory-reset.ts";

const ORDER = ["newest", "polar", "leo53", "leo43", "vleo", "feeder", "galaxy"] as const;
type Id = (typeof ORDER)[number];
const look = (id: Id) => ({ lum: 1, hue: id.length * 10, opacity: 1 });

test("global reset covers every layer with a fresh factory look", () => {
  const s = factoryState(ORDER, look);
  assert.deepEqual(Object.keys(s.looks), [...ORDER]);
  for (const id of ORDER) assert.deepEqual(s.looks[id], look(id));
  assert.notEqual(s.looks.polar, s.looks.leo53, "each layer gets its own object");
});

test("global reset turns every layer back on, mesh shells included", () => {
  const s = factoryState(ORDER, look);
  for (const id of ORDER) assert.equal(s.visible[id], true);
  for (const id of ["polar", "leo53", "leo43", "vleo"] as const) assert.equal(s.visible[id], true);
});

test("global reset puts the Sgr A* scale back to 1", () => {
  assert.equal(FACTORY_SGR_SCALE, 1);
  assert.equal(factoryState(ORDER, look).sgrScale, 1);
});

test("returned looks are fresh copies, not shared with a live map", () => {
  const live = factoryState(ORDER, look).looks;
  live.polar.lum = 2;
  assert.equal(factoryState(ORDER, look).looks.polar.lum, 1);
});
