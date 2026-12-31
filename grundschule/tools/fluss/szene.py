"""Flussszene bauen und rechnen: python3 szene.py <format> <jahreszeit> <ausgabe> [groesse=1] [proben=48] [was=alles|farbe|spiegel]
Kamera knapp über dem Wasser, Blick waagerecht nach +y. Alle Orte stehen in Bildanteilen u (0 links, 1 rechts) und Entfernung Y, deshalb passt dieselbe Szene auf jedes Format."""
import sys, os, math, time, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy, bau
from bau import *
FO, JA, AUS = sys.argv[1:4]; GR = float(sys.argv[4]) if len(sys.argv) > 4 else 1; PR = int(sys.argv[5]) if len(sys.argv) > 5 else 48; WAS = sys.argv[6] if len(sys.argv) > 6 else "alles"
RUHIG = os.environ.get('STIL') == 'ruhig'   # Vergleichsfassung im Stil der Schilflandschaft
WI, HE, FR, SO = [JA == j for j in ("winter", "herbst", "fruehling", "sommer")]
# format.json: W, H Bildmaße in CSS-Punkten. m: Punkte je Meter an der Scheibe (Y = 3). wl: Wasserlinie, yh: Horizont. ufer: Y → u links, u rechts
import json
FORMAT = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'format.json')))
K = FORMAT[FO]; W, H = K["W"], K["H"]; f = K["m"] * 3.0; AUGE = (K["wl"] - K["yh"]) / K["m"]; FERN = 1.0
YN = 1.05 if FO != 'tablet' else .5   # nächster Boden: das hohe Bild des Tablets schaut steiler nach unten
X_ = lambda u, Y: (np.asarray(u) - .5) * W / f * Y
def glatt(T):
    a = np.array(T, float); Yq = np.linspace(a[0, 0], a[-1, 0], 900); from scipy.interpolate import PchipInterpolator; p = PchipInterpolator(a[:, 0], a[:, 1]); return lambda Y: np.where(Y < a[0, 0], a[0, 1], p(np.clip(Y, a[0, 0], a[-1, 0])))
uL, uR = glatt(K["L"]), glatt(K["R"]); LI = lambda Y: X_(uL(Y), Y); RE = lambda Y: X_(uR(Y), Y)
TAB = np.random.default_rng(5).random((256, 256))
def rau(x, y):
    xi, yi = np.floor(x).astype(int), np.floor(y).astype(int); a, b = x - xi, y - yi; a, b = a * a * (3 - 2 * a), b * b * (3 - 2 * b); g = lambda i, j: TAB[i & 255, j & 255]
    return (g(xi, yi) * (1 - a) + g(xi + 1, yi) * a) * (1 - b) + (g(xi, yi + 1) * (1 - a) + g(xi + 1, yi + 1) * a) * b
def fbm(x, y, n=4):
    s, a = 0, .5
    for _ in range(n): s = s + a * rau(x, y); x, y, a = x * 2.03 + 7.1, y * 2.03 + 3.3, a * .5
    return s
ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
def boden(X, Y):
    """Höhe des Geländes. Links flache Kiesbank, rechts Steilufer, dazwischen Bucht, Kiesschwelle und Kolk"""
    X, Y = np.asarray(X, float), np.asarray(Y, float); l, r = LI(Y) + (fbm(Y * 1.3, X * 0 + 2) - .47) * .35, RE(Y) + (fbm(Y * 1.6, X * 0 + 9) - .47) * .3; b = np.maximum(r - l, .4); t = (X - l) / b
    tief = .15 * ss(0, .10, t) - .085 * ss(.17, .29, t) + .39 * ss(.33, .62, t); tief = tief * (1 - ss(.90, 1.0, t)) ; tief = np.minimum(tief, .47)
    fernflach = ss(4.5, 12, Y); tief = tief * (1 - .45 * fernflach) + .05 * fernflach * ss(0, .1, t) * (1 - ss(.9, 1, t))
    z = -tief - (fbm(X * 2.2, Y * 2.2) - .47) * .07 * ss(0, .08, t) * (1 - ss(.92, 1, t))
    dl = l - X; dr = X - r; kies = ss(3.6, 5, Y) * (1 - ss(9.5, 12.5, Y)); st = ss(6.2, 8.2, Y) * (1 - ss(12.2, 15.5, Y))
    zl = (1 - kies) * (.30 * ss(0, .5, dl) + .35 * ss(.4, 3, dl)) + kies * (.11 * ss(0, .5, dl) + .10 * ss(.6, 1.6, dl) + .55 * ss(1.7, 3.6, dl)) + (fbm(X * 1.1, Y * 1.1) - .47) * .28 * ss(.1, 1.5, dl)
    zr = (1 - st) * (.22 * ss(-.02, .22, dr) + (.30 + .45 * ss(13, 20, Y)) * ss(.2, 2.2, dr)) + st * ((.95 + .35 * fbm(Y * .9, Y * 0 + 4)) * ss(.02, .34 + .25 * fbm(Y * 2.1, Y * 0 + 7), dr) + .3 * ss(.5, 3, dr)) + (fbm(X * 1.1, Y * 1.1 + 5) - .47) * .22 * ss(.15, 1.2, dr)
    weit = ss(24, 60, Y); z = np.where(dl > 0, zl, np.where(dr > 0, zr, z)); return z + weit * .8 * np.where((dl > 0) | (dr > 0), 1, 0) + ss(48, 128, Y) * (7 + 5 * (fbm(X * .02 + 4, Y * .01, 2) - .4) * 2)
def am_land(X, Y): return (LI(Y) - X), (X - RE(Y))

