"""Feldlinien der Erdmagnetosphäre für grundschule/modelle/magnetfeld/feldlinien.bin.

Dipol der Erde + äußeres Feld nach Tsyganenko (1996), gerechnet mit dem Python-Paket geopack (MIT, github.com/tsssss/geopack):
  pip install numpy geopack
  python3 grundschule/tools/modell_magnetfeld.py            schreibt feldlinien.bin (etwa 5 Minuten)
  python3 grundschule/tools/modell_magnetfeld.py bild x.png  zeichnet zusätzlich einen Schnitt zum Prüfen (matplotlib)

Koordinaten: GSM in Erdradien, x zur Sonne, z in der Ebene mit der Magnetachse, y zur Abendseite.
Vier Zustände vom ruhigen Sonnenwind bis zum Hauptteil eines starken Sturms, je mit Achsneigung −10° und +10°; das Modell blendet dazwischen über.
Der echte Sturm vom 17. März 2015 (Dst −223 nT, Bz bis −23 nT) liegt außerhalb des Bereichs, für den T96 bestimmt wurde (Druck bis 10 nPa, Dst bis −100 nT, Bz bis −10 nT):
Zustand 3 steht an dessen Grenze.

Datei: int16, Werte /32767*80, Reihenfolge [Zustand][Neigung][Linie][Hälfte N,S][Punkt][x,y,z]; danach je [Zustand][Neigung][Linie] ein Byte: 1 = geschlossen.
Linie = Breite * MLTs + MLT (nur 0 bis 12 Uhr, die Abendseite ist gespiegelt: By = 0)."""
import math, os, sys
from multiprocessing import Pool
import numpy as np
try:
    from geopack import t96
except ValueError:
    sys.exit("geopack findet seine IGRF-Dateien nicht. Sie werden hier nicht gebraucht: in geopack/geopack.py die Zeile init_igrf() auskommentieren.")

ZUSTAND = [(1.5, -5, 0, 1), (9, -10, 0, -2), (9, -60, 0, -6), (10, -100, 0, -10)]   # Druck nPa, Dst nT, By, Bz nT
NEIGUNG = [-10, 10]
BREITE = [48, 56, 62, 66, 69, 72, 75, 79, 84]
MLT = [i * 1.5 for i in range(9)]
PUNKTE, WEIT, B0 = 48, 80, 29900.

def feld(p, z, ps):
    x, y, w = p; r2 = x * x + y * y + w * w; r = math.sqrt(r2)
    mx, mz = math.sin(ps), math.cos(ps); k = 3 * (mx * x + mz * w) / r2; b = B0 / (r2 * r)
    a = t96.t96([*ZUSTAND[z], 0, 0, 0, 0, 0, 0], ps, x, y, w)
    return np.array([b * (mx - k * x) + a[0], b * (-k * y) + a[1], b * (mz - k * w) + a[2]])

def richtung(p, z, ps, s):
    b = feld(p, z, ps); return s * b / math.sqrt(b @ b)

def verfolge(p, z, ps, s):
    """s = -1: von der Nordhalbkugel nach außen, +1: von der Südhalbkugel"""
    weg = [p]
    for _ in range(1500):
        r = math.sqrt(p @ p); h = min(max(.06 * r, .04), .45)
        a = richtung(p, z, ps, s); b = richtung(p + h / 2 * a, z, ps, s); c = richtung(p + h / 2 * b, z, ps, s); d = richtung(p + h * c, z, ps, s)
        p = p + h / 6 * (a + 2 * b + 2 * c + d); weg.append(p); r = math.sqrt(p @ p)
        if r < 1: return np.array(weg), True
        if p[0] < -62 or r > 66 or abs(p[2]) > 32 or abs(p[1]) > 34 or p[0] > 14: break
    return np.array(weg), False

