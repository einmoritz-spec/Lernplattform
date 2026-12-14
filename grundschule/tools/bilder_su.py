from svgkit import *
import math

B = {}
GR = "#6b7280"


def blatt(x, y, l, w, winkel, f, ader=True):
    d = f"M0 0 Q{l / 2} {-w} {l} 0 Q{l / 2} {w} 0 0z"
    return g(path(d, f, INK, 2) + (line(2, 0, l - 4, 0, INK, 1.5) if ader else ""), f"translate({x} {y}) rotate({winkel})")


def blume(x, y, f, mitte=C["gelb"], r=10):
    s = ""
    for i in range(6):
        a = i * math.pi / 3
        s += circ(x + r * math.cos(a), y + r * math.sin(a), r * .75, f, INK, 1.8)
    return s + circ(x, y, r * .6, mitte, INK, 1.8)


def baum_laub(x, y, s=1, f=C["gruen"]):
    return rect(x - 8 * s, y, 16 * s, 46 * s, C["braun"], 3, INK, 2) + circ(x, y - 10 * s, 36 * s, f, INK, 2.5) + circ(x - 24 * s, y + 4 * s, 22 * s, f, INK, 2.5) + \
        circ(x + 24 * s, y + 4 * s, 22 * s, f, INK, 2.5) + ell(x, y + 6 * s, 40 * s, 14 * s, f)


def tanne(x, y, s=1, f=C["gruend"]):
    return rect(x - 5 * s, y + 50 * s, 10 * s, 16 * s, C["braun"], 2, INK, 2) + poly([(x, y - 10 * s), (x - 28 * s, y + 24 * s), (x + 28 * s, y + 24 * s)], f, INK, 2) + \
        poly([(x, y + 8 * s), (x - 34 * s, y + 52 * s), (x + 34 * s, y + 52 * s)], f, INK, 2)


def boden(f=C["gruenh"], y=130):
    return path(f"M0 {y} Q60 {y - 10} 120 {y} T240 {y} V160 H0z", f, None)


B["keimling"] = svg(boden(C["braunh"], 116) + rect(0, 120, 240, 40, C["braunh"]) + ell(120, 128, 16, 10, "#e3c48a", INK, 2) + path("M120 120 Q118 80 122 60", "none", C["gruend"], 4) +
                    blatt(122, 64, 40, 14, -30, C["gruen"]) + blatt(120, 66, 40, 14, -150, C["gruen"]) + path("M118 132 q-10 10 -18 14 M122 134 q8 8 16 10 M120 136 v10", "none", C["braun"], 2) +
                    circ(196, 30, 18, C["gelb"], C["gelbd"], 2))
B["fruehblueher"] = svg(boden() + path("M80 130 V70", "none", C["gruend"], 4) + blatt(80, 116, 40, 10, -70, C["gruen"], False) +
                        path("M64 70 q-2 -30 16 -36 q18 6 16 36 q-16 8 -32 0z", C["rot"], INK, 2) + path("M80 34 v34", "none", INK, 1.5) +
                        path("M160 130 V76 q0 -10 -10 -12", "none", C["gruend"], 3.5) + path("M150 64 q-14 8 -10 28 q10 -4 10 -28z", C["weiss"], INK, 2) +
                        path("M150 64 q14 8 10 28 q-10 -4 -10 -28z", C["weiss"], INK, 2) + blatt(160, 122, 34, 8, -80, C["gruen"], False) +
                        blume(200, 110, C["lila"], C["gelb"], 7) + line(200, 118, 200, 130, C["gruend"], 3))
B["baum"] = svg(boden() + baum_laub(80, 70, 1, C["gruen"]) + tanne(178, 46, 1))


def igel(x, y, s=1):
    sp = ""
    for i in range(13):
        a = math.pi + i * math.pi / 12
        sp += line(x + 40 * s * math.cos(a) * .9, y + 30 * s * math.sin(a) * .9, x + 54 * s * math.cos(a), y + 44 * s * math.sin(a), C["braun"], 4)
    return sp + path(f"M{x - 46 * s} {y} a46 34 0 0 1 92 0z", "#7d5a3c", INK, 2.5) + path(f"M{x + 34 * s} {y - 6 * s} q30 0 36 {10 * s} q-10 {10 * s} -40 {6 * s}z", C["haut"], INK, 2) + \
        circ(x + 70 * s, y + 4 * s, 4, INK) + circ(x + 50 * s, y - 2 * s, 2.5, INK) + line(x - 30 * s, y, x - 30 * s, y + 8 * s, INK, 3) + line(x + 20 * s, y, x + 20 * s, y + 8 * s, INK, 3)


B["igel"] = svg(boden(C["braunh"]) + "".join(blatt(30 + i * 40, 132 - (i % 2) * 6, 26, 9, -20 + i * 30, [C["orange"], C["gelb"], C["rot"]][i % 3], False) for i in range(6)) + igel(104, 108))


def vogel(x, y, s, f, bauch):
    return path(f"M{x - 40 * s} {y + 6 * s} q10 -40 46 -34 q26 6 28 26 q-6 30 -44 30 q-20 0 -30 -22z", f, INK, 2.5) + \
        path(f"M{x - 4 * s} {y + 14 * s} q18 4 30 -14 q4 18 -12 28 q-12 4 -18 -14z", bauch, INK, 2) + circ(x + 14 * s, y - 16 * s, 3.5, INK) + \
        poly([(x + 32 * s, y - 14 * s), (x + 46 * s, y - 9 * s), (x + 32 * s, y - 5 * s)], C["orange"], INK, 2) + \
        path(f"M{x - 34 * s} {y + 2 * s} q-22 -6 -30 -20 q20 0 34 10z", f, INK, 2) + line(x - 2 * s, y + 30 * s, x - 4 * s, y + 44 * s, C["orange"], 3) + line(x + 8 * s, y + 30 * s, x + 8 * s, y + 44 * s, C["orange"], 3)


