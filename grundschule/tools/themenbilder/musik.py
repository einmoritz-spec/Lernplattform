"""Themenbilder Musik (Entwürfe, noch nicht eingebaut)"""
from kit import *
from bauen import bild
F1, F2, F3, F4 = FACH["musik"]
def note(x, y, s=1, f=NACHT, art="achtel", w=0):
    """Note, Mitte des Kopfes bei (x, y): viertel, achtel, paar"""
    k = lambda a, b: ell(a, b, 17, 12.5, f, -20)
    i = {"viertel": k(0, 0) + rect(11, -84, 6, 82, f, 2), "achtel": k(0, 0) + rect(11, -84, 6, 82, f, 2) + pfad("M11 -84C16 -62 44 -56 40 -22C36 -42 24 -48 11 -50Z", f),
         "paar": k(0, 0) + k(62, -10) + rect(11, -84, 6, 82, f, 2) + rect(73, -94, 6, 82, f, 2) + pfad("M11 -86L79 -98V-78L11 -66Z", f)}[art]
    return g(i, x, y, s, w)
def schlaegel(l=300, kopf=(ROT, ROT_D, ROT_H), r=24, w=0):
    """Schlägel, Kopf bei (0, 0), Stiel in Richtung w; das Licht auf dem Kopf dreht sich nicht mit"""
    return g(rect(0, -5, l, 10, HOLZ_H, 5) + rect(0, 1 if abs(w) < 90 else -5, l, 4, HOLZ, 2), 0, 0, 1, w) + kreis(0, 0, r, kopf[0]) + in_form(kreis(0, 0, r, "#000"), ell(r*.45, r*.55, r, r*.8, kopf[1])) + ell(-r*.35, -r*.4, r*.3, r*.2, kopf[2], -35)

def _xylofon():
    """Xylofon mit zwei Schlägeln und Grille, Fläche wie ein ganzes Bild"""
    o = ""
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
    o += "".join(f'<path d="M{r_(500-r)} {r_(232-r*.2)}A{r} {r} 0 0 1 {r_(500+r)} {r_(232-r*.2)}" fill="none" stroke="#FFFDF6" stroke-width="8" stroke-linecap="round" opacity="{a}"/>' for r, a in ((62, .9), (94, .6), (126, .35)))
    o += ell(506, 366, 30, 12, BRAUN_D, 0, 'opacity=".4"') + g(schlaegel(470, w=-40), 498, 336)
    o += g(rect(0, -5, 380, 10, BRAUN_D, 5) + kreis(0, 0, 24, BRAUN_D), 268, 372, 1, -120, 'opacity=".22"') + g(schlaegel(420, (TUERKIS, TUERKIS_D, "#7CC5C2"), w=-122), 236, 306)
    # Grille sitzt auf dem Rahmen und spielt mit
    gr = linie("M-10 -6L-30 -40L-44 0M2 -4L16 0M-6 -4L-14 2", "#3F6B22", 5) + ell(-8, -14, 30, 11, "#7FB23C", -8) + pfad("M-38 -10C-16 -2 10 -4 20 -16V-10C8 2 -18 4 -38 -10Z", "#5C8A28") + kreis(24, -22, 11, "#8FC24A") + kreis(28, -24, 3, NACHT) + linie("M28 -32Q44 -62 66 -60M24 -33Q30 -60 46 -72", "#3F6B22", 2.500)
    return o + g(gr, 800, 440, 1.05)

@bild("orff", (140, 0, 610, 540))
def orff():
    o = rect(0, 0, B, H, F1) + kreis(470, 190, 320, F2) + kreis(470, 190, 220, "#FBE3A6") + rect(0, 330, B, 210, "#D9A15C") + "".join(linie(f"M-20 {y}H980", "#C98F4A", 4) for y in (352, 392, 446, 510))
    # Teppich
    te = pfad("M120 350H840L950 530H10Z", "#000"); o += g(te.replace("#000", BRAUN_D), 0, 8, 1, 0, 'opacity=".35"') + te.replace("#000", TUERKIS) + in_form(te, pfad("M146 362H814L908 518H52Z", "#3FA3A0") + pfad("M160 370H800L886 510H74Z", TUERKIS) + "".join(pfad(f"M{100+i*48} 520l14 -16l14 16Z", GELB) for i in range(17)))
    o += g(_xylofon(), 126, 6, .74)
    # Schellenkranz
    X, Y = 238, 456; o += ell(X+8, Y+12, 118, 46, "#0E3B3D", 0, 'opacity=".4"')
    ri = f'<ellipse cx="{X}" cy="{Y}" rx="104" ry="38" fill="none" stroke="{{f}}" stroke-width="26"/>'; o += g(ri.replace("{f}", ROT_D), 0, 8) + ri.replace("{f}", ROT) + f'<ellipse cx="{X}" cy="{Y-5}" rx="110" ry="41" fill="none" stroke="{ROT_H}" stroke-width="5"/>'
    for w in range(8):
        a = w*pi/4+.3; x, y = X+cos(a)*104, Y+sin(a)*38+2; o += rect(x-19, y-9, 38, 18, "#8E2A1F", 7) + ell(x-6, y, 6, 12, METALL_D) + ell(x+4, y, 6, 12, METALL) + ell(x+3, y-4, 2, 4, "#FFF")
    # Klanghölzer
    kl = lambda: rect(-92, -12, 184, 26, "#C0713A", 13) + rect(-92, 2, 184, 12, "#97522A", 6) + rect(-80, -8, 140, 5, "#E0995E", 3)
    o += g(rect(-92, -12, 184, 26, "#0E3B3D", 13, 'opacity=".4"'), 484, 492, 1, 12) + g(kl(), 480, 480, 1, 12) + g(rect(-92, -12, 184, 26, "#0E3B3D", 13, 'opacity=".4"'), 490, 468, 1, -20) + g(kl(), 484, 456, 1, -20)
    # Triangel: eine Ecke offen, hängt am Band; Schlagstab liegt daneben
    tr = "M58 62H-66L-8 -44L52 50"; o += g(linie(tr, "#0E3B3D", 13, 'opacity=".4"'), 730, 452) + g(linie(tr, METALL_D, 13) + linie("M58 60H-66L-8 -46L50 46", "#F7FAFB", 6), 722, 442) + linie("M714 400C706 372 742 366 730 398", ROT, 5)
    o += g(linie("M0 0H130", "#0E3B3D", 9, 'opacity=".4"'), 768, 506, 1, -24) + g(linie("M0 0H130", METALL_D, 9) + linie("M2 -2H128", "#F7FAFB", 4) + rect(92, -9, 46, 18, ROT, 8), 762, 498, 1, -24)
    return o + licht(230, -70, a=.28)

