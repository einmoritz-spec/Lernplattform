"""Unterricht gestalten, Teil e: sieben Bilder zur Didaktik (außerschulisch bis Begabung)."""
from bauen import bild
from kit import *

HELL, MITT, FLIEDER, TIEF = "#DCCBF7", "#CBB4F0", "#9B78D6", "#3F2A73"
DUNKEL = "#1B2440"

def poly(p, f, e=""): return pfad("M" + "L".join(f"{r_(float(x))} {r_(float(y))}" for x, y in p) + "Z", f, e)
def klar(f, a): return f'fill-opacity="{a}"'
def vl(f1, f2, x=0, y=0, w=B, h=H, a=1, b=1, winkel="senkrecht"):
    d, v = verlauf([(0, f1, a), (1, f2, b)], winkel); return d + rect(x, y, w, h, v)
def bez(p, t):
    """Punkt und Richtung auf einer kubischen Kurve"""
    (a, b), (c, d), (e, f), (g_, h) = p; u = 1 - t
    x = u**3*a + 3*u*u*t*c + 3*u*t*t*e + t**3*g_; y = u**3*b + 3*u*u*t*d + 3*u*t*t*f + t**3*h
    dx = 3*u*u*(c-a) + 6*u*t*(e-c) + 3*t*t*(g_-e); dy = 3*u*u*(d-b) + 6*u*t*(f-d) + 3*t*t*(h-f)
    return x, y, math.degrees(math.atan2(dy, dx))

# ---------- 1 Außerschulische Lernorte ----------
KN, KN_D, KN_H = "#F1DDB0", "#C9A871", "#FFF1CF"
def knochen(x1, y1, x2, y2, w, k1, k2, f, hell=None):
    """Röhrenknochen mit verdickten Enden"""
    a = math.atan2(y2-y1, x2-x1); nx, ny = -sin(a), cos(a); l = math.hypot(x2-x1, y2-y1)
    P = lambda t, q: (x1 + (x2-x1)*t + nx*q, y1 + (y2-y1)*t + ny*q)
    s = lambda p: f"{r_(p[0])} {r_(p[1])}"
    o = pfad(f"M{s(P(0, k1/2))}C{s(P(.2, k1/2))} {s(P(.22, w/2))} {s(P(.5, w/2))}C{s(P(.8, w/2))} {s(P(.82, k2/2))} {s(P(1, k2/2))}Q{s(P(1+k2*.3/l, 0))} {s(P(1, -k2/2))}C{s(P(.82, -k2/2))} {s(P(.8, -w/2))} {s(P(.5, -w/2))}C{s(P(.22, -w/2))} {s(P(.2, -k1/2))} {s(P(0, -k1/2))}Q{s(P(-k1*.3/l, 0))} {s(P(0, k1/2))}Z", f)
    if hell: o += linie(f"M{s(P(.14, w*.18))}L{s(P(.84, w*.18))}", hell, max(2.0, w*.2))
    return o

def rueckenkind(x, y, s, haar, haut, shirt, ruck=None, frisur="kurz", arm="brett", hose=(NACHT, NACHT_D)):
    """Kind von hinten, schaut nach oben. (x, y) = Füße. Höhe rund 165"""
    h, hd = HAUT[haut]; k, kd = HAAR[haar]; f, fd = shirt
    o = linie("M-14 -62L-18 -8", hose[0], 19) + linie("M14 -62L18 -8", hose[1], 19)
    o += rect(-32, -10, 27, 12, CREME, 6) + rect(6, -10, 27, 12, SAND, 6)
    if arm == "zeigt":
        o += linie("M22 -108L48 -128L62 -164", fd, 17) + kreis(64, -171, 8.5, hd) + linie("M65 -172L70 -186", hd, 6)
    else:
        o += linie("M22 -108L38 -84L32 -60", fd, 17) + kreis(31, -55, 8.5, hd)
    brett = g(rect(-19, -26, 38, 52, BRAUN, 4) + rect(-15, -20, 30, 42, "#FFFDF6", 2) + rect(-8, -30, 16, 8, METALL_D, 3) + "".join(linie(f"M-9 {-9+q*10}H9", "#9AA6B2", 3) for q in range(3)), -50, -58, 1, 12)
    o += linie("M-22 -108L-40 -82L-44 -62", f, 17) + brett + kreis(-42, -60, 8.5, h)
    rumpf = pfad("M-28 -60L-30 -104C-28 -122 28 -122 30 -104L28 -60Z", f); o += rumpf + in_form(rumpf, rect(8, -130, 40, 80, fd))
    if ruck: o += rect(-22, -110, 44, 46, ruck[0], 13) + rect(6, -110, 16, 46, ruck[1], 8) + rect(-14, -88, 28, 18, ruck[1], 6)
    o += rect(-8, -126, 16, 14, hd) + kreis(-25, -141, 7, h) + kreis(25, -141, 7, hd) + kreis(0, -144, 27, k) + in_form(kreis(0, -144, 27, "#000"), ell(22, -136, 22, 36, kd) )
    if frisur == "zoepfe": o += ell(-24, -122, 8, 20, k, 18) + ell(24, -122, 8, 20, kd, -18) + kreis(-20, -138, 5, GELB) + kreis(20, -138, 5, GELB)
    if frisur == "locken": o += "".join(kreis(24*cos(t), -146+24*sin(t), 10, k if cos(t) < .4 else kd) for t in [i*pi/6 for i in range(12)])
    if frisur == "dutt": o += kreis(0, -172, 13, k) + rect(-9, -164, 18, 6, ROT, 3)
    return schatten(x, y+2, 46*s, 7*s, DUNKEL, .25) + g(o, x, y, s)

