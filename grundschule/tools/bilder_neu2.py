"""Weitere überarbeitete Themenbilder (fachlich geprüft). Überschreibt gleichnamige ältere."""
import math
from kit import *
from svgkit import svg, T
from bilder_neu import K, boden_linie, wiese, erde, baby
import vogelkit as VK

B = {}
ORDNER = {}


def bild(name, fach, inhalt, w=300, h=200):
    ORDNER[name] = fach
    B[name] = svg(clip(R(0, 0, w, h, "#000", 18, None), inhalt), w, h)


def hand(x, y, s=1, f=HAUT[0], rot=0, finger=(34, 40, 36, 27)):
    """Offene Hand von vorn, Handwurzel bei (0,0); Konturtrick: erst dick INK, dann Füllung."""
    teile = [(fx, -fl, 11, fl + 14, 5.5) for fx, fl in zip((-22, -11, 0, 11), finger)] + [(-22, -6, 44, 46, 15)]
    o = "".join(R(a, b, c, d, INK, r, INK, 5) for a, b, c, d, r in teile) + L(-18, 26, -38, 4, INK, 18)
    o += "".join(R(a, b, c, d, f, r, None) for a, b, c, d, r in teile) + L(-18, 26, -38, 4, f, 12)
    for xx, fl in ((-11, 30), (0, 34), (11, 24)):
        o += L(xx, -fl + 8, xx, 4, "#c99a74", 1.6, ' opacity=".8"')
    o += P("M-8 26 Q0 31 8 26", "none", "#c99a74", 1.6)
    return G(o, x, y, s, rot)


def kreis(x, y, r, f, inhalt):
    return clip(C_(x, y, r, "#000", None), C_(x, y, r, f, None) + inhalt)


# ---------------------------------------------------------------- Sinne
def sinn_auge():
    o = P("M-36 0 Q0 -34 36 0 Q0 34 -36 0Z", "#ffffff", INK, 2.6)
    o += clip(P("M-36 0 Q0 -34 36 0 Q0 34 -36 0Z"), C_(0, 0, 16, "#2d6cdf", INK, 2) + C_(0, 0, 8, INK, None) + C_(-5, -6, 3.4, "#ffffff", None))
    o += P("M-36 0 Q0 -34 36 0", "none", INK, 3)
    o += "".join(L(a, b, c, d, INK, 2.4) for a, b, c, d in [(-20, -20, -25, -29), (-7, -26, -9, -36), (7, -26, 9, -36), (20, -20, 25, -29)])
    return o


def sinn_ohr():
    o = P("M-4 -36 C22 -40 36 -16 28 8 C24 20 16 24 14 34 C12 44 0 46 -6 38 C-10 32 -6 26 -12 20 C-28 6 -28 -32 -4 -36Z", "#f6d2b0", INK, 2.6)
    o += P("M-2 -24 C16 -26 22 -8 16 4 C12 12 8 16 6 24", "none", "#c99a74", 2.4)
    o += P("M-7 -9 C0 -14 8 -7 3 2 C-1 8 -8 6 -8 -1", "none", "#c99a74", 2.4)
    o += "".join(P(f"M{-38-i*7} -{9+i*4} Q{-44-i*7} 0 {-38-i*7} {9+i*4}", "none", "#e2513b", 3) for i in range(2))
    return G(o, 4, -2, .86)


def sinn_nase():
    o = P("M-9 -34 Q-10 -6 -21 8 Q-30 22 -15 27 Q-6 29 0 24 Q6 29 15 27 Q30 22 21 8 Q10 -6 9 -34Z", "#f6d2b0", INK, 2.6)
    o += E(-8, 18, 4.5, 3, "#7a4a35", None, rot=-18) + E(8, 18, 4.5, 3, "#7a4a35", None, rot=18)
    o += P("M-3 -22 Q-4 -6 -9 4", "none", "#ffffff", 3, ' opacity=".6"')
    o += P("M-30 -4 q-6 -7 0 -13 q6 -6 0 -13 M30 -4 q6 -7 0 -13 q-6 -6 0 -13", "none", "#2f9a58", 2.8)
    return o


def sinn_zunge():
    o = E(0, -2, 34, 22, "#e2513b", INK, 2.6)
    o += P("M-26 -4 Q0 -16 26 -4 Q20 16 0 18 Q-20 16 -26 -4Z", "#6b1f1f", None)
    o += R(-17, -10, 34, 8, "#ffffff", 3, INK, 1.8)
    o += P("M-14 4 Q-14 -2 0 -2 Q14 -2 14 4 Q18 30 0 33 Q-18 30 -14 4Z", "#f08a9a", INK, 2.4)
    o += P("M0 4 V20", "none", "#c4566b", 2)
    return o


def sinn_haut():
    o = "".join(C_(x, y, r, "#ffffff", INK, 2) for x, y, r in [(-7, -22, 13), (9, -24, 12), (1, -13, 14)])
    o += hand(2, 30, .72, rot=3)
    return o


def sinn_gleichgewicht():
    o = P("M-18 26 A18 18 0 0 0 18 26Z", "#d9a064", INK, 2.4)
    o += G(R(-34, 14, 68, 7, "#e2b277", 3, INK, 2.4) + kind(0, 14, .46, **K[2], arm="oben"), 0, 10, 1, -6)
    o += P("M-38 -8 q-6 8 -2 18 M38 -8 q6 8 2 18", "none", "#8b5cf6", 3)
    return o


def sinn_koerper():
    o = C_(-8, -6, 27, "#f6d2b0", INK, 2.6)
    o += P("M-34 -12 C-36 -38 18 -40 18 -12 C8 -22 -10 -26 -34 -12Z", "#4a3020", INK, 2.4)
    o += P("M-22 -8 q5 4 10 0 M-4 -8 q5 4 10 0", "none", INK, 2.4)
    o += P("M-9 -2 Q-13 7 -7 8", "none", "#c99a74", 2.2) + P("M-17 12 Q-8 18 1 12", "none", INK, 2.2)
    o += P("M38 44 Q36 18 8 8", "none", INK, 14) + P("M38 44 Q36 18 8 8", "none", "#2d6cdf", 10)
    o += C_(-3, 8, 7, "#f6d2b0", INK, 2.4)
    return o


def sinn_temperatur():
    o = thermometer(0, 30, .62, .55)
    o += C_(-24, -14, 7, "#ffc93c", INK, 2)
    for k in range(8):
        w = math.radians(k * 45)
        o += L(-24 + 10 * math.cos(w), -14 + 10 * math.sin(w), -24 + 14 * math.cos(w), -14 + 14 * math.sin(w), "#f0a81c", 2.4)
    for k in range(3):
        w = math.radians(k * 60)
        dx, dy = 10 * math.cos(w), 10 * math.sin(w)
        o += L(24 - dx, -12 - dy, 24 + dx, -12 + dy, "#2d9fd6", 2.6)
    return o


def sinn_schmerz():
    o = R(-13, -40, 26, 80, HAUT[0], 13, INK, 2.6)
    o += R(-7, -36, 14, 12, "#fbe3d4", 5, INK, 1.8)
    o += R(-15, -6, 30, 16, "#f1c48f", 4, INK, 2.2) + R(-6, -4, 12, 12, "#e8b07a", 2, None)
    o += "".join(C_(cx, cy, 1, "#b98352", None) for cx in (-11, 10) for cy in (-1, 5))
    for sg in (-1, 1):
        o += P(f"M{sg*20} -18 l{sg*8} -4 l{-sg*2} 8 l{sg*9} -3", "none", "#e2513b", 2.8)
        o += P(f"M{sg*20} 12 l{sg*8} 4 l{-sg*2} 6 l{sg*9} 4", "none", "#e2513b", 2.8)
    return o


