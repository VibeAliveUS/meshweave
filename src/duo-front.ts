/**
 * Native shell layout (Hinge, Nov 26 2026). One watcher applies src/routing.ts's layout family to <html>:
 *
 * - duo-front: iPhone Duo closed front screen (lid shut): no controls at all, only the default globe, which
 *   still drags and pinch-zooms. The whole HUD chrome (top marks, Equipment tray, notes, sheets, floor line)
 *   is taken out of the DOM there, not hidden, and put back as-is when the Duo opens (Mo, f4d642c).
 *   Duo only: an iPad Stage Manager window of the same size keeps its controls.
 * - duo-split: the Equipment stack in two edge columns (Duo fully open or book held sideways, Mo aaa8a98 + Hinge Q5;
 *   iPad landscape, Mo Hinge Q4).
 * - duo-split-h: the same 8 | 8 split on a horizontal crease, one column on each edge (Duo fully open or
 *   tabletop, held upright; owner 2026-12-06). The toolbar stays one row; hud.ts places the chips.
 * - fold-v / fold-h: a physical crease; the toolbar keeps FOLD_CLEAR (26pt) off it. CSS vars --fold-x0/x1/y0/y1.
 *   On fold-v the Ui page splits (text on the left screen, picks on the right screen) and the FCC
 *   concordance image spans both screens on an opaque backing, with Back and the time slider
 *   in a bar under it and the S article hidden beneath (R-MW-Q11). fold-h is unchanged.
 * - pad: iPad layout family (portrait, landscape, multitasking ≥ 600pt).
 * - pad-edge: every iPad window (also the narrow ones that use the iPhone layout): 20pt in from the rounded corners.
 *
 * Native iOS shell only, so a small desktop browser window never loses its controls. Fires "mwlayout".
 */
import { classesFor, family, foldBand, readShell, toolbarCells, type Family } from "./routing";

export { isDuoFrontSize as isDuoFrontScreen } from "./routing";

let current: Family = "web";
export function layoutFamily(): Family {
  return current;
}

/** Toolbar either side of a vertical crease: 4 buttons on the left screen, 3 on the right (equal cells each side). */
const TOOLBAR_LEFT = 4;

function placeToolbar(html: HTMLElement, fold: { x: number; w: number } | null): void {
  const tb = document.querySelector<HTMLElement>("#hud .toolbar");
  if (!tb) return;
  if (!fold) {
    for (const v of ["--tb-l", "--tb-r", "--tb-gap"]) html.style.removeProperty(v);
    return;
  }
  const n = tb.children.length;
  const cs = getComputedStyle(tb);
  const W = document.documentElement.clientWidth || window.innerWidth;
  const c = toolbarCells(W, parseFloat(cs.marginLeft) || 0, parseFloat(cs.marginRight) || 0, { x: fold.x, y: 0, w: fold.w, h: 1 }, TOOLBAR_LEFT, Math.max(1, n - TOOLBAR_LEFT));
  html.style.setProperty("--tb-l", `${c.l}px`);
  html.style.setProperty("--tb-r", `${c.r}px`);
  html.style.setProperty("--tb-gap", `${c.gap}px`);
}

export function watchDuoFrontScreen(hudRoot: HTMLElement, chrome: HTMLElement): void {
  let last = "";
  const apply = () => {
    const html = document.documentElement;
    const w = html.clientWidth || window.innerWidth;
    const h = html.clientHeight || window.innerHeight;
    const facts = readShell(html, w, h);
    const fam = family(facts);
    const band = foldBand(fam, facts);
    current = fam;
    for (const [k, on] of Object.entries(classesFor(fam, facts.device))) html.classList.toggle(k, on);
    const front = fam === "duoClosed";
    if (front) {
      if (chrome.isConnected) chrome.remove();
    } else if (!chrome.isConnected) {
      hudRoot.prepend(chrome);
    }
    if (band) {
      html.style.setProperty("--fold-x0", `${band.x}px`);
      html.style.setProperty("--fold-x1", `${band.x + band.w}px`);
      html.style.setProperty("--fold-y0", `${band.y}px`);
      html.style.setProperty("--fold-y1", `${band.y + band.h}px`);
    } else for (const v of ["--fold-x0", "--fold-x1", "--fold-y0", "--fold-y1"]) html.style.removeProperty(v);
    const vertical = band && (fam === "duoOpenV" || fam === "duoBook") ? band : null;
    placeToolbar(html, vertical);
    const key = `${fam}|${w}x${h}|${band ? [band.x, band.y, band.w, band.h].join(",") : ""}`;
    if (key !== last) {
      last = key;
      window.dispatchEvent(new CustomEvent("mwlayout", { detail: fam }));
    }
  };
  apply();
  window.addEventListener("duoposture", apply);
  window.addEventListener("resize", apply);
  window.visualViewport?.addEventListener("resize", apply);
  window.addEventListener("orientationchange", () => window.setTimeout(apply, 350));
  if (typeof ResizeObserver !== "undefined") new ResizeObserver(apply).observe(document.documentElement);
}
