"""Werken-Schaubilder (Fassung 2)."""
import math
import random
from kit2 import *  # noqa
from bilder_v2 import bild, ROT, BLAU, GRUEN, GELB, LILA, ORANGE, TUERKIS, kind, sonne, flecken, lampe, flachbatterie, kabel, schalter
from bilder_v2_sg import schaf

TXT = "#1e2633"
GRAU = "#6b7280"
HOLZ, HOLZD = "#e0a868", "#c08446"


def lab(t, x, y, s=12, f=TXT, a="middle", w=800):
    return T(t, x, y, s, f, a, w)


def unter(t, x, y, s=10):
    return T(t, x, y, s, GRAU, "middle", 700)


def brett(x, y, w, h, f=HOLZ, maser=True, r=3):
    inn = ""
    if maser:
        rnd = random.Random(int(x * 7 + y))
        for i in range(max(2, int(h / 7))):
            yy = y + 4 + i * (h - 8) / max(1, int(h / 7) - 1 or 1)
            a = rnd.uniform(-2, 2)
            inn += P(f"M{x + 6} {yy} C{x + w * .3} {yy + a} {x + w * .6} {yy - a} {x + w - 6} {yy}", "none", dunkel(f, .14), 1.4)
    return form(d_rr(x, y, w, h, r), f, dunkel(f, .14), dx=-2, dy=-2, sw=2.2, innen=inn)


def holz3d(x, y, w, h, d, f=HOLZ):
    """Schrägbild eines Brettes/Klotzes: Vorderseite w×h, Tiefe d nach hinten oben."""
    dx, dy = d * .7, -d * .5
    o = P(f"M{x} {y} L{x + w} {y} L{x + w + dx} {y + dy} L{x + dx} {y + dy} Z", hell(f, .25), INK, 2)
    o += P(f"M{x + w} {y} L{x + w + dx} {y + dy} L{x + w + dx} {y + h + dy} L{x + w} {y + h} Z", dunkel(f, .16), INK, 2)
    o += form(d_rr(x, y, w, h, 0), f, sh=False, sw=2, innen="".join(P(f"M{x + 4} {y + 4 + i * (h - 8) / 2} C{x + w * .4} {y + 2 + i * (h - 8) / 2} {x + w * .6} {y + 6 + i * (h - 8) / 2} {x + w - 4} {y + 4 + i * (h - 8) / 2}", "none", dunkel(f, .14), 1.2) for i in range(3)))
    return o


def pfeil_beschr(x1, y1, x2, y2, f=GRAU):
    return pfeil(x1, y1, x2, y2, f, 2.2, 6)


# ------------------------------------------------------------------ Holz
@bild("werken/baum-brett")
def baum_brett():
    o = ""
    o += nadelbaum(40, 96, .62) + lab("Wald", 40, 116)
    o += pfeil_beschr(66, 70, 88, 70, "#b4652f")
    o += G(form(d_rr(-30, -8, 60, 16, 8), "#8a5a3b", "#6e4528", dx=0, dy=-2, sw=2.2, innen=C(26, 0, 6, "#e0b98a", INK, 1.4)) + form(d_rr(-30, 6, 60, 16, 8), "#8a5a3b", "#6e4528", dx=0, dy=-2, sw=2.2, innen=C(26, 14, 6, "#e0b98a", INK, 1.4)), 124, 66)
    o += lab("Fällen", 124, 116)
    o += pfeil_beschr(160, 70, 182, 70, "#b4652f")
    # Sägewerk: Kreissägeblatt
    zahn = "".join(f"L{230 + math.cos(math.radians(a)) * (20 if i % 2 else 25):.1f} {68 + math.sin(math.radians(a)) * (20 if i % 2 else 25):.1f} " for i, a in enumerate(range(0, 360, 15)))
    o += P("M" + zahn[1:] + "Z", "#cbd5e1", INK, 2) + C(230, 68, 5, "#94a3b8", INK, 1.8) + lab("Sägewerk", 230, 116)
    o += pfeil(230, 124, 230, 136, "#b4652f", 2.2, 6) if False else ""
    o += pfeil_beschr(214, 150, 184, 150, "#b4652f")
    for i in range(4):
        o += brett(118, 136 + i * 8, 52, 7, HOLZ, False, 2)
    o += L(118, 128, 170, 128, INK, 0)
    o += lab("Trocknen", 144, 190)
    o += pfeil_beschr(104, 150, 82, 150, "#b4652f")
    o += holz3d(14, 140, 60, 16, 14) + lab("Brett", 46, 190)
    return o


@bild("werken/holzwerkstoffe")
def holzwerkstoffe():
    o = ""
    xs = [14, 86, 158, 230]
    # Vollholz
    o += brett(xs[0], 50, 58, 80, HOLZ)
    # Sperrholz: Lagen kreuzweise
    inn = "".join(R(xs[1], 50 + i * 16, 58, 16, [HOLZ, "#c9874a"][i % 2], 0, None) for i in range(5))
    inn += "".join(L(xs[1] + 4 + k * 6, 50 + 16, xs[1] + 4 + k * 6, 66, dunkel("#c9874a", .2), 1) for k in range(9)) + "".join(L(xs[1] + 4 + k * 6, 98, xs[1] + 4 + k * 6, 114, dunkel("#c9874a", .2), 1) for k in range(9))
    o += clip(d_rr(xs[1], 50, 58, 80, 3), inn) + P(d_rr(xs[1], 50, 58, 80, 3), "none", INK, 2.2)
    # Spanplatte
    rnd = random.Random(4)
    sp = R(xs[2], 50, 58, 80, "#dcbf8f", 0, None) + "".join(P(f"M{xs[2] + rnd.uniform(2, 52)} {50 + rnd.uniform(2, 76)} l{rnd.uniform(3, 7):.1f} {rnd.uniform(-2, 2):.1f}", "none", rnd.choice(["#a8794a", "#c99d63", "#8a6038"]), 2.2) for _ in range(70))
    o += clip(d_rr(xs[2], 50, 58, 80, 3), sp) + P(d_rr(xs[2], 50, 58, 80, 3), "none", INK, 2.2)
    # Faserplatte (MDF)
    o += form(d_rr(xs[3], 50, 58, 80, 3), "#9a6b4a", "#86593a", dx=-2, dy=-2, sw=2.2)
    for x, t in zip(xs, ["Vollholz", "Sperrholz", "Spanplatte", "Faserplatte"]):
        o += lab(t, x + 29, 152, 12)
    return o


@bild("werken/oberflaechen")
def oberflaechen():
    o = ""
    behaelter = [("Öl", "#e9c46a"), ("Wachs", "#f3e2b3"), ("Lasur", GRUEN), ("Lack", ROT)]
    for i, (t, f) in enumerate(behaelter):
        x = 66 + i * 56
        o += form(d_rr(x - 21, 26, 42, 42, 6), f, dunkel(f, .16), dx=-2, dy=0, sw=2.2, innen=form(d_rr(x - 17, 40, 34, 15, 2), "#ffffff", sh=False, sw=1.4, innen=T(t, x, 51.5, 9, TXT, "middle", 800)))
        o += form(d_rr(x - 22, 20, 44, 8, 3), "#64748b", sh=False, sw=2)
    farben = [("unbehandelt", HOLZ, 0), ("geölt", "#d39350", .1), ("gewachst", "#e8b77c", .05), ("lasiert", "#7fae6a", .25), ("lackiert", "#d4503a", .5)]
    for i, (t, f, glanz) in enumerate(farben):
        x = 12 + i * 56
        o += brett(x, 92, 52, 50, f, True, 2)
        if glanz:
            o += E(x + 18, 104, 12, 3.5, "#ffffff", None, rot=-15, extra=f' opacity="{glanz + .1:.2f}"')
        o += lab(t, x + 26, 164, 10)
    return o


# ------------------------------------------------------------------ Werkzeuge
def saege_fein(x, y, s=1):
    o = form("M0 0 L120 0 L120 -24 L0 -18 Z", "#cbd5e1", "#a8b3c2", dx=0, dy=-2, sw=2.2, innen="".join(P(f"M{i * 5} 0 l2.5 4 l2.5 -4", "none", INK, 1.2) for i in range(24)))
    o += form(d_rr(-4, -28, 120, 8, 2), "#64748b", sh=False, sw=2)  # Rücken
    o += form("M120 -30 L148 -30 C156 -30 158 -24 158 -16 L158 0 C158 6 152 8 146 8 L124 8 C120 8 118 4 120 0 Z", "#c8874a", "#a8703a", dx=-2, dy=-2, sw=2.2, innen=d_rr and E(142, -12, 7, 9, "#ffffff", INK, 1.6))
    return G(o, x, y, s)