B["vogel"] = svg(line(20, 128, 220, 128, C["braun"], 6) + vogel(120, 72, 1.2, "#7b8794", C["orange"]))


def huhn(x, y):
    return path(f"M{x - 40} {y} q0 -36 36 -36 q10 -20 26 -12 q10 10 0 26 q16 22 0 44 q-30 20 -56 4 q-14 -10 -6 -26z", C["weiss"], INK, 2.5) + \
        path(f"M{x + 12} {y - 48} l4 -10 l6 8 l6 -8 l2 12z", C["rot"], INK, 2) + poly([(x + 32, y - 34), (x + 44, y - 30), (x + 32, y - 26)], C["orange"], INK, 2) + \
        circ(x + 22, y - 34, 3, INK) + path(f"M{x + 26} {y - 24} q4 10 -2 12", C["rot"], INK, 2) + path(f"M{x - 20} {y - 4} q14 -10 30 2", "none", INK, 2) + \
        line(x - 8, y + 34, x - 10, y + 50, C["orange"], 3) + line(x + 8, y + 34, x + 10, y + 50, C["orange"], 3)


B["bauernhof"] = svg(boden(C["gruenh"], 136) + huhn(92, 92) + ell(176, 120, 18, 22, "#f6ecd8", INK, 2.5))
B["wiese"] = svg(rect(0, 0, 240, 160, "#eaf6fd") + boden(C["gruenh"], 96) + rect(0, 104, 240, 56, C["gruenh"]) +
                 "".join(path(f"M{x} 160 q{(-1) ** x * 4} -30 {(-1) ** x * 8} -46", "none", C["gruen"], 3) for x in range(6, 240, 11)) +
                 blume(50, 92, C["gelb"], C["orange"], 9) + blume(120, 80, C["weiss"], C["gelb"], 10) + blume(190, 96, C["rot"], C["gelb"], 9) +
                 line(50, 100, 50, 140, C["gruend"], 3) + line(120, 90, 120, 140, C["gruend"], 3) + line(190, 104, 190, 140, C["gruend"], 3) +
                 path("M150 40 q10 -14 20 0 q10 -14 20 0 q-10 12 -20 4 q-10 8 -20 -4z", C["gelb"], INK, 2) + line(170, 40, 170, 54, INK, 3))
B["wald"] = svg(rect(0, 0, 240, 160, "#eef8f1") + tanne(40, 40, .9) + tanne(200, 36, .95) + baum_laub(120, 76, 1.05, C["gruen"]) + tanne(80, 70, .6, "#2f7d4f") +
                rect(0, 136, 240, 24, C["braunh"]) + path("M150 136 q4 -16 18 -16 q12 0 14 16z", C["rot"], INK, 2) + line(166, 136, 166, 146, INK, 3))
B["teich"] = svg(rect(0, 0, 240, 160, "#eef8f1") + ell(120, 104, 104, 40, C["himmel"], INK, 2.5) + ell(120, 104, 84, 26, "#8ccaf0") +
                 ell(90, 100, 16, 6, C["gruen"], INK, 2) + ell(150, 110, 14, 5, C["gruen"], INK, 2) + blume(150, 104, C["rosa"], C["gelb"], 5) +
                 "".join(path(f"M{x} 112 q2 -40 6 -70", "none", C["gruend"], 3) + ell(x + 6, 44, 4, 12, C["braun"]) for x in (20, 30, 206)) +
                 path("M100 124 q8 -6 16 0 q-8 6 -16 0z", C["orange"], INK, 2))


def biene(x, y, s=1):
    k = ell(x, y, 30 * s, 22 * s, C["gelb"], INK, 2.5)
    k += path(f"M{x - 10 * s} {y - 21 * s} v42 M{x + 6 * s} {y - 21 * s} v42", "none", INK, 7 * s)
    k += ell(x - 2 * s, y - 32 * s, 18 * s, 12 * s, "#e9f4fc", INK, 2) + ell(x + 16 * s, y - 28 * s, 14 * s, 10 * s, "#e9f4fc", INK, 2)
    k += circ(x + 30 * s, y - 4 * s, 12 * s, INK) + circ(x + 34 * s, y - 8 * s, 3 * s, C["weiss"])
    k += path(f"M{x + 34 * s} {y - 16 * s} q4 -14 12 -16 M{x + 28 * s} {y - 16 * s} q-2 -14 4 -18", "none", INK, 2)
    return k + poly([(x - 30 * s, y), (x - 42 * s, y + 3 * s), (x - 30 * s, y + 6 * s)], INK)


B["biene"] = svg(biene(110, 92, 1.3) + path("M20 140 q30 -20 60 0", "none", C["grau"], 2.5, ' stroke-dasharray="4 6"') + blume(200, 118, C["lila"], C["gelb"], 9))


def pfeil(x1, y1, x2, y2, f=INK, sw=3):
    a = math.atan2(y2 - y1, x2 - x1)
    return line(x1, y1, x2, y2, f, sw) + path(f"M{x2 - 9 * math.cos(a - .5)} {y2 - 9 * math.sin(a - .5)} L{x2} {y2} L{x2 - 9 * math.cos(a + .5)} {y2 - 9 * math.sin(a + .5)}", "none", f, sw)


B["nahrungskette"] = svg(blatt(18, 84, 40, 14, -10, C["gruen"]) + pfeil(64, 82, 82, 82) +
                         ell(106, 84, 18, 10, "#9bc53d", INK, 2) + circ(122, 80, 5, "#9bc53d", INK, 2) + pfeil(132, 82, 150, 82) +
                         vogel(184, 76, .6, "#7b8794", C["orange"]) + T("Blatt → Raupe → Vogel", 120, 140, 1))
