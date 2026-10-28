/// <reference lib="webworker" />

/* Builds the laser-mesh topology off the main thread so relinking never stalls a frame. */
import { flattenPairs, meshPairs } from "./links";
import type { SatMeta, SkyKind } from "./types";

let gen = -1;
let sats: SatMeta[] = [];
let cls: Uint8Array<ArrayBufferLike> = new Uint8Array(0);

self.onmessage = (ev: MessageEvent) => {
  const msg = ev.data as
    | { type: "sats"; gen: number; kinds: SkyKind[]; cls: Uint8Array }
    | { type: "build"; gen: number; ecef: Float32Array; on: Record<SkyKind, boolean>; now: number };
  if (msg.type === "sats") {
    gen = msg.gen;
    sats = msg.kinds.map((kind) => ({ kind }) as SatMeta);
    cls = msg.cls;
    return;
  }
  if (msg.gen !== gen) {
    (self as unknown as Worker).postMessage({ gen: msg.gen, idx: new Int32Array(0), hop: 0, ms: 0 });
    return;
  }
  const t0 = performance.now();
  const { pairs, hop } = meshPairs(msg.ecef, sats, msg.on, { now: msg.now, cls });
  const idx = flattenPairs(pairs);
  const ms = performance.now() - t0;
  (self as unknown as Worker).postMessage({ gen, idx, hop, ms }, [idx.buffer]);
};
