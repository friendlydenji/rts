import { mapDef } from "../../src/mapdefs";
import type { Snapshot } from "../../src/sim";
import { cell, climate, type World } from "../../src/world";
import type { CameraState, PickTarget, PortInput, PreviewView, RenderPort, SelectionView } from "../render/port";
import { Motion } from "./motion";
import { boxUnits, primaryPick, secondaryPick } from "./pick";
import { deriveScene } from "./scene";
import type { Quality } from "./quality";
import { canSelectParty, deriveSelection } from "./selection";

export class Session {
  private snapshot?: Snapshot;
  private styledCivilians = false;
  private world?: World;
  private readonly motion: Motion;
  private readonly unsubscribe: () => void;
  private moving = new Set<string>();
  private chosen: SelectionView = { units: [], route: [] };
  private preview?: PreviewView;
  private placing = false;
  private forming = false;
  private active = false;
  private weatherFog = false;
  private forestKey = "";
  selectedUnits: string[] = [];
  onPrimary?: (ground: number, unit: string | undefined, shift: boolean, town?: number, resource?: string) => void;
  onSecondary?: (ground: number | undefined, enemy?: string, resource?: string) => void;
  onBox?: (units: string[], towns: number[], shift: boolean) => void;
  onHover?: (ground: number | undefined) => void;
  onResourceHover?: (resource?: string) => void;
  onFormation?: (from: number, to: number) => void;
  onCameraDraw?: () => void;

  constructor(private readonly port: RenderPort, now = 0) {
    this.motion = new Motion(now);
    this.unsubscribe = port.onInput((input) => this.input(input));
  }

  dispose() { this.unsubscribe(); }

  update(world: World, snapshot?: Snapshot, ground = -1) {
    const changedMap = world !== this.world;
    this.world = world;
    this.snapshot = snapshot;
    this.chosen = { ...this.chosen, ground: ground >= 0 ? ground : undefined };
    if (changedMap) {
      this.styledCivilians = Boolean(mapDef(world.template).look.artProfile);
      this.port.setMap(world);
    }
    this.active = Boolean(snapshot?.active);
    this.port.setInteraction({ playing: this.active, placing: this.placing, ...(this.forming && { forming: true }) });
    const realm = snapshot?.realm;
    if (realm) {
      this.selectedUnits = this.selectedUnits.filter((id) =>
        realm.parties.some((party) => party.id === id &&
          (canSelectParty(party, true) || party.leavesTown)) ||
        realm.civilians.some((person) => "civil:" + person.id === id) ||
        realm.residentGroups.some((group) => group.id === id),
      );
    }
    this.port.setChartData(snapshot && realm ? {
      time: snapshot.time,
      you: snapshot.you,
      realm: {
        sight: realm.sight,
        towns: realm.towns.map(({ at, name }) => ({ at, name })),
        foreignTowns: realm.foreignTowns.map(({ at }) => ({ at })),
        contacts: realm.contacts.map(({ at, live }) => ({ at, live })),
        parties: realm.parties.map(({ at }) => ({ at })),
      },
    } : undefined);
    const motion = this.motion.sync(snapshot, this.port.modelsReady(), this.styledCivilians);
    this.moving = new Set(motion.poses.map(({ id }) => id));
    const scene = deriveScene(world, snapshot, { selection: this.selection(), preview: this.preview, explored: this.port.chartExplored() });
    this.port.apply({ ...scene, towns: realm?.towns.map(({ at, region, radius }) => ({ at, region, radius })) });
    if (changedMap || motion.changed) this.port.setPoses(motion.poses);
    this.port.setPickTargets(this.targets());
    const command = realm?.parties.find(({ id }) => id === realm.command);
    this.port.follow(command ? { id: command.id, at: command.at } : undefined);
    this.updateWeather(this.port.camera(), changedMap);
    this.updateForest(realm?.forest ?? [], changedMap);
  }

  private updateForest(cells: readonly (readonly [number, number])[], force: boolean) {
    // A cheap signature stands in for comparing every pair each second.
    let sum = 0;
    for (const [at, density] of cells) sum = (sum + at * 31 + Math.round(density * 100)) | 0;
    const key = cells.length + ":" + sum;
    if (key === this.forestKey && !force) return;
    this.forestKey = key;
    this.port.setForest(cells);
  }

