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


# ---------------------------------------------------------------- Gesellschaft, Technik, Alltag
def hut(x, y, h, art):
    """Kopfbedeckung für kind() (Kopfmitte bei x, y-104*h)."""
    cy = y - 104 * h
    if art == "helm":
        return G(P("M-26 -8 C-26 -36 26 -36 26 -8Z", "#ffc93c", INK, 2.4) + R(-30, -10, 60, 7, "#f2b632", 3, INK, 2.2) + R(-4, -34, 8, 24, "#f2b632", 3, None), x, cy, h)
    if art == "baecker":
        return G(P("M-18 -14 C-30 -20 -26 -40 -12 -38 C-10 -50 10 -50 12 -38 C26 -40 30 -20 18 -14Z", "#ffffff", INK, 2.4) + R(-19, -16, 38, 8, "#ffffff", 2, INK, 2.2), x, cy, h)
    return ""


def arztin(x, y, h=1):
    o = kind(x, y, h, haut=HAUT[1], haar=HAAR[1], shirt="#ffffff", hose="#7fb3e6", frisur="lang")
    o += G(P("M-8 -80 Q-12 -60 -4 -56 Q6 -54 8 -64", "none", "#3a3a40", 2.4) + C_(8, -66, 3.4, "#c9c3b8", INK, 1.6)
           + R(6, -64, 10, 8, "#e2513b", 1, None) + P("M11 -62 v4 M9 -60 h4", "none", "#ffffff", 1.6), x, y, h)
    return o


bild("berufe", "sachunterricht", boden_linie() + arztin(70, 186, 1.05)
     + kind(150, 186, 1.05, haut=HAUT[0], haar=HAAR[3], shirt="#ffffff", hose="#3a3a40", frisur="kurz") + hut(150, 186, 1.05, "baecker")
     + kind(232, 186, 1.05, haut=HAUT[2], haar=HAAR[0], shirt="#f08a3c", hose="#2b3d66", frisur="kurz") + hut(232, 186, 1.05, "helm")
     + G(R(-18, -64, 36, 4, "#ffe07a", 1, None) + R(-18, -54, 36, 4, "#ffe07a", 1, None), 232, 186, 1.05))
bild("hebel", "sachunterricht", boden_linie(184) + P("M150 184 L126 184 L150 150 L174 184Z", "#9aa3ad", INK, 2.5)
     + G(R(-120, -6, 240, 12, "#c98a4a", 4, INK, 2.5) + kind(-96, -6, .72, **K[1]) + kind(94, -6, .62, **K[0]), 150, 150, 1, -8))
bild("burg", "sachunterricht", wiese(176) + G(
    R(-110, -100, 220, 100, "#c9bca4", 0, INK, 2.5)
    + "".join(R(-110 + i * 27.5, -112, 16, 14, "#c9bca4", 0, INK, 2.2) for i in range(8))
    + "".join(R(xx, -150, 56, 150, "#bcae94", 0, INK, 2.5) + "".join(R(xx + j * 15, -162, 10, 14, "#bcae94", 0, INK, 2) for j in range(4))
              + R(xx + 20, -126, 16, 24, "#3a3a40", 8, INK, 2) for xx in (-140, 84))
    + P("M-30 0 V-46 A30 30 0 0 1 30 -46 V0Z", "#5a4030", INK, 2.5) + "".join(L(-30 + i * 10, -70, -30 + i * 10, 0, INK, 1.4) for i in range(1, 6))
    + "".join(R(x0, y0, 14, 7, "none", 1, "#a89878", 1.4) for x0, y0 in [(-90, -80), (-70, -60), (50, -84), (62, -40), (-130, -100), (96, -70)])
    + L(-112, -162, -112, -198, INK, 2.5) + P("M-112 -198 L-84 -190 L-112 -182Z", "#e2513b", INK, 2)
    + L(112, -162, 112, -198, INK, 2.5) + P("M112 -198 L140 -190 L112 -182Z", "#2d6cdf", INK, 2), 150, 178, .82))