def sinn_innen():
    o = P("M0 22 C-34 0 -34 -26 -16 -28 C-8 -29 -2 -24 0 -18 C2 -24 8 -29 16 -28 C34 -26 34 0 0 22Z", "#e2513b", INK, 2.6)
    o += P("M-14 -18 Q-20 -14 -20 -6", "none", "#f6a597", 3)
    o += P("M-40 34 H-14 L-8 24 L-2 42 L4 30 L8 34 H40", "none", "#ffffff", 6) + P("M-40 34 H-14 L-8 24 L-2 42 L4 30 L8 34 H40", "none", INK, 2.6)
    return o


def tile(x, y, f, inhalt, name, organ, r=42):
    o = clip(C_(x, y, r, "#000", None), C_(x, y, r, f, None) + G(inhalt, x, y))
    o += C_(x, y, r, "none", INK, 2.6)
    o += T(name, x, y + r + 26, 19, INK) + T(organ, x, y + r + 45, 13.5, "#6b7280", "middle", 700)
    return o


def linie_mit_text(y, text, w):
    tw = len(text) * 7.6
    return L(24, y, w / 2 - tw / 2 - 10, y, "#d6cfc2", 2) + L(w / 2 + tw / 2 + 10, y, w - 24, y, "#d6cfc2", 2) + T(text, w / 2, y + 5, 15, "#6b7280", "middle", 700)


SW = 720
xs = [80 + i * 140 for i in range(5)]
inh = (linie_mit_text(20, "Die fünf klassischen Sinne", SW)
       + tile(xs[0], 82, "#d6e6ff", sinn_auge(), "Sehen", "Augen")
       + tile(xs[1], 82, "#fde0d9", sinn_ohr(), "Hören", "Ohren")
       + tile(xs[2], 82, "#ffe9c7", sinn_nase(), "Riechen", "Nase")
       + tile(xs[3], 82, "#ffd6e2", sinn_zunge(), "Schmecken", "Zunge")
       + tile(xs[4], 82, "#dff3e2", sinn_haut(), "Tasten", "Haut")
       + linie_mit_text(206, "Weitere Sinne", SW)
       + tile(xs[0], 268, "#fff1d6", sinn_temperatur(), "Temperatur", "Haut")
       + tile(xs[1], 268, "#ffe0e0", sinn_schmerz(), "Schmerz", "fast überall")
       + tile(xs[2], 268, "#e6dcff", sinn_gleichgewicht(), "Gleichgewicht", "Innenohr")
       + tile(xs[3], 268, "#dff1f5", sinn_koerper(), "Körpersinn", "Muskeln, Gelenke")
       + tile(xs[4], 268, "#fde4ec", sinn_innen(), "Körperinneres", "Hunger, Durst, Herz"))
bild("sinne", "sachunterricht", inh, SW, 370)


# ---------------------------------------------------------------- Bundesländer (echte Umrisse, siehe geo/karten_gen.py)
import json, os, re
KARTEN = json.load(open(os.path.join(os.path.dirname(__file__), "geo", "karten.json")))
FLUSS_VERSATZ = {("TH", "Saale"): (12, 0, .5), ("TH", "Weiße Elster"): (12, 0, .5),
                 ("HE", "Rhein"): (-8, 0, .5, 240), ("HE", "Main"): (10, 14, .5),
                 ("ST", "Elbe"): (12, 0, .6), ("ST", "Saale"): (12, 0, .45)}
STADT_VERSATZ = {"TH": (0, -14, "middle"), "HE": (-12, -10, "end"), "ST": (-12, -6, "end")}


def halo(t, f="#f7f4ee"):
    return f'<g stroke="{f}" stroke-width="4.5" stroke-linejoin="round" paint-order="stroke">{t.replace(' stroke="none"', '')}</g>' 


def _punkte(d):
    z = list(map(float, re.findall(r"-?\d+\.?\d*", d)))
    return list(zip(z[::2], z[1::2]))


def karte(code):
    k = KARTEN[code]
    o = R(0, 0, 420, 420, "#f7f4ee", 0, None)
    for n in k["nachbarn"]:
        o += P(n["d"], "#ebe6dc", "#c9c1b2", 1.4)
    for f in k["fluesse"]:
        o += P(f["d"], "none", "#9cc9ee", 2.2)
    o += P(k["land"], "#cdeac0", None)
    for f in k["fluesse"]:
        o += P(f["innen"], "none", "#2d7fd0", 3.2)
    o += P(k["land"], "none", INK, 2.6)
    for n in k["nachbarn"]:
        hw = len(n["name"]) * 3.6
        lx = min(max(n["lx"], hw + 8), 412 - hw)
        ly = min(max(n["ly"], 16), 404)
        im_bild = abs(lx - n["lx"]) < 45 and abs(ly - n["ly"]) < 30
        ueber_kasten = (lx + hw > 420 - k["de_w"] - 30 and ly < 136) or (lx - hw < 200 and ly > 360)
        if n["area"] > 2600 and im_bild and not ueber_kasten:
            o += halo(T(n["name"], lx, ly + 4, 12.5, "#8a8274", "middle", 700), "#ebe6dc")
    for f in k["fluesse"]:
        pts = _punkte(f["innen"]) or [p for p in _punkte(f["d"]) if 20 < p[0] < 400 and 20 < p[1] < 400]
        if not pts:
            continue
        dx, dy, t, *ziel = FLUSS_VERSATZ.get((code, f["name"]), (0, 0, .5))
        if ziel:
            pts = [p for p in _punkte(f["d"]) if 20 < p[0] < 400]
        x, y = min(pts, key=lambda p: abs(p[1] - ziel[0])) if ziel else pts[int(len(pts) * t)]
        o += halo(T(f["name"], x + dx, y + dy + 4, 13, "#1f6fbf", "start" if dx > 0 else "end" if dx < 0 else "middle", 700))
    bn, bx, by, bh = k["berg"]
    o += P(f"M{bx-9} {by+7} L{bx} {by-9} L{bx+9} {by+7}Z", "#a0764a", INK, 1.8) + P(f"M{bx-3} {by-4} L{bx} {by-9} L{bx+3} {by-4}Z", "#ffffff", None)
    o += halo(T(f"{bn} ({bh})", bx, by + 24, 12.5, "#6b4a2a", "middle", 700), "#cdeac0")
    sn, sx, sy = k["stadt"]
    o += C_(sx, sy, 8, "#e2513b", INK, 2.2) + C_(sx, sy, 3, "#ffffff", None)
    vx, vy, va = STADT_VERSATZ[code]
    o += halo(T(sn, sx + vx, sy + vy, 17, INK, va), "#cdeac0")
    # Deutschland-Übersicht
    w = k["de_w"]
    o += G(R(-8, -8, w + 16, 112, "#ffffff", 10, "#d6cfc2", 1.6) + P(k["de"], "#e4ded2", "#b8af9f", 1) + P(k["de_land"], "#3fa36a", INK, 1.2), 420 - w - 18, 16)
    o += G(R(0, 0, len(k["name"]) * 11.5 + 24, 34, "#ffffff", 10, "#d6cfc2", 1.6) + T(k["name"], 12, 23, 18, INK, "start"), 14, 372)
    return o


for code, datei in (("TH", "bundesland-th"), ("HE", "bundesland-he"), ("ST", "bundesland-lsa")):
    bild(datei, "sachunterricht", karte(code), 420, 420)


# ---------------------------------------------------------------- Sinne: Kartenbild (ruhiger)
def mini(x, y, f, inhalt, r=27):
    return clip(C_(x, y, r, "#000", None), C_(x, y, r, f, None) + G(inhalt, x, y, .62)) + C_(x, y, r, "none", INK, 2.2)


