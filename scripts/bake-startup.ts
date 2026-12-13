import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { gzipSync } from "node:zlib";
import { generateMap } from "../src/world/transfer";
import { startupAsset, startupMap } from "../src/world/startup-map";

const { data, metadata, fingerprint } = generateMap(startupMap);
const header = Buffer.from(JSON.stringify({ metadata, fingerprint }));
const prefix = Buffer.alloc(4);
prefix.writeUInt32LE(header.length);
const file = "dist/" + startupAsset;
await mkdir(dirname(file), { recursive: true });
await writeFile(file, gzipSync(Buffer.concat([prefix, header, Buffer.from(data)])));

const { unpackMap } = await import("../src/world/transfer");
const { Landscape } = await import("../web/render/three/landscape");
const { Vegetation } = await import("../web/render/three/vegetation");
const { sceneAsset } = await import("../web/render/three/baked-scene");
const { Texture } = await import("three");
const { world } = await unpackMap({ data, metadata, fingerprint });
const land = new Landscape(world);
const { pigment, banks, decorations, vertices, maxElevation } = land.bake();
const trees = new Vegetation(land, new Texture());
const groves = trees.bake();
const poses = await bakeCivilianAssets();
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
await writeFile("dist/" + sceneAsset, gzipSync(Buffer.concat([sceneHeader, ...chunks])));
trees.dispose();
land.dispose();

async function bakeCivilianAssets() {
  const { readFile } = await import("node:fs/promises");
  const { GLTFLoader } = await import("three/examples/jsm/loaders/GLTFLoader.js");
  const { Artwork } = await import("../web/render/three/artwork");
  const { bakePoses } = await import("../web/render/three/baked-poses");
  const artwork = new Artwork(async file => {
    const bytes = await readFile("web/public" + file);
    const gltf = await new GLTFLoader().parseAsync(Uint8Array.from(bytes).buffer, "");
    return { scene: gltf.scene, clips: new Map(gltf.animations.map(clip => [clip.name, clip])) };
  });
  await artwork.select(startupMap.template);
  return artwork.villagers.map(({ file, model, gear }) => {
    if (!model) throw new Error("Could not bake poses for " + file);
    const poses = [...bakePoses(model, gear)].map(([pose, parts]) =>
      [pose, parts.map(({geometry, material}) => ({ geometry: geometry.toJSON(), material: material.name }))]);
    return { file, json: Buffer.from(JSON.stringify(poses)) };
  });
}