B["nahrungskette"] = svg(blatt(14, 80, 40, 14, -10, C["gruen"]) + pfeil(62, 80, 82, 80) +
                         ell(106, 82, 18, 10, "#9bc53d", INK, 2) + circ(124, 78, 6, "#9bc53d", INK, 2) + pfeil(136, 80, 156, 80) +
                         vogel(194, 76, .55, "#7b8794", C["orange"]))


def aehre(x, y):
    s = line(x, y, x, y + 90, C["gelbd"], 3)
    for i in range(6):
        s += ell(x - 6, y + 10 + i * 9, 5, 8, C["gelb"], INK, 1.5) + ell(x + 6, y + 10 + i * 9, 5, 8, C["gelb"], INK, 1.5)
    return s + path(f"M{x} {y + 6} l-2 -16 M{x - 6} {y + 8} l-8 -14 M{x + 6} {y + 8} l8 -14", "none", C["gelbd"], 1.5)


B["getreide"] = svg(boden(C["braunh"], 136) + aehre(60, 30) + aehre(90, 40) + ell(166, 112, 34, 24, "#c79a5f", INK, 2.5) + circ(154, 104, 2.5, "#7d5a3c") + circ(176, 118, 2.5, "#7d5a3c") + circ(168, 100, 2, "#7d5a3c"))


def auge(x, y):
    return path(f"M{x - 22} {y} q22 -20 44 0 q-22 20 -44 0z", C["weiss"], INK, 2.5) + circ(x, y, 8, C["blau"]) + circ(x, y, 3.5, INK)


def nase(x, y):
    return path(f"M{x} {y - 22} q-4 18 -12 26 q8 6 18 2", "none", INK, 3)


def hand(x, y):
    return path(f"M{x - 14} {y + 22} v-26 q0 -6 5 -6 q5 0 5 6 v-10 q0 -6 5 -6 q5 0 5 6 v4 q0 -6 5 -6 q5 0 5 6 v10 q4 -8 9 -4 q4 3 -1 12 l-10 18z", C["haut"], INK, 2)


B["sinne"] = svg(circ(42, 48, 28, C["blauh"]) + auge(42, 48) + circ(120, 48, 28, C["roth"]) + path("M112 34 q22 -4 20 18 q-2 18 -18 14 q8 -6 4 -14 q-4 -6 -8 -2", "none", INK, 3) +
                 circ(198, 48, 28, C["gelb"]) + nase(202, 50) + circ(80, 118, 28, C["gruenh"]) + hand(80, 116) + circ(160, 118, 28, C["lilah"]) +
                 path("M146 116 q14 14 28 0 q-14 22 -28 0z", C["rot"], INK, 2))


def zahn(x, y, s=1):
    return path(f"M{x - 30 * s} {y - 30 * s} q30 -16 60 0 q8 24 -4 44 q-6 26 -12 40 q-6 2 -8 -10 q-4 -18 -6 -18 q-2 0 -6 18 q-2 12 -8 10 q-6 -14 -12 -40 q-12 -20 -4 -44z", C["weiss"], INK, 3)


B["zahn"] = svg(zahn(96, 72, 1.2) + g(rect(0, 0, 14, 90, C["blau"], 4, INK, 2) + rect(-4, -26, 22, 28, C["weiss"], 4, INK, 2) + "".join(line(-1 + i * 4, -26, -1 + i * 4, -36, C["blau"], 2) for i in range(6)), "translate(176 50) rotate(20)") +
                path("M60 40 l-8 -8 M132 40 l8 -8", "none", C["gelbd"], 3))


def apfel(x, y, r, f):
    return path(f"M{x} {y - r * .6} c-{r * 1.3} -{r * .8} -{r * 1.5} {r * 1.1} 0 {r * 1.5} c{r * 1.5} -{r * .4} {r * 1.3} -{r * 2.3} 0 -{r * 1.5}z", f, INK, 2) + \
        path(f"M{x} {y - r * .6} q2 -{r * .5} {r * .3} -{r * .6}", "none", C["braun"], 2.5) + blatt(x + 2, y - r * .9, r * .7, r * .25, -30, C["gruen"], False)


B["ernaehrung"] = svg(ell(120, 96, 100, 46, C["weiss"], INK, 2.5) + ell(120, 96, 80, 34, "#f8f6f1") + apfel(78, 92, 22, C["rot"]) +
                      path("M118 104 q-20 -40 10 -44 q14 12 -10 44z", C["orange"], INK, 2) + path("M118 60 l-4 -8 M122 60 l4 -10", "none", C["gruen"], 3) +
                      ell(168, 96, 26, 16, "#e3c48a", INK, 2) + line(152, 92, 184, 92, "#c79a5f", 2) + line(150, 100, 186, 100, "#c79a5f", 2))


def skelett(x, y):
    s = circ(x, y, 14, C["weiss"], INK, 2.5) + circ(x - 5, y - 2, 3, INK) + circ(x + 5, y - 2, 3, INK)
    s += line(x, y + 14, x, y + 66, INK, 4)
    for i in range(4):
        s += path(f"M{x - 18} {y + 26 + i * 8} q18 6 36 0", "none", INK, 2.5)
    s += line(x, y + 22, x - 30, y + 50, INK, 3.5) + line(x - 30, y + 50, x - 34, y + 78, INK, 3.5) + line(x, y + 22, x + 30, y + 50, INK, 3.5) + line(x + 30, y + 50, x + 34, y + 78, INK, 3.5)
    s += path(f"M{x - 14} {y + 66} h28 l-4 8 h-20z", C["weiss"], INK, 2.5) + line(x - 10, y + 74, x - 14, y + 104, INK, 3.5) + line(x + 10, y + 74, x + 14, y + 104, INK, 3.5)
    s += line(x - 14, y + 104, x - 16, y + 130, INK, 3.5) + line(x + 14, y + 104, x + 16, y + 130, INK, 3.5)
    for (a, b) in [(x - 30, y + 50), (x + 30, y + 50), (x - 14, y + 104), (x + 14, y + 104)]:
        s += circ(a, b, 4, C["rot"])
    return s


