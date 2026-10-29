import "./style.css";
import { linksPerKind } from "./mesh-look";
import { loadCachedCatalog, loadGateways, loadLiveCatalog } from "./catalog";
import { pollDish, type DishSample } from "./dish";
import { dishLockSlots, EMPTY_DISH_LOCKS, fillDishLocks, type DishLockState } from "./dish-locks";
import { Globe, type HoloLock } from "./globe";
import { createHud } from "./hud";
import { watchDuoFrontScreen } from "./duo-front";
import { buildFeeders, islFromPairs, moveIslEnds, type IslLines } from "./links";
import { fillFccSection } from "./fcc";
import { CLASS_CODE, capacityLine, FCC_SHELLS, inferClass } from "./capacity";
import { azElToScenePoint, dishOrigin, lookSceneDir, rankLookSats } from "./look";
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

function nativeHandler(): { postMessage: (v: unknown) => void } | undefined {
  const wk = (window as unknown as {
    webkit?: { messageHandlers?: Record<string, { postMessage: (v: unknown) => void }> };
  }).webkit;
  return wk?.messageHandlers?.meshweave ?? wk?.messageHandlers?.globalweave ?? wk?.messageHandlers?.orbitweave;
}

const canvas = document.querySelector<HTMLCanvasElement>("#globe")!;
const hudRoot = document.querySelector<HTMLElement>("#hud")!;
const globe = new Globe(canvas);
if (!nativeHandler()) document.documentElement.classList.add("web");

const visible = Object.fromEntries(LAYER_ORDER.map((id) => [id, true])) as Record<LayerId, boolean>;

const hud = createHud(
  hudRoot,
  (id, on) => {
    visible[id] = on;
    hud.setPressed(id, on);
    dirtyLinks = true;
    if (id === "orbit" && on) {
      if (dishOn && dishLock >= 0) requestTrail(dishLock, true);
      else if (selected >= 0) requestTrail(selected, true);
    }
    globe.setGalaxyLayer(visible.galaxy);
    globe.setCoastLayer(visible.coast);
    globe.setShellsLayer(visible.shells);
    globe.setEarthLayer(visible.earth);
  },
  onDishButton,
  restoreAllLayers,
  (id, value) => {
    globe.setLayerBright(id, value);
  },
  (id, hue) => {
    globe.setLayerHue(id, hue);
  },
  captureGlobe,
  () => globe.frameSgrA(),
  () => globe.clearSgrHold(),
  (id, value) => {
    globe.setLayerOpacity(id, value);
  },
  (t) => globe.setSgrScale(t),
  (on) => globe.setScintillate(on ? 1 : 0),
);

{
  const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)");
  globe.setReducedMotion(reduce?.matches ?? false);
  reduce?.addEventListener?.("change", () => globe.setReducedMotion(reduce.matches));
}

if (nativeHandler()) {
  /* In the app "/" would just reload the globe; the VibeAlive V mark goes to vibealive.us instead. */
  const home = hudRoot.querySelector<HTMLAnchorElement>("a.home-star");
  if (home) home.href = "https://vibealive.us/";
}

if (location.search.includes("mwprobe")) {
  const w = window as unknown as { __mwProbe: (ms: number) => unknown; __mwCam: () => number };
  w.__mwProbe = (ms: number) => globe.skyProbe(new Date(ms));
  (window as unknown as { __mwMesh: () => unknown }).__mwMesh = () => ({
    lines: globe.islLineCount(),
    hop: meshIdx.length / 2 - meshHop,
    workerMs: meshMs,
  });
  w.__mwCam = () => globe.camera.position.length();
}