neu(); sc = bpy.context.scene; t0 = time.time()
def saat(n): rng.bit_generator.state = np.random.default_rng(n).bit_generator.state   # gleiche Wurzeln, Äste und Bäume in jeder Jahreszeit
def uhr(s): print(f"[{time.time() - t0:6.1f}s] {s}", flush=True)
# ---------------------------------------------------------------- Farben je Jahreszeit
S1 = 1. if WI else 0.
GRAS0 = ["#3f4f22", "#4b5a28"] if not WI else ["#6b6040", "#7a6c48"]
GRAS1 = {"fruehling": ["#86ad3e", "#9cc04a", "#76a03a"], "sommer": ["#7c9d3e", "#93ab4c", "#a9b160"], "herbst": ["#a69a4a", "#b59a52", "#8c8c40", "#c0a868"], "winter": ["#b3a27a", "#a08d64", "#c2b48f"]}[JA]
KRAUT = {"fruehling": ["#6f9c36", "#83ac42", "#5e8a30"], "sommer": ["#4f7c2e", "#64903a", "#456f2a"], "herbst": ["#a39a38", "#c48c32", "#7f8a36", "#c8602a"], "winter": ["#7a6242", "#8b7350", "#64503a"]}[JA]
ERLE = {"fruehling": ["#7fae3c", "#94bd48", "#6c9c34"], "sommer": ["#3f6b2b", "#527f35", "#355c26"], "herbst": ["#cf9c2c", "#d87c2a", "#c65a28", "#a89c36"], "winter": ["#6b5636"]}[JA]
WEIDE = {"fruehling": ["#a5bf56", "#b7cb68", "#93b04a"], "sommer": ["#7d9a55", "#93ab6a", "#6b8a48"], "herbst": ["#e2b836", "#eecb4c", "#cca034"], "winter": ["#8a7a50"]}[JA]
BUNT = {"fruehling": ["#8fbb46", "#a3c955", "#7aa93e"], "sommer": ["#4a7a30", "#5f8d3c", "#3e6a2a"], "herbst": ["#dc7626", "#e9a02f", "#c44824", "#f0bc3e"], "winter": ["#7a5f3e"]}[JA]
LAUB = 0. if WI else .55 if FR else .92 if HE else 1.
# ---------------------------------------------------------------- Material
blatt = m_blatt("blatt", .55 * S1); gras = m_blatt("gras", .30 * S1, .35, .55); wasserblatt = m_blatt("unterwasser", 0, .5, .4)
rinde_e = m_rinde("erle", "#3b342b", "#7a6d5c", .75, .8 * S1); rinde_w = m_rinde("weide", "#4a3f30", "#94866c", .45, .8 * S1); totholz = m_rinde("totholz", "#3b2d20", "#7d6a50", .95, .9 * S1, 14, (.2, .8, 1)); ast_m = m_rinde("ast", "#54493c", "#9a8d7a", .25, .9 * S1, 26, (.16, .8, 1))
st_nass, st_moos = m_stein("stein", .0, .9 * S1), m_stein("moosstein", .95, .95 * S1)
def m_erde():
    n = Netzwerk("boden"); c = n.farbe(); at = n.k("ShaderNodeSeparateColor"); n.v(c, at.inputs[0]); gr, ki, sa = at.outputs[0], at.outputs[1], at.outputs[2]   # Gras, Kies, Steilwand
    g = n.misch(n.rausch(9, 6), hexf("#46521f") if not WI else hexf("#6d6346"), hexf({"fruehling": "#7d9a3c", "sommer": "#7a8f3e", "herbst": "#9c8a48", "winter": "#8f8260"}[JA])); e = n.misch(n.rausch(5, 7), hexf("#4d3b28"), hexf("#86694a")); k = n.misch(n.rausch(30, 5), hexf("#6d6250"), hexf("#b5a68a"))
    m2 = n.k("ShaderNodeMapping"); m2.inputs["Scale"].default_value = (1, 1, 7); n.v(n.ort(), m2.inputs[0]); w = n.misch(n.weich(n.rausch(1.3, 7, .62, m2.outputs[0]), .3, .7), hexf("#54402c"), hexf("#a58a66")); w = n.misch(n.weich(n.rausch(16, 6, .7), .5, .72), w, n.misch(.5, w, hexf("#3d3123"))); w = n.misch(n.weich(n.rausch(3.1, 5), .55, .7), w, hexf("#55602f") if not WI else hexf("#6d6346"))
    fb = n.misch(n.weich(n.r("ADD", gr, n.r("MULTIPLY", n.r("SUBTRACT", n.rausch(7, 5), .5), .6)), .35, .6), e, g); fb = n.misch(ki, fb, k); fb = n.misch(sa, fb, w)
    nass = n.weich(n.r("ADD", n.z(), n.r("MULTIPLY", n.rausch(9, 3), .05)), .09, .03); fb = n.misch(n.r("MULTIPLY", nass, .6), fb, n.misch(1., fb, hexf("#8f7d60"), 'MULTIPLY'))
    unter = n.weich(n.z(), .0, -.03); sand = n.misch(n.rausch(90, 4, .7), hexf("#5f5340"), hexf("#a3916c")); sand = n.misch(n.weich(n.rausch(2.5, 5), .45, .65), sand, n.misch(.55, sand, hexf("#4a4a2c"))); fb = n.misch(unter, fb, sand)
    return n.fertig(n.flaeche(fb, .85, n.buckel(n.rausch(22, 7, .65), .6, .03), .2), .97 * S1, .42, .78)
# ---------------------------------------------------------------- Gelände: feines Netz in Bildanteilen
def gelaende():
    nu, ny = 720, 620; u = np.linspace(-.45, 1.45, nu); Y = YN * (130 / YN) ** np.linspace(0, 1, ny); U, YY = np.meshgrid(u, Y); XX = X_(U, YY); Z = boden(XX, YY); dl, dr = am_land(XX, YY)
    kies = ss(3.4, 4.8, YY) * (1 - ss(10, 13, YY)) * (1 - ss(1.4, 2.4, dl)) * (dl > -.3); st = ss(6.4, 8, YY) * (1 - ss(12, 14.5, YY)); wand = st * (dr > -.1) * (1 - ss(.30, .46, dr + (fbm(YY * 3, YY * 0) - .5) * .25)); gr = np.where(dl > 0, ss(.15, .6, dl) * (1 - kies), ss(.1, .4, dr)) * (1 - wand)
    ein = wand * (fbm(XX * 6, Z * 14 + YY * 2) - .5) * .12; V = np.stack([XX + ein, YY, Z + wand * (fbm(YY * 5, Z * 3) - .5) * .1], -1).reshape(-1, 3); i = (np.arange(ny - 1)[:, None] * nu + np.arange(nu - 1)[None]).ravel(); F = np.stack([i, i + 1, i + nu + 1, i + nu], 1)
    netz("gelaende", V, F, m_erde(), np.stack([gr, kies, wand], -1).reshape(-1, 3), True)