@bild("lieder-lernen", (200, 0, 550, 540))
def lieder_lernen():
    d, v = verlauf([(0, "#F7B45A", 1), (1, "#FDE9BD", 1)]); o = d + rect(0, 0, B, H, v) + kreis(480, 300, 280, "#FFF3D0", 'opacity=".55"') + kreis(480, 300, 200, "#FFF8E4", 'opacity=".6"')
    o += huegel(392, "#E9B04A", 26, .6) + huegel(440, "#D6912C", 20, 2.2)
    # Notenband: Köpfe alle in der unteren Hälfte des Systems (e' bis a'), Hälse deshalb nach oben
    Y = lambda x, l: 74+l*18+22*sin(x/960*2*pi+.4)
    for l in range(5): o += linie("M"+"L".join(f"{x} {Y(x, l):.1f}" for x in range(-20, 1000, 20)), "#FFFDF6", 3.5, 'opacity=".95"')
    for x, l, a, f in ((92, 3, "viertel", ROT), (200, 3.5, "paar", NACHT), (376, 4, "viertel", TUERKIS), (478, 3, "achtel", ROT), (590, 3.5, "paar", TUERKIS), (756, 3, "viertel", NACHT), (872, 4, "achtel", ROT)): o += note(x, Y(x, l), .72, f, a) if a != "paar" else note(x, Y(x, l), .72, f, a, 0)
    # drei Kinder mit offenem Mund, ein Liederheft
    o += mensch(290, 470, 1.22, 3, "schwarz", "locken", (TUERKIS, TUERKIS_D), None, "offen", .3)
    o += mensch(674, 470, 1.22, 0, "rot", "zoepfe", (BLAU, BLAU_D), None, "offen", -.3, brille=NACHT)
    o += mensch(482, 500, 1.36, 1, "braun", "kurz", (ROT, ROT_D), ((-88, -20, -74, -2), (88, -20, 74, -2)), "offen", 0)
    heft = pfad("M-118 -70L0 -52L118 -70V30L0 52L-118 30Z", LILA_D) + pfad("M-112 -76L0 -58V44L-112 24Z", LILA) + pfad("M112 -76L0 -58V44L112 24Z", LILA_D) + note(-66, 6, .62, CREME, "paar") + linie("M22 -26L94 -38M22 0L94 -12", "#7D62AE", 6)
    o += g(heft, 482, 506, 1) + kreis(376, 500, 20, HAUT[1][0]) + kreis(588, 500, 20, HAUT[1][1])
    # Amsel singt mit
    am = linie("M-4 0V-14M8 0V-14", GELB_D, 4) + pfad("M46 -8L-2 -14C-36 -20 -42 -54 -22 -66C-2 -76 10 -60 18 -44C28 -30 40 -20 46 -8Z", "#2B2A33") + pfad("M46 -8L4 -18C6 -36 12 -44 18 -44C28 -30 40 -20 46 -8Z", "#17161D") + pfad("M-34 -58L-56 -66L-36 -52ZM-36 -52L-54 -46L-33 -47Z", GELB) + kreis(-22, -56, 5, GELB) + kreis(-22, -56, 3, "#17161D")
    return o + rect(836, 330, 200, 14, BRAUN_D, 7) + g(am, 884, 332, 1.15)

@bild("stimme", (40, 0, 590, 540))
def stimme():
    o = rect(0, 0, B, H, F1) + "".join(f'<circle cx="352" cy="286" r="{r}" fill="none" stroke="{F2}" stroke-width="46" opacity="{a}"/>' for r, a in ((150, .9), (258, .7), (366, .5), (474, .4), (582, .3)))
    # Stimmband aus fünf Farben: tief beginnt es, steigt hoch, fällt und steigt wieder
    P = ((348, 304), (430, 300), (520, 420), (610, 400), (700, 372), (700, 130), (800, 120), (890, 112), (900, 230), (1000, 214)); n = 5
    for i, f in enumerate((ROT, ORANGE, GELB, GRUEN, TUERKIS)):
        k = (i-2)*2.5; w = (i-2)*20
        q = [(x + (w*.25 if j in (4, 5) else 0), y+(k if j < 1 else w*.6 if j < 2 else w)) for j, (x, y) in enumerate(P)]
        d = f"M{q[0][0]:.0f} {q[0][1]:.0f}C" + " ".join(f"{x:.0f} {y:.0f}" for x, y in q[1:4]) + "C" + " ".join(f"{x:.0f} {y:.0f}" for x, y in q[4:7]) + "C" + " ".join(f"{x:.0f} {y:.0f}" for x, y in q[7:10])
        o += linie(d, f, 19)
    # Kind im Profil
    h, hd = HAUT[2]; k, kd = HAAR["schwarz"]
    o += kreis(108, 236, 58, k) + kreis(76, 270, 44, kd) + kreis(92, 316, 34, kd)
    o += pfad("M150 330C150 380 160 420 156 480H300L284 372Z", h) + pfad("M200 384C240 400 270 398 288 388L300 480H236C240 440 226 410 200 384Z", hd) + pfad("M-20 560C0 470 90 440 170 436C230 470 260 470 292 434C360 446 420 480 440 560Z", ROT) + pfad("M292 434C360 446 420 480 440 560H330C330 500 320 460 292 434Z", ROT_D) + pfad("M146 438C196 490 268 488 304 434L292 420C262 458 200 458 156 424Z", ROT_H)
    ge = pfad("M120 250C120 150 190 108 250 112C310 118 338 160 340 206C342 222 346 232 356 246C364 258 360 266 346 268C346 276 350 280 352 286C342 290 322 294 316 304C324 314 344 318 350 324C352 334 348 340 344 346C346 366 336 386 306 390C280 394 262 392 246 384C190 380 122 340 120 250Z", "#000")
    o += ge.replace("#000", h) + in_form(ge, pfad("M246 400C270 372 300 374 350 350V420H150V330C180 370 210 390 246 400Z", hd) + ell(300, 300, 26, 17, "#E9705A", 0, 'opacity=".45"'))
    o += pfad("M352 287C338 288 314 292 308 304C314 318 338 320 350 324C346 312 346 298 352 287Z", "#6E1F2C") + pfad("M348 320C336 316 324 314 316 310C322 320 338 321 350 324Z", ROT_H) + pfad("M350 288C342 289 332 291 326 294L346 296Z", "#FFFDF6")
    o += linie("M280 226Q296 240 312 228", NACHT_D, 6) + linie("M284 232l-7 7M296 236l-2 9M308 233l4 8", NACHT_D, 3.5) + linie("M276 196Q296 182 316 194", kd, 8)
    # Haar mit hohem Zopfpuff, Ohr
    o += pfad("M128 262C96 150 170 84 252 92C312 98 340 140 336 172C300 150 262 160 238 186C230 214 214 224 206 238C200 270 180 300 166 316C146 306 134 288 128 262Z", k) + in_form(pfad("M128 262C96 150 170 84 252 92C312 98 340 140 336 172C300 150 262 160 238 186C230 214 214 224 206 238C200 270 180 300 166 316C146 306 134 288 128 262Z", "#000"), linie("M150 180C170 130 220 108 270 112", "#4A404D", 10) + pfad("M120 200C140 260 160 290 180 330H100Z", kd))
    o += ell(140, 238, 16, 30, GELB, 20) + ell(212, 262, 22, 28, h, 10) + linie("M218 250C204 246 202 266 212 274", hd, 6) + kreis(210, 296, 6, GELB)
    # Vogel sitzt auf dem höchsten Ton, eine Hummel brummt beim tiefen
    vo = linie("M-4 0V-14M8 0V-14", BRAUN_D, 4) + pfad("M-40 -36C-40 -72 0 -80 16 -52C30 -36 50 -30 66 -30C48 -10 20 -8 0 -10C-24 -12 -40 -20 -40 -36Z", BLAU) + pfad("M-36 -30C-30 -12 4 -8 24 -12C10 -26 -14 -34 -36 -30Z", CREME) + pfad("M2 -36C20 -44 40 -36 50 -30C34 -16 10 -18 2 -36Z", BLAU_D) + pfad("M-38 -50L-58 -54L-38 -42Z", GELB) + pfad("M-38 -42L-54 -36L-35 -37Z", GELB_D) + kreis(-22, -48, 4, NACHT_D)
    hu = ell(-4, -20, 17, 11, "#FFFFFF", 50, 'opacity=".85"') + ell(12, -20, 17, 11, "#FFFFFF", -40, 'opacity=".75"') + ell(0, 0, 30, 21, GELB) + in_form(ell(0, 0, 30, 21, "#000"), rect(-14, -30, 10, 60, NACHT_D) + rect(6, -30, 10, 60, NACHT_D) + rect(24, -30, 20, 60, CREME)) + kreis(-28, 0, 12, NACHT_D) + kreis(-32, -3, 3, "#FFF")
    return o + g(vo, 806, 74, 1.05) + g(hu, 640, 484, 1.05) + linie("M682 490q14 10 26 0t26 2", NACHT_D, 3, 'stroke-dasharray="2 9"')

