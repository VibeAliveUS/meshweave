import "./style.css";
import { loadCachedCatalog, loadGateways, loadLiveCatalog } from "./catalog";
import { pollDish, type DishSample } from "./dish";
import { Globe } from "./globe";
import { createHud } from "./hud";
import { buildFeeders, buildIsl } from "./links";
import { azElToScenePoint, dishOrigin, lookSceneDir, matchLookSat } from "./look";
import { bestSatOver, routeUsers, type UserPin } from "./path";
import { ecefKmToScene, sceneLengthToKm } from "./math";
import {
  LAYER_ORDER,
  type Catalog,
  type Gateway,
  type LayerId,
  type SatMeta,
  type SkyKind,
} from "./types";

const canvas = document.querySelector<HTMLCanvasElement>("#globe")!;
const hudRoot = document.querySelector<HTMLElement>("#hud")!;
const globe = new Globe(canvas);

const visible = Object.fromEntries(LAYER_ORDER.map((id) => [id, true])) as Record<LayerId, boolean>;

const hud = createHud(
  hudRoot,
  (id) => {
    visible[id] = !visible[id];
    hud.setPressed(id, visible[id]);
    dirtyLinks = true;
    applyNow();
  },
  onDishButton,
  restoreAllLayers,
);

function restoreAllLayers(): void {
  for (const id of LAYER_ORDER) {
    visible[id] = true;
    hud.setPressed(id, true);
  }
  dirtyLinks = true;
  applyNow();
}

let sats: SatMeta[] = [];
let gateways: Gateway[] = [];
let ecef = new Float32Array(0);
let ecefFrom = new Float32Array(0);
let ecefTo = new Float32Array(0);
let tFrom = 0;
let tTo = 0;
let selected = -1;
let dirtyLinks = true;
let lastLink = 0;
let ready = false;
let users: UserPin[] = [];
let userSeq = 1;
let lastRoute = 0;
let dishOn = false;
let dishTimer: number | null = null;
let dishLock = -1;
let lastDishApply = 0;
let dishFramed = false;
let phoneGps: { lat: number; lon: number } | null = null;
let lastDish: DishSample | null = null;

const DISH_ID = 0;

const worker = new Worker(new URL("./worker.ts", import.meta.url), { type: "module" });

function skyOn(): Record<SkyKind, boolean> {
  return {
    leo53: visible.leo53,
    leo43: visible.leo43,
    polar: visible.polar,
    raising: visible.raising,
    deorbit: visible.deorbit,
  };
}

function lerpEcef(now: number): Float32Array {
  if (ecefTo.length === 0) return ecef;
  if (ecefFrom.length !== ecefTo.length) {
    ecef.set(ecefTo);
    return ecef;
  }
  const span = tTo - tFrom;
  const u = span <= 0 ? 1 : Math.max(0, Math.min(1, (now - tFrom) / span));
  const n = ecefTo.length;
  for (let i = 0; i < n; i++) ecef[i] = ecefFrom[i] + (ecefTo[i] - ecefFrom[i]) * u;
  return ecef;
}