gelaende(); uhr("Gelände")
def punkte(n, y0, y1, wo, u0=-.12, u1=1.12, dichte=1.):
    """n Zufallspunkte, gleichmäßig auf dem Boden, gefiltert mit wo(X, Y, z, dl, dr)"""
    Y = np.sqrt(rng.random(n) * (y1 ** 2 - y0 ** 2) + y0 ** 2); X = X_(u0 + (u1 - u0) * rng.random(n), Y); z = boden(X, Y); dl, dr = am_land(X, Y); w = wo(X, Y, z, dl, dr); w = w if w.dtype == bool else rng.random(n) < w; return np.stack([X, Y, z], 1)[w]
def verteile(name, arten, P, g, **q):
    if len(P) == 0: return
    k = rng.integers(0, len(arten), len(P)); g = np.broadcast_to(g, len(P))
    for i, a in enumerate(arten):
        w = k == i
        if w.any(): streue(f"{name}{i}", a, P[w], g[w], **{s: (v[w] if hasattr(v, "__len__") else v) for s, v in q.items()})
P1 = lambda u, Y, dz=0.: np.array([[float(X_(u, Y)), Y, float(boden(X_(u, Y), Y)) + dz]])
# ---------------------------------------------------------------- Steine und Kies
kiesel = [stein(f"kiesel{i}", st_nass, 10 + i, .55, 3) for i in range(14)]; grau = m_stein("grau", .0, .9 * S1, hell=.62); brocken = [fels(f"brocken{i}", grau, 40 + i, .78, 7 if GR > 1 else 6, 13 + i, .045 + .012 * (i % 3)) for i in range(7)]; glattst = [fels(f"glatt{i}", st_nass, 60 + i, .62, 5, 9, .13, .07) for i in range(6)]
fl = lambda n, s=.35: rng.normal(0, s, (n, 2))
def kies(n, y0, y1, wo, a, b, tief=.25, p=2.2):
    P = punkte(n, y0, y1, wo); g = a + (b - a) * rng.random(len(P)) ** p; P[:, 2] += g * (.30 - tief * rng.random(len(P))); verteile(f"kies{n}{a}", kiesel, P, g, neig=fl(len(P)))
unterw = lambda X, Y, z, dl, dr: (z < .015) & (dl < .05) & (dr < .05)
fleck = lambda X, Y: fbm(X * 1.7 + 3, Y * 1.7, 3)
q = {"breit": 1, "tablet": .75}.get(FO, .45)
kies(int(60000 * q), min(1.1, YN + .05), 5, lambda X, Y, z, dl, dr: unterw(X, Y, z, dl, dr) * np.where(fleck(X, Y) > .36, .95, .35), .007, .034)
kies(int(16000 * q), min(1.1, YN + .05), 9, lambda X, Y, z, dl, dr: unterw(X, Y, z, dl, dr) * np.where(fleck(X, Y) > .47, .75, .05), .03, .085)
kies(int(2600 * q), 1.3, 14, lambda X, Y, z, dl, dr: unterw(X, Y, z, dl, dr) * np.where(fleck(X, Y) > .45, .45, .08), .08, .17, .3)
bank = lambda X, Y, z, dl, dr: (Y > 3.5) & (Y < 12.5) & (dl > -.3) & (dl < 2.3)
kies(int(60000 * q), 3.5, 12.5, lambda X, Y, z, dl, dr: bank(X, Y, z, dl, dr) * (1 - ss(1.5, 2.3, dl)) * .95, .015, .07)
kies(int(9000 * q), 3.5, 12.5, lambda X, Y, z, dl, dr: bank(X, Y, z, dl, dr) * (1 - ss(1.3, 2.4, dl)) * .5, .05, .16)
kies(int(16000 * q), YN, 3.8, lambda X, Y, z, dl, dr: (((dl > -.05) & (dl < .30)) | ((dr > -.05) & (dr < .10))) * .8, .008, .045)
# große Steine: u, Y, Größe, z des Mittelpunkts. Trittsteine für Wasseramsel und Gebirgsstelze
ST = K['steine'] if not RUHIG else [K['steine'][i] for i in (0, 3, 7, 10, 12)]; MOOS = []
# Der Stein ist so groß, dass er vom Bett bis über das Wasser reicht: g ist die sichtbare Breite
for i, (u, Y, g, _) in enumerate(ST):
    d = -min(0., float(boden(X_(u, Y), Y))); G = max(g * 1.15, (d + g * .44) / .60); q0 = np.array([float(X_(u, Y)), Y, g * .44 - G * .30]); gi = rng.random() * 6; ne = fl(1, .10); streue(f"gross{i}", brocken[i % len(brocken)], q0[None], [G], gier=gi, neig=ne); Q, M = oberseite(brocken[i % len(brocken)], q0, G, gi, ne[0], int(26000 * min(1, G)), saat=i, dichte=(.50, .57, .47, .62)[i % 4]); MOOS.append((Q, M))
