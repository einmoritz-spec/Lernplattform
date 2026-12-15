"""Unterricht gestalten → Klassenleben: je ein Kartenbild pro Kategorie (Stil wie die Fachkarten der Startseite)."""
import math
from pathlib import Path
from kit import *
from kit import HAUT, HAAR
from svgkit import svg, T

B = {}
ORDNER = {}
SW, SH = 600, 390


def karte(name, inhalt, oben, unten):
    v = uid("v")
    B[name] = svg(f'<defs>{verlauf(v, oben, unten)}</defs>' + R(0, 0, SW, SH, f"url(#{v})", 0, None) + inhalt, SW, SH)
    ORDNER[name] = "gestalten"


def boden(y, f, hell):
    return R(-10, y, SW + 20, SH - y + 10, f, 0, INK) + R(-10, y, SW + 20, 12, hell, 0, INK)


def karteikarte(x, y, w, h, inhalt="", f="#ffffff", rot=0, r=8):
    return G(R(-w / 2 + 3, -h / 2 + 5, w, h, "#1e2633", r, None, extra=' opacity=".16"') + R(-w / 2, -h / 2, w, h, f, r, INK, 2.4) + inhalt, x, y, 1, rot)


def stern(x, y, r=14, f="#ffc93c", rot=0, sw=2.2):
    pts = []
    for i in range(10):
        a = math.radians(-90 + i * 36)
        rr = r if i % 2 == 0 else r * .45
        pts.append(f"{x + rr * math.cos(a):.1f} {y + rr * math.sin(a):.1f}")
    return G(P("M" + " L".join(pts) + "Z", f, INK, sw), 0, 0, 1, 0) if not rot else f'<g transform="rotate({rot} {x} {y})">{P("M" + " L".join(pts) + "Z", f, INK, sw)}</g>'


def note(x, y, s=1, f=INK):
    return G(E(0, 0, 7, 5.5, f, None, rot=-20) + L(6, -2, 6, -30, f, 2.6) + P("M6 -30 Q14 -26 16 -16", "none", f, 2.6), x, y, s)


def smiley(x, y, r, f, mund):
    m = {"froh": f"M{-r*.45} {r*.15} Q0 {r*.6} {r*.45} {r*.15}", "mittel": f"M{-r*.4} {r*.3} L{r*.4} {r*.3}",
         "traurig": f"M{-r*.45} {r*.45} Q0 {r*.05} {r*.45} {r*.45}"}[mund]
    return G(C_(0, 0, r, f, INK, 2.4) + C_(-r * .35, -r * .2, r * .1, INK, None) + C_(r * .35, -r * .2, r * .1, INK, None) + P(m, "none", INK, 2.4), x, y)


# ------------------------------------------------------------------ 1 Begrüßung und Abschied
def begruessung():
    o = sonne(520, 64, 28) + wolke(110, 58, .8)
    # Klassentür
    o += R(250, 86, 120, 214, "#f3e2c4", 6, INK) + R(264, 100, 92, 200, "#4f86e8", 4, INK)
    o += R(278, 116, 64, 54, "#bcd6fb", 3, INK, 2) + C_(342, 214, 5, "#ffc93c", INK, 2)
    o += R(268, 66, 84, 26, "#ffffff", 6, INK) + T("2b", 310, 86, 20, "#2d6cdf")
    o += boden(298, "#f0d9b0", "#f7e8cc")
    o += schatten(170, 300, 40) + schatten(450, 300, 40)
    o += kind(170, 300, 1.25, HAUT[1], HAAR[1], "#e2513b", "#2b3d66", "zopf", "oben", 1)
    o += kind(450, 300, 1.25, HAUT[0], HAAR[2], "#23935a", "#3b4a70", "kurz", "oben", -1)
    o += sprechblase(118, 118, 150, 52, "Hallo!", 1, "#ffffff", 24)
    o += sprechblase(486, 118, 170, 52, "Tschüss!", 1, "#ffffff", 24)
    o += note(66, 210, .9, "#8b5cf6") + note(548, 214, .8, "#e2513b")
    karte("gestalten-begruessung", o, "#fff6e3", "#fdecc8")


