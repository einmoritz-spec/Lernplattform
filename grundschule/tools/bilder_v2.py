"""Themen- und Schaubilder, Fassung 2 (Dez. 2026). Aufruf: python3 bilder_v2.py [name ...]
Schreibt nach ../bilder/<fach>/<name>.svg (gleiche Dateinamen wie vorher, damit alle Verweise bleiben)."""
import math
import random
import sys
from pathlib import Path

from kit2 import *  # noqa

BILDER = Path(__file__).resolve().parent.parent / "bilder"
REG = {}


def bild(name, w=300, h=200):
    def deko(fn):
        REG[name] = (fn, w, h)
        return fn
    return deko


ROT, BLAU, GRUEN, GELB, LILA, ORANGE, TUERKIS = "#e2513b", "#2d6cdf", "#23935a", "#f6c445", "#8b5cf6", "#f08a3c", "#1fa5a0"


# ======================================================================= Menschen
@bild("sachunterricht/klasse")
def klasse():
    o = schatten(150, 186, 130, 7)
    kids = [
        dict(haut=0, haar="hellbraun", frisur="zoepfe", shirt=ROT, rock=False, arme=("unten", "unten")),
        dict(haut=2, haar="schwarz", frisur="locken", shirt=GRUEN, arme=("unten", "winken"), mund="lachen"),
        dict(haut=1, haar="blond", frisur="kurz", shirt=GELB, hose="#3b5bab", arme=("unten", "unten")),
        dict(haut=3, haar="schwarz", frisur="lang", shirt=LILA, rock=True, arme=("unten", "unten")),
        dict(haut=0, haar="rot", frisur="kurz", shirt=BLAU, arme=("huefte", "unten"), mund="lachen"),
    ]
    for i, k in enumerate(kids):
        o += kind(34 + i * 58, 190, .82, **k)
    return o


@bild("sachunterricht/vielfalt")
def vielfalt():
    o = schatten(150, 186, 132, 7)
    kids = [
        dict(haut=4, haar="schwarz", frisur="dutt", shirt=ORANGE, arme=("winken", "hand")),
        dict(haut=0, haar="blond", frisur="pferdeschwanz", shirt=TUERKIS, rock=True, arme=("hand", "hand")),
        dict(haut=2, haar="schwarz", frisur="stoppel", shirt=ROT, arme=("hand", "hand"), mund="lachen"),
        dict(haut=1, haar="braun", frisur="lang", shirt=GELB, arme=("hand", "hand")),
        dict(haut=3, haar="schwarz", frisur="locken", shirt=BLAU, arme=("hand", "winken"), mund="lachen"),
    ]
    s = .82
    for i, k in enumerate(kids):
        o += kind(38 + i * 56, 190, s, **k)
    return o


@bild("sachunterricht/kinderrechte")
def kinderrechte():
    herz = "M150 188 C96 150 52 118 52 76 C52 46 74 26 100 26 C122 26 140 40 150 58 C160 40 178 26 200 26 C226 26 248 46 248 76 C248 118 204 150 150 188 Z"
    o = form(herz, "#fbd5cf", "#f4bbb2", dx=-5, dy=-5)
    o += kind(120, 176, .74, haut=1, haar="hellbraun", frisur="zoepfe", shirt=ROT, arme=("unten", "hand"), mund="lachen")
    o += kind(182, 176, .74, haut=3, haar="schwarz", frisur="kurz", shirt=GRUEN, arme=("hand", "winken"))
    return o


@bild("sachunterricht/entwicklung")
def entwicklung():
    o = schatten(150, 188, 136, 7)
    o += baby(40, 188, .78, haut=0)
    o += kind(104, 188, .58, haut=0, haar="blond", frisur="kurz", shirt=GELB, arme=("unten", "winken"))
    o += kind(170, 188, .72, haut=0, haar="hellbraun", frisur="zoepfe", shirt=ROT, arme=("unten", "unten"))
    o += kind(250, 188, .8, haut=0, haar="braun", frisur="kurz", shirt=BLAU, lb=24, arme=("unten", "unten"))
    return o


@bild("sachunterricht/zeitstrahl")
def zeitstrahl():
    o = ""
    y = 160
    o += L(18, y, 284, y, INK, 3) + P(f"M276 {y - 7} L286 {y} L276 {y + 7}", "none", INK, 3)
    for i in range(11):
        x = 24 + i * 25
        o += L(x, y - 6, x, y + 6, INK, 2.4)
        o += T_(str(i), x, y + 24, 13, INK)
    o += T_("Jahre", 270, y + 38, 11, "#6b7280", weight=700)
    stufen = [(0, baby(0, 0, .5)),
              (3, kind(0, 0, .4, haar="hellbraun", frisur="zoepfe", shirt=ROT)),
              (6, kind(0, 0, .48, haar="braun", frisur="kurz", shirt=GELB, arme=("unten", "halten"),
                       extra_vorne="")),
              (9, kind(0, 0, .56, haut=3, haar="schwarz", frisur="lang", shirt=LILA))]
    farben = [GELB, GRUEN, BLAU, ROT]
    for (j, fig), fb in zip(stufen, farben):
        x = 24 + j * 25
        o += G(fig, x, y - 12)
        o += C(x, y, 5.5, fb, INK, 2.2)
    # Schultüte beim Schulkind (6 Jahre)
    xs = 24 + 6 * 25
    o += G(form("M0 0 L-9 -40 Q0 -46 9 -40 Z", "#e2513b", innen=P("M-6 -30 L4 -38 M-4 -18 L7 -27", "none", "#f6c445", 3, ' opacity=".9"'))
           + form("M-9 -40 Q0 -46 9 -40 L12 -50 Q0 -56 -12 -50 Z", "#bfe8cf", dx=0, dy=-1.5), xs + 7, y - 36, .78, 24)
    return o


@bild("sachunterricht/berufe")
def berufe():
    o = schatten(150, 188, 128, 7)
    # Ärztin mit Kittel und Stethoskop
    kittel = ("M-23 -82 Q-23 -95 -9 -95 L9 -95 Q23 -95 23 -82 L27 -30 Q0 -26 -27 -30 Z")
    arzt_v = form(kittel, "#ffffff", "#dfe6ee", dx=-4, dy=0, innen=L(0, -95, 0, -28, "#c7d0db", 2))
    arzt_v += P("M-9 -93 C-14 -76 -4 -66 4 -70 C10 -73 12 -84 9 -93", "none", "#334155", 2.6)
    arzt_v += C(4, -70, 3.6, "#94a3b8", INK, 1.8)
    arzt_v += form(d_rr(9, -72, 9, 10, 2), "#e2513b", sh=False, sw=1.8) + P("M13.5 -70 V-64 M10.5 -67 H16.5", "none", "#fff", 1.8)
    o += kind(62, 192, .9, haut=1, haar="schwarz", frisur="lang", shirt="#ffffff", hose="#7fb2e5", lb=22,
              arme=("unten", "unten"), kragen=arzt_v)
    # Koch mit Mütze und Schürze
    muetze = form("M-18 -144 C-30 -150 -26 -172 -10 -168 C-6 -184 10 -184 12 -168 C28 -174 32 -150 18 -144 Z",
                  "#ffffff", "#e2e8f0", dx=-2, dy=-2) + form(d_rr(-18, -150, 36, 10, 3), "#ffffff", "#e2e8f0", dx=0, dy=-2)
    schuerze = form("M-15 -80 L15 -80 L17 -40 Q0 -37 -17 -40 Z", "#f1f5f9", dx=-3, dy=0)
    o += kind(150, 192, .9, haut=0, haar="braun", frisur="stoppel", shirt="#ffffff", hose="#334155", lb=22,
              arme=("unten", "unten"), kragen=schuerze, extra_vorne=muetze)
    # Bauarbeiter mit Helm und Warnweste
    helm = (form("M-25 -134 C-25 -160 25 -160 25 -134 Z", GELB, dx=-2, dy=-2)
            + form(d_rr(-30, -137, 60, 7, 3.5), GELB, dx=0, dy=-1.5) + R(-3, -158, 6, 22, dunkel(GELB, .12), 2, None))
    weste = form("M-21 -82 Q-21 -95 -9 -95 L-5 -95 L-5 -52 L-19 -53 Z", ORANGE, dx=-2, dy=0) + \
        form("M21 -82 Q21 -95 9 -95 L5 -95 L5 -52 L19 -53 Z", ORANGE, dx=-2, dy=0) + \
        R(-20, -72, 15, 5, "#e5e7eb", 0, None) + R(5, -72, 15, 5, "#e5e7eb", 0, None) + \
        R(-20, -62, 15, 5, "#e5e7eb", 0, None) + R(5, -62, 15, 5, "#e5e7eb", 0, None)
    o += kind(238, 192, .9, haut=3, haar="schwarz", frisur="stoppel", shirt="#5b6b82", hose="#2b3d66", lb=22,
              arme=("unten", "unten"), kragen=weste, extra_vorne=helm)
    return o


@bild("sachunterricht/hebel")
def hebel():
    """Wippe: das schwerere Kind sitzt unten. Beine verdeckt das Brett."""
    o = schatten(150, 186, 124, 7)
    o += form("M128 186 L150 142 L172 186 Z", "#94a3b8", dx=-3, dy=0)
    rot = -13
    kids = (G(kind(0, 0, .84, haut=2, haar="schwarz", frisur="locken", shirt=GRUEN, arme=("hand", "hand")), -88, 40)
            + G(kind(0, 0, .68, haut=0, haar="hellbraun", frisur="zoepfe", shirt=ROT, arme=("hand", "winken"), mund="lachen"), 92, 32))
    feld = G(uclip(["M-140 -6 L140 -6 L140 -160 L-140 -160 Z"], kids), 150, 150, 1, rot)
    brett = G(form(d_rr(-126, -7, 252, 13, 6.5), "#c8874a", dx=0, dy=-2.5)
              + form(d_rr(-62, -26, 6, 20, 3), "#64748b", sh=False, sw=2) + form(d_rr(110, -24, 6, 18, 3), "#64748b", sh=False, sw=2),
              150, 150, 1, rot)
    o += feld + brett + C(150, 150, 4, "#475569", INK, 2)
    return o


# ======================================================================= Tiere
def stacheln(cx, cy, rx, ry, a0, a1, n, lang, seed=1):
    """Gezackter Stachelmantel entlang einer Ellipse (Winkel in Grad, 0 = rechts, gegen den Uhrzeigersinn nach oben)."""
    rnd = random.Random(seed)
    pts = []
    for i in range(n * 2 + 1):
        t = math.radians(a0 + (a1 - a0) * i / (n * 2))
        r = 1 + (lang * (0.8 + .4 * rnd.random()) if i % 2 else 0)
        pts.append((cx + rx * r * math.cos(t), cy - ry * r * math.sin(t)))
    return pts


@bild("sachunterricht/igel")
def igel():
    o = schatten(156, 178, 112, 8)
    for x, y, r, f in [(48, 178, -20, "#e08a3a"), (270, 176, 25, "#c9562c"), (250, 182, -60, "#e8b84a")]:
        o += G(form(blatt_d(22, 9), f, dx=-1.5, dy=0) + P("M0 -2 L0 -18", "none", dunkel(f, .3), 1.4), x, y, 1, r)
    # hintere Beine
    o += form(d_rr(84, 158, 14, 20, 6), "#4a3426") + form(d_rr(176, 158, 14, 20, 6), "#4a3426")
    # Gesicht/Bauch: spitz zulaufende Schnauze nach rechts
    gesicht = "M176 102 C204 106 230 126 250 146 C258 152 258 162 248 165 C226 172 196 174 172 172 Z"
    bauch = "M64 160 C70 172 110 176 176 174 L176 150 Z"
    o += uform([gesicht, bauch], "#ecd2a8", "#d9b886", dx=-2.5, dy=-3)
    # Stachelmantel (Stacheln zeigen nach hinten)
    rnd = random.Random(7)
    pts = []
    n = 26
    for i in range(n + 1):
        t = i / n
        ang = math.radians(170 - 150 * t)
        rx, ry = 92, 74
        cx, cy = 132, 170
        bx, by = cx + rx * math.cos(ang), cy - ry * math.sin(ang)
        pts.append((bx, by))
        if i < n:
            ang2 = math.radians(170 - 150 * (t + .5 / n))
            tx = cx + (rx + 15 + rnd.uniform(-3, 4)) * math.cos(ang2) - 9
            ty = cy - (ry + 15 + rnd.uniform(-3, 4)) * math.sin(ang2) - 2
            pts.append((tx, ty))
    d = "M" + " L".join(f"{f2(px)} {f2(py)}" for px, py in pts)
    d += " C206 132 196 150 188 168 C150 172 100 170 60 164 Z"
    innen = ""
    for reihe in range(5):
        rr = .35 + reihe * .15
        for k in range(10 + reihe * 3):
            t = (k + .5 * (reihe % 2)) / (10 + reihe * 3)
            ang = math.radians(165 - 140 * t)
            px, py = 132 + 92 * rr * math.cos(ang), 170 - 74 * rr * math.sin(ang)
            richt = math.degrees(ang) + 60
            innen += G(P("M0 0 L0 -13", "none", "#3a281c", 2.2) + P("M0 -9 L0 -13", "none", "#e9d6b8", 2.2),
                       px + rnd.uniform(-2, 2), py + rnd.uniform(-2, 2), 1, 90 - richt)
    o += form(d, "#7a5638", "#5b3f29", dx=-3, dy=-3, innen=innen)
    # vordere Beine
    o += form(d_rr(104, 160, 15, 18, 6), "#5b3f29") + form(d_rr(196, 160, 15, 18, 6), "#5b3f29")
    # Ohr, Auge, Nase, Mund
    o += form(d_kreis(196, 116, 7.5), "#d9b886", "#c49c6c", dx=-1, dy=-1, innen=C(197, 117, 3.5, "#b78d64", None))
    o += C(220, 132, 4, INK, None) + C(221.4, 130.6, 1.4, "#fff", None)
    o += form(d_ell(254, 154, 6.5, 5.5), "#2b2321", "#111", dx=-1, dy=-1, hl=(252, 152, 2.2, 1.4))
    o += P("M244 162 Q238 165 232 163", "none", INK, 2)
    o += E(226, 148, 6, 3.6, "#f3998d", None, extra=' opacity=".45"')
    return o


ROTK = ("M30 -104 C42 -106 52 -98 52 -86 L52 -60 C50 -42 40 -30 26 -24 C14 -26 10 -36 12 -48 "
        "C16 -60 20 -68 18 -78 C16 -90 20 -100 30 -104 Z")
VOEGEL = {
    "rotkehlchen": dict(farben=dict(grund="#8b7558", bauch="#f6efe2", fluegel="#7d6a50", schwanz="#76634b",
                                     muster=G(P(ROTK, "#aab5be", None), -6, 2) + P(ROTK, "#ee7d32", None)),
                        schnabel="kurz", schwanz="mittel"),
}


def flecken(n, seed, bereich, farbe, r=(1.2, 2.2), op=1):
    rnd = random.Random(seed)
    x0, y0, x1, y1 = bereich
    return "".join(E(rnd.uniform(x0, x1), rnd.uniform(y0, y1), rnd.uniform(*r), rnd.uniform(*r) * .7, farbe, None,
                     rot=rnd.uniform(0, 180), extra=f' opacity="{op}"') for _ in range(n))


KOPF = d_kreis(24, -84, 21)
VOEGEL.update({
    "amsel": dict(farben=dict(grund="#2a2a2f", fluegel="#232327", schwanz="#1f1f23", schnabel="#f4a51c"),
                  augring="#f2c230", schnabel="spitz", schwanz="mittel", beine="#4a4038"),
    "blaumeise": dict(farben=dict(grund="#9db45c", brust="#f5d33c", bauch="#f3d651", kehle="#f5d33c",
                                  muster=P(KOPF, "#ffffff", None)
                                  + P("M2 -92 C8 -110 40 -112 48 -92 C40 -97 30 -99 24 -99 C14 -99 8 -97 2 -92 Z", "#3d7ed8", None)
                                  + P("M10 -86 C20 -89 36 -90 48 -86 L48 -82 C36 -85 22 -84 10 -80 Z", "#1f2f5c", None)
                                  + P("M6 -70 C14 -64 30 -64 40 -70 L42 -66 C30 -58 12 -60 4 -66 Z", "#1f2f5c", None)
                                  + P("M32 -72 C38 -72 44 -68 44 -62 C40 -60 34 -62 30 -66 Z", "#1f2f5c", None),
                                  fluegel="#4f86d6", band="#ffffff", schwanz="#3f74c4"),
                      schnabel="kurz", schwanz="kurz", beine="#6d7d99"),
    "kohlmeise": dict(farben=dict(grund="#87a04a", brust="#f3cf3a", bauch="#f1d65a", kehle="#22252b",
                                  muster=P(KOPF, "#22252b", None) + P(d_ell(30, -80, 11, 8), "#ffffff", None)
                                  + P("M26 -66 C32 -54 30 -38 22 -22 L14 -24 C22 -40 22 -54 18 -64 Z", "#22252b", None),
                                  fluegel="#7f93ab", band="#ffffff", schwanz="#6b7d93"),
                      schnabel="kurz", schwanz="mittel", beine="#6d7d99"),
    "buchfink": dict(farben=dict(grund="#8e5c3e", kappe="#7f97b8", nacken="#7f97b8", wange="#d98a6c",
                                 kehle="#d98a6c", brust="#d98a6c", bauch="#ead0bf", fluegel="#3d3a3a",
                                 band="#ffffff", band2="#ffffff", schwanz="#3a3838", schnabel="#8ea0b6"),
                     schnabel="kegel", schwanz="mittel", beine="#a07e6a"),
    "spatz": dict(farben=dict(grund="#a06f48", kappe="#8e9298", wange="#d9d6cf", brust="#c9c6bf", bauch="#d6d3cc",
                              kehle="#24262b", kehlfleck="#24262b",
                              muster=P("M14 -90 C22 -92 30 -92 40 -94 C36 -100 20 -100 10 -96 Z", "#8b5a2b", None)
                              + P("M4 -88 C2 -96 6 -102 14 -104 L18 -92 Z", "#8b5a2b", None)
                              + "".join(P(f"M{-18 + i * 9} {-72 + i * 3} l8 4", "none", "#3b2a1e", 2.2) for i in range(4)),
                              fluegel="#8b5a36", band="#f3f0ea", schwanz="#6e5038", schnabel="#2e2a28"),
                  schnabel="kegel", schwanz="mittel", beine="#b98a6a"),
    "star": dict(farben=dict(grund="#232a33", fluegel="#262c35", schwanz="#1e242c", schnabel="#f2c230",
                             muster=E(6, -62, 22, 12, "#5b3f8f", None, rot=-30, extra=' opacity=".55"')
                             + E(20, -84, 14, 8, "#2f7a5a", None, rot=-10, extra=' opacity=".55"')
                             + flecken(26, 3, (-34, -70, 30, -22), "#f1e4c4", (1.3, 2.3))),
                 schnabel="lang", schwanz="kurz", beine="#c98a6a"),
    "elster": dict(farben=dict(grund="#1e2228", bauch="#ffffff", fluegel="#1e2228", schwanz="#1d3a46",
                               muster=P("M-30 -20 C-10 -30 10 -36 28 -44 C34 -34 30 -20 14 -14 C-4 -10 -22 -12 -30 -20 Z", "#ffffff", None),
                               schnabel="#1e2228"),
                   schnabel="kraeftig", schwanz="lang", beine="#2a2d33",
                   extra=P("M-2 -62 C-12 -64 -22 -58 -28 -48 C-18 -48 -8 -52 -2 -56 Z", "#ffffff", INK, 2)
                   + P("M-40 -32 C-34 -36 -26 -36 -20 -32", "none", "#2f6b8a", 2.4, ' opacity=".8"')),
})


def ast_bild(art, s=1.38, dx=0, ast_y=162):
    o = schatten(150, 184, 118, 6)
    o += ast(24, 278, ast_y)
    o += singvogel(152 + dx, ast_y, s, **VOEGEL[art])
    return o


@bild("sachunterricht/vogel")
def vogel_rotkehlchen():
    return ast_bild("rotkehlchen")


for _art in ("amsel", "blaumeise", "kohlmeise", "buchfink", "spatz", "star"):
    bild(f"sachunterricht/vogel-{_art}")(lambda a=_art: ast_bild(a))


@bild("sachunterricht/vogel-elster")
def elster():
    return ast_bild("elster", 1.12, 38)


