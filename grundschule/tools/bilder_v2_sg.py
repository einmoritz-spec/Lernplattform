"""Schulgarten- und Werken-Bilder (Fassung 2)."""
import math
import random
from kit2 import *  # noqa
from bilder_v2 import (bild, ROT, BLAU, GRUEN, GELB, LILA, ORANGE, TUERKIS, kind, sonne, wolke, regen, flecken,
                       kartoffel, brot, huegel)

TXT = "#1e2633"


def sonnenblume2(x, y, h=110, s=1):
    o = stiel(0, 0, 0, -h, 4, GRD, 4)
    o += G(form("M0 0 C14 -12 34 -10 40 2 C30 10 12 10 0 0 Z", GR, GRD, dx=-2, dy=-1, sw=2.2), 2, -h * .45, 1, -10)
    o += G(form("M0 0 C14 -12 34 -10 40 2 C30 10 12 10 0 0 Z", GR, GRD, dx=-2, dy=-1, sw=2.2), -2, -h * .6, 1, 190)
    for i in range(14):
        o += G(form("M0 0 C5 -6 5 -18 0 -24 C-5 -18 -5 -6 0 0 Z", "#f6c445", "#e0a92a", dx=-1, dy=0, sw=1.8), 0, -h, 1, i * 360 / 14)
    o += kreis(0, -h, 12, "#6b4428", "#4a2e1a", hl=False, sw=2.2, innen=flecken(10, 3, (-8, -h - 8, 8, -h + 8), "#3a2416", (1, 1.6)))
    return G(o, x, y, s)


def salat2(x, y, s=1):
    o = ""
    for a, r in [(-50, 16), (50, 16), (0, 18), (-20, 14), (20, 14)]:
        o += G(form(f"M0 0 C{-r} -4 {-r} {-r * 1.4} 0 {-r * 1.8} C{r} {-r * 1.4} {r} -4 0 0 Z", "#8fd46a", "#6fbf4c", dx=-1.5, dy=-1.5, sw=2), 0, 0, 1, a)
    o += form(d_kreis(0, -12, 9), "#b6e58f", "#8fd46a", dx=-1, dy=-1, sw=2)
    return G(o, x, y, s)


def tomate_pflanze(x, y, s=1, h=90):
    o = form(d_rr(-2, -h - 6, 4, h + 6, 2), "#b8875a", sh=False, sw=1.8)
    o += stiel(0, 0, 3, -h, 4, GRD, 3)
    for i, (yy, sx) in enumerate([(.3, 1), (.5, -1), (.7, 1)]):
        o += G(form("M0 0 C8 -8 20 -8 26 0 C20 6 8 6 0 0 Z", GR, GRD, dx=-1.5, dy=0, sw=2), 2, -h * yy, 1, -20 if sx > 0 else 200)
    for (tx, ty) in [(12, -h * .38), (-12, -h * .58), (14, -h * .78)]:
        o += kreis(tx, ty, 7.5, ROT, sw=2) + P(f"M{tx - 3} {ty - 7} L{tx} {ty - 5} L{tx + 3} {ty - 7}", "none", GRD, 2)
    return G(o, x, y, s)


def beet(x1, x2, y, h=16):
    return form(f"M{x1} {y} C{x1 + 10} {y - h} {x2 - 10} {y - h} {x2} {y} Z", "#9a6b4a", "#7d5338", dx=0, dy=-2.5, sw=2.4,
                innen=flecken(int((x2 - x1) / 8), int(x1), (x1 + 6, y - h + 4, x2 - 6, y - 2), "#7d5338", (1, 1.8)))


def gieskanne2(x, y, s=1, f="#2d9fd6"):
    o = P("M30 -40 C46 -54 60 -52 66 -40", "none", INK, 7) + P("M30 -40 C46 -54 60 -52 66 -40", "none", f, 3.4)
    o += form("M18 -18 L58 -54 L64 -48 L30 -12 Z", f, dunkel(f, .15), dx=0, dy=-1.5, sw=2.2)
    o += form(d_ell(60, -54, 8, 5), dunkel(f, .1), sh=False, sw=2) 
    o += form("M-30 0 L-28 -40 C-28 -46 -24 -48 -18 -48 L18 -48 C24 -48 28 -46 28 -40 L30 0 Z", f, dunkel(f, .15), dx=-3, dy=0, sw=2.6)
    o += P("M-24 -48 C-24 -70 22 -70 22 -48", "none", INK, 7) + P("M-24 -48 C-24 -70 22 -70 22 -48", "none", f, 3.4)
    return G(o, x, y, s)


def spaten(x, y, s=1):
    o = form(d_rr(-3.5, -120, 7, 84, 3), "#c8874a", "#a8703a", dx=-1, dy=0, sw=2.2)
    o += form(d_rr(-12, -128, 24, 8, 3), "#c8874a", sh=False, sw=2.2)
    o += form("M-14 -38 L14 -38 L12 -4 C8 2 -8 2 -12 -4 Z", "#94a3b8", "#7a8698", dx=-2, dy=0, sw=2.4)
    return G(o, x, y, s)


