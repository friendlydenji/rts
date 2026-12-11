import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { arch, cpus, platform, release } from "node:os";
import { makeWorld, xy } from "../src/world.ts";
import { packWorld } from "../src/world/transfer.ts";

const rectangle = process.env.MAP_RECTANGLE === "1";
const width = rectangle ? 1536 : Number(process.env.MAP_SIZE || 384);
const height = rectangle ? 1280 : width;
const hardware = process.env.GPU === "1";
const browser = await chromium.launch({
  headless: !hardware,
  executablePath: process.env.CHROME_BIN || "/opt/google/chrome/chrome",
  args: [
    "--no-sandbox",
    ...(hardware
      ? []
      : ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"]),
    "--disable-dev-shm-usage",
  ],
});
try {
  const page = await browser.newPage({
    viewport: { width: 1280, height: 800 },
  });
  if (rectangle) {
    // Supply a rectangle at the preview worker boundary without adding a lobby map.
    const world = makeWorld(76392, "River Basin", width);
    world.height = height;
    world.sites = world.sites.filter(({ at }) => xy(at).z < height);
    world.objectives = world.objectives.filter((at) => xy(at).z < height);
    const { data, ...map } = packWorld(world);
    await page.route("**/rectangular-test-terrain", (route) =>
      route.fulfill({ body: Buffer.from(data), contentType: "application/octet-stream" }),
    );
    await page.route("**/assets/map-worker-*.js", (route) =>
      route.fulfill({ contentType: "text/javascript", body: `
        self.onmessage = async () => {
          const response = await fetch('/rectangular-test-terrain');
          const data = await response.arrayBuffer();
          self.postMessage({ ...${JSON.stringify(map)}, data }, [data]);
        };
      ` }),
    );
  }
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error" && !m.location().url.endsWith("/favicon.ico"))
      errors.push(m.text());
  });
  await page.addInitScript(() => {
    window.terrainDraws = 0;
    for (const name of [
      "drawElements",
      "drawArrays",
      "drawElementsInstanced",
      "drawArraysInstanced",
    ]) {
      const original = WebGL2RenderingContext.prototype[name];
      WebGL2RenderingContext.prototype[name] = function (...args) {
        window.terrainDraws++;
        return original.apply(this, args);
      };
    }
  });
  await page.goto(process.env.GAME_URL || "http://127.0.0.1:2574");
  if (!rectangle && process.env.MAP_SIZE)
    await page.locator("#mapSize").selectOption(process.env.MAP_SIZE);
  await page
    .locator("#atlas h2")
    .filter({ hasText: width + " × " + height })
    .waitFor({ timeout: 60000 });
  const overviewDraws = rectangle ? await page.evaluate(async () => {
    const before = window.terrainDraws;
    document.querySelector("#overview").click();
    await new Promise((resolve) => requestAnimationFrame(resolve));
    return window.terrainDraws - before;
  }) : undefined;
  if (process.env.ZOOM_PREVIEW)
    await page.locator("#map").screenshot({ path: process.env.ZOOM_PREVIEW });
  await page.locator("#home").click();
  await page.waitForTimeout(450);
  const renderer = await page.evaluate(() => {
    const context = document.querySelector("canvas")?.getContext("webgl2");
    if (!context) throw new Error("A WebGL2 context is required.");
    const debug = context.getExtension("WEBGL_debug_renderer_info");
    return debug ? context.getParameter(debug.UNMASKED_RENDERER_WEBGL) : null;
  });
  if (
    hardware &&
    (!renderer ||
      /swiftshader|llvmpipe|softpipe|software|basic render|lavapipe|virtualbox/i.test(
        renderer,
      ))
  )
    throw new Error(
      "Hardware renderer unavailable: " + (renderer ?? "unidentified renderer"),
    );
  const result = await page.evaluate(async () => {
    const canvas = document.querySelector("canvas");
    const gl = canvas.getContext("webgl2");
    const frame = () =>
      new Promise((resolve) => requestAnimationFrame(resolve));
    function wheel(deltaY) {
      canvas.dispatchEvent(
        new WheelEvent("wheel", {
          deltaY,
          bubbles: true,
          cancelable: true,
          clientX: 800,
          clientY: 400,
        }),
      );
    }
    let responsive = 0;
    for (let i = 0; i < 12; i++) {
      const before = window.terrainDraws;
      wheel(i < 6 ? -60 : 60);
      await frame();
      if (window.terrainDraws > before) responsive++;
    }
    // Force both versions to paint, even if the old one missed its wheel event.
    const times = [],
      calls = [];
    for (let i = 0; i < 23; i++) {
      await frame();
      const before = window.terrainDraws,
        start = performance.now();
      document.querySelector("#home").click();
      wheel(-100 - (i % 3) * 40);
      await frame();
      gl.readPixels(
        Math.floor(gl.drawingBufferWidth / 2),
        Math.floor(gl.drawingBufferHeight / 2),
        1,
        1,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        new Uint8Array(4),
      );
      if (i >= 3) {
        times.push(performance.now() - start);
        calls.push(window.terrainDraws - before);
      }
    }
    times.sort((a, b) => a - b);
    calls.sort((a, b) => a - b);
    return {
      immediateFrames: responsive,
      wheelEvents: 12,
      medianMs: times[10],
      p95Ms: times[18],
      medianDraws: calls[10],
    };
  });
  console.log(
    JSON.stringify({
      timestamp: new Date().toISOString(),
      machine: {
        os: platform(),
        release: release(),
        architecture: arch(),
        cpu: cpus()[0]?.model,
      },
      browser: "Chromium " + browser.version(),
      renderer,
      mapSize: rectangle ? { width, height } : width,
      overviewDraws,
      viewport: page.viewportSize(),
      ...result,
    }),
  );
  assert.deepEqual(errors, []);
  if (rectangle) assert.ok(overviewDraws > result.medianDraws);
  if (!process.env.BASELINE) assert.equal(result.immediateFrames, 12);
} finally {
  await browser.close();
}