@bild("did-ausserschulisch", (44, 0, 620, 540))
def ausserschulisch():
    W, WD, WH = "#2F6B55", "#24574A", "#3D7F63"
    o = vl("#2A6150", "#3F8064")
    # drei hohe Bogenfenster mit Park dahinter
    fen = ""
    for x in (96, 404, 712):
        form = pfad(f"M{x} 372V110C{x} 0 {x+152} 0 {x+152} 110V372Z", "#000")
        fen += pfad(f"M{x-14} 384V110C{x-14} -18 {x+166} -18 {x+166} 110V384Z", SAND) + pfad(f"M{x+76} -5C{x+130} -5 {x+166} 40 {x+166} 110V384H{x+152}V110C{x+152} 40 {x+120} 8 {x+76} 8Z", "#DCC393")
        fen += in_form(form, vl("#4F9C9A", "#A3D0AC", x, 0, 152, 380) + ell(x+30, 330, 80, 58, "#5E9E76") + ell(x+130, 350, 74, 62, "#4C8A66") + rect(x+112, 270, 8, 60, "#3F7355") + ell(x+116, 268, 32, 40, "#69A87E"))
        fen += linie(f"M{x+76} 30V372M{x} 110H{x+152}M{x} 200H{x+152}M{x} 290H{x+152}", SAND, 7) + rect(x-22, 372, 196, 16, "#E8D3A4", 4) + rect(x-22, 388, 196, 8, WD)
    o += fen
    # Boden mit Fliesen
    o += rect(0, 420, B, 120, "#E2C695") + rect(0, 408, B, 16, "#B8995F")
    o += "".join(linie(f"M{480+q*92} 424L{480+q*165} 540", "#CFB07C", 3) for q in range(-7, 8)) + linie("M0 458H960M0 510H960", "#CFB07C", 3)
    # Lichtbahnen
    for x in (96, 404, 712):
        d, v = verlauf([(0, "#FFF3C4", .18), (1, "#FFF3C4", .02)]); o += d + pfad(f"M{x} 110L{x+152} 60L{x+330} 540H{x+110}Z", v)
    # Sockel
    o += schatten(520, 462, 420, 20, DUNKEL, .25) + poly(((130, 428), (860, 428), (892, 444), (110, 444)), "#8D6A45") + rect(110, 444, 782, 22, "#6E4F33") + rect(110, 444, 782, 5, "#A07D52") + rect(420, 450, 130, 12, GELB, 3)
    # Haltestangen
    o += "".join(rect(x-3, y, 6, 432-y, "#3A4350") + rect(x-12, 428, 24, 7, "#3A4350", 3) for x, y in ((214, 150), (470, 224), (660, 236)))
    def bein(vorn, fern):
        f, hl = (KN_D, None) if fern else (KN, KN_H); o = ""
        if vorn:
            dx = 36 if fern else 0
            o += knochen(342+dx, 262, 334+dx, 342, 17, 34, 26, f, hl) + knochen(337+dx, 346, 330+dx, 404, 12, 24, 17, f, hl) + knochen(348+dx, 348, 342+dx, 402, 7, 12, 12, f)
            fx, fy = 334+dx, 408
        else:
            dx = -46 if fern else 0
            o += knochen(556+dx, 252, 536+dx, 336, 21, 42, 32, f, hl) + knochen(532+dx, 342, 552+dx, 404, 15, 30, 20, f, hl) + knochen(548+dx, 344, 566+dx, 400, 7, 12, 12, f)
            fx, fy = 556+dx, 408
        o += "".join(knochen(fx+q*7, fy, fx+q*13-7, 426 if not fern else 424, 6, 9, 11, f) for q in (-2, -1, 0, 1, 2)) + ell(fx, fy, 19, 8, f)
        return o
    o += bein(True, True) + bein(False, True)
    # ferne Rippen
    for i in range(8):
        x = 372+i*23; o += linie(f"M{x+12} {230+i}C{x+44} {252} {x+40} {310} {x+14} {338-abs(i-3)*7}", KN_D, 6)
    # Hals: 15 Wirbel mit Halsrippen
    hals = ((358, 232), (270, 222), (268, 104), (148, 102))
    for i in range(15):
        x, y, w = bez(hals, i/14.6); k = 1-i*.036
        o += g(linie("M2 6L-4 17L18 21", KN_D, 4.5) + pfad("M-9 -9C-2 -13 6 -13 10 -8L8 9C2 11 -4 11 -9 8Z", KN) + pfad("M-6 -10L-1 -22C3 -24 7 -20 6 -11Z", KN) + linie("M-6 -7Q0 -9 6 -6", KN_H, 3), x, y, k, w-180 if w < -90 or w > 90 else w)
    # Schädel: klein und lang, Nasenöffnung oben, Stiftzähne vorn
    o += g(pfad("M26 -10C22 -24 6 -28 -8 -22C-24 -16 -46 -6 -60 0C-70 6 -68 16 -58 16L-20 14C-6 20 16 22 26 10Z", KN) + pfad("M-60 18C-50 26 -20 30 0 24L20 14L14 26C-8 38 -46 34 -60 24Z", KN_D)
        + ell(4, -8, 9, 10, "#4A3A28") + ell(-18, -4, 8, 5, "#8A7150", -22) + ell(-6, -20, 6, 3, "#4A3A28", -18) + "".join(poly(((-60+q*6, 14), (-56+q*6, 14), (-60+q*6, 24)), KN_H) for q in range(5)) + linie("M20 -18C6 -24 -14 -18 -40 -5", KN_H, 3.5), 146, 100, 1.05, -8)
    # Schwanz: Wirbel werden immer kleiner, unten die Gabelknochen, am Ende eine Peitsche
    schwanz = ((592, 232), (700, 232), (760, 380), (872, 376))
    for i in range(24):
        x, y, w = bez(schwanz, i/24); k = 1.05-i*.032
        o += g((linie("M-2 8L4 26L8 9", KN_D, 4) if i < 17 else "") + pfad("M-8 -8C-2 -11 4 -11 8 -8V8C4 10 -2 10 -8 8Z", KN) + linie("M-1 -8L4 -23", KN, 6.5), x, y, max(k, .34), w)
    o += "".join(ell(*bez(((872, 376), (900, 377), (930, 362), (938, 336)), i/10)[:2], 4.8-i*.3, 3.6-i*.22, KN, bez(((872, 376), (900, 377), (930, 362), (938, 336)), i/10)[2]) for i in range(11))
    # Rücken mit Dornfortsätzen
    ruecken = ((358, 232), (420, 190), (510, 206), (592, 232))
    for i in range(14):
        x, y, w = bez(ruecken, i/14); ho = 20+14*sin(pi*min(1, i/13))
        o += g(linie(f"M-2 -6L2 {-ho}", KN, 9) + rect(-8, -9, 16, 18, KN, 5) + linie("M-4 -5H4", KN_H, 3), x, y, 1, w)
    # Becken und Schultergürtel
    o += pfad("M512 224C524 196 584 196 600 232C604 244 586 248 572 242C556 256 534 254 520 244C506 242 504 236 512 224Z", KN) + ell(554, 246, 16, 15, KN_D) + knochen(540, 244, 516, 300, 9, 16, 15, KN) + knochen(568, 244, 604, 290, 9, 16, 14, KN) + linie("M520 226C534 208 566 206 590 228", KN_H, 5)
    # nahe Rippen
    for i in range(9):
        x = 362+i*19.5; y = 221-sin(pi*i/10)*14; u = 336-abs(i-3.5)*8
        o += linie(f"M{x} {r_(y)}C{x+30} {r_(y+30)} {x+24} {r_(u-30)} {x-2} {r_(u)}", KN, 7.5)
    o += knochen(352, 266, 402, 208, 14, 18, 36, KN, KN_H) + bein(True, False) + bein(False, False)
    # ein Spatz hat sich ins Museum verirrt
    o += g(ell(0, 0, 13, 10, BRAUN) + kreis(-9, -8, 8, BRAUN_D) + kreis(-11, -10, 2, DUNKEL) + poly(((-16, -8), (-23, -5), (-16, -3)), GELB) + ell(3, 4, 9, 6, SAND) + poly(((10, -4), (26, -10), (12, 4)), BRAUN_D) + linie("M-3 8V15M5 8V15", DUNKEL, 2), 470, 162)
    # Lehrkraft zeigt nach oben, drei Kinder mit Klemmbrett
    o += schatten(866, 522, 52, 8, DUNKEL, .25) + mensch(866, 422, .62, 2, "schwarz", "dutt", (GELB, GELB_D), ((-116, -96, -150, -152), (88, -14, 50, 8)), "lacht", -1, hose=("#2F4A8C", "#243A70"), kind=False, brille=NACHT)
    o += rueckenkind(122, 522, .92, "braun", 0, (ROT, ROT_D), (GELB, GELB_D))
    o += rueckenkind(222, 530, .96, "schwarz", 3, (CREME, SAND), (TUERKIS, TUERKIS_D), "locken", "zeigt")
    o += rueckenkind(752, 528, .92, "rot", 1, (BLAU, BLAU_D), (ROT, ROT_D), "zoepfe")
    return o

# ---------- 2 Bewegtes Lernen ----------
def _proj(a, d):
    """Boden schräg von oben: a Felder nach rechts, d Tiefe nach hinten"""
    return 222 + a*80 + d*38, 436 - d*88
def _zahl(t, a, d, f, gr=78):
    """Ziffer flach auf den Boden gelegt, Mitte bei (a, d)"""
    x, y = _proj(a, d)
    return f'<g transform="matrix(1 0 -.38 .84 {r_(x)} {r_(y)})">{wort(t, 0, gr*.355, gr, f)}</g>'

