"""Deutsch-Bilder (Fassung 2)."""
import math
from kit2 import *  # noqa
from bilder_v2 import bild, ROT, BLAU, GRUEN, GELB, LILA, ORANGE, TUERKIS, kind, VOEGEL, ast, sonne

TXT = "#1e2633"
KARTEN = {"blau": ("#dbe8fb", "#1b4aa3"), "rot": ("#fbe1dc", "#b23a27"), "gruen": ("#d8f0e0", "#17693f"),
          "gelb": ("#fdf0cf", "#8a6a1a"), "lila": ("#e8e1fd", "#5b3fb0"), "orange": ("#fde6d3", "#a24a12")}


def karte(x, y, text, farbe="blau", size=18, pad=12, h=None, cx=True):
    bg, fg = KARTEN[farbe]
    w = TW(text, size) + 2 * pad
    h = h or size + 16
    x0 = x - w / 2 if cx else x
    o = form(d_rr(x0, y - h / 2, w, h, 9), bg, dunkel(bg, .08), dx=-2, dy=-2, sw=2.2)
    o += T(text, x0 + w / 2, y + size * .36, size, fg, "middle", 800)
    return o


def blase(x, y, w, h, f="#ffffff", spitze=(-1, 1), inhalt=""):
    sx, sy = spitze
    tx = x + (w * .22 if sx < 0 else w * .78)
    ty = y + (h if sy > 0 else 0)
    d = d_rr(x, y, w, h, 12)
    tail = f"M{tx - 9} {ty - 2 * sy} L{tx + sx * 4} {ty + 14 * sy} L{tx + 9} {ty - 2 * sy} Z"
    return uform([d, tail], f, dunkel(f, .07), dx=-2, dy=-2, innen=inhalt)


def papier(x, y, w, h, zeilen=6, f="#ffffff", rot=0, linie="#cbd5e1", oben=14):
    inn = "".join(L(x + 12, y + oben + i * 12, x + w - 12 - (18 if i == zeilen - 1 else 0), y + oben + i * 12, linie, 2.6) for i in range(zeilen))
    return G(form(d_rr(x, y, w, h, 6), f, "#e9eef4", dx=-2.5, dy=-2.5, sw=2.4, innen=inn), 0, 0, 1, rot) if not rot else \
        G(form(d_rr(x, y, w, h, 6), f, "#e9eef4", dx=-2.5, dy=-2.5, sw=2.4, innen=inn), 0, 0, 1, rot)


def buch_offen(x, y, s=1, umschlag=BLAU, seiten="#fffdf7", links="", rechts=""):
    o = form("M-92 -46 L0 -40 L92 -46 L92 18 L0 24 L-92 18 Z", umschlag, dunkel(umschlag, .15), dx=0, dy=-3, sw=2.6)
    o += form("M-84 -54 C-50 -60 -18 -56 0 -46 L0 16 C-18 8 -50 4 -84 10 Z", seiten, "#efe8da", dx=2, dy=-2, sw=2.4, innen=links)
    o += form("M84 -54 C50 -60 18 -56 0 -46 L0 16 C18 8 50 4 84 10 Z", seiten, "#efe8da", dx=-2, dy=-2, sw=2.4, innen=rechts)
    return G(o, x, y, s)


def textzeilen(x1, x2, y, n, dy=10, f="#cbd5e1", sw=2.6):
    return "".join(L(x1, y + i * dy, x2 - (14 if i == n - 1 else 0), y + i * dy, f, sw) for i in range(n))


def buch_zu(x, y, w, h, f, titel="", rot=0):
    o = form(d_rr(-w / 2, -h / 2, w, h, 5), f, dunkel(f, .16), dx=-3, dy=-3, sw=2.6,
             innen=R(-w / 2, -h / 2, 9, h, dunkel(f, .22), 0, None) + titel)
    return G(o, x, y, 1, rot)


def stift(x, y, l=110, rot=-45, f=GELB):
    o = form(f"M0 0 L14 -7 L{l} -7 L{l} 7 L14 7 Z", f, dunkel(f, .15), dx=0, dy=-2.5, sw=2.4)
    o += form(f"M{l} -7 L{l + 10} -7 L{l + 10} 7 L{l} 7 Z", "#f39aa8", sh=False, sw=2.2)
    o += P("M0 0 L14 -7 L14 7 Z", "#f3d9b1", INK, 2) + P("M0 0 L5 -2.5 L5 2.5 Z", INK, None)
    return G(o, x, y, 1, rot)


# ------------------------------------------------------------ Wortarten & Rechtschreibung
@bild("deutsch/adjektive", 240, 160)
def adjektive():
    o = karte(66, 50, "groß", "gruen", 18) + karte(170, 50, "größer", "gruen", 20) + karte(120, 112, "am größten", "gruen", 23)
    return o