@bild("lieder-jahr", (210, 0, 540, 540))
def lieder_jahr():
    # vier Streifen: Herbst, Winter, Frühling, Sommer hinter der Laterne, schräg ineinander
    o = ""; f4 = (("#F2B36B", "#E08A3C", "#B9602A"), ("#B9D6EC", "#E9F3FA", "#C5DCEC"), ("#F9CFDD", "#A9D58A", "#7DBB66"), ("#9ED9EC", "#F2CE58", "#D9A92E"))
    for i, (hi, h1, h2) in enumerate(f4):
        x = i*240; fo = pfad(f"M{x+(0 if i else -20)} 0H{x+260+(40 if i == 3 else 0)}L{x+230+(80 if i == 3 else 0)} 540H{x-30}Z", "#000")
        o += in_form(fo, rect(x-60, 0, 360, H, hi) + ell(x+120, 520, 230, 170, h1) + ell(x+30, 560, 260, 130, h2))
    o += laubbaum(92, 402, 1.1, "#E8752A", "#C24F1E", "#F7A24A") + "".join(ell(x, y, 9, 5, f, w) for x, y, f, w in ((30, 330, ROT, 20), (170, 360, GELB_D, -30), (60, 446, ROT, 40), (150, 456, "#C24F1E", -12), (190, 300, ROT, 60), (24, 480, GELB, 0)))
    o += tanne(300, 396, 1.15, "#5E9A9A", "#3F7A80") + pfad("M300 200L318 234H282ZM266 288H334L324 270H276ZM256 344H344L332 324H268Z", "#FFFFFF") + "".join(kreis(x, y, r, "#FFFFFF") for x, y, r in ((236, 60, 5), (280, 120, 4), (350, 80, 5), (400, 150, 4), (250, 180, 4), (386, 240, 5), (226, 270, 5), (430, 60, 4), (330, 30, 4)))
    o += laubbaum(648, 402, 1.1, "#F5A3C0", "#DC7BA0", "#FBCADB") + "".join(ell(x, y, 7, 5, "#F9BDD1", w) for x, y, w in ((560, 330, 20), (590, 450, -30), (690, 440, 10), (548, 250, 60), (706, 330, 40)))
    o += sonne(880, 96, 46) + "".join(blume(x, 520, h, .8, f, m, 9) for x, h, f, m in ((772, 110, GELB, BRAUN), (850, 150, GELB, BRAUN), (926, 116, GELB, BRAUN)))
    # Laterne am Stock
    X, Y = 480, 318
    o += schein(X, Y, 330, "#FFE9A0", .95)
    o += linie(f"M{X} {Y-138}V{Y-176}", NACHT, 5) + rect(X-250, Y-204, 270, 17, HOLZ_D, 8, f'transform="rotate(-14 {X+10} {Y-190})"') + rect(X-250, Y-204, 270, 7, HOLZ, 4, f'transform="rotate(-14 {X+10} {Y-190})"') + f'<circle cx="{X}" cy="{Y-170}" r="9" fill="none" stroke="{NACHT}" stroke-width="5"/>'
    ku = kreis(X, Y, 136, "#000"); o += ku.replace("#000", "#FFD257") + in_form(ku, "".join(ell(X, Y, a, 136, f) for a, f in ((136, "#F7A93A"), (104, "#FBBE46"), (66, "#FFD257"), (26, "#FFE388"))) + pfad(f"M{X+60} {Y-150}C{X+110} {Y-40} {X+90} {Y+80} {X+10} {Y+150}H{X+160}V{Y-150}Z", "#C2611A", 'opacity=".22"') + "".join(f'<ellipse cx="{X}" cy="{Y+dy}" rx="{a}" ry="{b}" fill="none" stroke="#E08A2A" stroke-width="3" opacity=".6"/>' for dy, a, b in ((-94, 98, 12), (-48, 127, 16), (0, 136, 17), (48, 127, 16), (94, 98, 12))))
    o += rect(X-46, Y-146, 92, 20, ROT, 6) + rect(X+14, Y-146, 32, 20, ROT_D, 6) + rect(X-46, Y+126, 92, 20, ROT, 6) + rect(X+14, Y+126, 32, 20, ROT_D, 6)
    # Gesicht wie ein Mond
    o += linie(f"M{X-62} {Y-20}Q{X-44} {Y-40} {X-26} {Y-20}M{X+26} {Y-20}Q{X+44} {Y-40} {X+62} {Y-20}", "#8A3F12", 9) + linie(f"M{X-46} {Y+34}Q{X} {Y+82} {X+46} {Y+34}", "#8A3F12", 9) + ell(X-76, Y+22, 18, 11, ROT, 0, 'opacity=".4"') + ell(X+76, Y+22, 18, 11, ROT, 0, 'opacity=".4"')
    # Quasten, Handschuh am Stock
    o += "".join(linie(f"M{X+a} {Y+146}V{Y+176+abs(a)*-.3:.0f}", f, 5) for a, f in ((-24, ROT), (-8, TUERKIS), (8, GRUEN), (24, BLAU)))
    x, y = 252, 176
    return o + linie(f"M{x-10} {y+6}L-30 260", BLAU, 84) + linie(f"M{x-10} {y+34}L-30 290", BLAU_D, 34) + rect(x-50, y-44, 40, 96, CREME, 14, f'transform="rotate(-18 {x} {y})"') + g(pfad("M-40 -34C-10 -52 44 -44 48 -4C48 30 14 46 -40 38Z", ROT) + pfad("M-40 18C-10 26 30 22 48 0C46 32 14 46 -40 38Z", ROT_D) + linie("M-6 -26Q16 -50 40 -44", ROT, 24) + linie("M4 -8H36M4 10H32", ROT_D, 4), x, y, 1, -16)

