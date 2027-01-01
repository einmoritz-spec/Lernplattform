#!/usr/bin/env python3
"""Baut die Bilder der Startseiten-Stile „Pixel“ und „Papierschnitt“ nach bilder/pixel und bilder/papier (Repo Lernplattform-Dateien).
Je Landschaft, Jahreszeit, Licht und Format: das Bild ohne Tiere, jedes Tier als kleiner Ausschnitt und die Plätze in tiere.json (wie beim Buntstift).
   python3 erzeugen.py [filter …]      Teil des Namens, etwa see-winter oder -hoch. Braucht numpy, OpenCV, Pillow."""
import os, sys, json, re, glob
HIER = os.path.dirname(os.path.abspath(__file__)); BILDER = os.path.abspath(HIER + "/../../bilder") + "/"
os.environ["TIERBILDER"] = BILDER
sys.path.insert(0, HIER)
import numpy as np, cv2
from multiprocessing import Pool
import welten as W_, zeit as Z
from PIL import Image
JS = HIER + "/../../js/szene-bunt.js"
LICHT = dict(tag="mittag", abend="abend", nacht="nacht")
# Format: sichtbarer Ausschnitt der 1440×900-Szene (Breite, Höhe nach oben verlängert) und Bildpunkte je Szenenpunkt beim Papierschnitt
FORMAT = dict(pc=(1440, 900, 1.5), hoch=(900, 1224, 1.25))
ZIEL = dict(pixel=BILDER + "pixel/", papier=BILDER + "papier/")

def fenster(o, j, breite):
    """Im Hochformat der Ausschnitt mit den meisten Tieren."""
    if breite >= 1440: return 0
    W_.W, W_.H = 1440, 900
    xs = [(t[2], t[4]) for t in W_.szene(o, j) if t[0] == "t"]
    return max(range(0, 1440 - breite + 1, 20), key=lambda x0: sum(min(w, 200) ** .5 for x, w in xs if x0 + 40 < x < x0 + breite - 40) - abs(x0 - 270) * .001)

def teile(o, j, l, fmt):
    b, h, _ = FORMAT[fmt]; x0 = fenster(o, j, b); oben = h - 900
    Z.JETZT[0] = LICHT[l]
    alt = Z.ort_xy.__wrapped__ if hasattr(Z.ort_xy, "__wrapped__") else Z.ort_xy
    def ort_xy(H, el):
        x, y = alt(H, el)
        return float(np.clip(x, x0 + 130, x0 + b - 130)), max(y, 235 if fmt == "pc" else 120)
    ort_xy.__wrapped__ = alt; Z.ort_xy = ort_xy
    W_.W, W_.H = 1440, 900
    O = W_.szene(o, j)
    himmel = O[0]
    if oben:   # Himmel nach oben verlängern
        O.insert(1, ("p", [(-20, -oben - 20), (1460, -oben - 20), (1460, 20), (-20, 20)], himmel[2], 0, {}))
        if LICHT[l] == "nacht":
            g = np.random.default_rng(5)
            for k in range(90): O.insert(2, ("f", float(g.uniform(0, 1440)), float(g.uniform(-oben, 0)), float(g.choice([1, 1.5, 2])), "#ffffff"))
    boden, tiere, wetter = [], [], []
    schatten = None
    for t in O:
        if t[0] == "t": tiere.append((schatten, t)); schatten = None; continue
        if t[0] == "p" and t[4].get("schatten"): schatten = t; continue
        (wetter if tiere and t[0] in "pf" and (t[0] == "f" or t[3] == 3) else boden).append(t)
    return boden, tiere, wetter, x0, oben