@bild("deutsch/nomen", 240, 160)
def nomen():
    return karte(66, 54, "der Hund", "blau", 17) + karte(176, 54, "die Katze", "rot", 17) + karte(120, 112, "das Haus", "gruen", 17)


@bild("deutsch/pronomen", 240, 160)
def pronomen():
    o = ""
    for i, t in enumerate(["ich", "du", "er sie es"]):
        o += karte([40, 92, 172][i], 52, t, "gelb", 16)
    for i, t in enumerate(["wir", "ihr", "sie"]):
        o += karte(58 + i * 62, 108, t, "gelb", 16)
    return o


@bild("deutsch/verben", 240, 160)
def verben():
    return karte(66, 52, "laufen", "rot", 17) + karte(172, 52, "lesen", "rot", 17) + karte(120, 110, "er spielt", "rot", 17)


@bild("deutsch/kleine-wortarten", 240, 160)
def kleine_wortarten():
    o = karte(64, 40, "auf", "lila", 16) + karte(150, 40, "und", "orange", 16) + karte(96, 84, "weil", "orange", 16)
    o += karte(184, 84, "unter", "lila", 16) + karte(78, 128, "oder", "orange", 16) + karte(164, 128, "hinter", "lila", 16)
    return o


@bild("deutsch/wortfamilie", 240, 160)
def wortfamilie():
    o = form(d_rr(112, 104, 16, 50, 4), "#8a5a3b", "#6e4528", dx=-2, dy=0, sw=2.4)
    o += uform([d_ell(120, 74, 92, 46)], "#c9ecd3", "#b0dfc0", dx=-3, dy=-3)
    o += T("fahren", 120, 58, 18, "#17693f", "middle", 800)
    o += T("Fahrer", 78, 84, 13, "#17693f", "middle", 800) + T("Fahrrad", 160, 84, 13, "#17693f", "middle", 800) + T("Abfahrt", 120, 106, 13, "#17693f", "middle", 800)
    return o


@bild("deutsch/gross", 240, 160)
def gross():
    o = T("H", 72, 112, 84, ROT, "middle", 800) + T("h", 168, 112, 84, BLAU, "middle", 800)
    o += karte(120, 140, "der Hund – hell", "gelb", 12, 8) if False else ""
    return o


@bild("deutsch/anlaute", 240, 160)
def anlaute():
    o = form(d_rr(20, 30, 100, 100, 14), "#ffffff", "#eef2f7", dx=-3, dy=-3, sw=2.6, innen=T("A a", 70, 96, 44, ROT, "middle", 800))
    o += apfel(176, 84, 38)
    return o


@bild("deutsch/doppel", 240, 160)
def doppel():
    # kurzer Vokal: Punkt darunter, langer Vokal: Strich darunter
    o = T("Ball", 120, 64, 40, TXT, "middle", 800)
    xa = 120 - TW("Ball", 40) / 2 + TW("B", 40) + TW("a", 40) / 2
    o += C(xa, 78, 4, ROT, None)
    o += T("Biene", 120, 128, 40, TXT, "middle", 800)
    x0 = 120 - TW("Biene", 40) / 2 + TW("B", 40)
    o += L(x0 + 1, 142, x0 + TW("ie", 40) - 1, 142, BLAU, 4)
    return o


@bild("deutsch/s-laute", 240, 160)
def s_laute():
    o = ""
    for i, (t, f) in enumerate([("s", BLAU), ("ss", ROT), ("ß", GRUEN)]):
        x = 44 + i * 76
        o += form(d_rr(x - 30, 46, 60, 66, 12), "#ffffff", "#eef2f7", dx=-2.5, dy=-2.5, sw=2.4, innen=T(t, x, 96, 42, f, "middle", 800))
    return o


@bild("deutsch/silben", 240, 160)
def silben():
    o = ""
    for i, (t, f) in enumerate([("Ba", BLAU), ("na", ROT), ("ne", BLAU)]):
        x = 52 + i * 68
        o += T(t, x, 84, 36, TXT, "middle", 800)
        o += P(f"M{x - 24} 98 Q{x} 124 {x + 24} 98", "none", f, 4)
    return o


@bild("deutsch/satzarten", 240, 160)
def satzarten():
    return (T("Ich lache.", 120, 46, 21, TXT, "middle", 800) + T("Lachst du?", 120, 90, 21, BLAU, "middle", 800)
            + T("Lach mal!", 120, 134, 21, ROT, "middle", 800))


@bild("deutsch/satzzeichen", 240, 160)
def satzzeichen():
    o = ""
    for i, (t, f) in enumerate([(".", TXT), ("?", BLAU), ("!", ROT), (",", ORANGE), ("„“", GRUEN)]):
        x = 30 + i * 45
        o += T(t, x, 104, 50, f, "middle", 800)
    return o


