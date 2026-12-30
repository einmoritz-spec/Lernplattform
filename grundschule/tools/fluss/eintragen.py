"""Trägt format.json in js/szene-grund.js ein (Wert zwischen /*FORMAT*/ und /**/) und zählt STAND hoch, damit Browser die neuen Bilder holen"""
import json, re, os
H = os.path.dirname(os.path.abspath(__file__)); P = os.path.join(H, "../../js/szene-grund.js"); F = json.load(open(os.path.join(H, "format.json"))); s = open(P).read()
F = {k: {a: v[a] for a in ("W", "H", "m", "wl", "yh", "L", "R", "steine")} for k, v in F.items()}
s = re.sub(r"/\*FORMAT\*/.*?/\*\*/", lambda _: "/*FORMAT*/" + json.dumps(F, separators=(",", ":")) + "/**/", s, count=1); s = re.sub(r"const STAND = (\d+)", lambda m: f"const STAND = {int(m[1]) + 1}", s, count=1); open(P, "w").write(s)