B["skelett"] = svg(skelett(120, 18))


def person(x, y, h, f):
    k = h * .14
    return circ(x, y + k, k, C["haut"], INK, 2) + rect(x - h * .14, y + 2 * k + 2, h * .28, h * .42, f, h * .06, INK, 2) + \
        line(x - h * .07, y + 2 * k + 2 + h * .42, x - h * .07, y + h, INK, 3) + line(x + h * .07, y + 2 * k + 2 + h * .42, x + h * .07, y + h, INK, 3)


B["entwicklung"] = svg(line(20, 146, 220, 146, C["grau"], 3) + person(40, 106, 40, C["gelb"]) + person(92, 76, 70, C["gruen"]) + person(148, 50, 96, C["blau"]) + person(200, 42, 104, C["rot"]))
B["stopp"] = svg(circ(120, 80, 66, C["roth"]) + g(path("M-30 50 v-60 q0 -10 9 -10 q9 0 9 10 v-18 q0 -10 9 -10 q9 0 9 10 v-6 q0 -10 9 -10 q9 0 9 10 v8 q0 -10 9 -10 q9 0 9 10 v40 q0 30 -28 46 h-26 q-14 -10 -24 -20z", C["haut"], INK, 3), "translate(120 70)") +
                 T("STOPP", 120, 152, 1))
B["erste-hilfe"] = svg(rect(40, 30, 160, 100, C["weiss"], 14, INK) + rect(54, 44, 52, 72, C["gruen"], 8) + rect(70, 60, 20, 40, C["weiss"], 2) + rect(60, 70, 40, 20, C["weiss"], 2) +
                       T("112", 150, 92, 34, C["rot"]))


def wolke(x, y, s, f=C["weiss"]):
    return path(f"M{x - 40 * s} {y + 14 * s} q-16 0 -16 -14 q0 -16 18 -16 q2 -22 26 -22 q18 0 24 14 q8 -10 22 -4 q14 6 10 22 q16 2 16 16 q0 14 -16 14z", f, INK, 2.5)


B["wetter"] = svg(circ(76, 54, 30, C["gelb"], C["gelbd"], 2.5) + "".join(line(76 + 38 * math.cos(i * math.pi / 4), 54 + 38 * math.sin(i * math.pi / 4), 76 + 48 * math.cos(i * math.pi / 4), 54 + 48 * math.sin(i * math.pi / 4), C["gelbd"], 3) for i in range(8)) +
                  wolke(150, 76, 1.1) + "".join(line(124 + i * 18, 106, 118 + i * 18, 122, C["blau"], 3) for i in range(4)) +
                  rect(190, 20, 14, 80, C["weiss"], 7, INK, 2) + circ(197, 108, 12, C["rot"], INK, 2) + rect(194, 50, 6, 52, C["rot"]))


def tropfen(x, y, s, f=C["blau"]):
    return path(f"M{x} {y - 20 * s} q{16 * s} {20 * s} {14 * s} {30 * s} a{14 * s} {14 * s} 0 0 1 -{28 * s} 0 q-{2 * s} -{10 * s} {14 * s} -{30 * s}z", f, INK, 2)


B["wasserkreislauf"] = svg(rect(0, 110, 240, 50, C["himmel"]) + path("M0 110 h90 q40 -60 80 -60 q40 0 70 60", C["gruenh"], INK, 2) +
                           circ(36, 30, 18, C["gelb"], C["gelbd"], 2) + wolke(150, 36, .8) + "".join(line(130 + i * 14, 60, 126 + i * 14, 74, C["blau"], 2.5) for i in range(4)) +
                           path("M40 104 q-6 -20 4 -40 M60 104 q-6 -20 4 -40", "none", C["blau"], 2.5, ' stroke-dasharray="4 5"') + path("M180 100 q20 4 40 14", "none", C["blau"], 3))
B["schwimmen"] = svg(rect(40, 30, 160, 116, "#e9f4fc", 10, INK) + rect(42, 70, 156, 74, C["himmel"], 0) + line(42, 70, 198, 70, C["blau"], 2.5) +
                     path("M70 62 q20 18 40 0 v12 h-40z", C["rot"], INK, 2) + rect(130, 54, 30, 22, C["braunh"], 3, INK, 2) + circ(88, 128, 10, "#7b8794", INK, 2) + rect(160, 118, 18, 18, "#9aa3ad", 3, INK, 2))
B["luft"] = svg(path("M90 104 c-40 -10 -40 -80 0 -80 c40 0 40 70 0 80z", C["rot"], INK, 2.5) + path("M90 104 l-6 8 h12z", C["rot"], INK, 2) + path("M90 112 q-10 20 4 40", "none", INK, 2) +
                path("M140 50 h60 q14 0 14 -12 q0 -12 -12 -10 M140 74 h80 q14 0 14 12 q0 12 -12 10 M140 98 h46", "none", C["blau"], 3.5))
B["schall"] = svg(rect(50, 70, 90, 60, C["rot"], 6, INK) + ell(95, 70, 45, 14, C["weiss"], INK, 2.5) + line(70, 130, 70, 70, INK, 2) + line(120, 130, 120, 70, INK, 2) +
                  line(110, 40, 90, 66, C["braun"], 4) + circ(110, 40, 5, C["braun"]) + path("M160 56 q14 18 0 36 M176 44 q24 30 0 60 M192 32 q34 42 0 84", "none", C["blau"], 3.5))
B["magnet"] = svg(path("M60 40 v50 a60 60 0 0 0 120 0 v-50 h-30 v50 a30 30 0 0 1 -60 0 v-50z", C["rot"], INK, 2.5) + rect(60, 30, 30, 26, C["grau"], 0, INK, 2.5) +
                  rect(150, 30, 30, 26, C["grau"], 0, INK, 2.5) + T("N", 75, 50, 16) + T("S", 165, 50, 16) + path("M100 18 l-6 -8 M140 18 l6 -8 M120 14 v-10", "none", GR, 2.5) +
                  g(rect(-3, 0, 6, 24, "#9aa3ad", 1, INK, 1.5), "translate(30 120) rotate(-30)") + g(rect(-3, 0, 6, 24, "#9aa3ad", 1, INK, 1.5), "translate(206 118) rotate(40)"))
