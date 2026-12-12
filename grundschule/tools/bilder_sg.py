from svgkit import *
import math
import bilder_su as BS
B = {}
GR, BR, BRH = C["gruen"], C["braun"], C["braunh"]
OL = "#7c8f1c"


def erde(y=118, h=42):
    return rect(0, y, 240, h, BRH) + path(f"M0 {y} Q60 {y - 6} 120 {y} T240 {y}", "none", BR, 2.5)


def stiel(x, y1, y2, f=C["gruend"], w=3):
    return line(x, y1, x, y2, f, w)


def salat(x, y, s=1):
    k = ""
    for i in range(7):
        a = -150 + i * 20
        k += g(path("M0 0 q14 -18 30 -6 q-4 14 -30 6z", "#8fd16a", INK, 1.8), f"translate({x} {y}) rotate({a}) scale({s})")
    return k + circ(x, y - 4 * s, 8 * s, "#b9e58e", INK, 1.8)


def moehre(x, y, s=1):
    return poly([(x - 7 * s, y), (x + 7 * s, y), (x, y + 34 * s)], C["orange"], INK, 2) + \
        "".join(BS.blatt(x, y, 22 * s, 5 * s, a, GR, False) for a in (-60, -90, -120))


def tomate(x, y, r):
    return circ(x, y, r, C["rot"], INK, 2) + path(f"M{x - 6} {y - r + 2} l6 4 l6 -4 l-6 -3z", GR, INK, 1.5)


def harke(x, y, s=1):
    k = line(x, y, x, y + 110 * s, BR, 5)
    k += rect(x - 22 * s, y + 104 * s, 44 * s, 6 * s, "#9aa3ad", 2, INK, 2)
    for i in range(6):
        k += line(x - 20 * s + i * 8 * s, y + 110 * s, x - 20 * s + i * 8 * s, y + 122 * s, INK, 2.5)
    return k


def spaten(x, y):
    return line(x, y, x, y + 90, BR, 5) + rect(x - 10, y - 6, 20, 8, BR, 3, INK, 2) + path(f"M{x - 14} {y + 88} h28 v26 q-14 10 -28 0z", "#9aa3ad", INK, 2)


def giesskanne(x, y, s=1):
    return path(f"M{x - 26 * s} {y - 20 * s} h44 v40 h-44z", "#4f9de0", INK, 2.5) + path(f"M{x + 18 * s} {y - 8 * s} l26 -20", "none", INK, 5) + \
        path(f"M{x + 18 * s} {y - 8 * s} l26 -20", "none", "#4f9de0", 3) + ell(x + 46 * s, y - 30 * s, 5 * s, 7 * s, "#4f9de0", INK, 2) + \
        path(f"M{x - 22 * s} {y - 20 * s} q18 -26 36 0", "none", INK, 3)


def kaefer(x, y, s=1):
    k = ""
    for d in (-1, 1):
        for i in range(3):
            k += line(x + d * 6 * s, y - 6 * s + i * 7 * s, x + d * 16 * s, y - 10 * s + i * 9 * s, INK, 2)
    k += circ(x, y, 13 * s, C["rot"], INK, 2) + line(x, y - 13 * s, x, y + 13 * s, INK, 2) + circ(x, y - 15 * s, 6 * s, INK)
    for dx, dy in ((-6, -4), (6, -4), (-6, 6), (6, 6)):
        k += circ(x + dx * s, y + dy * s, 2.5 * s, INK)
    return k


def sonnenblume(x, y, s=1):
    k = stiel(x, y, y + 110 * s, C["gruend"], 4) + BS.blatt(x, y + 60 * s, 30 * s, 10 * s, -30, GR) + BS.blatt(x, y + 80 * s, 30 * s, 10 * s, 210, GR)
    for i in range(14):
        a = i * 360 / 14
        k += g(ell(0, -22 * s, 6 * s, 13 * s, C["gelb"], INK, 1.5), f"translate({x} {y}) rotate({a})")
    return k + circ(x, y, 15 * s, "#7a4a2a", INK, 2)


def tulpe(x, y, f):
    return stiel(x, y, y + 50) + BS.blatt(x, y + 44, 26, 7, -70, GR, False) + path(f"M{x - 12} {y} q0 -22 12 -24 q12 2 12 24 q-12 8 -24 0z", f, INK, 2) + \
        path(f"M{x} {y - 24} q-4 12 0 24", "none", INK, 1.2)


# Gärten
B["gartenarten"] = svg(rect(0, 0, 240, 160, "#eef8f1") + erde(122, 38) +
    rect(14, 70, 54, 48, "#f6ecd8", 2, INK, 2) + poly([(10, 72), (41, 46), (72, 72)], C["rot"], INK, 2) + rect(34, 92, 14, 26, BR, 1, INK, 1.5) +
    "".join(salat(96 + i * 22, 120, .55) for i in range(3)) +
    BS.baum_laub(190, 70, .8, GR) + "".join(BS.apfel(176 + dx, 64 + dy, 6, C["rot"]) for dx, dy in ((0, 0), (22, 8), (10, -14))) +
    line(0, 140, 240, 140, BR, 2) + "".join(line(8 + i * 18, 128, 8 + i * 18, 150, BR, 3) for i in range(14)))
