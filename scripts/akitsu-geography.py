"""Bake the portable Akitsu recipe from Natural Earth and GSI DEM10B samples.

Usage: python3 scripts/akitsu-geography.py countries.geojson gsi-tile-directory
       python3 scripts/akitsu-geography.py --widen recipe.json
       python3 scripts/akitsu-geography.py --water recipe.json
       python3 scripts/akitsu-geography.py --forest recipe.json
       python3 scripts/akitsu-geography.py --objectives recipe.json
The tile filenames are zoom-6 {x}-{y}.png. Missing ocean tiles count as sea level.
The other forms rewrite a recipe in place and do not need the tiles: --widen on a
surveyed recipe, then --water on a widened one, then --forest and --objectives.
Needs numpy, scipy, Pillow and scikit-image.
"""
import base64
import heapq
import json
import math
from pathlib import Path
import sys

import numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import (binary_fill_holes, distance_transform_edt, gaussian_filter,
                           gaussian_filter1d, label, map_coordinates, maximum_filter)

# Equirectangular at 39° N, then align the island chain with the long map axis.
ANGLE = math.radians(44)
C, S = math.cos(ANGLE), math.sin(ANGLE)
LATITUDE_SCALE = math.cos(math.radians(39))
WIDTH, HEIGHT = 1536, 2304

def project(lon, lat):
    east, south = (lon - 138) * LATITUDE_SCALE, 39 - lat
    return C * east + S * south, -S * east + C * south

def simplify(points, tolerance):
    if len(points) < 3:
        return points
    a, b = np.array(points[0]), np.array(points[-1])
    delta = b - a
    relative = np.array(points) - a
    squared = np.dot(delta, delta)
    distance = np.linalg.norm(relative, axis=1) if not squared else np.linalg.norm(
        relative - np.clip(relative @ delta / squared, 0, 1)[:, None] * delta, axis=1)
    i = int(np.argmax(distance))
    if distance[i] <= tolerance:
        return [points[0], points[-1]]
    return simplify(points[:i+1], tolerance)[:-1] + simplify(points[i:], tolerance)

def area(ring):
    return abs(sum(x*b-z*a for (x,z),(a,b) in zip(ring, ring[1:] + ring[:1]))) / 2

# Gameplay widening: the island arc is stretched sideways, then the coast grows outward.
STRETCH = 2.5        # sideways factor around the smoothed axis of the arc
RECENTRE = 0.55      # how much of the arc's lean survives, so the stretch fits the frame
LAND_SHARE = 0.475   # share of the frame that is land afterwards
CHANNEL = 16         # sea kept between the four main islands, in tiles
MARGIN = 10          # sea kept along the frame
BAY = 30             # inlets narrower than twice this are filled
WIDENED = "Widened for play."

def dump(recipe):
    def encode(value):
        return json.dumps(value, ensure_ascii=False, separators=(",", ":"))

    lines = []
    for key, value in recipe.items():
        encoded = encode(value)
        if isinstance(value, list) and value and isinstance(value[0], dict):
            encoded = "[\n    " + ",\n    ".join(map(encode, value)) + "\n  ]"
        lines.append(f"  {encode(key)}: {encoded}")
    return "{\n" + ",\n".join(lines) + "\n}\n"

def densify(points, step=8, closed=False):
    pairs = zip(points, points[1:] + points[:1]) if closed else zip(points, points[1:])
    result = []
    for a, b in pairs:
        count = max(1, math.ceil(math.dist(a, b) / step))
        result += [a + (b - a) * i / count for i in range(count)]
    return result if closed else result + [points[-1]]

def fill(rings, width, height):
    image = Image.new("1", (width, height))
    draw = ImageDraw.Draw(image)
    for ring in rings:
        draw.polygon([tuple(p) for p in ring], fill=1)
    return np.array(image, dtype=bool)

def length(points):
    return sum(math.dist(a, b) for a, b in zip(points, points[1:]))

