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

# ---------- zweite Baustufe ----------
def tuchband(P, f, f2, br=34, dreh=2.2, start=.35):
    """Tuch, das durch die Luft schwingt: weiche Linie durch die Punkte P, dreht sich dabei; f Vorderseite, f2 Rückseite"""
    Q = [P[0]]+P+[P[-1]]; L = []
    for a, b, c, d in zip(Q, Q[1:], Q[2:], Q[3:]):
        for i in range(12):
            t = i/12; L.append(tuple(.5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t*t+(3*b[k]-a[k]-3*c[k]+d[k])*t**3) for k in (0, 1)))
    n = len(L); W = []
    for i, (x, y) in enumerate(L):
        u, v = L[max(0, i-1)], L[min(n-1, i+1)]; l = math.hypot(v[0]-u[0], v[1]-u[1]) or 1; t = i/(n-1)
        w = br*cos((start+t*dreh)*pi)*(.25+.75*min(1, t*4)); W.append((x-(v[1]-u[1])/l*w, y+(v[0]-u[0])/l*w, x+(v[1]-u[1])/l*w, y-(v[0]-u[0])/l*w, w))
    o, i = "", 0
    while i < n-1:
        j = i
        while j < n-1 and (W[j+1][4] > 0) == (W[i+1][4] > 0): j += 1
        s = W[max(0, i):j+1]; o += pfad("M"+"L".join(f"{a:.0f} {b:.0f}" for a, b, *_ in s)+"L"+"L".join(f"{c:.0f} {d:.0f}" for _, _, c, d, _ in s[::-1])+"Z", f if W[j][4] > 0 else f2, f'stroke="{f if W[j][4] > 0 else f2}" stroke-width="5" stroke-linejoin="round"'); i = j if j > i else i+1
    return o
def faust(haut=1, aermel=(BLAU, BLAU_D), spiegel=1, arm=300):
    """Faust, die etwas Senkrechtes hält: Mitte (0, 0), Arm nach unten; der Gegenstand kommt vorher, die Finger liegen davor"""
    h, d = HAUT[haut]
    return g(rect(-30, 20, 60, arm, h, 18) + pfad("M-40 -36C-20 -48 30 -46 40 -30V30C40 48 20 54 0 54C-24 54 -42 44 -42 20Z", h) + pfad("M22 -44C34 -42 40 -38 40 -30V30C40 48 20 54 0 54C22 40 28 0 22 -44Z", d)
        + "".join(linie(f"M-30 {-28+i*19}H{14-i*2}", d, 19) + linie(f"M-30 {-30+i*19}H{12-i*2}", h, 16.5) for i in range(4)) + rect(-42, 70, 84, arm, aermel[0], 16) + rect(8, 70, 34, arm, aermel[1], 14) + rect(-46, 66, 92, 20, aermel[1], 9), 0, 0, spiegel)

