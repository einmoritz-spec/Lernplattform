#!/usr/bin/env python3
"""Rasterbild aus einem PDF holen: Weißrand abschneiden, als WebP speichern.

Aufruf:  bild_holen.py <pdf> <seite> <nr-auf-der-seite> <ziel.webp relativ zu grundschule/bilder/>  [Name2 …]
  nr-auf-der-seite zählt ab 0 in der Reihenfolge von `pdfimages -list -f S -l S`.
  Mehrere Aufträge: Datei mit Zeilen „pdf seite nr ziel“ via  bild_holen.py --liste datei.txt
Vorher sichten: `pdfimages -list -f S -l S buch.pdf`, Kontaktbogen mit PIL (siehe plan/FACHBUCH_VORGEHEN.md).
Keine Bildunterschriften, keine Personenfotos.
"""
import subprocess, sys, tempfile, glob
from pathlib import Path
from PIL import Image, ImageChops

R = Path(__file__).resolve().parent.parent.parent / "bilder"


def trimmen(im, rand=6):
    bg = Image.new(im.mode, im.size, (255, 255, 255, 255) if im.mode == "RGBA" else (255, 255, 255))
    diff = ImageChops.difference(im, bg).convert("L").point(lambda v: 255 if v > 14 else 0)
    box = diff.getbbox()
    if not box:
        return im
    l, o, r, u = box
    return im.crop((max(0, l - rand), max(0, o - rand), min(im.width, r + rand), min(im.height, u + rand)))


def holen(pdf, seite, nr, ziel):
    with tempfile.TemporaryDirectory() as td:
        subprocess.run(["pdfimages", "-png", "-p", "-f", str(seite), "-l", str(seite), str(pdf), td + "/x"], check=True)
        dateien = sorted(glob.glob(td + "/x-*.png"))
        im = Image.open(dateien[int(nr)]).convert("RGB")
    im = trimmen(im)
    out = R / ziel
    out.parent.mkdir(parents=True, exist_ok=True)
    im.save(out, "WEBP", quality=90, method=6)
    print(ziel, im.size)


if __name__ == "__main__":
    if sys.argv[1] == "--liste":
        for z in Path(sys.argv[2]).read_text().splitlines():
            if z.strip() and not z.startswith("#"):
                p, s, n, t = z.split(); holen(p, s, n, t)
    else:
        holen(*sys.argv[1:5])
