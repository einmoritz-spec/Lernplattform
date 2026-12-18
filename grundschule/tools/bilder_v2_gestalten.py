"""Kategorie-Bilder „Unterricht gestalten“ (Fassung 2), 600×390, Szene mit weichem Hintergrund."""
import math
from kit2 import *  # noqa
from bilder_v2 import bild, ROT, BLAU, GRUEN, GELB, LILA, ORANGE, TUERKIS, kind, sonne, wolke
from bilder_v2_mathe import wuerfel_seite, uhr as _uhr

TXT = "#1e2633"
W_, H_ = 600, 390


def szene(farbe, inhalt, boden=318, bodenfarbe=None):
    bg = mix(farbe, "#ffffff", .9)
    bg2 = mix(farbe, "#ffffff", .8)
    bf = bodenfarbe or mix(farbe, "#e8dcc6", .75)
    gid = uid("g")
    o = (f'<defs><linearGradient id="{gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{bg}"/>'
         f'<stop offset="1" stop-color="{bg2}"/></linearGradient></defs>')
    o += f'<rect width="{W_}" height="{H_}" fill="url(#{gid})"/>'
    o += R(0, boden, W_, H_ - boden, bf, 0, None) + L(0, boden, W_, boden, mix(bf, INK, .25), 2.6)
    return o + inhalt


def note(x, y, f, s=1):
    return G(P("M0 0 L0 -22 L12 -26 L12 -6", "none", f, 3) + E(-3, 0, 5, 3.6, f, None, rot=-20) + E(9, -4, 5, 3.6, f, None, rot=-20), x, y, s)


def blase2(x, y, w, h, text, size=22, f="#ffffff", spitze=-1):
    d = d_rr(x, y, w, h, 14)
    tx = x + (w * .25 if spitze < 0 else w * .75)
    tail = f"M{tx - 10} {y + h - 2} L{tx + spitze * -2} {y + h + 18} L{tx + 10} {y + h - 2} Z"
    return uform([d, tail], f, dunkel(f, .06), dx=-2, dy=-2) + T(text, x + w / 2, y + h / 2 + size * .36, size, TXT, "middle", 800)


def stern(x, y, r, f=GELB, sw=2.2):
    pts = []
    for i in range(10):
        a = math.radians(-90 + i * 36)
        rr = r if i % 2 == 0 else r * .45
        pts.append((x + math.cos(a) * rr, y + math.sin(a) * rr))
    return P("M" + " L".join(f"{f2(a)} {f2(b)}" for a, b in pts) + " Z", f, INK, sw)


def smiley(x, y, r, f, art):
    o = kreis(x, y, r, f, sw=2.2, hl=False) + C(x - r * .35, y - r * .2, r * .1, INK, None) + C(x + r * .35, y - r * .2, r * .1, INK, None)
    if art == "froh":
        o += P(f"M{x - r * .45} {y + r * .2} Q{x} {y + r * .7} {x + r * .45} {y + r * .2}", "none", INK, 2.4)
    elif art == "mittel":
        o += L(x - r * .4, y + r * .35, x + r * .4, y + r * .35, INK, 2.4)
    else:
        o += P(f"M{x - r * .45} {y + r * .5} Q{x} {y + r * .05} {x + r * .45} {y + r * .5}", "none", INK, 2.4)
    return o


@bild("gestalten/begruessung", W_, H_)
def begruessung():
    o = sonne(520, 70, 30) + wolke(110, 70, 1.0)
    o += form(d_rr(250, 96, 104, 222, 6), "#f5ecdc", "#e8dcc3", dx=-3, dy=0, sw=2.6)
    o += form(d_rr(264, 112, 76, 206, 4), "#4f86d6", "#3a6fc0", dx=-3, dy=0, sw=2.6, innen=form(d_rr(276, 130, 52, 46, 4), "#cfe0fb", sh=False, sw=2))
    o += C(328, 226, 4, GELB, INK, 1.6) + form(d_rr(276, 76, 52, 24, 6), "#ffffff", sh=False, sw=2.2) + T("2b", 302, 94, 16, BLAU, "middle", 800)
    o += kind(156, 318, 1.12, haut=2, haar="schwarz", frisur="zoepfe", shirt=ROT, arme=("winken", "unten"), mund="lachen")
    o += kind(446, 318, 1.12, haut=0, haar="hellbraun", frisur="kurz", shirt=GRUEN, arme=("unten", "winken"), mund="lachen")
    o += blase2(60, 112, 108, 46, "Hallo!", 22, spitze=-1) if False else blase2(70, 108, 110, 48, "Hallo!", 22, spitze=1)
    o += blase2(430, 108, 130, 48, "Tschüss!", 22, spitze=-1)
    o += note(64, 236, LILA) + note(536, 230, ROT)
    return szene("#e0901a", o)


