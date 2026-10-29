import * as THREE from "three";
import { meshAlpha, pathOpacity } from "./mesh-look";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import type { DishLockRole } from "./dish-locks";
import { BH_DIST, EARTH_R_KM, ecefKmToScene, gmstRad, holoConeScale, holoRingRadius, HOLO_CONE_BASE, HOLO_CONE_TOP, latLonToScene, LENS_B_SH, lensDiscScale, nadirOrbitCamera } from "./math";
import { applyLook, defaultHueFromHex, defaultHueFromRgb, hexToRgb } from "./color";
import { FCC_SHELLS } from "./capacity";
import { publicUrl } from "./public-url";
import { LAYER_ORDER, LAYER_SWATCH, SKY_COLOR, type Gateway, type LayerId, type SatMeta, type SkyKind } from "./types";

export type HoloLock = {
  pos: [number, number, number];
  role: DishLockRole;
  strength: number;
};

type HoloBeam = {
  cone: THREE.Mesh;
  coneMat: THREE.ShaderMaterial;
  rings: THREE.Mesh[];
  mark: THREE.Mesh;
  markWire: THREE.Mesh;
};

const SKY_SIZE: Record<SkyKind, number> = {
  leo53: 6.8,
  leo43: 6.8,
  vleo: 7.0,
  polar: 7.2,
  raising: 5.8,
  deorbit: 5.4,
};

const GW_LIVE_SIZE = SKY_SIZE.leo53 * 3;
const GW_PLAN_SIZE = GW_LIVE_SIZE * 0.75;
const GW_LIVE_RGB: [number, number, number] = [0.243, 0.878, 0.478];
const GW_PLAN_RGB: [number, number, number] = [0.118, 0.91, 0.839];
const GW_AMBER_RGB: [number, number, number] = [0.9, 0.66, 0.16];
const GW_TEAL_RGB: [number, number, number] = [0.12, 0.82, 0.74];

function classifyGateway(status: string): 1 | 2 | 3 {
  const s = status.toLowerCase();
  if (/(down|offline|outage|inactive|fault|failed|out-of-service|reported)/.test(s)) return 3;
  if (s === "operational" || s === "online" || s === "active") return 1;
  if (s === "planned" || s === "filed" || s === "proposed") return 2;
  return 3;
}

const LINE_VERT = /* glsl */ `
  attribute vec3 aColor;
  varying float vAlpha;
  varying vec3 vCol;
  uniform vec3 uCam;
  uniform float uOpacity;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vec3 n = normalize(world.xyz);
    vec3 toCam = normalize(uCam - world.xyz);
    vAlpha = smoothstep(0.08, 0.5, dot(n, toCam)) * uOpacity;
    vCol = aColor;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const LINE_FRAG = /* glsl */ `
  varying float vAlpha;
  varying vec3 vCol;
  uniform vec3 uColor;
  void main() {
    if (vAlpha < 0.01) discard;
    gl_FragColor = vec4(vCol * uColor, vAlpha);
  }
`;

/**
 * Laser mesh: per-vertex shell colour, limb fade, light pulses that run along each link,
 * glints at both ends, and dimmer cross-plane links (aCross = 1).
 */
const MESH_VERT = /* glsl */ `
  attribute vec3 aColor;
  attribute float aT;
  attribute float aSeed;
  attribute float aCross;
  attribute vec3 aOther;
  attribute float aAlpha;
  varying float vAlpha;
  varying vec3 vCol;
  varying float vT;
  varying float vSeed;
  varying float vCross;
  uniform vec3 uCam;
  uniform float uOpacity;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vec3 n = normalize(world.xyz);
    vec3 toCam = normalize(uCam - world.xyz);
    float facing = dot(n, toCam);
    vec3 other = (modelMatrix * vec4(aOther, 1.0)).xyz;
    float otherFacing = dot(normalize(other), normalize(uCam - other));
    vAlpha = smoothstep(0.04, 0.45, facing) * uOpacity * aAlpha;
    vCol = aColor;
    vT = aT;
    vSeed = aSeed;
    vCross = aCross;
    /* Both ends past the limb: park both vertices outside the clip volume so the whole segment is
       dropped before rasterising, instead of shading it and discarding every fragment. */
    if (facing < 0.04 && otherFacing < 0.04) gl_Position = vec4(0.0, 0.0, 2.0, 1.0);
    else gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const MESH_FRAG = /* glsl */ `
  varying float vAlpha;
  varying vec3 vCol;
  varying float vT;
  varying float vSeed;
  varying float vCross;
  uniform vec3 uColor;
  uniform float uTime;
  uniform float uFlow;
  uniform float uScint;
  void main() {
    if (vAlpha < 0.004) discard;
    float dir = vSeed > 0.5 ? 1.0 : -1.0;
    float head = fract(vSeed * 7.31 + uTime * 0.32 * dir);
    float d = abs(vT - head);
    d = min(d, 1.0 - d);
    float pulse = exp(-pow(d * 11.0, 2.0)) * uFlow;
    float ends = (exp(-vT * 26.0) + exp(-(1.0 - vT) * 26.0)) * 0.4;
    float base = mix(1.0, 0.3, vCross);
    float flick = 1.0;
    if (uScint > 0.001) flick = 1.0 + uScint * (pow(0.5 + 0.5 * sin(uTime * 9.0 + vSeed * 60.0), 12.0) * 1.4 - 0.15);
    float a = vAlpha * (base + ends + pulse * 2.6) * flick;
    vec3 c = mix(vCol * uColor, vec3(1.0, 0.97, 0.9), clamp(pulse * 0.55, 0.0, 0.7));
    gl_FragColor = vec4(c, min(1.0, a));
  }
`;

const SAT_VERT = /* glsl */ `
  attribute float aSize;
  attribute vec3 aColor;
  varying vec3 vColor;
  uniform float uScale;
  uniform float uScint;
  uniform float uTime;
  void main() {
    vColor = aColor;
    if (uScint > 0.001) {
      float h = fract(sin(dot(position.xyz, vec3(127.1, 311.7, 74.7)) * 1000.0) * 43758.5453);
      float tw = pow(0.5 + 0.5 * sin(uTime * (2.2 + 6.0 * h) + h * 40.0), 7.0);
      vColor *= 1.0 + uScint * (tw * 1.7 - 0.22);
    }
    if (aSize < 0.2) {
      gl_PointSize = 0.0;
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      return;
    }
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = min(36.0, aSize * uScale / max(0.5, -mv.z));
    gl_Position = projectionMatrix * mv;
  }
`;

const SAT_FRAG = /* glsl */ `
  varying vec3 vColor;
  void main() {
    vec2 p = gl_PointCoord * 2.0 - 1.0;
    float d = dot(p, p);
    if (d > 1.0) discard;
    float core = exp(-d * 4.0);
    float halo = exp(-d * 1.6) * 0.45;
    float gain = max(vColor.r, max(vColor.g, vColor.b));
    if (gain < 0.012) discard;
    gl_FragColor = vec4(vColor, (core + halo) * min(gain, 1.0));
  }
`;


/** Newest launches strobe (kind 1: white double-flash with spikes); Direct to Cell ripple (kind 2). */
const STROBE_VERT = /* glsl */ `
  attribute float aKind;
  attribute float aPhase;
  uniform float uScale;
  uniform float uTime;
  uniform vec3 uNew;
  uniform vec3 uDtc;
  varying float vKind;
  varying float vFlash;
  varying float vRing;
  varying vec3 vCol;
  void main() {
    vKind = aKind;
    vec3 col = aKind < 1.5 ? uNew : uDtc;
    float gain = max(col.r, max(col.g, col.b));
    if (aKind < 0.5 || gain < 0.012) {
      gl_PointSize = 0.0;
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      return;
    }
    vCol = col;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    float base = uScale / max(0.5, -mv.z);
    if (aKind < 1.5) {
      float f = fract(uTime / 1.35 + aPhase);
      vFlash = 0.28 + exp(-f * 38.0) + 0.75 * exp(-abs(f - 0.13) * 42.0);
      vRing = 0.0;
      gl_PointSize = min(72.0, base * (9.0 + 15.0 * vFlash));
    } else {
      float f = fract(uTime / 2.4 + aPhase);
      vRing = f;
      vFlash = 1.0 - f;
      gl_PointSize = min(56.0, base * 19.0);
    }
    gl_Position = projectionMatrix * mv;
  }
`;

const STROBE_FRAG = /* glsl */ `
  varying float vKind;
  varying float vFlash;
  varying float vRing;
  varying vec3 vCol;
  void main() {
    vec2 p = gl_PointCoord * 2.0 - 1.0;
    float d = length(p);
    if (d > 1.0) discard;
    float a;
    if (vKind < 1.5) {
      float core = exp(-d * d * 22.0) * 1.4;
      float halo = exp(-d * 3.2) * 0.42;
      float spikes = (exp(-abs(p.x) * 34.0) + exp(-abs(p.y) * 34.0)) * (1.0 - d) * 0.9;
      a = (core + (halo + spikes) * vFlash);
      vec3 hot = mix(vCol, vec3(1.0), clamp(vFlash * 0.55, 0.0, 0.8));
      gl_FragColor = vec4(hot, min(1.0, a));
      return;
    }
    float ring = exp(-pow((d - vRing * 0.92) * 13.0, 2.0)) * vFlash;
    float ring2 = exp(-pow((d - fract(vRing + 0.5) * 0.92) * 13.0, 2.0)) * (1.0 - fract(vRing + 0.5)) * 0.6;
    float core = exp(-d * d * 40.0) * 0.9;
    a = ring + ring2 + core;
    gl_FragColor = vec4(vCol, min(1.0, a));
  }
`;

const LENS_B_PH2 = 0.61;
const LENS_B_PH = 0.70;

const LENS_VERT = /* glsl */ `
  varying vec3 vWorld;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec4 w = modelMatrix * vec4(position, 1.0);
    vWorld = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`;