def harke(x, y, s=1):
    o = form(d_rr(-3.5, -128, 7, 112, 3), "#c8874a", "#a8703a", dx=-1, dy=0, sw=2.2)
    o += form(d_rr(-24, -18, 48, 7, 2), "#94a3b8", sh=False, sw=2.2)
    o += "".join(L(-20 + i * 8, -11, -20 + i * 8, 0, INK, 2.6) for i in range(6))
    return G(o, x, y, s)


@bild("schulgarten/apfelbaum")
def apfelbaum():
    o = schatten(150, 184, 128, 7)
    o += laubbaum(124, 184, 1.12, fruechte=ROT)
    # Johannisbeerstrauch
    o += uform([d_kreis(226, 164, 22), d_kreis(250, 156, 24), d_kreis(268, 168, 16)], "#5aae6e", "#46985a", dx=-3, dy=-3,
               innen="".join(C(220 + i * 8, 150 + (i % 3) * 8, 3, "#e2513b", INK, 1) for i in range(7)))
    o += biene2(236, 66, .9, 10)
    return o


@bild("schulgarten/beetplan")
def beetplan():
    o = form(d_rr(18, 16, 264, 168, 12), "#eef6e8", "#dfeed6", dx=0, dy=0, sw=2.6)
    o += R(18, 96, 264, 18, "#e9dcc4", 0, None) + R(140, 16, 20, 168, "#e9dcc4", 0, None)
    o += P(d_rr(18, 16, 264, 168, 12), "none", INK, 2.6)
    beete = [(30, 28, ("salat",)), (170, 28, ("moehre",)), (30, 124, ("blume",)), (170, 124, ("erdbeere",))]
    for (x, y, (art,)) in beete:
        o += form(d_rr(x, y, 100, 58, 8), "#b98a62", "#9a6b4a", dx=0, dy=0, sw=2.4)
        for i in range(3):
            for j in range(2):
                px, py = x + 20 + i * 30, y + 16 + j * 26
                if art == "salat":
                    o += kreis(px, py, 8, "#8fd46a", "#6fbf4c", hl=False, sw=1.8)
                elif art == "moehre":
                    o += "".join(G(form("M0 0 C3 -4 3 -10 0 -14 C-3 -10 -3 -4 0 0 Z", GR, sh=False, sw=1.4), px, py + 6, 1, a) for a in (-25, 0, 25))
                elif art == "blume":
                    o += "".join(G(form("M0 0 C3 -2 3 -6 0 -7 C-3 -6 -3 -2 0 0 Z", ["#ef6f8f", "#f6c445", "#8b5cf6"][(i + j) % 3], sh=False, sw=1.2), px, py, 1, a) for a in range(0, 360, 72)) + C(px, py, 2, "#f6c445", None)
                else:
                    o += kreis(px - 3, py, 5, ROT, sw=1.4, hl=False) + G(form("M0 0 C4 -3 8 -3 10 0 C8 3 4 3 0 0 Z", GR, sh=False, sw=1.2), px + 2, py - 2)
    return o


@bild("schulgarten/blumen")
def blumen():
    o = schatten(150, 184, 126, 7)
    o += sonnenblume2(64, 184, 136, 1)
    o += tulpe2(120, 184, 76, ROT, 1) + tulpe2(146, 184, 86, GELB, 1, -1) + tulpe2(172, 184, 72, LILA, 1)
    o += gaensebluemchen(222, 184, 84, 1.1, "#ef6f8f", "#f6c445", 8)
    o += gaensebluemchen(258, 184, 60, 1.0, "#ffffff", "#f6c445", 12)
    o += gras_boden(24, 280, 184, "#4c9b5d", seed=13, h=12)
    return o


@bild("schulgarten/ernte")
def ernte():
    o = schatten(150, 182, 116, 7)
    o += P("M76 108 C76 40 224 40 224 108", "none", INK, 9) + P("M76 108 C76 40 224 40 224 108", "none", "#e0a868", 5)
    o += moehre2(208, 82, .95, 34) + G(salat2(0, 0, 1.1), 168, 110) + kartoffel(132, 104, 1.15) + apfel(96, 98, 19) + kreis(118, 84, 13, ROT, sw=2.2) + P("M115 72 L118 75 L121 72", "none", GRD, 2)
    korb = "M60 112 L240 112 L222 176 C220 182 214 184 208 184 L92 184 C86 184 80 182 78 176 Z"
    gefl = "".join(L(70 + i * 12, 112, 82 + i * 9, 184, "#c88a4a", 2) for i in range(15)) + "".join(L(60, 124 + j * 14, 240, 124 + j * 14, "#c88a4a", 2) for j in range(4))
    o += form(korb, "#e0a868", "#c88a4a", dx=-3, dy=0, sw=2.6, innen=gefl)
    o += form(d_rr(54, 104, 192, 14, 7), "#e0a868", "#c88a4a", dx=0, dy=-2, sw=2.4)
    return o


