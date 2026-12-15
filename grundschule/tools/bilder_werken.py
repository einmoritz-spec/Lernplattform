"""Illustrationen für das Fach Werken (Thüringen). Werkzeuge, Methodische Reihen, Modelle, Schaltungen."""
import math
from kit import *
from svgkit import svg, T

B = {}
ORDNER = {}

HOLZ, HOLZ_H, HOLZ_D = "#d9a66b", "#ecc795", "#a8743f"
STAHL, STAHL_H, STAHL_D = "#c4ccd4", "#e6ebf0", "#8a96a3"
GRIFF = "#e2513b"


def bild(name, inhalt, w=300, h=200, hg=None):
    ORDNER[name] = "werken"
    B[name] = svg(clip(R(0, 0, w, h, "#000", 18, None), (R(0, 0, w, h, hg, 0, None) if hg else "") + inhalt), w, h)


def lab(t, x, y, size=12, f=INK, anchor="middle", weight=800):
    return T(t, x, y, size, f, anchor, weight)


def pfeil(x1, y1, x2, y2, f=INK, sw=2.2, kopf=7):
    a = math.atan2(y2 - y1, x2 - x1)
    o = L(x1, y1, x2 - math.cos(a) * kopf * .6, y2 - math.sin(a) * kopf * .6, f, sw)
    p1 = (x2 - kopf * math.cos(a - .45), y2 - kopf * math.sin(a - .45))
    p2 = (x2 - kopf * math.cos(a + .45), y2 - kopf * math.sin(a + .45))
    return o + P(f"M{p1[0]:.1f} {p1[1]:.1f} L{x2} {y2} L{p2[0]:.1f} {p2[1]:.1f}Z", f, f, 1.2)


# ------------------------------------------------------------------ Bausteine
def brett(x, y, w, h, f=HOLZ, maserung=True):
    o = R(x, y, w, h, f, 3, INK, 2.4)
    if maserung:
        for i in range(1, 4):
            yy = y + h * i / 4
            o += P(f"M{x+6} {yy} Q{x+w*.35} {yy-3} {x+w*.6} {yy} T{x+w-6} {yy}", "none", HOLZ_D, 1.2, ' opacity=".55"')
    return o


def hammer(x, y, s=1, rot=0):
    o = R(-5, -4, 10, 84, "#c98a4a", 4, INK, 2.4) + L(0, 6, 0, 70, "#e2b07a", 2, ' opacity=".7"')
    o += P("M-30 -18 H20 Q28 -18 28 -10 V2 Q28 8 20 8 H-22 L-30 2Z", STAHL, INK, 2.6)
    o += R(-28, -15, 44, 6, STAHL_H, 2, None)
    o += P("M20 -18 Q38 -16 40 -4 Q30 -10 20 -8", STAHL_D, INK, 2)
    return G(o, x, y, s, rot)


def feinsaege(x, y, s=1, rot=0):
    """Feinsäge mit Rückenverstärkung, feine Zähne unten, Griff rechts."""
    o = R(-120, -16, 130, 30, STAHL, 1, INK, 2.2)
    o += R(-120, -20, 130, 8, STAHL_D, 2, INK, 2.2)
    zahn = "".join(f"L{-120 + i*5 + 2.5} 18 L{-120 + (i+1)*5} 14 " for i in range(26))
    o += P(f"M-120 14 {zahn}", "none", INK, 1.2)
    o += P("M10 -22 H40 Q52 -22 52 -10 V8 Q52 22 38 22 H10Z", HOLZ, INK, 2.4)
    o += E(32, 0, 9, 8, "#fbf6ef", INK, 2)
    return G(o, x, y, s, rot)


def laubsaege(x, y, s=1, rot=0):
    """Laubsäge senkrecht: Blatt links von oben (y=-80) bis unten (y=0), Bügel rechts, Griff unten in Blattrichtung."""
    o = P("M0 -80 H58 V0 H0", "none", INK, 7) + P("M0 -80 H58 V0 H0", "none", STAHL, 3.6)
    o += L(0, -80, 0, 0, INK, 1.4) + "".join(L(0, -76 + k * 6, -2, -73 + k * 6, INK, .8) for k in range(12))
    o += R(-6, -86, 12, 8, STAHL_D, 2, INK, 1.6) + R(-6, -2, 12, 8, STAHL_D, 2, INK, 1.6)
    o += R(-8, 6, 16, 46, HOLZ, 7, INK, 2.4)
    return G(o, x, y, s, rot)


def schraubendreher(x, y, s=1, rot=0, f="#f6c445"):
    o = P("M-6 0 H6 L5 54 L0 60 L-5 54Z", STAHL, INK, 2)
    o += R(-11, -60, 22, 62, f, 9, INK, 2.4) + L(-4, -50, -4, -6, "#ffffff", 2, ' opacity=".6"')
    return G(o, x, y, s, rot)


def schraubenschluessel(x, y, s=1, rot=0):
    o = P("M-8 -40 H8 V40 H-8Z", STAHL, INK, 2.2)
    o += P("M-17 -44 A20 20 0 1 1 17 -44 L8 -58 H-8 Z", STAHL, INK, 2.2)
    o += P("M-17 44 A20 20 0 1 0 17 44 L8 58 H-8Z", STAHL, INK, 2.2)
    return G(o, x, y, s, rot)


def zahnrad(x, y, r=30, n=10, f="#f6c445", d="#d9a21b"):
    pts = []
    for i in range(n * 4):
        a = 2 * math.pi * i / (n * 4)
        rr = r if i % 4 in (1, 2) else r * .8
        pts.append(f"{x + rr*math.cos(a):.1f} {y + rr*math.sin(a):.1f}")
    return P("M" + " L".join(pts) + "Z", f, INK, 2.4) + C_(x, y, r * .45, d, INK, 2.2) + C_(x, y, r * .16, "#fbf6ef", INK, 2)


def gluehlampe(x, y, s=1, an=True):
    o = ""
    if an:
        o += C_(0, -30, 34, "#ffe27a", None, extra=' opacity=".45"')
        o += "".join(L(math.cos(a) * 40, -30 + math.sin(a) * 40, math.cos(a) * 50, -30 + math.sin(a) * 50, "#f6c445", 3)
                     for a in [math.radians(d) for d in (-160, -125, -90, -55, -20)])
    o += P("M-12 -4 Q-24 -20 -22 -34 A22 22 0 1 1 22 -34 Q24 -20 12 -4Z", "#fff3b0" if an else "#f4f1ea", INK, 2.4)
    o += P("M-6 -10 L-4 -26 L0 -20 L4 -26 L6 -10", "none", "#d9a21b" if an else "#8a96a3", 1.8)
    o += R(-13, -6, 26, 16, STAHL, 3, INK, 2.2) + L(-13, -1, 13, -1, INK, 1.4) + L(-13, 4, 13, 4, INK, 1.4)
    o += P("M-7 10 H7 L4 16 H-4Z", INK, None)
    return G(o, x, y, s)


def batterie(x, y, s=1, rot=0):
    o = R(-36, -16, 72, 32, "#2b3d66", 6, INK, 2.4) + R(-36, -16, 26, 32, "#f6c445", 6, INK, 2.4)
    o += R(36, -7, 6, 14, STAHL, 2, INK, 1.8)
    o += T("+", 22, 7, 18, "#ffffff") + T("−", -22, 7, 18, INK)
    return G(o, x, y, s, rot)


def schiffchen(x, y, s=1, f="#ffffff", rot=0):
    """Gefaltetes Papierschiff."""
    o = P("M-60 0 L-44 26 H44 L60 0Z", f, INK, 2.4)
    o += P("M-30 0 L0 -50 L30 0Z", "#eef3fe", INK, 2.4) + L(0, -50, 0, 0, INK, 1.4, ' opacity=".5"')
    o += L(-60, 0, 60, 0, INK, 2)
    return G(o, x, y, s, rot)


def garnrolle(x, y, s=1, f="#e2513b"):
    o = R(-22, -30, 44, 60, f, 4, INK, 2.4)
    for i in range(1, 6):
        o += L(-22, -30 + i * 10, 22, -30 + i * 10, "#00000033", 1.2)
    o += R(-30, -38, 60, 10, HOLZ, 3, INK, 2.4) + R(-30, 28, 60, 10, HOLZ, 3, INK, 2.4)
    return G(o, x, y, s)


def nadel(x, y, s=1, rot=0):
    o = P("M0 -50 Q3 -48 3 -40 L1 40 L0 46 L-1 40 L-3 -40 Q-3 -48 0 -50Z", STAHL, INK, 1.6) + E(0, -42, 1.2, 4, "#fbf6ef", INK, 1)
    return G(o, x, y, s, rot)


# ------------------------------------------------------------------ Startkarte
def start_werken():
    SW, SH = 600, 390
    v = uid("v")
    o = f'<defs>{verlauf(v, "#fbf3e8", "#f5e6d3")}</defs>' + R(0, 0, SW, SH, f"url(#{v})", 0, None)
    # Lochwand
    for yy in range(26, 236, 26):
        for xx in range(26, SW, 26):
            o += C_(xx, yy, 2.4, "#e4cfb3", None)
    o += hammer(118, 70, 1.0, 0) + schraubenschluessel(214, 112, .85, 0) + schraubendreher(266, 108, .9, 0)
    o += laubsaege(470, 100, .7, 90) + zahnrad(366, 84, 30, 10) + zahnrad(410, 118, 20, 8, "#f08a3c", "#c9662a")
    # Werkbank
    o += R(-10, 254, SW + 20, 30, HOLZ, 0, INK) + R(-10, 254, SW + 20, 8, HOLZ_H, 0, None) + L(-10, 254, SW + 10, 254, INK, 2.5)
    o += R(-10, 284, SW + 20, 120, "#c08a52", 0, INK)
    o += "".join(L(x, 284, x, 400, "#a8743f", 2) for x in (150, 300, 450))
    # Werkstücke
    o += schatten(140, 256, 70, 6) + brett(70, 214, 140, 40)
    o += L(118, 214, 118, 190, STAHL_D, 3) + P("M110 190 H126", "none", INK, 4)
    o += feinsaege(232, 228, .72, -8)
    o += schiffchen(336, 238, .7, "#ffffff", -4)
    o += garnrolle(430, 222, .6, "#e2513b") + nadel(456, 210, .6, 25)
    o += batterie(506, 240, .6) + R(538, 236, 36, 16, HOLZ_D, 3, INK, 2) + gluehlampe(556, 230, .62)
    o += P("M532 240 Q536 246 540 244", "none", "#e2513b", 2.4) + P("M484 236 Q478 206 520 204 Q590 200 584 236 Q582 246 572 245", "none", "#2d6cdf", 2.4)
    return svg(o, SW, SH)


