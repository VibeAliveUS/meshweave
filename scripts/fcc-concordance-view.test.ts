import assert from "node:assert/strict";
import { test } from "node:test";
import { clearViewDelta, densitySizes, loopsByReveal, nextStop, revealCount, sweepIndex, yearStops } from "../src/fcc-concordance-math.ts";

test("density sizes run on a square-root scale between min and max", () => {
  const links: [number[], number[], unknown[]][] = [[[], [], [1]], [[2, 3, 4, 5], [], []], [[1], [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16], []]];
  const { sizes, degree, maxDegree } = densitySizes(links, 5, 15);
  assert.deepEqual(degree, [0, 4, 16]);
  assert.equal(maxDegree, 16);
  assert.equal(sizes[0], 5, "loose links alone do not grow a cell");
  assert.equal(sizes[1], 10);
  assert.equal(sizes[2], 15);
});

test("revealCount counts loops whose later end is among the first k filings", () => {
  const sorted = loopsByReveal([[2, 9, 0], [0, 1, 0], [1, 4, 2], [3, 4, 1]] as [number, number, number][]);
  assert.deepEqual(sorted.map((l) => l[1]), [1, 4, 4, 9]);
  assert.equal(revealCount(sorted, 0), 0);
  assert.equal(revealCount(sorted, 2), 1);
  assert.equal(revealCount(sorted, 5), 3);
  assert.equal(revealCount(sorted, 10), 4);
});

test("reduced-motion steps go year by year and end at n", () => {
  const stops = yearStops(["2012-01-01", "2012-05-01", "2014-02-01", "2014-03-01", "2016-01-01"]);
  assert.deepEqual(stops, [2, 4, 5]);
  assert.equal(nextStop(stops, 0), 2);
  assert.equal(nextStop(stops, 2), 4);
  assert.equal(nextStop(stops, 5), 5);
});

test("sweep reaches every filing at the end of the duration and clamps", () => {
  assert.equal(sweepIndex(0, 547, 0, 12000), 0);
  assert.equal(sweepIndex(0, 547, 6000, 12000), 273);
  assert.equal(sweepIndex(0, 547, 12000, 12000), 547);
  assert.equal(sweepIndex(300, 547, 99999, 12000), 547);
});

test("a cell hidden under the readout is scrolled into the clear band, a clear one is left alone", () => {
  assert.equal(clearViewDelta(200, 213, 90, 500), 0);
  const d = clearViewDelta(480, 493, 90, 400);
  assert.ok(d > 0);
  assert.equal(480 - d + 6.5, (90 + 12 + 400 - 12) / 2);
  assert.ok(clearViewDelta(60, 73, 90, 400) < 0);
  assert.equal(clearViewDelta(100, 113, 90, 400, 12, true), 106.5 - 245, "centre forces recentring even when clear");
});

test("associations split loose links into shared docket/topic and list every same-day filing", async () => {
  const { associations } = await import("../src/fcc-concordance-math.ts");
  const dates = ["2020-01-01", "2020-01-01", "2020-02-01", "2020-03-01", "2020-01-01"];
  const reasons = ["same day", "shares GN 14-177 · mmWave · same day", "12 GHz"];
  const links: [number[], number[], [number, number][]][] = [
    [[1], [3], [[4, 1], [2, 2]]],
    [[0], [], []],
    [[], [], [[0, 2]]],
    [[], [0], []],
    [[], [], [[0, 1]]],
  ];
  const a = associations(dates, links, reasons, 0);
  assert.deepEqual(a.docket, [1]);
  assert.deepEqual(a.group, [3]);
  assert.deepEqual(a.shared, [{ j: 4, note: "shares GN 14-177 · mmWave" }, { j: 2, note: "12 GHz" }]);
  assert.deepEqual(a.sameDay, [1, 4], "same-day includes the same-docket filing too");
  const b = associations(dates, [[[], [], [[1, 0]]], [[], [], [[0, 0]]], [[], [], []], [[], [], []], [[], [], []]], reasons, 1);
  assert.deepEqual(b.shared, [], "a bare same-day loose link is not a shared docket/topic");
  assert.deepEqual(b.sameDay, [0, 4]);
});
