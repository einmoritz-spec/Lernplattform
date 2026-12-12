"""Sorgfältig gezeichnete Bausteine (Natur, Schule, Mathe) für Start- und Themenbilder.
Alle Funktionen liefern SVG-Fragmente; Konturfarbe INK, Konturstärke um 2.5."""
import math
from svgkit import T, INK

W = 2.5
_n = [0]


def uid(p="k"):
    _n[0] += 1
    return f"{p}{_n[0]}"


def G(inhalt, x=0, y=0, s=1, rot=0):
    t = f"translate({x} {y})"
    if rot:
        t += f" rotate({rot})"
    if s != 1:
        t += f" scale({s})"
    return f'<g transform="{t}">{inhalt}</g>'


def P(d, f="none", st=INK, sw=W, extra=""):
    s = f' stroke="{st}" stroke-width="{sw}"' if st else ' stroke="none"'
    return f'<path d="{d}" fill="{f}"{s}{extra}/>'


def C_(x, y, r, f="none", st=INK, sw=W, extra=""):
    s = f' stroke="{st}" stroke-width="{sw}"' if st else ' stroke="none"'
    return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{f}"{s}{extra}/>'


def E(x, y, rx, ry, f="none", st=INK, sw=W, rot=0, extra=""):
    s = f' stroke="{st}" stroke-width="{sw}"' if st else ' stroke="none"'
    t = f' transform="rotate({rot} {x} {y})"' if rot else ""
    return f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="{f}"{s}{t}{extra}/>'


def R(x, y, w, h, f="none", r=0, st=INK, sw=W, extra=""):
    s = f' stroke="{st}" stroke-width="{sw}"' if st else ' stroke="none"'
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{f}"{s}{extra}/>'


def L(x1, y1, x2, y2, st=INK, sw=W, extra=""):
    return f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{st}" stroke-width="{sw}"{extra}/>'


def clip(form, inhalt):
    c = uid("c")
    return f'<clipPath id="{c}">{form}</clipPath><g clip-path="url(#{c})">{inhalt}</g>'


def verlauf(id_, oben, unten, x2=0, y2=1):
    return (f'<linearGradient id="{id_}" x1="0" y1="0" x2="{x2}" y2="{y2}"><stop offset="0" stop-color="{oben}"/>'
            f'<stop offset="1" stop-color="{unten}"/></linearGradient>')


def schatten(x, y, rx, ry=None, o=.14):
    return E(x, y, rx, ry or rx * .22, "#1e2633", None, extra=f' opacity="{o}"')


# ------------------------------------------------------------------ Himmel & Wetter
def sonne(x, y, r=34, strahlen=True):
    o = ""
    if strahlen:
        for i in range(12):
            a = math.radians(i * 30)
            o += L(x + (r + 10) * math.cos(a), y + (r + 10) * math.sin(a), x + (r + 22) * math.cos(a), y + (r + 22) * math.sin(a), "#f2b632", 5)
    return o + C_(x, y, r, "#ffd45c", INK, W) + C_(x - r * .3, y - r * .3, r * .32, "#ffe9a6", None)


def wolke(x, y, s=1, f="#ffffff", kontur=True):
    d = "M-50 14 C-66 14 -66 -8 -48 -8 C-48 -30 -20 -34 -10 -18 C-4 -40 34 -40 36 -14 C56 -18 64 14 44 14 Z"
    st = INK if kontur else None
    return G(P(d, f, st, W / s) + P("M-40 8 C-20 10 20 10 38 8", "none", "#dfe7f2", 4 / s if kontur else 0), x, y, s)


# ------------------------------------------------------------------ Pflanzen
def gras(x, y, s=1, f="#2f9a58"):
    d = "M-10 0 Q-12 -14 -18 -22 Q-8 -14 -4 0 M-3 0 Q-2 -20 2 -30 Q4 -16 4 0 M4 0 Q8 -14 16 -20 Q10 -10 10 0"
    return G(P(d, f, INK, 1.8 / s), x, y, s)


def blume(x, y, s=1, blatt="#ef6f8f", mitte="#ffd45c", stiel=46):
    o = P(f"M0 0 Q-3 {-stiel/2} 0 {-stiel}", "none", "#2f8a4f", 3.2 / s)
    o += G(P("M0 0 Q10 -10 22 -8 Q12 4 0 0Z", "#43a868", INK, 2 / s), 0, -stiel * .35, 1, -10)
    for i in range(6):
        a = i * 60
        o += G(E(0, -11, 6.5, 11, blatt, INK, 2 / s), 0, -stiel, 1, a)
    o += C_(0, -stiel, 7, mitte, INK, 2 / s) + C_(-2, -stiel - 2, 2.2, "#fff2b8", None)
    return G(o, x, y, s)


