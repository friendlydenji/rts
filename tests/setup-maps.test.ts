import assert from "node:assert/strict";
import { test } from "node:test";
import { manySitesFixture } from "../src/mapdefs/many-sites-fixture";
import { recipeFixture } from "../src/mapdefs/recipe-fixture";
import { makeWorld } from "../src/world";
import { landing, type PanelState } from "../web/ui/panels";

function form(template: string, mapSize: number, setup: PanelState["setup"] = "create") {
  return landing({ world: makeWorld(76392, template, mapSize), setup, tab: "People",
    selected: -1, land: -1, unit: "", connected: true });
}

test("only Akitsu appears in the release map list", () => {
  const html = form("akitsu", 1536);
  assert.match(html, /value="akitsu" selected>Akitsu Isles/);
  for (const id of ["River Basin", "Tidal Coast", "Frost Valley", "Trade Wind Isles", "recipe-fixture", "many-sites-fixture"])
    assert.ok(!html.includes(`value="${id}"`), id);
  assert.doesNotMatch(html, /id="mapSize"/);
  assert.match(html, /1536 × 2304 · 8 seats/);
  assert.match(html, /Guns allowed · Cliffs block travel/);
  assert.match(form("akitsu", 1536, "solo"), /1536 × 2304 · 1 seat/);
});

test("fixed-size test recipes retain their engine rules", () => {
  assert.match(form(manySitesFixture.id, 384), /128 × 160 · 6 seats/);
  assert.match(form(recipeFixture.id, 384, "solo"), /64 × 96 · 1 seat/);
});
