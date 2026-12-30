/** Draw budget on the largest map. Counts do not depend on the GPU, so any machine can gate on them. */
import { chromium, firefox } from "playwright-core";
import assert from "node:assert/strict";

const BUDGET = { calls: 300, triangles: 500_000 };
const url = process.env.GAME_URL ?? "http://127.0.0.1:2574";
const browser = process.env.BROWSER === "chromium" ? await chromium.launch({
  executablePath: process.env.CHROME_BIN ?? "/opt/google/chrome/chrome",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader", "--use-angle=swiftshader", "--disable-dev-shm-usage"],
}) : await firefox.launch({ firefoxUserPrefs: { "webgl.force-enabled": true } });
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  page.setDefaultTimeout(Number(process.env.CHECK_TIMEOUT ?? 90000));
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(`${url}/?stats`);
  await page.getByRole("button", { name: "Solo Dev Test", exact: true }).click();
  await page.locator("#template").selectOption("akitsu");
  await page.getByRole("button", { name: "Start solo setup" }).click();
  await page.locator('[data-site="0"]').click();
  await page.locator('[data-action="claim"]').click();
  await page.locator('[data-action="start"]').click();
  const camp = page.getByRole("button", { name: "Place starting tent" });
  await camp.waitFor();
  const founders = await page.locator("#rts-command").getAttribute("data-founders-at");
  assert.ok(founders);
  await page.evaluate(at => (window as any).marchwater.send({ op: "placeCamp", at }), Number(founders));
  await page.getByText("Starting tent receives all supplies").waitFor();
  await page.locator("#home").click();

  const worst = { calls: 0, triangles: 0 };
  const sample = async (step: string) => {
    await page.waitForTimeout(1000);
    const { calls, triangles } = await page.evaluate(() => (window as any).marchwater.stats());
    console.log(step, { calls, triangles });
    worst.calls = Math.max(worst.calls, calls);
    worst.triangles = Math.max(worst.triangles, triangles);
  };
  await sample("home");
  await page.mouse.move(700, 450);
  for (const [name, delta] of [["out", 400], ["in", -400]] as const)
    for (let i = 1; i <= 12; i++) {
      await page.mouse.wheel(0, delta);
      await sample(`${name} ${i}`);
    }

  assert.deepEqual(errors, []);
  for (const key of ["calls", "triangles"] as const)
    assert.ok(worst[key] <= BUDGET[key], `${key}: ${worst[key]} is over the budget of ${BUDGET[key]}`);
  console.log("Within budget", worst);
} finally {
  await browser.close();
}
