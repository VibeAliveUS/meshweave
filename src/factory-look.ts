import type { LayerId } from "./types";

export type LayerLook = { lum: number; hue: number; opacity: number };

/* Factory look per layer: Mo's saved hue / opacity / luminosity, read verbatim from the Duo
   simulator's meshweave.layerLook.v1 on 2026-10-28, except two hues changed on 2026-12-08 because the
   old blues (53° shell 227, Planned GW 248) sank into the black of space: 53° shell is now lime (90)
   and Planned GW rose (340), both clear of every other layer. A fresh install and the global Reset
   land here, and each rail's notch marks these values. */
export const FACTORY_LOOK: Record<LayerId, LayerLook> = {
  newest: { lum: 1.8435645823824753, hue: 70.17458384084455, opacity: 0.5902682691820076 },
  polar: { lum: 1.6390917389319952, hue: 125.95479767221553, opacity: 0.6665398853897261 },
  leo53: { lum: 1.763235965312644, hue: 90, opacity: 0.7898727115979516 },
  leo43: { lum: 1, hue: 287.0591419677901, opacity: 0.6788428536405977 },
  vleo: { lum: 1.953103605659518, hue: 2.614697523345569, opacity: 0.7217150971144585 },
  dtc: { lum: 1.8764262893655883, hue: 300.2246582758155, opacity: 0.687636289872712 },
  raising: { lum: 1.7011638521223202, hue: 175.8451752605224, opacity: 0.7493027029768249 },
  deorbit: { lum: 1.570697474871292, hue: 352.0588235294117, opacity: 0.7232981940017975 },
  gateway: { lum: 1.821656777727067, hue: 142.22222222222223, opacity: 0.8369339215984588 },
  planned: { lum: 1, hue: 340, opacity: 0.8093463157360925 },
  feeder: { lum: 1.7267229575536294, hue: 16.81959669779411, opacity: 0.7152238957350783 },
  orbit: { lum: 1.8326106800547712, hue: 187.69230769230774, opacity: 0.7817587098737261 },
  earth: { lum: 1.847215883158376, hue: 18.55190147516589, opacity: 0.7703991074598107 },
  coast: { lum: 1.4784345047923333, hue: 43.63636363636368, opacity: 1 },
  shells: { lum: 1.0037654039251491, hue: 226.875, opacity: 1 },
  galaxy: { lum: 1, hue: 42.28187919463085, opacity: 1 },
};

export function factoryLookFor(id: LayerId): LayerLook {
  const f = FACTORY_LOOK[id];
  return { lum: f.lum, hue: f.hue, opacity: f.opacity };
}

/* The two hues this look used before 2026-12-08. A saved look that still holds one of them untouched
   (the old factory blue) moves to the new factory hue; any hue the user picked themselves is kept. */
export const RETIRED_FACTORY_HUE: Partial<Record<LayerId, number>> = {
  leo53: 226.77493571525247,
  planned: 248.25551495466243,
};

export function migrateRetiredHue(id: LayerId, hue: number): number {
  const old = RETIRED_FACTORY_HUE[id];
  return old !== undefined && Math.abs(hue - old) < 1e-6 ? FACTORY_LOOK[id].hue : hue;
}
