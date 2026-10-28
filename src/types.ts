export type SkyKind = "leo53" | "leo43" | "vleo" | "polar" | "raising" | "deorbit";

export type GroundKind = "gateway" | "planned";

export type LinkKind = "isl" | "feeder";

export type TrackKind = "orbit";

/** Highlights drawn on top of the shells: newest launches and Direct to Cell birds. */
export type HighlightKind = "newest" | "dtc";

export type OverlayKind = "galaxy" | "coast" | "earth" | "shells";

export type LayerId = SkyKind | HighlightKind | GroundKind | LinkKind | TrackKind | OverlayKind;

export type Omm = {
  OBJECT_NAME: string;
  OBJECT_ID: string;
  EPOCH: string;
  MEAN_MOTION: number;
  ECCENTRICITY: number;
  INCLINATION: number;
  RA_OF_ASC_NODE: number;
  ARG_OF_PERICENTER: number;
  MEAN_ANOMALY: number;
  EPHEMERIS_TYPE: number;
  CLASSIFICATION_TYPE: string;
  NORAD_CAT_ID: number;
  ELEMENT_SET_NO: number;
  REV_AT_EPOCH: number;
  BSTAR: number;
  MEAN_MOTION_DOT: number;
  MEAN_MOTION_DDOT: number;
  RMS?: number;
  DATA_SOURCE?: string;
};

export type Gateway = {
  name: string;
  lat: number;
  lon: number;
  status: "operational" | "planned" | string;
};

export type SatMeta = {
  name: string;
  norad: number;
  objectId: string;
  kind: SkyKind;
  inc: number;
  raan: number;
  ma0: number;
  meanMotion: number;
  epochMs: number;
  plane: number;
  altEpochKm: number;
  /** Launch designator, e.g. "2026-242" (from OBJECT_ID). */
  launch: string;
  /** CelesTrak SATCAT launch date when known (YYYY-MM-DD). */
  launchDate?: string;
  /** "[DTC]" in the CelesTrak name: a Starlink Direct to Cell satellite. */
  dtc: boolean;
  /** One of the most recent Starlink launches in this catalog. */
  newest: boolean;
};

export type CatalogSource = "supgp" | "gp" | "cache";

export type Catalog = {
  omm: Omm[];
  sats: SatMeta[];
  source: CatalogSource;
  fetchedAt: number;
  /** Launch designators flagged as newest, most recent first. */
  newest: string[];
};

export const FLEET_LAYERS: LayerId[] = [
  "newest",
  "polar",
  "leo53",
  "leo43",
  "vleo",
  "dtc",
  "raising",
  "deorbit",
  "gateway",
  "planned",
  "isl",
  "feeder",
  "orbit",
];

export const GLOBE_LAYERS: LayerId[] = ["earth", "coast", "shells", "galaxy"];

/** Operational shells the laser-mesh look can paint; a shell’s own look wins once adjusted or saved. */
export const ISL_SHELLS: LayerId[] = ["leo53", "leo43", "vleo"];

export const LAYER_ORDER: LayerId[] = [...FLEET_LAYERS, ...GLOBE_LAYERS];

export const LAYER_LABEL: Record<LayerId, string> = {
  polar: "Polar / SSO",
  leo53: "53° shell",
  leo43: "43° shell",
  vleo: "VLEO shell",
  newest: "Newest launches",
  dtc: "Direct to Cell",
  raising: "Raising",
  deorbit: "Deorbit",
  gateway: "Gateway",
  planned: "Planned GW",
  isl: "Laser mesh",
  feeder: "Feeder",
  orbit: "Orbital path",
  earth: "Earth",
  coast: "Continents",
  galaxy: "Galactic center",
  shells: "FCC shells",
};

export const LAYER_HINT: Record<LayerId, string> = {
  leo53: "Operational Starlink in the ~53° shells",
  leo43: "Operational Starlink in the ~43° shells",
  vleo: "Operational Starlink in the ~330–370 km VLEO shells",
  newest: "Strobes the spacecraft from the three most recent Starlink launches in the catalog",
  dtc: "Direct to Cell satellites (\"[DTC]\" in the CelesTrak name) with a cell-tower ripple",
  polar: "70° and sun-synchronous planes",
  raising: "Below shell altitude, still climbing",
  deorbit: "Low altitude, likely leaving orbit",
  gateway: "Live Ka/E-band gateway earth stations",
  planned: "Filed or reported, not confirmed live",
  isl: "Up to three nearest lasers per bird, ~1 in 100 hopping shells, lit by chance; a style, not real traffic",
  feeder: "One gateway to one satellite above a 25° mask",
  orbit: "96-minute SGP4 trail of the selected spacecraft",
  earth: "Night globe: hue and luminosity of city lights",
  coast: "Glowing continent outlines on the night globe",
  galaxy: "Galactic equator in the Gaia dust lane, plus lensed Sagittarius A*",
  shells: "Soft glowing rings for the Gen2 shells the FCC authorized in DA 26-36 (Jan 2026)",
};