const LENS_FRAG = /* glsl */ `
  uniform sampler2D uGaia;
  uniform vec3 uSgr;
  uniform mat3 uWorldToShell;
  uniform vec3 uTint;
  uniform float uGain;
  uniform float uTime;
  uniform float uBsh;
  uniform float uBph;
  uniform float uBph2;
  varying vec3 vWorld;
  varying vec2 vUv;

  vec2 skyUv(vec3 d) {
    d = normalize(d);
    float theta = acos(clamp(d.y, -1.0, 1.0));
    float phi = atan(d.z, -d.x);
    float u = fract(phi / 6.28318530718);
    float v = 1.0 - theta / 3.14159265359;
    return vec2(u, v);
  }

  vec3 sampleGaia(vec3 d) {
    return texture2D(uGaia, skyUv(d)).rgb * vec3(1.38, 1.34, 1.42);
  }

  vec3 rodrigues(vec3 v, vec3 axis, float a) {
    float c = cos(a);
    float s = sin(a);
    return v * c + cross(axis, v) * s + axis * dot(axis, v) * (1.0 - c);
  }

  void main() {
    vec2 q = vUv * 2.0 - 1.0;
    float rho = length(q);
    if (rho > 1.0) discard;

    vec3 rd = normalize(uWorldToShell * (vWorld - cameraPosition));
    vec3 sgr = normalize(uSgr);
    vec3 west = cross(vec3(0.0, 1.0, 0.0), sgr);
    if (dot(west, west) < 0.01) west = cross(vec3(1.0, 0.0, 0.0), sgr);
    west = normalize(west);
    vec3 north = normalize(cross(sgr, west));
    vec3 perp = rd - sgr * dot(rd, sgr);
    float perpL = length(perp);
    vec3 around = perpL > 1e-5 ? perp / perpL : west;
    float phi = atan(dot(around, north), dot(around, west));

    float B_SH = uBsh;
    float B_PH2 = uBph2;
    float B_PH = uBph;
    float gain = max(0.0, uGain);
    float edge = 1.0 - smoothstep(0.80, 0.997, rho);

    float swirl = 0.18 * sin(uTime * 0.15 + phi);
    vec3 aroundF = rodrigues(around, sgr, swirl);

    vec3 axis = cross(sgr, rd);
    float al = length(axis);
    float tRing = 1.0 - smoothstep(B_SH, 0.88, rho);
    float defl = tRing * (0.42 + 1.15 * exp(-pow((rho - 0.5 * (B_PH + B_PH2)) / 0.14, 2.0)));
    vec3 warped = rd;
    if (al > 1e-5) warped = rodrigues(rd, axis / al, defl);

    float polar = mix(0.42, 0.10, smoothstep(B_SH, B_PH, rho));
    vec3 wrapDir = normalize(sgr * cos(polar) + aroundF * sin(polar));
    vec3 wrapInv = normalize(-sgr * cos(polar * 0.4) + aroundF * sin(polar + 3.14159265));

    float inLens = smoothstep(B_SH * 0.92, B_SH + 0.03, rho) * (1.0 - smoothstep(0.76, 0.95, rho));
    float inSplit = smoothstep(B_SH, B_PH2, rho) * (1.0 - smoothstep(B_PH, B_PH + 0.05, rho));

    vec3 sky = sampleGaia(mix(rd, warped, inLens));
    sky = mix(sky, sampleGaia(wrapDir), inLens * 0.82);
    sky = mix(sky, sampleGaia(wrapInv), inSplit * 0.62);
    sky *= 1.0 + inSplit * 0.55;

    float shadow = 1.0 - smoothstep(B_SH * 0.88, B_SH * 1.01, rho);
    vec3 col = mix(sky, vec3(0.0), shadow);

    /* Photon ring: white-hot core fading to the tint, a fainter secondary ring,
       Doppler-beamed on one side, with two slow hot spots riding the ring. */
    float ring = exp(-pow((rho - B_PH) / 0.010, 2.0));
    float ringSoft = exp(-pow((rho - B_PH) / 0.045, 2.0));
    float ring2 = exp(-pow((rho - B_PH2) / 0.008, 2.0));
    float beam = 0.5 + 0.5 * cos(phi - 0.7 + uTime * 0.05);
    float doppler = 0.35 + 0.65 * beam * beam;
    float spots = pow(0.5 + 0.5 * cos(phi * 2.0 - uTime * 0.6), 18.0);
    vec3 fire = mix(uTint, vec3(1.16, 1.06, 0.92), clamp(gain, 0.0, 1.0));
    vec3 hot = mix(fire, vec3(1.25, 1.2, 1.12), 0.55);
    col += hot * ring * (1.3 + 0.9 * spots) * doppler * gain;
    col += fire * ringSoft * 0.32 * doppler * gain;
    col += fire * ring2 * 0.9 * (0.6 + 0.4 * doppler) * gain;
    /* Inner glow hugging the shadow edge, and a thin outer corona. */
    col += fire * 0.12 * exp(-pow((rho - B_SH) / 0.035, 2.0)) * (1.0 - shadow) * gain;
    float corona = exp(-max(0.0, rho - B_PH) / 0.16) * smoothstep(B_PH, B_PH + 0.02, rho);
    col += fire * corona * 0.14 * (0.7 + 0.3 * doppler) * gain;

    float alpha = edge * mix(0.9, 1.0, max(shadow, max(inLens, ring)));
    alpha *= clamp(gain, 0.0, 1.0);
    if (alpha < 0.012) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;

/** Gold galactic equator on the Gaia shell — bulge only, not a 3D hoop. */
const EQUATOR_VERT = /* glsl */ `
  varying vec3 vDir;
  void main() {
    vDir = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const EQUATOR_FRAG = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  uniform float uTime;
  varying vec3 vDir;

  const float NGP_RA = 3.366033;
  const float NGP_DEC = 0.473477;
  const float L_NCP = 2.145567;
  const float DEG = 57.2957795;

  void main() {
    vec3 d = normalize(vDir);
    float dec = asin(clamp(d.y, -1.0, 1.0));
    float ra = atan(d.z, d.x);
    float cd = cos(dec);
    float sd = sin(dec);
    float dRa = ra - NGP_RA;
    float cA = cos(dRa);
    float sA = sin(dRa);
    float sinb = sd * sin(NGP_DEC) + cd * cos(NGP_DEC) * cA;
    float bDeg = asin(clamp(sinb, -1.0, 1.0)) * DEG;
    float lDeg = (L_NCP - atan(cd * sA, cos(NGP_DEC) * sd - sin(NGP_DEC) * cd * cA)) * DEG;
    lDeg = mod(lDeg + 180.0, 360.0) - 180.0;

    /* Brightest at Sgr A* (l = 0), tapering to nothing by |l| ~ 40°. */
    float al = abs(lDeg);
    float taper = exp(-pow(al / 22.0, 2.0));
    float width = mix(0.05, 0.16, taper);
    float core = exp(-pow(bDeg / width, 2.0)) * taper;
    float halo = exp(-pow(bDeg / 0.9, 2.0)) * 0.16 * taper;
    float haze = exp(-pow(bDeg / 2.6, 2.0)) * 0.05 * taper;
    /* Faint pulses running outward from the centre along the plane. */
    float wave = 0.5 + 0.5 * sin(al * 0.55 - uTime * 0.9);
    float shimmer = 0.78 + 0.22 * wave * wave;
    float a = (core * shimmer + halo + haze) * uOpacity;
    if (a < 0.008) discard;
    vec3 c = mix(uColor, vec3(1.0, 0.96, 0.88), core * 0.6);
    gl_FragColor = vec4(c, min(1.0, a));
  }
`;

function lineMaterial(color: THREE.Color, opacity: number): THREE.ShaderMaterial {
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uCam: { value: new THREE.Vector3() },
      uColor: { value: color },
      uOpacity: { value: opacity },
    },
    vertexShader: LINE_VERT,
    fragmentShader: LINE_FRAG,
    transparent: true,
    depthWrite: false,
    depthTest: true,
    blending: THREE.AdditiveBlending,
  });
  mat.defaultAttributeValues.aColor = [1, 1, 1];
  return mat;
}

function trailMaterial(color: THREE.Color, opacity: number): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: color },
      uOpacity: { value: opacity },
    },
    vertexShader: /* glsl */ `
      void main() {
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform float uOpacity;
      void main() {
        gl_FragColor = vec4(uColor, uOpacity);
      }
    `,
    transparent: true,
    depthWrite: false,
    depthTest: true,
    blending: THREE.AdditiveBlending,
  });
}


export type CaptureShot = { blob: Blob; w: number; h: number; gx: number; gy: number; ms: Record<string, number> };

/** Shells whose birds carry the laser mesh (links.ts MESH_SHELLS). */
const MESH_KINDS: SkyKind[] = ["polar", "leo53", "leo43", "vleo"];

export class Globe {
  readonly renderer: THREE.WebGLRenderer;
  readonly scene = new THREE.Scene();
  readonly camera: THREE.PerspectiveCamera;
  readonly controls: OrbitControls;

  private readonly earthMat: THREE.ShaderMaterial;
  private readonly earthMesh: THREE.Mesh;
  private readonly atmoMesh: THREE.Mesh;
  private earthOn = true;
  private readonly satGeo: THREE.BufferGeometry;
  private readonly satMat: THREE.ShaderMaterial;
  private readonly strobeGeo: THREE.BufferGeometry;
  private readonly strobeMat: THREE.ShaderMaterial;
  private strobeIdx = new Int32Array(0);
  private strobeKey = "";
  private readonly islGeo: THREE.BufferGeometry;
  private readonly feederGeo: THREE.BufferGeometry;
  private readonly trailGeo: THREE.BufferGeometry;
  private readonly trailLine: THREE.Line;
  private readonly gwGeo: THREE.BufferGeometry;
  private readonly gwPoints: THREE.Points;
  private gwN = 0;
  private readonly gwKind = new Uint8Array(400);
  private readonly gwPhase = new Float32Array(400);
  private readonly bright = Object.fromEntries(LAYER_ORDER.map((id) => [id, 1])) as Record<LayerId, number>;
  private readonly opacity = Object.fromEntries(LAYER_ORDER.map((id) => [id, 1])) as Record<LayerId, number>;
  private readonly hue = Object.fromEntries(
    LAYER_ORDER.map((id) => [id, defaultHueFromHex(LAYER_SWATCH[id])]),
  ) as Record<LayerId, number>;
  private islShown = false;
  private islKind: Uint8Array = new Uint8Array(0);
  private feederShown = false;
  private pathShown = false;
  private orbitOn = true;
  private trailHeld = false;
  private readonly islMat: THREE.ShaderMaterial;
  private readonly feederMat: THREE.ShaderMaterial;
  private readonly pathMat: THREE.ShaderMaterial;
  private readonly pathGeo: THREE.BufferGeometry;
  private readonly islSegs: THREE.LineSegments;
  private readonly feederSegs: THREE.LineSegments;
  private readonly pathSegs: THREE.LineSegments;
  private readonly userMesh: THREE.InstancedMesh;
  private readonly coastMat: THREE.ShaderMaterial;
  private readonly coastLine: THREE.LineSegments;
  private coastOn = true;
  private shellsOn = true;
  private readonly shellMat = lineMaterial(new THREE.Color(0x9fb4ff), 0.5);
  /* Soft glow: two faint copies just inside and outside each ring. */
  private readonly shellHaloMat = lineMaterial(new THREE.Color(0x9fb4ff), 0.16);
  private readonly shellGroup = new THREE.Group();
  private readonly atmoMat: THREE.ShaderMaterial;
  private readonly dishGroup = new THREE.Group();
  private readonly dishPanel: THREE.Mesh;
  private readonly dishStem: THREE.Mesh;
  private readonly holoBeams: HoloBeam[] = [];
  private readonly packets: THREE.InstancedMesh;
  private readonly size2 = new THREE.Vector2();
  private satCount = 0;
  private satScene = new Float32Array(0);
  private dummy = new THREE.Object3D();
  private dishLook: {
    origin: THREE.Vector3;
    boresight: THREE.Vector3;
    locks: { pos: THREE.Vector3; role: DishLockRole; strength: number }[];
  } | null = null;
  private tracking = false;
  private fly: { from: THREE.Vector3; to: THREE.Vector3; t: number } | null = null;
  private nadirHold = false;
  private sgrHold = false;
  private sgrDist = 0;
  private sgrScale = 1;
  private readonly starShell: THREE.Mesh;
  private readonly galaxyGroup: THREE.Group;
  private readonly galaxyEquatorMat: THREE.ShaderMaterial;
  private readonly galaxyDonut: THREE.Mesh;
  private readonly galaxyDonutMat: THREE.ShaderMaterial;
  private readonly sgrLocal: THREE.Vector3;
  private readonly shellInv = new THREE.Matrix4();
  private readonly sgrWorld = new THREE.Vector3();
  private galaxyOn = false;
  private gaia8k: THREE.Texture | null = null;
  private gaia8kTried = false;
  private readonly worldUp = new THREE.Vector3(0, 1, 0);
  private readonly nadir = new THREE.Vector3();
  private readonly ahead = new THREE.Vector3();
  private readonly lookDir = new THREE.Vector3();
  private readonly visualUp = new THREE.Vector3();
  private frameMs = 0;
  private satStyleKey = "";
  private readonly satRgb = {} as Record<SkyKind, [number, number, number]>;
  private gwStyleKey = "";
  private readonly dampBase = 0.08;

  constructor(canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: "high-performance",
      preserveDrawingBuffer: false,
    });
    this.frameMs = performance.now();
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight, false);
    this.renderer.setClearColor(0x000000, 1);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;

    this.camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.008, 80);
    this.camera.up.set(0, 1, 0);
    this.camera.position.set(0.2, 0.45, 1);

    this.controls = new OrbitControls(this.camera, canvas);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = this.dampBase;
    this.controls.enablePan = false;
    this.controls.enableRotate = true;
    this.controls.enableZoom = true;
    this.controls.zoomSpeed = 1.2;
    this.controls.screenSpacePanning = false;
    this.controls.minPolarAngle = 0;
    this.controls.maxPolarAngle = Math.PI;
    this.controls.rotateSpeed = 0.6;
    this.controls.touches.ONE = THREE.TOUCH.ROTATE;
    this.controls.touches.TWO = THREE.TOUCH.DOLLY_ROTATE;
    this.controls.addEventListener("start", () => {
      this.nadirHold = false;
      this.clearSgrHold();
    });
    this.applyZoomLimits(true);

    const night = new THREE.TextureLoader().load(publicUrl("textures/earth-night.jpg"));
    night.colorSpace = THREE.SRGBColorSpace;
    night.anisotropy = 8;

    this.earthMat = new THREE.ShaderMaterial({
      uniforms: {
        uNight: { value: night },
        uTint: { value: new THREE.Color(0xd4b07a) },
        uLum: { value: 1 },
        uMix: { value: 0 },
      },
      vertexShader: /* glsl */ `
        varying vec3 vWorldN;
        varying vec3 vWorld;
        varying vec2 vUv;
        void main() {
          vUv = uv;
          vec4 w = modelMatrix * vec4(position, 1.0);
          vWorld = w.xyz;
          vWorldN = normalize(mat3(modelMatrix) * normal);
          gl_Position = projectionMatrix * modelViewMatrix * w;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform sampler2D uNight;
        uniform vec3 uTint;
        uniform float uLum;
        uniform float uMix;
        varying vec3 vWorldN;
        varying vec3 vWorld;
        varying vec2 vUv;
        void main() {
          vec3 n = normalize(vWorldN);
          vec3 lights = texture2D(uNight, vUv).rgb;
          float luma = max(dot(lights, vec3(0.3, 0.59, 0.11)), 0.0);
          vec3 tinted = uTint * luma * 2.8;
          vec3 color = mix(lights * 0.95, tinted, uMix) * uLum;
          vec3 v = normalize(cameraPosition - vWorld);
          float fres = pow(clamp(1.0 - abs(dot(n, v)), 0.0, 1.0), 3.2);
          color += vec3(0.022, 0.032, 0.055) * fres * uLum;
          gl_FragColor = vec4(color, 1.0);
        }
      `,
    });

    this.earthMesh = new THREE.Mesh(new THREE.SphereGeometry(1, 96, 96), this.earthMat);
    this.scene.add(this.earthMesh);

    this.coastMat = new THREE.ShaderMaterial({
      uniforms: {
        uCam: { value: new THREE.Vector3() },
        uColor: { value: new THREE.Color(0xe7e4dc) },
        uOpacity: { value: 1 },
      },
      vertexShader: /* glsl */ `
        varying float vAlpha;
        uniform vec3 uCam;
        uniform float uOpacity;
        void main() {
          vec4 world = modelMatrix * vec4(position, 1.0);
          vec3 n = normalize(world.xyz);
          vec3 toCam = normalize(uCam - world.xyz);
          vAlpha = smoothstep(-0.02, 0.18, dot(n, toCam)) * uOpacity;
          gl_Position = projectionMatrix * viewMatrix * world;
        }
      `,
      fragmentShader: /* glsl */ `
        varying float vAlpha;
        uniform vec3 uColor;
        void main() {
          if (vAlpha < 0.02) discard;
          gl_FragColor = vec4(uColor, vAlpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      depthTest: true,
      blending: THREE.AdditiveBlending,
    });
    this.coastLine = new THREE.LineSegments(new THREE.BufferGeometry(), this.coastMat);
    this.coastLine.frustumCulled = false;
    this.coastLine.renderOrder = 2;
    this.coastLine.scale.setScalar(1.004);
    this.scene.add(this.coastLine);
    void this.loadCoastlines(this.coastLine);
    this.buildFccShells();

    this.atmoMat = new THREE.ShaderMaterial({
      uniforms: {
        uTint: { value: new THREE.Color(0.16, 0.28, 0.62) },
        uLum: { value: 1 },
      },
      vertexShader: /* glsl */ `
        varying vec3 vN;
        varying vec3 vView;
        void main() {
          vec4 w = modelMatrix * vec4(position, 1.0);
          vN = normalize(mat3(modelMatrix) * normal);
          vView = cameraPosition - w.xyz;
          gl_Position = projectionMatrix * viewMatrix * w;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uTint;
        uniform float uLum;
        varying vec3 vN;
        varying vec3 vView;
        void main() {
          vec3 n = normalize(vN);
          vec3 v = normalize(vView);
          float fres = pow(1.0 - abs(dot(n, v)), 2.6);
          vec3 col = mix(vec3(0.16, 0.28, 0.62), uTint, 0.4);
          gl_FragColor = vec4(col, fres * 0.34 * uLum);
        }
      `,
      side: THREE.BackSide,
      transparent: true,
      depthWrite: false,
    });
    this.atmoMesh = new THREE.Mesh(new THREE.SphereGeometry(1.028, 64, 64), this.atmoMat);
    this.scene.add(this.atmoMesh);
    this.applyEarthLook();

    this.sgrLocal = eqToLocal(SGR_A_RA, SGR_A_DEC, 1);
    const overlay = makeGalaxyOverlay(this.sgrLocal);
    this.galaxyGroup = overlay.group;
    this.galaxyEquatorMat = overlay.equatorMat;
    this.galaxyDonut = overlay.donut;
    this.galaxyDonutMat = overlay.donutMat;
    this.starShell = makeStarShell((tex) => {
      this.galaxyDonutMat.uniforms.uGaia.value = tex;
      /* Same NASA SVS 4851 map at 8K (same projection, verified pixel-aligned) once the globe is up. */
      if (this.renderer.capabilities.maxTextureSize >= 8192) {
        window.setTimeout(() => void this.upgradeSkyTo8k(), 4000);
      }
    });
    this.scene.add(this.starShell);
    this.starShell.add(this.galaxyGroup);
    this.galaxyOn = true;
    this.galaxyGroup.visible = true;
    this.syncLensScale();

    this.satGeo = new THREE.BufferGeometry();
    this.satGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(3), 3));
    this.satGeo.setAttribute("aColor", new THREE.BufferAttribute(new Float32Array(3), 3));
    this.satGeo.setAttribute("aSize", new THREE.BufferAttribute(new Float32Array(1), 1));
    this.satMat = new THREE.ShaderMaterial({
      uniforms: { uScale: { value: 1 }, uScint: { value: 0 }, uTime: { value: 0 } },
      vertexShader: SAT_VERT,
      fragmentShader: SAT_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const satPoints = new THREE.Points(this.satGeo, this.satMat);
    satPoints.frustumCulled = false;
    this.scene.add(satPoints);

    this.strobeGeo = new THREE.BufferGeometry();
    this.strobeGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(3), 3));
    this.strobeGeo.setAttribute("aKind", new THREE.BufferAttribute(new Float32Array(1), 1));
    this.strobeGeo.setAttribute("aPhase", new THREE.BufferAttribute(new Float32Array(1), 1));
    this.strobeGeo.setDrawRange(0, 0);
    this.strobeMat = new THREE.ShaderMaterial({
      uniforms: {
        uScale: { value: 1 },
        uTime: { value: 0 },
        uNew: { value: new THREE.Vector3(1, 0.96, 0.76) },
        uDtc: { value: new THREE.Vector3(1, 0.37, 0.86) },
      },
      vertexShader: STROBE_VERT,
      fragmentShader: STROBE_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const strobePoints = new THREE.Points(this.strobeGeo, this.strobeMat);
    strobePoints.frustumCulled = false;
    strobePoints.renderOrder = 2;
    this.scene.add(strobePoints);

    this.islMat = new THREE.ShaderMaterial({
      uniforms: {
        uCam: { value: new THREE.Vector3() },
        uColor: { value: new THREE.Color(0xe0b43a) },
        uOpacity: { value: 0.26 },
        uTime: { value: 0 },
        uFlow: { value: 1 },
        uScint: { value: 0 },
      },
      vertexShader: MESH_VERT,
      fragmentShader: MESH_FRAG,
      transparent: true,
      depthWrite: false,
      depthTest: true,
      blending: THREE.AdditiveBlending,
    });
    this.islMat.defaultAttributeValues.aColor = [1, 1, 1];
    this.islMat.defaultAttributeValues.aT = 0;
    this.islMat.defaultAttributeValues.aSeed = 0;
    this.islMat.defaultAttributeValues.aCross = 0;
    this.islMat.defaultAttributeValues.aOther = [0, 0, 0];
    this.islMat.defaultAttributeValues.aAlpha = [0.24];
    this.feederMat = lineMaterial(new THREE.Color(0x2ee0c8), 0.82);
    this.pathMat = lineMaterial(new THREE.Color(0xfff1a8), 0.95);
    this.islGeo = new THREE.BufferGeometry();
    this.feederGeo = new THREE.BufferGeometry();
    this.pathGeo = new THREE.BufferGeometry();
    this.islSegs = new THREE.LineSegments(this.islGeo, this.islMat);
    this.feederSegs = new THREE.LineSegments(this.feederGeo, this.feederMat);
    this.pathSegs = new THREE.LineSegments(this.pathGeo, this.pathMat);
    this.islSegs.frustumCulled = false;
    this.feederSegs.frustumCulled = false;
    this.pathSegs.frustumCulled = false;
    this.pathSegs.renderOrder = 3;
    this.scene.add(this.islSegs, this.feederSegs, this.pathSegs);

    this.userMesh = new THREE.InstancedMesh(
      new THREE.SphereGeometry(0.016, 12, 10),
      new THREE.MeshBasicMaterial({ color: 0x9ee7ff }),
      8,
    );
    this.userMesh.count = 0;
    this.userMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.scene.add(this.userMesh);

    this.dishPanel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.011, 0.011, 0.0024, 6),
      new THREE.MeshBasicMaterial({ color: 0xe8d48a }),
    );
    this.dishStem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.0012, 0.0018, 0.012, 6),
      new THREE.MeshBasicMaterial({ color: 0xc4a24a }),
    );

    const coneGeo = new THREE.CylinderGeometry(HOLO_CONE_TOP, HOLO_CONE_BASE, 1, 28, 1, true);
    for (let i = 0; i < 3; i++) {
      const beam = createHoloBeam(coneGeo, i === 0 ? 1 : 0.7);
      this.holoBeams.push(beam);
      this.dishGroup.add(beam.cone, beam.mark, beam.markWire, ...beam.rings);
    }

    this.packets = new THREE.InstancedMesh(
      new THREE.OctahedronGeometry(0.0024, 0),
      new THREE.MeshBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
      16,
    );
    this.packets.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.packets.count = 0;
    this.packets.frustumCulled = false;
    const pktColor = new THREE.Color();
    for (let i = 0; i < 16; i++) {
      pktColor.set(0xb9f4ff);
      this.packets.setColorAt(i, pktColor);
    }
    if (this.packets.instanceColor) this.packets.instanceColor.needsUpdate = true;

    this.dishGroup.add(this.dishPanel, this.dishStem, this.packets);
    this.dishGroup.visible = false;
    this.dishGroup.renderOrder = 4;
    this.scene.add(this.dishGroup);

    this.trailGeo = new THREE.BufferGeometry();
    this.trailLine = new THREE.Line(this.trailGeo, trailMaterial(new THREE.Color(0x8af0ff), 0.92));
    this.trailLine.renderOrder = 5;
    this.trailLine.visible = false;
    this.trailLine.frustumCulled = false;
    this.scene.add(this.trailLine);

    this.gwGeo = new THREE.BufferGeometry();
    this.gwGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(400 * 3), 3));
    this.gwGeo.setAttribute("aColor", new THREE.BufferAttribute(new Float32Array(400 * 3), 3));
    this.gwGeo.setAttribute("aSize", new THREE.BufferAttribute(new Float32Array(400), 1));
    this.gwGeo.setDrawRange(0, 0);
    this.gwPoints = new THREE.Points(this.gwGeo, this.satMat);
    this.gwPoints.frustumCulled = false;
    this.scene.add(this.gwPoints);
    for (let i = 0; i < 400; i++) this.gwPhase[i] = Math.random() * Math.PI * 2;

    window.addEventListener("resize", () => this.resize());
    /* WKWebView can fire resize on a 90° turn while innerWidth/innerHeight still hold the old
       orientation, so the camera aspect and drawing buffer kept the portrait shape and the landscape
       Earth stretched to an oval. Follow the canvas's real laid-out size instead, re-checked when the
       turn settles. A 180° flip keeps the same size, which is why that case already looked right. */
    if (typeof ResizeObserver !== "undefined") new ResizeObserver(() => this.resize()).observe(canvas);
    window.addEventListener("orientationchange", () => {
      requestAnimationFrame(() => this.resize());
      window.setTimeout(() => this.resize(), 350);
    });
    this.syncSatScale();
  }

  /** Laid-out canvas size in CSS px (falls back to the window before first layout). */
  private viewSize(): { w: number; h: number } {
    const c = this.renderer.domElement;
    return { w: c.clientWidth || window.innerWidth, h: c.clientHeight || window.innerHeight };
  }

  resize(): void {
    const { w, h } = this.viewSize();
    this.camera.aspect = w / h || 1;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
    this.syncSatScale();
    this.applyZoomLimits(false);
  }

  private syncSatScale(): void {
    this.satMat.uniforms.uScale.value = this.renderer.getSize(this.size2).y * 0.0011;
    this.strobeMat.uniforms.uScale.value = this.satMat.uniforms.uScale.value;
  }

  /** Full-disk distance for the short viewport edge. */
  private coverDistance(): number {
    const vFov = (this.camera.fov * Math.PI) / 180;
    const hFov = 2 * Math.atan(Math.tan(vFov / 2) * Math.max(this.camera.aspect, 0.05));
    return 1.02 / Math.tan(Math.min(vFov, hFov) / 2);
  }

  private zoomLimits(): { min: number; max: number; cover: number } {
    const cover = this.coverDistance();
    return { min: 1.048, max: Math.max(cover * 4.2, 12), cover };
  }

  private applyZoomLimits(resetDistance: boolean): void {
    const { min, max, cover } = this.zoomLimits();
    this.controls.target.set(0, 0, 0);
    this.controls.minDistance = min;
    this.controls.maxDistance = max;
    const offset = this.camera.position.clone();
    if (offset.lengthSq() < 1e-8) offset.set(0.2, 0.45, 1);
    const d = resetDistance ? cover : THREE.MathUtils.clamp(offset.length(), min, max);
    offset.setLength(d);
    this.camera.position.copy(offset);
    this.controls.update();
    this.syncLensScale();
  }

  /** Photon-ring hole: t=1 Earth-occulting default, t=0 ~1/500 of that. */
  private syncLensScale(): void {
    if (!this.galaxyDonut) return;
    const d = this.zoomLimits().max;
    this.galaxyDonut.scale.setScalar(lensDiscScale(this.sgrScale, d));
  }

  setTracking(on: boolean): void {
    if (this.tracking === on) return;
    this.tracking = on;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, on ? 1.25 : 2));
    const { w, h } = this.viewSize();
    this.renderer.setSize(w, h, false);
    this.syncSatScale();
  }

  allocateSats(count: number): void {
    this.satCount = count;
    this.satScene = new Float32Array(count * 3);
    const pos = new THREE.BufferAttribute(new Float32Array(count * 3), 3);
    const col = new THREE.BufferAttribute(new Float32Array(count * 3), 3);
    const size = new THREE.BufferAttribute(new Float32Array(count), 1);
    pos.setUsage(THREE.DynamicDrawUsage);
    col.setUsage(THREE.DynamicDrawUsage);
    size.setUsage(THREE.DynamicDrawUsage);
    this.satGeo.setAttribute("position", pos);
    this.satGeo.setAttribute("aColor", col);
    this.satGeo.setAttribute("aSize", size);
    this.satGeo.setDrawRange(0, count);
    this.satStyleKey = "";
  }

  setSatellites(
    ecefKm: Float32Array,
    sats: SatMeta[],
    visible: Record<LayerId, boolean>,
  ): void {
    const pos = this.satGeo.getAttribute("position") as THREE.BufferAttribute;
    const col = this.satGeo.getAttribute("aColor") as THREE.BufferAttribute;
    const size = this.satGeo.getAttribute("aSize") as THREE.BufferAttribute;
    const pa = pos.array as Float32Array;
    const sa = size.array as Float32Array;
    const ca = col.array as Float32Array;
    const n = Math.min(sats.length, this.satCount);
    const invR = 1 / EARTH_R_KM;
    const restyle = this.refreshSatStyle(visible);
    for (let i = 0; i < n; i++) {
      const i3 = i * 3;
      const x = ecefKm[i3] * invR;
      const y = ecefKm[i3 + 2] * invR;
      const z = -ecefKm[i3 + 1] * invR;
      this.satScene[i3] = x;
      this.satScene[i3 + 1] = y;
      this.satScene[i3 + 2] = z;
      pa[i3] = x;
      pa[i3 + 1] = y;
      pa[i3 + 2] = z;
      const kind = sats[i].kind;
      const b = this.bright[kind] ?? 1;
      const o = this.opacity[kind] ?? 1;
      const on =
        visible[kind] &&
        b > 0.02 &&
        o > 0.02 &&
        (x !== 0 || y !== 0 || z !== 0) &&
        Math.hypot(x, y, z) > 1.02;
      sa[i] = on ? SKY_SIZE[kind] * Math.max(0.22, Math.min(2.2, b)) : 0;
      if (restyle) {
        const rgb = this.satRgb[kind];
        ca[i3] = rgb[0];
        ca[i3 + 1] = rgb[1];
        ca[i3 + 2] = rgb[2];
      }
    }
    pos.needsUpdate = true;
    size.needsUpdate = true;
    if (restyle) col.needsUpdate = true;
    this.updateStrobes(sats, visible, n);
  }

  /** Strobe layer: newest launches (kind 1) win over Direct to Cell (kind 2) when a bird is both. */
  private updateStrobes(sats: SatMeta[], visible: Record<LayerId, boolean>, n: number): void {
    const key = `${n}:${visible.newest ? 1 : 0}:${visible.dtc ? 1 : 0}:${sats[0]?.norad ?? 0}:${sats[n - 1]?.norad ?? 0}`;
    if (key !== this.strobeKey) {
      this.strobeKey = key;
      const idx: number[] = [];
      const kinds: number[] = [];
      for (let i = 0; i < n; i++) {
        const s = sats[i];
        if (!visible[s.kind]) continue;
        if (visible.newest && s.newest) {
          idx.push(i);
          kinds.push(1);
        } else if (visible.dtc && s.dtc) {
          idx.push(i);
          kinds.push(2);
        }
      }
      this.strobeIdx = Int32Array.from(idx);
      const m = idx.length;
      const phase = new Float32Array(Math.max(1, m));
      for (let j = 0; j < m; j++) {
        const s = sats[idx[j]];
        /* Same batch flashes as a ripple down the train; DTC staggers by plane. */
        phase[j] = kinds[j] === 1 ? ((s.ma0 / 360) * 0.6) % 1 : ((s.plane * 0.618) % 1 + (s.norad % 7) * 0.05) % 1;
      }
      const kindAttr = new THREE.BufferAttribute(Float32Array.from(kinds.length ? kinds : [0]), 1);
      this.strobeGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(Math.max(1, m) * 3), 3));
      this.strobeGeo.setAttribute("aKind", kindAttr);
      this.strobeGeo.setAttribute("aPhase", new THREE.BufferAttribute(phase, 1));
      this.strobeGeo.setDrawRange(0, m);
    }
    const sp = (this.strobeGeo.getAttribute("position") as THREE.BufferAttribute).array as Float32Array;
    const ids = this.strobeIdx;
    for (let j = 0; j < ids.length; j++) {
      const i3 = ids[j] * 3;
      const x = this.satScene[i3];
      const y = this.satScene[i3 + 1];
      const z = this.satScene[i3 + 2];
      const ok = Math.hypot(x, y, z) > 1.02;
      sp[j * 3] = ok ? x : 0;
      sp[j * 3 + 1] = ok ? y : 0;
      sp[j * 3 + 2] = ok ? z : 0;
    }
    (this.strobeGeo.getAttribute("position") as THREE.BufferAttribute).needsUpdate = true;
  }

  private applyStrobeLook(): void {
    const set = (id: "newest" | "dtc", u: THREE.Vector3) => {
      const base = hexToRgb(LAYER_SWATCH[id]);
      const b = this.bright[id] ?? 1;
      const o = this.opacity[id] ?? 1;
      const rgb = applyLook(base, this.hue[id] ?? defaultHueFromHex(LAYER_SWATCH[id]), b);
      u.set(rgb[0] * o, rgb[1] * o, rgb[2] * o);
    };
    set("newest", this.strobeMat.uniforms.uNew.value as THREE.Vector3);
    set("dtc", this.strobeMat.uniforms.uDtc.value as THREE.Vector3);
  }

  private refreshSatStyle(visible: Record<LayerId, boolean>): boolean {
    let key = "";
    for (const kind of Object.keys(SKY_COLOR) as SkyKind[]) {
      key += `${kind}:${visible[kind] ? 1 : 0}:${this.hue[kind]}:${this.bright[kind]}:${this.opacity[kind]}|`;
    }
    if (key === this.satStyleKey) return false;
    this.satStyleKey = key;
    for (const kind of Object.keys(SKY_COLOR) as SkyKind[]) {
      const b = this.bright[kind] ?? 1;
      const o = this.opacity[kind] ?? 1;
      const rgb = applyLook(SKY_COLOR[kind], this.hue[kind] ?? defaultHueFromRgb(SKY_COLOR[kind]), b);
      this.satRgb[kind] = [rgb[0] * o, rgb[1] * o, rgb[2] * o];
    }
    return true;
  }

  setGateways(gateways: Gateway[], visible: Record<LayerId, boolean>): void {
    const n = Math.min(gateways.length, 400);
    const key = `${n}:${visible.gateway ? 1 : 0}:${visible.planned ? 1 : 0}:${gateways[0]?.name ?? ""}:${gateways[n - 1]?.name ?? ""}`;
    if (key === this.gwStyleKey && this.gwN === n) {
      for (let i = 0; i < n; i++) {
        const kind = classifyGateway(gateways[i].status);
        const on =
          kind === 1 ? visible.gateway : kind === 2 ? visible.planned : visible.gateway || visible.planned;
        this.gwKind[i] = on ? kind : 0;
      }
      return;
    }
    this.gwStyleKey = key;
    this.gwN = n;
    const pos = this.gwGeo.getAttribute("position") as THREE.BufferAttribute;
    for (let i = 0; i < n; i++) {
      const g = gateways[i];
      const kind = classifyGateway(g.status);
      const on =
        kind === 1 ? visible.gateway : kind === 2 ? visible.planned : visible.gateway || visible.planned;
      const [x, y, z] = latLonToScene(g.lat, g.lon, 18);
      pos.setXYZ(i, x, y, z);
      this.gwKind[i] = on ? kind : 0;
    }
    pos.needsUpdate = true;
    this.gwGeo.setDrawRange(0, n);
  }

  private pulseGateways(t: number): void {
    if (this.gwN === 0) return;
    const col = this.gwGeo.getAttribute("aColor") as THREE.BufferAttribute;
    const size = this.gwGeo.getAttribute("aSize") as THREE.BufferAttribute;
    for (let i = 0; i < this.gwN; i++) {
      const kind = this.gwKind[i];
      if (kind === 0) {
        size.setX(i, 0);
        continue;
      }
      const ph = this.gwPhase[i];
      const twinkle = 0.5 + 0.5 * Math.sin(t * 7.4 + ph) * Math.sin(t * 3.05 + ph * 1.8);
      const layerId = kind === 2 ? "planned" : "gateway";
      const layerB = this.bright[layerId] ?? 1;
      const layerH = this.hue[layerId] ?? 140;
      const layerO = this.opacity[layerId] ?? 1;
      if (layerB <= 0.02 || layerO <= 0.02) {
        size.setX(i, 0);
        continue;
      }
      const sizeB = layerB;
      if (kind === 3) {
        const u = 0.5 + 0.5 * Math.sin(t * 5.8 + ph);
        const mixed: [number, number, number] = [
          GW_AMBER_RGB[0] + (GW_TEAL_RGB[0] - GW_AMBER_RGB[0]) * u,
          GW_AMBER_RGB[1] + (GW_TEAL_RGB[1] - GW_AMBER_RGB[1]) * u,
          GW_AMBER_RGB[2] + (GW_TEAL_RGB[2] - GW_AMBER_RGB[2]) * u,
        ];
        const rgb = applyLook(mixed, layerH, layerB);
        col.setXYZ(i, rgb[0] * layerO, rgb[1] * layerO, rgb[2] * layerO);
        size.setX(i, GW_LIVE_SIZE * (0.72 + 0.5 * twinkle) * sizeB);
      } else if (kind === 1) {
        const pulse = 0.72 + 0.4 * twinkle;
        const rgb = applyLook(GW_LIVE_RGB, layerH, layerB * pulse);
        col.setXYZ(i, rgb[0] * layerO, rgb[1] * layerO, rgb[2] * layerO);
        size.setX(i, GW_LIVE_SIZE * (0.78 + 0.34 * twinkle) * sizeB);
      } else {
        const pulse = 0.7 + 0.35 * twinkle;
        const rgb = applyLook(GW_PLAN_RGB, layerH, layerB * pulse);
        col.setXYZ(i, rgb[0] * layerO, rgb[1] * layerO, rgb[2] * layerO);
        size.setX(i, GW_PLAN_SIZE * (0.8 + 0.3 * twinkle) * sizeB);
      }
    }
    col.needsUpdate = true;
    size.needsUpdate = true;
  }

  setLines(
    isl: Float32Array,
    feeder: Float32Array,
    showIsl: boolean,
    showFeeder: boolean,
    islKind: Uint8Array = new Uint8Array(0),
    islCross: Uint8Array = new Uint8Array(0),
    islSeed?: Float32Array,
  ): void {
    this.setIsl(isl, showIsl, islKind, islCross, islSeed);
    setLinePositions(this.feederGeo, feeder);
    this.feederGeo.computeBoundingSphere();
    this.feederShown = showFeeder;
    this.applyLinkBright();
  }

  /** Laser mesh only: new topology (vertices, shell codes, hop flags and stable per-link seeds). */
  setIsl(
    isl: Float32Array,
    showIsl: boolean,
    islKind: Uint8Array = new Uint8Array(0),
    islCross: Uint8Array = new Uint8Array(0),
    islSeed?: Float32Array,
  ): void {
    const pos = new THREE.BufferAttribute(new Float32Array(isl), 3);
    pos.setUsage(THREE.DynamicDrawUsage);
    this.islGeo.setAttribute("position", pos);
    this.islGeo.setDrawRange(0, isl.length / 3);
    const nv = isl.length / 3;
    const at = new Float32Array(nv);
    const seed = new Float32Array(nv);
    const cross = new Float32Array(nv);
    for (let v = 0; v + 1 < nv; v += 2) {
      at[v + 1] = 1;
      const link = v >> 1;
      /* Stable per-link seed so pulses don't jump on relink. */
      const h = islSeed
        ? islSeed[link]
        : Math.abs(Math.sin(isl[v * 3] * 91.7 + isl[v * 3 + 1] * 47.3 + isl[v * 3 + 2] * 13.1) * 43758.5453) % 1;
      seed[v] = h;
      seed[v + 1] = h;
      /* 1 from links.ts = a shell-to-shell hop, drawn a little softer than in-shell lasers. */
      const c = (islCross[link] ?? 0) ? 0.55 : 0;
      cross[v] = c;
      cross[v + 1] = c;
    }
    this.islGeo.setAttribute("aT", new THREE.BufferAttribute(at, 1));
    this.islGeo.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
    this.islGeo.setAttribute("aCross", new THREE.BufferAttribute(cross, 1));
    const other = new THREE.BufferAttribute(new Float32Array(isl.length), 3);
    other.setUsage(THREE.DynamicDrawUsage);
    this.islGeo.setAttribute("aOther", other);
    this.syncIslOther();
    this.islKind = islKind;
    this.islShown = showIsl;
    this.applyLinkBright();
  }

  /**
   * Same topology, new end positions, written in place (no new GPU buffers). `fill` writes into the
   * live position array and returns how many links it wrote; a mismatch means the topology changed
   * and the caller should send a full setIsl instead.
   */
  moveIsl(fill: (pos: Float32Array) => number): boolean {
    const pos = this.islGeo.getAttribute("position") as THREE.BufferAttribute | undefined;
    if (!pos) return false;
    const arr = pos.array as Float32Array;
    const links = arr.length / 6;
    if (fill(arr) !== links) return false;
    pos.needsUpdate = true;
    this.syncIslOther();
    return true;
  }

  /** Lines drawn by the laser mesh right now (vertex pairs uploaded). */
  islLineCount(): number {
    const pos = this.islGeo.getAttribute("position");
    return pos ? pos.count / 2 : 0;
  }

  private syncIslOther(): void {
    const pos = this.islGeo.getAttribute("position") as THREE.BufferAttribute | undefined;
    const other = this.islGeo.getAttribute("aOther") as THREE.BufferAttribute | undefined;
    if (!pos || !other) return;
    const p = pos.array as Float32Array;
    const o = other.array as Float32Array;
    for (let k = 0; k + 5 < p.length; k += 6) {
      o[k] = p[k + 3];
      o[k + 1] = p[k + 4];
      o[k + 2] = p[k + 5];
      o[k + 3] = p[k];
      o[k + 4] = p[k + 1];
      o[k + 5] = p[k + 2];
    }
    other.needsUpdate = true;
  }

  setLayerBright(id: LayerId, value: number): void {
    this.bright[id] = value;
    this.applyLayerLook(id);
  }

  setLayerOpacity(id: LayerId, value: number): void {
    this.opacity[id] = Math.max(0, Math.min(1, value));
    this.applyLayerLook(id);
  }

  private applyLayerLook(id: LayerId): void {
    if (id === "newest" || id === "dtc") this.applyStrobeLook();
    if (id === "feeder") this.applyLinkBright();
    else if (id === "leo53" || id === "leo43" || id === "vleo" || id === "polar" || id === "raising" || id === "deorbit") {
      this.paintIslColors();
      this.applyPathLook();
    }
    if (id === "orbit") this.applyTrailBright();
    if (id === "galaxy") this.applyGalaxyLook();
    if (id === "coast") this.applyCoastLook();
    if (id === "shells") this.applyShellsLook();
    if (id === "earth") this.applyEarthLook();
  }

  setLayerHue(id: LayerId, hue: number): void {
    this.hue[id] = ((hue % 360) + 360) % 360;
    if (id === "newest" || id === "dtc") this.applyStrobeLook();
    if (id === "feeder") this.applyLinkBright();
    else if (id === "leo53" || id === "leo43" || id === "vleo" || id === "polar" || id === "raising" || id === "deorbit") {
      this.paintIslColors();
      this.applyPathLook();
    }
    if (id === "orbit") this.applyTrailBright();
    if (id === "galaxy") this.applyGalaxyLook();
    if (id === "coast") this.applyCoastLook();
    if (id === "shells") this.applyShellsLook();
    if (id === "earth") this.applyEarthLook();
  }

  setGalaxyLayer(on: boolean): void {
    if (this.galaxyOn === on) return;
    this.galaxyOn = on;
    if (on) this.applyGalaxyLook();
    else {
      this.galaxyGroup.visible = false;
      this.galaxyEquatorMat.uniforms.uOpacity.value = 0;
      this.galaxyDonutMat.uniforms.uGain.value = 0;
      this.clearSgrHold();
    }
  }

  setEarthLayer(on: boolean): void {
    if (this.earthOn === on) return;
    this.earthOn = on;
    this.applyEarthLook();
  }

  setCoastLayer(on: boolean): void {
    if (this.coastOn === on) return;
    this.coastOn = on;
    if (on) this.applyCoastLook();
    else {
      this.coastLine.visible = false;
      this.coastMat.uniforms.uOpacity.value = 0;
    }
  }

  setShellsLayer(on: boolean): void {
    if (this.shellsOn === on) return;
    this.shellsOn = on;
    this.applyShellsLook();
  }

  /** One faint sample ring per FCC DA 26-36 shell, at its altitude and tilt (names live in the notes window). */
  private buildFccShells(): void {
    const seg = 192;
    const verts: number[] = [];
    FCC_SHELLS.forEach((shell, k) => {
      const inc = (shell.incDeg * Math.PI) / 180;
      const node = k * 40;
      const at = (u: number) => {
        const lat = (Math.asin(Math.sin(inc) * Math.sin(u)) * 180) / Math.PI;
        const lon = node + (Math.atan2(Math.cos(inc) * Math.sin(u), Math.cos(u)) * 180) / Math.PI;
        return latLonToScene(lat, lon, shell.altKm);
      };
      for (let q = 0; q < seg; q++) {
        verts.push(...at((q / seg) * Math.PI * 2), ...at(((q + 1) / seg) * Math.PI * 2));
      }
    });
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(verts, 3));
    const rings = new THREE.LineSegments(geo, this.shellMat);
    rings.frustumCulled = false;
    this.shellGroup.add(rings);
    for (const k of [0.9975, 1.0025]) {
      const halo = new THREE.LineSegments(geo, this.shellHaloMat);
      halo.scale.setScalar(k);
      halo.frustumCulled = false;
      this.shellGroup.add(halo);
    }
    this.shellGroup.renderOrder = 1;
    this.scene.add(this.shellGroup);
    this.applyShellsLook();
  }

  private applyShellsLook(): void {
    const b = this.bright.shells ?? 1;
    const o = this.opacity.shells ?? 1;
    const rgb = applyLook([0.62, 0.71, 1.0], this.hue.shells ?? defaultHueFromHex(LAYER_SWATCH.shells), Math.max(0, b));
    const on = this.shellsOn && b > 0.02 && o > 0.02;
    this.shellMat.uniforms.uColor.value.setRGB(rgb[0], rgb[1], rgb[2]);
    this.shellHaloMat.uniforms.uColor.value.setRGB(rgb[0], rgb[1], rgb[2]);
    /* Clearly visible but under the mesh: a thin core plus a soft halo, both limb-faded. */
    this.shellMat.uniforms.uOpacity.value = on ? Math.min(0.9, 0.5 * Math.pow(b, 0.8) * o) : 0;
    this.shellHaloMat.uniforms.uOpacity.value = on ? Math.min(0.35, 0.16 * Math.pow(b, 0.8) * o) : 0;
    this.shellGroup.visible = on;
  }

  /**
   * Capture as a JPEG Blob (binary, no data URL), plus where the globe centre sits in it (0..1) and
   * per-stage timings in ms. Tries 8K on the long edge, then 4K, then the on-screen canvas.
   */
  async captureJpeg(): Promise<CaptureShot> {
    const t0 = performance.now();
    await this.ensureGaia8k();
    const sky = performance.now() - t0;
    const view = this.renderer.domElement;
    const aspect = Math.max(
      0.25,
      (view.clientWidth || window.innerWidth) / Math.max(1, view.clientHeight || window.innerHeight),
    );
    const gl = this.renderer.getContext();
    const cap = Math.min(
      8192,
      Number(gl.getParameter(gl.MAX_RENDERBUFFER_SIZE)) || 8192,
      Number(gl.getParameter(gl.MAX_TEXTURE_SIZE)) || 8192,
    );
    const edges = cap >= 8192 ? [8192, 4096] : [Math.min(cap, 4096)];
    for (const edge of edges) {
      const shot = await this.captureAt(edge, aspect);
      if (shot) {
        shot.ms.sky = sky;
        shot.ms.total = performance.now() - t0;
        return shot;
      }
    }
    this.render();
    const [gx, gy] = this.globeCentre01();
    const blob = await new Promise<Blob | null>((res) => this.renderer.domElement.toBlob(res, "image/jpeg", 0.92));
    if (!blob) throw new Error("capture failed");
    return { blob, w: view.width, h: view.height, gx, gy, ms: { sky, total: performance.now() - t0 } };
  }

  /** Globe centre in normalised image coordinates (0..1, top-left origin) for the current camera. */
  private globeCentre01(): [number, number] {
    const v = new THREE.Vector3(0, 0, 0).project(this.camera);
    const x = (v.x + 1) / 2, y = (1 - v.y) / 2;
    return [Number.isFinite(x) ? Math.max(0, Math.min(1, x)) : 0.5, Number.isFinite(y) ? Math.max(0, Math.min(1, y)) : 0.5];
  }

  private async upgradeSkyTo8k(): Promise<void> {
    await this.ensureGaia8k();
    const tex = this.gaia8k;
    if (!tex) return;
    const starMat = this.starShell.material as THREE.MeshBasicMaterial;
    const old = starMat.map;
    if (old === tex) return;
    starMat.map = tex;
    starMat.needsUpdate = true;
    this.galaxyDonutMat.uniforms.uGaia.value = tex;
    old?.dispose();
  }

  private scint = 0;
  private reducedMotion = false;

  setReducedMotion(on: boolean): void {
    this.reducedMotion = on;
    this.setMeshFlow(on ? 0 : 1);
    this.setScintillate(on ? 0 : this.scintWanted);
  }

  private scintWanted = 0;

  /** Scintillate mode: 0 off, 1 full. Stars, satellites, and mesh links flicker. */
  setScintillate(amount: number): void {
    if (!this.reducedMotion) this.scintWanted = Math.max(0, Math.min(1, amount));
    this.scint = this.reducedMotion ? 0 : Math.max(0, Math.min(1, amount));
    this.satMat.uniforms.uScint.value = this.scint;
    this.islMat.uniforms.uScint.value = this.scint;
    STAR_UNIFORMS.uScint.value = this.scint * 0.9;
  }

  /** Mesh pulses: 1 normal, 0 still (reduce motion). */
  setMeshFlow(amount: number): void {
    this.islMat.uniforms.uFlow.value = Math.max(0, Math.min(1, amount));
  }

  /** Zoom by a distance factor (<1 closer). Works in free orbit and in the Sgr A* lock. */
  zoomBy(factor: number): void {
    if (!Number.isFinite(factor) || factor <= 0) return;
    const { min, max } = this.zoomLimits();
    if (this.fly) {
      this.fly = null;
      this.controls.enabled = true;
    }
    if (this.sgrHold) {
      this.sgrDist = THREE.MathUtils.clamp(this.sgrDist * factor, min, max);
      this.updateSgrWorld();
      this.poseSgrLock();
      return;
    }
    const d = THREE.MathUtils.clamp(this.camera.position.length() * factor, min, max);
    this.camera.position.setLength(d);
    this.controls.update();
  }

  private async ensureGaia8k(): Promise<void> {
    if (this.gaia8k || this.gaia8kTried) return;
    this.gaia8kTried = true;
    const starMat = this.starShell.material as THREE.MeshBasicMaterial;
    const live = starMat.map;
    await new Promise<void>((resolve) => {
      new THREE.TextureLoader().load(
        publicUrl("textures/gaia-starmap-8k.jpg"),
        (tex) => {
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.anisotropy = 8;
          tex.flipY = true;
          tex.wrapS = THREE.RepeatWrapping;
          tex.wrapT = THREE.ClampToEdgeWrapping;
          this.gaia8k = tex;
          resolve();
        },
        undefined,
        () => resolve(),
      );
    });
    if (live && this.gaia8k === live) return;
  }

  private async captureAt(edge: number, aspect: number): Promise<CaptureShot | null> {
    const w = aspect >= 1 ? edge : Math.max(1, Math.round(edge * aspect));
    const h = aspect >= 1 ? Math.max(1, Math.round(edge / aspect)) : edge;
    const ms: Record<string, number> = {};
    let t = performance.now();
    const lap = (k: string) => {
      const n = performance.now();
      ms[k] = n - t;
      t = n;
    };
    const starMat = this.starShell.material as THREE.MeshBasicMaterial;
    const liveMap = starMat.map;
    const liveGaia = this.galaxyDonutMat.uniforms.uGaia.value as THREE.Texture;
    const rt = new THREE.WebGLRenderTarget(w, h, {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      format: THREE.RGBAFormat,
      type: THREE.UnsignedByteType,
      colorSpace: THREE.SRGBColorSpace,
    });
    const prevPr = this.renderer.getPixelRatio();
    const prevAspect = this.camera.aspect;
    const prevScale = this.satMat.uniforms.uScale.value as number;
    let buf: Uint8Array;
    let gx = 0.5, gy = 0.5;
    /* GPU part: render and read back synchronously, then put the live view back before any await. */
    try {
      if (this.gaia8k) {
        starMat.map = this.gaia8k;
        starMat.needsUpdate = true;
        this.galaxyDonutMat.uniforms.uGaia.value = this.gaia8k;
      }
      this.renderer.setPixelRatio(1);
      this.renderer.setRenderTarget(rt);
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      [gx, gy] = this.globeCentre01();
      this.satMat.uniforms.uScale.value = h * 0.0011;
      this.strobeMat.uniforms.uScale.value = this.satMat.uniforms.uScale.value;
      this.renderer.render(this.scene, this.camera);
      lap("render");
      buf = new Uint8Array(w * h * 4);
      this.renderer.readRenderTargetPixels(rt, 0, 0, w, h, buf);
      lap("readback");
    } catch {
      return null;
    } finally {
      this.renderer.setRenderTarget(null);
      this.renderer.setPixelRatio(prevPr);
      this.camera.aspect = prevAspect;
      this.camera.updateProjectionMatrix();
      this.satMat.uniforms.uScale.value = prevScale;
      this.strobeMat.uniforms.uScale.value = this.satMat.uniforms.uScale.value;
      if (liveMap) {
        starMat.map = liveMap;
        starMat.needsUpdate = true;
      }
      this.galaxyDonutMat.uniforms.uGaia.value = liveGaia;
      rt.dispose();
    }
    /* Encode: GL rows are bottom-up. Flip with the browser's own bitmap path when it can (no JS loop),
       then let the canvas encode a JPEG Blob off the main thread (no base64 data URL). */
    try {
      const off = document.createElement("canvas");
      off.width = w;
      off.height = h;
      const ctx = off.getContext("2d");
      if (!ctx) return null;
      const img = new ImageData(new Uint8ClampedArray(buf.buffer as ArrayBuffer, buf.byteOffset, buf.byteLength), w, h);
      let flipped = false;
      if (typeof createImageBitmap === "function") {
        try {
          const bmp = await createImageBitmap(img, { imageOrientation: "flipY" });
          ctx.drawImage(bmp, 0, 0);
          bmp.close();
          flipped = true;
        } catch {
          /* older WebKit: fall through to the row copy */
        }
      }
      if (!flipped) {
        const out = ctx.createImageData(w, h);
        const row = w * 4;
        for (let y = 0; y < h; y++) {
          const src = (h - 1 - y) * row;
          out.data.set(buf.subarray(src, src + row), y * row);
        }
        ctx.putImageData(out, 0, 0);
      }
      lap(flipped ? "flip" : "flipJs");
      const blob = await new Promise<Blob | null>((res) => off.toBlob(res, "image/jpeg", 0.9));
      lap("encode");
      off.width = off.height = 0;
      /* A canvas over the platform's size limit encodes to nothing: try the next size down. */
      if (!blob || blob.size < 1024) return null;
      return { blob, w, h, gx, gy, ms };
    } catch {
      return null;
    }
  }

  setOrbitLayer(on: boolean): void {
    if (this.orbitOn === on) return;
    this.orbitOn = on;
    if (!on) this.trailLine.visible = false;
    else this.applyTrailBright();
  }

  private applyTrailBright(): void {
    const b = this.bright.orbit ?? 1;
    const o = this.opacity.orbit ?? 1;
    const rgb = applyLook([0.12, 0.72, 0.92], this.hue.orbit ?? 188, b);
    const mat = this.trailLine.material as THREE.ShaderMaterial;
    mat.uniforms.uColor.value.setRGB(rgb[0], rgb[1], rgb[2]);
    mat.uniforms.uOpacity.value = Math.min(1, 0.92 * Math.pow(b, 1.2) * o);
    this.trailLine.visible = this.orbitOn && this.trailHeld && b > 0.02 && o > 0.02;
  }

  private applyGalaxyLook(): void {
    const b = this.bright.galaxy ?? 1;
    const o = this.opacity.galaxy ?? 1;
    const rgb = applyLook([1, 0.694, 0.29], this.hue.galaxy ?? 32, b);
    this.galaxyEquatorMat.uniforms.uColor.value.setRGB(rgb[0], rgb[1], rgb[2]);
    this.galaxyEquatorMat.uniforms.uOpacity.value = Math.min(1, 0.92 * o);
    this.galaxyDonutMat.uniforms.uTint.value.set(rgb[0], rgb[1], rgb[2]);
    this.galaxyDonutMat.uniforms.uGain.value = Math.min(1.35, Math.pow(b, 0.7)) * o;
    this.galaxyGroup.visible = this.galaxyOn && (b > 0.02 || o > 0.02) && o > 0.02;
  }

  private applyEarthLook(): void {
    const b = this.bright.earth ?? 1;
    const o = this.opacity.earth ?? 1;
    const factory = defaultHueFromHex(LAYER_SWATCH.earth);
    const hue = this.hue.earth ?? factory;
    const rgb = applyLook(hexToRgb(LAYER_SWATCH.earth), hue, 1);
    const dh = Math.abs(((hue - factory + 540) % 360) - 180);
    const mix = Math.max(0, Math.min(1, dh / 18));
    this.earthMat.uniforms.uTint.value.setRGB(rgb[0], rgb[1], rgb[2]);
    this.earthMat.uniforms.uLum.value = Math.max(0, b) * o;
    this.earthMat.uniforms.uMix.value = mix;
    this.atmoMat.uniforms.uTint.value.setRGB(rgb[0], rgb[1], rgb[2]);
    this.atmoMat.uniforms.uLum.value = Math.max(0, b) * o;
    const show = this.earthOn && b > 0.02 && o > 0.02;
    this.earthMesh.visible = show;
    this.atmoMesh.visible = show;
  }

  private applyCoastLook(): void {
    const b = this.bright.coast ?? 1;
    const o = this.opacity.coast ?? 1;
    const rgb = applyLook([0.91, 0.89, 0.86], this.hue.coast ?? defaultHueFromHex(LAYER_SWATCH.coast), Math.max(0, b));
    const glow = 0.55 + 0.9 * Math.pow(Math.max(0, b), 0.65);
    this.coastMat.uniforms.uColor.value.setRGB(rgb[0] * glow, rgb[1] * glow, rgb[2] * glow);
    this.coastMat.uniforms.uOpacity.value =
      this.coastOn && b > 0.02 && o > 0.02 ? Math.min(1, (0.42 + 0.58 * Math.pow(b, 0.5)) * o) : 0;
    this.coastLine.visible = this.coastOn && b > 0.02 && o > 0.02;
  }

  private applyLinkBright(): void {
    /* The laser mesh has no control of its own: whether it shows, and each link's colour and
       brightness, come from the shells at its ends (paintIslColors). */
    const feedB = this.bright.feeder ?? 1;
    const feedO = this.opacity.feeder ?? 1;
    const feedRgb = applyLook([0.18, 0.878, 0.784], this.hue.feeder ?? 174, feedB);
    /* Per-link brightness lives in aAlpha (each end from its own shell, paintIslColors); this only gates it. */
    this.islMat.uniforms.uOpacity.value = this.islShown ? 1 : 0;
    this.feederMat.uniforms.uOpacity.value =
      this.feederShown && feedB > 0.02 && feedO > 0.02 ? Math.min(1, 0.78 * Math.pow(feedB, 1.25) * feedO) : 0;
    this.islMat.uniforms.uColor.value.setRGB(1, 1, 1);
    this.feederMat.uniforms.uColor.value.setRGB(feedRgb[0], feedRgb[1], feedRgb[2]);
    this.islSegs.visible = this.islShown;
    this.feederSegs.visible = this.feederShown && feedB > 0.02 && feedO > 0.02;
    this.paintIslColors();
    this.applyPathLook();
  }

  /** Gold dish path: same brightness as the mesh, from the mean luminosity and opacity of its four shells
      (old 0.95 × lum^1.25 × opacity curve); its gold colour is fixed. */
  private applyPathLook(): void {
    if (!this.pathShown) return;
    const pathRgb = applyLook([1, 0.945, 0.659], 44, 1);
    this.pathMat.uniforms.uOpacity.value = pathOpacity(
      MESH_KINDS.map((k) => ({ lum: this.bright[k] ?? 1, opacity: this.opacity[k] ?? 1 })),
    );
    this.pathMat.uniforms.uColor.value.setRGB(pathRgb[0], pathRgb[1], pathRgb[2]);
    this.pathSegs.visible = true;
  }

  private paintIslColors(): void {
    const pos = this.islGeo.getAttribute("position");
    const n = pos ? pos.count : 0;
    if (n <= 0) return;
    let col = this.islGeo.getAttribute("aColor") as THREE.BufferAttribute | null;
    if (!col || col.count !== n) {
      col = new THREE.BufferAttribute(new Float32Array(n * 3), 3);
      col.setUsage(THREE.DynamicDrawUsage);
      this.islGeo.setAttribute("aColor", col);
    }
    let al = this.islGeo.getAttribute("aAlpha") as THREE.BufferAttribute | null;
    if (!al || al.count !== n) {
      al = new THREE.BufferAttribute(new Float32Array(n), 1);
      al.setUsage(THREE.DynamicDrawUsage);
      this.islGeo.setAttribute("aAlpha", al);
    }
    const ca = col.array as Float32Array;
    const aa = al.array as Float32Array;
    const kinds: SkyKind[] = ["leo53", "leo43", "polar", "raising", "deorbit", "vleo"];
    const islRgb = applyLook([0.878, 0.706, 0.227], 44, 1);
    /* Colour from each end's shell hue only; brightness (luminosity, opacity) goes in that end's alpha,
       0.24 × lum^1.45 × opacity, so the two ends of a cross-shell link each follow their own shell. */
    for (let i = 0; i < n; i++) {
      const kind = kinds[this.islKind[i]];
      const rgb = kind ? applyLook(SKY_COLOR[kind], this.hue[kind] ?? defaultHueFromRgb(SKY_COLOR[kind]), 1) : islRgb;
      const i3 = i * 3;
      ca[i3] = rgb[0];
      ca[i3 + 1] = rgb[1];
      ca[i3 + 2] = rgb[2];
      aa[i] = kind ? meshAlpha(this.bright[kind] ?? 1, this.opacity[kind] ?? 1) : meshAlpha(1, 1);
    }
    col.needsUpdate = true;
    al.needsUpdate = true;
  }

  setUsers(pins: { lat: number; lon: number }[]): void {
    this.userMesh.count = pins.length;
    for (let i = 0; i < pins.length; i++) {
      const [x, y, z] = latLonToScene(pins[i].lat, pins[i].lon, 24);
      this.dummy.position.set(x, y, z);
      this.dummy.quaternion.identity();
      this.dummy.scale.setScalar(1);
      this.dummy.updateMatrix();
      this.userMesh.setMatrixAt(i, this.dummy.matrix);
    }
    this.userMesh.instanceMatrix.needsUpdate = true;
  }

  setUserPath(line: Float32Array): void {
    setLinePositions(this.pathGeo, line);
    this.pathGeo.computeBoundingSphere();
    this.pathShown = line.length >= 6;
    if (!this.pathShown) {
      this.pathMat.uniforms.uOpacity.value = 0;
      this.pathSegs.visible = false;
    } else this.applyLinkBright();
  }

  setDishLook(
    look:
      | {
          lat: number;
          lon: number;
          altKm?: number;
          az: number;
          el: number;
          dir: [number, number, number];
          lock?: [number, number, number] | null;
          locks?: HoloLock[];
          frame?: boolean;
        }
      | null,
  ): void {
    if (!look) {
      this.dishGroup.visible = false;
      this.dishLook = null;
      this.packets.count = 0;
      for (const beam of this.holoBeams) hideHoloBeam(beam);
      this.fly = null;
      this.nadirHold = false;
      this.clearSgrHold();
      this.controls.enabled = true;
      return;
    }
    const origin = new THREE.Vector3(...latLonToScene(look.lat, look.lon, look.altKm ?? 0.012));
    const boresight = new THREE.Vector3(look.dir[0], look.dir[1], look.dir[2]).normalize();
    this.dishLook = { origin, boresight, locks: copyHoloLocks(look) };
    this.dishGroup.visible = true;

    const yAxis = new THREE.Vector3(0, 1, 0);
    this.dishGroup.position.copy(origin);
    this.dishPanel.quaternion.setFromUnitVectors(yAxis, boresight);
    this.dishPanel.position.copy(boresight.clone().multiplyScalar(0.004));
    const up = origin.clone().normalize();
    this.dishStem.position.copy(up.clone().multiplyScalar(-0.006));
    this.dishStem.quaternion.setFromUnitVectors(yAxis, up);
    if (look.frame) this.frameToDish(origin, boresight);
  }

  /** Nadir orbital shot over the location; keeps the current camera distance. */
  frameToDish(origin: THREE.Vector3, _dir: THREE.Vector3): void {
    this.clearSgrHold();
    const { min, max } = this.zoomLimits();
    const [x, y, z] = nadirOrbitCamera({
      location: [origin.x, origin.y, origin.z],
      camera: [this.camera.position.x, this.camera.position.y, this.camera.position.z],
      minDist: min,
      maxDist: max,
    });
    this.startFly(new THREE.Vector3(x, y, z));
  }

  /** Camera, Earth, Sgr A* colinear — Earth sits in the lensed hole. */
  frameSgrA(): void {
    if (!this.galaxyOn) {
      this.clearSgrHold();
      return;
    }
    this.updateSgrWorld();
    const { min, max } = this.zoomLimits();
    this.sgrDist = THREE.MathUtils.clamp(max, min, max);
    this.sgrHold = true;
    this.controls.enableZoom = true;
    this.syncLensScale();
    this.startFly(this.sgrWorld.clone().multiplyScalar(-this.sgrDist));
  }

  /** t=0 far (Earth smallest), t=1 near. Stays on the Earth–Sgr A* line. */
  setSgrZoom(t: number): void {
    if (!this.galaxyOn) {
      this.clearSgrHold();
      return;
    }
    const { min, max } = this.zoomLimits();
    const u = Math.max(0, Math.min(1, t));
    this.sgrDist = max + u * (min - max);
    this.sgrHold = true;
    this.nadirHold = true;
    this.controls.enableZoom = true;
    this.fly = null;
    this.controls.enabled = true;
    this.updateSgrWorld();
    this.poseSgrLock();
  }

  sgrZoomT(): number {
    const { min, max } = this.zoomLimits();
    if (max <= min) return 0;
    return Math.max(0, Math.min(1, (max - this.sgrDist) / (max - min)));
  }

  /** t=0 ~1/500 of default (approximate actual), t=1 Earth-occulting size. */
  setSgrScale(t: number): void {
    this.sgrScale = Math.max(0, Math.min(1, t));
    this.syncLensScale();
  }

  sgrScaleT(): number {
    return this.sgrScale;
  }

  /** Debug/verification: Sgr A* world direction, marker world direction, and star-shell matrix at `date`. */
  skyProbe(date: Date): { sgr: number[]; marker: number[]; shell: number[] } {
    this.setSun(date);
    this.updateSgrWorld();
    this.galaxyDonut.updateMatrixWorld(true);
    const m = new THREE.Vector3().setFromMatrixPosition(this.galaxyDonut.matrixWorld).normalize();
    return { sgr: this.sgrWorld.toArray(), marker: m.toArray(), shell: this.starShell.matrixWorld.toArray() };
  }

  private updateSgrWorld(): void {
    this.starShell.updateMatrixWorld(true);
    this.sgrWorld.copy(this.sgrLocal).transformDirection(this.starShell.matrixWorld).normalize();
  }

  private poseSgrLock(): void {
    this.camera.position.copy(this.sgrWorld).multiplyScalar(-this.sgrDist);
    this.camera.up.copy(this.worldUp);
    this.camera.lookAt(0, 0, 0);
  }

  clearSgrHold(): void {
    if (this.sgrHold && this.fly) {
      this.fly = null;
      this.controls.enabled = true;
    }
    if (this.sgrHold) this.nadirHold = false;
    this.sgrHold = false;
    this.controls.enableZoom = true;
  }

  private startFly(to: THREE.Vector3): void {
    this.nadirHold = true;
    if (to.distanceToSquared(this.camera.position) < 1e-8) return;
    this.fly = {
      from: this.camera.position.clone(),
      to,
      t: 0,
    };
    this.controls.enabled = false;
  }

  updateDishLocks(locks: HoloLock[]): void {
    if (!this.dishLook) return;
    this.dishLook.locks = locks.map((l) => ({
      pos: new THREE.Vector3(...l.pos),
      role: l.role,
      strength: l.strength,
    }));
  }

  pickEarth(cssX: number, cssY: number): { lat: number; lon: number } | null {
    const rect = this.renderer.domElement.getBoundingClientRect();
    const ndc = new THREE.Vector2(
      ((cssX - rect.left) / rect.width) * 2 - 1,
      -((cssY - rect.top) / rect.height) * 2 + 1,
    );
    const ray = new THREE.Raycaster();
    ray.setFromCamera(ndc, this.camera);
    const o = ray.ray.origin;
    const d = ray.ray.direction;
    const a = d.dot(d);
    const b = 2 * o.dot(d);
    const c = o.dot(o) - 1;
    const disc = b * b - 4 * a * c;
    if (disc < 0) return null;
    const s = Math.sqrt(disc);
    let t = (-b - s) / (2 * a);
    if (t < 0) t = (-b + s) / (2 * a);
    if (t < 0) return null;
    const x = o.x + d.x * t;
    const y = o.y + d.y * t;
    const z = o.z + d.z * t;
    const ex = x;
    const ey = -z;
    const ez = y;
    const lat = (Math.atan2(ez, Math.hypot(ex, ey)) * 180) / Math.PI;
    const lon = (Math.atan2(ey, ex) * 180) / Math.PI;
    return { lat, lon };
  }

  setTrail(ecefKm: Float32Array | null): void {
    if (!ecefKm || ecefKm.length < 6) {
      this.trailHeld = false;
      this.trailLine.visible = false;
      return;
    }
    const total = ecefKm.length / 3;
    const arr = new Float32Array(total * 3);
    let n = 0;
    for (let i = 0; i < total; i++) {
      const ex = ecefKm[i * 3];
      const ey = ecefKm[i * 3 + 1];
      const ez = ecefKm[i * 3 + 2];
      /* SGP4 failures come back as (0,0,0); drawing them pulls the line through Earth's center. */
      if (ex === 0 && ey === 0 && ez === 0) continue;
      const [x, y, z] = ecefKmToScene(ex, ey, ez);
      arr[n * 3] = x;
      arr[n * 3 + 1] = y;
      arr[n * 3 + 2] = z;
      n++;
    }
    if (n < 2) {
      this.trailHeld = false;
      this.trailLine.visible = false;
      return;
    }
    this.trailGeo.setAttribute("position", new THREE.BufferAttribute(arr, 3));
    this.trailGeo.setDrawRange(0, n);
    this.trailGeo.computeBoundingSphere();
    this.trailHeld = true;
    this.applyTrailBright();
  }

  pick(cssX: number, cssY: number, sats: SatMeta[], visible: Record<LayerId, boolean>): number {
    const rect = this.renderer.domElement.getBoundingClientRect();
    const ndc = new THREE.Vector2(
      ((cssX - rect.left) / rect.width) * 2 - 1,
      -((cssY - rect.top) / rect.height) * 2 + 1,
    );
    const ray = new THREE.Raycaster();
    ray.setFromCamera(ndc, this.camera);
    const orig = ray.ray.origin;
    const dir = ray.ray.direction;
    let best = -1;
    let bestD = 0.03;
    const dist = this.camera.position.length();
    bestD *= dist * 0.45;
    for (let i = 0; i < this.satCount; i++) {
      if (!visible[sats[i].kind]) continue;
      const x = this.satScene[i * 3];
      const y = this.satScene[i * 3 + 1];
      const z = this.satScene[i * 3 + 2];
      const r = Math.hypot(x, y, z);
      if (r < 1.02) continue;
      const ox = x - orig.x;
      const oy = y - orig.y;
      const oz = z - orig.z;
      const t = ox * dir.x + oy * dir.y + oz * dir.z;
      if (t < 0) continue;
      const cx = orig.x + dir.x * t - x;
      const cy = orig.y + dir.y * t - y;
      const cz = orig.z + dir.z * t - z;
      const d = Math.hypot(cx, cy, cz);
      if (d < bestD) {
        bestD = d;
        best = i;
      }
    }
    return best;
  }

  satScenePos(i: number): [number, number, number] {
    return [this.satScene[i * 3], this.satScene[i * 3 + 1], this.satScene[i * 3 + 2]];
  }

  private async loadCoastlines(mesh: THREE.LineSegments): Promise<void> {
    try {
      const res = await fetch(publicUrl("data/coastline.bin"));
      if (!res.ok) return;
      const pos = new Float32Array(await res.arrayBuffer());
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      mesh.geometry.dispose();
      mesh.geometry = geo;
      this.applyCoastLook();
    } catch {
      /* keep the globe if the outline file is missing */
    }
  }

  setSun(date: Date): void {
    /* Always night on the globe. The Gaia shell is inertial: rotate by GMST so
       Earth-fixed scene axes keep the celestial sphere locked to the real sky. */
    this.starShell.rotation.y = -gmstRad(date);
  }

  /**
   * Google Earth-style grab: as you zoom in past a full-disk view, tilt from
   * looking at Earth's center toward the horizon so the frame is ground below
   * and sky above. Zooming out reverses it.
   */
  private applyHorizonGrab(): void {
    const d = this.camera.position.length();
    if (d < 1e-6) return;
    const { min, cover } = this.zoomLimits();
    const far = cover * 0.92;
    const near = min + 0.012;
    let t = 0;
    if (d <= near) t = 1;
    else if (d < far) {
      const u = (far - d) / (far - near);
      t = u * u * (3 - 2 * u);
    }
    this.controls.rotateSpeed = 0.6 * (1 - 0.42 * t);
    this.camera.up.copy(this.worldUp);
    if (t <= 0.001) {
      this.camera.lookAt(0, 0, 0);
      return;
    }
    this.nadir.copy(this.camera.position).multiplyScalar(1 / d);
    this.ahead.copy(this.worldUp).addScaledVector(this.nadir, -this.worldUp.dot(this.nadir));
    if (this.ahead.lengthSq() < 1e-8) {
      this.ahead.set(1, 0, 0).addScaledVector(this.nadir, -this.nadir.x);
      if (this.ahead.lengthSq() < 1e-8) this.ahead.set(0, 0, 1).addScaledVector(this.nadir, -this.nadir.z);
    }
    this.ahead.normalize();
    const limb = Math.asin(Math.min(0.999, 1 / d));
    const tilt = t * limb;
    this.lookDir.copy(this.nadir).multiplyScalar(-Math.cos(tilt)).addScaledVector(this.ahead, Math.sin(tilt));
    this.visualUp.copy(this.worldUp).lerp(this.nadir, t).normalize();
    this.camera.up.copy(this.visualUp);
    this.camera.lookAt(
      this.camera.position.x + this.lookDir.x,
      this.camera.position.y + this.lookDir.y,
      this.camera.position.z + this.lookDir.z,
    );
  }

  render(): void {
    const now = performance.now();
    const dt = Math.min(0.05, Math.max(0.001, (now - this.frameMs) / 1000));
    this.frameMs = now;
    this.controls.dampingFactor = 1 - Math.pow(1 - this.dampBase, dt * 60);
    this.camera.up.copy(this.worldUp);
    this.controls.target.set(0, 0, 0);
    if (this.fly) {
      this.fly.t = Math.min(1, this.fly.t + dt / 0.45);
      const u = 1 - (1 - this.fly.t) ** 3;
      this.camera.position.lerpVectors(this.fly.from, this.fly.to, u);
      const d0 = this.fly.from.length();
      const d1 = this.fly.to.length();
      this.camera.position.setLength(d0 + (d1 - d0) * u);
      this.camera.lookAt(0, 0, 0);
      if (this.fly.t >= 1) {
        this.fly = null;
        this.controls.enabled = true;
        this.controls.update();
      }
    } else if (!this.sgrHold) {
      this.controls.update();
    }
    if (this.sgrHold && !this.fly) {
      this.controls.update();
      const { min, max } = this.zoomLimits();
      this.sgrDist = THREE.MathUtils.clamp(this.camera.position.length(), min, max);
      this.updateSgrWorld();
      this.poseSgrLock();
    } else if (this.fly || this.nadirHold) {
      this.camera.up.copy(this.worldUp);
      this.camera.lookAt(0, 0, 0);
    } else {
      this.applyHorizonGrab();
    }
    const cam = this.camera.position;
    const t = now * 0.001;
    this.islMat.uniforms.uCam.value.copy(cam);
    this.feederMat.uniforms.uCam.value.copy(cam);
    this.pathMat.uniforms.uCam.value.copy(cam);
    this.coastMat.uniforms.uCam.value.copy(cam);
    this.shellMat.uniforms.uCam.value.copy(cam);
    this.shellHaloMat.uniforms.uCam.value.copy(cam);
    this.pulseGateways(t);
    /* Reduce Motion freezes the animated effects (strobe, mesh pulses, twinkle, shimmer) on one frame. */
    const tFx = this.reducedMotion ? 12.5 : t;
    this.strobeMat.uniforms.uTime.value = tFx;
    this.islMat.uniforms.uTime.value = tFx;
    this.satMat.uniforms.uTime.value = tFx;
    STAR_UNIFORMS.uTime.value = tFx;
    if (this.dishLook) this.poseHoloBeams(t);
    if (this.galaxyOn) {
      this.galaxyDonut.lookAt(cam);
      this.starShell.updateMatrixWorld(true);
      this.shellInv.copy(this.starShell.matrixWorld).invert();
      this.galaxyDonutMat.uniforms.uWorldToShell.value.setFromMatrix4(this.shellInv);
      this.galaxyDonutMat.uniforms.uTime.value = t;
      this.galaxyEquatorMat.uniforms.uTime.value = this.reducedMotion ? 0 : t;
    }
    this.renderer.render(this.scene, this.camera);
  }

  private poseHoloBeams(t: number): void {
    const look = this.dishLook;
    if (!look) return;
    const { origin, boresight, locks } = look;
    const pktCounts = [8, 6, 2];
    let pkt = 0;
    if (locks.length === 0) {
      const beamLen = raySphereForward(origin, boresight, CLOUD_R);
      pkt += poseHoloBeam(this.holoBeams[0], this.dummy, this.packets, boresight, beamLen, t, 0.7, pkt, 6, false);
      for (let i = 1; i < this.holoBeams.length; i++) hideHoloBeam(this.holoBeams[i]);
      this.packets.count = pkt;
      this.packets.instanceMatrix.needsUpdate = true;
      if (this.packets.instanceColor) this.packets.instanceColor.needsUpdate = true;
      return;
    }
    for (let i = 0; i < this.holoBeams.length; i++) {
      const slot = locks[i];
      const beam = this.holoBeams[i];
      if (!slot || slot.strength < 0.02) {
        hideHoloBeam(beam);
        continue;
      }
      const dir = slot.pos.clone().sub(origin);
      const beamLen = Math.max(0.035, dir.length());
      if (dir.lengthSq() < 1e-10) {
        hideHoloBeam(beam);
        continue;
      }
      dir.normalize();
      pkt += poseHoloBeam(
        beam,
        this.dummy,
        this.packets,
        dir,
        beamLen,
        t,
        slot.strength,
        pkt,
        pktCounts[i] ?? 0,
        true,
      );
    }
    this.packets.count = pkt;
    this.packets.instanceMatrix.needsUpdate = true;
    if (this.packets.instanceColor) this.packets.instanceColor.needsUpdate = true;
  }
}

