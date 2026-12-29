"""Unterricht gestalten, Teil c: Didaktik (Denken, Methoden, Kooperation, Gespräch, Darstellungen, Lernwege, Sichern)"""
from bauen import bild
from kit import *

FL_H, FL_C, FL, FL_T = "#DCCBF7", "#CBB4F0", "#9B78D6", "#3F2A73"

# ---------- Helfer ----------
def poly(p, f, e=""): return pfad("M" + "L".join(f"{r_(x)} {r_(y)}" for x, y in p) + "Z", f, e)
def vl(farben, x=0, y=0, w=B, h=H, winkel="senkrecht"):
    d, v = verlauf([(o, c, 1) for o, c in farben], winkel); return d + rect(x, y, w, h, v)
def stern(x, y, r, f, w=0):
    return poly([(x + (r if i % 2 == 0 else r*.46)*sin(i*pi/5 + w), y - (r if i % 2 == 0 else r*.46)*cos(i*pi/5 + w)) for i in range(10)], f)
def funkel(x, y, r, f="#FFF6D8"):
    return pfad(f"M{x} {y-r}Q{x} {y} {x+r} {y}Q{x} {y} {x} {y+r}Q{x} {y} {x-r} {y}Q{x} {y} {x} {y-r}Z", f)

def faust(x, y, s=1, haut=1, w=0, aermel=None):
    """geschlossene Hand, die eine Schnur hält: Griff bei (x, y), der Arm kommt von links (w dreht), aermel=(f, f2) zeichnet den Arm"""
    h, d = HAUT[haut]; o = ""
    if aermel:
        o += linie("M-40 2L-92 2", h, 40) + linie("M-42 14L-90 14", d, 14)
        o += linie("M-104 2L-420 2", aermel[0], 62) + linie("M-104 20L-420 20", aermel[1], 24) + linie("M-92 -26V30", aermel[1], 16)
    o += rect(-42, -28, 58, 56, h, 24) + rect(-42, 6, 56, 22, d, 11)
    for i in range(4):
        yy = -29 + i*14.5
        o += rect(-4, yy, 40 - (3 if i == 3 else 0), 15, d, 7.5) + rect(-4, yy, 37 - (3 if i == 3 else 0), 12, h, 6)
    o += linie("M-28 -22Q-6 -34 18 -24", d, 19) + linie("M-30 -25Q-8 -37 16 -28", h, 15) + ell(17, -28, 5.5, 4, "#FFE9DA", 18, 'opacity=".7"')
    return g(o, x, y, s, w)

@bild("did-aktivierung", (202, 0, 536, 540))
def aktivierung():
    o = rect(0, 0, B, H, FL) + kreis(470, 270, 330, FL_C, 'opacity=".55"') + kreis(470, 270, 250, FL_H, 'opacity=".6"')
    # Denkzahnräder im Hintergrund
    def rad(x, y, r, f, n=9, w=0):
        return "".join(rect(-9, -r-13, 18, 26, f, 5, f'transform="translate({x} {y}) rotate({w+i*360/n})"') for i in range(n)) + kreis(x, y, r, f) + kreis(x, y, r*.42, FL)
    o += rad(118, 132, 52, "#8A66C8") + rad(196, 206, 30, "#8A66C8", 7, 20) + rad(842, 420, 62, "#8A66C8", 10, 8)
    o += funkel(150, 380, 16) + funkel(800, 110, 22) + funkel(862, 210, 11) + funkel(92, 300, 9)
    h, hd = HAUT[2]
    hinten, o = o, ""
    # Schultern, Kopf im Profil (Blick nach rechts)
    o += pfad("M232 546C244 494 300 476 352 470L528 474C586 480 640 506 652 546Z", GELB) + pfad("M470 474L528 474C586 480 640 506 652 546H520Z", GELB_D)
    kopf = ("M338 474C306 430 250 392 246 290C242 172 332 96 452 94C566 92 656 158 668 250C670 268 662 278 668 294C682 318 718 342 714 357C710 370 692 368 679 370"
            "C682 382 676 387 671 391C680 399 675 408 664 410C673 418 669 427 662 430C668 462 640 480 600 476C574 474 556 468 540 464C534 486 536 500 544 514"
            "C500 540 390 538 340 510C348 500 346 486 338 474Z")
    o += pfad(kopf, h) + in_form(pfad(kopf, "#000"), pfad("M250 320C290 420 370 450 352 540H180Z", hd) + pfad("M536 466C570 480 640 486 668 440L670 470C640 494 580 494 536 480Z", hd) + ell(610, 372, 34, 24, "#E8705A", 0, 'opacity=".3"'))
    # Gesicht: Auge, Braue, Mund
    o += ell(626, 284, 15, 19, "#FFFDF6") + ell(632, 280, 9.5, 13, "#2A2230") + kreis(636, 274, 4, "#FFFFFF") + linie("M606 260Q628 246 652 258", "#3A2418", 9)
    o += linie("M606 280Q624 260 644 265", "#5C351F", 4.5) + linie("M638 414Q652 420 664 410", "#8A3A30", 6) + linie("M697 362Q690 366 684 362", hd, 5)
    # Haare
    haar = ("M330 462C262 424 224 356 228 266C232 150 326 70 452 72C556 72 642 116 668 190C684 232 662 240 646 222C636 212 634 204 632 196C628 214 610 224 588 220"
            "C566 218 500 200 430 170L330 462Z")
    o += pfad(haar, "#4A2C22") + in_form(pfad(haar, "#000"), pfad("M228 250C250 380 330 440 370 470L200 500Z", "#38201A") + linie("M300 130C360 86 470 76 560 106M262 210C280 160 310 130 350 108M600 130C630 150 652 180 656 210", "#6A4432", 10))
    # Fenster in den Kopf
    fen = "M286 262C284 172 352 120 448 118C528 116 590 156 592 236C594 290 596 334 578 368C558 406 522 418 468 414C414 416 384 428 340 404C300 380 288 328 286 262Z"
    o += pfad(fen, "#2C1D55") + in_form(pfad(fen, "#000"), schein(520, 362, 150, "#FFD76A", .8) + kreis(330, 160, 90, FL_T, 'opacity=".6"') + "".join(kreis(x, y, 3, "#9B78D6") for x, y in ((318, 210), (356, 232), (560, 190), (330, 372), (392, 402), (560, 260), (470, 146), (300, 290))))
    o += f'<path d="{fen}" fill="none" stroke="#F3D9C4" stroke-width="13"/>' + f'<path d="{fen}" fill="none" stroke="{hd}" stroke-width="4" transform="translate(0 0)"/>'
    # Kugelbahn
    def rampe(x1, y1, x2, y2, f, f2):
        return linie(f"M{x1} {y1+6}L{x2} {y2+6}", f2, 16) + linie(f"M{x1} {y1}L{x2} {y2}", f, 14) + linie(f"M{x1} {y1-4}L{x2} {y2-4}", "#FFFFFF", 3, 'opacity=".45"') + kreis(x1, y1+2, 6, CREME) + kreis(x2, y2+2, 6, CREME)
    o += rampe(330, 190, 508, 218, ROT, ROT_D) + rampe(564, 254, 366, 298, GRUEN, GRUEN_D) + rampe(308, 322, 470, 366, BLAU, BLAU_D) + rect(488, 402, 76, 11, HOLZ_H, 5) + rect(488, 408, 76, 7, HOLZ, 3) + linie("M500 414L518 428M552 414L540 426", HOLZ, 6)
    o += linie("M520 224Q556 224 556 246", "#BFA8EC", 3, 'stroke-dasharray="2 10"') + linie("M356 302Q322 306 320 334", "#BFA8EC", 3, 'stroke-dasharray="2 10"')
    # Glocke, die der Ball angestoßen hat
    o += linie("M332 196V250", CREME, 3.5) + g(pfad("M-24 26C-18 20 -20 -20 0 -22C20 -20 18 20 24 26Z", GELB) + pfad("M2 -22C20 -20 18 20 24 26H6C10 10 10 -10 2 -22Z", GELB_D) + rect(-28, 22, 56, 9, GELB_D, 4.5) + kreis(0, 36, 7, GELB) + ell(-9, -6, 4, 10, GELB_H), 332, 260, 1, 14)
    o += linie("M298 244Q290 262 298 280M366 236Q376 252 372 270", GELB_H, 4.5)
    # rollende Kugel mit Schweif
    o += linie("M548 240L500 251M544 222L514 229", "#FFC9BC", 5) + schein(452, 253, 40, "#FF9A7A", .7) + kreis(452, 253, 22, ORANGE) + in_form(kreis(452, 253, 22, "#000"), kreis(462, 262, 22, ORANGE_D) + kreis(450, 251, 17, ORANGE)) + kreis(445, 245, 6, "#FFE9C4")
    # Glühbirne am Ende
    o += schein(525, 350, 95, "#FFE27A", .95) + "".join(linie(f"M{r_(525+50*cos(a))} {r_(345+50*sin(a))}L{r_(525+66*cos(a))} {r_(345+66*sin(a))}", "#FFE27A", 6) for a in (-2.5, -1.75, -1.0, -.25, .5))
    o += pfad("M512 374C510 362 494 354 494 337C494 320 508 307 525 307C542 307 556 320 556 337C556 354 540 362 538 374Z", "#FFD84E") + pfad("M525 307C542 307 556 320 556 337C556 354 540 362 538 374H528C534 356 546 350 546 337C546 322 538 312 525 307Z", GELB)
    o += linie("M516 372L514 342L520 350L525 340L530 350L536 342L534 372", "#C9761A", 3.5) + ell(508, 328, 6, 10, "#FFF9DE", 35) + rect(510, 373, 30, 22, METALL_D, 4) + linie("M510 381H540M512 389H538", "#8D99A3", 3) + pfad("M516 395H534L529 403H521Z", NACHT)
    # kleine Maus schaut zu
    o += g(linie("M-22 8C-44 14 -44 -6 -32 -8", "#E8A7A0", 4) + ell(0, 0, 25, 17, "#C9C3D6") + kreis(18, -10, 14, "#C9C3D6") + kreis(10, -24, 9, "#C9C3D6") + kreis(10, -24, 5, "#F0A9A0") + kreis(24, -12, 3, "#2A2230") + kreis(32, -6, 3.5, "#F08A80"), 398, 409, 1, 0)
    # Trichter durch die Schädeldecke, Fragezeichen fällt hinein
    o += ell(372, 118, 34, 9, "#1B1030", 0, 'opacity=".35"') + pfad("M318 80H418L382 126V166H356V126Z", METALL) + pfad("M370 80H418L382 126V166H370Z", METALL_D) + ell(368, 80, 50, 12, "#FFFFFF") + ell(368, 81, 40, 8, "#4A3A78") + rect(352, 160, 34, 10, "#9AA6B2", 4)
    o += g(wort("?", 0, 26, 74, GELB_D), 375, 30, 1, 14) + g(wort("?", 0, 26, 74, GELB), 372, 27, 1, 14) + linie("M322 22L330 44M422 30L414 54M434 6L430 20", CREME, 5)
    o += g(wort("?", 0, 0, 40, FL_T), 232, 118, 1, -22) + g(wort("?", 0, 0, 30, FL_T), 290, 62, 1, -8)
    return hinten + g(o, 0, 18) + licht(120, -80, a=.2, breit=240)

