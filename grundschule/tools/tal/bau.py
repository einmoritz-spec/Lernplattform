"""Baukasten für See und Wiese (derselbe wie beim Fluss, tools/fluss): Netze aus Zahlenfeldern, Material, Bäume, Kräuter, Steine. Maße in Metern, z = 0 ist der Wasserspiegel."""
import bpy, math, numpy as np
rng = np.random.default_rng(7)
TAU = math.tau
Z0 = 0.      # darüber liegt Schnee

def neu():
    bpy.ops.wm.read_factory_settings(use_empty=True)

def hexf(h):
    n = int(h.lstrip('#'), 16); c = np.array([n >> 16, n >> 8 & 255, n & 255]) / 255
    return np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4)

def netz(name, V, F, mat=None, C=None, glatt=False, szene=True):
    """V (n,3), F (m,k) Dreiecke oder Vierecke, C (n,3) Farbe je Punkt"""
    V = np.asarray(V, np.float32); F = np.asarray(F, np.int32); k = F.shape[1]
    me = bpy.data.meshes.new(name); me.vertices.add(len(V)); me.vertices.foreach_set("co", V.ravel())
    me.loops.add(F.size); me.loops.foreach_set("vertex_index", F.ravel())
    me.polygons.add(len(F)); me.polygons.foreach_set("loop_start", np.arange(0, F.size, k, dtype=np.int32))
    if C is not None:
        a = me.attributes.new("c", 'FLOAT_COLOR', 'POINT'); q = np.ones((len(V), 4), np.float32); q[:, :3] = C; a.data.foreach_set("color", q.ravel())
    if glatt: me.polygons.foreach_set("use_smooth", np.ones(len(F), bool))
    me.update(calc_edges=True)
    if mat: me.materials.append(mat)
    o = bpy.data.objects.new(name, me)
    if szene: bpy.context.scene.collection.objects.link(o)
    return o

class Sammler:
    """sammelt Teile zu einem Netz aus Dreiecken"""
    def __init__(s): s.V, s.F, s.C, s.n = [], [], [], 0
    def dazu(s, V, F, C):
        V = np.asarray(V, float).reshape(-1, 3); F = np.asarray(F, int)
        if F.shape[1] == 4: F = np.vstack([F[:, [0, 1, 2]], F[:, [0, 2, 3]]])
        C = np.asarray(C, float); C = np.broadcast_to(C, (len(V), 3)) if C.ndim == 1 else C
        s.V.append(V); s.F.append(F + s.n); s.C.append(C); s.n += len(V); return s
    def netz(s, name, mat, glatt=False, szene=True):
        return netz(name, np.vstack(s.V), np.vstack(s.F), mat, np.vstack(s.C), glatt, szene)

def rohr(P, R, n=6):
    """Rohr entlang der Punkte P mit Radien R"""
    P = np.asarray(P, float); R = np.broadcast_to(R, len(P)); T = np.gradient(P, axis=0); T /= np.linalg.norm(T, axis=1)[:, None] + 1e-9
    h = np.array([0, 0, 1.]) if abs(T[0][2]) < .9 else np.array([1., 0, 0]); U = np.cross(T, h); U /= np.linalg.norm(U, axis=1)[:, None] + 1e-9; W = np.cross(T, U)
    a = np.arange(n) / n * TAU
    V = P[:, None] + (U[:, None] * np.cos(a)[None, :, None] + W[:, None] * np.sin(a)[None, :, None]) * R[:, None, None]
    i = np.arange(len(P) - 1)[:, None] * n; j = np.arange(n)[None]; k = (j + 1) % n
    return V.reshape(-1, 3), np.stack([i + j, i + k, i + n + k, i + n + j], -1).reshape(-1, 4)

def blaetter(P, D, N, L, B, C, form="oval", knick=.25, hang=.15):
    """viele Blätter auf einmal: Ansatz P, Richtung D, Normale N, Länge L, Breite B, Farbe C (n,3)"""
    n = len(P); D = D / (np.linalg.norm(D, axis=1)[:, None] + 1e-9); S = np.cross(D, N); S /= np.linalg.norm(S, axis=1)[:, None] + 1e-9; N = np.cross(S, D)
    prof = {"oval": [(0, .0), (.25, .75), (.55, 1.), (.82, .62), (1, 0)], "rund": [(0, .1), (.2, .85), (.5, 1.), (.8, .85), (1, .15)], "lanze": [(0, .1), (.2, .8), (.45, 1.), (.75, .6), (1, 0)]}[form]
    V = []; Q = []
    for t, w in prof:
        m = P + D * (L * t)[:, None] - N * (L * hang * t * t)[:, None]; s = S * (B * .5 * w)[:, None]; u = N * (B * .5 * w * knick)[:, None]
        V += [m - s + u, m, m + s + u]; Q += [C * .92, C * 1.04, C * .97]
    V = np.stack(V, 1).reshape(-1, 3); Q = np.stack(Q, 1).reshape(-1, 3); r = len(prof); F = []
    for i in range(r - 1):
        a = 3 * i; F += [(a, a + 1, a + 4, a + 3), (a + 1, a + 2, a + 5, a + 4)]
    F = (np.arange(n)[:, None, None] * (3 * r) + np.array(F)[None]).reshape(-1, 4)
    return V, F, Q