B["stoffe"] = svg(rect(24, 70, 60, 60, "#d9a066", 4, INK) + path("M30 84 q22 6 48 0 M30 104 q22 -6 48 0", "none", C["braun"], 2) +
                  path("M108 130 V84 q0 -14 14 -14 h4 q14 0 14 14 v46z", "#dff1fa", INK) + rect(114, 56, 18, 16, "#dff1fa", 2, INK, 2) +
                  rect(160, 80, 60, 50, "#b8c0c8", 4, INK) + line(166, 90, 214, 90, C["weiss"], 2))


def tonne(x, y, f, deckel):
    return path(f"M{x - 26} {y} l4 56 h44 l4 -56z", f, INK, 2.5) + rect(x - 30, y - 10, 60, 12, deckel, 3, INK, 2.5) + line(x - 10, y + 12, x - 8, y + 46, INK, 2) + line(x + 10, y + 12, x + 8, y + 46, INK, 2)


B["muell"] = svg(tonne(50, 70, C["gelb"], C["gelbd"]) + tonne(120, 70, C["blau"], C["blaud"]) + tonne(190, 70, "#7d5a3c", "#5c4029") +
                 path("M106 34 a14 14 0 1 1 6 14 M108 48 l-2 -10 l10 2", "none", C["gruen"], 3))
B["feuer"] = svg(path("M120 140 c-40 0 -54 -34 -36 -62 c6 14 16 16 16 16 c-8 -30 10 -56 30 -66 c-4 22 20 34 24 52 c4 -6 4 -14 2 -20 c16 14 24 40 10 60 c-8 14 -24 20 -46 20z", C["orange"], INK, 2.5) +
                 path("M120 140 c-18 0 -26 -14 -18 -28 c6 6 12 4 12 4 c-2 -16 8 -24 16 -30 c0 14 14 20 12 34 c-2 12 -10 20 -22 20z", C["gelb"]))
B["stromkreis"] = svg(rect(30, 100, 60, 34, C["gelb"], 4, INK) + rect(90, 110, 8, 14, INK, 2) + T("+", 104, 122, 14) +
                      path("M50 100 V40 H110", "none", C["rot"], 3) + path("M98 117 H190 V40 H150", "none", C["blau"], 3) +
                      circ(130, 40, 18, "#fff3b0", INK, 2.5) + path("M122 40 q4 -8 8 0 q4 8 8 0", "none", C["orange"], 2) + path("M130 14 v-8 M150 22 l6 -6 M110 22 l-6 -6", "none", C["gelbd"], 3))


def windrad(x, y, h):
    s = poly([(x - 4, y), (x + 4, y), (x + 7, y + h), (x - 7, y + h)], C["weiss"], INK, 2)
    for i in range(3):
        s += g(path("M0 0 q6 -10 2 -54 q-10 30 -2 54z", C["weiss"], INK, 2), f"translate({x} {y}) rotate({i * 120 + 20})")
    return s + circ(x, y, 5, C["grau"], INK, 2)


B["windrad"] = svg(boden(C["gruenh"], 134) + windrad(80, 60, 80) + windrad(170, 80, 56) + circ(206, 26, 14, C["gelb"], C["gelbd"], 2))
B["hebel"] = svg(poly([(120, 140), (100, 110), (140, 110)], C["grau"], INK) + line(30, 120, 210, 92, C["braun"], 8) + person(60, 46, 64, C["rot"]) +
                 rect(170, 70, 30, 24, C["blau"], 3, INK, 2))
B["hebel"] = svg(poly([(120, 136), (104, 108), (136, 108)], C["grau"], INK) + line(26, 118, 214, 98, C["braun"], 8) + person(52, 56, 58, C["rot"]) + person(186, 50, 46, C["blau"]))
B["planeten"] = svg(rect(0, 0, 240, 160, "#1e2a44", 12) + "".join(circ(x, y, 1.2, C["weiss"]) for x, y in [(20, 20), (60, 140), (200, 20), (226, 128), (140, 150), (100, 14)]) +
                    circ(-10, 80, 48, C["gelb"]) + circ(66, 80, 6, "#b8c0c8") + circ(92, 80, 9, C["orange"]) + circ(124, 80, 10, C["blau"]) + circ(152, 80, 8, C["rot"]) +
                    circ(194, 80, 18, "#e3c48a") + ell(194, 80, 28, 6, "none", "#c9a86a", 2))
B["ampel"] = svg(rect(94, 10, 52, 128, INK, 10) + circ(120, 36, 15, "#5a2a24") + circ(120, 74, 15, "#5a4a1a") + circ(120, 112, 15, "#2fd27a") + rect(114, 138, 12, 20, INK) +
                 path("M30 150 h40 M170 150 h40", "none", C["weiss"], 1))


def rad(x, y, r):
    return circ(x, y, r, "none", INK, 4) + circ(x, y, 3, INK) + "".join(line(x, y, x + r * math.cos(i * math.pi / 4), y + r * math.sin(i * math.pi / 4), C["grau"], 1.5) for i in range(8))


B["fahrrad"] = svg(rad(62, 104, 34) + rad(178, 104, 34) + path("M62 104 L100 104 L148 60 L94 60 Z M100 104 L86 46 M148 60 L178 104 M148 60 L144 42", "none", C["rot"], 5) +
                   line(76, 46, 98, 46, INK, 5) + line(136, 42, 156, 42, INK, 4) + circ(100, 104, 8, "none", INK, 3) + rect(174, 90, 8, 6, C["rot"], 1))


