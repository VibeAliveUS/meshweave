export type SkyKind = "leo53" | "leo43" | "polar" | "raising" | "deorbit";

export type GroundKind = "gateway" | "planned";

export type LinkKind = "isl" | "feeder";

export type LayerId = SkyKind | GroundKind | LinkKind;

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

export const LAYER_ORDER: LayerId[] = [
  "leo53",
  "leo43",
  "polar",
  "raising",
  "deorbit",
  "gateway",
  "planned",
  "isl",
  "feeder",
];

export const LAYER_LABEL: Record<LayerId, string> = {
  leo53: "53° shell",
  leo43: "43° shell",
  polar: "Polar / SSO",
  raising: "Raising",
  deorbit: "Deorbit",
  gateway: "Gateway",
  planned: "Planned GW",
  isl: "Laser mesh",
  feeder: "Feeder",
};

export const LAYER_HINT: Record<LayerId, string> = {
  leo53: "Operational Starlink in the ~53° shells",
  leo43: "Operational Starlink in the ~43° shells",
  polar: "70° and sun-synchronous planes",
  raising: "Below shell altitude, still climbing",
  deorbit: "Low altitude, likely leaving orbit",
  gateway: "Live Ka/E-band gateway earth stations",
  planned: "Filed or reported, not confirmed live",
  isl: "Geometric laser neighbors, not real traffic",
  feeder: "Gateway to highest-elevation satellite",
};

export const LAYER_INFO: Record<LayerId, { name: string; type: string; capabilities: string; detail: string }> = {
  leo43: {
    name: "43° shell",
    type: "User-service LEO spacecraft",
    capabilities:
      "Lower-inclination shells (~43°) at ~550 km. Same user/feeder radios and optical ISL as the 53° fleet; denser coverage toward the equator and lower mid-latitudes.",
    detail:
      "These planes sit near 43° inclination so they spend more of each orbit over the populated tropics and subtropics. Each spacecraft carries a Ku-band user phased array, Ka or E-band gateway radios, and optical inter-satellite links. In this globe they are the cyan diamonds. They are eligible as a serving satellite and as laser hops in the modeled path.",
  },
  leo53: {
    name: "53° shell",
    type: "User-service LEO spacecraft",
    capabilities:
      "The dense ~530–570 km shells at 53° / 53.2°. Ku-band user beams, Ka/E-band gateway feeders, optical inter-satellite links. Primary mid-latitude coverage.",
    detail:
      "This is the bulk of the operational constellation — Gen1 and Gen2 birds in the 53° and 53.2° shells around 550 km. White points. A typical Starlink dish at mid-latitude is looking at one of these. They downlink to users, crosslink over laser, and dump traffic into a gateway when one is in view. Positions are SGP4 from public element sets, not SpaceX’s internal ephemeris.",
  },
  polar: {
    name: "Polar / SSO",
    type: "High-inclination LEO spacecraft",
    capabilities:
      "70° and sun-synchronous planes. Extends service into polar regions and fills revisit gaps the 53° shells cannot cover. Same laser mesh and user downlink as other operational birds.",
    detail:
      "Inclination 70° and sun-synchronous (~97°) planes, drawn violet. They cover high latitudes the 53° shells never reach and provide extra crossing geometry for the laser mesh. Same payload class: user beams, gateway feeders, optical ISL. Polar coverage for aviation, maritime, and high-latitude ground terminals depends on these planes.",
  },
  raising: {
    name: "Raising",
    type: "Orbit-raising spacecraft",
    capabilities:
      "Recently deployed birds still climbing on ion thrusters (below shell altitude). Tracked in the catalog but not used as a serving satellite or laser hop in the modeled path.",
    detail:
      "After launch, Starlink spacecraft spiral up on krypton or argon ion thrusters for weeks to months. Mean-motion altitude below the operational shell is classified here (teal). They may already have radios on, but this model will not pick them as a serving satellite or laser hop — they are still climbing and often not in the traffic mesh.",
  },
  deorbit: {
    name: "Deorbit",
    type: "End-of-life spacecraft",
    capabilities:
      "Low-altitude objects likely leaving orbit. Shown for completeness; excluded from routing and the laser mesh.",
    detail:
      "Altitude below ~350 km, drawn red-pink. These are usually failed or retiring vehicles in atmospheric decay. They are plotted so the catalog is complete, then excluded from serving-sat selection, laser neighbors, and gateway feeders.",
  },
  gateway: {
    name: "Gateway",
    type: "Ka / E-band earth station",
    capabilities:
      "Operational ground gateways that terminate feeder links into terrestrial fiber. The modeled path ends at the highest-elevation live gateway reachable from the serving satellite via laser hops.",
    detail:
      "Green markers. Each site is a licensed earth station (FCC IBFS and community lists) with large Ka- or E-band dishes that stare at passing Starlink spacecraft and hand traffic to terrestrial fiber. This app does not know live gateway load. The gold/red feeder line is simply the satellite currently highest above a 25° elevation mask. A modeled user path exits the constellation at one of these.",
  },
  planned: {
    name: "Planned GW",
    type: "Filed or reported earth station",
    capabilities:
      "Sites from FCC IBFS and community lists that are not confirmed operational. Drawn dimmer; not used as a path exit.",
    detail:
      "Dim green markers. Filed, reported, or under construction. They are shown for siting context and are never used as the end of a modeled user path.",
  },
  isl: {
    name: "Laser mesh",
    type: "Optical inter-satellite link (modeled)",
    capabilities:
      "SpaceX does not publish live laser topology. This is a geometric 4-neighbor model: in-plane neighbors plus an adjacent-plane crosslink inside laser range, Earth-occultation culled.",
    detail:
      "Gold lines between spacecraft. Real Starlink ISL is a flown optical mesh; the live graph is not public. Here each operational bird is wired to its in-plane neighbors and a nearby bird in an adjacent plane, if the link clears Earth and sits inside a geometric laser range. It is a connectivity cartoon, not routing. The dish hologram is separate: cyan beams are the user link (active + previous bird), not ISL.",
  },
  feeder: {
    name: "Feeder",
    type: "Gateway downlink (modeled)",
    capabilities:
      "Teal line from each live gateway to the satellite with the highest elevation above a 25° mask. Not a live traffic map.",
    detail:
      "Teal lines from green gateway dots up into the orbital mesh. Each operational gateway is paired with the satellite currently highest in its sky (25° mask, Earth-clearing). That is how this globe guesses a landing point for a modeled path after laser hops. It is not a live map of which gateway a given user is actually using.",
  },
};

export const SKY_COLOR: Record<SkyKind, [number, number, number]> = {
  leo53: [0.90, 0.93, 0.97],
  leo43: [0.55, 0.82, 0.95],
  polar: [0.73, 0.68, 0.98],
  raising: [0.37, 0.92, 0.82],
  deorbit: [0.98, 0.45, 0.52],
};

export const LAYER_SWATCH: Record<LayerId, string> = {
  leo53: "#e6eef7",
  leo43: "#8cd1f2",
  polar: "#baadf9",
  raising: "#5eebcf",
  deorbit: "#fb7385",
  gateway: "#3ee07a",
  planned: "#1f8a4c",
  isl: "#e0b43a",
  feeder: "#2ee0c8",
};