def tulpe(x, y, s=1, f="#e2513b"):
    o = P("M0 0 Q2 -30 0 -54", "none", "#2f8a4f", 3.4 / s)
    o += P("M0 -8 Q-20 -20 -18 -44 Q-6 -30 0 -14Z", "#43a868", INK, 2 / s)
    o += P("M-14 -54 Q-16 -76 -8 -80 L0 -70 L8 -80 Q16 -76 14 -54 Q0 -44 -14 -54Z", f, INK, 2.2 / s)
    o += P("M0 -70 L0 -50", "none", INK, 1.4 / s, ' stroke-opacity=".35"')
    return G(o, x, y, s)


def sonnenblume(x, y, s=1, h=120):
    o = P(f"M0 0 Q-6 {-h/2} 0 {-h}", "none", "#2f8a4f", 5 / s)
    for yy, sg in ((-h * .35, 1), (-h * .6, -1)):
        o += G(P("M0 0 Q14 -16 34 -10 Q18 6 0 0Z", "#43a868", INK, 2 / s) + P("M2 -1 L28 -9", "none", INK, 1.2 / s), 0, yy, 1, 0 if sg > 0 else 180)
    for i in range(16):
        o += G(E(0, -24, 6.5, 13, "#ffc93c", INK, 1.8 / s), 0, -h, 1, i * 22.5)
    o += C_(0, -h, 15, "#7a4a26", INK, 2.2 / s)
    for i in range(10):
        a = math.radians(i * 47)
        rr = 4 + (i % 3) * 3.5
        o += C_(rr * math.cos(a), -h + rr * math.sin(a), 1.5, "#4d2e17", None)
    return G(o, x, y, s)


def baum(x, y, s=1, f="#3fa36a", d="#2f8a55", h="#62bd84", fruechte=None):
    """Laubbaum, Stammfuß bei (x,y)."""
    o = P("M-12 0 C-10 -30 -10 -50 -8 -70 L8 -70 C10 -50 10 -30 12 0 Z", "#9a6b4a", INK, W / s)
    o += P("M-8 -46 Q-20 -58 -28 -64 M6 -52 Q16 -60 24 -70", "none", INK, 4 / s)
    o += P("M-8 -46 Q-20 -58 -28 -64 M6 -52 Q16 -60 24 -70", "none", "#9a6b4a", 1.6 / s)
    krone = [(-38, -86, 30), (38, -88, 30), (0, -118, 38), (-26, -122, 26), (26, -124, 26), (0, -86, 32)]
    o += "".join(C_(cx, cy, r, f, INK, 2 * W / s) for cx, cy, r in krone)
    o += "".join(C_(cx, cy, r, f, None) for cx, cy, r in krone)
    o += clip("".join(C_(cx, cy, r, f, None) for cx, cy, r in krone),
              "".join(C_(cx + 8, cy + 10, r, d, None) for cx, cy, r in krone[:3]) + "".join(C_(cx, cy, r, f, None) for cx, cy, r in krone[2:]))
    o += "".join(P(f"M{cx - r*.55} {cy - r*.35} Q{cx - r*.2} {cy - r*.75} {cx + r*.25} {cy - r*.7}", "none", h, 3.2 / s) for cx, cy, r in krone[:5])
    if fruechte:
        for fx, fy in [(-34, -92), (30, -96), (-6, -126), (12, -88), (-22, -114), (40, -116)]:
            o += C_(fx, fy, 5.5, fruechte, INK, 1.8 / s) + C_(fx - 1.8, fy - 1.8, 1.6, "#ffffff", None, extra=' opacity=".7"')
    return G(o, x, y, s)


def tanne(x, y, s=1, f="#2f7d4f", h="#3f9a62"):
    o = R(-6, -18, 12, 20, "#8a5a3b", 2, INK, W / s)
    for i, (w, yy) in enumerate([(40, -18), (32, -48), (22, -76)]):
        o += P(f"M{-w} {yy} L0 {yy - 52} L{w} {yy} Q0 {yy + 8} {-w} {yy}Z", f, INK, W / s)
        o += P(f"M{-w * .2} {yy - 34} L{-w * .55} {yy - 6}", "none", h, 3 / s)
    return G(o, x, y, s)


def busch(x, y, s=1, f="#45a86c", bluete=None):
    k = [(-26, -14, 18), (0, -24, 22), (26, -14, 18)]
    o = "".join(C_(cx, cy, r, f, INK, 2 * W / s) for cx, cy, r in k) + "".join(C_(cx, cy, r, f, None) for cx, cy, r in k)
    o += R(-44, -14, 88, 14, f, 0, None)
    if bluete:
        for bx, by in [(-26, -20), (-6, -32), (14, -22), (30, -12), (-10, -12)]:
            o += C_(bx, by, 3.6, bluete, INK, 1.4 / s)
    return G(o, x, y, s)


def salat(x, y, s=1):
    o = ""
    for i, (a, f) in enumerate([(-60, "#5bb85f"), (60, "#5bb85f"), (-30, "#7ccb61"), (30, "#7ccb61"), (0, "#9ad86a")]):
        o += G(P("M0 0 C-16 -8 -18 -34 0 -40 C18 -34 16 -8 0 0Z", f, INK, 2 / s) + P("M0 -4 L0 -32", "none", INK, 1.2 / s, ' stroke-opacity=".4"'), 0, 0, 1, a)
    return G(o, x, y, s)


