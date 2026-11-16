/*
 * Deterministic technology buckets for SpaceX ECFS filings. Pure functions, no network, so the
 * weekly fetch (scripts/fetch-fcc.mjs) and the tests share exactly one copy of the rules.
 *
 * Text a rule may look at, and nothing else: each proceeding's docket name and FCC description,
 * each attached document's file name, the submission type, and the file_number field.
 *
 * A filing gets a bucket only when rules from exactly one bucket match.
 *   - No bucket matched            → "unknown" (reason "none").
 *   - Two or more buckets matched  → "unknown" (reason "conflict"); we never pick a winner,
 *     so a filing such as an EchoStar 2 GHz MSS transfer (satellite-to-phone AND transfer)
 *     is shown as a conflict rather than guessed into one of them.
 *   - "12 GHz & mid-band spectrum" is one bucket fed by two rule families (12 GHz rules and
 *     mid-band rules); matching both is not a conflict. Matching it and any other bucket still is.
 *   - Primary-subject gate, for "12 GHz & mid-band", "NGSO spectrum sharing",
 *     "Upper microwave (UMFUS / 70-80-90 GHz)" and "Regulatory fees": a bucket's rules count only
 *     when the filing's own primary docket (the first proceeding ECFS lists) is one of that
 *     bucket's PRIMARY_DOCKETS, or the filing's own document file names name the subject
 *     (the bucket's OWN_TITLE). A hit that comes only from a co-filed docket's description
 *     (e.g. 22-352 "12.7-13.25 GHz" riding on GN 25-180) is dropped, and the filing is then
 *     classified as if that bucket had not matched.
 *   - Launch co-docket trim: if Launch matched only because ET 13-115 or RM-12025 is a co-docket
 *     (not the primary docket, and the filing's own document names and primary-docket text do not
 *     themselves use launch keywords), and another bucket also matches, Launch is dropped. This
 *     does not resolve other conflicts, and a Launch-only filing stays Launch even when 13-115 is
 *     only a co-docket.
 */

export const GHZMID_PRIMARY_DOCKETS = ["20-443", "17-183", "RM-11768", "25-59", "18-122"];
export const GHZMID_OWN_TITLE = /(?<![\d.])12 ?GHz|12\.2[- ]12\.7|12\.7[- ]13\.25|\bC[- ]band|mid[- ]band|3\.7[- ]4\.2/i;

export const SHARING_PRIMARY_DOCKETS = ["21-456", "25-157", "16-408", "RM-11990", "RM-11855"];
export const SHARING_OWN_TITLE = /spectrum sharing/i;

export const UMFUS_PRIMARY_DOCKETS = ["25-305", "20-133", "14-177", "24-243"];
export const UMFUS_OWN_TITLE = /\bUMFUS\b|upper microwave|70[\/\- ]80[\/\- ]90/i;

export const FEES_PRIMARY_DOCKETS = ["24-85", "19-105", "21-190", "20-105"];
export const FEES_OWN_TITLE = /regulatory fees/i;

export const LAUNCH_DOCKETS = ["13-115", "RM-12025"];
export const LAUNCH_OWN_TITLE = /space launch|launch[ _-](spectrum|vehicle|activit|operation|service|pn\b)/i;

/** True when the given primary-docket list or own-title regex makes this the filing's own subject. */
export function isPrimarySubject(f, dockets, ownTitle) {
  const primary = f.proceedings?.[0]?.name;
  if (primary && dockets.includes(primary)) return true;
  return (f.documents ?? []).some((d) => ownTitle.test(`${d.filename ?? ""} ${d.description ?? ""}`));
}

/** True when 12 GHz / mid-band is the filing's own primary subject (see the gate above). */
export function ghzMidIsPrimary(f) {
  return isPrimarySubject(f, GHZMID_PRIMARY_DOCKETS, GHZMID_OWN_TITLE);
}

export function sharingIsPrimary(f) {
  return isPrimarySubject(f, SHARING_PRIMARY_DOCKETS, SHARING_OWN_TITLE);
}

export function umfusIsPrimary(f) {
  return isPrimarySubject(f, UMFUS_PRIMARY_DOCKETS, UMFUS_OWN_TITLE);
}

export function feesIsPrimary(f) {
  return isPrimarySubject(f, FEES_PRIMARY_DOCKETS, FEES_OWN_TITLE);
}

