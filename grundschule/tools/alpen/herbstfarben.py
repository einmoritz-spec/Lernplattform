"""Macht den Herbst der Berge bunter: Gruppen goldener Lärchen im Bergwald, rostrote Beerensträucher in der Matte, satteres Gras. Form und Licht bleiben.
python herbstfarben.py <quelle> <bilder/alpen>     Quelle: berge-herbst(-k).webp und matte-herbst(-k).webp frisch aus farbe.py und pack.py. Nicht zweimal auf dieselben Bilder anwenden"""
import sys, cv2, numpy as np
from PIL import Image
von, nach = sys.argv[1:3]; ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
def fleck(h, w, gr, saat, quer=1.):      # weiches Rauschen, gr in Bildbreiten
    r = np.random.default_rng(saat); s = np.zeros((h, w), np.float32)
    for k, a in ((1, .55), (2.3, .3), (5.1, .15)): b = max(3, round(k / gr)); t = max(3, round(k / gr * h / w * quer)); s += a * cv2.resize(r.random((t, b)).astype(np.float32), (w, h), interpolation=cv2.INTER_CUBIC)
    return s
hexf = lambda c: np.array([int(c[i:i + 2], 16) for i in (1, 3, 5)], np.float32) / 255
for art in ("berge", "matte"):
    for k in ("", "-k"):
        im = np.asarray(Image.open(f"{von}/{art}-herbst{k}.webp").convert("RGBA")).astype(np.float32) / 255; c, a = im[..., :3], im[..., 3]; h, w = a.shape; l = c @ np.array([.3, .59, .11], np.float32); r, g, b = c[..., 0], c[..., 1], c[..., 2]
        warm = ss(.02, .10, r - b) * ss(-.03, .03, r - g)                      # Gras und Lärchen
        if art == "berge":
            gruen = ss(.0, .025, g - r) * (1 - ss(.24, .31, l)); m = gruen * ss(.44, .58, fleck(h, w, .035 if not k else .055, 5, 1.4) + .5 * (fleck(h, w, .004 if not k else .007, 8) - .5)) * .9
            gold = np.clip(l[..., None] * 2.6, 0, 1) * hexf("#f0a838") * 1.25; c = c * (1 - m[..., None]) + np.minimum(gold, hexf("#e8a83a") * 1.05) * m[..., None]
            grau = (c @ np.array([.3, .59, .11], np.float32))[..., None]; q = warm[..., None]; c = c * (1 - q) + np.clip(grau * 1.10 + (c - grau) * 1.45, 0, 1) * q
        else:
            y = np.arange(h)[:, None] / h; gras = warm * ss(.40, .52, y) * ss(.08, .16, r - b); m = gras * ss(.47, .62, fleck(h, w, .09 if not k else .16, 11, 2.6)) * ss(.36, .62, fleck(h, w, .006 if not k else .011, 3, 1.6)) * .62
            grau = l[..., None]; c = c * (1 - gras[..., None]) + np.clip(grau * 1.05 + (c - grau) * 1.18, 0, 1) * gras[..., None]
            rot = grau * hexf("#a8482e") / (hexf("#a8482e") @ np.array([.3, .59, .11], np.float32)) * .72; c = c * (1 - m[..., None]) + np.clip(rot, 0, 1) * m[..., None]
        Image.fromarray((np.clip(np.dstack([c, a]), 0, 1) * 255 + .5).astype(np.uint8)).save(f"{nach}/{art}-herbst{k}.webp", quality=80, method=6, alpha_quality=90)