B["beetplan"] = svg(rect(0, 0, 240, 160, "#f3f7e6") + rect(10, 10, 220, 140, "none", 0, OL, 2) +
    "".join(rect(22 + i * 52, 22, 40, 70, "#cfa57d", 4, INK, 2) for i in range(4)) +
    "".join(salat(42 + i * 52, 46 + j * 26, .38) for i in range(4) for j in range(2)) +
    rect(22, 104, 52, 36, "#8c6440", 4, INK, 2) + "".join(circ(34 + i * 12, 122, 4, "#6b4b2e") for i in range(4)) +
    ell(108, 122, 16, 18, "#4f9de0", INK, 2) + ell(108, 106, 16, 5, "#8cc6f0", INK, 2) +
    rect(140, 104, 78, 36, "#e8dcc6", 6, INK, 2) + rect(150, 112, 58, 8, BR, 2) + rect(150, 126, 58, 6, BR, 2))
B["geraete"] = svg(rect(0, 0, 240, 160, "#f6f4ee") + spaten(46, 22) + harke(100, 14, .95) + giesskanne(150, 100, 1.0) +
    path("M206 30 q10 -12 18 0 l-6 40 h-6z", "#9aa3ad", INK, 2) + line(215, 70, 215, 104, BR, 5))
B["kompost"] = svg(rect(0, 0, 240, 160, "#eef8f1") + erde(104, 56) +
    path("M40 104 q0 -50 80 -52 q80 2 80 52z", "#7a5535", INK, 2.5) +
    BS.blatt(84, 66, 22, 7, -20, C["orange"], False) + BS.blatt(130, 60, 22, 7, 20, C["gelb"], False) + BS.blatt(150, 80, 20, 6, -40, GR, False) +
    BS.apfel(104, 82, 8, C["rot"]) + path("M60 128 q14 -12 28 0 q14 12 28 0 q14 -12 28 0", "none", C["rosa"], 7) +
    path("M60 128 q14 -12 28 0 q14 12 28 0 q14 -12 28 0", "none", INK, 1.2) + circ(146, 127, 2, INK))
B["keimung"] = svg(rect(0, 0, 240, 160, "#eef8f1") + erde(110, 50) +
    "".join(g(ell(0, 0, 13, 9, "#e8cf9b", INK, 2), f"translate({30 + i * 60} 132)") +
            (path(f"M{30 + i * 60} 132 q2 -{12 + i * 18} 0 -{14 + i * 26}", "none", C["gruend"], 3) if i else "") +
            (path(f"M{30 + i * 60} 138 q-6 {6 + i * 4} -2 {10 + i * 4}", "none", BR, 2) if i else "") +
            (BS.blatt(30 + i * 60, 118 - i * 26, 12 + i * 4, 5 + i, -30, GR, False) + BS.blatt(30 + i * 60, 118 - i * 26, 12 + i * 4, 5 + i, -150, GR, False) if i > 1 else "")
            for i in range(4)) + BS.tropfen(30, 70, .6))
B["gemuesebeet"] = svg(rect(0, 0, 240, 160, "#eef8f1") + erde(108, 52) +
    "".join(salat(30 + i * 44, 108, .6) for i in range(2)) + "".join(moehre(124 + i * 20, 112, .8) for i in range(3)) +
    line(206, 40, 206, 112, BR, 3) + "".join(tomate(196 + (i % 2) * 18, 60 + i * 16, 8) for i in range(3)) +
    "".join(BS.blatt(206, 50 + i * 18, 18, 6, 200 if i % 2 else -20, GR, False) for i in range(3)))
B["kraeuter"] = svg(rect(0, 0, 240, 160, "#f3f7e6") +
    "".join(path(f"M{30 + i * 70} 108 h50 l-6 40 h-38z", "#c86b3c", INK, 2) + rect(26 + i * 70, 102, 58, 10, "#b45f34", 3, INK, 2) for i in range(3)) +
    "".join(line(40 + j * 8, 102, 40 + j * 8, 40 + (j % 3) * 8, "#4fa34a", 3) for j in range(5)) +
    "".join(BS.blatt(125 + dx, 96 - dy, 16, 8, a, "#6cbf52") for dx, dy, a in ((-8, 10, -140), (8, 16, -40), (0, 34, -90), (-12, 40, -150), (12, 46, -30))) +
    "".join(BS.blatt(195 + dx, 98 - dy, 12, 5, a, "#8fb36b", False) for dx, dy, a in ((-10, 8, -130), (10, 12, -50), (-6, 26, -110), (6, 32, -70), (0, 46, -90))))
