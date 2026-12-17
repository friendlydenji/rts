import { cell, xy, type World } from "../src/world";
import { mapDef } from "../src/mapdefs";
import type { ChartView } from "./render/port";
import type { Explored } from "./explored";

// A hand-drawn chart of the whole map. Terrain is painted once; the explored
// mask decides what shows, so land the realm has walked stays on the chart
// even after nobody is there any more.

const INK = "#4a3820";
const PAPER = ["#ead9ad", "#d9c08c"];
const GROUND: Record<string, [number, number, number]> = {
  meadow: [207, 192, 139],
  forest: [151, 164, 111],
  rock: [171, 157, 136],
  river: [134, 163, 162],
  bridge: [216, 191, 142],
  field: [205, 184, 114],
  beach: [227, 208, 159],
};
/** Pixels per cell on the painted land. */
/** Chart pixels per cell. Very large maps already out-resolve the screen at one. */
const chartScale = (width: number, height: number) => width * height > 1024 * 1024 ? 1 : 2;
const MIN_REDO_MS = 800;

function noise(x: number, z: number, salt = 0) {
  let h = (x * 374761393 + z * 668265263 + salt * 2246822519) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}
type Area = ReturnType<Explored["takeFresh"]>[number];
const smooth = (a: number, b: number, v: number) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** Blur a 0/1 field so the edge of what is known fades instead of stepping. */
export function soften(seen: Uint8Array, width: number, height = width) {
  const radius = 2;
  const kernel = radius * 2 + 1;
  const blur = (source: Float32Array, horizontal: boolean) => {
    const out = new Float32Array(source.length);
    const extent = horizontal ? width : height;
    const lines = horizontal ? height : width;
    const index = (line: number, i: number) => horizontal ? line * width + i : i * width + line;
    const edge = (i: number) => Math.min(extent - 1, Math.max(0, i));
    for (let line = 0; line < lines; line++) {
      const at = (i: number) => index(line, edge(i));
      let sum = 0;
      for (let i = -radius; i <= radius; i++) sum += source[at(i)];
      for (let i = 0; i < extent; i++) {
        out[index(line, i)] = sum / kernel;
        sum += source[at(i + radius + 1)] - source[at(i - radius)];
      }
    }
    return out;
  };
  let field = Float32Array.from(seen, (v) => (v ? 1 : 0));
  for (let pass = 0; pass < 2; pass++) field = blur(blur(field, true), false);
  return field;
}

export class Parchment {
  readonly canvas = document.createElement("canvas");
  private world?: World;
  private land = document.createElement("canvas");
  private landPixels?: ImageData;
  private shown = document.createElement("canvas");
  private paper = document.createElement("canvas");
  private paperSize = "";
  private frame = { x: 0, y: 0, width: 0, height: 0 };
  private drawn = { version: -1, stamp: "", at: 0 };
  private revealed?: Explored;
  private opacity = 0;

  /** The chart sits beside the map element rather than inside it, so anything
   * that looks for the map's canvas still finds only the 3D view. */
  constructor(private host: HTMLElement) {
    this.canvas.id = "parchment";
    Object.assign(this.canvas.style, {
      position: "absolute",
      pointerEvents: "none",
      opacity: "0",
      display: "none",
    });
    this.canvas.setAttribute("aria-hidden", "true");
    host.after(this.canvas);
  }

  get visible() {
    return this.opacity > 0;
  }

  setOpacity(value: number) {
    this.opacity = value;
    this.canvas.style.opacity = String(value);
    this.canvas.style.display = value > 0 ? "block" : "none";
  }

  /** The map cell under a screen position, if it lies on the chart. */
  cellAt(clientX: number, clientY: number) {
    if (!this.world) return undefined;
    const r = this.canvas.getBoundingClientRect(),
      { x, y, width, height } = this.frame,
      u = (((clientX - r.left) / r.width) * this.canvas.width - x) / width,
      v = (((clientY - r.top) / r.height) * this.canvas.height - y) / height;
    if (u < 0 || v < 0 || u >= 1 || v >= 1) return undefined;
    return cell(Math.floor(u * this.world.width), Math.floor(v * this.world.height));
  }

