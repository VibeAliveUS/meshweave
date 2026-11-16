import assert from "node:assert/strict";
import { test } from "node:test";
import { classifyFiling, clusterFilings, monthRange, newFronts, monthlyByBucket } from "./fcc-classify.mjs";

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
  const c = classifyFiling(f([["19-126", "Rural Digital Opportunity Fund"]]));
  assert.deepEqual([c.bucket, c.reason], ["unknown", "none"]);
});
test("12 GHz & mid-band from the 12 GHz rules (docket 20-443, MVDDS keyword)", () => {
  assert.equal(classifyFiling(f([["20-443", "Expanding Flexible Use of the 12.2-12.7 GHz Band"]])).bucket, "ghzmid");
  assert.equal(classifyFiling(f([["RM-11768", "Petition to permit MVDDS two-way mobile"]])).bucket, "ghzmid");
  /* MVDDS named only in a docket that is not one of the primary 12 GHz / mid-band dockets: gated out. */
  assert.equal(classifyFiling(f([["RM-99999", "Petition to permit MVDDS two-way mobile"]])).bucket, "unknown");
});
test("12 GHz & mid-band from the mid-band rules (docket 17-183, C-band keyword)", () => {
  assert.equal(classifyFiling(f([["17-183", "DOCKET ESTABLISHED FOR MID-BAND SPECTRUM EXPLORATION NOI"]])).bucket, "ghzmid");
  assert.equal(classifyFiling(f([["25-59", "Upper C-band (3.98 GHz to 4.2 GHz)"]])).bucket, "ghzmid");
});
test("orbital debris by docket 18-313 and by keyword", () => {
  assert.equal(classifyFiling(f([["18-313", "Mitigation Of Orbital Debris In The New Space Age"]])).bucket, "debris");
  assert.equal(classifyFiling(f([["99-999", "Space safety and collision avoidance"]])).bucket, "debris");
});
test("12 GHz filed in both WT 20-443 and GN 17-183 is one group, not a conflict", () => {
  const c = classifyFiling(f([["20-443", "Expanding Flexible Use of the 12.2-12.7 GHz Band"], ["17-183", "MID-BAND SPECTRUM EXPLORATION NOI"]]));
  assert.deepEqual([c.bucket, c.reason], ["ghzmid", "rule"]);
});
test("12 GHz & mid-band plus another group is still a conflict", () => {
  const c = classifyFiling(f([["25-59", "Upper C-band (3.98 GHz to 4.2 GHz)"], ["25-340", "NGSO MSS Authorization"]]));
  assert.deepEqual([c.bucket, c.reason, c.matched.sort()], ["unknown", "conflict", ["d2c", "ghzmid"]]);
});
test("two buckets is Unknown (conflict), never a guess", () => {
  const c = classifyFiling(f([["25-302", "Applications of SpaceX and EchoStar for Consent to Assign Spectrum"], ["25-340", "NGSO MSS Authorization"]]));
  assert.deepEqual([c.bucket, c.reason, c.matched.sort()], ["unknown", "conflict", ["d2c", "transfer"]]);
});
test("bare 'launch and operate' is not launch spectrum", () => {
  assert.equal(classifyFiling(f([["25-340", "For Authority to Launch and Operate the SpaceX NGSO System"]])).bucket, "unknown");
});
const CAF = ["10-90", "In the Matter of Connect America Fund A National Broadband Plan for Our Future"];
const HC26 = ["26-96", "Reforming the High-Cost Program for an All-IP Future"];
test("High-Cost & Connect America Fund by docket WC 10-90 / WC 26-96 and by keyword", () => {
  /* The Oct 29, 2026 SpaceX High-Cost Ex Parte (ECFS 26110083886), filed in WC 26-96 and WC 10-90. */
  const c = classifyFiling(f([HC26, CAF], "2026-10-29 SpaceX High-Cost Ex Parte.pdf"));
  assert.deepEqual([c.bucket, c.reason], ["highcost", "rule"]);
  assert.equal(classifyFiling(f([["26-96", ""]], "SpaceX Ex Parte.pdf")).bucket, "highcost");
  assert.equal(classifyFiling(f([["17-182", "Connect America Fund Phase II Auction"]])).bucket, "highcost");
  assert.equal(classifyFiling(f([["99-999", ""]], "SpaceX CAF II Comments FINAL.pdf")).bucket, "highcost");
});
test("High-Cost & Connect America Fund: RDOF joins only when filed in WC 10-90", () => {
  const RDOF = ["19-126", "Rural Digital Opportunity Fund"];
  assert.equal(classifyFiling(f([RDOF, CAF], "SpaceX RDOF Ex Parte.pdf")).bucket, "highcost");
  assert.equal(classifyFiling(f([RDOF, ["20-34", "The Rural Digital Opportunity Fund Auction"]], "SpaceX RDOF Ex Parte.pdf")).bucket, "unknown");
});
test("High-Cost & Connect America Fund plus another group is a conflict", () => {
  const c = classifyFiling(f([CAF, ["23-65", "Supplemental Coverage from Space"]]));
  assert.deepEqual([c.bucket, c.reason, c.matched.sort()], ["unknown", "conflict", ["d2c", "highcost"]]);
});
test("counts add up", () => {
  const rows = [f([["23-65", "Supplemental Coverage from Space"]]), f([["18-313", "Orbital Debris"]])];
  const c = clusterFilings(rows);
  assert.equal(c.buckets.reduce((a, b) => a + b.count, 0), 2);
  assert.equal(c.perFiling.length, 2);
});

