import { cell, type Site, type Tiles } from "./model";

export function placeSiteResources(
  tiles: Tiles, x: number, z: number, settlementHeight: number,
): Pick<Site, "water" | "wood" | "stone" | "forage"> {
  const water = cell(x + 1, z + 1),
    wood = cell(x - 1, z),
    stone = cell(x, z + 1),
    forage = cell(x + 1, z);
  tiles.setGround(cell(x, z), "meadow");
  tiles.setGround(water, "river");
  tiles.elevation[water] = settlementHeight - 0.15;
  tiles.depth[water] = 0.12;
  tiles.setGround(wood, "forest");
  tiles.setGround(stone, "rock");
  tiles.setGround(forage, "field");
  return { water, wood, stone, forage };
}