@bild("deutsch/satzglieder", 240, 160)
def satzglieder():
    o = ""
    teile = [("Die Katze", "blau", "Wer?"), ("jagt", "rot", "Was tut?"), ("die Maus", "gruen", "Wen?")]
    x = 10
    for t, f, q in teile:
        w = TW(t, 15) + 16
        o += karte(x, 70, t, f, 15, 8, cx=False)
        o += T(q, x + w / 2, 110, 12, "#6b7280", "middle", 700)
        x += w + 6
    return o


@bild("deutsch/satzglieder-gross", 600, 290)
def satzglieder_gross():
    o = T("Satzglieder erfragen", 40, 40, 17, "#6b7280", "start", 800)
    teile = [("Der Igel", "blau", "Wer?"), ("frisst", "rot", "Was tut?"), ("am Abend", "gelb", "Wann?"), ("einen Wurm", "gruen", "Wen?")]
    x = 40
    pos = {}
    for t, f, q in teile:
        w = TW(t, 22) + 28
        o += karte(x, 96, t, f, 22, 14, 44, cx=False)
        o += T(q, x + w / 2, 144, 15, "#6b7280", "middle", 700)
        pos[t] = (x, w, f)
        x += w + 10
    o += T("Umstellprobe", 40, 196, 17, "#6b7280", "start", 800)
    x = 40
    for t in ["Am Abend", "frisst", "der Igel", "einen Wurm."]:
        key = {"Am Abend": "am Abend", "der Igel": "Der Igel", "einen Wurm.": "einen Wurm"}.get(t, t)
        f = pos[key][2]
        w = TW(t, 22) + 28
        o += karte(x, 246, t, f, 22, 14, 44, cx=False)
        x += w + 10
    return o


@bild("deutsch/satzgefuege", 240, 160)
def satzgefuege():
    o = karte(64, 58, "Ich bleibe drin,", "blau", 14, 8)
    o += karte(166, 104, "weil es regnet.", "orange", 14, 8)
    o += T("Hauptsatz", 64, 92, 11, "#1b4aa3", "middle", 800) + T("Nebensatz", 166, 138, 11, "#a24a12", "middle", 800)
    return o


@bild("deutsch/strategien", 240, 160)
def strategien():
    o = ""
    ic = [("Mitsprechen", "gelb", P("M-8 -2 Q0 8 8 -2", "none", "#8a6a1a", 3) + C(-6, -8, 2, "#8a6a1a", None) + C(6, -8, 2, "#8a6a1a", None)),
          ("Verlängern", "blau", P("M-10 0 L10 0 M4 -6 L10 0 L4 6", "none", "#1b4aa3", 3.2)),
          ("Ableiten", "gruen", P("M0 10 L0 -2 M0 -2 L-8 -10 M0 -2 L8 -10", "none", "#17693f", 3.2)),
          ("Merken", "rot", P("M0 -10 L3 -3 L10 -3 L4 2 L6 9 L0 5 L-6 9 L-4 2 L-10 -3 L-3 -3 Z", "#e2513b", "#b23a27", 1.6))]
    for i, (t, f, sym) in enumerate(ic):
        x = 33 + i * 58
        bg, fg = KARTEN[f]
        o += form(d_rr(x - 22, 40, 44, 44, 10), bg, dunkel(bg, .08), dx=-2, dy=-2, sw=2.2, innen=G(sym, x, 62))
        o += T(t, x, 102 + (13 if i % 2 else 0), 10, fg, "middle", 800)
    return o


@bild("deutsch/woerterbuch", 240, 160)
def woerterbuch():
    o = schatten(120, 146, 70, 5)
    o += buch_zu(112, 80, 86, 112, BLAU, T("A–Z", 4, 10, 26, "#ffffff", "middle", 800))
    for i, b in enumerate("ABC"):
        o += form(d_rr(156, 32 + i * 22, 18, 20, 3), ["#fde3a0", "#fbd5cf", "#c9ecd3"][i], sh=False, sw=2, innen=T(b, 165, 47 + i * 22, 12, TXT, "middle", 800))
    return o


# ------------------------------------------------------------ Lesen, Schreiben, Literatur
@bild("deutsch/bilderbuch", 240, 160)
def bilderbuch():
    links = (sonne(-50, -36, 8, 8) if False else C(-56, -36, 7, GELB, INK, 1.8)) + P("M-80 4 L-62 -22 L-48 -8 L-36 -18 L-14 4 Z", "#5fb35f", INK, 2)
    rechts = textzeilen(14, 74, -38, 4, 10)
    return schatten(120, 140, 92, 5) + buch_offen(120, 104, 1.05, ROT, links=links, rechts=rechts)


@bild("deutsch/kinderbuch", 240, 160)
def kinderbuch():
    o = schatten(120, 146, 84, 5)
    for i, (f, w) in enumerate([(BLAU, 150), (ROT, 140), (GRUEN, 146), (GELB, 132)]):
        y = 132 - i * 22
        o += form(d_rr(120 - w / 2, y - 20, w, 20, 3), f, dunkel(f, .16), dx=-2.5, dy=-2, sw=2.4,
                  innen=L(120 - w / 2 + 18, y - 10, 120 + w / 2 - 30, y - 10, hell(f, .5), 3))
    return o


