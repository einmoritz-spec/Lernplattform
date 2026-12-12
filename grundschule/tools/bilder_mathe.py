from svgkit import *
import math

B = {}


def punkte_reihe(x, y, n, farbe, r=8, ab=19, fuenf=True):
    s = ""
    for i in range(n):
        s += circ(x + i * ab + (6 if fuenf and i >= 5 else 0), y, r, farbe)
    return s


def zf(x, y, rot, blau, z=10):
    s = rect(x - 14, y - 14, 10 * 19 + 6 + 10, 2 * 22 + 8, C["weiss"], 6, INK, 2.5)
    for r in range(2):
        for i in range(10):
            k = r * 10 + i
            farbe = C["rot"] if k < rot else C["blau"] if k < rot + blau else None
            cx, cy = x + i * 19 + (6 if i >= 5 else 0), y + r * 22
            s += circ(cx, cy, 8, farbe) if farbe else circ(cx, cy, 7.5, "none", C["grau"], 2, ' stroke-dasharray="3 3"')
    return s


B["zahlen-20"] = svg(zf(26, 58, 7, 0) + T("7", 120, 140, 44, C["blau"]) + punkte_reihe(150, 22, 0, C["rot"]))
B["zwanzigerfeld"] = svg(zf(26, 46, 8, 5) + T("8 + 5 = 13", 120, 140, 30, INK))

# Zahlenhaus
B["zerlegung"] = svg(poly([(70, 52), (120, 14), (170, 52)], C["rot"]) + rect(70, 52, 100, 96, C["weiss"], 0, INK) +
                     T("7", 120, 46, 26, C["weiss"]) + line(120, 52, 120, 148, INK, 2) +
                     "".join(line(70, 52 + i * 24, 170, 52 + i * 24, INK, 2) for i in range(1, 4)) +
                     "".join(T(a, 95, 72 + i * 24, 18) + T(b, 145, 72 + i * 24, 18) for i, (a, b) in enumerate([("0", "7"), ("1", "6"), ("2", "5"), ("3", "4")])))


def hundert(x, y, k, hl):
    s = ""
    for i in range(100):
        r, c = divmod(i, 10)
        farbe = C["blau"] if (i + 1) in hl else C["weiss"]
        s += rect(x + c * k, y + r * k, k - 1.5, k - 1.5, farbe, 2, C["grau"] if farbe == C["weiss"] else None, 1)
    return s


B["hundertertafel"] = svg(hundert(70, 14, 13.4, {5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100}))

# Rechenstrich
B["rechenstrich"] = svg(line(20, 100, 220, 100, INK, 3) + "".join(line(x, 94, x, 106, INK, 3) for x in (30, 150, 200)) +
                        path("M30 92 Q90 40 150 92", "none", C["blau"], 3) + path("M150 92 Q175 62 200 92", "none", C["rot"], 3) +
                        T("+30", 90, 56, 18, C["blau"]) + T("+4", 175, 64, 16, C["rot"]) + T("45", 30, 128, 18) + T("75", 150, 128, 18) + T("79", 200, 128, 18) +
                        T("45 + 34 = 79", 120, 26, 20))


def feld(x, y, rows, cols, farbe, ab=17, r=6.5):
    return "".join(circ(x + c * ab, y + r_ * ab, r, farbe) for r_ in range(rows) for c in range(cols))


B["einmaleins"] = svg(rect(40, 24, 104, 86, C["weiss"], 10, INK) + feld(58, 42, 3, 5, C["blau"]) + feld(58, 42, 0, 0, C["blau"]) +
                      T("3 · 5 = 15", 175, 78, 22) + T("·", 190, 120, 1) + T("5 · 3", 92, 140, 18, C["grau"]))


def gruppe(x, y, n, farbe):
    s = ell(x, y, 32, 26, C["weiss"], INK, 2.5)
    for i in range(n):
        a = i / n * 2 * math.pi
        s += circ(x + 14 * math.cos(a), y + 11 * math.sin(a), 6, farbe)
    return s


B["teilen"] = svg(gruppe(52, 66, 4, C["rot"]) + gruppe(120, 66, 4, C["rot"]) + gruppe(188, 66, 4, C["rot"]) + T("12 : 3 = 4", 120, 138, 24))


