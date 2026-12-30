"""Malt die Vorlagen aus aufnehmen.js als ruhige Buntstift-Bilder: weiche Flächen mit Papierkorn, ohne Schraffur und ohne Umrisse.
python3 malen.py <vorlagen> <ziel> [filter]     Landschaften und Tiere (nur fehlende), dazu <ziel>/_teile/<name>.json
python3 malen.py symbole <vorlagen> <ziel>      Fächersymbole aus <vorlagen>/sym-<fach>.png (symbole.js)
Danach eintragen.py. Jedes Tier ist ein Ausschnitt desselben Bildes mit Tier, weich auslaufend: So sitzt es genau auf seinem Platz und steckt richtig hinter Gras und Wasser."""
import sys, os, json, glob
import numpy as np, cv2
from multiprocessing import Pool
cv2.setNumThreads(1)
g = lambda a, s: cv2.GaussianBlur(a, (0, 0), s)
LUM = np.array([.3, .59, .11], np.float32)
PAPIER = np.array([252, 250, 244], np.float32) / 255
NACHT = np.array([18, 25, 52], np.float32) / 255
BREITE = {'breit': 2400, 'pc': 2160, 'tab': 1230, 'hy': 860}
GUETE = {'breit': 66, 'pc': 66, 'tab': 66, 'hy': 72}
RAND = 110

def korn(h, w, seed):
    r = np.random.default_rng(seed); k = np.zeros((h, w), np.float32)
    for s, f in ((.65, .8), (1.15, 1.), (2.4, .35)):
        n = g(r.standard_normal((h, w)).astype(np.float32), s); k += f * n / n.std()
    return (.5 + .5 * np.tanh(k / k.std() * .85)).astype(np.float32)
