/// <reference types="vite/client" />
import { cameraRange, mapLimit, nearLimit, overview, translate, strategyFov, focusOffset, zoomDirection } from "../../core/camera";
import { townsAt } from "../../core/pick";
import type { GroundPoint, ScreenPoint } from "../../core/types";
import { Vegetation, cropGeometry, fullVegetationRange, seedbedMaterial } from "./vegetation";
import { Landscape } from "./landscape";
import { buildCrowd, FIGURE_SCALE, type Crowd } from "./crowd";
import { makeActor, type ActorModel } from "./actors";
import { Artwork, buildingFile, visualVariant } from "./artwork";
import { loadBuildingModels } from "./buildings";
import { loadBakedScene } from "./baked-scene";
import { bakePoses, restorePoses } from "./baked-poses";
import { VillagerLayer } from "./villagers";
import { mapDef } from "../../../src/mapdefs";
import { Explored, loadExplored, saveExplored } from "../../explored";
import { Parchment } from "../../parchment";
import { SurveyCoverage } from "../../core/survey";
import { box, paint, sphere } from "./shapes";
import type {
  CameraState, ChartView, FollowTarget, Interaction, PickResult, PickTarget, PortInput, Pose, PreviewView, Quality, RenderPort,
  SceneState, SelectionView, StandingPerson,
} from "../port";
import { figure as figureModel, vesselHull } from "../../core/looks";
import { Gestures } from "./gestures";
import { Pieces } from "./pieces";
import { ResourceMarks } from "./resource-marks";
import { UnitLayer, type UnitSpec } from "./units";
import * as T from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { random, xy, type World } from "../../../src/world";

const qualitySettings = {
  high: { pixelCap: 1.35, shadowInterval: 120, vegetation: fullVegetationRange },
  low: { pixelCap: 0.77, shadowInterval: 180, vegetation: { trees: 96, shadows: 44 } },
} satisfies Record<Quality, {
  pixelCap: number;
  shadowInterval: number;
  vegetation: typeof fullVegetationRange;
}>;