def wuerfel_iso(x, y, s, farbe, dunkel, hell):
    return (poly([(x, y), (x + s, y - s / 2), (x + 2 * s, y), (x + s, y + s / 2)], hell, INK, 1.5) +
            poly([(x, y), (x + s, y + s / 2), (x + s, y + 1.5 * s), (x, y + s)], farbe, INK, 1.5) +
            poly([(x + s, y + s / 2), (x + 2 * s, y), (x + 2 * s, y + s), (x + s, y + 1.5 * s)], dunkel, INK, 1.5))


def platte(x, y, w, tief, h, farbe, dunkel, hell):
    return (poly([(x, y), (x + tief, y - tief / 2), (x + tief + w, y - tief / 2 + w / 2), (x + w, y + w / 2)], hell, INK, 1.5) +
            poly([(x, y), (x + w, y + w / 2), (x + w, y + w / 2 + h), (x, y + h)], farbe, INK, 1.5) +
            poly([(x + w, y + w / 2), (x + tief + w, y - tief / 2 + w / 2), (x + tief + w, y - tief / 2 + w / 2 + h), (x + w, y + w / 2 + h)], dunkel, INK, 1.5))


B["tausenderbuch"] = svg(platte(20, 70, 70, 70, 10, C["gelb"], C["gelbd"], "#fbe3a0") +
                         "".join(platte(118 + i * 9, 86 - i * 4.5, 70, 7, 7, C["blau"], C["blaud"], C["blauh"]) for i in range(0)) +
                         "".join(wuerfel_iso(120 + i * 10, 60 + 0, 7, C["blau"], C["blaud"], C["blauh"]) for i in range(0)) +
                         platte(120, 92, 70, 8, 8, C["blau"], C["blaud"], C["blauh"]) + platte(120, 76, 70, 8, 8, C["blau"], C["blaud"], C["blauh"]) +
                         wuerfel_iso(200, 120, 8, C["rot"], C["rotd"], C["roth"]) + wuerfel_iso(184, 128, 8, C["rot"], C["rotd"], C["roth"]) +
                         T("H", 56, 140, 18) + T("Z", 160, 140, 18) + T("E", 205, 152, 14))


def stellenrechnung(zeilen, op, x=150, y=30, dz=26, size=22, strich_ab=2):
    s = ""
    for i, z in enumerate(zeilen):
        s += T(z, x, y + i * dz, size, INK, "end", 800)
        if i == strich_ab - 1:
            s += T(op, x - 70, y + i * dz, size, C["rot"], "middle")
    s += line(x - 80, y + (strich_ab - 1) * dz + 8, x + 2, y + (strich_ab - 1) * dz + 8, INK, 2.5)
    return s


def karo(x, y, w, h, k=14):
    s = rect(x, y, w, h, C["weiss"], 6)
    for i in range(1, int(w / k)):
        s += line(x + i * k, y + 2, x + i * k, y + h - 2, C["blauh"], 1)
    for j in range(1, int(h / k)):
        s += line(x + 2, y + j * k, x + w - 2, y + j * k, C["blauh"], 1)
    return s


B["schrift-rech-basis"] = ""
B["schriftlich-plus"] = svg(karo(50, 12, 140, 136) + T("4 5 7", 160, 44, 24, INK, "end") + T("+ 3 6 8", 160, 72, 24, INK, "end") +
                            T("1 1", 146, 90, 13, C["rot"], "end") + line(78, 96, 166, 96, INK, 2.5) + T("8 2 5", 160, 124, 24, C["blau"], "end"))
B["schriftlich-minus"] = svg(karo(50, 12, 140, 136) + T("7 3 2", 160, 44, 24, INK, "end") + T("− 4 5 8", 160, 72, 24, INK, "end") +
                             T("1 1", 146, 90, 13, C["rot"], "end") + line(78, 96, 166, 96, INK, 2.5) + T("2 7 4", 160, 124, 24, C["blau"], "end"))
B["schriftlich-mal"] = svg(karo(40, 12, 160, 136) + T("2 4 3 · 2 1", 186, 44, 22, INK, "end") + line(60, 54, 190, 54, INK, 2.5) +
                           T("4 8 6", 166, 80, 22, INK, "end") + T("2 4 3", 186, 104, 22, INK, "end") + line(60, 114, 190, 114, INK, 2.5) +
                           T("5 1 0 3", 186, 138, 22, C["blau"], "end"))
B["schriftlich-geteilt"] = svg(karo(30, 12, 180, 136) + T("8 4 6 : 3 = 2 8 2", 200, 44, 20, INK, "end") +
                               T("−6", 72, 68, 18, C["rot"], "end") + T("2 4", 82, 92, 18, INK, "end") + T("−2 4", 82, 114, 18, C["rot"], "end") + T("0 6", 100, 136, 18, INK, "end") +
                               T("2 8 2", 200, 44, 20, C["blau"], "end"))


