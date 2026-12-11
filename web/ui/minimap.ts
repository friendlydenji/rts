import { cell, xy, type World } from "../../src/world";
import type { Snapshot } from "../../src/sim";

export class Minimap {
  private terrain = document.createElement("canvas");
  private world?: World;
  private size: number;
  constructor(
    private canvas: HTMLCanvasElement,
    move: (at: number) => void,
  ) {
    this.size = canvas.width;
    const movePointer = (event: PointerEvent) => {
      if (!this.world) return;
      const bounds = canvas.getBoundingClientRect();
      const { width, height } = this.world;
      const tile = (value: number, extent: number) =>
        Math.max(0, Math.min(extent - 1, Math.floor(value * extent)));
      move(
        cell(
          tile((event.clientX - bounds.left - canvas.clientLeft) / canvas.clientWidth, width),
          tile((event.clientY - bounds.top - canvas.clientTop) / canvas.clientHeight, height),
        ),
      );
    };
    canvas.addEventListener("pointerdown", (event) => {
      if (event.button !== 0) return;
      canvas.setPointerCapture(event.pointerId);
      movePointer(event);
    });
    canvas.addEventListener("pointermove", (event) => {
      if (canvas.hasPointerCapture(event.pointerId)) movePointer(event);
    });
  }
  draw(
    world: World,
    snapshot: Snapshot | undefined,
    corners: { x: number; z: number }[],
  ) {
    const { canvas, terrain } = this;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const { width, height } = world;
    const scale = this.size / Math.max(width, height);
    if (this.world !== world) {
      this.world = world;
      canvas.width = terrain.width = Math.max(1, Math.round(width * scale));
      canvas.height = terrain.height = Math.max(1, Math.round(height * scale));
      canvas.style.width = width < height ? `calc(min(16vw, 180px) * ${width / height})` : "";
      const base = terrain.getContext("2d")!;
      const palette = {
        meadow: "#bdaf83",
        forest: "#65775a",
        rock: "#958472",
        river: "#607c82",
        bridge: "#dbc39b",
        field: "#aa9960",
        beach: "#d3b88a",
      };
      const scaleX = terrain.width / width, scaleZ = terrain.height / height;
      for (let y = 0; y < terrain.height; y++) {
        for (let x = 0; x < terrain.width; x++) {
          base.fillStyle =
            palette[
              world.tiles.ground(
                cell(Math.floor(x / scaleX), Math.floor(y / scaleZ)),
              )
            ];
          base.fillRect(x, y, 1, 1);
        }
      }
    }
    const scaleX = canvas.width / width, scaleZ = canvas.height / height;
    ctx.drawImage(terrain, 0, 0);
    const mark = (at: number, color: string, diamond = false) => {
      const { x, z } = xy(at);
      ctx.save();
      ctx.translate(x * scaleX, z * scaleZ);
      if (diamond) ctx.rotate(Math.PI / 4);
      ctx.fillStyle = color;
      ctx.strokeStyle = "#33271b";
      ctx.lineWidth = 1;
      const r = diamond ? 3 : 2.5;
      ctx.fillRect(-r, -r, r * 2, r * 2);
      ctx.strokeRect(-r, -r, r * 2, r * 2);
      ctx.restore();
    };
    const r = snapshot?.realm;
    for (const at of world.objectives) mark(at, "#ebce82", true);
    for (const town of r?.towns ?? []) mark(town.at, "#fff6da", true);
    for (const town of r?.foreignTowns ?? []) mark(town.at, "#c27867", true);
    for (const unit of r?.parties ?? []) mark(unit.at, "#d9e9b4");
    for (const unit of r?.contacts ?? [])
      mark(unit.at, unit.live ? "#e09680" : "#b69a81");
    if (corners.length > 1) {
      ctx.beginPath();
      corners.forEach(({ x, z }, i) =>
        i ? ctx.lineTo(x * scaleX, z * scaleZ) : ctx.moveTo(x * scaleX, z * scaleZ),
      );
      ctx.closePath();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = "#fff8dd";
      ctx.stroke();
    }
  }
}
