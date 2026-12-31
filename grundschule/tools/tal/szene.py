"""See und Wiese der Startseite als räumliche Szene:  python3 szene.py <see|wiese> <breit|tablet|hoch|flach> <jahreszeit> <ausgabe ohne Endung> [groesse] [proben] [bild]
Maße kommen aus der App (lagen.json, erzeugt mit lagen.js): Horizont, Hügel, Ufer, Weg, Zaun und Haus liegen genau dort, wo Tiere, Pflanzen und Vögel sie erwarten.
Heraus kommen <ausgabe>-himmel.exr (Licht vom Himmel, dazu die Entfernung) und <ausgabe>-sonne.exr. packen.py macht daraus die Bilder der App. Mit "bild" nur ein Vorschaubild."""
import sys, os, math, time, json, numpy as np
HIER = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HIER)
import bpy, bau
from bau import *
from scipy.ndimage import gaussian_filter as gf, gaussian_filter1d as g1, map_coordinates
from PIL import Image
ORT, FORM, JA, AUS = sys.argv[1:5]; GR = float(sys.argv[5]) if len(sys.argv) > 5 else 1.; PR = int(sys.argv[6]) if len(sys.argv) > 6 else 14; NUR = "bild" in sys.argv; SEE = ORT == "see"
WI, HE, FR, SO = [JA == j for j in ("winter", "herbst", "fruehling", "sommer")]; J = lambda f, s, h, w: f if FR else s if SO else h if HE else w
D = json.load(open(HIER + "/lagen.json"))[f"{ORT}-{FORM}"]; W, H, f = D["W"], D["H"], 1440.; bau.Z0 = -60. if WI else 0.; S1 = 1. if WI else 0.
def saat(n): bau.rng.bit_generator.state = np.random.default_rng(n).bit_generator.state      # je Abschnitt neu: alle Jahreszeiten haben dieselben Formen
YH = D["wl"] - (22 if SEE else 17); AUGE = 7. if SEE else 5.; FERNU = 455. if SEE else 425.
QX = np.array(D["X"], float) / W
def linie(k): a = np.array(D["h"][k] if isinstance(k, int) else D[k], float); return lambda u: np.interp(u, QX, a)
X_ = lambda u, Y: (np.asarray(u) - .5) * W / f * Y
U_ = lambda X, Y: X / Y * f / W + .5
zy = lambda y, Y: AUGE + (YH - y) / f * Y      # Höhe, die in Entfernung Y auf Bildzeile y liegt
ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
TAB = np.random.default_rng(5).random((256, 256))
def rau(x, y):
    xi, yi = np.floor(x).astype(int), np.floor(y).astype(int); a, b = x - xi, y - yi; a, b = a * a * (3 - 2 * a), b * b * (3 - 2 * b); g = lambda i, j: TAB[i & 255, j & 255]
    return (g(xi, yi) * (1 - a) + g(xi + 1, yi) * a) * (1 - b) + (g(xi, yi + 1) * (1 - a) + g(xi + 1, yi + 1) * a) * b
def fbm(x, y, n=4):
    s, a = 0, .5
    for _ in range(n): s = s + a * rau(x, y); x, y, a = x * 2.03 + 7.1, y * 2.03 + 3.3, a * .5
    return s
neu(); sc = bpy.context.scene; t0 = time.time()
def uhr(s): print(f"[{time.time() - t0:6.1f}s] {s}", flush=True)
# ------------------------------------------------------------ Gelände
KR = 22. if SEE else 24.      # Kante des vorderen Hügels
yb0 = linie("boden"); yb = (lambda u: yb0(u) + 90 * ss(H - 38, H - 2, yb0(u))) if SEE else yb0
if SEE:   # Uferlinie vorn: u links und rechts je Entfernung
    uL = lambda Y: np.interp(Y, [60, 75, 95, 120, 160, 230, 330, 455], [.27, .205, .165, .135, .095, .045, -.03, -.12]) + (fbm(Y * .06, Y * 0 + 3) - .47) * .03
    uR = lambda Y: np.interp(Y, [60, 75, 95, 120, 160, 230, 330, 455], [.76, .80, .838, .868, .91, .965, 1.04, 1.12]) + (fbm(Y * .06, Y * 0 + 8) - .47) * .03
def boden(X, Y):
    X, Y = np.asarray(X, float), np.asarray(Y, float); u = U_(X, Y); vorn = zy(yb(np.clip(u, -.1, 1.1)), KR)
    if SEE:
        land = np.maximum(uL(Y) - u, u - uR(Y)) * Y; hang = np.where(land > 0, .5 * ss(0, 3, land) + 5.2 * ss(2, 60, land), -1.5 * ss(0, 8, -land))
        nah = np.minimum(vorn, 6.7) + (fbm(X * .5, Y * .5) - .47) * .25 - (KR - np.minimum(Y, KR)) * .17; z = nah + (hang - nah) * ss(KR + 1, 62, Y)
        fern = -1.5 + 2.6 * ss(FERNU - 9 + 14 * (fbm(X * .02, X * 0 + 1) - .47), FERNU + 6, Y) + 3 * ss(FERNU + 20, FERNU + 160, Y); z = np.where(Y > 330, np.maximum(z, fern), z)
    else:
        nah = vorn + (fbm(X * .6, Y * .6) - .47) * .12 - (KR - np.minimum(Y, KR)) * .05; tal = (fbm(X * .012, Y * .012) - .47) * 1.8 * ss(60, 160, Y) * (1 - ss(330, 420, Y))
        z = nah + (tal - nah) * ss(KR + .5, 58, Y) + 3 * ss(FERNU + 20, FERNU + 160, Y)
    # Waldhügel und Vorberge
    uu = np.clip(u, -.1, 1.1); q = zy(linie(2)(uu) + 14, 1050.); z = z + np.maximum(q, 3) * ss(FERNU + 60, 1050, Y) * (1 - ss(1200, 1700, Y))
    q = zy(linie(1)(uu), 3400.) ; z = z + q * ss(1500, 3400, Y) ** 1.15 * (1 - ss(3700, 5200, Y)) + (fbm(X * .0022, Y * .0022, 5) - .47) * 190 * ss(1700, 2600, Y) * (1 - ss(2900, 3400, Y))
    return z