function copyHoloLocks(look: {
  lock?: [number, number, number] | null;
  locks?: HoloLock[];
}): { pos: THREE.Vector3; role: DishLockRole; strength: number }[] {
  if (look.locks?.length) {
    return look.locks.map((l) => ({
      pos: new THREE.Vector3(...l.pos),
      role: l.role,
      strength: l.strength,
    }));
  }
  if (look.lock) {
    return [{ pos: new THREE.Vector3(...look.lock), role: "active", strength: 1 }];
  }
  return [];
}

function createHoloBeam(coneGeo: THREE.BufferGeometry, flow: number): HoloBeam {
  const coneMat = holoConeMat(0x7ee8ff, 0xffe08a, flow);
  const cone = new THREE.Mesh(coneGeo, coneMat);
  cone.frustumCulled = false;
  cone.visible = false;
  const rings: THREE.Mesh[] = [];
  for (let i = 0; i < 5; i++) rings.push(holoRing(0x9cefff));
  const mark = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.01, 0),
    new THREE.MeshBasicMaterial({
      color: 0x7ee8ff,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  const markWire = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.016, 0),
    new THREE.MeshBasicMaterial({
      color: 0xff3b4a,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      wireframe: true,
    }),
  );
  mark.visible = false;
  markWire.visible = false;
  return { cone, coneMat, rings, mark, markWire };
}