/** Text the launch co-docket trim may treat as the filing's own (primary docket + documents + type + file number). */
function launchOwnText(f) {
  const p = f.proceedings?.[0];
  const parts = [p?.name ?? "", p?.description ?? ""];
  for (const d of f.documents ?? []) parts.push(d.filename ?? "", d.description ?? "");
  parts.push(f.submissiontype?.description ?? "", f.file_number ?? "");
  return parts.join(" \u2022 ");
}

/** True when Launch is in the match set only because 13-115 or RM-12025 is a co-docket. */
export function launchMatchedOnlyViaCoDocket(f) {
  const primary = f.proceedings?.[0]?.name;
  if (primary && LAUNCH_DOCKETS.includes(primary)) return false;
  if (LAUNCH_OWN_TITLE.test(launchOwnText(f))) return false;
  const dockets = new Set((f.proceedings ?? []).map((p) => p.name));
  return LAUNCH_DOCKETS.some((d) => dockets.has(d));
}

export const BUCKETS = [
  { id: "d2c", label: "Satellite-to-phone (Direct to Cell / SCS)",
    desc: "Filings about satellites talking straight to ordinary phones. This covers the FCC's Supplemental Coverage from Space (SCS) rules, SpaceX and T-Mobile's Direct to Cell request, Mobile Satellite Service (MSS) bands such as 2 GHz, and phone bands like AWS-3, AWS-4 and PCS. It includes SpaceX's application for its 15,000-satellite direct-to-device constellation (GN 25-340)." },
  { id: "launch", label: "Launch spectrum",
    desc: "Filings about the radio spectrum rockets use for telemetry, tracking and video during launch and reentry. Most are in ET 13-115, where the FCC sets rules for commercial space launch spectrum, plus RM-12025 on reliable launch spectrum access. SpaceX files here as the operator of Falcon and Starship." },
  { id: "intl", label: "International coordination",
    desc: "Filings about how U.S. satellite policy lines up with other countries. This covers U.S. preparation for the ITU World Radiocommunication Conferences (the WRC-19, WRC-23 and WRC-27 advisory committees) and satellite market-access reciprocity with foreign regulators (GN 26-48)." },
  { id: "transfer", label: "Third-party transfers",
    desc: "Filings about licenses changing hands, which needs FCC approval of a transfer of control or an assignment. This includes SpaceX's purchase of EchoStar spectrum licenses (GN 25-302) and SpaceX's filings on other companies' deals, such as Viasat buying Inmarsat (IB 22-153) and Iridium with Rocket Lab (GN 26-257)." },
  { id: "ghzmid", label: "12 GHz & mid-band spectrum",
    desc: "Filings about the radio bands between about 3.7 and 24 GHz, including the 12.2-12.7 GHz band that Starlink uses to send internet down to user dishes. In WT 20-443 the FCC weighed letting terrestrial mobile service, sought by DISH and RS Access, share the 12 GHz band, and SpaceX argued it would interfere with Starlink. The group also covers the FCC's mid-band exploration inquiry (GN 17-183), where many 12 GHz filings were also lodged, the C-band and Upper C-band (3.7-4.2 GHz) proceedings, and the 12.7-13.25 GHz band." },
  { id: "debris", label: "Orbital debris",
    desc: "Filings about keeping orbit safe: how operators limit debris, avoid collisions and dispose of satellites at the end of their life. Almost all are in IB 18-313, the FCC's 2018 rulemaking on orbital debris mitigation, plus the older IB 02-54." },
  { id: "highcost", label: "High-Cost & Connect America Fund",
    desc: "Filings about the FCC's high-cost Universal Service programs, which pay to bring broadband to rural areas where it is expensive to build. Most are in WC 10-90, the Connect America Fund docket, and SpaceX's 2026 filings are also in WC 26-96, the rulemaking on reforming the High-Cost Program for an all-IP future. The group includes the Connect America Fund Phase II auction (WC 17-182), and Rural Digital Opportunity Fund (WC 19-126) and Alaska Connect Fund filings only when SpaceX also lodged them in WC 10-90." },
  { id: "sharing", label: "NGSO spectrum sharing",
    desc: "Filings about how non-geostationary satellite systems share radio spectrum with each other and with geostationary systems. Most are in IB 21-456, the FCC's revision of NGSO fixed-satellite sharing rules, and SB 25-157, on modernizing spectrum sharing for satellite broadband, plus the older IB 16-408 update to the Part 25 NGSO rules, RM-11990 (NGSO-GSO sharing) and RM-11855 (certainty in NGSO sharing obligations). Filings whose primary docket is IB 22-271 (Space Innovation) are not placed here automatically." },
  { id: "umfus", label: "Upper microwave (UMFUS / 70-80-90 GHz)",
    desc: "Filings about upper microwave and millimeter-wave bands used or sought for satellite and terrestrial service, including the Upper Microwave Flexible Use Service (UMFUS). This covers SB 25-305, on more intensive use of upper microwave spectrum, WT 20-133 on the 70/80/90 GHz bands, GN 14-177 on spectrum bands above 24 GHz, and WT 24-243 on the lower 37 GHz band." },
  { id: "fees", label: "Regulatory fees",
    desc: "Filings about the FCC's annual assessment and collection of regulatory fees, including the space- and earth-station fee proceeding OMD 24-85 and the agency-wide fee dockets OMD 19-105, OMD 20-105 and OMD 21-190." },
  { id: "unknown", label: "Unknown" },
];

