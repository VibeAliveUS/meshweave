/**
 * Hinge (Mo, card Q1, Nov 26 2026): a 16-button column (Equipment stack, Ui pick column; 12 fleet + 4 globe) keeps 44pt
 * buttons with 8pt gaps. It stays one column whenever one column fits; only when it can't does it wrap
 * into more columns, inboard of the edge column. A horizontal crease is skipped: no button within
 * FOLD_CLEAR of it; the column continues below it.
 *
 * Pure layout: callers measure, this returns slots. Column 0 is the edge column; reading order runs from
 * the innermost column to the edge (like the Duo split: first buttons on the left), top to bottom.
 */
export const STACK_MIN_BTN = 44;
export const STACK_GAP = 8;

export interface Band {
  y0: number;
  y1: number;
}
export interface Slot {
  col: number;
  y: number;
}
export interface Packed {
  cols: number;
  perCol: number;
  slots: Slot[];
  /** the pitch button size (>= 44, >= the drawn button, on a 0.5px grid) */
  btn: number;
}

/** Button tops in one column of [top, bottom], skipping the band (already widened by the crease clearance). */
export function columnTops(top: number, bottom: number, btn: number, gap: number, band: Band | null): number[] {
  const out: number[] = [];
  let y = top;
  while (y + btn <= bottom + 0.01) {
    if (band && y < band.y1 && y + btn > band.y0) {
      y = band.y1;
      continue;
    }
    out.push(y);
    y += btn + gap;
  }
  return out;
}

/** Does one plain column of n buttons fit (no crease to skip)? */
export function fitsOneColumn(n: number, height: number, btn = STACK_MIN_BTN, gap = STACK_GAP): boolean {
  return n * btn + Math.max(0, n - 1) * gap <= height + 0.01;
}

/**
 * Slots for n buttons, or null when one plain column fits (keep the existing layout). With `force` (the
 * existing layout already breaks the 44pt / 8pt floor, e.g. the 4 globe buttons squeezed into their group),
 * a column that fits comes back as one column at one even pitch instead of null.
 * With a band the column is always packed, so nothing lands in the crease.
 */
export function packStack(n: number, top: number, bottom: number, btn: number, band: Band | null, gap = STACK_GAP, force = false): Packed | null {
  // pitch on a 0.5px grid, rounded up, so the gaps never fall under 8pt after the positions are rounded
  const b = Math.ceil(Math.max(btn, STACK_MIN_BTN) * 2) / 2;
  const crosses = band && band.y1 > top && band.y0 < bottom;
  if (!crosses && fitsOneColumn(n, bottom - top, b, gap)) {
    if (!force) return null;
    // one column, one even pitch top to bottom (the flex groups gave some pairs under 8pt)
    const step = n > 1 ? Math.floor(((bottom - top - b) / (n - 1)) * 2) / 2 : 0;
    return { cols: 1, perCol: n, slots: Array.from({ length: n }, (_, j) => ({ col: 0, y: top + j * step })), btn: b };
  }
  const tops = columnTops(top, bottom, b, gap, crosses ? band : null);
  if (tops.length === 0) return null;
  const cols = Math.ceil(n / tops.length);
  const base = Math.floor(n / cols);
  const extra = n % cols;
  // innermost column first in reading order; the extra buttons go to the columns nearest the edge (8 | 9).
  const counts: number[] = [];
  for (let c = cols - 1; c >= 0; c--) counts.push(base + (c < extra ? 1 : 0));
  const slots: Slot[] = [];
  counts.forEach((k, i) => {
    const col = cols - 1 - i;
    for (let j = 0; j < k; j++) slots.push({ col, y: tops[j] });
  });
  return { cols, perCol: Math.max(...counts), slots, btn: b };
}