bild("sinne-karte", "sachunterricht",
     mini(45, 62, "#d6e6ff", sinn_auge()) + mini(115, 62, "#fde0d9", sinn_ohr()) + mini(185, 62, "#ffe9c7", sinn_nase()) + mini(255, 62, "#ffd6e2", sinn_zunge())
     + mini(45, 138, "#dff3e2", sinn_haut()) + mini(115, 138, "#fff1d6", sinn_temperatur()) + mini(185, 138, "#e6dcff", sinn_gleichgewicht()) + mini(255, 138, "#fde4ec", sinn_innen()))


# ---------------------------------------------------------------- Gebiss (Milchgebiss 20, bleibendes Gebiss 32)
ZFARBE = {"S": "#cfe3ff", "E": "#ffe0a3", "B": "#d4efc8", "W": "#d4efc8"}


def zahn(typ, w):
    if typ == "S":
        return R(-w / 2, -6, w, 12, ZFARBE[typ], 4, INK, 1.8)
    if typ == "E":
        return P(f"M{-w/2} 0 Q{-w/2} -9 0 -10 Q{w/2} -9 {w/2} 0 Q{w/2} 9 0 10 Q{-w/2} 9 {-w/2} 0Z", ZFARBE[typ], INK, 1.8) + C_(0, 0, 1.6, "#d9a21b", None)
    st = ' stroke-dasharray="3 3"' if typ == "W" else ""
    o = R(-w / 2, -w / 2 + 1, w, w - 2, ZFARBE[typ], 5, INK, 1.8, st)
    return o + P(f"M0 {-w/2+4} V{w/2-4} M{-w/2+4} 0 H{w/2-4}", "none", "#8cc27e", 1.4)


def zahnbogen(cx, cy, rx, ry, folge, unten=False):
    """Folge von vorn nach hinten, z. B. 'SSEBB'; wird gespiegelt auf beide Seiten gesetzt."""
    breiten = {"S": 15, "E": 16, "B": 20, "W": 20}
    n = 400
    pts = [(rx * math.sin(t * math.pi / 2 / n), -ry * math.cos(t * math.pi / 2 / n)) for t in range(n + 1)]
    lang = [0]
    for a, b in zip(pts, pts[1:]):
        lang.append(lang[-1] + math.dist(a, b))
    o = ""
    s = 1.5
    for typ in folge:
        w = breiten[typ]
        m = s + w / 2
        i = min(range(len(lang)), key=lambda j: abs(lang[j] - m))
        x, y = pts[i]
        x2, y2 = pts[min(i + 1, n)]
        x1, y1 = pts[max(i - 1, 0)]
        rot = math.degrees(math.atan2(y2 - y1, x2 - x1))
        for sx in (1, -1):
            yy = -y if unten else y
            r = rot * sx * (-1 if unten else 1)
            o += G(zahn(typ, w), cx + sx * x, cy + yy, 1, r)
        s += w + 2.2
    return o


def gebiss_block(cx, folge, rx, ry, titel, unter, oben=72):
    o = T(titel, cx, 26, 19, INK) + T(unter, cx, 46, 13.5, "#6b7280", "middle", 700)
    y0 = oben + ry
    o += zahnbogen(cx, y0, rx, ry, folge) + zahnbogen(cx, y0 + 26, rx, ry, folge, True)
    return o


def legende(x, y, eintraege, abstand=150):
    o = ""
    for i, (inhalt, text) in enumerate(eintraege):
        o += G(inhalt, x + i * abstand, y) + T(text, x + i * abstand + 16, y + 5, 13, "#4b5563", "start", 700)
    return o


bild("gebiss", "sachunterricht",
     gebiss_block(160, "SSEBB", 60, 58, "Milchgebiss", "20 Zähne", 122)
     + gebiss_block(490, "SSEBBBBW", 98, 108, "Bleibendes Gebiss", "32 Zähne (mit Weisheitszähnen)")
     + legende(46, 352, [(zahn("S", 15), "Schneidezähne"), (zahn("E", 16), "Eckzähne"), (zahn("B", 20), "Backenzähne"),
                         (zahn("W", 20), "Weisheitszähne")], 152), 660, 376)


# ---------------------------------------------------------------- Sonnensystem (8 Planeten)
def planet(x, y, r, f, art=""):
    o = ""
    if art == "saturn":
        o += E(x, y, r * 2.1, r * .55, "none", "#c9b27a", 5, -12) + E(x, y, r * 2.1, r * .55, "none", INK, 1.4, -12)
    o += clip(C_(x, y, r, "#000", None), C_(x, y, r, f, None)
              + ("".join(R(x - r, y + d * r, 2 * r, r * .16, c, 0, None) for d, c in [(-.55, "#c48a5a"), (-.15, "#e8d0b0"), (.18, "#b9774a"), (.5, "#e8d0b0")]) + E(x + r * .35, y + r * .32, r * .2, r * .12, "#c0583a", None) if art == "jupiter" else "")
              + (P(f"M{x-r*.6} {y-r*.3} q{r*.4} {-r*.5} {r*.8} {-r*.1} q{-r*.1} {r*.5} {-r*.5} {r*.6}Z M{x+r*.1} {y+r*.3} q{r*.5} {-r*.2} {r*.7} {r*.3} q{-r*.4} {r*.4} {-r*.7} {r*.1}Z", "#45a86c", None) if art == "erde" else "")
              + C_(x + r * .35, y + r * .35, r, "#000", None, extra=' opacity=".18"'))
    o += C_(x, y, r, "none", INK, 1.8)
    if art == "saturn":
        o += clip(R(x - 3 * r, y - .05 * r, 6 * r, 2 * r, "#000", 0, None),
                  E(x, y, r * 2.1, r * .55, "none", "#c9b27a", 5, -12) + E(x, y, r * 2.1, r * .55, "none", INK, 1.4, -12))
    if art == "uranus":
        o += E(x, y, r * .35, r * 1.5, "none", "#bfeaf0", 2, 8)
    return o


def sternchen(w, h, n=40, seed=3):
    import random
    rnd = random.Random(seed)
    return "".join(C_(rnd.uniform(0, w), rnd.uniform(0, h), rnd.choice((.8, 1.1, 1.5)), "#ffffff", None, extra=f' opacity="{rnd.uniform(.4,.9):.2f}"') for _ in range(n))


PL = [("Merkur", 96, 5, "#a8a39b", ""), ("Venus", 150, 8.7, "#e8c98a", ""), ("Erde", 204, 9, "#3d7fd6", "erde"), ("Mars", 256, 6.4, "#d1603d", ""),
      ("Jupiter", 340, 38, "#d9b38c", "jupiter"), ("Saturn", 462, 34, "#e6cf94", "saturn"), ("Uranus", 576, 21.6, "#8fd6df", "uranus"), ("Neptun", 662, 21, "#3f63d6", "")]
o = R(0, 0, 720, 230, "#1e2a4a", 0, None) + sternchen(720, 230, 60)
o += C_(-70, 112, 118, "#ffc93c", INK, 2) + C_(-70, 112, 96, "#ffd96b", None)
o += halo(T("Sonne", 18, 216, 14, "#ffffff", "start", 800), "#1e2a4a")
for n, x, r, f, art in PL:
    o += planet(x, 112, r, f, art)
    o += T(n, x, 182, 14, "#ffffff", "middle", 800)
o += T("Größen und Abstände nicht maßstabsgetreu", 712, 222, 11, "#9aa6c4", "end", 700)
bild("planeten", "sachunterricht", o, 720, 230)