def ampel_kasten(x, y, s, lichter):
    o = R(-6, 0, 12, 90, "#6b7280", 2, INK, 2.4)
    n = len(lichter)
    o += R(-24, -n * 44 - 8, 48, n * 44 + 12, "#2b3445", 10, INK, 2.5)
    for i, (f, an, sym) in enumerate(lichter):
        cy = -n * 44 + 16 + i * 44
        o += P(f"M-20 {cy - 16} Q0 {cy - 30} 20 {cy - 16}", "#1e2633", INK, 2)
        o += C_(0, cy, 16, f if an else "#4a5260", INK, 2)
        if an:
            o += C_(-5, cy - 5, 4, "#ffffff", None, extra=' opacity=".5"')
        if sym == "steh":
            o += G(C_(0, -11, 3.4, "#1e2633", None) + R(-5, -7, 10, 12, "#1e2633", 2, None) + R(-5, 4, 4, 9, "#1e2633", 1, None) + R(1, 4, 4, 9, "#1e2633", 1, None), 0, cy)
        if sym == "geh":
            o += G(C_(1, -11, 3.4, "#1e2633", None) + P("M0 -6 L-2 4 L-8 12 M-2 4 L4 12 M0 -4 L-7 2 M0 -4 L7 0", "none", "#1e2633", 3.2), 0, cy)
    return G(o, x, y, s)


bild("ampel", "sachunterricht", P("M0 186 H300", "none", "#d6cfc2", 4)
     + ampel_kasten(105, 119, .75, [("#e2513b", False, ""), ("#ffc93c", False, ""), ("#3fbf6a", True, "")])
     + ampel_kasten(195, 119, .75, [("#e2513b", True, "steh"), ("#3fbf6a", False, "geh")]))


def einkaufswagen(x, y, s=1):
    o = P("M-90 -100 H-70 L-50 -20 H50 L66 -80 H-62", "none", INK, 6) + P("M-90 -100 H-70 L-50 -20 H50 L66 -80 H-62", "none", "#9aa3ad", 3)
    o += "".join(L(-62 + i * 16, -80, -54 + i * 13, -20, "#9aa3ad", 2) for i in range(1, 8))
    o += L(-58, -50, 58, -50, "#9aa3ad", 2)
    o += C_(-40, -2, 10, "#3a3a40", INK, 2.4) + C_(40, -2, 10, "#3a3a40", INK, 2.4) + C_(-40, -2, 3.5, "#c9c3b8", None) + C_(40, -2, 3.5, "#c9c3b8", None)
    return G(o, x, y, s)


def apfel(x, y, r=14, f="#e2513b"):
    return (P(f"M{x} {y - r*.7} C{x - r*1.3} {y - r*1.3} {x - r*1.3} {y + r} {x} {y + r*.9} C{x + r*1.3} {y + r} {x + r*1.3} {y - r*1.3} {x} {y - r*.7}Z", f, INK, 2.2)
            + P(f"M{x} {y - r*.7} q0 -{r*.5} {r*.2} -{r*.7}", "none", INK, 2.4) + G(P("M0 0 Q6 -6 12 -2 Q6 4 0 0Z", "#43a868", INK, 1.6), x + 2, y - r * 1.05, 1, -20)
            + E(x - r * .45, y - r * .2, r * .18, r * .3, "#ffffff", None, extra=' opacity=".45"'))


def brot(x, y, s=1):
    o = P("M-30 0 C-34 -22 -12 -30 0 -28 C12 -30 34 -22 30 0Z", "#d9a05a", INK, 2.4) + P("M-16 -18 l8 -6 M-2 -20 l8 -6 M12 -18 l8 -6", "none", "#a8702e", 2.4)
    return G(o, x, y, s)


def milch(x, y, s=1):
    o = P("M-16 0 V-44 L-10 -56 H10 L16 -44 V0Z", "#ffffff", INK, 2.4) + R(-16, -36, 32, 18, "#2d6cdf", 0, INK, 2) + P("M-10 -56 L0 -64 L10 -56", "#ffffff", INK, 2)
    return G(o, x, y, s)


def brokkoli(x, y, s=1):
    o = P("M-5 0 L-6 -18 L6 -18 L5 0Z", "#8fcf6a", INK, 2)
    o += "".join(C_(cx, cy, r, "#3f9a4a", INK, 2) for cx, cy, r in [(-12, -24, 9), (12, -24, 9), (0, -32, 11), (-4, -22, 7)])
    return G(o, x, y, s)


bild("einkauf", "sachunterricht", boden_linie(188) + milch(116, 138, .9) + brot(156, 138, .9) + apfel(190, 128, 12) + G(moehre(0, 0, .7), 210, 112, 1, 200)
     + einkaufswagen(150, 186, 1.15))
