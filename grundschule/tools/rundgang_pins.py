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
RMAX = {"desk": 70, "handy": 120}   # weiter weg darf der Kreis nicht wandern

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
    m = ((np.abs(gx) + np.abs(gy)) > 10).astype(np.uint8)
    return cv2.dilate(m, np.ones((5, 5), np.uint8)), g.shape


def gruppen(targets, d):
    """Punkte, die nebeneinander (Reihe) oder untereinander (Spalte) liegen."""
    n = len(targets); frei = set(range(n)); out = []
    for achse in ("reihe", "spalte"):
        idx = sorted(frei, key=lambda i: (targets[i][0], targets[i][1]) if achse == "reihe" else (targets[i][1], targets[i][0]))
        for i in idx:
            if i not in frei:
                continue
            g = [i]
            for j in idx:
                if j in frei and j not in g:
                    tx, ty = targets[g[-1]]; ux, uy = targets[j]
                    if achse == "reihe" and abs(uy - ty) <= d * 0.6 and 0 < ux - tx <= d * 5.5:
                        g.append(j)
                    if achse == "spalte" and abs(ux - tx) <= d * 0.6 and 0 < uy - ty <= d * 4:
                        g.append(j)
            if len(g) >= 2:
                out.append((achse, g)); frei -= set(g)
    return out, sorted(frei)


def place(mask, shape, targets, d, rmax):
    h, w = shape
    r = d / 2
    integ = cv2.integral(mask)
    pos = [None] * len(targets)

    def kosten(cx, cy, andere, rand=0.3):
        if cx - r < 2 or cy - r < 2 or cx + r > w - 2 or cy + r > h - 2:
            return None
        if any(math.hypot(cx - ox, cy - oy) < d + 2 for ox, oy in andere):
            return None
        q = r + d * rand
        x0, y0, x1, y1 = max(0, int(cx - q)), max(0, int(cy - q)), min(w, int(cx + q)), min(h, int(cy + q))
        return integ[y1, x1] - integ[y0, x1] - integ[y1, x0] + integ[y0, x0]

    def gesetzt():
        return [p for p in pos if p]

    # gemeinsame Richtungen: Reihen bevorzugt darunter/darüber, Spalten rechts/links
    RICHT = {"reihe": [90, -90, 45, -45, 135, -135, 0, 180], "spalte": [0, 180, -45, 45, -135, 135, -90, 90],
             "einzeln": [0, 90, -90, 180, -45, 45, -135, 135]}
    grp, einzeln = gruppen(targets, d)
    auftraege = [(a, g) for a, g in grp] + [("einzeln", [i]) for i in einzeln]
    for art, g in auftraege:
        best = None; fertig = False
        # Gruppen zuerst nur gerade darunter/daneben versuchen, erst dann schräg
        durchgaenge = [(RICHT[art][:2], 0.3), (RICHT[art][:2], 0.12), (RICHT[art], 0.3)] if art != "einzeln" else [(RICHT[art][:4], 0.3), (RICHT[art], 0.3)]
        for rad, richt, rand in ((rad, richt, rand) for richt, rand in durchgaenge for rad in range(0, rmax + 1, 2)):
            for a in (richt if rad else [0]):
                dx = rad * math.cos(math.radians(a)); dy = rad * math.sin(math.radians(a))
                summe = 0; neu = []
                for i in g:
                    c = kosten(targets[i][0] + dx, targets[i][1] + dy, gesetzt() + neu, rand)
                    if c is None:
                        summe = None; break
                    summe += c; neu.append((targets[i][0] + dx, targets[i][1] + dy))
                if summe is None:
                    continue
                if summe == 0:
                    best = (0, dx, dy); fertig = True; break
                score = summe * 4 / len(g) + rad
                if best is None or score < best[0]:
                    best = (score, dx, dy)
            if fertig:
                break
        if best is None:  # Gruppe passt nirgends gemeinsam: einzeln setzen
            if len(g) > 1:
                auftraege.extend(("einzeln", [i]) for i in g)
                continue
            best = (0, 0, 0)
        for i in g:
            pos[i] = (round(targets[i][0] + best[1]), round(targets[i][1] + best[2]))
    return pos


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
