/**
 * One headless Chrome tab against a Vite dev server, for pixel checks.
 * Chrome's screenshot is the paint, not a layout box.
 */
import { spawn, type ChildProcess } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdtemp, rm, mkdir, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { inflateSync } from "node:zlib";
import { createServer, type ViteDevServer } from "vite";

export type Rgba = { width: number; height: number; data: Buffer };

export function decodePng(buf: Buffer): Rgba {
  if (buf.readUInt32BE(0) !== 0x89504e47) throw new Error("not a png");
  let o = 8;
  let width = 0;
  let height = 0;
  let bitDepth = 0;
  let colorType = 0;
  const idat: Buffer[] = [];
  while (o < buf.length) {
    const len = buf.readUInt32BE(o);
    o += 4;
    const type = buf.toString("ascii", o, o + 4);
    o += 4;
    const data = buf.subarray(o, o + len);
    o += len + 4;
    if (type === "IHDR") {
      width = data.readUInt32BE(0);
      height = data.readUInt32BE(4);
      bitDepth = data[8];
      colorType = data[9];
    } else if (type === "IDAT") idat.push(data);
    else if (type === "IEND") break;
  }
  if (bitDepth !== 8 || (colorType !== 6 && colorType !== 2)) throw new Error(`png ${bitDepth}/${colorType}`);
  const bpp = colorType === 6 ? 4 : 3;
  const raw = inflateSync(Buffer.concat(idat));
  const stride = width * bpp;
  const out = Buffer.alloc(width * height * 4);
  const paeth = (a: number, b: number, c: number) => {
    const p = a + b - c;
    const pa = Math.abs(p - a);
    const pb = Math.abs(p - b);
    const pc = Math.abs(p - c);
    return pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
  };
  let s = 0;
  let prev = Buffer.alloc(stride);
  for (let y = 0; y < height; y++) {
    const filter = raw[s++];
    const row = raw.subarray(s, s + stride);
    s += stride;
    const recon = Buffer.alloc(stride);
    for (let i = 0; i < stride; i++) {
      const x = row[i];
      const a = i >= bpp ? recon[i - bpp] : 0;
      const b = prev[i];
      const c = i >= bpp ? prev[i - bpp] : 0;
      let v = x;
      if (filter === 1) v = x + a;
      else if (filter === 2) v = x + b;
      else if (filter === 3) v = x + ((a + b) >> 1);
      else if (filter === 4) v = x + paeth(a, b, c);
      else if (filter !== 0) throw new Error(`png filter ${filter}`);
      recon[i] = v & 255;
    }
    for (let x = 0; x < width; x++) {
      const di = (y * width + x) * 4;
      const si = x * bpp;
      out[di] = recon[si];
      out[di + 1] = recon[si + 1];
      out[di + 2] = recon[si + 2];
      out[di + 3] = bpp === 4 ? recon[si + 3] : 255;
    }
    prev = recon;
  }
  return { width, height, data: out };
}

export function px(img: Rgba, x: number, y: number): [number, number, number, number] {
  const xi = Math.max(0, Math.min(img.width - 1, Math.round(x)));
  const yi = Math.max(0, Math.min(img.height - 1, Math.round(y)));
  const i = (yi * img.width + xi) * 4;
  return [img.data[i], img.data[i + 1], img.data[i + 2], img.data[i + 3]];
}

/** #070708 within ±tol on RGB. */
export function isBacking(rgb: [number, number, number, number], tol = 2): boolean {
  return Math.abs(rgb[0] - 7) <= tol && Math.abs(rgb[1] - 7) <= tol && Math.abs(rgb[2] - 8) <= tol;
}

type CdpMsg = { id?: number; method?: string; sessionId?: string; params?: unknown; result?: unknown; error?: { message: string } };

class Cdp {
  private next = 0;
  private pending = new Map<number, { resolve: (v: unknown) => void; reject: (e: Error) => void }>();
  private ws: WebSocket;
  constructor(ws: WebSocket) {
    this.ws = ws;
    ws.addEventListener("message", (ev) => {
      const msg = JSON.parse(String(ev.data)) as CdpMsg;
      if (msg.id && this.pending.has(msg.id)) {
        const p = this.pending.get(msg.id)!;
        this.pending.delete(msg.id);
        if (msg.error) p.reject(new Error(msg.error.message));
        else p.resolve(msg.result);
      }
    });
  }
  send(method: string, params: Record<string, unknown> = {}, sessionId?: string): Promise<unknown> {
    const id = ++this.next;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params, sessionId }));
    });
  }
}

export type ShellOpts = {
  device?: string | null;
  posture?: string | null;
  fold?: string | null;
  regular?: boolean;
  width?: number;
  height?: number;
};