@bild("werken/saegen")
def saegen():
    o = schatten(150, 178, 136, 6)
    # Feinsäge mit Sägelade
    o += form(d_rr(16, 132, 120, 40, 4), "#c8874a", "#a8703a", dx=0, dy=-2, sw=2.4, innen=R(70, 132, 8, 40, "#8a5a3b", 0, None))
    o += brett(8, 114, 140, 18, HOLZ, True, 2)
    o += G(saege_fein(0, 0, .62), 34, 116)
    o += pfeil(90, 70, 50, 70, GRUEN, 2.6, 7)
    o += lab("Feinsäge mit Sägelade", 76, 190 - 4, 11) + unter("arbeitet auf Stoß", 76, 200 - 2) if False else ""
    # Laubsäge: Bügel, Blatt senkrecht durch das Werkstück, Griff unten (Zähne zeigen zum Griff)
    lx = 222
    o += form("M176 136 L262 136 L262 148 L240 148 L232 140 L224 148 L176 148 Z", "#94a3b8", "#7a8698", dx=0, dy=-1.5, sw=2.2)  # Laubsägetischchen mit V-Ausschnitt
    o += brett(186, 124, 92, 12, HOLZ, True, 2)
    frame = f"M{lx} 56 L{lx + 54} 56 L{lx + 54} 170 L{lx + 4} 170"
    o += P(frame, "none", INK, 6) + P(frame, "none", "#cbd5e1", 2.8)
    o += L(lx, 56, lx, 172, INK, 1.6) + "".join(P(f"M{lx} {64 + i * 8} l-2.5 3", "none", INK, 1) for i in range(13))
    o += form(d_rr(lx - 7, 170, 14, 26, 6), "#c8874a", "#a8703a", dx=-1.5, dy=0, sw=2.2)
    o += pfeil(200, 62, 200, 102, GRUEN, 2.6, 7)
    o += lab("Feinsäge", 76, 26) + unter("arbeitet auf Stoß", 76, 40)
    o += lab("Laubsäge", 230, 26) + unter("arbeitet auf Zug", 230, 40)
    return o


