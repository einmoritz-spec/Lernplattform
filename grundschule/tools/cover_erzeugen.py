#!/usr/bin/env python3
"""Titelseiten der Zeitschriftenhefte für den Zeitschriften-Start.

Liest S. 1 jeder Heft-PDF (privates Repo „lernplattform-privat“) und schreibt
  bilder/zeitschriften/cover/<heft>.webp   Titelseite, 760 px hoch
  bilder/zeitschriften/cover/streifen.webp alle Titelseiten klein nebeneinander (Leiste auf Handy/Tablet)
  daten/cover.json                         {heft: {h: Farbe hell, d: Farbe dunkel, s: 1 = dunkle Schrift auf h, b: 1 = Bild da}}
Die Farben kommen aus der Titelseite. Reihenfolge in cover.json = Reihenfolge im Streifen.

Aufruf (im Ordner grundschule/), nach neuen Heften in daten/zeitschriften.json:
  python3 tools/cover_erzeugen.py                  nur fehlende Titelseiten holen, Rest neu zusammensetzen
  python3 tools/cover_erzeugen.py gm-73=titel.jpg  Titelseite aus einem eigenen Bild nehmen
Danach: python3 tools/vorschau_erzeugen.py
"""
import json, math, os, subprocess, sys, tempfile
from PIL import Image

WURZEL = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
ZIEL = os.path.join(WURZEL, "bilder", "zeitschriften", "cover")
QUELLE = os.path.join(os.environ.get("LP_HEFTE") or os.path.join(WURZEL, "..", "..", "lernplattform-privat"), "dateien", "grundschule")   # privates Repo
HOCH, KLEIN = 760, (68, 96)
OHNE_TITELSEITE = {"gm-73"}          # PDF beginnt erst mit dem Inhaltsverzeichnis
ABDECKEN = {"gd-92": (.41, 0, .59, .03)}   # digitaler Reiter „Inhaltsverzeichnis“ auf dem weißen Kopf
ERSATZ = {"gm": (.5, .17, 262), "gd": (.5, .17, 30), "gs": (.5, .12, 155), "fm": (.5, .15, 300), "gsm": (.5, .12, 70), "pg": (.5, .03, 250), "kk": (.55, .15, 355), "htw": (.5, .09, 75), "gsz": (.5, .12, 190), "bp": (.5, .12, 330)}


def oklch(rgb):
    r, g, b = [(c / 255 / 12.92 if c / 255 <= .04045 else ((c / 255 + .055) / 1.055) ** 2.4) for c in rgb]
    l = (.4122214708 * r + .5363325363 * g + .0514459929 * b) ** (1 / 3)
    m = (.2119034982 * r + .6806995451 * g + .1073969566 * b) ** (1 / 3)
    s = (.0883024619 * r + .2817188376 * g + .6299787005 * b) ** (1 / 3)
    a = 1.9779984951 * l - 2.428592205 * m + .4505937099 * s
    bb = .0259040371 * l + .7827717662 * m - .808675766 * s
    return .2104542553 * l + .793617785 * m - .0040720468 * s, math.hypot(a, bb), math.atan2(bb, a)


def hexfarbe(L, C, h):
    """OKLCH → #rrggbb; Sättigung sinkt, bis die Farbe darstellbar ist."""
    while True:
        a, b = C * math.cos(h), C * math.sin(h)
        l, m, s = (L + .3963377774 * a + .2158037573 * b) ** 3, (L - .1055613458 * a - .0638541728 * b) ** 3, (L - .0894841775 * a - 1.291485548 * b) ** 3
        rgb = (4.0767416621 * l - 3.3077115913 * m + .2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - .3413193965 * s, -.0041960863 * l - .7034186147 * m + 1.707614701 * s)
        if C <= 0 or all(-.0005 <= c <= 1.0005 for c in rgb):
            f = lambda c: round(255 * (12.92 * c if c <= .0031308 else 1.055 * c ** (1 / 2.4) - .055))
            return "#%02x%02x%02x" % tuple(f(min(1, max(0, c))) for c in rgb)
        C -= .004


