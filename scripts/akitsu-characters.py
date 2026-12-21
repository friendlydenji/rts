"""Build the Akitsu cast. Original meshes and clothing use retargeted KayKit CC0 motion."""
import copy
import json
import math
import struct
from collections import defaultdict
from pathlib import Path

import numpy as np
from scipy.spatial.transform import Rotation, Slerp

OUT = Path(__file__).resolve().parents[1] / "web/public/models"
TAU = 2 * math.pi


class Figure:
    def __init__(self, role):
        self.role = role
        source = "Knight" if role == "Samurai" else "Rogue"
        raw = (OUT / f"{source}.glb").read_bytes()
        length = struct.unpack_from("<I", raw, 12)[0]
        src = json.loads(raw[20:20+length])
        self.data = bytearray()
        self.parts = defaultdict(lambda: ([], [], [], []))
        self.palette = {"skin": "#bd8568", "hair": "#252323", "eye": "#302528",
                        "lips": "#995d54", "linen": "#c2af8c", "indigo": "#354e60",
                        "obi": "#8c5138", "iron": "#27373c", "red": "#853d33",
                        "straw": "#c6a063", "gold": "#d6ae6b", "Realm Cloth": "#e1d9c6",
                        "basket": "#856340", "boots": "#483f37", "steel": "#aebdc2"}
        self.g = {"asset": {"version": "2.0", "generator": "Marchwater Akitsu wardrobe"},
                  "scene": 0, "scenes": src["scenes"], "nodes": copy.deepcopy(src["nodes"]),
                  "meshes": [], "materials": [], "accessors": [], "bufferViews": [], "animations": []}
        nodes = self.g["nodes"]
        skin = copy.deepcopy(src["skins"][0])
        self.joints = {nodes[idx]["name"]: i for i, idx in enumerate(skin["joints"])}
        def array(index):
            a = src["accessors"][index]
            v = src["bufferViews"][a["bufferView"]]
            cols = {"MAT4": 16, "VEC4": 4, "VEC3": 3, "SCALAR": 1}[a["type"]]
            return np.frombuffer(raw, dtype="<f4", count=cols*a["count"],
                                 offset=28+length+v.get("byteOffset", 0)+a.get("byteOffset", 0)).reshape(-1, cols)
        old = np.linalg.inv(array(skin["inverseBindMatrices"]).reshape(-1, 4, 4).transpose(0, 2, 1))
        def retarget(name, value):
            if name == "hips":
                return value + [0, .264, 0]
            if name.startswith(("lowerleg.", "foot.")):
                return value * 1.7
            return value
        for node in nodes:
            node.pop("mesh", None)
            node.pop("skin", None)
            if "translation" in node:
                node["translation"] = retarget(node["name"], np.array(node["translation"])).tolist()
        transforms = {}
        def bind(i, parent):
            node = nodes[i]
            local = np.eye(4)
            local[:3, :3] = Rotation.from_quat(node.get("rotation", [0, 0, 0, 1])).as_matrix()
            local[:3, 3] = node.get("translation", [0, 0, 0])
            transforms[i] = parent @ local
            for child in node.get("children", []):
                bind(child, transforms[i])
        for root in self.g["scenes"][0]["nodes"]:
            bind(root, np.eye(4))
        new = np.array([transforms[i] for i in skin["joints"]])
        self.bind = new
        self.shift = new[:, :3, 3] - old[:, :3, 3]
        skin["inverseBindMatrices"] = self.access(np.linalg.inv(new).transpose(0, 2, 1).reshape(-1, 16), "MAT4")
        self.g["skins"] = [skin]
        copied = {}
        for clip in src["animations"]:
            if clip["name"] not in {"Walking_A", "Running_B", "Idle", "Unarmed_Idle", "PickUp", "Interact", "Sit_Chair_Idle"}:
                continue
            anim = copy.deepcopy(clip)
            for channel in anim["channels"]:
                target = channel["target"]
                joint = nodes[target["node"]]["name"]
                sampler = anim["samplers"][channel["sampler"]]
                original = clip["samplers"][channel["sampler"]]
                for field in ("input", "output"):
                    idx = original[field]
                    adjust = field == "output" and target["path"] == "translation"
                    key = (idx, joint if adjust else None)
                    if key not in copied:
                        values = array(idx)
                        copied[key] = self.access(retarget(joint, values) if adjust else values,
                                                  src["accessors"][idx]["type"], bounds=field == "input")
                    sampler[field] = copied[key]
            self.g["animations"].append(anim)

        if role == "Samurai":
            self.add_stealth_clips()

    def add_stealth_clips(self):
        """Blend the leg flexion of the seated pose into standing and walking clips."""
        def values(index):
            a = self.g["accessors"][index]
            v = self.g["bufferViews"][a["bufferView"]]
            return np.frombuffer(self.data, dtype="<f4", count=v["byteLength"]//4,
                                 offset=v["byteOffset"]).copy().reshape(a["count"], -1)

        animations = {a["name"]: a for a in self.g["animations"]}
        sitting = animations["Sit_Chair_Idle"]
        seated = {c["target"]["node"]: values(sitting["samplers"][c["sampler"]]["output"])[0]
                  for c in sitting["channels"] if c["target"]["path"] == "rotation"}
        nodes = self.g["nodes"]
        for original, name, amount in (("Idle", "Stealth_Idle", .78), ("Walking_A", "Stealth_Walk", .62)):
            anim = copy.deepcopy(animations[original])
            anim["name"] = name
            for channel in anim["channels"]:
                target = channel["target"]
                joint = nodes[target["node"]]["name"]
                if target["path"] != "rotation" or target["node"] not in seated:
                    continue
                sampler = anim["samplers"][channel["sampler"]]
                keys = values(sampler["output"])
                if joint.startswith(("upperleg.", "lowerleg.", "foot.")):
                    crouch = Rotation.from_quat(seated[target["node"]])
                    blended = [Slerp([0, 1], Rotation.from_quat([key, crouch.as_quat()]))([amount]).as_quat()[0]
                               for key in keys]
                elif joint in ("spine", "chest"):
                    # Lean toward the ground while keeping the head above the shoulders.
                    lean = 22 if joint == "spine" else 7
                    blended = (Rotation.from_quat(keys) * Rotation.from_euler("x", lean, degrees=True)).as_quat()
                elif joint in ("neck", "head"):
                    blended = (Rotation.from_quat(keys) * Rotation.from_euler("x", -9, degrees=True)).as_quat()
                else:
                    continue
                sampler["output"] = self.access(blended, "VEC4")
            self.g["animations"].append(anim)

    def access(self, values, kind, dtype="<f4", bounds=False):
        arr = np.asarray(values, dtype=dtype)
        self.data.extend(bytes(-len(self.data) % 4))
        offset = len(self.data)
        self.data.extend(arr.tobytes())
        views = self.g["bufferViews"]
        views.append({"buffer": 0, "byteOffset": offset, "byteLength": arr.nbytes})
        a = {"bufferView": len(views)-1, "componentType": {"<f4": 5126, "<u2": 5123}[dtype],
             "count": len(arr), "type": kind}
        if bounds:
            a.update(min=arr.min(axis=0).tolist(), max=arr.max(axis=0).tolist())
        self.g["accessors"].append(a)
        return len(self.g["accessors"])-1

    def surface(self, material, loops, bones):
        pos, joints, weights, faces = self.parts[material]
        start = len(pos)
        sides = len(loops[0])
        for loop, bone in zip(loops, bones):
            weighted = [(bone, 1.)] if isinstance(bone, str) else bone
            js = [self.joints[k] for k, _ in weighted]
            ws = [w for _, w in weighted]
            shift = sum(self.shift[j]*w for j, w in zip(js, ws))
            for v in loop:
                pos.append(np.array(v)+shift)
                joints.append((js+[0]*4)[:4])
                weights.append((ws+[0.]*4)[:4])
        for row in range(len(loops)-1):
            for i in range(sides):
                a = start+row*sides+i
                b = start+row*sides+(i+1)%sides
                faces.extend([(a, a+sides, b+sides), (a, b+sides, b)])

    def garment(self, mat, rows, x=0, z=0, folds=0, sides=32):
        loops = []
        for y, rx, rz, _ in rows:
            loop = []
            for i in range(sides):
                a = TAU*i/sides
                ripple = 1+folds*math.cos(8*a)
                loop.append((x+rx*math.cos(a)*ripple, y, z+rz*math.sin(a)*ripple))
            loops.append(loop)
        self.surface(mat, loops, [row[3] for row in rows])

    def oval(self, mat, bone, center, size):
        x,y,z = center
        rx,ry,rz = size
        self.garment(mat, [(y+ry*math.sin(t), rx*max(.002,math.cos(t)),
                            rz*max(.002,math.cos(t)), bone) for t in np.linspace(-math.pi/2, math.pi/2, 11)], x,z,sides=20)

    def tube(self, mat, points, sides=12):
        centers = np.array([p[:3] for p in points])
        loops = []
        for i, (_, _, _, radius, _) in enumerate(points):
            tangent = centers[min(i+1,len(points)-1)]-centers[max(i-1,0)]
            tangent /= np.linalg.norm(tangent)
            ref = [0.,0.,1.] if abs(tangent[2])<.9 else [1.,0.,0.]
            axis = np.cross(tangent,ref)
            axis /= np.linalg.norm(axis)
            cross = np.cross(axis,tangent)
            loops.append([centers[i]+radius*(axis*math.cos(TAU*j/sides)+cross*math.sin(TAU*j/sides)) for j in range(sides)])
        self.surface(mat, loops, [p[-1] for p in points])

    def plant_feet(self, anim):
        """Retarget hip height against the two sandal soles as the longer shins flex."""
        def values(i):
            a = self.g["accessors"][i]
            v = self.g["bufferViews"][a["bufferView"]]
            return np.frombuffer(self.data, dtype="<f4", count=v["byteLength"]//4,
                                 offset=v["byteOffset"]).copy().reshape(a["count"], -1)
        channels = {(c["target"]["node"],c["target"]["path"]): anim["samplers"][c["sampler"]] for c in anim["channels"]}
        nodes = self.g["nodes"]
        by_name = {n["name"]: i for i,n in enumerate(nodes)}
        hips = by_name["hips"]
        parent = {c:i for i,n in enumerate(nodes) for c in n.get("children",[])}
        feet = [by_name["foot.l"],by_name["foot.r"]]
        active = set()
        for foot in feet:
            i = foot
            while i is not None:
                active.add(i)
                i = parent.get(i)
        duration = max(values(s["input"])[-1,0] for s in anim["samplers"])
        ts = np.linspace(0,duration,round(duration*30)+1)
        local = {}
        translations = {}
        for i in active:
            node = nodes[i]
            def sample(path, default):
                sam = channels.get((i,path))
                if not sam:
                    return np.tile(node.get(path,default),(len(ts),1))
                time = values(sam["input"])[:,0]
                keys = values(sam["output"])
                if len(time)==1:
                    return np.tile(keys[0],(len(ts),1))
                if path=="rotation":
                    return Slerp(time,Rotation.from_quat(keys))(np.clip(ts,time[0],time[-1])).as_quat()
                return np.stack([np.interp(ts,time,col) for col in keys.T],axis=-1)
            m = np.tile(np.eye(4),(len(ts),1,1))
            translations[i] = sample("translation",[0,0,0])
            m[:,:3,3] = translations[i]
            m[:,:3,:3] = Rotation.from_quat(sample("rotation",[0,0,0,1])).as_matrix()*sample("scale",[1,1,1])[:,None,:]
            local[i] = m
        def world(i):
            return world(parent[i]) @ local[i] if i in parent else local[i]
        lowest = np.full(len(ts),np.inf)
        for sign,i in zip((1,-1),feet):
            j = self.joints[nodes[i]["name"]]
            center = np.array([sign*.17,.078,.055])+self.shift[j]
            deform = world(i) @ np.linalg.inv(self.bind[j])
            yc = deform[:,1,:3] @ center + deform[:,1,3]
            bottom = yc - np.linalg.norm(deform[:,1,:3]*[.079,.059,.145],axis=1)
            lowest = np.minimum(lowest,bottom)
        correction = np.linalg.inv(world(parent[hips])[:,:3,:3])[:,:,1] * lowest[:,None]
        track = channels[(hips,"translation")]
        track["input"] = self.access(ts[:,None],"SCALAR",bounds=True)
        track["output"] = self.access(translations[hips]-correction,"VEC3")

    def write(self):
        for anim in self.g["animations"]:
            if anim["name"] not in ("Running_B","Sit_Chair_Idle"):
                self.plant_feet(anim)
        primitives = []
        batches = defaultdict(lambda: ([], [], [], [], []))
        for mat, (positions, bones, influences, triangles) in self.parts.items():
            surface = "metal" if mat in ("iron","gold","steel") else "fabric"
            if mat == "Realm Cloth":
                surface = mat
            pos, joints, weights, faces, colors = batches[surface]
            offset = len(pos)
            pos.extend(positions)
            joints.extend(bones)
            weights.extend(influences)
            faces.extend(np.array(triangles)+offset)
            rgb = bytes.fromhex(self.palette[mat][1:])
            colors.extend([[(n/255)**2.2 for n in rgb]] * len(positions))
        for mat, (pos, joints, weights, faces, colors) in batches.items():
            vertices, tri = np.array(pos), np.array(faces)
            normals = np.zeros_like(vertices)
            cross = np.cross(vertices[tri[:,1]]-vertices[tri[:,0]], vertices[tri[:,2]]-vertices[tri[:,0]])
            for col in range(3):
                np.add.at(normals, tri[:,col], cross)
            normals /= np.maximum(np.linalg.norm(normals,axis=1,keepdims=True),1e-10)
            self.g["materials"].append({"name": mat, "doubleSided": True, "pbrMetallicRoughness": {
                "baseColorFactor": [1,1,1,1],
                "metallicFactor": .42 if mat == "metal" else 0, "roughnessFactor": .73}})
            primitives.append({"material": len(primitives), "attributes": {
                "COLOR_0": self.access(colors,"VEC3"),
                "POSITION": self.access(vertices,"VEC3",bounds=True), "NORMAL": self.access(normals,"VEC3"),
                "JOINTS_0": self.access(joints,"VEC4","<u2"), "WEIGHTS_0": self.access(weights,"VEC4")},
                "indices": self.access(tri.reshape(-1,1),"SCALAR","<u2")})
        self.g["meshes"].append({"name": self.role, "primitives": primitives})
        nodes = self.g["nodes"]
        nodes[self.g["scenes"][0]["nodes"][0]].setdefault("children",[]).append(len(nodes))
        nodes.append({"name":self.role,"mesh":0,"skin":0})
        self.data.extend(bytes(-len(self.data)%4))
        self.g["buffers"] = [{"byteLength":len(self.data)}]
        header = json.dumps(self.g,separators=(",",":")).encode()
        header += b" " * (-len(header)%4)
        raw = struct.pack("<4sIII4s",b"glTF",2,28+len(header)+len(self.data),len(header),b"JSON")
        (OUT/f"Akitsu_{self.role}.glb").write_bytes(raw+header+struct.pack("<I4s",len(self.data),b"BIN\0")+self.data)