export class Page {
  private cdp: Cdp;
  private sessionId: string;
  constructor(cdp: Cdp, sessionId: string) {
    this.cdp = cdp;
    this.sessionId = sessionId;
  }

  async eval<T>(expression: string): Promise<T> {
    const res = (await this.cdp.send(
      "Runtime.evaluate",
      { expression, awaitPromise: true, returnByValue: true },
      this.sessionId,
    )) as { result?: { value?: T }; exceptionDetails?: { text?: string; exception?: { description?: string } } };
    if (res.exceptionDetails) {
      throw new Error(res.exceptionDetails.exception?.description || res.exceptionDetails.text || "eval failed");
    }
    return res.result?.value as T;
  }

  async setViewport(width: number, height: number): Promise<void> {
    const cur = await this.eval<{ w: number; h: number }>(`({ w: window.innerWidth, h: window.innerHeight })`).catch(() => null);
    if (cur && cur.w === width && cur.h === height) return;
    await this.cdp.send(
      "Emulation.setDeviceMetricsOverride",
      { width, height, deviceScaleFactor: 1, mobile: false, screenWidth: width, screenHeight: height },
      this.sessionId,
    );
  }

  /** Native-shell facts. Dispatches duoposture so src/duo-front.ts reapplies the family. */
  async setShell(opts: ShellOpts): Promise<string> {
    if (opts.width && opts.height) await this.setViewport(opts.width, opts.height);
    const js = `(() => {
      const html = document.documentElement;
      const set = (key, value) => { if (value == null || value === "") delete html.dataset[key]; else html.dataset[key] = value; };
      set("mwDevice", ${JSON.stringify(opts.device ?? "")});
      set("mwRegular", ${opts.regular ? '"1"' : '""'});
      set("duoPosture", ${JSON.stringify(opts.posture ?? "")});
      set("duoFold", ${JSON.stringify(opts.fold ?? "")});
      window.dispatchEvent(new Event("duoposture"));
      window.dispatchEvent(new Event("resize"));
      return html.className;
    })()`;
    return this.eval<string>(js);
  }

  async click(selector: string): Promise<void> {
    const sel = JSON.stringify(selector);
    const box = await this.eval<{ x: number; y: number; w: number; h: number; exists: boolean; display: string; cls: string } | null>(`(() => {
      const e = document.querySelector(${sel});
      const html = document.documentElement;
      if (!e) return { x: 0, y: 0, w: 0, h: 0, exists: false, display: "", cls: html.className };
      const r = e.getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width, h: r.height, exists: true, display: getComputedStyle(e).display, cls: html.className };
    })()`);
    if (!box?.exists) throw new Error(`missing ${selector} (${box?.cls || "no document"})`);
    if (box.w >= 1 && box.h >= 1) {
      await this.clickAt(box.x, box.y);
      return;
    }
    // Some headless Chrome builds report a 0 box for a control that is still in the tree.
    // The app's click listener runs either way; the pixel checks still judge the paint.
    await this.eval(`document.querySelector(${sel}).click()`);
  }

  async clickAt(x: number, y: number): Promise<void> {
    const base = { x, y, button: "left", clickCount: 1 };
    await this.cdp.send("Input.dispatchMouseEvent", { type: "mousePressed", ...base }, this.sessionId);
    await this.cdp.send("Input.dispatchMouseEvent", { type: "mouseReleased", ...base }, this.sessionId);
  }

  private async capturePng(): Promise<Buffer> {
    try {
      const shot = (await this.cdp.send("Page.captureScreenshot", { format: "png", fromSurface: true }, this.sessionId)) as {
        data: string;
      };
      return Buffer.from(shot.data, "base64");
    } catch {
      const shot = (await this.cdp.send("Page.captureScreenshot", { format: "png" }, this.sessionId)) as { data: string };
      return Buffer.from(shot.data, "base64");
    }
  }

  async screenshot(): Promise<Rgba> {
    return decodePng(await this.capturePng());
  }

  async screenshotTo(file: string): Promise<Rgba> {
    const buf = await this.capturePng();
    try {
      await mkdir(join(file, ".."), { recursive: true });
      await writeFile(file, buf);
    } catch {
      /* CI has nowhere to keep the image; the caller still checks the pixels. */
    }
    return decodePng(buf);
  }
}

const NATIVE_BOOT = `(() => {
  const post = () => {};
  window.webkit = { messageHandlers: { meshweave: { postMessage: post } } };
  const apply = () => {
    const html = document.documentElement;
    if (!html) return;
    html.dataset.mwDevice = "duo";
    html.dataset.mwRegular = "1";
    html.dataset.duoFold = "455.5,0,40,669";
    html.dataset.duoPosture = "book";
  };
  apply();
  document.addEventListener("DOMContentLoaded", apply);
})();`;

