"""Kiefernborke für das Heranzoomen: nahtlose Kachel mit Platten, Schuppen und Fugen, Licht von links oben.
Aufruf: python3 borke.py  ->  ../../bilder/wald/borke-kiefer.webp (1024 x 1024, entspricht 48 cm)"""
import numpy as np, os
from PIL import Image
N = 1024; w = np.random.default_rng(12); Y, X = np.mgrid[0:N, 0:N] / N

def rausch(fx, fy, saat):   # Rauschen, das sich nahtlos wiederholt
    g = np.random.default_rng(saat).random((fy, fx)); x, y = X * fx, Y * fy; i, j = x.astype(int), y.astype(int); a, b = x - i, y - j
    a, b = a * a * a * (a * (a * 6 - 15) + 10), b * b * b * (b * (b * 6 - 15) + 10); G = lambda p, q: g[q % fy, p % fx]
    return (G(i, j) * (1 - a) + G(i + 1, j) * a) * (1 - b) + (G(i, j + 1) * (1 - a) + G(i + 1, j + 1) * a) * b
def fbm(fx, fy, saat, n=5): return sum(rausch(fx * 2 ** k, fy * 2 ** k, saat + k) * .5 ** k for k in range(n)) / sum(.5 ** k for k in range(n))
def zellen(nx, ny, saat, vx, vy):   # Abstand zur nächsten Zellgrenze und Nummer der Zelle
    r = np.random.default_rng(saat); px, py, wert = r.random((ny, nx)), r.random((ny, nx)), r.random((ny, nx)); x, y = (X + vx) * nx, (Y + vy) * ny; i, j = np.floor(x).astype(int), np.floor(y).astype(int); L = []
    for q in range(-2, 3):
        for p in range(-2, 3):
            a, b = i + p, j + q; dx = a + .15 + .7 * px[b % ny, a % nx] - x; dy = b + .15 + .7 * py[b % ny, a % nx] - y; L.append((dx, dy, wert[b % ny, a % nx]))
    D = np.stack([l[0] ** 2 + l[1] ** 2 for l in L]); k = D.argmin(0); T = lambda n: np.take_along_axis(np.stack([l[n] for l in L]), k[None], 0)[0]; ax, ay, nr = T(0), T(1), T(2); e = np.full((N, N), 9.)
    for m, (bx, by, _) in enumerate(L):
        lx, ly = bx - ax, by - ay; l = np.hypot(lx, ly); d = ((ax + bx) / 2 * lx + (ay + by) / 2 * ly) / np.maximum(l, 1e-6); e = np.where(k == m, e, np.minimum(e, d))
    return e, nr
weich = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))

vx, vy = (fbm(6, 5, 1) - .5) * .11 + (fbm(24, 20, 9, 3) - .5) * .022, (fbm(5, 6, 20) - .5) * .13 + (fbm(22, 24, 29, 3) - .5) * .022
e, nr = zellen(9, 5, 3, vx, vy); e2, n2 = zellen(20, 17, 5, vx * 1.3, vy * 1.3); e3, n3 = zellen(44, 52, 7, vx * 1.6, vy * 1.6)
platte = weich(.015, .20, e + (fbm(30, 30, 40, 3) - .5) * .07)                                  # große Platten mit tiefen Fugen
schuppe = n2 * .55 + weich(0, .10, e2) * .16; blatt = n3 * .20 + weich(0, .14, e3) * .06           # darauf übereinanderliegende Schuppen
fein = fbm(40, 90, 60, 4); h = platte * (.95 + .30 * nr + .42 * schuppe + .32 * blatt) + fein * .13 + fbm(8, 8, 70) * .22
gx, gy = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * 26, (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * 26; n = np.stack([-gx, -gy, np.ones_like(h)], -1); n /= np.linalg.norm(n, axis=-1, keepdims=True); l = np.array([-.46, -.52, .72]); licht = np.clip(n @ (l / np.linalg.norm(l)), 0, 1)
um = sum(np.roll(np.roll(h, a, 0), b, 1) for a in (-14, -7, 0, 7, 14) for b in (-14, -7, 0, 7, 14)) / 25; hohl = np.clip(1 - (um - h) * 1.5, .28, 1.08)   # Fugen liegen im Schatten
F = lambda s: np.array([int(s[i:i + 2], 16) for i in (1, 3, 5)]) / 255; m = lambda a, b, t: a + (b - a) * t[..., None]
c = m(F("#7a5743"), F("#ac7f62"), np.clip(n2 * .55 + n3 * .3 + (fein - .5) * .7, 0, 1)); c = m(c, F("#a3948a"), weich(.55, .85, n3 * .5 + fbm(7, 7, 80) * .62) * .62); c = m(F("#3a261d"), c, weich(.05, .75, platte)); c = m(c, F("#8b9270"), weich(.62, .74, fbm(5, 5, 90)) * weich(.5, .8, fein + n3 * .3) * .35)
a = np.clip(c * (.30 + .98 * licht)[..., None] * hohl[..., None], 0, 1); Image.fromarray((a * 255).astype("uint8")).save(os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../bilder/wald/borke-kiefer.webp"), quality=80, method=6)
