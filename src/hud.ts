import { publicUrl } from "./public-url";
import { lookCss } from "./color";
import { factoryLookFor, migrateRetiredHue, type LayerLook } from "./factory-look";
import { CLASS_SPECS, FCC_SHELLS, solarKw } from "./capacity";
import { tintStarlinkPage } from "./s-tint";
import { factoryState } from "./factory-reset";
import { clearConcordanceSelection, concordanceMayHave, ecfsFilingId, focusConcordance, mountConcordance } from "./fcc-concordance";
import { isLandscapeDuoSplit } from "./duo-landscape";
import { layoutFamily } from "./duo-front";
import { RESET_ICON } from "./icons";
import { FOLD_CLEAR } from "./routing";
import { packStack, STACK_GAP, type Band } from "./stack-wrap";
import {
  FLEET_LAYERS,
  GLOBE_LAYERS,
  LAYER_HINT,
  LAYER_INFO,
  LAYER_LABEL,
  LAYER_ORDER,
  LAYER_SWATCH,
  type CatalogSource,
  type LayerId,
} from "./types";

/** Satellite glyph for highlights that are not an orbital shell. Shell chips use the Ui page marks. */
const SAT_BODY = `<g stroke-linejoin="round" stroke-linecap="round">
    <rect x="10.4" y="10.4" width="5.2" height="5.2" rx="1.1" fill="currentColor" fill-opacity="0.35"/>
    <path d="M10.4 13H8.6M15.6 13h1.8"/>
    <rect x="1.8" y="8.6" width="6.8" height="8.8" rx="0.7" stroke-width="1.3"/>
    <rect x="17.4" y="8.6" width="6.8" height="8.8" rx="0.7" stroke-width="1.3"/>
    <path d="M5.2 8.6v8.8M20.8 8.6v8.8M1.8 13h6.8M17.4 13h6.8" stroke-width="0.8"/>
  </g>`;

function satGlyph(badge: string): string {
  return `<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.6">${SAT_BODY}${badge}</svg>`;
}

function badgeText(t: string): string {
  /* 10.9 viewBox units = 11pt on a 45pt Equipment button (Mo, Hinge Q2: badges grow to fit) */
  return `<text x="13" y="25.6" text-anchor="middle" fill="currentColor" stroke="none" font-size="10.9" font-weight="700" font-family="-apple-system, system-ui, sans-serif">${t}</text>`;
}

const ICONS: Record<LayerId, string> = {
  leo53: satGlyph(badgeText("53")),
  leo43: satGlyph(badgeText("43")),
  vleo: satGlyph(badgeText("V")),
  newest: satGlyph(`<path d="M13 1.2 14.1 4.3 17.2 5.4 14.1 6.5 13 9.6 11.9 6.5 8.8 5.4 11.9 4.3Z" fill="currentColor" stroke="none"/>${badgeText("NEW")}`),
  dtc: satGlyph(`<path d="M9.2 4.6a5.4 5.4 0 0 1 7.6 0M10.9 6.4a3 3 0 0 1 4.2 0" stroke-width="1.1"/><rect x="11.3" y="19.6" width="3.4" height="5.6" rx="0.8" stroke-width="1.05"/>`),
  polar: satGlyph(`<ellipse cx="13" cy="13" rx="4.6" ry="10.4" stroke-width="1.1" stroke-dasharray="1.6 1.4"/>`),
  raising: satGlyph(`<path d="M13 3 10.4 7h5.2Z" fill="currentColor" stroke="none"/>`),
  deorbit: satGlyph(`<path d="M13 24.4 10.4 20.4h5.2Z" fill="currentColor" stroke="none"/>`),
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
  feeder: `<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.4">
    <circle cx="13" cy="6.8" r="2"/>
    <path d="M13 9v6.2"/>
    <path d="M8 20.2h10"/>
    <path d="M13 15.2 9.4 20.2h7.2Z"/>
  </svg>`,
  orbit: `<svg viewBox="0 0 26 26" fill="currentColor" aria-hidden="true">
    <path d="M2.1 8.6 10.4 7.35 6.55 13.15 2.85 12.45Z"/>
    <path d="M14.35 12.85 23.6 21.05 16.7 21.55 11.85 16.4Z"/>
    <path d="M2.05 19.85C6.7 14.9 13.4 8.55 24.85 2.15L22.7 4.85C13.55 11.15 8.15 16.55 5.35 20.7Z"/>
  </svg>`,
  earth: `<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round">
    <circle cx="13" cy="13" r="9.25"/>
    <ellipse cx="13" cy="13" rx="3.7" ry="9.25"/>
    <path d="M3.75 13h18.5"/>
    <path d="M5.6 8.2h14.8M5.6 17.8h14.8"/>
  </svg>`,
  shells: `<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
    <circle cx="13" cy="13" r="4.6"/>
    <ellipse cx="13" cy="13" rx="10.6" ry="4.2" transform="rotate(-28 13 13)"/>
    <ellipse cx="13" cy="13" rx="10.6" ry="4.2" transform="rotate(38 13 13)" opacity=".55"/>
  </svg>`,
  galaxy: `<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">
    <circle cx="13" cy="13" r="8.4"/>
    <circle cx="13" cy="13" r="3.1" fill="currentColor" stroke="none"/>
  </svg>`,
  coast: `<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="13" cy="13" r="9.25"/>
    <path d="M7.6 6.6c1.1.2 2.1 1.2 2.2 2.4.1 1.1-.6 1.8-1.4 2.5.6 1.2.4 2.4-.4 3.6-.7 1.1-1.5 1.7-1.2 2.6"/>
    <path d="M13.2 6.4c1.8.2 3.4 1.2 3.9 2.6.5 1.2-.4 2-1.2 2.7.3.4 1 .8 1.4 1.5.7 1.1-.2 2.4-1.5 3-1.1.5-2.1 0-2.8-.9"/>
    <path d="M18.4 16.2c.9.2 1.6.9 1.3 1.5-.3.7-1.2.7-1.9.3"/>
  </svg>`,
};

const SAT_ICON = `<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.6">
  <g transform="translate(0 -2.2)">${SAT_BODY}</g>
  <circle cx="8.6" cy="21.6" r="1.55" fill="${LAYER_SWATCH.polar}" stroke="none"/>
  <circle cx="13" cy="21.6" r="1.55" fill="${LAYER_SWATCH.leo53}" stroke="none"/>
  <circle cx="17.4" cy="21.6" r="1.55" fill="${LAYER_SWATCH.leo43}" stroke="none"/>
</svg>`;

/** Waypoint pin, Starlink dish, look-plume — fills the top-bar square. */
const DISH_ICON = `<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round">
  <path d="M13 25.2 2.6 13.8a11 11 0 1 1 20.8 0Z" fill="currentColor" fill-opacity="0.14"/>
  <rect x="7.4" y="7.8" width="11.2" height="4.1" rx="0.55" transform="rotate(-17 13 9.85)" fill="currentColor" stroke="none"/>
  <path d="M13 11.2v3.4"/>
  <path d="M9.8 5.5 13 2.5 16.2 5.5"/>
</svg>`;

/** Scintillate: a four-point sparkle with two small glints. */
const SCINT_ICON = `<svg viewBox="0 0 26 26" fill="currentColor" stroke="none" aria-hidden="true">
  <path d="M13 3.2 14.6 10.9 22.2 12.5 14.6 14.1 13 21.8 11.4 14.1 3.8 12.5 11.4 10.9Z"/>
  <path d="M20.4 3.4 21 5.4 23 6 21 6.6 20.4 8.6 19.8 6.6 17.8 6 19.8 5.4Z" opacity="0.75"/>
  <path d="M5.6 18.2 6.05 19.6 7.4 20.05 6.05 20.5 5.6 21.9 5.15 20.5 3.8 20.05 5.15 19.6Z" opacity="0.6"/>
</svg>`;

const CAPTURE_ICON = `<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">
  <rect x="3.1" y="6.2" width="19.8" height="14.2" rx="1.35"/>
  <circle cx="13" cy="13.3" r="4.15"/>
  <path d="M8.4 6.2 9.7 3.55h6.6L17.6 6.2"/>
</svg>`;

const SAVE_ICON = `<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linejoin="round" aria-hidden="true">
  <path d="M5.1 5.1h12.2L20.9 8.7V20.9H5.1Z"/>
  <path d="M8.6 5.1v5.2h8.4V5.1"/>
  <rect x="8.2" y="13.8" width="9.6" height="7.1"/>
</svg>`;



/** Ui page reference picker: one description per stack icon (facts from this app's data and
    well-established public Starlink practice). */
const UI_PICK_DESC: Record<LayerId, string> = {
  newest:
    "Strobes every spacecraft from the three most recent Starlink launches in the loaded catalog, picked by international designator. A fresh batch is released low as a tight train, then spreads out along its plane as each satellite climbs to its working shell. Recent batches have gone to 53°, 70°, sun-synchronous and a new ~30° plane.",
  polar:
    "Starlink planes near 70° inclination and sun-synchronous orbits, which cross close to the poles. They cover the far north and south that the 53° and 43° shells never reach, which is what high-latitude dishes, ships and aircraft rely on. Same user beams, gateway links and laser links as the rest of the fleet.",
  leo53:
    "The original and largest Starlink shell family, at 53° and 53.2° inclination, drawn here as the thick ~450–570 km band. A dish in the U.S. or Europe is usually served by one of these. Each satellite beams to user dishes, relays over laser links to its neighbours, and lands traffic at a ground gateway when one is in view.",
  leo43:
    "Gen2 Starlink satellites on flatter ~43° paths around ~550 km. A lower inclination keeps them over the tropics and warmer mid-latitudes for more of each orbit, adding capacity where people live. Same radios and laser links as the 53° fleet.",
  vleo:
    "Working satellites flying very low, about 315–400 km at 43° and 53°, including Direct to Cell. Flying lower shortens the signal path and tightens the beam on the ground, and thicker air there pulls any satellite that fails down out of orbit far sooner. Public catalogs don’t label generation, so this layer is chosen by altitude.",
  dtc:
    "Starlink satellites that carry a phone-band payload as well as broadband, acting as cell towers in space for ordinary LTE phones in dead zones. In the U.S. the partner is T-Mobile (T-Satellite) on PCS G-block spectrum approved by the FCC in DA 24-1193; service began with text messaging. CelesTrak tags these satellites [DTC]. They fly in the low ~340–360 km planes at 53° and 43°; the pink ripple is a style, not a coverage map.",
  raising:
    "New satellites still climbing. Starlink deploys each batch below its working shell and the satellites raise their own orbits with on-board electric (Hall-effect) thrusters, a climb that takes weeks to months. A low release also means a satellite that fails a checkout falls back to Earth quickly. Shown, but skipped as serving satellites and laser hops.",
  deorbit:
    "Objects below ~315 km, coming down. At the end of a satellite’s life SpaceX lowers it with its own thrusters so the atmosphere takes it; Starlink satellites are designed to burn up completely on re-entry. Failed satellites at these heights decay on their own. Shown for completeness and left out of routing.",
  gateway:
    "Live ground stations: large Ka- and E-band dishes that hand satellite traffic into fiber and the internet, from public FCC and community lists. In this app the gold dish path exits through one of these. Laser links let traffic cross oceans and remote areas between gateways. Live load is not public.",
  planned:
    "Gateway sites that are filed, reported or under construction, not yet confirmed live, from the same public FCC and community lists as the live gateways. They are drawn dimmer than live gateways so you can see where new ground stations are coming, and the gold dish path never exits through one of them.",
  feeder:
    "A modeled gateway uplink, drawn as a line from each live gateway up to one satellite overhead. Each gateway locks to one satellite, and each satellite to one gateway, preferring the highest one above a 25° elevation mask; that is how this globe picks where traffic lands after its laser hops. It is a model, not a live map of any session.",
  orbit:
    "About 96 minutes of the selected or dish-locked satellite’s path, roughly one trip around Earth. It is built from public SGP4 elements, and Earth turns underneath during that time, so the trail does not close on itself. Tap a satellite or lock the dish to draw it, and turn the layer off to hide it.",
  earth:
    "The dark night Earth with its city lights and atmosphere, with hue and brightness set by this tile’s sliders. It is separate from the continent outlines and the Milky Way overlay. Turning it off hides the globe and its atmosphere, leaving satellites and coastlines hanging in empty sky.",
  coast:
    "Glowing outlines of the continents drawn on the night globe, so the land stays readable against the dark Earth. These are map-style coastlines, not political borders. Their hue and brightness follow this tile’s sliders, and turning the layer off hides the glow.",
  shells:
    "Soft glowing rings, one per Gen2 shell the FCC authorized in DA 26-36 (Space Bureau, January 2026), each drawn at its authorized altitude and tilt. They are reference rings, not satellites; each is one sample plane. The bands: " +
    FCC_SHELLS.map((b) => `${b.altKm} km at ${b.incDeg}°${b.note ? ` (${b.note})` : ""}`).join("; ") +
    ".",
  galaxy:
    "The Milky Way band along the galactic equator in the Gaia star map, with Sagittarius A*, the supermassive black hole at the centre of our galaxy, drawn as a lensed ring that Earth can pass in front of. It follows the real sky as the globe spins and the clock runs. This is an educational overlay, not a science-grade black-hole render.",
};