if not SEE:
    wy, wx, wb = np.array(D["weg"]).T
    def wegmitte():      # folgt Zeile für Zeile dem Weg der App, auch über die Hügelkante hinweg
        Y = np.exp(np.linspace(math.log(8), math.log(FERNU + 2), 2200)); u = np.full(len(Y), .5)
        for _ in range(12): u = u * .3 + .7 * np.interp(YH + f * (AUGE - boden(X_(u, Y), Y)) / Y, wy, wx) / W
        return Y, g1(u, 3)
    WY, WU = wegmitte(); wegab = lambda X, Y: (X - X_(np.interp(Y, WY, WU), Y)); eng = lambda Y: .62 + .38 * ss(24, 58, Y)      # vorn schmaler, sonst wirkt der Hügel wie eine Straße
    spur = lambda X, Y: (np.exp(-((np.abs(wegab(X, Y)) / eng(Y) - .74) / .30) ** 4)) * (Y < FERNU + 3)      # zwei Fahrspuren
    aufweg = lambda X, Y: np.abs(wegab(X, Y)) < 1.25 * eng(Y)
else: spur = lambda X, Y: X * 0.; aufweg = lambda X, Y: X != X
def streifen(name, y0, y1, nu, ny, mat, u0=-.12, u1=1.12):
    u = np.linspace(u0, u1, nu); Y = y0 * (y1 / y0) ** np.linspace(0, 1, ny); U, YY = np.meshgrid(u, Y); XX = X_(U, YY); Z = boden(XX, YY); s = spur(XX, YY); Z = Z - s * .07 * (YY < 120); i = (np.arange(ny - 1)[:, None] * nu + np.arange(nu - 1)[None]).ravel()
    netz(name, np.stack([XX, YY, Z], -1).reshape(-1, 3), np.stack([i, i + 1, i + nu + 1, i + nu], 1), mat, np.stack([s, 0 * s, 0 * s], -1).reshape(-1, 3), True)
SN = (.66, .70, .77)
def m_wiese():
    n = Netzwerk("wiese"); at = n.k("ShaderNodeSeparateColor"); n.v(n.farbe(), at.inputs[0]); a, b, c, d, e, g_ = J(("#6f963a", "#9dbb52", "#86ab45", "#4f7a2a", "#c9c455", "#b4c765"), ("#6f8f3a", "#a3ad58", "#86a044", "#4f6d2a", "#c3bd70", "#cfc58a"), ("#84923a", "#b9ab4e", "#9c9c42", "#66702a", "#d3ae52", "#dcbc6c"), ("#a89f7c",) * 6)
    g = n.misch(n.weich(n.rausch(.035, 6, .6), .35, .65), hexf(a), hexf(b)); g = n.misch(n.weich(n.rausch(.18, 5, .65), .4, .68), g, hexf(c)); g = n.misch(n.r("MULTIPLY", n.weich(n.rausch(1.7, 5, .7), .45, .7), .5), g, hexf(d))
    if not SEE:      # Wiesenstücke: länger stehen gelassen, frisch gemäht, blühend. Quer gestreckt, wie man sie flach von der Seite sieht
        m = n.k("ShaderNodeMapping"); m.inputs["Scale"].default_value = (.5, 1, 1); n.v(n.ort(), m.inputs[0]); q = m.outputs[0]
        g = n.misch(n.r("MULTIPLY", n.weich(n.rausch(.020, 4, .6, q), .47, .60), .6), g, hexf(e)); g = n.misch(n.r("MULTIPLY", n.weich(n.rausch(.031, 5, .6, q), .54, .62), .6), g, hexf(d)); g = n.misch(n.r("MULTIPLY", n.weich(n.rausch(.09, 5, .7, q), .56, .70), .45), g, hexf(g_))
        if not WI: g = n.misch(n.r("MULTIPLY", n.r("MULTIPLY", n.weich(n.rausch(.027, 3, .6, q), .55, .66), n.weich(n.rausch(2.6, 3, .8), .52, .62)), J(.75, .6, .15, 0)), g, hexf(J("#f0d02a", "#efe7c4", "#c9b184", "#ffffff"))); g = n.misch(n.r("MULTIPLY", n.r("MULTIPLY", n.weich(n.rausch(.035, 3, .6), .56, .68), n.weich(n.rausch(3.1, 3, .8), .54, .64)), J(.6, .5, .1, 0)), g, hexf(J("#e9e2f0", "#c98bb0", "#a08a66", "#ffffff")))
    if WI: g = n.misch(n.weich(n.r("ADD", n.r("MULTIPLY", n.rausch(1.1, 6, .75), .6), n.r("MULTIPLY", n.rausch(.05, 4), .4)), .60, .72), SN, g)
    w = n.misch(n.rausch(4, 7, .7), hexf("#8d7650"), hexf("#c9b388")); w = n.misch(n.weich(n.rausch(28, 4, .7), .55, .7), w, hexf("#a08a66"))
    if WI: w = n.misch(n.weich(n.rausch(3, 6, .7), .52, .72), (.60, .65, .74), hexf("#a3957c"))
    fb = n.misch(n.weich(n.r("ADD", at.outputs[0], n.r("MULTIPLY", n.r("SUBTRACT", n.rausch(3, 5), .5), .9)), .35, .6), g, w)
    fb = n.misch(n.weich(n.z(), .25, .02), fb, hexf("#7a6a4a")) if SEE else fb
    return n.fertig(n.flaeche(fb, .9, n.buckel(n.rausch(6, 7, .7), .5, .05), .1))
def m_waldboden():
    n = Netzwerk("waldboden"); a, b, c = J(("#567532", "#8fb050", "#456330"), ("#48652e", "#7f9a48", "#3f5a2a"), ("#8f7a34", "#c2903c", "#94602a"), ("#bcc5d2", "#d3dae4", "#9aa5b2")); g = n.misch(n.weich(n.rausch(.012, 6), .4, .6), hexf(a), hexf(b)); return n.fertig(n.flaeche(n.misch(n.weich(n.rausch(.05, 4), .4, .7), g, hexf(c)), .95, None, .05))
