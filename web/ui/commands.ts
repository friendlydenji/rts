import { goodsOn, jobsOn, mapDef } from "../../src/mapdefs";
import { selectUnits } from "../core/pick";
import { layoutCard } from "./card";
import { constructionStatus } from "../core/onboarding";
import { canSelectParty } from "../core/selection";
import type { Action, Snapshot } from "../../src/sim";
import { RESOURCE_LABEL } from "../../src/world/resources";
import {
  buildingCost,
  checkPlacement,
  enclosure,
  footprint,
  land,
  wallLine,
  FOUNDING_COST,
  FOUNDING_PEOPLE,
  TOWN_SPACING,
  cliff,
} from "../../src/settlement";
import {
  BUILDINGS,
  COST,
  dist,
  route,
  type Building,
  type World,
  TROOPS,
} from "../../src/world";
import type { Session } from "../core/session";

type Result = {
  select?: string;
  selectMany?: string[];
  town?: number;
  placed?: boolean;
  rejected?: boolean;
  notice?: string;
  replacements?: Record<string, string>;
};
type Mode =
  | "camp"
  | "march"
  | "destination"
  | "catalog"
  | "building"
  | "found"
  | "sow"
  | "land"
  | "split"
  | "cargo"
  | "formation";
const icons: Record<Building, [string, number]> = {
  Housing: ["#a96f51", 0],
  Walls: ["#a99f91", 1],
  Granary: ["#9a6c45", 2],
  Barracks: ["#5e7770", 2],
  Smithy: ["#8c614b", 3],
  Workshop: ["#986344", 3],
  Boatyard: ["#4d7775", 4],
  Stable: ["#7f6b52", 2],
  Gate: ["#786353", 5],
  Watchtower: ["#756a57", 6],
  "Field depot": ["#986f48", 0],
};
function buildingImage(kind: Building) {
  const [roof, shape] = icons[kind];
  const canvas = document.createElement("canvas");
  canvas.width = 104;
  canvas.height = 70;
  const ctx = canvas.getContext("2d")!;
  const polygon = (color: string, coords: number[]) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(coords[0], coords[1]);
    for (let i = 2; i < coords.length; i += 2)
      ctx.lineTo(coords[i], coords[i + 1]);
    ctx.closePath();
    ctx.fill();
  };
  polygon("#364737", [52, 31, 87, 47, 48, 66, 15, 50]);
  if (shape === 4) polygon("#426767", [47, 46, 78, 40, 99, 54, 68, 65]);
  const x = shape === 1 || shape === 5 ? 21 : 29,
    w = shape === 1 || shape === 5 ? 49 : 38,
    height = shape === 6 ? 31 : shape === 1 ? 13 : 18,
    y = 49;
  polygon("#8f7759", [x, y - height, x + w, y - height, x + w, y, x, y]);
  polygon("#655242", [
    x + w,
    y - height,
    x + w + 13,
    y - height - 9,
    x + w + 13,
    y - 9,
    x + w,
    y,
  ]);
  polygon(roof, [
    x - 3,
    y - height + 1,
    x + w + 2,
    y - height + 1,
    x + w + 15,
    y - height - 10,
    x + 12,
    y - height - 10,
    x + 12,
    y - height - 19,
    x + w + 4,
    y - height - 19,
  ]);
  if (shape === 0) polygon("#b07c58", [25, 34, 42, 22, 60, 37, 47, 36]);
  if (shape === 3) polygon("#776858", [65, 30, 65, 12, 71, 12, 71, 28]);
  if (shape !== 1)
    polygon("#39342b", [
      x + w * 0.42,
      y,
      x + w * 0.42,
      y - 10,
      x + w * 0.63,
      y - 10,
      x + w * 0.63,
      y,
    ]);
  if (shape === 5) polygon("#302d27", [40, 50, 40, 33, 57, 33, 57, 50]);
  return canvas.toDataURL();
}

