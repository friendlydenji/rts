import * as T from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { clone } from "three/examples/jsm/utils/SkeletonUtils.js";

export type ActorModel = {
  scene: T.Group;
  clips: ReadonlyMap<string, T.AnimationClip>;
};

export async function loadActor(file: string): Promise<ActorModel> {
  const gltf = await new GLTFLoader().loadAsync(file);
  return { scene: gltf.scene, clips: new Map(gltf.animations.map((clip) => [clip.name, clip])) };
}

export function disposeActor(model: ActorModel) {
  const geometries = new Set<T.BufferGeometry>();
  const materials = new Set<T.Material>();
  const textures = new Set<T.Texture>();
  model.scene.traverse((node) => {
    if (!(node instanceof T.Mesh)) return;
    geometries.add(node.geometry);
    for (const material of Array.isArray(node.material) ? node.material : [node.material])
      materials.add(material);
  });
  for (const material of materials) {
    for (const value of Object.values(material)) if (value instanceof T.Texture) textures.add(value);
    material.dispose();
  }
  for (const texture of textures) texture.dispose();
  for (const geometry of geometries) geometry.dispose();
}

export type ActorClips = Readonly<{ idle: string; walk: string; run?: string; sit?: string; stealthIdle?: string; stealthWalk?: string }>;
export function hideEquipment(root: T.Group, gear: readonly string[], carried?: readonly string[]) {
  root.traverse((node) => {
    if (gear.includes(node.name) && !carried?.includes(node.name)) node.visible = false;
  });
}

// Tiles per second at which one stride cycle of each clip looks right at figure scale.
const WALK_SPEED = 0.7;
const RUN_SPEED = 1.3;
const RUN_FROM = 1.6;

const toolHandle = new T.CylinderGeometry(.018, .024, .31, 6);
const toolHead = new T.BoxGeometry(.18, .078, .076);
const toolWood = new T.MeshStandardMaterial({ color: "#805335" });
const toolIron = new T.MeshStandardMaterial({ color: "#514e4a" });

export type ActorOptions = {
  /** Meshes to show among the weapons and shields in the file. */
  carry?: readonly string[];
  gear: readonly string[];
  clips: ActorClips;
  seated?: boolean;
  workClip?: string;
  builder?: boolean;
  /** Multiplies the colours, used for formations that are not ours. */
  tint?: number;
  accentMaterial?: string;
  realmColor?: string;
  /** 0 to 1, so a crowd does not step in unison. */
  offset?: number;
};

export class Actor {
  readonly root: T.Group;
  private mixer: T.AnimationMixer;
  private idle: T.AnimationAction;
  private work?: T.AnimationAction;
  private walk: T.AnimationAction;
  private run: T.AnimationAction;
  private stealthIdle?: T.AnimationAction;
  private stealthWalk?: T.AnimationAction;
  private current?: T.AnimationAction;
  private seated: boolean;
  private offset: number;
  private rest = 0.5;
  private owned: T.Material[] = [];

  constructor(template: ActorModel, options: ActorOptions) {
    this.root = clone(template.scene) as T.Group;
    this.seated = !!options.seated;
    this.offset = options.offset ?? 0;
    hideEquipment(this.root, options.gear, options.carry);
    const tint = options.tint === undefined ? undefined : new T.Color(options.tint);
    const realm = options.realmColor && new T.Color(options.realmColor);
    const tintedMaterials = new Map<T.Material, T.Material>();
    this.root.traverse((node) => {
      if (!(node instanceof T.Mesh)) return;
      node.castShadow = true;
      const applyColor = (source: T.Material) => {
        const color = source.name === options.accentMaterial && realm ? realm : tint;
        if (!color || !(source instanceof T.MeshStandardMaterial)) return source;
        const cached = tintedMaterials.get(source);
        if (cached) return cached;
        const material = source.clone();
        material.color.multiply(color);
        tintedMaterials.set(source, material);
        this.owned.push(material);
        return material;
      };
      node.material = Array.isArray(node.material) ? node.material.map(applyColor) : applyColor(node.material);
    });
    if (options.builder) {
      const grip = this.root.getObjectByName("handslotr") ?? this.root.getObjectByName("handslot.r");
      if (grip) {
        const handle = new T.Mesh(toolHandle, toolWood), head = new T.Mesh(toolHead, toolIron);
        handle.position.y = .11;
        head.position.y = .26;
        grip.add(handle, head);
      }
    }
    this.mixer = new T.AnimationMixer(this.root);
    const action = (name: string) => this.mixer.clipAction(template.clips.get(name)!);
    this.idle = action(options.clips.idle);
    if (options.workClip && template.clips.has(options.workClip)) this.work = action(options.workClip);
    this.walk = action(options.clips.walk);
    this.run = options.clips.run ? action(options.clips.run) : this.walk;
    if (options.clips.stealthIdle && template.clips.has(options.clips.stealthIdle))
      this.stealthIdle = action(options.clips.stealthIdle);
    if (options.clips.stealthWalk && template.clips.has(options.clips.stealthWalk))
      this.stealthWalk = action(options.clips.stealthWalk);
    if (this.seated) {
      const sit = action(options.clips.sit!);
      sit.play();
      this.mixer.update(0);
      this.current = sit;
    }
  }

  /** Advance the animation. Returns false once the figure is at rest and needs no redraw. */
  update(dt: number, moving: boolean, speed: number, working = false, concealed = false) {
    if (this.seated) return false;
    const want = concealed
      ? (moving ? this.stealthWalk ?? this.walk : this.stealthIdle ?? this.idle)
      : !moving ? (working && this.work ? this.work : this.idle) : speed > RUN_FROM ? this.run : this.walk;
    if (want !== this.current) {
      want.reset().play();
      want.time = (this.offset * want.getClip().duration) % want.getClip().duration;
      this.current?.crossFadeTo(want, 0.2, false);
      this.current = want;
      this.rest = 0.5;
    }
    if (moving) {
      const ref = want === this.run && this.run !== this.walk ? RUN_SPEED : WALK_SPEED;
      want.timeScale = Math.min(2.4, Math.max(0.6, speed / ref));
      this.rest = 0.5;
    } else if (!this.work) {
      this.rest -= dt;
      if (this.rest <= 0) return false;
    }
    this.mixer.update(dt);
    return true;
  }

  dispose() {
    this.mixer.stopAllAction();
    this.mixer.uncacheRoot(this.root);
    this.root.traverse((node) => {
      if (node instanceof T.SkinnedMesh) node.skeleton.dispose();
    });
    for (const material of this.owned) material.dispose();
  }
}

export function makeActor(template: ActorModel, options: ActorOptions) {
  const { idle, walk, run, sit } = options.clips;
  const required = [idle, walk, ...(run ? [run] : []), ...(options.seated ? [sit] : [])];
  if (required.some((clip) => !clip || !template.clips.has(clip))) return undefined;
  return new Actor(template, options);
}