def swt(x, y, kopf, werte, k=30):
    s = ""
    for i, (h, w) in enumerate(zip(kopf, werte)):
        s += rect(x + i * k, y, k, 28, [C["lilah"], C["roth"], C["gelb"], C["gruenh"], C["blauh"], C["roth"], C["gelb"]][i % 7], 0, INK, 1.5)
        s += rect(x + i * k, y + 28, k, 36, C["weiss"], 0, INK, 1.5)
        s += T(h, x + i * k + k / 2, y + 20, 14) + T(w, x + i * k + k / 2, y + 55, 22, C["blau"])
    return s


B["stellenwerttafel"] = svg(swt(15, 30, ["M", "HT", "ZT", "T", "H", "Z", "E"], ["", "4", "0", "7", "2", "5", "3"]) + T("407 253", 120, 136, 26))

B["teiler"] = svg(T("24", 120, 60, 40, C["blau"]) + "".join(
    rect(24 + i * 25, 86, 20, 20, C["gruenh"], 5) + T(t, 34 + i * 25, 101, 12) for i, t in enumerate(["1", "2", "3", "4", "6", "8", "12", "24"])) +
                  T("Teiler von 24", 120, 140, 16, "#6b7280", weight=700))

B["rechengesetze"] = svg(feld(30, 40, 2, 3, C["rot"]) + feld(84, 40, 2, 4, C["blau"]) + T("6 + 8", 82, 104, 20) +
                         feld(140, 40, 2, 4, C["blau"]) + feld(208, 40, 2, 0, C["rot"]) + feld(212, 40, 2, 0, C["rot"]) +
                         "".join(circ(212 + c * 0, 40 + r * 17, 0, C["rot"]) for r in range(0) for c in range(0)) +
                         feld(206, 40, 2, 1, C["rot"], 17) + feld(140, 40, 0, 0, C["rot"]) + T("8 + 6", 174, 104, 20) +
                         T("=", 128, 104, 22, C["grau"]) + T("Tauschaufgabe", 120, 140, 15, "#6b7280", weight=700))
# saubere Fassung der Tauschaufgabe
B["rechengesetze"] = svg(feld(22, 44, 2, 3, C["rot"]) + feld(73, 44, 2, 4, C["blau"]) + T("6 + 8", 70, 104, 20) +
                         T("=", 128, 74, 26, C["grau"]) +
                         feld(146, 44, 2, 4, C["blau"]) + feld(214, 44, 2, 1, C["rot"]) + feld(197, 44, 0, 0, C["rot"]) +
                         T("8 + 6", 184, 104, 20) + T("Tauschaufgabe", 120, 142, 15, "#6b7280", weight=700))
B["rechengesetze"] = svg(feld(22, 44, 2, 3, C["rot"]) + feld(73, 44, 2, 4, C["blau"]) + T("6 + 8", 70, 104, 20) +
                         T("=", 128, 74, 26, C["grau"]) + feld(146, 44, 2, 4, C["blau"]) + feld(197, 44, 2, 3, C["rot"]).replace("", "") +
                         T("8 + 6", 184, 104, 20) + T("Tauschaufgabe", 120, 142, 15, "#6b7280", weight=700))
B["rechengesetze"] = svg(feld(18, 44, 2, 3, C["rot"], 15, 6) + feld(66, 44, 2, 4, C["blau"], 15, 6) + T("6 + 8", 70, 100, 20) +
                         T("=", 126, 66, 26, C["grau"]) + feld(146, 44, 2, 4, C["blau"], 15, 6) + feld(209, 44, 2, 1, C["rot"], 15, 6) +
                         feld(194, 44, 2, 1, C["rot"], 15, 6) + feld(224, 44, 2, 0, C["rot"], 15, 6) +
                         T("8 + 6", 186, 100, 20) + T("Tauschaufgabe", 120, 140, 15, "#6b7280", weight=700))

B["sachaufgaben"] = svg(rect(40, 30, 96, 110, C["weiss"], 8, INK) + "".join(line(54, 54 + i * 16, 122, 54 + i * 16, C["grau"], 3) for i in range(4)) +
                        line(54, 118, 96, 118, C["grau"], 3) + circ(168, 70, 28, C["gelb"], INK) + rect(158, 98, 20, 14, C["grau"], 3, INK, 2) +
                        T("?", 168, 82, 34, INK) + path("M196 40 l8 -8 M204 62 l12 0 M140 40 l-8 -8", "none", C["gelbd"], 3))

