"""Build the Akitsu buildings: farmhouses, storehouses, a barracks hall, gates and more.

Every model is original and generated here, so no third-party licence applies.
Units are tiles. A model stands on the ground with its origin at the centre of its
footprint and its front toward +z. Colours are baked as vertex colours on one
shared white material, so the whole set is one small file and one draw call per kind.
"""
import json
import math
import struct
from pathlib import Path

import numpy as np

OUT = Path(__file__).resolve().parents[1] / "web/public/models/Akitsu_Buildings.glb"


def rgb(hex_color):
    """A web colour as the linear value glTF vertex colours expect."""
    srgb = np.array([int(hex_color[i:i + 2], 16) / 255 for i in (1, 3, 5)])
    return np.where(srgb <= .04045, srgb / 12.92, ((srgb + .055) / 1.055) ** 2.4)


class Model:
    def __init__(self, name):
        self.name = name
        self.triangles = []  # (3 points, colour)
        self.salt = 0

    def face(self, points, color, inside):
        """A convex polygon, wound so that it faces away from `inside`."""
        pts = [np.array(p, float) for p in points]
        normal = np.zeros(3)
        for i in range(len(pts)):  # Newell's method copes with repeated corners
            a, b = pts[i], pts[(i + 1) % len(pts)]
            normal += np.array([(a[1] - b[1]) * (a[2] + b[2]),
                                (a[2] - b[2]) * (a[0] + b[0]),
                                (a[0] - b[0]) * (a[1] + b[1])])
        if np.linalg.norm(normal) < 1e-9:
            return
        if np.dot(normal, sum(pts) / len(pts) - np.array(inside, float)) < 0:
            pts.reverse()
        self.salt += 1
        shade = 1 + ((self.salt * 2654435761) % 1000 / 1000 - .5) * .06  # faint per-face variation
        colour = np.clip(rgb(color) * shade, 0, 1)
        for i in range(1, len(pts) - 1):
            area = np.linalg.norm(np.cross(pts[i] - pts[0], pts[i + 1] - pts[0]))
            if area > 1e-10:
                self.triangles.append(((pts[0], pts[i], pts[i + 1]), colour))


def rotate(points, yaw, cx, cz):
    if not yaw:
        return points
    c, s = math.cos(yaw), math.sin(yaw)
    return [(cx + (x - cx) * c + (z - cz) * s, y, cz - (x - cx) * s + (z - cz) * c) for x, y, z in points]


def ring(cx, y, cz, hw, hd):
    return [(cx - hw, y, cz - hd), (cx + hw, y, cz - hd), (cx + hw, y, cz + hd), (cx - hw, y, cz + hd)]


def loft(m, rings, color, inside):
    for lower, upper in zip(rings, rings[1:]):
        for k in range(4):
            m.face([lower[k], lower[(k + 1) % 4], upper[(k + 1) % 4], upper[k]], color, inside)


def box(m, cx, y0, cz, w, h, d, color, bottom=False, yaw=0.0):
    hw, hd = w / 2, d / 2
    low, high = ring(cx, y0, cz, hw, hd), ring(cx, y0 + h, cz, hw, hd)
    low, high = rotate(low, yaw, cx, cz), rotate(high, yaw, cx, cz)
    inside = (cx, y0 + h / 2, cz)
    loft(m, [low, high], color, inside)
    m.face(high, color, inside)
    if bottom:
        m.face(low, color, inside)


def bar(m, a, b, thickness, color):
    """A square-sectioned beam between two points, for braces and spears."""
    a, b = np.array(a, float), np.array(b, float)
    axis = b - a
    axis /= np.linalg.norm(axis)
    helper = np.array([0, 1, 0]) if abs(axis[1]) < .9 else np.array([1, 0, 0])
    u = np.cross(axis, helper)
    u /= np.linalg.norm(u)
    v = np.cross(axis, u)
    t = thickness / 2

    def end(p):
        return [p + u * t + v * t, p - u * t + v * t, p - u * t - v * t, p + u * t - v * t]

    first, last = end(a), end(b)
    inside = (a + b) / 2
    for k in range(4):
        m.face([first[k], first[(k + 1) % 4], last[(k + 1) % 4], last[k]], color, inside)
    m.face(first, color, inside)
    m.face(last, color, inside)