# ---------------------------------------------------------------- Mondphasen (Blick von der Nordhalbkugel)
def mond(x, y, r, grad):
    """grad: 0 Neumond, 90 zunehmender Halbmond, 180 Vollmond, 270 abnehmender Halbmond."""
    hell, dunkel = "#f6e7a6", "#3a4670"
    o = C_(x, y, r, dunkel, None)
    th = math.radians(grad)
    k = abs(math.cos(th)) * r
    if 1 < grad < 359 and grad != 180:
        if grad < 180:
            sweep2 = 0 if grad < 90 else 1
            d = f"M{x} {y-r} A{r} {r} 0 0 1 {x} {y+r} A{k:.2f} {r} 0 0 {sweep2} {x} {y-r}Z"
        else:
            sweep2 = 1 if grad > 270 else 0
            d = f"M{x} {y-r} A{r} {r} 0 0 0 {x} {y+r} A{k:.2f} {r} 0 0 {sweep2} {x} {y-r}Z"
        o += P(d, hell, None)
    elif grad == 180:
        o += C_(x, y, r, hell, None)
    o += clip(C_(x, y, r, "#000", None), "".join(C_(x + a * r, y + b * r, c * r, "#000", None, extra=' opacity=".07"') for a, b, c in [(-.3, -.25, .18), (.25, .2, .22), (.1, -.45, .1), (-.2, .4, .12)]))
    return o + C_(x, y, r, "none", INK, 1.8)


o = R(0, 0, 720, 210, "#1e2a4a", 0, None) + sternchen(720, 210, 45, 7)
xs8 = [56 + i * 87 for i in range(8)]
namen = ["Neumond", "", "Halbmond", "", "Vollmond", "", "Halbmond", ""]
for i, x in enumerate(xs8):
    o += mond(x, 112, 30, i * 45)
    if namen[i]:
        o += T(namen[i], x, 166, 14, "#ffffff", "middle", 800)
for a, b, txt in ((0, 4, "zunehmend"), (4, 7, "abnehmend")):
    x1, x2 = xs8[a] + (6 if a else 0), xs8[b] - (6 if b == 4 else 0)
    o += P(f"M{x1} 62 V54 H{x2-10}", "none", "#9aa6c4", 2) + P(f"M{x2-14} 49 L{x2-6} 54 L{x2-14} 59", "none", "#9aa6c4", 2)
    o += halo(T(txt, (x1 + x2) / 2, 59, 14, "#cdd5ea", "middle", 800), "#1e2a4a")
o += T("so sieht man den Mond bei uns", 712, 200, 11, "#9aa6c4", "end", 700)
bild("mondphasen", "sachunterricht", o, 720, 210)


# ---------------------------------------------------------------- Skelett
KNOCHEN = "#fbf6ea"


def knochen(x1, y1, x2, y2, w=9, knauf=1.25):
    """Röhrenknochen mit verdickten Enden. Liefert (kontur, fuellung)."""
    a = math.atan2(y2 - y1, x2 - x1)
    nx, ny = -math.sin(a) * w * .42, math.cos(a) * w * .42
    teile = [("l", x1, y1, x2, y2, w)]
    for x, y in ((x1, y1), (x2, y2)):
        teile += [("c", x + nx, y + ny, w * .55 * knauf), ("c", x - nx, y - ny, w * .55 * knauf)]

    def z(f, extra):
        o = ""
        for t in teile:
            if t[0] == "l":
                o += L(t[1], t[2], t[3], t[4], f, t[5] + extra)
            else:
                o += C_(t[1], t[2], t[3] + extra / 2, f, None)
        return o
    return z(INK, 4.4), z(KNOCHEN, 0)


def skelett(cx=280):
    kontur, fuell = "", ""

    def add(k):
        nonlocal kontur, fuell
        kontur += k[0]
        fuell += k[1]
    # Arme (Oberarm, Elle + Speiche)
    for sg in (-1, 1):
        add(knochen(cx + sg * 46, 124, cx + sg * 58, 200, 10))
        add(knochen(cx + sg * 56, 206, cx + sg * 62, 270, 6, 1.1))
        add(knochen(cx + sg * 66, 206, cx + sg * 72, 268, 5, 1.1))
        # Beine (Oberschenkel, Schienbein + Wadenbein)
        add(knochen(cx + sg * 26, 292, cx + sg * 30, 374, 12))
        add(knochen(cx + sg * 28, 388, cx + sg * 30, 456, 9, 1.1))
        add(knochen(cx + sg * 42, 390, cx + sg * 42, 452, 4.5, 1.1))
    o = kontur + fuell
    # Hände und Füße
    for sg in (-1, 1):
        hx = cx + sg * 68
        o += E(hx, 280, 9, 8, KNOCHEN, INK, 2.2)
        for i, dx in enumerate((-7, -3, 1, 5)):
            o += L(hx + dx * sg * -1, 287, hx + dx * sg * -1 + sg * 0, 304 - abs(i - 1.5) * 2, INK, 4.2) + L(hx + dx * sg * -1, 287, hx + dx * sg * -1, 304 - abs(i - 1.5) * 2, KNOCHEN, 1.8)
        o += L(hx + sg * 9, 282, hx + sg * 15, 294, INK, 4.4) + L(hx + sg * 9, 282, hx + sg * 15, 294, KNOCHEN, 2)
        fx = cx + sg * 34
        o += P(f"M{fx - sg*8} 456 Q{fx} 450 {fx + sg*8} 458 L{fx + sg*22} 466 Q{fx + sg*24} 472 {fx + sg*18} 472 L{fx - sg*8} 470Z", KNOCHEN, INK, 2.2)
    # Wirbelsäule
    for i in range(16):
        y = 96 + i * 10.2
        w = 12 if i < 3 else 15 + min(i, 12) * .25
        o += R(cx - w / 2, y, w, 8.4, KNOCHEN, 3, INK, 2)
    # Becken
    o += P(f"M{cx} 262 C{cx-20} 252 {cx-50} 250 {cx-52} 268 C{cx-54} 286 {cx-40} 300 {cx-22} 298 L{cx-10} 290 L{cx} 298 L{cx+10} 290 L{cx+22} 298 C{cx+40} 300 {cx+54} 286 {cx+52} 268 C{cx+50} 250 {cx+20} 252 {cx} 262Z", KNOCHEN, INK, 2.4)
    o += E(cx - 26, 284, 6, 5, "#e9e1cf", INK, 1.6) + E(cx + 26, 284, 6, 5, "#e9e1cf", INK, 1.6)
    o += P(f"M{cx-8} 262 L{cx} 282 L{cx+8} 262Z", "#efe7d6", INK, 1.8)
    # Brustkorb: Rippen und Brustbein
    for i in range(7):
        y = 132 + i * 13
        sp = 30 + min(i, 3) * 3 - max(0, i - 4) * 2
        for sg in (-1, 1):
            d = f"M{cx + sg*4} {y+4} Q{cx + sg*sp} {y-8} {cx + sg*(sp+7)} {y+12}"
            o += P(d, "none", INK, 6.2) + P(d, "none", KNOCHEN, 2.6)
    o += R(cx - 5, 122, 10, 70, KNOCHEN, 4, INK, 2)
    # Schlüsselbeine
    for sg in (-1, 1):
        d = f"M{cx + sg*6} 118 Q{cx + sg*24} 110 {cx + sg*44} 118"
        o += P(d, "none", INK, 7.4) + P(d, "none", KNOCHEN, 3.6)
    # Schädel
    o += P(f"M{cx-30} 58 C{cx-32} 22 {cx+32} 22 {cx+30} 58 C{cx+29} 70 {cx+22} 74 {cx+20} 84 L{cx+16} 92 Q{cx} 98 {cx-16} 92 L{cx-20} 84 C{cx-22} 74 {cx-29} 70 {cx-30} 58Z", KNOCHEN, INK, 2.6)
    o += E(cx - 12, 60, 8, 9, "#3a3f4a", None) + E(cx + 12, 60, 8, 9, "#3a3f4a", None)
    o += P(f"M{cx} 68 L{cx-4} 76 L{cx+4} 76Z", "#3a3f4a", None)
    o += P(f"M{cx-12} 85 H{cx+12}", "none", INK, 1.6) + "".join(L(cx + dx, 82, cx + dx, 88, INK, 1.2) for dx in (-8, -4, 0, 4, 8))
    # Kniescheiben
    o += E(cx - 29, 381, 7, 8, KNOCHEN, INK, 2) + E(cx + 29, 381, 7, 8, KNOCHEN, INK, 2)
    return o