function applyNow(): void {
  if (!ready || ecef.length === 0) return;
  const now = Date.now();
  const xyz = lerpEcef(now);
  globe.setSatellites(xyz, sats, visible);
  if (!dishOn) globe.setGateways(gateways, visible);
  const relink = !dishOn && (now - lastLink > 2500 || dirtyLinks);
  if (relink) {
    const isl = visible.isl ? buildIsl(xyz, sats, now, skyOn()) : new Float32Array(0);
    const feeder = visible.feeder
      ? buildFeeders(xyz, sats, gateways, skyOn(), visible.gateway)
      : new Float32Array(0);
    globe.setLines(isl, feeder, visible.isl, visible.feeder);
    hud.setCounts({
      leo53: sats.filter((s) => s.kind === "leo53").length,
      leo43: sats.filter((s) => s.kind === "leo43").length,
      polar: sats.filter((s) => s.kind === "polar").length,
      raising: sats.filter((s) => s.kind === "raising").length,
      deorbit: sats.filter((s) => s.kind === "deorbit").length,
      gateway: gateways.filter((g) => g.status === "operational").length,
      planned: gateways.filter((g) => g.status !== "operational").length,
      isl: isl.length / 6,
      feeder: feeder.length / 6,
    });
    lastLink = now;
    dirtyLinks = false;
  }
  if (dishOn) {
    if (dishLock >= 0 && xyz.length >= dishLock * 3 + 3) {
      globe.updateDishLock(
        ecefKmToScene(xyz[dishLock * 3], xyz[dishLock * 3 + 1], xyz[dishLock * 3 + 2]),
      );
    }
    if (now - lastDishApply > 200) {
      applyDishLook(xyz);
      lastDishApply = now;
    }
  } else if (users.length && (now - lastRoute > 1000 || relink)) {
    refreshUserRoutes(xyz, now);
    lastRoute = now;
  }
  if (!dishOn && selected >= 0) showPick(selected, false);
}

function addUser(lat: number, lon: number): void {
  const extras = users.filter((u) => !u.dish);
  if (extras.length >= 7) {
    const drop = extras[0];
    users = users.filter((u) => u.id !== drop.id);
  }
  users.push({ id: userSeq++, lat, lon });
  const xyz = lerpEcef(Date.now());
  refreshUserRoutes(xyz, Date.now());
}

function refreshUserRoutes(xyz: Float32Array, now: number): void {
  globe.setUsers(users.filter((u) => !u.dish));
  if (!users.length) {
    globe.setUserPath(new Float32Array(0));
    return;
  }
  const routes = routeUsers(users, xyz, sats, gateways, now, skyOn());
  const line: number[] = [];
  for (const r of routes) {
    line.push(...r.line);
  }
  globe.setUserPath(new Float32Array(line));
  const dishRoute = routes.find((r) => r.pin.dish);
  const focus = dishRoute ?? routes[routes.length - 1];
  if (!focus) return;
  const hops = focus.hops.map((h) => h.name).join(" → ");
  const lasers = Math.max(0, focus.hops.filter((h) => h.kind === "sat").length - 1);
  const lockBit =
    dishOn && dishLock >= 0 && sats[dishLock]
      ? `Locked ${sats[dishLock].name}`
      : "Modeled user path";
  hud.setInspect(
    `<b>${lockBit}</b><br>${hops}<br>${lasers} laser hop${lasers === 1 ? "" : "s"}. Not live Starlink traffic.`,
  );
}

function onDishButton(): void {
  if (dishOn) {
    stopDish();
    return;
  }
  dishOn = true;
  dishLock = -1;
  lastDishApply = 0;
  dishFramed = false;
  selected = -1;
  globe.setTrail(null);
  globe.setTracking(true);
  globe.setLines(new Float32Array(0), new Float32Array(0), false, false);
  globe.setUserPath(new Float32Array(0));
  hud.setDishArmed(true);
  hud.setStatus("Polling this dish for GPS and look angle…");
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        phoneGps = { lat: pos.coords.latitude, lon: pos.coords.longitude };
        if (dishOn) applyDishLook(lerpEcef(Date.now()));
      },
      () => undefined,
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 30000 },
    );
  }
  void tickDish();
  dishTimer = window.setInterval(() => void tickDish(), 2500);
}

function stopDish(): void {
  dishOn = false;
  hud.setDishArmed(false);
  if (dishTimer != null) {
    clearInterval(dishTimer);
    dishTimer = null;
  }
  lastDish = null;
  dishLock = -1;
  lastDishApply = 0;
  dishFramed = false;
  users = users.filter((u) => !u.dish);
  globe.setTracking(false);
  globe.setDishLook(null);
  globe.setUsers(users);
  dirtyLinks = true;
  if (!users.length) {
    globe.setUserPath(new Float32Array(0));
    hud.setInspect(null);
  } else {
    refreshUserRoutes(lerpEcef(Date.now()), Date.now());
  }
  hud.setStatus(
    sats.length ? `${sats.length.toLocaleString()} spacecraft` : "Dish tracking off",
  );
}