@bild("sachunterricht/vogel-buntspecht")
def buntspecht():
    o = ""
    # Baumstamm
    stamm = "M168 -4 L214 -4 L218 204 L164 204 Z"
    rinde = "".join(P(f"M{170 + (i % 3) * 14} {10 + i * 22} q4 10 0 18", "none", "#6e4a30", 2.2) for i in range(9))
    o += form(stamm, "#9a6b4a", "#7d5338", dx=-4, dy=0, innen=rinde)
    # Specht klammert am Stamm, Kopf nach oben
    v = ""
    v += form("M-6 54 L-18 92 L-4 90 L4 56 Z", "#22252b", dx=-1.5, dy=-1.5)  # Schwanz (Stütze)
    koerper = d_ellr(0, 10, 22, 44, 8)
    kopf = d_kreis(-4, -38, 19)
    zonen = (P("M8 -60 L30 -60 L30 70 L8 70 Z", "#ffffff", None)               # Brust/Bauch weiß-beige
             + P("M-6 40 C4 50 14 52 24 46 L24 70 L-6 70 Z", "#e2413b", None)  # rote Unterschwanzdecken
             + P("M-26 -48 C-24 -62 4 -64 12 -52 C2 -54 -10 -52 -26 -44 Z", "#22252b", None)  # Scheitel schwarz
             + P("M-24 -36 C-26 -46 -18 -52 -12 -52 L-10 -40 Z", "#e2413b", None)  # roter Nacken (Männchen)
             + P("M-2 -40 C6 -40 14 -38 16 -32 C8 -26 -2 -26 -8 -30 Z", "#ffffff", None)  # Wange
             + P("M-8 -26 C2 -24 12 -24 18 -30 L20 -24 C10 -18 -2 -18 -10 -20 Z", "#22252b", None))  # Bartstreif
    v += uform([koerper, kopf], "#22252b", "#16181c", dx=-3, dy=-3, innen=zonen)
    # Flügel mit weißem Schulterfleck und Bänderung
    fl = "M-20 -14 C-28 10 -26 40 -14 58 C-4 40 -2 10 -6 -16 Z"
    v += form(fl, "#22252b", "#16181c", dx=-2, dy=-2,
              innen=P("M-22 -12 C-18 0 -10 4 -6 -2 L-6 -16 Z", "#ffffff", None)
              + "".join(L(-24 + i * .4, 12 + i * 8, -10, 10 + i * 8, "#ffffff", 2.4) for i in range(5)))
    v += C(2, -42, 3.6, INK, None) + C(3.2, -43.3, 1.2, "#fff", None)
    v += P("M12 -46 L34 -42 L12 -36 Z", "#3a3530", INK, 2)
    # Krallen am Stamm
    for yy in (24, 36):
        v += P(f"M16 {yy} l10 -3 M16 {yy} l10 3", "none", "#6d7d99", 2.4)
    o += G(v, 150, 96, 1.25)
    return o


@bild("sachunterricht/vogel-storch")
def storch():
    o = schatten(150, 186, 96, 6)
    for x in (40, 252, 266):
        o += gras_buesche(x, 186, 1.1, "#4c9b5d")
    v = ""
    # Beine
    v += L(-6, 8, -10, 72, "#e2513b", 4.2) + L(10, 8, 14, 72, "#e2513b", 4.2)
    v += P("M-20 74 L-10 72 L0 74", "none", "#e2513b", 3) + P("M4 74 L14 72 L24 74", "none", "#e2513b", 3)
    koerper = "M-58 -6 C-50 -30 -14 -40 18 -34 C40 -30 54 -16 50 4 C44 20 16 24 -8 18 C-30 14 -48 8 -58 -6 Z"
    hals = "M20 -30 C22 -60 32 -88 50 -104 L68 -94 C54 -80 48 -58 50 -24 Z"
    kopf = d_kreis(58, -100, 14)
    v += uform([koerper, hals, kopf], "#ffffff", "#e3e8ee", dx=-3, dy=-3,
               innen=P("M-60 -8 C-46 -16 -20 -14 4 -4 C20 4 36 8 50 4 L52 30 L-60 30 Z", "#22252b", None))
    v += P("M-62 -6 L-82 4 L-58 4 Z", "#22252b", INK, 2)
    v += C(60, -101, 2.8, INK, None) + C(60.8, -101.8, .9, "#fff", None)
    v += P("M68 -102 L112 -84 L68 -94 Z", "#e2513b", INK, 2)
    o += G(v, 140, 112, 1.0)
    return o


@bild("sachunterricht/vogel-schwalbe")
def schwalbe():
    v = ""
    blau = "#1f2f5c"
    # Flügel (Aufsicht von unten, Rauchschwalbe)
    v += form("M-6 -6 C-40 -20 -80 -18 -120 -4 C-86 -2 -50 6 -10 14 Z", blau, dx=-2, dy=-3)
    v += form("M6 -6 C40 -20 80 -18 120 -4 C86 -2 50 6 10 14 Z", blau, dx=-2, dy=-3)
    # Schwanz mit langen Spießen
    v += form("M-8 30 C-12 50 -22 74 -34 92 C-20 78 -8 62 0 46 C8 62 20 78 34 92 C22 74 12 50 8 30 Z", blau, dx=-1.5, dy=-2)
    koerper = d_ellr(0, 8, 15, 30, 0)
    kopf = d_kreis(0, -28, 14)
    v += uform([koerper, kopf], blau, dunkel(blau, .2), dx=-2.5, dy=-2.5,
               innen=P("M-16 4 C-8 -2 8 -2 16 4 L16 50 L-16 50 Z", "#f6efe2", None)
               + P("M-10 -24 C-4 -14 4 -14 10 -24 L10 -10 C4 -6 -4 -6 -10 -10 Z", "#b5432b", None)
               + P("M-13 -9 C-6 -4 6 -4 13 -9 L14 -4 C6 1 -6 1 -14 -4 Z", blau, None)
               + P("M-6 -40 C-2 -43 2 -43 6 -40 L4 -36 L-4 -36 Z", "#b5432b", None))
    v += C(-6, -30, 2.6, INK, None) + C(6, -30, 2.6, INK, None)
    v += P("M-3 -40 L0 -46 L3 -40 Z", "#2e2a28", INK, 1.6)
    o = G(v, 150, 82, 1.12)
    return o


@bild("sachunterricht/vogel-koerperbau", 600, 300)
def koerperbau():
    o = ast(170, 430, 262, blaetter=False)
    o += singvogel(296, 262, 2.05, **VOEGEL["rotkehlchen"])
    def p(x, y):
        return 296 + x * 2.05, 262 + y * 2.05
    lab = [("Kopf", 150, 52, p(14, -100), "end"), ("Rücken", 150, 110, p(-6, -74), "end"),
           ("Flügel", 150, 168, p(-22, -44), "end"), ("Schwanz", 150, 238, p(-56, -10), "end"),
           ("Auge", 430, 52, p(33, -88), "start"), ("Schnabel", 430, 92, p(50, -84), "start"),
           ("Brust", 430, 140, p(36, -56), "start"), ("Bauch", 430, 190, p(6, -16), "start"),
           ("Beine und Krallen", 430, 242, p(12, -6), "start")]
    for t, tx, ty, (px, py), an in lab:
        o += zeiger(tx, ty, px, py, t, an, 17)
    return o


@bild("sachunterricht/vogel-schnaebel", 790, 262)
def schnaebel():
    o = ""
    arten = [("Buchfink", "kurz und kräftig", "Körner knacken"),
             ("Rotkehlchen", "spitz und dünn", "Insekten picken"),
             ("Buntspecht", "wie ein Meißel", "Holz aufhacken"),
             ("Mäusebussard", "Hakenschnabel", "Fleisch reißen"),
             ("Stockente", "breit und flach", "Wasser durchsieben")]
    for i, (n, a, b) in enumerate(arten):
        cx, cy, r = 79 + i * 158, 92, 64
        kopf = ""
        if n == "Buchfink":
            kopf = G(singvogel(0, 0, 1, **VOEGEL["buchfink"]), -80, 214, 2.6)
        elif n == "Rotkehlchen":
            kopf = G(singvogel(0, 0, 1, **VOEGEL["rotkehlchen"]), -80, 214, 2.6)
        elif n == "Buntspecht":
            hk = uform([d_kreis(0, 0, 40)], "#22252b", "#16181c", innen=
                       P("M-40 -10 C-36 -40 10 -46 30 -26 C10 -30 -14 -26 -40 -4 Z", "#22252b", None)
                       + P("M-42 6 C-44 -6 -34 -20 -24 -22 L-20 0 Z", "#e2413b", None)
                       + P("M-14 -6 C2 -8 18 -6 26 4 C14 14 -6 14 -16 8 Z", "#ffffff", None)
                       + P("M-18 16 C0 20 20 20 34 10 L40 20 C20 34 -6 34 -22 26 Z", "#22252b", None)
                       + P("M-30 30 C-10 36 20 40 40 30 L40 60 L-30 60 Z", "#ffffff", None))
            kopf = hk + C(10, -10, 5, INK, None) + C(11.5, -11.5, 1.6, "#fff", None) + P("M34 -14 L76 -4 L34 6 Z", "#3a3530", INK, 2.4)
            kopf = G(kopf, -14, 4)
        elif n == "Mäusebussard":
            hk = uform([d_kreis(0, 0, 40)], "#8a5a36", "#6e4528", innen=P("M-10 10 C10 6 30 14 40 30 L40 60 L-30 60 C-30 40 -24 20 -10 10 Z", "#f1e4cc", None)
                       + flecken(10, 4, (-6, 22, 34, 50), "#8a5a36", (2, 3.5)) + P("M-20 -26 C-6 -34 14 -32 24 -20", "none", "#5a3a22", 3))
            kopf = hk + C(12, -8, 7, "#f2c230", INK, 2) + C(13, -8, 4, INK, None) + C(14.4, -9.4, 1.4, "#fff", None)
            kopf += P("M28 -14 C40 -18 54 -12 56 2 C56 12 50 18 44 20 C46 10 42 4 34 4 L28 4 Z", "#3a3530", INK, 2.4)
            kopf += P("M26 -14 C30 -18 36 -16 36 -10 L28 -4 Z", "#f2c230", INK, 2)
            kopf = G(kopf, -14, 4)
        elif n == "Stockente":
            hk = uform([d_kreis(0, 0, 40)], "#1f7a4d", "#15603b", innen=E(-14, -16, 16, 8, "#3fa36a", None, rot=-20, extra=' opacity=".6"')
                       + P("M-40 26 C-20 32 10 34 40 26 L40 34 C10 42 -20 40 -40 34 Z", "#ffffff", None)
                       + P("M-40 34 L40 34 L40 60 L-40 60 Z", "#7a3e2a", None))
            kopf = hk + C(8, -10, 4.6, INK, None) + C(9.4, -11.4, 1.5, "#fff", None)
            kopf += P("M30 -4 C46 -8 64 -6 70 2 C70 10 60 14 48 14 C40 14 34 12 30 8 Z", "#f2c230", INK, 2.4) + C(66, 2, 2.2, INK, None)
            kopf = G(kopf, -14, 4)
        o += form(d_kreis(cx, cy, r), "#eef4ea", "#e2ebdc", dx=0, dy=0, innen=G(kopf, cx, cy), sw=2.8)
        o += T_(n, cx, 186, 19, INK)
        o += T_(a, cx, 212, 15, "#5b6472", weight=700)
        o += T_(b, cx, 234, 15, "#5b6472", weight=700)
    return o


@bild("sachunterricht/vogel-federn", 540, 264)
def federn():
    o = ""
    def feder(cx, laenge, breite, f, sym=1.0, kiel="#e9e2d4"):
        h = laenge
        d = (f"M0 0 C{-breite * sym} {-h * .2} {-breite * sym} {-h * .7} 0 {-h} "
             f"C{breite * .55} {-h * .7} {breite * .6} {-h * .25} 0 0 Z")
        inn = "".join(P(f"M0 {-h * t} L{-breite * .9 * sym} {-h * t - 10}", "none", dunkel(f, .25), 1.2) for t in (.2, .32, .44, .56, .68, .8))
        inn += "".join(P(f"M0 {-h * t} L{breite * .5} {-h * t - 8}", "none", dunkel(f, .25), 1.2) for t in (.25, .4, .55, .7))
        return form(d, f, dx=-2, dy=0, innen=inn) + L(0, 16, 0, -h + 6, kiel, 2.4) + L(0, 16, 0, 0, INK, 2.6)
    o += G(feder(0, 150, 20, "#3d4a5e", 1.0), 90, 186, 1, 14)
    o += G(feder(0, 92, 30, "#c98a4b", .9), 270, 176, 1, 6)
    # Daune: kurzer Kiel, viele weiche Äste
    d = ""
    rnd = random.Random(5)
    for i in range(34):
        a = math.radians(i * 360 / 34 + rnd.uniform(-4, 4))
        l = rnd.uniform(34, 52)
        x2, y2 = math.cos(a) * l, math.sin(a) * l
        cx, cy = math.cos(a + .5) * l * .6, math.sin(a + .5) * l * .6
        d += P(f"M0 0 Q{f2(cx)} {f2(cy)} {f2(x2)} {f2(y2)}", "none", "#d9cfbe", 2.2)
        d += P(f"M0 0 Q{f2(cx)} {f2(cy)} {f2(x2)} {f2(y2)}", "none", "#f6f1e7", 1.1)
    d += C(0, 0, 5, "#ffffff", INK, 2) + L(0, 5, 0, 28, INK, 2.6)
    o += G(d, 450, 120)
    for x, t, u in [(90, "Schwungfeder", "zum Fliegen"), (270, "Deckfeder", "formt und schützt"), (450, "Daune", "hält warm")]:
        o += T_(t, x, 228, 19, INK) + T_(u, x, 250, 15, "#5b6472", weight=700)
    return o


# ======================================================================= Körper
ZFARBE = {"S": "#cfe0fb", "E": "#fde3a0", "B": "#c9ecd3", "M": "#c9ecd3", "W": "#e9f6ec"}


def zahn_oben(typ, w):
    """Zahn in Aufsicht, zentriert, Außenseite nach oben (-y)."""
    f = ZFARBE[typ]
    if typ == "S":
        return form(d_rr(-w / 2, -w * .3, w, w * .6, w * .28), f, dx=-1, dy=-1, sw=2)
    if typ == "E":
        return form(f"M{-w / 2} 0 C{-w / 2} {-w * .42} {w / 2} {-w * .42} {w / 2} 0 C{w / 2} {w * .42} {-w / 2} {w * .42} {-w / 2} 0 Z"
                    .replace("C", "Q", 0), f, dx=-1, dy=-1, sw=2, innen=C(0, -w * .05, w * .12, dunkel(f, .2), None))
    if typ == "B":
        return form(d_ell(0, 0, w / 2, w * .42), f, dx=-1, dy=-1, sw=2,
                    innen=L(-w * .28, 0, w * .28, 0, dunkel(f, .28), 1.4))
    ds = ' stroke-dasharray="3.5 3"' if typ == "W" else ""
    o = clip(d_rr(-w / 2, -w * .46, w, w * .92, w * .3), P(d_rr(-w / 2, -w * .46, w, w * .92, w * .3), f, None)
             + L(-w * .3, 0, w * .3, 0, dunkel(ZFARBE["M"], .28), 1.4) + L(0, -w * .3, 0, w * .3, dunkel(ZFARBE["M"], .28), 1.4))
    o += P(d_rr(-w / 2, -w * .46, w, w * .92, w * .3), "none", INK, 2, ds)
    return o


def zahnbogen(cx, cy, rx, ry, zaehne, oben=True, spalt=2.2):
    """zaehne: Liste (typ, breite) von der Mitte nach hinten (eine Hälfte)."""
    # Bogen: s in [0, smax], Punkt (rx sin s, -ry cos s) (oben: vorne oben)
    N = 400
    pts = [(rx * (i / N * 1.1), -ry + ry * (i / N * 1.1) ** 2 * .82) for i in range(N + 1)]
    lens = [0]
    for i in range(1, N + 1):
        lens.append(lens[-1] + math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]))
    def bei(l):
        for i in range(1, N + 1):
            if lens[i] >= l:
                t = (l - lens[i - 1]) / (lens[i] - lens[i - 1])
                x = pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * t
                y = pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * t
                a = math.degrees(math.atan2(pts[i][1] - pts[i - 1][1], pts[i][0] - pts[i - 1][0]))
                return x, y, a
        return pts[-1][0], pts[-1][1], 90
    o = ""
    for seite in (-1, 1):
        l = spalt / 2
        for typ, w in zaehne:
            x, y, a = bei(l + w / 2)
            l += w + spalt
            yy = y if oben else -y
            aa = a if oben else -a
            o += G(zahn_oben(typ, w), cx + seite * x, cy + yy, 1, aa * seite if seite > 0 else -aa)
    return o


@bild("sachunterricht/gebiss", 660, 376)
def gebiss():
    o = ""
    milch = [("S", 15), ("S", 14), ("E", 15), ("B", 18), ("M", 21)]
    bleib = [("S", 16), ("S", 14), ("E", 16), ("B", 16), ("B", 16), ("M", 20), ("M", 20), ("W", 18)]
    milch = [("S", 18), ("S", 16), ("E", 17), ("M", 21), ("M", 23)]
    bleib = [("S", 17), ("S", 15), ("E", 16), ("B", 16), ("B", 16), ("M", 20), ("M", 20), ("W", 18)]
    for cx, titel, sub, z, rx, ry in [(170, "Milchgebiss", "20 Zähne", milch, 62, 92), (480, "Bleibendes Gebiss", "32 Zähne (mit Weisheitszähnen)", bleib, 78, 118)]:
        o += T_(titel, cx, 34, 20, INK) + T_(sub, cx, 56, 14, "#5b6472", weight=700)
        mitte = 210
        o += zahnbogen(cx, mitte - 14 + ry * .0, rx, ry, z, True)
        o += zahnbogen(cx, mitte + 14, rx, ry, z, False)
        o += T_("Oberkiefer", cx, mitte - 40, 12, "#94a3b8", weight=700) + T_("Unterkiefer", cx, mitte + 50, 12, "#94a3b8", weight=700)
    leg = [("S", "Schneidezähne"), ("E", "Eckzähne"), ("M", "Backenzähne"), ("W", "Weisheitszähne")]
    x = 66
    for typ, t in leg:
        o += G(zahn_oben(typ, 18), x, 352)
        o += T_(t, x + 16, 357, 14, "#334155", "start", 700)
        x += 30 + TW(t, 14, 700) + 26
    return o


def knochen(x1, y1, x2, y2, w, f="#f6efdf"):
    a = math.atan2(y2 - y1, x2 - x1)
    nx, ny = -math.sin(a) * w / 2, math.cos(a) * w / 2
    schaft = f"M{f2(x1 + nx)} {f2(y1 + ny)}L{f2(x2 + nx)} {f2(y2 + ny)}L{f2(x2 - nx)} {f2(y2 - ny)}L{f2(x1 - nx)} {f2(y1 - ny)}Z"
    k = w * .62
    ds = [schaft]
    for (x, y) in ((x1, y1), (x2, y2)):
        ds += [d_kreis(x + nx * .75, y + ny * .75, k), d_kreis(x - nx * .75, y - ny * .75, k)]
    return uform(ds, f, "#e3d6bb", dx=-1.6, dy=-1.6, sw=2)


