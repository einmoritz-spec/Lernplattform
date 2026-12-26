#!/usr/bin/env python3
"""Landschaften für das 3D-Modell „Berge und Karte“ (modelle/berge/): Höhen (<name>.bin) und Satellitenbild (<name>.webp).
   pip install rasterio numpy scipy pillow, dann: GDAL_DISABLE_READDIR_ON_OPEN=EMPTY_DIR python3 tools/modell_berge.py
Lädt nur die gebrauchten Ausschnitte. Quellen und Nutzungsbedingungen: modelle/berge/QUELLEN.md.
<name>.bin: N × N Höhen in halben Metern, zeilenweise von Norden, als Unterschied zum linken Nachbarn (int8; erste Spalte: zum Nachbarn darüber;
die allererste Höhe steht als int16 davor). Danach N × N Bits: Wasserfläche."""
import os
import numpy as np, rasterio
from PIL import Image
from rasterio.enums import Resampling
from rasterio.transform import from_origin
from rasterio.vrt import WarpedVRT
from rasterio.warp import transform
from rasterio.windows import from_bounds
from scipy.ndimage import gaussian_filter

ZIEL = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "modelle", "berge")
DEM = "/vsicurl/https://copernicus-dem-30m.s3.amazonaws.com/{0}_DEM/{1}.tif"
S2 = "/vsicurl/https://sentinel-cogs.s3.us-west-2.amazonaws.com/sentinel-s2-l2a-cogs/32/U/{}_L2A/TCI.tif"
N, BILD, UTM = 257, 1200, "EPSG:32632"
# Gipfel (Breite, Länge), Mitte des Ausschnitts neben dem Gipfel (m nach Osten, Norden), Kantenlänge in km, Satellitenbilder
ORTE = {
    "brocken": ((51.7991, 10.6156), (1500, 2500), 14, ["PC/2018/7/S2A_32UPC_20180701_1"]),
    "inselsberg": ((50.8517, 10.4667), (1000, 1500), 12, ["PB/2019/6/S2A_32UPB_20190629_1", "NB/2019/6/S2A_32UNB_20190629_1"]),
    "wasserkuppe": ((50.4981, 9.9378), (0, -400), 12, ["NA/2018/7/S2A_32UNA_20180701_1"]),
}
# für LAND in modelle/berge/land.js, Lage am Satellitenbild und am Höhenbild geprüft
NAMEN = {
    "brocken": [("Ilsenburg", 51.867, 10.678), ("Schierke", 51.766, 10.656), ("Eckerstausee", 51.833, 10.583), ("Königsberg", 51.7887, 10.5997), ("Leistenklippe", 51.7816, 10.6943), ("Bad Harzburg", 51.880, 10.561)],
    "inselsberg": [("Brotterode", 50.825, 10.443), ("Bad Tabarz", 50.877, 10.515), ("Waltershausen", 50.898, 10.557), ("Winterstein", 50.880, 10.450)],
    "wasserkuppe": [("Gersfeld", 50.4515, 9.9145), ("Poppenhausen", 50.4885, 9.8715), ("Dietges", 50.525, 9.935), ("Wüstensachsen", 50.500, 10.003)],
}

def raster(b, x, y, km, art):
    """art DEM: Höhen, WBM: Wassermaske. Die Rasterpunkte liegen auf den Ecken des Ausschnitts."""
    px = km * 1000 / (N - 1); t = from_origin(x - km * 500 - px / 2, y + km * 500 + px / 2, px, px)
    aus = np.full((N, N), np.nan, "f4"); ecken = transform(UTM, "EPSG:4326", [x - km * 500, x + km * 500], [y, y])[0]
    for o in range(int(min(ecken)), int(max(ecken)) + 1):   # ein Blatt je Längengrad
        k = f"Copernicus_DSM_COG_10_N{int(b):02d}_00_E{o:03d}_00"
        with rasterio.open(DEM.format(k, f"{k}_DEM" if art == "DEM" else f"AUXFILES/{k}_WBM")) as q, WarpedVRT(q, crs=UTM, transform=t, width=N, height=N, dtype="float32", nodata=-9999, resampling=Resampling.average if art == "DEM" else Resampling.nearest) as v:
            d = v.read(1); aus = np.where(np.isnan(aus) & (d > -9000), d, aus)
    assert not np.isnan(aus).any(), "Lücke im Höhenbild"
    return aus

def punkte(b, l, x, y, km):
    X, Y = transform("EPSG:4326", UTM, [l], [b]); return round((X[0] - x) / km / 1000 + .5, 4), round((y - Y[0]) / km / 1000 + .5, 4)

for name, ((b, l), (dx, dy), km, bilder) in ORTE.items():
    X, Y = transform("EPSG:4326", UTM, [l], [b]); x, y = X[0] + dx, Y[0] + dy; r = km * 500
    roh = raster(b, x, y, km, "DEM"); h = gaussian_filter(roh, 1.15, mode="nearest"); wasser = raster(b, x, y, km, "WBM") > 0
    q = np.round(h * 2).astype(int); d = np.diff(q, axis=1, prepend=0); d[:, 0] = np.diff(q[:, 0], prepend=q[0, 0])
    assert abs(d).max() < 128, "zu steil für int8"
    with open(os.path.join(ZIEL, name + ".bin"), "wb") as f: f.write(np.int16(q[0, 0]).tobytes() + d.astype(np.int8).tobytes() + np.packbits(wasser.ravel(), bitorder="little").tobytes())
    a = np.zeros((3, BILD, BILD), np.uint8)
    for p in bilder:
        with rasterio.open(S2.format(p)) as s: i = s.read(window=from_bounds(x - r, y - r, x + r, y + r, s.transform), out_shape=(3, BILD, BILD), boundless=True, resampling=Resampling.average)
        a = np.where(a.max(0) == 0, i, a)
    assert (a.max(0) == 0).mean() < .001, "Lücke im Satellitenbild"
    a = (255 * (a / 255 * 1.6).clip(0, 1) ** .7).astype(np.uint8).transpose(1, 2, 0)   # Sentinel-Bilder sind dunkel
    z = os.path.join(ZIEL, name + ".webp"); Image.fromarray(a).save(z, quality=68, method=6)
    print(name, f"{h.min():.0f} bis {h.max():.0f} m, Gipfel bei {punkte(b, l, x, y, km)}, Wasser {wasser.sum()}, Bild {os.path.getsize(z) // 1024} KB")
    for n, pb, pl in NAMEN[name]: print("  ", n, punkte(pb, pl, x, y, km))