/* ---- Zoom: native pinch/scroll bridge, Safari trackpad gestures, wheel. Touch pinch stays with OrbitControls. */
(window as unknown as { __meshweaveZoom: (f: number, x?: number, y?: number) => void }).__meshweaveZoom = (
  f: number,
  x?: number,
  y?: number,
) => {
  /* Over a panel (notes, sheets, the stack) scroll belongs to the panel, not the globe. */
  if (x != null && y != null && document.elementFromPoint(x, y) !== canvas) return;
  globe.zoomBy(f);
};
const touchIds = new Set<number>();
canvas.addEventListener("pointerdown", (e) => {
  if (e.pointerType === "touch") touchIds.add(e.pointerId);
});
for (const type of ["pointerup", "pointercancel"] as const) {
  window.addEventListener(type, (e) => touchIds.delete(e.pointerId));
}
if (nativeHandler()) {
  /* The app turns trackpad/mouse scroll and pinch into __meshweaveZoom; ignore any DOM wheel so it can't double up. */
  canvas.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      e.stopImmediatePropagation();
    },
    { capture: true, passive: false },
  );
} else {
  /* Safari on a Mac sends trackpad pinch as gesture events, not wheel. */
  let lastScale = 1;
  const gs = (e: Event) => {
    e.preventDefault();
    lastScale = (e as unknown as { scale: number }).scale || 1;
  };
  const gc = (e: Event) => {
    e.preventDefault();
    if (touchIds.size >= 2) return;
    const scale = (e as unknown as { scale: number }).scale || 1;
    globe.zoomBy(lastScale / scale);
    lastScale = scale;
  };
  canvas.addEventListener("gesturestart", gs as EventListener, { passive: false });
  canvas.addEventListener("gesturechange", gc as EventListener, { passive: false });
  canvas.addEventListener("gestureend", ((e: Event) => e.preventDefault()) as EventListener, { passive: false });
}

function nativeMessage(payload: Record<string, unknown>): void {
  nativeHandler()?.postMessage(payload);
}

function captureGlobe(): void {
  hud.setStatus("Rendering 8K…");
  void globe.captureJpeg().then(async (shot) => {
    const r = document.querySelector("#capture-toggle")?.getBoundingClientRect();
    const rect = r ? { x: r.left, y: r.top, w: r.width, h: r.height } : null;
    const ms = (o: Record<string, number>) => Object.entries(o).map(([k, v]) => `${k} ${Math.round(v)}`).join(", ");
    if (nativeHandler()) {
      /* Native shell: hand over the JPEG bytes as a POST to the app's own scheme (no base64); it
         writes the .jpg file and opens the share sheet at once. Older shells fall back to a data URL. */
      const t = performance.now();
      const q = new URLSearchParams({
        gx: shot.gx.toFixed(4), gy: shot.gy.toFixed(4), w: String(shot.w), h: String(shot.h),
        rx: String(rect?.x ?? -1), ry: String(rect?.y ?? -1), rw: String(rect?.w ?? 0), rh: String(rect?.h ?? 0),
      });
      let ok = false;
      try {
        const res = await fetch(`/__capture?${q}`, { method: "POST", body: shot.blob, headers: { "Content-Type": "image/jpeg" } });
        ok = res.status === 204;
      } catch {
        ok = false;
      }
      if (!ok) {
        const dataUrl = await new Promise<string>((res, rej) => {
          const fr = new FileReader();
          fr.onload = () => res(String(fr.result));
          fr.onerror = () => rej(fr.error);
          fr.readAsDataURL(shot.blob);
        });
        nativeMessage({ type: "capture", dataUrl, rect, gx: shot.gx, gy: shot.gy });
      }
      console.log(`capture ${shot.w}x${shot.h} ${(shot.blob.size / 1e6).toFixed(1)} MB: ${ms(shot.ms)}, hand-off ${Math.round(performance.now() - t)} (${ok ? "file" : "data URL fallback"})`);
      hud.setStatus("");
      return;
    }
    console.log(`capture ${shot.w}x${shot.h} ${(shot.blob.size / 1e6).toFixed(1)} MB: ${ms(shot.ms)}`);
    const url = URL.createObjectURL(shot.blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `meshweave-${Date.now()}.jpg`;
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 10000);
    hud.setStatus("");
  }).catch(() => {
    hud.setStatus("Could not render 8K capture");
  });
}

