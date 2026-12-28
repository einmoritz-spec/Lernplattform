"""Themenbilder Schulgarten"""
from kit import *
from bauen import bild
F1, F2, F3, F4 = FACH["schulgarten"]
def erdreich(y, saat=3):
    return rect(0, y, B, H-y, ERDE) + pfad(f"M0 {y}H960V{y+22}C860 {y+38} 800 {y+18} 700 {y+26}C560 {y+40} 470 {y+16} 330 {y+28}C200 {y+38} 100 {y+18} 0 {y+28}Z", ERDE_H) + pfad(f"M0 {y+150}C300 {y+120} 600 {y+170} 960 {y+140}V540H0Z", ERDE_D) + koerner([ERDE_H, "#54301F", "#A8764F"], 44, 0, B, y+44, 532, saat, (4, 11)) + "".join(linie(f"M{x} {y+4}q4 -16 10 -20M{x+8} {y+4}q0 -12 -6 -18", F4, 4) for x in range(20, 950, 74))
def wurm(x, y, s=1): return g(linie("M0 0C16 -22 34 -20 46 0S78 20 94 -4", "#E58B7B", 13) + linie("M4 -6C18 -24 34 -20 44 -4", "#F3AB9C", 4) + kreis(94, -5, 2.5, "#5A2D2A"), x, y, s)

@bild("aussaat-keimung", (480, 70, 440, 470))
def keimung():
    d, v = verlauf([(0, "#F3F6C4", 1), (1, "#DDEB9A", 1)]); o = d + rect(0, 0, B, H, v) + sonne(300, 120, 52) + wolke(120, 80, .8) + wolke(560, 70, .6) + huegel(230, F2, 34) + huegel(280, "#A9C95A", 26, 2) + laubbaum(60, 262, .62, "#8DB552", "#6F9A3E", "#A9CB6A") + busch(250, 292, .5, "#8DB552", "#6F9A3E")
    o += erdreich(300)
    bo = lambda x, y, w, q=1: g(pfad("M-34 0C-34 -26 -8 -28 4 -22C30 -26 40 -4 32 12C24 30 -34 30 -34 0Z", "#F4DFB0") + pfad("M-34 0C-30 14 10 10 34 4C34 30 -30 32 -34 0Z", "#DDBE82") + ell(-14, -10, 9, 4, "#FFF6DC", -20), x, y, q, w)
    wz = "#F6EAD2"
    o += bo(150, 400, 10, 1.1) + bo(355, 392, -10) + linie("M365 404C377 432 361 452 371 492", wz, 8) + linie("M369 440C384 452 388 462 390 474", wz, 5) + linie("M357 370C345 334 351 300 377 300", "#A5CF5B", 12) + ell(382, 304, 14, 9, "#C5E07A", 30)
    o += linie("M590 380V210", "#7DB33F", 13) + linie("M590 380C590 420 580 440 588 500M590 400C560 420 548 432 536 460M590 410C620 426 630 440 644 466", wz, 7) + linie("M556 424C546 428 536 428 526 436M624 430C636 430 644 434 654 432", wz, 4) + bo(590, 372, 0, .7) + blatt(590, 214, 100, 32, -28) + blatt(590, 214, 100, 32, -152)
    o += linie("M790 380V104", "#7DB33F", 14) + linie("M790 370C788 430 796 450 786 520M790 390C750 410 730 430 716 480M790 390C826 410 850 440 860 486M788 430C764 450 756 470 752 510M792 440C812 456 820 476 822 506", wz, 7)
    for y, l in ((250, 104), (180, 90), (112, 68)): o += blatt(790, y, l, l*.32, -24) + blatt(790, y, l, l*.32, -156)
    o += linie("M812 220C826 214 838 208 852 206", GRUEN_H, 3)
    # Marienkäfer und Regenwurm
    o += g(kreis(0, 0, 11, ROT) + pfad("M0 -11A11 11 0 0 1 0 11Z", ROT_D) + kreis(-10, 0, 6, NACHT) + kreis(3, -4, 2.4, NACHT) + kreis(4, 5, 2.4, NACHT), 868, 226, 1, 30) + wurm(200, 482)
    return o

@bild("gemueseanbau", (255, 20, 450, 500))
def gemuese():
    d, v = verlauf([(0, "#F3F6C4", 1), (1, "#D6E68C", 1)]); o = d + rect(0, 0, B, H, v) + sonne(170, 96, 52) + wolke(420, 66, .7) + wolke(820, 90, .9) + huegel(196, "#BAD26A", 40) + tanne(700, 190, .5, "#93B94F", "#7AA33E") + tanne(740, 192, .7, "#93B94F", "#7AA33E")
    # Hase schaut hinter dem Hügel hervor
    ha = "".join(ell(x, -64, 13, 40, "#B98A62", w) + ell(x, -60, 6, 27, "#E9B9A2", w) for x, w in ((-16, -8), (18, 14))) + ell(0, 0, 38, 36, "#B98A62") + ell(0, 14, 17, 14, "#E9D2B4") + kreis(-13, -6, 5, "#2A2230") + kreis(13, -6, 5, "#2A2230") + kreis(-15, -8, 1.8, "#fff") + kreis(11, -8, 1.8, "#fff") + ell(0, 6, 6, 4, "#D9705E")
    o += g(ha, 592, 222, .92) + huegel(258, F3, 34, 2) + erdreich(286, 5)
    def moehre(x, y, q, n):
        kr = ""
        for k, a in enumerate((-70, 70, -36, 36, 0)):
            f = GRUEN_D if k % 2 else GRUEN; h = -150 + abs(a)*.5; kr += linie(f"M0 0C{r_(a*.3)} -60 {r_(a*.8)} -90 {a} {h}", f, 12) + "".join(ell(a*t+(9 if m else -9), h*t-4, 15, 7, f, -40 if m else 40) for t in (.5, .75, 1) for m in (0, 1))
        r = "M-46 6C-50 -14 50 -14 46 6C44 90 22 170 0 226C-22 170 -44 90 -46 6Z"
        return g(ell(6, 100, 52, 128, "#4A2817", 0, 'opacity=".35"') + kr + pfad(r, ORANGE) + in_form(pfad(r, "#000"), pfad("M8 -20C24 60 14 160 0 230H60V-20Z", ORANGE_D) + ell(-26, 34, 8, 30, "#FFB068", 8)) + linie("M-34 60H-16M12 84H30M-24 118H-8M6 146H18", "#C85B10", 5) + linie("M0 220Q4 236 -3 250", "#C85B10", 3), x, y, q)
    for a in ((80, 292, .74, 0), (880, 292, .78, 1), (270, 294, .88, 2), (690, 294, .92, 3), (480, 290, 1.02, 4)): o += moehre(*a)
    return o + wurm(770, 500, .9) + koerner("#B9AFA0", 5, 60, 420, 470, 525, 9, (9, 15))
