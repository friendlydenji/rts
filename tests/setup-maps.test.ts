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

test("legacy and recipe maps share the map list while legacy maps keep their size choices", () => {
  const html = form("Frost Valley", 576);
  assert.match(html, /value="Frost Valley" selected/);
  assert.match(html, /value="recipe-fixture" >Recipe Test Basin/);
  assert.match(html, /value="many-sites-fixture" >Founding Grounds/);
  assert.match(html, /id="mapSize"/);
  assert.match(html, /value="576" selected/);
  assert.match(html, /576 × 576 · 4 seats/);
  assert.match(html, /Guns allowed · Cliffs block travel/);
});

test("the recipe card shows fixed dimensions, available seats and rules without a size field", () => {
  const html = form(manySitesFixture.id, 384);
  assert.match(html, /value="many-sites-fixture" selected/);
  assert.doesNotMatch(html, /id="mapSize"/);
  assert.match(html, /128 × 160 · 6 seats/);
  assert.match(html, /Guns disabled · Cliffs passable/);
  assert.match(form(recipeFixture.id, 384, "solo"), /64 × 96 · 1 seat/);
});
