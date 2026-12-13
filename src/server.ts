import express from "express";
import { createServer } from "node:http";
import { fileURLToPath } from "node:url";
import { Server } from "@colyseus/core";
import { WebSocketTransport } from "@colyseus/ws-transport";
import { MarchRoom } from "./net/room";
import { startupMap } from "./world/startup-map";
import { compressedTerrain, loadMap, roomTerrain } from "./net/maps";
const app = express();
app.get("/health", (_req, res) => {
  res.json({ game: "Marchwater", version: 8, ready: true });
});
app.get("/terrain/:room/:hash", async (req, res) => {
  const map = roomTerrain.get(req.params.room);
  if (!map || map.fingerprint !== req.params.hash) {
    res.sendStatus(404);
    return;
  }
  try {
    const gzipped = req.acceptsEncodings("gzip") === "gzip";
    res
      .type("application/octet-stream")
      .set({
        "X-Map-Metadata": encodeURIComponent(JSON.stringify(map.metadata)),
        "Cache-Control": "private, max-age=3600",
        Vary: "Accept-Encoding",
        ...(gzipped ? { "Content-Encoding": "gzip" } : {}),
      })
      .send(gzipped ? await compressedTerrain(map) : Buffer.from(map.data));
  } catch (error) {
    console.error("Terrain response failed:", error);
    res.sendStatus(500);
  }
});
app.use(express.static(fileURLToPath(new URL("../dist", import.meta.url))));
const http = createServer(app);
const server = new Server({
  transport: new WebSocketTransport({ server: http, maxPayload: 8192 }),
});
server.define("march", MarchRoom);
const port = Number(process.env.PORT ?? 2574);
await server.listen(port, process.env.BIND ?? "127.0.0.1");
console.log("Marchwater ready on http://localhost:" + port);

void loadMap(startupMap).catch(error => console.warn("Startup terrain warmup failed", error));