function hideHoloBeam(beam: HoloBeam): void {
  beam.cone.visible = false;
  beam.mark.visible = false;
  beam.markWire.visible = false;
  for (const ring of beam.rings) ring.visible = false;
}

function poseHoloBeam(
  beam: HoloBeam,
  dummy: THREE.Object3D,
  packets: THREE.InstancedMesh,
  dir: THREE.Vector3,
  beamLen: number,
  t: number,
  strength: number,
  pktFrom: number,
  pktN: number,
  atSat: boolean,
): number {
  const yAxis = new THREE.Vector3(0, 1, 0);
  const quat = new THREE.Quaternion().setFromUnitVectors(yAxis, dir);
  beam.cone.visible = true;
  beam.coneMat.uniforms.uOpacity.value = 0.9 * strength;
  beam.coneMat.uniforms.uTime.value = t;
  beam.cone.position.copy(dir).multiplyScalar(beamLen * 0.5);
  beam.cone.quaternion.copy(quat);
  const cone = holoConeScale(beamLen);
  beam.cone.scale.set(cone.radial, cone.length, cone.radial);
  const nUp = beam.rings.length;
  for (let i = 0; i < nUp; i++) {
    const u = (t * 0.22 + i / nUp) % 1;
    const dist = 0.012 + u * Math.max(0.02, beamLen - 0.02);
    const along = Math.min(1, dist / Math.max(beamLen, 1e-4));
    beam.rings[i].visible = true;
    placeRing(beam.rings[i], dir, quat, dist, holoRingRadius(beamLen, along), (1 - u) * 0.8 * strength);
  }
  if (atSat) {
    const at = dir.clone().multiplyScalar(beamLen);
    beam.mark.visible = true;
    beam.markWire.visible = true;
    beam.mark.position.copy(at);
    beam.markWire.position.copy(at);
    const pulse = 1 + 0.18 * Math.sin(t * 5);
    beam.mark.scale.setScalar(pulse * (0.72 + 0.28 * strength));
    beam.markWire.scale.setScalar((1.15 + 0.2 * Math.sin(t * 3.4 + 1.2)) * (0.72 + 0.28 * strength));
    (beam.mark.material as THREE.MeshBasicMaterial).opacity = 0.95 * strength;
    (beam.markWire.material as THREE.MeshBasicMaterial).opacity = 0.55 * strength;
    (beam.mark.material as THREE.MeshBasicMaterial).color.set(strength > 0.8 ? 0x7ee8ff : 0xffe08a);
  } else {
    beam.mark.visible = false;
    beam.markWire.visible = false;
  }
  const pktColor = new THREE.Color(strength > 0.8 ? 0xb9f4ff : 0xffe08a);
  for (let i = 0; i < pktN; i++) {
    const u = (t * 0.42 + i / Math.max(1, pktN)) % 1;
    const dist = 0.01 + u * Math.max(0.02, beamLen - 0.02);
    dummy.position.copy(dir).multiplyScalar(dist);
    dummy.quaternion.copy(quat);
    dummy.scale.setScalar(0.75 + 0.25 * strength);
    dummy.updateMatrix();
    packets.setMatrixAt(pktFrom + i, dummy.matrix);
    packets.setColorAt(pktFrom + i, pktColor);
  }
  return pktN;
}