@bild("deutsch/erstleseliteratur", 240, 160)
def erstleseliteratur():
    o = schatten(120, 146, 76, 5)
    o += form(d_rr(56, 28, 128, 112, 8), "#ffffff", "#eef2f7", dx=-3, dy=-3, sw=2.6,
              innen=form(d_rr(68, 40, 104, 46, 6), "#fdf0cf", sh=False, sw=2, innen=C(90, 56, 7, GELB, INK, 1.8) + P("M72 84 L96 62 L112 76 L128 66 L168 84 Z", "#5fb35f", INK, 2))
              + T("Der Hund", 120, 106, 16, TXT, "middle", 800) + T("rennt.", 120, 126, 16, TXT, "middle", 800))
    return o


@bild("deutsch/geschichte", 240, 160)
def geschichte():
    o = schatten(110, 146, 70, 5)
    o += papier(60, 22, 112, 120, 7, oben=24)
    o += stift(84, 120, 92, -58, BLAU)
    o += G(P("M0 -10 L3 -3 L10 -2 L4 3 L6 10 L0 6 L-6 10 L-4 3 L-10 -2 L-3 -3 Z", GELB, INK, 2), 194, 42, 1.3)
    return o


@bild("deutsch/gedicht", 240, 160)
def gedicht():
    o = schatten(120, 146, 70, 5)
    o += form(d_rr(56, 22, 128, 120, 8), "#ffffff", "#eef2f7", dx=-3, dy=-3, sw=2.6)
    for i, (t, reim) in enumerate([("Maus", ROT), ("Haus", ROT), ("Ball", BLAU), ("Fall", BLAU)]):
        y = 50 + i * 24
        o += T(t, 108, y, 18, TXT, "middle", 800)
    o += P("M146 42 Q160 54 146 66", "none", ROT, 3) + P("M146 90 Q160 102 146 114", "none", BLAU, 3)
    return o


@bild("deutsch/elfchen", 240, 160)
def elfchen():
    zeilen = [("Herbst", ROT), ("bunte Blätter", ORANGE), ("sie fallen leise", "#c98a1a"), ("ich sammle sie alle", GRUEN), ("schön", BLAU)]
    return "".join(T(t, 120, 30 + i * 26, 16, f, "middle", 800) for i, (t, f) in enumerate(zeilen))


@bild("deutsch/brief", 240, 160)
def brief():
    o = schatten(120, 146, 96, 5)
    # Vorderseite: Absender oben links, Briefmarke oben rechts, Empfänger unten rechts (Lasche ist hinten)
    o += form(d_rr(26, 32, 188, 110, 8), "#ffffff", "#eef2f7", dx=-3, dy=-3, sw=2.6,
              innen="".join(T(t, 38, 50 + i * 10, 8, "#6b7280", "start", 700) for i, t in enumerate(["Mia Berger", "Lindenweg 4", "99084 Erfurt"]))
              + "".join(T(t, 112, 100 + i * 14, 11.5, TXT, "start", 700) for i, t in enumerate(["Rosa Berger", "Gartenstraße 12", "04109 Leipzig"])))
    o += form(d_rr(176, 42, 26, 32, 2), ROT, sw=2, innen=L(183, 53, 195, 53, "#fff", 2) + L(183, 61, 195, 61, "#fff", 2))
    return o


@bild("deutsch/sachtext", 240, 160)
def sachtext():
    o = schatten(120, 146, 84, 5)
    o += form(d_rr(40, 22, 160, 122, 8), "#ffffff", "#eef2f7", dx=-3, dy=-3, sw=2.6,
              innen=T("Der Igel", 54, 46, 15, TXT, "start", 800) + textzeilen(54, 124, 62, 6, 11)
              + form(d_rr(134, 56, 52, 44, 5), "#d8f0e0", sh=False, sw=2, innen=G(form("M-14 6 C-14 -8 -4 -12 6 -10 C12 -8 16 -2 16 6 Z", "#7a5638", sh=False, sw=1.6) + C(14, 4, 1.6, INK, None), 160, 80)))
    return o


@bild("deutsch/lesestrategien", 240, 160)
def lesestrategien():
    o = schatten(110, 146, 70, 5)
    o += form(d_rr(50, 22, 112, 120, 8), "#ffffff", "#eef2f7", dx=-3, dy=-3, sw=2.6,
              innen=textzeilen(64, 148, 42, 7, 13) + R(64, 64, 58, 8, "#fde68a", 2, None, extra=' opacity=".85"'))
    o += stift(126, 116, 80, -60, GELB)
    return o


