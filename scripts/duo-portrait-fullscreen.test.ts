/**
 * Duo portrait (horizontal crease, fully open or tabletop): Mo, 2026-12-12. The Ui page and the S page
 * (Concordance) fill the whole screen, from under the top row to the bottom edge, instead of stopping
 * 26pt above the crease. Duo landscape keeps its concordance overlay across both screens, and iPhone
 * and iPad keep their full-height sheets.
 */
import assert from "node:assert/strict";
import { test } from "node:test";
import { BrowserSession, type Page } from "./chrome-page.ts";

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

type Rect = { left: number; top: number; right: number; bottom: number };
async function rect(page: Page, sel: string): Promise<Rect> {
  return page.eval<Rect>(`(() => { const r = document.querySelector(` + JSON.stringify(sel) + `).getBoundingClientRect(); return { left: r.left, top: r.top, right: r.right, bottom: r.bottom }; })()`);
}

const LAYOUTS = [
  { name: "Duo portrait fully open", shell: { device: "duo", posture: "open", fold: "0,455.5,669,40", regular: true, width: 669, height: 951 }, cls: "fold-h", full: true },
  { name: "Duo portrait tabletop", shell: { device: "duo", posture: "tabletop", fold: "0,455.5,669,40", regular: true, width: 669, height: 951 }, cls: "fold-h", full: true },
  { name: "Duo landscape fully open", shell: { device: "duo", posture: "open", fold: "455.5,0,40,669", regular: true, width: 951, height: 669 }, cls: "fold-v", full: false },
  { name: "iPhone portrait", shell: { device: "phone", posture: null, fold: null, regular: false, width: 390, height: 844 }, cls: "", full: true },
  { name: "iPad portrait", shell: { device: "pad", posture: null, fold: null, regular: true, width: 834, height: 1194 }, cls: "pad", full: true },
] as const;

for (const layout of LAYOUTS) {
  test(`UI and Concordance panels (` + layout.name + `)`, { timeout: 120000 }, async () => {
    const session = await BrowserSession.open();
    const page = session.page;
    try {
      await page.setShell(layout.shell as never);
      await sleep(2500);
      const W = layout.shell.width;
      const H = layout.shell.height;
      if (layout.cls) assert.equal(await page.eval<boolean>(` document.documentElement.classList.contains(` + JSON.stringify(layout.cls) + `) `), true, layout.cls);

      // Ui page
      await page.click("#ui-toggle");
      await sleep(800);
      assert.equal(await page.eval<boolean>(` document.querySelector("#ui-sheet").classList.contains("open") `), true);
      const ui = await rect(page, "#ui-sheet");
      assert.ok(ui.left <= 0.5 && ui.right >= W - 0.5, ` Ui edge to edge: ` + JSON.stringify(ui));
      // iPad keeps its 24pt band above the bottom safe edge (AC-SAFE-01); everything else reaches the bottom.
      const inset = layout.cls === "pad" ? 24 : 0;
      if (layout.full) assert.ok(ui.bottom >= H - inset - 0.5, ` Ui reaches the bottom edge: ` + ui.bottom);
      if (layout.cls === "fold-h") {
        // Picks stay inside the sheet, and the page scrolls inside its text column.
        const picks = await rect(page, "#ui-stack");
        assert.ok(picks.bottom <= ui.bottom + 0.5 && picks.top >= ui.top - 0.5, "picks inside the Ui sheet");
      }
      await page.click("#ui-toggle");
      await sleep(500);
      assert.equal(await page.eval<boolean>(` document.querySelector("#ui-sheet").classList.contains("open") `), false, "Ui button closes the Ui page");

      // S page / Concordance
      await page.click("#starlink-toggle");
      await sleep(1500);
      assert.equal(await page.eval<boolean>(` document.querySelector("#starlink-sheet").classList.contains("open") `), true);
      const s = await rect(page, "#starlink-sheet");
      const concFull = await page.eval<boolean>(` document.documentElement.classList.contains("conc-full") `);
      if (layout.full) {
        assert.ok(s.left <= 0.5 && s.right >= W - 0.5, ` S edge to edge: ` + JSON.stringify(s));
        assert.ok(s.bottom >= H - inset - 0.5, ` S reaches the bottom edge: ` + s.bottom);
        assert.equal(concFull, false, "portrait keeps the in-flow concordance");
        const canvas = await rect(page, ".fcc-conc-canvas");
        // The chart itself may be taller than the page (it scrolls with the S article); its top must be in view.
        assert.ok(canvas.top >= s.top - 0.5 && canvas.top < s.bottom, "concordance chart starts inside the S page");
        assert.ok(canvas.bottom - canvas.top > 300, "concordance chart has room");
      }
      if (layout.cls === "fold-v") {
        assert.equal(concFull, true, "Duo landscape keeps the full-screen concordance overlay");
        const ov = await rect(page, "#conc-overlay");
        assert.ok(ov.left <= 0.5 && ov.right >= W - 0.5 && ov.bottom >= H - 0.5, "overlay spans both screens");
      }
      await page.click("#starlink-toggle");
      await sleep(600);
      assert.equal(await page.eval<boolean>(` document.querySelector("#starlink-sheet").classList.contains("open") `), false, "S button closes the S page");
    } finally {
      await session.close();
    }
  });
}
