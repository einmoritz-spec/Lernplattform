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

# ---------- zweite Baustufe ----------
@bild("farben-wirkung", (170, 0, 620, 540))
def farben_wirkung():
    def szene(p):
        """dasselbe Haus am See, nur die Farben sind anders; Mitte bei x = 0"""
        d, v = verlauf([(0, p[0], 1), (1, p[1], 1)]); q = d + rect(-300, 0, 600, 300, v) + schein(96, 118, 150, p[2], .8) + kreis(96, 118, 40, p[2])
        q += pfad("M-300 300V222L-210 150L-130 214L-40 128L70 226L170 168L300 240V310Z", p[3]) + pfad("M-40 128L70 226L90 300H10C20 250 -10 190 -40 128ZM-210 150L-130 214L-120 300H-170C-160 240 -190 190 -210 150Z", p[4])
        q += pfad("M-300 262C-200 236 -80 268 40 252S220 246 300 262V330H-300Z", p[5])
        q += "".join(g(rect(-5, -10, 10, 14, p[7]) + pfad("M0 -116C34 -70 32 -10 0 -10C-32 -10 -34 -70 0 -116Z", p[6]) + pfad("M0 -116C34 -70 32 -10 0 -10C14 -40 12 -80 0 -116Z", p[7]), x, y, s) for x, y, s in ((-150, 306, 1.1), (-108, 310, .8), (150, 304, .95), (186, 308, 1.2)))
        haus = rect(-66, 212, 132, 100, p[8]) + rect(30, 212, 36, 100, p[9]) + rect(30, 128, 24, 46, p[9]) + pfad("M-86 216L0 138L86 216Z", p[10]) + pfad("M0 138L86 216H34Z", p[11]) + rect(-14, 256, 32, 56, p[11], 4) + kreis(10, 286, 3, p[12]) + "".join(rect(x, 238, 28, 30, p[12], 3) + rect(x+12, 238, 4, 30, p[11]) for x in (-52, 32))
        q += haus + rect(-300, 308, 600, 240, p[13]) + in_form(rect(-300, 312, 600, 240, "#000"), f'<g opacity=".38" transform="translate(0 624) scale(1 -1)">{haus}</g>') + rect(-300, 306, 600, 9, p[14])
        q += "".join(linie(f"M{x} {y}h{l}", p[15], 5) for x, y, l in ((-210, 352, 70), (-90, 382, 60), (60, 350, 80), (110, 412, 90), (-190, 430, 90), (-40, 452, 70), (40, 494, 110), (-230, 506, 70))) + in_form(rect(-300, 330, 600, 220, "#000"), ell(96, 440, 34, 74, p[2], 0, 'opacity=".4"'))
        return q + g(pfad("M-44 0H44L30 22H-30Z", p[11]) + rect(-3, -72, 6, 74, p[9]) + pfad("M6 -70L44 -10H6Z", p[12]) + pfad("M-6 -58L-34 -10H-6Z", p[8]), -110, 470, 1)
    warm = ("#F2603C", "#FBC36B", "#FFE08A", "#C9443A", "#A5322F", "#E98A34", "#D9602A", "#B4431F", "#FFD27A", "#F0A948", "#B5302C", "#8C2126", "#FFF0B0", "#E87A3A", "#9C3A22", "#FFC36E")
    kalt = ("#1F3F86", "#7FB4DE", "#E6F4FB", "#4A6CB4", "#35549A", "#3F8C96", "#2C6C86", "#1D4E6C", "#BFDCEE", "#8FB7D6", "#3A4C9C", "#28356F", "#EAF7FF", "#3C7DB8", "#1C4766", "#8CC4E4")
    li, re = pfad("M0 0H494L466 540H0Z", "#000"), pfad("M494 0H960V540H466Z", "#000")
    o = in_form(li, g(szene(warm), 318, 0)) + in_form(re, g(szene(kalt), 646, 0))
    return o + linie("M494 -10L466 550", "#FFFDF6", 14)

@bild("farben-herstellen", (190, 0, 600, 540))
def farben_herstellen():
    o = rect(0, 0, B, H, HOLZ) + "".join(rect(0, y, B, 6, "#AE7038") + linie(f"M0 {y+50}C260 {y+36} 600 {y+66} 960 {y+44}", "#B67A41", 4) for y in (0, 134, 268, 402))
    # Papier mit ersten Strichen
    o += g(rect(-300, -80, 620, 210, BRAUN_D, 5, 'opacity=".25"') + rect(-312, -92, 620, 210, "#FFFDF6", 5), 520, 450, 1, -2)
    for i, (f, y) in enumerate((("#C98A2E", 396), ("#7A3E92", 430), ("#2E2A2E", 464), ("#EDB21C", 498))): o += g("".join(linie(f"M{q*3} {-12+q*5}C110 {-22+q*5} 210 {-2+q*5} {330-abs(q-2)*22} {-14+q*5}", f, 6, f'opacity="{.95-q%2*.25}"') for q in range(6)), 270, y, 1, -2)
    def schale(x, y, f, d, s=1): return g(schatten(12, 40, 88, 22, BRAUN_D, .4) + pfad("M-82 0C-78 52 -42 62 0 62S78 52 82 0Z", "#F4EDE0") + pfad("M20 0H82C78 52 42 62 0 62C20 50 28 30 20 0Z", "#D9CDB8") + ell(0, 0, 82, 28, "#FFFDF6") + ell(0, 3, 70, 22, d) + ell(-3, 6, 62, 17, f), x, y, s)
    # Ocker mit Steinen, Rotkohl, Kohle, Kurkuma
    o += g(pfad("M-44 10C-50 -20 -20 -40 6 -34C40 -30 50 -4 40 16C10 30 -24 26 -44 10Z", "#D29A44") + pfad("M6 -34C40 -30 50 -4 40 16C24 24 8 26 -6 26C16 6 20 -16 6 -34Z", "#A8711F"), 74, 66) + schale(196, 92, "#D9A047", "#A8711F")
    ko = kreis(0, 0, 74, "#5C2A72") + kreis(-3, -3, 68, "#F0DDF2") + "".join(linie(f"M{cos(a)*8:.0f} {sin(a)*8+14:.0f}C{cos(a+.5)*30:.0f} {sin(a+.5)*30:.0f} {cos(a+.1)*44:.0f} {sin(a+.1)*44:.0f} {cos(a+.35)*60:.0f} {sin(a+.35)*60:.0f}", "#8A3FA0", 7) for a in [i*pi/6.5 for i in range(13)]) + "".join(f'<path d="M{-r} {r*.2:.0f}A{r} {r} 0 0 1 {r} {r*.1:.0f}" fill="none" stroke="#A864BC" stroke-width="5"/>' for r in (24, 40, 55)) + pfad("M-14 66C-10 30 -6 20 0 16C8 22 12 34 16 66Z", "#FBF3FA")
    o += ell(812, 106, 78, 70, BRAUN_D, 0, 'opacity=".3"') + g(ko, 800, 92, 1.05, 14) + schale(678, 178, "#8B45A6", "#5C2A72", .98)
    o += "".join(g(rect(-60, -14, 120, 28, "#3A353A", 9) + rect(-60, 2, 120, 12, "#211D22", 6) + linie("M-44 -8H30", "#625B62", 4), x, y, 1, w) for x, y, w in ((62, 330, -34), (86, 372, 12))) + schale(166, 262, "#37323A", "#1C181E", .94)
    kn = pfad("M-66 8C-70 -14 -46 -22 -26 -16C-20 -40 2 -44 8 -20C30 -26 40 -12 62 -14C78 -8 74 14 54 16C30 14 24 24 0 22C-10 40 -30 38 -30 20C-46 24 -62 22 -66 8Z", "#000"); o += g(kn.replace("#000", "#C98A3A") + in_form(kn, pfad("M-80 10C-20 0 40 6 90 -4V50H-80Z", "#A26722") + "".join(linie(f"M{x} -30q8 26 0 54", "#8E5719", 3) for x in (-44, -14, 14, 40))) + ell(66, 1, 9, 15, "#F6A21C"), 886, 330, 1, -16) + schale(800, 268, "#F5B81F", "#D08A0C", .94)
    # Mörser mit Stößel in der Mitte
    X, Y = 424, 178; o += schatten(X+22, Y+150, 170, 30, BRAUN_D, .4)
    ko_ = pfad("M-138 0C-134 92 -84 138 -56 142L-72 168H72L56 142C84 138 134 92 138 0Z", "#000")
    st = pfad("M-26 34C-34 -10 -14 -40 -14 -70L-22 -196C-22 -226 26 -226 26 -196L16 -70C18 -40 36 -10 28 34Z", "#E8E3DA") + pfad("M6 -218C22 -216 26 -208 26 -196L16 -70C18 -40 36 -10 28 34H8C16 -10 -2 -40 0 -70Z", "#BDB5A8") + linie("M-10 -190L-4 -84", "#FFFFFF", 6)
    o += g(ko_.replace("#000", "#D8D2C8") + in_form(ko_, pfad("M34 -10C44 70 20 120 -10 170H160V-10Z", "#ABA396")) + linie("M-108 34C-98 74 -84 96 -66 112", "#F6F2EA", 9) + ell(0, 0, 138, 42, "#F1EDE5") + ell(0, 4, 118, 33, "#9E9689"), X, Y)
    o += in_form(ell(X, Y+4, 118, 33, "#000") + rect(X-118, Y-260, 236, 264, "#000"), ell(X-8, Y+20, 96, 24, "#C48726") + ell(X-20, Y+15, 70, 15, "#E0A848") + g(st, X+26, Y-6, .98, 24)) + koerner(["#C48726", "#E0A848"], 26, 260, 600, 330, 366, 8, (3, 6))
    o += g(pinsel(290, "#7A3E92", (TUERKIS, TUERKIS_D), 30).replace("#FFFFFF", CREME), 598, 412, 1, 12)
    return o + licht(180, -90, a=.26)

