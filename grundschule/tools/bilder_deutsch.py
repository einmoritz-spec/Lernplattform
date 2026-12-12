from svgkit import *
import math

B = {}
GR = "#6b7280"


def blase(x, y, w, h, f, spitze="l"):
    sx = x + 22 if spitze == "l" else x + w - 22
    d = 1 if spitze == "l" else -1
    return rect(x, y, w, h, f, 16, INK, 2.5) + poly([(sx, y + h - 1.5), (sx + 16 * d, y + h - 1.5), (sx - 2 * d, y + h + 16)], f) + \
        line(sx - 2 * d, y + h + 16, sx, y + h, INK, 2.5) + line(sx - 2 * d, y + h + 16, sx + 16 * d, y + h, INK, 2.5)


def kopf(x, y, r, haar, haut=C["haut"]):
    return circ(x, y, r, haut, INK, 2) + path(f"M{x - r} {y - 2} a{r} {r} 0 0 1 {2 * r} 0 q-{r} -{r * .6} -{2 * r} 0z", haar, INK, 2) + \
        circ(x - r * .35, y + r * .1, 1.8, INK) + circ(x + r * .35, y + r * .1, 1.8, INK) + path(f"M{x - r * .3} {y + r * .45} q{r * .3} {r * .25} {r * .6} 0", "none", INK, 2)


def buch(x, y, w, h, f, d):
    return path(f"M{x} {y} q{w / 4} -10 {w / 2} 0 v{h} q-{w / 4} -10 -{w / 2} 0z", C["weiss"], INK) + \
        path(f"M{x + w / 2} {y} q{w / 4} -10 {w / 2} 0 v{h} q-{w / 4} -10 -{w / 2} 0z", C["weiss"], INK) + \
        path(f"M{x - 4} {y + h + 2} q{w / 4 + 4} -8 {w / 2 + 4} 0 q{w / 4} -8 {w / 2 + 4} 0", "none", d, 4)


def zeilen(x, y, w, n, ab=12, f=C["grau"]):
    return "".join(line(x, y + i * ab, x + (w if i < n - 1 else w * .6), y + i * ab, f, 3) for i in range(n))


B["sprechblasen"] = svg(blase(20, 20, 110, 56, C["roth"]) + blase(110, 60, 110, 56, C["blauh"], "r") + zeilen(36, 40, 76, 2) + zeilen(126, 80, 76, 2))
B["erzaehlen"] = svg(kopf(60, 96, 30, C["braun"]) + blase(100, 20, 120, 70, C["gelb"]) + T("Es war", 160, 50, 18) + T("einmal …", 160, 72, 18))
B["ohr"] = svg(path("M70 110 V80 a50 50 0 0 1 100 0 V110", "none", INK, 7) + rect(52, 96, 30, 46, C["rot"], 12, INK) + rect(158, 96, 30, 46, C["rot"], 12, INK) +
               path("M100 50 q20 -14 40 0 M108 36 q12 -8 24 0", "none", C["blau"], 3))
B["praesentieren"] = svg(line(120, 120, 96, 150, INK, 3) + line(120, 120, 144, 150, INK, 3) + rect(60, 20, 120, 100, C["weiss"], 4, INK) +
                         rect(76, 76, 16, 30, C["blau"], 2) + rect(98, 56, 16, 50, C["rot"], 2) + rect(120, 40, 16, 66, C["gruen"], 2) + line(144, 36, 166, 36, C["grau"], 3) + line(144, 48, 162, 48, C["grau"], 3))


def maske(x, y, f, froh):
    m = f"M{x - 34} {y - 30} q34 -14 68 0 q4 50 -34 66 q-38 -16 -34 -66z"
    mund = f"M{x - 14} {y + 12} q14 {12 if froh else -10} 28 0"
    return path(m, f, INK) + ell(x - 14, y - 10, 7, 5, INK) + ell(x + 14, y - 10, 7, 5, INK) + path(mund, "none", INK, 3.5)