B["roemisch"] = svg(T("XIV", 120, 70, 50, C["braun"]) + T("= 14", 120, 118, 28) + line(50, 84, 190, 84, C["braunh"], 3))

# Raum und Form
B["lage"] = svg(rect(80, 70, 80, 60, C["braunh"], 4, INK) + rect(80, 64, 80, 10, C["braun"], 3, INK) +
                circ(120, 40, 16, C["rot"], INK) + rect(176, 104, 26, 26, C["blau"], 4, INK) + poly([(30, 130), (44, 104), (58, 130)], C["gelb"], INK) +
                rect(108, 112, 24, 18, C["gruen"], 4, INK) + T("auf", 120, 20, 13, "#6b7280", weight=700) + T("neben", 189, 148, 12, "#6b7280", weight=700) +
                T("unter", 120, 150, 12, "#6b7280", weight=700))

B["figuren"] = svg(rect(20, 50, 56, 56, C["blau"], 2, INK) + circ(122, 78, 30, C["rot"], INK) + poly([(170, 108), (196, 48), (222, 108)], C["gelb"], INK) +
                   rect(46, 118, 150, 30, C["gruen"], 2, INK) + T("", 0, 0))
B["figuren"] = svg(rect(18, 40, 52, 52, C["blau"], 2, INK) + circ(120, 66, 28, C["rot"], INK) + poly([(170, 94), (196, 38), (222, 94)], C["gelb"], INK) +
                   rect(55, 112, 130, 34, C["gruen"], 2, INK))


def wuerfel_k(x, y, s, f, d, h):
    o = s * .45
    return (poly([(x, y), (x + o, y - o), (x + o + s, y - o), (x + s, y)], h, INK, 2) +
            poly([(x + s, y), (x + o + s, y - o), (x + o + s, y - o + s), (x + s, y + s)], d, INK, 2) + rect(x, y, s, s, f, 0, INK, 2))


def zylinder(x, y, w, h, f, d):
    return (rect(x, y, w, h, f) + ell(x + w / 2, y + h, w / 2, w / 6, f, INK, 2) + rect(x, y, w, h, f) +
            line(x, y, x, y + h, INK, 2) + line(x + w, y, x + w, y + h, INK, 2) + ell(x + w / 2, y, w / 2, w / 6, d, INK, 2))


def kugel(x, y, r, f, h):
    return circ(x, y, r, f, INK, 2) + ell(x - r * .3, y - r * .35, r * .3, r * .2, h)


def kegel(x, y, w, h, f, d):
    return ell(x + w / 2, y + h, w / 2, w / 6, d, INK, 2) + poly([(x, y + h), (x + w / 2, y), (x + w, y + h)], f) + line(x, y + h, x + w / 2, y, INK, 2) + line(x + w, y + h, x + w / 2, y, INK, 2)


def pyramide(x, y, w, h, f, d):
    return poly([(x, y + h), (x + w * .5, y), (x + w * .62, y + h + 8)], f, INK, 2) + poly([(x + w * .62, y + h + 8), (x + w * .5, y), (x + w, y + h)], d, INK, 2)


B["koerper"] = svg(wuerfel_k(18, 80, 48, C["blau"], C["blaud"], C["blauh"]) + kugel(122, 92, 30, C["rot"], "#f6a597") +
                   zylinder(170, 52, 48, 62, C["gruen"], C["gruenh"]) + T("", 0, 0))

B["symmetrie"] = svg(path("M120 40 C90 0 30 20 44 66 C52 92 90 92 120 76 Z", C["lila"], INK) + path("M120 40 C150 0 210 20 196 66 C188 92 150 92 120 76 Z", C["lila"], INK) +
                     path("M120 76 C96 88 64 104 76 128 C88 146 112 130 120 108 Z", C["rosa"], INK) + path("M120 76 C144 88 176 104 164 128 C152 146 128 130 120 108 Z", C["rosa"], INK) +
                     circ(80, 50, 9, C["gelb"]) + circ(160, 50, 9, C["gelb"]) + line(120, 10, 120, 152, C["rot"], 2.5, ' stroke-dasharray="6 5"'))