# ------------------------------------------------------------------ 2 Stundeneinstieg
def einstieg():
    o = boden(316, "#e8d7bd", "#f2e5d0")
    # Tafel
    o += R(70, 40, 460, 250, "#9a6b4a", 10, INK) + R(86, 56, 428, 218, "#2f6b52", 4, INK)
    o += T("?", 196, 210, 140, "#ffffff", "middle", 800)
    kr = ' stroke-linecap="round" opacity=".9"'
    o += T("Zahl des Tages", 400, 104, 24, "#fef3c7", "middle", 700)
    o += T("24", 400, 176, 64, "#ffd45c", "middle", 800)
    o += P("M330 206 Q400 220 470 204", "none", "#fef3c7", 3, kr)
    o += R(86, 274, 428, 12, "#b98a5a", 3, INK) + R(130, 268, 34, 10, "#ffffff", 2, INK, 1.8) + R(180, 270, 26, 8, "#ffd45c", 2, INK, 1.8)
    # Glühbirne
    o += G(C_(0, 0, 30, "#ffe27a", INK) + R(-14, 26, 28, 20, "#c9c3b8", 4, INK, 2.2) + L(-14, 34, 14, 34, INK, 1.8)
           + P("M-8 6 Q0 -10 8 6", "none", "#f0a01c", 2.4)
           + "".join(L(math.cos(math.radians(a)) * 40, math.sin(math.radians(a)) * 40, math.cos(math.radians(a)) * 52, math.sin(math.radians(a)) * 52, "#f0a01c", 3) for a in (-160, -125, -90, -55, -20)),
           548, 112, 1, 10)
    o += karteikarte(530, 330, 90, 52, T("7 · 8", 0, 10, 26, "#2d6cdf"), "#ffffff", -6)
    karte("gestalten-einstieg", o, "#eef6f1", "#dcefe4")


# ------------------------------------------------------------------ 3 Tagesrituale
def tagesrituale():
    o = boden(318, "#e6dcf6", "#efe8fa")
    # Tagesplan an der Wand
    o += R(56, 44, 250, 252, "#ffffff", 12, INK) + R(56, 44, 250, 44, "#8b5cf6", 12, INK) + R(56, 72, 250, 16, "#8b5cf6", 0, None)
    o += L(56, 88, 306, 88, INK, 2.4) + T("Heute", 181, 76, 24, "#ffffff")
    zeilen = [("#2d6cdf", "Kreis"), ("#e2513b", "Mathe"), ("#23935a", "Pause"), ("#f08a3c", "Lesen")]
    for i, (f, t) in enumerate(zeilen):
        y = 104 + i * 46
        o += R(74, y, 36, 36, f, 8, INK, 2.2) + T(t, 128, y + 26, 22, INK, "start", 700)
        o += C_(282, y + 18, 8, "#c4f0d2" if i < 2 else "#ffffff", INK, 2)
        if i < 2:
            o += P(f"M277 {y+18} l4 4 l7 -8", "none", "#17693f", 2.4)
    o += C_(92, 122, 7, "#ffffff", None) + R(84, 160, 16, 16, "#ffffff", 3, None) + P("M92 196 l8 14 h-16Z", "#ffffff", None) + R(84, 252, 16, 12, "#ffffff", 2, None)
    # Uhr
    o += C_(440, 100, 56, "#ffffff", INK, 3) + C_(440, 100, 48, "none", "#c9c3b8", 2)
    o += "".join(L(440 + math.cos(math.radians(a)) * 42, 100 + math.sin(math.radians(a)) * 42, 440 + math.cos(math.radians(a)) * 48, 100 + math.sin(math.radians(a)) * 48, INK, 2.4) for a in range(0, 360, 30))
    o += L(440, 100, 440, 66, INK, 3.4) + L(440, 100, 466, 112, INK, 3.4) + C_(440, 100, 4, INK, None)
    # Kalender
    o += R(372, 186, 136, 118, "#ffffff", 10, INK) + R(372, 186, 136, 34, "#e2513b", 10, INK) + R(372, 206, 136, 14, "#e2513b", 0, None)
    o += L(372, 220, 508, 220, INK, 2.4) + T("Montag", 440, 210, 18, "#ffffff") + T("14", 440, 286, 54, INK)
    o += R(398, 176, 8, 22, "#c9c3b8", 3, INK, 2) + R(474, 176, 8, 22, "#c9c3b8", 3, INK, 2)
    o += stern(540, 268, 16, "#ffc93c", 12)
    karte("gestalten-tagesrituale", o, "#f6f1fd", "#ece3fb")


