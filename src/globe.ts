import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import type { DishLockRole } from "./dish-locks";
import { ecefKmToScene, holoConeScale, holoRingRadius, HOLO_CONE_BASE, HOLO_CONE_TOP, latLonToScene, nadirOrbitCamera } from "./math";
import { SKY_COLOR, type Gateway, type LayerId, type SatMeta, type SkyKind } from "./types";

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
  polar: 7.2,
  raising: 5.8,
  deorbit: 5.4,
};

const GW_LIVE_SIZE = SKY_SIZE.leo53 * 3;
const GW_PLAN_SIZE = GW_LIVE_SIZE * 0.75;
const GW_LIVE_RGB: [number, number, number] = [0.243, 0.878, 0.478];
const GW_PLAN_RGB: [number, number, number] = [0.09, 0.42, 0.235];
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
  varying float vAlpha;
  uniform vec3 uCam;
  uniform float uOpacity;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vec3 n = normalize(world.xyz);
    vec3 toCam = normalize(uCam - world.xyz);
    vAlpha = smoothstep(0.08, 0.5, dot(n, toCam)) * uOpacity;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const LINE_FRAG = /* glsl */ `
  varying float vAlpha;
  uniform vec3 uColor;
  void main() {
    if (vAlpha < 0.01) discard;
    gl_FragColor = vec4(uColor, vAlpha);
  }
`;

const SAT_VERT = /* glsl */ `
  attribute float aSize;
  attribute vec3 aColor;
  varying vec3 vColor;
  uniform float uScale;
  void main() {
    vColor = aColor;
    if (aSize < 0.2) {
      gl_PointSize = 0.0;
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      return;
    }
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = min(18.0, aSize * uScale / max(0.5, -mv.z));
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
    gl_FragColor = vec4(vColor, core + halo);
  }
`;

function lineMaterial(color: THREE.Color, opacity: number): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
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
}

export class Globe {
  readonly renderer: THREE.WebGLRenderer;
  readonly scene = new THREE.Scene();
  readonly camera: THREE.PerspectiveCamera;
  readonly controls: OrbitControls;

  private readonly earthMat: THREE.ShaderMaterial;
  private readonly satGeo: THREE.BufferGeometry;
  private readonly satMat: THREE.ShaderMaterial;
  private readonly islGeo: THREE.BufferGeometry;
  private readonly feederGeo: THREE.BufferGeometry;
  private readonly trailGeo: THREE.BufferGeometry;
  private readonly trailLine: THREE.Line;
  private readonly gwGeo: THREE.BufferGeometry;
  private readonly gwPoints: THREE.Points;
  private gwN = 0;
  private readonly gwKind = new Uint8Array(400);
  private readonly gwPhase = new Float32Array(400);
  private readonly islMat: THREE.ShaderMaterial;
  private readonly feederMat: THREE.ShaderMaterial;
  private readonly pathMat: THREE.ShaderMaterial;
  private readonly pathGeo: THREE.BufferGeometry;
  private readonly userMesh: THREE.InstancedMesh;
  private readonly coastMat: THREE.ShaderMaterial;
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
  private readonly worldUp = new THREE.Vector3(0, 1, 0);
  private readonly nadir = new THREE.Vector3();
  private readonly ahead = new THREE.Vector3();
  private readonly lookDir = new THREE.Vector3();
  private readonly visualUp = new THREE.Vector3();

  constructor(canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: "high-performance",
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight, false);
    this.renderer.setClearColor(0x050506, 1);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;

