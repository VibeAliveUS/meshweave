import { test } from "node:test";
import assert from "node:assert/strict";
import { family, classesFor, foldBand, toolbarCells, parseFold, isDuoFrontSize, FOLD_CLEAR } from "../src/routing.ts";

const crV = { x: 455.5, y: 0, w: 40, h: 669 };
const crH = { x: 0, y: 455.5, w: 669, h: 40 };

test("iPhone sizes are always the phone family (no invented hinge, even Pro Max landscape)", () => {
  for (const [w, h, regular] of [[402, 874, false], [874, 402, false], [440, 956, false], [956, 440, true], [375, 812, false]] as const)
    assert.equal(family({ w, h, device: "phone", posture: "single", regular }), "phone");
  // a stale 'open' from an older shell never splits an iPhone
  assert.equal(family({ w: 956, h: 440, device: "phone", posture: "open", regular: true }), "phone");
});

test("iPad full screen and multitasking widths route as iPad (AC-BP-01, AC-SPLIT-01)", () => {
  const cases: [number, number, boolean, string][] = [
    [1032, 1376, true, "padPortrait"], [1376, 1032, true, "padSplit"], [834, 1210, true, "padPortrait"], [1210, 834, true, "padSplit"],
    [744, 1133, true, "padPortrait"], [1133, 744, true, "padSplit"], [928, 1032, true, "padPortrait"], [678, 1032, true, "padPortrait"],
    [438, 1032, false, "phone"], [639, 1376, false, "phone"], [383, 1376, false, "phone"], [375, 960, false, "phone"],
    [1366, 1024, true, "padSplit"], [1180, 820, true, "padSplit"],
  ];
  for (const [w, h, regular, want] of cases) assert.equal(family({ w, h, device: "pad", posture: "single", regular }), want, `${w}x${h}`);
});

test("iPad mini 744 portrait is never Duo (AC-BP-02)", () => {
  const fam = family({ w: 744, h: 1133, device: "pad", posture: "single", regular: true });
  assert.ok(!fam.startsWith("duo"));
});

test("a Stage Manager iPad window the size of the Duo front keeps its controls", () => {
  assert.equal(family({ w: 500, h: 700, device: "pad", posture: "single", regular: false }), "phone");
  assert.equal(classesFor("phone")["duo-front"], false);
});

test("browser (no native shell) is web, never Duo front", () => {
  assert.equal(family({ w: 466, h: 678 }), "web");
  assert.deepEqual(Object.values(classesFor("web")).filter(Boolean), []);
});

test("Duo postures", () => {
  assert.equal(family({ w: 466, h: 678, device: "duo", posture: "single" }), "duoClosed");
  assert.equal(family({ w: 678, h: 466, device: "duo", posture: "single" }), "duoClosed");
  assert.equal(family({ w: 951, h: 669, device: "duo", posture: "open", fold: crV, regular: true }), "duoOpenV");
  assert.equal(family({ w: 669, h: 951, device: "duo", posture: "open", fold: crH, regular: true }), "duoOpenH");
  assert.equal(family({ w: 951, h: 669, device: "duo", posture: "book", fold: crV, regular: true }), "duoBook");
  assert.equal(family({ w: 669, h: 951, device: "duo", posture: "tabletop", fold: crH, regular: true }), "duoTabletop");
  assert.equal(family({ w: 669, h: 951, device: "duo", posture: "single", regular: true }), "phone");
});

test("Duo upright open and tabletop get duo-split-h; landscape families stay duo-split", () => {
  for (const fam of ["duoOpenH", "duoTabletop"] as const) {
    const c = classesFor(fam, "duo");
    assert.equal(c["duo-split-h"], true, fam);
    assert.equal(c["fold-h"], true, fam);
    assert.equal(c["duo-split"], false, fam);
    assert.equal(c["fold-v"], false, fam);
  }
  for (const fam of ["duoOpenV", "duoBook"] as const) {
    const c = classesFor(fam, "duo");
    assert.equal(c["duo-split"], true, fam);
    assert.equal(c["duo-split-h"], false, fam);
    assert.equal(c["fold-v"], true, fam);
    assert.equal(c["fold-h"], false, fam);
  }
  assert.equal(classesFor("padSplit", "pad")["duo-split"], true);
  assert.equal(classesFor("padSplit", "pad")["duo-split-h"], false);
  assert.equal(classesFor("padPortrait", "pad")["duo-split-h"], false);
  assert.equal(classesFor("phone", "phone")["duo-split-h"], false);
  assert.equal(classesFor("duoClosed", "duo")["duo-split-h"], false);
  assert.equal(classesFor("web")["duo-split-h"], false);
});

test("Duo-only classes need the Duo; iPad landscape split is not a hinge", () => {
  assert.equal(classesFor("duoOpenV")["fold-v"], true);
  assert.equal(classesFor("padSplit")["duo-split"], true);
  assert.equal(classesFor("padSplit")["fold-v"], false);
  assert.equal(classesFor("padSplit")["fold-h"], false);
  assert.equal(foldBand("padSplit", { w: 1376, h: 1032 }), null);
  assert.equal(foldBand("phone", { w: 956, h: 440 }), null);
  assert.equal(classesFor("duoBook")["duo-split"], true, "book splits the Equipment stack 8 | 9 like fully open (Mo, Hinge Q5)");
});

test("fold band falls back to the centre crease", () => {
  assert.deepEqual(foldBand("duoOpenV", { w: 951, h: 669 }), { x: 455.5, y: 0, w: 40, h: 669 });
  assert.deepEqual(foldBand("duoTabletop", { w: 669, h: 951 }), { x: 0, y: 455.5, w: 669, h: 40 });
  assert.deepEqual(foldBand("duoOpenV", { w: 951, h: 669, fold: crV }), crV);
});

test("toolbar cells keep every button 26pt off the crease and >= 44 + 8", () => {
  // DF-L: 8pt edges, 84pt trailing status column; 4 left, 3 right
  const c = toolbarCells(951, 8, 8 + 84, crV, 4, 3);
  assert.equal(c.gap, 40 + 2 * FOLD_CLEAR);
  assert.ok(c.l >= 52 && c.r >= 52, JSON.stringify(c));
  assert.ok(8 + 4 * c.l <= crV.x - FOLD_CLEAR + 1e-9);
  // DP-L without the status column
  const b = toolbarCells(951, 8, 8, crV, 4, 3);
  assert.ok(b.l >= 52 && b.r >= 52);
});

test("parseFold", () => {
  assert.deepEqual(parseFold("455.5,0,40,669"), crV);
  assert.equal(parseFold(""), null);
  assert.equal(parseFold("1,2,3"), null);
  assert.equal(parseFold("0,0,0,10"), null);
});

test("Duo front size gate", () => {
  assert.ok(isDuoFrontSize(466, 678));
  assert.ok(!isDuoFrontSize(402, 874));
  assert.ok(!isDuoFrontSize(669, 951));
});

test("every iPad window gets the 20pt edges, also the narrow ones on the iPhone layout; never an iPhone or Duo", () => {
  for (const [w, h, regular] of [[1032, 1376, true], [639, 1376, false], [438, 1032, false], [375, 960, false], [500, 700, false]] as const) {
    const fam = family({ w, h, device: "pad", posture: "single", regular });
    assert.equal(classesFor(fam, "pad")["pad-edge"], true, `${w}x${h}`);
  }
  assert.equal(classesFor("phone", "phone")["pad-edge"], false);
  assert.equal(classesFor("duoOpenV", "duo")["pad-edge"], false);
});