def beschriftung(x1, y1, x2, y2, text, links, farbe=INK):
    o = P(f"M{x1} {y1} L{x2} {y2}", "none", "#9aa1ab", 1.4) + C_(x1, y1, 2.4, "#9aa1ab", None)
    return o + T(text, x2 + (-6 if links else 6), y2 + 5, 14.5, farbe, "end" if links else "start", 800)


cx = 300
o = skelett(cx)
GEL = [(cx - 46, 124), (cx + 46, 124), (cx - 58, 203), (cx + 58, 203), (cx - 26, 290), (cx + 26, 290), (cx - 30, 381), (cx + 30, 381)]
o += "".join(C_(x, y, 6, "#e2513b", INK, 1.8) for x, y in GEL)
o += beschriftung(cx - 26, 46, 170, 46, "Schädel", True)
o += beschriftung(cx - 36, 160, 170, 160, "Rippen", True)
o += beschriftung(cx, 236, 170, 236, "Wirbelsäule", True)
o += beschriftung(cx - 36, 272, 170, 300, "Becken", True)
o += beschriftung(cx - 28, 340, 170, 344, "Oberschenkelknochen", True)
o += beschriftung(cx + 28, 116, 430, 96, "Schlüsselbein", False)
o += beschriftung(cx + 52, 124, 430, 132, "Schultergelenk", False, "#c43d29")
o += beschriftung(cx + 64, 203, 430, 203, "Ellenbogengelenk", False, "#c43d29")
o += beschriftung(cx + 32, 290, 430, 290, "Hüftgelenk", False, "#c43d29")
o += beschriftung(cx + 36, 381, 430, 381, "Kniegelenk", False, "#c43d29")
bild("skelett", "sachunterricht", o, 600, 484)


# ---------------------------------------------------------------- Mülltrennung
def tonne(x, y, f, d, icon):
    o = schatten(x, y + 4, 44)
    o += C_(x - 26, y - 4, 8, "#3a3f4a", INK, 2) + C_(x + 26, y - 4, 8, "#3a3f4a", INK, 2)
    o += P(f"M{x-38} {y-112} L{x+38} {y-112} L{x+32} {y-8} L{x-32} {y-8}Z", f, INK, 2.6)
    o += P(f"M{x+20} {y-108} L{x+30} {y-108} L{x+25} {y-12} L{x+17} {y-12}Z", "#ffffff", None, 0, ' opacity=".18"')
    o += R(x - 44, y - 126, 88, 16, d, 5, INK, 2.6) + R(x - 12, y - 132, 24, 8, d, 3, INK, 2.2)
    o += C_(x, y - 62, 24, "#ffffff", INK, 2.2) + G(icon, x, y - 62)
    return o


ICON_PAPIER = R(-11, -13, 22, 26, "#ffffff", 2, INK, 1.8) + "".join(L(-7, -7 + i * 5, 7, -7 + i * 5, "#7a8494", 1.6) for i in range(4)) + R(-7, -9, 8, 6, "#9fc3f5", 1, None)
ICON_GELB = (R(-14, -6, 10, 18, "#bfe8e0", 3, INK, 1.8) + R(-12, -12, 6, 6, "#e2513b", 1.5, INK, 1.6)
             + R(2, -4, 13, 16, "#c9ced6", 2, INK, 1.8) + L(2, 0, 15, 0, INK, 1.2) + L(2, 8, 15, 8, INK, 1.2))
ICON_BIO = (P("M-4 -14 C-12 -14 -14 -4 -8 0 C-14 4 -12 14 -4 14 C2 14 4 8 2 0 C4 -8 2 -14 -4 -14Z", "#f2e7c9", INK, 1.8)
            + P("M-4 -14 Q-2 -18 0 -19", "none", "#6b4a2a", 2) + P("M4 4 Q10 -10 16 -6 Q10 4 6 12Z", "#ffd45c", INK, 1.6))
ICON_REST = P("M-12 12 Q-16 -2 -8 -8 L-4 -12 L4 -12 L8 -8 Q16 -2 12 12Z", "#5b616b", INK, 1.8) + P("M-4 -12 L-6 -17 M4 -12 L6 -17", "none", INK, 2)
ICON_GLAS = P("M-4 -16 H4 V-8 Q10 -4 10 4 V14 H-10 V4 Q-10 -4 -4 -8Z", "#8fd0a6", INK, 1.8) + R(-6, 0, 12, 8, "#ffffff", 1, None, 0, ' opacity=".7"')


def glascontainer(x, y):
    o = schatten(x, y + 4, 48)
    o += P(f"M{x-44} {y} L{x-44} {y-80} Q{x-44} {y-112} {x} {y-114} Q{x+44} {y-112} {x+44} {y-80} L{x+44} {y}Z", "#2f9a58", INK, 2.6)
    for dx in (-22, 0, 22):
        o += C_(x + dx, y - 92, 5, "#1e2633", INK, 1.6)
    o += C_(x, y - 50, 24, "#ffffff", INK, 2.2) + G(ICON_GLAS, x, y - 50)
    return o


o = ""
TONNEN = [(70, "#2d6cdf", "#1f4fae", ICON_PAPIER, "Papier"), (190, "#ffc93c", "#d9a21b", ICON_GELB, "Verpackungen"),
          (310, "#8a5a3b", "#6b4429", ICON_BIO, "Bioabfall"), (430, "#5b616b", "#3f444c", ICON_REST, "Restmüll")]
for x, f, d, ic, name in TONNEN:
    o += tonne(x, 176, f, d, ic) + T(name, x, 210, 16, INK)
o += glascontainer(560, 176) + T("Altglas", 560, 210, 16, INK)
bild("muell", "sachunterricht", o, 630, 224)


# ---------------------------------------------------------------- Stopp-Hand
o = C_(150, 100, 80, "#fbd5cf", None) + hand(152, 122, 1.3, HAUT[1])
for sg in (-1, 1):
    o += P(f"M{150 + sg*96} 54 l{sg*14} -8 M{150 + sg*100} 96 h{sg*16} M{150 + sg*96} 138 l{sg*14} 8", "none", "#e2513b", 4)
bild("stopp", "sachunterricht", o)


# ---------------------------------------------------------------- Wahlurne
def stimmzettel(x, y, rot=0):
    o = R(-26, -34, 52, 68, "#ffffff", 3, INK, 2.2)
    for i in range(3):
        yy = -22 + i * 16
        o += C_(-14, yy, 5, "none", INK, 1.6) + L(-4, yy, 18, yy, "#9aa1ab", 2.2)
    o += P("M-18 -26 L-10 -18 M-10 -26 L-18 -18", "none", "#e2513b", 2.6)
    return G(o, x, y, 1, rot)


