import { decodeDishResponse, mergeFixes, type DishFix } from "./proto";
import { publicUrl } from "./public-url";

export type DishSample = DishFix & {
  reachable: boolean;
  error?: string;
};

function b64ToBytes(b64: string): Uint8Array {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

export async function pollDish(timeoutMs = 3500): Promise<DishSample> {
  const ac = new AbortController();
  const t = setTimeout(() => ac.abort(), timeoutMs);
  try {
    const res = await fetch(publicUrl("api/dish"), { signal: ac.signal, cache: "no-store" });
    const json = (await res.json()) as {
      ok?: boolean;
      error?: string;
      status?: string;
      diagnostics?: string;
      location?: string;
    };
    if (!json.ok && !json.status && !json.diagnostics && !json.location) {
      return { reachable: false, error: json.error || `dish ${res.status}` };
    }
    const parts: DishFix[] = [];
    for (const key of ["diagnostics", "status", "location"] as const) {
      const b64 = json[key];
      if (!b64) continue;
      try {
        parts.push(decodeDishResponse(b64ToBytes(b64)));
      } catch {
        /* ignore a single bad frame */
      }
    }
    const fix = mergeFixes(parts);
    const reachable = json.ok !== false && (fix.az != null || fix.el != null || fix.lat != null);
    return { ...fix, reachable, error: reachable ? undefined : json.error };
  } catch (err) {
    const msg = err instanceof Error ? err.message : "dish unreachable";
    return { reachable: false, error: msg };
  } finally {
    clearTimeout(t);
  }
}
