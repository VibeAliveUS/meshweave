#!/usr/bin/env node
/*
 * County property-record lookups for the umbrella land check: a stub that only enforces the rules in
 * scripts/umbrella-counties.json (allowlisted counties, one request per 10 s, 12 per run, monthly).
 * It does not scrape. Each portal is a search form; do the lookup by hand, then feed the parcel page or
 * PDF to scripts/umbrella-intake.mjs so the acreage lands in the review queue with its source.
 *
 *   node scripts/county-lookup.mjs            (prints the plan: counties, portals, pace)
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
export const COUNTIES = JSON.parse(readFileSync(join(here, "umbrella-counties.json"), "utf8"));

/** The county config for a URL, or null when the host is not on the allowlist. */
export function countyFor(url, config = COUNTIES) {
  let host;
  try {
    host = new URL(url).hostname.toLowerCase().replace(/^www\./, "");
  } catch {
    return null;
  }
  return config.counties.find((c) => c.hosts.some((h) => host === h || host.endsWith(`.${h}`))) ?? null;
}

/** Polite pace: waits so requests are at least minIntervalMs apart, and stops after maxRequestsPerRun. */
export class PoliteLimiter {
  constructor({ minIntervalMs, maxRequestsPerRun }, clock = { now: () => Date.now(), sleep: (ms) => new Promise((r) => setTimeout(r, ms)) }) {
    this.min = minIntervalMs;
    this.max = maxRequestsPerRun;
    this.clock = clock;
    this.count = 0;
    this.last = -Infinity;
  }
  async take() {
    if (this.count >= this.max) throw new Error(`county lookups: ${this.max} requests per run is the limit`);
    const wait = this.last + this.min - this.clock.now();
    if (wait > 0) await this.clock.sleep(wait);
    this.count++;
    this.last = this.clock.now();
  }
}

/** Guard for any future lookup: allowlisted county only. Fetching itself is not implemented on purpose. */
export function checkLookup(url, config = COUNTIES) {
  const county = countyFor(url, config);
  if (!county) throw new Error(`${url}: not one of the approved county portals (${config.counties.map((c) => c.county + ", " + c.state).join("; ")})`);
  return county;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const { rateLimit, cadence } = COUNTIES;
  console.log(`County lookups: ${cadence}, at most ${rateLimit.maxRequestsPerRun} requests per run, ${rateLimit.minIntervalMs / 1000} s apart. No scraping; look parcels up by hand.`);
  for (const c of COUNTIES.counties) console.log(`  ${c.county}, ${c.state} — ${c.why}\n    ${c.office}: ${c.portal}`);
}
