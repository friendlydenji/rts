import { Explored } from "../../src/world/explored";

/** A short unsurveyed strip between two known points is visually part of the survey. */
export const surveyGap = 20;
const roundingRadius = 3;
const remainingGap = 12;
const roundOffsets = Array.from({ length: roundingRadius * 2 + 1 }, (_, i) => {
  const z = i - roundingRadius;
  return { z, span: Math.floor(Math.sqrt(roundingRadius ** 2 - z ** 2)) };
});

/** Fill only bounded narrow gaps. All directions read the original field, so
 * a series of fills cannot accidentally join two distant surveyed regions. */
export function closeSurveyGaps(seen: Uint8Array, width: number, height: number, gap = surveyGap) {
  const result = seen.slice();
  const line = (x: number, z: number, dx: number, dz: number, maximum: number) => {
    let previous = -1, step = 0;
    const stride = dz * width + dx;
    while (x >= 0 && x < width && z >= 0 && z < height) {
      const at = z * width + x;
      if (seen[at]) {
        const length = step - previous - 1;
        if (previous >= 0 && length <= maximum)
          for (let i = 1; i <= length; i++) result[at - i * stride] = 255;
        previous = step;
      }
      x += dx;
      z += dz;
      step++;
    }
  };
  const diagonal = Math.floor(gap / Math.SQRT2);
  for (let z = 0; z < height; z++) {
    line(0, z, 1, 0, gap);
    line(0, z, 1, 1, diagonal);
    line(width - 1, z, -1, 1, diagonal);
  }
  for (let x = 0; x < width; x++) {
    line(x, 0, 0, 1, gap);
    if (x > 0) line(x, 0, 1, 1, diagonal);
    if (x < width - 1) line(x, 0, -1, 1, diagonal);
  }
  return result;
}

/** A small circular border softens the grid silhouette of the terrain survey. */
function roundSurvey(source: Uint8Array, width: number, height: number) {
  const result = source.slice();
  for (let z = 0; z < height; z++) for (let x = 0; x < width; x++) {
    const at = z * width + x;
    if (!source[at]) continue;
    if (x > 0 && x + 1 < width && z > 0 && z + 1 < height &&
        source[at - 1] && source[at + 1] && source[at - width] && source[at + width]) continue;
    for (const { z: dz, span } of roundOffsets) {
      const row = z + dz;
      if (row < 0 || row >= height) continue;
      result.fill(255, row * width + Math.max(0, x - span),
        row * width + Math.min(width, x + span + 1));
    }
  }
  return result;
}

/** Blur a 0/1 field so the edge of what is known fades instead of stepping. */
export function soften(seen: Uint8Array, width: number, height = width, radius = 2) {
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

/** Derived terrain coverage for all map views. Actual discovery still controls
 * orders, objectives and contacts. Process only newly touched map patches. */
export class SurveyCoverage {
  readonly mask: Explored;
  /** Feathered terrain coverage, uploaded directly to the 3D renderer. */
  readonly field: Uint8Array;
  private initialized = false;

  constructor(private readonly actual: Explored) {
    this.mask = new Explored(actual.width, actual.height);
    this.field = new Uint8Array(actual.width * actual.height);
  }

  update() {
    const { actual, mask } = this;
    const fresh = actual.takeFresh();
    const areas = this.initialized ? fresh : actual.knownAreas();
    this.initialized = true;
    const { width, height } = actual;
    const pad = surveyGap + roundingRadius + remainingGap + 1;
    for (const area of areas) {
      const x0 = Math.max(0, area.x0 - pad), z0 = Math.max(0, area.z0 - pad);
      const x1 = Math.min(width, area.x1 + pad + 1), z1 = Math.min(height, area.z1 + pad + 1);
      const span = x1 - x0, rows = z1 - z0;
      const part = new Uint8Array(span * rows);
      for (let z = 0; z < rows; z++) {
        const start = (z0 + z) * width + x0;
        part.set(actual.seen.subarray(start, start + span), z * span);
      }
      const rounded = roundSurvey(closeSurveyGaps(part, span, rows), span, rows);
      // Join remaining small cuts in the rounded survey, using one bounded second pass.
      mask.markMask(x0, z0, span, closeSurveyGaps(rounded, span, rows, remainingGap));
    }
    // Recompute the continuous edge only around newly touched patches, after all gap fills.
    const radius = 4, reach = radius * 2;
    for (const area of areas) {
      const bounds = (padding: number) => ({
        x0: Math.max(0, area.x0 - padding), z0: Math.max(0, area.z0 - padding),
        x1: Math.min(width, area.x1 + padding + 1), z1: Math.min(height, area.z1 + padding + 1),
      });
      const output = bounds(pad + reach), input = bounds(pad + reach * 2);
      const span = input.x1 - input.x0, rows = input.z1 - input.z0;
      const part = new Uint8Array(span * rows);
      for (let z = 0; z < rows; z++) {
        const start = (input.z0 + z) * width + input.x0;
        part.set(mask.seen.subarray(start, start + span), z * span);
      }
      const smoothed = soften(part, span, rows, radius);
      for (let z = output.z0; z < output.z1; z++) for (let x = output.x0; x < output.x1; x++)
        this.field[z * width + x] = Math.round(255 * smoothed[(z - input.z0) * span + x - input.x0]);
    }
  }
}