@bild("did-bewegung", (214, 0, 540, 540))
def bewegung():
    A, AD, AH = "#6D6590", "#5C557D", "#837BA6"
    o = vl("#8FD6D2", "#D9F2EA", 0, 0, B, 160) + wolke(300, 40, .55) + wolke(120, 30, .45)
    # Schule, Zaun und Bäume hinter dem Hof
    o += rect(668, 76, 280, 74, "#E9705A") + poly(((656, 80), (688, 40), (928, 40), (960, 80)), "#B9493B") + "".join(rect(690+q*44, 92, 26, 28, CREME, 3) + rect(701+q*44, 92, 3, 28, "#E9705A") for q in range(6))
    o += laubbaum(78, 154, .66) + laubbaum(196, 154, .44) + laubbaum(624, 154, .5)
    o += "".join(rect(x, 126, 6, 26, TUERKIS_D, 2) for x in range(-4, 670, 30)) + rect(0, 133, 668, 5, TUERKIS_D)
    o += rect(0, 148, B, 392, A) + rect(0, 148, B, 8, AD) + pfad("M0 148H360L90 540H0Z", AH, 'opacity=".4"')
    o += koerner([AD, AH, "#7A729C"], 140, 0, 960, 166, 540, 4, (2, 5))
    # Kreidefelder 1 – 8: drei einzeln, 4 und 5 nebeneinander, 6, dann 7 und 8
    felder = [(0, 0, "1", "#FFD25E"), (1, 0, "2", "#FF8E7A"), (2, 0, "3", "#4FD0BC"), (3, .5, "4", "#7FA8F5"), (3, -.5, "5", "#FFD25E"), (4, 0, "6", "#FF8E7A"), (5, .5, "7", "#4FD0BC"), (5, -.5, "8", "#7FA8F5")]
    for a, d, n, f in felder:
        ecken = [_proj(*q) for q in ((a, d-.5), (a+1, d-.5), (a+1, d+.5), (a, d+.5))]
        o += poly(ecken, f, 'fill-opacity=".68"') + linie("M" + "L".join(f"{r_(x)} {r_(y)}" for x, y in ecken) + "Z", "#FFFDF6", 6.5) + _zahl(n, a+.5, d, "#FFFDF6")
    o += koerner([A], 60, 190, 780, 350, 520, 8, (1, 3))
    # Kieselstein in der Ecke von Feld 6
    x, y = _proj(4.82, -.3); o += schatten(x+4, y+4, 12, 5, DUNKEL, .35) + ell(x, y-3, 10, 7, "#D9D6D2", -10) + ell(x-3, y-5, 4, 2.5, "#FFFFFF")
    # das Kind springt auf 4 und 5, der Schatten liegt genau darunter, zwischen den Ziffern
    sx, sy = _proj(3.5, 0); o += schatten(sx, sy, 62, 10, DUNKEL, .42)
    def schuh(fx, fy, dreh): return g(pfad("M-17 -8C-16 -18 8 -18 12 -8C28 -6 32 8 24 10H-16C-20 6 -20 -2 -17 -8Z", ROT) + rect(-18, 6, 44, 8, CREME, 4) + linie("M-4 -10L8 -5M0 -13L12 -8", CREME, 3), fx, fy, 1.05, dreh)
    def bein(p, f): return linie(f"M{p[0]} {p[1]}L{p[2]} {p[3]}L{p[4]} {p[5]}", f, 28)
    k = bein((-18, 26, -76, 58, -70, 108), NACHT_D) + schuh(-76, 120, 30) + bein((14, 30, 34, 86, 18, 142), NACHT) + schuh(22, 156, 14)
    k += pfad("M-44 0H42L40 44L6 38L-40 40Z", NACHT)
    ober = mensch(0, 0, 1, 3, "schwarz", "zoepfe", (GELB, GELB_D), ((-108, -68, -150, -122), (102, -108, 126, -178)), "lacht", .3, neig=6)
    k += in_form(rect(-300, -400, 600, 414, "#000"), ober)
    o += g(k, sx-4, 182, .78, 4)
    o += "".join(linie(d, "#FFFDF6", 6) for d in (f"M{sx-124} 214q-8 -28 4 -54", f"M{sx-150} 188q-6 -18 2 -34", f"M{sx+108} 232q10 -28 0 -54", f"M{sx+134} 206q8 -18 0 -34"))
    # große Kreidestücke, Kreidestaub
    def kreide(x, y, l, f, fd, fh, w):
        return schatten(x+8, y+24, l*.55, 15, DUNKEL, .35) + g(rect(-l/2, -22, l, 44, f, 8) + rect(-l/2, 4, l, 18, fd, 8) + rect(-l/2+8, -16, l-24, 7, fh, 3) + rect(-l/2+l*.34, -23, l*.36, 46, CREME, 3) + rect(-l/2+l*.34, 6, l*.36, 17, SAND, 3) + ell(l/2, 0, 9, 22, fh), x, y, 1, w)
    o += koerner(["#FF8E7A", "#FFD9CF"], 16, 60, 170, 370, 450, 5, (2, 6)) + kreide(90, 362, 140, ROT_H, ROT, "#FFD0C4", -32) + kreide(106, 472, 150, GELB, GELB_D, GELB_H, 24) + kreide(326, 514, 110, "#B9A2DC", LILA, HELL, 8)
    o += koerner(["#8FE0D8", "#C9F2EE"], 14, 800, 930, 420, 530, 9, (2, 6)) + kreide(862, 468, 160, "#4FC4BC", TUERKIS, "#BDF0EA", 58) + kreide(720, 232, 100, "#B9A2DC", LILA, HELL, -38)
    return o

# ---------- 3 Lernspiele ----------
def _rueckseite():
    k = rect(-56, -70, 112, 140, "#FFF3DC", 14) + rect(-48, -62, 96, 124, NACHT, 9) + "".join(kreis(-36+i*24+(j % 2)*12-6, -51+j*20.5, 3.2, "#5C74B8") for i in range(4) for j in range(6))
    k += poly([((24 if i % 2 == 0 else 10.5)*sin(i*pi/5), -(24 if i % 2 == 0 else 10.5)*cos(i*pi/5)) for i in range(10)], GELB)
    return f'<defs><g id="rk">{k}</g></defs>'
def _ruecken(x, y, w=0): return g(rect(-49, -62, 112, 140, "#5A1712", 14, 'opacity=".35"'), x, y, 1, w) + g('<use href="#rk"/>', x, y, 1, w)
def _igel():
    st = []
    for r, n, a0, a1, f in ((50, 15, 150, 372, "#6B4430"), (40, 12, 158, 362, "#8A5A3C"), (29, 9, 168, 350, "#A9764E")):
        for i in range(n):
            a = math.radians(a0 + (a1-a0)*i/(n-1)); b = .17
            st.append(poly([(cos(a-b)*r*.82, sin(a-b)*r*.66), (cos(a-.06)*(r+13), sin(a-.06)*(r*.8+11)), (cos(a+b)*r*.82, sin(a+b)*r*.66)], f))
    o = ell(2, 2, 46, 34, "#7A4E35") + "".join(st)
    o += pfad("M-50 4C-48 -18 -24 -28 -8 -18C6 -8 6 20 -10 30C-24 34 -40 26 -52 18L-64 14C-66 8 -58 4 -50 4Z", "#F2D3A8") + kreis(-65, 12, 6, DUNKEL) + kreis(-31, -1, 4.5, DUNKEL) + kreis(-32.5, -2.5, 1.5, "#FFF") + ell(-12, -16, 8, 10, "#D9A978", 20) + ell(-24, 13, 7, 4.5, "#F0806A", 0, 'opacity=".55"') + linie("M-50 20Q-42 25 -34 21", "#8A5A3C", 3)
    o += ell(-20, 34, 11, 7, "#8A5A3C") + ell(22, 33, 11, 7, "#6B4430")
    return o

