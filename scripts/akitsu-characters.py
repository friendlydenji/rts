"""Generate Marchwater's original low-poly Akitsu characters as GLB."""
from collections import defaultdict
import json
import math
from pathlib import Path
import struct

OUTPUT = Path(__file__).resolve().parents[1] / "web" / "public" / "models"


class Model:
    def __init__(self, name, palette):
        self.glb = {"asset": {"version": "2.0", "generator": "Marchwater Akitsu"},
                    "scene": 0, "scenes": [{"nodes": [0]}], "nodes": [],
                    "bufferViews": [], "accessors": [], "materials": [], "meshes": [],
                    "animations": []}
        self.data = bytearray()
        self.faces = defaultdict(lambda: defaultdict(list))
        self.indices = {}
        for material, rgb in palette.items():
            self.indices[material] = len(self.glb["materials"])
            self.glb["materials"].append({"name": material, "pbrMetallicRoughness": {
                "baseColorFactor": [*(int(rgb[i:i+2], 16)/255 for i in (0, 2, 4)), 1],
                "metallicFactor": 0, "roughnessFactor": .87}})
        self.root = self.node(name, (0,0,0))

    def node(self, name, pos, parent=None):
        index = len(self.glb["nodes"])
        self.glb["nodes"].append({"name": name, "translation": pos})
        if parent is not None:
            self.glb["nodes"][parent].setdefault("children", []).append(index)
        return index

    def prism(self, joint, color, center, rings, n=8, theta=math.pi/8):
        cx, cy, cz = center
        loops = [[(cx + rx*math.cos(theta+i*2*math.pi/n), cy+y,
                   cz + rz*math.sin(theta+i*2*math.pi/n)) for i in range(n)] for y, rx, rz in rings]
        faces = self.faces[joint][color]
        for lo, hi in zip(loops, loops[1:]):
            for i in range(n):
                j = (i+1) % n
                faces.extend([lo[i], hi[i], hi[j], lo[i], hi[j], lo[j]])
        for i in range(1,n-1):
            faces.extend([loops[0][0], loops[0][i], loops[0][i+1],
                          loops[-1][0], loops[-1][i+1], loops[-1][i]])

    def box(self, joint, color, center, width, height, depth):
        self.prism(joint, color, center, [(-height/2,width/2,depth/2),(height/2,width/2,depth/2)],
                   4, math.pi/4)
        # A square prism's circumscribed radius is larger than its half-width.
        faces = self.faces[joint][color]
        cx, _, cz = center
        for i in range(len(faces)-36, len(faces)):
            x,y,z = faces[i]
            faces[i] = (cx+(x-cx)*math.sqrt(2),y,cz+(z-cz)*math.sqrt(2))

    def accessor(self, values, kind, target=None, bounds=False):
        flat = [v for row in values for v in row]
        index = len(self.glb["accessors"])
        offset = len(self.data)
        self.data.extend(struct.pack(f"<{len(flat)}f", *flat))
        view = {"buffer": 0, "byteOffset": offset, "byteLength": len(self.data)-offset}
        if target:
            view["target"] = target
        self.glb["bufferViews"].append(view)
        accessor = {"bufferView": len(self.glb["bufferViews"])-1, "componentType": 5126,
                    "count": len(values), "type": kind}
        if bounds:
            accessor.update(min=[min(a) for a in zip(*values)], max=[max(a) for a in zip(*values)])
        self.glb["accessors"].append(accessor)
        return index

    def animate(self, name, seconds, tracks):
        time = self.accessor([(t*seconds,) for t in (0,.25,.5,.75,1)], "SCALAR", bounds=True)
        animation = {"name": name, "samplers": [], "channels": []}
        for joint, axis, angles in tracks:
            rotations = []
            for angle in angles:
                xyz = [0,0,0]
                xyz[axis] = math.sin(angle/2)
                rotations.append((*xyz,math.cos(angle/2)))
            values = self.accessor(rotations, "VEC4")
            animation["channels"].append({"sampler": len(animation["samplers"]),
                "target": {"node": joint, "path": "rotation"}})
            animation["samplers"].append({"input": time, "output": values, "interpolation": "LINEAR"})
        self.glb["animations"].append(animation)

    def write(self, filename):
        for joint, parts in self.faces.items():
            primitives = []
            for material, vertices in parts.items():
                normals = []
                for a,b,c in zip(vertices[::3],vertices[1::3],vertices[2::3]):
                    u = [q-p for p,q in zip(a,b)]
                    v = [q-p for p,q in zip(a,c)]
                    cross = [u[(i+1)%3]*v[(i+2)%3]-u[(i+2)%3]*v[(i+1)%3] for i in range(3)]
                    length = math.hypot(*cross) or 1
                    normals.extend([tuple(p/length for p in cross)]*3)
                primitives.append({"attributes": {
                    "POSITION": self.accessor(vertices,"VEC3",34962,True),
                    "NORMAL": self.accessor(normals,"VEC3",34962)},
                    "material": self.indices[material]})
            self.glb["nodes"][joint]["mesh"] = len(self.glb["meshes"])
            self.glb["meshes"].append({"primitives": primitives})
        self.glb["buffers"] = [{"byteLength": len(self.data)}]
        metadata = json.dumps(self.glb,separators=(",",":")).encode()
        metadata += b" " * (-len(metadata)%4)
        total = 28+len(metadata)+len(self.data)
        (OUTPUT/filename).write_bytes(
            struct.pack("<III",0x46546C67,2,total) + struct.pack("<I4s",len(metadata),b"JSON") +
            metadata + struct.pack("<I4s",len(self.data),b"BIN\0") + self.data)


