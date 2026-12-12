/**
 * Long press on an equipment button shows or hides that equipment's network objects (Mo, 2026-12-12),
 * replacing the split off | on pill in the holding area. A tap still opens (or closes) the layer notes,
 * and the button that ends a long press fires no tap. A hidden button is greyed with a diagonal slash.
 */
import assert from "node:assert/strict";
import { test } from "node:test";
import { BrowserSession, type Page } from "./chrome-page.ts";

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function waitFor(page: Page, expr: string, ms = 20000): Promise<void> {
  const deadline = Date.now() + ms;
  while (Date.now() < deadline) {
    if (await page.eval<boolean>(`!!(` + expr + `)`).catch(() => false)) return;
    await sleep(150);
  }
  throw new Error(` timeout ` + expr);
}

type Box = { x: number; y: number };
async function center(page: Page, sel: string): Promise<Box> {
  return page.eval<Box>(`(() => { const r = document.querySelector(` + JSON.stringify(sel) + `).getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`);
}

/**
 * Press and hold inside the page with pointer events, so the hold lasts exactly holdMs of page time.
 * Headless Chrome on the CI runner can deliver CDP mouse input late or drop it, which turned the
 * 800 ms hold into a tap ("long press hides" saw aria-pressed still "true"). The events go straight to the
 * button, so nothing depends on what is painted over that spot.
 */
async function press(page: Page, sel: string, holdMs: number): Promise<void> {
  const size = await page.eval<number>(`(() => { const b = document.querySelector(` + JSON.stringify(sel) + `); return b ? b.getBoundingClientRect().width : 0; })()`);
  assert.ok(size > 0, "equipment button is laid out");
  await page.eval(`(async () => {
    const b = document.querySelector(` + JSON.stringify(sel) + `);
    const r = b.getBoundingClientRect();
    const o = { bubbles: true, cancelable: true, composed: true, clientX: r.left + r.width / 2, clientY: r.top + r.height / 2, pointerId: 1, pointerType: "mouse", isPrimary: true, button: 0 };
    b.dispatchEvent(new PointerEvent("pointerdown", { ...o, buttons: 1 }));
    await new Promise((res) => setTimeout(res, ` + String(holdMs) + `));
    b.dispatchEvent(new PointerEvent("pointerup", { ...o, buttons: 0 }));
    b.dispatchEvent(new MouseEvent("click", { ...o, detail: 1 }));
  })()`);
  await sleep(150);
}

/** Poll until the expression is true (slow runners update a little later); the assertion after still decides. */
async function waitUntil(page: Page, expr: string, ms = 5000): Promise<void> {
  const deadline = Date.now() + ms;
  while (Date.now() < deadline) {
    if (await page.eval<boolean>(`!!(` + expr + `)`).catch(() => false)) return;
    await sleep(100);
  }
}

/** Open a browser session; on CI, Chrome sometimes closes the page while it boots. Retry that boot only. */
async function openSession(): Promise<BrowserSession> {
  let last: unknown;
  for (let i = 0; i < 3; i++) {
    try {
      return await BrowserSession.open();
    } catch (e) {
      last = e;
      await sleep(500);
    }
  }
  throw last;
}

type State = { pressed: string | null; label: string | null; desc: string | null; slash: string; sheet: string; picked: boolean; pill: boolean; hold: string[] };
async function state(page: Page, id: string): Promise<State> {
  return page.eval<State>(`(() => {
    const b = document.querySelector('.dock .layer[data-layer="` + id + `"]');
    const info = document.querySelector("#layer-info");
    return {
      pressed: b.getAttribute("aria-pressed"),
      label: b.getAttribute("aria-label"),
      desc: b.getAttribute("aria-description"),
      slash: getComputedStyle(b, "::after").content,
      sheet: info.classList.contains("open") ? info.dataset.layer || "" : "",
      picked: b.classList.contains("picked"),
      pill: !!document.querySelector(".hold-split, .sheet-mark"),
      hold: [...document.querySelectorAll("#layer-hold button")].map((x) => x.id),
    };
  })()`);
}