/** Ui page note grid: one small mark per stack item, drawn in the layer's own colour (currentColor). */
const GRID_SVG = (body: string, extra = "") =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${extra}>${body}</svg>`;
const DOT = (x: number, y: number, r = 1.9, o = 1) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="currentColor" stroke="none"${o < 1 ? ` opacity="${o}"` : ""}/>`;
const DISH_MARK = `<path d="M5.2 13.2a7 7 0 0 0 9.9 0Z" fill="currentColor" fill-opacity="0.22"/><path d="M10.15 15.2v4.6M6.6 19.8h7.1"/><path d="M14.4 8.6a3.6 3.6 0 0 1 2.4 2.4M15.6 5.6a6.6 6.6 0 0 1 4.4 4.4"/>`;
export const UI_GRID_ICONS: Record<LayerId, string> = {
  /* A fresh train: a tight row of dots, fading as it spreads. */
  newest: GRID_SVG(DOT(4.6, 15.6, 1.7) + DOT(8.9, 13.5, 1.7, 0.85) + DOT(13.2, 11.4, 1.7, 0.7) + DOT(17.5, 9.3, 1.7, 0.55) + `<path d="M19.6 3.2 20.3 5.1 22.2 5.8 20.3 6.5 19.6 8.4 18.9 6.5 17 5.8 18.9 5.1Z" fill="currentColor" stroke="none"/>`),
  /* Near-polar plane: a tall thin orbit with two satellites on it. */
  polar: GRID_SVG(`<ellipse cx="12" cy="12" rx="4.4" ry="10" stroke-width="1" opacity="0.6"/>` + DOT(12, 2.2) + DOT(16.2, 15.4)),
  /* 53° shell: three satellites on a steep line, joined by laser links. */
  leo53: GRID_SVG(`<path d="M4.4 19.4 12 12l7.6-7.4" stroke-width="1.1" opacity="0.75"/>` + DOT(4.4, 19.4) + DOT(12, 12) + DOT(19.6, 4.6)),
  /* 43° shell: the same, on a flatter line. */
  leo43: GRID_SVG(`<path d="M3.4 16.6 12 12l8.6-4.6" stroke-width="1.1" opacity="0.75"/>` + DOT(3.4, 16.6) + DOT(12, 12) + DOT(20.6, 7.4)),
  /* VLEO: two linked satellites skimming just above the Earth's limb. */
  vleo: GRID_SVG(`<path d="M2.6 21.4a16 16 0 0 1 18.8 0" stroke-width="1" opacity="0.5"/><path d="M5.6 14.8h12.8" stroke-width="1.1" opacity="0.75"/>` + DOT(5.6, 14.8) + DOT(18.4, 14.8)),
  /* Direct to Cell: a satellite with the cell ripple under it. */
  dtc: GRID_SVG(DOT(12, 6.4, 2.2) + `<path d="M7.6 13.2a6.2 6.2 0 0 0 8.8 0M5 16.6a10 10 0 0 0 14 0" stroke-width="1.2"/><path d="M3 20a13.6 13.6 0 0 0 18 0" stroke-width="1" opacity="0.5"/>`),
  /* Raising: a satellite climbing, its earlier positions fading below it. */
  raising: GRID_SVG(DOT(12, 20.4, 1.2, 0.35) + DOT(12, 15.6, 1.5, 0.6) + DOT(12, 10.2, 2) + `<path d="M8.6 6.2 12 2.8l3.4 3.4" stroke-width="1.3"/>`),
  /* Deorbit: a satellite falling, fading as it goes. */
  deorbit: GRID_SVG(DOT(12, 3.6, 2) + DOT(12, 9, 1.5, 0.6) + DOT(12, 13.8, 1.2, 0.35) + `<path d="M8.6 17.8 12 21.2l3.4-3.4" stroke-width="1.3"/><path d="M3 22.4h18" stroke-width="1" opacity="0.5"/>`),
  /* Gateway: a ground dish on its stand, beaming up and right. */
  gateway: GRID_SVG(DISH_MARK),
  /* Planned gateway: the same dish, dashed and dimmer. */
  planned: GRID_SVG(DISH_MARK, ` stroke-dasharray="2 1.6" opacity="0.55"`),
  /* Feeder: an uplink line from a ground point to one satellite overhead. */
  feeder: GRID_SVG(`<path d="M12 18.6V6.4" stroke-width="1.4"/><path d="M5.4 20.6h13.2" stroke-width="1.1" opacity="0.6"/>` + DOT(12, 4.2, 2.2) + DOT(12, 18.8, 1.4)),
  /* Orbital path: an open arc around Earth, ending at the satellite. */
  orbit: GRID_SVG(`<path d="M4.4 17.6A9.2 9.2 0 1 1 19.8 16" stroke-width="1.3"/>` + DOT(19.8, 16, 2) + `<circle cx="12" cy="12" r="3.4" stroke-width="0.9" opacity="0.45"/>`),
  /* Earth: a dark globe with a thin atmosphere rim and a few city lights. */
  earth: GRID_SVG(`<circle cx="12" cy="12" r="8.6" fill="currentColor" fill-opacity="0.18"/><circle cx="12" cy="12" r="10.2" stroke-width="0.8" opacity="0.45"/>` + DOT(9, 9.4, 0.9) + DOT(13.6, 8.2, 0.8) + DOT(10.8, 14.2, 0.9) + DOT(15.6, 13.4, 0.8) + DOT(14.2, 16.6, 0.7)),
  /* Continents: a globe outline with coastline strokes. */
  coast: GRID_SVG(`<circle cx="12" cy="12" r="9.4" stroke-width="0.9" opacity="0.45"/><path d="M6.4 8.2c1.6-1.4 3.6-.6 4.4.8.6 1.2-.4 2.6.6 3.6 1 1 .2 2.8-1 3.2M13.6 5.4c1.4.4 2.2 1.6 3.6 1.4 1.2-.2 2 1 1.6 2.2M14.6 12.4c1.2-.6 2.8 0 3.2 1.4.4 1.4-.8 2.8-2.2 3.4" stroke-width="1.2"/>`),
  /* FCC shells: concentric tilted reference rings. */
  shells: GRID_SVG(`<ellipse cx="12" cy="12" rx="10.4" ry="4.2" transform="rotate(-18 12 12)" stroke-width="1"/><ellipse cx="12" cy="12" rx="7.4" ry="3" transform="rotate(-18 12 12)" stroke-width="1" opacity="0.7"/><ellipse cx="12" cy="12" rx="4.4" ry="1.8" transform="rotate(-18 12 12)" stroke-width="1" opacity="0.5"/>`),
  /* Galactic center: Sagittarius A*, a black shadow inside a bright lensed ring. */
  galaxy: GRID_SVG(`<circle cx="12" cy="12" r="7.6" stroke-width="2.2"/><circle cx="12" cy="12" r="5.6" fill="#000" stroke="none"/><circle cx="12" cy="12" r="10.4" stroke-width="0.8" opacity="0.4"/><path d="M1.6 12h3M19.4 12h3" stroke-width="0.8" opacity="0.5"/>`),
};

/** Equipment chips that toggle an orbital shell. Highlights, gateways and globe layers are not shells. */
export const SHELL_LAYERS: readonly LayerId[] = ["polar", "leo53", "leo43", "vleo", "raising", "deorbit"];

export function isShellLayer(id: LayerId): boolean {
  return SHELL_LAYERS.includes(id);
}

/** Shell buttons reuse the Ui page's left-side mark. Every other layer keeps its own icon. */
export function equipmentIcon(id: LayerId): string {
  return isShellLayer(id) ? UI_GRID_ICONS[id] : ICONS[id];
}

/** Hinge: does a column of buttons, as laid out now, break the 44pt size or 8pt gap floor? */
function breaksFloor(els: HTMLElement[]): boolean {
  const rs = els.map((e) => e.getBoundingClientRect()).filter((r) => r.height > 0.5);
  for (let i = 0; i < rs.length; i++) {
    if (Math.min(rs[i].width, rs[i].height) < 43.99) return true;
    if (i && rs[i].top - rs[i - 1].bottom < 7.99) return true;
  }
  return false;
}

/** Hinge: the horizontal crease band (viewport y, widened by FOLD_CLEAR) from html's --fold-y0/y1, or null. */
function foldBandY(): Band | null {
  const html = document.documentElement;
  if (!html.classList.contains("fold-h")) return null;
  const y0 = parseFloat(html.style.getPropertyValue("--fold-y0"));
  const y1 = parseFloat(html.style.getPropertyValue("--fold-y1"));
  if (!Number.isFinite(y0) || !Number.isFinite(y1)) return null;
  return { y0: y0 - FOLD_CLEAR, y1: y1 + FOLD_CLEAR };
}

function uiGridHtml(lit: LayerId): string {
  return `<div class="ui-grid" aria-hidden="true">${[...FLEET_LAYERS, ...GLOBE_LAYERS]
    .map((id) => `<span class="ui-grid-ic${id === lit ? " lit" : ""}" data-grid="${id}" style="color:${LAYER_SWATCH[id]}">${UI_GRID_ICONS[id]}</span>`)
    .join("")}</div>`;
}

function uiPickerHtml(): string {
  const btn = (id: LayerId) =>
    `<button type="button" class="ui-pick" data-pick="${id}" aria-label="${LAYER_LABEL[id]}" style="color:${LAYER_SWATCH[id]}">${equipmentIcon(id)}</button>`;
  return `
    <nav class="ui-stack" id="ui-stack" aria-label="Equipment stack reference">
      <div class="ui-stack-fleet">${FLEET_LAYERS.map(btn).join("")}</div>
      <div class="ui-stack-globe">${GLOBE_LAYERS.map(btn).join("")}</div>
    </nav>
    <article class="ui-pick-desc" id="ui-pick-desc" aria-live="polite"></article>
  `;
}