@bild("did-spiele", (332, 30, 510, 505))
def spiele():
    o = _rueckseite() + rect(0, 0, B, H, "#C9432F") + pfad("M0 0H640L260 540H0Z", "#D7503A")
    # Teppich mit Rand und Fransen
    o += "".join(linie(f"M34 {y}H4", CREME, 6) + linie(f"M926 {y}H956", SAND, 6) for y in range(22, 530, 19))
    o += rect(34, 10, 892, 520, "#E9604A", 10) + f'<rect x="50" y="26" width="860" height="488" rx="6" fill="none" stroke="{CREME}" stroke-width="9"/>' + f'<rect x="66" y="42" width="828" height="456" fill="none" stroke="{GELB}" stroke-width="4" stroke-dasharray="14 12"/>'
    o += koerner(["#DD5440", "#F07260"], 120, 80, 880, 56, 484, 3, (2, 4))
    xs, ys = (270, 402, 534, 666), (112, 270, 428)
    dreh = (-2, 1.5, -1, 2, 1, 0, 0, -2, -1.5, 2, -1, 1.5)
    offen = {(1, 1), (2, 1)}
    for j, y in enumerate(ys):
        for i, x in enumerate(xs):
            if (i, j) not in offen: o += _ruecken(x, y, dreh[j*4+i])
    # erste Karte liegt offen: der Igel
    k = rect(-58, -71, 116, 142, "#FFFDF6", 14) + rect(-50, -63, 100, 126, "#CFEBD9", 9) + in_form(rect(-50, -63, 100, 126, "#000", 9), ell(0, 66, 90, 40, "#8FD3AE") + blatt(16, 46, 34, 11, -20, "#3FA36C")) + g(_igel(), 4, 12, .74)
    o += g(rect(-50, -63, 116, 142, "#5A1712", 14, 'opacity=".35"'), 402, 270, 1, -3) + g(k, 402, 270, 1, -3)
    o += f'<rect x="338" y="193" width="128" height="154" rx="18" fill="none" stroke="{GELB_H}" stroke-width="7" transform="rotate(-3 402 270)"/>'
    # zweite Karte wird gerade aufgedeckt: das große I, die Hand hebt sie an der Ecke
    h, hd = HAUT[1]
    o += poly(((500, 208), (622, 200), (634, 350), (508, 358)), "#5A1712", 'opacity=".32"')
    # Finger hinter der Karte, nur die Kuppen schauen hervor
    o += linie("M640 350L622 292", hd, 29) + linie("M664 366L630 324", h, 29)
    o += poly(((478, 196), (598, 168), (610, 320), (486, 342)), "#FFFDF6", 'stroke="#FFFDF6" stroke-width="12" stroke-linejoin="round"')
    o += poly(((488, 202), (589, 179), (599, 313), (495, 332)), "#FFE3A3")
    o += g(rect(-12, -44, 24, 88, ROT, 6) + rect(-32, -46, 64, 21, ROT, 9) + rect(-32, 25, 64, 21, ROT, 9), 541, 255, 1, -9)
    o += linie("M608 172L618 316", "#D9C8AB", 6)
    arm = linie("M668 378L812 462", h, 70) + linie("M752 426L1010 582", TUERKIS, 112) + linie("M772 464L1000 602", TUERKIS_D, 40) + linie("M742 420L772 438", GELB, 118)
    ha = pfad("M606 326C636 316 690 332 710 364C726 398 700 428 670 422C638 416 606 390 598 360C594 342 596 332 606 326Z", h)
    ha += linie("M640 372L606 330L570 306", h, 33) + linie("M576 310L568 305", "#F7CFB0", 17) + linie("M628 390C652 408 682 408 700 392", hd, 8) + linie("M636 340C658 340 678 352 692 368", "#F4C4A0", 7)
    o += arm + ha
    o += "".join(linie(d, CREME, 5) for d in ("M462 188Q478 166 500 158", "M448 174Q462 152 486 142"))
    # schon gefundenes Paar liegt als Stapel daneben, ein Marienkäfer krabbelt
    o += _ruecken(130, 130, -14) + _ruecken(136, 126, 8)
    o += g(schatten(3, 9, 17, 11, "#5A1712", .35) + ell(0, 0, 17, 14, "#C63E2C") + ell(-3, -3, 13, 10, "#E9553D") + kreis(-16, 0, 9, DUNKEL) + linie("M-8 0H16", DUNKEL, 2.5) + "".join(kreis(x, y, 3, DUNKEL) for x, y in ((0, -7), (8, -5), (1, 7), (9, 6))), 152, 420, 1.1, 20)
    return o

# ---------- 4 BNE ----------
def _welt(pts, cx, cy, r, lon0=16, lat0=14):
    """Küstenpunkte (Länge, Breite) als Orthografie auf die Kugel"""
    o = []; p0 = math.radians(lat0)
    for lon, lat in pts:
        l, p = math.radians(lon-lon0), math.radians(lat)
        o.append((cx + r*cos(p)*sin(l), cy - r*(cos(p0)*sin(p) - sin(p0)*cos(p)*cos(l))))
    return o
AFRIKA = [(-6,36),(3,37),(10,37),(11,34),(20,31),(25,32),(32,31),(34,28),(37,22),(39,16),(43,12),(51,12),(48,5),(42,-2),(39,-7),(41,-15),(35,-20),(35,-24),(28,-33),(20,-35),(18,-32),(15,-27),(12,-18),(14,-11),(9,-1),(9,4),(5,6),(-4,5),(-8,4),(-13,9),(-17,15),(-16,21),(-13,28),(-10,31)]
EUROPA = [(-9,37),(-9,43),(-2,44),(-2,47),(-5,48),(2,51),(5,53),(8,54),(9,57),(11,56),(10,54),(14,54),(19,55),(22,58),(28,60),(22,60),(22,66),(18,61),(19,59),(14,56),(11,59),(5,59),(5,62),(14,68),(25,71),(33,69),(41,67),(52,69),(60,69),(60,45),(48,42),(40,43),(37,47),(30,46),(28,41),(23,40),(24,35),(20,40),(13,46),(12,44),(16,40),(16,38),(15,40),(10,44),(3,43),(0,39),(-5,36)]
ASIEN = [(36,36),(30,37),(27,37),(28,41),(40,41),(50,45),(60,45),(75,45),(75,25),(67,25),(58,25),(52,26),(48,30),(56,26),(60,22),(52,16),(44,13),(39,21),(34,28),(35,33)]
GB = [(-5,50),(1,51),(2,53),(-2,56),(-3,58),(-6,58),(-5,54),(-4,53),(-5,52)]
MAD = [(49,-12),(50,-16),(47,-25),(44,-23),(44,-17)]