const ABUND = ["25-180", "Satellite Spectrum Abundance"];
const D22352 = ["22-352", "Expanding Use of the 12.7-13.25 GHz Band for Mobile Broadband or Other Expanded Use"];
test("12 GHz & mid-band: a hit only from a co-filed docket's description does not count", () => {
  const c = classifyFiling(f([ABUND, D22352], "SpaceX - Spectrum Abundance Ex Parte 20260923.pdf"));
  assert.deepEqual([c.bucket, c.reason], ["unknown", "none"]);
});
test("12 GHz & mid-band: 22-352-only filing whose own title names 12.7-13.25 GHz stays", () => {
  assert.equal(classifyFiling(f([D22352], "SpaceX Comments re 12.7-13.25 GHz NPRM (08.09.2023).pdf")).bucket, "ghzmid");
});
test("12 GHz & mid-band: 22-352-only filing with a title that names no band drops out", () => {
  assert.equal(classifyFiling(f([D22352], "SpaceX Ex Parte (Commissioner Carr).pdf")).bucket, "unknown");
});
test("12 GHz & mid-band: 20-443 as a secondary docket under RDOF does not count", () => {
  assert.equal(classifyFiling(f([["20-34", "Rural Digital Opportunity Fund Auction"], ["20-443", "Expanding Flexible Use of the 12.2-12.7 GHz Band"]], "SpaceX Ex Parte Letter.pdf")).bucket, "unknown");
});
test("12 GHz & mid-band: dropping a secondary-only hit can resolve a conflict", () => {
  const c = classifyFiling(f([["25-173", "EchoStar's Use of 2 GHz MSS Spectrum"], ["25-59", "Upper C-band (3.98 GHz to 4.2 GHz)"]], "SpaceX Ex Parte re MSS SCS.pdf"));
  assert.equal(c.bucket, "d2c");
});
test("12 GHz & mid-band: primary docket 20-443 counts even with a plain title", () => {
  assert.equal(classifyFiling(f([["20-443", "Expanding Flexible Use of the 12.2-12.7 GHz Band"], ["17-183", "MID-BAND"]], "SpaceX Response to DISH (4-11-22).pdf")).bucket, "ghzmid");
});

