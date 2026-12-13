import { chromium, firefox } from "playwright-core";
import assert from "node:assert/strict";
import { MAP_SIZES, STRIDE, TEMPLATES, makeWorld, route, xy } from "../src/world";

// Plays a solo campaign, sends parties on long marches and reports how much work
// the browser does per second while they move. Needs a running server.
const url = new URL(process.env.GAME_URL ?? "http://127.0.0.1:2574");
url.searchParams.set("stats", "");
if (process.env.GLIDE) url.searchParams.set("glide", process.env.GLIDE);
const SECONDS = Number(process.env.SECONDS ?? 12);
const PARTIES = Number(process.env.PARTIES ?? 3);
const SEED = 76392;
const template = process.env.MAP_TEMPLATE ?? TEMPLATES[0];
const peoplePerParty = Number(process.env.PEOPLE_PER_PARTY ?? 3);
const workers = Number(process.env.WORKERS ?? 0);
const world = makeWorld(SEED, template, MAP_SIZES[0]);
const distance = Math.min(110, Math.floor(Math.min(world.width, world.height) / 2));
const home = world.sites[0].at;
const origin = xy(home);

// Reachable land destinations far enough away to keep a party walking.
const destinations: number[] = [];
for (let i = 0; i < 600 && destinations.length < PARTIES; i++) {
  const x = 12 + ((i * 97) % (world.width - 24)),
    z = 12 + ((i * 53) % (world.height - 24));
  if (Math.abs(x - origin.x) + Math.abs(z - origin.z) < distance) continue;
  const at = z * STRIDE + x;
  const path = route(world, home, at);
  if (path && path.length > Math.min(140, distance + 12) && path.length < 400) destinations.push(at);
}
assert.equal(destinations.length, PARTIES, "no reachable destinations found");

// Fields near the town make the static scene heavier, as it is in a real game.
const FIELDS = Number(process.env.FIELDS ?? 0);
const fields: number[] = [];
for (let dz = -5; dz <= 5 && fields.length < FIELDS; dz++)
  for (let dx = -5; dx <= 5 && fields.length < FIELDS; dx++) {
    const at = (origin.z + dz) * STRIDE + origin.x + dx;
    if (
      Math.abs(dx) + Math.abs(dz) <= 5 &&
      Math.abs(dx) + Math.abs(dz) > 1 &&
      ["meadow", "field"].includes(world.tiles.ground(at))
    )
      fields.push(at);
  }

const engine = process.env.BROWSER ?? "firefox";
assert.ok(engine === "chromium" || engine === "firefox", "BROWSER must be chromium or firefox");
const browser = engine === "firefox"
  ? await firefox.launch({ firefoxUserPrefs: { "webgl.force-enabled": true } })
  : await chromium.launch({
      executablePath: process.env.CHROME_BIN ?? "/opt/google/chrome/chrome",
      args: [
        "--no-sandbox",
        "--enable-unsafe-swiftshader",
        "--use-angle=swiftshader",
        "--disable-dev-shm-usage",
      ],
    });
