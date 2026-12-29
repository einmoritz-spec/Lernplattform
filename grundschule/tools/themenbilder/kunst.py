"""Themenbilder Kunst (Entwürfe, noch nicht eingebaut)"""
from kit import *
from bauen import bild
F1, F2, F3, F4 = FACH.setdefault("kunst", ("#F9D9E8", "#F3BBD6", "#D8719F", "#7B2A55"))
def pinsel(l=300, f=ROT, stiel=(HOLZ, HOLZ_D), br=30):
    """Pinsel, Spitze bei (0, 0), Stiel nach rechts; f = Farbe an den Borsten"""
    b = br/2; haar = pfad(f"M0 0C{b*1.2} {-b*1.3} {b*2.6} {-b*1.25} {b*4} {-b}V{b}C{b*2.6} {b*1.25} {b*1.2} {b*1.3} 0 0Z", "#5B3A2A")
    s = haar + in_form(haar, rect(0, -40, b*2.5, 80, f) + rect(0, b*.25, 200, 40, "#1B2440", 0, 'opacity=".2"'))
    s += rect(b*3.9, -b, b*3.2, br, METALL, 3) + rect(b*3.9, b*.2, b*3.2, b*.8, METALL_D, 2) + "".join(rect(b*x, -b, 3, br, "#9BA7B0") for x in (4.6, 6.3))
    return s + pfad(f"M{b*7} {-b*.95}C{b*10} {-b*1.15} {b*12} {-b*.8} {l} {-b*.3}Q{l+8} 0 {l} {b*.3}C{b*12} {b*.8} {b*10} {b*1.15} {b*7} {b*.95}Z", stiel[0]) + pfad(f"M{b*7} {b*.15}L{l+4} 0Q{l+4} {b*.3} {l} {b*.3}C{b*12} {b*.8} {b*10} {b*1.15} {b*7} {b*.95}Z", stiel[1]) + linie(f"M{b*8} {-b*.5}L{l*.8} {-b*.35}", "#FFFFFF", 4, 'opacity=".35"')
def topf(x, y, f, d, s=1):
    """offenes Farbglas von schräg oben, Mitte des Deckelrands bei (x, y)"""
    g_ = pfad("M-58 0V72C-58 96 58 96 58 72V0Z", "#EAF4F7") + in_form(pfad("M-58 0V72C-58 96 58 96 58 72V0Z", "#000"), rect(-60, 14, 130, 90, f) + rect(18, -10, 60, 120, d) + rect(-46, 16, 11, 54, "#FFFFFF", 5, 'opacity=".45"'))
    return g(schatten(10, 88, 74, 14, F4, .28) + g_ + ell(0, 0, 58, 21, "#F7FBFC") + ell(0, 2, 49, 15.5, d) + ell(-3, 4, 44, 12, f), x, y, s)