def halme(P, H, B, neig, C0, C1, seg=5, gier=None):
    """Grashalme: Fuß P, Länge H, Breite B, Neigung, Farbe unten und oben"""
    n = len(P); a = rng.random(n) * TAU if gier is None else gier; d = np.stack([np.cos(a), np.sin(a), 0 * a], 1); s = np.stack([-np.sin(a + .5), np.cos(a + .5), 0 * a], 1); V = []; Q = []
    for i in range(seg + 1):
        t = i / seg; w = neig * t ** 1.7; z = H * t * np.cos(w * .8) ; x = H * t * np.sin(w)
        m = P + d * x[:, None]; m[:, 2] = P[:, 2] + z; b = B * (1 - t ** 2.2) * .5 + 1e-4
        V += [m - s * b[:, None], m + s * b[:, None]]; q = C0 * (1 - t) + C1 * t; Q += [q, q]
    V = np.stack(V, 1).reshape(-1, 3); Q = np.stack(Q, 1).reshape(-1, 3); k = 2 * (seg + 1)
    F = np.array([(2 * i, 2 * i + 1, 2 * i + 3, 2 * i + 2) for i in range(seg)]); F = (np.arange(n)[:, None, None] * k + F[None]).reshape(-1, 4)
    return V, F, Q

def farben(n, liste, streu=.12):
    L = np.array([hexf(h) for h in liste]); return L[rng.integers(0, len(L), n)] * (1 + (rng.random((n, 1)) - .5) * 2 * streu)

def streue(name, kind, P, gross, gier=None, neig=None):
    """setzt kind an jeden Punkt P: ein Dreieck je Kopie gibt Ort, Drehung und Größe (Instanzen auf Flächen)"""
    n = len(P); P = np.asarray(P, float); a = rng.random(n) * TAU if gier is None else np.broadcast_to(gier, n); g = np.broadcast_to(gross, n)
    N = np.zeros((n, 3)); N[:, 2] = 1
    if neig is not None: N[:, :2] = neig; N /= np.linalg.norm(N, axis=1)[:, None]
    X = np.stack([np.cos(a), np.sin(a), 0 * a], 1); X -= N * (X * N).sum(1)[:, None]; X /= np.linalg.norm(X, axis=1)[:, None]; Y = np.cross(N, X)
    r = g[:, None] * .5   # Quadrat mit Kantenlänge g: Blender nimmt die Wurzel der Fläche als Maßstab
    V = np.stack([P - X * r - Y * r, P + X * r - Y * r, P + X * r + Y * r, P - X * r + Y * r], 1).reshape(-1, 3)
    t = netz(name, V, np.arange(4 * n).reshape(-1, 4)); t.instance_type = 'FACES'; t.use_instance_faces_scale = True; t.show_instancer_for_render = False
    k = bpy.data.objects.new(name + "_k", kind.data); bpy.context.scene.collection.objects.link(k); k.parent = t; return t

# ---------------------------------------------------------------- Material
class Netzwerk:
    def __init__(s, name):
        s.m = bpy.data.materials.new(name); s.m.use_nodes = True; s.t = s.m.node_tree; s.t.nodes.clear(); s.aus = s.k("ShaderNodeOutputMaterial")
    def k(s, typ, **e):
        n = s.t.nodes.new(typ)
        for a, v in e.items(): setattr(n, a, v)
        return n
    def v(s, a, b): s.t.links.new(a, b)
    def ein(s, n, i, w):
        if w is None: return
        if hasattr(w, "is_output"): s.v(w, n.inputs[i])
        else:
            z = n.inputs[i]
            if hasattr(z.default_value, "__len__") and not hasattr(w, "__len__"): w = (w,) * len(z.default_value)
            elif hasattr(w, "__len__") and len(z.default_value) == 4 and len(w) == 3: w = (*w, 1)
            z.default_value = w
    def r(s, op, a, b=0., c=0., klemm=False):
        n = s.k("ShaderNodeMath", operation=op, use_clamp=klemm); s.ein(n, 0, a); s.ein(n, 1, b)
        if op in ("MULTIPLY_ADD", "SMOOTH_MIN"): s.ein(n, 2, c)
        return n.outputs[0]
    def weich(s, x, a, b):
        n = s.k("ShaderNodeMapRange", interpolation_type='SMOOTHSTEP'); s.ein(n, 0, x); s.ein(n, 1, a); s.ein(n, 2, b); return n.outputs[0]
    def misch(s, f, a, b, art='MIX'):
        n = s.k("ShaderNodeMix", data_type='RGBA', blend_type=art); s.ein(n, 0, f); s.ein(n, 6, a); s.ein(n, 7, b); return n.outputs[2]
    def rausch(s, gr, det=4., rau=.55, vek=None):
        n = s.k("ShaderNodeTexNoise"); n.inputs["Scale"].default_value = gr; n.inputs["Detail"].default_value = det; n.inputs["Roughness"].default_value = rau
        s.v(vek or s.ort(), n.inputs["Vector"]); return n.outputs[0]
    def ort(s): return s.geo().outputs["Position"]
    def geo(s):
        if not hasattr(s, "_g"): s._g = s.k("ShaderNodeNewGeometry"); s._xyz = s.k("ShaderNodeSeparateXYZ"); s.v(s._g.outputs["Position"], s._xyz.inputs[0]); s._n = s.k("ShaderNodeSeparateXYZ"); s.v(s._g.outputs["Normal"], s._n.inputs[0])
        return s._g
    def z(s): s.geo(); return s._xyz.outputs[2]
    def nz(s): s.geo(); return s._n.outputs[2]
    def farbe(s): return s.k("ShaderNodeAttribute", attribute_name="c").outputs[0]
    def zufall(s): return s.k("ShaderNodeObjectInfo").outputs["Random"]
    def buckel(s, h, st=.3, d=.01):
        n = s.k("ShaderNodeBump"); n.inputs["Strength"].default_value = st; n.inputs["Distance"].default_value = d; s.v(h, n.inputs["Height"]); return n.outputs[0]
    def flaeche(s, f, rau=.7, buckel=None, glanz=.3, durch=0., dfarbe=None):
        b = s.k("ShaderNodeBsdfPrincipled"); s.ein(b, "Base Color", f); s.ein(b, "Roughness", rau); s.ein(b, "Specular IOR Level", glanz)
        if buckel: s.v(buckel, b.inputs["Normal"])
        o = b.outputs[0]
        if durch:
            t = s.k("ShaderNodeBsdfTranslucent"); s.ein(t, 0, dfarbe or f); m = s.k("ShaderNodeMixShader"); m.inputs[0].default_value = durch; s.v(o, m.inputs[1]); s.v(t.outputs[0], m.inputs[2]); o = m.outputs[0]
        return o
    def fertig(s, sh, schnee=0., ab=.35, bis=.7):
        """schnee: Menge auf allem, was nach oben zeigt und aus dem Wasser ragt"""
        if schnee:
            q = s.weich(s.r("ADD", s.nz(), s.r("MULTIPLY", s.r("SUBTRACT", s.rausch(9, 3), .5), .7)), ab, bis); q = s.r("MULTIPLY", s.r("MULTIPLY", q, s.weich(s.z(), Z0 + .015, Z0 + .05)), schnee)
            w = s.flaeche((.66, .70, .77), .7, None, .2); m = s.k("ShaderNodeMixShader"); s.v(q, m.inputs[0]); s.v(sh, m.inputs[1]); s.v(w, m.inputs[2]); sh = m.outputs[0]
        s.v(sh, s.aus.inputs[0]); return s.m