bild("ernaehrung", "sachunterricht", E(150, 128, 128, 52, "#ffffff", INK, 2.5) + E(150, 128, 104, 38, "#f6f2ea", INK, 1.6)
     + apfel(96, 118, 20) + brot(160, 140, 1.0) + brokkoli(206, 140, 1.0) + G(moehre(0, 0, .85), 136, 106, 1, 240)
     + G(R(-18, -60, 36, 60, "#d9efff", 4, INK, 2.4) + R(-15, -40, 30, 37, "#9fd0f5", 2, None), 268, 176))


def ballon(x, y, s=1, f="#e2513b"):
    o = P("M0 0 Q-10 30 4 56 Q12 70 2 84", "none", INK, 1.8)
    o += P("M0 -2 C-34 -10 -34 -66 0 -66 C34 -66 34 -10 0 -2Z", f, INK, 2.5) + P("M-4 -2 L4 -2 L2 4 L-2 4Z", f, INK, 2)
    o += E(-12, -46, 5, 9, "#ffffff", None, -20, ' opacity=".5"')
    return G(o, x, y, s)


def windsack(x, y, s=1):
    o = L(0, 0, 0, -110, "#6b7280", 4) + L(0, -110, 0, -110, INK, 1)
    sack = "M2 -106 L80 -96 L80 -80 L2 -78Z"
    o += P(sack, "#ffffff", INK, 2.4) + clip(P(sack), "".join(R(2 + i * 26, -110, 13, 40, "#e2513b", 0, None) for i in range(4)))
    o += P(sack, "none", INK, 2.4)
    return G(o, x, y, s)


bild("luft", "sachunterricht", boden_linie(188) + ballon(80, 104, 1.1, "#e2513b") + ballon(124, 120, .85, "#2d6cdf") + windsack(190, 188, 1.15)
     + "".join(P(f"M{x} {y} q30 -6 60 0 q12 4 8 12", "none", "#7fb3e6", 3.4) for x, y in [(150, 40), (170, 64), (140, 150)]))


def trommel(x, y, s=1):
    o = P("M-50 -60 V0 A50 14 0 0 0 50 0 V-60", "#e2513b", INK, 2.5)
    o += "".join(L(-50 + i * 20, -60, -40 + i * 20 + (10 if i % 2 else -10), -6, "#ffffff", 2) for i in range(1, 5))
    o += P("M-50 -60 V0 A50 14 0 0 0 50 0 V-60", "none", INK, 2.5)
    o += R(-52, -12, 104, 8, "#ffc93c", 3, INK, 2) + E(0, -60, 50, 14, "#f6ecd8", INK, 2.5) + R(-52, -66, 104, 0.1, "none", 0, None)
    o += G(L(0, 0, 0, -60, "#8a5a3b", 5) + C_(0, -64, 7, "#ffc93c", INK, 2), 30, -66, 1, 40)
    return G(o, x, y, s)


bild("schall", "sachunterricht", trommel(110, 170, 1.2) + "".join(
    P(f"M{190 + i * 22} {60 - i * 8} Q{208 + i * 30} {110} {190 + i * 22} {160 + i * 8}", "none", "#2d6cdf", 4) for i in range(3))
     + "".join(G(E(0, 0, 8, 6, "#8b5cf6", INK, 2, -20) + L(7, -2, 7, -30, INK, 2.4) + P("M7 -30 Q18 -24 16 -12", "none", INK, 2.4), x, y, 1, r) for x, y, r in [(50, 60, -10), (160, 44, 12)]))


def holzklotz(x, y, s=1):
    o = P("M0 0 H60 V-40 H0Z", "#d9a86a", INK, 2.4) + P("M0 -40 L16 -52 H76 L60 -40Z", "#e8c08a", INK, 2.4) + P("M60 0 L76 -12 V-52 L60 -40Z", "#b98a56", INK, 2.4)
    o += P("M8 -26 Q30 -32 52 -24 M8 -14 Q30 -20 52 -12", "none", "#a8702e", 1.6) + E(36, -46, 10, 3, "none", "#a8702e", 1.4)
    return G(o, x, y, s)


