import { LAYER_HINT, LAYER_INFO, LAYER_LABEL, LAYER_ORDER, LAYER_SWATCH, type CatalogSource, type LayerId } from "./types";
import { sourceLabel } from "./catalog";

const ICONS: Record<LayerId, string> = {
  leo53: `<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.4">
    <rect x="10" y="11" width="6" height="4" rx="0.6"/>
    <path d="M4 13h6M16 13h6"/>
    <path d="M6 10.5v5M20 10.5v5"/>
    <circle cx="13" cy="13" r="1.1" fill="currentColor" stroke="none"/>
  </svg>`,
  leo43: `<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.4">
    <path d="M13 8.5 16.5 13 13 17.5 9.5 13Z"/>
    <path d="M4 13h5.5M16.5 13H22"/>
  </svg>`,
  polar: `<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.4">
    <ellipse cx="13" cy="13" rx="8" ry="3.2"/>
    <path d="M13 5v16"/>
    <circle cx="13" cy="7.2" r="1.15" fill="currentColor" stroke="none"/>
    <circle cx="13" cy="18.8" r="1.15" fill="currentColor" stroke="none"/>
  </svg>`,
  raising: `<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.4">
    <rect x="10.2" y="13" width="5.6" height="3.4" rx="0.5"/>
    <path d="M5 14.7h5.2M16.8 14.7H21"/>
    <path d="M13 5.5 10.2 9.5h5.6Z" fill="currentColor" stroke="none"/>
  </svg>`,
  deorbit: `<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.4">
    <rect x="10.2" y="8.2" width="5.6" height="3.4" rx="0.5"/>
    <path d="M5 9.9h5.2M16.8 9.9H21"/>
    <path d="M13 21 10.2 16.6h5.6Z" fill="currentColor" stroke="none"/>
  </svg>`,
  gateway: `<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.4">
    <path d="M7 18.5h12"/>
    <path d="M13 18.5 8.5 10.5h9Z"/>
    <path d="M9.6 8.2a4.6 4.6 0 0 1 6.8 0"/>
    <path d="M11.1 6.4a2.7 2.7 0 0 1 3.8 0"/>
  </svg>`,
  planned: `<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="2 1.6">
    <path d="M7 18.5h12"/>
    <path d="M13 18.5 8.5 10.5h9Z"/>
  </svg>`,
  isl: `<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.4">
    <circle cx="6.5" cy="13" r="2"/>
    <circle cx="19.5" cy="13" r="2"/>
    <path d="M8.7 13h8.6" stroke-width="1.6"/>
  </svg>`,
  feeder: `<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.4">
    <circle cx="13" cy="6.8" r="2"/>
    <path d="M13 9v6.2"/>
    <path d="M8 20.2h10"/>
    <path d="M13 15.2 9.4 20.2h7.2Z"/>
  </svg>`,
};

const NETWORK_ICON = `<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.45">
  <rect x="10" y="11.2" width="6" height="3.6" rx="0.5"/>
  <path d="M4.2 13h5.8M16 13h5.8"/>
  <path d="M6.2 10.6v4.8M19.8 10.6v4.8"/>
  <circle cx="13" cy="13" r="1" fill="currentColor" stroke="none"/>
  <path d="M8.2 7.2a7.2 7.2 0 0 1 9.6 0M9.6 5.4a9.4 9.4 0 0 1 6.8 0" stroke-width="1.2"/>
</svg>`;

/** SpaceX-flavored waypoint: gold pin, hexagonal Starlink dish, look-plume. */
const DISH_ICON = `<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.45">
  <path d="M13 22.4 8.2 14.6a5.4 5.4 0 1 1 9.6 0Z" fill="rgba(224,180,58,0.16)"/>
  <path d="M13 22.4 8.2 14.6a5.4 5.4 0 1 1 9.6 0Z"/>
  <rect x="10.2" y="8.1" width="5.6" height="2.2" rx="0.4" transform="rotate(-18 13 9.2)" fill="currentColor" stroke="none"/>
  <path d="M13 10.6v2.4"/>
  <path d="M11.2 6.4 13 4.4 14.8 6.4" stroke-linejoin="round"/>
</svg>`;

const ABOUT_ICON = `<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.5">
  <circle cx="13" cy="13" r="8.2"/>
  <path d="M13 11.2v6.2" stroke-linecap="round"/>
  <circle cx="13" cy="8.4" r="1" fill="currentColor" stroke="none"/>
</svg>`;

const INFO_SMALL = `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5">
  <circle cx="8" cy="8" r="6"/>
  <path d="M8 7.2v3.6" stroke-linecap="round"/>
  <circle cx="8" cy="5.2" r="0.7" fill="currentColor" stroke="none"/>
</svg>`;

export type HudState = {
  visible: Record<LayerId, boolean>;
  counts: Record<LayerId, number>;
};