type Mover = {
  group: T.Group;
  body: T.Group;
  pose?: Pose;
  crowd?: Crowd;
};
export class ThreeRenderer implements RenderPort {
  scene = new T.Scene();
  private viewCamera = new T.PerspectiveCamera(strategyFov, 1, 0.1, 3500);
  renderer: T.WebGLRenderer;
  controls: OrbitControls;
  ground = new T.Group();
  pieces = new T.Group();
  private readonly resourceMarks = new ResourceMarks();
  movers = new T.Group();
  private units!: UnitLayer;
  private readonly artwork = new Artwork();
  private readonly villagers = new VillagerLayer((x, z) => this.landscape.point(x, z));
  private personTime?: number;
  private build!: Pieces;
  marker = new T.Group();
  landscape!: Landscape;
  private woodland?: Vegetation;
  private readonly meadow: T.Texture;
  private readonly canopy: T.Texture;
  private winter = false;
  private clearSky = 0x102525;
  private clearFogColor = 0x132b2b;
  private clearFogDensity = .00045;
  private weatherFog = false;
  private forestCells: readonly (readonly [number, number])[] = [];
  private concealmentMarkers?: T.InstancedMesh;
  private concealmentDirty = true;
  private readonly concealmentCamera = new T.Vector3();
  private readonly concealmentMatrix = new T.Matrix4().makeRotationX(-Math.PI / 2);
  private readonly concealmentGeometry = new T.RingGeometry(.60, .66, 32);
  private readonly concealmentMaterial = new T.MeshBasicMaterial({
    color: 0x59cdb4, transparent: true, opacity: .78, depthTest: false, depthWrite: false, fog: false,
  });
  private quality: Quality = "high";
  private scenePeople: readonly StandingPerson[] = [];
  private sceneTowns: NonNullable<SceneState["towns"]> = [];
  private portSelection?: SelectionView;
  private readonly inputHandlers = new Set<(input: PortInput) => void>();
  private interaction: Interaction = { playing: false, placing: false };
  private pickTargets?: readonly PickTarget[];
  private chart?: ChartView;
  private previewView?: PreviewView;
  private poseMoved = false;
  private poseFrameAt = performance.now();
  private cameraTransition?: { start: number; from: CameraState; to: CameraState };
  private pieceKey = "";
  private markerKey = "";
  private batchMaterial = new T.MeshLambertMaterial({ color: 0xffffff });
  private sunlight!: T.DirectionalLight;
  private picked?: T.Vector3;
  private pickedAt = -1;
  map!: World;
  ray = new T.Raycaster();
  point = new T.Vector2();
  private dirty = true;
  private counters = {
    updates: 0,
    updateMs: 0,
    rebuilds: 0,
    rebuildMs: 0,
    frames: 0,
    renderMs: 0,
    glides: 0,
    shadowUpdates: 0,
  };
  private lastMode = "";
  private readonly drawnMovers = new Map<string, Mover>();
  private parchment!: Parchment;
  private explored?: Explored;
  private survey?: SurveyCoverage;
  private exploredFor = "";
  private decorFogFor?: Explored;
  private decorFogVersion = -1;
  private mapDecor: { mesh: T.InstancedMesh; entries: { at: number; m: T.Matrix4 }[] }[] = [];
  private capitalDecor?: T.Group;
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
  private lastScene?: SceneState;
  private wasMoving = false;
  private commandPosition = new T.Vector3();
  private key = "";
  private gestures!: Gestures;
  private strategy?: { camera: T.Vector3; target: T.Vector3 };
  private selection = new T.Group();
  private preview = new T.Group();
  private previewMaterials: T.Material[] = [];
  private selectionKey = "";
  private elevation = 0;
  private selectionBox = document.createElement("div");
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
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, qualitySettings.high.pixelCap));
    this.renderer.setClearColor(0x102525);
    this.renderer.toneMapping = T.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.02;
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
      this.resourceMarks.group,
      this.movers,
      this.units.group,
      this.villagers.group,
      this.marker,
      this.selection,
      this.preview,
    );
    this.selectionBox.className = "selection-box";
    el.append(this.selectionBox);
    this.controls = new OrbitControls(this.viewCamera, this.renderer.domElement);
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
    this.viewCamera.position.copy(focusOffset());
    this.controls.target.set(0, 0, 0);
    const canvas = this.renderer.domElement;
    this.gestures = new Gestures({
      canvas,
      controls: this.controls,
      camera: this.viewCamera,
      box: this.selectionBox,
      placing: () => this.interaction.placing,
      forming: () => !!this.interaction.forming,
      form: (from, to) => this.emit({ kind: "formation", from, to }),
      commanding: () => Boolean(this.lastMode),
      mapped: () => Boolean(this.map),
      playing: () => this.interaction.playing,
      at: (x, y) => this.at(x, y),
      boxSelect: (a, b, x, y, shift) => {
        const from = { x: a, y: b }, to = { x, y };
        this.emit({ kind: "box", from, to, shift, pick: this.pickBox(from, to) });
      },
      rayAt: (x, y) => this.rayAt(x, y),
      planeAt: (x, y, height) => this.planeAt(x, y, height),
      translate: (delta) => this.translate(delta),
      nearLimit: () => this.nearLimit(),
      mapLimit: (direction) => this.mapLimit(direction),
      left: (at, x, y, shift) => {
        this.emit({ kind: "primary", point: { x, y }, shift, pick: this.pickAt(x, y, at) });
      },
      right: (at, x, y) => {
        this.emit({ kind: "secondary", point: { x, y }, pick: this.pickAt(x, y, at) });
      },
      hovering: () => this.interaction.placing || (this.interaction.playing && this.chartOpacity < .95),
      hover: (at, point) => this.emit({ kind: "hover", point, pick: {
        ground: at,
        resource: point && !this.interaction.placing ? this.pickResource(point.x, point.y) : undefined,
        units: [], towns: [],
      } }),
      redraw: () => (this.dirty = true),
      chartOpen: () => this.chartOpacity >= 0.95,
      chartClick: (x, y) => {
        const at = this.parchment.cellAt(x, y);
        if (at !== undefined) this.flyTo(at);
      },
      edge: (x, y) => this.setEdge(x, y),
      stopFlight: () => {
        this.flight = undefined;
        this.cameraTransition = undefined;
      },
    });
    window.addEventListener("pagehide", () => this.saveExploredNow());
    new ResizeObserver(() => {
      this.viewCamera.aspect = el.clientWidth / el.clientHeight;
      this.updateCameraRange();
      this.dirty = true;
      this.renderer.setSize(el.clientWidth, el.clientHeight);
      if (this.map && !this.lastMode) {
        const angle = this.viewCamera.position
          .clone()
          .sub(this.controls.target)
          .normalize();
        if (this.controls.getDistance() > this.mapLimit(angle) * 0.98)
          this.overview();
      }
    }).observe(el);
    const lastView = new T.Matrix4(), lastProjection = new T.Matrix4();
    let lastLand: Landscape | undefined, lastQuality: Quality | undefined, lastWinter: boolean | undefined;
    let grovePending = false;
    let steadyRatio = restRatio, slowFrames = 0, fastFrames = 0;
    const draw = () => {
      this.controls.update();
      const now = performance.now();
      this.advanceCamera(now);
      this.cameraRules(now);
      this.emit({ kind: "frame", now });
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
      // Adjust for sustained load even when the player is watching a stationary camera.
      if (previousFrameDrew && frameTime > 0 && frameTime < 250) {
        slowFrames = frameTime > 24 ? slowFrames + 1 : 0;
        fastFrames = frameTime < 19 ? fastFrames + 1 : 0;
        if (slowFrames >= 12) {
          steadyRatio = Math.max(Math.min(restRatio, .6), steadyRatio * .84);
          slowFrames = 0;
        } else if (fastFrames >= 360) {
          steadyRatio = Math.min(restRatio, steadyRatio + .08);
          fastFrames = 0;
        }
      } else {
        slowFrames = fastFrames = 0;
      }
      previousFrame = now;
      previousFrameDrew = false;
      const quality = qualitySettings[this.quality];
      const pixelRatio = Math.min(movingRatio, steadyRatio, quality.pixelCap);
      if (this.renderer.getPixelRatio() !== pixelRatio) {
        this.renderer.setPixelRatio(pixelRatio);
        this.dirty = true;
      }
      if (this.dirty) {
        previousFrameDrew = true;
        this.counters.frames++;
        this.dirty = false;
        this.viewCamera.updateMatrixWorld();
        const viewChanged = lastLand !== this.landscape || !lastView.equals(this.viewCamera.matrixWorld) ||
          !lastProjection.equals(this.viewCamera.projectionMatrix);
        const visibilityChanged = viewChanged || lastQuality !== this.quality || lastWinter !== this.winter;
        const hidden = this.chartOpacity >= 0.999;
        if (!hidden && (visibilityChanged || grovePending)) {
          if (viewChanged) this.landscape?.detail(this.controls.getDistance(), this.viewCamera);
          grovePending = !!this.woodland?.update(this.viewCamera, this.winter, quality.vegetation);
          lastLand = this.landscape;
          lastView.copy(this.viewCamera.matrixWorld);
          lastProjection.copy(this.viewCamera.projectionMatrix);
          lastQuality = this.quality;
          lastWinter = this.winter;
        }
        const drawStart = performance.now();
        if (!hidden) {
          const shadows = this.renderer.shadowMap;
          const requested = shadows.needsUpdate;
          this.resourceMarks.pixelRatio(this.renderer.getPixelRatio());
          this.renderer.render(this.scene, this.viewCamera);
          if (requested && !shadows.needsUpdate) this.counters.shadowUpdates++;
        }
        this.counters.renderMs += performance.now() - drawStart;
        if (viewChanged && this.inputHandlers.size) this.emit({ kind: "camera", state: this.camera() });
        if (!hidden && grovePending) this.dirty = true;
      }
      requestAnimationFrame(draw);
    };
    draw();
  }
  pos(at: number) {
    const v = xy(at);
    return this.landscape.point(v.x, v.z);
  }
  private preparedPoses = new WeakMap<ActorModel, ReturnType<typeof bakePoses>>();
  private prepared = new WeakMap<World, { landscape: Landscape; vegetation: Vegetation }>();
  private preparing = new WeakMap<World, Promise<void>>();

  prepareMap(world: World, fingerprint: string) {
    const look = mapDef(world.template).look;
    if (world === this.map) return Promise.resolve();
    let ready = this.preparing.get(world);
    if (!ready) {
      ready = this.loadScene(world, fingerprint, look.artProfile ?? "legacy");
      this.preparing.set(world, ready);
      void ready.catch(() => this.preparing.delete(world));
    }
    return ready;
  }

  private async loadScene(world: World, fingerprint: string, profile: string) {
    const spec = { template: world.template, seed: world.seed, mapSize: world.width };
    const [assets, civilians] = await Promise.all([
      loadBakedScene(spec, fingerprint).catch(() => undefined),
      this.artwork.preload(profile),
    ]);
    if (import.meta.env?.PROD && !assets)
      throw new Error("The installed map scene asset is missing or incompatible.");
    const land = await Landscape.prepare(world, this.meadow, assets?.terrain);
    for (const { file, model, gear } of civilians) {
      if (!model || this.preparedPoses.has(model)) continue;
      await new Promise(resolve => setTimeout(resolve, 0));
      const saved = assets?.poses.get(file);
      this.preparedPoses.set(model, saved ? restorePoses(model, saved) : bakePoses(model, gear));
    }
    // Painting the chart is a long job on large maps, so do it while loading.
    this.parchment.prepare(world);
    this.prepared.set(world, { landscape: land, vegetation: new Vegetation(land, this.canopy, assets?.vegetation) });
  }

  setMap(w: World) {
    const key = `${w.seed}:${w.template}:${w.width}x${w.height}`;
    if (this.key === key) return;
    this.key = key;
    this.map = w;
    const look = mapDef(w.template).look;
    const prepared = this.prepared.get(w);
    const landscape = prepared?.landscape ?? new Landscape(w, this.meadow);
    this.elevation = landscape.maxElevation * landscape.heightScale;
    this.updateCameraRange();
    this.overview();
    this.landscape?.dispose();
    this.woodland?.dispose();
    this.markerKey = this.pieceKey = this.selectionKey = "";
    this.resourceMarks.clear();
    this.units.clear();
    this.villagers.clear();
    this.scenePeople = [];
    this.personTime = undefined;
    const profile = look.artProfile ?? "legacy";
    const sky = look.reliefScale ? 0xbfcfcc : 0x102525;
    this.clearSky = sky;
    this.clearFogColor = look.reliefScale ? sky : 0x132b2b;
    this.clearFogDensity = look.reliefScale ? .00105 : .00045;
    this.weatherFog = false;
    this.applyAtmosphere();
    if (profile !== this.artwork.id) {
      for (const mover of this.drawnMovers.values()) mover.crowd?.dispose();
      this.drawnMovers.clear();
      this.concealmentDirty = true;
      this.movers.clear();
      this.villagers.use([]);
      this.build.models.use(new Map());
      const buildings = buildingFile(profile);
      if (buildings)
        loadBuildingModels(buildings).then((models) => {
          if (this.artwork.id !== profile) return;
          this.build.models.use(models);
          this.pieceKey = "";
          if (this.lastScene) this.drawScene(this.lastScene);
        }, (error) => console.warn(`Could not load building models ${buildings}.`, error));
      void this.artwork.select(profile).then((current) => {
        if (!current) return;
        this.villagers.use(this.artwork.villagers.map(({ model, gear }) => {
          if (!model) return;
          const poses = this.preparedPoses.get(model) ?? bakePoses(model, gear);
          this.preparedPoses.delete(model);
          return poses;
        }),
          (variant, person) => {
            if (profile !== "akitsu" && person.stance !== "build") return;
            const cast = this.artwork.actor("villager", variant);
            return cast && makeActor(cast.model, { ...cast, workClip: person.stance === "build" && cast.model.clips.has("Interact") ? "Interact" : "PickUp", realmColor: person.color,
              builder: person.stance === "build", offset: visualVariant(person.id, 97) / 97 });
          });
        this.syncUnits(this.scenePeople);
        this.emit({ kind: "modelsReady" });
      });
    }
    for (const obj of this.ground.children)
      if (obj instanceof T.InstancedMesh) obj.dispose();
    this.ground.clear();
    this.mapDecor = [];
    this.capitalDecor = undefined;
    this.decorFogFor = undefined;
    this.decorFogVersion = -1;
    this.picked = undefined;
    this.pickedAt = -1;
    this.landscape = landscape;
    this.prepared.delete(w);
    this.preparing.delete(w);
    this.build.landscape = this.landscape;
    for (const mover of this.drawnMovers.values()) {
      if (mover.pose)
        mover.group.position.copy(this.landscape.point(mover.pose.x, mover.pose.z));
    }
    this.woodland = prepared?.vegetation ?? new Vegetation(this.landscape, this.canopy);
    this.woodland.setForest(this.forestCells);
    this.ground.add(this.woodland.group);
    this.renderer.shadowMap.needsUpdate = true;
    this.ground.add(this.landscape.mesh);
    let decorAt = -1;
    const decor: { geo: T.BufferGeometry; c: string; m: T.Matrix4; at: number }[] = [],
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
      decor.push({ geo, c, m: d.matrix.clone(), at: decorAt });
    };
    for (const i of landscape.decorationCells) {
      decorAt = i;
      const { x, z } = xy(i);
      const ground = w.tiles.ground(i);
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
      m.computeBoundingSphere();
      this.mapDecor.push({ mesh: m, entries: g });
      this.ground.add(m);
    }
    if (w.capital >= 0) {
      this.capitalDecor = new T.Group();
      this.build.hut(this.capitalDecor, this.pos(w.capital), "#d4b983", "Capital");
      this.ground.add(this.capitalDecor);
    }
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
  setChartData(s?: ChartView) {
    this.chart = s;
    if (!s || !this.map) {
      this.updateDecorFog();
      return;
    }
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
      this.survey = new SurveyCoverage(this.explored);
      // Paint the chart while the player is busy, not at the moment they zoom out.
      window.setTimeout(() => {
        if (this.survey && this.chart) this.parchment.render(this.map, this.survey.mask, this.chart, this.explored);
      }, 1500);
    }
    if (this.explored!.mark(s.realm.sight)) {
      window.clearTimeout(this.saveTimer);
      this.saveTimer = window.setTimeout(() => this.saveExploredNow(), 4000);
    }
    this.survey?.update();
    this.updateDecorFog(this.explored);
  }
  /** Sparse authored props only; keep the same instanced batches as the lobby. */
  private updateDecorFog(explored?: Explored) {
    const version = explored?.version ?? -1;
    if (this.decorFogFor === explored && this.decorFogVersion === version) return;
    this.decorFogFor = explored;
    this.decorFogVersion = version;
    for (const { mesh, entries } of this.mapDecor) {
      let count = 0;
      for (const { at, m } of entries)
        if (!explored || explored.has(at)) mesh.setMatrixAt(count++, m);
      mesh.count = count;
      mesh.visible = count > 0;
      mesh.instanceMatrix.needsUpdate = true;
    }
    if (this.capitalDecor) this.capitalDecor.visible = !explored || explored.has(this.map.capital);
    this.renderer.shadowMap.needsUpdate = true;
    this.dirty = true;
  }
  private saveExploredNow() {
    const s = this.chart;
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
    const angle = this.viewCamera.position
        .clone()
        .sub(this.controls.target)
        .normalize(),
      limit = this.mapLimit(angle),
      distance = this.controls.getDistance(),
      ratio = distance / limit;
    this.updateFogDensity(distance);
    this.setChart(
      this.explored && this.chart
        ? T.MathUtils.smoothstep(ratio, 0.9, 0.99)
        : 0,
    );
    if (this.flight) this.fly(now);
    else this.edgeScroll(dt, distance, ratio);
    this.keepAboveGround(dt, ratio);
  }
  private setChart(opacity: number) {
    if (opacity > 0 && this.survey)
      this.parchment.render(this.map, this.survey.mask, this.chart, this.explored);
    if (opacity === this.chartOpacity) return;
    this.chartOpacity = opacity;
    this.parchment.setOpacity(opacity);
    this.dirty = true;
  }
  private edgeScroll(dt: number, distance: number, ratio: number) {
    const { x, y, since } = this.edge;
    if ((!x && !y) || ratio > 0.95 || performance.now() - since < 160) return;
    const forward = this.controls.target.clone().sub(this.viewCamera.position);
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
    const direction = this.viewCamera.position.clone().sub(this.controls.target);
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
    this.viewCamera.position.copy(target).addScaledVector(new T.Vector3().copy(zoomDirection(f.direction, distance, this.viewCamera.fov)), distance);
    this.viewCamera.lookAt(target);
    this.dirty = true;
    if (t >= 1) this.flight = undefined;
  }
  /** Keep the focus on the ground and the camera above it, so hills never swallow the view. */
  private keepAboveGround(dt: number, ratio: number) {
    const camera = this.viewCamera.position,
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
    return nearLimit(this.viewCamera.fov);
  }
  private framing() {
    return {
      width: this.map.width,
      height: this.map.height,
      elevation: this.elevation,
      fov: this.viewCamera.fov,
      aspect: this.viewCamera.aspect,
    };
  }
  private updateCameraRange() {
    if (this.map) {
      const { distance, far } = cameraRange(this.framing());
      this.controls.maxDistance = distance;
      this.viewCamera.far = far;
    }
    this.viewCamera.updateProjectionMatrix();
  }
  private mapLimit(direction: T.Vector3) {
    return mapLimit(this.framing(), direction);
  }
  overview() {
    if (!this.map) return;
    const state = overview(this.framing(), {
      position: this.viewCamera.position,
      target: this.controls.target,
    });
    this.viewCamera.position.copy(state.position);
    this.controls.target.copy(state.target);
    this.dirty = true;
  }
  private translate(delta: T.Vector3) {
    const state = translate(this.map, {
      position: this.viewCamera.position,
      target: this.controls.target,
    }, delta);
    this.viewCamera.position.copy(state.position);
    this.controls.target.copy(state.target);
    this.dirty = true;
  }
  private pointerRay(x: number, y: number) {
    const r = this.renderer.domElement.getBoundingClientRect();
    this.point.set(
      (2 * (x - r.left)) / r.width - 1,
      1 - (2 * (y - r.top)) / r.height,
    );
    this.viewCamera.updateMatrixWorld();
    this.ray.setFromCamera(this.point, this.viewCamera);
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
  private projectPoint(p: T.Vector3) {
    const r = this.renderer.domElement.getBoundingClientRect(),
      v = p.clone().project(this.viewCamera);
    return {
      x: r.left + ((v.x + 1) * r.width) / 2,
      y: r.top + ((1 - v.y) * r.height) / 2,
      visible: v.z >= -1 && v.z <= 1,
    };
  }
  setPickTargets(targets: readonly PickTarget[]) {
    this.pickTargets = targets;
  }

  setInteraction(interaction: Interaction) {
    this.interaction = interaction;
  }

  modelsReady() { return this.artwork.ready; }

  private unitPoints(box: boolean) {
    if (!this.pickTargets)
      return [
        ...[...this.drawnMovers].map(([id, mover]) => ({ id, point: mover.group.position.clone() })),
        ...this.scenePeople.map((person) => ({ id: person.id, point: this.visual(person.id) ?? this.standingPoint(person) })),
      ];
    return this.pickTargets.filter((target) => box || !target.boxOnly).map((target) => {
      const visual = this.visual(target.poseId ?? target.id);
      if (visual) return { id: target.id, point: visual };
      const point = this.pos(target.at);
      point.x += target.offsetX ?? 0;
      point.z += target.offsetZ ?? 0;
      return { id: target.id, point };
    });
  }

  private visual(id: string) {
    return this.drawnMovers.get(id)?.group.position.clone() ?? this.villagers.position(id);
  }
  pick(x: number, y: number): PickResult {
    const point = this.rayAt(x, y);
    return this.pickAt(x, y, point && this.landscape.location(point.x, point.z));
  }

  private pickAt(x: number, y: number, ground: number | undefined): PickResult {
    const hits: { id: string; distance: number }[] = [];
    for (const { id, point } of this.unitPoints(false)) {
      point.y += 0.48;
      const projected = this.projectPoint(point);
      const distance = Math.hypot(x - projected.x, y - projected.y);
      if (projected.visible && distance < 14) hits.push({ id, distance });
    }
    hits.sort((a, b) => a.distance - b.distance);
    const resource = this.pickResource(x, y);
    return { ground, ...(resource && { resource }), units: hits.map(({ id }) => ({ id })), towns: townsAt(this.sceneTowns, ground) };
  }

  private pickResource(x: number, y: number) {
    return this.resourceMarks.pick(x, y, this.viewCamera.position, (point) => this.projectPoint(point));
  }

  pickBox(from: ScreenPoint, to: ScreenPoint): PickResult {
    if (!this.map) return { units: [], towns: [] };
    const contains = (point: T.Vector3) => {
      const p = this.projectPoint(point);
      return (
        p.visible && p.x >= Math.min(from.x, to.x) && p.x <= Math.max(from.x, to.x) &&
        p.y >= Math.min(from.y, to.y) && p.y <= Math.max(from.y, to.y)
      );
    };
    const units = this.unitPoints(true).filter(({ point }) => contains(point)).map(({ id }) => ({ id }));
    const towns = this.sceneTowns
      .filter((town) => [town.at, ...town.region].some((at) => contains(this.pos(at))))
      .map((town) => town.at);
    return { units, towns };
  }

  private drawHighlights(
    selection: {
      units: NonNullable<SelectionView["targets"]>;
      town?: number;
      destination?: number;
      key: string;
    },
    standingPositions?: ReadonlyMap<string, StandingPerson>,
  ) {
    if (selection.key === this.selectionKey) return;
    this.selectionKey = selection.key;
    for (const node of this.selection.children)
      if (node instanceof T.Line) {
        node.geometry.dispose();
        node.material.dispose();
      }
    this.selection.clear();
    this.rings.clear();
    this.trails.clear();
    for (const { id, at, path, followsPose } of selection.units) {
      const standing = standingPositions?.get(id);
      const point = this.visual(id) ?? (standing ? this.standingPoint(standing) : this.pos(at));
      const ring = this.ring(point, 0.38, "#f7d983");
      if (followsPose) this.rings.set(id, ring);
      if (path?.length) {
        const points = [point, ...path.map((cell) => this.pos(cell))].map(
          (p) => p.clone().add(new T.Vector3(0, 0.21, 0)),
        );
        const trail = new T.Line(
          new T.BufferGeometry().setFromPoints(points),
          new T.LineBasicMaterial({ color: "#d5ba6a" }),
        );
        trail.frustumCulled = false;
        this.selection.add(trail);
        if (followsPose) this.trails.set(id, trail);
      }
    }
    if (selection.town !== undefined)
      this.ring(this.pos(selection.town), 0.82, "#e6cb79");
    if (selection.destination !== undefined)
      this.ring(this.pos(selection.destination), 0.65, "#9dda9e");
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
  showPreview(view?: PreviewView) {
    if (this.previewView === view) return;
    this.previewView = view;
    for (const item of this.preview.children)
      if (item instanceof T.InstancedMesh) item.dispose();
    this.preview.clear();
    this.previewMaterials.forEach((m) => m.dispose());
    this.previewMaterials = [];
    this.dirty = true;
    if (!view) return;
    const { building: kind, at, cells, allowed, opening } = view;
    const color = allowed ? "#77dfa0" : "#f07368";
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
      // Models are queued for the next world draw; keep the ghost's in the preview.
      this.build.models.flush(this.preview);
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
  private standingPoint(person: StandingPerson) {
    const at = this.pos(person.at);
    at.x += person.offsetX;
    return at;
  }

  /** Workers on their tiles and civilians away from home, drawn apart from the town. */
  private syncUnits(people: readonly StandingPerson[]) {
    const styled = this.villagers.sync(people, this.personTime);
    const specs: UnitSpec[] = styled.fallback.map((person) => ({
      key: person.id,
      at: this.standingPoint(person),
      parts: figureModel(person.color, person.scale),
    }));
    if (this.units.sync(specs) || styled.changed) {
      this.renderer.shadowMap.needsUpdate = true;
      this.dirty = true;
    }
  }
  follow(target?: FollowTarget) {
    const mode = target?.id ?? "";
    if (target) {
        const v = this.visual(target.id) ?? this.pos(target.at);
        if (this.lastMode !== mode) {
          if (!this.lastMode)
            this.strategy = {
              camera: this.viewCamera.position.clone(),
              target: this.controls.target.clone(),
            };
          this.viewCamera.position.copy(v).add(new T.Vector3(0, 1.5, 1.0));
          this.controls.target.copy(v).add(new T.Vector3(0, 0.6, -2));
        } else {
          const delta = v.clone().sub(this.commandPosition);
          this.viewCamera.position.add(delta);
          this.controls.target.add(delta);
        }
        this.commandPosition.copy(v);
        this.controls.minDistance = 0.5;
    } else if (this.lastMode) {
      if (this.strategy) {
        this.viewCamera.position.copy(this.strategy.camera);
        this.controls.target.copy(this.strategy.target);
      }
      this.strategy = undefined;
      this.controls.minDistance = this.nearLimit();
    }
    if (mode || this.lastMode) this.dirty = true;
    this.lastMode = mode;
  }
  private drawScene(scene: SceneState) {
    this.scenePeople = scene.people;
    this.personTime = scene.personTime;
    this.sceneTowns = scene.towns ?? [];
    if (this.resourceMarks.update(scene.resources ?? [], (at) => this.pos(at))) this.dirty = true;
    const winter = scene.season === "Winter";
    const sightChanged = this.landscape.fog(scene.sight, winter, this.chart ? this.survey?.mask : undefined, this.chart ? this.survey?.field : undefined);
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
  }

  private drawMarker(selected: number) {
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
  }

  apply(scene: SceneState) {
    const started = performance.now();
    this.lastScene = scene;
    try {
      this.drawScene(scene);
      this.setSelection(scene.selection);
      this.showPreview(scene.preview);
    } finally {
      this.counters.updates++;
      this.counters.updateMs += performance.now() - started;
    }
  }

  setSelection(view: SelectionView) {
    this.portSelection = view;
    const standingPositions = new Map<string, StandingPerson>();
    const units = view.targets ?? view.units.flatMap((id) => {
      const followsPose = this.drawnMovers.has(id);
      const standing = this.scenePeople.find((person) => person.id === id);
      if (!followsPose && !standing) return [];
      if (!followsPose && standing) standingPositions.set(id, standing);
      const path = view.units.length === 1 ? view.route : [];
      return [{ id, at: standing?.at ?? 0, path, followsPose }];
    });
    for (const unit of units) {
      if (unit.followsPose || standingPositions.has(unit.id)) continue;
      const standing = this.scenePeople.find(({ id }) => id === unit.id);
      if (standing) standingPositions.set(unit.id, standing);
    }
    this.drawHighlights({
      units, town: view.town, destination: view.destination,
      key: JSON.stringify([view.town, view.destination, units.map(({ id, at, path, followsPose }) =>
        [id, followsPose ? null : at, path]), [...standingPositions.values()]]),
    }, standingPositions);
    this.drawMarker(view.ground ?? -1);
  }

  setForest(cells: readonly (readonly [number, number])[]) {
    this.forestCells = cells;
    this.woodland?.setForest(cells);
  }

  setWeatherFog(active: boolean) {
    if (this.weatherFog === active) return;
    this.weatherFog = active;
    this.applyAtmosphere();
  }

  private applyAtmosphere() {
    const color = this.weatherFog ? 0xb9c5c4 : this.clearFogColor;
    if (this.scene.fog instanceof T.FogExp2) {
      this.scene.fog.color.setHex(color);
      this.updateFogDensity(this.controls.getDistance());
    }
    this.renderer.setClearColor(this.weatherFog ? color : this.clearSky);
    this.dirty = true;
  }

  private updateFogDensity(distance: number) {
    if (!(this.scene.fog instanceof T.FogExp2)) return;
    // Keep the pre-campaign overview readable when the camera is kilometres
    // above the map. Local weather keeps its normal density near the ground.
    const density = this.weatherFog ? .021 : Math.min(this.clearFogDensity, .23 / Math.max(1, distance));
    if (density === this.scene.fog.density) return;
    this.scene.fog.density = density;
    this.dirty = true;
  }

  setPoses(poses: readonly Pose[], moved = false) {
    let changed = false, repositioned = false;
    const wanted = new Set(poses.map(({ id }) => id));
    for (const [id, mover] of this.drawnMovers) {
      if (wanted.has(id)) continue;
      mover.crowd?.dispose();
      this.movers.remove(mover.group);
      this.drawnMovers.delete(id);
      changed = true;
    }
    for (const pose of poses) {
      let mover = this.drawnMovers.get(pose.id);
      if (!mover) {
        mover = { group: new T.Group(), body: new T.Group() };
        mover.group.add(mover.body);
        this.movers.add(mover.group);
        this.drawnMovers.set(pose.id, mover);
      }
      if (mover.pose?.look !== pose.look) {
        this.drawLook(mover, pose.look);
        changed = true;
      }
      const previous = mover.pose;
      if (previous?.concealed !== pose.concealed) changed = true;
      repositioned ||= previous?.x !== pose.x || previous?.z !== pose.z || previous?.yaw !== pose.yaw;
      this.placeMover(mover, pose);
    }
    this.concealmentDirty ||= changed || repositioned;
    this.poseMoved ||= moved;
    if (changed || moved || repositioned) this.dirty = true;
    if (changed || (repositioned && !moved)) this.renderer.shadowMap.needsUpdate = true;
    if (this.portSelection && changed) {
      this.selectionKey = "";
      this.setSelection(this.portSelection);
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
      const color = look.flagColor ?? "#88877c";
      const drawFallback = (parent: T.Group) => this.build.figure(parent, new T.Vector3(), color, 1.7);
      mover.crowd = buildCrowd(look.figures, this.artwork, drawFallback, look.tint, look.flagColor);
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

  /** A single batch draws every nearby owner's concealment marker. */
  private updateConcealmentMarkers() {
    const camera = this.viewCamera.position;
    if (!this.concealmentDirty && this.concealmentCamera.equals(camera)) return;
    this.concealmentDirty = false;
    this.concealmentCamera.copy(camera);
    const visible = [...this.drawnMovers.values()].filter(mover =>
      mover.pose?.concealed && mover.group.position.distanceToSquared(camera) < 120 * 120,
    );
    if (!visible.length) {
      if (this.concealmentMarkers?.count) {
        this.concealmentMarkers.count = 0;
        this.dirty = true;
      }
      return;
    }
    if (!this.concealmentMarkers || this.concealmentMarkers.instanceMatrix.count < visible.length) {
      if (this.concealmentMarkers) {
        this.scene.remove(this.concealmentMarkers);
        this.concealmentMarkers.dispose();
      }
      const capacity = 2 ** Math.ceil(Math.log2(visible.length));
      this.concealmentMarkers = new T.InstancedMesh(this.concealmentGeometry, this.concealmentMaterial, capacity);
      this.concealmentMarkers.instanceMatrix.setUsage(T.DynamicDrawUsage);
      this.concealmentMarkers.frustumCulled = false;
      this.concealmentMarkers.renderOrder = 12;
      this.scene.add(this.concealmentMarkers);
    }
    const markers = this.concealmentMarkers;
    markers.count = visible.length;
    visible.forEach(({ group }, i) => {
      const { x, y, z } = group.position;
      this.concealmentMatrix.setPosition(x, y + .18, z);
      markers.setMatrixAt(i, this.concealmentMatrix);
    });
    markers.instanceMatrix.needsUpdate = true;
    this.dirty = true;
  }

  private glideFrame(now: number) {
    const gap = now - this.poseFrameAt;
    const dt = Math.min(gap, 100) / 1000;
    this.poseFrameAt = now;
    this.updateConcealmentMarkers();
    if (!this.drawnMovers.size && !this.villagers.size) return;
    const peopleMoved = this.villagers.step(dt, gap > 750, this.viewCamera.position);
    let moved = this.poseMoved || peopleMoved;
    this.poseMoved = false;
    for (const mover of this.drawnMovers.values()) {
      const pose = mover.pose;
      const near = mover.group.position.distanceToSquared(this.viewCamera.position) < 120 * 120;
      if (
        pose && mover.crowd &&
        near &&
        mover.crowd.update(dt, pose.speed, pose.moving, pose.concealed)
      ) moved = true;
    }
    if (moved) {
      this.counters.glides++;
      this.dirty = true;
      this.moveSelection();
      if (this.lastMode)
        this.followCommand();
      // The shadow map is only redrawn on request; a few times a second is enough.
      if (now - this.shadowAt > qualitySettings[this.quality].shadowInterval) {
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
      const at = this.visual(id);
      if (at) ring.position.set(at.x, at.y + 0.19, at.z);
    }
    for (const [id, trail] of this.trails) {
      const at = this.visual(id);
      if (!at) continue;
      const points = trail.geometry.getAttribute("position");
      points.setXYZ(0, at.x, at.y + 0.21, at.z);
      points.needsUpdate = true;
    }
  }
  private followCommand() {
    const v = this.visual(this.lastMode);
    if (!v) return;
    const delta = v.clone().sub(this.commandPosition);
    this.viewCamera.position.add(delta);
    this.controls.target.add(delta);
    this.commandPosition.copy(v);
  }
  camera(): CameraState {
    const { x, y, z } = this.viewCamera.position;
    const target = this.controls.target;
    return { position: { x, y, z }, target: { x: target.x, y: target.y, z: target.z } };
  }

  setCamera(state: CameraState, animate = false) {
    this.flight = undefined;
    this.cameraTransition = animate ? { start: performance.now(), from: this.camera(), to: state } : undefined;
    if (!animate) {
      this.viewCamera.position.copy(state.position);
      this.controls.target.copy(state.target);
      this.dirty = true;
    }
  }

  private advanceCamera(now: number) {
    const transition = this.cameraTransition;
    if (!transition) return;
    const t = T.MathUtils.clamp((now - transition.start) / 650, 0, 1);
    const eased = t * t * (3 - 2 * t);
    this.viewCamera.position.copy(transition.from.position).lerp(transition.to.position, eased);
    this.controls.target.copy(transition.from.target).lerp(transition.to.target, eased);
    this.dirty = true;
    if (t === 1) this.cameraTransition = undefined;
  }

  project(world: GroundPoint) {
    if (!this.landscape) return undefined;
    const { x, y, visible } = this.projectPoint(this.landscape.point(world.x, world.z));
    return visible ? { x, y } : undefined;
  }

  setQuality(tier: Quality) {
    if (this.quality === tier) return;
    this.quality = tier;
    this.villagers.setShadows(tier === "high");
    this.renderer.shadowMap.needsUpdate = true;
    this.dirty = true;
  }

  onInput(handler: (input: PortInput) => void): () => void {
    this.inputHandlers.add(handler);
    return () => { this.inputHandlers.delete(handler); };
  }

  private emit(input: PortInput) {
    for (const handler of this.inputHandlers) handler(input);
  }

  /** Render and update counters for the performance check; read-only. */
  stats() {
    const info = this.renderer.info;
    return {
      ...this.counters,
      quality: this.quality,
      pixelRatio: this.renderer.getPixelRatio(),
      bufferPixels: this.renderer.domElement.width * this.renderer.domElement.height,
      calls: info.render.calls,
      triangles: info.render.triangles,
      geometries: info.memory.geometries,
      textures: info.memory.textures,
      pieces: this.pieces.children.length,
      units: this.units.size + this.villagers.size,
      styledUnits: this.villagers.size,
      artProfile: this.artwork.id,
      unitBuilds: this.units.builds,
      unitChanges: this.units.changes,
      movers: this.drawnMovers.size,
    };
  }
  chartExplored() { return this.chart ? this.explored : undefined; }
  chartCoverage() { return this.chart ? this.survey?.mask : undefined; }

  chartCorners() {
    const plane = new T.Plane(new T.Vector3(0, 1, 0));
    this.viewCamera.updateMatrixWorld();
    const halfX = (this.map?.width ?? 0) / 2,
      halfZ = (this.map?.height ?? 0) / 2;
    return [
      [-1, 1],
      [1, 1],
      [1, -1],
      [-1, -1],
    ].map(([x, y]) => {
      const ray = new T.Raycaster();
      ray.setFromCamera(new T.Vector2(x, y), this.viewCamera);
      const p =
        ray.ray.intersectPlane(plane, new T.Vector3()) ??
        ray.ray.at(this.viewCamera.far, new T.Vector3());
      return { x: p.x + halfX, z: p.z + halfZ };
    });
  }
  panTo(at: number) {
    if (this.lastMode) return;
    const target = this.pos(at);
    this.viewCamera.position.add(target.clone().sub(this.controls.target));
    this.controls.target.copy(target);
    this.dirty = true;
  }
  focus(at: number) {
    const p = this.pos(at);
    this.controls.target.copy(p);
    this.viewCamera.position.copy(p).add(focusOffset(this.viewCamera.fov));
    this.viewCamera.lookAt(p);
    this.renderer.shadowMap.needsUpdate = true;
    this.sunlight.target.position.copy(p);
    this.sunlight.position.copy(p).add(new T.Vector3(-12, 21, 8));
    this.dirty = true;
  }
}