@bild("gestalten/einstieg", W_, H_)
def einstieg():
    o = form(d_rr(90, 56, 400, 230, 10), "#8a5a3b", "#6e4528", dx=-3, dy=-3, sw=2.8,
             innen=R(106, 72, 368, 198, "#2f6b4f", 4, None) + T("?", 190, 212, 120, "#ffffff", "middle", 800)
             + T("Zahl des Tages", 370, 120, 22, "#e7f5ec", "middle", 700) + T("24", 370, 190, 64, GELB, "middle", 800)
             + P("M320 214 Q370 226 420 212", "none", "#e7f5ec", 3))
    o += form(d_rr(120, 286, 340, 8, 3), "#a8703a", sh=False, sw=2.2) + form(d_rr(180, 280, 26, 8, 3), "#ffffff", sh=False, sw=1.6) + form(d_rr(214, 280, 18, 8, 3), GELB, sh=False, sw=1.6)
    # Glühbirne
    o += C(486, 88, 34, "#fde68a", None, extra=' opacity=".45"') + kreis(486, 86, 22, "#fff3b0", "#fde68a", sw=2.4) + form(d_rr(476, 106, 20, 14, 3), "#b8b2a8", sh=False, sw=2)
    for a in (-150, -110, -70, -30):
        r = math.radians(a)
        o += L(486 + math.cos(r) * 30, 86 + math.sin(r) * 30, 486 + math.cos(r) * 40, 86 + math.sin(r) * 40, "#f2a81d", 3)
    o += G(form(d_rr(-40, -22, 80, 44, 8), "#ffffff", "#eef2f7", dx=-2, dy=-2, sw=2.4) + T("7 · 8", 0, 9, 24, BLAU, "middle", 800), 500, 330, 1, -8)
    return szene("#2f8a5f", o)


@bild("gestalten/tagesrituale", W_, H_)
def tagesrituale():
    o = form(d_rr(80, 50, 230, 250, 12), "#ffffff", "#eef2f7", dx=-3, dy=-3, sw=2.6, innen=R(80, 50, 230, 42, LILA, 0, None) + T("Heute", 195, 78, 20, "#ffffff", "middle", 800))
    for i, (t, f, fertig) in enumerate([("Kreis", BLAU, True), ("Mathe", ROT, True), ("Pause", GRUEN, False), ("Lesen", ORANGE, False)]):
        y = 118 + i * 44
        o += form(d_rr(100, y - 14, 28, 28, 6), f, sw=2) + T(t, 142, y + 7, 19, TXT, "start", 700)
        o += C(280, y, 9, "none", INK, 2) + (P(f"M275 {y} L279 {y + 4} L286 {y - 5}", "none", GRUEN, 2.6) if fertig else "")
    o += G(_uhr(), 330, 34, 1.05) if False else ""
    o += kreis(446, 110, 50, "#ffffff", "#eef2f7", hl=False, sw=3.4) + "".join(L(446 + math.sin(math.radians(i * 30)) * 44, 110 - math.cos(math.radians(i * 30)) * 44, 446 + math.sin(math.radians(i * 30)) * 38, 110 - math.cos(math.radians(i * 30)) * 38, INK, 2.4) for i in range(12))
    o += L(446, 110, 446, 76, INK, 3) + L(446, 110, 470, 116, INK, 4) + C(446, 110, 4, INK, None)
    o += form(d_rr(392, 198, 108, 100, 10), "#ffffff", "#eef2f7", dx=-3, dy=-3, sw=2.6, innen=R(392, 198, 108, 30, ROT, 0, None) + T("Montag", 446, 219, 15, "#ffffff", "middle", 800) + T("14", 446, 280, 44, TXT, "middle", 800))
    o += form(d_rr(410, 190, 8, 18, 4), "#64748b", sh=False, sw=2) + form(d_rr(474, 190, 8, 18, 4), "#64748b", sh=False, sw=2)
    o += stern(530, 270, 14)
    return szene("#7c4ee0", o)