def m_blatt(name, schnee=0., durch=.45, rau=.5, streu=.35):
    n = Netzwerk(name); f = n.farbe(); hv = n.k("ShaderNodeHueSaturation"); n.v(f, hv.inputs["Color"]); z = n.zufall()
    n.v(n.r("ADD", .488, n.r("MULTIPLY", z, .024)), hv.inputs["Hue"]); n.v(n.r("ADD", 1 - streu / 2, n.r("MULTIPLY", z, streu)), hv.inputs["Value"])
    d = n.misch(1., hv.outputs[0], (1.25, 1.3, .7), 'MULTIPLY'); return n.fertig(n.flaeche(hv.outputs[0], rau, None, .35, durch, d), schnee, .25, .75)

def m_rinde(name, a, b, moos=.0, schnee=0., gr=14, zug=(1, 1, .22)):
    n = Netzwerk(name); m = n.k("ShaderNodeMapping"); m.inputs["Scale"].default_value = zug; tc = n.k("ShaderNodeTexCoord"); n.v(tc.outputs["Object"], m.inputs[0]); h = n.rausch(gr, 6, .65, m.outputs[0])
    f = n.misch(n.weich(h, .34, .66), hexf(a), hexf(b)); f = n.misch(n.weich(n.rausch(2.2, 4), .52, .7), f, hexf("#8d9384"))
    if moos: f = n.misch(n.r("MULTIPLY", n.weich(n.r("ADD", n.r("MULTIPLY", n.nz(), .55), n.rausch(5, 5)), .55, .85), moos), f, n.misch(n.rausch(40, 3), hexf("#3d5420"), hexf("#7f9440")))
    f = n.misch(n.weich(n.z(), .05, .0), f, hexf("#2c241b")); return n.fertig(n.flaeche(f, .85, n.buckel(h, .9, .03), .15), schnee, .3, .7)

def m_stein(name, moos=.0, schnee=0., algen=1., hell=1.):
    n = Netzwerk(name); z = n.zufall(); r = n.k("ShaderNodeValToRGB"); n.v(z, r.inputs[0]); L = ["#8b8578", "#a3937a", "#6f6c66", "#b3a68e", "#8a6f58", "#9a9a94", "#77694f", "#c2b8a6", "#7d8078"]
    e = r.color_ramp.elements
    for i, h in enumerate(L):
        x = e[i] if i < 2 else e.new(i / len(L)); x.position = i / len(L); x.color = (*hexf(h), 1)
    r.color_ramp.interpolation = 'CONSTANT'; tc = n.k("ShaderNodeTexCoord").outputs["Object"]; h = n.rausch(3.2, 8, .62, tc); fein = n.rausch(26, 5, .7, tc)
    f = n.misch(.45, r.outputs[0], n.misch(h, (.45, .44, .42), (1.35, 1.32, 1.26)), 'MULTIPLY'); korn = n.rausch(95, 3, .6, tc); f = n.misch(.5, f, n.misch(korn, (.55, .55, .55), (1.4, 1.4, 1.38)), 'MULTIPLY'); f = n.misch(n.r("MULTIPLY", n.weich(fein, .60, .74), .55), f, (.045, .042, .038)); f = n.misch(n.r("MULTIPLY", n.weich(n.rausch(5.5, 6, .72, tc), .60, .66), .45), f, hexf("#a9aa98"))
    if hell != 1: f = n.misch(1., f, (hell, hell, hell * .97), 'MULTIPLY')
    if moos: f = n.misch(n.r("MULTIPLY", n.weich(n.r("ADD", n.r("MULTIPLY", n.nz(), .42), n.rausch(7, 7, .75)), .80, .95), moos), f, n.misch(n.rausch(70, 3), hexf("#34481a"), hexf("#8a9c42")))
    nass = n.weich(n.r("ADD", n.z(), n.r("MULTIPLY", n.rausch(12, 3), .03)), .055, .02); f = n.misch(n.r("MULTIPLY", nass, .55), f, n.misch(1., f, hexf("#8a7a5c"), 'MULTIPLY'))
    unter = n.weich(n.z(), -.01, -.05); f = n.misch(n.r("MULTIPLY", unter, n.r("MULTIPLY", n.weich(n.r("ADD", n.r("MULTIPLY", n.nz(), .35), n.rausch(4, 6, .7)), .60, .95), .55 * algen)), f, hexf("#6d6a34"))
    return n.fertig(n.flaeche(f, n.misch(nass, (.8,) * 3, (.28,) * 3), n.buckel(n.r("ADD", n.r("MULTIPLY", h, .5), n.r("ADD", n.r("MULTIPLY", fein, .35), n.r("MULTIPLY", korn, .10))), .55, .02), .4), schnee, .3, .62)

