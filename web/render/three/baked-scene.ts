import type { SavedPoses } from "./baked-poses";
import type { TerrainGraphics } from "./landscape";

import { mapAsset } from "../../../src/world/startup-map";
import type { MapSpec } from "../../../src/world/transfer";

export type SceneHeader = {
  fingerprint: string;
  maxElevation: number;
  vertices: number[];
  groves: number[];
  pigment: number;
  banks: number;
  decorations: number;
  poses: { file: string; bytes: number }[];
};

export async function loadBakedScene(spec: MapSpec, fingerprint: string) {
  const response = await fetch("/" + mapAsset(spec, "scene"));
  if (!response.ok || !response.body) return;
  const data = await new Response(response.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
  let offset = new DataView(data).getUint32(0, true);
  const header: SceneHeader = JSON.parse(new TextDecoder().decode(new Uint8Array(data, 4, offset - 4)));
  if (header.fingerprint !== fingerprint) return;
  const bytes = (length: number) => {
    const result = new Uint8Array(data, offset, length);
    offset += length;
    return result;
  };
  const floats = (length: number) => {
    const result = new Float32Array(data, offset, length);
    offset += length * 4;
    return result;
  };
  const pigment = bytes(header.pigment), banks = bytes(header.banks);
  const decorationBytes = bytes(header.decorations * 4);
  const terrain: TerrainGraphics = {
    maxElevation: header.maxElevation,
    pigment, banks,
    decorations: new Uint32Array(data, decorationBytes.byteOffset, header.decorations),
    vertices: header.vertices.map(floats),
  };
  // Large maps ship without trees and ground meshes; the browser builds both.
  const vegetation = header.groves.length ? header.groves.map(floats) : undefined;
  const poses = new Map<string, SavedPoses>(header.poses.map(({file, bytes: length}) =>
    [file, JSON.parse(new TextDecoder().decode(bytes(length)))]));
  return { terrain, vegetation, poses };
}
