"""Themenbilder Musik (Entwürfe, noch nicht eingebaut)"""
from kit import *
from bauen import bild
F1, F2, F3, F4 = FACH.setdefault("musik", ("#FDEBC0", "#F9D98C", "#E0A53A", "#74490F"))
def note(x, y, s=1, f=NACHT, art="achtel", w=0):
    """Note, Mitte des Kopfes bei (x, y): viertel, achtel, paar"""
    k = lambda a, b: ell(a, b, 17, 12.5, f, -20)
    i = {"viertel": k(0, 0) + rect(11, -84, 6, 82, f, 2), "achtel": k(0, 0) + rect(11, -84, 6, 82, f, 2) + pfad("M11 -84C16 -62 44 -56 40 -22C36 -42 24 -48 11 -50Z", f),
         "paar": k(0, 0) + k(62, -10) + rect(11, -84, 6, 82, f, 2) + rect(73, -94, 6, 82, f, 2) + pfad("M11 -86L79 -98V-78L11 -66Z", f)}[art]
    return g(i, x, y, s, w)
def schlaegel(l=300, kopf=(ROT, ROT_D, ROT_H), r=24, w=0):
    """Schlägel, Kopf bei (0, 0), Stiel in Richtung w; das Licht auf dem Kopf dreht sich nicht mit"""
    return g(rect(0, -5, l, 10, HOLZ_H, 5) + rect(0, 1 if abs(w) < 90 else -5, l, 4, HOLZ, 2), 0, 0, 1, w) + kreis(0, 0, r, kopf[0]) + in_form(kreis(0, 0, r, "#000"), ell(r*.45, r*.55, r, r*.8, kopf[1])) + ell(-r*.35, -r*.4, r*.3, r*.2, kopf[2], -35)

@bild("orff-instrumente", (215, 0, 540, 540))
def orff():
    o = rect(0, 0, B, H, F1) + kreis(470, 230, 330, F2) + kreis(470, 230, 230, "#FBE3A6") + rect(0, 424, B, 116, F3) + rect(0, 424, B, 10, "#EDBB5C")
    # Vorhang hinten, Handtrommel und Triangel an der Wand
    o += note(140, 176, 1.1, "#EDC467", "paar", -8) + note(842, 120, 1, "#EDC467", "achtel", 8) + note(60, 330, .8, "#F0CD78", "viertel", -6)
    # Xylofon von vorn oben: Resonanzkasten als Trapez, links die langen, rechts die kurzen Stäbe
    o += pfad("M60 512H884L860 532H92Z", F4, 'opacity=".3"')
    o += pfad("M88 214L834 290V452H88Z", BRAUN_D) + pfad("M88 214L834 290V312L88 240Z", BRAUN) + pfad("M66 440H862V514Q862 522 854 522H74Q66 522 66 514Z", HOLZ) + pfad("M66 440H862V452H66Z", HOLZ_H) + pfad("M640 452H862V514Q862 522 854 522H600Z", HOLZ_D) + linie("M90 476C240 468 420 484 600 474M100 500C260 508 380 494 560 502", "#B07338", 4)
    o += pfad("M66 206L92 210V440H66Z", HOLZ_D) + pfad("M832 288L862 292V440H832Z", BRAUN)
    n = 10
    for i in range(n):
        x = 104+i*73; ob = 184+i*11.5; un = 474-i*3.5; f, d, hl = "#A5532E", "#833E20", "#C4744B"
        o += rect(x+7, ob+12, 58, un-ob, "#3E2114", 9, 'opacity=".4"') + rect(x, ob, 58, un-ob, f, 9) + rect(x+40, ob, 18, un-ob, d, 9) + rect(x+40, ob+6, 9, un-ob-12, d) + rect(x+7, ob+12, 7, un-ob-24, hl, 3)
        for y in (ob+(un-ob)*.2, ob+(un-ob)*.8): o += kreis(x+29, y+2, 8, "#5F2A14") + kreis(x+29, y, 6.500, METALL) + ell(x+27, y-2, 2.500, 2, "#FFFFFF")
    # Klangwellen vom angeschlagenen Stab, zwei Schlägel mit Schatten
    o += "".join(f'<path d="M{r_(500-r)} {r_(232-r*.2)}A{r} {r} 0 0 1 {r_(500+r)} {r_(232-r*.2)}" fill="none" stroke="#FFFDF6" stroke-width="7" stroke-linecap="round" opacity="{a}"/>' for r, a in ((62, .9), (94, .6), (126, .35)))
    o += ell(506, 366, 30, 12, BRAUN_D, 0, 'opacity=".4"') + g(schlaegel(470, w=-40), 498, 336)
    o += g(rect(0, -5, 380, 10, BRAUN_D, 5) + kreis(0, 0, 24, BRAUN_D), 268, 372, 1, -120, 'opacity=".22"') + g(schlaegel(420, (TUERKIS, TUERKIS_D, "#7CC5C2"), w=-122), 236, 306)
    # Grille sitzt auf dem Rahmen und spielt mit
    gr = linie("M-10 -6L-30 -40L-44 0M2 -4L16 0M-6 -4L-14 2", "#3F6B22", 5) + ell(-8, -14, 30, 11, "#7FB23C", -8) + pfad("M-38 -10C-16 -2 10 -4 20 -16V-10C8 2 -18 4 -38 -10Z", "#5C8A28") + kreis(24, -22, 11, "#8FC24A") + kreis(28, -24, 3, NACHT) + linie("M28 -32Q44 -62 66 -60M24 -33Q30 -60 46 -72", "#3F6B22", 2.500)
    return o + g(gr, 800, 440, 1.05) + licht(230, -70, a=.3)