def dress(role):
    f = Figure(role)
    warrior, porter = role == "Samurai", role == "Porter"
    head, chest, hip, spine = "head","chest","hips","spine"
    cloth = "red" if warrior else "indigo" if porter else "linen"
    def ring(mat,y,rx,rz,bone,thick=.015):
        f.garment(mat,[(y,rx,rz,bone),(y+thick,rx,rz,bone)])
    f.garment(cloth,[(.40,.28,.15,hip),(.62,.23,.14,spine),(.83,.21,.145,[(spine,.5),(chest,.5)]),
                      (1.05,.265,.15,chest),(1.15,.22,.13,chest),(1.21,.10,.095,chest)],folds=.028)
    f.garment("skin", [(1.135,.080,.070,chest),(1.24,.075,.069,[(head,.5),(chest,.5)]),
                       (1.335,.080,.082,head)])
    f.garment("skin",[(1.29,.058,.08,head),(1.32,.095,.105,head),(1.39,.135,.128,head),
                       (1.48,.151,.146,head),(1.57,.148,.143,head),(1.63,.125,.114,head),(1.66,.045,.055,head)],z=.015)
    f.oval("skin",head,(0,1.431,.149),(.027,.048,.036))
    f.oval("lips",head,(0,1.373,.136),(.043,.008,.009))
    f.oval("hair",head,(0,1.58,-.016),(.153,.113,.146))
    if porter:
        f.oval("hair",head,(0,1.665,-.085),(.073,.064,.065))
    for sign,side in [(1,"l"),(-1,"r")]:
        f.oval("skin",head,(sign*.145,1.455,0),(.027,.043,.025))
        f.oval("eye",head,(sign*.065,1.478,.147),(.026,.009,.008))
        f.tube("hair",[(sign*.034,1.497,.151,.006,head),(sign*.065,1.506,.145,.008,head),(sign*.101,1.503,.125,.003,head)])
        arm,elbow,wrist,hand = [b+"."+side for b in ("upperarm","lowerarm","wrist","hand")]
        f.tube(cloth,[(sign*.16,1.11,0,.09,chest),(sign*.259,1.107,0,.119,arm),
                      (sign*.42,1.10,-.012,.103,[(arm,.7),(elbow,.3)]),(sign*.52,1.105,-.01,.10,elbow)])
        f.tube("iron" if warrior else "skin",[(sign*.49,1.106,-.014,.068,elbow),(sign*.57,1.105,-.012,.073,elbow),
                     (sign*.71,1.106,0,.047,wrist),(sign*.765,1.106,0,.04,hand)])
        f.oval("skin",hand,(sign*.798,1.095,.004),(.082,.052,.042))
        f.oval("skin",hand,(sign*.788,1.077,.041),(.045,.023,.024))
        thigh,knee,ankle = [b+"."+side for b in ("upperleg","lowerleg","foot")]
        f.garment("indigo",[(.23,.082,.092,knee),(.29,.12,.116,[(knee,.6),(thigh,.4)]),
                  (.40,.131,.132,thigh),(.54,.13,.14,thigh),(.60,.102,.116,[(hip,.5),(thigh,.5)])],x=sign*.15,folds=.055)
        f.garment("boots" if warrior else "linen",[(.08,.065,.066,ankle),(.15,.076,.078,knee),(.245,.081,.088,knee)],x=sign*.17)
        f.oval("boots",ankle,(sign*.17,.078,.055),(.079,.059,.145))
        for y in (.17,.203):
            f.garment("obi",[(y,.08,.083,knee),(y+.009,.08,.083,knee)],x=sign*.17)
        if warrior:
            for y in (1.04,1.092,1.143):
                f.garment("iron",[(y,.122,.165,arm),(y+.05,.105,.153,arm)],x=sign*.286)
        if not warrior:
            for offset in (.43,.465):
                f.tube("obi" if not porter else "linen",[(sign*offset,1.105,-.012,.103,elbow),
                      (sign*(offset+.009),1.105,-.012,.103,elbow)])
        # The under-collar ends where the overlapping outer lapel crosses it.
        f.tube("gold" if warrior else "indigo" if not porter else "linen",
               [(sign*.073,1.205,.083,.019,chest),(sign*.097,1.11,.134,.019,chest),
                (sign*.035,1.00,.151,.021,chest),(-sign*.09,.83,.146,.016,spine) if sign==1 else (.001,.945,.155,.008,chest)])
    ring("Realm Cloth" if warrior else "obi",.70,.237,.156,spine,.108)
    if warrior:
        for y in (.48,.55,.62,.82,.91,1.0):
            bone = hip if y<.7 else chest
            rx=.32 if y<.7 else .275
            f.garment("iron",[(y,rx,.191,bone),(y+.084,rx-.01,.179,bone)],folds=.025)
            ring("red",y+.011,rx,.193,bone,.009)
        f.garment("iron",[(1.51,.258,.222,head),(1.555,.226,.206,head),(1.59,.196,.18,head),
                          (1.67,.172,.159,head),(1.745,.12,.117,head),(1.78,.014,.014,head)])
        ring("gold",1.551,.237,.21,head,.011)
        for s in (-1,1):
            f.tube("gold",[(0,1.63,.17,.021,head),(s*.083,1.65,.168,.025,head),
                         (s*.146,1.71,.142,.022,head),(s*.196,1.81,.111,.014,head),(s*.208,1.855,.092,.002,head)])
        f.tube("boots",[(.22,.61,-.16,.034,hip),(.31,.83,.01,.032,hip),(.355,.92,.073,.025,hip)])
        f.tube("basket",[(.12,.66,-.25,.018,chest),(.12,1.99,-.25,.018,chest)])
        # Back banner has a curved edge and raised roundel.
        rows=[[(.12, y,-.254),(.27,y,-.28),(.42,y-.018,-.26),(.42,y-.018,-.254),(.27,y,-.274),(.12,y,-.248)] for y in (1.51,1.73,1.98)]
        f.surface("Realm Cloth",rows,[chest]*3)
        f.oval("red",chest,(.277,1.824,-.276),(.064,.064,.01))
    elif porter:
        for i in range(18):
            a = TAU*i/18
            f.tube("straw",[(.16*math.cos(a),.69,-.248+.123*math.sin(a),.005,chest),
                            (.221*math.cos(a),1.20,-.248+.169*math.sin(a),.006,chest)],sides=6)
        ring("linen",1.54,.152,.161,head,.038)
        f.garment("basket",[(.67,.157,.111,chest),(.73,.179,.145,chest),(1.12,.225,.17,chest),
                          (1.20,.216,.168,chest)],z=-.248,folds=.023)
        for i in range(8):
            y=.73+i*.063
            f.garment("straw",[(y,.184+i*.006,.147+i*.004,chest),(y+.013,.184+i*.006,.147+i*.004,chest)],z=-.248)
        for s in (-1,1):
            f.tube("straw",[(s*.143,.76,.135,.015,spine),(s*.19,1.07,.12,.022,chest),
                        (s*.17,1.18,0,.021,chest),(s*.14,1.08,-.22,.02,chest)])
    else:
        # Short-handled sickle, with its blade turning inward.
        grip = "hand.r"
        f.tube("basket",[(-.80,1.1,-.07,.016,grip),(-.80,1.1,.22,.016,grip)])
        f.tube("steel",[(-.80,1.1,.215,.025,grip),(-.84,1.1,.267,.022,grip),
                         (-.89,1.1,.276,.012,grip),(-.94,1.1,.253,.002,grip)])
        f.garment("straw",[(1.53,.316,.303,head),(1.552,.322,.308,head),(1.619,.223,.216,head),
                           (1.704,.104,.10,head),(1.733,.016,.016,head)])
        for y,r in [(1.562,.305),(1.596,.257),(1.64,.196),(1.677,.144)]:
            ring("basket",y,r,r*.96,head,.004)
    f.write()


for name in ("Farmer","Porter","Samurai"):
    dress(name)
