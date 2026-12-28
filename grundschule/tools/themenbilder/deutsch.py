"""Themenbilder Deutsch"""
from kit import *
from bauen import bild
F1, F2, F3, F4 = FACH["deutsch"]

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