/** Each rule: bucket, a human description, and either docket names or a case-insensitive regex. */
export const RULES = [
  { bucket: "d2c", why: "keyword: supplemental coverage from space / SCS / direct-to-cell / direct-to-device / D2D",
    re: /supplemental coverage from space|\bSCS\b|direct[- ]to[- ](cell|device)|\bD2D\b/i },
  { bucket: "d2c", why: "keyword: mobile satellite service / MSS / Big LEO",
    re: /mobile[- ]satellite[- ]service|\bMSS\b|big leo/i },
  { bucket: "d2c", why: "keyword: phone bands AWS-3 / AWS-4 / PCS G or H block / 1675-1680 MHz",
    re: /\bAWS-[34]\b|\bPCS[- ]?[GH]\b|1675[- ]1680/i },
  { bucket: "d2c", why: "keyword: satellite-to-phone / satellite-to-mobile / satellite-to-cell",
    re: /satellite[- ]to[- ](phone|mobile|cell)/i },

  { bucket: "launch", why: "keyword: space launch / launch spectrum / launch vehicle / launch PN",
    re: /space launch|launch[ _-](spectrum|vehicle|activit|operation|service|pn\b)/i },
  { bucket: "launch", why: "docket: ET 13-115 and RM-12025 are the FCC's commercial space launch spectrum dockets",
    dockets: ["13-115", "RM-12025"] },

  { bucket: "intl", why: "keyword: World Radiocommunication Conference / WRC / ITU / international coordination",
    re: /world radiocommunication|\bWRC(-\d+)?\b|\bITU\b|international coordination/i },
  { bucket: "intl", why: "keyword: market access / reciprocity / Office of International Affairs",
    re: /market access|reciprocity|office of international affairs/i },

  { bucket: "transfer", why: "keyword: transfer of control / consent to assign or transfer / assignment",
    re: /transfer of control|consent to (the )?(assign|transfer)|\bassignment of\b|license purchase agreement|consummation/i },
  { bucket: "transfer", why: "file number prefix: ITC-T/C, ITC-ASG, SES-T/C, SES-ASG, SAT-T/C, SAT-ASG",
    re: /\b(ITC|SES|SAT)-(T\/C|ASG)-/i },

  { bucket: "ghzmid", why: "keyword: 12.2-12.7 GHz / 12 GHz / MVDDS",
    re: /12\.2[- ]12\.7|\b12 ?GHz\b|\bMVDDS\b/i },
  { bucket: "ghzmid", why: "docket: WT 20-443 (12.2-12.7 GHz flexible use) and RM-11768 (MVDDS two-way in 12.2-12.7 GHz)",
    dockets: ["20-443", "RM-11768"] },

  { bucket: "ghzmid", why: "keyword: mid-band / 3.7 GHz / 3.98-4.2 GHz / C-band / 12.7-13.25 GHz",
    re: /mid[- ]band|\b3\.7 ?GHz|\b3\.98\b|\b4\.2 ?GHz|\bC-band\b|12\.7[- ]13\.25/i },
  { bucket: "ghzmid", why: "docket: GN 17-183 (mid-band spectrum exploration NOI)",
    dockets: ["17-183"] },

  { bucket: "debris", why: "keyword: orbital debris / space safety / collision / conjunction / space sustainability",
    re: /orbital debris|space safety|collision|conjunction|space sustainability/i },
  { bucket: "debris", why: "docket: IB 18-313 and IB 02-54 (orbital debris mitigation)",
    dockets: ["18-313", "02-54"] },

  /* RDOF (WC 19-126, AU 20-34) is not a keyword here: an RDOF filing joins this group only when it is
     also lodged in WC 10-90 or WC 26-96, so RDOF-only filings stay Unknown. */
  { bucket: "highcost", why: "keyword: high-cost / Connect America / CAF",
    re: /high[- ]cost|connect america|\bCAF(?: ?II)?\b/i },
  { bucket: "highcost", why: "docket: WC 10-90 (Connect America Fund) and WC 26-96 (Reforming the High-Cost Program)",
    dockets: ["10-90", "26-96"] },

  /* IB 22-271 (Space Innovation) is not mapped here: many of those filings already belong to other groups. */
  { bucket: "sharing", why: "keyword: spectrum sharing",
    re: /spectrum sharing/i },
  { bucket: "sharing", why: "docket: IB 21-456, SB 25-157, IB 16-408, RM-11990 and RM-11855 (NGSO / satellite spectrum sharing)",
    dockets: ["21-456", "25-157", "16-408", "RM-11990", "RM-11855"] },

  { bucket: "umfus", why: "keyword: UMFUS / upper microwave / 70/80/90 GHz",
    re: /\bUMFUS\b|upper microwave|70[\/\- ]80[\/\- ]90/i },
  { bucket: "umfus", why: "docket: SB 25-305 (upper microwave), WT 20-133 (70/80/90 GHz), GN 14-177 (bands above 24 GHz) and WT 24-243 (lower 37 GHz)",
    dockets: ["25-305", "20-133", "14-177", "24-243"] },

  { bucket: "fees", why: "keyword: regulatory fees",
    re: /regulatory fees/i },
  { bucket: "fees", why: "docket: OMD 24-85, OMD 19-105, OMD 21-190 and OMD 20-105 (regulatory fees)",
    dockets: ["24-85", "19-105", "21-190", "20-105"] },
];