/** Outer radius of the dense LEO shell (~600 km). */
const CLOUD_R = 1.094;

function raySphereForward(origin: THREE.Vector3, dir: THREE.Vector3, radius: number): number {
  const b = 2 * origin.dot(dir);
  const c = origin.lengthSq() - radius * radius;
  const disc = b * b - 4 * c;
  if (disc <= 0) return 0.086;
  const s = Math.sqrt(disc);
  const tFar = (-b + s) / 2;
  if (!Number.isFinite(tFar) || tFar < 0.03) return 0.086;
  return Math.min(tFar, 0.16);
}

function holoConeMat(core: number, tip: number, flow: number): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(core) },
      uTip: { value: new THREE.Color(tip) },
      uOpacity: { value: 0.9 },
      uFlow: { value: flow },
    },
    vertexShader: /* glsl */ `
      varying float vAlong;
      varying float vRad;
      void main() {
        vAlong = uv.y;
        vRad = length(position.xz);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      varying float vAlong;
      varying float vRad;
      uniform float uTime;
      uniform vec3 uColor;
      uniform vec3 uTip;
      uniform float uOpacity;
      uniform float uFlow;
      void main() {
        float scan = abs(fract(vAlong * 18.0 - uTime * 0.7 * uFlow) - 0.5);
        float rung = smoothstep(0.42, 0.5, 0.5 - scan);
        float edge = smoothstep(0.0, 0.55, vRad);
        float fade = 0.35 + 0.65 * (1.0 - abs(vAlong * 2.0 - 1.0));
        vec3 col = mix(uColor, uTip, vAlong);
        float a = (0.06 + rung * 0.6 + edge * 0.16) * fade * uOpacity;
        if (a < 0.01) discard;
        gl_FragColor = vec4(col, a);
      }
    `,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
  });
}

