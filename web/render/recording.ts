import type { World } from "../../src/world";
import type { GroundPoint, ScreenPoint } from "../core/types";
import type {
  CameraState, ChartView, FollowTarget, Interaction, PickTarget,
  PickResult,
  PortInput,
  Pose,
  PreviewView,
  Quality,
  RenderPort,
  RenderStats,
  SceneState,
  SelectionView,
} from "./port";

type PortCall = {
  [Method in keyof RenderPort]: [method: Method, ...args: Parameters<RenderPort[Method]>];
}[keyof RenderPort];

const ZERO_STATS: RenderStats = {
  quality: "high",
  pixelRatio: 0,
  bufferPixels: 0,
  shadowUpdates: 0,
  calls: 0,
  triangles: 0,
  geometries: 0,
  textures: 0,
  pieces: 0,
  units: 0,
  unitBuilds: 0,
  unitChanges: 0,
  movers: 0,
  updates: 0,
  updateMs: 0,
  rebuilds: 0,
  rebuildMs: 0,
  frames: 0,
  renderMs: 0,
  glides: 0,
};

/** A renderer double with configurable replies and a log of calls in order. */
export class RecordingPort implements RenderPort {
  readonly calls: PortCall[] = [];
  pickResult: PickResult = { units: [], towns: [] };
  projection?: ScreenPoint;
  ready = false;
  corners: GroundPoint[] = [];
  counters: RenderStats = ZERO_STATS;
  private cameraState: CameraState = {
    position: { x: 0, y: 1, z: 0 },
    target: { x: 0, y: 0, z: 0 },
  };
  private readonly handlers = new Set<(input: PortInput) => void>();

  async prepareMap(world: World, fingerprint: string) { this.calls.push(["prepareMap", world, fingerprint]); }
  setMap(world: World) {
    this.calls.push(["setMap", world]);
  }

  apply(scene: SceneState) {
    this.calls.push(["apply", scene]);
  }

  setWeatherFog(active: boolean) { this.calls.push(["setWeatherFog", active]); }
  setForest(cells: readonly (readonly [number, number])[]) { this.calls.push(["setForest", cells]); }

  setPoses(poses: readonly Pose[], moved?: boolean) {
    this.calls.push(["setPoses", poses, moved]);
  }

  setPickTargets(targets: readonly PickTarget[]) {
    this.calls.push(["setPickTargets", targets]);
  }

  setInteraction(interaction: Interaction) {
    this.calls.push(["setInteraction", interaction]);
  }

  setChartData(chart?: ChartView) {
    this.calls.push(["setChartData", chart]);
  }

  follow(target?: FollowTarget) {
    this.calls.push(["follow", target]);
  }

  modelsReady() {
    this.calls.push(["modelsReady"]);
    return this.ready;
  }

  setSelection(view: SelectionView) {
    this.calls.push(["setSelection", view]);
  }

  showPreview(view?: PreviewView) {
    this.calls.push(["showPreview", view]);
  }

  setCamera(state: CameraState, animate?: boolean) {
    this.calls.push(["setCamera", state, animate]);
    this.cameraState = state;
  }

  camera() {
    this.calls.push(["camera"]);
    return this.cameraState;
  }

  pick(x: number, y: number) {
    this.calls.push(["pick", x, y]);
    return this.pickResult;
  }

  pickBox(from: ScreenPoint, to: ScreenPoint) {
    this.calls.push(["pickBox", from, to]);
    return this.pickResult;
  }

  chartExplored() { return undefined; }
  chartCoverage() { return undefined; }

  chartCorners() {
    this.calls.push(["chartCorners"]);
    return this.corners;
  }

  panTo(at: number) { this.calls.push(["panTo", at]); }
  focus(at: number) { this.calls.push(["focus", at]); }
  overview() { this.calls.push(["overview"]); }
  cancelGesture() { this.calls.push(["cancelGesture"]); }

  project(world: GroundPoint) {
    this.calls.push(["project", world]);
    return this.projection;
  }

  setQuality(tier: Quality) {
    this.calls.push(["setQuality", tier]);
  }

  stats() {
    this.calls.push(["stats"]);
    return this.counters;
  }

  onInput(handler: (input: PortInput) => void): () => void {
    this.calls.push(["onInput", handler]);
    this.handlers.add(handler);
    return () => {
      this.handlers.delete(handler);
    };
  }

  emit(input: PortInput) {
    if (input.kind === "camera") this.cameraState = input.state;
    for (const handler of this.handlers) handler(input);
  }
}
