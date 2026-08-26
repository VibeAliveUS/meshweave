/** Minimal protobuf + gRPC-web framing for the local Starlink dish API. */

export function encodeVarint(n: number): number[] {
  const out: number[] = [];
  let v = n >>> 0;
  while (v > 0x7f) {
    out.push((v & 0x7f) | 0x80);
    v >>>= 7;
  }
  out.push(v);
  return out;
}

export function grpcWebFrame(proto: Uint8Array): Uint8Array {
  const frame = new Uint8Array(5 + proto.length);
  frame[0] = 0;
  const len = proto.length;
  frame[1] = (len >>> 24) & 0xff;
  frame[2] = (len >>> 16) & 0xff;
  frame[3] = (len >>> 8) & 0xff;
  frame[4] = len & 0xff;
  frame.set(proto, 5);
  return frame;
}

/** Empty oneof request: `Request { <field>: {} }`. */
export function encodeEmptyRequest(field: number): Uint8Array {
  const tag = encodeVarint((field << 3) | 2);
  const proto = new Uint8Array(tag.length + 1);
  proto.set(tag, 0);
  proto[tag.length] = 0;
  return grpcWebFrame(proto);
}

export function unwrapGrpc(buf: Uint8Array): Uint8Array {
  if (buf.length < 5) return buf;
  const flags = buf[0];
  const len = ((buf[1] << 24) | (buf[2] << 16) | (buf[3] << 8) | buf[4]) >>> 0;
  if (len === 0 && buf.length > 5) {
    /* keep looking — some stacks send a 0-length message then data */
  }
  if ((flags & 0x7f) === 0 && len > 0 && 5 + len <= buf.length) {
    return buf.subarray(5, 5 + len);
  }
  return buf;
}

type WireVal =
  | { k: "varint"; n: number }
  | { k: "bytes"; b: Uint8Array }
  | { k: "f32"; n: number }
  | { k: "f64"; n: number };

type Msg = Map<number, WireVal[]>;

function readVarint(buf: Uint8Array, i: number): [number, number] {
  let n = 0;
  let shift = 0;
  while (i < buf.length) {
    const b = buf[i++];
    n += (b & 0x7f) * 2 ** shift;
    if ((b & 0x80) === 0) return [n, i];
    shift += 7;
    if (shift > 56) break;
  }
  return [n, i];
}

function decodeMsg(buf: Uint8Array, start = 0, end = buf.length): Msg {
  const map: Msg = new Map();
  const view = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
  let i = start;
  while (i < end) {
    const [tag, i2] = readVarint(buf, i);
    i = i2;
    const field = tag >>> 3;
    const wire = tag & 7;
    let val: WireVal | null = null;
    if (wire === 0) {
      const [n, i3] = readVarint(buf, i);
      i = i3;
      val = { k: "varint", n };
    } else if (wire === 1) {
      if (i + 8 > end) break;
      val = { k: "f64", n: view.getFloat64(i, true) };
      i += 8;
    } else if (wire === 2) {
      const [len, i3] = readVarint(buf, i);
      i = i3;
      if (i + len > end) break;
      val = { k: "bytes", b: buf.subarray(i, i + len) };
      i += len;
    } else if (wire === 5) {
      if (i + 4 > end) break;
      val = { k: "f32", n: view.getFloat32(i, true) };
      i += 4;
    } else {
      break;
    }
    if (!val) continue;
    const list = map.get(field);
    if (list) list.push(val);
    else map.set(field, [val]);
  }
  return map;
}

function first(msg: Msg, field: number): WireVal | undefined {
  return msg.get(field)?.[0];
}

function asMsg(v: WireVal | undefined): Msg | null {
  return v && v.k === "bytes" ? decodeMsg(v.b) : null;
}

function asF32(v: WireVal | undefined): number | undefined {
  if (!v) return undefined;
  if (v.k === "f32" && Number.isFinite(v.n)) return v.n;
  if (v.k === "f64" && Number.isFinite(v.n)) return v.n;
  return undefined;
}

function asF64(v: WireVal | undefined): number | undefined {
  if (!v) return undefined;
  if (v.k === "f64" && Number.isFinite(v.n)) return v.n;
  if (v.k === "f32" && Number.isFinite(v.n)) return v.n;
  return undefined;
}

function asVar(v: WireVal | undefined): number | undefined {
  return v && v.k === "varint" ? v.n : undefined;
}

function asStr(v: WireVal | undefined): string | undefined {
  if (!v || v.k !== "bytes") return undefined;
  try {
    return new TextDecoder().decode(v.b);
  } catch {
    return undefined;
  }
}