# ------------------------------------------------------------------ 4 Ruhe und Aufmerksamkeit
def ruhe():
    o = boden(300, "#d7eaf4", "#e6f2f9")
    # Klangschale auf Kissen
    o += schatten(220, 304, 110)
    o += P("M118 296 Q120 262 220 258 Q320 262 322 296 Q300 312 220 312 Q140 312 118 296Z", "#ef8fa8", INK)
    o += P("M134 262 Q140 196 220 192 Q300 196 306 262 Q260 276 220 276 Q180 276 134 262Z", "#e0a64a", INK)
    o += E(220, 200, 86, 16, "#f3c66b", INK) + E(220, 202, 70, 10, "#b8822c", None, extra=' opacity=".5"')
    o += P("M160 236 Q220 248 282 236", "none", "#fff1c9", 3, ' opacity=".8"')
    # Schlägel
    o += G(R(-6, -70, 12, 110, "#9a6b4a", 6, INK, 2.2) + E(0, -70, 14, 16, "#7a5232", INK, 2.2), 336, 262, 1, 38)
    # Klangwellen
    for i, r in enumerate((44, 74, 104)):
        o += P(f"M{220 - r} {150 - i*4} Q220 {150 - r * .9} {220 + r} {150 - i*4}", "none", "#4f86e8", 3, f' opacity="{.9 - i * .25}"')
    # Geräuschampel
    o += R(450, 40, 92, 220, "#3a3f4b", 16, INK) + R(486, 260, 20, 44, "#3a3f4b", 2, INK)
    for i, (f, an) in enumerate((("#e2513b", False), ("#ffc93c", False), ("#3fbf6a", True))):
        cy = 86 + i * 64
        if an:
            o += C_(496, cy, 36, "#3fbf6a", None, extra=' opacity=".25"')
        o += C_(496, cy, 24, f if an else f, INK, 2.4, '' if an else ' opacity=".35"')
    o += T("Pst!", 90, 96, 34, "#2d6cdf") + P("M64 112 q26 10 54 0", "none", "#2d6cdf", 2.4, ' opacity=".6"')
    karte("gestalten-ruhe", o, "#eef6fc", "#dcebf7")


# ------------------------------------------------------------------ 5 Bewegung und Entspannung
def bewegung():
    o = sonne(526, 62, 26)
    o += P("M-10 270 Q200 246 400 262 T620 256 V400 H-10Z", "#a9d98a", INK)
    # Matte
    o += P("M110 312 L500 312 L540 352 L70 352Z", "#7fb4f0", INK) + L(86, 340, 520, 340, "#4f86e8", 2, ' opacity=".6"')
    o += schatten(220, 314, 40) + schatten(380, 314, 40)
    o += kind(220, 316, 1.3, HAUT[2], HAAR[1], "#f08a3c", "#2b3d66", "locken", "oben", 1)
    # zweites Kind: beide Arme oben
    k = kind(380, 316, 1.3, HAUT[0], HAAR[3], "#8b5cf6", "#3b4a70", "lang", "oben", -1)
    o += k + G(P("M17 -72 Q30 -90 30 -110", "none", INK, 10) + P("M17 -72 Q30 -90 30 -110", "none", "#8b5cf6", 6) + C_(30, -112, 5.5, HAUT[0], INK, 2), 380, 316, 1.3)
    # Bewegungslinien
    o += P("M150 120 q-14 -10 -6 -26 M168 106 q-6 -16 6 -26", "none", INK, 2.4, ' opacity=".5"')
    o += P("M450 120 q14 -10 6 -26 M432 106 q6 -16 -6 -26", "none", INK, 2.4, ' opacity=".5"')
    # Ball
    o += G(C_(0, 0, 26, "#ffffff", INK) + P("M-26 0 Q0 -10 26 0 M0 -26 Q-10 0 0 26", "none", "#e2513b", 3) + P("M-18 -18 Q0 -4 18 -18", "none", "#2d6cdf", 3), 530, 300)
    o += note(80, 180, .9, "#23935a") + note(560, 176, .8, "#8b5cf6")
    karte("gestalten-bewegung", o, "#e6f5fd", "#f0f9e8")


