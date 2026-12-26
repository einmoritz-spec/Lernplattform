"""Baut grundschule/modelle/dampfmaschine/{dampfmaschine.bin,gang.js} aus „Model of the Watt Steam Engine with animation“ (Quelle und Änderungen: modelle/dampfmaschine/QUELLEN.md).
Aufruf: pip install numpy scipy trimesh fast_simplification embreex, dann python3 -I tools/modell_dampfmaschine.py model_of_the_watt_steam_engine_with_animation.glb ZIELORDNER
Netze heißen in der Datei Teil.Stoff.Gang. Ein Gang ist die Bewegung über eine Umdrehung der Kurbel: Drehung um die Tiefenachse und Verschiebung, als Fourierreihe."""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from modell_packen import *
from modell_glb import G
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
g = G(sys.argv[1]); J = g.j; ZIEL = sys.argv[2]
r = lambda a, b: list(range(a, b + 1))
TEILE = {
  'gestell': r(19, 29) + [31, 32, 36, 39, 40, 42, 43, 45, 46, 47, 48, 49, 51, 64, 65, 66, 67, 68, 69, 70, 71, 159, 173, 106] + r(91, 102) + [104, 105],
  'zylinder': [58, 59, 79, 88, 89, 90, 136, 161], 'kolben': [122, 129, 130, 166], 'gestaenge': [74, 117, 118, 119, 120, 121, 123, 124, 127, 128], 'balancier': [41, 44, 72, 73],
  'pleuel': [38], 'kurbel': [33, 34, 103], 'schwungrad': [30, 35, 37, 171, 172], 'steuerung': [50, 60, 61, 62, 63, 107, 115, 116, 131, 132, 139, 140, 141, 142, 143, 144, 167, 168, 169],
  'hahn': [108, 109, 110, 111, 112, 113, 114, 133, 134, 135, 137, 138, 163, 164, 165], 'kondensator': [56, 57, 78, 82, 83, 84, 152, 153, 160], 'luftpumpe': [54, 55, 77, 85, 86, 87, 125, 126, 145, 147, 162],
  'speisepumpe': [53, 76, 81, 155, 156, 157, 158], 'kaltwasser': [52, 75, 80, 146, 148, 149, 150, 151, 154, 170] }
STOFF = {0: 'eisen', 1: 'eisen', 2: 'eisen', 3: 'glas', 4: 'eisen', 5: 'messing', 6: 'eisen'}
KLEIN = {171: 14000, 172: 2400, 39: 3000, 40: 1600, 41: 2000, 44: 2000, 67: 2600, 38: 1600, 29: 1900}
alle = [m for t in TEILE.values() for m in t]; assert sorted(alle) == list(range(19, 174)), sorted(set(range(19, 174)) ^ set(alle))

# ---- Ruhelage: alles in mm mit Tiefe nach hinten und Höhe nach oben, Boden der Maschine bei 0
netze = {me: M for _, me, M in g.netze()}; BODEN = 1.07
def form(i):
    v, f = g.form(i, netze[i]); _, ix, inv = np.unique(np.round(v, 5), axis=0, return_index=True, return_inverse=True); v = v[ix]; f = inv.ravel()[f]; f = f[(f[:, 0] != f[:, 1]) & (f[:, 1] != f[:, 2]) & (f[:, 0] != f[:, 2])]
    if np.linalg.det(netze[i][:3, :3]) < 0: f = f[:, ::-1]
    v = np.c_[v[:, 0], v[:, 1] - BODEN, v[:, 2]] * 1000
    if i in KLEIN: v, f = fs.simplify(v.astype('f4'), f.astype('i4'), target_count=KLEIN[i], agg=3 if i != 171 else 5); v = v.astype(float)
    return v, f