@bild("did-bne", (192, 0, 580, 540))
def bne():
    cx, cy, R = 480, 360, 164
    o = vl("#16305E", "#2D7C86") + schein(150, 100, 210, "#FFE9A8", .45) + sterne(46, 500, 11, "#DDF2FF")
    o += kreis(132, 98, 46, "#FFD25E") + kreis(118, 84, 14, "#FFE9A8")
    o += kreis(840, 100, 30, "#E8F1FF") + kreis(853, 92, 27, "#1D426C")
    o += "".join(pfad(f"M{x} {y-s}Q{x} {y} {x+s} {y}Q{x} {y} {x} {y+s}Q{x} {y} {x-s} {y}Q{x} {y} {x} {y-s}Z", "#FFF3C4") for x, y, s in ((250, 60, 13), (760, 250, 10), (110, 300, 11), (880, 420, 14), (90, 470, 8), (700, 50, 9)))
    o += schein(cx, cy, R+150, "#A8F0E0", .45)
    # die Erde: Meer, Europa, Afrika, Vorderasien; oben eine Grasnarbe als Garten
    kugel = kreis(cx, cy, R, "#4F9BE8")
    land = "".join(poly(_welt(p, cx, cy, R), "#55B873", 'stroke="#55B873" stroke-width="3" stroke-linejoin="round"') for p in (AFRIKA, EUROPA, ASIEN, GB, MAD))
    o += kugel + in_form(kugel, land + pfad(f"M{cx+92} {cy-200}C{cx+150} {cy-40} {cx+90} {cy+130} {cx-130} {cy+150}L{cx-130} {cy+260}H{cx+260}V{cy-200}Z", "#14305E", 'opacity=".3"') + ell(cx-82, cy-92, 52, 24, "#FFFFFF", -40, 'opacity=".22"') + linie(f"M{cx-150} {cy+62}q30 -12 56 0M{cx-120} {cy+88}q22 -9 42 0M{cx+74} {cy+74}q24 -10 46 0", "#A3D0FB", 5))
    o += f'<circle cx="{cx}" cy="{cy}" r="{R}" fill="none" stroke="#7FCB5C" stroke-width="17"/><circle cx="{cx}" cy="{cy}" r="{R-10}" fill="none" stroke="#3E8F4E" stroke-width="5"/>'
    def auf(inhalt, a, tief=5):
        t = math.radians(a); return g(inhalt, cx+(R+tief)*sin(t), cy-(R+tief)*cos(t), 1, a)
    for a in range(-150, 180, 13): o += auf("".join(linie(f"M{d} 0q{d*.3} -6 {d*.9} -11", "#5AAE4A" if d % 2 else "#8FD36A", 3.5) for d in (-7, -1, 6)), a, 6)
    # Bienenkorb
    dom = "M-36 -8C-38 -54 -20 -82 0 -82S38 -54 36 -8Z"
    korb = rect(-44, -9, 88, 10, HOLZ_D, 3) + pfad(dom, GELB) + in_form(pfad(dom, "#000"), pfad("M8 -90C34 -68 34 -30 24 0H50V-90Z", GELB_D) + "".join(linie(f"M-42 {y}Q0 {y+9} 42 {y}", "#B97410", 4) for y in (-66, -51, -36, -21))) + kreis(0, -84, 6, GELB_D) + pfad("M-10 -8V-16C-10 -30 10 -30 10 -16V-8Z", BRAUN_D)
    biene = lambda x, y: ell(x-3, y-7, 6, 8, "#EAF6FF", -25) + ell(x+4, y-7, 5, 7, "#EAF6FF", 25) + ell(x, y, 10, 7, "#FFD25E") + rect(x-2, y-7, 4, 14, DUNKEL, 2) + kreis(x-9, y, 4.5, DUNKEL)
    o += auf(korb + biene(-50, -56) + biene(8, -106) + biene(46, -62), -98)
    # Haus mit Solardach
    haus = rect(-34, -56, 68, 58, CREME) + rect(12, -56, 22, 58, SAND) + poly(((-46, -52), (-18, -96), (30, -96), (50, -52)), ROT) + poly(((30, -96), (50, -52), (30, -52), (18, -96)), ROT_D)
    haus += poly(((-33, -58), (-13, -90), (25, -90), (33, -58)), NACHT) + "".join(linie(f"M{x1} -58L{x2} -90", "#7FA8F5", 2.5) for x1, x2 in ((-16, 0), (1, 6), (18, 16))) + linie("M-23 -74H29", "#7FA8F5", 2.5) + linie("M-29 -61L-13 -86", "#FFF", 3, 'opacity=".5"')
    haus += rect(-24, -42, 20, 20, GELB_H, 3) + linie("M-14 -42V-22M-24 -32H-4", CREME, 2.5) + rect(8, -34, 18, 36, TUERKIS_D, 3) + kreis(12, -16, 2, GELB)
    o += auf(g(haus, 0, 0, 1.08), -61)
    # Apfelbaum
    baum = pfad("M-9 2C-4 -20 -6 -40 -5 -62H7C6 -40 6 -20 11 2Z", BRAUN) + "".join(kreis(x, y, r, GRUEN) for x, y, r in ((0, -102, 34), (-27, -74, 27), (27, -76, 28), (0, -68, 28)))
    baum += in_form("".join(kreis(x, y, r, "#000") for x, y, r in ((0, -102, 34), (-27, -74, 27), (27, -76, 28), (0, -68, 28))), ell(36, -62, 40, 52, GRUEN_D, 20) + ell(-18, -112, 16, 9, "#63BD86", -30)) + "".join(kreis(x, y, 6.5, ROT) + kreis(x-2, y-2, 2, ROT_H) for x, y in ((-28, -82), (-6, -104), (20, -92), (-4, -66), (30, -64)))
    o += auf(baum, -28)
    # Windrad
    fl = "".join(g(pfad("M-4 0C-12 -24 -7 -58 0 -68C3 -44 9 -20 5 0Z", "#FFFFFF") + pfad("M0 -68C3 -44 9 -20 5 0H0Z", "#C9D7E4"), 0, 0, 1, w) for w in (8, 128, 248))
    o += auf(poly(((-7, 2), (-2.5, -112), (2.5, -112), (7, 2)), "#F4F8FB") + poly(((0, 2), (0, -112), (2.5, -112), (7, 2)), "#C9D7E4") + g(fl + kreis(0, 0, 7, ROT), 0, -114), 45)
    # Fahrrad
    rad = lambda x: f'<circle cx="{x}" cy="-24" r="23" fill="none" stroke="{DUNKEL}" stroke-width="6"/><circle cx="{x}" cy="-24" r="17" fill="none" stroke="#C9D7E4" stroke-width="2"/>' + linie(f"M{x-16} -24H{x+16}M{x} -40V-8", "#C9D7E4", 1.8)
    bike = rad(-33) + rad(33) + linie("M-33 -24L-13 -56L17 -56L2 -22L-33 -24M-13 -56L2 -22M17 -56L33 -24M-13 -56L-17 -66M17 -56L14 -68", "#FF7A5C", 6) + linie("M-27 -67H-10M14 -68L26 -70", DUNKEL, 6) + kreis(2, -22, 7, GELB)
    o += auf(g(bike, 0, 0, 1.08), 88, 4)
    # das Kind gießt eine junge Pflanze (steht ganz oben)
    h, hd = HAUT[2]
    kind = linie("M-34 -44L-38 -6", NACHT, 14) + linie("M-18 -44L-12 -6", NACHT_D, 14) + ell(-36, -3, 12, 6, ROT) + ell(-9, -3, 12, 6, ROT)
    kind += pfad("M-46 -42L-44 -86C-42 -104 -10 -104 -8 -86L-6 -42Z", GELB) + pfad("M-24 -100C-10 -98 -8 -92 -8 -86L-6 -42H-20Z", GELB_D)
    kind += kreis(-24, -124, 25, h) + pfad("M-51 -120C-56 -162 4 -164 0 -130C-10 -132 -18 -138 -20 -144C-28 -134 -38 -130 -46 -128L-44 -106C-52 -108 -53 -114 -51 -120Z", HAAR["schwarz"][0]) + kreis(-42, -148, 11, HAAR["schwarz"][0])
    kind += kreis(-17, -122, 3, DUNKEL) + kreis(-4, -123, 3, DUNKEL) + linie("M-15 -111Q-9 -106 -3 -112", "#7A2A2E", 3) + ell(-22, -113, 5, 3.5, "#F0806A", 0, 'opacity=".5"')
    kanne = linie("M16 -86C14 -104 40 -106 42 -84", TUERKIS_D, 6) + poly(((40, -68), (62, -76), (64, -70), (42, -54)), TUERKIS) + ell(64, -73, 5, 9, TUERKIS_D, 30) + rect(10, -84, 34, 34, TUERKIS, 7) + rect(30, -84, 14, 34, TUERKIS_D, 6)
    kind += linie("M-18 -84L2 -68L16 -80", GELB_D, 13) + g(kanne, 0, 0) + kreis(14, -80, 7.5, h)
    kind += "".join(pfad(f"M{x} {y-6}q5 8 0 10q-5 -2 0 -10Z", "#BFE4FF") for x, y in ((66, -60), (72, -50), (62, -46), (70, -36), (60, -32)))
    pfl = ell(56, -2, 18, 6, ERDE) + linie("M56 -3V-24", "#8FD36A", 5) + blatt(56, -22, 22, 9, -150, "#8FD36A", "#5AAE4A") + blatt(56, -20, 22, 9, -30, "#8FD36A", "#5AAE4A")
    o += auf(pfl + kind, 4, 4)
    # Blumen und ein Schmetterling
    for a, f in ((-82, ROT_H), (-45, GELB), (64, "#FFFDF6"), (103, ROT_H)): o += auf("".join(linie(f"M{x} 0V-{y}", "#3E8F4E", 3) + kreis(x, -y, 6, f) + kreis(x, -y, 2.2, GELB_D) for x, y in ((-6, 15), (7, 21))), a, 4)
    o += g(ell(-10, -5, 11, 14, "#FF9D4D", -30) + ell(10, -5, 11, 14, ORANGE, 30) + ell(-7, 10, 7, 9, GELB, 30) + ell(7, 10, 7, 9, GELB_D, -30) + rect(-2, -12, 4, 26, DUNKEL, 2), 300, 120, 1, -18)
    return o

# ---------- 5 Schulrecht und Kinderschutz ----------
def _rollikind(x, y, s):
    """Kind im Rollstuhl, (x, y) = Boden Mitte"""
    o = rect(-48, -132, 96, 86, NACHT_D, 14)
    o += g(mensch(0, 0, 1, 1, "rot", "lang", (TUERKIS, TUERKIS_D), ((-76, -28, -48, 12), (76, -28, 48, 12)), "lacht", -.3), 0, -82, .86)
    o += pfad("M-44 -76H44L38 -46H-38Z", NACHT) + rect(-34, -56, 30, 44, NACHT, 10) + rect(4, -56, 30, 44, "#2F4A8C", 10) + rect(-38, -16, 36, 14, ROT, 7) + rect(2, -16, 36, 14, ROT_D, 7) + rect(-42, -3, 84, 6, "#8794A3", 3)
    for px in (-62, 62): o += g(ell(0, -46, 15, 46, DUNKEL) + ell(0, -46, 8, 36, "#8794A3") + ell(0, -46, 4, 8, "#D5DEE8"), px, 0)
    o += kreis(-46, -70, 11, HAUT[1][0]) + kreis(46, -70, 11, HAUT[1][1]) + kreis(-30, 2, 8, DUNKEL) + kreis(30, 2, 8, DUNKEL)
    return g(o, x, y, s)