o = schatten(150, 186, 80)
o += P("M70 96 L100 74 L230 74 L200 96Z", "#7e8aa0", INK, 2.6)
o += R(70, 96, 130, 90, "#5d6b85", 4, INK, 2.6) + P("M200 96 L230 74 L230 164 L200 186Z", "#465269", INK, 2.6)
o += P("M120 86 L150 82 L162 82 L132 86Z", "#1e2633", INK, 1.6)
o += clip(R(0, 0, 300, 85, "#000", 0, None), stimmzettel(142, 62, 8))
o += R(100, 120, 70, 34, "#ffffff", 4, INK, 2) + T("Wahl", 135, 144, 18, INK)
bild("wahl", "sachunterricht", o)


# ---------------------------------------------------------------- Feuerwehr
def rad(x, y, r=17):
    return C_(x, y, r, "#2b2f36", INK, 2.4) + C_(x, y, r * .45, "#c9ced6", INK, 1.8) + C_(x, y, 2.5, INK, None)


o = schatten(150, 176, 130, 6) + P("M0 178 H300", "none", "#d6cfc2", 3)
o += R(24, 76, 170, 86, "#e2513b", 6, INK, 2.6)
for i in range(4):
    o += R(34 + i * 38, 88, 32, 46, "#c83e2b", 3, INK, 1.8) + "".join(L(36 + i * 38, 96 + k * 7, 64 + i * 38, 96 + k * 7, "#a93323", 1.2) for k in range(5))
o += P("M194 162 L194 84 Q194 76 202 76 L240 76 Q250 76 256 86 L276 120 Q280 126 280 134 L280 162Z", "#e2513b", INK, 2.6)
o += P("M204 86 L238 86 Q244 86 248 92 L264 120 L204 120Z", "#bfe3f7", INK, 2.2)
o += R(24, 140, 256, 10, "#ffffff", 0, None) + P("M24 140 H280 M24 150 H280", "none", INK, 1.2)
o += R(270, 136, 14, 10, "#ffd45c", 2, INK, 1.6) + R(18, 128, 10, 14, "#ffd45c", 2, INK, 1.4)
o += R(206, 66, 28, 10, "#2d9fd6", 4, INK, 2) + "".join(P(f"M{220 + dx} 60 l{dx*0.5} -8", "none", "#2d9fd6", 2.2) for dx in (-10, 0, 10))
# Leiter auf dem Dach
o += R(30, 62, 168, 8, "#d6dbe2", 2, INK, 2) + "".join(L(40 + i * 16, 62, 40 + i * 16, 70, INK, 1.6) for i in range(10)) + R(24, 70, 10, 6, "#9aa1ab", 1, INK, 1.4)
o += rad(70, 166) + rad(124, 166) + rad(244, 166)
bild("feuerwehr", "sachunterricht", o)


# ---------------------------------------------------------------- Einfacher Stromkreis (Flachbatterie: kurze Lasche +, lange Lasche −)
def flachbatterie(x, y):
    o = R(x - 44, y - 54, 88, 54, "#2d6cdf", 6, INK, 2.6) + R(x - 44, y - 54, 88, 16, "#ffc93c", 6, INK, 2.6)
    o += T("4,5 V", x, y - 12, 15, "#ffffff")
    o += R(x - 26, y - 70, 9, 18, "#d9b04a", 1.5, INK, 1.8)            # kurz = Plus
    o += P(f"M{x+16} {y-54} V{y-84} H{x+25} V{y-54}", "#d9b04a", INK, 1.8)  # lang = Minus
    o += T("+", x - 38, y - 60, 20, "#e2513b") + T("−", x + 38, y - 62, 20, INK)
    return o


def lampe(x, y, an=True):
    o = R(x - 30, y - 10, 60, 12, "#8a6a4a", 3, INK, 2.2)
    o += R(x - 14, y - 24, 28, 16, "#9aa1ab", 3, INK, 2.2)
    for dx in (-22, 22):
        o += C_(x + dx, y - 4, 4.5, "#d9b04a", INK, 1.6)
    if an:
        o += C_(x, y - 50, 36, "#ffe27a", None, extra=' opacity=".45"')
    o += P(f"M{x-9} {y-24} Q{x-17} {y-40} {x-15} {y-50} A17 17 0 1 1 {x+15} {y-50} Q{x+17} {y-40} {x+9} {y-24}Z", "#fff6c4" if an else "#ffffff", INK, 2.2)
    o += P(f"M{x-5} {y-26} L{x-4} {y-46} Q{x} {y-52} {x+4} {y-46} L{x+5} {y-26}", "none", "#e07b1f", 1.6)
    return o


def kabel(d, f):
    return P(d, "none", INK, 6) + P(d, "none", f, 3.4)


o = R(14, 150, 272, 26, "#e2b277", 6, INK, 2.4)
o += flachbatterie(84, 152) + lampe(220, 152)
o += kabel("M62 84 Q60 26 150 26 Q250 26 248 100 Q247 136 242 148", "#e2513b")
o += kabel("M105 70 Q150 72 176 110 Q190 134 198 148", "#2d6cdf")
bild("stromkreis", "sachunterricht", o)


# ---------------------------------------------------------------- Wasserkreislauf (ohne Beschriftung)
def pfeil(d, f="#2d7fd0", sw=3, spitze=None):
    o = P(d, "none", f, sw, ' stroke-dasharray="1 0"')
    if spitze:
        x, y, w = spitze
        a = math.radians(w)
        o += P(f"M{x - 9*math.cos(a-.5):.1f} {y - 9*math.sin(a-.5):.1f} L{x} {y} L{x - 9*math.cos(a+.5):.1f} {y - 9*math.sin(a+.5):.1f}", "none", f, sw)
    return o


o = R(0, 0, 300, 200, "#eaf5fd", 0, None)
o += sonne(40, 38, 18)
o += P("M120 200 L120 160 Q150 150 170 118 L214 70 L240 92 L262 66 L310 120 V200Z", "#8fcf92", INK, 2.4)
o += P("M214 70 L224 80 L232 78 L240 92 L230 88 L220 92 Z", "#ffffff", None) + P("M262 66 L274 80 L266 82 L256 78Z", "#ffffff", None)
o += P("M-10 152 Q60 146 130 156 V210 H-10Z", "#4fa3e0", INK, 2.4) + P("M10 168 q8 -4 16 0 M60 176 q8 -4 16 0", "none", "#ffffff", 2)
o += P("M246 120 Q226 150 188 156 Q150 162 126 158", "none", "#4fa3e0", 6) + P("M246 120 Q226 150 188 156 Q150 162 126 158", "none", INK, 1.4, ' opacity=".0"')
for x in (40, 70, 100):
    o += pfeil(f"M{x} 142 q-6 -10 0 -20 q6 -10 0 -20", "#e07b1f", 2.6, (x, 102, -90))
o += wolke(96, 52, .75) + wolke(232, 34, .95, "#e7ecf3")
o += pfeil("M126 46 Q170 30 196 34", "#7a8494", 2.6, (196, 34, 5))
o += regen(226, 56, 1.0, 4)
o += pfeil("M186 160 Q160 164 140 162", "#1f6fbf", 2.6, (140, 162, 178))
bild("wasserkreislauf", "sachunterricht", o)


# ---------------------------------------------------------------- Zeitstrahl Lebensjahre
def schultuete(x, y):
    return P(f"M{x} {y} L{x-10} {y-36} L{x+12} {y-40}Z", "#e2513b", INK, 1.8) + P(f"M{x-12} {y-36} Q{x} {y-46} {x+13} {y-41} L{x+12} {y-38} L{x-10} {y-35}Z", "#ffc93c", INK, 1.4)