def baue_turm(x0, y0, s, pos, f, d, h):
    out = ""
    # r = Tiefe: 0 vorn, größere Werte weiter hinten (schräg nach rechts oben)
    for (c, r, z) in sorted(pos, key=lambda p: (-p[1], p[2], p[0])):
        x = x0 + c * s + r * s * .45
        y = y0 - z * s - r * s * .45
        out += wuerfel_k(x, y, s, f, d, h)
    return out


B["wuerfelgebaeude"] = svg(baue_turm(60, 108, 30, [(0, 0, 0), (1, 0, 0), (2, 0, 0), (0, 0, 1), (0, 1, 0), (1, 1, 0), (0, 1, 1), (0, 1, 2)], C["gelb"], C["gelbd"], "#fbe3a0") +
                           rect(176, 40, 54, 54, C["weiss"], 4, INK, 2) + T("3", 185, 58, 13) + T("1", 203, 58, 13) + T("", 0, 0) +
                           line(194, 40, 194, 94, INK, 1.5) + line(212, 40, 212, 94, INK, 1.5) + line(176, 58, 230, 58, INK, 1.5) + line(176, 76, 230, 76, INK, 1.5))
B["wuerfelgebaeude"] = svg(baue_turm(30, 122, 30, [(0, 0, 0), (1, 0, 0), (2, 0, 0), (0, 0, 1), (0, 1, 0), (1, 1, 0), (0, 1, 1), (0, 1, 2)], C["gelb"], C["gelbd"], "#fbe3a0") +
                           "".join(rect(170 + c * 20, 60 + r * 20, 20, 20, C["weiss"], 0, INK, 1.5) + T(t, 180 + c * 20, 75 + r * 20, 13)
                                   for r, row in enumerate([["3", "1", ""], ["2", "1", "1"]]) for c, t in enumerate(row)) +
                           T("Bauplan", 200, 122, 13, "#6b7280", weight=700))


def netz(x, y, s, felder, f):
    return "".join(rect(x + c * s, y + r * s, s, s, f, 0, INK, 2) for c, r in felder)


B["wuerfelnetz"] = svg(netz(66, 20, 30, [(1, 0), (0, 1), (1, 1), (2, 1), (3, 1), (1, 2)], C["blauh"]) + T("", 0, 0) +
                       netz(66, 20, 30, [(1, 1)], C["blau"]) + T("Würfelnetz", 120, 150, 15, "#6b7280", weight=700))

B["zeichnen"] = svg(poly([(30, 130), (210, 130), (120, 40)], "#d8ecf7", INK, 2) + line(120, 130, 120, 108, INK, 2) +
                    "".join(line(30 + i * 9, 130, 30 + i * 9, 124 if i % 5 else 118, INK, 1.2) for i in range(1, 20)) +
                    path("M60 118 A60 60 0 0 1 180 118", "none", C["blau"], 1.2) + circ(196, 36, 22, "none", C["rot"], 3) +
                    line(196, 36, 170, 14, INK, 3) + line(170, 14, 162, 50, INK, 3) + circ(170, 14, 4, INK))

B["flaeche"] = svg("".join(rect(40 + c * 20, 34 + r * 20, 20, 20, C["gruenh"] if (c + r) % 2 == 0 else "#d6f1e0", 0, C["gruen"], 1)
                           for r in range(4) for c in range(6)) + rect(40, 34, 120, 80, "none", 0, C["rot"], 4) +
                   T("24 Kästchen", 196, 74, 16, C["gruend"]) + T("Umfang", 100, 140, 16, C["rot"]))
B["flaeche"] = svg("".join(rect(30 + c * 20, 24 + r * 20, 20, 20, C["gruenh"] if (c + r) % 2 == 0 else "#d6f1e0", 0, C["gruen"], 1)
                           for r in range(4) for c in range(6)) + rect(30, 24, 120, 80, "none", 0, C["rot"], 4) +
                   T("A = 24", 196, 60, 20, C["gruend"]) + T("u = 20", 196, 92, 20, C["rot"]) + T("Kästchen", 90, 134, 15, "#6b7280", weight=700))


def tri_parkett():
    s = ""
    for r in range(4):
        for c in range(9):
            x = c * 28 - (14 if r % 2 else 0) + 4
            y = 12 + r * 34
            farbe = [C["blau"], C["gelb"], C["rot"], C["gruen"]][(c + r) % 4]
            s += poly([(x, y + 34), (x + 14, y), (x + 28, y + 34)], farbe, C["weiss"], 2)
            s += poly([(x + 14, y), (x + 42, y), (x + 28, y + 34)], C["blauh"] if (c + r) % 2 else C["roth"], C["weiss"], 2)
    return s


