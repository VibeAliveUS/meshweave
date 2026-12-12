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

async function press(page: Page, sel: string, holdMs: number): Promise<void> {
  const { x, y } = await center(page, sel);
  const base = { x, y, button: "left", clickCount: 1 };
  const cdp = (page as unknown as { cdp: { send: (m: string, p: Record<string, unknown>, s?: string) => Promise<unknown> }; sessionId: string });
  await cdp.cdp.send("Input.dispatchMouseEvent", { type: "mousePressed", ...base }, cdp.sessionId);
  await sleep(holdMs);
  await cdp.cdp.send("Input.dispatchMouseEvent", { type: "mouseReleased", ...base }, cdp.sessionId);
  await sleep(150);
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
  test(`long press toggles equipment visibility, tap still opens notes (` + layout.name + `)`, { timeout: 120000 }, async () => {
    const session = await BrowserSession.open();
    const page = session.page;
    try {
      await page.setShell(layout.shell as never);
      await waitFor(page, `document.querySelector("#net-toggle")`);
      await sleep(1500);
      if (!(await page.eval<boolean>(`!!document.querySelector("#tray")?.classList.contains("open")`))) await page.click("#net-toggle");
      await sleep(500);
      const id = "leo53";
      const sel = `.dock .layer[data-layer="` + id + `"]`;

      const start = await state(page, id);
      assert.equal(start.pressed, "true");
      assert.equal(start.desc, "Long press to show or hide");

      // Long press hides the layer and does not open its notes.
      await press(page, sel, 800);
      let s = await state(page, id);
      assert.equal(s.pressed, "false", "long press hides");
      assert.equal(s.label, "53° shell, hidden");
      assert.notEqual(s.slash, "none", "hidden button shows the slash");
      assert.equal(s.sheet, "", "long press fires no tap");

      // A normal tap still opens the notes; the holding area has no pill, only Save and Reset.
      await page.click(sel);
      await sleep(400);
      s = await state(page, id);
      assert.equal(s.sheet, id, "tap opens the notes");
      assert.equal(s.pressed, "false", "tap leaves visibility alone");
      assert.equal(s.pill, false, "no split pill");
      assert.deepEqual(s.hold, ["bright-save", "bright-reset"]);

      // Long press while the notes are open shows it again.
      await press(page, sel, 800);
      s = await state(page, id);
      assert.equal(s.pressed, "true", "long press shows again");
      assert.equal(s.slash, "none");
      assert.equal(s.sheet, id, "notes stay open");

      // Tapping the open layer's button still closes the notes.
      await page.click(sel);
      await sleep(400);
      s = await state(page, id);
      assert.equal(s.sheet, "", "second tap closes the notes");
      assert.equal(s.pressed, "true");

      // A short press is still a tap.
      await press(page, sel, 120);
      await sleep(300);
      s = await state(page, id);
      assert.equal(s.sheet, id, "short press opens the notes");
      assert.equal(s.pressed, "true");
    } finally {
      await session.close();
    }
  });
}
