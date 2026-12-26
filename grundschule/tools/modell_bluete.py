"""Baut grundschule/modelle/bluete/bluete.bin aus „Anatomy of a flower“ (Quelle und Änderungen: modelle/bluete/QUELLEN.md).
Aufruf: pip install numpy scipy trimesh fast_simplification pillow embreex, dann python3 -I tools/modell_bluete.py anatomy_of_a_flower.glb ZIEL.bin
Die Vorlage ist ein einziges Netz. Es wird in zusammenhängende Stücke zerlegt, die Farben kommen aus dem Bild der Vorlage auf die Punkte."""
import io, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from modell_packen import *
from modell_glb import G
from PIL import Image
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
g = G(sys.argv[1]); w, me, M = g.netze()[0]; v, f = g.form(me, M); at = g.j['meshes'][me]['primitives'][0]['attributes']; uv = np.array(g.acc(at['TEXCOORD_0'])) % 1; nr = np.array(g.acc(at['NORMAL']), float) @ np.linalg.inv(M[:3, :3]); nr /= np.linalg.norm(nr, axis=1)[:, None]
b = g.j['bufferViews'][g.j['images'][0]['bufferView']]; g.f.seek(g.o + b.get('byteOffset', 0)); T = np.asarray(Image.open(io.BytesIO(g.f.read(b['byteLength']))).convert('RGB').resize((1024, 1024), Image.BOX)) / 255
_, ix = np.unique(np.round(v, 4), axis=0, return_inverse=True); e = ix.ravel()[f]; n = e.max() + 1
c = connected_components(coo_matrix((np.ones(2 * len(f)), (np.r_[e[:, 0], e[:, 1]], np.r_[e[:, 1], e[:, 2]])), shape=(n, n)), directed=False)[1][e[:, 0]]
def fein(v, f, *a):   # jedes Dreieck vierteln, damit die Farben auf den Blütenblättern weich verlaufen
    k = np.sort(np.vstack([f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 0]]]), 1); u, i = np.unique(k, axis=0, return_inverse=True); i = i.ravel().reshape(3, -1) + len(v); m = lambda x: np.vstack([x, (x[u[:, 0]] + x[u[:, 1]]) / 2])
    A, B, C = f.T; ab, bc, ca = i; return m(v), np.vstack([np.c_[A, ab, ca], np.c_[ab, B, bc], np.c_[ca, bc, C], np.c_[ab, bc, ca]]), *[m(x) for x in a]
S = {}
for k in range(c.max() + 1):
    q = f[c == k]; u, i = np.unique(q, return_inverse=True); p = v[u]; S[k] = (p, i.reshape(-1, 3), nr[u], uv[u]); S[k] += (len(q), p.min(0), p.max(0))
aus = {}; dazu = lambda n, s: aus.setdefault(n, []).append(s[:4])
def teile(s, maske):   # Dreiecke eines Stücks trennen
    for ja in (True, False):
        q = s[1][maske == ja]; u, i = np.unique(q, return_inverse=True); yield s[0][u], i.reshape(-1, 3), s[2][u], s[3][u]
blatt = [s for s in S.values() if s[4] == 2288]; faden = [s for s in S.values() if s[4] == 176 and s[6][1] > 1]; beutel = [s for s in S.values() if s[4] == 320]
for i, s in enumerate(sorted(blatt, key=lambda s: np.arctan2(s[0][:, 2].mean(), s[0][:, 0].mean()))): dazu(f'blatt_{i + 1}', fein(*s[:4]))
for i, s in enumerate(sorted(faden, key=lambda s: np.arctan2(s[0][:, 2].mean(), s[0][:, 0].mean()))):
    o = s[0][s[0][:, 1].argmax()]; dazu(f'staub_{i + 1}', s); dazu(f'staub_{i + 1}', beutel.pop(min(range(len(beutel)), key=lambda j: np.linalg.norm(beutel[j][0].mean(0) - o))))
for s in S.values():
    if s[4] == 2956:
        m = s[0][s[1]].mean(1); a, b_ = teile(s, (m[:, 1] < .0) & (np.hypot(m[:, 0], m[:, 2]) < .075)); dazu('stiel', a); dazu('kelch', b_)
    elif s[4] == 672:
        a, b_ = teile(s, s[0][s[1]].mean(1)[:, 1] > .56); dazu('griffel', a); dazu('fruchtknoten', b_)
    elif s[4] == 384: dazu('narbe', s)
    elif s[4] == 192 and s[6][1] < .6: dazu('samenanlagen', s)
    elif s[4] == 28: dazu('fruchtknoten', s)
# Verdeckung (Schatten) mit der ganzen Blüte rechnen
L = []; ganz = trimesh.Trimesh(np.vstack([s[0] for t in aus.values() for s in t]), np.vstack([s[1] + o for s, o in zip([s for t in aus.values() for s in t], np.cumsum([0] + [len(s[0]) for t in aus.values() for s in t]))]), process=False)
i = np.arange(80) + .5; ph = np.arccos(1 - 2 * i / 80); th = np.pi * (1 + 5 ** .5) * i; D = np.c_[np.cos(th) * np.sin(ph), np.sin(th) * np.sin(ph), np.cos(ph)]
def offen(p, n):
    o = np.zeros(len(p)); z = np.zeros(len(p))
    for d in D: k = np.where(n @ d > .05)[0]; h = ganz.ray.intersects_first(p[k] + n[k] * .006, np.repeat(d[None], len(k), 0)); z[k] += n[k] @ d; o[k] += (n[k] @ d) * (h < 0)
    return o / np.maximum(z, 1e-6)
for name, l in aus.items():
    o = np.cumsum([0] + [len(s[0]) for s in l]); p = np.vstack([s[0] for s in l]); q = np.vstack([s[1] + o_ for s, o_ in zip(l, o)]); n = np.vstack([s[2] for s in l]); n /= np.maximum(np.linalg.norm(n, axis=1), 1e-9)[:, None]; u = np.vstack([s[3] for s in l])
    farbe = T[np.clip((u[:, 1] * 1024).astype(int), 0, 1023), np.clip((u[:, 0] * 1024).astype(int), 0, 1023)]; a = .45 + .55 * offen(p, n)
    L.append((name, np.c_[p[:, 0], -p[:, 2], p[:, 1]] * 300, q, np.c_[n[:, 0], -n[:, 2], n[:, 1]], a, farbe)); print(name, len(q), L[-1][1].min(0).round(), L[-1][1].max(0).round())
packe(L, sys.argv[2]); print(os.path.getsize(sys.argv[2]) // 1000, 'KB')