@bild("koerperklaenge", (0, 0, 580, 540))
def koerperklaenge():
    a = pfad("M-10 -10H352L292 550H-10Z", "#000"); b = pfad("M372 -10H662L602 550H312Z", "#000"); c = pfad("M682 -10H980V550H622Z", "#000"); o = rect(0, 0, B, H, CREME)
    bl = lambda x, y, r0, r1, f, n=14, w0=0, w1=2*pi, br=9: "".join(linie(f"M{x+cos(t)*r0:.0f} {y+sin(t)*r0:.0f}L{x+cos(t)*(r1 if i % 2 else r1*.86):.0f} {y+sin(t)*(r1 if i % 2 else r1*.86):.0f}", f, br) for i, t in enumerate(w0+(w1-w0)*q/n for q in range(n)))
    # Klatschen
    i = rect(-10, 0, 400, H, ROT) + kreis(166, 210, 190, "#F07A62") + kreis(166, 210, 136, "#F79C86") + bl(166, 206, 146, 190, CREME, 13, pi*.98, pi*2.1)
    i += g(flache_hand(1, (NACHT, NACHT_D), "links", 420).replace(HAUT[1][0], "#DFA87C"), 132, 226, 1.3, -16) + g(flache_hand(1, (NACHT, NACHT_D), "links", 420), 196, 268, 1.3, -34)
    o += in_form(a, i)
    # Patschen: Hände von oben auf den Oberschenkeln
    i = rect(300, 0, 380, H, GELB) + kreis(488, 270, 230, "#FBCB62") + rect(352, 126, 128, 460, BLAU, 58) + rect(498, 126, 128, 460, BLAU_D, 58) + rect(368, 150, 16, 300, BLAU_H, 8, 'opacity=".6"') + linie("M416 470V560M562 470V560", NACHT, 5, 'opacity=".25" stroke-dasharray="12 10"')
    i += g(flache_hand(3, (GRUEN, GRUEN_D), "links", 300), 414, 240, .98, 174) + g(flache_hand(3, (GRUEN, GRUEN_D), "rechts", 300), 566, 240, .98, 186)
    i += bl(420, 270, 112, 142, CREME, 4, pi*.62, pi*1.0, 8) + bl(566, 270, 112, 142, CREME, 4, pi*.06, pi*.44, 8)
    o += in_form(b, i)
    # Stampfen
    i = rect(600, 0, 380, H, TUERKIS) + kreis(812, 380, 220, "#3FA09E") + rect(600, 470, 380, 80, TUERKIS_D)
    def bein(x, y, f, d, st, w=0):
        s = pfad("M-52 6V-46C-52 -66 34 -66 40 -44C58 -26 104 -28 112 0V16H-52Z", "#000")
        q = rect(-46, -560, 82, 460, NACHT) + rect(2, -560, 34, 460, NACHT_D) + rect(-40, -112, 70, 80, CREME) + in_form(rect(-40, -112, 70, 80, "#000"), "".join(rect(-40, yy, 70, 9, st) for yy in (-104, -84, -64)) + rect(8, -120, 40, 100, "#1B2440", 0, 'opacity=".12"')) + s.replace("#000", f) + in_form(s, pfad("M-60 -6C0 10 60 0 120 -16V40H-60Z", d)) + rect(-56, 10, 172, 20, "#FFFDF6", 9) + rect(-56, 20, 172, 10, SAND, 5) + linie("M22 -46L42 -28M36 -52L58 -30", CREME, 6)
        return g(q, x, y, .92, w)
    i += schatten(906, 500, 84, 10, "#0B2F31", .4) + bein(888, 474, GELB, GELB_D, GRUEN) + bein(722, 384, ROT, ROT_D, BLAU, -12) + schatten(724, 500, 70, 8, "#0B2F31", .25)
    i += linie("M664 470Q690 446 700 470M806 472Q820 452 838 470", CREME, 7) + linie("M690 440L668 420M720 446L714 418", CREME, 7) + "".join(ell(x, y, r, r*.6, "#7FC0BD") for x, y, r in ((676, 494, 14), (820, 496, 12), (954, 494, 14)))
    return o + in_form(c, i)

@bild("grundschlag-takt", (300, 0, 540, 540))
def grundschlag():
    d, v = verlauf([(0, "#F7A65A", 1), (.6, "#FCD9A0", 1)]); o = d + rect(0, 0, B, H, v) + kreis(560, 214, 200, "#FFEBC2", 'opacity=".7"') + rect(0, 262, B, 60, "#4FA8B0") + "".join(linie(f"M{x} {y}h{l}", "#BFE6E4", 5) for x, y, l in ((40, 282, 90), (240, 296, 60), (330, 276, 40), (780, 284, 110), (880, 302, 60), (140, 306, 40)))
    o += pfad("M-10 318C200 300 300 332 480 316S800 304 970 320V550H-10Z", "#F1D19A") + pfad("M-10 318C200 300 300 332 480 316S800 304 970 320V330C800 314 660 328 480 326S200 310 -10 330Z", "#FFF3DA") + koerner(["#DDB576", "#FBE6BE"], 60, 0, 960, 350, 530, 9, (2, 5))
    # vier Fußspuren nebeneinander: die Eins ist größer und tiefer
    def fuss(x, y, s, f, tief, sp=1): return g(g(ell(0, 0, 25, 50, f) + ell(0, 36, 21, 26, f) + "".join(ell(a, b, r, r*1.15, f) for a, b, r in ((-20, -66, 11), (-4, -74, 8), (9, -72, 7), (20, -65, 6), (29, -55, 5.5))), 0, 0, sp) .replace(f, "#C9975A" if tief else "#DBB075") + (g(ell(-5, 4, 17, 40, "#B98546") + ell(-4, 38, 14, 18, "#B98546"), 0, 0, sp) if tief else ""), x, y, s, 0)
    for i, x in enumerate((78, 198, 304, 410)): o += g(fuss(0, 0, 1.16 if i == 0 else .76, "#010203", i == 0, 1 if i % 2 else -1).replace("<g transform=", "<g transform=", 1), x, 452 if i == 0 else 462, 1, -6 if i % 2 else 6)
    # Metronom
    X, Y = 640, 500; o += schatten(X+34, Y-2, 200, 20, "#8A5A24", .35)
    o += pfad(f"M{X-68} {Y-430}H{X+68}L{X+150} {Y-34}H{X-150}Z", "#A5532E") + pfad(f"M{X+20} {Y-430}H{X+68}L{X+150} {Y-34}H{X+44}Z", "#833E20") + pfad(f"M{X-68} {Y-430}L{X} {Y-468}L{X+68} {Y-430}Z", "#C4744B") + pfad(f"M{X} {Y-468}L{X+68} {Y-430}H{X+16}Z", "#A5532E") + rect(X-168, Y-40, 336, 40, "#833E20", 8) + rect(X-168, Y-40, 336, 13, "#C4744B", 6)
    o += pfad(f"M{X-44} {Y-404}H{X+44}L{X+100} {Y-120}H{X-100}Z", "#FBEBCB") + pfad(f"M{X+10} {Y-404}H{X+44}L{X+100} {Y-120}H{X+30}Z", "#EFD8AC") + rect(X-11, Y-396, 22, 268, METALL_D) + "".join(rect(X-11, Y-384+i*21, 22 if i % 3 == 0 else 12, 4, NACHT) for i in range(12))
    pe = lambda w, a: g(linie("M0 0V-372", "#5D6975", 8) + linie("M-2 0V-372", METALL, 3) + pfad("M-26 -268H26L19 -222H-19Z", GELB) + pfad("M4 -268H26L19 -222H4Z", GELB_D), X, Y-118, 1, w, f'opacity="{a}"')
    o += pe(-24, .22) + pe(-10, .22) + pe(5, .3) + pe(21, 1) + kreis(X, Y-118, 15, GELB_D) + kreis(X-2, Y-120, 10, GELB)
    o += rect(X-118, Y-92, 236, 38, "#6B2F17", 10) + rect(X-104, Y-84, 208, 7, "#A5532E", 3)
    # Krabbe tippelt im Takt mit
    kr = "".join(linie(f"M{s*22} {4+i*5}L{s*(44+i*2)} {i*7}L{s*(50+i*3)} {16+i*4}", ROT_D, 5) for s in (-1, 1) for i in range(3)) + ell(0, 0, 32, 21, ROT) + in_form(ell(0, 0, 32, 21, "#000"), rect(8, -30, 40, 60, ROT_D)) + "".join(linie(f"M{s*24} -10L{s*42} -28", ROT_D, 7) + kreis(s*46, -36, 12, ROT) + pfad(f"M{s*46} -36L{s*40} -52H{s*54}Z", "#F1D19A") + linie(f"M{s*9} -18V-29", ROT_D, 4) + kreis(s*9, -31, 6, "#FFF") + kreis(s*9, -31, 3, NACHT_D) for s in (-1, 1)) + linie("M-9 4Q0 12 9 4", "#7A1F17", 3.5)
    return o + schatten(884, 446, 50, 6, "#8A5A24", .3) + g(kr, 884, 428, 1)

