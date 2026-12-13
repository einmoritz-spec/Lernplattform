#!/usr/bin/env python3
"""Wandelt PNG/JPG unter grundschule/bilder in WebP um und passt alle Verweise an.

Aufruf (aus dem Ordner grundschule):  python3 tools/webp.py [Pfad …]
Ohne Pfad werden alle PNG/JPG unter bilder/ umgewandelt.

Pro Bild wird verlustfrei und verlustbehaftet kodiert und die kleinere Fassung
genommen, die die Qualitätsgrenze erfüllt (PSNR, auf Weiß gerechnet).
Original-PDFs werden nie angefasst. Die alten PNG/JPG werden gelöscht
(sie bleiben in der Git-Historie erhalten).
"""
import io, math, re, sys
from pathlib import Path
from PIL import Image, ImageChops, ImageStat

WURZEL = Path(__file__).resolve().parent.parent
BILDER = WURZEL / "bilder"
TEXTE = ["daten", "inhalte", "js", "css", "index.html", "tools", "plan"]
GRENZE = 42.0          # dB, darunter gilt ein Bild als sichtbar verändert
GRENZE_MATERIAL = 45.0  # Originalseiten aus Materialbänden strenger


def flach(im):
    im = im.convert("RGBA")
    weiss = Image.new("RGBA", im.size, (255, 255, 255, 255))
    return Image.alpha_composite(weiss, im).convert("RGB")


def psnr(a, b):
    d = ImageStat.Stat(ImageChops.difference(flach(a), flach(b))).rms
    mse = sum(x * x for x in d) / 3
    return 99.0 if mse == 0 else 20 * math.log10(255 / math.sqrt(mse))


def kodiere(im, **opt):
    buf = io.BytesIO()
    im.save(buf, "WEBP", method=6, **opt)
    return buf.getvalue()


def wandle(pfad):
    im = Image.open(pfad)
    im.load()
    if im.mode not in ("RGB", "RGBA"):
        im = im.convert("RGBA" if "transparency" in im.info or im.mode in ("LA", "PA", "P") else "RGB")
    grenze = GRENZE_MATERIAL if "material" in pfad.parts else GRENZE
    verlustfrei = kodiere(im, lossless=True, quality=100)
    beste, art = verlustfrei, "verlustfrei"
    for q in (88, 92, 95):
        daten = kodiere(im, quality=q, alpha_quality=100)
        if psnr(im, Image.open(io.BytesIO(daten))) >= grenze:
            if len(daten) < len(beste) * 0.9:
                beste, art = daten, f"q{q}"
            break
    ziel = pfad.with_suffix(".webp")
    ziel.write_bytes(beste)
    alt = pfad.stat().st_size
    pfad.unlink()
    return ziel, alt, len(beste), art


def verweise_anpassen(namen):
    """Ersetzt bilder/…/name.png bzw. name.png (nur umgewandelte Dateien) und
    feste Endungen in JS-Ordnerbausteinen."""
    muster = re.compile(r"(?<![\w-])(" + "|".join(re.escape(n) for n in sorted(namen, key=len, reverse=True)) + r")\.(png|jpe?g)\b")
    geaendert = []
    for t in TEXTE:
        basis = WURZEL / t
        dateien = [basis] if basis.is_file() else [p for p in basis.rglob("*") if p.suffix in (".json", ".md", ".js", ".css", ".html", ".py")]
        for d in dateien:
            if d.name == "webp.py":
                continue
            s = d.read_text(encoding="utf-8")
            n = muster.sub(lambda m: m.group(1) + ".webp", s)
            if n != s:
                d.write_text(n, encoding="utf-8")
                geaendert.append(d.relative_to(WURZEL))
    return geaendert


def main():
    ziele = [Path(a).resolve() for a in sys.argv[1:]] or sorted(p for p in BILDER.rglob("*") if p.suffix.lower() in (".png", ".jpg", ".jpeg"))
    vorher = nachher = 0
    namen = set()
    for p in ziele:
        if p.with_suffix(".webp").exists():
            print("übersprungen, WebP existiert schon:", p.relative_to(WURZEL)); continue
        ziel, a, b, art = wandle(p)
        vorher += a; nachher += b
        namen.add(p.stem)
        print(f"{p.relative_to(WURZEL)}: {a/1024:.0f} → {b/1024:.0f} KB ({art})")
    for d in verweise_anpassen(namen):
        print("Verweise angepasst:", d)
    print(f"Gesamt: {vorher/2**20:.1f} MB → {nachher/2**20:.1f} MB")


if __name__ == "__main__":
    main()
