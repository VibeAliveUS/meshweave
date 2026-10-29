/*
 * S (Starlink) page term tint: words and terms are tinted by what they are about, in soft pastels
 * that read well on the dark sheet. Terms only (a number counts only together with its unit or °);
 * bare numbers, links, headings, controls and [data-notint] blocks stay as they are. Other pages are not touched.
 *
 *   power      peach      W, kW, W/m², EIRP, PFD, solar power
 *   data       periwinkle Gbps, Tbps, PB, MHz/GHz bands, capacity, throughput, downlink, spectrum
 *   orbit      lavender   km, km/s, altitude, orbit, planes, LEO
 *   device     pistachio  V2 Mini, V3, v1.5, Gen2, satellites, phones, dish, gateways, lasers
 *   place      rose       shells, inclinations (53°), regions, U.S., countries and places
 *   month      butter     January … December, Jan … Dec
 *   year       aqua       2015 … 2026 (not inside ranges, dockets or frequencies)
 */

export const TINT_COLORS = {
  power: "#F4C7A1",
  data: "#AFCBFA",
  orbit: "#D3BEF5",
  device: "#D4E8A6",
  place: "#F5B8D0",
  month: "#F1E2A0",
  year: "#9FE0DA",
} as const;
export type TintCat = keyof typeof TINT_COLORS;

const NUM = String.raw`~?\d[\d,.]*(?:\s?[–-]\s?\d[\d,.]*)?`;
const W = (words: string) => String.raw`\b(?:${words})\b`;
const MONTHS = "January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sept|Sep|Oct|Nov|Dec";
const PLACES =
  "United States|USA|Earth|Ukraine|Canada|Mexico|Alaska|Hawaii|Puerto Rico|Guam|Australia|New Zealand|Japan|Europe|Africa|Asia|Antarctica|Arctic|Pacific|Atlantic|equator|polar|regions?|countries|country";

/** Ordered: earlier entries win where two could match at the same place. */
const RULES: [TintCat, string][] = [
  ["power", String.raw`${NUM}\s?(?:kW|MW|dBW|W\/m²|W)(?![A-Za-z])`],
  ["data", String.raw`${NUM}\s?(?:Tbps|Gbps|Mbps|kbps|PB|TB|GHz|MHz)(?![A-Za-z])`],
  ["orbit", String.raw`${NUM}\s?(?:km\/s|m\/s|km|mph)(?![A-Za-z])`],
  ["place", String.raw`${NUM}°`],
  ["device", W("V2 Mini|V2 mini|V2|V3|[vV]1\\.5|[vV]1\\.0|Gen ?2|Gen ?1|Direct to Cell|DTC|satellites?|spacecraft|phones?|handsets?|dish(?:es)?|terminals?|gateways?|lasers?|laser links?|payloads?")],
  ["power", W("EIRP|PFD|dBW|solar (?:power|output|arrays?)|power|watts?")],
  ["data", W("capacity|throughput|downlink|uplink|bandwidth|spectrum|mmWave|mid-band|broadband")],
  ["orbit", W("altitudes?|orbits?|orbital|planes?|LEO|apogee|perigee|deorbit(?:ed|ing)?|terminator")],
  ["place", W(`shells?|inclinations?|${PLACES}`)],
  ["place", String.raw`\bU\.S\.(?![A-Za-z])`],
  ["month", W(MONTHS)],
  ["year", String.raw`(?<![\d.,/–-])(?:19[6-9]\d|20[0-3]\d)(?![\d,.%°/–-]|\s?(?:MHz|GHz|km|kW|W)\b)`],
];
const RE = new RegExp(RULES.map(([, p]) => `(${p})`).join("|"), "g");

export type Seg = { text: string; cat?: TintCat };

/** Split text into plain and tinted runs. */
export function tintSegments(text: string): Seg[] {
  const out: Seg[] = [];
  let last = 0;
  for (const m of text.matchAll(RE)) {
    const g = m.slice(1).findIndex((v) => v !== undefined);
    if (g < 0 || !m[0]) continue;
    if (m.index! > last) out.push({ text: text.slice(last, m.index) });
    out.push({ text: m[0], cat: RULES[g][0] });
    last = m.index! + m[0].length;
  }
  if (last < text.length) out.push({ text: text.slice(last) });
  return out;
}

const SKIP = "a, h2, h3, .brand, summary, [data-notint], button.conc-back, .fcc-conc-tl, script, style, svg, canvas, input, textarea, select, .tn";

function tintNode(t: Text): void {
  const s = t.nodeValue ?? "";
  if (!/[A-Za-z0-9]/.test(s)) return;
  const p = t.parentElement;
  if (!p || p.closest(SKIP)) return;
  const segs = tintSegments(s);
  if (!segs.some((x) => x.cat)) return;
  const frag = document.createDocumentFragment();
  for (const x of segs) {
    if (!x.cat) { frag.append(x.text); continue; }
    const span = document.createElement("span");
    span.className = `tn tn-${x.cat}`;
    span.textContent = x.text;
    frag.append(span);
  }
  t.replaceWith(frag);
}

function tintTree(el: Node): void {
  if (el.nodeType === Node.TEXT_NODE) { tintNode(el as Text); return; }
  if (!(el instanceof Element) || el.closest(SKIP)) return;
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const texts: Text[] = [];
  for (let n = walker.nextNode(); n; n = walker.nextNode()) texts.push(n as Text);
  texts.forEach(tintNode);
}

/** Tint the S page body now, and whatever is rendered into it later (FCC lists, concordance details). */
export function tintStarlinkPage(body: HTMLElement): void {
  const root = document.documentElement.style;
  for (const [k, v] of Object.entries(TINT_COLORS)) root.setProperty(`--tn-${k}`, v);
  tintTree(body);
  const pending = new Set<Node>();
  let raf = 0;
  new MutationObserver((recs) => {
    for (const r of recs) r.addedNodes.forEach((n) => pending.add(n));
    if (raf || !pending.size) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      const list = [...pending];
      pending.clear();
      for (const n of list) if (n.isConnected) tintTree(n);
    });
  }).observe(body, { childList: true, subtree: true });
}
