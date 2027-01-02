"""Themenbilder Sachunterricht"""
import math, random, re
from kit import *
from bauen import bild
F1, F2, F3, F4 = FACH["sachunterricht"]

@bild("magnetismus", (215, 10, 530, 530))
def magnet():
    o = rect(0, 0, B, H, F2)
    for r, f in ((430, "#9DDBB9"), (330, "#ACE2C5"), (235, "#BDEAD1")): o += ell(480, 330, r, r*.86, f)
    o += schein(440, 260, 260, "#FFFFFF", .45) + rect(0, 468, B, 72, F3) + rect(0, 468, B, 10, "#49A378")
    nagel = lambda x, y, w, l=84: g(rect(-5, 6, 10, l, NACHT) + rect(0, 6, 5, l, NACHT_D) + pfad(f"M-5 {l+4}H5L0 {l+20}Z", NACHT) + rect(-15, 0, 30, 9, "#3B5290", 4), x, y, 1, w)
    klammer = lambda x, y, w, f: g(linie("M0 0V54A13 13 0 0 0 26 54V-10A19 19 0 0 0 -12 -10V46", f, 6), x, y, 1, w)
    o += schatten(450, 484, 190, 14, F4, .25)
    for a in ((352, 398, 8), (380, 394, -10), (590, 360, 20, 62), (622, 352, 2), (648, 346, -14)): o += nagel(*a)
    o += klammer(404, 402, -22, GELB)
    m = pfad("M480 60A180 180 0 0 1 660 240V330H674V244A190 190 0 0 0 480 60Z", "#174F3E") + pfad("M300 330V240A180 180 0 0 1 480 60V160A80 80 0 0 0 400 240V330Z", ROT) + pfad("M480 160A80 80 0 0 0 400 240V330H382V240A98 98 0 0 1 480 142Z", ROT_D) + pfad("M660 330V240A180 180 0 0 0 480 60V160A80 80 0 0 1 560 240V330Z", GRUEN_D) + pfad("M660 330V240A180 180 0 0 0 640 158L622 170A160 160 0 0 1 640 240V330Z", "#1B5C46")
    m += linie("M330 318V240A150 150 0 0 1 440 95", ROT_H, 13) + linie("M520 95A150 150 0 0 1 596 145", "#4FB37D", 13) + rect(300, 322, 100, 58, METALL) + rect(356, 322, 44, 58, METALL_D) + rect(560, 322, 100, 58, METALL) + rect(616, 322, 44, 58, METALL_D)
    o += g(m, 0, 0, 1, 0, 'transform-origin="480 240"').replace('translate(0 0)', 'rotate(-10 480 240)')
    # am Boden: Eisen wandert hin, Holz und Kork bleiben liegen
    return o + nagel(716, 512, -78) + klammer(826, 474, 74, ROT) + g(stift(0, 0, 150, 0), 40, 508) + ell(908, 512, 26, 12, HOLZ_D) + rect(882, 490, 52, 22, HOLZ) + ell(908, 490, 26, 12, HOLZ_H)

@bild("voegel", (255, 40, 480, 480))
def vogel():
    d, v = verlauf([(0, "#A8DDBE", 1), (1, "#E3F3D2", 1)]); o = d + rect(0, 0, B, H, v) + schein(560, 230, 420, "#FFF3C9", .9) + kreis(560, 230, 205, "#FFE3A3")
    o += huegel(430, "#A5DBBB", 26, 1) + huegel(480, "#7CC79E", 26, 3) + "".join(tanne(x, 470, q, "#7CC79E", "#69B78D") for x, q in ((60, .7), (120, 1), (860, .9), (915, .6)))
    o += "".join(linie(f"M{x} {y}Q{x+9} {y-10} {x+18} {y}Q{x+27} {y-10} {x+36} {y}", F4, 4) for x, y in ((150, 110), (206, 86), (816, 96)))
    o += linie("M-20 456C240 424 560 444 980 384", "#7A4E35", 30) + linie("M-20 466C240 436 560 454 980 396", BRAUN_D, 11) + linie("M700 420C760 384 790 344 800 294", "#7A4E35", 14) + linie("M60 442C200 428 300 428 420 432", "#9A6A4A", 5)
    for a in ((800, 296, 110, 30, -70), (796, 320, 110, 30, -10), (780, 350, 100, 26, -120), (120, 440, 120, 32, -130), (150, 440, 110, 30, -60), (60, 446, 100, 28, -160)): o += blatt(*a)
    o += "".join(kreis(x, y, 13, ROT) + kreis(x-4, y-4, 4, ROT_H) for x, y in ((742, 432), (768, 440), (752, 456)))
    b = pfad("M336 196C336 122 398 84 462 92C530 100 556 150 590 190C640 240 690 270 700 330C640 372 560 400 480 392C384 384 336 300 336 196Z", "#8A6A50")
    o += pfad("M640 290L816 350L796 392L610 352Z", "#5B4333") + pfad("M660 318L806 372L796 392L610 352Z", "#4A3528") + b
    o += in_form(b, ell(440, 372, 150, 112, CREME) + ell(470, 410, 130, 60, "#E9D6B4") + ell(388, 226, 112, 132, "#F0702F", -8) + ell(364, 246, 78, 112, "#F78A45", -8) + "".join(linie(f"M{x} {y}q7 9 14 0", "#E06224", 4) for x, y in ((380, 270), (410, 290), (372, 304), (430, 262), (400, 326), (440, 310))))
    o += pfad("M470 210C540 190 640 260 716 344C620 372 480 350 470 210Z", "#6B4F3C") + pfad("M500 236C570 236 640 290 716 344C620 356 520 330 500 236Z", "#5B4333") + linie("M516 262C566 272 620 306 664 332M526 292C566 306 600 322 634 338", "#7F6049", 5)
    o += kreis(398, 166, 14, "#231A17") + kreis(393, 160, 5, "#fff") + pfad("M342 172L282 190L340 204Z", "#3A2F2A") + pfad("M282 190L340 188V204Z", "#241C19")
    o += linie("M470 388V438M512 390V436", "#5B4333", 9) + linie("M456 440H486M498 438H528", "#5B4333", 8)
    # Vordergrund: dunkle Zweige rahmen das Bild
    return o + "".join(blatt(*a, "#1F6B57", F4) for a in ((-20, 60, 150, 40, 20), (-20, 40, 130, 34, -18), (10, 0, 140, 36, 58), (980, 520, 170, 44, -150), (980, 540, 150, 40, -175), (940, 560, 150, 40, -120)))


# ---------- Insekten, Winter, Weltraum, Feuer, Kinderrechte, Obst ----------

@bild("insekten-bienen", (285, 0, 540, 540))
def biene():
    d, v = verlauf([(0, "#A9E0C2", 1), (1, "#E9F2C4", 1)]); o = d + rect(0, 0, B, H, v) + schein(300, 150, 460, "#FFF2B8", .95)
    # Waben, nach rechts oben dichter
    def sechs(x, y, r, f, e=""): return pfad("M" + "L".join(f"{x + r*cos(pi/6 + i*pi/3):.0f} {y + r*sin(pi/6 + i*pi/3):.0f}" for i in range(6)) + "Z", f, e)
    for zeile, spalten in enumerate(((0, 1, 2, 3, 4), (0, 1, 2, 3), (0, 1, 2), (0, 1), (0,), (0,))):
        for sp in spalten:
            x = 930 - sp*90 - (45 if zeile % 2 else 0); y = 30 + zeile*78
            voll = (sp + zeile) % 3 != 1
            o += sechs(x, y, 49, "#EDB548") + sechs(x, y, 40, "#F7C95C" if voll else "#D9962B") + (in_form(sechs(x, y, 40, "#000"), ell(x+6, y+14, 44, 34, "#F2B53A") + ell(x-16, y-18, 12, 6, "#FFE9AE", -30)) if voll else in_form(sechs(x, y, 40, "#000"), ell(x+10, y+12, 40, 38, "#C07F1F")))
    o += huegel(470, "#8CCF9F", 24, 1) + huegel(515, "#5DB37F", 18, 3)
    # Sonnenhut, auf dem die Biene sitzt
    o += linie("M400 560C396 520 398 480 400 440", GRUEN_D, 20) + blatt(398, 520, 190, 34, -14, GRUEN, GRUEN_D) + blatt(398, 530, 170, 32, 192, GRUEN, GRUEN_D)
    bl = ""
    for w, l in ((168, 220), (12, 220), (152, 214), (28, 214), (134, 190), (46, 190), (114, 168), (66, 168), (90, 160)):
        bl += g(pfad(f"M0 -26C{l*.3:.0f} -46 {l*.8:.0f} -42 {l} -14Q{l+10} 0 {l} 12C{l*.8:.0f} 42 {l*.3:.0f} 40 0 26Z", "#E0709F" if w > 90 else "#C9557F") + pfad(f"M0 4C{l*.3:.0f} 14 {l*.7:.0f} 16 {l*.94:.0f} 6C{l*.8:.0f} 40 {l*.3:.0f} 40 0 26Z", "#B84874", 'opacity=".55"') + linie(f"M60 -12C{l*.5:.0f} -18 {l*.7:.0f} -14 {l*.86:.0f} -8", "#F29BBE", 5), 400, 432, 1, w)
    o += bl
    kopf = pfad("M250 440C256 368 330 346 400 346C470 346 544 368 550 440C500 474 300 474 250 440Z", "#C65A1E")
    o += kopf + in_form(kopf, ell(350, 372, 130, 60, "#E27A2A") + "".join(pfad(f"M{x-6} {y}L{x} {y-19}L{x+6} {y}Z", "#F7A93B" if (x+k) % 3 else "#FFC75E") for k, y in enumerate(range(372, 466, 15)) for x in range(256 + (k % 2)*11, 552, 22)))
    o += schatten(450, 372, 130, 18, "#5B1F08", .28)
    # Biene: 4 Flügel, 6 Beine, alles sitzt am Brustteil
    DK, DK2, FELL, FELL2, FELLH = "#4A2C1C", "#33190F", "#C98A35", "#A66A22", "#EDBE6B"
    fl = lambda x, y, l, br, w, a, adern: g(pfad(f"M0 0C{l*.2:.0f} {-br} {l*.8:.0f} {-br*1.2:.0f} {l} {-br*.2:.0f}C{l*1.02:.0f} {br*.6:.0f} {l*.5:.0f} {br*.8:.0f} 0 0Z", "#F4FBFF", f'opacity="{a}"') + "".join(linie(a_, "#8FA9BD", 3, 'opacity=".75"') for a_ in adern), x, y, 1, w)
    gr = ("M4 -2C60 -34 140 -52 232 -34", "M4 0C80 -14 150 -20 238 -8", "M96 -18L118 -44M150 -20L166 -48M120 -14C150 4 170 12 180 20")
    kl = ("M4 0C50 -16 110 -24 160 -12", "M60 -14C90 2 110 8 126 12")
    o += fl(494, 196, 250, 60, -74, .62, gr) + fl(520, 200, 172, 44, -50, .62, kl)
    bein = lambda pts, f, w: linie("M" + "L".join(f"{a} {b}" for a, b in pts), f, w)
    for p in (((470, 292), (430, 318), (416, 352), (396, 356)), ((506, 300), (520, 330), (508, 360), (490, 364)), ((540, 296), (592, 318), (590, 366), (572, 380))): o += bein(p, DK2, 10)
    hl = pfad("M544 226C610 176 720 196 772 262C800 300 806 330 800 342C770 352 690 366 620 344C560 324 530 280 544 226Z", "#D9952F")
    o += hl + in_form(hl, "".join(pfad(f"M{x} 150C{x+44} 210 {x+30} 300 {x-22} 390H{x+18}C{x+72} 300 {x+86} 210 {x+40} 150Z", DK) for x in (584, 652, 718)) + pfad("M770 200L820 260V360H752C786 320 790 270 770 200Z", DK) + pfad("M540 320C620 352 720 340 810 300V400H540Z", "#1B0E08", 'opacity=".28"') + linie("M580 222C640 200 700 214 742 250", "#FFE2A0", 9, 'opacity=".7"'))
    # Brust, pelzig
    zack = lambda x, y, a, b, n, t, f: pfad("M" + "L".join(f"{x + (a + (t if i % 2 else 0))*cos(2*pi*i/n):.0f} {y + (b + (t if i % 2 else 0))*sin(2*pi*i/n):.0f}" for i in range(n)) + "Z", f)
    br = zack(500, 246, 76, 68, 110, 5, FELL); o += br + in_form(br, ell(530, 290, 90, 58, FELL2) + ell(476, 212, 44, 24, FELLH, -24) + "".join(linie(f"M{x} {y}l5 11", FELLH if y < 240 else "#8A5518", 4) for x, y in ((452, 232), (474, 246), (500, 226), (524, 244), (548, 230), (490, 272), (516, 278), (460, 270), (540, 268), (504, 252))))
    # vordere Beine, hinten mit Pollenhöschen
    o += bein(((462, 296), (420, 330), (392, 340), (372, 368)), DK, 13) + bein(((496, 306), (486, 344), (464, 356), (452, 380)), DK, 13)
    o += bein(((532, 298), (572, 326), (548, 372), (536, 392)), DK, 14) + ell(564, 350, 17, 25, GELB, 24) + ell(558, 342, 7, 11, GELB_H, 24)
    # Kopf
    ko = pfad("M424 206C452 214 462 252 446 288C430 320 396 326 380 306C362 282 366 224 390 208C402 200 414 202 424 206Z", DK)
    o += ko + in_form(ko, ell(442, 296, 44, 50, DK2)) + zack(442, 236, 12, 30, 26, 6, FELL)
    o += ell(404, 252, 17, 32, "#1C0F0C", 10) + ell(399, 238, 5, 10, "#FFFFFF", 14, 'opacity=".8"') + linie("M388 212C372 186 356 180 330 186M402 206C392 174 376 160 348 158", DK, 8) + linie("M384 312C374 330 368 340 362 352", DK, 8)
    o += fl(504, 200, 262, 64, -42, .84, gr) + fl(536, 214, 186, 46, -18, .84, kl)
    # Zweiter Blick: eine Sammlerin fliegt an
    mini = ell(0, 0, 20, 12, "#D9952F", 8) + rect(-4, -11, 6, 22, DK, 2) + rect(8, -9, 5, 18, DK, 2) + kreis(-20, -2, 9, FELL2) + kreis(-29, 0, 6, DK) + ell(-8, -17, 7, 15, "#F4FBFF", 24, 'opacity=".9"') + ell(-18, -17, 6, 14, "#F4FBFF", -10, 'opacity=".9"')
    return o + g(mini, 150, 130, 1.2, 8) + linie("M190 124C236 104 250 140 224 146C200 150 206 112 262 96", "#FFFFFF", 4, 'stroke-dasharray="2 12" opacity=".9"')

@bild("tiere-winter", (190, 0, 540, 540))
def winter():
    d, v = verlauf([(0, "#9DB6E8", 1), (.65, "#F3D3DC", 1), (1, "#FFE9D6", 1)]); o = d + rect(0, 0, B, H, v) + schein(770, 130, 260, "#FFF7E0", .9) + kreis(770, 130, 44, "#FFF3CF")
    o += huegel(270, "#C9D8F2", 34, 2)
    for x, y, s in ((40, 300, .8), (110, 312, 1.1), (640, 290, .62), (700, 296, .82), (890, 304, 1.2), (820, 300, .75)):
        o += tanne(x, y, s, "#6C93B5", "#547A9E") + g(pfad("M0 -170L30 -112L12 -120L0 -108L-14 -120L-30 -112ZM-46 -64L-30 -84L-10 -74L8 -86L30 -80L46 -64L20 -70L0 -60L-20 -70Z", "#FFFFFF"), x, y, s)
    o += huegel(322, "#EAF1FC", 22, 1)
    # Reh
    R, R2 = "#A9785A", "#8A5E45"
    reh = "".join(linie(p, f, 11) for p, f in (("M-46 -80L-52 -36L-48 2", R2), ("M38 -84L46 -40L42 2", R2), ("M-60 -84L-70 -40L-64 6", R), ("M52 -84L56 -40L56 6", R)))
    k = pfad("M-84 -118C-70 -144 -10 -136 30 -142C44 -166 50 -190 54 -208L82 -204C84 -176 82 -140 72 -112C64 -80 30 -76 0 -80C-40 -76 -72 -76 -80 -92Z", R)
    reh += k + in_form(k, pfad("M-90 -92C-40 -100 30 -84 90 -130V-60H-90Z", R2)) + ell(-84, -106, 9, 15, "#FFFFFF", 10)
    reh += pfad("M54 -212C58 -236 88 -240 98 -222L124 -206C128 -198 122 -192 114 -192L84 -190C66 -190 54 -198 54 -212Z", R) + pfad("M112 -207L124 -206C128 -198 122 -192 116 -192Z", "#33241E") + kreis(90, -216, 4.5, "#241815") + ell(52, -234, 8, 22, R, -38) + ell(70, -240, 8, 21, R2, 6)
    o += schatten(150, 352, 90, 10, "#5C78A8", .3) + g(reh, 140, 348, .92)
    z = random.Random(8); o += "".join(kreis(z.randint(10, 950), z.randint(10, 340), z.choice((2.5, 3.5, 5)), "#FFFFFF") for _ in range(40))
    # Boden im Schnitt
    o += pfad("M-10 372C140 356 300 380 480 376C660 372 820 356 970 374V560H-10Z", "#FFFFFF") + pfad("M-10 402C140 388 300 408 480 404C660 402 820 390 970 402V560H-10Z", ERDE) + pfad("M-10 480C200 462 380 500 560 484C740 470 860 492 970 480V560H-10Z", ERDE_D)
    o += koerner([ERDE_H, "#55301E", "#A9846A"], 40, 0, 950, 424, 532, 5)
    # Laubhaufen mit Schneehaube
    o += pfad("M206 396C214 250 320 116 486 112C650 110 752 250 766 396Z", "#FFFFFF") + pfad("M640 180C716 236 756 320 766 396H700C700 300 690 240 640 180Z", "#D5E2F6")
    haufen = pfad("M232 404C244 280 340 158 486 154C628 154 728 280 740 404C640 420 330 420 232 404Z", "#8E4F26"); z = random.Random(4); lb = ""
    for i in range(120):
        t = pi + z.random()*pi; q = .74 + z.random()*.3; x, y = 486 + cos(t)*238*q, 400 + sin(t)*236*q
        lb += blatt(round(x), round(y), z.randint(38, 60), z.randint(10, 15), z.randint(0, 360), *z.choice(((ORANGE, ORANGE_D), ("#C9692B", "#A84F1D"), ("#E0A03A", "#C07F24"), ("#9C5A2C", "#7D431E"), ("#B8472B", "#94341F"))))
    o += haufen + in_form(haufen, lb)
    hoehle = pfad("M306 398C306 296 388 226 488 226C590 226 668 298 668 398C600 416 370 416 306 398Z", "#3A2014"); o += hoehle + in_form(hoehle, schein(450, 330, 190, "#F2A65A", .5))
    # Igel, zusammengerollt
    zack = lambda a, b, n, t, f, x=0, y=0: pfad("M" + "L".join(f"{x + (a+(t if i%2 else 0))*cos(2*pi*(i+.35*(i%2))/n):.0f} {y + (b+(t if i%2 else 0))*sin(2*pi*(i+.35*(i%2))/n):.0f}" for i in range(n)) + "Z", f)
    ig = zack(126, 86, 76, 20, "#4F3527") + zack(112, 74, 64, 14, "#6E4B36", -4, -4)
    for ring, (a, b, n) in enumerate(((98, 62, 30), (76, 46, 22), (52, 30, 14))):
        for i in range(n):
            t = 2*pi*(i + ring*.5)/n
            if ring < 2 and .55*pi < t < 1.12*pi: continue
            x, y = a*cos(t)-2, b*sin(t)-6; ig += linie(f"M{x:.0f} {y:.0f}l{15*cos(t):.0f} {13*sin(t):.0f}", "#D9B48A" if cos(t) < .3 and sin(t) < .5 else "#A37B59", 4.5)
    ig += pfad("M-112 30C-112 -14 -72 -34 -36 -16C-6 0 0 40 -22 62C-56 82 -110 74 -112 30Z", "#D8AE84") + pfad("M-112 34C-90 60 -46 56 -12 26C-4 44 -10 56 -22 62C-56 82 -110 74 -112 34Z", "#BF9068")
    ig += pfad("M-60 38C-96 26 -134 40 -140 56C-134 68 -96 74 -66 66Z", "#D8AE84") + pfad("M-138 58C-118 66 -90 68 -62 60L-66 66C-96 74 -134 68 -138 58Z", "#BF9068") + ell(-140, 54, 11, 9, "#2B1A15") + kreis(-143, 51, 3, "#fff") + linie("M-98 38q9 9 20 3", "#3A241B", 5) + linie("M-116 62q10 5 20 2", "#8E5F42", 4) + ell(-46, 2, 17, 15, "#BF9068") + ell(-46, 4, 10, 8, "#E8BFA0") + ell(-72, 74, 20, 9, "#BF9068")
    o += "".join(blatt(x, y, l, 14, w, *f) for x, y, l, w, f in ((330, 404, 70, -30, (ORANGE, ORANGE_D)), (600, 410, 74, -150, ("#C9692B", "#A84F1D")), (640, 404, 60, -100, ("#E0A03A", "#C07F24"))))
    o += in_form(rect(200, 100, 600, 306, "#000"), g(ig, 498, 322, 1)) + "".join(blatt(x, y, l, 15, w, *f) for x, y, l, w, f in ((330, 408, 80, -8, ("#E0A03A", "#C07F24")), (420, 416, 84, -16, ("#C9692B", "#A84F1D")), (520, 412, 78, 4, (ORANGE, ORANGE_D)), (580, 416, 84, -14, ("#B8472B", "#94341F")), (380, 418, 70, 188, ("#B8472B", "#94341F"))))
    # Erdkröte in ihrer Höhle
    o += ell(842, 470, 84, 44, "#3F2113") + g(pfad("M-52 26C-58 -4 -30 -26 4 -24C24 -34 46 -22 50 -4C56 10 48 24 34 28Z", "#8C7A4C") + pfad("M-52 26C-40 8 10 14 52 4C52 18 46 26 34 28Z", "#6F6039") + ell(-34, 20, 24, 11, "#7D6C42", -14) + linie("M30 -14q7 5 13 0", "#33291A", 4) + "".join(kreis(a, b, 3.5, "#6F6039") for a, b in ((-20, -8), (-4, -14), (6, -4), (-32, 0))) + linie("M34 8q8 1 14 -4", "#4F4426", 3.5) + ell(26, 26, 14, 6, "#7D6C42"), 842, 478, 1.15)
    # Hasenspur und Flocken
    o += "".join(ell(x, y, 6, 3, "#A9BFE4") for a, b in ((800, 352), (850, 340), (902, 346)) for x, y in ((a, b), (a+12, b-5), (a+24, b+1), (a+27, b-7)))
    return o

@bild("sonnensystem", (76, -150, 700, 830))
def planeten():
    d, v = verlauf([(0, "#141B45", 1), (1, "#2B2A66", 1)], "schraeg"); o = d + rect(0, -170, B, 860, v) + schein(620, 470, 380, "#5A3F9A", .55) + schein(820, 60, 300, "#2D6A9A", .45) + "".join(kreis(z0.randint(150, 950), z0.randint(-140, 670), z0.choice((1.2, 1.6, 2, 3)), "#DDE4FF") for z0 in [random.Random(5)] for _ in range(116))
    X, Y = -150, 275
    bahnen = (302, 356, 420, 486, 610, 748, 910, 1026)
    o += "".join(f'<circle cx="{X}" cy="{Y}" r="{r}" fill="none" stroke="#8FA0E8" stroke-opacity=".38" stroke-width="2.5"/>' for r in bahnen)
    z = random.Random(3)
    for i in range(130):
        t, r = (z.random()-.5)*1.7, 522 + z.random()*24; o += kreis(X + r*cos(t), Y + r*sin(t), z.choice((1.5, 2, 3, 4)), z.choice(("#B7A58F", "#8E7F78", "#D3C3A8")))
    # Sonne
    o += schein(X, Y, 520, "#FFB43A", .7) + kreis(X, Y, 250, "#FFD65C") + kreis(X, Y, 268, "#FFB52E", 'opacity=".5"') + kreis(X, Y, 246, "#FFC93F")
    o += in_form(kreis(X, Y, 246, "#000"), ell(X+150, Y-70, 74, 24, "#FFDE7E", 50) + ell(X+178, Y+76, 58, 17, "#FFB52E", -50) + ell(X+216, Y+2, 13, 40, "#FFE9A6") + ell(X+120, Y+166, 60, 18, "#FFDE7E", -30))
    def planet(i, w, r, f, innen="", ring=False):
        t = w*pi/180; x, y = X + bahnen[i]*cos(t), Y + bahnen[i]*sin(t); k = kreis(0, 0, r, f)
        # die Nachtseite liegt immer von der Sonne weg
        nacht = g(pfad(f"M0 {-r*1.3:.0f}C{r*.62:.0f} {-r*.6:.0f} {r*.62:.0f} {r*.6:.0f} 0 {r*1.3:.0f}H{r*1.5:.0f}V{-r*1.3:.0f}Z", "#0E1238", 'opacity=".5"'), 0, 0, 1, w)
        return g(k + in_form(k, innen + nacht), x, y)
    o += planet(0, -20, 11, "#B9A79A", kreis(-3, 3, 3, "#93827A")) + planet(1, 21, 20, "#EFC27A", ell(-4, -6, 22, 4, "#F9DDA8", -16) + ell(2, 7, 22, 4, "#DBA055", -16))
    t = -17*pi/180; ex, ey = X + 420*cos(t), Y + 420*sin(t)
    o += f'<circle cx="{ex:.0f}" cy="{ey:.0f}" r="38" fill="none" stroke="#C9D3FF" stroke-opacity=".5" stroke-width="2" stroke-dasharray="3 6"/>'
    o += planet(2, -17, 23, "#3F8FE0", pfad("M-20 -12C-10 -22 4 -20 6 -12C2 -4 -6 -6 -6 2C-12 4 -20 0 -20 -12ZM0 4C10 0 16 6 12 14C8 22 2 20 2 14Z", "#4FB878") + ell(0, -22, 12, 4, "#fff") + ell(-6, 12, 10, 2.5, "#fff", -12, 'opacity=".8"')) + kreis(ex+27, ey-27, 7, "#DAD7D0") + kreis(ex+25, ey-26, 2, "#B0ACA6")
    o += planet(3, 15, 15, "#D9623A", ell(-2, 5, 10, 3, "#B24A28", 14) + ell(0, -14, 6, 3, "#FCE9DD"))
    o += planet(4, 12.5, 76, "#E3B98C", "".join(ell(0, y, 84, h, f) for y, h, f in ((-62, 10, "#C08C63"), (-38, 10, "#F3DDBD"), (-19, 8, "#B9764D"), (0, 8, "#F6E6CD"), (20, 11, "#C98B5E"), (44, 8, "#F0D3AC"), (64, 9, "#B07A55"))) + ell(-22, 24, 21, 12, "#D3573A") + ell(-24, 22, 12, 6, "#E9785A"))
    # Saturn: Ring hinten, Kugel, Ring vorn
    t = -11.5*pi/180; sx, sy = X + 806*cos(t), Y + 806*sin(t)
    ring = lambda auf: "".join(f'<path d="M{-a} 0A{a} {a*.3:.0f} 0 0 {auf} {a} 0" fill="none" stroke="{f}" stroke-width="{w}"/>' for a, w, f in ((104, 16, "#E8CF9E"), (87, 9, "#B9935F"), (120, 6, "#CDAA74")))
    kugel = kreis(0, 0, 58, "#EFCB8B"); innen = "".join(ell(0, y, 66, h, f, 0) for y, h, f in ((-40, 9, "#D9A862"), (-14, 7, "#F9E3B4"), (10, 8, "#DDB06C"), (38, 8, "#F6DBA4"))) + ell(0, 18, 116, 34, "#8D6636", 0, 'opacity=".28"')
    o += g(ring(1) + kugel + in_form(kugel, innen + pfad("M6 -80C36 -36 36 36 6 80H90V-80Z", "#0E1238", 'opacity=".46"')) + ring(0), sx, sy, 1, -17)
    o += planet(6, 11.5, 34, "#9FE0E4", ell(-8, -12, 26, 6, "#C9F2F2", -20)) + planet(7, -4, 32, "#4C74E0", ell(-6, -8, 26, 4, "#7FA0F5", -10) + ell(2, 9, 9, 5, "#2F52B8"))
    # Zweiter Blick: ein Komet, sein Schweif zeigt von der Sonne weg
    d, v = verlauf([(0, "#E8F6FF", .9), (1, "#8FD0FF", 0)], "waagerecht")
    return o + d + g(pfad("M0 -8C60 -22 130 -24 190 -30C140 0 80 14 0 8Z", v) + kreis(0, 0, 9, "#F4FBFF"), 330, 494, 1, 17)

@bild("feuer", (215, 0, 540, 540))
def feuer():
    d, v = verlauf([(0, "#131A3F", 1), (.7, "#33305F", 1), (1, "#6B3F5E", 1)]); o = d + rect(0, 0, B, H, v) + sterne(34, 220, 9) + kreis(150, 92, 38, "#FFEFC2") + kreis(168, 82, 34, "#1D2349")
    for x, s in ((-6, 1.5), (90, 1.15), (180, .9), (770, .9), (850, 1.3), (950, 1.65)): o += tanne(x, 420, s*1.1, "#26305E", "#1B2349")
    o += schein(480, 300, 430, "#FF9A3A", .75)
    for x, s in ((36, 1.05), (250, .7), (704, .72), (910, 1)): o += tanne(x, 436, s*1.1, "#3A3C5F", "#242A4F")
    o += huegel(432, "#3D3350", 10, 1) + in_form(huegel(432, "#000", 10, 1), schein(480, 452, 420, "#FF8A2E", .75)) 
    # Rauch und Funken
    z = random.Random(12)
    for i in range(38):
        y = z.randint(24, 330); s = 30 + (330-y)*.42; o += kreis(480 + z.uniform(-s, s), y, z.choice((2.5, 3.5, 5)), z.choice(("#FFD46B", "#FF9F43", "#FFE9AE")))
    stein = lambda x, y, a, b, w=0: ell(x+6, y+b*.75, a, b*.45, "#160F22", 0, 'opacity=".4"') + (s := ell(x, y, a, b, "#8B7F8E", w)) + in_form(s, ell(x + (480-x)*.05, y+b*.9, a*1.2, b, "#5B5068") + ell(x + (480-x)*.1, y-b*.72, a*.7, b*.4, "#F2A868", w))
    o += "".join(stein(480 + 176*cos(t), 446 + 44*sin(t), 36, 24) for t in [pi*(1.04 + i*.92/5) for i in range(6)])
    o += ell(480, 454, 160, 38, "#2A1A24") + ell(480, 456, 130, 27, "#7A2A1C") + ell(480, 456, 92, 18, "#E2571F")
    scheit = lambda x, y, l, w, r=17: g(rect(0, -r, l, 2*r, BRAUN, 6) + rect(0, r*.2, l, r*.8, "#4A2817", 5) + linie(f"M24 {-r*.45}H{l*.55}M{l*.4} {-r*.05}H{l*.8}", "#B06F45", 3.5) + ell(0, 0, r*.5, r, HOLZ_H) + ell(0, 0, r*.28, r*.6, HOLZ), x, y, 1, w)
    o += scheit(604, 470, 200, -142) + scheit(356, 470, 200, -38)
    # Flammen von außen nach innen, jede mit eigener Zunge
    o += pfad("M480 470C390 472 344 424 352 360C358 312 396 292 398 236C424 258 432 284 430 306C446 270 452 190 508 104C512 164 534 194 556 226C566 214 568 196 566 178C598 216 624 288 616 356C612 430 570 470 480 470Z", "#EE5327")
    o += pfad("M592 230C612 270 622 310 616 356C612 430 570 470 480 470C560 440 602 360 592 230Z", "#CF3D1E")
    o += pfad("M482 470C410 470 376 430 384 378C390 344 412 330 414 300C436 318 440 338 438 356C456 316 464 250 502 190C506 244 528 262 540 300C548 292 552 282 552 270C576 304 588 344 582 386C574 440 542 470 482 470Z", "#FB8C2C")
    o += pfad("M482 470C432 470 408 440 414 404C418 380 434 372 438 352C452 364 454 376 454 388C466 358 474 320 496 280C502 318 520 338 528 362C534 356 536 350 536 342C552 364 558 390 552 414C546 450 524 470 482 470Z", "#FFC23F")
    o += pfad("M484 470C454 470 442 448 446 426C450 410 460 404 462 390C472 398 474 408 476 414C482 394 488 372 498 352C504 380 520 398 520 424C520 452 508 470 484 470Z", "#FFF1BC") + pfad("M410 200C396 184 398 164 412 144C424 166 426 184 410 200Z", "#FB8C2C") + pfad("M570 136C560 122 562 110 574 94C582 112 582 124 570 136Z", "#FFC23F")
    o += scheit(372, 480, 216, -4, 19) + linie("M392 463L580 450", "#FFB35C", 6, 'opacity=".7"')
    o += "".join(stein(480 + 196*cos(t), 456 + 56*sin(t), 42, 30) for t in [pi*(-.02 + i*1.04/7) for i in range(8)])
    # Stockbrot, Eimer mit Wasser steht bereit
    o += linie("M-10 336C90 330 220 322 330 300", "#6B4128", 12) + linie("M-10 333C90 327 220 319 330 297", "#C88A55", 4) + "".join(ell(338 - i*17, 299 + i*2.6, 11, 21, "#E9B26A" if i % 2 else "#F5CB8A", 18) for i in range(5)) + ell(342, 290, 7, 10, "#FFE9BE", 18)
    o += schatten(800, 520, 92, 13, "#0D0A1C", .45)
    eimer = pfad("M724 398H872L852 514C850 524 746 524 744 514Z", "#4E7FD8"); o += linie("M728 400C740 306 856 306 868 400", "#C3CCD3", 7) + eimer + in_form(eimer, rect(812, 380, 80, 160, "#2B4A96") + pfad("M724 398H752L768 524H740Z", "#FFB56B", 'opacity=".75"') + rect(720, 436, 160, 9, "#2B4A96", 0, 'opacity=".6"'))
    return o + ell(798, 398, 75, 17, "#DDE7F2") + ell(798, 400, 66, 12.5, "#4DB2D6") + ell(778, 398, 26, 4, "#FFD9A0")

@bild("kinderrechte", (215, 0, 540, 540))
def schirm():
    d, v = verlauf([(0, "#8FC9D6", 1), (1, "#D9F1DF", 1)]); o = d + rect(0, 0, B, H, v) + schein(480, 330, 420, "#FFF6D0", .95)
    z = random.Random(6)
    for i in range(46):
        x, y = z.randint(0, 950), z.randint(0, 470)
        if not (110 < x < 850 and y > 60): o += linie(f"M{x} {y}l-7 24", "#FFFFFF", 4, 'opacity=".7"')
    o += wolke(70, 64, 1.1, "#EAF6F8", 1) + wolke(900, 50, 1.2, "#EAF6F8", 1) + huegel(440, "#9AD6AE", 20, 1) + huegel(478, "#6CC08E", 12, 3)
    o += ell(480, 508, 380, 30, F4, 0, 'opacity=".2"')
    # Stock mit Krücke, hinter den Kindern
    o += linie("M480 60V470", "#8A5030", 13) + linie("M484 60V470", "#5F3522", 5)
    # Schirm: sieben Bahnen, jede ein Recht
    ox, oy, spitze = 480, 236, 34; xs = [104, 176, 288, 410, 550, 672, 784, 856]
    farb = [("#E9553D", 0), ("#F58A2C", 0), ("#F9BC3C", 0), ("#3FA36C", 0), ("#2C8C8C", 0), ("#5C8BE4", 0), ("#6A4C98", 0)]
    unter = pfad("M104 236Q480 300 856 236Q480 214 104 236Z", "#1F3F52", 'opacity=".55"'); o += unter
    kante = lambda x: f"C{480 + (x-480)*.52:.0f} {spitze+8} {x + (480-x)*.10:.0f} {spitze+96} {x} {oy}"
    bahnen = ""
    for i, (f, _) in enumerate(farb):
        a, b = xs[i], xs[i+1]; tief = 24 if i in (2, 3, 4) else 20 if i in (1, 5) else 12
        zurueck = f"C{a + (480-a)*.10:.0f} {spitze+96} {480 + (a-480)*.52:.0f} {spitze+8} 480 {spitze}"
        bahnen += pfad(f"M480 {spitze}{kante(b)}Q{(a+b)/2:.0f} {oy-tief} {a} {oy}{zurueck}Z", f)
    form = pfad(f"M480 {spitze}{kante(856)}L104 {oy}C{104+376*.10:.0f} {spitze+96} {480-376*.52:.0f} {spitze+8} 480 {spitze}Z", "#000")
    o += bahnen + in_form(form, pfad("M560 20C700 60 800 140 800 250H900V20Z", "#1B2440", 'opacity=".16"') + pfad("M470 30C330 50 210 110 150 206C230 96 350 56 470 46Z", "#FFFFFF", 'opacity=".28"'))
    o += linie("M480 34V14", "#8A5030", 10)
    W = "#FFFDF4"
    herz = lambda: pfad("M0 22C-34 -2 -22 -28 -2 -15L0 -13L2 -15C22 -28 34 -2 0 22Z", W)
    haus = pfad("M-24 0L0 -22L24 0H17V22H-17V0Z", W) + rect(-6, 6, 12, 16, "#E9553D")
    buch_ = pfad("M-28 -14C-16 -20 -6 -18 0 -12C6 -18 16 -20 28 -14V14C16 8 6 10 0 16C-6 10 -16 8 -28 14Z", W) + linie("M0 -10V14", "#F9BC3C", 4)
    ball = kreis(0, 0, 22, W) + pfad("M0 -10L10 -3L6 9H-6L-10 -3Z", "#3FA36C") + linie("M0 -10V-22M10 -3L21 -8M6 9L13 18M-6 9L-13 18M-10 -3L-21 -8", "#3FA36C", 4)
    blase = rect(-26, -20, 52, 34, W, 12) + pfad("M-12 10L-16 26L4 12Z", W) + "".join(kreis(x, -3, 4, "#2C8C8C") for x in (-12, 0, 12))
    apfel = pfad("M0 -10C-14 -20 -28 -8 -22 10C-18 24 -6 26 0 21C6 26 18 24 22 10C28 -8 14 -20 0 -10Z", W) + linie("M0 -10C0 -18 4 -22 8 -24", W, 5)
    noten = linie("M-10 14V-16L14 -21V9", W, 6) + ell(-16, 15, 9, 7, W, -16) + ell(8, 10, 9, 7, W, -16)
    for t, x, y, w, s in ((haus, 176, 186, -32, .8), (herz(), 256, 156, -24, 1), (buch_, 362, 138, -10, 1.15), (ball, 480, 134, 0, 1.2), (blase, 598, 138, 10, 1.15), (apfel, 704, 156, 24, 1), (noten, 786, 184, 34, .85)): o += g(t, x, y, s, w)
    # Kinder
    o += mensch(256, 410, .68, 3, "schwarz", "locken", (GELB, GELB_D), ((-104, -70, -118, -136), (76, -30, 84, 26)), hose=(BLAU_D, NACHT), blick=.6)
    o += mensch(704, 410, .68, 0, "rot", "zoepfe", (BLAU, BLAU_D), ((-78, -34, -92, 14), (104, -70, 118, -136)), hose=(GRUEN_D, "#1B5C46"), blick=-.6)
    o += mensch(578, 404, .73, 1, "schwarz", "kopftuch", (ORANGE, ORANGE_D), ((-112, -104, -127, -172), (76, -36, 84, 20)), hose=(LILA, LILA_D), blick=-.4, tuch=("#E46E8E", "#C24F72"))
    o += mensch(382, 404, .73, 4, "schwarz", "kurz", (TUERKIS, TUERKIS_D), ((-76, -36, -84, 20), (112, -104, 127, -178)), hose=("#B0673A", "#8A4C27"), blick=.4)
    # Kind im Rollstuhl, sitzt vorn in der Mitte
    r = rect(-62, -58, 124, 96, NACHT, 14) + linie("M-62 -52H-80M62 -52H80", "#2A3A5E", 9)
    r += ell(-80, 62, 17, 60, "#2E3550") + ell(-80, 62, 10, 50, METALL_D) + ell(-80, 62, 4, 40, "#6E7A90") + ell(80, 62, 17, 60, "#232941") + ell(80, 62, 10, 50, "#A9B4BE") + ell(80, 62, 4, 40, "#59647A")
    r += mensch(0, 14, .94, 2, "braun", "bob", (ROT, ROT_D), ((-84, -30, -78, 22), (84, -30, 78, 22)), brille=NACHT)
    r += rect(-58, 46, 116, 26, NACHT, 10) + pfad("M-52 34C-52 22 -6 22 -4 36L-8 100H-42Z", "#4C6FB8") + pfad("M52 34C52 22 6 22 4 36L8 100H42Z", "#3B5795") + rect(-50, 104, 100, 10, "#59647A", 5) + ell(-26, 100, 20, 11, CREME) + ell(26, 100, 20, 11, SAND) + kreis(-54, 112, 10, "#2E3550") + kreis(54, 112, 10, "#232941")
    o += g(r, 480, 432, .74)
    return o + gras(60, 540, 1, "#3E9C70") + gras(906, 542, 1.1, "#3E9C70") + "".join(kreis(x, y, 6, "#FFFFFF") + kreis(x, y, 2.5, GELB) for x, y in ((130, 510), (160, 524), (822, 520), (780, 530)))

@bild("obst-gemuese", (130, 0, 540, 540))
def marktkiste():
    d, v = verlauf([(0, "#A6DDBD", 1), (1, "#CFEFDB", 1)]); o = d + rect(0, 0, B, H, v) + schein(330, 190, 380, "#FFF8D8", .9)
    # Markise des Marktstands
    for i in range(11):
        x = i*92 - 26; f, f2 = ((ROT, ROT_D) if i % 2 == 0 else (CREME, SAND)); o += pfad(f"M{x} -10H{x+92}V50A46 34 0 0 1 {x} 50Z", f) + pfad(f"M{x} 34H{x+92}V50A46 34 0 0 1 {x} 50Z", f2, 'opacity=".7"')
    o += rect(0, 0, B, 540, "#1D5B4B", 0, 'opacity="0"') + rect(0, 420, B, 120, HOLZ) + rect(0, 420, B, 12, HOLZ_H) + linie("M0 470H960M0 516H960", HOLZ_D, 3, 'opacity=".5"')
    # hinten: Lauch, Möhren, Trauben, Kohl …
    for x, w in ((196, -14), (222, -4)): o += g(pfad("M-15 60V-120C-34 -150 -46 -190 -40 -226C-14 -204 -8 -176 0 -150C6 -190 20 -220 44 -236C44 -196 32 -150 15 -120V60Z", "#4FA66B") + pfad("M4 60V-120C10 -170 24 -210 44 -236C44 -196 32 -150 15 -120V60Z", GRUEN_D) + pfad("M-15 60V-110Q0 -90 15 -110V60Z", "#DCEBB6"), x, 300, .94, w)
    for x, y, w in ((560, 210, 24), (598, 226, 40)): o += g("".join(linie(f"M0 0Q{a*.4:.0f} -40 {a} -84", GRUEN if a < 0 else GRUEN_D, 6) + "".join(ell(a*q, -84*q, 11, 8, GRUEN if a < 0 else GRUEN_D, -40) for q in (.6, .75, .9, 1.02)) for a in (-34, -14, 8, 30)) + (k := pfad("M-24 0C-20 -14 20 -14 24 0C22 60 10 110 0 140C-10 110 -22 60 -24 0Z", ORANGE)) + in_form(k, rect(5, -20, 40, 180, ORANGE_D)) + linie("M-14 22h12M-10 48h10", "#C95F12", 4), x, y, 1.05, w)
    kohl = kreis(0, 0, 74, "#7CC46E"); o += g(kohl + in_form(kohl, ell(40, 26, 74, 78, "#4F9E50") + ell(-24, -22, 46, 44, "#A6DB8C") + linie("M-8 74C-14 20 -20 -20 -46 -58M-10 30C10 0 30 -14 58 -22M-12 10C-30 4 -50 6 -70 14", "#D9F0BE", 6)) , 342, 226)
    ku = "".join(ell(a, 0, b, 66, f) for a, b, f in ((-62, 36, "#F0852A"), (62, 36, "#C9591A"), (-32, 42, "#F79A3C"), (36, 42, "#DD6C17"), (0, 38, "#F58A2C"))); o += g(ku + pfad("M-9 -60C-10 -78 -16 -86 -22 -92L2 -98C4 -84 10 -74 11 -60Z", "#5F8B3A") + ell(-40, -26, 9, 20, "#FFC27D", 16), 466, 236, 1.05)
    o += g((k := pfad("M0 0C-26 14 -40 60 -34 104C-28 142 30 150 48 112C62 78 42 18 18 0Z", "#6A3F86")) + in_form(k, ell(48, 90, 38, 90, "#472560") + ell(-12, 70, 7, 34, "#A67CC4", 6)) + pfad("M-14 14C-8 -8 20 -12 32 12C20 8 14 20 8 26C2 16 -6 12 -14 14Z", "#4F9E50") + linie("M8 -2C6 -14 10 -22 18 -26", "#3E7F42", 9), 252, 212, 1, 12)
    # Tomaten, Birne, Gurke, Paprika vorn in der Kiste
    kugel = lambda x, y, r, f, f2, h: (k := kreis(x, y, r, f)) + in_form(k, ell(x+r*.7, y+r*.4, r*.85, r*1.1, f2)) + ell(x-r*.42, y-r*.42, r*.2, r*.13, h, -40)
    o += g((k := rect(-100, -25, 200, 50, "#4B9A55", 25)) + in_form(k, rect(-100, 4, 200, 30, "#2F7844")) + linie("M-74 -10H40", "#8CCB83", 5), 560, 318, 1, -14)
    o += g((k := pfad("M0 -64C16 -64 18 -40 24 -20C34 6 50 18 48 48C46 80 -46 80 -48 48C-50 18 -34 6 -24 -20C-18 -40 -16 -64 0 -64Z", "#D4D04A")) + in_form(k, ell(36, 30, 34, 70, "#A9A82E") + ell(-22, 30, 8, 20, "#F2EE9C", 14)) + linie("M0 -62C0 -76 6 -84 12 -88", BRAUN, 7) + blatt(4, -74, 40, 11, -24), 424, 300, 1.05, 10)
    for x, y, r in ((330, 306, 42), (506, 318, 40)): o += kugel(x, y, r, ROT, ROT_D, "#FFC1B0") + pfad(f"M{x} {y-r+6}l-24 -6l16 -4l-6 -14l14 10l12 -12l0 14l18 0l-14 10z", GRUEN_D)
    o += "".join(kugel(x, y, 19, "#7B4AA3", "#52307A", "#D7B8EE") for x, y in ((640, 262), (672, 258), (656, 288), (690, 284), (626, 292), (672, 314), (704, 308), (646, 318), (690, 334), (668, 340))) + linie("M664 250C664 234 672 226 684 220", BRAUN, 7) + blatt(668, 236, 60, 24, -160, "#7CC46E", "#4F9E50")
    # Kiste
    o += schatten(456, 470, 330, 22, "#3A2010", .3)
    for i, y in enumerate((334, 384)):
        o += rect(150, y, 600, 44, HOLZ_H, 5) + rect(150, y+30, 600, 14, "#D9A765", 5) + linie(f"M180 {y+14}H{420+i*40}M520 {y+20}H700", "#DDB077", 3.5)
    o += rect(150, 324, 42, 140, "#E0AE6C", 4) + rect(178, 324, 14, 140, HOLZ, 4) + rect(708, 324, 42, 140, "#D79F5B", 4) + rect(736, 324, 14, 140, HOLZ_D, 4) + "".join(kreis(x, y, 5, "#8A5A2C") for x in (168, 724) for y in (356, 406)) 
    o += rect(150, 336, 600, 0.1, HOLZ_D)
    # Vorn: halbierter Apfel mit Kernhaus
    o += schatten(300, 516, 170, 15, "#3A2010", .32)
    ap = "M0 -78C-34 -112 -112 -98 -114 -16C-116 58 -60 108 -22 104C-10 102 -6 96 0 96C6 96 10 102 22 104C60 108 116 58 114 -16C112 -98 34 -112 0 -78Z"
    ganz = pfad(ap, ROT); o += g(ganz + in_form(ganz, ell(70, 30, 80, 120, ROT_D) + ell(-62, -40, 14, 28, "#FFB7A3", 20)) + linie("M0 -76C0 -98 6 -112 16 -122", BRAUN_D, 10) + blatt(4, -92, 74, 22, -26), 214, 424, .82, -6)
    innen = pfad(ap, "#FFF6D9"); a = pfad(ap, ROT) + pfad(ap, ROT_D, 'transform="translate(9 3)"') + g(innen + in_form(innen, pfad("M20 -110C60 -40 60 60 10 120H130V-110Z", "#F5E4B2")), 0, 2, .91)
    a += f'<path d="M0 -58C-44 -56 -56 0 -40 40C-28 66 -8 66 0 80C8 66 28 66 40 40C56 0 44 -56 0 -58Z" fill="none" stroke="#DCCB84" stroke-width="4"/>' + linie("M0 -76V-52M0 80V92", "#C9B45F", 5)
    a += pfad("M-4 -30C-34 -20 -36 24 -6 40C-2 20 -2 -10 -4 -30Z", "#E3CE8B") + pfad("M4 -30C34 -20 36 24 6 40C2 20 2 -10 4 -30Z", "#D6BE75") + pfad("M-9 -14C-26 -2 -26 18 -12 30C-6 18 -5 0 -9 -14Z", "#6B3A20") + pfad("M9 -14C26 -2 26 18 12 30C6 18 5 0 9 -14Z", "#532A15") + ell(-17, 4, 2.5, 6, "#B07A50", 10)
    o += g(a + linie("M0 -76C-2 -96 -8 -108 -18 -118", BRAUN_D, 10), 352, 428, .96, 7)
    # Zweiter Blick: Schnecke auf dem Kistenrand
    o += g(pfad("M-34 0C-20 -10 16 -8 30 -10C34 -22 42 -26 48 -18C52 -8 44 0 30 0Z", "#E8C79A") + linie("M42 -22L40 -36M48 -20L54 -32", "#D3AC7A", 3.5) + kreis(-2, -20, 19, "#B0673A") + linie("M-2 -20a5 5 0 0 1 6 4a10 10 0 0 1 -16 2a13 13 0 0 1 18 -18", "#F0C088", 4), 610, 335, .95)
    # Körbchen mit Erdbeeren
    erd = lambda x, y, w: g((k := pfad("M0 30C-26 12 -30 -16 -12 -20C-4 -22 4 -22 12 -20C30 -16 26 12 0 30Z", ROT)) + in_form(k, ell(18, 4, 18, 34, ROT_D)) + "".join(ell(a, b, 1.6, 2.6, "#FFD98A") for a, b in ((-12, -6), (-4, 4), (4, -8), (10, 4), (0, 16))) + pfad("M-16 -24L-6 -20L0 -30L6 -20L16 -24L8 -14H-8Z", GRUEN), x, y, 1, w)
    o += schatten(850, 508, 92, 12, "#3A2010", .3) + "".join(erd(*a) for a in ((800, 420, -20), (842, 408, 8), (886, 418, 24), (822, 432, 10), (866, 434, -12), (908, 436, 16)))
    kb = pfad("M768 436H932L914 506H786Z", "#D9A765"); o += kb + in_form(kb, "".join(rect(764 + i*22 + (11 if j % 2 else 0), 440 + j*17, 13, 13, HOLZ_H, 3) for i in range(9) for j in range(4)) + pfad("M870 430H940V510H870Z", BRAUN, 'opacity=".22"')) + rect(760, 430, 180, 13, HOLZ_H, 6)
    return o


# ---------- Gewässer (Helfer mit a_) ----------

# ---------- Helfer ----------
def a_bez(p, n=14):
    """Punkte auf einer Kette kubischer Béziers: p = [start, c1, c2, ende, c1, c2, ende, ...]"""
    o = []
    for i in range(0, len(p)-1, 3):
        a, b, c, d = p[i:i+4]
        for k in range(n):
            t = k/n; u = 1-t
            o.append(tuple(u*u*u*a[j] + 3*u*u*t*b[j] + 3*u*t*t*c[j] + t*t*t*d[j] for j in (0, 1)))
    o.append(p[-1]); return o
def a_poly(pts, f, e=""): return pfad("M" + "L".join(f"{x:.0f} {y:.0f}" for x, y in pts) + "Z", f, e)
def a_band(p, breiten, f, e="", n=14, versatz=0):
    """Band entlang einer Bézierkette, Breite läuft durch die Liste breiten; versatz in Anteilen der Breite"""
    pts = a_bez(p, n); m = len(pts); l, r = [], []
    for i, (x, y) in enumerate(pts):
        x0, y0 = pts[max(0, i-1)]; x1, y1 = pts[min(m-1, i+1)]; dx, dy = x1-x0, y1-y0; q = math.hypot(dx, dy) or 1
        s = i/(m-1)*(len(breiten)-1); j = min(int(s), len(breiten)-2); w = breiten[j] + (breiten[j+1]-breiten[j])*(s-j)
        nx, ny = -dy/q, dx/q; cx, cy = x + nx*w*versatz, y + ny*w*versatz
        l.append((cx + nx*w/2, cy + ny*w/2)); r.append((cx - nx*w/2, cy - ny*w/2))
    return a_poly(l + r[::-1], f, e)
def a_himmel(farben, h=H):
    d, v = verlauf(farben); return d + rect(0, 0, B, h, v)

# ---------- gewaesser ----------
def a_baum(x, y, s=1, f="#2F8F62", f2="#226B4C"):
    return (ell(x+7*s, y+1*s, 13*s, 4.5*s, "#1B4A36", 0, 'opacity=".3"') + rect(x-2*s, y-8*s, 4*s, 9*s, BRAUN_D) + kreis(x, y-17*s, 12*s, f)
            + pfad(f"M{x:.0f} {y-29*s:.0f}A{12*s:.0f} {12*s:.0f} 0 0 1 {x:.0f} {y-5*s:.0f}Z", f2) + kreis(x-4*s, y-21*s, 3.5*s, "#6CC08E"))
def a_fichte(x, y, s=1, f="#24745A", f2="#1B5944"):
    return (pfad(f"M{x:.0f} {y-34*s:.0f}L{x+12*s:.0f} {y:.0f}H{x-12*s:.0f}Z", f) + pfad(f"M{x:.0f} {y-34*s:.0f}L{x+12*s:.0f} {y:.0f}H{x:.0f}Z", f2))
def a_haus(x, y, s=1, dach=ROT, dach2=ROT_D):
    return g(ell(12, 2, 34, 6, "#1B4A36", 0, 'opacity=".25"') + rect(-22, -24, 30, 25, CREME) + rect(8, -24, 18, 25, SAND) + pfad("M-27 -22L-7 -44L13 -22Z", dach) + pfad("M-7 -44H17L31 -22H13Z", dach2)
             + rect(-13, -13, 10, 14, BRAUN) + rect(12, -17, 9, 9, BLAU_D), x, y, s)

@bild("gewaesser", (150, 0, 600, 540))
def a_gewaesser():
    o = a_himmel([(0, "#6FC0EA", 1), (1, "#D5F2F0", 1)], 190) + sonne(640, 62, 34) + wolke(512, 58, .7) + wolke(890, 92, .9) + wolke(80, 46, .6)
    # ferne Bergkette
    o += pfad("M-10 170L70 112L130 148L440 96L520 142L585 112L680 160L760 130L860 164L970 138V200H-10Z", "#8FC3D6") + pfad("M440 96L520 142L500 150L470 130Z", "#77AFC6")
    # Land: in Stufen nach rechts unten abfallend
    o += pfad("M-10 176C150 150 300 168 460 160C640 150 800 172 970 162V550H-10Z", "#8FD08A")
    o += pfad("M-10 250C90 230 180 262 300 232C420 204 540 230 640 214C760 196 880 222 970 210V550H-10Z", "#77C47F")
    o += pfad("M-10 372C110 340 190 390 330 376C470 362 560 310 700 296C820 284 900 300 970 292V550H-10Z", "#62B772")
    # Felder
    def feld(pts, f, rille, n=5):
        (a, b, c, d) = pts; s = a_poly(pts, f)
        for i in range(1, n):
            t = i/n; p = (a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t); q = (d[0]+(c[0]-d[0])*t, d[1]+(c[1]-d[1])*t)
            s += linie(f"M{p[0]:.0f} {p[1]:.0f}L{q[0]:.0f} {q[1]:.0f}", rille, 3)
        return s
    o += feld(((600, 190), (694, 182), (722, 226), (622, 236)), "#F2CF5B", "#DDAF3C") + feld(((700, 182), (784, 190), (820, 236), (728, 228)), "#A9D665", "#8CBD4E") + feld(((792, 192), (900, 184), (948, 232), (828, 240)), "#C9975C", "#AD7B44")
    o += feld(((30, 392), (138, 378), (184, 444), (60, 468)), "#F2CF5B", "#DDAF3C", 6) + feld(((146, 380), (232, 392), (290, 452), (192, 444)), "#A9D665", "#8CBD4E", 5) + feld(((66, 476), (190, 452), (250, 540), (110, 552)), "#8CCB5E", "#74B348", 6)
    o += feld(((824, 250), (940, 244), (975, 300), (856, 310)), "#A9D665", "#8CBD4E")
    # Der Berg mit Quelle
    berg = pfad("M-20 300C30 250 80 160 128 98L176 40C184 30 194 30 202 40L262 112C274 106 284 108 292 118L346 180C378 214 400 232 438 244C340 280 160 320 -20 330Z", "#7E9C8E")
    o += berg + in_form(berg, pfad("M189 26L214 92L196 130L238 190L224 232L270 300H470V100Z", "#64827A") + pfad("M-20 262C60 236 130 264 210 240C280 220 360 236 450 226V330H-20Z", "#4FA06C") + pfad("M-20 290C80 262 160 292 260 266C330 250 400 252 450 244V340H-20Z", "#62B772"))
    schnee = pfad("M140 83L176 40C184 30 194 30 202 40L238 84L222 80L214 96L200 76L186 100L172 80L158 94L156 78Z", "#FFFFFF")
    o += schnee + in_form(schnee, pfad("M192 20L206 82L214 96L260 90L240 20Z", "#C9DEF2"))
    o += pfad("M262 112C274 106 284 108 292 118L308 137L294 134L286 144L276 128L264 134L256 118Z", "#F2F8FF")
    for x, y, s in ((34, 276, 1), (58, 262, .9), (82, 278, 1.1), (112, 262, .85), (138, 276, 1), (108, 292, 1.1), (320, 236, .9), (346, 232, 1.05), (372, 248, .9), (60, 300, 1.2), (292, 222, .7), (146, 238, .65), (122, 228, .6)): o += a_fichte(x, y, s)
    # Fluss: Bach aus der Quelle, See, Unterlauf bis zur Mündung
    ober = [(240, 176), (232, 204), (196, 214), (214, 242), (232, 270), (330, 250), (352, 286), (366, 312), (356, 326), (420, 322)]
    unter = [(516, 338), (584, 344), (592, 376), (540, 394), (478, 416), (452, 442), (512, 462), (580, 482), (660, 436), (752, 432)]
    for p, w in ((ober, (5, 9, 14, 24)), (unter, (26, 30, 40, 84))):
        o += a_band(p, [k+9 for k in w], "#E8D597")
    # Meer mit Strand, unten rechts
    kueste = "M970 318C900 322 868 360 800 376C736 392 724 420 696 446C664 478 600 486 560 550H970Z"
    o += pfad("M970 300C890 304 852 344 788 360C718 378 706 410 676 434C640 464 570 478 530 550H970Z", "#F6DFA6")
    o += pfad(kueste, "#35B7C9") + in_form(pfad(kueste, "#000"), pfad("M970 344C890 356 850 392 830 424C812 462 752 488 712 550H970Z", "#2A9DC0") + pfad("M970 396C910 408 872 436 852 470C832 510 800 524 786 550H970Z", "#2383B0") + pfad("M970 468C920 478 896 504 876 550H970Z", "#1D6E9E"))
    o += linie("M962 328C902 332 872 368 806 386M664 484C630 500 598 504 574 546", "#E8FBFF", 5, 'opacity=".85"')
    for x, y, l in ((880, 396, 34), (814, 434, 26), (906, 468, 40), (760, 512, 34), (680, 530, 28), (918, 520, 30), (850, 364, 22)):
        o += linie(f"M{x-l/2:.0f} {y}q{l/4:.0f} -6 {l/2:.0f} 0t{l/2:.0f} 0", "#BFEAF5", 3.5)
    o += a_band(ober, (5, 9, 14, 24), "#35B7C9") + a_band(unter, (26, 30, 40, 80), "#35B7C9")
    o += linie("M726 420q24 -2 42 -14M718 446q30 6 62 -6M712 470q22 8 46 6", "#CFF6F4", 3.5, 'opacity=".85"')
    # See
    o += ell(466, 331, 92, 46, "#E8D597") + ell(466, 331, 84, 40, "#35B7C9")
    o += in_form(ell(466, 331, 84, 40, "#000"), ell(482, 340, 76, 32, "#2598B6") + ell(436, 312, 40, 10, "#8BE3E6", -8, 'opacity=".75"'))
    o += a_band(ober[-4:], (17, 26), "#35B7C9") + a_band(unter[:4], (24, 28), "#35B7C9")
    for d in ("M219 221C210 232 216 244 236 252", "M290 262C320 262 344 272 350 292", "M560 350C576 364 572 374 550 388", "M470 424C466 440 488 452 512 460", "M590 474C620 470 650 446 690 438"):
        o += linie(d, "#CFF6F4", 3, 'opacity=".85"')
    # Quelle: sie sprudelt aus einer dunklen Felsspalte
    quelle = pfad("M214 180C214 158 232 150 244 152C262 150 272 166 270 180Z", "#9AA8A4") + pfad("M246 152C262 152 272 166 270 180H252C258 170 256 158 246 152Z", "#6F817C") + pfad("M229 180C229 164 250 162 252 180Z", "#2F4A4A")
    o += pfad("M233 178C234 170 247 170 248 178C252 186 230 188 233 178Z", "#8BE3E6") + ell(224, 182, 9, 6, "#B9C2BE") + ell(259, 183, 10, 7, "#8E9A97") + kreis(236, 186, 3, "#FFFFFF") + kreis(246, 192, 2.4, "#FFFFFF") + kreis(231, 194, 2, "#FFFFFF")
    o += g(g(quelle, -241, -180), 240, 180, .78)
    # Wäldchen, Dorf, Brücke
    z = random.Random(3)
    for cx, cy, n, w in ((500, 214, 12, 60), (390, 424, 16, 70), (880, 262, 6, 34), (50, 356, 7, 40), (680, 268, 5, 30), (424, 510, 8, 56), (300, 520, 5, 30)):
        pts = sorted(((cx + z.uniform(-w, w), cy + z.uniform(-16, 16)) for _ in range(n)), key=lambda q: q[1])
        for x, y in pts: o += a_baum(x, y, z.uniform(.85, 1.2), *z.choice((("#2F8F62", "#226B4C"), ("#4AA667", "#33864F"), ("#23806A", "#196354"))))
    o += a_haus(606, 286, .9) + a_haus(652, 300, 1.05, ORANGE, ORANGE_D) + a_haus(694, 282, .8) + a_haus(744, 312, .9, ROT, ROT_D)
    # Kirche
    o += g(ell(10, 2, 30, 6, "#1B4A36", 0, 'opacity=".25"') + rect(-4, -26, 36, 27, CREME) + pfad("M-4 -26L8 -40H38L32 -26Z", ROT_D) + rect(-20, -48, 18, 49, "#FFFAEC") + rect(-8, -48, 6, 49, SAND) + pfad("M-22 -46L-11 -82L0 -46Z", NACHT) + kreis(-11, -36, 4, BLAU_D) + "".join(rect(x, -16, 6, 10, BLAU_D, 3) for x in (8, 20)), 640, 254, .95)
    o += linie("M560 312C590 296 600 290 640 298C680 306 720 300 790 328C830 344 850 330 900 340", "#EBD9A8", 7, 'opacity=".9"') + linie("M640 298C620 330 596 352 586 362C560 390 520 370 470 396", "#EBD9A8", 6, 'opacity="0"')
    # Steinbrücke über den Unterlauf
    o += linie("M426 428Q482 394 540 428", "#A98F77", 17) + linie("M426 423Q482 389 540 423", "#D9C2A2", 9) + "".join(pfad(f"M{x-11} {y+14}C{x-11} {y-6} {x+11} {y-6} {x+11} {y+14}Z", "#6E5A4C") + pfad(f"M{x-7} {y+14}C{x-7} {y} {x+7} {y} {x+7} {y+14}Z", "#2598B6") for x, y in ((465, 416), (501, 415)))
    o += linie("M330 462C370 440 396 440 426 428M540 428C580 440 596 420 640 400C660 390 690 372 740 350", "#EBD9A8", 7)
    # Papierboot auf dem Fluss
    boot = ell(2, 13, 34, 6, "#0E6F86", 0, 'opacity=".45"') + pfad("M-34 -4H36L22 14H-18Z", "#FFFFFF") + pfad("M0 -4H36L22 14H2Z", "#DCE8F2") + pfad("M-15 -4L2 -36V-4Z", "#FFFFFF") + pfad("M2 -36L20 -4H2Z", "#C3D6E8") + linie("M-44 16q12 5 22 2M26 18q10 3 20 -4", "#E8FBFF", 3)
    o += g(boot, 562, 462, .95, -7)
    # Segelboot, Leuchtturm am Meer
    o += g(pfad("M-24 0H24L16 9H-16Z", ROT) + linie("M0 0V-42", BRAUN_D, 3) + pfad("M2 -40L22 -5H2Z", CREME) + pfad("M-2 -34L-18 -5H-2Z", SAND) + linie("M-34 13H34", "#E8FBFF", 3), 862, 440)
    o += g(ell(8, 2, 24, 6, "#8A6A3A", 0, 'opacity=".3"') + pfad("M-12 0L-8 -52H8L12 0Z", CREME) + pfad("M-11 -16H11L10 -30H-10Z", ROT) + pfad("M2 -52H8L12 0H2Z", "#1B2440", 'opacity=".12"') + rect(-9, -64, 18, 12, NACHT) + rect(-5, -62, 10, 8, GELB_H) + pfad("M-11 -64L0 -74L11 -64Z", ROT), 868, 354, .95)
    # Enten auf dem See, Schafe, Vögel
    for x, y, s in ((500, 326, 1), (522, 340, .8)): o += g(ell(0, 0, 11, 6, CREME) + kreis(9, -7, 5, CREME) + pfad("M13 -8L20 -6L13 -4Z", ORANGE) + linie("M-18 6H16", "#CFF6F4", 2), x, y, s)
    for x, y in ((784, 270), (812, 280), (772, 290)): o += ell(x+5, y+8, 14, 3, "#1B4A36", 0, 'opacity=".25"') + linie(f"M{x-5} {y+3}v6M{x+5} {y+3}v6", "#3A2A2E", 3) + ell(x, y, 12, 8, "#FFFDF4") + ell(x+11, y-4, 5, 5.5, "#3A2A2E")
    o += linie("M404 116q9 -9 18 0q9 -9 18 0M452 96q7 -7 14 0q7 -7 14 0", "#24546A", 3)
    # Vordergrund: Anschnitt
    o += busch(6, 548, 1.1, "#2E8A5E", "#1F6A48") + gras(230, 548, 1.1, "#2E8A5E") + gras(372, 552, .9, "#2E8A5E")
    o += "".join(kreis(x, y, 5, "#FFFFFF") + kreis(x, y, 2, GELB) for x, y in ((262, 512), (282, 526), (336, 500), (20, 500), (60, 520), (352, 530)))
    return o

# ---------- teich-see ----------
def a_fisch(x, y, s=1, f="#E9A23B", f2="#C47A22", flosse="#E9553D", w=0, streif=True):
    """kleiner Fisch, Kopf links, Mitte bei (x, y)"""
    k = "M-34 0C-24 -18 8 -20 30 -5C34 -2 34 2 30 5C8 18 -22 16 -34 0Z"
    o = pfad("M26 0L52 -18C46 -6 46 6 52 18Z", flosse) + pfad("M-6 -13C0 -28 14 -26 18 -10Z", flosse) + pfad("M-4 12C2 24 14 22 14 10Z", flosse)
    o += pfad(k, f) + in_form(pfad(k, "#000"), pfad("M-40 -4C-20 -10 10 -12 40 -2V-30H-40Z", f2) + pfad("M-40 6C-10 12 10 10 40 4V30H-40Z", "#FFF3DC", 'opacity=".55"') + ("".join(linie(f"M{a} -10q-3 8 0 18", f2, 3, 'opacity=".6"') for a in (-6, 4, 14)) if streif else ""))
    o += linie("M-18 -10q7 10 0 20", f2, 2.5) + kreis(-24, -3, 5, "#FFFDF6") + kreis(-25, -3, 3, "#1C1420") + linie("M-34 2q5 2 9 0", f2, 2)
    return g(o, x, y, s, w)
def a_seerosenblatt(x, y, a, b, f="#4FA862", f2="#38874F", kerbe=30):
    t = kerbe*pi/180; d = .28
    s = ell(x, y+b*.22, a, b, "#1F5A45") + pfad(f"M{x} {y}L{x+a*cos(t-d):.0f} {y+b*sin(t-d):.0f}A{a} {b} 0 1 0 {x+a*cos(t+d):.0f} {y+b*sin(t+d):.0f}Z", f)
    s += "".join(linie(f"M{x} {y}L{x+a*.8*cos(u):.0f} {y+b*.8*sin(u):.0f}", "#7CC67A", 2.5) for u in (1.6, 2.4, 3.2, 3.9, 4.7, 5.6))
    return s + ell(x-a*.42, y-b*.38, a*.24, b*.17, "#A6E09A", -6, 'opacity=".8"')
def a_seerose(x, y, s=1):
    def bl(w, l, br, f, f2):
        return g(pfad(f"M0 0C{br} {-l*.2:.0f} {br*.9:.0f} {-l*.75:.0f} 0 {-l}C{-br*.9:.0f} {-l*.75:.0f} {-br} {-l*.2:.0f} 0 0Z", f) + pfad(f"M0 0C{br} {-l*.2:.0f} {br*.9:.0f} {-l*.75:.0f} 0 {-l}Z", f2), 0, 0, 1, w)
    o = "".join(bl(w, 72, 17, "#E46E96", "#CF527D") for w in (-84, 84, -60, 60)) + "".join(bl(w, 76, 19, "#F293B4", "#E2739B") for w in (-36, 36, 0)) + "".join(bl(w, 56, 16, "#FBC0D4", "#F2A2BE") for w in (-54, 54, -19, 19))
    o += "".join(linie(f"M0 -4L{a} {b}", GELB, 5) + kreis(a, b, 4, "#FFD45C") for a, b in ((-16, -28), (-6, -36), (6, -34), (16, -27), (0, -30)))
    o += "".join(bl(w, 46, 15, "#F8AAC6", "#EC8AAE") for w in (-70, 70, -28, 28))
    return g(o, x, y, s)
def a_libelle(x, y, s=1, w=0):
    """Großlibelle von schräg oben, Kopf links"""
    def fl(ax, ay, l, br, wi, deck):
        d = f"M0 0C{l*.25:.0f} {-br*.7:.0f} {l*.75:.0f} {-br:.0f} {l} {-br*.35:.0f}C{l*1.04:.0f} {br*.5:.0f} {l*.6:.0f} {br*.7:.0f} 0 0Z"
        ad = linie(f"M4 -1C{l*.3:.0f} {-br*.45:.0f} {l*.7:.0f} {-br*.5:.0f} {l*.95:.0f} {-br*.25:.0f}M{l*.2:.0f} 0C{l*.45:.0f} {br*.1:.0f} {l*.7:.0f} {br*.2:.0f} {l*.86:.0f} {br*.2:.0f}M{l*.35:.0f} {-br*.4:.0f}l{l*.12:.0f} {br*.5:.0f}M{l*.6:.0f} {-br*.5:.0f}l{l*.12:.0f} {br*.6:.0f}", "#6F9DB8", 2, 'opacity=".75"')
        return g(pfad(d, "#EAF8FF", f'opacity="{deck}"') + ad + ell(l*.84, -br*.55, l*.06, br*.09, "#35536E", 8), ax, ay, 1, wi)
    o = fl(4, -10, 150, 30, -112, .6) + fl(34, -8, 138, 40, -62, .6)
    for d in ("M-14 8L-30 30L-44 34", "M4 12L0 40L-12 52", "M20 12L34 36L28 52"): o += linie(d, "#1B2A45", 5)
    for i in range(9):
        x0 = 38 + i*19; h = 13 - i*.55
        o += pfad(f"M{x0} {-h+i*.9:.1f}C{x0+8} {-h-2+i*.9:.1f} {x0+16} {-h-1+i*1.1:.1f} {x0+20} {-h+1+i*1.1:.1f}V{h+i*1.1:.1f}C{x0+12} {h+2+i*1.1:.1f} {x0+6} {h+1+i*.9:.1f} {x0} {h+i*.9:.1f}Z", "#2F86D6")
        o += rect(x0, -h+i*.95, 4.5, 2*h, "#152A55") + rect(x0+7, -h*.6+i, 10, 3.5, "#8ED4FF", 2) + rect(x0+2, h*.35+i, 17, h*.6, "#1E5FA8")
    o += linie("M209 6l12 -3M209 12l11 4", "#152A55", 4)
    br = pfad("M-20 -8C-10 -26 30 -26 44 -10C48 2 40 16 20 18C-4 20 -22 10 -20 -8Z", "#3E7F6A")
    o += br + in_form(br, pfad("M-30 4C0 14 30 10 60 -4V30H-30Z", "#2A5E52") + linie("M-6 -20L6 14M14 -22L28 10", "#8FD9B0", 6))
    o += ell(-30, -4, 17, 18, "#3F9A86") + ell(-40, -10, 13, 14, "#6FD6C8", -20) + ell(-28, 6, 11, 11, "#2C7FA8") + ell(-45, -14, 4, 6, "#FFFFFF", 30, 'opacity=".85"') + linie("M-42 8q6 6 14 5", "#14324A", 3) + linie("M-34 -20l-10 -8M-26 -21l-2 -10", "#1B2A45", 2.5)
    o += fl(8, -6, 176, 36, -132, .85) + fl(30, -4, 162, 46, -84, .85)
    return g(o, x, y, s, w)
def a_molch(x, y, s=1, w=0):
    """Bergmolch-Männchen von der Seite, Kopf links: oranger Bauch ohne Flecken, blaugrauer Rücken, gefleckte Flanke"""
    def bein(d, f, fuss, zehen):
        fx, fy = fuss; return linie(d, f, 13) + "".join(linie(f"M{fx} {fy}l{a} {b}", "#F58A2C" if f != "#2E4A6B" else "#C96A1C", 5) for a, b in zehen)
    V = ((-13, 4), (-10, 11), (-2, 14), (7, 11)); Hn = ((-12, 6), (-7, 13), (1, 15), (9, 12), (15, 5))
    o = bein("M-72 14L-60 34L-70 46", "#2E4A6B", (-70, 46), V) + bein("M52 16L68 36L60 50", "#2E4A6B", (60, 50), Hn)
    k = "M-150 -2C-150 -20 -128 -28 -108 -24C-94 -22 -84 -16 -70 -18C-30 -30 30 -26 66 -16C110 -16 156 -38 204 -52C214 -54 216 -44 206 -36C170 -6 130 20 70 24C30 34 -40 34 -74 22C-92 18 -106 22 -124 18C-142 16 -150 8 -150 -2Z"
    o += pfad(k, "#35587E")
    innen = pfad("M-160 6C-120 4 -90 0 -70 2C-20 8 30 8 70 2C120 -2 160 -20 220 -46V60H-160Z", "#8FD0E8") + pfad("M-160 14C-120 12 -90 10 -70 12C-20 18 30 18 68 12C110 8 160 -12 220 -40V60H-160Z", "#F58A2C") + pfad("M-160 24C-60 30 20 34 80 20V60H-160Z", "#DD6C17")
    innen += "".join(kreis(a, b, c, "#1B2440") for a, b, c in ((-132, -2, 2.5), (-116, 4, 3), (-96, -2, 3.5), (-66, 6, 3), (-48, 1, 4), (-30, 8, 3), (-12, 2, 4), (8, 9, 3.5), (26, 2, 4), (44, 8, 3), (60, 0, 3.5), (82, 2, 3), (104, -8, 3.5), (130, -14, 3), (152, -24, 3), (176, -34, 2.5)))
    innen += "".join(kreis(a, b, c, "#4E7AA3") for a, b, c in ((-50, -16, 5), (-20, -18, 7), (14, -14, 6), (42, -12, 4), (-86, -12, 4), (110, -14, 4)))
    o += in_form(pfad(k, "#000"), innen) + linie("M-118 -23C-96 -20 -84 -16 -70 -17C-30 -28 30 -25 66 -15C106 -14 150 -34 198 -48", "#E8D98A", 3.5) + linie("M-98 -17C-40 -23 30 -20 78 -10", "#6F9CC4", 4.5, 'opacity=".8"')
    o += linie("M-108 -23C-70 -26 -30 -30 66 -15C106 -14 150 -34 198 -48", "#2A2440", 4, 'stroke-dasharray="1 13"')
    # Kehlfalte und Kopfglanz; Ruderschwanz mit Flossensäumen
    o += linie("M-100 -18C-92 -6 -94 10 -102 20", "#1F3A5C", 3.5) + linie("M-142 -18q14 -8 30 -5", "#8FB8D8", 4)
    o += pfad("M96 -16C130 -28 170 -50 206 -60C222 -62 222 -46 208 -36C212 -52 190 -46 160 -30C140 -22 118 -16 96 -16Z", "#7FA8CC", 'opacity=".75"') + pfad("M76 23C130 18 176 -6 208 -34C196 4 140 34 76 23Z", "#FFB25C", 'opacity=".75"')
    o += bein("M-52 20L-36 40L-46 56", "#4A6F93", (-46, 56), V) + bein("M32 24L52 44L44 60", "#4A6F93", (44, 60), Hn)
    o += kreis(-128, -13, 10, "#35587E") + kreis(-129, -13, 7.5, "#F5C64A") + ell(-130, -13, 4, 5.5, "#1B1420") + kreis(-132, -16, 2, "#FFF") + kreis(-148, -4, 2, "#14203A") + linie("M-149 3C-136 8 -124 6 -116 2", "#14203A", 3)
    return g(o, x, y, s, w)
def a_schilf(x, y, h, neig=0, w=8, f=GRUEN_D):
    return pfad(f"M{x-w/2} {y}Q{x+neig*.15-w/2} {y-h*.6} {x+neig} {y-h}Q{x+neig*.3+w/2} {y-h*.55} {x+w/2} {y}Z", f)
def a_kolben(x, y, h, neig=0, s=1):
    tx, ty = x+neig, y-h
    return linie(f"M{x} {y}Q{x+neig*.3} {y-h*.55} {tx} {ty}", "#6E7F35", 6*s) + g(rect(-9, -2, 18, 56, "#8A5030", 9) + rect(1, -2, 8, 56, "#5F3522", 4) + rect(-5, 6, 3, 34, "#B8774A", 2) + rect(-2, -22, 4, 22, "#C9A55A", 2), tx, ty, s, neig*.12)

@bild("teich-see", (210, 0, 540, 540))
def a_teich():
    W = 244
    o = a_himmel([(0, "#F59A5C", 1), (.55, "#FBC166", 1), (1, "#FFE7A8", 1)], W) + sonne(330, 168, 56, "#FFF0B0") + wolke(150, 66, .9, "#FFD9B0", .85) + wolke(800, 44, 1.1, "#FFD9B0", .8) + wolke(455, 40, .5, "#FFE3C0", .8)
    # anderes Ufer
    o += pfad("M-10 244V190C40 160 90 182 130 170C180 150 230 190 290 196C380 208 430 190 500 200C590 214 640 170 700 164C760 140 830 176 870 160C910 146 940 160 970 150V244Z", "#A8A14E") + pfad("M-10 244V214C80 196 160 222 250 222C360 232 450 214 560 226C680 236 760 196 850 204C900 196 940 202 970 196V244Z", "#7C8A45")
    for x, y, s in ((60, 214, .5), (96, 218, .4), (690, 218, .48), (724, 222, .36)): o += laubbaum(x, y, s, "#6F7F3E", "#566633", "#8C9A4A")
    # Wasser
    md, mv = verlauf([(0, "#2F9AA0", 1), (.45, "#1F6A72", 1), (1, "#0F3B4C", 1)]); o += md + rect(0, W, B, H-W, mv)
    for x, w, a in ((180, 90, .16), (350, 60, .12), (560, 120, .1), (800, 70, .12)):
        ld, lv = verlauf([(0, "#FFE7A8", a*1.6), (1, "#FFE7A8", 0)]); o += ld + pfad(f"M{x} {W}h{w*.6}l{w*1.1} 260h{-w*1.3}Z", lv)
    o += rect(0, W, B, 9, "#FFDC8C", 0, 'opacity=".75"') + rect(0, W+9, B, 7, "#7CC8B8", 0, 'opacity=".6"')
    for x, y, l in ((250, W+22, 90), (370, W+34, 50), (300, W+48, 40), (840, W+24, 60)): o += rect(x, y, l, 4, "#FFD98A", 2, 'opacity=".55"')
    # Grund
    o += pfad("M-10 470C80 450 150 492 260 500C390 514 470 484 590 494C720 506 800 462 970 448V550H-10Z", "#6B5A3E") + pfad("M-10 512C120 496 240 534 400 522C560 510 700 540 970 498V550H-10Z", "#4E4130")
    z = random.Random(2)
    for i in range(34):
        x = z.randint(0, 950); y = z.randint(498, 534); a = z.randint(8, 22); f = z.choice(("#8C8A72", "#A39A7C", "#6F7263", "#97805C"))
        o += ell(x, y, a, a*.6, f) + ell(x-a*.3, y-a*.22, a*.34, a*.16, "#C9C3A4", -15, 'opacity=".7"')
    # Unterwasserpflanzen
    for x, y, h, f in ((96, 500, 170, "#2E7D5A"), (130, 506, 120, "#3E9868"), (820, 486, 190, "#2E7D5A"), (862, 480, 150, "#3E9868"), (906, 476, 210, "#276C50"), (640, 506, 86, "#3E9868")):
        o += linie(f"M{x} {y}C{x-22} {y-h*.33} {x+22} {y-h*.66} {x} {y-h}", f, 6)
        for i in range(2, int(h//17)):
            t = i*17/h; px = x + 63*t*(1-t)*(2*t-1); py = y - h*t
            o += blatt(round(px), round(py), 24, 7, -28, f, None) + blatt(round(px), round(py), 24, 7, -152, f, None)
    # Schilf und Rohrkolben stehen mit ihren Stängeln bis zum Grund im Wasser
    for x, ex, f, w in ((6, 14, "#3F6B38", 11), (34, 24, "#4F7E40", 10), (44, 50, "#6E7F35", 6), (60, 68, "#34603A", 9), (78, 72, "#6E7F35", 6), (92, 104, "#4F7E40", 8), (124, 118, "#3F6B38", 7),
                        (866, 872, "#4F7E40", 7), (874, 866, "#6E7F35", 6), (890, 884, "#3F6B38", 10), (912, 920, "#6E7F35", 6), (920, 930, "#34603A", 11), (948, 942, "#4F7E40", 10)):
        o += linie(f"M{x} {W+4}C{x-6} {W+90} {ex+8} {W+170} {ex} 510", f, w)
    # Seerosenstiele bis zum Grund
    for a, b, c in ((520, 250, 500), (640, 250, 560), (726, 262, 700), (452, 256, 470)):
        o += linie(f"M{a} {b}C{a+40} {b+90} {c-44} {430} {c} 506", "#2F6B45", 8) + linie(f"M{a-2} {b}C{a+38} {b+90} {c-46} {430} {c-2} 506", "#5FA862", 3)
    o += "".join(g(ell(0, 0, 30, 12, "#5C7A3C") + ell(8, -4, 16, 8, "#7C9A4C"), x, 504) for x in (500, 560, 700, 470))
    # Molch und Fische
    o += a_molch(410, 390, 1.06, -7)
    o += a_fisch(668, 350, 1, "#E9C45A", "#B98A2E", "#F07A3C") + a_fisch(726, 392, .78, "#E9C45A", "#B98A2E", "#F07A3C", 5) + a_fisch(644, 422, .66, "#D9D9B0", "#8FA08A", "#F58A2C", -8) + a_fisch(232, 462, .7, "#D9D9B0", "#8FA08A", "#F58A2C", 6)
    o += "".join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#CFF3EE" fill-opacity=".25" stroke="#CFF3EE" stroke-width="2" stroke-opacity=".8"/>' for x, y, r in ((248, 366, 7), (236, 340, 4.5), (252, 318, 3), (620, 330, 4)))
    # Seerosenblätter und Blüte
    o += a_seerosenblatt(452, W+10, 62, 17, kerbe=150) + a_seerosenblatt(734, W+17, 66, 19) + a_seerosenblatt(596, W+8, 104, 29, kerbe=200) + a_seerosenblatt(660, W+32, 56, 16, kerbe=70)
    o += ell(560, W+12, 58, 9, "#1F5A45", 0, 'opacity=".45"') + a_seerose(562, W+10, 1.08)
    o += g(pfad("M0 0C-14 -10 -14 -34 0 -44C14 -34 14 -10 0 0Z", "#F293B4") + pfad("M0 0C14 -10 14 -34 0 -44Z", "#E2739B") + pfad("M-12 -4C-14 -22 -6 -26 0 -2C6 -26 14 -22 12 -4C4 4 -4 4 -12 -4Z", "#4FA862"), 694, W+6)
    # Schilf und Rohrkolben links und rechts
    for x, h, n, w, f in ((6, 230, 30, 16, "#4C6B33"), (34, 196, -26, 14, "#5E8038"), (60, 236, 20, 13, "#3E5C30"), (92, 168, 44, 12, "#6E9040"), (124, 130, 30, 10, "#4C6B33"), (890, 210, -40, 14, "#4C6B33"), (920, 238, 8, 16, "#3E5C30"), (948, 190, -20, 14, "#5E8038"), (866, 140, -44, 10, "#6E9040")):
        o += a_schilf(x, W+20, h, n, w, f)
    o += a_kolben(44, W+14, 190, 6) + a_kolben(78, W+14, 148, 28, .85) + a_kolben(912, W+14, 196, -10) + a_kolben(874, W+14, 138, -34, .85)
    o += "".join(linie(f"M{x-22} {W+18}h44", "#FFE3A3", 3, 'opacity=".7"') for x in (20, 74, 110, 884, 936))
    # Libelle
    o += a_libelle(372, 138, .78, 10) + linie("M548 128q20 -8 38 2M556 150q16 -4 28 6", "#FFF6DA", 3.5, 'opacity=".8"')
    # Frosch: nur Augen und Nasenlöcher über Wasser
    fr = pfad("M-42 4C-40 -12 -26 -12 -20 -8C-10 -4 10 -4 20 -8C26 -12 40 -12 42 4Z", "#5B9A3C")
    for sx in (-21, 21): fr += kreis(sx, -13, 16, "#69AC42") + kreis(sx, -15, 11, "#F5C64A") + ell(sx, -15, 8, 5, "#1B1420") + kreis(sx-4, -19, 3, "#FFF")
    fr += kreis(-5, -2, 2.4, "#2F4A20") + kreis(5, -2, 2.4, "#2F4A20")
    o += ell(280, W+9, 62, 10, "#1F6A72", 0, 'opacity=".55"') + g(fr, 280, W+1, 1.05) + linie(f"M222 {W+7}q14 5 26 1M312 {W+8}q14 5 28 -1M250 {W+18}h60", "#FFE9AE", 3.5)
    return o

# ---------- bach-fluss ----------
def a_tann(x, y, s, f, f2):
    """Tanne ohne Schnittpfad, spart Platz"""
    P = ((0, -170), (30, -112), (18, -112), (46, -64), (30, -64), (62, -14))
    q = lambda pts: "M" + "L".join(f"{x+a*s:.0f} {y+b*s:.0f}" for a, b in pts) + "Z"
    return pfad(q(P + tuple((-a, b) for a, b in P[:0:-1])), f) + pfad(q(P + ((0, -14),)), f2)
def a_fels(x, y, a, h, f="#8A9A9C", f2="#62757E", hl="#B9C6C4", moos=True, saat=1):
    """runder Felsblock, Standfläche Mitte (x, y), halbe Breite a, Höhe h"""
    d = f"M{x-a} {y}C{x-a*1.04:.0f} {y-h*.62:.0f} {x-a*.6:.0f} {y-h:.0f} {x-a*.08:.0f} {y-h:.0f}C{x+a*.55:.0f} {y-h*1.02:.0f} {x+a*1.02:.0f} {y-h*.6:.0f} {x+a} {y}C{x+a*.5:.0f} {y+h*.14:.0f} {x-a*.5:.0f} {y+h*.14:.0f} {x-a} {y}Z"
    o = pfad(d, f); i = ell(x+a*.66, y-h*.16, a*.72, h*.82, f2, -18) + ell(x-a*.34, y-h*.72, a*.36, h*.13, hl, -14, 'opacity=".9"') + ell(x, y+h*.06, a*1.1, h*.16, "#2E4A55", 0, 'opacity=".5"')
    z = random.Random(saat); i += "".join(ell(z.randint(int(x-a*.8), int(x+a*.6)), z.randint(int(y-h*.6), int(y-h*.1)), 3, 2, f2) for _ in range(3))
    if moos: i += pfad(f"M{x-a*1.2:.0f} {y-h*.66:.0f}Q{x-a*.7:.0f} {y-h*.52:.0f} {x-a*.45:.0f} {y-h*.7:.0f}Q{x-a*.2:.0f} {y-h*.55:.0f} {x+a*.05:.0f} {y-h*.76:.0f}Q{x+a*.3:.0f} {y-h*.66:.0f} {x+a*.46:.0f} {y-h*.86:.0f}V{y-h*1.3:.0f}H{x-a*1.2:.0f}Z", "#5FA050") + ell(x-a*.42, y-h*.9, a*.34, h*.09, "#8CC462", -12)
    return o + in_form(pfad(d, "#000"), i)
def a_gischt(x, y, b, saat=1):
    z = random.Random(saat); o = "".join(ell(x + i*b/8 - b/2, y - z.randint(0, 6), b/11, z.randint(6, 11), "#EAFBF8") for i in range(9))
    return o + "".join(kreis(x + z.randint(-int(b/2), int(b/2)), y - z.randint(10, 30), z.choice((2, 2.5, 3.5)), "#F4FFFD") for _ in range(9))
def a_amsel(x, y, s=1):
    """Wasseramsel von der Seite, Blick nach rechts, Füße bei (x, y)"""
    DK, BR, FX = "#2F2A30", "#5C3A2C", "#8A5A45"
    o = "".join(linie(f"M{a} -34L{a+4} -16L{a} -3", f, 7) + linie(f"M{a} -3l15 2M{a} -3l10 7M{a} -3l-11 3", f, 4.5) for a, f in ((8, "#5A4A4C"), (-18, "#8A7672")))
    o += pfad("M-44 -52C-62 -62 -78 -86 -86 -112C-70 -112 -48 -96 -30 -82Z", DK) + pfad("M-44 -52C-62 -62 -74 -80 -80 -100C-64 -90 -50 -80 -34 -66Z", "#453A40")
    k = pfad("M-52 -66C-50 -104 -14 -116 2 -124C8 -156 34 -168 56 -160C74 -154 82 -138 80 -122C84 -96 72 -64 48 -44C20 -22 -20 -24 -52 -66Z", DK)
    o += k + in_form(k, pfad("M-20 -190H120V-126C96 -114 66 -116 50 -122C30 -108 -10 -100 -30 -92C-30 -130 -10 -170 -20 -190Z", BR)
        + pfad("M8 -20C10 -60 22 -92 44 -122C60 -130 80 -124 90 -118V-20Z", "#9A5232") + pfad("M-10 -16C20 -40 60 -42 100 -40V0H-10Z", DK)
        + pfad("M30 -64C34 -96 44 -114 42 -130C56 -140 76 -128 90 -124C92 -92 78 -66 60 -58C48 -54 34 -56 30 -64Z", "#FFFDF6") + pfad("M66 -130C86 -110 82 -76 60 -58C80 -58 100 -80 100 -130Z", "#D7E2E8"))
    fl = pfad("M-36 -88C-10 -114 30 -106 36 -86C26 -58 -14 -46 -62 -58C-52 -66 -44 -78 -36 -88Z", "#3B333A")
    o += fl + linie("M-40 -66C-20 -66 6 -74 22 -84M-30 -78C-14 -82 2 -90 14 -96M-48 -60C-30 -54 -6 -60 8 -66", "#6A5A60", 3.5) + linie("M-30 -94C-8 -108 18 -104 28 -94", "#5A4B52", 4)
    o += pfad("M76 -144L106 -136Q108 -132 103 -131L76 -129Z", "#2A2228") + linie("M79 -135L102 -134", "#6A5560", 2)
    o += kreis(62, -141, 8.5, "#7A4A36") + kreis(62, -141, 6, "#15101A") + kreis(60, -143.5, 2.4, "#FFF") + linie("M55 -148q7 -5 14 0", "#F2F6F8", 3) + ell(36, -156, 16, 6, "#85584A", -12)
    return g(o, x, y, s)
def a_forelle(x, y, s=1, w=0):
    """Bachforelle, Kopf links: rote und schwarze Tupfen mit hellem Hof, Fettflosse vor dem Schwanz"""
    OL, OD, GE = "#8E8A3C", "#6A6A2E", "#F2D98A"
    o = pfad("M96 -6C118 -16 134 -30 148 -36C140 -12 140 10 150 34C132 30 118 16 96 8Z", "#A8853A") + linie("M108 -6L140 -24M110 0H138M108 6L140 24", "#7D6128", 2.5)
    o += pfad("M-30 -34C-22 -66 10 -62 22 -34Z", "#A8853A") + linie("M-20 -36L-12 -56M-6 -36L4 -56M8 -34L16 -46", "#6E5424", 2.5) + pfad("M62 -24C68 -38 82 -36 84 -18Z", "#C98A3A")
    o += pfad("M-40 26C-34 54 -10 58 -8 34Z", "#E0913C") + pfad("M34 26C40 52 62 50 58 22Z", "#E0913C")
    k = "M-146 4C-134 -24 -90 -40 -40 -40C20 -40 70 -24 104 -10V10C70 24 30 38 -30 38C-86 38 -130 24 -146 4Z"
    o += pfad(k, "#C9A84A") + in_form(pfad(k, "#000"), pfad("M-160 -6C-100 -18 -20 -14 120 -6V-60H-160Z", OL) + pfad("M-160 -24C-90 -34 0 -34 120 -10V-60H-160Z", OD) + pfad("M-160 14C-80 22 20 22 120 4V60H-160Z", GE) + pfad("M-160 28C-80 36 0 36 80 24V60H-160Z", "#FFF0BE"))
    for a, b in ((-68, -22), (-44, -28), (-18, -20), (8, -26), (34, -18), (58, -14), (-56, -6), (80, -8), (-6, -32), (22, -10)):
        o += kreis(a, b, 4.5, "#F0E2A8", 'opacity=".55"') + kreis(a, b, 3, "#2A2418")
    for a, b in ((-50, 8), (-22, 2), (4, 8), (30, 1), (56, 4), (-34, -12), (44, -4)): o += kreis(a, b, 6, "#F7E9BC") + kreis(a, b, 3.5, "#D9432E")
    o += linie("M-94 -30C-78 -12 -78 14 -96 30", "#8A7A32", 4) + pfad("M-84 8C-66 4 -46 14 -44 26C-60 30 -78 22 -84 8Z", "#E0913C") + linie("M-78 12L-52 24", "#B06E28", 2.5)
    o += kreis(-116, -10, 11, "#F6E3A0") + kreis(-117, -10, 7, "#1B1420") + kreis(-120, -13, 2.6, "#FFF") + linie("M-146 5C-130 12 -116 12 -106 8", "#5A4A1E", 3.5) + linie("M-134 -18Q-110 -32 -80 -34", "#B5B062", 4, 'opacity=".8"')
    return g(o, x, y, s, w)

@bild("bach-fluss", (210, 0, 540, 540))
def a_bach():
    o = a_himmel([(0, "#BFE6DA", 1), (.4, "#E6F6DC", 1)]) + schein(520, 70, 320, "#FFF9D0", .95)
    z = random.Random(5)
    # drei Reihen Nadelwald im Dunst
    for reihe, (y, f, f2, s0, hang) in enumerate(((190, "#93C4B4", "#80B4A8", .55, 30), (236, "#57967F", "#478670", .8, 66), (300, "#2F6E5A", "#245B4C", 1.15, 130))):
        for x in range(-20 + reihe*17, 1000, 54 + reihe*8):
            ab = abs(x-505)/480; yy = y - hang*ab**1.4 + z.randint(-10, 10)
            if reihe == 2 and 370 < x < 650: continue
            o += a_tann(x, round(yy)+16, s0*z.uniform(.8, 1.2), f, f2)
        o += pfad(f"M-10 {y-hang}C200 {y-10} 380 {y+4} 505 {y+4}C640 {y+4} 800 {y-16} 970 {y-hang}V550H-10Z", f)
    # Uferhänge
    o += pfad("M-10 236C110 252 240 214 360 224C420 232 440 262 440 300L300 550H-10Z", "#3E7A52") + pfad("M970 226C850 250 730 208 620 224C570 232 560 262 566 300L720 550H970Z", "#35694A")
    o += pfad("M-10 320C90 300 200 340 290 322L250 550H-10Z", "#2F6244") + pfad("M970 330C880 306 800 350 690 320L740 550H970Z", "#285539")
    # Bach: in Stufen auf uns zu
    bach = pfad("M482 196C500 192 520 192 534 196C540 220 520 236 556 250C604 264 590 300 620 316C676 340 660 372 716 400C800 436 830 480 866 550H134C170 476 230 440 290 412C350 384 340 354 392 326C430 306 420 280 452 262C488 246 470 220 482 196Z", "#3FA9A8")
    o += bach
    innen = pfad("M0 252H960V322H0Z", "#2F9498") + pfad("M0 340H960V412H0Z", "#35A0A0") + pfad("M0 440C300 420 600 470 960 430V550H0Z", "#2C8C90") + pfad("M0 500C300 470 620 530 960 490V550H0Z", "#24747E")
    # Wasserfälle
    def fall(x0, x1, y0, h, saat):
        z = random.Random(saat); w = x1-x0
        s = pfad(f"M{x0} {y0}Q{(x0+x1)/2} {y0-12} {x1} {y0}L{x1+14} {y0+h}Q{(x0+x1)/2} {y0+h+14} {x0-14} {y0+h}Z", "#A9E6E0")
        for i in range(int(w//11)):
            x = x0 + 6 + i*11 + z.randint(-3, 3); l = z.uniform(.5, 1)
            s += linie(f"M{x} {y0-2}q{(x-(x0+x1)/2)*.05:.0f} {h*.5:.0f} {(x-(x0+x1)/2)*.1:.0f} {h*l:.0f}", z.choice(("#FFFFFF", "#FFFFFF", "#6CC8C6")), z.choice((3, 4.5, 6)))
        return s + linie(f"M{x0} {y0}Q{(x0+x1)/2} {y0-12} {x1} {y0}", "#EFFFFC", 6) + a_gischt((x0+x1)/2, y0+h+6, w+34, saat+3)
    innen += fall(462, 560, 232, 26, 2) + fall(428, 612, 300, 40, 5) + fall(352, 680, 388, 34, 9)
    for x, y, l in ((500, 280, 40), (550, 362, 56), (420, 372, 44), (300, 470, 70), (420, 500, 40), (640, 470, 60), (740, 510, 50), (520, 530, 80), (200, 530, 40), (480, 208, 20)):
        innen += linie(f"M{x} {y}q{l/2} 7 {l} 0", "#B5ECE6", 3.5, 'opacity=".75"')
    o += in_form(bach, innen) + a_fels(478, 208, 24, 26, "#5E8C86", "#47726F", "#8DB8AE", False, 41) + a_fels(542, 212, 20, 20, "#5E8C86", "#47726F", "#8DB8AE", False, 42)
    # Steine am Ufer und im Bach
    for x, y, a, h, m, sa in ((452, 242, 26, 24, False, 1), (566, 246, 30, 30, True, 2), (408, 312, 42, 40, True, 3), (628, 308, 46, 46, True, 4), (586, 262, 20, 18, False, 5), (330, 404, 56, 50, True, 6), (696, 398, 66, 68, True, 7), (482, 384, 30, 24, False, 8), (594, 390, 22, 16, False, 9), (792, 450, 62, 54, True, 10), (246, 446, 66, 50, True, 12)):
        o += ell(x, y+3, a*1.14, h*.2, "#CFF3EE", 0, 'opacity=".8"') + a_fels(x, y, a, h, moos=m, saat=sa)
    # der Stein der Wasseramsel
    o += ell(352, 372, 118, 17, "#EAFBF8", 0, 'opacity=".85"') + a_fels(350, 366, 100, 92, "#98A5A2", "#6A7B82", "#C6D1CC", True, 14)
    o += schatten(366, 276, 52, 8, "#1B2440", .3) + a_amsel(354, 278, 1.14)
    # tiefes, ruhiges Becken vorn: ab der Wasserlinie sieht man unter die Oberfläche
    W = 432
    welle = f"M-10 {W}Q110 {W-7} 240 {W}T480 {W}T720 {W}T970 {W}"
    bd, bv = verlauf([(0, "#3E9FB0", 1), (1, "#154A66", 1)]); becken = pfad(welle + "V550H-10Z", bv); o += bd + becken
    # Kiesgrund
    z = random.Random(17); kies = pfad("M-10 520C130 504 260 528 420 518C600 508 760 530 970 506V550H-10Z", "#4A6A66")
    for _ in range(16):
        x, y, a = z.randint(0, 950), z.randint(516, 538), z.randint(9, 20); f = z.choice(("#8FA69A", "#B7B08E", "#6F8E8C", "#B89C74"))
        kies += ell(x, y, a, round(a*.6), f) + ell(round(x-a*.25), round(y-a*.22), round(a*.4), round(a*.16), "#DCE6D6", -12, 'opacity=".6"')
    o += kies
    # Stein mit Köcherfliegenlarve, ganz unter Wasser
    o += a_fels(226, 540, 100, 68, "#6F8A92", "#4C6672", "#9DB8BC", False, 21)
    z = random.Random(31)
    kocher = "".join(ell(round(236 + i*6.4 + z.uniform(-2, 2)), round(470 + i*1.1 + z.uniform(-9, 9)), z.randint(6, 9), z.randint(5, 7), z.choice(("#C9A871", "#A88456", "#E2CB9A", "#8E7256", "#B9B3A0")), z.randint(0, 180)) for i in range(11))
    o += schatten(266, 488, 46, 7, "#14252C", .4) + ell(268, 474, 40, 12, "#8E7256", 8) + kocher
    o += ell(308, 482, 11, 9, "#C9772E", 10) + kreis(319, 485, 8, "#4A2C1C") + kreis(322, 482, 2, "#FFF") + linie("M306 488l8 10l8 1M312 486l14 7l6 6M300 489l2 11l8 3", "#4A2C1C", 3)
    # Forelle schwimmt tief im Becken
    o += ell(574, 524, 120, 9, "#0C3448", 0, 'opacity=".45"') + a_forelle(560, 482, .9, -4)
    # bläuliche Lasur und Lichtkringel über allem, was unter Wasser ist
    o += pfad(welle + "V550H-10Z", "#2F86B8", 'opacity=".2"')
    o += linie("M330 462q18 -10 34 0t34 -2M640 452q16 -9 32 0t30 -1M420 508q18 -10 36 0t32 0M720 494q14 -8 30 0t28 -2M130 476q16 -9 30 0t30 -1M500 448q14 -7 28 0M800 520q18 -9 34 0", "#C9F6F4", 3.5, 'opacity=".55"')
    o += "".join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="none" stroke="#D6FAF4" stroke-width="2"/>' for x, y, r in ((424, 474, 6), (412, 458, 4), (420, 446, 2.5)))
    # Wasserlinie mit Schaum unter dem letzten Fall
    o += linie(welle, "#E4FCF8", 7) + linie(f"M-10 {W+9}Q110 {W+3} 240 {W+9}T480 {W+9}T720 {W+9}T970 {W+9}", "#8FDCDA", 3, 'opacity=".7"') + a_gischt(516, W, 300, 12)
    # Licht und Grün vorn
    for x, a in ((300, .3), (470, .2), (660, .22)):
        ld, lv = verlauf([(0, "#FFF9D0", a), (1, "#FFF9D0", 0)]); o += ld + pfad(f"M{x} -10h50L{x+230} 420h-120Z", lv)
    def farn(x, y, w, l, f):
        s = linie(f"M0 0Q{l*.5} -16 {l} 0", f, 5)
        for i in range(1, 9):
            t = i/9; s += blatt(round(l*t), round(-32*t*(1-t)), round(34*(1-t*.6)), 7, -60, f, None) + blatt(round(l*t), round(-32*t*(1-t)), round(34*(1-t*.6)), 7, 60, f, None)
        return g(s, x, y, 1, w)
    o += farn(-6, 424, -52, 180, "#3F8A4E") + farn(-4, 426, -14, 160, "#2E6E40") + farn(968, 408, -128, 160, "#3F8A4E") + farn(968, 428, -164, 150, "#2E6E40")
    o += a_tann(14, 342, 2.1, "#1F4F42", "#173E36") + a_tann(950, 318, 2.3, "#1F4F42", "#173E36")
    return o

# ---------- meer-kueste ----------
def a_krabbe(x, y, s=1):
    """Strandkrabbe von vorn oben: 8 Laufbeine, 2 Scheren, je 5 Seitenzähne am Panzer, 3 Stirnzacken"""
    F, FD, FH, BE, BED = "#6F8A3C", "#4F6A2C", "#A9BF5E", "#8C8A3A", "#666A28"
    def bein(p, i, seite):
        (ax, ay), (bx, by), (cx, cy), (dx, dy) = p; f, fd = (BE, BED) if seite < 0 else (BED, "#4E521F")
        return (linie(f"M{ax} {ay}L{bx} {by}", f, 21) + linie(f"M{bx} {by}L{cx} {cy}", fd, 15) + pfad(f"M{cx-7*seite} {cy-4}L{cx+7*seite} {cy+3}L{dx} {dy}Z", "#3E3A1C")
                + linie(f"M{ax} {ay-6}L{bx} {by-6}", "#C6C878", 4) + kreis(bx, by, 9, f) + kreis(cx, cy, 6.5, fd))
    o = ""
    beine = (((66, -34), (128, -82), (164, -46), (178, -10)), ((76, -14), (150, -48), (192, -6), (200, 36)), ((74, 8), (152, -6), (188, 40), (188, 82)), ((60, 26), (126, 34), (150, 70), (140, 104)))
    for seite in (-1, 1):
        for i, p in enumerate(beine): o += bein([(a*seite, b) for a, b in p], i, seite)
    k = "M0 46C-34 46 -62 34 -78 8L-96 -2L-90 -12L-108 -22L-94 -30L-106 -44L-88 -46L-94 -62L-72 -60L-70 -76L-44 -68C-34 -66 -26 -68 -18 -70L-9 -79L0 -71L9 -79L18 -70C26 -68 34 -66 44 -68L70 -76L72 -60L94 -62L88 -46L106 -44L94 -30L108 -22L90 -12L96 -2L78 8C62 34 34 46 0 46Z"
    o += pfad(k, "#E2C27A", 'transform="translate(0 9)"') + pfad(k, F) + in_form(pfad(k, "#000"), ell(74, 16, 66, 84, FD, 24) + ell(-44, -46, 36, 17, FH, -22) + ell(0, 44, 70, 14, FD))
    o += linie("M-46 -30C-30 -44 -12 -40 -10 -26M46 -30C30 -44 12 -40 10 -26M-30 -4C-14 8 14 8 30 -4M0 -40V-12", FD, 4.5) + linie("M-64 -44C-52 -56 -36 -56 -24 -52", FH, 4)
    o += "".join(kreis(a, b, c, FH, 'opacity=".75"') for a, b, c in ((-62, -16, 4), (-44, 2, 3), (-20, 18, 4), (-58, -34, 3), (14, -56, 3), (-24, -54, 4), (40, -4, 3)))
    # Augen auf kurzen Stielen
    for sx in (-28, 28):
        o += linie(f"M{sx*.8} -62L{sx} -88", BED, 11) + kreis(sx, -91, 10.5, "#1B1420") + kreis(sx-4, -95, 3.6, "#FFF")
    o += linie("M-8 -74L-16 -100M8 -74L16 -100", "#4E521F", 3) + linie("M-14 -56q14 10 28 0", "#37461E", 4)
    # Scheren
    def schere(seite, f, fd):
        a = linie("M50 30L104 56L84 90", fd, 30) + kreis(104, 56, 15, f) + linie("M54 24L100 48", "#C6C878", 5)
        hd = "M112 66C136 80 134 116 106 126C78 136 40 134 12 110C30 116 48 112 58 104C56 96 42 90 14 94C24 74 50 60 76 62C90 58 102 60 112 66Z"
        a += pfad(hd, f) + in_form(pfad(hd, "#000"), ell(70, 134, 72, 28, fd) + ell(78, 74, 28, 9, "#D2D486", -14) + pfad("M0 80H30V130H0Z", "#F0DDAA")) + linie("M34 111l6 -5l4 3l6 -6M36 93l6 5l5 -3", "#3E3A1C", 3)
        return g(a, 14*seite, 0, seite)
    o += schere(-1, "#98A244", "#6C7A30") + schere(1, "#84903A", "#586628")
    return g(o, x, y, s)
def a_herzmuschel(x, y, s=1, w=0, f="#F6DFC4", f2="#D9A98A"):
    d = "M0 22C-22 22 -44 8 -40 -10C-34 -30 -16 -36 0 -36C16 -36 34 -30 40 -10C44 8 22 22 0 22Z"
    return g(ell(6, 22, 44, 8, "#4A2E55", 0, 'opacity=".25"') + pfad(d, f) + in_form(pfad(d, "#000"), ell(30, 0, 30, 46, f2, 0, 'opacity=".55"') + "".join(linie(f"M0 26L{a} -44", f2, 3.5) for a in (-48, -30, -14, 2, 18, 34, 50))) + ell(0, 21, 13, 5, f2), x, y, s, w)
def a_miesmuschel(x, y, s=1, w=0):
    d = "M-46 4C-30 -18 16 -30 40 -14C54 -2 40 16 14 18C-12 20 -36 14 -46 4Z"
    return g(ell(6, 17, 46, 7, "#2A1C45", 0, 'opacity=".3"') + pfad(d, "#3A3E6E") + in_form(pfad(d, "#000"), ell(10, 22, 56, 18, "#262648")) + linie("M-30 2C-6 -14 22 -18 36 -8M-20 8C0 0 24 -4 38 2", "#8C93CF", 3), x, y, s, w)
def a_horst(x, y, s=1, saat=1, n=15):
    """Büschel Strandhafer mit Ähren"""
    z = random.Random(saat); o = ""
    for i in range(n):
        dx = -62 + i*124/n + z.randint(-8, 8); h = z.randint(56, 112) - abs(dx)*.4; f = z.choice(("#B9A84E", "#8F9A4A", "#D8C66A", "#6F8444"))
        o += pfad(f"M{dx*.25-4:.0f} 0Q{dx*.5:.0f} {-h*.8:.0f} {dx*1.3:.0f} {-h:.0f}Q{dx*.6+3:.0f} {-h*.65:.0f} {dx*.25+4:.0f} 0Z", f)
        if i % 4 == 1: o += g(ell(0, 0, 4.5, 17, "#E8CF84") + ell(1.5, 1, 2, 15, "#C4A552"), round(dx*1.3), round(-h-8), 1, dx*.6)
    return g(o, x, y, s)

@bild("meer-kueste", (210, 0, 540, 540))
def a_meer():
    HZ = 232
    o = a_himmel([(0, "#8C7FC4", 1), (.45, "#E893AE", 1), (1, "#FFD7A8", 1)], HZ) + sonne(318, 196, 44, "#FFE39A")
    for x, y, b in ((200, 74, 190), (290, 92, 120), (770, 54, 200), (850, 74, 130), (420, 130, 130), (90, 150, 110), (640, 180, 90)):
        o += rect(x-b/2, y, b, 13, "#F7B3BE", 7, 'opacity=".75"') + rect(x-b*.3, y+11, b*.6, 5, "#FFD3B8", 3, 'opacity=".85"')
    # Meer
    o += rect(0, HZ, B, 66, "#6A78B8") + rect(0, HZ, B, 4, "#FFE0B0") + rect(0, HZ+34, B, 34, "#7C83BE")
    for i, (x, l) in enumerate(((318, 130), (318, 90), (318, 110), (318, 60), (318, 80))): o += rect(x-l/2, HZ+7+i*11, l, 4.5, "#FFD98E", 2, 'opacity=".85"')
    for x, y, l in ((70, 250, 50), (180, 276, 40), (480, 246, 34), (560, 270, 60), (860, 252, 40)): o += rect(x, y, l, 3, "#C9C4EC", 2)
    # Segelboot am Horizont
    o += g(pfad("M-22 0H22L14 9H-14Z", "#4A3566") + linie("M0 0V-48", "#4A3566", 3) + pfad("M3 -46C18 -32 24 -18 26 -6H3Z", "#FFF3E0") + pfad("M-3 -38L-20 -6H-3Z", "#F5C9C0") + linie("M-32 13H32", "#FFD9B8", 3), 420, HZ+4)
    o += linie("M520 108q9 -8 18 0q9 -8 18 0M492 134q6 -6 12 0q6 -6 12 0M140 100q8 -7 16 0q8 -7 16 0", "#4A3566", 3)
    # Watt
    o += pfad("M-10 290C160 280 320 300 480 292C660 284 820 300 970 288V550H-10Z", "#C99A9C") + pfad("M-10 352C150 334 300 364 470 350C640 338 830 366 970 350V550H-10Z", "#B9888F") + pfad("M-10 440C160 418 300 462 480 448C650 434 820 470 970 446V550H-10Z", "#A87884")
    for x, y, a in ((90, 320, 74), (250, 392, 52), (80, 470, 66), (660, 420, 56), (820, 510, 90), (560, 322, 46)):
        o += ell(x, y, a, a*.13, "#EBB2BC", 0, 'opacity=".75"') + ell(x-a*.2, y-2, a*.45, a*.045, "#FFE0CC", 0, 'opacity=".85"')
    z = random.Random(7)
    for i in range(26):
        x, y = z.randint(20, 940), z.randint(308, 530); l = 14 + (y-300)*.14
        o += linie(f"M{x} {y}q{l/2:.0f} -5 {l:.0f} 0q{l/2:.0f} 5 {l:.0f} 0", "#9A6C7E", 3, 'opacity=".6"')
    for x, y in ((132, 398), (170, 420), (706, 370), (120, 520), (680, 500), (300, 318)): o += linie(f"M{x} {y}c-8 -8 6 -12 6 -4c0 6 -10 6 -6 -2M{x+2} {y+2}q8 2 12 -4", "#8A5E70", 4)
    # Priel
    p = [(546, 288), (520, 300), (430, 300), (452, 322), (476, 346), (640, 344), (630, 372), (620, 406), (300, 370), (232, 420), (170, 466), (300, 500), (250, 560)]
    o += a_band(p, (8, 20, 36, 62, 130), "#8E6478") + a_band(p, (4, 13, 27, 50, 112), "#9C8CC4") + a_band(p, (2, 7, 14, 26, 58), "#E9A9BC", versatz=-.12) + a_band(p, (1, 2, 5, 9, 20), "#FFD9BC", versatz=-.2)
    # Düne mit Leuchtturm
    duene = "M520 320C580 306 610 264 660 252C700 242 742 262 780 248C840 226 910 236 970 214V372C880 368 800 388 720 362C650 340 590 344 520 320Z"
    o += ell(720, 362, 210, 16, "#8E6478", 0, 'opacity=".5"') + pfad(duene, "#F2C992") + in_form(pfad(duene, "#000"), pfad("M520 322C620 318 670 340 760 330C850 320 900 340 970 320V400H520Z", "#D9A578") + pfad("M780 248C820 262 850 300 920 300H970V200Z", "#E4B584"))
    def turm(x, y):
        form = f"M{x-42} {y}L{x-27} {y-168}H{x+27}L{x+42} {y}Z"
        s = pfad(form, "#FFF6E6") + in_form(pfad(form, "#000"), rect(x-60, y-166, 120, 34, ROT) + rect(x-60, y-98, 120, 34, ROT) + rect(x-60, y-32, 120, 40, ROT) + pfad(f"M{x+4} {y-200}H{x+60}V{y+4}H{x+14}Z", "#3B1F55", 'opacity=".22"'))
        s += pfad(f"M{x-10} {y-4}V{y-22}C{x-10} {y-36} {x+8} {y-36} {x+8} {y-22}V{y-4}Z", "#4A3566") + rect(x-6, y-58, 10, 16, "#4A3566", 4) + rect(x-5, y-122, 9, 14, "#4A3566", 4)
        s += rect(x-38, y-178, 76, 11, "#4A3566", 3) + "".join(rect(a, y-194, 3.5, 17, "#4A3566") for a in range(x-36, x+38, 12)) + rect(x-38, y-197, 76, 5, "#4A3566", 2)
        s += rect(x-21, y-216, 42, 39, "#FFE9A0") + rect(x-21, y-216, 4, 39, "#4A3566") + rect(x-2, y-216, 4, 39, "#4A3566") + rect(x+17, y-216, 4, 39, "#4A3566")
        s += pfad(f"M{x-29} {y-214}C{x-24} {y-244} {x+24} {y-244} {x+29} {y-214}Z", ROT) + pfad(f"M{x+4} {y-236}C{x+20} {y-232} {x+27} {y-224} {x+29} {y-214}H{x+10}Z", ROT_D) + kreis(x, y-242, 6, ROT_D) + linie(f"M{x} {y-246}V{y-258}", "#4A3566", 3)
        return s
    o += schein(664, 70, 110, "#FFF0B0", .85) + pfad("M646 64L470 22V100L646 76Z", "#FFF0B8", 'opacity=".22"') + turm(664, 270)
    o += g(rect(-32, -28, 64, 30, "#FFF3DC") + pfad("M-40 -26L-20 -48H20L40 -26Z", "#8A4A5E") + rect(-20, -18, 12, 12, "#FFD67A") + rect(8, -18, 12, 20, "#4A3566") + rect(16, -52, 8, 14, "#8A4A5E"), 746, 260)
    for x, y, sc, sa, n in ((566, 318, .55, 1, 11), (620, 296, .7, 2, 13), (710, 290, .6, 3, 11), (802, 288, .85, 4, 14), (880, 268, .95, 5, 15), (944, 300, 1.1, 6, 15), (850, 362, .9, 7, 13), (760, 340, .5, 8, 9)):
        o += a_horst(x, y, sc, sa, n)
    o += "".join(rect(a, b-30, 7, 34, "#8A5A50", 3) + rect(a+4, b-30, 3, 34, "#5F3A40") for a, b in ((538, 342), (566, 350), (598, 353))) + linie("M541 322L569 330L601 333", "#C9A57A", 3)
    # Muscheln, Spuren, Krabbe
    o += a_herzmuschel(236, 366, .8, -12) + a_herzmuschel(668, 482, 1.15, 14) + a_herzmuschel(722, 516, .72, -30, "#E9C4C8", "#B9848F") + a_miesmuschel(640, 530, 1, 16) + a_miesmuschel(166, 508, 1.1, -24) + a_miesmuschel(206, 530, .8, 12) + a_herzmuschel(330, 524, .75, 8, "#E9C4C8", "#B9848F") + a_miesmuschel(504, 522, .8, -10)
    o += g(pfad("M-30 12C-34 -8 -12 -26 10 -22L40 -34L28 -14C40 0 30 20 8 22C-8 24 -26 22 -30 12Z", "#F2CDA8") + linie("M-22 8C-8 -10 14 -14 28 -12M-14 18C0 2 16 -2 32 0M2 -20L14 18", "#C98F78", 3.5) + ell(-14, 10, 9, 7, "#8A4A5E", -20), 718, 408, .95, -8)
    o += g("".join(pfad("M0 -14L4 -4L15 -3L6 4L9 15L0 8L-9 15L-6 4L-15 -3L-4 -4Z", ORANGE) for _ in [0]) + kreis(0, 1, 3, "#FFD9A0") + "".join(kreis(a, b, 1.6, "#FFD9A0") for a, b in ((0, -8), (8, -1), (5, 9), (-5, 9), (-8, -1))), 204, 446, 1.5, 12)
    o += "".join(linie(f"M{a} {b}l-7 5M{a} {b}l-2 8M{a} {b}l5 7", "#8A5E70", 3) for a, b in ((590, 512), (606, 488), (628, 470), (640, 444)))
    o += ell(436, 468, 204, 30, "#4A2E55", 0, 'opacity=".32"') + a_krabbe(430, 392, .95)
    return o + a_horst(14, 556, 1.5, 11, 16) + a_horst(950, 548, 1.35, 12, 16)

# ---------- gewaesser-erkunden ----------
def a_stiefel(x, y, s=1, f=GELB, f2=GELB_D, nach=1):
    """Gummistiefel von vorn, Sohlenmitte bei (x, y)"""
    d = "M-19 -76H19L17 -32C18 -20 36 -20 36 -6C36 2 28 2 20 2H-20C-24 -10 -20 -30 -18 -40Z"
    o = pfad(d, f) + in_form(pfad(d, "#000"), rect(5, -90, 50, 100, f2)) + rect(-22, -80, 44, 10, f2, 5) + rect(-22, -3, 60, 8, "#5F3522", 4) + linie("M-10 -64V-26", "#FFFFFF", 5, 'opacity=".55"')
    return g(o, x, y, s*nach)
def a_larve_klein(x, y, s=1, w=0):
    o = "".join(linie(d, "#5C5030", 3) for d in ("M-8 0L-18 -14M2 0L0 -16M10 0L20 -14M-8 0L-18 14M2 0L0 16M10 0L20 14",))
    o += ell(8, 0, 22, 9, "#8A7A44") + "".join(linie(f"M{a} -8V8", "#6E6034", 2) for a in (8, 16, 22)) + ell(-14, 0, 10, 8, "#6E6034") + kreis(-18, -6, 3.5, "#1B1420") + kreis(-18, 6, 3.5, "#1B1420") + linie("M30 -2l7 -3M30 2l7 3", "#5C5030", 2.5)
    return g(o, x, y, s, w)
def a_schnecke(x, y, s=1):
    o = pfad("M-24 10C-30 4 -20 0 -8 2L22 10C16 18 -10 18 -24 10Z", "#C9A06A") + linie("M-20 6L-28 -6M-15 5L-18 -8", "#A8814E", 3)
    o += kreis(4, -2, 16, "#8A4A30") + pfad("M4 -18A16 16 0 0 1 4 14Z", "#6E3824") + linie("M4 -2a4 4 0 0 1 5 3a8 8 0 0 1 -12 2a11 11 0 0 1 14 -15", "#D89A70", 3)
    return g(o, x, y, s)
def a_kaefer(x, y, s=1, w=0):
    """Wasserkäfer von oben"""
    o = linie("M-6 -10L-16 -20L-24 -20M2 -11L2 -24L-4 -30M-6 10L-16 20L-24 20M2 11L2 24L-4 30", "#2A2A20", 3) + linie("M10 -10L22 -20L36 -18M10 10L22 20L36 18", "#4A3A20", 4.5)
    o += ell(6, 0, 20, 14, "#3E4A2A") + ell(6, 0, 16, 11, "#5A6A34") + linie("M-4 0H24", "#2A3418", 2) + ell(-15, 0, 8, 9, "#2E3820") + kreis(-19, -6, 2.6, "#E8D27A") + kreis(-19, 6, 2.6, "#E8D27A") + ell(2, -6, 9, 3, "#A9BC70", -8)
    return g(o, x, y, s, w)

@bild("gewaesser-erkunden", (178, 0, 566, 540))
def a_erkunden():
    o = a_himmel([(0, "#8FCDF2", 1), (1, "#E4F6E9", 1)], 260) + sonne(690, 70, 40) + wolke(230, 56, .8) + wolke(900, 90, .9) + wolke(520, 36, .5)
    # anderes Ufer
    for x, y, s in ((10, 226, 1), (86, 220, .8), (160, 224, .62), (536, 214, .55), (600, 218, .72), (880, 222, 1.05), (950, 214, .85), (330, 216, .5)): o += laubbaum(x, y, s, "#5DAE74", "#479060", "#84C894")
    o += pfad("M-10 214C120 196 260 226 400 214C540 200 650 236 790 208C860 196 920 214 970 204V300H-10Z", "#8CCB6E")
    o += busch(232, 224, .6, "#5DAE74", "#479060") + busch(462, 220, .5, "#5DAE74", "#479060")
    # Begleitperson mit Bestimmungsbuch
    o += schatten(792, 246, 34, 6) + mensch(792, 176, .4, 2, "grau", "kurz", (ORANGE, ORANGE_D), ((-72, -16, -22, -14), (72, -16, 22, -14)), hose=(NACHT, NACHT_D), kind=False, brille=NACHT_D, blick=-.6) + g(rect(-20, -14, 40, 26, TUERKIS, 3) + rect(-2, -14, 4, 26, CREME), 792, 171)
    # Teich
    teich = "M-10 252C90 236 170 262 290 256C420 248 520 236 640 252C760 266 860 240 970 248V450H-10Z"
    o += pfad(teich, "#4FB3C4") + in_form(pfad(teich, "#000"), rect(0, 230, B, 36, "#7FD0CE") + pfad("M-10 330C200 310 400 350 600 330C800 312 900 340 970 326V420H-10Z", "#3A9CB4") + "".join(ell(x, 262, a, 34, "#3F9C86", 0, 'opacity=".45"') for x, a in ((70, 80), (610, 60), (900, 90))))
    for x, y, l in ((120, 300, 60), (480, 276, 80), (700, 296, 52), (620, 350, 70), (200, 350, 46), (820, 280, 50), (440, 330, 40)): o += linie(f"M{x} {y}h{l}", "#D6F5F2", 4, 'opacity=".8"')
    for x, y, s in ((690, 326, 1), (746, 312, .8), (90, 280, .7)): o += a_seerosenblatt(x, y, round(34*s), round(10*s))
    o += g(pfad("M0 0C-12 -6 -12 -20 -6 -22L0 -14L6 -22C12 -20 12 -6 0 0Z", "#F293B4") + pfad("M0 0C-4 -10 -3 -22 0 -26C3 -22 4 -10 0 0Z", "#FBC0D4"), 692, 322)
    for x, h, n in ((848, 130, -18), (868, 104, 14), (892, 150, -4), (918, 118, 20), (944, 140, 8), (30, 110, -12), (56, 138, 10), (84, 92, 22)): o += a_schilf(x, 346, h, n, 11, "#4F8A44")
    o += a_kolben(904, 346, 140, 6, .7) + a_kolben(46, 346, 120, -6, .65)
    # Ufer vorn
    ufer = "M-10 392C90 366 180 404 300 398C390 396 410 432 500 434C610 436 650 392 720 374C800 354 880 366 970 360V550H-10Z"
    o += pfad("M-10 380C90 354 180 392 300 386C390 384 410 420 500 422C610 424 650 380 720 362C800 342 880 354 970 348V362C880 368 800 356 720 376C650 394 610 438 500 436C410 434 390 398 300 400C180 406 90 368 -10 394Z", "#C9A66B") + pfad(ufer, "#6DB85A") + in_form(pfad(ufer, "#000"), pfad("M-10 456C150 430 300 480 460 462C640 442 800 470 970 430V550H-10Z", "#58A34C") + pfad("M-10 520C200 496 500 540 970 500V550H-10Z", "#47903F"))
    z = random.Random(9)
    o += "".join(gras(z.randint(0, 950), z.randint(420, 536), z.uniform(.35, .6), "#3F8A3C") for _ in range(16))
    a0 = o; o = ""
    # Kind mit Kescher
    o += schatten(322, 468, 92, 15, "#1B3A20", .3)
    stab = linie("M300 236L530 352", "#A5672F", 11) + linie("M300 233L530 349", "#E0AE6C", 4)
    beutel = "M528 362C536 418 566 440 586 418C602 402 604 382 602 368Z"
    netz = pfad(beutel, "#EDF7F2", 'opacity=".75"') + in_form(pfad(beutel, "#000"), "".join(linie(f"M{520+i*14} 350l40 90M{610-i*14} 350l-40 90", "#7FA89C", 2) for i in range(7)) + rect(500, 392, 130, 70, "#4FB3C4", 0, 'opacity=".72"'))
    netz += f'<ellipse cx="565" cy="365" rx="38" ry="13" fill="#D6EFE8" fill-opacity=".45" stroke="#24745A" stroke-width="7" transform="rotate(8 565 365)"/>'
    o += mensch(318, 306, .93, 3, "schwarz", "locken", (ROT, ROT_D), ((-40, -30, -38, -30), (76, -24, 106, -11)), mund="lacht", blick=.9, hose=(BLAU_D, NACHT))
    o += a_stiefel(294, 470, -1.14) + a_stiefel(343, 470, 1.14)
    o += stab + netz
    # linker Arm vor dem Körper, runde Hand umfasst den Stiel
    o += linie("M276 252L260 296L332 261", ROT_D, 28) + linie("M276 250L261 293L330 261", ROT, 24) + kreis(345, 258, 15, HAUT[3][0]) + kreis(417, 295, 14.5, HAUT[3][1])
    # Tropfen und Wellenringe am Netz
    o += "".join(f'<ellipse cx="568" cy="394" rx="{a}" ry="{a*.22:.0f}" fill="none" stroke="#E4FBF8" stroke-width="3" opacity="{d}"/>' for a, d in ((36, .95), (58, .55))) + "".join(pfad(f"M{x} {y}q6 9 0 12q-6 -3 0 -12Z", "#D6F5F2") for x, y in ((520, 376), (610, 374), (616, 394)))
    o = a0 + g(o, -40, 0)
    d0 = o; o = ""
    # Kind mit Brille kniet an der Schale
    o += schatten(664, 480, 150, 18, "#1B3A20", .3)
    o += g(a_stiefel(0, 0, .72, TUERKIS, TUERKIS_D), 744, 462, 1, -62)
    o += pfad("M628 416H704C712 440 750 462 752 486C753 508 732 516 708 508L648 470H628Z", GRUEN_D) + pfad("M704 416C712 440 750 462 752 486C753 508 732 516 708 508C730 490 700 452 678 416Z", "#1B5C46")
    o += pfad("M612 418H706L712 462H606Z", GRUEN_D) + pfad("M660 418H706L712 462H660Z", "#1B5C46")
    b0 = o; o = ""
    # Schale
    o += schatten(562, 528, 148, 12, "#1B3A20", .32) + pfad("M444 446H662L694 512C694 524 688 528 676 528H430C418 528 412 524 414 512Z", "#FFFFFF") + pfad("M414 512H694C694 524 688 528 676 528H430C418 528 412 524 414 512Z", "#C9D8E2")
    o += pfad("M452 453H654L680 508H428Z", "#BFE6EC") + pfad("M452 453H654L660 466H446Z", "#97CFDC")
    o += a_larve_klein(492, 488, 1.05, -12) + a_schnecke(556, 480, .9) + a_kaefer(624, 494, .8, 20)
    o += "".join(ell(x, y, 6, 4.5, "#2F2A24") + linie(f"M{x+4} {y}q10 -5 16 1", "#2F2A24", 3) for x, y in ((584, 466), (466, 470))) + linie("M520 462q14 -6 26 0M636 476q10 -4 18 0M446 500h20", "#FFFFFF", 3)
    o = b0 + g(o, 26, 0)
    o += mensch(656, 369, .9, 1, "rot", "bob", (GELB, GELB_D), ((-96, -4, -86, 80), (92, -26, 40, 50)), mund="offen", blick=-.8, brille=NACHT, neig=-6)
    # Pinsel und kleiner Löffel zum Umsetzen
    o += linie("M586 438L568 474", "#A5672F", 8) + ell(565, 480, 11, 7, "#E9EDF0", -60) + kreis(579, 441, 13.5, HAUT[1][0])
    o = d0 + g(o, -15, 0)
    c0 = o; o = ""
    # Becherlupe mit Käfer
    o += schatten(268, 522, 66, 10, "#1B3A20", .3)
    glas = "M222 446H306L300 512C298 524 230 524 228 512Z"
    o += pfad(glas, "#DDF3FA", 'opacity=".75"') + ell(264, 512, 34, 7, "#7FBF62") + blatt(236, 512, 56, 14, -14, "#4FA66B", GRUEN_D) + a_kaefer(266, 496, .78, -16)
    o += linie("M232 458L236 506", "#FFFFFF", 7, 'opacity=".75"') + rect(214, 428, 100, 22, ROT, 9) + rect(214, 440, 100, 10, ROT_D, 5) + ell(264, 428, 40, 10, "#CFEFF8") + f'<ellipse cx="264" cy="428" rx="40" ry="10" fill="none" stroke="{ROT}" stroke-width="7"/>' + linie("M242 425q10 -5 24 -4", "#FFFFFF", 3.5)
    o = c0 + g(o, 112, 0)
    o += gras(150, 548, 1.2, "#2F7A38") + gras(800, 540, 1.3, "#2F7A38") + gras(906, 552, 1, "#2F7A38") + gras(40, 530, .9, "#2F7A38")
    o += blume(108, 548, 74, 1, "#FFFFFF", GELB) + blume(842, 546, 88, 1, "#FFFFFF", GELB, 7) + blume(770, 556, 54, .9, GELB, ORANGE)
    return o

# ---------- wasserpflanzen ----------
def a_wedel(x, y, s=1, w=0, f="#B98A4E", f2="#9A6A38"):
    """Schilfrispe: locker, zur Seite geneigt"""
    d1 = "M0 0Q4-30 16-56"; d2 = ""
    for i in range(8):
        t = i/8; a, b = 16*t*t, -56*t
        d1 += f"M{a:.0f} {b:.0f}q{14-4*t:.0f}-8 {24-6*t:.0f} 8"; d2 += f"M{a:.0f} {b-3:.0f}q-8-10 {-(15-5*t):.0f}-1"
    o = linie(d1, f2, 4.5) + linie(d2, f, 4)
    return g(o + ell(18, -60, 4, 10, f, 24), x, y, s, w)
def a_halm(x, y, h, neig, saat):
    z = random.Random(saat); tx, ty = x+neig, y-h
    o = linie(f"M{x} {y}Q{x+neig*.2:.0f} {y-h*.55:.0f} {tx} {ty}", "#6E9A3C", 7)
    for t, seite in ((.34, -1), (.52, 1), (.7, -1), (.84, 1)):
        bx = x + neig*(.4*t*(1-t)+t*t); by = y - h*(1.1*t*(1-t)+t*t); l = z.randint(58, 90)*seite
        o += pfad(f"M{bx:.0f} {by:.0f}Q{bx+l*.55:.0f} {by-34:.0f} {bx+l:.0f} {by-z.randint(14, 34):.0f}Q{bx+l*.5:.0f} {by-22:.0f} {bx:.0f} {by+12:.0f}Z", z.choice(("#7FAE45", "#5E8C36", "#95BE52")))
    return o + a_wedel(tx, ty+2, 1 if neig >= 0 else .9)
def a_erlenblatt(x, y, l, w, f, f2):
    """rundliches Erlenblatt mit eingekerbter Spitze"""
    b = l*.52
    d = f"M0 0C{l*.1:.0f} {-b:.0f} {l*.8:.0f} {-b*1.15:.0f} {l} {-b*.28:.0f}L{l*.88:.0f} 0L{l} {b*.28:.0f}C{l*.8:.0f} {b*1.15:.0f} {l*.1:.0f} {b:.0f} 0 0Z"
    return g(pfad(d, f) + pfad(f"M0 0C{l*.1:.0f} {b:.0f} {l*.8:.0f} {b*1.15:.0f} {l} {b*.28:.0f}L{l*.88:.0f} 0Z", f2) + (linie(f"M0 0H{l*.8:.0f}", "#A8D47A", 1.5) if f == "#63AE58" else ""), x, y, 1, w)
def a_tausendblatt(x, y, h, neig, f, f2):
    """Tausendblatt: fein gefiederte Blätter in Quirlen"""
    o = linie(f"M{x} {y}C{x-26} {y-h*.33:.0f} {x+30} {y-h*.66:.0f} {x+neig} {y-h}", f2, 5)
    n = int(h//26); d1 = d2 = ""
    for i in range(1, n+1):
        t = i/n; u = 1-t
        px = u*u*u*x + 3*u*u*t*(x-26) + 3*u*t*t*(x+30) + t*t*t*(x+neig); py = y - h*t; l = 36 - 14*t*t
        for dx, dy in ((-l, -8), (l, -8), (-l*.75, -20), (l*.75, -20)):
            d1 += f"M{px:.0f} {py:.0f}q{dx*.55:.0f} 2 {dx:.0f} {dy:.0f}"
            d2 += f"M{px+dx*.35:.0f} {py:.0f}l{dx*.14:.0f}-9M{px+dx*.65:.0f} {py+dy*.45:.0f}l{dx*.16:.0f}-9M{px+dx*.5:.0f} {py+dy*.25:.0f}l{dx*.2:.0f} 6"
    return o + linie(d1, f, 3) + linie(d2, f, 2) + kreis(x+neig, y-h-3, 5, f)
def a_laichkraut(x, y, h, neig, f="#8DAE3C", f2="#6F8E2C"):
    o = linie(f"M{x} {y}Q{x-neig} {y-h*.5:.0f} {x+neig} {y-h}", f2, 4.5)
    for i in range(1, 7):
        t = i/7; px = (1-t)**2*x + 2*t*(1-t)*(x-neig) + t*t*(x+neig); py = y-h*t; s = 1 if i % 2 else -1
        d = f"M0 0C10 -16 40 -16 58 -2C40 12 12 14 0 0Z"
        o += g(pfad(d, f, 'opacity=".92"') + linie("M4 0Q30-4 52-2", "#C9DE7A", 2.5), round(px), round(py), .95, -32 if s > 0 else -148)
    return o + blatt(round(x+neig), round(y-h), 30, 9, -90, f, f2)

@bild("wasserpflanzen", (222, 0, 552, 540))
def a_pflanzen():
    W = 262
    o = a_himmel([(0, "#A8DDF5", 1), (1, "#F4FAD8", 1)], W) + sonne(580, 92, 42, "#FFE27A") + wolke(440, 66, .8) + wolke(860, 112, 1) + wolke(226, 44, .55)
    o += pfad("M130 262C250 210 350 244 450 232C560 220 640 186 760 206C850 222 920 200 970 210V262Z", "#B5DC8E") + pfad("M200 262C340 240 480 262 600 244C720 228 830 256 970 236V262Z", "#8FC874")
    for x, y, s in ((730, 232, .42), (762, 234, .54), (905, 240, .36)): o += laubbaum(x, y, s, "#7FB96A", "#69A457", "#9CCF80")
    md, mv = verlauf([(0, "#8FDCD8", 1), (.5, "#3FAAB4", 1), (1, "#1F6E86", 1)]); o += md + rect(0, W, B, H-W, mv) + rect(0, W, B, 5, "#E8FFF8")
    for x, a in ((420, .28), (590, .18), (780, .22)):
        ld, lv = verlauf([(0, "#F2FFE0", a), (1, "#F2FFE0", 0)]); o += ld + pfad(f"M{x} {W}h56l90 240h-130Z", lv)
    # Grund: Böschung fällt nach rechts ab
    boden = "M-10 176C40 172 100 190 148 236C196 282 220 318 300 346C380 372 420 420 510 442C600 466 660 492 760 498C850 506 910 512 970 506V550H-10Z"
    o += pfad(boden, ERDE) + in_form(pfad(boden, "#000"), pfad("M-10 250C90 262 140 330 250 390C350 440 470 500 700 522C820 534 920 530 970 530V550H-10Z", ERDE_D) + pfad("M-10 350C80 380 120 460 260 490C380 520 480 540 600 550H-10Z", "#51291A") + koerner([ERDE_H, "#A9846A", "#55301E"], 20, 0, 700, 270, 536, 6))
    o += linie("M148 236C196 282 220 318 300 346C380 372 420 420 510 442C600 466 660 492 760 498C850 506 910 512 970 506", "#B89461", 9)
    o += linie("M-10 176C40 172 100 190 148 236", "#6DB85A", 17) + "".join(gras(x, y, .55, "#57A046") for x, y in ((24, 176), (112, 206), (140, 232)))
    for x, y, a in ((420, 406, 16), (560, 456, 12), (720, 500, 20), (846, 512, 13), (908, 510, 18), (262, 336, 11)):
        o += ell(x, y, a, a*.66, "#9AA6A0") + ell(x-a*.3, y-a*.24, a*.36, a*.18, "#D2DAD2", -15)
    # Schwarz-Erle mit Zapfen, Wurzeln bis ins Wasser
    o += linie("M80 196C110 220 140 236 178 290M66 200C82 250 130 290 150 330M96 200C128 208 160 232 214 290", "#8E4A32", 7)
    o += pfad("M44 196C58 150 56 100 52 40H84C82 100 82 150 104 198C86 192 66 192 44 196Z", "#6A5247") + pfad("M72 40H84C82 100 82 150 104 198L80 194C70 150 74 90 72 40Z", "#4E3B34") + linie("M60 92h12M56 130h14M66 160h10", "#3C2C28", 4) + linie("M60 100C30 84 10 90 -10 80M78 80C110 56 130 60 168 40M70 120C100 108 130 118 162 104", "#6A5247", 9)
    z = random.Random(14)
    for cx, cy, rx, ry, n in ((60, 34, 120, 60, 22), (6, 110, 60, 44, 8), (160, 52, 58, 36, 7), (152, 110, 42, 26, 4)):
        o += ell(cx, cy, round(rx*.9), round(ry*.85), "#357A42")
        for i in range(n):
            x, y = cx + z.uniform(-rx, rx), cy + z.uniform(-ry, ry)
            hell = (x-cx)/rx + (y-cy)/ry < -.3
            o += a_erlenblatt(round(x), round(y), z.randint(30, 40), z.randint(0, 360), *(("#63AE58", "#4F9A4A") if hell else z.choice((("#3F8A48", "#2F7340"), ("#4C9A4E", "#3A8242")))))
    for x, y in ((150, 134), (176, 72), (26, 146), (112, 92)):
        o += linie(f"M{x} {y-20}L{x} {y}M{x} {y-12}l13 9", "#4E3B34", 2.5) + "".join(ell(a, b, 6, 9, "#6E4526") + linie(f"M{a-4} {b-3}h8M{a-4} {b+3}h8", "#A8764A", 1.8) for a, b in ((x, y+7), (x+15, y+3)))
    # Schilf
    for x, y, h, n, sa in ((206, 300, 190, -26, 1), (236, 326, 248, 6, 2), (270, 338, 214, -8, 3), (300, 348, 272, 30, 4), (254, 334, 150, 36, 5)):
        o += a_halm(x, y, h, n, sa)
    # Rohrkolben
    for x, y, h, n in ((356, 366, 228, -14), (386, 380, 270, 10), (414, 392, 206, 26)):
        o += "".join(pfad(f"M{x-6} {y}Q{x+a*.3} {y-h*.6:.0f} {x+a} {y-h*k:.0f}Q{x+a*.4+10} {y-h*.5:.0f} {x+7} {y}Z", f) for a, k, f in ((-42, .72, "#4F8A3C"), (38, .66, "#66A046"))) + a_kolben(x, y, h, n, 1.05)
    # Seerosen: Stiele vom Wurzelstock am Grund
    o += ell(560, 458, 44, 16, "#6E5A2E") + "".join(ell(x, 456, 6, 4, "#4E3E1E") for x in (536, 556, 578))
    for a, b, c in ((520, 268, 470), (636, 274, 690), (578, 264, 550)):
        o += linie(f"M560 452C{(a+560)/2+30:.0f} 410 {c} {b+90} {a} {b}", "#3E7F45", 7) + linie(f"M558 452C{(a+560)/2+28:.0f} 410 {c-2} {b+90} {a-2} {b}", "#7CB85E", 2.5)
    # Tausendblatt und Laichkraut, ganz unter Wasser
    o += a_tausendblatt(672, 490, 160, -10, "#3F9A5A", "#2C7A48") + a_tausendblatt(716, 500, 196, 12, "#57B268", "#3A8C50") + a_tausendblatt(756, 500, 132, 20, "#2F8A55", "#236B44")
    o += a_laichkraut(826, 506, 184, 20) + a_laichkraut(880, 510, 140, -18, "#A3B848", "#82962E") + a_laichkraut(932, 508, 200, 14, "#7E9E36", "#627E28")
    o += a_fisch(780, 340, .85, "#F0B44A", "#C98A24", "#E9553D") + a_fisch(836, 372, .6, "#F0B44A", "#C98A24", "#E9553D", -6)
    o += a_seerosenblatt(510, W+8, 68, 18, "#4FA862", "#38874F", 130) + a_seerosenblatt(636, W+14, 76, 20, "#5CB368", "#3F9052", 20) + a_seerosenblatt(578, W+2, 46, 12, "#469C5A", "#328047", 250)
    bl = "".join(g(pfad("M0 0C16 -10 14 -44 0 -56C-14 -44 -16 -10 0 0Z", f) + pfad("M0 0C16 -10 14 -44 0 -56Z", f2), 0, 0, k, w) for w, k, f, f2 in ((-74, .9, "#EEF4F0", "#D8E4E0"), (74, .9, "#EEF4F0", "#D8E4E0"), (-48, 1, "#FFFFFF", "#E4EDEA"), (48, 1, "#FFFFFF", "#E4EDEA"), (-22, 1.05, "#FFFFFF", "#EAF1EE"), (22, 1.05, "#FFFFFF", "#EAF1EE"), (0, 1.1, "#FFFFFF", "#F0F4F0")))
    bl += "".join(ell(a, -14, 5, 10, GELB, a) + ell(a, -18, 2, 5, "#FFE9A0", a) for a in (-16, -6, 6, 16, 0))
    bl += "".join(g(pfad("M0 0C12 -8 11 -28 0 -36C-11 -28 -12 -8 0 0Z", "#FBFDFC"), 0, 2, 1, w) for w in (-62, 62, -26, 26))
    o += g(bl, 582, W+4, 1.02)
    # Teichhuhn auf seinem Nest
    z = random.Random(23); nest = ell(0, 6, 62, 17, "#7A5A32")
    for f in ("#C9A55A", "#A8823E", "#E0C47A", "#8A6A34"):
        nest += linie("".join(f"M{z.randint(-64, 30)} {z.randint(-2, 18)}q{z.randint(10, 30)} {z.randint(-10, 8)} {z.randint(34, 52)} {z.randint(-7, 7)}" for _ in range(7)), f, 3.5)
    huhn = pfad("M-48 -26L-66 -52L-36 -40Z", "#2E2A38") + pfad("M-58 -42L-66 -52L-50 -46Z", "#FFFFFF")
    k = "M-50 -30C-40 -50 -6 -52 10 -44C16 -62 22 -76 40 -76C54 -76 60 -64 56 -52C54 -44 50 -38 50 -28C48 -6 24 0 -4 -2C-30 -2 -52 -14 -50 -30Z"
    huhn += pfad(k, "#38344A") + in_form(pfad(k, "#000"), pfad("M-60 -32C-30 -46 -4 -40 14 -26C-6 -10 -40 -14 -60 -32Z", "#5A4638") + ell(10, -2, 60, 12, "#242032")) + linie("M-42 -20l14 -3M-24 -15l15 -2M-6 -12l14 0M10 -12l12 -2", "#F6F8FA", 4)
    huhn += pfad("M52 -66L70 -56L54 -52Z", "#E9452D") + pfad("M63 -60L70 -56L62 -54Z", GELB) + ell(50, -64, 8, 10, "#E9452D", -30) + kreis(41, -63, 4.5, "#B3261A") + kreis(41, -63, 2.4, "#150E14") + ell(28, -70, 10, 4, "#5C566E", -20)
    o += g(nest + g(huhn, -2, 0) + linie("M-58 8q30 12 62 6q30 -2 52 -12", "#C9A55A", 4) + linie("M-50 16q36 6 96 -8", "#8A6A34", 4), 466, W+2, 1.06)
    for x, y, l in ((172, W+10, 60), (360, W+16, 34), (680, W+12, 44), (760, W+6, 66), (866, W+18, 40), (306, W+26, 30)): o += rect(x, y, l, 4, "#E8FFF8", 2, 'opacity=".75"')
    o += "".join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="none" stroke="#D9FBF4" stroke-width="2"/>' for x, y, r in ((702, 300, 4), (712, 286, 3), (926, 298, 5), (460, 340, 5), (450, 318, 3)))
    # Libelle am Morgen
    return o + a_libelle(646, 160, .42, -8)

# ---------- kleintiere-im-wasser ----------
def a_glied(pts, breiten, f, hl=None, kralle=True):
    """Insektenbein aus Gliedern mit Gelenken"""
    o = "".join(linie(f"M{a[0]} {a[1]}L{b[0]} {b[1]}", f, w) + kreis(a[0], a[1], w*.56, f) for a, b, w in zip(pts, pts[1:], breiten))
    if hl: o += linie(f"M{pts[0][0]} {pts[0][1]-3}L{pts[1][0]} {pts[1][1]-3}", hl, 3)
    if kralle:
        (x0, y0), (x1, y1) = pts[-2], pts[-1]; q = math.hypot(x1-x0, y1-y0); dx, dy = (x1-x0)/q, (y1-y0)/q
        o += linie(f"M{x1} {y1}l{dx*9-dy*6:.0f} {dy*9+dx*6:.0f}M{x1} {y1}l{dx*9+dy*6:.0f} {dy*9-dx*6:.0f}", f, 3)
    return o
def a_libellenlarve(x, y, s=1, w=0):
    """Großlibellenlarve von oben, Kopf links"""
    F, D, H_, B_ = "#A89A4E", "#7C7036", "#D4C77A", "#8D8040"
    o = ""
    for seite, f, hl in ((-1, B_, H_), (1, D, "#A89A4E")):
        for pts in (((-112, 24), (-150, 70), (-196, 76), (-214, 102)), ((-74, 30), (-66, 98), (-24, 118), (-16, 152)), ((-42, 30), (30, 90), (88, 92), (130, 122))):
            o += a_glied([(a, b*seite) for a, b in pts], (19, 13, 7), f, hl)
    for seite in (-1, 1): o += linie(f"M-188 {14*seite}q-24 {4*seite} -36 {26*seite}", D, 4.5)
    ab = "M-60 -28C0 -52 80 -54 140 -34C180 -22 206 -10 214 -7L238 -12L226 0L238 12L214 7C206 10 180 22 140 34C80 54 0 52 -60 28Z"
    innen = ""
    for i, a in enumerate((-24, 10, 44, 76, 108, 136, 164, 190)):
        innen += linie(f"M{a} -60q16 60 0 120", D, 5) + linie(f"M{a+7} -52q14 52 0 104", H_, 2.5)
    innen += pfad("M-70 8C20 20 130 16 250 0V70H-70Z", "#3F3A1C", 'opacity=".28"') + linie("M-50 0H206", H_, 6, 'stroke-dasharray="18 16"')
    innen += "".join(ell(a, b, 6, 4, D) for a in (-6, 28, 61, 93, 123, 151) for b in (-22, 22))
    o += pfad(ab, F) + in_form(pfad(ab, "#000"), innen)
    o += "".join(pfad(f"M{a} {b}l18 {7 if b > 0 else -7}l-8 {-10 if b > 0 else 10}Z", D) for a in (108, 136, 164) for b in (-(38-(a-108)*.3), 38-(a-108)*.3))
    # Brust mit Flügelscheiden
    br = "M-140 -24C-124 -42 -70 -42 -48 -30V30C-70 42 -124 42 -140 24Z"
    o += pfad(br, F) + in_form(pfad(br, "#000"), rect(-150, 8, 120, 50, D))
    for seite, f in ((-1, "#8D8040"), (1, "#6E632E")):
        d = f"M-106 {26*seite}C-70 {44*seite} -14 {42*seite} 34 {24*seite}C0 {10*seite} -50 {3*seite} -100 {4*seite}Z"
        o += pfad(d, f) + linie(f"M-92 {17*seite}Q-40 {24*seite} 16 {24*seite}M-86 {10*seite}Q-46 {13*seite} -10 {16*seite}", H_, 2.5)
    o += linie("M-128 -18q18 -8 38 -6", H_, 5)
    # Kopf mit großen Augen, Fangmaske schaut unten hervor
    kopf = "M-190 -20C-178 -42 -140 -44 -130 -28C-124 -8 -124 8 -130 28C-140 44 -178 42 -190 20C-200 8 -200 -8 -190 -20Z"
    o += pfad("M-190 -13C-208 -14 -216 -8 -216 0C-216 8 -208 14 -190 13Z", "#8D8040") + linie("M-214 0H-196", D, 3)
    o += pfad(kopf, F) + in_form(pfad(kopf, "#000"), rect(-210, 6, 100, 50, D))
    for seite in (-1, 1):
        o += ell(-163, 29*seite, 23, 17, "#3A3418", -24*seite) + ell(-164, 28*seite, 19, 13, "#5E5626", -24*seite) + ell(-172, 24*seite-3, 6, 4.5, "#FFF6C0", -24*seite)
    o += linie("M-150 -6q10 6 0 12M-176 -6h8M-176 6h8", "#4A4220", 3)
    return g(o, x, y, s, w)
def a_gelbrand(x, y, s=1, w=0):
    """Gelbrandkäfer von oben, Kopf nach oben"""
    DK, OL, GE = "#232B1C", "#3D4A2A", "#E8B730"
    o = ""
    for seite in (-1, 1):
        o += a_glied([(22*seite, -42), (58*seite, -58), (62*seite, -86)], (10, 7), "#8A6420") + a_glied([(36*seite, -4), (76*seite, -2), (88*seite, 30)], (11, 8), "#8A6420")
        # Schwimmbeine mit Borstensaum
        o += linie("".join(f"M{(70+i*6)*seite} {52+i*9}l{15*seite} -7M{(70+i*6)*seite} {52+i*9}l{-3*seite} 17" for i in range(7)), "#D9A84A", 2.5)
        o += a_glied([(26*seite, 30), (68*seite, 46), (112*seite, 112)], (17, 12), "#A87828", kralle=False)
    k = "M0 -60C40 -58 56 -24 56 14C54 60 28 90 0 96C-28 90 -54 60 -56 14C-56 -24 -40 -58 0 -60Z"
    o += pfad(k, GE) + pfad("M0 -30C36 -30 46 -12 46 14C44 54 24 80 0 88C-24 80 -44 54 -46 14C-46 -12 -36 -30 0 -30Z", OL)
    o += in_form(pfad(k, "#000"), pfad("M2 -70C70 -40 70 60 2 110H80V-70Z", "#101608", 'opacity=".3"')) + linie("M0 -28V88", DK, 3) + linie("M-30 -8C-34 26 -24 56 -12 70", "#7E9050", 7)
    o += pfad("M-42 -48C-20 -66 20 -66 42 -48L50 -26C20 -34 -20 -34 -50 -26Z", GE) + pfad("M-30 -48C-12 -56 12 -56 30 -48L34 -35C14 -40 -14 -40 -34 -35Z", DK)
    kopf = pfad("M-26 -56C-28 -86 28 -86 26 -56C10 -60 -10 -60 -26 -56Z", DK)
    o += kopf + kreis(-23, -68, 8, "#0E120A") + kreis(23, -68, 8, "#0E120A") + kreis(-25, -71, 2.6, "#FFF") + kreis(21, -71, 2.6, "#FFF") + pfad("M-7 -74L0 -66L7 -74", GE)
    o += linie("M-10 -82C-22 -100 -40 -106 -58 -98M10 -82C22 -100 40 -106 58 -98", "#C9952E", 3.5)
    return g(o, x, y, s, w)
def a_posthorn(x, y, s=1):
    """Posthornschnecke: flach in einer Ebene gewunden"""
    o = pfad("M-86 58C-70 38 -40 40 -20 40H62C74 50 62 66 40 68H-60C-76 70 -90 68 -86 58Z", "#6A4038") + linie("M-72 50C-88 30 -100 8 -118 -4M-62 46C-68 22 -72 4 -84 -16", "#8A5A4A", 5.5) + kreis(-68, 52, 3.6, "#150C0C")
    sch = kreis(10, -6, 66, "#A8502E")
    o += sch + in_form(sch, kreis(36, 16, 62, "#843820", 'opacity=".7"'))
    pts = []
    for i in range(80):
        t = i/79; a = 2.3 + t*5.2*pi/1.5; r = 62*(1-t)**1.25 + 4
        pts.append((10 + 5*t + r*cos(a), -6 + 6*t + r*sin(a)))
    o += linie("M" + "L".join(f"{a:.0f} {b:.0f}" for a, b in pts), "#5E2414", 5)
    o += linie("".join(f"M{10+47*cos(a):.0f} {-6+47*sin(a):.0f}L{10+64*cos(a+.14):.0f} {-6+64*sin(a+.14):.0f}" for a in (i*.42 for i in range(15))), "#C06A40", 3)
    o += linie("M-42 -26C-32 -56 0 -70 28 -62", "#F0A878", 7)
    return g(o, x, y, s)

@bild("kleintiere-im-wasser", (206, 0, 548, 540))
def a_kleintiere():
    W = 118
    md, mv = verlauf([(0, "#3E9C8C", 1), (.4, "#1F6A6A", 1), (1, "#0C2F3E", 1)]); o = md + rect(0, 0, B, H, mv)
    ad, av = verlauf([(0, "#CFF0D8", 1), (1, "#8FCFB0", 1)]); o += ad + rect(0, 0, B, W, av) + schein(330, 0, 300, "#FFF8CC", .8)
    for x, h in ((40, 50), (90, 80), (130, 44), (820, 70), (866, 96), (918, 60), (950, 84)): o += a_schilf(x, W, h, (x % 7 - 3)*8, 12, "#4F8F5A")
    o += pfad(f"M-10 {W}Q120 {W-6} 240 {W}T480 {W}T720 {W}T970 {W}V{W+12}Q850 {W+18} 720 {W+12}T480 {W+12}T240 {W+12}T-10 {W+12}Z", "#D6F6E4", 'opacity=".85"')
    for x, b, d, n in ((200, 60, .2, 150), (330, 90, .16, 230), (520, 46, .13, 200), (650, 110, .11, 260), (850, 60, .1, 180)):
        ld, lv = verlauf([(0, "#D8FFD8", d*1.7), (1, "#D8FFD8", 0)]); o += ld + pfad(f"M{x} {W+10}h{b}l{n} 420h{-b*1.9:.0f}Z", lv)
    # Pflanzen im Hintergrund und Grund
    for x, h, f in ((40, 320, "#1D5A50"), (96, 240, "#24705A"), (168, 170, "#1D5A50"), (790, 210, "#1D5A50"), (874, 340, "#24705A"), (928, 250, "#1D5A50")):
        o += a_tausendblatt(x, 530, h, (x % 9 - 4)*6, f, f)
    o += pfad("M-10 494C100 470 190 512 320 508C450 504 520 470 660 486C790 500 870 466 970 476V550H-10Z", "#2A3A34")
    z = random.Random(19)
    for i in range(30):
        x, y, a = z.randint(0, 950), z.randint(502, 536), z.randint(10, 28)
        o += ell(x, y, a, a*.62, z.choice(("#566458", "#6E7260", "#46544E", "#7A6E54"))) + ell(x-a*.28, y-a*.24, a*.36, a*.15, "#A8B49A", -14, 'opacity=".6"')
    o += "".join(kreis(z.randint(20, 940), z.randint(150, 470), z.choice((1.5, 2, 2.5)), "#BFE8C8", 'opacity=".45"') for _ in range(50))
    # Wasserläufer auf der Wasserhaut
    def delle(x, y, a): return ell(x, y+3, a, a*.24, "#1F6A6A", 0, 'opacity=".35"') + f'<ellipse cx="{x}" cy="{y+2}" rx="{a*1.5:.0f}" ry="{a*.42:.0f}" fill="none" stroke="#FFFFFF" stroke-width="2.5" opacity=".85"/>'
    fuss = ((496, 108), (520, 134), (418, 96), (704, 98), (436, 134), (734, 134))
    o += "".join(delle(x, y, 13) for x, y in fuss)
    BN = "#2E241C"
    def wbein(pts, w=5): return linie("M" + "L".join(f"{a} {b}" for a, b in pts), BN, w)
    o += ell(580, 118, 70, 8, "#1F4F48", 0, 'opacity=".3"')
    o += wbein(((566, 74), (492, 30), (418, 96))) + wbein(((600, 74), (660, 30), (704, 98))) + wbein(((540, 82), (516, 76), (496, 108)), 6)
    k = "M522 82C530 68 552 66 574 68C606 66 640 74 662 90C630 96 600 94 574 90C552 92 530 92 522 82Z"
    o += pfad(k, "#4E3A2A") + in_form(pfad(k, "#000"), pfad("M510 84C560 88 620 84 670 92V110H510Z", "#C9BFA8")) + linie("M548 73C584 70 622 76 646 85", "#9A7A58", 4) + kreis(532, 76, 7.5, "#1B1410") + kreis(530, 73, 2.4, "#FFF") + linie("M524 76C508 62 494 60 478 66M528 71C520 52 508 44 494 42", BN, 2.5)
    o += wbein(((560, 88), (484, 78), (436, 134)), 6) + wbein(((596, 88), (670, 70), (734, 134)), 6) + wbein(((546, 88), (548, 106), (520, 134)), 6.5)
    o += linie("M394 98q-16 4 -30 0M760 136q18 4 34 -2", "#FFFFFF", 3, 'opacity=".8"')
    # Gelbrandkäfer mit Luftblase am Hinterleib
    o += a_gelbrand(336, 208, .78, 38)
    o += "".join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#CFF6E8" fill-opacity=".3" stroke="#DCFBF0" stroke-width="2.5"/>' + kreis(x-r*.34, y-r*.34, r*.24, "#FFFFFF") for x, y, r in ((266, 288, 11), (250, 264, 7), (256, 240, 4.5), (242, 214, 3), (640, 196, 5), (652, 174, 3)))
    # Ast, auf dem die Larve lauert
    o += linie("M240 548C300 470 380 420 500 384C580 360 640 330 700 268", "#4A3424", 28) + linie("M240 540C300 462 380 412 500 376C580 352 636 322 694 262", "#7A5638", 9) + linie("M470 394C500 430 540 446 590 450M610 340C650 346 676 340 700 352", "#4A3424", 12)
    for x, y, w in ((700, 268, -60), (700, 270, 10), (590, 450, 20), (700, 352, 34)): o += blatt(x, y, 58, 17, w, "#4A9A5C", "#2F7A48")
    o += ell(586, 386, 146, 22, "#06202A", -16, 'opacity=".35"') + a_libellenlarve(572, 332, .8, -15)
    # Köcherfliegenlarve im Köcher aus Steinchen und Pflanzenstücken
    z = random.Random(5)
    koe = schatten(16, 34, 100, 13, "#04181E", .45)
    rohr = "M-58 -30C-20 -40 50 -30 96 -12C108 -6 108 10 96 16C50 30 -20 36 -58 28Z"
    koe += pfad(rohr, "#8E7452")
    for reihe, yy in enumerate((-22, -4, 15)):
        for i in range(11 - (reihe == 1)):
            xx = -50 + i*14 + reihe*4; sch = 1 - max(0, xx)*.0035
            f = z.choice(("#C9A871", "#A88456", "#E2CB9A", "#8E7256", "#B9B3A0", "#6F8A50"))
            koe += ell(xx + z.randint(-2, 2), round(yy*sch + z.randint(-3, 3)), 10, round(10*sch), f, z.randint(0, 180)) + ell(xx-3, round(yy*sch-4), 4, 2.5, "#FFF1CC", -20, 'opacity=".55"')
    koe += linie("M-20 -34L40 -40M10 34L66 22", "#A8884E", 6)
    for p in (((-66, 8), (-88, 34), (-108, 34)), ((-58, 12), (-64, 42), (-84, 52)), ((-50, 16), (-40, 44), (-54, 62))): koe += a_glied(p, (8, 6), "#4A2C1C")
    koe += ell(-62, 0, 22, 23, "#E0A050") + linie("M-64 -18q10 18 0 36", "#8A4A20", 3) + ell(-84, 2, 21, 19, "#6E4024") + ell(-90, -6, 9, 5, "#A86A40", -20) + kreis(-93, -3, 6, "#150C08") + kreis(-95, -5, 2.2, "#FFF") + linie("M-102 10l-10 4M-101 4l-11 0", "#3A2012", 3.5)
    o += g(koe, 318, 474, .9, 6)
    # Posthornschnecke auf einem Stein
    o += ell(690, 518, 96, 27, "#4E5E54") + ell(660, 506, 36, 7, "#8E9C86", -6, 'opacity=".7"') + a_posthorn(678, 458, .78)
    o += a_tausendblatt(16, 560, 190, 30, "#3F8A5A", "#2C6A48") + a_tausendblatt(942, 560, 170, -34, "#3F8A5A", "#2C6A48")
    return o


# ---------- Tiere (Helfer mit b_) ----------

def b_vl(farben, x=0, y=0, w=B, h=H, winkel="senkrecht"):
    d, v = verlauf(farben, winkel); return d + rect(x, y, w, h, v)
def b_teil(d, f, innen=""):
    """Form füllen, Schattierung innen zuschneiden"""
    s = pfad(d, f); return s + (in_form(pfad(d, "#000"), innen) if innen else "")

# ================= Biber =================
def b_zweige(n, x0, x1, y0, y1, l, w, farben, z, maxw=30, form=None):
    """viele Äste als wenige Pfade: je Farbe ein Pfad, dazu helle Schnittenden"""
    d = {f: "" for f in farben}; e = ""
    while n:
        x, y = z.randint(x0, x1), z.randint(y0, y1)
        if form and not form(x, y): continue
        t = z.randint(-maxw, maxw)*pi/180; dx, dy = cos(t)*l/2, sin(t)*l/2
        d[z.choice(farben)] += f"M{x-dx:.0f} {y-dy:.0f}L{x+dx:.0f} {y+dy:.0f}"; e += f"M{x+dx:.0f} {y+dy:.0f}h.1"; n -= 1
    return "".join(linie(v, f, w) for f, v in d.items() if v) + linie(e, HOLZ_H, w*.8)

def b_biber():
    FELL, FELL_D, FELL_H, BAUCH = "#96552F", "#6E3A20", "#B8743F", "#B98152"
    o = ""
    # Schwanz: flache Kelle mit Schuppen
    sw = "M292 436C250 420 190 426 160 452C132 478 150 500 194 500C244 500 290 484 318 462Z"
    sch = "".join(linie(f"M{120+i*17} 400l90 120", "#6A5A55", 2.6) + linie(f"M{210+i*17} 400l-90 120", "#6A5A55", 2.6) for i in range(14))
    t = ell(226, 500, 90, 9, "#3A2412", 0, 'opacity=".25"') + b_teil(sw, "#4C3D3C", sch + pfad("M130 482C180 505 260 492 330 455V520H130Z", "#2A2020", 'opacity=".45"') + ell(196, 442, 46, 9, "#9A8884", -10, 'opacity=".55"'))
    t += linie("M168 468C200 462 250 456 300 448", "#322626", 4)
    o += f'<g transform="translate(-85 -114) scale(1.25)">{t}</g>'
    # hinterer Arm
    o += linie("M530 350C570 352 600 340 640 330", FELL_D, 30) + "".join(linie(f"M640 {326+i*7}q16 -2 24 {4+i}", "#3B2418", 7) for i in range(3))
    # Körper mit Kopf
    body = ("M272 462C232 420 238 336 300 290C340 260 390 258 428 250C446 212 484 190 530 192C562 194 590 208 606 228C624 232 636 246 634 264C634 284 622 294 602 296C592 312 574 322 550 322C546 362 540 410 506 448C470 484 320 492 272 462Z")
    innen = (pfad("M560 300C550 370 520 440 450 476C520 486 580 420 590 300Z", BAUCH) + ell(500, 392, 40, 74, BAUCH, 22, 'opacity=".75"')
        + pfad("M230 400C300 470 420 476 520 440V520H230Z", FELL_D) + ell(360, 306, 80, 30, FELL_H, -26) + ell(516, 212, 44, 14, FELL_H, 4)
        + pfad("M548 270C580 262 620 262 640 250V300C610 330 570 330 540 316Z", BAUCH) + linie("M452 264C440 300 448 330 470 350", FELL_D, 9, 'opacity=".5"'))
    o += b_teil(body, FELL, innen)
    z = random.Random(31); fell = ""
    for i in range(100):
        x, y = z.randint(262, 540), z.randint(268, 455)
        fell += linie(f"M{x} {y}q-7 4 -11 12", FELL_H if y < 340 else FELL_D, 3.2)
    o += in_form(pfad(body, "#000"), fell)
    # Hinterbein: Oberschenkel und großer Schwimmfuß
    o += b_teil("M322 470C296 420 318 362 372 362C424 362 450 410 434 452C420 484 360 496 322 470Z", "#88492A", ell(420, 476, 66, 46, FELL_D) + ell(358, 384, 34, 12, FELL_H, -24))
    fuss = "M350 462C382 456 410 462 442 470C462 470 478 476 482 486C470 490 458 486 452 486C462 492 464 500 454 502C440 500 436 492 426 492C430 500 424 506 414 504C402 498 394 492 372 492C356 490 344 478 350 462Z"
    o += ell(412, 503, 82, 8, "#3A2412", 0, 'opacity=".28"') + b_teil(fuss, "#4A2C1E", pfad("M350 486C400 494 440 490 490 488V520H340Z", "#2E1A10")) + linie("M420 476l40 8M408 484l28 14", "#7A5240", 3)
    # Ohr, Auge, Nase, Schnurrhaare, Zähne
    o += ell(478, 208, 17, 19, FELL_D, -20) + ell(479, 210, 8, 10, "#C08466", -20)
    o += ell(552, 232, 11, 12, "#21140F") + kreis(548, 228, 4, "#FFFFFF")
    o += pfad("M606 228C624 232 636 244 634 260C622 262 606 254 602 242Z", "#3A2119") + ell(618, 238, 5, 3, "#A97A68", 30)
    o += pfad("M586 292L606 288L608 322C602 328 594 326 592 320Z", "#F58A2C") + pfad("M600 290L606 288L608 322C605 325 601 326 599 325Z", "#D9660F") + linie("M598 294L600 322", "#B9540A", 2.5) + linie("M590 296l2 16", "#FFC27D", 3)
    o += linie("M560 298C578 296 594 292 604 284", FELL_D, 5) + "".join(kreis(a, c, 2.6, FELL_D) for a, c in ((576, 272), (588, 266), (586, 280), (598, 274)))
    o += "".join(linie(d, "#FFF3DC", 2.4, 'opacity=".9"') for d in ("M588 270Q560 290 530 292", "M590 278Q570 304 546 316", "M586 264Q558 270 532 266"))
    # vorderer Arm mit Pfote am Stamm
    arm = "M486 344C516 332 546 352 570 366C590 372 608 366 628 366L632 392C606 398 580 406 552 398C522 396 492 390 486 344Z"
    o += b_teil(arm, "#88492A", pfad("M480 380C540 400 590 396 640 380V420H480Z", FELL_D))
    o += ell(634, 380, 17, 17, "#4A2C1E") + "".join(linie(f"M636 {368+i*7}q18 -3 28 {3+i}", "#4A2C1E", 8) + linie(f"M662 {371+i*8}l7 4", "#D9C3A5", 3) for i in range(4))
    return o

def b_stamm():
    RI, RI_D, RI_H = "#8E8A74", "#6A6657", "#ABA68C"
    d = "M652 -100C646 30 660 150 656 226C650 262 636 276 624 296C638 322 658 336 662 366C660 410 656 436 634 472C606 484 590 494 578 502C630 494 660 500 700 494C730 502 770 496 812 502C790 488 772 480 760 468C748 432 750 400 752 366C744 334 718 320 704 296C714 272 740 258 750 224C744 140 756 60 752 -100Z"
    rinde = pfad("M718 -100H800V520H700C730 440 726 380 720 320Z", RI_D) + rect(652, -100, 14, 330, RI_H) + "".join(linie(f"M{x} {y}q4 24 0 {l}", RI_D, 5) for x, y, l in ((682, 20, 50), (704, 96, 40), (676, 150, 56), (734, 40, 60), (690, 420, 44), (722, 396, 52), (666, 440, 30))) + "".join(ell(x, y, 15, 4.5, "#4F4B40") for x, y in ((700, 56), (668, 112), (726, 176), (686, 214)))
    o = ell(700, 500, 130, 14, "#3A2412", 0, 'opacity=".28"') + b_teil(d, RI, rinde)
    # Nagestelle: helles Holz, sanduhrförmig
    n = "M656 224C650 262 636 276 624 296C638 322 658 336 662 366C684 376 728 376 752 366C744 334 718 320 704 296C714 272 740 258 750 224C724 236 682 236 656 224Z"
    innen = (pfad("M700 220C726 260 690 290 704 296C690 312 730 340 712 380H780V220Z", "#D9A662") + pfad("M624 296C650 290 690 300 704 296C690 310 650 308 632 308Z", "#B47B3E")
        + "".join(linie(f"M{x} {y}q7 {s*9} 16 {s*10}", "#C68F4E", 4) for x, y, s in ((660, 244, 1), (682, 250, 1), (706, 248, 1), (648, 270, 1), (670, 276, 1), (696, 270, 1), (650, 322, -1), (676, 324, -1), (700, 326, -1), (668, 352, -1), (694, 354, -1), (724, 350, -1))))
    o += b_teil(n, "#F1C88F", innen) + linie("M656 224C680 238 724 238 750 224M662 366C686 378 728 378 752 366", "#FFE6BD", 5)
    return o

@bild("saeugetiere-am-wasser", (132, 0, 600, 540))
def b_saeugetiere():
    o = b_vl([(0, "#F6A05A", 1), (.45, "#FFC877", 1), (.8, "#FFE7B0", 1)], h=300) + schein(330, 170, 330, "#FFF4C4", .95) + kreis(330, 176, 66, "#FFF0B8")
    o += wolke(120, 78, .9, "#FFE3B8") + wolke(540, 56, .7, "#FFD9A6")
    o += pfad("M-10 236C90 180 170 214 260 196C360 176 440 226 560 204C680 182 760 214 860 186C910 176 950 190 970 196V300H-10Z", "#D98A55")
    z = random.Random(5)
    hell, dunkel = "", ""
    for x in list(range(0, 250, 34)) + list(range(530, 980, 33)):
        y, s = 266 + z.randint(-4, 8), z.uniform(.34, .58)
        hell += f"M{x} {y-170*s:.0f}L{x+28*s:.0f} {y-112*s:.0f}H{x+16*s:.0f}L{x+44*s:.0f} {y-62*s:.0f}H{x+28*s:.0f}L{x+60*s:.0f} {y}H{x-60*s:.0f}L{x-28*s:.0f} {y-62*s:.0f}H{x-44*s:.0f}L{x-16*s:.0f} {y-112*s:.0f}H{x-28*s:.0f}Z"
        dunkel += f"M{x} {y-170*s:.0f}L{x+28*s:.0f} {y-112*s:.0f}H{x+16*s:.0f}L{x+44*s:.0f} {y-62*s:.0f}H{x+28*s:.0f}L{x+60*s:.0f} {y}H{x}Z"
    o += pfad(hell, "#8B6A4A") + pfad(dunkel, "#73563E")
    o += b_vl([(0, "#E9A96A", 1), (.25, "#7FA39A", 1), (1, "#2C6E73", 1)], y=260, h=290)
    o += pfad("M-10 262H970V272H-10Z", "#7E6248")
    # Sonnenspiegel
    o += "".join(linie(f"M{330-w/2} {y}h{w}", "#FFE9AE", 7, 'opacity=".75"') for y, w in ((288, 150), (308, 110), (330, 132), (354, 70), (378, 90), (408, 44)))
    # Damm links hinten
    o += pfad("M-10 316C60 300 150 298 240 314L244 340C160 352 60 356 -10 350Z", "#6E4A30") + b_zweige(54, 4, 222, 306, 342, 64, 8, ("#8A5F3C", "#A5774B", "#5B3B26"), z)
    o += "".join(linie(f"M{x} {y}q6 14 2 24", "#D9F1EA", 4, 'opacity=".8"') for x, y in ((52, 340), (124, 338), (196, 334))) + linie("M20 372h70M110 366h80", "#BFE0D8", 4, 'opacity=".6"')
    # Biberburg rechts hinten
    o += ell(858, 358, 134, 16, "#1F4A4E", 0, 'opacity=".4"')
    burg = "M750 356C752 300 796 252 858 250C920 252 964 300 966 356C920 368 796 368 750 356Z"
    o += b_teil(burg, "#8A6248", pfad("M872 240C926 270 946 320 930 380H990V240Z", "#6A4633") + ell(818, 286, 36, 17, "#A67C5C", -36)
        + "".join(ell(x, y, a, c, "#5E3D2C", w) for x, y, a, c, w in ((800, 334, 17, 8, -20), (866, 300, 15, 7, 10), (914, 338, 18, 8, 24), (846, 346, 14, 6, 0))))
    # Äste liegen der Rundung nach auf der Kuppel
    d = {f: "" for f in ("#C79A68", "#5B3B26", "#A5774B")}; e = ""; n = 0
    while n < 44:
        x, y = z.randint(762, 954), z.randint(262, 346)
        if ((x-858)/98)**2 + ((y-356)/98)**2 > .9: continue
        t = math.atan2(y-372, x-858) + pi/2 + z.uniform(-.4, .4); dx, dy = cos(t)*19, sin(t)*19
        d[z.choice(list(d))] += f"M{x-dx:.0f} {y-dy:.0f}Q{x+(x-858)*.07:.0f} {y-7} {x+dx:.0f} {y+dy:.0f}"; e += f"M{x+dx:.0f} {y+dy:.0f}h.1"; n += 1
    o += "".join(linie(v, f, 6) for f, v in d.items()) + linie(e, HOLZ_H, 5)
    o += linie("M856 254l-12 -22M866 253l12 -20M786 282l-20 -8M932 286l18 -10", "#6E4A30", 5) + linie("M750 358C800 370 916 370 966 358", "#D9F1EA", 4, 'opacity=".7"') + linie("M776 378h90M884 382h54", "#BFE0D8", 4, 'opacity=".6"')
    # Ufer
    ufer = "M-10 444C90 420 220 456 360 446C500 436 620 462 720 462C780 466 812 500 830 540V560H-10Z"
    o += b_teil(ufer, "#8D9A3E", pfad("M-10 494C160 474 360 512 520 496C640 488 760 510 830 530V560H-10Z", "#6E7D30") + pfad("M-10 524C200 508 400 540 600 526V560H-10Z", "#55652A"))
    o += linie("M720 462C780 466 812 500 832 546", "#D9F1EA", 5, 'opacity=".55"')
    # Fischotter im Wasser
    ot, ot_d, hell = "#6B4A38", "#513628", "#E9D3B4"
    kopf = "M-62 8C-64 -24 -40 -44 -6 -44C28 -44 52 -28 56 -6C68 -2 68 16 50 22C20 34 -40 34 -62 8Z"
    k = ell(-6, 26, 100, 14, "#1F4A4E", 0, 'opacity=".45"') + b_teil(kopf, ot, pfad("M-70 6C-30 2 10 4 70 -2V40H-70Z", hell) + pfad("M10 -50C34 -20 30 10 40 40H80V-50Z", "#2A1A12", 'opacity=".18"')) + ell(-34, -36, 10, 11, ot_d, -30) + ell(36, -36, 9, 10, ot_d, 20)
    k += kreis(-12, -15, 6, "#1B100C") + kreis(24, -15, 6, "#1B100C") + kreis(-14, -17, 2.2, "#fff") + kreis(22, -17, 2.2, "#fff") + pfad("M-4 0C4 -6 20 -6 26 0C22 10 2 10 -4 0Z", "#2B1812") + linie("M11 8v7q-7 7 -14 2M11 15q7 7 14 2", "#8A6248", 3)
    k += "".join(linie(d, "#FFFFFF", 2, 'opacity=".9"') for d in ("M-4 8Q-32 6 -52 14", "M-2 13Q-26 18 -40 28", "M28 8Q52 4 72 10", "M26 13Q48 18 60 28"))
    k += linie("M-86 26q30 10 70 10M20 36q40 0 70 -12M-110 42q50 12 100 10", "#D9F1EA", 4, 'opacity=".75"')
    o += g(k, 868, 462, .92)
    o += g(b_stamm() + b_biber(), 48, 68, .87)
    # Späne, Laub, Gras
    o += "".join(g(pfad("M-12 -2L4 -7L14 0L-3 6Z", f), x, y, 1, w) for x, y, w, f in ((z.randint(520, 800), z.randint(492, 532), z.randint(-60, 60), z.choice(("#F1C88F", "#E2AE6C", "#FFE3B5"))) for _ in range(26)))
    for x, y, w, s in ((652, -6, 118, 1), (690, 4, 60, 1), (752, 30, 20, 1), (740, 100, -10, .8), (648, 40, 160, .9)):
        o += g(linie("M0 0q40 6 90 -2", "#6A6657", 6) + "".join(blatt(a, c, 40*s, 15*s, q, *f) for a, c, q, f in ((28, 4, -50, ("#E0A03A", "#C07F24")), (50, 4, 48, ("#9DAE3E", "#7C8E2E")), (78, 0, -36, ("#C9772B", "#A85C1D")), (90, -2, 10, ("#9DAE3E", "#7C8E2E")))), x, y, 1, w)
    o += gras(60, 540, 1.6, "#4C5E24") + gras(140, 548, 1.1, "#6E7D30") + gras(784, 520, 1, "#4C5E24") + gras(930, 548, 1.5, "#2F5A3A") + gras(560, 546, .9, "#4C5E24")
    for x, h in ((40, 150), (66, 118), (938, 130)):
        o += linie(f"M{x} 548q6 -{h//2} 2 -{h}", "#4C5E24", 6) + rect(x-7, 548-h, 18, 50, "#7A4A2E", 9) + rect(x+3, 548-h, 8, 50, "#5C351F", 4)
    return o

# ================= Wasservögel =================
def b_fuss(x, y, s=1, w=0, f="#F58A2C"):
    """Schwimmfuß: Bein und drei Zehen mit Schwimmhaut"""
    return g(linie("M0 -34L4 0", "#DD6C17", 9) + pfad("M-2 -4L40 6Q30 14 32 22Q20 20 16 32Q6 26 -10 34Q-10 16 -2 -4Z", f) + linie("M2 0L36 8M2 0L14 28M0 0L-7 30", "#C95F12", 3), x, y, s, w)

def b_erpel():
    o = ""
    body = "M-122 4C-146 -44 -116 -92 -70 -88C-40 -88 -16 -72 24 -80C76 -90 118 -66 150 -64L190 -82C184 -52 170 -18 128 4C70 22 -70 24 -122 4Z"
    innen = (pfad("M-160 -100C-70 -110 -50 -50 -70 40H-170Z", "#8A3F2A") + pfad("M-140 -20C-110 0 -80 6 -60 4V40H-150Z", "#6E2F1F") + pfad("M-66 -10C0 8 90 0 150 -30V40H-70Z", "#B4BBC0")
        + pfad("M112 -66L200 -100V30H104C134 -10 132 -40 112 -66Z", "#22242E") + "".join(linie(f"M{-40+i*19} {-14+(i%2)*9}q7 6 15 1", "#A9B0B6", 2.6) for i in range(9)))
    o += b_teil(body, "#DCE0E2", innen)
    o += pfad("M150 -52L198 -78Q192 -56 164 -42L188 -48Q178 -30 146 -28Z", "#F4F6F4")
    o += linie("M140 -62C150 -86 176 -90 180 -76C182 -66 170 -66 170 -74M128 -64C134 -80 152 -84 158 -74", "#1B1D26", 5)
    fl = "M-44 -62C-4 -88 70 -82 150 -46C110 -28 60 -20 10 -26C-24 -32 -46 -44 -44 -62Z"
    o += b_teil(fl, "#8D7B6C", pfad("M-60 -40C10 -20 90 -30 170 -46V10H-60Z", "#736255") + pfad("M20 -38L104 -42L94 -24L26 -24Z", "#FFFFFF") + pfad("M28 -36L98 -39L91 -27L31 -27Z", "#3B5FB8") + ell(10, -68, 50, 8, "#A8968A", 6))
    o += linie("M60 -62C90 -58 120 -52 146 -46M40 -52C70 -48 92 -46 112 -40", "#5E4F45", 3.5)
    # Hals und Kopf
    hals = "M-112 -52C-96 -80 -98 -98 -108 -114C-126 -152 -108 -184 -76 -184C-44 -184 -32 -156 -40 -132C-48 -112 -56 -92 -36 -68C-56 -44 -92 -38 -112 -52Z"
    o += b_teil(hals, "#1F7A52", pfad("M-130 -108C-100 -98 -70 -96 -30 -104V-20H-130Z", "#8A3F2A") + pfad("M-58 -184C-36 -160 -44 -130 -54 -108H0V-190Z", "#135238") + ell(-90, -164, 22, 12, "#46A877", -30) + pfad("M-60 -168C-40 -150 -44 -128 -56 -116C-58 -136 -56 -150 -60 -168Z", "#3B5FB8", 'opacity=".7"'))
    o += linie("M-108 -112C-90 -102 -68 -100 -50 -108", "#FFFFFF", 8)
    o += pfad("M-112 -160C-128 -156 -136 -142 -152 -138C-172 -136 -178 -126 -168 -122C-146 -118 -122 -126 -108 -132Z", "#F9C62C") + pfad("M-168 -126C-146 -128 -126 -132 -108 -140L-108 -132C-122 -126 -146 -118 -168 -122Z", "#DDA012") + pfad("M-175 -131q9 -4 9 6l-9 1z", "#2E2730") + ell(-138, -137, 5, 2, "#8A6410", -20)
    o += kreis(-94, -154, 8, "#160F12") + kreis(-97, -157, 2.6, "#fff")
    return o

def b_ente():
    z = random.Random(9)
    body = "M-116 4C-138 -40 -108 -82 -66 -80C-36 -80 -16 -68 24 -74C74 -82 116 -60 146 -58L184 -74C178 -46 164 -16 124 4C70 20 -68 22 -116 4Z"
    fle = "".join(linie(f"M{z.randint(-110,130)} {z.randint(-66,0)}q7 8 16 0", z.choice(("#6E4A2E", "#E2BE8C")), 4) for _ in range(46))
    o = b_teil(body, "#B48456", pfad("M-150 -20C-50 20 60 10 200 -40V40H-150Z", "#93663E") + fle + pfad("M130 -70L200 -90V-20L120 -10Z", "#D9C3A0"))
    fl = "M-40 -56C0 -80 66 -76 142 -44C104 -26 56 -18 10 -24C-22 -30 -42 -40 -40 -56Z"
    o += b_teil(fl, "#8A5F3C", pfad("M16 -36L100 -40L90 -22L22 -22Z", "#FFFFFF") + pfad("M24 -34L94 -37L87 -25L27 -25Z", "#3B5FB8")) + linie("M-20 -56C10 -64 40 -62 66 -56M40 -48C70 -48 100 -46 126 -42", "#E2BE8C", 3.5)
    hals = "M-108 -46C-92 -72 -94 -92 -102 -108C-118 -144 -100 -170 -70 -170C-40 -170 -28 -146 -36 -124C-44 -104 -48 -86 -32 -62C-52 -40 -88 -34 -108 -46Z"
    o += b_teil(hals, "#C79C6C", pfad("M-130 -150C-90 -184 -50 -176 -20 -140C-60 -156 -90 -154 -130 -132Z", "#6E4A2E") + linie("M-112 -136C-90 -144 -66 -142 -34 -132", "#6E4A2E", 9) + pfad("M-58 -170C-36 -146 -40 -120 -48 -100H0V-170Z", "#8A5F3C", 'opacity=".4"'))
    o += pfad("M-106 -146C-122 -142 -128 -130 -146 -126C-164 -124 -168 -114 -158 -111C-138 -108 -116 -114 -102 -120Z", "#E98A2C") + pfad("M-118 -141C-130 -132 -140 -127 -148 -126C-140 -118 -128 -118 -116 -122Z", "#5A3A22") + kreis(-86, -141, 7, "#160F12") + kreis(-88, -143, 2.3, "#fff")
    return o

def b_kueken(x, y, s=1):
    G, D = "#F6CE58", "#7A5A30"
    b = "M-42 2C-48 -28 -20 -40 6 -34C24 -30 36 -36 46 -34C46 -14 30 4 6 8C-16 10 -36 10 -42 2Z"
    o = b_teil(b, G, pfad("M-30 -40C0 -46 30 -30 50 -40C40 -14 10 -16 -30 -22Z", D) + ell(10, 12, 50, 14, "#DDAA38"))
    o += kreis(-34, -42, 23, G) + pfad("M-56 -48C-48 -70 -18 -68 -12 -48C-24 -56 -42 -58 -56 -48Z", D) + linie("M-56 -42Q-36 -46 -14 -40", D, 4)
    o += pfad("M-54 -40L-72 -34Q-68 -28 -54 -30Z", "#E98A2C") + kreis(-40, -46, 4.5, "#160F12") + kreis(-41, -48, 1.5, "#fff") + pfad("M-8 -22C4 -34 20 -28 18 -16C10 -10 -2 -12 -8 -22Z", "#B8893C")
    return g(o, x, y, s)

def b_taucher():
    """Haubentaucher unter Wasser, schwimmt nach links"""
    BR, BR_D, W = "#7A5540", "#573A2C", "#F6EFE3"
    def lappen(x, y, w): return g(linie("M2 0L0 0", "#59674A", 9) + "".join(g(ell(22, 0, 24, 8, "#6E7E55") + linie("M2 0H42", "#48553A", 2.5), 0, 0, 1, a) for a in (-28, 4, 36)), x, y, 1, w)
    o = linie("M118 4L138 22M112 8L122 34", "#59674A", 10) + lappen(138, 22, 24)
    body = "M-60 -22C-20 -48 80 -44 126 -12C146 -4 152 6 140 12C90 40 0 40 -44 20C-66 10 -74 -12 -60 -22Z"
    o += b_teil(body, W, pfad("M-90 -20C-20 -10 60 6 160 -2V-70H-90Z", BR) + pfad("M40 -30C90 -20 120 -12 156 0V-60H40Z", BR_D) + pfad("M-60 14C10 36 80 34 150 4V60H-60Z", "#D9C9B4"))
    o += linie("M-10 -26C30 -30 70 -24 110 -8M0 -14C40 -14 70 -8 96 2", BR_D, 4)
    hals = "M-52 -20C-82 -26 -104 -28 -122 -28L-124 -2C-104 0 -80 4 -54 14Z"
    o += b_teil(hals, W, pfad("M-130 -34L-40 -30V-8C-70 -18 -100 -18 -130 -18Z", BR_D))
    o += b_teil("M-112 -30C-126 -46 -154 -42 -164 -22C-166 -8 -146 2 -128 2C-110 2 -104 -16 -112 -30Z", W, pfad("M-168 -30C-148 -52 -112 -52 -100 -30C-124 -34 -144 -32 -168 -18Z", "#22202A"))
    o += pfad("M-126 -36C-106 -34 -96 -18 -108 0C-116 8 -128 6 -132 2C-118 -8 -116 -22 -126 -36Z", "#C9692B") + linie("M-108 -28C-102 -18 -102 -8 -110 0", "#2E2024", 6)
    o += pfad("M-138 -42L-108 -62L-116 -40L-92 -46L-112 -30Z", "#22202A")
    o += pfad("M-160 -20L-218 -4L-158 -6Z", "#E8907A") + pfad("M-160 -18L-218 -4L-159 -12Z", "#A8564A") + linie("M-160 -18L-148 -20", "#22202A", 3.5) + kreis(-145, -21, 6.5, "#C8322A") + kreis(-145, -21, 2.8, "#160F12") + kreis(-147, -23, 1.6, "#fff")
    o += lappen(122, 34, 50)
    return o

@bild("wasservoegel", (166, 0, 500, 540))
def b_wasservoegel():
    z = random.Random(14); WL = 326
    o = b_vl([(0, "#FFC3A0", 1), (.7, "#FFE0B8", 1), (1, "#FFF2CF", 1)], h=WL) + schein(400, 170, 340, "#FFF6D2", .95) + kreis(400, 178, 100, "#FFEDB6")
    o += wolke(130, 80, 1, "#FFF1E2") + wolke(800, 60, .8, "#FFF1E2") + linie("M640 92q12 -12 22 0q12 -12 22 0M702 126q9 -9 17 0q9 -9 17 0", "#8A5A6A", 4)
    o += pfad("M-10 270C60 230 130 240 180 256C250 214 330 238 390 262C470 236 560 262 620 250C700 220 780 236 830 250C880 226 940 236 970 246V326H-10Z", "#C9A0A8") + pfad("M-10 300C80 278 190 290 260 300C380 316 560 300 660 290C760 276 880 286 970 280V330H-10Z", "#8FA887")
    o += b_vl([(0, "#8FC6D6", 1), (.3, "#4C97BE", 1), (1, "#1F4E7C", 1)], y=WL, h=H-WL)
    for x, s in ((110, 1), (520, .7), (870, .8)):
        o += pfad(f"M{x} {WL+2}l{40*s} 0l-14 {50*s}l-16 0Z", "#6FA9B4", 'opacity=".5"')
    o += "".join(linie(f"M{x} {y}h{l}", "#FFE9C8", 5, 'opacity=".65"') for x, y, l in ((60, 346, 70), (300, 340, 40), (600, 352, 54), (770, 340, 80), (880, 366, 50), (200, 362, 36)))
    # Grund mit Wasserpflanzen
    o += "".join(pfad(f"M{a} -10", "none") for a in ()) 
    o += pfad("M-10 514C120 488 250 530 420 516C560 504 700 536 970 500V560H-10Z", "#173C5E") + ell(96, 522, 46, 18, "#2D5A74") + ell(826, 520, 60, 20, "#2D5A74")
    for x, h in ((40, 130), (66, 90), (190, 70), (860, 110), (905, 150), (930, 90), (720, 66)):
        o += linie(f"M{x} 540C{x-20} {540-h*.4:.0f} {x+24} {540-h*.6:.0f} {x+2} {540-h}", "#2F7A62", 7) + "".join(blatt(x + (6 if i % 2 else -4), 540-h*i/5, 22, 7, -40 if i % 2 else -140, "#3E9570", "#2F7A62") for i in range(1, 5))
    # Fische fliehen vor dem Taucher
    for x, y, s in ((168, 424, 1), (130, 462, .75), (196, 480, .6)):
        o += g(pfad("M-30 0C-16 -15 12 -13 24 -3L40 -13V13L24 3C12 13 -16 15 -30 0Z", "#C9DCE4") + pfad("M-30 0C-16 15 12 13 24 3L40 13V4Z", "#93B2C4") + kreis(-18, -3, 3.5, "#10233A"), x, y, s, 8)
    o += "".join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#CDEBF5" fill-opacity=".25" stroke="#E4F6FB" stroke-width="2.5"/>' for x, y, r in ((612, 424, 10), (636, 402, 7), (652, 420, 5), (662, 386, 9), (684, 396, 4), (678, 362, 6), (240, 430, 5), (232, 404, 4)))
    o += g(b_taucher(), 390, 488, .9, -4)
    # Gründelente (Po oben): unter Wasser Brust, dicker Hals und Kopf
    unter = pfad("M-60 -2C-66 24 -58 44 -40 50L18 42C40 30 52 14 54 -2Z", "#8A3F2A")
    unter += pfad("M-50 30C-64 52 -70 70 -62 90L-18 98C-20 76 -8 52 14 36Z", "#1F7A52") + linie("M-52 40Q-24 54 4 41", "#FFFFFF", 7)
    unter += pfad("M-56 90C-78 100 -84 116 -96 126Q-92 138 -74 132C-58 130 -42 122 -32 112Z", "#F9C62C") + pfad("M-96 126Q-92 138 -74 132C-60 130 -48 126 -40 120C-60 122 -80 124 -96 126Z", "#DDA012")
    unter += kreis(-40, 92, 29, "#1F7A52") + ell(-32, 82, 13, 8, "#46A877", -30) + kreis(-50, 98, 6, "#160F12") + kreis(-52, 96, 2, "#fff")
    o += g(unter, 636, WL+2, 1.14)
    po = "M-62 4C-64 -46 -32 -92 14 -122L42 -140L44 -108C62 -78 68 -34 56 4Z"
    d = b_fuss(-34, -104, 1, -165, "#FFA040") + b_fuss(56, -90, 1, -72) + b_teil(po, "#B4BBC0", pfad("M-80 -40C-30 -60 30 -88 70 -150V-20C30 -40 -30 -20 -80 -10Z", "#22242E") + pfad("M20 -150L80 -160L60 -80C50 -106 36 -108 10 -104Z", "#F4F6F4") + pfad("M20 -90C60 -70 80 -30 70 10H30C44 -30 40 -60 20 -90Z", "#8C949A") + pfad("M-70 -12H70V10H-70Z", "#8D7B6C") + "".join(linie(f"M{-40+i*17} {-30-(i%3)*7}q7 6 14 0", "#8C949A", 2.5) for i in range(5)))
    d += pfad("M40 -140L58 -150L46 -122Z", "#F4F6F4") + linie("M28 -128C28 -152 52 -156 52 -140", "#1B1D26", 4.5)
    o += g(d, 636, WL+2, 1.14)
    o += linie(f"M548 {WL+6}q44 12 92 8t96 -8", "#DDF4F8", 6) + linie(f"M580 {WL+22}h40M690 {WL+18}h36", "#DDF4F8", 4, 'opacity=".8"') + "".join(kreis(x, y, r, "#E9FAFD") for x, y, r in ((558, WL-8, 6), (572, WL-24, 4), (722, WL-12, 5), (734, WL+2, 3.5), (548, WL-28, 3)))
    # Füße unter Wasser, dann die Enten
    o += f'<g opacity=".8">{b_fuss(350, WL+42, 1.1, 10)}{b_fuss(402, WL+34, .9, -22, "#D9701E")}</g>'
    o += ell(378, WL+16, 180, 14, "#173C5E", 0, 'opacity=".3"') + g(b_erpel(), 362, WL, 1.02)
    o += linie(f"M236 {WL+6}q60 14 160 10t160 -10M190 {WL+4}q14 8 30 8M580 {WL-4}q20 6 30 0", "#DDF4F8", 5)
    # Entenmutter mit Küken
    o += g(b_ente(), 812, WL+40, .66) + linie(f"M732 {WL+44}q70 12 162 0", "#DDF4F8", 4)
    for x, y, s in ((196, WL+54, 1.02), (116, WL+40, .8)):
        o += b_kueken(x, y, s) + linie(f"M{x-48*s:.0f} {y+6}q{48*s:.0f} {10*s:.0f} {100*s:.0f} 0", "#DDF4F8", 4)
    # Rohrkolben und Seerosen
    for x, h, w in ((20, 260, -4), (48, 200, -8), (936, 280, 3), (948, 200, 8)):
        o += g(linie(f"M0 0Q8 {-h*.5:.0f} 0 {-h}", "#5B7A3A", 6) + rect(-9, -h-4, 18, 58, "#8A5030", 9) + rect(1, -h-4, 8, 58, "#5F3522", 4) + linie(f"M0 {-h-4}v-20", "#5B7A3A", 4) + pfad(f"M4 0Q34 {-h*.5:.0f} 26 {-h*.82:.0f}Q20 {-h*.4:.0f} -6 0Z", "#6E9444"), x, 380, 1, w)
    for x, y, a in ((76, 392, 48), (880, 390, 54), (940, 420, 40)):
        o += ell(x, y, a, a*.24, "#3F8F54") + ell(x-8, y-3, a*.6, a*.12, "#62B06A") + pfad(f"M{x} {y}L{x+a} {y-5}L{x+a-3} {y+6}Z", "#4C97BE")
    return o + "".join(ell(874, 380, 8, 16, f, w) for f, w in (("#F29BBE", -40), ("#F29BBE", 40), ("#FBC4D8", 0))) + kreis(874, 388, 6, GELB)

# ================= Amphibien =================
def b_zehen(x, y, enden, f, f2, w=12, r=11):
    """Finger/Zehen vom Ballen (x, y) zu den Enden, jede mit Haftscheibe"""
    o = "".join(linie(f"M{x} {y}Q{(x+a)/2:.0f} {(y+b)/2-10:.0f} {a} {b}", f, w) for a, b in enden)
    return o + "".join(ell(a, b, r, r*.82, f2) + ell(a-3, b-3, r*.34, r*.24, "#FFFFFF", 0, 'opacity=".55"') for a, b in enden)

def b_frosch():
    G, GD, GH, BA, BAD, ZEH, ST = "#6CC236", "#4A9A2C", "#A9E25C", "#F1EFC9", "#D8D59E", "#C7D98A", "#3D2F22"
    o = ""
    # ferne Beine (dunkler), hinter dem Körper
    o += linie("M372 270Q362 322 318 346", GD, 30) + b_zehen(318, 348, ((266, 346), (270, 368), (294, 382), (328, 382)), GD, "#9DB867", 10, 10)
    # Körper und Kopf
    body = ("M238 214C234 194 258 170 290 156C300 118 326 100 354 104C384 108 398 128 400 146C452 160 530 190 590 236C636 272 650 320 626 344C596 372 520 366 470 352C430 356 388 340 362 312C320 300 268 272 248 240Q240 228 238 214Z")
    innen = (pfad("M236 232C290 246 330 246 380 250C440 268 500 300 570 316C600 322 630 330 660 320V420H200Z", BA) + pfad("M240 246C290 290 330 300 380 310C440 336 520 366 660 330V420H200Z", BAD)
        + pfad("M410 150C500 170 620 240 650 310C600 250 520 210 420 190Z", GD) + ell(470, 196, 66, 18, GH, 22) + ell(280, 186, 26, 9, GH, -30))
    o += b_teil(body, G, innen)
    # Kehle mit Schallblase
    o += pfad("M260 250C280 290 330 312 372 300C358 278 310 262 260 250Z", "#C9B48A") + linie("M282 272q30 18 62 20M296 290q24 8 48 8", "#A98F66", 3.5)
    # dunkler Seitenstreifen: Nase, Auge, Trommelfell, Flanke, Haken an der Hüfte
    streif = "M242 206C262 190 290 180 322 162L384 152C398 174 420 188 446 204C490 230 540 262 560 262C566 244 582 236 598 244C584 250 578 262 580 272C596 282 612 296 618 310C584 292 560 290 530 280C486 262 450 238 416 222C388 210 356 190 332 184C300 190 270 202 244 214Z"
    o += b_teil(streif, ST) + linie("M246 219C274 208 302 197 332 191C356 196 386 216 416 230C460 250 500 276 560 296", "#FBF7DD", 4.5)
    o += kreis(404, 188, 21, "#7A5A34") + f'<circle cx="404" cy="188" r="20" fill="none" stroke="{ST}" stroke-width="4"/>' + ell(398, 182, 7, 5, "#A8844E")
    o += linie("M240 222C270 238 310 240 344 226Q354 222 360 214", "#2F5A1E", 5) + ell(252, 200, 5, 3.5, ST, -30)
    # Auge
    o += kreis(348, 140, 36, GD) + kreis(345, 142, 31, "#1E1712") + kreis(345, 142, 27, "#D9A32C") + kreis(345, 142, 27, "#F4C945", 'opacity=".45"') + ell(344, 144, 20, 13, "#140E0A", -6) + kreis(335, 132, 8, "#FFFFFF") + kreis(357, 154, 3.5, "#FFFFFF", 'opacity=".8"')
    o += linie("M314 134C316 104 348 96 372 112", GH, 8)
    # Hinterbein: Oberschenkel, Unterschenkel, Fuß mit fünf Zehen
    ober = "M642 300C640 262 596 244 556 262C516 282 474 298 462 314C450 334 468 348 492 346C540 344 630 350 642 300Z"
    unter = "M466 318C494 312 560 338 624 340C650 344 646 376 620 376C560 378 506 356 468 346C448 338 450 322 466 318Z"
    o += b_teil(unter, GD, ell(560, 376, 120, 18, "#387A22") + pfad("M470 344C520 362 580 374 632 372V400H460Z", BAD))
    o += b_teil(ober, G, ell(560, 348, 100, 28, GD) + ell(560, 280, 40, 11, GH, -26) + pfad("M470 340C540 334 600 340 646 310V380H460Z", "#4A9A2C"))
    o += linie("M476 340C520 348 590 346 634 324", ST, 5)
    o += linie("M622 362Q590 376 532 376", G, 24) + b_zehen(540, 376, ((450, 374), (462, 394), (490, 404), (524, 406), (556, 398)), G, ZEH, 11, 11)
    # Vorderbein mit vier Fingern
    arm = "M410 250C452 262 452 296 436 316C424 336 396 356 372 376L346 356C366 336 388 312 392 296C382 282 388 254 410 250Z"
    o += b_teil(arm, G, pfad("M444 260C452 310 410 348 372 380L360 368C396 344 424 320 430 290Z", GD) + ell(408, 270, 16, 8, GH, -40))
    o += b_zehen(362, 368, ((306, 370), (316, 394), (346, 404), (384, 398)), G, ZEH, 12, 12) + ell(362, 366, 20, 15, G)
    z = random.Random(2)
    o += "".join(kreis(z.randint(420, 580), z.randint(200, 240), z.choice((2, 2.5, 3)), GH) for _ in range(12))
    return o

def b_quappe(x, y, s=1, w=0, beine=False):
    d = pfad("M10 -8C40 -22 66 -4 96 -12C80 2 66 18 40 10C28 8 18 10 10 8Z", "#7E8F5A", 'opacity=".75"') + linie("M16 0Q46 -8 70 2T94 -10", "#3E3524", 5)
    d += ell(0, 0, 24, 17, "#4A3D29") + ell(-3, 5, 18, 9, "#8C7A4E") + kreis(-12, -6, 6, "#F4D77A") + kreis(-13, -6, 3, "#140E0A") + ell(2, -10, 9, 4, "#8C7A4E")
    if beine: d += linie("M6 12l10 14l-12 6M16 10l20 8l-4 14", "#6B5A36", 6)
    return g(d, x, y, s, w)

@bild("amphibien", (184, 2, 550, 536))
def b_amphibien():
    o = b_vl([(0, "#0F3A30", 1), (.6, "#1F5E45", 1), (1, "#2E7A55", 1)]) + schein(400, 170, 380, "#9ED86A", .7) + schein(780, 90, 220, "#D6F08A", .35)
    z = random.Random(7)
    o += "".join(kreis(x, y, r, "#D9F59A", f'opacity="{a}"') for x, y, r, a in ((90, 90, 46, .12), (170, 210, 24, .2), (60, 300, 30, .14), (760, 160, 52, .12), (880, 260, 34, .18), (690, 70, 18, .28), (240, 60, 16, .25), (900, 60, 22, .2), (550, 50, 30, .1), (830, 350, 18, .22)))
    for x, h, w in ((40, 440, 6), (92, 330, -5), (130, 250, 9), (790, 300, -8), (850, 450, 4), (915, 370, -3)):
        o += g(pfad(f"M-9 0Q{-4} {-h*.6:.0f} 14 {-h}Q12 {-h*.5:.0f} 10 0Z", "#245C3E") + pfad(f"M2 0Q6 {-h*.6:.0f} 14 {-h}Q12 {-h*.5:.0f} 10 0Z", "#17452F"), x, 450, 1, w)
    # Schilfhalm mit Kolben
    o += linie("M746 460Q760 250 742 52", "#3F7A3A", 12) + rect(727, 70, 30, 108, "#8A5030", 15) + rect(743, 70, 14, 108, "#5F3522", 7) + rect(731, 82, 5, 72, "#B0704A", 2.5) + linie("M742 70V34", "#8FAE4A", 6)
    o += g(pfad("M0 0C40 -90 30 -210 -20 -290C60 -220 80 -100 16 0Z", "#4E8F42"), 758, 440)
    # Wasser
    o += b_vl([(0, "#3D9C8C", 1), (1, "#0F3F48", 1)], y=428, h=112)
    o += linie("M20 446h90M640 444h70M820 456h100M150 434h50", "#B9EBD8", 4, 'opacity=".6"')
    o += schein(400, 440, 260, "#8FD8B8", .3)
    # großes Blatt, auf dem der Frosch sitzt
    bl = "M150 388C230 330 420 340 540 366C650 386 740 372 830 330C792 420 660 460 500 446C350 440 220 430 150 388Z"
    o += ell(470, 450, 300, 16, "#082A24", 0, 'opacity=".4"')
    o += b_teil(bl, "#2F8A48", pfad("M150 388C320 396 560 418 830 330V480H150Z", "#1F6A3A") + ell(350, 366, 130, 12, "#57AE5C", 2))
    o += linie("M160 390C330 396 560 414 816 338", "#8FCE6E", 5) + "".join(linie(d, "#66B860", 3, 'opacity=".8"') for d in ("M300 396Q330 376 386 362", "M430 402Q470 384 530 374", "M570 402Q620 388 680 380", "M360 398Q390 420 440 432", "M520 406Q550 428 600 438", "M660 388Q690 408 730 410"))
    o += g(b_frosch(), 4, -6)
    # Wassertropfen auf dem Blatt
    for x, y, r in ((236, 380, 11), (668, 384, 8), (740, 366, 5)):
        o += ell(x, y, r*1.15, r, "#BFEFE0", 0, 'opacity=".8"') + kreis(x-r*.35, y-r*.35, r*.3, "#FFFFFF")
    # Laichballen
    o += ell(280, 494, 84, 40, "#CFF3E8", 0, 'opacity=".25"')
    eier = [(232, 490), (256, 474), (284, 468), (312, 476), (334, 492), (246, 508), (270, 494), (298, 490), (322, 510), (264, 520), (292, 514), (228, 512), (304, 530), (338, 516), (240, 528)]
    for x, y in eier:
        o += f'<circle cx="{x}" cy="{y}" r="16" fill="#DDF8F0" fill-opacity=".42" stroke="#E9FFF8" stroke-opacity=".8" stroke-width="2"/>' + kreis(x+2, y+2, 6, "#1C1A14") + kreis(x-7, y-7, 3, "#FFFFFF")
    o += b_quappe(392, 484, 1, -8) + b_quappe(458, 520, .82, 12) + b_quappe(512, 478, .66, -20, True)
    # Jungfrosch mit Stummelschwanz auf einem Stein
    o += ell(640, 532, 90, 26, "#52625A") + ell(622, 520, 50, 9, "#7C8F80")
    j = (pfad("M28 -12Q62 -10 82 4Q54 6 28 4Z", "#4A9A2C") + pfad("M-46 -20C-42 -40 -24 -46 -14 -40C10 -38 34 -20 36 -4C30 10 -4 8 -26 0C-38 -4 -46 -10 -46 -20Z", "#6CC236")
        + pfad("M-44 -14C-24 -4 8 -2 36 -4C30 10 -4 8 -26 0Z", "#F1EFC9") + linie("M-44 -22Q-20 -26 26 -8", "#3D2F22", 4) + kreis(-22, -34, 12, "#4A9A2C") + kreis(-23, -34, 9, "#F4C945") + ell(-24, -34, 6, 4, "#140E0A") + kreis(-27, -37, 2.5, "#fff")
        + pfad("M32 -6C16 -30 -4 -10 8 0C20 2 36 8 32 -6Z", "#57A82E") + linie("M10 0L30 12L4 16M-20 0L-30 14", "#57A82E", 8) + "".join(kreis(a, b, 4.5, "#C7D98A") for a, b in ((4, 16), (-4, 10), (-30, 14), (-40, 12))))
    o += g(j, 632, 502, 1.1)
    # Vordergrund
    o += g(pfad("M0 0C-10 -110 -50 -170 -90 -200C-40 -190 20 -120 30 0Z", "#0D3326"), 84, 545) + g(pfad("M0 0C20 -90 60 -150 100 -170C60 -110 40 -60 34 0Z", "#0D3326"), 850, 545) + gras(40, 548, 1.6, "#123F2E") + gras(920, 548, 1.5, "#123F2E")
    return o

# ================= Fische =================
def b_hecht():
    O, OD, OH, BA, FL, FLD = "#6E8E3C", "#48652C", "#9DB64E", "#EAE7B4", "#B9743A", "#7E4A24"
    def flosse(d, punkte, strahlen):
        return pfad(d, FL) + in_form(pfad(d, "#000"), "".join(linie(s, FLD, 3, 'opacity=".7"') for s in strahlen) + "".join(ell(a, b, 7, 5, "#4A2E18", 0, 'opacity=".7"') for a, b in punkte))
    o = ""
    # Schwanz, Rücken- und Afterflosse weit hinten
    o += flosse("M206 -24C236 -34 268 -66 312 -82C304 -46 292 -20 268 0C292 18 304 44 312 76C268 60 236 36 206 24Z", ((262, -34), (284, -50), (262, 32), (290, 54), (240, 0)), ("M212 -14L306 -76", "M214 -6L290 -42", "M214 6L290 36", "M212 14L306 70", "M216 0H270"))
    o += flosse("M86 -46C112 -92 150 -106 192 -102C182 -72 180 -48 184 -28C152 -32 118 -38 86 -46Z", ((130, -66), (160, -80), (158, -52)), ("M96 -44L140 -96", "M124 -40L170 -98", "M152 -34L188 -88"))
    o += flosse("M98 46C130 58 154 86 190 94C186 68 186 46 196 26C164 32 130 40 98 46Z", ((140, 58), (168, 70)), ("M110 46L170 88", "M140 40L186 80", "M168 34L190 60"))
    body = "M-292 -4C-276 -16 -232 -18 -196 -28C-176 -46 -146 -54 -110 -58C-50 -68 20 -68 74 -56C130 -44 178 -26 222 -24C232 -8 232 8 222 24C178 30 130 50 70 62C0 76 -80 72 -140 56C-190 44 -244 32 -302 18C-308 12 -300 8 -292 6Z"
    z = random.Random(4); fl = ""
    for r, y in enumerate((-30, -12, 6, 24)):
        for i in range(12):
            x = -110 + i*28 + (r % 2)*14 + z.randint(-4, 4); fl += ell(x, y + z.randint(-3, 3), z.randint(8, 12), z.randint(3, 5), "#D9E27E", z.randint(-14, 14), 'opacity=".85"')
    innen = (pfad("M-320 -80H250V-34C140 -36 60 -40 -40 -38C-140 -36 -230 -14 -320 -6Z", OD) + fl + "".join(pfad(f"M{x} -70q14 30 -4 62q-6 -30 -10 -62z", OD, 'opacity=".55"') for x in (-50, 10, 70, 128, 180))
        + pfad("M-320 14C-240 28 -140 34 -60 40C40 48 130 30 250 14V100H-320Z", BA) + pfad("M-320 30C-200 60 -60 70 40 62C110 54 160 36 250 24V100H-320Z", "#C9C58A") + linie("M-90 -52C0 -60 80 -46 160 -26", OH, 8, 'opacity=".8"'))
    o += b_teil(body, O, innen)
    # Kiemendeckel, Kopf
    o += linie("M-118 -56C-84 -30 -82 30 -122 58", OD, 6) + linie("M-106 -52C-74 -26 -72 26 -108 58", "#B9C968", 3) + linie("M-142 -12C-128 8 -130 30 -148 46", OD, 3.5)
    o += pfad("M-292 -4C-270 -14 -234 -16 -196 -28L-176 -14C-214 -6 -250 0 -292 2Z", OD)
    # großes Entenschnabel-Maul mit Zähnen
    o += pfad("M-298 8C-256 8 -206 10 -160 16C-156 22 -160 26 -168 26C-214 24 -262 18 -298 14Z", "#4A1E22")
    o += "".join(pfad(f"M{x} {y}l4 9l4 -8z", "#FFF8E0") for x, y in ((-284, 8), (-268, 9), (-252, 9), (-236, 10), (-220, 11), (-204, 12), (-188, 13))) + "".join(pfad(f"M{x} {y}l4 -8l4 8z", "#FFF8E0") for x, y in ((-270, 17), (-246, 20), (-222, 22), (-198, 24)))
    o += linie("M-300 16C-262 24 -216 30 -166 27Q-150 26 -146 16", BA, 7) + ell(-262, -9, 5, 2.5, "#2E3A18", -10)
    o += ell(-170, -30, 22, 20, OD) + kreis(-171, -30, 16, "#F2C230") + kreis(-175, -30, 9, "#140E0A") + kreis(-179, -35, 3.5, "#fff")
    # Brust- und Bauchflosse
    o += flosse("M-94 40C-72 52 -52 82 -18 92C-28 66 -46 44 -68 34Z", ((-48, 66),), ("M-88 40L-26 88", "M-76 38L-36 74")) + flosse("M18 62C34 70 46 94 74 100C70 80 58 62 40 56Z", ((48, 80),), ("M22 62L70 96", "M32 58L64 82"))
    return o

def b_rotfeder(x, y, s=1, w=0):
    """Rotfeder, schwimmt nach links: hochrückig, rote Flossen, Maul nach oben"""
    R, RD = "#E4462C", "#B8301F"
    o = pfad("M44 -6C62 -12 74 -28 92 -34C90 -16 84 -6 76 0C86 8 92 20 92 34C74 28 60 12 44 8Z", R) + linie("M52 -2L86 -26M52 2L86 26", RD, 3)
    o += pfad("M2 -30C14 -52 34 -52 46 -44C38 -36 36 -26 36 -18Z", R) + linie("M10 -30L34 -46M20 -26L42 -42", RD, 2.5)
    o += pfad("M14 24C26 40 42 46 50 44C42 32 40 24 42 14Z", R) + pfad("M-22 30C-18 48 -4 56 6 56C2 44 2 36 4 30Z", R)
    b = "M-66 -10C-52 -30 -22 -40 4 -36C28 -30 40 -12 52 -7V9C40 14 28 30 2 34C-30 38 -56 20 -64 0L-60 -4Z"
    sch = "".join(linie(f"M{a} {c}q8 7 0 14", "#B9933A", 2.2) for a, c in ((-24, -20), (-8, -24), (8, -20), (-16, -6), (0, -8), (16, -6), (-24, 8), (-8, 8), (8, 8), (24, 2)))
    o += b_teil(b, "#E9C45A", pfad("M-80 -46H60V-16C20 -20 -30 -24 -80 -6Z", "#8C8A3C") + pfad("M-80 4C-30 20 10 22 60 4V50H-80Z", "#F6E9BE") + sch)
    o += linie("M-36 -28C-26 -12 -26 8 -38 24", "#A98526", 3) + pfad("M-30 4C-16 8 -8 20 -10 28C-20 24 -30 16 -32 8Z", R) + kreis(-47, -10, 9, "#F6D24A") + kreis(-48, -10, 5, "#17100A") + kreis(-50, -12, 2, "#fff") + linie("M-66 -8L-56 -2", "#7A5A18", 3)
    return g(o, x, y, s, w)

def b_krebs():
    """Edelkrebs von der Seite, Kopf links: Scheren, vier Laufbeinpaare, lange Fühler, Schwanzfächer"""
    K, KD, KH = "#A8643A", "#77431F", "#D4915A"
    o = linie("M-62 -20C-100 -70 -150 -78 -196 -52M-60 -16C-96 -44 -130 -40 -168 -12", KD, 3.5) + linie("M-64 -14l-32 -10M-64 -10l-30 4", KD, 3)
    def schere(x, y, w, f, s): return g(pfad("M0 6C-10 -18 -44 -28 -78 -16C-64 -10 -50 -8 -40 -4C-54 -2 -68 4 -76 12C-46 26 -8 24 0 6Z", f) + ell(-20, -8, 15, 6, KH, -8) + kreis(-30, 12, 2.5, KH) + kreis(-16, 14, 2.5, KH), x, y, s, w)
    o += linie("M-34 4L-58 -6L-80 -30", KD, 13) + schere(-80, -34, 30, KD, .95)
    for x in (-24, -4, 16, 36): o += linie(f"M{x+8} 12L{x+18} 32L{x+10} 50", KD, 7)
    o += "".join(linie(f"M{x} 14L{x-12} 34L{x-24} 52", K, 8) for x in (-30, -10, 10, 30))
    # Hinterleib mit Segmenten und Fächer
    o += "".join(pfad(f"M128 16C{150+a} {c-12} {176+a} {c-6} {172+a} {c+8}C{160+a} {c+18} 140 30 126 26Z", f) for a, c, f in ((0, 6, KD), (8, 26, K), (-6, 44, KD)))
    for i, (x, y, r) in enumerate(((48, -2, 27), (72, 0, 25), (94, 4, 23), (113, 11, 20), (129, 19, 16))):
        o += ell(x, y, 17, r, K, -8 + i*9) + linie(f"M{x+7} {y-r+4}q9 {r} -1 {2*r-6}", KD, 3.5) + ell(x-2, y-r*.55, 8, 4, KH, i*9)
    p = "M-66 -12C-46 -30 -10 -36 20 -32C44 -28 52 -12 50 4C44 22 14 26 -16 22C-40 20 -58 8 -66 -12Z"
    o += b_teil(p, K, pfad("M-70 6C-30 14 10 12 60 -4V40H-70Z", KD) + ell(-10, -26, 34, 6, KH, 4)) + linie("M-2 -31C-8 -16 -4 0 8 8", KD, 3) + pfad("M-60 -14L-82 -18L-60 -6Z", K)
    o += linie("M-46 -18l-6 -10", KD, 6) + kreis(-53, -30, 7.5, "#140E0A") + kreis(-55, -32, 2.5, "#fff")
    o += linie("M-32 12L-60 24L-92 14", K, 15) + schere(-92, 12, -8, K, 1.15)
    return o

@bild("fische", (200, 0, 560, 540))
def b_fische():
    z = random.Random(3)
    o = b_vl([(0, "#63C2DA", 1), (.3, "#2680B4", 1), (1, "#0D2F5E", 1)]) + schein(330, -20, 420, "#D5F7F4", .75)
    for x, br, a in ((140, 40, .2), (270, 80, .14), (430, 34, .22), (560, 90, .1), (760, 46, .12)):
        d, v = verlauf([(0, "#E6FCF4", a*1.6), (1, "#E6FCF4", 0)]); o += d + pfad(f"M{x} -10H{x+br}L{x+br+200} 480H{x+120}Z", v)
    o += linie("M-10 14q50 -14 100 0t100 0t100 0t100 0t100 0t100 0t100 0t100 0t100 0t100 0", "#D8F6F6", 7, 'opacity=".7"')
    # ferne Wasserpflanzen
    def halm(x, h, br, f, k): return pfad(f"M{x-br} 540C{x-br+k} {540-h*.4:.0f} {x-br-k} {540-h*.7:.0f} {x+k*.6:.0f} {540-h}C{x+br-k} {540-h*.7:.0f} {x+br+k} {540-h*.4:.0f} {x+br} 540Z", f)
    o += "".join(halm(x, z.randint(130, 300), 9, "#1B5C7A", z.randint(-26, 26)) for x in (20, 62, 118, 180, 620, 668, 708, 760, 800, 846, 888, 936))
    o += "".join(kreis(z.randint(10, 950), z.randint(30, 470), z.choice((1.5, 2, 3)), "#BFEAF0", 'opacity=".55"') for _ in range(50))
    # Schilf hinter dem Hecht
    o += "".join(halm(x, h, 12, "#2C7A62", k) for x, h, k in ((704, 470, -30), (770, 540, 24), (856, 500, -18), (916, 430, 30)))
    # fliehender Schwarm
    for x, y, s, w in ((330, 96, 1.05, 22), (214, 170, .92, 6), (456, 62, .8, 30), (152, 84, .7, 16), (150, 396, .82, -18), (176, 282, .62, -4), (570, 96, .62, 38)):
        o += linie(f"M{x+100*s:.0f} {y+32*s*(1 if w > 0 else -1):.0f}l{40*s:.0f} {14*(1 if w > 0 else -1)}", "#CFF2F6", 4, 'opacity=".6"') + b_rotfeder(x, y, s, w)
    # Grund
    o += pfad("M-10 486C100 462 220 500 360 492C500 482 620 462 740 480C840 494 900 470 970 462V560H-10Z", "#2A4A5E") + pfad("M-10 514C150 500 300 530 480 520C660 508 800 530 970 508V560H-10Z", "#1B3248")
    o += "".join(ell(x, y, a, a*.55, f) + ell(x-a*.25, y-a*.22, a*.45, a*.18, h) for x, y, a, f, h in ((90, 506, 46, "#5C7482", "#86A0AA"), (156, 520, 28, "#4A6070", "#6E8894"), (640, 500, 36, "#5C7482", "#86A0AA"), (700, 516, 54, "#4A6070", "#6E8894"), (290, 524, 20, "#7C8A86", "#A2B0A8"), (880, 508, 40, "#5C7482", "#86A0AA")))
    o += schatten(560, 470, 260, 16, "#04142C", .35)
    o += g(b_hecht(), 566, 290, 1, -6)
    # Schilf vor dem Hecht: er lauert darin
    o += "".join(halm(x, h, 13, "#4C9A5E", k) + halm(x+5, h-14, 4, "#76BC6C", k) for x, h, k in ((734, 380, 36), (800, 300, -30), (846, 440, 22), (932, 330, -34), (40, 250, 26), (86, 170, -20)))
    o += ell(424, 520, 130, 12, "#04142C", 0, 'opacity=".4"') + g(b_krebs(), 420, 468, 1)
    return o + "".join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#CDEBF5" fill-opacity=".22" stroke="#E4F6FB" stroke-width="2.5"/>' for x, y, r in ((258, 262, 9), (246, 236, 6), (262, 214, 4), (548, 470, 7), (558, 448, 4)))

# ================= Nahrungskette =================
def b_eichblatt():
    """Eichenblatt mit runden Buchten, Stiel links bei (0, 0), Spitze nach rechts; oben ein angefressener Rand"""
    d = ("M0 0C14 -8 26 -12 34 -16C24 -38 40 -54 62 -40C62 -62 66 -72 72 -72Q66 -46 86 -50Q82 -24 105 -33Q126 -28 122 -64C128 -90 156 -90 162 -62"
         "C166 -66 172 -68 178 -66C176 -54 184 -48 192 -52C192 -40 204 -36 212 -44C214 -38 216 -34 220 -32C236 -46 262 -34 250 -14C272 -18 286 0 270 8"
         "C282 26 262 42 244 32C248 58 216 70 200 50C194 80 156 82 148 56C134 82 100 76 98 52C80 72 52 58 58 34C36 44 18 22 34 12C24 8 12 4 0 4Z")
    adern = linie("M0 2C70 -4 160 -6 258 -6", "#C5E27A", 7) + "".join(linie(f"M{a} {b}Q{(a+c)/2+6:.0f} {(b+e)/2:.0f} {c} {e}", "#C5E27A", 4) for a, b, c, e in ((44, -2, 62, -30), (84, -3, 112, -46), (132, -4, 160, -48), (186, -5, 236, -30), (50, 0, 66, 24), (96, -2, 118, 48), (146, -4, 176, 52), (196, -5, 228, 28)))
    return b_teil(d, "#63A83C", pfad("M0 2C80 -4 180 -6 280 -8V100H0Z", "#47872F") + ell(96, -48, 40, 14, "#86C552", -14)) + adern + ell(120, 30, 7, 5, "#9C7A34") + ell(224, 14, 5, 4, "#9C7A34")

def b_raupe(punkte):
    """Raupe entlang der Punkte (hinten zuerst), Kopf am letzten Punkt"""
    o = ""
    for i, (x, y, r) in enumerate(punkte[:-1]):
        if i >= len(punkte)-4: o += linie(f"M{x} {y+r-6}l5 14", "#4E6B1E", 7)
        elif i < 5: o += ell(x, y+r-1, 9, 10, "#79A52C") + ell(x, y+r+7, 10, 4, "#4E6B1E")
    for i, (x, y, r) in enumerate(punkte[:-1]):
        k = kreis(x, y, r, "#A6D63A"); o += k + in_form(k, ell(x+5, y+r*.75, r*1.3, r*.8, "#79AE2A")) + ell(x-r*.35, y-r*.5, r*.34, r*.2, "#DDF58A", -30) + kreis(x+2, y+r*.25, 3.5, "#FFF1A8") + linie(f"M{x-3} {y-r+2}l-3 -10M{x+7} {y-r+3}l1 -9", "#4E6B1E", 2.4)
    # Raupenkopf von der Seite: Punktaugen, Kiefer am Blattrand, kein Gesicht
    x, y, r = punkte[-1]
    k = kreis(x, y, r, "#8A6A24"); o += k + in_form(k, ell(x+8, y+r*.8, r*1.2, r*.7, "#64491A")) + ell(x+r*.2, y-r*.55, r*.34, r*.2, "#C9A24E", 20)
    o += "".join(kreis(x+a, y+b, 2.6, "#1C1206") for a, b in ((-12, -4), (-7, -9), (-6, 0)))
    return o + pfad(f"M{x-r+3} {y+4}Q{x-r-9} {y+8} {x-r-4} {y+17}Q{x-r+2} {y+13} {x-r+9} {y+14}Z", "#3A2A0E") + linie(f"M{x-13} {y-r+5}l-6 -9", "#4E6B1E", 3)

def b_meise():
    """Blaumeise, Blick nach links unten; Füße bei (0, 0)"""
    BL, BL_D, BL_H, GE, GE_D, OL = "#3F83D6", "#285CA6", "#86B9F2", "#F8D23E", "#DCA91E", "#8CA83E"
    o = linie("M-14 -26L-18 -4M26 -26L24 -4", "#4C5868", 8) + linie("M-18 -4L-36 4M-18 -4L-20 10M-18 -4L-4 6M24 -4L8 6M24 -4L26 10M24 -4L40 4", "#4C5868", 6)
    o += b_teil("M48 -62C82 -52 112 -24 134 8L116 14L108 2L100 10C82 -10 60 -28 38 -34Z", BL, pfad("M40 -44C70 -30 98 -6 116 16H30Z", BL_D))
    body = "M-60 -88C-72 -46 -40 -12 4 -14C48 -16 80 -46 70 -78C58 -112 18 -130 -12 -128C-40 -126 -54 -110 -60 -88Z"
    o += b_teil(body, GE, pfad("M-20 -130C20 -110 40 -70 80 -60V-140Z", OL) + pfad("M-90 -40C-30 -30 30 -20 90 -50V0H-90Z", GE_D) + linie("M-38 -90C-34 -66 -22 -40 -2 -22", "#23304E", 9))
    fl = "M-8 -92C28 -106 68 -86 98 -26C66 -30 34 -38 14 -52C0 -62 -10 -76 -8 -92Z"
    o += b_teil(fl, BL, pfad("M10 -54C40 -54 72 -44 110 -20V0H0Z", BL_D) + ell(20, -88, 22, 7, BL_H, 24)) + linie("M2 -68C20 -62 40 -58 58 -56", "#FFFFFF", 7) + linie("M24 -50L74 -36M40 -68L82 -40", "#1E3F78", 3.5)
    # Kopf, geneigt
    k = kreis(0, 0, 50, "#FFFFFF")
    k += in_form(kreis(0, 0, 50, "#000"), pfad("M-60 -18C-30 -30 20 -30 60 -10V-60H-60Z", BL) + pfad("M-50 -24C-30 -48 10 -52 34 -40C10 -46 -24 -40 -50 -24Z", BL_H)
        + pfad("M-60 -28C-30 -38 20 -38 60 -16V-6C20 -28 -30 -28 -60 -18Z", "#FFFFFF") + pfad("M-60 -6C-30 -16 10 -12 60 6V20C10 0 -30 -4 -60 8Z", "#1F2A48")
        + pfad("M-60 14C-40 26 -30 40 -18 60H-60Z", "#1F2A48") + linie("M-30 34C0 46 30 40 52 10", "#1F2A48", 11) + pfad("M36 6C52 14 60 30 60 60H30Z", BL_D))
    k += kreis(-18, -7, 10, "#0E0A0C") + kreis(-21, -10, 3.5, "#fff")
    k += pfad("M-46 -8L-74 8L-44 10Z", "#5A6070") + pfad("M-46 3L-74 8L-44 10Z", "#353A48")
    return o + g(k, -30, -126, 1, -14)

def b_sperber():
    """Sperber, Blick nach links unten; Füße bei (0, 0)"""
    S, SD, SH, W, RO = "#64748C", "#47546C", "#8E9DB4", "#F6EBDD", "#D47A45"
    o = ""
    # langer gebänderter Schwanz hinter dem Ast
    t = "M26 -60L92 -74L152 150Q124 172 92 162Z"
    o += b_teil(t, S, "".join(linie(f"M20 {y+18}L180 {y-14}", "#333D52", 17) for y in (20, 66, 112)) + pfad("M80 150L170 130V190H80Z", "#333D52") + linie("M94 160Q124 170 150 148", "#E9EEF4", 7) + pfad("M70 -80L100 -90L170 180H130Z", "#1B2440", 'opacity=".2"'))
    body = "M-76 -216C-110 -170 -108 -90 -62 -50C-30 -24 30 -22 66 -46C108 -90 110 -190 66 -246C40 -282 -10 -288 -44 -264C-60 -252 -68 -234 -76 -216Z"
    quer = "".join(linie(f"M{-110+(i%2)*4} {y}" + "q9 7 18 0q9 7 18 0" * 4, RO, 5) for i, y in enumerate(range(-212, -30, 17)))
    o += b_teil(body, W, quer + ell(-76, -140, 30, 90, "#FFFFFF", 14, 'opacity=".25"'))
    # Hose und Beine
    o += b_teil("M-34 -62C-44 -34 -34 -20 -22 -18C-10 -22 -6 -44 -6 -56Z", W, linie("M-44 -44q8 6 16 0q8 6 16 0", RO, 4)) + b_teil("M18 -56C12 -34 20 -18 32 -16C44 -22 48 -42 48 -54Z", "#E8D8C4", linie("M8 -38q8 6 16 0q8 6 16 0", RO, 4))
    o += linie("M-24 -24L-28 -2M30 -22L28 -2", "#F6C330", 10)
    for x in (-28, 28):
        o += linie(f"M{x} -4L{x-24} 6M{x} -4L{x-4} 14M{x} -4L{x+18} 8", "#F6C330", 8) + linie(f"M{x-24} 6q-7 3 -7 11M{x-4} 14q-4 6 -2 10M{x+18} 8q7 3 6 11", "#22222C", 5)
    fl = "M-18 -250C40 -270 96 -228 112 -156C124 -96 128 -26 122 40C100 8 80 -12 62 -40C24 -70 -8 -110 -20 -160C-28 -196 -28 -232 -18 -250Z"
    feder = "".join(linie(d, SD, 6) for d in ("M4 -150C40 -110 80 -80 104 -20", "M30 -166C66 -130 96 -90 110 -40", "M56 -180C86 -150 104 -114 114 -72")) + "".join(linie(f"M{x} {y}q10 14 24 8", SD, 4) for x, y in ((-4, -212), (24, -218), (52, -208), (12, -190), (42, -192), (72, -176)))
    o += b_teil(fl, S, pfad("M60 -260C110 -190 120 -90 122 60H160V-260Z", SD) + pfad("M70 -60C96 -30 112 0 126 50L80 0Z", "#2F3950") + ell(10, -236, 44, 14, SH, 18) + feder)
    # Kopf
    k = "M-52 6C-58 -40 -28 -62 6 -60C42 -58 60 -26 56 8C52 40 26 58 -6 54C-36 50 -50 32 -52 6Z"
    h = b_teil(k, S, pfad("M-60 10C-34 -2 6 2 34 18C40 36 20 60 -10 66L-60 50Z", RO) + pfad("M-60 34C-34 26 -10 34 4 60L-60 70Z", W) + ell(4, -48, 30, 9, SH, 6) + pfad("M20 -70C54 -40 50 20 24 60H80V-70Z", SD, 'opacity=".55"'))
    h += linie("M-40 -30Q-14 -44 14 -26", "#F6EBDD", 4)
    h += kreis(-18, -10, 16, "#2B3446") + kreis(-19, -9, 13, "#FFCB1F") + kreis(-22, -7, 6.5, "#120C08") + kreis(-25, -11, 3, "#fff") + linie("M-40 -20Q-20 -34 4 -16", "#2B3446", 7)
    h += pfad("M-46 -20C-66 -20 -74 -10 -74 4L-50 8Q-42 -6 -46 -20Z", "#F6C330") + pfad("M-66 -16C-92 -10 -96 10 -88 30C-86 18 -80 10 -70 8C-64 4 -62 -6 -66 -16Z", "#3A4256") + pfad("M-84 -2C-92 8 -92 18 -88 30C-86 18 -80 10 -74 9Z", "#1C2030") + pfad("M-72 10L-48 10L-60 20Q-68 20 -72 10Z", "#3A4256") + ell(-60, -6, 3.5, 2.5, "#8A6410")
    return o + g(h, -38, -278, 1, -12)

@bild("nahrungskette", (196, 0, 596, 540))
def b_nahrungskette():
    z = random.Random(21)
    o = b_vl([(0, "#FFE58F", 1), (.7, "#FFF2BC", 1), (1, "#FFF9DC", 1)]) + schein(470, 230, 420, "#FFFFFF", .7) + kreis(520, 200, 190, "#FFD564") + kreis(520, 200, 190, "#FFE08A", 'opacity=".5"') + kreis(520, 200, 150, "#FFDA6E")
    o += wolke(120, 110, 1, "#FFFDF0") + wolke(880, 90, .8, "#FFFDF0")
    o += huegel(468, "#D3DF7A", 34, 2) + "".join(laubbaum(x, y, s, "#B5CC62", "#9DB84E", "#C9DC7E") for x, y, s in ((66, 462, .8), (140, 478, .55), (846, 470, .7), (916, 458, .95))) + huegel(512, "#A9C24C", 18, 4)
    # Blätter im Hintergrund der Ecken
    o += "".join(blatt(x, y, l, l*.3, w, "#7FA83A", "#66902C") for x, y, l, w in ((-10, 30, 130, 24), (-10, 80, 100, -6), (60, -10, 110, 74), (970, 40, 140, 160), (966, 120, 110, 196), (900, -14, 100, 104)))
    # Ast als aufsteigender Bogen
    hinten, o = o, ""
    ast = "M96 560C200 488 310 462 420 442C520 424 580 394 660 374C760 352 850 316 1060 178L1060 216C886 350 790 384 690 406C610 424 540 458 444 478C330 500 238 524 168 570Z"
    o += b_teil(ast, "#8A5A36", pfad("M96 584C240 500 360 490 450 466C560 440 600 412 700 394C820 368 900 318 1070 196V600H96Z", "#643C22") + linie("M200 510C290 480 380 462 440 452M520 432C580 414 640 390 700 376M760 366C830 344 890 308 940 272", "#B07E52", 6))
    o += linie("M800 344C830 300 846 270 882 250M340 476C318 450 286 440 250 446", "#754A2C", 12)
    o += "".join(blatt(x, y, l, l*.3, w, "#72A83C", "#558A2C") for x, y, l, w in ((882, 250, 80, -70), (870, 258, 66, -150), (846, 284, 60, 16), (940, 280, 70, 30), (132, 552, 80, -150), (600, 424, 60, 62), (740, 392, 56, 100)))
    o += g(b_sperber(), 672, 372, 1.05)
    # Eichenblatt mit fressender Raupe
    o += g(b_eichblatt(), 168, 452, 1.22, -8) + g(b_meise(), 510, 416, .96) + b_raupe([(448, 420, 13), (434, 405, 16), (417, 393, 18), (396, 387, 19), (374, 391, 19), (353, 389, 19), (335, 377, 19), (314, 366, 20)])
    o += "".join(pfad(f"M{x} {y}l9 -4l4 8l-8 4z", "#63A83C") for x, y in ((262, 340), (246, 408), (274, 352)))
    return hinten + g(o, 40, 40, .92)

# ================= Haustiere =================
def b_hund():
    """Mischling mit Schlappohren, sitzt, von vorn; (0, 0) = Boden Mitte"""
    F, FD, FH, W, WD, OHR, OHRD = "#D99A52", "#B5763A", "#EDB876", "#FFF6E6", "#EBDCC0", "#8A5030", "#6B3A22"
    o = schatten(0, 2, 150, 17, "#3A1E10", .3)
    # Rute wedelt
    o += linie("M80 -36C140 -30 166 -70 158 -112", F, 30) + linie("M158 -108V-118", W, 26) + linie("M182 -90q12 -14 10 -34M194 -70q18 -18 14 -46", "#FFFFFF", 4, 'opacity=".7"')
    # Keulen und Hinterpfoten
    for s, f in ((-1, F), (1, FD)):
        o += ell(s*76, -50, 46, 52, f, s*16) + ell(s*98, -11, 36, 15, W if s < 0 else WD) + linie(f"M{s*108} -6v8M{s*122} -8v7", "#B99A78", 3.5)
    # Rumpf
    rumpf = "M-66 -176C-90 -120 -92 -56 -70 -22C-40 0 40 0 70 -22C92 -56 90 -120 66 -176Z"
    o += b_teil(rumpf, F, pfad("M20 -200C60 -130 60 -60 40 10H120V-200Z", FD) + pfad("M-40 -180C-58 -130 -30 -84 -20 -62L-6 -74L0 -56L8 -74L20 -62C30 -84 58 -130 40 -180Z", W) + pfad("M8 -180C24 -130 20 -90 8 -74L20 -62C30 -84 58 -130 40 -180Z", WD))
    # Vorderbeine
    for s, f, p in ((-1, F, W), (1, FD, WD)):
        o += pfad(f"M{s*8} -112H{s*54}L{s*46} -16H{s*12}Z", f) + rect(min(s*6, s*56), -26, 50, 28, p, 14) + linie(f"M{s*24} -8v8M{s*39} -8v8", "#B99A78", 3.5)
    o += linie("M-7 -106V-30", "#8A5A2A", 4, 'opacity=".45"')
    # Halsband mit Marke
    o += linie("M-62 -170Q0 -134 62 -170", ROT, 17) + linie("M10 -152Q38 -156 62 -170", ROT_D, 17) + kreis(0, -135, 15, GELB) + kreis(4, -131, 7, GELB_D) + kreis(-5, -140, 4, GELB_H)
    # Kopf, leicht geneigt
    form = "M-86 -30C-88 -86 -48 -104 0 -104C48 -104 88 -86 86 -30C86 16 60 52 0 58C-60 52 -86 16 -86 -30Z"
    k = b_teil(form, F, pfad("M26 -120C66 -70 70 0 20 80H120V-120Z", FD) + pfad("M14 -70C34 -84 68 -66 68 -36C68 -12 44 -4 28 -16C12 -30 4 -58 14 -70Z", OHR) + pfad("M-9 -110C-8 -70 -18 -38 -44 -6C-58 20 -40 66 0 66C40 66 58 20 44 -6C18 -38 8 -70 9 -110Z", W) + ell(-44, -80, 30, 11, FH, -24))
    # Schnauze
    k += ell(-22, 14, 31, 26, W) + ell(22, 14, 31, 26, WD) + "".join(kreis(a, b, 2.6, "#B99A78") for a, b in ((-36, 12), (-28, 22), (-40, 24), (36, 12), (28, 22), (40, 24)))
    k += pfad("M-24 30C-16 40 -8 40 0 30C8 40 16 40 24 30C22 56 -22 56 -24 30Z", "#6B2430") + pfad("M-13 40C-13 74 13 74 13 40C6 36 -6 36 -13 40Z", "#F2788C") + linie("M0 42V60", "#D4566C", 3.5) + linie("M0 14V30M0 30Q-12 44 -26 28M0 30Q12 44 26 28", "#6B3A22", 4.5)
    k += pfad("M-21 -4C-18 -14 18 -14 21 -4C20 10 8 18 0 18C-8 18 -20 10 -21 -4Z", "#2B1A18") + ell(-7, -5, 8, 3.5, "#8A7470", -8)
    for x in (-36, 38):
        k += ell(x, -36, 13, 15, "#2A1810") + kreis(x-4, -42, 5, "#FFFFFF") + kreis(x+5, -30, 2.2, "#FFFFFF") + linie(f"M{x-13} -59Q{x} -66 {x+13} -58", "#8A5A2A" if x < 0 else "#4A2414", 5.5)
    # Schlappohren
    k += b_teil("M-60 -90C-104 -96 -136 -48 -130 6C-126 38 -102 46 -88 26C-78 4 -82 -34 -50 -70Z", OHR, pfad("M-118 -30C-118 0 -108 24 -92 26C-80 4 -82 -34 -50 -70C-80 -70 -106 -56 -118 -30Z", OHRD) + ell(-92, -76, 18, 7, "#B0704A", -34))
    k += b_teil("M58 -92C104 -100 134 -60 130 -6C128 26 106 34 92 14C82 -8 84 -40 50 -72Z", OHRD, pfad("M58 -92C104 -100 134 -60 130 -6C116 -40 90 -70 58 -92Z", OHR))
    return o + g(k, -2, -222, 1, -5)

def b_katze():
    """graue Tigerkatze, sitzt, von vorn; (0, 0) = Boden Mitte"""
    F, FD, FH, ST, W, WD, ROSA = "#8E97A8", "#707A8E", "#AEB6C4", "#4E566A", "#FFF8EC", "#E9DFCC", "#F29AA0"
    o = schatten(8, 2, 118, 14, "#3A1E10", .3)
    rumpf = "M-44 -150C-78 -110 -96 -52 -76 -16C-48 2 48 2 76 -16C96 -52 78 -110 44 -150Z"
    o += b_teil(rumpf, F, pfad("M24 -160C60 -110 60 -50 40 10H120V-160Z", FD) + "".join(linie(f"M{s*96} {y}Q{s*66} {y+4} {s*52} {y+22}", ST, 10) for s in (-1, 1) for y in (-92, -62, -32))
        + pfad("M-32 -160C-48 -112 -30 -64 -16 -46L-6 -56L0 -40L8 -56L18 -46C30 -64 48 -112 32 -160Z", W))
    for s, f, p in ((-1, F, W), (1, FD, WD)):
        o += pfad(f"M{s*3} -86H{s*38}L{s*32} -14H{s*5}Z", f) + linie(f"M{s*34} -62l{-s*16} 3M{s*33} -40l{-s*14} 3", ST, 7) + rect(min(s*2, s*40), -23, 38, 25, p, 12) + linie(f"M{s*15} -7v8M{s*27} -7v8", "#B9A88C", 3)
    # Schwanz um die Pfoten gelegt
    o += linie("M70 -30C108 -10 88 16 30 10C-6 6 -36 8 -56 -2", F, 27) + linie("M84 -16l-22 8M68 2l-10 20M34 -2l-4 24M4 -5l0 24", ST, 10) + linie("M-42 6L-57 -2", ST, 27)
    o += linie("M-42 -138Q0 -114 42 -138", TUERKIS, 12) + kreis(0, -118, 10, GELB) + kreis(-3, -121, 3, GELB_H)
    # Kopf
    ohr = lambda s: b_teil(f"M{s*22} -56C{s*40} -88 {s*58} -104 {s*70} -104C{s*78} -82 {s*78} -52 {s*70} -26Z", F if s < 0 else FD, pfad(f"M{s*36} -54C{s*48} -76 {s*58} -88 {s*65} -90C{s*70} -72 {s*68} -54 {s*64} -40Z", ROSA))
    form = "M-78 0C-80 -44 -50 -68 0 -68C50 -68 80 -44 78 0L90 16L72 20C60 44 34 56 0 56C-34 56 -60 44 -72 20L-90 16Z"
    k = ohr(-1) + ohr(1) + b_teil(form, F, pfad("M24 -80C58 -40 62 10 30 70H110V-80Z", FD) + linie("M-22 -66L-18 -40M0 -70V-42M22 -66L18 -40", ST, 9) + linie("M-86 -4L-54 2M-80 14L-56 14M86 -4L54 2M80 14L56 14", ST, 7) + ell(-40, -50, 22, 8, FH, -26)
        + pfad("M-6 -16C-10 4 -40 14 -44 30C-36 52 -14 60 0 60C14 60 36 52 44 30C40 14 10 4 6 -16Z", W))
    for x in (-31, 31):
        k += ell(x, -8, 19, 20, "#2F3648") + ell(x, -8, 16.5, 17.5, "#A8D24A") + ell(x, -4, 14, 11, "#C9E46A") + ell(x, -8, 6.5, 16, "#11140C") + kreis(x-6, -16, 5, "#FFFFFF") + kreis(x+6, -1, 2, "#FFFFFF")
    k += pfad("M-9 17Q0 13 9 17Q6 26 0 28Q-6 26 -9 17Z", ROSA) + linie("M0 28V34M0 34Q-8 43 -17 35M0 34Q8 43 17 35", "#5A4048", 3.5)
    k += "".join(kreis(a, b, 2.2, "#B9A88C") for a, b in ((-22, 28), (-28, 36), (22, 28), (28, 36))) + "".join(linie(d, "#FFFFFF", 2.6) for d in ("M-24 29Q-60 18 -104 22", "M-25 35Q-60 34 -100 46", "M24 29Q60 18 104 22", "M25 35Q60 34 100 46"))
    return o + g(k, 0, -188, 1, 4)

def b_hase():
    """Zwergkaninchen, sitzt, Blick nach links; (0, 0) = Boden"""
    F, FD, FH, W = "#C99A6E", "#A9784F", "#E2BA8E", "#FFF6E6"
    o = schatten(6, 2, 88, 11, "#3A1E10", .3) + kreis(70, -38, 21, W)
    koerper = "M-40 -70C-10 -106 58 -96 72 -54C86 -16 62 0 30 0H-36C-58 -14 -62 -48 -40 -70Z"
    o += b_teil(koerper, F, ell(30, 8, 80, 30, FD) + pfad("M-80 -60C-40 -50 -26 -20 -30 10H-90Z", W) + ell(20, -86, 30, 9, FH, 10))
    o += b_teil("M2 -10C-4 -48 26 -64 48 -52C70 -38 66 -8 44 -4Z", FD, "") + rect(-4, -15, 68, 16, F, 8) + rect(-46, -28, 18, 30, F, 9) + rect(-62, -9, 30, 11, W, 5.5)
    ohr = lambda x, w, f: g(pfad("M-12 0C-24 -40 -16 -84 0 -88C16 -84 22 -40 12 0Z", f) + pfad("M-6 -8C-13 -38 -9 -70 0 -74C9 -70 12 -38 6 -8Z", "#F0A8A0"), x, -118, 1, w)
    o += ohr(-22, 26, FD) + ohr(-40, 2, F)
    kopf = "M-86 -84C-88 -116 -62 -132 -38 -130C-10 -128 2 -106 -4 -84C-12 -60 -46 -56 -68 -64C-80 -68 -86 -74 -86 -84Z"
    o += b_teil(kopf, F, pfad("M-100 -76C-70 -80 -50 -72 -30 -50H-100Z", W) + ell(-46, -124, 22, 7, FH))
    o += kreis(-50, -96, 9, "#22140E") + kreis(-53, -99, 3.2, "#fff") + pfad("M-86 -90l9 2l-6 8z", "#E47C84") + linie("M-82 -80q4 8 12 6", "#7A4A30", 3) + "".join(linie(d, "#FFFFFF", 2.2) for d in ("M-74 -80Q-94 -82 -108 -90", "M-74 -76Q-92 -70 -106 -68"))
    return o

def b_sittich():
    """Wellensittich, Blick nach links; Füße bei (0, 0)"""
    o = pfad("M14 -18L70 36L58 42L4 -10Z", "#3B7FD0") + pfad("M14 -14L70 36L64 39Z", "#2A5CA0")
    b = "M-26 -44C-26 -20 -8 -4 8 -6C26 -10 30 -28 22 -46C14 -60 -18 -66 -26 -44Z"
    o += b_teil(b, "#7CCB3E", ell(10, 0, 34, 20, "#55A02C"))
    o += b_teil("M-6 -46C16 -52 30 -32 38 4C16 2 0 -14 -6 -46Z", "#F2DE5A", "".join(linie(f"M{-8+i*5} {-40+i*9}q10 8 20 4", "#2E2A20", 3.5) for i in range(5)))
    k = kreis(-14, -60, 22, "#FBE24A")
    o += k + in_form(k, "".join(linie(f"M4 {-78+i*7}q10 2 16 8", "#2E2A20", 2.6) for i in range(5)) + ell(2, -44, 20, 16, "#E6C22C"))
    o += kreis(-22, -65, 4.5, "#140E0A") + kreis(-23, -66, 1.5, "#fff") + pfad("M-34 -66C-42 -64 -44 -52 -38 -48C-34 -52 -32 -58 -34 -66Z", "#E9A23A") + ell(-32, -68, 6, 4.5, "#4E90E0") + ell(-24, -50, 4, 6, "#3B5FB8", 30)
    return o + linie("M-8 -8L-10 2M10 -8L10 2M-10 2l-7 5M-10 2l5 6M10 2l-6 6M10 2l7 5", "#C98A8A", 3.5)

@bild("haustiere", (218, 0, 560, 540))
def b_haustiere():
    z = random.Random(12)
    o = b_vl([(0, "#F5A862", 1), (1, "#FBC98A", 1)], h=420) + schein(470, 200, 420, "#FFF0C8", .85)
    o += "".join(pfad(f"M{x} 0h26v420h-26z", "#FFFFFF", 'opacity=".09"') for x in range(14, 960, 74))
    # Fenster mit Abendhimmel
    o += rect(296, 96, 372, 262, CREME, 14) + rect(312, 112, 340, 232, "#9FD4EA", 6)
    o += in_form(rect(312, 112, 340, 232, "#000", 6), schein(580, 170, 140, "#FFF3C0", .9) + kreis(584, 166, 32, "#FFE7A0") + wolke(392, 172, .6) + huegel(312, "#8CC878", 20, 1, 360) + huegel(338, "#62A860", 12, 3, 360) + laubbaum(350, 340, .55))
    o += rect(476, 112, 12, 232, CREME) + rect(312, 218, 340, 12, CREME) + rect(488, 112, 4, 232, SAND) + pfad("M330 130L390 130L330 200Z", "#FFFFFF", 'opacity=".35"')
    o += rect(276, 344, 412, 24, "#FFF8EA", 8) + rect(276, 360, 412, 9, SAND, 4)
    # Vorhänge und Stange
    o += rect(232, 92, 500, 12, BRAUN, 6) + kreis(232, 98, 12, BRAUN_D) + kreis(732, 98, 12, BRAUN_D)
    for x, s in ((262, 1), (702, -1)):
        v = f"M{x-26*s} 102H{x+52*s}C{x+50*s} 170 {x+40*s} 220 {x+2*s} 262C{x+26*s} 300 {x+38*s} 350 {x+36*s} 398L{x-34*s} 398C{x-28*s} 280 {x-34*s} 180 {x-26*s} 102Z"
        o += b_teil(v, ROT, "".join(linie(f"M{x+a*s} 104C{x+a*s} 180 {x+a*s*.4:.0f} 220 {x-12*s} 262C{x+a*s*.5:.0f} 310 {x+a*s*.7:.0f} 350 {x+a*s*.7:.0f} 400", ROT_D, 9) for a in (-6, 20, 42))) + rect(x-30, 252, 46, 16, GELB, 8) + "".join(kreis(x+a*s, 98, 8, GELB_D) for a in (-14, 14, 40))
    o += g(b_sittich(), 650, 90, 1.02)
    # Regal mit Aquarium und Büchern
    o += rect(20, 312, 210, 18, HOLZ, 5) + rect(20, 324, 210, 8, HOLZ_D, 4) + pfad("M44 330h16l-16 36zM206 330h-16l16 36z", HOLZ_D)
    o += rect(34, 184, 182, 128, "#BDE8F0", 10) + rect(38, 202, 174, 106, "#4FB4CE") + pfad("M38 290Q90 276 130 290T212 286V308H38Z", "#E2B46A") + "".join(ell(x, y, 5, 3.5, f) for x, y, f in ((60, 296, HOLZ), (90, 300, CREME), (130, 297, HOLZ_D), (170, 301, CREME), (196, 295, HOLZ)))
    o += "".join(linie(f"M{x} 290q-14 -22 0 -40t0 -{h}", f, 6) for x, h, f in ((56, 30, "#2F8A4E"), (68, 8, "#52AA5E"), (190, 24, "#2F8A4E")))
    for x, y, s in ((112, 234, 1), (162, 266, -.85), (96, 270, .7)):
        o += g(pfad("M-22 0C-10 -16 14 -14 22 0C14 14 -10 16 -22 0Z", ORANGE) + pfad("M18 0L38 -15Q32 0 38 15Z", ORANGE_D) + pfad("M-6 -11Q6 -20 12 -9Z", ORANGE_D) + kreis(-12, -2, 3.2, "#2A1810"), x, y, s)
    o += "".join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="none" stroke="#E9FAFD" stroke-width="2.5"/>' for x, y, r in ((140, 228, 6), (148, 212, 4), (80, 244, 4))) + rect(38, 202, 174, 6, "#D6F4F8") + pfad("M46 190h20v114h-20z", "#FFFFFF", 'opacity=".28"') + rect(30, 176, 190, 14, NACHT, 6)
    o += buecher(804, 292, ((26, 96, NACHT, NACHT_D), (32, 116, CREME, SAND), (28, 104, TUERKIS, TUERKIS_D))) + rect(790, 292, 150, 16, HOLZ, 5) + rect(790, 302, 150, 8, HOLZ_D, 4)
    o += g(pfad("M-22 0h44l-6 40h-32z", "#C9593A") + rect(-26, -4, 52, 10, "#E07250", 4) + "".join(blatt(0, -4, l, 11, w) for l, w in ((56, -130), (68, -96), (52, -52), (44, -160), (40, -16))), 912, 252)
    # Boden und Teppich
    o += rect(0, 414, B, 126, HOLZ) + rect(0, 406, B, 14, CREME) + linie("M0 452H960M0 498H960M150 420V452M420 452V498M760 498V540M250 498V540M830 420V452", HOLZ_D, 3, 'opacity=".55"')
    o += ell(490, 492, 330, 46, "#2C8C8C") + ell(490, 490, 298, 38, "#3BA3A0") + f'<ellipse cx="490" cy="490" rx="272" ry="32" fill="none" stroke="{CREME}" stroke-width="5" stroke-dasharray="2 18" stroke-linecap="round"/>'
    o += g(b_hund(), 388, 498, 1.04) + g(b_katze(), 582, 500, 1.02) + g(b_hase(), 748, 510, .9)
    # angeknabberter Pantoffel mit Fetzen
    p = pfad("M-86 8C-90 -12 -62 -20 -30 -18C-20 -44 40 -50 70 -30C92 -14 92 8 76 14C40 22 -50 22 -86 8Z", "#6A4C98")
    p += pfad("M-86 8C-50 22 40 22 76 14L74 24C40 34 -50 32 -82 20Z", "#3B2B63") + pfad("M-28 -18C-16 -40 36 -46 66 -28C40 -14 0 -10 -28 -18Z", "#3B2B63") + pfad("M-30 -16C-10 -26 40 -30 68 -28L60 -18L66 -14L52 -12L56 -4L40 -8C10 -4 -14 -8 -30 -16Z", CREME)
    p += ell(-60, -6, 18, 6, "#8E70BC", -10) + pfad("M-88 -2a10 10 0 0 0 14 -10a9 9 0 0 0 -16 -1z", "#3BA3A0")
    o += schatten(206, 526, 90, 10, "#3A1E10", .3) + g(p, 206, 500, 1, -6) + "".join(pfad(f"M{x} {y}l12 -6l3 9l-10 4z", f) for x, y, f in ((104, 512, "#6A4C98"), (122, 530, CREME), (300, 526, "#6A4C98"), (86, 526, CREME)))
    return o


# ---------- Pflanzen und Lebensräume (Helfer mit c_) ----------

def c_def(i, inhalt): return f'<defs><g id="{i}">{inhalt}</g></defs>'
def c_nimm(i, x=0, y=0, s=1, w=0):
    t = (f"translate({r_(x)} {r_(y)})" if x or y else "") + (f"rotate({r_(w)})" if w else "") + (f"scale({s})" if s != 1 else "")
    return f'<use href="#{i}" transform="{t}"/>'

def c_tropfen(x, y, s=1, f="#4C86D8", w=0):
    return g(pfad("M0 -18C6 -8 11 -1 11 6A11 11 0 0 1 -11 6C-11 -1 -6 -8 0 -18Z", f) + pfad("M0 -18C6 -8 11 -1 11 6A11 11 0 0 1 0 17C5 8 4 -6 0 -18Z", "#2F5FB0", 'opacity=".45"') + ell(-4.5, 5, 2.5, 5, "#DCEBFF", 20), x, y, s, w)

def c_marienkaefer(x, y, s=1, w=0):
    k = ell(0, 0, 20, 17, ROT)
    return g(ell(3, 5, 21, 17, "#14301F", 0, 'opacity=".3"') + "".join(linie(f"M{a} {b}l{c} {d}", "#221A26", 3) for a, b, c, d in ((-12, -10, -8, -8), (2, -14, 0, -9), (-12, 10, -8, 8), (2, 14, 0, 9), (12, -10, 7, -7), (12, 10, 7, 7)))
        + kreis(19, 0, 10, "#221A26") + kreis(23, -5, 2.4, "#fff") + kreis(23, 5, 2.4, "#fff") + linie("M27 -5q8 -3 9 -9M27 5q8 3 9 9", "#221A26", 2.4)
        + k + in_form(k, rect(-30, 1, 60, 30, ROT_D) + linie("M-20 0H20", "#221A26", 2.2) + "".join(kreis(a, b, r, "#221A26") for a, b, r in ((-9, -8, 4.2), (6, -9, 3.6), (-9, 8, 4.2), (6, 9, 3.6), (-18, 0, 2.6))) + ell(-6, -12, 8, 3, "#FFC1B0", -16, 'opacity=".8"')), x, y, s, w)

# ================= 1 Pflanzen und ihr Wachstum =================
def c_sblatt(x, y, s, w, spiegel=1):
    """Sonnenblumenblatt: herzförmig, gesägt, mit Stiel; Ansatz am Stängel bei (x, y), zeigt nach rechts (spiegel=-1 links)"""
    stiel = linie("M0 0C20 -4 34 -14 52 -16", "#4E9A3E", 10) + linie("M4 -3C22 -7 34 -16 50 -19", "#8CC861", 3.5)
    d = ("M48 -16C44 -40 56 -66 82 -70C94 -72 98 -64 108 -66C118 -74 134 -72 142 -64C152 -68 164 -60 170 -52C182 -52 190 -42 196 -32C208 -28 218 -16 238 6"
         "C218 8 212 18 198 20C192 32 178 36 166 36C158 46 142 48 130 44C120 52 104 50 96 42C78 46 66 36 64 24C50 20 46 2 48 -16Z")
    f = pfad(d, "#52A845")
    innen = (pfad("M48 -16C90 -12 160 -14 238 6V90H40Z", "#348A40") + ell(108, -46, 36, 10, "#83C95C", -14, 'opacity=".75"')
        + linie("M50 -16C100 -18 160 -12 228 4", "#B5DF7A", 5.5)
        + "".join(linie(p, "#A5D66E", 3.4) for p in ("M74 -17C86 -34 98 -46 118 -56", "M108 -16C122 -28 136 -38 156 -46", "M148 -12C160 -18 174 -26 188 -30", "M70 -15C78 0 86 16 98 28", "M108 -15C120 0 132 16 148 28", "M150 -11C162 0 174 8 190 14"))
        + "".join(linie(p, "#7FBE55", 2) for p in ("M96 -38l18 -2", "M134 -36l20 2", "M90 12l18 2", "M130 14l20 0")))
    return f'<g transform="translate({x} {y}) scale({s*spiegel} {s}) rotate({w})">{stiel+f+in_form(f, innen)}</g>'

def c_sbluete(x, y, s=1):
    def blatt_(l, br, f, f2, ad):
        d = f"M40 {-br*.5:.0f}C{l*.55:.0f} {-br*1.25:.0f} {l*.82:.0f} {-br*.7:.0f} {l} 2C{l*.84:.0f} {br*.8:.0f} {l*.55:.0f} {br*1.2:.0f} 40 {br*.5:.0f}Z"
        return pfad(d, f) + pfad(f"M40 0C{l*.6:.0f} 2 {l*.8:.0f} 2 {l} 2C{l*.84:.0f} {br*.8:.0f} {l*.55:.0f} {br*1.2:.0f} 40 {br*.5:.0f}Z", f2) + linie(f"M70 -1Q{l*.66:.0f} -4 {l*.82:.0f} 0", ad, 3)
    o = c_def("c_kel", pfad("M50 -18C90 -24 116 -10 142 0C116 10 90 24 50 18Z", "#3C8A3C") + linie("M60 0H124", "#72B852", 3))
    o += "".join(c_nimm("c_kel", w=round(i*360/13 + 7)) for i in range(13))
    o += c_def("c_b1", blatt_(130, 21, "#FFD23F", "#F9B52A", "#E8921C")) + c_def("c_b2", blatt_(130, 21, "#F7AE24", "#E89018", "#D97E12")) + c_def("c_b3", blatt_(110, 19, "#FFE366", "#FFC931", "#EFA41F")) + c_def("c_b4", blatt_(110, 19, "#FFC42E", "#F5A51E", "#E08D14"))
    for i in range(17):
        w = i*360/17 + 4; o += c_nimm("c_b1" if cos((w + 135)*pi/180) > -.2 else "c_b2", s=(1, 1.04, .97)[i % 3], w=round(w))
    for i in range(17):
        w = i*360/17 + 14.5; o += c_nimm("c_b3" if cos((w + 135)*pi/180) > -.3 else "c_b4", s=(1, .96, 1.04)[i % 3], w=round(w))
    o += kreis(2, 3, 76, "#B5641A") + kreis(0, 0, 72, "#6B3A1C")
    k = ""
    for i in range(1, 130):
        r = 6.2*i**.5; t = i*2.39996
        if r > 68: break
        px, py = r*cos(t), r*sin(t); hell = (-px - py) / 96
        f = ("#C98A34" if hell > .1 else "#A56A24") if r > 55 else (("#8E5427" if hell > .2 else "#5A2F17") if r > 26 else ("#7C8A2C" if hell > 0 else "#54601F"))
        k += kreis(round(px), round(py), round(3 + r*.032, 1), f)
    o += k + in_form(kreis(0, 0, 72, "#000"), ell(30, 36, 80, 70, "#2A1206", 0, 'opacity=".22"') + ell(-30, -36, 24, 13, "#FFD590", -40, 'opacity=".3"'))
    return g(o, x, y, s)

@bild("pflanzen-wachstum", (210, 0, 540, 540))
def c_wachstum():
    d, v = verlauf([(0, "#85C6EE", 1), (.75, "#D6F0F6", 1)]); o = d + rect(0, 0, B, H, v) + schein(480, 190, 340, "#FFFBE0", .95)
    # Sonne links
    o += schein(276, 92, 190, "#FFF0A8", .95)
    o += "".join(g(pfad("M58 -6L90 0L58 6Z", "#FFC93F"), 276, 92, 1, i*30 + 8) for i in range(12)) + kreis(276, 92, 49, "#FFC93F") + in_form(kreis(276, 92, 49, "#000"), kreis(258, 76, 47, "#FFDA5E")) + ell(257, 70, 13, 7, "#FFF3BE", -40)
    # Regenwolke rechts
    o += wolke(92, 82, .72, "#FFFFFF", .92)
    o0 = o; o = c_def("c_tr", c_tropfen(0, 0, 1, "#4C8FE0"))
    wf = "".join(kreis(a, b, r, "#000") for a, b, r in ((752, 110, 40), (806, 84, 58), (868, 100, 48), (912, 120, 32))) + rect(712, 106, 232, 46, "#000", 23)
    o += wf.replace("#000", "#8FA9CE") + in_form(wf, ell(790, 58, 80, 44, "#BACDE8") + ell(880, 88, 40, 26, "#A9BFDF") + rect(700, 130, 260, 40, "#7590BB"))
    for i, (x, y) in enumerate(((730, 186), (782, 176), (838, 190), (892, 178), (706, 240), (758, 252), (812, 238), (866, 254), (920, 236), (732, 312), (790, 300), (846, 318), (898, 304))):
        o += c_nimm("c_tr", x, y, .82 if i % 3 else 1, 8)
    o = o0 + g(o, -44)
    # Ferne
    o += huegel(330, "#B4DC8E", 26, .6) + "".join(laubbaum(x, y, s, "#7DBA6C", "#5E9E5C", "#9CD083") for x, y, s in ((60, 338, .42), (102, 340, .3), (884, 368, .45), (924, 366, .32))) + huegel(368, "#93C968", 16, 2.4)
    # ferne kleine Sonnenblumen
    for x, y, s in ((196, 362, .9), (228, 370, .7), (740, 368, .8), (708, 374, .6)):
        o += g(linie("M0 14V-26", "#4E8F3E", 5) + ell(9, -2, 10, 4, "#4E8F3E", -30) + "".join(ell(10*cos(i*pi/4), -30+10*sin(i*pi/4), 8, 4.5, "#FFCB3A", i*45) for i in range(8)) + kreis(0, -30, 7, "#7A4A22"), x, y, s)
    # Boden im Schnitt
    kante = "M-10 384C120 374 260 390 400 382C520 374 620 388 740 382C840 377 900 386 970 380"
    o += pfad(kante + "V560H-10Z", "#96603F") + pfad("M-10 408C160 398 300 420 480 410C660 400 800 418 970 406V560H-10Z", ERDE) + pfad("M-10 486C180 470 360 508 560 490C720 476 860 500 970 486V560H-10Z", ERDE_D)
    o += koerner([ERDE_H, "#55301E", "#A9846A", "#8E5A3C"], 44, 0, 950, 404, 532, 11, (3, 8))
    for x, y, a, b in ((80, 512, 22, 14), (268, 470, 14, 10), (680, 520, 18, 11), (634, 428, 9, 7)):
        s = ell(x, y, a, b, "#B7A598", -12); o += s + in_form(s, ell(x+6, y+8, a, b, "#8F7D74")) + ell(x-a*.3, y-b*.4, a*.3, b*.2, "#DCCFC4", -20)
    # Wurm
    o += linie("M150 448q20 -22 40 -4t40 -2q14 -12 26 -6", "#E58F82", 15) + linie("M152 445q18 -19 36 -4", "#F5B3A6", 4) + linie("M196 440l4 12M186 436l-1 12", "#C86E66", 2.5) + kreis(255, 434, 2.4, "#3A1C18")
    # Wurzelwerk
    W1, W2 = "#FBE9C4", "#E3C593"
    haupt = pfad("M468 376C466 410 474 440 470 474C468 498 474 520 480 538C486 516 488 494 486 470C482 440 494 408 494 376Z", W1) + pfad("M482 376C480 410 484 440 480 474C478 498 480 520 480 538C486 516 488 494 486 470C482 440 494 408 494 376Z", W2)
    seiten = (("M474 392C438 396 414 414 388 420C360 426 342 440 318 468", 10), ("M476 410C452 428 446 456 420 474C402 486 394 506 386 526", 9), ("M474 446C462 466 446 476 444 500C442 514 434 522 428 532", 7),
              ("M488 390C522 392 548 414 578 416C608 420 626 440 650 462", 10), ("M486 418C512 432 520 458 546 472C566 482 570 504 586 522", 9), ("M484 456C498 472 514 484 514 506C516 520 524 528 530 536", 7),
              ("M472 388C436 380 400 394 370 392C346 392 326 402 300 402", 7), ("M492 386C530 380 556 394 590 390C620 388 642 400 668 400", 7))
    fein = ("M388 420C376 436 378 452 368 466", "M346 444C330 444 316 440 302 446", "M420 474C404 470 392 476 376 474", "M402 492C408 508 406 520 412 530", "M444 500C456 510 456 520 462 528",
            "M578 416C592 434 590 448 600 462", "M622 438C640 434 652 440 668 436", "M546 472C562 468 578 474 596 470", "M570 496C560 510 562 520 556 532", "M414 414C404 404 392 408 380 406", "M550 414C562 404 572 406 586 404", "M476 510C466 516 462 522 460 532", "M482 500C492 508 496 518 496 528")
    o += "".join(linie(p, W2, 3.2) for p in fein) + "".join(linie(p, W2, w) + linie(p, W1, w*.45) for p, w in seiten) + haupt
    # Schatten am Fuß, Gras
    o += ell(500, 386, 74, 9, "#3A2010", 0, 'opacity=".35"')
    # Stängel
    st = pfad("M462 386C466 320 470 260 468 200C468 176 466 160 464 146L488 142C490 166 492 180 492 204C494 270 492 330 500 386Z", "#66AE45")
    o += st + in_form(st, pfad("M482 130C484 220 484 300 488 392H520V130Z", "#458C3A") + linie("M472 370C476 300 476 220 472 170", "#A0D46E", 4))
    o += "".join(linie(f"M{x} {y}l{dx} -3", "#8CC861", 2) for y in range(214, 376, 17) for x, dx in ((466, -6), (495, 6)))
    # Blätter
    o += c_sblatt(486, 226, .88, -26) + c_sblatt(474, 262, .92, -16, -1) + c_sblatt(490, 320, .96, 2) + c_sblatt(470, 332, .72, -4, -1)
    # Blüte
    o += c_sbluete(476, 138, .86)
    # Gras entlang der Kante
    o += linie(kante, "#6FAE46", 9) + "".join(gras(x, 386 + (x % 3), s, "#4E8F3E") for x, s in ((24, .5), (96, .34), (170, .45), (290, .38), (352, .28), (430, .3), (540, .36), (606, .28), (696, .46), (806, .34), (930, .52)))
    for x, y in ((300, 372), (640, 374), (860, 368), (130, 374)):
        o += linie(f"M{x} {y+10}V{y}", "#4E8F3E", 3) + "".join(kreis(x+7*cos(i*1.257), y+7*sin(i*1.257), 5, "#FFFFFF") for i in range(5)) + kreis(x, y, 4, GELB)
    o += c_marienkaefer(628, 312, .95, -22)
    # Maulwurf in seinem Gang
    o += pfad("M970 424C900 420 850 422 808 434C760 448 742 478 752 502C762 528 800 530 850 520C892 510 930 508 970 512Z", "#3F2113") + pfad("M970 424C900 420 850 422 808 434C780 442 764 456 756 470C790 448 840 440 970 442Z", "#2C160C")
    kp = pfad("M768 500C782 488 796 480 804 470C814 454 828 446 846 446C884 446 914 462 932 482C944 496 940 514 920 516C880 520 830 522 806 514C794 510 780 506 768 500Z", "#4A4452")
    m = kp + in_form(kp, ell(900, 516, 80, 34, "#332E3C") + ell(832, 458, 30, 12, "#6E6779", -20) + ell(770, 514, 34, 12, "#332E3C"))
    m += pfad("M780 491C772 490 762 493 757 498C755 504 762 508 768 506C774 508 782 507 788 505C785 500 782 496 780 491Z", "#F0A6A0") + ell(760, 500, 6, 6, "#D9807E") + kreis(758, 499, 1.6, "#7A3A3A")
    m += kreis(815, 477, 4.2, "#120D14") + kreis(813.5, 475.5, 1.4, "#fff") + linie("M790 492L772 482M796 497L774 501M802 499L790 517", "#CFC6D8", 1.6) + linie("M776 505Q790 509 800 509", "#2B2632", 2.4)
    def pfote(x, y, w, sp=1):
        p = pfad("M-18 -6C-22 8 -12 20 2 20C18 20 26 8 22 -6C12 -16 -8 -16 -18 -6Z", "#F3AEA5") + pfad("M2 20C18 20 26 8 22 -6C20 6 12 14 2 14Z", "#D9887F")
        p += "".join(linie(f"M{a} {b}l{c} {d}", "#FBE6DC", 4.5) for a, b, c, d in ((-17, 8, -7, 6), (-10, 17, -4, 8), (0, 21, 0, 9), (10, 18, 3, 8), (19, 9, 7, 6)))
        return g(p, x, y, 1, w)
    o += m + pfote(846, 508, 14) + pfote(904, 510, -18)
    return o

# ================= 2 Fotosynthese =================
def c_breite(t, W):
    """halbe Blattbreite bei t (0 Stielansatz, 1 Spitze)"""
    return W * max(0, sin(pi * t**.78))**.82 * (1 - .10*t**3)

def c_rand(L, W, vorz, zaehne=17):
    """gesägter Rand vom Ansatz zur Spitze (vorz -1 oben, 1 unten)"""
    p = []
    for i in range(zaehne + 1):
        t = i / zaehne; p.append((L*t, vorz * c_breite(t, W)))
    d = ""
    for i in range(1, zaehne + 1):
        (x0, y0), (x1, y1) = p[i-1], p[i]
        tz = (i - .25) / zaehne; bw = c_breite(min(1, tz), W) + (15 if 1 < i < zaehne - 0 else 0)
        d += f"Q{L*(i-.55)/zaehne:.0f} {vorz*(c_breite((i-.55)/zaehne, W)+6):.0f} {L*tz:.0f} {vorz*bw:.0f}L{x1:.0f} {y1*.97:.0f}" if i < zaehne else f"Q{L*(i-.4)/zaehne:.0f} {vorz*30:.0f} {L+34:.0f} 0"
    return d

def c_perle(x, y, r):
    """Wassertropfen, der auf dem Blatt liegt"""
    return (ell(x + r*.35, y + r*.45, r*1.02, r*.92, "#14502A", 0, 'opacity=".45"') + ell(x, y, r, r*.93, "#A8DD5E") + ell(x - r*.12, y - r*.12, r*.82, r*.74, "#86C649", 0, 'opacity=".8"')
            + pfad(f"M{x-r*.72:.0f} {y+r*.28:.0f}C{x-r*.3:.0f} {y+r*.95:.0f} {x+r*.62:.0f} {y+r*.86:.0f} {x+r*.82:.0f} {y+r*.1:.0f}C{x+r*.4:.0f} {y+r*.52:.0f} {x-r*.2:.0f} {y+r*.62:.0f} {x-r*.72:.0f} {y+r*.28:.0f}Z", "#FBFFB8")
            + ell(x - r*.38, y - r*.42, r*.27, r*.17, "#FFFFFF", -38) + kreis(x - r*.06, y - r*.62, r*.08, "#FFFFFF"))

def c_blase(x, y, r):
    return (kreis(x, y, r, "#E9FFF4", 'opacity=".22"') + f'<circle cx="{x}" cy="{y}" r="{r}" fill="none" stroke="#EFFFF6" stroke-width="{max(2.5, r*.11):.1f}" stroke-opacity=".92"/>'
            + linie(f"M{x-r*.66:.0f} {y-r*.12:.0f}A{r*.68:.0f} {r*.68:.0f} 0 0 1 {x-r*.1:.0f} {y-r*.67:.0f}", "#FFFFFF", max(3, r*.17)) + kreis(x + r*.4, y + r*.42, r*.11, "#FFFFFF"))

@bild("fotosynthese", (222, 0, 540, 540))
def c_foto():
    d, v = verlauf([(0, "#2E7D58", 1), (.55, "#1D5B4B", 1), (1, "#0F3A33", 1)], "schraeg"); o = d + rect(0, 0, B, H, v)
    # ferne unscharfe Blätter und Lichtkreise
    o += schein(292, 108, 640, "#FFE577", .9)
    for x, y, l, w, a in ((720, 60, 260, 24, .5), (905, 150, 240, 112, .6), (860, 500, 280, -150, .55), (60, 470, 260, -30, .5), (300, 30, 170, -160, .3), (960, 330, 200, 176, .45)):
        o += g(blatt(0, 0, l, l*.3, 0, "#2F7A4B", "#236341"), x, y, 1, w, f'opacity="{a}"')
    for x, y, r, a in ((826, 92, 34, .16), (910, 250, 20, .2), (742, 28, 16, .25), (70, 320, 30, .16), (150, 420, 16, .2), (880, 392, 46, .1), (330, 66, 14, .3), (640, 500, 24, .14)):
        o += kreis(x, y, r, "#FFF2A8", f'opacity="{a}"')
    # Strahlenbahnen der Sonne
    d, v = verlauf([(0, "#FFF6B8", .75), (1, "#FFF6B8", 0)], "waagerecht")
    o += d + "".join(g(pfad(f"M70 {-b*.12:.0f}L700 {-b}V{b}L70 {b*.12:.0f}Z", v), 118, 96, 1, w, f'opacity="{a}"') for w, b, a in ((-6, 22, .55), (10, 36, .75), (31, 28, .6), (52, 46, .7), (76, 30, .55), (98, 20, .4)))
    o += schein(292, 108, 190, "#FFFBE0", 1) + kreis(292, 108, 70, "#FFE066") + kreis(292, 108, 58, "#FFF0A0") + kreis(278, 94, 34, "#FFF9D6")
    # das große Blatt (eigene Achse, dann gedreht)
    L, W = 690, 218
    form = "M0 0" + c_rand(L, W, -1)
    unten = "M0 0" + c_rand(L, W, 1)
    def haelfte(d_, f): return pfad(d_ + "L0 0Z", f)
    oh, uh = haelfte(form, "#7FC436"), haelfte(unten, "#5AA934")
    bl = ""
    # Stiel
    bl += linie("M-150 70C-90 40 -50 8 30 0", "#8FBF3A", 24) + linie("M-148 66C-90 34 -50 2 30 -5", "#DCEB6E", 7)
    d1, v1 = verlauf([(0, "#EDF56A", 1), (.45, "#96D13E", 1), (1, "#4E9E35", 1)], "waagerecht")
    d2, v2 = verlauf([(0, "#B9DC45", 1), (.45, "#63B137", 1), (1, "#2F7D38", 1)], "waagerecht")
    bl += d1 + d2 + pfad(form + "L0 0Z", v1) + pfad(unten + "L0 0Z", v2)
    # Adern
    sek = ((40, 112, 196), (112, 230, 214), (202, 340, 208), (300, 448, 186), (398, 540, 152), (490, 612, 108), (572, 664, 62))
    netz, ader, z = "", "", random.Random(21)
    kurven = []
    for i, (x0, x1, h_) in enumerate(sek):
        for vz in (-1, 1):
            a = x0 + (14 if vz > 0 else 0); b = x1 + (10 if vz > 0 else 0); e = min(c_breite(b/L, W), h_) * .93
            P = ((a, 0), (a + (b-a)*.38, vz*e*.16), (a + (b-a)*.72, vz*e*.55), (b, vz*e))
            kurven.append((vz, i, P))
            ader += linie(f"M{a} 0C{P[1][0]:.0f} {P[1][1]:.0f} {P[2][0]:.0f} {P[2][1]:.0f} {b} {vz*e:.0f}", "#EEF873" if vz < 0 else "#C9E458", 8 - i*.7)
    def punkt(P, t): return tuple((1-t)**3*P[0][k] + 3*(1-t)**2*t*P[1][k] + 3*(1-t)*t*t*P[2][k] + t**3*P[3][k] for k in (0, 1))
    for vz, i, P in kurven:
        nxt = [Q for v_, j, Q in kurven if v_ == vz and j == i + 1]
        if not nxt: continue
        Q = nxt[0]
        for t in (.22, .4, .58, .76, .93):
            (x, y), (u, w_) = punkt(P, t), punkt(Q, min(1, t + .1 + z.random()*.08)); mx, my = (x+u)/2 + z.randint(-10, 10), (y+w_)/2 + z.randint(-8, 8)
            netz += f"M{x:.0f} {y:.0f}Q{mx:.0f} {my-10*vz:.0f} {u:.0f} {w_:.0f}M{mx:.0f} {my-5*vz:.0f}l{z.randint(-18, 18)} {z.randint(-18, 18)}"
    for vz, i, P in kurven:
        for t in (.45, .72):
            x, y = punkt(P, t); netz += f"M{x:.0f} {y:.0f}q14 {vz*4} {26+z.randint(0, 14)} {vz*(18+z.randint(0, 10))}"
    ganz = pfad(form + "L0 0Z", "#000") + pfad(unten + "L0 0Z", "#000")
    innen = linie(netz, "#E3F57A", 2.4, 'opacity=".55"') + ader
    innen += linie(f"M0 0C200 -10 450 8 {L+20} 0", "#F4FB8A", 15) + linie(f"M10 -3C200 -13 450 4 {L-40} -3", "#FFFFD2", 5)
    innen += "".join(kreis(z.randint(20, L-30), z.randint(-W, W), z.choice((2, 2.5, 3.5)), "#F6FF9C", 'opacity=".55"') for _ in range(70))
    bl += in_form(ganz, innen)
    bl += linie(form, "#F1FA85", 5, 'opacity=".9"') + linie(unten, "#1E6B34", 4, 'opacity=".55"')
    o += ell(560, 370, 290, 110, "#06241F", -30, 'opacity=".28"') + g(bl, 244, 442, .93, -28)
    # Tropfen auf dem Blatt (Ort in Blattkoordinaten: längs, quer)
    def ort(u, q): c, s_ = cos(-28*pi/180), sin(-28*pi/180); return round(244 + .93*(u*c - q*s_)), round(442 + .93*(u*s_ + q*c))
    o += "".join(c_perle(*ort(u, q), r) for u, q, r in ((300, -72, 28), (452, 62, 20), (196, 56, 15), (556, -52, 12), (330, 124, 9), (430, -112, 8)))
    # ein Tropfen fällt von der Spitze
    o += c_tropfen(852, 190, 1.2, "#BFEBFF")
    # Sauerstoff steigt auf
    for x, y, r in ((470, 112, 16), (512, 60, 27), (566, 106, 11), (598, 40, 15), (650, 90, 36), (704, 30, 13), (744, 112, 19), (792, 58, 30), (442, 52, 9), (876, 152, 10), (846, 118, 13)):
        o += c_blase(x, y, r)
    o += "".join(kreis(x, y, r, "#FFFDE0") for x, y, r in ((300, 150, 3), (268, 232, 2), (366, 96, 2.5), (222, 176, 2), (410, 140, 3.5), (180, 290, 2.5), (690, 150, 3), (560, 66, 2.5)))
    # Vordergrund: dunkle Blätter
    o += blatt(-30, 560, 290, 74, -28, "#1B5540", "#12402F") + blatt(20, 570, 220, 54, -66, "#236A48", "#18503A") + blatt(990, 560, 300, 80, -146, "#1B5540", "#12402F") + blatt(940, 570, 200, 50, -102, "#236A48", "#18503A")
    o += c_marienkaefer(*ort(420, 168), 1.65, -52)
    return o

# ================= 3 Frühblüher =================
def c_schmal(x0, y0, x1, y1, b, neig, f, f2, streif=None):
    """schmales Blatt vom Fuß (x0,y0) zur Spitze (x1,y1), neig = Bauch zur Seite"""
    mx, my = (x0+x1)/2 + neig, (y0+y1)/2
    s = pfad(f"M{x0-b} {y0}Q{mx-b*1.1:.0f} {my:.0f} {x1} {y1}Q{mx+b*1.1:.0f} {my+6:.0f} {x0+b} {y0}Z", f)
    s += pfad(f"M{x0} {y0}Q{mx:.0f} {my+3:.0f} {x1} {y1}Q{mx+b*1.1:.0f} {my+6:.0f} {x0+b} {y0}Z", f2)
    if streif: s += linie(f"M{x0} {y0}Q{mx:.0f} {my+3:.0f} {x1-neig*.1:.0f} {y1+(y0-y1)*.07:.0f}", streif, 3.2)
    return s

def c_schneegloeckchen(x, y, hoehe, seite=1, s=1):
    """Fuß bei (x, y); die Blüte hängt am dünnen Stiel; seite = Richtung des Bogens"""
    hx = 46*seite; top = -hoehe
    o = linie(f"M0 0C-4 {-hoehe*.4:.0f} {-6*seite} {-hoehe*.82:.0f} {hx*.22:.0f} {top}", "#4F9A55", 9) + linie(f"M-2 -4C-6 {-hoehe*.4:.0f} {-8*seite} {-hoehe*.8:.0f} {hx*.18:.0f} {top+4}", "#8FCB7A", 2.5)
    # Hochblatt und Blütenstiel
    o += linie(f"M{hx*.22:.0f} {top}Q{hx*.55:.0f} {top-24} {hx*1.04:.0f} {top+2}", "#4F9A55", 5.5)
    o += pfad(f"M{hx*.2:.0f} {top+2}Q{hx*.34:.0f} {top-36} {hx*.9:.0f} {top-22}Q{hx*.48:.0f} {top-20} {hx*.34:.0f} {top+2}Z", "#C9E3A0")
    def bluete():
        inn = pfad("M-17 16C-22 40 -20 56 -9 62L0 54L9 62C20 56 22 40 17 16Z", "#F4FAF6") + pfad("M2 16H17C22 40 20 56 9 62L2 56Z", "#D3E4EC") + pfad("M-11 52Q0 40 11 52Q10 58 7 59Q0 48 -7 59Q-10 58 -11 52Z", "#4FA34C") + linie("M-6 30V42M6 30V42", "#B9D6A8", 2)
        def aussen(w, f, f2, sc=1):
            p = "M0 6C-14 14 -23 44 -19 64C-15 84 -6 92 0 94C8 90 18 78 20 62C23 42 13 14 0 6Z"
            a = pfad(p, f) + pfad("M0 6C13 14 23 42 20 62C18 78 8 90 0 94C6 66 6 34 0 6Z", f2) + linie("M-9 34Q-12 54 -7 72", "#D5E6F0", 2.4)
            return g(a, 0, 0, sc, w)
        kn = ell(0, 3, 11, 13, "#6DAF4E") + ell(-4, -1, 3.5, 6, "#A9D885", 20)
        return aussen(34, "#FFFFFF", "#DCEAF4") + aussen(-34, "#FBFDFF", "#E2EEF6") + inn + aussen(3, "#FFFFFF", "#E6F0F7", .96) * 1 + kn
    def bl2():
        inn = pfad("M-16 14C-22 42 -20 62 -9 70L0 60L9 70C20 62 22 42 16 14Z", "#F2F8F4") + pfad("M2 14H16C22 42 20 62 9 70L2 62Z", "#D0E2EA") + pfad("M-12 60Q0 45 12 60Q11 66 8 67Q0 54 -8 67Q-11 66 -12 60Z", "#3F9A44") + linie("M-6 30V46M6 30V46", "#B9D6A8", 2)
        def aussen(w, f2, b=1.0):
            p = f"M0 4C{-10*b:.0f} 10 {-24*b:.0f} 40 {-21*b:.0f} 62C{-18*b:.0f} 80 {-7*b:.0f} 90 0 92C{9*b:.0f} 88 {20*b:.0f} 74 {21*b:.0f} 58C{23*b:.0f} 36 {12*b:.0f} 10 0 4Z"
            return g(pfad(p, "#FFFFFF") + pfad(f"M0 4C{12*b:.0f} 10 {23*b:.0f} 36 {21*b:.0f} 58C{20*b:.0f} 74 {9*b:.0f} 88 0 92C{9*b:.0f} 62 {8*b:.0f} 30 0 4Z", f2) + linie(f"M{-9*b:.0f} 34Q{-13*b:.0f} 54 {-8*b:.0f} 72", "#D5E6F0", 2.4), 0, 0, 1, w)
        kn = ell(0, 2, 11, 13, "#5FA548") + ell(-4, -2, 3.5, 6, "#A9D885", 20)
        return aussen(3, "#D5E5F2", .72) + aussen(46, "#D5E5F2") + aussen(-46, "#E4EFF8") + g(inn, 0, 2, 1.04) + kn
    # inneres Blattwerk unten sichtbar: kürzeres mittleres Außenblatt
    o += g(bl2(), hx*1.06, top+6, 1.02, -6*seite)
    return g(o, x, y, s)

def c_krokus(x, y, s=1, lila=True, offen=1.0, w=0):
    """(x, y) = Boden; Blüte sitzt auf der Röhre"""
    a, b, c, h_ = ("#8E62C9", "#6C45A8", "#B493E2", "#D9C6F4") if lila else ("#FFC928", "#E89A12", "#FFDF66", "#FFF2B0")
    ro = pfad("M-9 0C-8 -40 -12 -74 -16 -92H16C12 -74 8 -40 9 0Z", "#E9E2F4" if lila else "#FFF0C2") + pfad("M2 0C2 -40 4 -74 4 -92H16C12 -74 8 -40 9 0Z", "#C9BBE4" if lila else "#EFD58A")
    def tepal(w_, l, br, f, f2, ader=True):
        d = f"M0 0C{-br*.8:.0f} {-l*.14:.0f} {-br*1.15:.0f} {-l*.62:.0f} {-br*.45:.0f} {-l*.9:.0f}C{-br*.16:.0f} {-l*1.03:.0f} {br*.16:.0f} {-l*1.03:.0f} {br*.45:.0f} {-l*.9:.0f}C{br*1.15:.0f} {-l*.62:.0f} {br*.8:.0f} {-l*.14:.0f} 0 0Z"
        t = pfad(d, f) + pfad(f"M0 0C{br*.8:.0f} {-l*.14:.0f} {br*1.15:.0f} {-l*.62:.0f} {br*.45:.0f} {-l*.9:.0f}C{br*.3:.0f} {-l*.97:.0f} {br*.1:.0f} {-l*.99:.0f} 0 {-l:.0f}C{br*.3:.0f} {-l*.6:.0f} {br*.2:.0f} {-l*.25:.0f} 0 0Z", f2)
        if ader: t += linie(f"M0 -8Q{-br*.12:.0f} {-l*.45:.0f} 0 {-l*.82:.0f}M0 -16Q{-br*.5:.0f} {-l*.4:.0f} {-br*.44:.0f} {-l*.72:.0f}", h_, 2.6, 'opacity=".75"')
        return g(t, 0, -84, 1, w_)
    k = tepal(-27*offen, 128, 33, b, b, False) + tepal(27*offen, 128, 33, b, b, False) + tepal(0, 138, 34, b, b, False)
    # Narbe und Staubblätter
    k += "".join(linie(f"M0 -110Q{dx*.4} -150 {dx} {dy}", "#F47A1F", 6) + ell(dx, dy-4, 5, 9, "#FF9C2E", dx*1.5) for dx, dy in ((-18, -188), (2, -202), (20, -184)))
    k += tepal(-18*offen - 3, 122, 34, a, b) + tepal(19*offen + 3, 122, 34, b if lila else a, b) + tepal(1, 110, 31, c, a)
    return g(ro + k, x, y, s, w)

def c_zwiebel(x, y, s=1):
    """Zwiebel mit Häuten und Wurzeln, (x, y) = Halsspitze"""
    w_ = "".join(linie(p, "#F3E4C4", 3.4) for p in ("M-10 66C-18 82 -30 86 -34 100", "M-3 68C-4 86 -12 96 -10 112", "M4 68C8 86 4 98 10 108", "M11 66C20 80 30 84 32 96", "M-6 68C-16 76 -26 76 -40 82"))
    d = "M-6 0C-6 12 -30 24 -30 46C-30 64 -14 70 0 70C14 70 30 64 30 46C30 24 6 12 6 0Z"
    z = pfad(d, "#E9CFA0") + in_form(pfad(d, "#000"), ell(24, 50, 26, 40, "#C99E66") + linie("M-2 2C-18 24 -22 48 -12 70M3 2C16 24 18 50 8 70M0 4V70", "#B8864E", 2.6) + ell(-17, 34, 6, 13, "#FBEBC8", 24)) + pfad("M-7 2Q0 -10 7 2Q3 6 0 2Q-3 8 -7 2Z", "#B8864E") + ell(0, 69, 14, 4, "#A8743E")
    return g(w_ + z, x, y, s)

def c_knolle(x, y, s=1):
    """Krokusknolle: breit, mit faseriger Netzhülle"""
    w_ = "".join(linie(p, "#F3E4C4", 3.2) for p in ("M-18 50C-28 64 -40 66 -46 80", "M-7 54C-10 70 -18 80 -16 94", "M5 54C10 70 6 84 14 92", "M17 50C28 62 40 62 44 76"))
    d = "M-7 0C-10 10 -38 8 -38 32C-38 52 -18 56 0 56C18 56 38 52 38 32C38 8 10 10 7 0Z"
    z = pfad(d, "#B9824A") + in_form(pfad(d, "#000"), ell(30, 40, 30, 34, "#96602F") + ell(-18, 20, 14, 7, "#D9A86A", -24) + linie("M-30 8L14 60M-42 20L-2 62M-16 4L30 56M2 2L42 44M30 8L-14 60M42 20L2 62M16 4L-30 56M-2 2L-42 44", "#7C4A22", 1.6, 'opacity=".75"'))
    return g(w_ + z + pfad("M-7 2L-9 -9L-2 -2L1 -12L4 -2L10 -8L7 2Z", "#96602F"), x, y, s)

def c_falter(x, y, s=1, w=0):
    """Zitronenfalter: spitze Flügelecken, je ein orangefarbener Punkt"""
    def seite(f, f2, f3):
        vo = pfad("M2 -6C8 -44 36 -78 92 -88C88 -68 86 -52 80 -36C70 -12 40 0 4 4Z", f)
        hi = pfad("M3 4C30 -2 60 4 70 22C76 40 68 58 52 66C46 68 42 72 36 80C28 70 8 52 2 14Z", f2)
        ad = linie("M6 -6C28 -34 54 -58 82 -80M6 -4C34 -22 60 -34 80 -42M6 0C30 -8 48 -10 70 -16M6 8C28 14 46 24 62 38M6 10C20 28 32 44 40 66", f3, 2)
        return vo + hi + ad + kreis(46, -38, 5.5, "#F28A1E") + kreis(40, 30, 6, "#F28A1E")
    k = seite("#FFE640", "#F8D62A", "#E0BE1A") + g(seite("#FBDD30", "#EFC81E", "#D6AE10"), 0, 0, (-1), 0).replace("scale(-1 1)", "scale(-1 1)")
    k += ell(0, 6, 6, 34, "#5B5230") + kreis(0, -30, 9, "#4A4226") + kreis(-4, -33, 2.4, "#fff") + linie("M-3 -38C-10 -54 -18 -60 -28 -62M3 -38C10 -54 18 -60 28 -62", "#4A4226", 3) + kreis(-28, -62, 3.6, "#4A4226") + kreis(28, -62, 3.6, "#4A4226")
    return g(k, x, y, s, w)

@bild("fruehblueher", (206, 0, 540, 540))
def c_frueh():
    d, v = verlauf([(0, "#9FC3EC", 1), (.7, "#DCEEF8", 1), (1, "#F4F8F4", 1)]); o = d + rect(0, 0, B, H, v)
    o += schein(268, 96, 250, "#FFF8D8", 1) + kreis(268, 96, 48, "#FFF3C4") + kreis(258, 86, 30, "#FFF9DE")
    o += wolke(560, 66, .8, "#FFFFFF", .8) + wolke(890, 130, .65, "#FFFFFF", .7)
    # kahle Bäume und Schneehügel in der Ferne
    baum = "".join(linie(p, "#8C9DB8", w_) for p, w_ in (("M0 0C-2 -40 2 -70 0 -104", 11), ("M0 -52C-16 -64 -28 -78 -34 -100M0 -66C14 -78 30 -86 38 -112", 6), ("M-24 -76L-48 -82M22 -82L46 -84M0 -104L-14 -132M0 -104L12 -138M-34 -100L-38 -116M38 -112L52 -126M30 -96L30 -118", 3.2)))
    o += huegel(302, "#C9DBF0", 30, .9)
    o += c_def("c_bm", baum) + "".join(c_nimm("c_bm", a, b, c) for a, b, c in ((62, 308, .9), (130, 302, .6), (812, 312, .72), (900, 322, 1.05)))
    o += huegel(336, "#E8F1FB", 22, 2.6) + huegel(368, "#C7DCA0", 8, .3)
    # Boden im Schnitt
    o += pfad("M-10 372C160 362 320 380 500 370C680 362 820 378 970 368V560H-10Z", ERDE_H) + pfad("M-10 394C180 386 330 404 500 394C700 384 820 402 970 392V560H-10Z", ERDE) + pfad("M-10 494C180 480 360 512 560 496C740 482 860 506 970 492V560H-10Z", ERDE_D)
    o += koerner([ERDE_H, "#55301E", "#A9846A"], 46, 0, 950, 400, 532, 31, (3, 8))
    for x, y, a, b in ((88, 470, 20, 13), (830, 444, 16, 11), (900, 512, 24, 14), (560, 522, 12, 8)):
        st = ell(x, y, a, b, "#B7A598", -10); o += st + in_form(st, ell(x+6, y+8, a, b, "#8F7D74"))
    # Blätter hinter den Blüten
    G1, G2 = "#4E9A5E", "#35804C"
    for a in ((318, 376, 270, 176, -16), (326, 376, 372, 214, 26), (322, 376, 300, 132, 6), (396, 376, 346, 222, -10), (404, 376, 452, 190, 18), (246, 376, 206, 240, -10)): o += c_schmal(*a[:4], 9, a[4], G1, G2)
    for a in ((520, 374, 462, 196, -18), (524, 374, 570, 176, 16), (516, 374, 492, 232, -14), (622, 376, 580, 250, -10), (626, 376, 690, 192, 22), (630, 376, 660, 260, 10), (706, 374, 744, 244, 14), (170, 376, 128, 262, -12), (176, 376, 214, 280, 12)):
        o += c_schmal(*a[:4], 7, a[4], "#3F8F4C", "#2F753F", "#E4F2DC")
    # Blüten
    o += c_krokus(180, 380, .72, True, .8, -6) + c_krokus(712, 378, .8, True, .7, 7)
    o += c_schneegloeckchen(346, 378, 256, -1, 1.06) + c_schneegloeckchen(430, 378, 196, -1, 1.0) + c_schneegloeckchen(276, 380, 164, -1, .86)
    o += c_krokus(622, 378, 1.0, True, 1.15, 4) + c_krokus(516, 382, 1.1, False, 1.0, -3) + c_krokus(568, 386, .66, False, .45, 10) + c_krokus(664, 386, .6, True, .3, 12)
    # Schneereste, aus denen die Triebe brechen
    def schnee(x, y, b, h):
        d_ = f"M{x-b} {y+8}C{x-b+6} {y-h*.5:.0f} {x-b*.6:.0f} {y-h} {x-b*.3:.0f} {y-h*.7:.0f}C{x-b*.1:.0f} {y-h*1.35:.0f} {x+b*.4:.0f} {y-h*1.2:.0f} {x+b*.5:.0f} {y-h*.6:.0f}C{x+b*.8:.0f} {y-h*.8:.0f} {x+b} {y-h*.2:.0f} {x+b} {y+8}C{x+b*.5:.0f} {y+22} {x-b*.5:.0f} {y+20} {x-b} {y+8}Z"
        return pfad(d_, "#FFFFFF") + in_form(pfad(d_, "#000"), ell(x+b*.35, y+14, b*.9, h*.62, "#C9DCF2") + ell(x-b*.4, y-h*.7, b*.24, h*.16, "#FFFFFF"))
    o += schnee(92, 376, 88, 30) + schnee(280, 382, 62, 22) + schnee(440, 382, 52, 27) + schnee(590, 388, 44, 17) + schnee(770, 378, 92, 34) + schnee(918, 374, 66, 22) + schnee(362, 386, 34, 13)
    for x in (214, 450, 468, 748, 798): o += pfad(f"M{x-6} {360}Q{x-4} {340} {x+2} {330}Q{x+8} {344} {x+6} {360}Z", "#6CAF55") + linie(f"M{x+1} 358V336", "#9CD26E", 2)
    # Zwiebeln und Knollen unter den Pflanzen
    def stiel_(x, y0, y1): return linie(f"M{x} {y0}V{y1}", "#E8EDC8", 9) + linie(f"M{x+3} {y0}V{y1}", "#C6CF9A", 3)
    for x, y, s in ((346, 420, 1.05), (430, 428, .95), (276, 416, .8)): o += stiel_(x, 376, y+4) + c_zwiebel(x, y, s)
    for x, y, s in ((516, 438, 1.12), (622, 432, 1.02), (712, 424, .86), (174, 424, .8)): o += stiel_(x, 376, y+4) + c_knolle(x, y, s)
    o += c_knolle(568, 414, .55) + c_knolle(664, 408, .5)
    o += c_falter(646, 110, .95, 14)
    return o

# ================= 4 Bäume =================
def c_ast(x0, y0, cx, cy, x1, y1, w0, w1, f):
    """Ast als sich verjüngende Fläche entlang einer Kurve"""
    a, b = [], []
    for i in range(7):
        t = i/6; x = (1-t)**2*x0 + 2*(1-t)*t*cx + t*t*x1; y = (1-t)**2*y0 + 2*(1-t)*t*cy + t*t*y1
        dx = 2*(1-t)*(cx-x0) + 2*t*(x1-cx); dy = 2*(1-t)*(cy-y0) + 2*t*(y1-cy); n = math.hypot(dx, dy) or 1; w = (w0 + (w1-w0)*t)/2
        a.append(f"{x - dy/n*w:.0f} {y + dx/n*w:.0f}"); b.append(f"{x + dy/n*w:.0f} {y - dx/n*w:.0f}")
    return pfad("M" + "L".join(a + b[::-1]) + "Z", f) + kreis(round(x1), round(y1), round(w1/2, 1), f)

C_HAUPT = (  # Hauptäste aus dem einen Stamm: (Start, Kontrolle, Ende, Breite am Start, am Ende)
    (454,330, 390,262, 280,250, 44,16), (280,250, 214,242, 138,196, 16,6),
    (460,300, 420,170, 300,108, 38,12), (300,108, 250,84, 196,92, 12,5),
    (476,290, 462,180, 408,80, 36,7),
    (486,290, 498,180, 552,76, 36,7), (560,150, 620,120, 650,56, 16,6), (600,252, 660,200, 776,168, 18,6),
    (500,300, 540,170, 660,116, 40,16), (660,116, 712,92, 784,96, 16,6),
    (506,338, 570,276, 694,272, 48,20), (694,272, 768,270, 846,222, 20,7))

def c_zweige(saat=11):
    """Haupt- und Nebenäste, alle im Kronenoval"""
    z = random.Random(saat); alle = [tuple(a) for a in C_HAUPT]
    drin = lambda x, y: ((x-480)/374)**2 + ((y-176)/158)**2 < 1
    def punkt(a, t):
        x0, y0, cx, cy, x1, y1, w0, w1 = a
        return ((1-t)**2*x0 + 2*(1-t)*t*cx + t*t*x1, (1-t)**2*y0 + 2*(1-t)*t*cy + t*t*y1,
                math.atan2(2*(1-t)*(cy-y0) + 2*t*(y1-cy), 2*(1-t)*(cx-x0) + 2*t*(x1-cx)), w0 + (w1-w0)*t)
    def spross(a, ts, laenge, vz):
        neu = []
        for t in ts:
            x, y, r, w = punkt(a, t); r2 = r + vz*z.uniform(.6, 1.05); l = z.uniform(*laenge)
            while l > 12 and not drin(x + cos(r2)*l, y + sin(r2)*l): l *= .8
            ex, ey = x + cos(r2)*l, y + sin(r2)*l
            mx, my = x + cos(r2 - vz*.3)*l*.55, y + sin(r2 - vz*.3)*l*.55
            neu.append((round(x), round(y), round(mx), round(my), round(ex), round(ey), round(min(w*.66, 13), 1), 3.2)); vz = -vz
        return neu
    zwei = []
    for i, a in enumerate(C_HAUPT):
        zwei += spross(a, (.26, .46, .65, .82, .95), (52, 94), 1 if i % 2 else -1)
    drei = []
    for i, a in enumerate(zwei):
        if a[4] > 570: drei += spross(a, (.5, .85), (24, 44), 1 if i % 2 else -1)
    return alle, zwei, drei

def c_wellkante(x, hub=16, saat=0):
    """gewellte Fläche von der Linie bei x bis zum rechten Rand"""
    d = f"M{x} -20"
    for i in range(8):
        v = hub if (i + saat) % 2 else -hub; y = -20 + i*76
        d += f"C{x+v} {y+22} {x+v} {y+54} {x} {y+76}"
    return d + "H990V-20Z"

def c_meise():
    v = linie("M-6 18v10M6 18v10", "#4A5A78", 3.5) + pfad("M-18 6L-42 14L-40 4L-16 -4Z", "#3B6FC0")
    kp = pfad("M-20 2C-20 -16 -4 -20 4 -24C8 -36 30 -34 32 -18C34 4 20 22 0 20C-12 18 -20 12 -20 2Z", "#FFD93C"); v += kp + in_form(kp, pfad("M-30 -10C-6 -16 8 0 14 26H-30Z", "#7FA63C"))
    v += pfad("M-20 0C-6 -10 10 -4 14 8C2 14 -12 12 -20 0Z", "#3B74CC") + linie("M-12 3L6 7", "#FFFFFF", 2.4) + pfad("M5 -25C10 -36 28 -34 31 -20Z", "#2F6FD0") + pfad("M9 -22C16 -26 28 -24 31 -17C26 -10 14 -10 9 -14Z", "#FFFFFF") + linie("M8 -18H32M10 -15Q12 -4 24 -5", "#1E2A55", 2.6) + kreis(22, -19, 2.8, "#141020") + pfad("M31 -20L42 -24L33 -16Z", "#4A4238") + pfad("M31 -16L40 -12L31 -13Z", "#332E28")
    return v

def c_eichhorn():
    F, FD, FB = "#B4501F", "#8E3A14", "#F6DDBB"
    sq = pfad("M14 -6C58 4 84 -30 72 -66C62 -94 30 -92 30 -70C30 -58 44 -54 50 -60C58 -44 40 -28 12 -30Z", F) + pfad("M24 -4C58 2 80 -28 72 -66C68 -34 50 -14 20 -16Z", FD) + linie("M36 -76C50 -86 66 -74 66 -56", "#E07A38", 5)
    bauch = pfad("M-26 0C-32 -26 -24 -46 -8 -52C14 -52 26 -28 22 -6C20 4 -20 6 -26 0Z", F); sq += bauch + in_form(bauch, ell(-24, -20, 17, 30, FB) + ell(26, -8, 16, 34, FD))
    sq += ell(6, -10, 19, 16, FD) + ell(3, -13, 17, 14, F) + ell(-2, 2, 20, 6, FD) + ell(-22, 2, 12, 5, F)
    sq += pfad("M-34 -62C-40 -86 -16 -96 -2 -84C8 -74 6 -56 -8 -52C-20 -48 -30 -52 -34 -62Z", F) + pfad("M-14 -86L-10 -112L-2 -84Z", FD) + pfad("M-24 -86L-24 -110L-12 -88Z", F) + ell(-28, -62, 12, 8, FB, 20) + kreis(-22, -74, 4.4, "#1E1210") + kreis(-23.5, -75.5, 1.5, "#fff") + kreis(-39, -64, 3, "#4A231A")
    sq += ell(-34, -34, 9, 11, "#B9803E") + pfad("M-44 -40C-42 -50 -26 -50 -24 -40Z", "#7A4A22") + linie("M-34 -48V-54", "#7A4A22", 3) + linie("M-12 -36Q-20 -28 -32 -30M-8 -30Q-16 -20 -28 -26", F, 7)
    return sq

def c_hase():
    HB, HD = "#A98A72", "#8A6D58"
    hs = ell(12, 4, 58, 8, "#8FA3CC", 0, 'opacity=".5"') + kreis(-34, -18, 12, "#FFFFFF")
    hs += pfad("M-30 0C-42 -32 -10 -56 20 -48C38 -42 46 -26 46 -10L44 0Z", HB) + pfad("M-30 0C-10 -14 30 -16 46 -8L44 0Z", HD) + ell(-8, -16, 24, 19, HD) + ell(-11, -19, 21, 16, HB) + ell(2, -1, 26, 6, HD)
    hs += pfad("M38 -54C22 -80 18 -108 28 -112C40 -112 48 -84 50 -58Z", HD) + pfad("M46 -56C40 -86 44 -112 54 -110C64 -104 62 -78 58 -54Z", HB) + pfad("M50 -62C47 -82 49 -100 54 -102C58 -96 56 -78 55 -62Z", "#E8B9A8") + pfad("M28 -112C32 -114 36 -110 38 -104L30 -104ZM54 -110C60 -108 62 -102 62 -98L54 -102Z", "#3A2A22")
    hs += pfad("M32 -48C36 -68 68 -66 76 -46C80 -34 72 -26 60 -26C44 -26 30 -34 32 -48Z", HB) + ell(68, -36, 11, 8, "#EFE3D6") + ell(77, -41, 4, 3, "#7A4A40") + kreis(57, -48, 4.4, "#1E1412") + kreis(55.5, -49.5, 1.5, "#fff") + linie("M70 -34l16 -3M70 -32l15 5", "#FFFFFF", 1.6) + pfad("M38 -18C44 -22 56 -20 54 0H42Z", HB) + ell(52, 0, 10, 4, HB)
    return hs

@bild("baeume", (170, 0, 620, 540))
def c_baeume():
    G1, G2, G3 = 340, 480, 612   # Grenzen Frühling | Sommer | Herbst | Winter
    z = random.Random(5)
    # Himmel in vier Streifen mit weichen, gewellten Übergängen
    o = rect(0, 0, B, H, "#CDEBC4")
    for x, f, s in ((G1, "#9AD2EE", 0), (G2, "#FBCB7E", 1), (G3, "#AFC0E6", 0)):
        o += pfad(c_wellkante(x-22, 18, s), f, 'opacity=".35"') + pfad(c_wellkante(x-8, 18, s), f, 'opacity=".55"') + pfad(c_wellkante(x+8, 18, s), f)
    o += schein(480, 200, 440, "#FFFBE4", .8)
    o += wolke(64, 56, .7, "#FFFFFF", .95) + wolke(72, 250, .55, "#FFFFFF", .8) + wolke(906, 66, .7, "#E9EEFA", .95)
    # Ferne Hügel und Boden
    def boden(y, farben, hub):
        h = huegel(y, "#000", hub, 1.4)
        inhalt = rect(0, 0, B, H, farben[0]) + "".join(pfad(c_wellkante(x-8, 26, s), f, 'opacity=".55"') + pfad(c_wellkante(x+8, 26, s), f) for x, f, s in zip((G1, G2, G3), farben[1:], (1, 0, 1)))
        return in_form(h, inhalt)
    o += boden(394, ("#A9D97C", "#86C26A", "#E7A64C", "#E4ECFA"), 18)
    o += boden(446, ("#86C85A", "#5BA846", "#C87A2E", "#FFFFFF"), 10)
    o += boden(508, ("#6DB448", "#468F38", "#AC5E22", "#DCE6F8"), 6)
    # Winterkrone: zarter Reif zeigt dieselbe Kronenform wie nebenan
    reif = "".join(kreis(x, y, r, "#000") for x, y, r in ((668, 72, 58), (736, 104, 66), (796, 160, 62), (812, 220, 44), (744, 196, 70), (676, 164, 76), (696, 250, 54), (762, 258, 40), (624, 76, 52)))
    o += f'<g opacity=".34">{reif.replace("#000", "#FFFFFF")}</g>'
    R, RD, RH = "#8A5330", "#683B22", "#AD754A"
    haupt, zwei, drei = c_zweige()
    ds = lambda l: "".join(f"M{a[0]} {a[1]}Q{a[2]} {a[3]} {a[4]} {a[5]}" for a in l)
    o += linie(ds(drei), R, 4.4) + linie(ds([a for a in zwei if a[4] > 300]), R, 7) + "".join(c_ast(*a, R) for a in haupt)
    # Schnee liegt oben auf den Winterästen
    schnee = ""
    for a in haupt + zwei + drei:
        x0, y0, cx, cy, x1, y1, w0, w1 = a
        if max(x0, x1) > G3 - 30:
            schnee += f'<path d="M{x0} {y0-w0*.42:.0f}Q{cx} {cy-(w0+w1)*.24-1:.0f} {x1} {y1-w1*.5-1:.0f}" stroke-width="{max(3.6, min(12, (w0+w1)*.34)):.1f}"/>'
    o += in_form(pfad(c_wellkante(G3-6, 14, 1), "#000"), f'<g fill="none" stroke="#FFFFFF" stroke-linecap="round">{schnee}</g>')
    # Stamm mit Wurzelansatz
    stamm = "M430 462C414 474 390 478 362 496C392 490 410 494 428 488C422 500 410 508 404 520C432 506 446 500 462 498C468 508 468 516 478 524C486 510 490 502 500 498C516 500 534 510 560 516C548 502 538 496 532 488C552 488 572 494 598 494C576 478 558 476 534 464C516 430 514 380 520 330C524 300 536 282 556 262L508 236L480 256L450 232L406 262C428 284 440 306 442 336C446 384 446 432 430 462Z"
    s_ = pfad(stamm, R); o += s_ + in_form(s_, pfad("M492 230C500 320 480 400 500 540H620V230Z", RD) + linie("M456 330C462 372 458 420 448 456M470 290Q478 330 474 372M466 400C468 440 462 466 450 484M446 290Q456 306 458 318", RH, 5.5) + linie("M502 320C500 372 504 420 520 462M486 420Q492 456 486 488M490 262Q492 292 486 318M514 290Q506 310 506 340", "#4E2B16", 4.5))
    o += ell(478, 372, 13, 20, "#4A2814") + ell(478, 374, 7, 13, "#2A1509")
    # Laub: Büschel, je nach Lage Frühling, Sommer oder Herbst
    TON = (("#5DA840", "#8ECB4E", "#C2E870"), ("#1F6B46", "#35965C", "#6CC277"), ("#B23C1C", "#E9701F", "#FDB437"))
    zeit = lambda x: 0 if x < G1 else 1 if x < G2 else 2
    buesche = [(x, y, r) for x, y, r in (
        (140, 190, 46), (170, 136, 52), (224, 92, 54), (290, 62, 56), (362, 48, 56), (440, 40, 56), (518, 42, 56), (590, 56, 52),
        (164, 232, 40), (222, 188, 60), (284, 134, 66), (356, 108, 66), (436, 98, 64), (522, 102, 66), (590, 122, 56),
        (230, 252, 46), (292, 222, 62), (362, 180, 66), (434, 160, 58), (522, 166, 62), (586, 192, 62),
        (342, 256, 48), (398, 222, 46), (562, 252, 50), (604, 262, 36), (480, 130, 50), (480, 204, 40))]
    buesche = [(x, y+16, r) for x, y, r in buesche]
    o += "".join(kreis(x+7, y+9, r, TON[zeit(x)][0]) for x, y, r in buesche)
    o += "".join(kreis(x, y, r-6, TON[zeit(x)][1]) for x, y, r in buesche)
    for k, form_ in (("c_lf", "M0 0C5 -10 18 -10 26 0C18 10 5 10 0 0Z"),):
        o += f'<defs><path id="{k}" d="{form_}"/></defs>'
    bl = {}
    for x, y, r in buesche:
        for j in range(5):
            t = z.random()*2*pi; q = .4 + z.random()*.75; px, py = x + cos(t)*r*q, y + sin(t)*r*q
            li = -(px-x) - (py-y); stufe = 2 if li > r*.35 else (0 if li < -r*.35 else 1)
            ton = zeit(px + z.randint(-26, 26))   # an den Grenzen mischen sich die Blätter
            if stufe == 1: stufe = 2 if j % 3 == 0 else 0
            bl.setdefault(TON[ton][stufe], []).append(c_nimm("c_lf", round(px-10), round(py), 1, z.randint(-60, 140)))
    o += "".join(f'<g fill="{f}">{"".join(t)}</g>' for f, t in bl.items())
    # Äste schauen an der Gabelung durchs Laub
    for a, anteil in ((haupt[2], .6), (haupt[4], .55), (haupt[5], .55), (haupt[6], .6)):
        x0, y0, cx, cy, x1, y1, w0, w1 = a
        mx, my = x0 + (cx-x0)*anteil, y0 + (cy-y0)*anteil; u = 1-anteil
        ex, ey = u*u*x0 + 2*u*anteil*cx + anteil**2*x1, u*u*y0 + 2*u*anteil*cy + anteil**2*y1
        o += c_ast(x0, y0, round(mx), round(my), round(ex), round(ey), w0, 3, R) + linie(f"M{x0} {y0-8}Q{mx:.0f} {my-4:.0f} {ex:.0f} {ey:.0f}", RH, 4)
    # die beiden unteren Hauptäste liegen frei: ein Stamm, Äste in jede Jahreszeit
    o += "".join(c_ast(*haupt[i], R) for i in (0, 1, 10, 11)) + linie("M694 264Q766 260 842 219", RH, 6)
    # Gabelung aus einem Guss: Stamm geht ohne Naht in die Äste über
    gabel = pfad("M436 404C440 350 426 306 388 284C354 264 318 254 278 250C278 244 280 239 284 236C332 234 388 244 426 268C430 240 414 206 396 180C432 204 452 234 459 262C464 236 458 206 450 180C472 206 484 232 485 258C490 226 504 200 522 176C518 208 514 240 517 268C552 252 622 246 698 254L698 274C640 272 584 284 560 312C540 336 530 366 528 404Z", R)
    o += gabel + in_form(gabel, pfad("M500 410C504 360 506 320 520 290C560 268 620 262 700 266V300C620 290 580 330 560 410Z", RD) + pfad("M508 180C494 220 494 250 498 290L530 270V170Z", RD)) + linie("M452 390C456 340 440 300 400 276C370 260 330 248 290 243M462 330C464 300 452 250 424 212M480 330Q476 290 484 262", RH, 5) + ell(478, 372, 13, 20, "#4A2814") + ell(478, 374, 7, 13, "#2A1509")
    o += linie("M600 270Q626 244 632 214M700 270Q722 298 756 308M760 258Q776 232 772 208M250 248Q232 226 236 204", R, 7)
    o += linie("M580 270Q640 254 694 262Q768 260 844 216", "#FFFFFF", 7)
    # Frühling: Apfelblüten
    o += c_def("c_bl", "".join(kreis(round(8*cos(i*1.2566), 1), round(8*sin(i*1.2566), 1), 6.8, "#FFFFFF") for i in range(5)) + kreis(0, 0, 4.8, "#FFC93F"))
    o += c_def("c_br", "".join(kreis(round(8*cos(i*1.2566), 1), round(8*sin(i*1.2566), 1), 6.8, "#FFC3D8") for i in range(5)) + kreis(0, 0, 4.8, "#F2A32E"))
    o += "".join(c_nimm("c_br" if i % 3 == 1 else "c_bl", x, y, s, i*23) for i, (x, y, s) in enumerate((
        (150, 172, .9), (196, 124, 1.1), (246, 74, .95), (302, 40, .8), (214, 214, 1.0), (258, 152, 1.2), (318, 94, 1.0), (170, 226, .8), (280, 244, 1.0), (306, 184, 1.15), (240, 262, .85), (320, 140, .8), (232, 118, .7), (282, 104, .75), (312, 232, .9), (188, 176, .7))))
    # Sommer: Äpfel
    o += c_def("c_ap", pfad("M0 -8C-6 -14 -15 -9 -14 2C-13 12 -5 16 0 13C5 16 13 12 14 2C15 -9 6 -14 0 -8Z", ROT) + ell(-6, -3, 3.5, 4.5, "#FFB09A", 30) + linie("M0 -8Q0 -15 4 -17", "#5F3522", 2.6))
    o += "".join(c_nimm("c_ap", x, y, s, w) for x, y, s, w in ((362, 86, 1.0, -10), (420, 130, 1.15, 8), (388, 196, 1.1, -4), (452, 64, .85, 12), (344, 152, .9, 6), (448, 198, .95, -8), (400, 260, 1.0, 10), (464, 118, .8, 0)))
    # Fallendes: Blütenblätter, Herbstblätter, Schneeflocken
    o += "".join(ell(x, y, 6, 3.6, "#FFC3D8", w) for x, y, w in ((110, 250, 30), (138, 312, -20), (232, 326, 50), (96, 140, -40), (190, 366, 10), (292, 300, 70), (60, 356, -10)))
    o += "".join(blatt(x, y, 23, 9, w, f, f2) for x, y, w, f, f2 in ((552, 318, 30, ORANGE, ORANGE_D), (604, 356, 130, "#D9512F", "#B23A22"), (648, 298, -20, GELB, GELB_D), (536, 382, 70, GELB, GELB_D), (628, 402, 160, "#D9512F", "#B23A22"), (656, 122, 40, ORANGE, ORANGE_D), (650, 222, 110, GELB, GELB_D)))
    for i in range(40):
        x, y = z.randint(G3+20, 950), z.randint(14, 420); o += kreis(x, y, z.choice((2.5, 3.5, 4.5)), "#FFFFFF")
    # Boden: Blumen, Gras, Laub, Schneewehen
    for x, y in ((26, 476), (70, 430), (112, 510), (168, 458), (214, 432), (252, 496), (304, 462), (44, 524), (330, 516), (130, 414)):
        o += linie(f"M{x} {y+14}V{y}", "#3F8A34", 3) + c_nimm("c_br" if x % 4 == 0 else "c_bl", x, y, .8)
    o += "".join(gras(x, y, s, "#3E8A36") for x, y, s in ((92, 470, .6), (282, 436, .5), (356, 478, .8), (410, 440, .5), (380, 530, .9), (446, 516, .6), (192, 532, .8)))
    for i in range(36):
        x, y = z.randint(500, G3-4), z.randint(436, 530); o += blatt(x, y, z.randint(18, 27), 8, z.randint(0, 360), *z.choice(((ORANGE, ORANGE_D), ("#D9512F", "#B23A22"), (GELB, GELB_D))))
    o += "".join(pfad(f"M{x-52} {y}C{x-30} {y-22} {x+10} {y-26} {x+52} {y}Z", "#FFFFFF") + ell(x+14, y, 36, 3, "#C9D6F0") for x, y in ((676, 420), (870, 440), (920, 506)))
    o += tanne(900, 420, .55, "#6C93B5", "#547A9E") + g(pfad("M0 -170L30 -112L12 -120L0 -108L-14 -120L-30 -112Z", "#FFFFFF"), 900, 420, .55)
    o += ell(480, 510, 150, 15, "#20301A", 0, 'opacity=".22"')
    # Tiere: Meise, Schmetterling, Eichhörnchen, Hase
    o += linie("M224 264Q276 254 330 262", R, 8) + c_nimm("c_bl", 224, 252, .8) + c_nimm("c_br", 336, 266, .8)
    o += g(c_meise(), 278, 228, 1.25) + "".join(g(ell(0, 8, 5, 4, "#2F4A3A", -20) + linie("M4 8V-12Q10 -10 12 -4", "#2F4A3A", 2.6), x, y) for x, y in ((338, 208), (354, 188)))
    fl = pfad("M0 -2C8 -26 30 -34 36 -24C40 -10 22 2 0 2Z", "#F58A2C") + pfad("M0 2C20 0 32 12 24 22C14 28 4 16 0 2Z", "#F9BC3C") + kreis(24, -20, 4, "#FFFFFF") + linie("M36 -24C40 -10 22 2 2 2", "#3A2418", 3)
    o += g(fl + f'<g transform="scale(-1 1)">{fl}</g>' + ell(0, 0, 4, 17, "#3A2418") + linie("M-1 -15Q-6 -26 -12 -28M1 -15Q6 -26 12 -28", "#3A2418", 2.4), 376, 374, 1.25, -16)
    o += g(c_eichhorn(), 548, 496, .98)
    o += g(c_hase(), 658, 490, 1.0)
    return o

# ================= 5 Wiese =================
def c_stiel(d, w=9, f="#3F8F3F", h="#8CCB5A", haare=None):
    return linie(d, f, w) + linie(d, h, max(2, w*.25), 'transform="translate(-2 0)"') + (linie(d, h, w + 5, 'stroke-dasharray="1 9" opacity=".8"') if haare else "")

def c_mohn(x, y, s=1, w=0):
    """Klatschmohn von schräg unten: vier knittrige Blütenblätter, dunkle Mitte"""
    def blatt_(d, f, adern, fl): 
        p = pfad(d, f)
        return p + in_form(p, adern + fl)
    hinten = "M-6 14C-70 -6 -96 -62 -66 -94C-50 -112 -30 -96 -14 -106C6 -118 34 -112 50 -100C84 -96 98 -52 72 -20C54 2 24 16 -6 14Z"
    o = blatt_(hinten, "#D8382A", "".join(linie(f"M0 0Q{a*.6:.0f} {b*.7:.0f} {a} {b}", "#B92A22", 3) for a, b in ((-64, -84), (-34, -100), (0, -108), (36, -102), (68, -70), (-76, -46), (78, -38))), ell(0, -4, 34, 26, "#2A1420"))
    links = "M0 26C-48 40 -112 18 -116 -26C-118 -52 -98 -54 -92 -68C-70 -74 -40 -56 -22 -34C-8 -16 2 4 0 26Z"
    rechts = "M0 26C40 42 104 30 118 -12C126 -38 108 -46 108 -62C86 -76 52 -64 32 -42C14 -22 2 2 0 26Z"
    o += blatt_(links, "#EC4A32", "".join(linie(f"M0 26Q{a*.55:.0f} {b*.4:.0f} {a} {b}", "#C83426", 3) for a, b in ((-104, -34), (-90, -58), (-62, -58), (-112, -6))), ell(-10, 8, 24, 17, "#3A1822", 30) + ell(-82, -46, 30, 10, "#FF7A58", -30))
    o += blatt_(rechts, "#E2402E", "".join(linie(f"M0 26Q{a*.55:.0f} {b*.4:.0f} {a} {b}", "#BC2D22", 3) for a, b in ((104, -30), (92, -58), (60, -60), (112, -2))), ell(12, 8, 24, 17, "#3A1822", -30))
    # Mitte mit Narbenscheibe und Staubblättern
    o += "".join(linie(f"M0 -4Q{a*.6} {b-14} {a} {b}", "#2A1420", 2.4) + ell(a, b, 4, 5.5, "#3B2440", a) for a, b in ((-32, -14), (-25, -28), (-14, -36), (0, -40), (14, -37), (26, -28), (33, -13), (-20, -12), (20, -11)))
    o += ell(0, -6, 17, 19, "#7E8F3E") + ell(0, -21, 19, 7, "#3B2A3A") + linie("M-14 -21H14M0 -26V-16M-10 -25L10 -17M10 -25L-10 -17", "#8C7A9C", 2)
    vorn = "M-70 12C-62 46 -28 66 6 64C40 62 66 40 72 14C52 26 40 12 24 22C10 6 -12 8 -24 20C-40 8 -52 24 -70 12Z"
    o += blatt_(vorn, "#F4573A", "".join(linie(f"M0 66Q{a*.5:.0f} 44 {a} {b}", "#D63C2A", 3) for a, b in ((-58, 20), (-30, 24), (0, 20), (32, 24), (60, 20))), ell(30, 60, 46, 20, "#C9342A") + ell(-36, 26, 18, 6, "#FF9674", 24))
    return g(o, x, y, s, w)

def c_margerite(x, y, s=1, w=0, flach=.62):
    """Margerite: viele schmale weiße Zungenblüten, gewölbte gelbe Mitte"""
    o = pfad("M-22 4C-20 30 -8 40 0 40C8 40 20 30 22 4Z", "#4E9A45")
    hinten, vorn = "", ""
    for i in range(22):
        t = i*2*pi/22 + .1; L = 92 + (i*7 % 4)*5; ex, ey = cos(t)*L, sin(t)*L*flach
        win = math.degrees(math.atan2(ey, ex)); l = math.hypot(ex, ey)
        p = c_nimm("c_mp1" if sin(t + .7) < .45 else "c_mp2", w=round(win), s=round(l/100, 2))
        if sin(t) < 0: hinten += p
        else: vorn += p
    o += hinten + vorn
    m = ell(0, -4, 34, 34*flach + 5, "#F7B21E")
    o += m + in_form(m, ell(10, 6, 36, 20, "#E08F12") + ell(-10, -14, 18, 9, "#FFD95A"))
    for rest, f in ((True, "#C97A0C"), (False, "#FFE27A")):
        o += linie("".join(f"M{5.6*i**.5*cos(i*2.4):.0f} {-5 + 5.6*i**.5*sin(i*2.4)*flach:.0f}h0" for i in range(1, 34) if bool(i % 3) == rest), f, 4.4)
    return g(o, x, y, s, w)

def c_kornblume(x, y, s=1, w=0):
    """Kornblume: trichterförmige, gezackte Randblüten über schuppigem Körbchen"""
    def troete(f, f2, l): return pfad(f"M0 0C-3 {-l*.4:.0f} -15 {-l*.62:.0f} -20 {-l:.0f}L-10 {-l*.86:.0f}L-6 {-l*1.1:.0f}L0 {-l*.88:.0f}L7 {-l*1.12:.0f}L11 {-l*.86:.0f}L21 {-l*.98:.0f}C15 {-l*.62:.0f} 3 {-l*.4:.0f} 0 0Z", f) + pfad(f"M0 0C1 {-l*.4:.0f} 2 {-l*.6:.0f} 0 {-l*.88:.0f}L7 {-l*1.12:.0f}L11 {-l*.86:.0f}L21 {-l*.98:.0f}C15 {-l*.62:.0f} 3 {-l*.4:.0f} 0 0Z", f2)
    o = "".join(g(troete("#3B62D0", "#2C4BAE", 62), 0, 0, 1, a) for a in (-96, -62, -24, 14, 52, 90))
    o += "".join(g(troete("#5A86EE", "#4470DA", 56 + (a % 5)*2), 0, 6, 1, a) for a in (-112, -78, -42, -6, 34, 72, 108))
    o += "".join(linie(f"M{a*.3:.0f} 0Q{a*.7:.0f} -22 {a} {b}", "#7A3FA0", 3.4) + kreis(a, b, 4, "#9C55C0") for a, b in ((-16, -42), (-4, -50), (10, -46), (20, -34), (-22, -28)))
    kb = pfad("M-18 -2C-22 16 -14 34 0 40C14 34 22 16 18 -2C8 6 -8 6 -18 -2Z", "#6E9A52")
    o += kb + in_form(kb, "".join(pfad(f"M{a-8} {b}Q{a} {b-13} {a+8} {b}Q{a} {b+5} {a-8} {b}Z", "#8DB86A" if a < 2 else "#557F42") + linie(f"M{a-6} {b-4}L{a} {b-10}L{a+6} {b-4}", "#4A4A2A", 1.8) for a, b in ((-9, 12), (9, 12), (0, 23), (-13, 25), (13, 25), (-6, 35), (6, 35))))
    return g(o, x, y, s, w)

def c_pfauenauge(x, y, s=1, w=0):
    """Tagpfauenauge: rotbraune Flügel, dunkler gewellter Saum, vier Augenflecken"""
    ROTB, DUNK = "#C4462A", "#3B2420"
    vo = "M4 -18C30 -70 78 -112 132 -122C160 -126 176 -114 174 -100C160 -94 164 -84 172 -76C158 -66 160 -54 164 -42C146 -36 144 -24 138 -14C106 0 52 2 6 0Z"
    hi = "M6 -2C50 -6 104 2 122 30C130 46 118 54 122 66C108 70 112 84 100 90C90 92 92 104 80 104C62 108 32 90 18 66C8 48 2 22 6 -2Z"
    # Hinterflügel
    h_ = pfad(hi, "#5A342A")
    h_ += in_form(h_, pfad("M2 0C46 -2 94 6 108 30C112 58 90 86 66 90C36 88 12 56 2 0Z", "#AE3A26") + ell(14, 30, 30, 44, "#5A342A", -20) + kreis(76, 36, 27, "#D9C7A8") + kreis(76, 36, 22, "#231A28") + ell(72, 32, 13, 12, "#3D6FC4") + kreis(68, 27, 5, "#9FD0FF") + kreis(82, 42, 3.5, "#6FA8E8") + kreis(77, 26, 2.2, "#FFFFFF")
                  + "".join(linie(f"M4 4Q{a*.5:.0f} {b*.4:.0f} {a} {b}", "#7A2E1E", 2, 'opacity=".7"') for a, b in ((40, 100), (70, 96), (108, 74), (20, 80))))
    v_ = pfad(vo, ROTB)
    v_ += in_form(v_, pfad("M4 -18C30 -70 78 -112 132 -122C160 -126 176 -114 174 -100C150 -108 120 -106 92 -90C60 -72 30 -40 4 -4Z", "#8E2E1E") + ell(10, -8, 34, 26, "#4A2620", -30)
        + pfad("M176 -100C160 -94 164 -84 172 -76C158 -66 160 -54 164 -42C146 -36 144 -24 138 -14L150 0H200V-120Z", DUNK) + linie("M160 -112L170 -96M166 -70L158 -44", DUNK, 22)
        + "".join(pfad(f"M{a} {b}l20 -10l8 17l-20 9z", "#1F1520") for a, b in ((44, -68), (74, -90))) + pfad("M64 -80l12 -7l7 16l-13 6z", "#F7C542")
        + ell(130, -88, 31, 28, "#231A28") + pfad("M106 -82C108 -106 130 -122 154 -108C138 -108 122 -98 120 -80Z", "#F7D154") + ell(136, -84, 17, 16, "#7A4C9C") + ell(132, -90, 9, 8, "#5C9BE8") + "".join(kreis(a, b, r, "#FFFFFF") for a, b, r in ((150, -92, 3.6), (152, -78, 2.8), (144, -66, 3), (128, -94, 2.2))) + ell(128, -52, 14, 9, "#F4C255", -30)
        + "".join(linie(f"M6 -10Q{a*.5:.0f} {b*.75:.0f} {a} {b}", "#7A2416", 2, 'opacity=".65"') for a, b in ((110, -112), (156, -70), (130, -30), (90, -10))))
    seite = h_ + v_ + linie("M6 -18C30 -68 78 -110 132 -120", "#6B4A3A", 5)
    k = c_def("c_pf", seite) + c_nimm("c_pf") + '<g transform="scale(-1 1)"><use href="#c_pf"/>' + pfad(vo + hi, "#2A0E20", 'opacity=".16"') + "</g>"
    k += ell(0, 24, 8, 36, "#2E1E1A") + ell(0, -8, 10, 18, "#4A3028") + kreis(0, -30, 11, "#2E1E1A") + kreis(-7, -33, 4, "#120C10") + kreis(7, -33, 4, "#120C10") + kreis(-8, -34, 1.3, "#fff") + kreis(6, -34, 1.3, "#fff")
    k += linie("M-4 -39C-14 -68 -30 -84 -48 -94M4 -39C14 -68 30 -84 48 -94", "#2E1E1A", 3) + ell(-50, -96, 8, 4.5, "#2E1E1A", 34) + ell(50, -96, 8, 4.5, "#2E1E1A", -34) + kreis(-54, -98, 2.4, "#F4C255") + kreis(54, -98, 2.4, "#F4C255")
    k += "".join(linie(f"M-7 {a}Q0 {a+4} 7 {a}", "#8A6A50", 1.8) for a in (16, 26, 36, 46))
    return g(k, x, y, s, w)

def c_huepfer(x, y, s=1, w=0):
    """Grashüpfer in Seitenansicht, Kopf nach links: kurze Fühler, lange Sprungbeine mit hohem Knie"""
    G, GD, GH = "#8CC63F", "#5E9A2E", "#C6E66E"
    o = linie("M22 4L60 -40L78 22L92 26", "#4E7F2A", 7) + linie("M-30 10L-42 34L-54 40M-4 12L-6 36L4 46", "#4E7F2A", 6)
    leib = pfad("M-22 -14C10 -22 60 -12 86 6C62 20 16 22 -22 12Z", GD)
    o += leib + in_form(leib, "".join(linie(f"M{a} -20Q{a+9} 0 {a} 22", "#4A7C26", 2.6) for a in (14, 30, 46, 60)) + ell(30, 20, 60, 9, "#D9D560"))
    fl = pfad("M-18 -18C20 -26 70 -14 104 8C70 6 20 0 -18 -6Z", "#A57A3E"); o += fl + in_form(fl, linie("M-14 -13C24 -16 62 -8 96 6", "#D4AA66", 2.4))
    o += pfad("M-44 -22C-30 -28 -14 -24 -10 -16L-14 12C-24 18 -40 14 -46 8Z", G) + linie("M-42 -18C-32 -22 -20 -20 -14 -15", GH, 3)
    kopf = pfad("M-42 -22C-56 -28 -72 -18 -74 -2C-76 14 -70 24 -62 24C-52 24 -44 16 -42 6Z", G); o += kopf + in_form(kopf, ell(-46, 16, 20, 16, GD)) + ell(-60, -8, 8, 10, "#3A2A18", 16) + kreis(-62, -12, 2.6, "#fff") + linie("M-72 10q6 4 10 1", "#3F6A1E", 2.4) + linie("M-70 16l-3 10M-64 20l0 9", GD, 3)
    o += linie("M-62 -22Q-84 -54 -104 -58M-56 -23Q-60 -56 -76 -72", "#6B5A28", 3)
    schenkel = pfad("M4 6C8 -12 30 -36 56 -62C64 -68 72 -64 68 -54C56 -30 40 -2 26 12C18 18 6 16 4 6Z", G)
    o += schenkel + in_form(schenkel, pfad("M10 14C30 -2 50 -30 74 -60V20Z", GD) + "".join(linie(f"M{a} {b}l9 3", GH, 2.4) for a, b in ((18, -8), (26, -18), (34, -28), (42, -37))))
    o += linie("M64 -60L40 22L22 30", GD, 7) + "".join(linie(f"M{a} {b}l7 1", "#3F6A1E", 2) for a, b in ((58, -40), (53, -24), (48, -8))) + linie("M-34 12L-52 30L-66 30M-12 14L-20 36L-32 44", GD, 6)
    return g(o, x, y, s, w)

@bild("wiese", (210, 0, 540, 540))
def c_wiese():
    d, v = verlauf([(0, "#3F92DC", 1), (.65, "#9DD4F2", 1), (1, "#E9F6D8", 1)]); o = d + rect(0, 0, B, H, v) + schein(490, 260, 360, "#FFFCE0", .85)
    o += schein(840, 60, 170, "#FFF4A8", 1) + kreis(840, 60, 34, "#FFE369")
    for i_, f_ in (("c_mp1", "#FFFFFF"), ("c_mp2", "#E7ECF6")):
        o += c_def(i_, pfad("M12 -5C40 -13 84 -15 100 -6Q105 0 100 6C84 15 40 13 12 5Z", f_) + linie("M26 1H84", "#CBD6EA", 1.8))
    o += wolke(130, 110, 1.35, "#FFFFFF", .95) + wolke(700, 72, .7, "#FFFFFF", .9) + wolke(905, 196, .9, "#FFFFFF", .8) + wolke(330, 40, .5, "#FFFFFF", .7)
    o += huegel(430, "#A9D86E", 24, 1.2) + huegel(470, "#7DBE4E", 18, 3.4)
    z = random.Random(9)
    # fernes Gras und Tupfenblüten
    def halme(n, y0, y1, h0, h1, farben, x0=-10, x1=970):
        t = {f: "" for f in farben}
        for i in range(n):
            x, y, h, b = z.randint(x0, x1), z.randint(y0, y1), z.randint(h0, h1), z.randint(-34, 34); f = farben[i % len(farben)]
            t[f] += f"M{x-6} {y}Q{x+b*.2:.0f} {y-h*.6:.0f} {x+b} {y-h}Q{x+b*.35+5:.0f} {y-h*.5:.0f} {x+6} {y}Z"
        return "".join(pfad(p, f) for f, p in t.items())
    o += halme(52, 440, 500, 40, 100, ("#86C25A", "#6DAE4A"))
    o += "".join(kreis(x, y, r, f) + kreis(x, y, 2, "#FFF3A8") for x, y, r, f in ((z.randint(10, 950), z.randint(380, 440), z.randint(4, 7), ("#FFFFFF", "#FF7A5C", "#6E8FF0", "#FFD94A")[i % 4]) for i in range(30)))
    # Stängel der großen Blumen
    o += c_stiel("M236 560C246 450 214 340 262 212", 12, haare=True) + c_stiel("M180 560C170 480 136 420 118 364", 8, haare=True) + c_stiel("M478 560C486 500 470 430 482 326", 13) + c_stiel("M744 560C726 440 766 300 722 170", 10) + c_stiel("M744 410C780 370 800 340 848 316", 7) + c_stiel("M860 560C870 470 850 400 884 300", 8) + c_stiel("M60 560C74 440 40 320 82 232", 8)
    # Laubblätter
    o += "".join(blatt(x, y, l, l*.11, w, "#4E9E45", "#35803A") for x, y, l, w in ((238, 470, 90, -154), (232, 420, 80, -28), (478, 476, 100, -38), (478, 440, 82, -146), (742, 476, 90, -140), (750, 340, 66, -44), (862, 440, 70, -30)))
    o += c_def("c_fm", c_mohn(0, 0)) + c_def("c_fk", c_kornblume(0, 0)) + c_def("c_fg", c_margerite(0, 0, 1, 0, .6))
    o += c_nimm("c_fm", 264, 190, 1.22, -8) + c_nimm("c_fk", 722, 160, 1.3, 10) + c_nimm("c_fk", 848, 308, .8, 34) + c_nimm("c_fm", 890, 292, .7, 16) + c_nimm("c_fg", 78, 224, .9, -16) + c_nimm("c_fg", 892, 448, .72, 14)
    # Mohnknospe
    kn = ell(116, 352, 20, 30, "#6E9E48", -18); o += kn + in_form(kn, ell(130, 362, 20, 34, "#4E7F35", -18)) + linie("M108 326Q114 350 124 382", "#35682A", 3) + pfad("M100 326Q104 310 118 322Q112 326 108 332Z", "#E2402E")
    o += c_margerite(482, 338, 1.34, 0, .52)
    o += c_pfauenauge(482, 218, .98, -5)
    o += schatten(482, 326, 40, 9, "#8A5A0C", .25)
    # Grashalm mit Grashüpfer
    o += linie("M560 560C580 470 600 396 700 330", "#4E8F35", 11) + linie("M557 556C576 470 598 394 698 327", "#9CD260", 3.5) + linie("M596 452C640 420 668 420 704 436", "#4E8F35", 6)
    o += c_huepfer(648, 344, 1.18, -30)
    # Gräser mit Ähren
    for x0, x1, y1, bend in ((150, 190, 300, -20), (330, 344, 340, 16), (384, 356, 392, -12), (800, 790, 236, 24), (920, 944, 180, -16), (26, 10, 340, 18)):
        o += linie(f"M{x0} 560Q{x0+bend} {(560+y1)//2} {x1} {y1}", "#B9C85A", 4.5)
        o += "".join(ell(x1 + (6 if i % 2 else -6), y1 + i*9, 4.5, 10, "#E8D46A" if i % 2 else "#C9B244", 28 if i % 2 else -28) for i in range(7))
    o += halme(40, 540, 560, 70, 150, ("#4E9A38", "#3B8432", "#64AE40"))
    o += halme(26, 556, 572, 60, 190, ("#2E6E2E", "#3B8432"), 0, 220) + halme(20, 556, 572, 60, 170, ("#2E6E2E", "#3B8432"), 760, 960)
    o += c_nimm("c_fg", 330, 504, .66, -10) + c_nimm("c_fk", 596, 500, .66, -14) + c_nimm("c_fm", 402, 520, .5, 10)
    o += c_marienkaefer(240, 384, .9, -80)
    return o

# ================= 6 Wald =================
def c_stamm(x, b, y0, y1, f, fd, fh=None, saat=1, rinde=True):
    """Baumstamm mit Wurzelanlauf von y0 (oben) bis y1 (Boden)"""
    d = f"M{x-b*.46:.0f} {y0}C{x-b*.5:.0f} {(y0+y1)/2:.0f} {x-b*.46:.0f} {y1-60} {x-b*.6:.0f} {y1-18}Q{x-b*.72:.0f} {y1} {x-b:.0f} {y1+8}Q{x-b*.4:.0f} {y1+2} {x-b*.2:.0f} {y1+10}Q{x} {y1-4} {x+b*.22:.0f} {y1+10}Q{x+b*.5:.0f} {y1} {x+b:.0f} {y1+8}Q{x+b*.7:.0f} {y1-2} {x+b*.58:.0f} {y1-22}C{x+b*.44:.0f} {y1-70} {x+b*.48:.0f} {(y0+y1)/2:.0f} {x+b*.44:.0f} {y0}Z"
    z = random.Random(saat); innen = rect(x+b*.08, y0, b, y1-y0+20, fd)
    if rinde:
        furchen = hell = ""
        for i in range(int((y1-y0)/b*4)+6):
            a, c, l = x + z.uniform(-.44, .4)*b, z.randint(y0, y1-20), z.randint(24, 70)
            furchen += f"M{a:.0f} {c}q{z.randint(-7, 7)} {l//2} {z.randint(-3, 3)} {l}"
            if i % 2 and fh: hell += f"M{x-z.uniform(.12, .42)*b:.0f} {c}q{z.randint(-4, 4)} {l//3} 0 {l*2//3}"
        innen += linie(furchen, "#1E120C", max(2.5, b*.045), 'opacity=".55"') + (linie(hell, fh, max(2, b*.035), 'opacity=".8"') if fh else "")
    return pfad(d, f) + in_form(pfad(d, f), innen)

def c_farn(x, y, s, w, f, f2):
    """Farnwedel: gebogene Mittelrippe mit Fiedern, Ansatz bei (x, y), w = Richtung"""
    fiedern = ["", ""]
    for i in range(1, 12):
        t = i/12.5; px = 150*t; py = -70*sin(t*pi*.6) + 34*t*t; l = 42*(1 - t*.82)
        for vz in (-1, 1):
            fiedern[0 if vz < 0 else 1] += f"M{px-5:.0f} {py:.0f}Q{px+l*.1:.0f} {py+vz*l*.85:.0f} {px+l*.62:.0f} {py+vz*l*.95:.0f}Q{px+l*.55:.0f} {py+vz*l*.3:.0f} {px+9:.0f} {py:.0f}Z"
    o = pfad(fiedern[0], f) + pfad(fiedern[1], f2) + linie("M0 0Q70 -74 150 -30", f2, 4.5)
    return f'<g transform="translate({x} {y}) scale({s} {abs(s)}) rotate({w})">{o}</g>'

def c_fliegenpilz(x, y, s=1, w=0):
    st = "M-20 0C-24 -20 -14 -40 -13 -76H13C14 -40 24 -20 20 0C12 10 -12 10 -20 0Z"
    o = pfad(st, "#FFF6E4") + in_form(pfad(st, "#000"), rect(3, -90, 40, 110, "#E4D3B4")) + pfad("M-15 -60C-6 -52 8 -52 15 -60L20 -44C8 -36 -8 -36 -21 -44Z", "#FFFBF0") + pfad("M2 -54C8 -54 12 -56 15 -60L20 -44C14 -40 8 -38 2 -38Z", "#E9DCC2")
    o += ell(0, -74, 56, 13, "#E9D6B0") + linie("M-44 -74L-14 -69M44 -74L14 -69M-26 -68L-10 -66M26 -68L10 -66", "#C9B28A", 1.8)
    hut = "M-66 -76C-64 -122 -32 -146 0 -146C32 -146 64 -122 66 -76C44 -68 -44 -68 -66 -76Z"
    o += pfad(hut, ROT) + in_form(pfad(hut, "#000"), ell(46, -74, 52, 80, ROT_D) + ell(-30, -122, 18, 9, "#FF8A6E", -36)) + "".join(ell(a, b, r, r*.7, f, t) for a, b, r, f, t in ((-40, -100, 10, "#FFFDF4", -36), (-10, -130, 9, "#FFFDF4", -8), (-4, -100, 12, "#FFFDF4", 0), (28, -122, 8, "#F3E4D4", 30), (40, -94, 10, "#F3E4D4", 40), (16, -82, 6, "#F3E4D4", 10), (-30, -80, 6, "#FFFDF4", -14), (-52, -82, 4.5, "#FFFDF4", -40)))
    return g(o, x, y, s, w)

def c_specht(x, y, s=1):
    """Buntspecht (Männchen) klammert am Stamm links von ihm; Schnabel nach links"""
    SW, SW2, W_ = "#1E1C26", "#34313F", "#FFFBF2"
    # Stützschwanz an die Rinde
    o = pfad("M14 62C10 96 -10 130 -34 148L-26 122L-44 130C-30 108 -20 84 -18 56Z", SW) + linie("M0 98L-24 134", SW2, 4) + "".join(linie(f"M{a} {b}l9 6", W_, 3.5) for a, b in ((6, 96), (-2, 108), (-10, 120)))
    # Bauch mit rotem Unterschwanz
    leib = pfad("M-24 -44C-40 -20 -40 20 -30 48C-22 72 -6 84 10 82C34 68 44 32 40 -4C36 -36 22 -56 4 -62Z", "#F1E3CC")
    o += leib + in_form(leib, ell(-36, 4, 14, 60, "#FFF6E4") + pfad("M-40 46C-16 40 4 48 20 80L-40 110Z", "#E0432F"))
    # Flügel und Rücken
    fl = pfad("M-2 -50C30 -54 50 -18 48 22C46 54 34 82 12 112C8 82 -4 60 -10 34C-16 4 -16 -30 -2 -50Z", SW)
    o += fl + in_form(fl, ell(14, -20, 13, 31, W_, -20) + "".join(linie(f"M{a} {b}l{c} {d_}", W_, 5.5) for a, b, c, d_ in ((8, 34, 12, -4), (26, 28, 12, -5), (10, 52, 12, -4), (28, 46, 12, -6), (14, 70, 11, -5), (30, 64, 10, -6), (16, 87, 10, -6))) + linie("M40 -30C52 6 48 50 26 90", SW2, 8))
    # Kopf
    kopf = pfad("M-36 -68C-36 -96 -10 -108 10 -98C26 -90 28 -64 16 -50C2 -40 -24 -44 -36 -68Z", W_); o += kopf
    o += in_form(kopf, pfad("M-42 -86C-30 -104 0 -116 24 -92L20 -80C2 -92 -18 -92 -34 -80Z", SW) + pfad("M8 -100C28 -94 32 -76 26 -66L10 -76Z", "#E0432F") + linie("M-36 -66C-20 -60 -4 -60 8 -66C16 -70 22 -66 24 -58M8 -66C6 -56 -2 -48 -12 -42", SW, 7) + linie("M24 -84C20 -70 22 -60 26 -50", SW, 10))
    o += kreis(-18, -77, 5.5, "#2A1210") + f'<circle cx="-18" cy="-77" r="7" fill="none" stroke="#8A3A2A" stroke-width="2"/>' + kreis(-19.5, -79, 1.7, "#fff")
    o += pfad("M-34 -76L-78 -66L-33 -62Z", "#4A4654") + pfad("M-34 -69L-78 -66L-33 -62Z", "#2C2934")
    # Füße: je zwei Zehen nach oben, zwei nach unten
    fuss = lambda a, b: linie(f"M{a+18} {b+2}L{a} {b}M{a} {b}q-10 -4 -15 -16M{a} {b}q-2 -8 -2 -18M{a} {b}q-10 6 -15 16M{a} {b}q-1 9 -1 18", "#6B5A55", 5)
    return g(o + fuss(-36, -18) + fuss(-34, 44), x, y, s)

def c_reh(x, y, s=1):
    """Reh: Körper von der Seite, Kopf schaut zum Betrachter; (x, y) = zwischen den Hufen"""
    R, RD, RH, C_ = "#B5713F", "#8E522C", "#CF9260", "#F6E2C2"
    bein = lambda d_, f: linie(d_, f, 11)
    o = bein("M-30 -62L-36 -32L-32 0", RD) + bein("M66 -66L78 -38L72 0", RD)
    o += linie("M-32 -4V3M72 -4V3", "#2E201A", 11)
    leib = pfad("M-66 -96C-62 -126 -20 -122 12 -118C44 -124 82 -122 94 -98C104 -76 94 -58 74 -54C50 -48 30 -58 6 -56C-16 -52 -42 -48 -58 -62C-66 -72 -68 -84 -66 -96Z", R)
    o += leib + in_form(leib, ell(20, -40, 100, 26, RD) + ell(96, -96, 17, 22, C_) + ell(-20, -116, 46, 9, RH))
    o += bein("M-48 -68L-52 -34L-50 0", R) + bein("M80 -68L96 -40L90 0", R) + linie("M-50 -4V3M90 -4V3", "#3A2A20", 11)
    hals = pfad("M-66 -100C-74 -126 -76 -150 -70 -166L-38 -162C-36 -136 -26 -118 -10 -108C-24 -84 -52 -74 -66 -100Z", R); o += hals + in_form(hals, pfad("M-48 -170C-44 -130 -30 -110 -6 -104L-30 -74C-44 -100 -46 -140 -54 -170Z", RD) + ell(-66, -140, 7, 20, C_, -6))
    # Ohren und Kopf
    ohr = lambda v: g(pfad("M0 0C-22 -8 -34 -30 -30 -50C-10 -46 8 -26 10 -4Z", R) + pfad("M-2 -7C-15 -13 -24 -28 -23 -40C-11 -36 1 -22 3 -9Z", "#EBC9A4") + linie("M-30 -50q8 1 12 6", "#3A2A20", 5), -54 + (-20 if v > 0 else 20), -186, 1, 0)
    o += f'<g transform="translate(-74 -184)">{ohr(1).replace("translate(-74 -186)", "translate(0 0)")}</g>'
    o += f'<g transform="translate(-34 -184) scale(-1 1)">{ohr(1).replace("translate(-74 -186)", "translate(0 0)")}</g>'
    kopf = pfad("M-80 -184C-76 -206 -32 -206 -28 -184C-26 -166 -40 -152 -44 -138C-48 -128 -60 -128 -64 -138C-68 -152 -82 -166 -80 -184Z", R)
    o += kopf + in_form(kopf, pfad("M-50 -210C-44 -190 -44 -160 -52 -130H-20V-210Z", RD) + ell(-54, -140, 13, 12, C_) + ell(-54, -196, 10, 5, RH))
    o += ell(-69, -172, 4.6, 6.2, "#1E120E", 12) + ell(-39, -172, 4.6, 6.2, "#1E120E", -12) + kreis(-70.5, -174.5, 1.7, "#fff") + kreis(-40.5, -174.5, 1.7, "#fff") + pfad("M-62 -143C-58 -148 -50 -148 -46 -143C-48 -136 -52 -133 -54 -133C-56 -133 -60 -136 -62 -143Z", "#241612") + linie("M-54 -133v4q-3 3 -6 2M-54 -129q3 3 6 2", "#5A3A28", 2)
    return g(o, x, y, s)

def c_fuchskopf(x, y, s=1):
    F, FD, W_, DK = "#F07A26", "#C95A14", "#FFF6E6", "#3A2018"
    def ohr(v): return pfad(f"M{v*18} -44L{v*56} -96C{v*66} -74 {v*66} -44 {v*54} -20Z", F if v < 0 else FD) + pfad(f"M{v*44} -79L{v*56} -96C{v*61} -84 {v*63} -74 {v*62} -66Z", DK) + pfad(f"M{v*30} -44L{v*52} -76C{v*56} -60 {v*56} -46 {v*50} -32Z", "#FBE0C4")
    o = ohr(-1) + ohr(1)
    kopf = "M0 -56C28 -56 52 -40 58 -12L76 8L52 12C44 28 22 40 10 48C4 52 -4 52 -10 48C-22 40 -44 28 -52 12L-76 8L-58 -12C-52 -40 -28 -56 0 -56Z"
    o += pfad(kopf, F) + in_form(pfad(kopf, "#000"), rect(2, -70, 90, 130, FD) + pfad("M-80 4C-52 -6 -30 2 -14 16C-6 6 -4 -2 0 -6C4 -2 6 6 14 16C30 2 52 -6 80 4V60H-80Z", W_) + pfad("M2 16C8 8 10 12 14 16C30 2 52 -6 80 4V60H2Z", "#EADBC4") + pfad("M-4 -56C-2 -30 -2 -6 0 6C2 -6 2 -30 4 -56Z", "#FA9A4A"))
    o += "".join(ell(a, -10, 6, 7.5, "#2A140C", t) + kreis(a-2, -13, 2.4, "#fff") + linie(f"M{a-10*t//18} -22q{6*t//18} -5 {14*t//18} -2", DK, 3) for a, t in ((-22, 18), (22, -18)))
    o += pfad("M-11 31C-7 26 7 26 11 31C8 40 3 43 0 43C-3 43 -8 40 -11 31Z", DK) + ell(-4, 31, 3.5, 2, "#8A6A60") + linie("M0 43v4M0 47q-6 4 -10 1M0 47q6 4 10 1", DK, 2.2) + "".join(kreis(a, b, 1.6, "#C9A88A") for a, b in ((-24, 24), (-18, 29), (24, 24), (18, 29)))
    return g(o, x, y, s)

@bild("wald", (222, 0, 540, 540))
def c_wald():
    d, v = verlauf([(0, "#123F33", 1), (.6, "#2A6E4C", 1), (1, "#1D5B4B", 1)]); o = d + rect(0, 0, B, H, v)
    o += schein(505, 240, 400, "#F6F7A8", 1) + schein(505, 260, 200, "#FFFDE0", .9)
    z = random.Random(14)
    # ferne Stämme im Dunst
    for x, b, f in ((336, 16, "#8DBF7A"), (392, 11, "#A9D088"), (430, 20, "#9AC880"), (560, 13, "#A9D088"), (606, 24, "#86B975"), (650, 12, "#8DBF7A"), (300, 24, "#5E9C66"), (690, 30, "#5E9C66"), (190, 22, "#438255"), (780, 20, "#438255")):
        o += pfad(f"M{x-b/2:.0f} 0H{x+b/2:.0f}L{x+b*.62:.0f} 372Q{x+b:.0f} 384 {x+b*1.2:.0f} 390H{x-b*1.2:.0f}Q{x-b:.0f} 384 {x-b*.62:.0f} 372Z", f)
    o += huegel(378, "#8CC56A", 14, .5) + huegel(404, "#5FA453", 12, 2.2)
    for x, y, s, w in ((344, 388, .62, -130), (366, 388, .66, -50), (640, 386, .6, -124), (664, 388, .7, -40), (300, 400, .8, -100)):
        o += c_farn(x, y, s, w, "#6FB355", "#589E48")
    # Lichtbahnen
    d, v = verlauf([(0, "#FFF8B0", .6), (1, "#FFF8B0", 0)]); o += d + "".join(g(pfad(f"M0 0H{b}L{b*2.1:.0f} 520H{b*.5:.0f}Z", v), x, -20, 1, -27) for x, b in ((340, 36), (428, 60), (542, 26), (600, 48)))
    o += c_reh(538, 414, .92)
    for x, y, s, w in ((462, 436, .8, -122), (486, 440, .7, -68), (584, 432, .85, -112), (600, 436, .8, -46), (420, 430, .7, -76)):
        o += c_farn(x, y, s, w, "#57A046", "#3F8A3C")
    # Schwebeteilchen
    o += "".join(kreis(z.randint(300, 700), z.randint(40, 340), z.choice((1.6, 2.2, 3)), "#FFFBC0") for _ in range(30))
    # Waldboden vorn
    o += pfad("M-10 436C140 414 280 446 420 436C560 428 700 448 970 420V560H-10Z", "#2F6A3A") + pfad("M-10 486C160 464 340 500 520 486C700 472 840 494 970 476V560H-10Z", "#1F4A30")
    o += koerner(["#8A5A30", "#B06A28", "#4F8A3F", "#6FA83F"], 40, 0, 950, 448, 532, 4, (3, 9))
    # dunkle Stämme vorn
    o += c_stamm(58, 92, -10, 470, "#3A2A20", "#24190F", None, 7) + c_stamm(912, 84, -10, 452, "#3A2A20", "#24190F", None, 9)
    o += c_stamm(262, 108, -10, 478, "#7A5236", "#553420", "#A8774F", 3) + c_stamm(728, 130, -10, 440, "#6E4A32", "#4C2F1E", "#99704A", 5)
    # Moos
    for d_, f in (("M208 476Q224 430 244 452Q262 426 282 450Q300 440 306 470Q258 490 208 476Z", "#6FA83F"), ("M706 446Q730 408 750 430Q776 404 800 434Q822 424 830 448Q770 468 706 446Z", "#6FA83F"), ("M20 468Q36 436 56 450Q74 432 96 464Q60 484 20 468Z", "#4F7F34")):
        o += pfad(d_, f) + in_form(pfad(d_, f), rect(0, 458, B, 60, "#4C7F2F", 0, 'opacity=".75"'))
    o += "".join(kreis(x, y, r, "#8CC04E") for x, y, r in ((228, 456, 5), (246, 450, 6), (268, 448, 4), (284, 458, 5), (726, 434, 5), (748, 428, 6), (780, 424, 5), (798, 440, 4), (222, 270, 4), (216, 284, 6), (224, 298, 4)))
    # Ast am rechten Stamm mit Zapfen und Blattwerk oben
    def laub(x, y, n, rx, ry, saat, f, f2):
        r = random.Random(saat); a = b = ""
        for i in range(n):
            px, py = x + r.uniform(-1, 1)*rx, y + r.uniform(-1, 1)*ry; t = r.uniform(0, 6.28); l = r.randint(26, 40); c, s_ = cos(t)*l, sin(t)*l
            p = f"M{px:.0f} {py:.0f}q{c*.5-s_*.45:.0f} {s_*.5+c*.45:.0f} {c:.0f} {s_:.0f}q{-c*.5+s_*.45:.0f} {-s_*.5-c*.45:.0f} {-c:.0f} {-s_:.0f}Z"
            if i % 3: a += p
            else: b += p
        return pfad(a, f) + pfad(b, f2)
    o += pfad("M-10 -10H390C340 30 300 24 250 52C190 40 130 90 80 74C50 110 20 96 -10 120Z", "#0E3128") + pfad("M970 -10H620C660 30 710 20 750 58C800 44 860 90 900 78C920 110 950 100 970 126Z", "#0E3128")
    o += laub(100, 56, 56, 130, 46, 1, "#14463A", "#1F6248") + laub(280, 22, 30, 90, 26, 2, "#1C5941", "#2C7A50") + laub(860, 54, 52, 110, 50, 3, "#14463A", "#1F6248") + laub(690, 16, 28, 80, 24, 4, "#1C5941", "#2C7A50")
    # Specht am linken Stamm
    o += c_specht(344, 208, 1.06)
    o += "".join(pfad(f"M{x} {y}l12 -4l-4 9z", "#E9B77C") for x, y in ((276, 122), (262, 146), (300, 100), (270, 182), (296, 210)))
    o += linie("M264 130l-14 -8M262 140l-18 2", "#FFE9B8", 3.5)
    o0 = o; o = ""
    # Fuchsbau unter dem rechten Stamm
    bau = "M652 512C650 440 690 400 746 398C806 398 846 446 844 512Z"
    o += pfad("M630 516C636 430 684 384 748 382C816 384 868 438 870 516Z", "#5A3A24") + pfad(bau, "#1A0F0A")
    o += linie("M640 466C660 420 690 396 726 388M856 470C842 424 812 394 774 386M700 392C692 408 694 420 686 432M800 394C812 408 808 424 820 436", "#7A5236", 9)
    o += c_fuchskopf(748, 462, .9)
    o += "".join(ell(x, 506, 22, 13, "#F07A26") + ell(x, 510, 16, 9, "#4A2818") + linie(f"M{x-7} 506v10M{x+1} 507v11M{x+9} 506v10", "#2A160C", 2) for x in (714, 782))
    o += pfad("M630 516Q700 500 748 514Q810 498 872 516V560H630Z", "#1F4A30") + "".join(gras(x, y, s, "#3F7F38") for x, y, s in ((640, 524, .8), (862, 522, .9), (690, 540, .6)))
    o = o0 + g(o, -36)
    # Pilze und Farne ganz vorn
    o += c_farn(40, 552, 1.5, -66, "#2E7A40", "#236434") + c_farn(30, 556, 1.3, -18, "#3D8A45", "#2E7239") + c_farn(150, 560, 1.0, -96, "#236434", "#1A5030") + c_farn(950, 560, 1.15, -112, "#2E7A40", "#236434") + c_farn(962, 560, 1.0, -150, "#3D8A45", "#2E7239")
    o += schatten(440, 522, 80, 12, "#0A1C12", .45) + c_fliegenpilz(424, 520, 1.12, -4) + c_fliegenpilz(494, 524, .64, 12)
    o += "".join(gras(x, y, s, "#3F7F38") for x, y, s in ((372, 530, .7), (528, 530, .6), (220, 536, .9), (596, 540, .7)))
    return o

# ================= 7 Landwirtschaft =================
def c_traktor(x, y, s=1):
    """Roter Traktor, Seitenansicht nach links; (x, y) = Boden unter der Mitte"""
    o = ell(10, 2, 120, 9, "#3A2A10", 0, 'opacity=".3"')
    o += rect(-58, -156, 9, 74, "#4A4652", 3) + rect(-62, -164, 17, 12, "#2E2B36", 3) + kreis(-60, -184, 11, "#FFFFFF", 'opacity=".7"') + kreis(-76, -204, 15, "#FFFFFF", 'opacity=".5"')
    # Kabine
    o += pfad("M0 -80L12 -168H88L98 -80Z", "#BFE4F6") + pfad("M58 -168H88L98 -80H70Z", "#94C8E6") + linie("M22 -90L34 -158", "#FFFFFF", 7, 'opacity=".8"') + linie("M2 -80L13 -167H88L98 -80M48 -166V-80", ROT_D, 8) + rect(2, -182, 100, 18, ROT, 7) + rect(2, -171, 100, 7, ROT_D, 3)
    # Fahrer
    o += kreis(62, -130, 16, HAUT[2][0]) + pfad("M46 -134C44 -152 74 -156 80 -138L42 -134Z", "#2F5FB0") + kreis(54, -130, 2.6, "#221a22") + pfad("M46 -112C52 -120 74 -120 80 -106L82 -82H46Z", "#F9BC3C")
    haube = pfad("M-108 -92C-108 -100 -100 -104 -92 -104L2 -96V-44H-108Z", ROT); o += haube + in_form(haube, rect(-110, -66, 120, 30, ROT_D) + linie("M-104 -96L0 -89", ROT_H, 5)) + rect(-112, -84, 9, 34, "#3A3642", 3) + "".join(linie(f"M{a} -84V-60", "#8A2A20", 3.5) for a in (-86, -74, -62, -50)) + kreis(-104, -90, 5, "#FFE9A0")
    o += pfad("M-10 -82C10 -88 26 -92 36 -92V-42H-10Z", ROT_D) + pfad("M20 -72C30 -112 100 -118 122 -68L108 -60C92 -92 46 -92 36 -62Z", ROT)
    def rad(a, b, r):
        w = kreis(a, b, r, "#2E2A34") + "".join(g(rect(r-6, -5, 11, 10, "#2E2A34", 2), a, b, 1, i*360/int(r*.34)) for i in range(int(r*.34))) + kreis(a, b, r*.78, "#3F3A47") + kreis(a, b, r*.56, "#F9BC3C") + in_form(kreis(a, b, r*.56, "#000"), kreis(a+r*.14, b+r*.18, r*.54, "#E29A1E")) + kreis(a, b, r*.2, "#8A8494")
        return w + "".join(kreis(a + r*.36*cos(i*1.047), b + r*.36*sin(i*1.047), r*.055, "#9A6A10") for i in range(6))
    o += rad(72, -54, 54) + rad(-74, -32, 32)
    return g(o, x, y, s)

def c_huhn(x, y, s=1):
    """Huhn (braun) in Seitenansicht nach links; (x, y) = Füße"""
    B1, B2, B3 = "#C9782F", "#A35A1E", "#E59A48"
    o = linie("M-6 -18L-8 0M14 -18L16 0", "#E9A21E", 5) + linie("M-20 2L-8 0L-2 5M4 2L16 0L22 5", "#E9A21E", 4)
    o += pfad("M24 -52C40 -82 56 -92 68 -88C62 -80 66 -76 72 -72C64 -68 66 -62 70 -56C58 -52 56 -40 38 -34Z", "#7A3E16") + linie("M32 -54Q48 -74 64 -82M38 -46Q52 -60 66 -66", "#B8682A", 3)
    k = "M-34 -68C-20 -70 -12 -56 4 -54C20 -56 36 -62 46 -52C50 -28 32 -10 6 -12C-22 -12 -40 -28 -40 -48C-44 -58 -42 -64 -34 -68Z"
    o += pfad(k, B1) + in_form(pfad(k, "#000"), ell(10, -8, 52, 20, B2) + ell(-24, -62, 14, 10, B3))
    o += pfad("M-10 -46C10 -52 32 -46 40 -34C24 -20 -2 -24 -10 -46Z", B2) + linie("M0 -40Q14 -30 32 -34M4 -46Q20 -42 34 -38", B3, 2.6)
    o += pfad("M-46 -68C-50 -90 -22 -96 -16 -74C-16 -62 -22 -52 -36 -52C-44 -56 -46 -62 -46 -68Z", B1)
    o += pfad("M-40 -84C-46 -96 -36 -100 -34 -92C-32 -102 -22 -100 -24 -90C-18 -96 -12 -90 -18 -82Z", ROT) + ell(-40, -58, 4.5, 8, ROT, 14) + pfad("M-45 -74L-60 -68L-45 -64Z", "#F9BC3C") + kreis(-36, -74, 3.4, "#1E1412") + kreis(-37, -75, 1.1, "#fff")
    return g(o, x, y, s)

def c_kuh(x, y, s=1):
    """Schwarzbunte Kuh: Körper von der Seite, Kopf zum Betrachter; (x, y) = Boden unter der Bauchmitte"""
    W_, WD, SW, SWL = "#FFF9EF", "#DDD3CC", "#2A2630", "#46414D"
    o = ell(16, 4, 196, 17, "#14301A", 0, 'opacity=".32"')
    def bein(d_, f, hx, hy): return pfad(d_, f) + pfad(f"M{hx-17} {hy-16}H{hx+17}L{hx+20} {hy}H{hx-20}Z", "#5A4A44") + linie(f"M{hx} {hy-10}V{hy-1}", "#2E2420", 3)
    # hintere Beine
    o += bein("M-84 -104L-54 -104L-52 -52L-55 -2H-83L-78 -56Z", WD, -69, 0) + bein("M82 -116L122 -124L116 -76L128 -52L122 -2H94L96 -52L84 -74Z", WD, 108, 0)
    # Schwanz
    o += linie("M160 -196C190 -184 182 -130 188 -86", W_, 11) + pfad("M182 -96C172 -70 178 -48 188 -40C200 -52 200 -74 194 -96Z", SW)
    # Euter
    o += "".join(linie(f"M{a} -82v24", "#E8928E", 12) for a in (40, 62, 84)) + ell(62, -90, 46, 25, "#F6B2AC") + ell(74, -84, 32, 19, "#E8928E") + ell(48, -100, 16, 8, "#FFCFC8", -16)
    # Rumpf
    r = "M-120 -188C-100 -214 -40 -206 20 -204C70 -202 110 -218 150 -208C172 -200 172 -168 164 -144C162 -108 140 -92 112 -96C80 -82 30 -80 -10 -88C-50 -90 -90 -84 -112 -106C-132 -130 -136 -166 -120 -188Z"
    fl = (pfad("M-96 -212C-60 -214 -26 -210 -12 -196C-6 -176 -30 -172 -28 -150C-30 -126 -60 -132 -74 -146C-90 -148 -102 -164 -92 -180C-106 -192 -108 -202 -96 -212Z", SW)
          + pfad("M36 -224C74 -218 122 -230 146 -214C140 -190 158 -176 146 -156C128 -140 106 -158 90 -140C70 -122 36 -130 40 -152C22 -160 26 -186 44 -190C50 -202 34 -208 36 -224Z", SW)
          + pfad("M172 -150C150 -146 136 -122 144 -96L180 -90Z", SW) + pfad("M-2 -108C16 -122 44 -110 36 -92C24 -78 -6 -82 -2 -108Z", SW))
    o += pfad(r, W_) + in_form(pfad(r, "#000"), fl + ell(20, -62, 190, 40, "#8A7A90", 0, 'opacity=".26"') + ell(190, -150, 44, 90, "#5A4A70", 0, 'opacity=".2"') + ell(70, -206, 46, 9, SWL) + linie("M-112 -190C-80 -208 -40 -200 10 -198", "#FFFFFF", 6))
    # vordere Beine
    o += bein("M-118 -138L-72 -120L-84 -76L-90 -46L-91 -2H-119L-116 -48Z", W_, -105, 0) + bein("M108 -140C140 -148 162 -130 158 -108L146 -70L158 -50L152 -2H122L126 -50L112 -74Z", W_, 137, 0)
    o += in_form(pfad("M108 -140C140 -148 162 -130 158 -108L146 -70H112Z", "#000"), pfad("M100 -160H170V-92C146 -86 128 -104 108 -100Z", SW))
    # Hals
    hals = "M-132 -190C-112 -214 -82 -210 -74 -196C-70 -168 -84 -128 -104 -112C-134 -104 -158 -130 -156 -160Z"; o += pfad(hals, W_) + in_form(pfad(hals, "#000"), ell(-86, -140, 30, 70, WD, 24))
    # Glocke
    o += linie("M-166 -130Q-134 -98 -98 -124", "#A5472F", 10) + pfad("M-146 -108L-124 -108L-118 -80H-152Z", "#F9BC3C") + pfad("M-134 -108H-124L-118 -80H-134Z", "#E29A1E") + ell(-135, -80, 17, 4, "#B87A14") + kreis(-135, -77, 5, "#8A5A10")
    # Kopf
    def ohr(v):
        e = pfad("M0 0C18 -26 52 -28 66 -12C54 12 20 18 0 12Z", SW) + pfad("M10 1C24 -14 44 -16 55 -10C44 3 24 8 10 6Z", "#F0A8A0") + pfad("M36 6H54L52 26L45 31L38 26Z", "#FFD21E") + rect(41, 13, 8, 3, "#8A6A00") + rect(41, 19, 8, 3, "#8A6A00")
        return f'<g transform="translate({-140 + v*46} -228) scale({v} 1) rotate(6)">{e}</g>'
    horn = lambda v: pfad(f"M{-140+v*22} -248C{-140+v*40} -256 {-140+v*48} -270 {-140+v*44} -284C{-140+v*34} -272 {-140+v*24} -268 {-140+v*10} -262Z", "#EAD9B0" if v < 0 else "#CDBA90")
    o += horn(-1) + horn(1) + ohr(-1) + ohr(1)
    k = "M-140 -262C-102 -262 -86 -240 -90 -210C-92 -188 -102 -172 -104 -156C-106 -130 -120 -118 -140 -118C-160 -118 -174 -130 -176 -156C-178 -172 -188 -188 -190 -210C-194 -240 -178 -262 -140 -262Z"
    o += pfad(k, W_) + in_form(pfad(k, "#000"), pfad("M-200 -270H-146C-150 -240 -144 -220 -150 -196C-160 -176 -184 -180 -200 -196Z", SW) + pfad("M-134 -270H-80V-184C-98 -172 -118 -182 -124 -200C-132 -220 -130 -246 -134 -270Z", SW) + ell(-96, -160, 22, 60, "#6A5A70", 0, 'opacity=".2"'))
    o += pfad("M-152 -262Q-146 -280 -140 -266Q-132 -278 -128 -262Z", W_)
    for a in (-164, -116):
        o += ell(a, -214, 11, 12, "#FFFFFF") + ell(a+1, -213, 7.5, 9, "#1E1620") + kreis(a-2, -217, 3, "#fff") + linie(f"M{a-11} -224Q{a} -232 {a+11} -224", "#1E1620", 3.4)
    m = "M-180 -152C-182 -176 -162 -182 -140 -182C-118 -182 -98 -176 -100 -152C-102 -128 -120 -118 -140 -118C-160 -118 -178 -128 -180 -152Z"
    o += pfad(m, "#F6B2AC") + in_form(pfad(m, "#000"), ell(-116, -130, 40, 30, "#E8928E") + ell(-156, -170, 14, 7, "#FFD0CA", -20))
    o += ell(-161, -152, 7, 10, "#8A3E48", -24) + ell(-119, -152, 7, 10, "#8A3E48", 24) + linie("M-160 -132Q-140 -122 -120 -132", "#A85560", 4)
    return g(o, x, y, s)

@bild("landwirtschaft", (188, 0, 540, 540))
def c_land():
    d, v = verlauf([(0, "#8FCBEA", 1), (.45, "#FFE7C0", 1), (1, "#FFF3D6", 1)]); o = d + rect(0, 0, B, H, v)
    o += schein(560, 190, 300, "#FFF0A8", 1) + kreis(560, 190, 58, "#FFDE7A") + kreis(548, 178, 40, "#FFE99E")
    o += wolke(120, 80, 1.0, "#FFFFFF", .9) + wolke(800, 66, .8, "#FFFFFF", .9) + wolke(470, 46, .5, "#FFFFFF", .7)
    o += "".join(linie(f"M{x-11} {y}q6 -8 11 0q5 -8 11 0", "#5A6A8A", 3) for x, y in ((650, 100), (688, 82), (706, 116)))
    o += huegel(236, "#B9CFA8", 26, 2.2)
    o += "".join(tanne(x, y, s, "#8FB89A", "#7CA88A") for x, y, s in ((20, 262, .45), (54, 258, .36), (610, 236, .3), (634, 234, .38), (930, 244, .42)))
    o += ell(150, 262, 300, 22, "#FFF8E4", 0, 'opacity=".6"') + ell(640, 254, 260, 18, "#FFF8E4", 0, 'opacity=".6"')
    o += huegel(268, "#A6CC6E", 12, .4)
    # Felder in Streifen, laufen auf den Horizont zu
    boden = pfad("M-10 268C200 250 420 280 640 264C780 254 880 262 970 256V560H-10Z", "#8FC255")
    streifen = ""
    farben = ("#F4C23E", "#7DB544", "#E8AE2C", "#96C85A", "#F4C23E", "#7DB544", "#E8AE2C", "#96C85A")
    for i, f in enumerate(farben):
        a, b = 180 + i*150, 330 + i*150
        streifen += pfad(f"M{500+i*34} 250L{500+(i+1)*34} 250L{b+260} 560L{a+110} 560Z", f) + linie(f"M{500+i*34+17} 252L{(a+b)//2+185} 556", "#B9862A" if f in ("#F4C23E", "#E8AE2C") else "#5E9434", 4, 'stroke-dasharray="3 13" opacity=".8"')
    o += boden + in_form(boden, streifen)
    # Scheune mit Silo
    silo = rect(392, 118, 66, 182, "#D9DEE4"); o += silo + in_form(silo, rect(430, 100, 40, 210, "#AEB8C4") + rect(400, 100, 9, 210, "#FFFFFF")) + "".join(rect(392, y, 66, 5, "#8E9AAA") for y in (146, 184, 222, 260)) + pfad("M392 120C392 76 458 76 458 120Z", "#C4CCD6") + pfad("M425 86C448 90 458 102 458 120H430Z", "#98A4B4") + rect(421, 74, 8, 14, "#8E9AAA", 3)
    wand = pfad("M188 300V188L216 142L290 110L364 142L392 188V300Z", "#D9432F"); o += wand + in_form(wand, rect(316, 90, 90, 220, "#B83523") + linie("".join(f"M{a} 108V300" for a in range(204, 392, 18)), "#A82E1E", 2.5, 'opacity=".55"'))
    o += linie("M176 196L208 138L290 100L372 138L404 196", "#6A4A56", 18) + linie("M180 188L212 135L290 100", "#8E6A74", 6) + linie("M188 204L216 148L290 116L364 148L392 204", "#FFF3DC", 6)
    o += rect(269, 138, 42, 40, "#FFF3DC", 5) + rect(275, 144, 30, 28, "#5A2A24", 2) + linie("M290 144V172M275 158H305", "#FFF3DC", 4) + pfad("M277 172Q290 156 303 172Z", "#F4C23E")
    o += rect(246, 208, 88, 92, "#FFF3DC", 4) + rect(253, 215, 36, 85, "#8E2A1E") + rect(292, 215, 36, 85, "#7C2418") + linie("M255 218L287 297M287 218L255 297M294 218L326 297M326 218L294 297", "#FFF3DC", 5)
    o += "".join(rect(a, 228, 26, 28, "#FFF3DC", 3) + rect(a+4, 232, 18, 20, "#8FCBEA") + linie(f"M{a+13} 232v20M{a+4} 242h18", "#FFF3DC", 2.5) for a in (204, 350))
    # Wetterhahn
    o += linie("M290 100V70", "#4A3A44", 4) + pfad("M278 70C276 60 286 62 290 64C292 54 302 52 304 60L310 62L303 65C302 74 292 74 286 72L274 78Z", "#4A3A44")
    # Bäume und Heuballen
    o += laubbaum(104, 306, .82, "#5E9E48", "#447E38", "#86C060") + laubbaum(46, 298, .55, "#6EAE52", "#518C40", "#96CC6C")
    def ballen(a, b, r): return ell(a+6, b+r, r*1.1, r*.2, "#4A3A10", 0, 'opacity=".25"') + kreis(a, b, r, "#E9B53A") + in_form(kreis(a, b, r, "#000"), kreis(a+r*.3, b+r*.3, r, "#C9921E")) + linie(f"M{a} {b}a{r*.12:.0f} {r*.12:.0f} 0 0 1 {r*.2:.0f} {r*.1:.0f}a{r*.32:.0f} {r*.32:.0f} 0 0 1 {-r*.5:.0f} {r*.1:.0f}a{r*.5:.0f} {r*.5:.0f} 0 0 1 {r*.6:.0f} {-r*.6:.0f}a{r*.7:.0f} {r*.7:.0f} 0 0 1 {r*.3:.0f} {r:.0f}", "#FFDD7A", 3)
    o += ballen(810, 302, 20) + ballen(912, 318, 30)
    o += c_traktor(668, 296, .72)
    # Weide vorn
    o += pfad("M-10 400C160 374 340 408 500 396C680 382 820 412 970 390V560H-10Z", "#6FAE46") + pfad("M-10 492C200 470 420 506 620 488C780 474 880 492 970 482V560H-10Z", "#579637")
    # Zaun
    def pfosten(x, y): return ell(x+6, y, 20, 5, "#1F4018", 0, 'opacity=".3"') + rect(x-11, y-112, 22, 112, HOLZ, 4) + rect(x+2, y-112, 9, 112, HOLZ_D, 3) + pfad(f"M{x-11} {y-110}L{x} {y-122}L{x+11} {y-110}Z", HOLZ_H)
    for y in (368, 408): o += rect(-10, y, 290, 17, "#D69A5E", 6) + rect(-10, y+11, 290, 6, HOLZ_D, 3) + rect(590, y+4, 380, 17, "#D69A5E", 6) + rect(590, y+15, 380, 6, HOLZ_D, 3)
    o += "".join(pfosten(x, y) for x, y in ((40, 456), (190, 448), (650, 452), (790, 458), (930, 450)))
    o += c_huhn(824, 373, 1.15)
    o += c_kuh(470, 508, 1.11)
    # Blumen, Gras, Küken
    o += "".join(gras(x, y, s, "#3F7F30") for x, y, s in ((60, 530, 1), (190, 510, .7), (690, 526, .9), (900, 540, 1.1), (330, 546, .6), (590, 548, .7)))
    o += "".join(linie(f"M{x} {y+14}V{y}", "#3F7F30", 3) + "".join(kreis(x+8*cos(i*1.257), y+8*sin(i*1.257), 6, "#FFFFFF") for i in range(5)) + kreis(x, y, 4.5, GELB) for x, y in ((110, 500), (242, 520), (740, 506), (830, 490), (866, 520)))
    return o

# ================= 8 Nutzpflanzen =================
def c_apfel(x, y, s=1, w=0, seite=1):
    d_ = "M0 -34C-20 -52 -62 -42 -62 4C-62 42 -36 66 -14 64C-7 63 -4 59 0 59C4 59 7 63 14 64C36 66 62 42 62 4C62 -42 20 -52 0 -34Z"
    a = pfad(d_, "#E8462F")
    a += in_form(a, ell(-34, 34, 42, 36, "#F7A93B", 30) + ell(-42, 40, 22, 18, "#FFD45A", 30) + ell(44, 14, 34, 66, "#B92E24", 8, 'opacity=".9"') + linie("M-8 -40Q-30 -10 -26 30M14 -38Q34 -6 26 36", "#FF8566", 3, 'opacity=".6"')
                 + "".join(kreis(p, q, 1.7, "#FFE08A") for p, q in ((-20, -20), (-40, 6), (-10, 8), (-30, -30), (12, -18), (-4, -26), (-46, -10))))
    a += ell(-32, -18, 11, 19, "#FFB39C", 34) + kreis(-42, 2, 4, "#FFD2C2")
    a += pfad("M-12 -36Q0 -28 12 -36Q0 -32 -12 -36Z", "#8E241C") + linie("M0 -33C0 -46 4 -56 10 -64", "#6B3F22", 7) + pfad("M-7 61l7 -5l7 5l-7 4z", "#6B3F22")
    return g(a, x, y, s, w)

def c_aehre(x0, y0, x, y, neig, s=1):
    """Weizenähre: Halm von (x0,y0) zum Ährenansatz (x,y), Ähre um neig Grad geneigt"""
    halm = linie(f"M{x0} {y0}Q{x0} {(y0+y)//2} {x} {y}", "#D9A030", 7.5) + linie(f"M{x0-2} {y0}Q{x0-2} {(y0+y)//2} {x-2} {y}", "#FFD873", 2.4)
    return halm + c_nimm("c_ae", x, y, s, neig)

def c_aehre_form():
    korn = lambda v, f, f2, h: pfad(f"M0 2C{v*26} -2 {v*30} -28 {v*20} -46C{v*4} -38 {-v*2} -16 0 2Z", f) + pfad(f"M0 2C{v*26} -2 {v*30} -28 {v*20} -46C{v*16} -30 {v*12} -10 0 2Z", f2) + linie(f"M{v*7} -12Q{v*9} -24 {v*15} -34", h, 2.6)
    gr = lambda v: linie(f"M{v*20} -46L{v*31} -80", "#D9A030", 2.4)
    o = linie("M0 4V-150", "#C98F22", 6)
    for i in range(6):
        y = -i*24; sc = 1 - i*.045
        o += g(gr(-1) + korn(-1, "#F6BE3F", "#E0992A", "#FFE08A"), -1, y - 4, sc) + g(gr(1) + korn(1, "#EFAE30", "#CF8722", "#FFD873"), 1, y - 14, sc)
    o += g(linie("M0 -40L-9 -78M0 -40L9 -80M0 -40V-86", "#D9A030", 2.4) + pfad("M0 4C-14 -8 -12 -32 0 -46C12 -32 14 -8 0 4Z", "#F6BE3F") + pfad("M0 4C14 -8 12 -32 0 -46Z", "#E0992A") + linie("M-5 -10Q-7 -22 -1 -32", "#FFE08A", 2.6), 0, -144, .86)
    return o

def c_fieder(x, y, s, w, f, f2, h):
    """Kartoffelblatt: gefiedert, Stiel ab (x, y)"""
    def bl(a, b, l, br, wi): return blatt(a, b, l, br, wi, f, f2) + g(linie(f"M2 0H{l*.8:.0f}M{l*.3:.0f} 0l10 -8M{l*.3:.0f} 0l10 8M{l*.55:.0f} 0l9 -7M{l*.55:.0f} 0l9 7", h, 1.8), a, b, 1, wi)
    o = linie("M0 0Q50 -12 112 -4", "#5B9440", 6)
    o += bl(32, -7, 52, 17, -72) + bl(32, -5, 50, 17, 58) + bl(72, -9, 54, 18, -60) + bl(72, -7, 52, 17, 48) + bl(50, -8, 22, 8, -108) + bl(108, -4, 66, 22, 2)
    return f'<g transform="translate({x} {y}) scale({s} {abs(s)}) rotate({w})">{o}</g>'

def c_kbluete(x, y, s=1):
    o = pfad("M" + "L".join(f"{(24 if i % 2 == 0 else 13)*cos(i*pi/5 - pi/2):.0f} {(24 if i % 2 == 0 else 13)*sin(i*pi/5 - pi/2):.0f}" for i in range(10)) + "Z", "#F4EEFF", 'stroke="#F4EEFF" stroke-width="7" stroke-linejoin="round"')
    o += linie("".join(f"M0 0L{18*cos(i*2*pi/5 - pi/2):.0f} {18*sin(i*2*pi/5 - pi/2):.0f}" for i in range(5)), "#B9A2DC", 3)
    return g(o + kreis(0, 0, 8, "#F9BC3C") + pfad("M-6 2L0 -13L6 2Z", "#FFD45A") + kreis(0, 2, 4, "#E29A1E"), x, y, s)

def c_kkaefer(x, y, s=1, w=0):
    """Kartoffelkäfer von oben, Kopf nach rechts: je Flügeldecke fünf schwarze Streifen"""
    SW = "#241A18"
    o = ell(2, 6, 32, 23, "#14300F", 0, 'opacity=".3"')
    o += "".join(linie(f"M{a} {v*14}l{b} {v*13}l{c} {v*4}", SW, 4) for v in (-1, 1) for a, b, c in ((-12, -10, -8), (4, 0, -4), (18, 8, 8)))
    k = pfad("M-32 0C-32 -18 -16 -25 0 -24C14 -23 20 -14 20 0C20 14 14 23 0 24C-16 25 -32 18 -32 0Z", "#FFDF6E")
    o += k + in_form(k, "".join(linie(f"M-34 {v*q*.35:.0f}C-24 {v*q} 4 {v*q*1.04:.0f} 22 {v*q*.55:.0f}", SW, 2.3) for v in (-1, 1) for q in (2.6, 7, 11.5, 16, 20.5)) + linie("M-34 0H22", "#7A4A10", 1.4))
    o += ell(-12, -12, 11, 3.5, "#FFF9D0", -8, 'opacity=".75"')
    hs = pfad("M18 -17C32 -18 40 -10 40 0C40 10 32 18 18 17C22 6 22 -6 18 -17Z", "#F08A22"); o += hs + "".join(ell(a, b, c, d_, SW) for a, b, c, d_ in ((29, 0, 2.2, 6), (27, -10, 2.4, 2.4), (27, 10, 2.4, 2.4), (34, -6, 1.8, 1.8), (34, 6, 1.8, 1.8)))
    o += ell(44, 0, 8, 10, "#E0761A") + kreis(46, -7, 2.8, SW) + kreis(46, 7, 2.8, SW) + linie("M49 -6q10 -4 13 -14M49 6q10 4 13 14", SW, 2.4)
    return g(o, x, y, s, w)

@bild("nutzpflanzen", (228, 0, 540, 540))
def c_nutz():
    d, v = verlauf([(0, "#F9C95A", 1), (.6, "#FFE7A8", 1), (1, "#FFF4D0", 1)]); o = d + rect(0, 0, B, H, v)
    o += schein(470, 200, 380, "#FFFDE6", 1) + kreis(470, 190, 120, "#FFF6C8", 'opacity=".75"')
    o += wolke(380, 62, .7, "#FFFDF0", .85) + wolke(70, 92, .55, "#FFFDF0", .75)
    o += "".join(linie(f"M{x-10} {y}q5 -7 10 0q5 -7 10 0", "#B9762A", 3) for x, y in ((556, 96), (590, 76), (612, 112)))
    o += huegel(330, "#F2C255", 26, .8) + huegel(366, "#E3A93C", 16, 2.6)
    # Obstbäume und Stoppelreihen in der Ferne
    o += "".join(laubbaum(x, y, s, "#B9B04A", "#989336", "#D4C864") for x, y, s in ((590, 346, .34), (636, 350, .28), (868, 352, .42), (924, 356, .3)))
    o += linie("".join(f"M{x} 372l{(x-480)//14} 14" for x in range(10, 960, 22)), "#C98A28", 3)
    # Boden
    o += pfad("M-10 396C160 384 300 402 480 392C660 384 820 398 970 388V560H-10Z", "#96603F") + pfad("M-10 418C180 408 330 428 490 414C660 404 820 426 970 412V560H-10Z", ERDE) + pfad("M-10 500C180 488 360 514 560 498C740 486 860 508 970 496V560H-10Z", ERDE_D)
    o += koerner([ERDE_H, "#55301E", "#A9846A"], 44, 0, 950, 420, 532, 17, (3, 8))
    # --- Weizen links ---
    o += c_def("c_ae", c_aehre_form())
    for x0, x1, y1, n in ((80, 34, 268, -22), (150, 120, 210, -12), (224, 244, 254, 14), (176, 186, 182, 3), (262, 300, 302, 30), (104, 70, 314, -30)):
        o += c_aehre(x0, 404, x1, y1, n, .82)
    for x0, x1, y1, n in ((112, 84, 190, -10), (196, 214, 150, 8), (140, 152, 270, -4), (236, 270, 208, 20)):
        o += c_aehre(x0, 410, x1, y1, n, 1.04)
    o += "".join(pfad(d_, f) for d_, f in (("M118 404C100 350 60 330 22 342C62 344 88 366 106 406Z", "#D9A030"), ("M196 406C214 340 260 316 310 330C262 332 228 360 208 408Z", "#E3AE3A"), ("M150 406C146 350 128 318 96 296C136 310 158 350 162 406Z", "#EFC04A"), ("M230 408C250 380 284 372 320 384C284 386 262 394 244 410Z", "#C98F22")))
    o += "".join(linie(f"M{x} 404q{a} 14 {a*2} 20", "#F0D9A0", 2.6) for x, a in ((90, -8), (120, 3), (150, -2), (180, 8), (210, -5), (240, 9)))
    # --- Apfelzweig von oben rechts ---
    R = "#7A4A28"
    o += c_ast(990, 6, 830, 50, 596, 112, 46, 9, R) + c_ast(880, 40, 830, 90, 812, 130, 18, 7, R) + c_ast(756, 66, 716, 100, 700, 138, 15, 6, R) + c_ast(690, 84, 650, 70, 622, 50, 10, 4, R)
    o += linie("M970 8Q830 44 606 106", "#A9704A", 7)
    hinten = ((964, 26, 90, 100), (900, 36, 84, 154), (850, 56, 80, 60), (780, 62, 86, -140), (744, 70, 70, -30), (700, 86, 82, 190), (640, 100, 72, 140), (600, 112, 64, 176), (622, 52, 62, -130), (690, 86, 66, -80), (930, 24, 80, 30), (660, 90, 70, 60))
    o += "".join(blatt(x, y, l, l*.3, w, "#5B9B40", "#437F30") + g(linie(f"M2 0H{l*.8:.0f}", "#A6D06E", 2), x, y, 1, w) for x, y, l, w in hinten)
    o += linie("M812 128l-2 20M700 136l0 26M896 40q8 30 6 66M640 96l-6 26", "#6B3F22", 6)
    o += c_def("c_apf", c_apfel(0, 0)) + c_nimm("c_apf", 894, 156, .98, 8) + c_nimm("c_apf", 810, 204, 1.14, -5) + c_nimm("c_apf", 698, 214, 1.04, 6) + c_nimm("c_apf", 634, 152, .66, -12)
    o += "".join(blatt(x, y, l, l*.3, w, "#74B44A", "#589A38") + g(linie(f"M2 0H{l*.8:.0f}", "#C0E284", 2), x, y, 1, w) for x, y, l, w in ((826, 130, 66, -10), (712, 140, 62, 22), (882, 108, 72, 40), (770, 76, 74, 100), (944, 44, 70, 76), (640, 90, 52, -20)))
    # --- Kartoffel in der Mitte ---
    o += ell(478, 404, 100, 10, "#3A2010", 0, 'opacity=".3"')
    ST = "#4F8638"
    for p, wd in (("M476 400C470 340 454 300 420 262", 11), ("M482 400C486 330 482 270 488 210", 12), ("M488 400C498 350 528 310 556 280", 11), ("M470 400C450 370 420 352 396 346", 8), ("M492 400C516 376 540 364 566 358", 8)):
        o += linie(p, ST, wd) + linie(p, "#8CC061", wd*.25)
    o += c_def("c_f1", c_fieder(0, 0, 1, 0, "#6CB04A", "#4E9038", "#B4DC7E")) + c_def("c_f2", c_fieder(0, 0, 1, 0, "#5A9E42", "#418032", "#A0D06C"))
    for x, y, s, w in ((470, 330, -.82, 24), (484, 300, .86, -32), (424, 268, -1.0, 40), (488, 250, -.82, 52), (554, 282, .96, -30), (486, 226, .8, -56), (398, 348, -.86, -2), (562, 358, .84, -4), (426, 266, -.7, 82), (554, 282, .7, -82), (490, 214, -.62, 84), (452, 384, -.7, 12), (504, 386, .72, -14)):
        o += f'<use href="#{"c_f1" if y < 300 else "c_f2"}" transform="translate({x} {y}) scale({s} {abs(s)}) rotate({w})"/>'
    o += linie("M488 214Q480 180 462 168M488 214Q498 184 516 176M488 214V160", "#5B9440", 4) + c_kbluete(460, 166, .95) + c_kbluete(518, 174, .85) + c_kbluete(490, 152, 1.05) + ell(474, 186, 7, 9, "#7FB050")
    # Knollen an Ausläufern
    o += "".join(linie(p, "#EBDDB0", 4.5) for p in ("M478 404C478 424 476 440 480 456", "M476 414C450 420 430 428 404 448", "M480 418C508 424 526 436 552 444", "M478 432C462 452 452 472 438 492", "M480 438C500 456 512 478 524 494", "M410 446C380 440 356 452 344 466", "M548 444C578 436 600 448 614 462"))
    o += "".join(linie(p, "#D9C48E", 2.2) for p in ("M480 456q-6 30 4 62", "M478 440q-30 30 -20 76", "M480 446q30 24 20 70", "M430 430q-20 -6 -40 6", "M530 434q24 -12 44 -4"))
    def knolle(x, y, a, b, w):
        d_ = f"M{-a} 0C{-a} {-b*.9:.0f} {-a*.4:.0f} {-b*1.08:.0f} {a*.2:.0f} {-b:.0f}C{a*.8:.0f} {-b*.92:.0f} {a*1.08:.0f} {-b*.4:.0f} {a} {b*.15:.0f}C{a*.9:.0f} {b:.0f} {a*.3:.0f} {b*1.1:.0f} {-a*.3:.0f} {b:.0f}C{-a*.8:.0f} {b*.9:.0f} {-a} {b*.5:.0f} {-a} 0Z"
        k = pfad(d_, "#E3B45E") + in_form(pfad(d_, "#000"), ell(a*.3, b*.8, a*1.2, b*.8, "#C08C3C") + ell(-a*.4, -b*.45, a*.34, b*.2, "#FFDFA0", -20)) + "".join(ell(p*a, q*b, 3.4, 1.8, "#8A5A24", r) + linie(f"M{p*a-4:.0f} {q*b-3:.0f}q4 -3 8 0", "#FFE2A8", 1.6) for p, q, r in ((-.5, .2, 20), (.3, -.35, -30), (.55, .3, 10), (-.1, .55, 0)))
        return ell(x+6, y+8, a, b, "#3A1C0C", w, 'opacity=".35"') + g(k, x, y, 1, w)
    o += knolle(404, 454, 42, 29, -18) + knolle(552, 452, 46, 32, 14) + knolle(482, 468, 36, 27, 80) + knolle(438, 500, 36, 24, 24) + knolle(532, 500, 34, 24, -20) + knolle(344, 472, 24, 18, 30) + knolle(614, 468, 26, 19, -34)
    o += "".join(gras(x, y, s, "#B98A28") for x, y, s in ((30, 410, .7), (320, 402, .5), (660, 400, .55), (740, 404, .7), (880, 398, .6), (944, 406, .8)))
    # heruntergefallener Apfel rechts, Kornblume am Feldrand
    o += ell(792, 410, 52, 9, "#3A2010", 0, 'opacity=".3"') + c_nimm("c_apf", 786, 374, .66, 22)
    o += "".join(linie(f"M{x} 408Q{x-6} 380 {x+a} {y}", "#6E8A3A", 3.5) + "".join(ell(x+a+9*cos(i*pi/4), y+9*sin(i*pi/4), 7, 3, "#4C74E0", i*45) for i in range(8)) + kreis(x+a, y, 4.5, "#3B3FA0") for x, a, y in ((322, 10, 358), (348, -2, 376), (690, 6, 366)))
    o += c_def("c_kk", c_kkaefer(0, 0)) + c_nimm("c_kk", 596, 265, 1.0, -24) + c_nimm("c_kk", 398, 322, .62, 168)
    return o


# ---------- Ernährung (Helfer mit d_) ----------

# ---------- Lebensmittel (Ursprung = Mitte unten, Höhe rund 60) ----------
def d_glas(x, y, s=1, f="#4DB6E8", f2="#2F93CC"):
    k = pfad("M-19 -56H19L14 -2Q14 0 11 0H-11Q-14 0 -14 -2Z", "#E6F6FD")
    w = pfad("M-17.5 -42H17.5L14 -2H-14Z", f)
    return g(schatten(2, 0, 22, 4) + k + w + in_form(w, rect(5, -60, 30, 70, f2)) + ell(0, -42, 17.5, 3.5, "#9DDCF7") + linie("M-13 -50L-10 -8", "#FFFFFF", 4, 'opacity=".85"') + ell(0, -56, 19, 3.5, "none", 0, 'stroke="#FFFFFF" stroke-width="2.5"'), x, y, s)
def d_wasserflasche(x, y, s=1):
    k = pfad("M-7 -64V-54C-7 -48 -17 -44 -17 -34V-4Q-17 0 -12 0H12Q17 0 17 -4V-34C17 -44 7 -48 7 -54V-64Z", "#BFE6F7")
    return g(schatten(2, 0, 20, 4) + k + in_form(k, rect(4, -70, 20, 75, "#8CCBE8") + rect(-20, -30, 40, 17, "#3B8FD6") + rect(4, -30, 20, 17, "#2A6FB3")) + rect(-8, -68, 16, 7, BLAU_D, 2) + linie("M-11 -40V-6", "#FFFFFF", 3.5, 'opacity=".8"') + pfad("M0 -27C4 -22 5 -20 5 -18A5 5 0 0 1 -5 -18C-5 -20 -4 -22 0 -27Z", "#FFFFFF"), x, y, s)
def d_tee(x, y, s=1):
    k = pfad("M-20 -32H20C20 -12 14 0 0 0C-14 0 -20 -12 -20 -32Z", ROT)
    return g(schatten(2, 0, 24, 4) + linie("M19 -27C34 -30 32 -8 14 -9", ROT_D, 5) + k + in_form(k, rect(5, -40, 30, 45, ROT_D)) + ell(0, -32, 20, 5, "#F58A72") + ell(0, -32, 16, 3.5, "#C9822F") + linie("M-13 -26C-13 -17 -10 -11 -7 -8", "#FFFFFF", 3, 'opacity=".55"') + linie("M-5 -40q-6 -7 0 -13t0 -12M8 -40q-5 -6 0 -11t0 -9", "#FFFFFF", 3, 'opacity=".8"'), x, y, s)
def d_moehre(x, y, s=1, w=0):
    k = pfad("M-13 -40C-12 -50 12 -50 13 -40C13 -24 6 -8 0 4C-7 -8 -13 -24 -13 -40Z", ORANGE)
    lb = "".join(linie(f"M0 -44Q{a*.3:.0f} -56 {a} {-62-abs(a)*0}", c, 4.5) + ell(a, -63, 5, 7, c, a*2) for a, c in ((-13, GRUEN), (0, GRUEN_D), (13, GRUEN_D)))
    return g(lb + k + in_form(k, rect(3, -60, 20, 80, ORANGE_D)) + linie("M-9 -32h8M-7 -18h7M2 -26h7", "#C95F12", 2.5) + linie("M-7 -40L-5 -26", "#FFC27D", 3), x, y, s, w)
def d_brokkoli(x, y, s=1):
    st = pfad("M-9 0C-7 -12 -9 -22 -14 -28H14C9 -22 7 -12 9 0Q0 4 -9 0Z", "#B5D77A")
    ko = "".join(kreis(a, b, r, "#3E9150") for a, b, r in ((-17, -32, 13), (17, -32, 13), (-9, -45, 14), (10, -45, 14), (0, -34, 15)))
    form = ko.replace("#3E9150", "#000")
    return g(schatten(1, 0, 22, 4) + st + in_form(st, rect(2, -40, 20, 50, "#8FBA55")) + ko + in_form(form, ell(24, -28, 20, 28, "#2C7040") + "".join(kreis(a, b, 3.5, "#66B36B") for a, b in ((-18, -38), (-10, -51), (-4, -38), (6, -52), (-23, -30), (10, -42), (0, -46), (-12, -28)))), x, y, s)
def d_tomate(x, y, r=23):
    k = kreis(x, y - r, r, ROT)
    return schatten(x + 2, y, r, 4) + k + in_form(k, ell(x + r*.7, y - r*.6, r*.8, r*1.1, ROT_D)) + ell(x - r*.42, y - r*1.4, r*.22, r*.14, "#FFC1B0", -40) + pfad(f"M{x} {y-2*r+5}l-{r*.6} -2l{r*.4} -5l-{r*.2} -7l{r*.4} 6l{r*.2} -8l{r*.1} 8l{r*.5} -3l-{r*.3} 6l{r*.4} 4z", GRUEN_D)
def d_apfel(x, y, s=1, f=ROT, f2=ROT_D, w=0):
    d = "M0 -44C-8 -54 -31 -50 -30 -24C-29 -6 -16 3 -8 1C-4 0 -2 -2 0 -2C2 -2 4 0 8 1C16 3 29 -6 30 -24C31 -50 8 -54 0 -44Z"
    return g(schatten(2, 1, 24, 4) + pfad(d, f) + in_form(pfad(d, f), ell(22, -18, 22, 36, f2)) + ell(-16, -32, 5, 10, "#FFD0C0", 25, 'opacity=".75"') + linie("M0 -43Q0 -54 6 -60", BRAUN_D, 4) + blatt(2, -53, 24, 8, -18), x, y, s, w)
def d_banane(x, y, s=1, w=0):
    d = "M-32 -28C-26 -6 2 6 30 -12L33 -20L27 -22C8 -12 -12 -18 -23 -34Z"
    return g(pfad(d, GELB) + in_form(pfad(d, GELB), pfad("M-34 -20C-20 0 10 6 36 -18V10H-34Z", GELB_D)) + linie("M-22 -24C-12 -12 4 -10 20 -16", "#FFE9A8", 3.5) + linie("M-28 -31L-31 -37", "#7A5A22", 6) + kreis(32, -18, 3, "#6B4A1C"), x, y, s, w)
def d_erdbeere(x, y, s=1, w=0):
    k = pfad("M0 0C-18 -10 -24 -30 -12 -36C-5 -39 5 -39 12 -36C24 -30 18 -10 0 0Z", ROT)
    return g(k + in_form(k, ell(15, -18, 13, 26, ROT_D)) + "".join(ell(a, b, 1.3, 2.2, "#FFD98A") for a, b in ((-10, -28), (-2, -20), (7, -29), (10, -18), (-8, -14), (1, -9))) + pfad("M-15 -39L-5 -36L0 -46L5 -36L15 -39L7 -31H-7Z", GRUEN) + ell(-11, -30, 3, 4, "#FFB7A3", 30), x, y, s, w)
def d_brot(x, y, s=1):
    d = "M-30 0V-20C-40 -26 -36 -42 -20 -42C-10 -48 12 -48 22 -42C38 -42 40 -26 30 -20V0Z"
    k = pfad(d, "#C97F35")
    return g(schatten(2, 0, 36, 4) + k + in_form(k, ell(30, -14, 18, 34, "#A8601F") + ell(-8, -42, 24, 7, "#E8A55A")) + "".join(linie(f"M{a} -42q6 6 7 13", "#F6D49A", 5) for a in (-19, -4, 11)), x, y, s)
def d_nudeln(x, y, s=1):
    # Farfalle und eine Penne
    def f(a, b, w):
        d = "M-17 -11L-2 -4H2L17 -11Q14 0 17 11L2 4H-2L-17 11Q-14 0 -17 -11Z"
        return g(pfad(d, "#F6C650") + pfad("M0 4H2L17 11Q14 0 17 -11L4 0Z", "#DDA22C") + linie("M-12 -5L-4 -2M-12 5L-4 2", "#FFE08A", 2) + rect(-3, -6, 6, 12, "#E9B237", 2), a, b, 1, w)
    pe = g(pfad("M-18 -7H14L20 7H-12Z", "#F2BE44") + pfad("M-15 2H18L20 7H-12Z", "#D79A24") + ell(17, 0, 3.5, 7.5, "#B97F18", -22) + linie("M-12 -3H11", "#FFE08A", 2), 6, -8, 1, -4)
    return g(schatten(2, 0, 34, 4) + f(-15, -14, -20) + f(15, -28, 28) + f(-9, -39, 8) + pe, x, y, s)
def d_kartoffeln(x, y, s=1):
    def k(a, b, rx, ry, w):
        f = ell(a, b, rx, ry, "#D9AA66", w)
        return f + in_form(f, ell(a + rx*.45, b + ry*.55, rx, ry, "#B78440")) + ell(a - rx*.45, b - ry*.4, rx*.24, ry*.18, "#F4D7A0", w) + "".join(ell(a + p, b + q, 1.8, 1.2, "#8E5E28") for p, q in ((-6, 4), (7, -5), (2, 2)))
    return g(schatten(2, 0, 36, 4) + k(-14, -14, 19, 14, -18) + k(16, -13, 18, 13, 22) + k(2, -33, 18, 13, -6), x, y, s)
def d_muesli(x, y, s=1):
    fl = "".join(ell(a, b, 6, 4, f, w) for a, b, f, w in ((-18, -30, "#E8C583", 20), (-9, -36, "#D9A65A", -30), (0, -40, "#F1D59A", 10), (9, -35, "#D9A65A", 40), (18, -30, "#E8C583", -20), (-4, -31, "#E8C583", -10), (8, -28, "#F1D59A", 30), (-13, -27, "#F1D59A", 50)))
    k = pfad("M-28 -27H28C28 -10 16 0 0 0C-16 0 -28 -10 -28 -27Z", BLAU)
    return g(schatten(2, 0, 28, 4) + fl + kreis(3, -40, 4, ROT) + kreis(-12, -34, 4, "#6A4C98") + k + in_form(k, rect(8, -30, 30, 40, BLAU_D)) + linie("M-23 -19H23", "#FFFFFF", 3, 'opacity=".7"'), x, y, s)
def d_milch(x, y, s=1):
    k = pfad("M-19 -56H19L14 -2Q14 0 11 0H-11Q-14 0 -14 -2Z", "#E6F6FD")
    w = pfad("M-18 -48H18L14 -2H-14Z", "#FFFFFF")
    return g(schatten(2, 0, 22, 4) + k + w + in_form(w, rect(5, -60, 30, 70, "#E4E2DA")) + ell(0, -48, 18, 3.5, "#FFF9E8") + linie("M-13 -44L-10 -8", "#DCEFF8", 3) + ell(0, -56, 19, 3.5, "none", 0, 'stroke="#FFFFFF" stroke-width="2.5"'), x, y, s)
def d_kaese(x, y, s=1):
    front = pfad("M-32 -26L32 -26V0H-32Z", "#F9C83C")
    oben = pfad("M-32 -26L14 -46L32 -26Z", "#FFDF7A")
    loch = "".join(ell(a, b, r, r*.85, "#D99A1E") + ell(a - 1, b + 1.5, r*.72, r*.58, "#E9AE2A") for a, b, r in ((-20, -15, 5.5), (-3, -6, 4), (10, -17, 6.5), (25, -8, 4.5)))
    return g(schatten(2, 0, 36, 4) + oben + front + rect(12, -26, 20, 26, "#E9AE2A") + loch + ell(4, -34, 5, 2.5, "#E9AE2A", -10) + linie("M-30 -26H30", "#FFEFAE", 2.5), x, y, s)
def d_fisch(x, y, s=1, f="#7FA8C9", f2="#557DA3", w=0):
    k = pfad("M-32 -2C-20 -20 8 -20 22 -4L34 -14C31 -4 31 2 34 12L22 3C8 18 -20 18 -32 -2Z", f)
    return g(k + in_form(k, pfad("M-40 2C-16 -2 10 0 40 -2V24H-40Z", "#DCE8F0") + rect(22, -20, 20, 40, f2)) + pfad("M-10 -14L4 -24L10 -13Z", f2) + kreis(-21, -5, 4.2, "#FFFFFF") + kreis(-20.4, -5, 2.4, NACHT) + linie("M-12 -11q5 9 0 17", f2, 2.5) + linie("M-31 1q5 1 8 -1", f2, 2), x, y, s, w)
def d_ei(x, y, s=1):
    k = pfad("M0 -36C12 -36 18 -18 17 -11C16 -2 8 1 0 1C-8 1 -16 -2 -17 -11C-18 -18 -12 -36 0 -36Z", "#FFF4E2")
    return g(schatten(2, 1, 18, 3.5) + k + in_form(k, ell(14, -8, 14, 28, "#EBCFA8")) + ell(-7, -24, 4, 7, "#FFFFFF", 22), x, y, s)
def d_oel(x, y, s=1):
    k = pfad("M-6 -62V-50C-6 -44 -15 -42 -15 -32V-4Q-15 0 -10 0H10Q15 0 15 -4V-32C15 -42 6 -44 6 -50V-62Z", "#D9E27A")
    return g(schatten(2, 0, 18, 4) + k + in_form(k, rect(-16, -38, 32, 40, "#E5B92F") + rect(4, -70, 20, 75, "#B98E14", ) .replace('fill="#B98E14"', 'fill="#B98E14" opacity=".55"')) + rect(-7, -68, 14, 8, BRAUN, 2) + rect(-12, -28, 24, 19, CREME, 4) + ell(0, -18, 7, 4.5, "#6E8C2E", -28) + linie("M-10 -34V-6", "#FFF3B0", 3, 'opacity=".9"'), x, y, s)
def d_butter(x, y, s=1):
    front = pfad("M-30 -22H22V0H-30Z", "#FFDD6E")
    return g(schatten(3, 0, 40, 4) + pfad("M-30 -22L-18 -34H34L22 -22Z", "#FFEFA8") + pfad("M22 -22L34 -34V-12L22 0Z", "#E9B93A") + front + pfad("M-30 -22H-6V0H-30Z", "#C9D3DC") + pfad("M-30 -22L-18 -34H6L-6 -22Z", "#E9EDF0") + linie("M-6 -22l5 5l-4 5l5 6l-2 6", "#AEB9C4", 2.5) + linie("M4 -17H16", "#FFF6C9", 3), x, y, s)
def d_nuss(x, y, s=1):
    wal = ell(-12, -18, 17, 18, "#C08A4E")
    ha = pfad("M14 -34C28 -28 34 -18 30 -8C26 3 4 3 0 -8C-3 -18 4 -28 14 -34Z", "#A5612C")
    return g(schatten(2, 0, 34, 4) + wal + in_form(wal, ell(2, -10, 16, 22, "#9C6A34")) + linie("M-13 -35C-9 -26 -17 -20 -12 -12C-9 -8 -13 -4 -12 -1", "#7A4F24", 2.5) + linie("M-23 -26q6 3 2 8t2 9M-4 -28q-4 6 1 9t-2 10", "#7A4F24", 2) + ha + in_form(ha, ell(28, -8, 14, 26, "#7E451A") + ell(15, -4, 20, 8, "#E3C194")) + ell(8, -23, 3, 6, "#E09A62", 35), x, y, s)
def d_suess(x, y, s=1):
    # Muffin und ein Stück Schokolade
    fo = pfad("M-32 -22H2L-3 0H-27Z", "#E46E8E")
    k = pfad("M-35 -21C-38 -34 -28 -36 -26 -38C-26 -50 -6 -54 -2 -40C6 -40 10 -30 5 -21C-6 -16 -24 -16 -35 -21Z", "#8A5030")
    sch = rect(8, -40, 24, 40, "#6B3A20", 3) + "".join(rect(11 + a, -37 + b, 8, 10, "#8E532F", 2) for a in (0, 10) for b in (0, 12)) + pfad("M7 -15H33V0H7Z", "#E9EDF0") + rect(24, -15, 9, 15, "#C3CCD3")
    return g(schatten(0, 0, 38, 4) + g(sch, 0, 0, 1) + fo + "".join(linie(f"M{a} -20L{a*.85-2:.0f} -2", "#C24F72", 3) for a in (-23, -15, -7)) + k + ell(-22, -34, 7, 4, "#B06F45", -30) + kreis(-15, -49, 6, ROT) + kreis(-17, -51, 2, "#FFC1B0") + "".join(rect(a, b, 6, 2.5, f, 1) for a, b, f in ((-27, -28, GELB_H), (-14, -34, "#FFFFFF"), (-5, -26, BLAU_H), (-19, -23, "#FFFFFF"))), x, y, s)

@bild("ernaehrung", (210, 0, 540, 540))
def d_ernaehrung():
    d, v = verlauf([(0, "#A8E3C6", 1), (1, "#E6F6DA", 1)]); o = d + rect(0, 0, B, H, v)
    o += schein(480, 210, 520, "#FFF6C8", .9) + kreis(480, 226, 208, "#FFE08A", 'opacity=".75"') + kreis(480, 226, 168, "#FFD767", 'opacity=".55"')
    o += "".join(linie(f"M{480+232*cos(a):.0f} {226+232*sin(a):.0f}L{480+292*cos(a):.0f} {226+292*sin(a):.0f}", "#FFEDB0", 14, 'opacity=".7"') for a in [pi*(.92 + i*.116) for i in range(11)])
    o += wolke(92, 104, .9) + wolke(874, 78, 1.05)
    o += huegel(420, "#9AD8AE", 30, 1) + huegel(470, "#6FC48F", 20, 3.4) + huegel(522, "#55AE7C", 10, 1.4)
    o += laubbaum(62, 438, .9) + laubbaum(160, 430, .55) + laubbaum(900, 444, 1.0) + laubbaum(806, 428, .5)
    o += schatten(498, 514, 310, 20, "#123C2C", .28)
    farben = {"g": ("#4DB36F", "#2E8757", "#E9F8E4"), "y": ("#F9BC3C", "#D88F14", "#FFF4D2"), "r": ("#E9553D", "#B83725", "#FFE3D8")}
    reihen = [("g", [d_wasserflasche, d_glas, d_glas, d_glas, d_tee, d_tee]),
              ("g", [lambda x, y: d_moehre(x - 2, y - 4, 1, 20), d_brokkoli, lambda x, y: d_tomate(x, y, 23), d_apfel, lambda x, y: d_banane(x + 1, y - 4, .94, -8)]),
              ("g", [d_brot, d_nudeln, d_kartoffeln, d_muesli]),
              ("y", [d_milch, lambda x, y: d_kaese(x, y - 2), lambda x, y: d_fisch(x - 2, y - 30, .95) + d_ei(x + 16, y, .72)]),
              ("y", [d_oel, lambda x, y: d_butter(x - 2, y - 3), lambda x, y: d_nuss(x - 3, y - 2)]),
              ("r", [lambda x, y: d_suess(x, y - 1)])]
    W, Hh, T = 83, 72, 12
    unten = 510
    for i, (c, ding) in enumerate(reihen):
        f, fd, hell = farben[c]; n = len(ding); x0 = 480 - n*W/2; y = unten - i*Hh
        # Deckfläche und rechte Seite der Stufe
        o += pfad(f"M{x0} {y-Hh+4}l{T} {-T}H{x0+n*W+T-4}l{-T} {T}Z", f) + pfad(f"M{x0} {y-Hh+4}l{T} {-T}H{x0+n*W+T-4}l{-T} {T}Z", "#FFFFFF", 'opacity=".35"')
        o += pfad(f"M{x0+n*W-4} {y-Hh+4}l{T} {-T}V{y-T}l{-T} {T}Z", fd)
        for j, z in enumerate(ding):
            x = x0 + j*W
            o += rect(x, y - Hh + 3, W - 3, Hh - 3, f, 9) + rect(x + 5, y - Hh + 8, W - 13, Hh - 18, hell, 6) + rect(x + 5, y - 19, W - 13, 9, "#000", 0, 'opacity=".07"') + rect(x + 10, y - 7, W - 23, 3, fd, 1.5)
            o += z(x + W/2 - 2, y - 11)
    # Fähnchen auf der Spitze
    top = unten - 6*Hh
    o += linie(f"M492 {top-8}V14", BRAUN, 6) + pfad(f"M494 16C516 6 532 30 558 20C550 34 550 40 558 50C532 60 516 36 494 46Z", ROT) + pfad("M494 34C516 24 534 48 558 50C532 60 516 36 494 46Z", ROT_D) + kreis(492, 13, 5.5, GELB)
    # Zweiter Blick: ein Kind jubelt neben dem Berg
    o += schatten(150, 516, 52, 9, "#123C2C", .3) + mensch(150, 424, .54, 2, "schwarz", "zoepfe", (LILA, "#553B80"), ((-92, -78, -100, -150), (94, -70, 122, -132)), hose=(BLAU_D, NACHT), blick=.8)
    # eine Ameise trägt einen Krümel zum Gipfel
    am = "".join(ell(a, 0, rx, ry, "#4A2A20") for a, rx, ry in ((-9, 7, 5), (0, 4, 3.5), (7, 5, 4.5))) + linie("M-3 2l-5 8M1 2v8M4 2l6 7M9 -3l4 -6M11 -1l7 -4", "#4A2A20", 2) + kreis(10, -1, 1.2, "#FFFFFF") + kreis(13, -13, 6, "#E9B26A")
    o += g(am, 712, 431, 1.15, -6)
    o += gras(60, 540, 1.1, "#3E9C70") + gras(244, 544, .8, "#3E9C70") + gras(760, 542, 1, "#3E9C70") + gras(900, 546, 1.3, "#3E9C70")
    o += "".join(kreis(x, y, 7, "#FFFFFF") + kreis(x, y, 3, GELB) for x, y in ((96, 500), (206, 524), (792, 512), (852, 528), (940, 500)))
    return o

# ---------- Trinken ----------
def d_eiswuerfel(x, y, s, w):
    k = rect(-32, -32, 64, 64, "#DFF5FF", 14, 'opacity=".62"')
    return g(k + rect(-22, -22, 44, 44, "#FFFFFF", 10, 'opacity=".35"') + linie("M-22 14V-12Q-22 -22 -12 -22H10", "#FFFFFF", 6) + linie("M24 -2V14Q24 24 12 24H0", "#9CD4F0", 5) + kreis(8, 6, 4, "#FFFFFF", 'opacity=".8"'), x, y, s, w)
def d_zitrone(x, y, r, w=0):
    o = kreis(0, 0, r, "#F6C51E") + kreis(0, 0, r*.87, "#FFF3B8") + "".join(pfad(f"M{r*.09*cos(a+pi/8):.1f} {r*.09*sin(a+pi/8):.1f}L{r*.75*cos(a+.08):.1f} {r*.75*sin(a+.08):.1f}Q{r*.86*cos(a+pi/8):.1f} {r*.86*sin(a+pi/8):.1f} {r*.75*cos(a+pi/4-.08):.1f} {r*.75*sin(a+pi/4-.08):.1f}Z", "#FFD93B") for a in [i*pi/4 for i in range(8)])
    o += linie(f"M{-r*.62:.0f} {-r*.2:.0f}L{-r*.3:.0f} {-r*.12:.0f}M{-r*.2:.0f} {-r*.6:.0f}L{-r*.12:.0f} {-r*.34:.0f}", "#FFF6B0", r*.05)
    return g(o, x, y, 1, w)
def d_minze(x, y, s=1, w=0):
    def b(px, py, l, br, wi):
        d = f"M0 0C{l*.1:.0f} {-br} {l*.45:.0f} {-br*1.2:.0f} {l*.62:.0f} {-br*.8:.0f}L{l*.68:.0f} {-br*.82:.0f}L{l*.76:.0f} {-br*.5:.0f}L{l*.82:.0f} {-br*.52:.0f}L{l} 0L{l*.82:.0f} {br*.52:.0f}L{l*.76:.0f} {br*.5:.0f}L{l*.68:.0f} {br*.82:.0f}L{l*.62:.0f} {br*.8:.0f}C{l*.45:.0f} {br*1.2:.0f} {l*.1:.0f} {br} 0 0Z"
        return g(pfad(d, "#4FBD6A") + pfad(f"M0 0H{l}L{l*.82:.0f} {br*.52:.0f}L{l*.62:.0f} {br*.8:.0f}C{l*.45:.0f} {br*1.2:.0f} {l*.1:.0f} {br} 0 0Z", "#2F9150") + linie(f"M4 0H{l*.8:.0f}M{l*.3:.0f} 0l{l*.14:.0f} {-br*.55:.0f}M{l*.5:.0f} 0l{l*.14:.0f} {-br*.45:.0f}M{l*.3:.0f} 0l{l*.14:.0f} {br*.55:.0f}", "#A8E6A8", 2.5), px, py, 1, wi)
    return g(linie("M0 34Q4 6 -2 -16", "#2F9150", 6) + b(0, 6, 66, 25, -158) + b(2, 2, 70, 27, -22) + b(-2, -14, 54, 22, -118) + b(-2, -16, 46, 18, -66), x, y, s, w)
def d_tropfen(x, y, r, w=0, f="#FFFFFF"):
    return g(pfad(f"M0 {-r*1.9:.1f}C{r*.55:.1f} {-r:.1f} {r} {-r*.5:.1f} {r} 0A{r} {r} 0 0 1 {-r} 0C{-r} {-r*.5:.1f} {-r*.55:.1f} {-r:.1f} 0 {-r*1.9:.1f}Z", "#9EE0FA") + kreis(-r*.35, -r*.1, r*.28, f), x, y, 1, w)

@bild("trinken", (200, 0, 540, 540))
def d_trinken():
    d, v = verlauf([(0, "#1E8FE0", 1), (1, "#5CC4F2", 1)]); o = d + rect(0, 0, B, H, v) + schein(430, 300, 420, "#D8F6FF", .9)
    o += "".join(pfad(f"M430 300L{430+900*cos(a):.0f} {300+900*sin(a):.0f}L{430+900*cos(a+.13):.0f} {300+900*sin(a+.13):.0f}Z", "#FFFFFF", 'opacity=".07"') for a in [i*pi/8 for i in range(16)])
    o += "".join(kreis(x, y, r, "none", 'stroke="#FFFFFF" stroke-width="3" opacity=".35"') + kreis(x - r*.35, y - r*.35, r*.18, "#FFFFFF", 'opacity=".55"') for x, y, r in ((96, 120, 26), (150, 210, 12), (70, 320, 16), (868, 330, 30), (914, 250, 13), (812, 420, 11), (236, 66, 10)))
    # Tisch
    o += rect(0, 468, B, 72, "#F4E2C0") + rect(0, 468, B, 10, "#FFF3DC") + rect(0, 520, B, 20, "#E5C998")
    o += schatten(400, 502, 150, 16, "#0E4A78", .28)
    basis = o; o = ""
    # Glas: Rückwand
    glasd = "M290 150H570L538 480Q536 500 500 500H360Q324 500 322 480Z"
    o += pfad(glasd, "#E4F7FF", 'opacity=".3"') + ell(430, 150, 140, 27, "#D6F2FF", 0, 'opacity=".45"')
    o += linie("M290 150A140 27 0 0 1 570 150", "#FFFFFF", 6, 'opacity=".8"')
    # Wasser
    wd = "M304 290C330 314 530 314 556 290L538 468Q536 488 500 488H360Q324 488 322 468Z"
    d, v = verlauf([(0, "#7FDCF5", .92), (1, "#2FA8DF", .95)])
    o += d + pfad(wd, v) + in_form(pfad(wd, "#000"), rect(496, 250, 90, 260, "#1577BA", 0, 'opacity=".28"'))
    o += ell(430, 290, 126, 24, "#B9F0FF") + ell(430, 290, 126, 24, "none", 0, 'stroke="#FFFFFF" stroke-width="3" opacity=".8"')
    # Strohhalm
    halm = "M366 462L304 98Q302 88 292 84L252 68"
    o += linie(halm, "#FFF8EC", 24) + pfad(halm, "none", f'stroke="{ROT}" stroke-width="24" stroke-dasharray="20 22"') + linie("M360 448L300 100", "#FFFFFF", 5, 'opacity=".5"')
    # Eiswürfel und Zitronenscheibe im Wasser
    o += d_eiswuerfel(392, 312, 1.25, -18) + d_eiswuerfel(482, 330, 1.1, 24) + d_eiswuerfel(408, 402, .95, 36)
    o += g(d_zitrone(0, 0, 56), 486, 420, 1, -14)
    # Einschlag des Strahls: Luftblasen unter der Oberfläche
    z = random.Random(7)
    for i in range(34):
        t = z.random(); y = 300 + t*104; x = 458 + z.uniform(-1, 1)*(14 + t*34); r = max(2, 9*(1-t) + z.uniform(-2, 2))
        o += kreis(round(x), round(y), round(r, 1), "#E9FBFF", 'opacity=".85"') + kreis(round(x - r*.3), round(y - r*.3), round(r*.35, 1), "#FFFFFF")
    # Spritzerkrone und Tropfen um die Einschlagstelle
    o += pfad("M392 294C404 292 410 278 404 260C420 268 428 282 434 286C436 270 440 262 450 252C452 270 452 278 456 282C462 270 472 260 488 256C478 270 478 282 482 286C492 280 500 266 514 262C504 280 508 292 518 292C492 308 420 308 392 294Z", "#E4FAFF")
    o += "".join(d_tropfen(x, y, r, w) for x, y, r, w in ((386, 240, 9, -42), (358, 262, 6, -58), (520, 232, 10, 38), (546, 266, 6, 56), (414, 214, 7, -18), (494, 196, 7, 20)))
    hinten = o; o = ""
    # Glas: Vorderseite, Glanz, Rand
    o += linie("M290 150L322 480Q324 500 360 500H500Q536 500 538 480L570 150", "#FFFFFF", 6, 'opacity=".9"')
    o += pfad("M306 172L322 172L350 462L338 462Z", "#FFFFFF", 'opacity=".55"') + pfad("M330 172L338 172L364 420L358 420Z", "#FFFFFF", 'opacity=".35"') + pfad("M548 176L556 176L528 468L522 468Z", "#FFFFFF", 'opacity=".4"')
    o += pfad("M324 484Q430 506 536 484Q532 500 500 500H360Q328 500 324 484Z", "#E9FBFF", 'opacity=".85"')
    o += linie("M290 150A140 27 0 0 0 570 150", "#FFFFFF", 9)
    # Zitronenscheibe und Minze am Rand
    o += d_minze(316, 160, 1.05, -8) + g(d_zitrone(0, 0, 54) + linie("M0 4V56", "#1577BA", 5, 'opacity=".35"'), 568, 204, 1, 20)
    # Zweiter Blick: am Strohhalm hängt eine herzförmige Luftblase
    o += g(pfad("M0 14C-24 -2 -15 -20 -2 -11L0 -9L2 -11C15 -20 24 -2 0 14Z", "#E9FBFF", 'opacity=".92"') + ell(-7, -6, 4, 3, "#FFFFFF", -30), 366, 238, 1.3, -12)
    vorn = o; T_ = 'transform="translate(56 100) scale(.8)"'
    o = basis + f'<g {T_}>{hinten}</g>'
    # Strahl vom Ausguss ins Wasser
    o += pfad("M502 168C450 164 412 214 408 332L430 332C434 240 458 194 506 192Z", "#BDEFFD") + pfad("M505 182C462 188 434 234 430 332L420 332C423 232 452 184 504 178Z", "#54BFE9") + linie("M490 175C448 182 420 224 415 308", "#FFFFFF", 5)
    o += f'<g {T_}>{vorn}</g>'
    # Karaffe, am Henkel gehalten; Boden höher als der Ausguss, Wasserspiegel waagerecht
    W_, S_ = -108, .84
    bauch = pfad("M-16 0L44 0C50 40 56 60 90 96C130 136 128 232 92 262C60 282 -20 282 -52 262C-88 232 -90 136 -50 96C-16 60 -10 40 -16 0Z", "#E4F7FF", 'opacity=".6"')
    innen = "M-12 4L40 4C46 40 52 62 86 98C124 138 122 228 88 256C58 274 -18 274 -48 256C-82 228 -84 138 -46 98C-12 62 -6 40 -12 4Z"
    cid = neu_id()
    o += g(bauch, 498, 180, S_, W_)
    o += f'<clipPath id="{cid}"><path d="{innen}" transform="translate(498 180) rotate({W_}) scale({S_})"/></clipPath><g clip-path="url(#{cid})">' + pfad("M440 160C560 154 660 166 800 158V400H440Z", "#35B4E8", 'opacity=".92"') + pfad("M440 160C560 154 660 166 800 158V171C660 179 560 167 440 173Z", "#C9F3FF") + "</g>"
    rand = linie("M-16 0C-24 -4 -30 -12 -38 -13M-16 0H44", "#FFFFFF", 10) + linie("M-16 2C-10 40 -16 60 -50 96C-90 136 -88 232 -52 262C-20 282 60 282 92 262C128 232 130 136 90 96C56 60 50 40 44 2", "#FFFFFF", 6) + linie("M-52 140C-66 180 -62 220 -46 244", "#FFFFFF", 12, 'opacity=".7"') + linie("M84 140C98 170 98 210 84 238", "#FFFFFF", 7, 'opacity=".9"') + linie("M-22 262C10 272 40 272 66 262", "#1E7FC0", 6, 'opacity=".5"')
    o += g(rand, 498, 180, S_, W_)
    def welt(px, py):
        a = W_*pi/180; return 498 + S_*(px*cos(a) - py*sin(a)), 180 + S_*(px*sin(a) + py*cos(a))
    gx, gy = welt(140, 132)
    o += g(linie("M46 24C130 8 170 90 106 152", "#DDF4FF", 25), 498, 180, S_, W_)
    o += hand(gx - 14, gy + 14, .6, 3, -12, (GELB, GELB_D))
    o += g(linie("M112 60C160 92 148 128 108 152", "#DDF4FF", 25) + linie("M120 66C150 92 146 112 132 128", "#FFFFFF", 7), 498, 180, S_, W_)
    # Vorn: Zitrone und Minzblatt auf dem Tisch
    zi = pfad("M-62 0C-50 -34 -20 -44 8 -42C36 -40 52 -22 66 -16C72 -13 72 -2 64 0C50 6 40 30 4 34C-30 38 -54 18 -62 0Z", "#FFD93B")
    o += schatten(214, 520, 76, 10, "#8A6A30", .25) + g(zi + in_form(zi, ell(20, 34, 72, 34, "#E9AE1E") + ell(-24, -20, 20, 10, "#FFF3A8", -24)), 214, 486)
    o += schatten(652, 516, 58, 7, "#8A6A30", .22) + g(d_zitrone(0, 0, 44) , 652, 490, 1, 8) + d_minze(716, 494, .72, 74)
    return o

# ---------- Saison und Region ----------
def d_vorlage(inhalt):
    """einmal ablegen, oft benutzen (spart Platz): gibt (defs, stempel(x, y, s, w)) zurück"""
    i = neu_id()
    return f'<defs><g id="{i}">{inhalt}</g></defs>', lambda x, y, s=1, w=0: f'<use href="#{i}" transform="translate({r_(x)} {r_(y)}) rotate({r_(w)}) scale({r_(float(s))})"/>'
def d_radieschen(x, y, s=1, w=0):
    k = pfad("M0 4C-3 -2 -17 -6 -17 -18C-17 -34 17 -34 17 -18C17 -6 3 -2 0 4Z", "#E8486A")
    lb = blatt(-1, -28, 40, 13, -122, "#5CBB62", "#3E9150") + blatt(2, -28, 46, 13, -72, "#5CBB62", "#3E9150") + blatt(0, -28, 34, 11, -98, "#4FA85A")
    return g(lb + linie("M0 3q2 8 -3 14", "#F3D9D9", 2.5) + k + in_form(k, ell(13, -14, 12, 22, "#C22E50") + ell(0, 3, 10, 9, "#FFF2EE")) + ell(-7, -23, 4, 6, "#FFB3C0", 30), x, y, s, w)
def d_spargel(x, y, s=1, h=78):
    st = pfad(f"M-7 0L-6 {-h+16}C-9 {-h+4} -3 {-h-8} 0 {-h-12}C3 {-h-8} 9 {-h+4} 6 {-h+16}L7 0Z", "#F6EFCF")
    sp = "".join(pfad(f"M{a} {-h+b}l6 -11l5 11z", "#C9B8D8" if b < 14 else "#D8D9A4") for a, b in ((-8, 6), (-3, 1), (2, 8), (-7, 17), (1, 19)))
    return g(st + in_form(st, rect(1, -h-20, 12, h+25, "#D9CF9F")) + sp + linie(f"M-5 {-h*.4:.0f}l6 -6M0 {-h*.2:.0f}l6 -6", "#C9BC86", 2), x, y, s)
def d_kuerbis(x, y, s=1):
    ku = "".join(ell(a, -34, b, 34, f) for a, b, f in ((-27, 21, "#F0852A"), (27, 21, "#C9591A"), (-14, 23, "#F79A3C"), (15, 23, "#DD6C17"), (0, 20, "#F58A2C")))
    return g(schatten(4, 0, 54, 9, "#3A2A10", .28) + ku + pfad("M-5 -64C-4 -76 -10 -82 -14 -86L0 -90C1 -82 6 -74 6 -64Z", "#5F8B3A") + ell(-20, -48, 5, 11, "#FFC27D", 20) + linie("M4 -76q14 -4 16 4t-8 6", "#5F8B3A", 3), x, y, s)
def d_kohl(x, y, s=1):
    # Grünkohl: krause Blätter als Büschel
    def bl(w, l, f, f2):
        z = random.Random(int(w) + 200); pts = []
        for i in range(19):
            t = i/18; px = -sin(pi*t)*(l*.27) - (4 if i % 2 else -3); pts.append((px, -l*t))
        re = [(-a, b) for a, b in pts[::-1]]
        d = "M" + "L".join(f"{a:.0f} {b:.0f}" for a, b in pts) + "".join(f"Q{a+5:.0f} {b-7:.0f} {a:.0f} {b:.0f}" for a, b in re[::2]) + "Z"
        return g(pfad(d, f) + in_form(pfad(d, f), rect(0, -l-20, 40, l+30, f2)) + linie(f"M0 0V{-l*.82:.0f}M0 {-l*.3:.0f}l-11 -12M0 {-l*.45:.0f}l11 -12M0 {-l*.6:.0f}l-9 -10", "#A9CFA0", 3), 0, 0, 1, w)
    return g(schatten(2, 2, 40, 7) + bl(-48, 62, "#2F7A55", "#215F41") + bl(46, 62, "#2F7A55", "#215F41") + bl(-22, 82, "#3E8F63", "#2C7350") + bl(20, 84, "#37865B", "#276A47") + bl(0, 72, "#4C9E6C", "#347D55"), x, y, s)
def d_lauch(x, y, s=1, w=0):
    st = pfad("M-9 0C-12 -20 -9 -36 -9 -50H9C9 -36 12 -20 9 0Q0 6 -9 0Z", "#F4F6DC")
    lb = pfad("M-9 -46C-12 -66 -26 -80 -42 -84C-22 -88 -6 -76 -2 -60C-6 -84 -4 -102 6 -116C12 -96 10 -74 6 -58C14 -76 28 -86 44 -82C28 -72 16 -58 9 -46Z", "#4E9A6A")
    return g(linie("M-4 2l-5 8M0 3v9M4 2l6 8", "#E2D9B4", 2) + lb + in_form(lb, rect(2, -130, 60, 90, "#327552")) + st + in_form(st, rect(2, -52, 12, 62, "#D9E3B4") + rect(-12, -52, 26, 13, "#B9D58E")), x, y, s, w)
def d_erdbeerpflanze(x, y, s=1):
    o = schatten(2, 2, 40, 7)
    for w, l in ((-160, 40), (-20, 40), (-130, 42), (-50, 42), (-90, 40)): o += blatt(0, -8, l, 15, w, "#4FA85A", "#357F45")
    return g(o + d_erdbeere(-22, 4, .8, 16) + d_erdbeere(20, 6, .86, -14) + d_erdbeere(0, -8, .65, 2) + "".join(kreis(a, -38, 4.5, "#FFFFFF") for a in (-6, 6)) + kreis(0, -33, 4.5, "#FFFFFF") + kreis(0, -44, 4.5, "#FFFFFF") + kreis(0, -38, 3.5, GELB), x, y, s)
def d_tomatenpflanze(x, y, s=1):
    o = schatten(2, 2, 32, 6) + rect(-3, -100, 6, 102, HOLZ_D) + linie("M2 0C-8 -30 8 -55 0 -90", "#3E8A48", 6)
    for a, b, w, l in ((0, -30, -170, 34), (0, -38, -12, 36), (0, -62, -155, 32), (0, -70, -30, 34), (0, -88, -120, 28), (0, -90, -55, 28)): o += blatt(a, b, l, 12, w, "#4FA85A", "#357F45")
    for a, b, r, f, f2 in ((-18, -28, 13, ROT, ROT_D), (15, -16, 14, ROT, ROT_D), (17, -52, 11, ORANGE, ORANGE_D), (-14, -58, 11, ROT, ROT_D)):
        k = kreis(a, b, r, f); o += k + in_form(k, ell(a + r*.7, b + r*.4, r*.8, r, f2)) + ell(a - r*.4, b - r*.4, r*.22, r*.16, "#FFD0C0", -40) + pfad(f"M{a-7} {b-r+1}l7 2l7 -2l-5 5l-2 -3l-2 3Z", "#2F7440")
    return g(o, x, y, s)
def d_apfelbaum(x, y, s=1):
    ks = ((-28, -74, 30), (28, -74, 30), (0, -96, 34), (0, -66, 32))
    kr = "".join(kreis(a, b, c, "#5FA848") for a, b, c in ks); form = kr.replace("#5FA848", "#000")
    ae = "".join((k := kreis(a, b, 9, ROT)) + in_form(k, ell(a + 6, b + 3, 6, 9, ROT_D)) + kreis(a - 3, b - 3, 2.2, "#FFC1B0") for a, b in ((-34, -78), (-10, -102), (20, -90), (36, -68), (-6, -62), (8, -116), (-24, -52)))
    return g(schatten(8, 2, 46, 8) + pfad("M-9 2C-4 -14 -5 -30 -6 -50H7C6 -30 6 -14 12 2Z", BRAUN) + pfad("M2 -50H7C6 -30 6 -14 12 2H3Z", BRAUN_D) + kr + in_form(form, ell(46, -54, 44, 56, "#43873A") + ell(-20, -108, 18, 9, "#82C25E", -30)) + ae, x, y, s)
def d_hof():
    o = ell(0, 30, 96, 48, "#E8CFA0") + ell(0, 30, 96, 48, "none", 0, 'stroke="#D4B57E" stroke-width="6"')
    o += schatten(26, 36, 72, 14, "#5A3A18", .25)
    # Scheune
    o += rect(2, -14, 62, 48, ROT) + pfad("M64 -14L82 -24V24L64 34Z", ROT_D) + pfad("M-6 -12L33 -48L71 -12Z", "#7A3D2C") + pfad("M33 -48L52 -58L89 -23L71 -12Z", "#5F2F22") + pfad("M2 -14L33 -42L64 -14Z", ROT) + kreis(33, -22, 6, CREME) + rect(18, 2, 30, 32, CREME, 2) + rect(21, 5, 24, 29, BRAUN) + linie("M21 5L45 34M45 5L21 34", CREME, 2.5)
    # Bauernhaus
    o += rect(-70, 2, 56, 44, CREME) + pfad("M-14 2L0 -6V34L-14 46Z", SAND) + pfad("M-78 4L-42 -30L-6 4Z", "#C9633E") + pfad("M-42 -30L-26 -38L10 -3L-6 4Z", "#A64A2C") + pfad("M-70 3L-42 -23L-14 3Z", CREME) + rect(-60, 12, 13, 13, BLAU_D, 2) + rect(-31, 12, 13, 13, BLAU_D, 2) + rect(-47, 26, 13, 20, BRAUN, 2) + kreis(-42, -8, 5, BLAU_D) + rect(-24, -36, 9, 18, "#7A3D2C")
    o += kreis(-18, -46, 6, "#FFFFFF", 'opacity=".8"') + kreis(-10, -57, 8, "#FFFFFF", 'opacity=".65"')
    return o + g(d_huhn(), 6, 60, 1)
def d_huhn():
    return pfad("M-10 -6C-12 4 2 8 8 2C12 -2 10 -10 12 -14C8 -18 2 -16 2 -10C-2 -8 -6 -12 -14 -14C-12 -10 -12 -8 -10 -6Z", "#FFFFFF") + pfad("M12 -12l6 2l-6 3Z", GELB_D) + pfad("M3 -16q3 -6 5 -1q4 -3 4 3Z", ROT) + kreis(8, -11, 1.4, NACHT) + linie("M-4 4v6M3 4v6", GELB_D, 2)

@bild("saison-region", (210, 0, 540, 540))
def d_saison():
    d, v = verlauf([(0, "#9FD8F0", 1), (1, "#E4F5E8", 1)]); o = d + rect(0, 0, B, 110, v) + schein(130, 40, 200, "#FFF3C0", .9) + kreis(130, 44, 24, "#FFD15C") + wolke(300, 34, .55) + wolke(800, 46, .7)
    o += pfad("M-10 84C120 40 240 96 380 68C520 44 640 96 780 62C860 46 920 60 970 72V560H-10Z", "#A8D596") + pfad("M-10 112C160 84 300 124 480 104C660 86 800 124 970 100V560H-10Z", "#8CC67C")
    # Felder der Umgebung
    for pts, f, l in (("M-10 140L170 122L218 236L-10 270Z", "#E6D57A", "#CDB955"), ("M-10 296L190 270L212 420L-10 450Z", "#6FB368", "#5A9C56"), ("M-10 470L200 446L268 560H-10Z", "#D9B566", "#C19B4C"), ("M790 122L970 140V264L754 232Z", "#CFA869", "#B58C4C"), ("M776 280L970 300V440L748 414Z", "#E6D57A", "#CDB955"), ("M746 448L970 470V560H690Z", "#6FB368", "#5A9C56")):
        nums = [float(a) for a in pts.replace("M", " ").replace("L", " ").replace("H", " ").replace("V", " 0 ").replace("Z", " ").split()]; xs = [-10, 200] if nums[0] < 100 else [690, 970]; y0, y1 = 90, 570
        ys = [nums[1], nums[3]]; y0, y1 = int(min(ys)) - 30, min(570, int(min(ys)) + 190)
        o += pfad(pts, f) + in_form(pfad(pts, "#000"), linie("".join(f"M{x} {y0}l{(y1-y0)*.3125:.0f} {y1-y0}" for x in range(int(min(xs)-(y1-y0)*.32), int(max(xs)), 30)), l, 5))
    d0, baum = d_vorlage(laubbaum(0, 0)); o += d0
    for x, y, s in ((60, 132, .42), (116, 124, .34), (868, 130, .4), (920, 140, .5), (150, 286, .5), (812, 272, .46), (44, 462, .7), (914, 452, .62), (196, 130, .28), (760, 116, .3)): o += schatten(x + 14, y, 80*s, 12*s) + laubbaum(x, y, s)
    o += g(pfad("M-22 0V-30L0 -48L22 -30V0Z", CREME) + pfad("M-28 -28L0 -52L28 -28L22 -26L0 -44L-22 -26Z", ROT) + rect(-6, -18, 12, 18, BRAUN) , 910, 240, .8)
    # Weg rund ums Feld
    CX, CY, RX, RY = 480, 282, 258, 212
    o += ell(CX, CY + 4, RX + 36, RY + 32, "#E8CFA0") + ell(CX, CY + 4, RX + 36, RY + 32, "none", 0, 'stroke="#D4B57E" stroke-width="5"')
    o += ell(CX + 6, CY + 16, RX + 4, RY + 4, "#3A5A20", 0, 'opacity=".3"')
    # Vier Viertel: Frühling, Sommer, Herbst, Winter
    basis = o; o = ""
    d1, tom = d_vorlage(d_tomatenpflanze(0, 0)); d2, erdb = d_vorlage(d_erdbeerpflanze(0, 0)); d3, kohl = d_vorlage(d_kohl(0, 0)); d4, lauch = d_vorlage(d_lauch(0, 0)); d5, rad_ = d_vorlage(d_radieschen(0, 0)); d6, spar = d_vorlage(d_spargel(0, 0)); o += d1 + d2 + d3 + d4 + d5 + d6
    def viertel(sx, sy, f, rx=RX, ry=RY): return pfad(f"M{CX} {CY}L{CX+sx*rx} {CY}A{rx} {ry} 0 0 {1 if sx*sy > 0 else 0} {CX} {CY+sy*ry}Z", f)
    o += ell(CX, CY + 10, RX, RY, "#8A5C30")
    teile = ((-1, -1, "#A9DA6C", "#96C95B"), (1, -1, "#F7CF52", "#E9BC3C"), (1, 1, "#E39A4A", "#CF8437"), (-1, 1, "#DCEBF7", "#C3D9EE"))
    for sx, sy, f, f2 in teile:
        form = viertel(sx, sy, f); o += form
        o += in_form(viertel(sx, sy, "#000"), "".join(ell(CX, CY, RX*q, RY*q, "none", 0, f'stroke="{f2}" stroke-width="9"') for q in (.5, .68, .86)))
    z = random.Random(9)
    o += "".join(kreis(CX - z.randint(14, 230), CY + z.randint(14, 190), z.choice((2, 3, 3.5)), "#FFFFFF") for _ in range(26))
    o += linie(f"M{CX} {CY-RY}V{CY+RY}M{CX-RX} {CY}H{CX+RX}", "#FFF3DC", 11)
    # Frühling: Spargel im Wall, Radieschen
    wall = lambda x, y, a: ell(x, y, a, 15, "#B98A55") + ell(x - a*.1, y - 4, a*.8, 8, "#D0A46C")
    o += wall(372, 178, 50) + spar(344, 178 - 0, 0.83) + spar(366, 182 - 0, 1.05) + spar(389, 178 - 0, 0.72) + spar(408, 182 - 0, 0.83)
    o += wall(292, 266, 56) + rad_(258, 262, 1, -12) + rad_(296, 266, 1.18, 4) + rad_(336, 262, .95, 16)
    o += spar(278, 196 - 0, 0.55) + spar(294, 200 - 0, 0.66) + rad_(418, 262, .9, 8)
    # Sommer: Tomaten und Erdbeeren
    o += tom(560, 186, .92) + tom(628, 200, .84) + erdb(550, 258, 1.05) + erdb(644, 266, 1.1) + tom(696, 260, .7)
    # Herbst: Apfelbaum und Kürbisse
    o += d_apfelbaum(650, 420, 1.02) + d_kuerbis(552, 390, 1.0) + d_kuerbis(578, 454, .82) + d_kuerbis(512, 344, .55) + "".join(blatt(x, y, 22, 8, w, f, f2) for x, y, w, f, f2 in ((616, 462, 20, ROT, ROT_D), (692, 380, -40, ORANGE_D, "#A84F1D"), (508, 440, 140, GELB, GELB_D)))
    # Winter: Grünkohl und Lauch
    schnee = lambda x, y, a: ell(x, y + 2, a, 11, "#FFFFFF") + ell(x + a*.2, y + 6, a*.7, 6, "#C9DCF0")
    o += schnee(300, 372, 44) + kohl(300, 372, .98) + schnee(392, 414, 42) + kohl(392, 414, .9) + "".join(schnee(x, y, 16) + lauch(x, y, .72, w) for x, y, w in ((276, 440, -5), (308, 448, 3), (340, 456, 6))) + "".join(schnee(x, y, 15) + lauch(x, y, .66, w) for x, y, w in ((412, 356, 4), (440, 362, -4)))
    o += "".join(kreis(x, y, 6, "#FFFFFF") for x, y in ((287, 298), (356, 320), (250, 340), (454, 470), (370, 488)))
    blueten = lambda x, y: "".join(kreis(x + 5*cos(a), y + 5*sin(a), 4.2, "#FFFFFF") for a in [i*2*pi/5 for i in range(5)]) + kreis(x, y, 3, GELB)
    o += blueten(330, 134) + blueten(442, 118) + blueten(446, 200) + blueten(256, 216) + blueten(358, 232)
    # Zitronenfalter, Sonnenschein, Schneeflocken
    o += g(pfad("M0 0C-6 -20 -26 -20 -20 -4C-28 8 -8 16 0 0ZM0 0C6 -20 26 -20 20 -4C28 8 8 16 0 0Z", "#F4E04A") + linie("M0 -8V9M0 -8l-5 -8M0 -8l5 -8", "#5F3522", 3), 446, 156, .9, -18)
    o += "".join(linie("".join(f"M{x} {y}l{9*cos(a):.1f} {9*sin(a):.1f}" for a in [i*pi/3 for i in range(6)]), "#8FB4DD", 2.6) for x, y in ((262, 388), (356, 478), (448, 398), (436, 438)))
    o += g(d_hof(), CX, CY - 8, 1.0)
    o = basis + g(o, CX*.07, CY*.07 - 8, .93)
    # Lieferfahrrad auf dem Weg: Lastenrad mit Gemüsekiste
    rad = lambda x, r: kreis(x, 0, r, "none", f'stroke="#2A2E48" stroke-width="7"') + kreis(x, 0, r-6, "none", 'stroke="#C3CCD3" stroke-width="2.5"') + "".join(linie(f"M{x} 0L{x+(r-6)*cos(a):.0f} {(r-6)*sin(a):.0f}", "#C3CCD3", 2) for a in [i*pi/4 + .2 for i in range(8)]) + kreis(x, 0, 4, "#2A2E48")
    b = schatten(4, 26, 92, 8) + rad(-44, 24) + rad(70, 22)
    b += linie("M-44 0L-4 4L-18 -38L-44 0M-18 -38L22 -34L-4 4M22 -34L30 2H70M22 -34L20 -54L8 -56", ROT, 6) + linie("M-20 -42l-6 -10M-34 -52H-16", NACHT, 6) 
    b += mensch(-14, -76, .34, 1, "braun", "muetze", (BLAU, BLAU_D), ((-20, -20, 66, -10), (90, -26, 108, 40)), tuch=(ROT, ROT_D), blick=.7)
    b += linie("M-22 -68L2 -34L-4 2", NACHT, 12) + ell(0, 5, 10, 5, NACHT)
    b += rect(30, -44, 62, 36, HOLZ, 4) + rect(30, -30, 62, 5, HOLZ_D) + rect(30, -44, 62, 6, HOLZ_H) + d_moehre(42, -40, .6, -24) + d_brokkoli(60, -38, .7) + d_tomate(76, -42, 10) + d_lauch(84, -38, .4, 18)
    o += g(b, 626, 512, .76)
    return o

# ---------- Getreide und Brot ----------
def d_aehre(x, y, h=260, w=0, f="#F2BE45", f2="#D2951F"):
    """Weizenähre mit Halm, Fuß bei (x, y)"""
    o = linie(f"M0 0Q{w*.1:.0f} {-h*.5:.0f} 0 {-h+86}", "#C99A3A", 6) + blatt(0, -h*.34, 82, 8, -122 if w < 0 else -58, "#E3B64F", "#C49330")
    o += linie(f"M-8 {-h+56}L-24 {-h-4}M8 {-h+56}L24 {-h-4}M-6 {-h+36}L-14 {-h-22}M6 {-h+36}L14 {-h-22}M0 {-h+10}V{-h-30}", "#E0AC3C", 2.2)
    korn = pfad("M0 0C-11 -6 -11 -22 0 -31C11 -22 11 -6 0 0Z", f) + pfad("M0 0C11 -6 11 -22 0 -31Z", f2)
    for i in range(5):
        yy = -h + 88 - i*16; o += g(korn, -3, yy, 1 - i*.04, -30) + g(korn, 3, yy - 7, 1 - i*.04, 30)
    return g(o + g(korn, 0, -h + 16, .95), x, y, 1, w)
def d_maus(x, y, s=1):
    F, F2, R = "#A9A0A8", "#8B808C", "#EFA3A8"
    o = schatten(8, 2, 74, 9, "#4A2510", .3) + linie("M50 -16C88 -2 112 -26 96 -40C82 -52 72 -34 88 -28", R, 6)
    o += ell(20, -7, 20, 9, F2) + ell(10, -2, 15, 5, R)
    k = pfad("M-58 -30C-52 -44 -36 -54 -18 -52C10 -66 56 -56 62 -24C64 -6 48 0 30 0H-16C-30 -2 -34 -14 -40 -18C-48 -22 -56 -22 -58 -30Z", F)
    o += kreis(-4, -63, 17, F2) + kreis(-4, -63, 11, R) + k + in_form(k, ell(24, 2, 54, 20, F2) + ell(-18, -4, 20, 14, "#E6E0E4") + ell(12, -48, 26, 10, "#C3BCC4", -8))
    o += kreis(-28, -55, 19, F) + kreis(-28, -55, 12.5, R) + kreis(-38, -36, 5, "#241820") + kreis(-40, -38, 1.8, "#FFFFFF") + kreis(-59, -30, 4.5, "#D9667A")
    o += linie("M-50 -28l-18 -6M-50 -25l-19 2M-46 -23l-12 11", "#6E636F", 1.5)
    o += pfad("M-60 -12L-44 -24L-36 -10L-48 -2Z", "#FFE7B0") + pfad("M-60 -12L-44 -24L-42 -20L-56 -8Z", "#C9802F") + ell(-36, -10, 8, 5, R, -30) + ell(-47, -2, 8, 4.5, R, 10) + ell(-4, -12, 20, 15, F) + ell(-10, -1, 13, 4.5, R)
    return g(o, x, y, s)

@bild("getreide-brot", (210, 0, 540, 540))
def d_brotzeit():
    d, v = verlauf([(0, "#F9E7C6", 1), (1, "#F1CF9C", 1)]); o = d + rect(0, 0, B, H, v)
    # Wandkacheln, dezent
    o += linie("".join(f"M0 {y}H960" for y in (70, 150, 230, 310)) + "".join(f"M{x + (40 if j % 2 else 0)} {y}v80" for j, y in enumerate((-10, 70, 150, 230, 310)) for x in range(0, 960, 110)), "#FFF3DC", 3, 'opacity=".55"')
    o += schein(480, 200, 420, "#FFF6D8", .8)
    # Fenster mit Mühle
    fen = rect(306, 26, 372, 300, "#000", 150)
    form = pfad("M306 330V176C306 70 390 24 492 24C594 24 678 70 678 176V330Z", "#000")
    d, v = verlauf([(0, "#6FB6EC", 1), (1, "#CDEBF8", 1)])
    aus = d + rect(300, 0, 400, 340, v) + wolke(380, 92, .62) + wolke(640, 62, .42) + pfad("M300 236C380 196 460 226 540 216C610 206 650 218 690 206V340H300Z", "#9CC85C") + pfad("M300 268C390 240 500 286 690 246V340H300Z", "#E9BC45") + linie("".join(f"M{x} 340l24 -70" for x in range(300, 700, 16)), "#D59F2C", 3)
    # Holländermühle
    turm = pfad("M544 262L560 150H608L624 262Z", CREME)
    aus += turm + in_form(turm, pfad("M590 140L600 270H640V140Z", "#DDC49C")) + pfad("M556 154C556 118 570 106 584 106C598 106 612 118 612 154Z", ROT) + pfad("M584 106C598 106 612 118 612 154H592C596 134 592 116 584 106Z", ROT_D) + rect(575, 232, 18, 30, BRAUN, 8) + rect(577, 178, 13, 17, NACHT, 5)
    fl = rect(-4, -100, 8, 100, BRAUN_D) + rect(4, -96, 24, 74, "#FFFDF4") + linie("M4 -96H28V-22H4M16 -96V-22" + "".join(f"M4 {y}H28" for y in (-78, -60, -41)), "#A5672F", 2.5)
    aus += "".join(g(fl, 584, 134, .95, a) for a in (24, 114, 204, 294)) + kreis(584, 134, 10, BRAUN_D) + kreis(581, 131, 3.5, HOLZ_H)
    aus += g(tanne(0, 0), 336, 262, .34) + g(tanne(0, 0), 362, 268, .46)
    o += pfad("M288 336V176C288 58 382 6 492 6C602 6 696 58 696 176V336Z", HOLZ) + pfad("M492 6C602 6 696 58 696 176V336H678V176C678 70 594 24 492 24Z", HOLZ_D) + in_form(form, aus)
    o += linie("M306 182H678M492 26V330", HOLZ, 9) + linie("M300 186C300 80 380 16 476 13", HOLZ_H, 4)
    # Vorhang
    vo = pfad("M250 0H340C338 90 312 160 268 188C292 230 286 290 294 344H232C244 240 236 100 250 0Z", "#4F7FCB")
    o += vo + in_form(vo, "".join(rect(x, 0, 10, 360, "#7FA7E6") for x in range(236, 340, 28))) + rect(252, 180, 34, 15, GELB, 7)
    o += g(vo + in_form(vo, "".join(rect(x, 0, 10, 360, "#7FA7E6") for x in range(236, 340, 28)) + rect(230, 0, 60, 360, "#1D2F66", 0, 'opacity=".18"')) + rect(252, 180, 34, 15, GELB_D, 7), 984, 0, -1)
    # Fensterbank vor den Vorhängen
    o += rect(226, 326, 532, 22, HOLZ_H, 7) + rect(226, 340, 532, 8, HOLZ, 4) + rect(242, 348, 500, 7, "#3A1C0A", 0, 'opacity=".14"')
    # Tisch
    o += rect(0, 374, B, 166, "#8F532E") + rect(0, 374, B, 14, "#B27443") + linie("M0 432H960M0 500H960", "#774222", 4) + linie("M40 410H210M730 458H900M80 474H170M790 406H860", "#A4663A", 3)
    # Ährenbund links
    o += schatten(250, 436, 76, 14, "#3A1C0A", .3)
    ae = "".join(d_aehre(x, 426, h, w) for x, h, w in ((254, 280, -25), (262, 326, -15), (270, 290, -6), (240, 250, -33), (270, 340, 3), (258, 262, 12), (246, 305, -9), (262, 236, 22)))
    o += ae + pfad("M236 384Q260 394 286 382L288 398Q262 410 236 400Z", ROT) + pfad("M262 402l-10 28l10 -6l8 8l2 -30Z", ROT_D) + kreis(262, 396, 9, ROT_D)
    # Brett
    o += schatten(500, 468, 260, 20, "#3A1C0A", .32)
    o += pfad("M306 398H716Q736 400 740 418L748 438Q750 454 730 456H280Q262 454 266 438L282 408Q288 398 306 398Z", "#FBDDA6") + pfad("M266 440Q264 454 280 456H730Q750 454 748 438V456Q746 470 730 470H282Q266 470 266 456Z", "#D9A35C") + linie("M310 412H560M330 442H460M640 446H710", "#E6BC7E", 3)
    # Brotlaib
    laib = pfad("M290 436C272 424 272 360 292 320C320 262 388 232 462 236C534 240 578 280 586 330L590 430Q576 446 540 446H330Q300 446 290 436Z", "#C47A30")
    o += schatten(450, 446, 170, 12, "#5A2A08", .3) + laib + in_form(laib, ell(470, 462, 230, 60, "#9C5620") + ell(378, 286, 100, 44, "#DC9544", -18) + ell(350, 270, 46, 17, "#F0B466", -26) + rect(270, 434, 340, 30, "#8A4A1C"))
    for x, y, a in ((352, 278, -34), (412, 260, -22), (474, 262, -8)):
        sch = pfad("M-9 -28C8 -12 14 12 8 40C-4 26 -14 0 -9 -28Z", "#F6D49A") + pfad("M-9 -28C2 -6 4 16 8 40C-4 26 -14 0 -9 -28Z", "#E2AE62")
        o += g(sch, x + 6, y + 10, 1.05, a + 62)
    z = random.Random(3); o += "".join(kreis(z.randint(318, 530), z.randint(252, 330), z.choice((1.5, 2, 2.6)), "#FFF6E0", 'opacity=".8"') for _ in range(46))
    # Anschnitt mit Krume
    def scheibe(x, y, s, w):
        kr = "M-52 84C-58 40 -62 6 -54 -28C-44 -74 -8 -94 22 -82C54 -68 62 -30 58 8L54 84Q52 92 42 92H-42Q-52 92 -52 84Z"
        kru = pfad(kr, "#FBE5B4")
        z = random.Random(int(x))
        loch = "".join(ell(z.randint(-36, 40), z.randint(-52, 70), z.randint(3, 8), z.randint(2, 5), "#E5C27E", z.randint(-30, 30)) for _ in range(22))
        return g(pfad(kr, "#B86F2A") + g(kru + in_form(kru, ell(46, 30, 34, 100, "#F3D597") + loch), 0, 4, .87), x, y, s, w)
    o += g(scheibe(0, 0, 1, 0), 556, 346, 1.08, -3)
    o += schatten(664, 440, 62, 9, "#5A2A08", .28) + scheibe(636, 374, .76, 9) + scheibe(676, 388, .72, 27)
    # offener Papiersack mit Mehl, darin steckt eine Holzschaufel; eine feine Mehlwolke
    basis = o; o = ""
    o += schatten(690, 510, 82, 13, "#3A1C0A", .32)
    o += ell(688, 390, 58, 17, "#B9976A")
    stiel = linie("M690 388L734 316", HOLZ, 19) + linie("M688 384L729 317", HOLZ_H, 5) + kreis(735, 314, 12, HOLZ) + kreis(731, 310, 4, HOLZ_H)
    blattf = "M668 372L704 394L690 420Q668 432 650 418Q642 404 650 394Z"
    o += stiel + pfad(blattf, HOLZ) + in_form(pfad(blattf, "#000"), pfad("M704 394L690 420Q668 432 650 418L720 380Z", HOLZ_D))
    berg = "M632 392C646 384 656 366 674 370C690 374 696 362 712 370C728 376 732 386 744 392Q690 418 632 392Z"
    o += pfad(berg, "#FFFDF6") + in_form(pfad(berg, "#000"), ell(742, 396, 46, 30, "#EBDFC6"))
    sack = "M630 390Q688 420 746 390C750 430 766 478 758 504Q756 512 744 512H634Q622 512 620 504C612 478 626 430 630 390Z"
    o += pfad(sack, "#E8D0A4") + in_form(pfad(sack, "#000"), rect(716, 380, 70, 150, "#CBAC7A") + linie("M642 420L634 486M732 424L744 490", "#D2B585", 4))
    o += linie("M630 390Q688 420 746 390", "#F6E6C4", 13)
    # Ährenzeichen auf dem Sack
    o += linie("M686 494V446", "#A5672F", 4) + "".join(ell(686 + q*8, y, 5, 10, "#A5672F", q*32) for y in (456, 470, 484) for q in (-1, 1)) + ell(686, 441, 5, 10, "#A5672F")
    o += schein(622, 362, 52, "#FFFFFF", .95) + schein(596, 344, 34, "#FFFFFF", .8) + schein(642, 344, 30, "#FFFFFF", .7)
    z = random.Random(5); o += "".join(kreis(z.randint(578, 652), z.randint(322, 386), z.choice((1.5, 2, 2.8)), "#FFFDF6") for _ in range(16))
    o = basis + g(o, 748 - 758*.9, 512*.1, .9)
    # Körner und Krümel
    o += "".join(ell(x, y, 7, 3.5, "#E9B44A", w) for x, y, w in ((196, 480, 20), (214, 494, -30), (232, 476, 60), (188, 506, -10), (420, 492, 30), (448, 508, -40)))
    o += "".join(ell(x, y, a, a*.6, "#E2AE62") for x, y, a in ((512, 482, 5), (528, 490, 3), (500, 498, 3.5), (362, 490, 4)))
    o += d_maus(330, 514, 1.0)
    return o

# ---------- Milch ----------
def d_butterblume(x, y, s=1, w=0):
    bl = "".join(ell(cos(a)*12, sin(a)*12, 12, 10, "#FFD728", a*180/pi) for a in [i*2*pi/5 - .3 for i in range(5)])
    return g(bl + "".join(linie(f"M0 0L{cos(a)*17:.1f} {sin(a)*17:.1f}", "#FFEE85", 2.5) for a in [i*2*pi/5 - .3 for i in range(5)]) + kreis(0, 0, 6.5, "#E8A50E") + kreis(-2, -2, 2, "#FFF3A8"), x, y, s, w)
def d_kuhkopf(x, y, s=1):
    F, FD, FH = "#A8602F", "#8A4A22", "#C27A45"; W, WD = "#FFF6E8", "#EBDCC4"
    def ohr(seite):
        o = pfad("M-62 -46C-98 -78 -150 -84 -184 -62C-168 -24 -116 -4 -66 -10Z", F if seite > 0 else FD)
        o += pfad("M-76 -44C-104 -64 -138 -68 -164 -56C-148 -34 -112 -24 -78 -26Z", "#E9A39A") + pfad("M-76 -44C-104 -64 -138 -68 -164 -56C-134 -56 -104 -48 -78 -34Z", "#D4857F")
        o += rect(-146, -34, 27, 31, "#F9C62E", 7) + kreis(-132.500, -28, 4, "#C9921A") + linie("M-141 -17h17M-141 -10h12", "#8A6510", 2.5)
        return g(o, 0, 0, seite)
    o = ohr(1) + ohr(-1)
    for q in (1, -1):
        horn = pfad("M-34 -86C-58 -92 -80 -108 -76 -140C-64 -122 -46 -114 -22 -110Z", "#F1E0B8" if q > 0 else "#DCC592") + pfad("M-76 -140C-72 -130 -68 -126 -62 -122L-74 -118Z", "#8E7048")
        o += g(horn, 0, 0, q)
    kopf = "M-72 -82C-44 -112 44 -112 72 -82C96 -54 92 -16 76 16C62 44 66 62 76 84L-76 84C-66 62 -62 44 -76 16C-92 -16 -96 -54 -72 -82Z"
    o += pfad(kopf, F)
    innen = pfad("M-12 -104C-20 -60 -16 -30 -26 0C-36 30 -56 50 -74 90H74C56 50 36 30 26 0C16 -30 22 -64 8 -104Z", W)
    innen += pfad("M28 -112C76 -50 66 0 40 40L60 100H120V-112Z", "#3A1A06", 'opacity=".17"') + ell(-58, -56, 20, 30, FH, 28)
    o += in_form(pfad(kopf, "#000"), innen)
    # Augen
    for q in (-1, 1):
        o += ell(q*51, -20, 19, 23, FD) + ell(q*50, -18, 13.5, 17, "#241318") + kreis(q*50 - 5, -26, 5.5, "#FFFFFF") + kreis(q*50 + 4, -11, 2.5, "#FFFFFF")
        o += linie(f"M{q*33} -38Q{q*52} -50 {q*70} -34M{q*66} -40l{q*9} -7M{q*57} -44l{q*6} -9M{q*46} -45l{q*2} -9", "#3A1E10", 4.5)
    # Schopf
    o += pfad("M-32 -92C-30 -118 -14 -126 -10 -108C-6 -130 16 -132 12 -110C22 -124 40 -114 30 -94C20 -74 8 -90 4 -76C-4 -92 -12 -70 -18 -86C-24 -82 -30 -84 -32 -92Z", FD) + linie("M-18 -96q4 -12 8 -14M4 -98q4 -14 10 -14", FH, 4)
    # Flotzmaul
    maul = "M-92 98C-92 62 -52 54 0 54C52 54 92 62 92 98C92 140 54 160 0 160C-54 160 -92 140 -92 98Z"
    o += pfad(maul, "#F3B4AC") + in_form(pfad(maul, "#000"), ell(44, 142, 84, 46, "#DF938E") + ell(-40, 74, 34, 13, "#FFD3CC", -12))
    for q in (-1, 1): o += ell(q*40, 94, 13, 18, "#8E4A4C", q*28) + ell(q*40 + q*2, 98, 8, 11, "#6B3236", q*28)
    o += linie("M-50 128Q0 152 50 126", "#9A5256", 5) + linie("M50 126q7 -1 10 -7", "#9A5256", 4)
    # Butterblume im Maul
    o += linie("M34 137C70 146 96 140 118 116", "#3E8A48", 6) + blatt(86, 139, 34, 9, 24, "#4FA85A", "#357F45") + d_butterblume(122, 110, 1.55, 10) + linie("M24 136q16 8 34 -2", "#9A5256", 5)
    return g(o, x, y, s)
def d_kanne(x, y, s=1):
    M, MD, MH = "#D5DEE6", "#A9B8C6", "#FFFFFF"
    koerper = "M-54 -4V-118C-54 -140 -30 -146 -28 -166V-180H28V-166C30 -146 54 -140 54 -118V-4Q54 4 44 4H-44Q-54 4 -54 -4Z"
    o = schatten(10, 6, 72, 12, "#12304A", .28) + linie("M-48 -130C-86 -134 -84 -70 -52 -66", MD, 11) + linie("M48 -130C86 -134 84 -70 52 -66", "#8E9FB0", 11)
    o += pfad(koerper, M) + in_form(pfad(koerper, "#000"), rect(14, -190, 60, 200, MD) + rect(38, -190, 20, 200, "#93A5B6") + rect(-38, -112, 9, 102, MH, 4) + rect(-22, -112, 4, 102, MH, 2) + ell(-30, -138, 14, 6, MH, -30))
    o += "".join(rect(-58, a, 116, 9, "#B7C5D2", 4) + rect(14, a, 44, 9, "#93A5B6", 4) for a in (-30, -114)) + rect(-37, -190, 74, 16, "#B7C5D2", 7) + rect(6, -190, 31, 16, "#93A5B6", 7) + rect(-24, -202, 48, 14, M, 6) + rect(-9, -212, 18, 12, MD, 5) + linie("M-30 -183H8", MH, 4)
    return g(o, x, y, s)

@bild("milch", (210, 0, 540, 540))
def d_milchtisch():
    d, v = verlauf([(0, "#63B8EE", 1), (1, "#D4F0FB", 1)]); o = d + rect(0, 0, B, H, v) + schein(120, 60, 240, "#FFF6CC", .9) + kreis(112, 66, 34, "#FFD85C") + wolke(236, 86, .8) + wolke(820, 70, 1.1) + wolke(926, 160, .6)
    o += huegel(270, "#A5D97E", 36, 2.2) + huegel(316, "#85C766", 24, .4)
    d0, baum = d_vorlage(laubbaum(0, 0)); o += d0 + baum(74, 296, .7) + baum(128, 300, .45) + baum(890, 292, .8) + baum(836, 300, .42)
    # ferne Kuh beim Grasen
    fk = "".join(rect(x, -12, 6, 22, f, 2) for x, f in ((-24, "#D9CBB2"), (-14, "#FFF6E8"), (10, "#D9CBB2"), (20, "#FFF6E8")))
    rk = rect(-32, -36, 62, 30, "#FFF6E8", 13)
    fk += linie("M-30 -30q-12 8 -9 26", "#7A4A2E", 3.5) + rk + in_form(rk, ell(-16, -34, 17, 13, "#A8602F") + ell(18, -18, 13, 12, "#A8602F")) + ell(-6, -7, 8, 5, "#F3B4AC")
    fk += g(rect(-9, -10, 19, 30, "#A8602F", 8) + rect(-7, 10, 15, 12, "#F3B4AC", 6) + linie("M-8 -5l-10 -4M10 -5l9 -5", "#A8602F", 6), 36, -18, 1, -34)
    o += schatten(196, 300, 42, 6, "#1C4A20", .25) + g(fk, 190, 290, 1.05)
    # Weidezaun
    o += "".join(rect(x, 290, 16, 90, HOLZ) + rect(x+9, 290, 7, 90, HOLZ_D) + pfad(f"M{x} 290l8 -9l8 9Z", HOLZ_H) for x in range(24, 960, 108)) + rect(0, 308, B, 11, HOLZ_H) + rect(0, 316, B, 4, HOLZ) + rect(0, 345, B, 11, HOLZ_H) + rect(0, 353, B, 4, HOLZ)
    o += rect(0, 372, B, 170, "#63B257")
    # Kuh: Rumpf hinter dem Tisch
    F, FD = "#A8602F", "#8A4A22"
    rumpf = "M304 440C300 320 330 236 420 208H548C650 232 682 320 678 440Z"
    innen = pfad("M290 300C350 270 390 310 382 360C376 400 320 392 290 420Z", "#FFF6E8") + pfad("M612 232C570 268 590 318 640 322C668 326 690 310 700 300V220Z", "#FFF6E8") + pfad("M446 250C460 300 450 340 420 440H552C520 370 516 310 524 250Z", "#FFF6E8") + pfad("M570 190C660 260 640 360 650 450H720V190Z", "#3A1A06", 'opacity=".18"')
    o += pfad(rumpf, F) + in_form(pfad(rumpf, "#000"), innen) + ell(486, 250, 90, 30, "#3A1A06", 0, 'opacity=".2"')
    # Halsband mit Glocke (schaut unter dem Kinn hervor)
    o += linie("M410 286Q486 368 562 286", "#C63E2C", 19) + linie("M414 284Q486 356 558 284", "#E9553D", 5)
    o += d_kuhkopf(486, 154, 1.04)
    gl = "M-13 -20C-13 -30 13 -30 13 -20L22 18Q24 26 0 26Q-24 26 -22 18Z"
    o += g(rect(-7, -34, 14, 12, "#B98B1E", 4) + pfad(gl, "#F9C62E") + in_form(pfad(gl, "#000"), rect(5, -40, 30, 80, "#D79E18")) + rect(-22, 15, 44, 7, "#D79E18", 3) + kreis(0, 28, 6, "#8A6510") + linie("M-9 -15L-13 10", "#FFF0A8", 4), 502, 354, 1.1, 6)
    # Tisch mit kariertem Tuch
    o += rect(130, 462, 34, 80, BRAUN) + rect(796, 462, 34, 80, BRAUN_D)
    tuch = "M178 390H782L852 468H108Z"
    o += schatten(480, 532, 380, 16, "#143A1A", .3)
    karo = "".join(pfad(f"M{480+(i*56)*.82:.0f} 390h23L{480+i*56*1.14+32:.0f} 470H{480+i*56*1.14:.0f}Z", "#3F86D8", 'opacity=".45"') for i in range(-7, 7)) + "".join(rect(90, yy, 790, hh, "#3F86D8", 0, 'opacity=".45"') for yy, hh in ((402, 14), (434, 17)))
    o += pfad(tuch, "#F4FAFF") + in_form(pfad(tuch, "#000"), karo)
    falte = "M108 468H852L848 502Q822 516 796 502Q762 488 728 504Q694 518 660 502Q626 488 592 504Q558 518 524 502Q490 488 456 504Q422 518 388 502Q354 488 320 504Q286 518 252 502Q218 488 184 504Q150 516 112 502Z"
    o += pfad(falte, "#DCEBFA") + in_form(pfad(falte, "#000"), "".join(rect(x, 460, 24, 70, "#3F86D8", 0, 'opacity=".5"') for x in range(120, 860, 66)) + rect(90, 480, 790, 13, "#3F86D8", 0, 'opacity=".4"'))
    # Milchkanne, Glas, Käse, Butter
    o += d_kanne(284, 438, 1.02)
    o += schatten(398, 456, 46, 9, "#12304A", .25) + d_milch(394, 454, 2.25)
    # Käsestück mit Löchern auf Brett
    o += schatten(652, 456, 110, 13, "#12304A", .25) + pfad("M550 436H742L754 452H538Z", HOLZ_H) + rect(538, 452, 216, 9, HOLZ, 4)
    keil = "M560 442V374L722 374V442Z"
    o += pfad("M560 374L668 312Q714 334 722 374Z", "#FFE288") + pfad(keil, "#F9C332") + in_form(pfad(keil, "#000"), rect(684, 300, 60, 160, "#E6A618")) + pfad("M668 312Q714 334 722 374", "none", 'stroke="#D99A1E" stroke-width="9"') + linie("M562 375H710", "#FFF1AE", 5)
    for a, b, r in ((584, 402, 14), (622, 428, 9), (646, 394, 17), (694, 418, 12), (584, 434, 6), (676, 384, 6)):
        o += ell(a, b, r, r*.9, "#D8961B") + ell(a - 2, b + 3, r*.76, r*.66, "#EDB02A")
    o += ell(640, 346, 14, 6, "#E9B52C", -12) + ell(682, 358, 8, 4, "#E9B52C", 10) + ell(608, 362, 7, 3.5, "#E9B52C")
    # Butter auf dem Teller, mit Messer
    o += schatten(496, 500, 92, 10, "#12304A", .22) + ell(490, 484, 86, 20, "#C9DDF2") + ell(490, 480, 86, 19, "#FFFFFF") + ell(490, 480, 66, 13, "#E4F0FB") + d_butter(486, 482, 1.6)
    o += g(rect(0, -5, 56, 11, ROT, 5) + pfad("M56 -6H112Q122 0 104 6H56Z", "#D5DEE6") + linie("M60 -3H104", "#FFFFFF", 2), 562, 496, 1, -9)
    # Vordergrund
    o += gras(80, 546, 1.3, "#3E9C50") + gras(900, 548, 1.4, "#3E9C50") + gras(200, 552, .9, "#3E9C50") + d_butterblume(70, 500, 1) + d_butterblume(890, 488, 1.1) + d_butterblume(920, 520, .8) + d_butterblume(120, 524, .8)
    return o

# ---------- Lebensmittel wertschätzen ----------
def d_stern(x, y, r, f="#FFE27A"):
    return pfad(f"M{x} {y-r}Q{x} {y} {x+r} {y}Q{x} {y} {x} {y+r}Q{x} {y} {x-r} {y}Q{x} {y} {x} {y-r}Z", f)

@bild("lebensmittel-wertschaetzen", (206, 0, 540, 540))
def d_wertschaetzen():
    d, v = verlauf([(0, "#3B2B63", 1), (1, "#7D5BAE", 1)]); o = d + rect(0, 0, B, H, v) + schein(480, 260, 370, "#FFE9A0", .65)
    # Scheinwerferkegel
    d, v = verlauf([(0, "#FFF4B8", .62), (1, "#FFF4B8", .12)])
    o += d + pfad("M440 -10H520L676 430H284Z", v) + pfad("M462 -10H498L582 430H378Z", "#FFF9D6", 'opacity=".14"')
    o += "".join(d_stern(x, y, r) for x, y, r in ((300, 96, 16), (340, 164, 8), (652, 74, 12), (690, 150, 7), (262, 180, 6), (620, 190, 9), (168, 60, 6), (800, 110, 8), (370, 52, 6)))
    # Vorhang links und rechts, oben eine Borte
    vo = pfad("M-10 -10H208C196 90 148 150 96 178C140 220 150 320 138 440H-10Z", "#6A2F72")
    falten = "".join(pfad(f"M{x} -10C{x+10} 80 {x-40} 150 {x-58} 180C{x-30} 250 {x-20} 340 {x-30} 440H{x-4}C{x+6} 320 {x-8} 240 {x-32} 180C{x+2} 140 {x+30} 70 {x+24} -10Z", "#8B4392") for x in (58, 118, 176))
    links = vo + in_form(vo, falten) + rect(76, 168, 46, 22, GELB, 10) + rect(86, 186, 8, 30, GELB_D, 4) + kreis(90, 220, 9, GELB)
    o += links + g(links, 960, 0, -1)
    o += pfad("M-10 -10H970V28" + "".join(f"Q{x-40} 62 {x-80} 28" for x in range(960, 0, -80)) + "Z", "#8B4392") + rect(0, 14, 960, 8, GELB)
    # Mülleimer hinten: zu, leer, eine Spinne hat schon ihr Netz gespannt
    eim = pfad("M266 254H356L348 414H274Z", "#B9C6D3")
    o += schatten(318, 414, 62, 9, "#1C0F30", .3) + eim + in_form(eim, rect(318, 240, 60, 190, "#8E9DAE") + rect(280, 262, 8, 140, "#E9EEF3", 4) + "".join(rect(x, 268, 4, 130, "#98A7B7", 2) for x in (300, 320, 338)))
    o += pfad("M258 256C260 222 362 222 364 256Z", "#D5DEE6") + pfad("M318 231C346 233 362 242 364 256H318Z", "#A9B8C6") + rect(256, 250, 110, 11, "#8E9DAE", 5) + rect(298, 222, 26, 11, "#8E9DAE", 5) + rect(292, 410, 38, 12, "#6E7E92", 4)
    o += linie("M262 260L228 300M262 260L236 318M262 260L262 326M240 288Q246 296 250 290Q254 300 262 300M230 298Q242 312 244 308Q250 320 262 316", "#E9E4F5", 1.8, 'opacity=".85"') + linie("M236 318V346", "#E9E4F5", 1.5) + kreis(236, 351, 7, "#1C1230") + linie("M231 348l-7 -4M231 353l-8 3M241 348l7 -4M241 353l8 3", "#1C1230", 2) + kreis(233.500, 349, 1.6, "#FFFFFF") + kreis(238.500, 349, 1.6, "#FFFFFF")
    # Tisch
    o += rect(0, 408, B, 132, "#D39552") + rect(0, 408, B, 13, "#F1C88F") + linie("M0 462H960M0 516H960", "#B4783B", 4) + linie("M60 440H190M790 494H920M560 530H690", "#E3AC6B", 3)
    o += ell(480, 450, 230, 42, "#FFE9A0", 0, 'opacity=".55"')
    # angeschnittenes Brot hinten rechts
    br = pfad("M580 416V358C562 340 580 310 618 308C650 290 718 296 738 326C764 334 764 356 750 366V416Q744 424 730 424H596Q582 424 580 416Z", "#C47A30")
    o += schatten(668, 424, 100, 11, "#4A2510", .3) + br + in_form(br, ell(704, 420, 100, 36, "#9C5620") + ell(668, 312, 52, 14, "#E29A48"))
    o += "".join(linie(f"M{a} 307q14 10 18 28", "#F2CB8A", 8) for a in (646, 678, 708))
    kr = pfad("M592 414V360C578 346 592 322 618 324C644 322 660 346 646 360V414Q642 420 632 420H604Q594 420 592 414Z", "#FBE5B4")
    o += pfad("M582 416V358C568 340 586 314 619 316C654 314 672 344 656 362V416Q650 426 636 426H600Q586 426 582 416Z", "#AE6624") + kr + "".join(ell(a, b, c, c*.65, "#E5C27E") for a, b, c in ((606, 340, 5), (630, 348, 3.5), (618, 364, 6), (604, 384, 3), (634, 382, 5), (612, 402, 4), (636, 404, 3), (624, 332, 3)))
    # Podest
    o += schatten(490, 472, 130, 16, "#4A2510", .35)
    o += pfad("M380 436V462Q480 494 580 462V436Z", "#8B4392") + pfad("M500 446V478Q546 474 580 462V436Z", "#6A2F72") + ell(480, 436, 100, 25, "#A55CAE") + ell(480, 434, 86, 19, "#C07FC6") + d_stern(480, 467, 11, GELB) + d_stern(428, 462, 7, GELB) + d_stern(532, 462, 7, "#E29A1E")
    # Krautlaub hinter der Krone
    def wedel(x, y, l, w, f):
        s = linie(f"M0 0Q6 {-l*.5:.0f} 0 {-l}", f, 7)
        for i in range(4):
            yy = -l*(.35 + i*.18); r = 17 - i*2
            s += blatt(1, yy, r*2.4, r*.6, -38, f, None) + blatt(-1, yy - 4, r*2.4, r*.6, -142, f, None)
        return g(s + blatt(0, -l + 8, 30, 9, -90, f, None), x, y, 1, w)
    o += wedel(466, 178, 120, -46, "#2F8F5B") + wedel(496, 178, 122, 44, "#24745A") + wedel(472, 176, 140, -18, "#3FA36C") + wedel(488, 176, 134, 16, "#4FB878")
    # die krumme Möhre mit zwei Beinen
    moehre = "M416 196C410 160 448 156 478 160C516 152 556 164 550 200C548 232 528 246 530 272C534 296 528 310 520 328C534 352 540 382 546 402C556 410 566 418 562 428C546 436 528 428 522 414C508 388 496 370 482 352C476 346 470 350 466 358C456 380 450 396 446 416C440 432 422 438 404 430C402 420 412 412 422 410C424 382 430 354 440 328C424 306 412 290 420 262C428 238 420 222 416 196Z"
    o += linie("M426 262C396 262 386 244 380 222", ORANGE_D, 13) + linie("M380 222l-12 -10M380 222l0 -16M380 222l10 -12", ORANGE_D, 6) + linie("M530 254C558 262 574 284 582 306", "#C95F12", 13) + linie("M582 306l-4 16M582 306l8 13M582 306l14 4", "#C95F12", 6)
    o += pfad(moehre, ORANGE) + in_form(pfad(moehre, "#000"), pfad("M514 150C536 200 500 250 514 290C520 320 500 330 512 352C526 376 530 410 548 440H600V150Z", ORANGE_D) + ell(440, 196, 9, 28, "#FFB466", 18) + ell(434, 290, 5, 20, "#FFB466", -30))
    o += linie("M422 214q14 6 26 4M548 218q-14 8 -24 5M430 296q14 6 22 3M524 300q-10 6 -20 4M444 368l18 5M518 380l-14 6M470 328q10 4 18 1", "#C95F12", 4.5)
    # Gesicht
    for x in (458, 510): o += ell(x, 228, 10, 13, "#2A1A20") + kreis(x - 3, 223, 4, "#FFFFFF") + kreis(x + 3, 232, 2, "#FFFFFF")
    o += linie("M446 210q10 -8 22 -3M500 207q12 -5 22 3", "#8A3D0A", 4.5) + ell(440, 250, 12, 7, "#E9553D", 0, 'opacity=".55"') + ell(528, 250, 12, 7, "#E9553D", 0, 'opacity=".55"')
    o += pfad("M464 248H504C502 280 466 280 464 248Z", "#7A2A2E") + pfad("M473 267Q484 258 496 267Q484 276 473 267Z", "#F58A72") + pfad("M467 248H501L500 254H468Z", "#FFFDF6")
    # Krone
    krone = "M442 166L432 108L460 132L483 94L506 132L534 108L524 166Q483 178 442 166Z"
    o += g(pfad(krone, GELB) + in_form(pfad(krone, "#000"), rect(494, 80, 60, 100, GELB_D) + linie("M444 130L452 160", "#FFF0B0", 6)) + pfad("M441 160Q483 172 525 160L524 170Q483 184 442 170Z", "#C9861A") + kreis(432, 106, 7, GELB_H) + kreis(483, 92, 8, GELB_H) + kreis(534, 106, 7, GELB) + ell(483, 150, 9, 11, ROT) + kreis(480, 146, 3, "#FFC1B0") + kreis(457, 153, 5.5, BLAU) + kreis(509, 153, 5.5, "#3FA36C"), 2, -1, 1, 4)
    # Restepfanne vorn links
    basis = o; o = ""
    o += schatten(302, 508, 120, 14, "#4A2510", .35)
    o += linie("M208 476L172 462", "#2B2440", 22) + linie("M192 470L172 462", "#8A5030", 22) + linie("M188 464L174 459", "#B06F45", 5)
    o += pfad("M196 470Q204 516 300 516Q396 516 404 470Z", "#3A3254") + ell(300, 470, 104, 32, "#57507A") + ell(300, 471, 92, 25, "#2B2440")
    essen = "".join(linie(f"M{x} {y}q14 -16 28 -2t24 0", "#F6CE63", 7) for x, y in ((222, 472), (262, 486), (318, 470), (286, 462), (338, 482)))
    essen += "".join(g(rect(-10, -9, 20, 18, f, 5) + rect(1, -9, 9, 18, f2, 3), x, y, 1, w) for x, y, f, f2, w in ((240, 462, ORANGE, ORANGE_D, 20), (356, 466, ORANGE, ORANGE_D, -25), (292, 478, ROT, ROT_D, 30), (260, 476, "#4FB878", "#2F8F5B", -10), (330, 492, "#4FB878", "#2F8F5B", 15), (372, 478, ROT, ROT_D, -5), (318, 458, "#E9C07A", "#C89A52", 40)))
    essen += "".join(kreis(x, y, 6, "#6FBF4A") + kreis(x - 2, y - 2, 2, "#B5E38F") for x, y in ((228, 480), (276, 458), (306, 490), (348, 476), (250, 488)))
    essen += ell(300, 460, 24, 11, "#FFFDF4", -6) + ell(303, 457, 9, 6, "#F9BC3C") + kreis(300, 455, 2.5, "#FFF0B0")
    o += essen + linie("M196 470A104 32 0 0 0 404 470", "#736B9C", 6) + linie("M268 436q-10 -14 0 -26t0 -24M320 434q-9 -13 0 -24t0 -20", "#FFFFFF", 5, 'opacity=".6"')
    o = basis + g(o, 34, 0)
    # fleckiger Apfel mit Pflaster
    ap = d_apfel(0, 0, 1, "#E9C23A", "#C99A20")
    fl = ell(-4, -2, 26, 14, ROT, -20, 'opacity=".55"') + "".join(ell(a, b, r, r*.8, "#8A5A24", 0, 'opacity=".8"') + ell(a, b, r*.45, r*.36, "#5F3A14") for a, b, r in ((-20, -18, 4), (-14, -9, 2.2), (15, -34, 3), (19, -14, 2), (-3, -40, 1.8)))
    pf = rect(-21, -6.5, 42, 13, "#F6C9A0", 6) + rect(-8, -6.5, 16, 13, "#FFE3C8", 2) + "".join(kreis(a, b, 1, "#C9946A") for a in (-16, -12, 12, 16) for b in (-2.500, 2.500))
    o += g(ap + in_form(pfad("M0 -44C-8 -54 -31 -50 -30 -24C-29 -6 -16 3 -8 1C-4 0 -2 -2 0 -2C2 -2 4 0 8 1C16 3 29 -6 30 -24C31 -50 8 -54 0 -44Z", "#000"), fl) + g(pf, 4, -20, 1, -28), 648, 508, 2.3)
    o += "" + "".join(kreis(x, y, 4, "#E2AE62") for x, y in ((566, 500), (580, 512), (722, 474)))
    return o


# ---------- Körper (Helfer mit e_) ----------

def e_grund(a, b, mitte=None):
    d, v = verlauf([(0, a, 1), (1, b, 1)]) if not mitte else verlauf([(0, a, 1), (.55, mitte, 1), (1, b, 1)])
    return d + rect(0, 0, B, H, v)
def e_glanz(x, y, a, b, w=-35, deck=.55): return ell(x, y, a, b, "#FFFFFF", w, f'opacity="{deck}"')
def e_arm(sx, sy, ex, ey, hx, hy, kl, haut, br=31, hb=21, hr=15):
    h = HAUT[haut][0]; mx, my = ex+(hx-ex)*.55, ey+(hy-ey)*.55
    return linie(f"M{r_(ex)} {r_(ey)}L{r_(hx)} {r_(hy)}", h, hb) + kreis(hx, hy, hr, h) + linie(f"M{r_(sx)} {r_(sy)}L{r_(ex)} {r_(ey)}L{r_(mx)} {r_(my)}", kl, br)

# ================= Körper und Sinne =================
@bild("koerper-sinne", (240, 0, 540, 540))
def e_sinne():
    o = e_grund("#FFD86B", "#FFF1C4")
    o += schein(480, 200, 420, "#FFFBE6", .95)
    o += "".join(pfad(f"M480 200L{480+cos(a-.07)*700:.0f} {200+sin(a-.07)*700:.0f}L{480+cos(a+.07)*700:.0f} {200+sin(a+.07)*700:.0f}Z", "#FFFFFF", 'opacity=".22"') for a in [i*pi/8 + .2 for i in range(16)])
    o += wolke(95, 90, .9) + wolke(880, 210, .75)
    o += huegel(372, "#C9DE6E", 38, 2.2) + huegel(424, "#A6CB56", 24, .6)
    for x, y, s in ((66, 386, .5), (128, 398, .38), (862, 372, .55), (916, 388, .4)): o += laubbaum(x, y, s, "#7FB24C", "#5F9438", "#A9CF6A")
    # Kind (Halbfigur, sitzt in der Wiese)
    cx, cy, s = 476, 446, 1.6
    P = lambda a, b: (cx + a*s, cy + b*s)
    o += mensch(cx, cy, s, 1, "braun", "kurz", (TUERKIS, TUERKIS_D), ((-92, -22, -103, -62), (92, -24, 126, -62)), blick=0)
    o += g(linie("M-36 -62H38M-40 -36H42M-40 -10H42M-38 16H40", "#8FD8D0", 9, 'opacity=".75"'), cx, cy, s)
    o += g(pfad("M-17 -93C-10 -80 10 -80 17 -93L22 -88C14 -70 -14 -70 -22 -88Z", GELB), cx, cy, s)
    # Kopf: große Augen, die zum Schmetterling schauen, Zunge, Sommersprossen
    hx, hy = P(0, -146)
    for sx in (-1, 1):
        ex = hx + sx*19*s
        o += ell(ex, hy-1, 16.5, 19, "#FFFDF6") + kreis(ex+5, hy+2, 12, "#4C7A8C") + kreis(ex+6, hy+2.500, 7.500, "#1F1A28") + kreis(ex+1.500, hy-3.500, 4.200, "#FFFFFF") + kreis(ex+9, hy+7, 2, "#FFFFFF")
        o += linie(f"M{ex-16} {hy-6}Q{ex} {hy-27} {ex+16} {hy-7}", "#4A2C1E", 4.500)
    o += pfad(f"M{hx-11} {hy+56}C{hx-13} {hy+78} {hx+17} {hy+78} {hx+15} {hy+54}Z", "#F0727E") + linie(f"M{hx+2} {hy+58}V{hy+68}", "#D4525F", 2.500)
    o += "".join(kreis(hx+a, hy+b, 2.600, "#C9835A") for a, b in ((-58, 20), (-48, 16), (-42, 27), (44, 27), (50, 16), (60, 21)))
    # Riechen: hohe Blüte lehnt sich an die Nase
    nx, ny = hx-56, hy+52
    o += linie(f"M300 540C290 420 300 320 {nx-6} {ny+10}", "#3E8A4A", 9) + blatt(299, 420, 66, 19, -148, GRUEN, GRUEN_D) + blatt(296, 392, 58, 17, -22, GRUEN, GRUEN_D)
    bl = "".join(g(pfad("M0 0C8 -20 36 -24 44 -8C48 0 48 0 44 8C36 24 8 20 0 0Z", "#F4719B") + pfad("M0 0C10 8 30 16 44 8C36 24 8 20 0 0Z", "#D9507F") + linie("M10 -1H30", "#FBAFC6", 3), 0, 0, 1, a) for a in range(-90, 270, 45))
    bl += kreis(0, 0, 17, GELB) + "".join(kreis(a, b, 2.600, "#C97D12") for a, b in ((-7, -4), (2, -8), (7, 1), (-2, 5), (-9, 6), (6, 9))) + e_glanz(-5, -8, 6, 3)
    o += g(bl, nx-16, ny+6, .84, -12)
    o += "".join(linie(f"M{hx-47+i*5} {hy+25+i*9}q7 -10 14 -5q7 5 13 -5", "#D9457A", 3.500, 'opacity=".8"') for i in (0, 1))
    # Haarwirbel
    o += pfad(f"M{hx-18} {hy-101}C{hx-20} {hy-128} {hx+8} {hy-136} {hx+22} {hy-124}C{hx+4} {hy-122} {hx+4} {hy-112} {hx+10} {hy-102}Z", "#7A4A2E") + linie(f"M{hx-44} {hy-84}Q{hx-20} {hy-98} {hx+6} {hy-92}", "#9A6440", 5)
    # Schmecken: Eis in der linken Hand
    ix, iy = P(-103, -62)
    waffel = pfad(f"M{ix-30} {iy-40}H{ix+30}L{ix+4} {iy+52}Q{ix} {iy+58} {ix-4} {iy+52}Z", "#E5A552")
    o += waffel + in_form(waffel, "".join(linie(f"M{ix-60+i*18} {iy-50}l70 110M{ix+60-i*18} {iy-50}l-70 110", "#B87526", 3.500) for i in range(7)) + rect(ix+8, iy-50, 40, 120, "#8A4F16", 0, 'opacity=".25"'))
    k1 = pfad(f"M{ix-40} {iy-44}C{ix-52} {iy-92} {ix+52} {iy-92} {ix+40} {iy-44}C{ix+34} {iy-30} {ix+22} {iy-44} {ix+12} {iy-36}C{ix+2} {iy-22} {ix-10} {iy-44} {ix-18} {iy-36}C{ix-28} {iy-26} {ix-36} {iy-34} {ix-40} {iy-44}Z", "#F56E8C")
    k2 = pfad(f"M{ix-31} {iy-74}C{ix-42} {iy-126} {ix+42} {iy-126} {ix+31} {iy-74}C{ix+20} {iy-62} {ix+10} {iy-72} {ix} {iy-66}C{ix-12} {iy-60} {ix-22} {iy-70} {ix-31} {iy-74}Z", "#FFF0CF")
    o += k1 + in_form(k1, ell(ix+36, iy-44, 30, 50, "#D94C70")) + e_glanz(ix-22, iy-66, 8, 5) + k2 + in_form(k2, ell(ix+32, iy-80, 24, 44, "#F1D7A4")) + e_glanz(ix-15, iy-103, 8, 5, -35, .9)
    o += "".join(linie(f"M{ix+a} {iy+b}l{c} {d}", f, 4) for a, b, c, d, f in ((-20, -100, 5, 3, ROT), (2, -108, 1, 6, BLAU), (14, -92, 5, -3, GRUEN), (-4, -88, 4, 4, ORANGE)))
    o += kreis(ix+2, iy+4, 24, HAUT[1][0]) + "".join(ell(ix-4, iy-11+i*13, 20, 7, HAUT[1][0]) + linie(f"M{ix-20} {iy-4.500+i*13}H{ix+10}", HAUT[1][1], 2.500) for i in range(3)) + ell(ix+20, iy-6, 9, 17, HAUT[1][1], 30)
    # Fühlen: Schmetterling auf der offenen Hand
    hx2, hy2 = P(126, -62); h, hd = HAUT[1]
    o += g(pfad("M-26 4C-20 -14 8 -12 24 -16C38 -20 46 -12 36 -4C30 2 30 12 18 18C0 28 -28 22 -26 4Z", h) + pfad("M-24 10C-6 20 16 12 34 -4C30 4 30 12 18 18C4 26 -18 24 -24 10Z", hd) + "".join(linie(f"M{a} {b}q10 -8 18 -12", h, 11) for a, b in ((14, -6), (20, 2))) + linie("M-6 -8q4 -14 16 -20", h, 12), hx2, hy2, 1.1)
    def fluegel(sx):
        ob = pfad("M0 0C10 -50 56 -76 78 -58C92 -42 70 -6 0 6Z", ORANGE); un = pfad("M0 6C34 0 62 8 58 32C52 58 14 44 0 6Z", "#F7A93B")
        return g(ob + in_form(ob, linie("M0 2C26 -24 48 -44 70 -54M2 4C30 -10 54 -18 82 -30", "#3A2430", 3.500) + kreis(58, -44, 13, "#3A2430") + kreis(58, -44, 6, "#8FD0FF") + kreis(76, -28, 4, CREME)) + linie("M0 0C10 -50 56 -76 78 -58C92 -42 70 -6 0 6", "#3A2430", 6) + un + in_form(un, kreis(36, 30, 8, "#3A2430") + kreis(36, 30, 3.500, CREME)) + linie("M0 6C34 0 62 8 58 32C52 58 14 44 0 6", "#3A2430", 5), 0, 0, sx)
    fl = fluegel(1) + fluegel(-.62) + ell(0, 8, 6, 26, "#3A2430") + kreis(0, -20, 8, "#3A2430") + linie("M-2 -24Q-12 -46 -22 -48M2 -24Q8 -48 20 -52", "#3A2430", 2.500) + kreis(-22, -48, 3.500, "#3A2430") + kreis(20, -52, 3.500, "#3A2430")
    o += g(fl, hx2+12, hy2-56, .9, 12)
    o += "".join(linie(d, "#E29A1E", 4) for d in (f"M{hx2+44} {hy2+4}q12 6 14 18", f"M{hx2+38} {hy2+20}q8 6 8 14", f"M{hx2-30} {hy2+28}q4 10 -2 18"))
    # Hören: Amsel singt auf einem Zweig ins Ohr
    o += linie("M980 214C880 196 780 206 668 190", BRAUN, 13) + linie("M760 201C736 184 720 180 706 168", BRAUN, 7)
    o += "".join(blatt(x, y, l, l*.3, w, "#7FB24C", "#5F9438") for x, y, l, w in ((706, 170, 40, -150), (734, 204, 46, 120), (808, 202, 54, -70), (842, 204, 48, 60), (888, 206, 56, -110)))
    vg = pfad("M36 -4L84 22L78 30L28 18Z", "#1F2338") + (k := pfad("M-38 -28C-34 -52 -4 -52 4 -30C28 -26 46 -8 44 10C28 30 -18 30 -32 8C-40 -4 -40 -16 -38 -28Z", "#343A58")) + in_form(k, ell(14, 26, 44, 18, "#232840") + e_glanz(-22, -36, 9, 5, -35, .25))
    vg += pfad("M-8 -10C18 -14 42 0 52 14C30 20 4 14 -8 -10Z", "#20253C") + linie("M4 -2Q22 2 36 12", "#4A5274", 3)
    vg += pfad("M-37 -36L-62 -44L-38 -28Z", GELB) + pfad("M-37 -28L-56 -20L-34 -22Z", GELB_D) + kreis(-22, -30, 7.500, GELB) + kreis(-22, -30, 4.800, "#161826") + kreis(-24, -32, 1.700, "#FFFFFF") + linie("M-6 22L-10 36M14 22L14 37", ORANGE_D, 4.500)
    o += g(vg, 686, 154, 1.02)
    note = lambda x, y, s, w, doppel: g((ell(-9, 16, 10, 7.500, NACHT, -20) + linie("M0 14V-18", NACHT, 4.500) + (ell(19, 10, 10, 7.500, NACHT, -20) + linie("M28 8V-24", NACHT, 4.500) + linie("M0 -18L28 -24", NACHT, 8) if doppel else linie("M0 -18q18 6 12 22", NACHT, 5))), x, y, s, w)
    o += note(640, 86, 1.05, -8, True) + note(592, 140, .72, -16, False) + note(714, 62, .8, 12, False)
    o += "".join(linie(f"M{594+i*16} {184+i*2}q-12 {18+i*5} 0 {36+i*10}", "#E29A1E", 4.500, f'opacity="{1-i*.25}"') for i in range(3))
    # Wiese vorn
    o += huegel(486, "#83B444", 14, 3.6) + huegel(522, "#669C36", 10, 1.4)
    for x, y, s in ((60, 540, 1.3), (230, 548, 1.1), (356, 556, 1), (560, 554, 1.15), (700, 546, 1), (890, 544, 1.35)): o += gras(x, y, s, "#4F862C")
    for x, y, h, sc, f, m in ((120, 540, 110, 1, "#FFFDF6", GELB), (196, 548, 70, .8, ROT, "#3A2430"), (262, 552, 84, .9, BLAU, GELB_H), (406, 560, 80, .9, "#FFFDF6", GELB), (482, 566, 66, .8, ORANGE, BRAUN_D), (566, 556, 88, .85, LILA_H, GELB), (648, 548, 112, 1.05, "#FFFDF6", GELB), (724, 556, 76, .85, ROT, "#3A2430"), (806, 544, 100, 1, BLAU, GELB_H), (880, 550, 72, .8, "#FFFDF6", GELB)):
        o += blume(x, y, h, sc, f, m, 7)
    # Zweiter Blick: Marienkäfer
    mk = ell(0, 0, 15, 12, ROT) + linie("M0 -12V12", NACHT, 2.500) + kreis(15, 0, 7, NACHT) + "".join(kreis(a, b, 2.600, NACHT) for a, b in ((-7, -5), (-6, 6), (5, -6), (6, 5)))
    return o + g(mk, 269, 410, 1, -30)

# ================= Zähne =================
@bild("zaehne", (218, 0, 540, 540))
def e_zaehne():
    o = rect(0, 0, B, H, "#5FC3C0")
    z = random.Random(5)
    for j in range(8):
        for i in range(13):
            x, y = i*88 - 60 + (44 if j % 2 else 0), j*72 - 20
            f = z.choice(("#62C6C2", "#5ABEBB", "#69CBC6", "#62C6C2"))
            o += rect(x+3, y+3, 82, 66, f, 9) + rect(x+10, y+9, 30, 5, "#FFFFFF", 2, 'opacity=".25"')
    o += schein(330, 130, 470, "#E6FFFA", .6)
    # Spiegel
    o += rect(212, 6, 560, 560, "#1F6A6E", 216, 'opacity=".3"') + rect(198, -2, 564, 560, "#FFFDF6", 220) + rect(210, 10, 540, 540, "#D5E2E4", 210) 
    innen = rect(220, 20, 520, 520, "#000", 202)
    d, v = verlauf([(0, "#CFF1EE", 1), (1, "#EEFBF4", 1)])
    s = d + rect(200, 0, 560, 560, v) + schein(380, 120, 320, "#FFFFFF", .9)
    H1, HD = "#F0BC92", "#DA9C70"; K, KD = "#8A4E2C", "#6A3820"
    # Schlafanzug
    pj = pfad("M250 540C262 476 330 446 408 436H552C630 446 698 476 710 540Z", GELB)
    s += pj + in_form(pj, "".join(rect(230+i*44, 420, 14, 130, "#F58A2C", 0, 'opacity=".55"') for i in range(12)) + rect(540, 420, 200, 130, "#8A4F00", 0, 'opacity=".16"'))
    s += pfad("M428 410H532V452C516 476 444 476 428 452Z", HD) + linie("M420 442Q480 490 540 442", "#FFFDF6", 12)
    # Haare hinten, Ohren
    s += pfad("M262 250C232 96 340 34 480 34C620 34 728 96 698 250C712 300 684 320 670 300H290C276 320 248 300 262 250Z", KD)
    for x, m, f in ((276, 1, H1), (684, -1, HD)):
        s += ell(x, 262, 34, 44, f) + linie(f"M{x+m*6} {240}q-{m*24} 6 -{m*16} 30q{m*4} 12 {m*16} 10", "#C9855C", 7)
    kopf = pfad("M282 214C282 98 370 62 480 62C590 62 678 98 678 214C682 330 640 448 480 462C320 448 278 330 282 214Z", H1)
    s += kopf + in_form(kopf, pfad("M606 40C662 150 668 330 560 480H720V40Z", HD) + ell(372, 130, 56, 26, "#FBD3AF", -32))
    # Pony
    pony = pfad("M272 250C250 100 346 30 486 34C626 36 714 114 688 250C676 204 666 180 648 160C634 172 604 172 578 158C582 144 580 132 574 124C538 156 470 176 398 164C408 152 412 142 412 132C380 160 340 172 312 170C292 190 280 214 272 250Z", K)
    s += pony + in_form(pony, pfad("M580 20C668 90 670 190 660 260H720V20Z", KD)) + linie("M340 108Q390 66 462 58M330 140Q352 118 376 108", "#B0713F", 9) + pfad("M466 46C452 24 488 8 524 30C500 30 496 36 504 46Z", K)
    s += kreis(622, 106, 15, ROT) + kreis(644, 122, 12, ROT_D) + kreis(618, 104, 5, "#FFC1B0")
    # Augen, Brauen (entspannt, Unterlid lacht mit)
    for x in (398, 562):
        m = 4 if x < 480 else -4
        auge = ell(x, 222, 28, 27, "#FFFDF6")
        s += auge + in_form(auge, kreis(x+m, 223, 19, "#4A7F55") + kreis(x+m, 224, 11.500, "#1F1A28") + kreis(x+m-7, 216, 6.500, "#FFFFFF") + kreis(x+m+7, 232, 3, "#FFFFFF") + pfad(f"M{x-34} 252Q{x} 226 {x+34} 252V270H{x-34}Z", H1))
        s += linie(f"M{x-30} 216Q{x} 184 {x+30} 216", "#4A2A1C", 8) + linie(f"M{x-20} 243Q{x} 236 {x+20} 243", HD, 4) + linie(f"M{x-28} 172Q{x} 158 {x+28} 170", KD, 10)
    # Nase, Wangen, Sommersprossen
    s += pfad("M476 244C470 262 456 272 462 281C470 292 494 290 500 280C490 282 478 280 478 270Z", HD) + ell(474, 268, 7, 5, "#FBD3AF", -30)
    s += ell(336, 298, 36, 24, "#F0806A", 0, 'opacity=".45"') + ell(626, 298, 34, 24, "#F0806A", 0, 'opacity=".45"')
    s += "".join(kreis(x, y, 4.500, "#C07A4C") for x, y in ((324, 274), (346, 266), (362, 280), (600, 278), (618, 266), (640, 276)))
    # Mund: breites, freundliches Lachen mit dichten Zahnreihen
    mp = "M356 308C398 322 440 327 480 327C520 327 562 322 604 308C598 368 550 406 480 406C410 406 362 368 356 308Z"
    mund = pfad(mp, "#8A2C38")
    oben = lambda x: 327 - 19*((x-480)/124)**2      # Oberlippe
    unten = lambda x: 406 - 62*((x-480)/118)**2     # Unterlippe
    m = ell(480, 394, 78, 30, "#EE7580") + linie("M480 372V392", "#D45866", 4)
    # obere Reihe: acht gleich breite Plätze, ein Schneidezahn fehlt
    for i in range(8):
        x0 = 356 + i*31; x1 = x0 + 30.200; y = oben((x0+x1)/2) + (30 if i not in (0, 7) else 22)
        if i == 3: continue
        t = pfad(f"M{r_(x0)} 290H{r_(x1)}V{r_(y-9)}Q{r_(x1)} {r_(y)} {r_(x1-9)} {r_(y)}H{r_(x0+9)}Q{r_(x0)} {r_(y)} {r_(x0)} {r_(y-9)}Z", "#FFFDF6")
        m += t + in_form(t, rect(x1-6, 290, 10, 80, "#DCE5E8"))
    # untere Reihe, ruhig und geschlossen
    for i in range(8):
        x0 = 384 + i*24; x1 = x0 + 23.400; mx = (x0+x1)/2; y = unten(mx) - 19
        t = pfad(f"M{r_(x0)} 440V{r_(y+7)}Q{r_(x0)} {r_(y)} {r_(x0+7)} {r_(y)}H{r_(x1-7)}Q{r_(x1)} {r_(y)} {r_(x1)} {r_(y+7)}V440Z", "#F7F3EA")
        m += t + in_form(t, rect(x1-5, y-3, 10, 80, "#DADDDD"))
    m += linie("M356 308C398 322 440 327 480 327C520 327 562 322 604 308", "#E8808A", 11)
    s += mund + in_form(mund, m) + linie(mp, "#D4626A", 11) + linie("M347 305q10 -2 16 9M613 305q-10 -2 -16 9", "#C9755E", 6)
    s += linie("M458 432q22 7 44 0", HD, 6)
    o += in_form(innen, s)
    # Spiegelglanz
    o += in_form(innen, pfad("M230 190L390 20H440L230 244Z", "#FFFFFF", 'opacity=".28"') + pfad("M230 280L254 254V290L230 318Z", "#FFFFFF", 'opacity=".28"'))
    # Zahnbürste mit Schaum, von der Faust gehalten
    vorher, o = o, ""
    st = "M524 385C560 380 590 384 620 402C660 424 690 446 780 476L768 506C690 486 650 468 606 432C580 410 556 404 524 405Z"
    stiel = pfad(st, ROT); o += schatten(600, 446, 70, 14, "#3A1010", .18)
    borsten = "".join(rect(516+i*11, 402, 9, 22, "#FFFFFF" if i % 2 else "#8FD0E8", 3) for i in range(7))
    o += borsten + rect(510, 386, 90, 21, ROT, 10) + stiel + in_form(stiel, pfad("M520 398C590 392 620 424 660 448C700 470 740 484 800 494V540H520Z", ROT_D)) + linie("M536 390H588C620 396 650 420 690 444", "#FF9C86", 5)
    schaum = ((508, 424, 9), (522, 429, 12), (582, 424, 11), (594, 430, 8), (504, 413, 6), (600, 418, 6), (516, 382, 7), (532, 378, 4.500))
    o += "".join(kreis(x, y, r, "#FFFFFF") + kreis(x+r*.25, y+r*.25, r*.62, "#DDF1F6") + kreis(x-r*.3, y-r*.32, r*.28, "#FFFFFF") for x, y, r in schaum)
    # Faust um den Griff: vier Finger davor, Daumen oben
    h, hd = HAUT[1]
    a = linie("M770 514L880 604", h, 74) + linie("M800 540L1000 700", GELB, 96) + linie("M826 540L1010 686", "#E29A1E", 34)
    a += pfad("M672 448C690 418 746 424 786 462C816 494 812 540 782 544C744 550 690 514 672 486C664 472 664 462 672 448Z", h)
    for i in range(4):
        x, y = 682 + i*26, 452 + i*13
        a += g(rect(-14, -30, 29, 66, h, 14) + rect(5, -24, 10, 54, hd, 5) + ell(-1, 25, 7, 8, "#F8D5B8"), x, y, 1, 18) 
    a += linie("M742 440C718 418 694 418 676 432", h, 27) + ell(678, 431, 9, 7, "#F8D5B8", -30) + linie("M740 455C722 440 706 436 690 440", hd, 4)
    o += g(a, -4, -6)
    buerste, o = g(g(o, -530, -424), 538, 397, .85, -7), vorher
    # Waschbecken-Ablage
    o += pfad("M-10 500C200 486 360 498 480 498C600 498 780 486 970 500V560H-10Z", "#FFFDF6") + pfad("M-10 524C200 512 400 522 480 522C600 522 780 512 970 524V560H-10Z", "#D5E2E4")
    # Milchzahn in der Dose
    o += schatten(286, 522, 66, 9, "#1F4A50", .25) + g(ell(0, -22, 46, 40, GELB) + ell(0, -22, 36, 31, GELB_D) + ell(-14, -40, 12, 6, GELB_H, -35), 252, 478, 1, -22)
    dose = pfad("M238 488V508C238 532 334 532 334 508V488Z", GELB)
    o += dose + in_form(dose, rect(304, 470, 50, 80, GELB_D) + rect(248, 496, 9, 30, GELB_H, 4)) + ell(286, 488, 48, 17, GELB_H) + ell(286, 489, 40, 12.500, "#B8352C") + ell(286, 492, 34, 9, ROT)
    o += g(pfad("M-17 -14C-17 -26 -6 -24 0 -21C6 -24 17 -26 17 -14C18 -2 14 4 12 12C11 18 6 16 5 10C4 4 -4 4 -5 10C-6 16 -11 18 -12 12C-14 4 -18 -2 -17 -14Z", "#FFFDF6") + pfad("M5 -22C17 -26 18 -12 16 -2L12 12C10 18 6 14 5 10C10 -2 10 -12 5 -22Z", "#DCD8CC"), 286, 478, 1.15, -12)
    o += "".join(pfad(f"M{x} {y-s}Q{x} {y} {x+s} {y}Q{x} {y} {x} {y+s}Q{x} {y} {x-s} {y}Q{x} {y} {x} {y-s}Z", "#FFFFFF") for x, y, s in ((322, 456, 15), (176, 90, 22), (808, 180, 18), (756, 40, 11)))
    # Becher mit zweiter Bürste und Zahnpasta
    o += schatten(150, 522, 70, 10, "#1F4A50", .25) + linie("M138 440L108 330", BLAU, 16) + rect(92, 306, 30, 36, BLAU, 10, 'transform="rotate(-15 107 324)"') + "".join(linie(f"M{118+i*2} {310+i*9}l18 -5", "#FFFFFF", 6) for i in range(3))
    becher = pfad("M104 420H196L184 516C180 528 120 528 116 516Z", "#F58A72"); o += becher + in_form(becher, rect(164, 400, 50, 140, ROT) + rect(100, 450, 110, 14, CREME) + rect(118, 420, 10, 100, "#FFC1B0"))
    o += ell(150, 420, 46, 10, "#FFC1B0") + ell(150, 421, 39, 7, "#B8473A")
    return o + buerste

# ================= Kochen =================
def e_schuerze(cx, cy, s, f, f2, tasche):
    p = pfad("M-27 -58H27L31 -28C50 -26 54 -18 54 -10L50 84H-50L-54 -10C-54 -18 -50 -26 -31 -28Z", f)
    return g(linie("M-27 -56Q-30 -82 -17 -93M27 -56Q30 -82 17 -93", f2, 7) + p + in_form(p, rect(16, -90, 60, 200, f2)) + linie("M-52 -12H52", f2, 6) + rect(-24, 2, 48, 30, f2, 8) + tasche, cx, cy, s)
def e_tuch(cx, cy, s, f, f2):
    y = cy - 146*s
    t = pfad("M-57 -22C-66 -68 -34 -88 0 -88C34 -88 66 -68 57 -22C30 -44 -30 -44 -57 -22Z", f)
    return g(t + in_form(t, pfad("M16 -100C44 -70 48 -40 42 0H80V-100Z", f2) + "".join(kreis(a, b, 4.500, CREME) for a, b in ((-40, -52), (-20, -70), (4, -56), (-6, -80), (26, -72), (38, -46), (-46, -36), (18, -42)))) + pfad("M50 -40C72 -56 90 -46 80 -30C70 -28 62 -32 54 -30ZM52 -32C70 -26 82 -10 70 -4C62 -10 56 -18 46 -26Z", f2) + kreis(53, -33, 9, f), cx, y, s)
def e_paprika(x, y, s, f=ROT, f2=ROT_D, h="#FFB7A3", w=0):
    p = pfad("M-38 -26C-30 -40 -12 -34 0 -28C12 -34 30 -40 38 -26C50 -6 40 40 22 44C14 46 8 38 0 40C-8 38 -14 46 -22 44C-40 40 -50 -6 -38 -26Z", f)
    return g(p + in_form(p, ell(34, 12, 30, 50, f2) + linie("M-10 -26C-18 0 -16 26 -10 38M14 -26C22 0 20 26 14 38", f2, 4)) + e_glanz(-24, -10, 6, 15, 18) + linie("M0 -28C0 -42 6 -46 12 -52", GRUEN_D, 9) + ell(0, -29, 14, 6, GRUEN), x, y, s, w)
def e_tomate(x, y, r):
    k = kreis(x, y, r, ROT)
    return k + in_form(k, ell(x+r*.7, y+r*.4, r*.85, r*1.1, ROT_D)) + e_glanz(x-r*.45, y-r*.4, r*.22, r*.14) + pfad(f"M{x} {y-r*.62}l{-r*.6} {-r*.15}l{r*.4} {-r*.1}l{-r*.1} {-r*.4}l{r*.34} {r*.25}l{r*.3} {-r*.3}l0 {r*.38}l{r*.45} 0l{-r*.38} {r*.25}z", GRUEN_D)
def e_moehre(x, y, s, w):
    p = pfad("M0 -17C40 -22 110 -10 150 0C110 10 40 22 0 17C-10 10 -10 -10 0 -17Z", ORANGE)
    kraut = "".join(linie(f"M-4 0Q{-30} {a*.4} {-62} {a}", GRUEN if a < 0 else GRUEN_D, 6) + ell(-62, a, 12, 8, GRUEN if a < 0 else GRUEN_D, a) + ell(-40, a*.6-6, 10, 6, GRUEN, a-20) for a in (-24, -2, 20))
    return g(kraut + p + in_form(p, rect(-20, 3, 200, 30, ORANGE_D)) + linie("M30 -15l6 10M66 -12l5 9M96 3l4 8", "#B9560E", 3.500), x, y, s, w)

@bild("kochen", (218, 0, 540, 540))
def e_kochen():
    o = rect(0, 0, B, H, "#F9C58A")
    for j in range(6):
        for i in range(14):
            x, y = i*74 - 20, j*74 - 16
            f = "#FDE7C4" if (i + j) % 2 else "#FBDDB0"
            if (i*7 + j*3) % 11 == 0: f = "#F7A35C"
            o += rect(x+3, y+3, 68, 68, f, 8) + rect(x+10, y+9, 24, 5, "#FFFFFF", 2.500, 'opacity=".5"')
    o += schein(440, 150, 440, "#FFF8E0", .85)
    # Fenster links mit Kräutern
    d, v = verlauf([(0, "#9FD3F0", 1), (1, "#E6F6EC", 1)])
    o += rect(24, 56, 184, 210, CREME, 14) + d + rect(38, 70, 156, 182, v, 6) + wolke(96, 122, .6) + pfad("M38 214C80 180 130 196 194 172V252H38Z", "#9CC96A") + rect(111, 70, 10, 182, CREME) + rect(38, 150, 156, 10, CREME) + rect(12, 262, 208, 18, HOLZ_H, 7) + rect(12, 273, 208, 8, HOLZ)
    for x, f in ((66, ROT), (162, BLAU)):
        o += "".join(blatt(x, 232, 40, 11, w, GRUEN if w < -90 else "#5DB56E", GRUEN_D) for w in (-160, -125, -90, -55, -20)) + pfad(f"M{x-24} 228H{x+24}L{x+18} 263H{x-18}Z", f) + rect(x-27, 224, 54, 11, CREME, 4)
    # Regal rechts mit Vorratsgläsern, Kellen an der Stange
    o += rect(742, 156, 230, 16, HOLZ, 6) + rect(742, 165, 230, 7, HOLZ_D)
    for x, h, f, d_ in ((762, 74, GELB, GELB_D), (828, 92, "#F6E7C8", "#E3CFA4"), (896, 66, ROT_H, ROT)):
        o += rect(x, 156-h, 52, h, "#FFFFFF", 12, 'opacity=".65"') + rect(x+5, 156-h*.66, 42, h*.66-5, f, 8) + rect(x+33, 156-h*.66, 14, h*.66-5, d_, 6) + rect(x+3, 146-h, 46, 16, HOLZ_D, 5) + rect(x+9, 164-h, 6, h-20, "#FFFFFF", 3, 'opacity=".8"')
    o += linie("M756 208H950", "#9AA6B0", 8)
    o += linie("M790 208V262", "#B8C2CA", 9) + pfad("M768 262H812C812 296 768 296 768 262Z", METALL_D) + linie("M848 208V254", HOLZ_D, 10) + ell(848, 276, 18, 26, HOLZ_H) + linie("M838 264v20M848 262v24M858 264v20", HOLZ, 4) + linie("M908 208V240", "#B8C2CA", 8) + "".join(linie(f"M908 238C{908+a} 252 {908+a} 292 908 298", "#9AA6B0", 3.500) for a in (-22, -8, 8, 22))
    # Kinder
    S = 1.32; lx, rx, cy = 348, 612, 392
    o += mensch(lx, cy, S, 3, "schwarz", "kurz", (BLAU, BLAU_D), ((-90, -24, -34, 6), (92, -28, 38, -8)), mund="lacht", blick=.3)
    o += e_schuerze(lx, cy, S, ROT, ROT_D, pfad("M0 26C-18 14 -12 2 0 10C12 2 18 14 0 26Z", CREME))
    o += e_tuch(lx, cy, S, ROT, ROT_D)
    o += g(e_arm(46, -60, 92, -28, 38, -8, BLAU_D, 3), lx, cy, S)
    o += mensch(rx, cy, S, 0, "rot", "zoepfe", (GRUEN, GRUEN_D), ((-90, -28, -30, -50), (88, -22, 52, -2)), mund="lacht", blick=-.3, brille=NACHT)
    o += e_schuerze(rx, cy, S, GELB, GELB_D, pfad("M-10 9H10V22C10 28 -10 28 -10 22Z", CREME) + linie("M10 11q8 2 0 9", CREME, 3.500))
    o += e_tuch(rx, cy, S, TUERKIS, TUERKIS_D)
    o += g(e_arm(-46, -60, -90, -28, -30, -50, GRUEN, 0) + e_arm(46, -60, 88, -22, 52, -2, GRUEN_D, 0), rx, cy, S)
    # Tischplatte
    o += rect(-10, 400, 990, 112, "#D99A5B") + rect(-10, 400, 990, 10, HOLZ_H) + linie("M20 436C200 430 330 444 520 436M560 488C700 480 820 494 950 486M60 492H220", HOLZ, 4, 'opacity=".6"')
    o += rect(-10, 506, 990, 40, HOLZ) + rect(-10, 506, 990, 9, HOLZ_H) + rect(-10, 528, 990, 14, HOLZ_D)
    # Brett, Paprika, Messer
    o += schatten(350, 474, 126, 12, "#5A2A08", .25) + rect(234, 398, 226, 70, HOLZ_H, 16) + rect(234, 456, 226, 14, "#D9A765", 7) + kreis(440, 418, 7, "#B87C3F") + linie("M262 424H330M300 448H400", "#DDB077", 3.500)
    o += e_paprika(300, 428, .86, w=-6)
    halb_ = pfad("M352 440C350 414 372 408 388 416C404 408 420 420 416 440C412 458 396 462 386 456C372 464 354 458 352 440Z", ROT)
    o += halb_ + pfad("M362 440C362 424 374 420 387 427C400 420 408 428 406 440C402 450 394 450 386 446C376 452 364 450 362 440Z", "#FFD9C2") + "".join(ell(x, y, 3.600, 2.600, "#FFF3C4", w) for x, y, w in ((376, 434, 20), (384, 440, -30), (392, 434, 50), (380, 444, 0), (394, 442, 20)))
    o += "".join(linie(f"M{x} 460q10 -12 22 -2", c, 8) for x, c in ((408, ROT), (426, ROT_D)))
    # Messer: Klinge schneidet, Griff liegt in der Hand (Finger davor)
    hx, hy = lx + 38*S, cy - 8*S
    o += pfad(f"M{hx-6} {hy+4}L{hx-4} {hy+22}C{hx-18} {hy+44} {hx-36} {hy+52} {hx-58} {hy+52}C{hx-44} {hy+34} {hx-28} {hy+14} {hx-6} {hy+4}Z", METALL) + linie(f"M{hx-4} {hy+22}C{hx-18} {hy+44} {hx-36} {hy+52} {hx-56} {hy+52}", "#9AA6B0", 4)
    o += linie(f"M{hx-9} {hy+15}L{hx+25} {hy-13}", NACHT, 16)
    h, hd = HAUT[3]
    o += "".join(ell(hx+a, hy+b, 8, 11.500, h, 40) + linie(f"M{hx+a-5} {hy+b+8}l8 -5", hd, 2.500) for a, b in ((-5, 5), (5, -3), (15, -11))) + ell(hx+1, hy-13, 13, 8, h, -40)
    # linke Hand hält die Paprika fest (Fingerkuppen)
    h3x, h3y = lx - 37*S, cy + 11*S
    o += g(e_arm(-46, -60, -90, -24, -37, 11, BLAU, 3), lx, cy, S)
    o += ell(h3x+2, h3y-2, 19, 16, h) + "".join(ell(h3x+a, h3y+b, 7, 13, h, -25) + linie(f"M{h3x+a+6} {h3y+b-6}q2 8 -2 14", hd, 2.500) for a, b in ((-9, 11), (3, 15), (15, 15)))
    # Herdplatte und Topf
    o += schatten(636, 476, 112, 13, "#5A2A08", .3) + rect(540, 438, 192, 38, NACHT, 12) + rect(540, 438, 192, 12, "#3A4F86", 6) + kreis(568, 462, 8, ROT_H) + kreis(596, 462, 8, METALL_D)
    topf = pfad("M560 352H712V430C712 444 700 448 686 448H586C572 448 560 444 560 430Z", "#5C8BE4")
    o += linie("M562 372H538V394H562M710 372H734V394H710", NACHT, 12) + topf + in_form(topf, rect(668, 340, 60, 120, BLAU_D) + rect(574, 350, 14, 100, BLAU_H, 7) + rect(550, 420, 180, 8, CREME, 0, 'opacity=".8"'))
    o += ell(636, 352, 80, 17, METALL_D) + ell(636, 353, 69, 12, "#D9542C") + "".join(ell(x, y, a, a*.55, f) for x, y, a, f in ((610, 352, 10, ORANGE), (658, 356, 9, GRUEN), (684, 351, 8, GELB), (636, 359, 9, ROT_H), (592, 354, 6, GELB)))
    # Kochlöffel in der Hand
    lhx, lhy = rx - 30*S, cy - 50*S
    o += linie(f"M{lhx-12} {lhy-30}L632 354", HOLZ_H, 12) + linie(f"M{lhx-10} {lhy-26}L634 354", HOLZ, 4) + ell(lhx-13, lhy-31, 9, 9, HOLZ_H)
    o += kreis(lhx, lhy, 19.500, HAUT[0][0]) + "".join(linie(f"M{lhx-17} {lhy-7+i*9}q10 5 20 -2", HAUT[0][1], 3) for i in range(3))
    for x, y, s_ in ((688, 338, .8), (706, 326, 1), (728, 344, .6)):
        o += g(linie("M0 0C-22 -26 20 -44 0 -72C-18 -98 12 -108 4 -132", "#FFFFFF", 11, 'opacity=".75"'), x, y, s_*.9)
    # Vorn: Waage, Gemüse, Eier
    o += schatten(516, 524, 66, 8, "#4A2008", .3) + pfad("M462 522L476 462H556L570 522Z", "#F58A72") + pfad("M530 462H556L570 522H540Z", ROT) + kreis(516, 494, 25, CREME) + "".join(linie(f"M{516+cos(a)*17:.0f} {494+sin(a)*17:.0f}L{516+cos(a)*22:.0f} {494+sin(a)*22:.0f}", NACHT, 3) for a in [i*pi/4 for i in range(8)]) + linie("M516 494L528 482", ROT, 4) + kreis(516, 494, 4.500, NACHT)
    schale = pfad("M466 444H566C560 464 536 470 516 470C496 470 472 464 466 444Z", METALL)
    o += rect(508, 462, 16, 8, METALL_D) + e_tomate(496, 438, 17) + e_tomate(530, 436, 19) + schale + in_form(schale, rect(530, 430, 60, 60, METALL_D)) + ell(516, 444, 50, 4, "#FFFFFF")
    o += schatten(250, 522, 100, 9, "#4A2008", .25) + e_moehre(214, 494, .8, 8) + e_moehre(208, 516, .72, -5)
    brok = "".join(kreis(a, b, c, f) for a, b, c, f in ((-24, -22, 20, "#3F8F52"), (22, -22, 20, "#2F7844"), (0, -36, 24, "#4FA66B"), (-6, -16, 18, "#3F8F52"), (14, -12, 14, "#2F7844")))
    o += schatten(696, 526, 110, 9, "#4A2008", .25) + g(pfad("M-10 -14L-14 30H14L10 -14Z", "#B9D98A") + brok + "".join(kreis(a, b, 3, "#8CCB83") for a, b in ((-28, -28), (-8, -44), (4, -30), (-16, -18), (8, -46))), 632, 496, 1.05)
    o += e_paprika(712, 492, .9, GELB, GELB_D, GELB_H, 10) + "".join(ell(x, y, 15, 19, "#FFF6E4", w) + ell(x+5, y+4, 8, 13, "#EBD9B4", w) for x, y, w in ((770, 505, 70), (800, 512, 100)))
    o += e_paprika(124, 468, 1, GRUEN, GRUEN_D, GRUEN_H, -8) + e_tomate(868, 476, 30) + e_tomate(920, 488, 26)
    return o

# ================= Mein Körper (Nein sagen) =================
@bild("mein-koerper", (212, 0, 540, 540))
def e_nein():
    o = e_grund("#2E2158", "#4A3479", "#43306E")
    cx, cy = 480, 272
    for r, f in ((600, "#3D2B6B"), (500, "#4B3680"), (410, "#5C4594"), (330, "#765CAA")): o += kreis(cx, cy, r, f)
    o += schein(cx, cy, 360, "#FFE9A0", .95)
    # Boden
    o += ell(480, 560, 640, 90, "#35255F") + ell(480, 500, 210, 30, "#FFE6A8", 0, 'opacity=".55"') + ell(480, 502, 130, 17, "#2E2158", 0, 'opacity=".45"')
    # Schutzblase hinten
    R = 244
    i = neu_id()
    o += f'<radialGradient id="{i}"><stop offset=".7" stop-color="#FFE9A6" stop-opacity="0"/><stop offset=".93" stop-color="#FFE08A" stop-opacity=".45"/><stop offset="1" stop-color="#FFFFFF" stop-opacity=".8"/></radialGradient>' + kreis(cx, cy, R, f"url(#{i})")
    o += kreis(cx, cy, R, "#FFE9A0", 'opacity=".5"') + schein(cx, cy-30, 200, "#FFFBEA", .9)
    # Kind: fester, breiter Stand
    S = 1.12; wy = 318
    P = lambda a, b: (cx + a*S, wy + b*S)
    jeans, jd = "#3F5FA8", "#2F4885"
    bein = pfad("M-48 18H48L60 150H24L0 62L-24 150H-60Z", jeans) 
    o += g(bein + in_form(bein, pfad("M0 18H70V160H0Z", jd)) + pfad("M-62 146H-22L-24 170H-84C-84 154 -72 148 -62 146Z", ROT) + pfad("M62 146H22L24 170H84C84 154 72 148 62 146Z", ROT_D) + rect(-84, 164, 60, 8, CREME, 4) + rect(24, 164, 60, 8, SAND, 4), cx, wy, S)
    k = mensch(0, 0, 1, 2, "schwarz", "locken", (GELB, GELB_D), ((-46, -60, -46, -60), (92, -24, 56, 14)), mund="ruhig")
    o += g(in_form(rect(-200, -300, 400, 336, "#000"), k), cx, wy, S)
    o += g(rect(-52, 22, 104, 14, "#8A4F2A", 4) + rect(-10, 20, 20, 18, METALL, 4), cx, wy, S)
    # entschlossene Brauen, fester Mund
    hx, hy = P(0, -146)
    for m in (-1, 1): o += linie(f"M{hx+m*10*S} {hy-15*S}Q{hx+m*19*S} {hy-21*S} {hx+m*29*S} {hy-19*S}", "#1C171E", 6.500)
    # Herz auf dem Pulli
    o += g(pfad("M0 24C-36 0 -30 -30 -13 -30C-6 -30 -2 -26 0 -20C2 -26 6 -30 13 -30C30 -30 36 0 0 24Z", ROT) + pfad("M0 24C36 0 30 -30 13 -30C24 -20 26 -2 0 24Z", ROT_D) + e_glanz(-15, -18, 7, 4.500), cx+29, wy-41, 1.05)
    # Stopp-Hand: rechte Hand des Kindes, Handfläche zu uns, Daumen zur Körpermitte
    h, hd = HAUT[2]; hl = "#DDA87C"
    sx, sy = P(-48, -66)
    ex, ey = P(-92, -22)
    gx, gy = 352, 282   # Handwurzel
    armf = pfad("M438 224C406 234 346 268 308 306C312 340 336 360 368 362C398 344 420 306 446 296Z", GELB)
    o += armf + in_form(armf, pfad("M452 270C424 300 400 340 350 362L370 390L470 330Z", GELB_D)) + linie("M404 286q-14 18 -10 38", GELB_D, 4)
    hand_ = ""
    finger = lambda x, y, l, b, w: g(rect(-b/2, -l, b, l+20, h, b/2) + in_form(rect(-b/2, -l, b, l+20, "#000", b/2), rect(b*.2, -l-4, b, l+30, hd)) + ell(-b*.05, -l+13, b*.27, 9, "#E3AD83") + linie(f"M{-b*.3} {-l*.52}q{b*.3} 4 {b*.6} 0", hd, 3), x, y, 1, w)
    # kleiner Finger, Ringfinger, Mittelfinger, Zeigefinger (von außen nach innen)
    hand_ += finger(-40, -42, 66, 27, -13) + finger(-14, -52, 90, 29, -4) + finger(17, -54, 98, 30, 3) + finger(46, -48, 86, 30, 10)
    # Daumen
    daumen = pfad("M30 10C54 6 66 -12 76 -40C82 -56 108 -50 104 -30C96 6 80 40 44 52Z", h)
    hand_ += daumen + in_form(daumen, pfad("M104 -30C96 6 80 40 40 54L44 36C74 26 90 0 96 -46Z", hd)) + ell(90, -38, 7.500, 10, "#E3AD83", 22)
    ball = pfad("M-54 -46C-30 -66 40 -70 60 -46C66 -20 62 20 40 48C20 64 -20 64 -38 46C-54 22 -58 -20 -54 -46Z", h)
    hand_ += ball + in_form(ball, ell(70, 20, 40, 80, hd) + ell(24, 18, 27, 36, "#D59A6C", 34) + ell(-18, -20, 34, 24, hl))
    hand_ += linie("M-40 -26C-18 -16 12 -18 34 -36", "#A86C43", 4) + linie("M-38 -6C-20 6 0 8 16 -2M44 -20C20 -4 12 22 20 46", "#A86C43", 4)
    armel = pfad("M-42 44C-20 60 22 60 44 44L48 66C20 84 -20 84 -46 66Z", GELB_D)
    o += g(hand_ + armel, gx-2, gy-30, .98, -5)
    # Blase vorn: Rand, Glanzbögen, Funken
    o += f'<circle cx="{cx}" cy="{cy}" r="{R}" fill="none" stroke="#FFF3C4" stroke-width="22" opacity=".25"/><circle cx="{cx}" cy="{cy}" r="{R}" fill="none" stroke="#FFFDF0" stroke-width="7"/>'
    o += linie(f"M{cx-212} {cy-60}C{cx-190} {cy-138} {cx-132} {cy-190} {cx-66} {cy-212}", "#FFFFFF", 15, 'opacity=".85"') + linie(f"M{cx-222} {cy-22}v2", "#FFFFFF", 15, 'opacity=".85"') + linie(f"M{cx+214} {cy+66}C{cx+194} {cy+132} {cx+150} {cy+176} {cx+96} {cy+204}", "#FFE9A6", 9, 'opacity=".8"')
    stern = lambda x, y, s, f="#FFF6D0": pfad(f"M{x} {y-s}Q{x} {y} {x+s} {y}Q{x} {y} {x} {y+s}Q{x} {y} {x-s} {y}Q{x} {y} {x} {y-s}Z", f)
    o += "".join(stern(x, y, s) for x, y, s in ((300, 100, 17), (676, 122, 23), (722, 300, 12), (254, 380, 11), (654, 52, 10), (130, 140, 14), (840, 250, 17), (90, 360, 10), (864, 90, 9), (182, 56, 8), (790, 420, 11)))
    # von außen prallt etwas ab
    for x, y, m in ((206, 190, -1), (756, 200, 1), (222, 420, -1), (744, 410, 1)):
        o += linie(f"M{x+m*8} {y}l{m*30} -12M{x+m*10} {y+16}l{m*34} 2M{x+m*4} {y+31}l{m*24} 16", "#B9A2DC", 6, 'opacity=".8"')
    return o

# ================= Erste Hilfe =================
def e_teddy(x, y, s, extra=""):
    """sitzender Teddy, (x, y) = Mitte unten, etwa 170 hoch"""
    T, TD, TH = "#C78A4E", "#A66B35", "#EFCB98"
    ohr = lambda a, f: kreis(a, -150, 22, f) + kreis(a, -150, 11, TH)
    o = ohr(-40, T) + ohr(40, TD)
    r = ell(0, -48, 48, 52, T); o += r + in_form(r, ell(40, -34, 36, 64, TD)) + ell(0, -42, 28, 33, TH)
    for m, f in ((-1, T), (1, TD)):
        o += ell(m*48, -62, 18, 34, f, m*-38)
        o += ell(m*42, -20, 27, 22, f, m*14) + ell(m*48, -18, 14, 14, TH) + "".join(kreis(m*48+a, -36+b, 4, TH) for a, b in ((-10, 2), (0, -2), (10, 2)))
    k = ell(0, -114, 52, 46, T); o += k + in_form(k, ell(46, -108, 34, 56, TD) + e_glanz(-24, -142, 14, 8, -35, .2))
    o += ell(0, -98, 26, 21, TH) + ell(0, -108, 10, 7, "#3A2418") + linie("M0 -102V-94M-10 -90Q-4 -86 0 -94Q4 -86 10 -90", "#3A2418", 3.500)
    o += kreis(-20, -122, 6, "#241815") + kreis(20, -122, 6, "#241815") + kreis(-22, -124, 2, "#FFFFFF") + kreis(18, -124, 2, "#FFFFFF")
    return g(o + extra, x, y, s)
def e_pflaster(x, y, w, s=1, punkte=True):
    p = rect(-46, -15, 92, 30, "#EDB27E", 15)
    return g(p + in_form(p, rect(-50, 3, 100, 20, "#D99861")) + rect(-16, -15, 32, 30, "#F9DCB8", 4) + ("".join(kreis(a, b, 2, "#B9763F") for a in (-35, -26, 26, 35) for b in (-5, 5)) if punkte else ""), x, y, s, w)

@bild("erste-hilfe", (190, 0, 600, 540))
def e_hilfe():
    o = e_grund("#A9D8F5", "#DDF1FB")
    o += schein(470, 220, 430, "#FFFFFF", .95)
    # Wand: Fenster links, Wandhaken rechts
    d, v = verlauf([(0, "#7FC1EE", 1), (1, "#D4F0FA", 1)])
    o += g(rect(30, 50, 170, 200, "#FFFDF6", 14) + d + rect(44, 64, 142, 172, v, 6) + wolke(100, 110, .55) + laubbaum(150, 236, .66) + rect(110, 64, 10, 172, "#FFFDF6") + rect(20, 246, 190, 14, "#FFFDF6", 7), -24, 0)
    o += rect(790, 66, 130, 130, "#FFFDF6", 18) + rect(798, 74, 114, 114, "#2F9A66", 12) + rect(840, 90, 30, 82, "#FFFDF6", 4) + rect(814, 116, 82, 30, "#FFFDF6", 4)
    # Tisch
    o += rect(0, 420, B, 120, "#E2A868") + rect(0, 420, B, 12, HOLZ_H) + linie("M30 470C200 462 300 480 470 472M600 500C720 492 830 508 940 498M80 520H260", HOLZ, 4, 'opacity=".55"')
    # Koffer: Deckel steht offen, weißes Kreuz auf Grün
    o += schatten(484, 468, 200, 17, "#4A1A10", .3)
    deckel = pfad("M340 120Q342 104 358 104H606Q622 104 624 120L636 322H328Z", ROT)
    o += linie("M436 108V92Q436 76 454 76H510Q528 76 528 92V108", ROT_D, 17) + deckel + in_form(deckel, pfad("M560 90H660V340H580Z", ROT_D)) + linie("M352 132L345 290", ROT_H, 8)
    o += kreis(482, 210, 74, "#FFFDF6") + kreis(482, 210, 65, "#2F9A66") + in_form(kreis(482, 210, 65, "#000"), rect(482, 130, 90, 170, "#24745A")) + rect(468, 166, 28, 88, "#FFFDF6", 4) + rect(438, 196, 88, 28, "#FFFDF6", 4)
    o += pfad("M328 322H636L646 352H318Z", "#8E2A20") + pfad("M338 326H626L632 346H332Z", "#FBE9E2")
    # Inhalt, steckt im Koffer
    rolle = lambda x, y, r, l: rect(x-r, y-l, 2*r, l+20, "#FFFDF6", 8) + rect(x+r*.3, y-l, r*.7, l+20, "#DCE4E8", 6) + ell(x, y-l, r, r*.34, "#FFFFFF") + ell(x, y-l, r*.55, r*.19, "#DCE4E8") + ell(x, y-l, r*.22, r*.08, "#9AA9B2") + "".join(linie(f"M{x-r+6} {y-l+q}Q{x} {y-l+q+8} {x+r-6} {y-l+q}", "#D3DCE1", 3) for q in (18, 34, 50))
    o += rolle(386, 350, 34, 66) + rolle(446, 356, 24, 46)
    # Verbandschere
    sch = linie("M0 0L-20 62M2 0L26 60", METALL_D, 12) + pfad("M-7 4L2 -74C6 -84 16 -80 14 -70L8 6Z", METALL) + pfad("M7 4L-8 -66C-10 -74 -2 -78 2 -70L12 0Z", "#AFBBC4") + kreis(1, 0, 7, "#6E7A86") + kreis(1, 0, 3, METALL)
    sch += f'<ellipse cx="-27" cy="80" rx="17" ry="22" fill="none" stroke="#3B5FB8" stroke-width="11" transform="rotate(22 -27 80)"/><ellipse cx="34" cy="78" rx="17" ry="22" fill="none" stroke="#5C8BE4" stroke-width="11" transform="rotate(-24 34 78)"/>'
    o += g(sch, 514, 326, .92, 12)
    o += g(rect(-28, -66, 56, 100, "#8FD3AE", 8) + rect(10, -66, 18, 100, "#63BD86", 8) + rect(-28, -52, 56, 14, "#FFFDF6") + e_pflaster(0, -4, 0, .5, False), 580, 340, 1, 8)
    korb = pfad("M318 352H646V448Q646 466 628 466H336Q318 466 318 448Z", ROT)
    o += korb + in_form(korb, rect(570, 340, 100, 140, ROT_D) + rect(300, 438, 360, 40, "#8E2A20", 0, 'opacity=".35"')) + rect(318, 352, 328, 13, ROT_H, 5) + rect(352, 390, 60, 34, METALL, 8) + rect(362, 400, 40, 14, METALL_D, 6) + rect(552, 390, 60, 34, METALL_D, 8) + rect(562, 400, 40, 14, "#9AA6B0", 6)
    o += e_pflaster(482, 408, -18, 1.05) + linie("M336 378V430", ROT_H, 8)
    # Telefon mit Notruf 112
    o += schatten(676, 500, 80, 11, "#4A1A10", .3)
    tel = rect(-64, -262, 128, 262, NACHT, 22)
    tel += rect(40, -262, 40, 262, NACHT_D, 0) if False else in_form(rect(-64, -262, 128, 262, "#000", 22), rect(30, -270, 60, 280, NACHT_D))
    tel += rect(-54, -250, 108, 238, "#EAF7EE", 12) + rect(-18, -250, 36, 10, NACHT, 5) + rect(-54, -250, 108, 66, "#2F9A66", 12) + rect(-54, -200, 108, 18, "#2F9A66")
    tel += g(pfad("M-20 -16C-14 -24 -8 -22 -4 -12C-2 -6 -8 -4 -8 -1C-4 8 2 14 11 18C14 18 16 10 22 12C32 16 34 20 28 26C18 36 4 30 -8 20C-20 8 -30 -6 -20 -16Z", "#FFFDF6"), -2, -214, .95)
    tel += wort("112", 0, -116, 50, ROT)
    tel += kreis(0, -58, 29, "#35B56F") + g(pfad("M-20 -16C-14 -24 -8 -22 -4 -12C-2 -6 -8 -4 -8 -1C-4 8 2 14 11 18C14 18 16 10 22 12C32 16 34 20 28 26C18 36 4 30 -8 20C-20 8 -30 -6 -20 -16Z", "#FFFDF6"), -1, -59, .72)
    tel += pfad("M-54 -100L24 -250H54V-230L-30 -12H-54Z", "#FFFFFF", 'opacity=".22"')
    o += g(tel, 676, 498, 1, 5)
    o += "".join(linie(d_, "#3B5FB8", 7) for d_ in ("M752 262q22 18 16 46", "M772 246q34 28 24 72"))
    # Teddy mit Kopfverband
    verband = pfad("M-51 -128C-30 -146 26 -156 50 -134C52 -126 52 -118 50 -112C24 -134 -24 -130 -51 -108C-53 -114 -53 -122 -51 -128Z", "#FFFDF6")
    ex = g(verband + in_form(verband, ell(46, -124, 24, 40, "#DCE4E8")) + linie("M-48 -118C-20 -136 20 -142 49 -122", "#D3DCE1", 3)
    + pfad("M46 -136L68 -150L66 -132ZM48 -130L72 -124L56 -114Z", "#FFFDF6") + kreis(48, -130, 8, "#DCE4E8"), 0, -10) + e_pflaster(-44, -20, -34, .42, False)
    o += schatten(296, 514, 92, 12, "#4A1A10", .3) + e_teddy(294, 510, 1.14, ex)
    # Vorn: Verbandrolle mit abgerollter Bahn, Pflaster, Thermometer
    band = pfad("M452 506C500 488 540 530 592 510L604 528C548 552 502 512 458 532Z", "#FFFDF6")
    o += schatten(432, 532, 52, 7, "#4A1A10", .25) + band + in_form(band, pfad("M452 522C500 504 544 546 604 520V560H452Z", "#DCE4E8"))
    o += kreis(432, 500, 32, "#FFFDF6") + in_form(kreis(432, 500, 32, "#000"), ell(452, 512, 28, 34, "#DCE4E8")) + linie("M432 500a6 6 0 0 1 9 5a13 13 0 0 1 -22 2a19 19 0 0 1 24 -26", "#B9C6CE", 3.500)
    o += e_pflaster(626, 508, 22, .9) + e_pflaster(820, 470, -30, .9) + e_pflaster(860, 506, 14, .9)
    o += g(rect(-70, -9, 140, 18, "#5C8BE4", 9) + rect(-44, -5, 44, 10, "#EAF7EE", 3) + rect(68, -5, 20, 10, METALL_D, 5), 120, 500, 1, -12)
    return o

# ================= Skelett und Bewegung =================
def e_bein(x1, y1, x2, y2, w, f="#F1FAFF", f2="#B9D8EE", kopf=.78):
    """Röhrenknochen mit verdickten Gelenkenden"""
    dx, dy = x2-x1, y2-y1; l = math.hypot(dx, dy); nx, ny = -dy/l*w*.45, dx/l*w*.45
    o = linie(f"M{r_(float(x1))} {r_(float(y1))}L{r_(float(x2))} {r_(float(y2))}", f, w)
    for x, y in ((x1, y1), (x2, y2)): o += kreis(float(x+nx), float(y+ny), w*kopf, f) + kreis(float(x-nx), float(y-ny), w*kopf, f)
    return o + linie(f"M{r_(x1+dx*.18-nx*.4)} {r_(y1+dy*.18-ny*.4)}L{r_(x1+dx*.82-nx*.4)} {r_(y1+dy*.82-ny*.4)}", f2, w*.28)

@bild("skelett-bewegung", (188, 0, 556, 540))
def e_skelett():
    o = e_grund("#101E4A", "#1D3670")
    o += schein(480, 280, 430, "#4D8BE0", .75)
    for r, a in ((236, .14), (196, .10), (290, .10)): o += f'<circle cx="480" cy="276" r="{r}" fill="none" stroke="#9FD4FF" stroke-width="3" opacity="{a*2}"/>'
    # Röntgenschirm auf der rechten Seite
    schirm = rect(480, 40, 252, 450, "#000", 24)
    o += rect(480, 40, 252, 450, "#2E66B8", 24) + in_form(schirm, schein(510, 270, 290, "#8FE0FF", .55) + "".join(linie(f"M480 {y}H740", "#BFE8FF", 1.500, 'opacity=".22"') for y in range(70, 490, 30)) + "".join(linie(f"M{x} 40V490", "#BFE8FF", 1.500, 'opacity=".22"') for x in range(510, 740, 30)))
    o += f'<rect x="480" y="40" width="252" height="450" rx="24" fill="none" stroke="#C3CCD3" stroke-width="12"/>' + "".join(kreis(x, y, 4.500, "#5C6B8A") for x, y in ((716, 56), (716, 474)))
    o += sterne(30, 300, 11, "#CFE4FF").replace('cx="5', 'cx="1').replace('cx="6', 'cx="2')
    o += ell(480, 556, 640, 66, "#0C1638") + schatten(480, 510, 116, 15, "#050A1F", .6) + schatten(318, 516, 72, 10, "#050A1F", .55)
    h, hd = HAUT[2]
    # Körperform (beide Hälften gleich)
    def koerper(haut, shirt, hose, schuh, kurz=True):
        k = ""
        for m in (-1, 1):
            X = lambda a: 480 + m*a
            k += linie(f"M{X(26)} 348L{X(68)} 412", haut, 44) + linie(f"M{X(68)} 412L{X(106)} 464", haut, 34)
            k += linie(f"M{X(26)} 348L{X(52)} 388", hose, 52)
            k += pfad(f"M{X(92)} 462C{X(104)} 448 {X(122)} 452 {X(130)} 466L{X(152)} 478C{X(160)} 492 {X(144)} 500 {X(130)} 494L{X(100)} 482C{X(90)} 478 {X(86)} 470 {X(92)} 462Z", schuh)
            k += linie(f"M{X(46)} 236L{X(108)} 196", haut, 32) + linie(f"M{X(108)} 196L{X(132)} 128", haut, 27)
            k += ell(X(136), 108, 17, 21, haut, m*16) + "".join(linie(f"M{X(136)} 110L{X(136+a)} {110+b}", haut, 9) for a, b in ((-14, -32), (-2, -38), (10, -36), (21, -27), (-25, -5)))
            k += linie(f"M{X(46)} 238L{X(80)} 214", shirt, 45)
        k += rect(462, 188, 36, 40, haut, 10)
        k += pfad("M480 214C512 214 540 218 534 248L524 300L532 346H428L436 300L426 248C420 218 448 214 480 214Z", shirt)
        k += pfad("M428 336H532L540 372L506 384L480 362L454 384L420 372Z", hose)
        k += ell(480, 146, 56, 60, haut)
        return k
    # linke Hälfte: ganz normales Kind
    links = rect(120, 0, 360, 540, "#000")
    k = koerper(h, ORANGE, "#3FA36C", ROT)
    k += linie("M450 214Q480 234 510 214", CREME, 9) + pfad("M430 262h50v18h-52z", GELB) + pfad("M432 298h48v14h-49z", GELB)
    k += linie("M330 478l24 14", CREME, 4)
    k += kreis(427, 152, 12, h) + linie("M427 146q-7 6 0 13", hd, 3)
    k += pfad("M421 148C410 92 446 72 484 76L484 104C466 118 446 122 434 124C432 132 428 142 421 148Z", "#2E2730") + pfad("M440 90Q456 66 484 76Q464 80 462 94Z", "#2E2730") + linie("M438 106Q450 90 468 86", "#53475A", 6)
    k += ell(459, 148, 7.500, 9.500, "#FFFDF6") + kreis(461, 149, 5.500, "#2A2230") + kreis(459, 146, 2, "#FFFFFF") + linie("M449 132Q459 125 469 131", "#2E2730", 4.500) + ell(446, 168, 10, 7, "#F0806A", 0, 'opacity=".5"')
    k += pfad("M456 174H480V200C466 199 458 189 456 174Z", "#7A2A2E") + pfad("M459 175H480V181H461Z", "#FFFDF6") + ell(474, 193, 9, 4.500, "#F0727E") + linie("M480 154q-8 8 0 10", hd, 3.500)
    o += in_form(links, k)
    # rechte Hälfte: durchleuchtet
    rechts = rect(480, 0, 360, 540, "#000")
    o += in_form(rechts, g(koerper("#0F2858", "#0F2858", "#0F2858", "#0F2858"), e='opacity=".62"'))
    K, K2, L = "#F1FAFF", "#B9D8EE", "#0F2858"
    b = ""
    # Schädel
    s = pfad("M476 90C514 86 532 110 532 138C532 154 526 160 522 164C524 176 516 180 508 180L506 188H476Z", K)
    b += s + in_form(s, ell(536, 130, 24, 56, K2)) + pfad("M490 136C502 130 514 136 514 148C514 160 504 164 496 162C488 160 486 142 490 136Z", L) + pfad("M480 162L488 176Q484 180 480 177Z", L)
    b += pfad("M508 186C512 196 500 208 488 210H476V196H502Z", K) + rect(478, 183, 27, 13, L) + "".join(rect(480+i*7, 183, 5.500, 6.500, K, 2) + rect(480+i*7, 190, 5.500, 6, K2, 2) for i in range(4))
    b += linie("M494 100l6 8l-4 7", K2, 2.500)
    # Wirbelsäule, Brustbein, Schlüsselbein
    b += "".join(rect(472, 212+i*13.200, 17, 10.500, K, 4) + rect(484, 214+i*13.200, 9, 6, K2, 3) for i in range(9))
    b += linie("M482 226Q500 218 526 227", K, 8) + pfad("M476 232H490L488 278L482 290L476 290Z", K)
    for i, (w, tief) in enumerate(((30, 0), (38, 2), (43, 3), (45, 4), (44, 5), (40, 6), (33, 7))):
        y = 232 + i*13
        b += linie(f"M486 {y}C{486+w*.7:.0f} {y-4} {481+w:.0f} {y+8} {480+w:.0f} {y+17+tief}", K, 6) + (linie(f"M{480+w} {y+17+tief}C{478+w*.8:.0f} {y+28+tief} {496} {y+20+tief} 486 {y+14+tief}", K2, 4.500) if i < 5 else "")
    # Becken
    bk = pfad("M482 326C490 318 518 316 530 326C536 340 526 354 516 358C522 366 514 380 500 378C490 378 482 370 480 362V350C486 346 486 334 482 326Z", K)
    b += bk + in_form(bk, ell(532, 350, 18, 40, K2)) + ell(499, 364, 8, 7, L) + pfad("M492 330C504 326 516 330 518 338C510 342 498 340 492 330Z", K2) + pfad("M478 322H488L486 346L480 354Z", K2)
    # Arm: 1 Oberarmknochen, 2 Unterarmknochen (Elle und Speiche), Hand mit 5 Fingern
    b += e_bein(530, 233, 585, 197, 11)
    b += e_bein(589, 186, 609, 133, 6.500) + e_bein(599, 190, 620, 137, 6.500)
    b += "".join(kreis(x, y, 4.500, K) for x, y in ((612, 124), (621, 125), (616, 117), (625, 118)))
    for pts in (((612, 116), (607, 103), (603, 92), (601, 83)), ((617, 113), (616, 98), (615, 85), (615, 75)), ((622, 113), (626, 99), (628, 87), (630, 77)), ((627, 117), (637, 106), (642, 96), (646, 89)), ((609, 123), (598, 114), (590, 108))):
        for (ax, ay), (ex_, ey_) in zip(pts, pts[1:]): b += linie(f"M{ax+(ex_-ax)*.14:.0f} {ay+(ey_-ay)*.14:.0f}L{ax+(ex_-ax)*.82:.0f} {ay+(ey_-ay)*.82:.0f}", K, 5)
    # Bein: 1 Oberschenkelknochen, Kniescheibe, 2 Unterschenkelknochen
    b += kreis(503, 362, 8.500, K) + linie("M503 362L516 362", K, 10) + e_bein(516, 364, 544, 405, 12)
    b += e_bein(551, 421, 583, 462, 9) + e_bein(561, 419, 591, 456, 4.500)
    b += kreis(550, 411, 7.500, K) + kreis(550, 411, 3, K2)
    b += "".join(kreis(x, y, 5, K) for x, y in ((590, 468), (598, 471), (593, 477)))
    b += "".join(linie(f"M{x1} {y1}L{x2} {y2}", K, 4.500) + linie(f"M{x3} {y3}L{x4} {y4}", K, 4) for (x1, y1, x2, y2, x3, y3, x4, y4) in ((602, 470, 616, 475, 621, 477, 630, 481), (601, 475, 613, 482, 618, 485, 626, 489), (597, 479, 606, 487, 610, 490, 616, 493), (603, 466, 616, 468, 621, 469, 629, 470), (592, 482, 598, 491, 601, 495, 606, 501)))
    o += g(b, e='opacity=".25" transform="translate(0 0)" filter="none"') if False else ""
    o += in_form(rechts, b)
    # Leuchtende Trennlinie
    o += rect(472, 36, 16, 458, "#BFF0FF", 8, 'opacity=".28"') + rect(477, 38, 6, 454, "#EFFCFF", 3)
    # Schwung-Striche
    o += "".join(linie(d_, "#BFE0FF", 6, 'opacity=".75"') for d_ in ("M392 468q-14 18 -10 32", "M416 478q-6 14 -2 26", "M330 96q-18 8 -24 28", "M322 74q-28 8 -40 36", "M662 92q20 10 24 30", "M670 68q30 10 40 38"))
    # Hund springt mit, Knochen im Maul
    F, FD, FH = "#E9B36A", "#C98C45", "#FBE0B4"
    d_ = linie("M-52 -4C-84 -10 -92 -38 -80 -60", F, 15) + kreis(-80, -62, 8, FH)
    d_ += linie("M-24 6L-50 30L-48 52", FD, 16) + linie("M28 0L52 24L76 30", FD, 14) + ell(-44, 54, 11, 7, FD, 20) + ell(80, 31, 11, 8, FD, 20)
    rumpf = pfad("M-60 -12C-52 -36 -14 -38 16 -36C26 -52 44 -60 56 -52L60 -16C54 8 30 18 4 16C-20 14 -38 22 -56 14C-66 8 -66 0 -60 -12Z", F)
    d_ += rumpf + in_form(rumpf, pfad("M-70 6C-30 -8 20 14 70 -20V40H-70Z", FD) + ell(46, -2, 18, 24, FH, 30) + ell(-20, -28, 22, 14, "#A86C32"))
    d_ += linie("M-42 2C-60 14 -68 30 -62 48", F, 18) + linie("M38 -4L62 16L84 14", F, 15) + ell(-58, 52, 12, 8, F, 30) + ell(88, 14, 12, 9, F, 10) + ell(-40, -4, 19, 21, F, 20)
    kopf = pfad("M26 -66C26 -92 52 -102 70 -90C78 -84 82 -76 96 -74C112 -72 112 -54 100 -50C86 -44 74 -42 60 -36C40 -30 26 -46 26 -66Z", F)
    d_ += kopf + in_form(kopf, ell(94, -52, 30, 18, FH, 10) + ell(40, -34, 34, 14, FD)) + ell(108, -66, 8, 7, "#3A2418") + kreis(70, -72, 6, "#241815") + kreis(68, -74, 2, "#FFFFFF") + linie("M62 -84q8 -5 15 0", "#A86C32", 3.500)
    d_ += pfad("M46 -92C28 -96 10 -76 8 -50C8 -38 22 -36 30 -46C36 -58 44 -70 54 -80C56 -86 52 -90 46 -92Z", "#9A5F2C") + rect(28, -40, 34, 10, ROT, 5, 'transform="rotate(-18 45 -35)"') + kreis(52, -30, 5, GELB)
    knochen = e_bein(66, -44, 120, -52, 9, "#FFFDF6", "#E3D5BC", .8)
    d_ += knochen + linie("M80 -46Q92 -41 102 -50", "#7A2A2E", 4)
    return o + g(d_, 300, 446, 1.04, -16)

# ================= Pubertät: dieselbe Person wird groß =================
def e_kopf(haut, frisur, kl, mund="lacht", blick=.25):
    """nur der Kopf von mensch() (lokal: Taille = 0)"""
    return in_form(rect(-90, -262, 180, 174, "#000"), mensch(0, 0, 1, haut, "rot", frisur, kl, mund=mund, blick=blick, kind=True))
def e_sommer(y=-146): return "".join(kreis(a, y+b, 2.800, "#B86F45") for a, b in ((-37, 9), (-28, 7), (-32, 14), (31, 9), (40, 7), (36, 14)))
def e_person(x, boden, s, L, kl, hose, frisur, br, hueft, arme, kopf=1, rock=None, extra="", vorn="", haut=1, lang=0):
    """Ganzfigur, Füße auf boden; L = Beinlänge ab Taille, br = halbe Schulterbreite"""
    h, hd = HAUT[haut]; f, fd = kl; k, kd = HAAR["rot"]
    wy = -(30+L)  # Taille, relativ zum Boden
    o = ""
    if lang: o += pfad(f"M-58 -176C-70 -100 -52 {-146+lang} -74 {-146+lang+20}C-40 {-146+lang+40} 40 {-146+lang+40} 74 {-146+lang+20}C52 {-146+lang} 70 -100 58 -176Z", kd) if kopf == 1 else g(pfad(f"M-58 -30C-70 46 -52 {lang} -74 {lang+20}C-40 {lang+40} 40 {lang+40} 74 {lang+20}C52 {lang} 70 46 58 -30Z", kd), 0, -146)
    # Beine
    a, b = hose
    for m, c in ((-1, a), (1, b)):
        o += pfad(f"M{m*2} 10H{m*hueft}L{m*(hueft*.78)} {30+L-18}H{m*9}L{m*1} 40Z", c)
        o += pfad(f"M{m*7} {30+L-22}H{m*(hueft*.8)}C{m*(hueft*.8+4)} {30+L-16} {m*(hueft*.8+22)} {30+L-12} {m*(hueft*.8+22)} {30+L}H{m*8}Z", NACHT if m < 0 else NACHT_D) + rect(min(m*8, m*(hueft*.8+22)), 30+L-6, hueft*.8+14, 6, CREME, 3)
    rumpf = pfad(f"M{-br} -58C{-br+2} -88 -30 -96 0 -96C30 -96 {br-2} -88 {br} -58C{br-6} -30 {hueft-12} -6 {hueft} 34H{-hueft}C{-hueft+12} -6 {-br+6} -30 {-br} -58Z", f)
    o += rumpf + in_form(rumpf, pfad("M14 -110C28 -50 18 0 24 60H130V-110Z", fd))
    o += pfad("M-16 -112H16V-92C16 -80 -16 -80 -16 -92Z", hd) + extra
    for i, (ex, ey, hx, hy) in enumerate(arme):
        o += e_arm((-br+11) if i == 0 else (br-11), -64, ex, ey, hx, hy, f if i == 0 else fd, haut, 27, 18, 13)
    o += g(g(e_kopf(haut, frisur, kl) + e_sommer(), 0, 146), 0, -146, kopf)
    return g(o + vorn, x, boden + wy*s, s)

@bild("pubertaet", (200, 0, 560, 540))
def e_wachsen():
    o = e_grund("#FFAF9C", "#FFE3B8", "#FFC8A4")
    o += schein(600, 150, 430, "#FFF3C4", .95) + kreis(612, 158, 138, "#FFD873") + kreis(612, 158, 112, "#FFE59A")
    o += wolke(170, 92, .85, "#FFF3E8") + wolke(880, 230, .9, "#FFF3E8") + wolke(330, 176, .55, "#FFF3E8", .8)
    o += "".join(linie(f"M{x} {y}q9 -9 17 0q9 -9 17 0", "#B4536A", 3.500) for x, y in ((284, 80), (340, 104), (866, 92)))
    o += huegel(418, "#F59C8C", 34, 1.1) + huegel(462, "#E98283", 20, 3.2)
    for x, y, s in ((60, 440, .5), (118, 452, .38), (866, 436, .5), (918, 448, .4)): o += laubbaum(x, y, s, "#C9677A", "#A94E68", "#E08A93")
    o += rect(0, 500, B, 40, "#C9647A")
    # Stufen
    tops = (482, 436, 390, 344); farben = (("#5FB8A8", "#47998B"), ("#F9BC3C", "#E29A1E"), ("#F58A2C", "#DD6C17"), ("#8A66B8", "#6A4C98"))
    o += schatten(480, 534, 320, 12, "#5A1F30", .35)
    for i, (t, (f, f2)) in enumerate(zip(tops, farben)):
        x = 200 + i*140
        o += rect(x, t, 141, 545-t, f) + rect(x+119, t, 22, 545-t, f2) + rect(x-3, t-4, 146, 15, "#FFF3DC", 6) + rect(x-3, t+6, 146, 5, "#EBD3AE", 2.500)
        o += "".join(kreis(x+60+(j-i/2)*22, t+34, 5.500, "#FFF3DC", 'opacity=".9"') for j in range(i+1))
    o += "".join(ell(x, t+1, a, 7, "#7A4A30", 0, 'opacity=".25"') for x, t, a in ((268, 482, 58), (408, 436, 46), (548, 390, 50), (688, 344, 52)))
    h, hd = HAUT[1]; k, kd = HAAR["rot"]
    # 1 Baby: sitzt
    b = ell(0, -38, 34, 36, "#6FC3B5") + pfad("M10 -72C40 -60 40 -20 24 -8C34 -30 28 -56 10 -72Z", "#4FA89A")
    b += pfad("M-28 -28C-16 -8 16 -8 28 -28L30 -12C20 4 -20 4 -30 -12Z", "#FFFDF6")
    for m, f in ((-1, h), (1, hd)):
        b += linie(f"M{m*16} -14L{m*48} -10", f, 21) + ell(m*56, -12, 11, 14, f, m*18) + "".join(kreis(m*(56+a), -24+q, 3.600, f) for a, q in ((-5, -1), (1, -1), (6, 2)))
        b += linie(f"M{m*26} -56Q{m*48} -44 {m*44} -24", "#6FC3B5" if m < 0 else "#4FA89A", 16) + kreis(m*44, -22, 9, f)
    kopf = ell(0, -101, 42, 38, h)
    b += kreis(-41, -97, 8, h) + kreis(41, -97, 8, hd) + kopf + in_form(kopf, ell(46, -96, 26, 50, hd))
    b += pfad("M-8 -137C-16 -158 10 -166 18 -150C20 -142 10 -138 6 -144C12 -148 10 -154 2 -152C-4 -150 0 -142 6 -137Z", k) + pfad("M-30 -128C-16 -144 18 -144 30 -128C10 -136 -10 -134 -30 -128Z", k)
    b += ell(-14, -100, 5.500, 7, "#2A2230") + ell(16, -100, 5.500, 7, "#2A2230") + kreis(-16, -103, 2, "#FFF") + kreis(14, -103, 2, "#FFF")
    b += ell(-27, -87, 9, 6, "#F0806A", 0, 'opacity=".55"') + ell(29, -87, 9, 6, "#F0806A", 0, 'opacity=".55"') + pfad("M-9 -84H11C9 -70 -7 -70 -9 -84Z", "#7A2A2E") + rect(-3, -84, 7, 5, "#FFFDF6", 1.500)
    b += "".join(kreis(a, q, 1.800, "#B86F45") for a, q in ((-24, -93), (-19, -90), (22, -93), (27, -90))) + kreis(1, -92, 3.500, hd)
    o += g(b, 260, 481, .94) + e_teddy(324, 482, .35)
    # 2 Kind: hält den Teddy am Arm
    arme = ((-66, -26, -62, 30), (80, -22, 92, 26))
    o += e_person(402, 436, .555, 150, (ROT, ROT_D), ("#4C6FB8", "#3B5795"), "zoepfe", 52, 46, arme, extra=pfad("M0 -30C-22 -46 -16 -62 -2 -54L0 -52L2 -54C16 -62 22 -46 0 -30Z", CREME))
    o += g(e_teddy(0, 0, 1), 462, 418, .42, -12) + kreis(449, 353, 8.500, h)
    # 3 Jugendliche: Rucksack, aus dem der Teddy schaut
    tx, ty, ts = 540, 390, .62
    o += g(e_teddy(0, 0, 1), tx+44, ty-158, .36, 16) + rect(tx+14, ty-190, 56, 82, TUERKIS_D, 20) + rect(tx+22, ty-150, 42, 34, TUERKIS, 10) + linie(f"M{tx+26} {ty-187}q14 -6 30 0", CREME, 4)
    arme = ((-74, -16, -68, 44), (72, -18, 40, -32))
    o += e_person(tx, ty, ts, 200, ("#5C8BE4", BLAU_D), ("#3A3F66", "#2C3052"), "bob", 56, 44, arme, extra=linie("M34 -90C50 -60 46 -20 40 8", TUERKIS_D, 13), lang=62, kopf=.92)
    # 4 Erwachsene: Teddy im Arm
    ax, ay, as_ = 692, 344, .64
    arme = ((-84, -22, -46, 2), (80, -14, 70, 50))
    o += e_person(ax, ay, as_, 232, ("#2C8C8C", "#1F6A6E"), ("#FFF3DC", "#EBD3AE"), "dutt", 60, 46, arme, kopf=.88, extra=linie("M-18 -96L0 -66L18 -96", "#FFF3DC", 7) + kreis(0, -46, 4.500, GELB) + kreis(0, -24, 4.500, GELB))
    o += g(e_teddy(0, 0, 1), ax-30, ay-(262*as_)+18, .36, -10) + g(e_arm(-49, -64, -84, -22, -30, 6, "#2C8C8C", 1, 27, 18, 13), ax, ay-262*as_, as_)
    # Zweiter Blick und Blumen
    o += "".join(blatt(x, y, 20, 7, w, "#FFF3DC", "#FFD0C0") for x, y, w in ((244, 248, 30), (466, 120, -40), (176, 330, 110), (846, 356, 60), (452, 50, 80)))
    for x, f in ((64, "#FFFDF6"), (134, GELB), (840, "#FFFDF6"), (912, GELB)): o += blume(x, 548, 64, .9, f, ORANGE if f != GELB else BRAUN, 7)
    return o + gras(100, 544, 1, "#A94E68") + gras(878, 544, 1.1, "#A94E68")


# ---------- Phänomene (Helfer mit f_) ----------

@bild("experimentieren", (205, 0, 540, 540))
def f_experimentieren():
    d, v = verlauf([(0, "#12424C", 1), (1, "#1F6A6E", 1)]); o = d + rect(0, 0, B, H, v) + schein(585, 300, 380, "#7FE8D0", .5)
    # Tafel mit Kreideskizze
    o += rect(14, 40, 250, 200, "#A5672F", 10) + rect(24, 50, 230, 180, "#173C3B", 4) + rect(24, 50, 230, 50, "#FFFFFF", 4, 'opacity=".04"')
    kr = lambda dd, w=4: linie(dd, "#CFE9E2", w, 'opacity=".8"')
    o += kr("M76 92C76 92 52 122 52 138a24 24 0 0 0 48 0C100 122 76 92 76 92Z") + kr("M116 134H156M146 124l12 10l-12 10") + kr("M178 108v54q0 8 8 8h38q8 0 8-8v-54M170 108h70") + kr("M180 136q12 -8 24 0t26 0", 3) + kr("M52 190h80M52 208h54", 3) + kreis(200, 196, 14, "none", 'stroke="#F9D36C" stroke-width="4"') + "".join(kr(f"M{200+22*cos(i*pi/4):.0f} {196+22*sin(i*pi/4):.0f}l{8*cos(i*pi/4):.0f} {8*sin(i*pi/4):.0f}", 3) for i in range(8))
    o += rect(40, 238, 190, 8, "#8A5030", 4) + rect(70, 232, 30, 7, "#FFF3DC", 3) + rect(108, 232, 22, 7, "#F58A72", 3)
    # Regal rechts mit Gläsern und Kolben
    def flasche(x, y, s, f, form="kolben"):
        if form == "kolben": p = "M-9 -74H9V-50L32 -8Q36 0 26 0H-26Q-36 0 -32 -8L-9 -50Z"; fl = "M-24 -24H24L32 -8Q36 0 26 0H-26Q-36 0 -32 -8Z"
        elif form == "rund": p = "M-8 -78H8V-54C34 -46 34 0 0 0C-34 0 -34 -46 -8 -54Z"; fl = "M-24 -30H24C30 -14 18 0 0 0C-18 0 -30 -14 -24 -30Z"
        else: p = "M-24 -62H24V-6Q24 0 18 0H-18Q-24 0 -24 -6Z"; fl = "M-24 -38H24V-6Q24 0 18 0H-18Q-24 0 -24 -6Z"
        return g(pfad(p, "#CFF3EE", 'opacity=".22"') + pfad(fl, f, 'opacity=".9"') + linie("M-14 -16L-3 -40", "#FFFFFF", 3.5, 'opacity=".6"') + rect(-13, -82 if form != "glas" else -70, 26 if form != "glas" else 52, 8, "#9BC9C6", 3, 'transform="translate(%d 0)"' % (0 if form != "glas" else -13)), x, y, s)
    for y in (150, 268):
        o += rect(720, y, 260, 13, "#A5672F", 4) + rect(720, y+9, 260, 6, "#6E4220", 3) + pfad(f"M746 {y+13}h16l-16 30Z M900 {y+13}h16l-16 30Z", "#6E4220")
    o += flasche(756, 150, .95, "#F9BC3C") + flasche(830, 150, 1.05, "#E9553D", "rund") + flasche(906, 150, .9, "#8FD3AE", "glas") + flasche(764, 268, .9, "#5C8BE4", "glas") + flasche(844, 268, .95, "#B9A2DC") + flasche(914, 268, .8, "#F58A2C", "rund")
    # Kind: Schutzbrille, Pipette über dem Glas
    X, Y, S = 374, 408, 1.34
    o += mensch(X, Y, S, 2, "schwarz", "zoepfe", (GELB, GELB_D), ((-92, -10, -56, -28), (94, -140, 130, -184)), mund="offen", blick=.9)
    # Kittelkragen und Brille
    br = linie("M-54 -156Q-48 -150 -40 -148M54 -156Q50 -150 46 -148", "#22366B", 8) + rect(-42, -164, 90, 34, "#CFF6F4", 15, 'fill-opacity=".3" stroke="#F58A2C" stroke-width="5"') + linie("M-33 -156l10 -3M22 -156l8 -2", "#FFFFFF", 3.5)
    o += g(br + pfad("M-22 -92L0 -66L-30 -74Z M22 -92L0 -66L30 -74Z", "#FFF3DC"), X, Y, S)
    # Tisch
    o += rect(0, 392, B, 150, "#C28449") + rect(0, 392, B, 12, "#F1C88F") + rect(0, 478, B, 62, "#A5672F") + rect(0, 478, B, 8, "#8A5030") + "".join(linie(f"M{x} {y}h{l}", "#A5672F", 3, 'opacity=".5"') for x, y, l in ((40, 420, 120), (210, 462, 90), (660, 416, 110), (820, 452, 100), (470, 468, 60)))
    # Reagenzgläser im Ständer
    o += schatten(284, 446, 84, 9, "#3A2010", .35)
    o += rect(214, 356, 140, 13, "#8A5030", 5)
    for i, (f, h) in enumerate((("#E9553D", 62), ("#F9BC3C", 46), ("#8FD3AE", 70), ("#B9A2DC", 54))):
        x = 232 + i*35
        rg = pfad(f"M{x-11} 300H{x+11}V418A11 11 0 0 1 {x-11} 418Z", "#DFF8F5", 'fill-opacity=".3"'); o += rg + in_form(rg, rect(x-12, 429-h-12, 24, h+20, f) + rect(x+4, 300, 8, 140, "#1B2440", 0, 'opacity=".15"')) + linie(f"M{x-5} 310V{400}", "#FFFFFF", 3, 'opacity=".7"') + rect(x-14, 296, 28, 8, "#CFEDEA", 4)
    o += rect(212, 420, 144, 20, "#A5672F", 6) + rect(212, 420, 144, 7, "#C28449", 3) + rect(214, 356, 9, 70, "#8A5030") + rect(345, 356, 9, 70, "#6E4220")
    # Großes Becherglas mit Farbschlieren
    o += ell(578, 450, 118, 17, "#5F3522", 0, 'opacity=".38"') + schein(575, 330, 190, "#B8FFF0", .5)
    glas = "M482 214H668V420Q668 448 640 448H510Q482 448 482 420Z"
    wasser = pfad("M488 246H662V420Q662 442 638 442H512Q488 442 488 420Z", "#000")
    dv, vv = verlauf([(0, "#BFF7EC", .75), (1, "#4FC6BE", .9)]); o += pfad(glas, "#DFFBF6", 'opacity=".16"') + dv + pfad("M488 246H662V420Q662 442 638 442H512Q488 442 488 420Z", vv)
    sch = ""
    sch += pfad("M572 246C560 280 596 300 586 330C576 360 530 356 524 388C520 420 562 436 594 420C560 424 540 406 548 388C558 366 604 372 610 334C616 298 574 282 584 246Z", "#E4457A", 'opacity=".9"')
    sch += pfad("M582 270C604 296 640 300 642 334C644 366 608 368 612 392C616 410 640 404 640 392C650 418 612 434 598 414C582 390 628 368 626 340C624 314 590 312 582 270Z", "#8E4FC0", 'opacity=".85"')
    sch += pfad("M570 260C548 292 512 296 510 330C508 356 534 360 536 346C546 366 508 380 500 354C486 310 548 296 564 252Z", "#F58A2C", 'opacity=".85"')
    sch += ell(560, 438, 100, 18, "#C2447E", 0, 'opacity=".55"') + ell(600, 440, 60, 14, "#7B3FB0", 0, 'opacity=".5"') + linie("M578 250C570 284 604 304 594 334M520 390q4 22 30 28", "#FFB3CE", 3.5, 'opacity=".8"')
    o += in_form(wasser, sch + rect(630, 200, 40, 260, "#0F5E66", 0, 'opacity=".18"'))
    o += ell(575, 246, 87, 9, "#E8FFFA", 0, 'opacity=".75"') + ell(575, 246, 30, 4, "#E4457A", 0, 'opacity=".6"')
    o += linie(glas, "#E8FFFC", 5, 'opacity=".85"') + linie("M476 214H674", "#E8FFFC", 8) + linie("M497 232V404", "#FFFFFF", 8, 'opacity=".55"') + linie("M510 232V262", "#FFFFFF", 4, 'opacity=".55"')
    o += "".join(linie(f"M662 {y}h{-l}", "#FFFFFF", 3, 'opacity=".8"') for y, l in zip(range(268, 420, 24), (30, 16, 30, 16, 30, 16, 30)))
    # Pipette in der Hand, Tropfen
    o += g(rect(-9, -46, 18, 34, "#E9553D", 9) + rect(-12, -16, 24, 8, "#C63E2C", 3) + pfad("M-6 -8H6V44L2 62H-2L-6 44Z", "#DDF7F4", 'opacity=".85"') + pfad("M-4 14H4V44L1 58H-1L-4 44Z", "#E4457A"), 556, 163, 1, -34)
    o += kreis(X+130*S, Y-184*S, 15*S, HAUT[2][1]) + linie(f"M{X+130*S-12:.0f} {Y-184*S+2:.0f}q12 9 24 -2", "#8F5B3C", 3)
    o += pfad("M594 196c6 8 8 11 8 15a8 8 0 0 1 -16 0c0-4 2-7 8-15Z", "#E4457A") + kreis(588, 184, 3.5, "#F27BA5")
    # Lupe
    o += ell(708, 496, 80, 10, "#3A2010", 0, 'opacity=".3"')
    o += g(rect(46, -13, 112, 26, "#22366B", 12) + rect(46, 2, 112, 11, "#182850", 5) + rect(38, -10, 16, 20, "#C3CCD3", 4) + kreis(0, 0, 46, "#BFF0EC", 'fill-opacity=".45" stroke="#F9BC3C" stroke-width="11"') + linie("M-30 -6A32 32 0 0 1 -6 -30", "#FFFFFF", 7), 684, 466, 1, 24)
    # Notizheft mit Skizze
    heft = rect(-96, -50, 92, 100, "#FFFDF6", 4) + rect(-2, -50, 92, 100, "#F1E6D2", 4) + rect(-6, -50, 8, 100, "#D9C8AB")
    heft += linie("M-78 -26v46q0 6 6 6h38q6 0 6-6v-46M-84 -26h62", "#22366B", 4) + linie("M-74 0q10 -7 20 0t24 0", "#2C8C8C", 3.5) + linie("M-54 -22q14 14 0 24t4 20", "#E4457A", 4)
    heft += linie("M14 -28h56M14 -10h40M14 8h52M14 26h30", "#9BA7C4", 4)
    o += g(rect(-102, -46, 198, 102, "#E9553D", 8) + heft, 372, 486, 1, -5) + stift(400, 530, 130, -18)
    # Zweiter Blick: Papierschiffchen in der Schale
    o += ell(866, 440, 70, 9, "#3A2010", 0, 'opacity=".3"') + pfad("M794 408H938Q930 440 866 440Q802 440 794 408Z", "#5C8BE4") + ell(866, 408, 72, 14, "#A3C4FB") + ell(866, 409, 62, 9, "#4DB2D6")
    o += pfad("M826 396H908L890 412H846Z", "#FFFDF6") + pfad("M866 396H908L890 412H866Z", "#E3DCCB") + pfad("M866 356L842 396H866Z", "#FFFDF6") + pfad("M866 356L892 396H866Z", "#D9D0BC")
    o += "".join(kreis(x, y, r, "#D8FFF4", 'opacity=".75"') for x, y, r in ((536, 186, 5), (618, 178, 8), (640, 146, 4.5), (600, 124, 3.5), (660, 196, 3.5), (650, 90, 3)))
    return o

def f_wolkenbank(x, y, s, f, fd, fh):
    ks = ((-66, 8, 34), (-30, -18, 44), (20, -30, 50), (64, -4, 38), (88, 16, 26), (-92, 22, 22), (-20, 12, 40), (36, 14, 42))
    form = "".join(kreis(a, b, c, "#000") for a, b, c in ks) + rect(-112, 20, 224, 30, "#000", 15)
    return g(form.replace("#000", f) + in_form(form, ell(30, 58, 150, 36, fd) + ell(-34, -40, 30, 14, fh, -24) + ell(16, -60, 28, 12, fh)), x, y, s)

@bild("wetter", (180, 0, 588, 540))
def f_wetter():
    d, v = verlauf([(0, "#8FD0F5", 1), (.35, "#B9E2F6", 1), (.62, "#8FA8D0", 1), (1, "#3C4A7C", 1)], "waagerecht"); o = d + rect(0, 0, B, H, v)
    d, v = verlauf([(0, "#FFF2C8", 0), (1, "#FFF2C8", .8)]); o += d + rect(0, 150, B, 260, v)
    # Sonne mit Strahlen
    o += schein(262, 112, 230, "#FFF0A8", .95) + "".join(g(pfad("M74 -8L112 0L74 8Z", "#FFC94F"), 262, 112, 1, i*30 + 8) for i in range(12)) + kreis(262, 112, 62, "#FFC94F") + in_form(kreis(262, 112, 62, "#000"), ell(290, 138, 62, 56, "#F9AE35")) + ell(238, 88, 17, 11, "#FFE9A6", -35)
    # weicher Wetterwechsel: Schleierwolken werden nach rechts dichter und dunkler
    for x, y, a_, b_, f, dk in ((250, 232, 92, 9, "#FFFFFF", .75), (318, 246, 70, 7, "#FFFFFF", .6), (388, 196, 96, 10, "#FFFFFF", .7), (452, 212, 84, 9, "#EEF4FC", .75), (505, 180, 90, 12, "#D5E0F2", .8), (560, 196, 110, 12, "#B4C2E0", .8), (650, 182, 150, 17, "#8593BC", .7), (820, 170, 190, 22, "#56628F", .7), (905, 214, 120, 13, "#56628F", .55)):
        o += pfad(f"M{x-a_*1.2:.0f} {y}C{x-a_*.6:.0f} {y-b_*.3:.0f} {x-a_*.3:.0f} {y-b_*1.9:.0f} {x+a_*.2:.0f} {y-b_*1.1:.0f}S{x+a_*.8:.0f} {y-b_*.5:.0f} {x+a_*1.2:.0f} {y}C{x+a_*.5:.0f} {y+b_*.9:.0f} {x-a_*.5:.0f} {y+b_*.5:.0f} {x-a_*1.2:.0f} {y}Z", f, f'opacity="{dk}"')
    o += f_wolkenbank(408, 102, .72, "#FFFFFF", "#D5E8F7", "#FFFFFF") + f_wolkenbank(70, 86, .6, "#FFFFFF", "#D5E8F7", "#FFFFFF") + f_wolkenbank(140, 216, .4, "#FFFFFF", "#D5E8F7", "#FFFFFF")
    # Regenwolke und Gewitterwolke
    z = random.Random(21)
    o += "".join(linie(f"M{x} {y}l-9 24", "#DDEBFF", 4, f'opacity="{z.choice((.5,.75,.95))}"') for x, y in [(z.randint(560, 930), z.randint(160, 385)) for _ in range(95)])
    o += schein(662, 260, 120, "#FFF2A0", .55)
    blitz = "M736 160L696 258H728L702 352L784 232H746L778 160Z"
    o += g(pfad(blitz, "#FFD94A") + in_form(pfad(blitz, "#000"), pfad("M778 160L746 232H784L702 352L760 250H730L766 160Z", "#F7A928")) + linie("M730 172L704 250", "#FFF5B8", 5), -86, 2)
    o += f_wolkenbank(850, 92, 1.15, "#56608C", "#3B446C", "#7680AA") + f_wolkenbank(712, 118, 1.2, "#69749F", "#475079", "#8D97BC") + f_wolkenbank(598, 126, .7, "#A9B6D4", "#8391B5", "#CBD5EA")
    # Hügelketten, hintereinander gestaffelt: links sonnig, rechts im Regendunst
    def kette(d, f, dunkel):
        q = pfad(d, f); du, vu = verlauf([(0, "#24325E", 0), (.45, "#24325E", 0), (.75, "#24325E", dunkel), (1, "#24325E", dunkel)], "waagerecht")
        return q + in_form(q, du + rect(0, 0, B, H, vu))
    o += kette("M-10 318C50 282 90 252 140 276C190 300 215 262 262 250C310 240 340 292 390 280C440 268 470 232 525 246C580 262 600 300 660 282C720 262 760 240 820 262C880 284 920 250 970 262V540H-10Z", "#9CC3D6", .35)
    o += kette("M-10 344C60 316 130 350 200 322C260 298 300 306 350 326C420 352 480 292 555 312C620 330 680 346 750 312C820 280 890 330 970 306V540H-10Z", "#86C2AE", .38)
    o += "".join(tanne(x, y, k, f, f2) for x, y, k, f, f2 in ((196, 326, .2, "#4F9E82", "#3F8570"), (214, 322, .26, "#4F9E82", "#3F8570"), (232, 320, .18, "#4F9E82", "#3F8570"), (522, 318, .22, "#4F8F86", "#3F7872"), (540, 316, .28, "#4F8F86", "#3F7872"), (760, 312, .24, "#47707E", "#385C6C"), (782, 306, .3, "#47707E", "#385C6C")))
    o += huegel(376, "#7CC38F", 30, 1.2) + in_form(huegel(376, "#000", 30, 1.2), rect(560, 0, 400, 540, "#2D3F6E", 0, 'opacity=".26"'))
    # Felder
    o += pfad("M150 392C200 366 268 362 318 374L268 420H120Z", "#F2CE62") + "".join(linie(f"M{x} 416L{x+50} 372", "#DFAE3C", 3) for x in (140, 168, 196, 224)) + pfad("M466 372C520 362 560 366 604 380L572 420H430Z", "#A9D36C") + "".join(linie(f"M{x} 416L{x+36} 372", "#8CBC55", 3) for x in (456, 486, 516, 546))
    # Dorf mit Kirche
    def haus(x, y, b_, h_, dach, wand="#FFF3DC"):
        return rect(x, y-h_, b_, h_, wand) + rect(x+b_*.64, y-h_, b_*.36, h_, "#E3D3BC") + pfad(f"M{x-5} {y-h_+2}L{x+b_/2} {y-h_-b_*.55:.0f}L{x+b_+5} {y-h_+2}Z", dach) + pfad(f"M{x+b_/2} {y-h_-b_*.55:.0f}L{x+b_+5} {y-h_+2}H{x+b_*.62:.0f}Z", "#1B2440", 'opacity=".18"') + rect(x+b_*.18, y-h_*.62, b_*.2, h_*.34, "#5C8BE4", 1) + rect(x+b_*.56, y-h_*.5, b_*.2, h_*.5, "#8A5030", 1)
    o += rect(356, 300, 30, 74, "#FFF3DC") + rect(375, 300, 11, 74, "#E3D3BC") + pfad("M351 303L371 244L391 303Z", "#C63E2C") + pfad("M371 244L391 303H376Z", "#A83224") + linie("M371 246V232M365 237H377", "#22366B", 3) + kreis(371, 318, 7, "#FFFFFF", 'stroke="#22366B" stroke-width="2.5"') + linie("M371 318V313M371 318H375", "#22366B", 1.8) + rect(366, 336, 10, 16, "#5C8BE4", 5)
    o += haus(384, 374, 50, 34, "#E9553D") + haus(302, 380, 42, 30, "#F58A2C") + haus(336, 388, 36, 26, "#E9553D") + haus(428, 382, 34, 24, "#B8503C") + haus(622, 374, 40, 28, "#A8403A", "#D9D3D6")
    # Bäume biegen sich im Wind
    def baum(x, y, k, f, f2):
        kr = "".join(kreis(a_, b_, c_, "#000") for a_, b_, c_ in ((20, -92, 34), (50, -80, 28), (2, -70, 26), (34, -66, 28), (70, -68, 17)))
        return g(pfad("M-6 0C-4 -26 2 -46 18 -66L26 -62C12 -42 8 -24 8 0Z", "#8A5030") + kr.replace("#000", f) + in_form(kr, ell(52, -58, 44, 28, f2, 18) + ell(8, -108, 16, 8, "#FFFFFF", -20, 'opacity=".22"')), x, y, k)
    o += baum(246, 390, .9, "#4FA66B", "#2F7F55") + baum(282, 388, .62, "#5DB377", "#3A8C60") + baum(462, 380, .66, "#4FA66B", "#2F7F55") + baum(654, 386, .8, "#3F7F6A", "#2C6256") + baum(866, 396, 1, "#376D62", "#27514E")
    o += huegel(424, "#62B57A", 26, 3.4) + in_form(huegel(424, "#000", 26, 3.4), rect(600, 0, 400, 540, "#1F3A5E", 0, 'opacity=".22"'))
    o += huegel(490, "#3F9560", 18, 0.4) + in_form(huegel(490, "#000", 18, .4), rect(620, 0, 400, 540, "#1B2440", 0, 'opacity=".2"'))
    # Windsack: Wind von links, rot-weiß in fünf Ringen
    o += schatten(246, 500, 40, 6) + rect(231, 222, 11, 280, "#E9EDF0", 4) + rect(237, 222, 5, 280, "#AEB9C2", 2) + kreis(236, 218, 9, "#F9BC3C")
    seg = [(248, 222, 292), (276, 231, 289), (304, 238, 288), (332, 246, 286), (360, 254, 285), (388, 262, 284)]
    for i in range(5):
        (x0, a0, b0), (x1, a1, b1) = seg[i], seg[i+1]
        q = pfad(f"M{x0} {a0}Q{x0+14} {a0+1} {x1} {a1}L{x1} {b1}Q{x0+14} {b0+1} {x0} {b0}Z", ("#E9553D", "#FFF3DC")[i % 2]); o += q + in_form(q, pfad(f"M{x0} {(a0+b0)/2+6}L{x1} {(a1+b1)/2+5}V300H{x0}Z", "#1B2440", 'opacity=".18"'))
    o += ell(248, 257, 7, 35, "#8E2A22") + linie("M240 232L248 223M240 232L248 292", "#59647A", 3)
    o += "".join(linie(dd, "#FFFFFF", 5, 'opacity=".8"') for dd in ("M110 250C140 240 170 262 204 248", "M128 288C158 280 186 298 212 290", "M300 196C340 184 370 206 404 192c14-6 8-20-4-14"))
    o += "".join(blatt(x, y, 17, 6, w, f, f2) for x, y, w, f, f2 in ((318, 268, 24, "#F9BC3C", "#E29A1E"), (352, 292, -30, "#F58A2C", "#DD6C17"), (296, 322, 10, "#63BD86", "#3FA36C"), (424, 232, -14, "#F58A2C", "#DD6C17"), (172, 318, 36, "#63BD86", "#3FA36C")))
    o += "".join(linie(dd, "#FFFFFF", 3.5, 'opacity=".75"') for dd in ("M262 282C284 270 300 284 326 272", "M366 240C390 232 400 246 430 238"))
    # Thermometer
    th0 = len(o)
    o += schatten(712, 512, 52, 8)
    o += rect(699, 470, 12, 42, "#8A5030") + rect(672, 190, 66, 300, "#C28449", 30) + rect(678, 194, 54, 290, "#FFF3DC", 25)
    o += rect(696, 214, 18, 232, "#DCE6EC", 9) + rect(699, 306, 12, 140, "#E9553D", 5) + kreis(705, 450, 22, "#E9553D") + in_form(kreis(705, 450, 22, "#000"), ell(718, 460, 20, 24, "#C63E2C")) + kreis(697, 442, 5, "#FFB7A3") + rect(700, 312, 3, 126, "#F58A72", 1)
    o += "".join(linie(f"M717 {y}h{9 if i % 2 else 13}", "#22366B", 3.5) for i, y in enumerate(range(230, 424, 19)))
    o += kreis(687, 232, 6, "none", 'stroke="#E9553D" stroke-width="3"') + "".join(linie(f"M{687+9*cos(i*pi/4):.0f} {232+9*sin(i*pi/4):.0f}l{3*cos(i*pi/4):.0f} {3*sin(i*pi/4):.0f}", "#E9553D", 2.5) for i in range(8))
    o += g("".join(linie(f"M0 -9V9", "#3B5FB8", 2.5, f'transform="rotate({a})"') for a in (0, 60, 120)), 687, 400)
    o = o[:th0] + g(o[th0:], 12, 0)
    # Regenmesser mit Skala
    o += schatten(622, 508, 40, 7)
    rm = pfad("M598 414H640L634 500Q619 506 604 500Z", "#DDF2FA", 'opacity=".55"'); o += rm + in_form(rm, rect(590, 458, 60, 60, "#4DA8E0") + rect(626, 400, 20, 120, "#1B2440", 0, 'opacity=".14"'))
    o += ell(619, 458, 18, 3.5, "#A9DCF5") + "".join(linie(f"M604 {y}h{14 if i % 2 == 0 else 8}", "#22366B", 2.5) for i, y in enumerate(range(428, 500, 11))) + ell(619, 414, 24, 6, "#FFFFFF", 0, 'opacity=".85"') + ell(619, 414, 18, 3.5, "#7FA8C8") + linie("M607 424L610 488", "#FFFFFF", 4, 'opacity=".8"')
    o += rect(615, 502, 8, 18, "#8A5030")
    # Schaf mit Schirm, schaut zu uns
    o += schatten(492, 508, 100, 12, "#10301F", .3)
    bein = lambda x, f: rect(x, 454, 15, 52, f, 6) + rect(x-1, 498, 17, 10, "#241C24", 4)
    o += bein(440, "#3A3040") + bein(520, "#3A3040") + bein(462, "#54475A") + bein(542, "#54475A")
    ks = ((430, 436, 30), (452, 410, 34), (490, 400, 38), (528, 408, 34), (552, 434, 30), (536, 456, 30), (500, 462, 34), (462, 462, 32), (434, 458, 24), (490, 432, 50))
    wolle = "".join(kreis(a, b, c, "#000") for a, b, c in ks)
    o += kreis(403, 430, 15, "#FFF3DC") + wolle.replace("#000", "#FFF6E6") + in_form(wolle, ell(540, 480, 110, 52, "#E3D3BC") + ell(455, 396, 34, 16, "#FFFFFF", -24))
    o += "".join(linie(f"M{x} {y}q8 9 17 1", "#D8C6AC", 3.5) for x, y in ((436, 432), (462, 450), (478, 418), (440, 460), (500, 466)))
    # Schirm: Stock steckt unter dem Kinn
    o += linie("M560 448L528 316", "#8A5030", 8) + linie("M560 448q4 14 16 10", "#8A5030", 8)
    sch = "M440 344C444 292 484 262 524 256C566 258 606 284 622 326Q600 316 582 332Q560 320 540 340Q512 326 490 350Q468 334 440 344Z"
    sch_ = pfad(sch, "#F9BC3C"); o += sch_ + in_form(sch_, pfad("M524 256C500 272 490 310 490 350Q512 326 540 340C542 310 536 272 524 256Z", "#E9553D") + pfad("M524 256C560 270 578 298 582 332Q600 316 622 326C606 284 566 258 524 256Z", "#C63E2C") + ell(480, 290, 30, 9, "#FFF3C0", -38, 'opacity=".7"')) + linie("M524 256L522 244", "#8A5030", 7)
    kopf = pfad("M520 392C520 366 576 366 578 392C580 420 566 456 549 456C532 456 518 420 520 392Z", "#54475A")
    o += ell(512, 396, 22, 10, "#54475A", 24) + ell(588, 396, 22, 10, "#3A3040", -24) + ell(512, 397, 12, 5, "#C9909A", 24) + kopf + in_form(kopf, ell(584, 430, 30, 56, "#3A3040"))
    o += kreis(534, 376, 14, "#FFF6E6") + kreis(551, 370, 17, "#FFF6E6") + kreis(567, 377, 13, "#EDE0CB")
    o += "".join(kreis(x, 403, 8, "#FFFDF6") + kreis(x+1, 404, 4.5, "#1E1620") + kreis(x-1, 402, 1.6, "#fff") for x in (536, 562)) + ell(549, 438, 15, 11, "#7A6A7C") + ell(543, 436, 3, 2, "#241C24") + ell(556, 436, 3, 2, "#241C24") + linie("M542 446q7 6 14 0", "#241C24", 3)
    # Zweiter Blick: Frosch freut sich über den Regen
    o += ell(826, 502, 60, 11, "#4DA8E0", 0, 'opacity=".85"') + f'<ellipse cx="826" cy="502" rx="42" ry="7" fill="none" stroke="#DDF2FF" stroke-width="2.5"/>'
    fr = pfad("M-28 0C-34 -22 -16 -36 0 -36C16 -36 34 -22 28 0Z", "#6CC04E") + ell(0, -9, 17, 12, "#D8EE9A") + kreis(-14, -36, 10, "#6CC04E") + kreis(14, -36, 10, "#5BA842") + "".join(kreis(a, -37, 5, "#fff") + kreis(a, -36, 3, "#1E1620") for a in (-14, 14)) + linie("M-12 -20Q0 -12 12 -20", "#24583A", 3) + linie("M-26 -4l-10 5M26 -4l10 5M-10 -4l-4 6M10 -4l4 6", "#4E9638", 6)
    o += g(fr, 826, 500)
    o += "".join(gras(x, y, s, f) for x, y, s, f in ((40, 540, 1.3, "#2F7A4C"), (170, 540, .9, "#2F7A4C"), (368, 534, .8, "#2F7A4C"), (930, 540, 1.3, "#245F46"), (760, 542, 1, "#245F46")))
    o += "".join(blume(x, y, h, .6, f, GELB) for x, y, h, f in ((100, 536, 80, ROT), (180, 548, 66, CREME), (326, 540, 60, CREME), (396, 548, 50, "#B9A2DC")))
    return o

def f_pfeil(d, spitze, w, f="#FFFFFF"):
    """geschwungene Bahn mit Pfeilspitze; spitze = (x, y, Winkel)"""
    x, y, a = spitze
    return linie(d, "#1F4F8F", w + 5, 'opacity=".16"') + linie(d, f, w, 'opacity=".92"') + g(pfad("M-4 -21L26 0L-4 21Q4 0 -4 -21Z", f), x, y, 1, a)

@bild("wasser", (215, 0, 565, 540))
def f_wasser():
    d, v = verlauf([(0, "#4FA8EE", 1), (.6, "#A8DCF8", 1), (1, "#DDF3FC", 1)]); o = d + rect(0, 0, B, H, v) + schein(480, 270, 420, "#FFFFFF", .55)
    o += schein(286, 86, 180, "#FFF2A8", .95) + "".join(g(pfad("M62 -7L94 0L62 7Z", "#FFC94F"), 286, 86, 1, i*30) for i in range(12)) + kreis(286, 86, 52, "#FFC94F") + in_form(kreis(286, 86, 52, "#000"), ell(310, 108, 52, 46, "#F9AE35")) + ell(266, 66, 14, 9, "#FFE9A6", -35)
    # ferne Berge
    o += pfad("M430 390L540 230L596 300L680 190L790 320L870 250L970 340V420H430Z", "#8FB6DE") + pfad("M680 190L652 225L668 222L680 236L696 220L714 228Z M540 230L520 260L538 254L548 266L566 262Z M870 250L848 272L866 268L878 278L892 270Z", "#FFFFFF")
    # großer Berg mit Schnee
    berg = "M452 430C520 370 560 300 604 238L640 196Q652 182 666 196L712 252L736 240L800 312L860 340C900 366 930 390 970 396V560H452Z"
    o += pfad(berg, "#5F9E86") + in_form(pfad(berg, "#000"), pfad("M652 160L690 260L668 330L720 420L690 560H980V160Z", "#3F7C6E") + pfad("M604 238L640 196Q652 182 666 196L712 252L736 240L764 272L738 268L722 290L700 272L682 296L660 266L640 292L624 268L596 290L576 282Z", "#FFFFFF") + pfad("M656 190L712 252L736 240L764 272L738 268L722 290L700 272L682 296L668 276L684 250Z", "#CFE2F5"))
    z = random.Random(5)
    o += "".join(tanne(x, y, s, "#2F7B55", "#1F5F43") for x, y, s in ((556, 372, .24), (578, 362, .3), (604, 378, .22), (742, 370, .28), (770, 384, .36), (798, 372, .24), (870, 408, .42), (906, 420, .5), (840, 396, .26), (940, 432, .46)))
    # Land rechts, Meer links
    o += pfad("M400 560C420 470 500 424 600 420C720 410 860 420 970 440V560Z", "#62B57A") + pfad("M600 560C640 490 760 456 970 476V560Z", "#4A9E66")
    meer = "M-10 372Q40 362 90 372T190 372T290 372T390 372T470 376C500 392 520 420 512 446C494 490 460 520 470 560H-10Z"
    o += pfad("M-10 372Q40 362 90 372T190 372T290 372T390 372T470 376C514 394 540 424 528 450C510 492 480 520 494 560H-10Z", "#F2D9A0")
    dv, vv = verlauf([(0, "#2F9BD6", 1), (1, "#1B5C9E", 1)]); o += dv + pfad(meer, vv)
    o += in_form(pfad(meer, "#000"), "".join(linie(f"M{x} {y}q14 -8 28 0t28 0", "#BDE8FA", 4, 'opacity=".75"') for x, y in ((30, 402), (150, 420), (300, 398), (70, 462), (228, 500), (370, 472), (130, 520), (420, 426), (16, 510))) + "".join(ell(252 + z.randint(-22, 22)*(1+i*.12), 386 + i*11, 30 - i*2, 3, "#FFE9A6", 0, 'opacity=".8"') for i in range(9)))
    # Segelboot
    o += g(pfad("M-30 0H34L22 14H-20Z", "#E9553D") + rect(-2, -52, 4, 52, "#8A5030") + pfad("M4 -52C28 -34 34 -18 34 -6H4Z", "#FFFFFF") + pfad("M-4 -44L-26 -6H-4Z", "#FFF3DC"), 356, 424, 1.05)
    # Fluss vom Berg zum Meer, mit Wasserfall
    dm, vm = verlauf([(0, "#3FA9E0", 0), (1, "#3FA9E0", 1)], "waagerecht"); o += dm + pfad("M486 436C468 430 446 426 420 432Q406 462 424 500C444 486 458 476 470 468Z", vm) + "".join(linie(a, "#D2F1FF", 3, 'opacity=".7"') for a in ("M478 448q-18 -6 -38 0", "M468 462q-14 4 -26 14"))
    fluss = "M650 292C644 316 668 326 660 348C646 376 700 382 706 402C716 430 650 432 626 442C594 456 612 478 574 486C540 494 520 456 482 438L466 470C506 488 512 528 570 524C636 520 624 486 656 472C700 454 752 446 732 402C720 376 674 372 678 352C686 328 660 316 660 292Z"
    o += pfad(fluss, "#3FA9E0") + in_form(pfad(fluss, "#000"), "".join(linie(a, "#D2F1FF", 3.5) for a in ("M654 300q4 18 10 24", "M668 362q10 14 32 24", "M710 420q-18 20 -54 30", "M620 466q-10 30 -56 30", "M540 492q-22 -18 -40 -28")))
    o += "".join(ell(x, y, a, b, "#9AA9B8") + ell(x-2, y-2, a*.6, b*.5, "#C3CFDA") for x, y, a, b in ((640, 440, 10, 6), (690, 372, 8, 5), (600, 502, 13, 7), (722, 446, 9, 6)))
    o += "".join(tanne(x, y, s, "#2F8F5C", "#24745A") for x, y, s in ((604, 438, .34), (772, 462, .5), (806, 476, .36), (684, 530, .46))) + laubbaum(876, 500, .5) + laubbaum(726, 514, .34)
    o += g(rect(-24, -28, 48, 28, "#FFF3DC") + rect(8, -28, 16, 28, "#E3D3BC") + pfad("M-32 -26L0 -52L32 -26Z", "#E9553D") + pfad("M0 -52L32 -26H12Z", "#C63E2C") + rect(-8, -18, 12, 18, "#8A5030") + rect(12, -20, 9, 9, "#5C8BE4"), 754, 526, 1)
    # Dunst über dem Meer
    o += "".join(linie(f"M{x} 356c-18 -20 18 -34 0 -56s14 -36 2 -54", "#FFFFFF", 9, f'opacity="{a}" stroke-dasharray="34 18"') for x, a in ((276, .95), (318, .8), (362, .95)))
    o += "".join(pfad(f"M{x} {y}c5 7 7 10 7 13a7 7 0 0 1 -14 0c0-3 2-6 7-13Z", "#FFFFFF", 'opacity=".95"') for x, y in ((298, 262), (342, 236), (300, 190), (356, 178)))
    # Regen und Schnee
    o += "".join(linie(f"M{x} {y}l-6 18", "#2F7FD0", 4.5) for x, y in [(578 + c*19 - r*5, 170 + r*30 + (c % 2)*13) for c in range(3) for r in range(3)])
    o += "".join(g("".join(linie("M0 -8V8", "#FFFFFF", 3, f'transform="rotate({a})"') for a in (0, 60, 120)), x, y, s) for x, y, s in ((648, 166, 1.1), (674, 156, .9), (696, 178, 1.2), (662, 184, .7), (720, 160, .8), (718, 198, .9), (690, 148, .7), (742, 184, 1)))
    # Wolken
    o += f_wolkenbank(462, 98, .82, "#FFFFFF", "#CBE3F6", "#FFFFFF") + f_wolkenbank(652, 104, 1.02, "#DCE6F4", "#AFC0DE", "#FFFFFF")
    # Bahnen des Kreislaufs: hoch, hinüber, hinab, zurück
    o += f_pfeil("M250 344C222 290 234 220 304 174", (304, 174, -33), 15)
    o += f_pfeil("M484 40C528 18 578 20 620 40", (620, 40, 28), 15)
    o += f_pfeil("M740 150C774 196 776 266 744 332", (744, 332, 116), 15)
    o += f_pfeil("M646 532C570 556 468 540 408 498", (408, 498, -143), 15)
    # Möwen und Fisch
    o += "".join(linie(f"M{x-14} {y}q7 -9 14 0q7 -9 14 0", "#22366B", 3.5) for x, y in ((150, 190), (182, 214), (410, 250)))
    o += g(pfad("M-30 0C-16 -18 16 -18 28 0C16 18 -16 18 -30 0Z", "#F58A2C") + pfad("M-26 0L-46 -14Q-40 0 -46 14Z", "#DD6C17") + kreis(14, -3, 3.5, "#1E1620") + linie("M-2 -10q6 10 0 20", "#DD6C17", 3), 176, 466, 1, -34) + "".join(kreis(x, y, r, "#D8F2FF", 'opacity=".9"') for x, y, r in ((140, 504, 5), (158, 492, 3.5), (126, 516, 6)))
    return o

def f_schwalbe(x, y, s, w=0):
    fl = pfad("M-4 -4C-18 -30 -40 -44 -66 -46C-46 -34 -36 -18 -18 6Z", "#22366B") + pfad("M10 -4C14 -30 30 -48 54 -56C40 -40 36 -20 26 4Z", "#182850")
    k = pfad("M38 0C32 -13 10 -10 -6 -6L-52 6L-28 9L-48 26C-20 16 -6 14 10 12C28 12 38 8 38 0Z", "#22366B")
    return g(fl + k + pfad("M36 3C24 14 2 13 -16 11C0 8 16 4 36 3Z", "#FFF3DC") + pfad("M38 0C36 8 28 10 22 8C26 4 30 1 38 0Z", "#C63E2C") + pfad("M37 -3L48 1L37 4Z", "#1E1620") + kreis(27, -3, 2.6, "#FFFFFF"), x, y, s, w)

def f_schirmchen(x, y, s, w, f="#FFFFFF"):
    """Löwenzahnsame: Nüsschen unten, Stiel, Haarschirm oben"""
    haare = "".join(linie(f"M0 -30Q{a*.5:.0f} {-40-b*.4:.0f} {a} {-30-b}", f, 2) + kreis(a, -30-b, 2.2, f) for a, b in ((-24, 6), (-18, 17), (-9, 24), (0, 27), (9, 24), (18, 17), (24, 6)))
    return g(linie("M0 0Q2 -16 0 -30", f, 2.2) + haare + ell(0, 3, 3.4, 8, "#8A5030"), x, y, s, w)

@bild("luft", (200, 0, 600, 540))
def f_luft():
    d, v = verlauf([(0, "#35A9B4", 1), (.55, "#A8DECB", 1), (1, "#FFF0CF", 1)]); o = d + rect(0, 0, B, H, v) + schein(470, 210, 400, "#FFF8DC", .8)
    o += wolke(96, 148, 1.1, "#FFFFFF", .85) + wolke(872, 372, 1.25, "#FFFFFF", .9) + wolke(150, 396, .7, "#FFFFFF", .7) + wolke(800, 70, .6, "#FFFFFF", .7)
    o += huegel(492, "#8CCF9F", 26, 1) + huegel(526, "#5DB37F", 16, 2.6)
    # Windlinien
    wind = lambda dd, w=7, a=.85: linie(dd, "#FFFFFF", w, f'opacity="{a}"')
    o += wind("M-20 96C90 60 170 130 250 96c30-14 26-48 0-46c-22 2-20 30 2 28") + wind("M640 318C730 292 800 352 880 320c26-12 22-38 2-36c-18 2-16 22 2 20", 6) + wind("M-10 270C60 250 100 290 170 268", 5, .7) + wind("M780 250C830 232 880 262 970 236", 5, .7) + wind("M330 470C420 440 520 500 660 456", 4, .7)
    # Heißluftballon
    X, Y = 462, 182
    huelle = f"M{X} {Y-158}C{X+100} {Y-158} {X+158} {Y-88} {X+154} {Y-10}C{X+148} {Y+70} {X+70} {Y+110} {X+38} {Y+160}H{X-38}C{X-70} {Y+110} {X-148} {Y+70} {X-154} {Y-10}C{X-158} {Y-88} {X-100} {Y-158} {X} {Y-158}Z"
    def bahn(k, f):
        return pfad(f"M{X} {Y-158}C{X+100*k:.0f} {Y-158} {X+158*k:.0f} {Y-88} {X+154*k:.0f} {Y-10}C{X+148*k:.0f} {Y+70} {X+70*k:.0f} {Y+110} {X+38*k:.0f} {Y+160}H{X-38*k:.0f}C{X-70*k:.0f} {Y+110} {X-148*k:.0f} {Y+70} {X-154*k:.0f} {Y-10}C{X-158*k:.0f} {Y-88} {X-100*k:.0f} {Y-158} {X} {Y-158}Z", f)
    h = pfad(huelle, "#E9553D") + bahn(.84, "#F58A2C") + bahn(.63, "#F9BC3C") + bahn(.39, "#FFF3DC") + bahn(.13, "#E9553D")
    zick = "M" + "L".join(f"{X-170+i*24} {Y+16+(i % 2)*22 - int(20*((i-7)/7)**2)}" for i in range(15))
    h += linie(zick, "#2C8C8C", 17) + linie(zick.replace("M", "M", 1), "#8FE0D0", 4)
    h += pfad(f"M{X+40} {Y-180}C{X+150} {Y-80} {X+130} {Y+60} {X+10} {Y+180}H{X+200}V{Y-180}Z", "#3B1B40", 'opacity=".17"') + ell(X-86, Y-86, 26, 52, "#FFFFFF", 34, 'opacity=".35"') + ell(X-112, Y-30, 7, 12, "#FFFFFF", 20, 'opacity=".5"')
    o += pfad(huelle, "#000", 'opacity="0"') + in_form(pfad(huelle, "#000"), h)
    o += rect(X-40, Y+157, 80, 12, "#22366B", 5)
    # Brenner, Seile, Korb
    o += "".join(linie(f"M{X+a} {Y+168}L{X+b} {Y+226}", "#7A4726", 4) for a, b in ((-34, -38), (-14, -20), (14, 20), (34, 38)))
    o += rect(X-11, Y+186, 22, 14, "#C3CCD3", 3) + pfad(f"M{X} {Y+160}C{X+16} {Y+174} {X+12} {Y+188} {X} {Y+188}C{X-12} {Y+188} {X-16} {Y+174} {X} {Y+160}Z", "#FF9A2E") + pfad(f"M{X} {Y+170}C{X+8} {Y+180} {X+5} {Y+187} {X} {Y+187}C{X-6} {Y+187} {X-8} {Y+180} {X} {Y+170}Z", "#FFE27A")
    korb = pfad(f"M{X-46} {Y+228}H{X+46}L{X+38} {Y+286}Q{X} {Y+292} {X-38} {Y+286}Z", "#C28449")
    o += korb + in_form(korb, "".join(rect(X-52+i*14+(7 if j % 2 else 0), Y+238+j*12, 9, 7, "#E0AE6C", 3) for i in range(8) for j in range(4)) + rect(X+14, Y+200, 60, 120, "#5F3522", 0, 'opacity=".3"')) + rect(X-52, Y+222, 104, 14, "#8A5030", 7)
    o += "".join(linie(f"M{X+a} {Y+236}v12", "#7A4726", 2.5) + ell(X+a, Y+258, 9, 13, "#E2C08A") + rect(X+a-5, Y+244, 10, 5, "#8A5030", 2) for a in (-52, 52))
    # Schwalben ziehen am Seil mit
    o += linie(f"M{X+50} {Y+232}C{X+86} {Y+230} {X+104} {Y+214} {X+130} {Y+204}", "#7A4726", 2.5) + f_schwalbe(X+170, Y+204, .9, -6) + f_schwalbe(X+212, Y+258, .62, -10) + f_schwalbe(150, 196, .55, 8)
    # Drachen
    dx, dy = 718, 130
    dr = pfad("M0 -96L66 -10L0 92L-66 -10Z", "#6A4C98") + pfad("M0 -96L66 -10H0Z", "#E9553D") + pfad("M0 -10H66L0 92Z", "#F9BC3C") + pfad("M0 -10V92L-66 -10Z", "#F58A2C") + pfad("M0 -96V-10H-66Z", "#5C8BE4") + pfad("M0 -96L66 -10L0 92Z", "#1B2440", 'opacity=".12"') + linie("M0 -96V92M-66 -10H66", "#8A5030", 5) + linie("M-48 -18L-10 -68", "#FFFFFF", 6, 'opacity=".5"')
    # Halteschnur bis zum Pflock im Gras
    o += linie(f"M{dx} {dy+6}C{dx+10} 290 {dx+30} 410 772 500", "#7A4726", 2.5)
    # Schwanz mit Schleifen, an der unteren Spitze festgemacht
    ux, uy = dx - 35, dy + 80
    o += linie(f"M{ux} {uy}C{ux-22} {uy+24} {ux+14} {uy+44} {ux-9} {uy+66}S{ux-36} {uy+88} {ux-18} {uy+102}", "#22366B", 3)
    o += "".join(g(pfad("M0 0L-20 -12V12Z", f) + pfad("M0 0L20 -12V12Z", f2) + kreis(0, 0, 5, "#22366B"), x, y, .9, w) for x, y, w, f, f2 in ((ux-4, uy+30, 40, "#E9553D", "#C63E2C"), (ux-9, uy+66, -40, "#F9BC3C", "#E29A1E"), (ux-18, uy+102, 45, "#5C8BE4", "#3B5FB8")))
    o += g(dr, dx, dy, .95, 24)
    # Pusteblume im Vordergrund
    px, py = 312, 358
    o += linie(f"M330 560C336 500 330 440 {px} {py}", "#6E9E48", 15) + linie(f"M335 560C341 500 336 440 {px+5} {py+6}", "#4F7F35", 5)
    for x, y, l, br, w, f, f2 in ((326, 548, 190, 30, -150, "#3F8F4E", "#2F7440"), (332, 548, 180, 30, -34, "#4FA05A", "#3F8F4E"), (330, 556, 150, 24, -108, "#3F8F4E", "#2F7440")):
        zk = f"M0 0L{l*.18:.0f} {-br*.4:.0f}L{l*.2:.0f} {-br}L{l*.42:.0f} {-br*.45:.0f}L{l*.46:.0f} {-br:.0f}L{l*.68:.0f} {-br*.4:.0f}L{l*.74:.0f} {-br*.8:.0f}L{l} 0L{l*.74:.0f} {br*.8:.0f}L{l*.68:.0f} {br*.4:.0f}L{l*.46:.0f} {br}L{l*.42:.0f} {br*.45:.0f}L{l*.2:.0f} {br}L{l*.18:.0f} {br*.4:.0f}Z"
        o += g(pfad(zk, f) + pfad(f"M0 0H{l}L{l*.74:.0f} {br*.8:.0f}L{l*.68:.0f} {br*.4:.0f}L{l*.46:.0f} {br}L{l*.42:.0f} {br*.45:.0f}L{l*.2:.0f} {br}L{l*.18:.0f} {br*.4:.0f}Z", f2) + linie(f"M6 0H{l*.8:.0f}", "#A9D08A", 3), x, y, 1, w)
    o += schein(px, py, 160, "#FFFFFF", .75) + kreis(px, py, 86, "#FFFFFF", 'opacity=".22"')
    z = random.Random(9)
    def kranz(r, n, versatz, kopf, a):
        st = ""; hr = ""; pk = ""
        for i in range(n):
            t = 2*pi*(i+versatz)/n
            # rechts oben sind Samen schon weggeweht
            if -1.05 < math.atan2(sin(t), cos(t)) < -.25: continue
            x, y = px + r*cos(t), py + r*sin(t)
            st += f"M{px} {py}L{x:.0f} {y:.0f}"; hr += "".join(f"M{x:.0f} {y:.0f}l{kopf*cos(t+q):.0f} {kopf*sin(t+q):.0f}" for q in (-1.2, -.6, 0, .6, 1.2)); pk += kreis(round(x), round(y), 2.6, "#FFFFFF")
        return linie(st, "#E4EFE2", 1.8) + linie(hr, "#FFFFFF", 2, f'opacity="{a}"') + pk
    o += kranz(58, 17, .5, 14, .75) + kranz(84, 24, 0, 18, 1) + kreis(px, py, 19, "#C9B27A") + "".join(kreis(px + z.randint(-12, 12), py + z.randint(-12, 12), 2.8, "#8A6A3A") for _ in range(20)) + kreis(px-6, py-7, 5, "#EBDBA8")
    # weggewehte Samen
    o += "".join(f_schirmchen(x, y, s, w) for x, y, s, w in ((398, 310, 1.1, 40), (450, 280, .9, 58), (392, 236, .75, 30), (560, 440, 1, 62), (630, 396, .8, 48), (690, 352, .65, 70), (352, 164, .6, 24), (650, 500, .9, 40), (184, 236, .7, -30), (726, 466, .6, 55)))
    # Zweiter Blick: Marienkäfer reist auf dem Blatt mit
    o += g(ell(0, 0, 18, 14, "#E9553D") + pfad("M2 -14Q20 -10 18 0Q16 14 2 14Z", "#C63E2C") + kreis(-17, 0, 8, "#1E1620") + linie("M-10 0H18", "#1E1620", 2) + "".join(kreis(a, b, 3, "#1E1620") for a, b in ((-4, -7), (8, -6), (-2, 7), (10, 6))) + kreis(-8, -8, 2.4, "#FFB7A3") + linie("M-22 -5l-7 -7M-22 3l-9 2", "#1E1620", 2), 418, 474, 1, 148)
    return o + gras(60, 540, 1.1, "#3E9C70") + gras(890, 542, 1.2, "#3E9C70") + schatten(774, 522, 18, 5) + g(pfad("M-7 -26H7L5 14L0 22L-5 14Z", "#C28449") + pfad("M0 -26H7L5 14L0 22Z", "#8A5030") + rect(-10, -31, 20, 9, "#E0AE6C", 3) + linie("M-8 -17L8 -13M-8 -13L8 -17", "#7A4726", 2.5), 772, 510, 1, -18) + gras(760, 548, .9, "#3E9C70")

@bild("schwimmen-sinken", (210, 0, 540, 540))
def f_schwimmen_sinken():
    d, v = verlauf([(0, "#F58A72", 1), (1, "#FFC7A0", 1)]); o = d + rect(0, 0, B, H, v) + schein(470, 230, 430, "#FFF0D0", .85)
    # Kachelfugen, Regalbrett, Fenster
    o += "".join(linie(f"M0 {y}H960", "#FFFFFF", 3, 'opacity=".18"') for y in (70, 150, 230, 310, 390)) + "".join(linie(f"M{x} {y}v80", "#FFFFFF", 3, 'opacity=".18"') for j, y in enumerate((70, 150, 230, 310)) for x in range(40 + (j % 2)*48, 960, 96))
    o += rect(20, 190, 164, 12, "#C28449", 4) + rect(20, 198, 164, 5, "#8A5030", 2) + rect(36, 122, 52, 68, "#2C8C8C", 10) + rect(66, 122, 22, 68, "#1F6A6E", 8) + rect(40, 112, 44, 14, "#F9BC3C", 5) + rect(108, 142, 56, 48, "#FFF3DC", 8) + rect(140, 142, 24, 48, "#E3D3BC", 6) + linie("M164 154q20 4 0 24", "#E3D3BC", 7)
    o += rect(790, 70, 140, 170, "#FFF3DC", 8) + rect(800, 80, 120, 150, "#A8DCF8", 4) + wolke(850, 128, .42) + pfad("M800 196Q840 164 880 190T920 184V230H800Z", "#7CC46E") + rect(856, 80, 8, 150, "#FFF3DC") + rect(800, 150, 120, 8, "#FFF3DC") + rect(782, 238, 156, 14, "#FFF3DC", 4)
    # Tisch
    o += rect(0, 424, B, 116, "#C28449") + rect(0, 424, B, 12, "#F1C88F") + "".join(linie(f"M{x} {y}h{l}", "#A5672F", 3, 'opacity=".6"') for x, y, l in ((30, 468, 130), (120, 514, 90), (760, 458, 110), (850, 508, 80), (400, 522, 170))) + ell(480, 468, 290, 20, "#5F3522", 0, 'opacity=".3"')
    # Becken: Rückwand
    L, R, O, U, W = 226, 734, 82, 458, 228
    o += rect(L, O, R-L, U-O, "#E8FBFF", 14, 'opacity=".34"') + rect(L+16, O-12, R-L-32, 14, "#FFFFFF", 6, 'opacity=".55"')
    dv, vv = verlauf([(0, "#8FE0EE", 1), (1, "#2F93BE", 1)]); o += dv + rect(L+6, W, R-L-12, U-W-6, vv, 10)
    o += "".join(pfad(f"M{x} {W}h{b}l{40} {220}h{-b*1.8:.0f}Z", "#FFFFFF", 'opacity=".12"') for x, b in ((268, 30), (350, 16), (500, 42), (620, 20)))
    o += rect(L+6, 424, R-L-12, 28, "#2477A0", 8)
    # Am Grund: Stein, Schraube, Münze
    o += ell(302, 434, 56, 8, "#12445E", 0, 'opacity=".4"')
    st = pfad("M252 430C246 404 268 380 298 382C316 370 344 386 346 406C362 420 350 436 330 436C304 442 262 442 252 430Z", "#8E8A96"); o += st + in_form(st, ell(330, 440, 60, 36, "#6A6676") + ell(282, 392, 30, 10, "#C3BFCC", -20) + "".join(kreis(x, y, r, "#5B5766") for x, y, r in ((290, 420, 4), (312, 404, 3), (272, 406, 2.5), (322, 426, 3))))
    o += ell(428, 436, 52, 7, "#12445E", 0, 'opacity=".4"')
    sc = pfad("M-44 -11H34L52 0L34 11H-44Z", "#D5DEE4") + pfad("M-44 0H52L34 11H-44Z", "#98A8B4") + "".join(linie(f"M{x} -12l9 24", "#6E808E", 3.5) for x in range(-34, 34, 12)) + rect(-62, -23, 20, 46, "#E9EDF0", 7) + rect(-62, 0, 20, 23, "#AEBAC4", 6) + rect(-62, -5, 12, 9, "#6E808E", 2) + linie("M-36 -7H28", "#FFFFFF", 3)
    o += g(sc, 436, 422, 1, 8)
    o += ell(534, 438, 38, 7, "#12445E", 0, 'opacity=".4"') + ell(532, 432, 33, 13, "#C98A2A", -6) + ell(531, 427, 33, 13, "#F9BC3C", -6) + ell(531, 427, 23, 8.5, "#FFD774", -6) + linie("M530 421v11M525 424l5 -3", "#C98A2A", 3.5) + linie("M504 428q4-8 18-11", "#FFF3C0", 3)
    # Knetkugel sinkt: Spur und Blasen
    o += linie("M652 244V300M670 252V292M636 262V286", "#E8FBFF", 4, 'opacity=".6" stroke-dasharray="14 9"')
    kn = kreis(653, 340, 34, "#4FB060"); o += kn + in_form(kn, ell(674, 358, 34, 34, "#2F8444") + ell(641, 326, 10, 6, "#A6E29A", -35)) + linie("M634 344q8 6 16 2M650 358q10 2 16 -6M656 320q8 0 12 6", "#2F8444", 3)
    o += "".join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#FFFFFF" fill-opacity=".35" stroke="#F2FDFF" stroke-width="2.5"/>' for x, y, r in ((676, 300, 9), (690, 270, 6), (668, 252, 4.5), (686, 236, 3.5), (626, 310, 5), (694, 324, 4)))
    # Schwimmende Dinge (vor dem Wasser, darunter anschließend eingetönt)
    # Korken: liegt hoch auf dem Wasser
    k0 = len(o)
    ko = rect(250, 196, 62, 38, "#D9A765", 11); o += ko + in_form(ko, rect(250, 220, 70, 20, "#B9844A") + "".join(ell(x, y, 3.5, 2, "#9C6A36", w) for x, y, w in ((266, 206, 20), (284, 214, -30), (300, 202, 10), (276, 226, 40), (296, 224, 0), (262, 218, 60)))) + ell(256, 215, 8, 19, "#F1C88F") + ell(256, 215, 3.5, 9, "#D9A765")
    o = o[:k0] + g(o[k0:], -8, 0)
    k0 = len(o)
    # Apfel: taucht fast ganz ein
    ap = "M374 222C356 206 326 214 328 248C330 282 352 300 366 298C372 296 378 296 384 298C398 300 420 282 420 248C422 214 392 206 374 222Z"
    a_ = pfad(ap, ROT); o += a_ + in_form(a_, ell(406, 268, 30, 50, ROT_D) + ell(346, 232, 7, 15, "#FFC1B0", 30)) + linie("M374 222Q372 204 382 192", BRAUN_D, 6) + blatt(378, 204, 36, 12, -20)
    o = o[:k0] + g(o[k0:], -20, 0)
    k0 = len(o)
    # Gummiente
    du = pfad("M430 192C444 188 452 204 470 200C480 188 482 180 488 174C474 164 470 150 474 136C480 114 498 104 516 104C540 104 556 122 556 144C556 160 548 170 540 176C558 184 566 198 564 210C558 240 526 248 496 248C456 248 424 232 430 192Z", "#FFD23F")
    o += du + in_form(du, ell(540, 236, 62, 30, "#F2AE22") + ell(560, 150, 20, 46, "#F2AE22") + ell(494, 122, 14, 8, "#FFF0A8", -35)) + linie("M468 214C486 232 516 230 532 208C516 214 498 212 484 204", "#E29A1E", 6) + pfad("M552 138C566 134 582 140 582 148C578 158 562 160 550 154Z", "#F58A2C") + pfad("M550 150Q566 152 582 148C578 158 562 160 550 154Z", "#DD6C17") + kreis(532, 132, 6.5, "#1E1620") + kreis(530, 130, 2.2, "#fff") + ell(538, 150, 7, 5, "#F58A2C", 0, 'opacity=".5"')
    o = o[:k0] + g(o[k0:], 504*.17 - 8, 240*.17, .83)
    k0 = len(o)
    # Holzschiffchen
    o += rect(627, 126, 6, 90, "#8A5030", 3) + pfad("M635 132C668 150 678 178 678 196H635Z", "#FFF3DC") + pfad("M635 160C658 170 672 184 678 196H635Z", "#E3D3BC") + pfad("M625 142L598 196H625Z", "#E9553D") + pfad("M631 126L652 133L631 142Z", "#E9553D")
    hb = pfad("M582 208H682Q672 244 646 244H606Q590 236 582 208Z", "#C28449"); o += hb + in_form(hb, rect(570, 228, 130, 30, "#A5672F") + linie("M592 220H670M604 236H650", "#E0AE6C", 3)) + rect(580, 204, 104, 9, "#F1C88F", 4)
    o = o[:k0] + g(o[k0:], -32, 0)
    k0 = len(o)
    # Knetboot: dieselbe Knete, flach ausgeformt mit Bug und Heck
    rumpf = "M640 202Q660 222 688 220Q716 218 732 194Q728 232 702 240Q686 244 668 240Q648 232 640 202Z"
    kb = pfad(rumpf, "#4FB060"); o += pfad("M640 202Q662 208 688 207Q714 206 732 194Q716 218 688 220Q660 222 640 202Z", "#2F8444") + kb + in_form(kb, pfad("M640 232Q690 244 736 220V260H640Z", "#2F8444") + "".join(ell(x, y, 3, 2, "#2F8444") for x, y in ((668, 228), (679, 232), (693, 229)))) + linie("M640 202Q660 222 688 220Q716 218 732 194", "#9BE08C", 4)
    o = o[:k0] + g(o[k0:], -6, -5)
    # Wasser darüber: was eintaucht, wird bläulich
    wk = f"M{L+6} {W}q16 -5 32 0" + "t32 0"*14 + f"H{R-6}V{U-16}Q{R-6} {U-6} {R-18} {U-6}H{L+18}Q{L+6} {U-6} {L+6} {U-16}Z"
    o += pfad(wk, "#2FA6D0", 'opacity=".27"') + linie(f"M{L+6} {W}q16 -5 32 0" + "t32 0"*14, "#F2FDFF", 4.5)
    o += "".join(ell(x, W+6, a, 2.5, "#F2FDFF", 0, 'opacity=".8"') for x, a in ((281, 40), (374, 50), (496, 70), (632, 56), (705, 26)))
    am = ell(-9, -12, 9, 7, "#3A2418") + kreis(2, -10, 5, "#3A2418") + kreis(11, -17, 7.5, "#3A2418") + kreis(13, -19, 2.6, "#fff") + kreis(14, -19, 1.3, "#1E1620") + linie("M9 -24l-3 -8M15 -23l6 -7M2 -9l10 8", "#3A2418", 2.5)
    o += g(am + pfad("M-24 -7Q-22 13 0 13Q22 13 24 -7Z", "#B0673A") + linie("M-23 -7H23", "#E0AE6C", 4) + linie("M-14 2q6 8 18 6", "#7A4020", 2.5), 424, W-3, .95)
    # Glas vorn
    o += rect(L, O, R-L, U-O, "none", 14, 'stroke="#F6FEFF" stroke-width="7"') + rect(L-6, O-6, R-L+12, 13, "#F6FEFF", 6) + rect(L+14, O+20, 10, 290, "#FFFFFF", 5, 'opacity=".55"') + rect(L+32, O+20, 4, 90, "#FFFFFF", 2, 'opacity=".55"') + rect(R-18, O+30, 5, 300, "#FFFFFF", 2, 'opacity=".35"') + rect(L-4, U-4, R-L+8, 14, "#2477A0", 6)
    # Handtuch links, Schälchen mit weiteren Proben rechts
    tu = pfad("M20 462L170 452L196 508L34 524Z", "#2C8C8C"); o += ell(112, 516, 100, 12, "#5F3522", 0, 'opacity=".3"') + tu + in_form(tu, "".join(pfad(f"M{x} 440h18l26 100h-18Z", "#FFF3DC") for x in (44, 84, 124)) + pfad("M20 496L200 484V540H20Z", "#12444A", 'opacity=".2"'))
    o += ell(846, 500, 92, 13, "#5F3522", 0, 'opacity=".3"') + pfad("M760 456H932Q920 500 846 500Q772 500 760 456Z", "#5C8BE4") + pfad("M880 456H932Q920 500 846 500Q900 490 880 456Z", "#3B5FB8") + ell(846, 456, 86, 17, "#A3C4FB") + ell(846, 458, 74, 11, "#3B5FB8")
    o += linie("M796 452l40 -20", "#F9BC3C", 9) + kreis(792, 455, 13, "none", 'stroke="#F9BC3C" stroke-width="7"') + linie("M832 434l6 11M822 439l5 9", "#F9BC3C", 6) + kreis(868, 446, 17, "#E9553D") + "".join(kreis(a, b, 2.6, "#FFF3DC") for a, b in ((863, 442), (873, 442), (863, 450), (873, 450))) + linie("M900 452l8 -34q8 -10 12 2l-6 28q-4 8 -7 0l4 -20", "#D5DEE4", 4)
    o += g(rect(-50, -13, 100, 26, "#D9A765", 8) + rect(-50, 2, 100, 11, "#B9844A", 5) + "".join(ell(x, -3, 3.5, 2, "#9C6A36") for x in (-30, -4, 24)) + ell(-44, 0, 7, 13, "#F1C88F"), 244, 500, 1, -12)
    return o

# gemeinsame Entenform (Blick nach links, Fuß bei 0/0): dieselbe Figur in fünf Stoffen
F_ENTE = ("M-30 -158C-2 -158 16 -138 14 -114C13 -100 6 -92 4 -84C24 -74 54 -78 86 -104C96 -58 76 0 8 0H-8C-52 0 -80 -26 -78 -58C-76 -76 -66 -86 -58 -94"
          "C-64 -98 -68 -104 -70 -108C-84 -104 -98 -106 -102 -112C-96 -122 -84 -126 -72 -126C-72 -146 -54 -158 -30 -158Z")
F_FLUEGEL = "M-36 -56C-10 -72 34 -66 62 -84C60 -44 34 -18 2 -20C-20 -22 -34 -38 -36 -56Z"
F_SCHNABEL = "M-70 -125C-84 -126 -96 -122 -102 -112C-98 -106 -84 -104 -70 -108C-66 -112 -66 -120 -70 -125Z"

def f_holzente():
    form = pfad(F_ENTE, "#E0AA68")
    m = "".join(linie(f"M-110 {y}C-60 {y-12} -20 {y+10} 30 {y-4}S80 {y-8} 110 {y}", "#B9773A", 3, 'opacity=".75"') for y in (-146, -128, -44, -26, -10))
    m += "".join(f'<ellipse cx="-30" cy="-118" rx="{a}" ry="{b}" fill="none" stroke="#B9773A" stroke-width="3" opacity=".7"/>' for a, b in ((10, 6), (22, 15), (36, 25)))
    m += pfad("M20 -170C40 -110 40 -40 10 10H110V-170Z", "#8A5030", 'opacity=".28"') + ell(-52, -136, 14, 8, "#FFE3B8", -35)
    return form + in_form(form, m) + pfad(F_SCHNABEL, "#B9773A") + pfad(F_FLUEGEL, "#C98C4C") + in_form(pfad(F_FLUEGEL, "#000"), "".join(linie(f"M-40 {y}C-10 {y-10} 20 {y+8} 70 {y-12}", "#9C6230", 3) for y in (-58, -44, -30))) + kreis(-38, -126, 7, "#3A2010") + kreis(-40, -128, 2, "#FFE3B8")

def f_metallente():
    d, v = verlauf([(0, "#FFFFFF", 1), (.3, "#B9C6D0", 1), (.48, "#6E8090", 1), (.56, "#E9F0F5", 1), (.8, "#9AA9B8", 1), (1, "#566778", 1)], "schraeg")
    form = pfad(F_ENTE, v)
    o = d + form + in_form(pfad(F_ENTE, "#000"), pfad("M-84 -40C-40 -24 30 -20 96 -50V-34C30 -2 -40 -8 -84 -26Z", "#FFFFFF", 'opacity=".75"') + linie("M-58 -140C-42 -154 -18 -154 -4 -142", "#FFFFFF", 7) + pfad("M70 -100C86 -60 70 -10 30 4H110V-110Z", "#33424F", 'opacity=".45"'))
    d2, v2 = verlauf([(0, "#D5DEE6", 1), (.5, "#F6FAFC", 1), (.6, "#76889A", 1), (1, "#B9C6D0", 1)])
    o += pfad(F_SCHNABEL, "#8496A6") + d2 + pfad(F_FLUEGEL, v2) + linie(F_FLUEGEL, "#F6FAFC", 2.5)
    o += "".join(kreis(a, b, 4.5, "#76889A") + kreis(a-1, b-1, 2, "#FFFFFF") for a, b in ((-22, -52), (-4, -30), (48, -66))) + kreis(-38, -126, 8, "#33424F") + kreis(-40, -129, 2.8, "#FFFFFF")
    o += g(pfad("M0 -16Q2 -2 16 0Q2 2 0 16Q-2 2 -16 0Q-2 -2 0 -16Z", "#FFFFFF"), -56, -132) + g(pfad("M0 -12Q2 -2 12 0Q2 2 0 12Q-2 2 -12 0Q-2 -2 0 -12Z", "#FFFFFF"), 40, -46)
    return o

def f_glasente():
    o = pfad(F_ENTE, "#BFF4F0", 'opacity=".3"') + in_form(pfad(F_ENTE, "#000"), pfad("M-80 -50C-50 0 40 10 90 -60V20H-90Z", "#7FE0E0", 'opacity=".5"') + pfad("M20 -170C44 -110 40 -40 10 10H110V-170Z", "#1F8E96", 'opacity=".22"'))
    o += linie(F_ENTE, "#F4FFFF", 5) + pfad(F_SCHNABEL, "#7FE0E0", 'opacity=".75"') + linie(F_SCHNABEL, "#F4FFFF", 2.5) + linie(F_FLUEGEL, "#F4FFFF", 3, 'opacity=".75"')
    o += linie("M-60 -126C-56 -144 -40 -150 -24 -148", "#FFFFFF", 9) + linie("M-66 -66C-70 -44 -58 -24 -40 -16", "#FFFFFF", 9) + ell(-28, -11, 24, 3.5, "#FFFFFF", 0, 'opacity=".8"') + linie("M76 -86C78 -66 72 -50 66 -40", "#FFFFFF", 5) + kreis(-10, -146, 4, "#FFFFFF")
    return o + kreis(-38, -126, 7, "#1F6A6E") + kreis(-40, -129, 2.5, "#FFFFFF")

def f_wollente():
    z = random.Random(31)
    # flauschiger Rand: kleine Kugeln entlang der Form
    rand = ((-30, -148), (-14, -146), (0, -132), (5, -112), (-2, -92), (14, -72), (38, -70), (62, -80), (78, -92), (82, -70), (76, -44), (64, -24), (46, -12), (24, -8), (0, -8), (-24, -9), (-48, -18), (-64, -34), (-70, -56), (-62, -76), (-52, -90), (-61, -108), (-64, -128), (-52, -146))
    o = "".join(kreis(a, b, 11, "#E4457A") for a, b in rand)
    form = pfad(F_ENTE, "#E4457A"); o += form
    m = "".join(linie(f"M{x} {y}l6 8l6 -8", "#F58AAE" if x < 10 else "#B9325F", 3.5) for j, y in enumerate(range(-150, 0, 14)) for x in range(-90 + (j % 2)*8, 96, 18))
    o += in_form(pfad(F_ENTE, "#000"), m + pfad("M24 -170C44 -110 40 -40 10 10H110V-170Z", "#6E1440", 'opacity=".25"'))
    o += g(pfad(F_SCHNABEL, "#F9BC3C") + linie("M-96 -113q12 5 24 1", "#E29A1E", 3), 0, 0)
    o += pfad(F_FLUEGEL, "#C93468") + "".join(linie(f"M{-30+i*3} {-56+i*9}C{-4+i*4} {-72+i*10} {30} {-64+i*10} {56-i*8} {-78+i*12}", "#F58AAE", 3) for i in range(4))
    o += kreis(-38, -126, 9, "#FFF3DC") + "".join(kreis(-38+a, -126+b, 1.8, "#3A2040") for a, b in ((-3, -3), (3, -3), (-3, 3), (3, 3))) + linie("M-41 -129l6 6M-35 -129l-6 6", "#3A2040", 1.8)
    return o

def f_papierente():
    P = lambda d, f: pfad(d, f)
    o = P("M-30 -158L10 -130L4 -84L-30 -92L-58 -94L-72 -126L-58 -148Z", "#FFFDF6") + P("M-30 -158L10 -130L-26 -118Z", "#F1E9D6") + P("M10 -130L4 -84L-26 -118Z", "#E0D5BC") + P("M-58 -94L-26 -118L4 -84L-30 -92Z", "#EFE6D0")
    o += P("M-58 -94L4 -84L-78 -54Z", "#FFFDF6") + P("M4 -84L86 -104L40 -44Z", "#F6F0E0") + P("M86 -104L76 -30L40 -44Z", "#D9CDB0") + P("M-78 -54L4 -84L40 -44L-20 -36Z", "#F1E9D6")
    o += P("M-78 -54L-20 -36L-46 0Z", "#E3D9C2") + P("M-20 -36L40 -44L46 0L-46 0Z", "#FFFDF6") + P("M40 -44L76 -30L46 0Z", "#C9BB9B")
    o += P("M-72 -127L-102 -112L-70 -108Z", "#F9BC3C") + P("M-102 -112L-70 -108L-72 -116Z", "#E29A1E") + P("M-36 -60L62 -84L8 -22Z", "#FFFDF6") + P("M-36 -60L8 -22L14 -52Z", "#E3D9C2")
    o += linie("M-30 -158L-26 -118L10 -130M-26 -118L-72 -126M-78 -54L40 -44L86 -104M-20 -36L-46 0M-20 -36L4 -84M-36 -60L62 -84", "#C9BB9B", 1.6)
    return o + P("M-44 -132L-34 -126L-44 -120L-52 -126Z", "#22366B")

@bild("stoffe", (188, 0, 585, 540))
def f_stoffe():
    d, v = verlauf([(0, "#17545C", 1), (1, "#2C8C8C", 1)]); o = d + rect(0, 0, B, H, v)
    o += "".join(rect(x, 0, 38, 540, "#FFFFFF", 0, 'opacity=".035"') for x in range(18, 960, 96))
    # Spotlichter von oben
    def spot(x, y0, y1, b):
        dv, vv = verlauf([(0, "#FFF3C4", .55), (1, "#FFF3C4", .08)])
        return dv + pfad(f"M{x-20} {y0}H{x+20}L{x+b} {y1}H{x-b}Z", vv) + schein(x, y1-70, 125, "#FFF0B8", .5)
    o += spot(384, 0, 262, 112) + spot(578, 0, 262, 112) + spot(302, 280, 486, 92) + spot(480, 280, 486, 92) + spot(658, 280, 486, 92)
    o += "".join(rect(x-24, -6, 48, 20, "#F9BC3C", 8) + ell(x, 14, 18, 4, "#FFF8DC") for x in (384, 578))
    # Holzregal
    def brett(y):
        return rect(206, y+24, 548, 14, "#0E3238", 4, 'opacity=".4"') + rect(198, y, 564, 26, "#C28449", 6) + rect(198, y, 564, 8, "#F1C88F", 4) + rect(198, y+18, 564, 8, "#8A5030", 4) + "".join(linie(f"M{x} {y+13}h{l}", "#A5672F", 2.5) for x, l in ((230, 80), (390, 50), (520, 110), (690, 40)))
    o += rect(198, 40, 20, 474, "#A5672F", 6) + rect(204, 40, 6, 474, "#C28449", 3) + rect(742, 40, 20, 474, "#8A5030", 6)
    o += brett(246) + brett(470)
    o += "".join(schatten(x, y, 80, 9, "#3A1E08", .35) for x, y in ((384, 249), (578, 249), (302, 473), (480, 473), (658, 473)))
    o += g(f_holzente(), 384, 247, 1.08) + g(f_metallente(), 578, 247, 1.08) + g(f_glasente(), 308, 471, 1) + g(f_wollente(), 482, 470, 1) + g(f_papierente(), 654, 471, 1)
    # Wollfaden hängt herab, eine Maus zieht daran; das Knäuel wartet rechts
    o += linie("M510 462C540 478 556 466 566 492C576 520 540 532 500 524C470 518 440 536 404 522", "#E4457A", 4)
    o += ell(372, 530, 52, 6, "#0E3238", 0, 'opacity=".35"') + linie("M340 522C312 534 300 508 278 520", "#F0A0A8", 4)
    mk = pfad("M338 526C336 506 354 496 374 500C388 502 396 510 408 522C398 528 380 530 360 530C348 530 339 530 338 526Z", "#B9B4C4"); o += mk + in_form(mk, ell(366, 534, 46, 12, "#948EA4"))
    o += kreis(381, 498, 10, "#B9B4C4") + kreis(381, 498, 5.5, "#F0A0A8") + kreis(394, 512, 3.2, "#1E1620") + kreis(408, 522, 3.6, "#E4697A") + linie("M402 521l14 -7M402 524l15 2", "#FFF3DC", 1.5) + ell(392, 529, 7, 3.5, "#F0A0A8")
    # Deko an der Seite: Knäuel, Holzklotz, Papierrolle
    o += schatten(820, 516, 46, 7, "#0E3238", .4) + kreis(818, 488, 30, "#E4457A") + "".join(linie(d_, "#F58AAE", 3) for d_ in ("M794 472C812 484 830 500 836 514", "M802 464C822 478 842 492 846 500", "M790 490C806 496 816 508 820 516", "M790 500C808 482 828 468 840 472"))
    o += schatten(128, 516, 70, 9, "#0E3238", .4) + rect(80, 450, 64, 64, "#E0AA68", 6) + rect(122, 450, 22, 64, "#B9773A", 4) + linie("M88 466q18 -6 30 4M88 490q14 8 30 0", "#B9773A", 3)
    o += g(rect(-34, -12, 68, 24, "#FFFDF6", 4) + rect(-34, 2, 68, 10, "#E0D5BC", 3) + ell(34, 0, 7, 12, "#F1E9D6"), 164, 506, 1, -14)
    return o


# ---------- Technik und Energie (Helfer mit g_) ----------

def g_glanz(x, y, a, b, w=0, o=.6): return ell(x, y, a, b, "#FFFFFF", w, f'opacity="{o}"')

@bild("schall", (196, 0, 620, 540))
def g_schall():
    d, v = verlauf([(0, "#3F2F6E", 1), (1, "#7A5AA8", 1)]); o = d + rect(0, 0, B, H, v)
    o += schein(350, 250, 430, "#FFB7A0", .6)
    for r in (390, 300, 215): o += kreis(350, 260, r, "#FFFFFF", 'opacity=".045"')
    z = random.Random(11)
    for i in range(16):
        x, y = z.randint(20, 940), z.randint(20, 190)
        o += kreis(x, y, z.choice((3, 4, 6)), z.choice(("#B9A2DC", "#F58A72", "#FFE3A3")), 'opacity=".7"')
    # Boden
    o += pfad("M-10 420C200 404 420 414 600 418C760 422 870 410 970 414V560H-10Z", "#E9705A") + pfad("M-10 492C240 472 520 500 970 476V560H-10Z", "#C9503F")
    # Schallwellen: Bögen um die Schlagstelle, nach rechts
    def bogen(r, w0, w1, f, dick, deck):
        cx, cy = 364, 300; a, b = w0*pi/180, w1*pi/180
        return linie(f"M{cx+r*cos(a):.0f} {cy+r*sin(a):.0f}A{r} {r} 0 0 1 {cx+r*cos(b):.0f} {cy+r*sin(b):.0f}", f, dick, f'opacity="{deck}"')
    for r, dick, deck, f in ((176, 17, 1, "#FFE3A3"), (212, 14, .85, "#FFB49F"), (247, 11, .65, "#FFE3A3")):
        o += bogen(r, -31, 21, f, dick, deck)
    # Kind hört zu: Kopf am rechten Rand, das Ohr ist zu uns und zur Trommel gewandt
    drum_o, o = o, ""
    H1, H2, H3 = "#D79A6E", "#C08257", "#A96C45"
    o += pfad("M800 430C790 470 750 480 720 560H1040V380Z", "#2C8C8C") + pfad("M880 440C860 480 850 520 850 560H1040V400Z", "#1F6A6E")
    o += pfad("M812 340H920V440C880 470 830 462 812 438Z", H2)
    kopf = pfad("M770 190C770 70 860 30 1060 40V390C930 420 852 418 812 380C780 350 768 270 770 190Z", "#EDB98F")
    o += kopf + in_form(kopf, ell(900, 424, 150, 60, H1))
    # Auge, Braue, Wange, Mund
    o += ell(890, 222, 13, 18, "#2A2230") + kreis(886, 215, 5, "#FFFFFF") + linie("M864 190Q890 172 920 184", "#5C351F", 10)
    o += ell(892, 288, 30, 19, "#F0806A", 0, 'opacity=".45"')
    o += ell(998, 222, 13, 18, "#2A2230") + kreis(994, 215, 5, "#FFFFFF") + linie("M968 184Q996 172 1024 190", "#5C351F", 10)
    o += pfad("M916 318Q952 328 990 316C984 360 928 362 916 318Z", "#7A2A2E") + pfad("M922 322Q952 329 983 321L980 332Q952 340 926 333Z", "#FFFDF6") + linie("M940 252q-12 22 6 32", H1, 7)
    # Haare
    haar = pfad("M1060 10C880 0 776 34 748 130C730 196 742 250 756 290C770 262 772 240 780 226C776 190 790 160 808 148C806 172 812 186 822 194C836 160 856 138 882 128C880 146 884 156 892 164C914 130 944 114 1060 112Z", "#5C351F")
    o += haar + in_form(haar, ell(1040, 60, 110, 90, "#47291A") + linie("M790 110C820 62 870 40 930 36M776 160C782 130 796 110 812 98M850 100C880 70 920 60 960 62", "#8A5A38", 9))
    # Ohr, groß
    ohr = pfad("M790 228C766 200 716 206 706 250C698 288 718 310 726 330C736 362 764 372 780 354C794 338 790 318 802 300C818 276 814 248 790 228Z", "#EDB98F")
    o += pfad("M790 228C766 200 716 206 706 250C698 288 718 310 726 330C736 362 764 372 780 354C794 338 790 318 802 300C818 276 814 248 790 228Z", H2, 'transform="translate(8 5)"') + ohr
    o += linie("M782 244C762 222 728 228 722 262C717 288 732 300 740 320", H2, 11) + pfad("M776 260C760 244 738 252 740 276C742 290 750 294 752 306C752 318 758 326 770 322C770 308 784 296 786 282C788 272 784 266 776 260Z", H1) + pfad("M774 276C766 268 756 272 758 286C762 292 768 296 768 304C776 298 782 284 774 276Z", H3) + ell(776, 296, 9, 13, "#EDB98F", 20) + g_glanz(718, 250, 6, 16, 24, .45)
    o = drum_o + g(o, -90, 0)
    # Trommel
    hinter, o = o, ""
    o += schatten(350, 476, 215, 28, "#3A1420", .35)
    wand = "M170 272V412C170 446 250 472 350 472C450 472 530 446 530 412V272Z"
    k = pfad(wand, ROT)
    o += k + in_form(k, rect(420, 260, 140, 230, ROT_D) + rect(492, 260, 60, 230, "#A62F22") + rect(196, 280, 24, 200, ROT_H, 12, 'opacity=".8"'))
    # Spannschnüre
    ob = [(186, 298), (250, 320), (350, 330), (450, 320), (514, 298)]; un = [(206, 438), (296, 456), (404, 456), (494, 438)]
    zz = "M" + "L".join(f"{x} {y}" for p in zip(ob, un + [None]) for q in p if q for x, y in (q,))
    o += linie(zz, "#8F2A1F", 9, 'opacity=".45" transform="translate(5 6)"') + linie(zz, CREME, 6)
    # Reifen unten und oben
    o += linie("M170 414C170 448 250 474 350 474C450 474 530 448 530 414", GELB, 24) + linie("M450 466C500 454 530 436 530 414", GELB_D, 24) + linie("M186 432C216 450 260 462 300 466", GELB_H, 6)
    o += "".join(kreis(x, y, 7, GELB_H) for x, y in un)
    o += ell(350, 272, 186, 62, GELB_D) + ell(350, 266, 186, 60, GELB) + ell(350, 266, 162, 48, "#FFF3DC")
    fell = ell(350, 266, 162, 48, "#000"); o += in_form(fell, ell(350, 244, 176, 34, SAND) + ell(300, 286, 90, 18, "#FFFFFF", 0, 'opacity=".55"'))
    o += "".join(kreis(x, y, 7, GELB_H) for x, y in ob)
    # Schlagstelle: Ringe im Fell
    for a, b, deck in ((34, 11, 1), (66, 20, .7), (102, 31, .4)): o += f'<ellipse cx="338" cy="268" rx="{a}" ry="{b}" fill="none" stroke="#E29A1E" stroke-width="4" opacity="{deck}"/>'
    # Reiskörner springen
    korn = lambda x, y, w, s=1: ell(x+2, y+2, 10*s, 4.6*s, "#B98D55", w) + ell(x, y, 10*s, 4.6*s, "#FFFDF4", w)
    z = random.Random(4)
    for x, y in ((230, 262), (262, 288), (415, 280), (440, 252), (478, 268), (290, 242), (390, 296), (250, 244), (460, 290), (398, 238), (210, 276)): o += korn(x, y, z.randint(-30, 30))
    for x, y in ((268, 188), (300, 140), (398, 176), (436, 128), (360, 108), (462, 196), (232, 214), (420, 214), (378, 150), (482, 154), (326, 190)):
        o += korn(x, y, z.randint(0, 180), 1.15) + linie(f"M{x+(x-350)*-.06:.0f} {y+20}v{z.randint(10, 22)}", "#FFF3DC", 3.5, 'opacity=".55"')
    # Schlägel in der Faust
    stab = "M326 254L112 112"
    o += linie(stab, "#A5672F", 18) + linie("M322 247L112 107", HOLZ_H, 6)
    o += kreis(336, 258, 30, "#F4E2C0") + in_form(kreis(336, 258, 30, "#000"), ell(352, 272, 30, 26, "#D9BE8E")) + g_glanz(326, 248, 9, 6, -30, .9)
    o += schatten(330, 290, 40, 9, "#8A5A2C", .25)
    h, hd = "#8F5B3C", "#744629"
    f = linie("M-420 -92L-52 -8", GELB, 62) + linie("M-420 -72L-56 10", GELB_D, 22) + linie("M-52 -26L-44 14", GELB_D, 16)
    f += pfad("M-46 -26C-24 -42 24 -42 46 -24C58 -8 52 18 40 26L-30 26C-46 18 -54 -8 -46 -26Z", h)
    for i, x in enumerate((-22, -1, 20, 40)):
        f += linie(f"M{x} -16Q{x+8} 6 {x-1} 22", hd, 22) + linie(f"M{x-2} -18Q{x+5} 4 {x-3} 19", h, 17)
    f += linie("M-30 -30Q-2 -40 24 -24", h, 19) + ell(23, -24, 7, 5, "#C98B5E", 30)
    o += g(f, 170, 150, 1, 34)
    for a in ((372, 222, 396, 200), (386, 250, 420, 244), (296, 214, 282, 188)): o += linie(f"M{a[0]} {a[1]}L{a[2]} {a[3]}", "#FFFDF4", 7)
    o = hinter + g(o, 90, 94.8, .8)
    # Maus hält sich die Ohren zu
    M, M2, ROSA = "#C9C0D6", "#A79BBB", "#F2A0AE"
    mm = schatten(0, 56, 56, 9, "#3A1420", .3)
    mm += linie("M34 44C80 58 96 30 74 14", "#E58F9B", 7)
    body = pfad("M-36 52C-46 16 -26 -6 0 -6C26 -6 46 16 36 52C20 58 -20 58 -36 52Z", M); mm += body + in_form(body, ell(36, 36, 26, 46, M2)) + ell(0, 34, 18, 22, "#EAE5F0")
    mm += ell(-18, 54, 15, 8, ROSA) + ell(18, 54, 15, 8, ROSA)
    mm += kreis(-34, -52, 25, M) + kreis(34, -52, 25, M2) + kreis(-34, -52, 15, ROSA) + kreis(34, -52, 15, "#D9848F")
    head = ell(0, -24, 38, 32, M); mm += head + in_form(head, ell(36, -12, 24, 36, M2))
    mm += linie("M-22 -30q8 7 16 1M6 -29q8 6 16 -1", "#3A2A45", 4.5) + ell(0, -12, 7, 5, ROSA) + linie("M-6 -1Q0 -6 6 -1", "#7A4A5A", 3.5) + linie("M-14 -10L-40 -12M-13 -4L-36 4M14 -10L40 -12M13 -4L36 4", "#8D7FA6", 2)
    for s in (-1, 1):
        mm += linie(f"M{s*24} 16Q{s*66} -2 {s*46} -46", "#B3A8C6" if s < 0 else "#988BB0", 15)
        mm += g(pfad("M-15 8C-20 -10 -14 -20 -9 -17C-8 -26 2 -27 3 -18C10 -26 18 -19 14 -10C20 2 14 16 0 17C-8 17 -13 14 -15 8Z", "#E4DDEE" if s < 0 else "#D3CAE2") + linie("M-7 -14L-5 -4M4 -16L4 -5", "#9C8FB5", 3), s*38, -54, 1, s*22)
    o += g(mm, 552, 440, 1.08)
    return o

G_DINO = ("M-92 -30C-62 -42 -46 -70 -16 -78C0 -84 8 -98 14 -110C18 -130 40 -138 60 -132L84 -122C92 -117 90 -106 82 -105L48 -101L81 -85C81 -76 66 -73 54 -76"
    "C44 -80 36 -78 34 -70C36 -64 36 -60 34 -56L50 -53C56 -52 57 -46 56 -40L51 -45L49 -37L44 -46L30 -44C27 -36 22 -30 14 -26L16 -9L28 -8C34 -7 35 -3 34 0H1L-2 -17"
    "C-6 -20 -9 -20 -12 -18L-15 -9L-4 -8C2 -7 3 -3 2 0H-32L-28 -26C-38 -36 -54 -38 -92 -30Z")
G_ZAEHNE = "M48 -101L76 -106.5L73 -97L68 -101L63 -96L58 -101L53 -97ZM56 -95.5L60.5 -101L64 -92L69 -96.5L72.5 -88L64 -88Z"
G_ZACKEN = "M-70 -44L-66 -58L-56 -54L-50 -70L-40 -67L-32 -84L-20 -78L-12 -94L-1 -86L2 -104L12 -97L10 -118L20 -116L22 -134L32 -128L26 -110L12 -92L-10 -76L-40 -58Z"

@bild("licht-schatten", (146, 0, 594, 540))
def g_licht_schatten():
    d, v = verlauf([(0, "#141A42", 1), (1, "#27306A", 1)]); o = d + rect(0, 0, B, H, v)
    # Tapete
    for i in range(13):
        for j in range(7):
            x, y = i*80 + (40 if j % 2 else 0) + 6, j*64 + 20
            o += pfad(f"M{x} {y-7}L{x+2} {y-2}L{x+7} {y}L{x+2} {y+2}L{x} {y+7}L{x-2} {y+2}L{x-7} {y}L{x-2} {y-2}Z", "#3A4488", 'opacity=".55"')
    # Fenster mit Mond
    o += rect(30, 50, 150, 190, "#4A5296", 8) + rect(42, 62, 126, 166, "#0D1134") + kreis(98, 118, 30, "#FFF3CF") + kreis(112, 108, 27, "#0D1134")
    o += "".join(kreis(x, y, r, "#FFE9C4") for x, y, r in ((142, 86, 2.5), (62, 180, 2), (138, 160, 3), (68, 84, 2), (120, 206, 2)))
    o += linie("M105 62V228M42 146H168", "#4A5296", 9) + rect(20, 236, 170, 14, "#5A63AA", 6)
    o += pfad("M16 40C40 90 46 160 26 270L4 270V40Z", "#7A3E62") + pfad("M26 40C30 100 30 180 26 270L16 268C28 190 22 100 16 40Z", "#62304F") + linie("M2 40H200", "#8A5030", 8)
    FX, FY, K = 240, 440, 2.3
    # Lichtfleck an der Wand
    wand = ell(575, 232, 318, 262, "#000")
    i = neu_id(); o += f'<radialGradient id="{i}"><stop offset="0" stop-color="#FFF4C2"/><stop offset=".6" stop-color="#FFE08A"/><stop offset=".92" stop-color="#EDB557"/><stop offset="1" stop-color="#C98F55" stop-opacity=".85"/></radialGradient>'
    o += schein(575, 232, 400, "#FFC75E", .32) + ell(575, 232, 318, 262, f"url(#{i})")
    # Schatten: dieselben Formen, von der Lampe aus um K vergrößert
    TX, TY = 362, 388
    buecher_ = rect(300, 388, 128, 26, "#000", 5) + rect(310, 414, 134, 28, "#000", 5)
    dino = pfad(G_DINO, "#000") + pfad(G_ZACKEN, "#000") + pfad(G_ZAEHNE, "#000")
    wurf = g(g(dino, TX, TY) + buecher_, FX*(1-K), FY*(1-K), K)
    o += in_form(wand, f'<g opacity=".9">{wurf.replace("#000", "#232A5E")}</g>')
    # Boden
    o += rect(0, 436, B, 110, "#5A3A52") + rect(0, 436, B, 9, "#3E2642") + linie("M0 478H960M0 522H960M180 445V478M610 445V478M400 478V522M800 478V522", "#452B45", 3)
    o += ell(380, 462, 190, 20, "#FFC75E", 0, 'opacity=".28"')
    # Lichtkegel
    d, v = verlauf([(0, "#FFF2B0", .62), (1, "#FFF2B0", .05)], "waagerecht")
    o += d + pfad(f"M{FX-6} {FY-18}L430 70L720 420L{FX+14} {FY+14}Z", v, 'opacity=".55"')
    # Bücherstapel
    o += schatten(400, 472, 100, 10, "#1A0E22", .5)
    def band(x, y, b, h, f, f2): return rect(x, y, b, h, f, 6) + rect(x+b*.66, y, b*.34, h, f2, 5) + rect(x+10, y+6, b-14, h-12, "#FFF3DC", 2) + rect(x+b*.66, y+6, b*.34-4, h-12, "#E0CDA4") + rect(x, y, 13, h, f, 6) + rect(x+22, y+h*.5-1.5, b-40, 3, "#D8C49C")
    o += band(310, 442, 136, 30, BLAU, BLAU_D) + band(300, 414, 128, 28, ROT, ROT_D) + band(308, 388, 120, 26, GELB, GELB_D)
    # Spielzeugdino, von links angeleuchtet
    k = pfad(G_DINO, "#4FB06E")
    toy = pfad(G_ZACKEN, ORANGE) + k + in_form(k, pfad("M-100 -20C-60 -34 -20 -50 6 -60C30 -72 26 -90 36 -102L100 -100V10H-100Z", "#2F8456", 'opacity=".75"') + pfad("M32 -70C40 -46 24 -24 6 -26C18 -40 22 -54 32 -70Z", "#CDE79A") + ell(-10, -34, 17, 21, "#3F9C62", 20))
    toy += pfad(G_ZAEHNE, "#FFFDF6") + kreis(56, -117, 7, "#FFFDF6") + kreis(58, -116, 4, "#1C1424") + kreis(56.500, -118, 1.500, "#fff") + kreis(80, -117, 2.500, "#1F5A3A")
    toy += linie("M-60 -46C-36 -58 -16 -68 -4 -70M26 -124Q40 -132 54 -127", "#A6E3A8", 5) + "".join(kreis(a, b, 3, "#2F8456") for a, b in ((-26, -54), (-14, -62), (-36, -48), (4, -52)))
    o += g(toy, TX, TY)
    # Taschenlampe auf einem Bauklotz
    o += schatten(194, 498, 112, 11, "#1A0E22", .5)
    o += rect(162, 462, 76, 36, "#3FA36C", 5) + rect(214, 462, 24, 36, "#24745A", 4) + rect(166, 465, 44, 7, "#8FD3AE", 3) + kreis(190, 483, 9, "#24745A")
    t = rect(-150, -23, 112, 46, ROT, 14) + rect(-150, 6, 112, 17, ROT_D, 8) + rect(-140, -17, 92, 8, ROT_H, 4) + rect(-112, -29, 30, 9, NACHT, 4) + "".join(rect(x, -23, 7, 46, "#A62F22") for x in (-72, -62, -52))
    t += pfad("M-42 -23L-8 -36H6V36H-8L-42 23Z", METALL_D) + pfad("M-42 4L-8 8L6 8V36H-8L-42 23Z", "#97A3AC") + linie("M-38 -18L-8 -29", "#FFFFFF", 5) + ell(6, 0, 11, 36, "#FFF9D6") + ell(8, -10, 5, 14, "#FFFFFF")
    o += g(t, FX-6, FY, 1, -18) + schein(FX+4, FY-4, 66, "#FFF6C0", .85)
    # Kind schaut unter der Decke hervor
    o += rect(762, 334, 220, 180, "#8A5030", 18) + rect(776, 348, 210, 160, "#A5672F", 14)
    o += ell(866, 420, 88, 40, "#C9D3F5") + ell(890, 436, 70, 30, "#A9B6E8")
    o += mensch(852, 510, .62, 2, "schwarz", "locken", (TUERKIS, TUERKIS_D), ((-60, -30, -40, -50), (60, -30, 40, -50)), "offen", -.9)
    decke = "M736 446C790 420 840 440 870 430C910 418 940 434 970 426V560H748C736 520 730 478 736 446Z"
    q = pfad(decke, "#6A8AE0"); o += q + in_form(q, pfad("M880 400H990V580H900C920 520 912 450 880 400Z", "#4A68C0") + "".join(kreis(760 + i*46 + (23 if j % 2 else 0), 470 + j*34, 6, "#FFE3A3") for i in range(5) for j in range(3))) + linie("M740 448C792 424 840 444 870 434C910 422 940 438 968 430", "#A3C4FB", 10)
    o += "".join(ell(x, 440, 15, 12, "#8F5B3C") + linie(f"M{x-6} 436v10M{x+1} 434v12M{x+8} 436v10", "#744629", 3) for x in (808, 896))
    return o

@bild("muell", (194, 0, 590, 540))
def g_muell():
    d, v = verlauf([(0, "#BFEBD5", 1), (1, "#E9F7DC", 1)]); o = d + rect(0, 0, B, H, v) + schein(465, 210, 390, "#FFFBE0", .95)
    o += wolke(110, 70, .9) + wolke(850, 56, 1.05)
    # Häuser in hellem Grün
    def haus(x, b, h, f, fd, dach, dd, hoch_=64):
        y = 420 - h; s = rect(x, y, b, h, f) + rect(x+b*.72, y, b*.28, h, fd)
        s += rect(x+b*.68, y-hoch_+8, 18, 38, dd) + pfad(f"M{x-12} {y+4}L{x+b/2} {y-hoch_}L{x+b+12} {y+4}Z", dach) + pfad(f"M{x+b/2} {y-hoch_}L{x+b+12} {y+4}H{x+b/2}Z", dd)
        for fy in range(int(y)+22, 370, 62):
            for fx in (x+18, x+b-52): s += rect(fx, fy, 34, 38, "#FFFDF4", 5) + rect(fx+4, fy+4, 26, 30, "#8CC9D6", 3) + linie(f"M{fx+17} {fy+4}v30M{fx+4} {fy+19}h26", "#FFFDF4", 3.5) + rect(fx-3, fy+38, 40, 6, fd, 3)
        return s
    o += haus(-20, 150, 170, "#A9D9B5", "#93C8A2", "#5FA884", "#4B9070") + haus(138, 118, 220, "#F6E7C4", "#E8D4A8", "#E48A6A", "#CC7052")
    o += haus(704, 128, 196, "#CDE8A8", "#B8D78F", "#5E9A8C", "#498174") + haus(842, 140, 164, "#A9D9B5", "#93C8A2", "#E48A6A", "#CC7052")
    o += laubbaum(286, 420, .95, "#7CC08C", "#5BA876", "#A6DBAE") + laubbaum(640, 420, 1.05, "#7CC08C", "#5BA876", "#A6DBAE") + busch(468, 420, 1.3, "#8FCB95", "#72B57E")
    # Gehweg und Straße
    o += rect(0, 416, B, 76, "#D9D6C8") + rect(0, 416, B, 8, "#EDEBDF") + linie("".join(f"M{x} 424L{x-24} 492" for x in range(40, 1040, 96)), "#C4C0B0", 3)
    o += rect(0, 488, B, 12, "#B9B5A6") + rect(0, 500, B, 40, "#7C8494") + "".join(rect(x, 520, 74, 9, "#E9EDF0", 4) for x in range(30, 960, 160))

    # Waschbär schaut hinter der grauen Tonne hervor
    G1, G2, DK = "#9B97A0", "#7E7985", "#2F2A38"
    w = linie("M24 120C78 116 88 70 66 40", G1, 30) + linie("M24 120C78 116 88 70 66 40", DK, 30, 'stroke-dasharray="14 18" stroke-dashoffset="-10"')
    w += pfad("M-34 30C-40 80 -30 130 0 132C34 130 44 70 32 30Z", G1)
    for s in (-1, 1): w += pfad(f"M{s*46} -18L{s*40} -58Q{s*30} -62 {s*10} -38Z", G1 if s < 0 else G2) + pfad(f"M{s*39} -28L{s*37} -50Q{s*30} -50 {s*20} -38Z", DK)
    kopf = pfad("M-52 6L-64 20L-46 18C-34 40 -14 46 0 46C14 46 34 40 46 18L64 20L52 6C54 -30 30 -44 0 -44C-30 -44 -54 -30 -52 6Z", G1)
    w += kopf + in_form(kopf, rect(8, -60, 80, 130, G2))
    w += pfad("M-4 -2C-18 -22 -44 -18 -50 8C-40 24 -16 22 -4 8Z", DK) + pfad("M4 -2C18 -22 44 -18 50 8C40 24 16 22 4 8Z", DK)
    w += linie("M-44 -14Q-28 -28 -8 -14M44 -14Q28 -28 8 -14", "#F4F1EE", 8) + linie("M0 -42V-14", "#6A6574", 6)
    w += kreis(-25, 1, 9, "#FFF6E4") + kreis(25, 1, 9, "#FFF6E4") + kreis(-23, 2, 6.5, "#1A1422") + kreis(23, 2, 6.5, "#1A1422") + kreis(-25, -1, 2.2, "#fff") + kreis(21, -1, 2.2, "#fff")
    w += pfad("M-20 20C-14 6 14 6 20 20C16 34 6 40 0 40C-6 40 -16 34 -20 20Z", "#F4F1EE") + ell(0, 18, 9, 7, DK) + linie("M0 24v6M-8 31Q0 36 8 31", DK, 3)
    o += g(w, 724, 324, .98, 10)

    def tonne(x, f, fd, fh, zeichen):
        s = schatten(x+6, 492, 74, 10, "#1B2440", .3)
        # offener Deckel steht hinten hoch
        deckel = f"M{x-54} 304L{x-48} 220Q{x-46} 208 {x-32} 208H{x+44}Q{x+58} 208 {x+58} 222L{x+54} 304Z"
        s += pfad(deckel, fd) + pfad(f"M{x-42} 296L{x-37} 225Q{x-36} 219 {x-29} 219H{x+40}Q{x+46} 219 {x+46} 226L{x+43} 296Z", f, 'opacity=".75"') + rect(x-30, 201, 72, 12, fd, 6)
        s += pfad(f"M{x-58} 302H{x+58}L{x+50} 326H{x-50}Z", "#241C30")
        s += kreis(x-42, 478, 15, "#2C2A38") + kreis(x+42, 478, 15, "#2C2A38")
        k = pfad(f"M{x-57} 312Q{x} 328 {x+57} 312L{x+46} 478Q{x+45} 488 {x+34} 488H{x-34}Q{x-45} 488 {x-46} 478Z", f)
        s += k + in_form(k, rect(x+18, 290, 70, 220, fd) + rect(x-46, 344, 10, 126, fh, 5) + rect(x-70, 460, 140, 7, fd))
        s += linie(f"M{x-58} 310Q{x} 328 {x+58} 310", fh, 13) + linie(f"M{x+12} 320Q{x+40} 318 {x+58} 310", f, 13)
        s += kreis(x, 397, 35, "#FFF8E6") + g(zeichen, x, 397)
        return s
    papier = pfad("M-17 -21H8L18 -11V21H-17Z", "#3B5FB8") + pfad("M8 -21V-11H18Z", "#A3C4FB") + linie("M-9 -5H10M-9 4H10M-9 13H4", "#FFF8E6", 3.5)
    dose = rect(-14, -12, 28, 31, "#D98F12", 2) + ell(0, 19, 14, 4, "#D98F12") + linie("M-13 -5Q0 -1 13 -5M-13 4Q0 8 13 4M-13 13Q0 17 13 13", "#8A5C10", 2.5) + ell(0, -12, 14, 5, "#FFE3A3") + ell(0, -12, 10, 3, "#8A5C10") + ell(15, -22, 11, 4.5, "#D98F12", -40)
    apfel_z = pfad("M0 -12C-10 -20 -22 -10 -18 6C-14 20 -5 22 0 18C5 22 14 20 18 6C22 -10 10 -20 0 -12Z", "#8A5030") + linie("M0 -12Q0 -20 5 -23", "#8A5030", 4) + blatt(3, -19, 15, 6, -15, "#3FA36C", None)
    sack = pfad("M-18 20C-22 0 -14 -6 -7 -10L-11 -20Q0 -15 11 -20L7 -10C14 -6 22 0 18 20Z", "#4C5262") + linie("M-8 -9H8", "#FFF8E6", 3.5)
    for x, f, fd, fh, z in ((262, "#4C7FDB", "#3660B0", "#8CB4F6", papier), (384, "#F9BC3C", "#D9911A", "#FFE08A", dose), (506, "#9A5C36", "#713F22", "#C08660", apfel_z), (628, "#666D7E", "#474D5C", "#959CAC", sack)):
        o += tonne(x, f, fd, fh, z)
    # Waschbärpfote am Tonnenrand
    for y in (362, 388): o += g(pfad("M16 -8C6 -12 -8 -11 -12 -7C-18 -6 -18 -1 -12 -1C-18 1 -17 6 -11 6C-14 10 -8 13 -2 10C6 12 14 10 16 8Z", DK), 682, y)
    # Flugbahnen
    for x in (262, 384, 506, 628):
        o += linie(f"M{x-66} 40C{x-22} 52 {x+4} 100 {x+6} 176", "#FFFFFF", 6, 'stroke-dasharray="3 17" opacity=".95"')
    def flieg(inhalt, x, y, w, s=1): return g(inhalt, x, y, s, w)
    # Blau: Zeitung und Karton
    zeit = rect(-42, -30, 84, 62, "#D9D6D2", 4) + rect(-46, -34, 84, 62, "#FBF8EF", 4) + rect(-40, -28, 72, 11, "#2A2F45", 2) + rect(-40, -11, 30, 26, "#8CB4F6", 2) + pfad("M-40 15L-30 0L-23 8L-18 3L-10 15Z", "#3B5FB8") + linie("M-4 -9H31M-4 -1H31M-4 7H31M-4 15H24M-40 22H31", "#A9A49C", 3.5)
    karton = pfad("M-34 -20L4 -32L38 -20L0 -8Z", "#E3B57A") + pfad("M-34 -20L0 -8V34L-34 20Z", "#C9935A") + pfad("M0 -8L38 -20V20L0 34Z", "#A87440") + pfad("M-18 -25L-8 -28L28 -16L18 -13Z", "#F4DDAA") + pfad("M18 -13L28 -16V0L18 3Z", "#D9BD85") + linie("M-25 6v-10M-29 -1l4 -5l5 8", "#7A4E26", 3)
    o += flieg(karton, 224, 100, -20, 1.05) + flieg(zeit, 266, 210, 16, .95)
    # Gelb: Dose und Joghurtbecher
    can = rect(-23, -28, 46, 58, METALL_D) + rect(5, -28, 18, 58, "#9BA8B2") + ell(0, 30, 23, 7, "#9BA8B2") + linie("M-22 -19Q0 -13 22 -19M-22 21Q0 27 22 21", "#8E9AA6", 3)
    can += pfad("M-23 -13Q0 -7 23 -13V15Q0 21 -23 15Z", GRUEN) + pfad("M5 -11Q16 -11 23 -13V15Q16 18 5 18Z", GRUEN_D) + kreis(-4, 4, 9.5, ROT) + pfad("M-4 -7L-1 -4L4 -6L1 -2H-8L-12 -6L-7 -4Z", "#B8E0B0") + kreis(-7, 1, 2.5, "#FF9A86")
    can += rect(-17, -24, 6, 50, "#FFFFFF", 3, 'opacity=".6"') + ell(0, -28, 24, 8.5, METALL) + ell(0, -28, 19, 6, "#4C5668")
    # aufgeschnittener Deckel, hängt noch an einer Stelle
    can += g(ell(0, 0, 21, 9, METALL_D) + ell(-1, -2, 20, 8, METALL) + linie("M-13 -2Q0 -8 13 -2M-7 2Q0 -1 7 2", "#9BA8B2", 2), 36, -42, 1, -38) + linie("M19 -31L24 -35", "#8E9AA6", 5)
    becher = pfad("M-28 -24H28L20 30Q0 37 -20 30Z", "#FFFDF6") + pfad("M6 -24H28L20 30Q14 32 8 33Z", "#DCD6CC") + pfad("M-25 -4H25L22 16H-22Z", "#E46E8E") + kreis(-5, 6, 7, "#E9553D") + ell(0, -24, 30, 6, "#E7E2D8") + pfad("M20 -26C40 -34 46 -50 36 -56C28 -48 10 -44 -2 -28C6 -22 14 -23 20 -26Z", "#C3CCD3") + linie("M12 -32L34 -50", "#FFFFFF", 3)
    o += flieg(can, 348, 104, 30) + flieg(becher, 388, 212, -16, .95)
    # Braun: Bananenschale und Apfelrest
    banane = pfad("M-8 -30L4 -34L8 -16C24 -8 40 10 42 34C30 26 16 16 4 12C8 26 6 38 -2 46C-10 30 -10 20 -8 10C-20 14 -32 24 -44 28C-38 8 -24 -8 -6 -16Z", "#F9C83C") + pfad("M4 -34L8 -16C24 -8 40 10 42 34C30 26 16 16 4 12C2 0 0 -10 4 -34Z", "#E0A01E") + pfad("M-6 -14C-14 -4 -22 4 -34 16C-22 12 -12 6 -6 6Z", "#FFEFC0") + rect(-8, -36, 13, 9, "#6B4A20", 3) + kreis(-18, 2, 2.5, "#8A5A20") + kreis(20, 6, 2.5, "#8A5A20")
    rest = pfad("M-24 -32C-12 -38 12 -38 24 -32C14 -26 9 -14 9 0C9 14 14 24 24 30C12 38 -12 38 -24 30C-14 24 -9 14 -9 0C-9 -14 -14 -26 -24 -32Z", "#FBEFC4") + pfad("M-24 -32C-12 -38 12 -38 24 -32C16 -28 -14 -27 -24 -32Z", ROT) + pfad("M-24 30C-12 24 12 24 24 30C12 38 -12 38 -24 30Z", ROT_D) + ell(-3, -2, 3, 6, "#5F3522", 20) + ell(4, 2, 3, 6, "#5F3522", -20) + linie("M0 -35Q0 -46 8 -50", BRAUN_D, 5)
    o += flieg(rest, 468, 108, 34, .95) + flieg(banane, 510, 212, -14)
    # Schwarz: Staubsaugerbeutel und zerbrochene Tasse
    beutel = pfad("M-28 -18C-10 -26 14 -22 30 -16C36 4 34 24 26 34C6 40 -18 38 -30 30C-38 14 -36 -4 -28 -18Z", "#D5CFC4") + pfad("M8 -22C16 -20 24 -18 30 -16C36 4 34 24 26 34C20 36 14 37 8 37C20 18 20 -4 8 -22Z", "#B7B0A4") + rect(-20, -34, 36, 22, "#C9935A", 3) + ell(-2, -24, 9, 6, "#4A3A30") + "".join(kreis(a, b, c, "#A39C92") for a, b, c in ((-40, -30, 5), (-48, -16, 3.5), (-34, -42, 3)))
    tasse = pfad("M-28 -22L-10 -22L-2 -6L-12 6L-4 18L-10 28Q-26 22 -28 -22Z", "#FFFDF6") + pfad("M2 -26L24 -24Q24 20 4 30L8 16L-2 6L10 -8Z", "#E4E0D6") + linie("M24 -14C40 -18 42 8 20 10", "#E4E0D6", 7) + linie("M-25 -10H-6M7 -12H23", "#5C8BE4", 7) + pfad("M-2 -34L8 -40L6 -28Z", "#FFFDF6")
    o += flieg(beutel, 584, 100, -18, .95) + flieg(tasse, 634, 210, 14)
    return o

@bild("strom", (194, 0, 588, 540))
def g_strom():
    d, v = verlauf([(0, "#111633", 1), (1, "#2C2650", 1)]); o = d + rect(0, 0, B, H, v)
    # Werkstattwand: Bretter im Halbdunkel
    o += "".join(rect(x, 0, 3, 300, "#0C1028", 0, 'opacity=".6"') for x in range(70, 960, 130))
    o += rect(40, 70, 210, 12, "#4A3350", 4) + buecher(56, 70, ((22, 50, "#3B3A6E", "#2E2E5A"), (26, 62, "#5A3A62", "#492E50"), (20, 44, "#2F4F6A", "#243E55")))
    o += rect(160, 36, 46, 34, "#46406A", 6) + rect(160, 30, 46, 10, "#5A5484", 4)
    o += rect(730, 104, 200, 12, "#4A3350", 4) + "".join(kreis(x, 80, 24, f) + rect(x-24, 80, 48, 24, f) + rect(x-18, 50, 36, 10, "#5A5484", 4) for x, f in ((774, "#3B3A6E"), (840, "#2F4F6A"))) + rect(876, 70, 36, 34, "#5A3A62", 4)
    o += schein(480, 170, 440, "#FFB04A", .62) + schein(480, 168, 230, "#FFE79A", .85)
    for w in range(0, 360, 30):
        a = (w+15)*pi/180
        if sin(a) < .8: o += linie(f"M{480+108*cos(a):.0f} {166+108*sin(a):.0f}L{480+(158 if w % 60 == 0 else 138)*cos(a):.0f} {166+(158 if w % 60 == 0 else 138)*sin(a):.0f}", "#FFE9A6", 10, 'opacity=".75"')
    # Holztisch
    o += rect(0, 292, B, 248, "#8A5533") + rect(0, 292, B, 9, "#C28449") + linie("M0 360H960M0 446H960M0 524H960", "#6E3F24", 4) + linie("M300 301V360M720 360V446M130 446V524M850 301V360", "#6E3F24", 4)
    o += linie("M40 330C120 322 190 340 270 330M600 396C700 384 780 408 900 392M90 490C160 480 200 496 280 488M650 500C720 490 800 508 870 500", "#A5672F", 3.5)
    o += ell(480, 356, 340, 110, "#FFC766", 0, 'opacity=".22"') + ell(480, 340, 200, 60, "#FFD98A", 0, 'opacity=".25"')
    def kabel(d_, f, fd, fh): return linie(d_, "#2A1420", 15, 'opacity=".3" transform="translate(5 13)"') + linie(d_, fd, 14) + linie(d_, f, 9) + linie(d_, fh, 3, 'opacity=".7" transform="translate(-1 -3)"')
    def klemme(x, y, w, f, fd):
        """Krokodilklemme, Zahnspitze bei (x, y), Kabel kommt aus Richtung w"""
        s = pfad("M0 -3L8 -9L11 -4L15 -10L19 -5L23 -11L34 -12V-3Z", METALL) + pfad("M0 3L8 9L11 4L15 10L19 5L23 11L34 12V3Z", METALL_D)
        s += pfad("M28 -14C44 -20 62 -12 70 -8V8C62 12 44 20 28 14Z", f) + pfad("M28 3H70V8C62 12 44 20 28 14Z", fd) + kreis(34, 0, 4.5, METALL_D) + linie("M40 -10H56", "#FFFFFF", 3, 'opacity=".5"')
        return g(s, x, y, 1, w)
    R, RD, RH = ROT, "#A62F22", "#FFB3A0"
    Y, YD, YH = "#F9BC3C", "#C27F14", "#FFF0B0"
    Bl, BD, BH = "#5C8BE4", "#33529E", "#C7DAFF"
    # Lampenfassung auf Holzklotz
    o += schatten(486, 356, 100, 14, "#2A1420", .45)
    o += rect(402, 314, 156, 38, HOLZ, 8) + rect(486, 314, 72, 38, HOLZ_D, 7) + rect(402, 308, 156, 18, HOLZ_H, 8) + linie("M420 340h40M510 336h30", "#8A5A2C", 3)
    o += rect(436, 284, 88, 34, "#2F3550", 7) + rect(482, 284, 42, 34, "#1F2338", 6) + ell(480, 284, 44, 10, "#47506E")
    o += "".join(kreis(x, 318, 11, METALL_D) + kreis(x-2, 316, 7, METALL) + linie(f"M{x-6} 318h12", "#6E7A90", 3) for x in (420, 540))
    # Glühlämpchen
    o += rect(453, 244, 54, 44, "#B9C2CC", 6) + rect(482, 244, 25, 44, "#8E9AA8", 5) + linie("M452 254L508 249M452 267L508 262M452 280L508 275", "#6E7A8E", 5) + linie("M459 250v32", "#FFFFFF", 4, 'opacity=".7"')
    glas = "M456 248C454 224 398 204 398 152C398 106 434 74 480 74C526 74 562 106 562 152C562 204 506 224 504 248Z"
    o += pfad(glas, "#FFE680") + in_form(pfad(glas, "#000"), schein(480, 158, 96, "#FFFFFF", 1) + ell(548, 170, 30, 80, "#F9BC3C", 14, 'opacity=".55"'))
    o += linie("M466 244L458 168M494 244L502 168", "#A5672F", 4) + linie("M458 168q5 -18 11 0t11 0t11 0t11 0", ORANGE, 6) + linie("M458 168q5 -18 11 0t11 0t11 0t11 0", "#FFFFFF", 2.5) + rect(464, 232, 32, 16, "#C3D6DC", 4, 'opacity=".8"')
    o += linie("M420 148C420 118 440 98 464 92", "#FFFFFF", 9) + kreis(418, 170, 5, "#FFFFFF")
    # Kabel 1 (rot): Pluspol -> Lampe
    o += kabel("M248 318C236 232 300 238 332 290C350 320 342 322 352 320", R, RD, RH) + klemme(418, 318, 180, R, RD)
    # Kabel 2 (gelb): Lampe -> Schalter
    o += kabel("M610 318C668 314 752 300 748 370C746 398 740 408 734 412", Y, YD, YH) + klemme(542, 318, 0, Y, YD)
    # Flachbatterie 4,5 V
    o += schatten(304, 492, 112, 16, "#2A1420", .5)
    o += pfad("M352 368L382 340V456L352 486Z", "#1F6A6E") + pfad("M212 368L244 340H382L352 368Z", "#5FB8B0") + rect(212, 368, 140, 118, "#2C8C8C", 3) + rect(212, 368, 9, 118, "#5FB8B0", 3)
    o += pfad("M212 450H352V486H212Z", GELB) + pfad("M352 450L382 421V456L352 486Z", GELB_D)
    o += wort("4,5 V", 283, 432, 46, CREME)
    o += pfad("M268 473L282 456L279 467H292L277 483L281 473Z", "#C63E2C") + wort("+", 236, 478, 30, NACHT) + wort("–", 328, 478, 32, NACHT)
    # zwei Blechstreifen: kurz = Plus, lang = Minus
    o += pfad("M236 358L250 345L272 345L258 358Z", "#97A3AC") + pfad("M240 352L242 318Q244 312 250 312H262L260 346L254 358H240Z", METALL) + pfad("M254 320L262 312L260 346L254 358Z", METALL_D)
    o += pfad("M290 362L316 341H372L346 362Z", METALL_D) + pfad("M292 357L318 337H372L346 357Z", METALL) + linie("M320 341H362", "#FFFFFF", 3)
    o += klemme(251, 326, -92, R, RD)
    # Messerschalter, geschlossen
    vor, o = o, ""
    o += schatten(694, 478, 110, 13, "#2A1420", .5)
    o += pfad("M588 434L612 414H804L782 434Z", "#3B5795") + rect(588, 434, 194, 34, NACHT, 4) + pfad("M782 434L804 414V448L782 468Z", NACHT_D)
    o += "".join(ell(x, 427, 15, 7, "#8E9AA6") + rect(x-9, 408, 18, 19, METALL_D, 3) for x in (628, 746))
    o += rect(614, 396, 9, 30, "#C27F14", 3) + rect(635, 396, 9, 30, GELB, 3)
    o += rect(732, 392, 9, 34, "#C27F14", 3)
    o += linie("M628 406L744 406", "#C9761A", 17) + linie("M628 403L744 403", "#FFC75E", 9) + linie("M640 400H720", "#FFF0C0", 3)
    o += rect(751, 392, 9, 34, GELB, 3) + kreis(628, 405, 7, "#8A5C10")
    o += rect(664, 376, 56, 26, ROT, 12) + rect(664, 390, 56, 12, ROT_D, 6) + linie("M674 382h28", "#FFC1B0", 4) + rect(683, 398, 18, 10, "#8A5C10", 2)
    o += klemme(766, 414, -76, Y, YD)
    o = vor + g(o, -38, 0)
    # Kabel 3 (blau): Schalter -> Minuspol
    o += kabel("M546 476C512 514 452 528 420 484C402 454 440 372 420 348C414 340 410 340 404 340", Bl, BD, BH) + klemme(584, 424, 128, Bl, BD) + klemme(340, 348, -7, Bl, BD)
    # Motte fliegt ans Licht
    m = ell(-13, -6, 17, 11, "#D9C6A5", 34) + ell(13, -6, 17, 11, "#C2AB86", -34) + ell(-9, 8, 10, 8, "#B8A17C", -30) + ell(9, 8, 10, 8, "#A58E6A", 30) + ell(0, 1, 5, 15, "#6B5238") + kreis(0, -13, 6, "#6B5238") + linie("M-3 -17Q-8 -30 -16 -31M3 -17Q8 -30 16 -31", "#6B5238", 2.5) + kreis(-15, -7, 3.5, "#8A7050") + kreis(15, -7, 3.5, "#8A7050")
    o += g(m, 640, 108, 1.35, -38) + linie("M748 40C706 30 690 70 718 76C744 80 730 44 700 58C674 70 672 92 662 98", "#FFE9C4", 3.5, 'stroke-dasharray="2 10" opacity=".8"')
    return o

@bild("energie", (196, 0, 590, 540))
def g_energie():
    d, v = verlauf([(0, "#8E5EA8", 1), (.38, "#F07C86", 1), (.66, "#FFAE6E", 1), (1, "#FFD99A", 1)]); o = d + rect(0, 0, B, H, v)
    o += schein(590, 260, 360, "#FFE7A0", .95) + kreis(590, 260, 122, "#FFD465") + kreis(590, 260, 102, "#FFE28A")
    for x, y, b, f in ((420, 232, 150, "#F58A72"), (622, 268, 200, "#FF9E6E"), (500, 300, 120, "#F58A72"), (60, 92, 170, "#C46C9C"), (700, 66, 190, "#C46C9C"), (150, 128, 90, "#F08C94"), (826, 208, 110, "#F58A72")):
        o += rect(x, y, b, 10, f, 5, 'opacity=".75"')
    o += "".join(linie(f"M{x-14*s} {y-5*s}Q{x-6*s} {y-8*s} {x} {y}Q{x+6*s} {y-8*s} {x+14*s} {y-5*s}", "#5A3270", 3.5) for x, y, s in ((560, 80, 1), (598, 98, .8), (530, 106, .65)))
    # ferne Berge
    o += pfad("M-10 330L90 244L160 292L250 222L360 318L450 290L560 340L700 270L790 318L880 250L970 300V540H-10Z", "#A8618F")
    def rad(x, y, fuss, l, w):
        k = l/120
        t = pfad(f"M{x-10*k:.0f} {fuss}L{x-4*k:.0f} {y}H{x+4*k:.0f}L{x+10*k:.0f} {fuss}Z", "#FFF3EA") + pfad(f"M{x} {y}H{x+4*k:.0f}L{x+10*k:.0f} {fuss}H{x+1}Z", "#D9B9C4")
        t += rect(x-13*k, y-10*k, 30*k, 20*k, "#E9D3D6", 9*k)
        fl = pfad("M-6 -8C-18 -30 -14 -70 -2 -120C4 -116 6 -96 8 -66C9 -40 10 -22 6 -8Z", "#FFF8F0") + pfad("M1 -118C4 -110 6 -90 8 -66C9 -40 10 -22 6 -8H1Z", "#DCC3CC")
        t += "".join(g(fl, x, y, k, w + i*120) for i in range(3))
        return t + kreis(x, y, 11*k, "#FFF8F0") + kreis(x+2*k, y+2*k, 5*k, "#C9A9B8")
    o += pfad("M-10 318C80 286 180 300 260 330C360 368 420 300 500 306C600 314 660 350 760 312C850 280 920 296 970 282V540H-10Z", "#6E8F5C")
    o += rad(742, 188, 322, 82, 44) + rad(850, 130, 300, 112, 8) + rad(436, 148, 316, 138, -14)
    # Staumauer mit Stausee
    o += pfad("M-10 300H346L372 326H-10Z", "#5C8BE4") + pfad("M-10 300H346L352 306H-10Z", "#FFC9A0") + linie("M40 314h60M150 318h80M270 312h40", "#A3C4FB", 4)
    mauer = "M-10 322Q180 346 374 322L346 462Q180 482 -10 462Z"
    k = pfad(mauer, "#D9CFC6"); o += k + in_form(k, pfad("M250 310H390V480H230Z", "#B4A7A6") + "".join(linie(f"M{x} 330L{180+(x-180)*.86:.0f} 476", "#BCAEA8", 3) for x in range(10, 380, 46)))
    o += linie("M-10 322Q180 346 374 322", "#F4ECE2", 13) + "".join(rect(x, 310 + 12*(1-((x-182)/192)**2), 6, 18, "#8D7F86", 2) for x in range(14, 370, 30))
    for x in (112, 178, 244):
        o += pfad(f"M{x} 372Q{x+19} 350 {x+38} 372V382H{x}Z", "#5B4A66")
        o += pfad(f"M{x+2} 376H{x+36}L{x+44} 466H{x-6}Z", "#E8F6FF") + pfad(f"M{x+22} 376H{x+36}L{x+44} 466H{x+24}Z", "#B5DBF4") + linie(f"M{x+10} 390l-4 56M{x+24} 400l2 50", "#8CC3EC", 3.5)
    o += pfad("M-10 462Q180 482 346 462C400 482 420 512 430 550H-10Z", "#4A78C8") + pfad("M-10 462Q180 482 346 462C370 470 384 480 392 490Q180 502 -10 488Z", "#6C9BE4")
    o += "".join(kreis(x, y, r, "#F4FBFF") for x in (112, 178, 244) for x_, y, r in ((0, 466, 13), (20, 460, 17), (40, 468, 12)) for x in (x+x_,))
    o += linie("M30 508h70M180 520h90M120 494h30M320 506h40", "#FFC9A0", 5, 'opacity=".8"')
    # Ufer und Wiese vorn
    o += pfad("M292 468C276 440 290 418 322 404C356 388 380 340 420 340C500 362 600 400 970 372V560H356C350 516 326 484 292 468Z", "#8DB35C")
    o += pfad("M304 476C460 440 640 500 970 450V560H356C348 522 330 494 304 476Z", "#6E9A49")
    o += busch(372, 414, .8, "#4E8A55", "#3A6E46") + busch(904, 420, 1, "#4E8A55", "#3A6E46") + tanne(866, 404, .5, "#3F7A58", "#2F6048") + tanne(938, 416, .66, "#3F7A58", "#2F6048")
    # Haus mit Solardach
    vor, o = o, ""
    o += schatten(690, 478, 170, 16, "#25301E", .3)
    o += rect(594, 366, 196, 110, CREME) + rect(730, 366, 60, 110, SAND)
    o += rect(748, 290, 24, 56, ROT_D) + rect(743, 284, 34, 12, "#A62F22", 3)
    o += pfad("M566 378L616 290H770L818 378Z", ROT) + pfad("M770 290L818 378H792L750 298Z", ROT_D) + rect(564, 372, 256, 12, "#A62F22", 5) + linie("M618 291H770", ROT_H, 6)
    for r in range(2):
        for c in range(4):
            y0, y1 = 300 + r*36, 332 + r*36
            def X(y, i): a = 616 - (y-290)*.5 + 6; b = 752 + (y-290)*.5; return a + (b-a)*i/4
            p = f"M{X(y0, c)+2:.0f} {y0}L{X(y0, c+1)-2:.0f} {y0}L{X(y1, c+1)-2:.0f} {y1}L{X(y1, c)+2:.0f} {y1}Z"
            o += pfad(p, "#27408A", 'stroke="#C9D8F2" stroke-width="3"') + in_form(pfad(p, "#000"), pfad(f"M{X(y0, c):.0f} {y0}h18L{X(y1, c)+4:.0f} {y1}h-16Z", "#5C8BE4", 'opacity=".7"'))
    o += rect(652, 408, 40, 68, "#2C8C8C", 18) + rect(652, 440, 40, 36, "#2C8C8C") + kreis(683, 446, 4, GELB_H)
    for x in (608, 722): o += rect(x, 400, 36, 36, "#FFF8E6", 5) + rect(x+4, 404, 28, 28, "#FFC94F", 3) + linie(f"M{x+18} 404v28M{x+4} 418h28", "#FFF8E6", 3.5) + rect(x-3, 436, 42, 6, HOLZ, 3)
    # Katze wärmt sich auf dem First
    o += g(ell(0, -12, 22, 13, "#4A3550") + kreis(-18, -18, 11, "#4A3550") + pfad("M-28 -22L-27 -37L-18 -28ZM-16 -28L-8 -37L-8 -22Z", "#4A3550") + linie("M18 -8Q38 -4 34 -24", "#4A3550", 7) + linie("M-23 -18q3 3 6 0M-14 -18q3 3 6 0", "#FFD465", 2.5), 694, 292)
    # Wallbox und E-Auto
    o += rect(596, 420, 20, 32, "#3F4660", 5) + kreis(606, 430, 4, "#7CE0A0")
    o += schatten(440, 512, 130, 13, "#25301E", .4)
    auto = "M-118 20C-120 -6 -104 -16 -82 -20L-54 -50C-48 -58 -40 -60 -30 -60H30C48 -60 62 -48 76 -24C104 -20 118 -10 118 12V22C118 30 112 34 104 34H-106C-114 34 -118 28 -118 20Z"
    a = pfad(auto, "#2FA39B"); a += in_form(a, rect(-130, 8, 260, 40, "#1F7A78") + rect(-110, -12, 120, 6, "#7FD3C6", 3))
    a += pfad("M-44 -22L-26 -47H2V-22Z", "#D8F1FF") + pfad("M10 -47H30C42 -46 50 -36 60 -22H10Z", "#B5DBF4") + linie("M-20 -42l-10 14", "#FFFFFF", 4) + linie("M6 -20V24", "#1F7A78", 3) + rect(-22, -12, 16, 5, CREME, 2)
    a += ell(-114, 2, 7, 10, "#FFF3C4") + ell(116, 4, 5, 10, ROT) + kreis(84, -4, 8, "#1F5A5A") + kreis(84, -4, 4, "#7CE0A0")
    for x in (-72, 70): a += kreis(x, 34, 30, "#1F6A6E") + kreis(x, 34, 26, "#232941") + kreis(x, 34, 13, METALL_D) + kreis(x-3, 31, 6, METALL)
    a += g(pfad("M4 -12L-10 4H-1L-6 18L12 -1H2L8 -12Z", GELB), -44, 4)
    o += g(a, 452, 446, 1.05)
    o += linie("M606 444C610 500 566 500 556 470C550 450 546 444 540 442", "#2A2440", 7) + rect(532, 434, 18, 15, "#3F4660", 4)
    o = vor + g(o, -22, 0)
    o += gras(300, 548, 1.1, "#4E7E36") + gras(900, 546, 1.2, "#4E7E36") + gras(760, 544, .8, "#4E7E36")
    o += "".join(kreis(x, y, 6, "#FFF3DC") + kreis(x, y, 2.5, ORANGE) for x, y in ((520, 522), (546, 510), (720, 514), (806, 500), (842, 522), (640, 528)))
    return o

def g_elefant():
    """Elefant von der Seite, steht auf vier Säulenbeinen, Sohlen bei y = 0, Kopf links"""
    E, E2, E3, R = "#99A6C6", "#73809F", "#BCC6E0", "#F0A9B8"
    def bein(x, b, f, f2):
        s = pfad(f"M{x} -100H{x+b}L{x+b-2} -20Q{x+b+4} -8 {x+b+3} 0H{x-3}Q{x-4} -8 {x+2} -20Z", f) + rect(x+b*.66, -96, b*.2, 92, f2, 3)
        return s + "".join(pfad(f"M{x+a} 0C{x+a} -13 {x+a+11} -13 {x+a+11} 0Z", "#FFF3DC") for a in (0, 13))
    s = linie("M86 -160C112 -150 108 -116 112 -92", E2, 8) + pfad("M112 -100C102 -84 102 -72 108 -66L112 -76L117 -68C124 -78 122 -90 112 -100Z", "#3F4560")
    s += bein(-68, 34, E2, "#66728F") + bein(24, 34, E2, "#66728F")
    body = pfad("M-66 -150C-50 -204 20 -212 62 -192C96 -174 100 -120 90 -76C62 -56 30 -68 8 -66C-18 -62 -48 -62 -62 -80C-78 -100 -76 -130 -66 -150Z", E)
    s += body + in_form(body, pfad("M-90 -92C-40 -76 40 -84 110 -116V-40H-90Z", E2, 'opacity=".75"') + ell(20, -188, 44, 14, E3, 4))
    s += bein(-36, 38, E, E2) + bein(54, 38, E, E2)
    # Rüssel schwingt nach oben
    def bez(p, t): return tuple((1-t)**3*p[0][i] + 3*(1-t)**2*t*p[1][i] + 3*(1-t)*t*t*p[2][i] + t**3*p[3][i] for i in range(2))
    pts = [bez(seg, i/16) for seg in (((-98, -166), (-132, -150), (-148, -126), (-166, -140)), ((-166, -140), (-188, -160), (-176, -196), (-154, -228))) for i in range(17)]
    n = len(pts)
    s += "".join(kreis(x+2, y+3, 24 - 14*i/n, E2) for i, (x, y) in enumerate(pts)) + "".join(kreis(x, y, 22.5 - 14*i/n, E) for i, (x, y) in enumerate(pts))
    s += ell(-153, -231, 10.5, 7, E3, -38) + ell(-153, -231, 4.5, 3, "#4A4F6E", -38)
    s += linie("M-140 -144q-3 9 2 17M-155 -140q-8 7 -8 15M-172 -154q-8 1 -12 6", E2, 3)
    kopf = pfad("M-124 -176C-124 -224 -88 -240 -58 -232C-26 -224 -14 -190 -24 -154C-34 -122 -66 -116 -92 -130C-116 -140 -124 -154 -124 -176Z", E)
    s += kopf + in_form(kopf, ell(-58, -122, 56, 24, E2) + ell(-84, -220, 22, 10, E3, -20))
    # ein Stoßzahn
    s += pfad("M-100 -140C-112 -116 -132 -106 -152 -110C-132 -118 -122 -130 -116 -150Z", "#FFF3DC") + pfad("M-100 -140C-112 -116 -132 -106 -152 -110C-130 -112 -114 -122 -108 -144Z", "#E8D9B8")
    # großes Ohr
    ohr = "M-70 -212C-42 -236 6 -224 8 -184C12 -150 -6 -108 -34 -104C-54 -102 -54 -126 -66 -140C-84 -160 -90 -196 -70 -212Z"
    s += pfad(ohr, E2, 'transform="translate(6 4)"') + pfad(ohr, E3) + pfad("M-62 -202C-42 -218 -6 -210 -4 -182C-2 -154 -16 -122 -34 -118C-46 -118 -46 -134 -58 -148C-72 -164 -76 -190 -62 -202Z", R)
    s += ell(-97, -184, 9, 11, "#FFFFFF") + kreis(-99, -183, 6.5, "#242238") + kreis(-101, -186, 2.4, "#fff") + linie("M-112 -201Q-99 -212 -86 -204", "#4A4F6E", 4.5)
    s += ell(-84, -160, 10, 7, "#F0806A", 0, 'opacity=".45"')
    return s

@bild("hebel", (182, -84, 604, 690))
def g_hebel():
    d, v = verlauf([(0, "#FFE58F", 1), (.75, "#F4F6B8", 1), (1, "#E3F0A8", 1)]); o = d + rect(0, -100, B, 101, "#FFE58F") + rect(0, 0, B, H, v) + rect(0, 536, B, 90, "#9CC04E") + schein(520, 240, 400, "#FFFDF0", .95)   # Überstand oben und unten für den Handy-Ausschnitt
    for i in range(14):
        a = i*2*pi/14
        o += pfad(f"M520 250L{520+700*cos(a):.0f} {250+700*sin(a):.0f}L{520+700*cos(a+.2):.0f} {250+700*sin(a+.2):.0f}Z", "#FFFFFF", 'opacity=".17"')
    o += wolke(130, 110, .9) + wolke(880, 140, .75)
    # Riesenrad und Zelt
    rr = "".join(linie(f"M400 250L{400+116*cos(i*pi/5):.0f} {250+116*sin(i*pi/5):.0f}", "#C3CF7E", 5) for i in range(10))
    rr += f'<circle cx="400" cy="250" r="116" fill="none" stroke="#B5C46C" stroke-width="10"/>' + kreis(400, 250, 16, "#A9B95E")
    rr += linie("M400 250L346 420M400 250L454 420", "#B5C46C", 11)
    rr += "".join(rect(400+116*cos(i*pi/5)-14, 250+116*sin(i*pi/5)-4, 28, 26, ("#F58A72", "#8FB6F8", "#F9BC3C", "#8FD3AE", "#B9A2DC")[i % 5], 10) for i in range(10))
    o += rr
    o += pfad("M782 330L862 236L942 330Z", CREME) + "".join(pfad(f"M862 236L{x} 330H{x+32}Z", "#F58A72") for x in (782, 846, 910)) + rect(792, 328, 140, 90, CREME) + "".join(rect(x, 328, 28, 90, "#F58A72") for x in (792, 848, 904))
    o += pfad("M836 418Q862 330 888 418Z", "#9C3A35") + linie("M862 236V210", BRAUN, 4) + pfad("M862 208L890 216L862 226Z", BLAU)
    o += huegel(402, "#B8D45C", 20, 2)
    for x, y, s_ in ((60, 412, .9), (300, 402, .55), (740, 410, .7), (940, 420, .9)): o += laubbaum(x, y, s_, "#8DBA45", "#6E9C32", "#AFD262")
    o += huegel(446, "#9CC04E", 12, 1) + ell(520, 494, 440, 30, "#E3C478") + gras(40, 450, .7, "#7CA238") + gras(880, 462, .8, "#7CA238")
    # Wimpelkette
    def kette(x0, y0, x1, y1, h, n):
        s = linie(f"M{x0} {y0}Q{(x0+x1)/2} {(y0+y1)/2+h*2} {x1} {y1}", "#8A5030", 3.5)
        for i in range(n):
            t = (i+.5)/n; x = (1-t)**2*x0 + 2*(1-t)*t*(x0+x1)/2 + t*t*x1; y = (1-t)**2*y0 + 2*(1-t)*t*((y0+y1)/2+h*2) + t*t*y1
            f = (ROT, BLAU, ORANGE, GRUEN, "#6A4C98")[i % 5]; s += pfad(f"M{x-15:.0f} {y:.0f}H{x+15:.0f}L{x:.0f} {y+34:.0f}Z", f)
        return s
    o += kette(-20, 10, 490, 14, 34, 11) + kette(490, 14, 980, 6, 34, 11)
    # Schatten am Boden
    o += schatten(290, 486, 90, 12, "#3A4A10", .3) + schatten(712, 490, 110, 13, "#3A4A10", .26) + schatten(625, 486, 96, 12, "#3A4A10", .3)
    # Drehpunkt
    bock = "M613 372H637L697 484H553Z"
    o += pfad(bock, ROT) + in_form(pfad(bock, "#000"), rect(625, 360, 100, 140, ROT_D) + rect(535, 426, 200, 22, CREME) + rect(625, 426, 100, 22, SAND))
    o += rect(543, 476, 164, 14, "#A62F22", 6)
    # Balken: Lastarm kurz, Kraftarm sechsmal so lang
    W = -12
    balken = rect(-412, -11, 562, 24, HOLZ, 8) + rect(-412, 3, 562, 10, HOLZ_D, 5) + rect(-408, -9, 554, 5, HOLZ_H, 2) + linie("M-380 -1h60M-250 2h90M-90 -2h50", "#A5672F", 2.5) + rect(-412, -11, 16, 24, BLAU, 6) + rect(136, -11, 16, 24, BLAU_D, 6)
    o += g(balken, 625, 378, 1, W) + kreis(625, 379, 11, NACHT) + kreis(649, 376, 4, METALL)
    a = W*pi/180
    def auf(lx): return 625 + lx*cos(a) + 11*sin(a), 378 + lx*sin(a) - 11*cos(a)
    # Kind jubelt am langen Arm
    kx, ky = auf(-360); s_ = .74
    o += g(mensch(0, -168, 1, 2, "schwarz", "zoepfe", (ROT, ROT_D), ((-84, -100, -84, -170), (84, -100, 84, -170)), hose=(BLAU_D, NACHT), blick=.8), round(kx)+6, round(ky)+1, s_, -5)
    ex, ey = auf(64)
    vogel = ell(0, -14, 19, 15, "#E9553D") + kreis(10, -28, 12, "#E9553D") + ell(3, -10, 11, 9, GELB_H) + pfad("M20 -30L33 -26L20 -22Z", GELB_D) + kreis(13, -31, 3, "#1C1424") + pfad("M-14 -18L-36 -28L-30 -14L-15 -8Z", "#C63E2C") + ell(-5, -16, 11, 8, "#C63E2C", 20) + linie("M-3 0v-3M7 0v-3", BRAUN_D, 3)
    o += g(g_elefant() + g(vogel, -74, -232), round(ex), round(ey)+1, .8, W)
    for x, y in ((130, 510), (160, 524), (400, 522), (470, 510), (850, 516), (806, 528)): o += kreis(x, y, 6, "#FFFFFF") + kreis(x, y, 2.5, ORANGE)
    return o + gras(60, 540, 1, "#6E9C32") + gras(906, 542, 1.1, "#6E9C32") + gras(330, 546, .8, "#6E9C32")

def g_eisvogel():
    """Eisvogel im Stoßflug, Schnabelspitze bei (0, 0), fliegt nach links"""
    B1, B2, B3, AZ, AZH = "#1F6FB8", "#154F8E", "#0F3A6E", "#22C1D6", "#A6F0F4"
    OR, OR2 = "#F5842A", "#D5621A"
    # hinterer Flügel, hoch nach hinten
    s = pfad("M186 -28C206 -96 270 -150 372 -168C350 -142 344 -136 326 -126C344 -126 350 -124 356 -122C330 -104 318 -98 300 -94C314 -90 318 -88 322 -84C292 -54 260 -28 232 -14Z", B3)
    s += linie("M214 -48C248 -100 292 -134 348 -156", B1, 7)
    # Schwanz
    s += pfad("M290 -14L384 -8Q396 8 382 20L288 34Z", B2) + pfad("M290 10L386 8Q390 16 382 20L288 34Z", B3) + linie("M310 -2L372 -2", B1, 4)
    # Füße angelegt
    s += linie("M262 40q22 12 46 6M300 48l16 5M298 44l18 -5", "#E9553D", 7)
    rumpf = pfad("M150 -40C200 -54 270 -40 318 -12C326 -6 326 16 312 24C270 56 210 66 162 52C136 44 116 30 112 20Z", OR)
    s += rumpf + in_form(rumpf, pfad("M96 34C170 36 250 48 340 4V90H96Z", OR2) + pfad("M150 -70H340V6C290 -16 220 -18 150 -6Z", B1) + pfad("M184 -34C230 -38 280 -24 330 -2L324 10C280 -12 232 -22 182 -18Z", AZ))
    # Kopf
    kopf = pfad("M96 -16C112 -40 134 -52 166 -52C206 -52 230 -28 232 2C232 30 204 44 172 44C142 44 112 34 98 16Z", B1)
    innen = pfad("M96 8C130 14 170 22 196 40C170 52 120 44 96 24Z", "#FFFDF4")
    innen += pfad("M96 6C130 6 164 14 206 32L198 42C170 24 130 14 96 14Z", B1)
    innen += pfad("M100 -10C118 -16 126 -12 132 -8C154 -14 184 -8 190 4C176 18 150 18 134 8C120 6 108 6 98 6Z", OR)
    innen += pfad("M192 -6C208 -4 222 8 222 22C210 24 194 18 186 8Z", "#FFFDF4")
    innen += pfad("M112 -30C140 -40 186 -34 214 -12C226 -4 232 6 236 14V-60H112Z", B2)
    s += kopf + in_form(kopf, innen)
    s += "".join(ell(x, y, 5.5, 3, AZ, w) for x, y, w in ((126, -34, -30), (140, -41, -14), (156, -43, 0), (173, -41, 14), (189, -35, 26), (146, -30, -10), (164, -32, 6), (181, -26, 22), (203, -24, 40)))
    s += kreis(142, -9, 13, "#1A1422") + kreis(138, -13, 4.5, "#FFFFFF") + kreis(146, -5, 2, "#FFFFFF")
    # Dolchschnabel
    s += pfad("M0 0C30 -6 70 -14 104 -20C112 -8 112 2 108 4Z", "#2F2A38") + pfad("M0 0L108 4C110 10 106 16 100 17C62 14 30 7 0 0Z", "#17121F") + pfad("M48 7L108 5C110 10 106 16 100 17C80 15 64 12 48 7Z", "#C9562A") + linie("M18 -4L92 -15", "#8E86A0", 3.5)
    # vorderer Flügel, angelegt nach hinten
    fl = "M180 -16C222 -54 300 -74 420 -78C398 -60 388 -54 368 -48C386 -48 394 -46 400 -44C372 -28 356 -22 336 -20C350 -16 354 -14 358 -10C316 12 250 28 214 22C190 18 176 0 180 -16Z"
    k = pfad(fl, B1)
    s += k + in_form(k, pfad("M180 2C240 -2 320 -30 430 -80V40H180Z", B2))
    s += linie("M262 -18C300 -28 340 -44 386 -68M262 -2C292 -8 330 -20 366 -40M254 12C280 10 308 2 332 -12", B3, 7)
    s += "".join(ell(x, y, 8, 4.5, AZH if i % 2 else AZ, -22) for i, (x, y) in enumerate(((204, -24), (222, -36), (244, -46), (222, -18), (244, -30), (268, -38), (206, -6), (288, -50))))
    return s

@bild("bionik", (178, 0, 600, 540))
def g_bionik():
    d, v = verlauf([(0, "#127C8C", 1), (1, "#7FD6CC", 1)]); o = d + rect(0, 0, B, H, v) + schein(330, 170, 330, "#E6FFF4", .75)
    # Schilf und Wasser links
    for x, h, w in ((24, 260, -4), (52, 310, 3), (82, 230, 8), (112, 180, -8), (146, 140, 6)):
        o += linie(f"M{x} 350Q{x+w} {350-h*.6:.0f} {x+w*3} {350-h}", "#14606A", 7)
        if h > 170: o += ell(x+w*2.6, 350-h+30, 9, 30, "#6E4A34", w)
    o += blatt(30, 350, 190, 14, -72, "#1F7F6E", "#145F58") + blatt(96, 350, 140, 12, -58, "#1F7F6E", "#145F58")
    o += pfad("M-10 318C80 308 180 330 300 316C400 306 460 322 560 306V420H-10Z", "#2497A8") + pfad("M-10 344C120 336 220 358 340 342C420 334 480 344 540 330V420H-10Z", "#197486")
    o += linie("M30 332h60M130 326h36M330 330h54M430 318h40M60 362h74", "#BDF2EC", 4.5)
    # orange Welt unten rechts
    teil = "M-10 402C160 396 330 372 470 322C620 268 760 214 970 204V560H-10Z"
    d, v = verlauf([(0, "#FFC46B", 1), (.55, "#F58A2C", 1), (1, "#D9661C", 1)]); o += d + pfad(teil, v)
    innen = schein(820, 300, 240, "#FFF0B8", .9) + kreis(850, 290, 44, "#FFE7A0")
    for x, b, h in ((600, 44, 130), (650, 58, 190), (714, 40, 150), (760, 64, 110), (830, 46, 170), (882, 60, 130), (540, 52, 80), (946, 40, 190)):
        innen += rect(x, 440-h, b, h, "#D9661C", 4) + "".join(rect(x+9+i*16, 452-h+j*22, 8, 10, "#FFD98A", 2) for i in range((b-10)//16) for j in range(h//30) if (i*3+j+x) % 4)
    o += in_form(pfad(teil, "#000"), innen)
    o += linie("M-10 402C160 396 330 372 470 322C620 268 760 214 970 204", "#FFF6DC", 9)
    # Gleis
    o += rect(0, 500, B, 40, "#8A3F22") + "".join(rect(x, 504, 30, 36, "#6B2F18", 3) for x in range(10, 960, 62)) + rect(0, 498, B, 9, "#E9EDF0") + rect(0, 507, B, 4, "#8E9AA8")
    # Zug: die Nase hat dieselbe Form wie Schnabel und Stirn
    TX, TY = 236, 440
    zug = f"M{TX} {TY}C{TX+150} {TY-14} {TX+300} {TY-92} {TX+520} {TY-98}H1000V{TY+54}H{TX+460}C{TX+260} {TY+52} {TX+110} {TY+22} {TX} {TY}Z"
    o += schatten(660, 500, 420, 12, "#4A1C08", .35)
    o += "".join(kreis(x, 488, 15, "#2F2A38") + kreis(x, 488, 6, "#8E9AA8") for x in (606, 648, 850, 892))
    k = pfad(zug, "#E4E9F0")
    z = pfad(f"M{TX} {TY+1}C{TX+150} {TY-2} {TX+300} {TY-42} {TX+520} {TY-44}H1000V{TY-6}H{TX+470}C{TX+290} {TY-4} {TX+140} {TY+10} {TX} {TY+1}Z", "#4C5668")
    z += pfad(f"M{TX+30} {TY+7}C{TX+160} {TY+18} {TX+300} {TY+4} {TX+480} {TY+4}H1000V{TY+18}H{TX+470}C{TX+290} {TY+20} {TX+150} {TY+30} {TX+30} {TY+7}Z", BLAU_D)
    z += pfad(f"M{TX} {TY+12}C{TX+160} {TY+36} {TX+300} {TY+30} {TX+470} {TY+32}H1000V{TY+80}H{TX}Z", "#AEB9C8")
    z += "".join(rect(x, TY-37, 42, 24, "#FFE9A6", 8) + rect(x+30, TY-37, 12, 24, "#FFD465", 5) for x in range(TX+510, 1000, 58))
    z += linie(f"M{TX+40} {TY-13}C{TX+170} {TY-38} {TX+320} {TY-84} {TX+520} {TY-86}H980", "#FFFFFF", 7)
    o += k + in_form(k, z) + linie(f"M{TX+478} {TY-90}V{TY+48}", "#8E9AA8", 4) + rect(TX+488, TY-6, 14, 5, "#6E7A90", 2)
    # Cockpit-Kuppel
    cp = f"M{TX+276} {TY-58}C{TX+312} {TY-100} {TX+388} {TY-116} {TX+432} {TY-94}C{TX+390} {TY-78} {TX+330} {TY-68} {TX+276} {TY-58}Z"
    o += pfad(cp, "#2F3A5E") + in_form(pfad(cp, "#000"), linie(f"M{TX+310} {TY-80}Q{TX+350} {TY-102} {TX+394} {TY-100}", "#A3C4FB", 7))
    o += ell(TX+86, TY+2, 20, 6, "#FFF6C8", -12) + schein(TX+84, TY+2, 40, "#FFF6C8", .8)
    # Bewegungslinien: parallel, vom Vogel hinüber zum Zug
    for dx, dy, w, a in ((0, 0, 9, .95), (6, 34, 7, .75), (12, 68, 5, .55)):
        o += linie(f"M{640+dx} {86+dy}C{730+dx} {66+dy} {830+dx} {104+dy} {946} {118+dy}", "#FFFFFF", w, f'opacity="{a}"')
    o += linie("M786 262H960M820 292H960", "#FFFFFF", 7, 'opacity=".85"')
    # Eisvogel
    VX, VY = 238, 322
    o += g(g_eisvogel(), VX, VY, .98, -21)
    # Wasser spritzt, gleich taucht er ein
    o += f'<ellipse cx="{VX-6}" cy="{VY+26}" rx="46" ry="9" fill="none" stroke="#E6FFFB" stroke-width="4"/>' + f'<ellipse cx="{VX-6}" cy="{VY+26}" rx="84" ry="16" fill="none" stroke="#E6FFFB" stroke-width="3" opacity=".6"/>'
    o += "".join(kreis(VX+x, VY+y, r, "#E6FFFB") for x, y, r in ((-44, 6, 5), (-30, -16, 3.5), (30, 16, 4.5), (-60, 20, 3), (12, 30, 4)))
    # feine Linie: dieselbe Form über beiden
    strich = 'stroke-dasharray="3 13" opacity=".95"'
    o += g(linie("M-4 -11C30 -18 70 -27 100 -32C118 -54 140 -64 168 -65M-4 10C30 18 62 26 100 30", "#FFF6B0", 4.5, strich), VX, VY, .98, -21)
    o += linie(f"M{TX-12} {TY-9}C{TX+140} {TY-28} {TX+296} {TY-106} {TX+520} {TY-112}M{TX-12} {TY+8}C{TX+100} {TY+34} {TX+260} {TY+64} {TX+460} {TY+66}", "#FFF6B0", 4.5, strich)
    return o


# ---------- Raum und Verkehr (Helfer mit h_) ----------

def h_P(pts, f, e=""): return pfad("M" + "L".join(f"{x:.0f} {y:.0f}" for x, y in pts) + "Z", f, e)

# ================= Schulweg =================
def h_herbstbaum(x, y, s, a, b, c, saat=1):
    z = random.Random(saat); ks = ((0, -168, 54), (-46, -130, 44), (46, -132, 46), (-18, -104, 46), (30, -100, 40))
    form = "".join(kreis(p, q, r, "#000") for p, q, r in ks)
    innen = ell(58, -96, 72, 96, b, 14) + "".join(ell(z.randint(-70, 70), z.randint(-200, -80), 9, 5, c if i % 3 else "#FFD36B", z.randint(0, 180)) for i in range(20))
    return g(pfad("M-11 0C-6 -30 -8 -60 -6 -96H8C8 -60 8 -30 15 0Z", BRAUN) + pfad("M3 -96H8C8 -60 8 -30 15 0H5Z", BRAUN_D) + form.replace("#000", a) + in_form(form, innen), x, y, s)

def h_haus(x, y, w, h, f, fd, dach, dachd, saat=1):
    o = rect(x, y-h, w, h, f) + rect(x+w*.7, y-h, w*.3, h, fd)
    o += pfad(f"M{x-10} {y-h+4}L{x+w/2} {y-h-52}L{x+w+10} {y-h+4}Z", dach) + pfad(f"M{x+w/2} {y-h-52}L{x+w+10} {y-h+4}H{x+w/2}Z", dachd)
    o += rect(x+w*.68, y-h-50, 14, 26, dachd, 2)
    for i in range(2):
        for j in range(int((h-20)//46)):
            fx, fy = x+16+i*(w-58), y-h+18+j*46
            o += rect(fx-3, fy-3, 32, 34, CREME, 3) + rect(fx, fy, 26, 28, "#FFD98A" if (i+j+saat) % 3 == 0 else "#6F8FBE", 2) + rect(fx+11.5, fy, 3, 28, CREME) + rect(fx, fy+12, 26, 3, CREME) + rect(fx-5, fy+31, 36, 5, fd)
    return o

def h_kind(x, y, s, haut, haar, frisur, jacke, hose, ranzen, arme, schritt=1, **kw):
    """Kind von vorn, läuft auf uns zu: (x, y) = Taille; ein Fuß angehoben, Ranzen mit Reflektoren"""
    a, b = hose; rf, rd = ranzen
    # Ranzen hinter dem Körper
    o = rect(-102, -112, 204, 126, rf, 36) + rect(34, -112, 68, 126, rd, 30) + rect(-92, -122, 184, 30, rd, 15) + rect(-92, -122, 60, 8, "#FFFFFF", 4, 'opacity=".35"')
    o += "".join(rect(px, -66, 17, 62, "#E8F27A", 6) + rect(px+5, -60, 7, 50, "#FFFFFF", 3) for px in (-95, 78))
    # Beine: eins steht, eins schreitet nach vorn
    k = schritt
    steh = pfad(f"M{-46*k} 20H{-4*k}L{-12*k} 152H{-42*k}Z", a)
    vor = pfad(f"M{4*k} 20H{46*k}C{50*k} 66 {48*k} 96 {52*k} 136L{22*k} 140C{18*k} 100 {8*k} 66 {4*k} 20Z", b)
    o += rect(-48, 10, 96, 40, a, 12) + steh + vor
    o += pfad(f"M{-44*k} 148H{-10*k}V170H{-52*k}C{-56*k} 158 {-52*k} 150 {-44*k} 148Z", NACHT) + rect(-54 if k > 0 else 8, 166, 46, 7, CREME, 3)
    o += g(ell(0, 0, 21, 15, NACHT_D) + ell(0, 6, 19, 8, "#C3CCD3") + ell(-6, -5, 8, 4, "#4A5C8C"), 37*k, 145)
    m = mensch(0, 0, 1, haut, haar, frisur, jacke, arme, **kw)
    o += in_form(rect(-200, -300, 400, 350, "#000"), m) + rect(-52, 38, 104, 13, jacke[1], 6)
    # Träger, Reflektorstreifen und Blinki
    o += linie("M-40 -84C-50 -50 -46 -20 -44 6", rf, 13) + linie("M40 -84C50 -50 46 -20 44 6", rd, 13)
    o += "".join(rect(px, -44, 10, 22, "#E8F27A", 3) for px in (-50, 40))
    o += rect(-44, 22, 88, 9, "#D9E2E8", 4) + rect(-40, 24, 30, 3, "#FFFFFF", 2)
    return g(o, x, y, s)

def h_schild350(x, y, s=1):
    """Zeichen 350: blaues Quadrat, weißes Dreieck, Fußgänger auf dem Streifen (geht nach links zur Fahrbahn)"""
    o = rect(-62, -62, 124, 124, "#F2F6FA", 9) + rect(-56, -56, 112, 112, "#1E5BB8", 6)
    o += pfad("M0 -49L50 40H-50Z", "#FFFFFF", 'stroke="#FFFFFF" stroke-width="5" stroke-linejoin="round"')
    S = "#15161C"
    o += kreis(-1, -20, 6.5, S)
    o += linie("M1 -10L5 9", S, 9.5) + linie("M5 9L-6 20L-13 30", S, 7) + linie("M5 9L13 19L16 31", S, 7) + linie("M0 -7L-9 1L-15 6", S, 4.6) + linie("M2 -7L10 0L15 9", S, 4.6)
    o += "".join(h_P([(a, 32), (a+7, 32), (a+7+b, 41), (a+b, 41)], S) for a, b in ((-28, -7), (-14, -4), (0, 0), (14, 4), (26, 7)))
    return g(o, x, y, s)

@bild("schulweg", (318, 0, 482, 540))
def h_schulweg():
    d, v = verlauf([(0, "#8FB8E0", 1), (.55, "#F7D9C4", 1), (1, "#FFE9C9", 1)]); o = d + rect(0, 0, B, H, v)
    o += schein(330, 190, 340, "#FFF1C2", .95) + kreis(316, 92, 30, "#FFF0C0") + wolke(560, 66, .8, "#FFF6EC") + wolke(120, 96, .65, "#FFF6EC")
    # ferne Bäume
    z = random.Random(3)
    for i in range(24): o += kreis(i*42+z.randint(-10, 10), 262+z.randint(-14, 10), z.randint(30, 44), ("#E8A98A", "#D9927E", "#EDB98A")[i % 3])
    o += rect(0, 262, B, 40, "#D9927E")
    # Häuser und Schule
    o += h_haus(12, 296, 108, 118, "#F6D7B3", "#E5BC93", "#C9573F", "#A8432F", 0) + h_haus(134, 296, 94, 96, "#A9C9C4", "#8DB0AC", "#8A5030", "#6D3C25", 1)
    sx = 424
    o += rect(sx, 176, 240, 122, "#F2B880") + rect(sx+180, 176, 60, 122, "#DB9C66") + rect(sx-8, 166, 256, 14, "#A8432F", 4)
    o += rect(sx+82, 118, 76, 62, "#F2B880") + rect(sx+136, 118, 22, 62, "#DB9C66") + pfad(f"M{sx+72} 120L{sx+120} 74L{sx+168} 120Z", "#C9573F") + pfad(f"M{sx+120} 74L{sx+168} 120H{sx+120}Z", "#A8432F")
    o += kreis(sx+120, 140, 22, "#FFF8E8") + kreis(sx+120, 140, 22, "none", f'stroke="{NACHT}" stroke-width="3"') + linie(f"M{sx+120} 140L{sx+111} 125", NACHT, 4) + linie(f"M{sx+120} 140L{sx+109} 146", NACHT, 5)  # kurz vor acht
    for i in range(5):
        for j in range(2):
            fx, fy = sx+18+i*44, 192+j*46
            if i == 2 and j == 1: continue
            o += rect(fx, fy, 28, 32, CREME, 3) + rect(fx+3, fy+3, 22, 26, "#FFD98A" if (i*2+j) % 3 == 0 else "#6F8FBE") + rect(fx+12.5, fy+3, 3, 26, CREME)
    o += pfad(f"M{sx+104} 298V252Q{sx+120} 232 {sx+136} 252V298Z", BRAUN) + linie(f"M{sx+120} 243V298", BRAUN_D, 3)
    o += h_herbstbaum(272, 300, .8, ORANGE, ORANGE_D, "#F9BC3C", 4) + h_herbstbaum(388, 302, .62, "#E9693D", "#C64A2C", "#F58A2C", 5) + h_herbstbaum(718, 302, .92, "#F2A33A", "#D97F1E", "#E9553D", 6) + h_herbstbaum(850, 300, 1.05, "#E9693D", "#C64A2C", "#F9BC3C", 7) + h_herbstbaum(952, 304, .8, ORANGE, ORANGE_D, "#F9BC3C", 8)
    # Gehweg drüben, Bordstein, Straße
    o += rect(0, 296, B, 34, "#D9C7B4") + "".join(linie(f"M{x} 298l-6 26", "#C2AE9A", 2) for x in range(30, 960, 52)) + rect(0, 326, B, 9, "#EFE6DA") + rect(0, 335, B, 150, "#6E6A7E") + rect(0, 335, B, 10, "#54506A")
    d, v = verlauf([(0, "#FFD9A8", .16), (1, "#FFD9A8", 0)], "waagerecht"); o += d + rect(0, 335, B, 150, v)
    z = random.Random(9); o += "".join(ell(z.randint(0, 960), z.randint(350, 480), 2.6, 1.3, "#857F95") for _ in range(36))
    # Zebrastreifen: Balken längs zur Fahrbahn, perspektivisch
    for y, h in ((347, 9), (368, 12), (394, 15), (426, 19), (462, 22)):
        t = lambda yy: (yy-335)/150
        o += h_P([(398-t(y)*46, y), (716+t(y)*40, y), (716+t(y+h)*40, y+h), (398-t(y+h)*46, y+h)], "#F6F1E8")
    # Gehweg vorn
    o += rect(0, 485, B, 10, "#EFE6DA") + rect(0, 495, B, 45, "#C9B49E") + "".join(linie(f"M{x} 497l-14 43", "#B39E89", 2.5) for x in range(60, 1000, 74))
    # Auto hält vor dem Streifen (Seitenansicht, fährt nach rechts)
    hinten, o = o, ""
    o += schatten(190, 446, 190, 14, "#1B1830", .35)
    K, KD, KH = "#3FA7A0", "#2C7F80", "#8FDCD2"
    karo = pfad("M18 418C12 388 18 358 42 350L90 342C112 300 136 284 186 282C238 282 262 300 292 342C334 348 362 358 366 384C370 402 368 414 360 424H30Z", K)
    o += karo + in_form(karo, pfad("M0 392C100 384 260 384 400 394V450H0Z", KD))
    o += linie("M140 290C168 283 214 284 240 296", KH, 6) + linie("M48 358C120 348 260 348 340 360", KH, 5, 'opacity=".8"')
    f1 = "M106 342C122 310 140 296 178 295V342Z"; f2 = "M188 295C232 296 250 312 274 342H188Z"
    o += pfad(f1, "#BFE3F0") + pfad(f2, "#BFE3F0") + in_form(pfad(f2, "#000"), ell(232, 340, 22, 18, "#6A4C98") + kreis(232, 312, 14, "#D79A6E") + pfad("M217 310C216 292 250 292 247 308C238 304 228 304 217 310Z", "#5C351F") + linie("M244 328Q254 322 258 330", "#22366B", 5) + pfad("M250 280L274 300L240 350H228Z", "#FFFFFF", 'opacity=".35"'))
    o += pfad("M126 342L162 297H172L138 342Z", "#FFFFFF", 'opacity=".45"')
    o += linie("M183 346V418M108 350V412", KD, 3) + rect(150, 358, 24, 6, KH, 3) + rect(216, 358, 24, 6, KH, 3) + pfad("M286 342L300 332C312 330 316 340 312 348H292Z", KD)
    o += pfad("M346 366C360 366 366 374 366 386H344C338 378 338 368 346 366Z", "#FFF3B0") + schein(372, 378, 34, "#FFF3B0", .8) + rect(16, 366, 14, 22, ROT, 5) + rect(14, 402, 46, 18, "#3A3F55", 8) + rect(322, 402, 50, 18, "#3A3F55", 8)
    for rx in (92, 288):
        o += kreis(rx, 420, 38, "#54506A") + kreis(rx, 422, 31, "#22202E") + kreis(rx, 422, 17, METALL_D) + kreis(rx-3, 419, 13, METALL) + "".join(kreis(rx+10*cos(i*pi*.4), 422+10*sin(i*pi*.4), 2.6, "#8B97A8") for i in range(5))
    o = hinten + g(o, -24, 0)
    # Kinder auf dem Zebrastreifen
    for cx, cy, sx_ in ((412, 450, 46), (660, 436, 40), (540, 482, 52)): o += schatten(cx, cy, sx_, 8, "#1B1830", .32)
    o += h_kind(412, 342, .64, 3, "schwarz", "zoepfe", (GELB, GELB_D), (LILA, LILA_D), (ROT, ROT_D), ((-108, -66, -122, -132), (80, -30, 78, 28)), -1, blick=.5)
    o += h_kind(660, 340, .60, 0, "blond", "muetze", (BLAU, BLAU_D), (BRAUN, BRAUN_D), (GRUEN, GRUEN_D), ((-80, -30, -78, 28), (82, -34, 80, 26)), 1, blick=-.4, brille=NACHT, tuch=(ROT, ROT_D))
    o += h_kind(540, 356, .74, 2, "braun", "locken", (ROT, ROT_D), (NACHT, NACHT_D), (TUERKIS, TUERKIS_D), ((-82, -30, -80, 28), (80, -34, 82, 28)), 1, blick=0)
    # Schild am Gehweg vorn
    o += schatten(728, 512, 26, 7, "#1B1830", .3) + rect(720, 190, 13, 322, METALL_D, 4) + rect(720, 190, 5, 322, METALL) + rect(720, 420, 13, 40, "#FFFFFF") + rect(720, 420, 13, 13, ROT) + h_schild350(726, 154, .8)
    # Laub
    z = random.Random(11)
    for i in range(28):
        x, y = z.randint(0, 950), z.choice((z.randint(496, 536), z.randint(500, 536), z.randint(306, 322)))
        l = z.randint(14, 24) if y > 400 else 9
        lb = blatt(x, y, l, l*.36, z.randint(-40, 220), *z.choice(((ORANGE, ORANGE_D), (ROT, ROT_D), (GELB, GELB_D))))
        if not (x < 390 and y < 460): o += lb   # Auto und Fahrergesicht bleiben frei
    o += blatt(330, 150, 24, 9, 30, ORANGE, ORANGE_D) + blatt(690, 66, 22, 8, 140, ROT, ROT_D) + blatt(612, 236, 18, 7, 200, GELB, GELB_D)
    # Zweiter Blick: ein Igel schaut vom Gehweg zu
    ig = pfad("M-40 0C-42 -34 10 -44 26 -14L44 -4C42 4 30 2 20 2Z", "#6E4B36") + "".join(linie(f"M{x} {y}l-7 -9", "#C9A074", 3) for x, y in ((-28, -10), (-18, -22), (-4, -28), (10, -22), (-12, -8), (2, -14), (-30, -2))) + pfad("M16 -14C28 -16 40 -8 46 -3C38 4 24 4 16 2Z", "#D8AE84") + kreis(45, -4, 4, "#2B1A15") + kreis(29, -9, 2.6, "#2B1A15") + ell(-18, 3, 7, 4, BRAUN_D) + ell(12, 3, 7, 4, BRAUN_D)
    return o + g(ig, 286, 524, 1)

# ================= Pläne und Karten =================
def h_falz(u):
    k = (0, 30, 0, 30, 0); i = min(3, int(u*4)); t = u*4-i
    return k[i] + (k[i+1]-k[i])*t

def h_K(u, v):
    """Kartenkoordinaten (0…1) → Bild"""
    a, b = 250 - 84*v, 712 + 86*v
    return a + (b-a)*u, 226 + 262*v - h_falz(u)*(.6+.4*v)

def h_kurve(pts, n=14):
    """weiche Kurve durch Kartenpunkte (Catmull-Rom), als Punktliste in Kartenkoordinaten"""
    q = [pts[0]] + list(pts) + [pts[-1]]; o = []
    for i in range(1, len(q)-2):
        for j in range(n):
            t = j/n
            o.append(tuple(.5*((2*q[i][c]) + (-q[i-1][c]+q[i+1][c])*t + (2*q[i-1][c]-5*q[i][c]+4*q[i+1][c]-q[i+2][c])*t*t + (-q[i-1][c]+3*q[i][c]-3*q[i+1][c]+q[i+2][c])*t**3) for c in (0, 1)))
    return o + [pts[-1]]

def h_band(pts, f, w, e=""):
    """Band entlang einer Kartenkurve, Breite wächst nach vorn"""
    l, r = [], []
    k = h_kurve(pts)
    for i, (u, v) in enumerate(k):
        x, y = h_K(u, v); ax, ay = h_K(*k[max(0, i-1)]); bx, by = h_K(*k[min(len(k)-1, i+1)])
        dx, dy = bx-ax, by-ay; n = math.hypot(dx, dy) or 1; b = w*(.6+.6*v)/2
        l.append((x - dy/n*b, y + dx/n*b*.7)); r.append((x + dy/n*b, y - dx/n*b*.7))
    return h_P(l + r[::-1], f, e)

def h_fleck(u, v, a, b, f, saat=1, e=""):
    z = random.Random(saat); p = []
    for i in range(9):
        t = 2*pi*i/9; k = .8 + z.random()*.35; p.append((u + a*k*cos(t), v + b*k*sin(t)))
    p = h_kurve(p + [p[0]], 4)
    return h_P([h_K(min(1, max(0, x)), min(1, max(0, y))) for x, y in p], f, e)

def h_klotz(u, v, b=38, h=30, wand=("#FFF3DC", "#E5CFA6"), dach=(ROT, ROT_D)):
    x, y = h_K(u, v); s = .7 + .5*v
    o = h_P([(b/2, 0), (b/2+30, -10), (b/2+4, 6), (-b/2, 6)], "#2D5B45", 'opacity=".28"')
    o += rect(-b/2, -h, b, h, wand[0]) + h_P([(b/2, 0), (b/2+18, -10), (b/2+18, -h-10), (b/2, -h)], wand[1])
    o += h_P([(-b/2-4, -h+2), (0, -h-24), (b/2+4, -h+2)], wand[0]) 
    o += h_P([(0, -h-24), (18, -h-34), (b/2+23, -h-9), (b/2+4, -h+2)], dach[1]) + linie(f"M{-b/2-5} {-h+3}L0 {-h-24}L{b/2+5} {-h+3}", dach[0], 7) 
    o += rect(-b/2+6, -h+7, 9, 10, "#5C8BE4", 1.5) + rect(b/2-15, -h+7, 9, 10, "#5C8BE4", 1.5) + rect(-5, -15, 10, 15, BRAUN, 3) + h_P([(b/2+6, -h+6), (b/2+13, -h+2), (b/2+13, -h+13), (b/2+6, -h+17)], "#3B5FB8")
    return g(o, x, y, s)

def h_kirche(u, v):
    x, y = h_K(u, v); s = .7 + .5*v
    o = h_P([(20, 0), (96, -22), (70, 8), (-30, 8)], "#2D5B45", 'opacity=".28"')
    o += rect(-4, -44, 56, 44, "#FFF3DC") + h_P([(52, 0), (68, -10), (68, -52), (52, -44)], "#E5CFA6") + h_P([(-4, -44), (12, -72), (54, -72), (52, -44)], "#C9573F") + h_P([(52, -44), (54, -72), (72, -52), (68, -52)], "#A8432F")
    o += rect(-36, -92, 34, 92, "#FFF8E8") + h_P([(-2, 0), (12, -9), (12, -100), (-2, -92)], "#E5CFA6")
    o += h_P([(-40, -90), (-19, -156), (-2, -90)], "#3F7F9C") + h_P([(-19, -156), (16, -100), (-2, -90)], "#2E6078") + kreis(-19, -157, 4, GELB) + linie("M-19 -158V-174M-25 -168H-13", GELB_D, 4)
    o += kreis(-19, -72, 9, "#FFFFFF", f'stroke="{NACHT}" stroke-width="2.5"') + linie("M-19 -72V-78M-19 -72L-15 -70", NACHT, 2.5)
    o += pfad("M-26 -24V-42Q-19 -52 -12 -42V-24Z", "#3B5FB8") + "".join(pfad(f"M{q} -12V-28Q{q+6} -36 {q+12} -28V-12Z", "#3B5FB8") for q in (6, 30))
    return g(o, x, y, s)

def h_rund(u, v, s=1, f=("#3FA36C", "#24745A")):
    x, y = h_K(u, v); s *= .7 + .5*v
    return g(ell(10, 1, 20, 6, "#2D5B45", 0, 'opacity=".3"') + rect(-3, -16, 6, 17, BRAUN) + kreis(0, -30, 18, f[0]) + pfad("M5 -47C24 -40 22 -12 0 -12C12 -20 14 -36 5 -47Z", f[1]) + ell(-7, -37, 6, 4, "#8FD3AE", -35), x, y, s)

def h_fichte(u, v, s=1):
    x, y = h_K(u, v); s *= .7 + .5*v
    return g(ell(9, 1, 17, 5, "#2D5B45", 0, 'opacity=".3"') + rect(-3, -8, 6, 9, BRAUN_D) + h_P([(-17, -6), (0, -52), (17, -6)], "#2F8660") + h_P([(0, -52), (17, -6), (0, -6)], "#1F6A4C"), x, y, s)

@bild("plaene-karten", (212, 0, 540, 540))
def h_karte():
    d, v = verlauf([(0, "#A9DFC4", 1), (1, "#D5F0DD", 1)]); o = d + rect(0, 0, B, H, v) + schein(400, 190, 380, "#FFF8E0", .95) + kreis(480, 250, 236, "#FFF3DC", 'opacity=".75"')
    # Fensterlicht und Tisch
    o += rect(0, 300, B, 240, "#F1C88F") + rect(0, 300, B, 10, "#FFE3B8") + "".join(linie(f"M{a} {y}C{a+90} {y-6} {a+180} {y+8} {a+270} {y}", "#E0B173", 3.5) for a, y in ((10, 340), (690, 352), (-60, 420), (770, 446), (40, 505), (520, 522), (300, 312)))
    # Karte: Schatten, Papierkante, vier gefaltete Bahnen
    us = [0, .25, .5, .75, 1]; rand = [h_K(u, 0) for u in us] + [h_K(u, 1) for u in us[::-1]]
    o += h_P([(x+16, y+22 + h_falz(0)) for x, y in [(250, 226), (712, 226), (798, 488), (166, 488)]], "#7A4726", 'opacity=".28"')
    o += h_P([(x, y+9) for x, y in rand], "#D9C49B")
    bahn = [h_P([h_K(us[i], 0), h_K(us[i+1], 0), h_K(us[i+1], 1), h_K(us[i], 1)], ("#DBF0AC", "#BBD98C")[i % 2]) for i in range(4)]
    o += "".join(bahn)
    # Felder, Wiesen, Wege, Fluss, See
    o += h_fleck(.12, .2, .1, .14, "#F7D979", 2) + h_fleck(.9, .72, .1, .17, "#F7D979", 3) + h_fleck(.34, .86, .1, .1, "#E9C27A", 4) + h_fleck(.62, .14, .12, .1, "#A9D585", 5) + h_fleck(.86, .2, .15, .18, "#9CCB77", 6)
    o += "".join(h_band([(a, b), (a+.11, b)], "#E8BF4E", 4) for a, b in ((.05, .14), (.04, .2), (.06, .26), (.84, .68), (.83, .74), (.85, .8)))
    fluss = [(.54, 0), (.47, .17), (.56, .34), (.5, .54), (.36, .66), (.44, .83), (.4, 1)]
    o += h_band(fluss, "#FFF3DC", 36) + h_band(fluss, "#4DA9E0", 26) + h_band(fluss, "#8FD0F2", 8)
    weg = [(0, .52), (.14, .46), (.3, .5), (.53, .46), (.68, .52), (.78, .38), (1, .34)]
    o += h_band(weg, "#C9AE80", 15) + h_band(weg, "#FFF0CE", 10)
    o += h_band([(.3, .5), (.26, .7), (.14, .82), (.1, 1)], "#FFF0CE", 8)
    see = h_fleck(.71, .8, .15, .14, "#FFF3DC", 8) + h_fleck(.71, .8, .132, .118, "#4DA9E0", 8) + h_fleck(.7, .78, .09, .07, "#6BBDE9", 9)
    o += see + "".join(linie(f"M{x:.0f} {y:.0f}q7 -5 14 0q7 5 14 0", "#FFFFFF", 3) for x, y in (h_K(.63, .86), h_K(.75, .75)))
    # Kompassrose liegt flach auf der Karte
    def rose(x, y):
        o = ell(0, 0, 46, 46, "#FFF8E8") + kreis(0, 0, 38, "none", f'stroke="{NACHT}" stroke-width="3"')
        for w in (45, 135, 225, 315): o += g(pfad("M0 -30L6 -6H-6Z", "#8FA0C8"), 0, 0, 1, w)
        for w, f in ((0, (ROT, ROT_D)), (90, (NACHT, NACHT_D)), (180, (NACHT, NACHT_D)), (270, (NACHT, NACHT_D))): o += g(pfad("M0 -44L10 -9L0 0Z", f[1]) + pfad("M0 -44L-10 -9L0 0Z", f[0]), 0, 0, 1, w)
        return f'<g transform="translate({x:.0f} {y:.0f}) scale(1 .66)">{o + kreis(0, 0, 6, GELB)}</g>'
    o += rose(*h_K(.14, .72)) + wort("N", h_K(.14, .72)[0], h_K(.14, .72)[1]-32, 27, ROT)
    # Falzschatten und Lichtkanten
    for i in (1, 3): o += h_P([h_K(us[i], 0), h_K(us[i+1], 0), h_K(us[i+1], 1), h_K(us[i], 1)], "#1D5B4B", 'opacity=".13"')
    for u in us[1:4]:
        (a, b), (c, e) = h_K(u, 0), h_K(u, 1); o += linie(f"M{a:.0f} {b:.0f}L{c:.0f} {e:.0f}", "#FFF8E0", 3, 'opacity=".9"')
    # Berg wächst aus der Karte
    x, y = h_K(.83, .26)
    berg = pfad("M-88 14C-60 -6 -44 -58 -18 -90Q-6 -104 6 -88C22 -62 30 -58 40 -74Q48 -86 56 -70C70 -36 78 0 96 10C40 28 -40 28 -88 14Z", "#7FB069")
    o += ell(x+22, y+12, 96, 20, "#2D5B45", 0, 'opacity=".25"') + g(berg + in_form(berg, pfad("M-6 -100C6 -60 -8 -20 20 30H110V-100Z", "#578F50") + pfad("M-50 -62L-18 -110H20L14 -68L2 -80L-8 -62L-18 -76L-28 -64Z", "#FFFFFF") + pfad("M26 -64L48 -96L72 -58L58 -64L50 -52L40 -66Z", "#FFFFFF") + pfad("M-6 -110H30L14 -68L2 -80Z", "#D5E2F6")), x, y, 1.45)
    # alles, was steht, von hinten nach vorn
    dinge = []
    for u, v_ in ((.04, .12), (.09, .08), (.14, .13), (.06, .34), (.6, .04), (.65, .09), (.6, .17), (.66, .22), (.95, .46), (.92, .52), (.97, .58)): dinge.append((v_, h_fichte(u, v_)))
    for u, v_, s in ((.4, .1, .9), (.38, .22, 1), (.04, .66, 1.1), (.52, .9, 1), (.57, .96, .9), (.93, .9, 1), (.24, .93, 1.1), (.62, .42, .9)): dinge.append((v_, h_rund(u, v_, s)))
    dinge += [(.3, h_kirche(.22, .34)), (.3, h_klotz(.34, .34, 36, 28, ("#F6D7B3", "#DDB387"), ("#3F7F9C", "#2E6078"))), (.4, h_klotz(.12, .42)), (.62, h_klotz(.24, .63, 42, 34, ("#FFD77A", "#E9B54A"))), (.68, h_klotz(.66, .64, 40, 30, ("#FFCBBD", "#E9A692"), ("#8A5030", "#6D3C25"))), (.62, h_klotz(.77, .6, 34, 28)), (.34, h_klotz(.66, .36, 34, 26, ("#A9C9F0", "#86AAD8"), (ORANGE, ORANGE_D)))]
    # Brücke, wo der Weg den Fluss kreuzt
    bx, by = h_K(.53, .46)
    br = ell(6, 14, 52, 9, "#1D5B4B", 0, 'opacity=".3"') + pfad("M-52 6C-30 -30 30 -30 52 6L40 14C24 -8 -24 -8 -40 14Z", "#E5CFA6") + pfad("M-52 6C-30 -30 30 -30 52 6L48 9C26 -22 -26 -22 -48 9Z", "#C9AE80") + linie("M-48 -8C-24 -34 24 -34 48 -8", "#A5672F", 5) + "".join(linie(f"M{a} {b}V{b+15}", "#A5672F", 4) for a, b in ((-48, -8), (-25, -25), (0, -27), (25, -25), (48, -8)))
    dinge.append((.47, g(br, bx, by, 1)))
    o += "".join(t for _, t in sorted(dinge, key=lambda p: p[0]))
    # Segelboot auf dem See
    sx, sy = h_K(.71, .81)
    o += g(linie("M-30 6q10 -4 18 0M16 8q10 -4 18 0", "#FFFFFF", 3) + pfad("M-20 -2H22L13 9H-12Z", "#FFFDF6") + pfad("M-16 4H18L13 9H-12Z", ROT) + linie("M0 -2V-38", BRAUN_D, 3) + pfad("M2 -36Q22 -20 20 -6H2Z", "#FFFDF6") + pfad("M-2 -30L-16 -6H-2Z", GELB) + pfad("M0 -38L11 -35L0 -31Z", ROT), sx, sy, 1.15)
    # gestrichelte Route und Stecknadel
    route = h_kurve([(.24, .68), (.28, .52), (.4, .5), (.53, .46), (.66, .52), (.76, .53), (.85, .48)])
    d_ = "M" + "L".join(f"{x:.0f} {y:.0f}" for x, y in (h_K(u, v_) for u, v_ in route))
    o += linie(d_, "#FFFFFF", 10, 'stroke-dasharray="11 12" opacity=".9"') + linie(d_, ROT_D, 6, 'stroke-dasharray="11 12"')
    x, y = h_K(.86, .49)
    o += ell(x+22, y+4, 30, 8, "#1D3B2B", 0, 'opacity=".32"') + linie(f"M{x} {y}L{x-4} {y-62}", METALL_D, 7) + linie(f"M{x-2} {y-2}L{x-6} {y-62}", METALL, 2.5)
    k = kreis(x-5, y-92, 36, ROT); o += k + in_form(k, ell(x+20, y-78, 30, 42, ROT_D)) + ell(x-18, y-106, 11, 7, "#FFC1B0", -40) + ell(x-5, y-58, 17, 7, ROT_D)
    # Vorn: Bleistift und Lupe auf dem Tisch
    o += schatten(276, 520, 90, 7, "#7A4726", .3) + stift(366, 512, 180, 178)
    lupe = linie("M26 20L84 58", NACHT, 20) + linie("M28 19L82 54", BLAU_D, 7) + kreis(0, 0, 38, "#D5F0F8", 'fill-opacity=".55"') + kreis(0, 0, 38, "none", 'stroke="#F9BC3C" stroke-width="11"') + linie("M-20 -10C-16 -20 -8 -24 2 -25", "#FFFFFF", 6)
    o += schatten(712, 522, 66, 9, "#7A4726", .28) + g(lupe, 678, 497, .72, -18)
    return o

# ================= Fahrrad =================
def h_knie(h, f, a, b, vor=1):
    """Kniepunkt zwischen Hüfte h und Fuß f, Schenkellängen a, b; Knie nach vorn (rechts)"""
    dx, dy = f[0]-h[0], f[1]-h[1]; d = math.hypot(dx, dy); d = min(d, a+b-.1)
    p = (a*a-b*b+d*d)/(2*d); q = math.sqrt(max(0, a*a-p*p)); ux, uy = dx/math.hypot(dx, dy), dy/math.hypot(dx, dy)
    return h[0]+p*ux+vor*q*uy, h[1]+p*uy-vor*q*ux

def h_rad(cx, cy, r):
    o = kreis(cx, cy, r, "none", 'stroke="#2B2A38" stroke-width="17"') + kreis(cx, cy, r+1, "none", 'stroke="#E9EDF0" stroke-width="3" opacity=".9"')
    o += kreis(cx, cy, r-12, "none", f'stroke="{METALL_D}" stroke-width="7"') + kreis(cx, cy, r-10, "none", f'stroke="{METALL}" stroke-width="2.5"')
    o += "".join(linie(f"M{cx + 8*cos(t+1.2):.0f} {cy + 8*sin(t+1.2):.0f}L{cx + (r-14)*cos(t):.0f} {cy + (r-14)*sin(t):.0f}", "#A8B4BE", 1.8) for t in (i*pi/10 for i in range(20)))
    for t in (-.22*pi, .78*pi):
        x, y = cx + r*.6*cos(t), cy + r*.6*sin(t); o += g(rect(-19, -8, 38, 16, "#FFFFFF", 6) + rect(-16, -6, 32, 12, "#FFC21E", 4) + rect(-12, -4, 14, 3, "#FFF0A8", 1.5), x, y, 1, t*180/pi+90)
    return o + kreis(cx, cy, 11, "#59647A") + kreis(cx, cy, 5, METALL)

def h_hundkopf(x, y, s=1):
    F, F2, H_ = "#E3A45C", "#C07F3C", "#8A5030"
    o = pfad("M-30 -26C-58 -30 -68 2 -56 26C-46 34 -34 18 -28 -4Z", H_) + pfad("M30 -26C58 -30 68 2 56 26C46 34 34 18 28 -4Z", BRAUN_D)
    k = pfad("M-36 -6C-38 -46 38 -46 36 -6C38 26 20 40 0 40C-20 40 -38 26 -36 -6Z", F); o += k + in_form(k, pfad("M10 -50C34 -20 30 20 12 46H50V-50Z", F2) + pfad("M-4 -44C4 -20 2 -6 0 0C-22 4 -24 28 -12 42H14C24 28 22 6 2 0C0 -14 4 -26 8 -44Z", "#FFF3DC"))
    o += kreis(-15, -10, 5.5, "#2A2230") + kreis(15, -10, 5.5, "#2A2230") + kreis(-17, -12, 1.8, "#FFF") + kreis(13, -12, 1.8, "#FFF") + ell(0, 9, 9, 6.5, "#2B1A15") + ell(-3, 7, 3, 1.8, "#FFF", 0, 'opacity=".6"')
    o += pfad("M-7 21Q0 26 7 21C9 36 -5 38 -7 21Z", "#F0807A") + linie("M0 15V20M-11 19Q-5 25 0 20Q5 25 11 19", "#5F3522", 3)
    return g(o, x, y, s)

@bild("fahrrad", (210, 0, 540, 540))
def h_fahrrad():
    d, v = verlauf([(0, "#FFE08A", 1), (.7, "#FFF2C4", 1), (1, "#FFF8DC", 1)]); o = d + rect(0, 0, B, H, v) + schein(250, 110, 280, "#FFFFFF", .8) + kreis(268, 104, 44, "#FFC94F")
    o += wolke(690, 84, .8) + wolke(96, 190, .6)
    o += huegel(300, "#BFDF8A", 40, 2.2)
    z = random.Random(5)
    for i in range(13):
        x = 20 + i*78 + z.randint(-18, 18)
        o += laubbaum(x, 372 + z.randint(-14, 8), z.uniform(.5, .82), "#7DC07A", "#5BA669", "#A2D58E")
    o += huegel(366, "#8CC862", 16, .5) + huegel(408, "#6DB455", 10, 3.6)
    # Parkweg
    o += pfad("M-10 440C250 424 640 428 970 444V540H-10Z", "#F1D6A6") + pfad("M-10 440C250 424 640 428 970 444V456C640 442 250 438 -10 452Z", "#DDB97F")
    z = random.Random(7); o += "".join(ell(z.randint(0, 950), z.randint(462, 536), z.randint(3, 7), 2.5, ("#DDB97F", "#FFE8C2")[i % 2]) for i in range(46))
    o += "".join(gras(x, y, s, f) for x, y, s, f in ((40, 446, .8, "#4F9E50"), (150, 438, .55, "#4F9E50"), (826, 444, .7, "#4F9E50"), (916, 452, .9, "#4F9E50")))
    o += "".join(linie(f"M{a} {y}H{a+l}", "#FFFFFF", 5, 'opacity=".8"') for a, y, l in ((150, 300, 62), (120, 334, 90), (164, 368, 46)))
    R, F = (318, 400), (648, 400); r = 100; BB = (462, 408); SA = (420, 278); HT, HB = (588, 274), (602, 316)
    o += ell(490, 505, 268, 13, "#7A4A20", 0, 'opacity=".25"')
    rohr = lambda a, b, f="#E9553D", w=15: linie(f"M{a[0]} {a[1]}L{b[0]} {b[1]}", f, w)
    # Lichtkegel vorn
    d, v = verlauf([(0, "#FFF6B0", .95), (1, "#FFF6B0", 0)], "waagerecht"); o += d + pfad("M692 306L860 278L872 388L692 326Z", v)
    # ferne Kurbel und fernes Bein (hinter dem Rahmen)
    hip = (424, 266)
    def bein(fuss, hose, schuh, dick):
        fx, fy = fuss; ankle = (fx-8, fy-16); kx, ky = h_knie(hip, ankle, 92, 92)
        o = linie(f"M{hip[0]} {hip[1]}L{kx:.0f} {ky:.0f}", hose, dick+4) + linie(f"M{kx:.0f} {ky:.0f}L{ankle[0]} {ankle[1]}", hose, dick-3)
        o += pfad(f"M{fx-22} {fy-24}C{fx-6} {fy-30} {fx+2} {fy-18} {fx+20} {fy-14}C{fx+28} {fy-11} {fx+28} {fy-4} {fx+22} {fy-3}H{fx-20}C{fx-26} {fy-8} {fx-26} {fy-18} {fx-22} {fy-24}Z", schuh) + rect(fx-22, fy-7, 46, 6, CREME, 3)
        return o
    def pedal(x, y): return rect(x-21, y-3, 42, 13, "#2B2A38", 4) + rect(x-17, y+1, 11, 6, "#FFC21E", 1.5) + rect(x+6, y+1, 11, 6, "#FFC21E", 1.5)
    pn, pf = (492, 438), (432, 378)
    o += rohr(BB, pf, "#59647A", 9) + pedal(*pf) + bein(pf, "#2F4A8C", "#A84F1D", 26)
    o += h_rad(*R, r) + h_rad(*F, r)
    # Schutzbleche
    o += linie("M214 410C206 340 250 284 318 284C356 284 388 300 408 328", "#C63E2C", 11) + linie("M568 334C586 302 614 284 648 284C708 284 752 330 754 392", "#C63E2C", 11)
    # Gepäckträger hinter dem Sattel, mit Rücklicht und rotem Rückstrahler
    o += linie("M322 396L300 270M320 398L360 270", "#59647A", 6) + rect(250, 260, 140, 12, "#2B2A38", 5) + linie("M256 260C264 248 368 248 378 260", "#59647A", 5)
    o += schein(232, 284, 46, "#FF5A3A", .9) + rect(232, 270, 26, 30, "#B02A20", 8) + rect(236, 275, 13, 20, "#FF6A50", 5) + rect(248, 300, 20, 24, "#FFFFFF", 4) + rect(251, 303, 14, 18, "#E9402C", 3) + linie("M253 307L262 317M262 307L253 317", "#FF9A8A", 2)
    # Rahmen
    o += rohr(R, BB, w=12) + rohr(R, (426, 298), w=11) + rohr(BB, SA) + rohr((428, 302), (590, 284)) + rohr(BB, HB, w=18) + rohr(HT, HB, "#C63E2C", 20)
    o += linie(f"M{HB[0]} {HB[1]}C620 356 628 380 {F[0]} {F[1]}", "#C63E2C", 13) + linie("M466 398L594 312M432 296L584 280", "#F58A72", 4)
    # Kettenblatt, Kettenschutz
    o += kreis(*BB, 34, METALL_D) + kreis(*BB, 26, "#59647A")
    ks = pfad("M306 390L462 366C494 364 506 386 504 408C502 436 478 448 458 440L312 412C300 408 298 394 306 390Z", "#2F5D8C"); o += ks + in_form(ks, pfad("M290 408L520 420V470H290Z", "#22486E")) + linie("M322 392L456 373C476 372 488 380 494 392", "#6FA0CE", 4)
    # Bremsen an beiden Rädern, Seilzüge
    for x, y in ((362, 312), (608, 322)): o += rect(x-9, y-9, 18, 22, "#2B2A38", 5) + kreis(x, y-2, 5, METALL)
    # Vorbau, Lenker, Klingel
    o += rohr(HT, (578, 246), "#59647A", 12) + linie("M578 246C590 232 586 226 568 224L540 226", METALL_D, 10) + linie("M562 225L536 227", "#2B2A38", 15)
    o += linie("M572 236C584 244 582 256 568 254", "#2B2A38", 5) + linie("M578 250C640 270 560 300 608 318M580 252C500 270 420 270 364 306", "#2B2A38", 2.5)
    o += pfad("M576 222C576 196 608 196 608 222Z", "#F9BC3C") + pfad("M598 202C606 208 608 214 608 222H596Z", GELB_D) + rect(573, 221, 38, 7, "#8B97A8", 3) + kreis(592, 199, 4.5, "#8B97A8") + ell(584, 209, 5, 3, "#FFF3C0", -35) + linie("M566 196l-7 -8M592 188v-11M616 196l8 -8", ORANGE, 4)
    # Sattel
    o += rohr(SA, (416, 264), METALL_D, 9) + pfad("M384 252C400 246 440 252 456 260C458 268 446 270 436 266C422 272 396 274 386 266C380 262 380 254 384 252Z", "#2B2A38")
    # Kind: ferner Arm, Rumpf, Kopf
    sh = (492, 190); H1, HD = HAUT[2]
    def arm(sx, sy, ex, ey, hx, hy, f, haut):
        return linie(f"M{ex} {ey}L{hx} {hy}", haut, 19) + linie(f"M{sx} {sy}L{ex} {ey}L{ex+(hx-ex)*.4:.0f} {ey+(hy-ey)*.4:.0f}", f, 28) + kreis(hx, hy, 14, haut)
    o += arm(504, 192, 548, 204, 570, 222, "#1F6A6E", HD)
    rumpf = pfad("M398 262C404 228 438 180 468 170C494 162 520 178 522 196C524 214 490 232 466 276C450 290 402 286 398 262Z", TUERKIS)
    o += pfad("M478 150L506 150L510 190L480 190Z", HD) + rumpf + in_form(rumpf, pfad("M540 170C490 214 470 250 462 300H560Z", TUERKIS_D) + linie("M410 252C424 222 448 196 476 182", "#E8F27A", 9))
    m = mensch(0, 146, 1, 2, "braun", "lang", (TUERKIS, TUERKIS_D), blick=1)
    o += g(in_form(ell(0, -10, 72, 72, "#000") , m), 505, 134, .9, 5)
    # Helm
    helm = pfad("M-60 -20C-66 -74 -26 -94 10 -92C50 -90 72 -60 66 -26C40 -40 -24 -40 -60 -20Z", GELB)
    o += g(linie("M-46 -22L-42 22Q-20 62 6 56M44 -30L40 18Q28 50 6 56", "#2B2A38", 3.5) + helm + in_form(helm, pfad("M22 -100C54 -80 56 -50 50 -20H80V-100Z", GELB_D)) + linie("M-34 -66C-24 -78 -6 -84 8 -82", "#FFF0B0", 7) + "".join(pfad(f"M{a} -72Q{a+14} -64 {a+16} -46Q{a+4} -48 {a} -72Z", "#C98414") for a in (-20, 8, 34)), 505, 134, .9, 5)
    # nahes Bein, Kurbel, naher Arm
    o += rect(398, 250, 52, 34, "#3B5FB8", 16)
    o += rohr(BB, pn, METALL_D, 11) + kreis(*BB, 9, METALL) + pedal(*pn) + bein(pn, "#3B5FB8", ORANGE, 30)
    o += arm(486, 194, 510, 236, 550, 228, TUERKIS, H1)
    # Frontlicht (weiß) mit weißem Rückstrahler, Korb mit Hund
    o += rect(664, 300, 28, 32, "#2B2A38", 8) + schein(690, 316, 30, "#FFFCE0", 1) + ell(689, 316, 8, 13, "#FFFBE0") + rect(670, 334, 22, 16, "#8B97A8", 3) + rect(672, 336, 18, 12, "#FFFFFF", 2) + linie("M664 318L626 330", "#59647A", 6)
    o += linie("M606 262L660 288", "#59647A", 8)
    o += h_hundkopf(678, 222, .9)
    korb0, o = o, ""
    korb = pfad("M610 244H706L694 296H624Z", "#C98B4E"); o += korb + in_form(korb, "".join(linie(f"M{x} 244L{x-4} 300", "#A5672F", 5) for x in range(620, 716, 15)) + linie("M600 262H720M600 280H720", "#E0AE6C", 6) + pfad("M680 240H720V300H672Z", "#5F3522", 'opacity=".25"')) + rect(605, 238, 106, 13, HOLZ_H, 6) + ell(632, 241, 12, 9, "#E3A45C") + ell(680, 241, 12, 9, "#C07F3C")
    o = korb0 + g(o, 22, 0)
    # Vorn: Blumen und Gras
    o += "".join(gras(x, y, s, f) for x, y, s, f in ((70, 548, 1.3, "#4F9E50"), (190, 552, .9, "#3E8A48"), (790, 550, 1.1, "#3E8A48"), (900, 546, 1.4, "#4F9E50")))
    o += "".join(blume(x, 552, h, s, f, m_, 6, n) for x, h, s, f, m_, n in ((110, 66, .8, "#FFFFFF", GELB, -8), (864, 80, .85, ROT, GELB, 10), (940, 56, .7, "#FFFFFF", GELB, 6), (32, 74, .9, ROT, GELB, 8)))
    return o

# ================= Kompass =================
def h_wanderer(x, y, s, jacke, rucksack, w=1):
    o = linie("M-3 -22L-9 0M3 -22L10 -1", "#3B2B63", 6) + rect(-12, -46, 11, 22, rucksack, 5) + pfad("M-6 -46C2 -50 10 -46 10 -38L8 -20H-6Z", jacke) + kreis(3, -54, 7.5, "#D79A6E") + pfad("M-5 -56C-4 -66 11 -66 11 -56Z", jacke) + linie("M6 -40L15 -30M15 -34L20 0", "#5F3522", 3)
    return g(o, x, y, s if w > 0 else -s)

def h_gaemse(x, y, s):
    """Gämse von der Seite, Blick nach links; Hufe stehen bei y"""
    K, D, W = "#8C5A38", "#5F3A24", "#FFF1D6"
    bein = lambda d, f, w=9: linie(d, f, w)
    huf = lambda a, f="#2B1C16": pfad(f"M{a-6} 0L{a-3} -9H{a+4}L{a+5} 0Z", f)
    o = bein("M-24 -52L-32 -28L-30 -6", D) + bein("M40 -56L54 -34L46 -6", D) + huf(-30) + huf(46)
    leib = pfad("M-36 -86C-20 -102 4 -94 24 -96C46 -100 66 -90 66 -68C66 -50 52 -44 40 -44C20 -38 -8 -40 -28 -46C-44 -54 -48 -70 -36 -86Z", K)
    o += bein("M-30 -56L-42 -30L-44 -6", K, 11) + bein("M50 -58L68 -38L64 -6", K, 11) + huf(-44) + huf(64)
    o += bein("M-30 -58L-37 -41", K, 16) + bein("M50 -60L63 -44", K, 18)
    o += leib + in_form(leib, pfad("M-50 -60C-10 -46 30 -52 74 -70V-30H-50Z", D) + linie("M-26 -92C4 -90 30 -98 56 -88", "#5F3A24", 5))
    o += pfad("M60 -88C74 -90 78 -78 74 -68C68 -72 62 -76 60 -88Z", "#2B1C16")
    # Hals und Kopf
    o += pfad("M-40 -82C-50 -100 -52 -112 -54 -120L-32 -122C-28 -108 -18 -98 -10 -94C-18 -82 -30 -74 -40 -68Z", K) + pfad("M-53 -112C-50 -96 -44 -86 -40 -72C-36 -82 -36 -100 -40 -114Z", W)
    o += pfad("M-40 -138L-34 -158Q-24 -148 -30 -132Z", D)
    o += linie("M-52 -136C-55 -156 -56 -170 -46 -174Q-38 -176 -38 -166", "#2B1C16", 5.5) + linie("M-41 -136C-42 -154 -41 -166 -31 -168Q-23 -168 -25 -159", "#1C110D", 5.5)
    kopf = pfad("M-28 -124C-28 -142 -46 -146 -56 -138C-64 -130 -72 -120 -82 -112C-86 -106 -80 -100 -72 -102C-60 -104 -52 -106 -42 -106C-32 -108 -28 -114 -28 -124Z", W)
    o += kopf + in_form(kopf, pfad("M-64 -142C-56 -124 -46 -116 -24 -112L-24 -128C-38 -130 -48 -134 -52 -146Z", "#2F1D15") + pfad("M-62 -134C-62 -122 -72 -112 -86 -106L-80 -116C-72 -120 -68 -128 -66 -136Z", "#2F1D15") + pfad("M-42 -150H-20V-100H-42C-34 -114 -34 -134 -42 -150Z", K))
    o += kreis(-53, -126, 4, "#120B08") + kreis(-54.5, -127.500, 1.3, "#FFF") + ell(-80, -108, 4.5, 4, "#2B1C16") + pfad("M-34 -136L-18 -152Q-14 -136 -28 -128Z", K) + pfad("M-31 -136L-21 -146Q-20 -138 -28 -132Z", "#E9C4A0")
    return g(o, x, y, s)

@bild("kompass", (246, 0, 540, 540))
def h_kompass():
    d, v = verlauf([(0, "#8FA8E0", 1), (.3, "#E6C3D6", 1), (.55, "#FFD9B0", 1), (1, "#FFEBC4", 1)]); o = d + rect(0, 0, B, H, v)
    o += schein(280, 190, 320, "#FFF4C4", .95) + kreis(280, 150, 40, "#FFF0B0") + wolke(590, 70, .75, "#FFF4E8") + wolke(860, 116, .6, "#FFF4E8")
    # ferne Gipfel
    def gipfel(pts, f, fd, schnee):
        o = h_P([(-20, 330)] + pts + [(980, 330)], f)
        for i in range(1, len(pts)-1):
            (ax, ay), (x, y), (bx, by) = pts[i-1], pts[i], pts[i+1]
            if y < ay and y < by:
                o += h_P([(x, y), (bx, by), (bx-(bx-x)*.45, by+14), (x+8, y+(by-y)*.5)], fd)
                if schnee:
                    l = (x+(ax-x)*.34, y+(ay-y)*.34); rr = (x+(bx-x)*.34, y+(by-y)*.34)
                    o += h_P([(x, y), rr, (x+(bx-x)*.2, y+(by-y)*.24), (x+4, y+(by-y)*.36), (x-8, y+(ay-y)*.22), l], "#FFF8F4") + h_P([(x, y), rr, (x+(bx-x)*.2, y+(by-y)*.24), (x+4, y+(by-y)*.36)], "#C9D2F2")
        return o
    o += gipfel([(-20, 240), (90, 130), (180, 232), (268, 178), (340, 236), (452, 96), (556, 224), (632, 162), (716, 232), (826, 108), (980, 250)], "#8E8CC0", "#716EA8", True)
    o += gipfel([(-20, 290), (60, 232), (150, 288), (246, 244), (330, 296), (420, 256), (520, 300), (640, 240), (740, 296), (860, 244), (980, 300)], "#6F9A9A", "#558084", False)
    for x, s in ((36, .5), (66, .36), (148, .34), (186, .44), (850, .42), (884, .56), (928, .4), (330, .3), (356, .24)): o += tanne(x, 326, s, "#3E7466", "#2E5C54")
    # Grat mit zwei Wanderern
    grat = pfad("M-20 330C80 312 180 300 290 262C330 248 372 250 410 270C460 300 520 318 600 322C700 324 800 300 980 318V420H-20Z", "#5E9A6C")
    o += grat + in_form(grat, pfad("M340 250C390 262 420 310 440 420H640L600 300Z", "#467E58") + linie("M180 340C230 312 300 300 312 266", "#E9D3A0", 8))
    o += h_wanderer(296, 262, 1.15, "#E9553D", "#22366B") + h_wanderer(340, 254, .95, "#F9BC3C", "#1F6A6E")
    # Fels vorn
    fels = pfad("M-20 372C40 344 120 356 180 336C280 318 340 344 450 336C560 328 560 346 620 340C650 300 662 280 706 272C760 262 800 284 824 320C870 332 930 320 980 334V560H-20Z", "#B3A0A6")
    o += fels + in_form(fels, pfad("M620 340C684 360 728 330 756 262L880 300L1000 330V560H760Z", "#8D7A8C") + pfad("M-20 372C40 344 120 356 180 336C280 318 340 344 450 336C560 328 600 346 660 340L660 356C560 346 500 360 420 354C300 350 240 340 180 356C100 376 40 366 -20 392Z", "#D8C6BE") + linie("M40 420l70 -16l30 26l80 6M820 380l-30 40l24 50M880 500l60 -24M20 500l90 12l40 30M668 292l24 -8l30 4", "#8D7A8C", 4.5))
    o += koerner(["#8D7A8C", "#D8C6BE"], 30, 10, 950, 380, 532, 4, (3, 7))
    # Karte unter dem Kompass
    karte = h_P([(190, 372), (690, 352), (790, 512), (150, 540), ], "#FFF0CE")
    o += h_P([(204, 384), (704, 366), (806, 528), (164, 556)], "#3B2B40", 'opacity=".25"') + karte + in_form(karte, h_P([(436, 362), (690, 352), (790, 512), (470, 528)], "#F1DFB4") + ell(690, 440, 70, 40, "#BBD98C") + ell(230, 500, 90, 36, "#BBD98C") + linie("M640 356C600 400 700 420 690 470S740 500 760 540", "#6BBDE9", 11) + linie("M188 420C260 400 250 470 330 500S420 540 440 550", "#D9623A", 5, 'stroke-dasharray="10 10"') + "".join(linie(f"M{a} 340L{a+(a-480)*.3:.0f} 560", "#D9C49B", 2) for a in range(200, 800, 96)))
    # Kompass
    cx, cy = 468, 372
    o += ell(cx+30, cy+66, 214, 108, "#3B2B40", 0, 'opacity=".32"')
    MS, MD, MH = "#D9A23C", "#A87222", "#FFE08A"
    # Ring zum Umhängen
    o += f'<ellipse cx="{cx}" cy="{cy-160}" rx="34" ry="26" fill="none" stroke="{MD}" stroke-width="13"/>' + f'<ellipse cx="{cx-2}" cy="{cy-163}" rx="34" ry="26" fill="none" stroke="{MS}" stroke-width="7"/>' + rect(cx-22, cy-146, 44, 26, MS, 8) + rect(cx+4, cy-146, 18, 26, MD, 6)
    rand = pfad(f"M{cx-200} {cy}V{cy+34}A200 134 0 0 0 {cx+200} {cy+34}V{cy}Z", MD)
    o += rand + in_form(rand, rect(cx-180, cy, 90, 200, MS) + rect(cx-160, cy, 24, 200, MH) + rect(cx+130, cy, 80, 200, "#8A5A18") + linie(f"M{cx-200} {cy+17}A200 134 0 0 0 {cx+200} {cy+17}", "#8A5A18", 4))
    deckel = ell(cx, cy, 200, 134, MS); o += deckel + in_form(deckel, ell(cx+56, cy+50, 200, 120, MD) + ell(cx-10, cy-10, 192, 128, MS))
    o += f'<path d="M{cx-188} {cy+8}A190 126 0 0 1 {cx+20} {cy-126}" fill="none" stroke="{MH}" stroke-width="9" stroke-linecap="round"/>'
    o += ell(cx, cy, 172, 112, MD) + ell(cx, cy+4, 166, 107, "#FFF8E6")
    # Zifferblatt, flach perspektivisch
    z = ell(0, 0, 240, 240, "none", 0, 'stroke="#E5CFA6" stroke-width="5"')
    z = kreis(0, 0, 236, "#FFF8E6") + kreis(0, 0, 232, "none", 'stroke="#E5CFA6" stroke-width="4"')
    for i in range(48):
        t = 2*pi*i/48; a = 212 if i % 6 == 0 else 220
        if i % 12: z += linie(f"M{a*cos(t):.0f} {a*sin(t):.0f}L{232*cos(t):.0f} {232*sin(t):.0f}", "#22366B", 4)
    for w in (45, 135, 225, 315): z += g(pfad("M0 -150L18 -30H0Z", "#C9A55C") + pfad("M0 -150L-18 -30H0Z", "#E8CC85"), 0, 0, 1, w)
    for w in (0, 90, 180, 270): z += g(pfad("M0 -148L30 -30H0Z", "#2F4A8C") + pfad("M0 -148L-30 -30H0Z", "#7C93CC"), 0, 0, 1, w)
    z += kreis(0, 0, 42, "#E8CC85")
    o += f'<g transform="translate({cx} {cy+4}) scale(.69 .445)">{z}</g>'
    o += wort("N", cx, cy-59, 50, ROT) + wort("S", cx, cy+99, 46, NACHT) + wort("O", cx+132, cy+19, 46, NACHT) + wort("W", cx-132, cy+19, 46, NACHT)
    # Nadel: rot nach Norden, leicht über dem Blatt (Schatten)
    py = cy+4
    o += h_P([(cx+10, py-56), (cx+28, py+12), (cx+10, py+72), (cx-6, py+12)], "#22366B", 'opacity=".16"')
    o += h_P([(cx, py-66), (cx-22, py), (cx, py)], "#F4644A") + h_P([(cx, py-66), (cx+22, py), (cx, py)], "#C63E2C") + h_P([(cx, py+62), (cx-22, py), (cx, py)], "#DCE3EA") + h_P([(cx, py+62), (cx+22, py), (cx, py)], "#A9B7C6")
    o += ell(cx, py, 15, 11, MD) + ell(cx-2, py-2, 11, 8, MS) + ell(cx-5, py-4, 4, 2.5, "#FFF8D0")
    # Glas: Glanz
    o += pfad(f"M{cx-128} {cy-40}C{cx-108} {cy-72} {cx-72} {cy-90} {cx-28} {cy-96}C{cx-66} {cy-80} {cx-96} {cy-60} {cx-112} {cy-32}Z", "#FFFFFF", 'opacity=".75"') + linie(f"M{cx+92} {cy+80}Q{cx+128} {cy+62} {cx+144} {cy+38}", "#FFFFFF", 6, 'opacity=".8"')
    # Gämse auf dem Felsen, Alpenblumen
    o += schatten(704, 275, 52, 7, "#3B2B40", .35) + h_gaemse(700, 277, .84)
    for x, y, s in ((196, 350, 1), (222, 362, .8), (172, 366, .7), (820, 366, .9), (90, 500, 1.3), (866, 472, 1.2)):
        o += g(linie("M0 0Q-2 14 2 26", GRUEN_D, 4) + blatt(0, 22, 22, 7, -28) + "".join(pfad("M0 0C-6 -10 -3 -17 0 -19C3 -17 6 -10 0 0Z", "#3F6FE0", f'transform="rotate({a})"') for a in (0, 72, 144, 216, 288)) + kreis(0, 0, 4.5, GELB), x, y, s)
    return o + gras(40, 548, 1.3, "#4F7E58") + gras(930, 546, 1.2, "#4F7E58") + gras(132, 372, .6, "#5E9A6C") + gras(858, 346, .5, "#5E9A6C")

# ================= Deutschland =================
# Außengrenze im Uhrzeigersinn ab Nordfriesland (Länge, Breite)
h_UMRISS = [(8.66,54.91),(9.45,54.83),(9.97,54.78),(10.03,54.68),(9.95,54.47),(10.17,54.34),(10.20,54.42),(10.70,54.31),(11.07,54.37),(11.09,54.20),(10.78,54.06),(10.90,53.96),
 (11.24,53.99),(11.47,53.93),(11.75,54.13),(12.09,54.18),(12.38,54.35),(12.52,54.47),(12.90,54.43),(13.10,54.33),(13.45,54.14),(13.80,54.17),(14.00,54.05),(14.22,53.93),
 (14.27,53.70),(14.27,53.55),(14.42,53.27),(14.36,53.05),(14.14,52.96),(14.14,52.84),(14.40,52.66),(14.60,52.58),(14.55,52.38),(14.71,52.24),(14.69,52.11),(14.76,52.07),
 (14.60,51.82),(14.76,51.66),(14.73,51.52),(15.03,51.28),(14.98,51.10),(14.82,50.87),(14.62,50.92),(14.50,51.04),(14.28,51.04),(14.40,50.91),(14.00,50.81),(13.55,50.70),
 (13.33,50.58),(13.02,50.45),(12.72,50.41),(12.50,50.35),(12.33,50.18),(12.10,50.32),(12.20,50.10),(12.50,49.93),(12.40,49.76),(12.66,49.43),(13.03,49.30),(13.40,49.05),
 (13.84,48.77),(13.73,48.54),(13.47,48.57),(13.34,48.36),(12.90,48.21),(12.76,48.11),(13.00,47.85),(12.91,47.72),(13.09,47.63),(13.04,47.48),(12.78,47.67),(12.44,47.70),
 (12.20,47.61),(11.64,47.59),(11.40,47.45),(11.20,47.39),(10.98,47.40),(10.87,47.54),(10.45,47.56),(10.44,47.38),(10.23,47.27),(10.10,47.37),(9.97,47.51),(9.75,47.58),
 (9.45,47.65),(9.18,47.66),(8.88,47.66),(8.80,47.74),(8.57,47.81),(8.40,47.70),(8.57,47.60),(8.20,47.62),(7.90,47.56),(7.59,47.59),(7.52,47.80),(7.58,48.12),(7.80,48.49),
 (7.96,48.76),(8.23,48.97),(7.94,49.05),(7.45,49.17),(7.06,49.12),(6.74,49.16),(6.56,49.42),(6.37,49.47),(6.51,49.71),(6.14,49.93),(6.14,50.13),(6.40,50.32),(6.20,50.51),
 (6.02,50.76),(6.09,50.91),(5.87,51.05),(6.17,51.17),(6.22,51.37),(5.95,51.76),(6.17,51.84),(6.41,51.83),(6.83,51.97),(7.07,52.24),(7.05,52.40),(6.70,52.48),(6.72,52.63),
 (7.04,52.64),(7.21,53.00),(7.20,53.24),(7.00,53.33),(7.02,53.45),(7.20,53.67),(8.03,53.71),(8.16,53.53),(8.28,53.41),(8.30,53.60),(8.52,53.55),(8.62,53.87),(9.05,53.89),
 (9.30,53.82),(9.45,53.66),(9.10,53.90),(8.85,54.03),(8.83,54.14),(8.98,54.31),(8.62,54.31),(8.64,54.39),(8.95,54.48),(8.67,54.68)]
h_RUEGEN = [(13.12,54.34),(13.16,54.55),(13.38,54.58),(13.26,54.64),(13.43,54.68),(13.44,54.56),(13.66,54.55),(13.67,54.46),(13.58,54.40),(13.74,54.29),(13.60,54.34),(13.40,54.25),(13.25,54.28)]
h_INSELN = [(8.30,54.90,4,15,-10),(8.52,54.71,9,6,0),(8.37,54.65,5,7,30),(11.14,54.47,13,8,-10),(6.75,53.59,9,3,8),(7.20,53.71,7,2.5,4),(7.55,53.75,8,2.5,4),(7.88,53.79,7,2.5,0)]

def h_geo(lon, lat): return 482 + (lon-10.45)*cos(51*pi/180)*65, 268 - (lat-51.1)*60.5
# Küsten der Nachbarn: Festland (von Frankreich über die Niederlande, Jütland und Polen), Inseln, England, Südschweden
h_LAND = [(-3,46),(-3,49.6),(-1.9,49.7),(-1.2,49.35),(0.1,49.5),(1.55,50.2),(1.6,50.9),(2.5,51.05),(3.35,51.37),(4.2,51.38),(3.5,51.55),(4.1,51.98),(4.55,52.45),(4.75,52.95),(5.1,52.95),(5.4,53.15),(5.9,53.4),(6.9,53.45),(7.3,53.2),(8.8,53.5),
 (8.9,54.6),(8.65,54.9),(8.6,55.1),(8.65,55.45),(8.1,55.55),(8.15,56.2),(10.3,56.2),(10.2,56.0),(9.95,55.7),(9.6,55.5),(9.7,55.25),(9.45,55.05),(9.75,54.92),(9.45,54.83),(9.6,54.6),(10.2,54.2),(11,53.8),(12.5,54.1),
 (14.2,53.92),(15.0,54.1),(16.2,54.3),(16.9,54.6),(18.0,54.83),(18.35,54.8),(18.8,54.6),(18.45,54.65),(18.6,54.4),(19.4,54.36),(19.9,54.65),(19.95,54.95),(21.1,55.3),(21.1,56.5),(26,56.5),(26,46)]
h_LAENDER = [
 [(9.75,55.48),(10.4,55.6),(10.8,55.3),(10.75,55.05),(10.2,55.05),(9.9,55.2)],
 [(11.0,55.7),(11.6,55.95),(12.3,56.05),(12.6,55.65),(12.2,55.45),(12.45,55.3),(12.05,54.98),(11.7,55.25),(11.15,55.2)],
 [(11.0,54.8),(11.5,54.95),(11.9,54.93),(12.15,54.6),(11.7,54.65),(11.05,54.68)],
 [(14.7,55.28),(14.72,55.08),(15.15,55.02),(15.1,55.2)],
 [(12.9,56.6),(12.45,56.3),(13.0,55.65),(12.85,55.4),(13.4,55.34),(14.2,55.38),(14.35,55.55),(14.2,55.9),(14.8,56.15),(15.9,56.1),(16.5,56.6)],
 [(-4,56.6),(-4,50.3),(-1.3,50.75),(0.3,50.75),(1.4,51.15),(1.4,51.4),(0.55,51.5),(1.2,51.8),(1.75,52.5),(1.3,52.93),(0.45,52.95),(0.05,52.9),(0.35,53.15),(0.1,53.6),(-0.1,54.1),(-0.6,54.5),(-1.4,54.95),(-1.7,56.6)]]
h_WATT = [(4.82,53.07,4,9,35),(5.05,53.27,9,3,28),(5.35,53.39,10,2.5,10),(5.9,53.46,9,2.5,0),(8.4,55.15,3,8,0),(8.45,55.43,4,6,0)]

def h_umgebung():
    """Nachbarländer flach und blass, Flüsse und Alpen laufen leise weiter"""
    form = "".join(h_zug(p) for p in [h_LAND] + h_LAENDER)
    o = linie(form, "#BFE6FA", 9, 'opacity=".55"') + pfad(form, "#E6E7C9")
    o += "".join(ell(*h_geo(a, b), c, e, "#E6E7C9", w) for a, b, c, e, w in h_WATT)
    z = random.Random(21)
    for lon, lat in ((0.6,49.0),(2.4,49.9),(3.4,48.7),(4.6,49.7),(5.0,48.0),(2.6,47.6),(4.2,47.1),(5.0,50.4),(3.6,50.5),(5.7,52.3),(-0.6,52.4),(15.6,49.6),(14.4,49.4),(16.8,49.9),(16.2,52.9),(17.9,51.9),(19.3,53.2),(16.4,51.0),(19.6,50.3),(15.6,53.4),(18.2,49.3),(20.6,51.5),(1.2,48.1),(17.6,54.1),(9.4,55.6),(21.3,49.4),(20.4,47.3),(16.2,46.8)):
        x, y = h_geo(lon, lat)
        o += "".join(pfad(f"M{x+a-19:.0f} {y+b:.0f}q19 -{h} 38 0Z", "#D2DAB0") for a, b, h in ((-12, 2, 17), (15, 7, 13)))
        o += "".join(h_P([(x+a-4, y+b), (x+a, y+b-12), (x+a+4, y+b)], "#B9CDA0") for a, b in ((z.randint(24, 34), z.randint(-4, 4)), (z.randint(36, 44), z.randint(2, 10))))
    def bach(p, w=4.5):
        k = [h_geo(*q) for q in p]
        return linie("M" + "L".join(f"{x:.0f} {y:.0f}" for x, y in k), "#8CC8EC", w)
    o += bach([(6.3,51.84),(5.85,51.86),(5.3,51.93),(4.75,51.82),(4.45,51.9),(4.05,52.0)], 5) + bach([(13.3,48.55),(13.9,48.35),(14.3,48.3),(14.9,48.18),(15.6,48.4),(16.4,48.22),(17.1,48.13),(17.7,47.75),(18.3,47.75),(18.95,47.8),(19.05,47.4),(18.95,46.8),(18.85,46.0)])
    o += bach([(14.25,50.88),(14.2,50.6),(14.47,50.35),(15.0,50.1),(15.75,50.2)])
    # Alpen: blass über die Südgrenze hinaus, hinten zuerst
    for lon, lat, h_ in ((11.0,47.3,24),(11.8,47.35,22),(9.9,47.25,20),(12.7,47.4,28),(13.6,47.55,24),(14.6,47.6,22),(15.4,47.65,17),(9.0,47.15,22),(13.1,47.15,32),(14.1,47.2,26),(15.0,47.2,19),(8.0,46.95,24),(10.3,46.95,28),(11.5,46.95,32),(12.4,46.9,30),
            (6.6,46.75,22),(7.4,46.7,30),(8.6,46.7,32),(9.6,46.75,28),(13.4,46.75,24),(14.5,46.7,22),(15.6,46.8,17),(10.9,46.65,28),(16.3,47.0,13)):
        x, y = h_geo(lon, lat); w = h_*.85
        o += h_P([(x-w, y), (x, y-h_), (x+w, y)], "#C3CBD6") + h_P([(x, y-h_), (x+w, y), (x+w*.15, y)], "#B0BACB") + h_P([(x, y-h_), (x-w*.36, y-h_*.64), (x-w*.08, y-h_*.7), (x+w*.1, y-h_*.55), (x+w*.36, y-h_*.64)], "#F8FAFC")
    return o

def h_zug(p, zu=True): return "M" + "L".join(f"{x:.1f} {y:.1f}" for x, y in (h_geo(*q) for q in p)) + ("Z" if zu else "")

@bild("deutschland", (208, 0, 540, 540))
def h_deutschland():
    d, v = verlauf([(0, "#4FA3D9", 1), (1, "#2F6FB8", 1)], "schraeg"); o = d + rect(0, 0, B, H, v) + schein(400, 180, 440, "#BDEBFF", .65)
    z = random.Random(8)
    for j, y in enumerate(range(30, 240, 52)):
        for x in range(30 + (j % 2)*60, 950, 120):
            a, b = x + z.randint(-20, 20), y + z.randint(-10, 10); o += linie(f"M{a} {b}q10 -8 20 0q10 8 20 0", "#A9DCF7", 3.5, 'opacity=".55"')
    form = h_zug(h_UMRISS) + h_zug(h_RUEGEN)
    o += h_umgebung()
    # Platte: Schatten, Schnittkante, Oberfläche
    i = neu_id(); o += f'<defs><path id="{i}" d="{form}"/></defs>'
    nutz = lambda f, dx=0, dy=0, e="": f'<use href="#{i}" x="{dx}" y="{dy}" fill="{f}" {e}/>'
    o += nutz("#4E5A2C", 18, 32, 'opacity=".28"')
    o += "".join(nutz("#8A5030" if k > 9 else "#B0723F", 0, k) for k in (20, 17, 14, 11, 8, 5))
    o += "".join(ell(*h_geo(a, b), c, e, "#B0723F", w, 'transform="translate(0 4)"' if not w else "") + ell(*h_geo(a, b), c, e, "#C9E39A", w) for a, b, c, e, w in h_INSELN)
    flaeche = nutz("#B9DC7E")
    def f(lon, lat, a, b, farbe, w=0): x, y = h_geo(lon, lat); return ell(x, y, a, b, farbe, w)
    innen = f(9.5, 53.2, 130, 56, "#CBE690") + f(12.8, 52.6, 90, 66, "#C6E189") + f(11.4, 51.0, 150, 36, "#9CCB6B", -6) + f(8.0, 50.2, 76, 52, "#92C466") + f(9.6, 49.3, 80, 46, "#A6D074") + f(11.8, 48.6, 100, 34, "#C8DF84") + f(12.9, 49.1, 42, 26, "#7FB45C", 36) + f(8.1, 48.1, 22, 48, "#6FA855", 14) + f(10.6, 47.6, 150, 26, "#86B564")
    z = random.Random(3)
    for lon, lat, n, rx, ry in ((7.6, 52.0, 5, .5, .3), (8.4, 53.0, 4, .5, .2), (12.3, 53.5, 6, .7, .25), (13.4, 52.0, 5, .5, .3), (10.2, 52.8, 4, .4, .2), (11.0, 48.3, 4, .5, .15), (9.2, 48.5, 4, .4, .2)):
        for _ in range(n):
            x, y = h_geo(lon + z.uniform(-rx, rx), lat + z.uniform(-ry, ry)); innen += ell(x, y, 8, 4, "#A7CF6E", 0)
    flaeche += in_form(nutz("#000"), innen)
    d, v = verlauf([(0, "#FFFFFF", .16), (.5, "#FFFFFF", 0), (1, "#1D5B4B", .2)], "schraeg"); flaeche += d + in_form(nutz("#000"), rect(250, 0, 470, 540, v))
    o += flaeche + nutz("none", 0, 0, 'stroke="#F3FBD2" stroke-width="3" stroke-linejoin="round"')
    def fluss(p, w):
        k = [h_geo(*q) for q in p]; s = f"M{k[0][0]:.0f} {k[0][1]:.0f}"
        for i in range(len(k)-1):
            a, b, c, e = k[max(0, i-1)], k[i], k[i+1], k[min(len(k)-1, i+2)]
            s += f"C{b[0]+(c[0]-a[0])/6:.0f} {b[1]+(c[1]-a[1])/6:.0f} {c[0]-(e[0]-b[0])/6:.0f} {c[1]-(e[1]-b[1])/6:.0f} {c[0]:.0f} {c[1]:.0f}"
        return linie(s, "#3D94DD", w) + linie(s, "#9AD4F7", w*.3)
    # Bodensee, Rhein, Elbe, Donau
    o += ell(*h_geo(9.36, 47.64), 17, 5.5, "#3D94DD", 22)
    o += fluss([(7.6,47.59),(7.57,48.0),(7.82,48.5),(8.2,48.96),(8.44,49.4),(8.28,50.0),(7.9,49.97),(7.6,50.36),(7.1,50.73),(6.96,50.94),(6.75,51.25),(6.7,51.48),(6.17,51.84)], 7)
    o += fluss([(14.2,50.9),(13.74,51.05),(13.0,51.55),(12.65,51.86),(12.24,51.85),(11.75,51.98),(11.64,52.13),(12.0,52.5),(11.85,52.95),(11.1,53.18),(10.55,53.37),(9.98,53.54),(9.55,53.62),(9.15,53.86),(8.6,53.97)], 7)
    o += fluss([(8.3,48.0),(8.6,47.96),(9.2,48.09),(9.99,48.4),(10.78,48.71),(11.43,48.75),(12.1,49.02),(12.6,48.87),(12.97,48.83),(13.45,48.57)], 6)
    # Berge: Mittelgebirge als runde Kuppen, Alpen mit Schnee
    def kuppe(lon, lat, s=1, a="#5E9B52", b="#47803F"):
        x, y = h_geo(lon, lat); return g(ell(6, 2, 20, 4, "#2E5C2A", 0, 'opacity=".25"') + pfad("M-18 2C-10 -16 6 -20 18 2Z", a) + pfad("M1 -13C10 -12 14 -6 18 2H4C8 -4 6 -10 1 -13Z", b), x, y, s)
    o += "".join(kuppe(*q) for q in ((10.45,51.80,1.25),(10.85,51.72,.9),(6.6,50.35,.9),(7.0,50.15,.75),(8.15,50.75,.8),(9.95,50.5,.9),(10.6,50.68,1),(11.05,50.58,.85),(13.0,50.62,.9),(13.5,50.78,.75),
        (12.75,49.22,.9),(13.2,49.0,1),(8.05,48.55,.9),(8.15,48.2,1.05),(8.05,47.85,1),(9.4,48.42,.7),(9.9,48.58,.7),(7.3,49.7,.8)))
    for lon, lat, h_, a, b in ((10.28,47.62,22,"#8796B8","#63719A"), (10.66,47.66,18,"#98A6C6","#7281A8"), (11.66,47.72,23,"#98A6C6","#7281A8"), (12.02,47.75,27,"#8796B8","#63719A"), (12.4,47.78,20,"#98A6C6","#7281A8"),
            (10.45,47.46,27,"#8796B8","#63719A"), (11.36,47.56,29,"#8796B8","#63719A"), (12.88,47.66,38,"#8796B8","#63719A"), (10.98,47.46,46,"#7F8FB4","#59678F")):
        x, y = h_geo(lon, lat); w = h_*.56
        o += h_P([(x-w, y+3), (x-w*.45, y-h_*.45), (x, y-h_), (x+w*.5, y-h_*.4), (x+w, y+3), (x, y+6)], a) + h_P([(x, y-h_), (x+w*.5, y-h_*.4), (x+w, y+3), (x, y+6), (x+w*.12, y-h_*.45)], b)
        o += h_P([(x, y-h_), (x-w*.42, y-h_*.56), (x-w*.12, y-h_*.62), (x+w*.04, y-h_*.46), (x+w*.2, y-h_*.64), (x+w*.44, y-h_*.52)], "#FFFFFF") + h_P([(x, y-h_), (x+w*.44, y-h_*.52), (x+w*.2, y-h_*.64), (x+w*.04, y-h_*.46)], "#D5E2F6")
    # Wäldchen
    for lon, lat in ((9.6,50.0),(9.35,50.15),(8.0,51.2),(8.35,51.1),(10.1,52.95),(12.5,53.25),(13.6,52.85),(11.6,49.5),(7.75,49.35),(11.3,50.0),(9.1,51.5),(14.0,51.75)):
        x, y = h_geo(lon, lat); o += "".join(g(h_P([(-6, 0), (0, -17), (6, 0)], "#3F8A55") + h_P([(0, -17), (6, 0), (0, 0)], "#2C6B42"), x+a, y+b, 1) for a, b in ((-6, 2), (6, 0), (0, 8)))
    # Brandenburger Tor (Berlin): sechs Säulen, fünf Durchfahrten, Quadriga
    x, y = h_geo(13.3, 52.5)
    tor = ell(10, 2, 32, 5, "#2E5C2A", 0, 'opacity=".3"') + rect(-29, -4, 58, 6, "#D9B980") + "".join(rect(-28 + i*10.4, -30, 4.5, 27, "#FFF3DC") + rect(-25.5 + i*10.4, -30, 2, 27, "#D9B980") for i in range(6))
    tor += rect(-31, -38, 62, 9, "#FFF3DC", 1) + rect(-31, -32, 62, 3, "#D9B980") + rect(-14, -45, 28, 7, "#F4E2C0") + "".join(linie(f"M{a} -46v-8m0 2l4 -5", "#2F7F6A", 3) for a in (-8, -3, 2, 7)) + linie("M0 -52v-11", "#2F7F6A", 3) + kreis(0, -65, 3, "#2F7F6A")
    o += g(tor, x, y+8, 1.2)
    # Kölner Dom: zwei Türme
    x, y = h_geo(6.96, 50.94)
    turm = lambda a: rect(a-7, -36, 14, 36, "#7C7890") + rect(a+1, -36, 6, 36, "#5B5775") + h_P([(a-9, -35), (a, -76), (a+9, -35)], "#7C7890") + h_P([(a, -76), (a+9, -35), (a, -35)], "#5B5775") + linie(f"M{a} -75v-6m-3 2h6", "#5B5775", 2) + rect(a-3, -30, 3, 13, "#3B3550", 1.5)
    o += g(ell(12, 2, 30, 5, "#2E5C2A", 0, 'opacity=".3"') + rect(12, -26, 26, 26, "#8E8AA2") + h_P([(10, -25), (16, -38), (38, -38), (40, -25)], "#5F8F86") + turm(-8) + turm(8) + pfad("M-4 0V-10Q0 -16 4 -10V0Z", "#3B3550"), x-13, y+12, 1.1)
    # Schloss Neuschwanstein-artig im Allgäu
    x, y = h_geo(10.7, 47.9)
    def t(a, b, h_, w=8): return rect(a-w/2, -h_-b, w, h_, "#FFF8EC") + rect(a, -h_-b, w/2, h_, "#D9D2C6") + h_P([(a-w/2-2, -h_-b), (a, -h_-b-17), (a+w/2+2, -h_-b)], "#3B5FB8")
    o += g(ell(4, 2, 30, 6, "#2E5C2A", 0, 'opacity=".35"') + pfad("M-30 2C-20 -12 18 -14 30 2Z", "#4E8F48") + rect(-18, -26, 34, 20, "#FFF8EC") + h_P([(-20, -26), (-10, -36), (12, -36), (18, -26)], "#3B5FB8") + t(-20, 6, 32) + t(2, 14, 36, 7) + t(18, 6, 26, 9) + "".join(rect(a, -19, 4, 7, "#8A7F9C", 2) for a in (-13, -4, 5)), x, y, 1)
    # Leuchtturm an der Ostseeküste
    x, y = h_geo(12.15, 54.05)
    o += g(ell(5, 2, 13, 4, "#2E5C2A", 0, 'opacity=".3"') + h_P([(-9, 0), (-5, -38), (5, -38), (9, 0)], "#FFF8EC") + h_P([(-8, -9), (-7, -18), (7, -18), (8, -9)], ROT) + h_P([(-6.3, -27), (-5.5, -35), (5.5, -35), (6.3, -27)], ROT) + rect(-7, -41, 14, 4, NACHT) + rect(-4, -49, 8, 9, GELB_H) + h_P([(-7, -48), (0, -56), (7, -48)], ROT_D) + schein(0, -45, 24, "#FFF3A0", .9), x, y+4, 1.05)
    # Schiff in der Nordsee mit Kielwasser
    x, y = 302, 56
    schiff = linie("M-76 14q12 -8 24 0t24 0M54 12q12 -8 24 0", "#D9F4FF", 4) + pfad("M-48 -6H52L36 16H-36Z", "#FFF8EC") + pfad("M-44 2H47L36 16H-36Z", ROT) + rect(-28, -24, 46, 18, "#FFFFFF", 3) + rect(4, -24, 14, 18, "#D5E2EE") + "".join(kreis(a, -15, 3.5, "#3B5FB8") for a in (-20, -9, 2)) + rect(-14, -40, 13, 17, GELB, 2) + rect(-14, -40, 13, 5, NACHT) + kreis(-3, -50, 6, "#FFFFFF", 'opacity=".85"') + kreis(8, -58, 8, "#FFFFFF", 'opacity=".65"')
    o += g(schiff, x, y, .9)
    # Zweiter Blick: Seehund auf der Sandbank, Möwen, Kompassrose
    sh = ell(0, 10, 46, 9, "#F4E2C0") + pfad("M-30 6C-20 -10 2 -6 12 -10C14 -24 30 -26 34 -16C38 -6 30 8 14 10H-22L-38 14L-34 6L-42 0Z", "#9AA3B5") + pfad("M-30 6C-8 10 14 6 30 -2C28 6 22 10 14 10H-22Z", "#7C869B") + kreis(24, -16, 2.5, "#1C1E2A") + ell(33, -11, 4, 3, "#3A3F55") + linie("M31 -8l10 1M31 -7l8 5", "#E9EDF0", 1.4) + pfad("M4 8L14 16L20 8Z", "#7C869B")
    o += g(sh, 262, 122, .82)
    o += "".join(linie(f"M{x} {y}q9 -9 17 0q8 -9 17 0", "#FFFFFF", 4) for x, y in ((660, 34), (702, 56), (356, 96)))
    r = kreis(0, 0, 40, "#FFF3DC") + kreis(0, 0, 33, "none", f'stroke="{NACHT}" stroke-width="2.5"')
    for w, c in ((0, (ROT, ROT_D)), (90, (NACHT, NACHT_D)), (180, (NACHT, NACHT_D)), (270, (NACHT, NACHT_D))): r += g(pfad("M0 -37L9 -8L0 0Z", c[1]) + pfad("M0 -37L-9 -8L0 0Z", c[0]), 0, 0, 1, w)
    o += schatten(276, 470, 42, 30, "#0E2F66", .25) + g(r + kreis(0, 0, 5, GELB), 270, 462) + wort("N", 270, 414, 30, NACHT)
    return o


# ---------- Bundesländer und Geschichte (Helfer mit i_) ----------

# ---------- Helfer ----------
def i_himmel(farben):
    d, v = verlauf(farben); return d + rect(0, 0, B, H, v)
def i_poly(p, f, e=""): return pfad("M" + "L".join(f"{r_(float(a))} {r_(float(b))}" for a, b in p) + "Z", f, e)
def i_fachwerk(x, y, b, h, putz, schatt, balk="#6B3A22", stock=2, felder=3):
    """Fachwerkwand, linke obere Ecke (x, y)"""
    o = rect(x, y, b, h, putz) + rect(x+b*.66, y, b*.34, h, schatt)
    sh, fb = h/stock, b/felder
    for s in range(stock):
        yy = y + s*sh
        o += rect(x, yy, b, 5, balk)
        for k in range(felder):
            xx = x + k*fb
            if (k+s) % 2 == 0: o += linie(f"M{xx+3:.0f} {yy+sh:.0f}L{xx+fb-3:.0f} {yy+5:.0f}", balk, 3.5)
            else:
                o += rect(xx+fb*.24, yy+sh*.24, fb*.52, sh*.52, "#FFF3DC") + rect(xx+fb*.29, yy+sh*.29, fb*.42, sh*.42, "#3B5578") + rect(xx+fb*.48, yy+sh*.29, 2.5, sh*.42, "#FFF3DC")
    o += "".join(rect(x + k*fb - (4 if k == felder else 0), y, 4, h, balk) for k in range(felder+1)) + rect(x, y+h-5, b, 5, balk)
    return o
def i_pferd(f="#8A5030", f2="#5F3522", maehne="#2E2730"):
    """Zugpferd von der Seite, schaut nach rechts, Hufe bei y=0, etwa 150 breit"""
    bein = lambda d, c: linie(d, c, 11)
    o = bein("M-30 -52L-38 -28L-34 -6", f2) + bein("M36 -54L46 -30L42 -6", f2) + "".join(rect(x, -9, 14, 9, "#2E2730", 3) for x in (-42, 34))
    o += pfad("M-50 -82C-72 -80 -76 -50 -70 -24C-62 -34 -58 -52 -44 -68Z", maehne)
    k = pfad("M-52 -76C-48 -96 -14 -92 6 -88C24 -86 30 -98 42 -116L58 -130L76 -112C66 -100 60 -82 56 -64C50 -46 30 -44 10 -44C-12 -40 -40 -40 -50 -54C-54 -60 -54 -68 -52 -76Z", f)
    o += k + in_form(k, pfad("M-60 -58C-20 -44 30 -52 70 -100V0H-60Z", f2))
    o += bein("M-42 -56L-48 -30L-50 -6", f) + bein("M46 -58L52 -32L56 -6", f) + "".join(rect(x, -9, 14, 9, "#2E2730", 3) for x in (-57, 50))
    o += pfad("M54 -132C58 -146 72 -146 80 -134L98 -106C100 -96 90 -92 84 -96L62 -112C54 -116 50 -124 54 -132Z", f) + pfad("M88 -108L98 -106C100 -96 90 -92 84 -96Z", "#4A2C1C")
    o += pfad("M58 -138L58 -158L70 -141Z", f) + pfad("M66 -141L72 -156L77 -138Z", f2) + kreis(72, -127, 3.5, "#1C1210") + kreis(73, -128, 1.2, "#FFFFFF")
    o += pfad("M58 -142C40 -134 26 -106 8 -90C22 -92 30 -96 38 -106C46 -118 52 -128 64 -132L68 -142Z", maehne)
    o += linie("M42 -110C52 -90 52 -70 44 -50", "#3A2418", 8) + linie("M68 -138L84 -102M62 -118L86 -106", "#3A2418", 3) + linie("M46 -76L-52 -62", "#3A2418", 4)
    return o
def i_rad(x, y, r, f="#6B3A22", n=10):
    return f'<circle cx="{r_(x)}" cy="{r_(y)}" r="{r_(r-4)}" fill="none" stroke="{f}" stroke-width="8"/>' + "".join(linie(f"M{x:.0f} {y:.0f}l{(r-6)*cos(2*pi*i/n):.0f} {(r-6)*sin(2*pi*i/n):.0f}", f, 4) for i in range(n)) + kreis(x, y, r*.2, "#3A2418")
def i_karren():
    """Pferdewagen mit Fässern, Pferd rechts, Boden bei y=0"""
    o = linie("M-60 -52L50 -62", "#5F3522", 6)
    o += "".join((k := pfad(f"M{x} -102C{x+2} -110 {x+34} -110 {x+36} -102C{x+44} -86 {x+44} -74 {x+36} -58H{x}C{x-8} -74 {x-8} -86 {x} -102Z", "#C28449")) + in_form(k, rect(x+22, -115, 30, 60, "#A5672F")) + rect(x-5, -94, 46, 4, "#5F6670") + rect(x-5, -72, 46, 4, "#5F6670") for x in (-132, -90))
    w = pfad("M-150 -70H-40L-48 -40H-142Z", "#A5672F") + rect(-154, -74, 118, 10, "#C28449", 3) + linie("M-140 -55H-48", "#6B3A22", 3)
    return o + w + i_rad(-102, -30, 31) + g(i_pferd(), 26, 0, .92)

def i_kurz(d, p=2):
    """Pfaddaten relativ und auf halbe Einheiten gerundet schreiben (spart Platz)"""
    tok = re.findall(r"[A-Za-z]|-?(?:\d*\.\d+|\d+)(?:e-?\d+)?", d)
    anz = dict(m=2, l=2, h=1, v=1, c=6, s=4, q=4, t=2, a=7, z=0)
    rnd = lambda v: round(v*p)/p
    def z(v):
        t = f"{v:.2f}".rstrip("0").rstrip(".")
        if t.startswith("0."): t = t[1:]
        elif t.startswith("-0."): t = "-" + t[2:]
        return "0" if t in ("-0", "") else t
    x = y = sx = sy = ex = ey = 0; i = 0; cmd = None; aus = ""; letzt = None
    while i < len(tok):
        if tok[i].isalpha(): cmd = tok[i]; i += 1
        k = cmd.lower(); n = anz[k]; a = [float(v) for v in tok[i:i+n]]; i += n; rel = cmd.islower()
        if k == "z": aus += "z"; letzt = "z"; x, y = sx, sy; ex, ey = rnd(sx), rnd(sy); continue
        bx, by = (x, y) if rel else (0, 0)
        if k == "h": ziel = [bx + a[0]]; x = ziel[0]; q = rnd(x); werte = [q-ex]; ex = q
        elif k == "v": y = by + a[0]; q = rnd(y); werte = [q-ey]; ey = q
        elif k == "a":
            x, y = bx + a[5], by + a[6]; qx, qy = rnd(x), rnd(y); werte = [rnd(a[0]), rnd(a[1]), a[2], a[3], a[4], qx-ex, qy-ey]; ex, ey = qx, qy
        else:
            werte = []
            for j in range(0, n, 2):
                px, py = bx + a[j], by + a[j+1]; werte += [rnd(px)-ex, rnd(py)-ey]
            x, y = px, py; ex, ey = rnd(x), rnd(y)
        c = k
        if c != letzt or c == "m": aus += c
        for v in werte:
            t = z(v)
            if aus and (aus[-1].isdigit() or aus[-1] == ".") and not t.startswith("-"): aus += " "
            aus += t
        letzt = c
        if k == "m": sx, sy = x, y; cmd = "l" if rel else "L"; letzt = "l"
    return aus

def i_rahmen(d):
    """grober Hüllkasten eines (relativ geschriebenen) Pfads"""
    tok = re.findall(r"[A-Za-z]|-?(?:\d*\.\d+|\d+)", d); anz = dict(m=2, l=2, h=1, v=1, c=6, s=4, q=4, t=2, a=7, z=0)
    x = y = sx = sy = 0; i = 0; k = "m"; xs = []; ys = []
    while i < len(tok):
        if tok[i].isalpha(): k = tok[i].lower(); i += 1
        n = anz[k]; a = [float(v) for v in tok[i:i+n]]; i += n
        if k == "z": x, y = sx, sy; continue
        if k == "h": x += a[0]
        elif k == "v": y += a[0]
        elif k == "a":
            for px, py in ((x, y), (x+a[5], y+a[6])): xs += [px-a[0], px+a[0]]; ys += [py-a[1], py+a[1]]
            x += a[5]; y += a[6]
        else:
            for j in range(0, n, 2): xs.append(x+a[j]); ys.append(y+a[j+1])
            x += a[n-2]; y += a[n-1]
        xs.append(x); ys.append(y)
        if k == "m": sx, sy = x, y; k = "l"
    return (min(xs), min(ys), max(xs), max(ys))

def i_dicht(svg):
    """gleiche Formen zu einem Pfad zusammenfassen, ohne die Überdeckung zu ändern (hält die Datei unter 60 KB)"""
    svg = svg.replace(' stroke-linecap="round" stroke-linejoin="round"', "").replace(" />", "/>")
    aus = []; lauf = []   # lauf = [Attribute, Pfaddaten, Kästen, frei überlappbar]
    def leer():
        for a, d, _, _ in lauf: aus.append(f'<path d="{d}" {a}/>')
        lauf.clear()
    trifft = lambda a, b: a[0] < b[2] and b[0] < a[2] and a[1] < b[3] and b[1] < a[3]
    z = lambda v: f"{round(v, 1):g}"
    for t in re.split(r"(<[^>]+>)", svg):
        if not t: continue
        m = re.fullmatch(r"<(rect|circle|ellipse|path) ([^>]*?)\s*/>", t); neu = None
        if m and not re.search(r"transform|url\(|id=|class=", m[2]):
            a = dict(re.findall(r'([\w-]+)="([^"]*)"', m[2])); n = lambda k: float(a.pop(k, 0))
            rund = m[1] != "path"
            if m[1] == "rect":
                x, y, w, h, q = n("x"), n("y"), n("width"), n("height"), n("rx"); q = min(q, w/2, h/2)
                if q <= 4: d = f"M{z(x)} {z(y)}h{z(w)}v{z(h)}h{z(-w)}z"
                else: d = f"M{z(x+q)} {z(y)}h{z(w-2*q)}a{z(q)} {z(q)} 0 0 1 {z(q)} {z(q)}v{z(h-2*q)}a{z(q)} {z(q)} 0 0 1 {z(-q)} {z(q)}h{z(2*q-w)}a{z(q)} {z(q)} 0 0 1 {z(-q)} {z(-q)}v{z(2*q-h)}a{z(q)} {z(q)} 0 0 1 {z(q)} {z(-q)}z"
            elif rund:
                x, y = n("cx"), n("cy"); rx = n("r") if m[1] == "circle" else n("rx"); ry = rx if m[1] == "circle" else n("ry")
                d = f"M{z(x-rx)} {z(y)}a{z(rx)} {z(ry)} 0 1 1 {z(2*rx)} 0a{z(rx)} {z(ry)} 0 1 1 {z(-2*rx)} 0z"
            else: d = a.pop("d")
            attr = " ".join(f'{k}="{v}"' for k, v in a.items())
            d = i_kurz(d); box = i_rahmen(d); w = float(a.get("stroke-width", 0))/2; box = (box[0]-w, box[1]-w, box[2]+w, box[3]+w)
            durch = "opacity" in attr
            frei = not durch and (rund or a.get("fill") == "none")
            neu = (attr, d, box, frei)
        if neu:
            attr, d, box, frei = neu
            for g_ in reversed(lauf):
                hit = any(trifft(box, k) for k in g_[2])
                if g_[0] == attr and (not hit or (frei and g_[3])):
                    g_[1] += "M" + d[1:] if False else i_anfang(d); g_[2].append(box); g_[3] = g_[3] and frei; break
                if hit: lauf.append([attr, d, [box], frei]); break
            else: lauf.append([attr, d, [box], frei])
        elif t.strip(): leer(); aus.append(t)
    leer()
    aus = "".join(aus)
    aus = re.sub(r"a([\d.]+) ([\d.]+) 0 ([01]) ([01]) ?", r"a\1 \2 0 \3\4", aus)
    return '<g stroke-linecap="round" stroke-linejoin="round">' + aus + "</g>"
def i_anfang(d):
    """Teilpfad zum Anhängen: führendes m absolut machen (M), folgende Linien bleiben relativ"""
    m = re.match(r"m(-?(?:\d*\.\d+|\d+)) ?(-?(?:\d*\.\d+|\d+))", d); rest = d[m.end():].lstrip()
    if rest and (rest[0].isdigit() or rest[0] in "-."): rest = "l" + rest
    return f"M{m[1]} {m[2]}" + rest
def i_klein(f): return lambda: i_dicht(f())
def i_sepia():
    """(defs, Filterbezug): färbt eine Gruppe wie ein altes Foto"""
    i = neu_id(); t = ((48, 32, 24), (112, 82, 56), (184, 148, 105), (250, 232, 196))
    kan = "".join(f'<feFunc{k} type="table" tableValues="{" ".join(f"{c[n]/255:.3f}" for c in t)}"/>' for n, k in enumerate("RGB"))
    return f'<filter id="{i}" color-interpolation-filters="sRGB" x="0" y="0" width="960" height="540" filterUnits="userSpaceOnUse"><feColorMatrix type="matrix" values="{".3 .59 .11 0 0 "*3}0 0 0 1 0"/><feComponentTransfer>{kan}</feComponentTransfer></filter>', f"url(#{i})"

# ---------- Hessen ----------
@bild("bundesland-he", (205, 0, 540, 540))
@i_klein
def i_hessen():
    o = i_himmel([(0, "#3F2E6E", 1), (.38, "#7C4A8C", 1), (.62, "#E9755A", 1), (.8, "#FFC06A", 1)])
    o += sterne(18, 120, 4) + schein(700, 300, 330, "#FFD37A", .9) + kreis(744, 268, 44, "#FFE3A3")
    for x, y, s in ((150, 96, .8), (800, 120, 1), (640, 66, .5)): o += g(pfad("M-90 8C-60 -6 -40 -4 -24 -6C-10 -22 26 -22 38 -6C60 -8 84 0 100 8Z", "#F29A86", 'opacity=".75"'), x, y, s)
    # Taunus mit Fernmeldeturm auf dem Feldberg
    o += pfad("M-10 330C80 300 130 250 210 246C280 250 320 300 390 296C470 280 560 268 640 300C720 330 780 262 860 270C910 276 940 292 970 300V420H-10Z", "#8A548E")
    o += rect(206, 222, 8, 28, "#6D4279") + rect(202, 226, 16, 7, "#6D4279") + rect(209, 204, 2.5, 20, "#6D4279") + kreis(210, 204, 3, "#FF8A6A")
    o += pfad("M-10 356C100 320 190 340 280 344C420 336 560 316 700 344C790 356 880 320 970 332V420H-10Z", "#6B4380")
    fenster = lambda x, y, b, h, dx=11, dy=14, saat=1: "".join(rect(a, c, 5, 7, "#FFD98A") for z in [random.Random(saat)] for c in range(y, y+h, dy) for a in range(x, x+b, dx) if z.random() < .34)
    # ferne Häuser
    for x, y, b, f in ((250, 300, 36, "#57417F"), (392, 262, 40, "#57417F"), (540, 250, 38, "#57417F"), (668, 292, 40, "#57417F"), (712, 316, 50, "#4C3874"), (210, 326, 44, "#4C3874")):
        o += rect(x, y, b, 390-y, f) + fenster(x+5, y+8, b-10, 70, saat=x)
    # Messeturm: rotbrauner Granit, Zylinder, Pyramidenspitze
    o += rect(296, 190, 70, 200, "#B4564E") + rect(342, 190, 24, 200, "#8C3D45") + "".join(rect(x, 196, 5, 190, "#5A2E4A") for x in (304, 316, 328, 348, 358))
    o += rect(302, 160, 58, 32, "#C2655A") + rect(340, 160, 20, 32, "#96454A") + rect(310, 118, 42, 44, "#A9C0E0", 6) + rect(336, 118, 16, 44, "#7C93BE", 4) + "".join(rect(310, y, 42, 3, "#5B6E9E") for y in (128, 140, 152))
    o += i_poly(((306, 120), (331, 66), (356, 120)), "#F2D6C2") + i_poly(((331, 66), (356, 120), (331, 120)), "#B98E96") + linie("M318 96H345", "#8C5E74", 2) + rect(302, 186, 58, 6, "#E08A72")
    o += fenster(300, 200, 60, 170, 12, 15, 5)
    # Commerzbank-Turm: runde Dreiecksform, Himmelsgärten, gestufte Krone, rot-weiße Antenne
    o += rect(479, 14, 5, 90, "#EDE6EE") + "".join(rect(479, y, 5, 13, ROT) for y in (14, 40, 66))  + kreis(481.5, 13, 4, "#FF8A6A")
    t = pfad("M440 390V128C440 112 448 104 464 100V88L496 80V96C514 100 524 112 524 130V390Z", "#E8DFE6")
    o += t + in_form(t, rect(492, 60, 50, 340, "#B5A3C4") + rect(440, 60, 10, 340, "#FFF6F0")) + rect(470, 84, 20, 12, "#D8CDDB")
    o += "".join(rect(452, y, 36, 3, "#8D7BAA") for y in range(116, 384, 9)) + "".join(rect(500, y, 20, 3, "#776594") for y in range(116, 384, 9))
    for y, x, b in ((138, 452, 36), (232, 496, 28), (312, 452, 36)):
        o += rect(x, y, b, 34, "#3B2B63", 3) + "".join(kreis(x+6+k*9, y+28, 5.5, "#3E8A6A") for k in range(int(b/9))) + rect(x, y+31, b, 4, "#FFD98A")
    o += rect(488, 110, 6, 280, "#D2C3DA")
    # Main Tower: Quadrat + Glaszylinder mit Antenne
    o += rect(606, 180, 46, 210, "#7B86B8") + rect(636, 180, 16, 210, "#5E689C") + "".join(rect(606, y, 46, 3, "#45508A") for y in range(192, 386, 11))
    z = pfad("M564 148C564 138 618 138 618 148V390H564Z", "#8FD0E0"); o += z + in_form(z, rect(599, 130, 30, 270, "#4F8FB0") + rect(572, 130, 8, 270, "#D4F4F8") + "".join(rect(564, y, 56, 3, "#3F7598") for y in range(160, 386, 11)))
    o += ell(591, 147, 27, 7, "#C9E8EE") + rect(570, 136, 42, 6, "#4A4A78") + rect(588, 66, 5, 72, "#EDE6EE") + "".join(rect(588, y, 5, 11, ROT) for y in (66, 90, 114)) + kreis(590.500, 65, 3.5, "#FF8A6A")
    o += fenster(566, 160, 46, 220, 11, 22, 8) + fenster(610, 196, 36, 180, 11, 22, 9)
    # Domturm (roter Sandstein) und Ufer
    o += rect(690, 286, 30, 100, "#A2473F") + rect(708, 286, 12, 100, "#7D3238") + i_poly(((688, 288), (692, 268), (700, 264), (705, 240), (710, 264), (718, 268), (722, 288)), "#8E3B3C") + linie("M705 240V228", "#7D3238", 3) + "".join(rect(x, 300, 6, 18, "#4A2040", 3) for x in (695, 709))
    z = random.Random(3)
    x = -10
    while x < 970:
        b = z.randint(34, 62); h = z.randint(24, 44); f = z.choice(("#E8C3A8", "#D99A86", "#C9AFC4", "#EFD3A8"))
        o += rect(x, 392-h, b, h, f) + i_poly(((x-3, 392-h), (x+b/2, 372-h), (x+b+3, 392-h)), z.choice(("#8E3B48", "#5A3558", "#A24C46"))) + fenster(x+7, 398-h, b-14, h-14, 13, 14, x+77); x += b+2
    o += "".join(laubbaum(x, 396, .2, "#3E6E62", "#2C514E", "#5C8E76") for x in (20, 120, 260, 420, 540, 660, 780, 900))
    # Main mit Spiegelungen
    d, v = verlauf([(0, "#E58468", 1), (.3, "#8A558C", 1), (1, "#3B2B63", 1)]); o += d + rect(0, 392, B, 148, v) + rect(0, 390, B, 8, "#5A3558")
    z = random.Random(11)
    for x, b, f in ((331, 60, "#C8665C"), (481, 80, "#F2E6EE"), (591, 54, "#9FE0EC"), (634, 36, "#8E98CC"), (742, 90, "#FFE3A3")):
        for k in range(12):
            w = z.randint(int(b*.35), b); o += rect(x - w/2 + z.randint(-10, 10), 402 + k*11, w, 3.5, f, 2, f'opacity="{.6 - k*.035:.2f}"')
    # Eiserner Steg: zwei Pfeiler, Obergurt steigt zu den Pylonen, hängt in der Mitte durch
    S, S2, SH = "#4E7F82", "#2F565E", "#86B5B0"
    xs = [(-10 + 20*i) for i in range(50)]
    def oben(x):
        for (a, ya), (b, yb), k in (((-10, 390), (330, 318), 1.6), ((630, 318), (970, 390), 1/1.6)):
            if a <= x <= b: t = (x-a)/(b-a); return ya + (yb-ya)*(t**k if k > 1 else 1-(1-t)**(1/k))
        t = (x-480)/150; return 384 - 66*t*t
    punkte = [(x, oben(x)) for x in range(-10, 971, 20)]
    o += "".join(linie(f"M{x} {oben(x):.0f}V404", S, 3.5) + linie(f"M{x} {oben(x):.0f}L{x+20} 404" if x < 330 or 480 <= x < 630 else f"M{x} 404L{x+20} {oben(x+20):.0f}", S, 2.5) for x in range(-10, 970, 20))
    o += linie("M" + "L".join(f"{x} {y:.0f}" for x, y in punkte), S, 9) + linie("M" + "L".join(f"{x} {y-3:.0f}" for x, y in punkte), SH, 2.5)
    for x in (330, 630):
        o += rect(x-30, 418, 60, 46, "#C98A72", 3) + rect(x+4, 418, 26, 46, "#9C5F62") + rect(x-36, 412, 72, 9, "#E8B496", 3) + rect(x-36, 458, 72, 9, "#8E5058", 3) + "".join(linie(f"M{x-30} {y}H{x+30}", "#8E5058", 1.5) for y in (431, 444)) 
        o += rect(x-16, 312, 9, 102, S) + rect(x+7, 312, 9, 102, S2) + linie(f"M{x-12} 340L{x+12} 376M{x+12} 340L{x-12} 376", S2, 3) + rect(x-20, 306, 40, 10, SH, 4) + kreis(x, 298, 6, GELB)
    o += rect(-10, 402, 980, 14, S2) + rect(-10, 402, 980, 5, SH) + "".join(linie(f"M{x} 402V392", S2, 2) for x in range(0, 960, 12)) + linie("M-10 392H970", S2, 3)
    for x, f in ((250, ROT), (424, GELB), (444, "#8FD3AE"), (556, CREME)): o += kreis(x, 381, 4.5, "#3B2B63") + rect(x-4, 386, 8, 16, f, 4)
    # Fachwerkhaus vorn links
    o += i_fachwerk(92, 376, 206, 170, "#FFF0D4", "#E5C9B0", stock=2, felder=4)
    dach = i_poly(((74, 384), (130, 294), (262, 294), (316, 384)), "#A23C3A"); o += dach + in_form(dach, "".join(linie(f"M70 {y}H320", "#7E2C36", 3) for y in range(308, 384, 13)) + rect(226, 280, 100, 110, "#3B1B40", 0, 'opacity=".22"'))
    o += rect(232, 270, 22, 38, "#B45A48") + rect(228, 266, 30, 8, "#7E2C36") + rect(166, 330, 58, 46, "#FFF0D4") + i_poly(((158, 332), (195, 304), (232, 332)), "#7E2C36") + rect(178, 340, 34, 28, "#FFC95C", 3) + rect(193, 340, 4, 28, "#6B3A22") + schein(195, 354, 50, "#FFD37A", .6)
    o += rect(240, 462, 40, 78, "#8A5030", 16) + kreis(272, 505, 3.5, GELB) + rect(118, 418, 30, 30, "#FFC95C") + rect(131, 418, 3, 30, "#6B3A22") + "".join(kreis(x, 452, 6, ROT) + kreis(x+7, 454, 5, "#3E8A6A") for x in (116, 130, 144))
    o += laubbaum(40, 548, 1.05, "#2F6A60", "#1F4A4C", "#4F8E74")
    # Mauer mit Bembel und Geripptem
    o += rect(548, 484, 420, 60, "#C9796A") + rect(540, 470, 430, 20, "#EBAF8C", 6) + rect(540, 484, 430, 6, "#A35660")
    z = random.Random(7)
    for j, y in enumerate((492, 518)):
        x = 550 - j*24
        while x < 960: b = z.randint(46, 78); o += rect(x+2, y+2, b-5, 23, z.choice(("#B96560", "#D28A72", "#A9585E")), 7); x += b
    mauer, o = o, ""
    o += schatten(676, 473, 72, 8, "#3B1B40", .4)
    K = "#3B5FB8"
    o += linie("M720 372C770 372 776 434 720 444", "#B9B6BE", 17) + linie("M720 369C764 370 771 418 732 434", "#E4E1E4", 5)
    kr = pfad("M648 342C644 352 650 356 652 362C656 374 640 386 628 402C610 430 620 462 642 472H706C728 462 738 430 720 402C708 386 692 374 696 362C698 356 706 352 706 344C690 338 666 340 648 342Z", "#D9D6DA")
    o += kr + in_form(kr, rect(690, 320, 60, 170, "#A9A4B4") + ell(644, 414, 9, 30, "#FFFFFF", 16) + rect(600, 388, 160, 5, K) + rect(600, 457, 160, 6, K) + rect(600, 356, 160, 4, K))
    o += pfad("M648 342L632 332C646 330 660 336 664 340Z", "#D9D6DA") + ell(678, 342, 28, 6, "#8A8698") + ell(678, 343, 20, 3.5, "#C9A040")
    bl = lambda x, y, w, s=1: g(pfad("M0 0C8 -12 24 -14 34 -4C22 -4 14 4 0 0Z", K) + pfad("M0 0C10 6 22 14 24 26C14 20 4 12 0 0Z", "#2F4A94"), x, y, s, w)
    o += "".join(kreis(674+13*cos(i*pi/3), 420+13*sin(i*pi/3), 7.5, K) for i in range(6)) + kreis(674, 420, 6, "#22366B") + bl(692, 418, -20) + bl(656, 420, 160) + bl(676, 402, -96, .7) + bl(672, 438, 80, .6) + linie("M640 446q10 -12 4 -22M712 440q-6 -14 4 -26", K, 3)
    glas = pfad("M764 414H812L804 470H772Z", "#F4FBFF", 'opacity=".45"'); o += glas + in_form(glas, rect(750, 426, 80, 50, "#E9A52C") + rect(794, 426, 30, 50, "#C9841A") + "".join(linie(f"M{x} 414L{x+40} 474M{x+40} 414L{x} 474", "#FFF0C0", 2, 'opacity=".75"') for x in range(740, 820, 15))) + ell(788, 415, 24, 4, "#FFF6DA", 0, 'opacity=".8"') + linie("M770 420L775 462", "#FFFFFF", 3)
    return mauer + g(o, -38, 0) + blatt(892, 470, 46, 16, -28, "#E58A3A", "#C4621F")

# ---------- Thüringen ----------
def i_wartburg():
    """Wartburg, Fuß der Mauern bei y=0, Mitte x=0, etwa 340 breit"""
    STEIN, STD, STH = "#EBC995", "#C39A72", "#FBE3B4"; D, DD = "#B5503C", "#8A3830"; o = ""
    dach = lambda x, y, b, h, f=D, f2=DD, spitz=False: i_poly(((x-5, y), (x+(b/2 if spitz else 18), y-h), (x+(b/2 if spitz else b-18), y-h), (x+b+5, y)), f) + i_poly(((x+b/2, y-h), (x+(b/2 if spitz else b-18), y-h), (x+b+5, y), (x+b*.62, y)), f2)
    bogen = lambda x, y, b, h: pfad(f"M{x} {y+h}V{y+b/2}A{b/2} {b/2} 0 0 1 {x+b} {y+b/2}V{y+h}Z", "#5A3A3C")
    wand = lambda x, y, b, h: rect(x, y, b, h, STEIN) + rect(x+b*.68, y, b*.32, h, STD) + rect(x, y, 4, h, STH)
    # Palas: drei Geschosse Rundbogenarkaden
    o += wand(14, -108, 112, 108) + dach(14, -106, 112, 40, "#6F7E8C", "#55626F")
    for y, n, h in ((-96, 7, 19), (-66, 6, 20), (-34, 5, 19)):
        schritt = 100/n
        for k in range(n): o += bogen(20 + k*schritt, y, schritt*.62, h) + rect(20 + k*schritt + schritt*.27, y+4, 2, h-4, STH)
        o += rect(14, y+h+2, 112, 3, STH)
    # Bergfried mit goldenem Kreuz
    o += wand(-36, -172, 48, 172) + rect(-41, -180, 58, 10, STH) + "".join(rect(-41+k*13, -190, 8, 12, STEIN if k < 3 else STD) for k in range(5))
    o += "".join(bogen(x, y, 8, 18) for x, y in ((-26, -162), (-8, -162), (-17, -122), (-17, -74)))
    o += i_poly(((-30, -189), (-12, -212), (6, -189)), "#6F7E8C") + i_poly(((-12, -212), (6, -189), (-12, -189)), "#55626F") + rect(-15, -248, 6, 40, "#FFC93F", 2) + rect(-26, -238, 28, 6, "#FFC93F", 2) + rect(-12, -248, 3, 40, "#D99A1E")
    # Neue Kemenate / Torhalle
    o += wand(-86, -86, 50, 86) + dach(-86, -84, 50, 34) + "".join(bogen(x, y, 9, 17) for x in (-78, -62, -47) for y in (-72, -42))
    # Vorburg mit Fachwerk
    o += wand(-162, -34, 78, 34) + i_fachwerk(-164, -66, 82, 34, "#FFF0D4", "#E5C9B0", stock=1, felder=5) + dach(-164, -64, 82, 30)
    o += wand(-106, -84, 24, 50) + i_fachwerk(-108, -90, 28, 24, "#FFF0D4", "#E5C9B0", stock=1, felder=2) + dach(-108, -88, 28, 32, spitz=True) + bogen(-138, -26, 18, 26)
    # Südturm
    o += wand(126, -128, 38, 128) + dach(126, -126, 38, 38, spitz=True) + "".join(bogen(x, -114, 7, 16) for x in (134, 148)) + bogen(141, -76, 8, 18) + rect(144, -184, 2, 22, "#55626F") + i_poly(((146, -184), (164, -179), (146, -173)), ROT)
    return o + rect(-168, -6, 336, 12, "#C9A87C") + "".join(rect(x, -10, 9, 7, "#C9A87C") for x in range(-166, 168, 18))

@bild("bundesland-th", (210, 0, 540, 540))
@i_klein
def i_thueringen():
    o = i_himmel([(0, "#7FC3B4", 1), (.42, "#F6E2A0", 1), (.7, "#FFD27A", 1)])
    o += schein(285, 130, 300, "#FFF3B8", 1) + kreis(250, 108, 40, "#FFF1BA") + wolke(130, 78, .8, "#FFF6DA") + wolke(806, 96, 1, "#FFF6DA")
    o += "".join(linie(f"M{x} {y}q9 -8 16 0q7 -8 16 0", "#3E5F55", 3) for x, y in ((712, 56), (750, 76), (688, 86)))
    def kamm(y, f, saat, hub, amp):
        z = random.Random(saat); s = huegel(y, f, hub, saat)
        for x in range(-10, 975, 17):
            yy = y - hub*sin((x/B)*pi*1.6 + saat); h = z.randint(amp, amp*2); s += i_poly(((x-11, yy+10), (x, yy-h), (x+11, yy+10)), f)
        return s
    o += kamm(232, "#A9C9A0", 2, 22, 9) + kamm(278, "#6FA88A", 4, 26, 12)
    # Burgberg
    berg = pfad("M110 440C200 390 240 232 330 224L630 222C720 236 770 390 860 440Z", "#2F7358"); o += berg
    z = random.Random(5); wald = ""
    for y in range(248, 440, 24):
        lagen = {}
        for x in range(122 + (y % 48)//2, 858, 24):
            xx, yy, h = x + z.randint(-5, 5), y + z.randint(-5, 5), z.randint(30, 42)
            f, f2 = ("#C9B04A", "#A58C32") if z.random() < .05 else z.choice((("#3D8A62", "#2A6B50"), ("#347B5C", "#235E47"), ("#4C9A68", "#367A55")))
            a, b = lagen.get((f, f2), ("", "")); lagen[(f, f2)] = (a + f"M{xx} {yy-h}L{xx+15} {yy+9}H{xx-15}Z", b + f"M{xx} {yy-h}L{xx} {yy+9}H{xx-15}Z")
        wald += "".join(pfad(a, f2) + pfad(b, f) for (f, f2), (a, b) in lagen.items())
    o += in_form(berg, wald + schein(280, 260, 220, "#FFE38A", .4))
    o += pfad("M352 236C360 212 392 222 420 214L578 214C600 224 624 214 632 236L618 250C580 236 560 254 520 244C470 256 450 236 412 250C390 236 374 250 352 236Z", "#B9A084") + in_form(rect(350, 210, 290, 50, "#000"), rect(490, 200, 160, 60, "#8E7A6C") + "".join(linie(f"M{x} 222l8 22", "#8E7A6C", 3) for x in range(366, 620, 34)))
    o += g(i_wartburg(), 482, 220, .88)
    o += "".join(tanne(x, y, s, "#2F7358", "#205845") for x, y, s in ((322, 268, .24), (346, 260, .3), (642, 262, .28), (668, 280, .34)))
    # Fachwerkhäuser hinter/auf der Brücke: Krämerbrücke
    o += kamm(392, "#1F5446", 1, 10, 14)
    # Kirchturm St. Ägidien am östlichen Ende
    o += rect(690, 250, 48, 162, "#EBD3A8") + rect(720, 250, 18, 162, "#C4A47E") + i_poly(((686, 252), (714, 204), (742, 252)), "#6F7E8C") + i_poly(((714, 204), (742, 252), (714, 252)), "#55626F") + linie("M714 204V192", GELB_D, 3) + kreis(714, 190, 4, GELB) + "".join(rect(x, 266, 9, 22, "#5A3A3C", 4) for x in (699, 721)) + kreis(714, 310, 10, CREME) + linie("M714 310V304M714 310H719", NACHT, 2)
    x = 226
    for b, h, f, f2, d in ((66, 92, "#FFF0D4", "#E8D2AE", "#B5503C"), (62, 104, "#F6C36A", "#DEA24C", "#6F7E8C"), (68, 88, "#E9806A", "#C9604E", "#8A3830"), (64, 108, "#CFE3D8", "#AAC9BC", "#B5503C"), (70, 94, "#FFE39A", "#E6C270", "#55626F"), (66, 102, "#F4C9B8", "#D9A595", "#8A3830"), (66, 86, "#FFF0D4", "#E8D2AE", "#6F7E8C")):
        yu = 408; y = yu - h
        o += i_fachwerk(x, y+34, b, h-34, f, f2, "#6B3A22", 2, 3) if f != "#E9806A" else i_fachwerk(x, y+34, b, h-34, f, f2, "#F4E2C0", 2, 3)
        o += rect(x, y+22, b, 14, f) + i_poly(((x-2, y+24), (x+b*.5, y-12), (x+b+2, y+24)), d) + i_poly(((x+b*.5, y-12), (x+b+2, y+24), (x+b*.5, y+24)), "#1B2440", 'opacity=".22"') + rect(x+b*.5-6, y+6, 12, 13, "#FFF3DC", 2) + rect(x+b*.5-3, y+9, 6, 7, "#3B5578")
        o += rect(x+b*.72, y-6, 8, 18, "#9C5A48") 
        x += b
    o += "".join(rect(a, 404, 5, 9, "#6B3A22") for a in range(232, 690, 22))
    # Steinbrücke mit sechs Bögen über der Gera
    d, v = verlauf([(0, "#4E9A8C", 1), (1, "#1F5A5E", 1)]); o += d + rect(0, 454, B, 86, v)
    br = "M214 412H746V484H214Z"
    boegen = "".join(f"M{232 + k*85} 484V466C{232+k*85} 424 {304+k*85} 424 {304+k*85} 466V484Z" for k in range(6))
    o += pfad(br + boegen, "#D9BC92", 'fill-rule="evenodd"')
    for k in range(6):
        x = 232 + k*85
        o += in_form(pfad(f"M{x} 484V466C{x} 424 {x+72} 424 {x+72} 466V484Z", "#000"), rect(x, 420, 72, 70, "#2C4A48") + pfad(f"M{x+16} 490V470C{x+16} 440 {x+72} 438 {x+80} 466V490Z", "#5FA694") + rect(x, 470, 80, 20, "#3F8A80") + linie(f"M{x+22} 478H{x+52}", "#BFE8D4", 2.500))
        o += linie(f"M{x-3} 468C{x-3} 419 {x+75} 419 {x+75} 468", "#A8876A", 6) + linie(f"M{x-3} 466C{x-3} 420 {x+36} 420 {x+36} 431", "#F4DDB2", 2.500)
    o += rect(208, 408, 544, 9, "#F4DDB2", 3) + "".join(rect(x, y, 16, 7, "#BC9A76", 2) for x, y in ((220, 440), (304, 424), (389, 430), (474, 422), (560, 428), (646, 424), (728, 448), (730, 470)))
    for k in range(7): o += rect(216 + k*85 - (4 if k else 0), 482, 26 if 0 < k < 6 else 20, 9, "#A8876A", 3)
    for k in range(6): o += "".join(rect(248 + k*85 + j*4, 494 + j*9, 40 - j*9, 3, "#A9DCC4", 2, 'opacity=".55"') for j in range(4))
    # Ufer
    o += pfad("M-10 396C70 390 150 420 214 440C270 470 300 510 310 550H-10Z", "#2F6B45") + pfad("M970 392C880 396 800 420 746 440C726 476 700 520 650 550H970Z", "#2F6B45") + pfad("M-10 508C120 490 240 520 330 550H-10Z", "#245238") + pfad("M970 478C850 470 730 496 636 550H970Z", "#3C7E4C")
    o += tanne(60, 500, 1.5, "#1F5446", "#153E36") + tanne(142, 470, 1, "#2A6B50", "#1F5446") + tanne(890, 448, 1.15, "#2A6B50", "#1F5446") + tanne(938, 508, 1.6, "#1F5446", "#153E36")
    # Wegweiser mit dem R des Rennsteigs
    o += rect(232, 424, 13, 104, HOLZ_D, 3) + rect(214, 420, 50, 50, "#FFF9EA", 6) + wort("R", 239, 462, 48, "#22366B") + gras(240, 532, 1, "#1F5446")
    # Bratwurst auf dem Rost
    o += schatten(660, 527, 86, 11, "#0F2A20", .45)
    o += linie("M606 494L592 530M714 494L728 530M660 500V528", "#3A3F4A", 7)
    sch = pfad("M588 482H732C728 516 592 516 588 482Z", "#4A4F5C"); o += sch + in_form(sch, rect(680, 470, 70, 60, "#30343F") + ell(620, 492, 18, 6, "#7A8090"))
    o += ell(660, 482, 72, 14, "#8A2E1C") + "".join(ell(x, 482 + (x % 3), 8, 4.5, c) for x, c in zip(range(604, 724, 12), ("#FF9A3A", "#FFC23F", "#E9553D")*4))
    o += "".join(linie(f"M{x} 466L{x-8} 486", "#C3CCD3", 3) for x in range(604, 734, 16)) + linie("M590 468H730M584 484H722", "#E9EDF0", 4)
    for x, y in ((626, 476), (662, 475), (698, 474)):
        w = f"M{x-13} {y+10}Q{x-8} {y-8} {x+13} {y-12}"
        o += linie(f"M{x-9} {y+13}Q{x-4} {y-4} {x+16} {y-8}", "#2A1A14", 14, 'opacity=".35"') + linie(w, "#8A3A1C", 19) + linie(f"M{x-14} {y+8}Q{x-9} {y-10} {x+12} {y-14}", "#C4662F", 12) + linie(f"M{x-16} {y+3}Q{x-9} {y-10} {x+5} {y-15}", "#F0A060", 3.5) + "".join(linie(f"M{x+a-6} {y+b-3}l12 7", "#5F2812", 3) for a, b in ((-6, 2), (3, -7)))
    o += "".join(linie(f"M{x} 446c-10 -10 10 -18 0 -30", "#FFFFFF", 4, 'opacity=".55"') for x in (642, 682))
    return o

# ---------- Sachsen-Anhalt ----------
@bild("bundesland-lsa", (210, 0, 540, 540))
@i_klein
def i_lsa():
    o = i_himmel([(0, "#4F90E0", 1), (.6, "#CFE8FB", 1)]) + schein(150, 60, 300, "#FFFBE0", .8) + wolke(170, 82, .9) + wolke(860, 76, 1.15) + wolke(520, 40, .55)
    # Harz mit Brocken: runde kahle Kuppe
    o += pfad("M-10 290C50 270 90 240 150 236C210 232 232 150 318 130C366 120 404 140 440 180C480 222 520 232 580 250C660 270 720 224 800 232C880 240 930 260 970 256V380H-10Z", "#7C9CCB")
    kuppe = "M222 182C250 142 284 128 322 128C366 126 402 146 432 178C398 170 390 188 360 180C330 196 308 172 282 188C262 178 244 190 222 182Z"; o += pfad(kuppe, "#A9B48C") + in_form(pfad(kuppe, "#000"), rect(340, 100, 120, 100, "#8C9A7E"))
    # Brockengipfel: rot-weißer Mast, alter Fernsehturm mit weißer Kuppel, Brockenhaus
    vor, o = o, ""
    o += rect(318, 42, 5, 90, "#F4F6FA") + "".join(rect(318, y, 5, 11, ROT) for y in (42, 64, 86, 108)) + linie("M320 60L296 130M320 60L346 130", "#5A6C92", 1.200)
    o += rect(346, 98, 22, 34, "#E6D2BC") + rect(358, 98, 10, 34, "#C4AC98") + rect(343, 94, 28, 6, "#8A93A8") + kreis(357, 87, 11, "#FFFFFF") + pfad("M357 76A11 11 0 0 1 357 98Z", "#D5DEEC") + "".join(rect(346, y, 22, 2.500, "#6B5A68") for y in (106, 115, 124))
    o += rect(276, 118, 34, 15, "#B5503C") + pfad("M284 119A10 9 0 0 1 304 119Z", "#E9EDF0") + "".join(rect(x, 122, 4, 6, CREME) for x in (280, 290, 300))
    o = vor + g(g(o, -322, -134), 322, 138, 1.22)
    o += pfad("M-10 322C110 270 200 290 300 300C420 260 520 292 640 298C760 280 860 260 970 290V400H-10Z", "#4F7F8C")
    z = random.Random(4)
    o += "".join(i_poly(((x-7, y+9), (x, y-13), (x+7, y+9)), "#3E6C78") for x, y in ((z.randint(0, 950), z.randint(302, 326)) for _ in range(90)))
    # Börde: Raps
    o += pfad("M-10 322C160 308 300 330 480 320C660 310 820 330 970 314V470H-10Z", "#F7CE2E")
    o += pfad("M-10 346C150 330 290 356 420 346L360 392C220 398 110 372 -10 386Z", "#8BBE4A") + pfad("M-10 386C130 370 260 408 390 392L330 450H-10Z", "#FFDC3E") + pfad("M780 326C850 340 920 330 970 336V370C900 372 840 356 780 326Z", "#8BBE4A")
    o += "".join(kreis(z.randint(0, 950), z.randint(334, 440), z.choice((2, 2.500, 3)), z.choice(("#FFF07A", "#E2AE18"))) for _ in range(150))
    o += "".join(laubbaum(x, y, s) for x, y, s in ((250, 344, .2), (286, 340, .26), (868, 346, .34), (912, 352, .26), (150, 330, .18)))
    # Magdeburger Dom: Chor rechts zur Elbe, Langhaus, Querhaus, zwei Westtürme
    S, SD, SH = "#E3C39C", "#B9957F", "#F6DEB6"; D, DD = "#5E7288", "#455669"
    fen = lambda x, y, b, h: pfad(f"M{x} {y+h}V{y+b*.8}Q{x} {y} {x+b/2} {y-b*.3}Q{x+b} {y} {x+b} {y+b*.8}V{y+h}Z", "#4A4468") + rect(x+b/2-1, y+3, 2, h-3, SH)
    def turm(x, s, d, h, kr):
        t = rect(x, 172, 58, 190, s) + rect(x+40, 172, 18, 190, d) + "".join(rect(x-3, y, 64, 6, h) for y in (170, 228, 292)) + "".join(fen(a, y, 11, hh) for y, hh in ((188, 34), (248, 36), (310, 34)) for a in (x+9, x+31))
        t += i_poly(((x+3, 170), (x+3, 122), (x+17, 116), (x+41, 116), (x+55, 122), (x+55, 170)), s) + i_poly(((x+41, 116), (x+55, 122), (x+55, 170), (x+41, 170)), d) + "".join(fen(x+a, 132, 9, 30) for a in (7, 24, 42))
        t += "".join(rect(x+a, 102, 5, 22, d) + i_poly(((x+a-2, 104), (x+a+2.500, 86), (x+a+7, 104)), h) for a in (1, 52))
        if kr:
            t += i_poly(((x+7, 118), (x+29, 52), (x+51, 118)), D) + i_poly(((x+29, 52), (x+51, 118), (x+31, 118)), DD) + "".join(i_poly(((x+a-7, 118), (x+a, 98), (x+a+7, 118)), h) for a in (18, 40)) + linie(f"M{x+29} 54V34M{x+23} 41H{x+35}", "#D99A1E", 3)
        else:
            t += i_poly(((x+7, 118), (x+29, 58), (x+51, 118)), D) + i_poly(((x+29, 58), (x+51, 118), (x+31, 118)), DD) + "".join(i_poly(((x+a-7, 118), (x+a, 98), (x+a+7, 118)), h) for a in (18, 40)) + kreis(x+29, 56, 5, GELB) + linie(f"M{x+29} 52V40", "#D99A1E", 3)
        return t
    o += turm(438, S, SD, SH, True)
    o += i_poly(((492, 250), (506, 226), (520, 250)), S) + rect(492, 248, 28, 112, S)
    o += turm(508, S, SD, SH, False)
    # Langhaus
    o += rect(566, 272, 164, 90, S) + i_poly(((562, 274), (578, 216), (722, 216), (736, 274)), D) + i_poly(((578, 216), (722, 216), (724, 226), (576, 226)), "#8093A8") + "".join(fen(x, 290, 13, 30) for x in (576, 598, 686, 708))
    o += rect(566, 326, 164, 36, S) + i_poly(((564, 328), (568, 318), (728, 318), (734, 328)), D) + "".join(fen(x, 340, 10, 18) for x in range(578, 724, 26)) + "".join(rect(x, 276, 5, 50, SH) for x in (568, 593, 618, 678, 700, 724))
    # Vierungsturm und Querhausgiebel
    o += rect(636, 176, 16, 40, S) + i_poly(((632, 178), (644, 140), (656, 178)), D) + i_poly(((644, 140), (656, 178), (644, 178)), DD)
    o += rect(620, 252, 54, 110, SH) + i_poly(((614, 254), (647, 206), (680, 254)), D) + i_poly(((622, 254), (647, 218), (672, 254)), SH) + kreis(647, 242, 8, "#4A4468") + fen(633, 272, 27, 50) + rect(645, 268, 3, 54, SH) + fen(638, 340, 18, 20)
    # Chor mit Apsis
    o += i_poly(((730, 278), (750, 270), (772, 282), (778, 362), (730, 362)), S) + i_poly(((758, 275), (772, 282), (778, 362), (760, 362)), SD) + i_poly(((722, 218), (752, 236), (776, 284), (750, 270), (728, 278)), DD) + "".join(fen(x, 296, 9, 46) for x in (737, 753, 767))
    # Ufermauer, Bäume, Elbe
    o += "".join(laubbaum(x, y, s, "#4E9A54", "#36783F", "#77B766") for x, y, s in ((424, 378, .34), (456, 382, .27), (796, 374, .38), (832, 378, .26)))
    o += rect(404, 362, 410, 22, "#C9A98C", 4) + rect(404, 362, 410, 6, "#EBD2B0") + "".join(linie(f"M{x} 370v12", "#A2856F", 2) for x in range(420, 812, 24))
    d, v = verlauf([(0, "#8FC0EE", 1), (1, "#4C82CC", 1)]); o += pfad("M380 384C520 376 700 386 970 372V452C760 448 560 466 340 448C330 420 345 392 380 384Z", v); o = d + o
    o += "".join(rect(x, y, b, 3.500, "#F1E2C8", 2, 'opacity=".75"') for x, y, b in ((452, 392, 34), (460, 402, 20), (520, 394, 30), (524, 406, 18), (628, 390, 44), (636, 402, 26), (744, 392, 24), (560, 424, 50), (800, 414, 46), (420, 420, 30)))
    o += pfad("M690 418H770L756 432H702Z", ROT_D) + rect(712, 406, 30, 13, CREME, 3) + "".join(rect(x, 409, 5, 5, BLAU_D) for x in (716, 725, 734)) + linie("M668 432q14 -5 28 0", "#FFFFFF", 3)
    # Bahndamm und Brockenbahn
    o += pfad("M-10 454C200 440 600 452 970 446V550H-10Z", "#5F9A40") + pfad("M-10 494C240 478 620 494 970 486V550H-10Z", "#47803A")
    o += rect(-10, 494, 980, 16, "#8A7568") + "".join(rect(x, 494, 13, 14, "#5F3522", 2) for x in range(0, 960, 30)) + rect(-10, 490, 980, 6, "#D5DAE0")
    rad = lambda x, y, r, f: kreis(x, y, r, "#2A2430") + kreis(x, y, r-4, f) + "".join(linie(f"M{x} {y}l{(r-5)*cos(k*pi/3+.3):.0f} {(r-5)*sin(k*pi/3+.3):.0f}", "#7E1F1A", 3) for k in range(6)) + kreis(x, y, 4, "#E9EDF0")
    # Wagen (rot-elfenbein)
    for x in (86, 222):
        o += rect(x, 408, 126, 68, "#C63E2C", 8) + rect(x, 408, 126, 34, "#FBEBC4", 8) + rect(x-3, 402, 132, 12, "#6E7686", 6) + "".join(rect(x+9+k*23, 418, 17, 22, "#3B5578", 3) + rect(x+11+k*23, 420, 4, 18, "#A3C4FB") for k in range(5)) + rect(x+4, 476, 118, 8, "#2A2430") + "".join(rad(x+a, 482, 11, "#C63E2C") for a in (20, 44, 82, 106)) + rect(x+126, 462, 12, 7, "#2A2430")
        o += kreis(x+40, 432, 6, "#E8B08C") + rect(x+34, 436, 12, 6, GELB)
    # Lok (schwarzer Kessel, rotes Fahrwerk), fährt nach rechts
    wolken = ((516, 380, 9), (503, 369, 13), (486, 362, 16), (464, 356, 20), (440, 358, 17), (420, 352, 15), (400, 352, 11), (386, 346, 8))
    o += "".join(kreis(x, y, r, "#FFFFFF") for x, y, r in wolken) + "".join(kreis(x+r*.15, y+r*.35, r*.6, "#DCE5F3") for x, y, r in wolken)
    o += schatten(460, 508, 130, 8, "#10201A", .35)
    o += rect(362, 404, 68, 70, "#2F2B38", 5) + rect(356, 396, 80, 12, "#47424F", 5) + rect(372, 414, 22, 24, "#FFC95C", 3) + rect(400, 414, 20, 24, "#3B5578", 3) + kreis(384, 430, 7, "#C98B5E") + pfad("M376 425C378 415 390 415 392 425Z", NACHT) + rect(372, 446, 46, 16, "#C63E2C", 3) + wort("99", 395, 459, 16, "#FFF3DC")
    k = rect(428, 424, 118, 40, "#2F2B38", 12); o += k + in_form(k, rect(428, 428, 118, 7, "#777286") + rect(428, 450, 118, 20, "#1C1924")) + "".join(rect(x, 424, 4, 40, "#D99A1E") for x in (456, 490, 524))
    o += rect(538, 420, 22, 48, "#1C1924", 8) + kreis(556, 444, 9, "#47424F") + pfad("M508 424V400L502 390H532L526 400V424Z", "#1C1924") + pfad("M460 424C460 404 490 404 490 424Z", "#47424F") + rect(468, 404, 12, 6, "#D99A1E", 2) + kreis(548, 416, 8, "#47424F") + kreis(551, 416, 4.500, "#FFF1BA")
    o += rect(360, 464, 206, 11, "#C63E2C", 3) + pfad("M548 474H574L580 496H554Z", "#C63E2C") + rect(560, 462, 12, 9, "#2A2430")
    o += "".join(rad(x, 479, r, "#E9553D") for x, r in ((384, 14), (434, 18), (472, 18), (510, 18), (545, 12))) + linie("M434 482L510 482", "#D5DAE0", 6) + linie("M510 482L548 466", "#D5DAE0", 5)
    # Hexe auf dem Besen beim Brocken
    hexe = linie("M-40 10L38 -4", "#8A5030", 5) + pfad("M-36 6L-70 4L-64 14L-72 22L-38 14Z", "#E2A93A") + pfad("M-18 6C-30 2 -40 -12 -46 -26C-30 -18 -10 -26 4 -22C14 -10 12 -2 6 2Z", "#3B2B63")
    hexe += linie("M2 -16L22 -4", "#6A4C98", 6) + linie("M4 2L18 14", "#3B2B63", 6) + ell(21, 15, 8, 4, "#1C171E", 20) + pfad("M-2 -34C-18 -36 -22 -24 -32 -20C-18 -18 -8 -20 0 -24Z", "#D0693A") + kreis(5, -32, 11, "#EDB98F") + kreis(9, -33, 2, "#2A2230") + linie("M6 -26q3 2 6 0", "#7A2A2E", 2)
    hexe += ell(3, -41, 20, 5, "#22366B", -10) + pfad("M-9 -41C-6 -56 -6 -62 -24 -66C-4 -74 10 -60 15 -46Z", "#22366B") + linie("M-6 -44L13 -48", GELB, 3.500) + kreis(22, -4, 4, "#EDB98F")
    o += g(hexe, 271, 68, .72, -8)
    # Raps im Vordergrund
    z = random.Random(9)
    for x0, n in ((0, 46), (640, 60)):
        for _ in range(n):
            x, y = x0 + z.randint(0, 320 if x0 else 190), z.randint(506, 540)
            o += linie(f"M{x} 545L{x+z.randint(-6, 6)} {y}", "#3E7F36", 3) + "".join(kreis(x+a, y+b, 5, z.choice(("#FFD92E", "#FFE95C", "#F4BC18"))) for a, b in ((0, -4), (-6, 2), (6, 1), (1, 6)))
    return o

# ---------- Ortsgeschichte ----------
def i_platz(alt, teil):
    """derselbe Marktplatz heute (alt=False) oder früher: gleiche Geometrie, nur anderes Leben"""
    o = i_himmel([(0, "#8FBCF0", 1), (.7, "#FFE9C4", 1)]) + schein(170, 80, 330, "#FFF3C4", .9) + wolke(180, 92, .9) + wolke(790, 70, 1.1)
    def haus(x, y, b, f, f2, d, giebel):
        s = rect(x, y, b, 420-y, f) + rect(x+b*.72, y, b*.28, 420-y, f2)
        if giebel: s += i_poly(((x-6, y+2), (x+b/2, y-b*.55), (x+b+6, y+2)), d) + i_poly(((x+8, y), (x+b/2, y-b*.55+16), (x+b-8, y)), f) + kreis(x+b/2, y-b*.22, 11, "#3B5578")
        else: s += i_poly(((x-6, y+2), (x+14, y-44), (x+b-14, y-44), (x+b+6, y+2)), d) + "".join(linie(f"M{x+6} {y-h}H{x+b-6}", "#7E2C36", 2) for h in (12, 26))
        for yy in range(y+18, 340, 52):
            for k in range(3):
                xx = x + b*(.11 + k*.3); s += rect(xx-3, yy-3, b*.18+6, 36, "#FFF3DC", 3) + rect(xx, yy, b*.18, 30, "#3B5578") + rect(xx+b*.09-1, yy, 2.500, 30, "#FFF3DC") + rect(xx-4, yy+32, b*.18+8, 5, f2)
        s += rect(x+b*.14, 364, b*.26, 56, "#8A5030", 12) + rect(x+b*.54, 366, b*.34, 34, "#3B5578", 3) + rect(x+b*.54, 366, b*.34, 4, "#FFF3DC")
        return s
    o += haus(40, 226, 130, "#F4C86A", "#DBA84C", "#B5503C", True) + haus(176, 204, 150, "#E9806A", "#C9604E", "#8A3830", False) + haus(636, 214, 138, "#A9CBE4", "#86ACCB", "#8A3830", True) + haus(780, 232, 150, "#CFE0A8", "#AFC488", "#B5503C", False)
    if teil == "hinten": return o
    o = ""
    # Stadttor
    wand, dunkel = ("#C9B8A4", "#A8957F") if alt else ("#FBE7BC", "#E2C48C")
    o += rect(382, 150, 196, 270, wand) + rect(524, 150, 54, 270, dunkel)
    d = "#96493A"; o += i_poly(((370, 156), (440, 46), (520, 46), (590, 156)), d) + i_poly(((520, 46), (590, 156), (500, 156), (480, 46)), "#743328") + "".join(linie(f"M{378+h*.64:.0f} {156-h}H{582-h*.64:.0f}", "#5E2820", 2.500) for h in range(16, 110, 16))
    o += linie("M440 46V28M520 46V28", "#3A3F4A", 4) + kreis(440, 26, 6, GELB) + kreis(520, 26, 6, GELB) + rect(462, 92, 36, 34, wand, 3) + i_poly(((456, 94), (480, 72), (504, 94)), "#5E2820") + rect(471, 100, 18, 20, "#3B2A2A", 8)
    o += rect(374, 150, 212, 12, "#E8D3A8") + rect(374, 162, 212, 5, "#A8876A")
    if alt:
        z = random.Random(21)
        for j, y in enumerate(range(170, 418, 17)):
            x = 382 - (j % 2)*14
            while x < 578:
                b = z.randint(22, 38); o += rect(max(x, 383)+1, y+1, min(x+b, 577)-max(x, 383)-2, 14, z.choice(("#B5A08A", "#8E7A68", "#D9C7AE")), 4) if min(x+b, 577) - max(x, 383) > 4 else ""; x += b
    else:
        o += "".join(rect(a, y, 24, 15, "#D9B47C", 3) for y in range(170, 414, 17) for a in ((382, 554) if (y//17) % 2 else (382, 546)))
    o += kreis(480, 200, 27, "#96493A") + kreis(480, 200, 22, "#FFF3DC") + linie("M480 200V186M480 200L491 206", "#22366B", 4) + "".join(kreis(480+17*cos(k*pi/6), 200+17*sin(k*pi/6), 1.600, "#22366B") for k in range(12))
    o += "".join(rect(x-3, 241, 28, 40, "#E8D3A8", 12) + rect(x, 244, 22, 34, "#3B2A2A", 11) + rect(x+10, 250, 2.500, 28, "#E8D3A8") for x in (407, 469, 531))
    o += pfad("M430 420V342C430 310 456 298 480 288C504 298 530 310 530 342V420Z", "#E8D3A8") + pfad("M442 420V346C442 322 462 312 480 304C498 312 518 322 518 346V420Z", "#5A3A34")
    o += pfad("M462 420V362C462 346 472 340 480 336C488 340 498 346 498 362V420Z", "#FFE9C4") + rect(462, 384, 14, 36, "#D9A878") + rect(482, 376, 16, 44, "#C98B6E")
    o += "".join(linie(f"M{480+66*cos(t):.0f} {350+66*sin(t):.0f}L{480+52*cos(t):.0f} {350+52*sin(t):.0f}", "#A8876A", 3) for t in [pi*(1.08+.14*k) for k in range(7)])
    # Pflaster
    o += rect(0, 418, B, 122, "#D9B48A") + rect(0, 418, B, 8, "#A8876A")
    z = random.Random(6)
    for j, y in enumerate(range(428, 545, 17)):
        for x in range(-20 + (j % 2)*17, 970, 34 + j*2): o += ell(x, y+6, 14+j, 7, z.choice(("#C9A07A", "#E8C8A0", "#BE9474")))
    return o
def i_katze(f="#E8933A", f2="#C9701F"):
    o = linie("M20 -8C46 -6 50 -30 38 -44", f, 11) + linie("M45 -28L48 -34", f2, 6)
    k = pfad("M-24 0C-28 -30 -16 -48 0 -50C18 -48 28 -30 26 0Z", f); o += k + in_form(k, ell(24, -16, 16, 40, f2) + ell(-6, -18, 10, 20, "#FFF3DC") + "".join(linie(f"M10 {y}l20 -4", f2, 4) for y in (-32, -20)))
    o += i_poly(((-26, -60), (-24, -88), (-8, -74)), f) + i_poly(((20, -60), (20, -88), (2, -74)), f2) + i_poly(((-22, -68), (-21, -81), (-13, -74)), "#F5A08A") + ell(-3, -60, 24, 20, f) + in_form(ell(-3, -60, 24, 20, "#000"), ell(24, -56, 16, 28, f2) + ell(-3, -48, 13, 8, "#FFF3DC"))
    o += ell(-12, -62, 3.500, 5, "#2A2230") + ell(7, -62, 3.500, 5, "#2A2230") + i_poly(((-6, -53), (0, -53), (-3, -49)), "#C9554A") + linie("M-16 -50L-32 -53M-15 -46L-30 -43M9 -50L25 -53M9 -46L23 -43", "#FFF3DC", 1.500) + linie("M-3 -73v6M-9 -72v5M3 -72v5", f2, 2.500)
    return o + ell(-10, -2, 9, 5, "#FFF3DC") + ell(10, -2, 9, 5, "#FFF3DC")

@bild("ortsgeschichte", (228, 0, 540, 540))
@i_klein
def i_ort():
    hinten = i_platz(False, "hinten"); o = f'<g id="i_hinten">{hinten}</g>' + i_platz(False, "vorn")
    # heute: Fahrrad, Blumenkübel, Sonnenschirm
    o += schatten(304, 478, 82, 9, "#3A2010", .3)
    o += "".join(f'<circle cx="{x}" cy="440" r="33" fill="none" stroke="#2A2F45" stroke-width="7"/><circle cx="{x}" cy="440" r="27" fill="none" stroke="#C3CCD3" stroke-width="2.500"/>' + "".join(linie(f"M{x} 440l{27*cos(k*pi/4):.0f} {27*sin(k*pi/4):.0f}", "#C3CCD3", 1.500) for k in range(8)) for x in (262, 346))
    o += linie("M262 440L290 396H336L304 440ZM304 440L284 388M336 396L346 440M336 396L330 376", ROT, 7) + linie("M272 386H296", NACHT, 9) + linie("M320 376H338L346 386", NACHT, 5) + kreis(304, 440, 9, METALL_D) + linie("M304 440L312 456H320", NACHT, 4)
    o += rect(338, 390, 30, 22, HOLZ, 4) + "".join(kreis(x, 388, 7, f) for x, f in ((344, ROT), (354, GELB), (363, "#FFFFFF")))
    o += linie("M800 470V350", "#8A5030", 7) + pfad("M722 366C732 320 868 320 878 366Z", ROT) + "".join(pfad(f"M800 332C{800+a*.5} 336 {800+a} 350 {800+a+b} 366H{800+a}C{800+a*.8} 350 {800+a*.4} 340 800 332Z", CREME) for a, b in ((-56, 22), (14, 22))) + rect(760, 420, 80, 10, "#FFF3DC", 4) + linie("M770 428V478M830 428V478", "#8A5030", 6) + rect(776, 402, 14, 18, GELB, 3) + rect(806, 406, 16, 14, BLAU, 3)
    o += mensch(866, 426, .46, 3, "schwarz", "kurz", (GRUEN, GRUEN_D), hose=(BLAU_D, NACHT), blick=-.8, kind=False)
    for x in (216, 660): o += pfad(f"M{x-20} 416H{x+20}L{x+14} 446H{x-14}Z", "#B5603C") + busch(x, 420, .36) + "".join(kreis(x+a, y, 5.500, ROT) for a, y in ((-16, 404), (2, 392), (17, 406)))
    # Lupe: dieselbe Stelle früher
    X, Y, R = 560, 312, 172
    o += g(rect(-30, R+4, 60, 40, "#000", 8) , X, Y, 1, -45, 'opacity="0"')
    o += ell(X+14, Y+20, R+12, R+12, "#1B2440", 0, 'opacity=".22"')
    frueher = '<use href="#i_hinten"/>' + i_platz(True, "vorn") + g(i_karren(), 622, 456, .72)
    # Marktfrau mit Korb
    frau = pfad("M-34 76L-22 10H22L34 76Z", "#3B5578") + rect(-24, 74, 18, 9, "#2E2730", 4) + rect(6, 74, 18, 9, "#2E2730", 4)
    frau += mensch(0, 14, .46, 1, "braun", "dutt", ("#8E4A4A", "#6E3434"), ((-70, -20, -30, 20), (80, -20, 86, 30)), mund="lacht", kind=False)
    frau += pfad("M-16 -20H16L14 6L26 66H-26L-14 6Z", "#FFF3DC") + rect(-24, 4, 48, 7, "#D9C4A0", 3)
    korb = pfad("M20 16H64L58 46H26Z", "#C28449") + linie("M24 18C28 -8 56 -8 60 18", "#8A5030", 4) + "".join(kreis(x, 14, 8, f) for x, f in ((30, "#E9553D"), (43, "#3FA36C"), (55, "#F9BC3C"))) + "".join(linie(f"M22 {y}H62", "#8A5030", 2) for y in (26, 36))
    frueher += schatten(505, 487, 36, 6, "#3A2010", .3) + g(frau + korb, 504, 402, 1.02)
    fd, fi = i_sepia(); innen = fd + f'<g filter="{fi}">{frueher}</g>'
    o += in_form(kreis(X, Y, R, "#000"), innen + schein(X-70, Y-80, 200, "#FFF3D0", .35))
    # Glas, Rahmen, Griff
    o += g(rect(R+6, -17, 40, 34, METALL_D) + rect(R+40, -24, 116, 48, "#8A5030", 18) + rect(R+40, 4, 116, 20, "#5F3522", 10) + rect(R+52, -17, 90, 7, "#B57A4A", 3) + rect(R+36, -24, 12, 48, GELB, 3), X, Y, 1, 45)
    o += f'<circle cx="{X}" cy="{Y}" r="{R+9}" fill="none" stroke="#C3CCD3" stroke-width="20"/><circle cx="{X}" cy="{Y}" r="{R+13}" fill="none" stroke="#8793A3" stroke-width="8"/><circle cx="{X}" cy="{Y}" r="{R+4}" fill="none" stroke="#F4F7F9" stroke-width="6"/>'
    o += linie(f"M{X-R*.83:.0f} {Y-R*.28:.0f}C{X-R*.72:.0f} {Y-R*.62:.0f} {X-R*.52:.0f} {Y-R*.76:.0f} {X-R*.25:.0f} {Y-R*.84:.0f}", "#FFFFFF", 11, 'opacity=".6"') + kreis(X-R*.86, Y-R*.1, 6, "#FFFFFF", 'opacity=".6"')
    # Katze genau auf dem Rand: links heute, rechts früher
    w = (R+9)*cos(pi*.75); kx, ky = X + w, 480
    kx = X - ((R)**2 - (ky-38-Y)**2)**.5
    katze = f'<g id="i_katze">{g(i_katze(), kx, ky, 1.05)}</g>'
    return o + schatten(kx+6, ky+1, 38, 6, "#3A2010", .35) + katze + in_form(kreis(X, Y, R, "#000"), f'<g filter="{fi}"><use href="#i_katze"/></g>')

# ---------- Früher und heute ----------
def i_strasse():
    o = i_himmel([(0, "#8CC0F4", 1), (.75, "#FFF0CC", 1)]) + schein(480, 190, 360, "#FFF6D0", .95) + wolke(150, 76, .9) + wolke(760, 62, 1.1) + wolke(590, 110, .5)
    o += huegel(330, "#B5D89A", 24, 2)
    for x, b, y, f, f2, d in ((-20, 150, 232, "#F4C86A", "#DBA84C", "#B5503C"), (134, 122, 268, "#A9CBE4", "#86ACCB", "#8A3830"), (260, 140, 246, "#E9806A", "#C9604E", "#6E5A78"), (562, 130, 254, "#CFE0A8", "#AFC488", "#B5503C"), (696, 146, 222, "#F4B8A0", "#D9957E", "#6E5A78"), (846, 140, 262, "#FBE7BC", "#E2C48C", "#8A3830")):
        o += rect(x, y, b, 410-y, f) + rect(x+b*.74, y, b*.26, 410-y, f2) + i_poly(((x-7, y+3), (x+b/2, y-62), (x+b+7, y+3)), d) + i_poly(((x+b/2, y-62), (x+b+7, y+3), (x+b/2, y+3)), "#1B2440", 'opacity=".18"') + rect(x+b*.72, y-58, 13, 34, "#9C5A48")
        for yy in (y+20, y+72):
            if yy < 340:
                for k in (.14, .58): o += rect(x+b*k-3, yy-3, b*.26+6, 38, "#FFF3DC", 3) + rect(x+b*k, yy, b*.26, 32, "#3B5578") + rect(x+b*(k+.13)-1, yy, 2.500, 32, "#FFF3DC") + rect(x+b*k, yy+15, b*.26, 2.500, "#FFF3DC")
        o += rect(x+b*.16, 356, b*.24, 54, "#8A5030", 12) + rect(x+b*.56, 358, b*.28, 30, "#3B5578", 3)
    return o
def i_boden(alt):
    o = rect(0, 408, B, 132, "#C9B8A8") + rect(0, 408, B, 9, "#A8968A")
    if alt:
        z = random.Random(31)
        o += rect(0, 417, B, 123, "#9A8674")
        for j, y in enumerate(range(428, 548, 18)):
            for x in range(-20 + (j % 2)*16, 970, 36 + j): o += ell(x, y, 16+j*.6, 8+j*.2, z.choice(("#C9B49C", "#B7A28C", "#DCC8AE"))) + ell(x-3, y-3, 6, 2.500, "#EBDAC0")
    else:
        o += rect(0, 420, B, 44, "#5A6070") + "".join(rect(x, 440, 30, 4, "#FFF3DC") for x in range(20, 960, 66))
        o += rect(0, 462, B, 12, "#EEF0F2") + rect(0, 474, B, 66, "#D8CFC4") + rect(0, 474, B, 4, "#A89C92")
        o += linie("M0 504H960", "#B4A89C", 2.5) + "".join(linie(f"M{x} 478L{x-8} 504M{x+30} 504L{x+18} 540", "#B4A89C", 2.5) for x in range(10, 1000, 68))
    return o
def i_baum():
    o = schatten(486, 442, 90, 12, "#2A1E18", .3)
    o += pfad("M458 442C472 434 470 400 468 340C466 300 450 280 430 262L444 254C460 270 470 276 474 280C474 250 470 232 466 214L486 212C488 240 490 260 492 270C500 250 512 240 530 232L538 244C516 262 500 290 498 330C496 390 500 430 516 442Z", "#8A5030")
    o += pfad("M486 300C494 280 500 270 514 258C500 290 498 330 496 380C496 420 502 436 516 442H488Z", "#5F3522") + linie("M476 330q-4 30 0 60", "#A86C46", 4)
    k = ((480, 120, 76), (414, 160, 62), (548, 156, 66), (446, 222, 56), (520, 218, 60), (480, 172, 72), (398, 218, 40), (568, 218, 40))
    form = "".join(kreis(a, b, c, "#000") for a, b, c in k)
    o += "".join(kreis(a, b, c, "#4FA85E") for a, b, c in k) + in_form(form, ell(590, 220, 110, 140, "#2F7C4C", 20) + ell(480, 262, 110, 40, "#2F7C4C") + ell(432, 106, 46, 30, "#85CC72", -25) + ell(392, 156, 28, 18, "#85CC72", -30))
    z = random.Random(14)
    for _ in range(34):
        x, y = z.randint(388, 576), z.randint(78, 246); o += blatt(x, y, 17, 6, z.randint(-70, 60), "#85CC72" if x+y < 640 else "#3F9456", None)
    o += "".join(kreis(a, b, 6.500, ROT) + kreis(a-2, b-2, 2, "#FFB7A3") for a, b in ((420, 190), (452, 132), (530, 118), (556, 196), (500, 236), (398, 226)))
    # Vogelhaus
    o += linie("M532 242V262", "#5F3522", 2) + rect(518, 270, 28, 30, "#F1C88F", 3) + i_poly(((512, 274), (532, 254), (552, 274)), "#B5503C") + kreis(532, 284, 6, "#3A2418") + rect(529, 294, 7, 7, "#8A5030")
    return o
def i_reifen():
    return f'<circle cx="0" cy="0" r="38" fill="none" stroke="#A5672F" stroke-width="7"/><path d="M-30 -23A38 38 0 0 1 8 -37" fill="none" stroke="#F1C88F" stroke-width="3"/>'

@bild("frueher-heute", (210, 0, 540, 540))
@i_klein
def i_fh():
    neu = f'<g id="i_hint">{i_strasse()}</g>' + i_boden(False)
    # LED-Laterne (hinter dem Auto)
    neu += rect(756, 196, 9, 222, "#4C566E", 3) + linie("M760 200C760 178 744 172 718 174", "#4C566E", 8) + rect(696, 168, 40, 14, "#4C566E", 7) + rect(699, 180, 32, 5, "#E8FAFF", 2) + i_poly(((701, 185), (729, 185), (748, 250), (682, 250)), "#E8FAFF", 'opacity=".28"')
    # E-Auto an der Ladesäule
    au = schatten(0, 2, 96, 9, "#10131F", .4) + pfad("M-92 -18C-96 -44 -84 -52 -62 -56C-46 -86 -30 -94 8 -94C42 -94 54 -76 66 -58C90 -54 96 -44 94 -18Z", "#3FB7C4") + pfad("M-92 -30H94V-18H-92Z", "#2C8C9C") + pfad("M-50 -58C-38 -80 -28 -85 -6 -85V-58ZM4 -85C32 -85 42 -74 54 -58H4Z", "#CBEBF8") + linie("M-40 -64L-24 -80", "#FFFFFF", 4) + linie("M-1 -54V-22", "#2C8C9C", 2.500) + rect(8, -48, 14, 4, "#E9EDF0", 2) + rect(82, -46, 12, 10, "#FFF1BA", 4) + rect(-93, -46, 9, 12, ROT, 3)
    au += "".join(kreis(x, -16, 22, "#1C2030") + kreis(x, -16, 11, "#C3CCD3") + kreis(x, -16, 4, "#59647A") for x in (-54, 56))
    au += kreis(-70, -44, 9, "#FFFFFF") + pfad("M-68 -51l-8 9h5l-3 8l9 -10h-5Z", "#3FA36C")
    neu += rect(844, 336, 30, 82, "#E9EDF0", 9) + rect(850, 346, 18, 16, NACHT, 3) + kreis(859, 372, 4, "#5BE08A") + g(au, 722, 452, 1)
    neu += linie("M607 390C616 440 596 448 584 436", "#2A2F45", 0.100)
    neu += linie("M813 408C834 432 854 418 856 388", "#2A2F45", 4)
    # Kind auf Roller mit Helm
    s = .6; kx, ky = 586, 390
    ro = schatten(596, 506, 72, 8, "#10131F", .3)
    ro += mensch(kx, ky, s, 3, "schwarz", "kurz", (GELB, GELB_D), ((-30, -10, 40, -6), (100, -34, 84, -4)), hose=("#3B5FB8", "#22366B"), blick=.5)
    hy = ky - 146*s
    ro += pfad(f"M{kx-36} {hy-16}C{kx-38} {hy-56} {kx+38} {hy-56} {kx+36} {hy-16}C{kx+14} {hy-26} {kx-14} {hy-26} {kx-36} {hy-16}Z", ROT) + pfad(f"M{kx+8} {hy-46}C{kx+30} {hy-42} {kx+37} {hy-30} {kx+36} {hy-16}L{kx+18} {hy-22}Z", ROT_D) + "".join(rect(kx+a, hy-42, 7, 15, CREME, 3) for a in (-18, -3)) + linie(f"M{kx-31} {hy-12}Q{kx-24} {hy+24} {kx} {hy+32}Q{kx+22} {hy+24} {kx+31} {hy-12}", NACHT, 2.500)
    ro += linie("M652 492L630 376", "#C3CCD3", 8) + linie("M612 380L652 372", NACHT, 8) + linie("M540 494H646", "#7B4AA3", 11) + "".join(kreis(x, 500, 13, "#1C2030") + kreis(x, 500, 5, "#E9EDF0") for x in (538, 656)) + kreis(636, 386, 9, HAUT[3][0])
    fahrer = g(ro + "".join(linie(f"M{x} {y}h-30", "#FFFFFF", 4, 'opacity=".8"') for x, y in ((524, 440), (516, 462), (522, 484))), 24, 20)
    # früher: Pferdewagen, Gaslaterne, Kinder mit Reifen und Kreisel
    alt = '<use href="#i_hint"/>' + i_boden(True) + g(i_karren(), 236, 420, 1)
    alt += rect(108, 244, 11, 230, "#2E3440", 4) + rect(100, 450, 27, 26, "#2E3440", 4) + linie("M96 262H132", "#2E3440", 5) + i_poly(((94, 244), (86, 204), (141, 204), (133, 244)), "#2E3440") + i_poly(((98, 240), (93, 208), (134, 208), (129, 240)), "#FFE39A") + rect(112, 208, 3, 32, "#2E3440") + i_poly(((82, 206), (113, 184), (145, 206)), "#2E3440") + kreis(113.500, 182, 5, "#2E3440") + pfad("M106 232C102 220 114 218 112 208C124 218 122 228 118 232Z", "#FFFFFF") + schein(113, 222, 60, "#FFE39A", .55)
    # Mädchen treibt den Reifen mit dem Stock
    m = mensch(0, 0, .56, 0, "rot", "zoepfe", ("#8E5A50", "#6E4038"), ((-90, -20, -100, 30), (92, -40, 110, -6)), hose=("#F4E2C0", "#D9C4A0"), blick=.8)
    m += pfad("M-30 8H30L44 66H-44Z", "#8E5A50") + pfad("M8 8H30L44 66H20Z", "#6E4038") + pfad("M-16 -20H16L22 56H-22Z", "#F4E2C0")
    alt += schatten(250, 527, 36, 6, "#2A1E18", .35) + g(m, 250, 449, .82) + schatten(317, 524, 30, 5, "#2A1E18", .3) + g(i_reifen(), 317, 490, .88) + linie("M295 447L315 458", "#6B3A22", 5)
    # Junge peitscht den Kreisel (hockt nicht, steht daneben)
    j = mensch(0, 0, .55, 1, "braun", "kurz", ("#5C6E8E", "#46546E"), ((-92, -30, -104, 14), (96, -44, 100, -4)), hose=("#6B4A38", "#4F3426"), blick=.7)
    j += pfad("M-33 -96C-30 -130 30 -130 34 -100L56 -98C54 -90 -30 -90 -33 -96Z", "#4F3426")
    alt += schatten(390, 527, 34, 7, "#2A1E18", .35) + g(j, 390, 450, .82)
    alt += linie("M429 453L445 436", "#6B3A22", 6) + linie("M445 436C474 452 444 478 439 500", "#4F3426", 3)
    kr = pfad("M-22 -28C-22 -42 22 -42 22 -28C20 -14 6 -6 0 6C-6 -6 -20 -14 -22 -28Z", "#E9553D") + ell(0, -30, 22, 7, "#F9BC3C") + rect(-3, -46, 6, 14, "#8A5030", 3) + linie("M-18 -20Q0 -12 18 -20", "#FFF3DC", 4)
    alt += schatten(438, 524, 22, 4, "#2A1E18", .35) + g(kr, 438, 516, .95, 6) + linie("M409 503q-7 8 2 15M467 501q8 8 0 17", "#FFF3DC", 3)
    i = neu_id(); gd, gv = verlauf([(0, "#FFFFFF", 1), (1, "#FFFFFF", 0)], "waagerecht")
    maske = gd + f'<mask id="{i}" maskUnits="userSpaceOnUse" x="0" y="0" width="960" height="540">' + rect(0, 0, 452, 540, "#FFFFFF") + rect(451, 0, 84, 540, gv) + "</mask>"
    fd, fi = i_sepia(); o = neu + maske + fd + f'<g mask="url(#{i})"><g filter="{fi}">{alt}</g></g><g id="i_baum">{g(ell(486, 442, 50, 9, ERDE) + i_baum(), 10, 46)}</g>'
    # Baum links in Sepia, rechts bunt
    o += f'<g mask="url(#{i})"><g filter="{fi}"><use href="#i_baum"/></g></g>'
    return o + gras(480, 492, .5, "#3E7F42") + gras(522, 492, .5, "#3E7F42") + fahrer


# ---------- Zeit, Berufe, Hilfe (Helfer mit j_) ----------

def j_P(punkte, f, e=""):
    return pfad("M" + "L".join(f"{r_(float(a))} {r_(float(b))}" for a, b in punkte) + "Z", f, e)

def j_stern(x, y, r, f="#FFF1C2", e=""):
    return pfad(f"M{x} {y-r}Q{x} {y} {x+r} {y}Q{x} {y} {x} {y+r}Q{x} {y} {x-r} {y}Q{x} {y} {x} {y-r}Z", f, e)

# ---------------- Zeit und Tagesablauf ----------------
def j_hahn(x, y, s=1):
    """Hahn, kräht nach links; Füße bei (x, y)"""
    o = ""
    # Sichelfedern des Schwanzes
    for d, f in (("M14 -40C20 -100 78 -112 88 -48C72 -84 46 -74 34 -34Z", "#1F5F5A"), ("M16 -36C34 -84 90 -76 82 -18C74 -52 52 -54 34 -26Z", "#2C8C8C"), ("M14 -32C40 -60 82 -44 66 0C62 -26 46 -34 26 -20Z", "#24456E"), ("M10 -38C8 -86 44 -112 66 -92C40 -94 28 -70 30 -34Z", "#2F7D62")):
        o += pfad(d, f)
    for bx in (-8, 12):
        o += linie(f"M{bx} -18L{bx-1} -3", GELB_D, 5) + linie(f"M{bx-1} -3L{bx-14} 0M{bx-1} -3L{bx-5} 2M{bx-1} -3L{bx+9} 1", GELB_D, 4)
    k = pfad("M-34 -78C-28 -94 -10 -92 -6 -74C0 -58 16 -52 34 -48C40 -20 16 -12 -4 -14C-30 -18 -42 -36 -40 -56Z", "#D9632A")
    o += k + in_form(k, pfad("M-50 -36C-20 -14 20 -16 50 -36V0H-50Z", "#A8421F"))
    # Halsbehang
    o += pfad("M-36 -84C-20 -96 -4 -86 -4 -68C0 -58 6 -52 14 -50L2 -46L0 -38L-10 -48L-14 -38L-22 -52L-30 -44L-32 -58C-40 -64 -40 -76 -36 -84Z", GELB) + pfad("M-18 -90C-8 -84 -4 -78 -4 -68C0 -58 6 -52 14 -50L2 -46L0 -38L-10 -48C-10 -64 -12 -78 -18 -90Z", GELB_D)
    fl = "M-16 -48C6 -58 30 -46 40 -34C30 -22 4 -18 -12 -30Z"
    o += pfad(fl, "#8A3420") + linie("M-6 -38Q12 -36 30 -32M-2 -30Q10 -27 20 -26", "#D9632A", 3)
    # Kamm, Kopf, offener Schnabel, Kehllappen
    o += pfad("M-40 -94C-46 -108 -36 -112 -32 -104C-32 -118 -20 -118 -20 -106C-14 -116 -4 -110 -10 -100C-4 -102 -2 -94 -10 -90L-34 -88Z", ROT)
    o += kreis(-24, -84, 15, "#E2782F") + pfad("M-36 -90L-58 -102L-37 -83Z", GELB) + pfad("M-37 -82L-53 -77L-34 -76Z", GELB_D)
    o += pfad("M-34 -76C-42 -62 -36 -54 -30 -58C-24 -62 -26 -70 -28 -76Z", ROT_D) + kreis(-27, -87, 3.6, "#241815") + kreis(-28, -88, 1.2, "#fff")
    return g(o, x, y, s)

def j_eule(x, y, s=1):
    """Waldkauz von vorn; Füße bei (x, y)"""
    o = ""
    k = pfad("M-36 -40C-40 -86 -22 -102 0 -102C22 -102 40 -86 36 -40C34 -14 18 -4 0 -4C-18 -4 -34 -14 -36 -40Z", "#A87248")
    o += pfad("M-12 -10L-16 12L0 6L16 12L12 -10Z", "#70482C") + k + in_form(k, ell(0, -30, 25, 32, "#E9C99A") + "".join(linie(f"M{a} {b}l4 5 4 -5", "#A87248", 3) for a, b in ((-16, -46), (8, -46), (-4, -34), (-18, -24), (10, -24), (-4, -14))) + rect(14, -120, 40, 130, "#3B2416", 0, 'opacity=".18"'))
    o += pfad("M-35 -56C-46 -34 -40 -12 -22 -6C-24 -24 -22 -42 -35 -56Z", "#8A5A36") + pfad("M35 -56C46 -34 40 -12 22 -6C24 -24 22 -42 35 -56Z", "#70482C")
    o += linie("M-37 -40l10 8M-36 -28l10 8M37 -40l-10 8M36 -28l-10 8", "#E9C99A", 3)
    o += pfad("M-32 -74C-32 -94 -8 -92 0 -80C8 -92 32 -94 32 -74C32 -56 14 -50 0 -52C-14 -50 -32 -56 -32 -74Z", "#F1D9B0")
    for a in (-14, 14):
        o += kreis(a, -72, 11.5, "#FFF6E0") + kreis(a, -72, 8, "#F0A02C") + kreis(a, -72, 5.6, "#241815") + kreis(a-2, -75, 2, "#fff")
    o += pfad("M-5 -66H5C5 -58 2 -54 0 -52C-2 -54 -5 -58 -5 -66Z", GELB_D) + linie("M-30 -86Q-14 -96 -2 -82M30 -86Q14 -96 2 -82", "#70482C", 4)
    for a in (-13, 13):
        o += "".join(ell(a+d, -2, 3.6, 8, "#E8B24A", d*4) for d in (-7, 0, 7))
    return g(o, x, y, s)

def j_schlafkopf(x, y, s=1, haut=2, haar="schwarz"):
    h, hd = HAUT[haut]; k, kd = HAAR[haar]
    o = kreis(-50, 6, 11, h) + pfad("M-52 -10C-52 -76 52 -76 52 -10C52 30 28 54 0 54C-28 54 -52 30 -52 -10Z", h)
    o += linie("M-28 0Q-19 9 -10 0M10 0Q19 9 28 0", "#3A2430", 5) + ell(-32, 18, 9, 6, "#F0806A", 0, 'opacity=".5"') + ell(32, 18, 9, 6, "#F0806A", 0, 'opacity=".5"') + linie("M-9 30Q0 37 9 30", "#8A3A36", 4.5)
    o += "".join(kreis(a, b, c, k) for a, b, c in ((-44, -30, 20), (-24, -50, 24), (4, -58, 25), (30, -48, 24), (48, -26, 19)))
    return g(o, x, y, s, -14)

def j_fenster(x, y, himmel, inhalt, rahmen=CREME):
    return rect(x-5, y-5, 72, 80, rahmen, 8) + rect(x, y, 62, 70, himmel, 4) + in_form(rect(x, y, 62, 70, "#000", 4), inhalt) + rect(x+28.5, y, 5, 70, rahmen) + rect(x, y+32, 62, 5, rahmen) + rect(x-10, y+72, 82, 9, SAND, 4)

@bild("zeit-kalender", (180, 0, 600, 540))
def zeit_kalender():
    d, v = verlauf([(0, "#F79A8E", 1), (.2, "#FFC9A0", 1), (.4, "#A9DCF5", 1), (.6, "#8FC4F2", 1), (.8, "#3D4F94", 1), (1, "#1B2458", 1)], "waagerecht")
    o = d + rect(0, 0, B, H, v)
    z = random.Random(11)
    o += "".join(kreis(z.randint(730, 950), z.randint(12, 250), z.choice((1.8, 2.4, 3.2)), "#FFF1C2") for _ in range(30)) + j_stern(902, 66, 13) + j_stern(812, 40, 9) + j_stern(930, 190, 8)
    # Sonnenbogen: Morgen, Mittag, Abend/Nacht
    o += linie("M240 120C290 70 390 58 480 58C576 58 700 80 748 148", "#FFF8E6", 6, 'stroke-dasharray="2 17" opacity=".95"')
    sx, sy = 246, 152
    o += schein(sx, sy, 160, "#FFE08A", .9) + "".join(linie(f"M{sx+cos(a)*56:.0f} {sy+sin(a)*56:.0f}L{sx+cos(a)*(74 if i%2 else 86):.0f} {sy+sin(a)*(74 if i%2 else 86):.0f}", "#FFD35C", 9) for i, a in enumerate([pi*(.875 + .125*k) for k in range(10)])) + kreis(sx, sy, 46, "#FF9F45") + kreis(sx, sy, 33, "#FFC456")
    o += schein(480, 60, 135, "#FFF3B0", .95) + "".join(j_P([(480+cos(a-.13)*40, 62+sin(a-.13)*40), (480+cos(a)*56, 62+sin(a)*56), (480+cos(a+.13)*40, 62+sin(a+.13)*40)], "#FFC23C") for a in [2*pi*k/12 for k in range(12)]) + kreis(480, 62, 34, "#FFC93F") + kreis(474, 56, 24, "#FFDD6E")
    o += schein(712, 138, 120, "#C9D6FF", .6) + g(pfad("M726 96C684 100 674 164 718 184C742 196 772 182 782 162C746 174 712 150 714 124C715 112 719 102 726 96Z", "#FFF0BC") + kreis(702, 150, 6, "#EBD590") + kreis(723, 171, 4, "#EBD590"), -14, 0)
    o += wolke(326, 66, .66, "#FFFFFF", .95) + wolke(622, 68, .5, "#EAF4FF", .85) + wolke(68, 80, .8, "#FFE3D2", .9)
    # Hügel: links warm, rechts kühl
    d2, v2 = verlauf([(0, "#E8A06A", 1), (.3, "#9CCB7E", 1), (.62, "#6CB486", 1), (1, "#25506A", 1)], "waagerecht")
    o += d2 + huegel(372, v2, 26, 2.2)
    for x, y, s, f, f2 in ((58, 436, 1.0, "#E58B4E", "#C96B36"), (133, 452, .72, "#5FA873", "#3F8660"), (838, 448, .82, "#2F6A70", "#214F5E"), (914, 432, 1.05, "#2A5868", "#1D4355")):
        o += laubbaum(x, y, s, f, f2, "#FFFFFF33") if x < 500 else tanne(x, y, s, f, f2)
    d3, v3 = verlauf([(0, "#86B95C", 1), (.55, "#58A468", 1), (1, "#1F4A55", 1)], "waagerecht")
    o += d3 + rect(-10, 476, 980, 80, v3)
    # Schornstein
    o += rect(586, 118, 40, 80, "#B5543F") + rect(608, 118, 18, 80, "#964232") + rect(580, 108, 52, 16, CREME, 4)
    o += "".join(kreis(a, b, c, "#FFFFFF", f'opacity="{d_}"') for a, b, c, d_ in ((612, 90, 11, .8), (628, 72, 14, .6), (650, 58, 17, .4)))
    # Dach mit Ziegeln
    dach = j_P([(174, 240), (480, 100), (786, 240), (786, 256), (174, 256)], "#D9503C")
    z = ""
    for i in range(9):
        yy = 116 + i*17
        z += linie(f"M{150+(i%2)*16} {yy}" + "q16 24 32 0" * 22, "#B93F31", 3.5)
    o += dach + in_form(dach, z + rect(480, 60, 340, 220, "#3B1F45", 0, 'opacity=".2"'))
    o += linie("M174 241L480 101L786 241", "#8F2F2A", 13) + linie("M176 236L480 97", "#F27A5E", 5)
    # Giebelfenster mit Katze im Licht
    o += kreis(480, 188, 37, CREME) + kreis(480, 188, 29, "#FFD978") + in_form(kreis(480, 188, 29, "#000"), pfad("M462 222C458 196 466 188 474 190L472 172L482 180H490L499 172L498 192C508 200 506 214 502 222Z", "#5A3B50") + kreis(481, 190, 2.5, "#FFD978") + kreis(492, 190, 2.5, "#FFD978")) + linie("M480 159V217M451 188H509", CREME, 5) 
    # Hauswand und Zimmer
    o += rect(192, 250, 576, 232, CREME) + rect(708, 250, 60, 232, SAND)
    o += rect(180, 246, 600, 17, "#8F2F2A", 6) + rect(180, 246, 600, 6, "#B9463A", 3)
    xs = (206, 390, 574)
    wand = (("#FFC7AE", "#F5AE95"), ("#C4EBD6", "#A8DCC0"), ("#4A549A", "#3C4584"))
    boden = (("#D99A5C", "#BE7F46"), ("#D99A5C", "#BE7F46"), ("#6E5578", "#5A4466"))
    for i, x in enumerate(xs):
        o += rect(x, 270, 180, 200, wand[i][0]) + rect(x, 270, 180, 12, wand[i][1]) + rect(x, 442, 180, 28, boden[i][0]) + rect(x, 442, 180, 6, boden[i][1])
    # ---- Zimmer 1: Aufstehen
    for k in range(6): o += rect(218+k*30, 282, 9, 160, "#FFD6C2")
    o += j_fenster(220, 292, "#FF9F7A", rect(215, 330, 80, 50, "#FFC27A") + kreis(252, 345, 17, "#FFE27A") + ell(236, 368, 50, 18, "#8FB56A") + ell(290, 372, 40, 18, "#739E58"))
    # Bett, zurückgeschlagen
    o += rect(206, 378, 14, 76, HOLZ_D, 5) + rect(212, 408, 78, 24, "#FFFDF6", 9) + ell(232, 406, 22, 11, "#FFFDF6") + pfad("M240 420C244 404 262 398 276 402C292 400 298 410 294 422L296 446C288 440 280 450 270 444C262 450 250 444 246 436Z", "#F58A2C") + pfad("M276 402C292 400 298 410 294 422L296 446C288 440 282 448 276 446Z", ORANGE_D) + linie("M242 418C256 408 274 412 292 418M250 432C262 426 278 430 292 434", "#FFD08A", 4) + rect(214, 432, 78, 12, HOLZ) + rect(220, 444, 8, 14, HOLZ_D) + rect(278, 444, 8, 14, HOLZ_D)
    o += schatten(334, 461, 38, 6)
    o += mensch(334, 380, .47, 1, "braun", "locken", (GELB, GELB_D), ((-92, -108, -96, -188), (92, -108, 96, -188)), mund="offen", hose=(BLAU, BLAU_D))
    o += linie("M368 300l10 -8M371 316l12 -2M299 300l-9 -8", "#E9705A", 4)
    # Wecker auf Hocker
    o += rect(362, 420, 26, 8, HOLZ_D, 3) + rect(366, 426, 5, 28, HOLZ_D) + rect(379, 426, 5, 28, HOLZ_D) + kreis(367, 401, 6, GELB) + kreis(383, 401, 6, GELB) + kreis(375, 410, 12, ROT) + kreis(375, 410, 8.5, CREME) + linie("M375 410V404M375 410H380", NACHT, 2.5)
    # ---- Zimmer 2: Essen
    o += linie("M480 270V296", NACHT, 3) + schein(480, 320, 66, "#FFF3A8", .9) + pfad("M458 312C460 296 500 296 502 312Z", ROT) + ell(480, 313, 9, 6, "#FFE9A0")
    o += rect(400, 298, 40, 7, HOLZ, 3) + rect(404, 282, 11, 16, TUERKIS, 3) + rect(418, 286, 14, 12, GELB, 4)
    o += kreis(546, 306, 19, HOLZ_D) + kreis(546, 306, 15, CREME) + linie("M546 306V296M546 306H554", NACHT, 3)
    o += mensch(436, 420, .5, 3, "schwarz", "kurz", (TUERKIS, TUERKIS_D), ((-70, -26, -40, -6), (78, -44, 66, -92)), kind=False, blick=.5)
    o += linie("M469 374L478 357", METALL_D, 4) + ell(480, 354, 5, 7, METALL, 35)
    o += mensch(522, 426, .47, 0, "rot", "zoepfe", (LILA, LILA_D), ((-70, -26, -46, -6), (70, -26, 46, -6)), blick=-.6)
    o += rect(392, 418, 176, 13, "#C98A4E", 6) + pfad("M398 428H562L558 446H402Z", ROT) + "".join(rect(406+k*22, 428, 11, 18, ROT_H) for k in range(7)) + rect(404, 444, 10, 16, HOLZ_D) + rect(546, 444, 10, 16, HOLZ_D)
    o += ell(436, 416, 24, 6, "#FFFDF6") + ell(522, 416, 24, 6, "#FFFDF6") + pfad("M459 397H501V408C501 422 459 422 459 408Z", BLAU) + pfad("M486 397H501V408C501 418 492 420 486 420Z", BLAU_D) + ell(480, 397, 22, 6, BLAU_H) + ell(480, 397, 17, 3.5, "#F2A43C") + linie("M473 386q-7 -8 0 -16t0 -16M490 384q-6 -7 0 -14t0 -12", "#FFFFFF", 3.5, 'opacity=".9"')
    # ---- Zimmer 3: Schlafen
    o += j_fenster(668, 292, "#1B2458", kreis(712, 312, 13, "#FFF0BC") + kreis(718, 307, 11, "#1B2458") + j_stern(682, 312, 6) + j_stern(690, 348, 5) + j_stern(718, 342, 4), "#C9C3E8")
    o += schein(602, 372, 78, "#FFD978", .7)
    o += rect(584, 402, 28, 6, "#8A5A6A", 3) + rect(588, 406, 5, 48, "#6E4460") + rect(603, 406, 5, 48, "#6E4460") + rect(595, 386, 6, 16, "#C9C3E8") + pfad("M585 388L589 366H607L611 388Z", GELB) + pfad("M598 366H607L611 388H598Z", GELB_D)
    o += rect(742, 360, 16, 96, "#7A4A5E", 6) + rect(614, 418, 140, 26, "#E9E6F5", 8) + rect(620, 442, 132, 10, "#7A4A5E") + rect(622, 450, 9, 12, "#5A3348") + rect(738, 450, 9, 12, "#5A3348")
    o += ell(714, 405, 32, 16, "#FFFDF6", -8)
    o += j_schlafkopf(708, 388, .52)
    decke = "M614 430C616 404 636 396 660 400C682 390 704 400 716 412C736 414 744 422 744 436V446H614Z"
    o += pfad(decke, "#6C8FE0") + in_form(pfad(decke, "#000"), rect(610, 428, 150, 20, "#4C6CC0") + "".join(j_stern(a, b, 7, "#FFE9A8") for a, b in ((632, 416), (662, 424), (688, 410), (712, 428), (646, 438), (728, 440), (676, 440)))) + linie("M664 402C690 394 706 408 718 414", "#FFFDF6", 7)
    # Teddy an der Decke
    o += kreis(654, 384, 7, "#B87A48") + kreis(678, 384, 7, "#B87A48") + kreis(666, 394, 15, "#C98F58") + ell(666, 399, 7, 6, "#F1D3A8") + kreis(666, 396, 2.5, "#3A241B") + kreis(660, 390, 2, "#3A241B") + kreis(672, 390, 2, "#3A241B") + ell(668, 410, 13, 9, "#C98F58")
    o += wort("z", 648, 368, 32, "#FFFFFF") + wort("z", 630, 342, 24, "#D6D2F0") + wort("z", 644, 318, 18, "#B9B4E0")
    # Trennwände, Sockel, Schattenkanten
    for x in (386, 570): o += rect(x, 262, 9, 208, "#E2C79A") + rect(x, 262, 4, 208, "#FFF8EA")
    o += rect(206, 262, 548, 8, "#1B2440", 0, 'opacity=".12"') + rect(182, 470, 596, 20, "#C9855A", 6) + rect(182, 482, 596, 8, "#A5663F", 3)
    # Dach-Gäste
    o += j_hahn(348, 163, .92) + j_eule(640, 175, .9)
    o += linie("M284 72l-17 -5M287 60l-13 -13", "#FFFFFF", 4.5)
    # Vorgarten
    for x in range(-6, 180, 30): o += pfad(f"M{x} 540V490L{x+9} 478L{x+18} 490V540Z", CREME)
    for x in range(792, 970, 30): o += pfad(f"M{x} 540V490L{x+9} 478L{x+18} 490V540Z", "#8D96C4")
    o += rect(-10, 500, 182, 9, SAND) + rect(790, 500, 180, 9, "#6E78A8")
    o += busch(184, 524, .8, "#58A468", "#3C8455") + busch(778, 524, .8, "#2F6A62", "#21514E")
    o += "".join(blume(x, 540, h, .7, f, GELB, 6, n) for x, h, f, n in ((232, 46, ROT, -8), (262, 34, "#FFFFFF", 6), (148, 52, "#F29BBE", 4), (720, 36, "#C9B8F0", 5)))
    o += kreis(838, 508, 4, "#FFF29A") + schein(838, 508, 16, "#FFF29A") + kreis(884, 470, 3, "#FFF29A") + schein(884, 470, 13, "#FFF29A")
    return o

# ---------------- Meine Lebensgeschichte ----------------
def j_klammer(x, y, f=HOLZ_H, f2=HOLZ):
    return rect(x-9, y-24, 8, 52, f, 4) + rect(x+1, y-24, 8, 52, f2, 4) + rect(x-12, y-2, 24, 7, "#8E98A4", 3) + kreis(x, y+1.5, 4, METALL_D)

def j_foto(x, y, w, inhalt, klam=(HOLZ_H, HOLZ), zeichen=""):
    """Sofortbild, oben Mitte bei (x, y) an der Klammer; Bildfläche 164 × 172"""
    o = rect(-86, 14, 184, 228, "#5A2A3A", 8, 'opacity=".16"') + rect(-92, 4, 184, 228, "#FFFDF8", 8)
    o += in_form(rect(-82, 14, 164, 176, "#000", 4), g(inhalt, -82, 14))
    o += in_form(rect(-82, 14, 164, 176, "#000", 4), pfad("M20 14H62L-18 190H-60Z", "#FFFFFF", 'opacity=".12"'))
    o += rect(-92, 222, 184, 10, "#EFE4D4", 5)
    o += zeichen
    return g(o + j_klammer(0, 8, *klam), x, y, 1, w)

def j_herz(x, y, s, f):
    return g(pfad("M0 22C-34 -2 -22 -28 -2 -15L0 -13L2 -15C22 -28 34 -2 0 22Z", f), x, y, s)

def j_baby():
    d, v = verlauf([(0, "#BFE6F2", 1), (1, "#E4F4EA", 1)]); o = d + rect(0, 0, 164, 176, v)
    o += kreis(26, 30, 7, "#FFFFFF") + kreis(140, 52, 5, "#FFFFFF") + j_stern(134, 24, 12, "#FFD35C")
    # Decke
    o += pfad("M-4 134C40 120 120 122 170 136V180H-4Z", "#F7B7C4") + pfad("M-4 156C50 142 116 146 170 160V180H-4Z", "#EE9AAC")
    # Körper im Strampler
    k = pfad("M50 106C58 94 106 94 114 106C126 122 126 142 116 150H48C38 140 38 122 50 106Z", GELB)
    o += k + in_form(k, rect(94, 80, 50, 90, GELB_D))
    h, hd = HAUT[1]
    # Beinchen und Ärmchen
    for a, f, m in ((48, GELB, 1), (116, GELB_D, -1)):
        o += linie(f"M{a+6*m} 140Q{a-12*m} 148 {a+4*m} 158", f, 20) + ell(a+16*m, 159, 12, 9, h if m > 0 else hd, -18*m)
        o += linie(f"M{a+6*m} 112Q{a-14*m} 114 {a-14*m} 96", f, 16) + kreis(a-14*m, 92, 9.5, h if m > 0 else hd)
    o += linie("M59 156q3 4 0 8M99 156q-3 4 0 8", "#B9774F", 2.5) + linie("M68 104Q82 116 96 104", "#FFF3DC", 5) + kreis(82, 126, 3, CREME) + kreis(82, 140, 3, CREME)
    # Kopf
    kopf = ell(82, 64, 45, 42, h)
    o += kreis(37, 68, 9, h) + kreis(127, 68, 9, hd) + kopf + in_form(kopf, ell(134, 74, 34, 50, hd))
    o += linie("M82 24C76 6 96 2 96 14C96 20 88 20 88 14", "#8A5A36", 5)
    o += ell(66, 62, 5, 6.5, "#2A2230") + ell(98, 62, 5, 6.5, "#2A2230") + kreis(64.5, 59.5, 1.8, "#fff") + kreis(96.5, 59.5, 1.8, "#fff")
    o += ell(54, 78, 9, 6, "#F0806A", 0, 'opacity=".5"') + ell(110, 78, 9, 6, "#F0806A", 0, 'opacity=".5"')
    # Schnuller
    o += ell(82, 86, 17, 11, TUERKIS) + ell(82, 86, 10, 6, "#7CCBC8") + linie("M75 92C74 104 90 104 89 92", TUERKIS_D, 4)
    return o

def j_dreirad():
    d, v = verlauf([(0, "#A9D8F5", 1), (1, "#E6F4E0", 1)]); o = d + rect(0, 0, 164, 176, v)
    o += kreis(136, 28, 17, "#FFD35C") + wolke(40, 34, .42) + ell(30, 158, 100, 34, "#9CCB7E") + ell(150, 162, 90, 34, "#86B95C") + rect(0, 156, 164, 24, "#E9C99A") + rect(0, 156, 164, 5, "#D9B07A")
    def rad(x, y, r, dunkel="#2E3550"):
        return kreis(x, y, r, dunkel) + kreis(x, y, r*.68, METALL_D) + "".join(linie(f"M{x} {y}l{cos(a)*r*.66:.1f} {sin(a)*r*.66:.1f}", "#8E98A4", 2.5) for a in [i*pi/4 for i in range(8)]) + kreis(x, y, r*.2, ROT)
    o += schatten(84, 163, 66, 6)
    o += rad(52, 144, 17, "#1C2238") + rad(36, 147, 18)
    # Rahmen: hinten Trittbrett, vorn Gabel mit Lenker
    o += linie("M38 147L66 128L104 118", ROT, 9) + linie("M50 144L66 128", ROT_D, 8)
    # Kind: hinteres Bein, Rumpf, Kopf, vorderes Bein
    h, hd = HAUT[3]
    o += linie("M72 112L100 118L108 142", "#2F5A8C", 13)
    o += linie("M116 133L122 76", ROT, 8) + linie("M116 133L121 90", ROT_D, 4)
    o += pfad("M48 118C46 88 54 76 70 76C86 76 94 90 90 118C78 124 60 124 48 118Z", GELB) + pfad("M74 77C86 80 94 92 90 118C84 121 78 122 74 122C80 104 80 90 74 77Z", GELB_D)
    o += rect(50, 116, 38, 9, NACHT, 4) + linie("M70 118L104 108L112 136", BLAU, 14) + ell(116, 141, 12, 7, NACHT, 8)
    o += rad(118, 138, 25) + kreis(118, 138, 5, GELB) + rect(106, 140, 18, 6, NACHT_D, 3)
    o += linie("M70 92L94 100L116 78", GELB, 12) + kreis(119, 75, 8, h) + linie("M110 72L134 74", NACHT, 7) + kreis(136, 74, 5, ROT)
    o += g(j_kopf(3, "schwarz", "kurz"), 72, 54, .5)
    # Helm
    o += pfad("M44 45C44 8 100 8 102 45C84 36 62 36 44 45Z", TUERKIS) + pfad("M78 18C96 22 103 34 102 45C96 41 90 39 84 39C88 30 86 24 78 18Z", TUERKIS_D) + linie("M56 26Q64 20 72 19", "#9CDCD6", 4)
    # Wimpel
    o += linie("M38 140L20 80", "#8A5030", 3) + j_P([(20, 78), (44, 82), (24, 96)], "#F58A2C")
    return o

def j_kopf(haut, haar, frisur, brille=None):
    """nur der Kopf aus mensch(), Mitte bei (0, 0)"""
    t = mensch(0, 0, 1, haut, haar, frisur, brille=brille)
    m = '<g transform="translate(0 -146)" >'
    return "<g>" + t[t.rindex(m)+len(m):-len("</g></g>")] + "</g>"

def j_schulkind():
    o = rect(0, 0, 164, 176, "#FFE3A3")
    o += "".join(pfad(f"M82 80L{82+cos(a-.13)*200:.0f} {80+sin(a-.13)*200:.0f}L{82+cos(a+.13)*200:.0f} {80+sin(a+.13)*200:.0f}Z", "#FFEFC4") for a in [i*pi/5 for i in range(10)])
    o += rect(0, 162, 164, 20, "#E9A45C")
    # Ranzen hinter dem Kind
    o += rect(30, 96, 40, 66, TUERKIS_D, 14)
    o += mensch(66, 136, .46, 0, "rot", "zoepfe", (GRUEN, GRUEN_D), ((-72, 4, 66, -20), (104, -16, 136, -44)), hose=None)
    o += linie("M46 112Q42 134 50 160", TUERKIS, 7) + rect(50, 160, 36, 20, "#3B5FB8")
    # Schultüte: Spitze unten, Krepp oben
    krepp = pfad("M90 62C82 44 96 38 104 46C106 28 126 28 128 44C140 34 154 46 144 60C152 66 146 76 138 74L96 72Z", "#F58AB0")
    o += krepp + in_form(krepp, rect(122, 20, 60, 70, "#DD6C92"))
    tue = pfad("M90 68L146 72L104 174Z", "#5C8BE4")
    o += tue + in_form(tue, j_P([(122, 60), (160, 60), (104, 180)], BLAU_D) + linie("M86 98L150 80M92 126L146 110M94 152L132 140", "#FFFFFF", 6, 'opacity=".55"') + j_stern(108, 92, 11, "#FFE27A") + j_stern(122, 118, 9, "#FFE27A") + kreis(105, 118, 5, "#F58AB0"))
    o += linie("M90 69L146 73", GELB, 8) + linie("M110 72C104 88 96 92 92 104M112 72C118 86 128 90 130 98", GELB, 4)
    h, hd = HAUT[0]
    o += kreis(98, 122, 8.5, h) + kreis(130, 116, 8.5, hd)
    o += "".join(rect(a, b, 6, 6, f, 1, f'transform="rotate(30 {a} {b})"') for a, b, f in ((18, 30, ROT), (144, 22, TUERKIS), (24, 70, BLAU), (150, 140, ROT), (16, 128, GRUEN), (120, 14, LILA)))
    return o

def j_mini(x, y, s, haut, haar, kleid, lang=False, tuch=None, brille=False, glatze=False):
    h, hd = HAUT[haut]; k, kd = HAAR[haar]; f, fd = kleid
    o = ell(0, -138, 62, 70, kd) if lang else ""
    o += pfad("M-66 100C-70 -30 -54 -86 0 -86C54 -86 70 -30 66 100Z", f) + pfad("M16 -84C56 -74 70 -30 66 100H24C34 30 30 -30 16 -84Z", fd) + rect(-15, -104, 30, 30, hd, 10)
    if tuch: o += ell(0, -136, 66, 76, tuch)
    o += kreis(0, -146, 52, h) + pfad("M20 -194C62 -176 62 -116 20 -98C40 -124 42 -170 20 -194Z", hd)
    if tuch: o += pfad("M-52 -150C-50 -214 50 -214 52 -150C30 -186 -30 -186 -52 -150Z", tuch)
    elif not glatze: o += pfad("M-54 -146C-64 -220 64 -220 54 -146C44 -172 30 -180 8 -188C-14 -172 -36 -172 -54 -146Z", k)
    else: o += pfad("M-52 -150C-58 -170 -44 -182 -38 -184C-44 -170 -44 -158 -44 -148ZM52 -150C58 -170 44 -182 38 -184C44 -170 44 -158 44 -148Z", k)
    o += ell(-18, -146, 6, 8, "#2A2230") + ell(18, -146, 6, 8, "#2A2230") + pfad("M-17 -122H17C13 -102 -13 -102 -17 -122Z", "#7A2A2E")
    if brille: o += "".join(f'<circle cx="{a}" cy="-146" r="15" fill="none" stroke="{NACHT}" stroke-width="5"/>' for a in (-19, 19))
    return g(o, x, y, s)

def j_rahmen(x, y, w, h, f, f2, bg, inhalt, nagel=True):
    o = linie(f"M{x+w*.25} {y}L{x+w/2} {y-24}L{x+w*.75} {y}", "#8A5A5A", 2.5) + kreis(x+w/2, y-24, 4.5, "#8E98A4") if nagel else ""
    o += rect(x+5, y+8, w, h, "#5A2A3A", 8, 'opacity=".14"') + rect(x, y, w, h, f, 8) + rect(x+w-10, y+4, 10, h-4, f2, 4) + rect(x+10, y+10, w-20, h-20, bg, 3)
    return o + in_form(rect(x+10, y+10, w-20, h-20, "#000", 3), inhalt)

@bild("lebensgeschichte", (180, 0, 600, 540))
def lebensgeschichte():
    d, v = verlauf([(0, "#FBC3BC", 1), (1, "#FFE4CF", 1)]); o = d + rect(0, 0, B, H, v)
    for k in range(9):
        for i in range(17):
            o += kreis(i*60 + (k % 2)*30, 40 + k*52, 4, "#FFFFFF", 'opacity=".5"')
    o += schein(480, 220, 390, "#FFF3D6", .95)
    # Familienbilder an der Wand
    o += j_rahmen(22, 118, 150, 128, HOLZ, HOLZ_D, "#BDEAD1", ell(97, 250, 90, 36, "#8FC98F")
        + j_mini(62, 214, .34, 3, "schwarz", (LILA, LILA_D), True) + j_mini(132, 212, .34, 0, "blond", (TUERKIS, TUERKIS_D), tuch="#E9708A") + j_mini(97, 228, .28, 2, "braun", (GELB, GELB_D), True))
    o += j_rahmen(46, 292, 112, 104, "#5C8BE4", BLAU_D, "#FFF3DC", j_mini(80, 376, .27, 1, "grau", (ROT, ROT_D), True, brille=True) + j_mini(125, 378, .27, 1, "grau", (GRUEN, GRUEN_D), glatze=True))
    o += j_rahmen(786, 112, 152, 128, "#F58A72", ROT_D, "#BFE3F5", ell(862, 244, 90, 34, "#9CCB7E")
        + j_mini(832, 210, .37, 4, "schwarz", (ORANGE, ORANGE_D)) + j_mini(893, 222, .27, 4, "schwarz", (BLAU, BLAU_D), True) + j_mini(868, 236, .21, 3, "schwarz", (GRUEN, GRUEN_D)))
    o += j_rahmen(808, 290, 110, 100, GELB, GELB_D, "#E9DDF5", j_mini(840, 372, .27, 0, "rot", (TUERKIS, TUERKIS_D), True) + j_mini(884, 382, .2, 0, "blond", (ROT, ROT_D)) + kreis(894, 320, 8, "#F9BC3C"))
    # Lichterkette
    o += linie("M-10 14Q110 66 240 24Q360 70 480 26Q600 70 720 24Q850 66 970 14", "#7A4A5E", 3)
    for i, (x, y) in enumerate(((30, 30), (80, 44), (140, 44), (196, 36), (262, 32), (312, 45), (362, 47), (426, 40), (502, 34), (552, 46), (604, 47), (664, 40), (742, 30), (796, 43), (856, 44), (916, 32))):
        f = ("#FFD35C", "#FF9F7A", "#FFF29A", "#9FE0C0")[i % 4]
        o += schein(x, y+14, 24, f, .85) + rect(x-4, y, 8, 8, "#7A4A5E", 2) + ell(x, y+15, 7.5, 10, f) + ell(x-2.5, y+11, 2.5, 3.5, "#FFFFFF")
    # Fotoschnur
    o += linie("M-10 62C200 100 320 96 480 92C640 96 760 100 970 62", "#A5672F", 5) + linie("M-10 60C200 98 320 94 480 90C640 94 760 98 970 60", "#E9B97A", 2)
    o += j_foto(286, 87, -5, j_baby(), ("#F58A72", ROT), j_herz(0, 207, .55, "#F58A72")) + j_foto(480, 92, 1.5, j_dreirad(), (HOLZ_H, HOLZ), j_stern(0, 207, 13, GELB)) + j_foto(674, 87, 5, j_schulkind(), ("#8FD3AE", GRUEN), "".join(wort("1", 0, 219, 34, BLAU) for _ in range(1)))
    # Kommode
    o += rect(-10, 468, 980, 80, "#C9855A") + rect(-10, 468, 980, 14, "#E3A876") + rect(-10, 482, 980, 6, "#A5663F")
    for x in (60, 300, 540, 780): o += linie(f"M{x} 514q60 -8 130 0", "#B57048", 3)
    o += ell(480, 500, 250, 18, "#3B1420", 0, 'opacity=".2"')
    # Erinnerungskiste: Deckel lehnt hinten, Inhalt, Front
    o += g(rect(-60, -46, 120, 92, "#7FBFB4", 8) + rect(-50, -36, 100, 72, "#A9DCD2", 5) + j_herz(0, -2, .9, "#F58A72"), 672, 424, 1, 12)
    o += pfad("M322 410H632L646 424H308Z", "#3E8A88")
    # Teddy
    T, TD, TH = "#C58A52", "#A36D3A", "#F1D3A8"
    b = kreis(356, 334, 20, T) + kreis(436, 334, 20, TD) + kreis(356, 334, 10, TH) + kreis(436, 334, 10, "#D9B88E")
    b += ell(396, 436, 48, 52, T) + in_form(ell(396, 436, 48, 52, "#000"), rect(416, 370, 50, 130, TD)) + ell(396, 434, 25, 30, TH)
    ko = ell(396, 370, 48, 43, T); b += ko + in_form(ko, ell(450, 380, 36, 52, TD)) + ell(396, 388, 23, 18, TH) + ell(396, 379, 9, 7, "#4A2C1C") + linie("M396 385V394M396 394Q388 401 383 395M396 394Q404 401 409 395", "#4A2C1C", 3)
    b += kreis(378, 362, 5.5, "#2A1A14") + kreis(414, 362, 5.5, "#2A1A14") + kreis(376, 360, 2, "#fff") + kreis(412, 360, 2, "#fff") + ell(366, 379, 8, 5, "#F0806A", 0, 'opacity=".45"')
    b += j_P([(396, 414), (372, 402), (374, 426)], ROT) + j_P([(396, 414), (420, 402), (418, 426)], ROT_D) + kreis(396, 414, 7, ROT)
    b += linie("M356 412Q340 428 350 446", T, 23) + linie("M436 412Q452 428 444 446", TD, 23)
    o += g(b, 0, -4)
    # Rassel
    o += linie("M470 436L494 372", "#F9BC3C", 9) + kreis(498, 360, 23, "#8FD3AE") + in_form(kreis(498, 360, 23, "#000"), rect(504, 330, 30, 60, GRUEN) + linie("M470 360H526", CREME, 7)) + kreis(490, 351, 5, "#FFFFFF")
    # Kiste vorn
    front = pfad("M308 424H646L636 496Q634 504 624 504H330Q320 504 318 496Z", "#57AFA6")
    o += front + in_form(front, rect(560, 400, 100, 120, "#3E8A88") + rect(300, 424, 360, 10, "#8FD3C8")) + j_herz(477, 462, .9, CREME)
    o += rect(336, 452, 62, 24, CREME, 6) + j_stern(367, 464, 10, GELB) + "".join(kreis(x, 462, 5, f) for x, f in ((560, CREME), (584, "#FFD35C"), (608, "#F58A72")))
    # Babyschuhe auf der Kommode, in einem schläft eine Maus
    def schuh(x, y, f, f2, s=1, maus=False):
        t = ""
        if maus:
            t += ell(-4, -40, 19, 15, "#B9B4C4") + kreis(-18, -52, 9, "#B9B4C4") + kreis(-18, -52, 5, "#F5A9B8") + kreis(4, -55, 8, "#A29DB0") + linie("M-16 -40q4 4 8 0M-2 -42q4 4 8 0", "#3A2A36", 2.5) + kreis(-22, -34, 3.5, "#F58A9C")
        k = pfad("M-42 -34C-30 -26 -14 -26 -4 -32C4 -18 18 -16 32 -14C46 -12 52 -2 46 6H-40C-48 -4 -48 -22 -42 -34Z", f)
        t += k + in_form(k, rect(8, -50, 60, 70, f2)) + pfad("M-44 4H48C50 12 44 14 38 14H-36C-42 14 -46 10 -44 4Z", CREME) + linie("M-22 -24Q-6 -10 10 -18", CREME, 5) + kreis(-4, -17, 5, GELB) + linie("M-4 -17l-8 10M-4 -17l8 10", GELB, 3)
        if maus: t += linie("M-38 -26C-54 -20 -58 2 -46 10", "#F5A9B8", 4)
        return schatten(x+2, y+15*s, 48*s, 6) + g(t, x, y, s)
    o += schuh(284, 488, "#F58AA4", "#D96C88", 1.05, True) + schuh(232, 500, "#F58AA4", "#D96C88", 1.05)
    # Bauklötze mit Zahlen
    for x, y, f, f2, t in ((668, 458, BLAU, BLAU_D, "A"), (722, 458, ROT, ROT_D, "B"), (696, 414, GELB, GELB_D, "C")):
        o += rect(x, y, 44, 44, f, 6) + rect(x+32, y, 12, 44, f2, 4) + wort(t, x+20, y+33, 32, CREME)
    return o

# ---------------- Erfindungen ----------------
def j_holzrad(x, y, r):
    """Scheibenrad aus drei Brettern mit zwei Querleisten, Mitte (x, y)"""
    o = kreis(10, 3, r, "#6B3A1E")
    o += kreis(0, 0, r, "#C98A4C")
    form = kreis(0, 0, r, "#000")
    innen = rect(-r*.36, -r, r*.72, 2*r, "#DDA361") + rect(r*.36, -r, r, 2*r, "#B5763C")
    innen += linie(f"M{-r*.36} {-r}V{r}M{r*.36} {-r}V{r}", "#7A4522", 3.5)
    z = random.Random(5)
    for i in range(12):
        a, b = z.uniform(-.8, .8)*r, z.uniform(-.8, .6)*r; innen += linie(f"M{a:.0f} {b:.0f}q3 {r*.14:.0f} 0 {r*.28:.0f}", "#9C6030", 2.5, 'opacity=".6"')
    for yy in (-r*.56, r*.42): innen += rect(-r, yy, 2*r, r*.15, "#8A5030") + rect(-r, yy, 2*r, 4, "#A86C3C") + "".join(kreis(a*r, yy+r*.075, 3.5, "#4A2615") for a in (-.52, -.18, .18, .52))
    o += in_form(form, innen + pfad(f"M{r*.2} {-r}C{r*.95} {-r*.5} {r*.95} {r*.5} {r*.2} {r}H{r*1.2}V{-r}Z", "#3A1C0C", 'opacity=".18"'))
    o += f'<circle cx="0" cy="0" r="{r-3}" fill="none" stroke="#8A5030" stroke-width="6"/>' + linie(f"M{-r*.86} {-r*.3}A{r*.92} {r*.92} 0 0 1 {-r*.2} {-r*.9}", "#F2C58A", 4)
    o += kreis(0, 0, r*.22, "#7A4522") + kreis(0, 0, r*.15, "#B5763C") + rect(-r*.075, -r*.075, r*.15, r*.15, "#3A1C0C", 3)
    return g(o, x, y, 1, -8)

def j_presse(x, y):
    """Spindelpresse, Fuß bei (x, y), etwa 130 breit, 185 hoch"""
    H1, H2, H3 = "#B9763F", "#8F5326", "#DDA263"
    o = ""
    for a in (-58, 38):
        o += rect(a, -180, 20, 180, H1, 3) + rect(a+13, -180, 7, 180, H2) + rect(a-8, -10, 36, 10, H2, 3) + linie(f"M{a+6} -150v40M{a+9} -70v36", H3, 3)
    o += rect(-70, -190, 140, 24, H1, 5) + rect(-70, -174, 140, 8, H2, 3) + rect(-64, -187, 126, 4, H3, 2) + rect(-74, -198, 148, 10, H2, 4)
    o += rect(-40, -138, 80, 16, H1, 3) + rect(-40, -127, 80, 5, H2)
    # Schraubenspindel
    o += rect(-11, -168, 22, 84, "#A9B4BE") + rect(2, -168, 9, 84, "#7F8A96") + "".join(linie(f"M-13 {-118+i*7}L13 {-126+i*7}", "#59647A", 3) for i in range(4))
    o += linie("M4 -104L-78 -88", "#4A2C1C", 9) + kreis(-82, -87, 9, GELB) + kreis(-85, -90, 3, GELB_H) + kreis(0, -105, 13, "#59647A")
    # Tiegel, Karren mit Satz und Bogen
    o += rect(-32, -86, 64, 18, H1, 3) + rect(12, -86, 20, 18, H2)
    o += rect(-50, -52, 100, 16, H2, 3) + rect(-44, -60, 88, 9, "#59647A", 2) + pfad("M-34 -66H32L38 -58H-40Z", "#FFF8E8") + linie("M-26 -63H-4M4 -63H24", "#7A6A72", 2)
    o += rect(-60, -38, 118, 12, H1, 3)
    return g(schatten(0, 0, 84, 10) + o, x, y)

def j_birne(x, y):
    """Glühlampe, Mitte des Glaskolbens bei (x, y), Radius 92"""
    o = schein(0, 0, 230, "#FFE680", .95) + schein(0, 0, 140, "#FFF7C2", .9)
    for i in range(14):
        a = 2*pi*i/14 - pi/2
        if not (.25*pi < a < .75*pi): o += linie(f"M{cos(a)*114:.0f} {sin(a)*114:.0f}L{cos(a)*(140 if i%2 else 154):.0f} {sin(a)*(140 if i%2 else 154):.0f}", "#FFE58A", 9)
    glas = "M-34 100C-34 70 -92 52 -92 -4C-92 -55 -51 -94 0 -94C51 -94 92 -55 92 -4C92 52 34 70 34 100Z"
    o += pfad(glas, "#FFE27A") + in_form(pfad(glas, "#000"), schein(0, -6, 96, "#FFFFF0", 1) + pfad("M46 -96C110 -40 100 40 30 110H110V-100Z", "#F5A623", 'opacity=".34"'))
    # Glühfaden
    o += pfad("M-14 100L-10 52H10L14 100Z", "#FFF6D8", 'opacity=".85"') + linie("M-7 58L-30 4M7 58L30 4", "#A8742E", 4)
    faden = "M-30 4q5 -22 12 -4t12 0 12 0 12 0 12 4"
    o += linie(faden, "#FF9A2C", 10, 'opacity=".55"') + linie(faden, "#E2530F", 4.5) + schein(0, 0, 40, "#FFFFFF", .7)
    # Glanz
    o += linie("M-72 6C-78 -34 -54 -68 -20 -78", "#FFFFFF", 11, 'opacity=".9"') + kreis(-68, 28, 6, "#FFFFFF", 'opacity=".9"')
    # Gewinde und Kontakt
    o += rect(-38, 96, 76, 14, "#C3CCD3", 5)
    for i in range(4):
        o += rect(-35+i*1.5, 109+i*13, 70-i*3, 13, "#E9EDF0", 6) + rect(10, 109+i*13, 25-i*1.5, 13, "#A9B4BE", 5) + linie(f"M{-34+i*1.5} {119+i*13}L{34-i*1.5} {115+i*13}", "#8E98A4", 3)
    o += pfad("M-22 161H22L12 174H-12Z", "#3A3F55") + ell(0, 176, 9, 5, GELB_D)
    return g(o, x, y)

def j_telefon(x, y):
    """Wählscheibentelefon, Fuß bei (x, y)"""
    R, RD, RH = "#2FA79A", "#1F7A74", "#7FD6C8"
    o = schatten(0, 0, 80, 10)
    o += linie("M56 -28" + "c22 -2 24 20 8 18s-2 -24 14 -14s2 26 -10 18" , "#173E48", 4.5)
    k = "M-70 0C-70 -8 -54 -68 -40 -80C-30 -88 30 -88 40 -80C54 -68 70 -8 70 0Z"
    o += pfad(k, R) + in_form(pfad(k, "#000"), pfad("M24 -100C40 -60 50 -30 48 10H100V-100Z", RD)) + rect(-72, -6, 144, 10, RD, 4)
    # Gabel und Hörer
    o += rect(-36, -100, 12, 20, RD, 4) + rect(24, -100, 12, 20, RD, 4)
    hoer = "M-74 -92C-76 -116 -58 -124 -44 -120C-30 -112 30 -112 44 -120C58 -124 76 -116 74 -92C72 -82 48 -82 46 -92C44 -100 36 -102 28 -102H-28C-36 -102 -44 -100 -46 -92C-48 -82 -72 -82 -74 -92Z"
    o += pfad(hoer, R) + in_form(pfad(hoer, "#000"), rect(-80, -100, 170, 30, RD)) + linie("M-64 -106C-58 -114 -50 -114 -44 -110M-28 -109Q0 -106 24 -109", RH, 4)
    o += linie("M-56 -30C-52 -48 -46 -62 -38 -72", RH, 4)
    # Wählscheibe: zehn Löcher, Fingeranschlag
    o += kreis(0, -38, 38, CREME) + kreis(0, -38, 33, "#D7E0E4")
    for i in range(10):
        a = (60 - 30*i - 90)*pi/180
        o += kreis(cos(a)*23.5, -38+sin(a)*23.5, 5.6, "#1D4C55") + kreis(cos(a)*23.5-1, -39+sin(a)*23.5, 2, "#FFF8E8")
    o += kreis(0, -38, 11, CREME) + kreis(0, -38, 5, ROT)
    a = (120-90)*pi/180
    o += linie(f"M{cos(a)*19:.1f} {-38+sin(a)*19:.1f}L{cos(a)*39:.1f} {-38+sin(a)*39:.1f}", "#59647A", 5)
    return g(o, x, y)

def j_rakete(x, y, w=24):
    """Rakete, Düse bei (x, y), nach oben, um w geneigt"""
    o = schein(0, 34, 80, "#FFD35C", .9)
    o += pfad("M-18 4C-34 34 -12 46 -6 82C-2 56 6 70 4 96C22 66 14 56 18 46C24 58 24 62 26 68C36 40 30 20 18 4Z", "#F58A2C") + pfad("M-12 4C-20 28 -4 34 0 62C10 40 20 34 12 4Z", "#FFC93F") + pfad("M-6 4C-8 18 0 24 2 34C8 22 10 14 6 4Z", "#FFF4C4")
    o += pfad("M-24 -52C-50 -36 -52 -6 -50 10L-22 -8Z", ROT) + pfad("M24 -52C50 -36 52 -6 50 10L22 -8Z", ROT_D)
    o += rect(-17, -10, 34, 16, "#59647A", 4) + rect(2, -10, 15, 16, "#3A4258", 4)
    k = "M0 -168C28 -148 36 -106 32 -70L24 -8H-24L-32 -70C-36 -106 -28 -148 0 -168Z"
    o += pfad(k, "#F4F6F8") + in_form(pfad(k, "#000"), rect(10, -180, 40, 200, "#C9D2DC") + pfad("M-40 -130C-10 -120 10 -120 40 -130V-180H-40Z", ROT) + pfad("M10 -124C20 -125 30 -127 40 -130V-180H10Z", ROT_D) + rect(-40, -26, 80, 10, ROT))
    o += kreis(0, -90, 17, "#59647A") + kreis(0, -90, 12, "#7CC6F0") + kreis(-4, -94, 4, "#FFFFFF") + linie("M-22 -64Q-18 -40 -16 -24", "#FFFFFF", 4)
    o += pfad("M-3 -44L0 -4H4L5 -44Z", ROT_D)
    return g(o, x, y, 1, w)

def j_urvogel(x, y, s=1):
    """kugeliger Vogel auf einem Stein, schaut nach rechts; Füße bei (x, y)"""
    o = linie("M-8 -16L-10 0M10 -16L12 0", "#E29A1E", 5) + linie("M-10 0h12M12 0h12", "#E29A1E", 4)
    o += pfad("M-30 -40L-58 -58L-50 -40L-62 -34L-30 -26Z", "#2C8C8C")
    k = "M-34 -38C-34 -62 -10 -66 0 -74C6 -92 36 -92 40 -70C44 -54 36 -46 34 -36C30 -16 12 -10 -4 -12C-22 -14 -34 -22 -34 -38Z"
    o += pfad(k, "#46B5A8") + in_form(pfad(k, "#000"), ell(16, -26, 26, 22, "#FFE3A3") + pfad("M-40 -22C-10 -2 20 -8 50 -30V0H-40Z", "#1F6A6E", 'opacity=".35"'))
    o += pfad("M-26 -44C-14 -56 10 -48 12 -34C0 -24 -18 -26 -30 -34Z", "#2C8C8C") + linie("M-18 -36q10 3 20 0", "#1F6A6E", 2.5)
    o += pfad("M38 -74L62 -66L38 -60Z", GELB) + pfad("M38 -66L56 -65L38 -59Z", GELB_D)
    o += kreis(24, -72, 9, "#FFFFFF") + kreis(27, -72, 5, "#241815") + kreis(25.5, -74, 1.8, "#fff")
    o += linie("M14 -86C4 -98 -4 -96 -8 -92M18 -86C14 -102 6 -106 0 -104", ROT, 4.5)
    return g(o, x, y, s)

@bild("erfindungen", (222, 0, 590, 540))
def erfindungen():
    d, v = verlauf([(0, "#141C48", 1), (.34, "#2E3A7A", 1), (.62, "#7A5A9C", 1), (.82, "#EE8A86", 1), (1, "#FFC98A", 1)], "schraeg")
    # Morgenrot rechts, Nacht links
    d, v = verlauf([(0, "#141C48", 1), (.3, "#2B3774", 1), (.55, "#6A549A", 1), (.78, "#D9748E", 1), (1, "#FFB27A", 1)], "waagerecht")
    o = d + rect(0, 0, B, H, v)
    z = random.Random(21)
    o += "".join(kreis(z.randint(8, 540), z.randint(10, 320), z.choice((1.6, 2.2, 3)), "#FFF1C2", f'opacity="{z.choice((.55, .8, 1))}"') for _ in range(46))
    o += j_stern(52, 56, 12) + j_stern(330, 40, 9) + j_stern(200, 130, 8) + j_stern(626, 56, 8)
    o += kreis(86, 92, 27, "#FFF0BC") + kreis(99, 83, 24, "#1C265A")
    o += schein(930, 300, 320, "#FFE29A", .9) + kreis(896, 272, 50, "#FFD873")
    o += wolke(880, 130, .9, "#FFC9B8", .8) + wolke(640, 250, .6, "#C78BB0", .6)
    # ferne Berge
    o += pfad("M-10 420L80 300L150 380L250 310L340 400L430 340L520 420Z", "#2C3470") + pfad("M520 420L660 372L760 392L860 320L970 400V440H520Z", "#A8628E")
    # Stadt am Ende des Weges
    for x, w, h in ((842, 30, 70), (876, 24, 104), (904, 36, 84), (944, 30, 122)):
        o += rect(x, 270-h, w, h, "#6C4478", 3) + "".join(rect(x+6+(k%2)*11, 280-h+(k//2)*18, 6, 8, "#FFD77A") for k in range(6))
    o += linie("M944 148V128", "#6C4478", 4) + kreis(944, 126, 4, "#FFF4C4")
    # Höhle am Anfang
    o += pfad("M-10 540V386C30 344 100 344 140 402C156 428 168 470 172 540Z", "#4A3A68") + pfad("M20 500C22 432 50 408 76 410C106 412 124 448 126 500Z", "#1B1838") + schein(72, 480, 46, "#FF9A3C", .9) + pfad("M62 494C58 478 72 474 70 460C82 472 90 480 84 494Z", "#FF8A2C") + pfad("M68 494C66 484 74 480 74 474C80 482 82 488 78 494Z", "#FFD35C")
    o += linie("M38 470l6 -14M40 456l8 6M108 468l-4 -12", "#8A78B0", 3)
    # Stufenweg
    stufen = ((118, 318, 470, "#6D5A8C", "#4E3F70"), (318, 432, 428, "#7E6292", "#5B4576"), (432, 564, 388, "#97698F", "#6F4A76"), (564, 706, 322, "#B0708A", "#834E72"), (706, 990, 264, "#C87C86", "#97566E"))
    for x0, x1, y, f, f2 in stufen:
        o += rect(x0, y, x1-x0+14, 560-y, f, 14) + rect(x1-24, y+12, 38, 560-y, f2) + rect(x0, y, x1-x0+14, 16, "#FFD9A0", 8) + rect(x0+4, y+12, x1-x0+6, 6, "#E9A878", 3)
        o += "".join(linie(f"M{x0+14+k*38} {y+44+(k%2)*24}h22", f2, 5) for k in range(int((x1-x0)/40)))
    # Fundstücke in den Stufen: aus jeder Zeit etwas
    def zahnrad(x, y, r, f, loch):
        return "".join(rect(x-r*.17, y-r*1.3, r*.34, r*.5, f, 2, f'transform="rotate({k*45} {x} {y})"') for k in range(8)) + kreis(x, y, r, f) + kreis(x, y, r*.42, loch)
    # Ammonit, Knochen, Tonkrug
    o += g(kreis(0, 0, 19, "#D8C4D8") + linie("M2 2a5 5 0 1 1 -5 -6a10 10 0 1 1 -2 16a16 16 0 1 1 17 -27", "#8E74A0", 3.5) + linie("M-18 0l8 2M-11 -15l5 7M6 -18l-1 8M14 11l-7 -5", "#8E74A0", 2.5), 172, 516)
    o += g(rect(-22, -5, 44, 10, "#D8C4D8", 4) + "".join(kreis(a, b, 7, "#D8C4D8") for a in (-22, 22) for b in (-5, 5)), 262, 522, 1, -24)
    o += g(pfad("M-10 -22H10L8 -15C22 -6 22 16 8 24H-8C-22 16 -22 -6 -8 -15Z", "#E09468") + pfad("M2 -15C22 -6 22 16 8 24H2Z", "#B86E4C") + linie("M-15 0q4 6 8 0t8 0 8 0 6 0", CREME, 2.5), 376, 500)
    o += zahnrad(490, 468, 20, "#D2A0B4", "#6F4A76") + zahnrad(520, 496, 12, "#D2A0B4", "#6F4A76")
    o += g(linie("M-30 10C-10 -20 4 26 30 -6", "#3A2A56", 5) + rect(24, -20, 18, 22, "#E7C3C8", 4, 'transform="rotate(38 33 -9)"') + linie("M38 -20l7 -8M45 -13l7 -8", "#FFF2EE", 4), 634, 420)
    # Satellit über der Stadt
    o += g(rect(-34, -8, 24, 16, "#4C6FB8", 2) + rect(10, -8, 24, 16, "#3B5795", 2) + linie("M-22 -8v16M22 -8v16M-12 0h24", "#D7E0E4", 2) + rect(-10, -11, 20, 22, "#F9BC3C", 4) + rect(1, -11, 9, 22, "#E29A1E", 3) + linie("M0 -11v-9", "#D7E0E4", 3) + kreis(0, -22, 4.5, "#FFF4C4"), 884, 66, 1.15, -18)
    # große Fundstücke im letzten Block
    o += zahnrad(774, 396, 34, "#DFA2A2", "#97566E") + zahnrad(826, 436, 22, "#DFA2A2", "#97566E") + zahnrad(776, 462, 16, "#D2929A", "#97566E")
    o += linie("M730 540C736 500 780 522 830 500C880 478 860 420 912 400C936 390 952 396 970 390", "#97566E", 9) + linie("M730 537C736 497 780 519 830 497C880 475 860 417 912 397C936 387 952 393 970 387", "#F2B8A0", 3)
    o += g(rect(-20, -13, 40, 26, "#2F8F6A", 4) + rect(-10, -7, 20, 14, "#2A2A40", 2) + "".join(rect(-16+k*9, a, 4, 7, "#FFD35C") for k in range(4) for a in (-19, 12)), 892, 482, 1.1, -14)

    # leuchtende Zeitspur
    spur = "M150 505C230 505 270 498 330 462C360 446 400 462 446 420C476 398 520 424 578 360C610 340 660 368 716 304C750 278 800 300 860 292C910 284 940 250 980 240"
    o += linie(spur, "#FFD35C", 14, 'opacity=".25"') + linie(spur, "#FFE9A8", 6, 'stroke-dasharray="1 20"')
    # Steinzeitvogel schaut dem Rad nach
    o += pfad("M170 472C172 448 188 440 206 442C224 444 236 458 236 472Z", "#8D86A8") + pfad("M208 444C224 446 236 458 236 472H214Z", "#6E688C") + j_urvogel(204, 444, .82)
    o += schatten(304, 470, 52, 8, deck=.35) + j_holzrad(304, 416, 53) + linie("M250 392Q242 414 248 436M240 400Q235 414 238 428", "#FFFFFF", 3.5, 'opacity=".6"')
    o += j_birne(506, 186)
    o += schatten(506, 388, 66, 9, deck=.3) + pfad("M452 388L462 358H550L560 388Z", "#8A5030") + pfad("M506 358H550L560 388H506Z", "#6B3A1E") + rect(466, 352, 80, 10, "#B9763F", 4) + linie("M470 370h26", "#DDA263", 3)
    o += j_presse(404, 428)
    # frisch gedruckter Bogen
    o += g(rect(-19, -25, 38, 50, "#FFF8E8", 3) + wort("A", 0, 4, 34, NACHT) + linie("M-11 13H11M-11 19H5", "#8E7A86", 2.5), 338, 196, 1, -16) + linie("M344 234q8 -6 6 -14M330 236q-2 -6 -8 -8", "#FFFFFF", 3.5, 'opacity=".7"')
    o += j_telefon(644, 323)
    o += linie("M606 186q-10 8 -8 20M594 178q-16 14 -12 34", "#FFFFFF", 4.5, 'opacity=".8"')
    # Rakete startet
    for a, b, c, f in ((716, 262, 20, "#F6D9E0"), (746, 252, 27, "#FFF2EE"), (780, 262, 22, "#F6D9E0"), (806, 268, 15, "#EAC4D4"), (690, 268, 13, "#EAC4D4"), (732, 236, 17, "#FFFFFF")): o += kreis(a, b, c, f)
    o += rect(678, 264, 146, 8, "#FFD9A0", 4)
    o += linie("M738 252C740 228 734 214 726 200", "#FFF2EE", 12, 'opacity=".55"') + j_rakete(728, 180, 15)
    o += j_stern(676, 118, 11, "#FFFFFF") + j_stern(812, 190, 8, "#FFFFFF")
    return o

# ---------------- Berufe ----------------
def j_buehne(x, y, bg, inhalt, w=168, h=188):
    form = rect(x, y, w, h, "#000", 6)
    o = rect(x-9, y-9, w+18, h+18, "#8F2F2A", 12, 'opacity=".25"') + rect(x-8, y-10, w+16, h+16, CREME, 10) + rect(x, y, w, h, bg, 6)
    o += in_form(form, g(inhalt, x, y, .955) + rect(x, y, w, 9, "#1B2440", 0, 'opacity=".16"') + rect(x, y, 7, h, "#1B2440", 0, 'opacity=".12"'))
    return o + rect(x-14, y+h+1, w+28, 13, CREME, 4) + rect(x-12, y+h+10, w+24, 5, SAND, 2)

def j_brezel(x, y, s=1, w=0):
    d = "M-4 14C-30 16 -32 -16 -14 -18C2 -20 8 0 16 12M4 14C30 16 32 -16 14 -18C-2 -20 -8 0 -16 12"
    return g(linie(d, "#A8591F", 10) + linie(d, "#D9892F", 7) + "".join(kreis(a, b, 1.6, CREME) for a, b in ((-20, -2), (-12, -17), (13, -17), (21, -1), (0, 13))), x, y, s, w)

def j_brot(x, y, s=1):
    k = "M-28 8C-30 -16 30 -16 28 8C20 13 -20 13 -28 8Z"
    return g(pfad(k, "#C9772F") + in_form(pfad(k, "#000"), rect(6, -20, 30, 40, "#A95C20")) + linie("M-16 -5l8 9M-2 -8l8 9M12 -6l7 8", "#F6C77E", 3.5), x, y, s)

def j_baecker():
    o = rect(0, 0, 176, 196, "#FFD9A0")
    # Ofen mit Glut
    o += rect(108, 30, 72, 120, "#B5684A", 14) + "".join(linie(f"M{110+(k%2)*14} {44+k*16}h20M{146+(k%2)*10} {44+k*16}h18", "#D9896A", 3) for k in range(6))
    o += pfad("M122 118V92C122 66 168 66 168 92V118Z", "#4A2015") + schein(145, 108, 34, "#FFB03C", 1) + pfad("M134 118C130 106 140 102 140 94C146 102 152 104 150 112C154 110 156 106 156 104C162 112 158 118 156 118Z", "#FF8A2C")
    o += rect(8, 44, 46, 6, HOLZ, 2) + j_brot(30, 37, .65) + rect(8, 82, 46, 6, HOLZ, 2) + j_brezel(31, 68, .7)
    o += mensch(78, 162, .66, 2, "schwarz", "kurz", ("#FFFDF6", "#E4DDD0"), ((-92, -10, -62, 14), (92, -10, 62, 14)), kind=False)
    # Schürze und Mütze
    o += pfad("M54 128H102L106 196H50Z", "#5C8BE4") + pfad("M84 128H102L106 196H86Z", BLAU_D) + linie("M54 128L66 112M102 128L90 112", "#3B5FB8", 3.5)
    o += g(pfad("M52 58C36 52 34 26 56 26C56 6 100 6 100 26C122 24 122 52 104 58V70H52Z", "#FFFDF6") + pfad("M86 14C100 16 100 24 100 26C122 24 122 52 104 58V70H88C92 50 94 30 86 14Z", "#E4DDD0") + rect(51, 60, 54, 12, "#FFFDF6", 3) + rect(84, 60, 21, 12, "#E4DDD0", 3), 23.4, -4, .7)
    # Brotschieber mit frischen Broten
    o += rect(8, 164, 160, 10, HOLZ_H, 5) + rect(8, 170, 160, 5, HOLZ)
    o += j_brot(55, 156, 1.0) + j_brot(108, 157, .9) + j_brezel(150, 152, .8, 8)
    o += kreis(37, 168, 10, HAUT[2][0]) + kreis(119, 168, 10, HAUT[2][1])
    o += linie("M40 136q-8 -8 0 -16t0 -16M132 140q-8 -8 0 -16", "#FFFFFF", 3.5, 'opacity=".85"')
    return o

def j_aerztin():
    o = rect(0, 0, 176, 196, "#CDE8F7") + rect(0, 156, 176, 40, "#9FC4DD") + rect(0, 156, 176, 5, "#83ABC8")
    # Sehtafel
    o += rect(12, 24, 40, 62, "#FFFFFF", 4) + wort("E", 32, 50, 28, NACHT) + wort("F P", 32, 67, 14, NACHT) + wort("T O Z", 32, 79, 9, NACHT)
    o += rect(128, 40, 40, 116, "#E9EDF0", 4) + rect(152, 40, 16, 116, "#C3CCD3") + "".join(rect(134, 50+k*34, 28, 26, "#D7E0E4", 3) + rect(142, 60+k*34, 12, 4, "#8E98A4", 2) for k in range(3))
    o += schatten(90, 186, 62, 8)
    # Rollstuhl: Lehne, Schiebegriffe
    o += rect(56, 82, 68, 68, NACHT, 10) + linie("M60 88H46M120 88H134", "#2A3A5E", 7)
    for x, f, f2 in ((42, "#2E3550", METALL_D), (138, "#232941", "#A9B4BE")):
        o += ell(x, 152, 12, 36, f) + ell(x, 152, 7.5, 29, f2) + ell(x, 152, 3.5, 24, "#CDE8F7") + linie(f"M{x} 128V176M{x-6} 152H{x+6}", "#6E7A90", 2) + ell(x, 152, 3, 5, NACHT)
    o += mensch(90, 126, .59, 3, "schwarz", "bob", ("#FFFFFF", "#DDE4EC"), ((-84, -26, -54, 14), (90, -34, 40, -30)), brille="#E9553D", kind=False)
    # Kragen, Hemd, Stethoskop
    o += j_P([(80, 72), (90, 98), (100, 72)], TUERKIS) + linie("M80 72L88 104M100 72L92 104", "#C3CCD3", 2.5)
    o += linie("M76 76C68 96 70 116 84 118C96 120 100 110 112 108M104 76C108 88 108 98 102 112", "#2A3A5E", 4) + kreis(114, 108, 10, "#8E98A4") + kreis(114, 108, 6, METALL) + kreis(112, 106, 2, "#fff")
    o += kreis(114, 112, 8, HAUT[3][1])
    # Sitz, Beine, Füße
    o += rect(52, 138, 76, 12, NACHT, 5)
    o += pfad("M58 134C58 126 88 126 88 138L84 174H66Z", "#4C6FB8") + pfad("M122 134C122 126 92 126 92 138L96 174H114Z", "#3B5795")
    o += rect(58, 178, 64, 6, "#59647A", 3) + ell(74, 175, 13, 7, CREME) + ell(106, 175, 13, 7, SAND) + kreis(62, 188, 6, "#2E3550") + kreis(118, 188, 6, "#232941")
    return o

def j_tischlerin():
    o = rect(0, 0, 176, 196, "#F2CBA0") + "".join(rect(x, 0, 2.5, 196, "#D9AA78") for x in (34, 80, 126, 168))
    # Werkzeugwand: Hammer, Winkel, Zwinge
    o += linie("M24 40V86", HOLZ_D, 7) + rect(10, 32, 30, 14, "#59647A", 3) + rect(30, 32, 10, 14, "#3A4258", 2)
    o += mensch(82, 154, .66, 0, "rot", "dutt", ("#5C8BE4", BLAU_D), ((-96, -18, -68, 6), (96, -48, 84, -30)), kind=False)
    # Latzhose
    o += pfad("M62 120H102V196H62Z", "#E29A1E") + rect(88, 120, 14, 76, "#C07F1F") + linie("M65 122L60 98M99 122L104 98", "#E29A1E", 6) + kreis(68, 126, 3, CREME) + kreis(96, 126, 3, CREME) + rect(72, 134, 20, 16, "#F9BC3C", 3)
    # Bleistift hinterm Ohr
    o += linie("M112 58L122 28", GELB, 5) + linie("M122 28L124 22", NACHT, 3)
    # Fuchsschwanz
    bl = "M0 -13L86 -5V9L0 19Z"
    saege = pfad(bl, METALL) + pfad("M0 3L86 2V9L0 19Z", METALL_D) + linie("M0 19" + "l4 3 4 -4" * 10, "#8E98A4", 2.2) + pfad("M-30 -18C-12 -24 6 -20 6 -14V20C0 28 -26 30 -32 22C-38 8 -38 -10 -30 -18Z", ROT) + pfad("M-24 -8C-14 -12 -8 -10 -8 -4V10C-12 16 -24 16 -26 10C-28 2 -28 -4 -24 -8Z", "#F2CBA0")
    o += g(saege, 137, 115, 1, -80)
    o += kreis(138, 134, 10, HAUT[0][1])
    # Hobelbank mit Brett und Spänen
    o += rect(-4, 164, 184, 12, "#B9763F", 3) + rect(-4, 172, 184, 30, "#8F5326") + rect(18, 156, 112, 10, HOLZ_H, 2) + rect(18, 162, 112, 4, "#D9A868") + ell(96, 160, 7, 2.5, HOLZ_D)
    for x, y in ((146, 160), (160, 158), (40, 185), (120, 188)):
        o += linie(f"M{x} {y}c10 -10 14 6 4 6s-6 -10 4 -8", "#FFE0AC", 3.5)
    o += kreis(42, 160, 10, HAUT[0][0])
    return o

def j_pfleger():
    o = rect(0, 0, 176, 196, "#D9F0E0")
    # Vorhang und Bettkante
    o += linie("M0 14H176", "#8E98A4", 3) + pfad("M118 14H176V150C166 146 160 154 150 148C142 154 132 146 122 152Z", "#8FD3AE") + linie("M136 18V142M156 18V142", "#6CBF95", 4)
    o += mensch(84, 154, .66, 4, "schwarz", "kurz", (TUERKIS, TUERKIS_D), ((-96, -16, -66, -26), (96, -20, 66, -20)), brille=None, kind=False)
    o += j_P([(72, 95), (84, 112), (96, 95)], HAUT[4][1]) + rect(100, 118, 18, 17, "#1F6A6E", 3) + linie("M104 120v-9M110 120v-7", CREME, 3)
    # Blutdruckmessgerät: Manschette, Schlauch, Uhr, Pumpball
    o += linie("M44 128C30 150 46 176 72 170C96 164 92 140 110 140C122 140 126 148 126 154", "#3A4258", 4)
    o += kreis(40, 118, 22, "#59647A") + kreis(40, 118, 17, CREME) + "".join(linie(f"M{40+cos(a)*11:.1f} {118+sin(a)*11:.1f}L{40+cos(a)*15:.1f} {118+sin(a)*15:.1f}", NACHT, 1.8) for a in [pi*.75+i*pi*1.5/8 for i in range(9)]) + linie("M40 118L49 108", ROT, 3) + kreis(40, 118, 3, NACHT)
    o += kreis(46, 136, 10, HAUT[4][0])
    o += ell(128, 152, 14, 19, "#2E3550", -20) + ell(123, 146, 4, 8, "#6E7A90", -20) + kreis(128, 138, 11, HAUT[4][1])
    o += rect(-4, 170, 184, 30, "#FFFFFF", 8) + rect(-4, 184, 184, 16, "#E4E9F0")
    # aufgerollte Manschette mit Klettstreifen
    o += g(rect(-34, -15, 62, 30, BLAU, 8) + rect(-34, 2, 62, 13, BLAU_D, 6) + ell(28, 0, 9, 15, BLAU_D) + ell(28, 0, 5.5, 10, "#8FB6F8") + ell(28, 0, 2, 4.5, NACHT) + rect(-18, -15, 16, 30, "#3A4258") + linie("M-30 -8h8M4 -8h12", "#A3C4FB", 3), 74, 177, 1, -5)
    return o

def j_programmiererin():
    o = rect(0, 0, 176, 196, "#3B2B63")
    # großer Bildschirm mit Code
    o += rect(10, 16, 156, 98, "#1B1838", 8) + rect(10, 16, 156, 15, "#59647A", 6) + "".join(kreis(20+k*11, 23.5, 3.5, f) for k, f in enumerate((ROT, GELB, GRUEN_H)))
    for i, (ein, teile) in enumerate(((0, (("#F58AB0", 18), ("#FFF3DC", 24))), (10, (("#8FD3AE", 30), ("#FFD35C", 14))), (20, (("#A3C4FB", 20), ("#F58A72", 22))), (20, (("#FFF3DC", 36),)), (10, (("#8FD3AE", 16), ("#A3C4FB", 20))), (0, (("#F58AB0", 14),)))):
        x = 18+ein
        for f, l in teile:
            if x < 60 or i < 2: o += rect(x, 38+i*12, l, 5.5, f, 2.5)
            x += l+5
    o += wort("</>", 138, 72, 30, "#FFD35C") + schein(88, 120, 90, "#8FB6F8", .45)
    o += mensch(86, 156, .66, 1, "schwarz", "kopftuch", (ORANGE, ORANGE_D), ((-92, -10, -52, 26), (92, -10, 52, 26)), brille=NACHT, tuch=("#2FA79A", "#1F7A74"), kind=False)
    # Kopfhörer
    o += linie("M50 66C50 14 122 14 122 66", CREME, 6) + rect(42, 52, 14, 32, ROT, 6) + rect(116, 52, 14, 32, ROT_D, 6)
    # Laptop von hinten
    o += pfad("M44 136H130Q136 136 135 142L130 180H44L39 142Q38 136 44 136Z", "#C3CCD3") + pfad("M96 136H130Q136 136 135 142L130 180H86Z", "#A9B4BE") + j_stern(87, 158, 12, "#FFF3DC")
    o += rect(-4, 180, 184, 20, "#C98A4E") + rect(-4, 180, 184, 5, "#E3A876") + pfad("M26 180H146L140 186H32Z", "#8E98A4")
    o += rect(148, 160, 20, 22, TUERKIS, 4) + linie("M168 165q10 4 0 12", TUERKIS, 4) + linie("M154 154q-5 -6 0 -12M162 154q-5 -6 0 -12", "#FFFFFF", 2.5, 'opacity=".6"')
    return o

def j_gaertner():
    d, v = verlauf([(0, "#BFE6F2", 1), (1, "#E9F5CF", 1)]); o = d + rect(0, 0, 176, 196, v)
    # Gewächshaus
    o += linie("M-4 46L88 6L180 46M36 28V196M140 28V196M-4 96H180M-4 46H180", "#FFFFFF", 4)
    o += linie("M160 0V46", "#8A5030", 2) + pfad("M146 46H174L168 62H152Z", "#D9703F") + "".join(blatt(160, 46, l, 8, w) for l, w in ((30, -150), (28, -30), (32, -95), (34, 120), (30, 70)))
    o += mensch(74, 154, .66, 1, "grau", "kurz", ("#F4E2C0", "#DCC596"), ((-96, -20, -52, 6), (100, -36, 64, -22)), kind=False)
    o += pfad("M54 112H96L100 196H50Z", GRUEN) + pfad("M80 112H96L100 196H82Z", GRUEN_D) + linie("M56 114L64 96M94 114L86 96", GRUEN_D, 5) + rect(62, 136, 26, 18, GRUEN_D, 4) + linie("M68 138v-10M68 128c-5 -2 -6 -6 -6 -8", METALL_D, 4)
    # Strohhut
    o += ell(74, 39, 50, 11, "#E9B44C") + pfad("M46 40C46 8 102 8 102 40Z", "#F4CC6A") + pfad("M80 17C96 20 102 28 102 40H82Z", "#E9B44C") + rect(46, 30, 56, 9, ROT, 3)
    # Gießkanne gießt
    o += linie("M118 118C118 94 156 96 156 122", "#1F6A6E", 6) + pfad("M108 116H156L152 150H112Z", TUERKIS) + pfad("M138 116H156L152 150H134Z", TUERKIS_D)
    o += pfad("M112 138L84 120L80 126L112 148Z", TUERKIS) + ell(80, 121, 5, 9, TUERKIS_D, -52)
    o += kreis(122, 108, 10, HAUT[1][1]) + kreis(108, 134, 10, HAUT[1][0])
    o += linie("M76 126C66 134 64 146 62 158M80 130C74 140 74 148 74 160M71 123C58 130 52 142 50 154", "#5C8BE4", 3, 'stroke-dasharray="4 7"')
    # Töpfe
    def topf(x, y, b): return pfad(f"M{x-b} {y}H{x+b}L{x+b*.7} {y+30}H{x-b*.7}Z", "#E2784A") + pfad(f"M{x+b*.25} {y}H{x+b}L{x+b*.7} {y+30}H{x+b*.2}Z", "#C05C33") + rect(x-b-3, y-4, 2*b+6, 9, "#F09462", 3)
    o += blume(32, 170, 36, .7, ROT, GELB, 6, -4) + blume(48, 170, 24, .65, "#FFFFFF", GELB, 6, 8) + topf(38, 168, 24)
    o += "".join(blatt(92, 170, l, 9, w) for l, w in ((34, -140), (36, -90), (32, -40))) + topf(92, 168, 18)
    o += blume(144, 172, 14, .7, "#B9A2DC", GELB) + topf(144, 170, 22)
    return o

@bild("berufe", (200, 0, 560, 540))
def berufe():
    d, v = verlauf([(0, "#A8E2CB", 1), (1, "#E0F5E6", 1)]); o = d + rect(0, 0, B, H, v) + schein(200, 40, 260, "#FFF6C8", .8)
    o += wolke(96, 52, .7) + wolke(884, 40, .6)
    # Bäume und Laterne neben dem Haus
    o += laubbaum(66, 516, 1.55) + laubbaum(906, 516, 1.35, "#58B589", "#3C9470", "#8FD3AE")
    # Dach und Kamin
    o += rect(246, 6, 34, 50, "#B5543F") + rect(266, 6, 14, 50, "#964232") + rect(241, 2, 44, 10, CREME, 3)
    o += "".join(kreis(a, b, c, "#FFFFFF", f'opacity="{e}"') for a, b, c, e in ((292, 12, 9, .9), (308, 6, 11, .75), (328, 4, 14, .55)))
    dach = pfad("M174 66L210 32H750L786 66Z", "#6A4C98")
    o += dach + in_form(dach, "".join(linie(f"M{150+(i%2)*14} {38+i*11}" + "q14 16 28 0"*23, "#57397F", 3) for i in range(3)))
    # Taube auf dem First
    o += ell(690, 24, 17, 11, "#E9EDF0", -10) + kreis(704, 14, 8, "#E9EDF0") + j_P([(710, 13), (720, 16), (710, 18)], GELB_D) + kreis(706, 12, 2, NACHT) + pfad("M680 22L660 20L676 32Z", "#C3CCD3") + linie("M686 34v-2M696 34v-4", ROT_H, 3) + ell(687, 24, 10, 6, "#C3CCD3", -14)
    # Fassade
    o += rect(188, 66, 584, 470, "#F58A72") + rect(758, 66, 14, 470, "#D9684F")
    o += rect(178, 62, 604, 16, CREME, 5) + rect(178, 74, 604, 5, SAND)
    z = random.Random(9)
    for i in range(16):
        x, y = z.choice((192, 376, 564, 732)), z.randint(90, 500); o += rect(x, y, 20, 8, "#E9735C", 3) + rect(x+6, y+11, 20, 8, "#E9735C", 3)
    fx = (208, 396, 584)
    for x, y, bg, f in ((fx[0], 98, "#FFD9A0", j_baecker()), (fx[1], 98, "#CDE8F7", j_aerztin()), (fx[2], 98, "#F2CBA0", j_tischlerin()),
                        (fx[0], 312, "#D9F0E0", j_pfleger()), (fx[1], 312, "#3B2B63", j_programmiererin()), (fx[2], 312, "#BFE6F2", j_gaertner())):
        o += j_buehne(x, y, bg, f)
    # Gehweg
    o += rect(-10, 516, 980, 34, "#B9A2DC") + rect(-10, 516, 980, 8, "#D6C5EE") + "".join(linie(f"M{x} 524l-12 20", "#9C86C6", 3) for x in range(30, 980, 80))
    # Katze döst auf dem Sims zwischen den Fenstern
    k = pfad("M-24 0C-28 -22 -6 -28 10 -22C24 -18 28 -8 26 0Z", NACHT) + kreis(-16, -18, 12, NACHT) + j_P([(-27, -22), (-26, -37), (-16, -29)], NACHT) + j_P([(-14, -29), (-5, -36), (-5, -22)], NACHT) + linie("M-22 -19q3 3 6 0M-12 -19q3 3 6 0", CREME, 2) + linie("M24 -4C38 2 34 16 20 14", NACHT, 7)
    o += g(k, 388, 295, .8)
    # Mäuschen mit Brezelkrümel
    o += ell(160, 510, 13, 9, "#8E98A4") + kreis(172, 505, 6.5, "#8E98A4") + kreis(170, 499, 4.5, "#F5A9B8") + kreis(175, 504, 1.6, NACHT) + linie("M148 512C138 514 136 504 130 506", "#F5A9B8", 2.5) + kreis(181, 510, 3.5, "#D9892F")
    # Fahrrad und Blumenkübel
    for x in (840, 912):
        o += f'<circle cx="{x}" cy="494" r="26" fill="none" stroke="{NACHT}" stroke-width="6"/>' + kreis(x, 494, 4, NACHT)
    o += linie("M840 494L862 462H898L912 494M862 462L876 494H840M898 462L876 494M856 454h14M898 462l-4 -18h12", ROT, 5)
    o += busch(96, 530, .8)
    return o

# ---------------- Hilfe und Institutionen ----------------
def j_rad(x, y, r):
    o = kreis(x, y, r+5, "#141A2E") + kreis(x, y, r, "#262C42") + kreis(x, y, r*.62, "#C3CCD3") + kreis(x, y, r*.48, "#E9EDF0")
    o += "".join(kreis(x+cos(a)*r*.33, y+sin(a)*r*.33, r*.085, "#59647A") for a in [i*pi/3 for i in range(6)]) + kreis(x, y, r*.14, "#8E98A4")
    return o + linie(f"M{x-r*.86:.0f} {y-r*.3:.0f}A{r*.9:.0f} {r*.9:.0f} 0 0 1 {x-r*.3:.0f} {y-r*.86:.0f}", "#59647A", 3)

def j_blaulicht(x, y, b=26, r=85):
    return (schein(x, y-4, r*.66, "#3D8BFF", .75) + rect(x-b/2, y-11, b, 13, "#2F7BFF", 5) + rect(x-b/2+4, y-9, b*.3, 5, "#BFE0FF", 2)
        + linie(f"M{x-b/2-8} {y-10}l-12 -6M{x+b/2+8} {y-10}l12 -6M{x} {y-18}v-12", "#9CC8FF", 4))

def j_polizei(x, y):
    """Streifenwagen (Kombi) nach rechts, Räder stehen auf y; 190 breit"""
    k = "M-96 -16V-46Q-96 -56 -86 -58L-70 -90Q-66 -96 -58 -96H20Q30 -96 36 -90L62 -62L90 -54Q98 -50 98 -40V-16Q98 -10 90 -10H-88Q-96 -10 -96 -16Z"
    o = ell(0, 2, 112, 9, "#0B1030", 0, 'opacity=".35"')
    o += pfad(k, "#C3CCD6") + in_form(pfad(k, "#000"), rect(-100, -54, 210, 25, "#1F4FA8") + rect(-100, -29, 210, 6, "#D9F23C") + rect(-100, -20, 210, 12, "#9AA6B6") + rect(40, -100, 70, 100, "#1B2440", 0, 'opacity=".14"'))
    o += pfad("M-62 -87H-34V-62H-75Z", "#2A3A66") + pfad("M-27 -87H8V-62H-27Z", "#2A3A66") + pfad("M15 -87H22L50 -62H15Z", "#2A3A66") + linie("M-55 -82l-8 16M-18 -82l-5 16", "#8FB6F8", 3.5)
    o += wort("POLIZEI", -18, -35, 23, "#FFFFFF") + rect(84, -48, 13, 10, "#FFF1A8", 4) + rect(-97, -48, 8, 12, ROT, 3)
    o += j_blaulicht(-22, -96, 46, 90)
    o += j_rad(-56, -14, 19) + j_rad(62, -14, 19)
    return g(o, x, y)

def j_rtw(x, y):
    """Rettungswagen mit Kofferaufbau nach rechts, Räder auf y; 220 breit"""
    o = ell(0, 2, 126, 10, "#0B1030", 0, 'opacity=".35"')
    kab = "M26 -16V-108H70Q80 -108 86 -98L102 -68Q114 -62 114 -50V-22Q114 -14 104 -14Z"
    o += pfad(kab, "#F4F6F8") + in_form(pfad(kab, "#000"), rect(20, -52, 100, 18, ROT) + rect(20, -34, 100, 5, "#D9F23C") + rect(80, -130, 50, 130, "#1B2440", 0, 'opacity=".12"'))
    o += pfad("M44 -98H68Q74 -98 78 -92L92 -66H44Z", "#2A3A66") + linie("M54 -92l-7 18", "#8FB6F8", 3.5) + rect(104, -48, 10, 11, "#FFF1A8", 4)
    o += rect(-108, -136, 140, 122, "#FFFFFF", 9) + rect(8, -136, 24, 122, "#DCE3EC", 6)
    o += rect(-108, -62, 140, 28, ROT) + rect(-108, -34, 140, 6, "#D9F23C") + rect(8, -62, 24, 28, ROT_D) + rect(-108, -136, 140, 12, ROT, 5)
    o += rect(-92, -114, 44, 34, "#2A3A66", 6) + linie("M-82 -108l-6 18", "#8FB6F8", 3.5) + linie("M-30 -118V-20", "#C3CCD3", 3) + rect(-26, -76, 4, 14, "#8E98A4", 2)
    o += wort("112", 2, -87, 27, ROT) + rect(-112, -20, 228, 10, "#59647A", 4)
    o += j_blaulicht(-88, -137, 28, 80) + j_blaulicht(52, -109, 30, 70)
    o += j_rad(-66, -14, 21) + j_rad(72, -14, 21)
    return g(o, x, y)

def j_leiter(x0, y0, x1, y1, breit=30, f="#D7E0E4", f2="#9AA6B6"):
    """Leiterpark von (x0, y0) nach (x1, y1): zwei Holme mit Sprossen"""
    l = math.hypot(x1-x0, y1-y0); w = math.degrees(math.atan2(y1-y0, x1-x0))
    o = ""
    for k in range(int(l//15)):
        o += linie(f"M{k*15+8} {-breit/2}L{k*15+8} {breit/2}", f2, 4) 
    o += linie("M4 " + r_(breit/2) + "".join(f"L{k*60+34} {r_(-breit/2)}L{k*60+64} {r_(breit/2)}" for k in range(int((l-64)//60)+1)), f2, 3)
    o += linie(f"M0 {-breit/2}H{l:.0f}", f, 8) + linie(f"M0 {breit/2}H{l:.0f}", f, 9) + linie(f"M0 {breit/2+3}H{l:.0f}", f2, 3)
    return g(o, x0, y0, 1, w)

def j_feuerwehrmann(x, y, s=.5):
    """Halbfigur mit Helm und Jacke, hält die Katze"""
    o = mensch(0, 0, 1, 2, "braun", "kurz", ("#2A3A66", "#1C2850"), ((-92, -6, -30, -6), (96, -16, 36, -20)), kind=False)
    o += rect(-66, -36, 34, 13, "#D9F23C", 3) + rect(30, -40, 36, 13, "#B9D62A", 3) + rect(-70, 40, 140, 16, "#D9F23C", 3) + rect(-70, 45, 140, 6, "#E9EDF0")
    # Helm
    o += pfad("M-58 -160C-66 -232 66 -232 58 -160C30 -176 -30 -176 -58 -160Z", "#F6E27A") + pfad("M12 -213C50 -206 62 -188 58 -160C46 -167 34 -170 22 -171C32 -188 26 -204 12 -213Z", "#DFC548")
    o += linie("M-56 -164C-30 -180 30 -180 56 -164", "#8E98A4", 8) + linie("M-30 -198Q-18 -208 -2 -209", "#FFF8C8", 6) + linie("M-52 -150C-48 -112 -30 -94 -8 -90", "#2A2A36", 4.5)
    return g(o, x, y, s)

def j_katze(x, y, s=1):
    K, KD, KH = "#F59A3C", "#D9731F", "#FFE3BC"
    o = linie("M18 12C40 22 52 2 40 -14C34 -22 38 -30 46 -30", K, 11) + linie("M40 -27l8 -3", KH, 10)
    o += pfad("M-18 24C-24 -2 -12 -12 2 -12C18 -12 28 2 24 24Z", K) + ell(1, 12, 11, 14, KH)
    o += j_P([(-21, -30), (-22, -55), (-4, -42)], K) + j_P([(5, -43), (23, -55), (22, -30)], KD) + j_P([(-18, -35), (-19, -48), (-9, -41)], "#F5A9B8") + j_P([(10, -42), (19, -48), (18, -35)], "#F5A9B8")
    o += ell(0, -25, 23, 20, K) + in_form(ell(0, -25, 23, 20, "#000"), rect(10, -50, 20, 50, KD)) + linie("M-6 -44v8M1 -45v9M8 -44v8", KD, 3.5)
    o += ell(0, -17, 11, 8, KH) + ell(-9, -28, 4.5, 6, "#2A2230") + ell(9, -28, 4.5, 6, "#2A2230") + kreis(-10, -30, 1.8, "#fff") + kreis(8, -30, 1.8, "#fff")
    o += j_P([(-3.5, -21), (3.5, -21), (0, -17)], "#E46E8E") + linie("M0 -17v3q-3 4 -6 1M0 -14q3 4 6 1", "#8A3A26", 2) + linie("M-12 -18l-18 -3M-12 -14l-17 4M12 -18l18 -3M12 -14l17 4", "#FFF8EA", 1.8)
    o += ell(-9, 22, 8, 5.5, KH) + ell(12, 22, 8, 5.5, KH)
    return g(o, x, y, s)

def j_drehleiter(x, y):
    """Drehleiterfahrzeug nach rechts, Räder auf y; etwa 460 breit (ohne Leiter)"""
    R, RD, RH = "#E23B2E", "#B72A24", "#FF7A62"
    o = ell(0, 4, 250, 14, "#0B1030", 0, 'opacity=".4"')
    # Fahrgestell
    o += rect(-224, -44, 448, 24, "#2A3050", 6)
    # Aufbau mit Geräteräumen
    o += rect(-228, -108, 325, 76, R, 8) + rect(-228, -108, 325, 8, RH, 4) + rect(-228, -48, 325, 16, RD, 6)
    for bx in (-214, -36, 30):
        o += rect(bx, -96, 56, 46, "#C3CCD3", 4) + "".join(linie(f"M{bx+4} {-86+k*9}H{bx+52}", "#9AA6B6", 2.5) for k in range(5)) + rect(bx+20, -55, 16, 5, "#59647A", 2)
    o += rect(-228, -108, 325, 6, "#FFFFFF", 0, 'opacity=".5"')
    # Fahrerhaus
    kab = "M96 -24V-142Q96 -154 108 -154H176Q190 -154 198 -140L222 -96Q232 -90 232 -76V-36Q232 -24 220 -24Z"
    o += pfad(kab, R) + in_form(pfad(kab, "#000"), rect(90, -70, 150, 16, "#FFFFFF") + rect(90, -54, 150, 7, "#D9F23C") + pfad("M180 -170C200 -120 210 -80 204 -20H250V-170Z", RD))
    o += pfad("M108 -142H142V-90H108Z", "#22305A") + pfad("M150 -142H174Q182 -142 187 -133L210 -90H150Z", "#2A3A66") + linie("M118 -134l-6 28M162 -134l-7 28", "#8FB6F8", 4)
    o += linie("M146 -150V-30", RD, 3) + rect(130, -82, 10, 4, CREME, 2) + rect(220, -52, 13, 14, "#FFF1A8", 5) + rect(222, -72, 8, 8, "#FFB03C", 3) + rect(214, -36, 24, 14, "#59647A", 4)
    o += linie("M214 -100l20 -4v26", "#2A3050", 6)
    o += wort("112", 1, -63, 40, "#FFFFFF") if False else ""
    o += wort("FEUERWEHR", -69, -112+0, 1, R) if False else ""
    o += rect(-148, -97, 104, 48, RD, 8) + wort("112", -96, -59, 44, "#FFFFFF")
    o += j_blaulicht(122, -154, 30, 90) + j_blaulicht(178, -154, 30, 90)
    # Stützen und Räder
    o += rect(-92, -36, 16, 36, "#8E98A4", 3) + rect(-106, -4, 44, 10, "#59647A", 4)
    for rx in (-156, 162):
        o += pfad(f"M{rx-42} -22C{rx-40} -74 {rx+40} -74 {rx+42} -22Z", "#1C2238") + j_rad(rx, -26, 28)
    # Drehkranz mit Bedienstand
    o += rect(-176, -128, 92, 22, "#59647A", 7) + rect(-164, -150, 60, 24, RD, 7) + rect(-164, -150, 60, 7, R, 3) + rect(-116, -168, 24, 22, "#2A3050", 6) + kreis(-108, -162, 3, "#FFD35C") + kreis(-100, -162, 3, "#8FD3AE")
    return g(o, x, y)

@bild("hilfe-institutionen", (210, 0, 580, 540))
def hilfe():
    d, v = verlauf([(0, "#1E2458", 1), (.34, "#47408A", 1), (.56, "#A0588F", 1), (.72, "#F08A6E", 1)])
    o = d + rect(0, 0, B, H, v) + sterne(30, 150, 7, "#FFE9C4")
    o += schein(480, 380, 330, "#FFC98A", .8) + wolke(150, 106, .9, "#8A5A98", .75) + wolke(474, 66, .6, "#6E529A", .8) + wolke(890, 190, .7, "#C9708E", .7)
    o += kreis(84, 62, 24, "#FFF0BC") + kreis(95, 54, 21, "#242A62")
    # Stadt
    z = random.Random(12); x = -10
    while x < 970:
        w, h = z.randint(52, 88), z.randint(64, 150)
        o += rect(x, 360-h, w, h, "#4A366E") + (j_P([(x-4, 360-h), (x+w/2, 360-h-28), (x+w+4, 360-h)], "#3A2A5C") if z.random() < .5 else rect(x-3, 360-h-6, w+6, 9, "#3A2A5C", 3))
        for yy in range(int(360-h+16), 328, 26):
            for xx in range(x+10, x+w-14, 22):
                if z.random() < .45: o += rect(xx, yy, 9, 12, "#FFD77A", 2)
        x += w + 5
    # Straße: glänzend nass
    o += rect(-10, 352, 980, 16, "#8A7AA8") + rect(-10, 366, 980, 180, "#2A2C55") + rect(-10, 366, 980, 5, "#B9A2DC")
    o += "".join(rect(x, 412, 62, 6, "#E9E2F8", 3, 'opacity=".55"') for x in range(10, 960, 140))
    def glanz(x, y, f, w, h, a=.45):
        dd, vv = verlauf([(0, f, a), (1, f, 0)]); t = dd
        for k, dx in enumerate((-w*.35, 0, w*.3)): t += rect(x+dx-w*.08, y+k*4, w*.16, h-k*8, vv, w*.08)
        return t
    for x, y, f, w, h in ((226, 378, "#3D8BFF", 80, 140), (740, 378, "#3D8BFF", 80, 130), (300, 500, "#FF5A48", 120, 50), (470, 500, "#FF8A62", 110, 50), (642, 500, "#3D8BFF", 90, 50), (60, 388, "#FFD77A", 40, 90), (920, 388, "#FFD77A", 40, 90), (560, 500, "#FFD77A", 60, 44)):
        o += glanz(x, y, f, w, h, .55)
    # Baum rechts, aus dem die Katze gerettet wurde
    o += pfad("M812 402C818 330 806 250 816 170H840C846 250 838 330 852 402Z", "#3A2440") + linie("M824 250C800 220 786 214 764 210M832 200C860 170 884 168 900 160", "#3A2440", 11)
    for x, y, r in ((838, 118, 66), (892, 160, 50), (788, 146, 44), (884, 96, 44), (810, 82, 40)):
        o += kreis(x, y, r, "#1F5A62") + kreis(x-r*.22, y-r*.22, r*.62, "#2C7A74")
    o += linie("M764 210C744 208 738 204 730 196", "#3A2440", 6)
    # Polizei und Rettungswagen hinten
    o += j_rtw(332, 394) + j_polizei(700, 380)
    # Drehleiter vorn
    o += j_drehleiter(462, 514)
    # Leiterpark vom Drehkranz hinauf
    fx, fy, tx, ty = 346, 362, 688, 176
    o += linie("M388 382L444 322", "#8E98A4", 15) + linie("M392 380L448 320", "#C3CCD3", 5)
    mx, my = fx+(tx-fx)*.62, fy+(ty-fy)*.62
    o += j_leiter(fx, fy, mx+10, my-6, 34) + j_leiter(mx-30, my+16, tx, ty, 24, "#E9EDF0") + kreis(fx+8, fy-3, 11, "#3A4258") + kreis(fx+8, fy-3, 4, METALL)
    # Korb mit Feuerwehrfrau/-mann und Katze
    o += schein(716, 152, 90, "#FFF3C4", .55)
    o += j_feuerwehrmann(704, 160, .57) + j_katze(724, 140, .84) + kreis(711, 156, 7.5, HAUT[2][0]) + kreis(743, 151, 7.5, HAUT[2][1])
    o += rect(670, 160, 88, 46, "#C3CCD3", 6) + rect(734, 160, 24, 46, "#9AA6B6", 6) + rect(664, 154, 100, 11, "#E9EDF0", 5) + rect(676, 176, 76, 10, "#D9F23C", 3) + rect(676, 188, 76, 5, ROT, 2) + rect(684, 204, 56, 9, "#59647A", 4)
    o += kreis(756, 198, 8, "#FFF1A8") + schein(756, 198, 26, "#FFF1A8", .9)
    # Das Kind, dem die Katze gehört, winkt nach oben
    o += schatten(748, 524, 40, 7, f="#0B1030", deck=.45) + mensch(748, 440, .5, 1, "blond", "zoepfe", (GELB, GELB_D), ((-104, -94, -112, -168), (100, -94, 108, -172)), mund="lacht", hose=(TUERKIS, TUERKIS_D))
    # Hydrant
    o += g(ell(0, 0, 30, 7, "#0B1030", 0, 'opacity=".4"') + rect(-16, -54, 32, 54, "#D63A2E", 6) + rect(2, -54, 14, 54, "#AE2A24", 4) + pfad("M-18 -52C-18 -74 18 -74 18 -52Z", "#E9553D") + rect(-21, -55, 42, 8, "#AE2A24", 3) + rect(-20, -8, 40, 9, "#AE2A24", 3) + kreis(-18, -32, 8, "#E9553D") + kreis(18, -32, 8, "#AE2A24") + kreis(-2, -32, 7, METALL_D) + rect(-9, -55, 5, 40, "#FF8A72", 2), 214, 534)
    # Vordergrund: Pylonen
    for x, y, s in ((78, 524, 1.0), (136, 540, .84), (868, 528, 1.05)):
        o += g(ell(0, 0, 30, 7, "#0B1030", 0, 'opacity=".4"') + rect(-27, -9, 54, 11, "#DD6C17", 3) + pfad("M-18 -8L-5 -66Q0 -72 5 -66L18 -8Z", ORANGE) + pfad("M0 -70Q3 -70 5 -66L18 -8H0Z", ORANGE_D) + pfad("M-12.500 -34L-9 -50H9L12.500 -34Z", CREME), x, y, s)
    return o


# ---------- Gesellschaft und Medien (Helfer mit k_) ----------

def k_verl(a, b, x=0, y=0, w=B, h=H):
    d, v = verlauf([(0, a, 1), (1, b, 1)]); return d + rect(x, y, w, h, v)
def k_stern(x, y, r, f, w=0, n=5, q=.46):
    return g(pfad("M" + "L".join(f"{(r if i%2==0 else r*q)*cos(-pi/2+i*pi/n):.1f} {(r if i%2==0 else r*q)*sin(-pi/2+i*pi/n):.1f}" for i in range(2*n)) + "Z", f), x, y, 1, w)
def k_pinsel(x, y, w, farbe, l=70):
    """Pinsel, Griff in der Hand bei (x, y), Borsten in Richtung w"""
    return g(rect(-18, -5, l, 10, HOLZ_H, 5) + rect(-18, 0, l, 5, HOLZ, 2.5) + rect(l-20, -8, 16, 16, METALL_D, 3) + pfad(f"M{l-5} -9C{l+14} -12 {l+22} -4 {l+28} 0C{l+22} 6 {l+12} 11 {l-5} 9Z", farbe), x, y, 1, w)
def k_topf(x, y, s, f, fd, fh):
    """Farbeimer, Boden Mitte bei (x, y)"""
    k = pfad("M-46 -78H46L40 -6C38 4 -38 4 -40 -6Z", METALL)
    o = schatten(6, 0, 62, 11, "#5A3A08", .28) + linie("M-46 -74C-40 -132 40 -132 46 -74", METALL_D, 5) + k + in_form(k, rect(14, -90, 60, 100, METALL_D) + rect(-36, -84, 9, 90, "#FFFFFF"))
    o += rect(-44, -52, 88, 28, f) + rect(14, -52, 30, 28, fd)
    o += ell(0, -78, 48, 13, METALL_D) + ell(0, -78, 41, 9.5, f) + ell(-14, -80, 14, 3, fh) + pfad("M18 -72C30 -70 40 -72 44 -76L46 -70C46 -56 44 -48 39 -48C33 -48 36 -60 32 -64C28 -68 22 -66 18 -72Z", f) + kreis(-46, -74, 4, "#8E9AA4") + kreis(46, -74, 4, "#77828C")
    return g(o, x, y, s)
def k_rolli(x, y, s, kind_fn):
    """Kind im Rollstuhl von vorn, (x, y) = Sitzmitte; Räder berühren y+122*s"""
    rad = lambda cx, f, sp: ell(cx, 60, 19, 62, f) + ell(cx, 60, 11, 52, sp) + ell(cx, 60, 6, 43, "#56627A") + linie(f"M{cx} 20V100", sp, 2.5) + ell(cx, 60, 4, 9, METALL)
    r = schatten(0, 122, 120, 14, "#3A2A08", .28) + rect(-62, -58, 124, 96, NACHT, 14) + linie("M-62 -52H-80M62 -52H80", "#2A3A5E", 9) + rad(-82, "#2E3550", METALL_D) + rad(82, "#232941", "#A9B4BE")
    r += kind_fn
    r += rect(-58, 46, 116, 26, NACHT, 10) + pfad("M-52 34C-52 22 -6 22 -4 36L-8 100H-42Z", "#4C6FB8") + pfad("M52 34C52 22 6 22 4 36L8 100H42Z", "#3B5795") + rect(-50, 104, 100, 10, "#59647A", 5) + ell(-26, 100, 20, 11, ROT) + ell(26, 100, 20, 11, ROT_D) + rect(-42, 103, 32, 5, CREME, 2) + rect(10, 103, 32, 5, SAND, 2) + kreis(-54, 112, 10, "#2E3550") + kreis(54, 112, 10, "#232941")
    return g(r, x, y, s)

# ---------------- Klassengemeinschaft ----------------
@bild("klassengemeinschaft", (236, 0, 550, 540))
def K_klassengemeinschaft():
    o = k_verl("#FFD873", "#FFE9A8") + schein(470, 200, 520, "#FFF8D8", .9)
    for x in range(-20, 990, 70): o += rect(x, 0, 26, 470, "#FFD463", 0, 'opacity=".25"')
    # Papierbahn mit Wandbild
    o += rect(112, 36, 760, 414, "#B97D14", 6, 'opacity=".22"')
    papier = rect(100, 24, 760, 414, "#FFFDF4", 6); o += papier
    bild_ = rect(100, 24, 760, 414, "#CDEBFA")
    # Regenbogen
    for i, f in enumerate((ROT, ORANGE, GELB, GRUEN, BLAU, LILA)):
        r = 372 - i*26; bild_ += linie(f"M{480-r} 440C{480-r} {440-r*1.3:.0f} {480+r} {440-r*1.3:.0f} {480+r} 440", f, 27)
    bild_ += wolke(190, 392, 1.1, "#FFFFFF", 1) + wolke(776, 386, 1.1, "#FFFFFF", 1) + sonne(778, 100, 36) + "".join(linie(f"M{778+48*cos(t):.0f} {100+48*sin(t):.0f}L{778+66*cos(t):.0f} {100+66*sin(t):.0f}", GELB, 8) for t in [i*pi/4 for i in range(8)])
    bild_ += pfad("M100 400C240 356 380 392 500 380C640 366 760 372 860 396V440H100Z", "#8CCB6A") + pfad("M100 420C260 396 400 428 560 410C700 396 790 420 860 418V440H100Z", "#5FAE5A")
    # Baum mit dicken Pinselstrichen
    bild_ += pfad("M448 420C468 380 468 330 462 290C440 268 420 256 396 250L404 236C432 240 452 250 468 262C468 236 462 214 450 196L468 186C484 206 492 230 492 252C504 232 524 218 552 208L560 224C532 238 508 258 504 290C498 336 502 382 524 420Z", BRAUN)
    bild_ += pfad("M492 290C498 336 502 382 524 420H492C488 376 482 336 492 290Z", BRAUN_D)
    z = random.Random(11)
    kr = ((382, 214, 56), (430, 158, 62), (504, 140, 66), (576, 180, 60), (600, 236, 46), (366, 262, 40), (486, 204, 62), (544, 236, 40), (420, 222, 44))
    bild_ += "".join(kreis(a, b, c, GRUEN) for a, b, c in kr)
    bild_ += "".join(ell(a+z.randint(-30, 30), b+z.randint(-30, 30), 20, 9, z.choice(("#63BD86", "#2F8A5E", "#8FD3AE", "#4FB172")), z.randint(-50, 50)) for a, b, c in kr for _ in range(6))
    for a, b in ((398, 188), (470, 130), (548, 156), (590, 220), (452, 228), (520, 196), (372, 254)): bild_ += kreis(a, b, 13, ROT) + kreis(a-4, b-4, 4, ROT_H) + linie(f"M{a} {b-12}q2 -6 7 -8", BRAUN_D, 3.5)
    # Blumen und Vogel auf dem Bild
    for a, b, f in ((150, 408, ROT), (300, 402, LILA_H), (356, 416, "#FFFFFF"), (600, 402, GELB), (690, 414, ROT), (820, 406, LILA_H)):
        bild_ += "".join(kreis(a+11*cos(t), b+11*sin(t), 8, f) for t in [i*2*pi/5 for i in range(5)]) + kreis(a, b, 7, ORANGE)
    bild_ += g(ell(0, 0, 22, 15, BLAU) + kreis(16, -10, 11, BLAU) + pfad("M25 -12L38 -8L25 -4Z", ORANGE) + kreis(19, -12, 3, NACHT) + pfad("M-18 -2L-40 -12L-34 6Z", BLAU_D) + ell(-4, 0, 13, 8, BLAU_D, -20), 662, 66, .85)
    o += in_form(papier, bild_) + rect(848, 24, 12, 414, "#1B2440", 0, 'opacity=".07"')
    for x, y, w in ((106, 30, -42), (854, 30, 42), (106, 430, 42), (854, 430, -42), (480, 24, 3)): o += g(rect(-28, -10, 56, 20, "#F4DFA8", 2, 'opacity=".92"'), x, y, 1, w)
    # Boden
    o += rect(0, 456, B, 90, "#D59A52") + rect(0, 456, B, 10, "#B87C38") + "".join(linie(f"M{x} 468L{x-40} 540", "#C28842", 3) for x in range(60, 1100, 150))
    # Abdeckplane mit Klecksen
    o += pfad("M60 484C200 470 760 472 912 486L950 540H20Z", "#F6EBD3") + "".join(ell(x, y, a, a*.36, f) for x, y, a, f in ((210, 512, 24, ROT), (236, 524, 8, ROT), (420, 520, 30, BLAU), (590, 508, 14, GRUEN), (742, 522, 26, GELB), (676, 530, 9, LILA)))
    k0 = len(o)
    # Leiter (hinterer Holm zuerst)
    o += schatten(282, 500, 100, 12, "#3A2A08", .25)
    o += linie("M268 232L330 496M292 232L352 494", "#8A5A2C", 11)
    o += linie("M248 232L206 500", HOLZ, 15) + linie("M300 232L322 500", HOLZ_D, 15)
    for y in (452, 396, 340, 290):
        t = (y-232)/268; a, b = 248-42*t, 300+22*t; o += rect(a-4, y-6, b-a+8, 13, HOLZ_H, 4) + rect(a-4, y+2, b-a+8, 6, HOLZ, 3)
    o += rect(232, 222, 84, 18, HOLZ_H, 6) + rect(232, 233, 84, 8, HOLZ, 4)
    # Kind auf der Leiter (steht auf der zweiten Sprosse von oben), malt am Regenbogen, hält sich fest
    k1 = mensch(272, 236, .6, 3, "schwarz", "dutt", (ROT, ROT_D), ((-70, -10, -40, 14), (112, -92, 140, -144)), hose=(NACHT, NACHT_D), blick=.8)
    o += k1 + k_pinsel(356, 150, -38, ORANGE, 52) + kreis(356, 150, 7.5, HAUT[3][1]) + kreis(248, 244, 8, HAUT[3][0]) + rect(230, 334, 84, 7, HOLZ_H, 3)
    # Kind rechts auf Zehenspitzen
    o += schatten(738, 500, 62, 10, "#3A2A08", .28) + mensch(736, 374, .76, 0, "rot", "zoepfe", (GRUEN, GRUEN_D), ((-84, -90, -104, -156), (76, -20, 66, 34)), hose=(BLAU_D, NACHT), blick=-.7)
    o += k_pinsel(657, 255, -122, BLAU, 58) + kreis(657, 255, 9, HAUT[0][0])
    # Kind in der Mitte mit Farbrolle am Stamm
    o += schatten(398, 506, 62, 10, "#3A2A08", .28) + mensch(398, 380, .76, 1, "braun", "kopftuch", (BLAU, BLAU_D), ((-82, -36, -62, 18), (84, -64, 90, -116)), hose=(LILA, LILA_D), blick=.6, tuch=("#E46E8E", "#C24F72"))
    o += linie("M466 292L492 250", METALL_D, 7) + g(rect(-27, -13, 54, 26, BRAUN, 11) + rect(-27, 2, 54, 11, BRAUN_D, 6) + ell(-12, -6, 10, 3, "#B06F45"), 494, 244, 1, 32) + kreis(466, 292, 9, HAUT[1][0])
    # Kind im Rollstuhl
    kr_ = mensch(0, 14, .94, 2, "schwarz", "locken", (GELB, GELB_D), ((-84, -30, -62, 20), (104, -44, 112, -104)), brille=NACHT, blick=.7)
    o += k_rolli(578, 408, .84, kr_) + k_pinsel(672, 333, -62, GRUEN, 54) + kreis(672, 333, 10, HAUT[2][1])
    # Farbtöpfe vorn
    o += k_topf(268, 532, .86, ROT, ROT_D, ROT_H) + k_topf(350, 538, .72, BLAU, BLAU_D, BLAU_H) + k_topf(488, 536, .82, GRUEN, GRUEN_D, GRUEN_H) + k_topf(726, 532, .78, GELB, GELB_D, GELB_H)
    o += g(k_pinsel(0, 0, 0, LILA, 80), 540, 524, 1, -8)
    # Zweiter Blick: bunte Pfotenspuren einer Katze und die Katze hinterm Eimer
    o += g(pfad("M-24 0C-30 -34 -18 -46 0 -46C18 -46 30 -34 24 0Z", "#4A4350") + pfad("M-22 -56L-24 -86L-7 -74C-2 -76 2 -76 7 -74L24 -86L22 -56C20 -36 -20 -36 -22 -56Z", "#5A5262") + ell(-9, -60, 4.5, 6, GELB_H) + ell(9, -60, 4.5, 6, GELB_H) + ell(-9, -60, 2, 5, NACHT_D) + ell(9, -60, 2, 5, NACHT_D) + pfad("M-4 -51H4L0 -46Z", ROT_H) + ell(-12, -2, 10, 7, ROT) + linie("M22 -6C48 0 54 -24 42 -36", "#4A4350", 9) + linie("M42 -36l-3 -4", GRUEN, 9), 856, 510, .95)
    o += "".join(ell(x, y, 6, 4.5, ROT) + "".join(kreis(x+a, y+b, 2.4, ROT) for a, b in ((-6, -6), (0, -8), (6, -6))) for x, y in ((786, 528), (810, 516)))
    o = o[:k0] + g(o[k0:], 40.0, 40.5, 0.92)
    return o

# ---------------- Konsum und Werbung ----------------
def k_rad(x, y, s):
    """Fahrrad von der Seite, Mitte zwischen den Naben bei (x, y)"""
    rad = lambda cx: f'<circle cx="{cx}" cy="0" r="34" fill="none" stroke="{NACHT}" stroke-width="9"/>' + "".join(linie(f"M{cx} 0L{cx+29*cos(t):.1f} {29*sin(t):.1f}", METALL_D, 2) for t in [i*pi/5 for i in range(10)]) + kreis(cx, 0, 6, NACHT)
    o = rad(-54) + rad(54)
    o += linie("M-54 0L-22 -46H32L-4 4ZM-4 4L-28 -58M32 -46L-4 4", ROT, 8) + linie("M54 0L32 -46L26 -68", ROT_D, 8) + linie("M26 -68C36 -72 48 -68 46 -58", NACHT, 7) + rect(-44, -66, 32, 10, NACHT, 5) + kreis(-4, 4, 9, METALL_D) + linie("M-4 4L8 20M2 20H16", NACHT, 5)
    return g(o, x, y, s)

@bild("konsum-werbung", (262, 0, 554, 540))
def K_konsum():
    o = k_verl("#F0448A", "#FF7BA8") 
    # Strahlen
    for i in range(18):
        a = i*2*pi/18; o += pfad(f"M480 250L{480+800*cos(a):.0f} {250+800*sin(a):.0f}L{480+800*cos(a+.17):.0f} {250+800*sin(a+.17):.0f}Z", "#FF8FB6", 'opacity=".45"')
    # Schaufenster
    o += rect(68, 70, 824, 388, "#8E1F55", 14) + rect(76, 76, 808, 376, "#FFD84A", 8)
    fen = rect(92, 92, 776, 344, "#FFE873", 4)
    inn = rect(92, 92, 776, 344, "#FFE873") + schein(250, 250, 250, "#FFFFFF", .9) + schein(720, 260, 260, "#FFFFFF", .8)
    inn += "".join(k_stern(x, y, r, "#FF9A2E", w) for x, y, r, w in ((318, 138, 22, 8), (586, 372, 17, -12), (840, 128, 26, 14), (120, 262, 14, 0)))
    # Riesen-Teddy links auf Podest
    T, TD, TH = "#C5814A", "#A35F2E", "#E9B47E"
    t = kreis(-62, -238, 30, T) + kreis(62, -238, 30, TD) + kreis(-62, -238, 16, TH) + kreis(62, -238, 16, "#C9905C")
    t += ell(-66, -96, 30, 52, T, 34) + ell(66, -96, 30, 52, TD, -34)
    body = ell(0, -76, 74, 82, T); t += body + in_form(body, ell(70, -70, 60, 100, TD) + ell(0, -62, 42, 52, TH))
    for sx, f in ((-62, T), (62, TD)): t += ell(sx, -18, 40, 34, f) + ell(sx, -16, 23, 21, TH)
    kp = kreis(0, -188, 70, T); t += kp + in_form(kp, ell(68, -180, 46, 90, TD)) + ell(0, -162, 34, 27, TH) + ell(0, -174, 13, 9, "#4A2A18") + linie("M0 -166V-154M-14 -150Q0 -140 14 -150", "#4A2A18", 4.5) + kreis(-27, -198, 8, "#2A1A14") + kreis(27, -198, 8, "#2A1A14") + kreis(-30, -201, 3, "#FFF") + kreis(24, -201, 3, "#FFF")
    t += pfad("M0 -118L-44 -138V-100ZM0 -118L44 -138V-100Z", BLAU) + kreis(0, -118, 14, BLAU_D)
    inn += rect(156, 396, 220, 50, "#E8457F", 6) + rect(156, 396, 220, 12, "#FF8FB6", 4) + g(t, 262, 382, .94)
    # Rakete und Ball rechts
    inn += rect(622, 392, 210, 54, "#5C8BE4", 6) + rect(622, 392, 210, 12, "#A3C4FB", 4)
    rk = pfad("M0 -220C38 -188 46 -120 38 -40H-38C-46 -120 -38 -188 0 -220Z", "#FFFDF6")
    rak = pfad("M-36 -90L-70 -30V-4L-34 -40ZM36 -90L70 -30V-4L34 -40Z", ROT) + rk + in_form(rk, rect(8, -230, 60, 200, "#D9DEE8") + rect(-60, -230, 120, 62, ROT) + rect(10, -230, 60, 62, ROT_D)) + rect(-28, -40, 56, 16, NACHT, 4) + kreis(0, -122, 22, NACHT) + kreis(0, -122, 15, "#7FD0F0") + ell(-5, -128, 6, 4, "#FFF", -30)
    inn += g(rak, 746, 418, .95, 8)
    ball = kreis(664, 356, 38, ROT); inn += ball + in_form(ball, pfad("M620 340Q664 362 710 340V362Q664 386 620 362Z", "#FFF3DC") + ell(694, 372, 30, 50, "#7A1020", 0, 'opacity=".25"')) + ell(648, 338, 10, 6, "#FFC1B0", -35)
    inn += pfad("M560 92L660 92L470 436H370Z", "#FFFFFF", 'opacity=".22"') + pfad("M690 92H718L528 436H500Z", "#FFFFFF", 'opacity=".22"')
    o += in_form(fen, inn)
    # Preisschilder
    def schild(x, y, r, f, fd, txt, w, gr):
        z_ = "M" + "L".join(f"{(r if i%2==0 else r*.82)*cos(i*pi/14):.1f} {(r if i%2==0 else r*.82)*sin(i*pi/14):.1f}" for i in range(28)) + "Z"
        return linie(f"M{x} 70L{x} {y}", "#8E1F55", 3) + g(g(pfad(z_, "#8E1F55", 'opacity=".25"'), 5, 7) + pfad(z_, f) + kreis(0, 0, r*.66, fd) + wort(txt, 0, gr*.36, gr, "#FFF3DC"), x, y, 1, w)
    o += schild(346, 214, 54, ROT, ROT_D, "%", -12, 70) + schild(838, 240, 52, "#7A3FC0", "#5E2AA0", "%", 12, 66)
    # Markise
    for i in range(12):
        x = 56 + i*71; f, fd = ((ROT, ROT_D) if i % 2 == 0 else (CREME, SAND))
        o += pfad(f"M{x} 18H{x+71}V68C{x+71} 96 {x} 96 {x} 68Z", f) + pfad(f"M{x} 18H{x+71}V36H{x}Z", fd)
    o += rect(48, 8, 866, 16, "#8E1F55", 8)
    o += "".join(k_stern(x, y, r, "#FFF3DC", w, 4, .3) for x, y, r, w in ((40, 140, 20, 0), (924, 110, 26, 10), (922, 330, 16, 0), (36, 390, 14, 20)))
    # Gehweg
    o += rect(0, 452, B, 90, "#B9A6C6") + rect(0, 452, B, 12, "#9C86AE") + "".join(linie(f"M{x} 466L{x-36} 540", "#A993B8", 3) for x in range(80, 1100, 140)) + linie("M0 500H960", "#A993B8", 3)
    # Kind
    o += schatten(452, 522, 110, 15, "#3A1040", .32)
    o += mensch(450, 322, 1.16, 2, "braun", "kurz", (TUERKIS, TUERKIS_D), ((-88, -8, -34, -2), (88, -8, 34, -2)), mund="ruhig", blick=.9, hose=(NACHT, "#182850"), neig=7)
    # Geldbörse offen mit Münzen
    muenze = lambda x, y, r: kreis(x, y, r, GELB_D) + kreis(x-1.5, y-1.5, r-3, GELB) + linie(f"M{x-r*.45} {y-r*.2}A{r*.5} {r*.5} 0 0 1 {x+r*.1} {y-r*.5}", GELB_H, 3)
    bo = pfad("M404 302C400 340 414 356 450 356C486 356 500 340 496 302Z", ROT)
    o += pfad("M406 304C420 282 480 282 494 304Z", "#7A2018") + muenze(432, 298, 17) + muenze(466, 294, 17) + muenze(451, 306, 15) + bo + in_form(bo, rect(456, 290, 60, 80, ROT_D) + linie("M408 318Q450 334 492 318", "#FF9E88", 3, 'stroke-dasharray="5 7"')) + rect(398, 300, 104, 9, METALL_D, 4) + kreis(445, 294, 6, METALL) + kreis(457, 294, 6, METALL_D)
    for hx in (408, 492):
        o += kreis(hx, 322, 17, HAUT[2][0] if hx < 450 else HAUT[2][1]) + "".join(ell(hx+(11 if hx < 450 else -11), 314+i*10, 11, 5.5, HAUT[2][0]) + linie(f"M{hx+(4 if hx < 450 else -18)} {319+i*10}h14", HAUT[2][1], 2.5) for i in range(3))
    o += muenze(560, 520, 11)
    # Umhängetasche mit Sparschwein
    o += linie("M398 232C420 290 470 350 520 392", "#8A5030", 10)
    P, PD = "#FF9DB5", "#E5708F"
    schw = pfad("M-30 -26L-34 -56L-8 -40Z", PD) + pfad("M30 -26L36 -54L8 -40Z", PD) + ell(0, -14, 40, 33, P) + ell(14, -8, 22, 25, "#F488A3") + ell(0, -2, 20, 14, PD) + ell(-7, -2, 3.5, 5.5, "#8E2E4C") + ell(7, -2, 3.5, 5.5, "#8E2E4C") + kreis(-16, -22, 5, NACHT) + kreis(16, -22, 5, NACHT) + kreis(-18, -24, 2, "#FFF") + kreis(14, -24, 2, "#FFF") + rect(-13, -44, 26, 6, "#8E2E4C", 3)
    o += g(schw, 532, 392, 1, 12)
    ta = pfad("M492 392C516 400 556 400 576 390L570 446C560 462 506 462 498 446Z", GELB)
    o += ta + in_form(ta, rect(548, 380, 40, 100, GELB_D)) + linie("M492 392C516 400 556 400 576 390", "#B87810", 6) + k_stern(532, 428, 14, CREME) + ell(503, 390, 9, 7, P, -20) + ell(560, 390, 9, 7, P, 20)
    # Gedankenblase mit Fahrrad
    bl = ((622, 118, 58), (678, 90, 66), (746, 108, 60), (772, 160, 50), (714, 178, 62), (640, 172, 56))
    bl = [(a-24, b, c) for a, b, c in bl]
    o += "".join(kreis(a+7, b+9, c, "#8E1F55", 'opacity=".22"') for a, b, c in bl) + "".join(kreis(a, b, c, "#FFFFFF") for a, b, c in bl) + kreis(556, 202, 17, "#FFFFFF") + kreis(532, 222, 9, "#FFFFFF")
    o += ell(670, 188, 92, 7, "#DCE4F2") + k_rad(670, 150, 1.02)
    return o

# ---------------- Nachhaltigkeit ----------------
def k_glied(p, r0, r1):
    """sich verjüngender, rund endender Finger entlang einer Bézierkurve p = (Start, K1, K2, Spitze)"""
    pk = lambda t_, i: (1-t_)**3*p[0][i] + 3*(1-t_)**2*t_*p[1][i] + 3*(1-t_)*t_**2*p[2][i] + t_**3*p[3][i]
    li, re_ = [], []
    for k in range(13):
        u = k/12; x, y = pk(u, 0), pk(u, 1)
        dx = pk(min(u+.02, 1), 0) - pk(max(u-.02, 0), 0); dy = pk(min(u+.02, 1), 1) - pk(max(u-.02, 0), 1); l = (dx*dx+dy*dy)**.5
        r = r0 + (r1-r0)*u; nx, ny = -dy/l*r, dx/l*r; li.append(f"{x+nx:.1f} {y+ny:.1f}"); re_.append(f"{x-nx:.1f} {y-ny:.1f}")
    return f"M{'L'.join(li)}A{r1} {r1} 0 0 0 {re_[-1]}L{'L'.join(re_[::-1])}Z"
def k_hand(haut, aermel, ad):
    """gewölbte linke Hand (rechts gespiegelt), ohne Umrisse: Handballen trägt die Kugel, Daumen liegt außen an, vier Finger versetzt nach vorn gebogen"""
    h, d = HAUT[haut]; hell = ("#FBDCC8" if haut < 2 else "#B07B58")
    weich = lambda form, x, y, a, b, w=0, deck=.6: in_form(form, ell(x, y, a, b, d, w, f'opacity="{deck}"'))
    o = ""
    # Daumenballen und Daumen
    dm = pfad(k_glied(((318, 462), (262, 420), (264, 330), (320, 288)), 38, 18), h)
    o += dm + in_form(dm, pfad(k_glied(((352, 462), (298, 420), (288, 340), (336, 292)), 24, 12), d, 'opacity=".75"')) + ell(314, 296, 8, 15, hell, 46)
    # Unterarm und Handfläche als eine Fläche
    hf = pfad("M150 600C190 540 214 510 236 476C244 436 268 406 304 410C336 418 352 446 392 468C420 484 440 494 436 512C428 530 392 530 366 524C344 540 336 566 332 600Z", h)
    o += hf + weich(hf, 396, 546, 130, 46, -22) + weich(hf, 340, 462, 46, 20, 40, .35) + in_form(hf, ell(272, 456, 20, 34, hell, 32, 'opacity=".3"'))
    # Finger: kleiner Finger zuunterst, Zeigefinger zuoberst und zuletzt
    for pts, r0, r1 in ((((318, 500), (354, 530), (394, 528), (416, 498)), 19, 13), (((312, 480), (362, 522), (428, 520), (458, 476)), 22, 15),
                        (((310, 454), (360, 500), (436, 492), (470, 440)), 23, 16), (((306, 428), (344, 466), (412, 464), (444, 410)), 23, 15)):
        f = k_glied(pts, r0, r1)
        o += g(pfad(f, "#3A1A10", 'opacity=".2"'), 0, 6) + pfad(f, h)
        o += in_form(pfad(f, h), pfad(k_glied(tuple((x+3, y+r1*1.3) for x, y in pts), r0*.85, r1*.85), d, 'opacity=".55"'))
        x, y = pts[3]; o += ell(x-3, y+2, r1*.38, r1*.62, hell, 38, 'opacity=".8"')
    # Ärmel
    ae = pfad("M106 600L196 496C240 500 310 532 350 562L340 600Z", aermel)
    o += ae + in_form(ae, pfad("M360 540C290 556 250 578 226 610H380Z", ad)) + linie("M196 497C244 503 310 532 349 561", ad, 16)
    return o

@bild("nachhaltigkeit", (210, 0, 540, 540))
def K_nachhaltigkeit():
    o = k_verl("#0E3F45", "#14584F") + schein(480, 250, 440, "#BFF5C8", .75) + schein(480, 250, 270, "#FFF6C8", .9)
    for i in range(16):
        a = i*2*pi/16 + .1; o += pfad(f"M480 250L{480+700*cos(a):.0f} {250+700*sin(a):.0f}L{480+700*cos(a+.11):.0f} {250+700*sin(a+.11):.0f}Z", "#D9FFD0", 'opacity=".07"')
    z = random.Random(21)
    for _ in range(26):
        x, y = z.randint(30, 930), z.randint(20, 510)
        if (x-480)**2 + (y-260)**2 > 260**2: o += kreis(x, y, z.choice((2, 3, 4, 5)), "#FFF1A8", 'opacity=".8"')
    for x, y, w, l in ((60, 90, 30, 90), (110, 40, 70, 70), (40, 180, -10, 66), (900, 440, 210, 100), (932, 372, 170, 74), (870, 500, 250, 80), (60, 470, -40, 90), (900, 70, 140, 80)): o += blatt(x, y, l, l*.3, w, "#2F8A66", "#1F6B52")
    X, Y, R = 480, 262, 164
    # Dinge, die oben über den Rand stehen
    # Windrad
    o += pfad("M436 118L441 46H448L453 118Z", "#FFFFFF") + pfad("M445 46H448L453 118H445Z", "#C9D5E0")
    for w in (-90, 30, 150): o += g(pfad("M0 -5C18 -12 44 -8 66 -1C68 1 66 3 62 3L0 6Z", "#FFFFFF") + pfad("M0 1L62 3L0 6Z", "#C9D5E0"), 444, 48, .72, w+8)
    o += kreis(444, 48, 7, "#C9D5E0") + kreis(443, 47, 3.5, ROT)
    for x, y, s, f, f2 in ((346, 158, .42, GRUEN, GRUEN_D), (378, 132, .52, "#4FB172", GRUEN_D), (408, 128, .4, GRUEN_D, "#1B5C46")): o += tanne(x, y, s, f, f2)
    o += laubbaum(322, 188, .34, "#63BD86", GRUEN_D)
    # Kugel
    kug = kreis(X, Y, R, "#3E9BE0"); inn = schein(410, 200, 190, "#8FD8FF", .9)
    inn += pfad("M300 210C330 130 400 96 480 100C560 94 630 130 660 196C640 214 610 200 590 214C566 232 590 252 556 262C524 270 520 236 490 234C460 232 456 262 424 260C394 258 396 232 366 236C340 240 330 262 300 250Z", "#6FC45C")
    inn += pfad("M300 244C330 262 340 240 366 236C396 232 394 258 424 260C456 262 460 232 490 234C520 236 524 270 556 262C590 252 566 232 590 214C610 200 640 214 660 196V206C640 224 614 212 600 224C580 244 598 260 560 272C522 282 514 246 490 246C466 246 462 274 424 272C392 270 390 244 366 248C340 252 330 274 300 262Z", "#F6DE9A")
    inn += pfad("M350 170C380 150 420 158 440 180C420 198 370 196 350 170ZM520 140C550 132 584 150 586 168C560 176 526 166 520 140Z", "#8FD36C")
    inn += pfad("M300 372C330 356 356 374 350 398C344 420 310 420 300 400ZM600 354C622 340 650 346 656 366L640 400C612 400 590 376 600 354Z", "#6FC45C")
    # Fluss
    inn += linie("M476 126C460 150 494 166 478 192C466 212 486 222 484 238", "#3E9BE0", 10)
    for x, y in ((392, 202), (414, 214), (368, 214), (402, 176), (434, 200)): inn += tanne(x, y, .2, GRUEN_D, "#1B5C46")
    # Wellen
    for x, y in ((344, 300), (370, 366), (600, 298), (566, 392), (430, 396), (620, 240), (332, 336)): inn += linie(f"M{x-18} {y}q9 -8 18 0q9 8 18 0", "#BDE8FF", 4)
    # Wal
    wal = "M392 322C396 290 438 274 482 280C522 286 540 312 566 318C578 320 586 306 586 292C576 290 564 278 566 268C580 270 590 278 594 284C600 274 612 270 624 272C622 286 610 294 600 296C602 330 582 354 548 354C516 356 500 370 456 368C420 366 392 350 392 322Z"
    inn += pfad(wal, "#2F4E8C") + in_form(pfad(wal, "#000"), pfad("M386 334C420 346 468 340 500 346C530 352 530 372 500 380H390Z", "#DCEBFA") + "".join(linie(f"M400 {y}C430 {y+10} 470 {y+6} 496 {y+12}", "#A9C4E4", 2.5) for y in (346, 356)) + ell(440, 288, 34, 9, "#5C7CC0", -6))
    inn += kreis(430, 318, 7, "#0E1A38") + kreis(428, 316, 2.5, "#FFF") + linie("M394 332C408 340 428 340 440 336", "#14284F", 3.5) + pfad("M470 340C486 342 504 356 508 372C490 376 472 362 470 340Z", "#233F75")
    inn += linie("M446 280C446 266 440 258 430 256M446 280C448 264 456 254 468 254M446 280V258", "#E8F8FF", 4.5)
    o += kug + in_form(kug, inn + pfad(f"M{X+40} {Y-R-20}C{X+170} {Y-80} {X+150} {Y+110} {X-30} {Y+R+20}H{X+200}V{Y-R-20}Z", "#0B2448", 'opacity=".26"')) + ell(382, 156, 34, 14, "#FFFFFF", -40, 'opacity=".55"')
    # Stadt oben rechts, steht auf der Kugel
    for x, y, w, h, f, fd in ((506, 72, 30, 62, CREME, SAND), (540, 92, 34, 56, "#F58A72", ROT), (578, 112, 28, 62, GELB, GELB_D), (608, 154, 30, 40, CREME, SAND)):
        o += rect(x, y, w, h, f, 3) + rect(x+w*.62, y, w*.38, h, fd, 2) + "".join(rect(x+5+i*(w-16), y+9+j*14, 6, 8, NACHT, 1.5) for i in range(2) for j in range(int((h-14)//15)))
    o += pfad("M536 94L557 70L578 94Z", ROT_D) + pfad("M604 156L623 134L642 156Z", ROT) + pfad("M504 72H538V66H504Z", "#2F4E8C") + linie("M508 65l8 -5M520 65l8 -5", "#8FB6F8", 3)
    o += busch(520, 138, .3) + busch(566, 156, .32, "#4FB172") + busch(600, 180, .3) + busch(632, 198, .26, "#63BD86") + busch(484, 114, .22)
    o += wolke(316, 130, .5) + wolke(650, 238, .45)
    # Hände
    o += ell(480, 418, 150, 22, "#062420", 0, 'opacity=".22"')
    o += g(k_hand(1, GELB, GELB_D), 0, -30) + g(k_hand(3, "#E9553D", ROT_D), 960, -30, -1)
    # Zweiter Blick: Schmetterling
    o += g(ell(-13, -8, 16, 12, ORANGE, 30) + ell(13, -8, 16, 12, ORANGE_D, -30) + ell(-9, 9, 10, 9, GELB) + ell(9, 9, 10, 9, GELB_D) + kreis(-16, -10, 4, CREME) + kreis(16, -10, 4, CREME) + rect(-3, -14, 6, 30, NACHT, 3) + linie("M-1 -13q-6 -12 -12 -12M1 -13q6 -12 12 -12", NACHT, 2.5), 690, 112, 1.1, 18)
    return o

# ---------------- Vielfalt ----------------
def k_abdruck_def():
    """Handabdruck: Handteller und genau fünf Finger (vier oben, Daumen links), einmal definiert"""
    return ('<defs><g id="kha"><path d="M-17 2C-18 -10 -8 -12 2 -11C14 -10 19 -6 18 4C17 18 10 27 0 27C-12 27 -16 16 -17 2Z" stroke="none"/>'
        '<path fill="none" stroke-width="8" stroke-linecap="round" d="M-12 -6L-19 -28M-3 -9L-5 -36M7 -8L10 -34M14 -4L24 -24"/><path fill="none" stroke-width="10" stroke-linecap="round" d="M-12 14L-30 0"/></g></defs>')
def k_abdruck(x, y, f, w): return f'<use href="#kha" transform="translate({x} {y}) rotate({w}) scale(.98)" fill="{f}" stroke="{f}"/>'

@bild("vielfalt", (194, 0, 572, 540))
def K_vielfalt():
    o = k_verl("#9FD8F0", "#EAF7DC") + schein(480, 190, 480, "#FFF9D8", .95)
    o += wolke(92, 98, 1.1) + wolke(870, 140, .9) + wolke(816, 52, .55)
    o += huegel(430, "#BDE3A6", 34, 2) + laubbaum(78, 440, .6, "#8CCB6A", "#6FAE55", "#B4E08C") + laubbaum(890, 430, .72, "#8CCB6A", "#6FAE55", "#B4E08C")
    o += huegel(470, "#8CCB6A", 18, 4) + huegel(510, "#68B45C", 10, 1)
    kr = ((300, 190, 84), (366, 112, 92), (480, 88, 100), (596, 112, 92), (662, 190, 84), (590, 232, 70), (480, 200, 120), (370, 232, 70))
    o += "".join(kreis(a, b, c, "#FFFDF2", 'opacity=".5"') for a, b, c in kr) + k_abdruck_def()
    # Stamm und Äste
    st = pfad("M436 500C456 470 458 420 456 350C452 312 418 276 360 236L374 218C420 244 448 262 466 286C466 240 456 190 426 140L446 130C476 176 486 220 488 262C500 214 526 176 570 144L584 160C540 196 514 242 510 300C540 272 576 250 624 232L632 250C576 276 512 318 506 360C502 420 506 470 530 500C500 492 466 492 436 500Z", BRAUN)
    o += schatten(482, 498, 90, 14, "#1F4A22", .25) + st + in_form(st, pfad("M490 100C480 250 478 400 500 520H660V100Z", BRAUN_D) + linie("M470 480C476 420 474 380 468 340M462 300C450 280 430 262 404 246", "#A9683E", 6))
    # Krone: heller Grund, darauf die Abdrücke in versetzten Reihen
    farben = [ROT, ORANGE, GELB, GRUEN, TUERKIS, BLAU, LILA, "#E4628E", "#8CBF3F"]
    z = random.Random(7); zeilen = ((30, (396, 452, 508, 564)), (76, (312, 368, 424, 480, 536, 592, 648)), (124, (282, 340, 396, 452, 508, 564, 620, 678)), (172, (254, 312, 368, 424, 480, 536, 592, 648, 704)), (220, (282, 340, 396, 564, 620, 678)), (268, (312, 368, 592, 648)))
    for j, (y, xs) in enumerate(zeilen):
        for i, x in enumerate(xs):
            o += k_abdruck(x + z.randint(-4, 4), y + z.randint(-4, 4) + 18, farben[(i*2 + j*5) % len(farben)], z.randint(-28, 28))
    k0 = len(o)
    # Menschen halten sich an den Händen
    s = .68; y = 392; XS = (270, 372, 588, 690); hy = 424
    rel = lambda x0, wx, wy, y0, ss: (round((wx-x0)/ss, 1), round((wy-y0)/ss, 1))
    def arm(x0, wx, wy, y0, ss, seite, br=58):
        hx, hh = rel(x0, wx, wy, y0, ss); return ((seite*(br+10) + hx)/2, (-44 + hh)/2 + 14, hx, hh)
    o += "".join(schatten(x, 508, 54, 9, "#1F4A22", .25) for x in (270, 372, 690)) + schatten(481, 516, 62, 10, "#1F4A22", .25)
    m1 = (321, 434); m2 = (424, 424); m3 = (538, 424); m4 = (641, 434)
    o += mensch(270, 394, s, 0, "blond", "zoepfe", (ROT, ROT_D), ((-92, -96, -100, -150), arm(270, *m1, 394, s, 1)), hose=(NACHT, NACHT_D), blick=.4)
    o += mensch(372, 394, s, 4, "schwarz", "locken", (GELB, GELB_D), (arm(372, *m1, 394, s, -1), arm(372, *m2, 394, s, 1)), hose=(TUERKIS_D, "#17555A"))
    o += mensch(690, 394, s, 3, "schwarz", "kurz", (BLAU, BLAU_D), (arm(690, *m4, 394, s, -1), (92, -96, 100, -150)), hose=("#B0673A", "#8A4C27"), blick=-.4, brille=ROT_D)
    # Großvater
    o += mensch(481, 372, .86, 1, "grau", "kurz", (GRUEN_D, "#1B5C46"), (arm(481, *m2, 372, .86, -1, 72), arm(481, *m3, 372, .86, 1, 72)), hose=("#6E6478", "#554C60"), brille=NACHT, kind=False)
    o += linie("M465 336Q481 326 497 336", "#EFEDEA", 9)
    # Kind im Rollstuhl
    xr, yr, sr = 588, 431, .68
    def a_r(wx, wy, seite):
        sm = .94*sr; hx = (wx-xr)/sm; hh = (wy-(yr+14*sr))/sm; return ((seite*68+hx)/2, (-44+hh)/2+14, hx, hh)
    o += k_rolli(xr, yr, sr, mensch(0, 14, .94, 2, "braun", "kopftuch", (ORANGE, ORANGE_D), (a_r(*m3, -1), a_r(*m4, 1)), tuch=("#8E5BB0", "#6A3F8C")))
    # gemeinsame Hände obenauf
    for (x, yy), a, b in ((m1, 0, 4), (m2, 4, 1), (m3, 1, 2), (m4, 2, 3)):
        o += kreis(x-4, yy, 9, HAUT[a][0]) + kreis(x+4, yy+1, 9, HAUT[b][0])
    o = o[:k0] + g(o[k0:], 28.8, 30.7, 0.94)
    # Vordergrund
    o += gras(150, 540, 1.3, "#3F8F48") + gras(820, 540, 1.3, "#3F8F48") + gras(236, 532, .8, "#4E9E4E") + "".join(blume(x, 546, h, .8, f, GELB) for x, h, f in ((60, 70, "#FFFFFF"), (108, 46, LILA_H), (858, 56, "#FFFFFF"), (908, 80, ROT_H), (350, 26, "#FFFFFF"), (634, 22, LILA_H)))
    # Zweiter Blick: Eichhörnchen auf dem Ast rechts
    o += g(pfad("M10 2C44 4 56 -28 40 -48C28 -62 8 -52 16 -40C24 -32 34 -30 28 -18C24 -10 14 -10 8 -10Z", "#C9692B") + ell(0, -12, 14, 17, "#D9803A") + ell(-3, -8, 7, 11, "#F6DBA4") + kreis(-8, -32, 11, "#D9803A") + pfad("M-9 -40L-6 -54L0 -39Z", "#C9692B") + kreis(-12, -34, 2.5, NACHT) + kreis(-18, -29, 2, BRAUN_D) + kreis(-12, -14, 4.5, "#A5672F"), 596, 262, 1.05)
    return o

# ---------------- Demokratie ----------------
def k_zettel(x, y, s, w):
    """Stimmzettel mit Kreis und Kreuz, Mitte bei (x, y)"""
    o = rect(-42, -56, 84, 112, "#FFFDF4", 4) + rect(20, -56, 22, 112, "#EFE6D2", 4)
    o += linie("M-28 -38H22", "#B9B0A0", 6) + "".join(f'<circle cx="-18" cy="{yy}" r="12" fill="none" stroke="{NACHT}" stroke-width="4"/>' + linie(f"M4 {yy}H28", "#B9B0A0", 6) for yy in (-6, 28))
    o += linie("M-27 -15L-9 3M-9 -15L-27 3", ROT, 6)
    return g(o, x, y, s, w)

@bild("demokratie", (214, 0, 604, 540))
def K_demokratie():
    DR, DRD = "#8E2C33", "#6E1F28"
    o = k_verl("#F7E6C4", "#FFF3DC") + schein(520, 220, 460, "#FFFFFF", .9)
    o += rect(0, 0, B, 14, DR) + "".join(pfad(f"M{x} 14H{x+56}L{x+28} 52Z", f) for x, f in zip(range(4, 980, 60), [ROT, NACHT, GELB]*6))
    # Tafel mit Strichliste
    taf = ""
    taf += rect(268, 62, 370, 186, "#1B2440", 8, 'opacity=".16"') + rect(260, 54, 370, 186, HOLZ, 8) + rect(272, 66, 346, 162, NACHT, 4) + rect(272, 66, 346, 10, NACHT_D)
    # Zeile 1: Stern (5 Stimmen), Zeile 2: Herz (3 Stimmen)
    taf += k_stern(322, 112, 30, GELB) + g(pfad("M0 22C-34 -2 -22 -28 -2 -15L0 -13L2 -15C22 -28 34 -2 0 22Z", ROT_H), 322, 188)
    kr = "#FFF8E8"
    taf += "".join(linie(f"M{386+i*22} 88l{(-1)**i*2} 50", kr, 7) for i in range(4)) + linie("M372 130L468 96", kr, 7)
    taf += "".join(linie(f"M{386+i*22} 164l{(-1)**i*2} 50", kr, 7) for i in range(3))
    taf += linie("M290 150H600", "#FFF8E8", 3, 'opacity=".35"') + rect(300, 236, 290, 10, HOLZ_D, 3) + rect(520, 229, 34, 8, "#FFFDF4", 3) + rect(560, 229, 20, 8, GELB_H, 3)
    o += g(taf, 0, -16)
    # Fünf Kinder, jedes hebt genau eine Hand (so viele wie in der führenden Zeile)
    heb_l = ((-92, -122, -60, -236), (70, -20, 40, 30))
    o += mensch(258, 396, .68, 3, "schwarz", "dutt", (GELB, GELB_D), heb_l, blick=.6)
    o += mensch(345, 398, .68, 0, "rot", "bob", (TUERKIS, TUERKIS_D), heb_l, brille=NACHT, blick=.6)
    o += mensch(432, 396, .68, 1, "schwarz", "kopftuch", (LILA, LILA_D), heb_l, tuch=(GRUEN, GRUEN_D), blick=.6, mund="offen")
    o += mensch(519, 398, .68, 4, "schwarz", "kurz", (BLAU, BLAU_D), heb_l, blick=.6)
    o += mensch(772, 398, .68, 2, "blond", "lang", (ORANGE, ORANGE_D), ((-70, -20, -40, 30), (92, -122, 60, -236)), blick=-.7)
    # Tisch mit Decke
    o += rect(0, 414, B, 130, DR) + rect(0, 406, B, 22, HOLZ) + rect(0, 422, B, 8, HOLZ_D) + "".join(pfad(f"M{x} 430C{x+14} 470 {x+10} 510 {x-6} 540H{x+34}C{x+44} 500 {x+38} 460 {x+30} 430Z", DRD) for x in range(40, 960, 130))
    # Urne aus Holz
    o += schatten(650, 496, 132, 15, "#2A0A0E", .4)
    u = ""
    front = rect(500, 286, 232, 206, HOLZ, 6); u += front + in_form(front, "".join(linie(f"M500 {y}C560 {y-10} 640 {y+12} 740 {y-2}", "#B0743A", 3) for y in range(312, 490, 24)) + rect(690, 286, 60, 220, "#000", 0, 'opacity=".12"'))
    u += pfad("M732 286L768 266V470L732 492Z", HOLZ_D) + pfad("M486 274L524 246H780L744 274Z", HOLZ_H) + rect(486, 274, 258, 26, "#D59A5A", 4) + pfad("M744 274L780 246V270L744 300Z", HOLZ_D)
    u += rect(500, 300, 232, 7, "#8A5424", 0, 'opacity=".4"')
    for x in (500, 708): u += rect(x, 448, 24, 44, NACHT, 3) + rect(x, 300, 24, 34, NACHT, 3) + kreis(x+12, 314, 4, METALL_D) + kreis(x+12, 478, 4, METALL_D)
    u += kreis(616, 396, 50, CREME) + kreis(616, 396, 42, "#FFFDF4") + linie("M594 398L610 414L642 378", ROT, 12)
    # Schlitz, Zettel steckt halb drin, Hand
    u += pfad("M568 266L580 256H696L684 266Z", "#3A1E10")
    u += f'<clipPath id="kzet"><path d="M400 0H900V261H400Z"/></clipPath><g clip-path="url(#kzet)">{k_zettel(628, 236, 1.05, 7)}</g>'
    u += linie("M572 262H690", "#3A1E10", 4)
    o += g(u, round(650-633*.76, 1), round(494-494*.76, 1), .76)
    o += g(rect(230, -46, 420, 92, "#2F4A8C", 4) + hand(0, 0, 1, 2, 0, (NACHT, NACHT_D)), 646, 288, .66, -40)
    # Zweiter Blick: Maus unter der Tafel zählt mit
    o += g(ell(0, 0, 20, 14, "#A89EA8") + kreis(-15, -9, 11, "#A89EA8") + kreis(-12, -20, 8, "#C9C0C9") + kreis(-12, -20, 4, ROT_H) + kreis(-20, -11, 2.6, NACHT) + kreis(-27, -5, 3, ROT_H) + linie("M18 4C36 12 46 0 42 -8", "#C98A8A", 3.5), 846, 508, 1.2)
    return o

# ---------------- Mediennutzung ----------------
@bild("medien-nutzung", (235, 0, 540, 540))
def K_medien():
    o = k_verl("#2C8C8C", "#54B3AA") + schein(470, 260, 470, "#D9FFF0", .65)
    for x in range(20, 960, 90):
        for i, y in enumerate(range(30, 380, 90)): o += kreis(x + (45 if i % 2 else 0), y, 5, "#FFFFFF", 'opacity=".16"')
    # Fenster: draußen Sonne, Wiese, Fußball
    o += rect(572, 30, 222, 210, "#1F6A6E", 10, 'opacity=".3"') + rect(562, 22, 222, 210, CREME, 10)
    f = rect(576, 36, 194, 182, "#BDE6FA")
    inn = f + sonne(732, 76, 26) + wolke(618, 72, .45) + pfad("M576 152C640 126 700 160 770 140V220H576Z", "#8CCB6A") + pfad("M576 180C640 164 710 190 770 172V220H576Z", "#5FAE5A") + laubbaum(752, 172, .34)
    inn += linie("M586 178V132H640V178", "#FFFFFF", 5) + linie("M598 134V176M612 134V176M626 134V176M586 148H640M586 162H640", "#FFFFFF", 1.5)
    ball = kreis(677, 168, 24, "#FFFFFF"); inn += schatten(682, 200, 24, 5, "#1F4A22", .35) + ball + in_form(ball, ell(696, 180, 18, 26, "#C9D2DC") + pfad("M677 158L687 166L683 177H671L667 166Z", NACHT) + "".join(kreis(677+26*cos(t), 168+26*sin(t), 7, NACHT) for t in [-pi/2 + i*2*pi/5 for i in range(5)]) + linie("M677 158V146M687 166L698 161M683 177L690 188M671 177L664 188M667 166L656 161", NACHT, 2)) + linie("M642 156h-18M646 172h-22M642 188h-14", "#FFFFFF", 4)
    o += in_form(f, inn) + rect(670, 36, 7, 182, CREME) + rect(576, 122, 194, 7, CREME) + rect(552, 224, 242, 18, SAND, 6)
    # Regal links oben mit Pflanze
    o += rect(150, 148, 190, 14, HOLZ, 4) + rect(150, 156, 190, 6, HOLZ_D) + buecher(166, 148, ((22, 74, ROT, ROT_D), (26, 88, CREME, SAND), (20, 68, GELB, GELB_D), (24, 80, NACHT, NACHT_D)))
    o += "".join(blatt(300, 122, l, l*.28, w, "#63BD86", GRUEN_D) for l, w in ((50, -90), (46, -135), (46, -45), (38, -170), (38, -10))) + pfad("M280 120H320L312 148H288Z", ORANGE) + rect(278, 116, 44, 10, ORANGE_D, 3)
    # Boden und runder Teppich
    o += rect(0, 346, B, 200, "#E9B678") + rect(0, 346, B, 12, "#C28449") + "".join(linie(f"M0 {y}H960", "#D6A063", 3) for y in (392, 446, 508))
    o += ell(480, 452, 420, 98, ORANGE_D) + ell(480, 446, 414, 92, ORANGE) + f'<ellipse cx="480" cy="446" rx="368" ry="76" fill="none" stroke="{GELB}" stroke-width="10"/><ellipse cx="480" cy="446" rx="336" ry="66" fill="none" stroke="{CREME}" stroke-width="4" stroke-dasharray="14 14"/>'
    o += "".join(linie(f"M{x} {y}l{d} 4", CREME, 4) for y in range(420, 480, 9) for x, d in ((66 + abs(y-446)//3, -18), (894 - abs(y-446)//3, 18)))
    k0 = len(o)
    # Radio hinten links
    o += schatten(286, 414, 92, 11, "#6A2A08", .3) + linie("M330 292L372 214", METALL_D, 5) + kreis(372, 214, 6, METALL)
    o += linie("M236 292C236 266 316 266 316 292", BRAUN_D, 9) + rect(204, 286, 156, 122, ROT, 24) + rect(322, 286, 38, 122, ROT_D, 18) + rect(214, 406, 18, 10, NACHT, 3) + rect(330, 406, 18, 10, NACHT, 3)
    o += kreis(256, 356, 38, CREME) + "".join(kreis(256+a*11, 356+b*11, 3.5, "#8A5030") for a in range(-3, 4) for b in range(-3, 4) if a*a+b*b <= 9) + rect(304, 302, 44, 30, CREME, 6) + linie("M310 318H342", "#C9B48A", 3) + linie("M328 306V328", ROT, 3.5) + kreis(312, 364, 11, NACHT) + kreis(339, 364, 11, NACHT) + linie("M312 364v-9M339 364l6 -6", CREME, 3) + rect(216, 294, 74, 8, ROT_H, 4)
    o += "".join(g(ell(0, 0, 9, 7, CREME, -20) + linie("M8 -2V-30C16 -26 22 -22 20 -12", CREME, 4), x, y, s, w) for x, y, s, w in ((188, 250, 1, -12), (228, 208, .75, 14), (392, 182, .6, 8)))
    # Tablet hinten rechts, mit Ständer
    o += schatten(678, 420, 86, 10, "#6A2A08", .3) + g(rect(-66, -74, 132, 148, NACHT_D, 14) + rect(-70, -76, 132, 148, NACHT, 14) + rect(-60, -66, 112, 128, "#8FD8FF", 5) + pfad("M-60 24C-30 0 0 40 52 8V57Q52 62 47 62H-55Q-60 62 -60 57Z", "#5FAE5A") + kreis(24, -36, 13, GELB) + kreis(-4, -4, 28, "#FFFFFF", 'opacity=".9"') + pfad("M-13 -20L15 -4L-13 12Z", ROT) + rect(-48, 46, 88, 6, "#FFFFFF", 3) + rect(-48, 46, 36, 6, ROT, 3) + pfad("M-60 -66H-20L-60 6Z", "#FFFFFF", 'opacity=".25"'), 668, 340, 1, 6)
    # Sanduhr daneben
    o += schatten(778, 430, 36, 7, "#6A2A08", .3)
    gl = "M756 338H800C800 364 784 372 784 382C784 392 800 400 800 424H756C756 400 772 392 772 382C772 372 756 364 756 338Z"
    o += pfad(gl, "#E8FAFF", 'opacity=".85"') + pfad("M763 356H793C790 366 781 372 778 378C775 372 766 366 763 356Z", GELB) + linie("M778 376V410", GELB_D, 3) + pfad("M760 424C762 412 772 404 778 404C784 404 794 412 796 424Z", GELB) + linie("M763 346C763 358 768 364 772 368", "#FFFFFF", 4)
    o += rect(746, 326, 64, 14, HOLZ_D, 6) + rect(746, 422, 64, 14, HOLZ_D, 6) + rect(749, 338, 6, 84, HOLZ) + rect(801, 338, 6, 84, "#8A5424")
    # Kind im Schneidersitz
    h, hd = HAUT[1]
    o += schatten(480, 478, 140, 17, "#6A2A08", .32)
    o += mensch(480, 408, 1.08, 1, "rot", "kurz", (GELB, GELB_D), ((-80, -32, -44, 14), (80, -32, 44, 14)), mund="lacht", blick=.7, neig=4)
    # Beine gekreuzt
    o += pfad("M424 424C380 430 348 456 366 476C392 496 450 470 500 462L508 434Z", "#3B5FB8") + pfad("M536 424C580 430 612 456 594 476C568 496 510 470 460 462L452 434Z", "#2F4A8C") + pfad("M420 420H540L536 446C500 458 460 458 424 446Z", "#3B5FB8")
    o += ell(512, 471, 30, 17, ROT, -14) + ell(448, 471, 30, 17, ROT_D, 14) + linie("M496 480Q514 490 538 470M464 480Q446 490 422 470", CREME, 5)
    for x, f in ((434, h), (526, hd)): o += kreis(x, 426, 16, f)
    # Zeitung vorn links
    o += schatten(296, 516, 98, 10, "#6A2A08", .3)
    z_ = rect(-86, -60, 172, 116, "#FFFDF4", 4) + rect(0, -60, 86, 116, "#EDE8DA", 4) + rect(-74, -50, 148, 16, NACHT, 3) + rect(-74, -24, 66, 48, "#A3C4FB") + pfad("M-74 24L-54 -4L-38 14L-28 4L-8 24Z", GRUEN) + kreis(-22, -12, 6, GELB) + "".join(rect(8, -22+i*12, 66 - (i % 3)*10, 5, "#9A948A", 2) for i in range(6)) + "".join(rect(-74, 32+i*10, 66 - i*12, 5, "#9A948A", 2) for i in range(2)) + linie("M0 -32V56", "#D5CDB8", 2)
    o += g(rect(-82, -54, 172, 116, "#D9D2BF", 4) + z_, 290, 462, 1, -12)
    # Buch vorn Mitte
    o += schatten(470, 530, 120, 9, "#6A2A08", .3) + buch(470, 520, .62, TUERKIS, TUERKIS_D) + pfad("M476 472h13v40l-6 -7l-7 7Z", ROT)
    # Kopfhörer vorn rechts
    o += schatten(682, 516, 92, 11, "#6A2A08", .3)
    o += linie("M634 484C628 396 734 396 728 484", NACHT, 15) + linie("M646 440C662 416 700 416 716 440", "#3B5FB8", 6)
    for x, w in ((636, 14), (726, -14)): o += ell(x, 484, 26, 34, LILA, w) + ell(x + (13 if x < 680 else -13), 486, 15, 28, LILA_D, w) + ell(x-8, 472, 7, 11, LILA_H, w)
    o += linie("M636 516C640 536 690 516 700 532C708 544 750 534 766 520", NACHT, 4)
    # Zweiter Blick: ein kleiner blühender Kaktus schaut zu
    kk = pfad("M-13 -30C-15 -68 15 -68 13 -30Z", GRUEN) + pfad("M2 -62C12 -60 15 -48 13 -30H2Z", GRUEN_D) + linie("M-12 -38C-30 -36 -28 -50 -28 -58", GRUEN, 11) + linie("M12 -44C28 -42 28 -54 28 -62", GRUEN_D, 11)
    kk += "".join(linie(f"M{a} {b}l{c} -3", CREME, 2) for a, b, c in ((-6, -52, -4), (5, -46, 4), (-4, -38, -4), (6, -34, 4), (-28, -52, -4), (28, -56, 4)))
    kk += "".join(kreis(6*cos(i*2*pi/5), -68+6*sin(i*2*pi/5), 5, "#FF7BA8") for i in range(5)) + kreis(0, -68, 4, GELB)
    kk += pfad("M-24 -30H24L17 6H-17Z", ROT) + pfad("M4 -30H24L17 6H4Z", ROT_D) + rect(-28, -34, 56, 10, ROT_H, 3) + rect(4, -34, 24, 10, ROT, 3)
    o += schatten(832, 448, 34, 6, "#6A2A08", .3) + g(kk, 828, 442, 1.05)
    o = o[:k0] + g(o[k0:], 48.0, 53.0, 0.9)
    return o

# ---------------- Internet ----------------
@bild("internet", (262, 0, 540, 540))
def K_internet():
    o = k_verl("#0F1640", "#27336E") + schein(490, 240, 440, "#3E8BFF", .6) + sterne(46, 500, 31, "#8FB6F8")
    X, Y, R = 490, 244, 226
    o += schein(X, Y, R*1.35, "#5FE0FF", .4) + kreis(X, Y, R, "#1C3F8E", 'opacity=".85"') + schein(X-70, Y-80, 180, "#59B8FF", .7)
    # Kontinente als Lichtflächen
    o += in_form(kreis(X, Y, R, "#000"), "".join(pfad(d, "#4FD0E8", 'opacity=".28"') for d in ("M300 130C340 80 420 70 440 100C460 130 420 140 410 170C396 200 370 180 350 200C330 220 340 250 320 262C300 250 280 180 300 130Z", "M390 270C420 260 456 280 450 310C444 340 420 350 414 390C396 396 390 350 382 330C370 300 372 280 390 270Z", "M520 90C570 60 660 90 690 150C700 180 660 180 640 170C610 160 600 200 570 190C540 180 560 150 530 140C510 130 500 104 520 90Z", "M560 220C600 210 640 230 630 270C616 300 590 290 586 330C570 350 556 320 560 290C540 260 530 232 560 220Z", "M640 320C670 310 700 330 690 356C670 372 636 350 640 320Z")))
    netz = "".join(f'<ellipse cx="{X}" cy="{Y}" rx="{a}" ry="{R}" fill="none" stroke="#8FE8FF" stroke-width="2.2" opacity=".55"/>' for a in (70, 142, 202, R))
    for dy in (-160, -82, 0, 82, 160):
        a = (R*R - dy*dy)**.5; netz += linie(f"M{X-a:.0f} {Y+dy}Q{X} {Y+dy+34} {X+a:.0f} {Y+dy}", "#8FE8FF", 2.2, 'opacity=".55"')
    o += netz
    # Verbindungen und Knoten
    kn = [(330, 118), (420, 74), (552, 62), (652, 130), (300, 236), (684, 248), (340, 350), (640, 352), (500, 36), (398, 160), (592, 156), (270, 160), (712, 176)]
    kanten = [(0, 1), (1, 2), (2, 3), (0, 4), (3, 5), (4, 6), (5, 7), (1, 9), (9, 0), (9, 4), (2, 10), (10, 3), (10, 5), (1, 8), (8, 2), (11, 0), (11, 4), (12, 3), (12, 5), (9, 10)]
    o += "".join(linie(f"M{kn[a][0]} {kn[a][1]}L{kn[b][0]} {kn[b][1]}", "#D9FBFF", 2.5, 'opacity=".75"') for a, b in kanten)
    for i, (x, y) in enumerate(kn):
        f = (GELB_H, "#8FF5C8", "#FFFFFF", "#FF9FC0")[i % 4]; o += schein(x, y, 26, f, .9) + kreis(x, y, 9 if i % 3 == 0 else 6.5, f)
    for a, b, t in ((0, 1, .5), (3, 5, .35), (4, 6, .6), (10, 5, .5)):
        o += rect(kn[a][0]+(kn[b][0]-kn[a][0])*t-9, kn[a][1]+(kn[b][1]-kn[a][1])*t-6, 18, 12, "#FFFFFF", 2) + linie(f"M{kn[a][0]+(kn[b][0]-kn[a][0])*t-8:.0f} {kn[a][1]+(kn[b][1]-kn[a][1])*t-4:.0f}l8 5l8 -5", "#3B5FB8", 2)
    # Bodenplatte aus Licht
    o += pfad("M-10 462C220 430 740 430 970 462V550H-10Z", "#16204E") + pfad("M-10 466C220 434 740 434 970 466L970 474C740 444 220 444 -10 474Z", "#4F7BD8") + ell(540, 478, 230, 26, "#FFC94F", 0, 'opacity=".2"')
    k0 = len(o)
    # Großes Vorhängeschloss als Tor
    o += schatten(560, 480, 160, 16, "#050920", .55) + schein(560, 340, 220, "#FFD96B", .55)
    buegel = "M472 300V224C472 110 648 110 648 224V300"
    o += linie(buegel, "#9AA8BC", 40) + linie(buegel, "#DDE6EE", 27) + linie("M466 296V224C466 170 496 142 530 136", "#FFFFFF", 9)
    koerper = rect(426, 270, 268, 208, GELB, 34); o += koerper + in_form(koerper, rect(584, 260, 130, 240, GELB_D) + rect(426, 444, 268, 34, "#C07F14", 0, 'opacity=".55"') + pfad("M450 270H490L440 420H426V330Z", "#FFFFFF", 'opacity=".25"'))
    o += rect(442, 286, 236, 176, "none", 24, f'stroke="{GELB_H}" stroke-width="6"')
    o += "".join(kreis(x, y, 8, "#B87810") + kreis(x-2, y-2, 4, GELB_H) for x in (464, 656) for y in (308, 440))
    o += kreis(560, 362, 46, GELB_D) + kreis(560, 362, 36, "#C07F14") + pfad("M560 338C578 338 584 362 570 370L577 402H543L550 370C536 362 542 338 560 338Z", NACHT_D)
    # Kind mit großem Schlüssel
    o += schatten(316, 508, 70, 12, "#050920", .55)
    o += mensch(312, 374, .84, 3, "schwarz", "zoepfe", (ROT, ROT_D), ((68, -4, 68, -4), (96, 14, 138, -6)), mund="lacht", blick=.9, hose=(TUERKIS, TUERKIS_D))
    sch = f'<circle cx="0" cy="0" r="30" fill="none" stroke="{GELB}" stroke-width="17"/><circle cx="0" cy="0" r="30" fill="none" stroke="{GELB_H}" stroke-width="5" stroke-dasharray="50 140" stroke-dashoffset="-95"/>' + rect(34, -10, 188, 20, GELB, 8) + rect(34, 2, 188, 8, GELB_D, 4) + rect(176, 8, 16, 30, GELB_D, 3) + rect(202, 8, 18, 22, GELB, 3) + rect(38, -14, 10, 28, GELB_D, 4)
    o += g(sch, 320, 366)
    # zwei Fäuste umschließen den Schaft: Daumen oben, Finger vorn herum
    for x, (h_, d_) in ((372, HAUT[3]), (430, HAUT[3])):
        o += rect(x-17, -17+366, 34, 36, h_, 14) + "".join(rect(x-17+i*11.5, 366, 11, 23, h_, 5.5) for i in range(3)) + "".join(linie(f"M{x-5.7+i*11.5} 370v14", d_, 2.5) for i in range(2)) + ell(x-2, 353, 14, 7.5, h_, -8) + linie(f"M{x-12} 361q10 3 24 -2", d_, 2.5)
    o += "".join(k_stern(x, y, r, "#FFF3B0", 0, 4, .25) for x, y, r in ((534, 340, 15), (706, 278, 14), (420, 252, 10), (496, 140, 8)))
    # Zweiter Blick: der Phishing-Fisch lauert im Dunkeln, seine Angel hat einen Brief als Köder
    fi = pfad("M-44 0C-30 -30 20 -34 42 -6L66 -24C60 -8 60 8 66 24L42 6C20 34 -30 30 -44 0Z", "#3E7F6A") + pfad("M-44 0C-30 30 20 34 42 6L66 24C62 12 60 6 60 0Z", "#2C5E50") + pfad("M-6 -26L14 -42L24 -20Z", "#2C5E50") + pfad("M-44 2L-22 4L-36 12Z", "#122A28") + kreis(-22, -8, 9, "#FFF3B0") + kreis(-24, -7, 4.5, NACHT_D) + linie("M-34 -20L-12 -16", "#122A28", 5) + linie("M4 -10Q12 0 4 10M16 -10Q24 0 16 10", "#63BD86", 3)
    o += schein(760, 396, 90, "#3FA36C", .35) + g(fi, 756, 404, .95)
    o += linie("M738 414L712 356", "#C8A06A", 5) + linie("M712 356C698 390 706 436 714 464", "#D9E4FF", 1.8) + linie("M714 464v14q0 10 -8 8q-6 -2 -5 -8", METALL_D, 3.5) + g(rect(-17, -11, 34, 23, "#FFFFFF", 3) + linie("M-15 -9L0 3L15 -9", "#5C8BE4", 3) + kreis(10, -10, 6, ROT), 715, 462, 1, 10) + ell(734, 416, 9, 6, "#4C9A80", 40)
    o = o[:k0] + g(o[k0:], 42.7, 39.2, 0.92)
    return o


# ---------- Steine und Fossilien ----------

@bild("steine", (205, 0, 540, 540))
def steine():
    rnd = random.Random(7)
    d, v = verlauf([(0, "#A9DEC3", 1), (1, "#E9F4D3", 1)]); o = d + rect(-20, 0, 1000, H, v) + schein(250, 90, 330, "#FFF3C4", .9)
    # Vulkan weit hinten
    o += pfad("M560 250L690 92Q706 80 722 84L752 86Q766 84 778 98L930 250Z", "#86BBA5") + pfad("M735 86L752 86Q766 84 778 98L930 250H790Z", "#6FA892")
    o += "".join(ell(x, y, a, b, f) for x, y, a, b, f in ((742, 62, 46, 24, "#F4F8EC"), (778, 38, 58, 28, "#EAF3E4"), (826, 18, 50, 24, "#F4F8EC"))) + linie("M736 88C730 116 742 130 734 156", "#F58A2C", 9) + linie("M756 90C764 112 758 124 768 142", "#F9BC3C", 6)
    # Felswand aus Schichten
    lagen = [(196, "#8FCB8E"), (214, "#D9A566"), (262, "#F0CC8F"), (304, "#C98550"), (350, "#E8B878"), (400, "#A9663F"), (446, "#C98F5E")]
    def welle(y, a=10): return f"M-20 {y}C140 {y-a*2} 260 {y+a*2} 420 {y}S700 {y-a*2} 980 {y+a}V560H-20Z"
    o += "".join(pfad(welle(y), f) for y, f in lagen)
    for y, f, n in ((236, "#C08D50", 16), (284, "#DDB473", 14), (328, "#AF6F3E", 15), (376, "#D2A05F", 14), (424, "#8F5232", 15)):
        for i in range(n): x = rnd.uniform(0, 940); o += linie(f"M{x:.0f} {y+rnd.uniform(-6,6):.0f}h{rnd.uniform(18,52):.0f}", f, 4)
    o += "".join(linie(f"M{x} 198q-6 -16 -12 -22M{x} 198q2 -18 4 -28M{x} 198q8 -12 16 -18", "#5FAE72", 4) for x in (60, 190, 905))
    # Ammonit in der Wand
    def ammonit(x, y, r, hell, mittel, tief):
        aus = ""
        pts = [(r*(.99**i)*cos(-.5 + i*.155), r*(.99**i)*sin(-.5 + i*.155)) for i in range(0, 260)]
        aus += g(pfad("M" + "L".join(f"{px:.1f} {py:.1f}" for px, py in pts[:41]) + "Z", "#5F3522", 'opacity=".35"'), 8, 10) + pfad("M" + "L".join(f"{px:.1f} {py:.1f}" for px, py in pts[:41]) + "Z", mittel)
        for i in range(0, 170, 2):
            a = -.5 + i*.155; R1 = r*(.99**i); R2 = r*(.99**(i+40.5))
            if R1 < r*.13: break
            aus += linie(f"M{R1*cos(a)*.96:.1f} {R1*sin(a)*.96:.1f}Q{(R1+R2)/2*cos(a+.1):.1f} {(R1+R2)/2*sin(a+.1):.1f} {R2*cos(a+.02)*1.05:.1f} {R2*sin(a+.02)*1.05:.1f}", hell, max(2.5, R1*.055))
        aus += linie("M" + "L".join(f"{px:.1f} {py:.1f}" for px, py in pts[40:]), tief, 6)
        return g(aus + ell(-r*.38, -r*.52, r*.3, r*.12, "#fff", -38, 'opacity=".28"'), x, y)
    o += ell(488, 322, 160, 140, "#8F5232", -6, 'opacity=".55"') + ammonit(492, 308, 148, "#F7DDA9", "#D9964A", "#7E452A")
    # kleine Fossilien: Muschel und Farn
    mu = pfad("M0 46C-54 40 -62 -8 -36 -30C-14 -48 14 -48 36 -30C62 -8 54 40 0 46Z", "#F6E3BE") + "".join(linie(f"M0 42L{x} {y}", "#CFA878", 4) for x, y in ((-44, -8), (-27, -28), (-9, -37), (9, -37), (27, -28), (44, -8))) + pfad("M-16 40H16L10 54H-10Z", "#E2C08D")
    o += ell(252, 292, 66, 58, "#9C6238", 0, 'opacity=".4"') + g(mu, 250, 284, .95, -16)
    farn = linie("M0 70C-6 30 -2 -20 20 -76", "#5F3522", 6) + "".join(linie(f"M{-3+i*2.2:.0f} {56-i*16}Q{s*(30-i*2.4):.0f} {44-i*16} {s*(46-i*4.6)+i*2:.0f} {30-i*16}", "#5F3522", 8-i*.5) for i in range(8) for s in (-1, 1))
    o += g(farn, 820, 318, 1.05, 14, 'opacity=".72"')
    # Boden mit Steinen davor
    o += pfad("M-20 470C180 440 380 486 560 466S840 448 980 470V560H-20Z", F4) + pfad("M-20 496C200 474 420 508 620 492S860 482 980 496V560H-20Z", "#174B3E")
    def stein(x, y, b, h, f, d_, l, e=""):
        s = pfad(f"M{-b} {h*.5}C{-b*1.06} {-h*.2} {-b*.5} {-h} {b*.05} {-h}C{b*.7} {-h*.96} {b*1.05} {-h*.15} {b} {h*.5}C{b*.6} {h*.72} {-b*.6} {h*.72} {-b} {h*.5}Z", f)
        return g(s + in_form(s, ell(b*.55, h*.45, b*.9, h*.9, d_) + ell(-b*.1, -h*.35, b*.95, h*.75, f) + e) + ell(-b*.38, -h*.6, b*.24, h*.1, l, -18), x, y)
    # Granit mit Sprenkeln
    spr = "".join(ell(rnd.uniform(-84, 84), rnd.uniform(-56, 40), rnd.uniform(3, 8), rnd.uniform(2, 5), rnd.choice(["#4B5568", "#F2F4F5", "#E3A08D", "#4B5568"]), rnd.uniform(0, 90)) for _ in range(75))
    o += schatten(270, 506, 120, 14, "#0E2A22", .5) + stein(268, 468, 92, 60, "#BFC6CC", "#98A2AC", "#fff", spr)
    # Amethystdruse
    def druse(x, y):
        h = pfad("M-112 62C-132 -6 -96 -92 -14 -104C72 -114 126 -50 116 30C112 66 92 78 60 80H-76C-96 80 -106 76 -112 62Z", "#8A7462") + pfad("M60 -88C112 -62 124 -12 116 30C112 66 92 78 60 80H10C90 60 100 -20 60 -88Z", "#6C5848")
        h += pfad("M-88 46C-102 -6 -74 -72 -12 -80C56 -88 98 -38 90 24C86 52 72 58 50 60H-58C-76 60 -84 56 -88 46Z", "#EFE6F4") + pfad("M-76 40C-88 -4 -64 -62 -10 -69C50 -76 86 -32 79 22C76 44 64 48 44 50H-50C-66 50 -73 48 -76 40Z", "#4A2F7C")
        loch = pfad("M-76 40C-88 -4 -64 -62 -10 -69C50 -76 86 -32 79 22C76 44 64 48 44 50H-50C-66 50 -73 48 -76 40Z", "#000"); z = ""
        for cx, cy, b, l, w in ((-62, 30, 15, 58, 58), (-64, -6, 14, 46, 92), (-46, -40, 14, 44, 138), (-8, -62, 15, 46, 176), (34, -54, 14, 46, 212), (66, -22, 14, 44, 250), (72, 14, 14, 50, 282), (-34, 50, 17, 66, 20), (52, 48, 16, 60, -24), (-6, 56, 20, 84, 4), (24, 54, 15, 54, -12)):
            z += g(pfad(f"M{-b} 0V{-l*.62:.0f}L0 {-l}V0Z", "#B99BE8") + pfad(f"M{b} 0V{-l*.62:.0f}L0 {-l}V0Z", "#8257C4") + pfad(f"M{-b*.35:.0f} 0V{-l*.72:.0f}L0 {-l}L{b*.35:.0f} {-l*.72:.0f}V0Z", "#9C76D8"), cx, cy, 1, w)
        return g(h + in_form(loch, z + ell(0, -8, 60, 34, "#fff", 0, 'opacity=".07"')) + "".join(pfad(f"M{a} {b_-9}L{a+3} {b_-3}L{a+9} {b_}L{a+3} {b_+3}L{a} {b_+9}L{a-3} {b_+3}L{a-9} {b_}L{a-3} {b_-3}Z", "#fff") for a, b_ in ((-22, -18), (36, -4))), x, y)
    o += schatten(618, 508, 130, 15, "#0E2A22", .5) + druse(614, 428)
    o += schatten(440, 512, 62, 9, "#0E2A22", .5) + stein(438, 488, 52, 34, "#E9553D", "#B9382A", "#F8A48F", linie("M-60 4C-20 -14 20 10 60 -10", "#F7C9B4", 7))
    o += stein(800, 490, 64, 40, "#4B5568", "#36404F", "#8793A5") + stein(896, 502, 44, 28, "#F0D9A8", "#D3B377", "#fff") + stein(96, 498, 70, 38, "#F4F0E6", "#D5CDBB", "#fff", linie("M-80 10C-20 -6 20 16 80 -6", "#C9BFA8", 5)) + stein(364, 514, 26, 15, "#5FAE9A", "#3F8A78", "#BFE6DA")
    return o


# ---------- Sterne und Weltraum ----------

@bild("sternenhimmel", (250, 0, 540, 540))
def sternenhimmel():
    rnd = random.Random(11)
    d, v = verlauf([(0, "#0F1A4A", 1), (.62, "#2F4A96", 1), (1, "#6C8FD0", 1)]); o = d + rect(-20, 0, 1000, H, v)
    # Milchstraße schräg über den Himmel
    o += g("".join(ell(rnd.uniform(-560, 560), rnd.gauss(0, 30), rnd.uniform(60, 150), rnd.uniform(22, 52), f, 0, f'opacity="{a}"') for f, a in (("#8FA6EE", .07), ("#C9B6F2", .07), ("#FFFFFF", .05)) for _ in range(16)), 470, 190, 1, -32)
    o += "".join(kreis(rnd.uniform(0, 960), rnd.uniform(0, 400), rnd.choice((1.2, 1.7, 2.3)), "#E9EEFF", f'opacity="{rnd.uniform(.45, .95):.2f}"') for _ in range(150))
    o += g("".join(kreis(rnd.uniform(-540, 540), rnd.gauss(0, 34), rnd.choice((1, 1.5, 2)), "#FFFFFF", 'opacity=".8"') for _ in range(130)), 470, 190, 1, -32)
    def stern(x, y, r, f="#FFF6D8"): return schein(x, y, r*2.6, f, .34) + pfad("M" + "L".join(f"{x + (r if i % 2 == 0 else r*.42)*sin(i*pi/4):.1f} {y - (r if i % 2 == 0 else r*.42)*cos(i*pi/4):.1f}" for i in range(8)) + "Z", f) + kreis(x, y, r*.42, "#FFFFFF")
    # Großer Wagen
    w = [(300, 196), (372, 150), (436, 158), (500, 170), (522, 234), (628, 222), (640, 142)]
    o += linie("M" + "L".join(f"{x} {y}" for x, y in w) + "L500 170", "#9DB4F2", 4, 'opacity=".85"') + "".join(stern(x, y, 17 if i != 3 else 13) for i, (x, y) in enumerate(w))
    # Sternschnuppe
    d, v = verlauf([(0, "#FFF3C4", 0), (1, "#FFF3C4", .95)], "waagerecht"); o += d + g(pfad("M-150 0L0 -6A6 6 0 0 1 0 6Z", v) + kreis(0, 0, 6, "#FFFFFF"), 800, 250, 1, 24)
    # Hügel, Bäume
    o += pfad("M-20 430C140 372 320 420 470 398S800 356 980 412V560H-20Z", "#2B5A7A") + pfad("M-20 470C180 430 360 476 540 446S840 430 980 462V560H-20Z", "#1D4A57")
    o += "".join(tanne(x, y, q, "#163E49", "#0F323C") for x, y, q in ((40, 478, 1.1), (112, 486, .8), (880, 470, 1), (938, 478, 1.3)))
    o += pfad("M-20 506C200 470 420 508 620 484S860 486 980 500V560H-20Z", "#123540")
    # Fernrohr auf drei Beinen, zeigt zum Wagen
    o += schatten(440, 512, 92, 10, "#07191F", .5)
    o += linie("M424 400L386 512M436 400L494 510", HOLZ_D, 11) + linie("M430 398L438 516", HOLZ, 12) + kreis(430, 396, 15, METALL_D) + kreis(428, 393, 9, METALL)
    rohr = rect(-92, -19, 150, 38, "#E9553D", 7) + rect(-92, 2, 150, 17, "#C63E2C", 6) + rect(52, -25, 62, 50, "#F3F1EA", 8) + rect(52, 3, 62, 22, "#CDD3DA", 7) + ell(114, 0, 8, 25, "#22366B") + ell(113, -4, 4, 13, "#8FB0F5") + rect(-124, -11, 36, 22, "#3A4A78", 5) + rect(-136, -14, 14, 28, "#22366B", 4) + rect(-30, -30, 62, 9, "#F9BC3C", 4) + rect(-80, -13, 126, 6, "#F58A72", 3)
    o += g(rohr, 430, 372, 1, -42)
    # Kind daneben, zeigt nach oben
    hx, hy = 560, 404
    o += schatten(566, 514, 52, 8, "#07191F", .5)
    o += linie("M552 470V506M578 470V506", "#22366B", 17) + pfad("M540 512C540 500 562 500 562 512ZM568 512C568 500 592 500 592 512Z", "#7A4A2E")
    o += pfad("M536 482C530 442 540 424 565 424S600 442 594 482Z", "#F9BC3C") + pfad("M574 424C594 428 600 446 594 482H578C586 460 586 440 574 424Z", "#E29A1E")
    o += linie("M588 440L628 388", "#F9BC3C", 16) + kreis(632, 383, 8.5, "#EDB98F") + linie("M632 380L641 366", "#EDB98F", 6) + linie("M544 442L528 472", "#E29A1E", 15) + kreis(526, 477, 8, "#EDB98F")
    o += kreis(565, 396, 29, "#EDB98F") + pfad("M535 396C531 366 548 354 566 354S600 366 595 392C580 388 566 380 558 372C554 384 546 392 535 396Z", "#E9553D") + kreis(566, 352, 9, "#FFF3DC") + linie("M537 393C552 390 556 380 559 374C568 383 582 390 594 391", "#FFF3DC", 8)
    o += kreis(577, 398, 3, "#3A2A22") + kreis(590, 396, 2.6, "#3A2A22") + linie("M578 409Q585 414 590 408", "#A85F45", 3)
    return o


# ---------- Schmetterlinge ----------

@bild("schmetterlinge", (230, 0, 540, 540))
def schmetterlinge():
    d, v = verlauf([(0, "#A9DDF0", 1), (.6, "#D9F0D6", 1), (1, "#EEF3C4", 1)]); o = d + rect(-20, 0, 1000, H, v) + schein(220, 90, 330, "#FFF4C2", .95)
    o += huegel(400, "#A6D8A8", 30, 1) + huegel(456, "#7CC48D", 22, 3) + huegel(506, "#55A873", 14, 0)
    z = random.Random(6)
    o += "".join(blume(x, y, h, s, f, m, 7, n) for x, y, h, s, f, m, n in ((70, 520, 90, .8, "#FFFFFF", GELB, 8), (128, 540, 120, .9, "#F58AA8", GELB, -6), (880, 530, 110, .9, "#FFFFFF", GELB, -10), (930, 548, 80, .8, "#F58AA8", GELB, 6), (812, 548, 70, .7, "#FFFFFF", GELB, 4)))
    # Distel, auf der der Falter sitzt
    o += linie("M500 560C496 500 500 450 498 392", GRUEN_D, 16)
    for x, y, l, w in ((500, 500, 150, -24), (500, 516, 160, 204), (498, 452, 90, -40), (498, 462, 90, 216)): o += blatt(x, y, l, 24, w)
    kopf = pfad("M436 384C430 430 462 452 498 452C534 452 568 430 560 384Z", "#4E8F5C")
    o += kopf + in_form(kopf, ell(556, 430, 60, 60, "#35734A") + "".join(linie(f"M{x} {y}l8 9l8 -9", "#8CC58F", 4) for y in (398, 414, 430) for x in range(426 + (y % 4)*5, 570, 18)))
    for i in range(46):
        w = -90 + (i/45*2 - 1)*84; l = 118 + z.randint(-12, 12); q = w*pi/180
        o += linie(f"M{498 + 34*cos(q):.0f} {392 + 12*sin(q):.0f}L{498 + l*cos(q):.0f} {398 + l*.78*sin(q):.0f}", z.choice(("#B06BD0", "#C98AE0", "#9A55BE", "#D9A6EC")), 7)
    # Tagpfauenauge von oben: rechte Flügel zeichnen, linke spiegeln
    R1, R2, SW = "#D2502C", "#A93B1E", "#2B1B1E"
    hinten = "M10 6C50 -6 128 14 168 58C196 90 186 138 150 156C138 164 128 158 120 166C98 180 66 166 48 130C32 98 14 50 10 6Z"
    vorne = "M6 -6C30 -60 100 -146 176 -166C200 -172 218 -160 214 -142C208 -124 216 -112 210 -92C204 -70 206 -44 186 -18C160 8 70 24 8 14Z"
    def fluegel():
        h = pfad(hinten, "#6B5148")
        f = h + in_form(h, pfad("M4 0C50 -8 110 10 132 52C140 92 112 128 74 134C36 110 14 50 4 0Z", "#B5482A") + ell(138, 96, 43, 41, "#E2CFA4") + ell(140, 98, 33, 32, SW) + ell(142, 98, 20, 20, "#4E79D8") + ell(147, 92, 8, 7, "#A9C8FF") + linie("M44 40C64 70 76 100 84 136", "#7C4A35", 5, 'opacity=".6"'))
        v_ = pfad(vorne, "#5A4038")
        f += v_ + in_form(v_, pfad("M0 -4C30 -56 92 -132 160 -150C186 -132 190 -60 170 -22C140 0 60 18 0 14Z", R1) + pfad("M0 14C60 18 140 0 172 -22L180 -60C130 -20 60 0 0 2Z", R2, 'opacity=".75"')
            + pfad("M62 -104L96 -130C104 -112 96 -92 82 -84Z", SW) + pfad("M106 -140L130 -152C138 -130 132 -108 116 -100C102 -108 102 -124 106 -140Z", "#F7D36A") + pfad("M132 -154L160 -166C168 -140 160 -112 138 -100C126 -112 128 -134 132 -154Z", SW)
            + ell(172, -118, 31, 34, "#F4D27A", 20) + ell(174, -118, 23, 26, "#B5402A", 20) + ell(180, -122, 14, 17, "#4E79D8", 20) + ell(183, -126, 5, 7, "#CFE0FF", 20)
            + kreis(176, -66, 5.5, "#F3F6FF") + kreis(180, -46, 4.5, "#F3F6FF") + ell(96, -48, 13, 11, SW) + ell(112, -18, 11, 9, SW) + pfad("M36 -4C60 2 110 -2 132 -14C120 6 70 16 36 12Z", SW, 'opacity=".45"'))
        return f
    fl = fluegel()
    falter = g(fl, 0, 0, 1.08) + g(fluegel(), 0, 0, -1.08)
    koerper = pfad("M-12 -30C-16 0 -13 30 -9 78C-6 104 6 104 9 78C13 30 16 0 12 -30C8 -44 -8 -44 -12 -30Z", "#3D2A28")
    falter += linie("M-5 -54C-16 -84 -34 -110 -54 -124M5 -54C16 -84 34 -110 54 -124", "#3D2A28", 4.5) + ell(-57, -126, 9, 5, "#3D2A28", 38) + ell(57, -126, 9, 5, "#3D2A28", -38)
    falter += koerper + in_form(koerper, ell(-4, -14, 9, 22, "#8A5A45") + "".join(linie(f"M-12 {y}Q0 {y+5} 12 {y}", "#6E4A40", 3) for y in range(18, 96, 12))) + kreis(0, -46, 11, "#4A3330") + kreis(-7, -50, 4.5, "#1A1012") + kreis(7, -50, 4.5, "#1A1012")
    o += schatten(520, 356, 120, 22, "#3A1F55", .22) + g(falter, 506, 236, 1.02, 10)
    # Brennnessel mit Raupe und Puppe
    o += linie("M270 560C262 470 276 380 262 262", GRUEN_D, 10)
    def nessel(x, y, l, w):
        n = 7; oben = "".join(f"L{l*(i+.55)/n:.0f} {-l*.27*sin(pi*(i+.8)/(n+.4)):.0f}L{l*(i+.75)/n:.0f} {-l*.19*sin(pi*(i+.9)/(n+.4)):.0f}" for i in range(n)); unten = "".join(f"L{l*(i+.75)/n:.0f} {l*.19*sin(pi*(i+.9)/(n+.4)):.0f}L{l*(i+.55)/n:.0f} {l*.27*sin(pi*(i+.8)/(n+.4)):.0f}" for i in reversed(range(n)))
        f = pfad(f"M0 0{oben}L{l} 0{unten}Z", "#3F9A5C"); return g(f + in_form(f, rect(0, 0, l, l, "#2B7A4C")) + linie(f"M0 0H{l*.9:.0f}", "#7CC48D", 3), x, y, 1, w)
    for x, y, l, w in ((262, 268, 84, -62), (262, 268, 84, -122), (266, 330, 112, 22), (266, 330, 112, 160), (270, 452, 122, 196)): o += nessel(x, y, l, w)
    gl = [(276 + 15*i, 448 - 8*sin(i*.72) + i*1.2) for i in range(10)]
    o += nessel(270, 440, 190, 6)
    for i, (x, y) in enumerate(gl): o += "".join(linie(f"M{x:.0f} {y-16:.0f}l{a} -12", "#1C1720", 3) for a in (-5, 5)) + ell(x, y-10, 11.5, 13, "#1F1A24" if i % 2 else "#2C2532") + "".join(kreis(x+a, y-14+b, 1.8, "#FFFFFF") for a, b in ((-4, 0), (3, 5), (4, -3))) + linie(f"M{x:.0f} {y+1:.0f}v6", "#C9853C", 4)
    x, y = gl[-1]; o += kreis(x+12, y-9, 11, "#141017") + kreis(x+16, y-12, 2.6, "#FFFFFF")
    o += linie("M188 372V384", "#F4F0E6", 3) + g(pfad("M0 0C-14 6 -20 24 -16 40L-22 46L-14 52C-12 70 -6 82 -2 90L2 82L8 90C12 78 16 60 15 44C15 24 10 6 0 0Z", "#B7C873") + pfad("M4 2C12 8 15 24 15 44C16 60 12 78 8 90L4 82C8 56 8 28 4 2Z", "#8FA24E") + linie("M-10 24L6 27M-12 38L8 41", "#8FA24E", 3), 188, 382, .9)
    # Zitronenfalter im Flug
    zf = pfad("M0 0C10 -36 46 -60 66 -56C64 -38 58 -16 40 -4C52 4 50 30 30 42C14 36 2 18 0 0Z", "#F7E04B") + pfad("M0 0C14 -6 30 -6 40 -4C52 4 50 30 30 42C14 36 2 18 0 0Z", "#EACB2C") + kreis(36, -28, 4, ORANGE) + kreis(28, 14, 4, ORANGE)
    o += g(g(zf) + g(zf, 0, 0, -1) + linie("M0 -14V24", "#5A5330", 6) + linie("M0 -14L-8 -32M0 -14L8 -32", "#8A6B3A", 3), 812, 150, .95, 24)
    o += linie("M870 230C842 262 900 282 868 316", "#FFFFFF", 4, 'stroke-dasharray="2 12" opacity=".9"') + gras(700, 540, 1.1) + gras(60, 546, 1) + gras(600, 546, .8, "#3F9A5C")
    return o


# ---------- Tiere und ihre Spuren ----------

@bild("tierspuren", (190, 0, 540, 540))
def tierspuren():
    d, v = verlauf([(0, "#CDEBD3", 1), (1, "#F7F0C8", 1)]); o = d + rect(-20, 0, 1000, H, v) + schein(600, 120, 340, "#FFF6CF", .95)
    for x, w, f in ((40, 30, "#A9CDB0"), (150, 24, "#B5D6B8"), (300, 22, "#B5D6B8"), (420, 18, "#BEDCBE"), (720, 24, "#B5D6B8"), (840, 32, "#A9CDB0"), (930, 26, "#A9CDB0")): o += rect(x, -10, w, 300, f)
    o += "".join(tanne(x, y, s, "#7DB893", "#68A681") for x, y, s in ((90, 262, .95), (230, 250, .75), (770, 254, .8), (896, 264, 1)))
    o += huegel(258, "#8CC79A", 12, 1) + huegel(300, "#66AE7C", 12, 2)
    # Weg aus feuchter Erde
    weg = pfad("M566 268C640 290 700 320 640 366C560 420 300 440 150 560H900C880 480 860 430 800 380C740 330 690 292 604 264Z", "#A87850")
    o += weg + in_form(weg, pfad("M604 264C690 292 740 330 800 380C860 430 880 480 900 560H820C800 480 770 420 720 380C680 340 660 300 590 268Z", "#8C6140") + koerner(["#C29468", "#8A5F3E", "#B98960"], 46, 200, 900, 300, 536, 9, (3, 8)))
    # Fuchs hinten auf dem Weg, schaut zurück
    F, F2, FW = "#E07B35", "#BD5D20", "#FFF7EA"
    fu = linie("M-44 -36L-46 0M-30 -36L-28 2M30 -38L30 0M44 -38L46 2", "#4B2E22", 9) + pfad("M-52 -62C-92 -70 -118 -48 -138 -22C-112 -20 -74 -24 -48 -42Z", F) + pfad("M-138 -22C-128 -36 -120 -44 -110 -50C-108 -38 -106 -30 -104 -22Z", FW)
    k = pfad("M-58 -60C-40 -78 20 -78 50 -84C66 -76 64 -46 50 -34C20 -26 -36 -26 -54 -34Z", F); fu += k + in_form(k, ell(4, -24, 64, 17, F2)) + pfad("M36 -70C52 -84 64 -70 60 -44C50 -34 40 -40 36 -70Z", FW)
    fu += pfad("M22 -112L26 -140L44 -122H58L76 -140L80 -112C82 -96 64 -76 51 -72C38 -76 20 -96 22 -112Z", F) + pfad("M22 -104C34 -104 46 -96 51 -84C56 -96 68 -104 80 -104C78 -92 62 -76 51 -72C40 -76 24 -92 22 -104Z", FW) + pfad("M28 -134L40 -122L30 -116ZM74 -134L62 -122L72 -116Z", "#4B2E22") + kreis(51, -76, 5, "#2A1A15") + kreis(40, -104, 3.6, "#2A1A15") + kreis(62, -104, 3.6, "#2A1A15")
    o += schatten(566, 284, 84, 9, "#3A2A1A", .25) + g(fu, 566, 284, -1.08)
    # Trittsiegel vom Fuchs, werden nach vorn größer
    def pfote(x, y, s, w, f="#5F3C26", tief=True):
        p = pfad("M0 2C12 2 20 14 17 24C12 31 6 25 0 25C-6 25 -12 31 -17 24C-20 14 -12 2 0 2Z", f) + "".join(ell(a, b, 7, 11, f, r) for a, b, r in ((-20, -3, -20), (20, -3, 20), (-9, -23, -6), (9, -23, 6))) + "".join(pfad(f"M{a-2.5} {b}L{a+t} {b-10}L{a+2.5} {b}Z", f) for a, b, t in ((-24, -16, -3), (24, -16, 3), (-10, -36, -1), (10, -36, 1)))
        return g((g(p.replace(f, "#D0A278"), 2.5, 4) if tief else "") + p, x, y, s, w)
    for x, y, s, w in ((632, 288, .32, -50), (680, 308, .38, -44), (706, 332, .46, -30), (744, 360, .55, -24), (738, 398, .66, -14)): o += pfote(x, y, s, w)
    o += pfote(770, 470, 1, 6) + pfote(700, 446, .84, -8)
    # Lupe über einer Spur
    o += schatten(470, 510, 150, 16, "#3A2416", .25)
    o += linie("M330 470L222 536", "#7A3B22", 40) + linie("M326 466L220 530", ROT, 28) + linie("M352 450L330 466", METALL_D, 20)
    gl = kreis(448, 394, 112, "#C39468"); o += kreis(448, 394, 128, "#3A4A78") + kreis(446, 391, 120, "#5C78B8") + gl + in_form(gl, koerner(["#D9AE82", "#A97A50", "#CB9C70"], 30, 330, 570, 284, 500, 4, (5, 11)) + pfote(450, 408, 2.35, 10, "#5B3823") + pfad("M330 380C340 310 400 276 460 280C400 300 366 340 358 420Z", "#FFFFFF", 'opacity=".32"'))
    # Zapfen, vom Eichhörnchen abgenagt, und eine halbe Nuss
    o += schatten(842, 520, 54, 8, "#3A2416", .25) + g(pfad("M-46 0C-40 -12 20 -12 34 -8V8C20 12 -40 12 -46 0Z", "#B98150") + "".join(linie(f"M{x} -9l6 18", "#8A5730", 3.5) for x in range(-36, 24, 9)) + "".join(pfad(f"M24 {a}C34 {a-12} 54 {a-10} 60 {a}C52 {a+8} 34 {a+8} 24 {a}Z", f) for a, f in ((-9, "#8A5030"), (9, "#6E3D22"), (0, "#A5672F"))), 842, 506, 1, -16)
    o += g(pfad("M-22 0C-22 -26 22 -26 22 0C18 20 -18 20 -22 0Z", "#C28449") + ell(0, -2, 17, 11, "#5F3522") + ell(-2, -4, 10, 5, "#7B4A32"), 748, 522, 1, 10)
    # Stamm mit Spechthöhle, Farn und Gras
    st = pfad("M-20 -10H112C104 160 108 320 150 470C100 448 60 470 -20 476Z", "#8A5030"); o += st + in_form(st, pfad("M70 -10H160V480H150C108 320 92 160 78 -10Z", "#6B3B22") + "".join(linie(p, "#74411F", 5) for p in ("M14 20C20 120 8 220 22 330", "M44 300C40 360 52 400 46 450", "M50 0C46 40 52 60 48 80"))) + ell(50, 150, 27, 34, "#3A2014") + ell(46, 146, 20, 27, "#24130C") + linie("M27 130C34 112 62 110 72 128", "#B9784A", 5)
    o += "".join(blatt(150, 500, l, 11, w, *f) for l, w, f in ((110, -70, (GRUEN, GRUEN_D)), (120, -42, ("#4FB57C", GRUEN)), (100, -100, (GRUEN, GRUEN_D)), (104, -16, (GRUEN, GRUEN_D)))) + gras(40, 530, 1.3) + gras(916, 470, 1.1) + gras(902, 400, .8, "#3F9A5C") + gras(250, 372, .8, "#3F9A5C")
    return o