@bild("klanggeschichten", (190, 0, 540, 540))
def klanggeschichten():
    d, v = verlauf([(0, "#33306A", 1), (1, "#8E78BE", 1)]); o = d + rect(0, 0, B, H, v) + schein(470, 210, 330, "#C9B6F0", .7) + rect(0, 430, B, 120, "#C58A3E") + rect(0, 430, B, 9, "#E3AC5C") + linie("M0 486C240 474 600 500 960 482", "#B0772F", 4)
    # Wolke steigt aus dem Buch
    dunst = lambda: pfad("M392 424C360 360 420 330 380 270H590C560 330 610 360 566 424Z", "#B9A6E2", 'opacity=".35"')
    o += dunst()
    wo = [(300, 170, 58), (372, 118, 78), (470, 92, 88), (566, 122, 76), (642, 172, 56), (420, 176, 70), (530, 180, 70)]
    o += "".join(kreis(x+6, y+12, r, "#2A2658", 'opacity=".5"') for x, y, r in wo) + "".join(kreis(x, y, r, "#6E72A8") for x, y, r in wo) + rect(250, 160, 446, 72, "#6E72A8", 36)
    fo = "".join(kreis(x, y, r, "#000") for x, y, r in wo) + rect(250, 160, 446, 72, "#000", 36); o += in_form(fo, ell(560, 232, 230, 74, "#4E5189") + "".join(ell(x, y, a, b, "#9DA1D0") for x, y, a, b in ((360, 84, 50, 30), (452, 48, 58, 30), (290, 146, 30, 20))))
    # Blitz und Regen
    o += schein(476, 300, 120, "#FFF0A8", .7) + pfad("M500 212H440L414 304H452L430 388L530 272H486Z", GELB) + pfad("M500 212L486 272H530L430 388L470 292H444Z", GELB_D, 'opacity=".5"')
    o += "".join(linie(f"M{x} {y}l-10 34", "#A3C4FB", 6) for x, y in ((290, 256), (334, 300), (376, 252), (330, 372), (376, 340), (560, 256), (606, 300), (650, 252), (586, 352), (636, 366), (270, 330), (676, 318)))
    # Buch
    o += schatten(480, 500, 270, 18, BRAUN_D, .45) + buch(480, 486, 1.42, ROT, ROT_D) + in_form(rect(480, 340, 240, 160, "#000"), "")
    # Handtrommel links, Regenrohr rechts
    X, Y = 132, 386; o += schatten(X+14, 506, 118, 12, BRAUN_D, .4) + ell(X+16, Y+2, 108, 112, HOLZ_D) + ell(X, Y, 108, 112, HOLZ) + ell(X-2, Y, 94, 99, "#FBEBCB") + in_form(ell(X-2, Y, 94, 99, "#000"), pfad(f"M{X+30} {Y-110}C{X+60} {Y-20} {X+40} {Y+60} {X-10} {Y+110}H{X+110}V{Y-110}Z", "#EDD5A6")) + "".join(kreis(X+cos(t)*101, Y+sin(t)*105, 4.500, GELB) for t in [i*pi/5+.2 for i in range(10)])
    o += "".join(f'<ellipse cx="{X}" cy="{Y+4}" rx="{r}" ry="{r*1.04:.0f}" fill="none" stroke="{F3}" stroke-width="4" opacity="{a}"/>' for r, a in ((26, .8), (46, .5), (66, .3))) + g(schlaegel(230, (ROT, ROT_D, ROT_H), 21, -52), X+6, Y)
    rr = rect(-190, -30, 380, 60, "#B9803F", 14) + in_form(rect(-190, -30, 380, 60, "#000", 14), rect(-200, 6, 400, 40, "#97622B") + "".join(rect(x, -40, 26, 80, f) + rect(x, 6, 26, 40, d_) for x, f, d_ in ((-150, TUERKIS, TUERKIS_D), (-110, GELB, GELB_D), (-20, ROT, ROT_D), (20, GELB, GELB_D), (110, TUERKIS, TUERKIS_D))) + "".join(kreis(-170+i*28, (-14 if i % 2 else 4), 3, "#6B431B") for i in range(13))) + rect(-198, -34, 22, 68, HOLZ_H, 8) + rect(176, -34, 22, 68, HOLZ_H, 8)
    return o + schatten(836, 506, 100, 11, BRAUN_D, .4) + g(rr, 826, 330, .98, -68)

