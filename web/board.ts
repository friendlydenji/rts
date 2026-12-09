import type { Placement } from "../src/settlement";
import { Vegetation, cropGeometry, seedbedMaterial } from "./vegetation";
import { Landscape } from "./landscape";
import { Glide, traveled, type Pt } from "./glide";
import { convoyLoad, isCrowd, layout, signature } from "./formation";
import { buildCrowd, FIGURE_SCALE, type Crowd } from "./crowd";
import { actorsReady, loadActors } from "./actors";
import {
  box,
  colors,
  cone,
  figure as figureModel,
  flagParts,
  paint,
  sphere,
  trunk,
} from "./shapes";
import { UnitLayer, type UnitSpec } from "./units";
import * as T from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { seasonAt, random, xy, type World } from "../src/world";
import type { Snapshot } from "../src/sim";

// A formation drawn on the map. Its position is animated every frame; the
// snapshot only says where the server thinks it is.
type Mover = {
  glide: Glide;
  group: T.Group;
  body: T.Group;
  look: string;
  at: number;
  route: readonly number[];
  live: boolean;
  own: boolean;
  crowd?: Crowd;
  movedAt: number;
  speed: number;
};
export class Board {
  scene = new T.Scene();
  camera = new T.PerspectiveCamera(36, 1, 0.1, 3500);
  renderer: T.WebGLRenderer;
  controls: OrbitControls;
  ground = new T.Group();
  pieces = new T.Group();
  movers = new T.Group();
  private units!: UnitLayer;
  private fieldQueue: { key: number; matrix: T.Matrix4 }[] = [];
  marker = new T.Group();
  landscape!: Landscape;
  private woodland?: Vegetation;
  private readonly meadow: T.Texture;
  private readonly canopy: T.Texture;
  private winter = false;
  private pieceKey = "";
  private markerKey = "";
  private crops = new Map<number, T.BufferGeometry>();
  private soil = seedbedMaterial();
  private bed = new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
  private cropMaterial = new T.MeshBasicMaterial({
    vertexColors: true,
    side: T.DoubleSide,
  });
  private batchMaterial = new T.MeshLambertMaterial({ color: 0xffffff });
  private sunlight!: T.DirectionalLight;
  private picked?: T.Vector3;
  private pickedAt = -1;
  map!: World;
  ray = new T.Raycaster();
  point = new T.Vector2();
  selected = -1;
  materials = new Map<string, T.Material>();
  snap?: Snapshot;
  private dirty = true;
  private counters = {
    updates: 0,
    updateMs: 0,
    rebuilds: 0,
    rebuildMs: 0,
    frames: 0,
    renderMs: 0,
    glides: 0,
  };
  private lastMode = "";
  private glides = new Map<string, Mover>();
  private rings = new Map<string, T.Line>();
  private trails = new Map<string, T.Line>();
  private frameAt = performance.now();
  private shadowAt = 0;
  private wasMoving = false;
  private lastTime = -1;
  private commandPosition = new T.Vector3();
  private key = "";
  private drag?: {
    id: number;
    button: number;
    x: number;
    y: number;
    pan: boolean;
    moved: boolean;
    shift: boolean;
  };
  private lastClick?: { x: number; y: number; time: number };
  private clickTimer?: number;
  private strategy?: { camera: T.Vector3; target: T.Vector3 };
  private selection = new T.Group();
  private preview = new T.Group();
  private previewMaterials: T.Material[] = [];
  private highlights: string[] = [];
  private highlightTown?: number;
  private selectionKey = "";
  private orderPoint?: number;
  private elevation = 0;
  private selectionBox = document.createElement("div");
  onLeft: (at: number, unit: string | undefined, shift: boolean) => void =
    () => {};
  onRight: (at: number | undefined, enemy: string | undefined) => void =
    () => {};
  onBox: (units: string[], towns: number[], shift: boolean) => void = () => {};
  onHover: (at: number | undefined) => void = () => {};
  placing = false;
  constructor(public el: HTMLElement) {
    this.renderer = new T.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: "high-performance",
    });
    this.units = new UnitLayer(this.batchMaterial);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = T.PCFShadowMap;
    this.renderer.shadowMap.autoUpdate = false;
    const loader = new T.TextureLoader();
    const loaded = () => {
      this.dirty = true;
    };
    this.meadow = loader.load("/vegetation/meadow.webp", loaded);
    this.meadow.wrapS = this.meadow.wrapT = T.RepeatWrapping;
    this.meadow.anisotropy = Math.min(
      4,
      this.renderer.capabilities.getMaxAnisotropy(),
    );
    this.canopy = loader.load("/vegetation/canopy.webp", loaded);
    this.canopy.colorSpace = T.SRGBColorSpace;
    const cereal = loader.load("/vegetation/cereal.webp", loaded);
    cereal.colorSpace = T.SRGBColorSpace;
    this.cropMaterial.map = cereal;
    this.cropMaterial.alphaTest = 0.54;
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 1.35));
    this.renderer.setClearColor(0x102525);
    this.renderer.toneMapping = T.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.02;
    void loadActors().then((ok) => {
      if (ok) this.syncMovers(this.snap);
    });
    el.append(this.renderer.domElement);
    this.scene.fog = new T.FogExp2(0x132b2b, 0.00045);
    this.scene.add(new T.HemisphereLight(0xffefd4, 0x496678, 1.65));
    const sun = new T.DirectionalLight(0xffedce, 2.15);
    sun.position.set(-12, 21, 8);
    sun.castShadow = true;
    this.sunlight = sun;
    this.scene.add(sun.target);
    Object.assign(sun.shadow.camera, {
      left: -23,
      right: 23,
      top: 23,
      bottom: -23,
      far: 65,
    });
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.normalBias = 0.025;
    this.scene.add(
      sun,
      this.ground,
      this.pieces,
      this.movers,
      this.units.group,
      this.marker,
      this.selection,
      this.preview,
    );
    this.selectionBox.className = "selection-box";
    el.append(this.selectionBox);
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    const restRatio = this.renderer.getPixelRatio();
    let lastMotion = -Infinity,
      previousFrameDrew = false,
      previousFrame = performance.now();
    let motionStarted = -Infinity,
      movingRatio = restRatio;
    this.controls.addEventListener("change", () => {
      const now = performance.now();
      if (now - lastMotion > 260) motionStarted = now;
      lastMotion = now;
      this.dirty = true;
    });
    this.controls.enableDamping = true;
    this.controls.zoomSpeed = 1.35;
    this.controls.minDistance = this.nearLimit();
    this.controls.maxDistance = 3500;
    this.controls.maxPolarAngle = Math.PI * 0.46;
    this.controls.mouseButtons = {
      LEFT: null as unknown as T.MOUSE,
      MIDDLE: null as unknown as T.MOUSE,
      RIGHT: null as unknown as T.MOUSE,
    };
    this.camera.position.set(25, 32, 35);
    this.controls.target.set(0, 0, 0);
    const canvas = this.renderer.domElement;
    canvas.addEventListener("contextmenu", (e) => e.preventDefault());
    canvas.addEventListener(
      "wheel",
      (e) => {
        if (this.lastMode || !this.map) return;
        e.preventDefault();
        e.stopImmediatePropagation();
        const anchor = this.rayAt(e.clientX, e.clientY);
        const angle = this.camera.position
          .clone()
          .sub(this.controls.target)
          .normalize();
        const old = this.controls.getDistance(),
          limit = this.mapLimit(angle);
        const delta =
          e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 180 : 1);
        const distance = T.MathUtils.clamp(
          old * Math.exp(delta * 0.0015),
          this.nearLimit(),
          limit,
        );
        this.camera.position
          .copy(this.controls.target)
          .addScaledVector(angle, distance);
        const blend = T.MathUtils.smoothstep(distance / limit, 0.67, 1);
        if (anchor && distance < limit) {
          const next = this.planeAt(e.clientX, e.clientY, anchor.y);
          if (next) this.translate(anchor.sub(next).multiplyScalar(1 - blend));
        }
        if (distance > old && blend > 0) {
          const oldBlend = T.MathUtils.smoothstep(old / limit, 0.67, 1);
          this.translate(
            this.controls.target
              .clone()
              .multiplyScalar(
                -(blend - oldBlend) / Math.max(0.001, 1 - oldBlend),
              ),
          );
        }
        if (distance >= limit)
          this.translate(this.controls.target.clone().negate());
        this.dirty = true;
      },
      { capture: true, passive: false },
    );
    canvas.addEventListener(
      "pointerdown",
      (e) => {
        if (e.pointerType !== "mouse" || e.button > 2) return;
        const now = performance.now(),
          previous = this.lastClick;
        const double =
          e.button === 0 &&
          !e.altKey &&
          !this.placing &&
          previous &&
          now - previous.time <= 300 &&
          Math.hypot(e.clientX - previous.x, e.clientY - previous.y) <= 6;
        if (double) {
          window.clearTimeout(this.clickTimer);
          this.lastClick = undefined;
        }
        if (e.altKey && e.button === 0)
          this.controls.mouseButtons.LEFT = T.MOUSE.ROTATE;
        this.drag = {
          id: e.pointerId,
          button: e.button,
          x: e.clientX,
          y: e.clientY,
          pan: e.button === 1 || Boolean(double),
          moved: false,
          shift: e.shiftKey,
        };
        canvas.setPointerCapture(e.pointerId);
      },
      true,
    );
    canvas.addEventListener("pointermove", (e) => {
      const g = this.drag;
      if (!g) {
        if (this.placing) this.onHover(this.at(e.clientX, e.clientY));
        return;
      }
      if (g.id !== e.pointerId) return;
      if (!g.moved && Math.hypot(e.clientX - g.x, e.clientY - g.y) <= 6) return;
      g.moved = true;
      if (g.pan && !this.lastMode) {
        const from = this.planeAt(g.x, g.y, this.controls.target.y);
        const to = this.planeAt(e.clientX, e.clientY, this.controls.target.y);
        if (from && to) this.translate(from.sub(to));
        g.x = e.clientX;
        g.y = e.clientY;
      } else if (
        g.button === 0 &&
        !e.altKey &&
        !this.placing &&
        !this.lastMode
      ) {
        const r = canvas.getBoundingClientRect(),
          style = this.selectionBox.style;
        style.display = "block";
        style.left = Math.min(g.x, e.clientX) - r.left + "px";
        style.top = Math.min(g.y, e.clientY) - r.top + "px";
        style.width = Math.abs(g.x - e.clientX) + "px";
        style.height = Math.abs(g.y - e.clientY) + "px";
      }
    });
    canvas.addEventListener("pointerup", (e) => {
      const g = this.drag;
      if (!g || e.pointerId !== g.id) return;
      this.drag = undefined;
      this.selectionBox.style.display = "none";
      const rotating = this.controls.mouseButtons.LEFT === T.MOUSE.ROTATE;
      this.controls.mouseButtons.LEFT = null as unknown as T.MOUSE;
      if (g.pan) {
        if (!g.moved && g.button === 0) {
          const p = this.rayAt(e.clientX, e.clientY);
          if (p) this.translate(p.sub(this.controls.target));
        }
        return;
      }
      if (rotating || g.button === 1) return;
      if (g.moved) {
        if (g.button === 0 && !this.placing && !this.lastMode)
          this.boxSelect(g.x, g.y, e.clientX, e.clientY, g.shift);
        return;
      }
      const x = e.clientX,
        y = e.clientY,
        at = this.at(x, y);
      if (g.button === 2) {
        this.onRight(at, this.hit(x, y, true));
        return;
      }
      if (at === undefined) return;
      const click = () => {
        this.lastClick = undefined;
        this.onLeft(at, this.hit(x, y), g.shift);
      };
      if (this.placing || this.lastMode || g.shift || !this.snap?.active)
        click();
      else {
        if (this.lastClick) {
          window.clearTimeout(this.clickTimer);
          this.onLeft(
            this.at(this.lastClick.x, this.lastClick.y) ?? at,
            this.hit(this.lastClick.x, this.lastClick.y),
            false,
          );
        }
        this.lastClick = { x, y, time: performance.now() };
        this.clickTimer = window.setTimeout(click, 300);
      }
    });
    canvas.addEventListener("pointercancel", () => this.cancelGesture());
    canvas.addEventListener("lostpointercapture", () => {
      if (this.drag) this.cancelGesture();
    });
    canvas.addEventListener("pointerleave", () => {
      if (this.placing && !this.drag) this.onHover(undefined);
    });
    new ResizeObserver(() => {
      this.camera.aspect = el.clientWidth / el.clientHeight;
      this.camera.updateProjectionMatrix();
      this.dirty = true;
      this.renderer.setSize(el.clientWidth, el.clientHeight);
      if (this.map && !this.lastMode) {
        const angle = this.camera.position
          .clone()
          .sub(this.controls.target)
          .normalize();
        if (this.controls.getDistance() > this.mapLimit(angle) * 0.98)
          this.overview();
      }
    }).observe(el);
    const draw = () => {
      this.controls.update();
      const now = performance.now();
      this.glideFrame(now);
      if (this.units.step(now)) {
        this.dirty = true;
        this.renderer.shadowMap.needsUpdate = true;
      }
      const frameTime = now - previousFrame;
      // Measure a frame that drew during this gesture. A late wheel event by itself
      // says nothing about how expensive the previous draw was.
      if (now - lastMotion > 260) movingRatio = restRatio;
      else if (
        previousFrameDrew &&
        previousFrame >= motionStarted &&
        frameTime > 32
      ) {
        movingRatio = Math.min(movingRatio, frameTime > 65 ? 0.55 : 0.77);
      }
      previousFrame = now;
      previousFrameDrew = false;
      if (this.renderer.getPixelRatio() !== movingRatio) {
        this.renderer.setPixelRatio(movingRatio);
        this.dirty = true;
      }
      if (this.dirty) {
        previousFrameDrew = true;
        this.counters.frames++;
        this.dirty = false;
        this.landscape?.detail(this.controls.getDistance());
        const pending = this.woodland?.update(this.camera, this.winter);
        const drawStart = performance.now();
        this.renderer.render(this.scene, this.camera);
        this.counters.renderMs += performance.now() - drawStart;
        this.onCameraDraw?.();
        if (pending) this.dirty = true;
      }
      requestAnimationFrame(draw);
    };
    draw();
  }
  mat(c: string) {
    let m = this.materials.get(c);
    if (!m) {
      m = paint(c);
      this.materials.set(c, m);
    }
    return m;
  }
  shape(
    parent: T.Object3D,
    geo: T.BufferGeometry,
    c: string,
    x: number,
    y: number,
    z: number,
    sx: number,
    sy: number,
    sz: number,
  ) {
    const o = new T.Mesh(geo, this.mat(c));
    o.position.set(x, y, z);
    o.scale.set(sx, sy, sz);
    o.castShadow = true;
    parent.add(o);
    return o;
  }
  pos(at: number) {
    const v = xy(at);
    return this.landscape.point(v.x, v.z);
  }
  setMap(w: World) {
    const key = w.seed + w.template + w.size;
    if (this.key === key) return;
    this.key = key;
    this.map = w;
    this.elevation = 0;
    for (const height of w.tiles.elevation)
      this.elevation = Math.max(this.elevation, height);
    this.overview();
    this.landscape?.dispose();
    this.woodland?.dispose();
    this.markerKey = this.pieceKey = this.selectionKey = "";
    this.units.clear();
    for (const obj of this.ground.children)
      if (obj instanceof T.InstancedMesh) obj.dispose();
    this.ground.clear();
    this.picked = undefined;
    this.pickedAt = -1;
    this.landscape = new Landscape(w, this.meadow);
    this.woodland = new Vegetation(this.landscape, this.canopy);
    this.ground.add(this.woodland.group);
    this.renderer.shadowMap.needsUpdate = true;
    this.ground.add(this.landscape.mesh);
    const decor: { geo: T.BufferGeometry; c: string; m: T.Matrix4 }[] = [],
      d = new T.Object3D(),
      rng = random(w.seed + 3571);
    const add = (
      geo: T.BufferGeometry,
      c: string,
      x: number,
      y: number,
      z: number,
      sx: number,
      sy: number,
      sz: number,
      rot = 0,
    ) => {
      d.position.set(x, y, z);
      d.rotation.set(0, rot, 0);
      d.scale.set(sx, sy, sz);
      d.updateMatrix();
      decor.push({ geo, c, m: d.matrix.clone() });
    };
    for (let i = 0; i < w.tiles.length; i++) {
      const { x, z } = xy(i);
      if (x >= w.size) continue;
      const ground = w.tiles.ground(i);
      if (
        ground !== "bridge" &&
        !(ground === "rock" && w.sites.some((site) => site.stone === i))
      )
        continue;
      const center = this.landscape.point(x, z),
        X = center.x,
        Z = center.z,
        h = center.y;
      if (ground === "rock")
        for (let j = 0; j < 3; j++)
          add(
            sphere,
            "#839186",
            X + (rng() - 0.5) * 0.7,
            h + 0.1,
            Z + (rng() - 0.5) * 0.7,
            0.2 + rng() * 0.16,
            0.22,
            0.27,
            rng() * 6,
          );
      if (ground === "bridge") {
        const start = this.landscape.point(x - 0.5, z),
          end = this.landscape.point(x + 0.5, z);
        const delta = end.clone().sub(start),
          len = Math.hypot(delta.x, delta.z),
          angle = -Math.atan2(delta.z, delta.x);
        for (let j = 0; j < 6; j++) {
          const q = start.clone().lerp(end, (j + 0.5) / 6);
          add(box, "#9a7956", q.x, 0.21, q.z, len / 6, 0.095, 0.53, angle);
        }
        for (const side of [-0.25, 0.25])
          add(
            box,
            "#715843",
            (start.x + end.x) / 2 + Math.sin(angle) * side,
            0.36,
            (start.z + end.z) / 2 + Math.cos(angle) * side,
            len,
            0.055,
            0.045,
            angle,
          );
      }
    }
    const groups = new Map<string, typeof decor>();
    for (const o of decor) {
      const key = o.geo.uuid + o.c;
      const g = groups.get(key) ?? [];
      if (!groups.has(key)) groups.set(key, g);
      g.push(o);
    }
    for (const g of groups.values()) {
      const m = new T.InstancedMesh(g[0].geo, this.mat(g[0].c), g.length);
      g.forEach((v, i) => m.setMatrixAt(i, v.m));
      m.castShadow = true;
      m.receiveShadow = true;
      this.ground.add(m);
    }
    const castle = this.pos(w.capital);
    this.hut(this.ground, castle, "#d4b983", "Capital");
  }
  city(home: number, housing: boolean, walls: boolean, population: number) {
    if (!housing) return;
    const origin = xy(home);
    const ground = (x: number, z: number) =>
      this.landscape.point(origin.x + x, origin.z + z);
    const feature = (
      x: number,
      z: number,
      color: string,
      width: number,
      height: number,
      depth: number,
      geo: T.BufferGeometry = box,
    ) => {
      const p = ground(x, z);
      return this.shape(
        this.pieces,
        geo,
        color,
        p.x,
        p.y + height / 2,
        p.z,
        width,
        height,
        depth,
      );
    };
    for (let i = -7; i <= 7; i++) {
      feature(0, i, "#a69b7b", 0.86, 0.04, 1.05);
      if (i !== 0) feature(i, 0, "#ac9e7b", 1.05, 0.04, 0.8);
    }
    const homes = Math.min(24, 8 + Math.floor(population / 12));
    for (let i = 0; i < homes; i++) {
      const x = -2 - (i % 4) * 1.35,
        z = -5.6 + Math.floor(i / 4) * 2.28;
      const p = ground(x, z);
      this.hut(this.pieces, p, i % 3 === 0 ? "#774334" : "#ad664c", "House");
    }
    for (const x of [2.2, 4, 5.8])
      for (const z of [-4, -2.3]) {
        this.field(origin.x + x, origin.z + z, 2, false, 1.35, 1.14);
      }
    if (!walls) return;
    const rock = "#c1b5a0",
      cap = "#80786b";
    for (let i = -7; i <= 7; i++) {
      for (const x of [-7.5, 7.5]) {
        feature(x, i, rock, 0.53, 1.15, 1.13);
        feature(x, i, cap, 0.68, 0.18, 1.09).position.y += 1.1;
      }
      for (const z of [-7.5, 7.5])
        if (i !== 0) {
          feature(i, z, rock, 1.13, 1.15, 0.53);
          feature(i, z, cap, 1.09, 0.18, 0.68).position.y += 1.1;
        }
    }
    for (const x of [-7.5, 7.5])
      for (const z of [-7.5, 7.5]) {
        const tower = feature(x, z, rock, 0.7, 1.35, 0.7, trunk);
        feature(x, z, cap, 0.8, 0.48, 0.8, cone).position.y =
          tower.position.y + 1;
      }
    for (const z of [-7.5, 7.5]) {
      for (const x of [-0.85, 0.85]) feature(x, z, rock, 0.76, 1.7, 0.83);
      feature(0, z, cap, 2, 0.38, 0.78).position.y += 1.42;
    }
  }
  cancelGesture() {
    const drag = this.drag;
    this.drag = undefined;
    if (drag && this.renderer.domElement.hasPointerCapture(drag.id))
      this.renderer.domElement.releasePointerCapture(drag.id);
    this.selectionBox.style.display = "none";
    this.lastClick = undefined;
    window.clearTimeout(this.clickTimer);
    this.controls.mouseButtons.LEFT = null as unknown as T.MOUSE;
  }
  private nearLimit() {
    return (
      2.1 / (2 * Math.tan(T.MathUtils.degToRad(this.camera.fov / 2)) * 0.125)
    );
  }
  private mapLimit(direction: T.Vector3) {
    const half = (this.map.size + 2) / 2;
    const height = this.elevation + 0.25;
    const right = new T.Vector3()
      .crossVectors(new T.Vector3(0, 1, 0), direction)
      .normalize();
    const up = new T.Vector3().crossVectors(direction, right);
    const span = Math.tan(T.MathUtils.degToRad(this.camera.fov / 2)) * 0.9;
    let distance = 0;
    for (const x of [-half, half])
      for (const z of [-half, half])
        for (const y of [-1, height]) {
          const p = new T.Vector3(x, y, z);
          distance = Math.max(
            distance,
            p.dot(direction) + Math.abs(p.dot(up)) / span,
            p.dot(direction) +
              Math.abs(p.dot(right)) / (span * this.camera.aspect),
          );
        }
    return distance;
  }
  overview() {
    if (!this.map) return;
    const direction = this.camera.position
      .clone()
      .sub(this.controls.target)
      .normalize();
    if (!Number.isFinite(direction.x) || direction.y < 0.1)
      direction.set(0.55, 0.65, 0.55).normalize();
    this.controls.target.set(0, 0, 0);
    this.camera.position
      .copy(direction)
      .multiplyScalar(this.mapLimit(direction));
    this.dirty = true;
  }
  private translate(delta: T.Vector3) {
    const target = this.controls.target.clone().add(delta),
      half = this.map.size / 2;
    target.x = T.MathUtils.clamp(target.x, -half, half);
    target.z = T.MathUtils.clamp(target.z, -half, half);
    this.camera.position.add(target.clone().sub(this.controls.target));
    this.controls.target.copy(target);
    this.dirty = true;
  }
  private pointerRay(x: number, y: number) {
    const r = this.renderer.domElement.getBoundingClientRect();
    this.point.set(
      (2 * (x - r.left)) / r.width - 1,
      1 - (2 * (y - r.top)) / r.height,
    );
    this.camera.updateMatrixWorld();
    this.ray.setFromCamera(this.point, this.camera);
    return this.ray;
  }
  private rayAt(x: number, y: number) {
    return (
      this.landscape &&
      this.pointerRay(x, y).intersectObject(this.landscape.mesh)[0]?.point
    );
  }
  private planeAt(x: number, y: number, height: number) {
    return this.pointerRay(x, y).ray.intersectPlane(
      new T.Plane(new T.Vector3(0, 1, 0), -height),
      new T.Vector3(),
    );
  }
  private at(x: number, y: number) {
    const hit = this.rayAt(x, y);
    if (!hit) return undefined;
    this.picked = hit.clone();
    this.pickedAt = this.landscape.location(hit.x, hit.z);
    return this.pickedAt;
  }
  private project(p: T.Vector3) {
    const r = this.renderer.domElement.getBoundingClientRect(),
      v = p.clone().project(this.camera);
    return {
      x: r.left + ((v.x + 1) * r.width) / 2,
      y: r.top + ((1 - v.y) * r.height) / 2,
      visible: v.z >= -1 && v.z <= 1,
    };
  }
  private ownTargets(includeTownParties = false) {
    const realm = this.snap?.realm;
    if (!realm) return [];
    return [
      ...realm.parties
        .filter((a) => a.insideTown === undefined || (includeTownParties && a.kind === "Civilians"))
        .map((a) => ({
          id: a.id,
          at: a.at,
          p: this.visual(a.id) ?? this.partyPosition(a.id, a.at),
        })),
      ...realm.civilians.map((v) => ({
        id: "civil:" + v.id,
        at: v.at,
        p: this.pos(v.at),
      })),
    ];
  }
  private partyOffset(id: string, at: number): Pt {
    const sharing =
      this.snap?.realm?.parties.filter(
        (a) =>
          a.at === at && (a.insideTown === undefined || a.kind === "Civilians"),
      ) ?? [];
    const i = sharing.findIndex((a) => a.id === id);
    if (sharing.length > 1 && i >= 0)
      return {
        x: ((i % 5) - (Math.min(sharing.length, 5) - 1) * 0.5) * 0.52,
        z: Math.floor(i / 5) * 0.46,
      };
    return { x: 0, z: 0 };
  }
  private partyPosition(id: string, at: number) {
    const o = this.partyOffset(id, at),
      p = this.pos(at);
    p.x += o.x;
    p.z += o.z;
    return p;
  }
  // Where a moving figure is drawn right now, as opposed to where the server says it is.
  private visual(id: string) {
    return this.glides.get(id)?.group.position.clone();
  }
  private hit(x: number, y: number, enemy = false) {
    const targets = enemy
      ? (this.snap?.realm?.contacts
          .filter((v) => v.live)
          .map((v) => ({
              id: v.key,
              p: this.visual("seen:" + v.key) ?? this.pos(v.at),
            })) ?? [])
      : this.ownTargets();
    let best = 14,
      result: string | undefined;
    for (const target of targets) {
      const p = this.project(target.p.clone().add(new T.Vector3(0, 0.48, 0)));
      const distance = Math.hypot(x - p.x, y - p.y);
      if (p.visible && distance < best) {
        best = distance;
        result = target.id;
      }
    }
    return result;
  }
  private boxSelect(
    a: number,
    b: number,
    x: number,
    y: number,
    shift: boolean,
  ) {
    const contains = (point: T.Vector3) => {
      const p = this.project(point);
      return (
        p.visible &&
        p.x >= Math.min(a, x) &&
        p.x <= Math.max(a, x) &&
        p.y >= Math.min(b, y) &&
        p.y <= Math.max(b, y)
      );
    };
    const residents = this.snap?.realm?.residentGroups ?? [];
    const units = [...this.ownTargets(true), ...residents.map((group) => ({
      ...group, p: this.pos(group.at),
    }))]
      .filter((v) => contains(v.p))
      .map((v) => v.id);
    const towns =
      this.snap?.realm?.towns
        .filter((t) => [t.at, ...t.region].some((at) => contains(this.pos(at))))
        .map((t) => t.at) ?? [];
    this.onBox(units, towns, shift);
  }
  select(ids: string[], town?: number, destination?: number) {
    this.highlights = ids;
    this.highlightTown = town;
    this.orderPoint = destination;
    this.drawSelection();
  }
  private drawSelection() {
    const residents = this.snap?.realm?.residentGroups ?? [];
    const targets = [...this.ownTargets(true), ...residents.map((group) => ({
      ...group, p: this.pos(group.at),
    }))].filter((t) =>
      this.highlights.includes(t.id),
    );
    const parties =
      this.snap?.realm?.parties.filter((a) => this.highlights.includes(a.id)) ??
      [];
    const key = JSON.stringify([
      this.highlightTown,
      this.orderPoint,
      targets.map((t) => [t.id, this.glides.has(t.id) ? 1 : t.p.toArray()]),
      parties.map((a) => [a.id, a.path]),
    ]);
    if (key === this.selectionKey) return;
    this.selectionKey = key;
    for (const node of this.selection.children)
      if (node instanceof T.Line) {
        node.geometry.dispose();
        node.material.dispose();
      }
    this.selection.clear();
    this.rings.clear();
    this.trails.clear();
    for (const id of this.highlights) {
      const target = targets.find((t) => t.id === id);
      if (!target) continue;
      const ring = this.ring(target.p, 0.38, "#f7d983");
      if (this.glides.has(id)) this.rings.set(id, ring);
      const party = parties.find((a) => a.id === id);
      if (party?.path.length) {
        const points = [target.p, ...party.path.map((at) => this.pos(at))].map(
          (p) => p.clone().add(new T.Vector3(0, 0.21, 0)),
        );
        const trail = new T.Line(
          new T.BufferGeometry().setFromPoints(points),
          new T.LineBasicMaterial({ color: "#d5ba6a" }),
        );
        // Its first point follows the figure every frame.
        trail.frustumCulled = false;
        this.selection.add(trail);
        if (this.glides.has(id)) this.trails.set(id, trail);
      }
    }
    if (this.highlightTown !== undefined)
      this.ring(this.pos(this.highlightTown), 0.82, "#e6cb79");
    if (this.orderPoint !== undefined)
      this.ring(this.pos(this.orderPoint), 0.65, "#9dda9e");
    this.dirty = true;
  }
  private ring(p: T.Vector3, radius: number, color: string) {
    const points = Array.from({ length: 33 }, (_, i) => {
      const a = (i * Math.PI) / 16;
      return new T.Vector3(radius * Math.cos(a), 0, radius * Math.sin(a));
    });
    const line = new T.Line(
      new T.BufferGeometry().setFromPoints(points),
      new T.LineBasicMaterial({ color, depthTest: false }),
    );
    line.position.set(p.x, p.y + 0.19, p.z);
    this.selection.add(line);
    return line;
  }
  showPreview(
    kind: Placement["kind"] | undefined,
    at: number | undefined,
    cells: number[] = [],
    valid = true,
    opening?: number,
  ) {
    this.preview.clear();
    this.previewMaterials.forEach((m) => m.dispose());
    this.previewMaterials = [];
    this.dirty = true;
    if (!kind || at === undefined) return;
    const color = valid ? "#77dfa0" : "#f07368";
    const base = new T.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.32,
      depthWrite: false,
    });
    this.previewMaterials.push(base);
    for (const tile of cells.length ? cells : [at]) {
      const p = this.pos(tile),
        mesh = new T.Mesh(box, base);
      mesh.scale.set(0.91, kind === "Walls" ? 0.66 : 0.035, 0.91);
      mesh.position.copy(p);
      mesh.position.y += kind === "Walls" ? 0.33 : 0.14;
      this.preview.add(mesh);
    }
    if (kind !== "Walls") {
      const start = this.preview.children.length;
      this.hut(this.preview, this.pos(at), "#956447", kind);
      for (const item of this.preview.children.slice(start))
        if (item instanceof T.Mesh) {
          const material = new T.MeshStandardMaterial({
            color,
            transparent: true,
            opacity: 0.65,
            depthWrite: false,
          });
          item.material = material;
          item.castShadow = false;
          this.previewMaterials.push(material);
        }
    }
    if (opening !== undefined) {
      const p = this.pos(opening),
        mesh = new T.Mesh(box, base);
      mesh.position.copy(p);
      mesh.position.y += 0.6;
      mesh.scale.set(0.34, 1.2, 0.34);
      this.preview.add(mesh);
    }
  }
  hut(parent: T.Object3D, pos: T.Vector3, c: string, kind: string) {
    const { x, y, z } = pos,
      tower = ["Capital", "Watchtower", "Gate"].includes(kind);
    this.shape(
      parent,
      box,
      tower ? "#b3a88d" : "#ddc49b",
      x,
      y + 0.25,
      z,
      0.6,
      tower ? 0.83 : 0.54,
      0.57,
    );
    this.shape(
      parent,
      cone,
      c,
      x,
      y + (tower ? 0.91 : 0.65),
      z,
      0.57,
      0.49,
      0.54,
    ).rotation.y = Math.PI / 4;
    this.shape(
      parent,
      box,
      "#574f40",
      x,
      y + 0.16,
      z + 0.296,
      0.16,
      0.32,
      0.05,
    );
    if (tower) this.flag(parent, pos, c, 0.43);
  }
  flag(parent: T.Object3D, pos: T.Vector3, c: string, off = 0) {
    for (const p of flagParts(c, off))
      this.shape(
        parent,
        p.geo,
        p.c,
        pos.x + p.x,
        pos.y + p.y,
        pos.z + p.z,
        p.sx,
        p.sy,
        p.sz,
      );
  }
  field(
    x: number,
    z: number,
    stage: number,
    rye: boolean,
    width = 1,
    depth = 1,
  ) {
    const key = stage + (rye ? 4 : 0);
    if (!this.crops.has(key)) this.crops.set(key, cropGeometry(stage, rye));
    const p = this.landscape.point(x, z);
    const east = this.landscape
      .point(x + width / 2, z)
      .sub(this.landscape.point(x - width / 2, z));
    const south = this.landscape
      .point(x, z + depth / 2)
      .sub(this.landscape.point(x, z - depth / 2));
    this.fieldQueue.push({
      key,
      matrix: new T.Matrix4()
        .makeBasis(east, new T.Vector3(0, 1, 0), south)
        .setPosition(p.x, p.y + 0.023, p.z),
    });
  }
  /** One draw call for all seedbeds and one per growth stage for the crops. */
  private flushFields() {
    const queue = this.fieldQueue;
    this.fieldQueue = [];
    if (!queue.length) return;
    const beds = new T.InstancedMesh(this.bed, this.soil, queue.length);
    queue.forEach((f, i) => beds.setMatrixAt(i, f.matrix));
    this.pieces.add(beds);
    for (const key of new Set(queue.map((f) => f.key))) {
      const same = queue.filter((f) => f.key === key),
        crop = new T.InstancedMesh(
          this.crops.get(key)!,
          this.cropMaterial,
          same.length,
        );
      same.forEach((f, i) => crop.setMatrixAt(i, f.matrix));
      this.pieces.add(crop);
    }
  }
  /** A walker as plain meshes, for figures that are moved as a group. */
  figure(parent: T.Object3D, pos: T.Vector3, c: string, scale = 1) {
    const g = new T.Group();
    g.position.copy(pos);
    parent.add(g);
    for (const p of figureModel(c, scale))
      this.shape(g, p.geo, p.c, p.x, p.y, p.z, p.sx, p.sy, p.sz).rotation.z =
        p.rz ?? 0;
  }
  private batchPieces() {
    const groups = new Map<
      T.BufferGeometry,
      T.Mesh<T.BufferGeometry, T.MeshStandardMaterial>[]
    >();
    this.pieces.updateMatrixWorld(true);
    this.pieces.traverse((item) => {
      if (
        !(item instanceof T.Mesh) ||
        item.material === this.cropMaterial ||
        item.material === this.soil
      )
        return;
      const group = groups.get(item.geometry) ?? [];
      group.push(item);
      groups.set(item.geometry, group);
    });
    for (const [geometry, group] of groups) {
      if (group.length < 2) continue;
      const batch = new T.InstancedMesh(
        geometry,
        this.batchMaterial,
        group.length,
      );
      group.forEach((m, i) => {
        batch.setMatrixAt(i, m.matrixWorld);
        batch.setColorAt(i, m.material.color);
        m.removeFromParent();
      });
      batch.castShadow = true;
      this.pieces.add(batch);
    }
  }
  update(w: World, s?: Snapshot, selected = this.selected) {
    const started = performance.now();
    try {
      this.apply(w, s, selected);
    } finally {
      this.counters.updates++;
      this.counters.updateMs += performance.now() - started;
    }
  }
  /** Workers on their tiles and civilians away from home, drawn apart from the town. */
  private syncUnits(s?: Snapshot) {
    const r = s?.realm,
      specs: UnitSpec[] = [];
    if (r && s) {
      const color = colors[s.members.findIndex((m) => m.id === s.you)];
      for (const [at, count] of r.occupiedTiles)
        for (let i = 0; i < count; i++) {
          const v = this.pos(at);
          v.x += i * 0.24 - 0.24;
          specs.push({
            key: `slot:${at}:${i}`,
            at: v,
            parts: figureModel(color, 0.78),
          });
        }
      for (const c of r.civilians)
        if (c.town !== r.town)
          specs.push({
            key: "civil:" + c.id,
            at: this.pos(c.at),
            parts: figureModel(color, 0.78),
          });
    }
    if (this.units.sync(specs, performance.now())) {
      this.renderer.shadowMap.needsUpdate = true;
      this.dirty = true;
    }
  }
  private apply(w: World, s?: Snapshot, selected = this.selected) {
    this.setMap(w);
    this.snap = s;
    this.selected = selected;
    const r = s?.realm;
    const winter = seasonAt(w, s?.time ?? 0).name === "Winter";
    const sightChanged = this.landscape.fog(r?.sight, winter);
    if (this.winter !== winter || sightChanged) this.dirty = true;
    this.winter = winter;
    const visual = JSON.stringify([
      this.key,
      s?.active,
      s?.you,
      s?.members.map((m) => [m.id, m.site]),
      r?.town,
      r?.control,
      r?.foreignTowns,
      r?.towns.map((t) => [
        t.at,
        t.housing,
        Math.min(24, Math.floor(t.population / 10)),
        t.crops.map((f) => [f.at, f.kind, Math.floor(f.growth * 4)]),
      ]),
      [
        ...(r?.towns.flatMap((t) => t.works) ?? []),
        ...(r?.foreignWorks ?? []),
      ].map((v) => [v.kind, v.at, v.progress === 1, v.cells]),
    ]);
    if (visual !== this.pieceKey) {
      const rebuildStart = performance.now();
      this.pieceKey = visual;
      for (const mesh of this.pieces.children)
        if (mesh instanceof T.InstancedMesh) mesh.dispose();
      this.pieces.clear();
      w.sites.forEach((site, i) => {
        const player = s?.members.find((p) => p.site === i);
        if (!s?.active)
          this.flag(
            this.pieces,
            this.pos(site.at),
            player ? colors[s!.members.indexOf(player)] : "#d4bc8a",
          );
      });
      for (const at of w.objectives) {
        if (at === w.capital) continue;
        const owner = r?.control.find(([p]) => p === at)?.[1];
        this.flag(
          this.pieces,
          this.pos(at),
          owner
            ? colors[s!.members.findIndex((m) => m.id === owner)]
            : "#d4bc8a",
        );
      }
      if (r && s) {
        const color = colors[s.members.findIndex((m) => m.id === s.you)];
        for (const town of r.towns) {
          this.flag(this.pieces, this.pos(town.at), color);
          if (town.housing !== undefined) {
            const legacy = town.works.some(
              (w) => w.kind === "Housing" && !w.cells,
            );
            if (legacy)
              this.city(
                town.at,
                true,
                town.works.some(
                  (w) =>
                    w.kind === "Walls" &&
                    w.end === undefined &&
                    w.progress === 1,
                ),
                town.population,
              );
            else {
              const center = xy(town.housing);
              for (
                let i = 0;
                i < Math.min(20, 4 + Math.floor(town.population / 10));
                i++
              )
                this.hut(
                  this.pieces,
                  this.landscape.point(
                    center.x - 2.5 + (i % 4) * 1.65,
                    center.z - 3.3 + Math.floor(i / 4) * 1.65,
                  ),
                  i % 3 ? "#94614a" : "#704c3b",
                  "House",
                );
            }
          }
        }
        for (const town of r.foreignTowns) {
          this.flag(
            this.pieces,
            this.pos(town.at),
            colors[s.members.findIndex((m) => m.id === town.owner)],
          );
          if (town.housing !== undefined)
            this.city(town.housing, true, town.walls, 60);
        }
        for (const v of [
          ...r.towns.flatMap((t) => t.works),
          ...r.foreignWorks,
        ]) {
          if (v.kind === "Walls") {
            for (const tile of v.cells ?? []) {
              const p = this.pos(tile),
                h = v.progress === 1 ? 1.15 : 0.22;
              this.shape(
                this.pieces,
                box,
                "#aaa092",
                p.x,
                p.y + h / 2,
                p.z,
                1.28,
                h,
                1.28,
              );
            }
            continue;
          }
          const pp = this.pos(v.at);
          if (v.progress < 1) pp.y -= 0.34;
          if (
            v.progress === 1 &&
            ["Workshop", "Smithy", "Barracks", "Stable", "Granary"].includes(
              v.kind,
            )
          ) {
            this.shape(
              this.pieces,
              box,
              "#cdb69a",
              pp.x,
              pp.y + 0.24,
              pp.z,
              1.03,
              0.49,
              0.72,
            );
            const roof = this.shape(
              this.pieces,
              cone,
              v.kind === "Barracks" ? "#536363" : "#8f4f36",
              pp.x,
              pp.y + 0.68,
              pp.z,
              0.8,
              0.47,
              0.6,
            );
            roof.rotation.y = Math.PI / 4;
            if (v.kind === "Workshop" || v.kind === "Smithy")
              this.shape(
                this.pieces,
                box,
                "#74665c",
                pp.x + 0.31,
                pp.y + 0.64,
                pp.z,
                0.19,
                1.25,
                0.2,
              );
            continue;
          }
          this.hut(
            this.pieces,
            pp,
            v.progress < 1
              ? "#947f5d"
              : v.kind === "Boatyard"
                ? "#548185"
                : "#a25942",
            v.kind,
          );
        }
        for (const f of r.towns.flatMap((t) => t.crops)) {
          this.field(
            xy(f.at).x,
            xy(f.at).z,
            Math.min(3, Math.floor(f.growth * 4)),
            f.kind === "rye",
          );
        }
      }
      this.batchPieces();
      this.flushFields();
      this.renderer.shadowMap.needsUpdate = true;
      this.dirty = true;
      this.counters.rebuilds++;
      this.counters.rebuildMs += performance.now() - rebuildStart;
    }
    this.syncUnits(s);
    this.syncMovers(s);
    if (
      this.highlights.length ||
      this.highlightTown !== undefined ||
      this.orderPoint !== undefined
    )
      this.drawSelection();
    const markerKey =
      selected +
      "/" +
      (this.pickedAt === selected ? this.picked?.toArray().join(",") : "");
    if (markerKey !== this.markerKey) {
      this.marker.clear();
      this.markerKey = markerKey;
      this.dirty = true;
      this.renderer.shadowMap.needsUpdate = true;
      if (selected >= 0) {
        const p =
          this.pickedAt === selected && this.picked
            ? this.picked
            : this.pos(selected);
        this.flag(this.marker, p, "#ffd984");
      }
    }
    const mode = r?.command ?? "";
    if (mode) {
      const a = r!.parties.find((v) => v.id === mode);
      if (a) {
        const v = this.visual(a.id) ?? this.pos(a.at);
        if (this.lastMode !== mode) {
          if (!this.lastMode)
            this.strategy = {
              camera: this.camera.position.clone(),
              target: this.controls.target.clone(),
            };
          this.camera.position.copy(v).add(new T.Vector3(0, 1.5, 1.0));
          this.controls.target.copy(v).add(new T.Vector3(0, 0.6, -2));
        } else {
          const delta = v.clone().sub(this.commandPosition);
          this.camera.position.add(delta);
          this.controls.target.add(delta);
        }
        this.commandPosition.copy(v);
        this.controls.minDistance = 0.5;
      }
    } else if (this.lastMode) {
      if (this.strategy) {
        this.camera.position.copy(this.strategy.camera);
        this.controls.target.copy(this.strategy.target);
      }
      this.strategy = undefined;
      this.controls.minDistance = this.nearLimit();
    }
    if (mode || this.lastMode) this.dirty = true;
    this.lastMode = mode;
  }
  private syncMovers(s?: Snapshot) {
    type Want = {
      at: number;
      path: readonly number[];
      color: string;
      scale: number;
      vessel: boolean;
      flag: boolean;
      live: boolean;
      own: boolean;
      offset: Pt;
      kind: string;
      people?: number;
      types: readonly string[];
      carts?: number;
      load?: number;
      tint?: number;
    };
    const r = s?.realm,
      wanted = new Map<string, Want>();
    if (r && s) {
      const color = colors[s.members.findIndex((m) => m.id === s.you)];
      for (const a of r.parties) {
        if (a.insideTown !== undefined && a.kind !== "Civilians") continue;
        wanted.set(a.id, {
          at: a.at,
          path: a.path,
          color,
          scale: 1,
          vessel: a.kind === "Vessel",
          flag: true,
          live: true,
          own: true,
          offset: this.partyOffset(a.id, a.at),
          kind: a.kind,
          people: a.people,
          types: a.types,
          carts: a.stock.carts,
          load: convoyLoad(a.stock, a.capacity),
        });
      }
      for (const b of r.contacts)
        wanted.set("seen:" + b.key, {
          at: b.at,
          path: [],
          color: b.live ? "#be674e" : "#88877c",
          scale: 0.9,
          vessel: false,
          flag: false,
          live: b.live,
          own: false,
          offset: { x: 0, z: 0 },
          kind: "Army",
          types: b.types,
          tint: b.live ? 0xe0907e : 0x9c9c94,
        });
    }
    let changed = false;
    for (const [id, m] of this.glides)
      if (!wanted.has(id)) {
        m.crowd?.dispose();
        this.movers.remove(m.group);
        this.glides.delete(id);
        changed = true;
      }
    // Time leaping ahead (fast-forward, new game) is not worth animating.
    const time = s?.time ?? -1,
      jumped = this.lastTime >= 0 && Math.abs(time - this.lastTime) > 3;
    this.lastTime = time;
    for (const [id, w] of wanted) {
      let m = this.glides.get(id);
      if (!m) {
        const group = new T.Group(),
          body = new T.Group();
        group.add(body);
        this.movers.add(group);
        m = {
          glide: new Glide(xy(w.at), w.offset),
          group,
          body,
          look: "",
          at: w.at,
          route: w.path,
          live: w.live,
          own: w.own,
          movedAt: -1e9,
          speed: 1,
        };
        this.glides.set(id, m);
        this.placeMover(m);
        changed = true;
      } else if (m.at !== w.at) {
        const here = xy(w.at);
        // A sighting that was stale or a gap in time has no route to follow.
        if (jumped || (!w.own && !(m.live && w.live))) {
          m.glide.place(here);
          this.placeMover(m);
        } else if (w.own)
          m.glide.push(traveled(m.at, m.route, w.at).map((at) => xy(at)));
        else m.glide.push([here]);
        changed = true;
      }
      m.at = w.at;
      m.route = w.path;
      m.live = w.live;
      m.glide.setOffset(w.offset.x, w.offset.z);
      // Armies and convoys are drawn as a crowd of models once those have loaded.
      const figures =
        actorsReady() && isCrowd(w.kind)
          ? layout({
              kind: w.kind,
              people: w.people,
              types: w.types,
              carts: w.carts,
              load: w.load,
            })
          : [];
      const look = [w.color, w.vessel, w.flag, w.scale, w.tint, signature(figures)].join("|");
      if (m.look !== look) {
        m.look = look;
        m.crowd?.dispose();
        m.crowd = undefined;
        m.group.clear();
        m.body.clear();
        m.group.add(m.body);
        if (figures.length) {
          m.crowd = buildCrowd(figures, w.tint);
          m.body.add(m.crowd.root);
          if (w.flag) {
            const front = Math.max(...figures.map((f) => f.z)) * FIGURE_SCALE;
            this.flag(m.body, new T.Vector3(0, 0, front + 0.2), w.color, 0);
          }
        } else {
          if (w.vessel)
            this.shape(m.body, sphere, "#795936", 0, 0.13, 0, 0.35, 0.18, 0.6);
          this.figure(m.body, new T.Vector3(), w.color, w.scale);
          if (w.flag) this.flag(m.group, new T.Vector3(), w.color, 0.31);
        }
        changed = true;
      }
    }
    if (changed) {
      this.dirty = true;
      this.renderer.shadowMap.needsUpdate = true;
    }
  }
  private placeMover(m: Mover) {
    const g = m.glide;
    m.group.position.copy(this.landscape.point(g.x + g.ox, g.z + g.oz));
    m.body.rotation.y = g.yaw;
  }
  private glideFrame(now: number) {
    const gap = now - this.frameAt;
    this.frameAt = now;
    if (!this.glides.size) return;
    // After a stretch in a background tab, do not replay the travel we missed.
    const stale = gap > 750,
      dt = Math.min(gap, 100) / 1000;
    let moved = false;
    for (const m of this.glides.values()) {
      if (stale) m.glide.finish();
      if (m.glide.step(dt) || stale) {
        this.placeMover(m);
        moved = true;
      }
      if (m.glide.moving) {
        m.movedAt = now;
        m.speed = m.glide.velocity;
      }
      // Figures far from the camera keep their pose. A short gap between
      // snapshots does not make them stop and start again.
      if (
        m.crowd &&
        m.group.position.distanceToSquared(this.camera.position) < 120 * 120 &&
        m.crowd.update(dt, m.speed, now - m.movedAt < 400)
      )
        moved = true;
    }
    if (moved) {
      this.counters.glides++;
      this.dirty = true;
      this.moveSelection();
      if (this.lastMode && this.lastMode === this.snap?.realm?.command)
        this.followCommand();
      // The shadow map is only redrawn on request; a few times a second is enough.
      if (now - this.shadowAt > 60) {
        this.renderer.shadowMap.needsUpdate = true;
        this.shadowAt = now;
      }
    } else if (this.wasMoving) {
      this.renderer.shadowMap.needsUpdate = true;
      this.dirty = true;
    }
    this.wasMoving = moved;
  }
  private moveSelection() {
    for (const [id, ring] of this.rings) {
      const at = this.glides.get(id)?.group.position;
      if (at) ring.position.set(at.x, at.y + 0.19, at.z);
    }
    for (const [id, trail] of this.trails) {
      const at = this.glides.get(id)?.group.position;
      if (!at) continue;
      const points = trail.geometry.getAttribute("position");
      points.setXYZ(0, at.x, at.y + 0.21, at.z);
      points.needsUpdate = true;
    }
  }
  private followCommand() {
    const v = this.visual(this.snap?.realm?.command ?? "");
    if (!v) return;
    const delta = v.clone().sub(this.commandPosition);
    this.camera.position.add(delta);
    this.controls.target.add(delta);
    this.commandPosition.copy(v);
  }
  onCameraDraw?: () => void;
  /** Render and update counters for the performance check; read-only. */
  stats() {
    const info = this.renderer.info;
    return {
      ...this.counters,
      calls: info.render.calls,
      triangles: info.render.triangles,
      geometries: info.memory.geometries,
      textures: info.memory.textures,
      pieces: this.pieces.children.length,
      units: this.units.size,
      unitBuilds: this.units.builds,
      unitChanges: this.units.changes,
      movers: this.glides.size,
    };
  }
  chartCorners() {
    const plane = new T.Plane(new T.Vector3(0, 1, 0));
    this.camera.updateMatrixWorld();
    const half = (this.map?.size ?? 0) / 2;
    return [
      [-1, 1],
      [1, 1],
      [1, -1],
      [-1, -1],
    ].map(([x, y]) => {
      const ray = new T.Raycaster();
      ray.setFromCamera(new T.Vector2(x, y), this.camera);
      const p =
        ray.ray.intersectPlane(plane, new T.Vector3()) ??
        ray.ray.at(this.camera.far, new T.Vector3());
      return { x: p.x + half, z: p.z + half };
    });
  }
  panTo(at: number) {
    if (this.lastMode) return;
    const target = this.pos(at);
    this.camera.position.add(target.clone().sub(this.controls.target));
    this.controls.target.copy(target);
    this.dirty = true;
  }
  focus(at: number) {
    const p = this.pos(at);
    this.controls.target.copy(p);
    this.camera.position.copy(p).add(new T.Vector3(15, 21, 22));
    this.renderer.shadowMap.needsUpdate = true;
    this.sunlight.target.position.copy(p);
    this.sunlight.position.copy(p).add(new T.Vector3(-12, 21, 8));
    this.dirty = true;
  }
}