B["theater"] = svg(g(maske(0, 0, C["gelb"], True), "translate(90 80) rotate(-12)") + g(maske(0, 0, C["blauh"], False), "translate(150 84) rotate(12)"))
B["anlaute"] = svg(rect(24, 30, 90, 100, C["weiss"], 12, INK) + T("A a", 69, 100, 40, C["rot"]) +
                   path("M168 58 c-30 -18 -46 12 -40 36 c6 28 28 40 40 30 c12 10 34 -2 40 -30 c6 -24 -10 -54 -40 -36z", C["rot"], INK) +
                   path("M168 58 q2 -14 12 -20", "none", C["braun"], 3) + path("M172 46 q14 -10 22 0 q-10 8 -22 0z", C["gruen"], INK, 2))
B["schrift"] = svg(rect(20, 30, 200, 100, C["weiss"], 6, INK) + line(30, 60, 210, 60, C["blau"], 1.5) + line(30, 76, 210, 76, C["rot"], 1.5) +
                   line(30, 92, 210, 92, C["rot"], 1.5) + line(30, 108, 210, 108, C["blau"], 1.5) + T("Hallo", 104, 92, 40, INK, weight=400, schrift="andika") +
                   g(rect(0, 0, 14, 90, C["gelb"], 2, INK, 2) + poly([(0, 90), (14, 90), (7, 104)], C["haut"], INK, 2), "translate(190 20) rotate(30)"))


def zyklus(cx, cy, r, labels, farben):
    s = ""
    n = len(labels)
    for i, (l, f) in enumerate(zip(labels, farben)):
        a = -math.pi / 2 + i * 2 * math.pi / n
        x, y = cx + r * math.cos(a), cy + r * math.sin(a)
        a2 = a + 2 * math.pi / n
        mx, my = cx + r * math.cos((a + a2) / 2) * 1.05, cy + r * math.sin((a + a2) / 2) * 1.05
        s += path(f"M{cx + r * math.cos(a + .35)} {cy + r * math.sin(a + .35)} Q{mx} {my} {cx + r * math.cos(a2 - .35)} {cy + r * math.sin(a2 - .35)}", "none", C["grau"], 3)
        s += circ(x, y, 24, f, INK, 2) + T(l, x, y + 6, 15, C["weiss"])
    return s


B["schreibprozess"] = svg(zyklus(120, 80, 52, ["1", "2", "3"], [C["blau"], C["rot"], C["gruen"]]) + T("planen · schreiben · überarbeiten", 120, 154, 12, GR, weight=700))
B["geschichte"] = svg(rect(56, 20, 128, 124, C["weiss"], 6, INK) + zeilen(72, 46, 96, 6, 15) + path("M190 60 l6 -14 l6 14 l14 6 l-14 6 l-6 14 l-6 -14 l-14 -6z", C["gelb"], INK, 2) +
                      g(rect(0, 0, 12, 80, C["blau"], 2, INK, 2) + poly([(0, 80), (12, 80), (6, 94)], C["haut"], INK, 2), "translate(40 40) rotate(-20)"))
B["beschreiben"] = svg(rect(40, 64, 70, 60, C["rot"], 10, INK) + rect(60, 48, 30, 18, C["rot"], 4, INK) + circ(75, 94, 12, C["weiss"], INK, 2) +
                       circ(152, 70, 38, "#e9f4fc", INK, 5) + line(180, 98, 212, 132, INK, 9) + T("?", 152, 82, 30, C["blau"]))
B["brief"] = svg(rect(30, 40, 180, 100, C["weiss"], 6, INK) + path("M30 40 L120 100 L210 40", "none", INK) + rect(170, 50, 28, 32, C["rot"], 2, INK, 2) +
                 path("M178 58 h12 M178 66 h12 M178 74 h8", "none", C["weiss"], 2) + T("Liebe Oma,", 80, 124, 14, GR, weight=700))