@bild("genau-hoeren", (210, 0, 540, 540))
def genau_hoeren():
    d, v = verlauf([(0, "#FBE0A0", 1), (1, "#FDF1D2", 1)]); o = d + rect(0, 0, B, H, v)
    o += "".join(f'<circle cx="480" cy="290" r="{r}" fill="none" stroke="#F0BE58" stroke-width="{w}" opacity="{a}"/>' for r, w, a in ((190, 7, .9), (238, 6, .7), (286, 5, .5), (334, 5, .35), (382, 4, .25)))
    # Kind mit geschlossenen Augen, Hand am Ohr
    o += mensch(480, 474, 1.72, 2, "schwarz", "bob", (TUERKIS, TUERKIS_D), ((-80, -30, -70, 40), (106, -62, 72, -132)), "ruhig", 0, neig=0) + augen_zu(480, 474, 1.72, 2, "schwarz")
    X, Y = 480+66*1.72, 474-140*1.72; h, hd = HAUT[2]
    o += g("".join(linie(f"M{-16+i*4} {26-i*15}Q{6} {6-i*17} {22} {-8-i*17}", hd if i % 2 else h, 20) for i in range(4)) + pfad("M-26 34C-34 10 -24 -28 -6 -34L10 30C0 44 -18 46 -26 34Z", h), X, Y+10, 1.05, 4)
    # Vogel auf dem Ast (hoch)
    o += linie("M-10 150C120 134 220 146 338 122", BRAUN, 13) + linie("M150 143Q170 110 196 100", BRAUN, 7) + blatt(196, 100, 40, 11, -140) + blatt(336, 122, 40, 11, 14) + blatt(90, 142, 38, 10, 40)
    vo = linie("M-4 0V-14M8 0V-14", BRAUN_D, 4) + pfad("M40 -36C40 -72 0 -80 -16 -52C-30 -36 -50 -30 -66 -30C-48 -10 -20 -8 0 -10C24 -12 40 -20 40 -36Z", ROT) + pfad("M36 -30C30 -12 -4 -8 -24 -12C-10 -26 14 -34 36 -30Z", CREME) + pfad("M-2 -36C-20 -44 -40 -36 -50 -30C-34 -16 -10 -18 -2 -36Z", ROT_D) + pfad("M38 -52L60 -58L40 -44Z", GELB) + pfad("M40 -43L56 -36L36 -37Z", GELB_D) + kreis(22, -48, 4, NACHT_D)
    o += g(vo, 268, 138, 1.05) + "".join(linie(f"M{346+i*14} {66-i*6}Q{355+i*16} {76} {346+i*14} {88+i*6}", ROT, 5.5) for i in range(3))
    # Glocke am Band
    gl = linie("M0 -100V-64", ROT, 12) + pfad("M-20 -62C-20 -82 20 -82 20 -62Z", GELB_D) + kreis(6, 66, 15, "#B5760F") + pfad("M-26 -64C-52 -56 -50 0 -62 34L-76 54H76L62 34C50 0 52 -56 26 -64Z", GELB) + pfad("M10 -64H26C52 -56 50 0 62 34L76 54H30C34 0 30 -40 10 -64Z", GELB_D) + rect(-78, 48, 156, 14, GELB_D, 7) + linie("M-36 -36C-42 -16 -42 6 -46 24", "#FFE9A8", 8)
    o += linie("M960 6H610", HOLZ_D, 14) + g(gl, 700, 98, .84, 10) + linie("M776 90Q788 114 780 138M616 84Q606 106 610 130", GELB_D, 6) + linie("M794 80Q810 114 798 150", GELB_D, 5, 'opacity=".6"')
    # Wasserhahn tropft
    w = rect(-160, 352, 170, 34, METALL) + rect(-160, 372, 170, 14, METALL_D) + rect(-10, 326, 40, 110, METALL_D) + rect(20, 352, 100, 34, METALL) + rect(20, 372, 100, 14, METALL_D) + pfad("M100 352H120C152 352 162 372 162 404H128C128 392 124 386 100 386Z", METALL) + pfad("M130 354C156 358 162 378 162 404H148C150 380 146 366 130 354Z", METALL_D) + rect(122, 402, 46, 13, METALL_D, 4) + rect(60, 326, 16, 30, METALL_D) + rect(34, 314, 68, 16, ROT, 8)
    tr = pfad("M0 -20C12 -2 14 6 14 12C14 28 -14 28 -14 12C-14 6 -12 -2 0 -20Z", BLAU)
    w += g(tr, 145, 446, .95) + ell(-3+145, 452, 3, 5, "#FFF") + ell(146, 520, 66, 12, BLAU_H) + ell(146, 519, 34, 6, "#FFFFFF", 0, 'opacity=".7"') + linie("M118 500l-10 -14M176 500l10 -14", BLAU, 5)
    o += g(w, 134, 0)
    # Eine Maus trippelt leise
    ma = linie("M36 -8C70 -4 76 -28 100 -22", "#C98A8A", 5) + pfad("M-46 0C-44 -40 40 -52 40 0Z", "#A79AA6") + pfad("M4 -36C30 -34 40 -18 40 0H8C16 -12 14 -26 4 -36Z", "#8B7D8C") + kreis(-16, -32, 13, "#A79AA6") + kreis(-16, -32, 8, "#E8B5B0") + kreis(-32, -14, 3.500, NACHT_D) + kreis(-47, -4, 4, "#5B3A44")
    return o + rect(730, 470, 240, 14, HOLZ_D, 6) + g(ma, 836, 470, 1.05) + "".join(linie(f"M{772-i*13} {438-i*5}q-6 8 0 16", "#A79AA6", 4) for i in range(2))