# ---------- Papierschnitt ----------
def male_papier(b, liste, x0, oben, s):
    for o in liste:
        if o[0] == "p":
            _, p, c, t, k = o; p = (np.array(p) + [-x0, oben]) * s; t = t * s
            a, z = np.floor(p.min(0)).astype(int) - int(t * 4) - 4, np.ceil(p.max(0)).astype(int) + int(t * 4) + 4
            ax, ay = max(a[0], -30), max(a[1], -30); bx, by = min(z[0], W_.W + 30), min(z[1], W_.H + 30)
            if bx <= ax or by <= ay: continue
            m = np.zeros((by - ay, bx - ax), np.float32); cv2.fillPoly(m, [np.int32((p - [ax, ay]) * 8)], 1, cv2.LINE_AA, 3)
            W_.schicht(b, m, ax, ay, W_.bgr(c), t)
        elif o[0] == "f":
            _, x, y, r, c = o; cv2.circle(b, (int((x - x0) * s), int((y + oben) * s)), int(r * s), W_.bgr(c).tolist(), -1, cv2.LINE_AA)
        else:
            n, x, y, w, flip, pose = o[1:]
            rgb, al, ax, ay = W_.tierbild(n, (x - x0) * s, (y + oben) * s, w * s, flip, pose, False)
            W_.schicht(b, al.astype(np.float32), ax, ay, rgb.astype(np.float32), 4 * s)

# ---------- Pixel ----------
def male_pixel(b, liste, x0, oben, s, rn, BY):
    h, w = b.shape[:2]
    for o in liste:
        if o[0] == "p":
            _, p, c, t, k = o; q = np.int32(np.round((np.array(p) + [-x0, oben]) / 4)); m = np.zeros((h, w), np.uint8); cv2.fillPoly(m, [q], 1); m = m.astype(bool)
            if not m.any(): continue
            col = (W_.bgr(c) * 255).astype(np.uint8); ys = np.nonzero(m.any(1))[0]; n = m.sum(); weit = n > 2500
            b[m] = col
            oben_ = m & ~np.roll(m, 1, 0); oben_[0] = False
            if n > 18:
                if t >= 9 and weit and ys[0] > 20:
                    tiefe = np.arange(h)[:, None] - np.argmax(m, 0)[None, :]
                    b[m & (BY < .55 - tiefe / 10)] = np.clip(col * 1.13, 0, 255).astype(np.uint8)
                    b[m & (rn < .045)] = (col * .86).astype(np.uint8)
                    b[m & (rn > .975)] = np.clip(col * 1.18, 0, 255).astype(np.uint8)
                if t >= 2: b[oben_] = np.clip(col * .6 + np.array([255, 255, 255]) * .4, 0, 255).astype(np.uint8) if t >= 8 else np.clip(col * 1.16, 0, 255).astype(np.uint8)
                if 3 <= t and n < 2500:
                    b[m & ~np.roll(m, -1, 0)] = (col * .72).astype(np.uint8); b[m & ~np.roll(m, -1, 1)] = (col * .8).astype(np.uint8)
        elif o[0] == "f":
            _, x, y, r, c = o; X, Y = int((x - x0) / 4), int((y + oben) / 4)
            if 0 <= X < w and 0 <= Y < h: b[Y, X] = (W_.bgr(c) * 255).astype(np.uint8)
        else:
            n, x, y, br, flip, pose = o[1:]
            rgb, al, ax, ay = W_.tierbild(n, x - x0, y + oben, br, flip, pose, True)
            ys, xs = np.nonzero(al > 0); X = xs + ax; Y = ys + ay; ok = (X >= 0) & (X < w) & (Y >= 0) & (Y < h)
            b[Y[ok], X[ok]] = (rgb[ys[ok], xs[ok]] * 255).astype(np.uint8)

def speichern(bild, pfad, stil):
    Image.fromarray(bild[..., ::-1]).save(pfad, "WEBP", **(dict(lossless=True, method=4) if stil == "pixel" else dict(quality=84, method=4)))