  private updateWeather(camera: CameraState, force = false) {
    const world = this.world;
    let fog = false;
    if (world && this.snapshot?.active && mapDef(world.template).weather.fog) {
      const x = Math.max(0, Math.min(world.width - 1, Math.round(camera.target.x + (world.width - 1) / 2)));
      const z = Math.max(0, Math.min(world.height - 1, Math.round(camera.target.z + (world.height - 1) / 2)));
      fog = climate(world, cell(x, z), this.snapshot.time) === "Fog";
    }
    if (fog !== this.weatherFog || force) {
      this.weatherFog = fog;
      this.port.setWeatherFog(fog);
    }
  }

  private selection(): SelectionView {
    const picked = deriveSelection(this.snapshot?.realm, this.chosen, (id) => this.moving.has(id));
    return { ...this.chosen, targets: picked.units };
  }

  private targets(): PickTarget[] {
    const realm = this.snapshot?.realm;
    if (!realm) return [];
    return [
      ...realm.parties.map(({ id, at }) => {
        const offset = this.motion.offset(id);
        return { id, at, poseId: id, offsetX: offset.x, offsetZ: offset.z };
      }),
      ...realm.civilians.map(({ id, at }) => ({ id: "civil:" + id, at })),
      ...realm.contacts.map(({ key, at }) => ({ id: key, at, poseId: "seen:" + key })),
      ...realm.residentGroups.map(({ id, at }) => ({ id, at })),
    ];
  }

  private input(event: PortInput) {
    const realm = this.snapshot?.realm;
    switch (event.kind) {
      case "primary": {
        const raw = event.pick ?? this.port.pick(event.point.x, event.point.y);
        const pick = primaryPick(raw, realm);
        if (pick) this.onPrimary?.(pick.ground, pick.unit, event.shift, pick.town, raw.resource);
        break;
      }
      case "secondary": {
        const raw = event.pick ?? this.port.pick(event.point.x, event.point.y);
        const pick = secondaryPick(raw, realm);
        this.onSecondary?.(pick.ground, pick.enemy, raw.resource);
        break;
      }
      case "formation":
        this.onFormation?.(event.from, event.to);
        break;
      case "box": {
        const raw = event.pick ?? this.port.pickBox(event.from, event.to);
        this.onBox?.(boxUnits(raw, realm), [...raw.towns], event.shift);
        break;
      }
      case "hover":
        if (this.placing) {
          this.onResourceHover?.();
          this.onHover?.(event.pick ? event.pick.ground : event.point ? this.port.pick(event.point.x, event.point.y).ground : undefined);
        } else this.onResourceHover?.(event.pick?.resource);
        break;
      case "camera":
        this.updateWeather(event.state);
        this.onCameraDraw?.();
        break;
      case "frame": {
        const frame = this.motion.frame(event.now);
        if (frame.poses.length) this.port.setPoses(frame.poses, frame.moved);
        break;
      }
      case "modelsReady": {
        const motion = this.motion.sync(this.snapshot, this.port.modelsReady(), this.styledCivilians);
        if (motion.changed) this.port.setPoses(motion.poses);
        break;
      }
    }
  }

  setPlacing(placing: boolean) {
    if (this.placing === placing) return;
    this.placing = placing;
    this.port.setInteraction({ playing: this.active, placing, ...(this.forming && { forming: true }) });
  }

  setForming(forming: boolean) {
    if (forming === this.forming) return;
    this.forming = forming;
    this.port.setInteraction({ playing: this.active, placing: this.placing, ...(forming && { forming }) });
  }

  select(ids: string[], town?: number, destination?: number) {
    this.chosen = { ...this.chosen, units: ids, town, destination };
    this.port.setSelection(this.selection());
  }

  showPreview(view?: PreviewView) {
    this.preview = view;
    this.port.showPreview(view);
  }

  setQuality(tier: Quality) { this.port.setQuality(tier); }
  stats() { return this.port.stats(); }
  chartExplored() { return this.port.chartExplored(); }
  chartCoverage() { return this.port.chartCoverage(); }
  chartCorners() { return this.port.chartCorners(); }
  panTo(at: number) { this.port.panTo(at); }
  focus(at: number) { this.port.focus(at); }
  overview() { this.port.overview(); }
  cancelGesture() { this.port.cancelGesture(); }
}