async function tickDish(): Promise<void> {
  if (!dishOn) return;
  const sample = await pollDish();
  lastDish = sample;
  const xyz = lerpEcef(Date.now());
  if (!applyDishLook(xyz)) return;
  const lat = lastDish?.lat ?? phoneGps?.lat;
  const lon = lastDish?.lon ?? phoneGps?.lon;
  if (lat == null || lon == null) return;
  users = [
    {
      id: DISH_ID,
      lat,
      lon,
      dish: true,
      label: "This dish",
      lockedServe: dishLock >= 0 ? dishLock : undefined,
    },
    ...users.filter((u) => !u.dish),
  ];
  refreshUserRoutes(xyz, Date.now());
}

function applyDishLook(xyz: Float32Array): boolean {
  const lat = lastDish?.lat ?? phoneGps?.lat;
  const lon = lastDish?.lon ?? phoneGps?.lon;
  if (lat == null || lon == null) {
    hud.setStatus(lastDish?.reachable ? "Dish reachable — waiting on GPS" : "Dish not on LAN — enable location, or join Starlink Wi‑Fi");
    return false;
  }
  const origin = dishOrigin(lat, lon, (lastDish?.altKm ?? 0) + 0.012);
  let az = lastDish?.az;
  let el = lastDish?.el;
  const kind = skyOn();
  let modeledLook = false;
  if (az == null || el == null) {
    const serve = xyz.length ? bestSatOver(origin, xyz, sats, kind) : -1;
    if (serve >= 0) {
      const p = ecefKmToScene(xyz[serve * 3], xyz[serve * 3 + 1], xyz[serve * 3 + 2]);
      const ae = azElToScenePoint(lat, lon, p);
      az = ae.az;
      el = ae.el;
    } else {
      az = 0;
      el = 90;
    }
    modeledLook = true;
  }
  const dir = lookSceneDir(lat, lon, az, el);
  const match = matchLookSat(origin, dir, xyz, sats, kind, dishLock);
  dishLock = match?.index ?? -1;
  const lockPos =
    dishLock >= 0
      ? ecefKmToScene(xyz[dishLock * 3], xyz[dishLock * 3 + 1], xyz[dishLock * 3 + 2])
      : null;
  globe.setDishLook({
    lat,
    lon,
    altKm: (lastDish?.altKm ?? 0) + 0.012,
    az,
    el,
    dir,
    lock: lockPos,
    frame: !dishFramed,
  });
  dishFramed = true;

  const src = lastDish?.reachable
    ? lastDish.lat != null
      ? "dish GPS"
      : "phone GPS + dish look"
    : "phone GPS";
  const lookSrc = modeledLook ? "modeled look (no boresight)" : "dish boresight";
  const lockTxt =
    dishLock >= 0 && sats[dishLock]
      ? `${sats[dishLock].name} · ${match?.angleDeg.toFixed(1)}° off axis`
      : "no TLE lock";
  hud.setStatus(
    `${lat.toFixed(3)}°, ${lon.toFixed(3)}° · ${az.toFixed(1)}° az ${el.toFixed(1)}° el · ${lockTxt} · ${src}, ${lookSrc}`,
  );
  return true;
}

function showPick(i: number, requestTrail = true): void {
  selected = i;
  if (i < 0) {
    if (!dishOn) hud.setInspect(null);
    globe.setTrail(null);
    return;
  }
  const sat = sats[i];
  const [x, y, z] = globe.satScenePos(i);
  const r = Math.hypot(x, y, z);
  const alt = Math.max(0, sceneLengthToKm(r) - 6378.137);
  hud.setInspect(
    `<b>${sat.name}</b><br>NORAD ${sat.norad} · ${sat.objectId}<br>${sat.inc.toFixed(2)}° inc · ${alt.toFixed(0)} km alt · ${sat.kind}`,
  );
  if (requestTrail) {
    worker.postMessage({ type: "trail", index: i, t: Date.now(), minutes: 95, samples: 96 });
  }
}