# ---------------------------------------------------------------- Modelle
def stein(name, mat, saat, flach=.62, fein=4, eckig=.0):
    r = np.random.default_rng(saat); bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=fein, radius=.5); o = bpy.context.object; me = o.data; V = np.empty(len(me.vertices) * 3, np.float32); me.vertices.foreach_get("co", V); V = V.reshape(-1, 3).astype(float)
    N = V / np.linalg.norm(V, axis=1)[:, None]; d = np.ones(len(V))
    for f, a in ((1.3, .20), (2.6, .09), (5.5, .035), (11, .014)):
        for _ in range(5): k = r.normal(size=3); k /= np.linalg.norm(k); d += a * .5 * np.sin((N @ k) * f * 2.2 + r.random() * TAU)
    if eckig:
        for _ in range(9): k = r.normal(size=3); k /= np.linalg.norm(k); h = .72 + .2 * r.random(); p = N @ k * d; d = np.where(p > h, d * (1 - eckig + eckig * h / np.maximum(p, 1e-6)), d)
    V = N * d[:, None] * .5 * np.array([1, .7 + .25 * r.random(), flach * (.85 + .3 * r.random())]); me.vertices.foreach_set("co", V.astype(np.float32).ravel()); me.polygons.foreach_set("use_smooth", np.ones(len(me.polygons), bool)); me.update(); me.materials.append(mat); o.name = name
    bpy.context.scene.collection.objects.unlink(o); return o

def grashorst(name, mat, n, h, b, c0, c1, r=.06, neig=(.2, 1.1), rispe=None):
    P = np.zeros((n, 3)); a = rng.random(n) * TAU; q = np.sqrt(rng.random(n)) * r; P[:, 0] = np.cos(a) * q; P[:, 1] = np.sin(a) * q; H = h * (.45 + .6 * rng.random(n)); S = Sammler(); g = a + rng.normal(0, .5, n)
    N = neig[0] + (neig[1] - neig[0]) * rng.random(n) ** 1.4; S.dazu(*halme(P, H, b * (.7 + .6 * rng.random(n)), N, farben(n, c0), farben(n, c1), 6, g))
    if rispe:
        m = rispe["n"]; P = P[:m] * .6; a = g[:m]; H = h * (1.05 + .25 * rng.random(m)); N = .10 + .16 * rng.random(m); S.dazu(*halme(P, H, np.full(m, b * .35), N, farben(m, rispe["stiel"]), farben(m, rispe["stiel"]), 5, a))
        for i in range(m):
            top = P[i] + np.array([math.cos(a[i]) * H[i] * math.sin(N[i]), math.sin(a[i]) * H[i] * math.sin(N[i]), H[i] * math.cos(N[i] * .8)]); k = 90; t = rng.random(k); L = h * rispe["l"]; w = L * .12 * np.sin(np.clip(t * 1.05 + .08, 0, 1) * math.pi) ** .7; e = rng.random(k) * TAU
            Q = top + np.stack([np.cos(e) * w, np.sin(e) * w, (t - .55) * L], 1); D = np.stack([np.cos(e) * .5, np.sin(e) * .5, np.ones(k)], 1); S.dazu(*blaetter(Q, D, np.stack([np.sin(e), -np.cos(e), 0 * e], 1) + .2, np.full(k, L * .10), np.full(k, L * .022), farben(k, rispe["f"]), "lanze"))
    return S.netz(name, mat, szene=False)

def farn(name, mat, n=11, L=.7, c=("#4f7a2c", "#6b9440", "#3d6526"), seg=22):
    S = Sammler()
    for i in range(n):
        a = i / n * TAU + rng.normal(0, .2); l = L * (.7 + .45 * rng.random()); st = .85 + .3 * rng.random(); t = np.linspace(0, 1, seg); w = st - 1.35 * t ** 1.5; r = np.cumsum(np.cos(w)) * l / seg; z = np.cumsum(np.sin(w)) * l / seg; P = np.stack([np.cos(a) * r, np.sin(a) * r, z], 1)
        V, F = rohr(P, np.linspace(.004, .0012, seg), 4); S.dazu(V, F, hexf("#7a7a3a")); T = np.gradient(P, axis=0); T /= np.linalg.norm(T, axis=1)[:, None]; q = np.array([-math.sin(a), math.cos(a), 0]); m = np.arange(3, seg); tt = t[m]; ln = l * .23 * np.sin(np.clip((tt * .93 + .1), 0, 1) * math.pi) ** .75
        for s in (-1, 1):
            D = q * s + T[m] * .35; N = np.cross(T[m], np.broadcast_to(q, (len(m), 3))) ; N *= np.sign(N[:, 2:3]) + 1e-6; k = 9   # Fieder aus kleinen Fiederchen
            for j in range(k):
                u = (j + .5) / k; Q = P[m] + D * (ln * u)[:, None] - np.array([0, 0, 1]) * (ln * u * u * .22)[:, None]; g = ln * .26 * (1 - u * .8)
                for s2 in (-1, 1): S.dazu(*blaetter(Q, T[m] * s2 + D * .35, N, g, g * .55, farben(len(m), c, .15), "oval", .1, .1))
    return S.netz(name, mat, szene=False)