def kanten(v, f, grad=38):   # scharfe Kanten bleiben scharf: Normale je Ecke nur über ähnlich gerichtete Nachbarflächen
    n = np.cross(v[f[:, 1]] - v[f[:, 0]], v[f[:, 2]] - v[f[:, 0]]); A = np.linalg.norm(n, axis=1); ok = A > 1e-6; f = f[ok]; n = n[ok]; A = A[ok]; e = n / A[:, None]; nach = [[] for _ in v]
    for k, d in enumerate(f):
        for p in d: nach[p].append(k)
    N = np.zeros((len(f), 3, 3)); c = np.cos(np.radians(grad))
    for p, l in enumerate(nach):
        if not l: continue
        l = np.array(l); q = (e[l] @ e[l].T > c) @ n[l]; q /= np.maximum(np.linalg.norm(q, axis=1), 1e-9)[:, None]
        for k, x in zip(l, q): N[k, np.where(f[k] == p)[0][0]] = x
    ecke = np.c_[f.ravel(), np.round(N.reshape(-1, 3) * 40).astype(int)]; _, ix, inv = np.unique(ecke, axis=0, return_index=True, return_inverse=True)
    return v[f.ravel()[ix]], inv.reshape(-1, 3), N.reshape(-1, 3)[ix]

# ---- Bewegung der Vorlage: je Netz Drehwinkel und Verschiebung gegen die Ruhelage, nach dem Winkel der Kurbel geordnet
A = J['animations'][0]; eltern = {k: i for i, n in enumerate(J['nodes']) for k in n.get('children', [])}; knoten = {n['mesh']: eltern[i] for i, n in enumerate(J['nodes']) if 'mesh' in n}
spur = {}
for c in A['channels']: s = A['samplers'][c['sampler']]; spur.setdefault(c['target']['node'], {})[c['target']['path']] = (g.acc(s['input']).ravel().astype(float), np.array(g.acc(s['output']), float))
def welt(i, t):
    M = np.eye(4); k = i; kette = []
    while k is not None: kette.append(k); k = eltern.get(k)
    for k in reversed(kette):
        n = dict(J['nodes'][k])
        for w, (tt, x) in spur.get(k, {}).items():
            j = min(max(np.searchsorted(tt, t) - 1, 0), len(tt) - 2); u = np.clip((t - tt[j]) / (tt[j + 1] - tt[j]), 0, 1); a, b = x[j], x[j + 1]
            if w == 'rotation' and a @ b < 0: b = -b
            y = a + (b - a) * u; n[w] = y / np.linalg.norm(y) if w == 'rotation' else y
        if 'matrix' in n: L = np.array(n['matrix'], float).reshape(4, 4).T
        else:
            x, y, z, w = n.get('rotation', [0, 0, 0, 1]); L = np.eye(4); L[:3, :3] = np.array([[1-2*(y*y+z*z), 2*(x*y-z*w), 2*(x*z+y*w)], [2*(x*y+z*w), 1-2*(x*x+z*z), 2*(y*z-x*w)], [2*(x*z-y*w), 2*(y*z+x*w), 1-2*(x*x+y*y)]]) * np.array(n.get('scale', [1, 1, 1])); L[:3, 3] = n.get('translation', [0, 0, 0])
        M = M @ L
    return M
ZEIT = np.linspace(0, 2.5, 241); S0 = np.array([[1000., 0, 0], [0, 1000., 0]]); RUHE = {}
def lauf(i):   # → Winkel, dx, dy in mm über die Zeit
    W = [welt(knoten[i], t) for t in ZEIT]; R0 = np.linalg.inv(netze[i]); D = [w @ R0 for w in W]; a = np.unwrap([np.arctan2(d[1, 0], d[0, 0]) for d in D]); assert all(abs(d[2, 2] - 1) < 1e-3 for d in D), i
    # Ursprung liegt am Boden der Maschine: verschieben
    o = np.array([0, BODEN, 0, 1.]); p = np.array([(d @ o)[:2] - [0, BODEN] for d in D]) * 1000; return np.c_[a, p]