def kartenbild():
    s = path("M30 30 L90 18 L150 30 L210 18 V130 L150 142 L90 130 L30 142z", "#f3ecd8", INK, 2.5) + line(90, 18, 90, 130, INK, 1.5) + line(150, 30, 150, 142, INK, 1.5)
    s += path("M40 110 q40 -30 70 -10 t90 -40", "none", C["blau"], 4) + path("M50 50 q30 10 40 40 q14 20 60 20", "none", C["rot"], 2.5, ' stroke-dasharray="5 5"')
    s += path("M150 86 a10 10 0 1 1 20 0 c0 10 -10 20 -10 20 s-10 -10 -10 -20z", C["rot"], INK, 2) + circ(160, 86, 3.5, C["weiss"])
    return s + tanne(186, 40, .3) + tanne(198, 46, .3)


B["karte"] = svg(kartenbild())


def kompass(x, y, r):
    s = circ(x, y, r, C["weiss"], INK, 3) + circ(x, y, r - 8, "none", C["grau"], 1.5)
    s += poly([(x, y - r + 12), (x + 9, y), (x - 9, y)], C["rot"], INK, 1.5) + poly([(x, y + r - 12), (x + 9, y), (x - 9, y)], C["blauh"], INK, 1.5)
    for t, dx, dy in [("N", 0, -1), ("O", 1, 0), ("S", 0, 1), ("W", -1, 0)]:
        s += T(t, x + dx * (r + 14), y + dy * (r + 14) + 6, 16)
    return s + circ(x, y, 4, INK)


B["kompass"] = svg(kompass(120, 80, 52))
B["bundesland"] = svg(path("M70 40 l30 -16 l40 8 l28 -6 l20 26 l-8 30 l14 24 l-24 26 l-36 -6 l-30 16 l-34 -18 l-6 -32 l-14 -22z", C["gruenh"], INK, 3) +
                      circ(124, 82, 7, C["rot"], INK, 2) + path("M150 60 a12 12 0 1 1 24 0 c0 12 -12 24 -12 24 s-12 -12 -12 -24z", C["rot"], INK, 2) + circ(162, 60, 4, C["weiss"]) +
                      path("M76 104 q24 -10 40 6 t44 10", "none", C["blau"], 3))


def kalender(x, y):
    s = rect(x, y, 120, 110, C["weiss"], 8, INK) + rect(x, y, 120, 30, C["rot"], 8, INK) + rect(x, y + 20, 120, 10, C["rot"])
    s += line(x + 30, y - 8, x + 30, y + 8, INK, 4) + line(x + 90, y - 8, x + 90, y + 8, INK, 4)
    for r in range(4):
        for c in range(5):
            s += rect(x + 10 + c * 21, y + 40 + r * 17, 16, 12, C["blau"] if (r, c) == (1, 2) else C["grauh"], 2)
    return s


B["kalender"] = svg(kalender(60, 30))
B["zeitstrahl"] = svg(line(20, 96, 220, 96, INK, 3) + path("M212 90 l8 6 l-8 6", "none", INK, 3) +
                      "".join(circ(40 + i * 54, 96, 7, f, INK, 2) + T(t, 40 + i * 54, 126, 14) for i, (f, t) in enumerate([(C["gelb"], "0"), (C["gruen"], "3"), (C["blau"], "6"), (C["rot"], "8")])) +
                      person(40, 40, 40, C["gelb"]) + person(94, 30, 50, C["gruen"]) + person(148, 20, 60, C["blau"]) + T("Jahre", 120, 150, 12, GR, weight=700))
B["frueher"] = svg(g(path("M0 0 l14 -20 l14 20 v30 h-28z", "#c79a5f", INK, 2) + circ(14, 10, 4, INK), "translate(40 70)") +
                   circ(48, 116, 8, "none", INK, 2.5) + circ(76, 116, 8, "none", INK, 2.5) + line(40, 104, 82, 104, INK, 2.5) + T("früher", 60, 148, 14, GR, weight=700) +
                   rect(150, 40, 60, 90, INK, 8) + rect(155, 48, 50, 72, C["blauh"], 3) + T("heute", 180, 148, 14, GR, weight=700) + line(120, 30, 120, 140, C["grau"], 2, ' stroke-dasharray="4 5"'))
B["burg"] = svg(boden(C["gruenh"], 140) + rect(60, 60, 120, 80, "#cfc3ad", 0, INK) + rect(48, 36, 36, 104, "#bfb19a", 0, INK) + rect(156, 36, 36, 104, "#bfb19a", 0, INK) +
                "".join(rect(48 + i * 12, 26, 8, 12, "#bfb19a", 0, INK, 2) for i in range(3)) + "".join(rect(156 + i * 12, 26, 8, 12, "#bfb19a", 0, INK, 2) for i in range(3)) +
                path("M104 140 v-30 a16 16 0 0 1 32 0 v30", INK) + line(174, 36, 174, 6, INK, 2.5) + poly([(174, 6), (196, 12), (174, 18)], C["rot"], INK, 2))
B["gluehbirne"] = svg(path("M120 20 a40 40 0 0 1 24 72 v14 h-48 v-14 a40 40 0 0 1 24 -72z", "#fff3b0", INK, 3) + rect(98, 106, 44, 10, C["grau"], 3, INK, 2) + rect(102, 116, 36, 10, C["grau"], 3, INK, 2) +
                      path("M110 92 v-26 l10 10 l10 -10 v26", "none", C["orange"], 2.5) + path("M60 40 l-12 -8 M64 76 h-14 M180 40 l12 -8 M176 76 h14", "none", C["gelbd"], 3))
B["klasse"] = svg(person(48, 40, 90, C["rot"]) + person(96, 30, 100, C["blau"]) + person(144, 34, 96, C["gruen"]) + person(192, 44, 86, C["gelb"]))
B["kinderrechte"] = svg(path("M120 140 c-60 -36 -80 -64 -70 -90 c10 -24 50 -26 70 4 c20 -30 60 -28 70 -4 c10 26 -10 54 -70 90z", C["rot"], INK, 2.5) +
                        person(98, 54, 56, C["gelb"]) + person(142, 54, 56, C["blau"]))


