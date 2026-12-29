import * as T from "three";
import { cell, xy, type World } from "../../../src/world";
import { mapDef } from "../../../src/mapdefs";
import { terrainNoise as noise } from "../../../src/maps";
import type { Explored } from "../../../src/world/explored";
import { cloudTone } from "../../chart-colors";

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

/** Every `stride`th vertex of each patch, joined into one geometry. */
function mergePatches(patches: readonly T.Mesh<T.BufferGeometry>[], stride: number) {
  const side = STEPS / stride + 1;
  const merged = new T.BufferGeometry();
  for (const name of ["position", "uv", "normal"]) {
    const size = patches[0].geometry.getAttribute(name).itemSize;
    const out = new Float32Array(patches.length * side * side * size);
    let k = 0;
    for (const { geometry } of patches) {
      const source = geometry.getAttribute(name).array;
      for (let j = 0; j <= STEPS; j += stride)
        for (let i = 0; i <= STEPS; i += stride)
          for (let c = 0; c < size; c++) out[k++] = source[(j * (STEPS + 1) + i) * size + c];
    }
    merged.setAttribute(name, new T.BufferAttribute(out, size));
  }
  const index: number[] = [];
  patches.forEach((_, patch) => {
    for (let j = 0; j < side - 1; j++)
      for (let i = 0; i < side - 1; i++) {
        const a = patch * side * side + j * side + i, b = a + 1, c = a + side;
        index.push(a, c, b, b, c, c + 1);
      }
  });
  merged.setIndex(index);
  merged.computeBoundingSphere();
  return merged;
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

/** Signed distance to an authored riverbank, in tiles, encoded from -3 to +3. */
function riverBanks(world: World) {
  const def = mapDef(world.template);
  if (def.kind !== "recipe" || !def.look.reliefScale || !def.recipe.rivers.length) return;
  const { width, height } = world;
  const bank = new Uint8Array(width * height).fill(255);
  for (const river of def.recipe.rivers) {
    const radius = Math.max(.75, river.width * Math.min(width,height) * .5);
    const reach = radius + 3;
    for (let i = 1; i < river.points.length; i++) {
      const [ax,az] = river.points[i-1], [bx,bz] = river.points[i];
      const x0 = ax*(width-1), z0 = az*(height-1);
      const x1 = bx*(width-1), z1 = bz*(height-1);
      const dx = x1-x0, dz = z1-z0;
      const length2 = dx*dx+dz*dz;
      if (!length2) continue;
      for (let z = Math.max(0,Math.floor(Math.min(z0,z1)-reach)); z <= Math.min(height-1,Math.max(z0,z1)+reach); z++)
        for (let x = Math.max(0,Math.floor(Math.min(x0,x1)-reach)); x <= Math.min(width-1,Math.max(x0,x1)+reach); x++) {
          const t = T.MathUtils.clamp(((x-x0)*dx+(z-z0)*dz)/length2,0,1);
          const distance = Math.hypot(x-x0-t*dx,z-z0-t*dz)-radius;
          const at = z*width+x;
          bank[at] = Math.min(bank[at], Math.round(255*T.MathUtils.clamp(.5+distance/6,0,1)));
        }
    }
  }
  return bank;
}

// Patches have map-local coordinates in a common, untransformed group.
class TerrainRegion extends T.Group {
  readonly bounds = new T.Box3();
  readonly patches: T.Mesh<T.BufferGeometry>[] = [];
  /** One merged mesh per coarse level, so a far view costs one draw call per region. */
  private readonly merged: (T.Mesh | undefined)[] = [];
  show(level: number, material: T.Material) {
    if (level && !this.merged[level]) {
      const mesh = new T.Mesh(mergePatches(this.patches, 1 << level), material);
      mesh.receiveShadow = true;
      mesh.matrixAutoUpdate = false;
      mesh.raycast = () => {}; // Picking keeps using the patches.
      this.merged[level] = mesh;
      this.add(mesh);
    }
    for (const patch of this.patches) patch.visible = !level;
    this.merged.forEach((mesh, i) => { if (mesh) mesh.visible = i === level; });
  }
  disposeMerged() {
    for (const mesh of this.merged) mesh?.geometry.dispose();
  }
  raycast(ray: T.Raycaster) {
    return ray.ray.intersectsBox(this.bounds);
  }
}

export type TerrainGraphics = {
  maxElevation: number;
  decorations: Uint32Array;
  pigment: Uint8Array<ArrayBuffer>;
  banks: Uint8Array<ArrayBuffer>;
  vertices: Float32Array[];
};

export class Landscape {
  readonly decorationCells: number[] = [];
  maxElevation = 0;
  readonly heightScale: number;
  readonly mesh = new T.Group();
  private material = new T.MeshLambertMaterial();
  private readonly indices = [gridIndex(1), gridIndex(2), gridIndex(4)];
  private patches: T.Mesh<T.BufferGeometry>[] = [];
  private regions = new Map<number, TerrainRegion>();
  private frustum = new T.Frustum();
  private projection = new T.Matrix4();
  private level = 0;
  private previous = "";
  private previousSight: readonly (readonly [number, number])[] = [];
  private pigment!: T.DataTexture;
  private banks?: T.DataTexture;
  private visibility!: T.DataTexture;
  private visibleCells!: Uint8Array<ArrayBuffer>;
  private knowledge!: T.DataTexture;
  private cloud!: T.DataTexture;
  private explored?: Explored;
  private exploredVersion = -1;
  private winter = { value: 0 };
  private veil = { value: 0 };
  private fogDistance = { value: 0 };
  constructor(
    public world: World,
    detail?: T.Texture,
    defer = false,
  ) {
    this.heightScale = mapDef(world.template).look.reliefScale ?? 1;
    if (!defer) for (const _ of this.build(detail)) { /* synchronous caller */ }
  }

  static async prepare(world: World, detail: T.Texture, baked?: TerrainGraphics) {
    const land = new Landscape(world, detail, true);
    let deadline = performance.now() + 6;
    for (const _ of land.build(detail, baked)) {
      if (performance.now() >= deadline) {
        await new Promise(resolve => setTimeout(resolve, 0));
        deadline = performance.now() + 6;
      }
    }
    return land;
  }

  bake(): TerrainGraphics {
    return {
      maxElevation: this.maxElevation,
      decorations: Uint32Array.from(this.decorationCells),
      pigment: this.pigment.image.data as Uint8Array<ArrayBuffer>,
      banks: (this.banks?.image.data as Uint8Array<ArrayBuffer> | undefined) ?? new Uint8Array(),
      vertices: this.patches.flatMap(patch =>
        ["position", "uv", "normal"].map(name => patch.geometry.getAttribute(name).array as Float32Array)),
    };
  }

  private *build(detail?: T.Texture, baked?: TerrainGraphics) {
    const world = this.world;
    const { width, height, seed } = world;
    const elevationScale = Math.max(width, height);
    const tropical = world.climateType === "Tropical";
    const pigment = baked?.pigment ?? new Uint8Array(width * height * 4);
    this.visibleCells = new Uint8Array(width * height);
    this.visibility = dataMap(this.visibleCells, width, height, T.RedFormat);
    this.knowledge = dataMap(this.visibleCells, width, height, T.RedFormat);
    const cloudWidth = Math.max(1, Math.round(192 * width / Math.max(width, height)));
    const cloudHeight = Math.max(1, Math.round(192 * height / Math.max(width, height)));
    const cloud = new Uint8Array(cloudWidth * cloudHeight);
    for (let z = 0; z < cloudHeight; z++) for (let x = 0; x < cloudWidth; x++)
      cloud[z * cloudWidth + x] = cloudTone(x / cloudWidth, z / cloudHeight);
    this.cloud = dataMap(cloud, cloudWidth, cloudHeight, T.RedFormat);
    this.cloud.wrapS = this.cloud.wrapT = T.MirroredRepeatWrapping;
    const relief = mapDef(world.template).look.reliefScale;

    const grass = relief ? [158, 160, 86] : tropical ? [104, 128, 75] : [128, 139, 91];
    const forest = relief ? [82, 108, 71] : tropical ? [48, 84, 53] : [64, 88, 56];
    const water = relief ? [87, 169, 167] : tropical ? [73, 153, 146] : [85, 132, 130];
    const deep = relief ? [39, 83, 108] : tropical ? [27, 75, 99] : [43, 77, 91];
    const banks = baked ? baked.banks : riverBanks(world);
    if (banks?.length) this.banks = dataMap(banks, width, height, T.RedFormat);
    const quarries = new Set(world.sites.map(site => site.stone));
    const alpine = mapDef(world.template).look.alpine;
    if (baked) {
      this.maxElevation = baked.maxElevation;
      this.decorationCells.push(...baked.decorations);
    }
    for (let z = 0; !baked && z < height; z++) {
      yield;
      for (let x = 0; x < width; x++) {
        const index = cell(x, z),
          ground = world.tiles.ground(index);
        this.maxElevation = Math.max(this.maxElevation, world.tiles.elevation[index]);
        if (ground === "bridge" || (ground === "rock" && quarries.has(index))) this.decorationCells.push(index);
        const channel = banks && banks[z*width+x] < 255 && Math.abs(world.tiles.depth[index]-.35) < .0001;
        const wet = !channel && (ground === "river" || ground === "bridge");
        const base = wet
          ? water
          : ground === "forest"
            ? forest
            : ground === "rock"
              ? (relief ? [136, 108, 84] : [136, 132, 118])
              : ground === "beach"
                ? [198, 184, 145]
                : grass;
        const broad = noise(x * 0.11, z * 0.11, seed),
          fine = noise(x * 0.83, z * 0.83, seed ^ 991);
        const variance =
          0.84 + 0.18 * broad + (ground === "forest" ? 0.3 : 0.11) * fine;
        const relativeHeight = world.tiles.elevation[index] / (elevationScale / 384);
        const snow =
          alpine && !wet
            ? T.MathUtils.clamp((relativeHeight - 37) / 15, 0, 0.93)
            : relief && !wet
              ? 0.93 * T.MathUtils.smoothstep(relativeHeight, 23, 35)
              : 0;
        const upland = relief && !wet ? T.MathUtils.smoothstep(relativeHeight, 5, 26) : 0;
        const summit = relief && !wet ? T.MathUtils.smoothstep(relativeHeight, 22, 48) : 0;
        const k = (z * width + x) * 4;
        for (let c = 0; c < 3; c++) {
          const v = wet
            ? T.MathUtils.lerp(base[c], deep[c], world.tiles.depth[index])
            : base[c] * variance;
          // Surveyed relief turns brown on the heights, and less so under trees.
          const slope = relief ? [120, 104, 80][c] : [88, 116, 102][c];
          const stone = relief ? [176, 164, 148][c] : [184, 179, 164][c];
          const ridge = T.MathUtils.lerp(v, slope * variance, relief && ground === "forest" ? upland * 0.45 : upland);
          const crest = T.MathUtils.lerp(ridge, stone * variance, summit);
          pigment[k + c] = T.MathUtils.lerp(crest, 219 + c * 3, snow);
        }
        pigment[k + 3] = wet ? 0 : ground === "beach" ? 100 : 255;
      }
    }
    this.pigment = dataMap(pigment, width, height, T.RGBAFormat);
    this.pigment.colorSpace = T.SRGBColorSpace;
    this.pigment.generateMipmaps = true;
    this.pigment.minFilter = T.LinearMipmapLinearFilter;
    this.material.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, {
        groundColor: { value: this.pigment },
        banks: { value: this.banks ?? this.visibility },
        riverWash: { value: relief ? 1 : 0 },
        groundDetail: { value: detail },
        groundSight: { value: this.visibility },
        groundKnown: { value: this.knowledge },
        cloudField: { value: this.cloud },
        winter: this.winter,
        veil: this.veil,
        fogDistance: this.fogDistance,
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
        // groundKnown is persistent discovery; groundSight is the current sight mask.
        // cloudField is terrain-independent noise, shared with the world chart.
        uniform sampler2D groundColor,groundDetail,groundSight,groundKnown,cloudField,banks;
        uniform vec2 worldSize;
        uniform float winter,veil,riverWash,fogDistance;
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
          // The pigment alpha distinguishes open water, the shoreline and dry land.
          // Use its interpolated banks to blend gravel and shallow current at close zoom.
          float bank = smoothstep(.12,.46,land.a)*(1.-smoothstep(.46,.94,land.a));
          float grit = texture2D(groundDetail, metres*.81).g;
          surface = mix(surface,vec3(.40,.36,.245)*(.71+grit*.77),bank*.70*riverWash);
          float flow = sin(metres.x*3.9 + metres.y*2.2 + 3.*second);
          surface += vec3(.033,.049,.043)*smoothstep(.78,1.,flow)*(1.-smoothstep(.03,.32,land.a))*riverWash/(1.+length(fwidth(metres))*2.);
          if (riverWash > .5) {
            float sd = (texture2D(banks,landUV).r-.5)*6.;
            float bankEdge = sd + .09*sin(metres.x*1.6+metres.y*.8);
            float channel = 1.-smoothstep(-.21,.14,bankEdge);
            vec3 current = mix(vec3(.046,.188,.208),vec3(.16,.35,.33),smoothstep(-1.1,.0,sd));
            surface = mix(surface,vec3(.37,.34,.23)*(.68+grit*.8),1.-smoothstep(.05,.68,abs(bankEdge)));
            surface = mix(surface,current*(1.+ripple)+vec3(.012)*smoothstep(.72,1.,flow),channel);
          }
          float frost = winter*smoothstep(.1,.9,land.a)*clamp(.19+altitude/(max(worldSize.x, worldSize.y)/384.)*.035,0.,.83);
          diffuseColor.rgb = mix(surface,vec3(.7,.77,.80),frost);`,
        ).replace(
          "#include <opaque_fragment>",
          `if (veil > .5) {
            // groundKnown is a continuous, locally feathered survey mask.
            float known = texture2D(groundKnown,landUV).r;
            float clear = smoothstep(.05,.95,known);
            vec2 sightStep = 1.5/worldSize;
            float visible = (texture2D(groundSight,landUV).r*2.
              + texture2D(groundSight,landUV+vec2(sightStep.x,0.)).r
              + texture2D(groundSight,landUV-vec2(sightStep.x,0.)).r
              + texture2D(groundSight,landUV+vec2(0.,sightStep.y)).r
              + texture2D(groundSight,landUV-vec2(0.,sightStep.y)).r)/6.;
            float luma = dot(outgoingLight,vec3(.2126,.7152,.0722));
            vec3 remembered = mix(vec3(luma),outgoingLight,.78)*.76;
            vec3 surveyed = mix(remembered,outgoingLight,smoothstep(.05,.95,visible));
            // Filter static relief colours before blending a thin layer of pale haze.
            float blurLevel = mix(2.5,4.2,smoothstep(45.,500.,fogDistance));
            vec3 blurred = textureLod(groundColor,landUV,blurLevel).rgb;
            float terrainLuma = dot(blurred,vec3(.2126,.7152,.0722));
            vec3 filtered = mix(vec3(terrainLuma),blurred,.72);
            // Preserve real rendered ground and relief under the haze, with softened fine detail.
            vec3 distant = mix(filtered,mix(vec3(luma),outgoingLight,.78),.58);
            float globalCloud = texture2D(cloudField,landUV).r;
            float broad = mix(texture2D(cloudField,landUV*3.5).r,globalCloud,smoothstep(220.,620.,fogDistance));
            float local = texture2D(cloudField,landUV*18.).r;
            float density = mix(broad*.4+local*.6,broad,smoothstep(75.,270.,fogDistance));
            float haze = .24 + .07*smoothstep(.70,.95,density);
            vec3 mist = mix(distant,vec3(.92,.94,.95),haze);
            outgoingLight = mix(mist,surveyed,clear);
          }
          #include <opaque_fragment>`,
        );
    };
    let patchIndex = 0;
    for (let z = 0; z < height; z += PATCH)
      for (let x = 0; x < width; x += PATCH) {
        yield;
        const patchWidth = Math.min(PATCH, width - x),
          patchHeight = Math.min(PATCH, height - z);
        const g = new T.BufferGeometry();
        if (baked?.vertices.length) {
          g.setAttribute("position", new T.BufferAttribute(baked.vertices[patchIndex++], 3));
          g.setAttribute("uv", new T.BufferAttribute(baked.vertices[patchIndex++], 2));
          g.setAttribute("normal", new T.BufferAttribute(baked.vertices[patchIndex++], 3));
        } else {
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
                this.heightScale * world.tiles.elevation[
                  cell(this.clampX(Math.round(a)), this.clampZ(Math.round(b)))
                ];
              const normal = new T.Vector3(
                elev(u - 1, v) - elev(u + 1, v),
                2,
                elev(u, v - 1) - elev(u, v + 1),
              ).normalize();
              normals.push(normal.x, normal.y, normal.z);
            }
          g.setAttribute("position", new T.Float32BufferAttribute(coords, 3));
          g.setAttribute("uv", new T.Float32BufferAttribute(tex, 2));
          g.setAttribute("normal", new T.Float32BufferAttribute(normals, 3));
        }
        g.setIndex(this.indices[0]);
        // Three culls each patch using the bounds of its displaced vertices.
        g.computeBoundingSphere();
        const patch = new T.Mesh(g, this.material);
        patch.receiveShadow = true;
        patch.matrixAutoUpdate = false;
        this.patches.push(patch);
        if (width * height <= 512 * 512) this.mesh.add(patch);
        else {
          const regionWidth = PATCH * 8;
          const id = Math.floor(z / regionWidth) * Math.ceil(width / regionWidth) + Math.floor(x / regionWidth);
          let region = this.regions.get(id);
          if (!region) {
            region = new TerrainRegion();
            region.matrixAutoUpdate = false;
            this.regions.set(id, region);
            this.mesh.add(region);
          }
          g.computeBoundingBox();
          region.bounds.union(g.boundingBox!);
          region.patches.push(patch);
          region.add(patch);
        }
      }
  }
  detail(distance: number, camera?: T.Camera) {
    this.fogDistance.value = distance;
    if (camera && this.regions.size) {
      camera.updateMatrixWorld();
      this.projection.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
      this.frustum.setFromProjectionMatrix(this.projection);
      for (const region of this.regions.values()) region.visible = this.frustum.intersectsBox(region.bounds);
    }
    const level = distance > 260 ? 2 : distance > 110 ? 1 : 0;
    if (level === this.level) return;
    for (const patch of this.patches)
      patch.geometry.setIndex(this.indices[level]);
    for (const region of this.regions.values()) region.show(level, this.material);
    this.level = level;
  }
  get sightTexture() {
    return this.visibility;
  }
  get groundTexture() {
    return this.pigment;
  }
  get knownTexture() {
    return this.knowledge;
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
      elevation * this.heightScale + shore * 0.13 * texture - (1 - shore) * depth * 0.14;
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
  fog(sight?: readonly (readonly [number, number])[], winter = false, explored?: Explored, smoothCoverage?: Uint8Array) {
    this.winter.value = Number(winter);
    const veil = Number(sight !== undefined);
    const changedVeil = this.veil.value !== veil;
    this.veil.value = veil;
    const knowledgeChanged = this.explored !== explored || this.exploredVersion !== (explored?.version ?? -1);
    if (knowledgeChanged) {
      this.explored = explored;
      this.exploredVersion = explored?.version ?? -1;
      this.knowledge.image.data = smoothCoverage ?? explored?.seen ?? this.visibleCells;
      this.knowledge.needsUpdate = true;
    }
    const key = sight?.join(";") ?? "";
    if (key === this.previous) return changedVeil || knowledgeChanged;
    this.previous = key;
    // Clear only the old sight diamonds and draw the new ones. The resident
    // exploration buffer is shared, so no full-map CPU scan runs per snapshot.
    this.paintSight(this.previousSight, 0);
    this.paintSight(sight ?? [], 255);
    this.previousSight = sight ?? [];
    this.visibility.needsUpdate = true;
    if (!explored) this.knowledge.needsUpdate = true;
    return true;
  }
  private paintSight(sources: readonly (readonly [number, number])[], value: number) {
    const { width, height } = this.world;
    for (const [at, radius] of sources) {
      const { x, z } = xy(at);
      for (let j = Math.max(0, z - radius); j <= Math.min(height - 1, z + radius); j++) {
        const span = radius - Math.abs(j - z);
        this.visibleCells.fill(value, j * width + Math.max(0, x - span),
          j * width + Math.min(width - 1, x + span) + 1);
      }
    }
  }
  dispose() {
    for (const patch of this.patches)
      patch.geometry.dispose();
    for (const region of this.regions.values()) region.disposeMerged();
    this.pigment.dispose();
    this.banks?.dispose();
    this.visibility.dispose();
    this.knowledge.dispose();
    this.cloud.dispose();
    this.material.dispose();
  }
}
