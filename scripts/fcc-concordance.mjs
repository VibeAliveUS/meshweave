/*
 * "Concordance" links between SpaceX ECFS filings, for the info page's loop diagram.
 * Pure functions, no network. Input: raw ECFS rows plus each filing's strict bucket from
 * fcc-classify.mjs. Output (public/data/fcc-concordance.json):
 *   nodes  every filing, oldest first: id, date (Eastern), title, dockets, bucket
 *   loops  the pruned set that is drawn: [a, b, kind] with kind 0 = same docket, 1 = same group, 2 = loose
 *          - same docket: each filing to the nearest earlier filing with the same primary docket (a chain, not a clique)
 *          - same group: the first filing of each primary docket thread to the group's previous filing
 *          - loose: nearest earlier filing sharing a secondary docket, a band/topic keyword or the filing day,
 *            at most LOOSE_CAP per filing, never where a strong link exists
 *   links  per filing, every connection (unpruned) for the tap readout: [sameDocket[], sameGroup[], loose[[j, r]]]
 *          where r indexes reasons[] ("shares GN 22-352 · 42 GHz", ...)
 */

export const LOOSE_CAP = 2;
export const KIND = { docket: 0, group: 1, loose: 2 };

/** Band and topic keywords for loose links, matched on the filing's own title and its dockets' FCC descriptions. */
export const KEYWORDS = [
  [/(?<![\d.])42(?:-42\.5)? ?GHz/i, "42 GHz"],
  [/12\.7|(?<![\d.])12 ?GHz|12\.2/i, "12 GHz"],
  [/\bC-?band\b|3\.7[- ]4\.2|mid-?band/i, "mid-band"],
  [/(?<![\d.])2 ?GHz|AWS-4|\bMSS\b/i, "2 GHz / MSS"],
  [/\bSCS\b|Supplemental Coverage|direct[- ]to[- ](cell|device)|\bD2D\b/i, "SCS / D2D"],
  [/Iridium/i, "Iridium"],
  [/Spectrum Abundance/i, "Spectrum Abundance"],
  [/E-?Rate/i, "E-Rate"],
  [/RDOF|Rural Digital/i, "RDOF"],
  [/debris/i, "orbital debris"],
  [/Kuiper|Amazon/i, "Kuiper"],
  [/EchoStar|\bDish\b/i, "EchoStar"],
  [/\bWRC\b|World Radio/i, "WRC"],
  [/\b(Ku|Ka|V|E|W)-?band\b/i, "Ku/Ka/V/E band"],
  [/above 24 GHz|Upper Microwave|UMFUS/i, "mmWave"],
  [/\blaunch\b|telemetry/i, "launch"],
];

/**
 * @param {object[]} rows   raw ECFS filings (id_submission, date_received, proceedings, documents, submissiontype)
 * @param {Map<string,string>} bucketOf  id -> strict bucket id ("unknown" for none)
 * @param {{eastern:(iso:string)=>string, docket:(p:object)=>string, title:(f:object)=>string}} fmt
 */
