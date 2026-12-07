import { test } from "node:test";
import assert from "node:assert/strict";
import { classesFor, family, FOLD_CLEAR } from "../src/routing.ts";
import {
  BACK_MIN,
  CONC_LABEL_PX_OTHER,
  concordanceLabelPx,
  concordanceLandscape,
  isLandscapeDuoSplit,
  uiLandscapeLayout,
  type Rect,
} from "../src/duo-landscape.ts";

const W = 951;
const H = 669;
const crV = { x: 455.5, y: 0, w: 40, h: 669 };
const crH = { x: 0, y: 455.5, w: 669, h: 40 };

const families = ["web", "phone", "duoClosed", "duoOpenV", "duoOpenH", "duoBook", "duoTabletop", "padPortrait", "padSplit"] as const;

function overlaps(a: Rect, b: Rect): boolean {
  return a.x < b.x + b.w - 0.01 && a.x + a.w > b.x + 0.01 && a.y < b.y + b.h - 0.01 && a.y + a.h > b.y + 0.01;
}

/** True when the box enters the open 26pt band around the crease (touching the line is allowed). */
function entersCrease(box: Rect, crease0: number, crease1: number): boolean {
  const z0 = crease0 - FOLD_CLEAR;
  const z1 = crease1 + FOLD_CLEAR;
  return box.x + box.w > z0 + 0.01 && box.x < z1 - 0.01;
}

test("only Duo landscape families take the Ui / concordance split", () => {
  for (const fam of families) {
    assert.equal(isLandscapeDuoSplit(fam), fam === "duoOpenV" || fam === "duoBook", fam);
    assert.equal(classesFor(fam, "duo")["fold-v"], fam === "duoOpenV" || fam === "duoBook", fam);
  }
  assert.equal(family({ w: W, h: H, device: "duo", posture: "open", fold: crV, regular: true }), "duoOpenV");
  assert.equal(family({ w: W, h: H, device: "duo", posture: "book", fold: crV, regular: true }), "duoBook");
  assert.equal(family({ w: 669, h: 951, device: "duo", posture: "open", fold: crH, regular: true }), "duoOpenH");
  assert.equal(family({ w: 669, h: 951, device: "duo", posture: "tabletop", fold: crH, regular: true }), "duoTabletop");
  assert.equal(isLandscapeDuoSplit("phone"), false);
  assert.equal(isLandscapeDuoSplit("padSplit"), false);
  assert.equal(concordanceLabelPx(false), CONC_LABEL_PX_OTHER);
  assert.equal(concordanceLabelPx(true), 11);
});

test("Duo landscape Ui: text on the left screen, picks on the right screen, scrims fit those boxes", () => {
  for (const posture of ["open", "book"] as const) {
    const fam = family({ w: W, h: H, device: "duo", posture, fold: crV, regular: true });
    assert.equal(fam, posture === "book" ? "duoBook" : "duoOpenV");
    const lay = uiLandscapeLayout(W, H, crV);
    assert.ok(lay.text.w > 0 && lay.text.h > 0, posture);
    assert.ok(lay.text.x >= 0, posture);
    assert.ok(!entersCrease(lay.text, lay.crease0, lay.crease1), `text ${posture}`);
    assert.ok(lay.text.x + lay.text.w <= crV.x - FOLD_CLEAR + 1e-6, posture);
    assert.ok(!entersCrease(lay.buttons, lay.crease0, lay.crease1), `buttons ${posture}`);
    assert.ok(lay.buttons.x >= crV.x + crV.w + FOLD_CLEAR - 1e-6, posture);
    assert.ok(!overlaps(lay.text, lay.buttons), posture);
    assert.ok(!overlaps(lay.buttons, lay.equipLeft), posture);
    assert.ok(!overlaps(lay.buttons, lay.equipRight), posture);
    assert.ok(lay.equipRight.x - (lay.buttons.x + lay.buttons.w) >= 8 - 1e-6, posture);
    assert.ok(lay.btn >= 44, posture);
    assert.ok(lay.cols >= 1, posture);
    assert.deepEqual(lay.textScrim, lay.text, posture);
    assert.deepEqual(lay.buttonScrim, lay.buttons, posture);
    // 16 picks do not fit one 44pt column in this height, so the group is two columns at an 8pt gap.
    assert.equal(lay.cols, 2, posture);
    assert.ok(Math.abs(lay.buttons.w - (2 * lay.btn + 8)) < 1e-6, posture);
  }
});

test("a shifted vertical crease still keeps the text left of it and the picks off the Equipment column", () => {
  const fold = { x: 400, w: 36 };
  const lay = uiLandscapeLayout(980, 700, fold);
  assert.ok(lay.text.x + lay.text.w <= fold.x - FOLD_CLEAR + 1e-6);
  assert.ok(lay.buttons.x >= fold.x + fold.w + FOLD_CLEAR - 1e-6);
  assert.ok(!overlaps(lay.buttons, lay.equipRight));
  assert.ok(!overlaps(lay.text, lay.buttons));
  assert.deepEqual(lay.textScrim, lay.text);
  assert.deepEqual(lay.buttonScrim, lay.buttons);
});

test("a tall window keeps one pick column, still on the right screen and clear of the Equipment column", () => {
  const lay = uiLandscapeLayout(W, 1400, crV);
  assert.equal(lay.cols, 1);
  assert.ok(lay.btn >= 44);
  assert.ok(lay.buttons.x >= crV.x + crV.w + FOLD_CLEAR - 1e-6);
  assert.ok(!overlaps(lay.buttons, lay.equipRight));
  assert.deepEqual(lay.buttonScrim, lay.buttons);
});

test("Duo landscape concordance image spans both screens and the controls sit in a bottom bar", () => {
  for (const fold of [crV, { x: 430, w: 48 }]) {
    const lay = concordanceLandscape(W, H, fold);
    assert.equal(lay.view.x, 0);
    assert.equal(lay.view.w, W);
    assert.equal(lay.image.x, 0);
    assert.equal(lay.image.w, W);
    assert.ok(lay.image.x < lay.crease0 && lay.image.x + lay.image.w > lay.crease1, "image crosses the crease");
    assert.ok(lay.image.y + lay.image.h <= lay.bar.y + 1e-6);
    assert.equal(lay.bar.x, 0);
    assert.equal(lay.bar.w, W);
    assert.ok(lay.bar.y + lay.bar.h <= lay.view.y + lay.view.h + 1e-6);
    assert.equal(lay.bar.h, BACK_MIN);
    assert.ok(lay.text.x + lay.text.w <= fold.x - FOLD_CLEAR + 1e-6);
    assert.ok(!entersCrease(lay.text, lay.crease0, lay.crease1));
    assert.equal(lay.back.w, BACK_MIN);
    assert.equal(lay.back.h, BACK_MIN);
    assert.ok(lay.back.x >= lay.bar.x - 1e-6);
    assert.ok(lay.back.y >= lay.bar.y - 1e-6);
    assert.ok(lay.back.x + lay.back.w < fold.x - FOLD_CLEAR);
    assert.equal(lay.labelPx, 11);
  }
});