  /** Redraw when what is known, the units or the window changed. */
  render(world: World, explored: Explored, snapshot?: ChartView) {
    const host = this.host;
    Object.assign(this.canvas.style, {
      left: `${host.offsetLeft}px`,
      top: `${host.offsetTop}px`,
      width: `${host.offsetWidth}px`,
      height: `${host.offsetHeight}px`,
    });
    const dpr = Math.min(
        window.devicePixelRatio || 1,
        Math.sqrt(4e6 / Math.max(1, host.clientWidth * host.clientHeight)),
      ),
      width = Math.max(2, Math.round(host.clientWidth * dpr)),
      height = Math.max(2, Math.round(host.clientHeight * dpr));
    const resized = this.canvas.width !== width || this.canvas.height !== height;
    if (resized) {
      this.canvas.width = width;
      this.canvas.height = height;
    }
    this.prepare(world);
    const now = performance.now();
    if (
      explored.version !== this.drawn.version &&
      (this.drawn.version < 0 || now - this.drawn.at > MIN_REDO_MS)
    ) {
      this.revealExplored(explored);
      this.drawn.version = explored.version;
      this.drawn.at = now;
    }
    const stamp = [width, height, this.drawn.version, snapshot?.time].join();
    if (stamp === this.drawn.stamp) return;
    this.drawn.stamp = stamp;
    this.compose(world, explored, snapshot, dpr);
  }

  /** Paint the whole map once. Call while loading, so it never stalls play. */
  prepare(world: World) {
    if (this.world === world) return;
    this.world = world;
    this.paintLand(world);
    this.revealed = undefined;
    this.drawn.version = -1;
    this.drawn.stamp = "";
  }

  private paintLand(world: World) {
    const { width, height } = world,
      SCALE = chartScale(width, height),
      pixelWidth = width * SCALE,
      pixelHeight = height * SCALE,
      { land } = this,
      names = Object.keys(GROUND),
      colors = names.map((name) => GROUND[name]),
      water = names.indexOf("river"),
      bridge = names.indexOf("bridge"),
      forest = names.indexOf("forest");
    // Look every cell up once; the rest of the painting reads this array.
    const relief = mapDef(world.template).look.reliefScale;
    const kind = new Uint8Array(width * height);
    for (let z = 0; z < height; z++)
      for (let x = 0; x < width; x++)
        kind[z * width + x] = names.indexOf(world.tiles.ground(cell(x, z)));
    const at = (x: number, z: number) =>
      x < 0 || z < 0 || x >= width || z >= height ? water : kind[z * width + x];
    land.width = pixelWidth;
    land.height = pixelHeight;
    const ctx = land.getContext("2d", { willReadFrequently: true })!,
      data = ctx.createImageData(pixelWidth, pixelHeight);
    for (let z = 0; z < height; z++)
      for (let x = 0; x < width; x++) {
        const [r, g, b] = colors[kind[z * width + x]],
          grain = (noise(x, z) - 0.5) * 14;
        let shade = grain;
        if (relief) {
          const index = cell(x, z);
          const altitude = world.tiles.elevation[index];
          const west = world.tiles.elevation[cell(Math.max(0, x - 1), z)];
          const north = world.tiles.elevation[cell(x, Math.max(0, z - 1))];
          const slope = altitude - (west + north) * .5;
          shade = grain * .35 + Math.tanh(slope * .52) * 43 - world.tiles.depth[index] * 20;
        }
        for (let dz = 0; dz < SCALE; dz++)
          for (let dx = 0; dx < SCALE; dx++) {
            const i = ((z * SCALE + dz) * pixelWidth + x * SCALE + dx) * 4;
            data.data[i] = r + shade;
            data.data[i + 1] = g + shade;
            data.data[i + 2] = b + shade;
            data.data[i + 3] = 255;
          }
      }
    // Ink along every shore, and a scatter of little trees on forest. Written
    // straight into the pixels: building vector paths for this is far slower.
    const ink = (x: number, z: number, r: number, g: number, b: number, a: number) => {
      if (x < 0 || z < 0 || x >= pixelWidth || z >= pixelHeight) return;
      const i = (z * pixelWidth + x) * 4,
        d = data.data;
      d[i] += (r - d[i]) * a;
      d[i + 1] += (g - d[i + 1]) * a;
      d[i + 2] += (b - d[i + 2]) * a;
    };
    const TREE = SCALE === 1
      ? [[0, -1], [-1, 0], [0, 0], [1, 0]]
      : [[0, -2], [-1, -1], [0, -1], [1, -1], [-1, 0], [0, 0], [1, 0], [-2, 1], [-1, 1], [0, 1], [1, 1], [2, 1]];
    for (let z = 0; z < height; z++)
      for (let x = 0; x < width; x++) {
        const here = kind[z * width + x];
        if (here === water || here === bridge) continue;
        const left = x * SCALE,
          top = z * SCALE;
        for (let k = 0; k < SCALE; k++) {
          if (at(x + 1, z) === water) ink(left + SCALE - 1, top + k, 74, 56, 32, 0.75);
          if (at(x - 1, z) === water) ink(left, top + k, 74, 56, 32, 0.75);
          if (at(x, z + 1) === water) ink(left + k, top + SCALE - 1, 74, 56, 32, 0.75);
          if (at(x, z - 1) === water) ink(left + k, top, 74, 56, 32, 0.75);
        }
        if (here === forest && noise(x, z, 5) < 0.22)
          for (const [dx, dz] of TREE) ink(left + dx + 1, top + dz + 1, 60, 84, 48, 0.8);
      }
    ctx.putImageData(data, 0, 0);
    this.landPixels = data;
  }