P = punkte(int(130000 * q), min(1.1, YN + .05), 3.6, lambda X, Y, z, dl, dr: unterw(X, Y, z, dl, dr) * np.where(fleck(X, Y) > .30, .9, .4)); g = .004 + .010 * rng.random(len(P)); P[:, 2] += g * .1; verteile("grus", kiesel[:6], P, g, neig=fl(len(P)))
STU = [(.52, 2.95, .22), (.31, 2.95, .20), (.41, 2.75, .13), (.60, 2.35, .12), (.70, 3.1, .22), (.215, 2.75, .13), (.36, 2.5, .30), (.56, 2.15, .26), (.63, 2.75, .36), (.75, 2.6, .30), (.80, 3.3, .40), (.47, 3.4, .28), (.265, 2.7, .16), (.69, 4.3, .4), (.42, 2.0, .16), (.86, 2.3, .24), (.585, 3.9, .34)]
for i, (u, Y, g) in enumerate(STU): p = P1(u, Y, g * .16); p[0, 2] = min(p[0, 2], -.03 - g * .30); streue(f"grund{i}", (glattst + brocken[:2])[i % 8], p, [g], gier=rng.random() * 6, neig=fl(1, .15))
uhr("Steine")
# ---------------------------------------------------------------- Kräuter
wind = (.15, .9)
horst = [grashorst(f"horst{i}", gras, 70, .30, .006, GRAS0, GRAS1, .07) for i in range(5)]; kurz = [grashorst(f"kurz{i}", gras, 60, .11, .005, GRAS0, GRAS1, .10, (.2, 1.3)) for i in range(4)]
segge = [grashorst(f"segge{i}", gras, 150, .55, .008, GRAS0, GRAS1, .10, (.35, 1.75)) for i in range(3)]
rispe = dict(n=9, l=.16, stiel=["#8a9a52"] if not (HE or WI) else ["#b39c66"], f={"fruehling": ["#8fa35c"], "sommer": ["#b79a86", "#c4ae8e", "#a98a84"], "herbst": ["#c9b184", "#b89c6c"], "winter": ["#c8b58e", "#b09a72"]}[JA])
rohr_g = [grashorst(f"rohrglanz{i}", gras, 60, 1.05, .014, GRAS0, GRAS1, .12, (.08, .65), None if FR else rispe) for i in range(3)]
land = lambda X, Y, z, dl, dr: (z > .05) & ((dl > .1) | (dr > .1))
wiese = lambda X, Y, z, dl, dr: land(X, Y, z, dl, dr) & ~(bank(X, Y, z, dl, dr) & (dl < 1.75 + (fbm(X * 2, Y * 2) - .5) * 1.2) & (dl > 0)) & ~((dr > 0) & (dr < .30) & (Y > 6.4) & (Y < 13.5))
waldboden = lambda X, Y, dl: (dl > 0) & (Y < 3.6) & (fbm(X * 2 + 1, Y * 2) > .33)
P = punkte(int(30000 * q), 1.05, 12, lambda *a: wiese(*a) & ~waldboden(a[0], a[1], a[3])); P = P[rng.random(len(P)) < .55]; verteile("kurz", kurz, P, .6 + 1.5 * rng.random(len(P)) ** 2, neig=fl(len(P), .2))
P = punkte(int(9000 * q), 1.05, 14, lambda *a: wiese(*a) * np.where(waldboden(a[0], a[1], a[3]), .02, np.where(fleck(a[0] + 9, a[1]) > .46, .6, .1))); verteile("horst", horst, P, .6 + .8 * rng.random(len(P)), neig=fl(len(P), .1))
P = punkte(26000, 11, 46, wiese); verteile("fern", horst, P, 1.2 + 1.2 * rng.random(len(P)))
P = punkte(int(5200 * q), 2, 13, lambda X, Y, z, dl, dr: land(X, Y, z, dl, dr) * np.where((dl > 1.6) & (dl < 3.4) & (Y > 4) | (dr > .25) & (dr < 1.1) & (Y > 5), .07, .0)); verteile("rohrg", rohr_g, P, .75 + .45 * rng.random(len(P)))
P = punkte(int(2600 * q), 1.4, 16, lambda X, Y, z, dl, dr: land(X, Y, z, dl, dr) * np.where((dl > .05) & (dl < .5) & (Y > 3.4) & (Y < 4.2) | (dr > .12) & (dr < .6) & (Y < 6) | (dl > .8) & (dl < 1.6) & (Y > 7), .10, 0.)); verteile("segge", segge, P, .5 + .55 * rng.random(len(P)))
klee = [grossblatt(f"klee{i}", blatt, 14, .10, .035, KRAUT) for i in range(3)] if not WI else []; krautig = [staude(f"kraut{i}", blatt, .26, 6, ("oval", (.07, .05, .09)[i], (.035, .014, .04)[i], 10, KRAUT), None, .5) for i in range(3)] if not WI else []
if krautig:
    P = punkte(int(9000 * q), 1.05, 9, lambda *a: wiese(*a) * np.where(fleck(a[0] + 4, a[1] * 1.3) > .42, .8, .15)); verteile("klee", klee, P, .7 + .8 * rng.random(len(P)), neig=fl(len(P), .15))
    P = punkte(int(4200 * q), 1.05, 13, lambda *a: wiese(*a) * np.where(fleck(a[0] + 14, a[1] * 1.3) > .45, .8, .15)); verteile("krautig", krautig, P, .6 + .9 * rng.random(len(P)), neig=fl(len(P), .15))
if RUHIG:   # hohe Gräser rahmen das Bild, Halme hängen über
    hg = [grashorst(f"hochgras{i}", gras, 46, 1.25, .013, GRAS0, GRAS1, .16, (.06, .95), rispe if i < 2 else None) for i in range(5)]
    P = punkte(9000, 2.6, 16, lambda X, Y, z, dl, dr: (z > .0) * np.where((dl > .12) & (dl < 3.5) | (dr > .10) & (dr < 3.5), .30, 0.) * ((Y > 3.1) | (dl > .45) | (dr > .35))); verteile("hochgras", hg, P, (.55 + .5 * rng.random(len(P))) * np.where(P[:, 1] < 4, .75, 1.), neig=fl(len(P), .08))
