#!/usr/bin/env python3
"""Vergleichsfotos und Modell nebeneinander. Fotos nie ins Repo oder in die App legen, nur nach /tmp oder in die Projektdateien.
  python3 fotos.py tafel ziel.jpg foto ...            alle Fotos auf eine beschriftete Tafel
  python3 fotos.py kopf ziel.jpg foto x y r           Ausschnitt um x, y mit halber Breite r, Angaben als Anteil der Bildbreite (0 bis 1)
  python3 fotos.py neben ziel.jpg foto ... -- bild ... oben die Fotos, darunter die Modellbilder"""
import os, sys
from PIL import Image, ImageDraw, ImageOps


def lies(f):
    return ImageOps.exif_transpose(Image.open(f)).convert("RGB")


def main():
    if len(sys.argv) < 4 or sys.argv[1] not in ("tafel", "kopf", "neben"):
        sys.exit(__doc__)
    art, ziel, rest = sys.argv[1], sys.argv[2], sys.argv[3:]
    if art == "tafel":
        s, z = 300, (len(rest) + 5) // 6
        t = Image.new("RGB", (6 * s, z * s))
        d = ImageDraw.Draw(t)
        for i, f in enumerate(rest):
            x, y = i % 6 * s, i // 6 * s
            t.paste(ImageOps.contain(lies(f), (s - 4, s - 4)), (x, y))
            d.text((x + 4, y + 4), os.path.basename(f)[:24], fill="red")
    elif art == "kopf":
        b = lies(rest[0])
        x, y, r = (float(a) * b.width for a in rest[1:4])
        t = b.crop(tuple(round(a) for a in (x - r, y - r, x + r, y + r))).resize((900, 900), Image.LANCZOS)
    else:
        k = rest.index("--")
        reihen, s = (rest[:k], rest[k + 1:]), 700
        t = Image.new("RGB", (max(map(len, reihen)) * (s + 15) - 15, 2 * s + 15), "white")
        for j, l in enumerate(reihen):
            for i, f in enumerate(l):
                t.paste(ImageOps.fit(lies(f), (s, s)), (i * (s + 15), j * (s + 15)))
    t.save(ziel, quality=90)


main()