function textOf(f) {
  const parts = [];
  for (const p of f.proceedings ?? []) parts.push(p.name ?? "", p.description ?? "");
  for (const d of f.documents ?? []) parts.push(d.filename ?? "", d.description ?? "");
  parts.push(f.submissiontype?.description ?? "", f.file_number ?? "");
  return parts.join(" \u2022 ");
}

/** Returns { bucket, reason, matched: [bucket ids], rules: [rule indexes] } for one raw ECFS filing. */
export function classifyFiling(f) {
  const text = textOf(f);
  const dockets = new Set((f.proceedings ?? []).map((p) => p.name));
  const hit = [];
  RULES.forEach((r, k) => {
    if (r.re ? r.re.test(text) : r.dockets.some((d) => dockets.has(d))) hit.push(k);
  });
  let matched = [...new Set(hit.map((k) => RULES[k].bucket))];
  const drop = (id) => {
    if (!matched.includes(id)) return;
    matched = matched.filter((b) => b !== id);
    hit.splice(0, hit.length, ...hit.filter((k) => RULES[k].bucket !== id));
  };
  if (matched.includes("ghzmid") && !ghzMidIsPrimary(f)) drop("ghzmid");
  if (matched.includes("sharing") && !sharingIsPrimary(f)) drop("sharing");
  if (matched.includes("umfus") && !umfusIsPrimary(f)) drop("umfus");
  if (matched.includes("fees") && !feesIsPrimary(f)) drop("fees");
  /* Launch co-docket trim: drop Launch only when it came in as a co-docket and another bucket remains. */
  if (matched.includes("launch") && matched.length > 1 && launchMatchedOnlyViaCoDocket(f)) drop("launch");
  if (matched.length === 1) return { bucket: matched[0], reason: "rule", matched, rules: hit };
  return { bucket: "unknown", reason: matched.length ? "conflict" : "none", matched, rules: hit };
}

/* "New front" months. A month is flagged when the group files at least FRONT_MIN filings in it AND
   more than FRONT_RATIO times its mean over the FRONT_WINDOW calendar months immediately before it
   (months with no filings count as 0; months before the first SpaceX filing count as 0). */
export const FRONT_MIN = 3;
export const FRONT_RATIO = 3;
export const FRONT_WINDOW = 12;
export const FRONT_RULE = `New front: a month with at least ${FRONT_MIN} filings in the group and more than ${FRONT_RATIO}x the group's mean over the ${FRONT_WINDOW} months before it (months without filings count as 0).`;

/** Every calendar month "YYYY-MM" from first to last inclusive. */
export function monthRange(first, last) {
  const out = [];
  let [y, m] = first.split("-").map(Number);
  const [ly, lm] = last.split("-").map(Number);
  while (y < ly || (y === ly && m <= lm)) {
    out.push(`${y}-${String(m).padStart(2, "0")}`);
    if (++m > 12) { m = 1; y++; }
  }
  return out;
}