def teile(weg):
    """PUNKTE Stützpunkte, dichter nah an der Erde und wo die Linie eng gebogen ist; Punkt 0 liegt am Boden"""
    d = np.diff(weg, axis=0); h = np.maximum(np.linalg.norm(d, axis=1), 1e-9); l = np.r_[0, np.cumsum(h)]; e = d / h[:, None]
    biegung = np.r_[0, np.linalg.norm(np.diff(e, axis=0), axis=1), 0] if len(e) > 1 else np.zeros(len(weg))
    gleich = 14 * l / l[-1]; nah = 5 * np.log(np.maximum.accumulate(np.linalg.norm(weg, axis=1))); w = gleich + nah + 9 * np.cumsum(biegung)
    u = np.interp(np.linspace(0, w[-1], PUNKTE), w, l); return np.stack([np.interp(u, l, weg[:, k]) for k in range(3)], 1)

def fuss(breite, mlt, ps, nord):
    c, w = math.radians(90 - breite), math.radians((mlt - 12) * 15); x, y, z = math.sin(c) * math.cos(w), math.sin(c) * math.sin(w), math.cos(c) * (1 if nord else -1)
    return np.array([x * math.cos(ps) + z * math.sin(ps), y, -x * math.sin(ps) + z * math.cos(ps)])

def linie(a):
    z, n, b, m = a; ps = math.radians(NEIGUNG[n]); weg, zu = verfolge(fuss(BREITE[b], MLT[m], ps, True), z, ps, -1)
    if zu:
        l = np.r_[0, np.cumsum(np.linalg.norm(np.diff(weg, axis=0), axis=1))]; i = int(np.argmax(np.linalg.norm(weg, axis=1)))
        return a, teile(weg[:i + 1]), teile(weg[i:][::-1]), True
    sued, _ = verfolge(fuss(BREITE[b], MLT[m], ps, False), z, ps, 1)
    return a, teile(weg), teile(sued), False

if __name__ == "__main__":
    alle = [(z, n, b, m) for z in range(len(ZUSTAND)) for n in range(2) for b in range(len(BREITE)) for m in range(len(MLT))]
    P = np.zeros((len(ZUSTAND), 2, len(BREITE), len(MLT), 2, PUNKTE, 3)); Zu = np.zeros(P.shape[:4], np.uint8)
    with Pool() as pool:
        for (z, n, b, m), nord, sued, zu in pool.imap_unordered(linie, alle, 4): P[z, n, b, m, 0], P[z, n, b, m, 1], Zu[z, n, b, m] = nord, sued, zu
    ziel = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../modelle/magnetfeld/feldlinien.bin")
    with open(ziel, "wb") as f: f.write(np.clip(np.round(P / WEIT * 32767), -32767, 32767).astype("<i2").tobytes()); f.write(Zu.tobytes())
    for z in range(len(ZUSTAND)): print(ZUSTAND[z], "\n", Zu[z, 1])
    if len(sys.argv) > 2:
        import matplotlib; matplotlib.use("Agg"); import matplotlib.pyplot as plt
        f, ax = plt.subplots(2, 2, figsize=(20, 14))
        for z, x in enumerate(ax.flat):
            for b in range(len(BREITE)):
                for m in (0, 8):
                    for h in (0, 1): q = P[z, 1, b, m, h]; x.plot(q[:, 0], q[:, 2], "b" if Zu[z, 1, b, m] else "r", lw=.8)
            pd, _, _, bz = ZUSTAND[z]; r0 = (10.22 + 1.29 * math.tanh(.184 * (bz + 8.14))) * pd ** (-1 / 6.6); al = (.58 - .007 * bz) * (1 + .024 * math.log(pd)); t = np.linspace(-2.6, 2.6, 200); r = r0 * (2 / (1 + np.cos(t))) ** al
            x.plot(r * np.cos(t), r * np.sin(t), "g--"); x.set_xlim(14, -60); x.set_ylim(-30, 30); x.set_aspect("equal"); x.set_title(f"{ZUSTAND[z]} r0={r0:.1f}")
        f.savefig(sys.argv[2], dpi=60)