@bild("did-methoden", (105, -135, 750, 770))
def methoden():
    o = rect(-20, -170, 1000, 850, TUERKIS_D) + kreis(480, 330, 420, TUERKIS, 'opacity=".75"') + kreis(480, 330, 300, "#3BA3A0", 'opacity=".6"')
    for i in range(14):
        a = -pi*.98 + i*pi*.96/13
        o += poly(((480, 420), (480+900*cos(a-.035), 420+900*sin(a-.035)), (480+900*cos(a+.035), 420+900*sin(a+.035))), "#FFFFFF", 'opacity=".05"')
    o += ell(480, 640, 420, 130, TUERKIS_D, 0, 'opacity=".8"')
    W = "#FFFDF6"
    def lupe(s): return linie("M16 16L44 44", NACHT, 22) + kreis(-8, -8, 36, W) + kreis(-8, -8, 26, "#BFE0FF") + linie("M-25 -12Q-22 -26 -8 -27", W, 7)
    def blasen(s): return sprechblase(-52, -50, 74, 54, W, "links") + rect(-12, -12, 66, 48, NACHT, 18) + pfad("M22 30L42 52L42 26Z", NACHT) + "".join(kreis(q, 12, 5.5, W) for q in (6, 21, 36))
    def schere(s):
        griff_ = lambda q: f'<circle cx="{q*24}" cy="30" r="15" fill="none" stroke="{NACHT}" stroke-width="11"/>'
        return pfad("M-30 -52L12 16L0 24L-36 -44Z", W) + pfad("M30 -52L-12 16L0 24L36 -44Z", "#DDE6EC") + linie("M-5 14L-19 23M5 14L19 23", NACHT, 11) + griff_(-1) + griff_(1) + kreis(0, 5, 6, NACHT)
    def uhr(s): return rect(-36, -52, 72, 13, NACHT, 5) + rect(-36, 40, 72, 13, NACHT, 5) + pfad("M-28 -39H28C28 -16 8 -8 7 0C8 8 28 16 28 40H-28C-28 16 -8 8 -7 0C-8 -8 -28 -16 -28 -39Z", "#DFF2F7") + pfad("M-19 -24H19C14 -13 5 -9 0 -2C-5 -9 -14 -13 -19 -24Z", GELB_D) + rect(-2, -4, 4, 34, GELB_D) + pfad("M-23 40C-20 22 -8 20 0 16C8 20 20 22 23 40Z", GELB_D)
    def puzzle(s):
        d = "M-38 -32H-12C-20 -58 20 -58 12 -32H38V-6C64 -14 64 26 38 18V44H12C18 22 -18 22 -12 44H-38V18C-14 26 -14 -14 -38 -6Z"
        return g(pfad(d, NACHT, 'opacity=".25"'), 5, 6) + pfad(d, W)
    def stf(s): return g(pfad("M-56 0L-28 -17V17Z", HOLZ_H) + pfad("M-56 0L-45 -7V7Z", NACHT) + rect(-28, -17, 60, 34, W) + rect(-28, 4, 60, 13, "#D9D2E8") + rect(32, -17, 12, 34, METALL_D) + rect(43, -17, 20, 34, ROT_H, 8), 0, 2, 1, -45) + linie("M-40 46Q-14 54 4 42T46 44", W, 6)
    karten = ((-47.5, ROT, ROT_D, lupe), (-28.5, ORANGE, ORANGE_D, blasen), (-9.5, GELB, GELB_D, schere), (9.5, GRUEN, GRUEN_D, uhr), (28.5, BLAU, BLAU_D, puzzle), (47.5, LILA, LILA_D, stf))
    h, d = HAUT[1]
    # Fingerspitzen hinter dem Fächer
    for x, y, w in ((566, 420, -16), (578, 450, -6), (576, 481, 6)):
        o += g(rect(-60, -15, 88, 30, d, 15) + rect(-60, -15, 86, 24, h, 12), x, y, 1, w)
    for w, f, fd, z in karten:
        k = rect(-80, -498, 160, 318, "#0F3A3C", 20, 'opacity=".22" transform="translate(-9 5)"') + rect(-80, -498, 160, 318, CREME, 20) + rect(-69, -487, 138, 296, f, 13)
        k += in_form(rect(-69, -487, 138, 296, "#000", 13), poly(((20, -500), (90, -500), (90, -180), (-40, -180)), fd, 'opacity=".55"'))
        k += kreis(0, -416, 61, fd) + g(z(1), 0, -416, 1.06, -w*.45) + "".join(rect(-44, -316+q*24, 88-q*26, 10, CREME, 5, 'opacity=".75"') for q in range(3))
        o += g(k, 480, 564, 1, w)
    # Handballen und Daumen vor den Karten, Ärmel
    ballen = "M426 560C420 520 398 488 404 452C410 420 440 424 462 436C492 424 540 424 566 448C590 470 586 506 562 526C548 540 544 552 542 570Z"
    o += g(pfad(ballen, "#0F3A3C", 'opacity=".25"'), -10, 6) + pfad(ballen, h) + in_form(pfad(ballen, "#000"), pfad("M520 420C556 470 540 520 500 570H620V420Z", d))
    o += linie("M520 478Q546 470 578 478M516 506Q540 500 566 508", d, 4.5)
    dm = "M410 478C404 440 430 398 468 364C490 345 522 362 514 390C506 414 480 436 476 462C472 494 490 510 500 530C470 548 420 530 410 478Z"
    o += g(pfad(dm, "#0F3A3C", 'opacity=".25"'), -9, 7) + pfad(dm, h) + in_form(pfad(dm, "#000"), pfad("M520 360C510 420 478 440 476 466C474 500 494 516 506 540H560V360Z", d))
    o += g(ell(0, 0, 24, 14, "#FFE4D4") + ell(-6, -4, 10, 4, "#FFFFFF"), 494, 377, 1, -42) + linie("M448 414Q462 418 470 432", d, 4.5) + linie("M466 500Q440 494 430 470", d, 4.5)
    o += pfad("M420 532C460 516 520 516 552 532L580 660H400Z", GELB) + pfad("M508 522C528 522 542 526 552 532L580 660H528Z", GELB_D) + rect(412, 522, 148, 30, GELB_D, 15) + rect(412, 522, 148, 18, GELB, 9)
    # Marienkäfer auf der Karte
    o += g(ell(0, 0, 15, 12, ROT) + pfad("M7 -10C18 -8 18 8 7 10Z", NACHT) + linie("M-15 0H8", NACHT, 2.5) + "".join(kreis(x, y, 2.8, NACHT) for x, y in ((-7, -5), (-6, 6), (2, -5), (1, 5))), 752, 392, 1.1, -30)
    o += funkel(120, 120, 18) + funkel(846, 90, 14) + funkel(876, 446, 20) + funkel(96, 420, 12)
    return o + licht(160, -140, a=.16, breit=280, lang=900)

