"""Themenbilder Deutsch"""
from kit import *
from bauen import bild
F1, F2, F3, F4 = FACH["deutsch"]

# ---------- Helfer nur für Deutsch ----------
def band(pkt, br, f, e=""):
    """weiches Band durch die Punkte pkt mit wechselnder Breite br (Schwanz, Hals, Rauch, Schlange). Breite 0 = Spitze"""
    n, k = len(pkt), 9; roh = []
    for i in range(n - 1):
        p0, p1, p2, p3 = pkt[max(i-1, 0)], pkt[i], pkt[i+1], pkt[min(i+2, n-1)]
        for j in range(k + (i == n-2)):
            t = j / k; c = [.5*(2*p1[a] + (p2[a]-p0[a])*t + (2*p0[a]-5*p1[a]+4*p2[a]-p3[a])*t*t + (3*p1[a]-p0[a]-3*p2[a]+p3[a])*t**3) for a in (0, 1)]
            roh.append((c[0], c[1], (br[i] + (br[i+1]-br[i])*(3*t*t-2*t**3)) / 2))
    l, r = [], []
    for i, (x, y, w) in enumerate(roh):
        a, b = roh[max(i-1, 0)], roh[min(i+1, len(roh)-1)]; dx, dy = b[0]-a[0], b[1]-a[1]; q = math.hypot(dx, dy) or 1
        l.append((x+dy/q*w, y-dx/q*w)); r.append((x-dy/q*w, y+dx/q*w))
    s = pfad("M" + "L".join(f"{x:.1f} {y:.1f}" for x, y in l + r[::-1]) + "Z", f, e)
    return s + "".join(kreis(x, y, w, f, e) for x, y, w in (roh[0], roh[-1]) if w > 3)
def himmel(*farben):
    """senkrechter Verlauf über die ganze Fläche (mit Überstand)"""
    n = len(farben) - 1; d, v = verlauf([(round(i/n, 2), f, 1) for i, f in enumerate(farben)]); return d + rect(-200, -200, 1360, 940, v)
def sitzend(x, y, s=1, hose=(BLAU, BLAU_D), schuh=(NACHT, NACHT_D), **m):
    """Mensch auf einem Sitz von vorn, (x, y) = Sitzfläche, Füße rund 100 tiefer. Übrige Angaben wie mensch()"""
    b = ""
    for q, a in ((-1, hose[0]), (1, hose[1])):
        b += linie(f"M{q*26} 6L{q*34} 24", a, 42) + linie(f"M{q*34} 28L{q*32} 78", a, 32) + pfad(f"M{q*32-18} 102V90C{q*32-18} 72 {q*32+18} 72 {q*32+18} 90V102Z", schuh[0] if q < 0 else schuh[1])
    return g(g(mensch(0, -34, 1, **{**m, "hose": None})) + b, x, y, s)
def auge(x, y, r=6, f="#2A2230"): return kreis(x, y, r, f) + kreis(x - r*.3, y - r*.35, r*.33, "#fff")

@bild("anlaute", (468, 90, 460, 450))
def anlaute():
    o = rect(0, 0, B, H, F2) + schein(700, 190, 330, "#FFF1E4", .8) + kreis(700, 190, 190, F1) + huegel(400, "#F4836D", 30) + huegel(470, F3, 24, 2)
    o += wolke(560, 90, .7, "#FFF6EE", .8) + wolke(70, 130, .55, "#FFF6EE", .7)
    o += ell(330, 456, 240, 16, F4, 0, 'opacity=".25"')
    # großes A als gefaltete Form, dahinter die dunkle Kante
    o += pfad("M130 452L262 96H350L482 452H392L366 376H246L220 452Z", ROT_D) + pfad("M112 446L244 90H332L464 446H374L348 370H228L202 446Z", CREME) + pfad("M288 90H332L464 446H374L348 370L288 194Z", SAND) + pfad("M250 300L288 194L326 300Z", F2) + pfad("M288 194L326 300H288Z", "#F09C88")
    o += wort("a", 594, 452, 330, ROT_D) + wort("a", 582, 446, 330, NACHT)
    # Ameise klettert am A hoch
    am = ell(-24, 0, 15, 11, "#5A2D2A") + ell(0, -2, 9, 8, "#5A2D2A") + kreis(17, -4, 10, "#6B3A33") + kreis(20, -7, 2.5, "#fff") + "".join(linie(f"M{q} 4L{q-6} 16", "#5A2D2A", 3.5) for q in (-10, 0, 9)) + linie("M22 -12Q28 -24 36 -24M17 -13Q20 -26 27 -30", "#5A2D2A", 3)
    o += g(am, 178, 252, 1.05, -70)
    ap = "M790 272C750 236 676 252 672 336C668 410 722 462 760 458C778 456 784 450 792 450C800 450 808 456 826 458C864 460 912 406 908 332C904 252 832 238 790 272Z"
    o += ell(796, 458, 116, 15, F4, 0, 'opacity=".3"') + pfad(ap, ROT_D) + in_form(pfad(ap, "#000"), ell(752, 330, 110, 128, ROT)) + ell(716, 312, 15, 34, ROT_H, 18) + kreis(708, 362, 7, ROT_H)
    o += linie("M790 276C790 246 798 224 814 208", BRAUN_D, 12) + blatt(800, 240, 88, 24, -28)
    return o + gras(60, 520, 1, "#C9523F") + gras(930, 530, 1.2, "#C9523F")

@bild("maerchen")
def maerchen():
    d, v = verlauf([(0, "#2B2052", 1), (.75, "#5A3F8C", 1), (1, "#A2618F", 1)])
    o = d + rect(0, 0, B, H, v) + schein(660, 170, 330, "#FFE2A6", .55) + kreis(660, 170, 92, "#FFE8B5") + "".join(kreis(a, b, r, "#F6D596") for a, b, r in ((628, 144, 15), (690, 196, 21), (684, 126, 9))) + sterne(22, 280)
    # kleiner Drache vor dem Mond
    o += g(pfad("M0 0C14 -10 26 -8 36 0C52 -2 60 6 72 0C64 14 48 14 36 10C24 16 8 14 0 0ZM30 2C20 -34 0 -40 -14 -34C-4 -28 -2 -20 0 -14C8 -18 14 -14 16 -6C22 -8 26 -4 30 2ZM38 2C48 -34 66 -40 80 -34C70 -28 68 -20 68 -14C60 -18 54 -14 52 -6C46 -8 42 -4 38 2Z", "#33245C"), 690, 104, .8, -8)
    o += pfad("M0 380L150 270L300 370L430 290L620 400L780 300L960 390V540H0Z", LILA) + pfad("M150 270L300 370L220 390ZM780 300L960 390H820Z", "#59408A")
    h, s = "#FBE3D0", "#E2B7AE"
    def turm(x, w, ob, un, dh): return rect(x-w/2, ob, w, un-ob, h) + rect(x+w*.08, ob, w*.42, un-ob, s) + rect(x-w/2-7, ob-6, w+14, 18, h, 3) + rect(x+w*.08, ob-6, w*.42+7, 18, s, 3) + pfad(f"M{x-w/2-12} {ob-4}L{x} {ob-dh}L{x+w/2+12} {ob-4}Z", ROT) + pfad(f"M{x} {ob-dh}L{x+w/2+12} {ob-4}H{x+w*.1}Z", ROT_D)
    fahne = lambda x, y, r=1: linie(f"M{x} {y}V{y-38}", h, 5) + pfad(f"M{x+2} {y-38}C{x+16} {y-44} {x+26} {y-30} {x+44*r} {y-34}C{x+30} {y-24} {x+34} {y-18} {x+40*r} {y-10}C{x+24} {y-16} {x+14} {y-6} {x+2} {y-12}Z", GELB)
    o += turm(548, 50, 212, 420, 88) + turm(480, 96, 190, 430, 140) + fahne(480, 54) + rect(372, 300, 216, 140, h) + rect(490, 300, 98, 140, s) + "".join(rect(372+k*40, 284, 24, 24, h if k < 3 else s) for k in range(6))
    o += turm(366, 68, 268, 440, 96) + turm(596, 68, 268, 440, 96) + g(fahne(0, 0).replace(h, "#8A5A6B"), 596, 174, .8)
    for x, y in ((480, 226), (366, 312), (596, 312), (420, 336), (540, 336)): o += schein(x, y+16, 38, "#FFC75A", .6) + pfad(f"M{x-10} {y+34}V{y+10}A10 10 0 0 1 {x+10} {y+10}V{y+34}Z", "#FFD071")
    o += pfad("M448 440V382A32 32 0 0 1 512 382V440Z", "#5A2D4A") + linie("M464 440V360M480 440V352M496 440V360", "#7A4560", 3)
    o += pfad("M0 470C200 400 330 420 480 424C650 420 780 410 960 460V540H0Z", "#2F7A66") + pfad("M456 424H506C520 460 580 480 640 540H420C470 500 470 460 456 424Z", "#F2C98F") + pfad("M506 424C520 460 580 480 640 540H590C540 490 500 470 490 424Z", "#D9A873")
    for x, y, q in ((60, 476, .8), (130, 474, 1), (236, 456, .55), (742, 456, .6), (806, 476, 1.05), (884, 486, .8)): o += tanne(x, y, q, "#2A6A5C", "#184841")
    o += pfad("M0 516C240 476 700 506 960 500V540H0Z", "#173F3C") + pfad("M0 0H250C190 26 150 20 120 60C96 40 60 70 40 130C30 90 10 90 0 100Z", "#1D1640") + "".join(blatt(x, y, 46, 12, w, "#2A2052", "#1D1640") for x, y, w in ((230, 8, 30), (170, 30, 60), (118, 56, 80), (52, 104, 95), (20, 100, 60)))
    return o + "".join(schein(x, y, 16, "#FFE58A", .9) + kreis(x, y, 3, "#FFF3B8") for x, y in ((300, 494), (700, 486), (180, 430), (770, 420)))

@bild("erzaehlen", (215, 0, 540, 540))
def erzaehlen():
    o = himmel("#141F4A", "#2E3478", "#75508E") + sterne(30, 300, 5) + schein(858, 78, 110, "#FFE8B5", .3) + pfad("M866 44A35 35 0 1 0 893 86A29 29 0 0 1 866 44Z", "#FFE8B5")
    o += pfad("M-10 390L120 310L230 372L390 290L560 384L720 300L970 392V540H-10Z", "#33306E")
    for x, y, q in ((40, 440, 1.25), (120, 436, .9), (905, 440, 1.3), (825, 434, .85), (190, 430, .6)): o += tanne(x, y, q, "#1F2C5C", "#182249")
    # Rauch: Drache und Schiff
    ra, rh, rd = "#8E7CC4", "#CDBDF0", "#A897DC"
    o += band([(480, 400), (462, 340), (508, 290), (470, 236), (430, 200)], [18, 34, 44, 50, 40], ra, 'opacity=".55"') + band([(480, 390), (520, 320), (588, 250), (640, 176)], [10, 26, 42, 22], ra, 'opacity=".5"')
    fl = "M0 0C-14 -54 14 -112 70 -132C66 -110 74 -96 92 -90C78 -78 78 -62 92 -50C70 -48 62 -34 66 -18C44 -26 22 -16 0 0Z"
    dr = g(pfad(fl, ra), 34, -6, .92, 10) + band([(-150, 74), (-118, 92), (-70, 66), (-34, 14), (24, 2), (72, 18), (108, -10), (118, -58)], [0, 10, 24, 44, 58, 46, 32, 28], rh)
    dr += pfad("M-168 96L-154 58L-132 86Z", rh) + "".join(pfad(f"M{a} {b}l{c} -20l18 14Z", rd) for a, b, c in ((-84, 56, 2), (-60, 24, 0), (-34, -4, 6), (62, -12, 12), (88, -28, 2)))
    dr += g(pfad("M-24 8C-30 -22 -4 -38 22 -30C40 -24 60 -14 78 -10C88 -6 86 8 76 10L30 12C18 26 -14 30 -24 8Z", rh) + linie("M46 15Q64 15 76 7", "#5B4A94", 3.5) + pfad("M-12 -26C-24 -44 -40 -50 -52 -48C-42 -38 -34 -20 -22 -8ZM8 -31C2 -50 -10 -60 -20 -62C-14 -50 -12 -36 -6 -28Z", rd) + kreis(72, -4, 3, "#5B4A94") + ell(26, -14, 6, 7, "#3B2B63") + kreis(24, -16, 2, "#fff"), 122, -72, 1, -4)
    dr += linie("M20 28L10 58L24 62M58 34L62 62L76 62", rd, 13) + g(pfad(fl, rd) + linie("M4 -8C10 -50 30 -96 66 -126M8 -10C30 -40 56 -74 86 -88M10 -8C34 -26 56 -42 84 -50", ra, 4), -8, -4, 1.12, -8)
    o += g(dr, 372, 176, 1.02)
    o += g(pfad("M-78 0H78C70 34 48 48 20 48H-26C-52 48 -72 30 -78 0Z", rh) + pfad("M20 0H78C70 34 48 48 20 48Z", rd) + linie("M-22 0V-104M30 0V-84", rd, 6) + pfad("M-26 -98C-66 -76 -70 -36 -62 -14H-26Z", rh) + pfad("M-16 -98C24 -76 26 -36 20 -14H-16Z", rd) + pfad("M36 -78C68 -60 72 -34 66 -14H36Z", rh) + pfad("M-22 -122L4 -112L-22 -102Z", ROT_H) + band([(-96, 50), (-60, 60), (-20, 50), (24, 62), (68, 50), (104, 60)], [0, 16, 18, 18, 14, 0], rd), 664, 128, .84, -5)
    # Lichtung, Feuer
    o += pfad("M-10 430C200 396 760 396 970 430V550H-10Z", "#243A5C") + schein(480, 420, 330, "#FF9A3C", .62) + ell(480, 474, 210, 34, "#F2A65A", 0, 'opacity=".35"')
    stamm = lambda x, y, b: schatten(x, y+20, b*.6) + rect(x-b/2, y-22, b, 42, BRAUN, 20) + rect(x-b/2, y+2, b, 18, BRAUN_D, 9) + ell(x-b/2+16, y-1, 15, 20, HOLZ_H) + ell(x-b/2+16, y-1, 8, 11, HOLZ)
    o += stamm(262, 446, 190) + stamm(746, 446, 250)
    o += sitzend(276, 428, .92, haut=3, haar="schwarz", frisur="locken", kleid=(GELB, GELB_D), mund="offen", blick=.7, hose=(TUERKIS, TUERKIS_D), arme=((-104, -66, -128, -122), (104, -62, 134, -112)), neig=4)
    o += sitzend(690, 428, .86, haut=0, haar="rot", frisur="zoepfe", kleid=(GRUEN, GRUEN_D), mund="offen", blick=-1, hose=(NACHT, NACHT_D), schuh=(BRAUN, BRAUN_D), arme=((-62, -18, -30, 14), (62, -18, 30, 14)), neig=-7)
    o += sitzend(808, 428, .9, haut=2, haar="braun", frisur="kurz", kleid=(BLAU, BLAU_D), mund="lacht", blick=-1, hose=(ROT, ROT_D), brille=CREME, arme=((-62, -20, -26, 8), (62, -20, 26, 12)), neig=-5)
    o += ell(480, 484, 84, 15, "#16243F", 0, 'opacity=".5"') + "".join(ell(480+76*cos(t), 484+13*sin(t), 15, 11, c) for t, c in ((pi, "#77779C"), (3.7, "#5D5E86"), (5.7, "#5D5E86"), (0, "#77779C")))
    o += g(rect(-62, -9, 124, 19, BRAUN, 9) + ell(-58, 0, 7, 9, HOLZ_H), 480, 474, 1, 14) + g(rect(-62, -9, 124, 19, BRAUN_D, 9) + ell(58, 0, 7, 9, HOLZ_H), 480, 474, 1, -14)
    o += pfad("M480 480C420 480 412 432 438 400C444 414 452 418 458 414C450 376 470 350 494 330C490 362 526 378 524 406C532 402 534 394 534 386C558 428 544 480 480 480Z", ORANGE) + pfad("M482 480C444 480 440 448 456 426C462 438 468 438 472 432C470 408 482 392 494 380C494 404 516 416 514 440C520 438 522 434 522 430C530 458 518 480 482 480Z", GELB) + pfad("M484 480C464 480 462 462 472 446C480 452 484 440 490 430C494 446 506 452 504 466C502 476 494 480 484 480Z", "#FFF3C4")
    o += "".join(ell(480+70*cos(t), 487+14*sin(t), 17, 12, c) for t, c in ((2.6, "#8C8BB0"), (1.9, "#77779C"), (1.25, "#77779C"), (.55, "#5D5E86")))
    o += "".join(kreis(a, b, c, "#FFC75A") for a, b, c in ((446, 344, 3), (530, 330, 4), (512, 288, 3), (424, 376, 3), (558, 366, 3)))
    # Igel hört auch zu
    o += g(schatten(0, 1, 34, 5) + pfad("M-34 0C-38 -34 0 -46 24 -20L30 0Z", "#7B5A4A") + "".join(pfad(f"M{a} {b}l{c} {d}l9 5Z", "#A5836B") for a, b, c, d in ((-30, -10, -8, -9), (-26, -22, -7, -10), (-14, -30, -3, -12), (0, -33, 2, -12), (12, -28, 5, -10), (-14, -14, -7, -8), (2, -18, -4, -10))) + pfad("M10 0C8 -18 24 -22 34 -12C40 -8 46 -4 46 -2C44 2 40 0 34 0Z", HOLZ_H) + kreis(46, -3, 3.5, "#2A2230") + kreis(30, -9, 2.6, "#2A2230"), 390, 520, 1.05)
    return o

@bild("handschrift", (300, 0, 540, 540))
def handschrift():
    o = rect(0, 0, B, H, "#4B79D6") + licht(180, -20, "#CFE0FF", .5, 260)
    # Heftseite, leicht gedreht
    k = rect(16, 22, 1100, 640, "#1B2440", 14, 'opacity=".22"') + rect(0, 0, 1100, 640, "#FFFDF6", 14) + rect(0, 0, 1100, 40, "#F4E9D2", 14)
    for y in (96, 372): k += rect(0, y+80, 1100, 82, "#FCE3D6") + "".join(rect(0, y+a-1.5, 1100, 3, "#E9A08C" if a in (80, 162) else "#C9D6EE") for a in (0, 80, 162, 242))
    k += rect(86, 0, 4, 640, ROT_H)
    # Schwünge, die zum a werden (Mittelband 176 bis 258)
    p = []; x0 = 110
    for i in range(0, 121):
        t = i / 120 * 4 * 2 * pi; r = 38 - 3 * cos(t); hoch = 41 + 39 * (1 if t < 4*pi else 0) * (1 - cos(t)) / 2
        p.append((x0 + 14.8 * t + 30 * sin(t), 258 - hoch * (1 - cos(t))))
    k += linie("M" + "L".join(f"{x:.1f} {y:.1f}" for x, y in p) + "C506 256 528 236 544 214", NACHT, 11)
    k += linie("M622 192C600 170 552 172 540 216C530 258 574 270 600 246C616 230 622 206 624 184C620 214 618 236 622 248C628 264 648 260 664 238", NACHT, 14)
    o += g(k, 34, 74, 1, -5)
    # Füller, Spitze am Ende des a
    f = schatten(330, 74, 330, 26) + pfad("M0 0C34 -8 60 -30 92 -34H104V34H92C60 30 34 8 0 0Z", METALL) + pfad("M0 0C34 8 60 30 92 34H104V0Z", METALL_D) + linie("M8 0H62", NACHT, 3) + kreis(67, 0, 6.5, NACHT) + pfad("M66 -21C78 -28 84 -32 92 -34H104V34H92C84 32 78 28 66 21C78 10 78 -10 66 -21Z", GELB) + pfad("M75 0C75 8 72 16 66 21C78 28 84 32 92 34H104V0Z", GELB_D)
    f += pfad("M100 -36C130 -42 160 -44 196 -46V46C160 44 130 42 100 36Z", NACHT) + pfad("M100 8H196V46C160 44 130 42 100 36Z", NACHT_D) + "".join(rect(q, -40, 6, 80, "#3C5597", 3) for q in (128, 144, 160)) + rect(192, -50, 18, 100, GELB, 5) + rect(192, 10, 18, 40, GELB_D, 5)
    f += pfad("M208 -52C360 -64 520 -62 720 -52V52C520 62 360 64 208 52Z", ROT) + pfad("M208 14H720V52C520 62 360 64 208 52Z", ROT_D) + rect(236, -38, 330, 12, ROT_H, 6)
    o += g(f, 702, 254, 1.06, -40)
    # Marienkäfer läuft über das Mittelband, Tintenkleks
    o += g(pfad("M0 0C16 -16 34 -6 30 10C44 18 34 36 18 30C6 42 -14 32 -10 18C-24 10 -14 -6 0 0Z", NACHT) + kreis(52, 22, 5, NACHT) + kreis(44, 38, 3, NACHT) + ell(4, 8, 6, 3, "#5C74B8", -30), 214, 446)
    return o + g(ell(3, 5, 20, 15, "#1B2440", 0, 'opacity=".2"') + kreis(17, 0, 9, "#2A2230") + ell(0, 0, 19, 15, ROT) + in_form(ell(0, 0, 19, 15, "#000"), rect(-20, 2, 40, 20, ROT_D)) + rect(-19, -1, 37, 2.5, "#2A2230") + "".join(kreis(a, b, 3.2, "#2A2230") for a, b in ((-8, -7), (6, -7), (-6, 8), (7, 8))), 470, 474, 1, -14)

def fuchs(x, y, s=1, kopf=-28):
    """sitzender Fuchs von der Seite, schaut nach rechts, Pfoten auf y"""
    f, d, w = "#E8743A", "#C75724", "#FFF3E2"
    o = schatten(-20, 2, 150, 13) + band([(-52, -22), (-120, -10), (-176, -34), (-184, -92), (-150, -138)], [34, 58, 72, 58, 0], d)
    o += in_form(band([(-52, -22), (-120, -10), (-176, -34), (-184, -92), (-150, -138)], [34, 58, 72, 58, 0], "#000"), pfad("M-240 -70L-204 -84L-190 -70L-172 -88L-158 -74L-130 -90V-160H-240Z", w))
    kp = pfad("M-76 0C-112 -70 -56 -150 -4 -204H52C78 -150 66 -60 62 0Z", f)
    o += kp + in_form(kp, pfad("M22 -190C70 -200 80 -120 70 -70C50 -80 18 -130 22 -190Z", w) + ell(-52, 0, 76, 20, d))
    o += pfad("M8 -96C10 -50 18 -20 16 0H42C48 -30 48 -70 44 -100Z", d) + pfad("M34 -104C32 -60 38 -20 38 -4C38 0 74 2 74 -4C74 -12 66 -16 60 -16C62 -50 66 -80 62 -108Z", f) + pfad("M38 -30C38 -14 38 -6 38 -2C40 2 74 2 74 -4C74 -12 66 -16 60 -16L61 -32Z", "#5A2F28")
    o += ell(-30, -44, 52, 46, f, -20) + linie("M-58 -76C-20 -98 22 -76 18 -34", d, 5) + pfad("M-34 0C-34 -18 4 -22 22 -14C30 -10 30 0 26 0Z", "#5A2F28")
    kf = "M-50 -4C-54 -46 -22 -62 10 -52C40 -44 66 -22 104 -10C112 -4 108 8 98 12C66 26 26 44 -12 38C-38 32 -48 18 -50 -4Z"
    q = pfad("M-2 -48L8 -112L38 -40Z", d) + pfad("M4 -50L11 -92L28 -44Z", "#5A2F28") + pfad(kf, f) + in_form(pfad(kf, "#000"), pfad("M108 -2C70 -2 44 8 22 2C0 -2 -20 10 -40 6L-30 60H110Z", w)) + pfad("M-44 -24L-46 -106L4 -52Z", f) + pfad("M-36 -36L-38 -84L-8 -52Z", "#5A2F28")
    q += kreis(103, -4, 9, "#2A2230") + kreis(100, -7, 2.5, "#fff") + ell(24, -18, 6.5, 8, "#2A2230", 10) + kreis(22, -21, 2.4, "#fff") + linie("M88 14C70 20 58 20 46 14", "#8A3B22", 4)
    return g(o + g(q, 26, -208, 1, kopf), x, y, s)
def rabe(x, y, s=1, dazu=""):
    """Rabe auf einem Ast, schaut nach links, Füße bei (x, y); dazu = was er im Schnabel hat (Schnabelspitze bei −150, −150)"""
    f, d, h = "#2E3561", "#1F2447", "#56609C"
    o = linie("M4 -40L0 0M34 -40L32 0", "#4A3A3C", 8) + linie("M-14 2H12M18 2H44", "#4A3A3C", 8) + pfad("M84 -76L196 -14L184 6L150 6L70 -34Z", d)
    kp = pfad("M-92 -146C-94 -196 -40 -212 -8 -182C24 -156 90 -130 112 -60C96 -26 30 -18 -10 -34C-56 -52 -62 -92 -74 -118Z", f)
    o += g(dazu, -138, -134) + pfad("M-84 -166C-118 -174 -146 -164 -160 -146C-146 -146 -128 -142 -84 -136Z", "#4A4A5E") + pfad("M-84 -146L-150 -144C-134 -132 -108 -128 -80 -130Z", "#33334A")
    o += kp + in_form(kp, pfad("M-60 -60C-10 -80 40 -30 120 -40V0H-60Z", d)) + "".join(linie(f"M{a} {b}l5 9l7 -6", h, 4) for a, b in ((-58, -110), (-44, -92), (-60, -90), (-46, -72)))
    o += pfad("M-14 -138C30 -150 86 -104 158 -30C110 -26 40 -28 6 -62C-14 -84 -26 -116 -14 -138Z", d) + linie("M2 -112C34 -104 74 -70 116 -42M2 -92C28 -82 54 -58 84 -44", h, 5) + ell(-40, -188, 18, 6, h, 10)
    return g(o + kreis(-60, -160, 10, "#F6E3B4") + kreis(-61, -160, 6, "#15182E") + kreis(-63, -162, 2.2, "#fff"), x, y, s)

@bild("fabeln-sagen", (185, 0, 540, 540))
def fabeln():
    o = himmel("#F7885E", "#FBB26B", "#FFDC96") + schein(430, 300, 400, "#FFF0B8", .9) + kreis(430, 300, 150, "#FFE9A8")
    o += "".join(rect(a, b, c, 13, "#FFE3B0", 6, 'opacity=".75"') for a, b, c in ((40, 120, 190), (90, 142, 120), (300, 74, 120), (20, 236, 110)))
    o += pfad("M0 392C120 330 260 350 380 380C520 410 700 340 960 380V540H0Z", "#E08A5C") + "".join(tanne(a, b, c, "#C96F4E", "#B65E44") for a, b, c in ((40, 398, .7), (96, 386, .9), (150, 384, .6), (690, 396, .6)))
    o += pfad("M0 446C200 410 420 430 600 444C760 456 860 440 960 430V540H0Z", "#9B4F44")
    # Eiche mit Ast
    st = "M790 540C824 470 822 330 812 220C806 130 800 60 806 -10H960V540Z"
    o += pfad(st, BRAUN) + in_form(pfad(st, "#000"), pfad("M880 -10C868 180 886 400 900 540H970V-10Z", BRAUN_D) + "".join(linie(q, "#74412A", 6) for q in ("M842 60C836 120 850 170 846 220", "M858 280C850 340 866 390 856 450", "M826 400C824 440 816 470 806 500")) + ell(862, 176, 17, 25, "#54301F"))
    o += band([(836, 268), (760, 246), (660, 240), (560, 250), (466, 236)], [74, 44, 34, 24, 8], BRAUN) + band([(836, 286), (760, 260), (660, 251), (560, 257), (480, 240)], [30, 16, 12, 8, 2], BRAUN_D) + band([(620, 244), (586, 216), (560, 204)], [18, 11, 4], BRAUN)
    def eich(x, y, w, q=1, f="#D9632E", d="#B94C22"): return g(pfad("M0 0C10 -8 12 -22 22 -20C28 -34 42 -30 44 -20C52 -32 66 -26 66 -16C78 -20 88 -10 90 0C88 10 78 20 66 16C66 26 52 32 44 20C42 30 28 34 22 20C12 22 10 8 0 0Z", f) + pfad("M0 0C10 8 12 22 22 20C28 34 42 30 44 20C52 32 66 26 66 16C78 20 88 10 90 0Z", d), x, y, q, w)
    o += "".join(eich(*q) for q in ((562, 206, -120, .8, "#EFA03C", "#D9832A"), (560, 206, -165, .7), (700, 256, 70, .8, "#EFA03C", "#D9832A"), (740, 262, 110, .7)))
    o += "".join(eich(*q) for q in ((800, 10, 150, 1.5), (830, 30, 110, 1.4, "#EFA03C", "#D9832A"), (770, -20, 160, 1.5, "#B94C22", "#983B1C"), (930, 20, 120, 1.5), (900, 50, 100, 1.2, "#EFA03C", "#D9832A"), (860, -20, 60, 1.5)))
    kaese = g(pfad("M-60 -6L34 -34L52 -2V38L-60 34Z", GELB) + pfad("M-60 -6L34 -34L52 -2Z", "#FFDF8C") + pfad("M34 -34L52 -2V38L34 30Z", GELB_D) + ell(-22, 14, 11, 9, GELB_D) + ell(14, 20, 7, 6, GELB_D) + ell(12, -14, 9, 4, "#F2C55C"), -8, 14, .82, 8)
    o += rabe(650, 240, 1.02, kaese) + fuchs(330, 488, 1.12)
    o += "".join(eich(*q) for q in ((560, 506, 12, .6, "#EFA03C", "#D9832A"), (690, 484, -160, .5), (70, 500, 20, .6)))
    return o + pfad("M0 516C260 494 640 500 960 510V540H0Z", "#6E3338") + "".join(gras(a, 526, b, "#6E3338") for a, b in ((60, 1), (180, .7), (520, .8), (744, 1), (640, .6))) + g(ell(0, 0, 11, 14, HOLZ) + pfad("M-13 -2C-12 -16 12 -16 13 -2Z", BRAUN_D) + linie("M0 -12V-18", BRAUN_D, 4), 610, 512, 1, 60)

def maus(x, y, s=1, lesen=True):
    """sitzende Maus von vorn mit Buch, Boden bei y"""
    f, d, r = "#B7A9B5", "#94859A", "#F3B0A6"
    o = linie("M30 -8C70 -4 78 -34 104 -26", r, 6) + ell(0, -34, 36, 38, f) + in_form(ell(0, -34, 36, 38, "#000"), rect(12, -90, 60, 100, d)) + ell(0, -26, 20, 24, "#E9DEE4")
    o += kreis(-32, -106, 25, f) + kreis(-32, -106, 15, r) + kreis(32, -106, 25, d) + kreis(32, -106, 15, r)
    kf = "M0 -118C34 -118 40 -84 26 -68C16 -56 8 -50 0 -50C-8 -50 -16 -56 -26 -68C-40 -84 -34 -118 0 -118Z"
    o += pfad(kf, f) + in_form(pfad(kf, "#000"), pfad("M14 -120C24 -90 18 -70 4 -48H50V-120Z", d)) + auge(-13, -84, 5.5) + auge(13, -84, 5.5) + ell(0, -57, 7, 5.5, ROT) + linie("M-14 -62L-38 -66M-14 -57L-36 -54M14 -62L38 -66M14 -57L36 -54", "#7D6E84", 2)
    if lesen: o += pfad("M-44 -44L0 -34L44 -44V-6L0 4L-44 -6Z", ROT) + pfad("M0 -34L44 -44V-6L0 4Z", ROT_D) + pfad("M-40 -48C-26 -54 -10 -50 0 -40C10 -50 26 -54 40 -48V-42L0 -32L-40 -42Z", "#FFFDF6") + ell(-42, -24, 8, 7, r) + ell(42, -24, 8, 7, r)
    return g(o + ell(-20, 0, 18, 8, r) + ell(20, 0, 18, 8, r), x, y, s)

@bild("woerterbuch", (225, 0, 540, 540))
def woerterbuch():
    o = himmel("#FF9E8C", "#FFC2AF", "#FFE2CF") + kreis(250, 210, 130, "#FFE9D2") + wolke(90, 110, .8, "#FFF6EE", .85) + wolke(850, 96, 1, "#FFF6EE", .85) + wolke(760, 210, .5, "#FFF6EE", .6)
    # ferne Bücherstadt
    for x, w, h, f, d in ((10, 54, 150, "#F2917C", "#E27F6B"), (68, 70, 210, "#F6A38F", "#EA8F7B"), (142, 48, 170, "#F2917C", "#E27F6B"), (196, 60, 236, "#F6A38F", "#EA8F7B"), (700, 62, 200, "#F6A38F", "#EA8F7B"), (766, 50, 150, "#F2917C", "#E27F6B"), (820, 76, 240, "#F6A38F", "#EA8F7B"), (900, 60, 180, "#F2917C", "#E27F6B")):
        o += rect(x, 470-h, w, h+20, f, 5) + rect(x+w*.7, 470-h, w*.3, h+20, d, 5) + rect(x, 494-h, w, 9, d) + rect(x, 510-h, w, 4, d)
    o += pfad("M0 462C240 446 700 448 960 462V540H0Z", F3) + ell(560, 492, 330, 20, F4, 0, 'opacity=".32"')
    vorn, o = o, ""
    # das Hochhaus: Rücken, Deckel, Schnitt mit Griffregister
    o += pfad("M300 92C290 92 286 96 286 104V478C286 488 292 492 302 492H340V92Z", NACHT_D) + pfad("M332 84H610V492H332C322 492 318 488 318 478V98C318 88 322 84 332 84Z", BLAU_D)
    o += pfad("M332 84H610V492H332C322 492 318 488 318 478V98C318 88 322 84 332 84Z", NACHT) + pfad("M318 98C318 88 322 84 332 84H610L700 60H396C352 60 318 72 318 98Z", "#3C5597")
    o += pfad("M610 96L686 74V466L610 486Z", "#FFFDF6") + "".join(linie(f"M{610+q} {94-q*.29}V{486-q*.26}", "#E6D9C0", 2.5) for q in range(10, 76, 11)) + pfad("M610 84L700 60V72L610 97Z", NACHT_D) + pfad("M610 480L700 456V470L610 492Z", NACHT_D)
    for i, (c, f, d) in enumerate(zip("ADHKNSW", (ROT, ORANGE, GELB, GRUEN, TUERKIS, BLAU, LILA), (ROT_D, ORANGE_D, GELB_D, GRUEN_D, TUERKIS_D, BLAU_D, LILA_D))):
        y = 100 + i * 51; o += pfad(f"M686 {y-22}L742 {y-37}C750 {y-39} 754 {y-35} 754 {y-28}V{y+8}C754 {y+14} 750 {y+18} 744 {y+20}L686 {y+34}Z", f) + pfad(f"M686 {y+22}L754 {y+4}V{y+8}C754 {y+14} 750 {y+18} 744 {y+20}L686 {y+34}Z", d) + g(wort(c, 0, 0, 44, "#FFFDF6" if c != "H" else NACHT), 719, y+14, 1, -14)
    # Deckel: ABC, Fenster, Tür
    o += rect(350, 118, 232, 112, CREME, 12) + in_form(rect(350, 118, 232, 112, "#000", 12), pfad("M582 118V230H420Z", SAND)) + wort("ABC", 466, 208, 98, ROT)
    for r in range(2):
        for s in range(4): x, y = 356+s*58, 256+r*62; an = (r, s) not in ((0, 2), (1, 0)); o += rect(x, y, 40, 42, "#FFD071" if an else "#3C5597", 6) + (rect(x+20, y, 20, 42, GELB_D, 6, 'opacity=".45"') if an else "")
    o += in_form(rect(414, 256, 40, 42, "#000"), ell(434, 300, 15, 24, "#A5672F") + kreis(434, 280, 9, "#A5672F") + kreis(426, 271, 4, "#A5672F") + kreis(442, 271, 4, "#A5672F"))
    o += pfad("M432 492V420A36 36 0 0 1 504 420V492Z", ROT) + pfad("M468 384A36 36 0 0 1 504 420V492H468Z", ROT_D) + kreis(488, 446, 5, GELB) + rect(420, 488, 96, 12, SAND, 4)
    # Leiter und Maus
    o += linie("M196 506L290 74M240 512L330 80", HOLZ, 11) + linie("M201 507L295 75M245 513L335 81", HOLZ_D, 4) + "".join(linie(f"M{r_(204+94*t)} {r_(468-394*t+2)}L{r_(249+90*t)} {r_(470-394*t+2)}", HOLZ, 9) for t in [i/8 for i in range(9)])
    o = vorn + g(o + maus(500, 70, .62), 51, 50, .9) + schein(806, 340, 60, "#FFF1C2", .8) + linie("M806 470V356", BRAUN_D, 7) + kreis(806, 340, 19, "#FFF1C2")
    return o + g(maus(0, 0, 1, False), 190, 512, .42) + busch(90, 520, .7, "#C9523F", "#A83F33") + busch(880, 524, .9, "#C9523F", "#A83F33") + gras(640, 526, .8, "#C9523F")

