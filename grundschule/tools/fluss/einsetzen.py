"""Gerechneten Ausschnitt (szene.py mit AUSSCHNITT=u0,v0,1,1) in das ganze Bild einsetzen, mit weichem Rand: python3 einsetzen.py <ganz> <ausschnitt> <ausgabe>"""
import sys, OpenEXR, numpy as np
G, A, Z = sys.argv[1:4]
for n in ("himmel", "sonne", "lage"):
    with OpenEXR.File(f"{G}-{n}.exr") as f, OpenEXR.File(f"{A}-{n}.exr") as a:
        k = next(k for k in f.channels() if "Combined" in k); g = f.channels()[k].pixels.copy(); t = a.channels()[k].pixels; H, W = t.shape[:2]; y, x = g.shape[0] - H, g.shape[1] - W; alt = g[y:, x:]
        if n == "lage": neu = t
        else: r = W // 14; w = np.clip(np.arange(W) / r, 0, 1); v = np.clip(np.arange(H) / (H // 14), 0, 1); m = (w[None] * v[:, None])[..., None]; neu = alt * (1 - m) + t * m
        print(n, (x, y), "Abweichung am Rand", float(np.abs(alt[:, :9] - t[:, :9]).mean())); g[y:, x:] = neu
        OpenEXR.File({"type": OpenEXR.scanlineimage, "compression": OpenEXR.ZIP_COMPRESSION}, {k: g}).write(f"{Z}-{n}.exr")