@bild("did-kooperativ", (155, -45, 650, 650))
def kooperativ():
    o = rect(0, -80, B, 700, "#8FD3AE") + kreis(480, 250, 340, "#A9DFC0") + kreis(480, 230, 230, "#C8ECD6")
    # Fenster mit Bäumen, Wimpelkette
    o += linie("M-10 14Q240 84 480 26Q720 84 970 14", "#2F7A5C", 3)
    for i, x in enumerate(range(30, 960, 74)):
        t = (x % 480)/480; y = 14 + 70*2*t*(1-t) if x < 480 else 26 + 2*t*(1-t)*58 - 12*t
        o += poly(((x-17, y+2), (x+17, y+4), (x, y+38)), (ROT, GELB, CREME, BLAU)[i % 4])
    T = 448
    # zwei Kinder hinter dem Tisch ziehen an ihren Schnüren
    o += mensch(222, 448, 1.18, 3, "schwarz", "locken", (GELB, GELB_D), ((-84, -20, -50, 4), (98, -116, 80, -174)), "offen", 1, brille=NACHT, neig=5)
    o += mensch(738, 448, 1.18, 0, "blond", "zoepfe", (ROT, ROT_D), ((-98, -116, -80, -174), (84, -20, 50, 4)), "lacht", -1, neig=-5)
    # Schnüre: Zug nach außen
    DX, DY = 480, 112
    for (ax, ay), (bx, by), f in (((188, 40), (400, 110), ROT), ((772, 40), (560, 110), BLAU), ((316, 243), (420, 130), GELB), ((644, 243), (540, 130), LILA)):
        o += linie(f"M{ax} {ay}L{bx} {by}", "#1D5B4B", 7, 'opacity=".25" transform="translate(3 6)"') + linie(f"M{ax} {ay}L{bx} {by}", f, 6.5) + linie(f"M{ax} {ay-1.5}L{bx} {by-1.5}", "#FFFFFF", 1.8, 'opacity=".5"')
    o += faust(188, 40, .95, 2, 22, (ORANGE, ORANGE_D)) + faust(772, 40, -.95, 4, -22, (TUERKIS, TUERKIS_D))
    o += faust(316, 243, .82, 3, -38) + faust(644, 243, -.82, 0, 38)
    # Tisch
    o += rect(0, T, B, 190, HOLZ) + rect(0, T, B, 12, HOLZ_H) + rect(0, T+56, B, 40, HOLZ_D) + linie("M40 480H250M700 472H920M330 492H420", HOLZ_D, 4)
    def klotz(x, y, w=0, farbe=ROT, bw=58, bh=60):
        d = f"M{-bw/2} 4Q{-bw/2} 0 {-bw/2+4} 0H{bw/2-4}Q{bw/2} 0 {bw/2} 4V10L{bw/2-5} 13V19L{bw/2} 22V{bh-4}Q{bw/2} {bh} {bw/2-4} {bh}H{-bw/2+4}Q{-bw/2} {bh} {-bw/2} {bh-4}V24L{-bw/2+5} 19V13L{-bw/2} 10Z"
        k = pfad(d, HOLZ_H) + in_form(pfad(d, "#000"), rect(bw*.16, -2, bw, bh+4, HOLZ) + rect(-bw/2, 12, bw, 8, BRAUN, 0, 'opacity=".4"') + linie(f"M{-bw*.28} 30C{-bw*.1} 40 {-bw*.3} 48 {-bw*.16} {bh}M{bw*.02} 26C{bw*.14} 40 0 50 {bw*.08} {bh}", "#D9A468", 2.5)) + rect(-bw/2+4, 1, bw-8, 4, "#FBE0B4", 2) + rect(-bw/2+2, bh-4, bw-4, 4, BRAUN_D, 2, 'opacity=".7"')
        k += rect(-bw/2, bh-20, bw, 9, farbe) + rect(bw*.16, bh-20, bw*.34, 9, "#1B2440", 0, 'opacity=".2"')
        return g(k, x, y, 1, w)
    o += schatten(492, T+9, 74, 12, BRAUN_D, .35) + klotz(481, T-60, 0, GRUEN) + klotz(477, T-120, 0, BLAU) + klotz(481, T-180, 0, ROT)
    o += schatten(636, T+22, 42, 7, BRAUN_D, .3) + klotz(0, 0, 0, LILA).replace("translate(0 0)", "translate(606 441) rotate(-90)") + schatten(334, T+22, 40, 8, BRAUN_D, .3) + klotz(330, T-38, 0, BLAU)
    # schwebender Klotz am Bügel
    o += linie("M480 132V166", "#5D6975", 9) + klotz(480, 191, 0, GELB)
    o += linie("M444 206C438 172 460 162 480 162C500 162 522 172 516 206", "#7D8A97", 10) + linie("M444 206C438 172 460 162 480 162", "#B4BEC8", 3.5) + linie("M444 208H462M498 208H516", "#5D6975", 9)
    # Holzteller
    o += ell(DX, DY+17, 90, 27, BRAUN_D) + rect(DX-90, DY, 180, 17, BRAUN) + ell(DX, DY, 90, 27, HOLZ_H) + in_form(ell(DX, DY, 90, 27, "#000"), ell(DX+40, DY+8, 80, 30, HOLZ, 0, 'opacity=".55"'))
    o += f'<ellipse cx="{DX}" cy="{DY}" rx="64" ry="18" fill="none" stroke="{HOLZ}" stroke-width="3"/>' + ell(DX, DY, 17, 6, BRAUN_D) + ell(DX, DY-3, 13, 5, "#7D8A97")
    for x, y in ((400, 110), (560, 110), (420, 127), (540, 127)): o += ell(x, y, 9, 6, BRAUN_D) + kreis(x, y-2, 5, CREME)
    o += linie("M426 236L414 240M534 236L546 240M428 256L418 264M532 256L542 264", "#2F7A5C", 4, 'opacity=".7"')
    # Frosch fiebert mit
    o += schatten(226, T+22, 40, 7, BRAUN_D, .3) + g(ell(0, -14, 32, 20, GRUEN) + ell(8, -8, 22, 13, GRUEN_D) + ell(-2, -4, 18, 10, "#CDEB9A") + kreis(-16, -32, 12, GRUEN) + kreis(14, -32, 12, GRUEN) + kreis(-16, -34, 7, CREME) + kreis(14, -34, 7, CREME) + kreis(-14, -36, 3.5, NACHT) + kreis(16, -36, 3.5, NACHT) + linie("M-12 -15Q0 -6 12 -15", "#1D5B4B", 3) + ell(-28, 2, 15, 6, GRUEN_D) + ell(26, 2, 15, 6, GRUEN_D), 226, T+20)
    return o + licht(230, -60, a=.2)

