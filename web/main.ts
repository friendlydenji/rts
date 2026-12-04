import "./style.css";
import { loadMap } from "./map-loader";
import { Client, type Room } from "colyseus.js";
import { Board } from "./board";
import { MapCommands } from "./commands";
import {
  BUILDINGS,
  COST,
  GOODS,
  JOBS,
  MODES,
  YEAR,
  seasonAt,
  MATCH_MINUTES,
  MAP_SIZES,
  TEMPLATES,
  TROOPS,
  climate,
  xy,
} from "../src/world";
import type { Snapshot, Action } from "../src/sim";
const el = <T extends HTMLElement = HTMLElement>(s: string) =>
  document.querySelector<T>(s)!;
const h = (s: unknown) =>
  String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ]!,
  );
const clock = (s: number) =>
  Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
const val = (id: string) =>
  (document.getElementById(id) as HTMLInputElement | null)?.value ?? "";
const num = (id: string) => Number(val(id));
const button = (id: string, label: string, cls = "") =>
  `<button data-action="${id}" class="${cls}">${h(label)}</button>`;
const input = (
  id: string,
  label: string,
  v: string | number,
  type = "text",
  attrs = "",
) =>
  `<label>${label}<input id="${id}" type="${type}" value="${h(v)}" ${attrs}></label>`;
const select = (
  id: string,
  label: string,
  list: readonly (string | [string, string])[],
  v = "",
) =>
  `<label>${label}<select id="${id}">${list
    .map((e) => {
      const [key, text] = typeof e === "string" ? [e, e] : e;
      return `<option value="${h(key)}" ${key === v ? "selected" : ""}>${h(text)}</option>`;
    })
    .join("")}</select></label>`;
const numberBox = (id: string, label: string, n: number) =>
  input(id, label, n, "number", 'min="0" max="999"');
const row = (...a: string[]) => '<div class="row">' + a.join("") + "</div>";
const stat = (n: string, v: unknown) =>
  '<div class="stat">' + h(n) + "<b>" + h(v) + "</b></div>";
const entries = (a: string[]) =>
  a.map((t) => '<div class="entry">' + t + "</div>").join("");
const client = new Client(location.origin.replace(/^http/, "ws"));
let room: Room | undefined,
  s: Snapshot | undefined,
  tab = "People",
  selected = -1,
  unit = "",
  land = -1;
let revision = 0;
let world: import("../src/world").World, board: Board | undefined;
let msgTimer: number,
  joining = false,
  connected = false;