def moehre(x, y, s=1):
    o = P("M-9 0 Q0 46 2 50 Q6 46 9 0 Z", "#f08a3c", INK, 2 / s)
    o += P("M-6 14 l5 0 M-4 28 l5 0 M2 20 l5 0", "none", INK, 1.4 / s, ' stroke-opacity=".5"')
    for a in (-25, 0, 25):
        o += G(P("M0 0 Q-6 -16 0 -30 Q6 -16 0 0Z", "#43a868", INK, 1.8 / s), 0, 0, 1, a)
    return G(o, x, y, s)


# ------------------------------------------------------------------ Tiere
def biene(x, y, s=1, rot=0):
    o = E(-2, -16, 10, 14, "#ffffff", INK, 2 / s, -30, ' opacity=".9"') + E(10, -16, 9, 13, "#ffffff", INK, 2 / s, 25, ' opacity=".9"')
    korper = E(0, 0, 22, 15, "#ffc93c", INK, W / s)
    o += korper + clip(E(0, 0, 22, 15), R(-12, -20, 7, 40, INK, 0, None) + R(2, -20, 7, 40, INK, 0, None))
    o += E(0, 0, 22, 15, "none", INK, W / s)
    o += C_(23, -2, 9, INK, INK, 1) + C_(26, -4, 2.2, "#ffffff", None)
    o += P("M24 -10 q2 -10 8 -12 M28 -8 q6 -8 12 -6", "none", INK, 1.8 / s)
    o += P("M-22 0 L-29 1", "none", INK, 2.4 / s)
    return G(o, x, y, s, rot)


def schmetterling(x, y, s=1, f="#8b5cf6", f2="#f6a8c8", rot=0):
    o = ""
    for sg in (-1, 1):
        o += P(f"M0 -2 C{sg*14} -30 {sg*40} -30 {sg*38} -8 C{sg*36} 4 {sg*16} 4 0 0Z", f, INK, 2 / s)
        o += P(f"M0 2 C{sg*12} 6 {sg*30} 12 {sg*24} 26 C{sg*16} 32 {sg*4} 18 0 4Z", f2, INK, 2 / s)
        o += C_(sg * 24, -14, 4.5, "#ffffff", None, extra=' opacity=".8"')
    o += E(0, 4, 3.6, 16, INK, None)
    o += P("M-1 -10 q-4 -10 -10 -14 M1 -10 q4 -10 10 -14", "none", INK, 1.6 / s)
    return G(o, x, y, s, rot)


def marienkaefer(x, y, s=1, rot=0):
    o = C_(18, 0, 8, INK, INK, 1)
    for sg in (-1, 1):
        for i in range(3):
            o += L(-6 + i * 8, sg * 12, -10 + i * 9, sg * 19, INK, 2 / s)
    o += E(0, 0, 18, 14, "#e2392f", INK, W / s) + L(-18, 0, 18, 0, INK, 2 / s)
    for px, py in [(-8, -6), (-8, 6), (4, -8), (4, 8), (12, 0)]:
        o += C_(px, py, 3, INK, None)
    o += C_(21, -3, 1.8, "#ffffff", None) + C_(21, 3, 1.8, "#ffffff", None)
    return G(o, x, y, s, rot)


# ------------------------------------------------------------------ Schule & Lernen
def buch_offen(x, y, s=1, umschlag="#2d6cdf", papier="#fffdf7"):
    o = P("M-104 6 L-100 -56 Q-50 -66 0 -52 Q50 -66 100 -56 L104 6 Q50 -6 0 8 Q-50 -6 -104 6Z", umschlag, INK, W / s)
    o += P("M-96 -6 L-94 -66 Q-46 -80 0 -62 L0 0 Q-46 -16 -96 -6Z", papier, INK, W / s)
    o += P("M96 -6 L94 -66 Q46 -80 0 -62 L0 0 Q46 -16 96 -6Z", papier, INK, W / s)
    for i in range(5):
        yy = -54 + i * 10
        o += P(f"M-82 {yy + 4} Q-46 {yy - 6} -12 {yy + 4}", "none", "#c9c3b8", 2.4 / s)
        o += P(f"M12 {yy + 4} Q46 {yy - 6} 82 {yy + 4}", "none", "#c9c3b8", 2.4 / s)
    return G(o, x, y, s)


def stift(x, y, l=150, s=1, rot=0, f="#ffc93c"):
    o = R(0, -8, l, 16, f, 2, INK, W / s) + L(0, 0, l, 0, INK, 1.2 / s, ' stroke-opacity=".3"')
    o += R(l, -8, 14, 16, "#c9c3b8", 0, INK, W / s) + R(l + 14, -8, 14, 16, "#f6a8b8", 4, INK, W / s)
    o += P("M0 -8 L-26 0 L0 8Z", "#f2c9a0", INK, W / s) + P("M-17 -3 L-26 0 L-17 3Z", INK, INK, 1)
    return G(o, x, y, s, rot)