o = ""
X0, DX = 30, 24
o += P(f"M20 158 H286", "none", INK, 3) + P("M278 151 L288 158 L278 165", "none", INK, 3)
for j in range(11):
    x = X0 + j * DX
    o += L(x, 152, x, 164, INK, 2) + (T(str(j), x, 184, 13, INK) if j % 1 == 0 else "")
o += T("Jahre", 286, 198, 12, "#6b7280", "end", 700)
o += baby(X0, 146)
o += kind(X0 + 3 * DX, 146, .5, **K[0])
o += kind(X0 + 6 * DX, 146, .62, **K[2]) + schultuete(X0 + 6 * DX + 22, 120)
o += kind(X0 + 9 * DX, 146, .74, **K[3])
for j, f in ((0, "#ffc93c"), (3, "#23935a"), (6, "#2d6cdf"), (9, "#e2513b")):
    o += C_(X0 + j * DX, 158, 5.5, f, INK, 2)
bild("zeitstrahl", "sachunterricht", o)


# ---------------------------------------------------------------- Stromkreis offen / geschlossen
def schalter(x, y, zu):
    o = R(x - 26, y - 6, 52, 12, "#e2b277", 3, INK, 2) + C_(x - 18, y - 6, 4, "#d9b04a", INK, 1.6) + C_(x + 18, y - 6, 4, "#d9b04a", INK, 1.6)
    if zu:
        o += L(x - 18, y - 8, x + 20, y - 10, INK, 4) + L(x - 18, y - 8, x + 20, y - 10, "#c9ced6", 2)
    else:
        o += L(x - 18, y - 8, x + 14, y - 30, INK, 4) + L(x - 18, y - 8, x + 14, y - 30, "#c9ced6", 2)
    return o


def kreis_szene(dx, zu):
    o = R(dx + 10, 196, 300, 24, "#e2b277", 6, INK, 2.4)
    o += G(flachbatterie(0, 0), dx + 74, 198) + G(lampe(0, 0, zu), dx + 240, 198) + G(schalter(0, 0, zu), dx + 150, 198)
    o += kabel(f"M{dx+52} 130 Q{dx+48} 80 {dx+110} 86 Q{dx+150} 92 {dx+218} 194", "#e2513b")   # + zur Lampe
    o += kabel(f"M{dx+95} 116 Q{dx+120} 140 {dx+132} 190", "#2d6cdf")                        # − zum Schalter
    o += kabel(f"M{dx+168} 190 Q{dx+210} 168 {dx+262} 194", "#2d6cdf")                        # Schalter zur Lampe
    o += T("Schalter zu: Die Lampe leuchtet." if zu else "Schalter offen: Die Lampe bleibt aus.", dx + 160, 252, 15, INK, "middle", 800)
    o += T("Der Stromkreis ist geschlossen." if zu else "Der Stromkreis ist unterbrochen.", dx + 160, 272, 13, "#6b7280", "middle", 700)
    return o


bild("stromkreis-gross", "sachunterricht", kreis_szene(0, False) + L(330, 30, 330, 270, "#e5e0d6", 2, ' stroke-dasharray="6 6"') + kreis_szene(340, True), 660, 286)


# ---------------------------------------------------------------- Nahrungskette mit Bildern
def maus(x=0, y=0, s=1):
    o = P("M30 18 Q60 22 66 4", "none", "#c98a8a", 3)
    o += E(4, 6, 34, 22, "#9aa1ab", INK, 2.4)
    o += C_(-22, -14, 11, "#9aa1ab", INK, 2.2) + C_(-22, -14, 6, "#f2b8b8", None)
    o += P("M-26 -4 Q-48 0 -48 8 Q-40 16 -22 14Z", "#9aa1ab", INK, 2.2)
    o += C_(-48, 8, 3, "#e57a8a", None) + C_(-30, 2, 2.6, INK, None)
    o += P("M-46 8 l-12 -4 M-46 10 l-12 2", "none", INK, 1)
    o += P("M-6 26 v6 M18 26 v6", "none", INK, 2.4)
    return G(o, x, y, s)


def schlange(x=0, y=0, s=1):
    d = "M-50 30 C-50 6 -10 6 -10 22 C-10 38 34 38 34 18 C34 2 10 -6 6 -18"
    o = P(d, "none", INK, 18) + P(d, "none", "#8f7e63", 13)
    o += P(d, "none", "#3b3226", 4, ' stroke-dasharray="7 7"')
    o += E(10, -24, 13, 9, "#8f7e63", INK, 2.2, -30) + C_(14, -28, 2.4, "#c43d29", None) + C_(14, -28, 1, INK, None)
    o += P("M20 -32 l8 -4 l-2 3 l4 1", "none", "#c43d29", 1.6)
    return G(o, x, y, s)


def gras_bild(x=0, y=0, s=1):
    o = "".join(gras(dx, 34, 1.3) for dx in (-26, -8, 10, 26))
    return G(o, x, y, s)


NK = [(gras_bild(0, 0, 1), "#dff3e2", "Gras", "Erzeuger"), (maus(4, 2, 1), "#eef0f3", "Maus", "Pflanzenfresser"),
      (schlange(0, 4, .9), "#f3ecdc", "Schlange", "Fleischfresser"), (None, "#f6e6d6", "Bussard", "Fleischfresser")]
o = T("Der Pfeil bedeutet: wird gefressen von", 330, 24, 14, "#6b7280", "middle", 700)
for i, (inh, f, name, rolle) in enumerate(NK):
    x = 84 + i * 164
    innen = inh if inh else VK.bussard_kopf(-10, 6, .9)
    o += clip(C_(x, 108, 56, "#000", None), C_(x, 108, 56, f, None) + G(innen, x, 108)) + C_(x, 108, 56, "none", INK, 2.6)
    o += T(name, x, 192, 18, INK) + T(rolle, x, 212, 13, "#6b7280", "middle", 700)
    if i < 3:
        o += L(x + 66, 108, x + 94, 108, INK, 4) + P(f"M{x+88} 100 L{x+98} 108 L{x+88} 116", "none", INK, 4)
bild("nahrungskette-gross", "sachunterricht", o, 660, 226)


# ---------------------------------------------------------------- Wasserkreislauf mit Fachbegriffen
def wasserkreislauf_szene(w=600, h=360):
    o = R(0, 0, w, h, "#eaf5fd", 0, None)
    o += sonne(60, 56, 28)
    o += P(f"M250 {h} L250 300 Q300 280 340 230 L420 130 L470 176 L510 120 L{w+10} 210 V{h}Z", "#8fcf92", INK, 2.4)
    o += P("M420 130 L436 150 L448 146 L462 168 L446 162 L432 168Z", "#ffffff", None) + P("M510 120 L530 146 L516 148 L500 140Z", "#ffffff", None)
    o += P(f"M-10 300 Q120 290 260 306 V{h+10} H-10Z", "#4fa3e0", INK, 2.4)
    o += P(f"M262 {h} L262 318 Q340 316 {w+10} 300 V{h}Z", "#7b5a3c", None, 0, ' opacity=".25"')
    o += P("M490 190 Q450 250 380 290 Q320 312 262 312", "none", "#4fa3e0", 9) + P("M490 190 Q450 250 380 290 Q320 312 262 312", "none", "#2d7fd0", 2)
    for x in (70, 120, 170):
        o += pfeil(f"M{x} 284 q-8 -14 0 -28 q8 -14 0 -28", "#e07b1f", 3, (x, 228, -90))
    o += wolke(170, 120, 1.1) + wolke(450, 74, 1.3, "#dfe5ee")
    o += pfeil("M230 104 Q320 70 380 72", "#7a8494", 3, (380, 72, 2))
    o += regen(440, 106, 1.3, 5)
    o += pfeil("M360 300 Q320 312 280 310", "#1f6fbf", 3, (280, 310, 178))
    o += "".join(pfeil(f"M{x} 330 v22", "#7b5a3c", 2.4, (x, 352, 90)) for x in (420, 470))
    def t(s, x, y, a="middle", f="#1f4f8a"):
        return halo(T(s, x, y, 15, f, a, 800), "#eaf5fd")
    o += t("Verdunsten", 120, 216) + t("Kondensieren", 170, 166) + t("Wind", 310, 66, "middle", "#4b5563")
    o += t("Niederschlag", 418, 150, "end")
    o += halo(T("Abfließen", 352, 296, 15, "#1f4f8a", "middle", 800), "#8fcf92")
    o += T("Versickern", 500, 348, 14, "#5a3d24", "start", 800)
    o += halo(T("Meer", 90, 338, 15, "#ffffff", "middle", 800), "#4fa3e0")
    return o