def urne(x, y):
    return rect(x - 46, y, 92, 70, C["blau"], 6, INK) + rect(x - 22, y - 4, 44, 8, INK, 3) + g(rect(-14, -20, 28, 34, C["weiss"], 2, INK, 2) + path("M-7 -4 l5 6 l10 -12", "none", C["rot"], 3), f"translate({x} {y - 16}) rotate(-8)")


B["wahl"] = svg(urne(120, 66) + T("Wahl", 120, 112, 18, C["weiss"]))
B["berufe"] = svg(path("M40 96 a40 34 0 0 1 80 0 h8 v10 h-96 v-10z", C["gelb"], INK, 2.5) + rect(72, 54, 16, 12, C["gelbd"], 2) +
                  g(rect(-4, 0, 8, 70, C["braun"], 2, INK, 2) + rect(-18, -8, 36, 16, "#9aa3ad", 3, INK, 2), "translate(170 60) rotate(30)") +
                  g(path("M0 0 v-40 a12 12 0 0 1 24 0 v40", "none", INK, 2.5) + circ(12, 4, 12, C["grau"], INK, 2), "translate(160 110) rotate(-20)"))
B["einkauf"] = svg(path("M30 40 h24 l22 70 h100 l18 -52 h-128", "none", INK, 4) + circ(92, 130, 10, C["weiss"], INK, 3) + circ(166, 130, 10, C["weiss"], INK, 3) +
                   rect(82, 66, 30, 36, C["rot"], 4, INK, 2) + rect(118, 60, 24, 42, C["blau"], 4, INK, 2) + apfel(160, 86, 14, C["gruen"]))
B["vielfalt"] = svg("".join(g(path("M0 40 v-26 q0 -6 5 -6 q5 0 5 6 v-12 q0 -6 5 -6 q5 0 5 6 v4 q0 -6 5 -6 q5 0 5 6 v8 q0 -6 5 -6 q5 0 5 6 v22 q0 20 -20 24 q-20 0 -20 -20z", f, INK, 2.5),
                              f"translate({x} 50) rotate({r})") for x, r, f in [(30, -16, "#f2c9a0"), (78, -6, "#c68c5a"), (126, 6, "#8d5a3b"), (174, 16, "#f6dcc0")]))
B["feuerwehr"] = svg(rect(20, 66, 150, 56, C["rot"], 6, INK) + rect(150, 46, 70, 76, C["rot"], 6, INK) + rect(164, 56, 44, 28, "#e9f4fc", 3, INK, 2) +
                     line(30, 58, 140, 40, INK, 3) + line(30, 66, 140, 48, INK, 3) + "".join(line(40 + i * 20, 63 - i * 3.3, 40 + i * 20, 55 - i * 3.3, INK, 2) for i in range(5)) +
                     rect(176, 36, 20, 10, C["blau"], 3, INK, 2) + circ(60, 124, 14, INK) + circ(186, 124, 14, INK) + circ(60, 124, 5, C["grau"]) + circ(186, 124, 5, C["grau"]))
B["tablet"] = svg(rect(50, 20, 140, 120, INK, 14) + rect(60, 30, 120, 100, C["blauh"], 4) + rect(70, 40, 46, 36, C["gelb"], 4) + rect(124, 40, 46, 36, C["gruenh"], 4) +
                  rect(70, 84, 46, 36, C["roth"], 4) + rect(124, 84, 46, 36, C["lilah"], 4))
B["internet"] = svg(circ(96, 80, 54, C["himmel"], INK, 3) + ell(96, 80, 22, 54, "none", INK, 2) + line(42, 80, 150, 80, INK, 2) + path("M50 54 q46 14 92 0 M50 106 q46 -14 92 0", "none", INK, 2) +
                    rect(150, 80, 64, 52, C["gelb"], 8, INK) + path("M164 80 v-14 a18 18 0 0 1 36 0 v14", "none", INK, 5) + circ(182, 104, 6, INK) + line(182, 108, 182, 118, INK, 4))

B["nahrungskette"] = svg(blatt(10, 80, 36, 13, -10, C["gruen"]) + pfeil(54, 80, 72, 80) +
                         ell(94, 82, 16, 9, "#9bc53d", INK, 2) + circ(110, 78, 6, "#9bc53d", INK, 2) + pfeil(122, 80, 140, 80) +
                         vogel(186, 74, .5, "#7b8794", C["orange"]))

B["trinken"] = svg(path("M70 40 h44 l-6 92 q-1 8 -9 8 h-14 q-8 0 -9 -8z", "#e9f4fc", INK, 2.5) + path("M73 70 h38 l-4 60 q-1 6 -7 6 h-16 q-6 0 -7 -6z", C["himmel"]) +
                   path("M70 40 h44 l-6 92 q-1 8 -9 8 h-14 q-8 0 -9 -8z", "none", INK, 2.5) + circ(84, 96, 3, C["weiss"]) + circ(96, 112, 2.5, C["weiss"]) + circ(90, 84, 2, C["weiss"]) +
                   path("M140 52 q0 -14 14 -16 h12 q14 2 14 16 l8 70 q1 14 -14 16 h-28 q-15 -2 -14 -16z", "#e9f4fc", INK, 2.5) + path("M139 74 h48 l5 46 q1 12 -12 14 h-34 q-13 -2 -12 -14z", C["himmel"]) +
                   path("M140 52 q0 -14 14 -16 h12 q14 2 14 16 l8 70 q1 14 -14 16 h-28 q-15 -2 -14 -16z", "none", INK, 2.5) + path("M152 36 v-10 h16 v10", "none", INK, 2.5) +
                   circ(164, 98, 10, C["gelb"], INK, 2) + path("M157 98 h14 M164 91 v14", "none", C["gelbd"], 1.5) + blatt(150, 82, 18, 6, -30, C["gruen"]) +
                   tropfen(44, 60, .8) + tropfen(206, 46, .6))
