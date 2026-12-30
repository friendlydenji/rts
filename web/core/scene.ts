import { mapDef } from "../../src/mapdefs";
import type { Snapshot } from "../../src/sim";
import { dist, seasonAt, xy, type World } from "../../src/world";
import type { ScenePiece, SceneState, StandingPerson } from "../render/port";
import { colors } from "./looks";

type SceneView = Pick<SceneState, "selection" | "preview"> & { explored?: { has(at: number): boolean } };
const neutral = "#d4bc8a";

function city(at: number, population: number, fortified: boolean): ScenePiece {
  // The legacy city adds one house per twelve people, up to twenty-four houses.
  const visualPopulation = Math.min(16, Math.floor(population / 12)) * 12;
  return { kind: "city", at, population: visualPopulation, fortified };
}

function cropStage(growth: number): 0 | 1 | 2 | 3 {
  if (growth < 0.25) return 0;
  if (growth < 0.5) return 1;
  if (growth < 0.75) return 2;
  return 3;
}

export function deriveScene(world: World, snapshot: Snapshot | undefined, view: SceneView): SceneState {
  const realm = snapshot?.realm;
  const styled = Boolean(mapDef(world.template).look.artProfile);
  const pieces: ScenePiece[] = [];
  const people: StandingPerson[] = [];
  const members = snapshot?.members ?? [];
  const colorOf = (id: string) => colors[members.findIndex((player) => player.id === id)] ?? "#ffffff";

  if (!snapshot?.active) {
    world.sites.forEach(({ at }, site) => {
      const player = members.find((member) => member.site === site);
      pieces.push({ kind: "flag", at, color: player ? colorOf(player.id) : neutral });
    });
    for (const member of members)
      if (member.at !== undefined) pieces.push({ kind: "flag", at: member.at, color: colorOf(member.id) });
  }
  const control = new Map(realm?.control);
  for (const at of world.objectives) {
    if (at === world.capital) continue;
    if (snapshot?.active && !(view.explored?.has(at) ?? realm?.sight.some(([origin, radius]) => dist(origin, at) <= radius))) continue;
    const owner = control.get(at);
    pieces.push({ kind: "flag", at, color: owner ? colorOf(owner) : neutral });
  }

  if (realm && snapshot) {
    const color = colorOf(snapshot.you);
    for (const town of realm.towns) {
      if (town.campPlaced === true) pieces.push({ kind: "tent", at: town.at, color });
      else if (town.campPlaced === undefined) pieces.push({ kind: "flag", at: town.at, color });
      if (town.housing === undefined) continue;
      if (town.works.some((work) => work.kind === "Housing" && !work.cells)) {
        const fortified = town.works.some(
          (work) => work.kind === "Walls" && work.end === undefined && work.progress === 1,
        );
        pieces.push(city(town.at, town.population, fortified));
      } else {
        const center = xy(town.housing);
        const houses = Math.min(20, 4 + Math.floor(town.population / 10));
        for (let i = 0; i < houses; i++)
          pieces.push({
            kind: "house",
            at: { x: center.x - 2.5 + (i % 4) * 1.65, z: center.z - 3.3 + Math.floor(i / 4) * 1.65 },
            color: i % 3 ? "#94614a" : "#704c3b",
          });
      }
    }
    for (const town of realm.foreignTowns) {
      pieces.push({ kind: "flag", at: town.at, color: colorOf(town.owner) });
      if (town.housing !== undefined) pieces.push(city(town.housing, 60, town.walls));
    }
    for (const work of [...realm.towns.flatMap((town) => town.works), ...realm.foreignWorks])
      pieces.push({
        kind: "district", building: work.kind, at: work.at,
        complete: work.progress === 1, ...(work.progress > 0 && work.progress < 1 && { progress: Math.floor(work.progress * 20) / 20 }), cells: work.cells ?? [],
      });
    for (const crop of realm.towns.flatMap((town) => town.crops))
      pieces.push({ kind: "field", at: crop.at, stage: cropStage(crop.growth), rye: crop.kind === "rye" });

    const builders = realm.buildingWorkers ?? [];
    for (const [at, count] of realm.occupiedTiles) {
      const building = builders.filter(worker => worker.town === realm.town && worker.at === at).length;
      for (let i = building; i < count; i++)
        people.push({ id: `slot:${at}:${i}`, at, offsetX: i * 0.24 - 0.24, color, scale: 0.78, ...(styled && { stance: "work" }) });
    }
    for (const worker of builders)
      people.push({ id: "builder:" + worker.id, at: worker.at, offsetX: .48 + (people.length % 3) * .28, color, scale: .9, stance: "build" });
    for (const civilian of realm.civilians)
      if (civilian.town !== realm.town && !builders.some(worker => worker.id === civilian.id))
        people.push({ id: "civil:" + civilian.id, at: civilian.at, offsetX: 0, color, scale: 0.78, ...(styled && { stance: "stand" }) });
  }

  return {
    key: JSON.stringify(pieces),
    season: seasonAt(world, snapshot?.time ?? 0).name,
    sight: realm?.sight,
    pieces,
    ...(realm?.resourceNodes?.length ? {
      resources: realm.resourceNodes.map(({ id, at, kind, remaining }) => ({ id, at, kind, depleted: remaining <= 0 })),
    } : {}),
    people,
    ...(styled && { personTime: snapshot?.time }),
    preview: view.preview,
    selection: view.selection,
  };
}
