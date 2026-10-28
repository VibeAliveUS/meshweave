import { test } from "node:test";
import assert from "node:assert/strict";
import { buildConcordance, KIND, LOOSE_CAP } from "./fcc-concordance.mjs";

const fmt = { eastern: (iso) => iso.slice(0, 10), docket: (p) => p.name, title: (f) => f.t ?? f.id_submission };
let n = 0;
const row = (day, dockets, extra = {}) => ({ id_submission: `f${++n}`, date_received: `2026-01-${String(day).padStart(2, "0")}T12:00:00Z`, proceedings: dockets.map((name) => ({ name, description: extra.desc ?? "" })), ...extra });

test("same docket is a chain to the nearest earlier filing, not a clique", () => {
  n = 0;
  const rows = [row(1, ["A"]), row(2, ["A"]), row(3, ["A"]), row(4, ["A"])];
  const c = buildConcordance(rows, new Map(), fmt);
  assert.deepEqual(c.loops, [[0, 1, KIND.docket], [1, 2, KIND.docket], [2, 3, KIND.docket]]);
  assert.equal(c.counts.unpruned.sameDocket, 6);
  assert.deepEqual(c.links[0][0], [1, 2, 3]);
});

test("group back-links join each docket thread to the group's previous filing only once", () => {
  n = 0;
  const rows = [row(1, ["A"]), row(2, ["A"]), row(3, ["B"]), row(4, ["B"]), row(5, ["C"])];
  const b = new Map(rows.slice(0, 4).map((r) => [r.id_submission, "d2c"]));
  const c = buildConcordance(rows, b, fmt);
  const group = c.loops.filter((l) => l[2] === KIND.group);
  assert.deepEqual(group, [[1, 2, KIND.group]]);
  assert.equal(c.counts.unpruned.sameGroup, 4);
  assert.deepEqual(c.links[4][1], [], "unknown has no group links");
});

test("loose links are capped per filing and never duplicate a strong link", () => {
  n = 0;
  const rows = [row(1, ["X"], { t: "42 GHz Iridium" }), row(2, ["Y"], { t: "42 GHz Iridium" }), row(3, ["Z", "X", "Y"], { t: "42 GHz Iridium" })];
  const c = buildConcordance(rows, new Map(), fmt);
  for (let i = 0; i < 3; i++) assert.ok(c.loops.filter((l) => l[1] === i && l[2] === KIND.loose).length <= LOOSE_CAP);
  assert.ok(c.counts.pruned.looseCandidates >= c.counts.pruned.loose);
  assert.equal(c.links[2][2].length, 2);
  assert.match(c.reasons[c.links[2][2][0][1]], /shares|42 GHz|Iridium/);
});

test("connection lists are symmetric and nodes are oldest first", () => {
  n = 0;
  const rows = [row(5, ["A"]), row(1, ["A", "B"]), row(3, ["B"], { t: "SCS" }), row(3, ["C"], { t: "SCS" })];
  const c = buildConcordance(rows, new Map([["f3", "d2c"], ["f4", "d2c"]]), fmt);
  assert.deepEqual(c.nodes.map((x) => x.date), ["2026-01-01", "2026-01-03", "2026-01-03", "2026-01-05"]);
  c.links.forEach((l, i) => l.forEach((list, kind) => list.forEach((it) => { const j = Array.isArray(it) ? it[0] : it; assert.ok(c.links[j][kind].some((x) => (Array.isArray(x) ? x[0] : x) === i)); })));
});
