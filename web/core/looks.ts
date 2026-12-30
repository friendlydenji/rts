import type { Building } from "../../src/world";

export const colors = [
  "#f3c168",
  "#8bc8ef",
  "#f08378",
  "#ba95dd",
  "#b4ce70",
  "#e1a1c1",
  "#66cccc",
  "#d98952",
];

/** One primitive of a model, placed relative to the model origin. */
export type ShapeKind = "box" | "sphere" | "cone" | "trunk" | "wheel";
export type Part<Color extends string | number = string> = Readonly<{
  shape: ShapeKind;
  c: Color;
  x: number;
  y: number;
  z: number;
  sx: number;
  sy: number;
  sz: number;
  rx?: number;
  ry?: number;
  rz?: number;
}>;
const part = <Color extends string | number>(
  shape: ShapeKind,
  c: Color,
  x: number,
  y: number,
  z: number,
  sx: number,
  sy: number,
  sz: number,
  rotation: Pick<Part, "rx" | "ry" | "rz"> = {},
): Part<Color> => ({ shape, c, x, y, z, sx, sy, sz, ...rotation });

function figureModel(c: string, k: number): Part[] {
  const parts: Part[] = [];
  for (const side of [-1, 1]) {
    parts.push(
      part("trunk", "#4e493b", side * 0.034, 0.125, 0, 0.029, 0.245, 0.033),
      part("trunk", c, side * 0.085, 0.305, 0, 0.024, 0.169, 0.028, {
        rz: side * 0.1,
      }),
    );
  }
  parts.push(
    part("trunk", c, 0, 0.291, 0, 0.069, 0.193, 0.052),
    part("sphere", "#c99a70", 0, 0.432, 0, 0.042, 0.055, 0.043),
    part("sphere", "#574c3b", 0, 0.466, -0.004, 0.043, 0.027, 0.043),
  );
  return parts.map((p) => ({
    ...p,
    x: p.x * k,
    y: p.y * k,
    z: p.z * k,
    sx: p.sx * k,
    sy: p.sy * k,
    sz: p.sz * k,
  }));
}
/** A banner on a pole, `off` to the side of the origin. */
export function flagParts(c: string, off = 0): Part[] {
  return [
    part("trunk", "#594d3b", off, 0.7, 0, 0.038, 1.4, 0.038),
    part("box", c, 0.17 + off, 1.22, 0, 0.38, 0.25, 0.035),
  ];
}

export function tentParts(color: string): Part[] {
  return [
    part("box", "#877356", 0, 0.04, 0, 1.72, 0.08, 1.89),
    part("box", "#ddc69d", -.42, .59, 0, 1.40, .07, 1.84, { rz: .92 }),
    part("box", "#e8d6b4", .42, .59, 0, 1.40, .07, 1.84, { rz: -.92 }),
    part("box", "#3b2d22", 0, .31, -.65, .65, .62, .035),
    part("box", "#5e4430", 0, .52, .78, .065, 1.04, .065),
    part("box", color, 0, .82, -.94, .31, .15, .035),
  ];
}
// Models are shared so that a unit keeps the same array while its look is the
// same, which lets the unit layer tell a move from a change of look.
const models = new Map<string, readonly Part[]>();
function shared(key: string, make: () => readonly Part[]) {
  let model = models.get(key);
  if (!model) models.set(key, (model = make()));
  return model;
}
export const figure = (c: string, scale = 1) =>
  shared(`figure/${c}/${scale}`, () => figureModel(c, scale));

export function hutParts(color: string, kind: string) {
  const tower = ["Capital", "Watchtower", "Gate"].includes(kind);
  const parts: Part[] = [
    part("box", tower ? "#b3a88d" : "#ddc49b", 0, 0.25, 0, 0.6, tower ? 0.83 : 0.54, 0.57),
    part("cone", color, 0, tower ? 0.91 : 0.65, 0, 0.57, 0.49, 0.54, { ry: Math.PI / 4 }),
    part("box", "#574f40", 0, 0.16, 0.296, 0.16, 0.32, 0.05),
  ];
  if (tower) parts.push(...flagParts(color, 0.43));
  return parts;
}

export function districtParts(kind: Building, complete: boolean) {
  if (!complete || !["Workshop", "Smithy", "Barracks", "Stable", "Granary"].includes(kind))
    return hutParts(!complete ? "#947f5d" : kind === "Boatyard" ? "#548185" : "#a25942", kind);
  const parts: Part[] = [
    part("box", "#cdb69a", 0, 0.24, 0, 1.03, 0.49, 0.72),
    part("cone", kind === "Barracks" ? "#536363" : "#8f4f36", 0, 0.68, 0, 0.8, 0.47, 0.6, { ry: Math.PI / 4 }),
  ];
  if (kind === "Workshop" || kind === "Smithy")
    parts.push(part("box", "#74665c", 0.31, 0.64, 0, 0.19, 1.25, 0.2));
  return parts;
}

