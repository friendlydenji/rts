import assert from "node:assert/strict";
import { chromium, firefox, type Page } from "playwright-core";
import { PerspectiveCamera } from "three";
import { akitsu } from "../src/mapdefs/akitsu";
import { Game } from "../src/sim";
import { land } from "../src/settlement";
import { dist, neighbors, route, xy } from "../src/world";
import { builtSeed } from "../src/world/startup-map";
import { focusOffset, strategyFov } from "../web/core/camera";
import { Landscape } from "../web/render/three/landscape";
import { markerHeight } from "../web/render/three/resource-marks";

async function projection(page: Page, landscape: Landscape, center: number) {
  const viewport = await page.locator("#map canvas").boundingBox();
  assert.ok(viewport);
  const { x, z } = xy(center);
  const target = landscape.point(x, z);
  const camera = new PerspectiveCamera(strategyFov, viewport.width / viewport.height, .1, 3500);
  camera.position.copy(target).add(focusOffset());
  camera.lookAt(target);
  camera.updateMatrixWorld();
  return (at: number, height = 0) => {
    const { x, z } = xy(at);
    const position = landscape.point(x, z);
    position.y += height;
    position.project(camera);
    return [
      viewport.x + (position.x + 1) * viewport.width / 2,
      viewport.y + (1 - position.y) * viewport.height / 2,
    ] as const;
  };
}

// Mirror only the initial setup to project deterministic map cells. All browser
// movement, tent placement and gathering orders still use real pointer input.
const game = new Game({ fieldStart: true, seed: builtSeed, template: akitsu.id, solo: true });
game.add("fixture", "Settler");
game.action("fixture", { op: "claim", site: 0 });
game.action("fixture", { op: "start" });
const world = game.world;
const origin = game.home(game.getRealm("fixture"));
const reserved = new Set([...world.objectives, ...world.sites.map(site => site.at)]);
const open = (at: number) => land(world, at) &&
  (world.tiles.ground(at) === "meadow" || world.tiles.ground(at) === "field") &&
  !reserved.has(at);
const walkingTo = neighbors(origin).find(at => open(at) && neighbors(at).some(open));
assert.ok(walkingTo, "The arrival point has walkable tent sites nearby.");
const tent = neighbors(walkingTo).find(open);
assert.ok(tent);
game.action("fixture", { op: "campMove", at: walkingTo });
game.tick();
assert.equal(game.getRealm("fixture").people[0].at, walkingTo);
game.action("fixture", { op: "placeCamp", at: tent });
const nodes = game.view("fixture").realm?.resourceNodes ?? [];
const landscape = new Landscape(world);

const browser = process.env.BROWSER === "chromium"
  ? await chromium.launch({
    executablePath: process.env.CHROME_BIN ?? "/opt/google/chrome/chrome",
    args: ["--no-sandbox", "--enable-unsafe-swiftshader", "--use-angle=swiftshader", "--disable-dev-shm-usage"],
  })
  : await firefox.launch({ firefoxUserPrefs: { "webgl.force-enabled": true } });

try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error" && message.text().includes("THREE")) errors.push(message.text());
  });
  page.setDefaultTimeout(Number(process.env.CHECK_TIMEOUT ?? 90000));
  await page.goto(process.env.GAME_URL ?? "http://127.0.0.1:2574");
  await page.getByRole("button", { name: "Solo Dev Test", exact: true }).click();
  await page.getByRole("button", { name: "Start solo setup" }).click();
  await page.locator('[data-site="0"]').click();
  await page.locator('[data-action="claim"]').click();
  await page.getByText("Settler · Kumagaya", { exact: true }).waitFor();
  await page.locator('[data-action="start"]').click();
  const commands = page.locator("#rts-command");
  const place = commands.getByRole("button", { name: "Place starting tent" });
  await place.waitFor();

  const arrival = await projection(page, landscape, origin);
  await page.mouse.click(...arrival(walkingTo), { button: "right" });
  await page.locator(`#rts-command[data-founders-at="${walkingTo}"]`).waitFor();
  await place.click();
  await page.mouse.move(...arrival(tent));
  await page.mouse.click(...arrival(tent));
  await commands.getByText("Starting tent receives all supplies").waitFor();

  const screen = await projection(page, landscape, tent);
  const wood = nodes
    .filter(node => {
      const [x, y] = screen(node.at, markerHeight);
      return node.kind === "wood" && node.remaining > 0 && x > 290 && x < 1000 && y > 135 && y < 540 &&
        route(world, tent, node.access);
    })
    .sort((a, b) => dist(a.access, tent) - dist(b.access, tent))[0];
  assert.ok(wood, "A reachable wood marker is visible near the tent.");
  await page.mouse.click(...screen(tent, .48));
  const headcount = commands.getByRole("spinbutton", { name: "Residents to send" });
  await headcount.fill("2");
  const point = screen(wood.at, markerHeight);
  await page.mouse.move(...point);
  await page.locator("#resource-hover").filter({ hasText: /Wood.*available/ }).waitFor();
  await page.mouse.click(...point, { button: "right" });
  await page.getByText("Gathering order assigned.").waitFor();

  const stock = page.locator("#campaign-stock").locator("span").filter({ hasText: "wood" });
  await stock.locator("b").filter({ hasText: /^[1-9]\d*$/ }).waitFor();
  await page.locator("#realm-view").click();
  await page.getByText(/Woodcutter · 2/).first().waitFor();
  assert.deepEqual(errors, []);
  console.log("1280 × 720: moved founders, placed a tent, assigned two villagers via right-click and received their wood.");
} finally {
  landscape.dispose();
  await browser.close();
}
