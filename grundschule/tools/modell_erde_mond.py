#!/usr/bin/env python3
"""Bilder für das 3D-Modell „Erde und Mond“ (modelle/erde-mond/bilder) aus den Originalen der NASA rechnen.
   python3 tools/modell_erde_mond.py <Ordner mit den Originalen> [--nur-sonne | --nur-kacheln]
Quellen und Dateinamen: modelle/erde-mond/QUELLEN.md. Alle Bilder sind Weltkarten im Verhältnis 2:1, Länge 0 in der Mitte.
Höhen werden zu zwei grauen Neigungsbildern (Ost, Nord; 128 = eben), damit das Gerät sie nicht ausrechnen muss."""
import sys, os
import numpy as np
from PIL import Image, ImageFilter
Image.MAX_IMAGE_PIXELS = None
ZIEL = os.path.join(os.path.dirname(__file__), "..", "modelle", "erde-mond", "bilder")
GR = {"1k": 1024, "2k": 2048, "4k": 4096, "8k": 8192}

def sichern(bild, name, stufen, q):
    for s in stufen:
        b = GR[s]
        if b > bild.width * 1.01: print(f"  {name}: {s} übersprungen, Original nur {bild.width} breit"); continue
        i = bild if bild.width == b else bild.resize((b, b // 2), Image.LANCZOS)
        p = os.path.join(ZIEL, f"{name}-{s}.webp"); i.save(p, quality=q, method=5)
        print(f"  {name}-{s}: {os.path.getsize(p) // 1024} KB")

def neigung(h, name, radius_m, staerke, stufen=("1k", "2k", "4k"), q=84):
    """h: Höhe in Metern (Zeile 0 = Norden). Steigung je Meter, mit `staerke` überhöht. Begrenzt auf ±1."""
    for s in stufen:
        b = GR[s]
        if b > h.shape[1] * 1.01: print(f"  {name}: Neigung {s} übersprungen"); continue
        k = np.asarray(Image.fromarray(h.astype(np.float32)).resize((b, b // 2), Image.LANCZOS))
        zeile = 2 * np.pi * radius_m / b
        breite = np.cos((np.arange(b // 2) + .5) / (b // 2) * np.pi - np.pi / 2).clip(.06)[:, None]
        ost = (np.roll(k, -1, 1) - np.roll(k, 1, 1)) / (2 * zeile * breite)
        nord = np.zeros_like(k); nord[1:-1] = (k[:-2] - k[2:]) / (2 * zeile)
        # gröbere Stufen sind flacher; die Überhöhung wächst mit, damit der Eindruck gleich bleibt
        f = staerke * (4096 / b) ** .35
        for n, a in (("ost", ost), ("nord", nord)):
            a = np.tanh(a * f)
            sichern(Image.fromarray((a * 127 + 128).round().clip(0, 255).astype(np.uint8)), f"{name}-{n}", (s,), q)

def tif(p):
    import tifffile                       # pip install tifffile imagecodecs
    return tifffile.imread(p)

def main(o):
    os.makedirs(ZIEL, exist_ok=True); da = lambda n: os.path.join(o, n)
    print("Erde"); tag = Image.open(da("erde.jpg")).convert("RGB").resize((8192, 4096), Image.LANCZOS)
    sichern(tag, "erde-tag", ("1k", "2k", "4k", "8k"), 80)
    # Lichter bei Nacht: dunklen Grund abziehen, damit nur Städte leuchten
    n = np.asarray(Image.open(da("nacht.jpg")).convert("L").resize((4096, 2048), Image.BOX)).astype(np.float32)
    grund = np.percentile(n, 60); print("  Grund der Nachtkarte:", grund)
    sichern(Image.fromarray(((n - grund - 10) * 1.25).clip(0, 255).astype(np.uint8)), "erde-nacht", ("1k", "2k", "4k"), 80)
    # Wolken: Karte der NASA (2048 breit); die feinen Kanten kommen aus der 4096er-Fassung derselben Karte
    w = np.asarray(Image.open(da("wolken2k.jpg")).convert("L").resize((4096, 2048), Image.BICUBIC)).astype(np.float32)
    f = Image.open(da("wolken4k.png")).convert("RGBA").getchannel("A").resize((4096, 2048))
    f = np.asarray(f).astype(np.float32) - np.asarray(f.filter(ImageFilter.GaussianBlur(3))).astype(np.float32)
    sichern(Image.fromarray((w + f * .55 * (w / 140).clip(0, 1)).clip(0, 255).astype(np.uint8)), "erde-wolken", ("1k", "2k", "4k"), 80)
    h = np.asarray(Image.open(da("hoehe.tif")))                 # 0 bis 255 = 0 bis 6400 m
    t = np.asarray(Image.open(da("tiefe.tif")))                 # 255 = Meeresspiegel oder Land
    sichern(Image.fromarray((((h == 0) & (t < 255)) * 255).astype(np.uint8)).resize((4096, 2048), Image.BOX), "erde-wasser", ("1k", "2k", "4k"), 78)
    # 8-Bit-Stufen (25 m) glätten, sonst entstehen Terrassen
    h = np.asarray(Image.fromarray(h.astype(np.float32)).resize((4096, 2048), Image.BOX))
    neigung(h * 6400 / 255, "erde", 6371000, 9)
    print("Mond"); m = tif(da("mond-tag.tif")).astype(np.float32) / 257
    sichern(Image.fromarray((m @ np.array([.3, .59, .11], np.float32)).clip(0, 255).astype(np.uint8)), "mond-tag", ("1k", "2k", "4k", "8k"), 82)
    neigung(tif(da("ldem_16.tif")) * 1000, "mond", 1737400, 1.5)   # Kilometer über 1737,4 km

def sonne(o):
    print("Sonne"); os.makedirs(ZIEL, exist_ok=True)
    # Die Farbe der Aufnahme ist ohnehin gewählt (ultraviolettes Licht): nur Helligkeit sichern, das Modell färbt selbst
    a = np.asarray(Image.open(os.path.join(o, "sonne.jpg")).convert("RGB")).astype(np.float32)
    l = a[..., 0] * .2 + a[..., 1] * .5 + a[..., 2] * .3; u, v = np.percentile(l, (.5, 99.8))
    sichern(Image.fromarray(((l - u) / (v - u) * 255).clip(0, 255).astype(np.uint8)), "sonne", ("1k", "2k", "4k"), 82)
    # Foto der verdeckten Sonne: auf die schwarze Mondscheibe zentrieren, sie hat danach 1/4 der Bildbreite als Radius
    f = Image.open(os.path.join(o, "finsternis.jpg")).convert("L"); d = np.asarray(f).astype(np.float32); h, b = d.shape
    kante = []
    for w in np.linspace(0, 2 * np.pi, 180, endpoint=False):
        x0, y0 = b * .496, h * .508
        for r in range(150, 600):
            if d[int(y0 + r * np.sin(w)), int(x0 + r * np.cos(w))] > 90: kante.append((x0 + r * np.cos(w), y0 + r * np.sin(w))); break
    k = np.array(kante); A = np.c_[2 * k, np.ones(len(k))]; x, y, c = np.linalg.lstsq(A, (k ** 2).sum(1), rcond=None)[0]; r = (c + x * x + y * y) ** .5
    print(f"  Mondscheibe im Foto: Mitte {x:.0f}/{y:.0f}, Radius {r:.0f}")
    Image.open(os.path.join(o, "finsternis.jpg")).convert("RGB").crop((int(x - 2 * r), int(y - 2 * r), int(x + 2 * r), int(y + 2 * r))).resize((640, 640), Image.LANCZOS).save(os.path.join(ZIEL, "finsternis.webp"), quality=84)

def kachel(a):
    """Eine der acht 500-Meter-Karten (90 x 90 Grad) in scharfe Kacheln zu 2048 Punkten schneiden: Stufe 16 (8 x 4 Kacheln), Stufe 32 (16 x 8)"""
    o, sp, ze = a; q = Image.open(os.path.join(o, f"f{'ABCD'[sp]}{ze + 1}.jpg")).convert("RGB"); summe = 0
    for stufe, n in ((32, 4), (16, 2)):
        q = q.resize((2048 * n, 2048 * n), Image.LANCZOS)
        for y in range(n):
            for x in range(n):
                p = os.path.join(ZIEL, "scharf", f"{stufe}-{sp * n + x}-{ze * n + y}.webp"); q.crop((x * 2048, y * 2048, (x + 1) * 2048, (y + 1) * 2048)).save(p, quality=76, method=4); summe += os.path.getsize(p)
    return summe

def kacheln(o):
    from multiprocessing import Pool
    os.makedirs(os.path.join(ZIEL, "scharf"), exist_ok=True)
    with Pool(2) as p: print("Kacheln:", sum(p.map(kachel, [(o, s, z) for s in range(4) for z in range(2)], 1)) // 2 ** 20, "MB")

if __name__ == "__main__":
    teil = [a for a in sys.argv if a.startswith("--nur-")]
    if not teil: main(sys.argv[1])
    if not teil or "--nur-sonne" in teil: sonne(sys.argv[1])
    if not teil or "--nur-kacheln" in teil: kacheln(sys.argv[1])