  /** Cut the painted land down to the explored area, with a ragged washed edge. */
  private revealExplored(explored: Explored) {
    const land = this.landPixels;
    if (!land) return;
    const { width, height } = explored,
      SCALE = chartScale(width, height),
      { shown } = this;
    let areas = explored.takeFresh();
    if (this.revealed !== explored) {
      this.revealed = explored;
      shown.width = width * SCALE; // Also clears the canvas.
      shown.height = height * SCALE;
      areas = explored.knownAreas();
    }
    for (const area of areas) this.revealArea(explored, land, area);
  }

  private revealArea(explored: Explored, land: ImageData, area: Area) {
    const { width, height } = explored,
      SCALE = chartScale(width, height);
    // Softening reaches four cells and sampling one more; the blur needs as much again as input.
    const around = (pad: number) => ({
      x0: Math.max(0, area.x0 - pad), z0: Math.max(0, area.z0 - pad),
      x1: Math.min(width, area.x1 + 1 + pad), z1: Math.min(height, area.z1 + 1 + pad),
    });
    const paint = around(5), input = around(10),
      span = input.x1 - input.x0,
      rows = input.z1 - input.z0,
      part = new Uint8Array(span * rows);
    for (let z = 0; z < rows; z++) {
      const from = (input.z0 + z) * width + input.x0;
      part.set(explored.seen.subarray(from, from + span), z * span);
    }
    const field = soften(part, span, rows),
      left = paint.x0 * SCALE,
      top = paint.z0 * SCALE,
      w = (paint.x1 - paint.x0) * SCALE,
      h = (paint.z1 - paint.z0) * SCALE,
      ctx = this.shown.getContext("2d")!,
      out = ctx.createImageData(w, h);
    for (let y = 0; y < h; y++) {
      const j = top + y,
        start = (j * width * SCALE + left) * 4;
      out.data.set(land.data.subarray(start, start + w * 4), y * w * 4);
      const fz = Math.min(height - 1, Math.max(0, (j + 0.5) / SCALE - 0.5)),
        z0 = Math.floor(fz),
        z1 = Math.min(height - 1, z0 + 1),
        tz = fz - z0,
        upper = (z0 - input.z0) * span - input.x0,
        lower = (z1 - input.z0) * span - input.x0;
      for (let x = 0; x < w; x++) {
        const i = left + x,
          fx = Math.min(width - 1, Math.max(0, (i + 0.5) / SCALE - 0.5)),
          x0 = Math.floor(fx),
          x1 = Math.min(width - 1, x0 + 1),
          tx = fx - x0,
          near = field[upper + x0] * (1 - tx) + field[upper + x1] * tx,
          far = field[lower + x0] * (1 - tx) + field[lower + x1] * tx,
          value = near * (1 - tz) + far * tz,
          // The grain keeps the same size on the map at either scale.
          rough = (noise((i * 2) / SCALE >> 2, (j * 2) / SCALE >> 2, 9) - 0.5) * 0.3;
        out.data[(y * w + x) * 4 + 3] = 255 * smooth(0.3, 0.62, value + rough);
      }
    }
    ctx.putImageData(out, left, top);
  }

  private makePaper(width: number, height: number) {
    const key = `${width}x${height}`;
    if (key === this.paperSize) return;
    this.paperSize = key;
    const { paper } = this;
    paper.width = width;
    paper.height = height;
    const ctx = paper.getContext("2d")!,
      gradient = ctx.createRadialGradient(
        width / 2,
        height / 2,
        Math.min(width, height) * 0.25,
        width / 2,
        height / 2,
        Math.hypot(width, height) / 2,
      );
    gradient.addColorStop(0, PAPER[0]);
    gradient.addColorStop(1, PAPER[1]);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
    const grain = ctx.createImageData(width, height);
    for (let i = 0; i < width * height; i++) {
      const v = noise(i % width, (i / width) | 0, 3);
      grain.data[i * 4] = 90;
      grain.data[i * 4 + 1] = 62;
      grain.data[i * 4 + 2] = 30;
      grain.data[i * 4 + 3] = v < 0.5 ? 0 : (v - 0.5) * 44;
    }
    const layer = document.createElement("canvas");
    layer.width = width;
    layer.height = height;
    layer.getContext("2d")!.putImageData(grain, 0, 0);
    ctx.drawImage(layer, 0, 0);
  }