wm = m_wiese(); nw = Netzwerk("nahboden"); at = nw.k("ShaderNodeSeparateColor"); nw.v(nw.farbe(), at.inputs[0]); e_ = nw.misch(nw.weich(nw.rausch(26, 5, .7), .45, .7), nw.misch(nw.rausch(4, 7, .7), *([hexf("#8d7650"), hexf("#c4ad82")] if not WI else [(.55, .60, .69), (.66, .71, .79)])), hexf("#94805c") if not WI else (.50, .52, .56)); nw = nw.fertig(nw.flaeche(nw.misch(nw.weich(nw.r("ADD", at.outputs[0], nw.r("MULTIPLY", nw.r("SUBTRACT", nw.rausch(5, 6, .7), .5), 1.1)), .3, .7), nw.misch(nw.rausch(9, 6), *[hexf(c) for c in J(("#4a6a22", "#74983a"), ("#46601f", "#6b8a34"), ("#66602a", "#948542"), ("#cfd6e0", "#dbe1ea"))]), e_), .92, nw.buckel(nw.rausch(20, 7, .7), .7, .04), .1)); streifen("vorn", 6, 70, 1500, 420, nw); streifen("mitte", 70, FERNU + 110, 900, 420, wm); streifen("huegel", FERNU + 110, 5400, 700, 420, m_waldboden(), -.2, 1.2); uhr("Gelände")
# Berge: Karwendel von Norden, Höhendaten aus offenen Kacheln, Kammlinie wie auf der heutigen Startseite
def berge():
    T = np.vstack([np.hstack([np.asarray(Image.open(f"{HIER}/dem/{x}-{y}.png").convert("RGB")).astype(float) @ [256, 1, 1 / 256] - 32768 for x in (2177, 2178, 2179, 2180)]) for y in (1433, 1434)]); T = T[:, ::-1]; dx = 25.9
    nu, ny = 2300, 760; u = np.linspace(-.12, 1.12, nu); Y = np.linspace(8200, 19500, ny); U, YY = np.meshgrid(u, Y); XX = X_(U, YY); r = (YY - 8200) / dx + 60; c = XX / dx + T.shape[1] / 2
    Z = map_coordinates(gf(T, .6), [r, c], order=3, mode='nearest') - 1000; Z = Z + (fbm(XX * .006, YY * .006, 6) - .49) * 170 * ss(300, 900, Z)
    ziel = (YH - linie(0)(u)) / f; ist = (Z / YY).max(0); k = g1(ziel, 12) / g1(ist, 90, mode='nearest'); Z = Z * k[None] * ss(8200, 9300, YY); Z = np.where(YY > 18500, Z * .6, Z) + AUGE
    i = (np.arange(ny - 1)[:, None] * nu + np.arange(nu - 1)[None]).ravel()
    n = Netzwerk("fels"); na = n.rausch(.0016, 9, .62); nf = n.rausch(.012, 7, .7); hoch = n.r("ADD", n.r("MULTIPLY", n.z(), 1 / 1500), n.r("MULTIPLY", n.r("SUBTRACT", na, .5), .55)); m_ = n.k("ShaderNodeMapping"); m_.inputs["Scale"].default_value = (.45, .45, 1.); m_.inputs["Rotation"].default_value = (.12, .30, 0); n.v(n.ort(), m_.inputs[0]); band = n.rausch(.009, 7, .7, m_.outputs[0]); stein_ = n.misch(n.weich(n.r("ADD", n.r("MULTIPLY", n.rausch(.03, 7, .78), .65), n.r("MULTIPLY", band, .35)), .28, .72), hexf("#74736f"), hexf("#c2bdb1")); gr = n.misch(nf, *[hexf(c) for c in J(("#5f7a3e", "#93a45e"), ("#4f6636", "#7c8b4e"), ("#8f7a3a", "#bd9a4a"), ("#8f97a0", "#c3cad3"))]); wald = n.misch(nf, *[hexf(c) for c in J(("#2b4a2e", "#54743e"), ("#24402a", "#3f5c36"), ("#4c5230", "#b0742e"), ("#3a4a52", "#66757e"))])
    fb = n.misch(n.weich(hoch, .30, .46), wald, gr); fb = n.misch(n.weich(n.r("ADD", hoch, n.r("MULTIPLY", n.r("SUBTRACT", .82, n.nz()), 1.5)), .50, .70), fb, stein_); schnee = n.r("MULTIPLY", n.weich(n.r("ADD", hoch, n.r("MULTIPLY", n.nz(), J(.5, .35, .5, .95))), *J((.98, 1.10), (1.12, 1.2), (1.05, 1.16), (.78, 1.02))), J(.95, .8, .92, .96)); fb = n.misch(schnee, fb, (.70, .74, .80))
    netz("berge", np.stack([XX, YY, Z], -1).reshape(-1, 3), np.stack([i, i + 1, i + nu + 1, i + nu], 1), n.fertig(n.flaeche(fb, .95, n.buckel(nf, .5, 18), .05)), None, True)
berge(); uhr("Berge")
# ------------------------------------------------------------ Pflanzen
def punkte(n, y0, y1, wo, u0=-.1, u1=1.1):
    Y = np.sqrt(rng.random(n) * (y1 ** 2 - y0 ** 2) + y0 ** 2); X = X_(u0 + (u1 - u0) * rng.random(n), Y); z = boden(X, Y); w = wo(X, Y, z); w = w if w.dtype == bool else rng.random(n) < w; return np.stack([X, Y, z], 1)[w]
SICHT = lambda P: np.where((not SEE) & (P[:, 1] < 60), 1 - .55 * ss(.455, .485, U_(P[:, 0], P[:, 1])) * (1 - ss(.575, .66, U_(P[:, 0], P[:, 1]))), 1.)
def verteile(name, arten, P, g, **q):
    g = np.broadcast_to(g, len(P)) * SICHT(P)
    if len(P) == 0: return
    k = rng.integers(0, len(arten), len(P)); g = np.broadcast_to(g, len(P))
    for i, a in enumerate(arten):
        w = k == i
        for j, o in enumerate(a if isinstance(a, list) else [a]):
            if w.any(): gi = rng.random(w.sum()) * TAU if j == 0 else gi; streue(f"{name}{i}{j}", o, P[w], g[w], gier=gi, **{s: v[w] for s, v in q.items()})
