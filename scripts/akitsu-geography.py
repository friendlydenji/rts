"""Bake the portable Akitsu recipe from Natural Earth and GSI DEM10B samples.

Usage: python3 scripts/akitsu-geography.py countries.geojson gsi-tile-directory
The tile filenames are zoom-6 {x}-{y}.png. Missing ocean tiles count as sea level.
"""
import base64
import json
import math
from pathlib import Path
import sys

import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, map_coordinates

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
    def encode(value):
        return json.dumps(value, ensure_ascii=False, separators=(",", ":"))

    lines = []
    for key, value in recipe.items():
        encoded = encode(value)
        if isinstance(value, list) and value and isinstance(value[0], dict):
            encoded = "[\n    " + ",\n    ".join(map(encode, value)) + "\n  ]"
        lines.append(f"  {encode(key)}: {encoded}")
    print("{\n" + ",\n".join(lines) + "\n}")

if __name__ == "__main__":
    main(*(Path(arg) for arg in sys.argv[1:]))