B["obst-gemuese"] = svg(ell(120, 128, 96, 14, C["grauh"]) + apfel(70, 96, 26, C["rot"]) +
                        g(path("M0 0 q10 -4 18 2 l-6 64 q-3 8 -6 0z", C["orange"], INK, 2.5) + path("M4 14 h8 M5 30 h6 M6 46 h4", "none", "#c96a1f", 2) +
                          path("M9 -2 q-10 -18 -4 -26 M9 -2 q2 -20 10 -24 M9 -2 q12 -14 20 -12", "none", C["gruen"], 3), "translate(108 60) rotate(-12)") +
                        path("M176 72 q-14 4 -16 30 q0 26 22 26 q22 0 22 -26 q-2 -26 -16 -30 q4 -16 -6 -22 q-10 6 -6 22z", "#c8d94a", INK, 2.5) +
                        path("M180 52 q2 -8 8 -10", "none", C["braun"], 2.5) + blatt(186, 48, 18, 6, -20, C["gruen"], False))
B["saison-region"] = svg(kalender(40, 30) + apfel(178, 104, 24, C["gruen"]) + circ(196, 36, 16, C["gelb"], C["gelbd"], 2) +
                         "".join(line(196 + 24 * math.cos(a), 36 + 24 * math.sin(a), 196 + 30 * math.cos(a), 36 + 30 * math.sin(a), C["gelbd"], 2.5) for a in [i * math.pi / 4 for i in range(8)]))
B["getreide-brot"] = svg(ell(110, 134, 96, 12, C["grauh"]) + path("M30 130 q-8 -56 52 -66 q54 -6 66 40 q6 26 -8 26z", "#d9a066", INK, 2.5) +
                         path("M54 96 q12 -10 24 0 M70 112 q12 -10 24 0 M92 90 q12 -10 24 0", "none", "#a8723f", 2.5) +
                         "".join(g("".join(g(path("M0 0 q-8 -10 0 -20 q8 10 0 20z", C["gelb"], INK, 1.8), f"translate({(-6 if i % 2 else 6)} {-i * 13}) rotate({-28 if i % 2 else 28})") for i in range(6)) +
                                   path("M0 18 V-70", "none", C["gelbd"], 3) + path("M0 -70 l-5 -16 M0 -70 l5 -16 M0 -70 v-18", "none", C["gelbd"], 1.5), f"translate({x} 110) rotate({r})")
                                 for x, r in ((178, -8), (204, 10))))
B["milch"] = svg(ell(120, 134, 96, 12, C["grauh"]) + path("M70 50 h36 v14 l10 14 v56 q0 6 -6 6 h-48 q-6 0 -6 -6 v-56 l10 -14z", C["weiss"], INK, 2.5) +
                 rect(70, 42, 36, 10, C["blau"], 3, INK, 2) + path("M60 92 h56 v26 h-56z", C["blauh"]) + T("Milch", 88, 110, 13, C["blaud"]) +
                 path("M60 78 v56 q0 6 6 6 h48 q6 0 6 -6 v-56", "none", INK, 2.5) +
                 path("M134 132 l70 0 l-12 -40 z", C["gelb"], INK, 2.5) + circ(176, 122, 5, "#e6b02e") + circ(189, 112, 3.5, "#e6b02e") + circ(160, 127, 3, "#e6b02e"))
B["kochen"] = svg(ell(120, 136, 96, 10, C["grauh"]) + path("M58 84 h96 v38 q0 14 -14 14 h-68 q-14 0 -14 -14z", "#9aa3ad", INK, 2.5) +
                  rect(50, 76, 112, 10, "#b8c0c8", 4, INK, 2.5) + path("M162 80 h22", "none", INK, 4) + path("M58 98 h-10 M154 98 h10", "none", INK, 4) +
                  path("M80 66 q-6 -10 0 -20 q6 -10 0 -20 M106 66 q-6 -10 0 -20 q6 -10 0 -20 M132 66 q-6 -10 0 -20 q6 -10 0 -20", "none", C["grau"], 2.5) +
                  g(rect(-3, 0, 6, 40, C["braun"], 3, INK, 2) + ell(0, -10, 10, 14, C["braunh"], INK, 2), "translate(196 74) rotate(20)"))

# Lebensmittel wertschätzen: krumme Möhre, reife Banane mit Flecken und ein Herz
B["lebensmittel-wertschaetzen"] = svg(ell(120, 138, 92, 9, C["grauh"]) +
    path("M60 128 q-10 -30 4 -52 q10 -16 4 -36 q10 4 14 18 q8 26 -4 46 q-8 14 -2 24 q-8 4 -16 0z", "#f08a24", INK, 2.5) +
    path("M66 92 h8 M70 106 h7 M64 118 h6", "none", INK, 1.8) +
    path("M70 42 q-10 -14 -4 -24 M72 42 q2 -16 12 -22 M70 42 q-14 -6 -22 -2", "none", "#3f9a3a", 3) +
    path("M104 126 q40 6 68 -26 q10 -12 12 -28 q6 2 6 10 q-2 30 -34 48 q-26 12 -52 4z", "#f6d44a", INK, 2.5) +
    circ(134, 122, 3, "#8a5a2b") + circ(156, 112, 2.5, "#8a5a2b") + circ(170, 96, 2.2, "#8a5a2b") + circ(146, 120, 1.8, "#8a5a2b") +
    path("M184 72 l4 -8 l6 4 l-4 8", "#7a5a2a", INK, 2) +
    path("M150 58 q-10 -14 -22 -6 q-10 8 0 20 l22 18 l22 -18 q10 -12 0 -20 q-12 -8 -22 6z", "#e5484d", INK, 2.5))
