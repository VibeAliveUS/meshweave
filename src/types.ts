export type SkyKind = "leo53" | "leo43" | "vleo" | "polar" | "raising" | "deorbit";

export type GroundKind = "gateway" | "planned";

export type LinkKind = "isl" | "feeder";

export type TrackKind = "orbit";

export type OverlayKind = "galaxy" | "coast" | "earth";

export type LayerId = SkyKind | GroundKind | LinkKind | TrackKind | OverlayKind;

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
};

export type CatalogSource = "supgp" | "gp" | "cache";

export type Catalog = {
  omm: Omm[];
  sats: SatMeta[];
  source: CatalogSource;
  fetchedAt: number;
};

export const FLEET_LAYERS: LayerId[] = [
  "polar",
  "leo53",
  "leo43",
  "vleo",
  "raising",
  "deorbit",
  "gateway",
  "planned",
  "isl",
  "feeder",
  "orbit",
];

export const GLOBE_LAYERS: LayerId[] = ["earth", "coast", "galaxy"];

/** Operational shells the laser-mesh look can paint; a shell’s own look wins once adjusted or saved. */
export const ISL_SHELLS: LayerId[] = ["leo53", "leo43", "vleo"];

export const LAYER_ORDER: LayerId[] = [...FLEET_LAYERS, ...GLOBE_LAYERS];

export const LAYER_LABEL: Record<LayerId, string> = {
  polar: "Polar / SSO",
  leo53: "53° shell",
  leo43: "43° shell",
  vleo: "VLEO shell",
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
};

export const LAYER_HINT: Record<LayerId, string> = {
  leo53: "Operational Starlink in the ~53° shells",
  leo43: "Operational Starlink in the ~43° shells",
  vleo: "Operational Starlink in the ~330–370 km VLEO shells",
  polar: "70° and sun-synchronous planes",
  raising: "Below shell altitude, still climbing",
  deorbit: "Low altitude, likely leaving orbit",
  gateway: "Live Ka/E-band gateway earth stations",
  planned: "Filed or reported, not confirmed live",
  isl: "In-plane necklace inside each shell; luminosity only, not real traffic",
  feeder: "One gateway to one satellite above a 25° mask",
  orbit: "96-minute SGP4 trail of the selected spacecraft",
  earth: "Night globe: hue and luminosity of city lights",
  coast: "Glowing continent outlines on the night globe",
  galaxy: "Galactic equator in the Gaia dust lane, plus lensed Sagittarius A*",
};