    this.camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.008, 80);
    this.camera.up.set(0, 1, 0);
    this.camera.position.set(0.2, 0.45, 1);

    this.controls = new OrbitControls(this.camera, canvas);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.08;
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
    });
    this.applyZoomLimits(true);

    const night = new THREE.TextureLoader().load("/textures/earth-night.jpg");
    night.colorSpace = THREE.SRGBColorSpace;
    night.anisotropy = 8;

    this.earthMat = new THREE.ShaderMaterial({
      uniforms: {
        uNight: { value: night },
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
        varying vec3 vWorldN;
        varying vec3 vWorld;
        varying vec2 vUv;
        void main() {
          vec3 n = normalize(vWorldN);
          vec3 lights = texture2D(uNight, vUv).rgb;
          vec3 color = lights * 0.95;
          vec3 v = normalize(cameraPosition - vWorld);
          float fres = pow(clamp(1.0 - abs(dot(n, v)), 0.0, 1.0), 3.2);
          color += vec3(0.022, 0.032, 0.055) * fres;
          gl_FragColor = vec4(color, 1.0);
        }
      `,
    });

    const earth = new THREE.Mesh(new THREE.SphereGeometry(1, 96, 96), this.earthMat);
    this.scene.add(earth);

    this.coastMat = new THREE.ShaderMaterial({
      uniforms: {
        uCam: { value: new THREE.Vector3() },
        uColor: { value: new THREE.Color(0xffffff) },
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
          vAlpha = smoothstep(-0.05, 0.12, dot(n, toCam)) * uOpacity;
          gl_Position = projectionMatrix * viewMatrix * world;
        }
      `,
      fragmentShader: LINE_FRAG,
      transparent: true,
      depthWrite: false,
      depthTest: true,
      blending: THREE.NormalBlending,
    });
    const coast = new THREE.LineSegments(new THREE.BufferGeometry(), this.coastMat);
    coast.frustumCulled = false;
    coast.renderOrder = 2;
    this.scene.add(coast);
    void this.loadCoastlines(coast);

    this.atmoMat = new THREE.ShaderMaterial({
      uniforms: {},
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
        varying vec3 vN;
        varying vec3 vView;
        void main() {
          vec3 n = normalize(vN);
          vec3 v = normalize(vView);
          float fres = pow(1.0 - abs(dot(n, v)), 2.6);
          gl_FragColor = vec4(0.16, 0.28, 0.62, fres * 0.34);
        }
      `,
      side: THREE.BackSide,
      transparent: true,
      depthWrite: false,
    });
    const atmo = new THREE.Mesh(new THREE.SphereGeometry(1.028, 64, 64), this.atmoMat);
    this.scene.add(atmo);

    this.scene.add(makeStars());

    this.satGeo = new THREE.BufferGeometry();
    this.satGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(3), 3));
    this.satGeo.setAttribute("aColor", new THREE.BufferAttribute(new Float32Array(3), 3));
    this.satGeo.setAttribute("aSize", new THREE.BufferAttribute(new Float32Array(1), 1));
    this.satMat = new THREE.ShaderMaterial({
      uniforms: { uScale: { value: 1 } },
      vertexShader: SAT_VERT,
      fragmentShader: SAT_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const satPoints = new THREE.Points(this.satGeo, this.satMat);
    satPoints.frustumCulled = false;
    this.scene.add(satPoints);

    this.islMat = lineMaterial(new THREE.Color(0xe0b43a), 0.26);
    this.feederMat = lineMaterial(new THREE.Color(0x2ee0c8), 0.82);
    this.pathMat = lineMaterial(new THREE.Color(0xfff1a8), 0.95);
    this.islGeo = new THREE.BufferGeometry();
    this.feederGeo = new THREE.BufferGeometry();
    this.pathGeo = new THREE.BufferGeometry();
    const isl = new THREE.LineSegments(this.islGeo, this.islMat);
    const feeder = new THREE.LineSegments(this.feederGeo, this.feederMat);
    const path = new THREE.LineSegments(this.pathGeo, this.pathMat);
    isl.frustumCulled = false;
    feeder.frustumCulled = false;
    path.frustumCulled = false;
    path.renderOrder = 3;
    this.scene.add(isl, feeder, path);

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
    this.trailLine = new THREE.Line(
      this.trailGeo,
      new THREE.LineBasicMaterial({
        color: 0x8af0ff,
        transparent: true,
        opacity: 0.92,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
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
  }

  resize(): void {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.camera.aspect = w / h || 1;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
    this.applyZoomLimits(false);
  }

  /** Full-disk distance for the short viewport edge. */
  private coverDistance(): number {
    const vFov = (this.camera.fov * Math.PI) / 180;
    const hFov = 2 * Math.atan(Math.tan(vFov / 2) * Math.max(this.camera.aspect, 0.05));
    return 1.02 / Math.tan(Math.min(vFov, hFov) / 2);
  }

  private zoomLimits(): { min: number; max: number; cover: number } {
    const cover = this.coverDistance();
    return { min: 1.048, max: Math.max(cover * 1.55, 3.4), cover };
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
  }

  setTracking(on: boolean): void {
    if (this.tracking === on) return;
    this.tracking = on;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, on ? 1.25 : 2));
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.renderer.setSize(w, h, false);
  }

  allocateSats(count: number): void {
    this.satCount = count;
    this.satScene = new Float32Array(count * 3);
    this.satGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(count * 3), 3));
    this.satGeo.setAttribute("aColor", new THREE.BufferAttribute(new Float32Array(count * 3), 3));
    this.satGeo.setAttribute("aSize", new THREE.BufferAttribute(new Float32Array(count), 1));
    this.satGeo.setDrawRange(0, count);
  }

  setSatellites(
    ecefKm: Float32Array,
    sats: SatMeta[],
    visible: Record<LayerId, boolean>,
  ): void {
    const pos = this.satGeo.getAttribute("position") as THREE.BufferAttribute;
    const col = this.satGeo.getAttribute("aColor") as THREE.BufferAttribute;
    const size = this.satGeo.getAttribute("aSize") as THREE.BufferAttribute;
    const n = Math.min(sats.length, this.satCount);
    for (let i = 0; i < n; i++) {
      const [x, y, z] = ecefKmToScene(ecefKm[i * 3], ecefKm[i * 3 + 1], ecefKm[i * 3 + 2]);
      this.satScene[i * 3] = x;
      this.satScene[i * 3 + 1] = y;
      this.satScene[i * 3 + 2] = z;
      pos.setXYZ(i, x, y, z);
      const kind = sats[i].kind;
      const on = visible[kind] && (x !== 0 || y !== 0 || z !== 0) && Math.hypot(x, y, z) > 1.02;
      const rgb = SKY_COLOR[kind];
      col.setXYZ(i, rgb[0], rgb[1], rgb[2]);
      size.setX(i, on ? SKY_SIZE[kind] : 0);
    }
    pos.needsUpdate = true;
    col.needsUpdate = true;
    size.needsUpdate = true;
  }

  setGateways(gateways: Gateway[], visible: Record<LayerId, boolean>): void {
    const n = Math.min(gateways.length, 400);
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
      if (kind === 3) {
        const u = 0.5 + 0.5 * Math.sin(t * 5.8 + ph);
        col.setXYZ(
          i,
          GW_AMBER_RGB[0] + (GW_TEAL_RGB[0] - GW_AMBER_RGB[0]) * u,
          GW_AMBER_RGB[1] + (GW_TEAL_RGB[1] - GW_AMBER_RGB[1]) * u,
          GW_AMBER_RGB[2] + (GW_TEAL_RGB[2] - GW_AMBER_RGB[2]) * u,
        );
        size.setX(i, GW_LIVE_SIZE * (0.72 + 0.5 * twinkle));
      } else if (kind === 1) {
        const b = 0.72 + 0.4 * twinkle;
        col.setXYZ(i, GW_LIVE_RGB[0] * b, GW_LIVE_RGB[1] * b, GW_LIVE_RGB[2] * b);
        size.setX(i, GW_LIVE_SIZE * (0.78 + 0.34 * twinkle));
      } else {
        const b = 0.7 + 0.35 * twinkle;
        col.setXYZ(i, GW_PLAN_RGB[0] * b, GW_PLAN_RGB[1] * b, GW_PLAN_RGB[2] * b);
        size.setX(i, GW_PLAN_SIZE * (0.8 + 0.3 * twinkle));
      }
    }
    col.needsUpdate = true;
    size.needsUpdate = true;
  }

  setLines(isl: Float32Array, feeder: Float32Array, showIsl: boolean, showFeeder: boolean): void {
    setLinePositions(this.islGeo, isl);
    setLinePositions(this.feederGeo, feeder);
    this.islGeo.computeBoundingSphere();
    this.feederGeo.computeBoundingSphere();
    this.islMat.uniforms.uOpacity.value = showIsl ? 0.26 : 0;
    this.feederMat.uniforms.uOpacity.value = showFeeder ? 0.78 : 0;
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
    this.pathMat.uniforms.uOpacity.value = line.length >= 6 ? 0.95 : 0;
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
    const { min, max } = this.zoomLimits();
    const [x, y, z] = nadirOrbitCamera({
      location: [origin.x, origin.y, origin.z],
      camera: [this.camera.position.x, this.camera.position.y, this.camera.position.z],
      minDist: min,
      maxDist: max,
    });
    this.nadirHold = true;
    if (x === this.camera.position.x && y === this.camera.position.y && z === this.camera.position.z) {
      return;
    }
    this.fly = {
      from: this.camera.position.clone(),
      to: new THREE.Vector3(x, y, z),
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
      this.trailLine.visible = false;
      return;
    }
    const n = ecefKm.length / 3;
    const arr = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const [x, y, z] = ecefKmToScene(ecefKm[i * 3], ecefKm[i * 3 + 1], ecefKm[i * 3 + 2]);
      arr[i * 3] = x;
      arr[i * 3 + 1] = y;
      arr[i * 3 + 2] = z;
    }
    this.trailGeo.setAttribute("position", new THREE.BufferAttribute(arr, 3));
    this.trailGeo.setDrawRange(0, n);
    this.trailGeo.computeBoundingSphere();
    this.trailLine.visible = true;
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
      const res = await fetch("/data/coastline.bin");
      if (!res.ok) return;
      const pos = new Float32Array(await res.arrayBuffer());
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      mesh.geometry.dispose();
      mesh.geometry = geo;
    } catch {
      /* keep the globe if the outline file is missing */
    }
  }

  setSun(_date: Date): void {
    /* Always night: city lights are global, no terminator. */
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
    this.camera.up.copy(this.worldUp);
    this.controls.target.set(0, 0, 0);
    if (this.fly) {
      this.fly.t = Math.min(1, this.fly.t + 0.036);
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
    } else {
      this.controls.update();
    }
    if (this.fly || this.nadirHold) {
      this.camera.up.copy(this.worldUp);
      this.camera.lookAt(0, 0, 0);
    } else {
      this.applyHorizonGrab();
    }
    const cam = this.camera.position;
    this.islMat.uniforms.uCam.value.copy(cam);
    this.feederMat.uniforms.uCam.value.copy(cam);
    this.pathMat.uniforms.uCam.value.copy(cam);
    this.coastMat.uniforms.uCam.value.copy(cam);
    this.satMat.uniforms.uScale.value = this.renderer.getSize(this.size2).y * 0.0011;
    const t = performance.now() * 0.001;
    this.pulseGateways(t);
    if (this.dishLook) this.poseHoloBeams(t);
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

function makeStars(): THREE.Points {
  const n = 3500;
  const pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const z = Math.random() * 2 - 1;
    const a = Math.random() * Math.PI * 2;
    const r = Math.sqrt(1 - z * z);
    const R = 18 + Math.random() * 10;
    pos[i * 3] = r * Math.cos(a) * R;
    pos[i * 3 + 1] = z * R;
    pos[i * 3 + 2] = r * Math.sin(a) * R;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  return new THREE.Points(
    geo,
    new THREE.PointsMaterial({
      color: 0xb9c2d0,
      size: 0.035,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.7,
      depthWrite: false,
    }),
  );
}