  private compose(
    world: World,
    explored: Explored,
    snapshot: ChartView | undefined,
    dpr: number,
  ) {
    const { canvas } = this,
      ctx = canvas.getContext("2d")!,
      w = canvas.width,
      h = canvas.height;
    this.makePaper(w, h);
    ctx.drawImage(this.paper, 0, 0);
    const aspect = world.width / world.height,
      width = Math.floor(Math.min(w, h * aspect) * 0.9),
      height = Math.floor(Math.min(h, w / aspect) * 0.9),
      x = Math.floor((w - width) / 2),
      y = Math.floor((h - height) / 2);
    this.frame = { x, y, width, height };
    const toPx = (at: number) => {
      const p = xy(at);
      return [x + ((p.x + 0.5) / world.width) * width, y + ((p.z + 0.5) / world.height) * height];
    };
    // Faint graticule, so the blank parchment still reads as a chart.
    ctx.strokeStyle = "rgba(74,56,32,.14)";
    ctx.lineWidth = dpr;
    ctx.beginPath();
    for (let i = 1; i < 8; i++) {
      ctx.moveTo(x + (width * i) / 8, y);
      ctx.lineTo(x + (width * i) / 8, y + height);
      ctx.moveTo(x, y + (height * i) / 8);
      ctx.lineTo(x + width, y + (height * i) / 8);
    }
    ctx.stroke();
    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.shadowColor = "rgba(70,45,20,.4)";
    ctx.shadowBlur = 9 * dpr;
    ctx.drawImage(this.shown, x, y, width, height);
    ctx.restore();
    // Two ruled lines frame the sheet.
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2 * dpr;
    ctx.strokeRect(x - 6 * dpr, y - 6 * dpr, width + 12 * dpr, height + 12 * dpr);
    ctx.lineWidth = dpr;
    ctx.strokeRect(x - 11 * dpr, y - 11 * dpr, width + 22 * dpr, height + 22 * dpr);
    const known = (at: number) => explored.has(at),
      r = snapshot?.realm,
      mark = (at: number, color: string, radius: number, diamond = false) => {
        const [px, py] = toPx(at);
        ctx.save();
        ctx.translate(px, py);
        if (diamond) ctx.rotate(Math.PI / 4);
        ctx.fillStyle = color;
        ctx.strokeStyle = INK;
        ctx.lineWidth = dpr * 1.2;
        const s = radius * dpr;
        ctx.fillRect(-s, -s, s * 2, s * 2);
        ctx.strokeRect(-s, -s, s * 2, s * 2);
        ctx.restore();
      };
    for (const at of world.objectives) if (known(at)) mark(at, "#e6c46a", 5, true);
    for (const town of r?.foreignTowns ?? []) mark(town.at, "#b5604e", 5, true);
    ctx.font = `italic 600 ${Math.round(14 * dpr)}px Georgia, "Times New Roman", serif`;
    ctx.textAlign = "center";
    for (const town of r?.towns ?? []) {
      mark(town.at, "#fff6da", 6, true);
      const [px, py] = toPx(town.at);
      ctx.lineWidth = 3 * dpr;
      ctx.strokeStyle = "rgba(234,217,173,.9)";
      ctx.strokeText(town.name, px, py - 11 * dpr);
      ctx.fillStyle = INK;
      ctx.fillText(town.name, px, py - 11 * dpr);
    }
    for (const unit of r?.contacts ?? [])
      if (unit.live) mark(unit.at, "#c25d48", 3);
    for (const unit of r?.parties ?? []) mark(unit.at, "#5f8a45", 3.5);
    // Title, how much is surveyed, and a compass rose.
    ctx.textAlign = "left";
    ctx.fillStyle = INK;
    ctx.font = `italic 600 ${Math.round(20 * dpr)}px Georgia, "Times New Roman", serif`;
    ctx.fillText("The Known Lands", x + 18 * dpr, y + 34 * dpr);
    ctx.font = `${Math.round(12 * dpr)}px Georgia, serif`;
    const share = Math.round((100 * explored.count) / (world.width * world.height));
    ctx.fillText(`Surveyed ${share || explored.count ? Math.max(1, share) : 0}%`, x + 18 * dpr, y + 54 * dpr);
    const cx = x + width - 46 * dpr,
      cy = y + height - 46 * dpr,
      arm = 26 * dpr;
    ctx.fillStyle = INK;
    for (const [dx, dy, s] of [[0, -1, 1], [1, 0, 0.6], [0, 1, 0.6], [-1, 0, 0.6]] as const) {
      ctx.beginPath();
      ctx.moveTo(cx + dy * 5 * dpr, cy - dx * 5 * dpr);
      ctx.lineTo(cx + dx * arm * s, cy + dy * arm * s);
      ctx.lineTo(cx - dy * 5 * dpr, cy + dx * 5 * dpr);
      ctx.closePath();
      ctx.fill();
    }
    ctx.textAlign = "center";
    ctx.font = `italic 700 ${Math.round(13 * dpr)}px Georgia, serif`;
    ctx.fillText("N", cx, cy - arm - 6 * dpr);
  }
}