@bild("orchester", (210, 0, 540, 540))
def orchester():
    d, v = verlauf([(0, "#5B2A20", 1), (1, "#8E4A2C", 1)]); o = d + rect(0, 0, B, H, v) + "".join(rect(x, 0, 60, 300, "#6E3626") + rect(x+44, 0, 16, 300, "#57261C") for x in range(0, 960, 96)) + schein(480, 140, 460, "#FFD98C", .6)
    # Podeste im Halbrund, hinten zuerst
    for rx, ry, f, k in ((560, 330, "#B9743C", "#8E5226"), (440, 252, "#CF8B4C", "#A3622F"), (318, 172, "#E3A764", "#B97B40")): o += ell(480, 560, rx, ry+16, k) + ell(480, 560, rx, ry, f)
    S, SD = "#26263A", "#17172A"
    def figur(x, y, s, haut, haar, instr, fr=0):
        h, hd = HAUT[haut]; k, kd = HAAR[haar]
        q = pfad("M-30 62C-34 10 -30 -8 0 -10C30 -8 34 10 30 62Z", S) + pfad("M8 -9C30 -6 34 12 30 62H12C16 30 16 8 8 -9Z", SD) + pfad("M-8 -10L0 6L8 -10Z", CREME) + rect(-6, -18, 12, 12, hd)
        q += (pfad("M-23 -28C-26 -68 26 -68 23 -28L25 -4H-25Z", kd) if fr == 1 else "") + ell(0, -32, 19, 22, h) + in_form(ell(0, -32, 19, 22, "#000"), rect(8, -60, 20, 60, hd)) + pfad("M-21 -32C-24 -64 24 -64 21 -32C14 -46 -10 -48 -21 -32Z", k) + (kreis(0, -60, 9, k) if fr == 2 else "") + kreis(-7, -30, 2.2, NACHT_D) + kreis(7, -30, 2.2, NACHT_D)
        hnd = lambda a, b: kreis(a, b, 6.5, h)
        # Blick von vorn: links des Spielers ist rechts im Bild
        if instr == "geige": q += g(pfad("M-22 0C-26 -14 -10 -14 -6 -7C-2 -12 12 -12 14 0C12 12 -2 12 -6 7C-10 14 -26 14 -22 0Z", "#C4622A") + rect(10, -2.5, 34, 5, NACHT_D, 2) + linie("M-16 0H36", GELB_H, 1.2), 20, -4, 1, 14) + hnd(56, 8) + linie("M-26 24L-14 10", S, 11) + hnd(-14, 8) + linie("M-16 10L30 -24", HOLZ_H, 3)
        if instr == "cello": q += pfad("M0 6C-20 6 -22 26 -14 34C-26 42 -26 70 0 70C26 70 26 42 14 34C22 26 20 6 0 6Z", "#B9552A") + pfad("M4 6C22 8 20 26 14 34C26 42 26 70 4 70Z", "#97401D") + rect(-3, -34, 6, 76, NACHT_D, 2) + linie("M0 70V84", METALL_D, 3) + hnd(6, -14) + linie("M-34 44L30 36", HOLZ_H, 3) + hnd(-32, 44)
        if instr == "floete": q += linie("M4 -19L-46 -13", METALL, 6) + linie("M4 -20L-46 -14", "#FFFFFF", 2) + linie("M-26 14L-34 -4M26 16L-6 -4", S, 10) + hnd(-34, -9) + hnd(-10, -11)
        if instr == "klarinette": q += linie("M0 -16L-3 38", NACHT_D, 7) + "".join(kreis(-1, yy, 1.8, METALL) for yy in (-4, 6, 16, 26)) + pfad("M-9 46L-5 34H0L6 46Z", NACHT_D) + hnd(5, 6) + hnd(-8, 20)
        if instr == "trompete": q += rect(-5, -20, 10, 8, GELB_D, 3) + kreis(0, -2, 15, GELB) + kreis(0, -2, 10, "#B5760F") + kreis(0, -2, 5, "#7A4E0C") + "".join(rect(a, -24, 4, 12, GELB_H, 2) for a in (13, 19, 25)) + rect(10, -13, 20, 13, GELB_D, 4) + hnd(18, 4) + hnd(-14, 10)
        if instr == "horn": q += f'<circle cx="-6" cy="14" r="19" fill="none" stroke="{GELB}" stroke-width="6"/><circle cx="-6" cy="14" r="11" fill="none" stroke="{GELB_D}" stroke-width="4"/>' + pfad("M-22 26L-46 40C-40 54 -24 54 -14 46Z", GELB_D) + linie("M0 -16L6 0", GELB, 4) + hnd(10, 16)
        if instr == "posaune": q += linie("M-6 -14L-18 44M6 -14L-4 44", GELB, 5) + pfad("M-20 42H-2L-6 50H-16Z", GELB_D) + kreis(16, -4, 14, GELB) + kreis(16, -4, 9, "#B5760F") + hnd(-10, 22) + hnd(6, 2)
        return g(q, x, y, s)
    def pauke(x, y): return ell(x, y+44, 36, 8, "#000", 0, 'opacity=".2"') + pfad(f"M{x-40} {y}C{x-38} {y+50} {x+38} {y+50} {x+40} {y}Z", "#C9713A") + pfad(f"M{x+8} {y}H{x+40}C{x+38} {y+40} {x+20} {y+42} {x+4} {y+38}Z", "#9C4E22") + ell(x, y, 42, 13, METALL_D) + ell(x, y-2, 37, 10, "#FFF8E8")
    # Blech und Pauken
    R = lambda rx, ry, w: (480+cos(w*pi/180)*rx, 560+sin(w*pi/180)*ry)
    for w, i, h_, k_, f_ in ((218, "horn", 0, "blond", 1), (236, "horn", 3, "schwarz", 0), (307, "posaune", 1, "grau", 0), (323, "posaune", 4, "schwarz", 0), (254, "trompete", 1, "braun", 2), (290, "trompete", 2, "schwarz", 0)): x, y = R(500, 372, w); o += figur(x, y, .92, h_, k_, i, f_)
    x, y = 480, 176; o += g(schlaegel(56, (CREME, SAND, "#FFF"), 8, -100), 452, 188, .9) + figur(x, y, .92, 0, "rot", "", 1) + linie("M462 188L446 200M498 188L516 176", S, 10) + linie("M446 200L438 214", HOLZ_H, 4) + kreis(438, 215, 6, CREME) + linie("M516 176L526 154", HOLZ_H, 4) + kreis(527, 152, 6, CREME) + pauke(432, 232) + pauke(528, 232)
    # Holz
    for w, i, h_, k_, f_ in ((218, "floete", 2, "schwarz", 1), (240, "floete", 0, "rot", 2), (300, "klarinette", 3, "schwarz", 0), (322, "klarinette", 1, "blond", 1), (262, "klarinette", 4, "schwarz", 2), (280, "klarinette", 0, "braun", 0)): x, y = R(376, 268, w); o += figur(x, y, 1.02, h_, k_, i, f_)
    # Streicher
    for w, i, h_, k_, f_ in ((201, "geige", 1, "braun", 1), (222, "geige", 4, "schwarz", 0), (249, "geige", 0, "blond", 2), (291, "cello", 2, "schwarz", 1), (318, "cello", 0, "grau", 0), (340, "cello", 3, "schwarz", 2)): x, y = R(256, 178, w); o += figur(x, y, 1.16, h_, k_, i, f_)
    # Dirigentin von hinten
    return o + ell(480, 552, 110, 26, "#8E5226") + ruecken(480, 524, .82, 1, "braun", "dutt", (S, SD), ((-92, -66, -118, -122), (92, -66, 116, -126))) + linie("M575 421L618 378", CREME, 5) + rect(0, 0, B, H, "#FFB24A", 0, 'opacity=".05"')

@bild("musik-malen", (230, 0, 540, 540))
def musik_malen():
    o = rect(0, 0, B, H, "#E9B65A") + pfad("M0 0H520L280 540H0Z", "#F0C371") + "".join(linie(f"M-20 {y}C300 {y+14} 620 {y-14} 980 {y+4}", "#DDA645", 4) for y in (40, 500))
    # langes Papier von links unten nach rechts, rollt sich rechts auf
    pa = pfad("M-20 150C200 120 520 176 790 128V430C520 478 200 420 -20 452Z", "#000")
    o += g(pa.replace("#000", F4), 6, 14, 1, 0, 'opacity=".3"') + pa.replace("#000", "#FFFDF6") + in_form(pa, rect(730, 60, 80, 420, "#EADFC9") + rect(700, 60, 40, 420, "#F6EEDD"))
    o += rect(776, 118, 54, 330, F4, 26, 'opacity=".25"') + rect(766, 108, 54, 330, "#FBF3E2", 26) + rect(796, 108, 24, 330, "#D9C8AB", 12) + rect(774, 118, 7, 306, "#FFFFFF", 3) + ell(793, 118, 26, 10, "#EADFC9") + ell(793, 118, 16, 5.5, "#B9A582") + ell(793, 119, 8, 2.6, "#FBF3E2")
    # Klangbild: Tropfen (Punkte), Welle, Zacken, Glissando, langer Ton
    o += "".join(ell(x, y, r, r*.94, ROT) + ell(x-r*.3, y-r*.35, r*.28, r*.18, ROT_H, -30) for x, y, r in ((40, 380, 25), (92, 336, 21), (140, 294, 17), (182, 256, 13), (218, 226, 10), (248, 204, 7)))
    o += linie("M196 372C226 300 250 300 276 366S330 432 356 364S406 296 436 360", TUERKIS, 25) + linie("M202 360C228 298 248 298 272 350", "#7CC5C2", 6)
    o += linie("M300 232L332 178L358 246L392 172L420 250L456 176L484 244", NACHT, 17) + pfad("M478 372H640C652 372 652 400 640 400H478C466 400 466 372 478 372Z", LILA) + rect(486, 377, 140, 6, LILA_H, 3)
    # Pinsel zieht einen Bogen nach oben
    o += linie("M520 320C560 316 596 280 622 214", ORANGE, 30) + linie("M524 312C558 308 588 278 612 220", "#FFC07A", 6)
    o += g(rect(60, -18, 330, 30, F4, 12), 652, 232, 1, -36, 'opacity=".25"') + g(pinsel(400, ORANGE, (BLAU, BLAU_D), 40), 620, 210, 1, -42)
    # Farbtöpfe unten, Triangel als Klangquelle
    tp = lambda x, y, f, d_: ell(x+7, y+30, 56, 18, F4, 0, 'opacity=".3"') + pfad(f"M{x-48} {y}V{y+20}C{x-48} {y+46} {x+48} {y+46} {x+48} {y+20}V{y}Z", CREME) + pfad(f"M{x+12} {y}V{y+38}C{x+34} {y+36} {x+48} {y+30} {x+48} {y+20}V{y}Z", SAND) + ell(x, y, 48, 17, "#FFFFFF") + ell(x, y+2, 40, 13, d_) + ell(x-3, y+4, 34, 9, f)
    o += tp(360, 482, ROT, ROT_D) + tp(480, 490, TUERKIS, TUERKIS_D) + tp(600, 484, GELB, GELB_D)
    tr = "M58 62H-66L-8 -44L52 50"
    o += g(g(linie(tr, F4, 12, 'opacity=".3"'), 7, 9) + linie(tr, METALL_D, 12) + linie("M58 60H-66L-8 -46L50 46", "#FFFFFF", 5), 118, 70, .92, -8) + "".join(linie(f"M{190+i*16} {52-i*8}Q{202+i*18} 74 {190+i*16} {98+i*8}", CREME, 6) for i in range(3))
    return o + licht(250, -90, a=.25)