bild("wasserkreislauf-gross", "sachunterricht", wasserkreislauf_szene(), 600, 360)


# ---------------------------------------------------------------- Fotosynthese
def bohnenpflanze(x, y, s=1):
    o = ""
    # Wurzeln
    o += "".join(P(d, "none", "#9a7650", 2.6) for d in ("M0 0 Q-4 30 -2 60", "M0 10 Q-24 24 -34 46", "M0 14 Q22 26 30 50", "M-2 34 Q-16 44 -18 62", "M-1 30 Q12 40 14 58"))
    # Stängel
    o += P("M0 0 C-4 -60 6 -110 0 -170", "none", INK, 8) + P("M0 0 C-4 -60 6 -110 0 -170", "none", "#3f9a5a", 4.4)
    blaetter = [(-2, -60, -1, 1.0), (2, -104, 1, 1.25), (0, -150, -1, .9), (0, -172, 1, .7)]
    for bx, by, sg, sc in blaetter:
        d = f"M{bx} {by} C{bx + sg*20} {by-34} {bx + sg*70} {by-30} {bx + sg*86} {by-6} C{bx + sg*64} {by+16} {bx + sg*20} {by+16} {bx} {by}Z"
        o += G(P(d, "#5fbf74", INK, 2.4) + P(f"M{bx} {by} Q{bx + sg*40} {by-12} {bx + sg*80} {by-6}", "none", "#3f9a5a", 1.8), 0, 0)
    return G(o, x, y, s)


def fotosynthese_bild():
    W_, H_ = 680, 430
    o = R(0, 0, W_, H_, "#f4f9ff", 0, None)
    o += R(0, 300, W_, 130, "#d9b58c", 0, None) + P(f"M0 300 H{W_}", "none", INK, 2.4)
    o += sonne(70, 64, 34)
    o += bohnenpflanze(300, 300, 1.15)
    # Licht
    for k, (x2, y2) in enumerate(((330, 172), (300, 150), (320, 200))):
        o += pfeil(f"M{110 + k*8} {92 + k*18} L{x2-6} {y2-4}", "#f0a81c", 4, (x2 - 6, y2 - 4, math.degrees(math.atan2(y2 - 96 - k*18, x2 - 110 - k*8))))
    o += halo(T("Licht", 150, 160, 17, "#b7790c", "middle", 800), "#f4f9ff")
    # Kohlenstoffdioxid hinein
    o += pfeil("M560 186 Q500 190 440 186", "#6b7280", 4, (440, 186, 180))
    o += T("Kohlenstoffdioxid", 580, 210, 16, "#4b5563", "middle", 800) + T("aus der Luft", 580, 228, 13, "#6b7280", "middle", 700)
    # Sauerstoff hinaus
    o += pfeil("M412 150 Q460 96 530 84", "#2d9fd6", 4, (530, 84, -8))
    o += T("Sauerstoff", 540, 82, 16, "#1f6fbf", "start", 800) + T("an die Luft", 540, 100, 13, "#6b7280", "start", 700)
    # Wasser hinauf
    o += pfeil("M284 352 Q282 300 284 240", "#2d7fd0", 4, (284, 240, -88))
    o += halo(T("Wasser", 236, 334, 16, "#1f6fbf", "end", 800), "#d9b58c") + T("aus dem Boden", 236, 352, 13, "#5a3d24", "end", 700)
    # Zucker im Blatt
    o += R(338, 156, 70, 22, "#ffffff", 11, INK, 2) + T("Zucker", 373, 172, 14, "#3f7a3f", "middle", 800)
    # Wortgleichung
    o += R(40, 372, 600, 42, "#ffffff", 12, INK, 2)
    o += T("Wasser + Kohlenstoffdioxid", 318, 399, 17, INK, "end", 800)
    o += L(330, 393, 394, 393, INK, 3) + P("M386 386 L396 393 L386 400", "none", INK, 3) + T("Licht", 362, 385, 11.5, "#b7790c", "middle", 800)
    o += T("Zucker + Sauerstoff", 408, 399, 17, INK, "start", 800)
    return o, W_, H_


o, w_, h_ = fotosynthese_bild()
bild("fotosynthese", "sachunterricht", o, w_, h_)


def wasserpest_glas(x, hell):
    o = ""
    if hell:
        o += P(f"M{x-14} 20 L{x+14} 20 L{x+26} 44 L{x-26} 44Z", "#c9ced6", INK, 2) + C_(x, 52, 10, "#ffe27a", INK, 2)
        o += P(f"M{x-40} 70 L{x-46} 120 M{x+40} 70 L{x+46} 120 M{x} 66 V90", "none", "#ffd45c", 3, ' opacity=".9"')
    o += R(x - 46, 100, 92, 140, "#d9eef9", 6, INK, 2.6) + R(x - 42, 116, 84, 120, "#a9d8f5", 4, None)
    for k in range(5):
        yy = 228 - k * 22
        o += P(f"M{x} 236 Q{x-6} 180 {x+2} 120", "none", "#2f7d4f", 3.4)
        o += E(x - 8, yy, 8, 3, "#5fbf74", INK, 1.2, -30) + E(x + 8, yy - 8, 8, 3, "#5fbf74", INK, 1.2, 30)
    if hell:
        for bx, by, r in ((x + 4, 112, 3), (x - 4, 128, 2.5), (x + 6, 144, 2.2), (x - 2, 160, 2), (x + 12, 124, 2.2), (x - 12, 140, 2)):
            o += C_(bx, by, r, "#ffffff", "#2d7fd0", 1.2)
    o += T("im Hellen" if hell else "im Dunkeln", x, 266, 16, INK) + T("Bläschen steigen auf" if hell else "keine Bläschen", x, 284, 13, "#6b7280", "middle", 700)
    return o


o = R(230, 10, 210, 238, "#2b3245", 10, None) + wasserpest_glas(120, True) + wasserpest_glas(335, False)
bild("wasserpest", "sachunterricht", o, 460, 296)


def fotosynthese_karte():
    o = P("M10 160 Q150 152 290 160 V186 Q290 196 280 196 H20 Q10 196 10 186Z", "#d9b58c", INK, 2.2)
    o += sonne(52, 46, 24)
    o += G(bohnenpflanze(0, 0, 1), 186, 160, .66)
    for k in range(3):
        o += pfeil(f"M{80 + k*4} {62 + k*10} L{160 + k*10} {92 + k*12}", "#f0a81c", 3.2, (160 + k * 10, 92 + k * 12, math.degrees(math.atan2(30 + k * 2, 80 + k * 6))))
    return o


bild("fotosynthese-karte", "sachunterricht", fotosynthese_karte())