@bild("did-gespraech", (180, -60, 600, 640))
def gespraech():
    o = rect(0, -80, B, 90, "#7A5AA6") + vl(((0, "#7A5AA6"), (.38, "#E9705A"), (.68, "#FFA98E"), (1, "#FFD9B8")), h=H) + rect(0, 539, B, 70, "#2F6350")
    o += sterne(12, 90, 7, "#FFE9C4") + schein(480, 372, 260, "#FFE9A8", .9) + kreis(480, 388, 74, "#FFD873")
    o += wolke(110, 100, .9, "#FFC4B4", .8) + wolke(862, 74, .75, "#FFC4B4", .8) + wolke(560, 248, .6, "#FFD0BC", .75)
    # ferne Berge und Dorf im Tal
    o += pfad("M0 420L120 340L220 400L330 352L420 410L560 356L650 404L780 330L960 420V540H0Z", "#C46A86") + pfad("M0 446C200 396 360 440 480 424S760 396 960 446V540H0Z", "#A85A80")
    for x, y, s in ((420, 468, 1), (468, 456, .8), (524, 472, .95)):
        o += g(rect(-18, -22, 36, 24, "#5E3566") + poly(((-24, -20), (0, -42), (24, -20)), "#3F2450") + rect(-9, -15, 9, 9, "#FFD873") + rect(5, -15, 7, 9, "#FFD873"), x, y, s)
    o += pfad("M476 540C500 510 450 500 482 478C470 500 540 512 534 540Z", "#FFC9A0", 'opacity=".75"')
    # zwei Hügel
    o += pfad("M-10 444C110 436 200 448 290 460C366 472 402 500 430 550H-10Z", "#3E7A62") + pfad("M-10 494C120 470 260 480 430 550H-10Z", "#2F6350")
    o += pfad("M970 440C850 438 770 450 670 462C596 472 558 500 530 550H970Z", "#356C57") + pfad("M970 490C850 470 700 484 530 550H970Z", "#285444")
    o += linie("M0 444C110 437 200 448 290 460C366 472 400 498 428 540M960 440C850 439 770 450 670 462C596 472 560 498 532 540", "#8CCB9A", 6, 'opacity=".75"')
    o += tanne(96, 456, .9, "#2F6350", "#234A3C") + tanne(146, 462, .55, "#2F6350", "#234A3C") + tanne(874, 454, 1, "#285444", "#1E3F33") + tanne(826, 462, .6, "#285444", "#1E3F33")
    for x, y in ((190, 476), (356, 494), (620, 500), (756, 478), (64, 510), (900, 508)): o += gras(x, y, .6, "#1E4C3C") + kreis(x+20, y-6, 5, CREME) + kreis(x+20, y-6, 2, GELB)
    KY = 292
    o += schatten(268, 478, 80, 11, "#10261E", .4) + schatten(696, 480, 80, 11, "#10261E", .4)
    o += mensch(266, KY, 1.1, 3, "schwarz", "kurz", (GELB, GELB_D), ((-84, -26, -86, 36), (86, -38, 52, -92)), "offen", 1, hose=(NACHT, NACHT_D), neig=4)
    o += mensch(696, KY, 1.1, 0, "rot", "zoepfe", (TUERKIS, TUERKIS_D), ((-112, -58, -76, -112), (84, -26, 80, 40)), "lacht", -.9, hose=("#6A4C98", "#3B2B63"), neig=-5)
    # Schnur
    o += linie("M352 164L574 134", CREME, 4)
    def dose(x, y, w, offen):
        """Dose liegend, Mitte (x, y); offen = Seite der Öffnung (-1 links, 1 rechts)"""
        k = rect(-34, -25, 68, 50, METALL, 5) + rect(-34, 6, 68, 19, METALL_D, 4) + rect(-20, -25, 40, 50, ROT) + rect(-20, 6, 40, 19, ROT_D) + stern(0, -4, 10, CREME) + rect(-27, -25, 4, 50, "#9AA6B2") + rect(23, -25, 4, 50, "#9AA6B2")
        k += ell(34*offen, 0, 9, 26, METALL_D) + ell(34*offen, 0, 5.5, 21, "#5D6975") + ell(-34*offen, 0, 7, 25, "#AEB9C2") + kreis(-37*offen, 0, 5, CREME) + rect(-30, -20, 60, 5, "#FFFFFF", 2.5, 'opacity=".65"')
        return g(k, x, y, 1, w)
    def finger(x, y, haut, w=0):
        h, d = HAUT[haut]; return g("".join(rect(-22+i*11.5, -13, 11, 27, d, 5.5) + rect(-22+i*11.5, -13, 9, 24, h, 4.5) for i in range(4)) + linie("M-24 8Q-30 -8 -18 -16", h, 11), x, y, 1, w)
    o += dose(318, 169, -8, -1) + finger(322, 196, 3, -8)
    o += dose(608, 130, -8, 1) + finger(606, 158, 0, -8)
    # Schallbögen
    o += linie("M330 122Q342 132 344 146M346 108Q364 122 366 140", CREME, 5) + linie("M576 92Q562 100 560 114M562 76Q540 90 538 110", CREME, 5, 'opacity=".9"')
    # wandernde Sprechblasen
    def blase(x, y, s, f, z, spitze):
        return g(schatten(4, 36, 34, 6, "#5A2540", .15) + pfad(f"M{spitze*14} 22L{spitze*30} 46L{-spitze*4} 28Z", f) + rect(-38, -30, 76, 60, f, 27) + z, x, y, s)
    herz = pfad("M0 16C-26 -2 -18 -22 -6 -18C-2 -17 0 -13 0 -11C0 -13 2 -17 6 -18C18 -22 26 -2 0 16Z", ROT)
    o += blase(394, 106, .72, CREME, herz, -1) + blase(466, 68, .92, GELB_H, stern(0, 1, 19, ORANGE), -1)
    o += blase(538, 34+8, .8, "#DDEBFF", ell(-7, 10, 9, 7, NACHT, -20) + linie("M0 9V-16Q10 -12 14 -2", NACHT, 5), 1)
    # Vogel auf der Schnur
    y = 164 - (458-352)*30/222
    o += linie(f"M450 {r_(y-9)}V{r_(y+1)}M466 {r_(y-11)}V{r_(y-1)}", BRAUN_D, 3.5) + g(poly(((-20, -4), (-48, -14), (-44, 2), (-18, 8)), NACHT) + ell(0, 0, 26, 21, BLAU) + in_form(ell(0, 0, 26, 21, "#000"), ell(10, 12, 24, 17, GELB_H)) + kreis(18, -16, 15, BLAU) + ell(-6, -2, 17, 10, BLAU_D, 14) + kreis(22, -19, 3.6, NACHT) + kreis(23, -20, 1.2, "#FFF") + poly(((31, -19), (44, -14), (31, -9)), ORANGE), 456, y-25, 1, -6)
    return o + licht(60, -60, a=.14, breit=260)

