"""Themenbilder Kunst (Entwürfe, noch nicht eingebaut)"""
from kit import *
from bauen import bild
F1, F2, F3, F4 = FACH["kunst"]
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

def zufallsform(p, r=5, saat=1, n=14):
    """Punkte eines Vielecks mit gerissener Kante verbinden"""
    z = random.Random(saat); o = []
    for (x0, y0), (x1, y1) in zip(p, p[1:]+p[:1]):
        l = math.hypot(x1-x0, y1-y0); m = max(2, int(l/n)); o += [(x0+(x1-x0)*i/m+z.uniform(-r, r), y0+(y1-y0)*i/m+z.uniform(-r, r)) for i in range(m)]
    return "M"+"L".join(f"{x:.0f} {y:.0f}" for x, y in o)+"Z"
def oval(x, y, a, b, n=16, w=0): return [(x+cos(2*pi*i/n)*a*cos(w)-sin(2*pi*i/n)*b*sin(w), y+cos(2*pi*i/n)*a*sin(w)+sin(2*pi*i/n)*b*cos(w)) for i in range(n)]

@bild("farben-entdecken", (190, 0, 580, 540))
def farben_entdecken():
    o = rect(0, 0, B, H, "#F4E2C6") + "".join(rect(x, 0, 158, H, f) + rect(x, 0, 4, H, "#E0C49A") for x, f in ((0, "#F6E6CC"), (160, "#F1DCBC"), (320, "#F6E6CC"), (480, "#F1DCBC"), (640, "#F6E6CC"), (800, "#F1DCBC")))
    knopf = lambda f, d: kreis(0, 0, 17, d) + kreis(-1, -1.5, 15, f) + f'<circle cx="-1" cy="-1" r="10.5" fill="none" stroke="{d}" stroke-width="2.5"/>' + "".join(kreis(a, b, 2.3, F4) for a, b in ((-4.5, -4.5), (3, -4.5), (-4.5, 3), (3, 3)))
    lb = lambda f, d: pfad("M-24 0C-12 -18 12 -18 26 0C12 18 -12 18 -24 0Z", f) + pfad("M-24 0C-12 18 12 18 26 0Z", d) + linie("M-33 1H20", d, 2.5)
    stein = lambda f, d: pfad("M-20 4C-20 -14 -4 -18 8 -14C22 -10 24 10 10 14C-4 18 -20 16 -20 4Z", f) + pfad("M8 -14C22 -10 24 10 10 14C4 16 -2 16 -8 14C10 8 14 -4 8 -14Z", d) + ell(-8, -7, 5, 3, "#FFF", -25, 'opacity=".5"')
    feder = lambda f, d: pfad("M-30 6C-20 -14 10 -18 32 -8C20 8 -8 16 -30 6Z", f) + pfad("M-30 6C-8 4 14 0 32 -8C20 8 -8 16 -30 6Z", d) + linie("M-40 9C-10 5 12 0 28 -7", CREME, 2)
    baust = lambda f, d: rect(-20, -12, 40, 26, f, 3) + rect(-20, 5, 40, 9, d, 3) + "".join(ell(a, -5, 6, 5, d) + ell(a-1, -7, 6, 5, f) for a in (-10, 10))
    perle = lambda f, d: kreis(0, 0, 13, f) + pfad("M9 -9A13 13 0 0 1 -9 9A16 16 0 0 0 9 -9Z", d) + kreis(-4, -4, 3.5, "#FFF", 'opacity=".7"')
    deckel = lambda f, d: kreis(0, 0, 19, d) + "".join(kreis(cos(i*pi/6)*18, sin(i*pi/6)*18, 3.2, d) for i in range(12)) + kreis(-1, -1, 15, f)
    wolle = lambda f, d: linie("M-26 6C-14 -18 -2 16 8 -4S22 -14 28 4", d, 8) + linie("M-26 4C-14 -20 -2 14 8 -6S22 -16 28 2", f, 6)
    stift_ = lambda f, d: pfad("M-34 0L-20 -8V8Z", HOLZ_H) + pfad("M-34 0L-28 -3.5V3.5Z", f) + rect(-20, -8, 50, 16, f, 2) + rect(-20, 2, 50, 6, d, 2)
    bluete = lambda f, d: "".join(ell(cos(i*2*pi/6)*11, sin(i*2*pi/6)*11, 9, 7, f if i % 2 else d, i*60) for i in range(6)) + kreis(0, 0, 6, GELB if f != GELB else ORANGE)
    A = [knopf, lb, stein, feder, baust, perle, deckel, wolle, stift_, bluete]
    farb = ((ROT, ROT_D), (ORANGE, ORANGE_D), ("#FBCB3E", GELB_D), (GRUEN, GRUEN_D), (BLAU, BLAU_D), ("#8A62BE", LILA))
    X, Y = 480, 508
    for b, (f, d) in enumerate(farb):
        r = 438-b*52; n = max(5, int(pi*r/67)); o += f'<path d="M{X-r} {Y}A{r} {r} 0 0 1 {X+r} {Y}" fill="none" stroke="{f}" stroke-width="47" opacity=".16"/>'
        for i in range(n+1):
            a = pi+pi*i/n; x, y = X+cos(a)*r, Y+sin(a)*r; fn = A[(i*3+b*7) % len(A)]
            if not (-40 < y < 560): continue
            w = a*180/pi+90+((i*53+b*31) % 40-20); o += ell(x+4, y+7, 21, 15, F4, w, 'opacity=".2"') + g(fn(f, d), x, y, 1.02, w if fn is not baust else w*.4)
    # Kinderhand legt den letzten Knopf
    o += g(flache_hand(4, (ROT, ROT_D), "rechts", 200), 470, 478, .92, -4) + g(knopf("#8A62BE", LILA), 462, 362, 1.15)
    return o + licht(120, -90, a=.25)

