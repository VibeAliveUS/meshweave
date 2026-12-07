/**
 * Hinge (Nov 26 2026): the page's one layout router. The native shell (MeshWeave/MWRouting.swift) sends
 * the facts on <html>: data-mw-device (phone | duo | pad), data-duo-posture (open | book | tabletop | single),
 * data-duo-fold ("x,y,w,h" of the physical crease, or "") and data-mw-regular (1 | 0). This turns them plus
 * the measured window into one layout family; views read the family (html classes), never raw widths.
 * A desktop or mobile browser (no native shell, no data-mw-device) is always "web".
 */
export type Family =
  | "web"
  | "phone"
  | "duoClosed"
  | "duoOpenV"
  | "duoOpenH"
  | "duoBook"
  | "duoTabletop"
  | "padPortrait"
  | "padSplit";

export interface Fold {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface ShellFacts {
  w: number;
  h: number;
  device?: string;
  posture?: string;
  fold?: Fold | null;
  regular?: boolean;
}

/** Regular windows at least this wide get the iPad layout. */
export const PAD_WIDE_MIN = 600;
/** A landscape iPad window at least this wide gets the two-column (split) Equipment stack. */
export const SPLIT_MIN = 700;
/** Controls stay this far off the crease (Hinge AC-FOLD-01). */
export const FOLD_CLEAR = 26;
/** iPad columns sit this far inside the safe area (rounded corners; AC-SAFE-03). */
export const PAD_EDGE = 20;

export function parseFold(v: string | undefined | null): Fold | null {
  if (!v) return null;
  const n = v.split(",").map(Number);
  if (n.length !== 4 || n.some((x) => !Number.isFinite(x)) || n[2] <= 0 || n[3] <= 0) return null;
  return { x: n[0], y: n[1], w: n[2], h: n[3] };
}

/** The Duo's closed front screen: phone-narrow (short side 420–600) yet square-ish (long/short < 1.6). Duo only. */
export function isDuoFrontSize(w: number, h: number): boolean {
  const short = Math.min(w, h);
  const long = Math.max(w, h);
  return short >= 420 && short < 600 && long / short < 1.6;
}

export function family(f: ShellFacts): Family {
  const { w, h, device } = f;
  if (device === "pad") {
    if (!f.regular || w < PAD_WIDE_MIN) return "phone";
    return w > h && w >= SPLIT_MIN ? "padSplit" : "padPortrait";
  }
  if (device === "duo") {
    const fold = f.fold ?? null;
    const vertical = fold ? fold.h >= fold.w : false;
    if (fold && f.posture === "open") return vertical ? "duoOpenV" : "duoOpenH";
    if (fold && f.posture === "book") return "duoBook";
    if (fold && f.posture === "tabletop") return "duoTabletop";
    // DEBUG -DuoPostureOverride without a reported crease: a centre crease on the long axis.
    if (!fold && f.posture === "open" && w > h) return "duoOpenV";
    if (!fold && f.posture === "book" && w > h) return "duoBook";
    if (!fold && f.posture === "tabletop" && h > w) return "duoTabletop";
    return isDuoFrontSize(w, h) ? "duoClosed" : "phone";
  }
  if (device === "phone") return "phone";
  return "web";
}

/** The crease band for a family, falling back to the centre of the long axis (40pt) when none was reported. */
export function foldBand(fam: Family, f: ShellFacts): Fold | null {
  if (fam === "duoOpenV" || fam === "duoBook") return f.fold ?? { x: f.w / 2 - 20, y: 0, w: 40, h: f.h };
  if (fam === "duoOpenH" || fam === "duoTabletop") return f.fold ?? { x: 0, y: f.h / 2 - 20, w: f.w, h: 40 };
  return null;
}

/** html classes per family. `duo-split` = the Equipment stack in two edge columns
    (Duo fully open sideways, Mo aaa8a98; Duo partly open sideways = book, Mo Hinge Q5 2026-11-26; iPad sideways, Mo Q4).
    `duo-split-h` = the same split on a horizontal crease, one column on each edge
    (Duo fully open or tabletop, held upright; owner 2026-12-06, R-MW-Q10). */
export function classesFor(fam: Family, device?: string): Record<string, boolean> {
  return {
    /* every iPad window, whatever its layout family: 20pt off the side edges (AC-SAFE-03) */
    "pad-edge": device === "pad",
    "duo-front": fam === "duoClosed",
    "duo-split": fam === "duoOpenV" || fam === "duoBook" || fam === "padSplit",
    "duo-split-h": fam === "duoOpenH" || fam === "duoTabletop",
    "fold-v": fam === "duoOpenV" || fam === "duoBook",
    "fold-h": fam === "duoOpenH" || fam === "duoTabletop",
    pad: fam === "padPortrait" || fam === "padSplit",
  };
}

/**
 * Toolbar cells either side of a vertical crease: `left` buttons share [edgeL, fold.x - FOLD_CLEAR],
 * the rest share [fold.x + fold.w + FOLD_CLEAR, W - edgeR]. Returns the cell widths and the gap column.
 */
export function toolbarCells(W: number, edgeL: number, edgeR: number, fold: Fold, left: number, right: number) {
  const l = Math.max(0, fold.x - FOLD_CLEAR - edgeL) / left;
  const r = Math.max(0, W - edgeR - (fold.x + fold.w + FOLD_CLEAR)) / right;
  const gap = fold.w + 2 * FOLD_CLEAR;
  return { l, r, gap };
}

export function readShell(html: HTMLElement, w: number, h: number): ShellFacts {
  return {
    w,
    h,
    device: html.dataset.mwDevice,
    posture: html.dataset.duoPosture,
    fold: parseFold(html.dataset.duoFold),
    regular: html.dataset.mwRegular === "1",
  };
}
