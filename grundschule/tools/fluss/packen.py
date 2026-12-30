"""EXR aus szene.py → Bilder für die App: python3 packen.py <eingabe> <ziel> [guete=82]
<ziel>-farbe.webp   oben Licht vom Himmel, darunter Licht der Sonne (getrennt, damit der Shader jede Tageszeit mischen kann)
<ziel>-lage.png     R Deckung, G unter Wasser, B Entfernung · <ziel>-spiegel.webp Spiegelbild mit Deckung"""
import sys, OpenEXR, numpy as np
from PIL import Image
E, Z = sys.argv[1:3]; Q = int(sys.argv[3]) if len(sys.argv) > 3 else 82
def lies(n):
    with OpenEXR.File(f"{E}-{n}.exr") as f: c = f.channels(); return next(v.pixels for k, v in c.items() if "Combined" in k).astype(np.float32)
g = lambda x: np.where(x <= .0031308, x * 12.92, 1.055 * np.clip(x, 1e-9, None) ** (1 / 2.4) - .055)
b8 = lambda x: (np.clip(x, 0, 1) * 255 + .5).astype(np.uint8)
def fuellen(rgb, a):
    """Farbe über den Rand hinaus fortsetzen, sonst bekommen Blätter helle Säume"""
    from scipy.ndimage import distance_transform_edt as d
    c = rgb / np.maximum(a, 1e-3)[..., None]; i = d(a < .6, return_distances=False, return_indices=True); return np.where((a < .6)[..., None], c[i[0], i[1]], c)
H, S = lies("himmel"), lies("sonne"); a = H[..., 3]; h = fuellen(H[..., :3], a); s = fuellen(S[..., :3], a)
Image.fromarray(np.vstack([b8(g(h)), b8(g(s * .6))])).save(Z + "-farbe.webp", quality=Q, method=6)
L = lies("lage"); y, x = a.shape; L = L[:y * 2, :x * 2]; da = L[..., 3] > .5; z = L[..., 2] - 10; Y = L[..., 1]; un = (da & (z < 0)).astype(np.float32); f4 = lambda q: q.reshape(y, 2, x, 2).mean((1, 3))
u = f4(un) / np.maximum(f4(da.astype(np.float32)), .25); Yw = f4(np.where(un > 0, Y, 0)) / np.maximum(f4(un), .25); Ya = f4(np.where(da, Y, 0)) / np.maximum(f4(da.astype(np.float32)), .25); Yq = np.where(u > .2, Yw, np.where(a > .02, Ya, 130)); b = np.log(np.clip(Yq, 1, 130)) / np.log(130)
Image.fromarray(np.stack([b8(a), b8(u), b8(b)], -1)).save(Z + "-lage.png", optimize=True)
R = lies("spiegel"); ra = R[..., 3]; r = fuellen(R[..., :3], ra); im = Image.fromarray(np.dstack([b8(g(r)), b8(ra)])); im.save(Z + "-spiegel.webp", quality=Q, method=6, exact=True)
import os; print({n: os.path.getsize(Z + n) // 1024 for n in ("-farbe.webp", "-lage.png", "-spiegel.webp")}, "kB", a.shape)
