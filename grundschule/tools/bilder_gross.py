from svgkit import *
import math
import bilder_mathe as BM
import bilder_su as BS
import bilder_deutsch as BD

B = {}
GR = "#6b7280"


def logo():
    icon = rect(0, 2, 36, 36, C["blau"], 10) + poly([(7, 21), (18, 10), (29, 21)], C["weiss"]) + rect(10, 20, 16, 12, C["weiss"], 1) + rect(16, 24, 5, 8, C["blau"], 1)
    icon += circ(31, 8, 6, C["gelb"], C["weiss"], 2)
    return svg(icon + T("Grundschul", 46, 28, 22, INK, "start") + T("portal", 46 + TW("Grundschul", 22), 28, 22, C["blau"], "start"), 244, 40)


B["logo"] = logo()
B["icon"] = svg(rect(0, 0, 64, 64, C["blau"], 16) + poly([(12, 36), (32, 16), (52, 36)], C["weiss"]) + rect(17, 34, 30, 20, C["weiss"], 2) + rect(28, 40, 9, 14, C["blau"], 1) +
                circ(51, 13, 9, C["gelb"], C["weiss"], 3), 64, 64)


def held():
    W, H = 1600, 560
    s = '<defs><linearGradient id="h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3d6fd8"/><stop offset=".55" stop-color="#6aa3ee"/><stop offset="1" stop-color="#a9d8f5"/></linearGradient></defs>'
    s += rect(0, 0, W, H, "url(#h)")
    s += circ(1340, 120, 70, "#ffd76a") + circ(1340, 120, 100, "#ffd76a", extra=' opacity=".25"')
    for x, y, sc in [(260, 90, 1.6), (980, 70, 1.2), (620, 150, .9)]:
        s += g(BS.wolke(0, 0, sc), f"translate({x} {y})").replace(INK, "rgba(255,255,255,0)")
    s += path(f"M0 400 Q300 330 620 380 T1260 360 T1600 380 V{H} H0z", "#7cc58f")
    s += path(f"M0 450 Q400 400 820 440 T1600 430 V{H} H0z", "#5fb276")
    # Schule
    sx, sy = 980, 250
    s += rect(sx, sy, 330, 180, "#f6e3c4", 0, "#2b3445", 4) + poly([(sx - 20, sy), (sx + 165, sy - 90), (sx + 350, sy)], "#e2513b", "#2b3445", 4)
    s += rect(sx + 130, sy - 150, 70, 80, "#f6e3c4", 0, "#2b3445", 4) + poly([(sx + 120, sy - 150), (sx + 165, sy - 190), (sx + 210, sy - 150)], "#e2513b", "#2b3445", 4)
    s += circ(sx + 165, sy - 112, 20, "#fff", "#2b3445", 3) + line(sx + 165, sy - 112, sx + 165, sy - 126, "#2b3445", 3) + line(sx + 165, sy - 112, sx + 176, sy - 108, "#2b3445", 3)
    for i in range(4):
        s += rect(sx + 24 + i * 78, sy + 30, 48, 44, "#a9d8f5", 3, "#2b3445", 3) + line(sx + 48 + i * 78, sy + 30, sx + 48 + i * 78, sy + 74, "#2b3445", 2)
    s += path(f"M{sx + 140} {sy + 180} v-62 a25 25 0 0 1 50 0 v62", "#2d6cdf", "#2b3445", 4)
    for i in range(3):
        s += rect(sx + 24 + i * 120 if i != 1 else sx + 250, sy + 104, 48, 44, "#a9d8f5", 3, "#2b3445", 3)
    # Bäume
    s += g(BS.baum_laub(0, 0, 2.2, "#3fa36a"), "translate(1420 330)") + g(BS.tanne(0, 0, 1.6, "#2f7d4f"), "translate(860 300)")
    # schwebende Lerndinge
    s += g(rect(-34, -34, 68, 68, "#fff", 14) + T("1+1", 0, 10, 26, "#2d6cdf"), "translate(560 90) rotate(-10)")
    s += g(rect(-34, -34, 68, 68, "#fff", 14) + T("Aa", 0, 12, 32, "#e2513b"), "translate(760 200) rotate(8)")
    s += g(rect(-34, -34, 68, 68, "#fff", 14) + BS.blatt(-22, 4, 46, 16, -20, "#23935a"), "translate(120 100) rotate(-6)")
    s += g(rect(-30, -30, 60, 60, "#fff", 14) + BM.stern(0, 0, 18, "#f6c445"), "translate(930 150) rotate(12)")
    s += g(rect(-30, -30, 60, 60, "#fff", 14) + poly([(-16, 14), (0, -16), (16, 14)], "#8b5cf6"), "translate(330 160) rotate(-8)")
    return svg(s, W, H).replace('width="1600" height="560"', 'width="1600" height="560" preserveAspectRatio="xMidYMid slice"')