fl = lambda n, s=.12: rng.normal(0, s, (n, 2))
blatt = m_blatt("blatt"); gras = m_blatt("gras", S1 * .25, .35, .55); nadel = m_blatt("nadel", S1 * .85, .18, .6, .3); rinde = m_rinde("rinde", "#3f342a", "#7d6c58", .3, S1 * .9); holz = m_rinde("holz", "#54483a", "#a3957f", .15, S1, 20, (1, 1, .08))
def fichte(name, h=14., saat=1, breit=2.5, ast0=.03):
    r = np.random.default_rng(saat); T = Sammler(); T.dazu(*rohr(np.stack([r.normal(0, .02, 9), r.normal(0, .02, 9), np.linspace(-.6, h, 9)], 1), np.linspace(.20, .012, 9) * h / 14, 9), (.5,) * 3); N = Sammler(); z = h * ast0; P_, D_, L_, B_, N_, C_ = [], [], [], [], [], []
    while z < h * .985:
        t = z / h; m = int(r.integers(6, 9)) if t < .9 else 5; e0 = r.random() * TAU; l0 = breit * (1 - t) ** .82 * (.86 + .28 * r.random()) + .10
        for i in range(m):
            e = e0 + i / m * TAU + r.normal(0, .16); l = l0 * (.72 + .5 * r.random()); s = np.linspace(0, 1, 9); an = -.30 + 1.0 * t ** 1.6 + r.normal(0, .07); x = s * l * math.cos(an); zz = z + r.normal(0, .06) + s * l * math.sin(an) - .22 * l * (1 - t) * np.sin(s * math.pi) + .10 * l * s ** 3; A = np.stack([np.cos(e) * x, np.sin(e) * x, zz], 1); T.dazu(*rohr(A, np.linspace(.03, .004, 9) * (.3 + l / breit), 4), (.45,) * 3)
            k = max(5, int(l / .062)); q = np.linspace(.10, 1, k); Q = np.stack([np.interp(q, s, A[:, j]) for j in range(3)], 1); ri = np.array([math.cos(e), math.sin(e), math.sin(an)]); se = np.array([-math.sin(e), math.cos(e), 0])
            for v in (-1, 1): ln = (.10 + .42 * l * np.sin(np.clip(1 - q * .86, 0, 1) * 1.6) * .62) * (.65 + .6 * r.random(k)); d = se * v + ri * .75 + r.normal(0, .14, (k, 3)) + np.array([0, 0, -.28]); P_.append(Q); D_.append(d); L_.append(ln); B_.append(.06 + .10 * ln); N_.append(np.tile([0, 0, 1.], (k, 1)) + r.normal(0, .35, (k, 3))); C_.append(q)
            # hängende Zweiglein geben den Behang
            P_.append(Q); D_.append(np.tile([0, 0, -1.], (k, 1)) + ri * .5 + r.normal(0, .35, (k, 3))); L_.append((.08 + .10 * l) * (.6 + .7 * r.random(k))); B_.append(np.full(k, .055)); N_.append(np.tile(ri, (k, 1)) + r.normal(0, .3, (k, 3))); C_.append(q * .6)
        z += (.34 - .16 * t) * h / 14
    P, Dd, L, B, Nn, C = map(np.concatenate, (P_, D_, L_, B_, N_, C_)); fb = farben(len(P), ["#365c34", "#416a3c", "#30532f"], .18) * (.62 + .60 * C[:, None]) + np.array([.02, .035, .004]) * (C[:, None] > .85); N.dazu(*blaetter(P, Dd, Nn, L, B, fb, "lanze", .3, .22)); return [T.netz(name, rinde, True, False), N.netz(name + "n", nadel, False, False)]
saat(1); fi = [fichte(f"fichte{i}", 14, 3 + i, (2.6, 2.2, 2.9)[i]) for i in range(3)]; uhr("Fichten")
LA = J([["#8fbf4e", "#a5cf62", "#7db044"], ["#a9cc5c", "#bfdc78", "#98bf50"], ["#86b54a", "#9cc75c", "#74a43e"]], [["#5c8f3c", "#72a24a", "#4e8035"], ["#74a546", "#8bb956", "#62943c"], ["#527f38", "#669444", "#477031"]], [["#dc8a24", "#eda832", "#cc661e"], ["#cc4e28", "#e07a2c", "#b43a22"], ["#e8ba2e", "#f2cc46", "#cfa630"]], [["#8a6a42"]] * 3); LAUB = J(.72, 1., .82, 0.)
q_ = dict(m_b=blatt, laub=LAUB); saat(2)
lb = [baum2("esche", rinde, h=11, breit=8., ansatz=.16, stamm=.24, blatt=("oval", .19, .12), farb=LA[0], saat=21, klumpen=30, dichte=1.5, je=8, **q_), baum2("ahorn", rinde, h=9.5, breit=8.4, ansatz=.14, stamm=.24, blatt=("rund", .19, .17), farb=LA[1], saat=33, klumpen=30, dichte=1.4, je=7, **q_), baum2("linde", rinde, h=12, breit=8.4, ansatz=.12, stamm=.26, blatt=("rund", .17, .15), farb=LA[2], saat=8, klumpen=32, dichte=1.5, je=8, **q_), baum2("busch", rinde, h=4, breit=4.6, ansatz=.03, stamm=.05, blatt=("oval", .13, .07), farb=["#fdf8f4", "#fdeef0", "#fffaf4", "#c4da8a"] if FR else LA[1] if not HE else LA[2], saat=12, staemme=6, klumpen=17, je=8, **q_)]; lb.append(baum2("busch2", rinde, h=4, breit=4.6, ansatz=.03, stamm=.05, blatt=("oval", .13, .07), farb=LA[1], saat=13, staemme=6, klumpen=17, je=8, **q_) if FR else lb[3]); BU = lambda i: lb[3 if i % 3 == 0 else 4]; uhr("Laubbäume")
if SEE:
    _p = punkte
    def punkte(n, y0, y1, wo, *a): return _p(n, y0, y1, (lambda X, Y, z: wo(X, Y, z) * ((Y > 60) | (yb(np.clip(U_(X, Y), -.1, 1.1)) < H - 7))) if y1 < 60 else wo, *a)
def pflanze(teile, L, name):   # L: Bild-x in CSS-Punkten, Entfernung, Höhe der Pflanze / Modell
    for i, (x, Y, g) in enumerate(L): X = float(X_(x / W, Y)); a = 1.7 * i + x; [streue(f"{name}{i}{j}", o, np.array([[X, Y, float(boden(X, Y)) - .1]]), [g], gier=a) for j, o in enumerate(teile(i) if callable(teile) else teile)]