@bild("farben-mischen", (190, 0, 540, 540))
def farben_mischen():
    o = rect(0, 0, B, H, F2) + pfad("M0 0H700L380 540H0Z", F1)
    # Malpapier, leicht gedreht
    o += g(rect(-318, -206, 660, 452, F4, 6, 'opacity=".2"') + rect(-330, -222, 660, 452, "#FFFDF6", 6) + pfad("M330 60V230H120Z", "#F4EAD8"), 478, 330, 1, -3)
    # drei Farbseen, wo sie sich treffen, entsteht die neue Farbe
    kl = lambda x, y, r, sa: (lambda z: "M" + "C".join(z))([])
    def see(x, y, r, p):
        n = len(p); P = [(x+cos(2*pi*i/n)*r*q, y+sin(2*pi*i/n)*r*q) for i, q in enumerate(p)]; d = f"M{P[0][0]:.0f} {P[0][1]:.0f}"
        for i in range(n):
            a, b, c, e = P[i-1], P[i], P[(i+1) % n], P[(i+2) % n]; d += f"C{b[0]+(c[0]-a[0])/6:.0f} {b[1]+(c[1]-a[1])/6:.0f} {c[0]-(e[0]-b[0])/6:.0f} {c[1]-(e[1]-b[1])/6:.0f} {c[0]:.0f} {c[1]:.0f}"
        return pfad(d+"Z", "#000")
    ge = see(462, 226, 122, (1.02, .96, 1, 1, .97, 1.08, 1, 1.05, .94, 1.04)); ro = see(380, 366, 122, (1, .96, 1.03, .95, 1.1, 1, .98, 1, 1, .97)); bl = see(546, 366, 122, (1.06, 1, .95, 1.05, 1, 1, .97, 1, 1.02, .96))
    for s in (ge, ro, bl): o += g(s.replace("#000", F4), 5, 9, 1, 0, 'opacity=".22"')
    BL, BLD = "#2F6FD8", "#2458B4"
    o += ge.replace("#000", "#FBCB3E") + ro.replace("#000", ROT) + bl.replace("#000", BL)
    o += in_form(ge, ro.replace("#000", "#F58A2C") + bl.replace("#000", GRUEN)) + in_form(ro, bl.replace("#000", "#7A4AA0")) + in_form(ge, in_form(ro, bl.replace("#000", "#6B4632")))
    # Schlieren, Glanz
    o += linie("M400 160C430 132 476 126 508 138", "#FFE79A", 9) + linie("M284 344C288 316 304 292 322 280", "#F58A72", 9) + linie("M618 300C640 320 650 346 650 372", "#6FA0EE", 8) + linie("M404 268c14 -10 26 -6 34 4s18 10 28 4", "#FFB25E", 7) + linie("M508 268c10 12 26 8 34 20", "#7CCB9C", 7) + linie("M452 420c10 -10 22 -4 24 8s8 18 14 14", "#A57BC9", 7)
    # Kleckse
    for x, y, r, f in ((262, 238, 13, ROT), (240, 262, 6, ROT), (590, 180, 11, "#FBCB3E"), (616, 200, 5, "#FBCB3E"), (690, 452, 14, BL), (716, 436, 6, BL), (466, 506, 9, "#7A4AA0")): o += ell(x+2, y+3, r, r*.9, F4, 0, 'opacity=".2"') + ell(x, y, r, r*.9, f) + ell(x-r*.3, y-r*.35, r*.28, r*.2, "#FFFFFF", -30, 'opacity=".6"')
    # Farbgläser oben
    o += topf(166, 60, ROT, ROT_D) + topf(306, 38, "#FBCB3E", GELB_D) + topf(884, 196, BL, BLD, 1.05)
    # Pinsel rührt im Grün, zweiter liegt im Papierrand
    o += g(pinsel(380, F4, (F4, F4), 34).replace("#5B3A2A", F4).replace(METALL, F4).replace(METALL_D, F4).replace("#9BA7B0", F4).replace("#FFFFFF", F4), 536, 302, 1, -25, 'opacity=".22"') + g(pinsel(380, GRUEN, (TUERKIS, TUERKIS_D), 34), 526, 280, 1, -30)
    o += schatten(120, 462, 130, 9, F4, .22) + g(pinsel(270, ROT, (GELB, GELB_D), 28), 246, 416, 1, 164)
    # Marienkäfer ist durch die Farbe gelaufen
    o += "".join(ell(712+i*17, 424-i*3+(8 if i % 2 else -5), 4.500, 3, BL, -8, 'opacity=".75"') for i in range(6)) + g(linie("M-14 -12L-20 -20M0 -14L0 -23M14 -12L18 -20M-14 12L-20 20M0 14L0 23M14 12L18 20", NACHT, 4) + ell(18, 0, 10, 11, NACHT) + ell(-2, 0, 21, 17, ROT) + pfad("M-22 0C-20 20 14 22 19 0Z", ROT_D) + linie("M-22 0H18", NACHT, 2.500) + "".join(kreis(a, b, 3.500, NACHT) for a, b in ((-10, -8), (4, -8), (-10, 8), (4, 8))), 838, 400, 1, 12)
    return o + licht(150, -80, a=.3)

