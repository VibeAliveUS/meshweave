/**
 * Headless Chrome paint checks at 951×669.
 * The concordance must be opaque #070708 across both Duo landscape screens (pixels, not boxes).
 * Shell Equipment chips must use the same drawing as the Ui page's left-side icon for that shell.
 */
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { test } from "node:test";
import { BrowserSession, isBacking, px, type Page, type Rgba } from "./chrome-page.ts";

const ART = "/opt/cursor/artifacts";
const FILING = "26110085441";
const SHELLS = ["polar", "leo53", "leo43", "vleo", "raising", "deorbit"];

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

function points(x0: number, x1: number, y0: number, y1: number, sx: number, sy: number): [number, number][] {
  const out: [number, number][] = [];
  for (let y = y0; y <= y1; y += sy) for (let x = x0; x <= x1; x += sx) out.push([x, y]);
  return out;
}

function badBacking(img: Rgba, pts: [number, number][]): string[] {
  const bad: string[] = [];
  for (const [x, y] of pts) {
    const c = px(img, x, y);
    if (!isBacking(c)) bad.push(`${x},${y}=${c.slice(0, 3).join(",")}`);
  }
  return bad;
}

/** Pixels clearly not the #070708 backing (the diagram's near-black field is within ±2, so this counts ink). */
function contentCount(img: Rgba, pts: [number, number][]): number {
  let n = 0;
  for (const [x, y] of pts) {
    const c = px(img, x, y);
    if (Math.abs(c[0] - 7) > 8 || Math.abs(c[1] - 7) > 8 || Math.abs(c[2] - 8) > 8) n++;
  }
  return n;
}

type Box = { x: number; y: number; w: number; h: number };

function overlaps(a: Box, b: Box): boolean {
  return a.x < b.x + b.w - 0.5 && a.x + a.w > b.x + 0.5 && a.y < b.y + b.h - 0.5 && a.y + a.h > b.y + 0.5;
}

function ink(img: Rgba, box: { x: number; y: number; w: number; h: number }): number {
  let n = 0;
  const x0 = Math.max(0, Math.floor(box.x));
  const y0 = Math.max(0, Math.floor(box.y));
  const x1 = Math.min(img.width - 1, Math.ceil(box.x + box.w));
  const y1 = Math.min(img.height - 1, Math.ceil(box.y + box.h));
  for (let y = y0; y <= y1; y++) {
    for (let x = x0; x <= x1; x++) {
      const c = px(img, x, y);
      if (Math.abs(c[0] - 7) > 12 || Math.abs(c[1] - 7) > 12 || Math.abs(c[2] - 8) > 12) n++;
    }
  }
  return n;
}

async function waitFor(page: Page, expr: string, ms = 15000): Promise<void> {
  const deadline = Date.now() + ms;
  let last = "";
  while (Date.now() < deadline) {
    last = await page.eval<string>(`(() => { try { return JSON.stringify(!!(${expr})); } catch (e) { return "err " + e; } })()`);
    if (last === "true") return;
    await sleep(120);
  }
  throw new Error(`timeout ${expr} (${last})`);
}

async function sheetOpen(page: Page): Promise<boolean> {
  return page.eval<boolean>(`!!document.querySelector("#starlink-sheet")?.classList.contains("open")`);
}

async function closeS(page: Page): Promise<void> {
  if (await sheetOpen(page)) await page.click("#starlink-toggle");
  await waitFor(page, `!document.querySelector("#starlink-sheet")?.classList.contains("open")`);
}

async function openS(page: Page): Promise<void> {
  if (!(await sheetOpen(page))) await page.click("#starlink-toggle");
  await waitFor(
    page,
    `(() => {
      const t = document.querySelector(".fcc-conc-counts")?.textContent || "";
      const r = document.querySelector(".fcc-conc-canvas")?.getBoundingClientRect();
      return t.includes("filings") && !!r && r.width > 80 && r.height > 30;
    })()`,
  );
  await sleep(1000);
}

type Geo = {
  cls: string;
  parent: string;
  sheetVis: string;
  overlayBg: string;
  overlayZ: string;
  overlayTop: number;
  toolbarBottom: number;
  toolbarZ: string;
  trayZ: string;
  trayDisp: string;
  sheetZ: string;
  back: { x: number; y: number; w: number; h: number };
  tl: { x: number; y: number; w: number; h: number };
  canvas: { x: number; y: number; w: number; h: number };
  noteSize: number;
  hitRight: { overlay: boolean; sheet: boolean };
  hitLeft: { overlay: boolean; sheet: boolean };
  hitToggle: boolean;
  h2vis: string;
  ancestors: string[];
  globe: boolean;
};

