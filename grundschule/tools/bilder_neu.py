"""Überarbeitete Themenbilder (ersetzen die alten gleichen Namens). Format 300 × 200, transparent."""
from kit import *
from svgkit import svg, T
import vogelkit as VK

B = {}      # Name -> SVG
ORDNER = {}  # Name -> Fachordner
BW, BH = 300, 200


def bild(name, fach, inhalt, w=BW, h=BH):
    ORDNER[name] = fach
    B[name] = svg(clip(R(0, 0, w, h, "#000", 18, None), inhalt), w, h)


def wiese(y=170, f="#bfe8cf", kontur=True):
    return P(f"M-10 {y} Q75 {y-10} 150 {y} T310 {y} V210 H-10Z", f, INK if kontur else None, 2.5)


def erde(y=160, f="#d9b58c"):
    return P(f"M-10 {y} Q75 {y-8} 150 {y} T310 {y} V210 H-10Z", f, INK, 2.5)


# ---------------------------------------------------------------- Sachunterricht: Natur
bild("baum", "sachunterricht", wiese(176) + baum(100, 178, .95, fruechte="#e2513b") + tanne(220, 178, 1.1) + busch(170, 178, .55)
     + gras(30, 180) + gras(270, 182))
bild("biene", "sachunterricht", blume(70, 190, 1.2, "#8b5cf6", "#ffd45c", 70) + blume(250, 196, .9, "#ef6f8f", "#ffd45c", 70)
     + biene(160, 70, 1.6, -8) + P("M40 70 Q70 40 100 70", "none", INK, 2, ' stroke-dasharray="2 8" opacity=".5"'))
bild("igel", "sachunterricht", erde(168, "#e6cfa6") + "".join(
    G(P("M0 0 Q9 -7 20 0 Q9 7 0 0Z", f, INK, 2), x, y, 1, r) for x, y, r, f in
    [(30, 176, -20, "#f08a3c"), (70, 186, 30, "#ffc93c"), (210, 182, -40, "#e2513b"), (250, 176, 10, "#f08a3c"), (120, 190, 60, "#d9a21b")])
     + igel(140, 170, 1.65) + pilz(262, 170, 1.0))
bild("wald", "sachunterricht", wiese(170, "#cfe9c0") + tanne(46, 176, 1.15) + tanne(250, 176, 1.25) + baum(150, 176, .95)
     + tanne(96, 176, .8) + pilz(204, 184, .8) + eichhoernchen(58, 186, .55) + gras(120, 192) + gras(280, 194))
bild("wiese", "sachunterricht", wiese(150, "#bfe8cf") + "".join(gras(x, 196, 1.1) for x in range(10, 300, 30))
     + blume(60, 190, 1.0, "#ffc93c", "#f08a3c", 80) + blume(150, 192, 1.1, "#ffffff", "#ffc93c", 100) + blume(240, 190, 1.0, "#e2513b", "#ffd45c", 76)
     + tulpe(110, 196, .8, "#ef6f8f") + schmetterling(200, 46, .8, "#ffc93c", "#f08a3c", 10) + marienkaefer(272, 120, .5, -60))
bild("teich", "sachunterricht", wiese(120, "#cfe9c0", False) + E(150, 136, 128, 50, "#8fcbf0", INK, 3) + E(150, 140, 100, 34, "#a9d8f5", None)
     + schilf(36, 140, 1, 100) + schilf(48, 146, .9, 90) + schilf(262, 142, 1, 110)
     + seerose(110, 132, .9) + fisch(200, 146, .55) + ente(160, 120, .7) + frosch(70, 170, .55))
bild("fruehblueher", "sachunterricht", wiese(176) + P("M60 168 Q90 150 120 168", "#ffffff", None, 0) + schneegloeckchen(56, 184, 1.4)
     + krokus(130, 186, 1.3, "#8b5cf6") + krokus(160, 188, 1.1, "#ffc93c") + tulpe(232, 190, 1.4, "#e2513b") + gras(270, 190) + gras(100, 192))