def lineal(x, y, l=200, s=1, rot=0):
    o = R(0, 0, l, 28, "#ffe08a", 4, INK, W / s)
    for i in range(1, int(l / 10)):
        o += L(i * 10, 0, i * 10, 12 if i % 5 == 0 else 7, INK, 1.6 / s)
    return G(o, x, y, s, rot)


def lupe(x, y, s=1, rot=-35):
    o = R(-7, 40, 14, 56, "#e2513b", 6, INK, W / s)
    o += C_(0, 0, 40, "#cfe8fa", INK, 7 / s, ' fill-opacity=".35"') + C_(0, 0, 40, "none", "#8fa3b8", 3 / s)
    o += P("M-22 -16 Q-12 -28 4 -28", "none", "#ffffff", 5 / s)
    return G(o, x, y, s, rot)


def sprechblase(x, y, w, h, text, s=1, f="#ffffff", size=30, farbe=INK):
    d = f"M{-w/2+16} {-h/2} H{w/2-16} Q{w/2} {-h/2} {w/2} {-h/2+16} V{h/2-16} Q{w/2} {h/2} {w/2-16} {h/2} H{-w/2+44} L{-w/2+18} {h/2+20} L{-w/2+26} {h/2} H{-w/2+16} Q{-w/2} {h/2} {-w/2} {h/2-16} V{-h/2+16} Q{-w/2} {-h/2} {-w/2+16} {-h/2}Z"
    return G(P(d, f, INK, W / s) + T(text, 0, size * .36, size, farbe), x, y, s)


# ------------------------------------------------------------------ Geometrische Körper (mit Licht und Schatten)
def wuerfel(x, y, a=70, f="#2d6cdf", d="#1b4aa3", h="#6f9ff0"):
    k = a * .45
    o = P(f"M0 0 H{a} V{-a} H0Z", f, INK)
    o += P(f"M0 {-a} L{k} {-a-k*.75} H{a+k} L{a} {-a}Z", h, INK)
    o += P(f"M{a} 0 L{a+k} {-k*.75} V{-a-k*.75} L{a} {-a}Z", d, INK)
    return G(o, x, y)


def kugel(x, y, r=40, f="#e2513b", h="#f6a597", d="#b23a27"):
    o = C_(0, -r, r, f, INK)
    o += clip(C_(0, -r, r), C_(r * .35, -r * .7, r * 1.05, d, None) + C_(-r * .12, -r * 1.12, r * .95, f, None))
    o += E(-r * .35, -r * 1.4, r * .26, r * .17, h, None, rot=-30)
    o += C_(0, -r, r, "none", INK)
    return G(o, x, y)


def zylinder(x, y, w=60, h=90, f="#23935a", d="#17693f", hl="#7fd3a2"):
    ry = w * .22
    o = P(f"M{-w/2} {-h} V0 A{w/2} {ry} 0 0 0 {w/2} 0 V{-h}", f, INK)
    o += clip(P(f"M{-w/2} {-h} V0 A{w/2} {ry} 0 0 0 {w/2} 0 V{-h}Z"), R(w * .18, -h - ry, w * .4, h + 2 * ry, d, 0, None) + R(-w * .34, -h, w * .12, h + ry, hl, 0, None, extra=' opacity=".7"'))
    o += P(f"M{-w/2} {-h} V0 A{w/2} {ry} 0 0 0 {w/2} 0 V{-h}", "none", INK)
    o += E(0, -h, w / 2, ry, hl, INK)
    return G(o, x, y)


def kegel(x, y, w=70, h=96, f="#ffc93c", d="#d9a21b", hl="#ffe7a0"):
    ry = w * .2
    o = P(f"M{-w/2} 0 L0 {-h} L{w/2} 0 A{w/2} {ry} 0 0 1 {-w/2} 0Z", f, INK)
    o += clip(P(f"M{-w/2} 0 L0 {-h} L{w/2} 0 A{w/2} {ry} 0 0 1 {-w/2} 0Z"), P(f"M0 {-h} L{w*.18} {ry+2} L{w} {ry+2} L{w} {-h}Z", d, None) + P(f"M0 {-h} L{-w*.3} {ry} L{-w*.18} {ry}Z", hl, None))
    o += P(f"M{-w/2} 0 L0 {-h} L{w/2} 0 A{w/2} {ry} 0 0 1 {-w/2} 0Z", "none", INK)
    return G(o, x, y)


def pyramide(x, y, w=80, h=86, f="#8b5cf6", d="#6a3fd0"):
    o = P(f"M{-w/2} 0 L0 {-h} L{w*.18} {w*.12}Z", f, INK) + P(f"M{w*.18} {w*.12} L0 {-h} L{w/2} {-w*.08}Z", d, INK)
    return G(o, x, y)


