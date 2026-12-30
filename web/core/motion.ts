import type { Snapshot } from "../../src/sim";
import { xy } from "../../src/world";
import type { Pose } from "../render/port";
import { arrange, convoyLoad, isCrowd, layout, signature, type Troops } from "./formation";
import { Glide, traveled, type Pt } from "./glide";
import { colors } from "./looks";
import { canSelectParty } from "./selection";

type Realm = NonNullable<Snapshot["realm"]>;
type Party = Pick<Realm["parties"][number],
  "id" | "at" | "path" | "kind" | "people" | "types" | "stock" | "capacity"
> & { insideTown?: number; formation?: Realm["parties"][number]["formation"]; hidden?: boolean; fieldWorking?: boolean };
type Contact = Pick<Realm["contacts"][number], "key" | "at" | "live" | "types">;
type MotionSnapshot = Pick<Snapshot, "time" | "you"> & {
  members: readonly Pick<Snapshot["members"][number], "id">[];
  realm: { parties: readonly Party[]; contacts: readonly Contact[] } | null;
};
type Target = Troops & {
  at: number;
  path: readonly number[];
  color: string;
  scale: number;
  flag: boolean;
  live: boolean;
  own: boolean;
  offset: Pt;
  tint?: number;
  concealed?: boolean;
  formation?: Party["formation"];
};
type Track = {
  glide: Glide;
  at: number;
  path: readonly number[];
  live: boolean;
  lookKey: string;
  look: Pose["look"];
  movedAt: number;
  speed: number;
  facing?: number;
  concealed?: boolean;
};

const centered: Pt = { x: 0, z: 0 };

function partyOffsets(parties: readonly Party[]) {
  const groups = new Map<number, string[]>();
  const offsets = new Map<string, Pt>();
  for (const party of parties) {
    if (!canSelectParty(party, true)) continue;
    const group = groups.get(party.at) ?? [];
    group.push(party.id);
    groups.set(party.at, group);
  }
  for (const group of groups.values()) {
    if (group.length < 2) continue;
    const center = (Math.min(group.length, 5) - 1) * 0.5;
    group.forEach((id, i) => {
      offsets.set(id, { x: ((i % 5) - center) * 0.52, z: Math.floor(i / 5) * 0.46 });
    });
  }
  return offsets;
}

function appearance(target: Target, modelsReady: boolean, civilians: boolean): [string, Pose["look"]] {
  const shaped = target.formation && target.kind !== "Convoy";
  const visible = shaped && target.people ? Math.max(target.people, Math.min(4, target.people) * (target.kind === "Army" ? 6 : 3)) : target.people;
  const figures = modelsReady && isCrowd(target.kind, civilians || !!shaped) ? layout({ ...target, people: visible }, civilians || !!shaped) : [];
  if (shaped) arrange(figures, target.formation!.shape, target.formation!.width);
  const look: Pose["look"] = figures.length
    ? { kind: "crowd", figures, tint: target.tint, flagColor: target.flag ? target.color : undefined }
    : {
        kind: target.kind === "Vessel" ? "vessel" : "party",
        color: target.color, scale: target.scale, flag: target.flag,
      };
  const key = [target.color, target.kind === "Vessel", target.flag, target.scale, target.tint, signature(figures)].join("|");
  return [key, look];
}

function contactTarget(contact: Contact): Target {
  return {
    at: contact.at, path: [], kind: "Army", types: contact.types,
    color: contact.live ? "#be674e" : "#88877c", scale: 0.9,
    flag: false, own: false, live: contact.live, offset: centered,
    tint: contact.live ? 0xe0907e : 0x9c9c94,
  };
}

/** Plays back formation snapshots using world coordinates and an explicit frame clock. */
export class Motion {
  private readonly tracks = new Map<string, Track>();
  private offsets = new Map<string, Pt>();
  private lastTick = -1;

  constructor(private frameAt: number) {}

  offset(id: string): Readonly<Pt> {
    return this.offsets.get(id) ?? centered;
  }

  sync(snapshot: MotionSnapshot | undefined, modelsReady: boolean, civilians = false) {
    const wanted = new Map<string, Target>();
    const realm = snapshot?.realm;
    this.offsets = partyOffsets(realm?.parties ?? []);
    if (realm && snapshot) {
      const color = colors[snapshot.members.findIndex((member) => member.id === snapshot.you)];
      for (const party of realm.parties) {
        if (!canSelectParty(party, true)) continue;
        wanted.set(party.id, {
          at: party.at, path: party.path, color, scale: 1, flag: true, own: true, live: true,
          offset: this.offsets.get(party.id) ?? centered,
          concealed: party.hidden, formation: party.formation, kind: party.kind, people: party.people, types: party.types,
          carts: party.stock.carts, load: convoyLoad(party.stock, party.capacity),
        });
      }
      for (const contact of realm.contacts)
        wanted.set("seen:" + contact.key, contactTarget(contact));
    }

    let changed = false;
    for (const id of this.tracks.keys())
      if (!wanted.has(id)) {
        this.tracks.delete(id);
        changed = true;
      }

    const time = snapshot?.time ?? -1;
    const jumped = this.lastTick >= 0 && Math.abs(time - this.lastTick) > 3;
    this.lastTick = time;
    for (const [id, target] of wanted) {
      const [lookKey, look] = appearance(target, modelsReady, civilians);
      const track = this.tracks.get(id);
      if (!track) {
        this.tracks.set(id, {
          glide: new Glide(xy(target.at), target.offset),
          at: target.at, path: target.path, live: target.live,
          lookKey, look, movedAt: -Infinity, speed: 1, facing: target.formation?.yaw, concealed: target.concealed,
        });
        changed = true;
        continue;
      }
      if (track.at !== target.at) {
        const point = xy(target.at);
        if (jumped || (!target.own && !(track.live && target.live)))
          track.glide.place(point);
        else if (target.own)
          track.glide.push(traveled(track.at, track.path, target.at).map(xy));
        else track.glide.push([point]);
        changed = true;
      }
      if (track.facing !== target.formation?.yaw || track.concealed !== target.concealed) changed = true;
      track.concealed = target.concealed;
      track.facing = target.formation?.yaw;
      track.at = target.at;
      track.path = target.path;
      track.live = target.live;
      track.glide.setOffset(target.offset.x, target.offset.z);
      if (track.lookKey !== lookKey) {
        track.lookKey = lookKey;
        track.look = look;
        changed = true;
      }
    }
    return { changed, poses: this.poses() };
  }

  frame(now: number) {
    const gap = now - this.frameAt;
    this.frameAt = now;
    const dt = Math.min(gap, 100) / 1000;
    const stale = gap > 750;
    let moved = false;
    for (const track of this.tracks.values()) {
      if (stale) track.glide.finish();
      if (track.glide.step(dt) || stale) moved = true;
      if (track.glide.moving) {
        track.movedAt = now;
        track.speed = track.glide.velocity;
      }
    }
    return { poses: this.poses(), dt, moved };
  }

  private poses(): Pose[] {
    const poses: Pose[] = [];
    for (const [id, { glide, look, speed, movedAt, facing, concealed }] of this.tracks)
      poses.push({
        id, x: glide.x + glide.ox, z: glide.z + glide.oz, yaw: this.frameAt - movedAt < 400 ? glide.yaw : facing ?? glide.yaw,
        speed, moving: this.frameAt - movedAt < 400, look, ...(concealed && { concealed: true }),
      });
    return poses;
  }
}