bewegt = {i: lauf(i) for i in range(19, 174) if knoten[i] in spur}; N = 180; W = np.arange(N) / N * 2 * np.pi
F = {i: form(i) for i in range(19, 174)}; mi = lambda i: (F[i][0].min(0) + F[i][0].max(0)) / 2
def dreh(a, m):   # Drehung um a mit Mittelpunkt m als Verschiebung gegen den Ursprung
    c, s = np.cos(a), np.sin(a); return np.c_[a, m[0] - c * m[0] + s * m[1], m[1] - s * m[0] - c * m[1]]
def schnitt(A, ra, B, rb, seite):   # Schnittpunkt zweier Kreise
    d = B - A; l = np.linalg.norm(d, axis=1); a = (ra ** 2 - rb ** 2 + l ** 2) / (2 * l); h = np.sqrt(ra ** 2 - a ** 2); u = d / l[:, None]; return A + a[:, None] * u + seite * h[:, None] * np.c_[-u[:, 1], u[:, 0]]
winkel = lambda d: np.unwrap(np.arctan2(d[:, 1], d[:, 0]))
def ende(i, oben, h=25): v = F[i][0]; q = v[v[:, 1] > v[:, 1].max() - h] if oben else v[v[:, 1] < v[:, 1].min() + h]; return ((q.min(0) + q.max(0)) / 2)[:2]
# In der Vorlage dreht die Kurbel ungleich weit, und die Pleuelstange löst sich bis zu 7 mm vom Zapfen. Kurbel, Pleuelstange und Balancier sind hier deshalb als Getriebe gerechnet
S = mi(33)[:2]; C0 = ende(38, False); Q0 = ende(38, True); sinn = int(np.sign(bewegt[171][-1, 0])); bal = m = bewegt[41]; k = np.abs(m[:, 0]) > .1
q = np.vstack([np.c_[1 - np.cos(m[k, 0]), np.sin(m[k, 0])], np.c_[-np.sin(m[k, 0]), 1 - np.cos(m[k, 0])]]); B = np.linalg.lstsq(q, np.r_[m[k, 1], m[k, 2]], rcond=None)[0]   # Drehpunkt des Balanciers
kurbel = dreh(sinn * W, S); C = S + np.c_[np.cos(sinn * W) * (C0 - S)[0] - np.sin(sinn * W) * (C0 - S)[1], np.sin(sinn * W) * (C0 - S)[0] + np.cos(sinn * W) * (C0 - S)[1]]
l, a = np.linalg.norm(Q0 - C0), np.linalg.norm(Q0 - B); Q = min((schnitt(C, l, np.repeat(B[None], N, 0), a, z) for z in (1, -1)), key=lambda q: np.linalg.norm(q[0] - Q0)); beta = winkel(Q - B); beta -= np.arctan2(*(Q0 - B)[::-1]); beta -= np.round(beta.mean() / 2 / np.pi) * 2 * np.pi
st = winkel(Q - C); st -= st[0]; pleuel = np.c_[st, C[:, 0] - np.cos(st) * C0[0] + np.sin(st) * C0[1], C[:, 1] - np.sin(st) * C0[0] - np.cos(st) * C0[1]]
print('Drehpunkt', B.round(1), 'Kurbel', np.linalg.norm(C0 - S).round(1), 'Balancier Grad', np.degrees([beta.min(), beta.max()]).round(1), 'Vorlage', np.degrees([m[:, 0].min(), m[:, 0].max()]).round(1))
def gleich(i):   # → dreht mit der Kurbel?, Bewegung. Alles am Balancier hängt wie in der Vorlage von dessen Winkel ab
    if i in (30, 33, 34, 37, 103, 171, 172): return True, np.c_[W * 0, kurbel[:, 1:]]
    if i == 38: return False, pleuel
    if i in (41, 44, 72): return False, dreh(beta, B)
    x = bewegt[{166: 129, 147: 125}.get(i, i)]; P = np.polynomial.polynomial.polyfit(bal[:, 0], x, 4); f = np.abs(np.polynomial.polynomial.polyval(bal[:, 0], P).T - x).max(0); print(i, 'Fehler', np.degrees(f[0]).round(2), f[1:].round(2), end='; '); return False, np.polynomial.polynomial.polyval(beta, P).T