@bild("malen-techniken", (366, 0, 594, 540))
def malen_techniken():
    o = rect(0, 0, B, H, F3) + pfad("M0 0H520L260 540H0Z", "#DF82AC") + g(rect(-430, -246, 1000, 516, F4, 6, 'opacity=".28"') + rect(-444, -260, 1000, 516, "#FFFDF6", 6), 470, 274, 1, -1)
    z = random.Random(4)
    # 1 Borstenpinsel: sichtbare Haarstriche
    o += "".join(linie(f"M{80+z.randint(-16, 18)} {58+i*7}C240 {22+i*7} 420 {112+i*7} {604+z.randint(-14, 14)} {54+i*7}", (ROT, ROT, ROT_D, ROT_H, ROT)[i % 5], 7.5, f'opacity="{.95-(i in (0, 11))*.4}"') for i in range(12))
    bo = lambda f, d, h1, h2: pfad("M-4 -46C34 -52 70 -48 92 -42V42C70 48 34 52 -4 46L8 30L-6 16L8 2L-6 -14L8 -28Z", h1) + pfad("M-4 -46C10 -49 24 -49 38 -49L30 -20L42 0L30 22L38 49C24 49 10 49 -4 46L8 30L-6 16L8 2L-6 -14L8 -28Z", f) + rect(90, -45, 62, 90, METALL, 4) + rect(90, 10, 62, 35, METALL_D, 4) + rect(100, -45, 5, 90, "#9BA7B0") + rect(136, -45, 5, 90, "#9BA7B0") + pfad("M152 -40C200 -40 210 -16 260 -16H420V16H260C210 16 200 40 152 40Z", h2) + pfad("M152 12C200 12 210 2 260 2H420V16H260C210 16 200 40 152 40Z", d)
    o += g(rect(0, -44, 400, 88, F4, 20), 618, 108, 1, -6, 'opacity=".2"') + g(bo(ROT, "#1F6A6E", "#E8C98E", TUERKIS), 604, 92, 1, -7)
    # 2 Schwamm: getupfte Abdrücke
    def tupf(x, y, f, sa): 
        q = random.Random(sa); fo = rect(-52, -36, 104, 72, "#000", 20); return g(in_form(fo, "".join(ell(q.randint(-50, 50), q.randint(-34, 34), q.randint(7, 15), q.randint(5, 11), f, q.randint(0, 90), f'opacity="{q.choice((.55, .8, 1))}"') for _ in range(38))), x, y, 1, q.randint(-12, 12))
    o += "".join(tupf(x, y, f, i+3) for i, (x, y, f) in enumerate(((128, 208, TUERKIS), (236, 222, "#4FB0A8"), (346, 204, TUERKIS), (452, 220, "#4FB0A8"), (552, 206, TUERKIS))))
    sw = rect(-74, -50, 148, 100, "#000", 24); o += g(sw.replace("#000", F4), 686, 230, 1, -8, 'opacity=".22"') + g(sw.replace("#000", GELB) + in_form(sw, rect(-90, 18, 180, 50, GELB_D) + "".join(ell(a, b, r, r*.75, "#C9851A") for a, b, r in ((-48, -26, 8), (-18, -8, 6), (14, -30, 9), (46, -14, 7), (-42, 8, 6), (4, 14, 8), (36, 22, 6), (-20, 32, 7), (58, 28, 5), (-6, -36, 4))) + rect(-90, -60, 26, 130, TUERKIS, 0, 'opacity=".8"')), 674, 214, 1, -8)
    # 3 Spachtel: dicke Farbe mit Grat
    o += pfad("M84 318C200 300 380 316 590 304L598 372C400 384 220 372 88 384C76 360 78 338 84 318Z", GELB_D) + pfad("M88 312C200 294 380 310 590 298L594 356C400 368 220 356 90 368Z", "#FBCB3E") + "".join(linie(f"M100 {y}C220 {y-14} 400 {y+4} 588 {y-10}", f, w) for y, f, w in ((324, "#FFE28A", 7), (338, GELB, 5), (352, "#FFE28A", 4))) + linie("M88 312C200 294 380 310 590 298", "#FFF0B8", 6)
    sp = pfad("M0 -36L118 -30C140 -26 150 -10 170 -8V8C150 10 140 26 118 30L0 36Z", METALL) + pfad("M0 6L160 2L170 8C150 10 140 26 118 30L0 36Z", METALL_D) + pfad("M0 -36L20 -35V35L0 36Z", "#FBCB3E") + rect(166, -7, 36, 14, "#8D99A4") + rect(196, -19, 200, 38, HOLZ, 16) + rect(196, 3, 200, 16, HOLZ_D, 8)
    o += g(rect(0, -30, 380, 60, F4, 20), 608, 348, 1, 4, 'opacity=".2"') + g(sp, 596, 332, 1, 4)
    # 4 Finger
    o += linie("M96 462C150 416 200 500 256 458S360 420 410 462S510 500 566 450", F4, 34, 'opacity=".12"') + linie("M96 456C150 410 200 494 256 452S360 414 410 456S510 494 572 440", BLAU, 32) + linie("M98 452C150 406 200 488 256 446S360 408 410 450", BLAU_H, 5, 'opacity=".8"')
    h, hd = HAUT[3]
    fi = pfad("M96 6C140 -24 200 -26 420 -22V88H150C110 92 88 70 84 46Z", h) + linie("M0 0L130 24", h, 36) + pfad("M140 88C200 92 300 74 420 56V88Z", hd) + linie("M92 52H132", hd, 30) + linie("M92 50H132", h, 26) + linie("M104 78H142", hd, 28) + linie("M104 76H142", h, 24) + linie("M190 28C160 40 130 38 104 30", hd, 27) + linie("M190 26C160 37 130 35 106 27", h, 23) + ell(-4, -6, 15, 10, "#D9A98A", 14) + ell(-8, 6, 18, 15, BLAU, 14) + rect(230, -44, 260, 172, ORANGE, 22) + rect(230, 60, 260, 68, ORANGE_D, 22) + rect(222, -48, 30, 180, ORANGE_D, 12)
    o += g(fi.replace(h, F4).replace(hd, F4).replace(ORANGE_D, F4).replace(ORANGE, F4).replace(BLAU, F4).replace("#D9A98A", F4), 588, 450, 1, 0, 'opacity=".18"') + g(fi, 578, 434)
    return o + licht(180, -90, a=.2)

def _feder(stil):
    """Feder eines Eichelhähers, Spitze oben, Mitte (0, 0); stil "echt" oder "stift\""""
    um = "M4 -190C48 -150 62 -60 46 30C40 74 24 104 6 122L-4 124C-30 96 -50 60 -54 10C-60 -70 -36 -150 4 -190Z"
    f = pfad(um, "#000"); m = lambda y: -4+y*-.03
    if stil == "echt":
        o = f.replace("#000", "#2B4F9E") + in_form(f, pfad("M4 -190C-60 -140 -70 40 -4 126L-2 -60Z", "#23262F") + "".join(pfad(f"M{m(y)} {y}L70 {y-46}V{y-32}L{m(y)} {y+13}Z", c) for i, y in enumerate(range(-150, 140, 16)) for c in (("#7FB6F2", "#1C2F63", "#CFE6FB")[i % 3],)) + "".join(linie(f"M{m(y)} {y}L-66 {y-38}", "#4A4F5E", 3) for y in range(-150, 140, 13)))
        return o + linie("M4 -186C-6 -80 -8 40 -2 120L6 196", CREME, 6) + linie("M4 -186C-4 -80 -5 40 1 120L8 196", "#CDBF9F", 2.5) + "".join(linie(f"M{-14-i*4} {112+i*6}q-16 12 -24 {4+i*4}M{12+i*3} {112+i*5}q14 10 24 {2+i*4}", "#B9C0CC", 3) for i in range(3))
    S = "#4A4552"
    o = "".join(linie(f"M{m(y)} {y}Q{26} {y-14} {46 if -120 < y < 40 else 30} {y-38}", S, 2.5 if i % 3 else 5, 'opacity=".8"') for i, y in enumerate(range(-130, 116, 12))) + "".join(linie(f"M{m(y)} {y}Q-26 {y-10} {-48 if -110 < y < 50 else -32} {y-32}", S, 3, 'opacity=".7"') for y in range(-130, 116, 12))
    return o + linie(um[:-1], S, 4) + linie("M4 -186C-6 -80 -8 40 -2 120L6 196", S, 5) + linie("M-14 116q-14 12 -22 8M12 116q14 8 22 4", S, 3)

@bild("zeichnen-hinsehen", (196, 0, 540, 540))
def zeichnen_hinsehen():
    o = rect(0, 0, B, H, "#B9D4C2") + pfad("M0 0H600L330 540H0Z", "#C6DFCE")
    # Skizzenbuch rechts
    o += g(rect(-184, -226, 392, 480, "#28463A", 10, 'opacity=".28"') + rect(-196, -240, 392, 480, F4, 12) + rect(-184, -230, 372, 460, "#FFFDF6", 6) + pfad("M188 60V230H20Z", "#F1E8DA") + "".join(kreis(-172, y, 6, F4) + rect(-206, y-5, 36, 10, METALL_D, 5) for y in range(-206, 226, 34)), 664, 278, 1, 4)
    o += g(_feder("stift"), 638, 276, 1, 16) + "".join(linie(d, "#8C8794", 3, 'opacity=".7"') for d in ("M824 130q14 10 28 0M824 146h34", "M812 420l34 -10M816 434l24 -7"))
    o += g(stift(0, 0, 250, 0, GRUEN, GRUEN_D), 712, 350, 1, 38)
    # Feder links, Lupe darüber zeigt sie vergrößert
    fe = _feder("echt"); o += g(pfad("M4 -190C48 -150 62 -60 46 30C40 74 24 104 6 122L10 196L-4 124C-30 96 -50 60 -54 10C-60 -70 -36 -150 4 -190Z", "#28463A", 'opacity=".25"'), 314, 292, 1.04, 16) + g(fe, 300, 278, 1.04, 16)
    X, Y, R = 318, 206, 122
    o += f'<circle cx="{X+12}" cy="{Y+18}" r="{R+8}" fill="none" stroke="#28463A" stroke-width="22" opacity=".25"/>' + g(rect(R+10, -16, 214, 40, "#28463A", 18), X+12, Y+18, 1, 128, 'opacity=".25"')
    o += in_form(kreis(X, Y, R, "#000"), rect(X-R, Y-R, 2*R, 2*R, "#D9ECDF") + g(fe, X-40, Y+152, 2.15, 16) + rect(X-R, Y-R, 2*R, 2*R, "#FFFFFF", 0, 'opacity=".08"') + pfad(f"M{X-120} {Y+20}L{X+10} {Y-130}H{X+60}L{X-110} {Y+70}Z", "#FFFFFF", 'opacity=".22"'))
    o += g(rect(R+2, -11, 40, 22, METALL_D) + rect(R+34, -20, 190, 40, ROT, 18) + rect(R+34, 2, 190, 18, ROT_D, 9), X, Y, 1, 128) + f'<circle cx="{X}" cy="{Y}" r="{R+4}" fill="none" stroke="{GELB_D}" stroke-width="20"/><circle cx="{X-1.5}" cy="{Y-2}" r="{R+6}" fill="none" stroke="{GELB}" stroke-width="12"/>'
    # gesammelte Kleinigkeiten
    ei = g(pfad("M-26 0C-26 40 -8 56 0 62C8 56 26 40 26 0Z", "#C89A4A") + pfad("M6 0H26C26 40 8 56 0 62C10 40 12 20 6 0Z", "#A5762C") + pfad("M-32 4C-32 -28 32 -28 32 4Z", BRAUN) + pfad("M10 -20C26 -16 32 -8 32 4H14Z", BRAUN_D) + rect(-4, -34, 8, 16, BRAUN_D, 3), 92, 110, 1.15, 28)
    o += ei + blatt(24, 380, 116, 36, -62, "#E8752A", "#C24F1E") + linie("M24 380L72 290", "#9C3A15", 4)
    return o + koerner(["#8C8794"], 14, 560, 860, 440, 500, 6, (2, 4)) + licht(160, -90, a=.22)

@bild("bildaufbau", (165, 0, 620, 540))
def bildaufbau():
    d, v = verlauf([(0, "#F6C3D9", 1), (1, "#FBE3EE", 1)]); o = d + rect(0, 0, B, H, v) + rect(0, 442, B, 98, HOLZ) + rect(0, 442, B, 10, HOLZ_H) + linie("M0 494C300 484 640 508 960 490", "#B07338", 4)
    o += pfad("M150 486H870L900 508H120Z", BRAUN_D, 'opacity=".3"')
    # Kasten: Öffnung mit Tiefe
    o += rect(130, 40, 700, 452, "#B07A48", 6) + rect(130, 40, 700, 452, HOLZ_H, 6) + rect(780, 40, 50, 452, "#D9AC70", 6)
    I = rect(170, 78, 620, 376, "#000"); s = lambda f, dx=10, dy=12: g(re_farbe(f), dx, dy, 1, 0, 'opacity=".28"')
    d2, v2 = verlauf([(0, "#8FCDEB", 1), (1, "#E3F4FA", 1)])
    hi = d2 + rect(170, 78, 620, 376, v2) + wolke(330, 150, .7) + wolke(610, 122, .55) + kreis(690, 150, 30, GELB)
    ebenen = [("M150 330L250 250L320 300L420 212L520 296L600 240L700 304L820 256V470H150Z", "#A9A5D6", pfad("M420 212L520 296L540 400H440C450 330 440 270 420 212ZM250 250L320 300L330 400H280C290 330 270 290 250 250ZM600 240L700 304L720 400H620C626 330 620 280 600 240Z", "#8883BF") + pfad("M420 212L452 239L432 250L418 238L400 248L389 238Z", "#FFFFFF")),
              ("M150 366C260 330 350 344 430 350V296H410L492 226L574 296H556V352C650 346 730 350 820 372V470H150Z", "#7DBB66", rect(430, 290, 126, 70, CREME) + rect(520, 290, 36, 70, SAND) + pfad("M404 298L492 222L580 298Z", ROT) + pfad("M492 222L580 298H530Z", ROT_D) + rect(478, 316, 28, 44, BRAUN, 3) + rect(446, 310, 20, 20, "#8FCDEB") + rect(520, 310, 20, 20, "#7AB4D2")),
              ("M150 412C200 404 236 404 262 400C268 350 262 310 250 276C190 280 150 236 178 190C158 130 230 84 286 104C330 60 420 90 412 150C452 190 424 262 366 262C350 270 330 274 316 276C312 320 312 360 322 398C470 400 660 390 820 416V470H150Z", GRUEN_D, "")]
    for i, (p, f, dr) in enumerate(ebenen):
        fo = pfad(p, "#000"); innen = dr
        if i == 2: innen = pfad("M150 380H820V470H150Z", GRUEN) + rect(240, 250, 90, 160, BRAUN) + rect(290, 250, 40, 160, BRAUN_D) + "".join(kreis(a, b, r, c) for a, b, r, c in ((220, 210, 80, GRUEN), (300, 160, 90, GRUEN), (380, 210, 80, GRUEN_D), (330, 236, 60, GRUEN_D), (240, 150, 34, "#63BD86"), (300, 118, 26, "#63BD86"))) + pfad("M150 412C200 404 236 404 262 398H322C470 400 660 390 820 416V480H150Z", GRUEN) + "".join(kreis(a, b, 11, ROT) + kreis(a-3, b-3, 3, "#FFF") for a, b in ((216, 214), (276, 190), (350, 160), (384, 220), (300, 240))) + "".join(blume(x, 456, h_, .5, c) for x, h_, c in ((470, 90, F3), (560, 70, GELB), (640, 96, F3), (730, 74, GELB)))
        hi += f'<path d="{p}" fill="#1B2440" opacity=".25" transform="translate(12 12)"/>' + f'<path d="{p}" fill="none" stroke="#FFFDF6" stroke-width="9" stroke-linejoin="round"/>' + fo.replace("#000", f) + in_form(fo, innen)
    o += in_form(I, hi + rect(170, 78, 620, 16, "#1B2440", 0, 'opacity=".22"') + rect(170, 78, 16, 376, "#1B2440", 0, 'opacity=".18"'))
    o += "".join(linie(d_, "#C99660", 3) for d_ in ("M150 60h40M770 60h30M148 474h60"))
    # Schere und Papierreste
    return o + riss_klein(66, 470, F3, 1) + riss_klein(890, 462, GRUEN, 4) + riss_klein(910, 510, "#8883BF", 6) + licht(210, -90, a=.18)