function plausibleDeg(n: number | undefined, min: number, max: number): number | undefined {
  if (n == null || !Number.isFinite(n)) return undefined;
  if (n < min || n > max) return undefined;
  return n;
}

export type DishFix = {
  lat?: number;
  lon?: number;
  altKm?: number;
  az?: number;
  el?: number;
  gpsValid?: boolean;
  gpsSats?: number;
  hardware?: string;
  software?: string;
  locationEnabled?: boolean;
};

function takeAzEl(az?: number, el?: number, into: DishFix = {}): void {
  const a = plausibleDeg(az, -360, 360);
  const e = plausibleDeg(el, -5, 95);
  if (a != null) into.az = ((a % 360) + 360) % 360;
  if (e != null) into.el = e;
}

function takeLatLon(lat?: number, lon?: number, altM?: number, into: DishFix = {}): void {
  const φ = plausibleDeg(lat, -90, 90);
  const λ = plausibleDeg(lon, -180, 180);
  if (φ != null) into.lat = φ;
  if (λ != null) into.lon = λ;
  if (altM != null && Number.isFinite(altM) && Math.abs(altM) < 20000) {
    into.altKm = altM / 1000;
  }
}

function mergeStatus(msg: Msg, into: DishFix): void {
  takeAzEl(asF32(first(msg, 1011)), asF32(first(msg, 1012)), into);
  const align = asMsg(first(msg, 1027));
  if (align) {
    takeAzEl(asF32(first(align, 4)), asF32(first(align, 5)), into);
    if (into.az == null || into.el == null) {
      takeAzEl(asF32(first(align, 8)), asF32(first(align, 9)), into);
    }
  }
  const gps = asMsg(first(msg, 1015));
  if (gps) {
    const valid = asVar(first(gps, 1));
    if (valid != null) into.gpsValid = valid !== 0;
    const sats = asVar(first(gps, 2));
    if (sats != null) into.gpsSats = sats;
  }
  const info = asMsg(first(msg, 1));
  if (info) {
    into.hardware = asStr(first(info, 2)) ?? into.hardware;
    into.software = asStr(first(info, 3)) ?? into.software;
  }
}

function mergeLocation(msg: Msg, into: DishFix): void {
  const lla = asMsg(first(msg, 1));
  if (!lla) return;
  takeLatLon(asF64(first(lla, 1)), asF64(first(lla, 2)), asF64(first(lla, 3)), into);
}

function mergeDiagnostics(msg: Msg, into: DishFix): void {
  into.hardware = asStr(first(msg, 2)) ?? into.hardware;
  into.software = asStr(first(msg, 3)) ?? into.software;
  const loc = asMsg(first(msg, 8));
  if (loc) {
    const en = asVar(first(loc, 1));
    if (en != null) into.locationEnabled = en !== 0;
    if (en !== 0) {
      takeLatLon(asF64(first(loc, 2)), asF64(first(loc, 3)), asF64(first(loc, 4)), into);
    }
  }
  const align = asMsg(first(msg, 9));
  if (align) takeAzEl(asF32(first(align, 1)), asF32(first(align, 2)), into);
}

export function decodeDishResponse(raw: Uint8Array): DishFix {
  const proto = unwrapGrpc(raw);
  const root = decodeMsg(proto);
  const into: DishFix = {};
  const status = asMsg(first(root, 2004));
  if (status) mergeStatus(status, into);
  const loc = asMsg(first(root, 1017));
  if (loc) mergeLocation(loc, into);
  const diag = asMsg(first(root, 6001));
  if (diag) mergeDiagnostics(diag, into);
  return into;
}

export function mergeFixes(parts: DishFix[]): DishFix {
  const out: DishFix = {};
  for (const p of parts) {
    if (p.lat != null) out.lat = p.lat;
    if (p.lon != null) out.lon = p.lon;
    if (p.altKm != null) out.altKm = p.altKm;
    if (p.az != null) out.az = p.az;
    if (p.el != null) out.el = p.el;
    if (p.gpsValid != null) out.gpsValid = p.gpsValid;
    if (p.gpsSats != null) out.gpsSats = p.gpsSats;
    if (p.hardware) out.hardware = p.hardware;
    if (p.software) out.software = p.software;
    if (p.locationEnabled != null) out.locationEnabled = p.locationEnabled;
  }
  return out;
}

export const DISH_RPC = {
  getStatus: 1004,
  getLocation: 1017,
  getDiagnostics: 6000,
} as const;