def frosch(x, y, s=1, w=0, pose="sprung"):
    f, d, b = "#6CBF4B", "#46953A", "#E9F2B4"
    kf = "M34 -66C52 -88 86 -78 100 -52C112 -46 124 -38 124 -28C120 -12 90 -4 60 -6Z"
    if pose == "sprung":
        o = band([(-62, 2), (-124, 26), (-104, 54)], [34, 26, 18], d) + band([(-104, 54), (-160, 74), (-196, 66)], [16, 13, 9], d) + "".join(linie(f"M-192 66L{a} {c}", d, 8) for a, c in ((-226, 54), (-232, 70), (-222, 86)))
        o += band([(38, 0), (66, 34), (104, 40)], [22, 17, 12], d) + "".join(linie(f"M102 40L{a} {c}", d, 7) for a, c in ((126, 32), (130, 44), (120, 56)))
        kp = "M-86 -4C-70 -48 0 -84 52 -76C90 -70 108 -40 104 -18C80 10 0 26 -50 22C-76 20 -90 12 -86 -4Z"
        o += pfad(kp, f) + in_form(pfad(kp, "#000"), pfad("M120 -16C70 -6 0 -6 -90 14V50H120Z", b) + "".join(ell(a, c, e, e*.7, d) for a, c, e in ((-30, -36, 11), (4, -52, 9), (-52, -18, 8), (10, -28, 7))))
        o += band([(-52, 6), (-116, 0), (-134, 34)], [44, 34, 20], f) + band([(-134, 34), (-190, 44), (-222, 28)], [18, 14, 10], f) + "".join(linie(f"M-218 30L{a} {c}", f, 8) for a, c in ((-246, 10), (-256, 26), (-250, 42)))
        o += band([(26, 2), (44, 42), (84, 58)], [26, 19, 13], f) + "".join(linie(f"M82 58L{a} {c}", f, 7) for a, c in ((108, 54), (108, 66), (96, 76)))
        aug = (58, -78); mund = "M104 -20C84 -10 66 -14 54 -24"
    else:
        o = pfad("M-96 0C-104 -8 -60 -20 -20 -12L-10 0Z", d)
        kp = "M-74 -6C-82 -50 -20 -112 36 -114C74 -112 92 -86 86 -66C74 -44 50 -20 30 -4Z"
        o += pfad(kp, f) + in_form(pfad(kp, "#000"), pfad("M96 -70C60 -58 40 -40 0 -10V20H100Z", b) + "".join(ell(a, c, e, e*.7, d, -30) for a, c, e in ((-34, -58, 11), (-6, -82, 9), (-10, -56, 7))))
        o += linie("M26 -40L36 -4L58 -2M36 -4L54 5", f, 14) + ell(-38, -30, 42, 26, f, -28) + linie("M-60 -48C-30 -62 0 -40 -12 -14", d, 5) + pfad("M-60 -2C-40 -18 0 -14 30 -4C32 2 26 4 20 4H-56Z", f)
        aug = (36, -114); mund = "M86 -68C68 -58 50 -62 38 -72"
    a, c = aug; o += kreis(a, c, 18, f) + kreis(a+3, c-1, 12, "#FFF3B8") + ell(a+5, c-1, 7, 8, "#22301C") + kreis(a+3, c-4, 2.6, "#fff") + linie(mund, d, 5)
    return g(o, x, y, s, w)

@bild("verben", (92, -130, 750, 790))
def verben():
    o = himmel("#8FD6D2", "#C9EEDC", "#F4F7D0") + kreis(520, 210, 170, "#FFF6CF", 'opacity=".8"') + wolke(120, 90, .8) + wolke(850, 70, .6)
    o += huegel(330, "#A7DCA4", 26, 1) + "".join(laubbaum(a, b, c, "#6FBF8A", "#4FA277", "#94D3A6") for a, b, c in ((50, 340, .8), (130, 336, .6), (900, 336, .9), (820, 332, .55)))
    d, v = verlauf([(0, "#5CB9BE", 1), (1, "#237B8C", 1)]); o += d + pfad("M-10 356C240 340 720 340 970 356V760H-10Z", v) + "".join(ell(a, b, c, 4, "#BDE8E2", 0, 'opacity=".6"') for a, b, c in ((330, 384, 60), (560, 372, 44), (720, 396, 50), (90, 388, 40), (470, 420, 40)))
    ph = lambda x, y, a: ell(x+4, y+10, a, a*.24, "#14505E", 0, 'opacity=".4"') + pfad(f"M{x} {y-2}L{x+a*.86} {y-a*.12}A{a} {a*.25} 0 1 1 {x+a*.5} {y-a*.215}Z", GRUEN) + "".join(linie(f"M{x} {y-1}L{r_(x+a*.8*cos(t))} {r_(y+a*.2*sin(t))}", GRUEN_D, 4) for t in (.5, 1.2, 2, 2.8, 3.6, 4.3))
    o += ph(150, 446, 118) + ph(806, 452, 126) + ell(500, 470, 130, 15, "#14505E", 0, 'opacity=".28"')
    # Bogen des Sprungs
    pk = [(150+650*t, 400 - 4*300*t*(1-t)) for t in [i/22 for i in range(23)]]
    o += "".join(kreis(x, y, 5, "#fff", 'opacity=".75"') for x, y in pk[2:-1])
    o += f'<g opacity=".95">{frosch(140, 442, .8, 0, "sitz")}</g>' + f'<g opacity=".45">{frosch(806, 446, .8, 0, "sitz")}</g>'
    o += frosch(500, 146, 1.18, -2)
    # Seerose, Libelle, Schilf vorn
    o += g("".join(ell(26*cos(t), -14+12*sin(t), 24, 10, c, w_) for t, c, w_ in ((3.5, "#F6A9B4", 28), (5.9, "#E88C9E", -28), (4.7, "#FBC9CF", 90))) + ell(-12, -12, 22, 10, "#FBC9CF", 50) + ell(12, -12, 22, 10, "#F6A9B4", -50) + ell(0, -8, 12, 8, GELB), 886, 434, .9)
    o += g(ell(-10, -14, 32, 8, "#fff", 28, 'opacity=".75"') + ell(12, -16, 32, 8, "#fff", -62, 'opacity=".75"') + rect(-44, -4, 60, 7, BLAU_D, 3) + kreis(20, -1, 9, BLAU) + kreis(24, -4, 4, NACHT), 694, 96, .9, -12)
    for x, h, n in ((30, 210, 8), (66, 260, -6), (930, 230, -10), (892, 170, 6)): o += linie(f"M{x} 550Q{x} {540-h*.6} {x+n} {540-h}", "#1F5F50", 8) + rect(x+n-10, 540-h-58, 20, 62, BRAUN, 10) + rect(x+n+1, 540-h-58, 9, 62, BRAUN_D, 5)
    o += "".join(blatt(x, 550, l, 11, w, "#2C7A5E", "#1F5F50") for x, l, w in ((10, 190, -80), (50, 230, -98), (92, 150, -70), (912, 210, -84), (950, 240, -100), (870, 140, -112)))
    return o + "".join(kreis(a, b, c, "#E6FAF5") for a, b, c in ((262, 330, 6), (240, 352, 4), (296, 346, 5), (226, 318, 4)))

@bild("szenisches-spiel", (212, 0, 540, 540))
def szenisches():
    o = rect(0, 0, B, H, "#3A1C40") + rect(110, 40, 740, 400, "#F2B48C") + kreis(480, 230, 230, "#F9CDA4")
    # Pappkulisse: Sonne und Wolken an Schnüren, Berge aus Karton
    sch = lambda x, y: linie(f"M{x} 40V{y}", "#8A5030", 3)
    strahl = "".join(pfad(f"M-9 -46L0 -76L9 -46Z", GELB_D, f'transform="rotate({q*30})"') for q in range(12))
    o += sch(492, 120) + g(strahl + kreis(0, 0, 50, GELB) + ell(-14, -16, 18, 10, GELB_H, -35), 492, 190) + sch(290, 110) + sch(340, 110) + wolke(316, 134, .85, "#FFFDF6", 1) + sch(680, 90) + wolke(680, 104, .55, "#FFFDF6", 1)
    o += pfad("M110 440V330L200 236L276 320L352 252L470 440Z", "#C98A5E") + pfad("M110 440V346L200 254L276 336L352 268L452 440Z", TUERKIS) + pfad("M200 254L230 286L212 300L198 286L182 300L168 288ZM352 268L380 316L360 306L346 320L322 298Z", "#FFFDF6")
    o += pfad("M500 440L640 300L720 366L790 296L850 350V440Z", "#C98A5E") + pfad("M518 440L640 318L720 382L790 314L850 366V440Z", TUERKIS_D)
    o += pfad("M60 424H900L960 540H0Z", HOLZ) + "".join(linie(f"M{480+q*70} 424L{480+q*104} 540", HOLZ_D, 3) for q in range(-6, 7)) + rect(0, 520, B, 20, BRAUN) + rect(0, 520, B, 5, HOLZ_H)
    d, v = verlauf([(0, "#FFF6D8", .62), (1, "#FFF6D8", .12)])
    o += d + pfad("M250 0L150 480H470L300 0Z", v) + pfad("M680 0L510 480H830L730 0Z", v) + ell(330, 478, 150, 24, "#FFF6D8", 0, 'opacity=".5"') + ell(640, 478, 156, 24, "#FFF6D8", 0, 'opacity=".5"')
    # Ritterin mit Pappschwert und Schild
    o += schatten(330, 480, 84, 11)
    schwert = g(rect(-9, -150, 18, 130, METALL, 3) + rect(1, -150, 8, 130, METALL_D) + pfad("M-9 -150L0 -172L9 -150Z", METALL) + rect(-32, -24, 64, 14, GELB, 5) + rect(-7, -12, 14, 34, BRAUN, 5), 196, 246, 1, -24)
    o += pfad("M286 236C240 300 236 390 246 446L330 430L414 446C420 380 410 300 372 236Z", ROT_D) + schwert
    o += mensch(330, 318, .96, 2, "schwarz", "bob", (METALL, METALL_D), ((-104, -40, -138, -66), (96, -20, 60, 6)), "offen", .8, (NACHT, NACHT_D), neig=3)
    o += g(pfad("M-50 -20L-58 -78L-28 -50L0 -90L28 -50L58 -78L50 -20Z", GELB) + pfad("M0 -90L28 -50L58 -78L50 -20H8Z", GELB_D) + rect(-51, -26, 102, 14, GELB_D, 5) + "".join(kreis(a, -19, 5, c) for a, c in ((-28, ROT), (0, BLAU), (28, ROT))), 332, 146, .96, 3)
    o += g(pfad("M-44 -54H44V0C44 40 20 60 0 70C-20 60 -44 40 -44 0Z", BLAU) + pfad("M0 -54H44V0C44 40 20 60 0 70Z", BLAU_D) + pfad("M0 -34L9 -12L32 -10L14 4L20 28L0 14L-20 28L-14 4L-32 -10L-9 -12Z", GELB), 396, 322, .92, 4)
    # Drachenkostüm
    gr, gd = "#6CBF4B", "#46953A"
    o += schatten(650, 480, 96, 12) + band([(690, 400), (770, 436), (820, 420), (846, 372)], [66, 46, 28, 6], gd) + pfad("M832 380L842 336L866 372Z", ORANGE) + "".join(pfad(f"M{a} {b}l14 -28l14 26Z", ORANGE) for a, b in ((730, 402), (766, 414)))
    o += pfad("M590 262C530 200 500 220 480 250C504 250 510 266 508 284C530 272 546 282 552 302C566 288 584 290 600 302ZM710 262C770 200 800 220 820 250C796 250 790 266 792 284C770 272 754 282 748 302C734 288 716 290 700 302Z", ORANGE)
    o += mensch(650, 318, .96, 0, "blond", "glatze", (gr, gd), ((-92, -62, -112, -128), (92, -62, 112, -128)), "offen", -.8, (gr, gd), neig=-3)
    o += ell(642, 334, 34, 52, "#F4F0B0") + "".join(linie(f"M{614+abs(q-1)*3} {306+q*20}Q642 {316+q*20} {670-abs(q-1)*3} {306+q*20}", "#D9D27E", 4) for q in range(4))
    ka = "M-70 18C-82 -100 82 -100 70 18C66 60 40 74 0 76C-40 74 -66 60 -70 18ZM-42 -8C-42 30 -22 48 0 48C22 48 42 30 42 -8C40 -42 -40 -42 -42 -8Z"
    o += g("".join(pfad(f"M{a} {b}l{c} -34l{e} 30Z", ORANGE) for a, b, c, e in ((-46, -54, 4, 22), (-14, -70, 14, 16), (24, -64, 20, 6))) + pfad(ka, gr, 'fill-rule="evenodd"') + pfad("M44 -52C66 -34 74 -6 70 18C66 60 40 74 0 76C30 64 44 40 42 -8C42 -20 38 -30 30 -36Z", gd) + "".join(kreis(a, -62, 17, gr if a < 0 else gd) + kreis(a, -64, 11, "#FFFDF6") + kreis(a-3, -63, 5.5, "#22301C") for a in (-34, 34)) + "".join(pfad(f"M{a} -36l6 12l6 -11Z", "#FFFDF6") for a in (-26, -10, 6, 19)), 650, 180, .96, -3)
    # Vorhang
    def vorh(sp):
        k = ""
        for i, (x, w) in enumerate(((-10, 44), (30, 40), (66, 38), (100, 34), (130, 30))): k += pfad(f"M{x} 0H{x+w}C{x+w-2} 200 {x+w-26-i*8} 330 {x+w-34-i*12} 520H{x-34-i*12+(i==0)*20}C{x-20-i*8} 330 {x} 200 {x} 0Z", (ROT, ROT_D)[i % 2])
        return g(k + pfad("M-20 330C30 330 80 316 116 300L122 326C84 344 30 356 -20 356Z", GELB) + pfad("M100 318C112 340 110 372 104 392H128C126 366 126 340 122 318Z", GELB_D), 0 if sp > 0 else 960, 0, sp)
    o += vorh(1) + vorh(-1) + rect(0, 0, B, 30, "#A83226") + "".join(pfad(f"M{q*120} 24H{q*120+120}C{q*120+116} 86 {q*120+4} 86 {q*120} 24Z", ROT if q % 2 else ROT_D) + linie(f"M{q*120+3} 40C{q*120+16} 76 {q*120+104} 76 {q*120+117} 40", GELB, 5) for q in range(8))
    # Maus schaut zu
    return o + g(maus(0, 0, 1, False), 490, 526, .34)

def lider(x, y, s=1, haut=1, blick=0, w=0):
    """geschlossene Augen über das Gesicht von mensch() legen; (x, y, s) wie dort"""
    h, d = HAUT[haut][0], blick*8
    return g(g("".join(ell(q*19+d, 0, 8, 9, h) + linie(f"M{q*19+d-8} 0Q{q*19+d} 8 {q*19+d+8} 0", "#2A2230", 4) for q in (-1, 1)), 0, -146, 1, w), x, y, s)
def stuhl(x, y, s=1, f=GELB, d=GELB_D):
    return g(linie("M-46 0V100M46 0V100", d, 9) + rect(-52, -108, 104, 70, f, 16) + rect(8, -108, 44, 70, d, 16) + linie("M-44 -50V0M44 -50V0", d, 10) + rect(-58, -8, 116, 20, f, 9) + rect(-58, 3, 116, 9, d, 5), x, y, s)

@bild("gespraechsregeln", (212, 0, 540, 540))
def gespraech():
    o = rect(0, 0, B, H, F1) + licht(120, -30, "#FFF6EE", .6, 260, 620) + rect(0, 330, B, 220, "#E98A6C") + rect(0, 322, B, 12, "#FFF3E4")
    # Fenster und Bilder der Klasse
    o += rect(36, 40, 150, 170, "#FFFDF6", 8) + rect(48, 52, 126, 146, "#BFE3F5") + in_form(rect(48, 52, 126, 146, "#000"), kreis(146, 84, 20, "#FFD76B") + ell(70, 200, 70, 44, GRUEN_H) + ell(150, 206, 66, 36, GRUEN)) + rect(107, 52, 8, 146, "#FFFDF6") + rect(48, 120, 126, 8, "#FFFDF6")
    for x, y, f, m in ((800, 52, GELB, kreis(38, 40, 18, ROT)), (872, 74, BLAU_H, pfad("M12 60L36 22L62 60Z", GRUEN)), (806, 140, "#FFFDF6", linie("M14 44Q28 16 40 40T64 32", LILA, 7))): o += g(rect(4, 5, 76, 76, "#7A2A2E", 3, 'opacity=".15"') + rect(0, 0, 76, 76, f, 3) + m, x, y, 1, -3 if x < 830 else 4)
    # runder Teppich mit gestalteter Mitte
    o += ell(480, 468, 400, 74, "#1F6A6E") + ell(480, 464, 400, 74, TUERKIS) + ell(480, 464, 340, 60, "#3FA3A0") + ell(480, 464, 270, 46, CREME) + ell(480, 464, 200, 33, "#F6CDB8")
    # Sprechblase der Erzählerin: Sonne überm Meer
    o += pfad("M430 26H660C684 26 700 42 700 64V122C700 146 684 160 660 160H500L450 186L458 160H430C406 160 392 146 392 122V64C392 42 406 26 430 26Z", "#FFFDF6")
    o += in_form(rect(412, 42, 268, 100, "#000", 18), rect(412, 42, 268, 100, "#CDE9F7") + kreis(618, 104, 30, GELB) + band([(400, 124), (460, 114), (530, 124), (600, 114), (700, 124)], [50, 50, 50, 50, 50], BLAU) + pfad("M486 108H556L544 128H498Z", ROT) + linie("M520 108V58", BRAUN, 4) + pfad("M524 60L556 100H524Z", "#FFFDF6") + pfad("M515 66L492 100H515Z", GELB_H))
    o += stuhl(352, 344, .95) + stuhl(606, 344, .95, BLAU, BLAU_D)
    o += "".join(schatten(x, y, 60, 8) for x, y in ((352, 440), (606, 440), (150, 500), (812, 500)))
    o += sitzend(352, 344, .95, haut=3, haar="schwarz", frisur="zoepfe", kleid=(GELB_H, GELB), mund="offen", hose=(LILA, LILA_D), arme=((-74, -20, -22, -18), (74, -20, 22, -18)), blick=.4)
    o += schein(352, 292, 58, "#FFF3B8", .9) + g(pfad("M-24 4C-28 -14 -8 -22 8 -18C24 -16 30 -2 24 8C18 18 -18 20 -24 4Z", "#9A7FD0") + pfad("M-16 14C0 10 20 8 25 -4C30 2 26 10 20 14C8 20 -8 18 -16 14Z", LILA) + ell(-6, -8, 9, 4, "#D9CBF2", -20), 352, 294) + kreis(330, 300, 9, HAUT[3][0]) + kreis(374, 300, 9, HAUT[3][1])
    o += sitzend(606, 344, .95, haut=0, haar="blond", frisur="kurz", kleid=(GRUEN, GRUEN_D), mund="ruhig", blick=-1, hose=(NACHT, NACHT_D), arme=((-66, -20, -34, 22), (66, -20, 34, 22)), neig=-5, brille=NACHT)
    # vorn: Kind im Rollstuhl, Kind meldet sich
    rad = lambda x: ell(x, 432, 17, 62, NACHT) + ell(x, 432, 9, 50, METALL_D)
    o += rect(92, 268, 116, 120, NACHT, 14) + rad(74) + rad(226) + rect(84, 372, 132, 18, NACHT_D, 8)
    o += sitzend(150, 374, 1.04, haut=1, haar="rot", frisur="lang", kleid=(BLAU, BLAU_D), mund="lacht", blick=1, hose=(ROT, ROT_D), arme=((-72, -22, -60, 24), (72, -22, 34, 20)), neig=5) + rect(100, 478, 44, 10, METALL_D, 4) + rect(156, 478, 44, 10, METALL_D, 4)
    o += stuhl(812, 384, 1.04, ROT, ROT_D) + sitzend(812, 384, 1.04, haut=2, haar="schwarz", frisur="kopftuch", tuch=(LILA, LILA_D), kleid=("#F4A7B4", "#DF8596"), mund="ruhig", blick=-1, hose=(TUERKIS, TUERKIS_D), arme=((-80, -104, -78, -190), (72, -22, 34, 20)), neig=-4) + linie("M729 146V126", HAUT[2][0], 11)
    # Mitte: Pflanze
    o += schatten(488, 470, 44, 8) + "".join(blatt(480, 424, l, 14, w, *c) for l, w, c in ((62, -150, (GRUEN, GRUEN_D)), (62, -30, (GRUEN, GRUEN_D)), (74, -120, (GRUEN_D, "#1C5C48")), (74, -62, (GRUEN_D, "#1C5C48")), (78, -92, (GRUEN, GRUEN_D)))) + pfad("M448 420H512L504 470H456Z", ROT) + pfad("M484 420H512L504 470H484Z", ROT_D) + rect(442, 412, 76, 14, ROT_H, 5)
    return o

def vogel(x, y, s=1, f=GELB, d=GELB_D, w=0):
    """fliegender kleiner Vogel nach rechts"""
    return g(pfad("M-6 -4C-26 -44 -8 -66 6 -74C12 -48 26 -28 22 -4Z", d) + pfad("M-60 -8L-34 0L-62 14L-28 12C-8 24 30 20 42 -2C46 -20 26 -26 14 -16C0 -8 -20 -4 -34 -2Z", f) + pfad("M42 -10L56 -4L41 2Z", ORANGE) + pfad("M-14 0C-40 -34 -34 -58 -24 -72C-6 -52 14 -34 12 -2Z", f) + pfad("M-14 0C-30 -26 -32 -50 -24 -72C-20 -44 -8 -24 12 -2Z", d) + kreis(30, -10, 3.4, NACHT), x, y, s, w)

@bild("zuhoeren", (212, 0, 540, 540))
def zuhoeren():
    o = rect(0, 0, B, H, "#1F6A6E") + kreis(480, 250, 330, TUERKIS) + kreis(480, 250, 235, "#3FA3A0") + schein(480, 220, 250, "#D9F5E6", .5)
    # Klang: Bänder, aus denen Vögel werden
    for q in (-1, 1):
        k = ""
        for i, (f, br) in enumerate((("#8FD9CB", 13), (GELB, 11), (ROT_H, 11), ("#FFF3DC", 7))):
            y0 = 208 + i*7; k += band([(q*66, y0), (q*150, 170+i*20), (q*240, 246+i*22), (q*330, 170+i*24), (q*(420-i*14), 206+i*22), (q*(480-i*20), 160+i*36)], [3, br, br*1.3, br*1.2, br*.8, 0], f)
        o += g(k, 480, 0)
    for x, y, s, f, d, w in ((860, 118, 1.05, "#FFF3DC", "#EBD3A8", -14), (786, 60, .7, ROT_H, ROT, -20), (910, 250, .8, GELB, GELB_D, 6)): o += vogel(x, y, s, f, d, w)
    for x, y, s, f, d, w in ((104, 132, -1.05, GELB, GELB_D, 14), (184, 62, -.7, "#FFF3DC", "#EBD3A8", 20), (50, 256, -.8, ROT_H, ROT, -6)): o += vogel(x, y, s, f, d, w)
    o += pfad("M0 470H960V540H0Z", "#174F55") + ell(480, 500, 380, 30, "#0F3B42", 0, 'opacity=".55"')
    # Ohrensessel
    se = "M290 500V330C250 316 246 262 292 258C322 256 330 280 330 300C324 180 350 92 480 92C610 92 636 180 630 300C630 280 638 256 668 258C714 262 710 316 670 330V500Z"
    o += rect(318, 486, 26, 34, BRAUN_D, 5) + rect(616, 486, 26, 34, BRAUN_D, 5) + pfad(se, ROT) + in_form(pfad(se, "#000"), pfad("M560 80C600 160 590 300 600 520H740V60Z", ROT_D) + linie("M330 300V420M630 300V420", ROT_D, 8)) + "".join(kreis(a, b, 6, ROT_D) for a, b in ((400, 150), (480, 130), (560, 150), (372, 220))) + rect(326, 392, 308, 66, ROT_H, 24) + rect(500, 392, 134, 66, ROT, 24)
    o += rect(396, 320, 84, 100, GELB, 20) + rect(480, 320, 84, 100, GELB_D, 20) + mensch(480, 378, 1.18, 4, "schwarz", "dutt", (GELB, GELB_D), ((-84, -10, -30, 30), (84, -10, 30, 30)), "ruhig") + lider(480, 378, 1.18, 4)
    # Beine im Schneidersitz mit Katze
    o += linie("M420 424Q330 440 400 478L520 486", BLAU, 50) + linie("M540 424Q632 440 562 478L450 486", BLAU_D, 50) + ell(400, 488, 32, 17, CREME) + ell(560, 488, 32, 17, SAND)
    o += ell(480, 440, 62, 32, ORANGE) + in_form(ell(480, 440, 62, 32, "#000"), ell(500, 474, 80, 26, ORANGE_D) + "".join(linie(f"M{a} 400L{a+8} 424", ORANGE_D, 7) for a in (470, 490, 510))) + band([(534, 448), (520, 474), (470, 474), (440, 466)], [18, 18, 14, 8], ORANGE_D) + g(pfad("M-28 -8L-26 -36L-8 -22H8L26 -36L28 -8C28 14 14 22 0 22C-14 22 -28 14 -28 -8Z", ORANGE) + linie("M-16 -2Q-11 4 -6 -2M6 -2Q11 4 16 -2", BRAUN_D, 3.5) + pfad("M-4 7H4L0 11Z", BRAUN_D), 432, 436, .95, -8)
    # Kopfhörer
    kx, ky = 480, 378-146*1.18
    o += linie(f"M{kx-66} {ky+2}C{kx-72} {ky-98} {kx+72} {ky-98} {kx+66} {ky+2}", CREME, 13) + linie(f"M{kx+20} {ky-72}C{kx+56} {ky-62} {kx+68} {ky-34} {kx+66} {ky+2}", SAND, 13)
    return o + rect(kx-86, ky-26, 34, 62, BLAU, 16) + rect(kx-62, ky-30, 16, 70, NACHT, 8) + rect(kx+52, ky-26, 34, 62, BLAU_D, 16) + rect(kx+46, ky-30, 16, 70, NACHT_D, 8)

@bild("vortragen", (160, 0, 540, 540))
def vortragen():
    o = rect(0, 0, B, H, "#FFDF9A") + licht(520, -40, "#FFFDF6", .6, 300, 700) + rect(0, 408, B, 140, "#E3A95B") + rect(0, 398, B, 12, "#FFF3DC")
    o += "".join(rect(x, 60, 70, 92, f, 4) + kreis(x+35, 100, 20, d) for x, f, d in ((26, "#F9C66A", "#F2A94C"), (112, "#F9C66A", "#EF9A72")))
    # Stellwand mit Krakenplakat
    o += schatten(600, 452, 230, 16) + linie("M420 60L392 454M780 60L808 454", HOLZ_D, 14) + rect(392, 26, 416, 340, "#7A4726", 10, 'opacity=".18"') + rect(384, 18, 416, 340, HOLZ, 10) + rect(398, 32, 388, 312, "#2C8C9C")
    pl = kreis(592, 150, 190, "#3FA6B4") + pfad("M398 320C460 296 520 326 600 308C680 294 730 324 786 306V344H398Z", "#F2D9A0")
    rosa, rd, rh = "#F0705C", "#CF4C42", "#F9A08C"
    arm = [[(552, 206), (500, 226), (458, 204), (430, 226), (444, 250)], [(560, 220), (520, 262), (470, 262), (446, 290), (472, 306)], [(572, 226), (554, 280), (516, 300), (520, 328), (546, 326)], [(586, 230), (582, 280), (572, 312), (590, 330), (606, 318)]]
    pl += "".join(band([(1184-x, y) for x, y in a], [30, 26, 20, 13, 3], rd) for a in arm) + "".join(band(a, [30, 26, 20, 13, 3], rosa) for a in arm)
    pl += "".join(kreis(x, y, 3.4, rh) for x, y in ((500, 232), (478, 222), (520, 266), (494, 270), (556, 284), (540, 300), (684, 232), (706, 222), (664, 266), (690, 270), (628, 284), (644, 300)))
    kf = "M592 60C660 60 684 112 664 156C654 178 660 200 648 222C630 244 554 244 536 222C524 200 530 178 520 156C500 112 524 60 592 60Z"
    pl += pfad(kf, rosa) + in_form(pfad(kf, "#000"), pfad("M622 50C660 120 620 180 640 250H700V50Z", rd)) + ell(556, 92, 15, 24, rh, 30) + "".join(kreis(a, 178, 19, "#FFFDF6") + ell(a-3, 180, 9, 11, NACHT) + kreis(a-6, 175, 3.4, "#fff") for a in (566, 618)) + linie("M580 212Q592 222 604 212", "#8E2C2C", 5)
    pl += "".join(kreis(a, b, c, "#A9DEE2") for a, b, c in ((440, 96, 9), (458, 70, 6), (736, 116, 8), (720, 86, 5))) + pfad("M716 306C700 268 722 250 712 220M746 312C740 280 760 262 752 238", "none", f'stroke="{GRUEN}" stroke-width="10" stroke-linecap="round"')
    o += in_form(rect(398, 32, 388, 312, "#000"), pl) + "".join(kreis(a, b, 7, GELB) for a, b in ((410, 44), (774, 44)))
    # Kind mit Stichwortkarten
    o += schatten(290, 520, 90, 12) + mensch(290, 334, 1.12, 3, "braun", "locken", (LILA, LILA_D), ((-84, -26, -46, -34), (110, -86, 158, -116)), "offen", .5, (BLAU, BLAU_D))
    o += linie("M458 205L492 190", HAUT[3][1], 11) + g(rect(-38, -26, 76, 52, "#1B2440", 5, 'opacity=".2"') + rect(-42, -32, 76, 52, SAND, 5, 'transform="rotate(8)"') + rect(-42, -32, 76, 52, "#FFFDF6", 5) + rect(-42, -32, 76, 10, ROT_H, 5) + linie("M-30 -8H18M-30 6H6", BLAU, 5), 232, 288, 1, -8) + kreis(258, 296, 12, HAUT[3][0])
    # Publikum von hinten
    def hinten(x, y, s, f, haar, art, kleid):
        k, kd = HAAR.get(haar, (haar, haar)); q = pfad("M-92 120C-92 50 -50 36 0 36C50 36 92 50 92 120Z", kleid[0]) + pfad("M20 37C64 42 92 56 92 120H30Z", kleid[1]) + rect(-17, 20, 34, 26, HAUT[f][1]) + kreis(-54, 0, 11, HAUT[f][0]) + kreis(54, 0, 11, HAUT[f][1])
        kp = {"kurz": pfad("M-54 4C-60 -78 60 -78 54 4C50 30 28 36 0 36C-28 36 -50 30 -54 4Z", k), "lang": pfad("M-60 0C-66 -84 66 -84 60 0L64 78C30 92 -30 92 -64 78Z", k), "zopf": pfad("M-54 4C-60 -78 60 -78 54 4C46 26 20 24 0 24C-20 24 -46 26 -54 4Z", k) + pfad("M-14 -6C-30 40 -16 74 0 88C18 74 30 40 14 -6Z", kd) + rect(-15, -12, 30, 13, GELB, 6), "tuch": pfad("M-62 0C-68 -86 68 -86 62 0C66 40 60 76 0 84C-60 76 -66 40 -62 0Z", k)}[art]
        return g(q + kp + in_form(kp, pfad("M16 -90C50 -40 40 40 30 100H100V-90Z", kd)), x, y, s)
    o += hinten(430, 494, .92, 0, "blond", "zopf", (ROT, ROT_D)) + hinten(620, 484, .95, 1, "schwarz", "kurz", (GRUEN, GRUEN_D)) + hinten(804, 492, .95, 2, "braun", "lang", (BLAU, BLAU_D))
    return o + hinten(86, 500, .95, 4, "schwarz", "kurz", (ORANGE, ORANGE_D))