def elfchen():
    w = [["Herbst"], ["bunte", "Blätter"], ["sie", "fallen", "leise"], ["ich", "sammle", "sie", "alle"], ["schön"]]
    s = ""
    for i, z in enumerate(w):
        s += T(" ".join(z), 120, 30 + i * 26, 17, [C["rot"], C["orange"], C["gelbd"], C["gruen"], C["blau"]][i], weight=700, schrift="andika")
    return s


B["elfchen"] = svg(elfchen())


def tasten(x, y):
    s = rect(x, y, 200, 76, C["grauh"], 10, INK)
    for r, n in enumerate([10, 9, 7]):
        for c in range(n):
            s += rect(x + 10 + r * 8 + c * 18, y + 10 + r * 18, 15, 15, C["weiss"], 3, INK, 1.5)
    return s + rect(x + 50, y + 62, 100, 10, C["weiss"], 3, INK, 1.5)


B["tastatur"] = svg(tasten(20, 60) + rect(60, 10, 120, 40, C["weiss"], 6, INK) + T("Hallo Welt|", 120, 36, 16, C["blau"]))
B["tastatur"] = svg(tasten(20, 70) + rect(60, 14, 120, 44, C["weiss"], 6, INK) + T("Hallo!", 116, 43, 20, C["blau"]))


def symbol_kasten(x, y, f, inhalt):
    return rect(x, y, 48, 48, f, 12, INK, 2) + inhalt


B["strategien"] = svg(
    symbol_kasten(18, 16, C["gelb"], path("M30 40 q12 12 24 0", "none", INK, 3) + T("a", 42, 36, 16)) +
    symbol_kasten(70, 16, C["blauh"], path("M80 40 h28 m-8 -6 l8 6 l-8 6", "none", INK, 3)) +
    symbol_kasten(122, 16, C["gruenh"], line(146, 56, 146, 30, INK, 3) + line(146, 40, 136, 30, INK, 3) + line(146, 40, 156, 30, INK, 3)) +
    symbol_kasten(174, 16, C["roth"], path("M198 28 l4 9 l9 1 l-7 6 l2 9 l-8 -5 l-8 5 l2 -9 l-7 -6 l9 -1z", C["rot"], INK, 2)) +
    T("Mitsprechen · Verlängern", 120, 104, 15, INK, weight=700) + T("Ableiten · Merken", 120, 130, 15, INK, weight=700))
B["gross"] = svg(T("A", 82, 118, 96, C["rot"]) + T("a", 168, 118, 72, C["blau"]))
B["doppel"] = svg(T("Ba", 74, 76, 36) + T("ll", 128, 76, 36, C["rot"]) + T("Bi", 74, 128, 36) + T("e", 112, 128, 36, C["blau"]) + T("ne", 154, 128, 36) +
                  T("ie", 104, 128, 36, C["blau"]))
B["doppel"] = svg(T("Ball", 120, 76, 40) + rect(122, 82, 36, 4, C["rot"], 2) + T("Biene", 120, 136, 40) + rect(86, 142, 36, 4, C["blau"], 2))
B["s-laute"] = svg(T("s", 52, 100, 54, C["blau"]) + T("ss", 120, 100, 54, C["rot"]) + T("ß", 192, 100, 54, C["gruen"]))
B["woerterbuch"] = svg(rect(56, 24, 128, 116, C["blau"], 8, INK) + rect(64, 30, 112, 104, C["blauh"], 4) + rect(170, 40, 18, 18, C["weiss"], 3, INK, 2) + T("A", 179, 54, 12) +
                       rect(170, 62, 18, 18, C["weiss"], 3, INK, 2) + T("B", 179, 76, 12) + rect(170, 84, 18, 18, C["gelb"], 3, INK, 2) + T("C", 179, 98, 12) +
                       T("A–Z", 116, 92, 34, C["blaud"]))
B["satzzeichen"] = svg(T(".", 40, 100, 72) + T("?", 92, 100, 64, C["blau"]) + T("!", 140, 100, 64, C["rot"]) + T("„“", 196, 100, 60, C["gruen"]))