export class MapCommands {
  get ids() { return this.session.selectedUnits; }
  private set ids(ids: string[]) { this.session.selectedUnits = ids; }
  town?: number;
  private formation: "line" | "arc" | "column" = "line";
  private mode?: Mode;
  private building?: Building;
  private wallStart?: number;
  private hoverAt?: number;
  private point?: number;
  private pending = false;
  private march?: Action;
  private cargoId?: string;
  private snapshot?: Snapshot;
  private map!: World;
  private lastMarkup = "";
  private count?: number;
  private inspectedResource?: string;
  private inspectedGranary?: number;
  private images = new Map(
    BUILDINGS.map((kind) => [kind, buildingImage(kind)]),
  );
  constructor(
    private panel: HTMLElement,
    private session: Session,
    private send: (action: Action) => void,
    private selectTown: (at: number) => void,
    private report: (message: string) => void,
    private escape: (value: unknown) => string,
    private manage: (at: number) => void,
    private assignWork: () => void,
  ) {
    window.addEventListener("pointerup", (e) => (this.pointer = { x: e.clientX, y: e.clientY }), true);
    for (const type of ["keydown", "keyup"] as const)
      window.addEventListener(type, (e) => (this.shiftHeld = e.shiftKey));
    panel.addEventListener("click", (e) => {
      const b = (e.target as HTMLElement).closest<HTMLButtonElement>(
        "[data-map-action]",
      );
      if (b) this.handle(b.dataset.mapAction!, b.dataset.value);
    });
    panel.addEventListener("change", (e) => {
      if ((e.target as HTMLElement).id === "march-kind") {
        const kind = this.value("march-kind");
        const select = panel.querySelector<HTMLSelectElement>("#march-job")!;
        select.innerHTML = this.jobs(kind);
      }
      if ((e.target as HTMLElement).id === "march-all") {
        panel.querySelector<HTMLInputElement>("#march-number")!.disabled =
          this.checked("march-all");
      }
      this.updateMarchSummary();
    });
    panel.addEventListener("input", (event) => {
      const field = event.target as HTMLInputElement;
      if (field.id === "work-count" && field.validity.valid) this.count = field.valueAsNumber;
      this.updateMarchSummary();
    });
  }
  update(snapshot: Snapshot | undefined, map: World) {
    this.snapshot = snapshot;
    this.map = map;
    const r = snapshot?.realm;
    if (
      !r ||
      snapshot?.ended ||
      snapshot?.members.find((m) => m.id === snapshot.you)?.out
    ) {
      this.panel.hidden = true;
      return;
    }
    this.panel.hidden = false;
    if (!r.towns.some((t) => t.at === this.town)) this.town = r.town;
    this.render();
  }
  private button(name: string, text: string, value?: string) {
    return `<button data-map-action="${name}" ${value === undefined ? "" : `data-value="${this.escape(value)}"`}>${this.escape(text)}</button>`;
  }
  private jobs(kind: string) {
    return (
      `<option value="all">All professions</option>` +
      jobsOn(this.map, kind === "Army" || kind === "Vessel")
        .map((j) => `<option>${this.escape(j)}</option>`)
        .join("")
    );
  }
  private sowOrder?: Action;
  openSow(kind: string, n: number) {
    this.sowOrder = { op: "sow", kind, n, town: this.town };
    this.mode = "sow";
    this.render();
  }
  openBuild(kind?: Building) {
    if (this.activeTown?.campPlaced === false) return;
    if (kind) this.handle("buildkind", kind);
    else this.handle("build");
  }

  private get activeTown() {
    return this.snapshot?.realm?.towns.find((town) => town.at === this.town);
  }

  private get selectedAdults() {
    const realm = this.snapshot?.realm;
    return this.ids.reduce((count, id) => {
      if (id.startsWith("civil:")) return count + 1;
      return count + (realm?.residentGroups.find(group => group.id === id)?.count ?? 0);
    }, 0);
  }

  private workCount() {
    const adults = this.selectedAdults;
    return adults > 1 ? Math.min(adults, this.count ?? 4) : undefined;
  }

  private resource(id?: string, at?: number) {
    const nodes = this.snapshot?.realm?.resourceNodes;
    return id ? nodes?.find(node => node.id === id) : nodes?.find(node => node.at === at);
  }

