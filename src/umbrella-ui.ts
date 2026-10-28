/*
 * Info panel: "Umbrella data intake". Paste article text or a free URL, or upload a .txt / .html / .pdf,
 * and see the candidate figures with their source. Everything stays in this device's review queue
 * (localStorage) until exported; the node script (scripts/umbrella-intake.mjs --import) merges the
 * export into public/data/umbrella-intake.json. Nothing here touches chart data.
 */
import "./umbrella-ui.css";
import { publicUrl } from "./public-url";
import {
  emptyQueue, formatAmount, hostOf, intake, isPaidSource, mergeQueues, PaidSourceError, pdfToText,
  type Figure, type IntakeQueue, type IntakeSource,
} from "./umbrella-intake";

const STORE = "meshweave.umbrella-intake";
const MAX_FILE = 15 * 1024 * 1024;

function esc(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

function loadLocal(): IntakeQueue {
  try {
    const raw = localStorage.getItem(STORE);
    return raw ? (JSON.parse(raw) as IntakeQueue) : emptyQueue();
  } catch {
    return emptyQueue();
  }
}

function saveLocal(q: IntakeQueue): void {
  try {
    localStorage.setItem(STORE, JSON.stringify(q));
  } catch {
    /* private mode: the session still works, it just is not kept */
  }
}

async function inflateWeb(data: Uint8Array): Promise<Uint8Array> {
  const ds = new DecompressionStream("deflate");
  const out = new Blob([data as BlobPart]).stream().pipeThrough(ds);
  return new Uint8Array(await new Response(out).arrayBuffer());
}

const STATUS_LABEL: Record<Figure["status"], string> = {
  ready: "Filing / company · ready to review",
  corroborated: "Two sources agree",
  unconfirmed: "Estimate · one report",
  "needs-approval": "Waits for approval",
};

function figureRow(f: Figure, src: IntakeSource | undefined): string {
  const when = f.period ?? f.date ?? "no date";
  const link = src?.url ? `<a href="${esc(src.url)}" target="_blank" rel="noreferrer">${esc(src.outlet)}</a>` : esc(src?.outlet ?? "");
  return `<li class="ix-fig st-${f.status}">
    <div class="ix-fig-head"><b>${esc(f.company ?? "?")}</b> · ${esc(f.metric)} · <b>${esc(formatAmount(f))}</b> · ${esc(when)}
      <span class="ix-chip">${esc(STATUS_LABEL[f.status])}</span></div>
    <q class="ix-snip">${esc(f.snippet)}</q>
    <div class="ix-src">${esc(src?.title ?? "")}${src ? " — " : ""}${link}${src?.date ? `, ${esc(src.date)}` : ""}${f.flags.length ? ` <small>(${esc(f.flags.join("; "))})</small>` : ""}</div>
  </li>`;
}

export async function fillUmbrellaIntake(root: ParentNode): Promise<void> {
  const box = root.querySelector<HTMLElement>("#umbrella-intake-box");
  if (!box) return;
  let shipped = emptyQueue();
  try {
    const res = await fetch(publicUrl("data/umbrella-intake.json"), { cache: "no-store" });
    if (res.ok) shipped = (await res.json()) as IntakeQueue;
  } catch {
    /* offline: local queue only */
  }
  let local = loadLocal();

  box.innerHTML = `
    <p class="fcc-note">Paste article text or a free link, or add a file (.txt, .html, .pdf). Figures go to a review
    queue with their source, never straight into the umbrella chart. Free sources only; no sign-ins. One news report
    stays an estimate until a second source agrees, and merger or deal terms always wait for approval.</p>
    <textarea class="ix-text" rows="4" placeholder="Paste article text, or a link"></textarea>
    <div class="ix-row">
      <input class="ix-in" data-k="title" placeholder="Title" />
      <input class="ix-in" data-k="outlet" placeholder="Outlet" />
      <input class="ix-in" data-k="date" placeholder="Date (YYYY-MM-DD)" />
    </div>
    <div class="ix-row">
      <label class="ix-btn ix-file">File<input type="file" accept=".txt,.md,.html,.htm,.pdf,text/plain,text/html,application/pdf" hidden /></label>
      <button type="button" class="ix-btn" data-act="extract">Extract</button>
      <button type="button" class="ix-btn" data-act="export">Export queue</button>
      <button type="button" class="ix-btn" data-act="clear">Clear this device</button>
    </div>
    <p class="ix-msg fcc-note" aria-live="polite"></p>
    <ul class="ix-figs"></ul>`;

  const text = box.querySelector<HTMLTextAreaElement>(".ix-text")!;
  const input = (k: string) => box.querySelector<HTMLInputElement>(`.ix-in[data-k="${k}"]`)!.value.trim() || null;
  const msg = box.querySelector<HTMLElement>(".ix-msg")!;
  const list = box.querySelector<HTMLElement>(".ix-figs")!;
  const fileIn = box.querySelector<HTMLInputElement>('input[type="file"]')!;

  const render = () => {
    const q = mergeQueues(shipped, local, local.updatedAt ?? shipped.updatedAt ?? new Date(0).toISOString());
    const src = new Map(q.sources.map((s) => [s.id, s]));
    const order: Figure["status"][] = ["needs-approval", "ready", "corroborated", "unconfirmed"];
    const figs = [...q.figures].sort((a, b) => order.indexOf(a.status) - order.indexOf(b.status) || (b.date ?? "").localeCompare(a.date ?? ""));
    list.innerHTML = figs.slice(0, 60).map((f) => figureRow(f, src.get(f.sourceId))).join("");
    if (!figs.length) list.innerHTML = `<li class="fcc-note">Queue is empty.</li>`;
  };

  const run = (body: string, via: IntakeSource["via"], url: string | null, fileName?: string) => {
    try {
      const res = intake(local, { text: body, url, via, fileName, title: input("title"), outlet: input("outlet"), date: input("date") });
      local = res.queue;
      saveLocal(local);
      const waits = res.added ? res.figures.filter((f) => f.needsApproval).length : 0;
      msg.textContent = `${res.duplicate ? "Already queued. " : ""}${res.added} new figure${res.added === 1 ? "" : "s"} from ${res.source.outlet}` +
        (waits ? `, ${waits} waiting for approval.` : ".") + (res.figures.length ? "" : " No amounts found.");
      render();
    } catch (err) {
      msg.textContent = err instanceof PaidSourceError ? err.message : `Could not read that: ${err instanceof Error ? err.message : String(err)}`;
    }
  };

  box.addEventListener("click", async (ev) => {
    const act = (ev.target as HTMLElement).closest<HTMLElement>("[data-act]")?.dataset.act;
    if (act === "extract") {
      const raw = text.value.trim();
      if (!raw) return void (msg.textContent = "Paste some text or a link first.");
      const onlyUrl = /^https?:\/\/\S+$/i.test(raw);
      if (!onlyUrl) {
        const url = raw.match(/^https?:\/\/\S+/i)?.[0] ?? null;
        return run(url ? raw.slice(url.length).trim() : raw, "paste", url);
      }
      if (isPaidSource(raw, input("outlet"))) return void (msg.textContent = new PaidSourceError(hostOf(raw)).message);
      msg.textContent = "Fetching…";
      try {
        const res = await fetch(raw);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const type = res.headers.get("content-type") ?? "";
        const body = /pdf/i.test(type) ? await pdfToText(new Uint8Array(await res.arrayBuffer()), inflateWeb) : await res.text();
        run(body, "url", raw);
      } catch {
        msg.textContent = "That site does not let the app read it directly. Paste the link on the first line, then the article text below it.";
      }
    } else if (act === "export") {
      const json = JSON.stringify(local, null, 1);
      const blob = new Blob([json], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "meshweave-umbrella-intake.json";
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      try {
        await navigator.clipboard.writeText(json);
        msg.textContent = `Exported ${local.figures.length} figures (also copied). Merge with: npm run umbrella:intake -- --import <file>`;
      } catch {
        msg.textContent = `Exported ${local.figures.length} figures. Merge with: npm run umbrella:intake -- --import <file>`;
      }
    } else if (act === "clear") {
      local = emptyQueue();
      saveLocal(local);
      msg.textContent = "Cleared this device's queue. The shipped queue is unchanged.";
      render();
    }
  });

  fileIn.addEventListener("change", async () => {
    const file = fileIn.files?.[0];
    fileIn.value = "";
    if (!file) return;
    if (file.size > MAX_FILE) return void (msg.textContent = "That file is over 15 MB.");
    const url = text.value.trim().match(/^https?:\/\/\S+/i)?.[0] ?? null;
    try {
      const body = /\.pdf$/i.test(file.name) || file.type === "application/pdf"
        ? await pdfToText(new Uint8Array(await file.arrayBuffer()), inflateWeb)
        : await file.text();
      if (!body.trim()) return void (msg.textContent = `${file.name}: no text found (a scanned PDF?). Paste the text instead.`);
      run(body, "file", url, file.name);
    } catch (err) {
      msg.textContent = `Could not read ${file.name}: ${err instanceof Error ? err.message : String(err)}`;
    }
  });

  render();
}
