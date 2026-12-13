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
