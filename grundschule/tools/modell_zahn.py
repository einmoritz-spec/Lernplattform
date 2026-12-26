"""Baut grundschule/modelle/zahn/zahn.bin aus „Inside my Tooth“ (Quelle und Änderungen: modelle/zahn/QUELLEN.md).
Aufruf: pip install numpy scipy trimesh scikit-image fast_simplification, dann python3 -I tools/modell_zahn.py inside_my_tooth.glb ZIEL.bin
Von der Vorlage kommt die äußere Form. Schmelz, Zahnbein und Zahnmark sind daraus nach der Tiefe unter der Oberfläche gerechnet, damit sie als Körper ineinander sitzen."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from modell_packen import *
from modell_glb import G
from scipy import ndimage as nd
from skimage.measure import marching_cubes
rng = np.random.default_rng(3); np.random.seed(3)
H = 1.5; LO = np.array([-62.6, -330., -160.])
g = G(sys.argv[1]); N = {w[-2]: g.form(me, M) for w, me, M in g.netze()}
p = np.vstack([trimesh.Trimesh(*N[k], process=False).sample(900000) for k in ('Disection1', 'Enamel', 'Dentin')])
q = np.zeros((130, 290, 214), bool); i = np.round((p - LO) / H).astype(int); q[tuple(i[((i >= 0) & (i < q.shape)).all(1)].T)] = 1
d = np.concatenate([q[::-1], q]); d = nd.binary_erosion(nd.binary_fill_holes(nd.binary_dilation(d, iterations=2)), iterations=2)[130:]
# Die Vorlage ist vorn unsauber aufgeschnitten. Die heile hintere Hälfte wird gespiegelt, dann läuft der Schnitt mitten durch zwei Wurzeln
M_, S_ = 46, 84; hinten = d[M_:]; voll = np.concatenate([hinten[:0:-1], hinten]); mitte = len(hinten) - 1; voll = np.pad(voll, ((12, 12), (0, 0), (0, 0)))
T = nd.gaussian_filter(nd.distance_transform_edt(voll) - nd.distance_transform_edt(~voll), 1.3) * H
# Fürs Zahnmark zählt vor allem der Abstand in der Schnittebene, sonst läge die Markhöhle hinter dem Schnitt
Q = nd.gaussian_filter(nd.distance_transform_edt(voll, sampling=(2.6, 1, 1)), 1.3) * H
schnitt = 12 + mitte + (S_ - M_); T, Q = T[:schnitt + 1][::-1], Q[:schnitt + 1][::-1]                       # 0 = Schnittfläche, dahinter wächst die Tiefe
nx, ny, nz = T.shape; X, Y, Z = np.meshgrid(np.arange(nx) * H, LO[1] + np.arange(ny) * H, LO[2] + np.arange(nz) * H, indexing='ij')
st = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
schmelz_dick = 19 * st(-30, 45, Y); mark = 13.5 + 26 * st(-72, 14, Y)
B = np.minimum.reduce([-52 + 5 * np.cos(Z / 48) - Y, 158 - X, Y + 318, 150 - abs(Z)]); K = np.minimum.reduce([-6 + 7 * np.cos(Z / 48) - 9 * st(40, 0, -T) - Y, 176 - X, Y + 318, 150 - abs(Z)])
weich = lambda f, s: nd.gaussian_filter(f, s)
F = {'schmelz': np.minimum(T, schmelz_dick - T) + 0, 'zahnbein': np.minimum(T - schmelz_dick, mark - Q), 'zahnmark': np.minimum(Q - mark, T - 9), 'knochen': np.minimum(weich(B, 3), -T - 2.2), 'zahnfleisch': np.minimum.reduce([weich(K, 3), -weich(B, 3) - .5, -T - .3])}
F['schmelz'] = np.minimum(F['schmelz'], (schmelz_dick - 2.6) * 2); F['zahnbein'] = np.where(schmelz_dick < 2.6, np.minimum(T, mark - Q), F['zahnbein'])
def koerper(f, ziel):
    f = np.pad(nd.zoom(f, 1, order=1), 1, constant_values=-3.); f[0] = np.minimum(f[1], -1e-3)    # vorn genau auf der Schnittebene schließen
    v, t, _, _ = marching_cubes(f, 0); v = (v - 1) * H; m = trimesh.Trimesh(v, t[:, ::-1], process=True)
    k = [c for c in m.split(only_watertight=False) if len(c.faces) > 400]; m = trimesh.util.concatenate(k)
    vor = m.vertices[:, 0] < .02; trimesh.smoothing.filter_taubin(m, iterations=8); m.vertices[vor, 0] = 0
    a, b = fs.simplify(m.vertices.astype('f4'), m.faces.astype('i4'), target_count=ziel, agg=5); a = a + [0, LO[1], LO[2]]; return a, b
def rohr(pts, r, n=7):
    pts = np.asarray(pts, float); t = np.gradient(pts, axis=0); t /= np.linalg.norm(t, axis=1)[:, None]; u = np.cross(t, [1., .01, .02]); u /= np.linalg.norm(u, axis=1)[:, None]; w = np.cross(t, u); a = np.arange(n) * 2 * np.pi / n
    r = np.broadcast_to(r, len(pts)); v = (pts[:, None] + r[:, None, None] * (np.cos(a)[None, :, None] * u[:, None] + np.sin(a)[None, :, None] * w[:, None])).reshape(-1, 3); f = []
    for k in range(len(pts) - 1):
        for j in range(n): A, B_, C, D = k * n + j, k * n + (j + 1) % n, (k + 1) * n + j, (k + 1) * n + (j + 1) % n; f += [[A, B_, C], [B_, D, C]]
    return v, np.array(f)
# Nerven und Blutgefäße: folgen der Mitte des Zahnmarks auf der Schnittfläche
def bahnen():
    aus = {'nerven': [], 'arterien': [], 'venen': []}; m0 = F['zahnmark'][0] > 0; lab, n = nd.label(m0[:int((-70 - LO[1]) / H)])
    for k in range(1, n + 1):
        o = lab == k
        if o.sum() < 120: continue
        ys = np.where(o.any(1))[0]; c = np.array([(LO[1] + y * H, LO[2] + np.mean(np.where(o[y])[0]) * H) for y in ys]); s = np.sign(c[-1, 1])
        c = np.c_[c[:, 0], nd.gaussian_filter1d(c[:, 1], 9)]; oben = np.array([(-62, c[-1, 1] * .92), (-40, c[-1, 1] * .8), (-18, s * 27), (0, s * 25)]); unten = np.array([(-292, c[0, 1] + s * 2), (c[0, 0] - 12, c[0, 1])])
        weg = np.vstack([unten, c[::6], oben]); L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(weg, axis=0), axis=1))]; t = np.linspace(0, L[-1], 90); weg = np.c_[np.interp(t, L, weg[:, 0]), np.interp(t, L, weg[:, 1])]; weg = nd.gaussian_filter1d(weg, 2.5, axis=0, mode='nearest')
        for j, name in enumerate(aus):
            dz = (j - 1) * 3.4 + 1.1 * np.sin(t / 13 + j * 2.1); r = np.interp(t, [0, L[-1]], [1.75, 1.35]); aus[name].append(rohr(np.c_[np.full(90, -.6), weg[:, 0], weg[:, 1] + dz], r))
            e = np.array([-.6, weg[-1, 0], weg[-1, 1] + dz[-1]])
            for a, l in ((-.75 + j * .3, 24 + 4 * j), (.05 + j * .33, 30 - 5 * j), (.8 + j * .1, 20)):   # feine Verzweigungen in der Markhöhle
                u = np.linspace(0, 1, 14); aus[name].append(rohr(np.c_[np.full(14, -.6), e[1] + np.cos(a) * l * u, e[2] + np.sin(a) * l * u + 1.5 * np.sin(u * 7 + j)], 1.25 - .8 * u, 6))
    z = np.linspace(-150, 150, 120)
    for j, name in enumerate(aus): aus[name].append(rohr(np.c_[np.full(120, -.6), -292 - 5.2 * (j - 1) + 1.6 * np.sin(z / 17 + j * 2), z], 2.1))
    return aus
def eins(l):
    V, Q, b = [], [], 0
    for v, f in l: V.append(v); Q.append(f + b); b += len(v)
    return np.vstack(V), np.vstack(Q)
alle = {n: koerper(F[n], z) for n, z in (('schmelz', 9000), ('zahnbein', 13000), ('zahnmark', 6000), ('zahnfleisch', 9000), ('knochen', 9000))}; alle.update({n: eins(l) for n, l in bahnen().items()})
L = []
for n, (v, f) in alle.items():
    m = trimesh.Trimesh(np.c_[v[:, 2], v[:, 0], v[:, 1]], f, process=True); m.fix_normals()
    # Kanten am Schnitt hart lassen: Punkte der Schnittfläche bekommen eine eigene Normale
    fl = m.face_normals; vorn = (fl[:, 1] < -.94) & (np.abs(m.triangles_center[:, 1]) < .05) if n in F else np.zeros(len(fl), bool); A, B_ = m.submesh([~vorn], append=True), m.submesh([vorn], append=True) if vorn.any() else None
    v2, f2, n2 = np.array(A.vertices), np.array(A.faces), np.array(A.vertex_normals)
    if B_ is not None: f2 = np.vstack([f2, B_.faces + len(v2)]); v2 = np.vstack([v2, B_.vertices]); n2 = np.vstack([n2, np.tile([0, -1., 0], (len(B_.vertices), 1))])
    L.append((n, v2, f2, n2, np.ones(len(v2)))); print(n, len(f2), v2.min(0).round(), v2.max(0).round())
packe(L, sys.argv[2]); print(os.path.getsize(sys.argv[2]) // 1000, 'KB')
