/** World-space coordinates. The renderer derives ground height for an x/z position. */
export type Vec3 = Readonly<{ x: number; y: number; z: number }>;
export type GroundPoint = Readonly<{ x: number; z: number }>;
export type ScreenPoint = Readonly<{ x: number; y: number }>;

export type UnitId = string;
/** A cell index in the world's fixed stride. Towns are identified by their anchor cell. */
export type CellId = number;
