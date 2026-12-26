"""Sternenhimmel für grundschule/modelle/magnetfeld aus den „Deep Star Maps 2020“ der NASA (svs.gsfc.nasa.gov/4851).

  python3 grundschule/tools/modell_sterne.py starmap_2020_4k.exr milkyway_2020_4k.exr     (braucht numpy, scipy, pillow, OpenEXR)

Schreibt milchstrasse.webp (nur der diffuse Schein) und sterne.bin (helle Sterne als Punkte: int16 x, y, z, dann uint8 rot, grün, blau, Helligkeit).
Beides ist auf die Erdbahn gedreht: +X zeigt zur Sonne am 17. März 2015 (ekliptikale Länge 356,3°), +Y ist Norden der Erdbahn; Länge λ liegt bei (cos λ, ·, −sin λ)."""
import os, sys
import numpy as np, OpenEXR
from PIL import Image
from scipy import ndimage as nd
SONNE, SCHIEFE, ANZAHL = np.radians(356.3), np.radians(23.44), 4200
ZIEL = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../modelle/magnetfeld")

def lies(pfad):
    c = OpenEXR.File(pfad).channels(); return np.asarray(c["RGB"].pixels)[..., :3].astype(np.float32)

def ekl_zu_aeq(x, y, z):
    """Weltachsen des Modells -> Rektaszension, Deklination"""
    ex, ey = x * np.cos(SONNE) + z * np.sin(SONNE), x * np.sin(SONNE) - z * np.cos(SONNE)   # Ekliptik: x zum Frühlingspunkt
    return np.arctan2(ey * np.cos(SCHIEFE) - y * np.sin(SCHIEFE), ex), np.arcsin(np.clip(ey * np.sin(SCHIEFE) + y * np.cos(SCHIEFE), -1, 1))

def aeq_zu_welt(ra, de):
    x, y, z = np.cos(de) * np.cos(ra), np.cos(de) * np.sin(ra), np.sin(de)
    ex, ey, ez = x, y * np.cos(SCHIEFE) + z * np.sin(SCHIEFE), -y * np.sin(SCHIEFE) + z * np.cos(SCHIEFE)
    return np.stack([ex * np.cos(SONNE) + ey * np.sin(SONNE), ez, ex * np.sin(SONNE) - ey * np.cos(SONNE)], -1)

stern, milch = lies(sys.argv[1]), lies(sys.argv[2]); H, B = milch.shape[:2]
# Karte: Mitte = Rektaszension 0 Uhr, nach links zunehmend
h, b = 1024, 2048; lam = ((np.arange(b) + .5) / b - .5) * 2 * np.pi; phi = (.5 - (np.arange(h) + .5) / h) * np.pi; L, F = np.meshgrid(lam, phi)
ra, de = ekl_zu_aeq(np.cos(F) * np.cos(L), np.sin(F), -np.cos(F) * np.sin(L)); u, v = ((.5 - ra / (2 * np.pi)) % 1) * B - .5, (.5 - de / np.pi) * H - .5
aus = np.stack([nd.map_coordinates(nd.gaussian_filter(milch[..., k], 1.2, mode="wrap"), [v, u], order=1, mode="wrap") for k in range(3)], -1)
Image.fromarray((np.clip(aus, 0, 1) ** (1 / 2.2) * 255 + .5).astype(np.uint8)).save(os.path.join(ZIEL, "milchstrasse.webp"), quality=72, method=6)
hell = np.clip(stern - milch * .5, 0, None); lum = hell @ np.array([.3, .59, .11], np.float32)
# Licht je Stern: Summe im Umkreis, auf die Fläche in der Karte bezogen
fluss = nd.uniform_filter(lum, 5, mode="wrap") * 25 * np.cos((.5 - (np.arange(H) + .5) / H) * np.pi)[:, None]
spitze = (lum == nd.maximum_filter(lum, 7, mode="wrap")) & (lum > .05); y, x = np.nonzero(spitze); i = np.argsort(-fluss[y, x])[:ANZAHL]; y, x = y[i], x[i]; f = fluss[y, x]
p = aeq_zu_welt((.5 - (x + .5) / B) * 2 * np.pi, (.5 - (y + .5) / H) * np.pi)
farbe = np.stack([nd.uniform_filter(hell[..., k], 3, mode="wrap")[y, x] for k in range(3)], -1); farbe /= farbe.max(1, keepdims=True)
helle = np.clip((f / f[8]) ** .5, 0, 1)
with open(os.path.join(ZIEL, "sterne.bin"), "wb") as d: d.write(np.round(p * 32767).astype("<i2").tobytes()); d.write(np.round(np.c_[farbe, helle] * 255).astype(np.uint8).tobytes())
print(len(f), "Sterne, Helligkeit", helle[[0, 20, 100, 1000, -1]])
for k in range(6): print("RA %.2f h  Dek %.1f°" % ((.5 - (x[k] + .5) / B) * 24 % 24, (.5 - (y[k] + .5) / H) * 180))