@bild("drucken", (404, 0, 540, 540))
def drucken():
    o = rect(0, 0, B, H, "#F5C9A6") + "".join(rect(0, y, B, 134, f) + rect(0, y, B, 5, "#FBDDC2") + linie(f"M0 {y+44}C240 {y+30} 520 {y+66} 960 {y+40}M0 {y+92}C300 {y+104} 640 {y+78} 960 {y+96}", "#E3AC82", 4) for y, f in ((0, "#EEBD96"), (137, "#F2C49E"), (274, "#EEBD96"), (411, "#F2C49E")))
    def fisch(f, loch, auge):
        """Fisch, schaut nach links, Mitte (0, 0)"""
        k = pfad("M-128 4C-96 -62 -10 -78 62 -14L122 -62C112 -22 112 26 124 66L62 18C-6 78 -92 70 -128 4Z", "#000")
        s = k.replace("#000", f) + in_form(k, "".join(linie(f"M{x} -80C{x+30} -30 {x+30} 34 {x} 80", loch, 6) for x in (-66,)) + "".join(linie(f"M{-26+c*27+(r % 2)*13} {-34+r*21}q11 11 0 21", loch, 5) for r in range(4) for c in range(4) if -26+c*27+(r % 2)*13 < 60) + "".join(linie(f"M{76+i*3} {y}L{110} {y*1.9}", loch, 5) for i, y in enumerate((-18, 2, 22))))
        s += pfad("M-30 -62C-4 -96 34 -90 48 -72L38 -34C14 -54 -8 -62 -30 -62Z", f) + linie("M2 -78L14 -56M24 -78L32 -54", loch, 5) + pfad("M-20 60C-10 86 16 92 32 84L16 48Z", f)
        return s + kreis(-92, -10, 11, loch) + kreis(-92, -10, 5, f) + linie("M-122 14Q-108 18 -100 12", loch, 5)
    wel = lambda f: "".join(linie(f"M{x} {y}q14 -14 28 0t28 0t28 0", f, 7) for x, y in ((-150, -100), (60, 104), (-140, 108))) + "".join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="none" stroke="{f}" stroke-width="6"/>' for x, y, r in ((-146, -34, 9), (-158, -62, 6), (110, -100, 9)))
    DR, DRD, DRH = "#2C6FB5", "#1E5290", "#5C9BD8"
    # Druckplatte links: erhaben, was druckt; schaut nach links
    pl = rect(-186, -138, 372, 276, "#000", 8)
    o += g(rect(-176, -124, 376, 284, BRAUN_D, 8, 'opacity=".28"') + rect(-186, -128, 372, 280, "#8E9C92", 8) + pl.replace("#000", "#C9D3C4") + in_form(pl, pfad("M60 -140H190V140H-40Z", "#B9C5B5") + "".join(linie(f"M{x} {y}l{q} -9", "#A3B2A2", 4) for x, y, q in ((-170, 40, 22), (-60, -112, 24), (20, 118, 26), (150, 30, 20), (140, -40, 18), (-60, 112, 22), (30, -120, 24), (-168, 70, 18))))
        + g(fisch(DRD, DRD, DRD) + wel(DRD), 4, 7) + g(fisch(DR, "#C3CEBF", DR) + wel(DR) + linie("M-104 -28C-74 -56 -30 -62 6 -50", DRH, 7), 0, 0), 262, 196, .98, -4)
    # Abzug rechts, seitenverkehrt, Ecke rollt sich hoch
    pa = pfad("M-196 -152H196V84C190 120 160 146 118 152H-196Z", "#000")
    o += g(g(pa.replace("#000", BRAUN_D), 12, 16, 1, 0, 'opacity=".25"') + pa.replace("#000", "#FFFDF6") + in_form(pa, g(fisch(DR, "#FFFDF6", DR) + wel(DR), 0, 0, -1) + koerner("#FFFDF6", 26, -120, 120, -56, 56, 5, (2, 4)) + pfad("M196 -152V152H40Z", "#1B2440", 'opacity=".05"')) + pfad("M196 84C166 78 136 78 112 92C126 108 126 130 118 152C160 146 190 120 196 84Z", "#EADFC9") + pfad("M196 84C166 78 136 78 112 92C134 90 164 88 196 84Z", "#FFFFFF"), 684, 232, 1.06, 5)
    # Farbplatte mit Walze vorn
    o += pfad("M96 414L470 398L506 540H70Z", BRAUN_D, 'opacity=".25"') + pfad("M92 402L464 386L500 540H60Z", "#DDEBF0") + pfad("M92 402L464 386L466 396L90 412Z", "#FFFFFF")
    fa = pfad("M140 432C200 416 330 418 412 414C430 440 440 480 442 540H112C116 500 122 460 140 432Z", DR); o += fa + in_form(fa, "".join(linie(f"M{120+i*2} {446+i*17}C220 {436+i*17} 340 {450+i*17} 450 {436+i*17}", DRD if i % 2 else DRH, 4, 'opacity=".55"') for i in range(6)))
    wz = rect(-96, -31, 192, 62, "#000", 12)
    walze = linie("M0 -14V-14", METALL_D, 1) + linie("M-112 0V-66H0V-96", "#7D8A97", 11) + linie("M112 0V-66H0", "#5D6975", 11) + rect(-19, -224, 38, 134, ROT, 17) + rect(3, -222, 16, 130, ROT_D, 9) + rect(-12, -210, 7, 92, ROT_H, 3) + rect(-114, -9, 228, 18, "#5D6975", 6) + wz.replace("#000", DR) + in_form(wz, rect(-100, 6, 200, 40, DRD) + rect(-86, -23, 172, 9, DRH, 4))
    o += g(walze.replace(ROT_D, BRAUN_D).replace(ROT_H, BRAUN_D).replace(ROT, BRAUN_D).replace("#7D8A97", BRAUN_D).replace("#5D6975", BRAUN_D).replace(DRH, BRAUN_D).replace(DRD, BRAUN_D).replace(DR, BRAUN_D), 356, 486, 1.05, 28, 'opacity=".25"') + g(walze, 338, 470, 1.05, 28)
    # Fingerabdruck auf dem Tisch
    o += g("".join(f'<path d="M{-r} {r*.55}A{r} {r*1.25} 0 1 1 {r} {r*.55}" fill="none" stroke="{DR}" stroke-width="3.500" stroke-linecap="round" opacity=".8"/>' for r in (5, 11, 17, 23)), 880, 486, 1, 24)
    # Messer zum Schneiden
    return o + licht(330, -80, a=.25)
