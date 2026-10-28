import { classifyOmm, markNewest } from "./classify";
import { publicUrl } from "./public-url";
import type { Catalog, CatalogSource, Gateway, Omm } from "./types";

async function fetchJson(url: string, ms: number): Promise<unknown> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms);
  try {
    const res = await fetch(url, { signal: ctrl.signal });
    if (!res.ok) throw new Error(`${url} → ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

function asOmmList(raw: unknown): Omm[] {
  if (!Array.isArray(raw)) throw new Error("catalog is not an array");
  return raw.filter((row) => row && typeof row === "object" && "MEAN_MOTION" in row) as Omm[];
}

let launchDates: Promise<Record<string, string>> | null = null;

/** Launch designator → date, from CelesTrak SATCAT (bundled; refreshed by npm run fetch-data). */
function loadLaunchDates(): Promise<Record<string, string>> {
  launchDates ??= fetchJson(publicUrl("data/launch-dates.json"), 8000)
    .then((raw) => (raw && typeof raw === "object" ? (raw as Record<string, string>) : {}))
    .catch(() => ({}));
  return launchDates;
}

async function toCatalog(omm: Omm[], source: CatalogSource): Promise<Catalog> {
  const sats = omm.map(classifyOmm);
  const newest = markNewest(sats, 3, await loadLaunchDates());
  return { omm, sats, source, fetchedAt: Date.now(), newest };
}

export async function loadCachedCatalog(): Promise<Catalog> {
  const omm = asOmmList(await fetchJson(publicUrl("data/starlink-omm.json"), 20000));
  if (omm.length < 100) throw new Error(`cached catalog only ${omm.length} records`);
  return await toCatalog(omm, "cache");
}

export async function loadLiveCatalog(): Promise<Catalog> {
  const attempts: { url: string; source: CatalogSource }[] = [
    { url: publicUrl("api/supgp"), source: "supgp" },
    { url: publicUrl("api/gp"), source: "gp" },
  ];
  let lastError: unknown = null;
  for (const attempt of attempts) {
    try {
      const omm = asOmmList(await fetchJson(attempt.url, 20000));
      if (omm.length < 100) throw new Error(`only ${omm.length} records`);
      return await toCatalog(omm, attempt.source);
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError instanceof Error ? lastError : new Error("live catalog failed");
}

export async function loadCatalog(): Promise<Catalog> {
  try {
    return await loadCachedCatalog();
  } catch {
    return loadLiveCatalog();
  }
}

export async function loadGateways(): Promise<Gateway[]> {
  const raw = await fetchJson(publicUrl("data/gateways.json"), 10000);
  if (!Array.isArray(raw)) return [];
  return raw.filter((g) => g && typeof g.lat === "number" && typeof g.lon === "number") as Gateway[];
}

export function sourceLabel(source: CatalogSource): string {
  if (source === "supgp") return "CelesTrak Supplemental GP (SpaceX ephemeris fit)";
  if (source === "gp") return "CelesTrak GP / TLE";
  return "Cached snapshot shipped with the app";
}
