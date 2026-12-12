"""Startseite: Titelbild und die vier Fachkarten."""
from kit import *
from svgkit import svg, T
import vogelkit as VK

B = {}
SW, SH = 600, 390  # Fachkarten: Seitenverhältnis wie die Karte (ca. 1,55)


def karte(inhalt, hg_oben, hg_unten):
    v = uid("v")
    return svg(f'<defs>{verlauf(v, hg_oben, hg_unten)}</defs>' + R(0, 0, SW, SH, f"url(#{v})", 0, None) + inhalt, SW, SH)


# ------------------------------------------------------------------ Mathematik
def start_mathe():
    o = ""
    for i in range(0, SW + 1, 24):
        o += L(i, 0, i, 260, "#c7d8f6", 1.2)
    for j in range(0, 261, 24):
        o += L(0, j, SW, j, "#c7d8f6", 1.2)
    o += T("3 + 4 = 7", 300, 92, 54, "#2d6cdf", "middle", 800)
    o += P("M196 112 Q300 124 404 110", "none", "#e2513b", 4)
    # Tisch
    o += R(-10, 262, SW + 20, 140, "#f3d7a8", 0, INK) + R(-10, 262, SW + 20, 14, "#f8e4c2", 0, INK)
    o += schatten(150, 330, 60) + schatten(262, 330, 44) + schatten(360, 330, 40) + schatten(462, 330, 38)
    o += wuerfel(100, 330, 78) + kugel(262, 330, 44) + kegel(360, 330, 74, 104) + zylinder(462, 330, 66, 92)
    o += lineal(160, 352, 280, 1, -3) + wuerfel_spiel(548, 344, 44, 5, 12) + wuerfel_spiel(52, 352, 40, 3, -14)
    return karte(o, "#eef3fe", "#dbe7fc")


# ------------------------------------------------------------------ Deutsch
def start_deutsch():
    o = ""
    for j in range(60, 270, 30):
        o += L(0, j, SW, j, "#f4cfc8", 1.4)
    o += L(70, 0, 70, 390, "#f0a597", 1.6)
    o += R(-10, 300, SW + 20, 100, "#f6dccf", 0, INK)
    o += schatten(300, 330, 150, 14)
    o += buch_offen(300, 322, 1.35, "#e2513b")
    # Buchstaben, die aus dem Buch steigen
    for t, x, y, sz, f, r in [("A", 236, 176, 78, "#2d6cdf", -12), ("b", 316, 120, 70, "#23935a", 4), ("C", 400, 172, 74, "#f08a3c", 12)]:
        o += f'<g transform="rotate({r} {x} {y})">' + T(t, x + 3, y + 3, sz, "#1e2633") + T(t, x, y, sz, f) + "</g>"
    o += P("M244 206 Q256 222 268 238 M314 150 L306 228 M392 200 Q368 222 344 238", "none", "#e2513b", 2.4, ' stroke-dasharray="2 9"')
    o += sprechblase(132, 66, 150, 66, "Hallo!", 1, "#ffffff", 30)
    o += stift(408, 304, 150, 1, -32, "#ffc93c")
    return karte(o, "#fff5f2", "#fde7e1")


# ------------------------------------------------------------------ Sachunterricht
def start_su():
    o = sonne(500, 72, 32) + wolke(150, 70, 1.1) + wolke(360, 52, .8)
    o += P(f"M-10 250 Q160 214 330 240 T620 232 V400 H-10Z", "#8fd09f", INK)
    o += P(f"M-10 300 Q200 276 420 300 T620 296 V400 H-10Z", "#6cbd84", INK)
    o += baum(120, 290, 1.15)
    # Ast mit Rotkehlchen
    o += P("M128 214 Q170 206 216 210", "none", INK, 9) + P("M128 214 Q170 206 216 210", "none", "#9a6b4a", 4.5)
    o += VK.songbird("rotkehlchen", 190, 210 - 40 * .72, .72)
    o += "".join(gras(x, y, 1) for x, y in [(40, 330), (250, 312), (300, 350), (540, 318), (470, 360)])
    o += blume(260, 330, .9, "#ef6f8f") + blume(560, 340, .8, "#ffffff", "#ffc93c") + tulpe(300, 342, .8, "#e2513b")
    o += schmetterling(330, 150, .8, "#8b5cf6", "#f6a8c8", 12)
    # Lupe über einem Marienkäfer
    o += marienkaefer(420, 296, .7, -20)
    o += clip(C_(430, 288, 40), R(380, 230, 110, 120, "#ffffff", 0, None, extra=' opacity=".5"') + marienkaefer(430, 290, 1.25, -20))
    o += lupe(430, 288, 1, -35)
    return karte(o, "#d9eefb", "#eef7ef")