@bild("did-schulrecht", (125, 0, 620, 540))
def schulrecht():
    o = vl("#7E86B8", "#C9B8E8")
    for x, y, s in ((90, 60, 1.6), (850, 80, 1.8), (930, 30, 1.2), (30, 130, 1.0)): o += wolke(x, y, s, "#6C719F", .85)
    o += pfad("M0 420C160 390 300 415 480 400S800 395 960 415V540H0Z", "#8B7FB5") + rect(0, 462, B, 78, "#5F5688") + rect(0, 462, B, 9, "#7A70A6")
    # Regen nur außerhalb des Schirms
    z = random.Random(7); tr = ""
    for i in range(230):
        x, y = z.randint(-20, 980), z.randint(0, 450)
        if 120 < x < 770 and y > 70: continue
        tr += f"M{x} {y}l-6 {z.randint(18, 30)}"
    o += linie(tr, "#E8F0FF", 3.5, 'opacity=".8"')
    o += pfad("M140 190L730 190L770 470H100Z", "#EBDFFF", 'opacity=".3"') + schein(430, 320, 280, "#FFF0D0", .5) + ell(430, 500, 310, 34, "#A598C8")
    for x, a in ((76, 46), (840, 60), (915, 34), (30, 22), (760, 26)): o += ell(x, 515, a, a*.14, "#A3C4FB", 0, 'opacity=".55"') + linie(f"M{x-12} 505l-8 -12M{x+12} 505l8 -12M{x} 503v-15", "#E8F0FF", 3)
    # Stock hinter den Kindern
    o += linie("M486 40L676 418", "#3A4350", 13) + linie("M483 42L672 416", "#8794A3", 4)
    # drei Kinder, trocken und zufrieden
    o += schatten(294, 508, 80, 11, DUNKEL, .28) + schatten(420, 512, 92, 12, DUNKEL, .28) + schatten(546, 506, 66, 10, DUNKEL, .28)
    o += mensch(288, 364, .84, 2, "schwarz", "kopftuch", (GELB, GELB_D), ((-76, -28, -70, 26), (76, -20, 46, -4)), "lacht", .6, hose=(NACHT, NACHT_D), tuch=(LILA, LILA_D), neig=4)
    o += mensch(548, 364, .82, 4, "schwarz", "locken", (GRUEN, GRUEN_D), ((-78, -24, -60, 22), (76, -28, 70, 26)), "lacht", -.6, hose=(BRAUN, BRAUN_D), brille=GELB, neig=-4)
    o += _rollikind(416, 508, 1.02)
    # Schirm: rot, acht Bahnen
    sp = (470, 30); unten = [(152, 196), (232, 176), (336, 190), (470, 180), (604, 190), (708, 176), (788, 196)]
    rand = f"M152 196C162 96 300 30 470 30S778 96 788 196"
    for (x1, y1), (x0, y0) in zip(unten[::-1], unten[::-1][1:]): rand += f"Q{(x0+x1)/2} {min(y0, y1)-34} {x0} {y0}"
    form = pfad(rand+"Z", ROT)
    bahn = "".join(pfad(f"M470 30C{r_((470+x0)/2+(x0-470)*.3)} 62 {x0} 116 {x0} {y0}L{x1} {y1+30}C{x1} 116 {r_((470+x1)/2+(x1-470)*.3)} 62 470 30Z", f) for (x0, y0), (x1, y1), f in zip(unten, unten[1:], (ROT_H, ROT, ROT_H, ROT, ROT_D, "#A83224")))
    schirm = form + in_form(form, bahn + linie("M190 158C214 100 290 58 380 44", "#FFD0C4", 9, 'opacity=".8"'))
    schirm += rect(464, 14, 12, 22, "#3A4350", 5) + "".join(kreis(x, y+1, 6, "#3A4350") for x, y in unten)
    o += g(schirm, -30, 0)
    o += "".join(pfad(f"M{x-30} {y}q10 15 0 19q-10 -4 0 -19Z", "#E8F0FF") for x, y in ((152, 204), (150, 250), (788, 204), (790, 262), (232, 184), (708, 184)))
    # die Hand eines Erwachsenen hält den Griff
    h, hd = HAUT[0]
    o += linie("M674 416L682 436C690 464 728 460 724 434", "#A5672F", 17)
    o += linie("M716 418L806 446", h, 42) + linie("M796 444L1000 510", BLAU_D, 70) + linie("M810 434L1000 496", BLAU, 32) + linie("M790 442L808 448", CREME, 72)
    o += g(rect(-30, -34, 62, 68, h, 24) + "".join(rect(-40, -33+i*17, 46, 15.5, h if i < 3 else hd, 7.7) for i in range(4)) + linie("M16 -30C-6 -40 -26 -36 -34 -26", hd, 17) + linie("M15 -33C-6 -43 -24 -39 -31 -30", h, 14), 674, 390, 1, 17)
    # Gesetzbuch mit goldenem Paragrafen, obendrauf eine Schnecke
    vor = o; o = ""
    o += schatten(130, 512, 100, 13, DUNKEL, .35)
    o += poly(((194, 270), (222, 286), (222, 496), (194, 508)), CREME) + "".join(linie(f"M{198+i*7} {282+i*4}V{500-i*3}", "#D9C8AB", 2) for i in range(4)) + poly(((194, 508), (222, 496), (232, 500), (202, 514)), TIEF)
    o += rect(58, 262, 142, 250, "#5B3F96", 9) + rect(58, 262, 26, 250, "#3F2A73", 9) + rect(84, 280, 100, 214, "none", 6, f'stroke="{GELB}" stroke-width="5"') + rect(58, 296, 26, 9, GELB) + rect(58, 464, 26, 9, GELB)
    o += wort("§", 135, 428, 130, GELB_D) + wort("§", 132, 424, 130, "#FFD873")
    o += poly(((58, 262), (84, 250), (222, 260), (200, 270), (200, 262)), "#7656B8")
    o += g(pfad("M-30 0C-34 -12 -20 -15 -12 -11H24C30 -12 30 -28 28 -34C42 -34 46 -4 30 0Z", "#F1C88F") + linie("M30 -32L27 -46M37 -31L43 -43", "#F1C88F", 3.5) + kreis(27, -47, 3, DUNKEL) + kreis(43, -44, 3, DUNKEL) + kreis(-4, -23, 19, ORANGE) + linie("M-4 -23C2 -29 9 -19 2 -13C-8 -6 -18 -18 -10 -30C-2 -40 15 -35 14 -20", ORANGE_D, 4), 132, 256, .95)
    return vor + g(o, 92, 118, .76)

# ---------- 6 Elternarbeit ----------
def _unterarm(ex, ey, hx, hy, haut, f, fd, sx, sy):
    """Unterarm liegt auf dem Tisch: Ärmel ab Ellbogen, Hand mit Daumen"""
    h, hd = HAUT[haut]; a = math.degrees(math.atan2(hy-ey, hx-ex)); mx, my = ex+(hx-ex)*.72, ey+(hy-ey)*.72
    o = linie(f"M{ex+6} {ey+12}L{hx+6} {hy+10}", DUNKEL, 24, 'opacity=".16"') + linie(f"M{r_(mx)} {r_(my)}L{hx} {hy}", h, 21)
    fing = pfad("M-12 -12C4 -16 22 -12 24 -3C25 3 20 6 14 6C20 10 17 15 8 15C-2 16 -12 12 -12 12Z", h) + linie("M5 3H16M2 9H11", hd, 2.6) + linie("M-6 -10Q4 -20 12 -16", h, 9)
    o += g(fing if -90 < a < 90 else f'<g transform="scale(1 -1)">{fing}</g>', hx, hy, 1.1, a)
    return o + linie(f"M{sx} {sy}L{ex} {ey}L{r_(mx)} {r_(my)}", f, 34) + linie(f"M{ex} {ey+8}L{r_(mx)} {r_(my+8)}", fd, 13)

