import { mkdir, readdir, unlink, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { gzipSync } from "node:zlib";
import { generateMap, unpackMap, type MapSpec } from "../src/world/transfer";
import { builtMaps, mapAsset } from "../src/world/startup-map";

import { mapDef } from "../src/mapdefs";
import { Landscape } from "../web/render/three/landscape";
import { Vegetation } from "../web/render/three/vegetation";
import { Texture } from "three";
import { artworkFiles, buildingFile } from "../web/render/three/artwork";

// The bake reads skinned vertices and material names. Textures are loaded from
// the original GLBs by the browser, so the build needs only a placeholder bitmap.
Object.assign(globalThis, {
  self: globalThis,
  createImageBitmap: async () => ({ width: 1, height: 1 }),
  ProgressEvent: class extends Event {
    constructor(type: string, values: object) { super(type); Object.assign(this, values); }
  },
});

const profiles = new Map<string, Awaited<ReturnType<typeof bakeCivilianAssets>>>();
for (const spec of builtMaps) await bakeMap(spec);
const installedModels = new Set(builtMaps.flatMap(spec => {
  const profile = mapDef(spec.template).look.artProfile ?? "legacy", buildings = buildingFile(profile);
  return [...artworkFiles(profile), ...(buildings ? [buildings] : [])];
}));
for (const file of await readdir("dist/models"))
  if (file.endsWith(".glb") && !installedModels.has("/models/" + file))
    await unlink("dist/models/" + file);

async function bakeMap(spec: MapSpec) {
  const { data, metadata, fingerprint } = generateMap(spec);
  const header = Buffer.from(JSON.stringify({ metadata, fingerprint }));
  const prefix = Buffer.alloc(4);
  prefix.writeUInt32LE(header.length);
  const file = "dist/" + mapAsset(spec, "terrain");
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, gzipSync(Buffer.concat([prefix, header, Buffer.from(data)])));

  const { world } = await unpackMap({ data, metadata, fingerprint });
  const land = new Landscape(world);
  const terrain = land.bake();
  const { pigment, banks, decorations, maxElevation } = terrain;
  const trees = new Vegetation(land, new Texture());
  // On a very large map these two outweigh the download they save the browser from building.
  const large = metadata.width * metadata.height > 1_000_000;
  const vertices = large ? [] : terrain.vertices;
  const groves = large ? [] : trees.bake();
  const profile = mapDef(spec.template).look.artProfile ?? "legacy";
  let poses = profiles.get(profile);
  if (!poses) {
    poses = await bakeCivilianAssets(profile);
    profiles.set(profile, poses);
  }
  const manifest = Buffer.from(JSON.stringify({
    fingerprint, maxElevation, pigment: pigment.length, banks: banks.length,
    decorations: decorations.length, vertices: vertices.map(part => part.length),
    groves: groves.map(part => part.length), poses: poses.map(({ file, json }) => ({ file, bytes: json.length })),
  }));
  const headerEnd = Math.ceil((4 + manifest.length) / 4) * 4;
  const sceneHeader = Buffer.alloc(headerEnd, 32);
  sceneHeader.writeUInt32LE(headerEnd);
  manifest.copy(sceneHeader, 4);
  const chunks = [pigment, banks, decorations, ...vertices, ...groves, ...poses.map(pose => pose.json)]
    .map(part => Buffer.from(part.buffer, part.byteOffset, part.byteLength));
  await writeFile("dist/" + mapAsset(spec, "scene"), gzipSync(Buffer.concat([sceneHeader, ...chunks]), { level: 3 }));
  trees.dispose();
  land.dispose();
  console.log("Packaged", spec.template, `${metadata.width} × ${metadata.height}`);
}

async function bakeCivilianAssets(profile: string) {
  const { readFile } = await import("node:fs/promises");
  const { GLTFLoader } = await import("three/examples/jsm/loaders/GLTFLoader.js");
  const { Artwork } = await import("../web/render/three/artwork");
  const { bakePoses } = await import("../web/render/three/baked-poses");
  const artwork = new Artwork(async file => {
    const bytes = await readFile("web/public" + file);
    const gltf = await new GLTFLoader().parseAsync(Uint8Array.from(bytes).buffer, "");
    return { scene: gltf.scene, clips: new Map(gltf.animations.map(clip => [clip.name, clip])) };
  });
  await artwork.select(profile);
  return artwork.villagers.map(({ file, model, gear }) => {
    if (!model) throw new Error("Could not bake poses for " + file);
    const poses = [...bakePoses(model, gear)].map(([pose, parts]) =>
      [pose, parts.map(({geometry, material}) => ({ geometry: geometry.toJSON(), material: material.name }))]);
    return { file, json: Buffer.from(JSON.stringify(poses)) };
  });
}