def re_farbe(f): return f
def riss_klein(x, y, f, sa):
    z = random.Random(sa); p = "M"+"L".join(f"{x+cos(i*pi/3)*z.randint(16, 40):.0f} {y+sin(i*pi/3)*z.randint(8, 18):.0f}" for i in range(6))+"Z"; return f'<path d="{p}" fill="{BRAUN_D}" opacity=".3" transform="translate(4 5)"/>' + pfad(p, f)

@bild("spuren-stempeln", (120, 0, 600, 540))
def spuren():
    o = rect(0, 0, B, H, "#F1C65B") + pfad("M0 0H560L290 540H0Z", "#F6D379") + g(rect(-406, -232, 850, 490, "#7A5210", 6, 'opacity=".28"') + rect(-420, -246, 850, 490, "#FFFDF6", 6), 470, 282, 1, 1)
    # Frottage: das Blatt erscheint nur dort, wo gerubbelt wurde
    um = "M0 -190C24 -166 20 -146 40 -146C64 -150 84 -140 96 -122C84 -108 80 -92 92 -84C120 -86 138 -70 146 -48C126 -40 118 -26 122 -8C136 8 134 32 122 46C98 44 84 52 78 70C56 90 24 88 4 100C-24 88 -56 90 -78 70C-84 52 -98 44 -122 46C-134 32 -136 8 -122 -8C-118 -26 -126 -40 -146 -48C-138 -70 -120 -86 -92 -84C-80 -92 -84 -108 -96 -122C-84 -140 -64 -150 -40 -146C-20 -146 -24 -166 0 -190Z"
    G, GD = "#4FA35F", "#1F6B45"; X, Y = 300, 262
    rub = "M"+"L".join(f"{70+i*16+(0 if i % 2 else 26)} {470-i*3 if i % 2 else 66+i*3}" for i in range(29))
    i_ = neu_id(); o += f'<mask id="{i_}"><g>{linie(rub, "#fff", 13)}{linie("M"+"L".join(f"{84+i*16+(0 if i % 2 else 26)} {450-i*2 if i % 2 else 84+i*3}" for i in range(28)), "#fff", 8)}</g></mask>'
    adern = "".join(linie(d_, GD, w_) for d_, w_ in (("M0 176V-160", 10), ("M0 60L66 26L104 24M0 60L-66 26L-104 24M0 0L70 -46L122 -50M0 0L-70 -46L-122 -50M0 -60L44 -104L74 -124M0 -60L-44 -104L-74 -124", 7), ("M50 34L66 58M-50 34L-66 58M56 -36L96 -10M-56 -36L-96 -10M66 -44L78 -72M-66 -44L-78 -72M34 -94L30 -128M-34 -94L-30 -128", 4)))
    o += f'<g mask="url(#{i_})">' + rect(50, 40, 520, 450, "#CBE4C6") + g(pfad(um, G, 'opacity=".62"') + adern + linie(um, GD, 6), X, Y+8, 1.08, -8) + "</g>"
    # Wachsstift rubbelt auf der Seite
    ws = rect(-100, -24, 200, 48, "#000", 8); wk = pfad("M96 -19L138 -9V9L96 19Z", GD) + ws.replace("#000", G) + rect(-100, 4, 200, 20, GD, 8) + rect(-62, -24, 124, 48, "#2F7A4B") + rect(-62, 4, 124, 20, "#1F5A38") + linie("M-50 -10H50", "#A9D8A4", 5)
    o += g(rect(-100, -24, 240, 48, "#7A5210", 10), 522, 212, 1, 80, 'opacity=".25"') + g(wk, 510, 196, 1, 80)
    # Kartoffelstempel mit Stern, Abdrücke
    st = lambda r, f: pfad("M"+"L".join(f"{cos(-pi/2+i*pi/5)*(r if i % 2 == 0 else r*.48):.0f} {sin(-pi/2+i*pi/5)*(r if i % 2 == 0 else r*.48):.0f}" for i in range(10))+"Z", f)
    o += "".join(g(st(40, ROT) + koerner("#FFFDF6", 7, -20, 20, -18, 20, sa, (2, 4)), x, y, 1, w) for x, y, w, sa in ((640, 92, 6, 1), (738, 116, -14, 2), (836, 88, 10, 3)))
    ka = pfad("M-86 6C-92 -46 -40 -70 6 -64C62 -62 92 -30 86 14C80 58 40 72 -8 68C-52 66 -82 48 -86 6Z", "#000")
    o += g(ka.replace("#000", "#7A5210"), 806, 254, 1, 8, 'opacity=".25"') + g(g(ka.replace("#000", "#A9763C"), 9, 12) + ka.replace("#000", "#F6DE9A") + in_form(ka, pfad("M30 -80C60 -20 50 40 10 80H110V-80Z", "#EBCB78")) + g(st(46, "#B5362A"), 2, 5) + g(st(46, ROT), 0, -1), 792, 236, 1, 8)
    # Fingerabdrücke werden Käfer und Küken
    def fa(x, y, f, w=0): return g(in_form(ell(0, 0, 28, 36, "#000"), rect(-40, -40, 80, 80, f, 0, 'opacity=".35"') + "".join(f'<path d="M{-r} {r*.6+8:.0f}A{r} {r*1.2:.0f} 0 1 1 {r} {r*.6+8:.0f}" fill="none" stroke="{f}" stroke-width="4"/>' for r in (5, 12, 19, 26, 33))), x, y, 1, w)
    N = NACHT; o += fa(618, 372, ROT) + linie("M592 356l-16 -10M590 374h-18M594 390l-14 12M644 356l16 -10M646 374h18M642 390l14 12M608 338q-4 -16 -14 -20M628 338q4 -16 14 -20", N, 4) + kreis(609, 350, 4, N) + kreis(627, 350, 4, N)
    o += fa(724, 420, BLAU, 90) + linie("M716 446V466M732 446V466M710 466h12M728 466h12", GELB_D, 4) + pfad("M758 414L780 422L758 430Z", GELB) + kreis(744, 412, 4, N) + linie("M688 414q-18 -8 -22 -20M686 422q-18 0 -26 -6", BLAU, 5)
    o += fa(836, 392, LILA) + linie("M836 356q-6 -20 -20 -22q16 -8 28 6", GRUEN_D, 5) + "".join(fa(836+a, 392+b, LILA, 0) for a, b in ())
    return o + licht(240, -90, a=.2)