def widen(recipe):
    from skimage.measure import approximate_polygon, find_contours
    if WIDENED in recipe.get("notes", ""):
        raise ValueError("This recipe is already widened")
    width, height = recipe["aspect"]
    scale = np.array([width - 1, height - 1])
    rings = [np.array(shape["points"]) * scale for shape in recipe["land"]]
    original = fill(rings, width, height)

    # The axis of the arc is the smoothed mean column of the land in each row.
    count = gaussian_filter1d(original.sum(axis=1).astype(float), 160, mode="nearest")
    total = gaussian_filter1d(original @ np.arange(width, dtype=float), 160, mode="nearest")
    axis = total / np.maximum(count, 1e-9)
    target = (width - 1) / 2 + (axis - (width - 1) / 2) * RECENTRE
    rows = np.arange(height)

    def move(point):
        x, z = point
        return np.array([np.interp(z, rows, target) + STRETCH * (x - np.interp(z, rows, axis)), z])

    def moved(uv):
        x, z = move(np.array(uv) * scale) / scale
        return [round(float(np.clip(x, 0, 1)), 5), round(float(z), 5)]

    stretched = [np.array([move(p) for p in densify(list(ring), closed=True)]) for ring in rings]
    masks = [fill([ring], width, height) for ring in stretched]
    main = sorted(range(len(masks)), key=lambda i: -masks[i].sum())[:4]
    land = np.logical_or.reduce(masks)
    distances = np.sort(np.stack([distance_transform_edt(~masks[i]).astype(np.float32) for i in main]), axis=0)
    nearest, second = distances[0], distances[1]

    # Seeded noise makes the grown coast irregular instead of a smooth offset.
    random = np.random.default_rng(76392)
    def noise(sigma):
        field = gaussian_filter(random.standard_normal((height, width)).astype(np.float32), sigma)
        return field / field.std()
    broad, fine = noise(36), noise(7)

    def grown(reach):
        mask = land | (nearest <= np.clip(reach * (1 + .5 * broad), .25 * reach, 1.9 * reach) + 7 * fine)
        # Close narrow inlets: grow by BAY, then shrink by the same amount.
        swollen = distance_transform_edt(~mask) <= BAY
        mask |= distance_transform_edt(swollen) > BAY
        mask = binary_fill_holes(mask & ~(second - nearest < CHANNEL))
        mask[:MARGIN] = mask[-MARGIN:] = False
        mask[:, :MARGIN] = mask[:, -MARGIN:] = False
        parts, _ = label(mask)
        sizes = np.bincount(parts.ravel())
        sizes[0] = 0
        return mask & (sizes[parts] >= 200)

    low, high = 0.0, 200.0
    for _ in range(9):
        middle = (low + high) / 2
        low, high = (middle, high) if grown(middle).mean() < LAND_SHARE else (low, middle)
    mask = grown(high)

    coast = []
    for contour in find_contours(np.pad(mask, 1).astype(float), .5):
        ring = approximate_polygon(contour, 1.5)[:-1] - 1
        if len(ring) >= 3:
            coast.append({"points": [[round(float(x) / (width - 1), 5), round(float(z) / (height - 1), 5)]
                                     for z, x in ring]})

    # Relief moves with the land: read every new sample from its place before the stretch.
    relief = recipe["relief"]
    across, down = relief["width"], relief["height"]
    heights = np.frombuffer(base64.b64decode(relief["samples"]), np.uint8).reshape(down, across).astype(float)
    z = np.linspace(0, height - 1, down)[:, None]
    x = np.linspace(0, width - 1, across)[None, :]
    source = np.interp(z, rows, axis) + (x - np.interp(z, rows, target)) / STRETCH
    column = source * (across - 1) / (width - 1)
    line = np.broadcast_to(np.arange(down)[:, None], column.shape)
    sampled = map_coordinates(heights, [line, column], order=1, mode="constant")
    samples = base64.b64encode(np.round(sampled).astype(np.uint8).tobytes()).decode()

    water = distance_transform_edt(mask, return_distances=False, return_indices=True)
    rivers = []
    for river in recipe["rivers"]:
        points = [np.array(p) * scale for p in river["points"]]
        lengths = length(points)
        fords = []
        for fraction in river["fords"]:
            remaining = fraction * lengths
            for a, b in zip(points, points[1:]):
                step = math.dist(a, b)
                if remaining <= step:
                    break
                remaining -= step
            fords.append(move(a + (b - a) * remaining / step))
        course = [move(p) for p in densify(points, step=24)]
        # The coast moved outward, so carry the mouth on to the new shore.
        mouth_x, mouth_z = np.round(course[-1]).astype(int)
        if mask[mouth_z, mouth_x]:
            end = np.array([water[1][mouth_z, mouth_x], water[0][mouth_z, mouth_x]], dtype=float)
            course.append(end + 4 * (end - course[-1]) / max(math.dist(end, course[-1]), 1))
        def along(ford):
            best = min(range(len(course) - 1), key=lambda i:
                       math.dist(course[i], ford) + math.dist(course[i + 1], ford))
            return (length(course[:best + 1]) + math.dist(course[best], ford)) / length(course)
        rivers.append({"points": [[round(float(p[0] / scale[0]), 5), round(float(p[1] / scale[1]), 5)]
                                  for p in course],
                       "width": river["width"], "fords": [round(float(along(f)), 5) for f in fords]})

    def outline(shape):
        dense = densify([np.array(p) * scale for p in shape["points"]], step=24, closed=True)
        return {"points": [moved(p / scale) for p in dense]}

    return {**recipe,
            "notes": f"{recipe['notes']} {WIDENED}",
            "land": coast,
            "relief": {**relief, "samples": samples},
            "rivers": rivers,
            "lakes": [outline(lake) for lake in recipe["lakes"]],
            "passes": [moved(p) for p in recipe["passes"]],
            "sites": [{**site, "at": moved(site["at"])} for site in recipe["sites"]],
            "objectives": [{**item, "at": moved(item["at"])} for item in recipe["objectives"]]}