@bild("bausteine", (150, 0, 600, 540))
def bausteine():
    d, v = verlauf([(0, "#F9D98C", 1), (1, "#FDF3D6", 1)]); o = d + rect(0, 0, B, H, v) + kreis(330, 190, 200, "#FFF6DC", 'opacity=".75"')
    o += "".join(rect(x, -10, w, 420, f) for x, w, f in ((70, 26, "#E8C06A"), (560, 34, "#E8C06A"), (690, 22, "#EBCB80"), (860, 40, "#E3B658"))) + huegel(408, "#C9C96A", 18, 1) + huegel(452, "#9DB04E", 14, 3) + tanne(890, 440, 1.5, "#8FA54A", "#738A38") + tanne(780, 430, 1, "#A5B65C", "#8A9E46")
    # Ast mit Kuckuck
    o += pfad("M-10 262C140 246 330 268 560 226L566 238C340 286 140 270 -10 290Z", BRAUN) + pfad("M-10 278C140 262 330 284 562 232L566 238C340 286 140 270 -10 290Z", BRAUN_D) + blatt(560, 230, 60, 16, -18) + blatt(500, 238, 52, 14, 28) + blatt(90, 262, 56, 15, -140) + blatt(40, 266, 50, 14, 150)
    G, GD, GH = "#8C9BAA", "#6C7B8B", "#AAB7C3"
    o += linie("M296 262V226M330 262V226", GELB_D, 8) + linie("M284 264h24M318 264h24", GELB_D, 8)
    ba = pfad("M392 122C408 178 372 238 306 240C262 242 226 232 204 214C232 190 270 150 316 120Z", "#000")
    o += pfad("M226 196L62 246L54 268L84 276L250 236Z", GD) + "".join(ell(x, y, 5, 4, CREME, -16) for x, y in ((78, 262), (110, 254), (142, 245), (174, 236)))
    o += ba.replace("#000", "#FBF6EA") + in_form(ba, "".join(linie(f"M{230+i*4} {252-i*15}Q{320+i*6} {262-i*15} {420} {214-i*15}", "#7C8895", 5) for i in range(7)))
    o += pfad("M204 214C226 160 276 112 340 96C364 128 342 186 292 214C262 228 226 232 158 238Z", G) + pfad("M204 214C262 214 316 188 346 128C352 166 330 196 292 214C262 228 226 232 158 238Z", GD)
    ko = pfad("M306 130C300 74 340 42 384 46C420 50 438 78 432 108C426 142 384 160 350 154C326 150 308 144 306 130Z", "#000"); o += ko.replace("#000", G) + in_form(ko, pfad("M300 140C350 150 410 130 440 90V170H300Z", GD) + ell(348, 68, 26, 13, GH, -30))
    o += pfad("M426 74C446 62 464 56 482 58C466 70 448 82 430 88Z", NACHT) + pfad("M430 94C446 94 462 100 472 110C454 112 440 110 426 104Z", NACHT) + pfad("M428 84L438 80L436 98L427 100Z", ROT) + kreis(392, 82, 13, GELB) + kreis(392, 82, 7.500, NACHT_D) + kreis(389, 79, 2.500, "#FFF")
    # Ruf: zwei Töne, erst hoch, dann tiefer
    o += "".join(linie(f"M{x+i*15} {y-12-i*9}Q{x+14+i*17} {y} {x+i*15} {y+12+i*9}", f, 6.500) for x, y, f in ((512, 56, ROT), (590, 112, TUERKIS)) for i in range(3))
    # Leine mit Rhythmuskarten, jede füllt einen 2/4-Takt
    o += linie("M-10 322Q480 372 970 318", BRAUN_D, 5)
    ha = lambda x, y, f: ell(x, y, 13, 9.500, f, -20) + ell(x, y, 8.500, 4.500, "#FFFDF6", -32) + rect(x+8.500, y-64, 5, 62, f, 2)
    vi = lambda x, y, f: note(x, y, .76, f, "viertel")
    ac = lambda x, y, f: ell(x, y, 13, 9.500, f, -20) + ell(x+42, y, 13, 9.500, f, -20) + rect(x+8.500, y-64, 5, 62, f, 2) + rect(x+50.500, y-64, 5, 62, f, 2) + rect(x+8.500, y-64, 47, 13, f)
    for i, (f, inh) in enumerate(((ROT, lambda c: vi(-38, 34, c) + vi(28, 34, c)), (TUERKIS, lambda c: vi(-50, 34, c) + ac(2, 34, c)), (LILA, lambda c: ac(-62, 34, c) + ac(14, 34, c)), (BLAU_D, lambda c: ha(-4, 34, c)))):
        x = 138+i*228; y = 418+(5 if i in (1, 2) else 0); w = (3, 1, -1, -3)[i]
        o += g(rect(-92, -72, 192, 154, F4, 12, 'opacity=".25"') + rect(-98, -80, 192, 154, "#FFFDF6", 12) + pfad("M94 0V62Q94 74 82 74H-20Z", "#F6ECD8") + rect(-98, -80, 192, 15, f, 7) + inh(f) + "".join(rect(a-7, -98, 14, 38, HOLZ_H, 4) + rect(a, -98, 7, 38, HOLZ, 3) for a in (-62, 58)), x, y, 1, w)
    return o + licht(120, -90, a=.25)