@bild("bauen-architektur", (420, 0, 540, 540))
def bauen_architektur():
    K, KD, KH = "#D6A066", "#B47B42", "#EBC48E"; d, v = verlauf([(0, "#BFE0EE", 1), (1, "#EAF4F2", 1)]); o = d + rect(0, 0, B, H, v) + schein(420, 180, 330, "#FFF3CF", .8) + rect(0, 446, B, 94, "#E3A9C4") + rect(0, 446, B, 8, "#F0C4D8")
    fe = lambda x, y, b, h, f="#7A4E28": rect(x, y, b, h, f, 3) + rect(x+b*.7, y, b*.3, h, "#1B2440", 2, 'opacity=".2"')
    def kiste(x, y, b, h, f=K, d_=KD, hh=KH): return rect(x, y-h, b, h, f, 3) + rect(x+b*.74, y-h, b*.26, h, d_, 3) + rect(x, y-h, b, 7, hh, 3)
    o += schatten(420, 500, 400, 20, F4, .3)
    # hintere Reihe
    o += kiste(60, 470, 110, 190, "#E7B4C9", "#C985A4", "#F6D5E2") + "".join(fe(78+(i % 2)*38, 306+(i//2)*46, 22, 28, "#8E4468") for i in range(6)) + pfad("M44 284L115 220L186 284Z", TUERKIS) + pfad("M115 220L186 284H140Z", TUERKIS_D)
    # Rollenturm mit Becher als Kuppel
    ro = rect(196, 176, 82, 300, K) + rect(250, 176, 28, 300, KD) + "".join(linie(f"M196 {y}L278 {y-34}", "#C28C50", 3) for y in range(220, 480, 34)); o += ro + ell(237, 176, 41, 11, KH) + pfad("M200 172L212 108H262L274 172Z", ROT) + pfad("M244 108H262L274 172H250Z", ROT_D) + ell(237, 108, 25, 6, ROT_H) + rect(196, 164, 82, 10, CREME, 5) + "".join(fe(214, y, 26, 34) for y in (222, 300, 378)) + linie("M237 104V66", HOLZ_D, 4) + pfad("M239 66L282 78L239 92Z", GELB)
    # großer Mittelbau, Treppe und Brücke
    o += kiste(300, 476, 190, 170) + kiste(322, 306, 146, 96, "#F6D379", "#DDAE3E", "#FFE9AE") + "".join(fe(338+i*42, 238, 26, 40, "#9C6A12") for i in range(3)) + pfad("M352 476V400C352 356 430 356 430 400V476Z", "#7A4E28") + pfad("M410 368C424 374 430 386 430 400V476H410Z", "#5F3A1B") + rect(312, 330, 26, 26, "#7A4E28", 13) + rect(450, 330, 26, 26, "#5F3A1B", 13)
    o += pfad("M278 356H300V372H278Z", KD)
    o += pfad("M478 352C540 320 580 320 640 352V372C580 342 540 342 478 372Z", ROT) + "".join(linie(f"M{500+i*28} {346-(0, 9, 12, 12, 9)[i]}V{330-(0, 9, 12, 12, 9)[i]}", ROT_D, 5) for i in range(5))
    # rechter Turm: Schachteln versetzt, das Dach kommt gerade
    o += kiste(620, 476, 130, 124, TUERKIS, TUERKIS_D, "#6FBDB8") + "".join(fe(638+i*36, 390, 22, 34, "#134A4E") for i in range(3)) + kiste(634, 352, 104, 96) + fe(652, 280, 26, 44) + fe(694, 280, 26, 44) + kiste(642, 256, 88, 66, "#8A62BE", LILA, LILA_H) + kreis(686, 226, 17, "#F6D379") + kreis(686, 226, 11, "#5A3E86")
    # Klebestreifen, Wäscheklammer, Eisstielzaun
    o += g(rect(-30, -9, 60, 18, "#FFF3CF", 0, 'opacity=".8"'), 330, 312, 1, -30) + "".join(rect(524+i*17, 430, 12, 50, HOLZ_H, 6) + rect(531+i*17, 430, 5, 50, "#D9AC70", 3) for i in range(5)) + rect(520, 446, 86, 8, HOLZ, 4)
    ba = lambda x, s: g(rect(-6, -40, 12, 42, HOLZ_D) + pfad("M-34 -36L0 -120L34 -36Z", GRUEN) + pfad("M0 -120L34 -36H8Z", GRUEN_D), x, 484, s); o += ba(196, .7) + ba(40, .9)
    # Kind setzt das Dach auf
    o += mensch(868, 448, 1.3, 2, "braun", "zoepfe", (GELB, GELB_D), ((-104, -96, -76, -186), (74, -30, 66, 40)), "lacht", -1)
    da = pfad("M-78 0L0 -76L78 0Z", ROT) + pfad("M0 -76L78 0H24Z", ROT_D) + "".join(linie(f"M{-58+i*20} -10l8 -10l8 10", ROT_H, 4) for i in range(5)) + rect(20, -76, 18, 36, KD)
    o += g(da, 700, 184, 1.06, 7) + linie("M752 196L784 204", HAUT[2][0], 15) + linie("M758 210L784 214", HAUT[2][1], 13) + "".join(linie(d_, "#FFFFFF", 5) for d_ in ("M612 196l-14 -8M610 222h-16M620 174l-8 -14"))
    # Spielfigur winkt vom Tor
    return o + g(rect(-9, -26, 18, 28, BLAU, 6) + kreis(0, -36, 10, "#EDB98F") + linie("M8 -20L20 -34", BLAU, 6), 391, 476, 1.1) + licht(200, -90, a=.2)

@bild("raeume-verwandeln", (195, 0, 570, 540))
def raeume():
    P = (480, 236); o = rect(0, 0, B, H, "#F7E3D2")
    o += pfad("M0 0H960L600 150H360Z", "#FBF1E6") + pfad("M0 540H960L600 330H360Z", "#C98F5A") + "".join(linie(f"M{x} 540L{360+(x+200)/1360*240:.0f} 330", "#B67A45", 4) for x in range(-200, 1200, 136)) + pfad("M0 0L360 150V330L0 540Z", "#EFC9B4") + pfad("M960 0L600 150V330L960 540Z", "#E0B09A") + rect(360, 150, 240, 180, "#FBE8C8")
    # Fenster am Ende, Türen, Garderobe
    o += rect(420, 172, 120, 104, "#FFFDF6") + rect(428, 180, 104, 88, "#A9DCEF") + rect(476, 176, 8, 96, "#FFFDF6") + schein(480, 220, 190, "#FFF6D0", .75)
    o += pfad("M60 516V128L190 164V436Z", TUERKIS) + pfad("M76 500V148L176 176V428Z", "#3FA3A0") + kreis(164, 320, 7, GELB) + pfad("M256 398V182L318 200V358Z", ROT) + pfad("M264 388V194L312 208V356Z", ROT_H) + pfad("M900 516V128L770 164V436Z", BLAU_D) + pfad("M884 500V148L784 176V428Z", BLAU) + kreis(796, 320, 7, GELB) + pfad("M704 398V182L642 200V358Z", LILA) + pfad("M696 388V194L648 208V356Z", "#8A62BE")
    # Fäden: hinten dünn
    z = random.Random(12); fa = (ROT, GELB, TUERKIS, F3, BLAU, ORANGE, GRUEN, "#8A62BE")
    lx = lambda t, u: (t*360, (1-u)*(150*t)+u*(540-210*t)); rx = lambda t, u: (960-t*360, (1-u)*(150*t)+u*(540-210*t))
    def faden(t1, u1, t2, u2, f, w): (a, b), (c, d_) = lx(t1, u1), rx(t2, u2); return linie(f"M{a:.0f} {b:.0f}L{c:.0f} {d_:.0f}", f, w) + kreis(a, b, w*1.1, METALL_D) + kreis(c, d_, w*1.1, METALL_D)
    for i in range(12): o += faden(z.uniform(.72, .95), z.uniform(.05, .95), z.uniform(.72, .95), z.uniform(.05, .95), fa[i % 8], 3)
    for i in range(9): o += faden(z.uniform(.42, .7), z.uniform(.02, .9), z.uniform(.42, .7), z.uniform(.02, .9), fa[(i*3+1) % 8], 5)
    # Kind schlüpft hindurch
    o += schatten(486, 494, 130, 14, BRAUN_D, .35)
    o += g(mensch(0, 0, 1.34, 4, "schwarz", "locken", (GELB, GELB_D), ((-100, -76, -132, -142), (100, -70, 144, -52)), "lacht", -.3, hose=(NACHT, NACHT_D)), 480, 318, .92, -5)
    # Fäden vorn, die Hände drücken zwei auseinander
    o += linie("M0 150L302 156L420 30L960 -60", ROT, 8) + kreis(302, 156, 20, HAUT[4][0]) + linie("M0 440L650 240L960 330", TUERKIS, 8) + kreis(650, 240, 20, HAUT[4][1])
    o += linie("M0 516L960 392", F3, 8) + linie("M130 0L0 210", GELB, 8) + linie("M960 180L770 0", ORANGE, 8) + linie("M0 330L240 540", BLAU, 8) + linie("M960 470L720 540", GRUEN, 8)
    # Glöckchen und Papiervogel hängen im Netz
    vo = pfad("M-40 0L0 -10L36 -34L14 8L40 26L-4 18Z", "#FFFDF6") + pfad("M0 -10L36 -34L14 8Z", "#E3D9CB") + pfad("M-40 0L0 -10L-4 18Z", "#F1E8DA")
    return o + linie("M724 92V132", "#8E7B6A", 3) + g(vo, 726, 150, 1.05) + linie("M196 132V166", "#8E7B6A", 3) + g(pfad("M-16 14C-14 -20 14 -20 16 14Z", GELB) + pfad("M4 -11C14 -8 16 4 16 14H6Z", GELB_D) + kreis(0, 17, 5, BRAUN), 196, 178, 1.3)

@bild("spielfiguren", (165, 0, 610, 540))
def spielfiguren():
    K, KD, KH = "#D6A066", "#B47B42", "#EBC48E"; o = rect(0, 0, B, H, "#7E3F6B") + schein(480, 210, 460, "#D98BB4", .7)
    o += rect(150, 40, 660, 330, "#2F5E9E") + schein(480, 230, 300, "#7DB2E8", .8) + "".join(g(pfad("M0 -14L4 -4L14 -4L6 3L9 13L0 7L-9 13L-6 3L-14 -4L-4 -4Z", GELB), x, y, s, w) for x, y, s, w in ((230, 100, 1.1, 8), (360, 74, .8, -10), (600, 78, 1, 14), (736, 116, .9, 0), (480, 108, .7, 20))) + linie("M230 40V84M360 40V64M600 40V66M736 40V104M480 40V98", "#A9C8EC", 2)
    # Socke: Drache
    so = pfad("M-52 260V20C-56 -60 -20 -92 30 -92H92C128 -92 130 -30 96 -26L52 -20V260Z", "#000")
    o += g(so.replace("#000", GRUEN) + in_form(so, rect(18, -100, 140, 400, GRUEN_D) + "".join(rect(-60, y, 200, 20, "#A9D98A") for y in (50, 96, 142, 188))) + pfad("M50 -30H112C126 -30 118 -4 92 -2L48 2Z", GRUEN_D) + pfad("M54 -36L118 -44L52 -14Z", ROT_D) + "".join(pfad(f"M{x} {y}l{a} {b}l{c} {d_}Z", ORANGE) for x, y, a, b, c, d_ in ((-50, 30, -26, -14, 24, -20), (-46, -10, -26, -22, 34, -14), (-28, -50, -16, -30, 38, 4))) + kreis(24, -86, 21, CREME) + kreis(28, -86, 9, NACHT_D) + kreis(31, -89, 3, "#FFF") + kreis(104, -72, 4, NACHT_D), 276, 216, .9)
    # Kochlöffel: Königin
    ko0 = o; o = ""; o += rect(464, 150, 26, 240, HOLZ, 8) + rect(480, 150, 10, 240, HOLZ_D, 5) + pfad("M477 236L396 390H560Z", ROT) + pfad("M477 236L560 390H500Z", ROT_D) + "".join(kreis(x, y, 7, CREME) for x, y in ((456, 300), (438, 350), (480, 340), (518, 356), (498, 306))) + linie("M462 262L404 238M492 262L548 226", ROT, 15) + kreis(402, 237, 10, HOLZ_H) + kreis(550, 225, 10, HOLZ_H)
    ko = ell(477, 158, 66, 80, "#000"); o += "".join(linie(f"M{477+s*54} {120+i*4}C{477+s*(84+i*6)} 150 {477+s*(66+i*8)} 180 {477+s*(80+i*8)} 218", GELB_D if i % 2 else GELB, 11) for s in (-1, 1) for i in range(3)) + ko.replace("#000", HOLZ_H) + in_form(ko, rect(504, 60, 80, 200, "#DDAA6A")) + kreis(456, 158, 7, NACHT_D) + kreis(498, 158, 7, NACHT_D) + linie("M452 186Q477 208 502 186", ROT_D, 7) + ell(438, 178, 11, 8, ROT, 0, 'opacity=".4"') + ell(516, 178, 11, 8, ROT, 0, 'opacity=".4"') + linie("M446 140q10 -8 18 0M490 140q10 -8 18 0", BRAUN, 5)
    o += pfad("M426 106L418 40L450 72L477 30L504 72L536 40L528 106Z", GELB) + pfad("M477 30L504 72L536 40L528 106H490Z", GELB_D) + "".join(kreis(x, y, 7, f) for x, y, f in ((450, 92, ROT), (477, 88, TUERKIS), (504, 92, ROT)))
    o = ko0 + g(o, 62, 44, .86)
    # Papiertüte: Hund mit Klappmaul
    tu = pfad("M-74 250V-70L-66 -84L-50 -74L-34 -86L-16 -74L2 -86L20 -74L38 -86L56 -74L70 -84L78 -70V250Z", "#000")
    o += g(pfad("M-70 -52C-124 -50 -122 40 -90 56C-70 50 -66 10 -66 -10Z", BRAUN) + pfad("M74 -52C126 -50 126 40 94 56C74 50 70 10 70 -10Z", BRAUN_D) + tu.replace("#000", "#E3BC86") + in_form(tu, rect(38, -90, 60, 360, "#C99A5E") + linie("M-74 130L78 124M-74 180L78 186", "#D3A86E", 4)) + ell(-34, -24, 22, 26, "#FFFDF6") + ell(38, -24, 22, 26, "#FFFDF6") + kreis(-30, -20, 10, NACHT_D) + kreis(34, -20, 10, NACHT_D) + rect(-54, 20, 112, 46, "#F1D5A6", 14) + rect(-54, 66, 112, 26, ROT_D, 8) + pfad("M-20 68H26V100C26 122 -20 122 -20 100Z", ROT_H) + linie("M3 72V100", ROT_D, 3) + ell(2, 28, 20, 13, NACHT_D) + ell(-4, 24, 6, 4, "#8A9AC8"), 672, 206, .9)
    # Kartonbühne
    o += pfad("M80 20H880V540H820V120C790 60 730 44 660 40H300C230 44 170 60 140 120V540H80Z", K) + pfad("M820 540V120C790 60 730 44 660 40H700C770 44 810 60 838 110V540Z", KD) + rect(80, 20, 800, 10, KH) + rect(60, 356, 840, 200, K) + rect(60, 356, 840, 14, KH) + rect(60, 370, 840, 7, KD)
    vo = lambda s: g(pfad("M0 -10H130C126 60 90 110 24 140L20 340H-10Z", ROT) + pfad("M44 -10H70C68 60 40 100 14 136L20 144C52 128 60 60 44 -10ZM100 -10H130C126 60 90 110 24 140L20 146C70 110 98 60 100 -10Z", ROT_D) + rect(-12, 130, 44, 16, GELB, 6), 480-s*354, 28, s)
    o += vo(1) + vo(-1)
    # bemalte Bühnenfront, Klebeband
    o += "".join(pfad(f"M{60+i*105} 540L{112+i*105} 420L{165+i*105} 540Z", (TUERKIS, F3, GELB, BLAU)[i % 4], 'opacity=".95"') for i in range(8)) + "".join(kreis(112+i*105, 402, 10, CREME) for i in range(8)) + g(rect(-44, -13, 88, 26, "#FFF3CF", 0, 'opacity=".75"'), 98, 352, 1, -36) + g(rect(-44, -13, 88, 26, "#FFF3CF", 0, 'opacity=".75"'), 866, 352, 1, 34)
    return o

@bild("masken-verkleiden", (205, 0, 550, 540))
def masken():
    o = rect(0, 0, B, H, "#2B2350") + pfad("M330 -10H630L900 560H60Z", "#6A5AA8", 'opacity=".5"') + schein(480, 220, 380, "#B9A2DC", .55) + rect(0, 476, B, 70, "#1D173A")
    X, Y, s = 480, 482, 1.62; o += ell(X, 500, 250, 20, "#14102B", 0, 'opacity=".6"')
    o += mensch(X, Y, s, 2, "schwarz", "locken", (NACHT, NACHT_D), ((-118, -34, -124, -40), (118, -34, 124, -40)), "ruhig", 0).replace(NACHT_D, "#1C1A2A").replace(NACHT, "#2B2838")
    o += "".join(rect(X-90, Y-60+i*44, 180, 20, CREME, 0, 'opacity="0"') for i in range(2))
    # Unterarme und Hände, flach an der unsichtbaren Wand
    for sg, w, da in ((-1, -7, "rechts"), (1, 7, "links")): o += g(flache_hand(2, ("#FFFDF6", "#D9D3E6"), da, 230), X+sg*204, 236, 1.18, w)
    # Eulenmaske: Pappe mit Papierfedern in Schichten
    M = ""; fd = lambda x, y, l, b, w, f, d_: blatt(x, y, l, b, w, f, d_)
    for i in range(9): a = -170+i*20; M += fd(cos(a*pi/180)*70, sin(a*pi/180)*56, 62, 17, a, (TUERKIS, "#3FA3A0")[i % 2], TUERKIS_D)
    M += pfad("M-104 -44C-112 -92 -118 -120 -122 -146C-80 -136 -50 -116 -34 -92Z", ORANGE) + pfad("M104 -44C112 -92 118 -120 122 -146C80 -136 50 -116 34 -92Z", ORANGE_D)
    gm = pfad("M0 -72C40 -112 116 -92 118 -20C120 40 70 74 0 86C-70 74 -120 40 -118 -20C-116 -92 -40 -112 0 -72Z", "#000"); M += gm.replace("#000", "#EBC48E") + in_form(gm, "".join(ell(x, y, 17, 13, (GELB, ORANGE, "#F6D379")[(r+c) % 3], 0) for r, y in enumerate((74, 58, 42)) for c, x in enumerate(range(-110+(r % 2)*14, 120, 28))) + rect(30, -120, 100, 240, "#1B2440", 0, 'opacity=".1"'))
    for sg in (-1, 1): M += "".join(blatt(sg*54+cos(a)*32, -18+sin(a)*32, 26, 9, a*180/pi, CREME if q % 2 else GELB, None) for q, a in enumerate([k*2*pi/14 for k in range(14)])) + kreis(sg*54, -18, 36, "#FFFDF6") + kreis(sg*54, -18, 24, HAUT[2][0 if sg < 0 else 1]) + kreis(sg*54, -17, 11, "#2A2230") + kreis(sg*54+4, -21, 4, "#FFF")
    M += pfad("M-17 -8L0 -18L17 -8L0 44Z", ORANGE) + pfad("M0 -18L17 -8L0 44Z", ORANGE_D)
    o += g(M, X, Y-250, .94)
    # Glanz der unsichtbaren Wand
    o += "".join(linie(d_, "#E6DEFA", w, f'opacity="{a}"') for d_, w, a in (("M150 120L250 20", 7, .5), ("M150 170L300 20", 4, .35), ("M700 520L830 390", 7, .4), ("M750 520L830 440", 4, .3)))
    for sg in (-1, 1): o += "".join(linie(f"M{X+sg*(204+cos(t)*106):.0f} {206+sin(t)*118:.0f}L{X+sg*(204+cos(t)*130):.0f} {206+sin(t)*142:.0f}", GELB, 7) for t in (-1.0, -.5, 0, .5))
    return o

@bild("lebende-bilder", (205, 0, 550, 540))
def lebende_bilder():
    d, v = verlauf([(0, "#8E3F68", 1), (1, "#B65C86", 1)]); o = d + rect(0, 0, B, H, v) + "".join(rect(x, 0, 5, 440, "#A04F78") for x in range(30, 960, 90)) + rect(0, 440, B, 100, "#6E3A2A") + rect(0, 440, B, 12, CREME) + rect(0, 452, B, 5, SAND)
    # leerer Rahmen, dahinter der Raum als Bild: Meer im Sturm auf Tüchern
    I = rect(196, 52, 568, 410, "#000"); d2, v2 = verlauf([(0, "#F7C78A", 1), (1, "#FCE9C6", 1)])
    inn = d2 + rect(196, 52, 568, 410, v2) + schein(480, 190, 260, "#FFF6DC", .9)
    inn += mensch(330, 372, 1.18, 3, "schwarz", "zoepfe", (GELB, GELB_D), ((-88, -76, -70, -150), (92, -80, 118, -26)), "offen", .4, neig=-6)
    inn += mensch(640, 372, 1.18, 0, "blond", "kurz", (GRUEN, GRUEN_D), ((-92, -84, -110, -30), (90, -76, 74, -150)), "ruhig", -.6, neig=7)
    # Mitte: hält den Schirm gegen den Wind
    sch = pfad("M-150 0C-140 -98 140 -98 150 0C126 -20 100 -20 75 0C50 -20 25 -20 0 0C-25 -20 -50 -20 -75 0C-100 -20 -126 -20 -150 0Z", "#000")
    inn += mensch(476, 388, 1.3, 1, "rot", "lang", (BLAU, BLAU_D), ((-84, -44, 36, -48), (98, -50, 60, -84)), "offen", 0) + linie("M566 60L536 372", BRAUN_D, 9) + g(sch.replace("#000", ROT) + in_form(sch, pfad("M0 -90C40 -60 70 -30 75 4H160V-100ZM-75 4C-70 -40 -40 -70 0 -90C-20 -50 -26 -20 -25 4Z", ROT_D)) + linie("M0 -74V-92", BRAUN_D, 6), 560, 122, 1.0, 6)
    inn += "".join(linie(f"M{x-9} {y}h18", HAUT[1][c], 20) for x, y, c in ((551, 279, 1), (544, 326, 0)))
    # Tücher als Wellen, von den Kindern gehalten
    inn += pfad("M190 352C250 300 300 380 370 350S480 400 560 356S690 340 770 372V480H190Z", "#3E8FC0") + pfad("M190 352C250 300 300 380 370 350S480 400 560 356S690 340 770 372V390C700 360 640 372 560 384S450 420 370 376S250 340 190 384Z", "#8CC9E6")
    inn += pfad("M190 420C260 380 330 440 410 412S560 440 640 408S720 410 770 430V480H190Z", BLAU_D) + pfad("M190 420C260 380 330 440 410 412S560 440 640 408S720 410 770 430V442C710 426 690 428 640 428S500 456 410 432S260 410 190 440Z", BLAU)
    o += in_form(I, inn)
    # Rahmen
    def ra(x, y, b, h, r): return f'<path fill-rule="evenodd" fill="{r}" d="M{x} {y}h{b}v{h}h{-b}ZM196 52v410h568v-410Z"/>'
    o += rect(168, 504, 640, 20, "#3A1B14", 10, 'opacity=".35"') + ra(150, 6, 660, 502, GELB_D) + ra(150, 6, 648, 490, GELB) + f'<path fill="none" stroke="#FFE3A3" stroke-width="7" d="M168 24H792V490H168Z"/><path fill="none" stroke="#B9780F" stroke-width="5" d="M194 50H766V464H194Z"/>'
    o += "".join(g("".join(ell(cos(a)*17, sin(a)*17, 14, 9, GELB if q % 2 else "#FFE3A3", a*57.3) for q, a in enumerate([k*pi/4 for k in range(8)])) + kreis(0, 0, 9, GELB_D), x, y, 1.05) for x, y in ((172, 28), (788, 28), (172, 486), (788, 486)))
    # Schuhspitze steigt aus dem Rahmen, Besucherkatze schaut
    ka = pfad("M-34 0C-40 -46 -20 -66 0 -66C20 -66 40 -46 34 0Z", "#3B3440") + kreis(0, -84, 25, "#3B3440") + pfad("M-23 -92L-20 -122L-4 -106ZM23 -92L20 -122L4 -106Z", "#3B3440") + linie("M30 -8C60 -6 64 -40 52 -56", "#3B3440", 10) + pfad("M8 -66C26 -60 40 -40 34 0H14C22 -24 20 -46 8 -66Z", "#26212C")
    return o + g(ka, 868, 522, 1.1) + "".join(rect(x, 150, 60, 80, CREME, 3) + rect(x+8, 158, 44, 64, f) for x, f in ((46, TUERKIS), (858, ORANGE))) + kreis(76, 190, 14, GELB) + pfad("M870 220L888 176L906 220Z", LILA)

@bild("portraet", (275, 0, 560, 540))
def portraet():
    o = rect(0, 0, B, H, F2) + kreis(300, 220, 250, F1) + rect(0, 462, B, 78, "#B97B40") + rect(0, 462, B, 10, HOLZ_H)
    # Staffelei mit dem fröhlich krummen Bild
    o += linie("M600 60L520 540M810 60L890 540", HOLZ_D, 18) + linie("M705 10V60", HOLZ_D, 18) + rect(548, 412, 324, 22, HOLZ, 6) + rect(548, 424, 324, 10, HOLZ_D, 5)
    m = rect(-132, -172, 264, 344, "#FFFDF6", 4) + rect(-120, -160, 240, 320, "#BFE6E0")
    m += pfad("M-104 160C-100 96 -60 78 -8 80C54 78 92 104 100 160Z", ROT) + linie("M-86 134C-40 120 40 146 92 128M-94 150C-30 140 30 160 96 148", ORANGE, 8) + pfad("M-24 60H26L30 96C6 108 -14 104 -28 92Z", "#B87A4E")
    m += "".join(kreis(x, y, r, "#2E2730") for x, y, r in ((-78, -34, 32), (-72, -84, 36), (-28, -118, 38), (28, -122, 36), (72, -88, 34), (86, -36, 28))) + pfad("M-74 -30C-80 -96 62 -104 72 -34C82 30 44 74 -6 72C-52 68 -72 26 -74 -30Z", "#CF9264")
    m += ell(-30, -30, 19, 23, "#FFFDF6") + ell(32, -38, 15, 18, "#FFFDF6") + kreis(-26, -27, 9, NACHT_D) + kreis(29, -36, 8, NACHT_D) + linie("M-52 -60Q-32 -76 -12 -62M16 -68Q34 -80 50 -62", "#2E2730", 8) + linie("M4 -26C-4 -4 -12 6 4 10", "#8F5B3C", 7) + pfad("M-36 24C-14 34 24 32 44 16C40 56 -20 64 -36 24Z", "#8C2A30") + pfad("M-28 28C-8 34 18 32 36 24L30 34C10 42 -12 42 -24 38Z", "#FFFDF6") + linie("M-32 36h4", ROT, 1) + ell(-52, 10, 14, 11, ROT_H, 0, 'opacity=".8"') + ell(56, 0, 12, 10, ROT_H, 0, 'opacity=".8"')
    o += g(rect(-120, -158, 268, 344, BRAUN_D, 4, 'opacity=".25"') + m, 706, 238, 1, 3)
    # Kind schaut in den Spiegel, malt mit der anderen Hand
    o += mensch(372, 478, 1.52, 2, "schwarz", "locken", (ROT, ROT_D), ((-98, -40, -98, -106), (96, -50, 138, -96)), "lacht", -.8, neig=-5)
    X, Y = 206, 262; o += rect(X-9, Y+66, 18, 96, TUERKIS_D, 8) + ell(X, Y, 66, 80, TUERKIS) + ell(X, Y, 53, 67, "#D8EEF4") + in_form(ell(X, Y, 53, 67, "#000"), "".join(kreis(X+a, Y+b, 20, "#2E2730") for a, b in ((-34, -18), (-24, -40), (0, -50), (24, -40), (36, -18))) + ell(X, Y+6, 34, 42, HAUT[2][0]) + rect(X-50, Y+56, 100, 40, ROT) + ell(X-12, Y, 4, 5, "#2A2230") + ell(X+14, Y, 4, 5, "#2A2230") + pfad(f"M{X-10} {Y+20}H{X+14}C{X+12} {Y+34} {X-8} {Y+34} {X-10} {Y+20}Z", "#7A2A2E") + pfad(f"M{X-70} {Y+30}L{X+20} {Y-80}H{X+50}L{X-60} {Y+60}Z", "#FFFFFF", 'opacity=".3"'))
    o += g("".join(linie(f"M-14 {i*15}H16", HAUT[2][i % 2], 15) for i in range(4)), X+4, 318)
    o += g(pinsel(150, ROT, (GELB, GELB_D), 22), 626, 312, 1, 158 if 0 else 172) if 0 else g(pinsel(150, ROT, (GELB, GELB_D), 22), 634, 296, 1, 146) + kreis(582, 332, 23, HAUT[2][1])
    # Farbklecks auf der Nase, Farbtöpfchen
    return o + ell(364, 260, 9, 7, ROT) + "".join(topf(x, 454, f, d_, .5) for x, f, d_ in ((90, TUERKIS, TUERKIS_D), (158, "#FBCB3E", GELB_D))) + licht(60, -90, a=.2)

def _fuchs(teile):
    """sitzender Fuchs, schaut nach rechts, Boden bei y = 0; teile(name, pfad) färbt"""
    T = teile
    return (T("schwanz", "M-40 -14C-110 10 -150 -40 -128 -100C-116 -130 -88 -134 -78 -112C-72 -84 -60 -60 -30 -50Z") + T("spitze", "M-128 -100C-116 -130 -88 -134 -78 -112C-88 -100 -96 -104 -104 -92C-112 -98 -118 -90 -128 -100Z")
        + T("koerper", "M-48 0C-62 -70 -36 -120 6 -168L52 -150C62 -110 56 -60 54 0Z") + T("brust", "M52 -150C62 -110 56 -70 52 -36C30 -60 18 -110 20 -156Z") + T("bein", "M24 0C22 -34 28 -54 36 -70L58 -66C56 -40 56 -20 64 -8L62 0Z") + T("keule", "M-48 0C-56 -50 -20 -74 6 -46C20 -28 14 -12 26 0Z")
        + T("ohr", "M4 -214L-4 -272L38 -232ZM44 -230L58 -276L74 -222Z") + T("kopf", "M-6 -190C-6 -226 30 -246 66 -230C86 -220 92 -204 122 -186C116 -170 90 -164 66 -156C36 -146 -2 -156 -6 -190Z") + T("wange", "M122 -186C116 -170 90 -164 66 -156C40 -148 14 -150 2 -168C30 -164 60 -176 84 -186Z"))

@bild("tiere-in-der-kunst", (210, 0, 540, 540))
def tiere_kunst():
    o = rect(0, 0, B, H, "#F1E7DA") + rect(0, 430, B, 110, "#C08A58") + rect(0, 430, B, 10, "#E3B684") + "".join(rect(x, 440, 4, 100, "#AE7947") for x in range(60, 960, 150))
    S = "#4A4552"
    def rahmen(x, y, b, h, f, inn): return rect(x+9, y+13, b, h, BRAUN_D, 3, 'opacity=".22"') + rect(x, y, b, h, f, 3) + rect(x+14, y+14, b-28, h-28, "#FFFDF6") + in_form(rect(x+14, y+14, b-28, h-28, "#000"), inn)
    # 1 gezeichnet
    def ze(n, d_):
        i = linie("".join(f"M{x} -290l-60 300" for x in range(-90, 200, 9 if n in ("spitze", "ohr") else 13)), S, 2.5, 'opacity=".55"') if n not in ("brust", "wange", "spitze") else ""
        return pfad(d_, "#FFFDF6") + in_form(pfad(d_, "#000"), i) + linie(d_, S, 4)
    o += rahmen(40, 54, 266, 346, HOLZ_D, g(_fuchs(ze) + kreis(52, -198, 6, S) + kreis(120, -186, 8, S) + linie("M-150 2H110M-120 12H70", S, 3), 176, 350, .9))
    # 2 in Farbflächen
    farb = {"schwanz": (ORANGE, ROT), "spitze": ("#FFE3A3", GELB), "koerper": (ROT, "#B5305E"), "brust": ("#FFE3A3", F2), "bein": (LILA, LILA_D), "keule": (ORANGE, F3), "ohr": (LILA, LILA_D), "kopf": (ORANGE, ROT), "wange": ("#FFF3DC", F2)}
    def fl(n, d_): a, b = farb[n]; return pfad(d_, a) + in_form(pfad(d_, "#000"), pfad("M-160 -20L-90 -120L-60 10ZM0 -290L30 -230L60 -300ZM10 -170L60 -120L70 -10L30 -60ZM40 -250L70 -190L130 -170L120 -240ZM-60 -10L0 -60L10 10Z", b)) + linie(d_, "#FFFDF6", 3)
    hg = rect(340, 30, 280, 380, "#2C8C9C") + pfad("M340 30H520L340 240Z", "#4FB0B8") + pfad("M620 30V260L480 30Z", "#F6C94F") + pfad("M340 410V300L460 250L620 330V410Z", "#3B5FB8") + pfad("M460 250L620 330V410H540Z", "#5C8BE4") + kreis(570, 92, 26, "#FFF3DC")
    o += rahmen(340, 34, 280, 376, GELB, hg + g(_fuchs(fl) + kreis(52, -198, 7, NACHT_D) + kreis(120, -186, 9, NACHT_D), 482, 366, .98))
    # 3 aus Holz auf dem Sockel
    o += schatten(806, 512, 130, 12, BRAUN_D, .35) + rect(694, 396, 212, 116, "#FFFDF6", 3) + rect(848, 396, 58, 116, "#E3D9CB", 3) + rect(682, 380, 236, 22, "#FFFDF6", 4) + rect(848, 380, 70, 22, "#E3D9CB", 4)
    hz = {"schwanz": HOLZ_D, "spitze": HOLZ_H, "koerper": HOLZ, "brust": HOLZ_H, "bein": "#B0743C", "keule": "#CE9258", "ohr": HOLZ_D, "kopf": "#CE9258", "wange": HOLZ_H}
    def ho(n, d_): return pfad(d_, hz[n]) + in_form(pfad(d_, "#000"), linie("".join(f"M{-170} {y}C-80 {y-22} 20 {y+20} 140 {y-14}" for y in range(-280, 20, 17)), BRAUN, 3, 'opacity=".35"'))
    k = _fuchs(ho); o += g(k + linie("M20 -156C18 -110 30 -60 52 -36M-6 -190C-2 -156 36 -146 66 -156", BRAUN, 4, 'opacity=".6"') + kreis(52, -198, 6, BRAUN_D) + kreis(120, -186, 8, BRAUN_D) + linie("M-40 -90C-30 -120 -8 -146 8 -164M0 -214C10 -230 26 -238 44 -238", "#F6DDB4", 6), 806, 382, 1.04)
    # Späne und Stift vor den Werken
    return o + g(stift(0, 0, 190, 0), 90, 486, 1, -4) + "".join(linie(f"M{x} {y}q8 -14 20 -4t18 -2", HOLZ_H, 6) for x, y in ((640, 500), (920, 470))) + licht(240, -90, a=.25)

@bild("landschaft-jahreszeiten", (205, 0, 570, 540))
def landschaft():
    def szene(w):
        d_, v = verlauf([(0, "#7FC4E8" if not w else "#9DB4D2", 1), (1, "#E4F5F8" if not w else "#EDF2F8", 1)]); a = ("#9CCB8E", "#7DB56F") if not w else ("#D5E0EC", "#C2D0E0")
        q = d_ + rect(0, 0, B, 420, v) + (sonne(800, 90, 44) + wolke(150, 90, .9) if not w else wolke(560, 158, .8, "#DDE5EF")) + pfad("M-10 320L150 210L270 290L440 160L610 290L760 200L970 330V420H-10Z", a[1] if w else "#8DB6C4") + pfad("M440 160L610 290L640 420H470C480 320 470 230 440 160Z", "#AFBFD3" if w else "#76A2B4")
        q += huegel(330, a[0], 34, .8) + huegel(388, "#F2F6FA" if w else "#7DBB66", 24, 2.6)
        q += pfad("M430 540C440 470 600 440 560 400S470 372 500 350L520 350C510 368 620 380 612 408S560 460 560 540Z", "#B7D3E8" if w else "#5FB1DA")
        hs = rect(560, 296, 84, 60, CREME) + rect(616, 296, 28, 60, SAND) + pfad("M548 300L602 252L656 300Z", "#FFFFFF" if w else ROT) + pfad("M602 252L656 300H624Z", "#D5E0EC" if w else ROT_D) + rect(592, 322, 20, 34, BRAUN) + rect(570, 312, 16, 16, GELB if w else "#8FCDEB") + rect(626, 254, 12, 26, BRAUN); q += hs + (("".join(kreis(634+i*8, 240-i*18, 9+i*3, "#FFFFFF", 'opacity=".8"') for i in range(4))) if w else "")
        if w: q += linie("M384 408V300M384 350L350 306M384 336L420 288M384 372L348 344M366 326L352 288M404 310L396 276M384 320L372 270", "#6B4A3C", 9) + linie("M350 302L362 316M420 284L402 306M372 266L380 300M352 284L362 310", "#FFFFFF", 5)
        else: q += laubbaum(384, 412, 1, GRUEN, GRUEN_D)
        return q
    o = szene(False) + rect(0, 430, B, 110, "#6BAA55") + huegel(440, "#6BAA55", 14, 1)
    o += "".join(gras(x, y, s, "#4C8B41") for x, y, s in ((60, 520, 1), (170, 480, .7), (820, 500, 1), (910, 470, .7), (720, 532, .9))) + "".join(blume(x, y, h_, .7, f) for x, y, h_, f in ((110, 530, 90, ROT), (210, 536, 70, CREME), (868, 536, 90, F3), (780, 520, 60, GELB), (932, 536, 70, ROT)))
    # Staffelei; die Leinwand zeigt genau das Stück Landschaft dahinter
    L = (300, 86, 380, 330); o += schatten(500, 524, 240, 14, "#2C5B2C", .35) + linie("M390 70L300 530M590 70L680 530M490 40V86", HOLZ_D, 17) + linie("M387 70L297 530M587 70L677 530", HOLZ, 9)
    o += rect(L[0]+12, L[1]+16, L[2], L[3], "#2C5B2C", 3, 'opacity=".28"') + rect(L[0]-8, L[1]-8, L[2]+16, L[3]+16, "#FFFDF6", 3) + in_form(rect(*L, "#000"), szene(True) + "".join(kreis(x, y, r, "#FFFFFF") for x, y, r in ((330, 130, 5), (400, 200, 4), (450, 120, 5), (520, 210, 5), (560, 140, 4), (610, 200, 5), (650, 130, 4), (340, 250, 4), (480, 260, 4), (660, 270, 5), (440, 330, 5), (540, 330, 4)))) + rect(L[0]-26, L[1]+L[3]+8, L[2]+52, 20, HOLZ, 6) + rect(L[0]-26, L[1]+L[3]+18, L[2]+52, 10, HOLZ_D, 5)
    # Pinsel auf der Ablage, Schmetterling am Rand
    sm = lambda f, d_: ell(-14, -10, 15, 11, f, 34) + ell(14, -10, 15, 11, d_, -34) + ell(-10, 8, 10, 8, f, -30) + ell(10, 8, 10, 8, d_, 30) + rect(-2.5, -14, 5, 28, NACHT, 3)
    return o + g(pinsel(210, "#FFFFFF", (BLAU, BLAU_D), 20), 402, 422, 1, -3) + g(sm(ORANGE, ORANGE_D), 694, 116, 1.3, 16) + g(sm("#FFE28A", GELB), 246, 300, 1, -20)

@bild("abstrakte-kunst", (270, 0, 580, 540))
def abstrakt():
    o = rect(0, 0, B, H, "#F6E9EF") + pfad("M0 0H560L250 540H0Z", "#FBF3F6")
    # Rahmen mit dunklem Bild
    R = (90, 70, 400, 400); o += rect(R[0]+4, R[1]+10, R[2]+24, R[3]+24, F4, 4, 'opacity=".25"') + rect(R[0]-18, R[1]-18, R[2]+36, R[3]+36, NACHT, 4) + rect(*R, "#26336A") + rect(R[0], R[1], R[2], 10, "#141E42")
    sh = lambda i, dx=14, dy=20, a=.22: f'<g transform="translate({dx} {dy})" opacity="{a}">{i}</g>'
    def form(d_, f, f2=None, teil=None, tief=1):
        s = pfad(d_, F4); return sh(s, 8*tief, 12*tief, .22) + pfad(d_, f) + (in_form(pfad(d_, "#000"), pfad(teil, f2)) if teil else "")
    kr = lambda x, y, r: f"M{x-r} {y}a{r} {r} 0 1 0 {2*r} 0a{r} {r} 0 1 0 {-2*r} 0Z"
    bogen = lambda x, y, r, b: f"M{x-r} {y}A{r} {r} 0 0 1 {x+r} {y}H{x+r-b}A{r-b} {r-b} 0 0 0 {x-r+b} {y}Z"
    o += in_form(rect(*R, "#000"), pfad("M90 470L260 250L420 470Z", TUERKIS) + pfad("M260 250L420 470H300Z", TUERKIS_D) + kreis(190, 170, 54, "#3B4F96") + linie("M90 330C160 300 200 380 280 340", "#7D93D8", 9) + "".join(kreis(120+i*26, 110, 6, GELB) for i in range(5)))
    # großer Kreis bricht über den Rand
    o += form(kr(438, 226, 116), ROT, ROT_D, "M470 90C520 200 480 300 400 350H600V90Z", 1.4) + form(kr(438, 226, 52), GELB, GELB_D, "M452 160C470 220 460 260 430 290H520V160Z", .5)
    o += form(bogen(330, 416, 96, 34), "#F7B6CF", F3, "M340 300C370 350 390 380 392 420H440V300Z", .8) + form(bogen(330, 416, 52, 26), CREME, None, None, .5)
    # Dreiecke, Bögen und Stäbe fliegen davon
    o += g(form("M-62 54L0 -58L62 54Z", BLAU, BLAU_D, "M0 -58L62 54H14Z", 1.6), 632, 128, 1, 18) + g(form(bogen(0, 0, 92, 30), GRUEN, GRUEN_D, "M20 -100C60 -60 60 -30 60 10H110V-100Z", 1.8), 690, 322, 1, 38) + g(form("M-90 -12H90V12H-90Z", NACHT, None, None, 1.4), 566, 418, 1, -34)
    o += g(form("M-34 -34H34V34H-34Z", ORANGE, ORANGE_D, "M10 -40H40V40H-6Z", 2), 806, 180, 1, 22) + form(kr(760, 446, 34), "#8A62BE", LILA, "M770 400C790 440 780 470 750 490H820V400Z", 2) + g(form("M-26 22L0 -26L26 22Z", GELB, GELB_D, "M0 -26L26 22H6Z", 2), 884, 306, 1, -16) + form(kr(904, 92, 18), ROT, None, None, 2) + form(kr(608, 238, 13), NACHT, None, None, 1.4) + g(form(bogen(0, 0, 38, 14), TUERKIS, None, None, 2), 884, 456, 1, -30) + form(kr(716, 60, 11), GELB, None, None, 2)
    return o + linie("M548 330q14 -18 28 0t28 0t28 0", ROT, 8) + linie("M786 268h46M786 282h30", NACHT, 6) + licht(200, -90, a=.2)

@bild("kunst-aus-thueringen", (330, 0, 580, 540))
def kunst_thueringen():
    o = rect(0, 0, B, H, "#EFE6DA") + rect(0, 0, 330, 440, "#E3D7C8") + rect(0, 432, B, 108, "#5B5F6B") + rect(0, 432, B, 9, "#757A87") + "".join(linie(f"M{x} 440L{(x-480)*1.7+480:.0f} 540", "#4D515C", 4) for x in range(-40, 1040, 150))
    # großes Sprossenfenster, Licht fällt auf die Wand
    o += rect(44, 40, 250, 336, "#2B2E38") + "".join(rect(52+c*61, 48+r*66, 54, 59, "#BFE0EE" if (r+c) % 3 else "#D6EDF5") for r in range(5) for c in range(4)) + "".join(pfad(f"M{420+c*74} {70+r*76}l60 14v58l-60 -14Z", "#FBF6EE") for r in range(3) for c in range(3))
    # Stahlrohrstuhl mit Stoffbahnen, frei schwingend, eigene Form
    c1, c2 = "#8D99A4", "#F1F5F7"
    st = lambda dx, dy: f"M{124+dx} {216+dy}L{142+dx} {372+dy}Q{144+dx} {386+dy} {158+dx} {386+dy}H{262+dx}Q{278+dx} {386+dy} {278+dx} {402+dy}V{492+dy}Q{278+dx} {506+dy} {264+dx} {506+dy}H{118+dx}"
    o += schatten(210, 512, 130, 10, "#1B1D24", .4) + linie(st(34, -22), "#76828D", 10) + pfad("M124 222L158 200L170 292L136 314Z", "#B5352A") + pfad("M124 222L158 200L160 216L127 238Z", ROT) + pfad("M146 380L182 356H298L268 380Z", ROT) + pfad("M146 380H268V390H146Z", ROT_D) + linie(st(0, 0), c1, 12) + linie(st(-2, -2), c2, 4)
    # Tisch
    o += linie("M420 392V520M880 392V520", c1, 13) + linie("M417 392V520M877 392V520", c2, 4) + rect(374, 368, 552, 26, "#FFFDF6", 4) + rect(374, 382, 552, 12, "#D9D0C2", 4) + rect(374, 394, 552, 8, "#1B1D24", 0, 'opacity=".25"')
    # Klötze: Gelb Dreieck/Pyramide, Rot Würfel, Blau Kugel
    sch = lambda x, b: ell(x, 372, b, 8, "#8A7C68", 0, 'opacity=".45"')
    o += sch(512, 110) + rect(420, 238, 130, 130, ROT) + pfad("M420 238L452 212H582L550 238Z", ROT_H) + pfad("M550 238L582 212V342L550 368Z", ROT_D)
    o += pfad("M430 226L502 96L560 216L540 232Z", GELB) + pfad("M502 96L572 214L540 232Z", GELB_D)
    ku = kreis(690, 294, 74, "#000"); o += sch(706, 70) + ku.replace("#000", BLAU) + in_form(ku, ell(728, 326, 76, 72, BLAU_D) + ell(664, 262, 20, 13, BLAU_H, -35))
    # weitere Klötze: Zylinder, Bogen, Säule
    o += sch(836, 60) + rect(792, 208, 34, 160, "#FFFDF6") + rect(816, 208, 10, 160, "#D9D0C2") + rect(856, 208, 34, 160, "#FFFDF6") + rect(880, 208, 10, 160, "#D9D0C2") + rect(778, 180, 126, 30, NACHT) + rect(872, 180, 32, 30, NACHT_D) + pfad("M800 180A42 42 0 0 1 884 180Z", GELB) + pfad("M842 138A42 42 0 0 1 884 180H856A60 60 0 0 0 842 138Z", GELB_D)
    # kleine Holzfigur auf der Kugel balanciert
    o += g(pfad("M-14 0L0 -44L14 0Z", NACHT) + pfad("M0 -44L14 0H4Z", NACHT_D) + kreis(0, -54, 13, HOLZ_H) + pfad("M2 -67A13 13 0 0 1 2 -41A20 20 0 0 0 2 -67Z", "#DDA968") + linie("M-6 -26L-34 -40M6 -26L34 -34", HOLZ_H, 7), 690, 222, 1.15, 5)
    # Skizze an der Wand liegt vorn auf dem Tisch
    return o + pfad("M596 368L620 352H664L650 368Z", CREME) + linie("M618 364h18l8 -8", ROT, 3) + licht(150, -60, a=.3)

@bild("ausstellung-museum", (215, 0, 560, 540))
def ausstellung():
    o = rect(0, 0, B, H, "#F8D9E4") + rect(0, 300, B, 134, "#EFC0D2") + rect(0, 296, B, 8, "#FFFDF6") + rect(0, 434, B, 106, "#C98F5A") + rect(0, 426, B, 16, "#FFFDF6") + "".join(linie(f"M{x} 442L{(x-480)*1.6+480:.0f} 540", "#B67A45", 4) for x in range(-20, 1000, 110))
    # Strahler
    o += rect(0, 14, B, 10, "#5D6975") + "".join(rect(x-5, 20, 10, 18, "#5D6975") + g(pfad("M-17 -12H17L24 22H-24Z", NACHT) + ell(0, 22, 24, 6, "#FFF3C2"), x, 44) + pfad(f"M{x-22} 68H{x+22}L{x+104} 330H{x-104}Z", "#FFF6D8", 'opacity=".38"') for x in (170, 400, 630, 850))
    def ra(x, y, b, h, f, inn, w=0): return g(rect(-b/2+7, -h/2+10, b, h, F4, 3, 'opacity=".25"') + rect(-b/2, -h/2, b, h, f, 3) + rect(-b/2+11, -h/2+11, b-22, h-22, "#FFFDF6") + in_form(rect(-b/2+11, -h/2+11, b-22, h-22, "#000"), inn), x, y, 1, w)
    # Kinderbilder: Haus mit Sonne, Monster, Katze, Rakete
    o += ra(166, 176, 190, 150, BLAU, rect(-100, 34, 200, 60, "#8CC56E") + pfad("M-46 40V-6L-6 -44L36 -8V42Z", ROT) + rect(-20, 6, 22, 36, BRAUN) + kreis(62, -42, 20, GELB) + "".join(linie(f"M{62+cos(a)*26:.0f} {-42+sin(a)*26:.0f}L{62+cos(a)*38:.0f} {-42+sin(a)*38:.0f}", GELB, 5) for a in [i*pi/4 for i in range(8)]) + linie("M-84 -46q12 -14 22 0q12 -14 22 2", BLAU, 5), -2)
    o += ra(392, 190, 180, 200, GELB, rect(-90, -100, 180, 200, "#CDE9E2") + pfad("M-56 70C-70 -20 -40 -62 2 -60C48 -60 66 -10 54 70L34 52L16 72L-2 54L-22 72L-38 54Z", "#8A62BE") + kreis(-16, -16, 19, CREME) + kreis(26, -20, 14, CREME) + kreis(-12, -14, 8, NACHT_D) + kreis(28, -18, 6, NACHT_D) + pfad("M-30 16C-8 34 24 30 38 10C34 48 -20 54 -30 16Z", ROT_D) + pfad("M-16 24l8 12l8 -10ZM10 26l8 10l6 -14Z", "#FFF") + linie("M-24 -56L-38 -84M20 -56L36 -82", "#8A62BE", 8) + kreis(-39, -84, 8, ORANGE) + kreis(37, -82, 8, ORANGE), 1.5)
    o += ra(626, 170, 210, 146, ROT, rect(-110, -80, 220, 160, "#FCE2A8") + pfad("M-70 44C-84 -10 -30 -30 14 -18C40 -40 80 -30 78 2C78 26 56 34 40 30L36 48H22L18 36H-34L-40 50H-54Z", ORANGE) + pfad("M34 -26L38 -54L54 -34ZM60 -34L80 -54L78 -22Z", ORANGE_D) + linie("M-70 30C-96 0 -90 -34 -70 -44", ORANGE, 10) + kreis(50, -10, 4, NACHT_D) + kreis(68, -8, 4, NACHT_D) + linie("M-34 -18v26M-14 -22v26M6 -20v24", ORANGE_D, 7) + linie("M54 6q6 6 12 0", NACHT_D, 3), 1)
    o += ra(850, 196, 150, 196, TUERKIS, rect(-90, -100, 180, 200, NACHT) + pfad("M0 -74C30 -46 28 10 20 38H-20C-28 10 -30 -46 0 -74Z", CREME) + kreis(0, -20, 12, BLAU) + pfad("M-22 10L-42 44L-18 36ZM22 10L42 44L18 36Z", ROT) + pfad("M-12 40L0 78L12 40Z", ORANGE) + "".join(kreis(x, y, 4, GELB) for x, y in ((-46, -60), (44, -66), (-50, 0), (50, -6), (-36, 70), (40, 72))), -1.5)
    # Schildchen
    o += "".join(rect(x, y, 52, 30, "#FFFDF6", 3) + rect(x+8, y+8, 32, 4, "#8E7B86") + rect(x+8, y+17, 22, 4, "#C7B6C0") for x, y in ((140, 272), (366, 310), (600, 264), (824, 312)))
    # Tonfigur (Elefant) auf dem Sockel, zwei Kinder staunen
    T, TD, TH = "#C9734A", "#A3552F", "#E2966D"
    o += schatten(520, 520, 120, 12, BRAUN_D, .35) + rect(446, 404, 148, 116, "#FFFDF6", 3) + rect(552, 404, 42, 116, "#E3D9CB", 3) + rect(434, 390, 172, 20, "#FFFDF6", 4) + rect(552, 390, 54, 20, "#E3D9CB", 4)
    el = pfad("M-58 0V-50C-60 -84 -20 -94 14 -84C44 -92 66 -72 66 -46C72 -28 74 -12 88 -14L90 -2C66 8 52 -10 48 -30C44 -28 40 -26 36 -26V0H12V-22H-28V0Z", "#000"); o += g(el.replace("#000", T) + in_form(el, pfad("M-70 -30C-20 -40 20 -20 100 -20V10H-70Z", TD) + linie("M-44 -70C-26 -82 0 -80 10 -76", TH, 8)) + pfad("M8 -74C-14 -66 -10 -34 10 -30C28 -34 32 -62 8 -74Z", TD) + kreis(48, -60, 4, "#5A2A14") + linie("M-58 -52q-14 8 -10 24", TD, 6), 512, 390, 1.12)
    o += ruecken(300, 498, .98, 1, "blond", "zoepfe", (TUERKIS, TUERKIS_D), ((-74, -30, -70, 36), (88, -76, 118, -132)), 6) + ruecken(716, 504, .98, 4, "schwarz", "kurz", (GELB, GELB_D), None, -6)
    return o

@bild("fotografie", (180, 0, 600, 540))
def fotografie():
    d, v = verlauf([(0, "#CDE9B8", 1), (1, "#8CC56E", 1)]); o = d + rect(0, 0, B, H, v) + "".join(kreis(x, y, r, f, 'opacity=".45"') for x, y, r, f in ((90, 80, 60, "#F4F9D8"), (260, 40, 44, "#F4F9D8"), (860, 90, 70, "#F4F9D8"), (720, 30, 40, "#FDF3B8"), (930, 240, 50, "#FDF3B8"), (30, 260, 46, "#FDF3B8")))
    z = random.Random(5); o += "".join(pfad(f"M{x-9} 560Q{x+l*.2:.0f} {560-h*.6:.0f} {x+l} {560-h}Q{x+l*.5+6:.0f} {560-h*.5:.0f} {x+9} 560Z", f) for x, l, h, f in ((z.randint(-20, 980), z.randint(-50, 50), z.randint(200, 400), z.choice(("#6FAE52", "#5D9C45", "#7DBB5E"))) for _ in range(46)))
    def schnecke(k=1):
        s = pfad("M-150 60C-120 40 -60 44 0 40C60 40 90 10 104 -30C112 -56 150 -56 156 -24C160 10 140 60 96 72C40 84 -90 80 -150 60Z", "#D9A86C") + pfad("M-150 60C-90 66 40 70 96 40C130 20 150 0 156 -24C160 10 140 60 96 72C40 84 -90 80 -150 60Z", "#BC8748")
        s += linie("M118 -40L104 -104M142 -42L160 -100", "#D9A86C", 9) + kreis(103, -108, 10, NACHT_D) + kreis(161, -104, 10, NACHT_D) + kreis(100, -111, 3, "#FFF") + kreis(158, -107, 3, "#FFF") + linie("M128 10Q142 14 148 2", "#8A5A24", 5)
        h = kreis(-24, -28, 88, "#000"); s += h.replace("#000", "#C5562F") + in_form(h, pfad("M20 -130C60 -60 40 40 -40 70H90V-130Z", "#9E3D1E")) + linie("M-88 32C-130 -40 -70 -110 -10 -98C50 -86 62 -12 14 12C-26 32 -66 4 -56 -34C-46 -64 -6 -62 0 -36C4 -18 -20 -8 -26 -24", "#F2B56B", 13)
        return s
    # die echte Schnecke, klein auf ihrem Blatt
    o += linie("M770 560C760 420 800 320 860 250", "#3E7A33", 12) + blatt(880, 268, 240, 60, 176, "#4F9A44", "#3A7A35") + linie("M876 268L650 284", "#7DBB5E", 4) + g(schnecke(), 764, 240, .3)
    # Tablet in zwei Händen, darauf ist sie riesig
    T = rect(-262, -178, 524, 356, "#000", 26); d2, v2 = verlauf([(0, "#E4F4C8", 1), (1, "#9FD07E", 1)])
    bi = d2 + rect(-240, -158, 480, 316, v2) + kreis(-170, -90, 50, "#FDF9D8", 'opacity=".6"') + kreis(170, -110, 36, "#FDF9D8", 'opacity=".6"') + pfad("M-250 90C-120 60 100 70 250 40V170H-250Z", "#4F9A44") + pfad("M-250 130C-120 100 100 110 250 90V170H-250Z", "#3A7A35") + linie("M-250 104C-120 74 100 84 250 56", "#8CC56E", 6) + g(schnecke(), -14, 26, 1.24)
    o += g(rect(-252, -160, 524, 356, "#24401C", 26, 'opacity=".35"') + T.replace("#000", "#2B2E38") + rect(-256, -172, 512, 344, "#454A58", 22) + in_form(rect(-240, -158, 480, 316, "#000", 8), bi + "".join(linie(d_, "#FFFFFF", 7) for d_ in ("M-214 -106V-134H-186M214 -106V-134H186M-214 106V134H-186M214 106V134H186")) + rect(-80, -88, 0, 0, "#FFF")) + kreis(0, 132, 19, "#FFFFFF") + f'<circle cx="0" cy="132" r="26" fill="none" stroke="#FFFFFF" stroke-width="5"/>', 440, 268, 1, -3)
    h, hd = HAUT[0]
    for s, c in ((1, (h, hd)), (-1, (hd, hd))):
        q = linie("M-70 300L-10 130", ROT if s > 0 else ROT_D, 96) + linie("M-16 146L18 60", h, 62) + "".join(linie(f"M18 {30+i*25}H{54-i*3}", hd, 24) + linie(f"M18 {28+i*25}H{52-i*3}", h, 21) for i in range(0)) + linie("M20 66C40 40 62 20 78 -6", h, 28) + ell(82, -14, 10, 8, "#FBE3D2", -40)
        o += g(q, 150 if s > 0 else 736, 330 if s > 0 else 304, s)
    # Marienkäfer am Halm vorn
    o += linie("M70 560C76 440 60 330 96 240", "#3E7A33", 13) + g(ell(0, 0, 17, 20, ROT) + pfad("M2 -20C22 -16 22 18 2 20Z", ROT_D) + kreis(0, -19, 9, NACHT) + linie("M0 -18V20", NACHT, 2.5) + "".join(kreis(a, b, 3.5, NACHT) for a, b in ((-8, -5), (8, -5), (-8, 8), (8, 8))), 84, 270, 1.2, 14)
    return o + "".join(blume(x, 552, h_, .9, CREME, GELB, 9) for x, h_ in ((850, 120), (926, 170)))

@bild("trickfilm", (330, 0, 600, 540))
def trickfilm():
    o = rect(0, 0, B, H, "#3E3566") + schein(560, 180, 460, "#8C7BC8", .7) + rect(0, 440, B, 100, HOLZ) + rect(0, 440, B, 10, HOLZ_H) + linie("M0 500C300 488 640 514 960 494", "#B07338", 4)
    # Papierkulisse als Hohlkehle
    o += pfad("M392 60H930V400C930 440 940 470 960 500H350C380 470 392 440 392 400Z", "#8FCDEB") + pfad("M392 372C500 340 620 384 740 356S880 350 930 366V400C930 440 940 470 960 500H350C380 470 392 440 392 400Z", "#8CC56E") + pfad("M384 430C540 412 780 440 938 424L960 500H350C366 478 378 456 384 430Z", "#7AB35C") + wolke(520, 128, .7) + wolke(780, 104, .85) + pfad("M392 60H930V74H392Z", "#FFFFFF", 'opacity=".35"') + "".join(g(rect(-26, -9, 52, 18, "#FFF3CF", 0, 'opacity=".85"'), x, 62, 1, w) for x, w in ((420, -30), (904, 26)))
    ks = pfad("M-30 0L-24 -56H24L30 0Z", "#C97F4A"); o += g(rect(-52, -34, 104, 36, "#C98F5A", 4) + rect(20, -34, 32, 36, "#A86F3C", 4) + rect(-52, -34, 104, 8, "#E5B684", 4), 652, 446, 1)
    def kn(p, a=1):
        """Knetfigur, Füße bei (0, 0); p = Pose"""
        f, fd, fh = ORANGE, ORANGE_D, "#FFB36B"
        arm, bein, sy, w = p; s = linie(bein, fd, 17)
        k = pfad("M-32 -30C-40 -84 -30 -122 0 -124C32 -122 40 -84 32 -30C24 -14 -24 -14 -32 -30Z", "#000")
        s += linie(arm, fd, 14) + k.replace("#000", f) + in_form(k, pfad("M8 -130C30 -90 20 -40 -4 -10H50V-130Z", fd) + ell(-16, -106, 9, 14, fh, 20)) + kreis(-9, -92, 11, "#FFF") + kreis(15, -92, 11, "#FFF") + kreis(-6, -92, 5, NACHT_D) + kreis(18, -92, 5, NACHT_D) + pfad("M-10 -72H16C14 -56 -8 -56 -10 -72Z", "#7A2A2E") + linie("M2 -122C0 -138 10 -146 18 -140", GRUEN, 7)
        return f'<g opacity="{a}">{g(g(s, 0, 0, 1, w), 0, 0, 1)}</g>'
    P = [("M-28 -66L-52 -34M28 -66L52 -36", "M-14 -26L-24 -10L-14 -2M14 -26L26 -10L16 -2", 1, 0), ("M-28 -70L-54 -98M28 -70L54 -104", "M-14 -26L-28 -8L-36 6M14 -26L20 -4L14 12", 1, 8), ("M-28 -74L-50 -112M28 -74L52 -114", "M-14 -26L-32 -14L-22 4M14 -26L32 -14L24 4", 1, 14), ("M-28 -66L-58 -72M28 -66L58 -72", "M-14 -26L-22 -2M14 -26L22 -2", 1, 0)]
    pos = [(476, 446, 0, .5), (572, 318, 1, .65), (718, 302, 2, .8), (836, 446, 3, 1)]
    o += "".join(kreis(x, y, 4.5, "#FFFDF6") for x, y in [(476+(836-476)*t, 330-330*4*t*(1-t)*.72+110*(1-abs(2*t-1))*0+t*0) for t in [i/16 for i in range(17)]] if y > 0) if 0 else linie("M476 300C520 130 780 110 836 296", "#FFFDF6", 5, 'stroke-dasharray="1 16"')
    o += ell(476, 448, 44, 8, "#3F6B2C", 0, 'opacity=".3"') + ell(836, 448, 50, 9, "#3F6B2C", 0, 'opacity=".4"')
    for x, y, i, a in pos: o += g(kn(P[i], a), x, y, 1)
    # Tablet am Stativ von schräg hinten; auf dem Schirm das letzte Bild
    o += linie("M200 330L96 530M206 330L214 536M210 330L312 526", "#23262F", 13) + linie("M200 330L96 530M206 330L214 536M210 330L312 526", "#5D6975", 5) + rect(190, 296, 32, 44, "#23262F", 6)
    T = pfad("M56 104L330 76L338 284L64 300Z", "#000"); o += pfad("M66 114L340 86L348 294L74 310Z", "#17132E", 'opacity=".4"') + linie("M60 108L326 81L334 280L68 296Z", "#23262F", 22) + T.replace("#000", "#23262F")
    o += in_form(pfad("M66 112L322 86L329 276L73 291Z", "#000"), rect(40, 60, 320, 260, "#8FCDEB") + pfad("M40 236C140 210 240 240 350 214V320H40Z", "#8CC56E") + g(kn(P[1], .35), 150, 236, .84, -4) + g(kn(P[2]), 226, 232, .9, -4) + pfad("M40 90H170L60 300H40Z", "#FFFFFF", 'opacity=".14"')) + kreis(300, 108, 9, ROT) + "".join(rect(94+i*34, 262-i*2, 26, 16, CREME if i < 5 else ROT, 3, 'opacity=".9"') for i in range(6))
    # Schiene mit Bildstreifen
    return o + g("".join(rect(i*56, 0, 52, 40, NACHT, 4) + rect(i*56+6, 8, 40, 24, "#8FCDEB") + ell(i*56+26, 24-(0, 8, 9, 0)[i % 4], 6, 8, ORANGE) for i in range(4)), 330, 496, 1, 0)