@bild("schulgarten/faerben")
def faerben():
    o = schatten(150, 184, 128, 7)
    # Lein (Faser/Öl): blaue Blüten
    for x, h in [(40, 110), (56, 126), (72, 104)]:
        o += stiel(x, 184, x + 2, 184 - h, 2, GRD, 2.4)
        o += "".join(G(form("M0 0 C4 -3 5 -9 0 -11 C-5 -9 -4 -3 0 0 Z", "#6f9ff0", "#4f86d6", dx=-1, dy=0, sw=1.6), x + 2, 184 - h, 1, a) for a in range(0, 360, 72)) + C(x + 2, 184 - h, 2.4, GELB, None)
    o += sonnenblume2(122, 184, 120, .9)
    # Färbetopf mit gefärbtem Stoff
    o += form("M176 120 L260 120 L254 178 C254 182 250 184 246 184 L190 184 C186 184 182 182 182 178 Z", "#8b5cf6", dunkel("#8b5cf6", .18), dx=-3, dy=0, sw=2.6)
    o += form(d_ell(218, 120, 44, 10), "#6d3fd6", sh=False, sw=2.4)
    o += P("M204 116 C200 90 214 76 230 70", "none", INK, 9) + P("M204 116 C200 90 214 76 230 70", "none", "#f6c445", 5)
    for x in (196, 220, 244):
        o += P(f"M{x} 104 C{x - 6} 94 {x + 6} 86 {x} 76", "none", "#cbd5e1", 2.6)
    return o


@bild("schulgarten/gartenarten")
def gartenarten():
    o = ""
    felder = [(10, "#eaf6fd"), (106, "#fdf6e3"), (202, "#eef6e8")]
    for i, (x, bg) in enumerate(felder):
        inn = R(x, 120, 88, 60, "#bfe3c6", 0, None)
        if i == 0:   # Hochbeet
            inn += form(d_rr(x + 12, 112, 64, 40, 4), "#c8874a", "#a8703a", dx=0, dy=-2, sw=2, innen="".join(L(x + 12, 124 + k * 10, x + 76, 124 + k * 10, "#a8703a", 1.4) for k in range(3)))
            inn += G(salat2(0, 0, .6), x + 30, 114) + G(salat2(0, 0, .6), x + 58, 114)
        elif i == 1:  # Obstwiese
            inn += laubbaum(x + 44, 140, .62, fruechte=ROT)
        else:        # Kübel/Töpfe
            for k, c in enumerate([ROT, "#c8874a", GELB]):
                px = x + 20 + k * 24
                inn += G(form("M-10 0 L10 0 L8 18 L-8 18 Z", "#d9774a", sh=False, sw=1.8), px, 132) + stiel(px, 132, px, 110, 0, GRD, 2) + kreis(px, 108, 5, c, sw=1.6, hl=False)
        o += clip(d_rr(x, 30, 88, 140, 12), R(x, 30, 88, 140, bg, 0, None) + inn) + P(d_rr(x, 30, 88, 140, 12), "none", INK, 2.4)
    return o


@bild("schulgarten/gartenjahr")
def gartenjahr():
    o = ""
    q = [(14, 14, "#eaf6e2", "keim"), (152, 14, "#fff5d6", "sommer"), (14, 104, "#fde9dc", "herbst"), (152, 104, "#e8f1fb", "winter")]
    for x, y, bg, art in q:
        inn = ""
        cx, cy = x + 67, y + 41
        if art == "keim":
            inn += form(d_rr(x, y + 58, 134, 30, 0), "#b98a62", sh=False, st=None) + stiel(cx, y + 60, cx, y + 30, 2, GRD, 3)
            inn += G(form("M0 0 C6 -8 18 -8 22 -2 C16 4 6 4 0 0 Z", GR, sh=False, sw=1.8), cx, y + 32, 1, -10) + G(form("M0 0 C6 -8 18 -8 22 -2 C16 4 6 4 0 0 Z", GR, sh=False, sw=1.8), cx, y + 34, 1, 190)
        elif art == "sommer":
            inn += sonne(cx - 28, cy - 6, 14, 8) + G(gieskanne2(0, 0, .5), cx + 26, cy + 26)
        elif art == "herbst":
            inn += apfel(cx - 22, cy + 6, 14) + "".join(G(form(blatt_d(18, 7), f, sh=False, sw=1.6), cx + dx_, cy + dy_, 1, r) for dx_, dy_, r, f in [(16, 14, -40, "#e08a3a"), (34, 0, 30, "#c9562c"), (26, 24, 80, "#e8b84a")])
        else:
            for (sx, sy, r) in [(cx - 26, cy - 8, 10), (cx + 4, cy + 10, 12), (cx + 30, cy - 10, 9)]:
                inn += P(f"M{sx - r} {sy} L{sx + r} {sy} M{sx - r * .5} {sy - r * .87} L{sx + r * .5} {sy + r * .87} M{sx - r * .5} {sy + r * .87} L{sx + r * .5} {sy - r * .87}", "none", "#5b8fd6", 2.6)
        o += clip(d_rr(x, y, 134, 82, 12), R(x, y, 134, 82, bg, 0, None) + inn) + P(d_rr(x, y, 134, 82, 12), "none", INK, 2.4)
    return o