def wuerfel_spiel(x, y, a=60, n=5, rot=0):
    o = R(-a / 2, -a / 2, a, a, "#ffffff", a * .18, INK) + R(-a / 2 + 4, a / 2 - 8, a - 8, 4, "#e6e1d8", 2, None)
    pos = {1: [(0, 0)], 2: [(-1, -1), (1, 1)], 3: [(-1, -1), (0, 0), (1, 1)], 4: [(-1, -1), (1, -1), (-1, 1), (1, 1)],
           5: [(-1, -1), (1, -1), (0, 0), (-1, 1), (1, 1)], 6: [(-1, -1), (1, -1), (-1, 0), (1, 0), (-1, 1), (1, 1)]}[n]
    for px, py in pos:
        o += C_(px * a * .26, py * a * .26, a * .08, INK, None)
    return G(o, x, y, 1, rot)


def giesskanne(x, y, s=1, f="#2d9fd6", d="#1f7fb0"):
    o = P("M30 -20 L78 -52 L84 -46 L40 -8Z", f, INK, W / s)
    o += G("".join(C_(0, i * 5 - 7.5, 1.6, INK, None) for i in range(4)), 82, -50, 1, -35)
    o += P("M76 -60 L92 -40", "none", INK, 5 / s) + P("M76 -60 L92 -40", "none", d, 2 / s)
    o += P("M-34 -60 Q0 -96 34 -60", "none", INK, 8 / s) + P("M-34 -60 Q0 -96 34 -60", "none", f, 3.6 / s)
    o += P("M-40 -64 L-34 0 Q0 8 34 0 L40 -64 Q0 -56 -40 -64Z", f, INK, W / s)
    o += P("M-40 -64 Q0 -72 40 -64", "none", INK, W / s) + P("M-24 -50 L-20 -10", "none", "#ffffff", 4 / s, ' opacity=".6"')
    o += P("M-37 -30 Q0 -22 37 -30", "none", d, 6 / s)
    return G(o, x, y, s)


def schule(x, y, s=1):
    """Schulhaus, Mitte unten bei (x,y). Breite ca. 360."""
    o = ""
    wand, dach, dachd, glas = "#f6e3c4", "#e2513b", "#c43f2c", "#bfe3fa"
    o += R(-180, -170, 360, 170, wand, 0, INK, W / s)
    o += R(-180, -26, 360, 26, "#e8d0aa", 0, INK, W / s)
    o += P("M-200 -170 L0 -250 L200 -170Z", dach, INK, W / s) + P("M-200 -170 L0 -250 L0 -236 L-170 -170Z", dachd, None)
    o += R(-44, -300, 88, 96, wand, 0, INK, W / s) + P("M-56 -300 L0 -344 L56 -300Z", dach, INK, W / s)
    o += C_(0, -258, 24, "#ffffff", INK, W / s) + L(0, -258, 0, -274, INK, 3 / s) + L(0, -258, 11, -252, INK, 3 / s)
    o += P("M0 -344 L0 -372", "none", INK, 3 / s) + P("M0 -372 L26 -364 L0 -356Z", "#2d6cdf", INK, 2 / s)
    for row, yy in enumerate((-150, -90)):
        for i in range(4):
            if row == 1 and i in (1, 2):
                continue
            wx = -158 + i * 88 if i < 2 else -158 + i * 88 + 20
            wx = [-160, -100, 52, 112][i]
            o += R(wx, yy, 48, 44, glas, 3, INK, W / s) + L(wx + 24, yy, wx + 24, yy + 44, INK, 2 / s) + L(wx, yy + 22, wx + 48, yy + 22, INK, 2 / s)
            o += P(f"M{wx + 6} {yy + 16} L{wx + 16} {yy + 6}", "none", "#ffffff", 3 / s)
            o += R(wx - 4, yy + 44, 56, 6, "#ffffff", 2, INK, 2 / s)
    o += P("M-34 0 V-62 A34 34 0 0 1 34 -62 V0Z", "#2d6cdf", INK, W / s) + L(0, -96, 0, 0, INK, 2 / s)
    o += C_(-8, -46, 3, "#ffc93c", None) + C_(8, -46, 3, "#ffc93c", None)
    o += R(-50, -120, 100, 22, "#ffffff", 6, INK, 2 / s) + T("SCHULE", 0, -103, 17, INK)
    return G(o, x, y, s)


