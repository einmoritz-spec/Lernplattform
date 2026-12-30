"""Plätze am Fluss: rechnet zu [u, Entfernung] die Höhe des Bodens und schreibt js/fluss-orte.js. python3 orte.py
Lage [u, Y]: u Bildanteil 0 links bis 1 rechts, Y Meter vom Auge. Nach Änderungen an boden() in szene.py oder format.json neu laufen lassen."""
import os, re, json, sys
H = os.path.dirname(os.path.abspath(__file__)); Q = open(os.path.join(H, "szene.py")).read(); B = Q[Q.index("ss = lambda a, b, x"):Q.index("def am_land")]; A = Q[Q.index("X_ = lambda u, Y"):Q.index("ss = lambda a, b, x")]
import numpy as np
F = json.load(open(os.path.join(H, "format.json")))
def hoehe(fo):
    K = F[fo]; g = dict(np=np, K=K, W=K["W"], f=K["m"] * 3.); exec(A + B, g); return lambda u, Y: float(g["boden"](g["X_"](u, Y), Y))
# Pflanzen: Art: [[u, Y, Größe], …]. ort "unter" steht am Grund, "flach" im Flachwasser, sonst am Ufer
PF = {
 "bachbunge": [[.196, 3.5, .7], [.215, 4.5, 1.1]], "brunnenkresse": [[.222, 3.9, 1]], "igelkolben": [[.200, 5.0, 1]],
 "milzkraut": [[.125, 2.95, .85], [.085, 2.75, .85], [.945, 2.9, 1]], "bachnelkenwurz": [[.125, 3.25, 1], [.945, 3.35, 1]], "wasserminze": [[.176, 3.75, .8], [.905, 3.45, .85]], "segge": [[.150, 4.9, 1], [.935, 4.5, 1]], "pestwurz": [[.050, 4.9, .8], [.118, 5.6, .9]],
 "maedesuess": [[.055, 5.4, 1], [.965, 4.9, .95]], "rohrglanzgras": [[.105, 6.2, 1], [.945, 6.0, 1]], "gilbweiderich": [[.145, 7.6, 1], [.985, 5.4, 1]], "wasserdost": [[.085, 6.8, 1], [.955, 6.8, 1]], "kohldistel": [[.030, 5.0, .95], [.925, 7.6, 1]],
 "wasserhahnenfuss": [[.655, 3.75, .9], [.585, 4.5, .9]], "wasserstern": [[.245, 3.12, 1], [.225, 3.5, 1]], "quellmoos": [[.365, 3.15, .9], [.54, 3.2, 1]] }
aus = {fo: {id: [[u, Y, round(hoehe(fo)(u, Y), 3), g] for u, Y, g in L] for id, L in PF.items()} for fo in F}
# Höhe des Bodens in cm als Gitter, danach laufen Säugetiere und Vögel (js/szene-fluss-orte.js)
GY = [2.4, 2.7, 3, 3.3, 3.6, 4, 4.5, 5, 5.5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 16, 18, 21]; GU = [round(-.05 + i * .02, 3) for i in range(56)]
grund = {}
for fo in F:
    h = hoehe(fo); grund[fo] = [[max(-99, min(400, round(h(u, Y) * 100))) for u in GU] for Y in GY]
open(os.path.join(H, "../../js/fluss-orte.js"), "w").write("/* Plätze am Fluss, geschrieben von tools/fluss/orte.py: je Format und Art [u, Entfernung in m, Höhe über dem Wasser in m, Größe] */\nwindow.FlussOrte = " + json.dumps({"pflanzen": aus, "gy": GY, "u0": GU[0], "du": .02, "grund": grund}, separators=(",", ":")) + ";\n")
for id in PF: print(id, [q[2] for q in aus["breit"][id]], [q[2] for q in aus["hoch"][id]])
