/**
 * iPhone Duo closed front screen (lid shut): no controls at all, only the default globe, which still
 * drags and pinch-zooms. The whole HUD chrome (top marks, Equipment tray, notes, sheets, floor line)
 * is taken out of the DOM there, not hidden, and put back as-is when the Duo opens.
 *
 * The front screen is the only app window that is phone-narrow (shorter side 420–600 pt) yet nearly
 * square-ish (long/short under 1.6); every iPhone is ~2:1 and every iPad is wider than 600 pt.
 * Native iOS shell only, so a small desktop browser window never loses its controls.
 */
export function isDuoFrontScreen(w: number, h: number): boolean {
  const short = Math.min(w, h);
  const long = Math.max(w, h);
  return short >= 420 && short < 600 && long / short < 1.6;
}

export function watchDuoFrontScreen(hudRoot: HTMLElement, chrome: HTMLElement): void {
  const apply = () => {
    const front = isDuoFrontScreen(
      document.documentElement.clientWidth || window.innerWidth,
      document.documentElement.clientHeight || window.innerHeight,
    );
    document.documentElement.classList.toggle("duo-front", front);
    if (front) {
      if (chrome.isConnected) chrome.remove();
    } else if (!chrome.isConnected) {
      hudRoot.prepend(chrome);
    }
  };
  apply();
  window.addEventListener("resize", apply);
  window.visualViewport?.addEventListener("resize", apply);
  window.addEventListener("orientationchange", () => window.setTimeout(apply, 350));
  if (typeof ResizeObserver !== "undefined") new ResizeObserver(apply).observe(document.documentElement);
}