def staude(name, mat, h, stiele, blatt, bluete=None, spreiz=.25, st="#6b7a3c"):
    """aufrechte Staude: blatt = (Form, Länge, Breite, Anzahl je Stiel, Farben), bluete = (Art, Größe, Farben)"""
    S = Sammler()
    for i in range(stiele):
        a = rng.random() * TAU; H = h * (.7 + .35 * rng.random()); k = 9; t = np.linspace(0, 1, k); x = spreiz * H * (t ** 1.4) * rng.random(); P = np.stack([np.cos(a) * (x + .03), np.sin(a) * (x + .03), H * t], 1) + rng.normal(0, .004, (k, 3)); P[0, 2] = -.03; V, F = rohr(P, np.linspace(.005, .002, k) * (h / .8) ** .5, 5); S.dazu(V, F, hexf(st))
        fo, l, b, n, c = blatt; u = np.sort(rng.random(n)) * .85 + .08; Q = np.stack([np.interp(u, t, P[:, j]) for j in range(3)], 1); e = np.arange(n) * 2.4 + rng.random() * 6; D = np.stack([np.cos(e), np.sin(e), .55 - .3 * rng.random(n)], 1); g = (1.15 - .75 * u) * (.75 + .5 * rng.random(n)); S.dazu(*blaetter(Q, D, np.tile([0, 0, 1.], (n, 1)), l * g, b * g, farben(n, c, .15), fo, .3, .35))
        if bluete:
            art, g, c = bluete; top = P[-1]
            if art == "dolde": k = 260; e = rng.random(k) * TAU; r = np.sqrt(rng.random(k)) * g; Q = top + np.stack([np.cos(e) * r, np.sin(e) * r, rng.random(k) * g * .8 - r * .4], 1)
            elif art == "aehre": k = 170; e = rng.random(k) * TAU; q = rng.random(k); r = g * .13 * (1.1 - q); Q = top + np.stack([np.cos(e) * r, np.sin(e) * r, (q - .35) * g], 1)
            else: k = 7; e = rng.random(k) * TAU; r = g * 1.6 * rng.random(k); Q = top + np.stack([np.cos(e) * r, np.sin(e) * r, rng.random(k) * g], 1)
            if art == "stern":
                for q in Q: e = np.arange(5) / 5 * TAU; S.dazu(*blaetter(np.tile(q, (5, 1)), np.stack([np.cos(e), np.sin(e), 0 * e + .35], 1), np.tile([0, 0, 1.], (5, 1)), np.full(5, g * .5), np.full(5, g * .42), farben(5, c, .06), "rund", .2, -.1))
            else: w = g * (.10 if art == "dolde" else .075); D = rng.normal(0, 1, (k, 3)); S.dazu(*blaetter(Q, D, rng.normal(0, 1, (k, 3)), np.full(k, w), np.full(k, w * .9), farben(k, c, .1), "rund", .1, 0))
    return S.netz(name, mat, szene=False)

def grossblatt(name, mat, n, h, d, c, bl=None):
    """Pestwurz, Sumpfdotterblume: runde Blätter auf Stielen. bl = (Anzahl, Farben, Größe) gelbe Blüten"""
    S = Sammler()
    for i in range(n):
        a = rng.random() * TAU; H = h * (.55 + .5 * rng.random()); r = h * .55 * rng.random(); t = np.linspace(0, 1, 6); P = np.stack([np.cos(a) * r * t ** .8, np.sin(a) * r * t ** .8, H * t], 1); V, F = rohr(P, d * .018, 5); S.dazu(V, F, hexf("#8d8f56")); D = d * (.6 + .55 * rng.random()); m, k = 6, 22
        e = np.linspace(.12, TAU - .12, k) + a + math.pi; q = np.linspace(0, 1, m)[:, None]; w = D * .5 * (1 + .05 * np.sin(e * 9) + .03 * np.sin(e * 17)); R = q * w; kipp = .35 * rng.random() + .1
        X = R * np.cos(e); Y = R * np.sin(e); Z = -.10 * D * q ** 2 + .10 * D * q * (1 - q) * 2 + .025 * D * np.sin(e * 7) * q + (X * math.cos(a) + Y * math.sin(a)) * -kipp; V = np.stack([X, Y, Z], -1).reshape(-1, 3) + P[-1]; i0 = (np.arange(m - 1)[:, None] * k + np.arange(k - 1)[None]).ravel(); F = np.stack([i0, i0 + 1, i0 + k + 1, i0 + k], 1)
        f = farben(1, c, .18)[0]; ader = 1 + .22 * (np.abs(((e - e[0]) / (e[-1] - e[0]) * 7) % 1 - .5) > .42); S.dazu(V, F, (f[None, None] * ader[None, :, None] * (1.05 - .12 * q[..., None])).reshape(-1, 3))
    if bl:
        k, c, g = bl
        for i in range(k): a = rng.random() * TAU; r = h * .5 * math.sqrt(rng.random()); H = h * (.9 + .35 * rng.random()); q = np.array([math.cos(a) * r, math.sin(a) * r, H]); V, F = rohr(np.array([[q[0] * .4, q[1] * .4, 0], q * [.8, .8, .6], q]), .002, 4); S.dazu(V, F, hexf("#7c8a45")); e = np.arange(5) / 5 * TAU + a; S.dazu(*blaetter(np.tile(q, (5, 1)), np.stack([np.cos(e), np.sin(e), 0 * e + .4], 1), np.tile([0, 0, 1.], (5, 1)), np.full(5, g * .5), np.full(5, g * .45), farben(5, c, .05), "rund", .2, -.1))
    return S.netz(name, mat, szene=False)