@bild("gestalten/ruhe", W_, H_)
def ruhe():
    o = T("Pst!", 60, 104, 36, BLAU, "start", 800)
    for i, r in enumerate((60, 90, 120)):
        o += P(f"M{230 - r} {170 - r * .2} Q230 {120 - r * .55} {230 + r} {170 - r * .2}", "none", "#7fa7e6", 3.4, f' opacity="{1 - i * .25:.2f}"')
    o += form(d_ell(230, 296, 110, 24), "#f39aa8", "#e27d8f", dx=0, dy=-3, sw=2.6)
    o += form("M150 230 C150 280 310 280 310 230 Z", "#e3b04a", "#c9922b", dx=-4, dy=-3, sw=2.6, innen=P("M168 252 Q230 270 292 252", "none", "#f6d27a", 3))
    o += form(d_ell(230, 230, 80, 16), "#f3c968", "#e3b04a", dx=0, dy=-2, sw=2.6)
    o += P("M320 270 L392 204", "none", INK, 10) + P("M320 270 L392 204", "none", "#8a5a3b", 6) + kreis(398, 198, 13, "#8a5a3b", sw=2.4, hl=False)
    # Lärmampel
    o += form(d_rr(486, 250, 16, 68, 3), "#475569", sh=False, sw=2.2)
    o += form(d_rr(456, 64, 76, 190, 14), "#2f3542", "#1f242e", dx=-3, dy=0, sw=2.6)
    for i, (f, an) in enumerate([(ROT, False), (GELB, False), ("#2fbf6a", True)]):
        y = 100 + i * 58
        if an:
            o += C(494, y, 34, f, None, extra=' opacity=".25"')
        o += kreis(494, y, 22, f if an else dunkel(f, .55), hl=an, sw=2.2)
    return szene("#2d6cdf", o)


@bild("gestalten/bewegung", W_, H_)
def bewegung():
    o = sonne(520, 70, 30)
    o += form("M0 246 C160 222 420 228 600 240 L600 318 L0 318 Z", "#a9dc8f", sh=False, st=None)
    o += form("M110 330 L170 270 L450 270 L500 330 Z", "#7fa7e6", "#5b8fd6", dx=0, dy=-3, sw=2.6)
    o += kind(232, 300, 1.15, haut=2, haar="schwarz", frisur="locken", shirt=ORANGE, arme=("hoch", "hoch"), mund="lachen")
    o += kind(370, 300, 1.15, haut=0, haar="blond", frisur="pferdeschwanz", shirt=LILA, arme=("hoch", "hoch"), mund="lachen")
    o += kreis(538, 300, 26, "#ffffff", "#e5e7eb", sw=2.6, hl=False, innen=P("M512 300 Q538 280 564 300 M538 274 Q522 300 538 326", "none", ROT, 2.2))
    o += note(84, 160, GRUEN) + note(516, 172, LILA)
    for sx, x in ((-1, 196), (1, 268), (-1, 334), (1, 406)):
        o += P(f"M{x} 96 q{sx * 8} 10 0 20", "none", "#94a3b8", 2.6)
    return szene("#1f8fbf", o, boden=318, bodenfarbe="#9fd07f")