def silbe(x, y, txt, f):
    w = len(txt) * 16 + 6
    return T(txt, x + w / 2, y, 30) + path(f"M{x + 2} {y + 10} q{w / 2 - 2} 22 {w - 4} 0", "none", f, 4)


B["silben"] = svg(silbe(28, 80, "Ba", C["blau"]) + silbe(90, 80, "na", C["rot"]) + silbe(152, 80, "ne", C["blau"]) +
                  path("M60 136 q16 -16 30 -6 q14 -12 34 -2 q12 -14 30 -4 q16 -10 26 6 q-10 12 -26 8 q-14 10 -30 2 q-16 10 -34 0 q-18 8 -30 -4z", C["gelb"], INK, 2))
B["vorlesen"] = svg(buch(50, 60, 120, 70, C["rot"], C["rot"]) + path("M180 50 q12 12 0 24 M194 40 q22 22 0 44", "none", C["blau"], 3.5) +
                    zeilen(62, 76, 40, 3, 12) + zeilen(122, 76, 40, 3, 12))
B["lesestrategien"] = svg(rect(40, 20, 120, 126, C["weiss"], 6, INK) + zeilen(54, 44, 92, 7, 13) + rect(52, 68, 70, 10, "#fff176", 2, extra=' opacity=".8"') +
                          g(rect(0, 0, 18, 80, C["gelb"], 3, INK, 2) + poly([(0, 80), (18, 80), (9, 96)], "#fff176", INK, 2), "translate(176 40) rotate(28)"))
B["maerchen"] = svg(rect(60, 70, 120, 80, "#d9c9b0", 0, INK) + rect(48, 40, 34, 110, "#cdb894", 0, INK) + rect(158, 40, 34, 110, "#cdb894", 0, INK) +
                    poly([(44, 42), (65, 10), (86, 42)], C["rot"], INK) + poly([(154, 42), (175, 10), (196, 42)], C["rot"], INK) +
                    path("M104 150 v-34 a16 16 0 0 1 32 0 v34", C["braun"], INK) + "".join(rect(60 + i * 24, 62, 14, 10, "#cdb894", 0, INK, 2) for i in range(5)) +
                    path("M108 32 l6 -10 l6 8 l6 -8 l6 10 v8 h-24z", C["gelb"], INK, 2))


def fuchs(x, y):
    return (path(f"M{x} {y} q-30 -4 -40 -30 l12 4 l-4 -18 q20 10 32 24z", C["orange"], INK, 2) +
            path(f"M{x} {y} q30 -4 40 -30 l-12 4 l4 -18 q-20 10 -32 24z", C["orange"], INK, 2) +
            path(f"M{x - 26} {y - 14} q26 64 52 0 q-26 -12 -52 0z", C["orange"], INK, 2) + path(f"M{x - 14} {y + 18} q14 18 28 0 q-14 -6 -28 0z", C["weiss"], INK, 2) +
            circ(x - 10, y + 4, 3, INK) + circ(x + 10, y + 4, 3, INK) + circ(x, y + 26, 4, INK))


B["fabel"] = svg(fuchs(80, 80) + path("M150 66 q20 -30 46 -10 q10 10 4 24 l14 6 l-16 2 q-20 26 -46 8 q-12 -14 -2 -30z", INK) + circ(188, 64, 3, C["weiss"]) +
                 path("M212 82 l16 4 l-16 4", C["gelb"], INK, 2) + line(150, 120, 214, 120, C["braun"], 6))
B["gedicht"] = svg(rect(40, 20, 160, 120, C["weiss"], 6, INK) + T("Maus", 104, 52, 18, INK, weight=700, schrift="andika") + T("Haus", 104, 76, 18, INK, weight=700, schrift="andika") +
                   T("Ball", 104, 104, 18, INK, weight=700, schrift="andika") + T("Fall", 104, 128, 18, INK, weight=700, schrift="andika") +
                   path("M140 46 q18 16 0 28", "none", C["rot"], 3) + path("M140 98 q18 16 0 28", "none", C["blau"], 3))