@bild("schulgarten/gemuesebeet")
def gemuesebeet():
    o = schatten(150, 184, 130, 6)
    o += beet(24, 276, 184, 22)
    o += salat2(56, 172, 1.0) + salat2(96, 172, 1.0)
    for x in (140, 160, 180):
        o += G(moehre2(0, 0, .7), x, 186) if False else "".join(G(form("M0 0 C4 -8 5 -20 0 -30 C-5 -20 -4 -8 0 0 Z", GR, GRD, dx=-1, dy=0, sw=2), x, 168, 1, a) for a in (-22, 0, 20)) + form(f"M{x - 7} 168 L{x + 7} 168 L{x} 182 Z", "#f08a3c", sh=False, sw=1.8)
    o += tomate_pflanze(232, 170, 1.05)
    return o


@bild("schulgarten/geraete")
def geraete():
    o = schatten(150, 184, 120, 6)
    o += spaten(64, 184, 1.2) + harke(104, 184, 1.2)
    o += gieskanne2(204, 182, 1.05)
    return o


@bild("schulgarten/keimung")
def keimung():
    o = form("M14 112 C80 104 220 104 286 112 L286 186 C220 192 80 192 14 186 Z", "#b98a62", "#9a6b4a", dx=0, dy=3, sw=2.6, innen=flecken(18, 9, (24, 120, 276, 180), "#9a6b4a", (1.3, 2.2)))
    stufen = [(48, 0), (110, 1), (174, 2), (240, 3)]
    for x, st in stufen:
        o += form(d_ell(x, 140, 10, 7), "#e3c08a", "#c9a06a", dx=-1, dy=-1, sw=2)
        if st >= 1:
            o += P(f"M{x} 146 C{x - 2} 156 {x + 2} 164 {x - 2} {168 + st * 4}", "none", "#f1e4cc", 3) + P(f"M{x} 146 C{x - 2} 156 {x + 2} 164 {x - 2} {168 + st * 4}", "none", INK, 0)
        if st >= 2:
            o += stiel(x, 134, x, 134 - 30 * (st - 1), 2, "#5aa65a", 2.6)
        if st == 2:
            o += P(f"M{x} 106 C{x + 6} 98 {x + 2} 94 {x - 4} 98", "none", "#5aa65a", 3)
        if st == 3:
            o += G(form("M0 0 C8 -10 22 -10 28 -4 C22 4 8 6 0 0 Z", GR, GRD, dx=-1.5, dy=-1, sw=2), x, 74, 1, -14) + G(form("M0 0 C8 -10 22 -10 28 -4 C22 4 8 6 0 0 Z", GR, GRD, dx=-1.5, dy=-1, sw=2), x, 76, 1, 194)
    for i in range(3):
        o += pfeil(68 + i * 64, 60, 90 + i * 64, 60, "#94a3b8", 2.4, 6)
    return o


@bild("schulgarten/klettern")
def klettern():
    o = schatten(150, 186, 100, 6)
    for a, b_ in [(96, 200), (204, 100), (150, 150)]:
        pass
    o += P("M100 186 L150 24 L200 186", "none", INK, 7.5) + P("M100 186 L150 24 L200 186", "none", "#c8874a", 3.8) + L(150, 24, 150, 186, INK, 7.5) + L(150, 24, 150, 186, "#c8874a", 3.8)
    ranke = "M106 176 C130 164 120 148 140 140 C164 130 150 112 128 104 C112 96 136 84 152 78 C172 70 164 56 146 48"
    o += P(ranke, "none", INK, 6.5) + P(ranke, "none", "#4c9b5d", 3)
    for (x, y, r) in [(124, 160, -30), (150, 134, 30), (122, 100, -20), (160, 72, 40), (138, 52, -10)]:
        o += G(form("M0 0 C8 -10 22 -10 28 -2 C22 6 8 6 0 0 Z", GR, GRD, dx=-1.5, dy=-1, sw=2), x, y, 1, r)
    for (x, y) in [(162, 118), (116, 84), (170, 92)]:
        o += form(f"M{x} {y} C{x + 4} {y + 10} {x + 2} {y + 24} {x - 2} {y + 30} C{x - 2} {y + 20} {x - 4} {y + 10} {x} {y} Z", "#7cc25a", sh=False, sw=1.8)
    o += "".join(G(form("M0 0 C3 -3 6 -3 7 0 C6 3 3 3 0 0 Z", ROT, sh=False, sw=1.4), x, y, 1, a) for x, y, a in [(144, 92, 0), (130, 128, 40), (156, 60, -30)])
    return o