def flasche(x, y, s=1, f="#bfe8e0"):
    o = P("M-16 0 V-50 Q-16 -62 -8 -68 V-82 H8 V-68 Q16 -62 16 -50 V0Z", f, INK, 2.4) + R(-10, -90, 20, 10, "#2d6cdf", 2, INK, 2)
    o += P("M-9 -48 V-10", "none", "#ffffff", 4, ' opacity=".7"')
    return G(o, x, y, s)


def dose(x, y, s=1):
    o = P("M-22 -66 V0 A22 7 0 0 0 22 0 V-66", "#c9cfd6", INK, 2.4) + E(0, -66, 22, 7, "#e6eaee", INK, 2.4)
    o += P("M-14 -60 V-6", "none", "#ffffff", 5, ' opacity=".7"') + E(0, -66, 8, 3, "#9aa3ad", None)
    return G(o, x, y, s)


bild("stoffe", "sachunterricht", boden_linie(176) + holzklotz(30, 174, 1.0) + flasche(150, 174, 1.05) + dose(210, 174, 1.0)
     + G(R(-24, -20, 48, 20, "#ffffff", 1, INK, 2) + R(-20, -26, 48, 20, "#f6f2ea", 1, INK, 2) + L(-14, -18, 20, -18, "#c9c3b8", 1.6), 262, 174))


def becken(inhalt):
    o = R(30, 40, 240, 146, "#ffffff", 6, INK, 3) + R(33, 76, 234, 107, "#a9d8f5", 3, None) + P("M33 76 Q90 70 150 76 T267 76", "none", "#5aa3d8", 2.4)
    return o + inhalt + R(30, 40, 240, 146, "none", 6, INK, 3)


bild("schwimmen", "sachunterricht", becken(
    G(P("M-24 0 C-26 -16 -10 -20 4 -16 C6 -28 22 -30 26 -20 L34 -18 L26 -12 C24 -4 18 0 -24 0Z", "#ffc93c", INK, 2.2) + C_(20, -22, 2, INK, None), 90, 80)
    + E(190, 78, 16, 8, "#d9a86a", INK, 2.2)
    + P("M60 182 C56 168 74 160 92 164 C108 168 110 182 100 184Z", "#9aa3ad", INK, 2.2)
    + G(C_(0, 0, 9, "none", "#c9a23a", 4) + R(6, -3, 30, 6, "#d9b84a", 1, INK, 1.6) + R(26, 3, 4, 7, "#d9b84a", 0, INK, 1.4), 200, 172)
    + "".join(C_(x, y, 3, "#ffffff", "#5aa3d8", 1.4) for x, y in [(140, 120), (148, 104), (236, 140)])))


def zahnbuerste(x, y, s=1, rot=0):
    o = R(0, -6, 140, 12, "#2d6cdf", 6, INK, 2.4) + R(100, -6, 40, 12, "#7fb3e6", 6, INK, 2.4)
    o += R(110, -26, 28, 20, "#ffffff", 3, INK, 2) + "".join(L(114 + i * 5, -26, 114 + i * 5, -8, "#7fd3e6", 2) for i in range(5))
    return G(o, x, y, s, rot)


bild("zahn", "sachunterricht", G(P("M-40 -40 C-44 -70 -10 -74 0 -62 C10 -74 44 -70 40 -40 C38 -20 34 0 30 30 C28 44 16 44 14 30 L8 0 Q0 -6 -8 0 L-14 30 C-16 44 -28 44 -30 30 C-34 0 -38 -20 -40 -40Z", "#ffffff", INK, 3)
                                     + C_(-14, -34, 3, INK, None) + C_(14, -34, 3, INK, None) + P("M-10 -22 Q0 -14 10 -22", "none", INK, 2.4)
                                     + E(-24, -24, 6, 3.5, "#f6a8b8", None) + E(24, -24, 6, 3.5, "#f6a8b8", None)
                                     + P("M-26 -54 Q-18 -62 -8 -58", "none", "#e6f3ff", 4), 110, 120)
     + zahnbuerste(170, 160, 1, -50) + "".join(G(P("M0 -8 L2 -2 L8 0 L2 2 L0 8 L-2 2 L-8 0 L-2 -2Z", "#ffc93c", INK, 1.4), x, y) for x, y in [(52, 50), (168, 40), (60, 160)]))


