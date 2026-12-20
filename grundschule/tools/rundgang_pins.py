#!/usr/bin/env python3
"""Rundgang: Nummernkreise so setzen, dass sie nichts Wichtiges verdecken.

Jeder Punkt im Rundgang zeigt auf eine Stelle im Screenshot. Der Nummernkreis
wird direkt an diese Stelle gesetzt, wenn dort Platz ist, sonst knapp daneben
auf eine freie Fläche (bevorzugt oben rechts, wie ein Abzeichen).

Ergebnis: Zeile `const PL={...};` in rundgang/index.html (Kreis-Mittelpunkte in
Bildpixeln). Nach neuen Screenshots oder geänderten Punkten neu laufen lassen:

    python3 -m http.server 8765   (im Repo-Hauptordner)
    python3 grundschule/tools/rundgang_pins.py
"""
import json, math, re, sys
from pathlib import Path
import cv2
import numpy as np
from playwright.sync_api import sync_playwright

RG = Path(__file__).resolve().parent.parent / "rundgang"
URL = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8765/grundschule/rundgang/index.html"
D = {"desk": 21, "handy": 40}      # Kreisdurchmesser in Bildpixeln (inkl. kleinem Abstand)
RMAX = {"desk": 42, "handy": 80}   # weiter weg darf der Kreis nicht wandern

with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page()
    pg.goto(URL)
    src = (RG / "index.html").read_text()
    a = src.index("const ST=[") + len("const ST="); e = src.index("\n];", a) + 2
    ST = pg.evaluate("(()=>{const ST=" + src[a:e] + ";return ST.map(s=>({id:s.id,img:s.img,handy:s.handy||null,p:s.p}))})()")
    b.close()


def busy(path):
    g = cv2.imread(str(path), cv2.IMREAD_GRAYSCALE)
    gx = cv2.Sobel(g, cv2.CV_16S, 1, 0); gy = cv2.Sobel(g, cv2.CV_16S, 0, 1)
    m = ((np.abs(gx) + np.abs(gy)) > 14).astype(np.uint8)
    return cv2.dilate(m, np.ones((5, 5), np.uint8)), g.shape


def place(mask, shape, targets, d, rmax):
    h, w = shape
    r = d / 2
    integ = cv2.integral(mask)
    out = []
    angles = [-45, -60, -30, -75, -15, -90, 0, 30, -120, 60, 180, -150, 90, 150, 120, -105]
    for tx, ty in targets:
        best = None
        for rad in range(0, rmax + 1, 2):
            frei = None
            for a in (angles if rad else [0]):
                cx = tx + rad * math.cos(math.radians(a)); cy = ty + rad * math.sin(math.radians(a))
                if cx - r < 2 or cy - r < 2 or cx + r > w - 2 or cy + r > h - 2:
                    continue
                if any(math.hypot(cx - ox, cy - oy) < d + 2 for ox, oy in out):
                    continue
                q = r + d * 0.3
                x0, y0, x1, y1 = max(0, int(cx - q)), max(0, int(cy - q)), min(w, int(cx + q)), min(h, int(cy + q))
                cost = integ[y1, x1] - integ[y0, x1] - integ[y1, x0] + integ[y0, x0]
                if cost == 0:
                    frei = (0, cx, cy); break
                score = cost * 4 + rad
                if best is None or score < best[0]:
                    best = (score, cx, cy)
            if frei:
                best = frei; break
        if best is None:
            best = (0, tx, ty)
        out.append((round(best[1]), round(best[2])))
    return out


PL = {}
for s in ST:
    if s["handy"]:
        res = []
        for k, name in enumerate(s["handy"]):
            mask, shape = busy(RG / "b" / f"{name}.webp")
            h, w = shape
            idx = [j for j, q in enumerate(s["p"]) if q[0] == k]
            tg = [(s["p"][j][1] / 100 * w, s["p"][j][2] / 100 * h) for j in idx]
            for j, (x, y) in zip(idx, place(mask, shape, tg, D["handy"], RMAX["handy"])):
                res.append((j, [round(x / w * 100, 2), round(y / h * 100, 2)]))
        PL[s["id"]] = [v for _, v in sorted(res)]
    else:
        mask, shape = busy(RG / "b" / f"{s['img']}.webp")
        PL[s["id"]] = [list(v) for v in place(mask, shape, [(q[0], q[1]) for q in s["p"]], D["desk"], RMAX["desk"])]

html = (RG / "index.html").read_text()
zeile = "const PL=" + json.dumps(PL, separators=(",", ":")) + ";"
html, n = re.subn(r"^const PL=.*;$", zeile, html, flags=re.M)
if not n:
    html = html.replace("const IMG={w:1440,h:900};", "const IMG={w:1440,h:900};\n" + zeile, 1)
(RG / "index.html").write_text(html)
print("Punkte gesetzt:", sum(len(v) for v in PL.values()))
