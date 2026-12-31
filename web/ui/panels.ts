import {
  goodsOn, jobsOn, MAP_CHOICES, mapDef, mapModes, maxPlayers, seatLimit, workshopProducts,
} from "../../src/mapdefs";
import { MATCH_MINUTES, MAP_SIZES } from "../../src/world";
import type { World } from "../../src/world";
import type { Snapshot } from "../../src/sim";
import { constructionStatus } from "../core/onboarding";
import {
  button,
  clock,
  coords,
  entries,
  h,
  input,
  numberBox,
  row,
  select,
  stat,
} from "./ui";

/** What the side panels need to know about the page. `unit` is chosen by campaign(). */
export type PanelState = {
  world: World;
  setup: "create" | "join" | "solo";
  tab: string;
  selected: number;
  land: number;
  /** A spot picked on open ground, where the map lets a lord place a fortress anywhere. */
  landAt?: number;
  unit: string;
  roomId?: string;
  connected: boolean;
  formation?: string;
};

export function landing(ui: PanelState, canResume = false) {
  const { world, setup } = ui;
  const def = mapDef(world.template);
  const seats = seatLimit({ template: def.id, mapSize: world.width, solo: setup === "solo" });
  return (
    `<h1>Campaign desk</h1><div class="setup-tabs">${(
      ["create", "join", "solo"] as const
    )
      .map(
        (key) =>
          `<button data-setup="${key}" aria-pressed="${key === ui.setup}">${{ create: "Create campaign", join: "Join by code", solo: "Solo Dev Test" }[key]}</button>`,
      )
      .join("")}</div>` +
    input("lord", "Your name", "", "text", 'maxlength="22"') +
    `<input id="roomType" type="hidden" value="${ui.setup === "solo" ? "solo" : "multi"}">` +
    (setup === "join"
      ? input("code", "Room code", "", "text") +
        button("join", "Join room", "primary")
      : select("template", "Map", MAP_CHOICES, def.id) +
        (def.kind === "procedural" ? select(
          "mapSize",
          "Map size",
          MAP_SIZES.map((size) => [
            String(size),
            size + " × " + size + " · up to " + maxPlayers(def.id, size) + " players",
          ]),
          String(world.width),
        ) : "") +
        `<p id="map-card">${world.width} × ${world.height} · ${seats} ${seats === 1 ? "seat" : "seats"}<br>${def.rules.guns ? "Guns allowed" : "Guns disabled"} · ${def.rules.cliffs ? "Cliffs block travel" : "Cliffs passable"}</p>` +
        select("mode", "Victory condition", mapModes(def)) +
        '<details id="campaign-settings"><summary>Campaign settings</summary>' +
        select(
          "minutes",
          "Campaign length",
          MATCH_MINUTES.map((n) => [String(n), n + " min · " + n + " years"]),
          "80",
        ) +
        row(
          numberBox("pop", "Starting settlers", 24),
          import.meta.env?.PROD ? "" : input(
            "seed",
            "Map seed",
            world.seed,
            "number",
            'min="0" max="2147483647"',
          ),
        ) +
        "</details>" +
        button(
          "create",
          ui.setup === "solo" ? "Start solo setup" : "Create room",
          "primary",
        )) +
    (canResume
      ? button("resume", "Resume seat")
      : "")
  );
}
const near = (cells: number) => (cells < 0 ? "none near" : cells + " cells away");
export function lobby(v: Snapshot, ui: PanelState) {
  const { world, land } = ui;
  const ready =
    v.members.length >= (v.opts.solo ? 1 : 2) &&
    v.members.every((m) => m.connected && (world.sites[m.site] || m.at !== undefined));
  const me = v.members.find((p) => p.id === v.you)!,
    site = world.sites[land] ? land : me.site;
  return (
    '<div class="eyebrow">' +
    (v.opts.solo ? "Solo Dev Test" : "Campaign lobby") +
    (v.opts.fieldStart ? "</div><h2>Choose your arrival point</h2>" : "</div><h2>Choose your land</h2>") +
    (mapDef(world.template).rules.freeStart
      ? (v.opts.fieldStart
          ? "<p>Pick a landmark or claim open ground near water and forest. Once your founders arrive, you can move and place their starting tent.</p>"
          : "<p>Click open ground to place your fortress, or pick a landmark. It needs water and forest nearby, open ground around it, and 150 cells between lords.</p>") +
        (ui.landAt !== undefined ? "<p><strong>Spot chosen.</strong> Claim it to see what lies around it.</p>" : "") +
        (me.at !== undefined && me.reach
          ? `<p><strong>${h(me.hold ?? "Your fortress")}</strong>: water ${near(me.reach[0])}, forest ${near(me.reach[1])}, stone ${near(me.reach[2])}.${me.reach[2] < 0 ? " No stone near: walls will need convoys." : ""}</p>`
          : "")
      : "") +
    (v.opts.solo
      ? "<p>Claim a site to start a private sandbox.</p>"
      : '<p>Share this room code with the other lords.</p><div class="code">' +
        h(ui.roomId) +
        "</div>" +
        button("copy", "Copy code")) +
    "<p>" +
    (v.opts.solo ? "Open-ended sandbox" : h(v.opts.mode)) +
    " · " +
    v.opts.population +
    " settlers per realm</p><hr>" +
    world.sites
      .map((k, i) => {
        const owner = v.members.find((p) => p.site === i);
        return `<button class="sitebtn ${site === i ? "selected" : ""}" data-site="${i}" ${owner && owner.id !== v.you ? "disabled" : ""}>${h(k.name)} · ${h(owner?.name ?? (k.river ? "River access" : "Upland"))}</button>`;
      })
      .join("") +
    button("claim", "Claim selected land", "primary") +
    "<h3>Lords in the room</h3>" +
    entries(
      v.members.map(
        (m) =>
          h(m.name) +
          " · " +
          h(world.sites[m.site]?.name ?? m.hold ?? "Choosing land") +
          (m.connected ? "" : " · offline"),
      ),
    ) +
    (v.host === v.you
      ? ready
        ? button("start", "Begin campaign", "primary")
        : '<button disabled class="primary">Begin campaign</button><p>All seats must be connected and claim land before starting.</p>'
      : "<p>Waiting for the host.</p>")
  );
}
export function campaign(v: Snapshot, ui: PanelState) {
  const { world, tab, selected, land, connected } = ui;
  const r = v.realm;
  const me = v.members.find((p) => p.id === v.you)!;
  if (v.ended)
    return (
      '<div class="eyebrow">Campaign ended</div><h2>' +
      h(v.winner === "Draw" ? "A drawn campaign" : v.winner + " prevails") +
      "</h2><p>" +
      h(v.opts.mode) +
      " · " +
      clock(v.time) +
      "</p>" +
      button("exit", "Leave campaign")
    );
  if (me.out || !r)
    return (
      '<div class="eyebrow">Defeated</div><h2>Your realm has fallen</h2><p>You can observe the remaining campaign.</p>' +
      button("exit", "Leave room")
    );
  const tabs = ["People", "Production", "Forces", "Gate", "Reports"];
  const shortage =
    r.strain > 0 ? '<p class="warn">Rations are running short.</p>' : "";
  let body = "";
  if (tab === "People") {
    const jobs = r.workforce.filter((row) => row.adults > 0);
    body =
      "<h3>Work assignments</h3>" +
      row(
        select(
          "from",
          "Reassign from",
          jobs.map(({ job, adults }) => [job, job + " · " + adults]),
        ),
        select("to", "Work as", jobsOn(world), "Forager"),
      ) +
      row(
        input("count", "Adults", 1, "number", 'min="1"'),
        button("assign", "Assign"),
      ) +
      entries(
        jobs.map(({ job: j, adults: n, efficiencySum, proficient }) => {
          const eff = efficiencySum / n;
          return (
            h(j) +
            " · " +
            n +
            " <small> · " +
            Math.round(eff * 100) +
            "% efficiency · " +
            proficient +
            " proficient</small>"
          );
        }),
      ) +
      "<h3>Households</h3><p>" +
      r.births +
      " births · " +
      r.children +
      " children · " +
      r.gifted +
      " gifted residents</p><p>" +
      r.homeAdults +
      " adults inside town · " +
      (r.residentsAway + r.deployedAway) +
      " recorded outside. Households grow over 20 years of residence.</p>" +
      "<p>" +
      r.ageDeaths +
      " deaths from old age</p>" +
      "<details id='cohorts'><summary>Age cohorts</summary>" +
      entries(
        r.cohorts.map(
          (c) =>
            "Age " +
            c.age +
            " · " +
            c.civilians +
            " civilian / " +
            c.personnel +
            " troops" +
            (c.age >= 80 ? " · " + (85 - c.age) + " years left" : ""),
        ),
      ) +
      "</details>" +
      "<details id='register'><summary>Resident register · " +
      (r.page + 1) +
      " / " +
      r.pages +
      "</summary>" +
      (r.page > 0 ? button("prevPage", "Previous") : "") +
      (r.page + 1 < r.pages ? button("nextPage", "Next") : "") +
      entries(
        r.people.map(
          (p) =>
            h(p.id.slice(0, 5)) +
            " · " +
            h(p.trait) +
            " · " +
            h(p.trade) +
            (p.parents.length
              ? " · Parents " + p.parents.map((k) => k.slice(0, 5)).join(" / ")
              : ""),
        ),
      ) +
      "</details>";
  }
  if (tab === "Production") {
    body =
      "<h3>Fields</h3><p>Click open ground near home before sowing.</p>" +
      row(
        select("grain", "Seed", ["seeds", "rye"]),
        numberBox("sowcount", "Quantity", 4),
      ) +
      button("sow", "Sow selected ground") +
      row(
        numberBox("share", "Harvest for food (%)", r.harvest),
        button("harvest", "Set split"),
      ) +
      entries(
        r.crops.map(
          (f) =>
            coords(f.at) +
            " · " +
            h(f.kind) +
            " · " +
            Math.min(100, Math.floor(f.growth * 100)) +
            "% grown",
        ),
      ) +
      "<h3>Construction queue</h3>" +
      (r.works.some((w) => w.kind === "Workshop" && w.progress === 1)
        ? select(
            "product",
            "Workshop production",
            workshopProducts(world),
            r.workshop,
          ) + button("workshop", "Set production")
        : "") +
      entries(
        r.works.map((w) => {
          const status = constructionStatus(w, r);
          return h(w.kind) + " · " + status.percent + "% · " + h(status.text) +
            (status.blocked ? " " + button("workforce", "Assign work") : "") +
            (w.damage && Object.keys(w.damage).length
              ? " · " + Object.keys(w.damage).length + (w.mend ? " cells under repair" : " cells damaged")
              : "") +
            (w.kind === "Field depot"
              ? " · food " +
                Math.floor(w.stock.food) +
                " / water " +
                Math.floor(w.stock.water)
              : "");
        }),
      ) +
      (r.works.some((w) => w.damage && Object.keys(w.damage).length && !w.mend)
        ? button("repair", "Repair walls")
        : "") +
      '<h3>Supplies</h3><div class="stats">' +
      goodsOn(world).map((k) => stat(k, Math.floor(r.stock[k]))).join("") +
      "</div>";
  }
  if (tab === "Forces") {
    const fielded = r.parties.filter((a) => a.insideTown === undefined);
    ui.unit = ui.formation ?? ui.unit;
    if (!fielded.some((a) => a.id === ui.unit)) ui.unit = fielded[0]?.id ?? "";
    const a = fielded.find((a) => a.id === ui.unit);
    const others = fielded
      .filter((v) => v.id !== ui.unit)
      .map((v) => [v.id, v.name] as [string, string]);
    body =
      "<h3>Field formations</h3><p>Select a town and use March to dispatch troops or civilians.</p>";
    if (a)
      body +=
        select(
          "unit",
          "Your formations",
          fielded.map((a) => [a.id, a.name + " · " + a.people]),
          ui.unit,
        ) +
        "<p>" +
        h(a.mission) +
        (a.eta ? " · ETA " + clock(a.eta) + " at current conditions" : "") +
        " · " +
        coords(a.at) +
        " · " +
        Math.floor(a.stock.food) +
        " food · " +
        Math.floor(a.stock.water) +
        " water · " +
        Math.floor(
          Math.min(
            a.stock.food / (0.012 * a.rations),
            a.stock.water / (0.0156 * a.rations),
          ) / 60,
        ) +
        " min rations</p><p>Age-adjusted strength · " +
        Math.round(a.ageStrength) +
        "%</p>" +
        (a.nearDeath
          ? '<p class="warn">' +
            a.nearDeath +
            " members aged 80–84. Replace them within five years.</p>"
          : "") +
        row(
          numberBox("food", "Food", 1),
          numberBox("water", "Water", 1),
          button("load", "Load"),
        ) +
        row(
          select("mission", "Support order", ["Hold", "Return", "Escort"]),
          button("order", "Issue order"),
        ) +
        select("targetunit", "Recipient / escort target", [
          ...others,
          ["depot", "Nearby field depot"],
        ]) +
        '<div class="actions">' +
        button("deliver", "Deliver") +
        (a.kind === "Vessel"
          ? button("land", "Land troops")
          : a.kind === "Army"
            ? button("board", "Board vessel")
            : "") +
        button("merge", "Merge") +
        button("scout", "Scout") +
        button("dive", "Send divers") +
        button("disband", "Stand down") +
        "</div>" +
        (r.command
          ? button("release", "Return to Strategy", "primary")
          : a.battle
            ? button("command", "Take Command", "primary")
            : "");
    if (r.command)
      body +=
        "<p>Right-click terrain to direct your commander and company. Other fronts keep their orders.</p>";
  }
  if (tab === "Gate") {
    body =
      "<h3>At the gate</h3><p>" +
      (!r.works.some((w) => w.kind === "Gate" && w.progress === 1)
        ? "Build a gate to receive travellers."
        : "Welcome, trade, inspect or decline travellers.") +
      "</p>" +
      (r.works.some((w) => w.kind === "Gate" && w.progress === 1)
        ? button("gatePolicy", r.gateOpen ? "Close gate" : "Open gate")
        : "") +
      '<p class="minor">Annual natural settler limit: ' +
      r.policy.annualCap +
      "</p>" +
      (r.guests.length
        ? r.guests
            .map(
              (g) =>
                '<div class="entry">Travelling party · ' +
                h(g.phase) +
                '<div class="actions">' +
                (g.phase === "gate" ? ["Welcome", "Trade", "Decline"] : [])
                  .concat(g.inspected ? [] : ["Inspect"])
                  .map(
                    (k) =>
                      `<button data-guest="${h(g.id)}" data-choice="${k}">${k}</button>`,
                  )
                  .join("") +
                "</div></div>",
            )
            .join("")
        : "<p>No travellers waiting.</p>") +
      "<h3>Dispatch a covert party</h3>" +
      select(
        "enemy",
        "Destination",
        v.members
          .filter((m) => m.id !== v.you && m.gate && !m.out)
          .map((m) => [m.id, m.name]),
      ) +
      row(numberBox("agents", "Idle adults", 2), button("send", "Dispatch")) +
      '<p class="minor">The party leaves your control. A successful mission returns one messenger.</p>';
  }
  if (tab === "Reports")
    body =
      "<h3>Field dispatches</h3>" +
      entries(
        r.reports.map(
          (a) =>
            clock(a.time) +
            " · " +
            h(a.text) +
            (a.at !== undefined ? " · " + coords(a.at) : ""),
        ),
      ) +
      "<h3>Victory</h3><p>" +
      h(v.opts.mode) +
      " · Territory score " +
      r.score +
      " · Capital held " +
      clock(r.held) +
      "</p>" +
      button("surrender", "Surrender realm");
  return (
    '<div class="realm-layout"><aside class="realm-towns"><h2>Settlements</h2>' +
    r.towns
      .map(
        (t) =>
          `<button class="town-ledger" data-manage-town="${t.at}" aria-pressed="${t.at === r.town}"><strong>${h(t.name)}</strong><small>${t.population} residents · ${t.garrison} garrison<br>${Math.floor(t.food)} food · ${Math.floor(t.water)} water</small></button>`,
      )
      .join("") +
    "</aside><article><h2>" +
    h(r.towns.find((t) => t.at === r.town)?.name ?? world.sites[r.site].name) +
    '</h2><div class="stats">' +
    stat("Settlers", r.population) +
    stat("Food", Math.floor(r.stock.food)) +
    stat("Water", Math.floor(r.stock.water)) +
    "</div>" +
    (v.opts.solo
      ? '<div class="actions">' +
        button("year", "Advance 1 year") +
        button("fiveYears", "Advance 5 years") +
        button("exit", "Exit test") +
        "</div>"
      : "") +
    shortage +
    '<div class="tabs">' +
    tabs
      .map(
        (t) =>
          `<button data-tab="${t}" class="${tab === t ? "on" : ""}">${t}</button>`,
      )
      .join("") +
    "</div>" +
    (tab === "Production"
      ? '<div class="actions"><button data-map-jump="build">Build on map</button><button data-map-jump="sow">Sow on map</button></div>'
      : "") +
    (tab === "Forces"
      ? '<div class="actions"><button data-map-jump="formation">Locate formation</button></div>'
      : "") +
    body +
    "</article></div>"
  );
}