farne = [farn(f"farn{i}", blatt, 11 if not WI else 7, .62, KRAUT if not WI else ["#8b6a42", "#775636"]) for i in range(2)]
pest = [grossblatt(f"pest{i}", blatt, 9, .5, .42, KRAUT if not HE else ["#9a963e", "#7f8a3a", "#b58a3c"]) for i in range(2)] if not WI else []
hoch = []
if SO: hoch = [staude("maedesuess", blatt, 1.1, 7, ("oval", .13, .06, 13, KRAUT), ("dolde", .07, ["#f3edd2", "#fbf6e2"]), .2), staude("weiderich", blatt, 1.0, 7, ("lanze", .09, .022, 22, KRAUT), ("aehre", .24, ["#a8388f", "#bd4fa4", "#93307f"]), .15), staude("dost", blatt, 1.1, 6, ("lanze", .12, .035, 14, KRAUT), ("dolde", .06, ["#c793a5", "#d6a8b4"]), .15)]
if HE: hoch = [staude("maedesuess", blatt, 1.0, 7, ("oval", .12, .055, 10, KRAUT), ("dolde", .05, ["#8a6a42", "#a5834f"]), .2), staude("weiderich", blatt, .95, 7, ("lanze", .08, .02, 16, ["#b5532f", "#c4743a", "#8d8a3a"]), ("aehre", .2, ["#7a5234", "#93643c"]), .15)]
if FR: hoch = [staude("jung", blatt, .5, 8, ("oval", .10, .05, 10, KRAUT), None, .3), staude("schaumkraut", blatt, .34, 9, ("oval", .03, .012, 7, KRAUT), ("stern", .022, ["#e6d3e6", "#f3e8f2"]), .2)]
if WI: hoch = [staude("duerr", gras, .9, 6, ("lanze", .05, .012, 5, KRAUT), ("dolde", .05, ["#8d7452", "#6f583c"]), .2, "#8a7350")]
dotter = grossblatt("dotter", blatt, 16, .20, .10, ["#5f8a2c", "#74a038"], (12, ["#f2c318", "#f8d534"], .038)) if FR else grossblatt("dotter", blatt, 12, .20, .10, KRAUT) if not WI else None
iris = grashorst("iris", gras, 16, .75, .028, ["#4c6630"], GRAS1, .07, (.05, .45)) if not WI else None
HO = [(.05, 6.2), (.02, 7.4), (.085, 7.9), (.13, 9.2), (.16, 10.5), (.07, 10.8), (.955, 5.4), (.985, 6.3), (.93, 7.6), (.975, 8.8), (.90, 9.2), (.84, 11.4), (.93, 11.6), (.78, 13), (.23, 12.6), (.29, 14)]
for i, (u, Y) in enumerate(HO if not RUHIG else HO[::4]):
    if len(hoch): n = 5; P = np.vstack([P1(u + .012 * rng.normal(), Y + .35 * rng.normal()) for _ in range(n)]); streue(f"hoch{i}", hoch[i % len(hoch)], P[P[:, 2] > .08], (.8 + .4 * rng.random(n))[P[:, 2] > .08])
def setze(name, art, L):
    if art is None or not len(art if isinstance(art, list) else [art]): return
    for i, (u, Y, g) in enumerate(L): a = art[i % len(art)] if isinstance(art, list) else art; p = P1(u, Y, -.01); streue(f"{name}{i}", a, p, [g])
setze("farn", farne, [(.028, 3.0, .62), (-.01, 2.5, .6), (.085, 4.2, .85), (.975, 3.3, .8), (.995, 4.3, 1.), (.955, 4.6, .8), (.02, 4.9, 1.1), (1.0, 2.5, .7)])
setze("pest", pest, [(.045, 5.3, 1.1), (.095, 6.4, 1.), (.015, 6.0, 1.2), (.925, 4.9, .9), (.965, 5.7, 1.1), (.12, 7.6, 1.)])
setze("dotter", dotter, [(.142, 3.5, 1.), (.105, 3.0, .9), (.918, 3.05, .85), (.162, 4.1, 1.1), (.925, 4.1, 1.), (.07, 2.35, .7)])
setze("iris", iris, [(.150, 3.85, 1.), (.128, 4.3, 1.1), (.932, 3.9, 1.), (.17, 4.6, .9), (.945, 5.1, 1.1)])
Y = 6.6 + 7 * rng.random(int(900 * q)); xk = np.linspace(-.1, 1.0, 120)[None] + RE(Y)[:, None]; zk = boden(xk, np.repeat(Y[:, None], 120, 1)); j = np.argmax(zk > zk.max(1)[:, None] * .84, 1); P = np.stack([xk[np.arange(len(Y)), j], Y, zk[np.arange(len(Y)), j] - .02], 1); verteile("kante", horst + segge[:1], P, .55 + .5 * rng.random(len(P)), neig=np.stack([-.55 - .5 * rng.random(len(P)), -.25 + .2 * rng.random(len(P))], 1))
uhr("Kräuter")
saat(100)
# ---------------------------------------------------------------- unter Wasser
hf = [flut(f"hahnenfuss{i}", wasserblatt, 46, 1.15, ["#46592a", "#5c7034", "#38491f", "#6d7c40"] if not WI else ["#3d4f28", "#4b5c30"], .0016, 7) for i in range(2)]; qm = [flut(f"quellmoos{i}", wasserblatt, 30, .22, ["#26381a", "#364c22", "#475c2c"], .0045, 7, .2) for i in range(2)]
for i, (u, Y, g) in enumerate([(.60, 3.35, .62), (.70, 3.85, .72), (.585, 5.2, .8), (.70, 6.2, .9)]): p = P1(u, Y, .0); streue(f"hf{i}", hf[i % 2], p, [min(g, 1.25) * (.8 if WI else 1)], gier=-1.571 + .2 * rng.normal())
for i, (u, Y, g) in enumerate([(.52, 2.75, .9), (.645, 2.65, 1.), (.775, 2.8, 1.), (.82, 3.4, 1.1)]): p = P1(u, Y, .05); streue(f"qm{i}", qm[i % 2], p, [g], gier=-1.571 + .25 * rng.normal())
saat(101)
# Erlenwurzeln am rechten Ufer und der gesunkene Ast
def wurzeln(u, Y, n, l, name):
    S = Sammler(); o = P1(u, Y)[0]
    for i in range(n):
        a = math.pi + rng.normal(0, .75); k = 14; t = np.linspace(0, 1, k); L = l * (.5 + .7 * rng.random()); x = L * (t ** .8) * math.cos(a); y = L * (t ** .8) * math.sin(a) * .7 - .10 * t; z = .22 - (.30 + .30 * rng.random()) * t ** 1.4 + .05 * np.sin(t * 6 + rng.random() * 6); P = np.stack([x, y, z], 1) + rng.normal(0, .012, (k, 3)); dk = .008 + .035 * rng.random() ** 2.5; V, F = rohr(P, dk * (1 - .75 * t), 7); S.dazu(V + np.array([o[0], o[1], 0]), F, (.5,) * 3)
        if rng.random() < .5:
            m = 60; j = rng.integers(5, k, m); Q = P[j] + np.array([o[0], o[1], 0]); S.dazu(*blaetter(Q, rng.normal(0, 1, (m, 3)) + np.array([.6, 0, -.6]), rng.normal(0, 1, (m, 3)), .05 + .08 * rng.random(m), np.full(m, .0022), farben(m, ["#8a4a30"]), "lanze", 0, .3))
    S.netz(name, rinde_e, True)