K = 7; basis = np.column_stack([np.ones(N)] + [f(k * W) for k in range(1, K + 1) for f in (np.cos, np.sin)])
gaenge = []
def gang(dreht, x):
    c = np.linalg.lstsq(basis, x, rcond=None)[0]; f = np.abs(basis @ c - x).max(0)
    for k, (d, c2, _) in enumerate(gaenge):
        if d == dreht and np.abs(basis @ (c - c2) * [400, 1, 1]).max() < .25: return k + 1
    gaenge.append((dreht, c, f)); return len(gaenge)

F[166][0][:, 1] += 9   # sonst sinkt der Kolben unten durch den Boden des Zylinders
NR = {i: gang(*gleich(i)) for i in bewegt}
# ---- Steuerung: steht in der Vorlage still. Hier folgt sie aus Exzenter, Stange, Hebel und Welle
v = F[50][0]; ecke = v[v[:, 0] > 200]
for _ in range(20):   # Kreis durch den äußeren Rand des Rings
    q = np.c_[2 * ecke[:, :2], np.ones(len(ecke))]; m = np.linalg.lstsq(q, (ecke[:, :2] ** 2).sum(1), rcond=None)[0]; R0 = m[:2]; rad = np.sqrt(m[2] + R0 @ R0); e_ = np.hypot(*(v[:, :2] - R0).T); ecke = v[(np.abs(e_ - rad) < 3) & (v[:, 0] > R0[0] - 10)]
innen = np.hypot(*(v[:, :2] - R0).T).min(); print('Ring Mitte', R0.round(1), 'außen', rad.round(1), 'innen', innen.round(1), 'Welle', S.round(1))
E = 13.; JO = mi(115)[:2]; P0 = mi(169)[:2]; L = np.linalg.norm(P0 - JO); D = np.linalg.norm(P0 - S); arm = JO[0] - mi(131)[0]
def steuer(phi):
    w = sinn * W + phi; C = S + E * np.c_[np.cos(w), np.sin(w)]; P = max((schnitt(C, D, np.repeat(JO[None], N, 0), L, z) for z in (1, -1)), key=lambda p: p[:, 1].mean())
    hebel = np.arctan2(*(P - JO).T[::-1]) - np.arctan2(*(P0 - JO)[::-1]); st = np.arctan2(*(C - P).T[::-1]) - np.arctan2(*(R0 - P0)[::-1]); hub = -arm * np.sin(hebel); c, s_ = np.cos(st), np.sin(st)
    return C, hebel, hub, np.c_[st, P[:, 0] - c * P0[0] + s_ * P0[1], P[:, 1] - s_ * P0[0] - c * P0[1]]
kol = gleich(166)[1][:, 2]; tempo = np.gradient(np.r_[kol, kol, kol])[N:2 * N]   # Kolben: Höhe und Geschwindigkeit
PHI = max(np.linspace(0, 2 * np.pi, 360, endpoint=False), key=lambda p: np.corrcoef(steuer(p)[2], tempo)[0, 1])   # Schieber unten, wenn der Kolben mitten im Weg nach unten ist: Dampf von oben
C, hebel, hub, stange = steuer(PHI); print('Voreilung Grad', np.degrees(PHI).round(), 'Hub des Schiebers', np.ptp(hub).round(1), 'Ausschlag', np.degrees(np.ptp(hebel)).round(1), 'Kolben', kol.min().round(1), kol.max().round(1))
null = np.zeros(N); gs = gang(False, dreh(hebel, JO)); gh = gang(False, np.c_[null, null, hub]); gr = gang(False, stange)
for i in (115, 144, 139, 141, 142, 169): NR[i] = gs
for i in (60, 61, 62, 63, 131, 132, 140): NR[i] = gh
for i in (50, 143): NR[i] = gr
# Exzenterscheibe im Ring, in der Vorlage fehlt sie
t = trimesh.creation.cylinder(innen, 9, sections=48); F[200] = (np.array(t.vertices) + [*(S + E * np.array([np.cos(PHI), np.sin(PHI)])), -57], np.array(t.faces)); STOFF_I = {200: 'messing'}; TEILE['steuerung'].append(200); NR[200] = NR[171]