/** Credits, privacy and data-source attribution, on the Ui page. */
const CREDITS_HTML = `
          <h2>Credits</h2>
          <p>
            Conceived and designed by Anthony Taves. Copyright © 2026 Anthony Taves.
            Written with Grok, from xAI.
          </p>
          <p>
            Anthony Taves publishes software for iPhone at
            <a href="https://vibealive.us" target="_blank" rel="noreferrer">vibealive.us</a>.
          </p>
          <p>
            Privacy:
            <a href="https://vibealive.us/privacy/meshweave.html" target="_blank" rel="noreferrer">vibealive.us/privacy/meshweave.html</a>.
            Support:
            <a href="https://vibealive.us/support.html" target="_blank" rel="noreferrer">vibealive.us/support.html</a>.
          </p>
          <p>
            Contact:
            <a href="mailto:support@vibealive.us">support@vibealive.us</a>.
          </p>
          <p>
            three.js 0.170.0 — Copyright © 2010–2024 three.js authors. MIT License.
            <a href="https://github.com/mrdoob/three.js" target="_blank" rel="noreferrer">github.com/mrdoob/three.js</a>.
          </p>
          <p>
            satellite.js 6.0.2 (SGP4/SDP4) — Copyright (C) 2013 Shashwat Kandadai,
            UCSC Jack Baskin School of Engineering. MIT License.
            <a href="https://github.com/shashwatak/satellite-js" target="_blank" rel="noreferrer">github.com/shashwatak/satellite-js</a>.
          </p>
          <p>
            IBM Plex Sans and IBM Plex Mono — Copyright © 2017 IBM Corp. with Reserved Font
            Name “Plex”. Designed by Mike Abbink at IBM with Bold Monday. SIL Open Font License.
            <a href="https://github.com/IBM/plex" target="_blank" rel="noreferrer">github.com/IBM/plex</a>.
          </p>
          <p>
            Galactic plane and Sagittarius A* use the existing NASA SVS 4851 Gaia shell.
            J2000 for Sgr A*: RA 17h 45m 40s, Dec −29° 00′ 28″.
            The Hammer teaching map is
            <a href="https://www.physik.uzh.ch/~psaha/mus/globemw/" target="_blank" rel="noreferrer">The Globe in Milky-Way Projection</a>
            (Prasenjit Saha, 2016). The ring is a didactic Schwarzschild lens of the Gaia
            shell (shadow, photon ring, Einstein wrap) — not a science-grade Kerr render.
            Science-grade rendering is
            <a href="https://github.com/aplavin/Synchray.jl" target="_blank" rel="noreferrer">Synchray.jl</a>
            /
            <a href="https://blackhole.plav.in" target="_blank" rel="noreferrer">blackhole.plav.in</a>
            (Alexander Plavin, MIT License). True Sgr A* shadow ~50 μas — the in-app ring is scaled so Earth can occult it.
          </p>
          <p>
            Not an official SpaceX, Starlink, NASA, ESA, IBM, EHT, or xAI product.
          </p>
`;

export type DishHudMode = "off" | "on" | "obscure";

export type HudState = {
  visible: Record<LayerId, boolean>;
  counts: Record<LayerId, number>;
};

const BRIGHT_MIN = 0;
const BRIGHT_MAX = 2.25;
const LOOK_STORE = "meshweave.layerLook.v1";
const LOOK_STORE_LEGACY = ["globalweave.layerLook.v1", "orbitweave.layerLook.v1"];


function clampBright(v: number): number {
  return Math.max(BRIGHT_MIN, Math.min(BRIGHT_MAX, v));
}

function clampHue(v: number): number {
  return ((v % 360) + 360) % 360;
}