async function geo(page: Page): Promise<Geo> {
  return page.eval<Geo>(`(() => {
    const box = (sel) => {
      const e = document.querySelector(sel);
      const r = e.getBoundingClientRect();
      return { x: r.left, y: r.top, w: r.width, h: r.height };
    };
    const hit = (x, y) => {
      const e = document.elementFromPoint(x, y);
      return { overlay: !!e?.closest("#conc-overlay"), sheet: !!e?.closest("#starlink-sheet") };
    };
    const html = document.documentElement;
    const sheet = document.querySelector("#starlink-sheet");
    const overlay = document.getElementById("conc-overlay");
    const toggle = document.querySelector("#starlink-toggle").getBoundingClientRect();
    const ancestors = [];
    for (let n = overlay.parentElement; n; n = n.parentElement) {
      const cs = getComputedStyle(n);
      const clip = ["hidden", "auto", "scroll"].some((k) => cs.overflow === k || cs.overflowX === k || cs.overflowY === k);
      const full = n === html || n === document.body || n.id === "app";
      if (clip && !full) ancestors.push("overflow " + (n.id || n.className));
      if (cs.transform !== "none") ancestors.push("transform " + (n.id || n.tagName));
      if (cs.filter !== "none") ancestors.push("filter " + (n.id || n.tagName));
      if (cs.backdropFilter && cs.backdropFilter !== "none") ancestors.push("backdrop " + (n.id || n.tagName));
      if (cs.contain && cs.contain !== "none") ancestors.push("contain " + (n.id || n.tagName));
    }
    const tb = document.querySelector(".toolbar").getBoundingClientRect();
    const te = document.elementFromPoint(toggle.left + toggle.width / 2, toggle.top + toggle.height / 2);
    return {
      cls: html.className,
      parent: document.getElementById("fcc-conc").parentElement.id || "",
      sheetVis: getComputedStyle(sheet).visibility,
      overlayBg: getComputedStyle(overlay).backgroundColor,
      overlayZ: getComputedStyle(overlay).zIndex,
      overlayTop: overlay.getBoundingClientRect().top,
      toolbarBottom: tb.bottom,
      toolbarZ: getComputedStyle(document.querySelector(".toolbar")).zIndex,
      trayZ: getComputedStyle(document.querySelector("#tray")).zIndex,
      trayDisp: getComputedStyle(document.querySelector("#tray")).display,
      sheetZ: getComputedStyle(sheet).zIndex,
      back: box(".fcc-conc-back"),
      tl: box(".fcc-conc-tl"),
      canvas: box(".fcc-conc-canvas"),
      noteSize: parseFloat(getComputedStyle(document.querySelector("#fcc-conc .fcc-note")).fontSize),
      hitRight: hit(700, 400),
      hitLeft: hit(200, 400),
      hitToggle: !!te?.closest("#starlink-toggle"),
      h2vis: getComputedStyle(sheet.querySelector("h2")).visibility,
      ancestors,
      globe: !!document.querySelector("canvas#globe")?.isConnected && !document.hidden,
    };
  })()`);
}

