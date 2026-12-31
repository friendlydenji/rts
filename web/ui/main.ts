import "../style.css";
import { Minimap } from "./minimap";
import { builtSeed, startupMap } from "../../src/world/startup-map";
import { loadMap } from "./map-loader";
import { Client, type Room } from "colyseus.js";
import type { RenderPort } from "../render/port";
import { qualityFromParam } from "../core/quality";
import { adultsIn, firstSteps, starterOrders } from "../core/onboarding";
import { Session } from "../core/session";
import { MapCommands } from "./commands";
import { pressCardKey } from "./card";
import { cell, YEAR, seasonAt, MAP_SIZES, climate } from "../../src/world";
import { RESOURCE_LABEL } from "../../src/world/resources";
import { mapDef, mapTitle } from "../../src/mapdefs";
import { mapDimensions } from "../../src/world/transfer";
import type { Snapshot, Action } from "../../src/sim";
import { button, clock, coords, el, h, input, num, select, val } from "./ui";
import { campaign, landing, lobby, type PanelState } from "./panels";
const client = new Client(location.origin.replace(/^http/, "ws"));
let room: Room | undefined,
  s: Snapshot | undefined,
  tab = "People",
  selected = -1,
  unit = "",
  land = -1,
  landAt: number | undefined;
let revision = 0;
let legacySize: number = MAP_SIZES[0];
let world: import("../../src/world").World, session: Session | undefined;
let msgTimer: number,
  joining = false,
  connected = false;
function toast(t: string) {
  el("#toast").textContent = t;
  clearTimeout(msgTimer);
  msgTimer = window.setTimeout(() => (el("#toast").textContent = ""), 4800);
}
function pick(at: number) {
  selected = at;
  if (s && !s.active) {
    const site = world.sites.findIndex((v) => v.at === at);
    if (site >= 0) {
      land = site;
      landAt = undefined;
    } else if (mapDef(world.template).rules.freeStart) {
      // On this map a lord may place a fortress on any ground.
      land = -1;
      landAt = at;
    }
  }
  render();
}
let commands: MapCommands | undefined;
let hoveredResource: string | undefined;
let screen: "battlefield" | "realm" = "battlefield";
let setup: "create" | "join" | "solo" = "create";
const mapChart = new Minimap(el<HTMLCanvasElement>("#minimap"), (at) =>
  session?.panTo(at),
  el("#minimap-expand"),
);
function drawChart() {
  if (s?.realm && screen === "battlefield" && session)
    mapChart.draw(world, s, session.chartCorners(), session.chartExplored(), session.chartCoverage());
}
function showScreen(next: typeof screen) {
  screen = next;
  render();
}
function showAssignments() {
  tab = "People";
  showScreen("realm");
}
el("#campaign-stock").addEventListener("click", (event) => {
  if ((event.target as HTMLElement).closest("[data-action='workforce']")) showAssignments();
});
el("#first-steps").addEventListener("click", (event) => {
  const action = (event.target as HTMLElement).closest<HTMLButtonElement>("button");
  const realm = s?.realm;
  if (!action || !realm) return;
  if (action.dataset.action === "starter-jobs") {
    action.disabled = true;
    for (const order of starterOrders(realm)) send(order);
  } else if (action.dataset.action === "first-granary") {
    commands?.chooseTown(realm.town);
    commands?.openBuild("Granary");
    session?.focus(realm.town);
  }
});
el("#battlefield").onclick = () => showScreen("battlefield");
el("#realm-view").onclick = () => showScreen("realm");
window.addEventListener("keydown", (e) => {
  if (e.key !== "Escape" || el<HTMLDialogElement>("#manual").open) return;
  if (screen === "realm") showScreen("battlefield");
  else commands?.cancel();
});
window.addEventListener("keydown", (e) => {
  if (screen !== "battlefield" || el<HTMLDialogElement>("#manual").open) return;
  const move = ({ ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] } as Record<string, number[]>)[e.key];
  if (!move) return pressCardKey(e);
  if (!session || !s?.realm || (e.target as HTMLElement).closest?.("input, select, textarea")) return;
  const corners = session.chartCorners();
  if (!corners.length) return;
  e.preventDefault();
  const xs = corners.map(c => c.x), zs = corners.map(c => c.z);
  const step = (Math.max(...xs) - Math.min(...xs)) * 0.12;
  const next = (values: number[], delta: number, size: number) =>
    Math.max(0, Math.min(size - 1, Math.round(values.reduce((a, b) => a + b, 0) / values.length + delta * step)));
  session.panTo(cell(next(xs, move[0], world.width), next(zs, move[1], world.height)));
});
el("#overview").onclick = () => session?.overview();
el("#guide").onclick = () => el<HTMLDialogElement>("#manual").showModal();
el("#closeguide").onclick = () => el<HTMLDialogElement>("#manual").close();
el("#home").onclick = () => {
  if (!world) return;
  const realm = s?.realm;
  const founders = realm?.towns.find(town => town.at === realm.town)?.foundersAt;
  const at = founders ?? realm?.town ?? (world.capital >= 0 ? world.capital : world.sites[0]?.at);
  if (at !== undefined) session?.focus(at);
  else session?.overview();
};
function send(c: Action) {
  if (!connected) {
    toast("The room is disconnected.");
    return;
  }
  room?.send("order", { ...c, town: c.town ?? s?.realm?.town });
}
let renderer: RenderPort | undefined;
async function loadScene(...args: Parameters<typeof loadMap>) {
  const map = await loadMap(...args);
  await renderer?.prepareMap(map.world, map.fingerprint);
  return map;
}