@bild("schreibprozess", (210, 0, 540, 540))
def schreibprozess():
    o = rect(0, 0, B, H, "#2F6F86") + "".join(rect(0, y, B, 4, "#28617A") for y in (128, 262, 396, 520)) + licht(120, -40, "#BFE6F0", .42, 340, 800)
    blattp = lambda x, y, w, inh, f="#FFFDF6": g(rect(-114, -152, 244, 324, "#0F2B3A", 8, 'opacity=".28"') + rect(-122, -162, 244, 324, f, 8) + inh, x, y, 1, w)
    # 1 Ideen
    a = "".join(linie(f"M0 -10L{x} {y}", "#E9B28E", 6) for x, y in ((-66, -98), (62, -104), (-70, 62), (60, 82), (74, -14)))
    a += kreis(0, -10, 44, GELB) + in_form(kreis(0, -10, 44, "#000"), rect(10, -60, 60, 100, GELB_D)) + g(pfad("M-13 12C-26 0 -26 -30 0 -32C26 -30 26 0 13 12V18H-13Z", "#FFFDF6") + rect(-11, 20, 22, 6, NACHT, 3) + rect(-7, 28, 14, 5, NACHT, 2), 0, -8)
    a += kreis(-66, -100, 34, BLAU_H) + g(pfad("M-22 0C-10 -16 12 -14 20 0C12 14 -10 16 -22 0Z", BLAU_D) + pfad("M14 0L30 -12V12Z", BLAU_D) + kreis(-10, -3, 3, "#fff"), -70, -100, .95)
    a += kreis(62, -106, 32, "#E4D8F4") + pfad("M60 -128A23 23 0 1 0 82 -96A19 19 0 0 1 60 -128Z", LILA) + kreis(-72, 66, 34, "#FBD0C6") + g(rect(-18, -4, 36, 24, ROT) + pfad("M-24 -2L0 -24L24 -2Z", ROT_D) + rect(-5, 6, 10, 14, CREME), -72, 66) + kreis(62, 88, 36, GRUEN_H) + g(tanne(0, 24, .28), 62, 86) + kreis(82, -14, 24, "#FCE1A6") + linie("M74 -14H90M82 -22V-6", ORANGE_D, 5)
    o += blattp(158, 270, -7, a)
    # 2 Entwurf mit Korrekturen
    z = lambda y, b, f="#8FA0C6": linie(f"M-92 {y}H{b}", f, 7)
    b = "".join(z(-116+q*32, w) for q, w in enumerate((60, 88, 84, 20, 90, 74, 88, 34)))
    b += linie("M-34 -84L18 -84M-34 -78L18 -90", ROT, 5) + linie("M-6 -100C0 -124 30 -124 36 -106M36 -106L26 -112M36 -106L42 -117", ROT, 4.5) + f'<ellipse cx="-58" cy="12" rx="42" ry="19" fill="none" stroke="{ROT}" stroke-width="5"/>' + linie("M-16 14C30 30 74 16 84 -14M84 -14L72 -8M84 -14L90 -2", ROT, 4.5) + linie("M22 76Q34 66 46 76T70 76T92 76", ROT, 5) + pfad("M58 120L66 110L80 124L98 94L108 100L82 138Z", GRUEN) + linie("M-92 134L-84 118L-76 134", ROT, 4.5)
    o += blattp(478, 268, 3, b) + g(rect(-40, -40, 84, 84, "#0F2B3A", 3, 'opacity=".22"') + pfad("M-44 -44H40V26L26 40H-44Z", GELB_H) + pfad("M40 26L26 40V26Z", GELB_D) + kreis(-14, -10, 5, NACHT) + kreis(12, -10, 5, NACHT) + linie("M-16 8Q-1 24 14 8", NACHT, 5), 566, 418, .92, 9)
    # 3 fertiger Text
    c = rect(-92, -136, 184, 110, "#BFE3F5", 6) + in_form(rect(-92, -136, 184, 110, "#000", 6), kreis(52, -104, 18, GELB) + pfad("M-92 -50C-40 -84 20 -44 92 -72V-20H-92Z", GRUEN) + g(rect(-18, -20, 36, 30, ROT) + pfad("M-26 -18L0 -42L26 -18Z", ROT_D) + rect(-5, -8, 10, 18, CREME), -36, -52)) + "".join(linie(f"M-92 {y}H{x}", NACHT, 7) for y, x in ((56, 92), (56, 92), (82, 74), (108, 90)))
    c += rect(-92, 0, 26, 34, ROT, 4) + linie("M-54 6H92M-54 30H80", NACHT, 7)
    o += blattp(796, 270, -3, c) + g(pfad("M-14 14L-22 58L-6 46L4 60L6 14ZM14 14L22 58L6 46L-4 60L-6 14Z", ROT_D) + "".join(kreis(26*cos(t), 26*sin(t), 9, GELB_D) for t in [i*pi/5 for i in range(10)]) + kreis(0, 0, 27, GELB) + pfad("M0 -16L5 -5L17 -4L8 4L11 16L0 9L-11 16L-8 4L-17 -4L-5 -5Z", "#FFFDF6"), 884, 400, 1.1, -6)
    # Weg von Blatt zu Blatt
    pf = lambda x: linie(f"M{x-34} 66C{x-14} 40 {x+14} 40 {x+32} 60M{x+32} 60L{x+30} 38M{x+32} 60L{x+10} 60", GELB, 9)
    o += pf(318) + pf(640)
    # Buntstift, Rotstift, Radierer, Krümel
    o += g(rect(6, 8, 200, 28, "#0F2B3A", 14, 'opacity=".25"'), 318, 470, 1, -4) + stift(322, 492, 220, -4, ROT, ROT_D) + stift(26, 506, 200, -8, BLAU, BLAU_D) + g(rect(4, 6, 74, 40, "#0F2B3A", 8, 'opacity=".25"') + rect(0, 0, 74, 40, "#FFFDF6", 8) + rect(0, 0, 40, 40, ROT_H, 8) + rect(30, 0, 24, 40, BLAU), 650, 474, 1, -14)
    return o + koerner(("#F9C9BC", "#FFFDF6"), 12, 600, 650, 470, 520, 4, (2, 4))

@bild("erzaehlung-schreiben", (215, 0, 540, 540))
def erzaehlung():
    o = himmel("#7F6BC0", "#F59BA0", "#FFD79A") + schein(480, 200, 330, "#FFF1C0", .9) + kreis(480, 176, 104, "#FFF0B8") + wolke(150, 130, .9, "#FFE3DC", .8) + wolke(820, 96, .75, "#FFE3DC", .8) + sterne(9, 70, 8, "#FFF3DC")
    o += pfad("M0 470V360L110 290L210 366L300 300L420 470ZM960 470V330L850 262L760 350L660 292L540 470Z", "#C77FA8")
    # Heft
    o += pfad("M0 486H960V540H0Z", "#7A4F86") + ell(480, 522, 430, 20, "#3B2B63", 0, 'opacity=".4"')
    o += pfad("M64 408L480 452L896 408V498L480 530L64 498Z", ROT_D) + pfad("M64 408L480 452V530L64 498Z", ROT) + pfad("M480 446C380 392 210 380 84 400V482C220 470 390 480 480 520Z", "#FFFDF6") + pfad("M480 446C580 392 750 380 876 400V482C740 470 570 480 480 520Z", "#F1E6D2")
    o += "".join(linie(f"M104 {452+q*15}C230 {442+q*15} 370 {450+q*15} 456 {486+q*15}", "#D8CBE6", 4) + linie(f"M856 {452+q*15}C730 {442+q*15} 590 {450+q*15} 504 {486+q*15}", "#D2C0BC", 4) for q in (0, 1))
    # Berge wachsen aus den Seiten
    b1 = "M110 428C170 400 210 392 262 340L330 262L372 290L480 92L560 214L600 196L700 340C760 400 800 404 850 428C700 400 560 420 480 452C400 420 260 402 110 428Z"
    o += pfad(b1, "#4F9A86") + in_form(pfad(b1, "#000"), pfad("M480 92L520 200L494 290L540 370L480 460H860V80Z", "#2F7470") + pfad("M330 262L346 320L322 380L372 430L420 300L372 290Z", "#3C8578") + pfad("M480 92L372 290L394 276L414 296L442 262L462 290L488 256L512 284L534 252L560 214Z", "#FFFDF6") + pfad("M480 92L520 200L506 276L534 252L560 214Z", "#D9CDE6"))
    # Weg als Spannungsbogen
    weg = [(150, 418), (230, 398), (268, 366), (350, 352), (400, 318), (360, 292), (420, 236), (486, 214), (450, 170), (478, 128)]
    o += band(weg, [16, 15, 14, 12, 11, 9, 8, 6, 5, 3], "#FFE3A3") + band([(484, 120), (520, 180), (556, 236), (610, 262), (590, 318), (668, 356), (730, 392), (816, 416)], [3, 5, 7, 8, 10, 12, 14, 15], "#F2C27C")
    # Stationen: Haus, Höhle mit Augen, Gipfel, See
    o += g(rect(-26, -40, 52, 42, CREME) + rect(6, -40, 20, 42, SAND) + pfad("M-34 -36L0 -70L34 -36Z", ROT) + pfad("M0 -70L34 -36H6Z", ROT_D) + rect(-9, -22, 17, 24, BRAUN) + rect(12, -78, 9, 26, ROT_D) + "".join(kreis(a, b, c, "#fff", 'opacity=".7"') for a, b, c in ((18, -88, 6), (24, -100, 8), (34, -114, 10))), 168, 408, 1.05)
    o += tanne(228, 390, .34) + tanne(256, 378, .42) + tanne(300, 402, .46) + tanne(112, 422, .36) + tanne(640, 392, .5) + tanne(676, 402, .4) + tanne(606, 414, .36)
    o += pfad("M536 344C536 300 596 300 600 344Z", "#1D3440") + "".join(kreis(a, 330, 5, GELB) + kreis(a+1, 330, 2, NACHT) for a in (560, 576))
    o += ell(764, 402, 62, 12, "#7CC5E0") + g(pfad("M-22 0H22L14 12H-14Z", ROT) + linie("M0 0V-34", BRAUN, 3) + pfad("M3 -34L24 -6H3Z", "#FFFDF6"), 770, 392)
    o += linie("M482 98V30", BRAUN_D, 5) + pfad("M484 32C504 22 520 42 544 32L536 48L546 64C522 72 506 54 484 64Z", ROT) + pfad("M514 34C524 38 532 38 544 32L536 48L546 64C534 68 524 66 514 62Z", ROT_D)
    o += g(mensch(0, 0, 1, 2, "schwarz", "kurz", (GELB, GELB_D), ((-88, -96, -92, -168), (84, -70, 100, -104)), "lacht", 0, (NACHT, NACHT_D)), 455, 80, .27) + ell(462, 128, 24, 8, "#FFFDF6")
    return o + stift(700, 500, 250, -24) + "".join(linie(f"M{a} {b}q8 -9 16 0q8 -9 16 0", "#5A3F7C", 4) for a, b in ((270, 170), (310, 146), (640, 130)))

@bild("beschreiben", (180, 0, 540, 540))
def beschreiben():
    o = himmel("#BFE6B8", "#E6F2B8") + kreis(420, 240, 230, "#F4F7CF") + "".join(blatt(x, y, l, b, w, "#A5D69B", "#93CB8C") for x, y, l, b, w in ((960, 60, 260, 60, 160), (0, 40, 240, 54, 30), (980, 420, 240, 60, 200), (-10, 330, 200, 50, -30), (520, -20, 180, 44, 70)))
    o += band([(-20, 446), (160, 428), (360, 430), (560, 414), (760, 424), (990, 392)], [46, 42, 38, 36, 32, 30], BRAUN) + band([(-20, 460), (160, 441), (360, 442), (560, 426), (760, 434), (990, 402)], [16, 15, 14, 14, 12, 12], BRAUN_D)
    f, d, h, t = "#5DBB5A", "#38904C", "#A5DE76", "#2C8C8C"
    # Chamäleon schaut nach links
    sp = [(650, 330), (724, 372), (768, 440), (740, 500), (676, 500), (660, 452), (700, 434), (722, 460)]
    o += band(sp, [66, 50, 40, 32, 26, 20, 14, 8], d) + band([(x-3, y-4) for x, y in sp], [44, 32, 24, 18, 14, 11, 8, 4], f)
    bein = lambda p, c: band(p, [40, 26, 20, 18], c) + linie(f"M{p[-1][0]} {p[-1][1]}l-20 6l2 18M{p[-1][0]} {p[-1][1]}l18 6l-1 18", c, 13)
    o += bein([(430, 320), (452, 372), (438, 400), (448, 412)], d) + bein([(630, 320), (640, 366), (612, 394), (618, 408)], d)
    kp = "M352 250C380 168 480 128 570 150C650 170 700 250 690 320C680 372 610 372 540 366C450 372 372 360 352 300Z"
    st = "".join(pfad(f"M{a} {150+abs(a-520)*.16}C{a-26} 220 {a-20} 300 {a+6} 380H{a+38}C{a+16} 300 {a+14} 220 {a+34} {150+abs(a-490)*.16}Z", c) for a, c in ((418, h), (490, t), (562, h), (630, t)))
    o += "".join(pfad(f"M{a} {b}l{c} -18l16 12Z", d) for a, b, c in [(400+i*22, 178-26*sin(i/11*pi)+i*2.2+(i>8)*(i-8)*12, 6) for i in range(12)]) + pfad(kp, f) + in_form(pfad(kp, "#000"), st + pfad("M340 330C460 350 600 320 700 280V400H340Z", d, 'opacity=".55"') + "".join(kreis(a, b, c, "#F9D84A") for a, b, c in ((400, 230, 6), (462, 200, 7), (470, 280, 6), (540, 230, 8), (606, 250, 6), (610, 200, 5), (544, 300, 5))))
    o += bein([(396, 310), (366, 356), (384, 394), (366, 416)], f) + bein([(604, 316), (560, 356), (574, 390), (552, 408)], f)
    kf = "M408 178C420 128 370 86 338 92C300 130 268 178 206 238C196 252 204 268 222 272C280 288 350 300 398 280C420 260 416 214 408 178Z"
    o += pfad(kf, f) + in_form(pfad(kf, "#000"), pfad("M206 262C280 262 340 262 420 236V310H206Z", h) + pfad("M338 92C320 140 350 160 408 178L430 120L380 70Z", d) + pfad("M250 200L330 130L340 150L262 214Z", t)) + linie("M210 256C260 262 310 262 350 246Q362 240 366 228", "#24603A", 5) + kreis(224, 236, 3.5, "#24603A")
    o += kreis(314, 196, 36, d) + kreis(312, 194, 31, h) + kreis(310, 193, 21, "#F9D84A") + kreis(305, 192, 10, "#22301C") + kreis(302, 188, 3.5, "#fff")
    # Lupe über der Haut
    lx, ly = 566, 252
    o += g(rect(94, -17, 170, 34, "#1B2440", 14, 'opacity=".16"'), lx+10, ly+16, 1, -42) + g(rect(90, -9, 26, 18, METALL_D) + rect(108, -17, 164, 34, ROT, 14) + rect(108, 2, 164, 15, ROT_D, 8), lx, ly, 1, -42)
    glas = rect(lx-100, ly-100, 200, 200, "#7ACB6C") + pfad(f"M{lx-60} {ly-110}C{lx-20} {ly-40} {lx-34} {ly+40} {lx-10} {ly+110}H{lx+50}C{lx+20} {ly+40} {lx+34} {ly-40} {lx+10} {ly-110}Z", "#3BA3A0")
    glas += "".join(kreis(lx-84+i*30+(j%2)*15, ly-80+j*27, 11, c) for j in range(7) for i, c in enumerate(("#A5DE76", "#8BD26E", "#F9D84A", "#3BA3A0", "#5BBDB6", "#A5DE76")))
    o += in_form(kreis(lx, ly, 92, "#000"), glas + pfad(f"M{lx-92} {ly-20}C{lx-60} {ly-90} {lx} {ly-96} {lx+40} {ly-92}L{lx-60} {ly+70}Z", "#fff", 'opacity=".25"')) + f'<circle cx="{lx}" cy="{ly}" r="92" fill="none" stroke="{METALL}" stroke-width="13"/>' + linie(f"M{lx+65} {ly-65}A92 92 0 0 1 {lx-65} {ly+65}", METALL_D, 13)
    # Beobachtungskarten
    def karte(x, y, w, inh, zu): return linie(f"M{x} {y}Q{(x+zu[0])/2} {min(y, zu[1])+4} {zu[0]} {zu[1]}", ROT, 4, 'stroke-dasharray="2 12"') + kreis(zu[0], zu[1], 6, ROT) + g(rect(-52, -40, 112, 88, "#1B2440", 8, 'opacity=".14"') + rect(-56, -46, 112, 88, "#FFFDF6", 8) + inh, x, y, 1, w)
    o += karte(118, 112, -6, "".join(kreis(-28+i*28, 0, 17, c) for i, c in enumerate((f, t, "#F9D84A"))), (258, 180)) + karte(862, 306, 6, linie("M-32 22C-44 -16 -8 -36 14 -18C32 0 14 26 -4 16C-16 8 -8 -8 2 -2", d, 9), (780, 420))
    o += karte(840, 118, 4, rect(-44, -14, 88, 28, GELB, 4) + "".join(linie(f"M{-34+i*14} -14V{-2 if i%2 else 4}", BRAUN_D, 3.5) for i in range(6)), (688, 262))
    return o + g("".join(blatt(0, 0, 90, 24, w) for w in (-150, -90, -35)), 60, 440, 1) + g("".join(blatt(0, 0, 80, 22, w) for w in (-140, -80, -30)), 890, 408)

def umschlag(x, y, s=1, w=0, sg=ROT, f="#FFFDF6", fl=True):
    q = (pfad("M-34 -20C-60 -76 -110 -84 -132 -70C-116 -62 -118 -50 -108 -44C-96 -46 -92 -34 -84 -28C-70 -30 -60 -16 -40 -10Z", "#FFFDF6") + pfad("M34 -20C60 -76 110 -84 132 -70C116 -62 118 -50 108 -44C96 -46 92 -34 84 -28C70 -30 60 -16 40 -10Z", "#E4E9F4")) if fl else ""
    return g(q + rect(-60, -38, 120, 80, f, 6) + pfad("M-58 40L0 -6L58 40Z", "#F1E6D2") + pfad("M-58 -37L0 14L58 -37Z", SAND) + pfad("M-58 -38L0 6L58 -38Z", f) + pfad("M0 18C-22 4 -18 -14 -6 -12Q0 -10 0 -4Q0 -10 6 -12C18 -14 22 4 0 18Z", sg), x, y, s, w)

@bild("brief", (195, 0, 540, 540))
def brief():
    o = himmel("#5FA8E8", "#A9D6F5", "#FDE9CF") + sonne(120, 110, 46) + wolke(300, 70, .8) + wolke(870, 190, .9) + wolke(60, 250, .6)
    o += huegel(400, "#A7D88C", 34, 1) + "".join(laubbaum(a, b, c) for a, b, c in ((70, 400, .8), (160, 404, .6))) + g(rect(-40, -46, 80, 48, CREME) + rect(8, -46, 32, 48, SAND) + pfad("M-52 -42L0 -88L52 -42Z", ROT) + pfad("M0 -88L52 -42H8Z", ROT_D) + rect(-10, -26, 20, 28, BLAU_D), 840, 410, 1.05) + huegel(462, "#6DBB62", 24, 2.4)
    o += pfad("M850 412C830 440 700 450 620 540H760C800 470 870 440 866 412Z", "#F2D9A0")
    # Kasten auf Pfosten
    o += schatten(450, 512, 100, 13) + rect(414, 380, 44, 134, "#7D8796", 4) + rect(438, 380, 20, 134, "#5F6878", 4)
    ko = "M280 402V222C280 160 320 132 380 132H500C560 132 596 160 596 222V402C596 412 590 418 580 418H296C286 418 280 412 280 402Z"
    o += pfad("M596 222C596 160 560 132 500 132H540C608 132 640 164 640 222V392C640 402 634 406 626 408L580 418C590 418 596 412 596 402Z", "#C98412") + pfad(ko, GELB) + in_form(pfad(ko, "#000"), pfad("M470 120H620V430H520C540 330 510 220 470 120Z", GELB_D, 'opacity=".45"')) + pfad("M300 222C300 176 330 152 384 152H440", "none", f'stroke="{GELB_H}" stroke-width="9" stroke-linecap="round"')
    # Schlitz mit Klappe, Fach
    o += rect(316, 196, 244, 62, "#4A3410", 10) + pfad("M316 200L300 164H576L560 200Z", "#FFD877") + pfad("M438 200V164H576L560 200Z", GELB_D)
    o += rect(330, 300, 216, 86, "#F3AE2A", 8) + rect(346, 316, 184, 54, "#FFFDF6", 5) + "".join(linie(f"M364 {334+q*18}H{478-q*30}", "#C9BCA0", 6) for q in (0, 1)) + kreis(506, 343, 12, ROT)
    # Briefe kommen heraus
    o += in_form(rect(200, 0, 500, 246, "#000"), umschlag(436, 214, 1.15, -9, BLAU, fl=False)) + rect(316, 244, 244, 14, "#4A3410", 7) + rect(308, 250, 260, 14, GELB_D, 7)
    o += umschlag(620, 92, .92, -14) + umschlag(790, 160, .74, 10, BLAU, "#FBD0C6") + umschlag(806, 48, .52, -10, GRUEN) + umschlag(176, 172, .7, 12, LILA, GELB_H)
    # Spatz auf dem Kasten
    o += g(linie("M-4 -4V2M8 -4V2", BRAUN_D, 4) + pfad("M-46 -16L-22 -26C-14 -56 26 -62 32 -36C34 -14 16 -2 0 -2C-14 -2 -24 -8 -46 -16Z", "#A5673F") + pfad("M4 -52C26 -62 34 -44 32 -32C28 -28 14 -28 8 -34Z", BRAUN_D) + ell(8, -16, 16, 12, "#F1DDC4") + pfad("M-22 -28C-4 -34 6 -22 -4 -12C-14 -10 -24 -16 -30 -20Z", BRAUN) + kreis(22, -40, 3.2, "#1C171E") + pfad("M31 -42L44 -37L31 -32Z", "#4A3A3C"), 350, 130, .95)
    return o + "".join(blume(a, b, c, .8, f, m) for a, b, c, f, m in ((240, 536, 80, ROT, GELB), (290, 544, 60, "#FFFDF6", GELB), (560, 544, 70, "#FFFDF6", GELB), (900, 540, 84, LILA_H, GELB), (110, 542, 74, LILA_H, GELB))) + gras(200, 540) + gras(620, 542, .9) + gras(860, 542, 1.1)

@bild("kreatives-schreiben", (200, 0, 540, 540))
def kreativ():
    o = rect(0, 0, B, H, "#FFD98A") + kreis(400, 230, 250, "#FFE9B8") + licht(560, -30, "#FFF6D8", .5, 220) + rect(0, 452, B, 90, "#E9A24A") + rect(0, 452, B, 10, "#D98A30")
    t, td, th, s = "#2B4A9E", "#1D3478", "#5C8BE4", "#FFFDF6"
    # Tintenwelle aus dem Glas
    welle = "M772 250C770 120 700 40 560 44C400 48 330 150 250 180C170 208 100 180 20 210L-20 226V500C200 520 520 520 640 470C560 440 520 380 560 310C590 262 640 236 690 262C720 280 740 300 740 330H790Z"
    o += pfad("M-20 500C200 530 560 512 640 480L600 500H-20Z", "#1B2440", 'opacity=".18"') + pfad(welle, t)
    o += in_form(pfad(welle, "#000"), band([(760, 300), (740, 160), (640, 90), (520, 100), (420, 180), (300, 250), (160, 250), (-30, 290)], [30, 30, 26, 24, 26, 28, 26, 30], th, 'opacity=".55"') + band([(700, 250), (620, 190), (520, 230), (440, 320), (300, 350), (120, 336), (-30, 380)], [6, 26, 30, 36, 34, 32, 36], td) + band([(560, 440), (420, 430), (260, 440), (100, 424), (-30, 450)], [0, 26, 34, 32, 34], th, 'opacity=".45"'))
    o += "".join(kreis(a, b, c, s) for a, b, c in ((250, 180, 17), (224, 186, 13), (276, 166, 13), (302, 146, 16), (330, 122, 12), (196, 190, 11), (352, 104, 9), (170, 190, 8), (20, 208, 14), (46, 204, 10), (-4, 214, 16)))
    # Wal springt
    wl = "M-150 0C-140 -70 -60 -104 20 -88C90 -74 130 -30 170 -44C180 -20 160 10 130 22C90 70 0 84 -70 66C-120 54 -152 40 -150 0Z"
    o += g(pfad("M140 -20C150 -60 180 -96 222 -100C214 -80 214 -66 218 -54C230 -50 246 -36 250 -18C214 -18 180 -10 156 6Z", "#4A6CC4") + pfad(wl, "#5C8BE4") + in_form(pfad(wl, "#000"), pfad("M-152 14C-90 34 0 40 120 6V100H-160Z", s) + "".join(linie(f"M{-120+q*4} {38+q*11}C{-60+q*4} {52+q*10} 0 {52+q*8} {60-q*8} {40+q*8}", "#C9D6EE", 4) for q in range(3)) + pfad("M40 -100C80 -40 60 0 200 0V-100Z", "#4A6CC4")) + pfad("M-20 40C-10 80 10 104 46 108C44 84 40 60 30 34Z", "#3B5FB8") + auge(-96, 0, 8) + linie("M-148 14C-130 24 -116 24 -104 20", NACHT, 4) + ell(-80, -58, 26, 9, "#A3C4FB", -24), 400, 262, .95, -14)
    o += linie("M330 140C330 100 316 84 296 82M334 140C338 100 352 84 374 88", "#A3C4FB", 9) + "".join(kreis(a, b, 5, "#A3C4FB") for a, b in ((284, 92), (386, 100), (336, 76)))
    # Papierboot, Sterne, Buchstaben in der Gischt
    o += g(pfad("M-50 0L-28 30H28L50 0L0 12Z", s) + pfad("M0 12L50 0L28 30H4Z", "#DDE3F0") + pfad("M-26 4L0 -44L26 4L0 12Z", "#EEF1F8") + pfad("M0 -44L26 4L0 12Z", "#CBD4E6"), 116, 168, 1.15, -8)
    st = lambda x, y, r, f, w=0: g(pfad("M0 -16L5 -5L17 -4L8 4L11 16L0 9L-11 16L-8 4L-17 -4L-5 -5Z", f), x, y, r, w)
    o += st(520, 92, 1.4, GELB, 10) + st(640, 120, 1, GELB_H, -12) + st(200, 330, 1.2, GELB, 8) + st(80, 400, .9, GELB_H, -10) + st(560, 210, .9, GELB_H, 20) + st(470, 440, 1.1, GELB, -14)
    o += g(wort("e", 0, 0, 96, ROT_H), 90, 318, 1, -14) + g(wort("K", 0, 0, 92, GELB_H), 270, 436, 1, 10) + g(wort("m", 0, 0, 80, s), 160, 474, 1, -8) + g(wort("a", 0, 0, 84, ROT_H), 392, 474, 1, 14) + g(wort("O", 0, 0, 72, s), 622, 88, 1, 16)
    # Tintenglas
    o += schatten(790, 500, 130, 15) + rect(738, 268, 96, 50, "#DDEBF6", 10) + rect(726, 262, 120, 20, "#F4FAFF", 9)
    gl = "M700 340C700 318 714 308 738 306H834C858 308 872 318 872 340V480C872 496 862 504 846 504H726C710 504 700 496 700 480Z"
    o += pfad(gl, "#DDEBF6") + in_form(pfad(gl, "#000"), rect(690, 356, 200, 160, t) + pfad("M810 356H880V510H790Z", td) + rect(738, 270, 60, 90, t)) + rect(716, 330, 14, 150, "#fff", 7, 'opacity=".55"') + rect(734, 400, 104, 66, CREME, 6) + g(pfad("M-24 14C-6 -20 14 -26 28 -24C20 -4 2 10 -24 14Z", ROT) + linie("M-30 20L14 -12", ROT_D, 3), 786, 434)
    o += rect(738, 262, 60, 24, t)
    return o + koerner((t,), 9, 540, 700, 478, 530, 3, (3, 8))

@bild("digital-schreiben", (210, 0, 540, 540))
def digital():
    o = himmel("#33265E", "#5A3F8C") + kreis(480, 230, 260, "#5E4594") + schein(480, 300, 360, "#B9E3FF", .55) + rect(0, 446, B, 100, "#2A1F50") + rect(0, 446, B, 7, "#7A5FB4")
    # Regalbrett links, Lampe rechts
    o += rect(0, 196, 150, 12, "#7A5FB4") + buecher(14, 196, ((26, 90, ROT, ROT_D), (30, 108, GELB, GELB_D), (24, 80, TUERKIS, TUERKIS_D))) + g(pfad("M-22 0H22L16 -36H-16Z", CREME) + "".join(blatt(0, -34, 44, 11, w) for w in (-150, -115, -65, -30)), 124, 196, .8)
    o += linie("M880 446V300L820 210", CREME, 9) + ell(880, 448, 46, 9, CREME) + kreis(880, 300, 9, GELB) + g(schein(-10, 60, 150, "#FFE3A3", .5) + pfad("M-20 -26H20L48 26H-48Z", ROT) + pfad("M4 -26H20L48 26H10Z", ROT_D) + ell(0, 26, 48, 9, "#FFF3C4"), 812, 204, 1, 30)
    # Laptop
    o += ell(480, 512, 330, 18, "#150E30", 0, 'opacity=".5"') + rect(270, 196, 420, 268, "#1B2440", 18) + rect(284, 210, 392, 240, "#BFE3F5", 6)
    d, v = verlauf([(0, "#F4FBFF", 1), (1, "#A9D8F2", 1)]); o += d + rect(284, 210, 392, 240, v, 6) + rect(330, 236, 300, 214, "#FFFDF6", 6) + "".join(linie(f"M356 {372+q*24}H{604-q*70}", "#B7C6DE", 9) for q in range(3)) + rect(284, 210, 392, 18, "#5C8BE4", 6) + "".join(kreis(300+q*16, 219, 5, c) for q, c in enumerate((ROT_H, GELB, GRUEN_H)))
    o += pfad("M226 464H734L790 500C792 508 786 512 778 512H182C174 512 168 508 170 500Z", METALL) + pfad("M170 500H790C792 508 786 512 778 512H182C174 512 168 508 170 500Z", METALL_D) + pfad("M262 470H698L716 488H244Z", NACHT) + "".join(linie(f"M{r_(268+i*30.5-j*4)} {474.5+j*9}h19", "#6D86C2" if (i*5+j) % 7 else ROT_H, 5.5) for j in range(2) for i in range(15))
    # Buchstaben und Bildkarten steigen auf
    def bst(c, x, y, gr, f, d, w): return g(wort(c, 6, 7, gr, d) + wort(c, 0, 0, gr, f), x, y, 1, w)
    o += bst("T", 392, 372, 190, ROT, ROT_D, -8) + bst("e", 492, 322, 150, GELB, GELB_D, 6) + bst("x", 584, 260, 130, GRUEN, GRUEN_D, -10) + bst("t", 656, 186, 120, BLAU_H, BLAU_D, 14)
    k = lambda x, y, s, w, inh: g(rect(-58, -48, 124, 104, "#150E30", 10, 'opacity=".3"') + rect(-62, -54, 124, 104, "#FFFDF6", 10) + in_form(rect(-52, -44, 104, 84, "#000", 5), inh), x, y, s, w)
    o += k(292, 128, 1, -12, rect(-60, -50, 130, 110, "#BFE3F5") + kreis(26, -20, 13, GELB) + pfad("M-60 40V6L-24 -24L6 10L24 -4L60 30V50Z", GRUEN) + pfad("M-24 -24L6 10L-10 30Z", GRUEN_D)) + k(736, 86, .84, 12, rect(-60, -50, 130, 110, GELB_H) + pfad("M-30 26C-38 -4 -28 -20 -22 -36L-6 -20H10L24 -36C32 -14 38 4 30 26C16 44 -16 44 -30 26Z", ORANGE) + kreis(-12, 2, 4, NACHT) + kreis(14, 2, 4, NACHT) + pfad("M-4 12H6L1 18Z", ROT_D) + linie("M-34 12L-18 14M36 12L20 14", BRAUN_D, 3))
    o += k(462, 90, .72, 5, rect(-60, -50, 130, 110, "#F7C2CB") + pfad("M0 30C-44 4 -36 -34 -12 -30Q0 -26 0 -14Q0 -26 12 -30C36 -34 44 4 0 30Z", ROT))
    o += g(pfad("M0 0L0 58L14 46L24 68L36 62L26 41L44 40Z", NACHT), 596, 330, 1, -6)
    return o + "".join(kreis(a, b, c, f) for a, b, c, f in ((360, 214, 5, GELB), (560, 160, 6, ROT_H), (620, 60, 5, GELB), (404, 30, 4, "#BFE3F5"), (230, 260, 5, "#BFE3F5"), (712, 250, 5, GELB), (560, 40, 4, "#BFE3F5")))

def stein(x, y, b, h, inh="", s=1): 
    f = pfad(f"M{-b*.5} 0C{-b*.56} {-h*.5} {-b*.44} {-h*.96} {-b*.2} {-h}C{b*.05} {-h*1.06} {b*.3} {-h*1.02} {b*.42} {-h*.8}C{b*.54} {-h*.5} {b*.54} {-h*.2} {b*.5} 0Z", "#B9B4C6")
    return g(schatten(b*.04, 0, b*.58, h*.09) + f + in_form(f, pfad(f"M{b*.2} {-h*1.2}C{b*.3} {-h*.6} {b*.1} {-h*.2} {b*.2} 20H{b}V{-h*1.2}Z", "#9791AA") + ell(-b*.22, -h*.88, b*.16, h*.07, "#D9D5E2", -14)) + inh, x, y, s)
def klotz(c, x, y, gr=104, f=HOLZ_H, w=0, cf=ROT):
    """Holzklotz mit Buchstabe, untere Mitte bei (x, y)"""
    a = gr/2; return g(pfad(f"M{a} {-gr}L{a+16} {-gr-13}V-13L{a} 0Z", "#B9773F") + pfad(f"M{-a} {-gr}L{-a+16} {-gr-13}H{a+16}L{a} {-gr}Z", "#FBE3BC") + rect(-a, -gr, gr, gr, f, 4) + f'<rect x="{-a+8}" y="{-gr+8}" width="{gr-16}" height="{gr-16}" rx="6" fill="none" stroke="#DDAA6A" stroke-width="4"/>' + wort(c, 0, -gr*.25, gr*.8, cf), x, y, 1, w)