wurzeln(.905, 3.5, 34, .55, "wurzel1"); wurzeln(.915, 4.6, 34, .7, "wurzel2"); wurzeln(.885, 7.0, 30, .8, "wurzel3")
def knorren(P, R, name, mat, aeste=(), n=16, knubbel=.35):
    """Ast oder Stamm entlang P, an beiden Enden geschlossen und rau"""
    from scipy.ndimage import gaussian_filter1d as g
    P = np.array(P, float); m = 60; t = np.linspace(0, len(P) - 1, m); Q = np.stack([np.interp(t, np.arange(len(P)), P[:, i]) for i in range(3)], 1); Q = np.vstack([Q[:1], g(Q, 3, axis=0)[1:-1], Q[-1:]]) + g(rng.normal(0, 1, (m, 3)), 4, axis=0) * R[0] * .5; R = np.interp(t, np.arange(len(R)), R)
    T = Q[-1] - Q[-3]; T /= np.linalg.norm(T); r9 = R[-1]; Q = np.vstack([Q, Q[-1] + T * r9 * .25, Q[-1] + T * r9 * .1]); R = np.r_[R, r9 * .72, r9 * .02]; V, F = rohr(Q, R, n); M = np.repeat(Q, n, 0); a = np.tile(np.arange(n) / n * TAU, len(Q)); l = np.repeat(np.r_[0, np.cumsum(np.linalg.norm(np.diff(Q, axis=0), axis=1))], n) / P[:, 0].ptp() if False else np.repeat(np.linspace(0, 1, len(Q)), n)
    w = (fbm(np.cos(a) * 1.6 + l * 9 + 5, np.sin(a) * 1.6 + l * 5 + 5, 5) - .47) * knubbel * 2.2 + (fbm(np.cos(a) * 5 + 9, np.sin(a) * 5 + l * 3 + 9, 3) - .47) * knubbel; V = M + (V - M) * (1 + w)[:, None]; S = Sammler(); S.dazu(V, F, (.5,) * 3)
    for (j, d, l, r) in aeste: a = Q[int(j * (m - 1))]; tt = np.linspace(0, 1, 9); d = np.array(d, float); A = a + d[None] * (l * tt)[:, None] + np.array([0, 0, 1.])[None] * (l * .18 * tt ** 2)[:, None] + rng.normal(0, l * .02, (9, 3)); V, F = rohr(A, r * (1 - .9 * tt), 8); S.dazu(V, F, (.5,) * 3)
    S.netz(name, mat, True)
xp = lambda u, Y, z: (float(X_(u, Y)), Y, z)
saat(102)
# Ansitz: toter Ast vom linken Ufer schräg über das Wasser
knorren([xp(.04, 4.6, .28), xp(.10, 4.4, .38), xp(.155, 4.15, .43), xp(.21, 3.95, .43), xp(.252, 3.85, .48)], [.065, .055, .042, .028, .012], "ansitz", ast_m, [(.45, (.3, .5, .8), .35, .014), (.62, (.7, -.2, .5), .30, .011), (.8, (.8, .3, .2), .22, .008), (.3, (-.1, .6, .9), .28, .013)])
# Moosiges Totholz vorn links, Versteck des Feuersalamanders
knorren([xp(-.06, 2.75, .34), xp(-.01, 2.62, .29), xp(.045, 2.5, .22), xp(.085, 2.42, .15)], [.088, .086, .078, .062], "moosholz", totholz, [(.55, (.2, -.2, .9), .07, .020)], 40, .5)
moosk = [grashorst(f"moos{i}", m_blatt("moos", .5 * S1, .3, .7), 160, .028, .0035, ["#3c4d18"], ["#7d9236", "#94a845", "#687f2c"], .045, (.1, 1.2)) for i in range(2)]
mk = [grashorst(f"mooshalm{i}", m_blatt("moos2", .5 * S1, .4, .8), 26, .016, .0028, ["#2c3a12"], ["#5f7429", "#76883a", "#4d6323"], .010, (.1, 1.1)) for i in range(3)]
for i, (Q, M) in enumerate(MOOS):
    if len(Q): M = M / np.maximum(M[:, 2:3], .3); verteile(f"polster{i}", mk, Q, .8 + .7 * rng.random(len(Q)), neig=M[:, :2])
P = punkte(int(9000 * q), 1.3, 4.2, lambda X, Y, z, dl, dr: (z > .06) & (dl > .08) & (fbm(X * 3.1, Y * 3.1) > .50)); verteile("moos", moosk, P, .7 + .8 * rng.random(len(P)))
saat(103)
# gesunkener Ast im Kolk
knorren([xp(.845, 2.9, -.10), xp(.79, 2.75, -.27), xp(.735, 2.6, -.38), xp(.68, 2.5, -.40)], [.030, .026, .020, .010], "sunken", ast_m, [(.4, (-.4, -.2, .75), .20, .009), (.65, (-.7, .2, .45), .16, .007)])
# Falllaub
if not SO:
    lm = m_blatt("falllaub", .4 * S1, .2, .7); S = Sammler(); e = np.zeros(1); S.dazu(*blaetter(np.array([[-.5, 0, 0.]]), np.array([[1., 0, .1]]), np.array([[0, 0, 1.]]), np.ones(1), np.full(1, .8), farben(1, ["#c8662a" if HE else "#a56a2e"], 0), "rund", .3, .1)); L1 = [S.netz("laub1", lm, szene=False)]
    for c in (["#dc9a2e", "#b8482a", "#ecc040"] if HE else ["#b98436", "#7a4f28", "#c99a44"]): S = Sammler(); S.dazu(*blaetter(np.array([[-.5, 0, 0.]]), np.array([[1., 0, .1]]), np.array([[0, 0, 1.]]), np.ones(1), np.full(1, .7), farben(1, [c], 0), "oval", .35, .15)); L1.append(S.netz("laub" + c, lm, szene=False))
    n = int({"herbst": 42000, "winter": 5000, "fruehling": 6000}[JA] * q); P = punkte(n, 1.05, 11, lambda X, Y, z, dl, dr: (z > .03) * .8 + (z < -.02) * (.16 if HE else .05)); P[:, 2] += .012 + (P[:, 2] > 0) * .03 * rng.random(len(P)); verteile("laub", L1, P, .035 + .035 * rng.random(len(P)), neig=fl(len(P), .35))