@bild("deutsch/literarisches-gespraech", 240, 160)
def literarisches_gespraech():
    o = buch_zu(120, 84, 34, 46, GRUEN, "", 0)
    o += blase(18, 18, 64, 34, "#ffffff", (1, 1), textzeilen(28, 72, 30, 2, 10, "#94a3b8"))
    o += blase(158, 18, 64, 34, "#fdf0cf", (-1, 1), textzeilen(168, 212, 30, 2, 10, "#c9a54a"))
    o += blase(18, 112, 64, 34, "#dbe8fb", (1, -1), textzeilen(28, 72, 124, 2, 10, "#7fa7e6"))
    o += blase(158, 112, 64, 34, "#fbe1dc", (-1, -1), textzeilen(168, 212, 124, 2, 10, "#e69a8c"))
    return o


@bild("deutsch/literarisches-lernen", 240, 160)
def literarisches_lernen():
    o = schatten(120, 148, 90, 5)
    o += buch_offen(120, 118, .95, LILA, links=textzeilen(-74, -14, -40, 4, 11), rechts=textzeilen(14, 74, -40, 4, 11))
    o += form(d_kreis(120, 36, 14), "#fde68a", "#f6c445", dx=-1.5, dy=-1.5, sw=2.4) + form(d_rr(113, 48, 14, 9, 2), "#cbd5e1", sh=False, sw=2)
    for a in (-150, -110, -70, -30):
        aa = math.radians(a)
        o += L(120 + math.cos(aa) * 20, 36 + math.sin(aa) * 20, 120 + math.cos(aa) * 28, 36 + math.sin(aa) * 28, "#f2a81d", 2.6)
    return o


@bild("deutsch/handlungs-produktionsorientiert", 240, 160)
def handlungs_produktionsorientiert():
    o = schatten(110, 146, 80, 5)
    o += buch_zu(90, 88, 84, 108, ROT, form(d_rr(-24, -20, 48, 16, 3), "#ffffff", sh=False, sw=2) + L(-16, -12, 16, -12, "#e69a8c", 2.4), 0)
    o += stift(150, 120, 92, -60, GELB)
    o += G(form(d_rr(-14, -14, 28, 28, 6), "#c9ecd3", sh=False, sw=2) + P("M-6 0 L-1 5 L7 -5", "none", "#17693f", 3), 186, 40) if False else ""
    o += G(P("M0 -10 L3 -3 L10 -2 L4 3 L6 10 L0 6 L-6 10 L-4 3 L-10 -2 L-3 -3 Z", GELB, INK, 2), 186, 40, 1.4)
    return o


@bild("deutsch/realistische-kinderliteratur", 240, 160)
def realistische_kinderliteratur():
    o = schatten(120, 148, 70, 5)
    tit = form(d_rr(-26, -32, 52, 40, 4), "#ffffff", sh=False, sw=2, innen=form("M-14 6 L-14 -10 L0 -22 L14 -10 L14 6 Z", "#fbd5cf", sh=False, sw=1.8) + R(-4, -6, 8, 12, "#e2513b", 1, INK, 1.4))
    o += buch_zu(120, 84, 96, 120, BLAU, tit, 0)
    return o


@bild("deutsch/maerchen")
def maerchen():
    o = schatten(150, 184, 120, 7)
    o += buch_offen(150, 158, 1.25, LILA, links=textzeilen(-74, -14, -40, 4, 11), rechts=textzeilen(14, 74, -40, 4, 11))
    krone = "M112 92 L104 46 L128 66 L150 34 L172 66 L196 46 L188 92 Z"
    o += form(krone, GELB, "#d9a21b", dx=-3, dy=-3, sw=2.6, innen=C(150, 76, 5, ROT, INK, 1.6) + C(126, 80, 4, BLAU, INK, 1.6) + C(174, 80, 4, GRUEN, INK, 1.6))
    o += form(d_rr(110, 88, 80, 10, 4), GELB, "#d9a21b", dx=0, dy=-2, sw=2.4)
    for x, y, s_ in [(78, 52, 1.2), (226, 44, 1.0), (240, 96, .7), (62, 106, .7)]:
        o += G(P("M0 -10 L3 -3 L10 -2 L4 3 L6 10 L0 6 L-6 10 L-4 3 L-10 -2 L-3 -3 Z", GELB, INK, 2), x, y, s_)
    return o