B["start-werken"] = start_werken()
ORDNER["start-werken"] = ""


# ================================================================== Werkraum und Planung
def schutzbrille(x, y, s=1):
    o = P("M-34 -10 Q-34 -18 -24 -18 H24 Q34 -18 34 -10 V6 Q34 14 24 14 H8 Q4 4 0 4 Q-4 4 -8 14 H-24 Q-34 14 -34 6Z", "#cfe6f7", INK, 2.4)
    o += P("M-28 -12 L-18 -12 M-26 -6 L-22 -6", "none", "#ffffff", 2.4) + L(-34, -6, -44, -10, INK, 3) + L(34, -6, 44, -10, INK, 3)
    return G(o, x, y, s)


def werkraum():
    o = R(0, 0, 300, 200, "#f6ecdf", 0, None)
    # Werkzeugwand mit Umrissen
    o += R(20, 14, 260, 92, "#e9d6bd", 6, INK, 2.2)
    for xx in range(32, 276, 14):
        for yy in range(24, 100, 14):
            o += C_(xx, yy, 1.4, "#cdb594", None)
    o += P("M52 34 h24 v10 h-8 v40 h-8 v-40 h-8z", "none", "#b89a74", 1.6, ' stroke-dasharray="3 3"')
    o += hammer(64, 34, .55)
    o += schraubendreher(112, 66, .6) + P("M124 32 v58", "none", "#b89a74", 1.6, ' stroke-dasharray="3 3"')
    o += schraubendreher(132, 66, .6, f="#2d6cdf")
    o += feinsaege(222, 60, .55)
    o += schraubenschluessel(166, 60, .5)
    o += R(246, 30, 22, 56, "#ffffff", 3, INK, 1.8) + P("M249 46 h16 M257 38 v16", "none", "#e2513b", 4)  # Erste Hilfe
    # Werkbank
    o += R(14, 120, 272, 18, HOLZ, 3, INK, 2.4) + R(14, 120, 272, 5, HOLZ_H, 2, None)
    o += R(30, 138, 14, 56, HOLZ_D, 2, INK, 2) + R(256, 138, 14, 56, HOLZ_D, 2, INK, 2) + R(44, 168, 212, 8, HOLZ_D, 2, INK, 2)
    # Schraubstock
    o += R(200, 104, 40, 16, STAHL, 2, INK, 2) + R(194, 100, 10, 20, STAHL_D, 2, INK, 2) + R(236, 100, 10, 20, STAHL_D, 2, INK, 2)
    o += L(246, 110, 262, 110, INK, 3) + C_(264, 110, 3, STAHL, INK, 1.6)
    o += brett(206, 92, 28, 12)
    o += schutzbrille(110, 112, .7) + brett(56, 106, 60, 14)
    return o


bild("werkraum", werkraum())