@bild("lieder-welt", (212, 0, 540, 540))
def lieder_welt():
    o = rect(0, 0, B, H, "#F6C05A") + rect(0, 0, 236, H, "#EE8E62") + rect(724, 0, 236, H, "#7CC5B8") + rect(480, 0, 244, H, "#F2A9BE") + "".join(rect(x, 0, 8, H, "#1B2440", 0, 'opacity=".12"') for x in (228, 472, 716)) + "".join(rect(x, y, 34, 9, "#FFFFFF", 4, 'opacity=".28"') for x, y in ((250, 30), (440, 262), (500, 250), (660, 520), (30, 260), (180, 524), (748, 262), (900, 16), (262, 520), (690, 24)))
    R = [(0, 3, "schwarz", "locken", (TUERKIS, TUERKIS_D)), (1, 1, "schwarz", "bob", (ROT, ROT_D)), (2, 2, "braun", "kopftuch", (BLAU, BLAU_D)), (3, 0, "rot", "kurz", (GRUEN, GRUEN_D)), (4, 1, "grau", "dutt", (LILA, LILA_D)), (5, 4, "schwarz", "zoepfe", (GELB, GELB_D)), (6, 0, "blond", "lang", (NACHT, NACHT_D)), (7, 2, "schwarz", "kurz", (ORANGE, ORANGE_D))]
    la = (ROT, TUERKIS, BLAU, GRUEN, LILA, ROT, ORANGE, BLAU)
    for i, ha, hr, fr, kl in R:
        X, Y = 118+(i % 4)*242, 30+(i//4)*258; wi = rect(X-62, Y, 124, 186, "#000", 8)
        o += rect(X-70, Y-8, 140, 202, "#FFFDF6", 10) + wi.replace("#000", "#3A2C55") + schein(X, Y+110, 100, "#FFE9A8", .8).replace("<circle", '<circle') if 0 else rect(X-70, Y-8, 140, 202, "#FFFDF6", 10) + wi.replace("#000", "#FFE3A0") + in_form(wi, rect(X-62, Y, 124, 30, "#E9B45E", 0, 'opacity=".5"') + mensch(X, Y+190, .92, ha, hr, fr, kl, None, "offen", (.4, -.4, .4, -.4)[i % 4], kind=(i != 4), neig=(4, -5, 3, -4)[i % 4], tuch=(ROT, ROT_D)))
        for s in (-1, 1): o += rect(X+s*92-22, Y-6, 44, 196, la[i], 4) + rect(X+s*92+6, Y-6, 16, 196, "#1B2440", 3, 'opacity=".16"') + "".join(rect(X+s*92-15, Y+10+q*22, 30, 7, "#FFFFFF", 3, 'opacity=".35"') for q in range(8))
        o += rect(X-80, Y+184, 160, 16, "#FFFDF6", 5) + rect(X-80, Y+194, 160, 6, "#D9CFC0", 3)
        if i in (1, 6, 4): o += rect(X-60, Y+176, 120, 24, BRAUN, 5) + rect(X-60, Y+190, 120, 10, BRAUN_D, 4) + "".join(kreis(X-50+q*20, Y+170-(q % 2)*7, 11, (ROT, "#F7A9C4", CREME)[q % 3]) + kreis(X-50+q*20, Y+170-(q % 2)*7, 4, GELB) for q in range(6))
    # Töne ziehen von Fenster zu Fenster
    o += "".join(g(note(0, 0, s, f, a), x, y, 1, w) for x, y, s, f, a, w in ((232, 98, .82, "#FFFDF6", "achtel", -8), (468, 74, .82, NACHT, "paar", 6), (716, 110, .82, "#FFFDF6", "viertel", 8), (476, 360, .82, "#FFFDF6", "achtel", 10), (226, 352, .82, NACHT, "paar", -6), (712, 372, .82, NACHT, "achtel", -6)))
    # Katze lauscht auf dem Fensterbrett
    ka = pfad("M-24 0C-28 -30 -14 -46 2 -46C20 -46 28 -28 24 0Z", "#3B3440") + kreis(2, -56, 17, "#3B3440") + pfad("M-13 -60L-12 -82L0 -70ZM17 -60L16 -82L4 -70Z", "#3B3440") + linie("M22 -4C40 -2 46 14 38 30", "#3B3440", 7) + kreis(-4, -57, 2.5, GELB) + kreis(8, -57, 2.5, GELB)
    return o + g(ka, 664, 218, .86) + licht(120, -100, a=.22)

@bild("kanon", (330, 0, 560, 540))
def kanon():
    d, v = verlauf([(0, "#F9C46B", 1), (1, "#FDEBC0", 1)]); o = d + rect(0, 0, B, 200, v) + sonne(180, 92, 48) + wolke(420, 60, .8) + wolke(860, 80, .9) + pfad("M0 178C140 130 260 168 380 150S640 176 780 142S920 160 960 150V220H0Z", "#A9C48A")
    d2, v2 = verlauf([(0, "#7CC5CC", 1), (1, "#2F8CA0", 1)]); o += d2 + rect(0, 172, B, 370, v2)
    ku = lambda x: -46*sin((x)/960*2*pi*2.1)*(1) ; farb = ((ROT, ROT_D), (GELB, GELB_D), (LILA, LILA_D))
    leute = ((3, "schwarz", "locken", (GELB, GELB_D)), (1, "braun", "zoepfe", (TUERKIS, TUERKIS_D)), (0, "blond", "kurz", (ROT, ROT_D)))
    for i in range(3):
        y0 = 226+i*116; kopf = 800-i*190; start = 330-i*190  # jede Stimme setzt später ein, die Linie ist dieselbe
        P = [(x, y0+ku(x-start+30)) for x in range(start if start > 0 else -20, kopf+1, 10)]; li = "M"+"L".join(f"{x} {y:.0f}" for x, y in P)
        o += g(linie(li, "#1F6A7E", 17, 'opacity=".3"'), 0, 12) + linie(li, "#FFFDF6", 18) + linie(li, farb[i][0], 10)
        if start > 0: o += kreis(P[0][0], P[0][1], 15, "#FFFDF6") + kreis(P[0][0], P[0][1], 9, farb[i][0])
        x, y = kopf, P[-1][1]; w = 57.3*math.atan((ku(kopf-start+34)-ku(kopf-start+26))/8)*.6
        h, hr, fr, kl = leute[i]
        bo = g(mensch(0, 0, .74, h, hr, fr, kl, ((-90, -44, -118, 6), (90, -44, 118, 6)), "offen", .5), 0, -28) + pfad("M-104 -36H112C100 4 80 22 56 24H-62C-86 22 -100 0 -104 -36Z", farb[i][0]) + pfad("M-90 0C-40 6 50 6 98 -4C86 14 74 23 56 24H-62C-76 22 -84 14 -90 0Z", farb[i][1]) + rect(-110, -42, 228, 13, CREME, 6)
        o += ell(x, y+30, 124, 14, "#1F6A7E", 0, 'opacity=".35"') + g(bo, x+20, y+4, 1, w) + linie(f"M{x-92} {y+36}q18 -10 36 0t36 0t36 0t36 0t36 0", "#BFE6E4", 6)
    # Entenfamilie macht es nach
    en = lambda s, f, d_: pfad("M-26 0C-30 -14 -10 -12 0 -12C6 -30 26 -30 26 -16C28 -4 14 8 -4 8C-16 8 -24 6 -26 0Z", f) + pfad("M-22 0C-10 4 6 2 14 -6C10 6 2 8 -4 8C-16 8 -20 6 -22 0Z", d_) + pfad("M25 -18L38 -15L26 -11Z", ORANGE) + kreis(18, -19, 2.4, NACHT_D)
    return o + g(en(1, "#8A6A4A", "#6A4E34"), 210, 506, 1.2) + "".join(g(en(1, "#FBD25C", GELB_D), x, 510, .8) for x in (146, 96, 46)) + linie("M20 526h220", "#BFE6E4", 4)

@bild("sprechverse-rap", (200, 0, 570, 540))
def rap():
    o = rect(0, 0, B, H, "#3C2A63") + "".join(pfad(f"M330 250L{330+cos(a)*900:.0f} {250+sin(a)*900:.0f}L{330+cos(a+.13)*900:.0f} {250+sin(a+.13)*900:.0f}Z", "#4C3879") for a in [i*2*pi/24 for i in range(24)]) + schein(330, 240, 330, "#F7B84A", .65)
    # Lautsprecher als Bühne hinten
    def box(x, y, s): return g(rect(-70, -190, 140, 190, "#211A36", 10) + rect(30, -190, 40, 190, "#17112B", 10) + kreis(-4, -62, 48, "#4A4166") + kreis(-4, -62, 36, "#2E2747") + kreis(-4, -62, 14, "#6F6496") + kreis(-4, -148, 24, "#4A4166") + kreis(-4, -148, 10, "#6F6496"), x, y, s)
    o += box(86, 500, 1.15) + box(96, 284, .92) + rect(0, 496, B, 44, "#2A1D49")
    # Kind mit Mütze, Mikro in der rechten Hand
    o += mensch(330, 484, 1.72, 4, "schwarz", "muetze", (GELB, GELB_D), ((-104, -64, -128, -136), (84, -52, 40, -84)), "offen", .5, neig=5, tuch=(ROT, ROT_D))
    mi = rect(-13, 26, 26, 116, "#2B2838", 9) + rect(3, 26, 10, 116, "#17112B", 6) + rect(-15, 18, 30, 16, METALL_D, 5) + kreis(0, 0, 27, "#8D99A4") + in_form(kreis(0, 0, 27, "#000"), "".join(linie(f"M{x} -30L{x-30} 30M{x-30} -30L{x} 30", "#6B7884", 2.5) for x in range(-20, 60, 11)) + ell(-10, -11, 11, 7, "#DDE5EA", -30))
    o += g(mi, 382, 306, 1.05, 14) + "".join(linie(f"M{352+i*-2} {342+i*18}H{386-i*2}", HAUT[4][1], 18) + linie(f"M{352+i*-2} {340+i*18}H{384-i*2}", HAUT[4][0], 15) for i in range(3))
    # Kette
    # Silbenpunkte: betont groß, unbetont klein, im Viererschlag
    z = 0; fa = (ROT, GELB, TUERKIS)
    for r, (dy, f, fd) in enumerate(((-108, ROT, ROT_D), (6, GELB, GELB_D), (118, "#4FC0B4", TUERKIS))):
        x = 476
        for q, gr in enumerate((1, 0, 1, 0, 0, 1, 0)):
            ra = 35 if gr else 15; x += ra; k = 1+q*.02; y = 286+dy*(.62+q*.09)-(8 if gr else -4)*(1)
            o += kreis(x+5, y+7, ra, "#17112B", 'opacity=".4"') + kreis(x, y, ra, f) + in_form(kreis(x, y, ra, "#000"), ell(x+ra*.5, y+ra*.55, ra, ra*.85, fd)) + ell(x-ra*.35, y-ra*.4, ra*.26, ra*.17, "#FFFFFF", -35, 'opacity=".7"'); x += ra+13
    return o

@bild("begleiten", (190, 0, 540, 540))
def begleiten():
    o = rect(0, 0, B, H, "#5AA9A6") + pfad("M0 0H560L310 540H0Z", "#67B4B0") + ell(480, 250, 470, 300, "#F3E3BD") + ell(480, 250, 446, 278, "#F9EED2")
    # Klangröhren: lang = tief links, kurz = hoch rechts, übliche Farben
    fa = [("#E23B30", "#B72920"), ("#F2822A", "#CF6413"), ("#F9CE3A", "#DDA41A"), ("#8CC63F", "#6A9E28"), ("#1F8F5A", "#136B41"), ("#6C4AA5", "#4F3282"), ("#D94A94", "#B32F75"), ("#E23B30", "#B72920")]
    la = [1, .89, .79, .75, .667, .594, .53, .5]
    o += rect(104, 116, 752, 24, "#C9B27E", 12) + rect(104, 300 if 0 else 240, 752, 24, "#C9B27E", 12)
    for i, ((f, d), l) in enumerate(zip(fa, la)):
        x, L = 128+i*92, 372*l; w = 58
        o += rect(x+9, 60+13, w, L, "#7B6433", 14, 'opacity=".3"') + rect(x, 60, w, L, f, 12) + rect(x+w*.64, 60, w*.36, L, d, 12) + rect(x+w*.64, 72, 10, L-24, d) + rect(x+9, 80, 9, L-50, "#FFFFFF", 4, 'opacity=".4"') + ell(x+w/2, 66, w/2, 13, d) + ell(x+w/2, 66, w/2-7, 8, "#2B2033", 0, 'opacity=".75"')
    # zwei Kinderhände mit Schlägeln
    def schlag(x, y, w, haut, ae, ko, sp): return g(ell(12, 16, 26, 14, "#7B6433", 0, 'opacity=".35"') + rect(-6, 0, 12, 250, HOLZ_H, 6) + rect(1, 0, 5, 250, HOLZ, 3) + g(faust(haut, ae, sp, 320), 0, 214, .95) + kreis(0, 0, 27, ko[0]) + in_form(kreis(0, 0, 27, "#000"), ell(12, 14, 27, 22, ko[1])) + ell(-9, -10, 8, 5, "#FFFFFF", -30, 'opacity=".55"'), x, y, 1, w)
    for x, y in ((342, 236), (616, 206)): o += "".join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="none" stroke="#FFFDF6" stroke-width="7" opacity="{a}"/>' for r, a in ((48, .95), (72, .6), (96, .3)))
    o += schlag(342, 236, 12, 3, (GELB, GELB_D), (NACHT, NACHT_D), 1) + schlag(616, 206, -16, 0, (ROT, ROT_D), (TUERKIS, TUERKIS_D), -1)
    return o + licht(180, -90, a=.22)

@bild("instrumente-bauen", (90, 0, 600, 540))
def instrumente_bauen():
    o = rect(0, 0, B, H, F2) + kreis(480, 180, 300, F1) + rect(0, 300, B, 240, HOLZ) + rect(0, 300, B, 10, HOLZ_H) + "".join(linie(f"M0 {y}C260 {y-12} 640 {y+14} 960 {y-4}", "#B07338", 4) for y in (360, 430, 500))
    # Flaschenorgel: viel Wasser = kurze Luftsäule
    for i, (f, h) in enumerate(((ROT, .2), (ORANGE, .34), (GELB, .48), (GRUEN, .62), (BLAU, .76))):
        x = 520+i*88; fl = pfad("M-13 -236H13V-176C13 -152 36 -146 36 -116V0Q36 12 24 12H-24Q-36 12 -36 0V-116C-36 -146 -13 -152 -13 -176Z", "#000")
        q = ell(8, 12, 48, 9, BRAUN_D, 0, 'opacity=".35"') + fl.replace("#000", "#DDF0F3") + in_form(fl, rect(-40, 12-150*h, 80, 160*h+10, f) + rect(14, 12-150*h, 40, 170*h, "#1B2440", 0, 'opacity=".16"') + ell(0, 12-150*h, 37, 6, "#FFFFFF", 0, 'opacity=".45"') + rect(-28, -112, 8, 100, "#FFFFFF", 4, 'opacity=".65"')) + rect(-17, -244, 34, 13, "#BFDDE2", 5)
        o += g(q, x, 330, 1)
    # Schachtelgitarre
    sch = pfad("M0 0L330 -74L374 62L44 142Z", "#000"); X, Y = 96, 262
    o += pfad(f"M{X+44} {Y+190}L{X+384} {Y+112}L{X+410} {Y+130}L{X+70} {Y+212}Z", BRAUN_D, 'opacity=".35"') + pfad(f"M{X} {Y}L{X+44} {Y+142}V{Y+192}L{X} {Y+48}Z", "#A83226") + pfad(f"M{X+44} {Y+142}L{X+374} {Y+62}V{Y+112}L{X+44} {Y+192}Z", ROT_D) + g(sch.replace("#000", ROT), X, Y)
    o += g(pfad("M10 6L324 -64L362 58L50 134Z", ROT_H, 'opacity=".45"') + ell(190, 34, 66, 38, "#5A1D17", -13) + ell(196, 40, 58, 31, "#3A110E", -13), X, Y)
    o += g(pfad("M46 -36L78 -44L112 88L82 98Z", GELB) + pfad("M78 -44L88 -40L122 90L112 88Z", GELB_D) + "".join(pfad(f"M{60+i*7.5:.0f} {-6+i*29}l28 -7l4 14l-28 7Z", GELB_D, 'opacity="0"') for i in range(4)), X, Y+26)
    for i, f in enumerate((BLAU, GRUEN, CREME, LILA)): 
        a, b = (9+i*10, 26+i*31), (336+i*10.5, -46+i*30); o += linie(f"M{X+a[0]} {Y+a[1]+6}L{X+b[0]} {Y+b[1]+6}", "#3A110E", 6, 'opacity=".3"') + linie(f"M{X+a[0]} {Y+a[1]-2}L{X+b[0]} {Y+b[1]}", f, 6) + linie(f"M{X+b[0]} {Y+b[1]}v44", f, 6, 'opacity=".9"')
    # ein Finger zupft, das Gummi schwingt
    o += linie("M216 262Q300 226 408 224", BLAU, 4, 'opacity=".45"') + "".join(linie(d_, "#FFFDF6", 6) for d_ in ("M268 196q8 -16 0 -32", "M292 190q12 -24 0 -46", "M316 186q16 -32 0 -62"))
    # Rassel aus Dose mit Erbsen, Kazoo aus Papprolle
    o += schatten(590, 494, 74, 10, BRAUN_D, .4) + rect(530, 392, 106, 100, TUERKIS, 10) + rect(602, 392, 34, 100, TUERKIS_D, 10) + pfad("M530 430l21 -16l21 16l21 -16l21 16l22 -16v22l-22 16l-21 -16l-21 16l-21 -16l-21 16Z", GELB) + ell(583, 392, 53, 15, METALL) + ell(583, 392, 43, 10, "#6B7884") + "".join(ell(x, y, 8, 7, "#8CC63F") + ell(x-2, y-2, 3, 2, "#D8F0A8") for x, y in ((566, 390), (584, 394), (600, 390), (656, 500), (682, 484), (706, 506)))
    ka = rect(-92, -27, 184, 54, "#000", 8); o += g(rect(-86, -14, 190, 54, BRAUN_D, 10, 'opacity=".3"') + ka.replace("#000", "#D6A066") + in_form(ka, rect(-100, 6, 200, 30, "#B47B42") + "".join(linie(f"M{x} -30L{x+26} 30", LILA, 9) for x in range(-90, 100, 34))) + ell(92, 0, 10, 27, "#FFF6DE") + linie("M80 -28V28", ROT, 6) + pfad("M82 -28C104 -40 116 -30 112 -18M82 28C104 40 116 30 112 18", "#FFF6DE"), 822, 436, 1, -14)
    return o + g(linie("M0 0L-10 -90", METALL_D, 13) + linie("M0 0L22 -88", METALL, 13) + "".join(f'<ellipse cx="{x}" cy="38" rx="17" ry="24" fill="none" stroke="{f}" stroke-width="10" transform="rotate({w} {x} 38)"/>' for x, f, w in ((-20, BLAU_D, 16), (18, BLAU, -16))) + kreis(0, 0, 5, NACHT), 78, 482, 1, 58) + licht(200, -90, a=.2)

@bild("musik-erzaehlt", (70, 0, 580, 540))
def musik_erzaehlt():
    d, v = verlauf([(0, "#2C3A7A", 1), (1, "#7C8FD0", 1)]); o = d + rect(0, 0, B, 360, v) + sterne(26, 230, 6) + schein(690, 116, 190, "#FFF0C4", .7) + kreis(690, 116, 52, "#FFE9B0") + kreis(674, 104, 9, "#F3D58C") + kreis(706, 132, 12, "#F3D58C")
    o += pfad("M0 340C160 270 280 320 420 300S760 320 960 276V380H0Z", "#33508C") + "".join(tanne(x, y, s, "#2B4A78", "#223C66") for x, y, s in ((700, 336, .8), (756, 340, 1), (880, 334, 1.1), (936, 340, .8), (60, 340, 1), (130, 334, .7)))
    d2, v2 = verlauf([(0, "#5A79BE", 1), (1, "#2E468C", 1)]); o += d2 + rect(0, 330, B, 210, v2) + "".join(linie(f"M{x} {y}h{l}", "#FFE9B0", 5, 'opacity=".7"') for x, y, l in ((650, 352, 80), (670, 372, 46), (640, 512, 90), (846, 470, 80), (590, 392, 40)))
    # Schwan
    sw = pfad("M-104 6C-120 -44 -70 -76 -30 -56C-6 -84 40 -80 60 -40C70 -20 84 -26 84 -48C84 -80 54 -92 56 -126C58 -158 104 -160 112 -130L108 -112C96 -130 84 -126 86 -112C90 -92 116 -76 112 -30C108 22 56 40 -10 38C-60 38 -94 28 -104 6Z", "#000")
    o += ell(792, 470, 130, 14, "#22356F", 0, 'opacity=".45"') + g(sw.replace("#000", "#FFFFFF") + in_form(sw, pfad("M-120 0C-60 30 60 20 120 -50V60H-120Z", "#D5DEF2") + linie("M-84 -14C-50 0 -10 -4 24 -36M-60 10C-20 20 24 8 50 -22", "#BCC9E8", 6)) + pfad("M108 -134L140 -118L108 -114Z", ORANGE) + pfad("M100 -142L116 -134L106 -122Z", NACHT_D) + kreis(94, -136, 4, NACHT_D), 780, 430, .98)
    # Bühne vorn: Holzsteg
    o += pfad("M0 436H560L610 540H0Z", "#B9743C") + pfad("M0 436H560L566 448H0Z", "#E3A764") + "".join(linie(f"M{x} 448L{x-10+(x-280)*.16:.0f} 540", "#97562A", 4) for x in range(40, 560, 84))
    # Kontrabass
    ko = pfad("M0 -210C-34 -200 -66 -176 -70 -130C-72 -104 -52 -92 -52 -72C-52 -48 -92 -40 -92 24C-92 76 -50 96 0 96C50 96 92 76 92 24C92 -40 52 -48 52 -72C52 -92 72 -104 70 -130C66 -176 34 -200 0 -210Z", "#000")
    ba = rect(-11, -392, 22, 200, BRAUN_D, 5) + ko.replace("#000", "#B9552A") + in_form(ko, pfad("M24 -220C60 -160 0 -80 44 -40C80 0 60 70 10 100H110V-220Z", "#97401D") + linie("M-52 -140C-46 -168 -30 -180 -16 -186M-74 10C-72 -10 -62 -24 -50 -30", "#D9774A", 8)) + "".join(linie(f"M{s*36} -40C{s*24} -44 {s*24} -26 {s*32} -14S{s*42} 14 {s*28} 12", "#3A160A", 6) for s in (-1, 1)) + pfad("M-13 -380H13L17 -60H-17Z", "#2B1A18") + pfad("M-26 8L-20 -6H20L26 8Z", HOLZ_H) + pfad("M-14 78L-9 34H9L14 78Z", "#2B1A18") + "".join(linie(f"M{x*.8} -404L{x} 40", "#E9DCC0", 2) for x in (-9, -3, 3, 9)) + linie("M0 96V124", METALL_D, 6) + pfad("M-12 -388C-20 -420 -14 -440 6 -440C24 -440 22 -416 8 -418L12 -388Z", BRAUN_D) + "".join(rect(s*12-(16 if s < 0 else 0), y, 16, 8, GELB_D, 3) for s in (-1, 1) for y in (-414, -398))
    o += schatten(450, 510, 90, 11, "#4A230E", .45) + g(ba, 470, 392, .93, 11)
    # Elefant tanzt auf zwei Beinen, ein Fuß in der Luft
    E, ED, EH = "#9DA9C4", "#7C89A8", "#C3CCE0"
    o += schatten(250, 516, 120, 13, "#4A230E", .45)
    e = linie("M86 40C120 30 128 0 118 -22", ED, 9) + ell(119, -26, 8, 11, NACHT, 20)
    e += linie("M58 60L112 96", ED, 58) + ell(130, 104, 20, 30, ED, -56) + linie("M-28 70L-22 150", E, 66) + rect(-58, 140, 72, 22, E, 9) + "".join(ell(-46+i*24, 156, 9, 6, CREME) for i in range(3))
    k = pfad("M-90 30C-100 -60 -50 -100 0 -100C56 -100 104 -50 96 30C90 84 50 104 0 104C-50 104 -86 84 -90 30Z", "#000"); e += k.replace("#000", E) + in_form(k, pfad("M40 -110C90 -40 70 60 0 110H120V-110Z", ED))
    e += linie("M-70 -46C-120 -60 -146 -90 -150 -126", E, 42) + linie("M78 -50C120 -74 128 -100 122 -134", ED, 42) + "".join(ell(x, y, 7, 5, CREME, w) for x, y, w in ((-166, -138, -10), (-150, -146, 0), (-134, -140, 10), (108, -148, -10), (124, -154, 0), (138, -146, 10)))
    # Tutu
    e += "".join(ell(-100+i*25, 50+(9-abs(i-4)*2), 24, 30, (F2, "#F7A9C4")[i % 2], (i-4)*-9) for i in range(9)) + pfad("M-94 28C-40 48 40 48 98 28V44C40 64 -40 64 -92 44Z", "#D8719F")
    # Kopf mit Rüssel nach oben
    e += pfad("M-46 -190C-120 -230 -150 -160 -128 -110C-110 -76 -60 -90 -44 -120Z", E) + pfad("M-54 -180C-104 -204 -122 -156 -108 -122C-96 -100 -64 -108 -54 -128Z", "#E9B5BE") + pfad("M56 -190C126 -226 152 -156 130 -110C112 -80 66 -92 52 -120Z", ED) + pfad("M64 -178C106 -198 124 -154 110 -122C98 -102 70 -110 62 -128Z", "#CF97A6")
    kk = pfad("M-60 -160C-60 -214 66 -214 66 -160C66 -120 44 -92 4 -92C-38 -92 -60 -120 -60 -160Z", "#000"); e += kk.replace("#000", E) + in_form(kk, pfad("M34 -220C60 -160 50 -110 10 -80H90V-220Z", ED))
    e += linie("M4 -140C2 -84 -8 -44 22 -24C50 -8 72 -32 58 -54", ED, 32) + linie("M4 -140C0 -84 -10 -46 20 -27C48 -12 68 -34 56 -54", EH, 25) + linie("M-8 -112H10M-9 -90H8M-6 -66L10 -70M6 -40L18 -52M32 -22L36 -36", E, 4) + pfad("M-26 -112C-34 -96 -30 -86 -18 -84C-14 -94 -14 -104 -14 -110Z", "#FFFDF6") + linie("M-34 -154Q-24 -166 -14 -154M26 -154Q36 -166 46 -154", NACHT_D, 5) + ell(-40, -134, 10, 7, "#E9707A", 0, 'opacity=".45"')
    e += "".join(blatt(0, -204, 26, 9, w, ROT if w % 40 else F2, None) for w in (-150, -120, -90, -60, -30)) + kreis(2, -206, 8, GELB)
    return o + g(e, 262, 350, .94, -7) + g(note(0, 0, .8, "#FFE9B0", "achtel"), 560, 150, 1, 8) + g(note(0, 0, .8, "#FFE9B0", "paar"), 610, 250, .9, -6)

@bild("band-welt", (110, 0, 600, 540))
def band():
    d, v = verlauf([(0, "#2B1C4E", 1), (1, "#7A3F86", 1)]); o = d + rect(0, 0, B, H, v)
    for x, f, w in ((130, "#F7B84A", 16), (380, "#F2799F", 5), (590, "#5FC9C0", -5), (840, "#F7B84A", -16)): 
        d_, v_ = verlauf([(0, f, .6), (1, f, 0)]); o += d_ + g(pfad("M-16 0H16L120 500H-120Z", v_), x, 16, 1, w) + g(rect(-20, -20, 40, 40, "#17112B", 8) + ell(0, 22, 20, 7, "#FFF6D8"), x, 10, 1, w)
    o += pfad("M0 400H960V540H0Z", "#4A2A5E") + rect(0, 400, B, 8, "#8A5A9C") + ell(480, 440, 380, 60, "#5D3873")
    ch = lambda dx: linie(dx, "#5D6975", 9) + linie(dx, METALL_D, 4)
    # Schlagzeug
    o += ch("M286 416L330 160M664 416L640 150M250 420L330 300M700 420L640 300")
    bk = lambda x, y, a, w: ell(x+4, y+7, a, a*.2, "#8E5A08", w) + ell(x, y, a, a*.2, GELB, w) + ell(x-a*.2, y-2, a*.5, a*.07, "#FFE9A8", w) + kreis(x, y-5, 7, GELB_D)
    o += bk(326, 156, 100, -10) + bk(642, 146, 108, 9)
    tom = lambda x, y, a, h, w: g(rect(-a, 0, 2*a, h, ROT, 6) + rect(a*.4, 0, a*.6, h, ROT_D, 6) + ell(0, h, a, a*.24, ROT_D) + rect(-a-3, -4, 2*a+6, 13, METALL_D, 5) + ell(0, -1, a+3, a*.27, METALL) + ell(0, -2, a-5, a*.21, "#FFFDF6") + "".join(rect(q*a*.62-3, 10, 6, h*.5, METALL, 3) for q in (-1, 0, 1)), x, y, 1, w)
    o += tom(410, 214, 60, 70, -8) + tom(552, 212, 66, 76, 8) + ch("M640 330L612 440M700 330L726 440") + tom(674, 318, 78, 96, 0) + ch("M300 350L262 440M300 350L336 440") + tom(296, 326, 66, 40, 0)
    o += kreis(480, 372, 104, ROT_D) + kreis(480, 372, 98, METALL) + kreis(480, 372, 86, "#FFFDF6") + in_form(kreis(480, 372, 86, "#000"), pfad("M510 280C560 340 540 420 470 460H580V280Z", "#E6DCEC") + pfad("M480 326L494 356L526 360L502 382L508 414L480 398L452 414L458 382L434 360L466 356Z", GELB)) + "".join(rect(-8, -112, 16, 18, METALL_D, 3, f'transform="translate(480 372) rotate({w})"') for w in range(0, 360, 45)) + ch("M392 426L370 474M568 426L590 474")
    # E-Gitarre am Ständer
    gi = pfad("M-60 30C-96 -6 -84 -58 -52 -74C-40 -96 -30 -104 -22 -78H22C28 -100 52 -110 58 -84C64 -60 48 -44 56 -14C84 20 74 84 10 90C-30 94 -52 70 -60 30Z", "#000")
    q = rect(-10, -300, 20, 270, HOLZ_H) + rect(3, -300, 7, 270, HOLZ) + "".join(rect(-10, y, 20, 2.5, "#8D99A4") for y in range(-286, -70, 17)) + pfad("M-12 -298L-18 -366C-4 -384 22 -372 18 -356L12 -298Z", TUERKIS_D) + "".join(kreis(-20, -312-i*10, 4.5, METALL) for i in range(6)) + gi.replace("#000", TUERKIS) + in_form(gi, pfad("M24 -120C50 -50 20 20 40 100H120V-120Z", TUERKIS_D)) + pfad("M-30 -52H28C36 -20 34 20 14 44C-14 50 -34 20 -30 -52Z", "#FFFDF6") + "".join(rect(-19, y, 38, 11, "#2B2838", 4) for y in (-40, -8, 22)) + rect(-22, 48, 44, 12, METALL_D, 3) + "".join(linie(f"M{-6+i*2.4:.1f} -300V52", "#5D6975", 1) for i in range(6)) + kreis(38, 44, 7, "#FFFDF6") + kreis(28, 64, 7, "#FFFDF6")
    o += schatten(812, 510, 80, 10, "#1D0F2E", .5) + ch("M812 440L770 508M812 440L856 508") + g(q, 812, 398, 1.08, 9)
    # Djembé vorn links
    X, Y = 150, 312; o += schatten(X+10, 516, 80, 11, "#1D0F2E", .5)
    dj = pfad("M-86 0C-84 70 -40 100 -30 124C-34 160 -52 190 -56 202H56C52 190 34 160 30 124C40 100 84 70 86 0Z", "#000"); o += g(dj.replace("#000", "#A9622F") + in_form(dj, pfad("M30 -10C40 80 0 120 10 210H100V-10Z", "#7E431C") + rect(-60, 180, 130, 9, GELB_D) + rect(-60, 158, 130, 6, GELB_D)) + linie("M-82 14"+"".join(f"L{-70+i*18} {66 if i % 2 == 0 else 14}" for i in range(9)), CREME, 4) + linie("M-86 12Q0 40 86 12", "#6B3414", 10) + linie("M-72 60Q0 84 72 60", "#6B3414", 7) + ell(0, 0, 88, 25, "#6B3414") + ell(0, -4, 84, 22, "#F6E6CC") + ell(-14, -7, 46, 10, "#FFF8EA"), X, Y)
    # Maracas daneben
    ma = lambda f, d_: rect(-6, 20, 12, 84, HOLZ, 6) + ell(0, 0, 25, 33, f) + in_form(ell(0, 0, 25, 33, "#000"), rect(8, -40, 30, 80, d_) + rect(-30, -5, 60, 9, CREME)) + ell(-9, -14, 5, 8, "#FFF", 20, 'opacity=".5"')
    return o + g(ma(GRUEN, GRUEN_D), 262, 492, .86, 72) + g(ma(ORANGE, ORANGE_D), 300, 508, .86, 100)

@bild("formen", (392, 0, 540, 540))
def formen():
    d, v = verlauf([(0, "#F9CF7A", 1), (1, "#FDF0CF", 1)]); o = d + rect(0, 0, B, H, v) + sonne(300, 100, 46) + wolke(600, 84, 1) + wolke(860, 128, .8) + huegel(330, "#E9BC5E", 40, .4) + huegel(382, "#A9C46A", 30, 2.4) + huegel(430, "#86AE50", 10, .9)
    o += tanne(470, 340, .7) + tanne(520, 346, .9) + tanne(776, 350, .8) + laubbaum(890, 366, .7)
    # Gleis
    o += rect(0, 470, B, 70, "#C8A468") + koerner(["#B08C52", "#DEBF87"], 70, 0, 960, 480, 536, 3, (4, 8)) + "".join(rect(x, 462, 30, 14, BRAUN, 3) for x in range(-10, 960, 48)) + rect(0, 456, B, 8, "#5D6975") + rect(0, 456, B, 3, METALL)
    rad = lambda x, y, r: kreis(x, y, r, "#2B2838") + kreis(x, y, r*.68, METALL_D) + kreis(x, y, r*.24, "#2B2838") + "".join(linie(f"M{x} {y}L{x+cos(a)*r*.6:.1f} {y+sin(a)*r*.6:.1f}", "#2B2838", 3) for a in [i*pi/3 for i in range(6)])
    # Lok fährt nach links
    o += linie("M364 420H400", "#2B2838", 10) + rect(200, 332, 150, 84, NACHT, 16) + rect(200, 384, 150, 32, NACHT_D, 10) + rect(300, 256, 72, 164, NACHT, 6) + rect(348, 256, 24, 164, NACHT_D, 6) + rect(290, 246, 92, 16, ROT, 6) + rect(312, 278, 34, 40, "#CFEAF3", 4) + pfad("M224 334V282H216L210 266H258L252 282H246V334Z", ROT) + pfad("M240 334V282H246L252 266H258L252 282H246V334Z", ROT_D) + rect(270, 316, 22, 20, GELB, 6) + rect(192, 340, 12, 68, METALL_D, 5) + kreis(196, 356, 13, GELB) + pfad("M196 416H372V432H176Z", ROT) + pfad("M200 432L164 456H214Z", METALL_D) + rad(232, 434, 23) + rad(286, 434, 23) + rad(342, 434, 23) + linie("M232 440H342", METALL, 6)
    o += "".join(kreis(x, y, r, "#FFFFFF", f'opacity="{a}"') for x, y, r, a in ((244, 236, 18, .95), (278, 206, 25, .85), (328, 184, 31, .7), (392, 170, 36, .5)))
    fa = {"r": (ROT, ROT_D, ROT_H), "b": (BLAU, BLAU_D, BLAU_H), "g": (GELB, GELB_D, "#FFE28A")}
    def tier(a):
        if a == "r": return ell(0, 0, 25, 27, "#B9835A") + in_form(ell(0, 0, 25, 27, "#000"), rect(9, -40, 30, 80, "#99683F")) + kreis(-19, -23, 10, "#B9835A") + kreis(19, -23, 10, "#99683F") + ell(0, 9, 12, 9, CREME) + ell(0, 5, 5, 4, NACHT_D) + kreis(-9, -4, 3.2, NACHT_D) + kreis(9, -4, 3.2, NACHT_D)
        if a == "b": return ell(-26, -4, 15, 19, "#AEB9D0") + ell(26, -4, 15, 19, "#8D99B6") + ell(0, 0, 23, 26, "#AEB9D0") + linie("M0 4C0 24 -14 28 -18 16", "#8D99B6", 11) + kreis(-9, -6, 3.2, NACHT_D) + kreis(9, -6, 3.2, NACHT_D)
        return linie("M0 40V6", "#F6D27A", 20) + ell(-4, -4, 20, 15, "#F6D27A", 12) + ell(-16, 0, 9, 8, "#E0A53A") + linie("M2 -16V-32M12 -14V-30", "#B9742C", 5) + kreis(-2, -9, 3.2, NACHT_D) + ell(4, 24, 5, 6, "#B9742C") + ell(8, 4, 4, 4, "#B9742C")
    for i, a in enumerate("rbrgr"):
        f, d_, hl = fa[a]; x = 398+i*108
        o += linie(f"M{x-10} 420H{x+6}", "#2B2838", 9) + rad(x+26, 438, 19) + rad(x+76, 438, 19) + rect(x, 306, 100, 122, f, 9) + rect(x+72, 306, 28, 122, d_, 9) + rect(x+72, 316, 12, 102, d_) + rect(x-5, 296, 110, 16, hl, 7) + rect(x+13, 324, 74, 62, "#FFF6DE", 8) + in_form(rect(x+13, 324, 74, 62, "#000", 8), g(tier(a), x+50, 362, .92)) + rect(x+8, 402, 84, 7, hl, 3)
    return o + "".join(blume(x, 540, h_, .6, f) for x, h_, f in ((60, 70, ROT), (120, 90, CREME), (930, 80, ROT)))

@bild("musik-bewegung", (205, 0, 550, 540))
def musik_bewegung():
    o = rect(0, 0, B, H, F1) + ell(480, 210, 420, 250, "#FFF6DF") + rect(0, 420, B, 120, "#D9A15C") + rect(0, 416, B, 10, "#FFFDF6") + "".join(linie(f"M{x} 426L{(x-480)*1.5+480:.0f} 540", "#C98F4A", 4) for x in range(0, 1000, 110))
    # Tücher hinter den Kindern
    o += tuchband([(136, 216), (86, 120), (190, 40), (330, 78), (450, 96), (520, 34)], ROT, ROT_D, 36, 2.1) + tuchband([(824, 208), (896, 120), (800, 44), (680, 76), (590, 90), (548, 140)], BLAU, BLAU_D, 36, 2.1)
    o += schatten(226, 512, 90, 11, BRAUN_D, .3) + mensch(226, 350, 1.0, 1, "schwarz", "bob", (GRUEN, GRUEN_D), ((-92, -80, -90, -134), (84, -40, 78, 26)), "lacht", .4, hose=(NACHT, NACHT_D), neig=8)
    o += schatten(736, 512, 90, 11, BRAUN_D, .3) + mensch(736, 350, 1.0, 0, "blond", "kurz", (ORANGE, ORANGE_D), ((-84, -40, -78, 26), (92, -80, 88, -142)), "lacht", -.4, hose=(TUERKIS, TUERKIS_D), neig=-6)
    # Kind im Rollstuhl in der Mitte
    X = 482; o += schatten(X, 516, 150, 13, BRAUN_D, .35)
    ro = lambda s: ell(s*84, 78, 23, 82, "#2B2838") + ell(s*84-s*3, 78, 16, 72, METALL_D) + ell(s*84-s*3, 78, 12, 66, "#FBE6B8") + "".join(linie(f"M{s*81} 78L{s*81+cos(a)*13:.0f} {78+sin(a)*68:.0f}", "#8D99A4", 3) for a in [i*pi/4 for i in range(8)]) + ell(s*81, 78, 5, 9, "#2B2838")
    st = rect(-66, -58, 132, 90, LILA, 16) + rect(30, -58, 36, 90, LILA_D, 14)
    be = rect(-60, 32, 120, 26, LILA_D, 8) + linie("M-26 24V92", BLAU, 38) + linie("M26 24V92", BLAU_D, 38) + linie("M-30 112H30", "#5D6975", 10) + rect(-52, 90, 44, 24, ROT, 10) + rect(8, 90, 44, 24, ROT_D, 10) + kreis(-40, 136, 12, "#2B2838") + kreis(40, 136, 12, "#2B2838")
    o += g(ro(-1) + ro(1) + st, X, 356, 1) + mensch(X, 372, 1.1, 3, "schwarz", "zoepfe", (GELB, GELB_D), ((-92, -80, -116, -142), (92, -80, 116, -142)), "lacht", 0).replace("</g></g>", "</g></g>", 1) + g(pfad("M-60 10H60V44H-60Z", BLAU) + pfad("M0 10H60V44H0Z", BLAU_D) + be, X, 380)
    # Tuch des mittleren Kindes schwingt vorn
    o += tuchband([(354, 214), (330, 330), (226, 372), (130, 320), (60, 350), (24, 440)], TUERKIS, "#7CC5C2", 34, 2.3) + kreis(354, 216, 17, HAUT[3][0]) + tuchband([(610, 214), (636, 330), (740, 376), (834, 322), (900, 346), (938, 436)], "#D8719F", "#F3BBD6", 34, 2.3) + kreis(610, 216, 17, HAUT[3][1])
    return o + kreis(136, 216, 16, HAUT[1][0]) + kreis(824, 208, 16, HAUT[0][1]) + licht(220, -90, a=.25)

@bild("taenze", (210, 0, 540, 540))
def taenze():
    # von oben: Platz mit Pflasterkreisen, Abendsonne von links oben
    X, Y = 480, 262; o = rect(0, 0, B, H, "#EBC27C") + "".join(f'<circle cx="{X}" cy="{Y}" r="{r}" fill="none" stroke="{f}" stroke-width="{w}"/>' for r, f, w in ((520, "#E3B569", 40), (440, "#F2D092", 34), (366, "#E3B569", 34), (292, "#F2D092", 34), (100, "#E3B569", 26))) + kreis(X, Y, 58, "#F7DDA8") + "".join(pfad(f"M{X} {Y}L{X+cos(a)*56:.0f} {Y+sin(a)*56:.0f}L{X+cos(a+pi/8)*24:.0f} {Y+sin(a+pi/8)*24:.0f}Z", "#D98C4A") for a in [i*pi/4 for i in range(8)])
    ki = [(3, "schwarz", ROT, ROT_D, 0), (0, "blond", TUERKIS, TUERKIS_D, 1), (1, "braun", GELB, GELB_D, 2), (4, "schwarz", LILA, LILA_D, 3), (2, "schwarz", GRUEN, GRUEN_D, 4), (0, "rot", BLAU, BLAU_D, 1), (1, "schwarz", ORANGE, ORANGE_D, 0), (3, "braun", "#D8719F", "#A84A78", 2), (2, "braun", NACHT, NACHT_D, 5)]
    n, R = len(ki), 186; W = [-pi/2+i*2*pi/n+.12 for i in range(n)]; P = [(X+cos(a)*R, Y+sin(a)*R) for a in W]
    # lange Schatten nach rechts unten
    sh = ""
    for a, (x, y) in zip(W, P): sh += linie(f"M{x:.0f} {y:.0f}L{x+104:.0f} {y+72:.0f}", "#8A5A24", 50) + kreis(x+126, y+88, 27, "#8A5A24")
    for i in range(n): (x, y), (u, w) = P[i], P[(i+1) % n]; sh += linie(f"M{x+84:.0f} {y+58:.0f}L{u+84:.0f} {w+58:.0f}", "#8A5A24", 13)
    o += f'<g opacity=".28">{sh}</g>'
    # Arme und Hände, dann Körper
    for i in range(n):
        (x, y), (u, w) = P[i], P[(i+1) % n]; mx, my = (x+u)/2+cos((W[i]+W[(i+1) % n]+(2*pi if i == n-1 else 0))/2)*10, (y+w)/2+sin((W[i]+W[(i+1) % n]+(2*pi if i == n-1 else 0))/2)*10
        o += linie(f"M{x:.0f} {y:.0f}L{mx:.0f} {my:.0f}", ki[i][2], 25) + linie(f"M{u:.0f} {w:.0f}L{mx:.0f} {my:.0f}", ki[(i+1) % n][2], 25) + linie(f"M{x+(mx-x)*.8:.0f} {y+(my-y)*.8:.0f}L{mx:.0f} {my:.0f}", HAUT[ki[i][0]][0], 17) + linie(f"M{u+(mx-u)*.8:.0f} {w+(my-w)*.8:.0f}L{mx:.0f} {my:.0f}", HAUT[ki[(i+1) % n][0]][0], 17) + kreis(mx, my, 12, HAUT[ki[i][0]][0])
    for a, (x, y), (ha, hr, f, fd, fr) in zip(W, P, ki):
        k, kd = HAAR[hr]; sr = a*57.3+90
        q = "".join(ell(s*17, (30 if s*(1 if ha % 2 else -1) > 0 else -28), 12, 20, NACHT_D, s*8) for s in (-1, 1)) + ell(0, 0, 52, 30, f) + in_form(ell(0, 0, 52, 30, "#000"), rect(12, -40, 50, 80, fd)) 
        ko = ell(0, 26, 9, 7, HAUT[ha][1]) + kreis(0, 0, 30, k) + in_form(kreis(0, 0, 30, "#000"), rect(9, -40, 40, 80, kd))
        if fr == 1: ko = pfad("M-26 -8C-34 -50 34 -50 26 -8Z", kd) + ko
        if fr == 2: ko = ell(-34, -14, 11, 22, kd, 30) + ell(34, -14, 11, 22, kd, -30) + ko + linie("M0 -28V26", kd, 3)
        if fr == 3: ko = "".join(kreis(cos(t)*24, sin(t)*24, 14, k) for t in [j*pi/5 for j in range(10)]) + ko
        if fr == 4: ko = ell(0, 26, 9, 7, HAUT[ha][1]) + kreis(0, 0, 32, ROT) + in_form(kreis(0, 0, 32, "#000"), rect(9, -40, 40, 80, ROT_D)) + pfad("M-12 -28H12L6 -48H-6Z", ROT_D)
        if fr == 5: ko += kreis(0, -20, 15, k)
        o += g(q + ko, x, y, 1, sr)
    # Lampions am Rand, Musik in der Ecke: Akkordeon auf einem Hocker von oben
    o += linie("M-10 60C100 20 180 40 250 -10M710 -10C800 60 880 40 970 80", "#8A5A24", 4) + "".join(kreis(x+30, y+24, 20, "#8A5A24", 'opacity=".22"') + kreis(x, y, 20, f) + kreis(x-6, y-7, 6, "#FFF", 'opacity=".5"') + kreis(x, y, 6, d_) for x, y, f, d_ in ((44, 42, ROT, ROT_D), (120, 30, GELB, GELB_D), (196, 24, TUERKIS, TUERKIS_D), (770, 30, GELB, GELB_D), (846, 50, ROT, ROT_D), (924, 62, BLAU, BLAU_D)))
    return o

def schluessel(x, y, a, f, e=""):
    """Violinschlüssel: (x, y) = Kringel auf der g-Linie, a = Linienabstand"""
    P = [(.02, .5), (-.42, .3), (-.42, -.38), (.12, -.78), (.82, -.42), (.98, .35), (.4, 1.0), (-.55, .98), (-1.28, .28), (-1.2, -.85), (-.5, -1.85), (.35, -2.8), (.72, -3.9), (.4, -4.85), (-.08, -4.35), (-.12, -3.1), (.12, -1.4), (.45, .8), (.56, 1.95), (.2, 2.62), (-.4, 2.5)]
    W = [.1, .15, .2, .25, .27, .25, .22, .24, .28, .28, .25, .22, .25, .17, .22, .24, .17, .13, .13, .12, .1]
    Q, V = [P[0]]+P+[P[-1]], [W[0]]+W+[W[-1]]; L = []
    for j in range(len(P)-1):
        for i in range(9):
            t = i/9; c = lambda z: .5*(2*z[1]+(z[2]-z[0])*t+(2*z[0]-5*z[1]+4*z[2]-z[3])*t*t+(3*z[1]-z[0]-3*z[2]+z[3])*t**3); L.append((c([q[0] for q in Q[j:j+4]]), c([q[1] for q in Q[j:j+4]]), c(V[j:j+4])))
    L.append((*P[-1], W[-1])); li, re = [], []
    for i, (u, v, w) in enumerate(L):
        p, q = L[max(0, i-1)], L[min(len(L)-1, i+1)]; l = math.hypot(q[0]-p[0], q[1]-p[1]); nx, ny = -(q[1]-p[1])/l*w/2, (q[0]-p[0])/l*w/2; li.append((x+(u+nx)*a, y+(v+ny)*a)); re.append((x+(u-nx)*a, y+(v-ny)*a))
    return pfad("M"+"L".join(f"{u:.1f} {v:.1f}" for u, v in li+re[::-1])+"Z", f, 'fill-rule="nonzero" '+e) + kreis(x-.36*a, y+2.25*a, .32*a, f, e)

@bild("tanz-erfinden", (210, 0, 540, 540))
def tanz_erfinden():
    o = rect(0, 0, B, H, "#4A5670") + "".join(rect(0, y, B, h_, "#526080", 0, 'opacity=".6"') for y, h_ in ((60, 34), (170, 48), (310, 58))) + koerner(["#5E6B88", "#3E4960"], 90, 0, 960, 0, 540, 4, (2, 4))
    K = lambda d_, f, e="": linie(d_, f, 13, 'opacity=".28" '+e) + linie(d_, f, 7, 'stroke-dasharray="22 4 34 3 16 5" '+e)
    pf = lambda x, y, w, f: g(K("M-34 -22L0 0L-34 22", f), x, y, 1, w)
    # Raumwege aus Kreide: Schlange, Spirale, Zickzack
    o += K("M40 470C120 380 200 520 280 440S420 330 470 430S610 520 660 450", "#FFFDF6") + pf(672, 438, -44, "#FFFDF6")
    sp = "M"+"L".join(f"{250+cos(t*.35)*(8+t*3.3):.0f} {190+sin(t*.35)*(8+t*3.3)*.62:.0f}" for t in range(0, 38)); o += K(sp, GELB)
    o += K("M560 60L650 160L740 70L830 170L900 96", "#F7A9C4") + pf(906, 90, -46, "#F7A9C4")
    o += "".join(K(f"M{x-16} {y-14}L{x+16} {y+14}M{x+16} {y-14}L{x-16} {y+14}", f) for x, y, f in ((40, 474, "#FFFDF6"), (556, 54, "#F7A9C4"))) + f'<ellipse cx="800" cy="404" rx="110" ry="58" fill="none" stroke="#8FD3AE" stroke-width="7" stroke-dasharray="24 5 40 4"/>' + pf(912, 398, 100, "#8FD3AE")
    # drei Kinder tanzen auf ihren Wegen
    def tanz(x, y, s, w, sp_, bein, *a, **k): return ell(x+18, y+168*s, 74*s, 13*s, "#232B3D", 0, 'opacity=".45"') + g(bein + mensch(0, 0, 1, *a, **k), x, y, s, w)
    b1 = lambda a, b_, l, r: linie(f"M-24 20L{l[0]} {l[1]}L{l[2]} {l[3]}", a, 42) + linie(f"M24 20L{r[0]} {r[1]}L{r[2]} {r[3]}", b_, 42) + ell(l[2]-8, l[3]+20, 30, 14, CREME) + ell(r[2]+8, r[3]+20, 30, 14, SAND)
    o += tanz(262, 214, .86, -8, 1, b1(NACHT, NACHT_D, (-30, 84, -20, 142), (74, 60, 52, 118)), 4, "schwarz", "locken", (ROT, ROT_D), ((-98, -90, -88, -172), (100, -62, 152, -96)), "lacht", .4)
    o += tanz(692, 236, .86, 9, 1, b1("#2C8C8C", TUERKIS_D, (-70, 70, -122, 96), (28, 84, 22, 142)), 1, "braun", "zoepfe", (GELB, GELB_D), ((-104, -66, -156, -102), (98, -90, 90, -172)), "lacht", -.4)
    o += tanz(470, 340, .98, -3, 1, b1(BLAU, BLAU_D, (-58, 66, -30, 126), (58, 66, 30, 126)), 2, "schwarz", "kurz", ("#8A62BE", LILA), ((-98, -100, -150, -146), (98, -100, 150, -146)), "lacht", 0)
    # Kreidestücke
    return o + "".join(g(rect(3, 6, 66, 20, "#232B3D", 8, 'opacity=".4"') + rect(0, 0, 66, 20, f, 8) + rect(0, 12, 66, 8, d_, 5), x, y, 1, w) for x, y, w, f, d_ in ((110, 508, -18, GELB, GELB_D), (840, 494, 12, "#F7A9C4", "#D8719F"), (890, 520, -24, "#FFFDF6", "#D9D0C2")))

@bild("notenwerte", (205, 0, 550, 540))
def notenwerte():
    o = rect(0, 0, B, H, "#7FC3BD") + "".join(rect(x, 0, 40, H, "#8FCFC9") for x in range(0, 960, 80)) + "".join(rect(0, y, B, 40, "#FFFFFF", 0, 'opacity=".12"') for y in range(0, 540, 80))
    def torte(x, y, teile):
        """teile = Achtel, die auf dem Teller liegen"""
        R = 100; q = ell(8, 12, 128, 126, "#1F5A58", 0, 'opacity=".28"') + kreis(0, 0, 126, "#FFFFFF") + kreis(0, 0, 112, "#EDF3F4") + kreis(0, 0, 104, "#F9FBFB")
        a0, a1 = -pi/2, -pi/2+teile*pi/4
        def keil(r, dy=0): return kreis(0, dy, r, "#000") if teile == 8 else pfad(f"M0 {dy}L{cos(a0)*r:.1f} {sin(a0)*r+dy:.1f}A{r} {r} 0 {1 if teile > 4 else 0} 1 {cos(a1)*r:.1f} {sin(a1)*r+dy:.1f}Z", "#000")
        q += g(keil(R), 5, 13, 1, 0, 'opacity=".2"') + "".join(keil(R, dy).replace("#000", c) for dy, c in ((13, "#C98A4E"), (9, "#F6D9A0"), (5, "#E9A0B4"), (2, "#F6D9A0")))
        k = keil(R); q += k.replace("#000", "#F7A9C4") + in_form(k, kreis(-14, -14, 82, "#FBC4D6") + "".join(linie(f"M0 0L{cos(i*pi/4)*R:.0f} {sin(i*pi/4)*R:.0f}", "#E889A9", 3) for i in range(8)))
        for i in range(teile):
            a = -pi/2+(i+.5)*pi/4; u, v = cos(a)*78, sin(a)*78; q += kreis(u, v, 14, "#FFFDF6") + kreis(u+1, v-2, 9.5, ROT) + kreis(u-2, v-5, 3, "#FFF")
        return g(q, x, y)
    o += torte(342, 138, 8) + torte(618, 138, 4) + torte(342, 404, 2) + torte(618, 404, 1)
    N = NACHT; hohl = lambda a, b, w=-20: f'<ellipse cx="0" cy="0" rx="{a}" ry="{b}" fill="none" stroke="{N}" stroke-width="9" transform="rotate({w})"/>'
    # ganze Note liegt als Schokolade auf der ganzen Torte
    o += g(kreis(0, 0, 47, "#FFFDF6") + pfad("M-32 0C-32 -24 32 -24 32 0C32 24 -32 24 -32 0ZM-13 -8C-20 0 0 18 12 9C20 0 0 -18 -13 -8Z", N, 'fill-rule="evenodd"'), 342, 138)
    o += g(hohl(18, 12) + rect(16, -92, 7, 90, N, 3), 562, 172, 1.05) + g(ell(0, 0, 21, 15, N, -20) + rect(14, -92, 7, 90, N, 3), 296, 438, 1.05) + g(ell(0, 0, 21, 15, N, -20) + rect(14, -92, 7, 90, N, 3) + pfad("M14 -92C20 -66 52 -58 48 -20C42 -42 30 -50 14 -54Z", N), 560, 446, 1.05)
    # Tortenheber und Gabel, Kerzen
    heb = pfad("M-34 0L0 -130L34 0Q0 14 -34 0Z", METALL) + pfad("M0 -130L34 0Q18 8 2 8Z", METALL_D) + rect(-6, 0, 12, 40, METALL_D, 4) + rect(-14, 34, 28, 130, ROT, 13) + rect(2, 34, 12, 130, ROT_D, 7)
    ga = rect(-5, -30, 10, 150, METALL, 5) + pfad("M-20 -110H-12V-66H-4V-110H4V-66H12V-110H20V-54C20 -36 8 -28 0 -28S-20 -36 -20 -54Z", METALL) + rect(-14, 90, 28, 130, NACHT, 13)
    return o + g(heb, 90, 250, 1.1, 16) + g(ga, 874, 230, 1.1, 8) + "".join(kreis(x+4, y+6, 15, "#1F5A58", 'opacity=".25"') + kreis(x, y, 15, ROT) + kreis(x-5, y-5, 4, ROT_H) + linie(f"M{x} {y-13}q6 -18 20 -22", GRUEN_D, 4) for x, y in ((110, 500), (148, 484), (820, 60), (480, 272))) + licht(180, -90, a=.2)

@bild("noten-lesen", (130, 0, 610, 540))
def noten_lesen():
    d, v = verlauf([(0, "#F7A85C", 1), (.7, "#FDE3AE", 1)]); o = d + rect(0, 0, B, H, v) + sonne(790, 380, 60) + wolke(560, 64, .9) + wolke(880, 120, .7) + huegel(450, "#C98A4A", 26, 1) + huegel(492, "#8E5A34", 18, 3)
    mast = lambda x, s: rect(x-9*s, 96, 18*s, 450, BRAUN) + rect(x+2*s, 96, 7*s, 450, BRAUN_D) + "".join(rect(x-26*s, 142+i*62-6, 52*s, 11, BRAUN_D, 4) + kreis(x, 142+i*62-8, 7, CREME) for i in range(5)); o += mast(40, 1) + mast(924, 1)
    Y = lambda i, x: 142+i*62+10*sin(pi*(x-40)/884)
    for i in range(5): o += linie(f"M-20 {142+i*62-4}Q10 {146+i*62} 40 {142+i*62-4}M40 {142+i*62-4}Q482 {142+i*62+22} 924 {142+i*62-4}M924 {142+i*62-4}Q950 {146+i*62} 980 {142+i*62-4}", "#3A2A3C", 6)
    o += schluessel(226, Y(3, 226), 62, "#7B3A2A", 'opacity=".25" transform="translate(9 11)"') + schluessel(226, Y(3, 226), 62, NACHT)
    def vogel(x, y, f, d_, b, s=1, zu=False):
        """runder Vogel als Notenkopf, der Schwanz steht wie ein Hals"""
        k = ell(0, 0, 40, 30, "#000", -14); q = pfad("M22 -8L30 -112C32 -120 44 -120 45 -112L44 8Z", d_) + k.replace("#000", f) + in_form(k, ell(-6, 24, 34, 24, b, -14) + pfad("M14 -40C40 -20 40 20 10 40H60V-40Z", d_, 'opacity=".55"')) + pfad("M2 -8C20 -16 38 -6 42 6C28 16 6 12 2 -8Z", d_) + pfad("M-36 -2L-58 4L-35 12Z", GELB) + (linie("M-28 -6q6 6 12 0", NACHT_D, 4) if zu else kreis(-22, -6, 5, "#FFF") + kreis(-23, -6, 3.4, NACHT_D))
        return g(q, x, y, s)
    for x, l, f, d_, b, zu in ((392, 4, ROT, ROT_D, "#FBD0A8", 0), (516, 3, BLAU, BLAU_D, "#DCE8FB", 0), (640, 2, "#8A62BE", LILA, "#E8DAF6", 1), (766, 3, GRUEN, GRUEN_D, "#D8F0C8", 0)): o += vogel(x, Y(l, x)-3, f, d_, b, 1, zu)
    return o + "".join(linie(f"M{x} {y}q12 -14 22 0q10 -14 22 0", "#A3603A", 4) for x, y in ((660, 70), (716, 48), (420, 60)))

@bild("tonleiter-dur-moll", (110, 0, 600, 540))
def tonleiter():
    d, v = verlauf([(0, "#FBD27A", 1), (.45, "#F0A98A", 1), (.62, "#7C6BB0", 1), (1, "#23285E", 1)], "waagerecht"); o = d + rect(0, 0, B, H, v) + sonne(150, 120, 58) + "".join(kreis(x, y, r, "#FFE9C4") for x, y, r in ((700, 60, 4), (760, 150, 3), (930, 50, 4), (880, 200, 3), (640, 30, 3), (800, 36, 5), (940, 150, 3), (680, 130, 3))) + wolke(330, 90, .9)
    mo = "M846 60C812 70 806 122 848 134C808 150 768 122 772 86C776 50 816 38 846 60Z"; o += schein(812, 96, 130, "#FFF0C4", .6) + pfad(mo, "#FFE9B0")
    # Stufen: Ganzton hohe Stufe mit schwarzer Taste davor, Halbton (E-F, H-C) halbe Stufe ohne
    ho = [0, 2, 4, 5, 7, 9, 11, 12]; b = 104; x0 = 64; Y = lambda i: 462-ho[i]*25
    for i in range(8):
        x, y = x0+i*b, Y(i); k = i/7
        o += rect(x, y, b, 560-y, ("#FFFDF6", "#FDF6EA", "#F8EDE2", "#EFE0E0", "#DCD0E4", "#C4C0E2", "#AEB2DE", "#A0A8DC")[i]) + rect(x, y, b, 15, "#FFFFFF", 0, f'opacity="{.95-k*.45:.2f}"') + rect(x+b-5, y, 5, 560-y, "#1B2440", 0, 'opacity=".22"') + rect(x, y+15, b, 7, "#1B2440", 0, 'opacity=".08"')
    for i in range(7):
        if ho[i+1]-ho[i] == 2: x, y = x0+(i+1)*b, Y(i)-25; o += rect(x-33, y, 60, 156, "#1B2440", 7, 'opacity=".25" transform="translate(7 6)"') + rect(x-33, y, 60, 156, "#2A2438", 7) + rect(x-26, y+5, 46, 128, "#453D58", 6) + rect(x-26, y+5, 46, 12, "#6D6488", 5)
    o += rect(-10, 500, 74, 50, "#D98C4A") + rect(x0+8*b, Y(7), 100, 400, "#2C3170")
    # Katze steigt in der Sonne hinauf, Eule sitzt oben im Mondlicht
    ka = pfad("M-52 -4C-60 -50 -20 -62 20 -56C44 -52 54 -40 54 -20L50 0H36L32 -22C10 -14 -12 -14 -28 -20L-34 0H-50Z", ORANGE) + pfad("M-28 -20C-12 -14 10 -14 32 -22L36 0H50L54 -20C44 -28 0 -30 -52 -26L-50 0H-34Z", ORANGE_D) + linie("M-50 -34C-84 -40 -84 -84 -62 -96", ORANGE, 11) + kreis(58, -62, 25, ORANGE) + pfad("M38 -76L36 -104L56 -86ZM62 -86L80 -104L80 -74Z", ORANGE_D) + kreis(56, -64, 3.5, NACHT_D) + kreis(74, -64, 3.5, NACHT_D) + pfad("M62 -56H72L67 -50Z", "#7A2A2E") + linie("M-20 -54v18M-2 -56v18M16 -54v16", ORANGE_D, 6)
    o += g(ka, x0+1.32*b, Y(1), .92)
    eu = pfad("M-34 0C-46 -50 -36 -92 0 -92C36 -92 46 -50 34 0Z", "#7D74B8") + pfad("M8 -92C38 -88 46 -50 34 0H10C28 -30 24 -66 8 -92Z", "#5B5296") + pfad("M-30 -80L-36 -108L-10 -90ZM30 -80L36 -108L10 -90Z", "#5B5296") + kreis(-14, -66, 15, "#FFF3D0") + kreis(14, -66, 15, "#FFF3D0") + kreis(-14, -66, 7, NACHT_D) + kreis(14, -66, 7, NACHT_D) + pfad("M-5 -56H5L0 -44Z", GELB) + "".join(linie(f"M{-16+q*12+(r % 2)*6} {-30+r*12}q5 6 10 0", "#C7BFEA", 3) for r in range(2) for q in range(3-r)) + rect(-18, -4, 12, 6, GELB, 3) + rect(6, -4, 12, 6, GELB, 3)
    return o + g(eu, x0+7.5*b, Y(7), .84)

@bild("vortragszeichen", (205, 0, 560, 540))
def vortragszeichen():
    o = rect(0, 0, B, H, F2) + pfad("M-10 262L970 -180V704Z", F1) + pfad("M170 262L970 -60V584Z", "#FFF6DE")
    # Gabel öffnet sich, Töne wachsen
    o += linie("M610 136L372 262L610 388", ROT, 16)
    # p und f in der Notenschrift-Schräge
    p = linie("M20 -78L-26 84M-46 86H-4M0 -72L20 -78", NACHT, 15) + linie("M12 -44C30 -84 74 -80 70 -34C66 14 22 36 -6 8", NACHT, 15)
    f = linie("M92 -96C78 -120 48 -112 36 -66L4 66C-6 106 -36 116 -52 92M-8 -32H72", NACHT, 25) + kreis(88, -88, 16, NACHT) + kreis(-46, 86, 16, NACHT)
    o += g(p, 296, 422, .66) + g(f, 652, 452, .66)
    # Maus, Finger an der Schnauze
    M, MD = "#A79AA6", "#8B7D8C"
    ma = linie("M36 40C76 50 84 10 62 -6", "#C98A8A", 6) + pfad("M-36 52C-44 0 -24 -24 0 -24C26 -24 44 0 36 52Z", M) + pfad("M10 -24C36 -20 42 10 36 52H14C26 20 22 -6 10 -24Z", MD) + ell(-2, 34, 18, 20, "#E3DAE2") + kreis(-32, -72, 25, M) + kreis(32, -72, 25, MD) + kreis(-32, -72, 15, "#E8B5B0") + kreis(32, -72, 15, "#D99F9C") + ell(0, -42, 34, 30, "#B8ACB7") + in_form(ell(0, -42, 34, 30, "#000"), rect(14, -80, 40, 80, M)) + kreis(-12, -46, 4.5, NACHT_D) + kreis(14, -46, 4.5, NACHT_D) + ell(1, -32, 6, 4.5, "#5B3A44") + kreis(1, -22, 3.5, "#7A2A2E") + linie("M30 6L6 -14", MD, 11) + linie("M6 -14V-26", MD, 7) + ell(-18, 52, 14, 7, "#E8B5B0") + ell(18, 52, 14, 7, "#D99F9C")
    o += schatten(296, 336, 56, 8, BRAUN_D, .25) + g(ma, 296, 276, 1.02)
    # Löwe brüllt
    X, Y = 660, 204; z = "".join(pfad(f"M{cos(a-.17)*112:.0f} {sin(a-.17)*112:.0f}Q{cos(a)*(196 if i % 2 else 176):.0f} {sin(a)*(196 if i % 2 else 176):.0f} {cos(a+.17)*112:.0f} {sin(a+.17)*112:.0f}Z", (ORANGE_D, "#C4561A")[i % 2]) for i, a in enumerate([i*2*pi/20 for i in range(20)])) + kreis(0, 0, 128, "#C4561A") + kreis(0, 0, 116, ORANGE_D)
    ge = pfad("M-88 -20C-88 -92 88 -92 88 -20C88 40 70 104 0 108C-70 104 -88 40 -88 -20Z", "#000")
    z += kreis(-74, -74, 27, GELB) + kreis(74, -74, 27, GELB_D) + kreis(-74, -74, 14, "#C4561A") + kreis(74, -74, 14, "#A84512") + ge.replace("#000", GELB) + in_form(ge, pfad("M36 -100C76 -40 60 60 10 120H110V-100Z", GELB_D))
    z += pfad("M-52 26C-56 86 -30 100 0 100S56 86 52 26C30 14 -30 14 -52 26Z", "#6E1F2C") + pfad("M-32 86C-20 62 20 62 32 86C16 102 -16 102 -32 86Z", ROT_H) + pfad("M-44 24L-34 54L-22 20ZM44 24L34 54L22 20Z", "#FFFDF6") + ell(-22, 8, 32, 23, CREME) + ell(22, 8, 32, 23, SAND) + pfad("M-20 -20H20L0 6Z", "#5F3522") + linie("M-52 -34Q-38 -54 -22 -36M22 -36Q38 -54 52 -34", NACHT_D, 8) + linie("M-60 -58L-24 -52M60 -58L24 -52", "#A84512", 9) + "".join(kreis(s*(20+q*10), 8+(q % 2)*8, 2.6, "#5F3522") for s in (-1, 1) for q in range(3))
    o += "".join(linie(f"M{X-cos(a)*208:.0f} {Y+sin(a)*208:.0f}L{X-cos(a)*(262 if i % 2 else 240):.0f} {Y+sin(a)*(262 if i % 2 else 240):.0f}", ORANGE_D, 10) for i, a in enumerate((-.16, .16, pi-.36, pi-.12, pi+.12, pi+.36))) + g(z, X, Y, .88)
    return o

@bild("bach", (205, 0, 550, 540))
def bach():
    o = rect(0, 0, B, H, "#4A2F2A") + schein(480, 300, 470, "#C77F3A", .8)
    # Orgelprospekt: Türme mit langen Pfeifen, Mitte am höchsten
    def pfeife(x, unten, l, b_): 
        return rect(x-b_/2, unten-l, b_, l-26, "#D8DCDC", 3) + rect(x+b_*.12, unten-l, b_*.38, l-26, "#A5AEB2", 3) + rect(x-b_*.34, unten-l+6, b_*.14, l-40, "#FFFFFF", 2) + pfad(f"M{x-b_/2} {unten-26}L{x-b_*.12} {unten}H{x+b_*.12}L{x+b_/2} {unten-26}Z", "#B9C1C4") + pfad(f"M{x-b_*.3} {unten-30}Q{x} {unten-52} {x+b_*.3} {unten-30}Z", "#4B4744")
    G_, Gd = "#8E4A28", "#6B3319"
    o += rect(70, 286, 820, 40, G_) + rect(70, 286, 820, 9, "#C27A44")
    for cx, n, mx, bb in ((480, 7, 262, 32), (244, 6, 196, 27), (716, 6, 196, 27), (108, 3, 226, 25), (852, 3, 226, 25)):
        br_ = n*(bb+3); top = 286-mx-14
        o += rect(cx-br_/2-10, top-4, br_+20, mx+22, "#2E1914") + "".join(pfeife(cx+(i-(n-1)/2)*(bb+3), 284, mx-(abs(i-(n-1)/2)*(20 if cx == 480 else 15)), bb) for i in range(n))
        o += rect(cx-br_/2-16, top-12, 12, mx+30, G_) + rect(cx+br_/2+4, top-12, 12, mx+30, Gd) + pfad(f"M{cx-br_/2-22} {top-6}H{cx+br_/2+22}L{cx+br_/2+10} {top-24}H{cx-br_/2-10}Z", "#A85C34") + rect(cx-br_/2-22, top-8, br_+44, 7, GELB_D) + "".join(pfad(f"M{cx+s*(br_/2-2)} {top+4}C{cx+s*(br_/2-10)} {top+44} {cx+s*(br_/2-44)} {top+20} {cx+s*(br_/2-58)} {top+4}Z", GELB_D) for s in (-1, 1))
    # Spieltisch mit zwei Manualen, Notenblatt, Registerzüge
    o += rect(256, 312, 448, 236, G_) + rect(256, 312, 448, 10, "#C27A44") + rect(664, 312, 40, 236, Gd) + rect(372, 304, 216, 104, "#FFF3D6", 3) + "".join(rect(386, 318+r*24+q*4, 188, 1.6, "#A08A6A") for r in range(4) for q in range(5) if 318+r*24+q*4 < 404) + "".join(ell(392+q*17+(r % 2)*5, 322+r*24+(q*3+r) % 4*4, 3.6, 2.6, NACHT_D, -20) for r in range(3) for q in range(11)) + rect(479, 304, 2, 104, "#D9C8A8")
    o += "".join(kreis(x, y, 10, CREME) + kreis(x+2, y+2, 6, SAND) for x in (284, 316, 646, 678) for y in (346, 380, 414))
    for y in (428, 462): o += rect(336, y, 288, 26, "#FFFBF0", 3) + "".join(rect(336+q*16, y, 1.6, 26, "#8E7B62") for q in range(1, 18)) + "".join(rect(336+q*16-5, y, 10, 15, "#2B1A18", 1) for q in range(1, 18) if q % 7 in (1, 2, 4, 5, 6)) + rect(326, y+26, 308, 8, Gd)
    # Kerzen
    for x, y in ((226, 312), (734, 312), (352, 300), (608, 300)): o += schein(x, y-62, 110, "#FFD98C", .85) + rect(x-15, y-4, 30, 9, GELB_D, 4) + rect(x-7, y-42, 14, 40, "#FFF3D6", 3) + rect(x+1, y-42, 6, 40, "#E6CFA4", 3) + pfad(f"M{x} {y-76}C{x+12} {y-58} {x+8} {y-46} {x} {y-46}C{x-8} {y-46} {x-12} {y-58} {x} {y-76}Z", "#FFC94F") + pfad(f"M{x} {y-64}C{x+5} {y-56} {x+4} {y-48} {x} {y-48}C{x-4} {y-48} {x-5} {y-56} {x} {y-64}Z", "#FFF6D8")
    # Bach von hinten: Rock, Perücke mit Lockenrollen
    R, RD = "#3E5C94", "#2B4270"
    o += linie("M410 470C368 476 356 466 366 448M550 470C592 476 604 466 594 448", R, 40) + ell(372, 440, 17, 13, HAUT[0][0], -20) + ell(588, 440, 17, 13, HAUT[0][1], 20) + pfad("M352 452l18 -14l22 12l-8 16h-26Z", "#FFFDF6") + pfad("M608 452l-18 -14l-22 12l8 16h26Z", "#EDE6DA")
    ru = pfad("M380 560C376 470 396 420 446 410H514C564 420 584 470 580 560Z", "#000"); o += ru.replace("#000", R) + in_form(ru, pfad("M506 400C540 440 536 500 530 560H600V400Z", RD) + rect(478, 436, 4, 120, RD)) + rect(440, 398, 80, 20, "#FFFDF6", 8)
    pe = "M480 246C432 246 410 278 412 318C392 336 392 372 404 396C398 420 420 436 444 430C464 440 496 440 516 430C540 436 562 420 556 396C568 372 568 336 548 318C550 278 528 246 480 246Z"
    pp = pfad(pe, "#000"); o += pp.replace("#000", "#EFE8DC") + in_form(pp, pfad("M508 236C550 290 540 370 520 440H590V236Z", "#D2C7B6") + "".join(linie(f"M{402+q*33} {y}q15 17 30 0", "#C4B8A4", 5) for y in (328, 354, 380, 406) for q in range(5)) + linie("M480 250C470 280 472 300 480 316M452 258C438 282 438 300 446 314M508 258C522 282 522 300 514 314", "#D2C7B6", 5) + linie("M430 290C436 272 446 264 456 260", "#FFFFFF", 7))
    return o + rect(300, 516, 360, 30, "#8E5226", 6) + rect(300, 516, 360, 8, "#C98A4E", 4)

@bild("komponisten", (190, 0, 580, 540))
def komponisten():
    o = rect(0, 0, B, H, "#CFE0D2") + "".join(rect(x, 0, 30, 330, "#C2D6C6") for x in range(10, 960, 74)) + rect(0, 318, B, 230, "#8E5A34") + rect(0, 312, B, 10, "#FFFDF6")
    # Fenster
    o += rect(56, 24, 170, 220, "#FFFDF6", 4) + rect(68, 36, 146, 196, "#BFE3EE") + pfad("M68 190C110 160 170 180 214 166V232H68Z", "#8CBF7A") + rect(138, 36, 7, 196, "#FFFDF6") + rect(68, 126, 146, 7, "#FFFDF6") + pfad("M34 14H94C90 110 70 180 40 236V252H34Z", "#C9705A") + pfad("M248 14H188C192 110 212 180 242 236V252H248Z", "#A9523E") + rect(24, 8, 234, 14, HOLZ_D, 6)
    # Hammerflügel: Deckel offen, Tasten schwarz und weiß vertauscht
    F_, FD = "#8E4A28", "#6B3319"
    o += pfad("M470 236L936 220L964 20C860 26 700 60 560 90Z", F_) + pfad("M494 226L916 212L938 44C850 52 716 82 580 108Z", "#C98A4E") + linie("M660 228L700 100", "#4A2414", 9)
    o += pfad("M436 236H950V330H436Z", F_) + pfad("M436 236H950V248H436Z", "#C27A44") + in_form(rect(560, 214, 390, 24, "#000"), "".join(linie(f"M{x} 238L{x+20} 214", GELB_D, 2) for x in range(560, 960, 9))) + pfad("M436 330H950V352H436Z", FD) + rect(458, 346, 24, 176, F_) + rect(474, 346, 8, 176, FD) + rect(884, 346, 24, 176, F_) + rect(900, 346, 8, 176, FD)
    kl = rect(458, 270, 304, 58, "#2B1D22", 3) + "".join(rect(458+i*19, 270, 1.8, 58, "#7B6C70") for i in range(1, 16)) + "".join(rect(458+i*19-5.5, 270, 11, 34, "#FBF3E2", 2) for i in range(1, 16) if i % 7 in (1, 2, 4, 5, 6)) + rect(446, 326, 330, 12, "#C27A44", 3); o += kl
    o += rect(540, 176, 0, 0, F_) + schatten(686, 526, 260, 12, "#3E2214", .4)
    # Schreibpult vorn, schräge Fläche
    o += pfad("M60 418L560 378L640 520L70 560Z", "#3E2214", 'opacity=".35"') + pfad("M36 392L540 348L626 500V560H30Z", "#A9622F") + pfad("M36 392L540 348L546 360L36 406Z", "#D9935A") + pfad("M626 500V560H30L31 548Z", "#7E431C")
    # angefangenes Notenblatt
    bl = rect(-150, -96, 312, 190, "#3E2214", 3, 'opacity=".3" transform="translate(8 10)"') + rect(-150, -96, 312, 190, "#FFF6E0", 3) + rect(-150, -96, 6, 190, "#E9D8B4") + "".join(linie(f"M-132 {r+q*9}H146", "#B9A582", 1.8) for r in (-74, -14, 46) for q in range(5) if r+q*9 < 90)
    nt = [(-88, 3), (-62, 2), (-36, 1), (-10, 2.5), (20, 3.5), (46, 2.5), (72, 1.5), (100, 3)]
    ton = lambda x, y, hoch=True: ell(x, y, 6, 4.4, NACHT_D, -20) + (rect(x+3.8, y-28, 2.2, 28, NACHT_D) if hoch else rect(x-6, y, 2.2, 28, NACHT_D))
    bl += schluessel(-116, -74+27, 9, NACHT_D) + "".join(ton(x, -74+l*9, l > 2) for x, l in nt) + schluessel(-116, -14+27, 9, NACHT_D) + "".join(ton(x, -14+l*9, l > 2) for x, l in nt[2:6]) + rect(-104, -74, 0, 0, NACHT)
    o += g(bl, 300, 446, 1.02, -5)
    # Tintenfass, Feder schreibt
    o += schatten(536, 446, 46, 9, "#3E2214", .4) + pfad("M498 396H572L580 440Q580 448 572 448H498Q490 448 490 440Z", "#2F4F8C") + pfad("M546 396H572L580 440Q580 448 572 448H552Z", "#223A6B") + ell(535, 396, 37, 9, "#5C7DBB") + ell(535, 396, 26, 6, NACHT_D) + rect(502, 408, 7, 28, "#8FB0E8", 3)
    fe = pfad("M0 0L16 -26L22 -22Z", NACHT_D) + linie("M18 -24C60 -90 100 -150 170 -230", "#C9B48E", 7) + pfad("M52 -76C36 -150 90 -240 186 -262C190 -190 150 -110 52 -76Z", "#FFFDF6") + pfad("M52 -76C100 -140 140 -200 186 -262C190 -190 150 -110 52 -76Z", "#DCE3EC") + linie("M46 -66C90 -130 130 -190 182 -256", "#B9C1CC", 3) + "".join(linie(f"M{74+i*22} {-112-i*30}l{26-i*2} {-4+i}", "#B9C1CC", 2.5) for i in range(5))
    o += g(fe, 354, 440, .98, -4)
    # Kerze, Kleckse, zerknülltes Blatt
    o += schein(118, 330, 80, "#FFE3A3", .7) + rect(96, 388, 44, 10, GELB_D, 5) + rect(108, 344, 20, 46, "#FFF6E0", 4) + rect(120, 344, 8, 46, "#E3D0AA", 3) + pfad("M118 306C130 322 126 336 118 336C110 336 106 322 118 306Z", "#FFC94F") + ell(438, 508, 7, 5, NACHT_D) + ell(452, 516, 3.5, 2.6, NACHT_D)
    return o + licht(120, -40, a=.24)

@bild("musikland-thueringen", (260, 0, 560, 540))
def musikland():
    d, v = verlauf([(0, "#8FCBE8", 1), (1, "#FBE9C2", 1)]); o = d + rect(0, 0, B, H, v) + sonne(180, 96, 50) + wolke(330, 80, .9) + wolke(860, 70, 1)
    o += huegel(250, "#A9CBC0", 40, .2) + huegel(290, "#86B59A", 34, 2.2)
    # Berg
    o += pfad("M250 420C340 330 400 236 480 222H700C780 236 840 330 940 400V540H250Z", "#5E9A5C") + pfad("M640 222H700C780 236 840 330 940 400V540H760C780 420 720 300 640 222Z", "#4A8450") + pfad("M470 226L500 260L530 236L566 268L600 238L640 262L700 226V214H476Z", "#B9A88E") + pfad("M640 262L700 226V214H620Z", "#998870")
    # Wartburg (vereinfacht): Bergfried, Palas mit Arkaden, Fachwerk der Vogtei, Torhaus
    S, SD, SH = "#E9D3A8", "#CDB283", "#F6E6C6"; fb = lambda x, y, b_, h_: pfad(f"M{x} {y+h_}V{y+b_/2}A{b_/2} {b_/2} 0 0 1 {x+b_} {y+b_/2}V{y+h_}Z", "#5B4634")
    o += rect(560, 92, 62, 134, S) + rect(600, 92, 22, 134, SD) + "".join(rect(556+i*15.5, 78, 9, 18, S if i < 3 else SD) for i in range(5)) + rect(554, 90, 74, 9, SH) + fb(576, 116, 12, 24) + fb(576, 158, 12, 24) + linie("M590 78V42", "#5D6975", 4) + linie("M582 52H598", "#5D6975", 4)
    o += rect(628, 142, 128, 88, S) + rect(728, 142, 28, 88, SD) + pfad("M620 146L640 104H742L764 146Z", "#A84B32") + pfad("M716 104H742L764 146H728Z", "#8A3823") + "".join(fb(638+i*15, 152, 9, 18) for i in range(6)) + "".join(fb(638+i*15, 178, 9, 18) for i in range(6)) + "".join(fb(640+i*24, 206, 11, 22) for i in range(4))
    o += rect(450, 158, 104, 74, S) + rect(530, 158, 24, 74, SD) + rect(446, 144, 112, 40, CREME) + "".join(linie(d_, BRAUN, 4) for d_ in ("M446 144H558V184H446Z", "M474 144V184M502 144V184M530 144V184", "M446 184L474 144M530 144L558 184M474 164H530")) + pfad("M438 146L468 104H536L566 146Z", "#A84B32") + pfad("M514 104H536L566 146H536Z", "#8A3823") + fb(490, 196, 24, 38) + rect(404, 184, 50, 50, S) + pfad("M398 186L429 152L460 186Z", "#A84B32") + fb(418, 200, 16, 34) + rect(548, 200, 88, 30, SD)
    # Wald
    for x, y, s in ((300, 420, .8), (356, 380, .7), (412, 344, .62), (468, 312, .55), (880, 420, .85), (820, 376, .7), (770, 330, .58), (930, 450, 1), (720, 300, .5), (660, 304, .5)): o += tanne(x, y, s, "#3E8658", "#2A6647")
    o += huegel(446, "#8CBB5E", 16, 1.2)
    # Wanderweg aus fünf Notenlinien
    q = lambda t: ((1-t)**3*(-60)+3*(1-t)**2*t*420+3*(1-t)*t*t*980+t**3*560, (1-t)**3*506+3*(1-t)**2*t*560+3*(1-t)*t*t*400+t**3*262)
    def rand(k, n=30):
        r = []
        for i in range(n+1):
            t = i/n; (x, y), (u, w) = q(t), q(min(1, t+.01)) if t < 1 else (q(1)[0]-1, q(1)[1]-2); (a, b_) = q(max(0, t-.01)); l = math.hypot(u-a, w-b_) or 1; br_ = 62*(1-t)**1.15+7; r.append((x-(w-b_)/l*br_*k, y+(u-a)/l*br_*k))
        return r
    L_ = lambda p: "L".join(f"{x:.0f} {y:.0f}" for x, y in p); o += pfad("M"+L_(rand(-1.25)+rand(1.25)[::-1])+"Z", "#F6E3B4")
    for k in (-1, -.5, 0, .5, 1):
        a, b_ = rand(k-.045), rand(k+.045); o += pfad("M"+L_(a+b_[::-1])+"Z", "#74490F")
    def aufweg(t, k, s, f): r = rand(k, 100); x, y = r[round(t*100)]; return note(x, y, s, f, "viertel")
    o += schluessel(64, 500, 25, NACHT) + aufweg(.33, .5, .9, ROT) + aufweg(.41, 0, .8, NACHT) + aufweg(.49, .5, .7, TUERKIS_D) + aufweg(.57, 0, .58, ROT)
    # Wanderin mit Rucksack
    return o + tanne(870, 536, 1.05, "#2F7A54", "#205E43") + tanne(944, 548, 1.3, "#3E8658", "#2A6647") + "".join(blume(x, 538, h_, .6, f) for x, h_, f in ((620, 70, CREME), (690, 90, ROT), (750, 66, GELB)))

@bild("konzert-theater", (205, 0, 550, 540))
def konzert_theater():
    o = rect(0, 0, B, H, "#6B1F2C") + rect(0, 0, B, 60, "#8A2C38")
    # Logen links und rechts
    for s in (-1, 1):
        for r in range(3):
            y = 66+r*98; q = pfad(f"M190 {y+6}H480V{y+92}H190Z", "#4A141F") + pfad(f"M270 {y+88}V{y+34}A34 30 0 0 1 338 {y+34}V{y+88}ZM364 {y+88}V{y+34}A34 30 0 0 1 432 {y+34}V{y+88}Z", "#2B0C14") + schein(301, y+52, 38, "#FFC36B", .5) + schein(398, y+52, 38, "#FFC36B", .5) + "".join(kreis(x, y+58, 9, "#1E0810") + ell(x, y+78, 15, 13, "#1E0810") for x in (290, 314, 388, 410)) + rect(250, y+70, 230, 26, GELB_D) + rect(250, y+70, 230, 7, "#FFE3A3") + "".join(kreis(268+i*28, y+86, 5, "#FFE3A3") for i in range(7))
            o += g(q, 480, 0, s)
    # Portal, Bühne
    o += pfad("M212 420V70C212 34 340 14 480 14S748 34 748 70V420Z", GELB_D) + pfad("M226 420V76C226 46 350 28 480 28S734 46 734 76V420Z", GELB)
    I = pfad("M244 420V84C244 58 360 44 480 44S716 58 716 84V420Z", "#000"); d2, v2 = verlauf([(0, "#2F5E8E", 1), (1, "#A9D6C2", 1)])
    w = d2 + rect(230, 30, 500, 400, v2) + schein(480, 200, 230, "#FFF3CF", .75)
    w += "".join(pfad(f"M{x} 40C{x+b_*.2} 160 {x-b_*.2} 260 {x-6} 400H{x+b_+6}C{x+b_*1.2} 260 {x+b_*.8} 160 {x+b_} 40Z", f) for x, b_, f in ((300, 26, "#4E8A78"), (380, 18, "#6CA592"), (580, 18, "#6CA592"), (640, 26, "#4E8A78"))) + "".join(kreis(x, y, r, f) for x, y, r, f in ((280, 80, 60, GRUEN_D), (360, 58, 50, GRUEN), (600, 58, 50, GRUEN), (690, 84, 62, GRUEN_D), (260, 380, 40, GRUEN_D), (704, 380, 44, GRUEN_D))) + rect(230, 366, 500, 60, "#B98450") + rect(230, 366, 500, 6, "#E3B684") + ell(480, 384, 110, 13, "#FFF3CF", 0, 'opacity=".6"')
    # Papageno: Federkleid, Panflöte, Vogelkäfig
    fe = ""
    for r in range(6): fe += "".join(blatt(-34-r*4+c*(68+r*8)/5, -96+r*19, 34, 11, 90+(c-2.5)*8, (GRUEN, GELB, ROT, "#4FC0B4", ORANGE, GRUEN_H)[(r+c) % 6], (GRUEN_D, GELB_D, ROT_D, TUERKIS, ORANGE_D, GRUEN)[(r+c) % 6]) for c in range(6))
    pa = linie("M-14 20V74M14 20V74", GELB_D, 11) + ell(-20, 78, 16, 7, BRAUN_D) + ell(20, 78, 16, 7, BRAUN_D) + linie("M-36 -76L-66 -56L-30 -118M36 -76L74 -54L84 -22", GRUEN, 22) + pfad("M-38 -100H38L48 30H-48Z", GRUEN_D) + fe + kreis(84, -18, 10, HAUT[1][1])
    pa += kreis(0, -134, 31, HAUT[1][0]) + in_form(kreis(0, -134, 31, "#000"), rect(12, -170, 30, 80, HAUT[1][1])) + "".join(blatt(0, -156, 48, 12, a, f, d_) for a, f, d_ in ((-168, GRUEN, GRUEN_D), (-140, "#4FC0B4", TUERKIS), (-115, ROT, ROT_D), (-90, GELB, GELB_D), (-65, ROT, ROT_D), (-40, "#4FC0B4", TUERKIS), (-12, GRUEN, GRUEN_D))) + kreis(-9, -136, 3.4, NACHT_D) + kreis(13, -136, 3.4, NACHT_D) + "".join(rect(-14+i*5.5, -118, 5, 25-i*2.6, HOLZ if i % 2 else HOLZ_D, 2) for i in range(6)) + kreis(-22, -106, 9, HAUT[1][0])
    ka = linie("M0 -52V-66", GELB_D, 4) + pfad("M-26 28V-20C-26 -62 26 -62 26 -20V28Z", "#FFF3CF", 'opacity=".35"') + "".join(linie(f"M{x} 28V{-20 if abs(x) > 20 else -46 if abs(x) < 10 else -38}", GELB, 3) for x in (-26, -13, 0, 13, 26)) + linie("M-26 -20C-26 -62 26 -62 26 -20", GELB, 4) + rect(-30, 26, 60, 8, GELB_D, 3) + ell(0, 8, 12, 9, ROT) + kreis(-9, 0, 6, ROT) + pfad("M-14 0l-8 2l8 3Z", GELB)
    w += g(pa, 480, 300, 1.02) + g(ka, 566, 346, .95)
    o += in_form(I, w + pfad("M236 30C250 180 262 300 246 430H226V30ZM724 30C710 180 698 300 714 430H734V30Z", ROT_D) + pfad("M236 40H724V74Q684 100 643 76Q602 100 561 76Q520 100 480 76Q440 100 399 76Q358 100 317 76Q276 100 236 74Z", ROT) + linie("M236 78Q276 104 317 80Q358 104 399 80Q440 104 480 80Q520 104 561 80Q602 104 643 80Q684 104 724 78", GELB, 6))
    # Orchestergraben mit leuchtenden Pulten
    o += pfad("M160 404H800L870 480H90Z", "#1E0A12") + rect(212, 398, 536, 12, GELB_D) + "".join(schein(x, y, 44, "#FFD98C", .8) + pfad(f"M{x-17} {y-12}H{x+17}L{x+13} {y+8}H{x-13}Z", "#FFF6DC") + rect(x-2, y+8, 4, 20, "#5D4A3A") for x, y in ((236, 432), (308, 428), (380, 432), (580, 432), (652, 428), (724, 432))) + "".join(kreis(x, 452, 13, f) + pfad(f"M{x-20} 486C{x-20} 462 {x+20} 462 {x+20} 486Z", "#0F0508") for x, f in ((200, "#4A2E22"), (272, "#8E5A34"), (344, "#1C1418"), (416, "#D9A95A"), (544, "#3A2620"), (616, "#1C1418"), (688, "#A34E2A"), (760, "#4A2E22")))
    # Dirigentin in der Mitte
    o += pfad("M448 492C448 446 464 440 480 440S512 446 512 492Z", "#17101C") + kreis(480, 424, 17, "#7A4A2E") + kreis(480, 406, 9, "#5C351F") + linie("M456 456L428 424M504 456L532 420", "#17101C", 13) + kreis(426, 421, 7, HAUT[1][0]) + kreis(534, 417, 7, HAUT[1][1]) + linie("M534 417L556 392", "#FFFDF6", 3)
    # Balkonbrüstung vorn
    return o + pfad("M-10 496C240 470 720 470 970 496V560H-10Z", "#8A2C38") + linie("M-10 494C240 468 720 468 970 494", GELB, 15) + linie("M-10 489C240 463 720 463 970 489", "#FFE3A3", 4) + "".join(g(pfad("M-30 0C-20 22 20 22 30 0C16 8 -16 8 -30 0Z", GELB_D) + kreis(0, 12, 6, GELB), x, 508+abs(x-480)*.022, 1) for x in range(60, 960, 84)) + g(rect(-34, -4, 68, 11, "#FFFDF6", 3) + rect(-34, 3, 68, 6, "#D9CFC0", 3), 610, 470, 1, 3)

@bild("musik-medien", (235, 0, 580, 540))
def musik_medien():
    o = rect(0, 0, B, H, "#37386E") + schein(480, 210, 460, "#7C7FD0", .75) + rect(0, 452, B, 90, "#C58A4E") + rect(0, 452, B, 10, "#EBBE88") + linie("M0 506C300 492 660 520 960 500", "#A9713A", 4)
    # Tonspur quer durchs Bild, hinter dem Kind
    z = random.Random(8); fa = (ROT, ORANGE, GELB, "#8CC63F", TUERKIS, BLAU, "#8A62BE", "#D8719F")
    for i in range(41):
        h_ = 26+130*abs(sin(i*.46))*(.45+.55*abs(sin(i*.17+1)))+z.randint(0, 22); o += rect(i*24-4, 176-h_/2, 14, h_, fa[(i*8)//41], 7)
    # Kind mit Kopfhörern
    o += mensch(424, 482, 1.66, 1, "braun", "lang", (TUERKIS, TUERKIS_D), ((-92, -40, -44, -8), (92, -40, 66, -14)), "lacht", .5)
    X, Y = 424, 482-146*1.66; o += linie(f"M{X-88} {Y+4}C{X-94} {Y-136} {X+94} {Y-136} {X+88} {Y+4}", "#23262F", 19) + linie(f"M{X-84} {Y-20}C{X-80} {Y-122} {X+20} {Y-124} {X+44} {Y-102}", ROT_H, 6) + "".join(rect(X+s*90-24, Y-30, 48, 78, (ROT if s < 0 else ROT_D), 21) + rect(X+s*78-10, Y-26, 20, 70, "#23262F", 9) for s in (-1, 1))
    # Tablet auf dem Tisch, zeigt dieselbe Tonspur mit Schere
    o += pfad("M300 520H596L578 506H320Z", BRAUN_D, 'opacity=".4"') + g(rect(-152, -96, 304, 200, "#17182C", 16) + rect(-144, -90, 288, 188, "#454A66", 12) + rect(-134, -80, 268, 168, "#F6F3FB", 5) + "".join(rect(-124+i*11, -36-b_/2, 7, b_, fa[(i*8)//23], 3) for i, b_ in enumerate([int(14+44*abs(sin(i*.62))) for i in range(23)])) + rect(4, -72, 5, 78, NACHT, 2) + kreis(6, -72, 8, NACHT) + "".join(rect(-124+a, 18+r*22, b_, 15, f, 6) for r, a, b_, f in ((0, 0, 90, GELB), (0, 100, 146, "#8CC63F"), (1, 40, 120, "#F7A9C4"))) + kreis(0, 74, 11, ROT) + rect(-44, 66, 5, 16, NACHT, 2) + rect(-34, 66, 5, 16, NACHT, 2) + pfad("M34 66L48 74L34 82Z", NACHT), 436, 430, 1)
    # Mikrofon mit Schaumkopf am Tischstativ
    o += schatten(738, 508, 84, 10, BRAUN_D, .45) + ell(734, 500, 66, 14, "#23262F") + ell(730, 496, 58, 10, "#454A58") + linie("M732 494V392", "#23262F", 12) + linie("M729 490V392", "#8D99A4", 4)
    mi = pfad("M-24 20H24L15 168H-15Z", "#454A58") + pfad("M6 20H24L15 168H4Z", "#23262F") + rect(-27, 8, 54, 20, METALL_D, 5) + kreis(6, 90, 7, "#8CC63F")
    ko = pfad("M-52 -28C-52 -98 52 -98 52 -28C52 8 34 22 0 22C-34 22 -52 8 -52 -28Z", "#000"); mi += ko.replace("#000", ORANGE) + in_form(ko, pfad("M16 -100C48 -50 40 0 6 40H80V-100Z", ORANGE_D) + koerner(["#FFB872", "#C95E10"], 60, -52, 52, -84, 22, 11, (2, 4)))
    o += g(mi, 728, 306, 1.05, -16) + rect(706, 388, 54, 24, "#23262F", 8)
    # Topfpflanze als Ruhepol
    return o + schatten(110, 510, 64, 8, BRAUN_D, .4) + "".join(blatt(108, 424, l, 20, w, GRUEN, GRUEN_D) for l, w in ((120, -120), (134, -92), (116, -62), (90, -150), (84, -32))) + pfad("M66 416H150L140 506H76Z", CREME) + pfad("M120 416H150L140 506H116Z", SAND) + rect(60, 408, 96, 16, "#FFFFFF", 5)
