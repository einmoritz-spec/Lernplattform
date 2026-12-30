"""EXR aus szene.py → Bilder für die App: python3 packen.py <eingabe> <ziel> [guete=86]
<ziel>-farbe.webp  oben Licht vom Himmel, darunter Licht der Sonne (mal .6), beides über den Rand der Deckung hinaus fortgesetzt
<ziel>-lage.webp   grau: oben Deckung, darunter halb so groß links die Entfernung (Logarithmus zur Basis e, geteilt durch ln 20000)"""
import sys, os, OpenEXR, numpy as np
from PIL import Image
from scipy.ndimage import distance_transform_edt as edt
E, Z = sys.argv[1:3]; Q = int(sys.argv[3]) if len(sys.argv) > 3 else 86
def lies(n):
    with OpenEXR.File(f"{E}-{n}.exr") as f: return {k.split(".")[1]: v.pixels.astype(np.float32) for p in f.parts for k, v in p.channels.items() if "Noisy" not in k}
g = lambda x: np.where(x <= .0031308, x * 12.92, 1.055 * np.clip(x, 1e-9, None) ** (1 / 2.4) - .055); b8 = lambda x: (np.clip(x, 0, 1) * 255 + .5).astype(np.uint8)
def fuellen(rgb, a): c = rgb / np.maximum(a, 1e-3)[..., None]; i = edt(a < .6, return_distances=False, return_indices=True); return np.where((a < .6)[..., None], c[i[0], i[1]], c)
A = lies("himmel"); S = lies("sonne")["Combined"]; HI = A["Combined"]; m = A["Mist"]
a = np.clip(HI[..., 3], 0, 1); y, x = a.shape; y -= y % 2; x -= x % 2; a = a[:y, :x]; h, s = fuellen(HI[:y, :x, :3], a), fuellen(S[:y, :x, :3], a); m = m[:y, :x]
Image.fromarray(np.vstack([b8(g(h)), b8(g(s * .6))])).save(Z + "-farbe.webp", quality=Q, method=6)
D = np.clip((m - (1 - a)) / np.maximum(a, .02), 5e-5, 1) * 20000; i = edt(a < .5, return_distances=False, return_indices=True); D = np.where(a < .5, D[i[0], i[1]], D); b = np.log(D) / np.log(20000)
b2 = b.reshape(y // 2, 2, x // 2, 2).mean((1, 3)); lg = np.zeros((y // 2 * 3, x), np.uint8); lg[:y] = b8(a); lg[y:, :x // 2] = b8(b2); Image.fromarray(lg).save(Z + "-lage.webp", quality=86, method=6)
print(Z, {n: os.path.getsize(Z + n) // 1024 for n in ("-farbe.webp", "-lage.webp")}, "kB", a.shape)
