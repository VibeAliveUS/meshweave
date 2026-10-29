/** Laser mesh and gold dish path brightness from the shell sliders (pure; no app imports, so it is testable). */

/** Mesh line alpha at factory luminosity 1 and opacity 1 (the old mesh slider's factory value). */
export const MESH_BASE = 0.24;
/** Gold dish path opacity at factory luminosity 1 and opacity 1. */
export const PATH_BASE = 0.95;

/** One link end's alpha from its shell's luminosity and opacity: 0.24 × lum^1.45 × opacity, capped at 1. */
export function meshAlpha(lum: number, opacity: number): number {
  const l = Math.max(0, lum), o = Math.max(0, Math.min(1, opacity));
  return Math.min(1, MESH_BASE * Math.pow(l, 1.45) * o);
}

/** Gold path opacity from the mesh shells' mean luminosity and mean opacity: 0.95 × lum^1.25 × opacity, capped at 1. */
export function pathOpacity(looks: { lum: number; opacity: number }[]): number {
  if (!looks.length) return PATH_BASE;
  const lum = looks.reduce((a, x) => a + Math.max(0, x.lum), 0) / looks.length;
  const o = looks.reduce((a, x) => a + Math.max(0, Math.min(1, x.opacity)), 0) / looks.length;
  return Math.min(1, PATH_BASE * Math.pow(lum, 1.25) * o);
}

/**
 * Drawn links touching each shell code (kind codes per vertex, two per link). A link between two
 * shells counts once for each; a link inside one shell counts once.
 */
export function linksPerKind(kind: Uint8Array, codes: number): number[] {
  const out = new Array<number>(codes).fill(0);
  for (let v = 0; v + 1 < kind.length; v += 2) {
    const a = kind[v], b = kind[v + 1];
    if (a < codes) out[a]++;
    if (b !== a && b < codes) out[b]++;
  }
  return out;
}