@bild("deutsch/fabel")
def fabel():
    """Der Fuchs und der Rabe: Rabe mit Käse im Schnabel, Fuchs schaut hoch."""
    o = schatten(150, 186, 132, 7)
    o += P("M176 110 L292 98 L294 108 L178 120 Z", "#8a5a3b", INK, 2.4)
    rabe = dict(farben=dict(grund="#22252b", fluegel="#1c1f24", schwanz="#1a1c20", schnabel="#2e2a28"), schnabel="kraeftig", schwanz="mittel", beine="#3a3530")
    k = G(form("M0 0 L18 -6 L20 6 L4 10 Z", "#f6c445", "#d9a21b", dx=-1.5, dy=-1.5, sw=2, innen=C(8, 2, 2.2, "#d9a21b", None) + C(14, -1, 1.6, "#d9a21b", None)), 0, 0)
    o += singvogel(222, 108, .86, extra=G(k, 60, -86, 1.6), **rabe)
    # Fuchs sitzend, schaut nach oben rechts
    f = "#e07a35"
    fu = ""
    fu += form("M-40 0 C-80 -6 -86 -40 -62 -46 C-50 -48 -48 -34 -40 -24 C-34 -16 -24 -10 -16 -8 Z", f, dunkel(f, .16), dx=-2.5, dy=-2.5, sw=2.4,
               innen=P("M-82 -30 C-80 -40 -70 -48 -62 -46 C-66 -40 -72 -34 -82 -30 Z", "#ffffff", None))
    fu += form("M-26 0 C-34 -30 -20 -64 4 -70 C24 -74 34 -56 30 -30 C28 -12 20 0 10 0 Z", f, dunkel(f, .16), dx=-3, dy=-3, sw=2.6,
               innen=P("M6 -60 C18 -58 22 -40 18 -14 L6 -6 C10 -26 10 -44 6 -60 Z", "#f6efe2", None))
    fu += form(d_rr(-4, -16, 10, 16, 4), f, sh=False, sw=2.2) + form(d_rr(12, -16, 10, 16, 4), f, sh=False, sw=2.2)
    kopf = "M-6 -78 C-10 -96 6 -108 22 -106 C30 -104 38 -104 52 -104 C50 -96 44 -88 36 -80 C26 -70 6 -68 -6 -78 Z"
    fu += form(kopf, f, dunkel(f, .16), dx=-2.5, dy=-2.5, sw=2.4, innen=P("M12 -80 C24 -82 38 -88 48 -98 C46 -88 36 -76 20 -72 C14 -72 12 -76 12 -80 Z", "#f6efe2", None))
    fu += form("M-4 -92 L-8 -118 L8 -102 Z", f, sh=False, sw=2.2) + form("M10 -102 L16 -124 L24 -104 Z", f, sh=False, sw=2.2)
    fu += C(51, -103, 3.6, INK, None) + C(20, -94, 2.8, INK, None) + C(21, -95, .9, "#fff", None)
    o += G(fu, 112, 186, 1.12)
    o += "".join(P(f"M{x} 186 q2 -8 -2 -14 M{x + 5} 186 q0 -10 4 -16", "none", "#4c9b5d", 2.4) for x in (30, 250, 270))
    return o


@bild("deutsch/erzaehlen")
def erzaehlen():
    o = schatten(110, 188, 80, 7)
    o += kind(92, 190, 1.0, haut=1, haar="braun", frisur="kurz", shirt=GELB, arme=("unten", "winken"), mund="lachen")
    o += blase(140, 30, 140, 56, "#fdf0cf", (-1, 1), T("Es war einmal …", 210, 64, 17, "#8a6a1a", "middle", 800))
    return o


@bild("deutsch/comic", 240, 160)
def comic():
    o = ""
    o += form(d_rr(14, 16, 102, 62, 4), "#ffffff", sh=False, sw=2.6, innen=kind(40, 92, .42, haut=1, frisur="zoepfe", haar="hellbraun", shirt=ROT) + blase(60, 22, 50, 22, "#ffffff", (-1, 1), T("Hallo!", 85, 38, 11, TXT, "middle", 800)))
    o += form(d_rr(124, 16, 102, 62, 4), "#ffffff", sh=False, sw=2.6, innen=kind(198, 92, .42, haut=3, frisur="locken", haar="schwarz", shirt=GRUEN) + blase(132, 22, 40, 22, "#ffffff", (1, 1), T("Hi!", 152, 38, 11, TXT, "middle", 800)))
    o += form(d_rr(14, 86, 212, 60, 4), "#fdf0cf", sh=False, sw=2.6)
    pts = []
    for i in range(24):
        a = math.radians(i * 15)
        r = 46 if i % 2 == 0 else 30
        pts.append((120 + math.cos(a) * r * 1.5, 116 + math.sin(a) * r * .5))
    wumm = "M" + " L".join(f"{f2(x)} {f2(y)}" for x, y in pts) + " Z"
    o += form(wumm, "#ffffff", sh=False, sw=2.2) + T("WUMM!", 120, 122, 17, ROT, "middle", 800)
    return o


@bild("deutsch/theater", 240, 160)
def theater():
    o = schatten(120, 148, 84, 5)
    froh = "M-34 -30 C-34 -44 34 -44 34 -30 C34 10 18 34 0 36 C-18 34 -34 10 -34 -30 Z"
    o += G(form(froh, GELB, "#d9a21b", dx=-3, dy=-3, sw=2.6, innen=P("M-20 -12 Q-14 -20 -8 -12 M8 -12 Q14 -20 20 -12", "none", INK, 3) + P("M-16 6 Q0 22 16 6", "none", INK, 3)), 92, 82, 1.05, -12)
    o += G(form(froh, "#8cc9ef", "#5fb0e5", dx=-3, dy=-3, sw=2.6, innen=P("M-20 -10 Q-14 -18 -8 -10 M8 -10 Q14 -18 20 -10", "none", INK, 3) + P("M-14 16 Q0 4 14 16", "none", INK, 3)), 152, 86, 1.0, 14)
    return o