export const LAYER_INFO: Record<LayerId, { name: string; type: string; capabilities: string; detail: string }> = {
  leo43: {
    name: "43° shell",
    type: "User-service LEO spacecraft",
    capabilities:
      "Lower-inclination shells (~43°) at ~550 km. Same user/feeder radios and optical ISL as the 53° fleet; denser coverage toward the equator and lower mid-latitudes.",
    detail:
      "These planes sit near 43° inclination so they spend more of each orbit over the populated tropics and subtropics. Laser mesh can paint this shell with the 53° shell; dragging or saving this tile overrides the mesh and the shell’s saved look wins. Each spacecraft carries a Ku-band user phased array, Ka or E-band gateway radios, and optical inter-satellite links. On this globe they are the diamonds of this layer. They are eligible as a serving satellite and as laser hops in the dish path.",
  },
  leo53: {
    name: "53° shell",
    type: "User-service LEO spacecraft",
    capabilities:
      "The dense ~450–570 km shells at 53° / 53.2°. Ku-band user beams, Ka/E-band gateway feeders, optical inter-satellite links. Primary mid-latitude coverage.",
    detail:
      "This is the bulk of the operational constellation — Gen1 and Gen2 birds in the 53° and 53.2° shells. These points take this layer’s color. Laser mesh can paint this shell with the 43° and VLEO shells; dragging or saving this tile overrides the mesh and that saved look stays. A typical Starlink dish at mid-latitude is looking at one of these. They downlink to users, crosslink over laser, and dump traffic into a gateway when one is in view. Positions are SGP4 from public element sets, not SpaceX’s internal ephemeris.",
  },
  vleo: {
    name: "VLEO shell",
    type: "Very-low Earth orbit spacecraft",
    capabilities:
      "Operational birds at ~330–370 km: V3 broadband and V1 Direct-to-Cell. Same geometric laser mesh and feeder model as the higher shells.",
    detail:
      "SpaceX is flying a lower operational band here — Direct-to-Cell around 360 km and V3 broadband toward 330–360 km — while the older V1/V2 fleet sits higher. Public catalogs do not tag generation, so this layer is altitude: 315–400 km at 43° and 53° inclinations. Laser mesh can paint this shell with the 53° and 43° shells; dragging or saving this tile keeps its own color. These birds are eligible as a serving satellite and as laser hops. Below 315 km is still deorbit.",
  },
  polar: {
    name: "Polar / SSO",
    type: "High-inclination LEO spacecraft",
    capabilities:
      "70° and sun-synchronous planes. Extends service into polar regions and fills revisit gaps the 53° shells cannot cover. Same laser mesh and user downlink as other operational birds.",
    detail:
      "Inclination 70° and sun-synchronous (~97°) planes. They cover high latitudes the 53° shells never reach and provide extra crossing geometry for the laser mesh. Same payload class: user beams, gateway feeders, optical ISL. Polar coverage for aviation, maritime, and high-latitude ground terminals depends on these planes.",
  },
  raising: {
    name: "Raising",
    type: "Orbit-raising spacecraft",
    capabilities:
      "Recently deployed birds still climbing on ion thrusters (below shell altitude). Tracked in the catalog but not used as a serving satellite or laser hop in the dish path.",
    detail:
      "After launch, Starlink spacecraft spiral up on krypton or argon ion thrusters for weeks to months. Mean-motion altitude between the VLEO band and the 450 km shells is classified here. They may already have radios on, but this model will not pick them as a serving satellite or laser hop — they are still climbing and often not in the traffic mesh. The dish path skips them.",
  },
  deorbit: {
    name: "Deorbit",
    type: "End-of-life spacecraft",
    capabilities:
      "Low-altitude objects likely leaving orbit. Shown for completeness; excluded from routing and the laser mesh.",
    detail:
      "Altitude below ~315 km. These are usually failed or retiring vehicles in atmospheric decay, below the VLEO operating band. They are plotted so the catalog is complete, then excluded from serving-sat selection, laser neighbors, and gateway feeders.",
  },
  gateway: {
    name: "Gateway",
    type: "Ka / E-band earth station",
    capabilities:
      "Operational ground gateways that terminate feeder links into terrestrial fiber. The dish path ends at the highest-elevation live gateway reachable from the serving satellite via laser hops.",
    detail:
      "Each site is a licensed earth station (FCC IBFS and community lists) with large Ka- or E-band dishes that stare at passing Starlink spacecraft and hand traffic to terrestrial fiber. This app does not know live gateway load. The feeder line is simply the satellite currently highest above a 25° elevation mask. The gold dish path exits the constellation at one of these.",
  },
  planned: {
    name: "Planned GW",
    type: "Filed or reported earth station",
    capabilities:
      "Sites from FCC IBFS and community lists that are not confirmed operational. Drawn dimmer; not used as a path exit.",
    detail:
      "Filed, reported, or under construction. They are shown for siting context and are never used as the end of the dish path.",
  },
  isl: {
    name: "Laser mesh",
    type: "Optical inter-satellite link (modeled)",
    capabilities:
      "SpaceX does not publish live laser topology. Each operational shell is meshed only to itself: in-plane neighbors inside laser range, Earth-occultation culled. Raising and deorbit birds are not linked.",
    detail:
      "Lines between spacecraft. This tile is luminosity only — the hue slider hides. Dragging luminosity still paints the 53°, 43°, and VLEO shells and the links that belong to them. A shell you then adjust or save keeps its own color — that preset wins over the mesh. Real Starlink ISL is a flown optical mesh; the live graph is not public. Here each operational shell is a separate necklace: in-plane neighbors only, no links between shells, and no links on raising or deorbit birds. It is a connectivity cartoon, not routing. The dish hologram is separate: the beams are the user link (active + previous bird), not ISL.",
  },
  feeder: {
    name: "Feeder",
    type: "Gateway downlink (modeled)",
    capabilities:
      "Each live gateway locks to one satellite, and each satellite locks to at most one gateway (highest elevation above a 25° mask). Not a live traffic map.",
    detail:
      "Lines from live gateway dots up into the orbital mesh. Matching is one-to-one: a gateway and a satellite each appear in at most one feeder lock, preferring the highest elevation above a 25° mask. That is how this globe guesses a landing point for the dish path after laser hops. The Wi-Fi dish lock is separate and can hold two birds, briefly three, at handover. It is not a live map of which gateway a given user is actually using.",
  },
  orbit: {
    name: "Orbital path",
    type: "One-revolution SGP4 trail",
    capabilities:
      "Trail on the selected or dish-locked spacecraft. About 96 minutes of propagated positions — one circuit around Earth at Starlink altitude.",
    detail:
      "Low Earth orbit at ~550 km has a Kepler period of about 95–97 minutes (T = 2π √(a³/μ) with a ≈ 6 930 km). The trail is sampled for 96 minutes so it draws roughly one full revolution and wraps the globe once. It is SGP4 in Earth-fixed coordinates, not a closed inertial ellipse: Earth turns ~24° under the spacecraft during that hour, so the path does not quite meet itself. Tap a bird, or lock this dish, to draw it. Toggle this tile to hide the trail.",
  },
  earth: {
    name: "Earth",
    type: "Night globe",
    capabilities:
      "City-light Earth. Hue and luminosity follow this tile; off hides the globe and its atmosphere. Continents stay a separate overlay.",
    detail:
      "The black Earth with night lights. This tile tints and dims that sphere. It is not the continent outlines and not the Gaia shell. Off leaves spacecraft and coasts hanging in the sky.",
  },
  coast: {
    name: "Continents",
    type: "Coastline overlay",
    capabilities:
      "Glowing land outlines on the night globe. Hue and luminosity follow this tile; off hides the coasts.",
    detail:
      "Natural Earth–style coastlines as additive line work just above the night Earth, occulted by the limb. Recolor them with the dock sliders so the glow follows the layer color. They are a map, not political borders.",
  },
  galaxy: {
    name: "Galactic center",
    type: "Inertial sky overlay",
    capabilities:
      "The galactic equator is painted in the Gaia dust lane through the bulge — not a hoop through empty sky, and not the Sgr A* inner flow. Earth occults it. The photon ring is nearly face-on from Earth; that is a different plane. Default scale lets Earth occult the hole; the scale slider goes down to about 1/500 of that (the true shadow is ~50 μas, far smaller).",
    detail:
      "Sgr A* is at J2000 RA 17h 45m 40s, Dec −29° 00′ 28″, so it transits overhead near latitude 29°S. The overlay is a child of the GMST-yawed shell, so spinning the globe and running the clock keep the plane on the Milky Way. Tap this tile to fly onto the Earth–Sgr A* line so Earth sits in the hole; leave the tile or turn the layer off and the camera unlocks. The Hammer map at physik.uzh.ch/~psaha/mus/globemw is the 2D version of that geometry, not a replacement texture. The ring lenses the Gaia map (see blackhole.plav.in / Synchray.jl), not a science-grade Kerr render.",
  },
};

export const SKY_COLOR: Record<SkyKind, [number, number, number]> = {
  leo53: [0.90, 0.93, 0.97],
  leo43: [0.55, 0.82, 0.95],
  vleo: [0.96, 0.64, 0.36],
  polar: [0.58, 0.42, 0.98],
  raising: [0.37, 0.92, 0.82],
  deorbit: [0.98, 0.45, 0.52],
};

export const LAYER_SWATCH: Record<LayerId, string> = {
  leo53: "#e6eef7",
  leo43: "#8cd1f2",
  vleo: "#f4a35c",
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
};