function holoRing(color: number): THREE.Mesh {
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.9, 1, 48),
    new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.7,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  ring.frustumCulled = false;
  return ring;
}

function placeRing(
  ring: THREE.Mesh,
  dir: THREE.Vector3,
  quat: THREE.Quaternion,
  dist: number,
  r: number,
  opacity: number,
): void {
  ring.position.copy(dir).multiplyScalar(dist);
  ring.quaternion.copy(quat);
  ring.scale.set(r, r, r);
  (ring.material as THREE.MeshBasicMaterial).opacity = opacity;
}

function setLinePositions(geo: THREE.BufferGeometry, xyz: Float32Array): void {
  geo.setAttribute("position", new THREE.BufferAttribute(xyz, 3));
  geo.setDrawRange(0, xyz.length / 3);
}

/**
 * NASA GSFC SVS 4851: equirectangular ICRF, RA=0 at image center, RA increases left, north up.
 * Sphere +Y = NCP. Sphere U = 0.5 − RA/360 so image-center RA=0 lands at +X.
 * Local: (cos δ cos α, sin δ, cos δ sin α). Yaw −GMST so a star transits when LST = RA.
 */
const SGR_A_RA = ((17 + 45 / 60 + 40.04 / 3600) / 24) * Math.PI * 2;
const SGR_A_DEC = (-(29 + 28.12 / 3600) * Math.PI) / 180;

