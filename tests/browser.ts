import { chromium, firefox, webkit } from "playwright-core";
import { PerspectiveCamera, Vector3 } from "three";
import { makeWorld, xy } from "../src/world";
import { Landscape } from "../web/render/three/landscape";
import assert from "node:assert/strict";
const url = process.env.GAME_URL ?? "http://127.0.0.1:2574";
const engine = process.env.BROWSER ?? "chromium";
if (engine !== "chromium" && engine !== "firefox" && engine !== "webkit")
  throw new Error("BROWSER must be chromium, firefox or webkit.");
const browser = await { chromium, firefox, webkit }[engine].launch(
  engine === "chromium"
    ? {
        executablePath: process.env.CHROME_BIN ?? "/opt/google/chrome/chrome",
        args: [
          "--no-sandbox",
          "--enable-unsafe-swiftshader",
          "--use-angle=swiftshader",
          "--disable-dev-shm-usage",
        ],
      }
    : {},
);
try {
  const a = await browser.newPage({ viewport: { width: Number(process.env.VIEW_WIDTH ?? 1320), height: Number(process.env.VIEW_HEIGHT ?? 850) } }),
    b = await browser.newPage({ viewport: { width: 1100, height: 760 } });
  const errors: string[] = [];
  for (const page of [a, b]) {
    page.on("pageerror", (e) => errors.push(e.message));
    page.setDefaultTimeout(Number(process.env.CHECK_TIMEOUT ?? 22000));
  }
  await a.goto(url);
  await a.locator("#map canvas").waitFor();
  await a.locator("#map canvas").click();
  await a.locator("#atlas p").first().waitFor();
  if (process.env.MAP_PREVIEW)
    await a.screenshot({ path: process.env.MAP_PREVIEW });
  await a.locator("#lord").fill("Alder");
  await a.locator("#campaign-settings summary").click();
  await a.locator("#minutes").selectOption("180");
  await a.locator("#pop").fill("60");
  await a.getByRole("button", { name: "Create room" }).click();
  const code = await a.locator(".code").innerText();
  if (process.env.LOBBY_PREVIEW)
    await a.screenshot({ path: process.env.LOBBY_PREVIEW });
  await b.goto(url);
  await b.locator("#lord").fill("Birch");
  await b.getByRole("button", { name: "Join by code" }).click();
  await b.locator("#code").fill(code);
  await b.getByRole("button", { name: "Join room" }).click();
  await a.locator('[data-site="0"]').click();
  await a.locator('[data-action="claim"]').click();
  await b.locator('[data-site="1"]').click();
  await b.locator('[data-action="claim"]').click();
  await a.getByText("Birch · Northmere", { exact: true }).waitFor();
  await a.locator('[data-action="start"]').click();
  await a.locator("#realm-view").click();
  await b.locator("#realm-view").click();
  await a.getByText("Work assignments").waitFor();
  await b.getByText("Work assignments").waitFor();
  await a.locator("#register summary").click();
  await a.locator('[data-action="nextPage"]').click();
  await a.getByText("Resident register · 2 / 2").waitFor();
  await a.locator('[data-action="prevPage"]').click();
  await a.getByText("Resident register · 1 / 2").waitFor();
  await a.locator("#to").selectOption("Forager");
  await a.locator("#count").fill("4");
  await a.locator('[data-action="assign"]').click();
  await a
    .locator(".entry")
    .filter({ hasText: "Forager · 4" })
    .first()
    .waitFor();
  await a.locator('[data-tab="Production"]').click();
  await a.locator("#battlefield").click();
  await a.locator("#home").click();
  await a.locator('[data-map-action="build"]').click();
  await a
    .locator('[data-map-action="buildkind"][data-value="Granary"]')
    .click();
  const terrain = makeWorld(76392, "River Basin"),
    landscape = new Landscape(terrain);
  const { x, z } = xy(terrain.sites[0].at),
    target = landscape.point(x, z);
  const box = (await a.locator("#map canvas").boundingBox())!;
  const camera = new PerspectiveCamera(36, box.width / box.height, 0.1, 3500);
  camera.position.copy(target).add(new Vector3(15, 21, 22));
  camera.lookAt(target);
  camera.updateMatrixWorld();
  const screen = (dx: number, dz: number) => {
    const p = landscape.point(x + dx, z + dz).project(camera);
    return [
      box.x + ((p.x + 1) * box.width) / 2,
      box.y + ((1 - p.y) * box.height) / 2,
    ] as const;
  };
  await a.mouse.move(...screen(6, -2));
  await a.locator("#map-placement").filter({ hasText: "6 wood" }).waitFor();
  if (process.env.BUILD_PREVIEW)
    await a.screenshot({ path: process.env.BUILD_PREVIEW });
  await a.mouse.click(...screen(6, -2));
  await a.getByText("Construction queued.").waitFor();
  await a.locator("#realm-view").click();
  await a.getByText("Granary · 0%", { exact: true }).waitFor();
  await a.locator("#battlefield").click();
  await a.locator('[data-map-action="cancel"]').click();
  await a.locator('[data-map-action="march"]').click();
  await a.locator("#march-kind").selectOption("Civilians");
  await a.locator("#march-number").fill("4");
  await a.mouse.click(...screen(9, 0));
  await a.locator("#march-number").waitFor();
  await a.mouse.click(...screen(9, 0), { button: "right" });
  await a.locator("#rts-command").getByText("1 formation selected").waitFor();
  await a.locator('[data-map-action="found"]').waitFor();
  const townPoint = screen(0, 0), formationPoint = screen(9, 0);
  await a.mouse.move(
    Math.min(townPoint[0], formationPoint[0]) - 26,
    Math.min(townPoint[1], formationPoint[1]) - 19,
  );
  await a.mouse.down();
  await a.mouse.move(
    Math.max(townPoint[0], formationPoint[0]) + 27,
    Math.max(townPoint[1], formationPoint[1]) + 26,
    { steps: 6 },
  );
  await a.locator(".selection-box").waitFor({ state: "visible" });
  await a.mouse.up();
  await a.locator(".selection-box").waitFor({ state: "hidden" });
  await a.locator("#rts-command").getByText(/\d+ formations? selected/).waitFor();
  await a.locator("#realm-view").click();
  await a.locator("#battlefield").click();
  await a.locator("#rts-command").getByText(/\d+ formations? selected/).waitFor();
  if (process.env.MARCH_PREVIEW)
    await a.screenshot({ path: process.env.MARCH_PREVIEW });
  await a.mouse.click(...screen(10, 2), { button: "right" });

  const center = screen(0, 0);
  await a.mouse.click(...center);
  await a.locator('[data-map-action="march"]').waitFor();
  const beforePan = await a.locator("#atlas p").first().innerText();
  await a.mouse.click(...center);
  await a.mouse.move(...center);
  await a.mouse.down();
  await a.mouse.move(center[0] + 150, center[1] + 65, { steps: 6 });
  await a.mouse.up();
  await a.mouse.click(...center);
  await a.waitForFunction(
    (text) => document.querySelector("#atlas p")?.textContent !== text,
    beforePan,
  );
  await a.locator("#realm-view").click();
  await a.locator('[data-tab="Gate"]').click();
  await a.getByText("No travellers waiting.").waitFor();
  if (process.env.SCREENSHOT)
    await a.screenshot({ path: process.env.SCREENSHOT });
  await b.locator("#battlefield").click();
  await b.locator("#home").click();
  const birch = xy(terrain.sites[1].at);
  const bCanvas = (await b.locator("#map canvas").boundingBox())!;
  const bCamera = new PerspectiveCamera(36, bCanvas.width / bCanvas.height, 0.1, 3500);
  const home = landscape.point(birch.x, birch.z);
  bCamera.position.copy(home).add(new Vector3(15, 21, 22));
  bCamera.lookAt(home);
  bCamera.updateMatrixWorld();
  const birchScreen = (dx: number) => {
    const p = landscape.point(birch.x + dx, birch.z).project(bCamera);
    return [bCanvas.x + (p.x + 1) * bCanvas.width / 2, bCanvas.y + (1 - p.y) * bCanvas.height / 2] as const;
  };
  const [bx, by] = birchScreen(0);
  await b.mouse.move(bx - 14, by - 14);
  await b.mouse.down();
  await b.mouse.move(bx + 14, by + 14, {steps: 4});
  await b.mouse.up();
  await b.locator("#rts-command").getByText("1 formation selected").waitFor();
  await b.mouse.click(...birchScreen(8), {button: "right"});
  await b.getByText("Movement order accepted.").waitFor();
  await b.locator("#realm-view").click();
  landscape.dispose();
  await b.locator('[data-tab="Reports"]').click();
  b.on("dialog", (d) => d.accept());
  await b.locator('[data-action="surrender"]').click();
  for (const page of [a, b])
    await page.getByRole("heading", { name: "Alder prevails" }).waitFor();
  const solo = await browser.newPage({
    viewport: { width: 1100, height: 760 },
  });
  solo.on("pageerror", (e) => errors.push(e.message));
  await solo.goto(url);
  await solo
    .getByRole("button", { name: "Solo Dev Test", exact: true })
    .click();
  await solo.locator("#template").selectOption("Trade Wind Isles");
  await solo.locator("#atlas").getByText("Tropical climate").waitFor();
  await solo.getByRole("button", { name: "Start solo setup" }).click();
  await solo.locator('[data-site="0"]').click();
  await solo.locator('[data-action="claim"]').click();
  await solo.getByText("Settler · Alder Reach", { exact: true }).waitFor();
  await solo.locator('[data-action="start"]').click();
  await solo.locator("#realm-view").click();
  for (const job of ["Forager", "Water carrier"]) {
    await solo.locator("#to").selectOption(job);
    await solo.locator("#count").fill("4");
    await solo.locator('[data-action="assign"]').click();
    await solo
      .locator(".entry")
      .filter({ hasText: job + " · 4" })
      .first()
      .waitFor();
  }
  await solo.getByRole("button", { name: "Advance 5 years" }).click();
  await solo
    .locator("#status")
    .filter({ hasText: "Dry season" })
    .filter({ hasText: "Year 6" })
    .waitFor();
  await solo.getByText("Age cohorts", { exact: true }).click();
  await solo
    .getByText("Age 25 · 24 civilian / 0 troops", { exact: true })
    .waitFor();
  assert.deepEqual(errors, []);
  console.log(
    "Solo Dev Test started with one player, advanced five years, and showed the updated cohort.",
  );
  console.log(
    `Two isolated ${engine} ${browser.version()} sessions rendered the map, founded settlements, assigned workers, previewed and placed a district, dispatched a civilian group and agreed on the winner.`,
  );
} finally {
  await browser.close();
}
