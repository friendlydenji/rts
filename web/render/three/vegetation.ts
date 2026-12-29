import * as T from "three";
import { mapDef } from "../../../src/mapdefs";
import { terrainNoise } from "../../../src/maps";
import { cell, random, sizeScale, STRIDE } from "../../../src/world";
import type { Landscape } from "./landscape";

const WIDTH = 24;
export const fullVegetationRange = { trees: 168, shadows: 76 };
type VegetationRange = Readonly<typeof fullVegetationRange>;
interface Grove {
  x: number;
  z: number;
  bounds: T.Box3;
  mesh?: T.Mesh<T.InstancedBufferGeometry>;
  shadow?: T.Mesh<T.InstancedBufferGeometry>;
}

export class Vegetation {
  readonly group = new T.Group();
  private groves: Grove[] = [];
  /** Forest left in the cells the match has changed. A cell not listed is untouched forest. */
  private overlay = new Map<number, number>();
  private visible = new Set<Grove>();
  private material: T.ShaderMaterial;
  private shadowMaterial = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {},
    vertexShader: `
      attribute vec4 tree;
      attribute vec2 slope;
      varying vec2 disc;
      uniform vec2 worldSize;
      varying vec2 groundUV;
      void main(){
        disc=uv*2.-1.;
        groundUV=tree.xz/worldSize+.5;
        vec2 offset=(disc*vec2(.40,.25)+vec2(.19,-.08))*tree.w;
        vec3 p=tree.xyz+vec3(offset.x,.065+dot(offset,slope),offset.y);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,
    fragmentShader: `varying vec2 disc;
      // Hide shadows rooted in unexplored terrain as well as the trees.
      varying vec2 groundUV;
      uniform sampler2D known;
      uniform float veil;
      void main(){if(veil>.5 && texture2D(known,groundUV).r<.8) discard;
        float alpha=1.-smoothstep(.08,1.,dot(disc,disc));
        gl_FragColor=vec4(.029,.043,.021,.34*alpha);}`,
    side: T.DoubleSide,
    forceSinglePass: true,
  });
  private frustum = new T.Frustum();
  private projection = new T.Matrix4();
  constructor(
    private land: Landscape,
    canopy: T.Texture,
    private baked?: readonly Float32Array[],
  ) {
    const { width, height } = land.world;
    const halfX = (width - 1) / 2, halfZ = (height - 1) / 2;
    this.shadowMaterial.uniforms = {
      worldSize: { value: new T.Vector2(width, height) },
      known: { value: land.knownTexture },
      veil: land.fogStrength,
    };
    this.material = new T.ShaderMaterial({
      fog: true,
      uniforms: {
        ...T.UniformsUtils.clone(T.UniformsLib.fog),
        canopy: { value: canopy },
        winter: { value: 0 },
        sight: { value: land.sightTexture },
        known: { value: land.knownTexture },
        groundColor: { value: land.groundTexture },
        veil: land.fogStrength,
        worldSize: { value: new T.Vector2(width, height) },
      },
      vertexShader: `
        #include <fog_pars_vertex>
        attribute vec4 tree;
        attribute vec3 variety;
        uniform vec2 worldSize;
        varying vec2 groundUV;
        varying vec2 atlasUv;
        varying float shade;
        void main() {
          vec4 base = viewMatrix * vec4(tree.xyz,1.);
          float far = 1.-smoothstep(102.,165.,-base.z);
          // Thin the grove gradually before it blends into the aerial forest colour.
          float presence = smoothstep(variety.z*.92,variety.z*.92+.08,far);
          vec2 size = vec2(variety.y,1.) * tree.w * presence;
          base.xy += vec2(position.x*size.x, position.y*size.y);
          gl_Position = projectionMatrix * base;
          vec4 mvPosition = base;
          #include <fog_vertex>
          groundUV=tree.xz/worldSize+.5;
          float flip=step(.5,fract(variety.z*17.7));
          atlasUv = vec2((variety.x+mix(uv.x,1.-uv.x,flip))/3.,uv.y);
          shade = .80 + .29*variety.z;
        }`,
      fragmentShader: `
        #include <fog_pars_fragment>
        uniform sampler2D canopy;
        uniform float winter,veil;
        // Both quality tiers sample the same world-space discovery and current sight masks.
        uniform sampler2D sight,known,groundColor;
        varying vec2 groundUV;
        varying vec2 atlasUv;
        varying float shade;
        void main() {
          vec4 leaf=texture2D(canopy,atlasUv);
          if(leaf.a<.57) discard;
          float frost = winter * smoothstep(.07,.32,leaf.g) * .55;
          float light=mix(1.,.64+.36*texture2D(sight,groundUV).r,veil);
          vec3 tint=vec3(.92+(shade-.9)*.68,1.,.95+(shade-.9)*.45);
          vec3 tree=mix(leaf.rgb*shade*tint,vec3(.66,.72,.71),frost)*light;
          if(veil>.5) {
            // Forests are part of the static terrain, visible as muted silhouettes under the haze.
            vec3 ground=textureLod(groundColor,groundUV,3.).rgb;
            vec3 muted=mix(ground,tree,.30);
            float luminance=dot(muted,vec3(.2126,.7152,.0722));
            vec3 silhouette=mix(mix(vec3(luminance),muted,.65),vec3(.92,.94,.95),.32);
            tree=mix(silhouette,tree,smoothstep(.05,.95,texture2D(known,groundUV).r));
          }
          gl_FragColor=vec4(tree,1.);
          #include <colorspace_fragment>
          #include <fog_fragment>
        }`,
    });
    for (let z = 0; z < height; z += WIDTH)
      for (let x = 0; x < width; x += WIDTH) {
        let low = Infinity,
          high = -Infinity;
        for (let j = z; !baked && j < Math.min(z + WIDTH, height); j++)
          for (let i = x; i < Math.min(x + WIDTH, width); i++) {
            const h = land.heightScale * land.world.tiles.elevation[cell(i, j)];
            low = Math.min(low, h);
            high = Math.max(high, h);
          }
        if (baked) {
          const bounds = baked[this.groves.length * 4];
          low = bounds[0];
          high = bounds[1];
        }
        this.groves.push({
          x,
          z,
          bounds: new T.Box3(
            new T.Vector3(x - halfX - 3, low - 3, z - halfZ - 3),
            new T.Vector3(Math.min(x + WIDTH, width) - halfX + 3,
              high + 5,
              Math.min(z + WIDTH, height) - halfZ + 3,),
          ),
        });
      }
  }
  bake() {
    return this.groves.flatMap(grove => [
      Float32Array.of(grove.bounds.min.y + 3, grove.bounds.max.y - 5),
      ...this.sample(grove),
    ]);
  }

  /** Take the room's forest changes, and replant only the patches where something differs. */
  setForest(cells: readonly (readonly [number, number])[]) {
    const next = new Map(cells.map(([at, density]) => [at, density] as const));
    const columns = Math.ceil(this.land.world.width / WIDTH);
    const dirty = new Set<number>();
    for (const at of new Set([...this.overlay.keys(), ...next.keys()]))
      if (this.overlay.get(at) !== next.get(at))
        dirty.add(Math.floor(Math.floor(at / STRIDE) / WIDTH) * columns + Math.floor((at % STRIDE) / WIDTH));
    this.overlay = next;
    for (const index of dirty) {
      const grove = this.groves[index];
      if (!grove?.mesh) continue;
      this.group.remove(grove.mesh, grove.shadow!);
      grove.mesh.geometry.dispose();
      grove.mesh = grove.shadow = undefined;
      this.visible.delete(grove);
    }
  }

  private sample(grove: Grove) {
    const { world } = this.land,
      rng = random(
        world.seed ^
          Math.imul(grove.x + 1, 73471) ^
          Math.imul(grove.z + 1, 9811),
      );
    const roots: number[] = [],
      variants: number[] = [],
      slopes: number[] = [];
    const tropical = world.climateType === "Tropical";
    // Random candidate order also gives a stable, evenly distributed lower detail subset.
    for (let n = 0; n < WIDTH * WIDTH * 1.3; n++) {
      const x = grove.x + rng() * WIDTH - 0.5,
        z = grove.z + rng() * WIDTH - 0.5;
      const i = Math.round(x),
        j = Math.round(z);
      if (i < 0 || j < 0 || i >= world.width || j >= world.height) continue;
      const ground = world.tiles.ground(cell(i, j));
      // Trees stand only where the rules see forest, apart from low shrubs on open ground.
      if (ground !== "forest" && ground !== "meadow" && ground !== "field")
        continue;
      const thicket = terrainNoise(x * 0.22, z * 0.22, world.seed ^ 67);
      const understorey = ground !== "forest";
      if (
        understorey &&
        ((ground === "meadow" && thicket < 0.66) || rng() > 0.15)
      )
        continue;
      if (
        understorey &&
        world.sites.some(
          (s) =>
            Math.abs(i - (s.at % STRIDE)) < 9 &&
            Math.abs(j - Math.floor(s.at / STRIDE)) < 9,
        ) &&
        ground !== "field"
      )
        continue;
      if (!understorey && rng() > 0.47 + 0.51 * thicket) continue;
      // Cut forest keeps fewer trees, and none once cleared.
      const left = ground === "forest" ? this.overlay.get(cell(i, j)) : undefined;
      if (left !== undefined && (left <= 0 || rng() >= left)) continue;
      const pos = this.land.point(x, z);
      const type = tropical
        ? rng() < 0.4 &&
          world.tiles.elevation[cell(i, j)] < 8 * sizeScale(world)
          ? 2
          : 0
        : rng() < mapDef(world.template).look.conifers
          ? 1
          : 0;
      const height =
        (understorey ? 0.24 + 0.54 * rng() : 1.05 + 1.48 * rng()) *
        (0.83 + 0.35 * thicket);
      const elevation = (dx: number, dz: number) =>
        this.land.heightScale * world.tiles.elevation[
          cell(
            Math.min(world.width - 1, Math.max(0, i + dx)),
            Math.min(world.height - 1, Math.max(0, j + dz)),
          )
        ];
      slopes.push(
        (elevation(1, 0) - elevation(-1, 0)) * 0.5,
        (elevation(0, 1) - elevation(0, -1)) * 0.5,
      );
      roots.push(pos.x, pos.y - 0.035, pos.z, height);
      variants.push(type, 0.82 + 0.34 * rng(), rng());
    }
    return [Float32Array.from(roots), Float32Array.from(variants), Float32Array.from(slopes)];
  }

  private plant(grove: Grove) {
    const columnCount = Math.ceil(this.land.world.width / WIDTH);
    const index = (grove.z / WIDTH * columnCount + grove.x / WIDTH) * 4;
    const [roots, variants, slopes] = this.baked?.slice(index + 1, index + 4) ?? this.sample(grove);
    const g = new T.InstancedBufferGeometry();
    g.setIndex([0, 1, 2, 2, 1, 3]);
    g.setAttribute(
      "position",
      new T.Float32BufferAttribute(
        [-0.5, 0, 0, 0.5, 0, 0, -0.5, 1, 0, 0.5, 1, 0],
        3,
      ),
    );
    g.setAttribute(
      "uv",
      new T.Float32BufferAttribute([0, 0, 1, 0, 0, 1, 1, 1], 2),
    );
    g.setAttribute(
      "tree",
      new T.InstancedBufferAttribute(roots, 4),
    );
    g.setAttribute(
      "variety",
      new T.InstancedBufferAttribute(variants, 3),
    );
    g.instanceCount = roots.length / 4;
    const mesh = new T.Mesh(g, this.material);
    mesh.frustumCulled = false; // Bounds include the shader-positioned canopy.
    grove.mesh = mesh;
    g.setAttribute(
      "slope",
      new T.InstancedBufferAttribute(slopes, 2),
    );
    grove.shadow = new T.Mesh(g, this.shadowMaterial);
    grove.shadow.frustumCulled = false;
    this.group.add(mesh, grove.shadow);
  }
  update(camera: T.PerspectiveCamera, winter: boolean, range: VegetationRange = fullVegetationRange) {
    this.material.uniforms.winter.value = Number(winter);
    camera.updateMatrixWorld();
    this.projection.multiplyMatrices(
      camera.projectionMatrix,
      camera.matrixWorldInverse,
    );
    this.frustum.setFromProjectionMatrix(this.projection);
    let built = 0,
      pending = false;
    const { width, height } = this.land.world;
    const columns = Math.ceil(width / WIDTH), rows = Math.ceil(height / WIDTH);
    const x = camera.position.x + (width - 1) / 2, z = camera.position.z + (height - 1) / 2;
    // Grove bounds include three tiles of canopy beyond their nominal footprint.
    const radius = range.trees + 3;
    const minX = Math.max(0, Math.floor((x - radius) / WIDTH));
    const maxX = Math.min(columns - 1, Math.floor((x + radius) / WIDTH));
    const minZ = Math.max(0, Math.floor((z - radius) / WIDTH));
    const maxZ = Math.min(rows - 1, Math.floor((z + radius) / WIDTH));
    const next = new Set<Grove>();
    for (let row = minZ; row <= maxZ; row++)
      for (let col = minX; col <= maxX; col++) {
        const grove = this.groves[row * columns + col];
        const distance = grove.bounds.distanceToPoint(camera.position);
        if (distance >= range.trees || !this.frustum.intersectsBox(grove.bounds)) continue;
        if (!grove.mesh) {
          if (built >= 4) { pending = true; continue; }
          this.plant(grove);
          built++;
        }
        next.add(grove);
        grove.mesh!.visible = true;
        grove.shadow!.visible = distance < range.shadows;
      }
    for (const grove of this.visible) if (!next.has(grove)) {
      grove.mesh!.visible = false;
      grove.shadow!.visible = false;
    }
    this.visible = next;
    return pending;
  }
  dispose() {
    for (const g of this.groves) g.mesh?.geometry.dispose();
    this.material.dispose();
    this.shadowMaterial.dispose();
  }
}

// Tilled soil fades into grass at the edge of each furrow.
export function seedbedMaterial() {
  const size = 128,
    data = new Uint8Array(size * size * 4),
    rng = random(8281);
  for (let z = 0; z < size; z++)
    for (let x = 0; x < size; x++) {
      const u = (x + 0.5) / size,
        v = (z + 0.5) / size;
      const patch = terrainNoise(u * 14, v * 14, 123),
        grain = rng();
      const furrow =
        0.5 + 0.5 * Math.cos((u - 0.5) * 8 * 2 * Math.PI + patch * 0.64);
      const level = 0.71 + furrow * 0.26 + patch * 0.22 + grain * 0.22;
      const edge = Math.min(u, v, 1 - u, 1 - v);
      const n = (z * size + x) * 4;
      data.set(
        [
          85 * level,
          69 * level,
          47 * level,
          255 * T.MathUtils.clamp((edge - 0.008 - 0.03 * patch) * 43, 0, 1),
        ],
        n,
      );
    }
  const map = new T.DataTexture(data, size, size);
  map.colorSpace = T.SRGBColorSpace;
  map.generateMipmaps = true;
  map.magFilter = T.LinearFilter;
  map.minFilter = T.LinearMipmapLinearFilter;
  map.needsUpdate = true;
  return new T.MeshLambertMaterial({ map, alphaTest: 0.4 });
}

// Crossed strips keep the foliage volume when the player orbits the field.
// Geometry is shared by all patches at the same growth stage.
export function cropGeometry(stage: number, rye: boolean) {
  const randomPlant = random(7861),
    positions: number[] = [],
    colors: number[] = [],
    uv: number[] = [],
    indices: number[] = [];
  const slot = stage === 0 ? 0 : stage === 3 ? 2 : 1;
  const baseHeight = [0.085, 0.15, 0.225, 0.28][stage] * (rye ? 1.12 : 1);
  for (let row = 0; row < 8; row++)
    for (let plant = 0; plant < 17; plant++) {
      const x = (row - 3.5) * 0.109 + (randomPlant() - 0.5) * 0.04;
      const z = (plant - 8) * 0.051 + (randomPlant() - 0.5) * 0.035;
      const height = baseHeight * (0.76 + 0.49 * randomPlant());
      const width =
        (stage === 0 ? 0.082 : 0.134) * (0.8 + randomPlant() * 0.45);
      const rotation = randomPlant() * Math.PI,
        bend = (randomPlant() - 0.25) * height * 0.21;
      const tint = 0.66 + randomPlant() * 0.31;
      for (let card = 0; card < 2; card++) {
        const angle = rotation + (card * Math.PI) / 2;
        const dx = (Math.cos(angle) * width) / 2,
          dz = (Math.sin(angle) * width) / 2;
        const first = positions.length / 3;
        positions.push(
          x - dx,
          0,
          z - dz,
          x + dx,
          0,
          z + dz,
          x - dx + bend,
          height,
          z - dz,
          x + dx + bend,
          height,
          z + dz,
        );
        indices.push(
          first,
          first + 1,
          first + 2,
          first + 2,
          first + 1,
          first + 3,
        );
        const u0 = (slot + 0.005) / 3,
          u1 = (slot + 0.995) / 3;
        uv.push(u0, 0, u1, 0, u0, 1, u1, 1);
        for (let v = 0; v < 4; v++)
          colors.push(
            tint * (v < 2 ? 0.55 : 1) * (rye ? 0.94 : 1),
            tint * (v < 2 ? 0.50 : 0.89),
            tint * (v < 2 ? 0.43 : stage === 3 ? 0.64 : 0.84),
          );
      }
    }
  const g = new T.BufferGeometry();
  g.setIndex(indices);
  g.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
  g.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  return g;
}