def cylinder(m, cx, y0, cz, radius, height, color, sides=8, axis="y"):
    angles = [2 * math.pi * i / sides for i in range(sides)]
    if axis == "y":
        low = [(cx + radius * math.cos(a), y0, cz + radius * math.sin(a)) for a in angles]
        high = [(x, y0 + height, z) for x, _, z in low]
    else:  # lying along x
        low = [(cx - height / 2, y0 + radius + radius * math.sin(a), cz + radius * math.cos(a)) for a in angles]
        high = [(x + height, y, z) for x, y, z in low]
    inside = (cx, y0 + (height / 2 if axis == "y" else radius), cz)
    for k in range(sides):
        m.face([low[k], low[(k + 1) % sides], high[(k + 1) % sides], high[k]], color, inside)
    m.face(low, color, inside)
    m.face(high, color, inside)


def hip_roof(m, cx, cz, y0, hw, hd, rise, over, color, trim, cap, yaw=0.0, ridge=0.3):
    """A hipped roof with a flicked-up eave and a steeper upper slope."""
    ow, od = hw + over, hd + over
    reach = max(hd - hw, hd * ridge)
    rings = [
        ring(cx, y0 + .035, cz, ow + .035, od + .035),
        ring(cx, y0, cz, ow, od),
        ring(cx, y0 + rise * .45, cz, hw * .5 + over * .15, hd * .55 + over * .15),
        ring(cx, y0 + rise, cz, .0001, reach * .6),
    ]
    rings = [rotate(r, yaw, cx, cz) for r in rings]
    below = (cx, y0 - .2, cz)
    loft(m, rings, color, below)
    # the thickness of the eaves, seen from underneath
    wall = rotate(ring(cx, y0 - .03, cz, hw, hd), yaw, cx, cz)
    loft(m, [wall, rings[1]], trim, (cx, y0 + rise, cz))
    ridge_len = reach * .6 * 2 + .08
    box(m, cx, y0 + rise - .015, cz, .06, .05, ridge_len, cap, yaw=yaw)


def gable_roof(m, cx, cz, y0, hw, hd, rise, over, color, trim, cap, yaw=0.0):
    """A gabled roof whose ridge runs front to back."""
    ow, od = hw + over, hd + over
    L = [(cx - ow, y0, cz - od), (cx - ow, y0, cz + od)]
    R = [(cx + ow, y0, cz - od), (cx + ow, y0, cz + od)]
    top = [(cx, y0 + rise, cz - od), (cx, y0 + rise, cz + od)]
    P = lambda pts: rotate(pts, yaw, cx, cz)
    inside = (cx, y0 - .2, cz)
    m.face(P([L[0], L[1], top[1], top[0]]), color, inside)
    m.face(P([R[1], R[0], top[0], top[1]]), color, inside)
    m.face(P([L[1], R[1], top[1]]), trim, inside)
    m.face(P([R[0], L[0], top[0]]), trim, inside)
    # underside
    m.face(P([L[0], L[1], R[1], R[0]]), trim, (cx, y0 + rise, cz))
    box(m, cx, y0 + rise - .02, cz, .05, .04, od * 2 + .015, cap, yaw=yaw)


STONE, STONE_DARK = "#8d8678", "#6f6a62"
TIMBER, TIMBER_DARK = "#7a5c3e", "#4a3a2c"
PLASTER, PLASTER_WHITE = "#d9c9a3", "#ece6d3"
THATCH, THATCH_TOP = "#b89a5e", "#a98b52"
TILE, TILE_DARK = "#4a4f55", "#2f3236"
SHADOW = "#2c2520"
PAPER = "#e6dcc0"


def lattice(m, cx, y0, cz, w, h, z_front, color=TIMBER_DARK, count=7):
    for i in range(count + 1):
        x = cx - w / 2 + w * i / count
        box(m, x, y0, z_front, .012, h, .006, color)
    for y in (y0, y0 + h - .012, y0 + h / 2):
        box(m, cx, y, z_front, w, .012, .006, color)


