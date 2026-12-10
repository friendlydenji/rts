import type { Snapshot } from "../../src/sim";
import type { World } from "../../src/world";
import type { GroundPoint } from "../core/types";
import type { RenderPort } from "./port";

/** Snapshot-based client wiring retained until Session owns it. */
export interface Board extends Pick<RenderPort, "stats" | "showPreview"> {
  placing: boolean;
  onLeft: (at: number, unit: string | undefined, shift: boolean, town?: number) => void;
  onRight: (at: number | undefined, enemy?: string) => void;
  onBox: (units: string[], towns: number[], shift: boolean) => void;
  onHover: (at: number | undefined) => void;
  onCameraDraw?: () => void;
  update(world: World, snapshot?: Snapshot, selected?: number): void;
  select(ids: string[], town?: number, destination?: number): void;
  chartCorners(): GroundPoint[];
  panTo(at: number): void;
  focus(at: number): void;
  overview(): void;
  cancelGesture(): void;
}