/* New-front rule: >= 3 filings and > 3x the mean of the 12 months before (missing months = 0). */
test("monthRange spans year boundaries inclusively", () => {
  assert.deepEqual(monthRange("2019-11", "2020-02"), ["2019-11", "2019-12", "2020-01", "2020-02"]);
});
test("new front: first burst after a quiet year is flagged", () => {
  const months = monthRange("2020-01", "2021-01");
  const counts = [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3];
  assert.deepEqual(newFronts(counts, months), [{ month: "2021-01", count: 3, mean: 0.08 }]);
});
test("new front: needs at least 3 filings even when the trailing mean is 0", () => {
  assert.deepEqual(newFronts([0, 0, 2], ["a", "b", "c"]), []);
});
test("new front: exactly 3x the trailing mean is not enough", () => {
  const counts = [...new Array(12).fill(1), 3];
  assert.deepEqual(newFronts(counts, counts.map((_, i) => String(i))), []);
  counts[12] = 4;
  assert.equal(newFronts(counts, counts.map((_, i) => String(i)))[0].count, 4);
});
test("new front: a sustained level stops being new", () => {
  /* Month k of a steady 4/month run has trailing mean 4k/12; 4 > 3 * 4k/12 holds only for k < 4. */
  const counts = [4, 4, 4, 4, 4, 4];
  assert.deepEqual(newFronts(counts, ["a", "b", "c", "d", "e", "f"]).map((x) => x.month), ["a", "b", "c", "d"]);
});
test("monthly series per bucket cover every month and sum to the bucket counts", () => {
  const per = [
    { date: "2020-01-05", bucket: "d2c" }, { date: "2020-03-09", bucket: "launch" },
    { date: "2020-03-10", bucket: "d2c" }, { date: "2020-03-11", bucket: "d2c" },
  ];
  const m = monthlyByBucket(per, ["d2c", "launch"]);
  assert.deepEqual(m.months, ["2020-01", "2020-02", "2020-03"]);
  assert.deepEqual(m.series.d2c, [1, 0, 2]);
  assert.deepEqual(m.series.launch, [0, 0, 1]);
});
test("clusterFilings attaches monthly series and fronts to every bucket", () => {
  const rows = [f([["23-65", "Supplemental Coverage from Space"]]), f([["18-313", "Orbital Debris"]])];
  const c = clusterFilings(rows);
  for (const b of c.buckets) {
    assert.ok(Array.isArray(b.monthly) && Array.isArray(b.fronts));
    assert.equal(b.monthly.reduce((a, n) => a + n, 0), b.count);
  }
  assert.match(c.frontRule, /at least 3 filings/);
});

/* --- NGSO spectrum sharing, Upper microwave, Regulatory fees, launch co-docket trim --- */