# ------------------------------------------------------------------ weitere Tiere
def igel(x, y, s=1, flip=False):
    """Igel nach rechts, Bauchlinie bei y."""
    pts = []
    n = 26
    for i in range(n + 1):
        a = math.radians(180 + i * (124 / n))
        r = 50 if i % 2 else 36
        pts.append((-6 + r * math.cos(a) * 1.08, 2 + r * math.sin(a) * .95))
    d = "M-50 2 " + " ".join(f"L{px:.1f} {py:.1f}" for px, py in pts) + " L30 -6 L34 2Z"
    o = P(d, "#6b4a33", INK, W / s)
    for i in range(1, n, 2):
        a = math.radians(180 + i * (124 / n))
        o += L(-6 + 22 * math.cos(a), 2 + 20 * math.sin(a), -6 + 40 * math.cos(a), 2 + 38 * math.sin(a), "#9a7354", 2 / s)
    o += P("M22 -30 C40 -28 54 -14 62 -6 C64 -2 62 2 56 2 L18 2 C10 -10 12 -26 22 -30Z", "#e9c9a0", INK, W / s)
    o += C_(62, -4, 4.2, INK, None) + C_(40, -16, 3.2, INK, None) + C_(41, -17, 1, "#fff", None)
    o += E(32, -6, 5, 3, "#f2a7a0", None, extra=' opacity=".7"')
    o += L(-30, 2, -32, 9, INK, 4.5 / s) + L(-8, 2, -8, 9, INK, 4.5 / s) + L(16, 2, 18, 9, INK, 4.5 / s)
    return f'<g transform="translate({x} {y}) scale({-s if flip else s} {s})">{o}</g>'


def fisch(x, y, s=1, f="#f08a3c", flip=False):
    o = P("M-34 0 L-50 -14 L-48 0 L-50 14Z", f, INK, W / s)
    o += P("M-36 0 C-24 -22 14 -24 30 -4 C32 0 32 2 30 4 C14 24 -24 22 -36 0Z", f, INK, W / s)
    o += P("M-6 -16 Q2 -28 12 -18", "#ffd45c", INK, 2 / s) + P("M-14 -12 Q-8 0 -14 12 M-2 -14 Q4 0 -2 14", "none", INK, 1.4 / s, ' stroke-opacity=".4"')
    o += C_(18, -5, 3.4, INK, None) + C_(19, -6, 1.1, "#fff", None)
    return f'<g transform="translate({x} {y}) scale({-s if flip else s} {s})">{o}</g>'


def frosch(x, y, s=1):
    o = E(-26, -2, 16, 7, "#3f9a4a", INK, W / s) + E(26, -2, 16, 7, "#3f9a4a", INK, W / s)
    o += P("M-30 0 C-34 -30 -16 -40 0 -40 C16 -40 34 -30 30 0Z", "#5fbf5a", INK, W / s)
    o += E(0, -10, 16, 10, "#c9eab0", None)
    for sg in (-1, 1):
        o += C_(sg * 14, -40, 10, "#5fbf5a", INK, W / s) + C_(sg * 14, -40, 5.5, "#fff", None) + C_(sg * 14 + 1, -40, 3.2, INK, None)
    o += P("M-12 -26 Q0 -18 12 -26", "none", INK, 2.2 / s)
    return G(o, x, y, s)


def ente(x, y, s=1, f="#b9b2a5", kopf="#2f7d4f"):
    """schwimmende Stockente (Erpel) nach rechts, Wasserlinie y."""
    import vogelkit as VK
    body = VK.ell(0, -14, 40, 17)
    neck = VK.ell(24, -30, 9, 16)
    head = VK.circ(30, -48, 13)
    tail = VK.path("M-36 -18 L-50 -30 L-34 -6Z")
    o = P("M40 -50 L58 -46 C60 -42 56 -38 42 -42Z", "#ffc93c", INK, 2.2 / s)
    o += VK.silhouette([(tail, "#3a3a40"), (body, f), (neck, kopf), (head, kopf)], 2.5 / s)
    o += clip(body + neck, E(30, -10, 16, 14, "#7a4a32", None) + R(14, -34, 22, 4, "#ffffff", 2, None))
    o += P("M-26 -16 C-12 -28 10 -26 18 -16 C6 -8 -14 -8 -26 -16Z", "#8f877a", INK, 2 / s) + P("M-8 -18 L6 -17", "none", "#3f6fd8", 3.4 / s)
    o += C_(34, -52, 2.6, INK, None) + C_(35, -53, .9, "#fff", None)
    o += P("M-46 0 Q0 6 46 0", "none", "#5aa3d8", 2.4 / s)
    return G(o, x, y, s)


def pilz(x, y, s=1, f="#e2513b"):
    o = P("M-8 0 Q-10 -16 -6 -24 L6 -24 Q10 -16 8 0Z", "#f6ecd8", INK, W / s)
    o += P("M-26 -22 C-24 -44 24 -44 26 -22 Q0 -16 -26 -22Z", f, INK, W / s)
    o += C_(-10, -32, 3.5, "#fff", None) + C_(6, -36, 3, "#fff", None) + C_(14, -27, 2.6, "#fff", None)
    return G(o, x, y, s)


def eichhoernchen(x, y, s=1):
    o = P("M-14 -6 C-50 -10 -56 -50 -40 -70 C-30 -82 -10 -78 -14 -62 C-26 -60 -34 -44 -22 -30 Z", "#c8682e", INK, W / s)
    o += P("M-16 0 C-22 -20 -16 -40 0 -44 C14 -46 20 -30 16 -10 C14 0 -6 4 -16 0Z", "#d9783a", INK, W / s)
    o += E(4, -18, 7, 12, "#f3dcc0", None)
    o += C_(8, -52, 13, "#d9783a", INK, W / s) + P("M0 -62 L-2 -74 L8 -64Z", "#d9783a", INK, 2 / s)
    o += C_(13, -54, 2.4, INK, None) + C_(20, -49, 1.8, INK, None)
    o += E(8, -2, 8, 4, "#c8682e", INK, 2 / s) + C_(16, -26, 5, "#9a5a2a", INK, 2 / s)
    return G(o, x, y, s)