def minka():
    m = Model("minka")
    box(m, 0, 0, 0, .92, .05, .72, STONE)
    box(m, 0, .05, 0, .80, .30, .60, PLASTER)
    for x in (-.40, .40):
        for z in (-.30, .30):
            box(m, x, .05, z, .035, .30, .035, TIMBER_DARK)
    box(m, 0, .33, .30, .84, .03, .035, TIMBER_DARK)
    box(m, 0, .22, .30, .80, .016, .014, TIMBER_DARK)
    box(m, 0, .08, .304, .44, .25, .012, PAPER)
    lattice(m, 0, .08, 0, .44, .25, .312)
    box(m, -.31, .12, .304, .12, .13, .012, SHADOW)
    box(m, 0, .05, .37, .72, .03, .15, "#9a7a52")
    box(m, 0, .02, .46, .26, .03, .08, STONE_DARK)
    hip_roof(m, 0, 0, .36, .40, .30, .40, .11, THATCH, TIMBER_DARK, THATCH_TOP)
    return m


def kura():
    m = Model("kura")
    box(m, 0, 0, 0, .78, .07, .60, STONE)
    box(m, 0, .07, 0, .66, .44, .50, PLASTER_WHITE)
    box(m, 0, .07, 0, .675, .13, .515, "#3d3f44")
    box(m, 0, .07, .252, .26, .30, .02, "#35302b")
    box(m, 0, .36, .252, .30, .035, .03, TILE_DARK)
    for y in (.13, .21, .29):
        box(m, 0, y, .266, .22, .012, .006, "#1f1c1a")
    box(m, 0, .30, .254, .12, .10, .014, SHADOW)
    box(m, 0, .56, .254, .12, .11, .014, SHADOW)
    gable_roof(m, 0, 0, .51, .33, .25, .27, .08, TILE, TILE_DARK, TILE_DARK)
    for z in (-.33, .33):
        box(m, 0, .74, z, .06, .07, .05, TILE_DARK)
    box(m, 0, .395, .31, .34, .03, .14, TILE)
    return m


def heisha():
    m = Model("heisha")
    box(m, 0, 0, 0, 1.10, .05, .66, STONE)
    box(m, 0, .05, 0, .98, .28, .50, "#c9b48a")
    for i in range(8):
        x = -.49 + .98 * i / 7
        box(m, x, .05, .255, .03, .28, .03, TIMBER_DARK)
        box(m, x, .05, -.255, .03, .28, .03, TIMBER_DARK)
    box(m, 0, .30, .26, 1.0, .03, .035, TIMBER_DARK)
    for x in (-.30, .30):
        box(m, x, .08, .262, .34, .22, .008, PAPER)
        lattice(m, x, .08, 0, .34, .22, .268, count=5)
    box(m, 0, .05, .36, .98, .04, .15, "#9a7a52")
    box(m, 0, .09, .43, .98, .015, .02, TIMBER_DARK)
    for x in (-.49, 0, .49):
        box(m, x, .09, .43, .025, .12, .025, TIMBER_DARK)
    hip_roof(m, 0, 0, .35, .49, .26, .30, .10, "#536363", TIMBER_DARK, "#3b4747", ridge=.3)
    # a small gabled porch over the entrance
    box(m, 0, .05, .31, .32, .22, .12, "#a8946f")
    gable_roof(m, 0, .36, .27, .20, .09, .16, .06, "#536363", TIMBER_DARK, "#3b4747")
    for x in (-.15, .15):
        box(m, x, .05, .44, .03, .22, .03, TIMBER_DARK)
    # a spear rack at one end
    for x in (.62, .76):
        box(m, x, 0, .18, .025, .26, .025, TIMBER_DARK)
    box(m, .69, .20, .18, .17, .02, .025, TIMBER_DARK)
    for i, x in enumerate((.64, .69, .74)):
        bar(m, (x, 0, .24), (x + .02, .52, .24), .012, "#6b5239")
        box(m, x + .01, .50, .24, .018, .06, .008, "#aebdc2")
    return m


