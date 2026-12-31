# Game rules

## Campaign setup and victory

Players claim different arrival sites or, on Akitsu, any suitable arrival ground. After entering the battlefield, they can move their founders and place one free starting tent on suitable nearby ground. The tent establishes the settlement and is its initial delivery point. The host chooses a common starting population of 8–120, with 24 as the default. Founders are 20-year-old, untrained adults. Each brings one unit of seed. The town starts with empty stores for all other goods, and must gather food, water, timber, and stone.

Akitsu Isles is the sole available map. It supports up to eight players and has fixed dimensions. One real minute advances one game year. Multiplayer campaigns last 80, 160, 180, or 200 minutes unless a realm wins earlier. Solo Dev Test has one seat, a manual clock advance, and an open-ended campaign without an AI opponent. [Campaign settings](../src/sim/state.ts) · [Clock and map options](../src/world/model.ts)

Authored maps set their dimensions, seat count, gun rules, and cliff behavior in the definition. The lobby map card displays these settings. A map can offer more founding sites than seats. An authored map with no objectives uses Conquest. [Map seats and options](../src/sim/state.ts)

| Mode | Victory condition | Ranking at the time limit |
| --- | --- | --- |
| Hold the Capital | Hold the capital for eight uninterrupted minutes. | Total time holding the capital. |
| Territorial Control | Score one point for each controlled objective at the end of each local climate season. | Total objective points. |
| Conquest | Capture settlements. A realm is eliminated when it loses its last town. | Number of settlements still owned. |

Akitsu has a non-capital watchpoint on Shikoku, giving the Matsuyama starting site a land-accessible objective. Kyoto remains the capital. Players can surrender. The last surviving realm wins a multiplayer campaign in any mode. A tie for first place at the time limit produces a draw. To besiege a town, a force on an engage order must hold it uncontested and overpower the defending garrison. An open town requires 20 seconds of control and a fortified town requires 45 seconds. [Capture and victory](../src/sim/systems/capture.ts)

## Population, residence, and work

The game derives age from the current year and the person's birth-year cohort. Founders start with staggered residence progress. At the annual census, each eligible adult who has accumulated 20 years of residence can have one child. The settlement needs two distinct adults at home, food and water reserves of at least six units each, and no ration strain. A child inherits a trait from one parent. The existing Dexterous trait enters through the Gifted settler visitor event and can pass to children. Campaigns use the fixed traits defined by the simulation. Births, old age, shortages, and deployment all influence growth. [Births and aging](../src/sim/systems/demography.ts)

Workers and formations count toward residence while physically inside a friendly town's residential area. Going outside pauses their progress. Their age continues to advance. The population register groups residents and deployed people by birth year. Assignment, recruitment, and splitting draw proportionally from eligible cohorts. [Age and allocation functions](../src/population.ts)

| Age in years | Work and combat capacity | Share of an adult ration |
| --- | --- | --- |
| 0–19 | Cannot work or enlist | 50% |
| 20–59 | Full capacity | 100% |
| 60–79 | Falls by two percentage points per year from age 60 | Same decline |
| 80–84 | 60%, with a five-year replacement warning | 60% |
| 85 | Cohort members die wherever they are deployed | None |

People start idle. A first occupation starts at 0.8 efficiency and switching from a trained trade starts at 0.5. Each 30 seconds of qualifying work or supported training adds 0.1 up to 1.0. The person then qualifies in that trade. Returning to a partly practiced job retains progress. Age, illness, and dexterity also affect output. [Efficiency](../src/sim/state.ts) · [Training and production](../src/sim/systems/economy.ts)

## Food, industry, and expeditions

Selected adults and land formations gather, farm or build when ordered at a compatible target. Orders for a subset of selected residents choose idle adults first. Task specialists are more productive, and civilians can fight less effectively than military formations. Workers bring gathered goods to the tent. A completed Granary expands storage and receives food, fish and field harvests. Farmers carry the selected split of food and seed from the harvested field to storage. Forest, wild food and fish stocks recover per gathering point. Prolonged drought can dry freshwater points. Workers at an exhausted point finish any load already in transit and wait for a new order. Stone deposits are sparse and randomized per campaign. Exhausted deposits are replaced periodically at different spaced locations. The smithy produces arms. The workshop produces guns or carts on maps that enable guns. On maps that disable guns, workshops produce carts, residents cannot train as Gunners, and expeditions cannot carry guns. A boatyard produces boats, and herdsmen use a stable to raise mounts and livestock. A watchtower or a field depot can be built away from the town. A formation beside a completed field depot can deliver goods to it or load food and water from it, as it can at its home settlement.

Box-select adult residents to move them as a civilian party with a right-click. That order leaves children and town supplies in place. Use March to specify headcount and supplies, then right-click the destination. [Expedition orders](../src/sim/orders/expedition.ts)