B["parkett"] = svg('<clipPath id="k"><rect x="10" y="10" width="220" height="140" rx="12"/></clipPath><g clip-path="url(#k)">' + tri_parkett() + "</g>")

# Größen
def muenze(x, y, r, wert, f, d):
    return circ(x, y, r, f, d, 3) + T(wert, x, y + r * .32, r * .9, d)


def schein(x, y, wert, f):
    return rect(x, y, 96, 52, f, 6, INK, 2) + circ(x + 70, y + 26, 14, "none", INK, 1.5) + T(wert, x + 26, y + 34, 22, INK)


B["geld"] = svg(schein(20, 30, "10", "#f3b8a8") + schein(40, 56, "20", C["blauh"]) + muenze(170, 66, 26, "2", "#e7d07a", "#8f6f12") + muenze(206, 110, 20, "1", "#f1df98", "#8f6f12") +
                muenze(160, 122, 14, "50", "#f1df98", "#8f6f12"))

B["laengen"] = svg(rect(14, 60, 212, 44, C["gelb"], 4, INK) + "".join(
    line(22 + i * 9.8, 60, 22 + i * 9.8, 72 if i % 10 else 84 if i % 5 == 0 else 68, INK, 1.4 if i % 5 else 2) for i in range(21)) +
                   "".join(T(str(i), 22 + i * 49, 98, 13) for i in range(5)) + T("cm", 210, 98, 11) + T("Längen messen", 120, 40, 16, "#6b7280", weight=700))


def uhr_icon(x, y, r, h, m):
    s = circ(x, y, r, C["weiss"], INK, 4)
    for i in range(12):
        a = i * math.pi / 6
        s += line(x + (r - 10) * math.sin(a), y - (r - 10) * math.cos(a), x + (r - 4) * math.sin(a), y - (r - 4) * math.cos(a), INK, 3)
    ha = ((h % 12) + m / 60) * math.pi / 6
    ma = m * math.pi / 30
    s += line(x, y, x + r * .5 * math.sin(ha), y - r * .5 * math.cos(ha), C["rot"], 6) + line(x, y, x + r * .78 * math.sin(ma), y - r * .78 * math.cos(ma), C["blau"], 4)
    return s + circ(x, y, 5, INK)


B["uhr"] = svg(uhr_icon(120, 80, 62, 10, 10))

B["waage"] = svg(line(120, 36, 120, 132, INK, 4) + poly([(90, 140), (150, 140), (120, 124)], C["grau"], INK) + line(50, 48, 190, 48, INK, 4) +
                 line(60, 48, 46, 92, INK, 1.5) + line(60, 48, 74, 92, INK, 1.5) + line(180, 48, 166, 92, INK, 1.5) + line(180, 48, 194, 92, INK, 1.5) +
                 path("M34 92 h52 a26 10 0 0 1 -52 0z", C["blauh"], INK) + path("M154 92 h52 a26 10 0 0 1 -52 0z", C["blauh"], INK) +
                 rect(48, 66, 24, 24, C["rot"], 3, INK, 2) + T("1 kg", 60, 84, 9, C["weiss"]) + circ(172, 84, 8, C["gelb"], INK, 2) + circ(186, 80, 9, C["orange"], INK, 2) +
                 circ(120, 36, 6, INK))

B["messbecher"] = svg(path("M70 30 L80 140 H160 L170 30", "#e9f4fc", INK, 3) + path("M76 78 L80 140 H160 L164 78 Z", C["himmel"], None) +
                      path("M70 30 L80 140 H160 L170 30", "none", INK, 3) + "".join(line(150, 50 + i * 22, 162 - i * 0.5, 50 + i * 22, INK, 2) for i in range(4)) +
                      T("1 l", 130, 56, 13) + T("½ l", 130, 100, 13) + path("M170 30 q14 -2 16 8", "none", INK, 3))

B["brueche"] = svg(circ(70, 80, 50, C["gelb"], INK) + path("M70 80 L70 30 A50 50 0 0 1 120 80 Z", C["orange"], INK) + line(20, 80, 120, 80, INK, 2.5) + line(70, 30, 70, 130, INK, 2.5) +
                   T("¼", 160, 70, 34, C["orange"]) + T("0,25", 186, 118, 22, INK))