# ------------------------------------------------------------------ 6 Spiele
def spiele():
    o = boden(250, "#f6d6c8", "#fbe6dc")
    # Spielbrett (schräg)
    brett = R(-170, -96, 340, 192, "#fff6e3", 14, INK, 3)
    feld = ["#e2513b", "#ffc93c", "#23935a", "#2d6cdf"]
    pfad = [(-130, -60), (-90, -60), (-50, -60), (-10, -60), (30, -60), (70, -60), (110, -60), (130, -20), (110, 20), (70, 20), (30, 20), (-10, 20), (-50, 20), (-90, 20), (-130, 50), (-90, 64), (-50, 64), (-10, 64), (30, 64), (70, 64), (110, 64)]
    for i, (x, y) in enumerate(pfad):
        brett += C_(x, y, 14, feld[i % 4], INK, 2.2)
    brett += R(118, 46, 40, 40, "#ffffff", 8, INK, 2.2) + stern(138, 66, 13, "#ffc93c")
    o += schatten(290, 306, 190, 24) + G(brett, 290, 196, 1, -6)
    # Figuren
    def figur(x, y, f):
        return G(P("M-14 0 Q-14 -10 -6 -14 L-8 -30 Q0 -40 8 -30 L6 -14 Q14 -10 14 0Z", f, INK, 2.4) + C_(0, -38, 10, f, INK, 2.4) + C_(-3, -41, 3, "#ffffff", None, extra=' opacity=".6"'), x, y)
    o += figur(222, 140, "#e2513b") + figur(352, 206, "#2d6cdf") + figur(184, 232, "#23935a")
    # Würfel und Karten
    o += wuerfel_spiel(530, 312, 58, 6, 14) + wuerfel_spiel(470, 336, 46, 3, -10)
    o += karteikarte(70, 292, 64, 88, T("A", 0, 12, 38, "#e2513b"), "#ffffff", -14) + karteikarte(112, 300, 64, 88, T("7", 0, 12, 38, "#2d6cdf"), "#ffffff", 6)
    karte("gestalten-spiele", o, "#fff1ea", "#fde3d6")


# ------------------------------------------------------------------ 7 Gruppen bilden
def gruppen():
    o = boden(310, "#e9e3d6", "#f3eee4")
    # Puzzleteile (2x2), leicht auseinander
    def teil(f, nase_r, nase_u, loch_l, loch_o):
        d = "M-50 -50"
        d += " L-12 -50 C-14 -66 14 -66 12 -50 L50 -50" if not loch_o else " L-12 -50 C-14 -34 14 -34 12 -50 L50 -50"
        d += " L50 -12 C66 -14 66 14 50 12 L50 50" if nase_r else " L50 50"
        d += " L12 50 C14 66 -14 66 -12 50 L-50 50" if nase_u else " L-50 50"
        d += " L-50 12 C-34 14 -34 -14 -50 -12 Z" if loch_l else " Z"
        return P(d, f, INK, 2.6)
    o += G(teil("#e2513b", True, True, False, False), 180, 110, 1, -6)
    o += G(teil("#2d6cdf", False, True, True, False), 300, 104, 1, 5)
    o += G(teil("#ffc93c", True, False, False, True), 176, 232, 1, 4)
    o += G(teil("#23935a", False, False, True, True), 304, 228, 1, -5)
    # Becher mit Losstäbchen
    o += schatten(470, 314, 50)
    farben = ["#e2513b", "#2d6cdf", "#ffc93c", "#23935a", "#8b5cf6"]
    for i, f in enumerate(farben):
        x = 444 + i * 13
        rot = -12 + i * 6
        o += G(R(-6, -150, 12, 150, "#f3d7a8", 6, INK, 2.2) + R(-6, -150, 12, 34, f, 6, INK, 2.2), x, 300, 1, rot)
    o += P("M418 220 L522 220 L510 316 L430 316Z", "#ffffff", INK) + R(412, 212, 116, 16, "#e9edf5", 6, INK)
    o += P("M436 250 h68 M440 282 h60", "none", "#c7d8f6", 3)
    karte("gestalten-gruppen", o, "#fbf8f1", "#f2ece0")