B["held"] = held()


def startbild(farbe, hell, motive):
    W, H = 600, 260
    s = rect(0, 0, W, H, hell)
    for i in range(14):
        s += circ((i * 97) % W, (i * 53) % H, 18 + (i * 7) % 30, farbe, extra=' opacity=".08"')
    return svg(s + motive, W, H)


B["start-mathe"] = startbild(C["blau"], "#e3edfd",
    g(BM.wuerfel_k(0, 0, 70, C["blau"], C["blaud"], C["blauh"]), "translate(70 120)") + g(BM.kugel(0, 0, 44, C["rot"], "#f6a597"), "translate(270 150)") +
    g(BM.zylinder(0, 0, 70, 90, C["gruen"], C["gruenh"]), "translate(360 80)") + T("1 + 2 = 3", 500, 70, 34, C["blau"]) +
    g(BM.wuerfel_seite(0, 0, 70, 6), "translate(470 120) rotate(10)") + g(BM.kegel(0, 0, 70, 80, C["gelb"], C["gelbd"]), "translate(180 40)"))
B["start-deutsch"] = startbild(C["rot"], "#fde9e6",
    g(BD.buch(0, 0, 200, 110, C["rot"], C["rot"]) + BD.zeilen(18, 22, 64, 5, 16) + BD.zeilen(118, 22, 64, 5, 16), "translate(40 90)") +
    T("A", 330, 130, 90, C["rot"]) + T("b", 400, 150, 70, C["blau"]) + T("c", 460, 140, 60, C["gruen"]) +
    g(BD.blase(0, 0, 150, 70, C["weiss"]), "translate(400 30)").replace('rx="16"', 'rx="20"') + T("Hallo!", 475, 75, 28, INK) +
    g(rect(0, 0, 16, 130, C["gelb"], 3, INK, 2) + poly([(0, 130), (16, 130), (8, 150)], C["haut"], INK, 2), "translate(300 120) rotate(40)"))
B["start-sachunterricht"] = startbild(C["gruen"], "#e3f5ea",
    BS.boden(C["gruenh"], 220).replace('d="M0 220', 'd="M0 220') + rect(0, 220, 600, 40, C["gruenh"]) +
    g(BS.baum_laub(0, 0, 1.6, C["gruen"]), "translate(110 140)") + g(BS.vogel(0, 0, 1, "#7b8794", C["orange"]), "translate(300 120)") +
    g(BS.biene(0, 0, .9), "translate(440 70)") + g(BS.blume(0, 0, C["rot"], C["gelb"], 12), "translate(400 190)") + g(BS.blume(0, 0, C["lila"], C["gelb"], 10), "translate(520 200)") +
    circ(540, 50, 30, C["gelb"], C["gelbd"], 3) + g(BS.kompass(0, 0, 34), "translate(230 210) scale(.9)"))

