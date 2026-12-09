import assert from "node:assert/strict";
import { test } from "node:test";
import { FACTORY_LOOK, factoryLookFor, migrateRetiredHue } from "../src/factory-look.ts";
import { factoryState } from "../src/factory-reset.ts";

const SAVED = {"newest": {"lum": 1.8435645823824753, "hue": 70.17458384084455, "opacity": 0.5902682691820076}, "polar": {"lum": 1.6390917389319952, "hue": 125.95479767221553, "opacity": 0.6665398853897261}, "leo53": {"lum": 1.763235965312644, "hue": 90, "opacity": 0.7898727115979516}, "leo43": {"lum": 1, "hue": 287.0591419677901, "opacity": 0.6788428536405977}, "vleo": {"lum": 1.953103605659518, "hue": 2.614697523345569, "opacity": 0.7217150971144585}, "dtc": {"lum": 1.8764262893655883, "hue": 300.2246582758155, "opacity": 0.687636289872712}, "raising": {"lum": 1.7011638521223202, "hue": 175.8451752605224, "opacity": 0.7493027029768249}, "deorbit": {"lum": 1.570697474871292, "hue": 352.0588235294117, "opacity": 0.7232981940017975}, "gateway": {"lum": 1.821656777727067, "hue": 142.22222222222223, "opacity": 0.8369339215984588}, "planned": {"lum": 1, "hue": 340, "opacity": 0.8093463157360925}, "feeder": {"lum": 1.7267229575536294, "hue": 16.81959669779411, "opacity": 0.7152238957350783}, "orbit": {"lum": 1.8326106800547712, "hue": 187.69230769230774, "opacity": 0.7817587098737261}, "earth": {"lum": 1.847215883158376, "hue": 18.55190147516589, "opacity": 0.7703991074598107}, "coast": {"lum": 1.4784345047923333, "hue": 43.63636363636368, "opacity": 1}, "shells": {"lum": 1.0037654039251491, "hue": 226.875, "opacity": 1}, "galaxy": {"lum": 1, "hue": 42.28187919463085, "opacity": 1}} as const;

test("factory look is Mo's saved look with the two retired blues swapped for lime and rose", () => {
  assert.deepEqual(FACTORY_LOOK, SAVED);
});

test("global reset lands on the saved look and hands out fresh objects", () => {
  const ids = Object.keys(SAVED) as (keyof typeof SAVED)[];
  const s = factoryState(ids, factoryLookFor);
  for (const id of ids) assert.deepEqual(s.looks[id], SAVED[id]);
  assert.notEqual(factoryLookFor("leo53"), FACTORY_LOOK.leo53);
});

test("a saved look that still holds an old factory blue moves to the new hue; a hue the user picked stays", () => {
  assert.equal(migrateRetiredHue("leo53", 226.77493571525247), 90);
  assert.equal(migrateRetiredHue("planned", 248.25551495466243), 340);
  assert.equal(migrateRetiredHue("leo53", 200), 200);
  assert.equal(migrateRetiredHue("vleo", 226.77493571525247), 226.77493571525247);
});