export function constructionParts(kind: Building, progress: number): Part[] {
  const foundation = part("box", "#8d8170", 0, .057, 0, 1.04, .114, .84);
  const parts: Part[] = [foundation];
  const height = .15 + .65 * progress;
  for (const x of [-.46, .46]) for (const z of [-.36, .36])
    parts.push(part("box", "#816046", x, .10 + height / 2, z, .075, height, .075));
  if (progress >= .25) {
    for (const z of [-.36, .36])
      parts.push(part("box", "#ac835b", 0, .11 + height, z, 1.08, .072, .085));
    for (const x of [-.46, .46])
      parts.push(part("box", "#ac835b", x, .11 + height, 0, .08, .072, .86));
  }
  if (progress >= .55) {
    for (const x of [-.45, .45])
      parts.push(part("box", "#c6a980", x, .135 + (progress - .4) * .3, 0, .06, (progress - .4) * .6, .69));
    parts.push(part("box", "#c6a980", 0, .145 + (progress - .4) * .3, -.35, .86, (progress - .4) * .6, .06));
  }
  if (progress >= .8) {
    const roof = districtParts(kind, true).find(piece => piece.shape === "cone");
    if (roof) parts.push({ ...roof, y: .14 + height + roof.sy * .3, sz: roof.sz * (.45 + .55 * progress) });
  }
  return parts;
}

export function wallTile(complete: boolean) {
  const height = complete ? 1.15 : 0.22;
  return part("box", "#aaa092", 0, height / 2, 0, 1.28, height, 1.28);
}

type CityFeature =
  | { kind: "model"; x: number; z: number; parts: readonly Part[]; raise?: number; home?: true }
  | { kind: "field"; x: number; z: number };

export function cityLook(population: number, walls: boolean) {
  const features: CityFeature[] = [];
  const feature = (
    x: number, z: number, color: string, width: number, height: number,
    depth: number, shape: ShapeKind = "box", raise?: number,
  ) => {
    features.push({
      kind: "model", x, z, raise,
      parts: [part(shape, color, 0, height / 2, 0, width, height, depth)],
    });
  };
  for (let i = -7; i <= 7; i++) {
    feature(0, i, "#a69b7b", 0.86, 0.04, 1.05);
    if (i !== 0) feature(i, 0, "#ac9e7b", 1.05, 0.04, 0.8);
  }
  const homes = Math.min(24, 8 + Math.floor(population / 12));
  for (let i = 0; i < homes; i++) {
    features.push({
      kind: "model",
      x: -2 - (i % 4) * 1.35,
      z: -5.6 + Math.floor(i / 4) * 2.28,
      parts: hutParts(i % 3 === 0 ? "#774334" : "#ad664c", "House"),
      home: true,
    });
  }
  for (const x of [2.2, 4, 5.8])
    for (const z of [-4, -2.3]) features.push({ kind: "field", x, z });
  if (!walls) return features;
  const rock = "#c1b5a0", cap = "#80786b";
  for (let i = -7; i <= 7; i++) {
    for (const x of [-7.5, 7.5]) {
      feature(x, i, rock, 0.53, 1.15, 1.13);
      feature(x, i, cap, 0.68, 0.18, 1.09, "box", 1.1);
    }
    if (i !== 0)
      for (const z of [-7.5, 7.5]) {
        feature(i, z, rock, 1.13, 1.15, 0.53);
        feature(i, z, cap, 1.09, 0.18, 0.68, "box", 1.1);
      }
  }
  for (const x of [-7.5, 7.5])
    for (const z of [-7.5, 7.5]) {
      feature(x, z, rock, 0.7, 1.35, 0.7, "trunk");
      features.push({
        kind: "model", x, z, raise: 1,
        parts: [part("cone", cap, 0, 1.35 / 2, 0, 0.8, 0.48, 0.8)],
      });
    }
  for (const z of [-7.5, 7.5]) {
    for (const x of [-0.85, 0.85]) feature(x, z, rock, 0.76, 1.7, 0.83);
    feature(0, z, cap, 2, 0.38, 0.78, "box", 1.42);
  }
  return features;
}

export const vesselHull = part("sphere", "#795936", 0, 0.13, 0, 0.35, 0.18, 0.6);

type Offset = readonly [x: number, y: number, z: number];
type MountGroup = { at: Offset; parts: readonly Part<number>[] };
const COATS = [0x7b5a3c, 0x4a3426, 0xb08a5a, 0xdcd5c6];
const DARK = 0x2b2018;
export const HORSE_SCALE = 1.2;
export const CART_SCALE = 0.9;
export const WHEEL_RADIUS = 0.55;

function mountPart(
  shape: ShapeKind, color: number, [x, y, z]: Offset,
  [sx, sy, sz]: Offset, rotation?: Pick<Part, "rx" | "ry" | "rz">,
) {
  return part(shape, color, x, y, z, sx, sy, sz, rotation);
}

