import type { Building, World, seasonAt } from "../../src/world";
import type { Figure } from "../core/formation";
import type { CellId, GroundPoint, ScreenPoint, UnitId, Vec3 } from "../core/types";

export type Quality = "low" | "high";
export type CameraState = Readonly<{ position: Vec3; target: Vec3 }>;
export type SightSource = readonly [at: CellId, radius: number];

export type ScenePiece =
  | Readonly<{ kind: "flag"; at: CellId; color: string }>
  | Readonly<{ kind: "city"; at: CellId; fortified: boolean; population: number }>
  | Readonly<{ kind: "house"; at: GroundPoint; color: string }>
  | Readonly<{ kind: "district"; building: Building; at: CellId; complete: boolean; cells: readonly CellId[] }>
  | Readonly<{ kind: "field"; at: CellId; stage: 0 | 1 | 2 | 3; rye: boolean }>;

export type StandingPerson = Readonly<{
  id: UnitId;
  at: CellId;
  offsetX: number;
  color: string;
  scale: number;
}>;

export type SelectionView = Readonly<{
  units: readonly UnitId[];
  town?: CellId;
  ground?: CellId;
  destination?: CellId;
  route: readonly CellId[];
}>;

export type PreviewView = Readonly<{
  building: Building;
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
  towns?: readonly Readonly<{ at: CellId; region: readonly CellId[]; radius: number }>[];
  people: readonly StandingPerson[];
  preview?: PreviewView;
  selection: SelectionView;
}>;

type FormationLook =
  | Readonly<{ kind: "crowd"; figures: readonly Readonly<Figure>[]; tint?: number; flagColor?: string }>
  | Readonly<{ kind: "vessel" | "party"; color: string; scale: number; flag: boolean }>;

export type Pose = Readonly<GroundPoint & {
  id: UnitId;
  yaw: number;
  speed: number;
  moving: boolean;
  look: FormationLook;
}>;

/** Candidate lists are in hit order. The consumer decides which one the gesture means. */
export type PickResult = Readonly<{
  ground?: CellId;
  units: readonly Readonly<{ id: UnitId }>[];
  towns: readonly CellId[];
}>;

export type PortInput =
  | Readonly<{ kind: "primary"; point: ScreenPoint; shift: boolean }>
  | Readonly<{ kind: "secondary"; point: ScreenPoint }>
  | Readonly<{ kind: "box"; from: ScreenPoint; to: ScreenPoint; shift: boolean }>
  | Readonly<{ kind: "hover"; point?: ScreenPoint }>
  | Readonly<{ kind: "camera"; state: CameraState }>;

export type RenderStats = Readonly<{
  calls: number;
  triangles: number;
  geometries: number;
  textures: number;
  pieces: number;
  units: number;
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
  setMap(world: World): void;
  apply(scene: SceneState): void;
  setPoses(poses: readonly Pose[]): void;
  setSelection(view: SelectionView): void;
  showPreview(view?: PreviewView): void;
  setCamera(state: CameraState, animate?: boolean): void;
  camera(): CameraState;
  pick(x: number, y: number): PickResult;
  project(world: GroundPoint): ScreenPoint | undefined;
  setQuality(tier: Quality): void;
  stats(): RenderStats;
  onInput(handler: (input: PortInput) => void): () => void;
}