@bild("werken/feilen")
def feilen():
    o = ""
    def werkzeug(y, f_blatt, muster, griff, t):
        r = form(d_rr(20, y, 150, 18, 5), f_blatt, dunkel(f_blatt, .14), dx=0, dy=-2, sw=2.2, innen=muster)
        r += form(d_rr(170, y + 2, 60, 14, 7), griff, dunkel(griff, .16), dx=0, dy=-2, sw=2.2)
        return r + lab(t, 250, y + 13, 12, TXT, "start")
    rasp = "".join(C(26 + (i % 24) * 6 + (3 if (i // 24) % 2 else 0), 25 + (i // 24) * 5, 1.2, "#64748b", None) for i in range(72))
    feil = "".join(L(24 + i * 3.2, 30, 28 + i * 3.2, 46, "#64748b", 1) for i in range(44))
    o += werkzeug(20, "#cbd5e1", rasp, "#c8874a", "Raspel")
    o += werkzeug(56, "#d6dde6", feil, ROT, "Feile")
    o += unter("grob", 250, 52, 10) if False else ""
    for i, (k, dicht) in enumerate([("80", 34), ("120", 60), ("240", 110)]):
        x = 20 + i * 62
        rnd = random.Random(i)
        kor = "".join(C(x + rnd.uniform(3, 49), 104 + rnd.uniform(3, 41), rnd.uniform(.6, 1.8) * (1.5 if i == 0 else 1 if i == 1 else .6), "#b8853e", None) for _ in range(dicht))
        o += form(d_rr(x, 104, 52, 44, 3), "#efd59c", "#ddbf7f", dx=-2, dy=-2, sw=2.2, innen=kor)
        o += lab(k, x + 26, 166, 12)
    o += unter("Körnung: je größer die Zahl, desto feiner", 112, 186, 9.5)
    o += form(d_rr(214, 124, 64, 26, 4), HOLZ, HOLZD, dx=-2, dy=-2, sw=2.2) + form(d_rr(214, 146, 64, 8, 2), "#efd59c", sh=False, sw=2)
    o += lab("Schleifklotz", 246, 172, 11)
    return o


@bild("werken/bohren")
def bohren():
    o = schatten(150, 178, 136, 6)
    # Drillbohrer
    o += brett(14, 150, 52, 16, HOLZ)
    o += L(40, 150, 40, 40, INK, 4) + P("M40 140 l-4 -6 l8 -6 l-8 -6 l8 -6 l-8 -6 l8 -6 l-8 -6 l8 -6 l-8 -6 l8 -6 l-8 -6 l4 -4", "none", "#94a3b8", 2)
    o += form(d_rr(32, 26, 16, 18, 6), "#c8874a", sw=2) + form(d_rr(30, 86, 20, 10, 4), "#c8874a", sw=2)
    o += lab("Drillbohrer", 40, 186, 11)
    # Nageln: Hammer und Nagel
    o += brett(82, 150, 56, 16, HOLZ) + L(110, 150, 110, 128, INK, 3) + L(104, 127, 116, 127, INK, 3)
    o += G(form(d_rr(-4, 0, 8, 58, 3), "#c8874a", "#a8703a", dx=-1, dy=0, sw=2.2) + form("M-16 -12 L16 -12 L18 -2 L-14 2 L-22 -4 Z", "#94a3b8", "#7a8698", dx=0, dy=-1.5, sw=2.2), 120, 92, 1, 30)
    o += lab("Nageln", 110, 186, 11)
    # Schrauben
    o += brett(150, 150, 56, 16, HOLZ) + form("M172 150 L184 150 L184 130 L172 130 Z", "#cbd5e1", sh=False, sw=1.8) + P("M172 136 l12 -3 M172 142 l12 -3 M172 148 l12 -3", "none", "#64748b", 1.4)
    o += form(d_rr(166, 120, 24, 8, 3), "#cbd5e1", sh=False, sw=2) + L(178, 120, 178, 128, INK, 2)
    o += G(form(d_rr(-3, -50, 6, 44, 2), "#94a3b8", sw=1.8) + form(d_rr(-8, -84, 16, 36, 7), GELB, sw=2), 178, 118)
    o += lab("Schrauben", 178, 186, 11)
    # Leimen: zwei Hölzer mit Zwinge
    o += brett(222, 150, 60, 14, HOLZ) + brett(222, 134, 60, 14, "#d89a58") + L(224, 149, 280, 149, "#f8fafc", 2.6)
    o += P("M236 172 L236 112 L270 112 L270 126", "none", INK, 6) + P("M236 172 L236 112 L270 112 L270 126", "none", "#94a3b8", 3)
    o += form(d_rr(262, 126, 16, 6, 2), "#64748b", sh=False, sw=1.8) + form(d_rr(266, 166, 8, 14, 3), ROT, sw=1.8) + L(270, 132, 270, 166, INK, 2.4)
    o += lab("Leimen", 252, 196 - 10, 11)
    return o


@bild("werken/schneiden")
def schneiden():
    o = ""
    # Schere
    s = G(form("M0 0 L62 -8 L64 -4 L4 6 Z", "#cbd5e1", "#a8b3c2", dx=0, dy=-1, sw=2) + form("M0 4 L62 10 L62 14 L2 10 Z", "#cbd5e1", "#a8b3c2", dx=0, dy=-1, sw=2)
          + kreis(-14, -8, 10, BLAU, sw=2.2, hl=False, innen=C(-14, -8, 5, "#ffffff", None)) + kreis(-14, 18, 10, BLAU, sw=2.2, hl=False, innen=C(-14, 18, 5, "#ffffff", None)) + C(4, 4, 2.4, "#64748b", INK, 1.4), 40, 54)
    o += s + lab("Schere", 66, 96, 11)
    # Handhebelschere
    o += form(d_rr(146, 56, 130, 14, 3), HOLZ, HOLZD, dx=0, dy=-2, sw=2.2) + L(150, 56, 270, 56, INK, 0)
    o += P("M154 54 L272 26", "none", INK, 6) + P("M154 54 L272 26", "none", "#94a3b8", 3) + form(d_rr(262, 18, 26, 12, 6), "#334155", sw=2) + C(154, 54, 4, "#64748b", INK, 1.6)
    o += lab("Hebelschneider", 212, 96, 11)
    # Lochzange
    o += G(P("M0 0 L-14 40 M0 0 L14 40", "none", INK, 7) + P("M0 0 L-14 40 M0 0 L14 40", "none", ROT, 3.6) + form(d_rr(-8, -20, 16, 20, 4), "#cbd5e1", sw=2) + C(0, -12, 3.5, "#ffffff", INK, 1.4), 46, 130)
    o += lab("Lochzange", 46, 190, 11)
    # Klebestift
    o += form(d_rr(130, 116, 22, 56, 5), "#ffffff", "#e5e7eb", dx=-2, dy=0, sw=2.2, innen=R(130, 136, 22, 16, ROT, 0, None)) + form(d_rr(130, 104, 22, 14, 5), ROT, sw=2.2)
    o += lab("Klebestift", 141, 190, 11)
    # Weißleim
    o += form("M222 172 L222 124 C222 116 228 112 236 112 L248 112 C256 112 262 116 262 124 L262 172 Z", "#ffffff", "#e5e7eb", dx=-2, dy=0, sw=2.2, innen=form(d_rr(226, 132, 32, 20, 3), "#cfe0fb", sh=False, sw=1.6, innen=T("Leim", 242, 146, 10, "#1b4aa3", "middle", 800)))
    o += form("M236 112 L248 112 L245 98 L239 98 Z", ORANGE, sw=2) + L(242, 98, 242, 90, INK, 2)
    o += lab("Weißleim", 242, 190, 11)
    return o


@bild("werken/messen")
def messen():
    o = schatten(150, 174, 136, 6)
    o += brett(20, 120, 220, 46, HOLZ)
    o += L(20, 166, 240, 166, ORANGE, 4) + lab("Bezugskante", 84, 188, 11, "#b45309")
    # Stahlmaßstab
    o += form(d_rr(28, 96, 190, 18, 2), "#dbe2ea", "#c3ccd7", dx=0, dy=-2, sw=2, innen="".join(L(34 + i * 4.5, 96, 34 + i * 4.5, 96 + (9 if i % 10 == 0 else 6 if i % 5 == 0 else 4), INK, 1) for i in range(41)) + "".join(T(str(k), 34 + k * 45, 112, 7, TXT, "middle", 800) for k in range(5)))
    o += lab("Stahlmaßstab", 120, 86, 11)
    # Anschlagwinkel an der Kante
    o += P("M246 166 L246 58 L256 58 L256 156 L282 156 L282 166 Z", "#94a3b8", INK, 2)
    o += form("M236 120 L246 120 L246 172 L236 172 Z", "#c8874a", sh=False, sw=2)
    o += lab("Anschlagwinkel", 288, 48, 11, TXT, "end")
    o += L(150, 120, 150, 166, BLAU, 2, ' stroke-dasharray="4 3"') + pfeil(150, 126, 150, 122, BLAU, 0, 0)
    return o


@bild("werken/lichtspalt")
def lichtspalt():
    o = ""
    def szene(x, spalt):
        r = sonne(x + 90, 36, 13, 8) if spalt else ""
        r += holz3d(x, 70, 90, 70, 0) if False else brett(x, 70, 90, 70, HOLZ)
        if spalt:
            r += P(f"M{x + 90} 70 L{x + 96} 140", "none", "#fde68a", 5) + L(x + 92, 74, x + 96, 136, "#f6c445", 2)
        r += P(f"M{x + 90 if not spalt else x + 96} 140 L{x + 90 if not spalt else x + 96} 52 L{x + 100 + (6 if spalt else 0)} 52 L{x + 100 + (6 if spalt else 0)} 130 L{x + 120} 130 L{x + 120} 140 Z", "#94a3b8", INK, 2)
        r += form(f"M{x + 60} 140 L{x + 120} 140 L{x + 120} 150 L{x + 60} 150 Z", "#c8874a", sh=False, sw=2) if False else ""
        return r
    o += szene(20, False) + szene(160, True)
    o += lab("rechtwinklig", 70, 172, 13, GRUEN) + lab("Lichtspalt!", 212, 172, 13, ROT)
    o += unter("Kante ist nicht rechtwinklig", 212, 188, 10)
    return o


@bild("werken/skizze")
def skizze():
    o = R(10, 10, 280, 180, "#ffffff", 8, "#dbe8fb", 1.4)
    o += "".join(L(10 + i * 10, 10, 10 + i * 10, 190, "#eaf1fb", 1) for i in range(29)) + "".join(L(10, 10 + j * 10, 290, 10 + j * 10, "#eaf1fb", 1) for j in range(18))
    o += R(60, 60, 170, 70, "none", 0, INK, 2.6)
    o += C(90, 95, 6, "none", INK, 2)
    o += L(60, 44, 230, 44, BLAU, 1.6) + P("M66 40 L60 44 L66 48 M224 40 L230 44 L224 48", "none", BLAU, 1.6) + L(60, 38, 60, 58, BLAU, 1) + L(230, 38, 230, 58, BLAU, 1)
    o += lab("200", 145, 39, 12, BLAU)
    o += L(248, 60, 248, 130, BLAU, 1.6) + P("M244 66 L248 60 L252 66 M244 124 L248 130 L252 124", "none", BLAU, 1.6) + L(234, 60, 254, 60, BLAU, 1) + L(234, 130, 254, 130, BLAU, 1)
    o += G(lab("80", 0, 0, 12, BLAU), 262, 95, 1, -90)
    o += lab("Grundbrett · Kiefer · Maße in mm", 145, 160, 12)
    return o


# ------------------------------------------------------------------ Verbindungen, Konstruktion, Fahrzeug
def lochstab(x1, y1, x2, y2, f=ROT, w=12):
    a = math.atan2(y2 - y1, x2 - x1)
    l = math.hypot(x2 - x1, y2 - y1)
    n = int(l / 11)
    st = form(d_rr(-w / 2, -w / 2, l + w, w, w / 2), f, dunkel(f, .16), dx=0, dy=-2, sw=2.2,
              innen="".join(C(i * l / n, 0, 2, "#ffffff", INK, .9) for i in range(n + 1)))
    return G(st, x1, y1, 1, math.degrees(a))


@bild("werken/konstruktion")
def konstruktion():
    o = ""
    # wackelt: Parallelogramm (verschoben)
    A, B, Cc, D = (40, 150), (126, 150), (146, 70), (60, 70)
    o += lochstab(*A, *B) + lochstab(*B, *Cc) + lochstab(*Cc, *D) + lochstab(*D, *A)
    for p in (A, B, Cc, D):
        o += C(*p, 4, "#64748b", INK, 1.6)
    o += P("M100 48 C110 42 120 42 130 48", "none", ROT, 2.4) + P("M124 44 L130 48 L124 52", "none", ROT, 2.4)
    # stabil mit Strebe
    A, B, Cc, D = (172, 150), (262, 150), (262, 70), (172, 70)
    o += lochstab(*A, *B, BLAU) + lochstab(*B, *Cc, BLAU) + lochstab(*Cc, *D, BLAU) + lochstab(*D, *A, BLAU) + lochstab(*A, *Cc, GELB)
    for p in (A, B, Cc, D):
        o += C(*p, 4, "#64748b", INK, 1.6)
    o += lab("wackelt", 92, 180, 13, ROT) + lab("stabil mit Strebe", 217, 180, 13, GRUEN)
    o += lab("Strebe", 236, 118, 11, "#a16207", "start") if False else ""
    return o


@bild("werken/kontern")
def kontern():
    o = ""
    o += form(d_rr(60, 92, 200, 16, 3), "#d6dde6", "#c3ccd7", dx=0, dy=-2, sw=2.2, innen="".join(L(150 + i * 5, 92, 146 + i * 5, 108, "#94a3b8", 1.2) for i in range(22)))
    o += form(d_rr(38, 80, 24, 40, 4), "#94a3b8", "#7a8698", dx=-2, dy=0, sw=2.2)  # Schraubenkopf
    o += lochstab(82, 100, 82, 40, ROT, 14) + lochstab(102, 100, 102, 160, BLAU, 14)
    for x, f, t in [(150, "#cbd5e1", "1. Mutter"), (172, GELB, "2. Kontermutter")]:
        o += form("M0 -22 L12 -14 L12 14 L0 22 L-12 14 L-12 -14 Z", f, dunkel(f, .16), dx=-2, dy=0, sw=2.2, innen=L(-12, -14, 12, -14, dunkel(f, .3), 1.2) + L(-12, 14, 12, 14, dunkel(f, .3), 1.2), ) if False else ""
        o += form(d_rr(x - 8, 78, 16, 44, 3), f, dunkel(f, .16), dx=-2, dy=0, sw=2.2, innen=L(x - 8, 92, x + 8, 92, dunkel(f, .3), 1.2) + L(x - 8, 108, x + 8, 108, dunkel(f, .3), 1.2))
    o += pfeil(136, 62, 150, 62, INK, 2.2, 6) + pfeil(188, 62, 174, 62, INK, 2.2, 6) + lab("gegeneinander fest", 162, 50, 11)
    o += L(150, 124, 150, 148, GRAU, 1.4) + lab("1. Mutter", 150, 162, 11)
    o += L(172, 124, 196, 172, GRAU, 1.4) + lab("2. Kontermutter", 212, 186, 11, "#a16207")
    o += unter("Gelenk bleibt beweglich", 82, 186, 10)
    return o


@bild("werken/fahrzeug")
def fahrzeug():
    """Draufsicht: starre Hinterachse, Vorderachse dreht sich um ein Drehgelenk (Drehschemellenkung)."""
    o = ""
    o += form(d_rr(76, 72, 150, 56, 4), HOLZ, HOLZD, dx=-2, dy=-2, sw=2.4)          # Rahmen
    def rad(x, y, rot=0):
        return G(form(d_rr(-12, -7, 24, 14, 5), "#334155", sh=False, sw=2), x, y, 1, rot)
    # Hinterachse (starr)
    o += L(96, 46, 96, 154, INK, 7) + L(96, 46, 96, 154, "#94a3b8", 3.4)
    o += rad(96, 40) + rad(96, 160)
    # Vorderachse gedreht um Drehgelenk
    rot = 16
    ach = L(0, -58, 0, 58, INK, 7) + L(0, -58, 0, 58, "#94a3b8", 3.4) + rad(0, -64) + rad(0, 64)
    deich = L(0, 0, 70, 0, INK, 7) + L(0, 0, 70, 0, ROT, 3.4) + C(72, 0, 6, ROT, INK, 2)
    o += G(ach + deich, 206, 100, 1, rot)
    o += C(206, 100, 6, GELB, INK, 2) + C(206, 100, 12, "none", ROT, 1.6, ' stroke-dasharray="3 3"')
    o += lab("starre Achse", 96, 192, 11) + lab("Drehgelenk", 206, 192, 11) + lab("Deichsel", 270, 76, 11)
    o += L(206, 112, 206, 180, GRAU, 1.2)
    return o


@bild("werken/antrieb")
def antrieb():
    o = ""
    def motor(x, y):
        return form(d_rr(x, y - 16, 40, 32, 6), "#94a3b8", "#7a8698", dx=-2, dy=-2, sw=2.2) + form(d_rr(x - 6, y - 8, 8, 16, 2), ROT, sw=1.8) + L(x + 40, y, x + 52, y, INK, 3)
    o += motor(20, 90)
    o += G(form(d_ell(0, -22, 9, 22), "#7fb2ea", "#5b9ae0", dx=-1, dy=-1, sw=2) + form(d_ell(0, 22, 9, 22), "#7fb2ea", "#5b9ae0", dx=-1, dy=-1, sw=2) + C(0, 0, 4, "#64748b", INK, 1.6), 76, 90)
    o += lab("direkter Antrieb", 60, 150, 12) + unter("z. B. Ventilator", 60, 166)
    o += motor(160, 120)
    o += C(216, 120, 7, GELB, INK, 2) + C(258, 70, 26, "#7fb2ea", INK, 2.2) + C(258, 70, 5, "#64748b", INK, 1.6)
    o += L(214, 113, 254, 44, INK, 2.4) + L(220, 126, 278, 86, INK, 2.4)
    o += lab("indirekter Antrieb", 220, 160, 12) + unter("mit Riemengetriebe", 220, 176)
    return o


@bild("werken/riemengetriebe")
def riemengetriebe():
    o = ""
    def paar(x, gekreuzt):
        r1, r2 = 16, 32
        x1, x2, y = x, x + 76, 82
        if gekreuzt:
            r = P(f"M{x1} {y - r1} L{x2} {y + r2} M{x1} {y + r1} L{x2} {y - r2}", "none", INK, 2.6)
        else:
            r = P(f"M{x1} {y - r1} L{x2} {y - r2} M{x1} {y + r1} L{x2} {y + r2}", "none", INK, 2.6)
        r += kreis(x1, y, r1, GELB, sw=2.2, hl=False, innen=C(x1, y, 3, INK, None)) + kreis(x2, y, r2, "#7fb2ea", sw=2.2, hl=False, innen=C(x2, y, 3, INK, None) + C(x2, y, r2 - 5, "none", "#5b9ae0", 1.4))
        r += P(f"M{x1 - 12} {y - r1 - 10} A16 16 0 0 1 {x1 + 12} {y - r1 - 10}", "none", ROT, 2.2) + P(f"M{x1 + 8} {y - r1 - 14} L{x1 + 12} {y - r1 - 10} L{x1 + 7} {y - r1 - 7}", "none", ROT, 2.2)
        if gekreuzt:
            r += P(f"M{x2 + 12} {y - r2 - 8} A18 18 0 0 0 {x2 - 12} {y - r2 - 8}", "none", ROT, 2.2) + P(f"M{x2 - 8} {y - r2 - 12} L{x2 - 12} {y - r2 - 8} L{x2 - 7} {y - r2 - 5}", "none", ROT, 2.2)
        else:
            r += P(f"M{x2 - 12} {y - r2 - 8} A18 18 0 0 1 {x2 + 12} {y - r2 - 8}", "none", ROT, 2.2) + P(f"M{x2 + 8} {y - r2 - 12} L{x2 + 12} {y - r2 - 8} L{x2 + 7} {y - r2 - 5}", "none", ROT, 2.2)
        return r
    o += paar(28, False) + paar(176, True)
    o += lab("offen: gleiche Richtung", 72, 136, 11) + lab("gekreuzt: Gegenrichtung", 220, 136, 11)
    o += lab("Antrieb (Motor)", 28, 156, 9, GRAU) if False else ""
    o += lab("klein treibt groß an: langsamer", 150, 172, 13, BLAU)
    o += unter("gelb = Antrieb (Motor), blau = Abtrieb", 150, 190)
    return o


@bild("werken/sperrklinke")
def sperrklinke():
    o = schatten(150, 184, 120, 6)
    o += form(d_rr(40, 150, 220, 14, 3), HOLZ, HOLZD, dx=0, dy=-2, sw=2.2)
    o += form("M60 150 L70 60 L84 60 L94 150 Z", HOLZ, HOLZD, dx=-2, dy=0, sw=2.2) + form("M206 150 L216 60 L230 60 L240 150 Z", HOLZ, HOLZD, dx=-2, dy=0, sw=2.2)
    # Trommel mit Seil
    o += form(d_rr(84, 60, 130, 28, 6), "#d6a96a", "#bf8f50", dx=0, dy=-2, sw=2.2, innen="".join(L(90 + i * 6, 60, 94 + i * 6, 88, "#8a6038", 1.4) for i in range(20)))
    o += L(150, 88, 150, 132, INK, 2.2) + form(d_rr(138, 132, 24, 18, 3), "#94a3b8", sw=2)
    # Sperrrad (schräge Zähne) links außen
    cx, cy, r = 77, 74, 30
    pts = ""
    for i in range(12):
        a0 = math.radians(i * 30)
        a1 = math.radians(i * 30 + 22)
        pts += f"L{cx + math.cos(a0) * r:.1f} {cy + math.sin(a0) * r:.1f} L{cx + math.cos(a1) * (r - 8):.1f} {cy + math.sin(a1) * (r - 8):.1f} "
    o += form("M" + pts[1:] + "Z", "#cbd5e1", "#a8b3c2", dx=-2, dy=-2, sw=2.2) + C(cx, cy, 5, "#64748b", INK, 1.6)
    # Sperrklinke
    o += P(f"M20 30 L{cx - 18} {cy - 28}", "none", INK, 7) + P(f"M20 30 L{cx - 18} {cy - 28}", "none", ROT, 3.6) + C(20, 30, 4, "#64748b", INK, 1.6)
    # Kurbel rechts
    o += L(240, 74, 272, 74, INK, 5) + L(272, 74, 272, 104, INK, 5) + form(d_rr(266, 102, 12, 20, 5), ROT, sw=2)
    o += lab("Sperrklinke", 30, 18, 11, ROT, "start") + lab("Sperrrad", 77, 122, 11) + lab("Trommel", 150, 52, 11) + lab("Kurbel", 270, 140, 11) + lab("Last", 150, 176, 11)
    return o


@bild("werken/kraftwerk")
def kraftwerk():
    o = form(d_rr(6, 136, 288, 44, 10), "#d8f0e0", sh=False, st=None)
    # Kraftwerk
    o += form(d_rr(14, 100, 52, 40, 3), "#94a3b8", "#7a8698", dx=-2, dy=0, sw=2.2) + form("M40 100 L46 60 L56 60 L60 100 Z", "#cbd5e1", sh=False, sw=2) + P("M50 56 C44 46 56 40 50 30", "none", "#cbd5e1", 3)
    # Umspannwerk
    o += form(d_rr(84, 112, 36, 28, 3), "#cbd5e1", sw=2) + "".join(L(88 + i * 7, 112, 88 + i * 7, 100, INK, 2) for i in range(5))
    # Hochspannungsmasten
    for x in (148, 196):
        o += P(f"M{x - 12} 140 L{x} 60 L{x + 12} 140 M{x - 16} 74 L{x + 16} 74 M{x - 12} 88 L{x + 12} 88 M{x - 8} 110 L{x + 8} 110 M{x - 6} 80 L{x + 6} 100", "none", INK, 2.2)
    o += P("M22 66 Q60 92 100 100 M100 100 Q124 64 148 74 Q172 84 196 74 Q222 84 238 108", "none", INK, 1.4)
    # Trafo und Haus
    o += form(d_rr(226, 112, 20, 28, 2), "#cbd5e1", sw=2)
    o += form("M254 140 L254 104 L272 88 L290 104 L290 140 Z", "#ffffff", sw=2.2) + form("M250 106 L272 84 L294 106", ROT, sh=False, sw=2.4) if False else ""
    o += form("M252 140 L252 108 L290 108 L290 140 Z", "#fff7ed", "#fde6d3", dx=-2, dy=0, sw=2.2, innen=R(266, 120, 10, 20, "#c8874a", 1, None)) + form("M248 110 L271 88 L294 110 Z", ROT, sw=2.2)
    for x, t in [(40, "Kraftwerk"), (102, "Umspann-"), (172, "Leitungen"), (236, "Trafo"), (271, "Haus")]:
        o += lab(t, x, 160, 10)
    o += lab("werk", 102, 172, 10)
    return o


# ------------------------------------------------------------------ Elektrik
def sym_batt(x, y):
    return L(x, y - 10, x, y + 10, INK, 2.2) + L(x + 7, y - 5, x + 7, y + 5, INK, 4.4) + lab("+", x - 6, y - 10, 10, TXT, "middle")
def sym_lampe(x, y):
    return C(x, y, 10, "#ffffff", INK, 2.2) + P(f"M{x - 7} {y - 7} L{x + 7} {y + 7} M{x - 7} {y + 7} L{x + 7} {y - 7}", "none", INK, 2)


@bild("werken/schaltzeichen")
def schaltzeichen():
    o = ""
    syms = [("Batterie", lambda x, y: L(x - 22, y, x - 3, y, INK, 2.2) + L(x + 7, y, x + 22, y, INK, 2.2) + L(x - 3, y - 11, x - 3, y + 11, INK, 2.2) + L(x + 5, y - 6, x + 5, y + 6, INK, 4.4) + T("+", x - 11, y - 9, 10, TXT, "middle", 800) + T("−", x + 14, y - 9, 10, TXT, "middle", 800)),
            ("Leitung", lambda x, y: L(x - 22, y, x + 22, y, INK, 2.2)),
            ("Schalter", lambda x, y: L(x - 22, y, x - 8, y, INK, 2.2) + L(x - 8, y, x + 10, y - 10, INK, 2.2) + L(x + 10, y, x + 22, y, INK, 2.2) + C(x - 8, y, 2.4, INK, None) + C(x + 10, y, 2.4, "#ffffff", INK, 1.6)),
            ("Lampe", lambda x, y: L(x - 22, y, x - 10, y, INK, 2.2) + L(x + 10, y, x + 22, y, INK, 2.2) + sym_lampe(x, y)),
            ("LED", lambda x, y: L(x - 22, y, x + 22, y, INK, 2.2) + P(f"M{x - 7} {y - 9} L{x - 7} {y + 9} L{x + 7} {y} Z", "#ffffff", INK, 2) + L(x + 7, y - 9, x + 7, y + 9, INK, 2.2) + pfeil(x + 2, y - 12, x + 10, y - 20, INK, 1.6, 4) + pfeil(x + 8, y - 10, x + 16, y - 18, INK, 1.6, 4)),
            ("Motor", lambda x, y: L(x - 22, y, x - 10, y, INK, 2.2) + L(x + 10, y, x + 22, y, INK, 2.2) + C(x, y, 11, "#ffffff", INK, 2.2) + T("M", x, y + 4.5, 12, TXT, "middle", 800))]
    for i, (t, fn) in enumerate(syms):
        x, y = 14 + (i % 3) * 94, 18 + (i // 3) * 86
        o += form(d_rr(x, y, 84, 76, 10), "#ffffff", "#eef2f7", dx=-2, dy=-2, sw=2.2, innen=fn(x + 42, y + 32))
        o += lab(t, x + 42, y + 64, 12)
    return o


@bild("werken/reihe-parallel")
def reihe_parallel():
    o = ""
    # Reihenschaltung
    x0 = 20
    o += P(f"M{x0} 60 L{x0} 150 L{x0 + 110} 150 L{x0 + 110} 60 L{x0} 60", "none", INK, 2.4)
    o += R(x0 - 8, 96, 16, 22, "#ffffff", 0, None) + L(x0 - 10, 98, x0 + 10, 98, INK, 2.4) + L(x0 - 5, 106, x0 + 5, 106, INK, 4.6) + lab("+", x0 + 16, 98, 10)
    o += R(x0 + 30, 50, 52, 20, "#ffffff", 0, None) + sym_lampe(x0 + 42, 60) + sym_lampe(x0 + 70, 60)
    o += lab("Reihenschaltung", x0 + 55, 182, 12)
    # Parallelschaltung
    x0 = 170
    o += P(f"M{x0} 60 L{x0} 150 L{x0 + 110} 150 L{x0 + 110} 60 L{x0} 60 M{x0 + 60} 60 L{x0 + 60} 150", "none", INK, 2.4)
    o += R(x0 - 8, 96, 16, 22, "#ffffff", 0, None) + L(x0 - 10, 98, x0 + 10, 98, INK, 2.4) + L(x0 - 5, 106, x0 + 5, 106, INK, 4.6) + lab("+", x0 + 16, 98, 10)
    o += R(x0 + 50, 92, 20, 26, "#ffffff", 0, None) + sym_lampe(x0 + 60, 105) + R(x0 + 100, 92, 20, 26, "#ffffff", 0, None) + sym_lampe(x0 + 110, 105)
    o += lab("Parallelschaltung", x0 + 55, 182, 12)
    return o


@bild("werken/eva")
def eva():
    o = ""
    for i, (t, u, f) in enumerate([("Eingabe", "Taste", "#cfe0fb"), ("Verarbeitung", "Programm", "#fde3a0"), ("Ausgabe", "Lampe", "#c9ecd3")]):
        x = 10 + i * 96
        o += form(d_rr(x, 14, 86, 44, 9), f, dunkel(f, .08), dx=-2, dy=-2, sw=2.2, innen=lab(t, x + 43, 34, 11) + unter(u, x + 43, 49, 9.5))
        if i < 2:
            o += pfeil(x + 88, 36, x + 98, 36, INK, 2, 5)
    # Ablaufplan
    o += form(d_rr(118, 74, 64, 20, 10), "#ffffff", sh=False, sw=2, innen=lab("Start", 150, 88, 10))
    o += L(150, 94, 150, 106, INK, 2)
    o += P("M150 106 L186 124 L150 142 L114 124 Z", "#fde3a0", INK, 2) + lab("dunkel?", 150, 128, 10)
    o += L(114, 124, 82, 124, INK, 2) + L(186, 124, 218, 124, INK, 2)
    o += form(d_rr(26, 114, 56, 20, 4), "#ffffff", sh=False, sw=2, innen=lab("Licht aus", 54, 128, 9.5)) + form(d_rr(218, 114, 56, 20, 4), "#ffffff", sh=False, sw=2, innen=lab("Licht an", 246, 128, 9.5))
    o += lab("nein", 98, 118, 9, ROT) + lab("ja", 202, 118, 9, GRUEN)
    o += P("M54 134 L54 160 L246 160 L246 134", "none", GRAU, 1.6) + P("M150 160 L150 170", "none", GRAU, 0) + pfeil(54, 160, 54, 136, GRAU, 0, 0)
    o += P("M150 160 C120 160 104 110 132 84", "none", GRAU, 0)
    o += unter("wiederholen", 150, 178, 9.5)
    return o


@bild("werken/programmieren")
def programmieren():
    o = schatten(80, 170, 70, 5)
    # Mikrocontroller-Platine mit LED-Matrix (ein Herz)
    o += form(d_rr(20, 30, 120, 130, 14), "#23935a", "#17693f", dx=-3, dy=-3, sw=2.4)
    herz = {(1, 0), (3, 0), (0, 1), (1, 1), (2, 1), (3, 1), (4, 1), (0, 2), (1, 2), (2, 2), (3, 2), (4, 2), (1, 3), (2, 3), (3, 3), (2, 4)}
    for r in range(5):
        for c in range(5):
            o += R(46 + c * 14, 52 + r * 14, 8, 8, ROT if (c, r) in herz else "#0f4f2e", 1.5, None)
    o += C(34, 120, 7, "#334155", INK, 1.6) + C(126, 120, 7, "#334155", INK, 1.6)
    o += "".join(C(36 + i * 11, 148, 3, "#d9a21b", INK, 1) for i in range(9))
    # Blöcke (Klammer-Block „dauerhaft“ umschließt die anderen)
    bl = [("zeige Herz", BLAU), ("warte 0,5 s", LILA), ("lösche", BLAU)]
    o += form(d_rr(164, 34, 112, 22, 5), ORANGE, dunkel(ORANGE, .16), dx=-1.5, dy=-1.5, sw=2, innen=T("dauerhaft", 172, 49, 10.5, "#ffffff", "start", 800))
    o += form(d_rr(164, 52, 12, 82, 0), ORANGE, sh=False, sw=0, st=None) + L(164, 54, 164, 134, INK, 2) + L(176, 56, 176, 132, INK, 2)
    o += form(d_rr(164, 130, 60, 12, 5), ORANGE, sh=False, sw=2)
    y = 58
    for t, f in bl:
        o += form(d_rr(178, y, 98, 22, 5), f, dunkel(f, .16), dx=-1.5, dy=-1.5, sw=2, innen=T(t, 186, y + 15, 10.5, "#ffffff", "start", 800))
        y += 24
    return o


@bild("werken/roboterspiel")
def roboterspiel():
    o = ""
    s, x0, y0 = 24, 20, 30
    for r in range(6):
        for c in range(6):
            o += R(x0 + c * s, y0 + r * s, s, s, "#fdf6e3" if (r + c) % 2 else "#f4ead2", 0, "#d6c7a6", 1)
    o += R(x0, y0, 6 * s, 6 * s, "none", 3, INK, 2.2)
    pfad = [(0, 5), (0, 4), (0, 3), (1, 3), (2, 3), (2, 2), (2, 1), (3, 1), (4, 1)]
    o += P("M" + " L".join(f"{x0 + c * s + s / 2} {y0 + r * s + s / 2}" for c, r in pfad), "none", BLAU, 3, ' stroke-dasharray="5 4"')
    o += G(P("M0 -9 L2.6 -3 L9 -2.6 L4 1.6 L5.6 8 L0 4.6 L-5.6 8 L-4 1.6 L-9 -2.6 L-2.6 -3 Z", GELB, INK, 1.8), x0 + 4.5 * s, y0 + 1.5 * s)
    # Roboter
    o += G(form(d_rr(-9, -8, 18, 16, 4), "#94a3b8", sw=1.8) + C(-4, -1, 2, INK, None) + C(4, -1, 2, INK, None) + L(0, -8, 0, -12, INK, 1.6) + C(0, -13, 1.6, ROT, None), x0 + s / 2, y0 + 5.5 * s)
    # Programm
    pf = {"v": "M0 6 L0 -6 M-5 -1 L0 -6 L5 -1", "r": "M-6 0 L6 0 M1 -5 L6 0 L1 5", "dr": "M-5 4 C-5 -6 5 -6 5 2 M1 -1 L5 3 L8 -2"}
    prog = ["v", "v", "dr", "v", "v", "dl", "v", "v"]
    befehle = [("v", 2), ("r", 2), ("v", 2), ("r", 2)]
    y = 34
    o += lab("Programm", 236, 26, 11)
    for i, k in enumerate(["v", "v", "r", "r", "v", "v", "r", "r"]):
        x = 196 + (i % 2) * 40
        yy = 34 + (i // 2) * 30
        o += form(d_rr(x, yy, 32, 24, 6), "#dbe8fb", "#c4d8f6", dx=-1, dy=-1, sw=1.8, innen=G(P(pf[k], "none", BLAU, 2.6), x + 16, yy + 12))
    o += unter("v = vorwärts, r = nach rechts", 236, 172) if False else ""
    return o


@bild("werken/bewerten")
def bewerten():
    o = form(d_rr(20, 14, 260, 172, 12), "#ffffff", "#eef2f7", dx=-3, dy=-3, sw=2.4)
    o += lab("Mein Werkstück", 150, 40, 15)
    def stern(x, y, voll):
        return P(f"M{x} {y - 8} L{x + 2.4} {y - 2.5} L{x + 8} {y - 2.4} L{x + 3.8} {y + 1.6} L{x + 5} {y + 7.6} L{x} {y + 4.4} L{x - 5} {y + 7.6} L{x - 3.8} {y + 1.6} L{x - 8} {y - 2.4} L{x - 2.4} {y - 2.5} Z", GELB if voll else "#ffffff", INK, 1.6)
    for i, (t, n) in enumerate([("genau geschnitten", 3), ("sauber geklebt", 2), ("vollständig", 2), ("eigene Idee", 3)]):
        y = 68 + i * 30
        o += T(t, 36, y + 4, 12, TXT, "start", 700) + "".join(stern(214 + k * 20, y, k < n) for k in range(3))
        o += L(36, y + 14, 264, y + 14, "#e5e7eb", 1.4)
    return o


# ------------------------------------------------------------------ Papier und Textil
@bild("werken/baum-papier")
def baum_papier():
    o = ""
    o += laubbaum(34, 84, .42) + form(d_rr(56, 58, 26, 22, 2), "#f8fafc", sw=1.8, innen=textzeilen_k(60, 78, 64, 3))
    o += lab("Holz / Altpapier", 52, 104, 10)
    o += pfeil(92, 66, 110, 66, "#b4652f", 2.2, 6)
    o += form("M116 52 L176 52 L170 84 L122 84 Z", "#94a3b8", sw=2.2, innen=R(118, 60, 56, 24, "#e7dcc6", 0, None) + flecken(12, 3, (122, 64, 168, 82), "#cdbf9f", (1.2, 2)))
    o += lab("Faserbrei", 146, 104, 10)
    o += pfeil(184, 66, 202, 66, "#b4652f", 2.2, 6)
    o += form(d_rr(208, 54, 74, 12, 3), "#cbd5e1", sw=2, innen="".join(L(212 + i * 5, 54, 212 + i * 5, 66, "#94a3b8", 1) for i in range(14))) + "".join(P(f"M{216 + i * 12} 70 l0 8", "none", "#7cc0ec", 2) for i in range(6))
    o += lab("Sieb", 245, 104, 10)
    o += pfeil(244, 116, 244, 132, "#b4652f", 2.2, 6)
    o += kreis(232, 156, 15, "#cbd5e1", sw=2.2, hl=False) + kreis(260, 156, 15, "#cbd5e1", sw=2.2, hl=False) + L(160, 156, 224, 156, INK, 0)
    o += form(d_rr(196, 170, 96, 6, 2), "#f8fafc", sh=False, sw=1.6) if False else ""
    o += lab("Pressen, Trocknen", 246, 190, 10)
    o += pfeil(210, 156, 176, 156, "#b4652f", 2.2, 6)
    o += kreis(140, 156, 20, "#f8fafc", sw=2.2, hl=False, innen=C(140, 156, 13, "none", "#cbd5e1", 1.4) + C(140, 156, 5, "#cbd5e1", INK, 1.4))
    o += lab("Papierrolle", 140, 190, 10)
    return o


def textzeilen_k(x1, x2, y, n):
    return "".join(L(x1, y + i * 5, x2, y + i * 5, "#94a3b8", 1.4) for i in range(n))


@bild("werken/papiersorten")
def papiersorten():
    o = ""
    for i, (t, u, f, h) in enumerate([("Papier", "bis ca. 150 g/m²", "#f8fafc", 6), ("Karton", "ca. 150–600 g/m²", "#f6d77a", 12), ("Pappe", "ab ca. 600 g/m²", "#b8916a", 22)]):
        x = 26 + i * 90
        o += holz3d(x, 120 - h, 70, h, 30, f) if False else ""
        d = 30
        o += P(f"M{x} {110} L{x + 70} {110} L{x + 70 + d * .8} {110 - d * .55} L{x + d * .8} {110 - d * .55} Z", hell(f, .2) if f != "#f8fafc" else "#ffffff", INK, 2)
        o += P(f"M{x} 110 L{x + 70} 110 L{x + 70} {110 + h} L{x} {110 + h} Z", dunkel(f, .06), INK, 2)
        o += P(f"M{x + 70} 110 L{x + 70 + d * .8} {110 - d * .55} L{x + 70 + d * .8} {110 - d * .55 + h} L{x + 70} {110 + h} Z", dunkel(f, .18), INK, 2)
        if i == 2:
            o += "".join(P(f"M{x + 4 + k * 8} {120} q2 -3 4 0 q2 3 4 0", "none", dunkel(f, .35), 1.2) for k in range(8))
        o += lab(t, x + 40, 160, 14) + unter(u, x + 40, 176)
    return o


@bild("werken/falten")
def falten():
    o = ""
    # Talfalte (gestrichelt) und Bergfalte (strichpunktiert) – Linienarten wie üblich
    o += P("M26 54 L86 98 L146 54 L146 64 L86 108 L26 64 Z", "#dbe8fb", INK, 2.2) if False else ""
    o += form("M20 50 L80 100 L80 112 L20 62 Z", "#dbe8fb", sh=False, sw=2.2) + form("M80 100 L140 50 L140 62 L80 112 Z", "#c4d8f6", sh=False, sw=2.2)
    o += form("M160 100 L220 50 L220 62 L160 112 Z", "#fdeeda", sh=False, sw=2.2) + form("M220 50 L280 100 L280 112 L220 62 Z", "#f6dcbd", sh=False, sw=2.2)
    o += lab("Talfalte", 80, 140, 14) + L(46, 158, 114, 158, BLAU, 2.6, ' stroke-dasharray="7 5"')
    o += lab("Bergfalte", 220, 140, 14) + L(186, 158, 254, 158, ROT, 2.6, ' stroke-dasharray="9 4 2 4"')
    o += G(form(d_rr(-4, -42, 8, 84, 4), "#f1ece2", "#ddd5c4", dx=-1, dy=0, sw=2), 150, 40, 1, 60)
    o += lab("Falzbein", 150, 186, 10, GRAU)
    return o


@bild("werken/methodische-reihe")
def methodische_reihe():
    o = ""
    for i in range(4):
        x = 10 + i * 72
        o += form(d_rr(x, 24, 64, 112, 10), "#ffffff", "#eef2f7", dx=-2, dy=-2, sw=2.2)
        o += kreis(x + 32, 24, 11, ORANGE, sw=2, hl=False, innen=T(str(i + 1), x + 32, 29, 12, "#ffffff", "middle", 800))
        cx, cy = x + 32, 84
        if i == 0:
            o += R(cx - 24, cy - 16, 48, 32, "#fde3a0", 0, INK, 1.8) + L(cx - 24, cy, cx + 24, cy, BLAU, 1.6, ' stroke-dasharray="4 3"')
        elif i == 1:
            o += R(cx - 24, cy - 2, 48, 18, "#fde3a0", 0, INK, 1.8) + P(f"M{cx - 24} {cy - 2} L{cx} {cy - 24} L{cx + 24} {cy - 2} Z", "#f6d77a", INK, 1.8)
        elif i == 2:
            o += P(f"M{cx - 20} {cy - 6} L{cx} {cy - 30} L{cx + 20} {cy - 6} Z", "#f6d77a", INK, 1.8) + R(cx - 24, cy - 6, 48, 14, "#fde3a0", 0, INK, 1.8) + L(cx - 24, cy + 1, cx + 24, cy + 1, "#d9a21b", 1.4)
        else:
            o += P(f"M{cx - 28} {cy - 4} L{cx + 28} {cy - 4} L{cx + 18} {cy + 12} L{cx - 18} {cy + 12} Z", "#f6d77a", INK, 1.8) + P(f"M{cx - 14} {cy - 4} L{cx} {cy - 30} L{cx + 14} {cy - 4} Z", "#fde3a0", INK, 1.8)
    o += lab("Methodische Reihe: Papierschiff", 150, 166, 13)
    return o


@bild("werken/kleisterpapier")
def kleisterpapier():
    o = ""
    inn = R(20, 24, 160, 150, "#7fb2ea", 0, None)
    for j in range(8):
        y = 34 + j * 18
        inn += P(f"M20 {y} " + "".join(f"q10 -8 20 0 t20 0 " for _ in range(8)), "none", "#2d6cdf", 4)
    for (x, y) in [(50, 60), (120, 90), (80, 140), (150, 50), (60, 110)]:
        inn += C(x, y, 9, "none", "#e2513b", 3)
    o += clip(d_rr(20, 24, 160, 150, 6), inn) + P(d_rr(20, 24, 160, 150, 6), "none", INK, 2.4)
    o += G(form(d_rr(-28, -8, 56, 14, 3), GELB, "#d9a21b", dx=0, dy=-1.5, sw=2) + "".join(form(d_rr(-26 + i * 5.3, 6, 3.4, 14, 1), GELB, sh=False, sw=1.4) for i in range(10)), 236, 58, 1, -12)
    o += lab("Kamm", 236, 100, 12)
    o += form(d_rr(222, 120, 28, 40, 6), ORANGE, "#d96f24", dx=-2, dy=0, sw=2.2) + form(d_ell(236, 166, 16, 6), "#c23a27", sh=False, sw=2)
    o += lab("Schwamm", 236, 192, 12)
    return o


@bild("werken/schoepfen")
def schoepfen():
    o = schatten(150, 186, 130, 6)
    wanne = "M30 110 L270 110 L254 180 L46 180 Z"
    o += clip(wanne, P(wanne, "#a9d8f5", None) + R(20, 110, 260, 8, "#d8eefb", 0, None) + flecken(40, 6, (40, 122, 260, 176), "#e7dcc6", (1.6, 3))) + P(wanne, "none", INK, 2.6)
    o += lab("Pulpe", 150, 166, 13)
    o += form(d_rr(84, 48, 132, 14, 3), "#c8874a", "#a8703a", dx=0, dy=-2, sw=2.2) + lab("Deckel", 236, 58, 11, TXT, "start")
    o += form(d_rr(84, 70, 132, 14, 3), "#c8874a", "#a8703a", dx=0, dy=-2, sw=2.2, innen=R(92, 73, 116, 8, "#e5e7eb", 0, None) + "".join(L(94 + i * 4, 73, 94 + i * 4, 81, "#94a3b8", .8) for i in range(29)))
    o += lab("Sieb", 236, 80, 11, TXT, "start")
    o += "".join(P(f"M{100 + i * 18} 90 l0 10", "none", "#7cc0ec", 2.2) for i in range(6))
    return o


@bild("werken/buchbinden")
def buchbinden():
    o = schatten(150, 176, 136, 6)
    y0, h = 38, 120
    # Buchbinderleinen über Rücken, Gelenken und Deckelrand
    o += form(d_rr(110, y0 - 2, 80, h + 4, 2), "#2f4a7a", "#24395f", dx=0, dy=0, sw=2.4, innen="".join(L(110, y0 + i * 4, 190, y0 + i * 4, "#3a5a90", .8) for i in range(31)))
    # Deckel mit Dekorpapier (überlappt das Leinen)
    for x in (24, 196):
        w = 80
        dek = R(x, y0, w, h, "#f6c9d2", 0, None) + "".join(C(x + 10 + (k % 4) * 20, y0 + 12 + (k // 4) * 20, 4, "#e78aa0", None) for k in range(24))
        o += clip(d_rr(x, y0, w, h, 2), dek) + P(d_rr(x, y0, w, h, 2), "none", INK, 2.4)
    o += P(f"M104 {y0} L118 {y0} L118 {y0 + h} L104 {y0 + h}", "none", "none", 0)
    o += R(104, y0, 6, h, "#2f4a7a", 0, INK, 2) + R(190, y0, 6, h, "#2f4a7a", 0, INK, 2)  # Leinen läuft unter dem Dekorpapier durch
    o += R(140, y0, 20, h, "none", 0, "#5b7fb8", 1.6, ' stroke-dasharray="4 3"')            # Buchrücken (Pappe darunter)
    # Leinenecken
    for (cx, cy, rot) in [(24, y0, 0), (276, y0, 90), (24, y0 + h, 270), (276, y0 + h, 180)]:
        o += G(P("M0 0 L22 0 L0 22 Z", "#2f4a7a", INK, 2), cx, cy, 1, rot)
    o += lab("Buchdeckel", 236, 178, 11) + lab("Buchrücken", 150, 26, 11) + lab("Gelenk", 100, 182, 11) + L(106, 172, 113, 160, GRAU, 1.2)
    o += lab("Leinenecke", 266, 26, 11) + L(266, 30, 270, 42, GRAU, 1.2)
    return o


@bild("werken/faden")
def faden():
    o = ""
    o += P("M14 50 L98 50", "none", INK, 12) + P("M14 50 L98 50", "none", ROT, 7.5) + "".join(L(18 + i * 7, 46, 22 + i * 7, 54, "#a8321f", 1.4) for i in range(11))
    for dy in (-12, 0, 12):
        o += P(f"M98 50 C120 {50 + dy * .2} 136 {50 + dy} 160 {50 + dy}", "none", INK, 6) + P(f"M98 50 C120 {50 + dy * .2} 136 {50 + dy} 160 {50 + dy}", "none", "#f07a66", 3)
    rnd = random.Random(2)
    for i in range(12):
        y = 34 + i * 3
        o += P(f"M184 {y} C200 {y + rnd.uniform(-4, 4):.1f} 220 {y + rnd.uniform(-4, 4):.1f} 240 {y + rnd.uniform(-3, 3):.1f}", "none", "#f07a66", 1.4)
    o += lab("Garn", 56, 80, 11) + lab("Einzelfäden", 130, 80, 11) + lab("Fasern", 212, 80, 11)
    # Gewebe unter der Lupe
    gew = ""
    for i in range(8):
        gew += L(-24 + i * 7, -30, -24 + i * 7, 30, "#2d6cdf", 4)
    for j in range(8):
        for i in range(8):
            if (i + j) % 2:
                gew += L(-28 + i * 7, -24 + j * 7, -21 + i * 7, -24 + j * 7, "#f6c445", 4.6)
    for j in range(8):
        gew += "".join(L(-28 + i * 7, -24 + j * 7, -21 + i * 7, -24 + j * 7, "#f6c445", 4.6) for i in range(8) if (i + j) % 2 == 0 and False)
    o += G(G(form(d_rr(-6, 30, 12, 40, 6), "#8a5a3b", "#6e4528", dx=-2, dy=0, sw=2.2), 0, 0, 1, -40) + clip(d_kreis(0, 0, 28), R(-30, -30, 60, 60, "#eef4fb", 0, None) + gew) + C(0, 0, 28, "none", INK, 7) + C(0, 0, 28, "none", "#94a3b8", 3.6), 58, 140)
    o += lab("Gewebe", 120, 128, 13, TXT, "start") + unter("unter der Lupe:", 154, 146) + unter("Kette und Schuss", 162, 160)
    return o


@bild("werken/weben")
def weben():
    o = schatten(150, 186, 110, 6)
    o += form(d_rr(60, 14, 180, 170, 6), "#c8874a", "#a8703a", dx=-3, dy=-3, sw=2.6, innen=R(74, 30, 152, 140, "#fbf4e6", 0, None))
    for i in range(16):
        x = 80 + i * 9
        o += L(x, 26, x, 174, "#94a3b8", 1.6)
        o += P(f"M{x - 2} 20 L{x} 26 L{x + 2} 20", "none", INK, 1.2) + P(f"M{x - 2} 180 L{x} 174 L{x + 2} 180", "none", INK, 1.2)
    farben = ["#e2513b", "#f6c445", "#23935a", "#2d6cdf", "#8b5cf6", "#f08a3c"]
    for j in range(9):
        y = 168 - j * 8
        f = farben[j // 2 % len(farben)]
        for i in range(16):
            if (i + j) % 2:
                o += L(78 + i * 9, y, 84 + i * 9, y, f, 4.6)
    o += form(d_rr(108, 88, 92, 6, 3), "#e9d6b8", sh=False, sw=1.6)  # Schiffchen
    o += lab("Kette", 262, 52, 11, TXT, "start") + L(258, 50, 226, 54, GRAU, 1.2)
    o += lab("Schuss", 262, 150, 11, TXT, "start") + L(258, 148, 222, 156, GRAU, 1.2)
    return o


@bild("werken/stiche")
def stiche():
    o = ""
    y0, dy = 34, 32
    namen = ["Vorstich", "Steppstich", "Überwendlich", "Langettenstich", "Kreuzstich"]
    for i, n in enumerate(namen):
        y = y0 + i * dy
        o += T(n, 14, y + 5, 12, TXT, "start", 800)
        x0, x1 = 124, 286
        if i == 0:
            o += "".join(L(x0 + k * 18, y, x0 + k * 18 + 10, y, ROT, 3.2, ' stroke-linecap="butt"') for k in range(9))
        elif i == 1:
            o += "".join(L(x0 + k * 12, y, x0 + k * 12 + 10, y, ROT, 3.2, ' stroke-linecap="butt"') for k in range(13))
        elif i == 2:
            o += R(x0, y + 4, x1 - x0, 8, "#e5e7eb", 0, None) + L(x0, y + 4, x1, y + 4, INK, 1.4)
            o += "".join(L(x0 + k * 14, y + 10, x0 + k * 14 + 8, y - 8, ROT, 2.8) for k in range(12))
        elif i == 3:
            o += R(x0, y + 8, x1 - x0, 6, "#e5e7eb", 0, None) + L(x0, y + 8, x1, y + 8, INK, 1.4)
            o += L(x0, y + 8, x1 - 8, y + 8, ROT, 2.8) + "".join(L(x0 + k * 14, y + 8, x0 + k * 14, y - 8, ROT, 2.8) for k in range(12))
        else:
            o += "".join(L(x0 + k * 16, y - 7, x0 + k * 16 + 12, y + 7, ROT, 2.8) + L(x0 + k * 16, y + 7, x0 + k * 16 + 12, y - 7, ROT, 2.8) for k in range(10))
    return o


@bild("werken/filzen")
def filzen():
    o = ""
    # Wollhaar mit Schuppen
    o += form(d_rr(14, 30, 110, 24, 12), "#f1e6d2", "#e0d0b2", dx=0, dy=-2, sw=2.2, innen="".join(P(f"M{24 + i * 10} 30 C{30 + i * 10} 38 {30 + i * 10} 46 {24 + i * 10} 54", "none", "#b8a27a", 1.6) for i in range(10)))
    o += lab("Wollhaar mit Schuppen", 69, 74, 10)
    # Seife, warmes Wasser, reiben
    o += form(d_rr(156, 30, 120, 40, 8), "#e8e1fd", "#d6cbfb", dx=-2, dy=-2, sw=2.2, innen="".join(P(f"M{166 + (k % 4) * 26} {40 + (k // 4) * 12} q6 -6 12 0 q6 6 12 0", "none", LILA, 1.8) for k in range(8)))
    o += pfeil(176, 20, 256, 20, BLAU, 2, 6) + pfeil(256, 20, 176, 20, BLAU, 2, 6)
    o += lab("Seife, warmes Wasser, reiben", 216, 88, 10)
    for i, f in enumerate([ROT, GELB, GRUEN, BLAU, LILA]):
        x = 82 + i * 34
        o += kreis(x, 136, 14, f, sw=2.2, innen="".join(P(f"M{x - 8 + k * 4} {128 + (k % 2) * 6} q2 3 4 0", "none", dunkel(f, .25), 1) for k in range(4)))
    o += lab("Filzkugeln", 150, 176, 12)
    return o


@bild("werken/knopf")
def knopf():
    o = ""
    o += kreis(80, 84, 46, BLAU, "#1b4aa3", sw=2.6, innen=C(80, 84, 36, "none", "#1b4aa3", 2) + "".join(C(80 + dx, 84 + dy, 5, "#ffffff", INK, 1.6) for dx, dy in [(-11, -11), (11, -11), (-11, 11), (11, 11)]))
    o += L(69, 73, 91, 95, GELB, 4) + L(91, 73, 69, 95, GELB, 4)
    o += lab("Knopf mit Kreuzstich", 80, 158, 12)
    o += form(d_rr(170, 30, 110, 108, 8), "#c9ecd3", "#b0dfc0", dx=-3, dy=-3, sw=2.4)
    herz = "M225 118 C204 104 192 94 192 80 C192 70 200 62 210 62 C217 62 222 66 225 72 C228 66 233 62 240 62 C250 62 258 70 258 80 C258 94 246 104 225 118 Z"
    o += form(herz, ROT, dx=-2, dy=-2, sw=2.2) + P(herz, "none", "#ffffff", 1.6, ' stroke-dasharray="3 3" transform="translate(0 0)"')
    o += lab("Applikation", 225, 158, 12)
    return o


@bild("werken/rad-geschichte")
def rad_geschichte():
    o = schatten(150, 140, 136, 5)
    for i in range(3):
        o += G(form(d_rr(-24, -7, 48, 14, 7), "#8a5a3b", "#6e4528", dx=0, dy=-2, sw=2, innen=C(20, 0, 5, "#c9a074", INK, 1.2)), 44, 112 + i * 0 - 0, 1, 0) if i == 0 else ""
    for i, x in enumerate((24, 44, 64)):
        o += kreis(x, 116, 9, "#c9a074", "#a8803e", sw=2, hl=False, innen=C(x, 116, 4, "none", "#8a5a3b", 1.2))
    o += lab("Rundhölzer", 44, 158, 11)
    o += pfeil(84, 108, 104, 108, "#b4652f", 2.2, 6)
    o += kreis(144, 96, 32, "#c8874a", "#a8703a", sw=2.4, hl=False, innen=R(112, 92, 64, 8, "#a8703a", 0, None) + C(144, 96, 6, "#6e4528", INK, 1.6))
    o += lab("Scheibenrad", 144, 150, 11) + unter("vor ca. 5500 Jahren", 144, 164)
    o += pfeil(184, 108, 204, 108, "#b4652f", 2.2, 6)
    o += C(250, 96, 34, "none", INK, 9) + C(250, 96, 34, "none", "#8a5a3b", 5)
    o += "".join(L(250, 96, 250 + math.cos(math.radians(a)) * 32, 96 + math.sin(math.radians(a)) * 32, "#8a5a3b", 3.2) for a in range(0, 360, 45))
    o += C(250, 96, 7, "#6e4528", INK, 1.8)
    o += lab("Speichenrad", 250, 150, 11)
    return o


# ------------------------------------------------------------------ Werkraum
@bild("werken/werkraum")
def werkraum():
    o = form(d_rr(14, 14, 272, 100, 10), "#f3e6cf", "#e6d4b2", dx=0, dy=0, sw=2.4, innen="".join(C(26 + (k % 22) * 12, 26 + (k // 22) * 12, 1.4, "#d6bf95", None) for k in range(176)))
    # Werkzeuge an der Lochwand
    o += G(form(d_rr(-4, 0, 8, 56, 3), "#c8874a", sw=2) + form("M-14 -10 L14 -10 L16 0 L-12 4 L-18 -2 Z", "#94a3b8", sw=2), 46, 36)
    o += G(form(d_rr(-3, -30, 6, 28, 2), "#94a3b8", sw=1.6) + form(d_rr(-7, 0, 14, 34, 6), GELB, sw=2), 84, 58)
    o += G(form(d_rr(-3, -30, 6, 28, 2), "#94a3b8", sw=1.6) + form(d_rr(-7, 0, 14, 34, 6), BLAU, sw=2), 104, 58)
    o += G(saege_fein(0, 0, .5), 124, 58)
    o += G(P("M0 0 C-6 -10 6 -14 6 -6 M0 0 C6 10 -6 14 -6 6", "none", INK, 3), 230, 60, 1.6) if False else ""
    o += form(d_rr(226, 26, 44, 52, 6), "#ffffff", sw=2, innen=form("M241 52 L255 52 M248 45 L248 59", "none", sh=False, sw=0) + R(244, 40, 8, 24, ROT, 1, None) + R(236, 48, 24, 8, ROT, 1, None))
    # Werkbank
    o += form(d_rr(20, 118, 260, 20, 4), "#e0a868", "#c88a4a", dx=0, dy=-2.5, sw=2.4)
    o += form(d_rr(34, 138, 14, 48, 2), "#c88a4a", sw=2.2) + form(d_rr(252, 138, 14, 48, 2), "#c88a4a", sw=2.2) + form(d_rr(34, 168, 232, 8, 2), "#c88a4a", sw=2)
    # Schraubstock
    o += form(d_rr(196, 100, 40, 18, 3), "#64748b", "#475569", dx=-1.5, dy=0, sw=2.2) + L(186, 108, 196, 108, INK, 3) + C(184, 108, 3, "#94a3b8", INK, 1.4)
    o += brett(60, 104, 56, 14, HOLZ)
    o += G(form(d_rr(-14, -6, 28, 12, 4), "#bfe3f8", sw=1.8) + L(-14, -2, -20, -4, INK, 1.6) + L(14, -2, 20, -4, INK, 1.6), 152, 110)
    return o