def flut(name, mat, n, L, c, breit=.004, fein=5, wedel=.10):
    """flutender Schopf (Wasserhahnenfuß, Quellmoos): Stränge treiben mit der Strömung nach +x"""
    S = Sammler()
    for i in range(n):
        l = L * (.55 + .55 * rng.random()); k = 26; t = np.linspace(0, 1, k); p, q = rng.random(2) * TAU; heb = .05 + .13 * rng.random(); y = rng.normal(0, L * .05) + np.sin(t * 5 + p) * wedel * L * t + rng.normal(0, .08) * l * t; z = heb * L * np.sin(np.minimum(t * 2.4, 1.4)) * (1 - .35 * t) + np.sin(t * 7 + q) * L * .025 * t
        P = np.stack([l * t, y, z], 1); V, F = rohr(P, breit * .22, 4); S.dazu(V, F, farben(1, c)[0] * .8); T = np.gradient(P, axis=0); m = np.repeat(np.arange(2, k), fein * 2); Q = P[m] + T[m] * rng.random((len(m), 1)); D = T[m] / np.linalg.norm(T[m], axis=1)[:, None] * 1.6 + rng.normal(0, .5, (len(m), 3)); S.dazu(*blaetter(Q, D, rng.normal(0, 1, (len(m), 3)), L * .10 * (.6 + .6 * rng.random(len(m))), np.full(len(m), breit), farben(len(m), c, .2), "lanze", .1, 0))
    return S.netz(name, mat, szene=False)

def baum(name, m_r, m_b, h=11., dick=.16, ast_ab=.2, kegel=.55, winkel=1.05, dicht=1., blatt=("rund", .075, .062), farb=("#3f6a2a", "#557f35", "#355a26"), je=9, haengt=0., schief=0., laub=1., saat=1, mehrstamm=1, breite=.30):
    """Laubbaum: Stamm, Äste, Zweige, dann Blätter an den Zweigen"""
    r = np.random.default_rng(saat); H = Sammler(); BP, BD = [], []
    def zweig(p, d, l, ra, st, kn):
        k = max(4, int(5 + l * 2)); P = [p]; d = d / np.linalg.norm(d)
        for i in range(k): d = d + r.normal(0, .13 if st else .035, 3) + np.array([0, 0, (.05 if st == 1 else -.02 - haengt * (.12 if st == 2 else .3)) if st else .02]); d /= np.linalg.norm(d); P.append(P[-1] + d * l / k)
        P = np.array(P); R = ra * np.linspace(1, .22 if st else .12, k + 1); 
        if st == 0: R[0] *= 1.5; R[1] *= 1.06
        V, F = rohr(P, R, (10, 6, 4, 3)[st]); H.dazu(V, F, (.5, .5, .5)); return P, R
    for s in range(mehrstamm):
        a = r.random() * TAU; nei = (.10 + .16 * r.random()) if mehrstamm > 1 else 0; hs = h * (1 - .25 * r.random() * (s > 0)); d0 = np.array([math.cos(a) * nei + schief, math.sin(a) * nei, 1.]); P, R = zweig(np.array([math.cos(a) * dick * .8 * (mehrstamm > 1), math.sin(a) * dick * .8 * (mehrstamm > 1), -.15]), d0, hs, dick * (1 - .25 * (s > 0)), 0, 0); n = int(34 * dicht * (hs / 11) ** .6); e0 = r.random() * TAU
        for i in range(n):
            t = ast_ab + (1 - ast_ab) * (i + r.random()) / n; j = t * (len(P) - 1); q = np.array([np.interp(j, np.arange(len(P)), P[:, c]) for c in range(3)]); ra = np.interp(j, np.arange(len(P)), R); u = (t - ast_ab) / (1 - ast_ab); form = math.sin(min(1, u * (1 - kegel) * 1.2 + .28 + .12 * u) * math.pi) ** .8 * (1 - u ** 4 * .7) * (1 - kegel * u * .55); l = hs * breite * max(.12, form) * (.7 + .5 * r.random()); e = e0 + i * 2.4 + r.normal(0, .3); w = winkel * (1.05 - .45 * u); d = np.array([math.cos(e) * math.sin(w), math.sin(e) * math.sin(w), math.cos(w)])
            A, AR = zweig(q, d, l, min(ra * .55, .012 + l * .013), 1, 0); m = int(4 + l * 3.2 * dicht)
            for b in range(m):
                v = .18 + .82 * (b + r.random()) / m; j2 = v * (len(A) - 1); q2 = np.array([np.interp(j2, np.arange(len(A)), A[:, c]) for c in range(3)]); da = A[min(int(j2) + 1, len(A) - 1)] - A[int(min(j2, len(A) - 2))]; da /= np.linalg.norm(da); d2 = da * .7 + r.normal(0, .62, 3) + np.array([0, 0, .12]); l2 = l * (.38 - .2 * v) * (.7 + .6 * r.random()) + .12
                Z, _ = zweig(q2, d2, l2, .003 + l2 * .006, 2, 0); mm = max(2, int(l2 * 5))
                for c in range(mm):
                    j3 = (.2 + .8 * (c + r.random()) / mm) * (len(Z) - 1); q3 = np.array([np.interp(j3, np.arange(len(Z)), Z[:, x]) for x in range(3)]); d3 = (Z[-1] - Z[0]) / l2 * .6 + r.normal(0, .6, 3); l3 = .12 + .34 * r.random(); Y, _ = zweig(q3, d3, l3 * (1 + haengt * 1.6), .0028, 3, 0); kk = je; f = r.random(kk) * (len(Y) - 1); BP.append(np.stack([np.interp(f, np.arange(len(Y)), Y[:, x]) for x in range(3)], 1)); BD.append(np.tile(Y[-1] - Y[0], (kk, 1)) / l3)
    o = H.netz(name, m_r, True, False); V = None
    BP = np.vstack(BP); BD = np.vstack(BD)
    if laub > 0:
        w = r.random(len(BP)) < laub; BP, BD = BP[w], BD[w]; n = len(BP); fo, l, b = blatt; g = .7 + .55 * r.random(n); D = BD * (.55 + haengt) + r.normal(0, .55, (n, 3)) + np.array([0, 0, -.15 - haengt * .5]); N = r.normal(0, .5, (n, 3)) + np.array([0, 0, 1.]); S = Sammler(); S.dazu(*blaetter(BP, D, N, l * g, b * g, farben(n, farb, .16), fo, .2, .2)); L = S.netz(name + "_l", m_b, szene=False); return [o, L]
    return [o]

