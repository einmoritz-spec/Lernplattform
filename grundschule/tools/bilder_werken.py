"""Illustrationen für das Fach Werken (Thüringen). Werkzeuge, Methodische Reihen, Modelle, Schaltungen."""
import math
from kit import *
from svgkit import svg, T

B = {}
ORDNER = {}

HOLZ, HOLZ_H, HOLZ_D = "#d9a66b", "#ecc795", "#a8743f"
STAHL, STAHL_H, STAHL_D = "#c4ccd4", "#e6ebf0", "#8a96a3"
GRIFF = "#e2513b"


def bild(name, inhalt, w=300, h=200, hg="#fbf6ef"):
    ORDNER[name] = "werken"
    B[name] = svg(clip(R(0, 0, w, h, "#000", 18, None), R(0, 0, w, h, hg, 0, None) + inhalt), w, h)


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
    o = P("M-60 0 V-70 H60 V0", "none", INK, 7) + P("M-60 0 V-70 H60 V0", "none", STAHL, 3.6)
    o += L(-60, 0, 60, 0, INK, 1.4)
    o += R(-68, -4, 16, 8, STAHL_D, 2, INK, 1.6) + R(52, -4, 16, 8, STAHL_D, 2, INK, 1.6)
    o += R(-72, 6, 24, 46, HOLZ, 8, INK, 2.4)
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
    o += laubsaege(486, 128, .8) + zahnrad(366, 84, 30, 10) + zahnrad(410, 118, 20, 8, "#f08a3c", "#c9662a")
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


if __name__ == "__main__":
    from pathlib import Path
    ROOT = Path(__file__).resolve().parent.parent / "bilder"
    for name, inhalt in B.items():
        ziel = ROOT / ORDNER[name] / (name + ".svg")
        ziel.parent.mkdir(parents=True, exist_ok=True)
        ziel.write_text(inhalt, encoding="utf-8")
    print(len(B), "Werken-Bilder")