  private render() {
    const r = this.snapshot?.realm;
    if (!r) return;
    this.session.setForming(this.mode === "formation");
    this.session.setPlacing([
      "camp",
      "destination",
      "building",
      "found",
      "sow",
      "land",
    ].includes(this.mode ?? ""));
    const town = r.towns.find((t) => t.at === this.town);
    let controls = "";
    const parties = r.parties.filter((p) => this.ids.includes(p.id));
    const active =
      parties.length === 1 && this.ids.length === 1 ? parties[0] : undefined;
    const cargo = r.parties.find((p) => p.id === this.cargoId) ?? active;
    const arriving = r.parties.filter(
      (p) =>
        p.insideTown === town?.at &&
        p.insideTown !== undefined &&
        !p.leavesTown &&
        p.kind !== "Army",
    );
    const field = (id: string, title: string, n: number, max = 999) =>
      `<label>${title}<input id="${id}" type="number" min="0" max="${max}" value="${n}"></label>`;
    if (this.mode === "camp") {
      controls = '<strong>Starting tent</strong><span id="map-placement" role="status">Click open ground within three tiles of your founders.</span>';
    } else if (town?.campPlaced === false) {
      controls = '<strong>Founders</strong><span>Right-click open ground to move your founders. Scout for water, food, wood and scarce stone.</span>' +
        this.button("camp", "Place starting tent");
    } else if (this.mode === "formation") {
      controls = '<strong>Formation</strong><span>Hold the left mouse button and drag to set the front and facing.</span>' +
        (["line", "arc", "column"] as const).map(shape =>
          `<button data-map-action="shape" data-value="${shape}" aria-pressed="${shape === this.formation}">${shape[0].toUpperCase() + shape.slice(1)}</button>`).join("");
    } else if (this.mode === "catalog") {
      controls = `<h3>Construction</h3><div class="build-cards">${BUILDINGS.map(
        (kind) => {
          const label = kind === "Walls" ? "Wall" : kind;
          const cost =
            kind === "Walls"
              ? "2 wood · 3 stone / section"
              : `${COST[kind][0]} wood · ${COST[kind][1]} stone`;
          const planned = !["Walls", "Watchtower", "Field depot", "Gate"].includes(kind) &&
            Boolean(this.activeTown?.works.some((work) => work.kind === kind));
          return `<button class="build-card ${kind === this.building ? "on" : ""}" ${planned ? "disabled" : ""} data-map-action="buildkind" data-value="${kind}" aria-label="${label}"><img src="${this.images.get(kind)}" alt=""><b>${label}</b><small>${planned ? "Already planned" : cost}</small></button>`;
        },
      ).join(
        "",
      )}</div><div id="map-placement" aria-live="polite">Choose a building.</div>`;
    } else if (this.mode === "building") {
      controls = `<strong>${this.escape(this.building)}</strong><span id="map-placement" role="status">Choose a position on the map.</span>`;
    } else if (this.mode === "march" && !this.customMarch) {
      controls = `<strong>March</strong><span>Left-click the destination. Sends up to 4 adults with 10 food and 14 water.</span>${this.button("customize", "Customize")}`;
    } else if (this.mode === "march") {
      controls = `<h3>March from ${this.escape(town?.name)}</h3><div class="rts-fields">
        <label>Expedition<select id="march-kind"><option>Army</option><option>Civilians</option><option>Convoy</option><option>Vessel</option><option value="Mobilize">All adults</option></select></label>
        <label>Profession<select id="march-job">${this.jobs("Army")}</select></label>
        ${field("march-number", "Adults", 1, 9999)}${field("march-food", "Food", 0)}${field("march-water", "Water", 0)}
        ${field("march-wood", "Wood", 0)}${field("march-stone", "Stone", 0)}${field("march-seeds", "Seed", 0)}
        <label class="rts-check"><input id="march-all" type="checkbox"> All eligible adults</label></div><p id="march-summary"></p><p>Left-click the map to send this expedition.</p>${this.button("destination", "Choose destination")}`;
    } else if (this.mode === "destination")
      controls = "<p>Left-click the destination on the map. Right-click cancels.</p>";
    else if (this.mode === "sow")
      controls = "<p>Click open farmland near your town to sow.</p>";
    else if (this.mode === "land" && active)
      controls = `<strong>Land troops</strong>${field("landing-count", "Adults", 1, active.people - 1)}<span>Click an adjacent shore.</span>`;
    else if (this.mode === "found")
      controls = `<h3>Found village</h3><label>Village name<input id="village-name" placeholder="Village name" maxlength="30"></label><p>At least ${FOUNDING_PEOPLE} adults, ${FOUNDING_COST.wood} wood and ${FOUNDING_COST.stone} stone. Keep ${TOWN_SPACING} spaces from other towns.</p><p>Click the land under your expedition.</p>`;
    else if (this.mode === "split" && active)
      controls = `<h3>Split company</h3>${field("split-count", "Adults to detach", Math.floor(active.people / 2), active.people - 1)}${this.button("split-confirm", "Detach wing")}`;
    else if (this.mode === "cargo" && cargo)
      controls = `<h3>Transfer cargo</h3><label>Town<select id="cargo-town">${r.towns.map((t) => `<option value="${t.at}" ${t.at === this.town ? "selected" : ""}>${this.escape(t.name)}</option>`).join("")}</select></label><label>Stock<select id="cargo-good">${goodsOn(this.map).map((g) => `<option>${g}</option>`).join("")}</select></label>${field("cargo-count", "Amount", 1)}${this.button("load", "Load")}${this.button("unload", "Unload")}${this.button("settle", "Settle here")}`;
    else if (this.ids.length) {
      const chosen = parties;
      const guerrilla = chosen.length > 0 && chosen.every((p) => p.guerrilla);
      const adults = this.selectedAdults;
      const groups = chosen.length;
      const selected = [adults ? `${adults} residents` : "", groups ? `${groups} ${groups === 1 ? "formation" : "formations"}` : ""].filter(Boolean).join(" + ");
      controls =
        `<b>${selected} selected</b>` +
        (this.snapshot?.opts.fieldStart
          ? '<span>Right-click a resource, field or construction site to work.</span>' +
            (adults > 1 ? `<label class="work-count">Residents to send <input id="work-count" type="number" min="1" max="${adults}" value="${this.workCount()}" required></label>` : "")
          : "") +
        (active
          ? `<span>${this.escape(active.name)} · ${active.people} adults · ${this.escape(active.fieldWorking ? "Working" : active.mission)} · ${active.hidden ? "hidden" : active.guerrilla ? "guerrilla" : "normal march"} · ${Math.floor(active.stock.food)} food · ${Math.floor(active.stock.water)} water</span>`
          : "") +
        (chosen.length > 0 && mapDef(this.map.template).rules.guerrilla
          ? this.button("stance", guerrilla ? "Normal march" : "Guerrilla march", guerrilla ? "normal" : "guerrilla")
          : "") +
        this.button("build", "Build") +
        (this.ids.some(id => !r.parties.some(p => p.id === id && p.kind === "Vessel")) ? this.button("formation", "Formation") : "") +
        (active?.kind === "Army" && active.people > 1
          ? this.button("split", "Split")
          : "") +
        (active?.kind === "Civilians" && active.insideTown === undefined
          ? this.button("found", "Found village")
          : "") +
        (active ? this.button("cargo", "Cargo") : "") +
        (active?.types.includes("Scout") ? this.button("scout", "Scout") : "") +
        (active?.kind === "Vessel" && active.people > 1
          ? this.button("land", "Land troops")
          : "") +
        (active?.battle ? this.button("command", "Take command") : "") +
        (!active
          ? Object.entries(
              r.parties
                .filter((p) => this.ids.includes(p.id))
                .reduce<Record<string, number>>((counts, p) => {
                  counts[p.kind] = (counts[p.kind] ?? 0) + 1;
                  return counts;
                }, {}),
            )
              .map(([kind, n]) => `<span>${n} ${this.escape(kind)}</span>`)
              .join("")
          : "");
    } else if (town) {
      controls =
        `<strong>${this.escape(town.name)}</strong>` +
        (town.garrison ? `<span>${town.garrison} garrison</span>` : "") +
        this.button("march", "March") +
        this.button("build", "Build") +
        this.button("manage", "Manage town") +
        arriving
          .map((p) => this.button("arrival", p.name + " cargo", p.id))
          .join("");
    }
    const resource = this.resource(this.inspectedResource);
    if (!this.mode && resource) {
      const amount = resource.remaining <= 0 ? (resource.kind === "water" ? "Dry" : "Depleted")
        : `${Math.ceil(resource.remaining * resource.capacity)} / ${resource.capacity} available`;
      controls += `<p class="resource-inspection"><strong>${RESOURCE_LABEL[resource.kind]}</strong> · ${amount}</p>`;
    }
    if (!this.mode && this.inspectedGranary !== undefined && town?.works.some(work =>
      work.at === this.inspectedGranary && work.kind === "Granary" && work.progress === 1,
    )) {
      controls += `<p class="resource-inspection"><strong>Granary</strong> · Food drop-off · ${Math.floor(town.food)} food in town stock</p>`;
    }
    const work = town?.works.find(work => work.progress < 1);
    if (work) {
      const status = constructionStatus(work, town?.at === r.town ? r : undefined);
      controls += `<div class="construction-progress"><label>${this.escape(work.kind)} · ${status.percent}% <progress value="${status.percent}" max="100"></progress></label><span>${this.escape(status.text)}</span>` +
        (status.blocked ? this.button("workforce", "Assign work") : "") + "</div>";
    }
    if (r.command) controls += this.button("release", "Return to strategy");
    if (this.mode) controls += this.button("cancel", "Cancel");
    this.panel.dataset.mode = this.mode ?? "";
    this.panel.dataset.foundersAt = town?.foundersAt === undefined ? "" : String(town.foundersAt);
    this.panel.setAttribute("aria-busy", String(this.pending));
    if (
      controls !== this.lastMarkup &&
      !this.panel.querySelector("input:focus, select:focus")
    ) {
      this.panel.innerHTML = controls;
      this.lastMarkup = controls;
      layoutCard(this.panel);
      this.updateMarchSummary();
    }
  }
  private updateMarchSummary() {
    const summary = this.panel.querySelector("#march-summary");
    if (!summary) return;
    const kind = this.value("march-kind");
    const cargo = ["food","water","wood","stone","seeds"].reduce((total,key)=>total+this.number("march-"+key),0);
    const all = kind === "Mobilize" || this.checked("march-all");
    const adults = this.number("march-number");
    const capacity = adults * (kind === "Army" ? 6 : 24);
    summary.textContent = all ? `${cargo} supplies · Capacity depends on eligible adults.` :
      `${adults} adults · ${cargo} supplies / ${capacity} base capacity${kind === "Convoy" ? " · Cart adds 48 when available" : ""}`;
  }
  private value(id: string) {
    return this.panel.querySelector<HTMLInputElement>("#" + id)?.value ?? "";
  }
  private checked(id: string) {
    return Boolean(
      this.panel.querySelector<HTMLInputElement>("#" + id)?.checked,
    );
  }
  private number(id: string) {
    return Number(this.value(id));
  }
  private customMarch = false;
  /** A small supplied column, so the common march needs no form. */
  private quickOrder(): Action {
    const { stock, workforce, population } = this.snapshot!.realm!;
    const troops = workforce.filter(row => TROOPS.includes(row.job))
      .reduce((sum, row) => sum + row.adults, 0);
    // With nobody trained yet, the column is civilians.
    return { op: "dispatch", kind: troops ? "Army" : "Civilians", town: this.town, job: "all",
      n: Math.max(1, Math.min(4, troops || population)),
      food: Math.min(10, Math.floor(stock.food)), water: Math.min(14, Math.floor(stock.water)),
      wood: 0, stone: 0, seeds: 0 };
  }
  private sendMarch(at: number) {
    const order = this.mode === "destination" ? this.march
      : this.customMarch ? this.marchOrder() : this.quickOrder();
    if (!order) return;
    this.point = at;
    this.session.select([], this.town, at);
    this.pending = true;
    this.panel.setAttribute("aria-busy", "true");
    this.ping();
    this.send({ ...order, at });
  }
  private pointer = { x: 0, y: 0 };
  /** A bright ring where the order was given. */
  private ping() {
    const ring = document.createElement("div");
    ring.className = "order-ping";
    ring.style.left = this.pointer.x + "px";
    ring.style.top = this.pointer.y + "px";
    ring.addEventListener("animationend", () => ring.remove());
    document.body.append(ring);
  }
  private marchOrder(): Action {
      const kind = this.value("march-kind");
      return {
        op: "dispatch",
        kind,
        town: this.town,
        job: kind === "Mobilize" ? "all" : this.value("march-job"),
        n:
          kind === "Mobilize" || this.checked("march-all")
            ? "all"
            : this.number("march-number"),
        food: this.number("march-food"),
        water: this.number("march-water"),
        wood: this.number("march-wood"),
        stone: this.number("march-stone"),
        seeds: this.number("march-seeds"),
      };
  }
  private handle(op: string, value?: string) {
    if (op === "march") this.customMarch = false;
    if (op === "customize") {
      this.customMarch = true;
      this.render();
      return;
    }
    if (op === "workforce") {
      this.assignWork();
      return;
    }
    const id = ["load", "unload", "settle"].includes(op)
      ? (this.cargoId ?? this.ids[0])
      : this.ids[0];
    if (op === "arrival") {
      this.cargoId = value;
      this.mode = "cargo";
      this.render();
      return;
    }
    if (op === "manage" && this.town !== undefined) {
      this.manage(this.town);
      return;
    }
    if (op === "scout" || op === "command" || op === "release") {
      this.send({
        op: op === "release" ? "command" : op,
        id: op === "release" ? "" : id,
      });
      return;
    }
    if (op === "cancel") {
      this.cancel();
      return;
    }
    if (op === "stance") {
      const selected = this.snapshot?.realm?.parties.filter(p => this.ids.includes(p.id)).map(p => p.id) ?? [];
      for (let i = 0; i < selected.length; i += 150)
        this.send({ op: "stance", ids: selected.slice(i, i + 150), guerrilla: value === "guerrilla" });
      return;
    }
    if (op === "shape" && (value === "line" || value === "arc" || value === "column")) {
      this.formation = value;
      this.render();
      return;
    }
    if (op === "buildkind") {
      this.building = value as Building;
      this.wallStart = undefined;
      this.mode = "building";
      this.render();
      this.hover(this.hoverAt, true);
      return;
    }
    if (op === "destination") {
      this.march = this.marchOrder();
      this.mode = "destination";
      this.render();
      return;
    }
    if (op === "split-confirm") {
      this.send({ op: "split", id, n: this.number("split-count") });
      return;
    }
    if (op === "load" || op === "unload") {
      this.send({
        op: "cargo",
        id,
        town: this.number("cargo-town"),
        good: this.value("cargo-good"),
        amount: (op === "load" ? 1 : -1) * this.number("cargo-count"),
      });
      return;
    }
    if (op === "settle") {
      this.send({ op: "settle", id, town: this.number("cargo-town") });
      return;
    }
    this.mode = op === "build" ? "catalog" : (op as Mode);
    this.render();
  }
  chooseTown(at: number, granary?: number) {
    this.ids = [];
    this.count = undefined;
    this.inspectedResource = undefined;
    this.inspectedGranary = granary;
    this.town = at;
    this.point = undefined;
    this.session.select([], at);
    this.selectTown(at);
    this.render();
  }
  left(at: number, id: string | undefined, shift: boolean, town?: number, resource?: string) {
    if (
      !this.snapshot?.realm ||
      this.snapshot.ended ||
      this.snapshot.realm.command
    )
      return false;
    if (this.pending) return true;
    if (this.mode === "camp") {
      if (!this.campAllowed(at)) {
        this.report("Choose open ground within three tiles of your founders.");
        return true;
      }
      this.pending = true;
      this.render();
      this.send({ op: "placeCamp", at, town: this.town });
      return true;
    }
    if (this.mode === "sow" && this.sowOrder) {
      this.send({ ...this.sowOrder, at });
      this.cancel();
      return true;
    }
    if (this.mode === "land") {
      this.send({
        op: "land",
        at,
        id: this.ids[0],
        n: this.number("landing-count"),
      });
      this.cancel();
      return true;
    }
    if (this.mode === "destination" || this.mode === "march") {
      this.sendMarch(at);
      return true;
    }
    if (this.mode === "formation") return true;
    if (this.mode === "found") {
      this.pending = true;
      this.panel.setAttribute("aria-busy", "true");
      this.send({
        op: "found",
        id: this.ids[0],
        at,
        name: this.value("village-name"),
      });
      return true;
    }
    if (this.mode === "building" && this.building) {
      const kind = this.building;
      if (kind === "Walls" && this.wallStart === undefined) {
        if (this.town !== undefined && dist(this.town, at) <= 96) {
          this.wallStart = at;
          this.hover(at, true);
        } else this.report("Outside wall area.");
        return true;
      }
      const result = this.placement(at);
      if (!result || result.reason) {
        this.report(result?.reason ?? "Choose a building site.");
        return true;
      }
      this.pending = true;
      this.panel.setAttribute("aria-busy", "true");
      this.send({
        op: "place",
        kind,
        town: this.town,
        at: this.wallStart ?? at,
        end: kind === "Walls" ? at : undefined,
      });
      return true;
    }
    if (id) {
      this.setUnits([id], shift);
      return true;
    }
    const node = this.resource(resource);
    if (node && this.activeTown?.campPlaced !== false) {
      this.inspectedGranary = undefined;
      this.inspectedResource = node.id;
      this.render();
      return true;
    }
    if (this.snapshot.opts.fieldStart) {
      for (const owner of this.snapshot.realm.towns) {
        const granary = owner.works.find(work => work.kind === "Granary" && work.progress === 1 &&
          (work.at === at || (work.cells ?? footprint(work.kind, work.at)).includes(at)));
        if (!granary) continue;
        this.chooseTown(owner.at, granary.at);
        return true;
      }
    }
    if (town !== undefined && this.snapshot.opts.fieldStart) {
      this.chooseTown(town);
      return false;
    }

    this.setUnits([], false);
    return false;
  }
  right(at: number | undefined, enemy?: string, resource?: string) {
    if (this.pending) return;
    if (this.mode) {
      this.cancel();
      return;
    }
    if (this.activeTown?.campPlaced === false) {
      if (at !== undefined) {
        this.session.select(this.ids, undefined, at);
        this.send({ op: "campMove", at, town: this.town });
      }
      return;
    }
    if (!this.ids.length) return;
    if (at !== undefined) this.ping();
    const direct = this.snapshot?.opts.fieldStart && at !== undefined && !enemy;
    const towns = this.snapshot?.realm?.towns ?? [];
    const work = direct && towns.flatMap(town => town.works).find(work =>
      work.progress < 1 && (work.at === at || (work.cells ?? footprint(work.kind, work.at)).includes(at)),
    );
    const crop = direct && towns.some(town => town.crops.some(field => field.at === at));
    const node = this.resource(resource, direct && !work && !crop ? at : undefined);
    if (node) {
      this.inspectedGranary = undefined;
      this.inspectedResource = node.id;
      this.point = node.at;
      this.session.select(this.ids, undefined, node.at);
      this.send({ op: "gather", ids: this.ids, node: node.id, n: this.workCount() });
      this.render();
      return;
    }
    if (at === undefined) return;
    if (work) {
      this.point = work.at;
      this.session.select(this.ids, undefined, work.at);
      this.send({ op: "workSite", ids: this.ids, at: work.at, n: this.workCount() });
      return;
    }
    if (crop) {
      this.point = at;
      this.session.select(this.ids, undefined, at);
      this.send({ op: "workField", ids: this.ids, at, n: this.workCount() });
      return;
    }
    this.point = at;
    this.session.select(this.ids, undefined, at);
    const available = this.ids.filter(
      (id) => {
        const party = this.snapshot?.realm?.parties.find((p) => p.id === id);
        return !party || canSelectParty(party, true);
      },
    );
    if (available.length)
      this.send({ op: "moveGroup", ids: available, at, enemy });
  }
  box(ids: string[], shift: boolean) {
    this.setUnits(ids, shift);
  }
  dragFormation(from: number, to: number) {
    if ((this.mode && this.mode !== "formation") || this.pending) return;
    const ids = this.ids.filter(id => !this.snapshot?.realm?.parties.some(p => p.id === id && p.kind === "Vessel"));
    if (!ids.length) return;
    this.pending = true;
    this.render();
    this.send({ op: "formation", from, at: to, ids, shape: this.formation });
  }
  get selectedFormation() { return this.ids.length === 1 ? this.ids[0] : undefined; }
  setUnits(ids: string[], shift: boolean) {
    this.cancel();
    this.count = undefined;
    this.inspectedResource = undefined;
    this.inspectedGranary = undefined;
    this.ids = selectUnits(this.ids, ids, shift);
    const realm = this.snapshot?.realm;
    const source = this.ids[0];
    if (source && realm) {
      const home = source.startsWith("residents:") ? Number(source.split(":")[1])
        : realm.civilians.find(person => "civil:" + person.id === source)?.town
          ?? realm.parties.find(party => party.id === source)?.insideTown;
      if (home !== undefined) this.town = home;
    }
    this.point = undefined;
    this.session.select(this.ids, this.ids.length ? undefined : this.town);
    this.render();
  }
  private occupied() {
    const r = this.snapshot!.realm!;
    const sites = new Map<number, Building | "reserved">();
    for (const at of [
      ...this.map.objectives,
      ...this.map.sites.map((t) => t.at),
      ...r.foreignTowns.map((t) => t.at),
    ])
      sites.set(at, "reserved");
    for (const town of r.towns) {
      sites.set(town.at, "reserved");
      for (const f of town.crops) sites.set(f.at, "reserved");
    }
    for (const work of [...r.towns.flatMap((t) => t.works), ...r.foreignWorks])
      for (const at of work.cells ?? [work.at]) sites.set(at, work.kind);
    return sites;
  }
  private placement(at: number) {
    if (!this.building || this.town === undefined) return;
    const kind = this.building,
      center = this.wallStart ?? at;
    const realm = this.snapshot!.realm!;
    const town = realm.towns.find((t) => t.at === this.town);
    if (
      town?.works.some((w) => w.kind === kind) &&
      !["Walls", "Watchtower", "Field depot", "Gate"].includes(kind)
    )
      return {
        cells: footprint(kind, at),
        reason: "This district is already planned.",
      };
    const result = checkPlacement(
      this.map,
      this.town,
      kind,
      center,
      this.wallStart === undefined ? undefined : at,
      this.occupied(),
    );
    if (result.reason) return result;
    const walls = new Set(
      [...realm.towns.flatMap((t) => t.works), ...realm.foreignWorks]
        .filter((w) => w.kind === "Walls" && w.progress === 1)
        .flatMap((w) => w.cells ?? []),
    );
    const gates = new Set(
      realm.foreignWorks
        .filter((w) => w.kind === "Gate" && w.progress === 1)
        .flatMap((w) => w.cells ?? []),
    );
    const possible =
      kind === "Walls" || kind === "Boatyard" ? result.cells : [at];
    const reach = possible.some((v) =>
      route(
        this.map,
        this.town!,
        v,
        { blocked: (p) => walls.has(p) || gates.has(p) || cliff(this.map, p) },
      ),
    );
    return reach
      ? result
      : { ...result, reason: "Builders cannot reach this site." };
  }
  private campAllowed(at: number) {
    const town = this.activeTown;
    const founder = town?.foundersAt;
    const ground = this.map.tiles.ground(at);
    return town && founder !== undefined && dist(founder, at) <= 3 && this.map.tiles.depth[at] === 0 && land(this.map, at) &&
      (ground === "meadow" || ground === "field") && (town.at === at || !this.occupied().has(at));
  }