# ---------------------------------------------------------------- Feinere Fassung: gewachsene Bäume, gebrochene Steine, Moos aus Halmen
def rausch3(V, f, n=5, r=.55, art="fbm", v0=(0, 0, 0)):
    from mathutils import noise, Vector
    H = noise.fractal if art == "fbm" else noise.ridged_multi_fractal
    o = np.array(v0); h = -math.log2(r)
    if art == "fbm": return np.array([noise.fractal(Vector(p), h, 2.1, n) for p in V * f + o])
    return np.array([noise.ridged_multi_fractal(Vector(p), h, 2.1, n, 1., 2.) for p in V * f + o])

def fels(name, mat, saat, flach=.7, fein=6, kanten=16, rund=.05, grob=.05):
    """Bachstein: Körper aus vielen Schnittflächen, Kanten vom Wasser gerundet, Oberfläche mit feiner Körnung und Rissen"""
    r = np.random.default_rng(saat); bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=fein, radius=1); o = bpy.context.object; me = o.data; V = np.empty(len(me.vertices) * 3, np.float32); me.vertices.foreach_get("co", V); N = V.reshape(-1, 3).astype(float); N /= np.linalg.norm(N, axis=1)[:, None]
    K = r.normal(size=(kanten, 3)); K /= np.linalg.norm(K, axis=1)[:, None]; h = .66 + .30 * r.random(kanten); q = h[None] / np.maximum(N @ K.T, .05); q = np.concatenate([q, np.full((len(N), 1), 1.02)], 1)
    d = -rund * np.log(np.exp(-(q - q.min(1)[:, None]) / rund).sum(1)) + q.min(1)      # weiches Minimum: gerundete Kanten
    P = N * d[:, None]; o0 = r.random(3) * 50; d = d + grob * rausch3(P, 1.7, 4, .5, v0=o0) + .016 * rausch3(P, 7, 5, .6, v0=o0) - .010 * np.clip(rausch3(P, 2.6, 5, .5, "grat", o0) - 1.2, 0, 1.5)
    P = N * d[:, None] * .5 * np.array([1, .72 + .22 * r.random(), flach * (.9 + .2 * r.random())]); me.vertices.foreach_set("co", P.astype(np.float32).ravel()); me.polygons.foreach_set("use_smooth", np.ones(len(me.polygons), bool)); me.update(); me.materials.append(mat); o.name = name; bpy.context.scene.collection.objects.unlink(o); return o

def oberseite(o, ort, g, gier, neig, n, ab=.45, saat=0, dichte=.52):
    """Punkte und Normalen auf der Oberseite eines gesetzten Steins, für Moos in Polstern"""
    from mathutils import noise, Vector
    r = np.random.default_rng(saat); me = o.data; V = np.empty(len(me.vertices) * 3, np.float32); me.vertices.foreach_get("co", V); V = V.reshape(-1, 3); M = np.empty(len(me.vertices) * 3, np.float32); me.vertices.foreach_get("normal", M); M = M.reshape(-1, 3)
    N = np.array([neig[0], neig[1], 1.]); N /= np.linalg.norm(N); X = np.array([math.cos(gier), math.sin(gier), 0]); X -= N * (X @ N); X /= np.linalg.norm(X); A = np.stack([X, np.cross(N, X), N]); P = ort + g * V @ A; M = M @ A
    k = r.integers(0, len(P), n); w = np.array([noise.fractal(Vector(p), 1., 2., 4) for p in P[k] * 6. + saat]) * .5 + .5; ja = (w * .7 + M[k, 2] * .30 > dichte + .22) & (M[k, 2] > ab) & (P[k, 2] > .05); return P[k][ja] + r.normal(0, .003, (ja.sum(), 3)), M[k][ja]