@bild("sachunterricht/skelett", 600, 500)
def skelett():
    K = "#f6efdf"
    o = ""
    cx = 300
    sk = ""
    # Beine (hinten zuerst)
    for sx in (-1, 1):
        hx = cx + sx * 30
        sk += knochen(hx, 268, cx + sx * 34, 372, 15)             # Oberschenkel
        sk += knochen(cx + sx * 30, 384, cx + sx * 32, 466, 11)   # Schienbein
        sk += knochen(cx + sx * 44, 386, cx + sx * 44, 462, 6)    # Wadenbein
        sk += form(d_ell(cx + sx * 34, 377, 9, 8), K, "#e3d6bb", dx=-1, dy=-1, sw=2)  # Kniescheibe
        sk += form(f"M{cx + sx * 22} 470 C{cx + sx * 22} 462 {cx + sx * 44} 462 {cx + sx * 56} 474 L{cx + sx * 58} 482 L{cx + sx * 24} 482 Z", K, "#e3d6bb", dx=-1, dy=-1, sw=2)
    # Becken
    becken = (f"M{cx - 66} 222 C{cx - 72} 244 {cx - 56} 270 {cx - 30} 272 L{cx - 18} 292 C{cx - 8} 298 {cx + 8} 298 {cx + 18} 292 "
              f"L{cx + 30} 272 C{cx + 56} 270 {cx + 72} 244 {cx + 66} 222 C{cx + 50} 230 {cx + 26} 232 {cx + 14} 246 L{cx - 14} 246 "
              f"C{cx - 26} 232 {cx - 50} 230 {cx - 66} 222 Z")
    sk += form(becken, K, "#e3d6bb", dx=-2, dy=-2, sw=2.2,
               innen=E(cx - 22, 274, 9, 7, "#d9cbb0", None) + E(cx + 22, 274, 9, 7, "#d9cbb0", None))
    sk += form(f"M{cx - 12} 222 L{cx + 12} 222 L{cx + 6} 262 L{cx - 6} 262 Z", "#efe5cf", sh=False, sw=2)  # Kreuzbein
    # Wirbelsäule
    for i in range(17):
        y = 92 + i * 7.6
        sk += form(d_rr(cx - 6.5, y, 13, 6, 2.5), K, sh=False, sw=1.8)
    for i in range(4):
        y = 222 - 30 + i * 0
    # Rippen
    rip = ""
    for i in range(7):
        y = 112 + i * 13
        wv = 52 - abs(i - 2) * 3 - (i > 4) * (i - 4) * 4
        for sx in (-1, 1):
            rip += P(f"M{cx + sx * 7} {y} C{cx + sx * (wv + 10)} {y - 8} {cx + sx * (wv + 6)} {y + 26} {cx + sx * 12} {y + 30}",
                     "none", INK, 7.5)
            rip += P(f"M{cx + sx * 7} {y} C{cx + sx * (wv + 10)} {y - 8} {cx + sx * (wv + 6)} {y + 26} {cx + sx * 12} {y + 30}",
                     "none", K, 3.6)
    sk += rip
    sk += form(f"M{cx - 6} 104 L{cx + 6} 104 L{cx + 5} 196 C{cx + 3} 202 {cx - 3} 202 {cx - 5} 196 Z", K, "#e3d6bb", dx=-1.5, dy=0, sw=2)  # Brustbein
    # Arme
    for sx in (-1, 1):
        sk += knochen(cx + sx * 64, 108, cx + sx * 76, 196, 12)    # Oberarm
        sk += knochen(cx + sx * 74, 206, cx + sx * 82, 276, 7)    # Elle
        sk += knochen(cx + sx * 86, 204, cx + sx * 94, 274, 7)    # Speiche
        hand = ""
        hx, hy = cx + sx * 90, 286
        hand += form(d_rr(hx - 12, hy - 8, 24, 16, 6), K, "#e3d6bb", dx=-1, dy=-1, sw=2)
        for j, (dx_, l) in enumerate([(-9, 22), (-3, 26), (3, 26), (9, 22)]):
            hand += knochen(hx + dx_, hy + 8, hx + dx_ * 1.15, hy + 8 + l, 4.2)
        hand += knochen(hx - sx * 14 * -1, hy, hx - sx * -24, hy + 14, 4.2) if False else knochen(hx + sx * -14, hy + 2, hx + sx * -22, hy + 18, 4.2)
        sk += hand
    # Schlüsselbeine
    for sx in (-1, 1):
        sk += P(f"M{cx + sx * 8} 102 C{cx + sx * 26} 94 {cx + sx * 42} 104 {cx + sx * 62} 100", "none", INK, 9)
        sk += P(f"M{cx + sx * 8} 102 C{cx + sx * 26} 94 {cx + sx * 42} 104 {cx + sx * 62} 100", "none", K, 4.6)
        sk += form(d_kreis(cx + sx * 64, 104, 11), K, "#e3d6bb", dx=-1.5, dy=-1.5, sw=2)  # Schulterkopf
    # Hals
    for i in range(4):
        sk += form(d_rr(cx - 6, 70 + i * 6.5, 12, 5.4, 2.2), K, sh=False, sw=1.8)
    # Schädel
    schaedel = f"M{cx - 30} 46 C{cx - 34} 4 {cx + 34} 4 {cx + 30} 46 C{cx + 30} 58 {cx + 24} 62 {cx + 20} 66 L{cx - 20} 66 C{cx - 24} 62 {cx - 30} 58 {cx - 30} 46 Z"
    sk += form(schaedel, K, "#e3d6bb", dx=-2.5, dy=-2.5, sw=2.2,
               innen=E(cx - 12, 40, 8.5, 9, "#4b5563", None) + E(cx + 12, 40, 8.5, 9, "#4b5563", None)
               + P(f"M{cx} 48 L{cx - 4.5} 56 L{cx + 4.5} 56 Z", "#4b5563", None))
    sk += form(f"M{cx - 20} 64 L{cx + 20} 64 C{cx + 20} 78 {cx + 12} 84 {cx} 84 C{cx - 12} 84 {cx - 20} 78 {cx - 20} 64 Z", K, "#e3d6bb", dx=-1.5, dy=-1.5, sw=2.2,
               innen="".join(L(cx - 12 + i * 4.8, 63, cx - 12 + i * 4.8, 70, "#9ca3af", 1.3) for i in range(6)) + L(cx - 15, 67, cx + 15, 67, "#9ca3af", 1.3))
    o += sk
    # Gelenke rot
    gel = {"Schultergelenk": (cx + 64, 104), "Ellenbogengelenk": (cx + 78, 202), "Hüftgelenk": (cx + 30, 264), "Kniegelenk": (cx + 34, 378)}
    for (x, y) in gel.values():
        o += C(x, y, 6.5, "#e2513b", INK, 2)
        o += C(2 * cx - x, y, 6.5, "#e2513b", INK, 2)
    lab_l = [("Schädel", 30, (cx - 26, 30)), ("Schlüsselbein", 100, (cx - 36, 99)), ("Rippen", 146, (cx - 40, 150)),
             ("Wirbelsäule", 196, (cx - 6, 196)), ("Becken", 240, (cx - 52, 240)), ("Oberschenkelknochen", 330, (cx - 33, 330))]
    for t, y, (px, py) in lab_l:
        o += zeiger(170, y + 5, px, py, t, "end", 16)
    lab_r = [("Schultergelenk", 104), ("Ellenbogengelenk", 202), ("Hüftgelenk", 264), ("Kniegelenk", 378)]
    for t, y in lab_r:
        px, py = gel[t]
        o += zeiger(430, y + 5, px + 7, py, t, "start", 16, "#c2412d")
    return o


def mond_d(r, phase):
    """phase 0..1 (0 Neumond, .5 Vollmond); Nordhalbkugel: zunehmend rechts beleuchtet."""
    if phase in (0, 1):
        return ""
    zun = phase < .5
    k = math.cos(2 * math.pi * phase)  # 1 neu, -1 voll
    rx = abs(k) * r
    # beleuchtete Hälfte
    if zun:
        d = f"M0 {-r} A{r} {r} 0 0 1 0 {r} "
        d += f"A{f2(rx)} {r} 0 0 {0 if k > 0 else 1} 0 {-r} Z"
    else:
        d = f"M0 {-r} A{r} {r} 0 0 0 0 {r} "
        d += f"A{f2(rx)} {r} 0 0 {1 if k > 0 else 0} 0 {-r} Z"
    return d


@bild("sachunterricht/mondphasen", 720, 210)
def mondphasen():
    o = form(d_rr(0, 0, 720, 210, 18), "#1c2540", sh=False, st=None)
    rnd = random.Random(3)
    for _ in range(60):
        o += C(rnd.uniform(10, 710), rnd.uniform(8, 200), rnd.uniform(.6, 1.6), "#ffffff", None, extra=f' opacity="{rnd.uniform(.3, .8):.2f}"')
    namen = {0: "Neumond", 2: "Halbmond", 4: "Vollmond", 6: "Halbmond"}
    for i in range(8):
        x, y, r = 54 + i * 87, 104, 30
        m = C(0, 0, r, "#3a4566", None)
        d = mond_d(r, i / 8)
        if i == 4:
            m += C(0, 0, r, "#f7e7a6", None)
        elif d:
            m += P(d, "#f7e7a6", None)
        kr = (C(-9, -8, 5, "#000", None, extra=' opacity=".08"') + C(8, 10, 7, "#000", None, extra=' opacity=".08"') + C(12, -12, 3.5, "#000", None, extra=' opacity=".08"'))
        o += G(m + kr + C(0, 0, r, "none", "#0e1426", 2.4), x, y)
        if i in namen:
            o += T_(namen[i], x, 162, 15, "#ffffff")
    o += pfeil(60, 44, 380, 44, "#9fb0d6", 2, 7) + T_("zunehmend", 220, 36, 13, "#c9d4ee", weight=700)
    o += pfeil(400, 44, 660, 44, "#9fb0d6", 2, 7) + T_("abnehmend", 530, 36, 13, "#c9d4ee", weight=700)
    o += T_("so sieht man den Mond bei uns (Nordhalbkugel)", 706, 196, 11, "#9fb0d6", "end", 700)
    return o


@bild("sachunterricht/planeten", 720, 230)
def planeten():
    o = form(d_rr(0, 0, 720, 230, 18), "#1c2540", sh=False, st=None)
    rnd = random.Random(8)
    for _ in range(70):
        o += C(rnd.uniform(10, 710), rnd.uniform(8, 222), rnd.uniform(.6, 1.5), "#ffffff", None, extra=f' opacity="{rnd.uniform(.3, .8):.2f}"')
    o += clip(d_rr(0, 0, 720, 230, 18), C(-150, 112, 190, "#ffd45c", None) + C(-150, 112, 172, "#ffc23c", None) + C(-150, 112, 150, "#ffb02e", None, extra=' opacity=".6"'))
    o += T_("Sonne", 16, 214, 13, "#1c2540", "start")
    y = 110
    pl = [("Merkur", 72, 5, "#a8a39b", ""), ("Venus", 128, 9, "#e9c98a", ""), ("Erde", 182, 9.5, "#3f86d6", "erde"),
          ("Mars", 232, 7, "#d2643a", ""), ("Jupiter", 318, 40, "#d8b48a", "jup"), ("Saturn", 450, 33, "#e5cf98", "sat"),
          ("Uranus", 568, 20, "#9ed9dc", "ura"), ("Neptun", 654, 19, "#3d6fd6", "")]
    for n, x, r, f, art in pl:
        innen = ""
        if art == "erde":
            innen = P(f"M{x - 6} {y - 4} q4 -4 8 0 q-2 6 -6 6 Z M{x + 2} {y + 3} q4 -1 5 3 q-3 2 -5 0 Z", "#4fae6a", None)
        if art == "jup":
            for k, (dy, h, c) in enumerate([(-24, 7, "#c39a6e"), (-8, 8, "#b5835a"), (8, 6, "#c9a47a"), (20, 6, "#b5835a")]):
                innen += R(x - r, y + dy, 2 * r, h, c, 0, None)
            innen += E(x + 12, y + 12, 8, 4.5, "#c0583a", None)
        if art == "sat":
            innen = R(x - r, y - 8, 2 * r, 5, "#d1b57a", 0, None) + R(x - r, y + 6, 2 * r, 4, "#d1b57a", 0, None)
        ring = ""
        if art == "sat":
            ring_h = E(x, y, r * 1.9, r * .5, "none", "#cbb27a", 6, rot=-12)
            o += P(f"M{x - r * 1.85} {y + 8} A{r * 1.9} {r * .5} 0 0 1 {x + r * 1.85} {y - 8}", "none", "#cbb27a", 6)
        if art == "ura":
            o += E(x, y, r * .45, r * 1.55, "none", "#bfe6e8", 2.4, rot=8)
        o += kreis(x, y, r, f, dunkel(f, .18), hl=True, sw=2, innen=innen)
        if art == "sat":
            o += P(f"M{x - r * 1.85} {y + 8} A{r * 1.9} {r * .5} 0 0 0 {x + r * 1.85} {y - 8}", "none", "#e6cf98", 6)
            o += P(f"M{x - r * 1.85} {y + 8} A{r * 1.9} {r * .5} 0 0 0 {x + r * 1.85} {y - 8}", "none", "#1c2540", 1, ' opacity=".4"')
        if art == "ura":
            o += P(f"M{x + 4} {y + r * 1.5} A{r * .45} {r * 1.55} 8 0 0 {x + 2} {y - r * 1.52}", "none", "#bfe6e8", 2.4) if False else ""
        o += T_(n, x, 196, 14, "#ffffff")
    o += T_("Größen und Abstände nicht maßstabsgetreu", 706, 220, 11, "#9fb0d6", "end", 700)
    return o


# ----------------------------------------------------------------------- Sinne
def ic_auge():
    o = P("M-40 0 C-24 -26 24 -26 40 0 C24 26 -24 26 -40 0 Z", "#ffffff", INK, 2.6)
    o += clip("M-40 0 C-24 -26 24 -26 40 0 C24 26 -24 26 -40 0 Z", kreis(0, 0, 17, "#3f86d6", "#2d6cdf", hl=False, sw=2.2) + C(0, 0, 7.5, INK, None) + C(-5, -6, 3.4, "#fff", None))
    for a in (-60, -80, -100, -120):
        r = math.radians(a)
        o += L(32 * math.cos(r), -4 + 30 * math.sin(r) * .9, 40 * math.cos(r), -4 + 38 * math.sin(r) * .9, INK, 2.6)
    return o


def ic_ohr(haut="#f2c9a0"):
    d = "M-6 -38 C18 -40 30 -20 28 0 C26 16 16 22 10 30 C6 38 -4 42 -12 36 C-18 30 -14 22 -8 18 C-2 14 0 8 -4 2 C-10 -6 -22 -2 -24 -12 C-26 -28 -18 -36 -6 -38 Z"
    o = form(d, haut, dunkel(haut, .14), dx=-2, dy=-2, sw=2.6)
    o += P("M-12 -18 C-6 -28 14 -26 16 -10 C17 2 10 8 6 4", "none", dunkel(haut, .35), 2.6)
    o += P("M-4 -10 C0 -14 6 -12 6 -6", "none", dunkel(haut, .35), 2.4)
    for i, r in enumerate((10, 17)):
        o += P(f"M{-30 - r} {-12 + i * -2} A{r + 10} {r + 10} 0 0 0 {-30 - r} {14 + i * 2}", "none", "#e2513b", 2.6)
    return G(o, 8, 0)


def ic_nase(haut="#f2c9a0"):
    d = "M-4 -40 C-2 -20 -10 2 -20 14 C-26 22 -20 30 -12 28 C-8 34 0 34 4 30 C8 34 16 34 20 28 C28 30 32 22 26 14 C16 2 8 -20 10 -40 Z"
    o = form(d, haut, dunkel(haut, .14), dx=-2, dy=-1, sw=2.6)
    o += E(-7, 24, 4, 2.6, dunkel(haut, .45), None) + E(13, 24, 4, 2.6, dunkel(haut, .45), None)
    for sx in (-1, 1):
        o += P(f"M{sx * 30} -26 C{sx * 36} -18 {sx * 26} -12 {sx * 32} -4 C{sx * 38} 4 {sx * 28} 10 {sx * 34} 18", "none", "#23935a", 2.6)
    return G(o, 3, 0)


def ic_zunge():
    o = P("M-34 -6 C-22 -22 22 -22 34 -6 C30 18 -30 18 -34 -6 Z", "#c2412d", INK, 2.6)
    o += P("M-30 -6 C-16 -14 16 -14 30 -6 L30 -2 L-30 -2 Z", "#ffffff", None)
    o += form("M-14 -4 C-14 18 -10 34 0 34 C10 34 14 18 14 -4 Z", "#f28b9b", "#e26f82", dx=-1.5, dy=-1.5, sw=2.4,
              innen=L(0, 2, 0, 24, "#c95c70", 2))
    return o


def ic_hand(haut="#f2c9a0"):
    # Zeigefinger tippt auf eine weiche Kugel (Tasten)
    o = form(d_kreis(6, -22, 15), "#f6c445", dx=-2, dy=-2, sw=2.4, innen="".join(C(6 + x, -22 + y, 1.6, "#d9a21b", None) for x, y in [(-6, -4), (4, -8), (8, 4), (-2, 6), (-8, 6)]))
    hand = ("M-30 40 L-30 18 C-30 10 -22 8 -18 14 L-18 -2 C-18 -10 -8 -10 -8 -2 L-8 -12 C-8 -18 2 -18 2 -12 L2 -6 "
            "C2 -12 12 -12 12 -4 L12 22 C12 32 6 40 0 40 Z")
    o += form(hand, haut, dunkel(haut, .14), dx=-2, dy=-1, sw=2.4)
    return G(o, 2, 0)


def ic_thermo():
    o = form(d_rr(-7, -36, 14, 52, 7), "#ffffff", "#e2e8f0", dx=-1.5, dy=0, sw=2.4, innen=R(-3, -10, 6, 26, "#e2513b", 0, None))
    o += kreis(0, 22, 11, "#e2513b", sw=2.4)
    for i in range(5):
        o += L(7, -28 + i * 9, 12, -28 + i * 9, INK, 1.8)
    o += sonne_klein(-26, -18) + G(P("M0 -10 V10 M-8.7 -5 L8.7 5 M-8.7 5 L8.7 -5", "none", "#3f86d6", 2.8), 28, -16)
    return o


def sonne_klein(x, y, r=7):
    o = "".join(L(x + math.cos(a) * (r + 3), y + math.sin(a) * (r + 3), x + math.cos(a) * (r + 7), y + math.sin(a) * (r + 7), "#f2a81d", 2.4)
                for a in [i * math.pi / 4 for i in range(8)])
    return o + C(x, y, r, "#f6c445", INK, 2)