function clampOpacity(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function factoryLook(id: LayerId): LayerLook {
  return factoryLookFor(id);
}

function loadLook(): Record<LayerId, LayerLook> {
  const out = Object.fromEntries(LAYER_ORDER.map((id) => [id, factoryLook(id)])) as Record<LayerId, LayerLook>;
  try {
    const stored = [LOOK_STORE, ...LOOK_STORE_LEGACY].map((key) => localStorage.getItem(key)).find((value) => value);
    const raw = JSON.parse(stored || "");
    if (raw && typeof raw === "object") {
      for (const id of LAYER_ORDER) {
        const row = (raw as Record<string, { lum?: unknown; hue?: unknown; opacity?: unknown }>)[id];
        if (!row || typeof row !== "object") continue;
        const lum = Number(row.lum);
        const hue = Number(row.hue);
        const opacity = Number(row.opacity);
        if (Number.isFinite(lum)) out[id].lum = clampBright(lum);
        if (Number.isFinite(hue)) out[id].hue = migrateRetiredHue(id, clampHue(hue));
        if (Number.isFinite(opacity)) out[id].opacity = clampOpacity(opacity);
      }
    }
  } catch {
    /* factory defaults */
  }
  return out;
}

/**
 * Duo landscape (duoBook, duoOpenV) with S open and not docked: the same #fcc-conc node
 * moves into #conc-overlay, which has no overflow, transform, or contain ancestor.
 * Every other case puts it back at the top of the S article.
 */
export function placeConcordance(): void {
  const html = document.documentElement;
  const sheet = document.querySelector<HTMLElement>("#starlink-sheet");
  const conc = document.getElementById("fcc-conc");
  const overlay = document.getElementById("conc-overlay");
  const home = sheet?.querySelector<HTMLElement>(".info-body") ?? null;
  if (!sheet || !conc || !overlay || !home) {
    html.classList.remove("conc-full");
    return;
  }
  const full = isLandscapeDuoSplit(layoutFamily()) && sheet.classList.contains("open") && !sheet.classList.contains("conc-docked");
  if (full) {
    if (conc.parentElement !== overlay) overlay.appendChild(conc);
    html.classList.add("conc-full");
    return;
  }
  if (conc.parentElement !== home) {
    const brand = home.querySelector(":scope > p.brand");
    if (brand) home.insertBefore(conc, brand);
    else home.prepend(conc);
  }
  html.classList.remove("conc-full");
}

function persistLook(map: Record<LayerId, LayerLook>): void {
  try {
    localStorage.setItem(LOOK_STORE, JSON.stringify(map));
  } catch {
    /* private mode */
  }
}

export function createHud(
  root: HTMLElement,
  onVisible: (id: LayerId, on: boolean) => void,
  onDish: () => void,
  onRestoreAll: () => void,
  onBright: (id: LayerId, value: number) => void,
  onHue: (id: LayerId, hue: number) => void,
  onCapture: () => void,
  onFrameGalaxy: () => void,
  onReleaseGalaxy: () => void,
  onOpacity: (id: LayerId, value: number) => void,
  onSgrScale: (t: number) => void,
  onScintillate: (on: boolean) => void = () => undefined,
) {
  root.innerHTML = `
    <div class="chrome">
      <div class="toolbar">
        <a class="tool home-star" href="/" aria-label="VibeAlive" title="VibeAlive"><img class="home-mark" src="${publicUrl("vibealive.svg")}" alt="VibeAlive" draggable="false" /></a>
        <button type="button" class="tool ui-btn" id="ui-toggle" aria-expanded="false" aria-controls="ui-sheet" title="Ui — gestures and controls">
          <span class="tool-letters" aria-hidden="true">Ui</span><span class="sr">Ui</span>
        </button>
        <button type="button" class="tool starlink-btn" id="starlink-toggle" aria-expanded="false" aria-controls="starlink-sheet" title="Capacity — shells, power and FCC filings">
          <span class="tool-letters" aria-hidden="true">S</span><span class="sr">Capacity</span>
        </button>
        <button type="button" class="tool dish-btn" id="dish-toggle" aria-pressed="false" title="Location — this dish">
          ${DISH_ICON}<span class="sr">Location</span>
        </button>
        <button type="button" class="tool net-btn on" id="net-toggle" aria-pressed="true" aria-expanded="false" aria-controls="tray" title="Equipment — Starlink network layers">
          ${SAT_ICON}<span class="sr">Equipment</span>
        </button>
        <button type="button" class="tool scint-btn" id="scint-toggle" aria-pressed="false" title="Scintillate — stars and satellites twinkle">
          ${SCINT_ICON}<span class="sr">Scintillate</span>
        </button>
        <button type="button" class="tool capture-btn" id="capture-toggle" title="Capture — share the globe image or save it to Photos">
          ${CAPTURE_ICON}<span class="sr">Capture</span>
        </button>
      </div>
      <section class="data-sheet" id="starlink-sheet">
        <article class="info-body">
          <div id="fcc-conc" class="fcc-conc" data-notint></div>
          <p class="brand">MeshWeave</p>
          <h2>Capacity and power</h2>
          <p>
            SpaceX figures, not measured here: a V2 Mini serves about 96 Gbps of downlink, and a
            V3 is designed for more than 1 Tbps (1,024 Gbps; a design target, V3 is not in
            service). Its laser links run 100 Gbps sustained and up to 200 Gbps peak, and about
            9,000 lasers across the fleet carried more than 42 PB a day (SpaceX, 2024). The class
            on a tap card is inferred from launch date — v1.5 from September 2021, V2 Mini from
            27 February 2023 — and labelled as inferred; some 2023 launches still carried v1.5.
          </p>
          <table class="spec-table">
            <tr><th>Class</th><th>Solar array</th><th>Solar power (est.)</th><th>Comms</th></tr>
            ${CLASS_SPECS.map((c) => {
              const kw = c.areaM2 == null ? "not published" : `est. ${solarKw(c.areaM2).map((v) => v.toFixed(0)).join("–")} kW`;
              return `<tr><td>${c.name}</td><td>${c.arrays}${c.areaM2 != null ? ` · ${c.areaM2} m²` : ""}<br><small>${c.areaNote}</small></td><td>${kw}</td><td>${c.comms}</td></tr>`;
            }).join("")}
          </table>
          <p>
            <b>How the power is estimated.</b> SpaceX does not publish solar output for any
            Starlink class, so every power figure is labelled est.: array area × 1,361 W/m²
            (sunlight above the atmosphere, panel facing the Sun, beginning of life) × 18–22 %.
            That efficiency is assumed for the silicon cells Starlink reportedly uses instead of
            triple-junction GaAs (about 30 %, which would give roughly a third more). Packing,
            wiring, heat, ageing and SpaceX’s deliberate off-pointing near the terminator all
            lower real output, and each orbit spends about a third in Earth’s shadow. Array
            sizes are SpaceX’s own dimensions in its FCC filings (also quoted by Mallama 2023)
            and, for v1.0, SpaceX via Jonathan McDowell (2020).
          </p>
          <h2>Authorized shells</h2>
          <p>
            The soft glowing rings are the Gen2 shells in FCC Authorization and Order
            <a href="https://docs.fcc.gov/public/attachments/DA-26-36A1.pdf" target="_blank" rel="noreferrer">DA 26-36</a>
            (Space Bureau, released January 9, 2026): 340 km at 53°, 345 km at 48°, 350 km at 38°,
            355 km at 43°, 360 km at 96.9°, 365 km and 475 km at 32° (or 28°), 480 km at 53°, and
            485 km at 43°. Credit: Federal Communications Commission. Each ring is one sample
            plane, not a satellite.
          </p>
          <h2>New birds and phones</h2>
          <p>
            <b>Newest launches</b> strobes every spacecraft from the three most recent
            Starlink launches in the catalog, picked by international designator. Launch
            dates come from the
            <a href="https://celestrak.org/satcat/" target="_blank" rel="noreferrer">CelesTrak SATCAT</a>;
            a batch too new for SATCAT reads as just launched.
          </p>
          <p>
            <b>Direct to Cell</b> marks the satellites CelesTrak tags “[DTC]”. They carry a
            phone-band payload and fly in the low ~340–360 km planes. In the U.S. the FCC lets
            Gen2 Starlink use the PCS G block for this, 1910–1915 MHz up and 1990–1995 MHz down,
            leased from T-Mobile
            (<a href="https://docs.fcc.gov/public/attachments/DA-24-1193A1.pdf" target="_blank" rel="noreferrer">FCC DA 24-1193</a>).
            The ripple is a style, not a live footprint.
          </p>
          <h2>Starlink at the FCC</h2>
          <div id="fcc-box" class="fcc-box">Loading FCC filings…</div>
          ${__PRIVATE_INTAKE__ ? `<details class="intake" data-notint>
            <summary>Umbrella data intake</summary>
            <div id="umbrella-intake-box" class="intake-box"></div>
          </details>` : ""}
        </article>
      </section>
      <div id="conc-overlay" data-notint></div>
      <section class="data-sheet" id="ui-sheet">
        <div class="ui-scroll" id="ui-scroll">
          <article class="info-body ui-guide">
          <p class="brand">MeshWeave</p>
          <p>
            Live positions of every published Starlink spacecraft on a black Earth,
            propagated with SGP4 from public orbital data. Version 1.0.
            Not an official SpaceX, Starlink, or xAI product.
          </p>
          <h2>Sky</h2>
          <p>
            Positions come first from SpaceX’s own data: <a href="https://celestrak.org/" target="_blank" rel="noreferrer">CelesTrak</a> Supplemental GP
            (sup-gp.php, FILE=starlink), which Dr. T.S. Kelso fits to the ephemerides SpaceX
            publishes about every eight hours. If that fails the app uses the operational GP / TLE
            group, then the last good download saved on the device, then the snapshot shipped
            with the app. The line under the clock names the feed in use and the newest element
            epoch. SpaceX’s raw 72-hour Modified ITC files at
            <a href="https://api.starlink.com/public-files/ephemerides/README.md" target="_blank" rel="noreferrer">api.starlink.com</a>
            are per satellite and too heavy to load here. Because every dot is propagated from
            these live elements, birds SpaceX is lowering from ~550 km toward the 480 km shells
            show up at their new height on their own.
          </p>
          <p>
            The star shell is NASA Goddard SVS Deep Star Maps 2020
            (<a href="https://svs.gsfc.nasa.gov/4851/" target="_blank" rel="noreferrer">SVS 4851</a>),
            shown at 8K (8192 × 4096) on devices that can hold it:
            Hipparcos-2, Tycho-2, and ESA Gaia DR2 in celestial coordinates, with help from
            the Yale Bright Star Catalog, UCAC3, and XHIP. It is locked to Earth
            and turns with sidereal time. Visualizations by Ernie Wright (USRA).
            Gaia DR2: ESA/Gaia/DPAC.
            Constellation figures based on those developed for the IAU by Alan MacRobert
            of Sky and Telescope magazine (Roger Sinnott and Rick Fienberg).
          </p>
          <h2>Ground</h2>
          <p>
            Gateway markers come from
            <a href="https://huggingface.co/datasets/juliensimon/starlink-ground-stations" target="_blank" rel="noreferrer">juliensimon/starlink-ground-stations</a>
            (Hugging Face, 2026, CC-BY-4.0): 250 operational, 53 planned. That dataset is compiled from
            FCC IBFS earth-station filings, the community list at
            <a href="https://starlinkinsider.com/starlink-gateway-locations/" target="_blank" rel="noreferrer">Starlink Insider</a>, and OpenStreetMap Nominatim.
          </p>
          <h2>This dish</h2>
          <p>
            On the iPhone and iPad app, join Starlink Wi-Fi so this device can reach the
            user terminal at 192.168.100.1. The app then reads GPS and look angle
            (azimuth and elevation) on the LAN only. That look vector is drawn as beams
            from the dish into space and matched to the nearest cataloged spacecraft.
            The display holds the active satellite and the previous one (make-before-break);
            a third beam can flash briefly at handover. The gold path is a modeled route,
            kept on the active bird: from the dish to that serving satellite, through laser
            hops between neighbours in the same orbital plane, to a satellite locked to a
            gateway. It uses its own in-plane chain, not the lit links of the mesh drawn on
            the globe. Consumer firmware does not publish the live hop chain or a satellite
            ID, so the lock is geometric and the hops are modeled.
          </p>
          <p>
            The globe at vibealive.us/apps/meshweave cannot poll 192.168.100.1 from the
            public web (the host is not on your LAN, and a browser page on HTTPS cannot
            call that HTTP address). There, Location uses the browser’s geolocation and a
            modeled look at the highest bird. Real dish boresight stays in the App Store
            build on Starlink Wi-Fi.
          </p>
          <h2>Gold lines</h2>
          <p>
            Starlink does not publish live laser traffic, so this is not a live view of SpaceX
            routing. It is an accurate picture of the laser mesh as this app models it at any
            moment. Only working birds in the polar/SSO, 53°, 43° and VLEO shells are linked;
            raising and deorbit birds never are. Each bird links to its nearest neighbours in its
            own shell, shortest first, with at most three lasers per bird, and about every
            hundredth bird also reaches the nearest bird in the shell just above or below it.
            Links that would pass through Earth are dropped, and links wholly behind the globe
            are not drawn. The mesh is rebuilt every few seconds as the birds move, and each link
            is lit or left idle by a steady random roll that holds for about 45 seconds; short
            links, the main shells and higher-capacity classes are lit more often, so the web
            never saturates. A link takes its colours from the shells at its two ends and its
            brightness from their luminosity and opacity, and turning a shell off removes its
            links. With Scintillate off, every lit link carries one bright pulse running end to
            end with a glint at each satellite, and shell-to-shell links are drawn dimmer. Seen
            together the pulses look like packets hopping from bird to bird, but each link's
            pulse keeps its own timing and does not hand anything on to the next link. With
            Scintillate on, the links and satellites also flicker. Reduce Motion stills the
            pulses.
          </p>
          <h2>Error</h2>
          <p>
            SGP4 is an approximation. Maneuvers, drag, and stale elements show up as
            kilometers of error — typically about a degree at shell altitude. Tap a
            spacecraft for name, NORAD id, and current altitude.
          </p>
            ${CREDITS_HTML}
          </article>
        </div>
        ${uiPickerHtml()}
        <p class="ui-bg-credit" aria-label="Background image credit">Image: NASA, ESA, CSA · Chamaeleon I (Webb)</p>
      </section>
      <div class="inspect" id="inspect"></div>
      <div class="tray" id="tray">
        <div class="dock" id="dock">
          <div class="dock-icons">
            <div class="dock-tiles" id="dock-tiles"></div>
            <div class="dock-globe" id="dock-globe"></div>
          </div>
          <div class="dock-sliders" id="dock-sliders">
            <div class="bright-panel" id="bright-panel">
              <div class="bright-fleet">
                <div
                  class="bright-slide hue-slide"
                  id="hue-slide"
                  tabindex="0"
                  role="slider"
                  aria-valuemin="0"
                  aria-valuemax="360"
                  aria-valuenow="0"
                  aria-label="Layer hue"
                >
                  <div class="bright-track hue-track">
                    <i class="look-notch" aria-hidden="true"></i>
                    <span class="bright-thumb hue-thumb" id="hue-thumb"><b class="look-readout" id="hue-readout"></b></span>
                  </div>
                </div>
                <div
                  class="bright-slide opacity-slide"
                  id="opacity-slide"
                  tabindex="0"
                  role="slider"
                  aria-valuemin="0"
                  aria-valuemax="100"
                  aria-valuenow="100"
                  aria-label="Layer opacity"
                >
                  <div class="bright-track opacity-track">
                    <i class="bright-fill" id="opacity-fill"></i>
                    <i class="look-notch" aria-hidden="true"></i>
                    <span class="bright-thumb opacity-thumb" id="opacity-thumb"><b class="look-readout" id="opacity-readout"></b></span>
                  </div>
                </div>
                <div
                  class="bright-slide lum-slide"
                  id="lum-slide"
                  tabindex="0"
                  role="slider"
                  aria-valuemin="0"
                  aria-valuemax="100"
                  aria-valuenow="44"
                  aria-label="Layer luminosity"
                >
                  <div class="bright-track lum-track">
                    <i class="bright-fill" id="lum-fill"></i>
                    <i class="look-notch" aria-hidden="true"></i>
                    <span class="bright-thumb lum-thumb" id="lum-thumb"><b class="look-readout" id="lum-readout"></b></span>
                  </div>
                </div>
              </div>
              <div class="bright-globe">
                <div class="sgr-scale" id="sgr-scale">
                  <div
                    class="bright-slide sgr-scale-slide"
                    id="sgr-scale-slide"
                  tabindex="0"
                    role="slider"
                    aria-valuemin="0"
                    aria-valuemax="100"
                    aria-valuenow="100"
                    aria-label="Sagittarius A* scale, default down to about 1/500"
                  >
                    <div class="bright-track sgr-scale-track">
                      <i class="bright-fill" id="sgr-scale-fill"></i>
                      <span class="bright-thumb sgr-scale-thumb" id="sgr-scale-thumb"></span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <aside class="copy-pane" id="copy-pane">
        <aside class="layer-info" id="layer-info"></aside>
      </aside>
      <div class="layer-hold" id="layer-hold" role="group" aria-label="Layer button holding area"></div>
      <div class="hold-card" id="hold-card" role="tooltip"></div>
      <div class="floor" id="floor">
        <span class="floor-source" id="source-line">CelesTrak</span>
        <span class="floor-clock" id="clock"></span>
        <span class="floor-status" id="status-line">Loading catalog…</span>
      </div>
    </div>
    <div class="load" id="load"><div class="bar"><i></i></div><div id="load-text">Fetching catalog</div></div>
  `;

  const dock = root.querySelector<HTMLElement>("#dock")!;
  const brightPanel = root.querySelector<HTMLElement>("#bright-panel")!;
  const hueSlide = root.querySelector<HTMLElement>("#hue-slide")!;
  const hueThumb = root.querySelector<HTMLElement>("#hue-thumb")!;
  const opacitySlide = root.querySelector<HTMLElement>("#opacity-slide")!;
  const opacityFill = root.querySelector<HTMLElement>("#opacity-fill")!;
  const opacityThumb = root.querySelector<HTMLElement>("#opacity-thumb")!;
  const lumSlide = root.querySelector<HTMLElement>("#lum-slide")!;
  const lumFill = root.querySelector<HTMLElement>("#lum-fill")!;
  const lumThumb = root.querySelector<HTMLElement>("#lum-thumb")!;
  const hueReadout = root.querySelector<HTMLElement>("#hue-readout")!;
  const lumReadout = root.querySelector<HTMLElement>("#lum-readout")!;
  const opacityReadout = root.querySelector<HTMLElement>("#opacity-readout")!;
  const sgrScale = root.querySelector<HTMLElement>("#sgr-scale")!;
  const sgrScaleSlide = root.querySelector<HTMLElement>("#sgr-scale-slide")!;
  const sgrScaleFill = root.querySelector<HTMLElement>("#sgr-scale-fill")!;
  const sgrScaleThumb = root.querySelector<HTMLElement>("#sgr-scale-thumb")!;
  const clockEl = root.querySelector<HTMLElement>("#clock");
  let clockText = "";
  const lookMap = loadLook();
  let brightId: LayerId | null = null;
  /** Which layers are on (the stack tiles used to hold this in aria-pressed). */
  const layerOn = Object.fromEntries(LAYER_ORDER.map((id) => [id, true])) as Record<LayerId, boolean>;
  const anyLayerOn = () => LAYER_ORDER.some((id) => layerOn[id]);
  const tray = root.querySelector<HTMLElement>("#tray")!;
  const copyPane = root.querySelector<HTMLElement>("#copy-pane")!;
  const layerInfo = root.querySelector<HTMLElement>("#layer-info")!;
  /** Holding area for the layer's five buttons, apart from the notes window until Mo picks their place. */
  const layerHold = root.querySelector<HTMLElement>("#layer-hold")!;
  const tiles = root.querySelector<HTMLElement>("#dock-tiles")!;
  const globeTiles = root.querySelector<HTMLElement>("#dock-globe")!;
  const chromeEl = root.querySelector<HTMLElement>(".chrome")!;
  const toolbarEl = root.querySelector<HTMLElement>(".toolbar")!;
  const floorEl = root.querySelector<HTMLElement>("#floor")!;
  /** Capacity page (shells, new birds, FCC filings and concordance): its own top-bar mark. */
  const slSheet = root.querySelector<HTMLElement>("#starlink-sheet")!;
  tintStarlinkPage(slSheet.querySelector<HTMLElement>(".info-body")!);
  /* Concordance first on the S page: its text, the matrix with playback, then (when a filing is selected)
     its associations, then the rest of the page in its usual order. Mounted after the tint, as before. */
  mountConcordance(slSheet.querySelector<HTMLElement>("#fcc-conc")!);
  /* Posture changes before the concordance data arrives still have to park the same node. */
  window.addEventListener("mwlayout", () => placeConcordance());
  const slToggle = root.querySelector<HTMLButtonElement>("#starlink-toggle")!;
  const uiSheet = root.querySelector<HTMLElement>("#ui-sheet")!;
  /* Ui page backdrop: Webb Chamaeleon I (NASA, ESA, CSA), resolved against the page like other public files. */
  uiSheet.style.setProperty("--ui-bg", `url("${publicUrl("textures/ui-chamaeleon-i.jpg")}")`);
  const uiBtn = root.querySelector<HTMLButtonElement>("#ui-toggle")!;
  const captureBtn = root.querySelector<HTMLButtonElement>("#capture-toggle")!;
  const netBtn = root.querySelector<HTMLButtonElement>("#net-toggle")!;

  /* Left notes window: right edge just past the Ui mark; text runs from under the top row to above the floor line. */
  const placeCopyPane = () => {
    if (!chromeEl.isConnected) return;
    const c = chromeEl.getBoundingClientRect();
    const ui = uiBtn.getBoundingClientRect();
    const bar = toolbarEl.getBoundingClientRect();
    const floor = floorEl.getBoundingClientRect();
    if (ui.width) chromeEl.style.setProperty("--pane-w", `${Math.round(ui.right + 10)}px`);
    if (bar.height) chromeEl.style.setProperty("--pane-top", `${Math.round(bar.bottom - c.top + 8)}px`);
    if (floor.height) {
      let pb = c.bottom - floor.top + 6;
      /* Hinge core rule (a page is on one side, never across): Duo held upright, the notes text stays on the
         top screen, 26pt above the horizontal crease. */
      const fb = foldBandY();
      if (fb) pb = Math.max(pb, c.bottom - fb.y0);
      chromeEl.style.setProperty("--pane-bottom", `${Math.round(pb)}px`);
    }
    /* Holding area: a column directly under the Capture button (split mark, then Save, then Reset),
       kept just inboard of the equipment stack and its sliders and above the floor line. */
    const cap = captureBtn.getBoundingClientRect();
    if (cap.width) {
      const top = cap.bottom - c.top + 8;
      const bottom = (floor.height ? floor.top : c.bottom) - c.top - 8;
      chromeEl.style.setProperty("--hold-top", `${Math.round(top)}px`);
      chromeEl.style.setProperty("--hold-avail", `${Math.max(90, Math.round(bottom - top))}px`);
      const w = layerHold.getBoundingClientRect().width || cap.width;
      let cx = cap.left + cap.width / 2;
      /* Clear the dock at its FINAL width, not the width it has mid-animation: the dock widens from one
         to two button columns over 0.28 s when a layer opens, and measuring its live left edge placed
         the column, then moved it again on transitionend (the left-right jiggle on first open).
         The dock's right edge is pinned, so its final left edge is right minus 1 or 2 icon columns. */
      const d = dock.getBoundingClientRect();
      const col = dock.querySelector<HTMLElement>(".dock-icons")?.getBoundingClientRect().width ?? 0;
      const wide = dock.classList.contains("expanded") || brightPanel.classList.contains("open");
      const extra = parseFloat(chromeEl.style.getPropertyValue("--stack-extra")) || 0;
      const dockLeft = (col ? d.right - (wide ? 2 : 1) * col : d.left) - extra;
      if (d.width && cx + w / 2 > dockLeft - 8) cx = dockLeft - 8 - w / 2;
      chromeEl.style.setProperty("--hold-x", `${Math.round(cx - c.left)}px`);
    }
  };
  dock.addEventListener("transitionend", () => {
    if (layerHold.classList.contains("open")) placeCopyPane();
  });
  window.addEventListener("resize", placeCopyPane);
  window.addEventListener("orientationchange", () => window.setTimeout(placeCopyPane, 350));
  if (typeof ResizeObserver !== "undefined") new ResizeObserver(() => placeCopyPane()).observe(chromeEl);

  /* Long press on any HUD control that has tooltip text (its title) shows that existing text in a
     small card, and that press fires no tap action. */
  const holdCard = root.querySelector<HTMLElement>("#hold-card")!;
  const LONG_PRESS_MS = 500;
  let pressTimer = 0;
  let longFired = false;
  let pressAt = { x: 0, y: 0 };
  const hideHoldCard = () => {
    holdCard.classList.remove("open");
    holdCard.textContent = "";
  };
  const showHoldCard = (el: HTMLElement) => {
    holdCard.textContent = el.getAttribute("title") ?? "";
    holdCard.style.setProperty("--look", getComputedStyle(el).color || "var(--gold)");
    holdCard.classList.add("open");
    const r = el.getBoundingClientRect();
    const c = chromeEl.getBoundingClientRect();
    const card = holdCard.getBoundingClientRect();
    const pad = 8;
    let left: number;
    let top: number;
    if (r.top < c.top + 120) {
      left = r.left + r.width / 2 - card.width / 2;
      top = r.bottom + 6;
    } else {
      left = r.left + r.width / 2 > window.innerWidth / 2 ? r.left - card.width - 8 : r.right + 8;
      top = r.top + r.height / 2 - card.height / 2;
    }
    left = Math.max(c.left + pad, Math.min(left, c.right - card.width - pad));
    top = Math.max(c.top + pad, Math.min(top, c.bottom - card.height - pad));
    holdCard.style.left = `${Math.round(left - c.left)}px`;
    holdCard.style.top = `${Math.round(top - c.top)}px`;
  };
  const cancelPress = () => {
    window.clearTimeout(pressTimer);
    pressTimer = 0;
  };
  chromeEl.addEventListener("pointerdown", (ev) => {
    hideHoldCard();
    longFired = false;
    cancelPress();
    const el = (ev.target as Element).closest<HTMLElement>("button[title], a[title], .hold-split[title]");
    if (!el || !chromeEl.contains(el) || !el.getAttribute("title")) return;
    pressAt = { x: ev.clientX, y: ev.clientY };
    pressTimer = window.setTimeout(() => {
      pressTimer = 0;
      longFired = true;
      showHoldCard(el);
    }, LONG_PRESS_MS);
  });
  chromeEl.addEventListener("pointermove", (ev) => {
    if (pressTimer && Math.hypot(ev.clientX - pressAt.x, ev.clientY - pressAt.y) > 10) cancelPress();
  });
  chromeEl.addEventListener("pointerup", cancelPress);
  chromeEl.addEventListener("pointercancel", cancelPress);
  chromeEl.addEventListener("contextmenu", (ev) => {
    if ((ev.target as Element).closest("button, a, .hold-split")) ev.preventDefault();
  });
  /* Capture phase: swallow the click that ends a long press before any tap handler sees it. */
  chromeEl.addEventListener(
    "click",
    (ev) => {
      if (!longFired) return;
      longFired = false;
      ev.stopPropagation();
      ev.preventDefault();
    },
    true,
  );
  document.addEventListener("pointerdown", (ev) => {
    if (!chromeEl.contains(ev.target as Node)) hideHoldCard();
  });

  const syncCopyPane = () => {
    const open = layerInfo.classList.contains("open");
    copyPane.classList.toggle("open", open);
    layerHold.classList.toggle("open", open);
    /* Place after the column is shown (so its real width is measured), before the first paint. */
    if (open) placeCopyPane();
  };

  const syncSheets = () => {
    root.classList.toggle("sheet-open", slSheet.classList.contains("open") || uiSheet.classList.contains("open"));
  };

  /** Closing S keeps the concordance selection: coming back shows the same filing and its links. */
  const closeAbout = () => {
    slSheet.classList.remove("open");
    slToggle.classList.remove("on");
    slToggle.setAttribute("aria-expanded", "false");
    syncSheets();
    placeConcordance();
  };

  const closeUi = () => {
    uiSheet.classList.remove("open");
    uiBtn.classList.remove("on");
    uiBtn.setAttribute("aria-expanded", "false");
    syncSheets();
  };

  const lookCssFor = (id: LayerId) => lookCss(LAYER_SWATCH[id], lookMap[id].hue, lookMap[id].lum);

  const paintTile = (id: LayerId) => {
    const btn = root.querySelector<HTMLElement>(`.dock .layer[data-layer="${id}"]`);
    if (!btn) return;
    btn.style.color = lookCssFor(id);
  };

  const paintLook = (id: LayerId) => {
    const css = lookCssFor(id);
    paintTile(id);
    if (brightId === id) {
      brightPanel.style.setProperty("--bright", css);
      brightPanel.style.setProperty("--look-base", lookCss(LAYER_SWATCH[id], lookMap[id].hue, 1));
      layerInfo.style.setProperty("--look", css);
      layerHold.style.setProperty("--look", css);
      const mark = layerHold.querySelector<HTMLElement>(".sheet-mark");
      if (mark) mark.style.color = css;
    }
    for (const card of root.querySelectorAll<HTMLElement>(`.inspect-card[data-layer="${id}"]`)) {
      card.style.color = css;
    }
  };

  const paintHue = (hue: number) => {
    const t = clampHue(hue) / 360;
    hueThumb.style.bottom = `${t * 100}%`;
    const deg = Math.round(clampHue(hue));
    hueSlide.setAttribute("aria-valuenow", String(deg));
    hueSlide.setAttribute("aria-valuetext", `${deg} degrees`);
    hueReadout.textContent = `${deg}°`;
  };

  const paintLum = (v: number) => {
    const t = (clampBright(v) - BRIGHT_MIN) / (BRIGHT_MAX - BRIGHT_MIN);
    lumFill.style.height = `${t * 100}%`;
    lumThumb.style.bottom = `${t * 100}%`;
    lumSlide.setAttribute("aria-valuenow", String(Math.round(t * 100)));
    const pct = Math.round(clampBright(v) * 100);
    lumSlide.setAttribute("aria-valuetext", `${pct} percent luminosity`);
    lumSlide.style.setProperty("--glow", t.toFixed(3));
    lumReadout.textContent = `${pct}%`;
  };

  const paintOpacity = (v: number) => {
    const t = clampOpacity(v);
    opacityFill.style.height = `${t * 100}%`;
    opacityThumb.style.bottom = `${t * 100}%`;
    opacitySlide.setAttribute("aria-valuenow", String(Math.round(t * 100)));
    opacitySlide.setAttribute("aria-valuetext", `${Math.round(t * 100)} percent opacity`);
    opacityReadout.textContent = `${Math.round(t * 100)}%`;
  };

  const paintSgrScale = (t: number) => {
    const u = Math.max(0, Math.min(1, t));
    sgrScaleFill.style.height = `${u * 100}%`;
    sgrScaleThumb.style.bottom = `${u * 100}%`;
    sgrScaleSlide.setAttribute("aria-valuenow", String(Math.round(u * 100)));
  };

  const showSgrScale = (on: boolean) => {
    sgrScale.classList.toggle("open", on);
    dock.classList.toggle("sgr-locked", on);
  };

  const syncPower = (on: boolean) => {
    const mark = layerHold.querySelector<HTMLElement>(".sheet-mark");
    if (!mark) return;
    mark.classList.toggle("is-on", on);
    mark.classList.toggle("is-off", !on);
    mark.querySelector(".half-on")?.setAttribute("aria-pressed", String(on));
    mark.querySelector(".half-off")?.setAttribute("aria-pressed", String(!on));
  };

  const setOpacity = (id: LayerId, v: number, persist: boolean) => {
    lookMap[id].opacity = clampOpacity(v);
    onOpacity(id, lookMap[id].opacity);
    paintLook(id);
    if (brightId === id) paintOpacity(lookMap[id].opacity);
    if (persist) persistLook(lookMap);
  };

  const setLum = (id: LayerId, v: number, persist: boolean) => {
    lookMap[id].lum = clampBright(v);
    onBright(id, lookMap[id].lum);
    paintLook(id);
    if (brightId === id) paintLum(lookMap[id].lum);
    if (persist) persistLook(lookMap);
  };

  const setHue = (id: LayerId, v: number, persist: boolean) => {
    lookMap[id].hue = clampHue(v);
    onHue(id, lookMap[id].hue);
    paintLook(id);
    if (brightId === id) paintHue(lookMap[id].hue);
    if (persist) persistLook(lookMap);
  };

  const closeLayerSheet = () => {
    if (brightId === "galaxy" || layerInfo.dataset.layer === "galaxy") onReleaseGalaxy();
    layerInfo.classList.remove("open");
    layerInfo.innerHTML = "";
    layerInfo.dataset.layer = "";
    layerHold.innerHTML = "";
    for (const b of root.querySelectorAll(".dock .layer[data-layer]")) b.classList.remove("picked");
    hideHoldCard();
    brightPanel.classList.remove("open");
    dock.classList.remove("expanded");
    showSgrScale(false);
    brightId = null;
    syncCopyPane();
  };

  const resetTrayMotion = () => {
    tray.classList.remove("dismissing");
    tray.style.transition = "";
    tray.style.transform = "";
    tray.style.opacity = "";
  };

  const openTray = () => {
    resetTrayMotion();
    tray.classList.add("open");
    root.classList.add("tray-open");
    netBtn.setAttribute("aria-expanded", "true");
  };

  const hideTray = () => {
    resetTrayMotion();
    tray.classList.remove("open");
    root.classList.remove("tray-open");
    netBtn.setAttribute("aria-expanded", "false");
    closeLayerSheet();
  };

  const closeTray = () => {
    if (!tray.classList.contains("open")) return;
    if (tray.classList.contains("dismissing")) return;
    tray.classList.add("dismissing");
    const distance = Math.max(tray.getBoundingClientRect().height, 280);
    tray.style.transition = "transform 0.34s ease-in, opacity 0.34s ease-in";
    tray.style.transform = `translateY(${-distance}px)`;
    tray.style.opacity = "0";
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      tray.removeEventListener("transitionend", finish);
      hideTray();
    };
    tray.addEventListener("transitionend", finish);
    window.setTimeout(finish, 420);
  };

  const showLayerCopy = (id: LayerId) => {
    const row = LAYER_INFO[id];
    closeAbout();
    closeUi();
    openTray();
    for (const b of root.querySelectorAll<HTMLElement>(".dock .layer[data-layer]")) {
      b.classList.toggle("picked", b.dataset.layer === id);
    }
    layerInfo.dataset.layer = id;
    layerInfo.classList.add("open");
    brightId = id;
    brightPanel.classList.add("open");
    dock.classList.add("expanded");
    showSgrScale(id === "galaxy");
    if (id === "galaxy") {
      paintSgrScale(1);
      onSgrScale(1);
      root.querySelector<HTMLElement>('.layer[data-layer="galaxy"]')?.closest(".chip")?.scrollIntoView({
        block: "nearest",
      });
    } else {
      onReleaseGalaxy();
    }
    const look = lookMap[id];
    const css = lookCssFor(id);
    brightPanel.style.setProperty("--bright", css);
    brightPanel.style.setProperty("--look-base", lookCss(LAYER_SWATCH[id], look.hue, 1));
    {
      /* Small notch on each track at the factory value, so Reset has a visible target. */
      const f = factoryLook(id);
      brightPanel.style.setProperty("--factory-hue", (clampHue(f.hue) / 360).toFixed(4));
      brightPanel.style.setProperty("--factory-lum", ((clampBright(f.lum) - BRIGHT_MIN) / (BRIGHT_MAX - BRIGHT_MIN)).toFixed(4));
      brightPanel.style.setProperty("--factory-opacity", clampOpacity(f.opacity).toFixed(4));
    }
    layerInfo.style.setProperty("--look", css);
    layerHold.style.setProperty("--look", css);
    paintHue(look.hue);
    paintOpacity(look.opacity);
    paintLum(look.lum);
    const pressed = layerOn[id];
    /* Split held buttons: right half = on, left half = off. Save and Reset stay whole, each on its own. */
    const split = (cls: string, icon: string, title: string, offLabel: string, onLabel: string, style = "") => `
        <div class="sheet-btn hold-split ${cls}"${style} title="${title}">
          ${icon}
          <button type="button" class="half half-off" aria-label="${offLabel}"></button>
          <button type="button" class="half half-on" aria-label="${onLabel}"></button>
        </div>`;
    layerHold.innerHTML =
      split("sheet-mark", equipmentIcon(id), LAYER_LABEL[id], `${LAYER_LABEL[id]} off`, `${LAYER_LABEL[id]} on`, ` style="color:${css}"`) +
      `<button type="button" class="sheet-btn sheet-save hold-solo" id="bright-save" title="Save">${SAVE_ICON}<span class="sr">Save</span></button>` +
      `<button type="button" class="sheet-btn sheet-reset hold-solo" id="bright-reset" title="Reset everything to factory defaults">${RESET_ICON}<span class="sr">Reset everything</span></button>`;
    layerInfo.innerHTML = `<section class="sheet">
      <h2>${row.name}</h2>
      ${
        id === "shells"
          ? `<ul class="fcc-bands">${FCC_SHELLS.map((b) => `<li>${b.altKm} km · ${b.incDeg}°${b.note ? ` (${b.note})` : ""}</li>`).join("")}</ul>`
          : `<p class="sheet-detail">${LAYER_HINT[id]}</p>`
      }
    </section>`;
    syncPower(pressed);
    const flash = (el: Element | null | undefined, ms: number) => {
      if (!el) return;
      el.classList.add("flash");
      window.setTimeout(() => el.classList.remove("flash"), ms);
    };
    layerHold.querySelector(".sheet-mark .half-on")?.addEventListener("click", (ev) => {
      ev.stopPropagation();
      onVisible(id, true);
      if (id === "galaxy") {
        showSgrScale(true);
        onFrameGalaxy();
      }
    });
    layerHold.querySelector(".sheet-mark .half-off")?.addEventListener("click", (ev) => {
      ev.stopPropagation();
      onVisible(id, false);
      if (id === "galaxy") {
        showSgrScale(false);
        onReleaseGalaxy();
      }
    });
    layerHold.querySelector("#bright-save")?.addEventListener("click", (ev) => {
      ev.stopPropagation();
      persistLook(lookMap);
      paintLook(id);
      flash(ev.currentTarget as Element, 720);
      brightPanel.classList.add("saved");
      window.setTimeout(() => brightPanel.classList.remove("saved"), 720);
    });
    layerHold.querySelector("#bright-reset")?.addEventListener("click", (ev) => {
      ev.stopPropagation();
      /* One tap resets everything: every layer's hue, opacity and luminosity, every layer back on
         (the mesh shells, and so the laser links, return with them), Sgr A* scale to 1, and the S page
         concordance selection is cleared.
         Written to storage at once, so no Save tap is needed. */
      const fresh = factoryState(LAYER_ORDER, factoryLook);
      for (const lid of LAYER_ORDER) {
        setHue(lid, fresh.looks[lid].hue, false);
        setOpacity(lid, fresh.looks[lid].opacity, false);
        setLum(lid, fresh.looks[lid].lum, false);
      }
      persistLook(lookMap);
      onRestoreAll();
      clearConcordanceSelection();
      syncPower(layerOn[id]);
      if (id === "galaxy") showSgrScale(true);
      paintSgrScale(fresh.sgrScale);
      onSgrScale(fresh.sgrScale);
      syncNet();
      flash(ev.currentTarget as Element, 520);
    });
    syncCopyPane();
  };

  const mountTile = (host: HTMLElement, id: LayerId) => {
    const chip = document.createElement("div");
    chip.className = "chip";
    chip.innerHTML = `
      <button type="button" class="layer tile" data-layer="${id}" aria-pressed="true" aria-label="${LAYER_LABEL[id]}" title="${LAYER_HINT[id]}" style="color:${LAYER_SWATCH[id]}">
        ${equipmentIcon(id)}<span class="sr" data-count>0</span>
      </button>
    `;
    host.appendChild(chip);
    chip.querySelector(".layer")?.addEventListener("click", () => {
      if (layerInfo.classList.contains("open") && layerInfo.dataset.layer === id) {
        closeLayerSheet();
        return;
      }
      if (id === "galaxy") {
        onVisible(id, true);
        onFrameGalaxy();
      }
      showLayerCopy(id);
    });
  };
  for (const id of FLEET_LAYERS) mountTile(tiles, id);
  for (const id of GLOBE_LAYERS) mountTile(globeTiles, id);

  /* Duo fully open or book held sideways, and iPad sideways (duo-split): the first half of the equipment
     stack moves to a matching column on the left screen edge; the rest stays on the right.
     Duo held upright, fully open or tabletop (duo-split-h): the same move. wrap() then places each
     column around the horizontal crease. Layout only: the same buttons (and handlers) are moved, never copied.
     The family comes from src/routing.ts. duo-split-h must not turn on duo-split. */
  {
    const icons = root.querySelector<HTMLElement>(".dock-icons")!;
    const left = document.createElement("div");
    left.className = "dock-left";
    left.innerHTML = `<div class="dock-tiles dock-tiles-left"></div>`;
    icons.appendChild(left);
    const leftTiles = left.firstElementChild as HTMLElement;
    const LEFT = FLEET_LAYERS.slice(0, Math.floor((FLEET_LAYERS.length + GLOBE_LAYERS.length) / 2));
    const chipOf = (id: LayerId) => tiles.querySelector(`.layer[data-layer="${id}"]`)?.closest<HTMLElement>(".chip") ?? leftTiles.querySelector(`.layer[data-layer="${id}"]`)?.closest<HTMLElement>(".chip");
    let split = false;
    const apply = () => {
      const html = document.documentElement;
      const vertical = html.classList.contains("duo-split");
      const on = vertical || html.classList.contains("duo-split-h");
      if (on === split) return;
      split = on;
      html.classList.toggle("duo-split", vertical);
      /* One button pitch in both columns: flex weights follow the button counts. */
      const rightFleet = FLEET_LAYERS.length - LEFT.length;
      html.style.setProperty("--split-left", String(LEFT.length));
      html.style.setProperty("--split-gap", String(Math.max(0, rightFleet + GLOBE_LAYERS.length - LEFT.length)));
      html.style.setProperty("--split-fleet", String(rightFleet));
      html.style.setProperty("--split-globe", String(GLOBE_LAYERS.length));
      if (on) for (const id of LEFT) { const c = chipOf(id); if (c) leftTiles.appendChild(c); }
      else for (const id of [...LEFT].reverse()) { const c = chipOf(id); if (c) tiles.prepend(c); }
      placeCopyPane();
    };
    apply();
    window.addEventListener("duoposture", apply);
    window.addEventListener("mwlayout", apply);
    window.addEventListener("resize", apply);
    window.addEventListener("orientationchange", () => window.setTimeout(apply, 350));
  }

  /* Hinge (Mo, card Q1): when one Equipment column can't hold 16 buttons at 44pt with 8pt gaps (iPhone held
     sideways or upright, small iPad windows), the same buttons are placed in more columns inboard of the
     edge column. Layout only: the buttons are positioned, never copied. Off whenever one column fits, and
     off in the vertical two-edge split (Duo held sideways, iPad sideways).
     Duo held upright (duo-split-h, fully open or tabletop) does not bail: the two 8-chip groups are packed
     separately, one column on the left edge and one on the right, skipping 26pt either side of the crease. */
  {
    const trayEl = root.querySelector<HTMLElement>("#tray")!;
    let key = "";
    const clear = () => {
      for (const c of dock.querySelectorAll<HTMLElement>(".chip.wrapped")) {
        c.classList.remove("wrapped");
        c.style.removeProperty("top");
        c.style.removeProperty("right");
        c.style.removeProperty("left");
      }
      document.documentElement.classList.remove("stack-wrap");
      chromeEl.style.removeProperty("--stack-extra");
    };
    const chipGroups = () => {
      const left = [...dock.querySelectorAll<HTMLElement>(".dock-left .chip")];
      const right = [...tiles.querySelectorAll<HTMLElement>(":scope > .chip"), ...globeTiles.querySelectorAll<HTMLElement>(":scope > .chip")];
      return { left, right, all: [...right, ...left] };
    };
    const wrap = () => {
      const html = document.documentElement;
      const splitH = html.classList.contains("duo-split-h");
      /* Vertical duo-split keeps its flex columns. duo-split-h is packed below, not bailed. */
      if ((html.classList.contains("duo-split") && !splitH) || !trayEl.classList.contains("open")) {
        if (key) { clear(); key = ""; }
        return;
      }
      const d = (splitH ? trayEl : dock).getBoundingClientRect();
      if (d.height < 1) return;
      const btn = dock.querySelector<HTMLElement>(".dock-icons")!.getBoundingClientRect().width || 45.35;
      const fb = foldBandY();
      const band = fb ? { y0: fb.y0 - d.top, y1: fb.y1 - d.top } : null;
      if (band) dock.style.setProperty("--dock-fold-cut", `${Math.max(0, band.y0).toFixed(1)}px`);
      else dock.style.removeProperty("--dock-fold-cut");
      const { left, right, all } = chipGroups();
      /* The first 8 chips move on the same events, just before this. If they are still on the right, wait. */
      if (splitH && left.length === 0) return;
      const k0 = `${splitH ? "h" : ""}|${d.height}|${btn}|${band ? band.y0 + "," + band.y1 : ""}|${all.length}|${left.length}`;
      if (key && k0 === key) return;
      clear();
      if (splitH) {
        const place = (group: HTMLElement[], edge: "left" | "right") => {
          if (!group.length) return false;
          const p = packStack(group.length, 0, d.height, btn, band);
          if (!p) return false;
          group.forEach((c, i) => {
            const sl = p.slots[i];
            c.classList.add("wrapped");
            c.style.top = `${sl.y.toFixed(1)}px`;
            if (edge === "left") {
              c.style.left = "0px";
              c.style.removeProperty("right");
            } else {
              c.style.right = "0px";
              c.style.removeProperty("left");
            }
          });
          return true;
        };
        const placedL = place(left, "left");
        const placedR = place(right, "right");
        if (!placedL && !placedR) { key = ""; return; }
        key = k0;
        html.classList.add("stack-wrap");
        chromeEl.style.setProperty("--stack-extra", "0");
        placeCopyPane();
        return;
      }
      const list = all;
      const force = breaksFloor(list.map((c) => c.querySelector<HTMLElement>(".layer") ?? c));
      const p = packStack(list.length, 0, d.height, btn, band, STACK_GAP, force);
      const k = p ? k0 : "";
      key = k;
      if (!p) return;
      html.classList.add("stack-wrap");
      list.forEach((c, i) => {
        const sl = p.slots[i];
        c.classList.add("wrapped");
        c.style.top = `${sl.y.toFixed(1)}px`;
        c.style.removeProperty("left");
        c.style.right = sl.col === 0 ? "0px" : `calc(100% + ${((sl.col - 1) * (p.btn + STACK_GAP) + STACK_GAP).toFixed(1)}px)`;
      });
      chromeEl.style.setProperty("--stack-extra", `${((p.cols - 1) * (p.btn + STACK_GAP)).toFixed(1)}px`);
      placeCopyPane();
    };
    wrap();
    for (const ev of ["mwlayout", "duoposture", "resize"]) window.addEventListener(ev, wrap);
    window.addEventListener("orientationchange", () => window.setTimeout(wrap, 350));
    new MutationObserver(wrap).observe(trayEl, { attributes: true, attributeFilter: ["class"] });
    /* the tray settles after it opens (and the dock height follows the window): re-pack on any size change */
    if (typeof ResizeObserver !== "undefined") new ResizeObserver(wrap).observe(dock);
  }

  const tFromPointer = (slide: HTMLElement, clientY: number) => {
    const r = slide.querySelector(".bright-track")!.getBoundingClientRect();
    if (r.height <= 0) return 0;
    return Math.max(0, Math.min(1, (r.bottom - clientY) / r.height));
  };

  const bindSlide = (
    slide: HTMLElement,
    apply: (id: LayerId, t: number) => void,
    current: (id: LayerId) => number,
    commit: (id: LayerId) => void = () => undefined,
  ) => {
    let sliding = false;
    slide.addEventListener("keydown", (ev) => {
      if (!brightId) return;
      const step = ev.shiftKey ? 0.1 : 0.02;
      const keys: Record<string, number> = { ArrowUp: step, ArrowRight: step, ArrowDown: -step, ArrowLeft: -step };
      if (!(ev.key in keys)) return;
      ev.preventDefault();
      apply(brightId, Math.max(0, Math.min(1, current(brightId) + keys[ev.key])));
      commit(brightId);
    });
    const down = (ev: PointerEvent) => {
      if (!brightId) return;
      sliding = true;
      slide.classList.add("dragging");
      slide.setPointerCapture(ev.pointerId);
      apply(brightId, tFromPointer(slide, ev.clientY));
      ev.preventDefault();
      ev.stopPropagation();
    };
    const move = (ev: PointerEvent) => {
      if (!sliding || !brightId) return;
      apply(brightId, tFromPointer(slide, ev.clientY));
      ev.preventDefault();
      ev.stopPropagation();
    };
    const up = (ev: PointerEvent) => {
      if (!sliding) return;
      sliding = false;
      slide.classList.remove("dragging");
      try {
        slide.releasePointerCapture(ev.pointerId);
      } catch {
        /* already released */
      }
      ev.stopPropagation();
    };
    slide.addEventListener("pointerdown", down);
    slide.addEventListener("pointermove", move);
    slide.addEventListener("pointerup", up);
    slide.addEventListener("pointercancel", up);
  };

  bindSlide(
    hueSlide,
    (id, t) => setHue(id, t * 360, false),
    (id) => clampHue(lookMap[id].hue) / 360,
  );
  bindSlide(
    opacitySlide,
    (id, t) => setOpacity(id, t, false),
    (id) => clampOpacity(lookMap[id].opacity),
  );
  bindSlide(
    lumSlide,
    (id, t) => setLum(id, BRIGHT_MIN + t * (BRIGHT_MAX - BRIGHT_MIN), false),
    (id) => (clampBright(lookMap[id].lum) - BRIGHT_MIN) / (BRIGHT_MAX - BRIGHT_MIN),
  );

  {
    let sliding = false;
    const down = (ev: PointerEvent) => {
      sliding = true;
      sgrScaleSlide.classList.add("dragging");
      sgrScaleSlide.setPointerCapture(ev.pointerId);
      const t = tFromPointer(sgrScaleSlide, ev.clientY);
      paintSgrScale(t);
      onSgrScale(t);
      ev.preventDefault();
      ev.stopPropagation();
    };
    const move = (ev: PointerEvent) => {
      if (!sliding) return;
      const t = tFromPointer(sgrScaleSlide, ev.clientY);
      paintSgrScale(t);
      onSgrScale(t);
      ev.preventDefault();
      ev.stopPropagation();
    };
    const up = (ev: PointerEvent) => {
      if (!sliding) return;
      sliding = false;
      sgrScaleSlide.classList.remove("dragging");
      try {
        sgrScaleSlide.releasePointerCapture(ev.pointerId);
      } catch {
        /* already released */
      }
      ev.stopPropagation();
    };
    sgrScaleSlide.addEventListener("pointerdown", down);
    sgrScaleSlide.addEventListener("pointermove", move);
    sgrScaleSlide.addEventListener("pointerup", up);
    sgrScaleSlide.addEventListener("pointercancel", up);
  }

  for (const id of LAYER_ORDER) {
    onBright(id, lookMap[id].lum);
    onHue(id, lookMap[id].hue);
    onOpacity(id, lookMap[id].opacity);
    paintTile(id);
  }

  const syncNet = () => {
    const anyOn = anyLayerOn();
    netBtn.classList.toggle("on", anyOn);
    netBtn.setAttribute("aria-pressed", String(anyOn));
  };

  netBtn.addEventListener("click", () => {
    const anyOn = anyLayerOn();
    if (!anyOn) onRestoreAll();
    if (tray.classList.contains("open")) closeTray();
    else {
      closeAbout();
      closeUi();
      closeLayerSheet();
      openTray();
    }
    syncNet();
  });

  root.querySelector("#dish-toggle")?.addEventListener("click", () => {
    closeAbout();
    closeUi();
    onDish();
  });

  const wireSheet = (btn: HTMLButtonElement, page: HTMLElement) => {
    btn.addEventListener("click", () => {
      const open = !page.classList.contains("open");
      closeAbout();
      if (!open) return;
      closeUi();
      closeLayerSheet();
      if (tray.classList.contains("open")) hideTray();
      page.classList.add("open");
      root.classList.add("sheet-open");
      btn.classList.add("on");
      btn.setAttribute("aria-expanded", "true");
    });
  };
  wireSheet(slToggle, slSheet);
  /* Opening S on Duo landscape starts the concordance full screen (Back docks it into the article). */
  slToggle.addEventListener("click", () => {
    if (slSheet.classList.contains("open")) slSheet.classList.remove("conc-docked");
    placeConcordance();
  });
  /* A filing link anywhere selects that filing in the concordance (S opens at the top to show it). */
  const focusFiling = (id: string) => {
    if (!slSheet.classList.contains("open")) slToggle.click();
    slSheet.classList.remove("conc-docked");
    placeConcordance();
    slSheet.scrollTop = 0;
    focusConcordance(id);
  };
  /* Any FCC filing link in the app (an ECFS document the matrix knows) opens the focused S page
     instead of leaving the app; that filing is selected. The selected filing's own "Open on FCC ECFS" link still goes out. */
  document.addEventListener(
    "click",
    (ev) => {
      const a = (ev.target as Element | null)?.closest?.<HTMLAnchorElement>("a[href]");
      if (!a || a.classList.contains("fcc-conc-link")) return;
      const id = ecfsFilingId(a.href);
      if (!id || !concordanceMayHave(id)) return;
      ev.preventDefault();
      ev.stopPropagation();
      focusFiling(id);
    },
    true,
  );

  {
    const SCINT_STORE = "meshweave.scintillate.v1";
    const btn = root.querySelector<HTMLElement>("#scint-toggle");
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    let on = false;
    try {
      on = localStorage.getItem(SCINT_STORE) === "1";
    } catch {
      /* private mode */
    }
    const paint = () => {
      btn?.classList.toggle("on", on);
      btn?.setAttribute("aria-pressed", String(on));
      const still = reduce?.matches ?? false;
      btn?.setAttribute(
        "title",
        still
          ? "Scintillate — paused while Reduce Motion is on"
          : on
            ? "Scintillate on — tap to calm the sky"
            : "Scintillate — stars and satellites twinkle",
      );
      btn?.classList.toggle("still", still);
    };
    btn?.addEventListener("click", () => {
      on = !on;
      try {
        localStorage.setItem(SCINT_STORE, on ? "1" : "0");
      } catch {
        /* private mode */
      }
      paint();
      onScintillate(on);
    });
    reduce?.addEventListener?.("change", paint);
    paint();
    onScintillate(on);
  }

  root.querySelector("#capture-toggle")?.addEventListener("click", () => {
    closeAbout();
    closeUi();
    if (tray.classList.contains("open")) hideTray();
    const cap = root.querySelector("#capture-toggle");
    cap?.classList.add("on");
    window.setTimeout(() => cap?.classList.remove("on"), 420);
    onCapture();
  });

  /* Ui page picker: shows a layer's description; toggles nothing. */
  const uiStack = root.querySelector<HTMLElement>("#ui-stack")!;
  const uiDesc = root.querySelector<HTMLElement>("#ui-pick-desc")!;
  /* Hinge (Mo, card Q1): the Ui pick column wraps like the Equipment stack (44pt picks, 8pt gaps, more columns
     inboard only when one column can't hold them; a horizontal crease is skipped). Picks are positioned, not moved. */
  {
    let key = "";
    let wasOpen = false;
    const clear = () => {
      uiSheet.classList.remove("ui-wrap");
      uiSheet.style.removeProperty("--ui-stack-w");
      uiSheet.style.removeProperty("--ui-stack-h");
      uiSheet.style.removeProperty("--ui-btn");
      for (const b of uiStack.querySelectorAll<HTMLElement>(".ui-pick")) { b.style.removeProperty("top"); b.style.removeProperty("right"); }
    };
    const wrapUi = () => {
      const open = uiSheet.classList.contains("open");
      if (!open) { if (key) { clear(); key = ""; } wasOpen = false; return; }
      wasOpen = true;
      const wasWrapped = uiSheet.classList.contains("ui-wrap");
      if (wasWrapped) uiSheet.classList.remove("ui-wrap");
      const r = uiStack.getBoundingClientRect();
      const btn = r.width || 45.35;
      if (wasWrapped) uiSheet.classList.add("ui-wrap");
      if (r.height < 1) return;
      const fb = foldBandY();
      const band = fb ? { y0: fb.y0 - r.top, y1: fb.y1 - r.top } : null;
      const picks = [...uiStack.querySelectorAll<HTMLElement>(".ui-pick")];
      const k0 = `${r.height}|${btn}|${band ? band.y0 + "," + band.y1 : ""}`;
      if (key && k0 === key) return;
      clear();
      const force = breaksFloor(picks);
      const p = packStack(picks.length, 0, r.height, btn, band, STACK_GAP, force);
      const k = p ? k0 : "";
      key = k;
      if (!p) return;
      const b = p.btn;
      uiSheet.style.setProperty("--ui-btn", `${Math.max(btn, 44).toFixed(2)}px`);
      uiSheet.style.setProperty("--ui-stack-w", `${(p.cols * b + (p.cols - 1) * STACK_GAP).toFixed(1)}px`);
      /* Duo landscape: the scrim hugs the packed group. Other families keep the stretched column. */
      if (document.documentElement.classList.contains("fold-v")) {
        const used = Math.max(...p.slots.map((s) => s.y)) + b;
        uiSheet.style.setProperty("--ui-stack-h", `${used.toFixed(1)}px`);
      }
      uiSheet.classList.add("ui-wrap");
      picks.forEach((el, i) => {
        const sl = p.slots[i];
        el.style.top = `${sl.y.toFixed(1)}px`;
        el.style.right = `${(sl.col * (b + STACK_GAP)).toFixed(1)}px`;
      });
    };
    for (const ev of ["mwlayout", "duoposture", "resize"]) window.addEventListener(ev, wrapUi);
    window.addEventListener("orientationchange", () => window.setTimeout(wrapUi, 350));
    new MutationObserver(() => {
      if (uiSheet.classList.contains("open") !== wasOpen) wrapUi();
    }).observe(uiSheet, { attributes: true, attributeFilter: ["class"] });
    if (typeof ResizeObserver !== "undefined") new ResizeObserver(() => { if (wasOpen) wrapUi(); }).observe(uiStack);
  }

  let uiPicked: LayerId | null = null;
  /** Notes use one fixed size (18px, the stack note size). The icon grid below takes 4 columns (8 when the
      pane is wide enough for 8 with at least 24px gaps), with one gap between icons, at both sides and
      above. If note plus grid would overflow, the grid gives way first (smaller icons, then tighter
      gaps); only then does the text step down. */
  const UI_DESC_FS = 18;
  const UI_GRID_IC = 40;
  const fitUiDesc = () => {
    if (!uiPicked || !uiDesc.clientHeight) return;
    const grid = uiDesc.querySelector<HTMLElement>(".ui-grid");
    const ds = getComputedStyle(uiDesc);
    const w = uiDesc.clientWidth - parseFloat(ds.paddingLeft) - parseFloat(ds.paddingRight);
    let fs = UI_DESC_FS;
    let ic = UI_GRID_IC;
    let gmax = 999;
    let g = 0;
    const apply = () => {
      const cols = w >= 8 * ic + 9 * 24 ? 8 : 4;
      g = Math.max(0, Math.min((w - cols * ic) / (cols + 1), gmax));
      uiDesc.style.fontSize = `${fs}px`;
      if (grid) {
        grid.style.setProperty("--ui-ic", `${ic}px`);
        grid.style.setProperty("--ui-g", `${g.toFixed(2)}px`);
        grid.style.setProperty("--ui-cols", String(cols));
      }
    };
    const over = () => uiDesc.scrollHeight > uiDesc.clientHeight + 1 || uiDesc.scrollWidth > uiDesc.clientWidth + 1;
    apply();
    while (over()) {
      if (ic > 24) ic -= 2;
      else if (gmax > 6) gmax = Math.max(6, Math.min(gmax, g) - 2);
      else if (fs > 12) fs -= 0.5;
      else break;
      apply();
    }
    uiDesc.dataset.fs = String(fs);
    uiDesc.dataset.ic = String(ic);
  };
  const pickUi = (id: LayerId | null) => {
    uiPicked = id;
    for (const b of uiStack.querySelectorAll<HTMLElement>(".ui-pick")) {
      const on = b.dataset.pick === id;
      b.classList.toggle("selected", on);
      b.setAttribute("aria-pressed", String(on));
      if (on) {
        b.classList.remove("pulse");
        void b.offsetWidth;
        b.classList.add("pulse");
      }
    }
    uiSheet.classList.toggle("picked", id != null);
    if (!id) {
      uiDesc.innerHTML = "";
      return;
    }
    uiDesc.style.setProperty("--look", LAYER_SWATCH[id]);
    uiDesc.innerHTML = `<h2>${LAYER_LABEL[id]}</h2><p>${UI_PICK_DESC[id]}</p>${uiGridHtml(id)}`;
    fitUiDesc();
    requestAnimationFrame(fitUiDesc);
  };
  uiStack.addEventListener("click", (ev) => {
    const b = (ev.target as Element).closest<HTMLElement>(".ui-pick");
    if (!b) return;
    ev.stopPropagation();
    const id = b.dataset.pick as LayerId;
    pickUi(uiPicked === id ? null : id);
  });
  window.addEventListener("resize", () => requestAnimationFrame(fitUiDesc));
  window.addEventListener("orientationchange", () => window.setTimeout(fitUiDesc, 350));
  if (typeof ResizeObserver !== "undefined") new ResizeObserver(() => fitUiDesc()).observe(uiDesc);

  uiBtn.addEventListener("click", () => {
    const open = !uiSheet.classList.contains("open");
    if (open) {
      pickUi(null);
      closeAbout();
      closeLayerSheet();
      if (tray.classList.contains("open")) hideTray();
      uiSheet.classList.add("open");
      root.classList.add("sheet-open");
      uiBtn.classList.add("on");
      uiBtn.setAttribute("aria-expanded", "true");
      return;
    }
    closeUi();
  });

  let swipeY = 0;
  let swipeX = 0;
  let swiping = false;
  let dragging = false;
  const onDockStart = (ev: TouchEvent) => {
    if (ev.touches.length !== 1 || tray.classList.contains("dismissing")) return;
    swiping = true;
    dragging = false;
    swipeX = ev.touches[0].clientX;
    swipeY = ev.touches[0].clientY;
    tray.style.transition = "none";
  };
  const onDockMove = (ev: TouchEvent) => {
    if (!swiping || ev.touches.length !== 1) return;
    if (tiles.scrollTop > 1) return;
    const dx = ev.touches[0].clientX - swipeX;
    const dy = ev.touches[0].clientY - swipeY;
    if (!dragging) {
      if (dy > -10) return;
      if (Math.abs(dy) <= Math.abs(dx) * 1.15) return;
      dragging = true;
    }
    const y = Math.min(0, dy);
    tray.style.transform = `translateY(${y}px)`;
    tray.style.opacity = String(Math.max(0.2, 1 + y / 260));
  };
  const onDockEnd = (ev: TouchEvent) => {
    if (!swiping) return;
    swiping = false;
    const t = ev.changedTouches[0];
    const dx = t.clientX - swipeX;
    const dy = t.clientY - swipeY;
    const flicked = dy < -56 && Math.abs(dy) > Math.abs(dx) * 1.15;
    if (dragging || flicked) {
      if (flicked || dy < -48) closeTray();
      else {
        tray.style.transition = "transform 0.22s ease-out, opacity 0.22s ease-out";
        tray.style.transform = "";
        tray.style.opacity = "";
      }
    }
    dragging = false;
  };
  const dockIcons = root.querySelector<HTMLElement>(".dock-icons")!;
  dockIcons.addEventListener("touchstart", onDockStart as EventListener, { passive: true });
  dockIcons.addEventListener("touchmove", onDockMove as EventListener, { passive: true });
  dockIcons.addEventListener("touchend", onDockEnd as EventListener, { passive: true });
  dockIcons.addEventListener("touchcancel", onDockEnd as EventListener, { passive: true });

  const tileCount: Partial<Record<LayerId, number>> = {};
  const meshLinks: Partial<Record<LayerId, number>> = {};
  const tileTitle = (btn: HTMLElement, id: LayerId) => {
    const n = tileCount[id] ?? 0;
    const links = meshLinks[id];
    btn.title = `${LAYER_LABEL[id]} · ${n.toLocaleString()}${links != null ? ` · ${links.toLocaleString()} laser links lit` : ""} — ${LAYER_HINT[id]}`;
  };

  return {
    setStatus(text: string) {
      const el = root.querySelector("#status-line");
      if (el) el.textContent = text;
    },
    setSource(source: CatalogSource, count?: number, epochMs?: number) {
      const el = root.querySelector<HTMLElement>("#source-line");
      if (!el) return;
      const name =
        source === "supgp" ? "SpaceX SupGP" : source === "gp" ? "GP fallback" : "Bundled snapshot";
      const bits = [name];
      if (count != null) bits.push(count.toLocaleString());
      if (epochMs != null && Number.isFinite(epochMs)) {
        const hrs = Math.max(0, (Date.now() - epochMs) / 3600000);
        bits.push(hrs < 1 ? "<1 h old" : `${hrs.toFixed(0)} h old`);
      }
      el.textContent = bits.join(" · ");
      el.title = "Position source: SupGP is fitted by CelesTrak to SpaceX’s ~8-hourly ephemerides; GP is the fallback; the bundled snapshot is last resort.";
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
      for (const btn of root.querySelectorAll<HTMLElement>(".dock .layer[data-layer]")) {
        const id = btn.dataset.layer as LayerId;
        const n = counts[id] ?? 0;
        tileCount[id] = n;
        const el = btn.querySelector("[data-count]");
        if (el) el.textContent = n.toLocaleString();
        tileTitle(btn, id);
      }
    },
    /** Lit laser links touching each mesh shell (polar, 53°, 43°, VLEO): shown in that tile's tooltip. */
    setMeshLinks(links: Partial<Record<LayerId, number>>) {
      for (const id of Object.keys(links) as LayerId[]) {
        meshLinks[id] = links[id] ?? 0;
        const btn = root.querySelector<HTMLElement>(`.dock .layer[data-layer="${id}"]`);
        if (btn) tileTitle(btn, id);
      }
    },
    setCount(id: LayerId, n: number) {
      const btn = root.querySelector<HTMLElement>(`.dock .layer[data-layer="${id}"]`);
      const el = btn?.querySelector("[data-count]");
      if (el) el.textContent = n.toLocaleString();
    },
    setPressed(id: LayerId, on: boolean) {
      layerOn[id] = on;
      root.querySelector(`.dock .layer[data-layer="${id}"]`)?.setAttribute("aria-pressed", String(on));
      if (brightId === id) syncPower(on);
      const anyOn = anyLayerOn();
      const net = root.querySelector("#net-toggle");
      net?.classList.toggle("on", anyOn);
      net?.setAttribute("aria-pressed", String(anyOn));
    },
    setClock(date: Date) {
      const text = `${date.toISOString().slice(0, 19).replace("T", " ")}Z`;
      if (text === clockText) return;
      clockText = text;
      if (clockEl) clockEl.textContent = text;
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
      for (const card of el.querySelectorAll<HTMLElement>("[data-layer]")) {
        const id = card.dataset.layer as LayerId;
        if (!(id in lookMap)) continue;
        card.style.color = lookCssFor(id);
      }
    },

    setDishMode(mode: DishHudMode) {
      const btn = root.querySelector("#dish-toggle");
      if (!btn) return;
      root.classList.toggle("dish-on", mode !== "off");
      btn.classList.toggle("on", mode !== "off");
      btn.classList.toggle("obscure", mode === "obscure");
      btn.setAttribute("aria-pressed", String(mode !== "off"));
      btn.setAttribute(
        "title",
        mode === "off"
          ? "Location — this dish"
          : mode === "on"
            ? "Location — hide GPS"
            : "Location — stop tracking",
      );
    },
  };
}