def baum2(name, m_r, m_b, h=6., breit=2.2, ansatz=.25, stamm=.09, blatt=("rund", .07, .06), farb=("#3f6a2a",), laub=1., saat=1, staemme=1, klumpen=18, dichte=1., je=7, haengt=0., zweige=3, schritt=.16, spitz=.8):
    """Baum aus Wachstum in einen Kronenraum aus Klumpen (Space Colonization): Äste teilen sich dorthin, wo noch Platz und Licht ist"""
    from scipy.spatial import cKDTree
    r = np.random.default_rng(saat); mz = h * (ansatz + 1) / 2; rz = h * (1 - ansatz) / 2; s = schritt * h / 6
    C, R = [], []
    for i in range(klumpen):
        e = i * 2.4 + r.normal(0, .4); w = -0.85 + 1.8 * (i + .5) / klumpen; q = math.sqrt(max(0, 1 - abs(w) ** 2.2)) * (.45 + .5 * math.sqrt(r.random())); b = breit * .5 * (1 - (.5 * max(0, w)) * (1 - spitz)); C.append([math.cos(e) * q * b, math.sin(e) * q * b, mz + w * rz * .9]); R.append(breit * (.13 + .11 * r.random()))
    C, R = np.array(C), np.array(R); n = int(2600 * dichte); k = r.choice(len(C), n, p=R ** 2 / (R ** 2).sum()); d = r.normal(size=(n, 3)); d /= np.linalg.norm(d, axis=1)[:, None]; A = C[k] + d * (R[k] * r.random(n) ** .4)[:, None] * [1, 1, .72]; A = A[A[:, 2] > h * .04]
    P, E = [], []
    for i in range(staemme):
        a = i * 2.4 + r.random(); q = stamm * 1.3 * (staemme > 1); p = np.array([math.cos(a) * q, math.sin(a) * q, -.2]); dr = np.array([math.cos(a) * .28 * (staemme > 1), math.sin(a) * .28 * (staemme > 1), 1.]); v = -1; top = max(h * ansatz * (.9 + .5 * r.random()), .15)
        while p[2] < top: P.append(p.copy()); E.append(v); v = len(P) - 1; dr = dr + r.normal(0, .07, 3) * [1, 1, 0]; dr[2] = 1; p = p + dr / np.linalg.norm(dr) * s
    P = np.array(P); E = list(E); kd, di = s * 1.7, s * 12
    for lauf in range(260):
        if len(A) < 8: break
        dd, j = cKDTree(P).query(A); w = dd < (di if lauf > 14 else 1e9)
        if not w.any(): break
        v = A[w] - P[j[w]]; v /= np.linalg.norm(v, axis=1)[:, None] + 1e-9; S = np.zeros_like(P); np.add.at(S, j[w], v); u = np.unique(j[w]); g = S[u]; g = g / (np.linalg.norm(g, axis=1)[:, None] + 1e-9) + r.normal(0, .16, (len(u), 3)) + np.array([0, 0, .06 - haengt * .25]); neu_ = P[u] + g / np.linalg.norm(g, axis=1)[:, None] * s
        d2, _ = cKDTree(P).query(neu_); ok = d2 > s * .45
        if not ok.any(): break
        P = np.vstack([P, neu_[ok]]); E += list(u[ok]); dd, _ = cKDTree(neu_[ok]).query(A); A = A[dd > kd]
    E = np.array(E); m = len(P); G = np.zeros(m); kind = [[] for _ in range(m)]
    for i in range(m - 1, -1, -1):
        G[i] = max(G[i], .0035 ** 2.25); 
        if E[i] >= 0: G[E[i]] += G[i]; kind[E[i]].append(i)
    Ra = G ** (1 / 2.25); Ra *= min(1.6, stamm / Ra[:3].max()) if Ra[:3].max() < stamm else stamm / Ra[:3].max(); Ra = np.maximum(Ra, .003); H = Sammler(); offen = [(int(i), -1) for i in np.where(E < 0)[0]]
    while offen:
        i, v = offen.pop(); K = [v] if v >= 0 else []; K.append(i)
        while kind[i]:
            q = sorted(kind[i], key=lambda c: -G[c]); offen += [(c, i) for c in q[1:]]; i = q[0]; K.append(i)
        if len(K) < 2: continue
        Q = P[K].copy(); rr = Ra[K].copy()
        if v >= 0: rr[0] = rr[1]
        else: rr[0] *= 1.7; rr[1] *= 1.2
        if len(Q) > 3: Q[1:-1] = Q[1:-1] * .5 + (Q[:-2] + Q[2:]) * .25
        dicker = rr.max(); H.dazu(*rohr(Q, rr, 12 if dicker > .04 else 6 if dicker > .012 else 4), (.5,) * 3)
    fein = np.where(Ra < max(.011, np.quantile(Ra, .72)))[0]; fein = fein[P[fein, 2] > h * .05]; Z0 = np.repeat(fein, zweige); nz = len(Z0); dz = P[Z0] - P[np.maximum(E[Z0], 0)]; dz /= np.linalg.norm(dz, axis=1)[:, None] + 1e-9; dz = dz * .8 + r.normal(0, .6, (nz, 3)) + np.array([0, 0, .12 - haengt * 1.3]); dz /= np.linalg.norm(dz, axis=1)[:, None]; lz = (.10 + .26 * r.random(nz)) * (1 + haengt); H.dazu(*blaetter(P[Z0], dz, r.normal(0, 1, (nz, 3)), lz, np.full(nz, .005), np.full((nz, 3), .5), "lanze", .6, .12 + haengt * .4))
    o = [H.netz(name, m_r, True, False)]
    if laub > 0:
        i = np.repeat(np.arange(nz), je); t = .15 + .9 * r.random(len(i)); w = r.random(len(i)) < laub; i, t = i[w], t[w]; q = P[Z0[i]] + dz[i] * (lz[i] * t)[:, None] - np.array([0, 0, 1.]) * (lz[i] * t * t * (.10 + haengt * .4))[:, None] ; n = len(i); D = dz[i] * .7 + r.normal(0, .6, (n, 3)) + np.array([0, 0, -.2 - haengt]); mitte = np.array([0, 0, mz]); aus = q - mitte; aus /= np.linalg.norm(aus, axis=1)[:, None] + 1e-9; N = aus * .55 + np.array([0, 0, .8]) + r.normal(0, .42, (n, 3)); fo, l, b = blatt; g = .65 + .6 * r.random(n); S = Sammler(); S.dazu(*blaetter(q, D, N, l * g, b * g, farben(n, farb, .15), fo, .22, .2)); o.append(S.netz(name + "_l", m_b, True, False))
    print("Baum", name, m, "Knoten", nz * je if laub else 0, "Blätter", flush=True); return o