# ------------------------------------------------------------------ 8 Kooperative Lernformen
def kooperativ():
    o = boden(334, "#dff1e7", "#ebf7f0")
    o += kind(206, 332, 1.3, HAUT[3], HAAR[1], "#2d6cdf", "#2b3d66", "kurz", "unten", 2)
    o += kind(394, 332, 1.3, HAUT[1], HAAR[4], "#e2513b", "#3b4a70", "zopf", "unten", -2)
    # Tisch (vor den Kindern)
    o += R(80, 274, 440, 18, "#c98d5a", 4, INK) + R(104, 292, 14, 44, "#a47447", 2, INK) + R(482, 292, 14, 44, "#a47447", 2, INK)
    # Heft auf dem Tisch
    o += G(R(-50, -14, 100, 22, "#ffffff", 3, INK, 2.2) + L(0, -14, 0, 8, INK, 2) + P("M-40 -4 h30 M10 -4 h30", "none", "#c7d8f6", 2), 300, 270)
    # Denk- und Sprechblasen
    o += C_(130, 76, 40, "#ffffff", INK) + C_(156, 124, 9, "#ffffff", INK, 2.2) + C_(170, 142, 5, "#ffffff", INK, 2)
    o += G(C_(0, 0, 14, "#ffe27a", INK, 2.2) + R(-7, 12, 14, 9, "#c9c3b8", 2, INK, 1.8), 130, 72)
    o += sprechblase(290, 60, 92, 56, "1", 1, "#e9f2ff", 30, "#2d6cdf")
    o += sprechblase(440, 72, 92, 56, "2", 1, "#fdeceb", 30, "#e2513b")
    o += P("M338 50 Q364 32 390 48", "none", "#23935a", 3) + P("M384 42 l7 7 l-9 3", "none", "#23935a", 3)
    karte("gestalten-kooperativ", o, "#eef9f3", "#dcf1e5")


# ------------------------------------------------------------------ 9 Stundenabschluss und Feedback
def abschluss():
    o = boden(320, "#fbe9c8", "#fdf2dd")
    # Zielscheibe
    for r, f in ((112, "#ffffff"), (82, "#fde3d6"), (52, "#f6a597"), (24, "#e2513b")):
        o += C_(200, 182, r, f, INK)
    o += L(88, 182, 312, 182, INK, 1.6, ' opacity=".4"') + L(200, 70, 200, 294, INK, 1.6, ' opacity=".4"')
    for x, y, f in ((196, 172, "#2d6cdf"), (222, 196, "#23935a"), (170, 206, "#ffc93c"), (238, 150, "#8b5cf6"), (150, 150, "#2d6cdf")):
        o += C_(x, y, 7, f, INK, 2)
    o += R(196, 294, 8, 40, "#9a6b4a", 2, INK, 2)
    # Smiley-Karten
    o += karteikarte(420, 96, 92, 76, smiley(0, 0, 24, "#3fbf6a", "froh"), "#ffffff", -4)
    o += karteikarte(470, 186, 92, 76, smiley(0, 0, 24, "#ffc93c", "mittel"), "#ffffff", 5)
    o += karteikarte(420, 276, 92, 76, smiley(0, 0, 24, "#f08a6c", "traurig"), "#ffffff", -3)
    # Exit-Ticket
    o += G(P("M-46 -30 H46 V-8 a8 8 0 0 0 0 16 V30 H-46 V8 a8 8 0 0 0 0 -16Z", "#ffe7a0", INK, 2.4) + T("EXIT", 0, 8, 20, "#e2513b") + P("M-26 -30 V30", "none", INK, 1.6, ' stroke-dasharray="4 5"'), 548, 300, 1, 12)
    karte("gestalten-abschluss", o, "#fffaf0", "#fdeed3")


