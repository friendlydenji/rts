/** Geographic colours used at both map scales. */
export const chartGround = {
  meadow: [143, 164, 105],
  forest: [76, 112, 79],
  rock: [159, 151, 136],
  river: [75, 130, 151],
  bridge: [202, 174, 128],
  field: [181, 167, 100],
  beach: [215, 197, 152],
} as const;

function hash(x: number, y: number) {
  let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}

function noise(x: number, y: number) {
  const ix = Math.floor(x), iy = Math.floor(y);
  let u = x - ix, v = y - iy;
  u *= u * (3 - 2 * u);
  v *= v * (3 - 2 * v);
  const a = hash(ix, iy) * (1 - u) + hash(ix + 1, iy) * u;
  const b = hash(ix, iy + 1) * (1 - u) + hash(ix + 1, iy + 1) * u;
  return a * (1 - v) + b * v;
}

/** Opaque, terrain-independent cloud field in normalized map coordinates. */
export function cloudTone(x: number, y: number) {
  const u = x * 10 + (noise(x * 5 + 31, y * 5 + 19) - 0.5) * 0.9;
  const v = y * 15 + (noise(x * 5 + 12, y * 5 + 37) - 0.5) * 0.9;
  const density = (a: number, b: number) => noise(a, b) * 0.56
    + noise(a * 2, b * 2) * 0.27 + noise(a * 4, b * 4) * 0.12 + noise(a * 8, b * 8) * 0.05;
  const mass = density(u, v);
  const shadow = density(u - .24, v - .29) - mass;
  const light = Math.max(0, Math.min(1, (mass - .23) / .52));
  return Math.max(165, Math.min(253, 194 + 56 * light - 36 * shadow));
}

export function paintClouds(canvas: HTMLCanvasElement, width: number, height: number) {
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;
  const image = ctx.createImageData(width, height);
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    const tone = cloudTone(x / width, y / height), i = (y * width + x) * 4;
    image.data[i] = tone - 5;
    image.data[i + 1] = tone - 1;
    image.data[i + 2] = tone + 3;
    image.data[i + 3] = 255;
  }
  ctx.putImageData(image, 0, 0);
}