The barracks trains infantry, archers, cavalry, gunners, scouts, and divers. Recruits consume the appropriate equipment when training begins. Garrisons and field formations draw food and water from their respective stores. Rations scale with headcount and age. Repeated shortages cause losses. [Town economy](../src/sim/systems/economy.ts) · [Field movement and supplies](../src/sim/systems/march.ts)

A town can dispatch an army, a civilian expedition, a convoy, or a vessel. **All adults** mobilizes the eligible adults present, including a stationary garrison. Each formation carries its own goods. Convoys can use carts to expand capacity. Cargo must physically reach its destination. Crewed vessels can carry troops to a neighboring shore. Formations travel diagonally on open ground and go around obstacles. A diagonal crossing requires both side cells to be passable and takes longer than a single step along an edge. Travel time depends on the route, terrain, weather, and shortages. [Expedition orders](../src/sim/orders/expedition.ts) · [Military orders](../src/sim/orders/military.ts)

Friendly land armies that share one group order merge when they meet. Armies traveling on separate orders may cross independently. A split detaches a stationary wing and divides goods proportionally. Civilians, convoys, and vessels remain distinct. A mixed group can have several outcomes from one order. A formation with no valid route keeps its previous order. Marches use the terrain the realm has explored. A formation can set out toward unexplored ground, then detour or retrace its route as obstacles come into sight. It stops and reports when no route remains.

## Settlements and fortifications

Each town has local residents, stores, fields, construction, and a gate. Select its **Build** cards to preview a footprint. The server checks terrain, occupied ground, and builder access before it reserves the site. Builders spend timber and stone as work progresses. A boatyard needs access to navigable water. Housing adds residential space and the board depicts more houses as population grows.

A wall uses a continuous sequence of edge-connected cells between its endpoints. Wall cost depends on occupied length. Existing walls, gates, and impassable cliffs can anchor the endpoints. A town becomes enclosed when walkers have no exit around the completed barriers. A surviving bridge or pass can keep the perimeter open. A breach reopens the route. Each wall cell has 200 hit points and each gate cell 300. A besieging formation damages only the cell it stands next to, and a cell that loses all its hit points falls alone, leaving a one-cell breach. The owner can order a repair: builders rebuild fallen cells and mend damaged ones, spending wood and stone in proportion to the damage.

To found a village, bring a stationary civilian expedition to open ground with the required adults and founding materials. The new town receives the people and the goods left after construction. Transport reserves between settlements by expedition or convoy.

| Balance value | Authoritative definition |
| --- | --- |
| Minimum founding adults, cargo, and town spacing | `FOUNDING_PEOPLE`, `FOUNDING_COST`, and `TOWN_SPACING` in [settlement rules](../src/settlement.ts) |
| District footprint, placement radius, wall reach, and segment cost | `footprint`, `BUILD_RADIUS`, `WALL_RADIUS`, and `buildingCost` in [settlement rules](../src/settlement.ts) |
| Fixed building costs, in wood and stone | `COST` in the [world model](../src/world/model.ts) |
| Residential radius around a town's anchor | `TOWN_RADIUS` in the [world model](../src/world/model.ts) |
| Passable land, gate ownership, and residential enclosure | [Territory system](../src/sim/systems/territory.ts) |
| Food and water consumption, crop yield, and production rates | [Town economy](../src/sim/systems/economy.ts) and [field movement](../src/sim/systems/march.ts) |

The fixed `COST.Walls` entry applies to construction without a segment endpoint. Map-placed wall segments use the per-cell formula in `buildingCost`.

## Climate and terrain

| Map | Climate | Geography |
| --- | --- | --- |
| Akitsu Isles | Temperate with regional weather | Japanese archipelago with the Kantō plain, Tone River, Usui pass, and Tsugaru Strait |

Weather varies by region. Rain helps crops, drought reduces water yield, and snow slows growth and overland travel. Wind direction and storms affect sea crossings. The travel estimate uses current route conditions. [Weather and travel rates](../src/world/weather.ts)

### Planned Japan pilot