@bild("did-elternarbeit", (160, -60, 640, 600))
def elternarbeit():
    o = rect(0, -80, B, H+80, "#F6A24E") + pfad("M0 -80H662L340 540H0Z", "#F9B565") + rect(0, 394, B, 146, "#B8602C") + rect(0, 386, B, 12, "#D97C38")
    # Abendfenster mit Vorhang
    o += rect(30, 56, 176, 214, CREME, 8) + in_form(rect(42, 68, 152, 190, "#000"), vl("#4A5AA8", "#F29A78", 42, 68, 152, 190) + kreis(160, 108, 17, "#FFF0C0") + kreis(72, 100, 3, "#FFF") + kreis(112, 128, 2.5, "#FFF") + poly(((42, 258), (42, 214), (80, 188), (118, 214), (118, 200), (158, 200), (158, 228), (194, 220), (194, 258)), "#3B3A70") + rect(70, 222, 12, 14, GELB) + rect(132, 214, 10, 12, GELB))
    o += rect(114, 68, 8, 190, CREME) + rect(42, 158, 152, 8, CREME) + rect(20, 268, 196, 14, "#E8CFA0", 5)
    o += pfad("M20 46H74C70 130 56 200 24 286Z", ROT) + pfad("M44 46H58C50 140 40 220 30 270Z", ROT_D) + rect(14, 40, 208, 9, BRAUN_D, 4)
    # Regal mit Büchern, Pflanze, Globus
    o += rect(742, 150, 210, 13, HOLZ_D, 4) + rect(742, 264, 210, 13, HOLZ_D, 4) + buecher(756, 150, ((24, 88, TUERKIS, TUERKIS_D), (30, 100, CREME, SAND), (22, 78, ROT, ROT_D), (28, 92, NACHT, NACHT_D))) + buecher(850, 264, ((22, 80, GRUEN, GRUEN_D), (26, 94, LILA_H, LILA), (22, 74, GELB, GELB_D)))
    o += poly(((892, 124), (932, 124), (926, 150), (898, 150)), CREME) + "".join(blatt(912, 126, 46, 13, w, GRUEN, GRUEN_D) for w in (-158, -122, -90, -56, -20))
    o += kreis(792, 222, 30, BLAU) + pfad("M775 200q20 -8 24 8t-10 14q-4 14 -12 8t-10 -14Z", GRUEN) + rect(788, 252, 8, 10, BRAUN_D) + rect(774, 259, 36, 6, BRAUN_D, 3)
    # Lampe
    o += schein(480, 150, 320, "#FFE7A0", .6)
    d, v = verlauf([(0, "#FFF0B8", .3), (1, "#FFF0B8", 0)]); o += d + pfad("M438 92H522L720 400H240Z", v)
    o += rect(477, -80, 6, 130, BRAUN_D) + pfad("M424 92C428 36 532 36 536 92Z", TUERKIS) + pfad("M500 50C526 58 535 74 536 92H508C512 74 508 60 500 50Z", TUERKIS_D) + ell(480, 93, 42, 8, "#FFF6D0")
    # drei am Tisch: zwei Väter, die Lehrerin in der Mitte
    weg = ((-60, -20, -30, 40), (60, -20, 30, 40))
    o += "".join(rect(x-84, 268, 168, 190, BRAUN, 44) + rect(x-66, 286, 132, 180, BRAUN_D, 32) for x in (246, 480, 714))
    v1 = mensch(0, 0, 1, 1, "braun", "kurz", (GRUEN, GRUEN_D), weg, "lacht", .9, kind=False, brille=NACHT, neig=4)
    bart = g(pfad("M-42 12C-40 44 -20 58 0 58C20 58 40 44 42 12C36 26 28 20 16 18C8 16 -8 16 -16 18C-28 20 -36 26 -42 12Z", HAAR["braun"][0]) + pfad("M-13 29H19C16 43 -10 43 -13 29Z", "#7A2A2E") + pfad("M-10 29H16V33H-10Z", "#FFFDF6"), 0, -146, .88, 4)
    o += g(v1 + bart, 246, 408, 1.08) + g(mensch(0, 0, 1, 3, "schwarz", "kurz", (BLAU, BLAU_D), weg, "lacht", -.9, kind=False, neig=-4), 714, 408, 1.08)
    o += g(mensch(0, 0, 1, 0, "braun", "bob", ("#7E57B8", "#5F3F93"), weg, "lacht", -.45, kind=False, neig=-3, brille=ROT_D), 480, 392, 1.02)
    # runder Tisch
    o += ell(480, 532, 250, 26, DUNKEL, 0, 'opacity=".25"') + rect(446, 450, 68, 82, BRAUN) + rect(484, 450, 30, 82, BRAUN_D) + ell(480, 532, 130, 14, BRAUN_D)
    o += ell(480, 434, 380, 88, BRAUN) + ell(480, 420, 380, 88, "#D29255") + ell(470, 413, 340, 72, "#E0A568") + in_form(ell(470, 413, 340, 72, "#000"), schein(480, 420, 210, "#FFE7A0", .5))
    # Kinderzeichnung mit Haus und Sonne
    z = rect(-76, -52, 152, 104, "#FFFDF6", 4) + rect(-76, 30, 152, 22, "#A8D870") + rect(-44, -4, 54, 40, ROT) + poly(((-52, -2), (-17, -36), (18, -2)), BRAUN) + rect(-34, 12, 14, 24, GELB_D) + rect(-12, 6, 14, 13, BLAU_H) + kreis(46, -28, 13, "#FFC31F") + "".join(linie(f"M{r_(46+cos(a)*18)} {r_(-28+sin(a)*18)}L{r_(46+cos(a)*26)} {r_(-28+sin(a)*26)}", "#FFC31F", 4) for a in [i*pi/4 for i in range(8)]) + linie("M38 32V14", BRAUN, 4) + kreis(38, 8, 11, GRUEN)
    o += f'<g transform="matrix(1.08 -.04 -.12 .76 484 452)">{rect(-70, -44, 152, 104, DUNKEL, 4, klar(DUNKEL, .18))}{z}</g>'
    o += g(rect(-16, -5, 44, 9, GELB, 4) + poly(((28, -5), (40, 0), (28, 4)), HOLZ_H), 576, 488, 1, -18) + g(rect(-16, -5, 40, 9, BLAU, 4) + poly(((24, -5), (36, 0), (24, 4)), HOLZ_H), 570, 502, 1, -6)
    # Lernmappe und Tassen
    o += f'<g transform="matrix(1 .12 -.2 .7 286 462)">{rect(-58, -42, 128, 96, DUNKEL, 8, klar(DUNKEL, .18))}{rect(-66, -50, 128, 96, TUERKIS, 8)}{rect(-66, -50, 18, 96, TUERKIS_D, 8)}{rect(-30, -30, 74, 36, CREME, 5)}{kreis(-12, -12, 9, GELB)}{rect(4, -18, 30, 5, TUERKIS_D, 2)}{rect(4, -7, 22, 5, TUERKIS_D, 2)}</g>'
    def tasse(x, y, f, fd, s=1): return g(ell(10, 34, 36, 9, DUNKEL, 0, 'opacity=".2"') + linie("M22 -2C46 -4 44 26 20 24", fd, 8) + pfad("M-26 -12H26L22 28C20 38 -20 38 -22 28Z", f) + pfad("M8 -12H26L22 28C20 34 14 36 8 36Z", fd) + ell(0, -12, 26, 8, CREME) + ell(0, -11, 21, 5.5, "#8A5030") + linie("M-6 -26C-16 -38 4 -44 -4 -58M10 -28C2 -38 18 -46 10 -54", "#FFFFFF", 4, 'opacity=".65"'), x, y, s)
    o += tasse(662, 450, ROT, ROT_D) + tasse(362, 398, CREME, SAND, .86) + tasse(590, 388, GELB, GELB_D, .82)
    # Hände auf dem Tisch
    o += _unterarm(184, 378, 248, 408, 1, GRUEN, GRUEN_D, 183, 344) + _unterarm(322, 368, 290, 412, 1, GRUEN, GRUEN_D, 309, 344)
    o += _unterarm(776, 378, 712, 410, 3, BLAU, BLAU_D, 777, 344) + _unterarm(636, 364, 662, 396, 3, BLAU, BLAU_D, 651, 344)
    o += _unterarm(420, 350, 442, 384, 0, "#7E57B8", "#5F3F93", 423, 330) + _unterarm(542, 350, 518, 384, 0, "#7E57B8", "#5F3F93", 537, 330)
    return o

# ---------- 7 Begabung ----------
def _himmel(ra, dec):
    """Sternort (Stunden, Grad) auf das Bild: Großer Wagen, Rektaszension wächst nach links"""
    a0, d0 = math.radians(12.35*15), math.radians(55.8); a, d = math.radians(ra*15), math.radians(dec)
    c = sin(d0)*sin(d) + cos(d0)*cos(d)*cos(a-a0)
    xi, eta = cos(d)*sin(a-a0)/c, (cos(d0)*sin(d) - sin(d0)*cos(d)*cos(a-a0))/c
    k, w = 500, math.radians(-9); x, y = -xi*k, -eta*k
    return 350 + x*cos(w) - y*sin(w), 108 + x*sin(w) + y*cos(w)
WAGEN = {"Dubhe": (11.062, 61.75), "Merak": (11.031, 56.38), "Phecda": (11.897, 53.69), "Megrez": (12.257, 57.03), "Alioth": (12.900, 55.96), "Mizar": (13.399, 54.93), "Alkaid": (13.792, 49.31)}