@bild("schulgarten/kompost")
def kompost():
    o = schatten(150, 186, 132, 6)
    haufen = "M24 186 C40 120 90 86 150 86 C210 86 260 120 276 186 Z"
    inn = P("M24 150 C80 140 220 140 276 150 L276 190 L24 190 Z", "#5b3f29", None) + P("M24 120 C80 112 220 112 276 120 L276 150 C220 140 80 140 24 150 Z", "#7a5638", None)
    inn += flecken(30, 4, (40, 96, 260, 180), "#3a281c", (1.2, 2.2))
    inn += "".join(G(form(blatt_d(16, 6), f, sh=False, sw=1.4), x, y, 1, r) for x, y, r, f in [(96, 104, -40, "#e08a3a"), (176, 100, 30, "#c9562c"), (140, 96, 80, "#4c9b5d"), (210, 112, -60, "#e8b84a")])
    inn += form("M118 100 C118 92 132 90 134 98 Z", "#e2513b", sh=False, sw=1.6)
    for (x, y) in [(90, 160), (180, 170)]:
        w = f"M{x} {y} q8 -8 16 0 q8 8 16 0 q8 -8 16 0"
        inn += P(w, "none", INK, 7) + P(w, "none", "#e98ca0", 4)
    o += clip(haufen, P(haufen, "#8a6448", None) + inn) + P(haufen, "none", INK, 2.6)
    return o


@bild("schulgarten/kraeuter")
def kraeuter():
    o = schatten(150, 184, 120, 6)
    topf = "M-28 0 L28 0 L22 46 C22 50 18 52 14 52 L-14 52 C-18 52 -22 50 -22 46 Z"
    for i, (x, art) in enumerate([(72, "schnitt"), (150, "basilikum"), (228, "petersilie")]):
        p = ""
        if art == "schnitt":
            for k in range(9):
                p += P(f"M{-16 + k * 4} 0 Q{-16 + k * 4 + (k - 4)} -40 {-16 + k * 5 - 4} {-70 + abs(k - 4) * 4}", "none", INK, 5) + P(f"M{-16 + k * 4} 0 Q{-16 + k * 4 + (k - 4)} -40 {-16 + k * 5 - 4} {-70 + abs(k - 4) * 4}", "none", "#4caf6e", 2.6)
            p += C(-2, -70, 6, "#c4a4f0", INK, 1.6)
        elif art == "basilikum":
            p += stiel(0, 0, 0, -50, 2, GRD, 2.6)
            for (yy, a) in [(-14, -30), (-14, 210), (-30, -20), (-30, 200), (-48, -60), (-48, 240)]:
                p += G(form("M0 0 C6 -10 18 -12 24 -4 C18 6 6 6 0 0 Z", "#5fb35f", "#4a9a4a", dx=-1.5, dy=-1, sw=2), 0, yy, 1, a)
        else:
            for a in (-40, -15, 15, 40):
                p += stiel(0, 0, math.sin(math.radians(a)) * 30, -50 + abs(a) * .3, 0, GRD, 2.2)
                xx, yy = math.sin(math.radians(a)) * 30, -54 + abs(a) * .3
                p += uform([d_kreis(xx - 5, yy, 6), d_kreis(xx + 5, yy, 6), d_kreis(xx, yy - 6, 6)], "#3fa36a", "#2f8a55", dx=-1, dy=-1, sw=1.8)
        o += G(p + form(topf, "#d9774a", "#b85f36", dx=-3, dy=0, sw=2.4) + form(d_rr(-32, -6, 64, 12, 4), "#e08a5a", sh=False, sw=2.4), x, 130)
    return o


@bild("schulgarten/lebensraeume")
def lebensraeume():
    o = schatten(150, 186, 134, 7)
    o += form("M20 186 C20 164 70 156 110 160 C140 164 150 176 146 186 Z", "#8cc9ef", "#6fb6e6", dx=0, dy=2.5, sw=2.4)
    o += P("M36 174 q8 -4 16 0 q8 4 16 0", "none", "#c7e5f8", 2.2)
    for (x, h) in [(30, 60), (40, 76), (136, 56)]:
        o += stiel(x, 176, x + 2, 176 - h, 2, "#5b8a3a", 2.4) + form(d_rr(x - 2.5 + 2, 176 - h - 4, 6, 20, 3), "#7a4a2a", sh=False, sw=1.8)
    # Steinhaufen
    for (x, y, r) in [(180, 176, 16), (206, 178, 14), (194, 160, 13), (226, 176, 11)]:
        o += form(d_ell(x, y, r * 1.2, r), "#a8a29e", "#8a847e", dx=-2, dy=-2, sw=2.2)
    # Totholz
    o += form(d_rr(236, 164, 50, 18, 9), "#8a5a3b", "#6e4528", dx=0, dy=-2, sw=2.4, innen=C(282, 173, 6, "#c9a074", INK, 1.6))
    o += marienkaefer2(256, 158, .55, 20) + G(biene2(0, 0, .7), 98, 70) + schmetterling2(196, 92, .7, rot=10)
    o += gras_boden(60, 290, 186, "#4c9b5d", seed=21, h=10)
    return o


