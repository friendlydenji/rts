import type { Explored } from "../../src/world/explored";
import type { Building, World, seasonAt } from "../../src/world";
import type { Quality } from "../core/quality";
import type { Figure } from "../core/formation";
import type { CellId, GroundPoint, ScreenPoint, UnitId, Vec3 } from "../core/types";

export type { Quality };
export type CameraState = Readonly<{ position: Vec3; target: Vec3 }>;
export type SightSource = readonly [at: CellId, radius: number];

export type ScenePiece =
  | Readonly<{ kind: "flag"; at: CellId; color: string }>
  | Readonly<{ kind: "tent"; at: CellId; color: string }>
  | Readonly<{ kind: "city"; at: CellId; fortified: boolean; population: number }>
  | Readonly<{ kind: "house"; at: GroundPoint; color: string }>
  | Readonly<{ kind: "district"; building: Building; at: CellId; complete: boolean; progress?: number; cells: readonly CellId[] }>
  | Readonly<{ kind: "field"; at: CellId; stage: 0 | 1 | 2 | 3; rye: boolean }>;

export type ResourceMark = Readonly<{
  id: string;
  at: CellId;
  kind: "wood" | "water" | "forage" | "fish" | "stone";
  depleted: boolean;
}>;

export type StandingPerson = Readonly<{
  id: UnitId;
  at: CellId;
  offsetX: number;
  stance?: "stand" | "work" | "build";
  color: string;
  scale: number;
}>;

export type SelectionView = Readonly<{
  units: readonly UnitId[];
  town?: CellId;
  ground?: CellId;
  destination?: CellId;
  route: readonly CellId[];
  targets?: readonly Readonly<{ id: UnitId; at: CellId; path?: readonly CellId[]; followsPose: boolean }>[];
}>;

export type PreviewView = Readonly<{
  building: Building | "Starting tent";
  at: CellId;
  cells: readonly CellId[];
  allowed: boolean;
  opening?: CellId;
}>;

/** Applied once per snapshot. The key identifies the static pieces. */
export type SceneState = Readonly<{
  key: string;
  season: ReturnType<typeof seasonAt>["name"];
  sight?: readonly SightSource[];
  pieces: readonly ScenePiece[];
  resources?: readonly ResourceMark[];
  towns?: readonly Readonly<{ at: CellId; region: readonly CellId[]; radius: number }>[];
  people: readonly StandingPerson[];
  personTime?: number;
  preview?: PreviewView;
  selection: SelectionView;
}>;

type FormationLook =
  | Readonly<{ kind: "crowd"; figures: readonly Readonly<Figure>[]; tint?: number; flagColor?: string }>
  | Readonly<{ kind: "vessel" | "party"; color: string; scale: number; flag: boolean }>;

export type Pose = Readonly<GroundPoint & {
  concealed?: boolean;
  id: UnitId;
  yaw: number;
  speed: number;
  moving: boolean;
  look: FormationLook;
}>;

/** Candidate lists are in hit order. The consumer decides which one the gesture means. */
export type PickResult = Readonly<{
  ground?: CellId;
  resource?: string;
  units: readonly Readonly<{ id: UnitId }>[];
  towns: readonly CellId[];
}>;

export type ChartView = Readonly<{
  time: number;
  you: string;
  realm: Readonly<{
    sight: readonly SightSource[];
    towns: readonly Readonly<{ at: CellId; name: string }>[];
    foreignTowns: readonly Readonly<{ at: CellId }>[];
    contacts: readonly Readonly<{ at: CellId; live: boolean }>[];
    parties: readonly Readonly<{ at: CellId }>[];
  }>;
}>;

export type PickTarget = Readonly<{
  id: UnitId; at: CellId; poseId?: UnitId; offsetX?: number; offsetZ?: number; boxOnly?: boolean;
}>;
export type Interaction = Readonly<{ placing: boolean; playing: boolean; forming?: boolean }>;
export type FollowTarget = Readonly<{ id: UnitId; at: CellId }>;

export type PortInput =
  | Readonly<{ kind: "formation"; from: CellId; to: CellId }>
  | Readonly<{ kind: "primary"; point: ScreenPoint; shift: boolean; pick?: PickResult }>
  | Readonly<{ kind: "secondary"; point: ScreenPoint; pick?: PickResult }>
  | Readonly<{ kind: "box"; from: ScreenPoint; to: ScreenPoint; shift: boolean; pick?: PickResult }>
  | Readonly<{ kind: "hover"; point?: ScreenPoint; pick?: PickResult }>
  | Readonly<{ kind: "camera"; state: CameraState }>
  | Readonly<{ kind: "frame"; now: number }>
  | Readonly<{ kind: "modelsReady" }>;

export type RenderStats = Readonly<{
  quality: Quality;
  pixelRatio: number;
  bufferPixels: number;
  shadowUpdates: number;
  calls: number;
  triangles: number;
  geometries: number;
  textures: number;
  pieces: number;
  units: number;
  styledUnits?: number;
  artProfile?: string;
  unitBuilds: number;
  unitChanges: number;
  movers: number;
  updates: number;
  updateMs: number;
  rebuilds: number;
  rebuildMs: number;
  frames: number;
  renderMs: number;
  glides: number;
}>;

export interface RenderPort {
  prepareMap(world: World, fingerprint: string): Promise<void>;
  setMap(world: World): void;
  apply(scene: SceneState): void;
  setWeatherFog(active: boolean): void;
  /** Forest left in the cells this room has changed, as [cell, density] pairs. Everything else is untouched. */
  setForest(cells: readonly (readonly [number, number])[]): void;
  setPoses(poses: readonly Pose[], moved?: boolean): void;
  setPickTargets(targets: readonly PickTarget[]): void;
  setInteraction(interaction: Interaction): void;
  setChartData(chart?: ChartView): void;
  follow(target?: FollowTarget): void;
  modelsReady(): boolean;
  setSelection(view: SelectionView): void;
  showPreview(view?: PreviewView): void;
  setCamera(state: CameraState, animate?: boolean): void;
  camera(): CameraState;
  pick(x: number, y: number): PickResult;
  pickBox(from: ScreenPoint, to: ScreenPoint): PickResult;
  project(world: GroundPoint): ScreenPoint | undefined;
  chartExplored(): Explored | undefined;
  chartCoverage(): Explored | undefined;
  chartCorners(): GroundPoint[];
  panTo(at: CellId): void;
  focus(at: CellId): void;
  overview(): void;
  cancelGesture(): void;
  setQuality(tier: Quality): void;
  stats(): RenderStats;
  onInput(handler: (input: PortInput) => void): () => void;
}