test("NGSO spectrum sharing by each mapped docket", () => {
  assert.equal(classifyFiling(f([["21-456", "Revising Spectrum Sharing Rules for Non-Geostationary Orbit, Fixed Satellite Service Systems"]])).bucket, "sharing");
  assert.equal(classifyFiling(f([["25-157", "Modernizing Spectrum Sharing for Satellite Broadband"]])).bucket, "sharing");
  assert.equal(classifyFiling(f([["16-408", "Update to Parts 2 and 25 Concerning Non-geostationary, Fixed-Satellite Service Systems and Related Matters"]], "SpaceX NGSO FNPRM Comments.pdf")).bucket, "sharing");
  assert.equal(classifyFiling(f([["RM-11990", "REVISION OF THE COMMISSION'S RULES TO ESTABLISH MORE EFFICIENT SPECTRUM SHARING BETWEEN NGSO AND GSO SATELLITE SYSTEMS"]])).bucket, "sharing");
  assert.equal(classifyFiling(f([["RM-11855", "Revision of Section 25.261 Of The Commission's Rules To Increase Certainty In Spectrum Sharing Obligations Among Non-Geostationary Orbit Fixed-Satellite"]])).bucket, "sharing");
});
test("NGSO spectrum sharing: IB 22-271 Space Innovation is not mapped", () => {
  assert.equal(classifyFiling(f([["22-271", "Space Innovation"]], "SpaceX Ex Parte.pdf")).bucket, "unknown");
});
test("NGSO spectrum sharing: a hit only from a co-filed docket does not count", () => {
  const c = classifyFiling(f([["25-180", "Satellite Spectrum Abundance"], ["21-456", "Revising Spectrum Sharing Rules for NGSO FSS"]], "SpaceX Ex Parte.pdf"));
  assert.deepEqual([c.bucket, c.reason], ["unknown", "none"]);
});
test("NGSO spectrum sharing: own title naming spectrum sharing keeps a secondary docket hit", () => {
  assert.equal(classifyFiling(f([["25-180", "Satellite Spectrum Abundance"], ["21-456", "Revising Spectrum Sharing Rules for NGSO FSS"]], "SpaceX Spectrum Sharing Ex Parte.pdf")).bucket, "sharing");
});
test("NGSO spectrum sharing plus Orbital debris is a conflict, never a guess", () => {
  /* 11230351722769 / 11170412807335 pattern: primary IB 21-456, also IB 18-313. */
  const c = classifyFiling(f([
    ["21-456", "Revising Spectrum Sharing Rules for Non-Geostationary Orbit, Fixed Satellite Service Systems"],
    ["19-226", "Human Exposure to Radiofrequency Electromagnetic Fields"],
    ["18-313", "Mitigation Of Orbital Debris In The New Space Age"],
  ], "SpaceX Ex Parte (Shotwell and Commissioners 11-23-22).pdf"));
  assert.deepEqual([c.bucket, c.reason, c.matched.sort()], ["unknown", "conflict", ["debris", "sharing"]]);
});
test("NGSO spectrum sharing plus 12 GHz is a conflict when both are primary subjects", () => {
  /* 10708138947520: primary RM-11768, co-docket RM-11855, title names spectrum sharing. */
  const c = classifyFiling(f([
    ["RM-11768", "Petition to permit MVDDS two-way mobile"],
    ["RM-11855", "Revision of Section 25.261 Of The Commission's Rules To Increase Certainty In Spectrum Sharing Obligations Among Non-Geostationary Orbit Fixed-Satellite"],
  ], "SpaceX Spectrum Sharing Ex Parte (7-8-2020).pdf"));
  assert.deepEqual([c.bucket, c.reason, c.matched.sort()], ["unknown", "conflict", ["ghzmid", "sharing"]]);
});

test("Upper microwave by each mapped docket and by keyword", () => {
  assert.equal(classifyFiling(f([["25-305", "Facilitating More Intensive Use of Upper Microwave Spectrum "]])).bucket, "umfus");
  assert.equal(classifyFiling(f([["20-133", "Modernizing and Expanding Access to the 70/80/90 GHz Bands"]])).bucket, "umfus");
  assert.equal(classifyFiling(f([["14-177", "Spectrum Bands above 24 GHz"]])).bucket, "umfus");
  assert.equal(classifyFiling(f([["24-243", "Lower 37 GHz Band"]])).bucket, "umfus");
  assert.equal(classifyFiling(f([["99-999", ""]], "SpaceX UMFUS Ex Parte Letter.pdf")).bucket, "umfus");
  assert.equal(classifyFiling(f([["99-999", ""]], "SpaceX 70-80-90 GHz FNPRM Comments.pdf")).bucket, "umfus");
});
test("Upper microwave: a hit only from a co-filed docket does not count", () => {
  const c = classifyFiling(f([["25-180", "Satellite Spectrum Abundance"], ["25-305", "Facilitating More Intensive Use of Upper Microwave Spectrum "]], "SpaceX Ex Parte.pdf"));
  assert.deepEqual([c.bucket, c.reason], ["unknown", "none"]);
});
test("Upper microwave: the 2026-11-09 SpaceX UMFUS Ex Parte Letter (ECFS 26110084316) is umfus", () => {
  const c = classifyFiling({
    id_submission: "26110084316",
    date_received: "2026-11-09T23:29:10.529Z",
    proceedings: [{ name: "25-305", description: "Facilitating More Intensive Use of Upper Microwave Spectrum ", bureau_code: "SB" }],
    documents: [{ filename: "2026-11-09 SpaceX UMFUS Ex Parte Letter.pdf", description: "" }],
    submissiontype: { description: "NOTICE OF EXPARTE" },
    file_number: "",
  });
  assert.deepEqual([c.bucket, c.reason], ["umfus", "rule"]);
});