function eqToLocal(ra: number, dec: number, radius: number): THREE.Vector3 {
  const x = Math.cos(dec) * Math.cos(ra);
  const y = Math.sin(dec);
  const z = Math.cos(dec) * Math.sin(ra);
  return new THREE.Vector3(x, y, z).multiplyScalar(radius);
}

function makeGalaxyOverlay(sgrDir: THREE.Vector3): {
  group: THREE.Group;
  equator: THREE.Mesh;
  equatorMat: THREE.ShaderMaterial;
  donut: THREE.Mesh;
  donutMat: THREE.ShaderMaterial;
} {
  const group = new THREE.Group();
  const dummy = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1);
  dummy.needsUpdate = true;
  const equatorMat = new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(0xffb14a) },
      uOpacity: { value: 0.92 },
      uTime: { value: 0 },
    },
    vertexShader: EQUATOR_VERT,
    fragmentShader: EQUATOR_FRAG,
    transparent: true,
    depthWrite: false,
    depthTest: true,
    side: THREE.BackSide,
    toneMapped: false,
  });
  const equator = new THREE.Mesh(new THREE.SphereGeometry(27.92, 96, 72), equatorMat);
  equator.frustumCulled = false;
  equator.renderOrder = -5;
  group.add(equator);

  const donutMat = new THREE.ShaderMaterial({
    uniforms: {
      uGaia: { value: dummy },
      uSgr: { value: sgrDir.clone().normalize() },
      uWorldToShell: { value: new THREE.Matrix3() },
      uTint: { value: new THREE.Color(1, 0.694, 0.29) },
      uGain: { value: 1 },
      uTime: { value: 0 },
      uBsh: { value: LENS_B_SH },
      uBph: { value: LENS_B_PH },
      uBph2: { value: LENS_B_PH2 },
    },
    vertexShader: LENS_VERT,
    fragmentShader: LENS_FRAG,
    transparent: true,
    depthWrite: false,
    depthTest: true,
    blending: THREE.NormalBlending,
    side: THREE.FrontSide,
    toneMapped: false,
  });
  const donut = new THREE.Mesh(new THREE.CircleGeometry(1, 128), donutMat);
  donut.position.copy(sgrDir).multiplyScalar(BH_DIST);
  donut.lookAt(0, 0, 0);
  donut.renderOrder = -4;
  donut.frustumCulled = false;
  group.add(donut);

  group.frustumCulled = false;
  return { group, equator, equatorMat, donut, donutMat };
}