export const LAYER_INFO: Record<LayerId, { name: string; type: string; capabilities: string; detail: string }> = {
  newest: {
    name: "Newest launches",
    type: "Fresh Starlink batches",
    capabilities:
      "Strobes every spacecraft from the three most recent Starlink launches in the loaded catalog, so you can watch a new train spread out and climb. Recent batches have gone to 53°, 70°, sun-synchronous, and a new ~30° plane.",
    detail:
      "Picked by international designator (year and launch number from OBJECT_ID), newest first. The launch date comes from the CelesTrak SATCAT when it has caught up; batches too new for SATCAT show as just launched. Tap one for its batch and launch date. The strobe sits on top of the shell colors, so a new bird keeps its shell tile too.",
  },
  dtc: {
    name: "Direct to Cell",
    type: "Cell towers in space",
    capabilities:
      "Starlink satellites that carry a phone-band payload as well as broadband. They talk straight to ordinary LTE phones in dead zones (T-Mobile T-Satellite in the U.S.). CelesTrak tags them \"[DTC]\".",
    detail:
      "They fly in the low ~340–360 km planes at 53° and 43°. In the U.S. the FCC (DA 24-1193, Nov 2024) lets Gen2 Starlink use the PCS G block for this: 1910–1915 MHz phone to space and 1990–1995 MHz space to phone, leased from T-Mobile. Outside the U.S. it may use sub-bands between 1429 and 2690 MHz with each country's approval. The ripple is a style, not a live coverage footprint. Power: two 12.8 × 4.1 m wings, 105 m² as filed with the FCC; solar est. 26–31 kW at beginning of life (area × 1361 W/m² × 18–22 % assumed silicon efficiency; SpaceX publishes no figure).",
  },
  polar: {
    name: "Polar / SSO",
    type: "High-latitude satellites",
    capabilities:
      "These birds fly near the poles (about 70° and sun-synchronous). On the globe they cover far north and south that the mid-latitude shells never reach.",
    detail:
      "Same kind of working satellite as the main fleet — user beams, ground links, and laser neighbors — just on steeper paths. Aviation, ships, and dishes at high latitudes lean on these planes. Positions come from public catalogs, not SpaceX’s live map.",
  },
  leo53: {
    name: "53° shell",
    type: "Working mid-latitude satellites",
    capabilities:
      "Most of the fleet you see at mid-latitudes. On the globe this is the thick ~450–570 km band; a typical Starlink dish in the U.S. or Europe is usually looking at one of these.",
    detail:
      "Gen1 and Gen2 birds in the 53° / 53.2° shells. They talk to user dishes, pass traffic over laser to neighbors, and dump into a ground gateway when one is in view. Laser mesh can tint this shell with the 43° and VLEO shells until you save your own look for this tile. Positions are public SGP4 — not SpaceX’s internal ephemeris.",
  },
  leo43: {
    name: "43° shell",
    type: "Working lower-inclination satellites",
    capabilities:
      "Satellites on flatter paths (~43°) around ~550 km. They spend more of each orbit over the tropics and warmer mid-latitudes.",
    detail:
      "Same radios and laser links as the 53° fleet — just denser coverage toward the equator. Diamonds of this layer’s color on the globe. Eligible as a serving satellite and as laser hops in the dish path. Laser mesh can paint this shell with the 53° shell; saving this tile keeps its own look.",
  },
  vleo: {
    name: "VLEO shell",
    type: "Very-low working satellites",
    capabilities:
      "Birds flying much lower (~330–370 km), including Direct-to-Cell and newer broadband. Still count as serving satellites and laser hops in this model.",
    detail:
      "Public catalogs don’t label “generation,” so this layer is altitude: about 315–400 km at 43° and 53°. Older fleet sits higher. Laser mesh can tint this shell with the others until you save its own color. Below ~315 km is Deorbit, not VLEO.",
  },
  raising: {
    name: "Raising",
    type: "Satellites still climbing",
    capabilities:
      "Fresh launches still spiraling up on ion thrusters. You can see them; this app won’t pick them as the dish’s serving bird or a laser hop.",
    detail:
      "Climb takes weeks to months. We put anything between the VLEO band and the ~450 km shells here. Radios may already be on, but they’re not treated as part of the traffic mesh yet — the dish path skips them.",
  },
  deorbit: {
    name: "Deorbit",
    type: "Satellites coming down",
    capabilities:
      "Very low objects, likely leaving orbit. Plotted so the catalog feels complete; left out of routing and the laser mesh.",
    detail:
      "Below ~315 km — usually failed or retiring birds in atmospheric decay. Shown on the globe, then skipped for serving-sat picks, laser neighbors, and gateway feeders.",
  },
  gateway: {
    name: "Gateway",
    type: "Live ground station",
    capabilities:
      "Big dishes on Earth that hand satellite traffic into fiber. In this app, the gold dish path ends at one of these.",
    detail:
      "Licensed sites from public FCC and community lists (Ka- or E-band). We don’t know live load. The feeder line simply picks the satellite highest above a 25° elevation mask. That’s a model of a landing point — not a live traffic map.",
  },
  planned: {
    name: "Planned GW",
    type: "Filed or reported ground station",
    capabilities:
      "Sites that are filed, reported, or under construction — not confirmed live. Drawn dimmer; never used as the path’s exit.",
    detail: "Shown for siting context only. The modeled dish path will not end here.",
  },
  isl: {
    name: "Laser mesh",
    type: "Modeled laser links (not live traffic)",
    capabilities:
      "Lines between neighboring satellites in the same shell — a necklace look. Brightness only; SpaceX does not publish live laser traffic.",
    detail:
      "Each working bird links to up to three nearest birds in its own shell; about one in a hundred also reaches the shell above or below. Each link is lit by a slow, stable random roll (shorter, main-shell, higher-capacity links win), so the mesh stays unsaturated. Links Earth blocks are dropped. Raising and deorbit birds stay unlinked. Dragging luminosity paints the 53°, 43°, and VLEO shells plus their links; a shell you then save keeps its own color. This is a connectivity cartoon, not real routing. The dish hologram’s beams are the user link, not these lasers.",
  },
  feeder: {
    name: "Feeder",
    type: "Modeled gateway uplink",
    capabilities:
      "Lines from each live gateway up to one satellite overhead. A guess at where traffic lands on Earth — not a live map of your session.",
    detail:
      "One gateway locks to one satellite (and vice versa), preferring the highest elevation above a 25° mask. That’s how this globe picks a landing point after laser hops. Your Wi-Fi dish lock is separate and can hold two birds (briefly three) at handover.",
  },
  orbit: {
    name: "Orbital path",
    type: "One-orbit trail",
    capabilities:
      "Draws about 96 minutes of the selected (or dish-locked) satellite’s path — roughly one trip around Earth.",
    detail:
      "Built from public SGP4, not a perfect closed ring: Earth turns under the bird during that hour, so the trail doesn’t quite meet itself. Tap a satellite or lock this dish to draw it; toggle the tile to hide it.",
  },
  earth: {
    name: "Earth",
    type: "Night globe",
    capabilities:
      "The dark Earth with city lights. Hue and brightness follow this tile; off hides the globe and its atmosphere.",
    detail:
      "Not the continent outlines and not the Milky Way shell. Turn it off and satellites and coasts hang in empty sky.",
  },
  coast: {
    name: "Continents",
    type: "Land outlines",
    capabilities: "Glowing outlines of the continents on the night globe. Hue and brightness follow this tile.",
    detail: "Map-style coastlines, not political borders. Recolor with the dock sliders; off hides the glow.",
  },
  galaxy: {
    name: "Galactic center",
    type: "Milky Way sky overlay",
    capabilities:
      "Paints the galactic equator through the dusty Milky Way band, plus a lensed Sagittarius A*. Earth can occult it. Tap the tile to fly onto the Earth–black-hole line.",
    detail:
      "Follows the real sky as the globe spins and the clock runs. Leave the tile or turn the layer off to unlock the camera. Scale shrinks the hole from an Earth-occulting default down to about 1/500 of that size (the true shadow is tiny). Opacity and luminosity sit at one-quarter of the hue slider. This is an educational overlay, not a science-grade black-hole render.",
  },
  shells: {
    name: "FCC-authorized shells",
    type: "Reference rings, not satellites",
    capabilities:
      "One soft glowing ring per Gen2 shell in FCC Authorization DA 26-36 (Space Bureau, released Jan 9, 2026): 340 km 53°, 345 km 48°, 350 km 38°, 355 km 43°, 360 km 96.9°, 365 km and 475 km at 32° (or 28°), 480 km 53°, 485 km 43°. Credit: Federal Communications Commission.",
    detail:
      "The rings show authorized altitude and tilt; each is one sample plane, so its swing around Earth is a picture, not a real node. Satellite dots come from live elements, so birds SpaceX lowers from ~550 km toward the 480 km shells appear lower on their own.",
  },
};

export const SKY_COLOR: Record<SkyKind, [number, number, number]> = {
  leo53: [0.749, 0.89, 1.0],
  leo43: [0.55, 0.82, 0.95],
  vleo: [0.96, 0.64, 0.36],
  polar: [0.58, 0.42, 0.98],
  raising: [0.37, 0.92, 0.82],
  deorbit: [0.98, 0.45, 0.52],
};

export const LAYER_SWATCH: Record<LayerId, string> = {
  leo53: "#bfe3ff",
  leo43: "#8cd1f2",
  vleo: "#f4a35c",
  newest: "#fff4c2",
  dtc: "#ff5edb",
  polar: "#9470fa",
  raising: "#5eebcf",
  deorbit: "#fb7385",
  gateway: "#3ee07a",
  planned: "#1ee8d6",
  isl: "#e0b43a",
  feeder: "#2ee0c8",
  orbit: "#8af0ff",
  earth: "#d4b07a",
  coast: "#e7e4dc",
  galaxy: "#ffd36a",
  shells: "#9fb4ff",
};