  hover(at: number | undefined, force = false) {
    if (!force && this.hoverAt === at) return;
    this.hoverAt = at;
    if (this.mode === "camp") {
      this.session.showPreview(at === undefined ? undefined : {
        building: "Starting tent", at, cells: [at], allowed: Boolean(this.campAllowed(at)),
      });
      return;
    }
    if (this.mode !== "building" || !this.building) {
      return;
    }
    const text = this.panel.querySelector<HTMLElement>("#map-placement");
    if (at === undefined) {
      this.session.showPreview();
      return;
    }
    if (this.building === "Walls" && this.wallStart === undefined) {
      this.session.showPreview({ building: "Walls", at, cells: [at], allowed: land(this.map, at) });
      if (text) text.textContent = "Choose the start of the wall.";
      return;
    }
    const result = this.placement(at);
    if (!result) return;
    let opening: number | undefined;
    const kind = this.building,
      end = kind === "Walls" ? at : undefined;
    if (kind === "Walls" && !result.reason && this.town !== undefined) {
      const closed = new Set(
        this.snapshot!.realm!.towns.flatMap((t) =>
          t.works
            .filter(
              (w) => w.progress === 1 && ["Walls", "Gate"].includes(w.kind),
            )
            .flatMap((w) => w.cells ?? []),
        ),
      );
      for (const v of result.cells) closed.add(v);
      opening = enclosure(this.map, this.town, closed).opening;
    }
    const cells = result.cells.length
      ? result.cells
      : kind === "Walls"
        ? wallLine(this.wallStart ?? at, at).slice(0, 96)
        : footprint(kind, at).filter((v) => v >= 0);
    this.session.showPreview({ building: kind, at, cells, allowed: !result.reason, opening });
    const [wood, stone] = buildingCost({ kind, end, cells });
    if (text)
      text.textContent =
        result.reason ||
        (kind === "Walls"
          ? `${cells.length} sections · ${wood} wood · ${stone} stone · ${opening !== undefined ? "Enclosure open" : "Enclosure closed"}`
          : `${wood} wood · ${stone} stone`);
  }
  cancel() {
    this.session.cancelGesture();
    this.mode = undefined;
    this.cargoId = undefined;
    this.building = undefined;
    this.wallStart = undefined;
    this.pending = false;
    this.session.setPlacing(false);
    this.session.showPreview();
    this.render();
  }
  private shiftHeld = false;
  result(result: Result) {
    this.pending = false;
    if (result.rejected) {
      this.panel.setAttribute("aria-busy", "false");
      return;
    }
    if (result.notice) this.report(result.notice);
    else if (result.replacements) this.report("Movement order accepted.");
    else if (result.placed) this.report("Construction queued.");
    if (result.selectMany || result.select) {
      this.setUnits(result.selectMany ?? [result.select!], false);
    }
    if (result.replacements) {
      this.ids = [
        ...new Set(this.ids.map((id) => result.replacements![id] ?? id)),
      ];
      this.session.select(this.ids, undefined, this.point);
    }
    if (result.town !== undefined) {
      const placedCamp = this.mode === "camp";
      this.cancel();
      this.chooseTown(result.town);
      if (placedCamp) this.session.focus(result.town);
    }
    if (this.mode === "formation") this.mode = undefined;
    if (result.placed) {
      this.wallStart = undefined;
      // Shift keeps the same building armed; otherwise placement closes.
      if (this.shiftHeld) this.session.showPreview();
      else this.cancel();
    }
    this.render();
  }
}