# ---------- Erklärbilder (groß) ----------
L = lambda t, x, y, s=15, f=INK, a="middle": T(t, x, y, s, f, a, 700)


def gross(inh, w=600, h=380):
    return svg(rect(0, 0, w, h, "#ffffff", 18) + inh, w, h)


def koerper_uebersicht():
    s = g(BM.wuerfel_k(0, 0, 80, C["blau"], C["blaud"], C["blauh"]), "translate(40 110)") + L("Würfel", 98, 230)
    s += g(BM.wuerfel_k(0, 0, 70, C["gelb"], C["gelbd"], "#fbe3a0"), "translate(220 120)") + g(rect(0, 0, 112, 70, C["gelb"], 0, INK, 2) +
         poly([(112, 0), (143, -31), (143, 39), (112, 70)], C["gelbd"], INK, 2) + poly([(0, 0), (31, -31), (143, -31), (112, 0)], "#fbe3a0", INK, 2), "translate(200 120)") + L("Quader", 270, 230)
    s += BM.kugel(470, 150, 50, C["rot"], "#f6a597") + L("Kugel", 470, 230)
    s += BM.zylinder(60, 260, 70, 80, C["gruen"], C["gruenh"]) + L("Zylinder", 95, 370)
    s += BM.kegel(240, 250, 80, 90, C["lila"], C["lilah"]) + L("Kegel", 280, 370)
    s += BM.pyramide(420, 252, 100, 86, C["orange"], "#c46a28") + L("Pyramide", 470, 370)
    return gross(s, 600, 390)


B["koerper-uebersicht"] = koerper_uebersicht()


def figuren_uebersicht():
    s = rect(40, 60, 100, 100, C["blau"], 0, INK) + L("Quadrat", 90, 190)
    s += rect(180, 75, 150, 70, C["gelb"], 0, INK) + L("Rechteck", 255, 190)
    s += poly([(380, 160), (430, 60), (480, 160)], C["gruen"], INK) + L("Dreieck", 430, 190)
    s += circ(90, 280, 50, C["rot"], INK) + line(90, 280, 140, 280, INK, 2) + circ(90, 280, 3, INK) + L("Kreis", 90, 360) + T("r", 115, 274, 13, INK)
    s += poly([(200, 320), (230, 240), (320, 240), (290, 320)], C["lila"], INK) + L("Parallelogramm", 260, 360)
    s += poly([(370, 320), (400, 240), (470, 240), (510, 320)], C["orange"], INK) + L("Trapez", 440, 360)
    return gross(s, 560, 380)


B["figuren-uebersicht"] = figuren_uebersicht()