# Gameplay water: rivers follow valleys from high ground to the sea, lakes sit in low basins.
# Quotas are per main island, largest first: Honshu, Hokkaido, Kyushu, Shikoku.
RIVERS = (8, 3, 2, 1)
LAKES = (5, 2, 1, 1)
STEP = 4             # tiles per node of the river search
FORD_SPACING = 130   # at most about this many tiles of river between two fords
RIVER_WIDTH = 0.0028  # share of the short side, about four tiles
WATERED = "Watered for play."

def water(recipe):
    from skimage.measure import approximate_polygon
    if WATERED in recipe.get("notes", ""):
        raise ValueError("This recipe already has its added water")
    width, height = recipe["aspect"]
    scale = np.array([width - 1, height - 1])
    random = np.random.default_rng(2024)
    mask = fill([np.array(shape["points"]) * scale for shape in recipe["land"]], width, height)
    relief = recipe["relief"]
    samples = np.frombuffer(base64.b64decode(relief["samples"]), np.uint8)
    samples = samples.reshape(relief["height"], relief["width"]).astype(np.float32) / 255
    z, x = np.mgrid[0:height, 0:width].astype(np.float32)
    heights = map_coordinates(samples, [z * (relief["height"] - 1) / (height - 1),
                                        x * (relief["width"] - 1) / (width - 1)], order=1)
    inland = distance_transform_edt(mask)

    named = [np.array(item["at"]) * scale for item in recipe["sites"] + recipe["objectives"]]
    passes = [np.array(p) * scale for p in recipe["passes"]]
    existing = [densify([np.array(p) * scale for p in river["points"]], step=STEP)
                for river in recipe["rivers"]]

    def away(point, others, gap):
        if not len(others):
            return True
        others = np.asarray(others)
        return bool(np.hypot(*(others - point).T).min() >= gap)

    parts, _ = label(mask)
    sizes = np.bincount(parts.ravel())
    sizes[0] = 0
    islands = np.argsort(sizes)[::-1][:4]

    # Cost of running a river through each coarse node: dear on high ground and along the coast.
    coarse = lambda field: field[STEP // 2::STEP, STEP // 2::STEP]
    land, high, shore = coarse(mask), coarse(heights), coarse(inland)
    rows, columns = land.shape
    roughness = gaussian_filter(random.standard_normal((rows, columns)), 3)
    roughness = np.abs(roughness / roughness.std())
    cost = 1 + 30 * high ** 1.5 + 2.5 * roughness + 3 * np.exp(-shore / 24)
    grid_z, grid_x = np.mgrid[0:rows, 0:columns] * STEP + STEP // 2
    for point, gap in [(p, 14) for p in named] + [(p, 45) for p in passes]:
        cost[np.hypot(grid_x - point[0], grid_z - point[1]) < gap] = np.inf

    # One search from the whole sea gives every land node its way down to the coast.
    total = np.where(land, np.inf, 0.0)
    parent = {}
    queue = [(0.0, j, i) for j in range(rows) for i in range(columns) if not land[j, i]]
    around = [(dj, di, math.hypot(dj, di)) for dj in (-1, 0, 1) for di in (-1, 0, 1) if dj or di]
    while queue:
        value, j, i = heapq.heappop(queue)
        if value > total[j, i]:
            continue
        for dj, di, length_ in around:
            nj, ni = j + dj, i + di
            if 0 <= nj < rows and 0 <= ni < columns and land[nj, ni]:
                candidate = value + length_ * cost[nj, ni]
                if candidate < total[nj, ni]:
                    total[nj, ni] = candidate
                    parent[nj, ni] = (j, i)
                    heapq.heappush(queue, (candidate, nj, ni))

    node_point = lambda node: np.array([node[1] * STEP + STEP // 2, node[0] * STEP + STEP // 2], dtype=float)
    taken = [p for line in existing for p in line]
    sources, courses = [], []
    for island, quota in zip(islands, RIVERS):
        # Height first, then distance from the sea, so that courses are long.
        score = high + .6 * np.minimum(shore, 300) / 300 + .03 * random.random(high.shape)
        eligible = (coarse(parts) == island) & (shore > 40) & np.isfinite(total)
        order = np.argsort(np.where(eligible, score, -1), axis=None)[::-1][:int(eligible.sum())]
        made = 0
        # Relax the spacing until a small island can still take its share.
        for spacing in (170, 130, 95, 70):
            for flat in order:
                if made == quota:
                    break
                node = np.unravel_index(flat, high.shape)
                start = node_point(node)
                if not (away(start, sources, spacing) and away(start, taken, spacing * .4)):
                    continue
                path, current, joined = [start], (int(node[0]), int(node[1])), False
                while current in parent and not joined:
                    current = parent[current]
                    path.append(node_point(current))
                    joined = not away(path[-1], taken, STEP * 1.5)
                if joined:
                    path.append(min(taken, key=lambda p: math.dist(p, path[-1])))
                if length(path) < spacing:
                    continue
                sources.append(start)
                courses.append(np.array(path))
                taken += densify(path, step=STEP)
                made += 1
        if made < quota:
            raise ValueError(f"Only {made} of {quota} rivers fit on an island")

    def bend(path):
        line = gaussian_filter1d(path, 2, axis=0, mode="nearest")
        line[-1] = path[-1]
        # Small bends keep the channel from looking ruled.
        offset = gaussian_filter1d(random.standard_normal(line.shape), 2, axis=0) * 6
        offset[[0, -1]] = 0
        return line + offset

    courses = [np.array(approximate_polygon(bend(path), 2.0)) for path in courses]

    lakes = list(recipe["lakes"])
    centres = [np.mean(np.array(lake["points"]) * scale, axis=0) for lake in lakes]
    # Water lies at sea level, so a lake needs low ground all the way round.
    rim = maximum_filter(heights, 45)
    for island, quota in zip(islands, LAKES):
        eligible = (parts == island) & (inland > 50) & (rim < .09)
        spots = np.argwhere(eligible)[:, ::-1]
        random.shuffle(spots)
        made = 0
        # Prefer lakes that a river runs through.
        near_river = [p for p in spots[:6000] if not away(p, taken, 12)]
        for spot in near_river + list(spots):
            if made == quota:
                break
            if not (away(spot, centres, 160) and away(spot, named, 45) and away(spot, passes, 80)):
                continue
            angles = np.linspace(0, 2 * math.pi, 28, endpoint=False)
            wobble = gaussian_filter1d(random.standard_normal(28), 1.5, mode="wrap")
            radius = random.uniform(15, 25) * (1 + .5 * wobble)
            stretch = random.uniform(1.0, 1.8)
            ring = spot + np.stack([np.cos(angles) * radius * stretch, np.sin(angles) * radius], axis=1)
            lakes.append({"points": [[round(float(p[0] / scale[0]), 5), round(float(p[1] / scale[1]), 5)]
                                     for p in ring]})
            centres.append(spot)
            made += 1
        if made < quota:
            raise ValueError(f"Only {made} of {quota} lakes fit on an island")

    wet = fill([np.array(lake["points"]) * scale for lake in lakes], width, height)
    dry = distance_transform_edt(mask & ~wet) > 2
    lines = [np.array(river["points"]) * scale for river in recipe["rivers"]] + courses
    dense = [np.array(densify(list(line), step=2)) for line in lines]

    def crossings(index):
        """Places along a river, as fractions of its length, where both banks are walkable."""
        line = lines[index]
        steps = np.linalg.norm(np.diff(line, axis=0), axis=1)
        travelled = np.concatenate([[0], np.cumsum(steps)])
        water_courses = np.concatenate(dense)
        for along in np.arange(8, travelled[-1] - 8, 3):
            k = min(int(np.searchsorted(travelled, along, side="right")) - 1, len(steps) - 1)
            a, b = line[k], line[k + 1]
            point = a + (b - a) * (along - travelled[k]) / steps[k]
            normal = np.array([a[1] - b[1], b[0] - a[0]]) / steps[k]
            banks = [point + normal * side for side in (-7, 7)]
            spots = [np.round(p).astype(int) for p in (point, *banks)]
            if all(dry[z, x] and heights[z, x] < .35 for x, z in spots) and \
                    all(away(bank, water_courses, 5) for bank in banks):
                yield float(along / travelled[-1]), max(float(heights[z, x]) for x, z in spots), travelled[-1]

    rivers = []
    for index, line in enumerate(lines):
        found = list(crossings(index))
        if len(found) < 2:
            raise ValueError(f"River {index} has nowhere to ford")
        count = max(2, math.ceil(found[0][2] / FORD_SPACING))
        fords = []
        for chunk in np.array_split(np.arange(len(found)), min(count, len(found))):
            # Within its stretch, stay central and ford where the banks are lowest.
            middle = chunk[len(chunk) // 4:len(chunk) - len(chunk) // 4]
            fords.append(round(found[min(middle, key=lambda i: found[i][1])][0], 5))
        if index < len(recipe["rivers"]):
            rivers.append({**recipe["rivers"][index], "fords": fords})
        else:
            rivers.append({"points": [[round(float(p[0] / scale[0]), 5), round(float(p[1] / scale[1]), 5)]
                                      for p in line], "width": RIVER_WIDTH, "fords": fords})

    return {**recipe, "notes": f"{recipe['notes']} {WATERED}", "rivers": rivers, "lakes": lakes}

# Forest cover asked for on low ground, and the treeline in terrain height units.
FOREST = 0.47
TREELINE = 17

def forest(recipe):
    return {**recipe, "biomes": [{**biome, "forest": FOREST, "rock": 0, "treeline": TREELINE, "forestSeed": 76392}
                                 for biome in recipe["biomes"]]}

def objectives(recipe):
    # A gameplay objective in open ground on Shikoku, using the final widened map.
    # Add it after terrain construction so it does not alter river or coastal generation.
    watchpoint = {"name": "Shikoku Watchpoint", "at": [0.59935, 0.80764]}
    named = [item for item in recipe["objectives"] if item["name"] != watchpoint["name"]]
    return {**recipe, "objectives": named + [watchpoint]}


def main(countries, tile_dir):
    records = json.loads(countries.read_text())["features"]
    japan = next(feature for feature in records if feature["properties"]["ADM0_A3"] == "JPN")
    polygons = [[project(*point[:2]) for point in polygon[0]]
                for polygon in japan["geometry"]["coordinates"]
                if 30 <= min(p[1] for p in polygon[0]) and max(p[0] for p in polygon[0]) < 146]
    islands = sorted(polygons, key=area, reverse=True)
    islands = [ring for ring in islands if area(ring) > 0.012]
    samples = np.concatenate(islands)
    center = (samples.min(axis=0) + samples.max(axis=0)) / 2
    span = max(np.ptp(samples[:, 1]), np.ptp(samples[:, 0]) * HEIGHT / WIDTH) / .92
    map_w, map_h = span * WIDTH / HEIGHT, span
    left, top = center - [map_w / 2, map_h / 2]

    def normalized(point):
        return [round((point[0]-left)/map_w, 5), round((point[1]-top)/map_h, 5)]

    def at(lon, lat):
        return normalized(project(lon, lat))

    def named(values):
        return [{"name": name, "at": at(lon, lat)} for name, lon, lat in values]

    def region(name, low, high):
        return {"name": name, "points": [[0,low],[1,low],[1,high],[0,high]]}

    def river(points, width, crossing):
        line = [at(*p) for p in points]
        lengths = [math.hypot((b[0]-a[0])*WIDTH,(b[1]-a[1])*HEIGHT) for a,b in zip(line,line[1:])]
        return {"points": line, "width": width, "fords": [round(sum(lengths[:crossing])/sum(lengths), 5)]}

    dem = np.zeros((5*256, 5*256))
    for path in tile_dir.glob("*.png"):
        x, y = map(int, path.stem.split("-"))
        rgb = np.array(Image.open(path).convert("RGB")).astype(np.int32)
        code = rgb @ [65536, 256, 1]
        # DEM document encodes centimeters as signed 24-bit, with 2^23 as no-data.
        part = np.where(code < 2**23, code / 100, 0)
        dem[(y-22)*256:(y-21)*256,(x-54)*256:(x-53)*256] = part
    if np.max(dem) < 2500:
        raise ValueError("Missing the GSI elevation tiles for central Honshu")
    # Smooth lightly before resampling. Heights in the game use a separate scale.
    gx, gz = np.meshgrid(np.linspace(left,left+map_w,768), np.linspace(top,top+map_h,1152))
    lon = (gx*C - gz*S) / LATITUDE_SCALE + 138
    lat = 39 - (gx*S + gz*C)
    world_px = 64 * 256
    u = (lon + 180) / 360 * world_px - 54*256 - .5
    v = (1 - np.arcsinh(np.tan(np.radians(lat))) / math.pi) / 2 * world_px - 22*256 - .5
    heights = map_coordinates(gaussian_filter(dem, .65), [v,u], order=1, mode="constant")
    quantized = np.round(np.clip(heights / 3200, 0, 1) * 255).astype(np.uint8)

    recipe = {
        "version": 1, "id": "akitsu", "name": "Akitsu Isles",
        "notes": "Natural Earth 1:10m coast and GSI DEM10B. Rotated projection, stylized rivers and playable crossings.",
        "aspect": [WIDTH, HEIGHT], "seaLevel": .30,
        "land": [{"points": [normalized(p) for p in simplify(ring, .009)[:-1]]} for ring in islands],
        "relief": {"width": 768, "height": 1152, "samples": base64.b64encode(quantized.tobytes()).decode()},
        "ridges": [],
        "rivers": [
            river([(138.93,36.76),(139.00,36.63),(139.05,36.49),(139.07,36.38),(139.09,36.32),
                   (139.16,36.28),(139.37,36.28),(139.55,36.19),(139.72,36.11),(139.95,35.99),
                   (140.12,35.93),(140.30,35.89),(140.52,35.88),(140.66,35.86),(140.89,35.76)], .00155, 5),
        ],
        "lakes": [{"points": [at(*p) for p in [(136.00,35.11),(136.01,35.23),(136.08,35.37),
                                              (136.17,35.46),(136.24,35.32),(136.14,35.24),(135.93,35.06)]]}],
        "passes": [at(138.629,36.351)],
        "biomes": [{"zone":"north","forest":.52,"rock":0},{"zone":"central","forest":.40,"rock":0},
                   {"zone":"south","forest":.45,"rock":0}],
        "zones": [region("north",0,.31),region("central",.31,.67),region("south",.67,1)],
        "sites": named([("Kumagaya",139.386,36.146),("Takasaki",139.006,36.326),
                        ("Sapporo",141.35,43.06),("Asahikawa",142.36,43.77),
                        ("Aomori",140.74,40.80),("Sendai",140.87,38.27),
                        ("Nagano",138.19,36.65),("Nagoya",136.91,35.18),
                        ("Hiroshima",132.46,34.43),("Matsuyama",132.78,33.84),
                        ("Fukuoka",130.48,33.54),("Kumamoto",130.72,32.81)]),
        "objectives": named([("Kyoto",135.77,35.03),("Hakodate",140.75,41.80),("Morioka",141.15,39.70),
                             ("Utsunomiya",139.88,36.56),("Kōfu",138.57,35.66),
                             ("Okayama",133.93,34.69),("Ōita",131.61,33.24)]),
    }
    recipe["objectives"][0]["capital"] = True
    print(dump(objectives(forest(water(widen(recipe))))), end="")

if __name__ == "__main__":
    steps = {"--widen": widen, "--water": water, "--forest": forest, "--objectives": objectives}
    if sys.argv[1] in steps:
        path = Path(sys.argv[2])
        path.write_text(dump(steps[sys.argv[1]](json.loads(path.read_text()))))
    else:
        main(*(Path(arg) for arg in sys.argv[1:]))
