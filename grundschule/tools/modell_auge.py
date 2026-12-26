"""Baut grundschule/modelle/auge/auge.bin aus dem Auge des Human Reference Atlas (Quelle und Änderungen: modelle/auge/QUELLEN.md).
Vorher laden: https://cdn.humanatlas.io/digital-objects/ref-organ/eye-female-left/latest/assets/3d-vh-f-eye-l.glb
Aufruf: pip install numpy scipy trimesh embreex scikit-image fast_simplification manifold3d mapbox_earcut, dann python3 -I tools/modell_auge.py VORLAGE.glb ZIEL.bin
Teile gibt es zweimal: ganz (g_…) und an der Mitte aufgeschnitten (h_…). Behalten wird die Hälfte zur Nase hin, dort sitzt der Sehnerv."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from modell_sinne import *
from modell_packen import packe
from modell_glb import G
MASS = 13.; MITTE = np.array([32., -18., 765.])      # Augenmitte in mm, danach 13-fach vergrößert
g = G(sys.argv[1]); N = {w[-1][5:-2] if w[-1].endswith('_L') else w[-1][5:]: g.form(me, M) for w, me, M in g.netze()}
def hra(*namen):
    l = []
    for n in namen: v, f = N[n]; m = trimesh.Trimesh(np.c_[v[:, 0], -v[:, 2], v[:, 1]] * 1000 - MITTE, f, process=True); m.merge_vertices(digits_vertex=4); l.append(m)
    return eins(l)
K = Gitter([-14.4, -12.8, -14.4], [13.8, 13.6, 14.2], .1); X, Y, Z = K.achsen()
leder = K.innen(hra('sclera')) | K.innen(hra('corneo_scleral_junction')); netz = hra('retina'); glas = K.innen(hra('vitreous_humor'))
hohl = nd.binary_fill_holes(K.innen(netz) | glas)
def ab(b, r): return nd.distance_transform_edt(b) * .2 > r
hohl = np.pad(hohl, 45)[::2, ::2, ::2]; hohl = ~ab(~hohl, 4.); hohl = ab(hohl, 8.); hohl = ~ab(~hohl, 4.)      # Nähte und Dellen der Vorlage glätten
hohl = nd.zoom(hohl.astype('f4'), 2, order=1, grid_mode=True, mode='nearest')[45:45 + K.form[0], 45:45 + K.form[1], 45:45 + K.form[2]] > .5
voll = nd.binary_fill_holes(nd.distance_transform_edt(nd.distance_transform_edt(~(leder | hohl)) < 12) > 12); A = K.tiefe(voll, 1.2) - .45      # nirgends durch die Lederhaut hindurch
L = K.tiefe(leder, 1.2); I = K.tiefe(hohl, 5)
# Raum zwischen Lederhaut und Netzhaut gehört der Aderhaut. Die echten Schichten sind viel dünner und wären nicht zu sehen
SN = np.array([27.95, -8.6, 764.95]) - MITTE; loch = np.sqrt((X - SN[0]) ** 2 + (Z - SN[2]) ** 2); hinten = np.where(Y > 0, loch, 99.)
vorn = np.minimum(Y + 8.35, np.where(Y < 0, np.hypot(X, Z) - 7.3, 9.))                                       # Rand vorn, wo der Ziliarmuskel beginnt
L = np.where(vorn > -.3, np.minimum(L, -I - .27), L)          # überall mindestens ein Viertel Millimeter Platz für die Aderhaut
ader = np.minimum.reduce([I + 2.2, A, -L - .02, .12 - I, np.broadcast_to(vorn, K.form), hinten - 1.15]); netzh = np.minimum.reduce([I - .16, .72 - I, np.broadcast_to(vorn - .1, K.form), hinten - .2])
gk = np.minimum(I - .8, K.tiefe(glas & ~nd.binary_dilation(K.innen(hra('lens')), iterations=2), 1.5))
iris = max(hra('iris').split(only_watertight=False), key=lambda m: len(m.faces)); trimesh.repair.fill_holes(iris)
r = np.hypot(iris.vertices[:, 0], iris.vertices[:, 2]); iris.vertices[:, [0, 2]] *= (1 + .11 * np.clip((r - 2.5) / 2.7, 0, 1))[:, None]     # bis an die Lederhaut heran
nerv = rohr(weg([[SN[0] + .3, 8.7, SN[2]], [SN[0], 9.9, SN[2]], [SN[0] - .8, 13, SN[2] - .1], [SN[0] - 2.6, 17, SN[2] - .5], [SN[0] - 5, 21.5, SN[2] - .8]], 40), np.interp(np.arange(40), [0, 5, 9, 39], [.95, 1., 1.75, 1.8]), 28)
# Teil: (fein, Dreiecke ganz, Dreiecke halb)
TEILE = {'lederhaut': (K.netz(L), 15000, 9000), 'aderhaut': (K.netz(ader), 12000, 8000), 'netzhaut': (K.netz(netzh), 12000, 8000), 'glaskoerper': (K.netz(gk), 6000, 4500), 'linse': (hra('lens'), 1700, 1200), 'iris': (iris, 13000, 7000),
         'ziliar': (hra('ciliary_body'), 9000, 5000), 'faeden': (hra('suspensory_ligament_of_lens'), 7000, 3600), 'hornhaut': (hra('cornea'), 5000, 3000), 'sehnerv': (nerv, 2300, 2300)}
DREH = np.array([[0, 1., 0], [-1, 0, 0], [0, 0, 1]])      # das Auge blickt nach links, die Schnittfläche zeigt zum Betrachter
mix = lambda a, b, t: np.asarray(a) + (np.asarray(b) - a) * np.clip(t, 0, 1)[:, None]; rgb = lambda h: np.array([h >> 16, h >> 8 & 255, h & 255]) / 255
def f_iris(v, n):
    v, n = v @ DREH / MASS, n @ DREH; r = np.hypot(v[:, 0], v[:, 2]); a = np.arctan2(v[:, 2], v[:, 0]); s = .5 + .28 * np.sin(a * 41 + 2 * np.sin(a * 7)) + .22 * np.sin(a * 97 + r * 3)
    c = mix(rgb(0x3f86b8), rgb(0x9fd0e6), s); c = mix(c, rgb(0xc79a56), (2.75 - r) / .8 * (.6 + .4 * s)); c = mix(c, rgb(0x1c3f60), (r - 4.35) / .8); return np.where((v[:, 1] > -10.05 + .0 * r)[:, None] & (n[:, 1] > .2)[:, None], rgb(0x5a3a2a), c)
def f_netz(v, n):
    d = np.linalg.norm(v @ DREH / MASS - [SN[0], 9.2, SN[2]], axis=1); gelb = np.linalg.norm(v @ DREH / MASS - [-.4, 9.6, 0], axis=1); c = mix(rgb(0xe8895a), rgb(0xc7663f), (gelb < 1.4) * (1.4 - gelb)); return mix(c, rgb(0xffd9bd), (1.75 - d) / .5)
FARBE = {'iris': f_iris, 'netzhaut': f_netz}
aus = []
for art in 'gh':
    for n, (fein, zg, zh) in TEILE.items():
        halb = art == 'h' and n != 'sehnerv'; m = schneide(fein, [0, 0, 0], [-1, 0, 0], zh) if halb else duenner(fein.copy(), zg); eb = ([0, 0, 0], [0, -1., 0]) if halb else None
        m.vertices = m.vertices @ DREH.T * MASS; aus.append(fertig(f'{art}_{n}', m, 400 if (art, n) == ('g', 'netzhaut') else 60, eb, FARBE.get(n)))
packe(aus, sys.argv[2]); print(sum(len(t[2]) for t in aus), 'Dreiecke', os.path.getsize(sys.argv[2]) // 1000, 'KB')