@bild("deutsch/vorlesen", 240, 160)
def vorlesen():
    o = schatten(110, 146, 90, 5)
    o += buch_offen(104, 116, .95, ROT, links=textzeilen(-74, -14, -40, 4, 11), rechts=textzeilen(14, 74, -40, 4, 11))
    for i, r in enumerate((14, 24, 34)):
        o += P(f"M{196 + i * 0} {64 - r * .9} Q{196 + r} 64 {196} {64 + r * .9}", "none", BLAU, 3)
    return o


@bild("deutsch/ohr", 240, 160)
def ohr():
    o = schatten(120, 146, 70, 5)
    o += P("M58 100 L58 74 C58 30 182 30 182 74 L182 100", "none", INK, 13) + P("M58 100 L58 74 C58 30 182 30 182 74 L182 100", "none", "#64748b", 7)
    o += form(d_rr(40, 84, 34, 54, 14), ROT, dx=-2.5, dy=-2.5, sw=2.6) + form(d_rr(166, 84, 34, 54, 14), ROT, dx=-2.5, dy=-2.5, sw=2.6)
    o += G(P("M0 0 L0 -18 L12 -22 L12 -4", "none", INK, 2.4) + E(-3, 0, 4, 3, INK, None) + E(9, -4, 4, 3, INK, None), 116, 86)
    return o


@bild("deutsch/medien", 240, 160)
def medien():
    o = schatten(110, 148, 96, 5)
    o += form(d_rr(30, 30, 108, 108, 12), "#2f3542", "#1f242e", dx=-3, dy=0, sw=2.6, innen=R(40, 40, 88, 88, "#cfe0fb", 6, None) + P("M74 66 L100 84 L74 102 Z", ROT, INK, 2))
    o += P("M158 98 L158 78 C158 52 210 52 210 78 L210 98", "none", INK, 9) + P("M158 98 L158 78 C158 52 210 52 210 78 L210 98", "none", "#64748b", 4.5)
    o += form(d_rr(148, 90, 20, 34, 8), GELB, sw=2.4) + form(d_rr(200, 90, 20, 34, 8), GELB, sw=2.4)
    return o


@bild("deutsch/praesentieren", 240, 160)
def praesentieren():
    o = schatten(110, 150, 84, 5)
    o += L(110, 112, 86, 148, INK, 3) + L(110, 112, 134, 148, INK, 3)
    o += form(d_rr(48, 22, 124, 92, 6), "#ffffff", "#eef2f7", dx=-3, dy=-3, sw=2.6,
              innen="".join(form(d_rr(62 + i * 22, 96 - h, 16, h, 2), f, sh=False, sw=1.8) for i, (h, f) in enumerate([(28, BLAU), (46, ROT), (58, GRUEN)])) + textzeilen(136, 162, 36, 3, 9))
    o += kind(206, 150, .62, haut=3, haar="schwarz", frisur="lang", shirt=LILA, arme=("zeigen", "unten"), flip=True)
    return o


@bild("deutsch/beschreiben", 240, 160)
def beschreiben():
    o = schatten(120, 146, 92, 5)
    o += form(d_rr(34, 52, 76, 62, 10), ROT, dx=-3, dy=-3, sw=2.6, innen=C(72, 84, 18, "#3a3530", INK, 2.4) + C(72, 84, 9, "#64748b", None))
    o += form(d_rr(46, 42, 24, 12, 3), ROT, sw=2.4)
    o += G(lupe_d(), 170, 70, 1.0)
    return o


def lupe_d():
    o = G(form(d_rr(-6, 30, 12, 44, 6), "#8a5a3b", "#6e4528", dx=-2, dy=0, sw=2.4), 0, 0, 1, -40)
    o += C(0, 0, 30, "#e8f4fd", None) + T("?", 0, 14, 38, BLAU, "middle", 800) + C(0, 0, 30, "none", INK, 8) + C(0, 0, 30, "none", "#94a3b8", 4.2)
    return o


@bild("deutsch/schreibprozess", 240, 160)
def schreibprozess():
    o = ""
    pkt = [(120, 34, BLAU, "1"), (172, 112, ROT, "2"), (68, 112, GRUEN, "3")]
    o += P("M132 40 C160 56 174 76 172 96", "none", "#cbd5e1", 3) + P("M156 116 L84 116", "none", "#cbd5e1", 3) + P("M64 96 C62 70 84 48 108 40", "none", "#cbd5e1", 3)
    for x, y, f, n in pkt:
        o += kreis(x, y, 20, f, sw=2.4, innen=T(n, x, y + 7, 18, "#ffffff", "middle", 800))
    o += T("planen · schreiben · überarbeiten", 120, 154, 11, "#6b7280", "middle", 800)
    return o