# ------------------------------------------------------------------ Schulgarten
def start_sg():
    o = sonne(510, 70, 30) + wolke(300, 60, .8)
    o += P("M-10 236 Q200 216 400 232 T620 226 V400 H-10Z", "#a9d98a", INK)
    o += sonnenblume(92, 330, 1.05, 220) + sonnenblume(150, 330, .8, 200)
    # Hochbeet
    o += P("M196 336 Q300 296 404 336", "#7a5232", INK)
    o += R(180, 300, 240, 80, "#b98a5a", 4, INK) + L(180, 326, 420, 326, INK, 2) + L(180, 352, 420, 352, INK, 2)
    o += R(172, 292, 256, 14, "#a47447", 3, INK)
    o += "".join(L(x, 306, x, 380, INK, 1.4, ' stroke-opacity=".35"') for x in (240, 300, 360))
    o += salat(222, 294, .9) + salat(300, 292, 1.0) + salat(378, 294, .9)
    o += "".join(G(P("M0 0 Q-6 -16 0 -30 Q6 -16 0 0Z", "#43a868", INK, 1.8), x, 292, 1, a) for x, a in [(262, -12), (266, 10), (338, -10), (342, 12)])
    o += giesskanne(500, 380, 1.05)
    o += biene(230, 150, .9, -10) + schmetterling(420, 170, .7, "#f6c445", "#f08a3c", -14)
    o += P("M180 168 q20 -24 40 -6 q16 14 30 -10", "none", INK, 2, ' stroke-dasharray="2 8" opacity=".5"')
    o += R(-10, 380, SW + 20, 20, "#7a5232", 0, None)
    return karte(o, "#e9f6fb", "#f3f8e4")


B["start-mathe"] = start_mathe()
B["start-deutsch"] = start_deutsch()
B["start-sachunterricht"] = start_su()
B["start-schulgarten"] = start_sg()


# ------------------------------------------------------------------ Titelbild
def kachel(x, y, inhalt, rot=0, a=76):
    return G(R(-a / 2 + 4, -a / 2 + 6, a, a, "#1e2633", 16, None, extra=' opacity=".18"') + R(-a / 2, -a / 2, a, a, "#ffffff", 16, INK, 2.5) + inhalt, x, y, 1, rot)


def held():
    Wd, Hd = 1600, 495
    v, gl = uid("v"), uid("g")
    o = (f'<defs>{verlauf(v, "#3f74d6", "#a6d6f6")}<radialGradient id="{gl}"><stop offset="0" stop-color="#fff3b0" stop-opacity=".9"/>'
         f'<stop offset="1" stop-color="#fff3b0" stop-opacity="0"/></radialGradient></defs>')
    o += R(0, 0, Wd, Hd, f"url(#{v})", 0, None)
    o += C_(1390, 112, 150, f"url(#{gl})", None) + sonne(1390, 112, 50)
    o += wolke(560, 64, 1.0) + wolke(1010, 70, 1.1) + wolke(1560, 250, .9)
    o += "".join(VK.schwalbe(x, y, .22, r) for x, y, r in [(1010, 175, -20), (1050, 150, -10), (1070, 195, -25)])
    # Hügel
    o += P("M-10 392 Q260 328 560 372 T1120 344 T1620 360 V570 H-10Z", "#9bd6a6", INK, 3)
    o += P("M-10 448 Q380 396 800 436 T1620 424 V570 H-10Z", "#6cbd84", INK, 3)
    o += tanne(925, 420, 1.15) + tanne(975, 404, .85)
    o += schule(1150, 452, .92)
    o += P("M1118 452 Q1100 500 1040 570 L1120 570 Q1160 500 1182 452Z", "#e9d7b4", INK, 2.5)
    o += baum(1440, 448, 1.35) + busch(1300, 452, .9, "#45a86c", "#ef6f8f") + busch(990, 452, .9, "#45a86c", "#ffd45c")
    o += "".join(gras(x, y, 1.1) for x, y in [(120, 452), (360, 446), (690, 450), (1560, 452)])
    o += blume(230, 456, .75, "#ef6f8f") + blume(276, 462, .6, "#ffffff", "#ffc93c") + tulpe(480, 458, .7) + blume(760, 462, .7, "#8b5cf6")
    # schwebende Lernkärtchen
    o += kachel(920, 112, T("1+1", 0, 11, 30, "#2d6cdf"), -10)
    o += kachel(852, 262, T("Aa", 0, 13, 36, "#e2513b"), 8)
    o += kachel(752, 196, G(P("M-22 10 Q-4 -24 24 -16 Q14 16 -22 10Z", "#43a868", INK, 2.2) + P("M-22 10 L14 -10", "none", INK, 1.4)), -6, 70)
    o += kachel(790, 64, P("M0 -20 L6 -6 L21 -6 L9 4 L13 19 L0 10 L-13 19 L-9 4 L-21 -6 L-6 -6Z", "#ffc93c", INK, 2.2), 12, 64)
    s = svg(o, Wd, Hd)
    return s.replace(f'width="{Wd}" height="{Hd}"', f'width="{Wd}" height="{Hd}" preserveAspectRatio="xMidYMid slice"', 1)


B["held"] = held()