uhr("Wasser und Totholz")
saat(104)
# ---------------------------------------------------------------- Bäume
def baeume(name, T, L, z=-.1):
    if "baum" in K: L = [(u, Y, g * (K["baum"] if not name.startswith("wald") else K["baum"] ** .4)) for u, Y, g in L]   # am Handy niedriger, sonst steht das Datum vor Laub
    if RUHIG and not name.startswith("wald"): L = [(u, Y, g * (.72 if Y > 13 else .42)) for u, Y, g in L if Y > 9 or name == "busch"]
    for i, (u, Y, g) in enumerate(L): p = P1(u, Y, z); [streue(f"{name}{i}{j}", o, p, [g], gier=1.7 * i + .4) for j, o in enumerate(T)]
FEIN = dict(m_b=blatt, laub=LAUB)
erle = baum2("erle", rinde_e, h=6.2, breit=3.3, ansatz=.10, stamm=.085, blatt=("rund", .072, .062), farb=ERLE, saat=3, staemme=3, klumpen=24, **FEIN); erle2 = baum2("erle2", rinde_e, h=8.2, breit=3.9, ansatz=.20, stamm=.13, blatt=("rund", .078, .066), farb=ERLE, saat=8, klumpen=28, dichte=1.3, **FEIN)
weide = baum2("weide", rinde_w, h=5.4, breit=5.0, ansatz=.10, stamm=.12, blatt=("lanze", .10, .020), farb=WEIDE, saat=5, staemme=3, klumpen=24, haengt=.10, je=10, **FEIN); busch = baum2("busch", rinde_w, h=2.1, breit=2.7, ansatz=.03, stamm=.03, blatt=("lanze", .085, .019), farb=WEIDE, saat=12, staemme=6, klumpen=17, je=8, schritt=.30, **FEIN)
esche = baum2("esche", rinde_w, h=9.2, breit=5.2, ansatz=.20, stamm=.15, blatt=("oval", .095, .040), farb=BUNT, saat=21, klumpen=30, dichte=1.4, **FEIN); ahorn = baum2("ahorn", rinde_w, h=7.8, breit=5.8, ansatz=.18, stamm=.16, blatt=("rund", .11, .10), farb=BUNT, saat=33, klumpen=28, dichte=1.2, je=6, **FEIN)
fern_a = [erle2, esche, weide, ahorn, erle]; uhr("Bäume gebaut")
baeume("erle", erle, [(.045, 9.4, .60), (.965, 8.6, .47), (.165, 17, 1.1), (.835, 20, 1.15), (.70, 34, 1.3), (.11, 12.6, .68)]); baeume("erle2", erle2, [(-.02, 8.6, .42), (1.03, 8.2, .36), (.895, 13.2, .56), (.225, 24, 1.05), (.775, 27, 1.1)])
baeume("weide", weide, [(.10, 14.5, .9), (.955, 15.5, .95), (.31, 32, 1.2), (.62, 42, 1.3), (.40, 48, 1.35)]); baeume("esche", esche, [(.03, 15, .68), (.985, 14, .62), (.13, 24, .9), (.87, 25, 1.1), (.46, 58, 1.1)])
baeume("busch", busch, [(.075, 7.4, .75), (.165, 11.8, .9), (.205, 14, 1.2), (.27, 19, 1.5), (.925, 9.2, .7), (.83, 15, 1.4), (.74, 19, 1.5), (.66, 25, 1.7), (.585, 30, 1.8), (.52, 38, 1.8), (.35, 36, 1.9), (.45, 44, 2.0), (.02, 9.5, 1.), (.985, 9.6, .9), (.03, 6.6, .55), (.79, 16.5, 1.5), (.24, 16, 1.3)])
fern_L = []; w = np.random.default_rng(77)
for Y, n, g0 in ((58, 30, .62), (70, 46, .78), (84, 58, .9), (98, 70, 1.0), (112, 84, 1.1), (126, 96, 1.2)):
    for i in range(n): u = -.1 + 1.2 * (i + w.random()) / n; fern_L.append((u, Y + 7 * w.random(), g0 * (.70 + .5 * w.random()) * (.80 + .35 * min(1, abs(u - .47) * 2.4))))
k = w.permutation(len(fern_L))
for j in range(5): baeume("wald" + str(j), fern_a[j], [fern_L[i] for i in k[j::5]], -.5)
# Brutröhre des Eisvogels in der Steilwand
rm = Netzwerk("roehre"); rm = rm.fertig(rm.flaeche((.012, .009, .006), 1., None, 0)); bpy.ops.mesh.primitive_uv_sphere_add(radius=.5); ro = bpy.context.object; ro.data.materials.append(rm); bpy.context.scene.collection.objects.unlink(ro)
for i, (Y, z, g) in enumerate([(9.8, .80, .10), (10.6, .72, .075)]):
    x = np.linspace(float(RE(Y)) - .3, float(RE(Y)) + 1, 400); x0 = x[np.argmax(boden(x, np.full(400, Y)) > z)]; streue(f"roehre{i}", ro, np.array([[x0 + .015, Y, z]]), [g])