The pilot keeps one campaign year per minute of normal play. Spring, summer, autumn and winter each last five minutes in the initial playtest, giving a twenty-minute cycle. Regional rain, storms, drought and blizzards have their own duration, initially five minutes from onset. A storm starting four minutes into spring therefore ends four minutes into summer. Regions may have clear weather between events. A blizzard reduces fishing, crop growth, and travel speed. Territorial Control scores at season boundaries. Both durations are provisional. [Pilot clock](../src/mapdefs/climate.ts) · [Pilot plan](../plan.md#japan-pilot-climate-clock)

## Visitors and scouting

Each realm checks for natural visitors once a year through its eligible open gate with the highest arrival probability. Ties go to the lowest map coordinate ID. Equal road and river access give equal arrival probabilities. Most natural arrivals seek settlement. Groups offer one or two people. All towns in the realm share a cap on people offered, determined by the initial population. Declining a group does not replenish it. Some visits are merchants who bring no settlers. Once the cap is reached, visits continue at a reduced rate and bring merchants only.

One shared rare-event roll precedes the choice among rye seed, breeding ewes, a workshop design, a gifted settler, fever, or an informant. Inspection, trade, welcome, and refusal have different costs and outcomes. A player can send idle adults as covert visitors to another realm with a gate. Their identities stay hidden on arrival. A party can be detected when it is admitted and again when it returns. A party that is not detected sends one messenger back with a report, and the rest of the party stays and joins the receiving realm. Detection identifies the sender to the receiving realm, and a detected party is lost together with its report. Covert groups use their sender's people and are independent of the natural arrival cap. [Arrival probabilities and cap](../src/world/model.ts) · [Visitor events](../src/sim/systems/visitors.ts)

Your towns, watchtowers, and formations provide sight. An enemy formation appears as a contact with a last-seen position and time. A nearby tower can identify troop types. Active scouts can estimate strength within range. The owner's exact headcount and cargo remain private. [Realm views](../src/sim/view.ts)

### Forest and woodcutting

On Akitsu forest wears out. Each room keeps how much of every forest cell it has touched, from 1 for untouched forest down to 0 for cleared ground; the terrain itself never changes. Each woodcutter works the nearest forest cell to the town with room for it, no more than three to a cell while another cell is free. A cell with three woodcutters or fewer never thins and grows back toward 1 when fewer work it. With more than three it loses a third of a woodcutter's share of density per extra woodcutter, and one clearing at 0 stays cleared. A cell still hides a formation at density 0.4 or more. A cleared cell no longer hides formations, slows movement or carries trees. A realm learns of forest cut only in cells it has seen. [Forestry](../src/sim/systems/forestry.ts) · [Concealment](../src/sim/concealment.ts) · [ADR 26](adr/0026-forest-overlay.md)

### Fortresses placed by the player

On Akitsu a lord places the first fortress on any suitable ground instead of one of the twelve founding sites, which remain as landmarks to pick from. The ground must be open land with at least 70% open within twelve cells, at least 150 cells from every other lord's fortress, and have water and forest within 40 cells. Stone is looked for within 60 cells, and a fortress without it must bring stone in by convoy. The ground within twelve cells is cleared of forest when the match begins. Water, wood, stone and food come from the nearest matching ground around the fortress, not from fixed tiles, and an unnamed fortress takes the name of the nearest landmark followed by "Hold".

A lord can found a further fortress, still 28 cells from any town, once the first is enclosed by walls and has 40 people. The expedition carries 120 wood and 60 stone, which the new fortress costs. [Founding](../src/sim/founding.ts) · [ADR 27](adr/0027-free-fortress-placement.md)

### Guerrilla march

On Akitsu each formation marches normally or as guerrillas, chosen by its owner. A normal march never hides. A guerrilla formation hides, standing or moving, when it has cover: on land, a square of forest around it holding one cell per five people and no smaller than 3 × 3; at sea, dense fog. Nothing outside the formation's realm changes because it is hidden: it stays out of contacts, does not slow enemy marches and does not raise the battle flag.

A hidden formation is noticed by an enemy formation within two cells, by one with a scout within four, and by a completed watchtower within six. A formation that strikes first from hiding deals one and a half times the damage and the blow lands when the enemy arrives, not at the next combat round. Each attack refreshes the exposure countdown set by the concealment rules. Merging formations preserves the later exposure deadline. An owner can set the stance of multiple selected formations in one order. A small formation sent ahead is the counter.

A guerrilla formation creeps through forest, or through fog at sea, at 0.78 divided by one plus its headcount over a hundred, and never below a quarter of open speed. A guerrilla convoy is further slowed to 65%. Fog is a weather event on Akitsu only, about one event in twelve, and also adds atmospheric haze for the observed region. The haze is visual; detection still follows the concealment rules. All values are provisional. [Concealment](../src/sim/concealment.ts) · [Ambush and combat](../src/sim/systems/march.ts) · [ADR 24](adr/0024-guerrilla-march.md)

A construction order reserves the footprint and queues work. Builders must reach the site and use available materials. Every work needs labor, counted in builder-seconds for one adult at efficiency 1: housing 240, a workshop, smithy, barracks, stable or granary 120, a boatyard 150, a gate 100, a watchtower 60, a field depot 40 and 4 for each wall cell. Builders add their efficiency to the work, so more builders finish sooner with no upper limit, and they spread over the unfinished works and repairs in turn. Materials are spent as the work progresses, so building and repairing always cost wood and stone, and a work with no materials left stands still. [Labor and wall values](../src/settlement.ts) · [ADR 25](adr/0025-construction-labor-and-wall-cells.md)