def regeln():
    o = ""
    felder = [
        ("Haare binden", lambda: C_(0, -6, 16, "#f2c9a0", INK, 2.2) + P("M-16 -8 Q-16 -26 0 -26 Q16 -26 16 -8 Q8 -18 0 -18 Q-8 -18 -16 -8Z", "#7a4a35", INK, 2) + P("M14 -14 q14 -2 16 12", "none", "#7a4a35", 6) + C_(17, -15, 3, "#e2513b", INK, 1.4)),
        ("Schutzbrille", lambda: schutzbrille(0, -6, .8)),
        ("Spitze nach unten", lambda: schraubendreher(0, -12, .45) + pfeil(22, -24, 22, 6, "#23935a", 2.4)),
        ("vom Körper weg", lambda: R(-22, -20, 30, 26, HOLZ, 2, INK, 2) + pfeil(-4, -7, 26, -7, "#23935a", 2.4) + C_(-32, -7, 6, "#f2c9a0", INK, 1.8)),
        ("einspannen", lambda: R(-20, -18, 40, 12, STAHL, 2, INK, 2) + R(-26, -22, 8, 18, STAHL_D, 2, INK, 1.8) + R(18, -22, 8, 18, STAHL_D, 2, INK, 1.8) + brett(-14, -30, 28, 12)),
        ("aufräumen", lambda: R(-24, -26, 48, 34, "#e9d6bd", 4, INK, 2) + P("M-12 -20 v22 M0 -20 v22 M12 -20 v22", "none", "#b89a74", 2, ' stroke-dasharray="3 3"') + hammer(-12, -18, .3) + schraubendreher(12, -6, .3)),
    ]
    for i, (t, f) in enumerate(felder):
        x, y = 50 + (i % 3) * 100, 52 + (i // 3) * 96
        o += R(x - 46, y - 44, 92, 86, "#ffffff", 12, INK, 2) + G(f(), x, y + 2) + lab(t, x, y + 34, 10.5)
    return o


bild("regeln", regeln())


def schiff_stufe(i, x, y, s=1):
    """Faltschritte eines Papierschiffs aus einem Rechteck."""
    if i == 0:
        o = R(-36, -26, 72, 52, "#ffffff", 1, INK, 2) + L(-36, 0, 36, 0, "#9aa3ad", 1.6, ' stroke-dasharray="4 3"')
    elif i == 1:
        o = R(-36, -14, 72, 30, "#ffffff", 1, INK, 2) + L(0, -14, 0, 16, "#9aa3ad", 1.6, ' stroke-dasharray="4 3"') + pfeil(-30, -20, -6, -34, "#e2513b", 1.8, 6)
    elif i == 2:
        o = P("M-36 16 V4 L-18 4 L0 -22 L18 4 L36 4 V16Z", "#ffffff", INK, 2) + L(-18, 4, 18, 4, INK, 1.6) + L(-36, 8, 36, 8, "#9aa3ad", 1.4, ' stroke-dasharray="4 3"')
    else:
        return schiffchen(x, y + 6, s * .62)
    return G(o, x, y, s)


def methodische_reihe():
    o = ""
    for i in range(4):
        x = 40 + i * 74
        o += R(x - 34, 36, 68, 110, "#ffffff", 10, INK, 2) + C_(x, 36, 11, "#b3652a", INK, 2) + lab(str(i + 1), x, 41, 13, "#ffffff")
        o += schiff_stufe(i, x, 96, .72)
        if i < 3:
            o += pfeil(x + 36, 92, x + 40, 92, INK, 2, 6)
    o += lab("Methodische Reihe: Papierschiff", 150, 178, 13)
    return o


bild("methodische-reihe", methodische_reihe())


def massline(x1, y, x2, txt, oben=True):
    o = L(x1, y, x2, y, "#2d6cdf", 1.6) + P(f"M{x1+6} {y-3} L{x1} {y} L{x1+6} {y+3}", "none", "#2d6cdf", 1.6) + P(f"M{x2-6} {y-3} L{x2} {y} L{x2-6} {y+3}", "none", "#2d6cdf", 1.6)
    return o + lab(txt, (x1 + x2) / 2, y - 5 if oben else y + 14, 12, "#2d6cdf")


def skizze():
    o = ""
    for xx in range(0, 300, 12):
        o += L(xx, 0, xx, 200, "#e6eef8", 1)
    for yy in range(0, 200, 12):
        o += L(0, yy, 300, yy, "#e6eef8", 1)
    o += R(50, 70, 200, 80, "#ffffff", 0, INK, 2.6)
    o += C_(80, 110, 9, "none", INK, 2) + L(70, 110, 90, 110, "#9aa3ad", 1, ' stroke-dasharray="4 2 1 2"') + L(80, 100, 80, 120, "#9aa3ad", 1, ' stroke-dasharray="4 2 1 2"')
    o += L(50, 70, 50, 46, "#2d6cdf", 1) + L(250, 70, 250, 46, "#2d6cdf", 1) + massline(50, 52, 250, "200")
    o += L(250, 70, 274, 70, "#2d6cdf", 1) + L(250, 150, 274, 150, "#2d6cdf", 1)
    o += L(268, 70, 268, 150, "#2d6cdf", 1.6) + P("M265 76 L268 70 L271 76 M265 144 L268 150 L271 144", "none", "#2d6cdf", 1.6) + G(lab("80", 0, 0, 12, "#2d6cdf"), 262, 112, 1, -90)
    o += lab("Grundbrett · Kiefer · Maße in mm", 150, 182, 12)
    return o


bild("skizze", skizze())


def stahlmassstab(x, y, l=240, s=1, mm=True):
    o = R(0, 0, l, 26, "#dfe5ea", 2, INK, 2) + R(0, 0, l, 4, "#ffffff", 1, None, extra=' opacity=".7"')
    cm = l / 10 if l >= 200 else l / 6
    n = int(l / cm * 10)
    for i in range(n + 1):
        xx = i * cm / 10
        h = 12 if i % 10 == 0 else 8 if i % 5 == 0 else 5
        if not mm and i % 10:
            continue
        o += L(xx, 0, xx, h, INK, 1 if i % 10 else 1.4)
        if i % 10 == 0 and i < n:
            o += lab(str(i // 10), xx + (4 if i == 0 else 0), 23, 9, INK, "middle", 700)
    return G(o, x, y, s)


def anschlagwinkel(x, y, s=1, rot=0):
    o = R(0, 0, 18, 70, HOLZ, 2, INK, 2.2) + C_(9, 12, 2, STAHL_D, None) + C_(9, 58, 2, STAHL_D, None)
    o += R(18, 0, 110, 10, STAHL, 1, INK, 2)
    return G(o, x, y, s, rot)


def messen():
    o = brett(20, 96, 260, 60)
    o += stahlmassstab(30, 70, 200)
    o += anschlagwinkel(236, 156, .78, -90)
    o += L(246, 100, 246, 156, "#2d6cdf", 2)
    o += lab("Bezugskante", 110, 180, 11, "#b3652a") + P("M20 158 H280", "none", "#b3652a", 3)
    o += P("M30 64 v-14", "none", "#e2513b", 2) + lab("0", 30, 46, 11, "#e2513b")
    o += lab("Stahlmaßstab", 120, 40, 12) + lab("Anschlagwinkel", 236, 30, 12)
    o += L(236, 34, 236, 46, INK, 1.2)
    return o


bild("messen", messen())


def lichtspalt():
    o = sonne(150, 34, 16)
    for gut, x in [(True, 30), (False, 170)]:
        if gut:
            o += brett(x, 70, 96, 70)
        else:
            o += P(f"M{x} 70 H{x+96} L{x+78} 140 H{x}Z", HOLZ, INK, 2.2)
            o += P(f"M{x+96} 71 L{x+79} 139 L{x+96} 139Z", "#ffe27a", "#f6c445", 1.2) + P(f"M{x+100} 80 l10 -4 M{x+100} 104 l12 0 M{x+100} 128 l10 4", "none", "#f6c445", 2)
        o += anschlagwinkel(x + 96, 60, .7, 90)
        o += lab("rechtwinklig" if gut else "Lichtspalt!", x + 52, 170, 13, "#23935a" if gut else "#e2513b")
    return o


bild("lichtspalt", lichtspalt())


def stern(x, y, r=8, f="#f6c445"):
    pts = []
    for i in range(10):
        a = -math.pi / 2 + i * math.pi / 5
        rr = r if i % 2 == 0 else r * .45
        pts.append(f"{x + rr*math.cos(a):.1f} {y + rr*math.sin(a):.1f}")
    return P("M" + " L".join(pts) + "Z", f, INK, 1.4)


def bewerten():
    o = R(30, 14, 240, 172, "#ffffff", 10, INK, 2.2) + lab("Mein Werkstück", 150, 36, 14)
    zeilen = ["genau geschnitten", "sauber geklebt", "vollständig", "eigene Idee"]
    for i, z in enumerate(zeilen):
        y = 62 + i * 30
        o += lab(z, 46, y + 4, 12, INK, "start", 700)
        for k in range(3):
            o += stern(196 + k * 22, y, 8, "#f6c445" if k <= (2 - i % 2) - (1 if i == 2 else 0) else "#ffffff")
        o += L(46, y + 13, 254, y + 13, "#e6e0d6", 1)
    return o


bild("bewerten", bewerten())



# ================================================================== Papier
def stapel(x, y, n, dicke, f, w=70):
    o = ""
    for i in range(n):
        yy = y - i * dicke
        o += R(x, yy, w, dicke, f, 0, "#8a96a3", .8)
        o += P(f"M{x} {yy} L{x+18} {yy-10} L{x+w+18} {yy-10} L{x+w} {yy}Z", f, "#8a96a3", .8)
        o += P(f"M{x+w} {yy} L{x+w+18} {yy-10} V{yy-10+dicke} L{x+w} {yy+dicke}Z", f, "#8a96a3", .8)
    top = y - (n - 1) * dicke
    o += P(f"M{x} {y+dicke} V{top} L{x+18} {top-10} H{x+w+18} V{y-10+dicke} L{x+w} {y+dicke}Z", "none", INK, 2)
    o += L(x, top, x + w, top, INK, 1.6) + L(x + w, top, x + w + 18, top - 10, INK, 1.6) + L(x + w, top, x + w, y + dicke, INK, 1.6)
    return o


def papiersorten():
    o = ""
    daten = [("Papier", "bis ca. 150 g/m²", 12, 1.6, "#ffffff"), ("Karton", "ca. 150–600 g/m²", 6, 4.4, "#f6c445"), ("Pappe", "ab ca. 600 g/m²", 3, 10, "#b9a382")]
    for i, (n, g, k, d, f) in enumerate(daten):
        x = 14 + i * 98
        o += stapel(x, 126, k, d, f)
        o += lab(n, x + 44, 160, 15) + lab(g, x + 44, 178, 10.5, "#6b7280", "middle", 700)
    return o


bild("papiersorten", papiersorten())


def baum_papier():
    o = ""
    stationen = []
    # 1 Holz/Altpapier
    s1 = baum(-14, 30, .42) + G(R(-14, 4, 28, 22, "#ffffff", 2, INK, 1.6) + L(-9, 10, 9, 10, "#9aa3ad", 1.2) + L(-9, 16, 6, 16, "#9aa3ad", 1.2), 18, 2)
    # 2 Faserbrei
    s2 = P("M-26 -6 H26 L22 26 H-22Z", "#e6eef8", INK, 2) + P("M-24 2 Q0 -4 24 2 L22 26 H-22Z", "#d9cbb3", None) + "".join(P(f"M{a} {b} q4 -3 8 0", "none", "#8a7a5c", 1.2) for a, b in [(-16, 10), (-2, 14), (6, 8), (-10, 18)]) + P("M-26 -6 H26 L22 26 H-22Z", "none", INK, 2)
    # 3 Sieb
    s3 = R(-30, 0, 60, 14, "#d9cbb3", 2, INK, 1.8) + "".join(L(-28 + i * 6, 16, -28 + i * 6, 24, "#2d6cdf", 1.6) for i in range(10)) + "".join(L(-26 + i * 9, 0, -22 + i * 9, 14, "#8a7a5c", 1) for i in range(6))
    # 4 Pressen und Trocknen (Walzen)
    s4 = C_(-14, 4, 11, STAHL, INK, 2) + C_(14, 4, 11, STAHL, INK, 2) + C_(0, 22, 11, "#e2513b", INK, 2) + P("M-40 14 H40", "none", "#ffffff", 5) + L(-40, 14, 40, 14, INK, 1)
    # 5 Rolle
    s5 = C_(0, 10, 18, "#ffffff", INK, 2) + C_(0, 10, 12, "none", "#9aa3ad", 1.2) + C_(0, 10, 4, STAHL_D, INK, 1.4)
    teile = [(s1, "Holz / Altpapier"), (s2, "Faserbrei"), (s3, "Sieb"), (s4, "Pressen, Trocknen"), (s5, "Papierrolle")]
    pos = [(44, 52), (150, 52), (256, 52), (200, 146), (90, 146)]
    for (g, t), (x, y) in zip(teile, pos):
        o += G(g, x, y - 14) + lab(t, x, y + 34, 11)
    for x1, y1, x2, y2 in [(80, 50, 118, 50), (184, 50, 222, 50), (252, 92, 226, 120), (156, 146, 120, 146)]:
        o += pfeil(x1, y1, x2, y2, "#b3652a", 2.2, 7)
    return o


bild("baum-papier", baum_papier())


def falzbein(x, y, s=1, rot=0):
    return G(P("M-4 -60 Q0 -66 4 -60 L6 54 Q0 62 -6 54Z", "#f4efe4", INK, 2) + L(0, -50, 0, 46, "#e0d6c2", 2), x, y, s, rot)


def falten():
    o = ""
    # Talfalte
    o += P("M20 70 L70 110 L120 70", "none", INK, 2.6) + P("M20 70 L70 110 L120 70 L120 60 L70 100 L20 60Z", "#eef3fe", INK, 2)
    o += L(70, 100, 70, 110, INK, 1) + lab("Talfalte", 70, 140, 13) + L(34, 156, 106, 156, "#2d6cdf", 2, ' stroke-dasharray="7 5"')
    # Bergfalte
    o += P("M160 110 L210 70 L260 110 L260 120 L210 80 L160 120Z", "#fff3d6", INK, 2)
    o += lab("Bergfalte", 210, 140, 13) + L(174, 156, 246, 156, "#e2513b", 2, ' stroke-dasharray="9 4 2 4"')
    o += falzbein(150, 64, .55, 60)
    return o


bild("falten", falten())


def schere(x, y, s=1, rot=0, f="#2d6cdf"):
    o = P("M0 0 L64 -6 L66 -2 L2 6Z", STAHL, INK, 1.8) + P("M0 0 L62 10 L60 14 L-2 6Z", STAHL_H, INK, 1.8)
    o += C_(2, 3, 3, STAHL_D, INK, 1.4)
    o += E(-22, -12, 14, 10, "none", INK, 8, -20) + E(-22, -12, 14, 10, "none", f, 5, -20)
    o += E(-20, 18, 14, 10, "none", INK, 8, 20) + E(-20, 18, 14, 10, "none", f, 5, 20)
    o += P("M-6 -4 L2 0 M-6 10 L0 6", "none", INK, 6) + P("M-6 -4 L2 0 M-6 10 L0 6", "none", f, 3)
    return G(o, x, y, s, rot)


def klebestift(x, y, s=1):
    o = R(-10, -30, 20, 56, "#ffffff", 4, INK, 2) + R(-10, -10, 20, 18, "#e2513b", 0, None) + R(-10, -30, 20, 56, "none", 4, INK, 2)
    o += R(-11, -46, 22, 18, "#e2513b", 4, INK, 2) + R(-8, 26, 16, 6, "#e2513b", 2, INK, 1.6)
    return G(o, x, y, s)


def lochzange(x, y, s=1):
    o = P("M0 0 L-40 60 L-30 64 L6 8Z", "#e2513b", INK, 2) + P("M8 4 L46 58 L36 64 L2 10Z", "#e2513b", INK, 2)
    o += P("M-2 2 L-10 -20 M10 2 L18 -20", "none", INK, 5) + P("M-2 2 L-10 -20 M10 2 L18 -20", "none", STAHL, 3)
    o += C_(4, -28, 14, STAHL, INK, 2) + "".join(C_(4 + 9 * math.cos(a), -28 + 9 * math.sin(a), 2.4, STAHL_D, None) for a in [k * math.pi / 3 for k in range(6)]) + C_(4, 4, 5, STAHL, INK, 1.6)
    return G(o, x, y, s)


def handhebelschere(x, y, s=1):
    o = R(0, 30, 120, 12, HOLZ, 2, INK, 2) + R(0, 26, 120, 4, STAHL, 0, INK, 1.4)
    o += L(4, 26, 112, -6, INK, 6) + L(4, 26, 112, -6, STAHL, 3) + R(108, -14, 26, 10, "#2b3d66", 4, INK, 1.6)
    o += C_(4, 26, 4, STAHL_D, INK, 1.4)
    return G(o, x, y, s)


def schneiden():
    o = schere(70, 70, .9, -10) + lab("Schere", 62, 118, 12)
    o += handhebelschere(160, 50, .9) + lab("Handhebelschere", 220, 110, 12)
    o += lochzange(60, 150, .55) + lab("Lochzange", 60, 196, 11)
    o += klebestift(160, 158, .7) + lab("Klebestift", 160, 196, 11)
    o += R(226, 136, 30, 40, "#ffffff", 4, INK, 2) + R(232, 124, 18, 14, "#2b3d66", 3, INK, 1.6) + lab("Leim", 241, 162, 10, "#2d6cdf") + lab("Weißleim", 241, 196, 11)
    return o


bild("schneiden", schneiden())


def kleisterpapier():
    o = R(20, 20, 170, 160, "#7fb6f0", 4, INK, 2.2)
    for i in range(9):
        y = 30 + i * 17
        o += P(f"M24 {y} " + " ".join(f"Q{24+j*20+10} {y + (10 if j % 2 else -10)} {24+j*20+20} {y}" for j in range(8)), "none", "#2d6cdf", 5, ' opacity=".7"')
    o += clip(R(20, 20, 170, 160, "#000", 4, None), "".join(C_(x, y, 9, "none", "#e2513b", 4, ' opacity=".6"') for x, y in [(60, 60), (130, 90), (90, 140), (160, 150), (40, 120)]))
    # Kamm
    k = R(0, 0, 70, 14, "#f6c445", 3, INK, 2) + "".join(R(3 + i * 7, 14, 4, 16, "#f6c445", 1, INK, 1.2) for i in range(9))
    o += G(k, 210, 40, 1, 12)
    o += G(R(-12, -30, 24, 46, "#f08a3c", 6, INK, 2) + E(0, 20, 14, 8, "#b23a27", INK, 2), 240, 140)
    o += lab("Kamm", 246, 32, 11) + lab("Schwamm", 240, 186, 11)
    return o


bild("kleisterpapier", kleisterpapier())


def schoepfen():
    o = P("M20 120 H280 L268 186 H32Z", "#cfe6f7", INK, 2.2) + P("M24 132 Q150 124 276 132 L268 186 H32Z", "#b5d3ea", None) + P("M20 120 H280 L268 186 H32Z", "none", INK, 2.2)
    o += "".join(P(f"M{x} {y} q4 -3 8 0", "none", "#8aa7bf", 1.4) for x, y in [(60, 150), (110, 160), (170, 148), (220, 166), (240, 146)])
    # Schöpfrahmen schräg herausgehoben
    rahmen = R(-60, -10, 120, 20, HOLZ, 3, INK, 2) + R(-52, -6, 104, 12, "#e8decb", 1, INK, 1.2)
    rahmen += "".join(L(-52 + i * 8, -6, -52 + i * 8, 6, "#8a96a3", .8) for i in range(14))
    rahmen += R(-60, -20, 120, 10, HOLZ_D, 3, INK, 2)
    o += G(rahmen, 150, 70, 1, 0)
    o += "".join(P(f"M{x} 82 q-2 8 0 14", "none", "#2d6cdf", 2) for x in (110, 150, 190))
    o += lab("Deckel", 236, 54, 11) + lab("Sieb", 236, 78, 11) + lab("Pulpe", 150, 178, 12, "#2b3d66")
    return o


bild("schoepfen", schoepfen())


def buchbinden():
    o = ""
    # aufgeklappte Mappe
    o += R(20, 40, 116, 130, "#7fb6f0", 3, INK, 2.2) + R(164, 40, 116, 130, "#7fb6f0", 3, INK, 2.2)
    o += clip(R(20, 40, 260, 130, "#000", 3, None), "".join(P(f"M{x} 40 q14 30 0 60 q-14 30 0 70", "none", "#2d6cdf", 4, ' opacity=".5"') for x in range(30, 290, 22)))
    o += R(120, 36, 60, 138, "#2b3d66", 3, INK, 2.2) + "".join(L(124, y, 176, y, "#3b4f80", 1) for y in range(42, 172, 6))
    o += L(136, 36, 136, 174, INK, 1.4, ' stroke-dasharray="4 3"') + L(164, 36, 164, 174, INK, 1.4, ' stroke-dasharray="4 3"')
    for x, y, r in [(20, 40, 0), (280, 40, 90), (280, 170, 180), (20, 170, 270)]:
        o += G(P("M0 0 L26 0 L0 26Z", "#2b3d66", INK, 2), x, y, 1, r)
    o += lab("Gelenk", 150, 194, 12) + lab("Leinenecke", 60, 28, 11) + pfeil(56, 32, 30, 46, INK, 1.6, 5)
    return o


bild("buchbinden", buchbinden())



# ================================================================== Textil
def gedreht(x1, y, x2, f, d=10, n=None, sw=2.2):
    """Gezwirnter Faden: schräge Wülste zwischen x1 und x2 auf Höhe y."""
    n = n or int((x2 - x1) / (d * .9))
    o = R(x1, y - d / 2, x2 - x1, d, f, d / 2, INK, sw)
    for k in range(n):
        xx = x1 + (k + .5) * (x2 - x1) / n
        o += P(f"M{xx-d*.35:.1f} {y-d/2+1} Q{xx+d*.1:.1f} {y} {xx+d*.35:.1f} {y+d/2-1}", "none", INK, 1.2, ' opacity=".55"')
    return o


def faden():
    o = gedreht(16, 60, 126, "#e2513b", 14)
    # aufgedröselt: drei Einzelfäden
    for k, dy in enumerate((-14, 0, 14)):
        o += P(f"M126 60 C150 {60+dy*.3} 160 {60+dy} 200 {60+dy*1.3}", "none", INK, 6) + P(f"M126 60 C150 {60+dy*.3} 160 {60+dy} 200 {60+dy*1.3}", "none", "#f08a7a", 3.6)
    # Fasern
    import random
    r = random.Random(3)
    for k in range(18):
        y0 = 60 + r.uniform(-22, 22)
        o += P(f"M206 {y0:.1f} q{r.uniform(18,30):.1f} {r.uniform(-8,8):.1f} {r.uniform(36,70):.1f} {r.uniform(-10,10):.1f}", "none", "#e2513b", 1.3)
    o += lab("Garn", 70, 100, 12) + lab("Einzelfäden", 166, 100, 12) + lab("Fasern", 248, 100, 12)
    # Gewebe unter der Lupe
    g = ""
    for k in range(7):
        g += R(-34 + k * 10, -36, 6, 72, "#7fb6f0", 1, INK, 1)
    for k in range(7):
        y = -34 + k * 10
        for j in range(7):
            if (j + k) % 2 == 0:
                g += R(-36 + j * 10, y, 12, 6, "#f6c445", 1, INK, 1)
    o += G(clip(C_(0, 0, 34, "#000", None), C_(0, 0, 34, "#ffffff", None) + g) + lupe(0, 0, .98, -35), 70, 146, .78)
    o += lab("Gewebe", 196, 142, 13, INK, "start") + lab("unter der Lupe:", 196, 160, 11, "#6b7280", "start", 700)
    o += lab("Kette und Schuss", 196, 176, 11, "#6b7280", "start", 700)
    return o


bild("faden", faden())


def schaf(x, y, s=1):
    o = ""
    for cx, cy in [(-22, -8), (-8, -16), (8, -16), (22, -8), (-16, 4), (0, 6), (16, 4), (-26, 2), (26, 2)]:
        o += C_(cx, cy, 12, "#ffffff", INK, 2)
    o += P("M-20 10 L-20 30 M-8 12 L-8 30 M10 12 L10 30 M20 10 L20 30", "none", INK, 4)
    o += E(36, -10, 11, 9, "#3a3a40", INK, 2) + E(30, -16, 5, 3, "#3a3a40", INK, 1.6, -30) + C_(40, -12, 1.6, "#ffffff", None)
    return G(o, x, y, s)


def baumwollpflanze(x, y, s=1):
    o = P("M0 40 V-20 M0 0 L-22 -18 M0 14 L22 -4", "none", "#2f7d4f", 3)
    for cx, cy in [(0, -26), (-24, -24), (24, -10)]:
        o += P(f"M{cx-9} {cy+6} L{cx} {cy+14} L{cx+9} {cy+6}", "#7a5232", INK, 1.6)
        for dx, dy in [(-6, 0), (6, 0), (0, -6), (0, 4)]:
            o += C_(cx + dx, cy + dy, 7, "#ffffff", INK, 1.6)
    return G(o, x, y, s)


def wolle_baumwolle():
    o = schaf(70, 80, 1.15) + lab("Wolle", 70, 136, 14) + lab("vom Schaf", 70, 154, 11, "#6b7280")
    o += baumwollpflanze(220, 74, 1.0) + lab("Baumwolle", 220, 136, 14) + lab("von der Pflanze", 220, 154, 11, "#6b7280")
    return o


bild("wolle-baumwolle", wolle_baumwolle())


def knoten():
    o = ""
    # Überhandknoten
    o += P("M14 70 C40 70 50 40 66 50 C80 60 60 84 50 70 C42 58 70 52 100 64", "none", INK, 7) + P("M14 70 C40 70 50 40 66 50 C80 60 60 84 50 70 C42 58 70 52 100 64", "none", "#f6c445", 4)
    o += lab("Überhandknoten", 58, 102, 11)
    # Kordel
    o += G(gedreht(0, 0, 90, "#2d6cdf", 12, 9), 112, 60) + lab("Kordel", 156, 104, 11)
    # Zopf
    farben = ["#e2513b", "#23935a", "#f6c445"]
    z = ""
    for k in range(7):
        y = 20 + k * 14
        f = farben[k % 3]
        if k % 2 == 0:
            z += P(f"M-10 {y} Q0 {y+4} 10 {y+12}", "none", INK, 9) + P(f"M-10 {y} Q0 {y+4} 10 {y+12}", "none", f, 6)
        else:
            z += P(f"M10 {y} Q0 {y+4} -10 {y+12}", "none", INK, 9) + P(f"M10 {y} Q0 {y+4} -10 {y+12}", "none", f, 6)
    o += G(z, 252, 10) + lab("Dreier-Zopf", 252, 140, 11)
    # Fadenlegen
    sp = "M0 0 " + " ".join(f"L{(1+k*.55)*math.cos(k*.45):.1f} {(1+k*.55)*math.sin(k*.45):.1f}" for k in range(38))
    o += R(40, 150, 150, 40, "#ffffff", 6, INK, 1.6)
    o += G(P(sp, "none", "#8b5cf6", 2.6), 72, 170) + G(P("M0 0 q8 -12 16 0 t16 0 t16 0 t16 0", "none", "#e2513b", 2.6), 104, 172)
    o += lab("Fadenlegen", 115, 144, 11)
    return o


bild("knoten", knoten())


def filzen():
    o = ""
    # Wollhaar mit Schuppen
    h = R(0, -10, 120, 20, "#f6e7c8", 10, INK, 2)
    for k in range(9):
        h += P(f"M{8+k*12} -9 Q{16+k*12} 0 {8+k*12} 9", "none", INK, 1.4)
    o += G(h, 20, 50) + lab("Wollhaar mit Schuppen", 80, 84, 11)
    # Hände reiben auf Wolle
    o += R(160, 34, 120, 52, "#e9d6f5", 6, INK, 2) + "".join(P(f"M{166+k*10} {44+(k%3)*12} q10 -6 20 0", "none", "#8b5cf6", 2.4) for k in range(10))
    o += pfeil(190, 24, 250, 24, "#2d6cdf", 2) + pfeil(250, 24, 190, 24, "#2d6cdf", 2)
    o += lab("Seife, warmes Wasser, reiben", 220, 104, 10.5)
    # Filzkugeln
    for x, f in [(70, "#e2513b"), (110, "#f6c445"), (150, "#23935a"), (190, "#2d6cdf"), (230, "#8b5cf6")]:
        o += C_(x, 152, 16, f, INK, 2) + P(f"M{x-8} {146} q5 -4 10 0", "none", "#ffffff", 2, ' opacity=".6"')
    o += lab("Filzkugeln", 150, 190, 11)
    return o


bild("filzen", filzen())


def stiche():
    o = ""
    reihen = [("Vorstich", "vor"), ("Steppstich", "stepp"), ("Überwendlich", "ueber"), ("Langettenstich", "lang"), ("Kreuzstich", "kreuz")]
    for i, (n, art) in enumerate(reihen):
        y = 24 + i * 36
        o += lab(n, 14, y + 6, 11.5, INK, "start")
        x0 = 118
        rot = "#e2513b"
        if art == "vor":
            o += "".join(L(x0 + k * 22, y, x0 + k * 22 + 12, y, rot, 3) for k in range(8))
        elif art == "stepp":
            o += L(x0, y, x0 + 166, y, rot, 3) + "".join(C_(x0 + k * 12, y, 1.4, INK, None) for k in range(15))
        elif art == "ueber":
            o += L(x0, y + 10, x0 + 170, y + 10, INK, 1.6)
            o += "".join(P(f"M{x0+k*16} {y+10} L{x0+k*16+8} {y-6}", "none", rot, 3) for k in range(11))
        elif art == "lang":
            o += L(x0, y + 10, x0 + 170, y + 10, INK, 1.6)
            o += "".join(L(x0 + k * 16, y - 6, x0 + k * 16, y + 10, rot, 3) for k in range(11)) + L(x0, y + 9, x0 + 160, y + 9, rot, 2.4)
        else:
            for k in range(8):
                xx = x0 + k * 20
                o += L(xx, y - 6, xx + 12, y + 6, rot, 3) + L(xx + 12, y - 6, xx, y + 6, rot, 3)
    return o


bild("stiche", stiche())


def knopf():
    o = C_(80, 96, 40, "#2d6cdf", INK, 2.6) + C_(80, 96, 32, "none", "#1b4aa3", 2)
    for dx, dy in [(-10, -10), (10, -10), (-10, 10), (10, 10)]:
        o += C_(80 + dx, 96 + dy, 4.5, "#ffffff", INK, 1.6)
    o += L(70, 86, 90, 106, "#f6c445", 3) + L(90, 86, 70, 106, "#f6c445", 3)
    o += lab("Knopf mit Kreuzstich", 80, 160, 11.5)
    # Applikation
    o += R(160, 40, 120, 110, "#bfe8cf", 6, INK, 2)
    herz = "M0 10 C-30 -14 -14 -34 0 -18 C14 -34 30 -14 0 10Z"
    o += G(P(herz, "#e2513b", INK, 2), 220, 104, 1.2)
    o += G("".join(L(math.cos(a) * 22, math.sin(a) * 22 - 8, math.cos(a) * 30, math.sin(a) * 30 - 8, "#ffffff", 0) for a in []), 220, 100)
    o += G(P(herz, "none", "#ffffff", 1.6, ' stroke-dasharray="3 3"'), 220, 104, 1.05)
    o += lab("Applikation", 220, 170, 11.5)
    return o


bild("knopf", knopf())


def weben():
    o = R(40, 16, 220, 170, HOLZ, 6, INK, 2.2) + R(56, 32, 188, 138, "#fbf6ef", 2, INK, 1.6)
    n = 13
    xs = [64 + k * 14.5 for k in range(n)]
    for x in xs:
        o += L(x, 26, x, 176, "#8a96a3", 2)
        o += P(f"M{x-3} 26 L{x} 20 L{x+3} 26Z", INK, None) + P(f"M{x-3} 176 L{x} 182 L{x+3} 176Z", INK, None)
    farben = ["#e2513b", "#e2513b", "#f6c445", "#f6c445", "#2d6cdf", "#2d6cdf", "#23935a"]
    for r_, f in enumerate(farben):
        y = 160 - r_ * 9
        for k, x in enumerate(xs):
            if (k + r_) % 2 == 0:
                o += R(x - 7, y - 3.5, 14, 7, f, 3, INK, 1)
    # aktueller Schuss mit Nadel
    y = 160 - 7 * 9
    o += P(f"M58 {y} " + " ".join(f"Q{x+3.6} {y + (4 if k%2 else -4)} {x+7.2} {y}" for k, x in enumerate(xs[:8])), "none", "#8b5cf6", 3)
    o += G(R(0, -3, 40, 6, STAHL, 3, INK, 1.4) + E(32, 0, 4, 1.4, "#ffffff", INK, 1), xs[7] + 6, y)
    o += lab("Kette", 276, 60, 11) + L(250, 56, 262, 56, INK, 1)
    o += lab("Schuss", 278, 118, 11)
    return o


bild("weben", weben())



# ================================================================== Holz
def stamm(x, y, l=80, r=14, rinde=True):
    o = R(x, y - r, l, 2 * r, "#a8743f" if rinde else HOLZ, r * .3, INK, 2)
    o += E(x + l, y, r * .45, r, HOLZ_H, INK, 2) + E(x + l, y, r * .25, r * .6, "none", HOLZ_D, 1.2) + C_(x + l, y, 1.6, HOLZ_D, None)
    return o


def baum_brett():
    o = ""
    st = [
        (tanne(0, 26, .5), "Wald"),
        (stamm(-34, 10, 56, 12) + stamm(-30, -16, 56, 12), "Fällen"),
        (R(-30, -20, 60, 40, "#e9d6bd", 4, INK, 2) + C_(0, 0, 14, STAHL, INK, 2) + "".join(L(math.cos(a) * 14, math.sin(a) * 14, math.cos(a) * 18, math.sin(a) * 18, INK, 2) for a in [k * math.pi / 8 for k in range(16)]), "Sägewerk"),
        ("".join(P(f"M-30 {y} h50 l10 -6 h-50z", HOLZ_H, INK, 1.6) + R(-30, y, 50, 6, HOLZ, 0, INK, 1.6) for y in (14, 2, -10, -22)), "Trocknen"),
        (brett(-34, -10, 68, 16), "Brett"),
    ]
    pos = [(46, 56), (150, 56), (254, 56), (98, 146), (210, 146)]
    for (g, t), (x, y) in zip(st, pos):
        o += G(g, x, y) + lab(t, x, y + (50 if t == "Wald" else 42), 11)
    for x1, y1, x2, y2 in [(86, 56, 106, 56), (190, 56, 210, 56), (240, 96, 140, 132), (140, 146, 166, 146)]:
        o += pfeil(x1, y1, x2, y2, "#b3652a", 2, 6)
    return o


bild("baum-brett", baum_brett())


def holzwerkstoffe():
    o = ""
    # Vollholz mit Maserung
    o += brett(14, 50, 60, 70) + lab("Vollholz", 44, 146, 11)
    # Sperrholz: Kante mit Lagen
    sp = ""
    for k in range(5):
        f = HOLZ_H if k % 2 == 0 else "#c48a4e"
        sp += R(0, k * 12, 60, 12, f, 0, INK, 1.4)
        if k % 2 == 0:
            sp += "".join(L(4 + j * 7, k * 12 + 3, 4 + j * 7 + 4, k * 12 + 3, HOLZ_D, 1) for j in range(8))
        else:
            sp += "".join(C_(5 + j * 7, k * 12 + 6, 1.4, HOLZ_D, None) for j in range(8))
    o += G(sp, 86, 56) + lab("Sperrholz", 116, 146, 11)
    # Spanplatte
    import random
    r = random.Random(7)
    spa = R(0, 0, 60, 60, "#d9b98a", 2, INK, 2)
    for k in range(60):
        x, y = r.uniform(4, 52), r.uniform(4, 52)
        spa += R(x, y, r.uniform(3, 8), r.uniform(1.5, 3), r.choice(["#b88a52", "#e8cfa0", "#a8743f"]), .5, None)
    o += G(spa, 158, 56) + lab("Spanplatte", 188, 146, 11)
    # Faserplatte
    o += R(230, 56, 60, 60, "#9b6e45", 2, INK, 2) + R(230, 56, 60, 8, "#b58458", 2, None) + lab("Faserplatte", 260, 146, 11)
    return o


bild("holzwerkstoffe", holzwerkstoffe())


def saegelade(x, y, s=1):
    o = R(0, 20, 120, 14, HOLZ_D, 2, INK, 2) + R(0, 0, 120, 20, HOLZ, 2, INK, 2) + R(0, -14, 120, 14, HOLZ_D, 2, INK, 2)
    o += R(56, -14, 6, 34, "#ffffff", 0, INK, 1.2) + R(56, 0, 6, 20, "#ffffff", 0, None)
    return G(o, x, y, s)


def saegen():
    o = saegelade(20, 86, 1) + brett(10, 76, 140, 10)
    o += feinsaege(110, 52, .62, 0)
    o += lab("Feinsäge mit Sägelade", 80, 140, 11) + lab("arbeitet auf Stoß", 80, 156, 10.5, "#6b7280", "middle", 700)
    o += pfeil(100, 26, 56, 26, "#23935a", 2.2)
    # Laubsäge mit Tischchen
    o += P("M180 120 H290 V134 H180Z", HOLZ, INK, 2) + P("M226 120 L236 104 L246 120Z", "#ffffff", INK, 1.6)
    o += P("M196 110 H270 V120 H196Z", HOLZ_H, INK, 1.6)
    o += laubsaege(236, 112, .55)
    o += lab("Laubsäge", 236, 156, 11) + lab("arbeitet auf Zug", 236, 172, 10.5, "#6b7280", "middle", 700)
    o += pfeil(286, 40, 286, 84, "#23935a", 2.2)
    return o


bild("saegen", saegen())


def feilen():
    rasp = R(0, -8, 110, 16, STAHL, 4, INK, 2) + "".join(C_(6 + k * 6, -3 + (k % 2) * 6, 1.3, STAHL_D, None) for k in range(17))
    rasp += R(110, -6, 46, 12, HOLZ, 5, INK, 2)
    feile = R(0, -8, 110, 16, STAHL, 4, INK, 2) + "".join(L(4 + k * 4, -8, 8 + k * 4, 8, STAHL_D, .8) for k in range(26))
    feile += R(110, -6, 46, 12, "#e2513b", 5, INK, 2)
    o = G(rasp, 30, 40) + lab("Raspel – grob", 110, 66, 11)
    o += G(feile, 30, 96) + lab("Feile – fein", 110, 122, 11)
    o += R(206, 136, 70, 30, "#f2d38a", 4, INK, 2) + R(214, 124, 54, 14, HOLZ, 3, INK, 2)
    o += lab("Schleifklotz", 240, 186, 11)
    for k, (n, g) in enumerate([("80", 4), ("120", 2.6), ("240", 1.4)]):
        x = 30 + k * 52
        o += R(x, 146, 44, 30, "#f2d38a", 2, INK, 1.6) + "".join(C_(x + 4 + (j * 7) % 38, 150 + (j * 5) % 24, g / 2, "#b88a52", None) for j in range(14)) + lab(n, x + 22, 194, 11)
    return o


bild("feilen", feilen())


def drillbohrer(x, y, s=1):
    o = R(-5, -70, 10, 18, HOLZ, 4, INK, 2) + P("M-3 -52 L3 -52 L3 30 L-3 30Z", STAHL, INK, 1.6)
    o += "".join(L(-3, -48 + k * 6, 3, -44 + k * 6, INK, 1) for k in range(13))
    o += R(-9, -10, 18, 12, HOLZ, 4, INK, 2) + R(-4, 30, 8, 10, STAHL_D, 2, INK, 1.4) + L(0, 40, 0, 58, INK, 2)
    return G(o, x, y, s)


def zwinge(x, y, s=1):
    o = P("M0 0 V-60 H50 V-50 H10 V0Z", STAHL, INK, 2) + R(40, -40, 10, 40, STAHL_D, 0, INK, 1.6) + R(38, 0, 14, 22, "#e2513b", 4, INK, 2)
    return G(o, x, y, s)


def bohren():
    o = drillbohrer(40, 96, .9) + brett(14, 150, 52, 12) + lab("Drillbohrer", 40, 186, 11)
    o += hammer(118, 70, .7, 20) + L(126, 112, 126, 140, STAHL_D, 3) + P("M118 112 H134", "none", INK, 4) + brett(94, 140, 64, 14) + lab("Nageln", 126, 186, 11)
    o += P("M196 82 h20 l-4 8 v40 l-6 8 l-6 -8 v-40z", STAHL, INK, 1.8) + "".join(L(200, 96 + k * 8, 212, 100 + k * 8, INK, 1.2) for k in range(5)) + L(200, 82, 212, 82, INK, 1) + L(206, 76, 206, 88, INK, 2)
    o += lab("Schrauben", 206, 186, 11)
    o += zwinge(250, 150, .8) + brett(244, 112, 44, 8) + brett(244, 120, 44, 8) + lab("Leimen", 266, 186, 11)
    return o


bild("bohren", bohren())


def dose(x, y, f, label, s=1):
    o = R(-22, -30, 44, 54, f, 4, INK, 2) + E(0, -30, 22, 6, STAHL, INK, 2) + R(-16, -14, 32, 22, "#ffffff", 2, INK, 1.4)
    o += lab(label, 0, 1, 8, INK)
    return G(o, x, y, s)


def oberflaechen():
    o = ""
    felder = [("unbehandelt", "#e3c49a", None), ("geölt", "#cf9a5a", "Öl"), ("gewachst", "#e0b072", "Wachs"), ("lasiert", "#8fb68a", "Lasur"), ("lackiert", "#c55b45", "Lack")]
    for k, (t, f, d) in enumerate(felder):
        x = 12 + k * 56
        o += R(x, 120, 54, 46, f, 0, INK, 1.6)
        o += "".join(P(f"M{x+3} {126+j*9} q14 -3 26 0 t24 0", "none", "#00000030", 1.2) for j in range(5))
        if t in ("gewachst", "lackiert"):
            o += P(f"M{x+6} {124} l14 0", "none", "#ffffff", 3, ' opacity=".6"')
        o += lab(t, x + 27, 182, 10)
        if d:
            o += dose(x + 27, 70, ["#f6c445", "#f6c445", "#23935a", "#e2513b"][k - 1], d, .85)
    # Wassertropfen auf lackiert
    o += P("M249 128 q5 6 0 10 q-5 -4 0 -10z", "#7fb6f0", INK, 1.2) + E(35, 156, 10, 3, "#5d8fbd", None, extra=' opacity=".6"')
    return o


bild("oberflaechen", oberflaechen())



# ================================================================== Modelle
LOCH = "#f4f1ea"


def streifen(x1, y1, x2, y2, f="#e2513b", b=12, loecher=True):
    """Lochstreifen aus dem Modellbaukasten zwischen zwei Punkten."""
    l = math.hypot(x2 - x1, y2 - y1)
    a = math.degrees(math.atan2(y2 - y1, x2 - x1))
    o = R(-b / 2, -b / 2, l + b, b, f, b / 2, INK, 2)
    if loecher:
        n = max(1, int(l // 12))
        o += "".join(C_(k * l / n, 0, 2.2, LOCH, INK, 1) for k in range(n + 1))
    return G(o, x1, y1, 1, a)


def schraube(x, y, r=4):
    return C_(x, y, r, STAHL, INK, 1.6) + L(x - r * .6, y, x + r * .6, y, INK, 1.4)


def konstruktion():
    o = ""
    # Viereck ohne Strebe (verschoben)
    o += streifen(20, 150, 90, 150) + streifen(20, 150, 40, 80) + streifen(90, 150, 110, 80) + streifen(40, 80, 110, 80)
    o += "".join(schraube(x, y) for x, y in [(20, 150), (90, 150), (40, 80), (110, 80)])
    o += lab("wackelt", 64, 180, 12, "#e2513b")
    # Viereck mit Strebe
    o += streifen(160, 150, 230, 150, "#2d6cdf") + streifen(160, 150, 160, 80, "#2d6cdf") + streifen(230, 150, 230, 80, "#2d6cdf") + streifen(160, 80, 230, 80, "#2d6cdf")
    o += streifen(160, 150, 230, 80, "#f6c445")
    o += "".join(schraube(x, y) for x, y in [(160, 150), (230, 150), (160, 80), (230, 80)])
    o += lab("stabil mit Strebe", 196, 180, 12, "#23935a")
    o += lab("Strebe", 250, 116, 11, "#b37f00", "start") 
    return o


bild("konstruktion", konstruktion())


def mutter(x, y, w=26, h=14, f=STAHL):
    return R(x - w / 2, y - h / 2, w, h, f, 2, INK, 2) + L(x - w / 6, y - h / 2, x - w / 6, y + h / 2, STAHL_D, 1.2) + L(x + w / 6, y - h / 2, x + w / 6, y + h / 2, STAHL_D, 1.2)


def kontern():
    o = ""
    # Schraubenkopf und Schaft
    o += R(40, 70, 14, 50, STAHL, 3, INK, 2) + R(54, 89, 150, 12, STAHL_H, 1, INK, 1.6)
    o += "".join(L(60 + k * 6, 89, 64 + k * 6, 101, STAHL_D, 1) for k in range(24))
    # zwei Bauteile (Lochstreifen) als Gelenk
    o += R(72, 60, 12, 70, "#e2513b", 4, INK, 2) + R(86, 60, 12, 70, "#2d6cdf", 4, INK, 2)
    # Mutter und Kontermutter
    o += G(mutter(0, 0, 14, 40), 112, 95) + G(mutter(0, 0, 14, 40, "#f6c445"), 130, 95)
    o += lab("1. Mutter", 112, 150, 11) + lab("2. Kontermutter", 160, 172, 11, "#b37f00")
    o += L(112, 118, 112, 138, INK, 1) + L(130, 118, 150, 160, INK, 1)
    o += pfeil(92, 62, 106, 62, INK, 2, 6) + pfeil(152, 62, 138, 62, INK, 2, 6) + lab("gegeneinander fest", 122, 44, 11)
    o += lab("Gelenk bleibt beweglich", 80, 194, 10.5, "#6b7280", "middle", 700)
    return o


bild("kontern", kontern())


def rad(x, y, r=14):
    return C_(x, y, r, "#2b3d66", INK, 2) + C_(x, y, r * .5, STAHL, INK, 1.6) + C_(x, y, 2, INK, None)


def fahrzeug():
    o = ""
    # Draufsicht: Rahmen, Hinterachse starr, Vorderachse drehbar
    o += R(70, 60, 150, 80, "none", 0, None)
    o += streifen(80, 70, 200, 70, "#e2513b") + streifen(80, 130, 200, 130, "#e2513b") + streifen(80, 70, 80, 130, "#e2513b") + streifen(200, 70, 200, 130, "#e2513b")
    o += streifen(80, 130, 200, 70, "#f6c445")
    # Hinterachse
    o += L(80, 46, 80, 154, STAHL_D, 4) + G(R(-6, -16, 12, 32, "#2b3d66", 4, INK, 2), 80, 40) + G(R(-6, -16, 12, 32, "#2b3d66", 4, INK, 2), 80, 160)
    # Vorderachse gedreht
    va = L(0, -54, 0, 54, STAHL_D, 4) + streifen(0, -40, 0, 40, "#2d6cdf") + G(R(-6, -16, 12, 32, "#2b3d66", 4, INK, 2), 0, -60) + G(R(-6, -16, 12, 32, "#2b3d66", 4, INK, 2), 0, 60)
    va += L(0, 0, 54, 0, "#9aa3ad", 4) + C_(56, 0, 6, "#f6c445", INK, 1.6)
    o += G(va, 230, 100, 1, 18)
    o += C_(230, 100, 6, STAHL, INK, 2) + C_(230, 100, 12, "none", "#e2513b", 1.6, ' stroke-dasharray="3 3"')
    o += lab("Drehgelenk", 230, 192, 11) + lab("Deichsel", 280, 160, 10, INK, "end")
    o += lab("starre Achse", 80, 192, 11)
    return o


bild("fahrzeug", fahrzeug())


def rad_geschichte():
    o = ""
    # Rundhölzer
    o += R(14, 70, 70, 20, "#c98a4a", 3, INK, 2) + "".join(stamm(10 + k * 26, 106, 2, 9) for k in range(3)) + lab("Rundhölzer", 48, 150, 11)
    # Scheibenrad
    o += C_(150, 96, 30, HOLZ, INK, 2.4) + L(124, 96, 176, 96, HOLZ_D, 2) + L(130, 82, 170, 82, HOLZ_D, 1.4) + L(130, 110, 170, 110, HOLZ_D, 1.4) + C_(150, 96, 6, HOLZ_D, INK, 1.6)
    o += lab("Scheibenrad", 150, 150, 11)
    # Speichenrad
    o += C_(250, 96, 30, "none", INK, 7) + C_(250, 96, 30, "none", "#a8743f", 4)
    o += "".join(L(250, 96, 250 + 28 * math.cos(a), 96 + 28 * math.sin(a), "#a8743f", 3) for a in [k * math.pi / 4 for k in range(8)]) + C_(250, 96, 7, HOLZ_D, INK, 1.6)
    o += lab("Speichenrad", 250, 150, 11)
    o += pfeil(92, 96, 114, 96, "#b3652a", 2) + pfeil(186, 96, 214, 96, "#b3652a", 2)
    o += lab("vor ca. 5500 Jahren", 150, 168, 10, "#6b7280", "middle", 700)
    return o


bild("rad-geschichte", rad_geschichte())


def kran():
    o = R(0, 186, 300, 14, "#c9c3b8", 0, None)
    # Fundament und Turm
    o += R(96, 170, 60, 16, "#9aa3ad", 2, INK, 2)
    o += streifen(112, 170, 112, 40, "#f6c445", 10, False) + streifen(140, 170, 140, 40, "#f6c445", 10, False)
    for y in range(160, 44, -24):
        o += streifen(112, y, 140, y - 24, "#f6c445", 6, False)
    # Ausleger
    o += streifen(60, 40, 280, 40, "#f6c445", 10, False) + streifen(126, 22, 270, 40, "#f6c445", 5, False) + streifen(126, 22, 70, 40, "#f6c445", 5, False)
    o += R(120, 10, 12, 20, "#f6c445", 2, INK, 1.8)
    # Gegengewicht
    o += R(52, 44, 40, 26, "#6b7280", 3, INK, 2)
    # Laufkatze, Seil, Haken, Last
    o += R(222, 42, 22, 10, "#2b3d66", 2, INK, 1.6) + L(233, 52, 233, 128, INK, 1.6) + P("M228 128 q5 10 10 0", "none", INK, 2.4)
    o += R(214, 134, 38, 26, HOLZ, 2, INK, 2)
    # Fahrerkabine
    o += R(142, 46, 20, 16, "#7fb6f0", 2, INK, 1.8)
    labels = [("Gegengewicht", 64, 86, "middle"), ("Ausleger", 192, 64, "middle"), ("Laufkatze", 292, 66, "end"), ("Turm", 150, 120, "start"), ("Last", 233, 176, "middle")]
    for t, x, y, an in labels:
        o += lab(t, x, y, 10.5, INK, an)
    return o


bild("kran", kran())


def sperrklinke():
    o = ""
    # Sperrrad
    n = 12
    pts = []
    for k in range(n):
        a1 = 2 * math.pi * k / n
        a2 = 2 * math.pi * (k + .75) / n
        pts.append(f"{100 + 44*math.cos(a1):.1f} {100 + 44*math.sin(a1):.1f}")
        pts.append(f"{100 + 34*math.cos(a2):.1f} {100 + 34*math.sin(a2):.1f}")
        pts.append(f"{100 + 34*math.cos(2*math.pi*(k+1)/n):.1f} {100 + 34*math.sin(2*math.pi*(k+1)/n):.1f}")
    o += P("M" + " L".join(pts) + "Z", STAHL, INK, 2) + C_(100, 100, 8, STAHL_D, INK, 2)
    # Klinke
    o += L(108, 100, 200, 100, STAHL_D, 4)
    o += P("M162 40 L130 72 L124 66 L156 34Z", "#e2513b", INK, 2) + C_(159, 37, 5, STAHL_D, INK, 1.6)
    o += P("M168 40 q14 12 6 26", "none", INK, 1.6, ' stroke-dasharray="3 3"')
    # Trommel mit Seil und Kurbel
    o += R(200, 86, 70, 28, HOLZ, 4, INK, 2) + "".join(L(206 + k * 8, 86, 202 + k * 8, 114, "#8a5a2c", 2) for k in range(8))
    o += L(236, 114, 236, 170, INK, 1.6) + R(222, 170, 28, 20, "#6b7280", 2, INK, 1.8)
    o += pfeil(60, 160, 40, 130, "#23935a", 2.2) + lab("heben", 26, 180, 11, "#23935a")
    o += lab("Sperrrad", 100, 168, 11) + lab("Sperrklinke", 196, 24, 11)
    return o


bild("sperrklinke", sperrklinke())


# ================================================================== Strom
def sz_batterie(x, y):
    return L(x - 18, y, x - 4, y, INK, 2) + L(x - 4, y - 14, x - 4, y + 14, INK, 2) + L(x + 4, y - 8, x + 4, y + 8, INK, 5) + L(x + 4, y, x + 18, y, INK, 2) + lab("+", x - 12, y - 10, 11) + lab("−", x + 13, y - 10, 11)


def sz_lampe(x, y, r=12):
    d = r * .7
    return C_(x, y, r, "#ffffff", INK, 2) + L(x - d, y - d, x + d, y + d, INK, 2) + L(x - d, y + d, x + d, y - d, INK, 2)


def sz_schalter(x, y):
    return C_(x - 14, y, 2.4, INK, None) + C_(x + 14, y, 2.4, INK, None) + L(x - 14, y, x + 12, y - 12, INK, 2)


def sz_motor(x, y, r=12):
    return C_(x, y, r, "#ffffff", INK, 2) + lab("M", x, y + 5, 13)


def sz_led(x, y):
    return P(f"M{x-8} {y-9} L{x+8} {y} L{x-8} {y+9}Z", "#ffffff", INK, 2) + L(x + 8, y - 9, x + 8, y + 9, INK, 2) + pfeil(x + 2, y - 12, x + 10, y - 20, INK, 1.4, 5) + pfeil(x + 8, y - 8, x + 16, y - 16, INK, 1.4, 5)


def schaltzeichen():
    o = ""
    felder = [("Batterie", lambda x, y: sz_batterie(x, y)), ("Leitung", lambda x, y: L(x - 20, y, x + 20, y, INK, 2)),
              ("Schalter", lambda x, y: L(x - 22, y, x - 14, y, INK, 2) + L(x + 14, y, x + 22, y, INK, 2) + sz_schalter(x, y)),
              ("Lampe", lambda x, y: L(x - 24, y, x - 12, y, INK, 2) + L(x + 12, y, x + 24, y, INK, 2) + sz_lampe(x, y)),
              ("LED", lambda x, y: L(x - 22, y, x - 8, y, INK, 2) + L(x + 8, y, x + 22, y, INK, 2) + sz_led(x, y)),
              ("Motor", lambda x, y: L(x - 24, y, x - 12, y, INK, 2) + L(x + 12, y, x + 24, y, INK, 2) + sz_motor(x, y))]
    for k, (t, f) in enumerate(felder):
        x, y = 54 + (k % 3) * 96, 60 + (k // 3) * 82
        o += R(x - 44, y - 34, 88, 72, "#ffffff", 10, INK, 1.6) + f(x, y) + lab(t, x, y + 30, 11.5)
    return o


bild("schaltzeichen", schaltzeichen())


def reihe_parallel():
    o = ""
    # Reihenschaltung
    o += P("M30 60 H120 V150 H30Z", "none", INK, 2) + R(18, 90, 24, 30, "#ffffff", 0, None) + G(sz_batterie(0, 0), 30, 105, 1, 90)
    o += C_(66, 60, 14, "#ffe27a", None, ' opacity=".35"') + C_(100, 60, 14, "#ffe27a", None, ' opacity=".35"')
    o += R(54, 48, 60, 24, "#ffffff", 0, None, extra=' opacity="0"') + sz_lampe(66, 60, 10) + sz_lampe(100, 60, 10)
    o += lab("Reihenschaltung", 75, 178, 12)
    # Parallelschaltung
    o += P("M170 60 H270 V150 H170Z", "none", INK, 2) + L(220, 60, 220, 150, INK, 2)
    o += R(158, 90, 24, 30, "#ffffff", 0, None) + G(sz_batterie(0, 0), 170, 105, 1, 90)
    for x in (220, 270):
        o += C_(x, 105, 20, "#ffe27a", None, ' opacity=".6"') + sz_lampe(x, 105, 10)
    o += lab("Parallelschaltung", 220, 178, 12)
    return o


bild("reihe-parallel", reihe_parallel())


def kraftwerk():
    o = R(0, 150, 300, 50, "#bfe8cf", 0, None) + L(0, 150, 300, 150, INK, 2)
    # Kraftwerke: Windrad, Solar
    o += windrad(28, 150, .45, 140)
    o += G(P("M-22 0 L-14 -16 H22 L14 0Z", "#2b3d66", INK, 1.8) + L(-12, -8, 18, -8, "#7fb6f0", 1.2) + L(-4, -16, -10, 0, "#7fb6f0", 1.2) + L(6, -16, 0, 0, "#7fb6f0", 1.2) + L(0, 0, 0, 8, INK, 2), 64, 142)
    # Umspannwerk
    um = R(-18, -26, 36, 26, "#c9c3b8", 2, INK, 1.8) + P("M-10 -26 v-8 M0 -26 v-12 M10 -26 v-8", "none", INK, 2)
    o += G(um, 104, 150)
    # Strommasten mit Leitung
    def mast(x):
        return P(f"M{x-10} 150 L{x} 76 L{x+10} 150 M{x-7} 126 L{x+7} 126 M{x-4} 100 L{x+4} 100 M{x-16} 86 H{x+16}", "none", INK, 2)
    o += mast(150) + mast(200)
    o += P("M114 122 Q132 96 134 86 Q175 98 184 86 Q226 98 236 120", "none", INK, 1.4)
    # Trafostation und Haus
    o += R(226, 124, 20, 26, "#9aa3ad", 2, INK, 1.8) + P("M232 132 l4 -4 l-2 6 l4 -4", "none", "#f6c445", 1.6)
    o += R(256, 112, 36, 38, "#f6dccf", 2, INK, 2) + P("M252 114 L274 92 L296 114Z", "#e2513b", INK, 2) + R(268, 128, 12, 22, "#2d6cdf", 1, INK, 1.6) + R(260, 118, 8, 8, "#fff3b0", 1, INK, 1.2)
    o += L(246, 132, 256, 132, INK, 1.4)
    for t, x in [("Kraftwerk", 46), ("Umspann-", 104), ("Leitungen", 176), ("Trafo", 236), ("Haus", 274)]:
        o += lab(t, x, 172, 10.5)
    o += lab("werk", 104, 186, 10.5)
    return o


bild("kraftwerk", kraftwerk())


def scheibe(x, y, r, f):
    return C_(x, y, r, f, INK, 2) + C_(x, y, r - 5, "none", "#00000030", 1.4) + C_(x, y, 3, INK, None)


def riemengetriebe():
    o = ""
    # offen
    o += L(50, 40, 130, 26, INK, 2.4) + L(50, 80, 130, 94, INK, 2.4)
    o += scheibe(50, 60, 20, "#f6c445") + scheibe(130, 60, 34, "#7fb6f0")
    o += P("M38 34 a20 20 0 0 1 24 -2", "none", "#e2513b", 2) + P("M118 18 a34 34 0 0 1 24 0", "none", "#e2513b", 2)
    o += pfeil(60, 33, 64, 36, "#e2513b", 2, 6) + pfeil(140, 18, 146, 22, "#e2513b", 2, 6)
    o += lab("offen: gleiche Richtung", 90, 120, 11)
    # gekreuzt
    o += L(196, 40, 262, 94, INK, 2.4) + L(196, 80, 262, 26, INK, 2.4)
    o += scheibe(196, 60, 20, "#f6c445") + scheibe(262, 60, 34, "#7fb6f0")
    o += P("M184 34 a20 20 0 0 1 24 -2", "none", "#e2513b", 2) + pfeil(206, 33, 210, 36, "#e2513b", 2, 6)
    o += P("M274 18 a34 34 0 0 0 -24 0", "none", "#e2513b", 2) + pfeil(256, 18, 250, 22, "#e2513b", 2, 6)
    o += lab("gekreuzt: Gegenrichtung", 226, 120, 11)
    o += lab("klein treibt groß an: langsamer", 150, 160, 12, "#2d6cdf")
    o += lab("Antrieb (Motor)", 50, 186, 10, "#6b7280", "middle", 700) + lab("Abtrieb", 130, 186, 10, "#6b7280", "middle", 700)
    return o


bild("riemengetriebe", riemengetriebe())


def motor(x, y, s=1):
    o = R(-24, -16, 40, 32, "#9aa3ad", 6, INK, 2) + R(16, -4, 14, 8, STAHL, 1, INK, 1.6) + R(-28, -10, 6, 20, "#e2513b", 2, INK, 1.4)
    return G(o, x, y, s)


def antrieb():
    o = ""
    # direkt: Motor mit Propeller
    o += motor(60, 80) + L(90, 80, 104, 80, STAHL, 3)
    o += G(E(0, -20, 8, 20, "#7fb6f0", INK, 2) + E(0, 20, 8, 20, "#7fb6f0", INK, 2) + C_(0, 0, 4, INK, None), 106, 80)
    o += lab("direkter Antrieb", 76, 140, 12) + lab("z. B. Ventilator", 76, 156, 10.5, "#6b7280", "middle", 700)
    # indirekt: Motor, Riemen, Abtriebsscheibe mit Schleifscheibe
    o += motor(190, 112, .8) + scheibe(222, 112, 8, "#f6c445") + scheibe(262, 60, 22, "#7fb6f0")
    o += L(222, 104, 262, 38, INK, 2) + L(222, 120, 262, 82, INK, 2)
    o += lab("indirekter Antrieb", 226, 150, 12) + lab("mit Riemengetriebe", 226, 166, 10.5, "#6b7280", "middle", 700)
    return o


bild("antrieb", antrieb())


# ================================================================== Programmieren
def roboterspiel():
    o = ""
    n, k = 5, 30
    ox, oy = 16, 20
    for i in range(n):
        for j in range(n):
            o += R(ox + i * k, oy + j * k, k, k, "#ffffff" if (i + j) % 2 else "#f3ede3", 0, "#c9c3b8", 1)
    # Weg
    weg = [(0, 4), (0, 3), (0, 2), (1, 2), (2, 2), (2, 1)]
    pts = " L".join(f"{ox + a*k + k/2} {oy + b*k + k/2}" for a, b in weg)
    o += P("M" + pts, "none", "#2d6cdf", 3, ' stroke-dasharray="6 4"')
    # Roboter
    rb = R(-10, -10, 20, 20, "#f6c445", 5, INK, 2) + C_(-4, -3, 2, INK, None) + C_(4, -3, 2, INK, None) + P("M-6 -10 L0 -16 L6 -10", "none", INK, 2)
    o += G(rb, ox + k / 2, oy + 4 * k + k / 2)
    o += stern(ox + 2 * k + k / 2, oy + k + k / 2, 10)
    # Programm
    befehle = ["↑", "↑", "↻", "↑", "↑", "↺", "↑"]
    for i, b in enumerate(befehle):
        x = 196 + (i % 3) * 32
        y = 40 + (i // 3) * 40
        o += R(x - 13, y - 14, 26, 28, "#2d6cdf" if b == "↑" else "#e2513b", 6, INK, 1.8)
        if b == "↑":
            o += pfeil(x, y + 8, x, y - 8, "#ffffff", 2.6, 7)
        else:
            sg = 1 if b == "↻" else -1
            o += P(f"M{x-6*sg} {y+6} A7 7 0 1 {1 if sg > 0 else 0} {x+6*sg} {y-2}", "none", "#ffffff", 2.4) + P(f"M{x+6*sg} {y-8} L{x+6*sg} {y-2} L{x+sg*0} {y-2}", "none", "#ffffff", 2.4)
    o += lab("Programm", 228, 160, 12)
    return o


bild("roboterspiel", roboterspiel())


def eva():
    o = ""
    for k, (t, f, b) in enumerate([("Eingabe", "#7fb6f0", "Taste"), ("Verarbeitung", "#f6c445", "Programm"), ("Ausgabe", "#8fd09f", "Lampe")]):
        x = 52 + k * 98
        o += R(x - 42, 26, 84, 54, f, 10, INK, 2) + lab(t, x, 50, 12) + lab(b, x, 68, 10.5, INK, "middle", 700)
        if k < 2:
            o += pfeil(x + 44, 53, x + 54, 53, INK, 2, 6)
    # Flussdiagramm
    o += R(110, 96, 80, 20, "#ffffff", 10, INK, 1.8) + lab("Start", 150, 110, 10)
    o += L(150, 116, 150, 124, INK, 1.6)
    o += P("M150 124 L186 142 L150 160 L114 142Z", "#fff3b0", INK, 1.8) + lab("dunkel?", 150, 146, 10)
    o += L(186, 142, 220, 142, INK, 1.6) + R(220, 132, 64, 20, "#ffffff", 2, INK, 1.8) + lab("Licht an", 252, 146, 10) + lab("ja", 202, 138, 9, "#23935a")
    o += L(114, 142, 80, 142, INK, 1.6) + R(16, 132, 64, 20, "#ffffff", 2, INK, 1.8) + lab("Licht aus", 48, 146, 10) + lab("nein", 98, 138, 9, "#e2513b")
    o += P("M48 152 V176 H252 V152", "none", INK, 1.4) + L(150, 176, 150, 186, INK, 1.4) + lab("wiederholen", 150, 196, 9.5, "#6b7280", "middle", 700)
    return o


bild("eva", eva())


def programmieren():
    o = ""
    # Minicomputer (generisch): Platine mit LED-Feld und zwei Tasten
    o += R(16, 40, 120, 110, "#23935a", 12, INK, 2.2)
    herz = {(1, 0), (3, 0), (0, 1), (1, 1), (2, 1), (3, 1), (4, 1), (0, 2), (1, 2), (2, 2), (3, 2), (4, 2), (1, 3), (2, 3), (3, 3), (2, 4)}
    for i in range(5):
        for j in range(5):
            o += R(46 + i * 13, 62 + j * 13, 8, 8, "#e2513b" if (i, j) in herz else "#1d6b42", 1.5, None)
    o += C_(32, 96, 7, "#2b3d66", INK, 1.6) + C_(120, 96, 7, "#2b3d66", INK, 1.6) + lab("A", 32, 120, 10, "#ffffff") + lab("B", 120, 120, 10, "#ffffff")
    o += "".join(C_(30 + k * 23, 142, 4, "#f6c445", INK, 1.2) for k in range(5))
    # Blöcke
    def block(x, y, w, t, f):
        return P(f"M{x} {y} h10 l4 4 h8 l4 -4 h{w-26} v24 h-{w-26} l-4 4 h-8 l-4 -4 h-10z", f, INK, 1.6) + lab(t, x + 8, y + 16, 10.5, "#ffffff", "start")
    o += block(160, 30, 120, "dauerhaft", "#f08a3c")
    o += P("M160 58 v96 h10 v-92z", "#f08a3c", INK, 1.6)
    o += block(170, 62, 110, "zeige Herz", "#2d6cdf") + block(170, 92, 110, "warte 0,5 s", "#8b5cf6")
    o += block(170, 122, 110, "lösche", "#2d6cdf") + block(160, 156, 60, "", "#f08a3c")
    return o


bild("programmieren", programmieren())


TON, TON_H, TON_D = "#c8714a", "#e39b72", "#9a4f30"


def ton():
    """Ton formen: Tonkugel, Daumenschale, Aufbau aus Würsten (Aufbaumethode)."""
    o = ""
    # Tonkugel
    o += schatten(52, 122, 32, 7)
    o += C_(52, 90, 30, TON, INK, 2.4) + P("M36 78 q8 -12 22 -12", "none", TON_H, 5, ' opacity=".8"')
    o += lab("Tonkugel", 52, 158, 11.5)
    # Daumenschale
    o += schatten(150, 124, 44, 8)
    o += P("M106 84 Q108 122 150 124 Q192 122 194 84Z", TON, INK, 2.4)
    o += E(150, 84, 44, 13, TON_D, INK, 2.4)
    o += P("M116 86 Q150 101 184 86", "none", "#7c3f26", 2, ' opacity=".7"')
    o += P("M118 100 q6 10 18 14", "none", TON_H, 4, ' opacity=".8"')
    o += lab("Daumenschale", 150, 158, 11.5)
    # Gefäß aus aufeinandergelegten Würsten
    cx = 250
    o += schatten(cx, 126, 34, 7)
    for k in range(5):
        y = 116 - k * 12
        w = 26 + k * 2.2
        o += P(f"M{cx-w} {y} Q{cx-w} {y-6.5} {cx-w+6} {y-6.5} H{cx+w-6} Q{cx+w} {y-6.5} {cx+w} {y} "
               f"Q{cx+w} {y+6.5} {cx+w-6} {y+6.5} H{cx-w+6} Q{cx-w} {y+6.5} {cx-w} {y}Z", TON, INK, 2)
        o += L(cx - w + 9, y - 3, cx + w - 9, y - 3, TON_H, 2.2, ' opacity=".7"')
    o += E(cx, 64, 30, 6.5, TON, INK, 2) + E(cx, 64, 22, 3.8, "#7c3f26", INK, 1.6)
    o += lab("Aufbau aus", cx, 152, 11.5) + lab("Würsten", cx, 167, 11.5)
    return G(o, -15, -21, 1.1)


bild("ton", ton())


if __name__ == "__main__":
    from pathlib import Path
    ROOT = Path(__file__).resolve().parent.parent / "bilder"
    for name, inhalt in B.items():
        ziel = ROOT / ORDNER[name] / (name + ".svg")
        ziel.parent.mkdir(parents=True, exist_ok=True)
        ziel.write_text(inhalt, encoding="utf-8")
    print(len(B), "Werken-Bilder")