function attach(r: Room) {
  room = r;
  connected = true;
  sessionStorage.setItem("march-token", r.reconnectionToken);
  let terrain: Promise<Awaited<ReturnType<typeof loadMap>>> | undefined;
  r.onMessage("view", async (v: Snapshot) => {
    const request = ++revision;
    try {
      terrain ??= loadScene(v.opts).then((local) =>
        local.fingerprint === v.mapHash
          ? local
          : loadScene(v.opts, { id: r.roomId, hash: v.mapHash }),
      );
      const map = await terrain;
      if (request !== revision || r !== room) return;
      if (world !== map.world) {
        land = -1;
        selected = -1;
      }
      world = map.world;
      const beganFieldStart = v.opts.fieldStart && v.active && !s?.active;
      s = v;
      render();
      if (beganFieldStart && v.realm) session?.focus(v.realm.town);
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
    commands?.cancel();
    toast("Connection closed. Rejoin your room to resume.");
    render();
  });
  r.send("sync");
}
function setupMapSpec() {
  const spec = { seed: import.meta.env.PROD ? builtSeed : num("seed"), template: val("template"), mapSize: legacySize };
  return { ...spec, mapSize: mapDimensions(spec).width };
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
              ...setupMapSpec(),
              population: num("pop"),
              minutes: num("minutes"),
              solo: val("roomType") === "solo",
              mode: val("mode"),
              fieldStart: !new URLSearchParams(location.search).has("legacyStart"),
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
const panelState = (): PanelState => ({
  world,
  setup,
  tab,
  selected,
  land,
  landAt,
  unit,
  roomId: room?.roomId,
  connected,
  formation: commands?.selectedFormation,
});
/** campaign() picks the formation to show, which render() keeps for its signature. */
function campaignPanel(v: Snapshot) {
  const state = panelState(),
    html = campaign(v, state);
  unit = state.unit;
  return html;
}

function showResourceHover() {
  const output = el("#resource-hover");
  const node = s?.realm?.resourceNodes?.find(resource => resource.id === hoveredResource);
  output.hidden = !node || screen !== "battlefield" || Boolean(s?.ended);
  if (!node || output.hidden) return;
  const remaining = node.remaining <= 0 ? (node.kind === "water" ? "Dry" : "Depleted")
    : `${Math.ceil(node.remaining * node.capacity)} / ${node.capacity} available`;
  const label = `${RESOURCE_LABEL[node.kind]} · ${remaining}`;
  if (output.textContent !== label) output.textContent = label;
}
let signature = "";
let lastPanel = "";
function render(refreshSetup = false) {
  const panel = el("#panel"),
    phase = !s ? "landing" : !s.active ? "lobby" : s.ended ? "end" : "play";
  const sig = phase + tab + unit + String(connected) + "/" + s?.realm?.town;
  const live = Boolean(s?.active && s.realm && !s.ended && connected);
  document.body.dataset.screen = live ? screen : "desk";
  el("#view-switch").hidden = !live;
  el("#battlefield").setAttribute(
    "aria-pressed",
    String(screen === "battlefield"),
  );
  el("#realm-view").setAttribute("aria-pressed", String(screen === "realm"));
  el("#minimap").hidden = !live || screen !== "battlefield";
  const stock = el("#campaign-stock");
  stock.hidden = !live;
  const realm = s?.realm;
  if (live && realm) {
    const resources = (["food", "water", "wood", "stone"] as const)
      .map(good => `<span><b>${Math.floor(realm.stock[good])}</b> ${good}</span>`).join("");
    const markup = resources + `<span><b>${realm.population}</b> residents</span>` +
      button("workforce", `${adultsIn(realm.workforce, "Idle")} idle · Assign work`);
    if (stock.innerHTML !== markup) stock.innerHTML = markup;
  }
  const steps = live && realm ? firstSteps(realm) : [];
  const granary = realm?.works.find(work => work.kind === "Granary");
  const checklist = el("#first-steps");
  const needsTent = realm?.towns.find(town => town.at === realm.town)?.campPlaced === false;
  checklist.hidden = !live || screen !== "battlefield" || needsTent || granary?.progress === 1;
  if (!checklist.hidden && realm) {
    const done = steps.filter(step => step.done).length;
    el("#first-steps summary").textContent = `First steps · ${done} / ${steps.length}`;
    const markup = '<ul>' + steps.map(step => `<li><span aria-label="${step.done ? "Done" : "To do"}">${step.done ? "✓" : "○"}</span> ${step.label}</li>`).join("") +
      '</ul><div class="starter-actions">' +
      (starterOrders(realm).length ? button("starter-jobs", "Assign suggested jobs") : "") +
      (!granary && commands ? button("first-granary", "Place granary") : "") + "</div>";
    const content = el("#first-steps-content");
    if (content.innerHTML !== markup) content.innerHTML = markup;
  }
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
  if (!editing || refreshSetup) {
    const markup =
      !connected && s
        ? "<h2>Connection lost</h2><p>Your existing orders continue.</p>" +
          button("resume", "Reconnect", "primary")
        : s
          ? s.active
            ? campaignPanel(s)
            : lobby(s, panelState())
          : landing(panelState(), Boolean(sessionStorage.getItem("march-token")));
    if (markup !== lastPanel || !preserve) {
      panel.innerHTML = markup;
      lastPanel = markup;
    }
  }
  for (const [id, value] of existing) {
    if (refreshSetup && (id === "template" || id === "mapSize")) continue;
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
  if (!s && setup !== "join") {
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
  const ground = selected >= 0 ? world.tiles.ground(selected) : null;
  el("#atlas").innerHTML =
    '<div class="eyebrow">' +
    (s?.realm
      ? h(s.realm.weather) + " · Next season " + h(s.realm.forecast)
      : world.climateType + " climate") +
    "</div><h2>" +
    h(mapTitle(mapDef(world.template))) +
    " · " +
    world.width +
    " × " +
    world.height +
    "</h2>" +
    (ground
      ? "<p>" +
        coords(selected) +
        " · " +
        h(ground) +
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
  session?.update(world, s, selected);
  commands?.update(s, world);
  showResourceHover();
  drawChart();
}
el("#panel").addEventListener("change", (e) => {
  const t = e.target as HTMLInputElement;
  if (t.id === "unit") {
    unit = t.value;
    commands?.setUnits([unit], false);
    signature = "";
    render();
  }
  if (!s && t.id === "roomType") render();
  if (!room && ["seed", "template", "mapSize"].includes(t.id)) {
    if (t.id === "mapSize") legacySize = num("mapSize");
    const request = ++revision;
    const spec = setupMapSpec();
    el("#status").textContent = "Preparing " + mapTitle(mapDef(spec.template)) + "…";
    void loadScene(spec)
      .then((map) => {
        if (request !== revision || room) return;
        if (world !== map.world) {
          land = -1;
          selected = -1;
        }
        world = map.world;
        render(true);
      })
      .catch(() => {
        if (request === revision) toast("Could not load this map.");
      });
  }
});
el("#panel").addEventListener("click", async (e) => {
  const b = (e.target as HTMLElement).closest<HTMLButtonElement>("button");
  if (!b) return;
  const nextSetup = b.dataset.setup;
  if (nextSetup === "create" || nextSetup === "join" || nextSetup === "solo") {
    const name = val("lord");
    setup = nextSetup;
    signature = "";
    render();
    el<HTMLInputElement>("#lord").value = name;
    return;
  }
  if (b.dataset.manageTown) {
    room?.send("town", Number(b.dataset.manageTown));
    return;
  }
  if (b.dataset.mapJump && s?.realm) {
    const { town, parties } = s.realm;
    showScreen("battlefield");
    if (b.dataset.mapJump === "formation") {
      const party =
        parties.find((p) => p.id === val("unit")) ??
        parties.find((p) => p.id === unit) ??
        parties[0];
      if (party) {
        session?.focus(party.at);
        commands?.setUnits([party.id], false);
      }
    } else {
      session?.focus(town);
      commands?.chooseTown(town);
      if (b.dataset.mapJump === "build") commands?.openBuild();
      else commands?.openSow(val("grain"), num("sowcount"));
    }
    return;
  }
  if (b.dataset.tab) {
    tab = b.dataset.tab;
    render();
    return;
  }
  if (b.dataset.site) {
    const index = Number(b.dataset.site);
    const site = world.sites[index];
    if (!site) return;
    land = index;
    landAt = undefined;
    selected = site.at;
    session?.focus(selected);
    render();
    return;
  }
  if (b.dataset.guest) {
    send({ op: "guest", id: b.dataset.guest, choice: b.dataset.choice });
    return;
  }
  const op = b.dataset.action!;
  if (op === "workforce") {
    showAssignments();
    return;
  }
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
    repair: { op },
    workshop: { op, product: val("product") },
    claim: land < 0 && landAt !== undefined ? { op, at: landAt } : { op, site: land },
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
/** Local frame timing for diagnosing stutter on the player's actual display. */
function enableFrameMeter() {
  const meter = document.createElement("output");
  Object.assign(meter.style, {position:"fixed", top:"8px", right:"8px", zIndex:"100",
    background:"#182322", color:"#fff", padding:"6px 10px", pointerEvents:"none"});
  let frame = 0, start = 0, previous = 0, count = 0, longest = 0, stalls = 0;
  const reset = () => { start = previous = count = longest = stalls = 0; };
  const tick = (now: number) => {
    if (previous) {
      const dt = now - previous;
      longest = Math.max(longest, dt);
      if (dt > 50) stalls++;
      count++;
    } else start = now;
    previous = now;
    if (now - start >= 2000) {
      meter.textContent = Math.round(count * 1000 / (now - start)) + " FPS · max " +
        Math.round(longest) + " ms · >50 ms: " + stalls;
      start = now;
      count = longest = stalls = 0;
    }
    frame = requestAnimationFrame(tick);
  };
  document.addEventListener("visibilitychange", reset);
  window.addEventListener("keydown", (event) => {
    if (event.key !== "F8" || event.repeat) return;
    event.preventDefault();
    if (meter.isConnected) {
      cancelAnimationFrame(frame);
      meter.remove();
    } else {
      reset();
      meter.textContent = "Measuring frames…";
      document.body.append(meter);
      frame = requestAnimationFrame(tick);
    }
  });
}

export async function startClient(createRenderer: (element: HTMLElement) => RenderPort) {
  const map = await loadMap(startupMap);
  world = map.world;
  const params = new URLSearchParams(location.search);
  try {
    renderer = createRenderer(el("#map"));
    session = new Session(renderer, performance.now());
    session.setQuality(qualityFromParam(params.get("quality")));
  } catch {
    toast("3D rendering is unavailable. Enable WebGL in your browser.");
  }
  if (renderer && session) {
    await renderer.prepareMap(world, map.fingerprint);
    session.update(world);
  }
  if (session && params.has("stats"))
    Object.assign(window, {
      marchwater: { stats: () => session!.stats(), send },
    });
  commands = session
    ? new MapCommands(
        el("#rts-command"),
        session,
        send,
        (at) => room?.send("town", at),
        toast,
        h,
        () => showScreen("realm"),
        showAssignments,
      )
    : undefined;
  if (session) {
    enableFrameMeter();
    session.onCameraDraw = drawChart;
    session.onPrimary = (at, id, shift, town, resource) => {
      if (!commands?.left(at, id, shift, town, resource)) pick(at);
    };
    session.onSecondary = (at, enemy, resource) => {
      const commander = s?.realm?.command;
      if (commander && at !== undefined)
        send({ op: "order", id: commander, mission: "Engage", at });
      else commands?.right(at, enemy, resource);
    };
    session.onBox = (ids, _towns, shift) => commands?.box(ids, shift);
    session.onFormation = (from, to) => commands?.dragFormation(from, to);
    session.onHover = (at) => commands?.hover(at);
    session.onResourceHover = (resource) => {
      if (hoveredResource === resource) return;
      hoveredResource = resource;
      showResourceHover();
    };
  }
  render();

}
export function showStartupError() {
  el("#status").textContent =
    "Could not load the starting map. Reload to try again.";
}