# Muster und Strukturen
B["muster"] = svg("".join((circ(30 + i * 30, 60, 11, C["rot"]) if i % 3 == 0 else rect(19 + i * 30, 49, 22, 22, C["blau"], 3) if i % 3 == 1
                           else poly([(30 + i * 30, 48), (42 + i * 30, 72), (18 + i * 30, 72)], C["gelb"])) for i in range(7)) +
                  T("2  4  6  8  …", 120, 124, 26, C["blau"]))

def mauer(x, y, reihen, w=44, h=28):
    s = ""
    n = len(reihen[-1])
    for ri, r in enumerate(reihen):
        off = (n - len(r)) * w / 2
        for ci, v in enumerate(r):
            s += rect(x + off + ci * w, y + ri * h, w, h, "#f7efe2", 2, C["braun"], 2) + (T(v, x + off + ci * w + w / 2, y + ri * h + 20, 16) if v else "")
    return s


B["zahlenmauer"] = svg(mauer(32, 26, [["30"], ["14", ""], ["5", "9", "7"], ["2", "3", "6", "1"]]))

B["zuordnung"] = svg("".join(rect(40 + c * 54, 30 + r * 30, 54, 30, C["blauh"] if r == 0 else C["weiss"], 0, INK, 1.5) + T(t, 67 + c * 54, 51 + r * 30, 15)
                             for r, row in enumerate([["Hefte", "Preis"], ["1", "2 €"], ["3", "6 €"], ["5", "10 €"]]) for c, t in enumerate(row)) +
                     path("M156 66 q22 15 0 30", "none", C["rot"], 2) + T("· 3", 186, 86, 14, C["rot"]) + T("", 0, 0))

def raster_pfeile():
    s = "".join(rect(30 + c * 26, 22 + r * 26, 26, 26, C["weiss"], 0, C["grau"], 1) for r in range(4) for c in range(4))
    s += rect(30, 100, 26, 26, C["gruenh"]) + stern(147, 35, 10, C["gelb"])
    s += path("M43 113 V61 H95 V35 H130", "none", C["rot"], 3)
    return s


def stern(x, y, r, f):
    pts = []
    for i in range(10):
        a = -math.pi / 2 + i * math.pi / 5
        rr = r if i % 2 == 0 else r * .45
        pts.append((round(x + rr * math.cos(a), 1), round(y + rr * math.sin(a), 1)))
    return poly(pts, f, INK, 1.5)


def pfeil(x, y, richtung, f):
    d = {"hoch": "M0 7 V-7 M-5 -2 L0 -7 L5 -2", "rechts": "M-7 0 H7 M2 -5 L7 0 L2 5"}[richtung]
    return g(path(d, "none", f, 2.5), f"translate({x} {y})")


def befehle():
    s = ""
    for i, folge in enumerate([["hoch", "hoch"], ["rechts", "rechts"], ["hoch"], ["rechts"]]):
        s += rect(160, 26 + i * 28, 56, 22, C["lilah"], 6)
        for j, r in enumerate(folge):
            s += pfeil(188 + (j - (len(folge) - 1) / 2) * 18, 37 + i * 28, r, C["lila"])
    return s


B["programmieren"] = svg(raster_pfeile() + befehle())

B["diagramm"] = svg(line(40, 20, 40, 130, INK, 2.5) + line(40, 130, 220, 130, INK, 2.5) +
                    "".join(rect(54 + i * 40, 130 - h, 26, h, f, 3) for i, (h, f) in enumerate([(60, C["blau"]), (96, C["rot"]), (40, C["gelb"]), (78, C["gruen"])])) +
                    T("|||| ||", 120, 150, 1))
B["diagramm"] = svg(line(40, 16, 40, 128, INK, 2.5) + line(40, 128, 220, 128, INK, 2.5) +
                    "".join(rect(54 + i * 40, 128 - h, 26, h, f, 3) for i, (h, f) in enumerate([(60, C["blau"]), (96, C["rot"]), (40, C["gelb"]), (78, C["gruen"])])) +
                    "".join(line(36, 128 - i * 20, 40, 128 - i * 20, INK, 2) for i in range(1, 6)))


def figur(x, y, hemd, hose):
    return circ(x, y, 9, C["haut"], INK, 1.5) + rect(x - 11, y + 11, 22, 20, hemd, 5, INK, 1.5) + rect(x - 9, y + 31, 18, 18, hose, 3, INK, 1.5)


B["kombinatorik"] = svg(figur(34, 30, C["rot"], C["blau"]) + figur(78, 30, C["rot"], C["gruen"]) + figur(122, 30, C["gelb"], C["blau"]) + figur(166, 30, C["gelb"], C["gruen"]) +
                        figur(210, 30, C["lila"], C["blau"]) + T("2 · 3 = 6", 120, 120, 26) + T("Hosen · Shirts", 120, 146, 14, "#6b7280", weight=700))