@bild("gestalten/spiele", W_, H_)
def spiele():
    brett_ = G(form(d_rr(-160, -96, 320, 192, 14), "#fff8e8", "#f2e6c8", dx=-3, dy=-3, sw=2.8,
                    innen="".join(kreis(-130 + (i % 9) * 32, -60 + (i // 9) * 52 + (10 if (i // 9) % 2 else 0), 11, [ROT, GELB, GRUEN, BLAU][i % 4], sw=1.8, hl=False) for i in range(27))
                    + form(d_rr(110, 58, 34, 30, 6), "#ffffff", sh=False, sw=2, innen=stern(127, 73, 10))), 300, 182, 1, -6)
    o = brett_
    for (x, y, f) in [(250, 140, ROT), (326, 190, BLAU), (200, 214, GRUEN)]:
        o += form(f"M{x - 12} {y + 14} C{x - 12} {y} {x - 6} {y - 4} {x - 4} {y - 8} L{x + 4} {y - 8} C{x + 6} {y - 4} {x + 12} {y} {x + 12} {y + 14} Z", f, dunkel(f, .2), dx=-2, dy=0, sw=2.2) + kreis(x, y - 14, 8, f, sw=2.2)
    o += G(form(d_rr(-30, -40, 60, 80, 8), "#ffffff", "#eef2f7", dx=-2, dy=-2, sw=2.4) + T("A", -6, 14, 40, ROT, "middle", 800), 116, 300, 1, -14)
    o += G(form(d_rr(-30, -40, 60, 80, 8), "#ffffff", "#eef2f7", dx=-2, dy=-2, sw=2.4) + T("7", 2, 14, 40, BLAU, "middle", 800), 150, 306, 1, 6)
    o += wuerfel_seite(480, 300, 56, 5, "#ffffff", 14) + wuerfel_seite(420, 330, 42, 3, "#ffffff", -10)
    return szene("#d9533b", o)


@bild("gestalten/gruppen", W_, H_)
def gruppen():
    def teil(x, y, f, r):
        d = "M-44 -44 L-10 -44 C-10 -58 10 -58 10 -44 L44 -44 L44 -10 C58 -10 58 10 44 10 L44 44 L10 44 C10 30 -10 30 -10 44 L-44 44 L-44 10 C-30 10 -30 -10 -44 -10 Z"
        return G(form(d, f, dunkel(f, .16), dx=-4, dy=-4, sw=2.6), x, y, 1, r)
    o = teil(206, 128, ROT, -6) + teil(312, 118, BLAU, 4) + teil(200, 234, GELB, 3) + teil(306, 230, GRUEN, -4)
    # Losbecher mit farbigen Stäbchen
    for i, f in enumerate([ROT, BLAU, GELB, GRUEN, LILA, ORANGE]):
        o += L(442 + i * 12, 214, 438 + i * 14, 150 - (i % 2) * 14, INK, 8) + L(442 + i * 12, 214, 438 + i * 14, 150 - (i % 2) * 14, f, 4.4)
    o += form("M424 196 L520 196 L510 312 L434 312 Z", "#ffffff", "#e5e7eb", dx=-3, dy=0, sw=2.6, innen=L(440, 246, 504, 246, "#cbd5e1", 2))
    return szene("#a0742c", o)


@bild("gestalten/kooperativ", W_, H_)
def kooperativ():
    o = kind(216, 330, 1.38, haut=3, haar="schwarz", frisur="kurz", shirt=BLAU, arme=("halten", "halten"), blick=1)
    o += kind(396, 330, 1.38, haut=0, haar="hellbraun", frisur="zoepfe", shirt=ROT, arme=("halten", "halten"), mund="lachen", blick=-1)
    o += form(d_rr(110, 226, 390, 18, 5), "#c8874a", "#a8703a", dx=0, dy=-3, sw=2.6)
    o += form(d_rr(130, 244, 16, 74, 3), "#a8703a", sw=2.2) + form(d_rr(464, 244, 16, 74, 3), "#a8703a", sw=2.2)
    o += form("M260 226 L304 218 L348 226 L304 230 Z", "#ffffff", sh=False, sw=2.2) + L(304, 218, 304, 230, INK, 1.6)
    # Think – Pair – Share
    o += kreis(110, 88, 32, "#ffffff", sh=False, sw=2.4, hl=False, innen=kreis(110, 84, 12, "#fde68a", sw=2) + R(104, 96, 12, 8, "#cbd5e1", 1, INK, 1.6)) + C(146, 128, 6, "#ffffff", INK, 2) + C(160, 144, 4, "#ffffff", INK, 1.8)
    o += blase2(270, 46, 76, 56, "1", 32, "#dbe8fb", -1)
    o += blase2(410, 62, 76, 56, "2", 32, "#fbe1dc", 1)
    o += P("M350 60 C370 44 392 46 406 62", "none", GRUEN, 3) + P("M398 56 L406 62 L398 68", "none", GRUEN, 3)
    return szene("#23935a", o)


@bild("gestalten/abschluss", W_, H_)
def abschluss():
    o = form(d_rr(196, 230, 10, 88, 3), "#8a5a3b", sw=2.2)
    for i, (r, f) in enumerate([(98, "#ffffff"), (76, "#fbd5cf"), (54, "#f6a597"), (32, "#e2513b")]):
        o += C(200, 172, r, f, INK, 2.4)
    o += L(200, 70, 200, 274, "#94a3b8", 1.4) + L(98, 172, 302, 172, "#94a3b8", 1.4)
    for (x, y, f) in [(186, 160, BLAU), (226, 150, LILA), (176, 198, GELB), (238, 196, GRUEN), (210, 176, BLAU)]:
        o += C(x, y, 7, f, INK, 1.8)
    for i, art in enumerate(["froh", "mittel", "traurig"]):
        x, y = 420 + (i % 2) * 22 - 10, 96 + i * 72
        f = ["#4ac373", GELB, "#f08a6a"][i]
        o += G(form(d_rr(-40, -32, 80, 64, 8), "#ffffff", "#eef2f7", dx=-2, dy=-2, sw=2.4) + smiley(0, 0, 22, f, art), x, y, 1, [4, -6, 3][i])
    o += G(form("M-56 -26 L56 -26 L56 -10 C48 -10 48 10 56 10 L56 26 L-56 26 Z", "#fde3a0", "#f6d27a", dx=-2, dy=-2, sw=2.4) + L(-30, -26, -30, 26, "#c9922b", 1.6, ' stroke-dasharray="4 4"') + T("EXIT", 10, 8, 22, ROT, "middle", 800), 530, 300, 1, 12)
    return szene("#e0761a", o)


@bild("gestalten/klassenfuehrung", W_, H_)
def klassenfuehrung():
    o = form(d_rr(70, 40, 220, 270, 12), "#ffffff", "#eef2f7", dx=-3, dy=-3, sw=2.6, innen=R(70, 40, 220, 44, "#3a5fc0", 0, None) + T("Unsere Regeln", 180, 70, 19, "#ffffff", "middle", 800))
    for i in range(5):
        y = 114 + i * 40
        o += C(100, y, 11, "#ddf2e4", GRUEN, 2) + P(f"M94 {y} L99 {y + 5} L107 {y - 5}", "none", GRUEN, 2.6) + L(124, y, 262 - (i % 2) * 30, y, "#cbd5e1", 5)
    o += form(d_rr(352, 64, 190, 52, 10), "#fff8e8", "#f2e6c8", dx=-2, dy=-2, sw=2.4, innen="".join(stern(380 + i * 34, 90, 13, GELB if i < 3 else "#ffffff", 2) for i in range(5)))
    # Klassenrat: Tisch mit Glocke und Redeblase
    o += form(d_rr(350, 230, 200, 14, 4), "#c8874a", "#a8703a", dx=0, dy=-2.5, sw=2.4) + form(d_rr(366, 244, 12, 74, 2), "#a8703a", sw=2) + form(d_rr(522, 244, 12, 74, 2), "#a8703a", sw=2)
    o += form("M410 230 C410 200 450 200 450 230 Z", GELB, "#d9a21b", dx=-2, dy=-2, sw=2.4) + form(d_rr(402, 226, 56, 8, 3), "#d9a21b", sh=False, sw=2.2) + C(430, 196, 5, GELB, INK, 2)
    o += blase2(474, 150, 78, 48, "…", 26, "#ffffff", -1)
    return szene("#3a5fc0", o)


@bild("gestalten/jahreskreis", W_, H_)
def jahreskreis():
    o = P("M0 30 Q300 80 600 26", "none", INK, 2.4)
    for i in range(13):
        t = (i + .5) / 13
        x = t * 600
        y = 30 + 50 * 4 * t * (1 - t) * .5 + 2
        f = [ROT, GELB, GRUEN, BLAU, LILA][i % 5]
        o += P(f"M{x - 13} {y} L{x + 13} {y} L{x} {y + 24} Z", f, INK, 2)
    cx, cy, r = 300, 210, 108
    for i, (f, ic) in enumerate([("#dbe8fb", "schnee"), ("#ddf2e4", "bluete"), ("#fdf0cf", "sonne"), ("#fde3d3", "blatt")]):
        a0, a1 = math.radians(180 + i * 90), math.radians(270 + i * 90)
        d = f"M{cx} {cy} L{cx + r * math.cos(a0):.1f} {cy + r * math.sin(a0):.1f} A{r} {r} 0 0 1 {cx + r * math.cos(a1):.1f} {cy + r * math.sin(a1):.1f} Z"
        o += P(d, f, INK, 2.6)
        am = (a0 + a1) / 2
        px, py = cx + math.cos(am) * r * .58, cy + math.sin(am) * r * .58
        if ic == "schnee":
            o += P(f"M{px - 16} {py} L{px + 16} {py} M{px - 8} {py - 14} L{px + 8} {py + 14} M{px - 8} {py + 14} L{px + 8} {py - 14}", "none", "#3f86d6", 3)
        elif ic == "bluete":
            o += "".join(G(form("M0 0 C6 -4 6 -12 0 -14 C-6 -12 -6 -4 0 0 Z", "#ef6f8f", sh=False, sw=1.6), px, py, 1, k * 72) for k in range(5)) + C(px, py, 4, GELB, INK, 1.4)
        elif ic == "sonne":
            o += sonne(px, py, 12, 8)
        else:
            o += G(form(blatt_d(30, 12), "#e08a3a", "#c9562c", dx=-1.5, dy=0, sw=2) + P("M0 -2 L0 -26", "none", "#a8461c", 1.6), px, py + 14, 1, 20)
    o += kreis(cx, cy, 18, "#ffffff", sw=2.4, hl=False) + L(cx, cy, cx, cy - 11, INK, 2.4) + L(cx, cy, cx + 8, cy + 3, INK, 2.4)
    # Geburtstagskuchen
    o += form(d_rr(474, 270, 80, 48, 8), "#f6a8c8", "#ef8fb6", dx=-2, dy=-2, sw=2.4, innen=P("M474 282 q10 8 20 0 q10 8 20 0 q10 8 20 0 q10 8 20 0", "none", "#ffffff", 3))
    for i in range(3):
        x = 494 + i * 20
        o += form(d_rr(x - 3, 248, 6, 22, 2), [BLAU, GELB, GRUEN][i], sh=False, sw=1.6) + form(f"M{x} 236 C{x + 5} 242 {x + 4} 248 {x} 248 C{x - 4} 248 {x - 5} 242 {x} 236 Z", ORANGE, sh=False, sw=1.4)
    o += stern(84, 270, 14) + stern(120, 230, 9, LILA)
    return szene("#9a4ec9", o)


@bild("gestalten/vertretung", W_, H_)
def vertretung():
    o = P("M236 100 L236 76 C236 62 246 56 260 56 L340 56 C354 56 364 62 364 76 L364 100", "none", INK, 12) + P("M236 100 L236 76 C236 62 246 56 260 56 L340 56 C354 56 364 62 364 76 L364 100", "none", "#b91c1c", 7)
    o += form(d_rr(130, 96, 340, 216, 20), ROT, "#c23a27", dx=-5, dy=-5, sw=2.8, innen=R(130, 160, 340, 8, "#c23a27", 0, None) + form(d_rr(190, 104, 40, 18, 4), GELB, sh=False, sw=2) + form(d_rr(370, 104, 40, 18, 4), GELB, sh=False, sw=2))
    o += kreis(214, 236, 40, "#ffffff", sw=2.4, hl=False, innen=P("M206 212 L222 212 L222 228 L238 228 L238 244 L222 244 L222 260 L206 260 L206 244 L190 244 L190 228 L206 228 Z", ROT, None))
    o += wuerfel_seite(306, 210, 52, 5, "#ffffff", -12)
    o += G(form(d_rr(-38, -24, 76, 48, 8), "#ffffff", "#eef2f7", dx=-2, dy=-2, sw=2.4) + T("ABC", 0, 8, 22, BLAU, "middle", 800), 398, 266, 1, -8)
    o += stern(420, 190, 14)
    # Wecker
    o += kreis(530, 262, 44, "#ffffff", "#eef2f7", hl=False, sw=3, innen=L(530, 262, 530, 236, INK, 3) + L(530, 262, 548, 270, INK, 3.4) + C(530, 262, 4, INK, None))
    o += kreis(498, 222, 13, GELB, sw=2.4, hl=False) + kreis(562, 222, 13, GELB, sw=2.4, hl=False)
    o += L(504, 300, 496, 314, INK, 4) + L(556, 300, 564, 314, INK, 4)
    for a in (-60, -40, -140, -120):
        r = math.radians(a)
        o += L(530 + math.cos(r) * 62, 252 + math.sin(r) * 62, 530 + math.cos(r) * 74, 252 + math.sin(r) * 74, "#94a3b8", 3)
    return szene("#c2412d", o)