B["apfelbaum"] = svg(rect(0, 0, 240, 160, "#eef8f1") + BS.boden(C["gruenh"], 136) + BS.baum_laub(120, 64, 1.25, GR) +
    "".join(BS.apfel(120 + dx, 62 + dy, 7, C["rot"]) for dx, dy in ((-30, 0), (10, -18), (34, 6), (-6, 14))) +
    "".join(BS.blume(120 + dx, 50 + dy, C["rosa"], C["gelb"], 4) for dx, dy in ((-40, -16), (26, -26), (44, -8))) + g(BS.biene(0, 0, .45), "translate(200 30)"))
B["blumen"] = svg(rect(0, 0, 240, 160, "#eef8f1") + BS.boden(C["gruenh"], 140) + sonnenblume(70, 40, 1) + tulpe(150, 98, C["rot"]) + tulpe(180, 104, C["gelb"]) + tulpe(210, 96, C["lila"]))
B["ernte"] = svg(rect(0, 0, 240, 160, "#f6f4ee") +
    BS.apfel(78, 66, 14, C["rot"]) + BS.apfel(112, 60, 14, "#8cc63f") + tomate(146, 70, 13) + moehre(176, 52, 1) + salat(98, 78, .5) +
    path("M40 80 h160 l-16 62 h-128z", "#d9a35b", INK, 2.5) + "".join(line(48 + i * 10, 84, 60 + i * 8.5, 140, "#b5823e", 2) for i in range(16)) +
    path("M60 80 q60 -70 120 0", "none", "#b5823e", 6) + path("M60 80 q60 -70 120 0", "none", INK, 1.5))
B["samentuete"] = svg(rect(0, 0, 240, 160, "#f6f4ee") + path("M60 30 h90 v110 h-90z", "#e9dcc0", INK, 2.5) + path("M60 30 l45 18 l45 -18", "none", INK, 2) +
    sonnenblume(105, 82, .55).replace(stiel(105, 82, 82 + 110 * .55, C["gruend"], 4), "") +
    "".join(g(ell(0, 0, 4, 8, "#3b3b3b", INK, 1), f"translate({176 + (i % 4) * 12} {110 + (i // 4) * 16}) rotate({(i * 37) % 60 - 30})") for i in range(8)))
B["nuetzlinge"] = svg(rect(0, 0, 240, 160, "#eef8f1") + BS.boden(C["gruenh"], 140) +
    rect(150, 30, 70, 100, "#b98a5a", 3, INK, 2.5) + poly([(144, 32), (185, 8), (226, 32)], C["rot"], INK, 2) +
    "".join(circ(162 + (i % 4) * 16, 46 + (i // 4) * 16, 4, "#3a2a1a") for i in range(16)) + rect(158, 112, 54, 12, "#e5d09a", 2, INK, 1.5) +
    g(BS.igel(0, 0, .55), "translate(56 124)") + kaefer(90, 50, 1.1) + BS.blatt(70, 70, 34, 10, -20, GR))
B["gartenjahr"] = svg(rect(0, 0, 240, 160, "#f6f4ee") +
    rect(6, 6, 111, 72, "#e8f6df", 6) + rect(123, 6, 111, 72, "#fff3cf", 6) + rect(6, 82, 111, 72, "#fde6d2", 6) + rect(123, 82, 111, 72, "#e8eef6", 6) +
path("M60 64 q-2 -20 2 -28", "none", C["gruend"], 3) + BS.blatt(62, 38, 18, 6, -30, GR, False) + BS.blatt(60, 40, 18, 6, -150, GR, False) +
    circ(206, 32, 16, C["gelb"], C["gelbd"], 2) + giesskanne(150, 62, .55) +
    BS.apfel(48, 120, 12, C["rot"]) + "".join(BS.blatt(70 + i * 12, 130 - i * 6, 14, 5, i * 40, [C["orange"], C["gelb"], C["rot"]][i % 3], False) for i in range(3)) +
    "".join(g(path("M0 -10 V10 M-9 -5 L9 5 M-9 5 L9 -5", "none", "#7fa6d6", 2.5), f"translate({150 + i * 26} {112 + (i % 2) * 14})") for i in range(3)))
B["start-schulgarten"] = svg(rect(0, 0, 600, 260, "#f2f5e1") + "".join(circ((i * 97) % 600, (i * 53) % 260, 18 + (i * 7) % 30, OL, extra=' opacity=".08"') for i in range(14)) +
    rect(0, 200, 600, 60, BRH) + path("M0 200 Q150 190 300 200 T600 200", "none", BR, 3) +
    g(sonnenblume(0, 0, 1.1), "translate(110 70)") + "".join(salat(230 + i * 50, 204, .8) for i in range(3)) +
    "".join(moehre(400 + i * 26, 206, 1) for i in range(2)) + g(giesskanne(0, 0, 1.2), "translate(510 190)") +
    circ(540, 50, 30, C["gelb"], C["gelbd"], 3) + g(BS.biene(0, 0, .7), "translate(230 80)"), 600, 260)