@bild("rechtschreibstrategien", (200, 0, 540, 540))
def strategien():
    o = rect(0, 0, B, H, "#F6C978") + licht(130, -40, "#FFF6D8", .55, 320, 760)
    # Lochwand mit Werkzeug
    o += "".join(kreis(30+i*60, 30+j*60, 4, "#DFA54E") for i in range(16) for j in range(6)) + rect(0, 372, B, 180, HOLZ) + rect(0, 372, B, 16, HOLZ_H) + "".join(linie(f"M{a} {b}H{a+c}", HOLZ_D, 3) for a, b, c in ((30, 430, 180), (300, 516, 260), (700, 446, 220), (80, 500, 120), (640, 522, 140)))
    o += g(rect(-9, 0, 18, 130, HOLZ_D, 6) + rect(-44, -26, 88, 36, METALL, 6) + rect(10, -26, 34, 36, METALL_D, 6) + pfad("M-44 -26L-74 -6L-44 6Z", METALL), 96, 90) + g(rect(-13, 70, 26, 90, BLAU, 9) + rect(2, 70, 11, 90, BLAU_D, 5) + rect(-5, 0, 10, 76, METALL_D), 860, 60) + g(rect(-13, 70, 26, 90, GRUEN, 9) + rect(2, 70, 11, 90, GRUEN_D, 5) + rect(-5, 0, 10, 76, METALL_D), 906, 60)
    # Inhalt des Koffers: Flüstertüte, Lupe, Maßband, Merkzettel
    o += ell(476, 392, 300, 20, "#5F3522", 0, 'opacity=".3"')
    o += g(pfad("M-24 -26L84 -70V58L-24 20Z", "#FFFDF6") + pfad("M-24 0L84 10V58L-24 20Z", SAND) + ell(84, -6, 17, 64, ROT) + ell(86, -6, 9, 44, ROT_D) + rect(-52, -24, 32, 42, ROT, 8) + linie("M4 26C-2 60 30 66 32 30", ROT_D, 10) + "".join(linie(q, "#FFFDF6", 8) for q in ("M122 -40Q136 -6 122 30", "M146 -58Q168 -6 146 48")), 330, 160, .95, -40)
    o += g(rect(82, -11, 150, 24, BRAUN, 11) + rect(82, 2, 150, 11, BRAUN_D, 6) + rect(70, -7, 20, 15, METALL_D) + kreis(0, 0, 66, "#DDF1F8", 'opacity=".85"') + pfad("M-50 14C-50 -34 -14 -56 20 -52L-34 40Z", "#fff", 'opacity=".6"') + f'<circle r="68" fill="none" stroke="{METALL}" stroke-width="14"/>' + linie("M48 -48A68 68 0 0 1 -48 48", METALL_D, 14), 520, 112, 1, 84)
    o += g(rect(-52, -58, 118, 150, "#5F3522", 4, 'opacity=".2"') + rect(-58, -64, 118, 150, "#FFE98F", 4) + pfad("M60 40V86H14Z", "#E8C85A") + kreis(0, -52, 9, ROT) + kreis(-3, -55, 3, "#fff") + pfad("M-14 -18H14V14H-14ZM-10 24H10V42H-10Z", "#FFE98F") + pfad("M-9 -30H9L6 18H-6ZM-9 28H9V46H-9Z", ROT), 652, 150, 1, 9)
    # Koffer
    k = "M210 226H746L730 392H226Z"
    o += pfad("M746 226L782 214L764 376L730 392Z", "#8F2A1E") + pfad("M210 226L246 214H782L746 226Z", "#7A2219") + pfad(k, ROT) + in_form(pfad(k, "#000"), pfad("M560 210C620 280 580 340 610 400H800V210Z", ROT_D)) + rect(204, 220, 548, 26, ROT_H, 6) + rect(560, 220, 192, 26, "#DD6A55", 6)
    o += "".join(rect(a, 236, 50, 46, METALL, 6) + rect(a+30, 236, 20, 46, METALL_D, 6) + rect(a+12, 262, 26, 8, NACHT, 3) for a in (280, 626)) + pfad("M410 250C410 306 546 306 546 250H524C524 280 432 280 432 250Z", NACHT)
    # Maßband (Verlängern)
    o += pfad("M812 420C860 428 900 436 960 432V460C900 464 850 458 806 448Z", GELB) + "".join(linie(f"M{a} {b}v{c}", BRAUN_D, 3) for a, b, c in ((846, 429, 12), (866, 432, 18), (886, 434, 12), (906, 435, 12), (926, 435, 18), (946, 435, 12))) + schatten(790, 456, 64, 9) + rect(736, 356, 104, 100, GRUEN, 22) + in_form(rect(736, 356, 104, 100, "#000", 22), rect(796, 350, 60, 120, GRUEN_D)) + kreis(788, 406, 30, CREME) + kreis(788, 406, 12, NACHT)
    # Klötze: Hun d oder t?
    o += "".join(schatten(x+8, 502, 58, 8) for x in (300, 412, 524)) + klotz("H", 300, 500) + klotz("u", 412, 500, cf=NACHT) + klotz("n", 524, 500, cf=NACHT)
    o += "".join(schatten(x+8, y+2, 58, 8) for x, y in ((654, 510),)) + klotz("d", 654, 508, w=7, cf=GRUEN_D) + schatten(156, 512, 60, 8) + klotz("t", 148, 508, w=-9, cf=GRUEN_D)
    return o + g(maus(0, 0, 1, False), 56, 384, .5)

@bild("grossschreibung", (215, -150, 690, 730))
def gross():
    o = himmel("#7FC4F0", "#C7E8F4", "#FFF1CF") + sonne(130, 96, 50) + wolke(560, 70, .9) + wolke(860, 130, .7) + wolke(760, 10, .6) + wolke(300, 30, .5) + kreis(380, 330, 220, "#FFF6DC", 'opacity=".6"')
    o += huegel(380, "#B4DDA0", 34, 1, 720) + "".join(laubbaum(a, b, c) for a, b, c in ((60, 396, .7), (130, 404, .9), (900, 372, .7))) + "".join(tanne(a, b, c) for a, b, c in ((820, 372, .6), (770, 376, .45)))
    o += huegel(446, "#7CC36C", 14, 2, 720) + pfad("M330 452C360 480 520 500 640 740H400C420 560 330 500 270 452Z", "#F2D9A0")
    # H als Haus
    o += pfad("M540 456L700 484H300L220 456Z", "#1B2440", 'opacity=".16"')
    h, s, dd = ROT, ROT_D, "#8F2A1E"
    o += pfad("M322 130L352 112V450L322 456ZM532 130L562 112V450L532 456Z", dd) + rect(322, 262, 116, 84, h) + pfad("M322 262L352 246H438V262Z", ROT_H) + rect(322, 330, 116, 16, s)
    for x in (222, 432): o += rect(x, 130, 100, 326, h) + rect(x+66, 130, 34, 326, s) + pfad(f"M{x-6} 122L{x+26} 102H{x+138}L{x+106} 122Z", "#FFFDF6") + pfad(f"M{x+106} 122L{x+138} 102V120L{x+106} 140Z", "#D9B27C") + rect(x-6, 122, 112, 18, CREME, 3)
    o += rect(262, 86, 40, 26, HOLZ, 4) + rect(284, 86, 18, 26, HOLZ_D, 4) + laubbaum(282, 90, .38) + rect(476, 62, 26, 50, BRAUN) + rect(490, 62, 12, 50, BRAUN_D) + "".join(kreis(a, b, c, "#fff", 'opacity=".8"') for a, b, c in ((490, 48, 9), (502, 30, 12), (520, 8, 16)))
    def fen(x, y, b=44, hh=50): return rect(x-5, y-5, b+10, hh+10, "#FFFDF6", 5) + rect(x, y, b, hh, "#8FC8EE", 3) + pfad(f"M{x} {y+hh}V{y}H{x+b*.7}Z", "#BCE1F7") + rect(x+b/2-2.5, y, 5, hh, "#FFFDF6") + rect(x-9, y+hh+3, b+18, 11, BRAUN, 3) + "".join(kreis(x+4+i*b/4, y+hh+1, 7, c) for i, c in enumerate((ROT, GELB, ROT, GELB, ROT)))
    o += fen(250, 168) + fen(460, 168) + fen(460, 268) + fen(250, 268) + fen(460, 368) + pfad("M246 456V396A28 28 0 0 1 302 396V456Z", GRUEN) + pfad("M274 368A28 28 0 0 1 302 396V456H274Z", GRUEN_D) + kreis(292, 414, 4, GELB) + rect(238, 450, 72, 10, dd, 3) + rect(322, 254, 116, 9, HOLZ, 3) + "".join(rect(x, 226, 6, 34, HOLZ) for x in (334, 358, 382, 406, 426)) + rect(322, 222, 116, 8, HOLZ_D, 3)
    o += ell(380, 306, 21, 24, "#8FC8EE") + rect(377.5, 282, 5, 48, "#FFFDF6")
    # kleine Buchstaben spazieren heran
    def klein(c, x, y, f, d, br, w, ax, ay):
        q = linie(f"M{-br*.22} -20L{-br*.3} 24h-14M{br*.2} -20L{br*.34} 20h-12" if w < 0 else f"M{-br*.24} -20L{-br*.16} 24h-13M{br*.22} -20L{br*.2} 24h-13", NACHT_D, 9)
        return g(schatten(0, 26, br*.62, 8) + q + g(wort(c, 7, 0, 210, d) + wort(c, 0, 0, 210, f) + "".join(kreis(ax+e, ay, 12, "#FFFDF6") + kreis(ax+e-3, ay+1, 6, NACHT) for e in (-14, 14)), w=w), x, y)
    o += klein("a", 630, 452, BLAU, BLAU_D, 108, -4, -4, -122) + klein("u", 746, 460, ORANGE, ORANGE_D, 108, 3, 0, -34) + klein("s", 850, 456, LILA, LILA_D, 92, -4, 2, -122)
    return o + "".join(blume(a, b, c, .7, f, m) for a, b, c, f, m in ((60, 530, 70, ROT, GELB), (110, 542, 60, "#FFFDF6", GELB), (200, 536, 66, LILA_H, GELB), (720, 548, 60, "#FFFDF6", GELB), (900, 540, 74, ROT, GELB))) + gras(150, 540) + gras(820, 542, .9)

@bild("doppelkonsonant-dehnung", (105, 0, 540, 540))
def doppelk():
    o = rect(0, 0, B, H, "#3E5C9E") + "".join(rect(x, 0, 38, H, "#4566AB") for x in range(0, 960, 76)) + rect(0, 448, B, 100, "#8A5A6B") + rect(0, 440, B, 12, "#D9C8E6")
    # Fenster mit Nacht, die Biene zieht eine lange Schleife
    o += rect(670, 36, 250, 262, "#FFF3DC", 10) + in_form(rect(686, 52, 218, 230, "#000"), rect(686, 52, 218, 230, NACHT) + schein(850, 110, 90, "#FFE8B5", .6) + kreis(850, 108, 34, "#FFE8B5") + "".join(kreis(a, b, 3, "#FFF3C4") for a, b in ((716, 86), (760, 130), (800, 76), (880, 190), (720, 176))) + pfad("M680 290V240C740 210 800 250 910 226V290Z", "#2F6F66")) + rect(790, 52, 9, 230, "#FFF3DC") + rect(656, 292, 278, 18, SAND, 5)
    # Bett
    o += ell(370, 500, 350, 22, "#2A2350", 0, 'opacity=".4"') + rect(66, 120, 612, 360, HOLZ_D, 40) + rect(66, 120, 612, 22, HOLZ, 11) + rect(98, 156, 548, 200, HOLZ, 22) + "".join(kreis(x, 116, 24, GELB) + pfad(f"M{x} 92A24 24 0 0 1 {x} 140Z", GELB_D) for x in (86, 658))
    o += "".join(rect(x, 226, 244, 130, "#FFFDF6", 44) + in_form(rect(x, 226, 244, 130, "#000", 44), ell(x+190, 330, 130, 80, "#DDE3F0")) for x in (116, 384))
    # die Zwillinge tt
    def tt(x, f, d, hf, w): 
        q = g(wort("t", 9, 0, 430, d) + wort("t", 0, 0, 430, f) + "".join(linie(f"M{a-15} -168Q{a} -154 {a+15} -168", "#5A2D2A", 6) for a in (-34, 18)) + ell(-50, -142, 13, 8, "#fff", 0, 'opacity=".35"') + ell(34, -142, 13, 8, "#fff", 0, 'opacity=".35"') + linie("M-22 -138Q-8 -124 8 -138", "#5A2D2A", 5) + pfad("M-58 -282C-54 -346 0 -360 34 -372C60 -370 44 -300 28 -272Z", hf) + pfad("M8 -364L34 -372C60 -370 44 -300 28 -272L4 -276C20 -300 24 -340 8 -364Z", "#1B2440", 'opacity=".14"') + rect(-64, -290, 100, 24, "#FFFDF6", 12) + kreis(42, -374, 15, "#FFFDF6"), 0, 0, 1, w); return g(q, x, 436)
    o += tt(248, ROT, ROT_D, TUERKIS, -5) + tt(498, GELB, GELB_D, LILA, 6)
    # Decke mit Flicken, Fußteil
    de = "M88 372C130 336 190 356 250 350C330 340 410 358 480 346C560 338 620 346 656 374V500H88Z"
    fl = "".join(rect(88+i*95, 330+j*62, 95, 62, ("#F4A7B4", "#8FD3AE", "#FFE3A3", "#A3C4FB", "#F58A72")[(i*2+j) % 5]) + kreis(135+i*95, 361+j*62, 9, "#FFFDF6", 'opacity=".7"') for i in range(6) for j in range(3))
    o += in_form(pfad(de, "#000"), fl + pfad("M470 330C560 400 520 460 560 510H700V330Z", "#1B2440", 'opacity=".13"')) + pfad("M88 372C130 336 190 356 250 350C330 340 410 358 480 346C560 338 620 346 656 374V396C610 372 560 364 480 372C410 382 330 366 250 376C190 382 130 362 88 398Z", "#FFFDF6")
    o += rect(58, 462, 628, 40, HOLZ, 12) + rect(58, 484, 628, 18, HOLZ_D, 9) + rect(70, 498, 30, 22, BRAUN_D, 4) + rect(644, 498, 30, 22, BRAUN_D, 4)
    # Biene mit ie und langer Spur
    o += linie("M700 420C780 450 900 420 890 370C880 330 800 340 820 390C836 430 930 420 956 380", "#FFF3C4", 5, 'stroke-dasharray="1 15"')
    o += g(ell(-14, -34, 17, 34, "#EAF6FF", -24, 'opacity=".9"') + ell(12, -34, 15, 30, "#CFE6F5", 14, 'opacity=".9"') + ell(0, 0, 44, 30, GELB) + in_form(ell(0, 0, 44, 30, "#000"), rect(-24, -40, 13, 80, "#3A2A2E") + rect(4, -40, 13, 80, "#3A2A2E") + ell(6, 30, 50, 18, "#1B2440", 0, 'opacity=".18"')) + kreis(-42, -4, 20, "#3A2A2E") + kreis(-48, -8, 6, "#fff") + kreis(-50, -8, 3, NACHT) + linie("M-50 -20Q-58 -34 -68 -34M-40 -23Q-42 -38 -50 -42", "#3A2A2E", 4), 700, 390, .95, 8)
    return o + g(wort("ie", 5, 6, 130, "#8F4A16") + wort("ie", 0, 0, 130, GELB), 846, 524) + g(maus(0, 0, 1, False), 40, 524, .4)

@bild("satzzeichen", (125, -100, 660, 700))
def satzz():
    o = himmel("#7ED0CC", "#C5EBDD") + kreis(480, 250, 240, "#E3F6E4") + wolke(80, 90, .7) + wolke(890, 80, .8) + huegel(410, "#7CC98F", 26, 1, 640) + busch(60, 420, .9, "#58B589", "#3F9A74") + busch(900, 420, 1, "#58B589", "#3F9A74") + huegel(466, "#54AF7A", 12, 2.2, 640)
    # Redezeichen in der Sprechblase
    o += pfad("M462 24H562C588 24 606 42 606 66V112C606 136 588 152 562 152H548L574 190L508 152H462C436 152 418 136 418 112V66C418 42 436 24 462 24Z", "#FFFDF6")
    an = lambda x, y, f, w: g("".join(pfad(f"M{a} 0C{a-16} -2 {a-18} -26 {a} -28C{a+20} -28 {a+20} 4 {a-8} 24C{a-2} 14 {a+2} 6 {a} 0Z", f) for a in (0, 36)), x, y, 1.05, w)
    o += an(456, 126, ROT, 0) + an(568, 52, ROT, 180)
    arm_ = lambda d, f: linie(d, f, 15)
    # Fragezeichen
    o += schatten(270, 500, 74, 11) + arm_("M306 300C350 300 356 340 330 356", LILA_D)
    fr = "M166 176C166 40 376 40 376 176C376 256 278 252 278 352"
    o += linie("M176 182C176 50 386 50 386 182C386 262 288 258 288 358", LILA_D, 70) + linie(fr, "#8E6CC8", 70) + linie("M160 158C168 104 206 84 240 80", LILA_H, 11) + arm_("M250 300C196 306 176 280 178 246", "#8E6CC8") + kreis(178, 242, 13, "#8E6CC8")
    o += kreis(284, 450, 45, LILA_D) + kreis(278, 446, 45, "#8E6CC8") + ell(262, 428, 14, 9, LILA_H, -35)
    o += "".join(kreis(a, 104, 19, "#FFFDF6") + kreis(a+4, 100, 9, NACHT) + kreis(a+1, 97, 3, "#fff") for a in (252, 296)) + linie("M234 74Q250 64 266 74M284 64Q300 54 316 68", LILA_D, 6) + ell(286, 140, 9, 10, "#4A2A5E")
    # Ausrufezeichen
    o += schatten(690, 500, 74, 11)
    au = "M618 96C616 60 640 42 676 42C712 42 736 60 734 96L712 336C710 366 642 366 640 336Z"
    o += pfad(au, ROT_D, 'transform="translate(11 6)"') + pfad(au, ROT) + in_form(pfad(au, "#000"), pfad("M700 30C700 140 684 260 690 370H750V30Z", ROT_D, 'opacity=".55"')) + pfad("M636 100C634 76 648 62 664 60", "none", f'stroke="{ROT_H}" stroke-width="11" stroke-linecap="round"')
    o += arm_("M640 232C600 220 588 190 592 156", ROT) + kreis(592, 152, 13, ROT) + arm_("M722 232C762 220 776 190 774 156", ROT_D) + kreis(774, 152, 13, ROT_D) + kreis(682, 450, 45, ROT_D) + kreis(676, 446, 45, ROT) + ell(660, 428, 14, 9, ROT_H, -35)
    o += "".join(kreis(a, 122, 19, "#FFFDF6") + kreis(a-4, 122, 9, NACHT) + kreis(a-7, 119, 3, "#fff") for a in (654, 698)) + linie("M634 92L664 98M718 92L690 98", "#7A2A2E", 7) + pfad("M646 164H708C704 206 650 206 646 164Z", "#7A2A2E") + pfad("M652 164H702V174H652Z", "#FFFDF6") + ell(677, 190, 15, 7, ROT_H)
    # Komma hüpft, Punkt rollt
    o += schatten(480, 500, 40, 7) + pfad("M484 382C442 378 436 326 480 322C530 320 534 400 456 446C476 420 486 402 484 382Z", ORANGE_D) + pfad("M478 380C438 376 432 324 476 320C526 318 530 398 452 444C472 418 482 400 478 380Z", GELB) + "".join(kreis(a, 346, 8.5, "#FFFDF6") + kreis(a+1, 347, 4.5, NACHT) for a in (468, 490)) + linie("M470 364Q478 372 488 364", "#7A4A1E", 4) + linie("M428 404Q440 396 448 384M520 420Q512 410 510 398", "#FFFDF6", 5)
    o += schatten(866, 508, 34, 6) + kreis(866, 474, 32, NACHT) + ell(854, 460, 10, 6, "#5C74B8", -35) + linie("M910 470H944M908 490H930M914 450H932", "#E3F6E4", 6)
    return o + gras(120, 536, 1.1) + gras(560, 538, .8) + gras(760, 540, 1) + blume(60, 540, 70, .8, "#FFFDF6", GELB) + blume(400, 544, 50, .7, "#FFFDF6", GELB) + blume(930, 544, 50, .7, ROT_H, GELB)

@bild("s-laute", (240, 0, 540, 540))
def slaute():
    o = himmel("#B59AD6", "#F7B9B4", "#FFE2B0") + schein(700, 200, 260, "#FFF3D0", .7) + kreis(700, 190, 74, "#FFF0C4") + wolke(150, 96, .8, "#FFE9E4", .8) + wolke(880, 80, .6, "#FFE9E4", .7)
    o += pfad("M0 380V300H90L110 270H210L236 320L300 330V380ZM960 380V280L890 270L860 230H770L744 310L690 330V380Z", "#D9836E") + pfad("M160 270H210L236 320L300 330V380H190ZM820 230H860L890 270L960 280V380H850Z", "#C46D60")
    o += pfad("M0 372C200 340 380 372 560 362C740 352 840 340 960 366V540H0Z", "#F3C77C") + pfad("M0 450C260 410 500 460 700 440C820 430 900 430 960 440V540H0Z", "#EBB45F")
    def kaktus(x, y, s): 
        c = lambda d, w: linie(d, "#3FA36C", w)
        return g(schatten(6, 0, 40, 6) + c("M0 -4V-150", 36) + c("M-4 -60H-44V-104M4 -44H46V-96", 24) + linie("M9 -4V-150M52 -46V-96", GRUEN_D, 10) + linie("M-8 -20V-140", GRUEN_H, 3, 'stroke-dasharray="3 14"') + "".join(kreis(a, -170, 7, "#F4A7B4") for a in (-6, 6)) + kreis(0, -176, 7, ROT_H), x, y, s)
    o += kaktus(70, 420, 1.05) + kaktus(700, 398, .55)
    o += stein(168, 470, 200, 150, wort("ss", -2, -34, 128, "#6E6786") + wort("ss", -5, -38, 128, "#FFFDF6")) + stein(838, 482, 190, 180, wort("ß", 0, -40, 168, "#6E6786") + wort("ß", -4, -44, 168, "#FFFDF6"))
    # Schlange als S
    p = [(602, 150), (560, 92), (470, 74), (390, 112), (388, 188), (456, 240), (540, 280), (584, 350), (544, 430), (440, 462), (340, 440), (296, 400), (262, 418), (236, 484)]
    w = [54, 62, 66, 68, 70, 72, 72, 70, 66, 58, 44, 30, 18, 0]; f, d, h = "#4FB06A", "#2E7F58", "#A9DE74"
    o += schatten(450, 496, 190, 17) + band([(x+10, y+8) for x, y in p], w, d) + band(p, w, f)
    q = band(p, w, "#000")
    mu = "".join(g(pfad("M0 -24L20 0L0 24L-20 0Z", GELB) + pfad("M0 -12L10 0L0 12L-10 0Z", ORANGE), x, y, 1, a) for x, y, a in ((506, 76, 10), (430, 88, -20), (384, 148, 0), (420, 216, 40), (496, 260, 25), (566, 312, 55), (576, 390, -60), (502, 450, -15), (410, 458, 8)))
    o += in_form(q, band([(x-14, y-12) for x, y in p], [v*.34 for v in w], h, 'opacity=".55"') + mu)
    o += linie("M640 206C652 228 646 244 660 258M660 258L652 276M660 258L676 270", ROT, 7)
    kf = "M572 120C590 96 634 104 652 144C668 180 672 212 648 220C620 228 580 210 566 176C560 156 562 134 572 120Z"
    o += pfad(kf, d, 'transform="translate(8 6)"') + pfad(kf, f) + in_form(pfad(kf, "#000"), pfad("M660 130C640 160 620 190 640 240H700V130Z", d, 'opacity=".5"')) + "".join(ell(a, b, 14, 16, "#FFFDF6") + ell(a+2, b+3, 6, 9, NACHT) + kreis(a, b-1, 2.6, "#fff") for a, b in ((594, 142), (632, 132))) + linie("M596 200Q624 210 646 196", "#1F5F45", 5) + kreis(632, 180, 3, "#1F5F45") + kreis(646, 176, 3, "#1F5F45")
    return o + gras(300, 530, .8, "#C98F3C") + gras(660, 520, 1, "#C98F3C") + gras(120, 534, .9, "#C98F3C") + koerner(("#D99A45", "#FBE0A8"), 22, 20, 940, 486, 534, 6, (3, 7))

def silbe(x, y, t, f, s=1): return stein(x, y, 200, 104, wort(t, 3, -26, 112, "#5D5674") + wort(t, 0, -30, 112, f), s)

@bild("lesen-lernen", (120, -125, 708, 745))
def lesenlernen():
    o = himmel("#9ADCF0", "#DDF3EE", "#FFF0D0") + sonne(820, 84, 44) + wolke(150, 80, .85) + wolke(640, 60, .6) + huegel(300, "#BCE3A4", 30, 1, 640)
    o += "".join(laubbaum(a, b, c) for a, b, c in ((60, 316, .9), (150, 306, .65), (912, 320, 1), (820, 310, .6))) + pfad("M-10 316C260 300 700 300 970 320V660H-10Z", "#7CC36C")
    # Bach
    d, v = verlauf([(0, "#8ED6E8", 1), (1, "#3E9CC4", 1)]); o += d + pfad("M-10 358C260 338 700 338 970 362V660H-10Z", "#5FA654") + pfad("M-10 368C260 348 700 348 970 372V660H-10Z", v)
    o += "".join(linie(f"M{a} {b}q{c*.25} -9 {c*.5} 0t{c*.5} 0", "#D9F3F8", 5, 'opacity=".8"') for a, b, c in ((40, 398, 90), (330, 384, 70), (590, 394, 100), (850, 404, 80), (60, 516, 80), (300, 522, 90), (760, 520, 100), (560, 508, 60)))
    o += "".join(ell(x, 492, 122, 16, "#E8F8FB", 0, 'opacity=".75"') for x in (232, 474, 716)) + silbe(232, 490, "Ba", "#FFFDF6") + silbe(716, 490, "ne", "#FFFDF6")
    # Kind balanciert
    o += silbe(474, 490, "na", GELB_H) + schatten(470, 392, 66, 8)
    o += mensch(470, 226, 1, 1, "schwarz", "bob", (ROT, ROT_D), ((-104, -76, -152, -98), (104, -62, 154, -72)), "lacht", .6, (BLAU, BLAU_D), neig=5)
    o += g(pfad("M-6 0C-30 -20 -34 -54 -18 -78L-8 -76C-14 -50 0 -28 22 -20C16 -2 4 4 -6 0Z", GELB) + pfad("M-6 0C-22 -14 -30 -34 -28 -54C-20 -30 -2 -14 20 -12C14 0 4 4 -6 0Z", GELB_D) + rect(-20, -86, 12, 12, BRAUN_D, 3, 'transform="rotate(12 -14 -80)"'), 630, 160, .95, 40)
    # Ente mit Küken
    o += g(ell(4, 8, 58, 9, "#2C7FA6", 0, 'opacity=".4"') + pfad("M-50 -18C-40 4 -20 8 10 8C40 8 58 -8 54 -34C44 -22 30 -22 14 -26C-10 -34 -34 -30 -50 -18Z", "#FFFDF6") + pfad("M-6 -16C10 -28 34 -22 40 -18C34 0 6 2 -6 -16Z", "#DDE3F0") + kreis(-34, -42, 20, "#FFFDF6") + pfad("M-46 -30H-20L-16 -10H-48Z", "#FFFDF6") + pfad("M-52 -44L-74 -36L-52 -32Z", ORANGE) + kreis(-40, -46, 3.4, NACHT), 604, 378, .55) + "".join(g(ell(0, 0, 17, 11, GELB) + kreis(-12, -13, 10, GELB) + pfad("M-20 -14L-30 -10L-20 -8Z", ORANGE) + kreis(-15, -15, 2, NACHT), x, y, .9) for x, y in ((650, 380), (676, 374)))
    for x, h, n in ((30, 170, 8), (66, 220, -6), (928, 200, -10)): o += linie(f"M{x} 660Q{x} {540-h*.6} {x+n} {540-h}", "#2C7A5E", 8) + rect(x+n-9, 540-h-46, 18, 52, BRAUN, 9) + rect(x+n+1, 540-h-46, 8, 52, BRAUN_D, 5)
    return o + "".join(blatt(x, 550, l, 10, w, "#3A9468", "#24745A") for x, l, w in ((10, 160, -78), (50, 200, -100), (90, 120, -66), (944, 200, -98), (900, 130, -112)))

@bild("vorlesen", (210, 0, 540, 540))
def vorlesen():
    o = rect(0, 0, B, H, "#3B2B63") + "".join(kreis(40+i*80+(j%2)*40, 30+j*64, 6, "#4A3878") for i in range(12) for j in range(6)) + rect(0, 420, B, 130, "#5E3F6E") + rect(0, 412, B, 10, "#7C5E9E")
    # Lampe und Lichtkegel
    d, v = verlauf([(0, "#FFE9A8", .75), (1, "#FFE9A8", .12)])
    o += d + pfad("M420 96L210 540H760L550 96Z", v) + schein(480, 110, 260, "#FFDF94", .6) + linie("M480 0V34", CREME, 6) + pfad("M444 34H516L566 104H394Z", ROT) + pfad("M490 34H516L566 104H500Z", ROT_D) + ell(480, 104, 86, 13, "#FFF6D0")
    o += ell(480, 494, 390, 46, "#8A4F78") + ell(480, 490, 330, 36, "#A5638C") + ell(480, 488, 250, 26, "#F2C9A0", 0, 'opacity=".5"')
    # Sitzsack, Kind mit Buch
    si = "M336 470C296 380 340 262 420 240H548C622 262 668 380 626 470C560 500 400 500 336 470Z"
    o += pfad(si, TUERKIS) + in_form(pfad(si, "#000"), pfad("M540 230C600 320 590 420 560 510H700V230Z", TUERKIS_D)) 
    o += mensch(480, 352, 1.02, 0, "rot", "locken", (GELB, GELB_D), ((-92, -10, -92, 36), (92, -10, 92, 36)), "offen", 0, brille=NACHT)
    o += linie("M440 418Q350 436 418 468L500 470", BLAU, 42) + linie("M520 418Q612 436 544 468L462 470", BLAU_D, 42) + ell(412, 478, 26, 14, CREME) + ell(550, 478, 26, 14, SAND)
    o += buch(480, 418, .66, ROT, ROT_D) + kreis(366, 388, 14, HAUT[0][0]) + kreis(594, 388, 14, HAUT[0][1])
    # aus dem Buch steigen Sternchen
    st = lambda x, y, r, f, w=0: g(pfad("M0 -16L5 -5L17 -4L8 4L11 16L0 9L-11 16L-8 4L-17 -4L-5 -5Z", f), x, y, r, w)
    o += st(318, 214, .9, GELB, 12) + st(642, 190, 1.1, GELB, -10) + st(676, 262, .6, GELB_H) + st(290, 280, .6, GELB_H, 20) + g(pfad("M4 -20A22 22 0 1 0 22 10A18 18 0 0 1 4 -20Z", GELB_H), 342, 150, .8)
    # Kuscheltiere: Elefant, Hase, Bär, Fuchs
    aug = lambda q: kreis(-13+q, -92, 5, NACHT) + kreis(13+q, -92, 5, NACHT) + kreis(-14+q, -94, 1.7, "#fff") + kreis(12+q, -94, 1.7, "#fff")
    def tier(x, y, s, f, d, h, ohren, gesicht, q):
        b = schatten(4, 0, 66, 9) + ohren + ell(0, -34, 44, 40, f) + in_form(ell(0, -34, 44, 40, "#000"), rect(16, -90, 60, 110, d)) + ell(q*.5, -30, 25, 27, h) + ell(-40, -44, 12, 24, f, 28) + ell(40, -44, 12, 24, d, -28)
        kp = ell(0, -92, 46, 41, f); b += kp + in_form(kp, pfad("M22 -140C36 -100 28 -70 16 -50H60V-140Z", d)) + gesicht + aug(q)
        return g(b + ell(-28, -4, 20, 14, f) + ell(28, -4, 20, 14, d) + ell(-28, -4, 10, 7, h) + ell(28, -4, 10, 7, h), x, y, s)
    nase = lambda q, c="#3A2A2E": ell(q, -80, 8, 6, c) + linie(f"M{q} -76V-70M{q-8} -68Q{q-4} -63 {q} -69Q{q+4} -63 {q+8} -68", "#3A2A2E", 3.5)
    o += tier(268, 476, .96, "#8FA6D6", "#6C84BC", "#C9D6EE", ell(-52, -96, 33, 38, "#7E96CA") + ell(-52, -94, 20, 25, "#F4B8C0") + ell(52, -96, 33, 38, "#6C84BC") + ell(52, -94, 20, 25, "#E39AA6"), band([(8, -88), (12, -64), (18, -44), (34, -40)], [24, 20, 15, 12], "#A5B9E2"), 8)
    o += tier(700, 474, .96, "#F4E2C8", "#DDC3A0", "#FFFDF6", ell(-20, -160, 14, 44, "#F4E2C8", -6) + ell(-20, -156, 7, 32, "#F4A7B4", -6) + ell(20, -160, 14, 44, "#DDC3A0", 8) + ell(20, -156, 7, 32, "#E08C9C", 8), nase(-7, "#E8798A"), -7)
    o += tier(128, 512, 1.12, "#A5673F", "#85502E", "#EBC79A", kreis(-36, -126, 19, "#A5673F") + kreis(-36, -126, 10, "#EBC79A") + kreis(36, -126, 19, "#85502E") + kreis(36, -126, 10, "#D9AE7C"), ell(9, -77, 21, 17, "#EBC79A") + nase(10), 10)
    o += tier(842, 510, 1.1, "#7CC36C", "#55A052", "#EAF2B0", "".join(pfad(f"M{a} {b}l{c} -26l16 20Z", ORANGE) for a, b, c in ((-30, -124, 4), (-8, -130, 8), (16, -128, 12))), ell(-9, -75, 26, 16, "#A5DE8E") + kreis(-17, -80, 3, "#2F6F40") + kreis(-1, -80, 3, "#2F6F40") + linie("M-22 -68Q-9 -60 4 -68", "#2F6F40", 4), -9)
    return o

@bild("lesestrategien", (205, 0, 540, 540))
def lesestrat():
    o = rect(0, 0, B, H, "#24745A") + kreis(560, 200, 330, "#2F8767") + schein(560, 190, 320, "#D9F2B8", .5)
    o += buecher(0, 250, ((50, 170, "#1D5B4B", "#174A3D"), (64, 210, "#2F8767", "#266F55"), (46, 150, "#1D5B4B", "#174A3D"), (58, 190, "#2F8767", "#266F55"))) + buecher(740, 250, ((58, 190, "#2F8767", "#266F55"), (46, 150, "#1D5B4B", "#174A3D"), (64, 214, "#2F8767", "#266F55"), (52, 170, "#1D5B4B", "#174A3D"))) + rect(0, 250, B, 12, "#174A3D")
    # riesiges Buch, perspektivisch
    o += pfad("M150 262L480 282L810 262L960 520V560H0V520Z", "#0F3B30", 'opacity=".4"') + pfad("M140 246L480 268L820 246L978 560H-18Z", ROT_D) + pfad("M480 264C400 236 260 230 158 244L0 540H480Z", "#FFFDF6") + pfad("M480 264C560 236 700 230 802 244L960 540H480Z", "#F6ECD8") + pfad("M480 264C466 260 452 256 440 252L420 540H480Z", "#E9DCC2")
    ze = [(286, 7), (318, 8), (354, 10), (394, 12), (440, 14), (492, 16)]
    for i, (y, w) in enumerate(ze):
        k = (y-244)/296; l0, l1 = 158-158*k+34, 480-50-18*k; r0, r1 = 480+34+8*k, 802+158*k-34
        o += linie(f"M{r_(l0)} {y}Q{r_((l0+l1)/2)} {y-10} {r_(l1 if i != 3 else l0+190)} {y+6}", "#C9BCA0", w) + linie(f"M{r_(r0)} {y+6}Q{r_((r0+r1)/2)} {y-10} {r_(r1 if i != 5 else r0+230)} {y}", "#CDBE9F", w)
    o += linie("M150 372Q212 362 272 364", GELB, 24, 'opacity=".75"')
    # Fußspuren quer durch die Zeilen
    sp = lambda x, y, w, s, li: g(ell(0, -10, 9, 13, NACHT) + ell(0, 13, 6.5, 7, NACHT), x+li*9, y, s, w)
    for i, (x, y, w, s) in enumerate(((66, 510, 50, 1.25), (122, 470, 48, 1.18), (180, 444, 58, 1.1), (238, 420, 60, 1.04), (292, 388, 48, 1), (336, 350, 40, .92), (384, 326, 62, .86), (440, 322, 88, .84), (494, 334, 105, .86))): o += sp(x, y+(8 if i % 2 else -8), w, s, 0)
    # Detektivin
    o += schatten(592, 432, 96, 13)
    mantel = ("#D9A35C", "#BC8440")
    o += mensch(592, 264, 1, 4, "schwarz", "zoepfe", mantel, ((-84, -20, -112, 26), (88, -14, 54, -26)), "lacht", -.9, (NACHT, NACHT_D), neig=-6)
    o += pfad("M536 262H648L664 344H520Z", mantel[0]) + pfad("M604 262H648L664 344H606Z", mantel[1]) + rect(535, 254, 114, 15, BRAUN, 4) + rect(584, 251, 20, 21, GELB, 4) + "".join(kreis(578, y, 5, BRAUN_D) for y in (206, 230, 292, 316)) + pfad("M558 172L592 200L626 172L638 190L592 222L546 190Z", mantel[1]) + kreis(646, 238, 14, HAUT[4][1])
    mu = "M-60 -22C-62 -88 62 -88 60 -22Z"
    o += g(pfad(mu, "#C98A4A") + in_form(pfad(mu, "#000"), "".join(linie(f"M{a} -90V0", "#A86B30", 5) for a in range(-50, 60, 20)) + "".join(linie(f"M-70 {b}H70", "#E3B274", 4) for b in (-66, -46)) + pfad("M16 -100C50 -70 50 -30 48 0H80V-100Z", "#1B2440", 'opacity=".16"')) + pfad("M-58 -26C-86 -20 -92 -8 -90 0C-66 -10 -40 -14 -16 -14L-10 -26Z", "#A86B30") + pfad("M58 -26C76 -20 82 -10 80 -2C64 -12 50 -16 36 -18Z", "#8A5527") + ell(0, -76, 17, 7, "#A86B30"), 584, 120, 1, -6)
    # Lupe mit Fund
    lx, ly = 398, 354
    o += g(rect(70, -12, 110, 24, BRAUN, 11) + rect(70, 0, 110, 12, BRAUN_D, 6), lx, ly, 1, -28) + kreis(480, 292, 16, HAUT[4][0])
    o += in_form(kreis(lx, ly, 74, "#000"), rect(lx-80, ly-80, 160, 160, "#FFFDF6") + linie(f"M{lx-90} {ly-46}H{lx+90}M{lx-90} {ly+50}H{lx+90}", "#C9BCA0", 18) + rect(lx-80, ly-26, 160, 54, "#FFE08A") + g(ell(0, -16, 15, 21, NACHT) + ell(0, 21, 11, 12, NACHT), lx-22, ly, 1.05, 62) + g(ell(0, -16, 15, 21, NACHT) + ell(0, 21, 11, 12, NACHT), lx+34, ly+6, 1.05, 70) + pfad(f"M{lx-80} {ly-10}L{lx+10} {ly-80}H{lx+40}L{lx-80} {ly+30}Z", "#fff", 'opacity=".55"'))
    o += f'<circle cx="{lx}" cy="{ly}" r="75" fill="none" stroke="{METALL}" stroke-width="12"/>' + linie(f"M{lx+53} {ly-53}A75 75 0 0 1 {lx-53} {ly+53}", METALL_D, 12)
    # Lesezeichen und Fragezettel
    o += g(rect(4, 6, 84, 84, "#1B2440", 3, 'opacity=".18"') + rect(0, 0, 84, 84, BLAU_H, 3) + wort("?", 42, 68, 78, NACHT), 772, 404, 1, 8)
    return o + g(rect(4, 6, 84, 84, "#1B2440", 3, 'opacity=".18"') + rect(0, 0, 84, 84, GELB, 3) + wort("!", 42, 68, 78, ROT_D), 690, 462, .8, -7)