export function createHud(
  root: HTMLElement,
  onToggle: (id: LayerId) => void,
  onDish: () => void,
  onRestoreAll: () => void,
) {
  root.innerHTML = `
    <div class="toolbar">
      <button type="button" class="layer net-btn on" id="net-toggle" aria-pressed="true" aria-expanded="false" aria-controls="dock" title="Starlink network — tap to show layer toggles. Tap again if the sky is empty to turn every layer back on.">
        ${NETWORK_ICON}
      </button>
      <button type="button" class="layer dish-btn" id="dish-toggle" aria-pressed="false" title="This dish — poll GPS and look angle, lock the path to the satellite it is staring at">
        ${DISH_ICON}
      </button>
      <button type="button" class="layer about-btn" id="info-toggle" aria-expanded="false" aria-controls="info-body" title="About">
        ${ABOUT_ICON}
      </button>
    </div>
    <div class="dock" id="dock"></div>
    <aside class="info-panel" id="info-tab">
      <div class="info-body" id="info-body">
        <p class="brand">OrbitWeave</p>
        <p class="credit">
          Designed by Anthony Taves.<br />
          Made with Grok, from xAI.
        </p>
        <p>
          Live positions of every published Starlink spacecraft on a black Earth,
          propagated with SGP4 from public orbital data.
        </p>
        <h2>Sky</h2>
        <p>
          Catalog from CelesTrak. Primary feed is Supplemental GP, which T.S. Kelso
          fits to SpaceX’s public ephemerides. Fallback is the operational GP / TLE group.
          SpaceX also posts 72-hour Modified ITC ephemeris files, refreshed about every
          eight hours, at
          <a href="https://api.starlink.com/public-files/ephemerides/README.md" target="_blank" rel="noreferrer">api.starlink.com</a>.
        </p>
        <h2>Ground</h2>
        <p>
          Gateway markers come from FCC IBFS filings and the community list published as
          <a href="https://huggingface.co/datasets/juliensimon/starlink-ground-stations" target="_blank" rel="noreferrer">juliensimon/starlink-ground-stations</a>
          (CC-BY-4.0): 250 operational, 53 planned.
        </p>
        <h2>This dish</h2>
        <p>
          On the Starlink LAN the app polls the user terminal at 192.168.100.1 for GPS
          and boresight azimuth / elevation. That look vector is drawn as a holographic
          beam from the dish into space, then matched to the nearest TLE spacecraft.
          The gold path is a modeled dish → serving satellite → laser hops → gateway
          route locked to that bird. Consumer firmware does not publish the live hop
          chain or a satellite ID — the lock is geometric.
        </p>
        <h2>Gold lines</h2>
        <p>
          Starlink does not publish live per-user traffic. Laser mesh is a geometric
          4-neighbor model. Tap the Earth to drop extra user terminals. Not SpaceX routing.
        </p>
        <h2>Error</h2>
        <p>
          SGP4 is an approximation. Maneuvers, drag, and stale elements show up as
          kilometers of error — typically about a degree at shell altitude. Click a
          satellite for name, NORAD id, and current altitude.
        </p>
        <h2>Colophon</h2>
        <p>
          Conceived and designed by Anthony Taves. Written with Grok, xAI’s model,
          in 2026. The sky is CelesTrak and SpaceX’s public ephemerides; the ground
          is community gateway filings. Not an official SpaceX, Starlink, or xAI
          product — just a globe made in their orbit.
        </p>
      </div>
    </aside>
    <div class="credit-line">Designed by Anthony Taves · Grok / xAI</div>
    <div class="status" id="status-line">Loading element sets…</div>
    <div class="clock" id="clock"></div>
    <div class="inspect" id="inspect"></div>
    <div class="load" id="load"><div class="bar"><i></i></div><div id="load-text">Fetching catalog</div></div>
  `;

  const dock = root.querySelector("#dock")!;
  const layerInfo = document.createElement("aside");
  layerInfo.className = "layer-info";
  layerInfo.id = "layer-info";
  root.appendChild(layerInfo);

  for (const id of LAYER_ORDER) {
    const info = LAYER_INFO[id];
    const chip = document.createElement("div");
    chip.className = "chip";
    chip.innerHTML = `
      <button type="button" class="layer" data-layer="${id}" aria-pressed="true" aria-label="${LAYER_LABEL[id]}" title="${LAYER_HINT[id]}" style="color:${LAYER_SWATCH[id]}">
        ${ICONS[id]}<span class="sr" data-count>0</span>
      </button>
      <button type="button" class="chip-info" data-info="${id}" title="${info.name} — type and capabilities" aria-expanded="false">${INFO_SMALL}</button>
    `;
    dock.appendChild(chip);
    chip.querySelector(".layer")?.addEventListener("click", () => onToggle(id));
    chip.querySelector(".chip-info")?.addEventListener("click", (ev) => {
      ev.stopPropagation();
      const closing = layerInfo.classList.contains("open") && layerInfo.dataset.layer === id;
      for (const b of root.querySelectorAll(".chip-info")) {
        b.classList.toggle("on", !closing && (b as HTMLElement).dataset.info === id);
        b.setAttribute("aria-expanded", String(!closing && (b as HTMLElement).dataset.info === id));
      }
      if (closing) {
        layerInfo.classList.remove("open");
        layerInfo.dataset.layer = "";
        layerInfo.innerHTML = "";
        return;
      }
      layerInfo.dataset.layer = id;
      layerInfo.classList.add("open");
      layerInfo.innerHTML = LAYER_ORDER.map((lid) => {
        const row = LAYER_INFO[lid];
        return `<section class="sheet-row${lid === id ? " focus" : ""}" id="sheet-${lid}" style="border-left-color:${LAYER_SWATCH[lid]}">
          <h2>${row.name}</h2>
          <p class="sheet-type">${row.type}</p>
          <p>${row.capabilities}</p>
          <p>${row.detail}</p>
        </section>`;
      }).join("");
      requestAnimationFrame(() => {
        root.querySelector(`#sheet-${id}`)?.scrollIntoView({ block: "nearest", behavior: "smooth" });
      });
    });
  }

  const netBtn = root.querySelector<HTMLButtonElement>("#net-toggle")!;
  const syncNet = () => {
    const anyOn = [...root.querySelectorAll<HTMLElement>(".layer[data-layer]")].some(
      (b) => b.getAttribute("aria-pressed") === "true",
    );
    netBtn.classList.toggle("on", anyOn);
    netBtn.setAttribute("aria-pressed", String(anyOn));
  };
  netBtn.addEventListener("click", () => {
    const anyOn = [...root.querySelectorAll<HTMLElement>(".layer[data-layer]")].some(
      (b) => b.getAttribute("aria-pressed") === "true",
    );
    if (!anyOn) onRestoreAll();
    const open = !dock.classList.contains("open");
    dock.classList.toggle("open", open);
    root.classList.toggle("dock-open", open);
    netBtn.setAttribute("aria-expanded", String(open));
    if (!open) {
      layerInfo.classList.remove("open");
      layerInfo.innerHTML = "";
      for (const b of root.querySelectorAll(".chip-info")) {
        b.classList.remove("on");
        b.setAttribute("aria-expanded", "false");
      }
    }
    syncNet();
  });

  root.querySelector("#dish-toggle")?.addEventListener("click", onDish);

  const tab = root.querySelector<HTMLElement>("#info-tab")!;
  const toggle = root.querySelector<HTMLButtonElement>("#info-toggle")!;
  toggle.addEventListener("click", () => {
    const open = !tab.classList.contains("open");
    tab.classList.toggle("open", open);
    toggle.classList.toggle("on", open);
    toggle.setAttribute("aria-expanded", String(open));
    if (open) {
      layerInfo.classList.remove("open");
      layerInfo.innerHTML = "";
      for (const b of root.querySelectorAll(".chip-info")) {
        b.classList.remove("on");
        b.setAttribute("aria-expanded", "false");
      }
    }
  });

  return {
    setStatus(text: string) {
      const el = root.querySelector("#status-line");
      if (el) el.textContent = text;
    },
    setLoading(text: string | null) {
      const wrap = root.querySelector("#load");
      const label = root.querySelector("#load-text");
      if (!wrap) return;
      if (text == null) wrap.classList.add("hide");
      else {
        wrap.classList.remove("hide");
        if (label) label.textContent = text;
      }
    },
    setCounts(counts: Record<LayerId, number>) {
      for (const btn of root.querySelectorAll<HTMLElement>(".layer[data-layer]")) {
        const id = btn.dataset.layer as LayerId;
        const n = counts[id] ?? 0;
        const el = btn.querySelector("[data-count]");
        if (el) el.textContent = n.toLocaleString();
        btn.title = `${LAYER_LABEL[id]} · ${n.toLocaleString()} — ${LAYER_HINT[id]}`;
      }
    },
    setPressed(id: LayerId, on: boolean) {
      const btn = root.querySelector(`.layer[data-layer="${id}"]`);
      btn?.setAttribute("aria-pressed", String(on));
      const anyOn = [...root.querySelectorAll<HTMLElement>(".layer[data-layer]")].some(
        (b) => b.getAttribute("aria-pressed") === "true",
      );
      const net = root.querySelector("#net-toggle");
      net?.classList.toggle("on", anyOn);
      net?.setAttribute("aria-pressed", String(anyOn));
    },
    setClock(date: Date) {
      const el = root.querySelector("#clock");
      if (el) el.textContent = `${date.toISOString().slice(0, 19)}Z  UTC`;
    },
    setInspect(html: string | null) {
      const el = root.querySelector("#inspect");
      if (!el) return;
      if (!html) {
        el.classList.remove("show");
        el.innerHTML = "";
        return;
      }
      el.classList.add("show");
      el.innerHTML = html;
    },
    setSource(source: CatalogSource) {
      this.setStatus(sourceLabel(source));
    },
    setDishArmed(on: boolean) {
      const btn = root.querySelector("#dish-toggle");
      btn?.classList.toggle("on", on);
      btn?.setAttribute("aria-pressed", String(on));
    },
  };
}