B["kombinatorik"] = svg(figur(30, 22, C["rot"], C["blau"]) + figur(66, 22, C["rot"], C["gruen"]) + figur(102, 22, C["gelb"], C["blau"]) +
                        figur(138, 22, C["gelb"], C["gruen"]) + figur(174, 22, C["lila"], C["blau"]) + figur(210, 22, C["lila"], C["gruen"]) +
                        T("3 · 2 = 6", 120, 116, 26) + T("Shirts · Hosen", 120, 144, 14, "#6b7280", weight=700))


def wuerfel_seite(x, y, s, n, f=C["weiss"]):
    pos = {1: [(1, 1)], 2: [(0, 0), (2, 2)], 3: [(0, 0), (1, 1), (2, 2)], 4: [(0, 0), (2, 0), (0, 2), (2, 2)], 5: [(0, 0), (2, 0), (1, 1), (0, 2), (2, 2)], 6: [(0, 0), (2, 0), (0, 1), (2, 1), (0, 2), (2, 2)]}
    return rect(x, y, s, s, f, s * .18, INK, 2.5) + "".join(circ(x + s * (.25 + .25 * a), y + s * (.25 + .25 * b), s * .08, INK) for a, b in pos[n])


B["wuerfel"] = svg(g(wuerfel_seite(0, 0, 64, 5), "translate(46 44) rotate(-12)") + g(wuerfel_seite(0, 0, 64, 3, C["roth"]), "translate(130 40) rotate(10)"))

# --- Korrekturen ---
B["einmaleins"] = svg(rect(18, 40, 104, 74, C["weiss"], 10, INK) + feld(36, 60, 3, 5, C["blau"], 17, 6.5) + T("3 · 5 = 15", 180, 86, 22))
B["geld"] = svg(schein(16, 22, "10", "#f3b8a8") + schein(52, 76, "20", C["blauh"]) + muenze(186, 56, 26, "2", "#e7d07a", "#8f6f12") +
                muenze(200, 118, 20, "1", "#f1df98", "#8f6f12") + muenze(166, 136, 14, "50", "#f1df98", "#8f6f12"))
B["rechengesetze"] = svg(feld(18, 44, 2, 3, C["rot"], 15, 6) + feld(66, 44, 2, 4, C["blau"], 15, 6) + T("6 + 8", 70, 100, 20) +
                         T("=", 126, 66, 26, C["grau"]) + feld(146, 44, 2, 4, C["blau"], 15, 6) + feld(194, 44, 2, 3, C["rot"], 15, 6) +
                         T("8 + 6", 186, 100, 20) + T("Tauschaufgabe", 120, 140, 15, "#6b7280", weight=700))
B["schriftlich-geteilt"] = svg(karo(30, 12, 180, 136) + T("8 4 6 : 3 =", 150, 40, 20, INK, "end") + T("2 8 2", 204, 40, 20, C["blau"], "end") +
                               T("−6", 64, 62, 18, C["rot"], "end") + T("2 4", 80, 84, 18, INK, "end") + T("−2 4", 80, 106, 18, C["rot"], "end") +
                               T("0 6", 96, 128, 18, INK, "end") + T("−6", 96, 146, 16, C["rot"], "end"))
B["laengen"] = svg(rect(14, 60, 212, 44, C["gelb"], 4, INK) + "".join(
    line(22 + i * 9.8, 60, 22 + i * 9.8, 72 if i % 10 else 84 if i % 5 == 0 else 68, INK, 1.4 if i % 5 else 2) for i in range(21)) +
                   "".join(T(str(i), 22 + i * 49, 98, 13) for i in range(4)) + T("cm", 202, 98, 12) + T("Längen messen", 120, 40, 16, "#6b7280", weight=700))

B["rechengesetze"] = svg(feld(14, 44, 2, 3, C["rot"], 14, 5.5) + feld(60, 44, 2, 4, C["blau"], 14, 5.5) + T("6 + 8", 62, 100, 20) +
                         T("=", 121, 66, 26, C["grau"]) + feld(138, 44, 2, 4, C["blau"], 14, 5.5) + feld(198, 44, 2, 3, C["rot"], 14, 5.5) +
                         T("8 + 6", 182, 100, 20) + T("Tauschaufgabe", 120, 140, 15, "#6b7280", weight=700))