def kajiya():
    m = Model("kajiya")
    box(m, 0, 0, 0, .86, .04, .66, STONE_DARK)
    box(m, -.04, .04, -.02, .74, .28, .56, "#7c634a")
    for i in range(9):
        box(m, -.38 + i * .092, .04, .262, .008, .28, .006, "#5d4a37")
    box(m, -.18, .05, .266, .30, .24, .008, SHADOW)
    for x in (-.40, .32):
        box(m, x, .04, .27, .045, .28, .045, TIMBER_DARK)
    gable_roof(m, -.04, 0, .31, .38, .30, .26, .09, "#6e5a42", TIMBER_DARK, TIMBER_DARK)
    box(m, .46, .04, 0, .22, .22, .32, "#6f6a62")
    box(m, .46, .26, 0, .13, .60, .13, "#6a655e")
    box(m, .46, .86, 0, .17, .04, .17, "#5c5852")
    box(m, .30, .04, .12, .06, .10, .10, "#d96a2b")
    cylinder(m, -.22, .04, .40, .07, .10, "#6b523a")
    box(m, -.22, .14, .40, .16, .06, .08, "#2f3033")
    box(m, -.12, .14, .40, .06, .03, .045, "#2f3033")
    for dx, dz in ((.0, .0), (.08, .04), (-.07, .05)):
        box(m, .30 + dx, .04, .38 + dz, .09, .035, .07, "#2a2624")
    return m


def kobo():
    m = Model("kobo")
    box(m, 0, 0, 0, .94, .04, .66, "#8c8374")
    for x in (-.40, .40):
        for z in (-.26, .26):
            box(m, x, .04, z, .05, .40, .05, "#6b523a")
    box(m, 0, .04, -.27, .82, .34, .03, "#8a7352")
    for i in range(7):
        box(m, -.36 + i * .12, .04, -.252, .012, .34, .006, "#6b523a")
    for z in (-.26, .26):
        box(m, 0, .40, z, .88, .04, .05, TIMBER_DARK)
    gable_roof(m, 0, 0, .43, .46, .31, .24, .07, "#76603f", TIMBER_DARK, TIMBER_DARK)
    box(m, -.04, .04, -.02, .56, .10, .17, "#a98a5e")
    for x in (-.28, .20):
        box(m, x, .04, -.02, .05, .10, .15, "#6b523a")
    box(m, -.10, .14, -.02, .12, .015, .07, "#c9b48a")
    for row, count in enumerate((3, 2)):
        for i in range(count):
            cylinder(m, .36, .04 + row * .06, .32 + i * .07 + row * .035, .032, .28, "#8a6a48", sides=6, axis="x")
    for i in range(4):
        box(m, -.32, .04 + i * .018, .34, .34, .014, .08, "#b89a6e")
    return m


def funaya():
    m = Model("funaya")
    box(m, 0, 0, -.14, .92, .05, .46, STONE)
    box(m, 0, .05, -.18, .82, .28, .36, "#8a7a5f")
    for i in range(9):
        box(m, -.38 + i * .095, .05, .0, .008, .28, .006, "#5d4a37")
    box(m, 0, .05, .002, .34, .22, .008, SHADOW)
    gable_roof(m, 0, -.14, .33, .45, .25, .22, .06, "#4d6f73", TIMBER_DARK, "#35504f")
    box(m, -.28, .10, .005, .20, .13, .008, "#548185")
    # a hull on its cradle in front of the shed
    stations = [(.0, .05, .03), (.06, .10, .09), (.12, .13, .11), (.20, .17, .12), (.30, .17, .11), (.44, .13, .07), (.56, .08, .02)]
    rings = []
    for z, half, rise in stations:
        rings.append([(-half, .09 + rise * .3, z + .12), (half, .09 + rise * .3, z + .12),
                      (half * 1.25, .09 + rise, z + .12), (-half * 1.25, .09 + rise, z + .12)])
    inside = (0, .15, .36)
    loft(m, rings, "#9c7a4b", inside)
    m.face(rings[0], "#8a6a40", inside)
    m.face(rings[-1], "#9c7a4b", inside)
    for z in (.20, .44):
        box(m, 0, .04, z, .26, .05, .04, TIMBER_DARK)
    box(m, 0, .20, .36, .30, .012, .50, "#548185")
    return m