def eins(a):
    stil, o, j, l, fmt = a; name = f"{o}-{j}-{l}-{fmt}"; bw, bh, s = FORMAT[fmt]
    boden, tiere, wetter, x0, oben = teile(o, j, l, fmt)
    if stil == "papier":
        w, h = int(bw * s), int(bh * s); W_.W, W_.H = w, h
        rr = np.random.default_rng(1)
        W_.TOOTH = cv2.GaussianBlur(rr.normal(size=(h, w)).astype(np.float32), (0, 0), 1.1 * s) * .03 * s + cv2.GaussianBlur(rr.normal(size=(h, w)).astype(np.float32), (0, 0), sigmaX=5 * s, sigmaY=.8 * s) * .018 * s
        grund = np.zeros((h, w, 3), np.float32); male = lambda b, L: male_papier(b, L, x0, oben, s); fertig = lambda b: (np.clip(b, 0, 1) * 255).astype(np.uint8)
    else:
        w, h = bw // 4, bh // 4; grund = np.zeros((h, w, 3), np.uint8)
        rn = np.random.default_rng(4).random((h, w)); BY = np.tile((np.array([[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]]) + .5) / 16, (h // 4 + 1, w // 4 + 1))[:h, :w]
        male = lambda b, L: male_pixel(b, L, x0, oben, s, rn, BY); fertig = lambda b: b
    male(grund, boden)
    ohne = grund.copy(); male(ohne, wetter); ohne = fertig(ohne)
    speichern(ohne, f"{ZIEL[stil]}{name}.webp", stil)
    liste = []
    for i, (sch, t) in enumerate(tiere):
        b = grund.copy(); male(b, ([sch] if sch else []) + [t]); male(b, wetter); b = fertig(b)
        d = (np.abs(b.astype(int) - ohne.astype(int)).max(2) > 5)
        if d.sum() < 8: continue
        ys, xs = np.nonzero(d); ax, ay = max(xs.min() - 1, 0), max(ys.min() - 1, 0); bx, by = min(xs.max() + 2, w), min(ys.max() + 2, h)
        speichern(b[ay:by, ax:bx], f"{ZIEL[stil]}{name}-t{len(liste)}.webp", stil)
        art = "s" if t[1].startswith("../tiere/") else "v"
        liste.append([round(100 * ax / w, 3), round(100 * ay / h, 3), round(100 * (bx - ax) / w, 3), round(100 * (by - ay) / h, 3), art])
    farben = ["%02x%02x%02x" % tuple(int(v) for v in np.median(ohne[min(h - 1, int(h * y))], 0)[::-1]) for y in (0, .35, .65, .97)]
    return stil, name, liste, farben

def eintragen(E):
    for stil, ziel in ZIEL.items():
        f = ziel + "tiere.json"; T = json.load(open(f)) if os.path.exists(f) else {}
        for st, name, liste, _ in E:
            if st == stil:
                T[name] = liste
                for g in glob.glob(f"{ziel}{name}-t*.webp"):
                    if int(g.rsplit("-t", 1)[1][:-5]) >= len(liste): os.remove(g)
        json.dump(dict(sorted(T.items())), open(f, "w"), separators=(",", ":"))
    s = open(JS).read(); m = re.search(r"const FARBEN_STIL = (\{.*?\});\n", s, re.S); F = json.loads(m[1])
    for stil, name, _, farben in E:
        if name.endswith("-pc"): F.setdefault(stil, {})[name[:-3]] = "".join(farben)
    F = {k: dict(sorted(v.items())) for k, v in sorted(F.items())}
    open(JS, "w").write(s[:m.start(1)] + json.dumps(F, separators=(",", ":")) + s[m.end(1):])

if __name__ == "__main__":
    for z in ZIEL.values(): os.makedirs(z, exist_ok=True)
    was = sys.argv[1:]
    A = [(st, o, j, l, f) for st in ZIEL for o in W_.ORTE for j in W_.JAHRE for l in LICHT for f in FORMAT]
    A = [a for a in A if not was or any(x in f"{a[0]}/{a[1]}-{a[2]}-{a[3]}-{a[4]}" for x in was)]
    with Pool(3) as p: E = list(p.imap_unordered(eins, A))
    eintragen(E); print(len(E), "Bilder,", sum(len(e[2]) for e in E), "Tiere")