# ------------------------------------------------------------------ 10 Klassenführung
def klassenfuehrung():
    o = boden(324, "#dfe6f4", "#ebf0f9")
    # Plakat „Unsere Regeln“
    o += R(70, 38, 230, 270, "#ffffff", 10, INK) + R(70, 38, 230, 50, "#2d6cdf", 10, INK) + R(70, 66, 230, 22, "#2d6cdf", 0, None) + L(70, 88, 300, 88, INK, 2.4)
    o += T("Unsere Regeln", 185, 72, 22, "#ffffff")
    for i in range(4):
        y = 116 + i * 46
        o += C_(100, y, 13, "#c4f0d2", INK, 2.2) + P(f"M94 {y} l5 5 l9 -10", "none", "#17693f", 2.8)
        o += R(124, y - 6, 150 - (i % 2) * 40, 12, "#e9edf5", 6, None)
    o += C_(86, 50, 6, "#e2513b", INK, 2) + C_(284, 50, 6, "#e2513b", INK, 2)
    # Sternchen-Leiste
    o += R(336, 60, 210, 70, "#fff6e3", 12, INK)
    for i in range(5):
        o += stern(366 + i * 38, 95, 15, "#ffc93c" if i < 3 else "#ffffff")
    # Klassenrat: Tisch mit Glocke und Sprechblasen
    o += R(330, 236, 230, 16, "#c98d5a", 4, INK) + R(350, 252, 12, 60, "#a47447", 2, INK) + R(528, 252, 12, 60, "#a47447", 2, INK)
    o += G(P("M-26 0 Q-26 -34 0 -36 Q26 -34 26 0Z", "#ffc93c", INK) + R(-32, -4, 64, 8, "#e0a64a", 3, INK, 2) + C_(0, -40, 5, "#e0a64a", INK, 2), 400, 232)
    o += sprechblase(486, 186, 84, 48, "…", 1, "#ffffff", 30)
    karte("gestalten-klassenfuehrung", o, "#f2f5fc", "#e1e8f6")


# ------------------------------------------------------------------ 11 Jahreskreis und Feste
def jahreskreis():
    o = ""
    # Girlande
    o += P("M-10 30 Q150 80 300 40 T610 34", "none", INK, 2.4)
    for i, x in enumerate(range(20, 600, 52)):
        t = i / 11
        y = 30 + (50 if x < 300 else 0) * math.sin(math.pi * x / 300) * .5 if x < 300 else 40 + 10 * math.sin(math.pi * (x - 300) / 300)
        f = ["#e2513b", "#ffc93c", "#23935a", "#2d6cdf", "#8b5cf6"][i % 5]
        o += P(f"M{x-15} {y} L{x+15} {y+2} L{x} {y+30}Z", f, INK, 2)
    # Jahreskreis
    cx, cy, r = 300, 222, 136
    viertel = [("#cdeecf", -90), ("#fff1b3", 0), ("#fbd3b0", 90), ("#dbe7fc", 180)]
    for f, a in viertel:
        a1, a2 = math.radians(a), math.radians(a + 90)
        o += P(f"M{cx} {cy} L{cx + r*math.cos(a1):.1f} {cy + r*math.sin(a1):.1f} A{r} {r} 0 0 1 {cx + r*math.cos(a2):.1f} {cy + r*math.sin(a2):.1f}Z", f, INK, 2.6)
    o += C_(cx, cy, 26, "#ffffff", INK)
    o += P(f"M{cx} {cy} l0 -16", "none", INK, 3) + P(f"M{cx} {cy} l12 6", "none", INK, 3) + C_(cx, cy, 3.5, INK, None)
    # Symbole je Jahreszeit
    o += blume(cx + 62, cy - 34, .55, "#ef6f8f")
    o += sonne(cx + 70, cy + 62, 18)
    o += G(P("M0 -26 C18 -20 24 4 0 26 C-24 4 -18 -20 0 -26Z", "#f08a3c", INK, 2.4) + P("M0 -22 V30", "none", INK, 2) + P("M0 -4 l10 -8 M0 8 l-10 -8", "none", INK, 1.6), cx - 66, cy + 60, 1, -30)
    fl = ""
    for a in range(0, 360, 60):
        fl += G(L(0, 0, 0, -24, "#4f86e8", 3.2) + P("M-6 -16 L0 -10 L6 -16", "none", "#4f86e8", 2.6), 0, 0, 1, a)
    o += G(fl, cx - 66, cy - 56)
    # Kuchen
    o += G(R(-46, -36, 92, 40, "#f6a8c8", 8, INK) + R(-46, -36, 92, 12, "#fff6e3", 6, INK, 2.2) + R(-56, 2, 112, 10, "#ffffff", 5, INK, 2.2)
           + "".join(R(x - 3, -58, 6, 22, c, 2, INK, 1.6) + P(f"M{x} -60 q-5 -8 0 -14 q5 6 0 14Z", "#ffc93c", INK, 1.4) for x, c in ((-24, "#2d6cdf"), (0, "#23935a"), (24, "#e2513b"))),
           520, 330)
    o += stern(80, 300, 18, "#ffc93c", -10) + stern(118, 252, 11, "#8b5cf6", 8)
    karte("gestalten-jahreskreis", o, "#fdf6ff", "#f3e8fb")