@bild("did-darstellungen", (158, -45, 644, 660))
def darstellungen():
    o = rect(-20, -80, 1000, 720, BLAU) + kreis(480, 250, 420, "#74A0EE") + kreis(480, 230, 280, BLAU_H, 'opacity=".55"')
    o += "".join(linie(f"M{x} -40V580", "#4F7ED8", 3, 'opacity=".35"') for x in (50, 110, 850, 910))
    # Pinnwand
    o += rect(176, 56, 632, 488, "#1B2B5E", 22, 'opacity=".25"') + rect(164, 42, 632, 486, HOLZ_D, 22) + rect(164, 42, 632, 475, HOLZ, 22) + rect(182, 60, 596, 440, "#E3B06E", 8) + rect(182, 60, 596, 14, BRAUN, 6, 'opacity=".3"') + rect(182, 60, 12, 440, BRAUN, 6, 'opacity=".22"')
    o += koerner(["#CF9A58", "#F0C58A", "#C48C4C"], 130, 192, 770, 70, 494, 4, (2, 4))
    FA = ((ROT, ROT_D, ROT_H), (GELB, GELB_D, GELB_H), (GRUEN, GRUEN_D, GRUEN_H))
    KW, KH = 264, 196
    def karte(x, y, w, inhalt):
        return g(rect(-KW/2+7, -KH/2+9, KW, KH, "#5F3522", 12, 'opacity=".3"') + rect(-KW/2, -KH/2, KW, KH, "#FFFDF6", 12) + rect(-KW/2, KH/2-10, KW, 10, "#EFE4CF", 5) + inhalt, x, y, 1, w)
    # 1 Punktefeld: 3 Reihen zu 4
    a = "".join(kreis(-84+c*56+2, -52+r*54+3, 21, FA[r][1]) + kreis(-84+c*56, -52+r*54, 20, FA[r][0]) + kreis(-91+c*56, -59+r*54, 5.5, FA[r][2]) for r in range(3) for c in range(4))
    # 2 drei Vierertürme aus Steckwürfeln
    def wuerfel(x, y, f, fd, fh): return rect(x-9, y-7, 18, 9, f, 3) + rect(x+2, y-7, 7, 9, fd, 3) + rect(x-21, y, 42, 38, f, 5) + rect(x+9, y, 12, 38, fd, 4) + rect(x-16, y+4, 16, 6, fh, 3) + rect(x-21, y+34, 42, 4, "#3A1E10", 2, 'opacity=".4"')
    b = schatten(0, 85, 112, 7, "#5F3522", .2) + "".join(wuerfel(-68+t*68, 46-i*38, *FA[t]) for t in range(3) for i in range(4))
    # 3 Zahlenstrahl 0 bis 12, drei Vierersprünge
    X = lambda n: -114 + n*19
    c = linie("M-126 26H126", NACHT, 5) + pfad("M136 26L122 18V34Z", NACHT) + "".join(linie(f"M{X(n)} {17 if n % 4 == 0 else 20}V{37 if n % 4 == 0 else 32}", NACHT, 4 if n % 4 == 0 else 3) for n in range(13))
    for t in range(3):
        x0, x1 = X(4*t), X(4*t+4); f, fd, _ = FA[t]
        c += linie(f"M{x0} 14C{x0+6} -54 {x1-12} -54 {x1-3} 4", f if t != 1 else GELB_D, 8) + pfad(f"M{x1} 16L{x1-13} -1L{x1+5} -5Z", f if t != 1 else GELB_D)
    c += "".join(wort(str(n), X(n), 74, 34, NACHT) for n in (0, 4, 8, 12))
    # 4 die Rechnung
    d = wort("3 · 4", 0, -8, 84, NACHT) + wort("=", -62, 72, 74, NACHT) + wort("12", 30, 74, 88, ROT)
    lagen = ((322, 171, -1.5, a, .94), (638, 169, 1.5, b, .94), (322, 391, 1.2, c, .94), (638, 393, -1.2, d, .94))
    o += "".join(karte(x, y, w, g(i, s=k)) for x, y, w, i, k in lagen)
    # Fäden verbinden die vier Karten rundherum
    P = (((444, 190), (516, 188)), ((650, 258), (642, 306)), ((516, 394), (444, 390)), ((306, 304), (314, 256)))
    for (x0, y0), (x1, y1) in P:
        bx, by = (0, 26) if abs(x1-x0) > abs(y1-y0) else ((16 if x0 > 480 else -16), 0)
        d_ = f"M{x0} {y0}Q{(x0+x1)/2+bx} {(y0+y1)/2+by} {x1} {y1}"
        o += linie(d_, "#5F3522", 6, 'opacity=".3" transform="translate(3 6)"') + linie(d_, ROT, 5.5)
    for x, y in (q for paar in P for q in paar):
        o += kreis(x+3, y+4, 10, "#5F3522", 'opacity=".35"') + kreis(x, y, 10, NACHT) + kreis(x-3, y-3, 3.5, "#A3C4FB")
    # Schnecke auf dem Rahmen
    o += g(pfad("M-34 0C-34 -10 -20 -10 -10 -10H26C30 -24 30 -34 34 -36C44 -38 48 -28 46 -16C44 -4 36 0 26 0Z", GRUEN_H) + linie("M36 -34L32 -50M43 -33L48 -48", GRUEN_H, 4) + kreis(32, -51, 4, NACHT) + kreis(48, -49, 4, NACHT) + kreis(-4, -26, 24, ORANGE) + linie("M-4 -26C-10 -26 -10 -36 0 -36C12 -36 12 -14 -4 -14C-22 -14 -22 -42 -2 -44", ORANGE_D, 5), 222, 45, .68)
    return o + licht(140, -120, a=.2, breit=260)