@bild("deutsch/schreibprozess-gross", 610, 290)
def schreibprozess_gross():
    o = ""
    schritte = [("Planen", "Ideen sammeln,", "Cluster, Stichwörter", BLAU), ("Schreiben", "Entwurf in", "Ruhe schreiben", ROT),
                ("Überarbeiten", "Schreibkonferenz,", "Checkliste", GRUEN), ("Veröffentlichen", "Reinschrift,", "vorlesen, ausstellen", ORANGE)]
    for i, (t, a, b, f) in enumerate(schritte):
        x = 20 + i * 148
        o += form(d_rr(x, 60, 128, 150, 14), f, dunkel(f, .14), dx=-3, dy=-3, sw=2.6,
                  innen=T(t, x + 64, 108, 17, "#ffffff", "middle", 800) + T(a, x + 64, 146, 13, "#ffffff", "middle", 700) + T(b, x + 64, 166, 13, "#ffffff", "middle", 700))
        o += kreis(x + 64, 60, 18, "#ffffff", sw=2.4, innen=T(str(i + 1), x + 64, 67, 18, f, "middle", 800))
        if i < 3:
            o += pfeil(x + 132, 135, x + 144, 135, INK, 2.6, 6)
    o += P("M492 222 C480 262 150 262 134 222", "none", "#94a3b8", 2.4, ' stroke-dasharray="6 5"') + P("M128 230 L134 220 L142 229", "none", "#94a3b8", 2.4)
    o += T("bei Bedarf zurück", 310, 278, 13, "#6b7280", "middle", 700)
    return o


@bild("deutsch/schrift", 240, 160)
def schrift():
    o = form(d_rr(16, 44, 208, 76, 8), "#ffffff", "#eef2f7", dx=-3, dy=-3, sw=2.6,
             innen=L(16, 66, 224, 66, "#93c5fd", 1.6) + L(16, 84, 224, 84, ROT, 1.6) + L(16, 102, 224, 102, ROT, 1.6) + L(16, 112, 224, 112, "#93c5fd", 1.6)
             + T("Hallo", 34, 102, 44, TXT, "start", 400, ) if False else
             L(16, 64, 224, 64, "#93c5fd", 1.6) + L(16, 82, 224, 82, "#e69a8c", 1.6) + L(16, 100, 224, 100, "#e69a8c", 1.6) + L(16, 114, 224, 114, "#93c5fd", 1.6)
             + T("Hallo", 30, 100, 42, TXT, "start", 700, "andika") if False else
             L(16, 64, 224, 64, "#93c5fd", 1.6) + L(16, 82, 224, 82, "#e69a8c", 1.6) + L(16, 100, 224, 100, "#e69a8c", 1.6) + L(16, 114, 224, 114, "#93c5fd", 1.6))
    o += T("Hallo", 30, 100, 42, TXT, "start", 700)
    o += stift(150, 104, 100, -56, GELB)
    return o


@bild("deutsch/tastatur", 240, 160)
def tastatur():
    o = schatten(120, 148, 100, 5)
    o += form(d_rr(28, 16, 120, 34, 6), "#ffffff", "#eef2f7", dx=-2, dy=-2, sw=2.4, innen=T("Hallo!", 88, 40, 18, BLAU, "middle", 800))
    o += form(d_rr(18, 62, 204, 80, 10), "#e9e4da", "#d6cfc2", dx=-3, dy=-3, sw=2.6)
    for r in range(3):
        for c in range(12 - r):
            o += form(d_rr(28 + c * 15.5 + r * 7, 72 + r * 16, 12, 12, 2.5), "#ffffff", "#e5e7eb", dx=-1, dy=-1, sw=1.6)
    o += form(d_rr(68, 122, 104, 12, 3), "#ffffff", "#e5e7eb", dx=-1, dy=-1, sw=1.6)
    return o


@bild("deutsch/sprachen", 240, 160)
def sprachen():
    o = ""
    for (x, y, t, f, sp) in [(16, 18, "Hallo", "#fbe1dc", (1, 1)), (128, 18, "Merhaba", "#dbe8fb", (-1, 1)), (16, 92, "Ciao", "#d8f0e0", (1, -1)), (128, 92, "Moin", "#fdf0cf", (-1, -1))]:
        w = 96
        o += blase(x, y, w, 40, f, sp, T(t, x + w / 2, y + 26, 17, TXT, "middle", 800))
    return o


@bild("deutsch/sprechblasen", 240, 160)
def sprechblasen():
    o = blase(16, 20, 120, 60, "#fbe1dc", (-1, 1), textzeilen(32, 120, 40, 2, 14, "#e69a8c"))
    o += blase(104, 70, 120, 60, "#dbe8fb", (1, 1), textzeilen(120, 208, 90, 2, 14, "#7fa7e6"))
    return o
