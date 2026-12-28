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

@bild("verben", (215, 0, 540, 540))
def verben():
    o = himmel("#8FD6D2", "#C9EEDC", "#F4F7D0") + kreis(520, 210, 170, "#FFF6CF", 'opacity=".8"') + wolke(120, 90, .8) + wolke(850, 70, .6)
    o += huegel(330, "#A7DCA4", 26, 1) + "".join(laubbaum(a, b, c, "#6FBF8A", "#4FA277", "#94D3A6") for a, b, c in ((50, 340, .8), (130, 336, .6), (900, 336, .9), (820, 332, .55)))
    d, v = verlauf([(0, "#5CB9BE", 1), (1, "#237B8C", 1)]); o += d + pfad("M-10 356C240 340 720 340 970 356V550H-10Z", v) + "".join(ell(a, b, c, 4, "#BDE8E2", 0, 'opacity=".6"') for a, b, c in ((330, 384, 60), (560, 372, 44), (720, 396, 50), (90, 388, 40), (470, 420, 40)))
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
