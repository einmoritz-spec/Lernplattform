"""Gemeinsames für modell_auge.py und modell_ohr.py: Körper aus Abstandsfeldern, glatte Schnitte, Rohre, Schatten je Punkt.
Achsen wie in modell_packen.py: x nach links aus Sicht der Person, y nach hinten, z nach oben."""
import numpy as np, trimesh, fast_simplification as fs
from scipy import ndimage as nd
from skimage.measure import marching_cubes

class Gitter:
    """Würfelgitter mit Kantenlänge h um den Kasten lo..hi"""
    def __init__(s, lo, hi, h): s.lo = np.array(lo, float); s.h = h; s.form = tuple(np.ceil((np.array(hi) - lo) / h).astype(int) + 1)
    def achsen(s): return np.meshgrid(*[s.lo[i] + np.arange(s.form[i]) * s.h for i in range(3)], indexing='ij', sparse=True)
    def innen(s, m):
        """gefülltes Netz: je Säule entlang z zählt, wie oft die Oberfläche durchstoßen wird"""
        gx, gy = [g.ravel() for g in np.meshgrid(*[s.lo[i] + np.arange(s.form[i]) * s.h + 1.3e-4 for i in (0, 1)], indexing='ij')]
        o = np.c_[gx, gy, np.full(len(gx), s.lo[2] - 1.)]; loc, ir, _ = m.ray.intersects_location(o, np.tile([0, 0, 1.], (len(o), 1)), multiple_hits=True)
        k = np.clip(np.ceil((loc[:, 2] - s.lo[2]) / s.h).astype(int), 0, s.form[2]); z = np.zeros((len(o), s.form[2] + 1), int); np.add.at(z, (ir, k), 1)
        return nd.binary_opening((np.cumsum(z, 1)[:, :-1] % 2 == 1).reshape(s.form)) | False
    def tiefe(s, b, glatt=1.): return nd.gaussian_filter((nd.distance_transform_edt(b) - nd.distance_transform_edt(~b)).astype('f4'), glatt) * s.h      # innen positiv, in mm
    def netz(s, f, ziel=10 ** 9, glatt=6, klein=300):
        """Oberfläche f = 0, geglättet und vereinfacht"""
        f = np.pad(f, 1, constant_values=-1.); v, t, _, _ = marching_cubes(f, 1.7e-4); m = trimesh.Trimesh((v - 1) * s.h + s.lo, t[:, ::-1], process=True)
        m = trimesh.util.concatenate([k for k in m.split(only_watertight=False) if len(k.faces) > klein])
        if glatt: trimesh.smoothing.filter_taubin(m, iterations=glatt)
        return duenner(m, ziel)

def duenner(m, ziel, agg=4):
    if len(m.faces) > ziel: m = trimesh.Trimesh(*fs.simplify(m.vertices.astype('f4'), m.faces.astype('i4'), target_count=ziel, agg=agg), process=True)
    m.update_faces(m.nondegenerate_faces()); m.remove_unreferenced_vertices(); m.fix_normals(); return m
def schneide(m, punkt, normale, ziel):
    """behält die Seite, in die normale zeigt, und schließt die Schnittfläche. Erst schneiden, dann vereinfachen: Danach ist ein Netz oft nicht mehr geschlossen"""
    if not m.is_watertight: print('offen, ohne Schnittfläche')
    p, n = np.array(punkt, float), np.array(normale, float); m = duenner(m.slice_plane(p, n, cap=m.is_watertight), ziel); d = (m.vertices - p) @ n; k = np.abs(d) < .04; m.vertices[k] -= d[k, None] * n; return m
def eins(l): return trimesh.util.concatenate(l)
def weg(pts, n=60):
    """glatte Linie durch die Punkte"""
    from scipy.interpolate import CubicSpline
    pts = np.array(pts, float); t = np.r_[0, np.cumsum(np.linalg.norm(np.diff(pts, axis=0), axis=1))]; return CubicSpline(t, pts)(np.linspace(0, t[-1], n))
def rohr(pts, r, n=16, zu=True):
    """Rohr entlang der Punkte. r: Halbmesser, einzeln je Punkt oder (quer, hoch)"""
    pts = np.asarray(pts, float); t = np.gradient(pts, axis=0); t /= np.linalg.norm(t, axis=1)[:, None]; u = np.cross(t, [.01, .02, 1.]); u /= np.linalg.norm(u, axis=1)[:, None]; w = np.cross(u, t); a = np.arange(n) * 2 * np.pi / n
    r = np.asarray(r, float); r = np.broadcast_to(r if r.ndim == 2 else (r[:, None] if r.ndim else r), (len(pts), 2))
    v = (pts[:, None] + r[:, :1, None] * np.cos(a)[None, :, None] * u[:, None] + r[:, 1:, None] * np.sin(a)[None, :, None] * w[:, None]).reshape(-1, 3); f = []
    for k in range(len(pts) - 1):
        for j in range(n): A, B, C, D = k * n + j, k * n + (j + 1) % n, (k + 1) * n + j, (k + 1) * n + (j + 1) % n; f += [[A, B, C], [B, D, C]]
    if zu:
        e = (len(pts) - 1) * n; v = np.vstack([v, pts[0], pts[-1]]); f += [[len(v) - 2, (j + 1) % n, j] for j in range(n)] + [[len(v) - 1, e + j, e + (j + 1) % n] for j in range(n)]
    m = trimesh.Trimesh(v, np.array(f), process=True); m.fix_normals(); return m

RICHTUNG = (lambda i, n: np.c_[np.cos(np.pi * (1 + 5 ** .5) * i) * np.sqrt(1 - (1 - 2 * i / n) ** 2), np.sin(np.pi * (1 + 5 ** .5) * i) * np.sqrt(1 - (1 - 2 * i / n) ** 2), 1 - 2 * i / n])(np.arange(64) + .5, 64)
def offen(m, p, n, weit):
    """Anteil freier Strahlen in der Halbkugel über jedem Punkt"""
    o = np.zeros(len(p)); g = np.zeros(len(p)); eps = weit * .004
    for d in RICHTUNG:
        c = n @ d; k = np.where(c > .05)[0]
        if not len(k): continue
        q = p[k] + n[k] * eps; loc, ir, _ = m.ray.intersects_location(q, np.tile(d, (len(k), 1)), multiple_hits=False); frei = np.ones(len(k), bool); frei[ir[np.linalg.norm(loc - q[ir], axis=1) < weit]] = False; o[k] += c[k] * frei; g[k] += c[k]
    return o / np.maximum(g, 1e-6)
def fertig(name, m, weit, ebene=None, farbe=None):
    """→ Eintrag für packe(). ebene = (Punkt, Normale nach außen): Dort bleibt die Kante scharf. farbe(Punkte, Normalen) → Farben je Punkt"""
    if ebene is None: teile = [m]
    else:
        p, n = map(np.asarray, ebene); f = (m.face_normals @ n > .97) & (np.abs((m.triangles_center - p) @ n) < .06); teile = [m.submesh([k], append=True) for k in (~f, f) if k.any()]
    V, F, N, b = [], [], [], 0
    for i, t in enumerate(teile): V.append(np.array(t.vertices)); F.append(np.array(t.faces) + b); N.append(np.tile(np.asarray(ebene[1], float), (len(t.vertices), 1)) if i else np.array(t.vertex_normals)); b += len(t.vertices)
    V, F, N = map(np.vstack, (V, F, N)); print(f'{name:14} {len(F):6} Dreiecke', V.min(0).round(1), V.max(0).round(1)); return (name, V, F, N, offen(m, V, N, weit), *([farbe(V, N)] if farbe else []))
