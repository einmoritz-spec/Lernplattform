#!/usr/bin/env python3
"""Zeichnet die Schrittbilder der Technikkarten in Kunst: bilder/kunst/technik/<id>.svg (Baustein „technikkarte“, js/blatt/bausteine-kunst.js).
  python3 tools/kunst_technik.py
Stil und Helfer wie die Themenbilder (tools/themenbilder/kit.py). Heller Grund, damit die Karten beim Drucken wenig Tinte brauchen und auch in Grau klar sind.
Das Beispielmotiv ist eine Schnecke: schaut auf dem Druckstock nach links, auf dem Abzug nach rechts. Aufgaben nehmen immer ein anderes Motiv, damit niemand abzeichnet."""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent / "themenbilder"))
from kit import *
B_, H_ = 480, 330
ZIEL = GS / "bilder" / "kunst" / "technik"
DR, DRD, DRH = "#2C6FB5", "#1E5290", "#6FA8DE"
MG, MGD = "#F2A541", "#D9862A"          # Moosgummi
PAP, PAPD = "#E2C69C", "#C9A875"        # Pappe
RAND = "#5F7383"
BILDER = {}
def schritt(f): BILDER[f.__name__.replace("_", "-")] = f; return f
def grund(): return rect(0, 0, B_, H_, "#F3F7F9", 14)
def sch(d, x=7, y=9, a=.16): return g(d, x, y, 1, 0, f'opacity="{a}"')
def walze(x, y, s=1, w=0, farbe=(DR, DRD, DRH)):
    f, fd, fh = farbe; wz = rect(-80, -27, 160, 54, "#000", 11)
    o = linie("M-94 0V-54H0V-80", "#7D8A97", 10) + linie("M94 0V-54H0", "#5D6975", 10) + rect(-17, -190, 34, 114, ROT, 15) + rect(3, -188, 14, 110, ROT_D, 8) + rect(-96, -7, 192, 14, "#5D6975", 6)
    return g(o + wz.replace("#000", f) + in_form(wz, rect(-84, 6, 170, 34, fd) + rect(-70, -19, 140, 7, fh, 3)), x, y, s, w)
def schnecke(f, loch, x=0, y=0, s=1, w=0):
    """Mitte (0, 0), schaut nach links, etwa 200 breit, 130 hoch"""
    o = pfad("M-96 -30C-100 -44 -78 -50 -72 -34C-68 -14 -62 18 -34 26H92C104 38 98 52 82 52H-52C-84 52 -92 10 -96 -30Z", f) + kreis(22, -8, 56, f)
    o += linie("M-90 -38L-104 -66M-76 -40L-72 -70", f, 8) + kreis(-104, -68, 7, f) + kreis(-72, -72, 7, f)
    o += linie("M22 -4C30 -16 14 -28 2 -18C-14 -4 2 26 28 20C56 12 54 -34 20 -40C-10 -44 -26 -18 -20 6", loch, 7) + kreis(-86, -22, 4.500, loch)
    return g(o, x, y, s, w)
def platte(x, y, b, h, w=0, farbe=PAP, dunkel=PAPD): return g(rect(-b/2 + 7, -h/2 + 9, b, h, "#1B2440", 6, 'opacity=".16"') + rect(-b/2, -h/2 + 6, b, h, dunkel, 6) + rect(-b/2, -h/2, b, h, farbe, 6), x, y, 1, w)
def papier(x, y, b, h, w=0, inhalt=""):
    f = rect(-b/2, -h/2, b, h, "#FFFFFF", 3)
    return g(rect(-b/2 + 6, -h/2 + 8, b, h, "#1B2440", 3, 'opacity=".16"') + f + in_form(f, inhalt) + f'<rect x="{-b/2}" y="{-h/2}" width="{b}" height="{h}" rx="3" fill="none" stroke="{RAND}" stroke-width="2.5"/>', x, y, 1, w)
def glas(x, y, b, h, w=0, inhalt=""):
    f = rect(-b/2, -h/2, b, h, "#DCEAF0", 8)
    return g(rect(-b/2 + 6, -h/2 + 8, b, h, "#1B2440", 8, 'opacity=".14"') + f + in_form(f, inhalt) + f'<rect x="{-b/2}" y="{-h/2}" width="{b}" height="{h}" rx="8" fill="none" stroke="{RAND}" stroke-width="2.5"/>', x, y, 1, w)