def ic_schmerz(haut="#f2c9a0"):
    finger = "M-12 40 L-12 -24 C-12 -36 12 -36 12 -24 L12 40 Z"
    o = form(finger, haut, dunkel(haut, .14), dx=-2, dy=0, sw=2.6)
    o += form(d_rr(-16, -8, 32, 18, 5), "#f3c79a", "#e2b07e", dx=0, dy=-1.5, sw=2.2,
              innen=R(-6, -6, 12, 14, "#ead8b8", 2, None) + "".join(C(-3 + (i % 3) * 3, -3 + (i // 3) * 4, .8, "#c79a6c", None) for i in range(9)))
    for sx in (-1, 1):
        o += P(f"M{sx * 22} -26 L{sx * 30} -20 L{sx * 24} -14 L{sx * 32} -8", "none", "#e2513b", 2.6)
    return o


def ic_gleichgewicht():
    o = form(d_rr(-34, 30, 68, 8, 3), "#c8874a", dx=0, dy=-1.5, sw=2.2) + form("M-8 38 L8 38 L4 44 L-4 44 Z", "#94a3b8", sh=False, sw=2)
    o += kind(0, 30, .4, haut=1, haar="braun", frisur="kurz", shirt="#f6c445", arme=("zeigen", "zeigen"), mund="o")
    return o


def ic_koerpersinn():
    # Kind fasst sich mit geschlossenen Augen an die Nase (Körpersinn)
    hc = HAUT[2]
    o = ""
    o += form("M-26 40 C-26 22 -16 14 0 14 C16 14 26 22 26 40 Z", "#8b5cf6", dx=-3, dy=0, sw=2.4)
    o += form(d_kreis(0, -6, 20), hc, dunkel(hc, .1), dx=-2, dy=-2, sw=2.4)
    o += form("M-21 -4 C-24 -30 20 -34 21 -6 C14 -18 -12 -20 -21 -4 Z", "#2b2321", dx=-1, dy=-1, sw=2.2)
    o += P("M-11 -4 Q-7 -1 -3 -4 M5 -4 Q9 -1 13 -4", "none", INK, 2.2)
    o += P("M-4 8 Q0 10 4 8", "none", INK, 2)
    o += P("M22 40 L26 20 L6 4", "none", INK, 12) + P("M22 40 L26 20 L6 4", "none", "#8b5cf6", 7.5)
    o += P("M26 20 L6 4", "none", INK, 11) + P("M26 20 L6 4", "none", hc, 6.5)
    o += C(4, 3, 5, hc, INK, 2)
    return o


def ic_inneres():
    herz = "M0 30 C-22 14 -34 2 -34 -12 C-34 -24 -24 -32 -14 -32 C-6 -32 -2 -28 0 -22 C2 -28 6 -32 14 -32 C24 -32 34 -24 34 -12 C34 2 22 14 0 30 Z"
    o = form(herz, "#e2513b", dx=-3, dy=-3, sw=2.6, hl=(-18, -18, 6, 4, -30))
    o += P("M-30 4 L-12 4 L-6 -8 L2 16 L8 0 L30 0", "none", "#ffffff", 4) + P("M-30 4 L-12 4 L-6 -8 L2 16 L8 0 L30 0", "none", INK, 1.6)
    return o


SINNE = [("Sehen", "Augen", ic_auge, "#dbe8fb"), ("Hören", "Ohren", ic_ohr, "#fbe1dc"), ("Riechen", "Nase", ic_nase, "#fdf0cf"),
         ("Schmecken", "Zunge", ic_zunge, "#fde0e6"), ("Tasten", "Haut", ic_hand, "#ddf2e4")]
SINNE2 = [("Temperatur", "Haut", ic_thermo, "#fdf0cf"), ("Schmerz", "fast überall", ic_schmerz, "#fbe1dc"),
          ("Gleichgewicht", "Innenohr", ic_gleichgewicht, "#e8e1fd"), ("Körpersinn", "Muskeln, Gelenke", ic_koerpersinn, "#dbe8fb"),
          ("Körperinneres", "Hunger, Durst, Herz", ic_inneres, "#fde0e6")]


def sinn_kreis(x, y, r, fn, bg):
    return form(d_kreis(x, y, r), bg, dunkel(bg, .05), dx=0, dy=0, sw=2.6, innen=G(fn(), x, y, r / 48))


@bild("sachunterricht/sinne", 720, 370)
def sinne():
    o = ""
    for row, (liste, titel, y) in enumerate([(SINNE, "Die fünf klassischen Sinne", 100), (SINNE2, "Weitere Sinne", 268)]):
        tw = TW(titel, 14, 700)
        o += L(30, y - 78, 360 - tw / 2 - 12, y - 78, "#e3dccf", 2) + L(360 + tw / 2 + 12, y - 78, 690, y - 78, "#e3dccf", 2)
        o += T_(titel, 360, y - 73, 14, "#8b8478", weight=700)
        for i, (t, u, fn, bg) in enumerate(liste):
            x = 76 + i * 142
            o += sinn_kreis(x, y - 22, 38, fn, bg)
            o += T_(t, x, y + 40, 17, INK) + T_(u, x, y + 58, 12.5, "#6b7280", weight=700)
    return o


@bild("sachunterricht/sinne-karte")
def sinne_karte():
    o = ""
    alle = SINNE[:4] + [SINNE[4]]
    pos = [(60, 62), (150, 62), (240, 62), (105, 146), (195, 146)]
    for (t, u, fn, bg), (x, y) in zip(alle, pos):
        o += sinn_kreis(x, y, 40, fn, bg)
    return o


# ----------------------------------------------------------------------- Natur & Technik
def sonne(x, y, r=26, strahlen=10, f="#f6c445"):
    o = ""
    for i in range(strahlen):
        a = i * 2 * math.pi / strahlen - math.pi / 2
        o += L(x + math.cos(a) * (r + 7), y + math.sin(a) * (r + 7), x + math.cos(a) * (r + 17), y + math.sin(a) * (r + 17), "#f2a81d", 3.2)
    return o + kreis(x, y, r, f, "#f2b02a", hl=True, sw=2.6)


def wolke(x, y, s=1, f="#ffffff", sh="#e2e8f0"):
    d = "M-40 14 C-56 14 -56 -8 -40 -8 C-40 -26 -14 -32 -4 -18 C4 -36 36 -32 36 -10 C54 -12 56 14 40 14 Z"
    return G(form(d, f, sh, dx=0, dy=-3.5, sw=2.6), x, y, s)


def regen(x, y, n=4, f="#3f86d6", dx=12):
    return "".join(form(f"M{x + i * dx} {y + (i % 2) * 8} c-3 6 -5 9 -5 12 a5 5 0 0 0 10 0 c0 -3 -2 -6 -5 -12 Z", f, sh=False, sw=1.8) for i in range(n))


def verdunstung_land(x, y, k=1):
    """Baum mit zwei Verdunstungspfeilen (Verdunstung auch vom Land und von Pflanzen)."""
    o = L(x, y, x, y + 31 * k, "#7a5537", 5 * k) + kreis(x, y, 16 * k, "#3f9b5b", "#35864d", hl=False, sw=2.2 * k)
    for wx, wy in ((x - 12 * k, y - 25 * k), (x + 14 * k, y - 19 * k)):
        o += P(f"M{wx} {wy} c{-8 * k} {-13 * k} {8 * k} {-23 * k} 0 {-36 * k}", "none", "#f08a3c", 3 * k)
        o += P(f"M{wx - 6 * k} {wy - 30 * k} L{wx} {wy - 38 * k} L{wx + 6 * k} {wy - 30 * k}", "none", "#f08a3c", 3 * k)
    return o


@bild("sachunterricht/wasserkreislauf-gross", 600, 380)
def wasserkreislauf_gross():
    o = form(d_rr(0, 0, 600, 380, 18), "#eaf4fd", sh=False, st=None)
    inner = ""
    # Boden-Querschnitt und Grundwasser
    inner += P("M0 300 L600 300 L600 380 L0 380 Z", "#d7c3a0", None)
    inner += P("M226 340 C300 336 420 344 600 338 L600 380 L226 380 Z", "#8fc1ea", None)
    # Meer
    inner += P("M0 286 C60 280 130 292 226 284 L226 380 L0 380 Z", "#4f9fe0", None)
    inner += P("M20 300 q10 -5 20 0 q10 5 20 0 M100 312 q10 -5 20 0 q10 5 20 0 M40 330 q10 -5 20 0 q10 5 20 0", "none", "#bfe0fb", 2.4)
    # Land mit Berg
    land = "M218 300 C240 290 260 260 300 210 L370 120 L398 152 L432 100 L520 190 C548 220 580 240 600 246 L600 300 Z"
    inner += form(land, "#8fd19e", "#6fbf82", dx=-4, dy=0, st=None)
    inner += P("M432 100 L452 120 L440 118 L430 128 L422 118 L414 122 Z", "#ffffff", None)
    # Fluss vom Berg ins Meer
    inner += P("M418 150 C400 190 360 210 330 236 C300 262 260 280 226 290", "none", "#4f9fe0", 9)
    inner += P("M418 150 C400 190 360 210 330 236 C300 262 260 280 226 290", "none", "#7fbbec", 4)
    o += clip(d_rr(0, 0, 600, 380, 18), inner)
    o += L(0, 300, 600, 300, INK, 0)
    # Sonne, Wolken, Regen
    o += sonne(64, 64, 26)
    o += wolke(176, 108, .9)
    o += wolke(420, 62, 1.15, "#dfe7f0", "#c9d4e1")
    o += regen(396, 98, 5, "#3f86d6", 13)
    o += regen(184, 134, 3, "#3f86d6", 15)          # Regen auch über dem Meer
    o += verdunstung_land(550, 265)
    # Pfeile
    for x in (70, 110, 150):
        o += P(f"M{x} 266 C{x - 8} 250 {x + 8} 238 {x} 222 C{x - 8} 206 {x + 4} 196 {x} 182", "none", "#f08a3c", 3)
        o += P(f"M{x - 6} 188 L{x} 180 L{x + 6} 188", "none", "#f08a3c", 3)
    o += pfeil(228, 96, 352, 70, "#64748b", 3, 9, bogen=14)
    o += pfeil(498, 164, 498, 192, "#2d6cdf", 0, 1) if False else ""
    o += pfeil(300, 318, 360, 330, "#8a6a4a", 2.6, 7) + pfeil(470, 312, 470, 336, "#8a6a4a", 2.6, 7)
    o += pfeil(300, 352, 250, 352, "#2d6cdf", 2.6, 7)
    # Beschriftungen
    o += T_("Verdunsten", 110, 170, 16, "#c2410c")
    o += T_("Verdunsten", 592, 190, 14, "#c2410c", "end")
    o += T_("Niederschlag", 232, 160, 14, "#1e40af", "start")
    o += T_("Kondensieren", 176, 72, 16, "#1e40af")
    o += T_("Wind", 290, 70, 15, "#475569")
    o += T_("Niederschlag", 470, 132, 16, "#1e40af", "start")
    o += T_("Abfließen", 376, 252, 16, "#1e40af", weight=800)
    o += T_("Versickern", 524, 326, 15, "#6b4a2b")
    o += T_("Grundwasser", 380, 364, 14, "#1e40af", weight=700)
    o += T_("Meer", 70, 362, 16, "#ffffff")
    return o


@bild("sachunterricht/wasserkreislauf")
def wasserkreislauf():
    o = form(d_rr(0, 0, 300, 200, 18), "#eaf4fd", sh=False, st=None)
    inner = P("M0 160 C40 154 80 164 130 156 L130 200 L0 200 Z", "#4f9fe0", None)
    inner += form("M124 200 L124 158 C150 140 180 90 220 62 L250 86 L262 74 L300 110 L300 200 Z", "#8fd19e", "#6fbf82", dx=-3, dy=0, st=None)
    inner += P("M220 62 L232 74 L222 72 L214 80 L210 72 Z", "#ffffff", None)
    inner += P("M240 100 C220 130 190 150 130 166", "none", "#4f9fe0", 6) + P("M240 100 C220 130 190 150 130 166", "none", "#7fbbec", 2.5)
    inner += P("M126 171 L300 171 L300 200 L126 200 Z", "#d7c3a0", None)          # Boden
    inner += P("M126 186 C180 182 240 190 300 184 L300 200 L126 200 Z", "#8fc1ea", None)  # Grundwasser
    o += clip(d_rr(0, 0, 300, 200, 18), inner)
    o += pfeil(238, 173, 238, 185, "#8a6a4a", 2, 5) + pfeil(192, 194, 158, 194, "#2d6cdf", 2, 5)
    o += regen(106, 86, 3, "#3f86d6", 9)
    o += verdunstung_land(276, 140, .55)
    o += sonne(40, 40, 16, 8)
    o += wolke(98, 70, .55)
    o += wolke(224, 32, .62, "#dfe7f0", "#c9d4e1") + regen(210, 52, 4, "#3f86d6", 10)
    for x in (40, 66, 92):
        o += P(f"M{x} 150 C{x - 5} 140 {x + 5} 132 {x} 122 C{x - 5} 112 {x + 3} 106 {x} 98", "none", "#f08a3c", 2.4)
        o += P(f"M{x - 4} 102 L{x} 96 L{x + 4} 102", "none", "#f08a3c", 2.4)
    o += pfeil(130, 60, 188, 40, "#64748b", 2.4, 7, bogen=8)
    return o


def lampe(x, y, s=1, an=False):
    o = ""
    if an:
        o += C(0, -30, 26, "#fde68a", None, extra=' opacity=".55"') + C(0, -30, 18, "#fef3c7", None, extra=' opacity=".8"')
    glas = "M-12 -16 C-18 -24 -18 -44 0 -46 C18 -44 18 -24 12 -16 Z"
    o += form(glas, "#fff7d6" if an else "#ffffff", "#f3e8b5" if an else "#e5e7eb", dx=-2, dy=-2, sw=2.2,
              innen=P("M-4 -18 L-4 -30 L0 -34 L4 -30 L4 -18", "none", "#f08a3c" if an else "#9ca3af", 1.8))
    o += form(d_rr(-11, -18, 22, 14, 2), "#a8a29e", sh=False, sw=2.2, innen="".join(L(-11, -14 + i * 4, 11, -12 + i * 4, "#78716c", 1.4) for i in range(3)))
    o += form(d_rr(-16, -6, 32, 8, 2.5), "#7c5a3a", sh=False, sw=2.2)
    return G(o, x, y, s)


def flachbatterie(x, y, s=1):
    o = form(d_rr(-38, -30, 76, 44, 5), "#2d6cdf", "#1b4aa3", dx=-3, dy=0, sw=2.4,
             innen=R(-38, -30, 76, 10, "#f6c445", 0, None) + T("4,5 V", 0, 4, 15, "#ffffff", "middle", 800))
    o += form("M-22 -30 L-22 -42 L-14 -42 L-14 -30 Z", "#d9a21b", sh=False, sw=2)   # kurze Lasche (+)
    o += form("M14 -30 L14 -56 L22 -56 L22 -30 Z", "#d9a21b", sh=False, sw=2)       # lange Lasche (−)
    o += T("+", -32, -40, 14, "#e2513b", "middle", 800) + T("−", 32, -46, 14, "#2d6cdf", "middle", 800)
    return G(o, x, y, s)


def schalter(x, y, s=1, zu=False):
    o = form(d_rr(-30, -6, 60, 12, 3), "#e7d3b0", dx=0, dy=-1.5, sw=2.2)
    o += C(-22, -6, 4, "#d9a21b", INK, 1.8) + C(22, -6, 4, "#d9a21b", INK, 1.8)
    if zu:
        o += P("M-22 -8 L22 -9", "none", INK, 6) + P("M-22 -8 L22 -9", "none", "#cbd5e1", 3)
    else:
        o += P("M-22 -8 L12 -32", "none", INK, 6) + P("M-22 -8 L12 -32", "none", "#cbd5e1", 3)
    o += C(-22, -8, 3, "#64748b", INK, 1.6)
    return G(o, x, y, s)


def kabel(d, farbe):
    return P(d, "none", INK, 6) + P(d, "none", farbe, 3.2)


def stromkreis_szene(zu=True):
    o = form(d_rr(14, 150, 272, 20, 6), "#d9b48a", "#c79c6c", dx=0, dy=-3, sw=2.4)
    o += flachbatterie(76, 144, 1)
    o += schalter(150, 150, 1, zu)
    o += lampe(232, 150, 1.25, zu)
    o += kabel("M58 102 C54 66 150 60 214 112 C220 118 220 132 224 138", "#e2513b")   # + zur Lampe
    o += kabel("M94 88 C104 110 112 140 128 142", "#2d6cdf")                           # − zum Schalter
    o += kabel("M172 142 C196 160 230 166 244 140", "#2d6cdf")                        # Schalter zur Lampe
    return o


@bild("sachunterricht/stromkreis")
def stromkreis():
    return schatten(150, 176, 130, 6) + stromkreis_szene(True)


@bild("sachunterricht/stromkreis-gross", 660, 300)
def stromkreis_gross():
    o = G(stromkreis_szene(False), 10, 20) + G(stromkreis_szene(True), 350, 20)
    o += L(330, 30, 330, 270, "#e5e7eb", 2, ' stroke-dasharray="5 6"')
    o += T_("Schalter offen: Die Lampe bleibt aus.", 160, 230, 15, INK) + T_("Der Stromkreis ist unterbrochen.", 160, 252, 13, "#5b6472", weight=700)
    o += T_("Schalter zu: Die Lampe leuchtet.", 500, 230, 15, INK) + T_("Der Stromkreis ist geschlossen.", 500, 252, 13, "#5b6472", weight=700)
    return o


@bild("sachunterricht/feuerdreieck", 600, 400)
def feuerdreieck():
    o = ""
    A, B, Cc = (300, 40), (90, 340), (510, 340)
    d = f"M{A[0]} {A[1]} L{B[0]} {B[1]} L{Cc[0]} {Cc[1]} Z"
    o += P(d, "#fff4e6", None) + P(d, "none", "#f08a3c", 10) + P(d, "none", INK, 2.6) if False else ""
    o += P(d, "#fff4e6", "#f08a3c", 12) + P(d, "none", INK, 2.4)
    # Flamme in der Mitte
    fl = "M300 140 C330 176 352 196 352 236 C352 268 330 290 300 290 C270 290 248 268 248 236 C248 214 260 200 270 186 C272 204 280 212 290 214 C284 190 286 166 300 140 Z"
    o += form(fl, "#f08a3c", "#e2513b", dx=-4, dy=-4, innen=P("M300 206 C318 228 326 244 322 262 C318 276 308 282 300 282 C288 282 278 272 280 256 C282 240 292 228 300 206 Z", "#f6c445", None))
    o += T_("richtiges Mengenverhältnis", 300, 318, 16, "#9a3412", weight=800)
    # Seitenbeschriftungen (parallel zu den Seiten)
    o += G(T_("Sauerstoff", 0, 0, 22, INK), 162, 166, 1, -55)
    o += G(T_("Zündtemperatur", 0, 0, 22, INK), 438, 166, 1, 55)
    o += T_("brennbares Material", 300, 378, 22, INK)
    # kleine Symbole
    o += G(form(d_rr(-16, -6, 32, 12, 4), "#b4652f", sw=2) + form(d_rr(-12, -16, 24, 10, 4), "#c8874a", sw=2), 300, 352) if False else ""
    return o


@bild("sachunterricht/kompass", 240, 160)
def kompass():
    o = schatten(120, 150, 70, 6)
    o += kreis(120, 80, 66, "#94a3b8", "#64748b", hl=False, sw=2.6)
    o += form(d_kreis(120, 80, 56), "#ffffff", "#eef2f7", dx=-2, dy=-2, sw=2.2)
    for i in range(36):
        a = math.radians(i * 10)
        l = 7 if i % 9 == 0 else 3.5
        o += L(120 + math.sin(a) * 54, 80 - math.cos(a) * 54, 120 + math.sin(a) * (54 - l), 80 - math.cos(a) * (54 - l), INK, 1.6 if i % 9 else 2.2)
    for t, (dx, dy) in [("N", (0, -38)), ("O", (38, 5)), ("S", (0, 46)), ("W", (-38, 5))]:
        o += T_(t, 120 + dx, 80 + dy, 14, "#e2513b" if t == "N" else INK)
    o += G(P("M0 -36 L8 0 L-8 0 Z", "#e2513b", INK, 2) + P("M0 36 L8 0 L-8 0 Z", "#e5e7eb", INK, 2) + C(0, 0, 4, "#64748b", INK, 1.8), 120, 80, 1, 18)
    return o


@bild("sachunterricht/kompassrose", 400, 400)
def kompassrose():
    o = C(200, 200, 150, "#f8fafc", "#cbd5e1", 2)
    o += C(200, 200, 118, "none", "#e2e8f0", 1.6)
    # Nebenrichtungen
    for i, a in enumerate((45, 135, 225, 315)):
        o += G(P("M0 -96 L14 -14 L0 0 Z", "#cbd5e1", INK, 2) + P("M0 -96 L-14 -14 L0 0 Z", "#94a3b8", INK, 2), 200, 200, 1, a)
    # Hauptrichtungen
    for a in (0, 90, 180, 270):
        hell_, dunk = ("#f87171", "#e2513b") if a == 0 else ("#e2e8f0", "#475569")
        o += G(P("M0 -138 L18 -18 L0 0 Z", hell_, INK, 2.2) + P("M0 -138 L-18 -18 L0 0 Z", dunk, INK, 2.2), 200, 200, 1, a)
    o += C(200, 200, 9, "#ffffff", INK, 2.2)
    for t, a, r in [("N", 0, 168), ("O", 90, 168), ("S", 180, 168), ("W", 270, 168), ("NO", 45, 132), ("SO", 135, 132), ("SW", 225, 132), ("NW", 315, 132)]:
        x, y = 200 + math.sin(math.radians(a)) * r, 200 - math.cos(math.radians(a)) * r + (9 if len(t) == 1 else 6)
        o += T_(t, x, y, 26 if len(t) == 1 else 17, "#e2513b" if t == "N" else INK)
    return o


# ----------------------------------------------------------------------- Pflanzen & Lebensräume
def huegel(y=170, f="#bfe3c6", w=300):
    return form(f"M-4 {y + 4} C{w * .3} {y - 12} {w * .7} {y - 6} {w + 4} {y} L{w + 4} {y + 40} L-4 {y + 40} Z", f, sh=False, st=None)


def boden_karte(o, y=176, w=300, h=200):
    return clip(d_rr(0, 0, w, h, 18), o)


@bild("sachunterricht/baum")
def baum_bild():
    o = schatten(150, 182, 130, 7)
    o += busch(52, 182) if False else ""
    o += uform([d_kreis(48, 162, 20), d_kreis(72, 156, 24), d_kreis(96, 166, 16)], "#5aae6e", "#46985a", dx=-3, dy=-3,
               innen=C(60, 152, 2.6, "#e2513b", None) + C(78, 146, 2.6, "#e2513b", None) + C(90, 160, 2.6, "#e2513b", None))
    o += laubbaum(150, 182, 1.08, fruechte="#e2513b")
    o += nadelbaum(240, 182, 1.0)
    o += gras_boden(20, 280, 182, "#4c9b5d", seed=3, h=10)
    return o


@bild("sachunterricht/fruehblueher")
def fruehblueher():
    o = schatten(150, 182, 120, 6)
    o += schneegloeckchen2(62, 182, 92, 1.12)
    o += schneegloeckchen2(90, 182, 74, 1.0)
    o += krokus2(132, 182, 62, "#8b5cf6", 1.1) + krokus2(160, 182, 54, "#f6c445", 1.0) + krokus2(184, 182, 58, "#ffffff", 1.05)
    o += tulpe2(230, 182, 104, "#e2513b", 1.05)
    o += gras_boden(30, 270, 182, "#4c9b5d", seed=4, h=12)
    return o


@bild("sachunterricht/wiese")
def wiese():
    o = schatten(150, 184, 136, 7)
    o += gras_boden(14, 286, 184, "#4c9b5d", seed=6, h=26)
    o += gaensebluemchen(46, 184, 64, 1.1) + gaensebluemchen(206, 184, 54, 1.0)
    o += gaensebluemchen(110, 184, 80, 1.0, "#f6c445", "#e08a3a", 10)  # Hahnenfuß-artig
    o += tulpe2(160, 184, 70, "#8b5cf6", .9)
    o += G(stiel(0, 0, 0, -86, 4) + "".join(G(form("M0 0 C4 -3 5 -9 0 -12 C-5 -9 -4 -3 0 0 Z", "#e2513b", "#c23a27", dx=-1, dy=-1, sw=1.6), 0, -86, 1, a) for a in range(0, 360, 60)) + C(0, -86, 3.6, "#22252b", None), 252, 184)
    o += gras_boden(14, 286, 184, "#3f8f52", seed=9, h=18)
    o += schmetterling2(150, 52, .95, rot=-10) + marienkaefer2(226, 120, .7, 30)
    return o


@bild("sachunterricht/wald")
def wald():
    o = schatten(150, 184, 138, 7)
    o += nadelbaum(48, 184, .92, "#2a7048") + nadelbaum(256, 184, 1.0, "#2f7d4f")
    o += laubbaum(150, 184, 1.02, "#4caf6e")
    o += nadelbaum(92, 184, .7, "#337f52")
    o += eichhoernchen2(204, 184, .7)
    o += pilz2(112, 184, .8) + pilz2(124, 184, .55, "#b4652f")
    o += gras_boden(10, 290, 184, "#4c9b5d", seed=11, h=10)
    return o


@bild("sachunterricht/teich")
def teich():
    o = schatten(150, 184, 136, 7)
    wasser = "M24 150 C24 118 80 104 150 104 C220 104 276 118 276 150 C276 176 220 186 150 186 C80 186 24 176 24 150 Z"
    o += form(wasser, "#8cc9ef", "#6fb6e6", dx=0, dy=3, sw=2.6,
              innen=P("M60 140 q10 -5 20 0 q10 5 20 0 M190 162 q10 -5 20 0 q10 5 20 0", "none", "#c7e5f8", 2.4))
    o += G(form(d_ell(0, 0, 18, 9), "#5fb35f", "#4a9a4a", dx=-1.5, dy=-1.5, sw=2.2) + P("M0 0 L16 -6", "none", "#8cc9ef", 4), 92, 158)
    o += G(form(d_ell(0, 0, 14, 7), "#5fb35f", "#4a9a4a", dx=-1.5, dy=-1.5, sw=2.2) + P("M0 0 L-12 -5", "none", "#8cc9ef", 3.4)
           + "".join(G(form("M0 0 C3 -3 3 -9 0 -12 C-3 -9 -3 -3 0 0 Z", "#ffffff", "#f3d7e3", dx=-1, dy=0, sw=1.6), 0, -2, 1, a) for a in (-40, -15, 15, 40)), 112, 168)
    o += ente2(176, 138, .9)
    o += fisch2(222, 166, .62, flip=True)
    o += frosch2(70, 186, .7)
    for x, h in [(26, 94), (38, 112), (262, 104), (276, 86)]:
        o += stiel(x, 160, x + 2, 160 - h, 2, "#5b8a3a", 2.6)
        o += form(d_rr(x - 3.5 + 2, 160 - h - 4, 7, 26, 3.5), "#7a4a2a", sh=False, sw=2)
    return o


@bild("sachunterricht/keimling")
def keimling():
    o = form("M14 128 C80 120 220 120 286 128 L286 176 C220 184 80 184 14 176 Z", "#c9a074", "#b88b5e", dx=0, dy=3, sw=2.6,
             innen=flecken(16, 2, (30, 136, 270, 172), "#a77b4e", (1.4, 2.4)))
    # Samen im Boden mit Wurzeln, Keimling oben
    o += P("M150 150 C148 158 146 166 140 172 M150 150 C152 160 158 166 164 170 M150 150 L150 174", "none", "#f1e4cc", 2.2)
    o += P("M150 150 C148 158 146 166 140 172 M150 150 C152 160 158 166 164 170 M150 150 L150 174", "none", INK, 0)
    o += form(d_ell(150, 146, 13, 9), "#e3c08a", "#c9a06a", dx=-1.5, dy=-1.5, sw=2.2, innen=L(150, 138, 150, 154, "#b08458", 1.6))
    o += stiel(150, 140, 150, 74, 6, "#5aa65a", 3.4)
    o += G(form("M0 0 C10 -14 30 -16 40 -6 C30 6 12 8 0 0 Z", "#5fb35f", "#4a9a4a", dx=-2, dy=-1.5, sw=2.4), 151, 76, 1, -12)
    o += G(form("M0 0 C10 -14 30 -16 40 -6 C30 6 12 8 0 0 Z", "#5fb35f", "#4a9a4a", dx=-2, dy=-1.5, sw=2.4), 149, 78, 1, 192)
    o += sonne(250, 46, 20, 8)
    return o


def pflanze(x, y, s=1, mit_wurzel=True):
    o = ""
    if mit_wurzel:
        w = ""
        for d in ["M0 0 L0 54", "M0 8 C-14 16 -26 26 -34 42", "M0 10 C14 18 24 28 32 44", "M0 22 C-8 30 -14 40 -16 54", "M0 24 C8 32 14 42 18 54",
                  "M-20 30 L-28 34", "M22 32 L30 36", "M-30 38 L-36 50", "M28 40 L36 50"]:
            w += P(d, "none", INK, 5.2) + P(d, "none", "#b9875a", 2.4)
        o += w
    o += stiel(0, 0, 0, -132, 4, "#2f8a55", 4.2)
    o += G(form("M0 0 C14 -16 44 -20 62 -6 C44 8 16 10 0 0 Z", GR, GRD, dx=-2.5, dy=-2, sw=2.4, innen=P("M4 -1 L56 -6 M20 -2 l8 -8 M34 -4 l8 -8 M22 -1 l8 6 M36 -3 l8 6", "none", GRD, 1.6)), 1, -48, 1, -14)
    o += G(form("M0 0 C14 -16 44 -20 62 -6 C44 8 16 10 0 0 Z", GR, GRD, dx=-2.5, dy=-2, sw=2.4, innen=P("M4 -1 L56 -6 M20 -2 l8 -8 M34 -4 l8 -8 M22 -1 l8 6 M36 -3 l8 6", "none", GRD, 1.6)), -1, -84, 1, 196)
    bl = ""
    for i in range(6):
        bl += G(form("M0 0 C12 -6 16 -24 0 -30 C-16 -24 -12 -6 0 0 Z", "#e2513b", "#c23a27", dx=-2, dy=-2, sw=2.2), 0, -150, 1, i * 60)
    bl += kreis(0, -150, 9, "#f6c445", sw=2.2)
    o += bl
    return G(o, x, y, s)


@bild("sachunterricht/pflanze-teile", 520, 400)
def pflanze_teile():
    o = form(d_rr(0, 252, 520, 148, 0), "#ead8b8", sh=False, st=None)
    o += L(0, 252, 520, 252, "#b08458", 3)
    o += flecken(30, 5, (20, 262, 500, 392), "#d7bf95", (1.4, 2.6))
    o += pflanze(260, 252, 1.45)
    o += zeiger(390, 42, 288, 36, "Blüte", "start", 20)
    o += zeiger(390, 166, 330, 170, "Blatt", "start", 20)
    o += zeiger(130, 220, 257, 220, "Stängel", "end", 20)
    o += zeiger(390, 318, 302, 306, "Wurzel", "start", 20)
    return o


@bild("sachunterricht/fotosynthese", 680, 430)
def fotosynthese():
    o = form(d_rr(0, 0, 680, 430, 18), "#eef6fd", sh=False, st=None)
    o += clip(d_rr(0, 0, 680, 430, 18), P("M0 300 L680 300 L680 430 L0 430 Z", "#e2cba4", None) + flecken(30, 7, (10, 310, 670, 420), "#cdb388", (1.4, 2.6)))
    o += L(0, 300, 680, 300, "#b08458", 3)
    o += sonne(86, 82, 34)
    o += pflanze(390, 300, 1.25)
    # Licht
    for i, (x1, y1, x2, y2) in enumerate([(122, 104, 416, 214), (128, 92, 420, 168), (116, 116, 364, 222)]):
        o += pfeil(x1, y1, x2, y2, "#f2a81d", 3.2, 10)
    o += T_("Licht", 210, 120, 19, "#b45309")
    # CO2 hinein
    o += pfeil(600, 168, 470, 176, "#64748b", 3.2, 10)
    o += T_("Kohlenstoffdioxid", 586, 150, 17, "#334155") + T_("aus der Luft", 586, 200, 13, "#64748b", weight=700)
    # O2 hinaus
    o += pfeil(440, 120, 560, 70, "#2d9fd6", 3.2, 10, bogen=-14)
    o += T_("Sauerstoff", 600, 58, 17, "#1d74a8", "middle") + T_("an die Luft", 600, 80, 13, "#64748b", weight=700) if False else ""
    o += T_("Sauerstoff", 572, 52, 17, "#1d74a8", "start") if False else ""
    o += T_("Sauerstoff", 566, 72, 17, "#1d74a8", "start") + T_("an die Luft", 566, 92, 13, "#64748b", "start", 700)
    # Wasser hinauf
    o += pfeil(390, 360, 390, 250, "#2d6cdf", 3.4, 10)
    o += T_("Wasser", 270, 332, 17, "#1e40af") + T_("aus dem Boden", 270, 352, 13, "#64748b", weight=700)
    # Zucker im Blatt
    o += form(d_rr(406, 210, 62, 24, 12), "#ffffff", sh=False, sw=2) + T_("Zucker", 437, 227, 14, "#166534")
    # Gleichung
    o += form(d_rr(60, 378, 560, 40, 12), "#ffffff", sh=False, sw=2.2)
    a_, b_ = "Wasser + Kohlenstoffdioxid", "Zucker + Sauerstoff"
    wa, wb = TW(a_, 17), TW(b_, 17)
    x0 = 340 - (wa + wb + 100) / 2
    o += T_(a_, x0, 404, 17, INK, "start") + pfeil(x0 + wa + 14, 398, x0 + wa + 86, 398, INK, 2.4, 8) + T_("Licht", x0 + wa + 50, 390, 12, "#b45309", weight=700)
    o += T_(b_, x0 + wa + 100, 404, 17, INK, "start")
    return o


@bild("sachunterricht/fotosynthese-karte")
def fotosynthese_karte():
    o = sonne(56, 52, 22, 9)
    o += G(pflanze(0, 0, 1, mit_wurzel=False), 180, 186, .82)
    for x1, y1, x2, y2 in [(80, 64, 166, 112), (84, 54, 176, 92)]:
        o += pfeil(x1, y1, x2, y2, "#f2a81d", 2.8, 8)
    o += pfeil(200, 100, 262, 66, "#2d9fd6", 2.8, 8, bogen=-6)
    o += ""
    o += schatten(180, 188, 70, 5)
    return o


@bild("sachunterricht/nahrungskette")
def nahrungskette():
    o = schatten(150, 168, 132, 6)
    o += G(form("M0 0 C14 -16 44 -20 62 -6 C44 8 16 10 0 0 Z", GR, GRD, dx=-2.5, dy=-2, sw=2.4, innen=P("M4 -1 L56 -6", "none", GRD, 1.6)), 8, 124, .82, -10)
    o += pfeil(68, 118, 92, 118, INK, 3, 8)
    o += raupe(160, 128, .9)
    o += pfeil(178, 118, 202, 118, INK, 3, 8)
    o += ast(204, 298, 150, blaetter=False)
    o += singvogel(252, 150, .78, **VOEGEL["kohlmeise"])
    return o


def ic_gras():
    o = ""
    for i, (x, h, a) in enumerate([(-22, 30, -12), (-12, 40, -4), (-2, 46, 4), (8, 38, 10), (18, 32, 16), (-28, 22, -20), (26, 24, 22)]):
        o += G(form(f"M-3 0 C-3 {-h * .5} -1 {-h * .8} 0 {-h} C1 {-h * .8} 3 {-h * .5} 3 0 Z", "#4caf6e", "#3a9a5a", dx=-1, dy=0, sw=1.8), x, 30, 1, a)
    return o


def ic_schlange():
    f = "#8a7a52"
    d = "M-36 20 C-36 4 -16 0 -4 8 C8 16 26 14 26 0 C26 -14 8 -16 4 -24"
    o = P(d, "none", INK, 13) + P(d, "none", f, 8.5) + P(d, "none", "#3a3020", 2.6, ' stroke-dasharray="5 5"')
    o += form(d_ell(6, -28, 10, 7), f, sh=False, sw=2.2) + C(9, -30, 1.8, INK, None)
    o += P("M15 -27 l7 -2 M22 -29 l3 -3 M22 -29 l3 1", "none", "#e2513b", 1.6)
    return o


def ic_bussard():
    return G(VOGELKOPF_BUSSARD(), -4, 4, .9)


def VOGELKOPF_BUSSARD():
    hk = uform([d_kreis(0, 0, 40)], "#8a5a36", "#6e4528", innen=P("M-10 10 C10 6 30 14 40 30 L40 60 L-30 60 C-30 40 -24 20 -10 10 Z", "#f1e4cc", None)
               + flecken(10, 4, (-6, 22, 34, 50), "#8a5a36", (2, 3.5)) + P("M-20 -26 C-6 -34 14 -32 24 -20", "none", "#5a3a22", 3))
    k = hk + C(12, -8, 7, "#f2c230", INK, 2) + C(13, -8, 4, INK, None) + C(14.4, -9.4, 1.4, "#fff", None)
    k += P("M28 -14 C40 -18 54 -12 56 2 C56 12 50 18 44 20 C46 10 42 4 34 4 L28 4 Z", "#3a3530", INK, 2.4)
    k += P("M26 -14 C30 -18 36 -16 36 -10 L28 -4 Z", "#f2c230", INK, 2)
    return k


@bild("sachunterricht/nahrungskette-gross", 660, 226)
def nahrungskette_gross():
    o = T_("Der Pfeil bedeutet: wird gefressen von", 330, 26, 14, "#6b7280", weight=700)
    stufen = [("Gras", "Erzeuger", ic_gras, "#ddf2e4"), ("Maus", "Pflanzenfresser", lambda: maus(0, 14, .9), "#eef0f4"),
              ("Schlange", "Fleischfresser", ic_schlange, "#f3ecdc"), ("Mäusebussard", "Fleischfresser", lambda: G(VOGELKOPF_BUSSARD(), -6, 6, .85), "#f6e7d6")]
    for i, (t, u, fn, bg) in enumerate(stufen):
        x = 84 + i * 164
        o += form(d_kreis(x, 104, 54), bg, sh=False, sw=2.6, innen=G(fn(), x, 104))
        o += T_(t, x, 188, 18, INK) + T_(u, x, 208, 13, "#6b7280", weight=700)
        if i < 3:
            o += pfeil(x + 64, 104, x + 100, 104, INK, 3.4, 10)
    return o


# ----------------------------------------------------------------------- Ernährung
def brot(x, y, s=1):
    d = "M-50 0 C-56 -10 -52 -40 -20 -46 C0 -50 30 -48 46 -36 C58 -26 56 -6 50 0 Z"
    o = form(d, "#d8964f", "#b9773a", dx=-4, dy=-4, sw=2.6, hl=(-24, -34, 12, 5, -10),
             innen=P("M-26 -36 q6 10 2 22 M-4 -40 q6 10 2 22 M18 -38 q6 10 2 22", "none", "#f1c995", 3.2))
    return G(o, x, y, s)


def birne(x, y, s=1, f="#b9d34a"):
    d = "M0 -40 C8 -40 10 -30 12 -20 C14 -8 28 0 28 18 C28 34 14 42 0 42 C-14 42 -28 34 -28 18 C-28 0 -14 -8 -12 -20 C-10 -30 -8 -40 0 -40 Z"
    o = form(d, f, dunkel(f, .16), dx=-3, dy=-3, sw=2.4, hl=(-12, 10, 5, 9, 10))
    o += P("M0 -40 Q2 -48 6 -52", "none", "#6b4428", 2.6) + G(form("M0 0 C6 -4 14 -2 18 4 C12 8 4 6 0 0 Z", GR, GRD, dx=-1, dy=0, sw=1.8), 3, -46)
    return G(o, x, y, s)


def banane(x, y, s=1, rot=0):
    d = "M-40 -10 C-30 14 10 26 40 6 C44 2 46 -4 42 -6 C14 10 -18 4 -34 -16 Z"
    o = form(d, "#f6d44a", "#e0b72a", dx=-2, dy=-2.5, sw=2.4, innen=P("M-30 -6 C-12 8 14 10 36 0", "none", "#e0b72a", 1.8))
    o += P("M-34 -16 L-40 -22", "none", "#6b4428", 4) + C(42, -6, 2, "#4a3a28", None)
    return G(o, x, y, s, rot)


def kaese(x, y, s=1):
    d = "M-36 10 L-36 -10 L30 -30 L36 -10 L36 10 Z"
    o = form(d, "#f6c445", "#e0a92a", dx=-3, dy=-2, sw=2.4, innen=C(-14, 0, 5, "#e0a92a", None) + C(10, -4, 3.6, "#e0a92a", None) + C(22, 4, 4, "#e0a92a", None))
    o += P("M-36 -10 L36 -10", "none", INK, 2)
    return G(o, x, y, s)


def milchflasche(x, y, s=1):
    d = "M-14 -64 L14 -64 L14 -52 C14 -44 24 -38 24 -26 L24 30 C24 36 20 40 14 40 L-14 40 C-20 40 -24 36 -24 30 L-24 -26 C-24 -38 -14 -44 -14 -52 Z"
    o = form(d, "#ffffff", "#e3eaf2", dx=-3, dy=0, sw=2.6, hl=(-14, -10, 4, 18))
    o += form(d_rr(-16, -74, 32, 12, 4), "#2d6cdf", sh=False, sw=2.4)
    o += form(d_rr(-20, -6, 40, 26, 5), "#cfe0fb", sh=False, sw=2.2) + T("Milch", 0, 13, 12, "#1b4aa3", "middle", 800)
    return G(o, x, y, s)


def glas_wasser(x, y, s=1, voll=.7):
    d = "M-20 -40 L20 -40 L16 36 C16 40 12 42 8 42 L-8 42 C-12 42 -16 40 -16 36 Z"
    h = 82 * voll
    o = clip(d, P(d, "#ffffff", None) + R(-24, 42 - h, 48, h, "#a9d8f5", 0, None) + R(-24, 42 - h, 48, 3, "#7cc0ec", 0, None))
    o += P(d, "none", INK, 2.6) + L(-12, -32, -10, 26, "#ffffff", 3, ' opacity=".8"')
    return G(o, x, y, s)


def huhn(x, y, s=1):
    f = "#b8643a"
    o = ""
    for bx in (-6, 8):
        o += L(bx, -8, bx, 6, "#e0a92a", 3.2) + P(f"M{bx - 7} 7 L{bx} 5 L{bx + 7} 7 M{bx} 5 L{bx + 2} 9", "none", "#e0a92a", 2.4)
    o += form("M-46 -50 C-62 -62 -60 -86 -44 -80 C-46 -72 -40 -62 -30 -58 Z", "#3a3530", sh=False, sw=2.2)
    koerper = "M-40 -54 C-48 -30 -30 -6 0 -6 C26 -6 36 -24 32 -46 C30 -58 22 -66 18 -76 L2 -62 C-12 -56 -26 -62 -40 -54 Z"
    o += form(koerper, f, dunkel(f, .18), dx=-3, dy=-3, sw=2.6,
              innen=P("M-30 -40 C-20 -30 0 -30 12 -40 M-26 -30 C-16 -22 2 -22 10 -30", "none", dunkel(f, .28), 2))
    o += form("M-24 -46 C-14 -54 2 -50 6 -38 C-4 -30 -18 -34 -24 -46 Z", dunkel(f, .1), sw=2.2)
    o += form(d_kreis(22, -80, 15), f, dunkel(f, .18), dx=-2, dy=-2, sw=2.4)
    o += form("M14 -94 C14 -102 20 -104 22 -98 C24 -106 30 -106 30 -98 C34 -102 38 -98 34 -92 Z", "#e2513b", sh=False, sw=2)
    o += form("M30 -74 C36 -72 36 -64 30 -64 C28 -66 28 -72 30 -74 Z", "#e2513b", sh=False, sw=2)
    o += P("M36 -84 L46 -80 L36 -76 Z", "#f2c230", INK, 2) + C(26, -84, 2.4, INK, None)
    return G(o, x, y, s)


def ei(x, y, s=1, f="#f6ead8"):
    return G(form("M0 -14 C9 -14 12 0 12 4 C12 12 6 16 0 16 C-6 16 -12 12 -12 4 C-12 0 -9 -14 0 -14 Z", f, dunkel(f, .1), dx=-1.5, dy=-1.5, sw=2.2), x, y, s)


def teller(x, y, s=1, inhalt=""):
    o = form(d_ell(0, 0, 70, 22), "#ffffff", "#e5e7eb", dx=0, dy=-3, sw=2.6) + E(0, -1, 52, 15, "none", "#e5e7eb", 2)
    return G(o + inhalt, x, y, s)


def kartoffel(x, y, s=1):
    d = "M-22 -4 C-24 -16 -10 -22 4 -20 C18 -18 26 -10 24 2 C22 12 8 16 -6 14 C-18 12 -21 6 -22 -4 Z"
    return G(form(d, "#d6a96a", "#bf8f50", dx=-2, dy=-2, sw=2.4, innen=C(-8, -8, 1.6, "#9a6b3a", None) + C(8, -2, 1.6, "#9a6b3a", None) + C(-2, 6, 1.4, "#9a6b3a", None)), x, y, s)


@bild("sachunterricht/getreide")
def getreide():
    o = schatten(150, 184, 132, 7)
    for x, h, r in [(46, 150, -6), (70, 162, -1), (94, 148, 5)]:
        o += aehre2(x, 184, h, 1, "#e8b84a", r)
    o += moehre2(150, 140, 1.0, -10)
    o += kartoffel(206, 170, 1.15) + kartoffel(238, 176, .85)
    o += apfel(256, 146, 17)
    return o


@bild("sachunterricht/getreide-brot")
def getreide_brot():
    o = schatten(150, 186, 132, 7)
    for i, (x, h, r) in enumerate([(206, 154, -4), (228, 166, 4), (250, 150, 10)]):
        o += aehre2(x, 186, h, 1, "#e8b84a", r)
    o += brot(112, 184, 1.35)
    return o


@bild("sachunterricht/obst-gemuese")
def obst_gemuese():
    o = schatten(150, 184, 128, 7)
    o += moehre2(84, 128, 1.2, -14)
    o += birne(206, 140, 1.0)
    o += apfel(140, 154, 26)
    o += banane(220, 168, .75, -8) if False else ""
    return o


@bild("sachunterricht/milch")
def milch():
    o = schatten(150, 184, 110, 7)
    o += milchflasche(118, 142, 1.25)
    o += kaese(206, 172, 1.25)
    return o


@bild("sachunterricht/bauernhof")
def bauernhof():
    o = schatten(150, 186, 128, 7)
    o += form("M20 186 C80 176 220 176 284 186 Z", "#e6cf9a", sh=False, st=None)
    o += gras_boden(20, 280, 186, "#c9a54a", seed=2, h=10)
    o += huhn(142, 184, 1.2)
    o += ei(214, 178, 1.0) + ei(236, 180, .9, "#e9c9a0")
    return o


@bild("sachunterricht/ernaehrung")
def ernaehrung():
    o = schatten(146, 172, 116, 7)
    inh = apfel(-30, -14, 12) + G(moehre2(0, 0, .55, 70), 4, -8) + G(brot(0, 0, .42), 30, -2)
    inh += uform([d_kreis(24, -16, 8), d_kreis(32, -22, 7), d_kreis(38, -14, 7)], "#3fa36a", "#2f8a55", dx=-1.5, dy=-1.5) + L(30, -10, 30, 0, "#2f8a55", 4)
    o += teller(132, 150, 1.4, inh)
    o += glas_wasser(254, 130, .9)
    return o


@bild("sachunterricht/trinken")
def trinken():
    o = schatten(150, 184, 100, 7)
    o += glas_wasser(116, 140, 1.25, .75)
    d = "M-14 -66 L14 -66 L14 -56 C24 -48 26 -36 26 -24 L26 34 C26 40 22 44 16 44 L-16 44 C-22 44 -26 40 -26 34 L-26 -24 C-26 -36 -24 -48 -14 -56 Z"
    fl = clip(d, P(d, "#eef7fd", None) + R(-30, -20, 60, 70, "#a9d8f5", 0, None) + L(-16, -40, -14, 30, "#ffffff", 3, ' opacity=".8"'))
    fl += P(d, "none", INK, 2.6) + form(d_rr(-12, -78, 24, 14, 4), "#2d9fd6", sh=False, sw=2.4)
    o += G(fl, 196, 140, 1.15)
    o += G(form("M0 -10 c-5 8 -8 12 -8 17 a8 8 0 0 0 16 0 c0 -5 -3 -9 -8 -17 Z", "#2d9fd6", sh=False, sw=2), 64, 66, 1.2)
    o += G(form("M0 -10 c-5 8 -8 12 -8 17 a8 8 0 0 0 16 0 c0 -5 -3 -9 -8 -17 Z", "#2d9fd6", sh=False, sw=2), 252, 56, 1)
    return o


# ----------------------------------------------------------------------- Alltag, Technik, Gesellschaft
def mensch_symbol(farbe, geht=False):
    """Ampelmännchen als gefüllte Silhouette."""
    if geht:
        d = ("M-1 -17 C3 -17 6 -15 6 -11 L9 -4 L13 -2 L12 1 L6 -1 L5 -4 L4 2 L9 10 L6 12 L0 4 L-4 12 L-8 10 L-4 1 L-3 -7 "
             "L-7 -2 L-10 -4 L-5 -12 C-4 -15 -3 -17 -1 -17 Z")
        return C(1, -22, 4, farbe, None) + P(d, farbe, None)
    d = ("M-4 -16 L4 -16 C7 -16 8 -14 8 -11 L10 0 L7 1 L5 -8 L5 12 L1 12 L1 0 L-1 0 L-1 12 L-5 12 L-5 -8 L-7 1 L-10 0 L-8 -11 "
         "C-8 -14 -7 -16 -4 -16 Z")
    return C(0, -21, 4.2, farbe, None) + P(d, farbe, None)


@bild("sachunterricht/ampel")
def ampel():
    o = schatten(150, 186, 120, 7)
    # Autoampel
    o += form(d_rr(88, 80, 10, 106, 3), "#64748b", sh=False, sw=2.4)
    o += form(d_rr(66, 10, 54, 128, 12), "#2f3542", "#1f242e", dx=-3, dy=0, sw=2.6)
    for i, (f, an) in enumerate([("#e2513b", False), ("#f6c445", False), ("#2fbf6a", True)]):
        y = 32 + i * 40
        if an:
            o += C(93, y, 22, f, None, extra=' opacity=".25"')
        o += kreis(93, y, 15, f if an else dunkel(f, .55), dunkel(f, .7) if not an else dunkel(f, .2), hl=an, sw=2.2)
    # Fußgängerampel
    o += form(d_rr(203, 110, 10, 76, 3), "#64748b", sh=False, sw=2.4)
    o += form(d_rr(184, 30, 48, 92, 10), "#2f3542", "#1f242e", dx=-3, dy=0, sw=2.6)
    o += C(208, 54, 25, "#e2513b", None, extra=' opacity=".22"')
    o += form(d_rr(192, 38, 32, 32, 6), "#5a1d16", sh=False, sw=2, innen=G(mensch_symbol("#ff6b55"), 208, 58, 1.05))
    o += form(d_rr(192, 80, 32, 32, 6), "#123a24", sh=False, sw=2, innen=G(mensch_symbol("#2c6b47", True), 208, 100, 1.05))
    return o


@bild("sachunterricht/fahrrad")
def fahrrad():
    o = schatten(150, 178, 128, 6)
    def rad(cx):
        r = ""
        r += C(cx, 134, 40, "none", INK, 7.5) + C(cx, 134, 40, "none", "#3a3f4a", 4)
        r += C(cx, 134, 33, "none", "#cbd5e1", 2)
        for i in range(12):
            a = math.radians(i * 30)
            r += L(cx, 134, cx + math.cos(a) * 33, 134 + math.sin(a) * 33, "#94a3b8", 1.2)
        for a in (40, 220):  # Speichenreflektoren (gelb, 2 je Rad)
            aa = math.radians(a)
            r += G(form(d_rr(-6, -2.5, 12, 5, 2.5), "#f6c445", sh=False, sw=1.4), cx + math.cos(aa) * 22, 134 + math.sin(aa) * 22, 1, a)
        r += C(cx, 134, 5, "#94a3b8", INK, 2)
        return r
    o += rad(72) + rad(228)
    rahmen = "M72 134 L120 82 L196 82 L228 134 M120 82 L140 134 L196 82 M140 134 L72 134"
    o += P(rahmen, "none", INK, 8.5) + P(rahmen, "none", "#2d6cdf", 4.6)
    o += P("M196 82 L190 62 L206 58", "none", INK, 7) + P("M196 82 L190 62 L206 58", "none", "#64748b", 3.4)  # Lenker
    o += form(d_rr(102, 66, 32, 8, 4), "#2f3542", sh=False, sw=2) + L(120, 74, 120, 82, INK, 3)                # Sattel
    o += P("M30 128 C34 96 60 88 80 92", "none", INK, 6) + P("M30 128 C34 96 60 88 80 92", "none", "#94a3b8", 2.6) if False else ""
    o += P("M38 128 A36 36 0 0 1 96 104", "none", INK, 6) + P("M38 128 A36 36 0 0 1 96 104", "none", "#cbd5e1", 2.6)    # Schutzblech hinten
    o += P("M206 104 A36 36 0 0 1 262 122", "none", INK, 6) + P("M206 104 A36 36 0 0 1 262 122", "none", "#cbd5e1", 2.6)  # vorne
    o += C(140, 134, 9, "#94a3b8", INK, 2.2) + L(140, 134, 150, 150, INK, 3.4) + form(d_rr(144, 148, 16, 6, 2), "#2f3542", sh=False, sw=1.8, innen=R(146, 149, 4, 4, "#f6c445", 0, None) + R(154, 149, 4, 4, "#f6c445", 0, None))
    # Licht vorne weiß + Reflektor
    o += form(d_rr(206, 64, 14, 12, 4), "#f1f5f9", sh=False, sw=2) + P("M220 66 L240 60 L240 80 L220 74 Z", "#fef9c3", None, extra=' opacity=".7"')
    # Rücklicht rot + Rückstrahler
    o += form(d_rr(28, 112, 10, 10, 3), "#e2513b", sh=False, sw=2) + form(d_rr(26, 100, 8, 8, 2), "#b91c1c", sh=False, sw=1.8)
    # Klingel
    o += C(202, 56, 4.4, "#cbd5e1", INK, 1.8)
    return o


@bild("sachunterricht/feuer")
def feuer():
    o = schatten(150, 182, 86, 7)
    for r in (-16, 16):
        o += G(form(d_rr(-50, -9, 100, 18, 9), "#8a5a3b", "#6e4528", dx=0, dy=-2.5, sw=2.4, innen=C(44, 0, 6, "#c9a074", None)), 150, 168, 1, r)
    fl = "M150 34 C176 66 206 92 206 130 C206 160 182 176 150 176 C118 176 94 160 94 130 C94 108 108 92 118 78 C120 98 128 108 140 112 C132 84 136 60 150 34 Z"
    o += form(fl, "#f08a3c", "#e2513b", dx=-5, dy=-5, sw=2.6,
              innen=P("M150 96 C168 118 178 134 174 152 C170 166 160 172 150 172 C138 172 128 164 128 150 C128 132 140 118 150 96 Z", "#f6c445", None)
              + P("M150 132 C158 142 162 152 158 162 C154 168 146 168 142 162 C140 152 144 142 150 132 Z", "#fff3c4", None))
    return o


@bild("sachunterricht/feuerwehr")
def feuerwehr():
    o = schatten(150, 180, 136, 7)
    o += form("M22 150 L22 92 C22 86 26 82 32 82 L184 82 L184 150 Z", "#e2513b", "#c23a27", dx=-3, dy=-3, sw=2.6,
              innen="".join(form(d_rr(34 + i * 37, 96, 30, 22, 4), "#f1f5f9", "#dbe2ea", dx=-1, dy=-1, sw=2) for i in range(4))
              + R(22, 126, 162, 8, "#f1f5f9", 0, None))
    o += form("M184 150 L184 70 L236 70 C246 70 252 76 256 86 L276 118 C280 124 280 130 280 136 L280 150 Z", "#e2513b", "#c23a27", dx=-3, dy=-3, sw=2.6,
              innen=P("M196 82 L236 82 L258 118 L196 118 Z", "#cfe0fb", None) + R(184, 126, 96, 8, "#f1f5f9", 0, None))
    o += P("M196 82 L236 82 L258 118 L196 118 Z", "none", INK, 2.2)
    # Leiter
    o += P("M30 76 L170 60 M30 84 L170 68", "none", INK, 5.5) + P("M30 76 L170 60 M30 84 L170 68", "none", "#cbd5e1", 2.4)
    o += "".join(L(40 + i * 16, 75 - i * 1.83, 40 + i * 16, 83 - i * 1.83, "#94a3b8", 2) for i in range(9))
    # Blaulicht
    o += form(d_rr(206, 58, 26, 12, 5), "#3f86d6", sh=False, sw=2.2) + C(219, 58, 20, "#3f86d6", None, extra=' opacity=".18"')
    for a in (-40, -90, -140):
        aa = math.radians(a)
        o += L(219 + math.cos(aa) * 16, 58 + math.sin(aa) * 16, 219 + math.cos(aa) * 24, 58 + math.sin(aa) * 24, "#3f86d6", 2.6)
    o += form(d_rr(262, 128, 16, 8, 3), "#fef3c7", sh=False, sw=1.8)
    for x in (66, 146, 236):
        o += kreis(x, 154, 18, "#2f3542", "#1f242e", hl=False, sw=2.6) + C(x, 154, 7.5, "#cbd5e1", INK, 2)
    o += T_("112", 104, 145, 0.1, "#fff") if False else ""
    return o


@bild("sachunterricht/erste-hilfe")
def erste_hilfe():
    o = schatten(150, 182, 120, 7)
    o += form("M110 60 C110 44 120 40 150 40 C180 40 190 44 190 60", "none", INK, 0) if False else ""
    o += P("M118 64 L118 50 C118 42 124 38 132 38 L168 38 C176 38 182 42 182 50 L182 64", "none", INK, 9) + P("M118 64 L118 50 C118 42 124 38 132 38 L168 38 C176 38 182 42 182 50 L182 64", "none", "#b91c1c", 5)
    o += form(d_rr(58, 60, 184, 120, 16), "#e2513b", "#c23a27", dx=-4, dy=-4, sw=2.8, innen=R(58, 100, 184, 6, "#c23a27", 0, None))
    o += form("M138 82 L162 82 L162 104 L184 104 L184 128 L162 128 L162 150 L138 150 L138 128 L116 128 L116 104 L138 104 Z", "#ffffff", "#e5e7eb", dx=-2, dy=-2, sw=2.4)
    o += form(d_rr(214, 22, 72, 38, 10), "#ffffff", "#e5e7eb", dx=-2, dy=-2, sw=2.4, innen=T("112", 250, 50, 24, "#e2513b", "middle", 800))
    return o


@bild("sachunterricht/burg")
def burg():
    o = schatten(150, 186, 132, 7)
    stein = "#c9b79c"
    def turm(x, w, h, top):
        d = f"M{x} 186 L{x} {top + 14} " + "".join(f"L{x + i * w / 5} {top + (0 if i % 2 == 0 else 0)} L{x + i * w / 5} {top + 14 if i % 2 else top}" for i in range(0)) + f"L{x + w} {top + 14} L{x + w} 186 Z"
        zinnen = "".join(f"M{x + i * w / 5} {top + 14} L{x + i * w / 5} {top} L{x + (i + 1) * w / 5 - (0 if i % 2 else 0)} {top} L{x + (i + 1) * w / 5} {top + 14} " for i in range(0, 5, 2))
        o = form(f"M{x} 186 L{x} {top + 14} L{x + w} {top + 14} L{x + w} 186 Z", stein, dunkel(stein, .14), dx=-3, dy=0, sw=2.6,
                 innen="".join(L(x, top + 30 + j * 16, x + w, top + 30 + j * 16, dunkel(stein, .18), 1.4) for j in range(int((186 - top - 30) / 16))))
        for i in range(3):
            xx = x + i * w * .4
            o += form(d_rr(xx, top, w * .2, 16, 1.5), stein, dunkel(stein, .14), dx=-1.5, dy=0, sw=2.4)
        o += form(d_rr(x + w / 2 - 5, top + 30, 10, 16, 5), "#3a3530", sh=False, sw=2)
        return o
    o += form("M70 186 L70 96 L230 96 L230 186 Z", stein, dunkel(stein, .14), dx=-3, dy=0, sw=2.6,
              innen="".join(L(70, 112 + j * 16, 230, 112 + j * 16, dunkel(stein, .18), 1.4) for j in range(5)))
    for i in range(7):
        o += form(d_rr(74 + i * 22, 82, 12, 16, 1.5), stein, dunkel(stein, .14), dx=-1.5, dy=0, sw=2.4)
    o += turm(38, 50, 120, 52) + turm(212, 50, 120, 52)
    o += form("M128 186 L128 146 C128 130 172 130 172 146 L172 186 Z", "#8a5a3b", "#6e4528", dx=-2, dy=0, sw=2.6,
              innen="".join(L(136 + i * 9, 136, 136 + i * 9, 186, "#5b3a24", 1.6) for i in range(4)))
    for x, f in [(63, "#e2513b"), (237, "#2d6cdf")]:
        o += L(x, 52, x, 18, INK, 2.4) + form(f"M{x} 18 L{x + 22} 24 L{x} 32 Z", f, sh=False, sw=2)
    return o


@bild("sachunterricht/einkauf")
def einkauf():
    o = schatten(146, 184, 110, 7)
    o += moehre2(132, 82, .62, -30) + brot(160, 94, .5) + apfel(110, 98, 12) + G(milchflasche(0, 0, .5), 186, 92)
    korb = "M64 70 L238 70 L222 136 L84 136 Z"
    gitter = "".join(L(64 + i * 21.75, 70, 84 + i * 17.25, 136, "#94a3b8", 1.6) for i in range(9)) + "".join(L(64 + j * 4, 70 + j * 16.5, 238 - j * 4, 70 + j * 16.5, "#94a3b8", 1.6) for j in range(4))
    o += P(korb, "#f1f5f9", None, extra=' opacity=".6"') + gitter + P(korb, "none", INK, 3)
    o += P("M40 52 L58 52 L84 136 L88 150 L226 150", "none", INK, 7) + P("M40 52 L58 52 L84 136 L88 150 L226 150", "none", "#64748b", 3.4)
    o += kreis(102, 168, 11, "#2f3542", sw=2.4) + kreis(212, 168, 11, "#2f3542", sw=2.4)
    o += kreis(262, 48, 18, "#f6c445", "#d9a21b", sw=2.4, innen=T("1 €", 262, 54, 13, "#8a6a1a", "middle", 800))
    return o


def kolben(x, y, s=1, f="#7cc0ec"):
    d = "M-10 -56 L10 -56 L10 -26 L34 22 C38 30 34 36 26 36 L-26 36 C-34 36 -38 30 -34 22 L-10 -26 Z"
    o = clip(d, P(d, "#ffffff", None) + P("M-40 6 L40 6 L40 40 L-40 40 Z", f, None) + R(-40, 6, 80, 3, dunkel(f, .1), 0, None)
             + C(-8, 20, 3, "#ffffff", None) + C(6, 14, 2.2, "#ffffff", None) + C(12, 26, 2.6, "#ffffff", None))
    o += P(d, "none", INK, 2.6) + form(d_rr(-14, -62, 28, 8, 3), "#ffffff", sh=False, sw=2.4) + L(-4, -40, -4, -24, "#ffffff", 3, ' opacity=".9"')
    return G(o, x, y, s)


def lupe2(x, y, s=1, rot=-40, innen=""):
    o = G(form(d_rr(-6, 30, 12, 44, 6), "#8a5a3b", "#6e4528", dx=-2, dy=0, sw=2.4), 0, 0, 1, 0)
    o += form(d_kreis(0, 0, 30), "#e8f4fd", "#d6e9f8", dx=0, dy=0, sw=0, st=None)
    o += innen
    o += C(0, 0, 30, "none", INK, 8) + C(0, 0, 30, "none", "#94a3b8", 4.2)
    o += P("M-16 -12 A20 20 0 0 1 -2 -20", "none", "#ffffff", 3)
    return G(G(o, 0, 0, 1, rot), x, y, s)


@bild("sachunterricht/experimentieren")
def experimentieren():
    o = schatten(150, 182, 110, 7)
    o += kolben(110, 140, 1.15)
    o += lupe2(214, 96, .95, -38, G(T("?", 0, 14, 40, "#2d6cdf", "middle", 800), 0, 0, 1, 38))
    return o


@bild("sachunterricht/frueher")
def frueher():
    o = schatten(150, 174, 130, 6)
    # Wählscheibentelefon
    o += form("M30 150 C30 132 40 122 54 120 L118 120 C132 122 142 132 142 150 Z", "#e2513b", "#c23a27", dx=-3, dy=-3, sw=2.6)
    o += form("M34 112 C34 98 46 94 60 98 L112 98 C126 94 138 98 138 112 L124 114 C120 106 52 106 48 114 Z", "#e2513b", "#c23a27", dx=-2, dy=-2, sw=2.4)
    o += kreis(86, 138, 18, "#f1f5f9", "#dbe2ea", hl=False, sw=2.2) + "".join(C(86 + math.cos(math.radians(a)) * 12, 138 + math.sin(math.radians(a)) * 12, 2.6, "#fff", INK, 1.4) for a in range(-60, 241, 30)) + C(86, 138, 5, "#e2513b", INK, 1.6)
    o += L(150, 40, 150, 166, "#d6d3d1", 2, ' stroke-dasharray="4 5"')
    # Smartphone
    o += form(d_rr(196, 46, 66, 118, 12), "#2f3542", "#1f242e", dx=-3, dy=0, sw=2.6,
              innen=R(202, 56, 54, 96, "#cfe0fb", 4, None) + "".join(R(208 + (i % 3) * 16, 64 + (i // 3) * 18, 12, 12, c, 3, None) for i, c in enumerate(["#e2513b", "#f6c445", "#23935a", "#2d6cdf", "#8b5cf6", "#f08a3c", "#1fa5a0", "#ef6f8f", "#64748b"])))
    o += C(229, 158, 2.4, "#94a3b8", None)
    o += T_("früher", 86, 194, 15, "#6b7280") + T_("heute", 229, 194, 15, "#6b7280")
    return o


@bild("sachunterricht/gluehbirne")
def gluehbirne():
    o = C(150, 80, 58, "#fde68a", None, extra=' opacity=".35"')
    for a in (-160, -125, -90, -55, -20):
        aa = math.radians(a)
        o += L(150 + math.cos(aa) * 64, 82 + math.sin(aa) * 64, 150 + math.cos(aa) * 80, 82 + math.sin(aa) * 80, "#f2a81d", 3.2)
    glas = "M126 128 C112 112 102 98 102 80 C102 52 124 32 150 32 C176 32 198 52 198 80 C198 98 188 112 174 128 Z"
    o += form(glas, "#fff3b0", "#fde68a", dx=-4, dy=-4, sw=2.6, hl=(128, 62, 8, 14, 20),
              innen=P("M138 128 L138 96 L146 90 L150 98 L154 90 L162 96 L162 128", "none", "#f08a3c", 2.4))
    o += form(d_rr(124, 128, 52, 30, 6), "#b8b2a8", "#9c958a", dx=-2, dy=0, sw=2.4, innen="".join(L(124, 135 + i * 7, 176, 132 + i * 7, "#8a8378", 1.6) for i in range(4)))
    o += form("M136 158 L164 158 L156 170 L144 170 Z", "#475569", sh=False, sw=2.2)
    return o


@bild("sachunterricht/internet")
def internet():
    o = schatten(150, 180, 110, 7)
    o += kreis(120, 104, 62, "#8cc9ef", "#5fb0e5", hl=False, sw=2.6,
               innen=E(120, 104, 26, 62, "none", INK, 2) + L(58, 104, 182, 104, INK, 2) + E(120, 104, 62, 22, "none", INK, 2) if False else "")
    o += clip(d_kreis(120, 104, 62), E(120, 104, 28, 62, "none", "#2f6fa8", 2.2) + L(58, 104, 182, 104, "#2f6fa8", 2.2) + P("M64 78 Q120 64 176 78 M64 130 Q120 144 176 130", "none", "#2f6fa8", 2.2) + L(120, 42, 120, 166, "#2f6fa8", 2.2))
    o += P("M210 110 L210 92 C210 74 250 74 250 92 L250 110", "none", INK, 9) + P("M210 110 L210 92 C210 74 250 74 250 92 L250 110", "none", "#94a3b8", 5)
    o += form(d_rr(196, 108, 68, 58, 10), "#f6c445", "#d9a21b", dx=-3, dy=-3, sw=2.6, innen=C(230, 132, 7, INK, None) + R(227, 134, 6, 16, INK, 2, None))
    return o


@bild("sachunterricht/kalender")
def kalender():
    o = schatten(150, 182, 100, 7)
    o += form(d_rr(66, 30, 168, 146, 14), "#ffffff", "#eef2f7", dx=-3, dy=-3, sw=2.6,
              innen=R(66, 30, 168, 38, "#e2513b", 0, None) + T("Dezember", 150, 56, 16, "#ffffff", "middle", 800))
    for i in range(28):
        x, y = 80 + (i % 7) * 20.5, 80 + (i // 7) * 22
        f = "#2d6cdf" if i == 17 else "#e5e7eb"
        o += R(x, y, 15, 15, f, 3.5, None)
    for x in (100, 200):
        o += form(d_rr(x - 5, 20, 10, 22, 5), "#64748b", sh=False, sw=2.2)
    return o


@bild("sachunterricht/karte")
def karte():
    o = schatten(150, 180, 120, 7)
    falt = ["M40 42 L106 30 L106 160 L40 172 Z", "M106 30 L190 44 L190 174 L106 160 Z", "M190 44 L260 32 L260 162 L190 174 Z"]
    for i, d in enumerate(falt):
        o += form(d, ["#f4ecd6", "#ece2c6", "#f4ecd6"][i], sh=False, sw=2.6)
    o += clip("M40 42 L106 30 L190 44 L260 32 L260 162 L190 174 L106 160 L40 172 Z",
              P("M40 120 C80 100 120 140 160 120 C200 100 230 130 260 110", "none", "#7cc0ec", 8)
              + P("M60 70 C100 90 140 60 180 96 C200 112 214 100 224 86", "none", "#e2513b", 3, ' stroke-dasharray="7 6"')
              + nadelbaum(232, 78, .3) + nadelbaum(246, 84, .26))
    o += G(form("M0 0 C-14 -14 -14 -34 0 -34 C14 -34 14 -14 0 0 Z", "#e2513b", sw=2.4, innen=C(0, -22, 5, "#fff", None)), 224, 90)
    return o


@bild("sachunterricht/kochen")
def kochen():
    o = schatten(144, 182, 110, 7)
    for x in (110, 140, 170):
        o += P(f"M{x} 70 C{x - 8} 58 {x + 8} 48 {x} 36 C{x - 6} 26 {x + 4} 18 {x} 10", "none", "#cbd5e1", 3.4)
    o += form(d_rr(64, 96, 152, 12, 6), "#94a3b8", sh=False, sw=2.4)
    o += form("M74 104 L206 104 L200 168 C198 176 192 180 184 180 L96 180 C88 180 82 176 80 168 Z", "#9aa7b8", "#7c899b", dx=-4, dy=0, sw=2.6,
              innen=R(74, 120, 132, 6, "#7c899b", 0, None))
    o += P("M74 112 L50 108 M206 112 L230 108", "none", INK, 8) + P("M74 112 L50 108 M206 112 L230 108", "none", "#2f3542", 4)
    o += G(form(d_rr(-4, -60, 8, 60, 4), "#c8874a", sw=2.2) + form(d_ell(0, -66, 12, 16), "#c8874a", "#a8703a", dx=-1.5, dy=-1.5, sw=2.2), 244, 150, 1, 18)
    return o


@bild("sachunterricht/lebensmittel-wertschaetzen")
def lebensmittel_wertschaetzen():
    o = schatten(150, 182, 120, 7)
    herz = "M150 120 C116 96 96 78 96 56 C96 40 108 28 124 28 C136 28 146 36 150 46 C154 36 164 28 176 28 C192 28 204 40 204 56 C204 78 184 96 150 120 Z"
    o += form(herz, "#e2513b", dx=-4, dy=-4, sw=2.6, hl=(120, 50, 8, 5, -30))
    o += G(form("M-11 -36 C-14 -20 -14 -4 -2 10 C6 18 8 26 0 30 C14 22 14 6 8 -6 C4 -16 8 -28 11 -36 C6 -40 -6 -40 -11 -36 Z", "#f08a3c", "#d96f24", dx=-2, dy=0, sw=2.4)
           + "".join(G(form("M0 0 C4 -8 5 -20 0 -30 C-5 -20 -4 -8 0 0 Z", GR, GRD, dx=-1, dy=0, sw=2), 0, -36, 1, a) for a in (-22, 0, 20)), 92, 150, 1.05, -12)
    o += apfel(150, 160, 18) + banane(220, 160, .9, -10)
    return o


@bild("sachunterricht/luft")
def luft():
    o = schatten(150, 184, 120, 6)
    for x, y, f, r in [(80, 58, "#e2513b", 26), (118, 72, "#2d6cdf", 22)]:
        o += P(f"M{x} {y + r + 6} C{x - 10} {y + 70} {x + 14} {y + 90} {x + 4} 182", "none", INK, 1.8)
        o += form(f"M{x} {y + r + 2} C{x - r * 1.2} {y + r * .5} {x - r} {y - r} {x} {y - r} C{x + r} {y - r} {x + r * 1.2} {y + r * .5} {x} {y + r + 2} Z", f, dunkel(f, .16), dx=-3, dy=-3, sw=2.4, hl=(x - r * .4, y - r * .4, r * .2, r * .3, 20))
        o += P(f"M{x - 4} {y + r + 8} L{x} {y + r} L{x + 4} {y + r + 8} Z", f, INK, 2)
    o += form(d_rr(196, 64, 8, 120, 3), "#94a3b8", sh=False, sw=2.4)
    sack = "M204 66 L270 76 L266 96 L204 100 Z"
    o += clip(sack, P(sack, "#ffffff", None) + "".join(P(f"M{204 + i * 16} 60 L{204 + i * 16 + 8} 60 L{204 + i * 16 + 8} 110 L{204 + i * 16} 110 Z", "#e2513b", None) for i in range(0, 5, 2)))
    o += P(sack, "none", INK, 2.6)
    for y in (120, 138):
        o += P(f"M208 {y} C230 {y - 6} 250 {y + 6} 280 {y}", "none", "#94a3b8", 2.4)
    return o


@bild("sachunterricht/magnet")
def magnet():
    o = schatten(150, 184, 110, 7)
    m = "M86 40 L86 100 C86 140 110 162 150 162 C190 162 214 140 214 100 L214 40 L176 40 L176 100 C176 116 166 126 150 126 C134 126 124 116 124 100 L124 40 Z"
    o += form(m, "#e2513b", "#c23a27", dx=-4, dy=-4, sw=2.8)
    o += form(d_rr(86, 24, 38, 28, 3), "#cbd5e1", "#a8b3c2", dx=-2, dy=0, sw=2.6, innen=T("N", 105, 45, 18, INK, "middle", 800))
    o += form(d_rr(176, 24, 38, 28, 3), "#cbd5e1", "#a8b3c2", dx=-2, dy=0, sw=2.6, innen=T("S", 195, 45, 18, INK, "middle", 800))
    # Büroklammern werden angezogen
    for x, y, r in [(52, 30, -20), (246, 32, 20), (58, 62, -10)]:
        o += G(P("M-4 -10 L-4 8 C-4 12 4 12 4 8 L4 -6 C4 -9 0 -9 0 -6 L0 6", "none", "#64748b", 2.2), x, y, 1, r)
    for a, b_, c, d in [(70, 30, 82, 34), (230, 30, 218, 34)]:
        o += L(a, b_, c, d, "#94a3b8", 1.6, ' stroke-dasharray="2 3"')
    return o


@bild("sachunterricht/muell")
def muell():
    o = schatten(150, 168, 140, 6)
    tonnen = [("Papier", "#2d6cdf", "papier"), ("Verpackungen", "#f6c445", "verp"), ("Bioabfall", "#8a5a3b", "bio"), ("Restmüll", "#4b5563", "rest")]
    for i, (t, f, sym) in enumerate(tonnen):
        x = 36 + i * 56
        o += form(f"M{x - 20} 80 L{x + 20} 80 L{x + 17} 156 L{x - 17} 156 Z", f, dunkel(f, .18), dx=-3, dy=0, sw=2.4)
        o += form(d_rr(x - 23, 70, 46, 12, 4), dunkel(f, .1), sh=False, sw=2.4)
        o += kreis(x - 12, 160, 5, "#2f3542", sw=1.8, hl=False) + kreis(x + 12, 160, 5, "#2f3542", sw=1.8, hl=False)
        ic = ""
        if sym == "papier":
            ic = form(d_rr(-9, -11, 18, 22, 2), "#ffffff", sh=False, sw=1.6) + L(-5, -5, 5, -5, "#94a3b8", 1.4) + L(-5, 0, 5, 0, "#94a3b8", 1.4) + L(-5, 5, 3, 5, "#94a3b8", 1.4)
        elif sym == "verp":
            ic = form("M-9 -6 L9 -6 L7 11 L-7 11 Z", "#ffffff", sh=False, sw=1.6) + form(d_rr(-5, -12, 10, 6, 2), "#e2513b", sh=False, sw=1.4)
        elif sym == "bio":
            ic = apfel(0, 2, 8.5) 
        else:
            ic = form(d_ell(0, 2, 10, 8), "#cbd5e1", sh=False, sw=1.6) + L(-4, -4, 4, 6, "#64748b", 1.6)
        o += G(form(d_kreis(0, 0, 15), "#ffffff", sh=False, sw=1.8) + ic, x, 112)
        o += T_(t, x, 184 + (12 if i % 2 else 0), 11, "#334155", weight=800)
    # Glascontainer
    x = 262
    o += form(f"M{x - 22} 70 C{x - 22} 58 {x + 22} 58 {x + 22} 70 L{x + 22} 156 L{x - 22} 156 Z", "#23935a", "#17693f", dx=-3, dy=0, sw=2.4,
              innen=C(x, 84, 5, "#0f3d24", None) + G(form(f"M-5 -14 L5 -14 L5 -8 C9 -6 10 -2 10 2 L10 14 L-10 14 L-10 2 C-10 -2 -9 -6 -5 -8 Z", "#bfe8cf", sh=False, sw=1.6), x, 118))
    o += T_("Altglas", x, 184, 11, "#334155", weight=800)
    return o


@bild("sachunterricht/saison-region")
def saison_region():
    o = schatten(150, 182, 120, 7)
    o += form(d_rr(40, 40, 132, 120, 12), "#ffffff", "#eef2f7", dx=-3, dy=-3, sw=2.6, innen=R(40, 40, 132, 30, "#23935a", 0, None) + T("Saison", 106, 61, 15, "#ffffff", "middle", 800))
    for i in range(16):
        x, y = 52 + (i % 4) * 28, 80 + (i // 4) * 19
        o += R(x, y, 22, 13, "#bfe8cf" if i in (5, 6, 9) else "#e5e7eb", 3, None)
    o += apfel(222, 140, 26)
    o += G(form("M0 0 C-14 -14 -14 -34 0 -34 C14 -34 14 -14 0 0 Z", "#e2513b", sw=2.4, innen=C(0, -22, 5, "#fff", None)), 250, 70)
    return o


@bild("sachunterricht/schall")
def schall():
    o = schatten(130, 182, 100, 7)
    o += form("M60 96 L196 96 L196 160 C196 172 60 172 60 160 Z", "#e2513b", "#c23a27", dx=-4, dy=-2, sw=2.6,
              innen="".join(L(60 + i * 34, 104, 60 + i * 34 + 17, 160, "#f6c445", 2.4) + L(60 + i * 34 + 17, 160, 60 + i * 34 + 34, 104, "#f6c445", 2.4) for i in range(4)))
    o += form(d_ell(128, 96, 68, 16), "#f5ecdc", "#e3d6bf", dx=0, dy=-2, sw=2.6)
    o += P("M150 92 L198 40", "none", INK, 6) + P("M150 92 L198 40", "none", "#c8874a", 3) + kreis(202, 36, 8, "#f1f5f9", sw=2.2)
    for i, r in enumerate((22, 36, 50)):
        o += P(f"M{214 + r * .0} {110 - r} A{r} {r} 0 0 1 {214} {110 + r}", "none", "#2d6cdf", 3, f' opacity="{1 - i * .2}"') if False else P(f"M{216 + i * 14} {82 - i * 8} Q{232 + i * 18} 118 {216 + i * 14} {154 + i * 8}", "none", "#2d6cdf", 3.2)
    o += G(P("M0 0 L0 -20 L12 -24 L12 -4", "none", INK, 2.4) + E(-3, 0, 4, 3, INK, None) + E(9, -4, 4, 3, INK, None), 54, 56)
    o += G(P("M0 0 L0 -18", "none", INK, 2.4) + P("M0 -18 C4 -14 10 -14 10 -8", "none", INK, 2.4) + E(-3, 0, 4, 3, INK, None), 92, 40)
    return o


@bild("sachunterricht/schwimmen")
def schwimmen():
    o = form(d_rr(30, 40, 240, 140, 12), "#eaf6fd", sh=False, sw=0, st=None)
    becken = clip(d_rr(30, 40, 240, 140, 12), R(30, 82, 240, 100, "#8cc9ef", 0, None) + R(30, 82, 240, 4, "#6fb6e6", 0, None))
    o += becken + P(d_rr(30, 40, 240, 140, 12), "none", INK, 2.8)
    o += form(d_rr(80, 74, 48, 16, 5), "#c8874a", "#a8703a", dx=-1.5, dy=-1.5, sw=2.2)         # Holz schwimmt
    o += G(ente2(0, 0, .55), 186, 84)                                                     # Quietscheente
    o += form("M60 170 C56 160 70 152 84 156 C96 158 98 170 90 174 L64 176 Z", "#94a3b8", "#7a8698", dx=-2, dy=-2, sw=2.2)  # Stein sinkt
    o += G(kreis(0, 0, 8, "#d9a21b", sw=2, hl=False) + C(0, 0, 3, "#eaf6fd", INK, 1.4) + form(d_rr(6, -3, 22, 6, 2), "#d9a21b", sh=False, sw=2) + R(20, 3, 4, 5, "#d9a21b", 0, INK, 1.6) + R(26, 3, 3, 4, "#d9a21b", 0, INK, 1.6), 212, 166)  # Schlüssel
    for x, y in [(140, 150), (150, 132), (120, 124)]:
        o += C(x, y, 3, "#ffffff", "#6fb6e6", 1.4)
    return o


@bild("sachunterricht/sternenhimmel")
def sternenhimmel():
    rnd = random.Random(5)
    o = form(d_rr(0, 0, 300, 200, 16), "#1c2b5e", sh=False, st=None)
    for _ in range(60):
        o += C(rnd.uniform(8, 292), rnd.uniform(8, 150), rnd.uniform(.5, 1.3), "#ffffff", None, extra=f' opacity="{rnd.uniform(.35, .85):.2f}"')
    w = [(38, 62), (76, 40), (110, 46), (144, 54), (154, 90), (212, 84), (220, 40)]
    o += P("M" + " L".join(f"{x} {y}" for x, y in w) + " L144 54", "none", "#8ea5e6", 2)
    for x, y in w:
        o += C(x, y, 7.5, "#ffe9a8", None, extra=' opacity=".28"') + C(x, y, 3.8, "#fff6d8", None)
    o += P("M212 84 L220 40", "none", "#8ea5e6", 2) + P("M232 128 L272 112", "none", "#ffe9a8", 2.4) + C(232, 128, 3, "#fff", None)
    o += clip(d_rr(0, 0, 300, 200, 16), P("M-4 168 C60 142 120 172 180 156 S270 150 304 164 V204 H-4 Z", "#1d4a57", None))
    return o


@bild("sachunterricht/steine")
def steine():
    o = schatten(150, 178, 126, 7)
    o += form("M28 174 C20 142 40 116 74 114 C106 112 124 138 118 170 C116 178 36 182 28 174 Z", "#cbd5e1", "#94a3b8", dx=-4, dy=-3, sw=2.4)
    for x, y in [(50, 140), (68, 128), (86, 142), (60, 160), (98, 158), (80, 166), (44, 158)]:
        o += C(x, y, 2.6, "#64748b", None, 0)
    o += form("M112 176 C104 120 136 78 184 78 C232 78 252 124 242 176 Z", "#c8874a", "#a8703a", dx=-4, dy=-2, sw=2.6)
    o += kreis(178, 130, 36, "#f1d3a0", sw=2.4, hl=False)
    o += P("M" + " L".join(f"{178 + 35*.983**k*math.cos(-.3 + k*.16):.1f} {130 + 35*.983**k*math.sin(-.3 + k*.16):.1f}" for k in range(150)), "none", "#a86f35", 3)
    o += form("M246 176 L246 146 L256 128 L266 146 L266 176 Z", "#b99be8", "#8257c4", dx=-3, dy=0, sw=2.4) + form("M262 176 L262 158 L270 146 L278 158 L278 176 Z", "#d3c1f3", "#9c76d8", dx=-2, dy=0, sw=2.2)
    return o


@bild("sachunterricht/stoffe")
def stoffe():
    o = schatten(150, 176, 130, 7)
    o += form("M36 176 L36 132 L60 118 L104 118 L104 162 L80 176 Z", "#d8a066", "#b8803f", dx=0, dy=0, sw=2.4) + form("M36 132 L60 118 L104 118 L80 132 Z", "#e6b77f", sh=False, sw=2.4) + L(80, 132, 80, 176, INK, 2.4)
    o += P("M44 150 C56 146 66 152 74 148 M46 162 C56 158 66 164 74 160", "none", "#a86f35", 1.8)
    d = "M-12 -60 L12 -60 L12 -50 C22 -42 24 -30 24 -20 L24 34 C24 40 20 44 14 44 L-14 44 C-20 44 -24 40 -24 34 L-24 -20 C-24 -30 -22 -42 -12 -50 Z"
    o += G(clip(d, P(d, "#cdeee4", None) + L(-14, -30, -12, 30, "#ffffff", 4, ' opacity=".9"')) + P(d, "none", INK, 2.6) + form(d_rr(-11, -68, 22, 10, 3), "#1fa5a0", sh=False, sw=2.2), 140, 132, .95)
    o += form(d_rr(178, 96, 40, 80, 6), "#cbd5e1", "#94a3b8", dx=-4, dy=0, sw=2.6, innen=L(178, 108, 218, 108, "#94a3b8", 2) + L(178, 164, 218, 164, "#94a3b8", 2) + L(186, 112, 186, 160, "#ffffff", 3, ' opacity=".7"'))
    o += form("M232 176 L268 166 L278 176 L242 186 Z", "#ffffff", sh=False, sw=2.2) + form("M234 168 L270 158 L276 166 L240 176 Z", "#f8fafc", sh=False, sw=2.2)
    return o


@bild("sachunterricht/stopp")
def stopp():
    o = C(150, 100, 72, "#fbd5cf", None)
    hc = HAUT[1]
    hand = ("M120 170 L120 104 C120 96 130 94 132 102 L132 64 C132 56 144 56 144 64 L144 54 C144 46 156 46 156 54 L156 62 "
            "C156 54 168 54 168 62 L168 76 C168 68 180 68 180 76 L180 132 C180 154 168 170 150 170 Z")
    o += form(hand, hc, dunkel(hc, .14), dx=-3, dy=-2, sw=2.6, innen=P("M132 102 L132 116 M144 92 L144 112 M156 90 L156 112 M168 94 L168 114", "none", dunkel(hc, .25), 1.6))
    for a in (-30, 0, 30, 150, 180, 210):
        aa = math.radians(a)
        o += L(150 + math.cos(aa) * 82, 100 + math.sin(aa) * 82, 150 + math.cos(aa) * 96, 100 + math.sin(aa) * 96, "#e2513b", 4)
    return o


@bild("sachunterricht/tablet")
def tablet():
    o = schatten(150, 184, 100, 7)
    o += form(d_rr(70, 26, 160, 152, 18), "#2f3542", "#1f242e", dx=-4, dy=0, sw=2.8,
              innen=R(82, 38, 136, 128, "#eef4fd", 8, None))
    for i, c in enumerate(["#e2513b", "#f6c445", "#23935a", "#2d6cdf", "#8b5cf6", "#f08a3c"]):
        x, y = 96 + (i % 3) * 38, 54 + (i // 3) * 46
        o += form(d_rr(x, y, 30, 30, 8), c, dunkel(c, .14), dx=-1.5, dy=-1.5, sw=2)
    o += form(d_rr(96, 146, 108, 10, 5), "#cbd5e1", sh=False, sw=0, st=None)
    return o


@bild("sachunterricht/wahl")
def wahl():
    o = schatten(150, 182, 100, 7)
    o += G(form(d_rr(-24, -34, 48, 60, 3), "#ffffff", "#e5e7eb", dx=-2, dy=-2, sw=2.4,
                innen=C(-12, -20, 4, "none", INK, 1.8) + L(-4, -20, 14, -20, "#94a3b8", 2) + C(-12, -6, 4, "none", INK, 1.8) + L(-4, -6, 14, -6, "#94a3b8", 2)
                + P("M-16 -24 L-12 -18 L-6 -30", "none", "#e2513b", 2.6)), 150, 70, 1, 8)
    o += form("M82 96 L218 96 L218 180 L82 180 Z", "#4b6cb7", "#3a559a", dx=-4, dy=0, sw=2.6, innen=form(d_rr(120, 120, 60, 26, 6), "#ffffff", sh=False, sw=2, innen=T("Wahl", 150, 140, 16, "#3a559a", "middle", 800)))
    o += form("M76 88 L224 88 L218 98 L82 98 Z", "#5a7cc9", sh=False, sw=2.4) + form(d_rr(124, 90, 52, 5, 2), "#1f2f5c", sh=False, sw=0, st=None)
    return o


@bild("sachunterricht/wetter")
def wetter():
    o = sonne(96, 72, 34)
    o += wolke(170, 102, 1.45)
    o += regen(130, 140, 5, "#3f86d6", 18)
    o += G(ic_thermo_gross(), 262, 118)
    return o


def ic_thermo_gross():
    o = form(d_rr(-8, -60, 16, 82, 8), "#ffffff", "#e2e8f0", dx=-1.5, dy=0, sw=2.4, innen=R(-3.5, -24, 7, 46, "#e2513b", 0, None))
    o += kreis(0, 28, 13, "#e2513b", sw=2.4)
    return o + "".join(L(8, -50 + i * 10, 13, -50 + i * 10, INK, 1.8) for i in range(6))


@bild("sachunterricht/windrad")
def windrad():
    o = schatten(150, 186, 130, 6)
    def wr(x, h, s, rot):
        w = form(f"M{x - 4} 186 L{x - 2} {186 - h} L{x + 2} {186 - h} L{x + 4} 186 Z", "#f1f5f9", "#dbe2ea", dx=-1.5, dy=0, sw=2.2)
        fl = ""
        for a in (0, 120, 240):
            fl += G(form("M0 0 C4 -10 6 -40 2 -62 C-2 -60 -4 -40 -4 -6 Z", "#ffffff", "#e5e7eb", dx=-1, dy=0, sw=2), 0, 0, 1, a + rot)
        w += G(fl + C(0, 0, 5, "#cbd5e1", INK, 2), x, 186 - h, s)
        return w
    o += wr(70, 120, 1.0, 10) + wr(140, 96, .8, 40)
    o += sonne(250, 46, 20, 9)
    o += G(form("M0 0 L60 0 L50 -34 L-10 -34 Z", "#2d4f8f", "#223d70", dx=0, dy=-2, sw=2.4, innen="".join(L(-10 + i * 12, -34, i * 12, 0, "#8fb2e8", 1.4) for i in range(1, 5)) + L(-5, -17, 55, -17, "#8fb2e8", 1.4))
           + L(25, 0, 25, 20, INK, 3), 206, 166)
    return o


@bild("sachunterricht/zahn")
def zahn():
    o = schatten(120, 184, 80, 6)
    z = "M86 40 C66 40 58 62 62 84 C66 108 74 122 78 150 C80 170 92 178 98 160 C104 142 110 130 120 130 C130 130 136 142 142 160 C148 178 160 170 162 150 C166 122 174 108 178 84 C182 62 174 40 154 40 C140 40 132 48 120 48 C108 48 100 40 86 40 Z"
    o += form(z, "#ffffff", "#e2e8f0", dx=-4, dy=-4, sw=2.8, hl=(84, 60, 8, 12, 20))
    o += C(102, 82, 4, INK, None) + C(138, 82, 4, INK, None) + P("M108 98 Q120 108 132 98", "none", INK, 2.6)
    o += E(92, 96, 6, 3.6, "#f3998d", None, extra=' opacity=".5"') + E(148, 96, 6, 3.6, "#f3998d", None, extra=' opacity=".5"')
    # Zahnbürste
    o += G(form(d_rr(-8, -6, 120, 12, 6), "#2d6cdf", "#1b4aa3", dx=0, dy=-2, sw=2.4)
           + form(d_rr(-34, -10, 30, 12, 3), "#e5e7eb", sh=False, sw=2) + "".join(form(d_rr(-34 + i * 6, -24, 4, 14, 1.5), "#ffffff" if i % 2 else "#7cc0ec", sh=False, sw=1.4) for i in range(5)),
           222, 120, 1, -60)
    for x, y in [(56, 40), (190, 36)]:
        o += P(f"M{x} {y - 8} L{x} {y + 8} M{x - 8} {y} L{x + 8} {y}", "none", "#f6c445", 3)
    return o


@bild("sachunterricht/wasserpest")
def wasserpest():
    o = ""
    def glas(x, hell_):
        g = ""
        if hell_:
            g += sonne(x, 24, 12, 8)
        d = f"M{x - 34} 54 L{x + 34} 54 L{x + 32} 170 C{x + 32} 176 {x + 28} 178 {x + 22} 178 L{x - 22} 178 C{x - 28} 178 {x - 32} 176 {x - 32} 170 Z"
        inn = R(x - 40, 66, 80, 120, "#a9d8f5" if hell_ else "#5d86a8", 0, None)
        pfl = stiel(x, 176, x - 2, 90, 6, "#2f8a55", 3)
        for i in range(8):
            yy = 170 - i * 10
            for sx in (-1, 1):
                pfl += G(form("M0 0 C4 -3 10 -3 13 0 C10 3 4 3 0 0 Z", "#3fa36a", sh=False, sw=1.4), x - 1 + sx * 1, yy, 1, -20 * sx if sx > 0 else 200)
        inn += pfl
        if hell_:
            for i, (bx, by) in enumerate([(4, 82), (8, 100), (2, 116), (10, 72)]):
                inn += C(x + bx, by, 3, "#ffffff", "#2d6cdf", 1.2)
        g += clip(d, P(d, "#eef7fd", None) + inn) + P(d, "none", INK, 2.6)
        return g
    o += form(d_rr(174, 6, 120, 162, 14), "#2f3542", sh=False, st=None)
    o = o.replace("", "")
    o += G(glas(100, True), 0, -14) + G(glas(234, False), 0, -14)
    o += T_("im Hellen", 100, 182, 13, INK) + T_("Bläschen steigen auf", 100, 196, 10, "#6b7280", weight=700)
    o += T_("im Dunkeln", 234, 182, 13, INK) + T_("keine Bläschen", 234, 196, 10, "#6b7280", weight=700)
    return o


def run(namen):
    for n in namen:
        fn, w, h = REG[n]
        reset()
        out = BILDER / f"{n}.svg"
        out.write_text(svg(fn(), w, h))
        print("✓", n)


# ================================================================= Licht und Schatten
KATZE = ("M-15 0 C-20 -14 -15 -28 -9 -34 C-15 -40 -15 -47 -13 -58 L-6 -52 C-3 -53 3 -53 6 -52 L13 -58 "
         "C15 -47 15 -40 9 -34 C15 -28 20 -14 15 0 C24 -2 26 -12 24 -20 C23 -25 30 -26 31 -20 C33 -6 26 5 15 4 L-15 4 Z")


def taschenlampe(x, y, s=1, rot=0):
    """Lampe leuchtet nach rechts, die Öffnung liegt bei (x, y)."""
    o = form("M-20 -8 L-6 -13 L0 -13 L0 13 L-6 13 L-20 8 Z", "#f6c445", dx=0, dy=-3, sw=2.4)
    o += form(d_rr(-62, -8, 43, 16, 3), "#2d6cdf", dx=0, dy=-3, sw=2.4) + R(-46, -11, 12, 5, "#e2513b", 2, INK, 1.8)
    o += E(0, 0, 3, 13, "#fff7d6", INK, 2)
    return G(o, x, y, s, rot)


def katze(x, y, s=1, f=ORANGE, st=INK, gesicht=True):
    if not st:
        return G(P(KATZE, f, None), x, y, s)
    o = form(KATZE, f, dx=-3, dy=-1, sw=2.4 / max(s, .6))
    if gesicht:
        o += C(-5, -43, 1.8, INK, None) + C(5, -43, 1.8, INK, None) + P("M-3 -38 Q0 -35 3 -38", "none", INK, 1.6)
    return G(o, x, y, s)


@bild("sachunterricht/licht-schatten")
def licht_schatten():
    d = d_rr(56, 10, 234, 146, 8)
    o = P(d, "#4b5a7a", None)
    o += clip(d, E(186, 86, 104, 78, "#fdeaa8", None) + E(186, 86, 90, 66, "#fff6d2", None)
              + katze(190, 158, 2.05, "#3a4766", None))
    o += P(d, "none", INK, 2.6)
    o += form("M8 156 L292 156 L292 188 Q292 192 288 192 L12 192 Q8 192 8 188 Z", "#c8874a", "#a8703a", dx=0, dy=-5, sw=2.6)
    o += P("M75 152 L118 108 L118 176 L75 166 Z", "#fff2b8", None, extra=' opacity=".75"')
    o += schatten(136, 177, 24, 4, .25) + katze(134, 174, .95)
    o += taschenlampe(76, 160, 1, -6)
    return o


def _lampe_wand(y, fx, kopf, w=300):
    """Seitenansicht: Lampe links, Katze bei fx, Wand rechts; die Schattenhöhe folgt aus dem Strahlensatz."""
    lx, wx, h = 74, 246, 28.0
    top = y - h * (wx - lx) / (fx - lx)
    o = P(f"M{lx} {y} L{wx} {f2(y - 92)} L{wx} {y} Z", "#fff2b8", None)
    o += P(f"M{fx} {f2(y - h)} L{wx} {f2(top)} L{wx} {y} L{fx} {y} Z", "#c3cad8", None)
    o += L(lx, y, wx, top, "#d9a21b", 2, ' stroke-dasharray="6 5"')
    o += R(wx, y - 98, 10, 98, "#ffffff", 0, INK, 2.4) + R(wx, top, 10, y - top, "#3a4766", 0, INK, 2)
    o += L(8, y, 292, y, INK, 2.6)
    o += katze(fx, y - 1.5, h / 58) + G(taschenlampe(0, 0, .8), lx, y - 11)
    o += T(kopf, 10, y - 84, 13, INK, "start", 800)
    return o


@bild("sachunterricht/schattengroesse", 300, 250)
def schattengroesse():
    return _lampe_wand(112, 132, "nah an der Lampe") + _lampe_wand(236, 214, "nah an der Wand")


@bild("sachunterricht/kernschatten", 300, 210)
def kernschatten():
    # Aufsicht: zwei Lampen links, Klotz in der Mitte, Wand rechts
    a, b, (kx, k0, k1), wx = (56, 78), (56, 112), (130, 74, 116), 236

    def auf(p, y):
        return p[1] + (y - p[1]) * (wx - p[0]) / (kx - p[0])
    a0, a1, b0, b1 = auf(a, k0), auf(a, k1), auf(b, k0), auf(b, k1)
    o = R(56, 6, 180, 178, "#fff6d2", 0, None)
    o += P(f"M{kx} {k0} L{wx} {f2(a0)} L{wx} {f2(a1)} L{kx} {k1} Z", "#c3cad8", None)
    o += P(f"M{kx} {k0} L{wx} {f2(b0)} L{wx} {f2(b1)} L{kx} {k1} Z", "#c3cad8", None)
    # Kernschatten = Schnitt beider Schattenräume
    o += P(f"M{kx} {k0} L{wx} {f2(max(a0, b0))} L{wx} {f2(min(a1, b1))} L{kx} {k1} Z", "#3a4766", None)
    for p in (a, b):
        for k in (k0, k1):
            o += L(p[0], p[1], wx, auf(p, k), "#d9a21b", 1.8, ' stroke-dasharray="5 5"')
    o += form(d_rr(kx - 14, k0, 14, k1 - k0, 2), ROT, sw=2.4)
    o += R(wx, 6, 9, 178, "#ffffff", 0, INK, 2.4)
    o += taschenlampe(a[0], a[1], .72) + taschenlampe(b[0], b[1], .72)
    o += T("Halb-", 250, (min(a0, b0) + max(a0, b0)) / 2 - 2, 11, INK, "start", 800) + T("schatten", 250, (min(a0, b0) + max(a0, b0)) / 2 + 10, 11, INK, "start", 800)
    o += T("Kern-", 250, 93, 11, INK, "start", 800) + T("schatten", 250, 105, 11, INK, "start", 800)
    o += T("Halb-", 250, (min(a1, b1) + max(a1, b1)) / 2 - 2, 11, INK, "start", 800) + T("schatten", 250, (min(a1, b1) + max(a1, b1)) / 2 + 10, 11, INK, "start", 800)
    o += T("von oben gesehen", 146, 203, 12, INK, "middle", 700)
    return o


@bild("sachunterricht/lichtdurchlass", 300, 170)
def lichtdurchlass():
    o = ""
    for i, (name, f, op, stern) in enumerate((("durchsichtig", "#dff1fb", .25, 1), ("durchscheinend", "#e9edf3", .88, .3), ("undurchsichtig", "#a8703a", 1, 0))):
        x = 6 + i * 98
        o += R(x, 10, 92, 122, "#4b5a7a", 8, INK, 2.4)
        o += C(x + 46, 66, 40, "#fff2b8", None) + G(P("M0 -24 L7 -8 L24 -7 L11 4 L15 21 L0 12 L-15 21 L-11 4 L-24 -7 L-7 -8 Z", "#e2513b", INK, 2.4), x + 46, 66)
        o += R(x + 12, 34, 68, 64, f, 3, None, extra=f' opacity="{op}"') + R(x + 12, 34, 68, 64, "none", 3, INK, 2.4)
        if i == 0:
            o += L(x + 20, 54, x + 34, 40, "#ffffff", 3) + L(x + 20, 68, x + 48, 40, "#ffffff", 3)
        o += T(name, x + 46, 152, 12, INK, "middle", 800)
    return o


@bild("sachunterricht/muenze-wasser", 320, 190)
def muenze_wasser():
    o = ""
    for i in (0, 1):
        x = 8 + i * 160
        bx, by, bw, bh = x + 62, 104, 78, 56      # Schale
        mx, my = bx + 46, by + bh - 5              # Münze
        rand = (bx, by)
        if i:
            o += R(bx, by + 10, bw, bh - 10, "#bfe3f7", 0, None) + L(bx, by + 10, bx + bw, by + 10, "#3f86d6", 2)
        o += P(f"M{bx} {by} L{bx} {by + bh} L{bx + bw} {by + bh} L{bx + bw} {by}", "none", INK, 4)
        o += E(mx, my, 11, 3.6, "#f6c445", INK, 2)
        ax, ay = x + 18, 62
        if i:
            # Lichtweg: Münze -> Wasseroberfläche -> knapp über den Rand -> Auge
            kx, ky = bx + 14.5, by + 10
            o += L(mx, my - 3, kx, ky, "#e2513b", 2.6) + pfeil(kx, ky, ax + 12, ay + 5, "#e2513b", 2.6, 8)
        else:
            sx, sy = bx, by + 13                  # Licht trifft die Schalenwand
            o += pfeil(mx, my - 3, sx + 4, sy + 9, "#e2513b", 2.6, 8)
            o += L(rand[0], rand[1], ax + 12, ay + 5, "#94a3b8", 2, ' stroke-dasharray="5 5"')
        o += G(ic_auge(), ax - 2, ay, .42)
        o += T("ohne Wasser" if not i else "mit Wasser", x + 78, 182, 13, INK, "middle", 800)
        o += T("nicht zu sehen" if not i else "zu sehen", x + 78, 24, 12, "#4b5563", "middle", 700)
    return o


@bild("sachunterricht/schattenstab", 320, 190)
def schattenstab():
    o = form("M8 132 L312 132 L312 182 L8 182 Z", "#bfe3c6", "#9fd0a9", dx=0, dy=-4, sw=2.4)
    o += P("M40 118 Q160 -40 280 118", "none", "#d9a21b", 2, ' stroke-dasharray="5 6"')
    # Blick nach Süden: Osten links, die Schatten fallen zum Betrachter hin
    for (sx, sy, tx, ty, name, ax) in ((44, 104, 280, 158, "Morgen", 44), (160, 36, 160, 160, "Mittag", 160), (276, 104, 40, 158, "Abend", 276)):
        o += L(160, 140, tx, ty, "#4b5a7a", 7, ' opacity=".8"')
        o += sonne(sx, sy, 13, 8)
        o += T(name, ax if name != "Mittag" else 206, sy - 37 if name != "Mittag" else 30, 13, INK, "middle" if name != "Mittag" else "start", 800)
    o += L(160, 140, 160, 92, INK, 8) + L(160, 139, 160, 93, "#c8874a", 4)
    return o


@bild("sachunterricht/schmetterlinge")
def schmetterlinge():
    o = schatten(150, 184, 70, 6)
    hinten = "M4 10 C26 4 66 14 84 40 C96 62 80 84 58 84 C34 84 14 50 4 10 Z"
    vorne = "M4 6 C18 -30 62 -74 104 -78 C118 -76 116 -60 114 -46 C112 -20 98 6 66 14 C40 20 14 16 4 6 Z"
    def seite():
        f = clip(hinten, P(hinten, "#c2512f", None) + C(66, 56, 17, "#f1ddb0", None) + C(67, 57, 12, "#2c2230", None) + C(68, 57, 7, "#5b86e0", None)) + P(hinten, "none", INK, 2.4)
        return f + clip(vorne, P(vorne, "#e0623a", None) + P("M44 -44 L62 -60 L58 -36 Z", "#2c2230", None) + P("M64 -61 L80 -71 L78 -46 L66 -42 Z", "#f6c445", None) + C(96, -54, 16, "#f6d98a", None) + C(97, -54, 11, "#b5402a", None) + C(99, -55, 6.5, "#5b86e0", None) + C(50, -14, 6, "#2c2230", None) + C(66, -2, 5, "#2c2230", None)) + P(vorne, "none", INK, 2.6)
    o += G(seite(), 150, 96) + f'<g transform="translate(300 0) scale(-1 1)">{G(seite(), 150, 96)}</g>'
    o += P("M147 74 C142 54 134 42 124 34 M153 74 C158 54 166 42 176 34", "none", INK, 2.6) + C(123, 33, 3.4, INK, None) + C(177, 33, 3.4, INK, None)
    o += form("M143 84 C141 110 144 140 150 152 C156 140 159 110 157 84 C156 74 144 74 143 84 Z", "#6b4636", "#50332a", dx=-2, dy=0, sw=2.2) + kreis(150, 76, 7, "#6b4636", sw=2.2, hl=False)
    return o


@bild("sachunterricht/tierspuren")
def tierspuren():
    def pfote(x, y, s, w, f="#8a5a36"):
        p = P("M0 2 C12 2 20 14 17 24 C12 31 6 25 0 25 C-6 25 -12 31 -17 24 C-20 14 -12 2 0 2 Z", f, None)
        for a, b, r in ((-20, -3, -20), (20, -3, 20), (-9, -23, -6), (9, -23, 6)):
            p += f'<ellipse cx="{a}" cy="{b}" rx="7" ry="11" fill="{f}" transform="rotate({r} {a} {b})"/>'
        for a, b, t in ((-24, -16, -3), (24, -16, 3), (-10, -36, -1), (10, -36, 1)):
            p += P(f"M{a - 2.5} {b} L{a + t} {b - 10} L{a + 2.5} {b} Z", f, None)
        return f'<g transform="translate({x} {y}) rotate({w}) scale({s})">{p}</g>'
    o = form("M14 176 C40 128 120 116 168 92 C200 76 214 48 246 24 L286 40 C270 78 250 112 214 132 C170 156 120 150 96 184 Z", "#ecd2ac", "#dcbb8c", dx=-3, dy=-3, sw=2.4)
    o += pfote(52, 164, .5, 46) + pfote(206, 98, .46, 44) + pfote(224, 70, .42, 30) + pfote(256, 48, .38, 36)
    o += L(176, 156, 222, 184, INK, 17) + L(176, 156, 222, 184, "#e2513b", 11.5)
    o += kreis(132, 122, 52, "#64748b", sw=2.8, hl=False) + C(132, 122, 43, "#f6e3c4", INK, 2.2) + pfote(132, 126, 1.05, 20, "#6e4426")
    o += P("M98 112 C102 96 114 88 128 86", "none", "#ffffff", 5)
    return o


if __name__ == "__main__":
    import bilder_v2 as _m
    import bilder_v2_mathe  # noqa: F401  (registriert die Mathe-Bilder)
    import bilder_v2_deutsch  # noqa: F401
    import bilder_v2_sg  # noqa: F401
    import bilder_v2_werken  # noqa: F401
    import bilder_v2_gestalten  # noqa: F401
    _m.run(sys.argv[1:] or list(_m.REG))
