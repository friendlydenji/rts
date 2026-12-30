import * as T from "three";
import type { ResourceMark } from "../port";

const icons = {
  wood: { glyph: "W", color: "#276744" },
  water: { glyph: "≋", color: "#225c92" },
  forage: { glyph: "F", color: "#8a4f35" },
  fish: { glyph: "◀", color: "#136a6f" },
  stone: { glyph: "S", color: "#615b56" },
} satisfies Record<ResourceMark["kind"], { glyph: string; color: string }>;
const kinds = Object.keys(icons) as ResourceMark["kind"][];
const iconSize = 48;
const markerSize = 24;
export const markerHeight = .75;
const range = 120;

function atlas() {
  const image = document.createElement("canvas");
  image.width = kinds.length * iconSize;
  image.height = 2 * iconSize;
  const ctx = image.getContext("2d")!;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "700 27px sans-serif";
  kinds.forEach((kind, column) => {
    const { color, glyph } = icons[kind];
    const x = (column + .5) * iconSize;
    for (const depleted of [false, true]) {
      const y = (Number(depleted) + .5) * iconSize;
      ctx.beginPath();
      ctx.arc(x, y, 19, 0, 2 * Math.PI);
      ctx.fillStyle = depleted ? "#393837" : color;
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = depleted ? "#a6a19a" : "#fff1cd";
      ctx.stroke();
      ctx.fillStyle = depleted ? "#ddd5c9" : "#ffffff";
      ctx.fillText(glyph, x, y + 1);
      if (!depleted) continue;
      ctx.beginPath();
      ctx.moveTo(x - 14, y + 14);
      ctx.lineTo(x + 14, y - 14);
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  });
  const texture = new T.CanvasTexture(image);
  texture.generateMipmaps = false;
  texture.minFilter = T.LinearFilter;
  return texture;
}

/**
 * One screen-space point per known gather site. The material takes the terrain
 * position, atlas column and depletion row per point and drops distant markers.
 */
export class ResourceMarks {
  readonly group = new T.Group();
  private readonly material = new T.ShaderMaterial({
    uniforms: {
      atlas: { value: atlas() },
      scale: { value: markerSize },
      range: { value: range },
      columns: { value: kinds.length },
    },
    vertexShader: `
      attribute vec2 tile;
      uniform float scale;
      uniform float range;
      varying vec2 marker;
      varying float obscured;
      void main() {
        vec4 p = modelViewMatrix * vec4(position, 1.0);
        marker = tile;
        obscured = step(range, length(p.xyz));
        gl_Position = projectionMatrix * p;
        gl_PointSize = scale;
      }
    `,
    fragmentShader: `
      uniform sampler2D atlas;
      uniform float columns;
      varying vec2 marker;
      varying float obscured;
      void main() {
        if (obscured > 0.5) discard;
        vec2 uv = vec2((marker.x + gl_PointCoord.x) / columns, (2.0 - marker.y - gl_PointCoord.y) / 2.0);
        vec4 color = texture2D(atlas, uv);
        if (color.a < 0.5) discard;
        gl_FragColor = color;
      }
    `,
    depthTest: false,
    depthWrite: false,
  });
  private readonly mesh = new T.Points(new T.BufferGeometry(), this.material);
  private entries: { id: string; position: T.Vector3 }[] = [];
  private signature = "";
  constructor() {
    this.mesh.renderOrder = 20;
    this.mesh.frustumCulled = false;
    this.group.add(this.mesh);
  }

  clear() {
    this.signature = "";
    this.entries = [];
    this.mesh.geometry.setDrawRange(0, 0);
    this.mesh.visible = false;
  }

  update(marks: readonly ResourceMark[], position: (at: number) => T.Vector3) {
    const signature = JSON.stringify(marks);
    if (signature === this.signature) return false;
    this.signature = signature;
    const byCell = new Map<number, string[]>();
    for (const { at, id } of marks) {
      const ids = byCell.get(at) ?? [];
      ids.push(id);
      byCell.set(at, ids);
    }
    for (const ids of byCell.values()) if (ids.length > 1) ids.sort();
    this.entries = marks.map(({ id, at }) => {
      const loc = position(at);
      const sharing = byCell.get(at)!;
      if (sharing.length > 1) loc.x += (sharing.indexOf(id) - (sharing.length - 1) / 2) * .70;
      loc.y += markerHeight;
      return { id, position: loc };
    });
    const geometry = new T.BufferGeometry();
    geometry.setAttribute("position", new T.Float32BufferAttribute(
      this.entries.flatMap(({ position }) => position.toArray()), 3,
    ));
    geometry.setAttribute("tile", new T.Float32BufferAttribute(
      marks.flatMap(({ kind, depleted }) => [kinds.indexOf(kind), Number(depleted)]), 2,
    ));
    this.mesh.geometry.dispose();
    this.mesh.geometry = geometry;
    this.mesh.visible = marks.length > 0;
    return true;
  }

  pixelRatio(ratio: number) {
    this.material.uniforms.scale.value = markerSize * ratio;
  }

  pick(
    x: number,
    y: number,
    camera: T.Vector3,
    project: (point: T.Vector3) => { x: number; y: number; visible: boolean },
  ) {
    let closest: string | undefined;
    let distance = (markerSize / 2) ** 2;
    for (const entry of this.entries) {
      if (entry.position.distanceToSquared(camera) >= range ** 2) continue;
      const point = project(entry.position);
      if (!point.visible) continue;
      const offset = (x - point.x) ** 2 + (y - point.y) ** 2;
      if (offset < distance) {
        distance = offset;
        closest = entry.id;
      }
    }
    return closest;
  }
}