# ------------------------------------------------------------------ 12 Vertretungsstunden
def vertretung():
    o = boden(320, "#e8e3dc", "#f2eee8")
    # Koffer
    o += schatten(270, 324, 170, 22)
    o += P("M220 116 Q220 82 270 82 Q320 82 320 116", "none", INK, 16) + P("M220 116 Q220 82 270 82 Q320 82 320 116", "none", "#7a5232", 9)
    o += R(110, 112, 320, 206, "#e2513b", 22, INK, 3) + R(110, 112, 320, 40, "#c93f2b", 22, INK, 3) + R(110, 136, 320, 16, "#c93f2b", 0, None)
    o += L(110, 152, 430, 152, INK, 2.6)
    o += R(160, 140, 34, 26, "#ffc93c", 5, INK, 2.2) + R(346, 140, 34, 26, "#ffc93c", 5, INK, 2.2)
    # Aufkleber
    o += G(C_(0, 0, 34, "#ffffff", INK, 2.4) + R(-8, -22, 16, 44, "#e2513b", 3, None) + R(-22, -8, 44, 16, "#e2513b", 3, None), 200, 232, 1, -8)
    o += wuerfel_spiel(300, 214, 50, 5, 12)
    o += G(R(-40, -26, 80, 52, "#ffffff", 8, INK, 2.4) + T("ABC", 0, 9, 22, "#2d6cdf"), 360, 272, 1, 6)
    o += stern(392, 196, 16, "#ffc93c", 14)
    # Wecker
    o += G(C_(0, 0, 50, "#ffffff", INK, 3) + C_(-36, -40, 16, "#ffc93c", INK, 2.4) + C_(36, -40, 16, "#ffc93c", INK, 2.4)
           + L(0, 0, 0, -32, INK, 3.2) + L(0, 0, 22, 10, INK, 3.2) + C_(0, 0, 4, INK, None)
           + L(-30, 44, -38, 58, INK, 3) + L(30, 44, 38, 58, INK, 3), 512, 236)
    o += P("M562 176 l12 -8 M570 196 l14 -2 M454 176 l-12 -8", "none", INK, 2.6, ' opacity=".6"')
    karte("gestalten-vertretung", o, "#fbf7f2", "#f1ebe3")


for f in (begruessung, einstieg, tagesrituale, ruhe, bewegung, spiele, gruppen, kooperativ, abschluss, klassenfuehrung, jahreskreis, vertretung):
    f()

if __name__ == "__main__":
    ziel = Path(__file__).resolve().parent.parent / "bilder" / "gestalten"
    ziel.mkdir(parents=True, exist_ok=True)
    for name, inhalt in B.items():
        (ziel / (name.replace("gestalten-", "") + ".svg")).write_text(inhalt, encoding="utf-8")
    print(len(B), "Bilder")