# ------------------------------------------------------------------ weitere Pflanzen
def schilf(x, y, s=1, h=110):
    o = P(f"M0 0 Q-4 {-h/2} 2 {-h}", "none", "#4f8f3a", 3.2 / s) + R(-4, -h - 24, 9, 30, "#8a5a3b", 4.5, INK, 2 / s)
    o += P(f"M0 -10 Q14 {-h*.4} 18 {-h*.7}", "none", "#5fa84a", 3 / s)
    return G(o, x, y, s)


def seerose(x, y, s=1):
    o = P("M-30 0 A30 12 0 1 1 0 12 L0 0Z", "#43a868", INK, 2 / s)
    bl = ""
    for a in (-60, -30, 0, 30, 60):
        bl += G(P("M0 0 Q-7 -10 0 -20 Q7 -10 0 0Z", "#ffffff", INK, 1.8 / s), 0, -2, 1, a)
    return G(o + bl + C_(0, -4, 4, "#ffd45c", INK, 1.4 / s), x, y, s)


def schneegloeckchen(x, y, s=1):
    o = P("M0 0 Q2 -36 -2 -56 Q8 -60 14 -52", "none", "#2f8a4f", 3 / s)
    o += P("M-6 0 Q-16 -24 -10 -40 Q-2 -24 0 0Z", "#43a868", INK, 1.8 / s) + P("M4 0 Q14 -26 8 -42 Q2 -24 0 0Z", "#43a868", INK, 1.8 / s)
    o += P("M14 -52 Q6 -46 8 -30 Q14 -34 14 -52 Q22 -34 20 -30 Q24 -46 14 -52Z", "#ffffff", INK, 2 / s)
    o += P("M11 -32 Q14 -36 17 -32", "none", "#43a868", 2 / s)
    return G(o, x, y, s)


def krokus(x, y, s=1, f="#8b5cf6"):
    o = P("M0 0 L0 -36", "none", "#2f8a4f", 3.4 / s)
    o += P("M-4 0 Q-12 -20 -8 -40 M4 0 Q12 -20 8 -40", "none", "#43a868", 3 / s)
    o += P("M0 -32 C-16 -36 -14 -62 -6 -66 L0 -58 L6 -66 C14 -62 16 -36 0 -32Z", f, INK, 2.2 / s)
    o += P("M0 -58 L0 -40", "none", "#ffd45c", 2 / s)
    return G(o, x, y, s)


def aehre(x, y, s=1, h=120):
    o = P(f"M0 0 Q-2 {-h/2} 0 {-h}", "none", "#d9a21b", 3 / s)
    o += P(f"M0 -20 Q12 -40 22 -44", "none", "#c9b04a", 2.4 / s)
    for i in range(7):
        yy = -h + 4 + i * 10
        for sg in (-1, 1):
            o += E(sg * 6, yy, 5.5, 9, "#f2c14e", INK, 1.6 / s, sg * 20)
        o += P(f"M{-6} {yy - 8} L{-14} {yy - 24} M6 {yy - 8} L14 {yy - 24}", "none", "#c9a23a", 1.2 / s)
    o += E(0, -h - 4, 5, 9, "#f2c14e", INK, 1.6 / s)
    return G(o, x, y, s)


def kartoffel(x, y, s=1):
    o = P("M-30 0 C-34 -20 -10 -30 12 -26 C32 -22 36 -4 26 6 C14 16 -26 14 -30 0Z", "#d9a86a", INK, W / s)
    for px, py in [(-12, -10), (6, -14), (14, 0), (-4, 4)]:
        o += C_(px, py, 1.8, "#8a5a3b", None)
    return G(o, x, y, s)


def keimling(x, y, s=1):
    o = E(0, 12, 14, 10, "#d9a86a", INK, 2 / s)
    o += P("M-4 16 Q-14 26 -20 30 M2 20 Q4 30 0 38 M6 16 Q16 24 20 28", "none", "#a27a4a", 2 / s)
    o += P("M0 4 Q-2 -24 0 -46", "none", "#2f8a4f", 3.2 / s)
    o += P("M0 -44 Q-30 -56 -34 -38 Q-16 -30 0 -44Z", "#5fbf5a", INK, 2 / s) + P("M0 -44 Q30 -60 36 -42 Q16 -32 0 -44Z", "#5fbf5a", INK, 2 / s)
    return G(o, x, y, s)


# ------------------------------------------------------------------ Wetter & Technik
def regen(x, y, s=1, n=5):
    o = "".join(P(f"M{i*16 - n*8} {(i%2)*10} q-3 8 0 12 q3 -4 0 -12Z", "#4a90e2", INK, 1.6 / s) for i in range(n))
    return G(o, x, y, s)