# ---- zusammenfassen, Verdeckung rechnen, packen
gr = {}
for t, l in TEILE.items():
    for i in l: s = STOFF_I.get(i) or STOFF[J['meshes'][i]['primitives'][0]['material']]; gr.setdefault(f'{t}.{s}.{NR.get(i, 0)}', []).append(i)
fest = [F[i] for n, l in gr.items() if '.glas.' not in n for i in l]; o = np.cumsum([0] + [len(v) for v, _ in fest]); ganz = trimesh.Trimesh(np.vstack([v for v, _ in fest]), np.vstack([f + k for (_, f), k in zip(fest, o)]), process=False)
i = np.arange(64) + .5; ph = np.arccos(1 - 2 * i / 64); w = np.pi * (1 + 5 ** .5) * i; R = np.c_[np.cos(w) * np.sin(ph), np.sin(w) * np.sin(ph), np.cos(ph)]
def offen(p, n):
    a = np.zeros(len(p)); z = np.zeros(len(p))
    for d in R:
        k = np.where(n @ d > .05)[0]; ort, wer, _ = ganz.ray.intersects_location(p[k] + n[k] * .4, np.repeat(d[None], len(k), 0), multiple_hits=False); frei = np.ones(len(k)); frei[wer] = np.clip(np.linalg.norm(ort - p[k][wer], axis=1) / 90, 0, 1); z[k] += n[k] @ d; a[k] += (n[k] @ d) * frei
    return a / np.maximum(z, 1e-6)
L = []
for n, l in gr.items():
    x = [kanten(*F[i]) for i in l]; k = np.cumsum([0] + [len(a) for a, _, _ in x]); p = np.vstack([a for a, _, _ in x]); f = np.vstack([b + q for (_, b, _), q in zip(x, k)]); m = np.vstack([c for _, _, c in x])
    ao = np.ones(len(p)) if '.glas.' in n else .35 + .65 * offen(p, m); L.append((n, np.c_[p[:, 0], -p[:, 2], p[:, 1]], f, np.c_[m[:, 0], -m[:, 2], m[:, 1]], ao)); print(n, len(f), len(p))
os.makedirs(ZIEL, exist_ok=True); packe(L, ZIEL + '/dampfmaschine.bin'); rund = lambda x, n: [round(float(y), n) for y in x]
# Winkel in Bogenmaß, Wege in Dezimetern wie im Betrachter
js = [{'d': int(d) and int(sinn), 'w': rund(c[:, 0], 5), 'x': rund(c[:, 1] / 100, 5), 'y': rund(c[:, 2] / 100, 5)} for d, c, _ in gaenge]
for k, (d, c, f) in enumerate(gaenge): print('Gang', k + 1, 'Abweichung Grad, mm', np.degrees(f[0]).round(2), f[1:].round(2))
open(ZIEL + '/gang.js', 'w').write('/* Bewegungen über eine Umdrehung der Kurbel, gebaut mit tools/modell_dampfmaschine.py: d Drehsinn, w Winkel, x und y Verschiebung, je [Mitte, cos 1, sin 1, cos 2, …] */\nexport const GANG = ' + json.dumps(js, separators=(',', ':')) + ';\n')
print(sum(len(x[2]) for x in L), 'Dreiecke', os.path.getsize(ZIEL + '/dampfmaschine.bin') // 1000, 'KB', os.path.getsize(ZIEL + '/gang.js'))