/** Flags for one monthly series (counts aligned with months). Returns [{ month, count, mean }]. */
export function newFronts(counts, months, { min = FRONT_MIN, ratio = FRONT_RATIO, window = FRONT_WINDOW } = {}) {
  const out = [];
  counts.forEach((n, i) => {
    let sum = 0;
    for (let j = Math.max(0, i - window); j < i; j++) sum += counts[j];
    const mean = sum / window;
    if (n >= min && n > ratio * mean) out.push({ month: months[i], count: n, mean: Math.round(mean * 100) / 100 });
  });
  return out;
}

/** Per-bucket filings per month over the whole span of the data, plus new-front flags. */
export function monthlyByBucket(perFiling, bucketIds) {
  if (!perFiling.length) return { first: null, last: null, series: {} };
  const ms = perFiling.map((f) => f.date.slice(0, 7)).sort();
  const months = monthRange(ms[0], ms[ms.length - 1]);
  const idx = Object.fromEntries(months.map((m, i) => [m, i]));
  const series = {};
  for (const id of bucketIds) series[id] = new Array(months.length).fill(0);
  for (const f of perFiling) series[f.bucket][idx[f.date.slice(0, 7)]]++;
  const fronts = Object.fromEntries(bucketIds.map((id) => [id, newFronts(series[id], months)]));
  return { first: months[0], last: months[months.length - 1], months, series, fronts };
}

/** Bucket counts, Unknown split, conflict pairs and newest items per bucket for the info page. */
export function clusterFilings(filings, { eastern, docket, title, newestPerBucket = 3 } = {}) {
  const out = Object.fromEntries(BUCKETS.map((b) => [b.id, { id: b.id, label: b.label, desc: b.desc ?? "", count: 0, dockets: {}, newest: [] }]));
  const unknown = { none: 0, conflict: 0, pairs: {} };
  const perFiling = [];
  for (const f of filings) {
    const c = classifyFiling(f);
    const b = out[c.bucket];
    b.count++;
    if (c.bucket === "unknown") {
      unknown[c.reason]++;
      if (c.reason === "conflict") {
        const key = c.matched.sort().join("+");
        unknown.pairs[key] = (unknown.pairs[key] ?? 0) + 1;
      }
    }
    /* Count by bare docket number; the bureau prefix ECFS attaches varies between filings (ET/EB 13-115). */
    for (const p of f.proceedings ?? []) {
      const e = (b.dockets[p.name] ??= { label: docket ? docket(p) : p.name, n: 0 });
      e.n++;
    }
    const date = eastern ? eastern(f.date_received) : f.date_received.slice(0, 10);
    if (b.newest.length < newestPerBucket) {
      b.newest.push({ date, summary: title ? title(f) : f.id_submission, url: `https://www.fcc.gov/ecfs/document/${f.id_submission}/1` });
    }
    perFiling.push({ id: f.id_submission, date, bucket: c.bucket, ...(c.bucket === "unknown" ? { reason: c.reason } : {}) });
  }
  const monthly = monthlyByBucket(perFiling, BUCKETS.map((b) => b.id));
  const buckets = BUCKETS.map((x) => {
    const b = out[x.id];
    const top = Object.entries(b.dockets)
      .sort((a, z) => z[1].n - a[1].n || a[0].localeCompare(z[0]))
      .slice(0, 3)
      .map(([, e]) => ({ docket: e.label, count: e.n }));
    return { id: b.id, label: b.label, ...(b.desc ? { description: b.desc } : {}), count: b.count, topDockets: top, newest: b.newest,
      monthly: monthly.series[b.id] ?? [], fronts: monthly.fronts?.[b.id] ?? [] };
  });
  return {
    buckets,
    monthRange: { first: monthly.first, last: monthly.last },
    frontRule: FRONT_RULE,
    unknown,
    rules: RULES.map((r) => ({ bucket: r.bucket, why: r.why })),
    unknownRule:
      "Unknown = no rule matched, or rules from two or more different buckets matched (conflict). Conflicts are never resolved by priority. 12 GHz & mid-band, NGSO spectrum sharing, Upper microwave (UMFUS / 70-80-90 GHz) and Regulatory fees count only when each is the filing's primary subject: its first docket is one of that group's mapped dockets, or its own document name names the subject (12 GHz, 12.2-12.7, 12.7-13.25, C-band, mid-band or 3.7-4.2; spectrum sharing; UMFUS, upper microwave or 70/80/90; regulatory fees). Launch is dropped from a conflict when it matched only because ET 13-115 or RM-12025 is a co-docket.",
    perFiling,
  };
}