uhr("Szene steht")
# ---------------------------------------------------------------- Licht, Kamera, Rechnen
wo = bpy.data.worlds.new("w"); sc.world = wo; wo.use_nodes = True; bg = wo.node_tree.nodes.get("Background") or wo.node_tree.nodes.new("ShaderNodeBackground"); nt = wo.node_tree
tc = nt.nodes.new("ShaderNodeTexCoord"); sx = nt.nodes.new("ShaderNodeSeparateXYZ"); nt.links.new(tc.outputs["Generated"], sx.inputs[0]); r = nt.nodes.new("ShaderNodeValToRGB"); nt.links.new(sx.outputs[2], r.inputs[0]); r.color_ramp.elements[0].color = (.88, .92, .96, 1); r.color_ramp.elements[1].color = (.50, .66, .92, 1); r.color_ramp.elements[1].position = .7; nt.links.new(r.outputs[0], bg.inputs[0]); bg.inputs[1].default_value = 1.
if not [n for n in nt.nodes if n.type == "OUTPUT_WORLD"]: o = nt.nodes.new("ShaderNodeOutputWorld"); nt.links.new(bg.outputs[0], o.inputs[0])
li = bpy.data.lights.new("sonne", 'SUN'); li.energy = 3.4; li.angle = math.radians(2.6); li.color = (1, .95, .86); so = bpy.data.objects.new("sonne", li); sc.collection.objects.link(so)
from mathutils import Vector
so.rotation_euler = Vector((.74, -.10, -.60)).to_track_quat('-Z', 'Y').to_euler()   # von links, leicht von hinten: Blätter leuchten durch
cd = bpy.data.cameras.new("k"); ka = bpy.data.objects.new("k", cd); sc.collection.objects.link(ka); sc.camera = ka; ka.location = (0, 0, AUGE); ka.rotation_euler = (math.pi / 2, 0, 0); cd.sensor_fit = 'HORIZONTAL'; cd.sensor_width = 36; cd.lens = 36 * f / W; cd.shift_y = (K["yh"] - H / 2) / W; cd.clip_start = .3; cd.clip_end = 400
sc.render.engine = 'CYCLES'; cy = sc.cycles; cy.device = 'CPU'; cy.samples = PR; cy.use_adaptive_sampling = True; cy.adaptive_threshold = .02; cy.use_denoising = True; cy.denoiser = 'OPENIMAGEDENOISE'; cy.max_bounces = 5; cy.diffuse_bounces = 3; cy.transmission_bounces = 3; cy.transparent_max_bounces = 4; cy.sample_clamp_indirect = 4
sc.render.film_transparent = True; sc.render.resolution_x = round(W * GR); sc.render.resolution_y = round(H * GR); sc.render.resolution_percentage = 100; sc.render.use_persistent_data = True; sc.view_settings.view_transform = 'Standard'
vl = sc.view_layers[0]
if os.environ.get("AUSSCHNITT"): a = [float(x) for x in os.environ["AUSSCHNITT"].split(",")]; sc.render.use_border = True; sc.render.border_min_x, sc.render.border_max_x, sc.render.border_min_y, sc.render.border_max_y = a[0], a[2], 1 - a[3], 1 - a[1]; sc.render.use_crop_to_border = True
try: sc.render.image_settings.media_type = 'MULTI_LAYER_IMAGE'
except Exception: pass
sc.render.image_settings.file_format = 'OPEN_EXR_MULTILAYER'; sc.render.image_settings.color_depth = '16'
def rechne(n): sc.render.filepath = f"{AUS}-{n}.exr"; bpy.ops.render.render(write_still=True); uhr("gerechnet " + n)
if WAS in ("alles", "farbe"):
    if "getrennt" in sys.argv:
        so.hide_render = True; rechne("himmel"); so.hide_render = False; bg.inputs[1].default_value = 0; rechne("sonne"); bg.inputs[1].default_value = 1
    else: rechne("farbe")
if WAS in ("alles", "farbe", "lage"):
    # Lage: Ort jedes Bildpunkts, doppelt so fein, ohne Glättung (packen.py macht daraus Wassermaske und Entfernung)
    m = bpy.data.materials.new("lage"); m.use_nodes = True; t = m.node_tree; t.nodes.clear(); g = t.nodes.new("ShaderNodeNewGeometry"); e = t.nodes.new("ShaderNodeEmission"); a = t.nodes.new("ShaderNodeOutputMaterial"); v = t.nodes.new("ShaderNodeVectorMath"); v.operation = 'ADD'; v.inputs[1].default_value = (100, 0, 10); t.links.new(g.outputs["Position"], v.inputs[0]); t.links.new(v.outputs[0], e.inputs[0]); t.links.new(e.outputs[0], a.inputs[0])
    vl.material_override = m; alt = cy.samples; cy.samples = 1; cy.use_denoising = False; cy.use_adaptive_sampling = False; cy.pixel_filter_type = 'BOX'; cy.filter_width = .01; sc.render.resolution_percentage = 200; sc.render.image_settings.color_depth = '32'; rechne("lage")
    vl.material_override = None; cy.samples = alt; cy.use_denoising = True; cy.use_adaptive_sampling = True; cy.pixel_filter_type = 'BLACKMAN_HARRIS'; cy.filter_width = 1.5; sc.render.resolution_percentage = 100; sc.render.image_settings.color_depth = '16'
if WAS in ("alles", "spiegel"):
    # Spiegelbild: Kamera unter dem Wasserspiegel, alles unter Wasser weggeschnitten
    ka.location.z = -AUGE; cd.shift_y = (H / 2 - K["yh"]) / W; sc.render.resolution_percentage = 60; cy.samples = max(12, PR // 2)
    for m in bpy.data.materials:
        t = m.node_tree; a = [n for n in t.nodes if n.type == 'OUTPUT_MATERIAL'][0]; l = a.inputs[0].links[0].from_socket; g = t.nodes.new("ShaderNodeNewGeometry"); x = t.nodes.new("ShaderNodeSeparateXYZ"); t.links.new(g.outputs["Position"], x.inputs[0]); c = t.nodes.new("ShaderNodeMath"); c.operation = 'LESS_THAN'; c.inputs[1].default_value = 0; t.links.new(x.outputs[2], c.inputs[0]); mi = t.nodes.new("ShaderNodeMixShader"); tr = t.nodes.new("ShaderNodeBsdfTransparent"); t.links.new(c.outputs[0], mi.inputs[0]); t.links.new(l, mi.inputs[1]); t.links.new(tr.outputs[0], mi.inputs[2]); t.links.new(mi.outputs[0], a.inputs[0])
    cy.transparent_max_bounces = 64; rechne("spiegel")