@bild("did-lernstrategien", (150, -70, 650, 665))
def lernstrategien():
    o = rect(0, -80, B, 90, "#8FC4EE") + vl(((0, "#8FC4EE"), (.45, "#D5E9F2"), (.75, "#FFE3B8"), (1, "#FFD29A")), h=420) + rect(0, 419, B, 121, "#FFD29A")
    o += sonne(120, 150, 52) + wolke(330, 70, .8) + wolke(850, 120, .9) + linie("M392 140q9 -9 18 0q9 -9 18 0M440 112q7 -7 14 0q7 -7 14 0", "#3B5FB8", 3.5)
    o += pfad("M-20 420L130 260L230 350L340 236L520 430Z", "#A9B8E0") + pfad("M700 400L850 230L1000 390V430Z", "#A9B8E0") + pfad("M340 236L312 268L334 262L352 276L370 268Z", "#F4F6FF") + pfad("M850 230L822 262L842 257L860 272L880 262Z", "#F4F6FF")
    # der Berg
    berg = "M296 490L470 270L512 252L598 108L682 232L718 244L920 490Z"
    o += pfad(berg, "#7FA86A") + in_form(pfad(berg, "#000"), pfad("M598 108L660 250L636 330L720 420L700 500H940V100Z", "#5F8A58") + pfad("M598 108L512 252L470 270L440 310L500 298L540 320L580 280L620 300L660 268L718 244L682 232Z", "#A58FB0") + pfad("M598 108L640 300L660 268L718 244L682 232Z", "#846C94"))
    o += pfad("M598 108L556 178L578 170L592 190L610 168L628 186L646 180Z", "#FFFDF6") + pfad("M598 108L610 168L628 186L646 180Z", "#DCE4F5")
    # Wiesen
    o += pfad("M-20 438C140 380 300 430 430 452S700 420 980 432V560H-20Z", "#9CC873") + pfad("M-20 500C200 460 420 510 620 492S860 470 980 488V610H-20Z", "#82B460")
    for x, y, s in ((60, 424, .55), (100, 438, .38), (385, 448, .42), (870, 436, .6), (914, 450, .4), (830, 446, .34)): o += tanne(x, y, s)
    # Serpentinenweg zum Gipfel
    st = (("M438 560C470 500 650 500 668 452", 56, 40), ("M668 452C684 410 500 404 494 364", 36, 26), ("M494 364C490 326 640 318 640 276", 24, 17), ("M640 276C640 240 560 224 576 190", 15, 11), ("M576 190C590 164 610 144 599 114", 10, 6))
    o += "".join(linie(d, "#B98A58", w+6) for d, w, _ in st) + "".join(linie(d, "#F6DCA6", w) for d, w, _ in st)
    o += linie("M452 540C500 496 636 500 664 456M660 436C630 408 520 400 500 372M510 344C540 326 620 318 634 288", "#D9B176", 4, 'stroke-dasharray="3 16"')
    def fahne(x, y, s, f, fd, z):
        return g(schatten(4, 2, 22, 5) + rect(-4, -92, 8, 94, BRAUN, 3) + kreis(0, -94, 7, GELB) + pfad("M4 -88C26 -98 40 -78 66 -86V-44C40 -36 26 -56 4 -46Z", f) + pfad("M38 -86C48 -83 56 -83 66 -86V-44C56 -40 48 -42 38 -46Z", fd) + wort(z, 30, -55, 36, "#FFFDF6"), x, y, s)
    o += fahne(434, 518, 1, ROT, ROT_D, "1") + fahne(462, 364, .82, BLAU, BLAU_D, "2") + fahne(668, 276, .66, ORANGE, ORANGE_D, "3")
    # Gipfelfahne
    o += schein(598, 96, 75, "#FFF3B0", .95) + rect(595, 44, 7, 68, BRAUN_D, 3) + pfad("M602 46C622 38 636 58 664 48V82C636 92 622 72 602 80Z", ROT) + pfad("M636 55C648 58 656 54 664 48V82C656 87 646 86 636 80Z", ROT_D) + stern(625, 63, 11, GELB_H) + kreis(598, 42, 6, GELB)
    # Wegweiser
    o += schatten(724, 522, 60, 9) + rect(706, 300, 18, 222, BRAUN, 6) + rect(716, 300, 8, 222, BRAUN_D, 4) + kreis(715, 300, 13, BRAUN)
    def schild(y, w, z):
        return g(pfad("M-78 0L-52 -28H52Q62 -28 62 -18V18Q62 28 52 28H-52Z", "#5F3522", 'opacity=".25" transform="translate(5 7)"') + pfad("M-78 0L-52 -28H52Q62 -28 62 -18V18Q62 28 52 28H-52Z", HOLZ_H) + pfad("M-66 13H62V18Q62 28 52 28H-52Z", HOLZ) + z + kreis(48, -16, 3.5, BRAUN), 708, y, 1, w)
    o += schild(332, -4, kreis(-10, -4, 13, "#BFE0FF", f'stroke="{NACHT}" stroke-width="6"') + linie("M0 7L14 18", NACHT, 8))
    o += schild(393, 3, g(pfad("M-30 0L-16 -9V9Z", CREME) + pfad("M-30 0L-24 -4V4Z", NACHT) + rect(-16, -9, 32, 18, ROT) + rect(-16, 2, 32, 7, ROT_D) + rect(16, -9, 8, 18, METALL_D) + rect(23, -9, 10, 18, ROT_H, 4), -4, 0, 1, -30))
    o += schild(454, -3, linie("M-24 0L-8 16L20 -16", GRUEN_D, 10))
    # Kind mit Rucksack und Karte
    x, y, s = 268, 396, 1.28
    o += schatten(x+6, 540, 130, 18, "#2F5A2C", .35)
    o += rect(x-128, y-132, 104, 178, TUERKIS, 40) + rect(x-128, y-40, 34, 76, TUERKIS_D, 16) + rect(x-112, y-160, 80, 34, ROT, 17) + rect(x-112, y-145, 80, 19, ROT_D, 9) + rect(x-86, y-163, 9, 40, CREME, 3)
    o += mensch(x, y, s, 1, "braun", "bob", (GELB, GELB_D), ((-92, -6, -42, 26), (92, -12, 62, 20)), "lacht", .9, hose=(NACHT, NACHT_D), neig=-6)
    o += linie(f"M{x-52} {y-108}C{x-74} {y-80} {x-72} {y-30} {x-68} {y}", TUERKIS_D, 17) + linie(f"M{x+46} {y-110}C{x+66} {y-82} {x+66} {y-40} {x+60} {y-4}", TUERKIS_D, 17)
    # Karte in beiden Händen
    k = pfad("M-90 -48L-30 -62L30 -46L90 -60V48L30 62L-30 46L-90 60Z", "#FFF6DF") + pfad("M-30 -62L30 -46V62L-30 46Z", "#F1E1BC") + pfad("M-90 14C-60 -6 -50 34 -30 24V46L-90 60Z", "#BFE0A8") + pfad("M50 -50L90 -60V-10C70 0 56 -20 50 -50Z", "#A9D0F5")
    k += linie("M-70 34C-30 40 -34 -6 4 4S36 -12 48 -28", ROT, 6, 'stroke-dasharray="8 11"') + linie("M42 -36L60 -18M60 -36L42 -18", ROT_D, 7) + kreis(-70, 34, 8, NACHT) + poly(((-62, -18), (-50, -40), (-38, -18)), "#8AA86A")
    o += g(pfad("M-90 -48L-30 -62L30 -46L90 -60V48L30 62L-30 46L-90 60Z", "#1B2440", 'opacity=".2" transform="translate(6 9)"') + k, x+12, y+36, 1.02, -3)
    h, hd = HAUT[1]
    o += g(rect(-16, -11, 42, 22, hd, 11) + rect(-16, -11, 40, 17, h, 9), x-78, y+38, 1, -14) + g(rect(-26, -11, 42, 22, hd, 11) + rect(-24, -11, 40, 17, h, 9), x+100, y+28, 1, 12)
    # Vordergrund: Steine, Gras, Blumen, Marienkäfer
    o += pfad("M40 560C50 500 100 490 140 520C170 530 180 545 186 560Z", "#B7B0C4") + pfad("M108 500C140 502 170 530 186 560H130Z", "#948CA6")
    o += gras(170, 540, 1.3, "#4F7F3A") + gras(420, 546, 1.1, "#4F7F3A") + gras(868, 540, 1.4, "#4F7F3A") + gras(40, 544, 1.1, "#4F7F3A")
    o += blume(196, 546, 50, .8, CREME) + blume(400, 548, 44, .8, ROT) + blume(846, 540, 70, .9, CREME) + blume(908, 546, 46, .8, ROT)
    o += g(ell(0, 0, 13, 10, ROT) + pfad("M6 -9C16 -7 16 7 6 9Z", NACHT) + linie("M-13 0H7", NACHT, 2) + kreis(-6, -4, 2.5, NACHT) + kreis(-4, 5, 2.5, NACHT), 112, 500, 1, -24)
    return o + licht(40, -40, a=.18, breit=220)

