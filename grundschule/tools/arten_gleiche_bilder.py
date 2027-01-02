#!/usr/bin/env python3
"""Findet Bilder, die in mehreren Artenbüchern stehen (die Kosmos-Führer teilen sich viele Zeichnungen und Fotos), damit ein
gemeinsamer Steckbrief sie nur einmal zeigt. Schreibt inhalte/arten/gleiche-bilder.md im privaten Repo: je Zeile dieselben Bilder.
Nach jedem neuen Buch laufen lassen, danach neu bauen. Aufruf: python3 tools/arten_gleiche_bilder.py <privates Repo>"""
import json, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageOps

P = Path(sys.argv[1]); G = P / "dateien" / "grundschule"
ARTEN = [(p.stem, json.loads(p.read_text(encoding="utf-8"))["arten"]) for p in sorted((G / "daten" / "arten").glob("*.json")) if p.stem != "tpw"]
kurz = lambda s: " ".join(s.lower().replace("×", "").split()[:2])
merk = {}
STRENG = {"wsm", "wtp"}   # eigene Fotos und Zeichnungen: ähnliche Falter in gleicher Haltung sind hier nicht dasselbe Bild


def bild(src):
    if src not in merk:
        i = Image.open(G / src if (G / src).exists() else Path(__file__).resolve().parent.parent / src).convert("RGBA"); rand = i.getchannel("A").point(lambda v: 255 if v > 40 else 0).getbbox()
        i = i.crop(rand) if rand else i
        w = Image.new("RGBA", i.size, "white"); w.alpha_composite(i); g = w.convert("L").resize((24, 24), Image.LANCZOS)
        x = [np.asarray(y, float).ravel() for y in (g, ImageOps.mirror(g))]
        merk[src] = [(y - y.mean()) / (np.linalg.norm(y - y.mean()) + 1e-9) for y in x], i.size[0] / i.size[1]
    return merk[src]


gruppen, knapp = [], []
for n, (w, arten) in enumerate(ARTEN):
    for v, andere in ARTEN[n + 1:]:
        nach = {}
        for b in andere:
            for k in [kurz(b["latein"]), *[x.lower() for x in [b["name"], *b["alias"]]]]: k and nach.setdefault(k, b)   # Steine und Sterne haben keinen lateinischen Namen
        for a in arten:
            b = nach.get(kurz(a["latein"])) or nach.get(a["name"].lower())
            for p in a["bilder"] if b else []:
                for q in b["bilder"]:
                    (s, r), (t, u) = bild(p["src"]), bild(q["src"]); wert = max(float(s[0] @ t[0]), float(s[0] @ t[1]))
                    if not .85 < r / u < 1.15: continue
                    if .5 < wert < .8: knapp.append((round(wert, 2), p["src"], q["src"]))
                    if wert < .8 and {w, v} & STRENG: continue
                    if wert < (.52 if p["src"].split("/")[-1] == q["src"].split("/")[-1] else .64): continue
                    da = [g for g in gruppen if p["src"] in g or q["src"] in g]; neu = {p["src"], q["src"]}.union(*da)
                    gruppen = [g for g in gruppen if g not in da] + [neu]
ziel = P / "quellen" / "grundschule" / "inhalte" / "arten" / "gleiche-bilder.md"
ziel.write_text("".join(sorted(" = ".join(sorted(x.removeprefix("bilder/") for x in g)) + "\n" for g in gruppen)), encoding="utf-8")
print(len(gruppen), "Bilder in mehreren Büchern. Knappe Fälle bitte ansehen:", *sorted(knapp, reverse=True), sep="\n")