B["sachtext"] = svg(rect(40, 18, 160, 126, C["weiss"], 6, INK) + T("Der Igel", 92, 42, 15) + zeilen(56, 58, 70, 5, 12) +
                    rect(138, 52, 48, 48, C["gruenh"], 4, INK, 2) + path("M146 90 q16 -26 32 0z", C["braun"], INK, 2) + zeilen(56, 118, 128, 2, 12))
B["kinderbuch"] = svg(rect(40, 106, 160, 24, C["blau"], 4, INK) + rect(52, 82, 140, 24, C["rot"], 4, INK) + rect(46, 58, 150, 24, C["gruen"], 4, INK) +
                      rect(60, 34, 124, 24, C["gelb"], 4, INK) + line(70, 118, 120, 118, C["weiss"], 3) + line(66, 94, 110, 94, C["weiss"], 3) + line(60, 70, 120, 70, C["weiss"], 3))


def comic():
    s = rect(14, 14, 100, 62, C["weiss"], 4, INK) + rect(126, 14, 100, 62, C["weiss"], 4, INK) + rect(14, 86, 212, 62, C["weiss"], 4, INK)
    s += circ(50, 58, 14, C["haut"], INK, 2) + ell(80, 32, 26, 12, C["weiss"], INK, 2) + T("Hallo!", 80, 37, 12)
    s += circ(190, 58, 14, C["haut"], INK, 2) + ell(160, 34, 24, 12, C["weiss"], INK, 2) + T("Hi!", 160, 39, 12)
    s += T("WUMM!", 120, 128, 30, C["rot"]) + path("M70 104 l10 10 m100 -10 l-10 10", "none", C["gelbd"], 4)
    return s


B["comic"] = svg(comic())
B["medien"] = svg(rect(40, 30, 96, 120, INK, 12) + rect(48, 40, 80, 96, C["blauh"], 4) + poly([(76, 70), (76, 104), (104, 87)], C["rot"]) +
                  path("M150 90 V74 a30 30 0 0 1 60 0 V90", "none", INK, 6) + rect(142, 86, 18, 30, C["gelb"], 7, INK) + rect(200, 86, 18, 30, C["gelb"], 7, INK))


def wortkarte(x, y, txt, f, w=None):
    w = w or len(txt) * 13 + 24
    return rect(x, y, w, 36, f, 8, INK, 2) + T(txt, x + w / 2, y + 25, 18)


B["nomen"] = svg(wortkarte(20, 30, "der Hund", C["blauh"]) + wortkarte(130, 30, "die Katze", C["blauh"]) + wortkarte(70, 90, "das Haus", C["blauh"]))
B["verben"] = svg(wortkarte(30, 30, "laufen", C["roth"]) + wortkarte(130, 30, "lesen", C["roth"]) + wortkarte(76, 90, "er spielt", C["roth"]))
B["adjektive"] = svg(wortkarte(26, 30, "groß", C["gruenh"]) + wortkarte(112, 30, "größer", C["gruenh"]) + wortkarte(76, 90, "am größten", C["gruenh"]))
B["pronomen"] = svg(wortkarte(20, 34, "ich", C["gelb"]) + wortkarte(88, 34, "du", C["gelb"]) + wortkarte(148, 34, "er sie es", C["gelb"], 78) +
                    wortkarte(46, 92, "wir", C["gelb"]) + wortkarte(116, 92, "ihr", C["gelb"]) + wortkarte(178, 92, "sie", C["gelb"], 46))
B["satzarten"] = svg(T("Ich lache.", 120, 50, 22) + T("Lachst du?", 120, 90, 22, C["blau"]) + T("Lach mal!", 120, 130, 22, C["rot"]))


def satzglied(x, y, txt, f):
    w = len(txt) * 11 + 22
    return rect(x, y, w, 40, f, 6, INK, 2) + T(txt, x + w / 2, y + 26, 16), w


