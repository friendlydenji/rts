import { disposeActor, loadActor, type ActorClips, type ActorModel } from "./actors";
import type { Role } from "../../core/formation";

type ActorAsset = { file: string; gear: readonly string[]; clips: ActorClips; accentMaterial?: string };
type Cast = { asset: ActorAsset; carry?: readonly string[] };

const normalClips = { idle: "Idle", walk: "Walking_A", run: "Running_B", sit: "Sit_Chair_Idle" };
const civilianClips = { idle: "Unarmed_Idle", walk: "Walking_A" };
const swordGear = ["1H_Sword_Offhand", "Badge_Shield", "Rectangle_Shield", "Round_Shield",
  "Spike_Shield", "1H_Sword", "2H_Sword"];
const rogueGear = ["Knife_Offhand", "1H_Crossbow", "2H_Crossbow", "Knife", "Throwable"];
const knight = { file: "/models/Knight.glb", gear: swordGear, clips: normalClips };
const hood = { file: "/models/Rogue_Hooded.glb", gear: rogueGear, clips: normalClips };
const barb = { file: "/models/Barbarian.glb", clips: civilianClips,
  gear: ["1H_Axe_Offhand", "Barbarian_Round_Shield", "1H_Axe", "2H_Axe", "Mug", "Barbarian_Hat", "Barbarian_Cape"] };
const rogue = { file: "/models/Rogue.glb", clips: civilianClips, gear: [...rogueGear, "Rogue_Cape"] };
const mage = { file: "/models/Mage.glb", clips: civilianClips,
  gear: ["Spellbook", "Spellbook_open", "1H_Wand", "2H_Staff", "Mage_Hat", "Mage_Cape"] };

const akitsuCivilian = (file: string) => ({
  file: `/models/${file}.glb`, gear: [], clips: civilianClips, accentMaterial: "Realm Cloth",
});
const samurai = {
  ...akitsuCivilian("Akitsu_Samurai"),
  clips: { ...normalClips, stealthIdle: "Stealth_Idle", stealthWalk: "Stealth_Walk" },
};

type Profile = {
  troops: Readonly<Partial<Record<Role, Cast>>>;
  villagers: readonly ActorAsset[];
  /** A file of static building models, which are not actors. */
  buildings?: string;
};
const legacy: Profile = {
  troops: {
    swordsman: { asset: knight, carry: ["1H_Sword", "Rectangle_Shield"] },
    rider: { asset: knight, carry: ["1H_Sword", "Round_Shield"] },
    archer: { asset: hood, carry: ["1H_Crossbow"] },
  },
  villagers: [rogue],
};
const profiles = new Map<string, Profile>([
  ["legacy", legacy],
  ["fixture-basin", {
    troops: { ...legacy.troops, swordsman: { asset: barb, carry: ["1H_Axe", "Barbarian_Round_Shield"] } },
    villagers: [barb, rogue],
  }],
  ["fixture-grounds", { troops: legacy.troops, villagers: [mage] }],
  ["akitsu", {
    troops: { swordsman: { asset: samurai }, rider: { asset: samurai }, archer: { asset: samurai } },
    villagers: [akitsuCivilian("Akitsu_Farmer"), akitsuCivilian("Akitsu_Porter")],
    buildings: "/models/Akitsu_Buildings.glb",
  }],
]);
const fallback: Profile = { troops: {}, villagers: [] };

/** The file of building models a map's artwork profile draws its town with, if it has one. */
export const buildingFile = (id: string) => profiles.get(id)?.buildings;

/** Model files required by one map's artwork profile. */
export function artworkFiles(id: string) {
  const profile = profiles.get(id) ?? fallback;
  return new Set([...profile.villagers, ...Object.values(profile.troops).map(cast => cast.asset)].map(asset => asset.file));
}

export function visualVariant(id: string, count: number) {
  let hash = 2166136261;
  for (let i = 0; i < id.length; i++) hash = Math.imul(hash ^ id.charCodeAt(i), 16777619);
  return (hash >>> 0) % count;
}

export class Artwork {
  private name?: string;
  private revision = 0;
  private profile = fallback;
  private models = new Map<string, ActorModel>();
  constructor(private readonly load = loadActor) {}

  private warmed = new Map<string, Promise<ActorModel>>();
  async preload(id: string) {
    const profile = profiles.get(id);
    if (!profile || this.name === id) return [];
    const files = artworkFiles(id);
    for (const file of files) {
      if (this.warmed.has(file)) continue;
      const model = this.load(file);
      this.warmed.set(file, model);
      void model.catch(() => { if (this.warmed.get(file) === model) this.warmed.delete(file); });
    }
    const ready = new Map(await Promise.all([...files].map(async file =>
      [file, await this.warmed.get(file)?.catch(() => undefined)] as const)));
    return profile.villagers.map(({ file, gear }) => ({ model: ready.get(file), gear, file }));
  }

  get id() { return this.name; }
  get ready() { return this.models.size > 0; }
  get villagers() {
    return this.profile.villagers.map(({ file, gear }) => ({
      model: this.models.get(file), gear, file,
    }));
  }

  actor(role: Role, index: number) {
    const variants = this.profile.villagers;
    const cast = role === "villager" && variants.length
      ? { asset: variants[index % variants.length] }
      : this.profile.troops[role];
    if (!cast) return undefined;
    const { asset, carry } = cast;
    const model = this.models.get(asset.file);
    return model ? { model, carry, gear: asset.gear, clips: asset.clips, accentMaterial: asset.accentMaterial } : undefined;
  }

  /** Call after detaching consumers of the previous profile's assets. */
  async select(id: string) {
    const revision = ++this.revision;
    this.name = id;
    this.profile = profiles.get(id) ?? fallback;
    for (const model of this.models.values()) disposeActor(model);
    this.models.clear();
    const files = artworkFiles(id);
    const loaded = await Promise.all([...files].map(async (file) => {
      try {
        const model = this.warmed.get(file) ?? this.load(file);
        this.warmed.delete(file);
        return { file, model: await model };
      } catch (error) {
        console.warn(`Could not load character model ${file}.`, error);
        return undefined;
      }
    }));
    const current = revision === this.revision;
    for (const asset of loaded) if (asset) {
      if (current) this.models.set(asset.file, asset.model);
      else disposeActor(asset.model);
    }
    return current;
  }
}
