"""Mathe-Bilder (Fassung 2). Wird von bilder_v2.py eingebunden."""
import itertools
import math
from kit2 import *  # noqa
from bilder_v2 import bild, ROT, BLAU, GRUEN, GELB, LILA, ORANGE, TUERKIS, kind

TXT = "#1e2633"


# ------------------------------------------------------------ Helfer
def wuerfel_oblique(X, Y, a, f, dx=None, dy=None):
    dx = a * .42 if dx is None else dx
    dy = -a * .42 if dy is None else dy
    front = f"M{X} {Y} L{X + a} {Y} L{X + a} {Y - a} L{X} {Y - a} Z"
    top = f"M{X} {Y - a} L{X + a} {Y - a} L{X + a + dx} {Y - a + dy} L{X + dx} {Y - a + dy} Z"
    right = f"M{X + a} {Y} L{X + a + dx} {Y + dy} L{X + a + dx} {Y - a + dy} L{X + a} {Y - a} Z"
    sw = 2.2
    return P(front, f, INK, sw) + P(top, hell(f, .35), INK, sw) + P(right, dunkel(f, .18), INK, sw)


def gebaeude(ox, oy, a, plan, f=GELB):
    """plan: Liste von Reihen, erste Reihe = hinten. Zahlen = Turmhöhe."""
    o = ""
    rows = len(plan)
    for b in range(rows - 1, -1, -1):          # b=0 vorne
        reihe = plan[rows - 1 - b]
        for k in range(max(max(r) for r in plan)):
            for c, h in enumerate(reihe):
                if k < h:
                    o += wuerfel_oblique(ox + c * a + b * a * .42, oy - k * a - b * a * .42, a, f)
    return o


def zelle(x, y, w, h, f="#ffffff", sw=2):
    return R(x, y, w, h, f, 0, INK, sw)


def ziffer(t, x, y, size=22, f=TXT, weight=800):
    return T(t, x, y, size, f, "middle", weight)


def plaettchen(x, y, r, f):
    return kreis(x, y, r, f, dunkel(f, .2), hl=True, sw=1.8)


def kaestchen(x, y, w, h, n=None, f="#dbe8fb"):
    """Karopapier-Hintergrund."""
    o = R(x, y, w, h, "#ffffff", 0, None)
    s = 12
    for i in range(int(w / s) + 1):
        o += L(x + i * s, y, x + i * s, y + h, f, 1)
    for j in range(int(h / s) + 1):
        o += L(x, y + j * s, x + w, y + j * s, f, 1)
    return o


# ------------------------------------------------------------ Bilder
@bild("mathe/brueche", 240, 160)
def brueche():
    o = schatten(74, 140, 56, 5)
    for i, f in enumerate([GELB, GELB, GELB, ORANGE]):
        a0, a1 = math.radians(-90 + i * 90), math.radians(i * 90)
        d = f"M70 78 L{70 + 54 * math.cos(a0)} {78 + 54 * math.sin(a0)} A54 54 0 0 1 {70 + 54 * math.cos(a1)} {78 + 54 * math.sin(a1)} Z"
        o += P(d, f if i == 3 else "#fdf3cf", INK, 2.4)
    o += C(70, 78, 54, "none", INK, 2.8)
    o += T("1", 170, 58, 28, ORANGE, "middle", 800) + L(156, 66, 184, 66, ORANGE, 3) + T("4", 170, 94, 28, ORANGE, "middle", 800)
    o += T("= 0,25", 196, 132, 20, TXT, "middle", 800)
    return o


@bild("mathe/diagramm", 240, 160)
def diagramm():
    o = ""
    werte = [(BLAU, 52), (ROT, 92), (GELB, 36), (GRUEN, 74)]
    for j in range(5):
        y = 136 - j * 25
        o += L(44, y, 218, y, "#e5e7eb", 1.4)
        o += T(str(j * 2), 36, y + 4, 11, "#6b7280", "end", 700)
    for i, (f, h) in enumerate(werte):
        x = 58 + i * 40
        o += form(d_rr(x, 136 - h, 28, h, 3), f, dunkel(f, .16), dx=-2.5, dy=0, sw=2.2)
    o += L(44, 20, 44, 136, INK, 2.6) + L(44, 136, 220, 136, INK, 2.6)
    return o


@bild("mathe/einmaleins", 240, 160)
def einmaleins():
    o = form(d_rr(22, 38, 104, 70, 12), "#ffffff", "#eef2f7", dx=-2, dy=-2, sw=2.4)
    for r in range(3):
        for c in range(5):
            o += plaettchen(38 + c * 18, 54 + r * 19, 7, BLAU)
    o += T("3 · 5 = 15", 182, 81, 20, TXT, "middle", 800)
    o += T("3 Reihen mit je 5", 74, 132, 12, "#6b7280", "middle", 700)
    return o


def figur(art, x, y, s, f):
    if art == "Quadrat":
        d = d_rr(x - 26 * s, y - 26 * s, 52 * s, 52 * s, 0)
    elif art == "Rechteck":
        d = d_rr(x - 38 * s, y - 20 * s, 76 * s, 40 * s, 0)
    elif art == "Dreieck":
        d = f"M{x} {y - 30 * s} L{x + 32 * s} {y + 24 * s} L{x - 32 * s} {y + 24 * s} Z"
    elif art == "Kreis":
        d = d_kreis(x, y, 28 * s)
    elif art == "Parallelogramm":
        d = f"M{x - 26 * s} {y - 22 * s} L{x + 40 * s} {y - 22 * s} L{x + 26 * s} {y + 22 * s} L{x - 40 * s} {y + 22 * s} Z"
    elif art == "Trapez":
        d = f"M{x - 20 * s} {y - 22 * s} L{x + 20 * s} {y - 22 * s} L{x + 40 * s} {y + 22 * s} L{x - 40 * s} {y + 22 * s} Z"
    elif art == "Raute":
        d = f"M{x} {y - 32 * s} L{x + 24 * s} {y} L{x} {y + 32 * s} L{x - 24 * s} {y} Z"
    elif art == "Drachenviereck":
        d = f"M{x} {y - 30 * s} L{x + 24 * s} {y - 8 * s} L{x} {y + 34 * s} L{x - 24 * s} {y - 8 * s} Z"
    return form(d, f, dunkel(f, .14), dx=-3 * s, dy=-3 * s, sw=2.4)


