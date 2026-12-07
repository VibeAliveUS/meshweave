import { test } from "node:test";
import assert from "node:assert/strict";
import { packStack, columnTops, fitsOneColumn, STACK_MIN_BTN, STACK_GAP } from "../src/stack-wrap.ts";

const BTN = 45.35; // 12 mm
const pitch = BTN + STACK_GAP;

test("one column stays one column when 17 x 44pt + 8pt gaps fit (iPad portrait, Duo fully open sideways halves)", () => {
  assert.equal(packStack(17, 0, 1100, BTN, null), null);
  assert.ok(fitsOneColumn(17, 17 * 44 + 16 * 8));
  assert.ok(!fitsOneColumn(17, 17 * 44 + 16 * 8 - 1));
});

test("short windows wrap into the fewest columns, buttons >= 44pt, gaps >= 8pt (Mo, Q1)", () => {
  for (const H of [300, 400, 560, 700, 860]) {
    const p = packStack(17, 0, H, BTN, null)!;
    assert.ok(p, `H=${H}`);
    const per = Math.floor((H + STACK_GAP) / pitch);
    assert.equal(p.cols, Math.ceil(17 / per), `H=${H}`);
    assert.equal(p.slots.length, 17);
    for (let c = 0; c < p.cols; c++) {
      const ys = p.slots.filter((s) => s.col === c).map((s) => s.y);
      for (let i = 1; i < ys.length; i++) assert.ok(ys[i] - ys[i - 1] >= BTN + STACK_GAP - 0.01);
      assert.ok(ys.every((y) => y + BTN <= H + 0.01));
    }
  }
});

test("two columns split 8 | 9: the edge column holds the extra button, reading order inner -> edge", () => {
  const p = packStack(17, 0, 600, BTN, null)!;
  assert.equal(p.cols, 2);
  assert.equal(p.slots.filter((s) => s.col === 1).length, 8);
  assert.equal(p.slots.filter((s) => s.col === 0).length, 9);
  assert.equal(p.slots[0].col, 1);
  assert.equal(p.slots[16].col, 0);
});

test("a horizontal crease is skipped: nothing within the band, column continues below (Duo upright open / tabletop)", () => {
  const band = { y0: 455.5 - 26, y1: 495.5 + 26 };
  const p = packStack(17, 62, 920, BTN, band)!;
  assert.ok(p);
  for (const s of p.slots) assert.ok(s.y + BTN <= band.y0 + 0.01 || s.y >= band.y1 - 0.01, `slot at ${s.y}`);
  assert.ok(p.slots.some((s) => s.y >= band.y1), "continues below the crease");
});

test("two 8-chip groups on a horizontal crease: one column each, nothing within 26pt of the crease", () => {
  const band = { y0: 455.5 - 26, y1: 495.5 + 26 };
  for (const edge of ["left", "right"]) {
    const p = packStack(8, 62, 920, BTN, band)!;
    assert.equal(p.cols, 1, edge);
    assert.equal(p.slots.length, 8, edge);
    assert.ok(p.slots.every((s) => s.col === 0), edge);
    assert.ok(p.btn >= STACK_MIN_BTN, edge);
    for (const s of p.slots) assert.ok(s.y + p.btn <= band.y0 + 0.01 || s.y >= band.y1 - 0.01, `${edge} slot at ${s.y}`);
    const above = p.slots.filter((s) => s.y + p.btn <= band.y0 + 0.01);
    const below = p.slots.filter((s) => s.y >= band.y1 - 0.01);
    assert.equal(above.length, 7, edge);
    assert.equal(below.length, 1, edge);
    for (let i = 1; i < above.length; i++) assert.ok(above[i].y - above[i - 1].y >= p.btn + STACK_GAP - 0.01, edge);
  }
});

test("a band outside the column changes nothing", () => {
  assert.equal(packStack(17, 0, 1100, BTN, { y0: 1200, y1: 1300 }), null);
  assert.deepEqual(columnTops(0, 100, 44, 8, null), [0, 52]);
  assert.deepEqual(columnTops(0, 95, 44, 8, null), [0]);
});

test("the 44pt floor wins over a smaller drawn button", () => {
  const p = packStack(17, 0, 500, 30, null)!;
  const ys = p.slots.filter((s) => s.col === 0).map((s) => s.y);
  assert.ok(ys[1] - ys[0] >= STACK_MIN_BTN + STACK_GAP - 0.01);
});

test("force: a column that fits but whose groups squeeze some gaps comes back as one even column", () => {
  const p = packStack(16, 0, 1000, BTN, null, STACK_GAP, true)!;
  assert.equal(p.cols, 1);
  const ys = p.slots.map((s) => s.y);
  for (let i = 1; i < ys.length; i++) assert.ok(ys[i] - ys[i - 1] - p.btn >= STACK_GAP - 0.01);
  assert.ok(ys[15] + p.btn <= 1000 + 0.01);
});