/** Shared by the star shell's twinkle; Globe writes .value each frame. */
const STAR_UNIFORMS = { uScint: { value: 0 }, uTime: { value: 0 } };

function makeStarShell(onTex?: (tex: THREE.Texture) => void): THREE.Mesh {
  const mat = new THREE.MeshBasicMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    depthTest: false,
    fog: false,
    color: 0x000000,
  });
  /* Scintillate: bright texels twinkle on their own clocks. Off (uScint 0) is the plain map. */
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uScint = STAR_UNIFORMS.uScint;
    shader.uniforms.uTime = STAR_UNIFORMS.uTime;
    shader.fragmentShader = shader.fragmentShader
      .replace("void main() {", "uniform float uScint;\nuniform float uTime;\nvoid main() {")
      .replace(
        "#include <map_fragment>",
        `#include <map_fragment>
        #ifdef USE_MAP
        if (uScint > 0.001) {
          float lum = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));
          vec2 cell = floor(vMapUv * vec2(2048.0, 1024.0));
          float h = fract(sin(dot(cell, vec2(12.9898, 78.233))) * 43758.5453);
          float tw = 0.5 + 0.5 * sin(uTime * (1.6 + 4.5 * h) + h * 6.2831);
          float star = smoothstep(0.2, 0.55, lum);
          diffuseColor.rgb *= 1.0 + uScint * star * (tw * tw * 1.1 - 0.4);
        }
        #endif`,
      );
  };
  new THREE.TextureLoader().load(publicUrl("textures/gaia-starmap.jpg"), (tex) => {
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    tex.flipY = true;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    mat.map = tex;
    mat.color.setRGB(1.38, 1.34, 1.42);
    mat.needsUpdate = true;
    onTex?.(tex);
  });

  const mesh = new THREE.Mesh(new THREE.SphereGeometry(28, 96, 72), mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = -10;
  return mesh;
}
