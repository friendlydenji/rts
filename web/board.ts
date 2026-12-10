import type { Placement } from "../src/settlement";
import { Vegetation, cropGeometry, seedbedMaterial } from "./vegetation";
import { Landscape } from "./landscape";
import { Motion } from "./core/motion";
import { buildCrowd, FIGURE_SCALE, type Crowd } from "./crowd";
import { actorsReady, loadActors } from "./actors";
import { Explored, loadExplored, saveExplored } from "./explored";
import { Parchment } from "./parchment";
import { box, paint, sphere } from "./shapes";
import { deriveScene } from "./core/scene";
import type { Pose, StandingPerson } from "./render/port";
import { figure as figureModel, vesselHull } from "./core/looks";
import { Gestures } from "./gestures";
import { Pieces } from "./pieces";
import { UnitLayer, type UnitSpec } from "./units";
import * as T from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { random, xy, type World } from "../src/world";
import type { Snapshot } from "../src/sim";

type Mover = {
  group: T.Group;
  body: T.Group;
  pose?: Pose;
  crowd?: Crowd;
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
  private build!: Pieces;
  marker = new T.Group();
  landscape!: Landscape;
  private woodland?: Vegetation;
  private readonly meadow: T.Texture;
  private readonly canopy: T.Texture;
  private winter = false;
  private pieceKey = "";
  private markerKey = "";
  private batchMaterial = new T.MeshLambertMaterial({ color: 0xffffff });
  private sunlight!: T.DirectionalLight;
  private picked?: T.Vector3;
  private pickedAt = -1;
  map!: World;
  ray = new T.Raycaster();
  point = new T.Vector2();
  selected = -1;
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
  private readonly motion = new Motion(performance.now());
  private readonly drawnMovers = new Map<string, Mover>();
  private parchment!: Parchment;
  private explored?: Explored;
  private exploredFor = "";
  private saveTimer?: number;
  private chartOpacity = 0;
  private rulesAt = performance.now();
  private edge = { x: 0, y: 0, since: 0 };
  private flight?: {
    start: number;
    from: T.Vector3;
    to: T.Vector3;
    fromDistance: number;
    toDistance: number;
    direction: T.Vector3;
  };
  private rings = new Map<string, T.Line>();
  private trails = new Map<string, T.Line>();
  private shadowAt = 0;
  private wasMoving = false;
  private commandPosition = new T.Vector3();
  private key = "";
  private gestures!: Gestures;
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
    this.build = new Pieces(this.batchMaterial);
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
    this.build.cropMaterial.map = cereal;
    this.build.cropMaterial.alphaTest = 0.54;
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 1.35));
    this.renderer.setClearColor(0x102525);
    this.renderer.toneMapping = T.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.02;
    void loadActors().then((ok) => {
      if (ok) this.syncMovers(this.snap);
    });
    el.append(this.renderer.domElement);
    this.parchment = new Parchment(el);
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
    this.gestures = new Gestures({
      canvas,
      controls: this.controls,
      camera: this.camera,
      box: this.selectionBox,
      placing: () => this.placing,
      commanding: () => Boolean(this.lastMode),
      mapped: () => Boolean(this.map),
      playing: () => Boolean(this.snap?.active),
      at: (x, y) => this.at(x, y),
      hit: (x, y, enemy) => this.hit(x, y, enemy),
      boxSelect: (a, b, x, y, shift) => this.boxSelect(a, b, x, y, shift),
      rayAt: (x, y) => this.rayAt(x, y),
      planeAt: (x, y, height) => this.planeAt(x, y, height),
      translate: (delta) => this.translate(delta),
      nearLimit: () => this.nearLimit(),
      mapLimit: (direction) => this.mapLimit(direction),
      left: (at, unit, shift) => this.onLeft(at, unit, shift),
      right: (at, enemy) => this.onRight(at, enemy),
      hover: (at) => this.onHover(at),
      redraw: () => (this.dirty = true),
      chartOpen: () => this.chartOpacity >= 0.95,
      chartClick: (x, y) => {
        const at = this.parchment.cellAt(x, y);
        if (at !== undefined) this.flyTo(at);
      },
      edge: (x, y) => this.setEdge(x, y),
      stopFlight: () => (this.flight = undefined),
    });
    window.addEventListener("pagehide", () => this.saveExploredNow());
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
      this.cameraRules(now);
      this.glideFrame(now);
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
        // Nothing of the 3D view shows while the chart covers it.
        const hidden = this.chartOpacity >= 0.999;
        const pending = hidden
          ? false
          : this.woodland?.update(this.camera, this.winter);
        const drawStart = performance.now();
        if (!hidden) this.renderer.render(this.scene, this.camera);
        this.counters.renderMs += performance.now() - drawStart;
        this.onCameraDraw?.();
        if (pending) this.dirty = true;
      }
      requestAnimationFrame(draw);
    };
    draw();
  }
  pos(at: number) {
    const v = xy(at);
    return this.landscape.point(v.x, v.z);
  }
  setMap(w: World) {
    const key = `${w.seed}:${w.template}:${w.width}x${w.height}`;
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
    this.build.landscape = this.landscape;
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
      if (x >= w.width) continue;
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
      const m = new T.InstancedMesh(g[0].geo, this.build.mat(g[0].c), g.length);
      g.forEach((v, i) => m.setMatrixAt(i, v.m));
      m.castShadow = true;
      m.receiveShadow = true;
      this.ground.add(m);
    }
    const castle = this.pos(w.capital);
    this.build.hut(this.ground, castle, "#d4b983", "Capital");
  }
  cancelGesture() {
    this.gestures.cancel();
  }
  private setEdge(x: number, y: number) {
    if ((x || y) && !(this.edge.x || this.edge.y))
      this.edge.since = performance.now();
    this.edge.x = x;
    this.edge.y = y;
  }
  private trackExplored(s?: Snapshot) {
    if (!s?.realm || !this.map) return;
    const id = `${this.map.seed}:${this.map.template}:${this.map.width}x${this.map.height}:${s.you}`;
    if (this.exploredFor !== id) {
      this.exploredFor = id;
      this.explored =
        loadExplored(
          this.map.seed,
          this.map.width,
          s.you,
          s.time,
          this.map.height,
          this.map.template,
        ) ?? new Explored(this.map.width, this.map.height);
      // Paint the chart while the player is busy, not at the moment they zoom out.
      window.setTimeout(() => {
        if (this.explored) this.parchment.render(this.map, this.explored, this.snap);
      }, 1500);
    }
    if (this.explored!.mark(s.realm.sight)) {
      window.clearTimeout(this.saveTimer);
      this.saveTimer = window.setTimeout(() => this.saveExploredNow(), 4000);
    }
  }
  private saveExploredNow() {
    const s = this.snap;
    if (!this.explored || !this.map || !s) return;
    window.clearTimeout(this.saveTimer);
    saveExplored(
      this.map.seed,
      s.you,
      s.time,
      this.explored,
      this.map.template,
    );
  }
  private groundAt(x: number, z: number) {
    return Math.max(
      0,
      this.landscape.sample(x + this.map.width / 2, z + this.map.height / 2)
        .height,
    );
  }
  /** Camera behaviour that runs every frame: the chart, panning and staying above ground. */
  private cameraRules(now: number) {
    const dt = Math.min(0.1, Math.max(0, (now - this.rulesAt) / 1000));
    this.rulesAt = now;
    if (!this.map || !this.landscape) return;
    if (this.lastMode) {
      this.setChart(0);
      this.keepAboveGround(dt, 0);
      return;
    }
    const angle = this.camera.position
        .clone()
        .sub(this.controls.target)
        .normalize(),
      limit = this.mapLimit(angle),
      distance = this.controls.getDistance(),
      ratio = distance / limit;
    this.setChart(
      this.explored && this.snap?.realm
        ? T.MathUtils.smoothstep(ratio, 0.9, 0.99)
        : 0,
    );
    if (this.flight) this.fly(now);
    else this.edgeScroll(dt, distance, ratio);
    this.keepAboveGround(dt, ratio);
  }
  private setChart(opacity: number) {
    if (opacity > 0 && this.explored)
      this.parchment.render(this.map, this.explored, this.snap);
    if (opacity === this.chartOpacity) return;
    this.chartOpacity = opacity;
    this.parchment.setOpacity(opacity);
    this.dirty = true;
  }
  private edgeScroll(dt: number, distance: number, ratio: number) {
    const { x, y, since } = this.edge;
    if ((!x && !y) || ratio > 0.95 || performance.now() - since < 160) return;
    const forward = this.controls.target.clone().sub(this.camera.position);
    forward.y = 0;
    if (forward.lengthSq() < 1e-8) return;
    forward.normalize();
    const right = new T.Vector3(-forward.z, 0, forward.x),
      speed = Math.max(6, distance) * 0.9 * dt;
    this.translate(
      right.multiplyScalar(x * speed).addScaledVector(forward, y * speed),
    );
  }
  /** Fly from the chart down to a place on the map. */
  private flyTo(at: number) {
    const direction = this.camera.position.clone().sub(this.controls.target);
    direction.normalize();
    if (!Number.isFinite(direction.x) || direction.y < 0.2)
      direction.set(0.55, 0.65, 0.55).normalize();
    const distance = this.controls.getDistance();
    this.flight = {
      start: performance.now(),
      from: this.controls.target.clone(),
      to: this.pos(at),
      fromDistance: distance,
      toDistance: Math.max(this.nearLimit() * 3, distance * 0.22),
      direction,
    };
  }
  private fly(now: number) {
    const f = this.flight!,
      t = T.MathUtils.clamp((now - f.start) / 650, 0, 1),
      eased = t * t * (3 - 2 * t),
      target = f.from.clone().lerp(f.to, eased),
      distance = f.fromDistance * Math.pow(f.toDistance / f.fromDistance, eased);
    this.controls.target.copy(target);
    this.camera.position.copy(target).addScaledVector(f.direction, distance);
    this.dirty = true;
    if (t >= 1) this.flight = undefined;
  }
  /** Keep the focus on the ground and the camera above it, so hills never swallow the view. */
  private keepAboveGround(dt: number, ratio: number) {
    const camera = this.camera.position,
      target = this.controls.target;
    if (!this.lastMode) {
      const follow = 1 - T.MathUtils.smoothstep(ratio, 0.55, 0.85),
        gap = this.groundAt(target.x, target.z) * follow - target.y,
        dy = Math.abs(gap) < 0.02 ? gap : gap * Math.min(1, dt * 6);
      if (Math.abs(dy) > 1e-5) {
        target.y += dy;
        camera.y += dy;
        this.dirty = true;
      }
    }
    const clearance = this.lastMode
        ? 0.4
        : 0.7 + this.controls.getDistance() * 0.01,
      lowest = this.groundAt(camera.x, camera.z) + clearance;
    if (camera.y < lowest) {
      camera.y = lowest;
      this.dirty = true;
    }
  }
  private nearLimit() {
    return (
      2.1 / (2 * Math.tan(T.MathUtils.degToRad(this.camera.fov / 2)) * 0.65)
    );
  }
  private mapLimit(direction: T.Vector3) {
    // Square-map limit; the rectangular camera limit comes with the T6 renderer.
    const half = (Math.max(this.map.width, this.map.height) + 2) / 2;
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
      halfX = this.map.width / 2,
      halfZ = this.map.height / 2;
    target.x = T.MathUtils.clamp(target.x, -halfX, halfX);
    target.z = T.MathUtils.clamp(target.z, -halfZ, halfZ);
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
  private partyPosition(id: string, at: number) {
    const o = this.motion.offset(id),
      p = this.pos(at);
    p.x += o.x;
    p.z += o.z;
    return p;
  }
  // Where a moving figure is drawn right now, as opposed to where the server says it is.
  private visual(id: string) {
    return this.drawnMovers.get(id)?.group.position.clone();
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
      targets.map((t) => [t.id, this.drawnMovers.has(t.id) ? 1 : t.p.toArray()]),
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
      if (this.drawnMovers.has(id)) this.rings.set(id, ring);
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
        if (this.drawnMovers.has(id)) this.trails.set(id, trail);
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
      this.build.hut(this.preview, this.pos(at), "#956447", kind);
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
  private syncUnits(people: readonly StandingPerson[]) {
    const specs: UnitSpec[] = people.map((person) => {
      const at = this.pos(person.at);
      at.x += person.offsetX;
      return {
        key: person.id,
        at,
        parts: figureModel(person.color, person.scale),
      };
    });
    if (this.units.sync(specs)) {
      this.renderer.shadowMap.needsUpdate = true;
      this.dirty = true;
    }
  }
  private apply(w: World, s?: Snapshot, selected = this.selected) {
    this.setMap(w);
    this.snap = s;
    this.selected = selected;
    const r = s?.realm;
    this.trackExplored(s);
    const scene = deriveScene(w, s, {
      selection: {
        units: this.highlights,
        town: this.highlightTown,
        ground: selected >= 0 ? selected : undefined,
        route: [],
      },
    });
    const winter = scene.season === "Winter";
    const sightChanged = this.landscape.fog(scene.sight, winter);
    if (this.winter !== winter || sightChanged) this.dirty = true;
    this.winter = winter;
    if (scene.key !== this.pieceKey) {
      const rebuildStart = performance.now();
      this.pieceKey = scene.key;
      for (const mesh of this.pieces.children)
        if (mesh instanceof T.InstancedMesh) mesh.dispose();
      this.pieces.clear();
      this.build.populate(this.pieces, scene.pieces, (at) => this.pos(at));
      this.build.batch(this.pieces);
      this.build.flush(this.pieces);
      this.renderer.shadowMap.needsUpdate = true;
      this.dirty = true;
      this.counters.rebuilds++;
      this.counters.rebuildMs += performance.now() - rebuildStart;
    }
    this.syncUnits(scene.people);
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
        this.build.flag(this.marker, p, "#ffd984");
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
    const { poses, changed } = this.motion.sync(s, actorsReady());
    const wanted = new Set(poses.map((pose) => pose.id));
    for (const [id, mover] of this.drawnMovers)
      if (!wanted.has(id)) {
        mover.crowd?.dispose();
        this.movers.remove(mover.group);
        this.drawnMovers.delete(id);
      }
    for (const pose of poses) {
      let mover = this.drawnMovers.get(pose.id);
      if (!mover) {
        mover = { group: new T.Group(), body: new T.Group() };
        mover.group.add(mover.body);
        this.movers.add(mover.group);
        this.drawnMovers.set(pose.id, mover);
      }
      if (mover.pose?.look !== pose.look) this.drawLook(mover, pose.look);
      this.placeMover(mover, pose);
    }
    if (changed) {
      this.dirty = true;
      this.renderer.shadowMap.needsUpdate = true;
    }
  }

  private drawLook(mover: Mover, look: Pose["look"]) {
    const { body, group } = mover;
    mover.crowd?.dispose();
    mover.crowd = undefined;
    group.clear();
    body.clear();
    group.add(body);
    if (look.kind === "crowd") {
      mover.crowd = buildCrowd(look.figures, look.tint);
      body.add(mover.crowd.root);
      if (look.flagColor !== undefined) {
        const front = Math.max(...look.figures.map((figure) => figure.z)) * FIGURE_SCALE;
        this.build.flag(body, new T.Vector3(0, 0, front + 0.2), look.flagColor);
      }
    } else {
      if (look.kind === "vessel") this.build.model(body, new T.Vector3(), [vesselHull]);
      this.build.figure(body, new T.Vector3(), look.color, look.scale);
      if (look.flag) this.build.flag(group, new T.Vector3(), look.color, 0.31);
    }
  }

  private placeMover(mover: Mover, pose: Pose) {
    const previous = mover.pose;
    if (!previous || previous.x !== pose.x || previous.z !== pose.z)
      mover.group.position.copy(this.landscape.point(pose.x, pose.z));
    if (!previous || previous.yaw !== pose.yaw)
      mover.body.rotation.y = pose.yaw;
    mover.pose = pose;
  }

  private glideFrame(now: number) {
    const frame = this.motion.frame(now);
    if (!frame.poses.length) return;
    let moved = frame.moved;
    for (const pose of frame.poses) {
      const mover = this.drawnMovers.get(pose.id);
      if (!mover) continue;
      this.placeMover(mover, pose);
      // Keep advancing nearby model clips during short gaps between snapshots.
      if (
        mover.crowd &&
        mover.group.position.distanceToSquared(this.camera.position) < 120 * 120 &&
        mover.crowd.update(frame.dt, pose.speed, pose.moving)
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
      const at = this.drawnMovers.get(id)?.group.position;
      if (at) ring.position.set(at.x, at.y + 0.19, at.z);
    }
    for (const [id, trail] of this.trails) {
      const at = this.drawnMovers.get(id)?.group.position;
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
      movers: this.drawnMovers.size,
    };
  }
  chartCorners() {
    const plane = new T.Plane(new T.Vector3(0, 1, 0));
    this.camera.updateMatrixWorld();
    const halfX = (this.map?.width ?? 0) / 2,
      halfZ = (this.map?.height ?? 0) / 2;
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
      return { x: p.x + halfX, z: p.z + halfZ };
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