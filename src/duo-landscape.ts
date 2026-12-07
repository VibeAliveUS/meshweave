/**
 * Duo landscape (duoOpenV, duoBook) layout for the Ui page and the FCC concordance.
 * Owner 2026-12-06, R-MW-Q11-LANDSCAPE-UI-SPLIT.
 *
 * The Ui pick column sits on the right screen, not on the right edge of the left screen.
 * The right screen's outer edge is the Equipment column (8 buttons, --dock-btn wide, 8px
 * in from the bezel). The picks sit one 8pt gap inboard of that column, so the two never
 * share a footprint, and the group's left edge stays at least 26pt past the crease.
 * The info text stays on the left screen and stops 26pt before the crease. Its scrim is
 * the text block; the button scrim is the button group. Neither is a full-pane veil.
 *
 * The concordance image covers both screens edge to edge on an opaque backing, and may
 * cross the crease. The intro text is a band above the chart, 26pt clear of the crease.
 * Back and the time slider sit in a slim bar along the bottom, under that image.
 * The S article is hidden beneath.
 */
import { FOLD_CLEAR, type Family } from "./routing.ts";
import { packStack, STACK_GAP, STACK_MIN_BTN } from "./stack-wrap.ts";

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** Same 8px edge the toolbar and the Equipment tray use. */
export const EDGE = 8;
/** Gap between the Ui pick group and the Equipment column (AC-SPC-02). */
export const EQUIP_GAP = 8;
export const TOOL_MARGIN = 10;
export const SHEET_GAP = 8;
/** .ui-stack top / bottom inset inside the sheet. */
export const STACK_INSET = 8;
/** Room under the Ui text for the image credit. */
export const TEXT_BOTTOM = 22;
/** --top-btn is max(44px, 11.6mm); 11.6mm is under 44px. */
export const TOP_BTN_PX = 44;
/** 12mm dock button at the CSS pixel (96px = 1in). */
export const DOCK_BTN_PX = (12 * 96) / 25.4;
/** 12 fleet picks + 4 globe picks. */
export const UI_PICK_COUNT = 16;
export const CONC_LABEL_PX = 11;
export const CONC_LABEL_PX_OTHER = 8.5;
export const BACK_MIN = 44;

export function isLandscapeDuoSplit(fam: Family): boolean {
  return fam === "duoOpenV" || fam === "duoBook";
}

export function sheetTop(safeTop = 0, topBtn = TOP_BTN_PX): number {
  return safeTop + TOOL_MARGIN + topBtn + SHEET_GAP;
}

export function concordanceLabelPx(landscapeDuo: boolean): number {
  return landscapeDuo ? CONC_LABEL_PX : CONC_LABEL_PX_OTHER;
}

export interface UiSplit {
  text: Rect;
  buttons: Rect;
  textScrim: Rect;
  buttonScrim: Rect;
  crease0: number;
  crease1: number;
  equipLeft: Rect;
  equipRight: Rect;
  btn: number;
  cols: number;
}

/** Ui text on the left screen, pick buttons on the right screen. Scrims equal those boxes. */
export function uiLandscapeLayout(
  W: number,
  H: number,
  fold: { x: number; w: number },
  opts?: { n?: number; dock?: number; safeTop?: number; safeBottom?: number },
): UiSplit {
  const n = opts?.n ?? UI_PICK_COUNT;
  const dock = opts?.dock ?? DOCK_BTN_PX;
  const safeTop = opts?.safeTop ?? 0;
  const safeBottom = opts?.safeBottom ?? 0;
  const top = sheetTop(safeTop);
  const crease0 = fold.x;
  const crease1 = fold.x + fold.w;
  const text: Rect = {
    x: EDGE,
    y: top,
    w: crease0 - FOLD_CLEAR - EDGE,
    h: Math.max(0, H - safeBottom - top - TEXT_BOTTOM),
  };
  const avail = Math.max(0, H - safeBottom - top - STACK_INSET * 2);
  const packed = packStack(n, 0, avail, dock, null, STACK_GAP, false);
  const btn = packed ? packed.btn : Math.max(dock, STACK_MIN_BTN);
  const cols = packed?.cols ?? 1;
  const bw = cols * btn + Math.max(0, cols - 1) * STACK_GAP;
  const bh = packed ? Math.max(...packed.slots.map((s) => s.y)) + packed.btn : avail;
  const buttons: Rect = {
    x: W - (EDGE + dock + EQUIP_GAP) - bw,
    y: top + STACK_INSET,
    w: bw,
    h: bh,
  };
  const columnH = Math.max(bh, avail);
  return {
    text,
    buttons,
    textScrim: text,
    buttonScrim: buttons,
    crease0,
    crease1,
    equipLeft: { x: EDGE, y: top, w: dock, h: columnH },
    equipRight: { x: W - EDGE - dock, y: top, w: dock, h: columnH },
    btn,
    cols,
  };
}

export interface ConcSplit {
  view: Rect;
  /** Diagram, edge to edge, crossing the crease, above the bottom bar. */
  image: Rect;
  /** Back and the time slider. */
  bar: Rect;
  /** Caption, left screen, 26pt clear of the crease. */
  text: Rect;
  left: Rect;
  back: Rect;
  crease0: number;
  crease1: number;
  labelPx: number;
}

/** Concordance image edge to edge across both screens; Back and the slider in a bottom bar. */
export function concordanceLandscape(
  W: number,
  H: number,
  fold: { x: number; w: number },
  opts?: { safeTop?: number; safeBottom?: number },
): ConcSplit {
  const safeTop = opts?.safeTop ?? 0;
  const safeBottom = opts?.safeBottom ?? 0;
  const top = sheetTop(safeTop);
  const crease0 = fold.x;
  const crease1 = fold.x + fold.w;
  const view: Rect = { x: 0, y: top, w: W, h: Math.max(0, H - safeBottom - top) };
  const bar: Rect = { x: 0, y: top + Math.max(0, view.h - BACK_MIN), w: W, h: Math.min(BACK_MIN, view.h) };
  const image: Rect = { x: 0, y: top, w: W, h: Math.max(0, bar.y - top) };
  const text: Rect = { x: EDGE, y: top, w: Math.max(0, crease0 - FOLD_CLEAR - EDGE), h: image.h };
  return {
    view,
    image,
    bar,
    text,
    left: text,
    back: { x: EDGE, y: bar.y, w: BACK_MIN, h: BACK_MIN },
    crease0,
    crease1,
    labelPx: CONC_LABEL_PX,
  };
}