def wuerfelnetze():
    netze = [[(0, 1), (1, 1), (2, 1), (3, 1), (0, 0), (0, 2)], [(0, 1), (1, 1), (2, 1), (3, 1), (0, 0), (1, 2)], [(0, 1), (1, 1), (2, 1), (3, 1), (0, 0), (2, 2)],
             [(0, 1), (1, 1), (2, 1), (3, 1), (0, 0), (3, 2)], [(0, 1), (1, 1), (2, 1), (3, 1), (1, 0), (1, 2)], [(0, 1), (1, 1), (2, 1), (3, 1), (1, 0), (2, 2)],
             [(0, 0), (1, 0), (1, 1), (2, 1), (3, 1), (2, 2)], [(0, 0), (1, 0), (1, 1), (2, 1), (3, 1), (1, 2)], [(0, 0), (1, 0), (1, 1), (2, 1), (2, 2), (3, 2)],
             [(0, 0), (1, 0), (2, 0), (2, 1), (3, 1), (4, 1)], [(0, 0), (1, 0), (1, 1), (2, 1), (2, 2), (3, 2)]]
    netze[10] = [(0, 0), (1, 0), (1, 1), (2, 1), (3, 1), (3, 2)]
    s = ""
    for i, n in enumerate(netze):
        x, y = 30 + (i % 4) * 150, 30 + (i // 4) * 120
        s += BM.netz(x, y, 24, n, [C["blauh"], C["roth"], C["gruenh"], "#fbe3a0"][i % 4])
    return gross(s, 620, 400)


B["wuerfelnetze"] = wuerfelnetze()


def vierecke():
    s = rect(40, 40, 90, 90, C["blau"], 0, INK) + L("Quadrat", 85, 160)
    s += rect(170, 55, 130, 60, C["gelb"], 0, INK) + L("Rechteck", 235, 160)
    s += poly([(370, 85), (410, 40), (450, 85), (410, 130)], C["rot"], INK) + L("Raute", 410, 160)
    s += poly([(500, 70), (540, 40), (580, 70), (540, 140)], C["gruen"], INK) + L("Drachenviereck", 540, 160)
    s += poly([(60, 280), (100, 200), (220, 200), (180, 280)], C["lila"], INK) + L("Parallelogramm", 140, 310)
    s += poly([(280, 280), (320, 200), (420, 200), (470, 280)], C["orange"], INK) + L("Trapez", 375, 310)
    s += L("Alle haben 4 Ecken und 4 Seiten.", 300, 360, 16, GR)
    return gross(s, 620, 390)


B["vierecke"] = vierecke()


def schreibprozess_gross():
    s = ""
    schritte = [("1", "Planen", "Ideen sammeln,\nCluster, Stichwörter", C["blau"]), ("2", "Schreiben", "Entwurf in\nRuhe aufschreiben", C["rot"]),
                ("3", "Überarbeiten", "Schreibkonferenz,\nCheckliste", C["gruen"]), ("4", "Veröffentlichen", "Reinschrift,\nvorlesen, aushängen", C["orange"])]
    for i, (n, t, u, f) in enumerate(schritte):
        x = 30 + i * 145
        s += rect(x, 60, 125, 150, f, 16) + circ(x + 62, 60, 22, C["weiss"], f, 4) + T(n, x + 62, 68, 22, f)
        s += T(t, x + 62, 120, 15 if len(t) > 11 else 17, C["weiss"])
        for j, z in enumerate(u.split("\n")):
            s += T(z, x + 62, 152 + j * 20, 12, C["weiss"], weight=700)
        if i < 3:
            s += path(f"M{x + 128} 135 l12 0 m-6 -6 l6 6 l-6 6", "none", INK, 3)
    s += path("M480 220 q-200 80 -400 0", "none", C["grau"], 3, ' stroke-dasharray="6 6"') + T("bei Bedarf zurück", 280, 272, 13, GR, weight=700)
    return gross(s, 610, 290)


B["schreibprozess-gross"] = schreibprozess_gross()


def satzglieder_gross():
    s = ""
    x = 30
    for t, f, frage in [("Der Igel", C["blauh"], "Wer?"), ("frisst", C["roth"], "Was tut?"), ("am Abend", C["gelb"], "Wann?"), ("einen Wurm", C["gruenh"], "Wen?")]:
        w = TW(t, 21) + 28
        s += rect(x, 80, w, 56, f, 10, INK) + T(t, x + w / 2, 115, 21) + T(frage, x + w / 2, 164, 16, GR, weight=700)
        x += w + 10
    s += T("Umstellprobe:", 30, 225, 18, INK, "start") + T("Am Abend frisst der Igel einen Wurm.", 30, 262, 24, C["blau"], "start", 400, "andika")
    s += T("Satzglieder erfragen", 30, 46, 18, GR, "start", 700)
    return gross(s, 600, 290)


B["satzglieder-gross"] = satzglieder_gross()


def pflanze_teile():
    s = rect(0, 260, 520, 120, "#e8d3b0", 0) + line(0, 260, 520, 260, C["braun"], 3)
    s += path("M260 260 Q256 180 262 90", "none", C["gruend"], 7) + BS.blatt(262, 200, 80, 26, -30, C["gruen"]) + BS.blatt(258, 160, 80, 26, -150, C["gruen"])
    s += BS.blume(262, 80, C["rot"], C["gelb"], 24)
    s += path("M260 260 q-20 30 -50 40 M260 262 q20 30 46 36 M260 264 v60 M238 286 q-10 10 -24 6 M282 290 q10 10 24 8", "none", C["braun"], 3)
    for txt, tx, ty, px, py in [("Blüte", 400, 80, 296, 80), ("Blatt", 420, 170, 330, 170), ("Stängel", 120, 150, 255, 150), ("Wurzel", 420, 320, 300, 300)]:
        s += line(px, py, tx - (40 if tx > 260 else -40), ty - 6, GR, 1.5) + L(txt, tx, ty, 18)
    return gross(s, 520, 380)


B["pflanze-teile"] = pflanze_teile()


def wasserkreislauf_gross():
    s = rect(0, 0, 640, 400, "#eaf6fd", 18) + rect(0, 300, 640, 100, "#8ccaf0") + path("M0 300 h240 q80 -160 200 -160 q120 0 200 160", C["gruenh"], INK, 2.5)
    s += circ(80, 70, 40, C["gelb"], C["gelbd"], 3) + g(BS.wolke(0, 0, 1.6), "translate(420 80)")
    s += "".join(line(380 + i * 22, 120, 372 + i * 22, 146, C["blau"], 3) for i in range(5))
    s += path("M110 290 q-14 -60 10 -120 M150 290 q-14 -60 10 -120", "none", C["blau"], 3, ' stroke-dasharray="6 8"')
    s += path("M500 210 q40 30 80 90", "none", C["blau"], 4) + path("M574 290 l6 10 l4 -12", "none", C["blau"], 4)
    s += L("Verdunsten", 140, 160, 18, C["blaud"]) + L("Kondensieren", 330, 50, 18, C["blaud"]) + L("Niederschlag", 420, 182, 18, C["blaud"]) + L("Abfließen", 560, 240, 18, C["blaud"])
    s += L("Meer · See · Fluss", 160, 360, 16, C["blaud"])
    return svg(s, 640, 400)


B["wasserkreislauf-gross"] = wasserkreislauf_gross()


def stromkreis_gross():
    s = rect(80, 240, 120, 60, C["gelb"], 6, INK) + rect(200, 256, 12, 28, INK, 2) + T("Batterie", 140, 330, 16, GR, weight=700)
    s += path("M100 240 V80 H260", "none", C["rot"], 4) + path("M212 270 H460 V80 H400", "none", C["blau"], 4)
    s += circ(300, 80, 28, "#fff3b0", INK, 3) + rect(288, 104, 24, 16, C["grau"], 3, INK, 2) + path("M286 80 q7 -14 14 0 q7 14 14 0", "none", C["orange"], 2.5)
    s += line(260, 80, 288, 112, INK, 3) + line(340, 80, 312, 112, INK, 3) + T("Lämpchen", 300, 40, 16, GR, weight=700)
    s += circ(400, 80, 5, INK) + circ(340, 80, 5, INK) + line(340, 80, 392, 60, INK, 4) + T("Schalter", 370, 130, 16, GR, weight=700)
    s += L("Der Strom fließt nur im geschlossenen Kreis.", 280, 375, 16, INK)
    return gross(s, 560, 400)


B["stromkreis-gross"] = stromkreis_gross()


def mondphasen():
    s = rect(0, 0, 640, 220, "#1e2a44", 18)
    phasen = [("Neumond", 0), ("zunehmend", .5), ("Vollmond", 1), ("abnehmend", -.5)]
    for i, (n, p) in enumerate(phasen):
        x = 90 + i * 150
        s += circ(x, 95, 44, "#3a4766")
        if p == 1:
            s += circ(x, 95, 44, "#f6e7a8")
        elif p == .5:
            s += path(f"M{x} 51 a44 44 0 0 1 0 88z", "#f6e7a8")
        elif p == -.5:
            s += path(f"M{x} 51 a44 44 0 0 0 0 88z", "#f6e7a8")
        s += T(n, x, 180, 17, C["weiss"], weight=700)
    return svg(s, 640, 220)


B["mondphasen"] = mondphasen()


def feuerdreieck():
    s = poly([(300, 40), (90, 340), (510, 340)], "#fff4e5", C["orange"], 8)
    s += g(path("M0 60 c-40 0 -54 -34 -36 -62 c6 14 16 16 16 16 c-8 -30 10 -56 30 -66 c-4 22 20 34 24 52 c4 -6 4 -14 2 -20 c16 14 24 40 10 60 c-8 14 -24 20 -46 20z", C["orange"], INK, 2.5), "translate(300 220) scale(.9)")
    s += L("Brennstoff", 300, 375, 20) + g(L("Sauerstoff", 0, 0, 20), "translate(150 180) rotate(-55)") + g(L("Hitze", 0, 0, 20), "translate(450 180) rotate(55)")
    return gross(s, 600, 400)


B["feuerdreieck"] = feuerdreieck()


def kompassrose():
    s = ""
    for i in range(8):
        a = i * math.pi / 4
        r = 150 if i % 2 == 0 else 90
        f = C["rot"] if i == 0 else INK if i % 2 == 0 else C["grau"]
        s += poly([(200 + r * math.sin(a), 200 - r * math.cos(a)), (200 + 18 * math.sin(a + math.pi / 2), 200 - 18 * math.cos(a + math.pi / 2)),
                   (200 + 18 * math.sin(a - math.pi / 2), 200 - 18 * math.cos(a - math.pi / 2))], f, INK, 1.5)
    for t, a, r in [("N", 0, 175), ("NO", 45, 115), ("O", 90, 175), ("SO", 135, 115), ("S", 180, 175), ("SW", 225, 115), ("W", 270, 175), ("NW", 315, 115)]:
        rad = math.radians(a)
        s += T(t, 200 + r * math.sin(rad), 200 - r * math.cos(rad) + 8, 22 if len(t) == 1 else 16, C["rot"] if t == "N" else INK)
    return gross(s + circ(200, 200, 10, C["weiss"], INK, 3), 400, 400)


B["kompassrose"] = kompassrose()


def nahrungskette_gross():
    s = ""
    st = [("Gras", C["gruen"]), ("Maus", "#9aa3ad"), ("Schlange", "#9bc53d"), ("Bussard", C["braun"])]
    for i, (n, f) in enumerate(st):
        x = 70 + i * 160
        s += circ(x, 110, 52, f, INK, 3) + T(n, x, 200, 20)
        if i < 3:
            s += BS.pfeil(x + 60, 110, x + 100, 110, INK, 4)
    s += L("wird gefressen von", 310, 40, 15, GR)
    return gross(s, 620, 240)


B["nahrungskette-gross"] = nahrungskette_gross()


def zahn_wechsel():
    s = ""
    for cx, n, txt, sub in [(160, 10, "Milchgebiss", "20 Zähne (oben + unten)"), (460, 16, "Bleibendes Gebiss", "32 Zähne (oben + unten)")]:
        for i in range(n):
            a = math.pi + (i + .5) * math.pi / n
            x, y = cx + 110 * math.cos(a), 170 + 120 * math.sin(a)
            w = 26 if n == 10 else 18
            s += g(rect(-w / 2, -14, w, 28, C["weiss"], 8, INK, 2.5), f"translate({x:.1f} {y:.1f}) rotate({math.degrees(a) + 90:.1f})")
        s += L(txt, cx, 150, 18) + L(sub, cx, 176, 14, GR)
    return gross(s, 620, 210)


B["gebiss"] = zahn_wechsel()