@bild("schulgarten/nuetzlinge")
def nuetzlinge():
    o = schatten(150, 186, 134, 7)
    # Insektenhotel
    o += form("M196 70 L246 40 L296 70 Z", ROT, sw=2.6)
    o += form(d_rr(204, 68, 84, 116, 4), "#c8874a", "#a8703a", dx=-3, dy=0, sw=2.6,
              innen="".join(C(216 + (i % 5) * 15, 86 + (i // 5) * 15, 4.2, "#5b3a24", None) for i in range(20)) + R(208, 150, 76, 28, "#e9c999", 0, None)
              + "".join(L(212 + k * 6, 152, 212 + k * 6, 176, "#b8875a", 2) for k in range(12)))
    # Igel klein
    o += G(igel_klein(), 72, 186, .78)
    o += marienkaefer2(140, 150, .8, 20) + biene2(80, 64, 1.0, 8) + schmetterling2(160, 70, .7, rot=-10)
    return o


def igel_klein():
    o = form("M-60 0 C-62 -30 -36 -50 0 -50 C26 -50 46 -32 54 -14 C58 -6 58 0 52 0 Z", "#ecd2a8", "#d9b886", dx=-2, dy=-2, sw=2.4)
    pts = []
    rnd = random.Random(3)
    for i in range(19):
        t = i / 18
        a = math.radians(175 - 140 * t)
        r = 1 if i % 2 == 0 else 1.22 + rnd.uniform(-.04, .04)
        pts.append((-14 + 50 * r * math.cos(a), -2 - 44 * r * math.sin(a)))
    d = "M" + " L".join(f"{f2(x)} {f2(y)}" for x, y in pts) + " C28 -24 20 -8 14 0 L-62 0 Z"
    o += form(d, "#7a5638", "#5b3f29", dx=-2, dy=-2, sw=2.4, innen="".join(L(-50 + i * 7, -10 - (i % 3) * 8, -56 + i * 7, -22 - (i % 3) * 8, "#e9d6b8", 1.6) for i in range(10)))
    o += C(34, -26, 3, INK, None) + form(d_kreis(56, -8, 4.5), "#2b2321", sh=False, sw=1.8)
    return o


@bild("schulgarten/samentuete")
def samentuete():
    o = schatten(140, 182, 100, 6)
    o += form("M80 30 L200 30 L200 172 L80 172 Z", "#f6efe2", "#e7dcc6", dx=-3, dy=-3, sw=2.6,
              innen=P("M80 30 L140 60 L200 30", "none", "#d9cbb0", 2) + form(d_rr(96, 70, 88, 72, 6), "#fff9e8", sh=False, sw=2) + R(96, 150, 88, 10, ROT, 3, None))
    o += G(sonnenblume2(0, 0, 50, 1), 140, 140)
    for (x, y, r) in [(232, 160, 20), (246, 172, -30), (222, 176, 60), (256, 156, 10), (240, 148, -60)]:
        o += G(form("M0 -7 C4 -4 4 4 0 7 C-4 4 -4 -4 0 -7 Z", "#3a3530", sh=False, sw=1.4, innen=L(0, -5, 0, 5, "#d6d3d1", 1.2)), x, y, 1, r)
    return o


# ---------------------------------------------------------------- Werken (ausgewählte neu gezeichnet)
def schaf(x, y, s=1):
    o = ""
    for bx in (-22, -8, 14, 28):
        o += form(d_rr(bx - 4, -20, 8, 22, 3), "#3a3530", sh=False, sw=1.8)
    wolle = [d_kreis(-30, -38, 16), d_kreis(-10, -48, 18), d_kreis(12, -46, 17), d_kreis(30, -36, 15), d_kreis(0, -28, 20), d_kreis(-22, -24, 14), d_kreis(22, -24, 14)]
    o += uform(wolle, "#f6f1e7", "#e3dccd", dx=-2.5, dy=-2.5)
    o += form(d_ell(44, -40, 12, 15), "#3a3530", sh=False, sw=2.2, innen=C(48, -44, 2.4, "#fff", None))
    o += form(d_ell(34, -50, 7, 4), "#3a3530", sh=False, sw=1.8)
    return G(o, x, y, s)


def baumwollpflanze(x, y, s=1):
    o = stiel(0, 0, 0, -90, 4, "#6b8a3a", 3)
    o += stiel(0, -50, -26, -78, 0, "#6b8a3a", 2.4) + stiel(0, -40, 26, -68, 0, "#6b8a3a", 2.4)
    for (bx, by) in [(0, -96), (-28, -84), (28, -74)]:
        o += form(f"M{bx - 10} {by + 6} L{bx} {by + 16} L{bx + 10} {by + 6} Z", "#7a5638", sh=False, sw=1.8)
        o += uform([d_kreis(bx - 7, by, 8), d_kreis(bx + 7, by, 8), d_kreis(bx, by - 8, 8)], "#ffffff", "#e5e7eb", dx=-1.5, dy=-1.5, sw=2)
    o += G(form("M0 0 C8 -10 22 -10 26 -2 C20 6 8 6 0 0 Z", GR, GRD, dx=-1, dy=0, sw=1.8), 0, -24, 1, -20)
    return G(o, x, y, s)


@bild("werken/wolle-baumwolle", 240, 160)
def wolle_baumwolle():
    o = schatten(66, 118, 50, 4) + schaf(62, 116, 1.0) + baumwollpflanze(176, 118, .95)
    o += T("Wolle", 62, 138, 14, TXT, "middle", 800) + T("vom Schaf", 62, 152, 10, "#6b7280", "middle", 700)
    o += T("Baumwolle", 176, 138, 14, TXT, "middle", 800) + T("von der Pflanze", 176, 152, 10, "#6b7280", "middle", 700)
    return o


@bild("werken/knoten", 240, 160)
def knoten():
    o = ""
    # Überhandknoten
    k = "M10 60 C30 60 44 58 56 48 C68 36 58 22 48 30 C38 38 46 56 62 62 C78 68 92 62 104 62"
    o += P(k, "none", INK, 8) + P(k, "none", GELB, 4.6)
    o += T("Überhandknoten", 57, 92, 11, TXT, "middle", 800)
    # Kordel (verdreht)
    for i in range(8):
        x = 136 + i * 11
        o += P(f"M{x} 66 C{x + 4} 54 {x + 8} 54 {x + 11} 66", "none", INK, 7) + P(f"M{x} 66 C{x + 4} 54 {x + 8} 54 {x + 11} 66", "none", BLAU, 3.8)
        o += P(f"M{x} 54 C{x + 4} 66 {x + 8} 66 {x + 11} 54", "none", INK, 7) + P(f"M{x} 54 C{x + 4} 66 {x + 8} 66 {x + 11} 54", "none", "#7fa7e6", 3.8)
    o += T("Kordel", 180, 92, 11, TXT, "middle", 800)
    # Dreier-Zopf
    zopf = ""
    for i in range(6):
        y = 108 + i * 8
        for j, f in enumerate([ROT, GELB, GRUEN]):
            if (i + j) % 3 == 0:
                zopf += P(f"M{24 + j * 0} {y}", "none", f, 0)
    for i in range(7):
        x = 20 + i * 12
        f = [ROT, GELB, GRUEN][i % 3]
        zopf += G(form(d_ell(0, 0, 8, 5), f, sh=False, sw=1.8), x, 126 + (4 if i % 2 else -4), 1, 30 if i % 2 else -30)
    o += zopf + T("Dreier-Zopf", 57, 152, 11, TXT, "middle", 800)
    # Fadenlegen
    sp = "M180 126 m-14 0 a14 14 0 1 1 28 0 a10 10 0 1 1 -20 0 a6 6 0 1 1 12 0"
    o += form(d_rr(136, 106, 88, 38, 6), "#ffffff", sh=False, sw=2.2) + P("M150 126 C154 116 158 116 162 126 S170 136 174 126", "none", ROT, 3) + P("M184 126 a10 10 0 1 1 20 0 a6 6 0 1 1 -12 0", "none", LILA, 3)
    o += T("Fadenlegen", 180, 158, 11, TXT, "middle", 800)
    return o


@bild("werken/kran", 300, 200)
def kran():
    o = schatten(150, 188, 110, 6)
    # Turm (Gitter)
    tx = 118
    o += form(d_rr(tx - 10, 46, 20, 140, 2), "#f6c445", "#d9a21b", dx=-2, dy=0, sw=2.4,
              innen="".join(L(tx - 10, 50 + i * 14, tx + 10, 64 + i * 14, "#b8841e", 2) for i in range(10)))
    o += form(d_rr(tx - 24, 182, 48, 8, 2), "#64748b", sh=False, sw=2.2)
    # Ausleger und Gegenausleger
    o += form(d_rr(56, 40, 228, 10, 2), "#f6c445", "#d9a21b", dx=0, dy=-2, sw=2.4, innen="".join(L(60 + i * 12, 40, 66 + i * 12, 50, "#b8841e", 1.6) for i in range(19)))
    o += form("M112 40 L118 18 L124 40 Z", "#f6c445", sw=2.2) + L(118, 18, 280, 40, INK, 1.8) + L(118, 18, 62, 40, INK, 1.8)
    o += form(d_rr(58, 50, 34, 26, 3), "#64748b", "#475569", dx=-2, dy=0, sw=2.4)     # Gegengewicht
    o += form(d_rr(126, 48, 18, 16, 3), "#cfe0fb", sh=False, sw=2.2)                  # Kabine
    o += form(d_rr(214, 50, 22, 10, 2), "#475569", sh=False, sw=2.2)                  # Laufkatze
    o += L(225, 60, 225, 136, INK, 2) + P("M225 136 C225 144 233 144 233 138", "none", INK, 2.6)
    o += form(d_rr(206, 140, 38, 30, 3), "#c8874a", "#a8703a", dx=-2, dy=-2, sw=2.4)  # Last
    o += T("Gegengewicht", 75, 92, 12, TXT, "middle", 800) + T("Ausleger", 176, 70, 12, TXT, "middle", 800) + T("Laufkatze", 254, 76, 12, TXT, "start", 800) if False else ""
    o += T("Gegengewicht", 75, 92, 12, TXT, "middle", 800) + T("Ausleger", 176, 68, 12, TXT, "middle", 800) + T("Laufkatze", 226, 78, 11, TXT, "start", 800) if False else ""
    o += T("Gegengewicht", 75, 92, 12, TXT, "middle", 800) + T("Ausleger", 180, 68, 12, TXT, "middle", 800)
    o += T("Laufkatze", 248, 82, 12, TXT, "middle", 800) if False else T("Laufkatze", 225, 14, 12, TXT, "middle", 800) + L(225, 18, 225, 48, "#94a3b8", 1.2)
    o += T("Turm", 136, 130, 12, TXT, "start", 800) + T("Last", 225, 188, 12, TXT, "middle", 800)
    return o


def regel_karte(x, y, w, h, titel, inhalt):
    o = form(d_rr(x, y, w, h, 10), "#ffffff", "#eef2f7", dx=-2, dy=-2, sw=2.2, innen=inhalt)
    return o + T(titel, x + w / 2, y + h - 9, 8.4 if len(titel) > 13 else 9.5, TXT, "middle", 800)


@bild("werken/regeln", 240, 160)
def regeln():
    o = ""
    W, H = 72, 70
    pos = [(8, 6), (84, 6), (160, 6), (8, 84), (84, 84), (160, 84)]
    hc = HAUT[1]
    k1 = G(form(d_kreis(0, 0, 14), hc, sw=2) + form("M-15 -2 C-16 -18 16 -18 15 -2 C10 -10 -10 -10 -15 -2 Z", "#6b4428", sh=False, sw=2) + form("M12 -6 C24 -6 26 6 18 10 C18 4 14 0 12 -2 Z", "#6b4428", sh=False, sw=2) + C(15, -6, 3, ROT, INK, 1.4), 44, 30)
    k2 = G(form("M-24 -6 C-24 -14 -16 -14 -12 -14 L12 -14 C16 -14 24 -14 24 -6 L24 2 C24 8 18 10 12 8 L4 4 L-4 4 L-12 8 C-18 10 -24 8 -24 2 Z", "#bfe3f8", "#9fd0ef", dx=-1, dy=-1, sw=2.2) + L(-24, -8, -30, -10, INK, 2) + L(24, -8, 30, -10, INK, 2), 120, 32)
    k3 = G(form(d_rr(-4, -26, 8, 24, 3), GELB, sw=1.8) + P("M-2 -2 L-1 16 L1 16 L2 -2 Z", "#94a3b8", INK, 1.6) + pfeil(14, -18, 14, 14, GRUEN, 2.6, 6), 196, 36)
    k4 = G(form(d_rr(-14, -10, 28, 20, 3), "#e0a868", sw=1.8) + C(-24, 0, 5, hc, INK, 1.6) + pfeil(16, 0, 30, 0, GRUEN, 2.6, 6), 42, 112)
    k5 = G(form(d_rr(-22, 0, 44, 10, 2), "#94a3b8", sw=1.8) + form(d_rr(-14, -12, 28, 12, 2), "#e0a868", sw=1.8) + form(d_rr(-28, -14, 8, 26, 2), "#64748b", sw=1.8) + form(d_rr(20, -14, 8, 26, 2), "#64748b", sw=1.8), 120, 112)
    k6 = G(form(d_rr(-24, -18, 48, 34, 3), "#e9dcc4", sw=1.8) + L(-14, -12, -14, 10, INK, 3) + form(d_rr(-18, -14, 8, 6, 1), "#94a3b8", sh=False, sw=1.4) + L(0, -12, 0, 10, "#c8874a", 3) + L(14, -12, 14, 10, BLAU, 3), 196, 110)
    for (x, y), t, k in zip(pos, ["Haare binden", "Schutzbrille", "Spitze nach unten", "vom Körper weg", "einspannen", "aufräumen"], [k1, k2, k3, k4, k5, k6]):
        o += regel_karte(x, y, W, H, t, k)
    return o


@bild("werken/ton", 240, 160)
def ton():
    o = schatten(120, 128, 104, 5)
    f = "#c9744a"
    o += kreis(46, 96, 26, f, dunkel(f, .18), sw=2.4)
    o += form("M88 82 L152 82 C152 110 136 124 120 124 C104 124 88 110 88 82 Z", f, dunkel(f, .18), dx=-3, dy=-2, sw=2.4) + form(d_ell(120, 82, 32, 8), dunkel(f, .22), sh=False, sw=2.4)
    for i in range(5):
        y = 120 - i * 12
        o += form(d_rr(170, y - 10, 52, 12, 6), f, dunkel(f, .18), dx=-1.5, dy=-2, sw=2.2)
    o += T("Tonkugel", 46, 146, 11, TXT, "middle", 800) + T("Daumenschale", 120, 146, 11, TXT, "middle", 800) + T("Aufbau aus", 196, 146, 11, TXT, "middle", 800) + T("Würsten", 196, 158, 11, TXT, "middle", 800)
    return o