@bild("literarisches-lernen", (210, 0, 540, 540))
def litlernen():
    o = himmel("#1C2A5E", "#3A3F86", "#6E5AA8") + sterne(34, 300, 12)
    o += pfad("M0 380C160 330 320 350 480 356C660 360 800 330 960 372V540H0Z", "#2B2F6B") + "".join(tanne(a, b, c, "#262A62", "#1F2354") for a, b, c in ((50, 392, 1.1), (130, 384, .8), (840, 384, .9), (916, 394, 1.2), (770, 376, .55), (200, 376, .5)))
    o += pfad("M0 446C240 410 700 410 960 446V540H0Z", "#232658")
    # Lichtweg
    d, v = verlauf([(0, "#FFE9A8", .95), (1, "#FFB65C", .25)]); o += schein(480, 260, 400, "#FFD98A", .6) + d + pfad("M396 440H564L760 550H200Z", v)
    # offenes Buch als Tor: linke und rechte Buchhälfte
    o += ell(480, 454, 330, 18, "#12163E", 0, 'opacity=".6"')
    o += pfad("M480 40L176 84V470L480 440Z", ROT) + pfad("M480 40L784 84V470L480 440Z", ROT_D) + pfad("M480 54C400 40 280 66 194 96V452C280 436 400 424 480 434Z", "#FFF6E0") + pfad("M480 54C560 40 680 66 766 96V452C680 436 560 424 480 434Z", "#F0DDBB")
    o += "".join(linie(f"M218 {130+q*34}Q282 {116+q*36} 344 {106+q*38}", "#D9C29A", 8) + linie(f"M742 {130+q*34}Q678 {116+q*36} 616 {106+q*38}", "#CDB184", 8) for q in range(9))
    # Türbogen mit der Welt dahinter
    tor = "M372 440V206C372 130 420 92 480 92C540 92 588 130 588 206V440Z"
    o += pfad("M358 442V206C358 120 412 76 480 76C548 76 602 120 602 206V442Z", GELB) + pfad("M480 76C548 76 602 120 602 206V442H588V206C588 130 540 92 480 92Z", GELB_D)
    dd, vv = verlauf([(0, "#8FD0F0", 1), (.6, "#FFE9B8", 1), (1, "#FFD07A", 1)])
    w = dd + rect(360, 80, 240, 370, vv) + kreis(520, 160, 26, "#FFF6D0") + wolke(430, 150, .4) + pfad("M360 330L420 230L470 300L520 250L600 340V450H360Z", "#7AB8A0") + pfad("M420 230L470 300L440 330ZM520 250L600 340H540Z", "#5C9C88") + pfad("M420 230L434 250L422 258L408 250Z", "#FFFDF6") + huegel(360, "#8FCF72", 10, 2) + g(rect(-13, -44, 26, 46, "#FBE3D0") + rect(2, -44, 11, 46, "#E2B7AE") + pfad("M-19 -42L0 -76L19 -42Z", LILA) + linie("M0 -76V-92", BRAUN_D, 3) + pfad("M1 -92L18 -86L1 -80Z", ROT), 556, 344) + pfad("M452 450C450 410 500 400 480 376C470 362 500 356 540 350L550 354C520 362 500 366 512 382C530 404 520 420 530 450Z", "#FFF0C4") + laubbaum(394, 382, .42) + g(pfad("M-30 0C-22 -8 -14 -8 -6 -2C-8 -20 4 -30 12 -34C10 -20 14 -12 10 -2C18 -6 26 -4 34 2C20 6 8 10 -4 8C-14 8 -22 4 -30 0Z", ROT), 446, 208, .8, -8)
    o += in_form(pfad(tor, "#000"), w + schein(480, 440, 150, "#FFF3C4", .7))
    # Kind von hinten im Gegenlicht
    k = ell(480, 508, 60, 9, "#12163E", 0, 'opacity=".4"') + pfad("M452 420H508L504 500H484L480 446L476 500H456Z", NACHT) + rect(450, 494, 28, 13, BRAUN_D, 6) + rect(482, 494, 28, 13, BRAUN_D, 6) + linie("M444 362L424 398M516 362L540 336", TUERKIS, 19) + kreis(422, 404, 9, HAUT[2][0]) + kreis(543, 332, 9, HAUT[2][0])
    k += pfad("M440 366C440 346 456 338 480 338C504 338 520 346 520 366L514 430H446Z", TUERKIS) + pfad("M494 340C510 342 520 350 520 366L514 430H494Z", TUERKIS_D) + rect(456, 354, 48, 58, ROT, 12) + rect(484, 354, 20, 58, ROT_D, 10) + rect(463, 380, 34, 22, GELB, 6) + rect(472, 328, 16, 16, HAUT[2][1])
    k += kreis(446, 306, 7, HAUT[2][0]) + kreis(514, 306, 7, HAUT[2][1]) + kreis(480, 302, 34, HAAR["schwarz"][0]) + pfad("M490 270A34 34 0 0 1 490 335Z", HAAR["schwarz"][1]) + kreis(480, 264, 15, HAAR["schwarz"][0]) + rect(470, 272, 20, 7, GELB, 3)
    o += k
    # Buchstaben und Schmetterlinge fliegen heraus
    sm = lambda x, y, s, f, dq, w: g(pfad("M0 0C-26 -30 -40 -10 -28 2C-36 16 -14 24 0 4Z", f) + pfad("M0 0C26 -30 40 -10 28 2C36 16 14 24 0 4Z", dq) + rect(-2, -8, 4, 18, NACHT, 2), x, y, s, w)
    return o + sm(300, 480, .7, GELB, GELB_D, -20) + sm(690, 474, .8, ROT_H, ROT, 18) + sm(836, 270, .6, GELB_H, GELB, 24) + sm(110, 260, .7, BLAU_H, BLAU, -16) + "".join(schein(x, y, 14, "#FFE58A", .9) + kreis(x, y, 3, "#FFF3B8") for x, y in ((250, 430), (350, 504), (620, 506), (730, 420), (820, 480), (160, 490)))