try {
  const page = await browser.newPage({
    viewport: {
      width: Number(process.env.VIEW_WIDTH ?? 960),
      height: Number(process.env.VIEW_HEIGHT ?? 600),
    },
  });
  const errors: string[] = [];
  const models = new Set<string>();
  page.on("response", (res) => {
    const path = new URL(res.url()).pathname;
    if (res.ok() && path.endsWith(".glb")) models.add(path);
  });
  page.on("pageerror", (e) => errors.push(e.message));
  page.setDefaultTimeout(22000);
  await page.goto(url.href);
  await page.locator("#map canvas").waitFor();
  await page
    .getByRole("button", { name: "Solo Dev Test", exact: true })
    .click();
  await page.locator("#template").selectOption(template);
  await page.locator("#campaign-settings summary").click();
  if (await page.locator("#seed").count()) await page.locator("#seed").fill(String(SEED));
  if (workers || peoplePerParty * PARTIES > 12)
    await page.locator("#pop").fill("120");
  await page.getByRole("button", { name: "Start solo setup" }).click();
  await page.locator('[data-site="0"]').click();
  await page.locator('[data-action="claim"]').click();
  await page.locator('[data-action="start"]').click();
  await page.locator("#realm-view").waitFor();
  await page.locator("#home").click();
  await page.waitForFunction(() => "marchwater" in window);
  for (const at of fields) {
    await page.evaluate(
      `window.marchwater.send({ op: "sow", kind: "seeds", n: 1, at: ${at} })`,
    );
    await page.waitForTimeout(190);
  }
  if (workers) {
    await page.evaluate(`window.marchwater.send({ op: "assign", from: "Idle", to: "Forager", n: ${workers} })`);
    await page.waitForFunction("window.marchwater.stats().styledUnits > 0");
  }
  // The page code is a string: tsx would add helper calls that the page lacks.
  const dispatched = await page.evaluate(`(() => {
    const game = window.marchwater;
    ${JSON.stringify(destinations)}.forEach((at) =>
      game.send({
        op: "dispatch",
        kind: "Civilians",
        job: "all",
        n: ${peoplePerParty},
        food: 0,
        water: 0,
        wood: 0,
        stone: 0,
        seeds: 0,
        at,
      }),
    );
    return ${destinations.length};
  })()`);
  await page.waitForTimeout(1500);
  if (process.env.DEBUG)
    console.log("toast:", await page.locator("#toast").innerText());
  if (process.env.RENDER_PREVIEW) await page.locator("#map").screenshot({ path: process.env.RENDER_PREVIEW });
  const result = await page.evaluate(`(async () => {
    const seconds = ${SECONDS};
    const game = window.marchwater;
    const start = game.stats();
    const frames = [];
    let peakDrawCalls = start.calls;
    let last = performance.now(),
      running = true;
    const tick = (now) => {
      frames.push(now - last);
      peakDrawCalls = Math.max(peakDrawCalls, game.stats().calls);
      last = now;
      if (running) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    await new Promise((resolve) => setTimeout(resolve, seconds * 1000));
    running = false;
    const end = game.stats();
    frames.sort((a, b) => a - b);
    const delta = (key) => end[key] - start[key];
    return {
      seconds,
      quality: end.quality,
      pixelRatio: end.pixelRatio,
      bufferPixels: end.bufferPixels,
      shadowUpdates: delta("shadowUpdates"),
      updates: delta("updates"),
      updateMsPerSecond: delta("updateMs") / seconds,
      rebuilds: delta("rebuilds"),
      rebuildMsPerSecond: delta("rebuildMs") / seconds,
      framesDrawn: delta("frames"),
      glideFrames: delta("glides"),
      renderMsPerFrame: delta("renderMs") / Math.max(1, delta("frames")),
      rafMedianMs: frames[Math.floor(frames.length / 2)],
      rafP95Ms: frames[Math.floor(frames.length * 0.95)],
      drawCalls: end.calls,
      peakDrawCalls,
      triangles: end.triangles,
      geometries: end.geometries,
      textures: end.textures,
      pieces: end.pieces,
      units: end.units,
      styledUnits: end.styledUnits,
      movers: start.movers,
      artProfile: end.artProfile,
      unitBuilds: delta("unitBuilds"),
      unitChanges: delta("unitChanges"),
    };
  })()`);
  console.log(
    JSON.stringify({
      parties: dispatched,
      fields: fields.length,
      engine,
      template,
      models: [...models].sort(),
      ...(result as object),
    }),
  );
  assert.deepEqual(errors, []);
  if (process.env.ART_PROFILE) {
    assert.equal((result as { artProfile: string }).artProfile, process.env.ART_PROFILE);
    assert.ok((result as { movers: number }).movers >= PARTIES, "marches were not dispatched");
    assert.ok((result as { styledUnits: number }).styledUnits > 0, "no villagers were instanced");
    for (const model of (process.env.ART_MODELS ?? "").split(",").filter(Boolean))
      assert.ok(models.has(`/models/${model}.glb`), `Did not load ${model}`);
  }
} finally {
  await browser.close();
}