def umaya():
    m = Model("umaya")
    box(m, 0, 0, 0, 1.06, .04, .56, "#8c8374")
    box(m, 0, .04, -.2, 1.0, .30, .06, "#7c634a")
    for x in (-.5, -.25, 0, .25, .5):
        box(m, x, .04, .0, .035, .32, .50, TIMBER_DARK)
    box(m, 0, .34, .24, 1.04, .03, .04, TIMBER_DARK)
    for x in (-.375, -.125, .125, .375):
        box(m, x, .04, -.06, .20, .07, .24, "#c9a860")
    hip_roof(m, 0, 0, .35, .50, .25, .30, .10, THATCH, TIMBER_DARK, THATCH_TOP, ridge=.3)
    for z in (.36, .42):
        box(m, 0, .10 + (z - .36) * 1.5, z, 1.0, .018, .02, "#9a7a52")
    for x in (-.50, .50):
        box(m, x, 0, .39, .03, .22, .03, TIMBER_DARK)
    for i in range(3):
        box(m, .66, .0 + i * .09, .12, .13, .09, .11, "#cdb26a")
    return m


def mon():
    m = Model("mon")
    box(m, 0, 0, 0, 1.14, .05, .52, STONE)
    for x in (-.40, .40):
        box(m, x, .05, 0, .13, .62, .15, "#4f3b2a")
        box(m, x, .05, 0, .17, .05, .19, STONE_DARK)
    box(m, 0, .58, 0, 1.0, .08, .17, "#3f2f22")
    for x in (-.17, .17):
        box(m, x, .05, .0, .30, .52, .05, "#5a4533")
        for y in (.14, .26, .38):
            for dx in (-.09, .0, .09):
                box(m, x + dx, y, .028, .02, .02, .012, "#26231f")
    box(m, 0, .05, .0, .02, .52, .06, "#26231f")
    gable_roof(m, 0, 0, .67, .54, .27, .24, .07, TILE, TIMBER_DARK, TILE_DARK)
    for x in (-.28, .28):
        box(m, x, .60, .10, .05, .07, .05, TIMBER_DARK)
    return m


def yagura():
    m = Model("yagura")
    loft(m, [ring(0, 0, 0, .33, .33), ring(0, .15, 0, .29, .29)], STONE, (0, .1, 0))
    box(m, 0, .15, 0, .58, .01, .58, STONE, bottom=False)
    for x in (-.22, .22):
        for z in (-.22, .22):
            box(m, x, .15, z, .05, .50, .05, "#6b523a")
    for z in (-.22, .22):
        bar(m, (-.22, .17, z), (.22, .60, z), .03, TIMBER)
        bar(m, (.22, .17, z), (-.22, .60, z), .03, TIMBER)
    for x in (-.22, .22):
        bar(m, (x, .17, -.22), (x, .60, .22), .03, TIMBER)
    box(m, 0, .65, 0, .66, .035, .66, "#8a6f4a")
    for s in (-.31, .31):
        box(m, 0, .74, s, .62, .02, .02, TIMBER_DARK)
        box(m, s, .74, 0, .02, .02, .62, TIMBER_DARK)
        for t in (-.31, 0, .31):
            box(m, t, .685, s, .02, .08, .02, TIMBER_DARK)
            box(m, s, .685, t, .02, .08, .02, TIMBER_DARK)
    box(m, 0, .685, 0, .46, .27, .46, "#c9b48a")
    for ang in range(4):
        yaw = ang * math.pi / 2
        c, s = math.cos(yaw), math.sin(yaw)
        box(m, s * .232, .78, c * .232, .20 if ang % 2 == 0 else .01, .10, .01 if ang % 2 == 0 else .20, SHADOW)
    hip_roof(m, 0, 0, .96, .23, .23, .22, .11, TILE, TIMBER_DARK, TILE_DARK, ridge=.0)
    box(m, 0, 1.15, 0, .035, .09, .035, TILE_DARK)
    bar(m, (.37, .0, .10), (.30, .66, .10), .02, TIMBER)
    bar(m, (.37, .0, -.04), (.30, .66, -.04), .02, TIMBER)
    for y in (.1, .22, .34, .46, .58):
        box(m, .335, y, .03, .01, .015, .15, TIMBER)
    return m