export function buildConcordance(rows, bucketOf, { eastern, docket, title }) {
  const nodes = rows
    .filter((f) => f.date_received && !f.date_received.startsWith("3"))
    .map((f) => {
      const dockets = [...new Set((f.proceedings ?? []).map(docket))];
      const own = title(f);
      const text = own + " " + (f.proceedings ?? []).map((p) => p.description ?? "").join(" ");
      return {
        id: f.id_submission,
        iso: f.date_received,
        date: eastern(f.date_received),
        title: own,
        dockets,
        bucket: bucketOf.get(f.id_submission) ?? "unknown",
        kw: KEYWORDS.filter(([re]) => re.test(text)).map(([, k]) => k),
      };
    })
    .sort((a, b) => a.iso.localeCompare(b.iso) || a.id.localeCompare(b.id));
  const N = nodes.length;
  const primary = (n) => n.dockets[0] ?? "";
  const grouped = (n) => n.bucket !== "unknown";

  // Unpruned connections, for the readout.
  const links = nodes.map(() => [[], [], []]);
  let strongDocket = 0, strongGroup = 0, loose = 0;
  for (let a = 0; a < N; a++) {
    for (let b = a + 1; b < N; b++) {
      const A = nodes[a], B = nodes[b];
      if (primary(A) && primary(A) === primary(B)) { links[a][0].push(b); links[b][0].push(a); strongDocket++; continue; }
      if (grouped(A) && A.bucket === B.bucket) { links[a][1].push(b); links[b][1].push(a); strongGroup++; continue; }
      const why = [];
      const d = A.dockets.find((x) => B.dockets.includes(x));
      if (d) why.push(`shares ${d}`);
      const k = A.kw.filter((x) => B.kw.includes(x));
      if (k.length) why.push(k.slice(0, 2).join(", "));
      if (A.date === B.date) why.push("same day");
      if (why.length) { const r = why.join(" · "); links[a][2].push([b, r]); links[b][2].push([a, r]); loose++; }
    }
  }
  // Loose lists: strongest (most reasons) first, then newest.
  for (const l of links) l[2].sort((x, y) => y[1].split(" · ").length - x[1].split(" · ").length || y[0] - x[0]);

  // Pruned loops.
  const loops = new Map();
  const pair = (a, b) => (a < b ? `${a}-${b}` : `${b}-${a}`);
  const strong = (a, b) => (primary(nodes[a]) && primary(nodes[a]) === primary(nodes[b])) || (grouped(nodes[a]) && nodes[a].bucket === nodes[b].bucket);
  const add = (a, b, kind) => {
    const k = pair(a, b), e = loops.get(k);
    if (!e || kind < e[2]) loops.set(k, [Math.min(a, b), Math.max(a, b), kind]);
  };
  const last = new Map();
  const threadSeen = new Set();
  nodes.forEach((n, i) => {
    if (primary(n)) { const k = "P:" + primary(n); if (last.has(k)) add(last.get(k), i, KIND.docket); last.set(k, i); }
    if (grouped(n)) {
      const g = "G:" + n.bucket, t = n.bucket + "|" + primary(n);
      if (!threadSeen.has(t)) { threadSeen.add(t); if (last.has(g)) add(last.get(g), i, KIND.group); }
      last.set(g, i);
    }
  });
  let looseCandidates = 0;
  nodes.forEach((n, i) => {
    const keys = [...n.dockets.map((d) => "S:" + d), ...n.kw.map((k) => "K:" + k), "D:" + n.date];
    let used = 0;
    for (const k of keys) {
      const p = last.get(k);
      if (p !== undefined && !strong(p, i) && !loops.has(pair(p, i))) {
        looseCandidates++;
        if (used < LOOSE_CAP) { add(p, i, KIND.loose); used++; }
      }
      last.set(k, i);
    }
  });
  const reasons = [], reasonIx = new Map();
  const packed = links.map(([d, g, l]) => [d, g, l.map(([j, r]) => { if (!reasonIx.has(r)) { reasonIx.set(r, reasons.length); reasons.push(r); } return [j, reasonIx.get(r)]; })]);
  const loopList = [...loops.values()].sort((x, y) => x[0] - y[0] || x[1] - y[1]);
  const count = (kind) => loopList.filter((l) => l[2] === kind).length;
  return {
    nodes: nodes.map(({ id, date, title: t, dockets, bucket }) => ({ id, date, title: t, dockets, bucket })),
    loops: loopList,
    links: packed,
    reasons,
    counts: {
      nodes: N,
      unpruned: { sameDocket: strongDocket, sameGroup: strongGroup, loose, total: strongDocket + strongGroup + loose },
      pruned: { sameDocket: count(KIND.docket), sameGroup: count(KIND.group), loose: count(KIND.loose), looseCandidates, total: loopList.length },
    },
  };
}
