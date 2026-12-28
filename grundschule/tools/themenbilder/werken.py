"""Themenbilder Werken"""
from kit import *
from bauen import bild
F1, F2, F3, F4 = FACH["werken"]
def knaeuel(x, y, r, f, d):
    k = kreis(x, y, r, d); return schatten(x+8, y+r, r*1.05, 9, F4, .3) + k + in_form(k, kreis(x-r*.2, y-r*.2, r, f) + "".join(linie(f"M{x-r} {r_(y-r*.6+q*r*.4)}Q{x} {r_(y-r*1.2+q*r*.4)} {x+r} {r_(y-r*.2+q*r*.4)}", d, 4) for q in range(5)) + linie(f"M{r_(x-r*.5)} {y-r}Q{x-r*.9} {y} {r_(x-r*.2)} {y+r}", d, 4))

@bild("weben", (200, 0, 560, 540))
def weben():
    o = rect(0, 0, B, H, F2) + pfad("M0 0H520L200 540H0Z", F1) + rect(0, 470, B, 70, F3) + rect(0, 470, B, 10, "#BF8450") + schatten(520, 500, 360, 20, F4, .25)
    # Regal mit Garn hinten
    o += rect(0, 150, 130, 14, HOLZ_D) + "".join(rect(x, 86, 34, 64, f, 8) + rect(x+22, 86, 12, 64, d, 6) + rect(x-3, 80, 40, 9, HOLZ_H, 3) + rect(x-3, 143, 40, 9, HOLZ_H, 3) for x, f, d in ((8, TUERKIS, TUERKIS_D), (50, ROT, ROT_D), (92, GELB, GELB_D)))
    o += rect(250, 60, 460, 440, "#FBE9D0") + pfad("M250 60H710V110H300V500H250Z", "#DDB98C", 'opacity=".6"')
    F = [ROT, ROT, GELB, CREME, TUERKIS, TUERKIS, GELB, ROT, ROT]
    o += "".join(rect(262+n*24.2, 60, 5, 210, "#D9B78E") for n in range(19))
    for r in range(9):
        y = 476 - r*26
        for n in range(19):
            o += rect(252+n*24.2, y-(0 if (n+r) % 2 else 4), 25, 24, F[r], 9) + (rect(252+n*24.2, y+14, 25, 8, "#3A1E10", 4, 'opacity=".16"') if (n+r) % 2 else rect(256+n*24.2, y, 15, 4, "#FFFFFF", 2, 'opacity=".22"'))
    o += linie("M252 238C360 226 440 214 560 196", TUERKIS, 14) + linie("M254 234C360 222 440 210 556 192", "#5FB3B0", 4)
    pf = lambda x: rect(x, 30, 58, 490, "#B87840", 14) + rect(x, 30, 24, 490, "#CC8F55", 14) + linie(f"M{x+36} 110C{x+44} 200 {x+30} 300 {x+40} 420", HOLZ_D, 3)
    o += pf(196) + pf(706) + rect(170, 22, 620, 50, HOLZ_D, 16) + rect(170, 22, 620, 20, HOLZ, 10) + rect(170, 488, 620, 60, HOLZ_D, 16) + rect(170, 488, 620, 20, HOLZ, 10)
    # Schiffchen in der Hand
    sch = pfad("M-110 0C-60 -40 60 -40 110 0C60 40 -60 40 -110 0Z", NACHT) + pfad("M-110 0C-60 40 60 40 110 0Z", NACHT_D) + rect(-62, -12, 90, 24, TUERKIS, 12) + linie("M-80 -14C-40 -30 20 -30 60 -20", "#4A63A8", 4)
    o += g(sch, 640, 178, 1, -9) + hand(672, 172, .72, 2, -14, (GELB, GELB_D))
    return o + knaeuel(862, 452, 58, ROT, ROT_D) + knaeuel(78, 462, 56, GELB, GELB_D) + linie("M118 500C150 516 170 500 200 512", GELB_D, 5) + licht(330, -40, a=.3)

@bild("saegen-feilen-schleifen", (110, 60, 480, 480))
def saegen():
    o = rect(0, 0, B, H, F4) + "".join(rect(0, y, B, 176, "#C98F5C") + rect(0, y, B, 6, "#DDA874") + linie(f"M0 {y+50}C300 {y+30} 500 {y+80} 960 {y+50}M0 {y+120}C240 {y+140} 620 {y+100} 960 {y+130}", "#B87F4E", 5) for y in (0, 180, 360))
    # Winkel und Bleistift liegen auf der Werkbank
    o += g(pfad("M6 8H266V44H42V186H6Z", F4, 'opacity=".35"') + rect(0, 0, 260, 34, METALL) + rect(0, 20, 260, 14, METALL_D) + rect(0, 0, 38, 178, HOLZ_D, 4) + rect(0, 0, 16, 178, HOLZ, 4) + "".join(rect(52+q*20, 0, 3, 12 if q % 5 else 18, NACHT) for q in range(10)), 640, 34, 1, 6)
    o += pfad("M0 334L960 254V424L0 504Z", F4, 'opacity=".4"') + pfad("M0 300L960 220V390L0 470Z", "#F6D29D") + pfad("M0 300L960 220V230L0 310Z", "#FCE6C0") + pfad("M0 440L960 360V390L0 470Z", "#DDA968")
    o += linie("M0 340C300 300 520 330 960 262M0 380C200 372 420 330 600 330S860 310 960 300M0 420C360 390 700 370 960 336", "#E8BC7F", 5) + ell(190, 400, 46, 13, "#D79E5C", -6) + ell(190, 400, 24, 6, "#B97B40", -6)
    z = "M0 0" + "".join(f"L{(n+.5)*13} 14L{(n+1)*13} 0" for n in range(38)) + "L494 -44L0 -150Z"
    gr = "M34 -168C-10 -196 -70 -196 -98 -160C-124 -120 -150 -50 -158 6C-162 40 -128 50 -104 28C-82 10 -40 14 34 14ZM-32 -140C-10 -140 -14 -90 -30 -50C-44 -20 -92 -14 -92 -44C-92 -84 -66 -140 -32 -140Z"
    s = g(pfad(z, "#7A4B28", 'opacity=".4"'), 12, 22) + g(pfad(gr, "#7A4B28", 'opacity=".4" fill-rule="evenodd"'), 12, 22) + pfad(z, METALL) + pfad("M0 -40L494 -20V0H0Z", METALL_D) + linie("M20 -132L470 -46", "#FFFFFF", 6) + pfad(gr, ROT, 'fill-rule="evenodd"')
    s += pfad("M34 -70V14C-40 14 -82 10 -104 28C-128 50 -162 40 -158 6C-120 0 -96 0 -72 -8C-40 -14 -24 -40 -16 -70Z", ROT_D) + linie("M-92 -146C-110 -112 -128 -60 -138 -20", ROT_H, 9) + "".join(kreis(12, y, 10, GELB_D) + kreis(10, y-2, 7, GELB) for y in (-130, -24))
    o += g(s, 340, 292, 1, 16) + g(stift(0, 0, 200, 0), 690, 470, 1, -12)
    # Hobelspäne und Sägemehl
    o += koerner(["#FBE3B8", "#F1C88F", "#E3B273"], 60, 420, 680, 452, 526, 6, (4, 10)) + "".join(linie(f"M{x} {y}c16 -26 44 -14 32 8c-10 16 -30 4 -18 -10", "#FBE3B8", 8) for x, y in ((620, 506), (300, 506), (150, 520)))
    return o + licht(260, -60, a=.3, breit=360)