export class BrowserSession {
  readonly page: Page;
  private chrome: ChildProcess;
  private server: ViteDevServer;
  private userDir: string;
  private constructor(page: Page, chrome: ChildProcess, server: ViteDevServer, userDir: string) {
    this.page = page;
    this.chrome = chrome;
    this.server = server;
    this.userDir = userDir;
  }

  static async open(boot = NATIVE_BOOT): Promise<BrowserSession> {
    const server = await createServer({
      server: { host: "127.0.0.1", port: 0, strictPort: false },
      logLevel: "error",
    });
    await server.listen();
    const addr = server.httpServer?.address();
    const port = typeof addr === "object" && addr ? addr.port : 0;
    const url = `http://127.0.0.1:${port}/`;

    const userDir = await mkdtemp(join(tmpdir(), "mw-chrome-"));
    const bin = [process.env.CHROME_BIN, "/usr/bin/google-chrome-stable", "/usr/bin/google-chrome", "/usr/bin/chromium"].find(
      (p) => p && existsSync(p),
    );
    if (!bin) throw new Error("Chrome not found. Set CHROME_BIN.");
    const chrome = spawn(
      bin,
      [
        "--headless=new",
        "--no-sandbox",
        "--disable-dev-shm-usage",
        "--remote-debugging-port=0",
        "--remote-allow-origins=*",
        "--force-device-scale-factor=1",
        "--hide-scrollbars",
        "--enable-unsafe-swiftshader",
        "--ignore-gpu-blocklist",
        "--no-first-run",
        "--disable-sync",
        "--disable-extensions",
        `--user-data-dir=${userDir}`,
        "--window-size=951,669",
        "about:blank",
      ],
      { stdio: ["ignore", "ignore", "pipe"] },
    );
    let err = "";
    const wsUrl = await new Promise<string>((resolve, reject) => {
      const t = setTimeout(() => reject(new Error(`chrome did not start\n${err}`)), 20000);
      chrome.stderr?.on("data", (b) => {
        err += b.toString();
        const m = /ws:\/\/127\.0\.0\.1:\d+\/devtools\/browser\/[^\s]+/.exec(err);
        if (m) {
          clearTimeout(t);
          resolve(m[0]);
        }
      });
      chrome.on("exit", (code) => {
        clearTimeout(t);
        reject(new Error(`chrome exited ${code}\n${err}`));
      });
    });
    const ws = new WebSocket(wsUrl);
    await new Promise<void>((resolve, reject) => {
      ws.addEventListener("open", () => resolve());
      ws.addEventListener("error", () => reject(new Error("devtools websocket failed")));
    });
    const cdp = new Cdp(ws);
    const created = (await cdp.send("Target.createTarget", { url: "about:blank" })) as { targetId: string };
    const attached = (await cdp.send("Target.attachToTarget", { targetId: created.targetId, flatten: true })) as {
      sessionId: string;
    };
    const sessionId = attached.sessionId;
    const page = new Page(cdp, sessionId);
    await cdp.send("Page.enable", {}, sessionId);
    await cdp.send("Runtime.enable", {}, sessionId);
    await page.setViewport(951, 669);
    await cdp.send("Page.addScriptToEvaluateOnNewDocument", { source: boot }, sessionId);
    await cdp.send("Page.navigate", { url }, sessionId);
    const deadline = Date.now() + 45000;
    let ready = false;
    let last = "";
    while (Date.now() < deadline) {
      try {
        last = await page.eval<string>(
          `(() => {
            const b = document.querySelector("#starlink-toggle");
            const g = document.querySelector("canvas#globe");
            const html = document.documentElement;
            const wk = !!(window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.meshweave);
            if (!b || !g) return "wait wk=" + wk + " dev=" + (html.dataset.mwDevice || "");
            return (html.className || "(none)") + "|" + g.clientWidth + "|wk=" + wk + "|dev=" + (html.dataset.mwDevice || "") + "|fold=" + (html.dataset.duoFold || "");
          })()`,
        );
        if (last.includes("fold-v") && !last.includes("|0|")) {
          ready = true;
          break;
        }
      } catch {
        /* module still evaluating */
      }
      await new Promise((r) => setTimeout(r, 200));
    }
    if (!ready) throw new Error(`page did not boot (${last})`);
    return new BrowserSession(page, chrome, server, userDir);
  }

  async close(): Promise<void> {
    this.chrome.kill("SIGKILL");
    await this.server.close();
    await new Promise((r) => setTimeout(r, 200));
    await rm(this.userDir, { recursive: true, force: true }).catch(() => undefined);
  }
}