def film(b, h):
    """ausgerollte Farbe mit Rollspuren"""
    p = pfad(f"M{-b/2} {-h/2+6}C{-b/4} {-h/2-5} {b/4} {-h/2+8} {b/2} {-h/2}C{b/2+7} {-h/6} {b/2-6} {h/5} {b/2} {h/2}C{b/5} {h/2+7} {-b/5} {h/2-6} {-b/2} {h/2}C{-b/2-7} {h/6} {-b/2+6} {-h/5} {-b/2} {-h/2+6}Z", "#000")
    return p.replace("#000", DR) + in_form(p, "".join(linie(f"M{-b/2} {-h/2+14+i*19}C{-b/6} {-h/2+8+i*19} {b/6} {-h/2+22+i*19} {b/2} {-h/2+13+i*19}", DRH if i % 2 else DRD, 3, 'opacity=".45"') for i in range(int(h // 19))))
def pfeil(d, spitze, w): return linie(d, ROT, 9) + g(pfad("M0 0L-24 -14V14Z", ROT), *spitze, 1, w)
def hand(x, y, s=.8, w=0, haut=2, aermel=(GELB, GELB_D), daumen="links"): return g(flache_hand(haut, aermel, daumen), x, y, s, w)
def schere(x, y, s=1, w=0):
    o = linie("M0 0L-14 -108", METALL_D, 15) + linie("M0 0L14 -108", "#93A1AC", 15) + kreis(0, 0, 7, "#5D6975")
    return g(o + "".join(f'<ellipse cx="{a}" cy="44" rx="21" ry="29" fill="none" stroke="{f}" stroke-width="12" transform="rotate({q} {a} 44)"/>' for a, f, q in ((-22, ROT_D, 18), (22, ROT, -18))), x, y, s, w)
def noppen(x, y, b, h, f="#BFD9E6", d="#8FB7CB", w=0):
    k = rect(-b/2, -h/2, b, h, f, 6)
    return g(rect(-b/2+5, -h/2+7, b, h, "#1B2440", 6, 'opacity=".14"') + k + "".join(kreis(-b/2+15+i*22, -h/2+15+j*22, 8, d) + kreis(-b/2+13+i*22, -h/2+12+j*22, 2.500, "#FFFFFF") for i in range(int((b-8)//22)) for j in range(int((h-8)//22))), x, y, 1, w)
def korken(x, y, s=1, w=0, farbig=False):
    o = rect(-24, -44, 48, 88, "#D3A16B", 8) + rect(8, -44, 16, 88, "#B9854F", 8) + "".join(ell(a, b, 3, 2, "#99683A") for a, b in ((-12, -22), (-2, 6), (-14, 22), (2, -32)))
    return g(o + (rect(-24, 32, 48, 14, DR, 5) if farbig else ""), x, y, s, w)
def wellpappe(x, y, b, h, w=0): return g(rect(-b/2+5, -h/2+7, b, h, "#1B2440", 4, 'opacity=".14"') + rect(-b/2, -h/2, b, h, PAP, 4) + "".join(rect(-b/2+6+i*13, -h/2, 6, h, PAPD) for i in range(int(b//13))), x, y, 1, w)

# ---------- Moosgummidruck ----------
@schritt
def form_schneiden():
    o = g(rect(-150, -106, 316, 232, "#1B2440", 8, 'opacity=".14"') + rect(-158, -116, 316, 232, MGD, 8) + rect(-158, -122, 316, 232, MG, 8), 190, 170, 1, -4)
    o += g(schnecke("#FFD79A", MGD), 172, 172, 1.150, -4) + schere(384, 208, 1.080, -52)
    return o
@schritt
def aufkleben():
    o = platte(222, 172, 330, 238, -3) + g(schnecke("#1B2440", "#1B2440"), 216, 186, 1.180, -3, 'opacity=".16"') + schnecke(MG, PAP, 208, 174, 1.180, -3)
    k = rect(-24, -70, 48, 112, GRUEN, 8) + rect(6, -70, 18, 112, GRUEN_D, 8) + rect(-19, 42, 38, 22, "#FFFDF6", 5) + rect(-24, -34, 48, 34, "#FFFFFF")
    return o + g(k, 418, 206, 1.100, 24)
@schritt
def auswalzen():
    return glas(232, 178, 386, 252, 0, film(290, 176)) + ell(94, 92, 15, 12, DRD) + ell(91, 89, 9, 7, DR) + g(walze(0, 0, 1.050), 270, 196, 1, 14) + pfeil("M108 262V190", (108, 172), -90) + pfeil("M108 230V270", (108, 288), 90)
@schritt
def einwalzen():
    st = schnecke(MG, PAP)
    halb_ = rect(-140, -120, 178, 260, "#000")
    o = platte(222, 180, 340, 246, -3) + g(st + in_form(halb_, schnecke(DR, PAP)), 210, 186, 1.200, -3)
    return o + walze(292, 172, 1.020, 62)
@schritt
def abreiben():
    o = platte(230, 176, 350, 256) + papier(232, 170, 308, 218, 0, g(schnecke(DR, "#FFFFFF"), -4, 6, 1.150, 0, 'opacity=".13"'))
    o += linie("M150 118C190 84 300 88 330 132", ROT, 9) + g(pfad("M0 0L-24 -14V14Z", ROT), 340, 150, 1, 62)
    return o + hand(262, 196, .86, -18)
@schritt
def abziehen():
    o = platte(150, 196, 250, 200, -3) + schnecke(DR, PAP, 140, 200, .92, -3)
    # Abzug, eine Ecke noch in der Hand
    a = papier(330, 142, 250, 196, 6, schnecke(DR, "#FFFFFF", 4, 8, .92).replace("translate(4 8)", "translate(4 8) scale(-1 1)"))
    return o + a + hand(432, 262, .62, -24)
@schritt
def trocknen():
    o = linie("M10 74C150 104 330 104 470 74", BRAUN, 6)
    for x, y, w, s in ((92, 178, 3, 1), (240, 190, 0, 1), (388, 178, -3, 1)):
        o += papier(x, y, 126, 168, w, g(schnecke(DR, "#FFFFFF"), 0, 8, -.52))
        o += g(rect(-7, -20, 14, 42, HOLZ, 4) + rect(1, -20, 6, 42, HOLZ_D, 3), x, y - 92, 1, w)
    return o
@schritt
def tuete_trocknen():
    li = "".join(linie(p, "#FFFFFF", 7) for p in ("M-92 -26C-96 -40 -76 -44 -70 -30C-66 -12 -60 18 -34 26H92C104 38 98 52 82 52H-50C-82 52 -88 8 -92 -26Z", "M-30 20C-50 -30 -10 -66 28 -62C76 -56 88 -4 70 26", "M22 -4C30 -16 14 -28 2 -18C-14 -4 2 26 28 20C56 12 54 -34 20 -40", "M-88 -38L-102 -66M-74 -40L-70 -70"))
    o = linie("M10 74C150 104 330 104 470 74", BRAUN, 6)
    for x, y, w in ((92, 178, 3), (240, 190, 0), (388, 178, -3)):
        o += papier(x, y, 132, 156, w, rect(-54, -58, 108, 122, DR, 3) + g(li, 0, 8, -.48))
        o += g(rect(-7, -20, 14, 42, HOLZ, 4) + rect(1, -20, 6, 42, HOLZ_D, 3), x, y - 86, 1, w)
    return o
# ---------- Materialdruck ----------
@schritt
def material_suchen():
    o = noppen(120, 104, 170, 128, w=-5) + wellpappe(350, 96, 150, 104, 6) + korken(76, 246, 1, -18) + korken(150, 252, 1, 12)
    netz = rect(-86, -52, 172, 104, "#FDF3D8", 14)
    o += g(in_form(netz, "".join(linie(f"M{-150+i*22} -60L{-50+i*22} 60M{-50+i*22} -60L{-150+i*22} 60", ORANGE, 5) for i in range(12))) + f'<rect x="-86" y="-52" width="172" height="104" rx="14" fill="none" stroke="{ORANGE_D}" stroke-width="5"/>', 322, 244, 1, -4)
    return o
@schritt
def material_einfaerben():
    n = noppen(0, 0, 316, 210); h = rect(-170, -120, 190, 240, "#000")
    return g(n + in_form(h, "".join(kreis(-143+i*22, -90+j*22, 8, DR) + kreis(-145+i*22, -93+j*22, 2.500, DRH) for i in range(14) for j in range(9))), 210, 176, 1, -3) + walze(262, 176, 1.050, 80)
@schritt
def material_drucken():
    ab = "".join(kreis(x, y, 20, DR) + kreis(x-5, y+4, 3, "#FFFFFF") + kreis(x+7, y-6, 2.500, "#FFFFFF") for x, y in ((-112, -56), (-66, -30), (-112, 4), (-66, 34)))
    o = papier(226, 176, 380, 262, 0, ab)
    faust = rect(-44, -62, 88, 70, HAUT[1][0], 28) + "".join(linie(f"M{-22+i*20} -56V-22", HAUT[1][1], 4) for i in range(3)) + rect(-36, -168, 72, 116, TUERKIS, 14) + rect(8, -168, 28, 116, TUERKIS_D, 14) + rect(-42, -74, 84, 18, TUERKIS_D, 8)
    return o + korken(296, 212, 1.150, 0, True) + g(faust, 296, 202, 1.050) + pfeil("M392 130V190", (392, 212), 90)
@schritt
def material_bild():
    r = "".join(kreis(-150+i*24, -96+j*24, 8.500, DR) for i in range(6) for j in range(4)) + "".join(rect(28+i*14, -106, 7, 84, DRD) for i in range(9)) + "".join(kreis(-146+i*44, 66+(i % 2)*14, 19, DR) for i in range(4)) + g("".join(linie(f"M{-60+i*18} -40L{-10+i*18} 40M{-10+i*18} -40L{-60+i*18} 40", DRH, 5) for i in range(5)), 104, 58)
    return papier(236, 168, 386, 270, -2, r)
# ---------- Monotypie ----------
@schritt
def papier_auflegen():
    o = glas(232, 186, 380, 244, 0, film(312, 180))
    return o + g(papier(0, 0, 268, 176), 262, 150, 1, -9) + hand(116, 250, .6, 32, 3, (GRUEN, GRUEN_D), "rechts") + pfeil("M414 70V116", (414, 140), 90)
@schritt
def rueckseite_zeichnen():
    li = "".join(linie(p, "#8A98A5", 5) for p in ("M-92 -26C-96 -40 -76 -44 -70 -30C-66 -12 -60 18 -34 26H92C104 38 98 52 82 52H-50C-82 52 -88 8 -92 -26Z", "M-30 20C-50 -30 -10 -66 28 -62C76 -56 88 -4 70 26", "M22 -4C30 -16 14 -28 2 -18C-14 -4 2 26 28 20C56 12 54 -34 20 -40", "M-88 -38L-102 -66M-74 -40L-70 -70"))
    return glas(232, 178, 396, 260, 0, film(330, 206)) + papier(232, 174, 286, 188, 0, g(li, 4, 6, 1.050)) + g(stift(0, 0, 190, -45, GELB, GELB_D), 312, 152) 
@schritt
def monotypie_abziehen():
    li = "".join(linie(p, DR, 6) for p in ("M-92 -26C-96 -40 -76 -44 -70 -30C-66 -12 -60 18 -34 26H92C104 38 98 52 82 52H-50C-82 52 -88 8 -92 -26Z", "M-30 20C-50 -30 -10 -66 28 -62C76 -56 88 -4 70 26", "M22 -4C30 -16 14 -28 2 -18C-14 -4 2 26 28 20C56 12 54 -34 20 -40", "M-88 -38L-102 -66M-74 -40L-70 -70"))
    fl = "".join(ell(x, y, a, a*.4, DRH, -12, 'opacity=".35"') for x, y, a in ((-80, 70, 30), (60, -76, 34), (100, 10, 18), (-100, -70, 20)))
    return glas(140, 212, 240, 190, -3, film(190, 140)) + papier(300, 142, 290, 206, 5, fl + f'<g transform="scale(-1.05 1.05)">{li}</g>') + hand(430, 270, .62, -24, 0, (LILA, LILA_D))
# ---------- Milchtütendruck ----------
@schritt
def ritzen():
    o = platte(226, 176, 350, 236, -3, "#DDE3E7", "#B4BEC6") + g(pfad("M-168 60L-40 -112H20L-108 112H-168Z", "#EEF2F4"), 226, 178, 1, -3)
    return o + g("".join(linie(p, "#7D8A97", 5) for p in ("M-92 -26C-96 -40 -76 -44 -70 -30C-66 -12 -60 18 -34 26H92C104 38 98 52 82 52H-50C-82 52 -88 8 -92 -26Z", "M-30 20C-50 -30 -10 -66 28 -62C76 -56 88 -4 70 26", "M22 -4C30 -16 14 -28 2 -18C-14 -4 2 26 28 20C56 12 54 -34 20 -40", "M-88 -38L-102 -66M-74 -40L-70 -70")), 214, 184, 1.150, -3) + g(linie("M0 0L120 -120", HOLZ, 11) + linie("M3 3L122 -117", HOLZ_D, 4) + pfad("M-8 8L-2 -6L8 4Z", BRAUN), 300, 162)
@schritt
def tuete_abreiben():
    p_ = "".join(linie(p, DR, 6, 'opacity=".16"') for p in ("M-92 -26C-96 -40 -76 -44 -70 -30C-66 -12 -60 18 -34 26H92C104 38 98 52 82 52H-50C-82 52 -88 8 -92 -26Z", "M-30 20C-50 -30 -10 -66 28 -62C76 -56 88 -4 70 26", "M22 -4C30 -16 14 -28 2 -18C-14 -4 2 26 28 20C56 12 54 -34 20 -40"))
    o = platte(230, 176, 350, 256, 0, DR, "#B4BEC6") + papier(232, 170, 308, 218, 0, g(p_, -4, 6, 1.150))
    o += linie("M150 118C190 84 300 88 330 132", ROT, 9) + g(pfad("M0 0L-24 -14V14Z", ROT), 340, 150, 1, 62)
    return o + hand(262, 196, .86, -18, 4, (ROT, ROT_D))
@schritt
def tuete_abziehen():
    li = "".join(linie(p, "#FFFFFF", 6) for p in ("M-92 -26C-96 -40 -76 -44 -70 -30C-66 -12 -60 18 -34 26H92C104 38 98 52 82 52H-50C-82 52 -88 8 -92 -26Z", "M-30 20C-50 -30 -10 -66 28 -62C76 -56 88 -4 70 26", "M22 -4C30 -16 14 -28 2 -18C-14 -4 2 26 28 20C56 12 54 -34 20 -40", "M-88 -38L-102 -66M-74 -40L-70 -70"))
    k = rect(-122, -82, 244, 164, DR, 4)
    return platte(142, 206, 240, 180, -3, DR, "#B4BEC6") + g(li, 136, 210, .92, -3) + papier(316, 140, 280, 204, 5, k + g(f'<g transform="scale(-1 1)">{li}</g>', 0, 6)) + hand(434, 268, .62, -24, 4, (ROT, ROT_D))
@schritt
def tuete_einwalzen():
    li = "".join(linie(p, "#DDE3E7", 5) for p in ("M-92 -26C-96 -40 -76 -44 -70 -30C-66 -12 -60 18 -34 26H92C104 38 98 52 82 52H-50C-82 52 -88 8 -92 -26Z", "M-30 20C-50 -30 -10 -66 28 -62C76 -56 88 -4 70 26", "M22 -4C30 -16 14 -28 2 -18C-14 -4 2 26 28 20C56 12 54 -34 20 -40", "M-88 -38L-102 -66M-74 -40L-70 -70"))
    f = rect(-175, -118, 350, 236, "#000", 6); 
    return platte(226, 180, 350, 236, -3, "#DDE3E7", "#B4BEC6") + g(li.replace("#DDE3E7", "#7D8A97") + in_form(rect(-152, -102.6, 172, 205.2, "#000", 5), rect(-160, -110, 190, 220, DR) + li), 226, 180, 1.150, -3) + walze(270, 176, 1.050, 84)

if __name__ == "__main__":
    ZIEL.mkdir(parents=True, exist_ok=True)
    for id, f in BILDER.items():
        import kit; kit._n[0] = 0; i = grund() + f(); assert "<text" not in i and "<image" not in i
        rahmen = in_form(rect(0, 0, B_, H_, "#000", 14), i)
        (ZIEL / f"{id}.svg").write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {B_} {H_}" width="{B_}" height="{H_}">{rahmen}</svg>', encoding="utf-8")
    print(len(BILDER), "Schrittbilder,", sum(p.stat().st_size for p in ZIEL.glob("*.svg")) // 1024, "KB")