def telefon_alt(x, y, s=1):
    o = P("M-50 0 L-40 -50 H40 L50 0Z", "#e2513b", INK, 2.5)
    o += P("M-56 -56 C-60 -76 60 -76 56 -56 L42 -50 C30 -62 -30 -62 -42 -50Z", "#e2513b", INK, 2.5)
    o += C_(0, -26, 18, "#f6ecd8", INK, 2.2) + "".join(C_(12 * math.cos(math.radians(a)), -26 + 12 * math.sin(math.radians(a)), 2.8, "#ffffff", INK, 1.4) for a in range(-60, 240, 30))
    o += C_(0, -26, 4, INK, None)
    return G(o, x, y, s)


def smartphone(x, y, s=1):
    o = R(-30, -110, 60, 110, "#2b3445", 10, INK, 2.5) + R(-25, -100, 50, 88, "#9fd0f5", 3, None)
    o += "".join(R(-20 + (i % 3) * 15, -94 + (i // 3) * 16, 11, 11, c, 3, None) for i, c in enumerate(["#ffc93c", "#e2513b", "#23935a", "#8b5cf6", "#2d6cdf", "#f08a3c", "#ffffff", "#ef6f8f", "#43a868"]))
    o += C_(0, -6, 3, "#6b7280", None)
    return G(o, x, y, s)


bild("frueher", "sachunterricht", boden_linie(176) + telefon_alt(84, 174, 1.05) + L(150, 30, 150, 170, "#d6cfc2", 2, ' stroke-dasharray="6 6"') + smartphone(220, 174, 1.1)
     + T("früher", 84, 196, 16, "#6b7280", "middle", 800) + T("heute", 220, 196, 16, "#6b7280", "middle", 800), 300, 204)


# ---------------------------------------------------------------- Schulgarten
def tomatenpflanze(x, y, s=1):
    o = R(-4, -110, 6, 110, "#b98a56", 2, INK, 1.8) + P("M0 0 Q-6 -50 2 -100", "none", "#2f8a4f", 3.4)
    for yy, sg in [(-30, 1), (-54, -1), (-78, 1)]:
        o += G(P("M0 0 Q12 -12 26 -6 Q14 6 0 0Z", "#43a868", INK, 1.8), 0, yy, 1, 0 if sg > 0 else 180)
    for tx, ty, r in [(14, -40, 9), (-16, -64, 8), (12, -88, 7)]:
        o += C_(tx, ty, r, "#e2513b", INK, 2) + P(f"M{tx-4} {ty-r+1} l4 3 l4 -3", "none", "#2f8a4f", 2) + C_(tx - r * .35, ty - r * .3, r * .22, "#ffffff", None, extra=' opacity=".6"')
    return G(o, x, y, s)


bild("apfelbaum", "schulgarten", wiese(178) + baum(130, 182, 1.1, fruechte="#e2513b") + apfel(220, 176, 11) + apfel(246, 180, 9, "#9bc53d") + biene(242, 70, .8, -10))
bild("blumen", "schulgarten", wiese(178) + sonnenblume(60, 186, .95, 150) + tulpe(130, 188, 1.1, "#e2513b") + tulpe(166, 188, 1.0, "#ffc93c")
     + tulpe(200, 188, 1.1, "#8b5cf6") + blume(250, 190, 1.0, "#ef6f8f", "#ffd45c", 80) + gras(100, 190) + gras(230, 192))
bild("gemuesebeet", "schulgarten", erde(150, "#a8774a") + "".join(salat(x, 156, .8) for x in (40, 96)) + "".join(G(moehre(0, 0, .8), x, 160) for x in (148, 174, 200))
     + tomatenpflanze(258, 168, .95))


def korb(x, y, s=1):
    o = P("M-70 -40 L-56 0 H56 L70 -40Z", "#d9a05a", INK, 2.5)
    o += "".join(L(-64 + i * 16, -40, -52 + i * 13.5, 0, "#a8702e", 1.8) for i in range(1, 8)) + "".join(L(-66, -40 + i * 10, 66, -40 + i * 10, "#a8702e", 1.6) for i in range(1, 4))
    o += R(-74, -46, 148, 10, "#c98a4a", 5, INK, 2.4)
    o += P("M-50 -46 Q0 -110 50 -46", "none", INK, 8) + P("M-50 -46 Q0 -110 50 -46", "none", "#c98a4a", 4)
    return G(o, x, y, s)


bild("ernte", "schulgarten", boden_linie(184) + korb(150, 182, 1.2).replace("<g transform", "<g id='k' transform", 0)
     + apfel(110, 116, 16) + apfel(150, 108, 15, "#9bc53d") + G(moehre(0, 0, .9), 188, 100, 1, 220) + C_(176, 120, 12, "#e2513b", INK, 2.2)
     + brokkoli(128, 132, .9) + kartoffel(196, 130, .7) + korb(150, 182, 1.2).replace('fill="#c98a4a" stroke="#1e2633" stroke-width="2.4"', 'fill="#c98a4a" stroke="#1e2633" stroke-width="2.4"').split("</g>")[0][:0])


def spaten(x, y, s=1, rot=0):
    o = R(-4, -150, 8, 110, "#b98a56", 3, INK, 2.2) + P("M-14 -160 H14 V-150 H-14Z", "#b98a56", INK, 2.2)
    o += P("M-20 -40 H20 V-4 Q0 12 -20 -4Z", "#9aa3ad", INK, 2.4) + P("M-12 -32 V-6", "none", "#e6eaee", 3)
    return G(o, x, y, s, rot)


def harke(x, y, s=1, rot=0):
    o = R(-4, -160, 8, 140, "#b98a56", 3, INK, 2.2) + R(-34, -24, 68, 8, "#9aa3ad", 3, INK, 2.2)
    o += "".join(L(-30 + i * 10, -16, -30 + i * 10, 0, INK, 3) for i in range(7))
    return G(o, x, y, s, rot)


bild("geraete", "schulgarten", boden_linie(186) + spaten(58, 186, 1.0, -4) + harke(116, 186, 1.0, 4) + giesskanne(200, 186, 1.0))
bild("keimung", "schulgarten", erde(110, "#a8774a") + E(46, 150, 12, 8, "#d9a86a", INK, 2)
     + G(E(0, 0, 12, 8, "#d9a86a", INK, 2) + P("M0 6 Q-4 16 -2 24", "none", "#f6ecd8", 2.4), 110, 150)
     + G(E(0, 0, 12, 8, "#d9a86a", INK, 2) + P("M0 6 Q-6 18 -4 30 M2 6 Q8 16 10 24", "none", "#f6ecd8", 2.4) + P("M0 -6 Q-2 -24 2 -40", "none", "#2f8a4f", 3) + G(P("M0 0 Q-10 -10 -20 -6 Q-10 2 0 0Z", "#5fbf5a", INK, 1.8), 2, -40), 180, 150)
     + G(E(0, 0, 12, 8, "#d9a86a", INK, 2) + P("M0 6 Q-6 20 -6 34 M2 6 Q10 18 14 28", "none", "#f6ecd8", 2.4), 250, 150)
     + G(P("M0 -6 Q-2 -40 0 -74", "none", "#2f8a4f", 3.2) + P("M0 -72 Q-26 -84 -30 -66 Q-14 -60 0 -72Z", "#5fbf5a", INK, 2) + P("M0 -72 Q26 -88 32 -70 Q14 -62 0 -72Z", "#5fbf5a", INK, 2), 250, 150)
     + "".join(G(P("M0 -12 C-6 -2 -6 4 0 6 C6 4 6 -2 0 -12Z", "#4a90e2", INK, 1.6), x, y) for x, y in [(40, 40), (70, 62)]))


def wurm(x, y, s=1):
    return G(P("M-40 0 Q-30 -12 -20 0 T0 0 T20 0 T36 -2", "none", INK, 8) + P("M-40 0 Q-30 -12 -20 0 T0 0 T20 0 T36 -2", "none", "#e8919a", 5)
             + C_(36, -3, 1.4, INK, None), x, y, s)


bild("kompost", "schulgarten", erde(150, "#c9a27a") + P("M40 152 C50 80 250 80 260 152Z", "#7a5232", INK, 2.5)
     + G(P("M0 0 Q9 -7 20 0 Q9 7 0 0Z", "#f08a3c", INK, 1.8), 90, 112, 1, -20) + G(P("M0 0 Q9 -7 20 0 Q9 7 0 0Z", "#ffc93c", INK, 1.8), 190, 104, 1, 30)
     + apfel(140, 100, 9, "#c9a23a") + G(P("M-14 0 Q0 -10 14 0 Q0 6 -14 0Z", "#f6ecd8", INK, 1.8), 210, 128) + G(P("M0 0 L18 -6 L14 4Z", "#9bc53d", INK, 1.6), 100, 132)
     + wurm(120, 178, .9) + wurm(220, 186, .6))


def topf(x, y, s=1, inhalt=""):
    return G(inhalt + P("M-30 -44 L-24 0 H24 L30 -44Z", "#d9784a", INK, 2.5) + R(-34, -52, 68, 12, "#c8683a", 3, INK, 2.4), x, y, s)


bild("kraeuter", "schulgarten", boden_linie(178)
     + topf(64, 176, 1, "".join(P(f"M{dx} -50 L{dx*1.6} -110", "none", "#3f9a4a", 3.4) for dx in (-12, -6, 0, 6, 12)))
     + topf(150, 176, 1, "".join(G(E(0, -8, 8, 12, "#5fbf5a", INK, 1.8), lx, ly, 1, r) for lx, ly, r in [(-14, -64, -30), (14, -66, 30), (0, -80, 0), (-8, -96, -20), (10, -98, 20)]) + P("M0 -50 Q-2 -80 0 -100", "none", "#2f8a4f", 2.4))
     + topf(236, 176, 1, "".join(C_(lx, ly, 7, "#3f9a4a", INK, 1.8) for lx, ly in [(-14, -62), (0, -70), (14, -62), (-8, -82), (8, -84), (0, -96)])))
bild("nuetzlinge", "schulgarten", wiese(176) + G(R(-36, -110, 72, 110, "#c98a4a", 4, INK, 2.5) + P("M-44 -106 L0 -136 L44 -106Z", "#e2513b", INK, 2.5)
     + "".join(C_(-22 + (i % 4) * 14.6, -94 + (i // 4) * 14, 4.2, "#4a3020", None) for i in range(20)) + R(-28, -26, 56, 14, "#e8d0aa", 2, INK, 1.8)
     + "".join(L(-26 + i * 6, -24, -26 + i * 6, -14, "#a8702e", 1.4) for i in range(9)), 230, 178)
     + igel(92, 176, .9) + marienkaefer(150, 70, .9, -30) + G(P("M0 0 Q9 -7 20 0 Q9 7 0 0Z", "#43a868", INK, 2), 132, 86, 1, 10) + biene(60, 60, .8, 8))


def tuete(x, y, s=1):
    o = R(-50, -130, 100, 130, "#f2e3c4", 4, INK, 2.5) + P("M-50 -130 L0 -100 L50 -130", "none", INK, 2)
    o += R(-36, -88, 72, 60, "#ffffff", 6, INK, 2) + sonnenblume(0, -36, .55, 60)
    o += R(-36, -22, 72, 10, "#e2513b", 3, None)
    return G(o, x, y, s)


bild("samentuete", "schulgarten", boden_linie(184) + tuete(110, 182, 1.15)
     + "".join(G(E(0, 0, 5, 9, "#3b3b3b", INK, 1.2) + L(0, -6, 0, 6, "#ffffff", 1.4), x, y, 1, r) for x, y, r in [(196, 170, -20), (214, 176, 30), (232, 166, 10), (204, 154, 60), (250, 176, -40), (226, 182, 80)]))


# ---------------------------------------------------------------- Deutsch
def fuchs(x, y, s=1):
    """sitzender Fuchs nach rechts, Boden bei y."""
    o = P("M-30 -6 C-70 0 -84 -40 -60 -60 C-50 -46 -40 -30 -20 -22Z", "#e8792f", INK, 2.5)
    o += P("M-72 -30 C-80 -42 -72 -56 -62 -60 C-64 -48 -66 -38 -60 -30Z", "#ffffff", INK, 2)
    o += P("M-34 0 C-40 -40 -24 -76 2 -78 C24 -78 30 -50 26 -20 C24 -6 20 0 10 0Z", "#f08a3c", INK, 2.5)
    o += P("M4 -70 C18 -60 20 -30 14 -8 C10 -2 2 -2 0 -10 C-2 -36 -4 -56 4 -70Z", "#fff6ea", None)
    o += R(-4, -14, 10, 14, "#3a2a20", 4, INK, 2) + R(12, -14, 10, 14, "#3a2a20", 4, INK, 2)
    head = "M-8 -96 C-8 -116 22 -122 34 -108 L60 -98 C64 -94 62 -90 56 -88 L30 -80 C14 -74 -6 -80 -8 -96Z"
    o += P("M-4 -110 L-6 -136 L12 -116Z", "#f08a3c", INK, 2.4) + P("M12 -116 L22 -138 L28 -112Z", "#f08a3c", INK, 2.4)
    o += P("M-2 -114 L-4 -128 L6 -118Z", "#3a2a20", None)
    o += P(head, "#f08a3c", INK, 2.5) + clip(P(head), P("M10 -96 C24 -96 40 -92 64 -92 L64 -70 L10 -70Z", "#fff6ea", None))
    o += P(head, "none", INK, 2.5) + C_(60, -93, 3.6, INK, None) + C_(22, -102, 3, INK, None) + C_(23, -103, 1, "#fff", None)
    return G(o, x, y, s)


bild("fabel", "deutsch", wiese(182) + P("M150 98 Q220 92 310 102", "none", INK, 10) + P("M150 98 Q220 92 310 102", "none", "#8a5a3b", 5.5)
     + VK.songbird("rabe", 226, 98 - 40 * .85, .85)
     + G(P("M0 0 L14 -5 L16 6 Z", "#ffd45c", INK, 1.8), 268, 38)
     + fuchs(96, 186, 1.05) + gras(250, 188) + gras(20, 186))


def krone(x, y, s=1):
    o = P("M-40 0 L-46 -44 L-22 -22 L0 -54 L22 -22 L46 -44 L40 0Z", "#ffc93c", INK, 2.6) + R(-42, -8, 84, 12, "#f2b632", 3, INK, 2.4)
    o += C_(-46, -46, 5, "#ffc93c", INK, 2) + C_(0, -56, 6, "#ffc93c", INK, 2) + C_(46, -46, 5, "#ffc93c", INK, 2)
    o += C_(-20, -2, 4, "#e2513b", None) + C_(0, -2, 4.5, "#2d6cdf", None) + C_(20, -2, 4, "#23935a", None)
    return G(o, x, y, s)


def stern5(x, y, r, f="#ffc93c"):
    pts = " ".join(f"{x + (r if i % 2 == 0 else r*.45)*math.cos(math.radians(-90 + i*36)):.1f},{y + (r if i % 2 == 0 else r*.45)*math.sin(math.radians(-90 + i*36)):.1f}" for i in range(10))
    return f'<polygon points="{pts}" fill="{f}" stroke="{INK}" stroke-width="2" stroke-linejoin="round"/>'


bild("maerchen", "deutsch", buch_offen(150, 186, 1.05, "#8b5cf6") + krone(150, 110, 1.0)
     + P("M90 140 Q70 100 84 64 M210 140 Q230 100 216 64", "none", "#c9b6f5", 3, ' stroke-dasharray="2 8"')
     + stern5(80, 56, 12) + stern5(224, 50, 14) + stern5(250, 100, 8) + stern5(50, 108, 8))
bild("erzaehlen", "deutsch", boden_linie(190) + kind(84, 190, 1.1, **K[2], arm="oben") + sprechblase(200, 64, 180, 70, "Es war einmal …", 1, "#ffe7a0", 18))


# ---------------------------------------------------------------- Mathe
bild("koerper", "mathe", schatten(64, 168, 44) + schatten(160, 168, 32) + schatten(242, 168, 32)
     + wuerfel(20, 168, 64) + kugel(160, 168, 36) + zylinder(242, 168, 56, 84))
bild("symmetrie", "mathe", schmetterling(150, 104, 3.0, "#8b5cf6", "#f6a8c8")
     + L(150, 12, 150, 190, "#e2513b", 2.5, ' stroke-dasharray="7 6"'))


def minikind(x, y, shirt, hose, haut=HAUT[0], haar=HAAR[0], frisur="kurz"):
    return kind(x, y, .5, haut=haut, haar=haar, shirt=shirt, hose=hose, frisur=frisur)


bild("kombinatorik", "mathe", "".join(minikind(36 + i * 46, 118, s, h, HAUT[i % 4], HAAR[i % 5], ["kurz", "zopf", "locken"][i % 3])
                                       for i, (s, h) in enumerate([("#e2513b", "#2d6cdf"), ("#e2513b", "#23935a"), ("#ffc93c", "#2d6cdf"),
                                                                   ("#ffc93c", "#23935a"), ("#8b5cf6", "#2d6cdf"), ("#8b5cf6", "#23935a")]))
     + T("3 · 2 = 6", 150, 164, 30, INK) + T("Shirts · Hosen", 150, 190, 15, "#6b7280", "middle", 700), 300, 200)
