import { cell, xy, type World } from "../../src/world";
import type { Snapshot } from "../../src/sim";
import type { Explored } from "../../src/world/explored";
import { chartGround, cloudTone } from "../chart-colors";

export class Minimap {
  private terrain = document.createElement("canvas");
  private world?: World;
  private fog = document.createElement("canvas");
  private fogFor?: Explored;
  private fogVersion = -1;
  private size: number;
  constructor(
    private canvas: HTMLCanvasElement,
    move: (at: number) => void,
    private expand?: HTMLElement,
  ) {
    this.size = canvas.width;
    let press: { x: number; y: number; dragged: boolean } | undefined;
    const jump = (event: MouseEvent) => {
      if (!this.world) return;
      const { width, height } = this.world;
      const p = this.point(event);
      const tile = (value: number, extent: number) =>
        Math.max(0, Math.min(extent - 1, Math.floor(value * extent)));
      move(cell(
        tile((p.x + this.ox) / this.zoom / canvas.width, width),
        tile((p.y + this.oy) / this.zoom / canvas.height, height),
      ));
    };
    canvas.addEventListener("pointerdown", (event) => {
      if (event.button !== 0) return;
      canvas.setPointerCapture(event.pointerId);
      press = { x: event.clientX, y: event.clientY, dragged: false };
    });
    canvas.addEventListener("pointermove", (event) => {
      if (!press || !canvas.hasPointerCapture(event.pointerId)) return;
      const dx = event.clientX - press.x, dy = event.clientY - press.y;
      if (!press.dragged && Math.hypot(dx, dy) < 4) return;
      press.dragged = true;
      // Zoomed in, a drag slides the chart; at full view it steers the camera.
      if (this.zoom === 1) return jump(event);
      const k = canvas.width / canvas.clientWidth;
      this.view(this.zoom, this.ox - dx * k, this.oy - dy * k);
      press.x = event.clientX;
      press.y = event.clientY;
    });
    canvas.addEventListener("pointerup", (event) => {
      if (press && !press.dragged) jump(event);
      press = undefined;
    });
    canvas.addEventListener("pointercancel", () => (press = undefined));
    // Wheel and Ctrl+wheel both zoom the chart, not the page, around the cursor.
    canvas.addEventListener("wheel", (event) => {
      event.preventDefault();
      const p = this.point(event);
      const zoom = Math.max(1, Math.min(8, this.zoom * Math.exp(-event.deltaY * 0.0015)));
      const by = zoom / this.zoom;
      this.view(zoom, (this.ox + p.x) * by - p.x, (this.oy + p.y) * by - p.y);
    }, { passive: false });
    expand?.addEventListener("click", () => {
      const large = canvas.classList.toggle("expanded");
      expand.setAttribute("aria-label", large ? "Shrink minimap" : "Enlarge minimap");
      this.anchor();
    });
    if (expand) window.addEventListener("resize", () => this.anchor());
  }
  private zoom = 1;
  private ox = 0;
  private oy = 0;
  private redraw?: () => void;
  /** Pointer position in canvas pixels, inside the border. */
  private point(event: MouseEvent) {
    const { canvas } = this, bounds = canvas.getBoundingClientRect();
    return {
      x: (event.clientX - bounds.left - canvas.clientLeft) * canvas.width / canvas.clientWidth,
      y: (event.clientY - bounds.top - canvas.clientTop) * canvas.height / canvas.clientHeight,
    };
  }
  private view(zoom: number, ox: number, oy: number) {
    this.zoom = zoom;
    this.ox = Math.max(0, Math.min(this.canvas.width * (zoom - 1), ox));
    this.oy = Math.max(0, Math.min(this.canvas.height * (zoom - 1), oy));
    this.redraw?.();
  }
  private anchor() {
    if (!this.expand) return;
    this.expand.style.left = this.canvas.offsetLeft + 3 + "px";
    this.expand.style.top = this.canvas.offsetTop + 3 + "px";
  }
  draw(
    world: World,
    snapshot: Snapshot | undefined,
    corners: { x: number; z: number }[],
    explored?: Explored,
    coverage = explored,
  ) {
    this.redraw = () => this.draw(world, snapshot, corners, explored, coverage);
    const { canvas, terrain } = this;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const { width, height } = world;
    const scale = this.size / Math.max(width, height);
    if (this.world !== world) {
      this.world = world;
      this.zoom = 1;
      this.ox = this.oy = 0;
      canvas.width = terrain.width = Math.max(1, Math.round(width * scale));
      canvas.height = terrain.height = Math.max(1, Math.round(height * scale));
      canvas.style.width = width < height ? `calc(var(--mm) * ${width / height})` : "";
      const base = terrain.getContext("2d")!;
      this.fog.width = canvas.width;
      this.fog.height = canvas.height;
      this.fogVersion = -1;
      const palette = Object.fromEntries(Object.entries(chartGround).map(([key, color]) => [key, `rgb(${color.join(",")})`]));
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
    this.anchor();
    ctx.setTransform?.(this.zoom, 0, 0, this.zoom, -this.ox, -this.oy);
    // Marks keep the same size on screen at any zoom.
    const unit = canvas.width / (canvas.clientWidth || canvas.width) / this.zoom;
    ctx.drawImage(terrain, 0, 0);
    if (snapshot?.active) {
      const version = coverage?.version ?? 0;
      if (this.fogFor !== coverage || this.fogVersion !== version) {
        this.fogFor = coverage;
        this.fogVersion = version;
        const base = this.fog.getContext("2d")!;
        const image = base.createImageData(canvas.width, canvas.height);
        for (let y = 0; y < canvas.height; y++) for (let x = 0; x < canvas.width; x++) {
          const at = cell(Math.floor((x + .5) / scaleX), Math.floor((y + .5) / scaleZ));
          const known = coverage?.has(at);
          let neighbours = 0;
          if (known) {
            for (const [dx, dz] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
              const i = Math.max(0, Math.min(width - 1, Math.floor((x + .5 + dx) / scaleX)));
              const j = Math.max(0, Math.min(height - 1, Math.floor((y + .5 + dz) / scaleZ)));
              if (coverage?.has(cell(i, j))) neighbours++;
            }
            if (neighbours === 4) continue;
          }
          const shade = cloudTone((x + .5) / canvas.width, (y + .5) / canvas.height);
          const i = (y * canvas.width + x) * 4;
          image.data[i] = shade - 5;
          image.data[i + 1] = shade - 1;
          image.data[i + 2] = shade + 3;
          image.data[i + 3] = known ? Math.round(100 * (1 - neighbours / 4)) : 255;
        }
        base.putImageData(image, 0, 0);
      }
      ctx.drawImage(this.fog, 0, 0);
    }
    const mark = (at: number, color: string, diamond = false) => {
      const { x, z } = xy(at);
      ctx.save();
      ctx.translate(x * scaleX, z * scaleZ);
      if (diamond) ctx.rotate(Math.PI / 4);
      ctx.fillStyle = color;
      ctx.strokeStyle = "#33271b";
      ctx.lineWidth = unit;
      const r = (diamond ? 3 : 2.5) * unit;
      ctx.fillRect(-r, -r, r * 2, r * 2);
      ctx.strokeRect(-r, -r, r * 2, r * 2);
      ctx.restore();
    };
    const r = snapshot?.realm;
    for (const at of world.objectives)
      if (!snapshot?.active || explored?.has(at)) mark(at, "#ebce82", true);
    for (const town of r?.towns ?? []) mark(town.at, "#fff6da", true);
    for (const town of r?.foreignTowns ?? []) mark(town.at, "#c27867", true);
    for (const unit of r?.parties ?? []) mark(unit.at, "#d9e9b4");
    for (const unit of r?.contacts ?? [])
      if (unit.live) mark(unit.at, "#e09680");
    if (corners.length > 1) {
      ctx.beginPath();
      corners.forEach(({ x, z }, i) =>
        i ? ctx.lineTo(x * scaleX, z * scaleZ) : ctx.moveTo(x * scaleX, z * scaleZ),
      );
      ctx.closePath();
      ctx.lineWidth = 1.5 * unit;
      ctx.strokeStyle = "#fff8dd";
      ctx.stroke();
    }
  }
}