@bild("mathe/figuren", 240, 160)
def figuren():
    o = schatten(120, 148, 100, 5)
    o += figur("Quadrat", 54, 56, .9, BLAU) + figur("Kreis", 124, 56, 1.0, ROT) + figur("Dreieck", 192, 60, 1.0, GELB)
    o += figur("Rechteck", 120, 120, 1.15, GRUEN)
    return o


@bild("mathe/figuren-uebersicht", 560, 380)
def figuren_uebersicht():
    o = ""
    arten = [("Quadrat", BLAU), ("Rechteck", GELB), ("Dreieck", GRUEN), ("Kreis", ROT), ("Parallelogramm", LILA), ("Trapez", ORANGE)]
    for i, (n, f) in enumerate(arten):
        x, y = 100 + (i % 3) * 180, 110 + (i // 3) * 170
        o += figur(n, x, y - 10, 1.45, f)
        o += T(n, x, y + 70, 18, TXT, "middle", 800)
    return o


@bild("mathe/flaeche", 240, 160)
def flaeche():
    o = ""
    x0, y0, s = 26, 30, 18
    o += form(d_rr(x0, y0, 6 * s, 4 * s, 0), "#c9ecd3", sh=False, sw=0, st=None)
    for i in range(7):
        o += L(x0 + i * s, y0, x0 + i * s, y0 + 4 * s, "#6fbf82", 1.4)
    for j in range(5):
        o += L(x0, y0 + j * s, x0 + 6 * s, y0 + j * s, "#6fbf82", 1.4)
    o += R(x0, y0, 6 * s, 4 * s, "none", 0, ROT, 3.4)
    o += T("A = 24 Kästchen", 175, 62, 14, GRUEN, "start", 800) if False else ""
    o += T("A = 24", 158, 58, 18, "#17693f", "start", 800) + T("u = 20", 158, 90, 18, ROT, "start", 800)
    o += T("6 Kästchen", 80, 128, 12, "#6b7280", "middle", 700) + G(T("4 Kästchen", 0, 0, 12, "#6b7280", "middle", 700), 16, 66, 1, -90)
    return o


def schein(x, y, wert, f, s=1):
    o = form(d_rr(-46, -26, 92, 52, 6), f, dunkel(f, .12), dx=-2.5, dy=-2.5, sw=2.4,
             innen=R(-46, -26, 92, 9, dunkel(f, .08), 0, None) + C(24, 4, 13, hell(f, .35), dunkel(f, .25), 1.6)
             + "".join(C(-36 + i * 4, 18, .9, "#ffffff", None) for i in range(6)) if False else
             R(-46, -26, 92, 8, dunkel(f, .07), 0, None) + C(26, 5, 13, hell(f, .4), dunkel(f, .25), 1.6)
             + T("EURO", 26, 9, 8, dunkel(f, .45), "middle", 800))
    o += T(str(wert), -18, 13, 26, dunkel(f, .55), "middle", 800)
    return G(o, x, y, s)


def muenze(x, y, r, wert, art):
    gold, silber = "#e6c35c", "#cfd4da"
    if art == "2":      # 2 €: außen silber, innen gold
        o = kreis(x, y, r, silber, "#aab2bb", hl=False, sw=2.4) + kreis(x, y, r * .66, gold, "#c9a53e", hl=False, sw=1.8)
    elif art == "1":    # 1 €: außen gold, innen silber
        o = kreis(x, y, r, gold, "#c9a53e", hl=False, sw=2.4) + kreis(x, y, r * .66, silber, "#aab2bb", hl=False, sw=1.8)
    else:               # Cent (10, 20, 50): Nordisches Gold
        o = kreis(x, y, r, "#e2b44a", "#c49530", hl=False, sw=2.4)
    o += T(wert, x, y + r * .3, r * .78, "#5a4a1a", "middle", 800)
    return o


@bild("mathe/geld", 240, 160)
def geld():
    o = schatten(120, 150, 100, 5)
    o += schein(72, 54, 10, "#f2b2a6") + schein(92, 104, 20, "#9cc0f0")
    o += muenze(178, 56, 24, "2", "2") + muenze(196, 112, 21, "1", "1") + muenze(158, 132, 15, "50", "c")
    return o


@bild("mathe/hundertertafel", 240, 160)
def hundertertafel():
    o = ""
    s, x0, y0 = 13, 55, 14
    for r in range(10):
        for c in range(10):
            n = r * 10 + c + 1
            f = "#dbe8fb" if c == 6 else ("#fde3a0" if r == 4 else "#ffffff")
            if c == 6 and r == 4:
                f = "#2d6cdf"
            o += R(x0 + c * s, y0 + r * s, s, s, f, 0, "#94a3b8", 1)
    o += R(x0, y0, 10 * s, 10 * s, "none", 2, INK, 2.4)
    o += T("47", x0 + 6.5 * s, y0 + 4.5 * s + 3.5, 8.5, "#ffffff", "middle", 800)
    return o


def koerper_form(art, x, y, s, f):
    if art == "Würfel":
        return wuerfel_oblique(x - 26 * s, y + 26 * s, 52 * s, f)
    if art == "Quader":
        a = 52 * s
        X, Y = x - 40 * s, y + 22 * s
        w, h, dx, dy = 80 * s, 40 * s, 24 * s, -18 * s
        return (P(f"M{X} {Y} L{X + w} {Y} L{X + w} {Y - h} L{X} {Y - h} Z", f, INK, 2.2) + P(f"M{X} {Y - h} L{X + w} {Y - h} L{X + w + dx} {Y - h + dy} L{X + dx} {Y - h + dy} Z", hell(f, .35), INK, 2.2)
                + P(f"M{X + w} {Y} L{X + w + dx} {Y + dy} L{X + w + dx} {Y - h + dy} L{X + w} {Y - h} Z", dunkel(f, .18), INK, 2.2))
    if art == "Kugel":
        return kreis(x, y, 30 * s, f, dunkel(f, .2), hl=True, sw=2.4) + E(x, y + 2 * s, 30 * s, 8 * s, "none", dunkel(f, .25), 1.4, extra=' stroke-dasharray="3 3"')
    if art == "Zylinder":
        rx, ry, h = 26 * s, 9 * s, 56 * s
        d = f"M{x - rx} {y - h / 2} L{x - rx} {y + h / 2} A{rx} {ry} 0 0 0 {x + rx} {y + h / 2} L{x + rx} {y - h / 2} Z"
        return form(d, f, dunkel(f, .18), dx=-6 * s, dy=0, sw=2.4) + E(x, y - h / 2, rx, ry, hell(f, .35), INK, 2.4)
    if art == "Kegel":
        rx, ry, h = 28 * s, 9 * s, 62 * s
        d = f"M{x} {y - h / 2 - 4 * s} L{x + rx} {y + h / 2} A{rx} {ry} 0 0 1 {x - rx} {y + h / 2} Z"
        return form(d, f, dunkel(f, .18), dx=-5 * s, dy=0, sw=2.4) + P(f"M{x - rx} {y + h / 2} A{rx} {ry} 0 0 1 {x + rx} {y + h / 2}", "none", dunkel(f, .3), 1.4, ' stroke-dasharray="3 3"')
    if art == "Pyramide":
        A_, B_, C_, D_, S_ = (x - 34 * s, y + 26 * s), (x + 18 * s, y + 26 * s), (x + 36 * s, y + 10 * s), (x - 16 * s, y + 10 * s), (x + 2 * s, y - 34 * s)
        def pp(*pts):
            return "M" + " L".join(f"{f2(a)} {f2(b)}" for a, b in pts) + " Z"
        return (P(pp(A_, B_, S_), f, INK, 2.2) + P(pp(B_, C_, S_), dunkel(f, .18), INK, 2.2)
                + P(f"M{f2(A_[0])} {f2(A_[1])} L{f2(D_[0])} {f2(D_[1])} L{f2(C_[0])} {f2(C_[1])} M{f2(D_[0])} {f2(D_[1])} L{f2(S_[0])} {f2(S_[1])}", "none", dunkel(f, .3), 1.4, ' stroke-dasharray="3 3"'))
    return ""


@bild("mathe/koerper")
def koerper():
    o = schatten(150, 178, 124, 6)
    o += koerper_form("Würfel", 68, 128, 1.15, BLAU) + koerper_form("Kugel", 152, 140, 1.15, ROT) + koerper_form("Zylinder", 236, 130, 1.15, GRUEN)
    return o


@bild("mathe/koerper-uebersicht", 600, 390)
def koerper_uebersicht():
    o = ""
    arten = [("Würfel", BLAU), ("Quader", GELB), ("Kugel", ROT), ("Zylinder", GRUEN), ("Kegel", LILA), ("Pyramide", ORANGE)]
    for i, (n, f) in enumerate(arten):
        x, y = 100 + (i % 3) * 200, 104 + (i // 3) * 178
        o += koerper_form(n, x, y, 1.35, f)
        o += T(n, x, y + 76, 18, TXT, "middle", 800)
    return o


@bild("mathe/kombinatorik")
def kombinatorik():
    o = schatten(150, 140, 136, 5)
    shirts, hosen = [ROT, GELB, GRUEN], ["#2b3d66", "#9a6b4a"]
    i = 0
    for sh in shirts:
        for ho in hosen:
            o += kind(30 + i * 48, 140, .62, haut=[0, 1, 2, 3, 1, 0][i], haar=["braun", "blond", "schwarz", "schwarz", "rot", "hellbraun"][i],
                      frisur=["kurz", "zoepfe", "locken", "lang", "kurz", "stoppel"][i], shirt=sh, hose=ho)
            i += 1
    o += T("3 · 2 = 6", 150, 176, 22, TXT, "middle", 800) + T("3 Shirts · 2 Hosen", 150, 196, 12, "#6b7280", "middle", 700)
    return o


@bild("mathe/laengen", 240, 160)
def laengen():
    o = schatten(120, 112, 104, 5)
    o += form(d_rr(14, 64, 212, 40, 5), "#f6c445", "#d9a21b", dx=0, dy=-3, sw=2.6)
    for i in range(41):
        x = 24 + i * 4.8
        h = 14 if i % 10 == 0 else (10 if i % 5 == 0 else 6)
        o += L(x, 64, x, 64 + h, INK, 1.4 if i % 5 else 2)
        if i % 10 == 0:
            o += T(str(i // 10), x, 96, 12, TXT, "middle", 800)
    o += T("cm", 212, 96, 10, TXT, "middle", 800)
    o += G(stift_kurz(), 24, 44)
    o += T("Längen messen", 120, 140, 14, "#6b7280", "middle", 700) if False else ""
    return o


def stift_kurz():
    l = 4.8 * 27
    return (form(f"M0 0 L12 -7 L{l} -7 L{l} 7 L12 7 Z", ROT, dunkel(ROT, .15), dx=0, dy=-2, sw=2.2) + P("M0 0 L12 -7 L12 7 Z", "#f3d9b1", INK, 2) + P("M0 0 L4 -2.3 L4 2.3 Z", INK, None))


@bild("mathe/lage", 240, 160)
def lage():
    o = schatten(120, 146, 100, 5)
    o += form("M70 146 L70 84 L170 84 L170 146 L160 146 L160 96 L80 96 L80 146 Z", "#c8874a", "#a8703a", dx=0, dy=-2, sw=2.4)  # Tisch
    o += kreis(120, 66, 16, ROT, sw=2.4)                       # auf
    o += form(d_rr(106, 120, 28, 26, 5), GRUEN, sw=2.4)        # unter
    o += figur("Dreieck", 196, 128, .62, GELB)                 # neben
    o += T("auf", 120, 40, 13, "#6b7280", "middle", 800) + T("unter", 120, 116, 11, "#6b7280", "middle", 800) if False else ""
    o += T("auf", 154, 62, 13, "#6b7280", "start", 800) + T("unter", 120, 158, 12, "#6b7280", "middle", 800) + T("neben", 196, 158, 12, "#6b7280", "middle", 800)
    return o


@bild("mathe/messbecher", 240, 160)
def messbecher():
    o = schatten(112, 152, 64, 5)
    d = "M70 20 L154 20 L148 140 C148 146 144 150 138 150 L86 150 C80 150 76 146 76 140 Z"
    o += clip(d, P(d, "#ffffff", None) + R(60, 86, 110, 70, "#a9d8f5", 0, None) + R(60, 86, 110, 3, "#7cc0ec", 0, None))
    o += P(d, "none", INK, 2.6) + P("M154 30 C168 30 176 40 176 56 C176 74 166 84 152 84", "none", INK, 7) + P("M154 30 C168 30 176 40 176 56 C176 74 166 84 152 84", "none", "#ffffff", 3)
    for yy, t in [(28, "1 l"), (86, "½ l")]:
        o += L(126, yy, 148, yy, INK, 2.2) + T(t, 120, yy + 5, 13, TXT, "end", 800)
    for yy in (57, 115):
        o += L(136, yy, 148, yy, INK, 1.6)
    return o


@bild("mathe/muster", 240, 160)
def muster():
    o = ""
    for i in range(7):
        x = 22 + i * 32
        k = i % 3
        if k == 0:
            o += kreis(x, 52, 11, ROT, sw=2)
        elif k == 1:
            o += form(d_rr(x - 10, 42, 20, 20, 3), BLAU, sw=2)
        else:
            o += form(f"M{x} 40 L{x + 12} 62 L{x - 12} 62 Z", GELB, sw=2)
    o += T("2   4   6   8   …", 120, 118, 26, BLAU, "middle", 800)
    return o


@bild("mathe/parkett", 240, 160)
def parkett():
    o = ""
    farben = [ROT, GELB, GRUEN, BLAU]
    w, h = 30, 26
    inn = ""
    for r in range(-1, 8):
        for c in range(-1, 10):
            x = c * w + (r % 2) * w / 2
            y = r * h
            inn += P(f"M{x} {y + h} L{x + w / 2} {y} L{x + w} {y + h} Z", farben[(c + r) % 4], INK, 1.8)
            inn += P(f"M{x + w / 2} {y} L{x + w} {y + h} L{x + 1.5 * w} {y} Z", hell(farben[(c + r + 2) % 4], .45), INK, 1.8)
    o += clip(d_rr(8, 8, 224, 144, 12), inn) + P(d_rr(8, 8, 224, 144, 12), "none", INK, 2.4)
    return o


@bild("mathe/programmieren", 240, 160)
def programmieren():
    o = ""
    s, x0, y0 = 24, 16, 22
    for r in range(5):
        for c in range(5):
            o += R(x0 + c * s, y0 + r * s, s, s, "#f8fafc" if (r + c) % 2 else "#eef2f7", 0, "#cbd5e1", 1.2)
    o += R(x0, y0, 5 * s, 5 * s, "none", 3, INK, 2.2)
    pfad = [(0, 4), (0, 3), (0, 2), (1, 2), (2, 2), (2, 1), (3, 1), (3, 0)]
    d = "M" + " L".join(f"{x0 + c * s + s / 2} {y0 + r * s + s / 2}" for c, r in pfad)
    o += P(d, "none", ROT, 3.4, ' stroke-dasharray="6 5"')
    o += form(d_rr(x0 + 4, y0 + 4 * s + 4, s - 8, s - 8, 4), BLAU, sw=1.8) + C(x0 + s / 2 - 3, y0 + 4.5 * s - 1, 1.4, "#fff", None) + C(x0 + s / 2 + 3, y0 + 4.5 * s - 1, 1.4, "#fff", None)
    o += G(P("M0 -9 L2.6 -3 L9 -2.6 L4 1.6 L5.6 8 L0 4.6 L-5.6 8 L-4 1.6 L-9 -2.6 L-2.6 -3 Z", GELB, INK, 1.8), x0 + 3.5 * s, y0 + s / 2)
    pf = {"o": "M0 6 L0 -6 M-5 -1 L0 -6 L5 -1", "r": "M-6 0 L6 0 M1 -5 L6 0 L1 5"}
    for i, k in enumerate(["o", "o", "r", "r", "o", "r", "o"]):
        x, y = 160 + (i % 2) * 34, 26 + (i // 2) * 30
        o += form(d_rr(x, y, 28, 24, 6), "#ddd3fd", "#c7b8fb", dx=-1, dy=-1, sw=1.8) + G(P(pf[k], "none", LILA, 2.6), x + 14, y + 12)
    return o


@bild("mathe/rechengesetze", 240, 160)
def rechengesetze():
    o = ""
    def reihe(x, a, b, fa, fb):
        r = ""
        for i in range(a + b):
            r += plaettchen(x + i * 9.5, 54, 4.2, fa if i < a else fb)
        return r
    o += reihe(10, 6, 8, ROT, BLAU) + T("=", 120, 60, 16, "#94a3b8", "middle", 800) if False else ""
    for row, (a, b, fa, fb) in enumerate([(6, 8, ROT, BLAU), (8, 6, BLAU, ROT)]):
        for i in range(a + b):
            x = 30 + i * 13 + (6 if i >= 10 else 0)
            o += plaettchen(x, 42 + row * 28, 5.4, fa if i < a else fb)
    o += T("6 + 8 = 8 + 6", 120, 120, 22, TXT, "middle", 800)
    o += T("Tauschaufgabe", 120, 146, 13, "#6b7280", "middle", 700)
    return o


@bild("mathe/rechenstrich", 240, 160)
def rechenstrich():
    o = T("45 + 34 = 79", 120, 30, 18, TXT, "middle", 800)
    y = 112
    x45, x75, x79 = 22, 172, 214
    o += L(14, y, 226, y, INK, 3)
    for x, t in [(x45, "45"), (x75, "75"), (x79, "79")]:
        o += L(x, y - 8, x, y + 8, INK, 2.6) + T(t, x, y + 26, 15, TXT, "middle", 800)
    o += P(f"M{x45} {y - 4} C{x45 + 40} {y - 64} {x75 - 40} {y - 64} {x75} {y - 4}", "none", BLAU, 3)
    o += P(f"M{x75} {y - 4} C{x75 + 8} {y - 30} {x79 - 8} {y - 30} {x79} {y - 4}", "none", ROT, 3)
    o += T("+30", (x45 + x75) / 2, y - 54, 15, BLAU, "middle", 800) + T("+4", (x75 + x79) / 2, y - 30, 14, ROT, "middle", 800)
    return o


@bild("mathe/roemisch", 240, 160)
def roemisch():
    o = form(d_rr(40, 22, 160, 76, 8), "#efe6d2", "#ddd0b4", dx=-3, dy=-3, sw=2.4, innen=T("XIV", 120, 80, 44, "#8a5a3b", "middle", 800))
    o += T("= 14", 120, 136, 24, TXT, "middle", 800)
    o += T("X = 10   V = 5   I = 1", 120, 156, 11, "#6b7280", "middle", 700)
    return o


@bild("mathe/sachaufgaben", 240, 160)
def sachaufgaben():
    o = schatten(110, 150, 80, 5)
    o += form(d_rr(40, 22, 96, 120, 8), "#ffffff", "#eef2f7", dx=-2, dy=-2, sw=2.4,
              innen="".join(L(54, 44 + i * 16, 122 - (20 if i == 5 else 0), 44 + i * 16, "#cbd5e1", 3) for i in range(6)))
    o += kreis(170, 70, 30, GELB, "#d9a21b", sw=2.4, innen=T("?", 170, 84, 36, "#8a6a1a", "middle", 800))
    o += form(d_rr(160, 96, 20, 16, 4), "#cbd5e1", sh=False, sw=2.2)
    for a in (-30, -70, -110, -150):
        aa = math.radians(a)
        o += L(170 + math.cos(aa) * 38, 70 + math.sin(aa) * 38, 170 + math.cos(aa) * 46, 70 + math.sin(aa) * 46, "#f2a81d", 2.6)
    return o


def schriftlich(zeilen, striche, x0=40, y0=26, s=20, size=20, w=8, h=7, gx=None, gy=None, gw=None, gh=None):
    """zeilen: (spalte, grundlinie_y, text, farbe, größe); striche: (spalte_von, spalte_bis, y)."""
    o = kaestchen(gx if gx is not None else x0 - 10, gy if gy is not None else 12, gw or w * s + 20, gh or 136)
    for (c, y, t, f, gr) in zeilen:
        o += T(t, x0 + c * s + s / 2, y, gr or size, f, "middle", 800)
    for (c1, c2, y) in striche:
        o += L(x0 + c1 * s, y, x0 + c2 * s, y, INK, 2.4)
    return o


def _zahl(spalte0, y, ziffern, f=TXT, gr=0):
    return [(spalte0 + i, y, z, f, gr) for i, z in enumerate(ziffern) if z != " "]


@bild("mathe/schriftlich-plus", 240, 160)
def schriftlich_plus():
    z = _zahl(3, 46, "457") + [(2, 74, "+", TXT, 0)] + _zahl(3, 74, "368") + _zahl(3, 92, "11", ROT, 12) + _zahl(3, 126, "825", BLAU)
    return schriftlich(z, [(2, 6, 100)], 50, 0, 22)


@bild("mathe/schriftlich-minus", 240, 160)
def schriftlich_minus():
    z = _zahl(3, 46, "732") + [(2, 74, "−", TXT, 0)] + _zahl(3, 74, "458") + _zahl(3, 92, "11", ROT, 12) + _zahl(3, 126, "274", BLAU)
    return schriftlich(z, [(2, 6, 100)], 50, 0, 22)


@bild("mathe/schriftlich-mal", 240, 160)
def schriftlich_mal():
    # Teilprodukte enden unter der Ziffer, mit der multipliziert wird
    z = _zahl(0, 40, "243·21") + _zahl(2, 72, "486") + _zahl(3, 98, "243") + _zahl(2, 134, "5103", BLAU)
    return schriftlich(z, [(0, 6, 50), (1, 6, 108)], 46, 0, 24, 20)


@bild("mathe/schriftlich-geteilt", 240, 160)
def schriftlich_geteilt():
    s_ = 18
    z = (_zahl(0, 30, "846:3=") + _zahl(6, 30, "282", BLAU)
         + [(-1, 50, "−", ROT, 15), (0, 50, "6", ROT, 16)]
         + _zahl(0, 74, "24") + [(-1, 94, "−", ROT, 15)] + _zahl(0, 94, "24", ROT, 16)
         + _zahl(1, 118, "06") + [(1, 138, "−", ROT, 15), (2, 138, "6", ROT, 16)]
         + [(2, 158, "0", TXT, 16)])
    z = [(c, y - 6, t, f, g or 16) for (c, y, t, f, g) in z]
    return schriftlich(z, [(-1, 1, 49), (-1, 2, 93), (1, 3, 137)], 46, 0, s_, 16, gx=10, gy=6, gw=224, gh=150)


@bild("mathe/stellenwerttafel", 240, 160)
def stellenwerttafel():
    o = ""
    kopf = ["M", "HT", "ZT", "T", "H", "Z", "E"]
    farben = ["#ddd3fd", "#fbd5cf", "#fde3a0", "#c9ecd3", "#cfe0fb", "#fbd5cf", "#fde3a0"]
    zahl = ["", "4", "0", "7", "2", "5", "3"]
    w, x0 = 30, 15
    for i, (k, f, z) in enumerate(zip(kopf, farben, zahl)):
        x = x0 + i * w
        o += R(x, 24, w, 26, f, 0, INK, 2) + T(k, x + w / 2, 42, 12, TXT, "middle", 800)
        o += R(x, 50, w, 34, "#ffffff", 0, INK, 2) + T(z, x + w / 2, 75, 20, BLAU, "middle", 800)
    o += L(x0 + 4 * w, 20, x0 + 4 * w, 88, INK, 3.4)
    o += T("407 253", 120, 128, 26, TXT, "middle", 800)
    return o


@bild("mathe/symmetrie")
def symmetrie():
    o = ""
    o += schmetterling2(150, 104, 2.2, "#8b5cf6", "#f6a8c8")
    o += L(150, 14, 150, 190, ROT, 2.6, ' stroke-dasharray="7 6"')
    return o


@bild("mathe/tausenderbuch", 240, 160)
def tausenderbuch():
    """Mehrsystemblöcke: Hunderterplatte, Zehnerstangen, Einerwürfel (Schrägbild)."""
    o = schatten(120, 140, 108, 5)
    a = 6.2
    dx, dy = a * .5, -a * .5
    # Hunderterplatte 10x10x1 (liegend, Schrägbild)
    X, Y = 18, 128
    w, d = 10 * a, 10
    top = ""
    for i in range(10):
        for j in range(10):
            x = X + i * a + j * dx
            y = Y - a - j * (-dy) * 1
            top += P(f"M{x} {y} L{x + a} {y} L{x + a + dx} {y + dy} L{x + dx} {y + dy} Z", "#fde3a0", "#d9a21b", .8)
    front = "".join(R(X + i * a, Y - a, a, a, "#f6c445", 0, "#c9922b", .8) for i in range(10))
    right = "".join(P(f"M{X + w + j * dx} {Y + j * dy} L{X + w + (j + 1) * dx} {Y + (j + 1) * dy} L{X + w + (j + 1) * dx} {Y - a + (j + 1) * dy} L{X + w + j * dx} {Y - a + j * dy} Z", "#d9a21b", "#b8841e", .8) for j in range(10))
    o += top + front + right
    o += P(f"M{X} {Y} L{X + w} {Y} L{X + w + 10 * dx} {Y + 10 * dy} L{X + w + 10 * dx} {Y - a + 10 * dy} L{X + 10 * dx} {Y - a + 10 * dy} L{X} {Y - a} Z", "none", INK, 2)
    # Zehnerstangen (2)
    for k in range(2):
        X2, Y2 = 126 + k * 14, 128 - k * 0
        for i in range(10):
            o += wuerfel_oblique(X2 + 0, Y2 - i * a, a, BLAU, dx, dy) if False else ""
        o += P(f"M{X2} {Y2} L{X2 + a} {Y2} L{X2 + a} {Y2 - 10 * a} L{X2} {Y2 - 10 * a} Z", BLAU, INK, 1.8)
        o += P(f"M{X2} {Y2 - 10 * a} L{X2 + a} {Y2 - 10 * a} L{X2 + a + dx} {Y2 - 10 * a + dy} L{X2 + dx} {Y2 - 10 * a + dy} Z", hell(BLAU, .35), INK, 1.8)
        o += P(f"M{X2 + a} {Y2} L{X2 + a + dx} {Y2 + dy} L{X2 + a + dx} {Y2 - 10 * a + dy} L{X2 + a} {Y2 - 10 * a} Z", dunkel(BLAU, .2), INK, 1.8)
        o += "".join(L(X2, Y2 - i * a, X2 + a + dx, Y2 - i * a + (dy if False else 0), hell(BLAU, .5), .8) for i in range(1, 10))
    # Einerwürfel (3)
    for k in range(3):
        o += wuerfel_oblique(176 + k * 12, 128, a + 2, ROT, (a + 2) * .5, -(a + 2) * .5)
    o += T("H", 50, 154, 14, TXT, "middle", 800) + T("Z", 140, 154, 14, TXT, "middle", 800) + T("E", 196, 154, 14, TXT, "middle", 800)
    return o


@bild("mathe/teilen", 240, 160)
def teilen():
    o = ""
    for i in range(3):
        x = 46 + i * 74
        o += form(d_ell(x, 64, 32, 22), "#ffffff", "#e5e7eb", dx=0, dy=-2, sw=2.4) + E(x, 63, 22, 14, "none", "#e5e7eb", 1.6)
        for (a, b) in [(-9, -5), (9, -5), (-9, 6), (9, 6)]:
            o += kreis(x + a, 64 + b, 5, ROT, sw=1.6)
    o += T("12 : 3 = 4", 120, 128, 22, TXT, "middle", 800)
    return o


@bild("mathe/teiler", 240, 160)
def teiler():
    o = T("24", 120, 56, 40, BLAU, "middle", 800)
    teil = ["1", "2", "3", "4", "6", "8", "12", "24"]
    x = 22
    for t in teil:
        w = 18 if len(t) == 1 else 24
        o += form(d_rr(x, 78, w, 20, 5), "#c9ecd3", sh=False, sw=1.8) + T(t, x + w / 2, 93, 12, "#17693f", "middle", 800)
        x += w + 5
    o += T("Teiler von 24", 120, 132, 14, "#6b7280", "middle", 700)
    return o


@bild("mathe/uhr", 240, 160)
def uhr():
    o = schatten(120, 150, 60, 5)
    o += kreis(120, 80, 66, "#ffffff", "#eef2f7", hl=False, sw=4.2)
    for i in range(60):
        a = math.radians(i * 6)
        l = 9 if i % 5 == 0 else 4
        o += L(120 + math.sin(a) * 58, 80 - math.cos(a) * 58, 120 + math.sin(a) * (58 - l), 80 - math.cos(a) * (58 - l), INK, 2.6 if i % 5 == 0 else 1.2)
    for n in (12, 3, 6, 9):
        a = math.radians(n * 30)
        o += T(str(n), 120 + math.sin(a) * 38, 80 - math.cos(a) * 38 + 5, 14, TXT, "middle", 800)
    # 10:10 – Stundenzeiger etwas hinter der 10
    ah = math.radians(10 * 30 + 10 * .5)
    am = math.radians(10 * 6)
    o += L(120, 80, 120 + math.sin(ah) * 30, 80 - math.cos(ah) * 30, ROT, 5)
    o += L(120, 80, 120 + math.sin(am) * 46, 80 - math.cos(am) * 46, BLAU, 3.6)
    o += C(120, 80, 4.5, INK, None)
    return o


@bild("mathe/vierecke", 620, 390)
def vierecke():
    o = ""
    arten = [("Quadrat", BLAU), ("Rechteck", GELB), ("Raute", ROT), ("Drachenviereck", GRUEN), ("Parallelogramm", LILA), ("Trapez", ORANGE)]
    for i, (n, f) in enumerate(arten):
        x, y = 110 + (i % 3) * 200, 110 + (i // 3) * 170
        o += figur(n, x, y - 10, 1.45, f)
        o += T(n, x, y + 70, 18, TXT, "middle", 800)
    o += T("Alle haben 4 Ecken und 4 Seiten.", 310, 376, 15, "#6b7280", "middle", 700)
    return o


@bild("mathe/waage", 240, 160)
def waage():
    o = schatten(120, 150, 60, 5)
    o += form("M96 150 L120 120 L144 150 Z", "#94a3b8", sw=2.4)
    o += L(120, 120, 120, 40, INK, 4) + L(40, 46, 200, 46, INK, 4) + C(120, 40, 5, "#64748b", INK, 2)
    for x in (52, 188):
        o += L(x, 46, x - 18, 92, INK, 1.8) + L(x, 46, x + 18, 92, INK, 1.8)
        o += form(f"M{x - 30} 92 L{x + 30} 92 C{x + 26} 104 {x - 26} 104 {x - 30} 92 Z", "#cbd5e1", "#94a3b8", dx=0, dy=-1.5, sw=2.2)
    o += form("M38 90 L66 90 L62 70 L42 70 Z", "#475569", sw=2.2, innen=T("1 kg", 52, 85, 10, "#ffffff", "middle", 800)) + form(d_rr(47, 64, 10, 7, 3), "#475569", sh=False, sw=2)
    o += apfel(178, 80, 10) + apfel(198, 82, 9, "#8fbf3a") + G(birne(0, 0, .3), 188, 72) if False else apfel(176, 80, 10) + apfel(198, 81, 9, "#8fbf3a")
    return o


def wuerfel_seite(x, y, a, n, f="#ffffff", rot=0):
    pos = {1: [(0, 0)], 2: [(-1, -1), (1, 1)], 3: [(-1, -1), (0, 0), (1, 1)], 4: [(-1, -1), (1, -1), (-1, 1), (1, 1)],
           5: [(-1, -1), (1, -1), (0, 0), (-1, 1), (1, 1)], 6: [(-1, -1), (1, -1), (-1, 0), (1, 0), (-1, 1), (1, 1)]}[n]
    o = form(d_rr(-a / 2, -a / 2, a, a, a * .18), f, dunkel(f, .08), dx=-2, dy=-2, sw=2.6)
    o += "".join(C(px * a * .27, py * a * .27, a * .085, INK, None) for px, py in pos)
    return G(o, x, y, 1, rot)


@bild("mathe/wuerfel", 240, 160)
def wuerfel():
    o = schatten(120, 140, 92, 5)
    o += wuerfel_seite(80, 80, 64, 5, "#ffffff", -10) + wuerfel_seite(164, 86, 60, 3, "#fbd5cf", 12)
    return o


@bild("mathe/wuerfelgebaeude", 240, 160)
def wuerfelgebaeude():
    plan = [[3, 1, 0], [2, 1, 1]]         # erste Reihe = hinten
    o = schatten(76, 142, 66, 5)
    o += gebaeude(24, 140, 30, plan, GELB)
    # Bauplan (Draufsicht, hinten oben)
    x0, y0, s = 166, 52, 20
    for r, reihe in enumerate(plan):
        for c, h in enumerate(reihe):
            o += R(x0 + c * s, y0 + r * s, s, s, "#ffffff" if h == 0 else "#fde9a8", 0, INK, 2)
            if h:
                o += T(str(h), x0 + c * s + s / 2, y0 + r * s + 15, 13, TXT, "middle", 800)
    o += T("Bauplan", x0 + 1.5 * s, y0 + 64, 13, "#6b7280", "middle", 700)
    o += T("hinten", x0 + 1.5 * s, y0 - 6, 9, "#94a3b8", "middle", 700) + T("vorne", x0 + 1.5 * s, y0 + 2 * s + 12, 9, "#94a3b8", "middle", 700)
    return o


@bild("mathe/wuerfelnetz", 240, 160)
def wuerfelnetz():
    o = ""
    s = 28
    zellen = [(1, 0), (0, 1), (1, 1), (2, 1), (3, 1), (1, 2)]
    x0, y0 = 64, 12
    for i, (c, r) in enumerate(zellen):
        o += R(x0 + c * s, y0 + r * s, s, s, "#2d6cdf" if (c, r) == (1, 1) else "#cfe0fb", 0, INK, 2.2)
    o += T("Würfelnetz", 120, 120, 14, "#6b7280", "middle", 700) if False else ""
    o += G(wuerfel_oblique(0, 0, 34, "#cfe0fb"), 176, 140)
    return o


def _netze():
    """Alle 11 Würfelnetze (Hexominos, die sich zu einem Würfel falten lassen), bis auf Drehung/Spiegelung."""
    def norm(cells):
        mx, my = min(c[0] for c in cells), min(c[1] for c in cells)
        return tuple(sorted((x - mx, y - my) for x, y in cells))
    def varianten(cells):
        out = []
        for _ in range(4):
            cells = [(y, -x) for x, y in cells]
            out.append(norm(cells))
            out.append(norm([(-x, y) for x, y in cells]))
        return out
    def faltbar(cells):
        cs = set(cells)
        start = cells[0]
        # Orientierung: (unten, oben, nord, sued, ost, west) als Flächennummern
        lage = {start: (0, 1, 2, 3, 4, 5)}
        stack = [start]
        while stack:
            p = stack.pop()
            u, o_, n, s_, e, w = lage[p]
            for (dx, dy), neu in [((1, 0), (e, w, n, s_, o_, u)), ((-1, 0), (w, e, n, s_, u, o_)),
                                  ((0, 1), (s_, n, u, o_, e, w)), ((0, -1), (n, s_, o_, u, e, w))]:
                q = (p[0] + dx, p[1] + dy)
                if q in cs and q not in lage:
                    lage[q] = neu
                    stack.append(q)
        return len({v[0] for v in lage.values()}) == 6
    poly = {((0, 0),)}
    for _ in range(5):
        neu = set()
        for pl in poly:
            for (x, y) in pl:
                for d in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    q = (x + d[0], y + d[1])
                    if q not in pl:
                        neu.add(norm(list(pl) + [q]))
        poly = neu
    kan = set()
    for pl in poly:
        if faltbar(list(pl)):
            kan.add(min(varianten(list(pl))))
    netze = sorted(kan, key=lambda c: (max(x for x, y in c) - min(x for x, y in c), c), reverse=True)
    # quer legen (breiter als hoch)
    out = []
    for c in netze:
        w = max(x for x, y in c) + 1
        h = max(y for x, y in c) + 1
        if h > w:
            c = norm([(y, x) for x, y in c])
        out.append(c)
    return out


@bild("mathe/wuerfelnetze", 620, 400)
def wuerfelnetze():
    netze = _netze()
    assert len(netze) == 11, len(netze)
    o = ""
    farben = ["#cfe0fb", "#fbd5cf", "#c9ecd3", "#fde3a0"]
    s = 26
    for i, c in enumerate(netze):
        col, row = i % 4, i // 4
        w = max(x for x, y in c) + 1
        h = max(y for x, y in c) + 1
        x0 = 20 + col * 150 + (140 - w * s) / 2
        y0 = 20 + row * 128 + (104 - h * s) / 2
        f = farben[i % 4]
        for (x, y) in c:
            o += R(x0 + x * s, y0 + y * s, s, s, f, 0, INK, 2)
    o += T("Die 11", 540, 326, 20, "#6b7280", "middle", 800) + T("Würfelnetze", 540, 350, 20, "#6b7280", "middle", 800)
    return o


@bild("mathe/zahlen-20", 240, 160)
def zahlen_20():
    o = form(d_rr(14, 26, 212, 62, 10), "#ffffff", "#eef2f7", dx=-2, dy=-2, sw=2.4)
    for r in range(2):
        for c in range(10):
            x = 32 + c * 19 + (6 if c >= 5 else 0)
            n = r * 10 + c
            if r == 0 and c < 7:
                o += plaettchen(x, 44 + r * 26, 7.5, ROT)
            else:
                o += C(x, 44 + r * 26, 7.5, "none", "#cbd5e1", 1.6)
    o += T("7", 120, 140, 40, BLAU, "middle", 800)
    return o


@bild("mathe/zahlenmauer", 240, 160)
def zahlenmauer():
    o = ""
    reihen = [["30"], ["14", "16"], ["5", "9", "7"], ["2", "3", "6", "1"]]
    w, h = 38, 26
    for r, rr in enumerate(reihen):
        n = len(rr)
        x0 = 120 - n * w / 2
        y = 22 + r * h
        for i, t in enumerate(rr):
            o += R(x0 + i * w, y, w, h, "#f7efe2" if r < 3 else "#fde3a0", 2, INK, 2.2)
            o += T(t, x0 + i * w + w / 2, y + 18, 14, TXT, "middle", 800)
    return o


@bild("mathe/zeichnen", 240, 160)
def zeichnen():
    o = ""
    d = "M20 132 L220 132 L120 32 Z"
    o += form(d, "#dbeafe", "#bfdbfe", dx=0, dy=-2, sw=2.4, innen=P("M60 132 A60 60 0 0 1 180 132", "none", BLAU, 1.6)
              + "".join(L(20 + i * 10, 132, 20 + i * 10, 132 - (10 if i % 5 == 0 else 5), BLAU, 1.2) for i in range(21))
              + T("0", 120, 126, 9, BLAU, "middle", 800))
    o += L(120, 132, 120, 100, BLAU, 1.2)
    # Zirkel
    z = P("M190 30 L170 104 M190 30 L212 100", "none", INK, 6) + P("M190 30 L170 104 M190 30 L212 100", "none", "#94a3b8", 3)
    z += C(190, 28, 5, "#64748b", INK, 2) + L(190, 18, 190, 24, INK, 3) + P("M170 104 L168 112", "none", INK, 2.4) + P("M212 100 L214 108", "none", "#334155", 3)
    o += z + P("M200 120 A34 34 0 0 0 232 96", "none", ROT, 2)
    return o


@bild("mathe/zerlegung", 240, 160)
def zerlegung():
    o = form("M76 44 L120 12 L164 44 Z", ROT, dx=-2, dy=-2, sw=2.4, innen=T("7", 120, 40, 20, "#ffffff", "middle", 800))
    for i, (a, b) in enumerate([(0, 7), (1, 6), (2, 5), (3, 4)]):
        y = 44 + i * 26
        o += R(76, y, 44, 26, "#ffffff", 0, INK, 2.2) + R(120, y, 44, 26, "#ffffff", 0, INK, 2.2)
        o += T(str(a), 98, y + 19, 15, TXT, "middle", 800) + T(str(b), 142, y + 19, 15, TXT, "middle", 800)
    return o


@bild("mathe/zuordnung", 240, 160)
def zuordnung():
    o = ""
    x0, y0 = 46, 22
    o += R(x0, y0, 120, 26, "#cfe0fb", 0, INK, 2) + L(x0 + 56, y0, x0 + 56, y0 + 26 + 3 * 28, INK, 2)
    o += T("Hefte", x0 + 28, y0 + 18, 13, TXT, "middle", 800) + T("Preis", x0 + 88, y0 + 18, 13, TXT, "middle", 800)
    for i, (a, b) in enumerate([("1", "2 €"), ("3", "6 €"), ("5", "10 €")]):
        y = y0 + 26 + i * 28
        o += R(x0, y, 120, 28, "#ffffff", 0, INK, 2)
        o += T(a, x0 + 28, y + 19, 14, TXT, "middle", 800) + T(b, x0 + 88, y + 19, 14, TXT, "middle", 800)
    o += L(x0 + 56, y0, x0 + 56, y0 + 26 + 3 * 28, INK, 2)
    o += P(f"M{x0 - 4} {y0 + 40} C{x0 - 22} {y0 + 48} {x0 - 22} {y0 + 62} {x0 - 4} {y0 + 70}", "none", ROT, 2.2) + T("·3", x0 - 26, y0 + 60, 12, ROT, "end", 800)
    o += P(f"M{x0 + 124} {y0 + 40} C{x0 + 142} {y0 + 48} {x0 + 142} {y0 + 62} {x0 + 124} {y0 + 70}", "none", ROT, 2.2) + T("·3", x0 + 146, y0 + 60, 12, ROT, "start", 800)
    return o


@bild("mathe/zwanzigerfeld", 240, 160)
def zwanzigerfeld():
    o = form(d_rr(14, 26, 212, 62, 10), "#ffffff", "#eef2f7", dx=-2, dy=-2, sw=2.4)
    for r in range(2):
        for c in range(10):
            x = 32 + c * 19 + (6 if c >= 5 else 0)
            n = r * 10 + c
            if n < 8:
                o += plaettchen(x, 44 + r * 26, 7.5, ROT)
            elif n < 13:
                o += plaettchen(x, 44 + r * 26, 7.5, BLAU)
            else:
                o += C(x, 44 + r * 26, 7.5, "none", "#cbd5e1", 1.6)
    o += T("8 + 5 = 13", 120, 136, 24, TXT, "middle", 800)
    return o