def hauptfarbe(im):
    """Kräftigste große Farbe im Bildteil der Titelseite (ohne Kopf und Fußleiste)."""
    w, h = im.size
    klein = im.crop((int(w * .04), int(h * .24), int(w * .96), int(h * .84))).resize((90, 90)).quantize(12).convert("RGB")
    beste, wert = None, 0
    for n, rgb in klein.getcolors(9999):
        L, C, hu = oklch(rgb)
        if .18 <= L <= .96 and (n / 8100) ** .6 * (C + .015) > wert:
            beste, wert = (L, C, hu), (n / 8100) ** .6 * (C + .015)
    return beste


def farben(L, C, h):
    dunkel = hexfarbe(min(max(L, .3), .37), min(C, .09), h)
    if L > .74:
        return {"h": hexfarbe(max(L, .86), min(C, .11), h), "d": dunkel, "s": 1}
    return {"h": hexfarbe(min(max(L, .34), .45), min(C, .13), h), "d": dunkel, "s": 0}


def holen(heft, ziel):
    with tempfile.TemporaryDirectory() as t:
        pdf = os.path.join(QUELLE, heft["pdf"])
        if heft["pdf"].startswith("material/"):   # Heft-PDF liegt nur im Speicher, hier die lokale Ablage
            pdf = os.path.join(os.environ.get("LP_MATERIAL") or os.path.join(WURZEL, "..", "..", "lernplattform-material"), heft["pdf"][9:])
            if not os.path.exists(pdf): return
        subprocess.run(["pdftoppm", "-f", "1", "-l", "1", "-scale-to-y", "1520", "-scale-to-x", "-1", "-png", "-singlefile", pdf, os.path.join(t, "s")], check=True)
        im = Image.open(os.path.join(t, "s.png")).convert("RGB")
        if heft["id"] in ABDECKEN:
            x0, y0, x1, y1 = ABDECKEN[heft["id"]]
            im.paste("#fff", (round(x0 * im.width), round(y0 * im.height), round(x1 * im.width), round(y1 * im.height)))
        speichern(im, ziel)


def speichern(im, ziel):
    im = im.convert("RGB")
    im.resize((round(im.width * HOCH / im.height), HOCH), Image.LANCZOS).save(ziel, "WEBP", quality=80, method=6)


def main():
    os.makedirs(ZIEL, exist_ok=True)
    eigene = dict(a.split("=", 1) for a in sys.argv[1:])
    hefte = json.load(open(os.path.join(WURZEL, "daten", "zeitschriften.json"), encoding="utf-8"))
    aus, streifen = {}, Image.new("RGB", (KLEIN[0] * len(hefte), KLEIN[1]), "#888")
    for i, h in enumerate(hefte):
        pfad = os.path.join(ZIEL, h["id"] + ".webp")
        if h["id"] in eigene:
            speichern(Image.open(eigene[h["id"]]), pfad)
        elif not os.path.exists(pfad) and h.get("pdf") and h["id"] not in OHNE_TITELSEITE:
            holen(h, pfad); print("neu:", h["id"])
        if os.path.exists(pfad):
            im = Image.open(pfad).convert("RGB")
            aus[h["id"]] = {**farben(*(hauptfarbe(im) or oklch((110, 120, 130)))), "b": 1}
            streifen.paste(im.resize(KLEIN, Image.LANCZOS), (i * KLEIN[0], 0))
        else:
            L, C, hu = ERSATZ[h["reihe"]]
            aus[h["id"]] = farben(L, C, math.radians(hu))
            streifen.paste(hexfarbe(L, C, math.radians(hu)), (i * KLEIN[0], 0, (i + 1) * KLEIN[0], KLEIN[1]))
            print("ohne Titelseite:", h["id"])
    streifen.save(os.path.join(ZIEL, "streifen.webp"), "WEBP", quality=78, method=6)
    with open(os.path.join(WURZEL, "daten", "cover.json"), "w", encoding="utf-8") as f:
        f.write("{\n" + ",\n".join(f'"{k}":{json.dumps(v, separators=(",", ":"))}' for k, v in aus.items()) + "\n}\n")
    print(len(aus), "Hefte")


main()