function toast(t: string) {
  el("#toast").textContent = t;
  clearTimeout(msgTimer);
  msgTimer = window.setTimeout(() => (el("#toast").textContent = ""), 4800);
}
function coords(at: number) {
  const { x, z } = xy(at);
  return (
    String.fromCharCode(65 + Math.floor(x / 10)) +
    String(x % 10) +
    " · " +
    (z + 1)
  );
}
function pick(at: number) {
  selected = at;
  if (s && !s.active) {
    const site = world.sites.findIndex((v) => v.at === at);
    if (site >= 0) land = site;
  }
  render();
}
let commands: MapCommands | undefined;
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !el<HTMLDialogElement>("#manual").open)
    commands?.cancel();
});
el("#overview").onclick = () => board?.overview();
el("#guide").onclick = () => el<HTMLDialogElement>("#manual").showModal();
el("#closeguide").onclick = () => el<HTMLDialogElement>("#manual").close();
el("#home").onclick = () => {
  if (!world) return;
  const at = s?.realm?.town ?? world.capital;
  board?.focus(at);
};
function send(c: Action) {
  if (!connected) {
    toast("The room is disconnected.");
    return;
  }
  room?.send("order", { ...c, town: c.town ?? s?.realm?.town });
}
function attach(r: Room) {
  room = r;
  connected = true;
  sessionStorage.setItem("march-token", r.reconnectionToken);
  let terrain: Promise<Awaited<ReturnType<typeof loadMap>>> | undefined;
  r.onMessage("view", async (v: Snapshot) => {
    const request = ++revision;
    try {
      terrain ??= loadMap(v.opts).then((local) =>
        local.fingerprint === v.mapHash
          ? local
          : loadMap(v.opts, { id: r.roomId, hash: v.mapHash }),
      );
      const map = await terrain;
      if (request !== revision || r !== room) return;
      world = map.world;
      s = v;
      render();
    } catch (error) {
      if (request !== revision || r !== room) return;
      await r.leave();
      room = undefined;
      s = undefined;
      render();
      toast(error instanceof Error ? error.message : "Could not load terrain.");
    }
  });
  r.onMessage("notice", toast);
  r.onMessage("orderResult", (result) => commands?.result(result));
  r.onLeave(() => {
    connected = false;
    toast("Connection closed. Rejoin your room to resume.");
    render();
  });
  r.send("sync");
}
async function connect(op: string) {
  if (joining) return;
  joining = true;
  try {
    if (op === "resume") {
      const token = sessionStorage.getItem("march-token");
      if (!token) throw Error("No saved seat in this tab.");
      attach(await client.reconnect(token));
    } else {
      const name = val("lord").trim() || "Settler";
      attach(
        op === "create"
          ? await client.create("march", {
              name,
              mapSize: num("mapSize"),
              population: num("pop"),
              minutes: num("minutes"),
              solo: val("roomType") === "solo",
              mode: val("mode"),
              template: val("template"),
              seed: num("seed"),
            })
          : await client.joinById(val("code").trim(), { name }),
      );
    }
  } catch (e) {
    toast(e instanceof Error ? e.message : "Unable to join the room.");
  } finally {
    joining = false;
  }
}
function landing() {
  return (
    `<div class="eyebrow">Multiplayer campaign</div><h1>Found a realm.</h1><p>Claim land, sow your first fields and lead a growing realm to war.</p><hr>` +
    input(
      "lord",
      "Your name",
      "",
      "text",
      'placeholder="Lord or lady" maxlength="22"',
    ) +
    select(
      "roomType",
      "Room type",
      [
        ["multi", "Multiplayer"],
        ["solo", "Solo Dev Test"],
      ],
      "multi",
    ) +
    select("mode", "Victory condition", MODES) +
    select("template", "Map", TEMPLATES) +
    select(
      "mapSize",
      "Map size",
      MAP_SIZES.map((size, i) => [
        String(size),
        size + " × " + size + " · up to " + [2, 4, 8][i] + " players",
      ]),
      "128",
    ) +
    select(
      "minutes",
      "Campaign length",
      MATCH_MINUTES.map((n) => [String(n), n + " min · " + n + " years"]),
      "80",
    ) +
    row(
      numberBox("pop", "Starting settlers", 24),
      input(
        "seed",
        "Map seed",
        world.seed,
        "number",
        'min="0" max="2147483647"',
      ),
    ) +
    button("create", "Create room", "primary") +
    "<hr><h3>Join a campaign</h3>" +
    input("code", "Room code", "", "text", 'placeholder="Enter room code"') +
    button("join", "Join room") +
    (sessionStorage.getItem("march-token")
      ? button("resume", "Resume seat")
      : "")
  );
}
function lobby(v: Snapshot) {
  const me = v.members.find((p) => p.id === v.you)!,
    site = land >= 0 ? land : me.site;
  return (
    '<div class="eyebrow">' +
    (v.opts.solo ? "Solo Dev Test" : "Campaign lobby") +
    "</div><h2>Choose your land</h2>" +
    (v.opts.solo
      ? "<p>Claim a site to start a private sandbox.</p>"
      : '<p>Share this room code with the other lords.</p><div class="code">' +
        h(room?.roomId) +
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
        return `<button class="sitebtn ${site === i ? "selected" : ""}" data-site="${i}">${h(k.name)} · ${h(owner?.name ?? (k.river ? "River access" : "Upland"))}</button>`;
      })
      .join("") +
    button("claim", "Claim selected land", "primary") +
    "<h3>Lords in the room</h3>" +
    entries(
      v.members.map(
        (m) =>
          h(m.name) +
          " · " +
          (m.site < 0 ? "Choosing land" : world.sites[m.site].name) +
          (m.connected ? "" : " · offline"),
      ),
    ) +
    (v.host === v.you
      ? button("start", "Begin campaign", "primary")
      : "<p>Waiting for the host.</p>")
  );
}
function campaign(v: Snapshot) {
  const r = v.realm!;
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
  if (me.out)
    return (
      '<div class="eyebrow">Defeated</div><h2>Your realm has fallen</h2><p>You can observe the remaining campaign.</p>' +
      button("exit", "Leave room")
    );
  const tabs = ["People", "Land", "Forces", "Gate", "Reports"];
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
        select("to", "Work as", JOBS, "Forager"),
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
  if (tab === "Land") {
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
            ["guns", "carts"],
            r.workshop,
          ) + button("workshop", "Set production")
        : "") +
      entries(
        r.works.map(
          (w) =>
            h(w.kind) +
            " · " +
            Math.floor(w.progress * 100) +
            "%" +
            (w.kind === "Field depot"
              ? " · food " +
                Math.floor(w.stock.food) +
                " / water " +
                Math.floor(w.stock.water)
              : ""),
        ),
      ) +
      '<h3>Supplies</h3><div class="stats">' +
      GOODS.map((k) => stat(k, Math.floor(r.stock[k]))).join("") +
      "</div>";
  }
  if (tab === "Forces") {
    const fielded = r.parties.filter((a) => a.insideTown === undefined);
    if (!fielded.some((a) => a.id === unit)) unit = fielded[0]?.id ?? "";
    const a = fielded.find((a) => a.id === unit);
    const others = fielded
      .filter((v) => v.id !== unit)
      .map((v) => [v.id, v.name] as [string, string]);
    body =
      "<h3>Field formations</h3><p>Select a town and use March to dispatch troops or civilians.</p>";
    if (a)
      body +=
        select(
          "unit",
          "Your formations",
          fielded.map((a) => [a.id, a.name + " · " + a.people]),
          unit,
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
    '<div class="eyebrow">Your settlement</div><h2>' +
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
    body
  );
}
let signature = "";
let lastPanel = "";
function render() {
  const panel = el("#panel"),
    phase = !s ? "landing" : !s.active ? "lobby" : s.ended ? "end" : "play";
  const sig = phase + tab + unit + String(connected) + "/" + s?.realm?.town;
  const preserve = sig === signature;
  const existing = preserve
    ? Array.from(
        panel.querySelectorAll<HTMLInputElement | HTMLSelectElement>(
          "input,select",
        ),
      ).map((e) => [e.id, e.value])
    : [];
  const openDetails = preserve
    ? [...panel.querySelectorAll<HTMLDetailsElement>("details[open]")].map(
        (e) => e.id,
      )
    : [];
  const focused = preserve ? (document.activeElement as HTMLElement)?.id : "";
  signature = sig;
  const editing =
    preserve &&
    panel.contains(document.activeElement) &&
    document.activeElement?.matches("input,select");
  if (!editing) {
    const markup =
      !connected && s
        ? "<h2>Connection lost</h2><p>Your existing orders continue.</p>" +
          button("resume", "Reconnect", "primary")
        : s
          ? s.active
            ? campaign(s)
            : lobby(s)
          : landing();
    if (markup !== lastPanel || !preserve) {
      panel.innerHTML = markup;
      lastPanel = markup;
    }
  }
  for (const [id, value] of existing) {
    const e = document.getElementById(id) as
      | HTMLInputElement
      | HTMLSelectElement
      | null;
    if (
      e &&
      (!(e instanceof HTMLSelectElement) ||
        [...e.options].some((o) => o.value === value))
    )
      e.value = value;
  }
  if (!s) {
    for (const id of ["mode", "minutes"]) {
      const field = el<HTMLSelectElement>("#" + id);
      field.disabled = val("roomType") === "solo";
      field.parentElement!.hidden = field.disabled;
    }
  }
  for (const id of openDetails) {
    const details = el<HTMLDetailsElement>("#" + id);
    if (details) details.open = true;
  }
  if (focused) document.getElementById(focused)?.focus({ preventScroll: true });
  el("#status").textContent = s?.active
    ? seasonAt(world, s.time).name +
      " · Year " +
      (1 + Math.floor(s.time / YEAR)) +
      " · " +
      clock(s.time)
    : s
      ? "Room " + room?.roomId
      : "Campaign setup";
  const tile = selected >= 0 ? world.tiles[selected] : null;
  el("#atlas").innerHTML =
    '<div class="eyebrow">' +
    (s?.realm
      ? h(s.realm.weather) + " · Next season " + h(s.realm.forecast)
      : world.climateType + " climate") +
    "</div><h2>" +
    h(world.template) +
    " · " +
    world.size +
    " × " +
    world.size +
    "</h2>" +
    (tile
      ? "<p>" +
        coords(selected) +
        " · " +
        h(tile.ground) +
        " · " +
        h(climate(world, selected, s?.time ?? 0)) +
        "</p>"
      : "");
  if (s?.realm && selected >= 0) {
    const contacts = s.realm.contacts.filter((c) => c.at === selected);
    for (const c of contacts) {
      const detail = document.createElement("p");
      detail.textContent =
        (c.live ? "Formation sighted" : "Last sighting " + clock(c.time)) +
        " · " +
        (c.types.join(", ") || "Branches unknown");
      el("#atlas").append(detail);
    }
  }
  board?.update(world, s, selected);
  commands?.update(s, world);
}
el("#panel").addEventListener("change", (e) => {
  const t = e.target as HTMLInputElement;
  if (t.id === "unit") {
    unit = t.value;
    signature = "";
    render();
  }
  if (!s && t.id === "roomType") render();
  if (!room && ["seed", "template", "mapSize"].includes(t.id)) {
    const request = ++revision;
    void loadMap({
      seed: num("seed"),
      template: val("template"),
      mapSize: num("mapSize"),
    })
      .then((map) => {
        if (request !== revision || room) return;
        world = map.world;
        render();
      })
      .catch(() => {
        if (request === revision) toast("Could not load this map.");
      });
  }
});
el("#panel").addEventListener("click", async (e) => {
  const b = (e.target as HTMLElement).closest<HTMLButtonElement>("button");
  if (!b) return;
  if (b.dataset.tab) {
    tab = b.dataset.tab;
    render();
    return;
  }
  if (b.dataset.site) {
    land = Number(b.dataset.site);
    selected = world.sites[land].at;
    render();
    return;
  }
  if (b.dataset.guest) {
    send({ op: "guest", id: b.dataset.guest, choice: b.dataset.choice });
    return;
  }
  const op = b.dataset.action!;
  if ((op === "nextPage" || op === "prevPage") && s?.realm) {
    room?.send("register", s.realm.page + (op === "nextPage" ? 1 : -1));
    return;
  }
  if (["join", "create", "resume"].includes(op)) {
    await connect(op);
    return;
  }
  if (op === "copy") {
    try {
      await navigator.clipboard.writeText(room!.roomId);
      toast("Room code copied.");
    } catch {
      toast("Room code: " + room?.roomId);
    }
    return;
  }
  if (op === "exit") {
    await room?.leave();
    sessionStorage.removeItem("march-token");
    location.reload();
    return;
  }
  if (
    op === "surrender" &&
    !confirm("Surrender your realm and leave the contest?")
  )
    return;
  const actions: Record<string, Action> = {
    year: { op: "advance", years: 1 },
    fiveYears: { op: "advance", years: 5 },
    gatePolicy: { op, open: !s?.realm?.gateOpen },
    workshop: { op, product: val("product") },
    claim: { op, site: land },
    start: { op },
    assign: { op, from: val("from"), to: val("to"), n: num("count") },
    build: { op, kind: val("building"), at: selected },
    sow: { op, kind: val("grain"), at: selected, n: num("sowcount") },
    harvest: { op, percent: num("share") },
    form: { op, kind: val("kind"), job: val("branch"), n: num("size") },
    order: {
      op,
      id: unit,
      mission: val("mission"),
      target: val("targetunit"),
      at: selected,
    },
    load: { op, id: unit, food: num("food"), water: num("water") },
    land: { op, id: unit, n: num("size"), at: selected },
    board: { op, id: unit, target: val("targetunit") },
    split: { op, id: unit, n: num("size") },
    merge: { op, id: unit, target: val("targetunit") },
    deliver: { op, id: unit, target: val("targetunit") },
    surrender: { op },
    send: { op, target: val("enemy"), n: num("agents") },
    release: { op: "command", id: "" },
  };
  send(actions[op] ?? { op, id: unit });
});
async function startClient() {
  const map = await loadMap({
    seed: 76392,
    template: TEMPLATES[0],
    mapSize: MAP_SIZES[0],
  });
  world = map.world;
  try {
    board = new Board(el("#map"));
    board.update(world);
  } catch {
    toast("3D rendering is unavailable. Enable WebGL in your browser.");
  }
  commands = board
    ? new MapCommands(
        el("#rts-command"),
        board,
        send,
        (at) => room?.send("town", at),
        toast,
        h,
      )
    : undefined;
  if (board) {
    board.onLeft = (at, id, shift) => {
      if (!commands?.left(at, id, shift)) pick(at);
    };
    board.onRight = (at, enemy) => {
      const commander = s?.realm?.command;
      if (commander && at !== undefined)
        send({ op: "order", id: commander, mission: "Engage", at });
      else commands?.right(at, enemy);
    };
    board.onBox = (ids, towns, shift) => commands?.box(ids, towns, shift);
    board.onHover = (at) => commands?.hover(at);
  }
  render();
}
void startClient().catch(() => {
  el("#status").textContent =
    "Could not load the starting map. Reload to try again.";
});