function onPhotosResult(ev: Event): void {
  const detail = (ev as CustomEvent<string>).detail;
  if (detail === "saved") hud.setStatus("Saved to Photos");
  else if (detail === "shared") hud.setStatus("Shared");
  else if (detail === "cancelled") hud.setStatus("");
  else hud.setStatus("Could not share the capture");
}
window.addEventListener("meshweave-photos", onPhotosResult as EventListener);
window.addEventListener("globalweave-photos", onPhotosResult as EventListener);

function restoreAllLayers(): void {
  for (const id of LAYER_ORDER) {
    visible[id] = true;
    hud.setPressed(id, true);
  }
  globe.setGalaxyLayer(true);
  globe.setCoastLayer(true);
  globe.setShellsLayer(true);
  globe.setEarthLayer(true);
  dirtyLinks = true;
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
let lastRoute = 0;
let dishOn = false;
let dishGpsHidden = false;
let dishTimer: number | null = null;
let dishLock = -1;
let dishLocks: DishLockState = EMPTY_DISH_LOCKS;
let lastDishApply = 0;
let dishFramed = false;
let lastTrailLock = -1;
let lastTrailAt = 0;
let phoneGps: { lat: number; lon: number } | null = null;
let lastDish: DishSample | null = null;
let lastPickCard = 0;
let lastClockMs = 0;
let raf = 0;

const DISH_ID = 0;

const worker = new Worker(new URL("./worker.ts", import.meta.url), { type: "module" });

/* Laser-mesh topology is built in its own worker; the main thread only moves line ends. */
const meshWorker = new Worker(new URL("./mesh-worker.ts", import.meta.url), { type: "module" });
let meshGen = 0;
let meshSats: SatMeta[] | null = null;
let meshIdx: Int32Array<ArrayBufferLike> = new Int32Array(0);
let meshHop = 0;
let meshBusySince = 0;
let meshFresh = false;
let meshMs = 0;
let lastIslMove = 0;
const NO_ISL: IslLines = { xyz: new Float32Array(0), kind: new Uint8Array(0), cross: new Uint8Array(0), seed: new Float32Array(0) };

meshWorker.onmessage = (ev: MessageEvent) => {
  const d = ev.data as { gen: number; idx: Int32Array; hop: number; ms: number };
  meshBusySince = 0;
  if (d.gen !== meshGen) return;
  meshIdx = d.idx;
  meshHop = d.hop;
  meshMs = d.ms;
  meshFresh = true;
};

function requestMesh(xyz: Float32Array, now: number): void {
  if (meshSats !== sats) {
    meshGen++;
    meshSats = sats;
    meshIdx = new Int32Array(0);
    meshBusySince = 0;
    meshWorker.postMessage({
      type: "sats",
      gen: meshGen,
      kinds: sats.map((s) => s.kind),
      cls: new Uint8Array(sats.map((s) => CLASS_CODE[inferClass(s)])),
    });
  }
  if (meshBusySince && now - meshBusySince < 5000) return;
  meshBusySince = now;
  meshWorker.postMessage({ type: "build", gen: meshGen, ecef: xyz.slice(), on: skyOn(), now });
}

function currentIsl(xyz: Float32Array): IslLines {
  if (!meshOn() || meshSats !== sats || !meshIdx.length) return NO_ISL;
  return islFromPairs(xyz, sats, meshIdx, meshHop, skyOn());
}

function newestEpoch(list: SatMeta[]): number {
  let best = Number.NaN;
  for (const s of list) if (!(s.epochMs <= best)) best = s.epochMs;
  return best;
}

/** The laser mesh shows whenever one of its shells is on (links only join polar, 53°, 43° and VLEO birds). */
/** Lit links touching each mesh shell, for the shell tiles' tooltips (codes as in links.ts KIND_CODE). */
function pushMeshLinks(kind: Uint8Array): void {
  const c = linksPerKind(kind, 6);
  hud.setMeshLinks({ leo53: c[0], leo43: c[1], polar: c[2], vleo: c[5] });
}

function meshOn(): boolean {
  return visible.polar || visible.leo53 || visible.leo43 || visible.vleo;
}

function skyOn(): Record<SkyKind, boolean> {
  return {
    leo53: visible.leo53,
    leo43: visible.leo43,
    vleo: visible.vleo,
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
  const relink = now - lastLink > 2500 || dirtyLinks;
  if (relink) {
    globe.setGateways(gateways, visible);
    globe.setOrbitLayer(visible.orbit);
    globe.setGalaxyLayer(visible.galaxy);
    globe.setCoastLayer(visible.coast);
    globe.setShellsLayer(visible.shells);
    globe.setEarthLayer(visible.earth);
    if (meshOn()) requestMesh(xyz, now);
    const isl = currentIsl(xyz);
    meshFresh = false;
    lastIslMove = now;
    const feeder = visible.feeder
      ? buildFeeders(xyz, sats, gateways, skyOn(), visible.gateway)
      : new Float32Array(0);
    globe.setLines(isl.xyz, feeder, meshOn(), visible.feeder, isl.kind, isl.cross, isl.seed);
    pushMeshLinks(isl.kind);
    hud.setCounts({
      leo53: sats.filter((s) => s.kind === "leo53").length,
      leo43: sats.filter((s) => s.kind === "leo43").length,
      vleo: sats.filter((s) => s.kind === "vleo").length,
      newest: sats.filter((s) => s.newest).length,
      dtc: sats.filter((s) => s.dtc).length,
      polar: sats.filter((s) => s.kind === "polar").length,
      raising: sats.filter((s) => s.kind === "raising").length,
      deorbit: sats.filter((s) => s.kind === "deorbit").length,
      gateway: gateways.filter((g) => g.status === "operational").length,
      planned: gateways.filter((g) => g.status !== "operational").length,
      feeder: feeder.length / 6,
      orbit: visible.orbit && (selected >= 0 || (dishOn && dishLock >= 0)) ? 1 : 0,
      earth: visible.earth ? 1 : 0,
      coast: visible.coast ? 1 : 0,
      shells: visible.shells ? FCC_SHELLS.length : 0,
      galaxy: visible.galaxy ? 1 : 0,
    });
    lastLink = now;
    dirtyLinks = false;
  } else if (meshOn() && meshFresh) {
    const isl = currentIsl(xyz);
    globe.setIsl(isl.xyz, true, isl.kind, isl.cross, isl.seed);
    pushMeshLinks(isl.kind);
    meshFresh = false;
    lastIslMove = now;
  } else if (meshOn() && now - lastIslMove > 100) {
    /* Keep line ends on the birds between topology updates (no 2.5 s snap). */
    if (!globe.moveIsl((pos) => moveIslEnds(xyz, sats, meshIdx, skyOn(), pos))) meshFresh = true;
    lastIslMove = now;
  }
  if (dishOn) {
    if (now - lastDishApply > 200) {
      applyDishLook(xyz);
      lastDishApply = now;
    } else {
      globe.updateDishLocks(holoLocks(xyz, now));
    }
  } else if (users.length && (now - lastRoute > 1000 || relink)) {
    refreshUserRoutes(xyz, now);
    lastRoute = now;
  }
  if (!dishOn && selected >= 0 && now - lastPickCard > 500) {
    showPick(selected, false);
    lastPickCard = now;
  }
}

function refreshUserRoutes(xyz: Float32Array, now: number): void {
  globe.setUsers([]);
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
  if (dishOn) return;
  const hops = focus.hops.map((h) => h.name).join(" → ");
  const lasers = Math.max(0, focus.hops.filter((h) => h.kind === "sat").length - 1);
  hud.setInspect(
    `<b>Modeled user path</b><br>${hops}<br>${lasers} laser hop${lasers === 1 ? "" : "s"}. Not live Starlink traffic.`,
  );
}

function onDishButton(): void {
  if (dishOn && !dishGpsHidden) {
    dishGpsHidden = true;
    hud.setDishMode("obscure");
    const xyz = lerpEcef(Date.now());
    if (ecef.length) applyDishLook(xyz);
    else hud.setStatus("GPS hidden");
    return;
  }
  if (dishOn) {
    stopDish();
    return;
  }
  dishOn = true;
  dishGpsHidden = false;
  dishLock = -1;
  dishLocks = EMPTY_DISH_LOCKS;
  lastDishApply = 0;
  dishFramed = false;
  lastTrailLock = -1;
  lastTrailAt = 0;
  selected = -1;
  globe.setTrail(null);
  globe.setTracking(true);
  globe.setUserPath(new Float32Array(0));
  hud.setDishMode("on");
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
  dishGpsHidden = false;
  hud.setDishMode("off");
  if (dishTimer != null) {
    clearInterval(dishTimer);
    dishTimer = null;
  }
  lastDish = null;
  dishLock = -1;
  dishLocks = EMPTY_DISH_LOCKS;
  lastDishApply = 0;
  dishFramed = false;
  lastTrailLock = -1;
  lastTrailAt = 0;
  users = users.filter((u) => !u.dish);
  selected = -1;
  globe.setTrail(null);
  globe.setTracking(false);
  globe.setDishLook(null);
  globe.setUsers(users);
  dirtyLinks = true;
  globe.setUserPath(new Float32Array(0));
  hud.setInspect(null);
  hud.setStatus(
    sats.length ? `${sats.length.toLocaleString()} spacecraft` : "Dish tracking off",
  );
}

/** Lat and lon from one source: dish GPS when it has both, else phone GPS. Never mix them. */
function fixLatLon(): { lat?: number; lon?: number } {
  if (lastDish?.lat != null && lastDish?.lon != null) return { lat: lastDish.lat, lon: lastDish.lon };
  if (phoneGps?.lat != null && phoneGps?.lon != null) return { lat: phoneGps.lat, lon: phoneGps.lon };
  return {};
}

async function tickDish(): Promise<void> {
  if (!dishOn) return;
  const sample = await pollDish();
  lastDish = sample;
  const xyz = lerpEcef(Date.now());
  if (!applyDishLook(xyz)) return;
  const { lat, lon } = fixLatLon();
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
  const { lat, lon } = fixLatLon();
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
  const ranked = xyz.length ? rankLookSats(origin, dir, xyz, sats, kind, 2) : [];
  const now = Date.now();
  dishLocks = fillDishLocks(
    dishLocks,
    ranked.map((r) => r.index),
    now,
  );
  dishLock = dishLocks.active;
  const locks = holoLocks(xyz, now);
  const lockPos = locks.find((l) => l.role === "active")?.pos ?? null;
  globe.setDishLook({
    lat,
    lon,
    altKm: (lastDish?.altKm ?? 0) + 0.012,
    az,
    el,
    dir,
    lock: lockPos,
    locks,
    frame: !dishFramed,
  });
  dishFramed = true;
  const activeMatch = ranked.find((r) => r.index === dishLock);
  showLockedBird(dishLock, xyz, activeMatch?.angleDeg);

  const src = lastDish?.reachable
    ? lastDish.lat != null && lastDish.lon != null
      ? "dish GPS"
      : "phone GPS + dish look"
    : "phone GPS";
  const lookSrc = modeledLook ? "modeled look (no boresight)" : "dish boresight";
  const lockTxt = lockStatusText(activeMatch?.angleDeg);
  const place = dishGpsHidden ? "GPS hidden" : `${lat.toFixed(3)}°, ${lon.toFixed(3)}°`;
  hud.setStatus(
    `${place} · ${az.toFixed(1)}° az ${el.toFixed(1)}° el · ${lockTxt} · ${src}, ${lookSrc}`,
  );
  return true;
}

function holoLocks(xyz: Float32Array, now: number): HoloLock[] {
  const out: HoloLock[] = [];
  for (const slot of dishLockSlots(dishLocks, now)) {
    if (xyz.length < slot.index * 3 + 3) continue;
    const pos = ecefKmToScene(xyz[slot.index * 3], xyz[slot.index * 3 + 1], xyz[slot.index * 3 + 2]);
    if (pos[0] === 0 && pos[1] === 0 && pos[2] === 0) continue;
    out.push({ pos, role: slot.role, strength: slot.strength });
  }
  return out;
}

function lockStatusText(angleDeg?: number): string {
  if (dishLock < 0 || !sats[dishLock]) return "no TLE lock";
  const bits = [`${sats[dishLock].name}`];
  if (angleDeg != null && Number.isFinite(angleDeg)) bits.push(`${angleDeg.toFixed(1)}° off axis`);
  if (dishLocks.previous >= 0 && sats[dishLocks.previous]) bits.push(`prev ${sats[dishLocks.previous].name}`);
  const fading = dishLockSlots(dishLocks, Date.now()).some((s) => s.role === "fading");
  if (fading) bits.push("handover");
  return bits.join(" · ");
}

function satCard(i: number, xyz: Float32Array | null, extra = ""): string {
  const sat = sats[i];
  const [x, y, z] =
    xyz && xyz.length >= i * 3 + 3
      ? ecefKmToScene(xyz[i * 3], xyz[i * 3 + 1], xyz[i * 3 + 2])
      : globe.satScenePos(i);
  const r = Math.hypot(x, y, z);
  /* (0,0,0) means SGP4 had no position; don't show it as "0 km alt". */
  const altTxt = r > 1e-6 ? `${Math.max(0, sceneLengthToKm(r) - 6378.137).toFixed(0)} km alt` : "alt —";
  const tags: string[] = [];
  if (sat.dtc) tags.push(`<span class="tag tag-dtc">Direct to Cell</span>`);
  if (sat.newest) tags.push(`<span class="tag tag-new">New · ${sat.launchDate ? `launched ${sat.launchDate}` : "just launched"}</span>`);
  else if (sat.launchDate) tags.push(`<span class="tag">Launched ${sat.launchDate}</span>`);
  const tagRow = tags.length ? `<br>${tags.join(" ")}` : "";
  const capRow = `<br><span class="cap-line">${capacityLine(sat)}</span>`;
  const layer = sat.newest ? "newest" : sat.dtc ? "dtc" : sat.kind;
  return `<div class="inspect-card" data-layer="${layer}"><b>${sat.name}</b><br>NORAD ${sat.norad} · ${sat.objectId}<br>${sat.inc.toFixed(2)}° inc · ${altTxt} · ${sat.kind}${tagRow}${capRow}${extra}</div>`;
}

function requestTrail(i: number, force = false): void {
  if (!visible.orbit) {
    globe.setTrail(null);
    return;
  }
  const now = Date.now();
  if (!force && i === lastTrailLock && now - lastTrailAt < 18000) return;
  lastTrailLock = i;
  lastTrailAt = now;
  worker.postMessage({ type: "trail", index: i, t: now, minutes: 96, samples: 128 });
}

function showLockedBird(i: number, xyz: Float32Array, angleDeg?: number): void {
  const listed = dishLockSlots(dishLocks, Date.now()).filter((s) => s.role !== "fading" && sats[s.index]);
  if (!listed.length || i < 0 || !sats[i]) {
    if (dishOn) hud.setInspect(`<div class="inspect-card"><b>This dish</b><br>Waiting for a bird in the look beam.</div>`);
    if (lastTrailLock !== -1) {
      globe.setTrail(null);
      lastTrailLock = -1;
    }
    return;
  }
  selected = i;
  const cards = listed.map((s) => {
    const extraBits: string[] = [s.role];
    if (s.role === "active" && angleDeg != null && Number.isFinite(angleDeg)) {
      extraBits.push(`${angleDeg.toFixed(1)}° off boresight`);
    }
    return satCard(s.index, xyz, `<br>${extraBits.join(" · ")}`);
  });
  hud.setInspect(cards.join(""));
  requestTrail(i);
}

function showPick(i: number, request = true): void {
  selected = i;
  if (i < 0) {
    if (!dishOn) {
      hud.setInspect(null);
      globe.setTrail(null);
      lastTrailLock = -1;
    }
    return;
  }
  hud.setInspect(satCard(i, null));
  if (request) requestTrail(i, true);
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
  if (msg.type === "trail" && (msg.index === selected || (dishOn && msg.index === dishLock))) {
    globe.setTrail(visible.orbit ? msg.xyz : null);
  }
};

const press = { x: 0, y: 0 };
canvas.addEventListener("pointerdown", (e) => {
  press.x = e.clientX;
  press.y = e.clientY;
});
canvas.addEventListener("pointerup", (e) => {
  if (Math.hypot(e.clientX - press.x, e.clientY - press.y) > 8) return;
  if (dishOn) return;
  const i = globe.pick(e.clientX, e.clientY, sats, visible);
  if (i >= 0) showPick(i);
});

hudRoot.querySelector("#inspect")?.addEventListener("click", (ev) => {
  if (dishOn) return;
  const t = ev.target as HTMLElement | null;
  if (!t?.closest(".inspect-card")) return;
  ev.preventDefault();
  showPick(-1);
});

function startWorker(catalog: Catalog): void {
  sats = catalog.sats;
  hud.setSource(catalog.source, sats.length, newestEpoch(sats));
  hud.setStatus("");
  hud.setLoading("Initializing SGP4");
  worker.postMessage({ type: "init", omm: catalog.omm });
}

async function boot(): Promise<void> {
  hud.setLoading("Loading catalog");
  try {
    const [catalog, gw] = await Promise.all([loadCachedCatalog(), loadGateways()]);
    gateways = gw;
    startWorker(catalog);
    /* SpaceX-fitted SupGP is the primary feed: swap it in shortly after first paint, then
       refresh every two hours (SpaceX republishes about every eight; the app keeps a 2 h cache). */
    const pullLive = () =>
      void loadLiveCatalog()
        .then((live) => {
          if (live.omm.length < sats.length * 0.9) return;
          sats = live.sats;
          hud.setSource(live.source, live.sats.length, newestEpoch(live.sats));
          hud.setStatus("");
          worker.postMessage({ type: "init", omm: live.omm });
        })
        .catch(() => undefined);
    window.setTimeout(pullLive, 3000);
    window.setInterval(pullLive, 2 * 3600 * 1000);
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

function frame(): void {
  if (document.hidden) {
    raf = 0;
    return;
  }
  raf = requestAnimationFrame(frame);
  try {
    const now = Date.now();
    globe.setSun(new Date(now));
    if (now - lastClockMs >= 250) {
      hud.setClock(new Date(now));
      lastClockMs = now;
    }
    if (ready) applyNow();
  } catch (err) {
    console.error(err);
    hud.setStatus(err instanceof Error ? err.message : "update failed");
  }
  globe.render();
}

document.addEventListener("visibilitychange", () => {
  if (!document.hidden && !raf) raf = requestAnimationFrame(frame);
});

raf = requestAnimationFrame(frame);
void boot();
const hudChrome = hudRoot.querySelector<HTMLElement>(".chrome")!;
void fillFccSection(hudChrome);
/* Mo's private builds only: compiled out of the public web and Release iOS bundles (vite.config.ts). */
if (__PRIVATE_INTAKE__) void import("./umbrella-ui").then((m) => m.fillUmbrellaIntake(hudChrome));
/* Duo closed front screen: globe only, no controls (chrome removed there, restored when opened). */
if (nativeHandler()) watchDuoFrontScreen(hudRoot, hudChrome);

setInterval(() => {
  if (sats.length) worker.postMessage({ type: "tick", t: Date.now() });
}, 1000);