worker.onerror = (err) => {
  hud.setLoading(null);
  hud.setStatus(err.message || "Worker failed");
};

worker.onmessage = (ev: MessageEvent) => {
  const msg = ev.data as
    | { type: "ready"; count: number; ok: number }
    | { type: "state"; t: number; xyz: Float32Array }
    | { type: "trail"; index: number; xyz: Float32Array | null };

  if (msg.type === "ready") {
    if (!ready) hud.setLoading("Propagating constellation");
    selected = -1;
    globe.setTrail(null);
    if (!dishOn) hud.setInspect(null);
    globe.allocateSats(msg.count);
    ecef = new Float32Array(msg.count * 3);
    ecefFrom = new Float32Array(0);
    ecefTo = new Float32Array(0);
    worker.postMessage({ type: "tick", t: Date.now() });
    return;
  }
  if (msg.type === "state") {
    if (ecefTo.length === 0) {
      ecefFrom = new Float32Array(msg.xyz);
      ecefTo = new Float32Array(msg.xyz);
    } else {
      ecefFrom = ecefTo;
      ecefTo = new Float32Array(msg.xyz);
    }
    tFrom = tTo || msg.t;
    tTo = msg.t;
    if (!ready) {
      ready = true;
      hud.setLoading(null);
      dirtyLinks = true;
    }
    return;
  }
  if (msg.type === "trail" && msg.index === selected) {
    globe.setTrail(msg.xyz);
  }
};

const press = { x: 0, y: 0 };
canvas.addEventListener("pointerdown", (e) => {
  press.x = e.clientX;
  press.y = e.clientY;
});
canvas.addEventListener("pointerup", (e) => {
  if (Math.hypot(e.clientX - press.x, e.clientY - press.y) > 8) return;
  const i = globe.pick(e.clientX, e.clientY, sats, visible);
  if (i >= 0) {
    showPick(i);
    return;
  }
  const ground = globe.pickEarth(e.clientX, e.clientY);
  if (ground) addUser(ground.lat, ground.lon);
});

function startWorker(catalog: Catalog): void {
  sats = catalog.sats;
  hud.setStatus(`${sats.length.toLocaleString()} spacecraft · ${sourceShort(catalog.source)}`);
  hud.setLoading("Initializing SGP4");
  worker.postMessage({ type: "init", omm: catalog.omm });
}

async function boot(): Promise<void> {
  hud.setLoading("Loading catalog");
  try {
    const [catalog, gw] = await Promise.all([loadCachedCatalog(), loadGateways()]);
    gateways = gw;
    startWorker(catalog);
    void loadLiveCatalog()
      .then((live) => {
        if (live.omm.length < sats.length * 0.9) return;
        sats = live.sats;
        hud.setStatus(`${live.sats.length.toLocaleString()} spacecraft · ${sourceShort(live.source)}`);
        worker.postMessage({ type: "init", omm: live.omm });
      })
      .catch(() => undefined);
  } catch {
    try {
      const [catalog, gw] = await Promise.all([loadLiveCatalog(), loadGateways()]);
      gateways = gw;
      startWorker(catalog);
    } catch (err) {
      hud.setLoading(null);
      hud.setStatus(err instanceof Error ? err.message : "Failed to load catalog");
    }
  }
}

function sourceShort(source: string): string {
  if (source === "supgp") return "CelesTrak SupGP";
  if (source === "gp") return "CelesTrak GP";
  return "cached OMM";
}

function frame(): void {
  try {
    const now = Date.now();
    globe.setSun(new Date(now));
    hud.setClock(new Date(now));
    if (ready) applyNow();
  } catch (err) {
    console.error(err);
    hud.setStatus(err instanceof Error ? err.message : "update failed");
  }
  globe.render();
  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);
void boot();

setInterval(() => {
  if (sats.length) worker.postMessage({ type: "tick", t: Date.now() });
}, 1000);