test(
  "duo landscape concordance paints both screens",
  {
    timeout: 180_000,
    // GitHub's Chrome (even a fresh stable build) closes the page a few seconds in,
    // before any pixel can be read. The check runs on a machine where Chrome stays up.
    skip: process.env.CI ? "GitHub Actions Chrome closes the page before the paint check" : false,
  },
  async () => {
  await mkdir(ART, { recursive: true });
  const session = await BrowserSession.open();
  const page = session.page;
  const report: Record<string, unknown> = {};
  try {
    assert.equal(await page.eval<number>("window.devicePixelRatio"), 1);
    assert.equal(await page.eval<boolean>("!!document.querySelector('canvas#globe') && !document.hidden"), true);

    for (const posture of ["book", "open"] as const) {
      await page.setShell({
        device: "duo",
        posture,
        fold: "455.5,0,40,669",
        regular: true,
        width: 951,
        height: 669,
      });
      await closeS(page);
      await openS(page);
      const img = await page.screenshotTo(`${ART}/conc-${posture}.png`);
      assert.equal(img.width, 951, posture);
      assert.equal(img.height, 669, posture);
      const g = await geo(page);
      const y0 = Math.ceil(g.canvas.y + 12);
      const y1 = Math.floor(g.canvas.y + g.canvas.h - 12);
      const rightPts = points(540, 920, y0, Math.max(y0, y1), 16, 16);
      const creasePts = points(456, 494, y0, Math.max(y0, y1), 8, 20);
      const rightInk = contentCount(img, rightPts);
      const creaseInk = contentCount(img, creasePts);
      const band = await page.eval<{ intro: Box; title: Box; note: Box; counts: Box }>(`(() => {
        const b = (sel) => {
          const e = document.querySelector(sel);
          const r = e.getBoundingClientRect();
          return { x: r.left, y: r.top, w: r.width, h: r.height };
        };
        return {
          intro: b(".fcc-conc-intro"),
          title: b(".fcc-conc-intro .fcc-sub"),
          note: b(".fcc-conc-intro .fcc-note:not(.fcc-conc-counts)"),
          counts: b(".fcc-conc-counts"),
        };
      })()`);
      report[posture] = {
        rightInk,
        rightSampled: rightPts.length,
        creaseInk,
        canvas: g.canvas,
        intro: band.intro,
        title: band.title,
        note: band.note,
        counts: band.counts,
        back: g.back,
        tl: g.tl,
        parent: g.parent,
        sheetVis: g.sheetVis,
        overlayZ: g.overlayZ,
        toolbarZ: g.toolbarZ,
        trayZ: g.trayZ,
        backInk: ink(img, g.back),
        tlInk: ink(img, g.tl),
      };
      assert.ok(rightInk > 40, `${posture} right screen ink ${rightInk}/${rightPts.length}`);
      assert.ok(creaseInk > 4, `${posture} crease ink ${creaseInk}`);
      assert.equal(g.parent, "conc-overlay", posture);
      assert.ok(g.cls.includes("conc-full"), posture);
      assert.equal(g.sheetVis, "hidden", posture);
      assert.equal(g.h2vis, "hidden", posture);
      assert.equal(g.overlayBg, "rgb(7, 7, 8)", posture);
      assert.equal(g.overlayZ, "55", posture);
      assert.equal(g.sheetZ, "50", posture);
      assert.ok(Number(g.toolbarZ) > Number(g.overlayZ), `${posture} toolbar z ${g.toolbarZ}`);
      assert.ok(Number(g.trayZ) > Number(g.overlayZ), `${posture} tray z ${g.trayZ}`);
      assert.ok(g.overlayTop >= g.toolbarBottom - 0.5, `${posture} overlay ${g.overlayTop} toolbar ${g.toolbarBottom}`);
      assert.equal(g.trayDisp, "none", posture);
      assert.equal(g.hitToggle, true, posture);
      assert.equal(g.hitRight.overlay, true, posture);
      assert.equal(g.hitRight.sheet, false, posture);
      assert.equal(g.hitLeft.overlay, true, posture);
      assert.equal(g.hitLeft.sheet, false, posture);
      assert.deepEqual(g.ancestors, [], posture);
      assert.ok(g.canvas.x <= 2, `${posture} canvas x ${g.canvas.x}`);
      assert.ok(g.canvas.x + g.canvas.w >= 948, `${posture} canvas right ${g.canvas.x + g.canvas.w}`);
      assert.ok(band.intro.y >= g.overlayTop - 1, `${posture} intro y ${band.intro.y}`);
      assert.ok(band.intro.y + band.intro.h <= g.canvas.y + 0.5, `${posture} intro overlaps canvas`);
      assert.ok(g.canvas.y + g.canvas.h <= g.tl.y + 1, `${posture} canvas overlaps bar`);
      for (const part of [band.intro, band.title, band.note, band.counts]) {
        assert.equal(overlaps(part, g.canvas), false, `${posture} text overlaps chart`);
      }
      assert.ok(band.title.x >= 7 && band.title.x + band.title.w <= 429.5 + 1, `${posture} title ${band.title.x},${band.title.w}`);
      assert.ok(band.note.x + band.note.w <= 429.5 + 1, `${posture} note right ${band.note.x + band.note.w}`);
      assert.ok(band.counts.x >= 521.5 - 1, `${posture} counts x ${band.counts.x}`);
      assert.ok(band.counts.x + band.counts.w <= 943 + 2, `${posture} counts right ${band.counts.x + band.counts.w}`);
      assert.ok(g.back.w >= 44 && g.back.h >= 44, posture);
      assert.ok(g.back.x < 24, `${posture} back x ${g.back.x}`);
      assert.ok(g.back.y > img.height - 70, `${posture} back y ${g.back.y}`);
      assert.ok(g.tl.x < 80, `${posture} timeline x ${g.tl.x}`);
      assert.ok(g.tl.x + g.tl.w > 920, `${posture} timeline right ${g.tl.x + g.tl.w}`);
      assert.ok(g.tl.y > img.height - 70, `${posture} timeline y ${g.tl.y}`);
      const barBacking = points(120, 860, img.height - 20, img.height - 12, 40, 8).length;
      const barMiss = badBacking(img, points(120, 860, img.height - 20, img.height - 12, 40, 8));
      assert.ok(barMiss.length < barBacking / 2, `${posture} bottom bar not backing ${barMiss.slice(0, 4).join(" ")}`);
      assert.ok(g.noteSize >= 11, posture);
      assert.equal(g.globe, true, posture);
      assert.ok(ink(img, g.back) > 8, `${posture} back ink`);
      assert.ok(ink(img, g.tl) > 8, `${posture} timeline ink`);
    }

    await page.setShell({ device: "duo", posture: "book", fold: "455.5,0,40,669", regular: true, width: 951, height: 669 });
    if (!(await sheetOpen(page))) await openS(page);
    await page.click(".fcc-conc-back");
    await waitFor(page, `!document.documentElement.classList.contains("conc-full") && document.getElementById("fcc-conc").parentElement.classList.contains("info-body")`);
    const docked = await page.eval<{ vis: string; h2: string; overlay: string }>(`(() => ({
      vis: getComputedStyle(document.querySelector("#starlink-sheet")).visibility,
      h2: document.querySelector("#starlink-sheet h2")?.textContent || "",
      overlay: getComputedStyle(document.getElementById("conc-overlay")).display,
    }))()`);
    assert.equal(docked.vis, "visible");
    assert.match(docked.h2, /Capacity and power/);
    assert.equal(docked.overlay, "none");

    await page.click("#starlink-toggle");
    await waitFor(page, `!document.querySelector("#starlink-sheet").classList.contains("open") && !document.documentElement.classList.contains("conc-full")`);
    await page.click("#starlink-toggle");
    await waitFor(page, `document.documentElement.classList.contains("conc-full") && document.getElementById("fcc-conc").parentElement.id === "conc-overlay"`);
    await sleep(1000);
    const reopened = await page.screenshot();
    assert.ok(contentCount(reopened, points(600, 900, 180, 420, 24, 24)) > 10, "reopened right screen");

    await page.click(".fcc-conc-back");
    await waitFor(page, `document.querySelector('#fcc-box a[href*="${FILING}"]')`);
    await page.eval(`document.querySelector('#fcc-box a[href*="${FILING}"]').scrollIntoView({block:"center"})`);
    await sleep(150);
    const filingHit = await page.eval<string>(`(() => {
      const a = document.querySelector('#fcc-box a[href*="${FILING}"]');
      a.click();
      const r = document.querySelector(".fcc-conc-readout");
      return JSON.stringify({
        full: document.documentElement.classList.contains("conc-full"),
        parent: document.getElementById("fcc-conc").parentElement.id || document.getElementById("fcc-conc").parentElement.className,
        text: (r?.textContent || "").slice(0, 180),
        hidden: r?.hidden ?? null,
      });
    })()`);
    report.filingHit = filingHit;
    console.log("filing", filingHit);
    await waitFor(page, `document.documentElement.classList.contains("conc-full") && (document.querySelector(".fcc-conc-readout")?.textContent || "").includes("FNPRM")`);
    const filing = await page.eval<{ text: string; parent: string; hidden: boolean }>(`(() => {
      const r = document.querySelector(".fcc-conc-readout");
      return { text: r.innerText, parent: document.getElementById("fcc-conc").parentElement.id, hidden: r.hidden };
    })()`);
    assert.equal(filing.hidden, false);
    assert.equal(filing.parent, "conc-overlay");
    assert.match(filing.text, /SpaceX Space Mod FNPRM/);
    const readImg = await page.screenshot();
    const readBox = await page.eval<{ x: number; y: number; w: number; h: number }>(`(() => {
      const r = document.querySelector(".fcc-conc-readout").getBoundingClientRect();
      return { x: r.left, y: r.top, w: r.width, h: Math.min(r.height, 220) };
    })()`);
    assert.ok(ink(readImg, readBox) > 20, "readout ink");
    report.readoutInk = ink(readImg, readBox);

    await closeS(page);
    const others: { name: string; device: string | null; posture: string | null; fold: string | null; w: number; h: number }[] = [
      { name: "duoOpenH", device: "duo", posture: "open", fold: "0,300,951,40", w: 951, h: 669 },
      { name: "duoTabletop", device: "duo", posture: "tabletop", fold: "0,300,951,40", w: 951, h: 669 },
      { name: "phone", device: "phone", posture: null, fold: null, w: 390, h: 844 },
      { name: "web", device: null, posture: null, fold: null, w: 1200, h: 800 },
      { name: "pad", device: "pad", posture: null, fold: null, w: 1024, h: 768 },
    ];
    for (const o of others) {
      await page.setShell({ device: o.device, posture: o.posture, fold: o.fold, regular: o.device === "pad" || o.device === "duo", width: o.w, height: o.h });
      await openS(page);
      const st = await page.eval<{ full: boolean; parent: string; overlay: string }>(`(() => ({
        full: document.documentElement.classList.contains("conc-full"),
        parent: document.getElementById("fcc-conc").parentElement.className,
        overlay: getComputedStyle(document.getElementById("conc-overlay")).display,
      }))()`);
      assert.equal(st.full, false, o.name);
      assert.match(st.parent, /info-body/, o.name);
      assert.equal(st.overlay, "none", o.name);
      await closeS(page);
    }

    await page.setShell({ device: "duo", posture: "single", fold: null, regular: true, width: 520, height: 740 });
    await waitFor(page, `document.documentElement.classList.contains("duo-front") && !document.querySelector(".chrome")?.isConnected`);
    assert.equal(await page.eval<boolean>(`document.documentElement.classList.contains("conc-full")`), false);

    await page.setShell({ device: "duo", posture: "book", fold: "455.5,0,40,669", regular: true, width: 951, height: 669 });
    await waitFor(page, `document.querySelector("#starlink-toggle") && document.documentElement.classList.contains("fold-v")`);
    await page.click("#ui-toggle");
    await waitFor(page, `document.querySelector("#ui-sheet").classList.contains("open") && document.querySelector(".ui-pick").getBoundingClientRect().width > 20`);
    const ui = await page.eval<{ textRight: number; pickLeft: number; picks: number; full: boolean; bg: string }>(`(() => {
      const s = document.querySelector("#ui-scroll").getBoundingClientRect();
      const picks = [...document.querySelectorAll(".ui-pick")].map((p) => p.getBoundingClientRect()).filter((r) => r.width > 1);
      return {
        textRight: s.left + s.width,
        pickLeft: Math.min(...picks.map((r) => r.left)),
        picks: picks.length,
        full: document.documentElement.classList.contains("conc-full"),
        bg: getComputedStyle(document.querySelector("#ui-sheet")).backgroundColor,
      };
    })()`);
    assert.equal(ui.full, false);
    assert.equal(ui.picks, 16);
    assert.ok(ui.textRight <= 429.5 + 2, `ui text ${ui.textRight}`);
    assert.ok(ui.pickLeft >= 521.5 - 1, `ui picks ${ui.pickLeft}`);
    assert.equal(ui.bg, "rgba(0, 0, 0, 0)");

    await page.click("#ui-toggle");
    await page.setShell({ device: "phone", posture: null, fold: null, regular: false, width: 390, height: 844 });
    await waitFor(page, `document.querySelector("#net-toggle")`);
    if (!(await page.eval<boolean>(`document.querySelector("#tray").classList.contains("open")`))) await page.click("#net-toggle");
    await sleep(250);
    await page.screenshotTo(`${ART}/shells-after-phone.png`);

    await page.setShell({ device: "duo", posture: "book", fold: "455.5,0,40,669", regular: true, width: 951, height: 669 });
    await sleep(400);
    if (!(await page.eval<boolean>(`document.querySelector("#tray")?.classList.contains("open")`))) await page.click("#net-toggle");
    await sleep(300);
    await page.screenshotTo(`${ART}/shells-after-duo-book.png`);

    await page.setShell({ device: "duo", posture: "open", fold: "0,455.5,669,40", regular: true, width: 669, height: 951 });
    await sleep(400);
    if (!(await page.eval<boolean>(`document.querySelector("#tray")?.classList.contains("open")`))) await page.click("#net-toggle");
    await sleep(300);
    await page.screenshotTo(`${ART}/shells-after-duo-portrait.png`);

    const sizes = await page.eval<{ id: string; w: number; h: number; label: string }[]>(`((ids) => ids.map((id) => {
      const b = document.querySelector('.dock .layer[data-layer="' + id + '"]');
      const r = b.getBoundingClientRect();
      return { id, w: r.width, h: r.height, label: b.getAttribute("aria-label") };
    }))(${JSON.stringify(SHELLS)})`);
    for (const s of sizes) {
      assert.ok(Math.min(s.w, s.h) >= 44 - 0.6, `${s.id} ${s.w}x${s.h}`);
      assert.ok(s.label && s.label.length > 0, s.id);
    }

    await page.click("#ui-toggle");
    await waitFor(page, `document.querySelector("#ui-sheet").classList.contains("open")`);
    await page.click('.ui-pick[data-pick="leo53"]');
    await waitFor(page, `document.querySelector('.ui-grid-ic[data-grid="leo53"] svg')`);
    const match = await page.eval<Record<string, boolean>>(`(() => {
      const sig = (el) => (el?.querySelector("svg")?.innerHTML || "").replace(/\\s+/g, "");
      const out = {};
      for (const id of ${JSON.stringify(SHELLS)}) {
        out[id] = sig(document.querySelector('.dock .layer[data-layer="' + id + '"]')) === sig(document.querySelector('.ui-grid-ic[data-grid="' + id + '"]'))
          && sig(document.querySelector('.ui-pick[data-pick="' + id + '"]')) === sig(document.querySelector('.ui-grid-ic[data-grid="' + id + '"]'));
      }
      out.newestDiffers = sig(document.querySelector('.dock .layer[data-layer="newest"]')) !== sig(document.querySelector('.ui-grid-ic[data-grid="newest"]'));
      out.gatewayDiffers = sig(document.querySelector('.dock .layer[data-layer="gateway"]')) !== sig(document.querySelector('.ui-grid-ic[data-grid="gateway"]'));
      return out;
    })()`);
    for (const id of SHELLS) assert.equal(match[id], true, id);
    assert.equal(match.newestDiffers, true);
    assert.equal(match.gatewayDiffers, true);

    await page.click("#ui-toggle");
    await page.setShell({ device: "phone", posture: null, fold: null, regular: false, width: 390, height: 844 });
    if (!(await page.eval<boolean>(`document.querySelector("#tray")?.classList.contains("open")`))) await page.click("#net-toggle");
    await page.click('.dock .layer[data-layer="leo53"]');
    await waitFor(page, `document.querySelector("#layer-hold.open #bright-save")`);
    const held = await page.eval<{ pill: boolean; buttons: string[]; saveTop: number; holdTop: number }>(`(() => {
      const hold = document.querySelector("#layer-hold");
      const save = document.querySelector("#bright-save").getBoundingClientRect();
      return {
        pill: !!document.querySelector(".hold-split, .sheet-mark"),
        buttons: [...hold.querySelectorAll("button")].map((b) => b.id),
        saveTop: save.top,
        holdTop: hold.getBoundingClientRect().top,
      };
    })()`);
    /* The split off | on pill is gone (Mo, 2026-12-12); the holding area keeps Save and Reset only. */
    assert.equal(held.pill, false);
    assert.deepEqual(held.buttons, ["bright-save", "bright-reset"]);
    assert.ok(Math.abs(held.saveTop - held.holdTop) <= 1, "Save starts the holding column");

    const hit = await page.eval<boolean>(`(() => {
      const b = document.querySelector('.dock .layer[data-layer="gateway"]');
      const r = b.getBoundingClientRect();
      const e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      return !!e?.closest('.layer[data-layer="gateway"]');
    })()`);
    assert.equal(hit, true);

    try {
      await writeFile(`${ART}/conc-pixel-report.json`, JSON.stringify(report, null, 2));
    } catch {
      /* the log line below is the record CI keeps */
    }
    console.log(JSON.stringify(report));
  } finally {
    await session.close();
  }
});
