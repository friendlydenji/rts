import * as T from "three";
import { cell, xy, type World } from "../../../src/world";
import { mapDef } from "../../../src/mapdefs";
import { terrainNoise as noise } from "../../../src/maps";

const smooth = (v: number) => v * v * (3 - 2 * v);
const PATCH = 32;
const STEPS = 16;

function gridIndex(stride: number) {
  const result: number[] = [];
  for (let j = 0; j < STEPS; j += stride)
    for (let i = 0; i < STEPS; i += stride) {
      const a = j * (STEPS + 1) + i,
        b = a + stride,
        c = a + stride * (STEPS + 1);
      result.push(a, c, b, b, c, c + stride);
    }
  return new T.Uint16BufferAttribute(result, 1);
}

function dataMap(
  data: Uint8Array<ArrayBuffer>,
  width: number,
  height: number,
  format: T.PixelFormat,
) {
  const t = new T.DataTexture(data, width, height, format);
  t.minFilter = t.magFilter = T.LinearFilter;
  t.needsUpdate = true;
  return t;
}

export class Landscape {
  readonly mesh = new T.Group();
  private material = new T.MeshLambertMaterial();
  private readonly indices = [gridIndex(1), gridIndex(2), gridIndex(4)];
  private level = 0;
  private previous = "";
  private pigment: T.DataTexture;
  private visibility: T.DataTexture;
  private visibleCells: Uint8Array<ArrayBuffer>;
  private winter = { value: 0 };
  private veil = { value: 0 };
  constructor(
    public world: World,
    detail?: T.Texture,
  ) {
    const { width, height, seed } = world;
    const elevationScale = Math.max(width, height);
    const tropical = world.climateType === "Tropical";
    const pigment = new Uint8Array(width * height * 4);
    this.visibleCells = new Uint8Array(width * height);
    this.visibility = dataMap(this.visibleCells, width, height, T.RedFormat);
    const grass = tropical ? [104, 128, 75] : [128, 139, 91];
    const forest = tropical ? [48, 84, 53] : [64, 88, 56];
    const water = tropical ? [73, 153, 146] : [85, 132, 130];
    const deep = tropical ? [27, 75, 99] : [43, 77, 91];
    const alpine = mapDef(world.template).look.alpine;
    for (let z = 0; z < height; z++)
      for (let x = 0; x < width; x++) {
        const index = cell(x, z),
          ground = world.tiles.ground(index);
        const wet = ground === "river" || ground === "bridge";
        const base = wet
          ? water
          : ground === "forest"
            ? forest
            : ground === "rock"
              ? [136, 132, 118]
              : ground === "beach"
                ? [198, 184, 145]
                : grass;
        const broad = noise(x * 0.11, z * 0.11, seed),
          fine = noise(x * 0.83, z * 0.83, seed ^ 991);
        const variance =
          0.84 + 0.18 * broad + (ground === "forest" ? 0.3 : 0.11) * fine;
        const snow =
          alpine && !wet
            ? T.MathUtils.clamp(
                (world.tiles.elevation[index] / (elevationScale / 384) - 37) / 15,
                0,
                0.93,
              )
            : 0;
        const k = (z * width + x) * 4;
        for (let c = 0; c < 3; c++) {
          const v = wet
            ? T.MathUtils.lerp(base[c], deep[c], world.tiles.depth[index])
            : base[c] * variance;
          pigment[k + c] = T.MathUtils.lerp(v, 219 + c * 3, snow);
        }
        pigment[k + 3] = wet ? 0 : ground === "beach" ? 100 : 255;
      }
    this.pigment = dataMap(pigment, width, height, T.RGBAFormat);
    this.pigment.colorSpace = T.SRGBColorSpace;
    this.pigment.generateMipmaps = true;
    this.pigment.minFilter = T.LinearMipmapLinearFilter;
    this.material.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, {
        groundColor: { value: this.pigment },
        groundDetail: { value: detail },
        groundSight: { value: this.visibility },
        winter: this.winter,
        veil: this.veil,
        worldSize: { value: new T.Vector2(width, height) },
      });
      shader.vertexShader =
        "varying vec2 landUV; varying float altitude;\n" +
        shader.vertexShader.replace(
          "#include <begin_vertex>",
          "#include <begin_vertex>\nlandUV=uv; altitude=position.y;",
        );
      shader.fragmentShader =
        `varying vec2 landUV; varying float altitude;
        uniform sampler2D groundColor,groundDetail,groundSight;
        uniform vec2 worldSize;
        uniform float winter,veil;
` +
        shader.fragmentShader.replace(
          "#include <color_fragment>",
          `#include <color_fragment>
          vec4 land = texture2D(groundColor, landUV);
          vec2 metres = landUV * worldSize;
          float grass = texture2D(groundDetail, metres*.29).g;
          float second = texture2D(groundDetail, vec2(-metres.y,metres.x)*.167).r;
          float ripple = sin(metres.y*5.2+sin(metres.x*2.6))*.035/(1.+length(fwidth(metres))*4.);
          vec3 surface = land.rgb * mix(1.+ripple, .26 + grass*1.62 + second*.55, smoothstep(.1,.8,land.a));
          float frost = winter*smoothstep(.1,.9,land.a)*clamp(.19+altitude/(max(worldSize.x, worldSize.y)/384.)*.035,0.,.83);
          float light = mix(1.,.47+.53*texture2D(groundSight,landUV).r,veil);
          diffuseColor.rgb = mix(surface,vec3(.7,.77,.80),frost)*light;`,
        );
    };
    for (let z = 0; z < height; z += PATCH)
      for (let x = 0; x < width; x += PATCH) {
        const patchWidth = Math.min(PATCH, width - x),
          patchHeight = Math.min(PATCH, height - z);
        const coords: number[] = [],
          tex: number[] = [],
          normals: number[] = [];
        for (let j = 0; j <= STEPS; j++)
          for (let i = 0; i <= STEPS; i++) {
            const u = x - 0.5 + (i * patchWidth) / STEPS,
              v = z - 0.5 + (j * patchHeight) / STEPS;
            const point = this.point(u, v);
            coords.push(point.x, point.y, point.z);
            tex.push((u + 0.5) / width, (v + 0.5) / height);
            const elev = (a: number, b: number) =>
              world.tiles.elevation[
                cell(this.clampX(Math.round(a)), this.clampZ(Math.round(b)))
              ];
            const normal = new T.Vector3(
              elev(u - 1, v) - elev(u + 1, v),
              2,
              elev(u, v - 1) - elev(u, v + 1),
            ).normalize();
            normals.push(normal.x, normal.y, normal.z);
          }
        const g = new T.BufferGeometry();
        g.setAttribute("position", new T.Float32BufferAttribute(coords, 3));
        g.setAttribute("uv", new T.Float32BufferAttribute(tex, 2));
        g.setAttribute("normal", new T.Float32BufferAttribute(normals, 3));
        g.setIndex(this.indices[0]);
        // Three culls each patch using the bounds of its displaced vertices.
        g.computeBoundingSphere();
        const patch = new T.Mesh(g, this.material);
        patch.receiveShadow = true;
        this.mesh.add(patch);
      }
  }
  detail(distance: number) {
    const level = distance > 260 ? 2 : distance > 110 ? 1 : 0;
    if (level === this.level) return;
    for (const patch of this.mesh.children as T.Mesh[])
      patch.geometry.setIndex(this.indices[level]);
    this.level = level;
  }
  get sightTexture() {
    return this.visibility;
  }
  get fogStrength() {
    return this.veil;
  }
  private get halfX() {
    return (this.world.width - 1) / 2;
  }
  private get halfZ() {
    return (this.world.height - 1) / 2;
  }
  private clampX(x: number) {
    return Math.min(this.world.width - 1, Math.max(0, x));
  }
  private clampZ(z: number) {
    return Math.min(this.world.height - 1, Math.max(0, z));
  }
  private blend(x: number, z: number) {
    x = this.clampX(x);
    z = this.clampZ(z);
    const i = Math.floor(x),
      j = Math.floor(z),
      u = smooth(x - i),
      v = smooth(z - j);
    return {
      indices: [
        cell(i, j),
        cell(this.clampX(i + 1), j),
        cell(i, this.clampZ(j + 1)),
        cell(this.clampX(i + 1), this.clampZ(j + 1)),
      ],
      weights: [(1 - u) * (1 - v), u * (1 - v), (1 - u) * v, u * v],
    };
  }
  sample(x: number, z: number) {
    const seed = this.world.seed,
      { indices, weights } = this.blend(x, z);
    const shore = indices.reduce(
      (s, at, i) =>
        s +
        (["river", "bridge"].includes(this.world.tiles.ground(at))
          ? 0
          : weights[i]),
      0,
    );
    const elevation = indices.reduce(
      (sum, at, i) => sum + this.world.tiles.elevation[at] * weights[i],
      0,
    );
    const depth = indices.reduce(
      (sum, at, i) => sum + this.world.tiles.depth[at] * weights[i],
      0,
    );
    const texture =
      0.64 * noise(x * 0.15, z * 0.15, seed) +
      0.25 * noise(x * 0.5, z * 0.5, seed) +
      0.11 * noise(x * 3, z * 3, seed);
    const height =
      elevation + shore * 0.13 * texture - (1 - shore) * depth * 0.14;
    return { height, shore, depth, texture, indices, weights };
  }
  offset(x: number, z: number) {
    const phase = this.world.seed % 41;
    return [
      0.34 * Math.sin(0.73 * z + phase) + 0.11 * Math.sin(0.43 * x + 0.9 * z),
      0.28 * Math.sin(0.67 * x + phase) + 0.13 * Math.sin(0.77 * z + 0.41 * x),
    ];
  }
  point(x: number, z: number, y = this.sample(x, z).height) {
    const [dx, dz] = this.offset(x, z);
    return new T.Vector3(x - this.halfX + dx, y, z - this.halfZ + dz);
  }
  location(x: number, z: number) {
    const xAt = x + this.halfX,
      zAt = z + this.halfZ;
    let u = xAt,
      v = zAt;
    for (let i = 0; i < 12; i++) {
      const [dx, dz] = this.offset(u, v);
      u = xAt - dx;
      v = zAt - dz;
    }
    return cell(this.clampX(Math.round(u)), this.clampZ(Math.round(v)));
  }
  fog(sight?: readonly (readonly [number, number])[], winter = false) {
    this.winter.value = Number(winter);
    this.veil.value = sight?.length ? 1 : 0;
    const key = sight?.join(";") ?? "";
    if (key === this.previous) return false;
    this.previous = key;
    this.visibleCells.fill(0);
    const { width, height } = this.world;
    for (const [at, radius] of sight ?? []) {
      const { x, z } = xy(at);
      for (
        let j = Math.max(0, z - radius);
        j <= Math.min(height - 1, z + radius);
        j++
      ) {
        const span = radius - Math.abs(j - z);
        this.visibleCells.fill(
          255,
          j * width + Math.max(0, x - span),
          j * width + Math.min(width - 1, x + span) + 1,
        );
      }
    }
    this.visibility.needsUpdate = true;
    return true;
  }
  dispose() {
    for (const patch of this.mesh.children as T.Mesh[])
      patch.geometry.dispose();
    this.pigment.dispose();
    this.visibility.dispose();
    this.material.dispose();
  }
}