@bild("singen", (200, 0, 550, 540))
def singen():
    d, v = verlauf([(0, "#F7B45A", 1), (1, "#FDE9BD", 1)]); o = d + rect(0, 0, B, H, v) + kreis(480, 300, 280, "#FFF3D0", 'opacity=".55"') + kreis(480, 300, 200, "#FFF8E4", 'opacity=".6"')
    o += huegel(392, "#E9B04A", 26, .6) + huegel(440, "#D6912C", 20, 2.2)
    # Notenband aus den Mündern
    for i in range(5): o += linie(f"M-20 {118+i*17}C160 {40+i*19} 330 {150+i*13} 520 {92+i*16}S820 {20+i*20} 980 {96+i*15}", "#FFFDF6", 3.5, 'opacity=".95"')
    for x, y, a, f, w in ((92, 128, "viertel", ROT, -8), (214, 146, "paar", NACHT, 6), (392, 164, "achtel", TUERKIS, 0), (598, 120, "paar", ROT, -10), (764, 110, "viertel", NACHT, -4), (868, 122, "achtel", TUERKIS, 6)): o += note(x, y, .82, f, a, w)
    # drei Kinder mit offenem Mund, ein Liederheft
    o += mensch(290, 470, 1.22, 3, "schwarz", "locken", (TUERKIS, TUERKIS_D), None, "offen", .3)
    o += mensch(674, 470, 1.22, 0, "rot", "zoepfe", (BLAU, BLAU_D), None, "offen", -.3, brille=NACHT)
    o += mensch(482, 500, 1.36, 1, "braun", "kurz", (ROT, ROT_D), ((-88, -20, -74, -2), (88, -20, 74, -2)), "offen", 0)
    heft = pfad("M-118 -70L0 -52L118 -70V30L0 52L-118 30Z", LILA_D) + pfad("M-112 -76L0 -58V44L-112 24Z", LILA) + pfad("M112 -76L0 -58V44L112 24Z", LILA_D) + note(-66, 6, .62, CREME, "paar") + linie("M22 -26L94 -38M22 0L94 -12", "#7D62AE", 6)
    o += g(heft, 482, 506, 1) + kreis(376, 500, 20, HAUT[1][0]) + kreis(588, 500, 20, HAUT[1][1])
    # Amsel singt mit
    am = linie("M-4 0V-14M8 0V-14", GELB_D, 4) + pfad("M46 -8L-2 -14C-36 -20 -42 -54 -22 -66C-2 -76 10 -60 18 -44C28 -30 40 -20 46 -8Z", "#2B2A33") + pfad("M46 -8L4 -18C6 -36 12 -44 18 -44C28 -30 40 -20 46 -8Z", "#17161D") + pfad("M-34 -58L-56 -66L-36 -52ZM-36 -52L-54 -46L-33 -47Z", GELB) + kreis(-22, -56, 5, GELB) + kreis(-22, -56, 3, "#17161D")
    return o + rect(836, 330, 200, 14, BRAUN_D, 7) + g(am, 884, 332, 1.15)