@bild("did-begabung", (224, -40, 590, 580))
def begabung():
    o = rect(0, -60, B, 62, "#131C47") + vl("#131C47", "#5B3F96") + schein(480, 520, 460, "#B06FC0", .55) + schein(770, 130, 230, "#C9B0FF", .35)
    o += sterne(70, 390, 23, "#E8E0FF") + linie("M70 250L150 214", "#FFFFFF", 2.5, 'opacity=".55"') + kreis(150, 214, 4, "#FFF")
    # Großer Wagen
    p = {n: _himmel(*v) for n, v in WAGEN.items()}
    o += linie("M" + "L".join(f"{r_(p[n][0])} {r_(p[n][1])}" for n in ("Alkaid", "Mizar", "Alioth", "Megrez", "Dubhe", "Merak", "Phecda", "Megrez")), "#BFD2FF", 3.5, 'opacity=".75"')
    for n, (x, y) in p.items(): o += schein(x, y, 24, "#FFF3C4", .7) + kreis(x, y, 5 if n == "Megrez" else 7.5, "#FFF6D8")
    # Ringplanet: Ring hinten, Kugel, Ring vorn
    vor = o; o = ""
    ring = lambda teil: f'<g transform="translate(776 122) rotate(-18)">' + "".join(f'<path d="M{-a} 0A{a} {b} 0 0 {teil} {a} 0" fill="none" stroke="{f}" stroke-width="{w}"/>' for a, b, w, f in ((112, 33, 9, "#FFE3A3"), (98, 28, 12, "#E2A45E"), (84, 23, 4, "#F6D7B3"))) + "</g>"
    ku = kreis(776, 122, 58, "#F9BC3C")
    o += ring(1) + ku + in_form(ku, g("".join(rect(-70, y, 140, h, f) for y, h, f in ((-38, 12, "#FFE3A3"), (-12, 9, "#E29A1E"), (8, 14, "#FFD25E"), (32, 10, "#DD6C17"))), 776, 122, 1, -18) + ell(818, 150, 56, 76, "#7A3A50", -30, 'opacity=".3"') + ell(752, 96, 20, 12, "#FFF3C4", -35, 'opacity=".6"')) + ring(0)
    o = vor + g(o, 72, 24, .82)
    # kleine Stadt
    z = random.Random(4); o += pfad("M0 470C200 430 360 480 520 462S820 430 960 456V540H0Z", "#2E2463")
    x = -6
    while x < 960:
        w, h = z.randint(40, 68), z.randint(34, 82); y = 540 - h; o += rect(x, y, w, h, "#1F1A4A")
        if z.random() < .65: o += poly(((x-4, y+1), (x+w/2, y-z.randint(18, 30)), (x+w+4, y+1)), "#171338")
        for i in range(x+9, x+w-12, 18):
            for j in range(y+10, 530, 22):
                if z.random() < .42: o += rect(i, j, 8, 10, "#FFD25E", 2)
        x += w + 4
    o += rect(232, 422, 22, 80, "#1F1A4A") + poly(((228, 424), (243, 386), (258, 424)), "#171338") + kreis(243, 440, 7, "#FFE3A3")
    # hoher, leicht schiefer Bücherstapel
    o += schatten(505, 534, 150, 14, "#0C0A26", .45)
    y = 540
    for dx, w, h, f, fd, w_ in ((2, 214, 38, ROT, ROT_D, 0), (-12, 188, 32, TUERKIS, TUERKIS_D, -1.5), (10, 200, 36, GELB, GELB_D, 1.5), (-6, 166, 28, "#8FD3AE", GRUEN, -2), (16, 188, 34, BLAU, BLAU_D, 1), (2, 154, 30, CREME, SAND, -1), (26, 174, 32, LILA_H, LILA, 2), (14, 152, 28, ORANGE, ORANGE_D, -1.5), (34, 168, 30, ROT_H, ROT, 1.5)):
        y -= h - 1
        b = rect(-w/2, -h/2, w, h, f, 5) + rect(-w/2, h*.18, w, h*.32, fd, 3)
        if f in (TUERKIS, "#8FD3AE", CREME, ORANGE): b += rect(w/2-14, -h/2+4, 11, h-8, "#FFF9EA", 2) + linie(f"M{w/2-13} -3H{w/2-5}M{w/2-13} 4H{w/2-5}", "#D9C8AB", 1.6)
        else: b += rect(-w/2+22, -h/2, 9, h, GELB_H if f != GELB else CREME) + rect(w/2-34, -h/2, 9, h, GELB_H if f != GELB else CREME)
        o += g(b, 492+dx+(540-y)*.11, y+h/2, 1, w_+2)
    # das Kind von der Seite, Fernrohr zum Planeten. Füße auf dem obersten Buch
    top = y; h_, hd = HAUT[2]; k, kd = HAAR["schwarz"]
    kind = linie("M-14 -76L-28 -40L-26 -6", NACHT_D, 24) + ell(-18, -4, 21, 9, ROT_D) + linie("M0 -76L14 -42L18 -8", "#3B5FB8", 25) + ell(27, -5, 22, 10, ROT) + rect(7, 0, 42, 6, CREME, 3)
    kind += pfad("M-34 -76C-36 -112 -24 -146 0 -150C24 -148 30 -112 22 -74Z", GELB) + pfad("M-34 -76C-36 -112 -24 -144 -6 -149C-20 -130 -20 -100 -16 -75Z", GELB_D)
    kind += pfad("M-14 -146C-44 -140 -58 -112 -72 -88C-52 -92 -38 -98 -28 -108Z", ROT) + linie("M-16 -148Q0 -138 16 -146", ROT, 13)
    kopf = kreis(0, 0, 32, h_) + pfad("M26 -4Q42 6 28 13Z", h_) + pfad("M-33 6C-44 -28 -18 -44 8 -41C28 -38 36 -22 34 -14C20 -16 8 -22 4 -28C-2 -10 -8 6 -16 20C-24 18 -30 14 -33 6Z", k) + kreis(-34, -16, 15, k) + kreis(-38, 4, 10, kd) + kreis(-6, 8, 7.5, hd) + linie("M15 -4q6 -4 11 0", "#2A2230", 4) + linie("M14 -13q7 -5 14 -2", kd, 3.5) + linie("M15 21q8 3 14 -3", "#7A2A2E", 3.5) + ell(14, 12, 7, 4.5, "#F0806A", 0, 'opacity=".55"')
    kind += g(kopf, 0, -178, 1, -16)
    rohr = rect(0, -9, 46, 18, "#C9972F", 4) + rect(44, -13, 58, 26, GELB, 4) + rect(100, -18, 56, 36, ROT, 5) + rect(100, 4, 56, 14, ROT_D, 4) + rect(44, 3, 58, 10, GELB_D, 3) + rect(150, -21, 16, 42, "#FFD873", 5) + rect(-7, -12, 12, 24, DUNKEL, 4) + rect(50, -9, 46, 5, GELB_H, 2)
    kind += linie("M-6 -132L14 -108L54 -186", GELB_D, 19) + g(rohr, 27, -177, 1, -30) + kreis(56, -190, 10, hd)
    kind += linie("M8 -134L44 -122L86 -200", GELB, 20) + kreis(89, -207, 10.5, h_) + linie("M84 -212q8 -6 14 0", h_, 6)
    o += g(kind, 516, top+1, .98)
    o += schein(750, 34, 30, "#FFF3C4", .6)
    # eine kleine Eule sitzt auf einem eigenen Büchlein
    o += schatten(372, 537, 52, 7, "#0C0A26", .45) + rect(328, 512, 84, 26, TUERKIS, 4) + rect(328, 526, 84, 12, TUERKIS_D, 3) + rect(398, 516, 11, 18, "#FFF9EA", 2)
    o += g(ell(0, 0, 20, 25, "#A9764E") + ell(0, 7, 13, 15, "#F1C88F") + poly(((-18, -16), (-17, -34), (-5, -22)), "#8A5A3C") + poly(((18, -16), (17, -34), (5, -22)), "#8A5A3C") + kreis(-8, -9, 9, CREME) + kreis(8, -9, 9, CREME) + kreis(-8, -9, 4, DUNKEL) + kreis(8, -9, 4, DUNKEL) + poly(((-4, -2), (4, -2), (0, 6)), GELB) + linie("M-7 25v3M7 25v3", GELB_D, 5), 368, 484, 1)
    return o
