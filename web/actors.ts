import * as T from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { clone } from "three/examples/jsm/utils/SkeletonUtils.js";

// Characters are KayKit "Adventurers" (CC0), see web/public/models/LICENSE-KayKit-Adventurers.txt.
export type Kind = "knight" | "rogue";
const FILES: Record<Kind, string> = {
  knight: "/models/Knight.glb",
  rogue: "/models/Rogue_Hooded.glb",
};
// The files carry every weapon as a separate mesh; each figure shows only its own.
const CARRIED: Record<Kind, readonly string[]> = {
  knight: [
    "1H_Sword_Offhand",
    "Badge_Shield",
    "Rectangle_Shield",
    "Round_Shield",
    "Spike_Shield",
    "1H_Sword",
    "2H_Sword",
  ],
  rogue: ["Knife_Offhand", "1H_Crossbow", "2H_Crossbow", "Knife", "Throwable"],
};

type Template = { scene: T.Group; clips: Map<string, T.AnimationClip> };
const templates = new Map<Kind, Template>();
let loading: Promise<boolean> | undefined;

/** Fetch the models once. Resolves to false if they cannot be used. */
export function loadActors() {
  loading ??= Promise.all(
    (Object.keys(FILES) as Kind[]).map(async (kind) => {
      const gltf = await new GLTFLoader().loadAsync(FILES[kind]);
      templates.set(kind, {
        scene: gltf.scene,
        clips: new Map(gltf.animations.map((clip) => [clip.name, clip])),
      });
    }),
  ).then(
    () => true,
    (error) => {
      console.warn("Figure models did not load; drawing simple figures.", error);
      return false;
    },
  );
  return loading;
}

export const actorsReady = () => templates.size === Object.keys(FILES).length;

// Tiles per second at which one stride cycle of each clip looks right at figure scale.
const WALK_SPEED = 0.7;
const RUN_SPEED = 1.3;
const RUN_FROM = 1.6;

export type ActorOptions = {
  /** Meshes to show among the weapons and shields in the file. */
  carry: readonly string[];
  seated?: boolean;
  /** Multiplies the colours, used for formations that are not ours. */
  tint?: number;
  /** 0 to 1, so a crowd does not step in unison. */
  offset?: number;
};

export class Actor {
  readonly root: T.Group;
  private mixer: T.AnimationMixer;
  private idle: T.AnimationAction;
  private walk: T.AnimationAction;
  private run: T.AnimationAction;
  private current?: T.AnimationAction;
  private seated: boolean;
  private offset: number;
  private rest = 0.5;
  private owned: T.Material[] = [];

  constructor(kind: Kind, options: ActorOptions) {
    const template = templates.get(kind)!;
    this.root = clone(template.scene) as T.Group;
    this.seated = !!options.seated;
    this.offset = options.offset ?? 0;
    const hide = new Set(CARRIED[kind].filter((n) => !options.carry.includes(n)));
    const tint = options.tint === undefined ? undefined : new T.Color(options.tint);
    this.root.traverse((node) => {
      if (hide.has(node.name)) node.visible = false;
      if (!(node instanceof T.Mesh)) return;
      node.castShadow = true;
      if (tint) {
        const material = (node.material as T.MeshStandardMaterial).clone();
        material.color.multiply(tint);
        node.material = material;
        this.owned.push(material);
      }
    });
    this.mixer = new T.AnimationMixer(this.root);
    const action = (name: string) => this.mixer.clipAction(template.clips.get(name)!);
    this.idle = action("Idle");
    this.walk = action("Walking_A");
    this.run = action("Running_B");
    if (this.seated) {
      const sit = action("Sit_Chair_Idle");
      sit.play();
      this.mixer.update(0);
      this.current = sit;
    }
  }

  /** Advance the animation. Returns false once the figure is at rest and needs no redraw. */
  update(dt: number, moving: boolean, speed: number) {
    if (this.seated) return false;
    const want = !moving ? this.idle : speed > RUN_FROM ? this.run : this.walk;
    if (want !== this.current) {
      want.reset().play();
      want.time = (this.offset * want.getClip().duration) % want.getClip().duration;
      this.current?.crossFadeTo(want, 0.2, false);
      this.current = want;
      this.rest = 0.5;
    }
    if (moving) {
      const ref = want === this.run ? RUN_SPEED : WALK_SPEED;
      want.timeScale = Math.min(2.4, Math.max(0.6, speed / ref));
      this.rest = 0.5;
    } else {
      this.rest -= dt;
      if (this.rest <= 0) return false;
    }
    this.mixer.update(dt);
    return true;
  }

  dispose() {
    this.mixer.stopAllAction();
    this.mixer.uncacheRoot(this.root);
    for (const material of this.owned) material.dispose();
  }
}