@bild("did-sichern", (168, -70, 690, 700))
def sichern():
    o = rect(-20, -90, 1000, 740, "#2B1B52") + kreis(470, 290, 390, FL_T, 'opacity=".75"') + schein(450, 290, 400, FL, .7)
    o += "".join(linie(f"M{x} -40V580", "#22143F", 5, 'opacity=".5"') for x in (60, 190, 770, 900))
    o += "".join(funkel(x, y, r, "#FFE9C4") for x, y, r in ((130, 90, 13), (320, 60, 9), (560, 44, 12), (88, 260, 8), (850, 330, 10), (756, 56, 7)))
    # Regalbrett
    Y = 446
    o += pfad("M150 468V540H176L214 468ZM746 468L784 540H810V468Z", BRAUN_D) + rect(60, Y+26, 840, 22, "#170F30", 8, 'opacity=".4"') + rect(60, Y, 840, 34, HOLZ, 8) + rect(60, Y+20, 840, 14, HOLZ_D, 6) + rect(68, Y+2, 824, 6, HOLZ_H, 3, 'opacity=".8"') + linie("M110 462H280M520 458H700", HOLZ_D, 3)
    def glas(x, inhalt, farbe, deckel=True, hoehe=236, b=166):
        h, r = hoehe, b/2
        form = f"M{-r+26} {-h}H{r-26}V{-h+18}C{r-26} {-h+30} {r} {-h+34} {r} {-h+66}V-30Q{r} 0 {r-30} 0H{-r+30}Q{-r} 0 {-r} -30V{-h+66}C{-r} {-h+34} {-r+26} {-h+30} {-r+26} {-h+18}Z"
        k = ell(0, 2, r+34, 16, farbe, 0, 'opacity=".28"') + schein(0, -h*.42, r*1.7, farbe, .6)
        k += pfad(form, "#CBE6FF", 'opacity=".2"') + in_form(pfad(form, "#000"), schein(0, -h*.4, r*1.15, farbe, .95) + schein(0, -h*.4, r*.6, "#FFF6D0", .8) + rect(r-24, -h, 40, h, "#1B1040", 0, 'opacity=".2"')) + inhalt
        k += f'<path d="{form}" fill="none" stroke="#DCEEFF" stroke-width="6" stroke-opacity=".9"/>'
        k += linie(f"M{-r+15} {-h+74}V-40", "#FFFFFF", 9, 'opacity=".55"') + linie(f"M{-r+15} -20V-18", "#FFFFFF", 9, 'opacity=".55"') + linie(f"M{r-14} {-h+80}V{-h+130}", "#FFFFFF", 5, 'opacity=".4"') + linie(f"M{-r+34} -9H{r-34}", "#FFFFFF", 4, 'opacity=".35"')
        k += rect(-r+20, -h-4, b-40, 14, "#DCEEFF", 7, 'opacity=".9"')
        if deckel:
            k += rect(-r+17, -h-30, b-34, 34, ROT, 8) + rect(r-48, -h-30, 31, 34, ROT_D, 8) + "".join(rect(-r+28+i*15, -h-24, 5, 22, ROT_D if i < 6 else "#A93222", 2.5) for i in range(int((b-50)/15))) + rect(-r+22, -h-29, b-60, 5, ROT_H, 2.5)
        return g(k, x, Y+2)
    def zeichen(t, x, y, gr, f, w=0): return g(wort(t, 3, gr*.36+4, gr, "#5A2A70") + wort(t, 0, gr*.36, gr, f), x, y, 1, w)
    # 1: Buchstaben und Ziffern
    a = zeichen("A", -30, -148, 76, CREME, -12) + zeichen("3", 34, -108, 68, GELB, 10) + zeichen("b", -32, -64, 66, BLAU_H, 8) + zeichen("7", 30, -40, 58, "#FFB9A8", -10) + zeichen("m", 24, -176, 44, GRUEN_H, 12)
    # 2: Blatt, Stern, Glühbirne
    birne = schein(0, 0, 58, "#FFF3A0", 1) + pfad("M-14 22C-16 10 -32 4 -32 -13C-32 -31 -18 -44 0 -44C18 -44 32 -31 32 -13C32 4 16 10 14 22Z", "#FFE46B") + pfad("M0 -44C18 -44 32 -31 32 -13C32 4 16 10 14 22H4C10 6 22 0 22 -13C22 -30 12 -41 0 -44Z", GELB) + linie("M-9 20L-11 -8L-4 0L0 -10L4 0L11 -8L9 20", "#C9761A", 3.5) + rect(-15, 21, 30, 20, METALL_D, 4) + linie("M-15 28H15M-14 35H14", "#8D99A3", 3) + ell(-18, -22, 5, 9, "#FFFDF0", 35)
    b = g(birne, 0, -136) + g(blatt(0, 0, 92, 30, 0, "#5CC98A", GRUEN) + linie("M-10 0H70M24 0L40 -13M44 0L60 -11M30 0L46 13", GRUEN_D, 3), -54, -34, 1, -32) + stern(34, -58, 34, "#FFD84E", .25) + stern(31, -61, 17, "#FFF0A8", .25)
    # 3: noch offen, wird gerade verschlossen
    c = zeichen("?", -28, -60, 62, "#FFB9A8", -14) + stern(30, -46, 24, GELB_H, -.2) + zeichen("9", 28, -118, 62, CREME, 12) + zeichen("Z", -26, -142, 62, GRUEN_H, -6) + kreis(8, -178, 11, GELB) + kreis(8, -178, 5, ORANGE)
    o += glas(272, a, "#FF9ECF") + glas(455, b, "#FFD75A") + glas(638, c, "#7FE0C8", deckel=False)
    # Deckel schräg, Hand schraubt zu
    h, d = HAUT[2]
    DX, DY = 638, 192
    o += g(rect(-68, -18, 136, 38, ROT, 9) + rect(36, -18, 32, 38, ROT_D, 9) + "".join(rect(-56+i*15, -11, 5, 25, ROT_D, 2.5) for i in range(8)) + rect(-62, -16, 106, 6, ROT_H, 3), DX, DY, 1, -5)
    arm = linie("M668 132L716 96", h, 62) + linie("M680 144L724 112", d, 22) + linie("M718 92L930 -56", GELB, 100) + linie("M740 118L946 -26", GELB_D, 36) + g(rect(-14, -58, 30, 116, GELB_D, 14), 716, 94, 1, -35)
    o += arm
    o += pfad("M588 172C578 146 596 122 626 116C660 108 696 112 706 138C714 160 708 188 696 200L672 170C640 162 610 166 588 172Z", h)
    for x, y, l, w in ((590, 172, 34, 14), (617, 164, 42, 6), (647, 164, 42, -2)):
        o += g(rect(-13, -12, 29, l+4, d, 14) + rect(-13, -12, 24, l, h, 12) + ell(-2, l-18, 6, 7.5, "#F3CBA8"), x, y, 1, w)
    o += linie("M694 150C714 166 708 192 694 204", h, 30) + linie("M702 164C712 180 704 196 694 204", d, 12) + ell(694, 202, 6, 8, "#F3CBA8", 40)
    o += linie("M550 172Q542 192 552 212M726 222Q740 208 738 190", CREME, 5, 'opacity=".85"')
    # Eichhörnchen schaut aufs Regal, eine Nuss im Arm
    ei = pfad("M20 -6C80 4 106 -44 92 -90C80 -128 34 -130 30 -100C27 -80 52 -76 58 -90C74 -68 60 -36 26 -40Z", ORANGE_D) + pfad("M26 -16C70 -8 90 -48 80 -86C70 -114 42 -114 38 -98C36 -88 48 -86 54 -94C80 -74 70 -28 26 -28Z", ORANGE)
    ei += pfad("M-34 0C-44 -46 -22 -76 4 -74C32 -70 42 -36 34 0Z", ORANGE) + pfad("M12 -73C36 -62 42 -32 34 0H12C24 -24 24 -50 12 -73Z", ORANGE_D) + pfad("M-30 -4C-40 -36 -28 -58 -14 -62C-2 -40 -4 -18 -8 -4Z", "#FFE3BC")
    ei += ell(10, -4, 24, 13, ORANGE_D) + ell(-24, -1, 18, 7, ORANGE_D)
    ei += pfad("M-4 -120L4 -154L18 -118Z", ORANGE_D) + pfad("M-28 -116L-22 -150L-8 -118Z", ORANGE) + pfad("M-22 -122L-20 -140L-13 -121Z", "#FFE3BC")
    ei += ell(-12, -96, 33, 29, ORANGE) + ell(-32, -86, 21, 16, "#FFE3BC", -8) + kreis(-22, -104, 8, NACHT) + kreis(-24, -107, 2.8, "#FFFFFF") + kreis(-51, -90, 5, NACHT) + linie("M-44 -79Q-36 -74 -30 -79", BRAUN_D, 2.5)
    ei += ell(-32, -45, 14, 17, BRAUN) + pfad("M-47 -52C-44 -68 -20 -68 -17 -52Z", BRAUN_D) + linie("M-32 -65L-30 -72", BRAUN_D, 4) + linie("M-4 -54Q-14 -34 -34 -38", ORANGE_D, 13)
    o += schatten(790, Y+4, 62, 8, "#3A1E10", .35) + g(ei, 780, Y+3, 1.02)
    # zweiter Deckel liegt bereit
    o += schatten(128, Y+3, 56, 7, "#3A1E10", .35) + rect(82, Y-24, 92, 26, ROT, 7) + rect(148, Y-24, 26, 26, ROT_D, 7) + "".join(rect(92+i*14, Y-19, 5, 17, ROT_D, 2.5) for i in range(4)) + rect(88, Y-23, 58, 5, ROT_H, 2.5)
    return o
