import test from "node:test";
import assert from "node:assert/strict";
import { Parchment, soften } from "../web/parchment";
import { Explored } from "../web/explored";
import { cell } from "../src/world";

test("softening keeps a fully known map known and a fully unknown map unknown", () => {
  const size = 20;
  assert.ok(soften(new Uint8Array(size * size).fill(255), size).every((v) => Math.abs(v - 1) < 1e-6));
  assert.ok(soften(new Uint8Array(size * size), size).every((v) => v === 0));
});

test("softening fades the edge of a known patch without moving it", () => {
  const size = 40,
    seen = new Uint8Array(size * size);
  for (let z = 10; z < 30; z++) for (let x = 10; x < 30; x++) seen[z * size + x] = 255;
  const field = soften(seen, size);
  assert.ok(field[20 * size + 20] > 0.99, "inside stays known");
  assert.ok(field[20 * size + 2] < 0.01, "far outside stays unknown");
  const edge = field[20 * size + 10];
  assert.ok(edge > 0.2 && edge < 0.8, `edge is partial, got ${edge}`);
  // Symmetric in both directions.
  assert.ok(Math.abs(field[20 * size + 9] - field[20 * size + 30]) < 1e-6);
  assert.ok(Math.abs(field[9 * size + 20] - field[30 * size + 20]) < 1e-6);
});


test("softening keeps known and unknown rows distinct on a rectangular chart", () => {
  const width = 6, height = 20;
  const seen = new Uint8Array(width * height);
  seen.fill(255, width * 10);
  const field = soften(seen, width, height);
  assert.equal(field.length, width * height);
  assert.equal(field[width - 1], 0);
  assert.equal(field.at(-1), 1);
  assert.ok(field[10 * width] > 0.5);
  assert.equal(field[10 * width], field[11 * width - 1]);
});

test("redrawing only newly explored areas matches redrawing the whole chart", () => {
  const width = 64, height = 48, scale = 2;
  const canvas = () => {
    let data = new Uint8ClampedArray(0), w = 0, h = 0;
    const resize = () => { data = new Uint8ClampedArray(w * h * 4); };
    return {
      style: {}, className: "", setAttribute: () => {},
      set width(v: number) { w = v; resize(); }, get width() { return w; },
      set height(v: number) { h = v; resize(); }, get height() { return h; },
      pixels: () => data,
      getContext: () => ({
        createImageData: (cw: number, ch: number) => ({ width: cw, height: ch, data: new Uint8ClampedArray(cw * ch * 4) }),
        putImageData: (image: { width: number; height: number; data: Uint8ClampedArray }, x: number, y: number) => {
          for (let row = 0; row < image.height; row++)
            data.set(image.data.subarray(row * image.width * 4, (row + 1) * image.width * 4), ((y + row) * w + x) * 4);
        },
      }),
    };
  };
  (globalThis as any).document = { createElement: canvas };
  const chart = () => {
    const parchment = new Parchment({ after: () => {}, parentElement: { append: () => {} }, append: () => {} } as unknown as HTMLElement) as any;
    parchment.landPixels = { data: new Uint8ClampedArray(width * height * scale * scale * 4).fill(200) };
    return parchment;
  };
  const sights: [number, number][] = [[cell(10, 10), 6], [cell(14, 11), 5], [cell(63, 47), 7], [cell(0, 30), 3]];
  const stepped = chart(), seen = new Explored(width, height);
  for (const sight of sights) {
    seen.mark([sight]);
    stepped.revealExplored(seen);
  }
  const whole = chart(), all = new Explored(width, height);
  all.mark(sights);
  whole.revealExplored(all);
  assert.deepEqual(stepped.shown.pixels(), whole.shown.pixels());
  const pixels: Uint8ClampedArray = whole.shown.pixels();
  for (let y = 0; y < height * scale; y++) for (let x = 0; x < width * scale; x++) {
    if (!all.has(cell(Math.floor(x / scale), Math.floor(y / scale))))
      assert.equal(pixels[(y * width * scale + x) * 4 + 3], 0, "unknown land remains fully covered");
  }
  delete (globalThis as any).document;
});