export function horseLook(variant: number, saddled: boolean) {
  const coat = COATS[variant % COATS.length];
  const body = [
    mountPart("sphere", coat, [0, 1.3, 0], [0.42, 0.44, 0.95]),
    mountPart("box", coat, [0, 1.78, 0.78], [0.22, 0.7, 0.3], { rx: 0.55 }),
    mountPart("box", coat, [0, 2.1, 1.18], [0.19, 0.22, 0.55], { rx: 0.3 }),
    mountPart("box", DARK, [0, 1.9, 0.64], [0.07, 0.6, 0.12], { rx: 0.55 }),
    mountPart("box", DARK, [0, 1.35, -1], [0.09, 0.65, 0.1], { rx: -0.35 }),
  ];
  const legs: MountGroup[] = [[-1, 1], [1, -1], [1, 1], [-1, -1]].map(([x, z]) => ({
    at: [x * 0.22, 1, z * 0.55],
    parts: [
      mountPart("box", coat, [0, -0.5, 0], [0.15, 1, 0.15]),
      mountPart("box", DARK, [0, -1, 0], [0.17, 0.12, 0.2]),
    ],
  }));
  if (saddled) body.push(mountPart("box", 0x7a2f2a, [0, 1.74, -0.05], [0.5, 0.08, 0.6]));
  return { body, legs, seat: saddled ? 1.74 * HORSE_SCALE : 0 };
}

export function cartLook(variant: number, load: number) {
  const wood = 0x6b4a2b;
  const body = [mountPart("box", 0x7a5a36, [0, 1.1, 0], [1.6, 0.12, 2.6])];
  for (const x of [-0.8, 0.8])
    body.push(mountPart("box", wood, [x, 1.4, 0], [0.08, 0.55, 2.6]));
  body.push(
    mountPart("box", wood, [0, 1.4, -1.3], [1.6, 0.55, 0.08]),
    mountPart("box", wood, [0, 0.95, 1.9], [0.1, 0.1, 1.8]),
  );
  const wheels: MountGroup[] = [-0.95, 0.95].map((x) => ({
    at: [x, WHEEL_RADIUS, -0.2],
    parts: [
      mountPart("wheel", 0x4a3320, [0, 0, 0], [WHEEL_RADIUS, 0.1, WHEEL_RADIUS], { rz: Math.PI / 2 }),
      mountPart("box", 0x7a5a36, [0, 0, 0], [0.08, 1, 0.08]),
      mountPart("box", 0x7a5a36, [0, 0, 0], [0.08, 0.08, 1]),
    ],
  }));
  const cargo: Part<number>[] = [];
  for (let i = 0; i < Math.ceil(load * 6); i++)
    cargo.push(mountPart("sphere", 0xd9c9a2, [i % 2 ? 0.35 : -0.35, 1.45, -1 + (i >> 1) * 0.55], [0.3, 0.26, 0.3]));
  if (load > 0.5) cargo.push(mountPart("box", 0x8f6c3b, [0.3, 1.5, 1.0], [0.6, 0.5, 0.6]));
  if (load > 0.8) cargo.push(mountPart("sphere", 0xcbbd9c, [-0.1, 1.75, 0.4], [0.7, 0.45, 0.55]));
  return { body, wheels, cargo, puller: horseLook(variant, false), pullerOffset: 3.3 };
}

/** The buildings a map's artwork can draw as models. Each is a node in the profile's building file. */
export type BuildingModel =
  | "minka" | "kura" | "heisha" | "kajiya" | "kobo" | "funaya"
  | "umaya" | "mon" | "yagura" | "nouko" | "dobei";

/** Which model stands for each kind of building. "House" is a home in a town's houses or its city. */
export const BUILDING_MODELS: Readonly<Record<string, BuildingModel>> = {
  House: "minka",
  Housing: "minka",
  Granary: "kura",
  Barracks: "heisha",
  Smithy: "kajiya",
  Workshop: "kobo",
  Boatyard: "funaya",
  Stable: "umaya",
  Gate: "mon",
  Watchtower: "yagura",
  "Field depot": "nouko",
};

/** The model for one finished stretch of wall. Its long side runs along x. */
export const WALL_MODEL: BuildingModel = "dobei";

/** How much larger than the model files buildings are drawn, so they tower over the people beside them. */
export const BUILDING_SCALE = 1.4;
/** Homes in a city stand closer together, and walls run edge to edge. */
export const CITY_HOME_SCALE = 1.2;
export const WALL_SCALE = 1.15;

/** Homes in a city face the road that runs through its middle. */
export const CITY_HOME_YAW = Math.PI / 2;

/** The turn that lays a wall tile along the line through its neighbours in the wall. */
export function wallYaw(
  before: Readonly<{ x: number; z: number }>,
  after: Readonly<{ x: number; z: number }>,
) {
  const dx = after.x - before.x, dz = after.z - before.z;
  return dx || dz ? Math.atan2(-dz, dx) : 0;
}