test("Regulatory fees by each mapped docket and by keyword", () => {
  assert.equal(classifyFiling(f([["24-85", "Assessment and Collection of Space and Earth Station Regulatory Fees for Fiscal Year 2024"]])).bucket, "fees");
  assert.equal(classifyFiling(f([["19-105", "Assessment and Collection of Regulatory Fees for Fiscal Year 2019"]])).bucket, "fees");
  assert.equal(classifyFiling(f([["21-190", "Assessment and Collection of Regulatory Fees for Fiscal Year 2021"]])).bucket, "fees");
  assert.equal(classifyFiling(f([["20-105", "Assessment and Collection of Regulatory Fees for Fiscal Year 2020"]])).bucket, "fees");
  assert.equal(classifyFiling(f([["99-999", ""]], "SpaceX Regulatory Fees Comments.pdf")).bucket, "fees");
});
test("Regulatory fees: a hit only from a co-filed docket does not count", () => {
  const c = classifyFiling(f([["25-180", "Satellite Spectrum Abundance"], ["24-85", "Assessment and Collection of Space and Earth Station Regulatory Fees for Fiscal Year 2024"]], "SpaceX Ex Parte.pdf"));
  assert.deepEqual([c.bucket, c.reason], ["unknown", "none"]);
});

test("Launch co-docket trim: the 2026-11-13 WAC AFTRCC reply (ECFS 26110084607) is international", () => {
  const c = classifyFiling({
    id_submission: "26110084607",
    date_received: "2026-11-13T08:59:05.515Z",
    proceedings: [
      { name: "24-30", description: "World Radiocommunication Conference Advisory Committee for WRC-27", bureau_code: "OIA" },
      { name: "13-115", description: "Amendment of Part 2 of the Commission's Rules for Federal Earth Stations Communicating with Non-Federal Fixed Satellite Service Space Stations", bureau_code: "OET" },
      { name: "RM-12025", description: "Ensuring Reliable Access to Spectrum for Space Launch Activities to Achieve the Goals of the President's National Space Transportation Policy", bureau_code: "WTB" },
    ],
    documents: [{ filename: "SpaceX WAC AFTRCC Reply Comments 11-13-2026.pdf", description: "" }],
    submissiontype: { description: "REPLY TO COMMENTS" },
    file_number: "",
  });
  assert.deepEqual([c.bucket, c.reason, c.matched], ["intl", "rule", ["intl"]]);
});
test("Launch co-docket trim does not un-classify a Launch-only filing whose primary docket is not 13-115", () => {
  /* 1030237505569 pattern: primary ET 17-215, co-docket EB 13-115, title does not name launch. */
  const c = classifyFiling(f([
    ["17-215", "Technological Advisory Council"],
    ["13-115", "Federal Earth Stations Communicating with Non-Federal FSS"],
  ], "SpaceX Comments in TAC Inquiry.pdf"));
  assert.deepEqual([c.bucket, c.reason], ["launch", "rule"]);
});
test("Launch stays Launch when 13-115 is the primary docket, even if another topic is co-filed", () => {
  const c = classifyFiling(f([
    ["13-115", "Federal Earth Stations Communicating with Non-Federal FSS"],
    ["24-30", "World Radiocommunication Conference Advisory Committee for WRC-27"],
  ], "SpaceX Ex Parte.pdf"));
  assert.deepEqual([c.bucket, c.reason, c.matched.sort()], ["unknown", "conflict", ["intl", "launch"]]);
});