def satzglieder():
    s, x = "", 14
    for t, f in [("Die Katze", C["blauh"]), ("jagt", C["roth"]), ("die Maus", C["gruenh"])]:
        k, w = satzglied(x, 40, t, f)
        s += k
        x += w + 8
    s += T("Wer?  ·  Was tut?  ·  Wen?", 120, 120, 15, GR, weight=700)
    return s


B["satzglieder"] = svg(satzglieder())


def baum_woerter():
    s = rect(112, 88, 16, 60, C["braun"], 3, INK, 2) + circ(120, 64, 50, C["gruenh"], C["gruen"], 3)
    for x, y, t in [(120, 46, "fahren"), (88, 72, "Fahrer"), (154, 72, "Fahrrad"), (120, 96, "Abfahrt")]:
        s += T(t, x, y, 13, C["gruend"])
    return s + T("Wortfamilie", 120, 156, 1)


B["wortfamilie"] = svg(baum_woerter())
B["sprachen"] = svg(blase(14, 18, 92, 40, C["roth"]) + T("Hallo", 60, 44, 16) + blase(130, 18, 96, 40, C["blauh"], "r") + T("Merhaba", 178, 44, 16) +
                    blase(14, 88, 92, 40, C["gruenh"]) + T("Ciao", 60, 114, 16) + blase(130, 88, 96, 40, C["gelb"], "r") + T("Hello", 178, 114, 16))

# --- Korrekturen ---
def karte2(cx, y, txt, f, size=17):
    w = len(txt) * size * .58 + 26
    return rect(cx - w / 2, y, w, 36, f, 8, INK, 2) + T(txt, cx, y + 25, size)


B["nomen"] = svg(karte2(62, 26, "der Hund", C["blauh"], 16) + karte2(180, 26, "die Katze", C["blauh"], 16) + karte2(120, 90, "das Haus", C["blauh"]))
B["verben"] = svg(karte2(66, 26, "laufen", C["roth"]) + karte2(170, 26, "lesen", C["roth"]) + karte2(120, 90, "er spielt", C["roth"]))
B["adjektive"] = svg(karte2(62, 26, "groß", C["gruenh"]) + karte2(166, 26, "größer", C["gruenh"]) + karte2(120, 90, "am größten", C["gruenh"]))
B["pronomen"] = svg(karte2(46, 30, "ich", C["gelb"]) + karte2(108, 30, "du", C["gelb"]) + karte2(184, 30, "er sie es", C["gelb"], 15) +
                    karte2(56, 92, "wir", C["gelb"]) + karte2(120, 92, "ihr", C["gelb"]) + karte2(184, 92, "sie", C["gelb"]))
B["satzglieder"] = svg(rect(10, 44, 84, 38, C["blauh"], 6, INK, 2) + T("Die Katze", 52, 69, 15) + rect(100, 44, 50, 38, C["roth"], 6, INK, 2) + T("jagt", 125, 69, 15) +
                       rect(156, 44, 76, 38, C["gruenh"], 6, INK, 2) + T("die Maus", 194, 69, 15) + T("Wer?", 52, 104, 13, GR, weight=700) + T("Was tut?", 125, 104, 13, GR, weight=700) +
                       T("Wen?", 194, 104, 13, GR, weight=700))
B["wortfamilie"] = svg(rect(112, 104, 16, 50, C["braun"], 3, INK, 2) + ell(120, 66, 104, 56, C["gruenh"], C["gruen"], 3) +
                       T("fahren", 120, 46, 16, C["gruend"]) + T("Fahrer", 76, 74, 14, C["gruend"]) + T("Fahrrad", 166, 74, 14, C["gruend"]) + T("Abfahrt", 120, 102, 14, C["gruend"]))
B["silben"] = svg(silbe(28, 90, "Ba", C["blau"]) + silbe(90, 90, "na", C["rot"]) + silbe(152, 90, "ne", C["blau"]))