@bild("punkt-linie-muster", (438, 0, 522, 540))
def punkt_linie():
    S = "#231F33"; o = rect(0, 0, B, H, F3) + pfad("M0 0H480L240 540H0Z", "#DF82AC") + g(rect(-430, -250, 880, 520, F4, 6, 'opacity=".3"') + rect(-442, -264, 880, 520, "#FFFDF6", 6), 490, 282, 1, -2)
    pa = pfad("M50 40L922 12L940 520L68 552Z", "#000"); m = ""
    H_ = lambda y, h, s: huegel(y, "#000", h, s)
    # Sonne aus Punkten und Strahlen
    m += "".join(kreis(172+cos(i*pi/(3*k))*k*13, 150+sin(i*pi/(3*k))*k*13, 5-k*.5, S) for k in (1, 2, 3) for i in range(6*k)) + kreis(172, 150, 6, S) + "".join(linie(f"M{172+cos(t)*56:.0f} {150+sin(t)*56:.0f}L{172+cos(t)*(84 if i % 2 else 72):.0f} {150+sin(t)*(84 if i % 2 else 72):.0f}", S, 5) for i, t in enumerate([i*pi/8 for i in range(16)]))
    def hg(form, muster, hinter="#FFFDF6"): return form.replace("#000", hinter) + in_form(form, muster) + form.replace('fill="#000"', f'fill="none" stroke="{S}" stroke-width="7"')
    m += hg(H_(300, 46, 2.6), "".join(linie("M"+"L".join(f"{x} {y+(0 if j % 2 else 16)}" for j, x in enumerate(range(-20, 1000, 20))), S, 5) for y in range(236, 420, 26)))
    m += hg(H_(372, 40, .4), "".join(kreis(x+(r % 2)*17, 312+r*24, 6.5 if (r+x//34) % 3 else 3.5, S) for r in range(7) for x in range(0, 960, 34)), F2)
    m += hg(H_(424, 34, 4), "".join(linie("M-20 "+str(y)+"q15 -22 30 0"+"t30 0"*33, S, 5) for y in range(392, 540, 21)))
    sp = "M0 0"+"".join(f"L{cos(i*.5)*i*.92:.1f} {sin(i*.5)*i*.92:.1f}" for i in range(1, 27))
    m += hg(H_(486, 26, 1.4), "".join(g(linie(sp, S, 4.5), x, 500+(q % 2)*12) for q, x in enumerate(range(30, 960, 54))), F1)
    # Baum mit Strichmustern
    m += rect(352, 214, 20, 120, "#FFFDF6") + linie("M352 336V230M372 336V230M362 326V240", S, 5) + kreis(362, 164, 72, F2) + in_form(kreis(362, 164, 72, "#000"), "".join(linie(f"M{280+i*17} 80l-60 170", S, 4) for i in range(14)) + "".join(linie(f"M{230+i*17} 80l60 170", S, 4) for i in range(14))) + f'<circle cx="362" cy="164" r="72" fill="none" stroke="{S}" stroke-width="7"/>'
    o += in_form(pa, m)
    # die Linie, die gerade entsteht, und der Stift
    o += linie("M452 96C470 60 492 60 504 96S540 132 554 96L572 64L590 118L608 64L626 118L644 70C660 60 690 76 684 100C678 124 646 120 650 100C654 84 676 92 700 104C722 114 740 128 752 146", S, 7)
    st = pfad("M0 0L16 -7V7Z", S) + rect(14, -9, 20, 18, METALL_D) + pfad("M32 -11L66 -19V19L32 11Z", "#3A3552") + rect(64, -20, 330, 40, S, 5) + rect(64, 4, 330, 16, "#120F1E", 5) + rect(96, -20, 12, 40, ROT) + rect(118, -13, 230, 6, "#5B5575", 3)
    return o + g(st.replace(S, F4).replace("#120F1E", F4).replace("#3A3552", F4).replace(METALL_D, F4).replace(ROT, F4).replace("#5B5575", F4), 764, 160, 1, 26, 'opacity=".22"') + g(st, 753, 147, 1, 20)

@bild("schrift-gestalten", (62, 0, 540, 540))
def schrift():
    o = rect(0, 0, B, H, "#3F3560") + pfad("M0 0H640L380 540H0Z", "#4B4070") + g(rect(-398, -226, 830, 468, "#17112B", 6, 'opacity=".45"') + rect(-412, -240, 830, 468, "#FFFDF6", 6) + pfad("M418 40V228H100Z", "#F4EAD8") + "".join(rect(-412, y, 830, 3, "#F3BBD6") for y in (-150, 126)), 452, 284, 1, -1.5)
    # A als Leiter
    A = linie("M116 408L212 132M308 408L212 132", HOLZ_D, 30) + linie("M112 404L208 128", HOLZ_H, 24) + linie("M304 404L208 128", HOLZ, 24) + "".join(linie(f"M{208-k*.348+6:.0f} {128+k}H{208+k*.348-6:.0f}", HOLZ_D, 17) + linie(f"M{208-k*.348+6:.0f} {125+k}H{208+k*.348-6:.0f}", HOLZ_H, 10) for k in (92, 148, 204))
    o += schatten(212, 420, 120, 8, F4, .2) + A
    # Maus klettert hinauf
    ma = linie("M6 28C10 56 34 50 30 74", "#C98A8A", 4.5) + ell(0, 6, 20, 26, "#A79AA6") + ell(6, 10, 14, 22, "#8B7D8C") + kreis(-14, -36, 12, "#A79AA6") + kreis(14, -36, 12, "#8B7D8C") + kreis(14, -36, 7, "#E8B5B0") + kreis(-14, -36, 7, "#E8B5B0") + kreis(0, -22, 16, "#B8ACB7") + linie("M-14 -2L-26 -14M14 -2L26 -14", "#A79AA6", 7)
    o += g(ma, 210, 246, 1)
    # B als Schmetterling
    X = 418
    fl = pfad("M0 -138C70 -156 150 -132 150 -70C150 -22 84 -4 0 -4Z", "#000"); f2 = pfad("M0 0C96 -2 168 20 166 72C162 126 84 134 0 122Z", "#000")
    o += g(fl.replace("#000", "#8A62BE") + in_form(fl, ell(82, -74, 40, 34, GELB, -14) + ell(84, -74, 21, 18, ROT, -14) + pfad("M160 -140V20H60C130 -10 150 -60 140 -140Z", LILA, 'opacity=".55"')) + f2.replace("#000", ROT) + in_form(f2, ell(92, 64, 42, 31, "#FFE3A3", 10) + ell(94, 64, 21, 16, TUERKIS, 10) + pfad("M150 20V140H40C110 120 124 70 112 20Z", ROT_D, 'opacity=".55"')) + "".join(kreis(x, y, 6, CREME) for x, y in ((112, -128), (136, -104), (140, -60), (152, 88), (128, 108))), X-8, 280, 1.04)
    o += rect(X-24, 128, 30, 282, NACHT, 15) + rect(X-6, 134, 12, 270, NACHT_D, 6) + linie(f"M{X-14} 132C{X-24} 104 {X-44} 96 {X-56} 100M{X-4} 132C{X+4} 100 {X+24} 90 {X+40} 94", NACHT, 5) + kreis(X-58, 100, 6.5, NACHT) + kreis(X+42, 94, 6.5, NACHT) + kreis(X-15, 150, 3.5, "#FFF") + kreis(X-3, 150, 3.5, "#FFF")
    # C als Mond
    ni = kreis(706, 270, 116, "#000"); o += ni.replace("#000", NACHT) + in_form(ni, "".join(kreis(x, y, r, "#FFE9C4") for x, y, r in ((780, 220, 3), (744, 300, 3.5), (790, 300, 2.5), (720, 206, 2.5), (752, 250, 4), (770, 344, 3))))
    mo = "M770 206C738 162 672 160 632 206C592 254 594 322 640 358C682 390 742 378 772 336C740 346 704 338 684 312C660 282 666 234 700 212C720 200 748 198 770 206Z"
    o += pfad(mo, GELB) + in_form(pfad(mo, "#000"), pfad("M590 330C640 340 700 350 790 320V400H590Z", GELB_D) + kreis(640, 240, 11, "#EFAE2C") + kreis(652, 312, 15, "#D98F1A") + kreis(686, 190, 8, "#EFAE2C")) + linie("M640 268Q650 276 660 268", BRAUN_D, 4)
    # Bandzugfeder schreibt einen Schwung
    o += pfad("M560 470C600 430 640 440 640 462C640 486 604 484 612 462C624 432 690 430 724 456L730 448C694 416 612 420 598 458C586 500 656 502 656 460C654 424 596 418 552 464Z", F3)
    fe = pfad("M-9 5L9 -5L30 -20L74 -24V24L34 22Z", METALL) + pfad("M-9 5L4 -2L74 2V24L34 22Z", METALL_D) + linie("M2 0H44", "#5D6975", 2.5) + kreis(48, 0, 4.5, "#5D6975") + rect(70, -20, 40, 40, GELB_D, 5) + pfad("M108 -18C200 -26 300 -14 380 -6V8C300 16 200 24 108 18Z", ROT) + pfad("M108 2H380V8C300 16 200 24 108 18Z", ROT_D)
    o += g(pfad("M0 0L30 -20L74 -24L380 -6V8L74 24L34 22Z", "#17112B"), 742, 470, 1, -36, 'opacity=".25"') + g(fe, 727, 452, 1, -42)
    return o + licht(200, -90, a=.16)

@bild("collage-montage", (240, 0, 600, 540))
def collage():
    o = rect(0, 0, B, H, "#8FC8C4") + pfad("M0 0H560L320 540H0Z", "#9DD2CD")
    def riss(p, f, inh="", saat=1, r=4): 
        c = (sum(x for x, y in p)/len(p), sum(y for x, y in p)/len(p)); aus = [(c[0]+(x-c[0])*(1+9/max(30, math.hypot(x-c[0], y-c[1]))), c[1]+(y-c[1])*(1+9/max(30, math.hypot(x-c[0], y-c[1])))) for x, y in p]
        d1, d2 = zufallsform(aus, r, saat), zufallsform(p, r*.6, saat+50); return pfad(d1, "#1F4F52", 'opacity=".25" transform="translate(5 8)"') + pfad(d1, "#FFFDF6") + pfad(d2, f) + (in_form(pfad(d2, "#000"), inh) if inh else "")
    # Schnipsel am Rand
    o += riss([(30, 60), (130, 40), (150, 120), (50, 140)], ORANGE, "", 3) + riss([(850, 400), (940, 420), (920, 500), (840, 480)], LILA, "", 4) + riss([(60, 250), (110, 236), (120, 290), (70, 300)], GELB, "", 5)
    # Grundbogen
    o += g(rect(-330, -236, 676, 492, "#1F4F52", 4, 'opacity=".25"') + rect(-340, -250, 676, 492, F1, 4), 470, 276, 1, 1.5)
    o += riss([(150, 440), (260, 424), (400, 440), (560, 422), (700, 436), (790, 430), (784, 516), (140, 506)], GRUEN, "".join(linie(f"M{x} 420l{12} 100", GRUEN_D, 4) for x in range(130, 800, 30)), 6)
    zeitung = "".join(rect(x, y, b, 5, "#8D8A86") for y in range(190, 480, 15) for x, b in ((250, 74), (334, 84), (430, 66), (506, 90)) if (x+y) % 7) + rect(340, 262, 170, 22, "#4A4744") + rect(340, 292, 120, 12, "#4A4744")
    karo = lambda x0, y0: rect(x0, y0, 300, 300, "#F7FCFD") + "".join(rect(x0+i*28, y0, 14, 300, ROT, 0, 'opacity=".6"') + rect(x0, y0+i*28, 300, 14, ROT, 0, 'opacity=".6"') for i in range(11))
    # Schwanz aus Streifen, Beine
    for i, (f, w) in enumerate(((TUERKIS, -38), (GELB, -16), (LILA, 6), (ORANGE, 28))): o += g(riss([(-150, -13), (-20, -13), (-20, 13), (-150, 13), (-168, 0)], f, "", 20+i, 3), 278, 320, 1, w)
    for i, x in enumerate((318, 382, 486, 546)): o += riss([(x-17, 370), (x+17, 370), (x+15, 462), (x-15, 462)], (BLAU, ROT, BLAU, ROT)[i], "".join(rect(x-30, 380+q*22, 60, 9, CREME) for q in range(4)), 30+i, 2.5) + riss([(x-20, 458), (x+30, 458), (x+30, 476), (x-20, 476)], NACHT, "", 40+i, 2)
    # Hals, Körper, Flügel, Kopf
    o += riss([(500, 330), (574, 350), (640, 180), (572, 150)], TUERKIS, "".join(kreis(520+i % 4*36+(i//4 % 2)*18, 180+i//4*30, 7, "#7CC5C2") for i in range(28)), 9)
    o += riss(oval(424, 320, 162, 86), "#EFEBE2", zeitung, 10)
    o += riss([(404, 318), (350, 220), (300, 178), (370, 170), (446, 196), (500, 262), (490, 326)], ROT, karo(280, 150), 11, 3)
    o += riss([(628, 60), (600, 8), (650, 30), (664, 4), (690, 34), (732, 10), (716, 62)], GELB, "", 12, 3) + riss(oval(668, 122, 74, 62), ORANGE, ell(706, 160, 60, 50, ORANGE_D), 13)
    o += riss([(730, 106), (812, 130), (734, 154)], GELB, "", 14, 2.5)
    o += kreis(674, 108, 25, "#1F4F52", 'opacity=".3"') + kreis(670, 104, 25, BLAU_D) + kreis(669, 102, 22, BLAU) + f'<circle cx="669" cy="102" r="16" fill="none" stroke="{BLAU_D}" stroke-width="3"/>' + "".join(kreis(669+a, 102+b, 3.6, NACHT_D) for a, b in ((-6, -6), (6, -6), (-6, 6), (6, 6))) + linie("M663 96L675 108M675 96L663 108", CREME, 2.5)
    # Klebestift und Schere
    o += g(rect(-24, -70, 56, 150, "#1F4F52", 10, 'opacity=".25"') + rect(-30, -78, 56, 150, GELB, 10) + rect(6, -78, 20, 150, GELB_D, 8) + rect(-30, -30, 56, 52, ROT) + rect(6, -30, 20, 52, ROT_D) + rect(-22, -106, 40, 32, "#FFFDF6", 6), 104, 420, 1, -24)
    sc = lambda a, b, c, d_: linie("M0 0L-20 -150", a, 21) + linie("M0 0L34 -146", b, 21) + "".join(f'<ellipse cx="{x}" cy="66" rx="29" ry="40" fill="none" stroke="{f}" stroke-width="17" transform="rotate({w} {x} 66)"/>' for x, f, w in ((-34, d_, 16), (30, c, -16))) + linie("M0 0L-18 32", d_, 17) + linie("M0 0L16 32", c, 17) + kreis(0, 0, 9, NACHT)
    o += g(sc("#1F4F52", "#1F4F52", "#1F4F52", "#1F4F52"), 866, 246, 1, 14, 'opacity=".22"') + g(sc(METALL_D, METALL, BLAU, BLAU_D), 858, 234, 1, 14)
    return o + licht(300, -90, a=.22)

@bild("plastisches-gestalten", (205, 0, 590, 540))
def plastisch_gestalten():
    o = rect(0, 0, B, H, F1) + pfad("M560 0H960V420H760Z", F2) + rect(0, 0, B, 20, HOLZ_D) + rect(0, 20, B, 8, BRAUN_D, 0, 'opacity=".3"') + rect(0, 416, B, 124, HOLZ) + rect(0, 416, B, 11, HOLZ_H) + linie("M0 470C240 460 560 484 960 466M0 512C300 520 660 500 960 514", "#B07338", 4)
    # Drahtfigur im Sprung hinten
    D = "#5D6975"; o += rect(702, 376, 130, 40, HOLZ_D, 5) + rect(702, 376, 130, 10, HOLZ_H, 5) + linie("M768 378C770 340 758 300 764 262", D, 5)
    fi = f'<circle cx="26" cy="-104" r="24" fill="none" stroke="{D}" stroke-width="6"/>' + linie("M8 -110C24 -124 40 -112 44 -96M14 -92C28 -90 40 -100 42 -114", D, 4) + linie("M16 -82C0 -50 4 -26 -6 0M22 -80C12 -50 14 -26 0 2M10 -66C-30 -86 -52 -110 -84 -112M12 -62C50 -58 74 -84 98 -112M-6 0C-46 -2 -66 26 -112 14M-2 2C30 20 50 -6 96 26L112 12", D, 6) + linie("M4 -72C16 -66 4 -58 14 -50C0 -46 14 -36 2 -30C12 -24 0 -18 6 -10M-40 -96C-34 -88 -48 -94 -44 -84M56 -74C62 -66 48 -70 52 -60M-50 6C-44 14 -58 10 -54 20M48 6C52 14 40 14 46 22", D, 4)
    o += g(fi, 768, 250, 1.02)
    # Drehscheibe mit Nashorn
    T, TD, TH = "#C9734A", "#A3552F", "#E2966D"
    o += schatten(440, 508, 280, 16, BRAUN_D, .4) + rect(212, 470, 440, 30, "#6B7884", 10) + ell(432, 470, 220, 26, "#A9B5BF") + ell(432, 466, 212, 22, "#C7D0D7")
    nk = "M250 330C240 250 300 214 372 220C420 206 470 214 506 236C534 226 560 236 580 252C610 262 634 290 648 318C654 336 640 350 620 350C590 356 566 350 548 336C542 360 536 372 530 384C536 410 536 436 534 460H482C482 440 478 424 470 408C430 420 380 420 344 408C340 426 338 444 338 460H286C284 432 278 410 266 390C254 372 250 352 250 330Z"
    f = pfad(nk, "#000"); o += pfad("M322 392H372V458H322ZM446 392H494V458H446Z", TD) + f.replace("#000", T)
    o += in_form(f, pfad("M240 400C330 380 420 400 500 376C560 372 600 360 660 330V480H240Z", TD) + linie("M284 262C310 236 350 232 392 236", TH, 14) + linie("M512 250C540 240 562 250 576 262", TH, 9) + linie("M372 222C352 280 352 330 366 398M500 238C484 280 488 330 506 372", TD, 7) + "".join(ell(x, y, 13, 9, TD, w, 'opacity=".45"') for x, y, w in ((310, 300, 20), (330, 350, -10), (420, 290, 0), (440, 344, 30), (404, 330, 0), (290, 340, 40))) + linie("M622 332C610 338 600 336 594 332", TD, 5))
    o += pfad("M604 268C606 230 624 204 648 186C650 216 648 250 634 286Z", TH) + pfad("M648 186C650 216 648 250 634 286L620 278C634 250 644 220 648 186Z", TD) + pfad("M574 252C572 232 580 216 592 206C598 222 598 242 592 262Z", TH) + pfad("M520 244C506 222 508 198 520 184C534 198 542 220 538 240Z", T) + pfad("M524 236C518 220 518 206 522 198C530 210 534 224 532 236Z", TD) + kreis(572, 290, 7.5, NACHT_D) + kreis(570, 287, 2.4, "#FFF") + linie("M560 276Q572 270 584 278", TD, 5) + ell(632, 312, 4, 5.5, TD) + linie("M252 300C232 306 226 330 232 350", T, 11) + ell(232, 354, 8, 13, TD)
    o += "".join(linie(f"M{x} 456v-9", TH, 5) for x in (298, 312, 326, 494, 508, 522))
    # zwei Hände formen am Rücken
    o += g(flache_hand(1, (TUERKIS, TUERKIS_D), "links", 300), 330, 172, 1.0, 166) + g(flache_hand(1, (TUERKIS, TUERKIS_D), "rechts", 300), 466, 168, 1.0, 194)
    # Tonklumpen, Modellierholz, Schälchen
    o += schatten(112, 486, 88, 10, BRAUN_D, .35) + pfad("M36 482C24 440 60 402 112 404C164 402 194 446 184 482Z", T) + pfad("M130 406C170 414 192 450 184 482H120C152 460 152 430 130 406Z", TD) + linie("M64 444C76 426 92 420 108 420", TH, 9) + "".join(kreis(x, y, r, T) for x, y, r in ((206, 490, 8), (690, 500, 9), (664, 512, 5)))
    o += g(rect(0, -7, 150, 14, HOLZ_H, 7) + pfad("M150 -7C180 -8 196 -2 204 0C196 4 180 8 150 7Z", HOLZ_H) + rect(0, 1, 150, 6, "#DDA968", 3), 720, 500, 1, -7)
    return o + licht(330, -60, a=.25)

@bild("land-art", (205, 0, 540, 540))
def land_art():
    o = rect(0, 0, B, H, "#6B5136") + "".join(ell(x, y, a, a*.45, f, w, 'opacity=".55"') for x, y, a, f, w in [(random.Random(i).randint(0, 960), random.Random(i+99).randint(0, 540), random.Random(i+7).randint(14, 34), ("#5A4229", "#7B6041", "#4F6B3A", "#80683F")[i % 4], random.Random(i+3).randint(0, 180)) for i in range(70)])
    # Moos und Licht
    o += ell(480, 280, 410, 250, "#57733C", 0, 'opacity=".55"') + ell(480, 280, 360, 214, "#6A8747", 0, 'opacity=".5"')
    def mischen(t):
        st = [(0, (142, 28, 34)), (.22, (190, 48, 36)), (.45, (226, 92, 36)), (.7, (244, 150, 44)), (1, (250, 208, 78))]
        for (a, c), (b, d) in zip(st, st[1:]):
            if t <= b: k = (t-a)/(b-a); return "#%02x%02x%02x" % tuple(int(p+(q-p)*k) for p, q in zip(c, d))
    # Spirale: innen dunkelrot, außen gelb, von schräg oben gesehen
    bl = []; th = 1.2
    while th < 6.6*pi:
        r = 16+th*10.6; bl.append((th, r)); th += 19/r
    n = len(bl); q = "M-20 0C-14 -15 6 -17 27 0C6 17 -14 15 -20 0Z"
    o += f'<defs><g id="lb"><path d="{q}" fill="#2E2414" opacity=".4" transform="translate(3 6)"/><path d="{q}"/><path d="M-20 0C-14 15 6 17 27 0Z" fill="#3A0E08" opacity=".22"/><path d="M-29 0H18" stroke="#3A0E08" stroke-opacity=".35" stroke-width="2.5"/></g></defs>'
    for i, (th, r) in enumerate(bl):
        x, y = 480+cos(th)*r*1.42, 276+sin(th)*r*.98; t = i/(n-1); f = mischen(t); s = .8+.5*t+(y-276)*.0006; w = math.degrees(math.atan2(cos(th)*.98, -sin(th)*1.42))+((i*47) % 34-17)+40
        o += f'<use href="#lb" transform="translate({x:.0f} {y:.0f}) rotate({w:.0f}) scale({s:.2f})" fill="{f}"/>'
    # Mitte: Kastanie, Rand: Steine, Ast, Pilz, Igel schaut zu
    o += ell(484, 284, 18, 13, "#2E2414", 0, 'opacity=".45"') + ell(480, 276, 18, 15, "#7A3B1E") + ell(476, 281, 9, 5, "#D9B78E") + ell(473, 270, 5, 3, "#C98B5E", -25)
    for x, y, a, b in ((64, 90, 40, 26), (126, 58, 26, 17), (40, 150, 24, 16), (890, 474, 44, 28), (828, 510, 28, 18), (926, 416, 22, 14)): o += ell(x+6, y+9, a, b, "#2E2414", 0, 'opacity=".4"') + ell(x, y, a, b, "#A8A79C") + in_form(ell(x, y, a, b, "#000"), ell(x+a*.4, y+b*.6, a, b*.9, "#85847B")) + ell(x-a*.35, y-b*.4, a*.3, b*.2, "#D3D2C6", -15)
    o += linie("M700 40C770 60 850 40 980 84", "#2E2414", 15, 'opacity=".35"') + linie("M700 30C770 50 850 30 980 74", BRAUN, 15) + linie("M702 27C770 46 850 26 980 70", "#A5673F", 5) + linie("M800 42L836 6", BRAUN, 8)
    ig = "".join(linie(f"M{cos(a)*34+8:.0f} {sin(a)*24-24:.0f}L{cos(a)*54+10:.0f} {sin(a)*42-24:.0f}", "#5B4433" if i % 2 else "#7B6048", 7) for i, a in enumerate([pi*.95+q*pi*1.12/15 for q in range(16)])) + pfad("M-40 0C-44 -34 -14 -56 14 -54C46 -52 62 -24 56 0Z", "#6B5140") + "".join(linie(f"M{x} {y}l7 -11", "#4A3628", 4) for x, y in ((-6, -26), (12, -34), (30, -24), (4, -10), (24, -8), (42, -12))) + pfad("M-26 -30C-44 -28 -60 -14 -72 -4C-60 4 -30 2 -18 0Z", "#E3BC8A") + kreis(-72, -5, 5, NACHT_D) + kreis(-42, -16, 3.500, NACHT_D) + kreis(-22, -30, 8, "#C99463") + ell(-20, 1, 9, 5, "#C99463") + ell(34, 1, 9, 5, "#A5673F")
    o += schatten(134, 484, 66, 10, "#2E2414", .45) + g(ig, 130, 482, -1.05)
    return o + licht(180, -80, "#FFEFB0", .3, 260, 780) + licht(560, -80, "#FFEFB0", .18, 140, 780)

@bild("schattentheater", (330, 0, 590, 540))
def schattentheater():
    d, v = verlauf([(0, "#2B1F47", 1), (1, "#4A3266", 1)]); o = d + rect(0, 0, B, H, v) + rect(0, 452, B, 90, "#2A1C3F") + rect(0, 452, B, 8, "#5B4180")
    # Leinwand schräg im Raum, Lichtkegel von links durch die Figur
    sw = "M498 62L884 20V452L498 414Z"
    o += pfad("M474 36L908 -8V480L474 440Z", HOLZ_D) + pfad("M474 36L486 35V441L474 440Z", HOLZ_H) + pfad("M474 440L908 480V466L474 426Z", BRAUN_D) + pfad("M474 36L908 -8V6L474 50Z", HOLZ)
    d2, v2 = verlauf([(0, "#FFF3C4", 1), (1, "#FFD583", 1)], "waagerecht"); o += d2 + pfad(sw, v2) + in_form(pfad(sw, "#000"), schein(690, 226, 260, "#FFFFFF", .7))
    dr = "M-96 34C-120 20 -128 -4 -112 -22C-104 -8 -92 0 -76 0C-60 -2 -52 -14 -44 -26C-70 -66 -58 -96 -34 -112C-30 -96 -22 -88 -10 -84C-8 -104 4 -116 20 -118C16 -104 22 -92 32 -84C44 -90 58 -88 70 -78C60 -74 52 -66 50 -54C44 -40 30 -34 26 -24C36 -26 48 -40 52 -58C70 -66 96 -60 112 -46C118 -40 116 -34 108 -34L82 -32L106 -24C104 -16 92 -12 78 -14C70 4 58 14 46 22C50 34 58 38 68 42H38L26 28C10 34 -8 34 -22 30L-24 42H-54L-46 26C-62 32 -78 38 -96 34Z"
    sch = pfad(dr, "#3A2550") + kreis(80, -48, 5, "#FFE3A3") + pfad("M110 -36C130 -46 134 -28 150 -40C146 -22 154 -20 164 -20C148 -8 128 -14 110 -26Z", "#3A2550")
    o += in_form(pfad(sw, "#000"), g(rect(-7, 20, 14, 300, "#3A2550", 0, 'opacity=".75"') + sch.replace("<path", '<path transform="skewY(-3)"', 0), 676, 250, 1.36, -3, 'opacity=".9"'))
    # Lichtkegel
    d3, v3 = verlauf([(0, "#FFE9A0", .8), (1, "#FFE9A0", .12)], "waagerecht"); o += d3 + pfad("M150 216L498 62V414L150 274Z", v3)
    # Lampe links
    o += schatten(92, 474, 78, 9, "#130B22", .5) + rect(34, 456, 110, 16, NACHT_D, 8) + linie("M88 460V330L52 270", METALL_D, 11) + linie("M86 458V332L50 272", METALL, 4) + g(pfad("M-60 -34C-60 -58 -20 -62 10 -50L64 -66V66L10 50C-20 62 -60 58 -60 34Z", ROT) + pfad("M-60 6H64V66L10 50C-20 62 -60 58 -60 34Z", ROT_D) + ell(64, 0, 15, 66, "#FFF6D0"), 90, 246) + schein(154, 246, 110, "#FFF6D0", .9)
    # Hand mit Figur am Stab
    fi = pfad(dr, GRUEN) + in_form(pfad(dr, "#000"), pfad("M-130 0C-40 20 40 0 130 -40V60H-130Z", GRUEN_D)) + kreis(80, -48, 5, CREME) + pfad("M110 -36C130 -46 134 -28 150 -40C146 -22 154 -20 164 -20C148 -8 128 -14 110 -26Z", ORANGE)
    o += rect(306, 256, 9, 180, HOLZ_H, 4) + rect(311, 256, 4, 180, HOLZ_D) + g(fi, 310, 232, .62)
    h, hd = HAUT[3]; o += linie("M310 408L280 560", ROT, 74) + linie("M328 420L304 560", ROT_D, 32) + rect(272, 420, 74, 26, CREME, 10, 'transform="rotate(12 310 432)"') + pfad("M282 420C274 392 282 366 304 362H330C346 366 348 400 338 424Z", h) + "".join(linie(f"M296 {372+i*14}H{330-i*2}", hd, 14) + linie(f"M296 {370+i*14}H{328-i*2}", h, 12) for i in range(4)) + linie("M286 392C286 372 300 362 316 356", h, 14)
    # Katze sitzt vor der Leinwand und staunt
    ka = pfad("M-32 0C-38 -46 -24 -70 -14 -78H14C28 -68 38 -44 32 0Z", "#1C1230") + pfad("M-28 -84L-30 -122L-10 -106H10L30 -122L28 -84C26 -62 -26 -62 -28 -84Z", "#1C1230") + linie("M28 -6C64 -4 70 -36 58 -54", "#1C1230", 11) + linie("M-28 -92L-29 -116M-30 -20C-34 -46 -24 -64 -18 -72", "#8F6BB5", 3)
    return o + schatten(740, 512, 70, 9, "#130B22", .5) + g(ka, 736, 512, .98) + "".join(kreis(x, y, 2.5, "#FFF3C4", 'opacity=".8"') for x, y in ((230, 230), (264, 190), (250, 292), (400, 160), (420, 300), (380, 340), (440, 220)))

@bild("bilder-betrachten", (205, 0, 560, 540))
def betrachten():
    o = rect(0, 0, B, H, "#E9B3CB") + pfad("M0 0H560L300 470H0Z", "#F0C2D6") + rect(0, 462, B, 80, "#B98A5A") + rect(0, 446, B, 18, CREME) + "".join(linie(f"M{x} 464L{(x-480)*1.35+480:.0f} 540", "#A37545", 4) for x in range(0, 961, 120))
    # Strahler und kleine Nachbarbilder
    o += "".join(rect(x-26, 0, 52, 12, NACHT, 4) + pfad(f"M{x-16} 12H{x+16}L{x+22} 30H{x-22}Z", NACHT) for x in (480,)) + pfad("M462 30H498L760 470H200Z", "#FFF6D8", 'opacity=".22"')
    for x, f in ((40, 0), (812, 1)):
        o += rect(x+6, 126, 108, 140, F4, 3, 'opacity=".25"') + rect(x, 118, 108, 140, CREME, 3) + rect(x+12, 130, 84, 116, (TUERKIS, GELB)[f]) + (kreis(x+54, 186, 28, ROT) + rect(x+12, 214, 84, 32, NACHT) if f == 0 else pfad(f"M{x+12} 246L{x+54} 150L{x+96} 246Z", BLAU) + kreis(x+76, 156, 11, ROT))
    # das große Bild: eigenes Motiv, ein Wal fliegt nachts über eine Stadt
    o += rect(222, 44, 532, 318, F4, 4, 'opacity=".3"') + rect(212, 32, 532, 318, GELB_D, 5) + rect(212, 32, 532, 9, "#FFDD8C", 4) + rect(212, 32, 9, 318, "#FBC857", 4) + rect(228, 48, 500, 286, "#A86E12") + rect(234, 54, 488, 274, "#253A78")
    bi = rect(234, 54, 488, 274, "#000"); i = "".join(f'<circle cx="640" cy="112" r="{r}" fill="none" stroke="{f}" stroke-width="13"/>' for r, f in ((58, "#3B5FA8"), (84, "#34528F"), (110, "#2E4886"))) + kreis(640, 112, 36, GELB) + kreis(630, 104, 12, "#FFE3A3") + "".join(linie(f"M{x} {y}h{l}", "#4B72BD", 7) for x, y, l in ((250, 84, 60), (290, 104, 90), (246, 150, 40), (560, 190, 80), (600, 212, 100), (250, 220, 70), (420, 74, 80))) + "".join(kreis(x, y, 4, "#FFE9C4") for x, y in ((300, 70), (380, 90), (520, 84), (270, 180), (560, 150), (700, 240)))
    wa = pfad("M-128 6C-130 -52 -50 -72 24 -48C62 -36 88 -18 108 -30C98 -50 106 -66 122 -74C126 -60 134 -54 150 -52C146 -34 134 -20 118 -14C98 34 28 58 -40 50C-92 46 -126 34 -128 6Z", "#000")
    i += g(wa.replace("#000", TUERKIS) + in_form(wa, pfad("M-140 14C-80 34 20 30 120 -6V80H-140Z", "#CFEDE8") + "".join(linie(f"M{-120+q*22} 24q20 22 44 26", "#8CC5C0", 4) for q in range(6)) + linie("M-90 -34C-50 -52 0 -48 30 -36", "#5FB5B3", 8)) + kreis(-86, -4, 6, NACHT_D) + pfad("M-34 30C-20 60 4 74 24 72C22 54 8 34 -8 24Z", TUERKIS_D), 436, 176, 1.12, -6)
    i += "".join(rect(x, y, w, 90, f) + (pfad(f"M{x-4} {y}L{x+w/2} {y-24}L{x+w+4} {y}Z", ROT_D if q % 2 else ORANGE_D) if q % 3 else "") + "".join(rect(x+a, y+12, 9, 13, GELB_H) for a in (9, w-20)) for q, (x, y, w, f) in enumerate(((240, 286, 50, "#6B4C9A"), (292, 268, 44, "#8A5CA8"), (340, 292, 56, "#5B4190"), (400, 276, 42, "#7A4C98"), (448, 296, 50, "#6B4C9A"), (504, 266, 46, "#8A5CA8"), (554, 290, 52, "#5B4190"), (612, 274, 44, "#7A4C98"), (662, 288, 56, "#6B4C9A"))))
    o += in_form(bi, i) + rect(500, 366, 74, 26, "#FFFDF6", 2) + linie("M510 375h50M510 384h30", "#B9A58A", 3)
    # Kinder von hinten, leere Sprechblasen
    o += schatten(360, 536, 90, 8, F4, .2) + ruecken(352, 496, 1.24, 3, "schwarz", "locken", (GELB, GELB_D), ((-76, -36, -70, 34), (104, -84, 104, -168))) + ruecken(620, 500, 1.18, 0, "rot", "bob", (TUERKIS, TUERKIS_D), None, -5)
    o += sprechblase(150, 268, 112, 74, CREME, "rechts") + sprechblase(728, 250, 128, 82, CREME, "links") + "".join(kreis(x, y, 6, F3) for x, y in ((182, 305), (206, 305), (230, 305), (766, 291), (792, 291), (818, 291)))
    return o