def thermometer(x, y, s=1, stand=.6):
    o = R(-8, -90, 16, 84, "#ffffff", 8, INK, W / s) + C_(0, 0, 13, "#e2513b", INK, W / s)
    o += R(-3.5, -90 + 84 * (1 - stand), 7, 84 * stand, "#e2513b", 3, None)
    for i in range(6):
        o += L(8, -80 + i * 12, 14, -80 + i * 12, INK, 1.6 / s)
    return G(o, x, y, s)


def windrad(x, y, s=1, h=150, rot=10):
    o = P(f"M-5 0 L-2 {-h} L2 {-h} L5 0Z", "#ffffff", INK, W / s)
    fl = ""
    for a in (0, 120, 240):
        fl += G(P("M0 0 C4 -10 6 -40 2 -70 C-2 -70 -4 -40 -6 -10Z", "#ffffff", INK, 2 / s), 0, 0, 1, a + rot)
    o += G(fl + C_(0, 0, 6, "#c9c3b8", INK, 2 / s), 0, -h)
    return G(o, x, y, s)


# ------------------------------------------------------------------ Menschen
HAUT = ["#f6d2b0", "#e8b48a", "#c68c5a", "#8d5a3b"]
HAAR = ["#4a3020", "#2b211c", "#c9822e", "#e8c26a", "#7a3a1e"]


def kind(x, y, h=1.0, haut=HAUT[0], haar=HAAR[0], shirt="#2d6cdf", hose="#2b3d66", frisur="kurz", arm="unten", blick=1):
    """Kind von vorn, Füße bei (x,y). Standardgröße ca. 120 hoch."""
    o = ""
    # Beine & Schuhe
    o += R(-13, -44, 11, 42, hose, 3, INK, 2.2 / h) + R(2, -44, 11, 42, hose, 3, INK, 2.2 / h)
    o += P("M-16 0 Q-16 -8 -8 -8 L-2 -8 L-2 0Z", "#3a3a40", INK, 2 / h) + P("M16 0 Q16 -8 8 -8 L2 -8 L2 0Z", "#3a3a40", INK, 2 / h)
    # Arme
    if arm == "oben":
        o += P("M-17 -72 Q-30 -90 -30 -110", "none", INK, 10 / h) + P("M-17 -72 Q-30 -90 -30 -110", "none", shirt, 6 / h) + C_(-30, -112, 5.5, haut, INK, 2 / h)
        o += P("M17 -72 Q28 -60 30 -46", "none", INK, 10 / h) + P("M17 -72 Q28 -60 30 -46", "none", shirt, 6 / h) + C_(30, -44, 5.5, haut, INK, 2 / h)
    else:
        for sg in (-1, 1):
            o += P(f"M{sg*17} -72 Q{sg*26} -60 {sg*26} -46", "none", INK, 10 / h) + P(f"M{sg*17} -72 Q{sg*26} -60 {sg*26} -46", "none", shirt, 6 / h)
            o += C_(sg * 26, -44, 5.5, haut, INK, 2 / h)
    # Körper
    o += P("M-18 -40 L-19 -70 Q-18 -80 -8 -80 L8 -80 Q18 -80 19 -70 L18 -40Z", shirt, INK, 2.4 / h)
    o += R(-7, -84, 14, 8, haut, 2, INK, 2 / h)
    # Kopf
    if frisur == "lang":
        o += P("M-24 -100 C-28 -130 28 -130 24 -100 L26 -74 Q20 -70 16 -78 L-16 -78 Q-20 -70 -26 -74Z", haar, INK, 2.2 / h)
    o += C_(0, -104, 22, haut, INK, 2.4 / h)
    if frisur in ("kurz", "lang"):
        o += P("M-22 -104 C-24 -130 24 -130 22 -104 C14 -112 2 -116 -6 -114 C-12 -112 -18 -110 -22 -104Z", haar, INK, 2.2 / h)
    elif frisur == "zopf":
        o += P("M-22 -104 C-24 -130 24 -130 22 -104 C10 -116 -10 -116 -22 -104Z", haar, INK, 2.2 / h)
        o += C_(-26, -116, 8, haar, INK, 2 / h) + C_(26, -116, 8, haar, INK, 2 / h)
    elif frisur == "locken":
        for cx, cy in [(-18, -112), (-8, -122), (6, -124), (18, -114), (0, -118)]:
            o += C_(cx, cy, 9, haar, INK, 2 / h)
    o += C_(-7 + blick, -103, 2.6, INK, None) + C_(7 + blick, -103, 2.6, INK, None)
    o += E(-13, -96, 4, 2.5, "#f2a7a0", None, extra=' opacity=".6"') + E(13, -96, 4, 2.5, "#f2a7a0", None, extra=' opacity=".6"')
    o += P(f"M-6 -95 Q{blick} -89 6 -95", "none", INK, 2 / h)
    return G(o, x, y, h)