ho = lambda px, Y, h: px * Y / f / h      # gewünschte Höhe in Bildpunkten
FI = lambda i: fi[i % 3]
hy = lambda x, y, Y, h: (zy(y, Y) - float(boden(X_(x / W, Y), Y))) / h     # Spitze auf Bildzeile y
r = np.random.default_rng(12); L = [(x, 62 + 34 * r.random() + (8 if SEE else 0), y, q) for x, y, q in D["baeume"]]      # Lage, Höhe und Art wie in der App (randbaeume)
for x, Y, y, q in L:
    if q < (.42 if HE else .3) and float(yb0(np.clip(x / W, 0, 1))) + 6 - y < 150: k = int(q * 97) % 3; pflanze(lb[k], [(x, Y, hy(x, y, Y, (11, 9.5, 12)[k]))], f"nahlaub{x:.0f}")
    else: pflanze(fi[int(q * 97) % 3], [(x, Y, hy(x, y, Y, 14))], f"nahfichte{x:.0f}")
pflanze(lb[3], [(x + r.normal(0, 8), 58 + 18 * r.random(), .45 + .3 * r.random()) for x, *_ in L[::2]], "nahbusch"); XH = D["haus"] * W
# Bäume am anderen Ufer / am Wiesenrand
n = int(W / 44); fern_f = [x for x in rng.random(n) * W * 1.06 - W * .03 if abs(x - XH) > 26]; fern_l = [x for x in rng.random(n * 3 // 4) * W * 1.06 - W * .03 if abs(x - XH) > 34]
pflanze(lambda i: lb[i % 3], [(x, FERNU + 22 + 24 * r.random(), .95 + .35 * r.random()) for x in fern_l], "uferlaub"); pflanze(FI, [(x, FERNU + 16 + 28 * r.random(), .55 + .55 * r.random()) for x in fern_f], "uferfichte"); n = int(W / 31); pflanze(BU, [(x, FERNU + 14 + 12 * r.random(), .7 + .6 * r.random()) for x in np.linspace(5, W - 5, n) + r.normal(0, 12, n) if abs(x - XH) > 40], "uferbusch")
if not SEE:      # Leben in der Mitte: einzelne Obstbäume, eine Hecke, Büsche am Weg. Nie auf dem Weg
    frei_ = lambda x, Y: abs(float(wegab(X_(x / W, Y), Y))) > 7
    pflanze(lambda i: lb[(i * 2 + 1) % 3], [(x * W, Y, g) for x, Y, g in ((.12, 300, .62), (.175, 285, .5), (.235, 310, .66), (.29, 296, .55), (.42, 385, .7), (.87, 330, .8), (.95, 300, .7), (.905, 372, .6)) if frei_(x * W, Y)], "wiesenbaum")
    pflanze(lambda i: BU(i) if i % 4 else lb[i // 4 % 3], [(x, Y, .3 + .75 * r.random() ** 1.6) for x, Y in [(W * (.70 + .32 * i / 16), 262 - 34 * i / 16 + r.normal(0, 5)) for i in range(17) if i % 5 != 2] + [(W * a, b) for a, b in ((.02, 210), (.06, 205), (.33, 250), (.36, 346), (.51, 360))] if frei_(x, Y)], "hecke")
P = punkte(14000, FERNU + 60, 1130, lambda X, Y, z: ss(FERNU + 55, FERNU + 110, Y) * .9); alle = fi + lb[:3]; verteile("wald", alle + lb[:3] + lb[:2], P, .8 + .55 * rng.random(len(P)))
P = punkte(60000, 1650, 3500, lambda X, Y, z: ss(.45, .56, fbm(X * .0035 + 3, Y * .0022, 4)) * .95 + .03, -.12, 1.12); verteile("vorberg", alle + (lb[:3] if HE else fi), P, 1.1 + .7 * rng.random(len(P))); uhr("Wald")
# Schulhaus mit Turm
def haus(x, Y):
    X = float(X_(x / W, Y)); z = float(boden(X, Y)) - .1; S = Sammler(); pu, dh, fe, so = [np.array(hexf(c)) for c in ("#e9e1d2" if not WI else "#d3c3a4", "#75503f" if not WI else "#e3e9f1", "#39424c", "#a59a8a")]
    def kasten(x0, x1, y0, y1, z0, z1, c): V = np.array([[a, b, d] for d in (z0, z1) for b in (y0, y1) for a in (x0, x1)], float); S.dazu(V, [[0, 1, 5, 4], [1, 3, 7, 5], [3, 2, 6, 7], [2, 0, 4, 6], [4, 5, 7, 6]], c)
    def walm(x0, x1, y0, y1, z0, h, ein, c): ym = (y0 + y1) / 2; S.dazu([[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [x0 + ein, ym, z0 + h], [x1 - ein, ym, z0 + h]], [[0, 1, 5, 4], [2, 3, 4, 5], [1, 2, 5, 5], [3, 0, 4, 4]], c)
    kasten(-5.8, 5.8, -4, 4, 0, .5, so); kasten(-5.7, 5.7, -3.9, 3.9, .5, 5.6, pu); walm(-6.4, 6.4, -4.6, 4.6, 5.5, 3.2, 3.2, dh); kasten(-1.25, 1.25, -4.3, -1.8, .5, 10.2, pu); walm(-1.6, 1.6, -4.65, -1.45, 10.1, 3.6, 1.58, dh); kasten(-6.1, 6.1, -4.02, -3.9, 3.05, 3.2, so)
    for a in (-4.6, -2.8, 2.8, 4.6):
        for b in (1.2, 3.7): kasten(a - .52, a + .52, -3.98, -3.9, b - .1, b + 1.4, np.ones(3) * .8); kasten(a - .42, a + .42, -4.02, -3.9, b, b + 1.3, fe)
    kasten(-.55, .55, -4.38, -4.3, .5, 2.8, hexf("#5a4030")); kasten(-.45, .45, -4.36, -4.3, 7.6, 9.2, fe); kasten(-.4, .4, -4.36, -4.3, 4.2, 5.4, fe); kasten(3.2, 3.9, .6, 1.3, 6.5, 9.4, so)
    n = Netzwerk("haus"); o = S.netz("haus", n.fertig(n.flaeche(n.misch(.25, n.farbe(), n.misch(n.rausch(1.5, 5), (.4,) * 3, (1.1,) * 3), 'MULTIPLY'), .85))); o.location = (X, Y, z); o.rotation_euler = (0, 0, -.22)
haus(XH, FERNU + 10 if SEE else FERNU + 6)
# ------------------------------------------------------------ Gras und Blumen vorn
saat(3); G0, G1 = J((["#41591f", "#4d6a28"], ["#7fae3a", "#95bf4a", "#a6c45a"]), (["#3f4f22", "#4b5a28"], ["#7c9d3e", "#93ab4c", "#a9b160"]), (["#5a5428", "#6a5f30"], ["#a39a4a", "#b8a358", "#c4ad68"]), (["#7a6c48", "#8a7a54"], ["#c2ac7a", "#d0bd90", "#b09a6c"]))
rispe = dict(n=8, l=.15, stiel=["#8a9a52", "#a39f5e"] if FR or SO else ["#b39c66"], f=J(["#8fa35c", "#a3b06a"], ["#b79a86", "#c4ae8e", "#a98a84", "#c9b98c"], ["#c9b184", "#b89c6c"], ["#c8b58e", "#b09a72"]))
kurz = [grashorst(f"kurz{i}", gras, 110, .22, .006, G0, G1, .16, (.2, 1.2)) for i in range(4)]; mittel = [grashorst(f"mittel{i}", gras, 80, .48, .0075, G0, G1, .13, (.1, .9)) for i in range(4)]; hoch = [grashorst(f"hoch{i}", gras, 50, .62, .007, G0, G1, .12, (.05, .6), rispe) for i in range(5)]
frei = lambda X, Y, z: ~((spur(X, Y) > .25)); vor = 46
MG = J(.85, 1., .9, .012); P = punkte(int(90000 * MG * W / 1440), 10, vor, lambda X, Y, z: frei(X, Y, z) & (z > .1)); verteile("kurz", kurz, P, (.8 + .8 * rng.random(len(P))) * np.where(aufweg(P[:, 0], P[:, 1]), .55, 1), neig=fl(len(P)))
P = punkte(int(52000 * J(.7, 1., .9, .02) * W / 1440), 10, vor, lambda X, Y, z: ~aufweg(X, Y) * (.25 + .7 * ss(.40, .58, fbm(X * .5, Y * .5)))); verteile("mittel", mittel, P, .65 + .6 * rng.random(len(P)), neig=fl(len(P)))
P = punkte(int(15000 * J(.35, 1., .9, .05) * W / 1440), 10, vor, lambda X, Y, z: ~aufweg(X, Y) * (.06 + .8 * ss(.44, .62, fbm(X * .33 + 5, Y * .33)))); verteile("hoch", hoch, P, .65 + .5 * rng.random(len(P)), neig=fl(len(P), .08))
GF = J((["#5f8630", "#6f963a"], ["#8fb44a", "#a3c058", "#b4c765"]), (["#5f7a32", "#6d8638"], ["#8aa648", "#a3ad58", "#b5b468"]), (["#7a7236", "#8a8040"], ["#a99a50", "#b8a55a", "#c9ab64"]), (["#a89f7c", "#978a66"], ["#d0c49c", "#c2b48a"]))
fleck_ = [grashorst(f"fleck{i}", gras, 260, .32, .03, *GF, 1.3, (.2, 1.), None) for i in range(3)]
P = punkte(int(56000 * J(.8, 1., 1., .006) * W / 1440), 45, 330, lambda X, Y, z: (z > (.15 if SEE else -9)) * (1 - ss(120, 330, Y)) * (spur(X, Y) < .1) * ~aufweg(X, Y) * ((.6 if SEE and not WI else .10) + (.4 if SEE else .85) * ss(.40, .56, fbm(X * .012 + 5, Y * .022)))); verteile("fleck", fleck_, P, (.35 + .6 * rng.random(len(P))) * (1.15 - .45 * ss(80, 260, P[:, 1])))
saat(4)
def blume(name, h, n, strahl, l, b, c, mitte, kopf=1, kipp=.25, st="#6f8240"):
    S = Sammler()
    for i in range(n):
        a = rng.random() * TAU; q = .10 * math.sqrt(rng.random()); hh = h * (.72 + .4 * rng.random()); P = np.array([[math.cos(a) * q, math.sin(a) * q, 0], [math.cos(a) * q * 1.4, math.sin(a) * q * 1.4, hh * .5], [math.cos(a) * q * 2.1, math.sin(a) * q * 2.1, hh]]); S.dazu(*rohr(P, .0028, 4), hexf(st)); m = 6; t = rng.random(m) * .6; S.dazu(*blaetter(P[0] + (P[2] - P[0]) * t[:, None], rng.normal(0, 1, (m, 3)) + [0, 0, .8], np.tile([0, 0, 1.], (m, 1)), np.full(m, .07), np.full(m, .014), farben(m, ["#4f7c2e", "#64903a"]), "lanze"))
        for k in range(kopf):
            o = P[2] - np.array([0, 0, k * .055]) + (rng.normal(0, .018, 3) if k else 0); e = np.arange(strahl) / strahl * TAU + rng.random(); nn = np.array([rng.normal(0, .35), -.45 + rng.normal(0, .3), 1.]); nn /= np.linalg.norm(nn); A = np.cross(nn, [1, .1, 0]); A /= np.linalg.norm(A); Bq = np.cross(nn, A); Dq = np.cos(e)[:, None] * A + np.sin(e)[:, None] * Bq + nn * kipp; S.dazu(*blaetter(np.tile(o, (strahl, 1)) + Dq * l * .2, Dq, np.tile(nn, (strahl, 1)), np.full(strahl, l), np.full(strahl, b), farben(strahl, c, .06), "oval", .1, .05))
            if mitte: e = np.arange(8) / 8 * TAU; S.dazu(*blaetter(np.tile(o + nn * .004, (8, 1)), np.cos(e)[:, None] * A + np.sin(e)[:, None] * Bq + nn * .35, np.tile(nn, (8, 1)), np.full(8, l * .42), np.full(8, l * .34), farben(8, [mitte], .1), "rund", 0, .3))
    return S.netz(name, blatt, szene=False)
BL = J([(blume("hahnenfuss", .42, 5, 5, .016, .015, ["#f2c91c", "#f8da3a"], "#d9b51c", 2, .5), 1500, 23, .9), (blume("schaumkraut", .36, 5, 4, .013, .011, ["#e6d9ee", "#f0e8f4", "#d9c6e6"], None, 5, .4), 1300, 13, 1.), (blume("loewenzahn", .24, 4, 22, .020, .005, ["#f4c414", "#f9d42c"], "#e9b010", 1, .3), 1100, 33, 1.)],
  [(blume("margerite", .62, 5, 15, .026, .009, ["#f6f4ec", "#fffdf6"], "#e5b21f"), 500, 3, 1.0), (blume("glocke", .55, 4, 5, .026, .017, ["#6a6fc4", "#7f82d4", "#5a5fb4"], None, 5, 1.1), 560, 13, .95), (blume("hahnenfuss", .6, 5, 5, .014, .013, ["#f2c91c", "#f8da3a"], "#d9b51c", 2, .5), 1300, 23, .9), (blume("klee", .38, 5, 16, .015, .007, ["#b0568e", "#c573a4", "#a34a82"], "#b0568e", 1, .9), 1000, 33, 1.), (blume("witwe", .62, 4, 12, .018, .010, ["#9a86cc", "#b09bdc"], "#a893d4"), 600, 43, 1.), (blume("mohn", .58, 2, 5, .042, .044, ["#cf2f1e", "#dd4028"], "#2a2424", 1, .45), 170, 53, 1.)],
  [(blume("witwe", .5, 3, 12, .017, .010, ["#9a86cc", "#b09bdc"], "#a893d4"), 260, 43, 1.), (blume("flocke", .5, 3, 14, .016, .006, ["#a2609a", "#b377a8"], "#8a4a80", 1, .8), 260, 33, 1.)], [])
for a, n, s, g in BL:
    if SEE and s == 53: continue
    P = punkte(int(n * 2.4 * W / 1440), 10.5, 42, lambda X, Y, z: (~aufweg(X, Y)) & (z > .6 if SEE else z > -9) & (fbm(X * .35 + s, Y * .35 + s, 3) > .47)); P = P[rng.random(len(P)) < SICHT(P) ** 1.5]; streue(f"bl{s}", a, P, SICHT(P) * g * (.8 + .45 * rng.random(len(P))), neig=fl(len(P), .10))
saat(5); KR_ = J(["#5c8f30", "#74a83e", "#4f8030"], ["#4f7c2e", "#64903a", "#456f2a"], ["#8a7f3a", "#a08a40", "#6f7434"], ["#8a7350"])
kraut = [staude(f"kraut{i}", blatt, .3, 6, ("oval", (.08, .06)[i], (.035, .02)[i], 10, KR_), None, .5) for i in range(2)]; schaf = staude("schafgarbe", blatt if not WI else gras, .6, 4, ("lanze", .07, .012, 12 if not WI else 4, KR_), ("dolde", .045, J(["#f3eee2"], ["#f3eee2", "#fbf8f0"], ["#c9b38c", "#a98f66"], ["#8d7452", "#6f583c"])), .2, "#6b7a3c" if not (HE or WI) else "#8a7350")
if not WI: P = punkte(int(9000 * W / 1440), 10, 42, lambda X, Y, z: ~aufweg(X, Y) & (fbm(X * .7 + 9, Y * .7) > .46)); verteile("kraut", kraut, P, .8 + .6 * rng.random(len(P)))
if not FR: P = punkte(int(J(0, 450, 520, 300) * W / 1440), 10.5, 42, lambda X, Y, z: ~aufweg(X, Y) & (fbm(X * .3 + 19, Y * .3) > .48)); verteile("schaf", [schaf], P, .8 + .4 * rng.random(len(P)))
if SEE:   # Schilfsaum am Ufer und Seerosenblätter
    saat(6); schilf = [grashorst(f"schilf{i}", gras, 46, 2.0, .022, *J((["#8a7c4c"], ["#a3b45c", "#8fae4c", "#c9b57c"]), (["#5b6b34"], ["#7f9a48", "#93a858", "#6f8c40"]), (["#7a6a3a"], ["#c2a45c", "#b3924c", "#a8a052"]), (["#8f7a4c"], ["#d0b680", "#bfa268", "#dcc796"])), .5, (.05, .45)) for i in range(3)]
    ud = lambda X, Y: np.maximum(uL(Y) - U_(X, Y), U_(X, Y) - uR(Y)) * Y
    P = punkte(60000, 60, 330, lambda X, Y, z: (ud(X, Y) > -1.6) & (ud(X, Y) < .9) & (fbm(X * .06 + 2, Y * .06) > .42 - .1 * (Y < 120))); P[:, 2] = np.maximum(P[:, 2], -.4); verteile("schilf", schilf, P, .7 + .5 * rng.random(len(P)))
    P = punkte(16000, FERNU - 14, FERNU + 4, lambda X, Y, z: (z > -.5) & (z < .5) & (fbm(X * .03 + 2, Y * .03) > .50)); P[:, 2] = np.maximum(P[:, 2], -.3); verteile("schilff", schilf, P, .7 + .4 * rng.random(len(P)))
if HE:      # buntes Laub, vom Wind in Flecken über die Wiese verteilt
    saat(7); lm = m_blatt("falllaub", 0, .2, .7); LB_ = []
    for i, c in enumerate(["#d98a2a", "#c4502a", "#ecc040", "#b8702c"]): S = Sammler(); S.dazu(*blaetter(np.array([[-.5, 0, 0.]]), np.array([[1., 0, .1]]), np.array([[0, 0, 1.]]), np.ones(1), np.full(1, .78), farben(1, [c], 0), "rund" if i % 2 else "oval", .3, .12)); LB_.append(S.netz(f"falllaub{i}", lm, szene=False))
    P = punkte(int(34000 * W / 1440), 10, 44, lambda X, Y, z: (z > (.5 if SEE else -9)) * (.10 + .9 * ss(.46, .60, fbm(X * .22 + 31, Y * .22)))); P[:, 2] += .16 + .26 * rng.random(len(P)); verteile("laub", LB_, P, .10 + .07 * rng.random(len(P)), neig=fl(len(P), .45))
uhr("Wiese vorn")
# ------------------------------------------------------------ Pfähle, Zaun, Wasser
def pfahl(x, yo, yu, Y, dick, name, z0=None):
    X = float(X_(x / W, Y)); a, b = (zy(yu, Y) if z0 is None else z0), zy(yo, Y); t = np.linspace(0, 1, 14); r = np.random.default_rng(int(x)); P = np.stack([X + r.normal(0, dick * .04, 14) + .03 * (b - a) * t * r.normal(), Y + 0 * t, a - .8 + (b - a + .8) * t], 1); R = dick / 2 * (1 + r.normal(0, .035, 14)); P = np.vstack([P, P[-1], P[-1]]); P[-1, 2] += .01; R = np.r_[R, dick * .42, .001]; S = Sammler(); S.dazu(*rohr(P, R, 14), (.5,) * 3); S.netz(name, holz, True); return P[13]
if SEE:      # Das Wasser malt die App (szene-tal.js) hinter dieses Bild, hier ist es ein Loch. Pfähle malt sie auch
    n = Netzwerk("wasser"); n.v(n.k("ShaderNodeHoldout").outputs[0], n.aus.inputs[0]); netz("wasser", [[-900, 20, 0], [900, 20, 0], [900, 560, 0], [-900, 560, 0]], [[0, 1, 2, 3]], n.m)
else:
    ko = []      # Köpfe der Pfosten genau dort, wo Vögel sitzen
    si = D["sitze"]; si = si + [{**si[-1], "x": 2 * si[-1]["x"] - si[-2]["x"], "y": 2 * si[-1]["y"] - si[-2]["y"]}]
    for i, p in enumerate(si): Y = KR - 3.6 - .1 * i; x = p["x"] + p["neig"] * p["h"]; z0 = float(boden(X_(x / W, Y), Y)); ko.append(pfahl(x, p["y"], 0, Y, .125 * max(1, p["b"] / 4.6), f"zaun{i}", z0))
    dm = Netzwerk("draht"); dm = dm.fertig(dm.flaeche((.18, .18, .18), .5, None, .5)); S = Sammler()
    for a, b in zip(ko, ko[1:]):
        for t in (.14, .52): s = np.linspace(0, 1, 12)[:, None]; P = a + (b - a) * s; P[:, 2] -= t + .05 * np.sin(s[:, 0] * math.pi); P[:, 1] -= .06; S.dazu(*rohr(P, .005, 4), (.2,) * 3)
    S.netz("draht", dm, True)
# ------------------------------------------------------------ Licht: Himmel und Sonne getrennt, die App mischt daraus jede Tageszeit
wo = bpy.data.worlds.new("w"); sc.world = wo; wo.use_nodes = True; t = wo.node_tree; t.nodes.clear(); N = t.nodes.new; li_ = t.links.new; tc = N("ShaderNodeTexCoord"); sx = N("ShaderNodeSeparateXYZ"); li_(tc.outputs["Generated"], sx.inputs[0])
ra = N("ShaderNodeValToRGB"); li_(sx.outputs[2], ra.inputs[0]); ra.color_ramp.elements[0].color = (.88, .92, .96, 1); ra.color_ramp.elements[1].color = (.50, .66, .92, 1); ra.color_ramp.elements[1].position = .7; bg = N("ShaderNodeBackground"); li_(ra.outputs[0], bg.inputs[0]); o = N("ShaderNodeOutputWorld"); li_(bg.outputs[0], o.inputs[0]); wo.mist_settings.start = 0; wo.mist_settings.depth = 20000; wo.mist_settings.falloff = 'LINEAR'
li = bpy.data.lights.new("sonne", 'SUN'); li.energy = 3.6; li.angle = math.radians(1.6); li.color = (1, .95, .86); so = bpy.data.objects.new("sonne", li); sc.collection.objects.link(so)
from mathutils import Vector
so.rotation_euler = Vector((.74, .12, -.62)).to_track_quat('-Z', 'Y').to_euler()
cd = bpy.data.cameras.new("k"); ka = bpy.data.objects.new("k", cd); sc.collection.objects.link(ka); sc.camera = ka; ka.location = (0, 0, AUGE); ka.rotation_euler = (math.pi / 2, 0, 0); cd.sensor_fit = 'HORIZONTAL'; cd.sensor_width = 36; cd.lens = 36 * f / W; cd.shift_y = (YH - H / 2) / W; cd.clip_start = 1; cd.clip_end = 40000
sc.render.engine = 'CYCLES'; cy = sc.cycles; cy.device = 'CPU'; cy.samples = PR; cy.use_adaptive_sampling = True; cy.adaptive_threshold = .02; cy.use_denoising = True; cy.denoiser = 'OPENIMAGEDENOISE'; cy.max_bounces = 4; cy.diffuse_bounces = 2; cy.glossy_bounces = 1; cy.transmission_bounces = 2; cy.sample_clamp_indirect = 4; cy.caustics_reflective = cy.caustics_refractive = False
OBEN = math.floor(min(np.min(D["h"][0]), min(b[1] for b in D["baeume"])) - 14)      # darüber ist nur Himmel
sc.render.film_transparent = True; sc.render.use_persistent_data = True; bpy.context.view_layer.use_pass_mist = True; sc.render.resolution_x = round(W * GR); sc.render.resolution_y = round(H * GR); sc.render.resolution_percentage = 100; sc.view_settings.view_transform = 'Standard'
sc.render.use_border = sc.render.use_crop_to_border = True; sc.render.border_min_x, sc.render.border_max_x, sc.render.border_min_y, sc.render.border_max_y = 0, 1, 0, 1 - OBEN / H; YHA = FERNU + (10 if SEE else 6); json.dump(dict(oben=OBEN, haus=[round(XH, 2), round(YH + (AUGE - float(boden(X_(XH / W, YHA), YHA)) + .1) / YHA * f, 2), round(f / YHA, 4)]), open(os.path.abspath(AUS) + "-masse.json", "w")); uhr(f"Szene steht, oben {OBEN}")
if NUR: sc.render.image_settings.file_format = 'PNG'; sc.render.filepath = os.path.abspath(AUS) + ".png"; bpy.ops.render.render(write_still=True); uhr("fertig"); sys.exit()
try: sc.render.image_settings.media_type = 'MULTI_LAYER_IMAGE'
except Exception: pass
sc.render.image_settings.file_format = 'OPEN_EXR_MULTILAYER'; sc.render.image_settings.color_depth = '16'; sc.render.image_settings.color_mode = 'RGBA'
for was in ("himmel", "sonne"): li.energy = 3.6 * (was == "sonne"); bg.inputs[1].default_value = 1. * (was == "himmel"); sc.render.filepath = os.path.abspath(AUS) + f"-{was}.exr"; bpy.ops.render.render(write_still=True); uhr(was)
