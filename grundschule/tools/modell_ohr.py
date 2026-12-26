"""Baut grundschule/modelle/ohr/ohr.bin aus drei freien Vorlagen (Quellen und Änderungen: modelle/ohr/QUELLEN.md).
Vorher laden, außerhalb des Repos, in einen Ordner QUELLE:
  FJ2811.obj, FJ3386.obj   Ohrmuscheln und rechtes Schläfenbein, aus isa_BP3D_4.0_obj_99.zip, https://dbarchive.biosciencedbc.jp/en/bodyparts3d/
  ScalaVestibuli.ply, ScalaTympani.ply, Malleus.ply, Incus.ply, Stapes.ply, TympanicMembrane.ply, CochlearNerve.ply   OpenEar „Delta“, https://zenodo.org/records/4362584
Aufruf: pip install numpy scipy trimesh embreex scikit-image fast_simplification shapely networkx, dann python3 -I tools/modell_ohr.py QUELLE ZIEL.bin
Rechtes Ohr, die Schnecke liegt vorn. Mittel- und Innenohr behalten ihre echte Größe und Lage zueinander."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from modell_sinne import *
from modell_packen import packe
Q = sys.argv[1]; MASS = 5.5; MITTE = np.array([-45., -88, 1506])
# ---------- OpenEar in den Kopf von BodyParts3D setzen: x zum Scheitel, der Hörnerv zur Kopfmitte, das Trommelfell ans Ende des knöchernen Gehörgangs ----------
aussen, vorn = np.array([0, .567, -.824]), np.array([0, .824, .567]); DREH = np.array([-aussen, -vorn, [1, 0, 0]])
lade = lambda n: trimesh.load(f'{Q}/{n}', process=True, force='mesh'); tm = lade('TympanicMembrane.ply'); mitte = tm.vertices.mean(0) @ DREH.T; TROMMEL = np.array([-41., -87, 1505])
def oe(n): m = lade(n + '.ply'); m.vertices = m.vertices @ DREH.T - mitte + TROMMEL - MITTE; m.fix_normals(); return m
def bp(n, halb=None):
    m = lade(n + '.obj'); m = max(m.split(only_watertight=False) if halb is None else [k for k in m.split(only_watertight=False) if halb(k)], key=lambda k: len(k.faces)); m.vertices -= MITTE; return m
glatt = lambda m, n=4: (trimesh.smoothing.filter_taubin(m, iterations=n), m)[1]
st = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
def rohrfeld(K, pts, r):
    """Halbmesser minus Abstand zur Mittellinie, dazu die Stelle auf der Linie"""
    from scipy.spatial import cKDTree
    X, Y, Z = K.achsen(); p = np.stack(np.broadcast_arrays(X, Y, Z), -1).reshape(-1, 3); d, i = cKDTree(pts).query(p, workers=-1); return (np.asarray(r)[i] - d).reshape(K.form).astype('f4'), i.reshape(K.form)
tm = oe('TympanicMembrane'); w, v = np.linalg.eigh(np.cov((tm.vertices - tm.vertices.mean(0)).T)); tn = v[:, 0] * np.sign(-v[0, 0]); tc = tm.vertices.mean(0)      # Normale zeigt nach außen
# ---------- Gehörgang, vorn offen ----------
gang = weg(np.array([[-68.5, -83, 1505.3], [-62, -84.3, 1506.6], [-55, -86.4, 1507.2], [-48, -87.4, 1506], [-40, -87, 1504.6]]) - MITTE, 240); gr = np.interp(np.linspace(0, 1, 240), [0, .2, .55, .8, 1], [4.6, 3.9, 3.5, 4.3, 4.7])
G = Gitter([-26, -5, -8], [7, 14, 9], .16); X, Y, Z = G.achsen(); f, i = rohrfeld(G, gang, gr); my = gang[i, 1]
vor_tm = (X - tc[0]) * tn[0] + (Y - tc[1]) * tn[1] + (Z - tc[2]) * tn[2] - .75; kante = np.broadcast_to(X + 16.6, G.form)
gehoer = np.minimum.reduce([-f, f + 1.15, vor_tm, kante, (Y - my) + .3])
T = {'gehoergang': (G.netz(gehoer), 6500)}
# ---------- Ohrmuschel ----------
O = Gitter([-42, -19, -30], [-14, 24, 34], .3); X, Y, Z = O.achsen(); f, _ = rohrfeld(O, gang, gr); ohr = bp('FJ2811', lambda k: k.centroid[0] < 0); b = nd.binary_closing(O.innen(ohr), iterations=4); T['ohrmuschel'] = (O.netz(np.minimum(O.tiefe(b, 2.2), -f - .1), glatt=10), 17000)
# ---------- Innenohr: Schnecke und Bogengänge sind in der Vorlage ein Stück ----------
I = Gitter([2, -7, -7], [18, 16, 13], .1); X, Y, Z = I.achsen(); sv, stt = oe('ScalaVestibuli'), oe('ScalaTympani'); a, b = I.innen(sv), I.innen(stt)
teilung = (np.array([24., 20, 38.8]) @ DREH.T - mitte + TROMMEL - MITTE); tr = -(X * DREH[0, 2] + Y * DREH[1, 2] - (teilung[0] * DREH[0, 2] + teilung[1] * DREH[1, 2]))      # positiv auf der Seite der Bogengänge
beide = nd.distance_transform_edt(~(a | b)) < 4.5; beide = nd.distance_transform_edt(beide) > 1.6; schn = I.tiefe(beide, 1.3); bog = I.tiefe(a, 1.) + .12
T['schnecke'] = (I.netz(np.maximum(np.minimum(schn, -tr - .03), I.tiefe(b, 1.2)), klein=1500), 14000); T['bogengaenge'] = (I.netz(np.minimum(np.minimum(bog, tr - .03), -I.tiefe(b, 1.) - .1), klein=1500), 9000)
# ---------- Mittelohr ----------
for n, q in (('hammer', 'Malleus'), ('amboss', 'Incus'), ('steigbuegel', 'Stapes')): T[n] = (glatt(oe(q)), 4000)
T['trommelfell'] = (glatt(tm.copy(), 40), 5000)
# ---------- Hörnerv, vor dem Hirnstamm gekappt; Ohrtrompete selbst gezogen ----------
nerv = oe('CochlearNerve'); H = Gitter([7, -5, -7], [24, 13, 11], .15); X, Y, Z = H.achsen(); nb = H.innen(nerv); hn = H.tiefe(nb, 2.)
linie = []                                             # Mitte des Nervs, Scheibe für Scheibe
for x in np.arange(11.2, 23, .5): q = nb[int((x - 7) / .15)][None]; linie.append([x, (Y * q).sum() / q.sum(), (Z * q).sum() / q.sum()])
linie = np.array(linie); linie[:, 1:] = nd.gaussian_filter1d(linie[:, 1:], 3, axis=0, mode='nearest'); f, _ = rohrfeld(H, weg(linie, 120), np.interp(np.linspace(0, 1, 120), [0, .35, 1], [3.1, 2.5, 2.3]))      # das Bündel im Gehörgang des Knochens ist breiter, hier nur ein Strang
hn = np.minimum(nd.gaussian_filter(np.minimum(hn, f), 2), np.broadcast_to(22.2 - X, H.form)); T['hoernerv'] = (H.netz(hn, klein=2000), 5000)
tube = weg(np.array([[-39.2, -90.6, 1504], [-36.5, -96, 1501], [-31, -102, 1497], [-25, -108, 1492.5], [-18.5, -114, 1487]]) - MITTE, 60); u = np.linspace(0, 1, 60); T['ohrtrompete'] = (rohr(tube, np.c_[np.interp(u, [0, .1, .4, 1], [1.6, 1.7, 1.05, 2.]), np.interp(u, [0, .1, .4, 1], [2.1, 2.2, 1.4, 3.6])], 22), 9999)
# ---------- Schläfenbein, vorn aufgeschnitten, mit Platz für alles andere ----------
B = Gitter([-20, -2, -26], [33, 28, 26], .28); X, Y, Z = B.achsen(); k = B.tiefe(nd.binary_fill_holes(nd.binary_closing(np.pad(B.innen(bp('FJ3386')), 6), iterations=5)[6:-6, 6:-6, 6:-6]), 1.6)
schnitt = Y - (.4 + 9.2 * st(-6, 5.5, X)) ; f, _ = rohrfeld(B, gang, gr); frei = [-f - 1.35]
def abstand(m, mehr): return -B.tiefe(B.innen(m), .8) - mehr
frei += [abstand(oe('ScalaVestibuli'), .55), abstand(oe('ScalaTympani'), .55), abstand(nerv, .4), abstand(T['schnecke'][0], .4)]
hoehle = nd.distance_transform_edt(~(B.innen(oe('Malleus')) | B.innen(oe('Incus')) | B.innen(oe('Stapes')) | B.innen(tm))) * B.h; frei.append(nd.gaussian_filter(hoehle, 2) - 2.)
rand = np.minimum.reduce(np.broadcast_arrays(X + 14 + .8 * np.sin(Z / 4), 30 - X, 22 - Y, 19 + 1.2 * np.sin(X / 6) - Z, Z + 21 + 1.2 * np.sin(X / 5)))
T['knochen'] = (B.netz(np.minimum.reduce(np.broadcast_arrays(k, schnitt, rand, *frei)), glatt=3, klein=3000), 24000)
aus = []
for n, (m, z) in T.items(): m = duenner(m, z); m.apply_scale(MASS); aus.append(fertig(n, m, 40 if n != 'knochen' else 70))
packe(aus, sys.argv[2]); print(sum(len(t[2]) for t in aus), 'Dreiecke', os.path.getsize(sys.argv[2]) // 1000, 'KB')
