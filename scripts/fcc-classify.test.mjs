import assert from "node:assert/strict";
import { test } from "node:test";
import { classifyFiling, clusterFilings } from "./fcc-classify.mjs";

const f = (dockets, filename = "", type = "LETTER", file_number = "") => ({
  id_submission: Math.random().toString(36).slice(2),
  date_received: "2026-10-01T12:00:00.000Z",
  proceedings: dockets.map(([name, description]) => ({ name, description })),
  documents: [{ filename }],
  submissiontype: { description: type },
  file_number,
});

test("satellite-to-phone by docket description", () => {
  assert.equal(classifyFiling(f([["23-65", "Single Network Future: Supplemental Coverage from Space"]])).bucket, "d2c");
});
test("launch by docket 13-115 even when the description does not say launch", () => {
  assert.equal(classifyFiling(f([["13-115", "Federal Earth Stations Communicating with Non-Federal FSS"]], "SpaceX Ex Parte.pdf")).bucket, "launch");
});
test("international by WRC", () => {
  assert.equal(classifyFiling(f([["24-30", "World Radiocommunication Conference Advisory Committee for WRC-27"]])).bucket, "intl");
});
test("transfer by consent to assign and by file-number prefix", () => {
  assert.equal(classifyFiling(f([["22-153", "Applications Filed for Transfer of Control of Connect Topco Limited to Viasat, Inc."]])).bucket, "transfer");
  assert.equal(classifyFiling(f([], "", "APPLICATION", "SES-T/C-20260914-02558")).bucket, "transfer");
});
test("no match is Unknown (none)", () => {
  const c = classifyFiling(f([["18-313", "Mitigation Of Orbital Debris In The New Space Age"]]));
  assert.deepEqual([c.bucket, c.reason], ["unknown", "none"]);
});
test("two buckets is Unknown (conflict), never a guess", () => {
  const c = classifyFiling(f([["25-302", "Applications of SpaceX and EchoStar for Consent to Assign Spectrum"], ["25-340", "NGSO MSS Authorization"]]));
  assert.deepEqual([c.bucket, c.reason, c.matched.sort()], ["unknown", "conflict", ["d2c", "transfer"]]);
});
test("bare 'launch and operate' is not launch spectrum", () => {
  assert.equal(classifyFiling(f([["25-340", "For Authority to Launch and Operate the SpaceX NGSO System"]])).bucket, "unknown");
});
test("counts add up", () => {
  const rows = [f([["23-65", "Supplemental Coverage from Space"]]), f([["18-313", "Orbital Debris"]])];
  const c = clusterFilings(rows);
  assert.equal(c.buckets.reduce((a, b) => a + b.count, 0), 2);
  assert.equal(c.perFiling.length, 2);
});