def flecken(h, w, gr, seed):
    n = g(np.random.default_rng(seed).standard_normal((h // 8 + 2, w // 8 + 2)).astype(np.float32), gr / 8)
    return cv2.resize(n / n.std(), (w, h), interpolation=cv2.INTER_CUBIC)
def felder(h, w, seed=1):
    K = g(korn(h, w, seed + 3), .4) - .5; return K / K.std() * .27, flecken(h, w, 70, seed)
def einfach(rgb):
    h, w = rgb.shape[:2]; k = cv2.resize((np.clip(rgb, 0, 1) * 255).astype(np.uint8), (w // 2, h // 2), interpolation=cv2.INTER_AREA)
    k = cv2.bilateralFilter(cv2.pyrMeanShiftFiltering(k, 7, 17), 9, 22, 5); return cv2.resize(k, (w, h), interpolation=cv2.INTER_CUBIC).astype(np.float32) / 255

def weich(rgb, hi, himmel, F, nacht=False, menge=None, kante=.35):
    """rgb: Vorlage, hi: Himmel allein, himmel: Maske des Himmels, F: Korn und Flecken, menge: 1 malen, 0 Papier"""
    K, grob = F; hm = g(himmel, .7)[..., None]; e = einfach(rgb); gr0 = rgb @ LUM
    fein = np.clip((g(np.abs(g(gr0, .8) - g(gr0, 5)), 4) - .05) / .06, 0, 1)[..., None]      # Haus, Leuchtturm, Tiere behalten ihre Form
    q = e * (1 - .75 * fein) + g(rgb, .9) * .75 * fein; gr = (q @ LUM)[..., None]; q = np.clip(gr + (q - gr) * 1.42, 0, 1)
    s = g(hi, 9); sg = (s @ LUM)[..., None]; s = np.clip(sg + (s - sg) * 1.2, 0, 1)
    if not nacht:   # Tonkurve weich zwischen Himmel und Land wechseln, sonst zerfallen blasse Berge
        hw = np.clip(g(himmel, 28), 0, 1)[..., None]; f = lambda v: (.15 + .85 * v ** .80) * (1 - hw) + (.2 + .8 * v) * hw; q = f(q); s = f(s)
    q = q * (1 - hm) + s * hm; T = np.maximum(-np.log(np.clip(q / PAPIER / .985, .03, 1)), 0)
    m = np.clip(1 + K * (.50 - .16 * hm[..., 0]) + grob * .025, .25, 1.8)[..., None]
    d = np.clip(T.mean(2, keepdims=True) / 1.1, 0, 1); m = 1 + (m - 1) * (1 - .6 * d)         # bei kräftigem Druck füllt sich das Papier
    ge = e @ LUM; r = np.clip((g(ge, 5) - ge) / .12, 0, 1) * (1 - hm[..., 0]); A = T * (1 + kante * .35 * r[..., None]) * m
    if menge is not None and not nacht: A = A * np.clip(menge + K * .22 * (menge < 1) * (menge > 0), 0, 1)[..., None]
    b = np.clip(np.exp(-A) * PAPIER, 0, 1)
    if nacht:
        b = np.clip(b + np.clip(hi - g(hi, 30), 0, 1) * himmel[..., None] * .9, 0, 1)          # Sterne und Mond
        if menge is not None: b = b * menge[..., None] + (1 - menge[..., None]) * NACHT
    return b

def lade(f): return cv2.imread(f)[..., ::-1].astype(np.float32) / 255
def webp(b, f, q): cv2.imwrite(f, (np.clip(b, 0, 1)[..., [2, 1, 0] + ([3] if b.shape[2] == 4 else [])] * 255 + .5).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, q])

def tierflecken(name, land, tier, himmel, mass):
    """Wo unterscheiden sich die Bilder mit und ohne Tiere? Weg fallen Vögel, die auf der Suche oder den Symbolen saßen, Ast und Pfähle, Angeschnittenes und bloßer Schimmer"""
    ort = name.split('-')[0]; h, w = himmel.shape; d = np.abs(tier - land).max(2); roh = (d > .07).astype(np.uint8)
    n, lb, st, _ = cv2.connectedComponentsWithStats(cv2.dilate(roh, np.ones((15, 15)))); L = []
    for i in range(1, n):
        x, y, b, hh, _ = st[i]; teil = (lb[y:y + hh, x:x + b] == i) & (roh[y:y + hh, x:x + b] > 0); a = teil.sum()
        if a < 260 or b > .22 * w or x <= 2 or x + b >= w - 2 or y + hh >= h - 2: continue
        if (d[y:y + hh, x:x + b][teil] > .16).mean() < .3: continue
        fuss = himmel[max(0, y + int(hh * .8)):min(h, y + hh + 6), x:x + b]
        if (fuss > .5).mean() > .6: continue
        if any(abs(y + hh - 2 * m[1]) < 30 and x + b > 2 * m[0] and x < 2 * m[2] for m in mass['menue']) and hh < .06 * h: continue
        if ort == 'see' and hh > 1.35 * b and x > .6 * w: continue                               # Pfähle im See
        deckung = lambda k: max([0] + [max(0, min(x + b, 2 * r[2]) - max(x, 2 * r[0])) * max(0, min(y + hh, 2 * r[3]) - max(y, 2 * r[1])) for r in mass[k]])
        L.append((x, y, b, hh, lb == i, 's' if deckung('s') > deckung('v') else 'v'))
    return sorted(L, key=lambda e: -e[2] * e[3])[:7]

def eins(a):
    name, von, ziel = a; fm = name.split('-')[-1]; nacht = '-nacht-' in name; mass = json.load(open(f'{von}/{name}.json'))
    land, hi, tier = (lade(f'{von}/{name}-{k}.png') for k in ('land', 'himmel', 'tiere')); h, w = land.shape[:2]
    ma = lade(f'{von}/{name}-maske.png'); himmel = (np.minimum(ma[..., 0], ma[..., 2]) - ma[..., 1] > .5).astype(np.uint8); himmel = cv2.morphologyEx(himmel, cv2.MORPH_OPEN, np.ones((3, 3)))
    n, lb, st, _ = cv2.connectedComponentsWithStats(himmel); himmel = np.where((st[:, 4] < 400)[lb], 0, himmel)
    himmel = himmel.astype(np.float32)
    F = felder(h, w); mg = None
    if mass['held']:
        k = 2; y = np.arange(h)[:, None] + flecken(h, w, 60, 8) * 7 + flecken(h, w, 220, 9) * 7; von_, bis = (mass['held'] + 8) * k, (mass['hoch'] - 14) * k
        mg = np.clip((bis - y) / (bis - von_), 0, 1); mg = mg * mg * (3 - 2 * mg); himmel = np.where(np.arange(h)[:, None] > mass['held'] * k * .98, 0, himmel).astype(np.float32)
    b = weich(land, hi, himmel, F, nacht, mg); z = BREITE[fm] / w; H = round(h * z)
    webp(cv2.resize(b, (BREITE[fm], H), interpolation=cv2.INTER_AREA), f'{ziel}/{name}.webp', GUETE[fm]); T = []
    for i, (x, y, tb, th, m, art) in enumerate(tierflecken(name, land, tier, himmel, mass)):
        x0, y0, x1, y1 = max(0, x - RAND), max(0, y - RAND), min(w, x + tb + RAND), min(h, y + th + RAND); S = np.s_[y0:y1, x0:x1]
        t = weich(tier[S], hi[S], himmel[S] * (1 - cv2.dilate(m[S].astype(np.uint8), np.ones((3, 3)))).astype(np.float32), [f[S] for f in F], nacht, None if mg is None else mg[S])
        al = np.clip(g(cv2.dilate(m[S].astype(np.float32), np.ones((9, 9))), 5) * 1.15, 0, 1); r = 24; u = np.s_[max(0, y - r - y0):y - y0 + th + r, max(0, x - r - x0):x - x0 + tb + r]
        t, al = t[u], al[u]; X, Y = max(x0, x - r), max(y0, y - r); q = np.dstack([t, al]); hh, bb = al.shape
        f = f'{name}-t{i}.webp'; webp(cv2.resize(q, (max(1, round(bb * z)), max(1, round(hh * z))), interpolation=cv2.INTER_AREA), f'{ziel}/{f}', 74)
        T.append([round(v, 1) for v in (X / w * 100, Y / h * 100, bb / w * 100, hh / h * 100)] + [art])
    zeile = lambda y: '#' + ''.join(f'{int(v * 255 + .5):02x}' for v in b[int(y * (h - 1)) - 0:][:max(8, h // 40)].mean((0, 1)))
    os.makedirs(f'{ziel}/_teile', exist_ok=True)
    json.dump({'farben': [zeile(v) for v in (0, .35, .65, .97)], 'tiere': T, 'hoch': round(h / w, 4)}, open(f'{ziel}/_teile/{name}.json', 'w')); print(name, len(T), flush=True)

def ecke(h, w, r):
    m = np.zeros((h * 4, w * 4), np.uint8); r *= 4; H, W = h * 4, w * 4; a = 4
    cv2.rectangle(m, (a + r, a), (W - a - r, H - a), 255, -1); cv2.rectangle(m, (a, a + r), (W - a, H - a - r), 255, -1)
    for c in ((a + r, a + r), (W - a - r, a + r), (a + r, H - a - r), (W - a - r, H - a - r)): cv2.circle(m, c, r, 255, -1)
    return cv2.resize(m, (w, h), interpolation=cv2.INTER_AREA).astype(np.float32) / 255
def symbole(von, ziel):
    for i, f in enumerate(sorted(glob.glob(von + '/sym-*.png'))):
        a = lade(f); h, w = a.shape[:2]; b = weich(a, a, np.zeros((h, w), np.float32), felder(h, w, i + 3), kante=.9)
        webp(np.dstack([b, ecke(h, w, int(w * 28 / 116))]), f'{ziel}/symbol-{os.path.basename(f)[4:-4]}.webp', 84)

if __name__ == '__main__':
    if sys.argv[1] == 'symbole': symbole(*sys.argv[2:4]); sys.exit()
    von, ziel = sys.argv[1:3]; filt = sys.argv[3] if len(sys.argv) > 3 else ''; os.makedirs(ziel, exist_ok=True)
    L = [(n, von, ziel) for n in sorted(os.path.basename(f)[:-5] for f in glob.glob(von + '/*.json')) if filt in n and not os.path.exists(f'{ziel}/_teile/{n}.json')]
    with Pool(4) as p:
        for _ in p.imap_unordered(eins, L): pass
