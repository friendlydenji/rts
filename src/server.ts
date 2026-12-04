import express from "express";
import { createServer } from "node:http";
import { fileURLToPath } from "node:url";
import { Server } from "@colyseus/core";
import { WebSocketTransport } from "@colyseus/ws-transport";
import { MarchRoom } from "./net/room";
import { roomTerrain } from "./net/maps";
const app = express();
app.get("/health", (_req, res) => {
  res.json({ game: "Marchwater", version: 8, ready: true });
});
app.get("/terrain/:room/:hash", (req, res) => {
  const map = roomTerrain.get(req.params.room);
  if (!map || map.fingerprint !== req.params.hash) {
    res.sendStatus(404);
    return;
  }
  res
    .type("application/octet-stream")
    .set({
      "X-Map-Metadata": encodeURIComponent(JSON.stringify(map.metadata)),
      "Cache-Control": "private, max-age=3600",
    })
    .send(Buffer.from(map.data));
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