@bild("literarisches-gespraech", (210, 0, 540, 540))
def litgespraech():
    # von oben: sechs Kinder liegen auf dem Teppich, die Köpfe rund um das Buch, jedes denkt sich etwas anderes dazu
    o = rect(0, 0, B, H, "#E8B27E") + "".join(rect(0, y, B, 3, "#D69B62") for y in range(58, 540, 60)) + "".join(rect(x, y, 3, 58, "#D69B62") for x, y in ((120, 0), (780, 0), (60, 180), (900, 180), (100, 420), (860, 420), (40, 300), (930, 300)))
    o += kreis(488, 282, 372, "#1B2440", 'opacity=".13"') + kreis(480, 270, 372, "#24647E") + kreis(480, 270, 354, "#3B86A3") + "".join(kreis(480+326*cos(t), 270+326*sin(t), 12, "#F9CDA4") for t in [i*2*pi/44 for i in range(44)]) + kreis(480, 270, 296, "#5AA3BC") + kreis(480, 270, 270, "#CFE6E4")
    r = 212
    for w, m in ((0, dict(haut=1, haar="schwarz", frisur="kurz", kleid=(GELB, GELB_D), hose=(NACHT, NACHT_D))), (60, dict(haut=0, haar="rot", frisur="zoepfe", kleid=(GRUEN, GRUEN_D), hose=(BLAU, BLAU_D))), (120, dict(haut=4, haar="schwarz", frisur="locken", kleid=(ORANGE, ORANGE_D), hose=(LILA, LILA_D))), (180, dict(haut=2, haar="schwarz", frisur="kopftuch", tuch=(ROT, ROT_D), kleid=("#F4A7B4", "#DF8596"), hose=(NACHT, NACHT_D))), (240, dict(haut=0, haar="blond", frisur="bob", brille=NACHT, kleid=(BLAU, BLAU_D), hose=(BRAUN, BRAUN_D))), (300, dict(haut=3, haar="schwarz", frisur="dutt", kleid=(LILA, LILA_D), hose=(GRUEN, GRUEN_D)))):
        a = (w-90)*pi/180; x, y = 480 + (r+48)*cos(a)*(1 if w % 180 else 1), 270 + (r+48)*sin(a); dreh = w + 180; t = dreh*pi/180; sp = -1 if cos(t) + .55*sin(t) < -.01 else 1
        arme = {0: ((-70, -20, -24, -34), (70, -20, 24, -26)), 1: ((-104, -66, -92, -122), (70, -20, 20, -30))}[(w//60) % 2]
        o += g(mensch(0, 0, 1, mund="lacht" if w % 120 else "offen", arme=arme, **m), x, y, sp*.74, dreh)
    # Gedanken in den Lücken
    w_ = "#FFFDF6"; ic = [kreis(0, 0, 17, w_) + "".join(linie(f"M{r_(25*cos(t))} {r_(25*sin(t))}L{r_(33*cos(t))} {r_(33*sin(t))}", w_, 6) for t in [i*pi/4 for i in range(8)]), pfad("M0 30C-44 4 -36 -34 -12 -30Q0 -26 0 -14Q0 -26 12 -30C36 -34 44 4 0 30Z", w_), wort("?", 0, 28, 80, w_), g(wolke(0, -4, .46, w_, 1) + "".join(linie(f"M{a} 16l-5 12", w_, 5) for a in (-18, 2, 22))), pfad("M0 -30L9 -10L31 -8L14 6L20 28L0 16L-20 28L-14 6L-31 -8L-9 -10Z", w_), pfad("M-38 22L-14 -20L4 6L16 -10L38 22Z", w_)]
    for i, (f, d) in enumerate(((ROT, 0), (GRUEN, 0), (LILA, 0), (BLAU, 0), (ORANGE, 0), ("#D9587A", 0))):
        a = (i*60-60)*pi/180; q = 232 if i % 3 != 1 else 236; x, y = 480+q*cos(a), 270+q*sin(a)
        o += ell(x+4, y+7, 52, 48, "#1B2440", 0, 'opacity=".16"') + "".join(kreis(480+p*cos(a), 270+p*sin(a), z, f) for p, z in ((174, 9), (156, 6))) + kreis(x, y, 50, f) + g(ic[i], x, y, .98)
    # Buch von oben
    o += g(rect(-84, -52, 176, 118, "#1B2440", 7, 'opacity=".2"') + rect(-88, -58, 176, 116, ROT, 6) + rect(0, -58, 88, 116, ROT_D, 6) + rect(-80, -51, 80, 102, w_, 3) + rect(0, -51, 80, 102, "#F1E6D2", 3) + in_form(rect(-73, -44, 66, 88, "#000", 3), rect(-73, -44, 66, 88, NACHT) + kreis(-24, -26, 9, GELB_H) + pfad("M-73 18C-50 8 -30 22 -7 14V44H-73Z", TUERKIS) + pfad("M-62 14H-26L-33 26H-55Z", ROT) + linie("M-44 14V-14", BRAUN, 3) + pfad("M-41 -14L-25 10H-41Z", w_)) + "".join(linie(f"M12 {-34+q*16}H{66 if q != 4 else 42}", "#C9BCA0", 5) for q in range(5)), 480, 270, 1, -6)
    return o + licht(150, -40, "#FFF3D8", .3, 330, 800)

@bild("handlungs-produktionsorientiert", (210, 0, 540, 540))
def handlung():
    o = rect(0, 0, B, H, "#8FD3CE") + licht(140, -40, "#FFFDF6", .5, 320, 700) + rect(0, 392, B, 160, "#F0B65A") + rect(0, 392, B, 12, "#FFDD97")
    # Girlande aus Papier
    o += linie("M0 40Q240 96 480 44T960 40", "#FFFDF6", 4) + "".join(pfad(f"M{x} {y}l44 {k}l-26 48Z", f) for x, y, k, f in ((40, 50, 6, ROT), (130, 66, 2, GELB), (224, 70, -2, "#FFFDF6"), (640, 22, -2, GELB), (740, 18, 2, ROT), (850, 24, 5, "#FFFDF6")))
    # Schuhkarton-Bühne
    o += ell(490, 456, 330, 20, "#8A5A1E", 0, 'opacity=".3"') + pfad("M744 104L786 84V424L744 452Z", "#8E5A2C") + pfad("M216 104L258 84H786L744 104Z", "#E0AE74") + rect(216, 104, 528, 348, HOLZ, 4)
    inn = rect(250, 140, 460, 284, "#FDE3B0") + kreis(590, 214, 46, ORANGE) + "".join(pfad(f"M{590+58*cos(t-.12):.1f} {214+58*sin(t-.12):.1f}L{590+82*cos(t):.1f} {214+82*sin(t):.1f}L{590+58*cos(t+.12):.1f} {214+58*sin(t+.12):.1f}Z", GELB_D) for t in [i*pi/6 for i in range(12)])
    inn += pfad("M250 330L300 250L350 300L420 230L500 320L570 280L640 330L710 290V430H250Z", "#E9A05A") + rect(250, 340, 460, 90, "#C98A3C") + pfad("M250 352L280 338L310 352L340 338L370 352L400 338L430 352L460 338L490 352L520 338L550 352L580 338L610 352L640 338L670 352L700 338L710 344V430H250Z", GRUEN_H)
    inn += pfad("M286 424C292 350 288 300 278 246H304C304 300 312 360 318 424Z", BRAUN) + pfad("M298 246H304C304 300 312 360 318 424H304C300 360 298 300 298 246Z", BRAUN_D) + ell(292, 226, 72, 24, GRUEN_D) + ell(270, 208, 62, 22, GRUEN) + ell(318, 196, 40, 15, GRUEN)
    inn += rect(250, 140, 460, 22, "#1B2440", 0, 'opacity=".16"') + rect(250, 140, 16, 290, "#1B2440", 0, 'opacity=".12"')
    o += in_form(rect(250, 140, 460, 284, "#000"), inn)
    # Löwe und Maus aus Papier am Stab, mit weißem Papierrand
    def loewe(rand):
        c = lambda f: "#FFFDF6" if rand else f; e = 9 if rand else 0; k = f'stroke="#FFFDF6" stroke-width="16" stroke-linejoin="round"' if rand else ""
        q = linie("M-78 40C-120 40 -126 -4 -106 -22", c(GELB_D), 11+e*2) + ell(-106, -28, 14+e, 17+e, c(BRAUN)) + pfad("M-86 92V30C-86 0 -50 -8 0 -6L40 0V92H14V56H-54V92Z", c(GELB), k) + "".join(kreis(50+56*cos(t), -40+56*sin(t), 21+e, c(ORANGE_D if i % 2 else BRAUN)) for i, t in enumerate([j*pi/6 for j in range(12)])) + kreis(50, -40, 52+e, c(ORANGE_D))
        if not rand: q += pfad("M-6 92H14V56H-54V92H-34V68H-6Z", GELB_D) + kreis(22, -76, 12, GELB) + kreis(78, -76, 12, GELB) + kreis(50, -38, 41, GELB) + in_form(kreis(50, -38, 41, "#000"), rect(66, -90, 40, 100, GELB_D)) + ell(50, -22, 20, 15, "#FFF3DC") + pfad("M40 -34H60L50 -23Z", BRAUN_D) + linie("M50 -23V-17M41 -14Q46 -9 50 -16Q54 -9 59 -14", BRAUN_D, 3.5) + kreis(34, -44, 5.5, NACHT) + kreis(66, -44, 5.5, NACHT)
        return q
    o += in_form(rect(250, 140, 460, 300, "#000"), rect(396, 350, 14, 120, HOLZ_H) + g(loewe(1), 407, 322, 1.08, -3) + g(loewe(0), 402, 317, 1.08, -3))
    mau = lambda f, d, k="": pfad("M-40 30C-44 -10 -10 -26 20 -14C40 -10 54 6 58 18C50 30 20 34 -40 30Z", f, k) + kreis(2, -22, 17, f, k) + linie("M-40 26C-70 30 -70 0 -90 6", d, 6 if not k else 20)
    w_ = 'stroke="#FFFDF6" stroke-width="16"'
    o += rect(612, 390, 12, 40, HOLZ_H) + g(mau("#FFFDF6", "#FFFDF6", w_) + mau("#A79BB5", "#E39AA6") + kreis(2, -22, 9, "#F4B8C0") + kreis(34, 2, 4, NACHT) + kreis(58, 17, 5, ROT), 616, 374, -.9, 0)
    # Rahmen mit Vorhang
    o += rect(216, 104, 528, 36, HOLZ) + rect(216, 104, 34, 348, HOLZ) + rect(710, 104, 34, 348, "#A5672F") + rect(216, 424, 528, 28, "#B87A40") + pfad("M244 128H716V150C700 170 672 170 657 150C640 170 612 170 598 150C582 170 554 170 539 150C522 170 494 170 480 150C464 170 436 170 421 150C404 170 376 170 362 150C346 170 318 170 303 150C288 170 260 170 244 150Z", ROT) + pfad("M244 128H716V136H244Z", ROT_D) + linie("M218 106H742", HOLZ_H, 4)
    # Werkzeug: Schere, Farben, Pinsel, Klebestift, Schnipsel, Buch
    o += schatten(858, 482, 88, 12) + "".join(schatten(x+3, 470, 34, 6) + rect(x-28, 418, 56, 50, "#F4FAFF", 8) + rect(x-28, 428, 56, 26, f) + ell(x, 418, 28, 8, d) + rect(x+10, 420, 18, 46, "#1B2440", 6, 'opacity=".12"') for x, f, d in ((816, ROT, ROT_D), (884, BLAU, BLAU_D))) + g(rect(0, -6, 150, 12, HOLZ, 6) + rect(-24, -9, 34, 18, METALL_D, 3) + pfad("M-22 -10C-46 -12 -52 -4 -66 0C-52 6 -46 12 -22 10Z", BLAU_D), 890, 404, 1, -62)
    o += g(rect(-100, -4, 200, 20, "#1B2440", 10, 'opacity=".12"') + pfad("M-10 -8L118 -26C126 -24 124 -16 118 -14L-8 10Z", METALL_D) + pfad("M-10 10L118 22C126 20 124 12 118 10L-8 -8Z", METALL) + f'<g fill="none" stroke="{ROT}" stroke-width="13"><ellipse cx="-52" cy="-26" rx="34" ry="20" transform="rotate(18 -52 -26)"/></g><g fill="none" stroke="{ROT_D}" stroke-width="13"><ellipse cx="-52" cy="28" rx="34" ry="20" transform="rotate(-18 -52 28)"/></g>' + kreis(0, 0, 6, NACHT), 410, 496, .82, -6)
    o += buch(110, 474, .56, BLAU, BLAU_D) + "".join(pfad(f"M{x} {y}l{a} {b}l{c} {d}Z", f) for x, y, a, b, c, d, f in ((560, 500, 26, -6, -8, 20, GELB), (600, 520, 20, 4, -14, 12, GRUEN), (250, 500, 22, 6, -16, 12, ROT_H), (650, 490, 18, 8, -18, 8, "#FFFDF6"), (290, 524, 24, -4, -6, 12, BLAU_H), (536, 526, 14, -8, 4, 14, "#FFFDF6")))
    return o + g(rect(-24, -80, 48, 84, GRUEN, 6) + rect(4, -80, 20, 84, GRUEN_D, 6) + rect(-24, -46, 48, 24, "#FFFDF6") + rect(-19, -106, 38, 30, "#FFFDF6", 5), 676, 520, .82, 0)

@bild("bilderbuch", (210, 0, 540, 540))
def bilderbuch():
    o = himmel("#FFB8A6", "#FFD9C2") + kreis(480, 250, 280, "#FFE7D2") + rect(0, 440, B, 110, "#D9604E") + rect(0, 440, B, 10, "#F08A76")
    o += ell(480, 506, 430, 22, "#7A2A2E", 0, 'opacity=".35"')
    # aufgeklapptes Buch
    o += pfad("M14 494L128 346H832L946 494L942 514H18Z", LILA_D) + pfad("M34 488L140 344H476V500Z", "#FFFDF6") + pfad("M926 488L820 344H476V500Z", "#F1E6D2") + pfad("M14 494L34 488L476 500L926 488L946 494L942 514L480 524L18 514Z", LILA) + pfad("M34 488L476 500V508L30 497ZM926 488L476 500V508L930 497Z", "#FFFDF6") + linie("M84 474H300M660 474H860M540 474H610", "#C9BCA0", 8)
    basis, o = o, ""
    # Papiersonne mit Strahlen, Wolken auf Streben
    strahl = "".join(pfad(f"M{480+128*cos(t-.09):.0f} {252+128*sin(t-.09):.0f}L{480+(196 if i%2 else 170)*cos(t):.0f} {252+(196 if i%2 else 170)*sin(t):.0f}L{480+128*cos(t+.09):.0f} {252+128*sin(t+.09):.0f}Z", GELB_D if i % 2 else ORANGE) for i, t in enumerate([pi+j*pi/14 for j in range(15)]))
    o += strahl + kreis(486, 258, 122, GELB_D) + kreis(480, 252, 122, GELB) + kreis(480, 252, 92, "#FFD06A")
    pw = lambda x, y, s: g(wolke(6, 7, 1, "#C98A86", .35) + wolke(0, 0, 1, "#FFFDF6", 1), x, y, s)
    o += rect(196, 160, 8, 220, "#FFFDF6") + rect(760, 130, 8, 240, "#F1E6D2") + pw(198, 150, 1.1) + pw(764, 120, 1.2)
    def welle(y, f, h, x0, x1, n, unten):
        b = (x1-x0)/n; d = f"M{x0} {unten}V{y}" + "".join(f"C{x0+b*(i+.15):.0f} {y-h} {x0+b*(i+.75):.0f} {y-h} {x0+b*(i+.8):.0f} {y-h*.1:.0f}C{x0+b*(i+.7):.0f} {y-h*.35:.0f} {x0+b*(i+.62):.0f} {y+h*.2:.0f} {x0+b*(i+1):.0f} {y}" for i in range(n)) + f"V{unten}Z"
        return pfad(d, "#1B2440", 'opacity=".16" transform="translate(7 7)"') + pfad(d, "#FFFDF6", 'transform="translate(0 -5)"') + pfad(d, f)
    o += welle(336, "#2C6FA8", 54, 150, 810, 5, 392)
    # Boot mit Bär und Hase
    boot = pfad("M-150 0H150C140 56 100 84 60 84H-66C-110 84 -142 54 -150 0Z", ROT) + pfad("M30 0H150C140 56 100 84 60 84H20Z", ROT_D) + rect(-156, -8, 312, 18, "#FFFDF6", 7) + "".join(kreis(a, 40, 13, GELB) + kreis(a, 40, 7, NACHT) for a in (-80, -20, 40))
    segel = rect(-6, -240, 12, 236, BRAUN) + pfad("M12 -234C90 -190 116 -110 112 -46H12Z", "#FFFDF6") + pfad("M12 -234C50 -190 62 -110 60 -46H12Z", "#F4E9D6") + "".join(in_form(pfad("M12 -234C90 -190 116 -110 112 -46H12Z", "#000"), rect(12, y, 120, 24, ROT_H)) for y in (-190, -136, -82)) + pfad("M-12 -210C-60 -170 -76 -110 -74 -62H-12Z", GELB_H) + pfad("M6 -240L52 -256L6 -272Z", ROT) + rect(-6, -274, 12, 40, BRAUN)
    def kopf(f, d, h, ohr, x, y, s): return g(ohr + pfad("M-34 70C-40 20 40 20 34 70Z", f) + kreis(0, 0, 34, f) + in_form(kreis(0, 0, 34, "#000"), rect(12, -50, 40, 100, d)) + ell(0, 12, 17, 13, h) + ell(0, 5, 7, 5, "#3A2A2E") + kreis(-13, -7, 4.5, NACHT) + kreis(13, -7, 4.5, NACHT) + linie("M-7 14Q0 21 7 14", "#3A2A2E", 3), x, y, s)
    o += g(segel + kopf("#A5673F", "#85502E", "#EBC79A", kreis(-27, -28, 13, "#A5673F") + kreis(27, -28, 13, "#85502E"), -96, -48, 1) + kopf("#FFFDF6", "#E4DCD0", "#F9D5D8", ell(-13, -52, 10, 32, "#FFFDF6", -6) + ell(-13, -50, 5, 22, "#F4A7B4", -6) + ell(15, -52, 10, 32, "#E4DCD0", 8) + ell(15, -50, 5, 22, "#E39AA6", 8), 92, -44, .95) + boot, 480, 300, 1.02, -4)
    o += welle(382, "#3B8CC9", 50, 104, 856, 6, 430)
    # Fisch springt
    o += g(pfad("M-52 0C-30 -34 20 -36 44 0C20 34 -30 32 -52 0Z", ORANGE) + pfad("M36 0L74 -28C68 -8 68 8 74 26Z", ORANGE_D) + pfad("M-52 0C-30 34 20 34 44 0Z", ORANGE_D) + "".join(linie(f"M{a} -14Q{a+9} 0 {a} 14", "#FFFDF6", 5) for a in (-12, 10)) + auge(-32, -6, 5), 742, 304, .95, 34) + linie("M700 340Q690 350 692 362M786 336Q800 346 800 360", "#BDE8F2", 6)
    o += welle(428, "#5FB4E5", 44, 66, 894, 7, 472)
    return basis + g(o, 67, 52, .86) + g(maus(0, 0, 1, False), 900, 534, .5)

@bild("erstleseliteratur", (272, 0, 540, 540))
def erstlese():
    o = himmel("#A9D8F5", "#D9EEF7") + kreis(620, 210, 220, "#EDF7F4") + licht(100, -30, "#FFFDF6", .5, 260, 640) + rect(0, 462, B, 90, "#6FA8DC") + rect(0, 454, B, 12, "#FFFDF6")
    # Wimpel und Bild an der Wand
    o += rect(70, 70, 150, 120, "#FFFDF6", 6) + in_form(rect(82, 82, 126, 96, "#000"), rect(82, 82, 126, 96, "#FFE3A3") + kreis(172, 110, 14, ORANGE) + pfad("M82 178V150C120 130 160 160 208 140V178Z", GRUEN) + g(rect(-12, -18, 24, 20, ROT) + pfad("M-18 -16L0 -34L18 -16Z", ROT_D), 120, 152))
    def band_(x, y, b, h, f, d, sil, hell="#FFFDF6", mitte=0):
        """liegendes Buch, Rücken nach vorn, zweifarbige Silben"""
        q = rect(x+8, y-12, b-10, 14, "#FFFDF6", 3) + rect(x+8, y-6, b-10, 4, "#DDD0B8") + pfad(f"M{x} {y+14}C{x} {y+4} {x+6} {y} {x+16} {y}H{x+b-8}V{y+h}H{x+16}C{x+6} {y+h} {x} {y+h-4} {x} {y+h-14}Z", f) + rect(x+14, y+h*.72, b-22, h*.28, d) + rect(x+34, y, 12, h, hell) + rect(x+b-54, y, 12, h, hell) + rect(x+34, y+h*.72, 12, h*.28, SAND) + rect(x+b-54, y+h*.72, 12, h*.28, SAND)
        gr = h*1.02; br = []
        from kit import _schrift
        t = _schrift(); k = gr/t["u"]
        for w_, _ in sil: br.append(sum(t["g"][t["c"][ord(c)]].width for c in w_)*k)
        xx = (mitte or x + b/2) - sum(br)/2
        for (w_, c), bb in zip(sil, br): q += wort(w_, xx, y+h*.5+gr*.35, gr, c, "links"); xx += bb
        return q
    o += ell(540, 516, 400, 16, "#3F6E9E", 0, 'opacity=".5"')
    r, b, c = ROT_H, NACHT, "#FFFDF6"
    o += band_(150, 420, 740, 92, "#FFE3A3", "#F2C462", (("Ka", ROT_D), ("nin", BLAU_D), ("chen", ROT_D)), ORANGE)
    o += band_(320, 322, 546, 86, GRUEN, GRUEN_D, (("Li", "#FFFDF6"), ("mo", GELB)), "#FFFDF6") + band_(462, 226, 384, 84, "#F7C6BC", "#EFA596", (("O", ROT_D), ("ma", BLAU_D)), ROT, 606)
    # Kind liest oben
    o += sitzend(742, 210, .76, haut=2, haar="schwarz", frisur="dutt", kleid=(ROT, ROT_D), mund="offen", hose=(NACHT, NACHT_D), schuh=(GELB, GELB_D), arme=((-76, -14, -52, 18), (76, -14, 52, 18)))
    o += buch(742, 200, .34, BLAU, BLAU_D) + kreis(697, 186, 11, HAUT[2][0]) + kreis(787, 186, 11, HAUT[2][1])
    # Kaninchen hüpft die Stufen hinauf
    kan = pfad("M-54 0C-70 -34 -40 -66 -6 -60C24 -56 40 -34 40 0Z", "#FFFDF6") + ell(-60, -22, 14, 13, "#FFFDF6") + in_form(pfad("M-54 0C-70 -34 -40 -66 -6 -60C24 -56 40 -34 40 0Z", "#000"), ell(-10, 4, 60, 20, "#DDD3C6")) + ell(16, -112, 10, 34, "#E9DFD2", -22) + ell(34, -114, 10, 34, "#FFFDF6", -8) + ell(34, -112, 5, 24, "#F4B8C0", -8) + ell(34, -66, 29, 25, "#FFFDF6") + kreis(46, -72, 4.5, NACHT) + ell(62, -64, 5, 4, "#E8798A") + ell(-20, -2, 26, 9, "#FFFDF6") + ell(30, -2, 15, 7, "#FFFDF6")
    o += schatten(236, 408, 60, 7, deck=.14) + g(kan, 236, 408, 1.02) + linie("M268 250Q300 190 372 222", "#FFFDF6", 6, 'stroke-dasharray="2 16"')
    st = lambda x, y, s, f, w=0: g(pfad("M0 -16L5 -5L17 -4L8 4L11 16L0 9L-11 16L-8 4L-17 -4L-5 -5Z", f), x, y, s, w)
    return o + st(596, 120, 1.7, GELB, 10) + st(872, 130, 1.4, GELB, -12) + st(850, 52, .8, GELB_D) + st(520, 170, .9, GELB_D, 20) + st(560, 50, .7, GELB_D, -8)

@bild("kinderbuch", (212, 0, 540, 540))
def kinderbuch():
    o = rect(0, 0, B, H, "#F7A48F") + kreis(480, 250, 340, "#FBBBA6") + rect(0, 470, B, 80, "#C4553F") + rect(0, 462, B, 10, "#FFE3D3")
    h, d, r = "#B5723E", "#8A5030", "#FFE9C8"
    o += ell(490, 516, 320, 18, "#5A1F1C", 0, 'opacity=".35"')
    # Hausregal
    o += pfad("M480 14L770 172H190Z", ROT_D) + rect(620, 40, 46, 90, BRAUN) + rect(646, 40, 20, 90, BRAUN_D) + rect(612, 32, 62, 14, CREME, 4)
    o += pfad("M730 170H752V512H730Z", d) + rect(212, 160, 520, 352, h)
    def fach(x, y, b, hh, inh): return in_form(rect(x, y, b, hh, "#000", 4), g(inh, x, y) + rect(x, y, b, 13, "#1B2440", 0, 'opacity=".18"') + rect(x, y, 10, hh, "#1B2440", 0, 'opacity=".14"'))
    # Dachboden: Eule mit Büchern
    o += in_form(pfad("M480 62L664 166H296Z", "#000"), rect(280, 50, 400, 120, NACHT) + "".join(kreis(a, b, 2.5, "#FFE9C4") for a, b in ((420, 130), (540, 118), (580, 146), (390, 150), (508, 92))) + kreis(560, 132, 0, "#fff") + g(ell(0, -30, 32, 34, "#A5673F") + ell(0, -20, 19, 22, "#EBC79A") + pfad("M-28 -50L-30 -76L-8 -60ZM28 -50L30 -76L8 -60Z", "#85502E") + kreis(-12, -44, 12, "#FFFDF6") + kreis(12, -44, 12, "#FFFDF6") + kreis(-11, -44, 6, NACHT) + kreis(11, -44, 6, NACHT) + pfad("M-5 -36H5L0 -27Z", ORANGE) + pfad("M-32 -34C-40 -12 -26 2 -14 2C-26 -8 -28 -22 -26 -34ZM32 -34C40 -12 26 2 14 2C26 -8 28 -22 26 -34Z", "#85502E"), 480, 164, .95) + buecher(376, 168, ((16, 44, ROT, ROT_D), (13, 36, GELB, GELB_D), (15, 48, TUERKIS, TUERKIS_D))) + rect(560, 152, 60, 14, BLAU, 3) + rect(566, 138, 50, 14, GELB, 3))
    # Weltraum
    o += fach(228, 184, 236, 152, rect(0, 0, 236, 152, "#2B2052") + "".join(kreis(a, b, 2.6, "#FFE9C4") for a, b in ((30, 34), (70, 60), (190, 30), (210, 90), (120, 28), (46, 112), (150, 124))) + kreis(188, 116, 60, "#8E6CC8") + kreis(170, 96, 12, "#7A58B4") + kreis(204, 122, 16, "#7A58B4") + kreis(48, 44, 18, GELB) + g(pfad("M-18 30L-34 52L-14 46ZM18 30L34 52L14 46Z", ROT_D) + pfad("M0 -56C24 -30 26 10 16 42H-16C-26 10 -24 -30 0 -56Z", "#FFFDF6") + pfad("M0 -56C24 -30 26 10 16 42H4C12 0 10 -30 0 -56Z", "#D9DCE8") + pfad("M0 -56C10 -46 16 -34 19 -24H-19C-16 -34 -10 -46 0 -56Z", ROT) + kreis(0, -4, 10, NACHT) + kreis(0, -4, 6.5, "#8FD0F0") + pfad("M-10 44H10L0 76Z", ORANGE) + pfad("M-5 44H5L0 60Z", GELB), 112, 78, .95, 32))
    # Unterwasser
    dd, v = verlauf([(0, "#5FC3D6", 1), (1, "#1F6F94", 1)])
    o += fach(480, 184, 236, 152, dd + rect(0, 0, 236, 152, v) + pfad("M0 152V126C60 112 160 140 236 118V152Z", "#F2D9A0") + "".join(linie(q, GRUEN_D, 8) for q in ("M24 136C14 110 34 96 24 70", "M44 138C38 116 54 108 46 90")) + g(pfad("M-54 0C-54 -28 -24 -32 0 -32C34 -32 56 -18 56 0C56 18 34 32 0 32C-24 32 -54 28 -54 0Z", GELB) + pfad("M-54 0C-54 28 -24 32 0 32C34 32 56 18 56 0Z", GELB_D) + rect(-14, -52, 30, 24, GELB_D, 6) + linie("M2 -52V-66H16", NACHT, 6) + "".join(kreis(a, -2, 10, NACHT) + kreis(a, -2, 6.5, "#BFE9F5") for a in (-26, 4, 32)) + pfad("M-52 0L-74 -18V18Z", ORANGE_D), 136, 78, .95, -4) + "".join(kreis(a, b, c, "#D9F3F8") for a, b, c in ((40, 60, 5), (30, 40, 4), (46, 24, 6))) + g(pfad("M-14 0C-6 -10 8 -8 14 0C8 8 -6 10 -14 0ZM12 0L24 -8V8Z", ROT_H), 200, 34))
    # Wald mit Zelt
    o += fach(228, 352, 236, 144, rect(0, 0, 236, 144, "#F9C77A") + kreis(178, 58, 30, "#FFF0C4") + pfad("M0 144V100C70 84 160 110 236 92V144Z", GRUEN) + tanne(30, 116, .56) + tanne(66, 108, .42) + tanne(212, 116, .6) + pfad("M88 126L132 54L180 126Z", ROT) + pfad("M132 54L180 126H146Z", ROT_D) + pfad("M112 126L132 74L148 126Z", "#5A2D2A") + ell(190, 130, 14, 4, BRAUN_D) + pfad("M190 130C176 128 180 114 190 102C196 114 204 124 190 130Z", GELB))
    # Stadt im Regen, Kind mit Schirm
    o += fach(480, 352, 236, 144, rect(0, 0, 236, 144, "#7D9BD9") + "".join(rect(x, y, w, 150, f) + "".join(rect(x+8+i*16, y+12+j*20, 8, 11, GELB_H) for i in range(int((w-8)//16)) for j in range(4) if (i+j) % 3) for x, y, w, f in ((0, 30, 48, "#4C68B0"), (54, 54, 42, "#5D79C0"), (150, 40, 40, "#5D79C0"), (194, 20, 46, "#4C68B0"))) + rect(0, 122, 236, 30, "#3B5296") + "".join(linie(f"M{a} {b}l-5 15", "#D9E6FF", 3) for a, b in ((20, 20), (70, 30), (104, 14), (196, 60), (164, 20), (216, 100), (60, 96), (136, 8), (34, 74))) + g(mensch(0, 0, 1, 3, "schwarz", "muetze", (GELB, GELB_D), ((-72, -30, -60, 20), (72, -40, 46, -86)), "lacht", 0, (GRUEN, GRUEN_D), tuch=(GELB, GELB_D)), 118, 98, .22) + linie("M128 90V34", NACHT, 3.5) + pfad("M76 48C80 18 104 8 124 8C146 8 170 18 174 48C164 40 154 40 146 47C138 40 126 40 122 47C114 40 104 40 98 47C92 40 84 40 76 48Z", ROT) + pfad("M124 8C146 8 170 18 174 48C164 40 154 40 146 47C146 30 138 16 124 8Z", ROT_D))
    # Bretter vorn und Dach
    o += rect(212, 336, 520, 16, HOLZ_H) + rect(212, 346, 520, 6, HOLZ) + rect(212, 168, 520, 16, HOLZ_H) + rect(212, 178, 520, 6, HOLZ) + rect(464, 176, 16, 330, h) + rect(474, 176, 6, 330, d) + rect(200, 496, 560, 20, d, 5) + rect(200, 496, 560, 6, HOLZ, 3)
    o += pfad("M480 -4L800 172L782 194L480 28L178 194L160 172Z", ROT) + pfad("M480 -4L800 172L782 194L480 28Z", ROT_D) + linie("M172 172L480 4", ROT_H, 5)
    # Leiter, Topfpflanze, Kissen mit Buch, Lampion
    o += linie("M120 510L196 210M164 514L236 226", HOLZ_H, 10) + "".join(linie(f"M{r_(126+70*t+4)} {r_(490-272*t)}L{r_(168+66*t)} {r_(494-272*t)}", HOLZ, 8) for t in [i/6 for i in range(7)])
    o += g(pfad("M-34 0H34L26 -56H-26Z", CREME) + pfad("M8 0H34L26 -56H8Z", SAND) + "".join(blatt(0, -54, l, 17, w) for l, w in ((86, -150), (100, -120), (106, -90), (98, -60), (84, -28))), 856, 514) + ell(66, 510, 56, 13, "#9A3A2C") + ell(64, 496, 56, 22, TUERKIS) + in_form(ell(64, 496, 56, 22, "#000"), rect(76, 460, 60, 70, TUERKIS_D))
    return o + g(maus(0, 0, 1, True), 62, 488, .58)

@bild("realistische-kinderliteratur", (215, 0, 540, 540))
def realistisch():
    o = himmel("#FFD9A0", "#FFE9C8") + sonne(520, 84, 42)
    def haus(x, y, b, f, d, fe, n, m, w_=34, hh=46):
        q = rect(x, y, b, 540, f) + rect(x+b*.78, y, b*.22, 540, d) + rect(x-8, y-10, b+16, 16, BRAUN, 3)
        for j in range(m):
            for i in range(n):
                fx, fy = x+20+i*(b-40-w_)/max(n-1, 1), y+30+j*84; an = fe[(i+j*n) % len(fe)]
                q += rect(fx-4, fy-4, w_+8, hh+8, "#FFFDF6", 3) + rect(fx, fy, w_, hh, "#FFD98A" if an else "#8FBCD9") + (pfad(f"M{fx} {fy}H{fx+w_*.45}C{fx+w_*.4} {fy+hh*.5} {fx+w_*.1} {fy+hh*.7} {fx} {fy+hh}Z", "#FFFDF6") if an else pfad(f"M{fx} {fy+hh}V{fy}H{fx+w_*.7}Z", "#B5D6EA")) + rect(fx-7, fy+hh+3, w_+14, 6, d)
        return q
    o += haus(300, 150, 150, "#F2B089", "#E09A72", (0,), 3, 2, 26, 36) + haus(560, 126, 140, "#E7C58B", "#D6AE6E", (0, 1), 3, 2, 26, 36) + haus(440, 190, 130, "#D98E78", "#C67A66", (1, 0), 3, 2, 22, 32)
    o += haus(-30, 40, 280, "#E8806A", "#CF6552", (0, 1, 0, 0, 1, 1), 3, 4, 46, 58) + haus(716, 20, 280, "#7FB5A8", "#659C90", (1, 0, 0, 0, 1, 0), 3, 4, 46, 58)
    # Wäscheleine
    hof, o = o, linie("M150 128Q470 196 780 106", "#5F3522", 4)
    kl = lambda x, y: rect(x-3, y-8, 6, 18, HOLZ, 2)
    o += pfad("M262 146L292 152L306 168L322 158L352 164L366 190L346 200L340 192L336 244L270 234L276 182L268 188L250 174Z", BLAU) + pfad("M330 160L352 164L366 190L346 200L340 192L336 244L316 241Z", BLAU_D) + kl(284, 146) + kl(334, 158)
    o += pfad("M392 162L464 164L468 252L434 252L430 196L424 252L390 250Z", NACHT) + pfad("M440 163L464 164L468 252L434 252Z", NACHT_D) + kl(402, 160) + kl(454, 162) + pfad("M500 162L560 154L562 214Q532 206 502 222Z", "#FFFDF6") + pfad("M500 182L561 174V190L501 200Z", ROT_H) + kl(508, 160) + kl(552, 154)
    o += "".join(pfad(f"M{x} {y}l16 -3l4 40c10 4 18 8 16 16l-26 2c-8 -4 -6 -30 -10 -55Z", f) + kl(x+8, y) for x, y, f in ((600, 146, GELB), (644, 137, GELB)))
    o = hof + g(o, 0, -88)
    # Hof mit Mauer
    o += rect(0, 356, B, 200, "#D9B48C") + pfad("M0 480H960V550H0Z", "#C99F74") + rect(196, 318, 560, 120, "#B5614A") + "".join(rect(200+i*70-(j % 2)*35, 322+j*30, 64, 25, ("#C8705A", "#BD6650", "#D07C66")[(i*2+j) % 3], 3) for j in range(4) for i in range(9) if 196 <= 200+i*70-(j % 2)*35 and 200+i*70-(j % 2)*35+64 <= 756) + rect(186, 304, 580, 20, "#EBD3B4", 5) + rect(186, 316, 580, 8, "#CDAF8B", 3) + schatten(476, 440, 300, 10)
    o += sitzend(334, 312, .8, haut=0, haar="braun", frisur="kurz", kleid=(GRUEN, GRUEN_D), mund="lacht", blick=.8, hose=(NACHT, NACHT_D), schuh=(ROT, ROT_D), arme=((-72, -22, -48, 28), (74, -26, 36, -34)), neig=4)
    o += sitzend(472, 312, .8, haut=4, haar="schwarz", frisur="zoepfe", kleid=(GELB, GELB_D), mund="offen", blick=0, hose=(BLAU, BLAU_D), schuh=(CREME, SAND), arme=((-68, -20, -24, 6), (68, -20, 24, 6)))
    o += sitzend(608, 312, .8, haut=1, haar="schwarz", frisur="bob", brille=ROT, kleid=(LILA, LILA_D), mund="lacht", blick=-.8, hose=(BRAUN, BRAUN_D), schuh=(BLAU, BLAU_D), arme=((-72, -26, -34, -34), (72, -22, 48, 28)), neig=-5)
    # Pausenbrot wird geteilt, Ball, Katze
    brot, o = o, ""
    o += pfad("M446 274L472 262L498 274V288L472 298L446 288Z", HOLZ_H) + pfad("M446 280L472 290L498 280V286L472 296L446 286Z", GRUEN) + pfad("M446 286L472 296L498 286V290L472 300L446 290Z", HOLZ) + kreis(448, 284, 11, HAUT[4][0]) + kreis(496, 284, 11, HAUT[4][1])
    o = brot + g(o, 52, 36, .89)
    o += schatten(424, 500, 32, 6) + kreis(420, 470, 31, "#FFFDF6") + in_form(kreis(420, 470, 31, "#000"), pfad("M420 456L434 466L429 482H411L406 466Z", NACHT) + "".join(pfad(f"M{420+38*cos(t):.0f} {470+38*sin(t):.0f}L{420+38*cos(t+.7):.0f} {470+38*sin(t+.7):.0f}L{420+22*cos(t+.35):.0f} {470+22*sin(t+.35):.0f}Z", NACHT) for t in [-1.92+i*2*pi/5 for i in range(5)]) + ell(436, 486, 30, 24, "#1B2440", -40, 'opacity=".14"'))
    # Fahrrad lehnt vorn
    def rad(x, y): return f'<circle cx="{x}" cy="{y}" r="50" fill="none" stroke="{NACHT}" stroke-width="9"/><circle cx="{x}" cy="{y}" r="42" fill="none" stroke="{METALL_D}" stroke-width="3"/>' + "".join(linie(f"M{r_(x-42*cos(t))} {r_(y-42*sin(t))}L{r_(x+42*cos(t))} {r_(y+42*sin(t))}", METALL, 1.8) for t in [i*pi/7 for i in range(7)]) + kreis(x, y, 7, NACHT)
    o += schatten(170, 512, 130, 9) + rad(92, 458) + rad(250, 458) + linie("M92 458L128 384L166 458ZM128 384H222M166 458L226 398M250 458L218 366", ROT, 9) + linie("M124 384L120 364", METALL_D, 7) + rect(96, 354, 50, 14, NACHT, 7) + linie("M218 366L214 350H240Q252 352 248 362", NACHT, 7) + kreis(166, 458, 13, METALL_D) + linie("M166 458L178 482M170 484H190", NACHT, 5)
    o += g(pfad("M-30 0C-38 -30 -24 -56 -2 -60C22 -56 34 -30 28 0Z", "#4A4A5E") + pfad("M4 -60C22 -56 34 -30 28 0H8C14 -26 12 -46 4 -60Z", "#33334A") + band([(24, -6), (56, -4), (62, -30), (50, -44)], [12, 12, 10, 6], "#33334A") + pfad("M-24 -68L-24 -96L-10 -84H10L24 -96V-68C24 -50 -24 -50 -24 -68Z", "#4A4A5E") + kreis(-9, -70, 4.5, GELB) + kreis(9, -70, 4.5, GELB) + pfad("M-4 -61H4L0 -56Z", ROT_H) + ell(0, -26, 12, 18, "#FFFDF6"), 700, 500, .95)
    # Seitenecke rollt sich auf: die Szene steht in einem Buch
    o += pfad("M960 300C930 400 850 500 730 560H980Z", "#FFF6E0") + "".join(linie(q, "#D9C9A8", 8) for q in ("M948 392V392", "M914 446H950", "M872 482H950", "M824 516H950")) + pfad("M960 296C944 326 926 352 900 370C860 396 838 420 838 470C800 520 762 540 720 560C800 500 830 450 838 420C860 360 920 340 960 296Z", "#1B2440", 'opacity=".2"') + pfad("M960 292C930 372 850 480 716 560C760 500 770 440 784 398C840 410 910 370 960 292Z", "#FFFDF6") + pfad("M960 292C930 372 850 480 716 560C780 490 830 440 870 408C910 372 940 330 960 292Z", "#E3D5BC")
    return o

@bild("gedichte", (40, 0, 540, 540))
def gedichte():
    o = himmel("#1E4F6B", "#3E8C93", "#B5D9B8") + schein(300, 170, 300, "#FFF3C4", .55) + kreis(300, 170, 116, "#FFF1C2") + "".join(kreis(a, b, c, "#F4DE9E") for a, b, c in ((258, 130, 16), (330, 220, 22), (346, 120, 10), (244, 206, 9))) + sterne(20, 210, 31)
    o += huegel(414, "#4C9A8C", 34, 1.4) + "".join(tanne(a, b, c, "#3D8A80", "#317369") for a, b, c in ((700, 402, .42), (740, 396, .55), (880, 410, .7), (930, 414, .5))) + pfad("M0 470C200 400 420 440 600 476C760 500 880 480 960 470V540H0Z", "#1F5F5E")
    # Baum, vom Wind nach rechts gebogen
    o += schatten(212, 480, 120, 14) + pfad("M160 492C196 420 190 350 182 290L150 230L166 224L196 268C200 232 214 196 236 168L250 176C230 210 226 244 230 276L276 232L288 242L236 314C234 380 244 440 280 492Z", BRAUN_D) + pfad("M160 492C196 420 190 350 182 290L150 230L166 224L200 280C206 360 206 430 196 492Z", BRAUN)
    z = random.Random(9); ff = [(ROT, ROT_D), (GELB, GELB_D), (ORANGE, ORANGE_D), ("#F4A7B4", "#DF8596")]
    krone = ((70, 220, 64), (130, 150, 74), (210, 110, 80), (290, 150, 66), (176, 200, 70), (260, 214, 54), (110, 270, 44))
    o += "".join(ell(a, b, r*1.08, r*.92, "#C4553F") for a, b, r in krone) + "".join(ell(a-10, b-10, r*.86, r*.72, "#DB6A48") for a, b, r in krone)
    for i in range(70):
        a, b, r = krone[i % 7]; t = z.random()*2*pi; q = r*z.random()**.5; f, d = ff[z.randrange(3)]; o += blatt(a+q*cos(t)-14, b+q*sin(t)*.9, z.randint(30, 42), 10, z.randint(-50, 20), f, d)
    # die Blätter fliegen als vier Verse davon, Farben im Paarreim
    for j, (y, x0, x1, c) in enumerate(((140, 392, 890, 0), (212, 372, 836, 0), (284, 380, 906, 1), (356, 360, 850, 1))):
        n = 8 - (j in (1, 3)); f, d = ((GELB_H, GELB), (ROT_H, ROT))[c]
        for i in range(n):
            t = i/(n-1); x = x0+(x1-x0)*t; yy = y + 13*sin(t*2*pi+j*.5); lang = (54, 66, 46, 62, 42, 58, 68, 50, 60)[(i+j*3) % 9]
            o += blatt(x-28, yy, lang, 16, 8+16*cos(t*2*pi+j*.5)-10*(i % 2), f, d)
        o += blatt(x1+20, y+13*sin(2*pi+j*.5)+2, 66, 20, -16, *((GELB, GELB_D), (ROT, ROT_D))[c])
    o += "".join(linie(q, "#D7F0E0", 4, 'opacity=".55"') for q in ("M420 96C520 70 620 116 720 88C760 78 770 50 746 46C728 44 724 62 738 66", "M430 408C540 380 640 424 760 396", "M560 172H640", "M480 322H540"))
    # Nachtigall singt auf dem Zaunpfahl
    o += rect(808, 420, 26, 100, BRAUN) + rect(822, 420, 12, 100, BRAUN_D) + ell(821, 420, 13, 5, HOLZ) + g(linie("M-4 -8V2M8 -8V2", BRAUN_D, 4) + pfad("M58 -14L32 -30C20 -60 -22 -66 -32 -40C-36 -14 -16 -2 4 -4C18 -4 30 -8 58 -14Z", "#A5673F") + pfad("M58 -14L20 -36C6 -40 -4 -26 8 -14C18 -8 34 -10 58 -14Z", BRAUN) + ell(-14, -20, 14, 13, "#F1DDC4", 20) + kreis(-20, -44, 3.4, "#1C171E") + pfad("M-31 -50L-48 -58L-32 -42Z", ORANGE_D) + pfad("M-32 -42L-46 -38L-30 -36Z", ORANGE), 820, 418, 1.05)
    o += g(ell(0, 0, 9, 7, CREME, -20) + linie("M8 -2V-34L26 -40V-10", CREME, 4) + ell(18, -8, 9, 7, CREME, -20), 736, 396, .8, -8)
    return o + "".join(gras(a, 534, b, "#174A4C") for a, b in ((60, 1.1), (330, .9), (440, .7), (620, 1), (760, .8), (910, 1.2)))

@bild("comics", (158, -42, 602, 636))
def comics():
    o = rect(-200, -200, 1360, 940, "#5C8BE4") + "".join(pfad(f"M480 270L{480+900*cos(t):.0f} {270+900*sin(t):.0f}L{480+900*cos(t+.13):.0f} {270+900*sin(t+.13):.0f}Z", "#6F9BEE") for t in [i*2*pi/24 for i in range(24)])
    # Seite mit Feldern
    s = rect(14, 16, 620, 520, "#1B2440", 8, 'opacity=".25"') + rect(0, 0, 620, 520, "#FFFDF6", 8)
    pkt = lambda x0, y0, n, m, f, r=5, q=18: "".join(kreis(x0+i*q+(j % 2)*q/2, y0+j*q*.86, r*(1-j/m*.7), f) for j in range(m) for i in range(n))
    def feld(d, inh): return in_form(pfad(d, "#000"), inh) + pfad(d, "none", f'stroke="{NACHT}" stroke-width="7" stroke-linejoin="round"')
    # Feld 1: Stadt bei Nacht
    s += feld("M22 22H280L250 214H22Z", rect(0, 0, 300, 230, "#3B2B63") + pkt(20, 26, 15, 6, "#4F3C80") + kreis(76, 72, 30, GELB_H) + "".join(rect(x, y, w, 200, f) + "".join(rect(x+8+i*15, y+12+j*22, 8, 12, GELB) for i in range(int((w-8)//15)) for j in range(6) if (i*3+j*2) % 5) for x, y, w, f in ((20, 130, 50, "#22366B"), (74, 96, 44, "#182850"), (122, 142, 54, "#22366B"), (180, 78, 46, "#182850"), (230, 120, 50, "#22366B"))))
    # Feld 2: Katze auf dem Baum
    ka = pfad("M-26 0C-34 -34 -14 -52 4 -52C26 -50 34 -26 28 0Z", ORANGE) + pfad("M-26 -60L-28 -92L-10 -78H10L28 -92L26 -60C26 -40 -26 -40 -26 -60Z", ORANGE) + kreis(-10, -62, 8, "#FFFDF6") + kreis(10, -62, 8, "#FFFDF6") + kreis(-10, -60, 4, NACHT) + kreis(10, -60, 4, NACHT) + ell(0, -46, 5, 6, "#7A2A2E") + band([(24, -6), (50, -10), (54, -40)], [11, 11, 5], ORANGE_D)
    s += feld("M302 22H598V214H272Z", rect(260, 10, 350, 220, "#8FD3CE") + pkt(300, 34, 18, 5, "#A9E0DB") + "".join(kreis(a, b, c, f) for a, b, c, f in ((560, 80, 80, GRUEN_D), (500, 60, 56, GRUEN), (590, 150, 60, GRUEN))) + band([(620, 170), (520, 168), (400, 178)], [30, 22, 8], BRAUN) + g(ka, 470, 168, .92) + pfad("M318 44H392C402 44 408 50 408 60V84C408 94 402 100 392 100H384L404 118L362 100H318C308 100 302 94 302 84V60C302 50 308 44 318 44Z", "#FFFDF6") + wort("!?", 356, 92, 52, ROT))
    # Feld 3: gelb mit Strahlen, der Held springt heraus
    st = "".join(pfad(f"M300 400L{300+600*cos(t):.0f} {400+600*sin(t):.0f}L{300+600*cos(t+.16):.0f} {400+600*sin(t+.16):.0f}Z", GELB) for t in [i*2*pi/20 for i in range(20)])
    s += feld("M22 236H598V498H22Z", rect(0, 220, 620, 300, GELB_H) + st + pkt(30, 440, 33, 5, ORANGE, 5) + wolke(120, 300, .8, "#FFFDF6", 1) + wolke(540, 440, .8, "#FFFDF6", 1))
    o += g(s, 190, 6, 1.02, -2.5)
    # Zackenblase WUMM
    zk = "".join(f"{'M' if i == 0 else 'L'}{(1.0 if i % 2 else .74)*158*cos(i*pi/13):.0f} {(1.0 if i % 2 else .7)*112*sin(i*pi/13):.0f}" for i in range(26)) + "Z"
    bumm = g(pfad(zk, NACHT, 'transform="translate(9 10)"') + pfad(zk, "#FFFDF6") + g(pfad(zk, ROT), 0, 0, .87) + g(wort("WUMM", 5, 6, 72, NACHT) + wort("WUMM", 0, 0, 72, GELB), 0, 24, 1, -5), 326, 424, 1, -6)
    # Heldin mit Umhang springt aus dem Rahmen
    um = pfad("M-40 -84C-110 -50 -170 40 -190 150C-150 120 -130 150 -110 176C-90 140 -60 150 -40 180C-20 140 10 130 34 140C60 60 60 -30 40 -84Z", ROT) + pfad("M40 -84C60 -30 60 60 34 140C10 130 -20 140 -40 180C-20 80 10 0 0 -84Z", ROT_D)
    he = um + pfad("M-46 20H46L52 60C54 84 34 96 30 120L22 176H-10L-6 96L-30 92L-66 140L-92 122L-56 58Z", NACHT) + pfad("M4 20H46L52 60C54 84 34 96 30 120L22 176H6Z", NACHT_D) + pfad("M-12 160H24L22 196C20 204 -20 206 -22 196C-22 188 -12 184 -12 176Z", ROT) + pfad("M-60 132L-86 112L-112 146C-116 156 -84 176 -78 166Z", ROT)
    he += mensch(0, 0, 1, 3, "schwarz", "locken", (TUERKIS, TUERKIS_D), ((-84, -20, -56, 22), (92, -122, 104, -196)), "lacht", .4)
    he += rect(-54, 28, 107, 16, GELB, 6) + rect(-13, 24, 26, 24, GELB_D, 5) + g(pfad("M0 -26L8 -8L27 -6L13 6L17 25L0 15L-17 25L-13 6L-27 -6L-8 -8Z", GELB), 0, -36, 1)
    ma = g(pfad("M-50 -18C-30 -26 30 -26 50 -18C52 4 28 16 6 6Q0 2 -6 6C-28 16 -52 4 -50 -18Z", ROT) + ell(-17, -4, 11, 9, "#FFFDF6") + ell(23, -4, 11, 9, "#FFFDF6") + kreis(-14, -3, 5, NACHT) + kreis(26, -3, 5, NACHT), 0, -146)
    return o + g(he + ma, 622, 300, 1.06, 14) + bumm
# Grußwörter in anderen Schriften als Pfade (DejaVu Sans Bold, freie Schrift), 100 hoch, mittig, Grundlinie 0: Привіт und مرحبا
GRUSS = {
    "ukr": "M-115.9 -72.9V0H-134.7V-58.7H-162.5V0H-181.2V-72.9ZM-80.9 -7.9V20.8H-98.3V-54.7H-80.9V-46.7Q-77.2 -51.5 -72.9 -53.7Q-68.5 -56 -62.7 -56Q-52.6 -56 -46.1 -48Q-39.6 -39.9 -39.6 -27.3Q-39.6 -14.6 -46.1 -6.6Q-52.6 1.4 -62.7 1.4Q-68.5 1.4 -72.9 -0.9Q-77.2 -3.1 -80.9 -7.9ZM-69.2 -43.3Q-74.9 -43.3 -77.9 -39.2Q-80.9 -35.1 -80.9 -27.3Q-80.9 -19.5 -77.9 -15.4Q-74.9 -11.3 -69.2 -11.3Q-63.6 -11.3 -60.7 -15.4Q-57.7 -19.5 -57.7 -27.3Q-57.7 -35.1 -60.7 -39.2Q-63.6 -43.3 -69.2 -43.3ZM26.5 -54.7V0H9V-29.1L-8.6 0H-26.8V-54.7H-9.3V-25.6L8.3 -54.7ZM69 -34.1Q72.1 -34.1 73.6 -35.3Q75.2 -36.6 75.2 -39Q75.2 -41.5 73.6 -42.7Q72.1 -43.9 69 -43.9H60.8V-34.1ZM69.6 -10.9Q73.5 -10.9 75.4 -12.5Q77.4 -14 77.4 -17.1Q77.4 -20.1 75.4 -21.6Q73.5 -23.1 69.6 -23.1H60.8V-10.9ZM43.3 -54.7H68.4Q80.5 -54.7 86 -51.2Q91.4 -47.8 91.4 -40.2Q91.4 -36.2 89.4 -33.4Q87.4 -30.6 83.6 -29.2Q88.5 -27.9 91.1 -24.4Q93.8 -20.8 93.8 -15.7Q93.8 -7.8 88.1 -3.9Q82.4 0 70.8 0H43.3ZM106.6 -54.7H124.1V0H106.6ZM106.6 -76H124.1V-61.7H106.6ZM132.9 -54.7H190V-43.9H170.2V0H152.7V-43.9H132.9Z",
    "arab": "M-128.9 -18.1Q-128.9 -18.1 -128.9 -76H-111.4V-22.2Q-111.4 -17 -109 -14.6Q-106.9 -12.5 -103.5 -12.5Q-103.5 -12.5 -98.8 -12.5Q-98.8 -12.5 -98.8 0Q-98.8 0 -116.2 0Q-122.4 0 -125.6 -4.5Q-128.9 -9.2 -128.9 -18.1ZM-83 10H-75.7V17.3H-83ZM-57.9 0Q-57.9 0 -70.2 0Q-75.6 0 -79.3 -5.3Q-83.1 0 -88.5 0Q-88.5 0 -100.7 0Q-100.7 0 -100.7 -12.5Q-100.7 -12.5 -95.9 -12.5Q-92.6 -12.5 -90.5 -14.6Q-88.1 -17 -88.1 -22.2Q-88.1 -22.2 -88.1 -29.3H-70.6V-22.2Q-70.6 -17 -68.2 -14.6Q-66 -12.5 -62.7 -12.5Q-62.7 -12.5 -57.9 -12.5Q-57.9 -12.5 -57.9 0ZM-16.6 -24.6Q-20.2 -25.8 -25.8 -26.6Q-30.3 -27.1 -37.9 -27.8Q-41.3 -28.1 -49.7 -27.6Q-49.7 -27.6 -49.7 -40.1Q-46.2 -40.4 -42.6 -40.5Q-30.7 -40.5 -21.4 -38.8Q-7.8 -36.3 3.9 -32.8Q3.9 -32.8 3.9 -20.3Q-0.5 -18.8 -6 -15.5Q-12.3 -11.8 -18.9 -7.3Q-24.5 -3.5 -34.9 -1.7Q-44.3 0 -53.6 0Q-53.6 0 -59.9 0Q-59.9 0 -59.9 -12.5Q-59.9 -12.5 -55 -12.5Q-44.9 -12.5 -38.2 -14.2Q-31.2 -15.9 -25.9 -19.3Q-21.2 -22.3 -16.6 -24.6ZM62.6 -1.3Q61.5 2.7 59.6 5.5Q53.4 14.7 42.6 19.5Q31.3 24.4 9 24.4Q9 24.4 9 11.9Q24.1 11.9 31.7 8.6Q39.2 5.3 43.1 0Q46.7 -4.9 46.6 -13.9Q46.6 -20.9 44 -26.9Q44 -26.9 61.5 -26.9Q62 -25.2 62.5 -23.6Q64.1 -17.5 67 -14.6Q69.1 -12.5 72.7 -12.5Q72.7 -12.5 76.3 -12.5Q76.3 -12.5 76.3 0Q76.3 0 70 0Q65.8 0 62.6 -1.3ZM112.2 -11.1Q113.9 -12.2 113.9 -13.6Q113.9 -15.6 112.8 -16.7Q112.5 -17 110.6 -18.3Q110.1 -18.7 108.1 -18.6Q106.6 -18.5 105.8 -17.5Q104.3 -15.9 104.1 -14.5Q103.9 -13.1 103.2 -12.1Q106.1 -10.2 109 -10.2Q110.9 -10.2 112.2 -11.1ZM89.2 -18.9Q90.9 -23.6 96.2 -27.9Q100 -31 107.7 -31Q115.5 -31 119.3 -29.2Q128.4 -25.1 129.6 -17Q130 -14.5 130 -12.1Q130 -5.2 125.2 -1.8Q119.3 2.3 109.6 2.3Q98.1 2.3 92.1 -0.9Q90.8 -1.6 90.5 -2.3Q87.3 0 82.3 0Q82.3 0 74.4 0Q74.4 0 74.4 -12.5Q74.4 -12.5 80.1 -12.5Q83.1 -12.5 85.8 -14.4Q88.1 -15.9 89.2 -18.9Z",
}

@bild("sachtexte", (420, 0, 540, 540))
def sachtexte():
    o = rect(0, 0, B, H, "#26405F") + "".join(rect(x, 0, 4, H, "#203753") for x in range(60, 960, 150))
    # Doppelseite von oben, füllt das Bild
    o += rect(40, 34, 900, 490, "#0F1C30", 14, 'opacity=".4"') + rect(24, 18, 912, 496, "#A33A2C", 14) + rect(480, 18, 456, 496, "#8A2D22", 14) + "".join(rect(928, 70+i*76, 26, 52, f, 6) for i, f in enumerate((ROT, ORANGE, GELB, GRUEN, BLAU)))
    o += rect(38, 28, 442, 476, "#FFFDF6", 8) + rect(480, 28, 442, 476, "#FBF3E2", 8)
    d, v = verlauf([(0, "#C9B48E", 0), (1, "#C9B48E", .6)], "waagerecht"); o += d + rect(420, 28, 60, 476, v); d, v = verlauf([(0, "#C9B48E", .7), (1, "#C9B48E", 0)], "waagerecht"); o += d + rect(480, 28, 60, 476, v)
    # links: Skelett eines Tyrannosaurus
    o += rect(62, 52, 384, 296, "#F4E2C0", 10) + in_form(rect(62, 52, 384, 296, "#000", 10), pfad("M40 306C160 292 320 312 470 296V360H40Z", "#E3C48E") + kreis(250, 180, 120, "#F9ECD2"))
    kn, ks = "#FFFDF6", "#C9A97A"
    def wirbel(p, r0, r1):
        q = ""
        for i, (x, y) in enumerate(p): r = r0+(r1-r0)*i/(len(p)-1); q += ell(x, y, r, r*.82, NACHT) 
        return q
    k = "#6B4A2E"
    schw = [(230+(-i)*15.5, 176+(-3*sin(i/10*pi)*4)-i*.2) for i in range(11)]
    wsl = [(230, 176), (246, 170), (262, 164), (278, 158), (294, 151), (308, 142), (319, 131), (328, 119)]
    o += band(schw + [(66, 166)], [17]+[15-i for i in range(10)]+[3], k) + "".join(linie(f"M{r_(x)} {r_(y-9)}l-5 {-13+i}", k, 5) for i, (x, y) in enumerate(schw[:9])) + "".join(linie(f"M{r_(x)} {r_(y+6)}l-6 {11-i}", k, 4) for i, (x, y) in enumerate(schw[1:8]))
    o += band(wsl, [18, 18, 18, 17, 16, 15, 14, 14], k) + "".join(linie(f"M{x} {y-9}l-4 -15", k, 6) for x, y in wsl[:-1]) + "".join(linie(f"M{x} {y+4}C{x+16} {y+26} {x+12} {y+l*.8} {x-8} {y+l}", k, 5.5) for x, y, l in ((254, 168, 44), (268, 163, 56), (282, 157, 60), (296, 150, 58), (307, 143, 48)))
    o += "".join(kreis(r_(x) and x, y, 2.6, "#F4E2C0") for x, y in wsl[1:]+schw[:7])
    o += pfad("M200 172C214 156 244 158 254 172C250 186 238 190 232 196L222 226L212 222L214 192C206 188 200 182 200 172Z", k)
    bein = lambda p, f, w: linie("M" + "L".join(f"{x} {y}" for x, y in p[:2]), f, w+3) + linie("M" + "L".join(f"{x} {y}" for x, y in p[1:3]), f, w) + linie("M" + "L".join(f"{x} {y}" for x, y in p[2:4]), f, w-1) + "".join(kreis(x, y, w*.72, f) for x, y in p[:3]) + linie(f"M{p[3][0]} {p[3][1]}l28 2M{p[3][0]} {p[3][1]}l24 -7M{p[3][0]} {p[3][1]}l-10 3", f, 6)
    o += bein([(234, 180), (262, 226), (238, 262), (254, 300)], "#93704C", 9) + bein([(226, 180), (232, 234), (196, 262), (208, 304)], k, 11)
    o += linie("M300 160L292 182L308 190M308 190l8 -4M308 190l6 6", k, 5.5)
    sk = "M320 122C316 94 330 78 352 78C382 76 412 88 424 104C428 114 424 122 414 122L352 126C344 134 328 134 320 122Z"
    o += pfad(sk, k) + ell(346, 98, 9, 8, "#F4E2C0") + pfad("M364 94L382 96L374 110L360 108Z", "#F4E2C0") + ell(400, 102, 7, 5, "#F4E2C0", 15) + pfad("M322 128L336 138C360 150 392 150 414 142L418 134L350 132Z", k) + "".join(pfad(f"M{a} 120l4 {l}l5 {-l}Z", kn) for a, l in ((358, 11), (369, 14), (380, 14), (391, 12), (402, 10))) + "".join(pfad(f"M{a} 136l4 -10l4 10Z", kn) for a in (364, 376, 388, 399))
    # Beschriftungslinien ohne Text
    o += "".join(linie(f"M{a} {b}L{c} {d_}", ROT, 3.5) + kreis(a, b, 6, ROT) + rect(e, d_-9, 58, 18, ROT_H, 5) for a, b, c, d_, e in ((410, 98, 410, 70, 376), (120, 166, 120, 104, 90), (232, 234, 316, 260, 316)))
    o += "".join(linie(f"M{116 if q < 2 else 68} {380+q*26}H{x}", "#B9AE98", 9) for q, x in enumerate((436, 420, 436, 380, 250))) + rect(62, 366, 38, 42, GRUEN, 6)
    # rechts: Vulkan im Querschnitt
    o += in_form(rect(504, 52, 396, 330, "#000", 10), rect(504, 52, 396, 330, "#A9D8EE") + "".join(kreis(a, b, c, f) for a, b, c, f in ((700, 66, 34, "#7D7C93"), (664, 52, 32, "#8F8EA5"), (742, 48, 40, "#6A6980"), (704, 98, 20, "#8F8EA5"), (786, 66, 26, "#8F8EA5")))
        + pfad("M504 240H900V390H504Z", "#C98A5E") + pfad("M504 276C640 262 760 290 900 270V390H504Z", "#A8653F") + pfad("M504 322C640 310 760 334 900 318V390H504Z", "#7F4630")
        + pfad("M520 244L672 116H732L884 244Z", "#8E6A5A") + pfad("M556 244L676 126H728L848 244Z", "#B98A6C") + pfad("M592 244L681 136H723L812 244Z", "#8E6A5A") + pfad("M630 244L686 146H718L774 244Z", "#B98A6C") + pfad("M732 116L884 244H812L716 116Z", "#1B2440", 'opacity=".14"')
        + pfad("M610 340C600 300 660 286 688 290L690 120H714L716 290C750 286 806 300 794 342C780 376 624 376 610 340Z", ROT_D) + pfad("M626 338C620 310 668 300 698 304L697 118H707L708 304C740 300 784 312 778 340C764 362 640 362 626 338Z", ORANGE) + ell(690, 338, 48, 15, GELB) + linie("M694 200L650 220M710 176L752 206", ROT_D, 9)
        + pfad("M668 118C660 140 650 150 640 176C652 172 664 152 678 146L690 120ZM736 118C746 146 760 156 770 188C756 182 744 160 728 146L716 120Z", ROT) + "".join(linie(q, ORANGE, 9) for q in ("M694 112C686 86 670 82 656 92", "M702 110V70", "M710 112C718 84 736 80 750 94")) + "".join(kreis(a, b, 6, GELB) for a, b in ((652, 100), (756, 104), (702, 62), (680, 72), (726, 70)))
        + laubbaum(532, 246, .24) + laubbaum(872, 246, .22) + laubbaum(556, 248, .18))
    o += "".join(kreis(a, b, 13, "#FFFDF6") + kreis(a, b, 7, NACHT) for a, b in ((594, 200), (832, 340), (702, 214)))
    # Säulendiagramm
    o += linie("M520 404V488H640", NACHT, 5) + "".join(rect(532+i*27, 486-h_, 19, h_, f, 2) for i, (h_, f) in enumerate(((34, BLAU), (58, GRUEN), (74, GELB), (46, ROT)))) + "".join(linie(f"M668 {412+q*24}H{x}", "#B9AE98", 9) for q, x in enumerate((894, 880, 890, 790)))
    # Hand zeigt auf den Vulkan
    o += licht(100, -40, "#FFFDF6", .22, 300, 800)
    ha = lambda f, dx: g(pfad("M-10 4C-10 -8 10 -8 11 4L14 74C30 62 48 72 50 84C66 80 78 92 76 106C92 106 98 118 94 134C88 170 74 190 70 214L66 330H-18L-22 230C-44 196 -50 160 -44 132C-40 120 -22 122 -20 140L-14 150Z", f), dx, 0)
    return o + g(f'<g opacity=".2">{ha("#1B2440", 12)}</g>' + ha(HAUT[2][0], 0) + linie("M16 92L18 128M50 92L48 130M75 112L70 138", HAUT[2][1], 4.5) + rect(-5, -1, 11, 13, "#F1C6A4", 5) + rect(-32, 262, 112, 120, GELB, 14) + rect(28, 262, 52, 120, GELB_D, 14), 806, 330, 1, -30)

@bild("medien", (210, 0, 540, 540))
def medien():
    o = rect(0, 0, B, H, "#F9BC5A") + "".join(f'<circle cx="480" cy="250" r="{r}" fill="{f}"/>' for r, f in ((420, "#FAC56C"), (320, "#FBD085"), (215, "#FCDDA3"))) + rect(0, 420, B, 130, "#B4502F") + rect(0, 420, B, 12, "#D9703F")
    # Klangband verbindet alles und wird zum Filmstreifen
    p = [(120, 220), (200, 120), (300, 100), (400, 150), (520, 200), (640, 120), (760, 90), (980, 150)]
    o += band(p, [20, 60, 62, 60, 60, 62, 62, 62], NACHT) + band(p, [8, 34, 36, 34, 34, 36, 36, 36], ROT_H)
    z = [];
    for i in range(1, len(p)-1):
        for j in range(4):
            t = j/4; a, b = p[i], p[i+1]; q0, q3 = p[i-1], p[min(i+2, len(p)-1)]; f = lambda k: .5*(2*a[k]+(b[k]-q0[k])*t+(2*q0[k]-5*a[k]+4*b[k]-q3[k])*t*t+(3*a[k]-q0[k]-3*b[k]+q3[k])*t**3); g_ = lambda k: .5*((b[k]-q0[k])+2*(2*q0[k]-5*a[k]+4*b[k]-q3[k])*t+3*(3*a[k]-q0[k]-3*b[k]+q3[k])*t*t)
            z.append((f(0), f(1), math.degrees(math.atan2(g_(1), g_(0)))))
    o += "".join(g(rect(-4, -27, 8, 7, "#FFF3DC", 2) + rect(-4, 20, 8, 7, "#FFF3DC", 2) + (rect(-2, -18, 4, 36, NACHT) if i % 2 else ""), x, y, 1, w) for i, (x, y, w) in enumerate(z))
    # Radio
    o += schatten(236, 474, 180, 15) + linie("M330 200L398 40", METALL_D, 7) + kreis(398, 40, 8, METALL) + linie("M110 214C110 168 340 168 340 214", BRAUN_D, 14) + rect(66, 208, 330, 262, TUERKIS_D, 34) + rect(66, 208, 316, 262, TUERKIS, 34) + rect(84, 226, 280, 226, CREME, 22)
    o += kreis(164, 356, 76, TUERKIS_D) + kreis(164, 356, 66, NACHT) + kreis(164, 356, 40, "#3C5597") + kreis(164, 356, 18, NACHT) + ell(140, 326, 18, 10, "#5C74B8", -40)
    o += rect(102, 240, 244, 34, "#FFD98A", 8) + "".join(linie(f"M{118+i*18} 246V{258 if i % 3 else 266}", BRAUN, 3) for i in range(13)) + rect(222, 238, 6, 38, ROT, 3) + kreis(302, 330, 29, ROT) + in_form(kreis(302, 330, 29, "#000"), rect(304, 290, 60, 90, ROT_D)) + linie("M302 330L288 312", CREME, 6) + "".join(rect(264+i*28, 384, 20, 46, f, 6) for i, f in enumerate((GELB, NACHT, NACHT))) + rect(100, 466, 40, 14, BRAUN_D, 4) + rect(310, 466, 40, 14, BRAUN_D, 4)
    # Filmklappe
    kl = rect(0, 0, 226, 150, NACHT, 10) + rect(150, 0, 76, 150, NACHT_D, 10) + "".join(linie(q, "#7F92C9", 5) for q in ("M18 62H208", "M18 102H208", "M92 62V102", "M154 62V102")) + in_form(rect(0, 0, 226, 34, "#000", 8), rect(0, 0, 226, 34, CREME) + "".join(pfad(f"M{a} 0h26l-20 34h-26Z", NACHT) for a in (22, 74, 126, 178, 230)))
    ar = in_form(rect(0, -36, 232, 34, "#000", 8), rect(0, -36, 232, 34, CREME) + "".join(pfad(f"M{a} -36h26l20 34h-26Z", NACHT) for a in (-14, 38, 90, 142, 194)))
    o += schatten(538, 476, 120, 11) + g(kl + g(ar, 4, 2, 1, -20) + kreis(10, 6, 7, METALL) + pfad("M52 112V142L78 127Z", GELB), 430, 324, .98, -3)
    # Tablet mit Bild und Lupe: stimmt das?
    tb = rect(-100, -140, 212, 290, "#1B2440", 20, 'opacity=".22"') + rect(-110, -150, 212, 290, NACHT, 20) + rect(-96, -132, 184, 254, "#EAF4FB", 8) + rect(-96, -132, 184, 34, BLAU, 8) + rect(-84, -124, 126, 18, "#FFFDF6", 9) + kreis(68, -115, 9, "#FFFDF6")
    hai = rect(-84, -86, 160, 116, "#BFE3F5", 6) + in_form(rect(-84, -86, 160, 116, "#000", 6), kreis(44, -60, 14, GELB) + pfad("M-84 6C-40 -8 20 10 76 -4V40H-84Z", GRUEN) + g(ell(0, 0, 40, 23, "#8FA6D6") + ell(34, -14, 19, 17, "#8FA6D6") + ell(26, -16, 12, 16, "#6C84BC") + band([(48, -10), (62, 0), (60, 18)], [11, 9, 6], "#8FA6D6") + "".join(rect(a, 12, 11, 20, "#6C84BC", 4) for a in (-26, -8, 10)) + kreis(40, -18, 3, NACHT) + pfad("M-8 -14C-34 -56 -54 -46 -62 -34C-46 -32 -40 -20 -26 -4Z", "#FFFDF6") + pfad("M4 -16C6 -56 -14 -62 -26 -56C-16 -46 -18 -26 -10 -8Z", "#DDE3F0"), -10, -20, .95))
    tb += hai + "".join(linie(f"M-80 {52+q*20}H{x}", "#B7C6DE", 8) for q, x in enumerate((70, 50, 10)))
    o += schatten(800, 482, 124, 12) + g(tb, 800, 326, 1.04, 7)
    lx, ly = 716, 366
    o += g(rect(60, -11, 116, 24, ROT, 11) + rect(60, 2, 116, 11, ROT_D, 6), lx, ly, 1, 118) + kreis(lx, ly, 56, "#FFFDF6", 'opacity=".9"') + wort("?", lx, ly+32, 92, ROT) + f'<circle cx="{lx}" cy="{ly}" r="57" fill="none" stroke="{METALL}" stroke-width="12"/>' + linie(f"M{lx+40} {ly-40}A57 57 0 0 1 {lx-40} {ly+40}", METALL_D, 12)
    no = lambda x, y, s, w, f: g(ell(0, 0, 11, 8, f, -20) + linie("M9 -3V-42L34 -50V-14", f, 5) + ell(25, -11, 11, 8, f, -20), x, y, s, w)
    return o + no(56, 150, 1.1, -10, NACHT) + no(560, 60, .9, 10, NACHT) + no(886, 40, .7, -6, NACHT)

@bild("nomen", (118, -120, 724, 760))
def nomen():
    o = himmel("#FFC4A8", "#FFE3C2", "#FFF3DC") + sonne(880, 84, 40) + wolke(110, 80, .8, "#FFFDF6") + wolke(600, 44, .6, "#FFFDF6") + wolke(340, -40, .8, "#FFFDF6")
    o += huegel(380, "#F2B795", 24, 1, 700) + "".join(laubbaum(a, b, c) for a, b, c in ((66, 440, .95), (900, 440, 1.05))) + rect(-60, 432, 1100, 300, "#D9A06A") + rect(-60, 432, 1100, 12, "#FFF3DC") + rect(-60, 520, 1100, 220, "#C98A55")
    def haus(x, t, f, d, h, dach, tier, ding):
        b = 214; q = schatten(x+14, 438, 126, 10) + rect(x-b/2, 176, b, 262, f) + rect(x+b*.24, 176, b*.26, 262, d)
        q += pfad({"spitz": f"M{x-126} 182L{x} 66L{x+126} 182Z", "stufe": f"M{x-118} 182V146H{x-82}V116H{x-46}V86H{x+46}V116H{x+82}V146H{x+118}V182Z", "rund": f"M{x-124} 182C{x-124} 96 {x-50} 78 {x} 78C{x+50} 78 {x+124} 96 {x+124} 182Z"}[dach], d) + (pfad({"spitz": f"M{x-126} 182L{x} 66L{x+30} 94L{x-60} 182Z", "stufe": f"M{x-118} 182V146H{x-82}V116H{x-46}V86H{x}V182Z", "rund": f"M{x-124} 182C{x-124} 96 {x-50} 78 {x} 78C{x-20} 100 {x-40} 140 {x-40} 182Z"}[dach], h))
        q += rect(x-88, 196, 118, 112, "#FFFDF6", 8) + in_form(rect(x-79, 205, 100, 94, "#000", 4), rect(x-79, 205, 100, 94, "#BFE3F5") + g(tier, x-29, 300, .86)) + rect(x-94, 304, 130, 13, "#FFFDF6", 4)
        q += rect(x+46, 214, 46, 58, "#FFFDF6", 5) + rect(x+52, 220, 34, 46, "#FFE3A3", 2) + rect(x+67, 220, 4, 46, "#FFFDF6")
        q += rect(x-90, 330, 126, 72, CREME, 10) + wort(t, x-27, 384, 66, d) + rect(x+46, 330, 48, 108, CREME, 8) + rect(x+72, 330, 22, 108, SAND, 8) + kreis(x+82, 388, 4, BRAUN) + rect(x+38, 432, 64, 10, "#EBD3B4", 3)
        return q + ding
    baer = kreis(-32, -78, 15, "#A5673F") + kreis(32, -78, 15, "#85502E") + ell(0, -4, 46, 30, "#85502E") + kreis(0, -46, 43, "#A5673F") + ell(0, -34, 20, 16, "#EBC79A") + ell(0, -42, 8, 6, "#3A2A2E") + kreis(-15, -54, 5, NACHT) + kreis(15, -54, 5, NACHT) + linie("M-8 -31Q0 -23 8 -31", "#3A2A2E", 3.5)
    kuh = ell(-45, -66, 19, 10, "#FFFDF6", 20) + ell(45, -66, 19, 10, "#E4DCD0", -20) + pfad("M-26 -84C-40 -92 -40 -106 -32 -110C-30 -98 -20 -94 -12 -90ZM26 -84C40 -92 40 -106 32 -110C30 -98 20 -94 12 -90Z", SAND) + ell(0, -4, 44, 28, "#FFFDF6") + pfad("M-34 -60C-34 -96 34 -96 34 -60L28 -20H-28Z", "#FFFDF6") + pfad("M8 -86C34 -84 36 -66 32 -44C16 -46 6 -62 8 -86Z", "#5A4650") + ell(0, -20, 32, 19, "#F4B8C0") + kreis(-11, -22, 4, "#C9727E") + kreis(11, -22, 4, "#C9727E") + kreis(-15, -56, 5, NACHT) + kreis(17, -56, 5, "#FFFDF6") + kreis(17, -56, 3.4, NACHT) + linie("M-10 -10Q0 -4 10 -10", "#C9727E", 3.5)
    schaf = ell(0, 0, 54, 30, "#FFFDF6") + "".join(kreis(a, b, 19, "#FFFDF6") for a, b in ((-34, -20), (34, -20), (-28, -72), (0, -84), (28, -72), (-42, -46), (42, -46))) + ell(-38, -46, 15, 8, "#5A4650", 24) + ell(38, -46, 15, 8, "#43333C", -24) + pfad("M-25 -66C-20 -80 20 -80 25 -66C28 -40 16 -14 0 -14C-16 -14 -28 -40 -25 -66Z", "#5A4650") + "".join(kreis(a, -76, 13, "#FFFDF6") for a in (-16, 0, 16)) + kreis(-10, -50, 5.5, "#FFFDF6") + kreis(10, -50, 5.5, "#FFFDF6") + kreis(-10, -49, 3, NACHT) + kreis(10, -49, 3, NACHT) + linie("M-6 -28Q0 -22 6 -28", "#FFFDF6", 3)
    ball = schatten(186, 492, 34, 6) + kreis(184, 462, 31, ROT) + in_form(kreis(184, 462, 31, "#000"), pfad("M150 452Q184 438 220 452V472Q184 458 150 472Z", "#FFFDF6") + ell(202, 480, 30, 26, "#1B2440", -40, 'opacity=".16"')) + ell(172, 444, 8, 5, "#FFC9BC", -35)
    blum = schatten(436, 494, 34, 6) + "".join(blume(436+a, 458, h, .6, f, GELB, 6, n) for a, h, f, n in ((-14, 46, "#F4A7B4", -14), (12, 54, "#FFFDF6", 14))) + pfad("M408 450H464L456 494H416Z", TUERKIS) + pfad("M440 450H464L456 494H440Z", TUERKIS_D) + rect(402, 444, 68, 12, "#3FA3A0", 4)
    auto = schatten(694, 494, 66, 7) + pfad("M634 482V462C636 450 650 448 662 446L678 424H714L732 446C748 448 754 454 754 466V482Z", GELB) + pfad("M700 424H714L732 446C748 448 754 454 754 466V482H700Z", GELB_D) + pfad("M674 446L684 431H694V446ZM701 446V431H711L722 446Z", "#BFE3F5") + "".join(kreis(a, 482, 13, NACHT) + kreis(a, 482, 5, METALL) for a in (660, 728)) + kreis(638, 466, 4, "#FFFDF6")
    o += rect(286, 62, 24, 90, BRAUN) + rect(300, 62, 10, 90, BRAUN_D)
    o += haus(236, "der", BLAU, BLAU_D, "#7FA5EC", "spitz", baer, ball) + haus(480, "die", ROT, ROT_D, ROT_H, "stufe", kuh, blum) + haus(724, "das", GRUEN, GRUEN_D, "#63BD86", "rund", schaf, auto)
    return o + "".join(kreis(a, b, c, "#FFFDF6", 'opacity=".85"') for a, b, c in ((300, 40, 9), (312, 22, 12), (330, 0, 16)))

@bild("satzarten", (112, -110, 736, 770))
def satzarten():
    o = himmel("#6BB4EE", "#B5DEF6", "#FFF0D2") + wolke(60, 200, .8) + wolke(900, 330, .8) + wolke(610, 380, .5) + wolke(350, 30, .6) + wolke(330, 370, .55)
    o += pfad("M0 440L110 356L220 430L340 346L470 440L620 352L760 436L870 366L960 430V700H0Z", "#A7C6E0") + huegel(462, "#9ED48A", 22, 1, 700) + "".join(laubbaum(a, b, c) for a, b, c in ((60, 486, .5), (120, 480, .36), (880, 476, .5))) + "".join(tanne(a, b, c) for a, b, c in ((820, 482, .34), (190, 476, .3)))
    o += huegel(506, "#6DBB62", 14, 2.4, 700)
    def ballon(x, y, s, f, d, h, z, za, w):
        hu = "M0 -128C80 -128 116 -72 112 -20C108 34 62 66 30 108H-30C-62 66 -108 34 -112 -20C-116 -72 -80 -128 0 -128Z"
        q = "".join(linie(f"M{a} 104L{b} 150", BRAUN_D, 3) for a, b in ((-26, -20), (26, 20), (-8, -7), (8, 7))) + pfad(hu, f) + in_form(pfad(hu, "#000"), pfad("M-62 -130C-104 -60 -84 40 -26 112H-6C-50 30 -54 -60 -30 -130Z", h) + pfad("M30 -130C54 -60 50 30 6 112H30C120 40 130 -60 62 -130Z", d) + pfad("M62 -130C104 -60 84 40 26 112H140V-130Z", d)) + ell(-62, -70, 12, 26, "#fff", 28, 'opacity=".4"')
        q += kreis(0, -28, 62, "#FFFDF6") + (wort(z, 0, 14, za, NACHT) if z != "." else kreis(0, -28, 25, NACHT)) + rect(-32, 102, 64, 12, d, 5) + pfad("M-25 148H25L20 188H-20Z", HOLZ) + pfad("M6 148H25L20 188H6Z", HOLZ_D) + rect(-29, 143, 58, 11, BRAUN, 5) + linie("M-22 164H22M-21 176H21", BRAUN, 2.5)
        return g(q, x, y, s, w)
    o += ballon(240, 238, .98, BLAU, BLAU_D, BLAU_H, ".", 0, -3) + ballon(480, 176, 1.12, GELB, GELB_D, GELB_H, "?", 122, 0) + ballon(722, 226, 1, ROT, ROT_D, ROT_H, "!", 118, 3)
    # Hase in der Gondel mit Fernrohr, Kinder winken
    o += g(ell(-7, -46, 6, 22, "#FFFDF6", -8) + ell(8, -46, 6, 22, "#E4DCD0", 10) + kreis(0, -18, 17, "#FFFDF6") + kreis(-6, -20, 2.6, NACHT) + kreis(6, -20, 2.6, NACHT) + ell(0, -13, 3.5, 2.6, "#E8798A"), 724, 372, .92)
    o += g(mensch(0, 0, 1, 3, "schwarz", "locken", (ROT, ROT_D), ((-88, -98, -104, -170), (72, -26, 62, 30)), "offen", .5, (NACHT, NACHT_D), neig=6), 366, 456, .46) + g(mensch(0, 0, 1, 0, "blond", "zoepfe", (LILA, LILA_D), ((-72, -26, -62, 30), (88, -98, 104, -170)), "lacht", .4, (BLAU, BLAU_D), neig=5), 430, 462, .43)
    return o + "".join(linie(f"M{a} {b}q8 -9 16 0q8 -9 16 0", NACHT, 4) for a, b in ((596, 84), (100, 90), (840, 130))) + "".join(blume(a, b, c, .6, f, m) for a, b, c, f, m in ((600, 540, 50, ROT, GELB), (240, 544, 50, "#FFFDF6", GELB), (780, 544, 54, LILA_H, GELB), (80, 542, 50, ROT, GELB))) + gras(540, 542, .8) + gras(860, 540, 1)

def giraffe(x, y, s, hals, kopf, w=0):
    """Giraffe nach rechts, Füße auf y; hals = Punkte ab Schulter (lokal), kopf = (x, y) Kopfansatz"""
    f, d, m = "#F6BE4F", "#DE9A2C", "#A8582A"
    bn = lambda p, c, b: band(p, b, c) + pfad(f"M{p[-1][0]-10} {p[-1][1]-10}H{p[-1][0]+9}L{p[-1][0]+12} {p[-1][1]+4}H{p[-1][0]-12}Z", BRAUN_D)
    o = schatten(6, 2, 120, 9) + band([(-78, -196), (-104, -160), (-100, -116)], [9, 7, 4], d) + ell(-100, -104, 8, 16, BRAUN_D)
    o += bn([(-48, -150), (-52, -80), (-46, -6)], d, [38, 19, 15]) + bn([(56, -150), (58, -80), (54, -6)], d, [36, 18, 15])
    hb = band(hals, [74, 52, 42, 36, 32][:len(hals)], f); o += in_form(band(hals, [74, 52, 42, 36, 32][:len(hals)], "#000"), rect(-400, -900, 1, 1, f)) + band([(a-7, b-3) for a, b in hals], [70, 58, 46, 42, 38][:len(hals)], BRAUN) + hb
    kp = "M-86 -186C-84 -226 -30 -224 14 -232C60 -240 84 -214 82 -178C80 -140 40 -130 0 -132C-50 -132 -88 -140 -86 -186Z"
    o += bn([(-66, -160), (-76, -84), (-72, -4)], f, [46, 22, 17]) + bn([(66, -160), (74, -84), (72, -4)], f, [42, 21, 17]) + pfad(kp, f) + in_form(pfad(kp, "#000"), pfad("M-90 -150C-30 -130 40 -140 90 -176V-120H-90Z", d))
    fl = lambda a, b, r, t: pfad("M" + "L".join(f"{r_(a+r*(.8+.2*((i*7)%3))*cos(i*pi/3+t))} {r_(b+r*(.8+.2*((i*5)%3))*.9*sin(i*pi/3+t))}" for i in range(6)) + "Z", m)
    o += in_form(pfad(kp, "#000"), "".join(fl(a, b, r, t) for a, b, r, t in ((-62, -196, 17, 0), (-26, -204, 18, .5), (-46, -164, 14, .2), (10, -206, 16, .9), (-10, -170, 15, .3), (28, -174, 15, .6), (48, -212, 15, .1), (60, -178, 13, .4), (-78, -160, 11, 0))))
    pk = []
    for i in range(len(hals)-1):
        for t in (.12, .45, .78): pk.append((hals[i][0]+(hals[i+1][0]-hals[i][0])*t, hals[i][1]+(hals[i+1][1]-hals[i][1])*t))
    o += in_form(band(hals, [74, 52, 42, 36, 32][:len(hals)], "#000"), "".join(fl(a+(9 if i % 2 else -9), b, 13-i*.45, i*.4) for i, (a, b) in enumerate(pk)))
    kf = "M-24 -20C-20 -44 14 -46 34 -34C54 -24 84 -18 90 -4C92 10 78 18 62 16C36 18 10 26 -10 16C-24 8 -28 -4 -24 -20Z"
    h = linie("M-2 -36L-8 -62M12 -38L10 -64", d, 7) + kreis(-8, -66, 7, BRAUN_D) + kreis(10, -68, 7, BRAUN_D) + ell(-32, -30, 20, 9, d, 20) + pfad(kf, f) + in_form(pfad(kf, "#000"), pfad("M58 -40C50 -10 58 10 66 30H110V-40Z", "#FBE3BC") + pfad("M-30 14C0 6 40 12 90 2V30H-30Z", d, 'opacity=".5"')) + kreis(80, -5, 2.8, BRAUN_D) + linie("M84 8Q72 13 60 9", BRAUN, 3.5) + ell(14, -18, 6, 7.5, NACHT) + kreis(12, -21, 2.3, "#fff") + linie("M4 -28Q12 -34 21 -28", BRAUN_D, 3)
    return g(o + g(h, kopf[0], kopf[1], 1, w), x, y, s)

@bild("adjektive", (84, -190, 780, 830))
def adjektive():
    o = himmel("#FF9E6B", "#FFC97E", "#FFEBB4") + schein(300, 210, 330, "#FFF6D0", .8) + kreis(300, 210, 104, "#FFF3C4") + wolke(110, 90, .7, "#FFE9D2", .8) + wolke(420, 60, .5, "#FFE9D2", .8)
    o += pfad("M0 360L130 330L260 352L420 318L600 350L760 326L960 356V540H0Z", "#E88F5C") + huegel(400, "#E7A24A", 16, 1)
    def akazie(x, y, s, f, d): return g(schatten(0, 0, 40, 5) + linie("M0 0C4 -30 -4 -50 0 -76M0 -50L-34 -92M0 -60L30 -96", BRAUN, 9) + ell(-6, -104, 92, 22, d) + ell(-20, -114, 70, 20, f) + ell(36, -122, 50, 16, f), x, y, s)
    o += akazie(90, 414, .9, "#7FA64A", "#5F8638") + akazie(886, 402, .7, "#7FA64A", "#5F8638") + pfad("M0 452C240 420 700 430 960 456V760H0Z", "#D98A34")
    o += giraffe(158, 500, .5, [(56, -196), (90, -262), (112, -322)], (114, -334))
    o += giraffe(366, 506, .74, [(56, -196), (92, -290), (120, -400)], (122, -414))
    o += giraffe(630, 514, .97, [(56, -196), (92, -300), (112, -396), (120, -432)], (122, -444), 4)
    # Madenhacker sitzt auf dem Rücken der größten
    o += g(linie("M-4 -6V2M6 -6V2", BRAUN_D, 3.5) + pfad("M-44 -6L-20 -24C-10 -46 20 -48 26 -28C28 -12 14 -2 0 -2C-14 -2 -24 0 -44 -6Z", "#5C8BE4") + pfad("M-30 -14C-14 -34 4 -30 8 -20C0 -8 -16 -6 -30 -14Z", BLAU_D) + kreis(14, -32, 3, NACHT) + pfad("M25 -34L42 -28L25 -24Z", ROT), 584, 295, .9)
    # Meterstab: Striche ohne Zahlen
    mess, o = o, ""
    o += schatten(866, 512, 26, 5) + rect(846, 30, 30, 482, "#FFFDF6", 5) + rect(864, 30, 12, 482, SAND, 5) + "".join(rect(846, 500-i*23, 22 if i % 5 == 0 else 12, 4, ROT if i % 5 == 0 else NACHT) for i in range(1, 21)) + pfad("M836 34H886L861 8Z", ROT)
    o = mess + g(o, 48, 0)
    return o + "".join(gras(a, 536, b, "#B06A22") for a, b in ((50, 1.1), (268, .9), (480, 1), (780, 1), (930, 1.2)))

@bild("wortfamilien", (150, -80, 660, 700))
def wortfamilien():
    o = himmel("#BFE4F7", "#E8F4F0", "#FFF3DC") + sonne(110, 90, 40) + wolke(880, 90, .7) + wolke(70, 230, .5) + huegel(420, "#B9DFA0", 24, 1) + "".join(tanne(a, b, c, "#7FBF8E", "#64A87A") for a, b, c in ((70, 428, .5), (900, 418, .6), (850, 424, .4)))
    o += pfad("M0 470C260 430 700 430 960 472V760H0Z", "#6DBB62") + schatten(490, 492, 250, 18)
    # Stamm mit Wurzeln
    st = "M372 496C402 470 396 420 392 330H568C564 420 558 470 588 496C620 506 640 508 660 520H560C540 514 520 520 500 522C470 518 440 516 410 522H300C320 508 344 504 372 496Z"
    kr = ((480, 150, 150), (300, 170, 118), (660, 170, 118), (210, 260, 90), (750, 260, 90), (390, 90, 100), (570, 90, 100), (330, 290, 84), (630, 290, 84), (480, 270, 110))
    o += pfad(st, BRAUN) + in_form(pfad(st, "#000"), pfad("M520 320C540 400 510 460 540 530H680V320Z", BRAUN_D) + "".join(linie(q, "#74412A", 5) for q in ("M412 350C416 400 410 440 396 480", "M548 350C544 400 550 440 566 484")))
    fo = "".join(kreis(a, b, r, "#000") for a, b, r in kr); o += fo.replace("#000", GRUEN) + in_form(fo, "".join(kreis(a+r*.35, b+r*.45, r*.9, "#358F60") for a, b, r in kr[:5]) + pfad("M640 60C800 160 760 340 560 400H900V60Z", GRUEN_D, 'opacity=".75"') + "".join(ell(a, b, 42, 20, "#63BD86", -28) for a, b in ((330, 40), (220, 118), (150, 212), (510, 26))))
    o += pfad("M392 402C396 380 392 350 388 326L330 270L346 262L410 316L440 250H458L446 330H512L500 250H518L550 316L614 262L630 270L572 326C568 350 564 380 568 402Z", BRAUN) + pfad("M512 330L500 250H518L550 316L614 262L630 270L572 326C568 350 564 380 568 402H530Z", BRAUN_D)
    o += wort("fahr", 483, 446, 78, "#4A2616") + wort("fahr", 480, 443, 78, CREME)
    # Früchte: Dinge mit „fahr“
    def frucht(x, y, r, f, inh, st_=1): return linie(f"M{x} {y-r-14}V{y-r+4}", BRAUN_D, 6) + kreis(x+5, y+7, r, "#14503C", 'opacity=".35"') + kreis(x, y, r, f) + kreis(x, y, r-8, "#FFFDF6") + in_form(kreis(x, y, r-8, "#000"), g(inh, x, y, st_))
    rad = "".join(f'<circle cx="{a}" cy="16" r="22" fill="none" stroke="{NACHT}" stroke-width="6"/>' for a in (-30, 32)) + linie("M-30 16L-10 -16H22M-30 16H-2L22 -16M32 16L18 -26M-10 -16L-2 16M-14 -26L-10 -16", ROT, 6) + linie("M-22 -27H-6M18 -26H32", NACHT, 6)
    faehre = rect(-80, 18, 160, 60, "#5FB4E5") + pfad("M-54 2H54L42 28H-42Z", ROT) + rect(-34, -20, 60, 22, "#FFFDF6") + rect(-34, -20, 60, 22, METALL) + "".join(rect(a, -14, 10, 9, BLAU_D) for a in (-28, -12, 4)) + rect(-14, -40, 16, 20, GELB) + rect(-14, -40, 16, 6, NACHT) + linie("M-60 34Q-50 28 -40 34T-20 34T0 34T20 34T40 34T60 34", "#FFFDF6", 5)
    karte = g(pfad("M-46 -26H46V-8A9 9 0 0 0 46 10V28H-46V10A9 9 0 0 0 -46 -8Z", GELB) + pfad("M16 -26H46V-8A9 9 0 0 0 46 10V28H16Z", GELB_D) + linie("M14 -20V24", "#FFFDF6", 4, 'stroke-dasharray="1 9"') + rect(-34, -14, 36, 16, BLAU_D, 4) + kreis(-26, 6, 5, NACHT) + kreis(-6, 6, 5, NACHT) + rect(-30, -10, 9, 7, "#BFE3F5") + rect(-18, -10, 9, 7, "#BFE3F5"), 0, 0, 1, -10)
    stuhl_ = rect(-36, -48, 72, 100, "#8FA6D6") + rect(-28, -34, 56, 84, "#DDE6F6") + rect(-2, -34, 4, 84, "#8FA6D6") + pfad("M-12 -10L-16 -2H-8ZM12 6L8 -2H16Z", NACHT) + rect(-28, -46, 56, 8, NACHT, 3) + pfad("M-6 -39L0 -45L6 -39Z", GELB) + mensch(0, 24, .27, 3, "schwarz", "kurz", (ROT, ROT_D), None, "lacht", 0, (NACHT, NACHT_D))
    auto = rect(-80, 26, 160, 50, "#C9D0DC") + pfad("M-52 24V6C-50 -4 -38 -6 -28 -8L-14 -32H24L42 -8C52 -6 56 0 56 10V24Z", GRUEN) + pfad("M-18 -8L-7 -25H2V-8ZM8 -8V-25H20L31 -8Z", "#D9F0FA") + kreis(18, -13, 6, HAUT[1][0]) + pfad("M10 -15A8 8 0 0 1 26 -15Z", HAAR["rot"][0]) + "".join(kreis(a, 24, 11, NACHT) + kreis(a, 24, 4.5, METALL) for a in (-28, 32))
    o += frucht(480, 116, 82, ROT, rad, 1.15) + frucht(300, 130, 70, GELB, faehre, 1) + frucht(662, 130, 70, BLAU, karte, 1) + frucht(228, 278, 64, LILA, stuhl_, .94) + frucht(736, 278, 64, ORANGE, auto, .92)
    # Eichhörnchen
    o += g(schatten(0, 1, 34, 5) + band([(22, -6), (54, -18), (56, -60), (36, -84), (22, -72)], [16, 28, 36, 28, 10], "#B4552A") + pfad("M-20 0C-28 -34 -8 -54 10 -48C30 -40 30 -10 24 0Z", "#D0693A") + ell(-8, -18, 10, 16, "#FBE3BC") + kreis(-10, -62, 18, "#D0693A") + pfad("M-16 -76L-14 -96L-2 -78Z", "#D0693A") + kreis(-17, -65, 3.2, NACHT) + ell(-28, -60, 4, 3, BRAUN_D) + ell(-24, -34, 8, 10, HOLZ) + pfad("M-33 -38C-32 -48 -16 -48 -15 -38Z", BRAUN_D) + linie("M-4 -36L-18 -32", "#B4552A", 7) + ell(-6, -1, 16, 6, "#B4552A"), 760, 506, .95)
    return o + blume(150, 530, 60, .7, ROT, GELB) + blume(196, 536, 50, .6, "#FFFDF6", GELB) + gras(90, 534) + gras(870, 532, 1.1) + blume(910, 536, 54, .7, LILA_H, GELB)

@bild("pronomen", (108, -120, 742, 790))
def pronomen():
    o = rect(-100, -200, 1200, 1000, "#5E4A86") + "".join(rect(-60+i*110-(j % 2)*55, -170+j*56, 104, 50, ("#66518F", "#6E5998", "#624D8B")[(i*3+j) % 3], 4) for j in range(12) for i in range(11))
    # Fenster und Wappenfahnen
    def bogen(x): return pfad(f"M{x-46} 250V110A46 46 0 0 1 {x+46} 110V250Z", "#43336A") + pfad(f"M{x-36} 250V112A36 36 0 0 1 {x+36} 112V250Z", "#FFC98A") + in_form(pfad(f"M{x-36} 250V112A36 36 0 0 1 {x+36} 112V250Z", "#000"), kreis(x+10, 160, 22, "#FFF0C4") + pfad(f"M{x-40} 210L{x-10} 186L{x+14} 210L{x+40} 194V252H{x-40}Z", "#C97A6A")) + rect(x-3, 74, 6, 176, "#43336A") + rect(x-54, 248, 108, 12, "#8A76B4", 4)
    o += bogen(60) + bogen(900) + "".join(schein(x, 110, 110, "#FFC75A", .55) + rect(x-6, 130, 12, 50, BRAUN_D, 4) + pfad(f"M{x} 78C{x-22} 104 {x-20} 130 {x} 134C{x+20} 130 {x+22} 104 {x} 78Z", ORANGE) + pfad(f"M{x} 98C{x-11} 114 {x-10} 128 {x} 130C{x+10} 128 {x+11} 114 {x} 98Z", GELB) for x in (360, 600))
    o += rect(-100, 440, 1200, 400, "#3B2B63") + pfad("M330 440H630L760 800H200Z", ROT_D) + pfad("M350 440H610L720 800H240Z", ROT)
    def karte(x, y, t, f, d, w, hl, hr):
        return g(rect(-82, -58, 176, 140, "#1B1440", 14, 'opacity=".3"') + rect(-90, -68, 180, 140, "#FFFDF6", 14) + rect(-80, -58, 160, 120, f, 9) + pfad("M80 -58V62H-30Z", d) + wort(t, 0, 34, 104, "#FFFDF6"), x, y, 1, w) + "".join(kreis(a, b, 15, c) for a, b, c in ((x-90, y+12, hl), (x+90, y+12, hr)))
    # Ritter
    o += "".join(schatten(x, 512, 90, 12, deck=.3) for x in (212, 480, 752))
    o += mensch(212, 340, 1.02, 2, "braun", "kurz", (METALL, METALL_D), ((-90, -16, -66, 26), (90, -16, 66, 26)), "lacht", .3, ("#8794A8", "#69768C"))
    o += g(pfad("M-66 26C-82 -98 82 -98 66 26L44 44V-8C44 -34 -44 -34 -44 -8V44Z", METALL) + pfad("M18 -72C62 -56 72 -20 66 26L44 44V-8C44 -22 32 -28 16 -30Z", METALL_D) + pfad("M-58 -34H58V-22H-58Z", "#A9B4C2") + pfad("M0 -66C-10 -110 30 -130 70 -112C52 -108 58 -92 40 -92C46 -78 20 -80 8 -64Z", ROT) + kreis(-54, -8, 6, "#A9B4C2") + kreis(54, -8, 6, "#8794A8"), 212, 191, 1.02)
    o += pfad("M150 250L166 238H258L274 250L262 268H162Z", "#A9B4C2") + karte(212, 372, "er", BLAU, BLAU_D, -3, METALL_D, "#A9B4C2")
    # Königin
    o += pfad("M400 250C370 330 356 430 350 512H610C604 430 590 330 560 250Z", GELB_D) + mensch(480, 340, 1.02, 4, "schwarz", "lang", (LILA_H, "#9A82C4"), ((-90, -16, -66, 40), (90, -16, 66, 40)), "lacht", 0)
    o += pfad("M422 372H538C560 420 570 470 576 512H384C390 470 400 420 422 372Z", LILA_H) + pfad("M500 372H538C560 420 570 470 576 512H512C516 460 510 410 500 372Z", "#9A82C4") + "".join(kreis(480+34*cos(t), 238+18*sin(t), 6, "#FFFDF6") for t in [i*pi/8 for i in range(9)])
    o += g(pfad("M-46 0L-54 -54L-26 -30L0 -66L26 -30L54 -54L46 0Z", GELB) + pfad("M0 -66L26 -30L54 -54L46 0H8Z", GELB_D) + "".join(kreis(a, b, 6, c) for a, b, c in ((-54, -56, ROT), (0, -68, ROT), (54, -56, ROT))) + "".join(kreis(a, -11, 5, c) for a, c in ((-24, "#FFFDF6"), (0, ROT), (24, "#FFFDF6"))), 480, 142, 1) + karte(480, 382, "sie", ROT, ROT_D, 0, HAUT[4][0], HAUT[4][1])
    # Gespenst
    ge = "M652 330C640 190 690 112 752 112C814 112 864 190 852 330L862 492C846 514 830 490 814 500C798 520 782 494 766 502C750 520 734 494 718 502C702 518 690 494 676 502C664 508 646 508 644 492Z"
    o += schein(752, 300, 230, "#D9E6FF", .4) + pfad(ge, "#FFFDF6") + in_form(pfad(ge, "#000"), pfad("M790 100C850 200 800 380 830 520H900V100Z", "#CFD6EE")) + ell(730, 196, 11, 15, NACHT) + ell(778, 196, 11, 15, NACHT) + kreis(726, 190, 4, "#fff") + kreis(774, 190, 4, "#fff") + pfad("M732 226H776C774 256 734 256 732 226Z", "#7A2A2E") + ell(754, 243, 11, 6, ROT_H) + ell(706, 220, 12, 7, "#F4A7B4") + ell(802, 220, 12, 7, "#F4A7B4")
    return o + linie("M672 340Q650 360 660 384M832 340Q856 360 844 384", "#E4E9F6", 26) + karte(752, 372, "es", GRUEN, GRUEN_D, 3, "#FFFDF6", "#CFD6EE") + g(maus(0, 0, 1, False), 344, 524, .4)

def katze(x, y, s=1, f=ORANGE, d=ORANGE_D, art="sitzt", hell="#FFF3E2", kopfw=0):
    """Katze von vorn: sitzt, liegt oder nur Kopf mit Pfoten über einer Kante (y = Kante)"""
    kp = g(pfad("M-34 -14L-36 -56L-12 -36H12L36 -56L34 -14C36 22 16 30 0 30C-16 30 -36 22 -34 -14Z", f) + pfad("M-30 -30L-31 -46L-19 -34Z", "#F4B8C0") + pfad("M30 -30L31 -46L19 -34Z", "#E39AA6") + in_form(pfad("M-34 -14L-36 -56L-12 -36H12L36 -56L34 -14C36 22 16 30 0 30C-16 30 -36 22 -34 -14Z", "#000"), pfad("M12 -60C26 -20 20 10 6 34H50V-60Z", d) + ell(0, 18, 17, 12, hell)) + ell(-14, -5, 6, 8, "#22301C") + ell(14, -5, 6, 8, "#22301C") + kreis(-16, -8, 2.2, "#fff") + kreis(12, -8, 2.2, "#fff") + pfad("M-5 6H5L0 12Z", "#E8798A") + linie("M0 12V15M-7 17Q-3 22 0 16Q3 22 7 17", BRAUN_D, 2.5) + linie("M-20 10L-44 6M-20 15L-42 18M20 10L44 6M20 15L42 18", hell, 2.2), 0, 0, 1, kopfw)
    if art == "sitzt": o = schatten(4, 0, 50, 7) + band([(30, -8), (66, -10), (74, -44), (60, -64)], [16, 18, 16, 8], d) + in_form(pfad("M-36 0C-48 -50 -30 -92 0 -94C30 -92 48 -50 36 0Z", "#000"), rect(-60, -100, 120, 110, f) + rect(12, -100, 60, 110, d) + ell(0, -52, 17, 34, hell)) + ell(-15, -5, 15, 9, f) + ell(15, -5, 15, 9, d) + g(kp, 0, -108)
    elif art == "liegt": o = schatten(10, 0, 92, 8) + band([(80, -14), (112, -6), (96, 2), (50, 0)], [18, 16, 14, 8], d) + in_form(pfad("M-60 0C-70 -50 -10 -66 40 -60C90 -54 104 -20 94 0Z", "#000"), rect(-100, -90, 220, 100, f) + ell(40, 2, 80, 26, d)) + ell(-50, -6, 26, 10, f) + g(kp, -52, -42)
    else: o = g(kp, 0, -26) + ell(-30, 2, 13, 15, f) + ell(30, 2, 13, 15, d) + linie("M-34 8V13M-27 8V13M26 8V13M33 8V13", d, 2.5)
    return g(o, x, y, s)

@bild("kleine-wortarten", (390, 0, 540, 540))
def kleinewort():
    o = rect(0, 0, B, H, "#8CCBD6") + "".join(rect(x, 0, 30, H, "#97D3DD") for x in range(0, 960, 60)) + licht(150, -30, "#FFFDF6", .45, 280, 700) + rect(0, 420, B, 130, "#C98A5E") + rect(0, 408, B, 14, "#FFFDF6") + "".join(linie(q, "#B5764B", 3) for q in ("M0 458H960", "M0 504H960", "M200 422V458", "M620 422V458", "M420 458V504", "M800 458V504", "M120 504V540", "M560 504V540"))
    # Bild und Lampe
    o += rect(60, 60, 150, 116, "#FFFDF6", 6) + in_form(rect(72, 72, 126, 92, "#000"), rect(72, 72, 126, 92, "#FFE3A3") + g(pfad("M-52 0C-30 -34 20 -36 44 0C20 34 -30 32 -52 0Z", BLAU) + pfad("M36 0L70 -26V26Z", BLAU_D) + auge(-30, -6, 5), 130, 118, .8)) + g(linie("M430 0V46", NACHT, 5) + pfad("M396 46H464L500 104H360Z", GELB) + pfad("M438 46H464L500 104H450Z", GELB_D) + ell(430, 104, 70, 9, "#FFF6D0") + schein(430, 130, 150, "#FFF6D0", .4), -110, 0)
    # Teppich und Tisch
    o += ell(420, 494, 330, 34, ROT_D) + ell(420, 490, 330, 34, ROT) + ell(420, 490, 270, 25, "#F7A48F") + ell(420, 490, 230, 19, ROT)
    o += "".join(rect(x, 300, 26, 190, d) + rect(x, 300, 14, 190, h) for x, h, d in ((196, HOLZ, HOLZ_D), (600, HOLZ, HOLZ_D))) + rect(168, 274, 490, 30, HOLZ_H, 8) + rect(168, 290, 490, 14, HOLZ, 6) + rect(196, 304, 430, 24, HOLZ_D)
    # auf, unter, neben, in, hinter
    o += katze(500, 276, 1.12, ORANGE, ORANGE_D, "sitzt", kopfw=-4) + katze(490, 488, 1.02, "#5A5A72", "#43435A", "liegt", "#D9DCE8")
    o += g(schatten(554, 276, 40, 5) + pfad("M524 220H578V262C578 272 572 276 564 276H538C530 276 524 272 524 262Z", "#FFFDF6") + pfad("M556 220H578V262C578 272 572 276 564 276H556Z", "#DDE3F0") + linie("M578 230C602 230 602 262 576 260", "#DDE3F0", 8) + rect(524, 238, 54, 10, BLAU), -210, 0)
    # Kiste rechts
    k = "M690 356H902L890 500H702Z"
    o += ell(800, 502, 130, 14, "#5F3522", 0, 'opacity=".35"') + pfad("M690 356L716 334H878L902 356Z", BRAUN_D) + pfad("M716 334L700 296L664 330L690 356ZM878 334L900 292L934 326L902 356Z", HOLZ_H) + katze(796, 352, 1.12, "#FFFDF6", "#E0D6CA", "kopf", "#FBE3DC", 5)
    o += pfad(k, HOLZ) + in_form(pfad(k, "#000"), rect(822, 340, 100, 180, HOLZ_D) + rect(782, 340, 28, 180, HOLZ_H)) + g(ell(0, 0, 13, 15, "#FFFDF6"), 762, 362) + g(ell(0, 0, 13, 15, "#E0D6CA"), 830, 362) + linie("M757 368V374M766 368V374M825 368V374M834 368V374", "#C9BBAA", 2.5) + pfad("M716 440C710 430 716 418 726 424C736 418 742 430 736 440L726 450Z", ROT)
    # neben dem Tisch: Pflanze mit kleiner Katze dahinter
    o += katze(92, 408, .92, "#A5673F", "#85502E", "kopf", "#F1DDC4", -5) + schatten(96, 502, 62, 9) + pfad("M48 420H144L134 500H58Z", BLAU) + pfad("M106 420H144L134 500H100Z", BLAU_D) + rect(40, 410, 112, 20, BLAU_H, 6) + ell(64, 420, 12, 14, "#A5673F") + ell(118, 420, 12, 14, "#85502E")
    o += "".join(blatt(x, 412, l, 13, w, *c) for x, l, w, c in ((46, 120, -112, (GRUEN, GRUEN_D)), (44, 96, -140, (GRUEN_D, "#1C5C48")), (146, 124, -66, (GRUEN, GRUEN_D)), (148, 96, -40, (GRUEN_D, "#1C5C48"))))
    # Wollknäuel mit Faden
    return o + linie("M326 518Q250 540 206 510", GELB_D, 5) + g(schatten(540, 524, 28, 5) + kreis(536, 504, 24, GELB) + in_form(kreis(536, 504, 24, "#000"), linie("M512 500Q536 480 562 502M514 514Q540 494 562 516M524 484Q520 508 534 530M544 480Q546 506 552 526", GELB_D, 4)), -210, 0) + g(maus(0, 0, 1, False), 250, 274, .5)

@bild("satzglieder", (212, 0, 540, 540))
def satzglieder():
    o = rect(0, 0, B, H, "#FBD9C6") + licht(120, -40, "#FFFDF6", .6, 300, 720) + rect(0, 384, B, 170, "#E8A878") + rect(0, 374, B, 12, "#FFFDF6") + "".join(linie(f"M0 {y}H960", "#DB9866", 3) for y in (430, 520))
    o += "".join(wolke(a, b, c, "#FFFDF6", .55) for a, b, c in ((92, 84, .9), (430, 150, .7), (880, 236, .6)))
    # Tauschpfeile hinter dem Zug
    pf = lambda d, f: linie(d, f, 13)
    o += pf("M306 214C330 60 520 20 622 58M622 58L592 32M622 58L588 76", ROT_H)
    # Bauklötze und Haus im Hintergrund
    o += rect(38, 300, 66, 76, GELB, 4) + rect(84, 300, 20, 76, GELB_D, 4) + rect(108, 320, 56, 56, BLAU, 4) + rect(148, 320, 16, 56, BLAU_D, 4) + pfad("M34 300L71 256L108 300Z", GRUEN) + pfad("M71 256L108 300H78Z", GRUEN_D)
    # Schienen
    o += ell(480, 494, 500, 18, "#7A4726", 0, 'opacity=".25"') + "".join(rect(x, 480, 18, 22, BRAUN, 3) for x in range(-6, 970, 44)) + rect(-10, 476, 990, 8, METALL_D) + rect(-10, 476, 990, 3, "#FFFDF6")
    ra = lambda x, r=24: kreis(x, 478-r, r, NACHT) + kreis(x, 478-r, r*.62, METALL) + kreis(x, 478-r, r*.25, ROT)
    # Lok fährt nach links
    o += pfad("M36 444L10 474H64Z", NACHT) + rect(34, 336, 124, 100, BLAU, 26) + in_form(rect(34, 336, 124, 100, "#000", 26), rect(30, 396, 140, 50, BLAU_D)) + rect(116, 270, 82, 168, BLAU, 8) + rect(172, 270, 26, 168, BLAU_D, 8) + rect(104, 256, 106, 20, ROT, 9) + rect(130, 294, 44, 48, "#FFF0C4", 6) + rect(34, 430, 168, 18, ROT, 6)
    o += pfad("M58 340L50 288H92L84 340Z", NACHT) + rect(44, 278, 54, 16, ROT, 6) + kreis(34, 380, 15, GELB) + schein(26, 380, 46, "#FFF3B8", .7) + "".join(rect(x, 336, 9, 100, GELB) for x in (76,)) + ra(66) + ra(110) + ra(168, 30) + "".join(kreis(a, b, c, "#FFFDF6", 'opacity=".9"') for a, b, c in ((78, 252, 16), (96, 222, 22), (128, 188, 28), (172, 158, 20)))
    def wagen(x, f, d, inh, y=0, w=0):
        return g(inh + rect(-76, -108, 152, 80, f, 10) + rect(28, -108, 48, 80, d, 10) + rect(-82, -114, 164, 15, d if f != ROT else ROT_D, 7) + rect(-64, -86, 128, 44, "#FFFDF6", 7) + rect(-80, -32, 160, 13, NACHT, 5) + kreis(-44, -24, 24, NACHT) + kreis(-44, -24, 15, METALL) + kreis(-44, -24, 6, ROT) + kreis(44, -24, 24, NACHT) + kreis(44, -24, 15, METALL) + kreis(44, -24, 6, ROT), x, 478+y, 1, w)
    kup = lambda x: linie(f"M{x-14} 446H{x+14}", NACHT, 8) + kreis(x, 446, 7, METALL)
    o += kup(212)
    # Bär (wer?), Besteck (tut was?), Honig (was?), Punkt am Ende
    baer = kreis(-32, -192, 17, "#A5673F") + kreis(32, -192, 17, "#85502E") + kreis(-32, -192, 9, "#EBC79A") + pfad("M-50 -100C-52 -132 -30 -140 0 -140C30 -140 52 -132 50 -100Z", "#A5673F") + kreis(0, -158, 44, "#A5673F") + in_form(kreis(0, -158, 44, "#000"), pfad("M16 -210C40 -160 30 -130 10 -110H60V-210Z", "#85502E")) + ell(0, -144, 22, 17, "#EBC79A") + ell(0, -153, 9, 7, "#3A2A2E") + kreis(-16, -167, 5.5, NACHT) + kreis(16, -167, 5.5, NACHT) + linie("M-9 -141Q0 -132 9 -141", "#3A2A2E", 4) + ell(-46, -112, 13, 11, "#A5673F") + ell(46, -112, 13, 11, "#85502E")
    honig = pfad("M-38 -100V-150C-38 -160 -30 -164 -24 -166H24C30 -164 38 -160 38 -150V-100Z", GELB) + pfad("M10 -166H24C30 -164 38 -160 38 -150V-100H14Z", GELB_D) + rect(-32, -184, 64, 20, HOLZ, 6) + rect(10, -184, 22, 20, HOLZ_D, 6) + pfad("M-38 -150C-30 -136 -24 -120 -18 -138C-10 -130 -4 -110 4 -136C14 -128 24 -136 38 -148V-156C30 -164 -30 -164 -38 -156Z", "#FFE08A")
    zahn = lambda x, y, r, f: g("".join(rect(-r*.2, -r*1.28, r*.4, r*.5, f, 2, f'transform="rotate({q*45})"') for q in range(8)) + kreis(0, 0, r, f) + kreis(0, 0, r*.42, "#8F2A1E"), x, y)
    o += wagen(300, GELB, GELB_D, baer)
    essen = zahn(-26, -138, 27, METALL) + zahn(26, -128, 20, METALL_D) + zahn(12, -168, 15, "#A9B4C2")
    o += kup(390) + kup(570) + wagen(480, ROT, ROT_D, essen) + kup(750)
    # Zeichen auf den Wagen: Gesicht, Löffel und Gabel, Glas
    o += g(linie("M-22 -52V-40M-28 -54V-46Q-22 -40 -16 -46V-54M-22 -44V-28", ROT, 5) + ell(20, -47, 8, 10, ROT) + linie("M20 -40V-28", ROT, 5), 480, 455, 1.05)
    o += g(kreis(-9, -8, 6, BRAUN) + kreis(9, -8, 6, BRAUN) + kreis(0, 0, 12, BRAUN), 300, 415, 1.15)
    # Hand hebt den dritten Wagen
    lw = wagen(0, GRUEN, GRUEN_D, honig) + g(pfad("M0 -84C10 -70 14 -64 14 -58A14 14 0 0 1 -14 -58C-14 -64 -10 -70 0 -84Z", GELB_D), 0, 478)
    o += schatten(664, 474, 80, 7, deck=.2) + g(lw, 664, -84, 1, 0)
    o += g(hand(0, 0, .78, 3, 0, (TUERKIS, TUERKIS_D)), 690, 226, 1, -34)
    # Schlusswagen mit Punkt
    o += rect(792, 300, 150, 146, LILA, 10) + rect(894, 300, 48, 146, LILA_D, 10) + rect(780, 286, 174, 22, GELB, 10) + rect(812, 326, 88, 88, "#FFFDF6", 10) + kreis(856, 370, 22, NACHT) + rect(790, 440, 156, 13, NACHT, 5) + ra(826) + ra(908)
    return o + g(maus(0, 0, 1, False), 906, 288, .5)

@bild("satzgefuege", (150, -60, 640, 680))
def satzgefuege():
    o = himmel("#5B4A96", "#C9709A", "#FFB98A") + schein(480, 300, 330, "#FFE9B0", .8) + kreis(480, 300, 86, "#FFEBB0") + wolke(210, 90, .8, "#F7C2CB", .7) + wolke(800, 70, .7, "#F7C2CB", .7) + wolke(520, 40, .5, "#F7C2CB", .6)
    d, v = verlauf([(0, "#E8908C", 1), (.35, "#4F7FA0", 1), (1, "#1D4E70", 1)]); o += d + rect(-200, 320, 1400, 500, v) + "".join(rect(480-b/2, y, b, 6, "#FFE3A3", 3, 'opacity=".75"') for y, b in ((332, 170), (350, 120), (370, 150), (392, 80), (420, 110)))
    o += "".join(linie(f"M{a} {b}q{c*.25} -8 {c*.5} 0t{c*.5} 0", "#A9D3DE", 4, 'opacity=".6"') for a, b, c in ((40, 512, 90), (330, 520, 80), (600, 516, 90), (440, 478, 70), (800, 524, 80), (300, 580, 90), (520, 570, 80)))
    # große Insel: Hauptsatz
    ins = lambda x, b, h, f, fd, s, sd: ell(x, 474, b*1.08, 17, "#BFE3E6", 0, 'opacity=".55"') + pfad(f"M{x-b} 474C{x-b*.96} {474-h*.5} {x-b*.7} {474-h*.8} {x-b*.4} {474-h}H{x+b*.4}C{x+b*.7} {474-h*.8} {x+b*.96} {474-h*.5} {x+b} 474Z", s) + in_form(pfad(f"M{x-b} 474C{x-b*.96} {474-h*.5} {x-b*.7} {474-h*.8} {x-b*.4} {474-h}H{x+b*.4}C{x+b*.7} {474-h*.8} {x+b*.96} {474-h*.5} {x+b} 474Z", "#000"), rect(x+b*.3, 200, b, 400, sd)) + pfad(f"M{x-b*.86} {474-h*.52}C{x-b*.7} {474-h*1.1} {x-b*.4} {474-h*1.35} {x} {474-h*1.35}C{x+b*.4} {474-h*1.35} {x+b*.7} {474-h*1.1} {x+b*.86} {474-h*.52}C{x+b*.6} {474-h*.3} {x+b*.4} {474-h*.62} {x+b*.15} {474-h*.42}C{x-b*.1} {474-h*.22} {x-b*.3} {474-h*.6} {x-b*.5} {474-h*.4}C{x-b*.66} {474-h*.3} {x-b*.76} {474-h*.4} {x-b*.86} {474-h*.52}Z", f) + pfad(f"M{x+b*.3} {474-h*1.32}C{x+b*.6} {474-h*1.2} {x+b*.76} {474-h*.9} {x+b*.86} {474-h*.52}C{x+b*.6} {474-h*.3} {x+b*.5} {474-h*.55} {x+b*.4} {474-h*.53}C{x+b*.5} {474-h*.8} {x+b*.44} {474-h*1.1} {x+b*.3} {474-h*1.32}Z", fd)
    o += ins(186, 190, 96, GRUEN, GRUEN_D, "#E7BE86", "#C9975E")
    # Leuchtturm und Haus
    tu = "M130 352L144 132H200L214 352Z"
    o += schein(172, 110, 150, "#FFF0B0", .7) + pfad("M172 104L-60 40V150Z", "#FFF3C4", 'opacity=".35"') + pfad(tu, "#FFFDF6") + in_form(pfad(tu, "#000"), "".join(rect(100, y, 140, 36, ROT) for y in (164, 236, 308)) + pfad("M178 130H230V360H186Z", "#1B2440", 'opacity=".15"')) + rect(134, 122, 76, 13, NACHT, 4) + rect(150, 84, 44, 40, "#FFE58A") + rect(170, 84, 4, 40, NACHT) + pfad("M142 86L172 52L202 86Z", ROT_D) + pfad("M160 352V322A12 12 0 0 1 184 322V352Z", BRAUN_D) + rect(166, 212, 12, 18, NACHT, 5)
    o += g(rect(-34, -48, 68, 50, CREME) + rect(8, -48, 26, 50, SAND) + pfad("M-44 -44L0 -84L44 -44Z", BLAU) + pfad("M0 -84L44 -44H8Z", BLAU_D) + rect(-24, -32, 18, 18, "#FFD071", 2) + rect(0, -28, 16, 30, BRAUN), 268, 372) + tanne(80, 372, .46) + tanne(52, 392, .36) + busch(116, 372, .42)
    # kleine Insel: Nebensatz
    o += ins(826, 132, 74, "#63BD86", GRUEN, "#E7BE86", "#C9975E")
    o += band([(840, 384), (850, 330), (872, 280), (902, 240)], [17, 14, 12, 9], BRAUN) + "".join(band([(902, 240), (902+a*.55, 240+b*.5-22), (902+a, 240+b)], [5, 24, 2], f) for a, b, f in ((-84, 34, GRUEN), (-66, -20, GRUEN), (10, -66, GRUEN), (76, -14, GRUEN_D), (70, 46, GRUEN_D), (-44, 66, GRUEN_D))) + kreis(896, 250, 8, BRAUN_D) + kreis(910, 252, 8, BRAUN_D)
    o += g(pfad("M-46 0L0 -74L46 0Z", GELB) + pfad("M0 -74L46 0H12Z", GELB_D) + pfad("M-14 0L0 -36L10 0Z", BRAUN_D), 786, 386)
    # Brücke mit weil
    o += "".join(linie(q, BRAUN_D, 6) for q in ("M352 372C440 402 620 402 726 384",)) + pfad("M344 384C440 418 620 418 734 396V418C620 440 440 440 344 408Z", HOLZ_H) + pfad("M344 398C440 432 620 432 734 408V418C620 440 440 440 344 408Z", HOLZ_D) + "".join(linie(f"M{r_(364+i*30.5)} {r_(390+24*sin(i/12*pi)-i*.5)}v18", HOLZ_D, 3) for i in range(13))
    o += rect(338, 330, 15, 82, BRAUN, 4) + rect(724, 320, 15, 84, BRAUN, 4)
    # Tafeln „weil“ auf der Brücke
    o += wort("weil", 597, 396, 142, NACHT_D) + wort("weil", 591, 391, 142, "#FFFDF6")
    # Komma als Anker am Brückenanfang
    ko = "M402 370C370 372 362 330 396 326C436 322 440 390 376 432C394 408 404 388 402 370Z"
    o += pfad(ko, ROT_D, 'transform="translate(6 5)"') + pfad(ko, GELB) + ell(392, 342, 9, 6, GELB_H, -30)
    # Möwe, Boot
    mo = lambda x, y, s: g(pfad("M-46 -6C-30 -22 -12 -16 0 0C12 -16 30 -22 46 -6C28 -10 14 -4 4 10H-4C-14 -4 -28 -10 -46 -6Z", "#FFFDF6"), x, y, s)
    o += mo(330, 176, .8) + mo(650, 130, .95) + mo(720, 176, .6)
    return o + g(ell(0, 32, 58, 7, "#123A56", 0, 'opacity=".4"') + pfad("M-46 8H46L34 30H-34Z", ROT) + pfad("M8 8H46L34 30H14Z", ROT_D) + linie("M0 8V-58", BRAUN, 5) + pfad("M5 -56L42 -2H5Z", "#FFFDF6") + pfad("M-5 -46L-30 -2H-5Z", "#F1E6D2"), 520, 482, .9)

@bild("sprachvielfalt", (210, 0, 540, 540))
def sprachvielfalt():
    o = himmel("#FFB25C", "#FFD08A", "#FFE9C0") + "".join(pfad(f"M480 420L{480+900*cos(t):.0f} {420+900*sin(t):.0f}L{480+900*cos(t+.12):.0f} {420+900*sin(t+.12):.0f}Z", "#FFE0A6", 'opacity=".5"') for t in [pi+i*pi/13 for i in range(13)])
    # große Erde als Bühne: Europa und Afrika vereinfacht
    o += kreis(480, 800, 452, "#3B86C9") + in_form(kreis(480, 800, 452, "#000"), pfad("M330 420C360 380 420 372 470 380C540 330 640 350 700 400C740 430 700 470 640 462C600 480 560 470 540 486C500 480 470 470 440 482C400 470 340 470 330 420Z", GRUEN) + pfad("M400 512C460 490 560 494 620 520C660 560 640 640 600 700H440C420 640 360 580 400 512Z", GRUEN) + pfad("M90 520C130 470 210 470 240 520C250 580 180 640 130 640Z", GRUEN) + pfad("M760 480C820 470 880 520 900 580C860 640 780 610 750 560C730 520 730 490 760 480Z", GRUEN) + pfad("M600 340C800 380 900 560 940 760V340Z", "#1B2440", 'opacity=".12"'))
    def blase(x, y, b, h, f, zx, zy, inh): 
        s = pfad(f"M{x-20} {y+h/2-10}L{zx} {zy}L{x+16} {y+h/2-10}Z", f); q = rect(x-b/2, y-h/2, b, h, f, h*.42)
        return g(s + q, 5, 7, e='opacity=".16"').replace(f'fill="{f}"', 'fill="#7A2A2E"') + s + q + inh
    pf = lambda n, x, y, gr, f: g(pfad(GRUSS[n], f), x, y, gr/100)
    o += blase(140, 96, 220, 96, "#FFFDF6", 168, 192, wort("Hallo", 140, 120, 72, ROT)) + blase(840, 96, 212, 92, "#FFFDF6", 806, 190, pf("arab", 840, 114, 66, GRUEN_D))
    o += blase(352, 58, 178, 84, GELB_H, 330, 152, pf("ukr", 352, 77, 42, BLAU_D)) + blase(598, 56, 214, 80, LILA_H, 650, 150, wort("Merhaba", 598, 72, 47, LILA_D))
    o += blase(62, 226, 108, 64, BLAU_H, 112, 290, wort("Moin", 62, 241, 41, NACHT)) + blase(904, 222, 98, 64, ROT_H, 856, 288, wort("Ciao", 904, 237, 43, "#7A2219"))
    # Kinder auf der Erde
    o += mensch(330, 372, .9, 0, "blond", "bob", (BLAU, BLAU_D), ((-70, -20, -56, 32), (70, -20, 56, 32)), "offen", 0, (NACHT, NACHT_D), neig=-4)
    o += mensch(654, 372, .9, 1, "schwarz", "kopftuch", tuch=(LILA, LILA_D), kleid=(ROT_H, ROT), arme=((-70, -20, -56, 32), (70, -20, 56, 32)), mund="lacht", hose=(BLAU, BLAU_D), neig=4)
    o += mensch(188, 402, .92, 3, "schwarz", "locken", (GRUEN, GRUEN_D), ((-72, -22, -58, 32), (72, -22, 58, 32)), "offen", .4, (BRAUN, BRAUN_D), neig=-5)
    o += mensch(788, 402, .92, 2, "braun", "kurz", (GELB, GELB_D), ((-72, -22, -58, 32), (72, -22, 58, 32)), "offen", -.4, (TUERKIS, TUERKIS_D), brille=NACHT, neig=5)
    # Mitte: Kind gebärdet „Hallo“, die flache Hand geht von der Schläfe weg
    o += mensch(482, 356, 1.08, 4, "schwarz", "zoepfe", (ROT, ROT_D), ((-74, -18, -58, 40), (108, -72, 96, -138)), "lacht", 0, (NACHT, NACHT_D))
    h, d = HAUT[4]
    ha = "".join(linie(f"M{a} -14L{b} {c}", f, 11.5) for a, b, c, f in ((-13, -17, -52, h), (-3, -4, -60, h), (8, 9, -57, d), (18, 21, -46, d))) + pfad("M-20 -18C-20 -26 24 -26 25 -14C28 12 18 28 4 30C-12 28 -22 8 -20 -18Z", h) + pfad("M12 -23C24 -23 25 -18 25 -14C28 12 18 28 4 30C14 16 18 -4 12 -23Z", d) + linie("M-14 14C-28 6 -32 -4 -36 -14", h, 12)
    o += g(ha, 588, 196, 1, 14)
    return o