const LAYOUTS = [
  { name: "iPhone portrait", shell: { device: "phone", posture: null, fold: null, regular: false, width: 390, height: 844 } },
  { name: "Duo open landscape", shell: { device: "duo", posture: "open", fold: "455.5,0,40,669", regular: true, width: 951, height: 669 } },
  { name: "Duo portrait", shell: { device: "duo", posture: "open", fold: "0,455.5,669,40", regular: true, width: 669, height: 951 } },
] as const;

for (const layout of LAYOUTS) {
  test(`long press toggles equipment visibility, tap still opens notes (` + layout.name + `)`, { timeout: 180000 }, async () => {
    const session = await openSession();
    const page = session.page;
    try {
      await page.setShell(layout.shell as never);
      await waitFor(page, `document.querySelector("#net-toggle")`);
      await waitFor(page, `(() => { const l = document.querySelector("#load"); return !l || l.classList.contains("hide") || l.classList.contains("done") || getComputedStyle(l).display === "none"; })()`, 40000);
      await sleep(1500);
      if (!(await page.eval<boolean>(`!!document.querySelector("#tray")?.classList.contains("open")`))) await page.click("#net-toggle");
      await waitFor(page, `document.querySelector("#tray")?.classList.contains("open")`);
      await waitFor(page, `(() => { const b = document.querySelector('.dock .layer[data-layer="leo53"]'); if (!b) return false; const r = b.getBoundingClientRect(); const e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return r.width > 0 && !!e && b.contains(e); })()`);
      const id = "leo53";
      const sel = `.dock .layer[data-layer="` + id + `"]`;

      const start = await state(page, id);
      assert.equal(start.pressed, "true");
      assert.equal(start.desc, "Long press to show or hide");

      // Long press hides the layer and does not open its notes.
      await press(page, sel, 1000);
      await waitUntil(page, `document.querySelector('.dock .layer[data-layer="leo53"]')?.getAttribute("aria-pressed") === "false"`);
      let s = await state(page, id);
      assert.equal(s.pressed, "false", "long press hides");
      assert.equal(s.label, "53° shell, hidden");
      assert.notEqual(s.slash, "none", "hidden button shows the slash");
      assert.equal(s.sheet, "", "long press fires no tap");

      // A normal tap still opens the notes; the holding area has no pill, only Save and Reset.
      await page.click(sel);
      await waitUntil(page, `document.querySelector("#layer-info")?.classList.contains("open")`);
      s = await state(page, id);
      assert.equal(s.sheet, id, "tap opens the notes");
      assert.equal(s.pressed, "false", "tap leaves visibility alone");
      assert.equal(s.pill, false, "no split pill");
      assert.deepEqual(s.hold, ["bright-save", "bright-reset"]);

      // Long press while the notes are open shows it again.
      await press(page, sel, 1000);
      await waitUntil(page, `document.querySelector('.dock .layer[data-layer="leo53"]')?.getAttribute("aria-pressed") === "true"`);
      s = await state(page, id);
      assert.equal(s.pressed, "true", "long press shows again");
      assert.equal(s.slash, "none");
      assert.equal(s.sheet, id, "notes stay open");

      // Tapping the open layer's button still closes the notes.
      await page.click(sel);
      await waitUntil(page, `!document.querySelector("#layer-info")?.classList.contains("open")`);
      s = await state(page, id);
      assert.equal(s.sheet, "", "second tap closes the notes");
      assert.equal(s.pressed, "true");

      // A short press is still a tap.
      // Well under the 500 ms long-press threshold.
      await press(page, sel, 100);
      await waitUntil(page, `document.querySelector("#layer-info")?.classList.contains("open")`);
      s = await state(page, id);
      assert.equal(s.sheet, id, "short press opens the notes");
      assert.equal(s.pressed, "true");
    } finally {
      await session.close();
    }
  });
}