bild("keimling", "sachunterricht", sonne(250, 46, 22) + erde(120, "#d9b58c") + keimling(140, 138, 1.4)
     + "".join(C_(x, y, 2.5, "#b48a5c", None) for x, y in [(40, 160), (80, 180), (210, 170), (250, 186), (270, 150)]))
bild("getreide", "sachunterricht", erde(170, "#e6cfa6") + "".join(aehre(x, 176, .95, 130 + (i % 2) * 10) for i, x in enumerate((40, 70, 100, 130)))
     + kartoffel(210, 172, 1.3) + kartoffel(262, 180, .9))
bild("wetter", "sachunterricht", sonne(86, 82, 32) + wolke(166, 100, 1.4) + regen(160, 140, 1.7, 4) + thermometer(260, 170, 1, .7))
bild("windrad", "sachunterricht", sonne(262, 44, 18) + wiese(176) + windrad(90, 182, 1, 150, 14) + windrad(186, 182, .75, 150, 50) + wolke(250, 116, .55))


# ---------------------------------------------------------------- Menschen
def baby(x, y):
    o = E(-10, -4, 12, 6, "#f6d2b0", INK, 2) + E(12, -4, 12, 6, "#f6d2b0", INK, 2)
    o += P("M-18 -6 C-20 -30 20 -30 18 -6 Q0 0 -18 -6Z", "#9fd0f5", INK, 2.4)
    o += P("M-16 -18 Q-24 -12 -20 -6 M16 -18 Q24 -12 20 -6", "none", INK, 7) + P("M-16 -18 Q-24 -12 -20 -6 M16 -18 Q24 -12 20 -6", "none", "#9fd0f5", 3.4)
    o += C_(0, -42, 16, "#f6d2b0", INK, 2.4) + P("M-2 -58 q4 -6 8 -2 q-4 0 -4 4", "none", INK, 2)
    o += C_(-6, -42, 2, INK, None) + C_(6, -42, 2, INK, None) + P("M-4 -35 Q0 -32 4 -35", "none", INK, 1.8)
    o += E(-10, -37, 3, 2, "#f2a7a0", None, extra=' opacity=".6"') + E(10, -37, 3, 2, "#f2a7a0", None, extra=' opacity=".6"')
    return G(o, x, y)



K = [dict(haut=HAUT[0], haar=HAAR[2], shirt="#e2513b", hose="#2b3d66", frisur="zopf"),
     dict(haut=HAUT[2], haar=HAAR[1], shirt="#23935a", hose="#5b4a3a", frisur="locken"),
     dict(haut=HAUT[1], haar=HAAR[0], shirt="#ffc93c", hose="#2d6cdf", frisur="kurz"),
     dict(haut=HAUT[3], haar=HAAR[1], shirt="#8b5cf6", hose="#2b3d66", frisur="lang"),
     dict(haut=HAUT[0], haar=HAAR[3], shirt="#2d6cdf", hose="#3a3a40", frisur="kurz")]


def boden_linie(y=186):
    return P(f"M10 {y} H290", "none", "#d6cfc2", 4)


bild("klasse", "sachunterricht", boden_linie() + "".join(kind(46 + i * 52, 186, .95, **K[i], arm="oben" if i in (1, 3) else "unten") for i in range(5)))
bild("vielfalt", "sachunterricht", boden_linie() + "".join(kind(46 + i * 52, 186, .95 if i % 2 else .88, **dict(K[(i + 2) % 5], haut=HAUT[i % 4])) for i in range(5)))
bild("entwicklung", "sachunterricht", boden_linie(188) + baby(40, 188)
     + kind(96, 188, .62, **K[2]) + kind(160, 188, .86, **K[0]) + kind(236, 188, 1.12, **K[4]))
bild("kinderrechte", "sachunterricht", P("M150 186 C40 120 50 40 110 40 C132 40 146 56 150 70 C154 56 168 40 190 40 C250 40 260 120 150 186Z", "#fbd5cf", INK, 3)
     + kind(122, 168, .82, **K[0]) + kind(178, 168, .82, **K[1], arm="oben"))
