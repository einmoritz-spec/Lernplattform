#!/usr/bin/env python3
"""Material (eine oder mehrere Seiten) als Pop-up-Blatt anlegen: WebP-Seitenbilder (zum Ansehen und Drucken), Eintrag in daten/material.json.

Aufruf (aus beliebigem Ordner):
  material_seite.py <buch-id> <nr> <pdf> <seite|von-bis|s1,s2,…> "<titel>"
Beispiele:
  material_seite.py wkk 1 literatur/bmleh/wkk.pdf 1-6 "Klammerkarten: Bäume, Tiere und Pflanzen im Wald"
  material_seite.py lkbm 1.1 /pfad/mat.pdf 24 "Wir bestimmen die Bodenart"      (Schulgarten-Materialband, Schlüssel ohne Kürzel)
Schlüssel in material.json: „<buch-id>:<nr>“ (nur für lkbm ohne Kürzel). Dateien: bilder/material/<buch-id>-<nr>.webp bzw. -<nr>-<i>.webp (kein PDF: gedruckt wird aus den Bildern).
Verweis im Thema: [[mat <buch-id>:<nr>]]
Werke aus der eigenen Literatur (pdf „buecher/…“) sind geschützt: Bilder und Eintrag landen im Repo lernplattform-privat, die öffentliche
Fassung lässt den Verweis weg (tools/bauen.py). <pdf> ist auch hier immer das Original, nie die Lesefassung.
"""
import json, os, subprocess, sys, tempfile
from pathlib import Path
from PIL import Image

R = Path(__file__).resolve().parent.parent.parent
bid, nr, pdf, seiten, titel = sys.argv[1:6]


def seitenliste(t):
    out = []
    for teil in t.split(","):
        if "-" in teil:
            a, b = teil.split("-"); out += range(int(a), int(b) + 1)
        else:
            out.append(int(teil))
    return out


pdf = Path(pdf) if Path(pdf).is_absolute() else (Path.cwd() / pdf)
pgs = seitenliste(seiten)
key = nr if bid == "lkbm" else f"{bid}:{nr}"
stem = f"{bid}-{nr}"
werk = next((b for b in json.load(open(R / "daten" / "literatur.json", encoding="utf-8")) if b["id"] == bid), {})
P = Path(os.environ.get("LP_HEFTE") or R.parent.parent / "lernplattform-privat") if str(werk.get("pdf", "")).startswith("buecher/") else None
out = (P / "dateien" / "grundschule" if P else R) / "bilder" / "material"; out.mkdir(parents=True, exist_ok=True)
bilder = []
with tempfile.TemporaryDirectory() as td:
    for i, pg in enumerate(pgs, 1):
        base = Path(td) / "s"
        subprocess.run(["pdftoppm", "-f", str(pg), "-l", str(pg), "-scale-to", "2600", "-png", "-singlefile", str(pdf), str(base)], check=True)
        name = f"{stem}.webp" if len(pgs) == 1 else f"{stem}-{i}.webp"
        Image.open(str(base) + ".png").convert("RGB").save(out / name, "WEBP", quality=88, method=6)
        bilder.append(f"bilder/material/{name}")
mp = P / "quellen" / "grundschule" / "material.json" if P else R / "daten" / "material.json"
m = json.load(open(mp, encoding="utf-8")) if mp.exists() else {}
m[key] = {"titel": titel, "bild": bilder[0]}
if len(bilder) > 1: m[key]["bilder"] = bilder
json.dump(m, open(mp, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
if P:
    print(key, "ok", len(pgs), "Seite(n), geschützt"); sys.exit()
lp = R / "daten" / "literatur.json"
l = json.load(open(lp, encoding="utf-8"))
for b in l:
    if b["id"] == bid and bid == "lkbm": b.setdefault("material", {})[nr] = pgs[0]
json.dump(l, open(lp, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
print(key, "ok", len(pgs), "Seite(n)")