def nouko():
    m = Model("nouko")
    for x in (-.20, .20):
        for z in (-.15, .15):
            box(m, x, 0, z, .07, .05, .07, STONE_DARK)
            box(m, x, .05, z, .04, .16, .04, "#6b523a")
            cylinder(m, x, .17, z, .05, .012, "#5c4a38")
    box(m, 0, .18, 0, .54, .03, .42, "#8c6f49")
    box(m, 0, .21, 0, .44, .22, .34, "#9a7d53")
    for i in range(7):
        box(m, -.19 + i * .063, .21, .172, .008, .22, .006, "#6f573a")
    box(m, 0, .21, .174, .13, .17, .008, SHADOW)
    gable_roof(m, 0, 0, .42, .26, .21, .24, .07, THATCH, TIMBER_DARK, THATCH_TOP)
    bar(m, (.12, .0, .30), (.17, .20, .21), .02, TIMBER)
    for i, (x, z) in enumerate(((.38, .08), (.38, .22), (.38, -.06), (.44, .15))):
        cylinder(m, x, .0 + (.06 if i == 3 else 0), z, .05, .13, "#cdb27a", sides=7, axis="x")
    for r, y in ((.12, 0), (.09, .09), (.05, .17)):
        cylinder(m, -.40, y, .24, r, .09, "#c9a860", sides=7)
    return m


def dobei():
    m = Model("dobei")
    loft(m, [ring(0, 0, 0, .63, .27), ring(0, .42, 0, .61, .22)], "#7f786b", (0, .2, 0))
    box(m, 0, .42, 0, 1.22, .44, .36, "#e9e3d1")
    box(m, 0, .42, 0, 1.24, .03, .40, TIMBER_DARK)
    for x in (-.30, .30):
        box(m, x, .58, .182, .08, .14, .008, SHADOW)
    box(m, 0, .66, .0, 1.24, .04, .38, TIMBER_DARK)
    gable_roof(m, 0, 0, .70, .17, .64, .17, .06, TILE, TILE_DARK, TILE_DARK, yaw=math.pi / 2)
    return m


MODELS = [minka, kura, heisha, kajiya, kobo, funaya, umaya, mon, yagura, nouko, dobei]


def write(models):
    data = bytearray()
    views, accessors, meshes, nodes = [], [], [], []

    def add(array, target=34962):
        raw = np.ascontiguousarray(array, dtype="<f4").tobytes()
        while len(data) % 4:
            data.append(0)
        views.append({"buffer": 0, "byteOffset": len(data), "byteLength": len(raw), "target": target})
        data.extend(raw)
        return len(views) - 1

    for model in models:
        pos, nor, col = [], [], []
        for (a, b, c), colour in model.triangles:
            n = np.cross(b - a, c - a)
            n /= np.linalg.norm(n)
            for p in (a, b, c):
                pos.append(p)
                nor.append(n)
                col.append(colour)
        pos, nor, col = (np.array(v, dtype="<f4") for v in (pos, nor, col))
        attributes = {}
        for name, array in (("POSITION", pos), ("NORMAL", nor), ("COLOR_0", col)):
            view = add(array)
            accessor = {"bufferView": view, "componentType": 5126, "count": len(array), "type": "VEC3"}
            if name == "POSITION":
                accessor["min"], accessor["max"] = array.min(0).tolist(), array.max(0).tolist()
            accessors.append(accessor)
            attributes[name] = len(accessors) - 1
        meshes.append({"name": model.name, "primitives": [{"attributes": attributes, "material": 0}]})
        nodes.append({"name": model.name, "mesh": len(meshes) - 1})
    gltf = {
        "asset": {"version": "2.0", "generator": "Marchwater Akitsu buildings"},
        "scene": 0, "scenes": [{"nodes": list(range(len(nodes)))}], "nodes": nodes, "meshes": meshes,
        "materials": [{"name": "Akitsu Buildings", "pbrMetallicRoughness": {
            "baseColorFactor": [1, 1, 1, 1], "metallicFactor": 0, "roughnessFactor": .92}}],
        "accessors": accessors, "bufferViews": views, "buffers": [{"byteLength": len(data)}],
    }
    text = json.dumps(gltf, separators=(",", ":")).encode()
    text += b" " * (-len(text) % 4)
    while len(data) % 4:
        data.append(0)
    OUT.write_bytes(struct.pack("<III", 0x46546C67, 2, 28 + len(text) + len(data))
                    + struct.pack("<II", len(text), 0x4E4F534A) + text
                    + struct.pack("<II", len(data), 0x004E4942) + bytes(data))


if __name__ == "__main__":
    built = [build() for build in MODELS]
    write(built)
    for model in built:
        print(f"{model.name}: {len(model.triangles)} triangles")
    print("wrote", OUT, OUT.stat().st_size, "bytes")