def character(filename, job, cloth):
    samurai = job == "samurai"
    model = Model(filename[:-4], {
        "Cloth": cloth, "Realm Cloth": "dad2bb", "Skin": "bd8261", "Dark": "23262a",
        "Trim": "916946" if samurai else "a17d4e", "Straw": "b28c54"})
    root = model.root
    hips = model.node("Hips", (0,.75,0), root)
    chest = model.node("Chest", (0,.20,0), hips)
    head = model.node("Head", (0,.54,0), chest)
    legs, shins, arms = [], [], []
    for side in (-1,1):
        name = "Left" if side < 0 else "Right"
        leg = model.node(name+"Leg",(side*.15,-.03,0),hips)
        shin = model.node(name+"Shin",(0,-.34,0),leg)
        arm = model.node(name+"Arm",(side*.30,.39,0),chest)
        legs.append(leg)
        shins.append(shin)
        arms.append(arm)
        model.box(leg,"Cloth",(0,-.16,0),.26,.35,.24)
        model.box(shin,"Dark" if samurai else "Cloth",(0,-.15,0),.20,.32,.185)
        model.box(shin,"Straw" if not samurai else "Dark",(0,-.335,.061),.21,.11,.29)
        model.prism(arm,"Cloth",(0,-.10,0),[(-.21,.115,.105),(.05,.14,.135)])
        model.box(arm,"Dark" if samurai else "Cloth",(0,-.26,.01),.16,.16,.17)
        model.box(arm,"Skin",(0,-.365,.025),.13,.13,.14)
        if samurai:
            for row in range(3):
                model.box(arm,"Dark" if row%2 == 0 else "Cloth",
                          (side*.059,-row*.071,.018),.27,.074,.31)
            model.box(hips,"Cloth",(side*.195,-.09,.138),.19,.29,.085)
    model.prism(chest,"Cloth",(0,.19,0),[(-.21,.26,.15),(.18,.335,.172),(.26,.23,.14)])
    model.box(chest,"Realm Cloth",(0,-.027,.022),.53,.102,.32)
    model.prism(head,"Skin",(0,.07,0),[(-.17,.108,.11),(-.055,.17,.136),(.12,.169,.144),(.18,.115,.114)])
    for side in (-1,1):
        model.box(head,"Dark",(side*.064,.052,.135),.026,.026,.022)
    if samurai:
        model.prism(head,"Dark",(0,.14,0),[(-.055,.285,.224),(.04,.24,.212),(.19,.151,.146),(.24,.085,.081)],12)
        model.box(head,"Trim",(0,.292,.154),.049,.16,.055)
        for side in (-1,1):
            model.box(head,"Trim",(side*.072,.35,.147),.115,.047,.057)
            model.box(head,"Cloth",(side*.155,-.035,-.02),.15,.15,.28)
        for row in range(4):
            model.box(chest,"Dark" if row%2 == 0 else "Cloth",
                      (0,.106+row*.073,.152),.49+row*.026,.063,.12)
        model.box(chest,"Realm Cloth",(0,.30,-.164),.36,.34,.065)
        model.box(chest,"Realm Cloth",(0,.299,.221),.15,.071,.04)
        model.box(hips,"Dark",(-.29,-.12,-.02),.066,.65,.073)
    else:
        model.prism(head,"Straw",(0,.17,0),[(0,.37,.30),(.043,.34,.282),(.21,.075,.063),(.235,.04,.039)],12)
        model.box(chest,"Realm Cloth",(0,.298,.165),.08,.22,.034)
        if job == "porter":
            model.prism(chest,"Straw",(0,.13,-.28),[(-.19,.16,.125),(.20,.24,.15)],10)
    quiet = (0,.025,0,-.025,0)
    model.animate("Unarmed_Idle",2.5,[(chest,2,quiet),(head,1,quiet)])
    model.animate("PickUp",2,[(chest,0,(0,.35,.48,.35,0)),
                              *((arm,0,(0,-.25,-.5,-.25,0)) for arm in arms)])
    for clip, duration, swing in [("Walking_A",1,.49),("Running_B",.65,.7)]:
        pattern = (0,swing,0,-swing,0)
        reverse = tuple(-p for p in pattern)
        model.animate(clip,duration,[(legs[0],0,pattern),(legs[1],0,reverse),
                                     (arms[0],0,reverse),(arms[1],0,pattern)])
    model.animate("Sit_Chair_Idle",1,[(leg,0,(-1.35,)*5) for leg in legs] +
                  [(shin,0,(1.35,)*5) for shin in shins])
    model.write(filename)


if __name__ == "__main__":
    character("Akitsu_Samurai.glb","samurai","592f2c")
    character("Akitsu_Farmer.glb","farmer","436262")
    character("Akitsu_Porter.glb","porter","534660")
