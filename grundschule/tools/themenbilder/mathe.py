"""Themenbilder Mathematik"""
from kit import *
from bauen import bild
F1, F2, F3, F4 = FACH["mathe"]

@bild("einmaleins", (140, -75, 690, 690))
def einmaleins():
    o = rect(-10, -200, 980, 940, F2) + pfad("M-10 -200H700L-10 700Z", F1, 'opacity=".55"')
    # kariertes Tuch unter dem Blech
    tuch = rect(560, 220, 520, 520, CREME, 0, 'transform="rotate(-14 760 420)"')
    o += in_form(tuch, rect(300, 0, 900, 900, CREME) + g("".join(rect(q*56, -100, 28, 900, ROT, 0, 'opacity=".55"') + rect(-300, q*56, 1200, 28, ROT, 0, 'opacity=".55"') for q in range(-3, 14)), 560, 240, 1, -14))
    o += rect(184, 74, 640, 428, "#1B2F6B", 46, 'opacity=".28"') + rect(160, 48, 640, 428, NACHT, 44) + rect(168, 52, 624, 408, "#3C5AA8", 40) + rect(180, 66, 600, 392, "#2F4A8C", 32)
    for r in range(3):
        for c in range(5):
            x, y = 252 + c*114, 142 + r*120; f, d = ("#F3C98B", "#DDA662") if r != 1 else ("#A9683F", "#8A5030")
            o += kreis(x+8, y+10, 46, NACHT_D, 'opacity=".55"') + kreis(x, y, 46, d) + in_form(kreis(x, y, 46, "#000"), kreis(x-7, y-7, 46, f) + ell(x-18, y-24, 18, 9, "#FFFFFF", -30, 'opacity=".22"'))
            for q in range(6):
                a = q*2.4+r+c*1.3; l = (6, 24, 28, 20, 31, 29)[q]; o += kreis(x+l*cos(a), y+l*sin(a), 6 if q % 2 else 7.5, "#6B3A22" if r != 1 else "#FFE3B8")
    o += koerner(["#F3C98B", "#DDA662"], 9, 60, 150, 380, 500, 4, (3, 6))
    return o + licht(260, -210, a=.3)

@bild("zeit-uhr", (300, 0, 440, 480))
def uhr():
    x, y = 520, 236; o = rect(0, 0, B, H, F2) + pfad("M600 0H960V420H330Z", F1)
    # Fenster mit Morgenhimmel
    o += rect(738, 26, 190, 214, CREME, 10) + rect(750, 38, 166, 190, "#FFE0B8") + in_form(rect(750, 38, 166, 190, "#000"), sonne(800, 190, 34) + pfad("M740 200C800 170 860 210 930 180V240H740Z", F3)) + rect(828, 38, 10, 190, CREME) + rect(750, 126, 166, 10, CREME)
    o += rect(0, 420, B, 120, F3) + rect(0, 420, B, 14, "#4A78D2") + rect(0, 520, B, 20, "#4A78D2")
    o += buecher(66, 420) + schatten(x+24, 426, 170, 14, NACHT, .3)
    o += pfad(f"M{x-120} {y+130}L{x-150} 420H{x-112}L{x-84} {y+150}Z", NACHT) + pfad(f"M{x+120} {y+130}L{x+150} 420H{x+112}L{x+84} {y+150}Z", NACHT_D) + linie(f"M{x-44} {y-186}C{x-40} {y-232} {x+40} {y-232} {x+44} {y-186}", NACHT, 14)
    glocke = halb(pfad("M-66 20A66 62 0 0 1 66 20Z", GELB), 20) + ell(-28, -12, 18, 8, "#FFF", -40, 'opacity=".45"')
    o += g(glocke, x-112, y-142, 1, -38) + g(glocke, x+112, y-142, 1, 38)
    o += kreis(x, y, 178, ROT_D) + in_form(kreis(x, y, 178, "#000"), kreis(x-14, y-14, 178, ROT)) + linie(f"M{x-152} {y-52}A160 160 0 0 1 {x-60} {y-146}", ROT_H, 9)
    o += kreis(x, y, 144, "#A93224") + kreis(x, y, 138, CREME) + in_form(kreis(x, y, 138, "#000"), pfad(f"M{x+140} {y-140}V{y+140}H{x-140}Z", SAND))
    for h in range(12):
        a = h*pi/6; q = h % 3 == 0; o += linie(f"M{r_(x+sin(a)*(94 if q else 108))} {r_(y-cos(a)*(94 if q else 108))}L{r_(x+sin(a)*118)} {r_(y-cos(a)*118)}", NACHT, 11 if q else 6)
    for a, l, w in ((-55, 62, 15), (60, 92, 10)):
        x2, y2 = r_(x+l*sin(a*pi/180)), r_(y-l*cos(a*pi/180)); o += linie(f"M{x+4} {y+6}L{x2} {y2}", NACHT, w, 'opacity=".15" transform="translate(4 5)"') + linie(f"M{x} {y}L{x2} {y2}", NACHT, w)
    o += kreis(x, y, 13, ROT) + kreis(x-3, y-3, 5, ROT_H)
    o += schatten(828, 424, 74, 9, NACHT, .3) + "".join(blatt(810, 336, 150, 28, w) for w in (-158, -128, -100, -74, -46, -20)) + halb(pfad("M758 330H862L846 420H774Z", CREME), 822, HOLZ_D, .25) + rect(752, 322, 116, 20, CREME, 6)
    return o + licht(640, -40, a=.34, breit=200)

# ---------- Helfer nur für Mathe ----------
def grund(f): return rect(-200, -300, 1360, 1140, f)
def himmel(*farben):
    """Himmelsverlauf mit Überstand, Farben von oben nach unten"""
    d, v = verlauf([(round(i/(len(farben)-1), 2), f, 1) for i, f in enumerate(farben)]); return rect(-200, -300, 1360, 310, farben[0]) + d + rect(-200, 0, 1360, 840, v)
def pol(ps, f, e=""): return pfad("M" + "L".join(f"{r_(round(float(x), 1))} {r_(round(float(y), 1))}" for x, y in ps) + "Z", f, e)
def spiegeln(inhalt, x=480): return inhalt + f'<g transform="matrix(-1 0 0 1 {2*x} 0)">{inhalt}</g>'
def dreh(p, a, b, c):
    """Punkt im Raum drehen (Grad um x, y, z); x rechts, y oben, z zum Betrachter"""
    x, y, z = p; a, b, c = (q*pi/180 for q in (a, b, c))
    y, z = y*cos(a)-z*sin(a), y*sin(a)+z*cos(a); x, z = x*cos(b)+z*sin(b), -x*sin(b)+z*cos(b); return x*cos(c)-y*sin(c), x*sin(c)+y*cos(c), z
def misch(f, h, t):
    """Farbe f zu Farbe h hin mischen"""
    a, b = ([int(q[i:i+2], 16) for i in (1, 3, 5)] for q in (f, h)); return "#" + "".join(f"{round(u+(v-u)*t):02X}" for u, v in zip(a, b))
def iso(x, y, s, a, b, c): return x+(a-b)*.866*s, y+(a+b)*.5*s-c*s
def quader(x, y, s, a, b, c, l, t, h, f, rand=None):
    """Quader schräg von oben: (x, y) = Ursprung auf dem Schirm, s = Länge einer Einheit, Ecke (a, b, c), Maße l × t × h, f = (oben, links, rechts)"""
    P = lambda *q: iso(x, y, s, *q); k = lambda q: f'stroke="{q}" stroke-width="1" stroke-linejoin="round"'
    return pol([P(a, b, c+h), P(a+l, b, c+h), P(a+l, b+t, c+h), P(a, b+t, c+h)], f[0], k(rand or f[0])) + pol([P(a, b+t, c), P(a+l, b+t, c), P(a+l, b+t, c+h), P(a, b+t, c+h)], f[1], k(rand or f[1])) + pol([P(a+l, b, c), P(a+l, b+t, c), P(a+l, b+t, c+h), P(a+l, b, c+h)], f[2], k(rand or f[2]))

@bild("zahlen-bis-20", (34, -50, 614, 626))
def eier():
    o = grund(F1) + ell(430, 250, 420, 330, "#BCD4FD")
    # Küche: Fenster, Regal mit Tassen
    o += rect(-200, 300, 1360, 600, HOLZ_H) + rect(-200, 300, 1360, 12, "#DDAF72")
    o += rect(400, 56, 250, 14, HOLZ) + rect(400, 66, 250, 6, HOLZ_D) + "".join(halb(pfad(f"M{x} 14H{x+44}V44Q{x+42} 56 {x+30} 56H{x+14}Q{x+2} 56 {x} 44Z", f), x+30) + linie(f"M{x+46} 24q16 2 0 20", f, 6) for x, f in ((420, ROT), (494, CREME), (568, GELB)))
    # Huhn schaut über die Tischkante
    o += pfad("M700 310C680 250 690 210 716 170C740 130 800 130 826 176C850 210 890 200 936 130C980 190 960 270 930 310Z", "#FFFDF6") + pfad("M790 310C840 300 900 230 936 130C980 190 960 270 930 310Z", "#E8DDC8") + pfad("M812 250C850 262 900 250 926 214C924 272 880 300 830 292C814 284 808 268 812 250Z", "#D9CBB0")
    o += "".join(kreis(x, y, r, ROT) for x, y, r in ((744, 134, 15), (766, 122, 18), (790, 132, 15))) + pfad("M698 206L652 220L700 234Z", GELB) + pfad("M652 220L700 220V234Z", GELB_D) + ell(712, 254, 11, 20, ROT) + ell(728, 252, 9, 17, ROT_D) + kreis(740, 196, 10, "#231A17") + kreis(737, 192, 3.5, "#FFF")
    ei = lambda x, y, f: ell(x+5, y+4, 33, 41, NACHT, 0, 'opacity=".16"') + halb(pfad(f"M{x} {y-44}C{x+20} {y-44} {x+33} {y-12} {x+33} {y+8}C{x+33} {y+28} {x+18} {y+38} {x} {y+38}C{x-18} {y+38} {x-33} {y+28} {x-33} {y+8}C{x-33} {y-12} {x-20} {y-44} {x} {y-44}Z", f), x+12, "#7A4A2E", .16) + ell(x-12, y-16, 6, 11, "#FFF", 24, 'opacity=".6"')
    K, K2, K3 = "#9FB0C8", "#8496B2", "#6B7D9B"
    def karton(x, y, voll, farben):
        c = ell(x+4, y+150, 296, 20, "#7A4A2E", 0, 'opacity=".28"') + rect(x-272, y-46, 544, 90, K2, 22) + rect(x-258, y-34, 516, 76, K3, 16) + rect(x-280, y+18, 560, 126, K2, 24)
        for r in range(2):
            Y = y+4+r*78
            for q in range(5):
                X = x-212+q*106; c += ell(X, Y+30, 44, 20, "#3B4A68")
                if r*5+q < voll: c += g(ei(0, 0, farben[(r*5+q) % len(farben)]), X, Y+8, .92)
            v = "".join(f"Q{x-212+q*106} {Y+30} {x-212+q*106+53} {Y+17}" for q in range(5)); u = Y+50 if r == 0 else y+150
            c += pfad(f"M{x-265} {Y+17}{v}L{x+280} {Y+28}V{u-20}Q{x+280} {u} {x+260} {u}H{x-260}Q{x-280} {u} {x-280} {u-20}V{Y+28}Z", "#B4C2D6" if r else K)
            c += "".join(linie(f"M{x-212+q*106} {Y+42}v{26 if r else 0}", K2, 5) for q in range(5) if r)
        return c
    bunt = [CREME, "#D99C6B", "#F7D9B8", "#C98658", "#BFE0D2"]
    o += karton(340, 150, 10, bunt) + karton(340, 354, 7, [bunt[q] for q in (3, 0, 4, 1, 2)])
    # Feder als Fund
    o += g(pfad("M0 0C10 -30 50 -44 92 -34C80 -4 40 14 0 0Z", "#FFFDF6") + linie("M-14 6C20 -4 50 -16 78 -28", "#D9CBB0", 4), 800, 470, 1, 12)
    return o + licht(300, -120, a=.26)

@bild("zahlzerlegung", (178, -66, 604, 614))
def zerlegungshaus():
    o = himmel("#7CCFC4", "#B5E6D2", "#EFF6D2") + schein(150, 90, 280, "#FFF8D0", 1) + kreis(140, 96, 44, "#FFD66B") + wolke(300, 60, .6) + wolke(800, 70, .9)
    o += huegel(420, "#A9D99A", 34, .6) + "".join(tanne(x, 440, s, "#7CC09A", "#66AD88") for x, s in ((22, .8), (300, .5), (668, .55), (942, .9)))
    def haus(x, y, b, st, dach, paare, wand, dachf, glas, ziffer, gr):
        """Zerlegungshaus: x = Mitte, y = Boden, b = Breite, st = Stockwerkhöhe, dach = (Höhe, Zahl)"""
        h = st*len(paare); l = x-b/2; w = rect(l, y-h, b, h, wand[0]) + rect(l+b*.86, y-h, b*.14, h, wand[1]) + rect(l, y-h, b, st*.1, wand[1])
        for i, (p, q) in enumerate(paare):
            Y = y-h+i*st
            if i: w += rect(l-b*.015, Y-st*.03, b*1.03, st*.07, wand[2])
            for k, n in enumerate((p, q)):
                fb = b*.375; X = l+b*(.075+k*.44); w += rect(X-st*.05, Y+st*.14, fb+st*.1, st*.76, "#FFFDF6", st*.08) + rect(X, Y+st*.19, fb, st*.66, glas[k][0], st*.05) + in_form(rect(X, Y+st*.19, fb, st*.66, "#000", st*.05), pfad(f"M{X+fb*.55:.0f} {Y:.0f}H{X+fb+60:.0f}V{Y+st:.0f}H{X+fb*.2:.0f}Z", glas[k][1])) + rect(X-st*.1, Y+st*.88, fb+st*.2, st*.07, wand[2], 3) + wort(str(n), X+fb/2, Y+st*.52+gr*.355, gr, ziffer)
        d, t = dach; T = y-h; u = b*.09
        w += pol([(l-u, T+4), (x, T-d), (l+b+u, T+4)], dachf[0]) + pol([(x, T-d), (l+b+u, T+4), (x+b*.24, T+4)], dachf[1]) + rect(l-u, T-4, b+2*u, 13, dachf[1], 6)
        return w
    # Nachbarhäuser für 5 und 6
    G = (("#FFE9B0", "#FFDF92"), ("#CFE4FF", "#B3D2FB"))
    for x, p, wd, df, t, d in ((158, ((4, 1), (3, 2)), ("#F9D68A", "#E9BE68", "#D9A548"), ("#3E9A8F", "#2C7F78"), "5", 96), (804, ((5, 1), (4, 2), (3, 3)), ("#F6B7A6", "#E59A88", "#CF7F6E"), ("#6A5BB0", "#544793"), "6", 92)):
        o += ell(x+10, 478, 122, 12, "#2F6B45", 0, 'opacity=".3"') + haus(x, 476, 190, 78, (d, t), p, wd, df, G, NACHT, 54) + kreis(x, 476-78*len(p)-d*.36, 27, "#FFFDF6") + wort(t, x, 476-78*len(p)-d*.36+15, 42, NACHT)
    o += rect(-200, 470, 1360, 500, "#6DB56E") + pfad("M-200 470H1160V482Q700 496 300 480T-200 488Z", "#8CCB82")
    # das große Haus: 7 = 6 + 1 = 5 + 2 = 4 + 3
    sch = rect(566, 44, 42, 90, "#C98A5A") + rect(592, 44, 16, 90, "#A96F43") + rect(560, 36, 54, 14, "#8A5030", 4) + "".join(kreis(x, y, r, "#FFFFFF", f'opacity="{a}"') for x, y, r, a in ((596, 14, 13, .8), (614, -8, 17, .65), (640, -32, 22, .45)))
    o += ell(496, 510, 206, 17, "#2F6B45", 0, 'opacity=".45"') + sch + haus(480, 508, 330, 113, (152, "7"), ((6, 1), (5, 2), (4, 3)), ("#FFF3DC", "#EBD8B4", "#D9BF92"), (ROT, ROT_D), (("#FFD66B", "#FFCB4D"), ("#8FC0FF", "#78AEF8")), NACHT, 86)
    o += kreis(484, 112, 49, "#8E2A1E", 'opacity=".4"') + kreis(480, 107, 49, "#FFFDF6") + wort("7", 480, 137, 84, ROT_D)
    # Katze auf dem Fenstersims, Büsche und Blumen
    ka = pfad("M-20 0C-24 -26 -12 -40 0 -40C14 -40 22 -22 20 0Z", "#E08A3C") + linie("M17 -3C32 0 34 16 28 28", "#E08A3C", 7) + pfad("M-19 -40L-21 -64L-9 -56H7L19 -64L17 -40C12 -30 -13 -30 -19 -40Z", "#F09A48") + kreis(-7, -46, 2.6, "#231A17") + kreis(7, -46, 2.6, "#231A17") + pol([(-3, -41), (3, -41), (0, -38)], ROT_H)
    o += busch(286, 520, .62) + busch(684, 520, .66) + g(ka, 336, 171, .8)
    return o + blume(60, 545, 60, .8, ROT, GELB, 7, 8) + blume(106, 550, 46, .7, "#FFFDF6", GELB, 9, -6) + blume(880, 546, 64, .8, GELB, ROT, 7, -8) + blume(752, 550, 44, .7, "#FFFDF6", GELB, 9, 6) + gras(30, 548, .8, "#3F8F52") + gras(920, 548, .9, "#3F8F52")

@bild("division", (92, -165, 776, 790))
def teilen():
    o = grund("#FFD9A0") + ell(480, 200, 520, 330, "#FFE8C2")
    o += "".join(linie(f"M{x} -300V330", "#FBCB86", 5) for x in range(-160, 1140, 80) if 400 < abs(x-480) < 470)
    # Wimpelkette
    o += linie("M-20 10Q480 130 980 10", BRAUN, 4) + "".join(pol([(x-24, y), (x+24, y+(480-x)*.02), (x+2, y+44)], f) for x, y, f in ((x, 10+60*(1-((x-480)/500)**2)-1, (ROT, BLAU, GELB, GRUEN)[i % 4]) for i, x in enumerate(range(60, 940, 84))))
    def hase(x, f, d, innen, blick, ohr=0, extra=""):
        h = "".join(g(ell(0, -62, 25, 74, q_f) + ell(0, -56, 12, 54, innen), q*34, -80, 1, q*10+w) for q, q_f, w in ((-1, f, 0), (1, d, ohr)))
        leib = pfad("M-86 190C-96 80 -60 40 0 40C60 40 96 80 86 190Z", f); h += leib + in_form(leib, pfad("M34 20C60 80 50 150 40 200H120V20Z", d) + ell(-6, 150, 44, 74, CREME))
        k = pfad("M-86 -8C-86 -66 -46 -92 0 -92C46 -92 86 -66 86 -8C86 40 50 66 0 66C-50 66 -86 40 -86 -8Z", f); h += k + in_form(k, pfad("M44 -100C70 -40 70 20 30 80H100V-100Z", d))
        h += ell(-17, 28, 24, 20, CREME) + ell(17, 28, 24, 20, CREME) + rect(-9, 40, 8, 17, "#FFF", 2) + rect(1, 40, 8, 17, "#F1E8D8", 2) + pfad("M-10 10H10Q8 20 0 22Q-8 20 -10 10Z", "#E46A6A") + "".join(ell(q*36+blick*3, -14, 10, 13, "#231A17") + kreis(q*36+blick*3-3, -19, 4, "#FFF") + ell(q*58, 20, 13, 8, "#F0806A", 0, 'opacity=".4"') for q in (-1, 1))
        return g(h + extra, x, 214, .88)
    schleife = pfad("M0 0L-30 -16V16ZM0 0L30 -16V16Z", ROT) + kreis(0, 0, 8, ROT_D)
    o += hase(206, "#C9A07A", "#A97F5B", "#F3B7A6", 1, 30) + hase(480, "#FFFDF6", "#E3D9C8", "#F7B8B0", 0, 0, g(schleife, 0, 72)) + hase(754, "#8C8FA3", "#6D7088", "#F3B7A6", -1, 0, "".join(f'<circle cx="{q*36-3}" cy="-14" r="24" fill="#fff" fill-opacity=".2" stroke="{ROT_D}" stroke-width="6"/>' for q in (-1, 1)) + linie("M-15 -16H9", ROT_D, 6))
    # Tisch
    o += rect(-200, 330, 1360, 600, "#5C8BE4") + rect(-200, 330, 1360, 14, "#83A9F0") + "".join(rect(x, 330, 34, 600, "#6E99EA") for x in range(-160, 1160, 80))
    def moehre(x, y, s=1, w=0):
        k = pfad("M-16 0C-14 -12 14 -12 16 0C14 40 6 76 0 92C-6 76 -14 40 -16 0Z", ORANGE); return g("".join(ell(q*9, -20, 7, 19, f, q*22) for q, f in ((-1, GRUEN), (1, GRUEN_D), (0, "#58B97F"))) + k + in_form(k, rect(4, -20, 30, 120, ORANGE_D)) + linie("M-9 22h8M-7 44h6", ORANGE_D, 3), x, y, s, w)
    for x in (206, 480, 754):
        o += ell(x+6, 412, 124, 52, NACHT, 0, 'opacity=".28"') + ell(x, 402, 122, 50, "#FFFDF6") + ell(x, 401, 96, 36, "#EDE6DA") + "".join(moehre(x-60+q*40+3, 362, .84, 6-q*4) for q in range(4))
    # die eine, die übrig bleibt
    return o + ell(486, 512, 108, 15, NACHT, 0, 'opacity=".28"') + moehre(436, 498, 1.25, -90) + licht(200, -160, a=.24)

@bild("zahlenraum-million", (172, -55, 616, 630))
def million():
    o = himmel("#141C48", "#3A3578", "#B0588A", "#F29A7C") + sterne(26, 170, 5) + schein(790, 96, 150, "#FFF0C8", .5) + kreis(790, 96, 42, "#FFF0CC") + in_form(kreis(790, 96, 42, "#000"), kreis(776, 110, 9, "#EFD9A8") + kreis(806, 84, 12, "#EFD9A8") + kreis(800, 116, 6, "#EFD9A8"))
    z = random.Random(7)
    def reihe(y, breite, hoehe, f, d, fenster, p, saat, w=(5, 7), sx=13, sy=15, luecke=()):
        z.seed(saat); x = -30; s = ""; l = {q: "" for q in fenster}
        while x < 990:
            b = z.randint(*breite); h = z.randint(*hoehe)
            for a, c, m in luecke:
                if x+b > a and x < c: h = min(h, m)
            t = y-h; s += rect(x, t, b, 700-t, f) + rect(x+b*.72, t, b*.28, 700-t, d)
            if z.random() < .4: s += rect(x+b*.3, t-14, b*.3, 15, f)
            if z.random() < .3: s += rect(x+b*.45, t-46, 4, 48, d) + kreis(x+b*.45+2, t-47, 3.5, ROT)
            yy = t+12
            while yy < y+20:
                xx = x+8
                while xx < x+b-w[0]-4:
                    if z.random() < p: q = z.choice(fenster); l[q] += f"M{int(xx)} {int(yy)}h{w[0]}v{w[1]}h-{w[0]}z"
                    xx += sx
                yy += sy
            x += b+z.choice((0, 0, 3))
        return s + "".join(pfad(q, c) for c, q in l.items() if q)
    o += reihe(400, (40, 74), (110, 250), "#6A4585", "#5C3B79", ("#FFD98F", "#FFC27A"), .5, 3, (4, 5), 11, 13)
    o += reihe(470, (56, 96), (120, 250), "#3B3370", "#302A60", ("#FFE3A0", "#FFC765", "#FFF3D0"), .55, 11, luecke=((190, 770, 120),))
    # Leuchttafel auf dem Dach
    o += schein(480, 236, 400, "#FFC765", .5) + rect(262, 340, 436, 260, "#2A2760") + rect(600, 340, 98, 260, "#221F50") + "".join(linie(f"M{x} 344L{x+26} 296M{x+52} 344L{x+26} 296", "#191740", 6) for x in (290, 410, 500, 612))
    o += rect(196, 168, 568, 136, "#100E30", 18) + rect(204, 174, 552, 122, "#1E1B4C", 14)
    o += "".join(kreis(x, y, 4, "#FFE9B0") for x in range(222, 750, 23) for y in (186, 284)) + wort("1 000 000", 482, 278, 112, "#FF9E3D") + wort("1 000 000", 480, 275, 112, "#FFF0C2")
    pf = ""
    for yy in range(362, 470, 17):
        for xx in range(278, 590, 15):
            if z.random() < .7: pf += f"M{xx} {yy}h7v9h-7z"
    o += pfad(pf, "#FFD77F") + reihe(560, (70, 120), (60, 150), "#1C1B48", "#15143A", ("#FFE3A0", "#FFC765", "#FFF3D0"), .6, 23, (7, 9), 16, 18, ((250, 710, 95),))
    # Straßenbahn als leuchtendes Band und eine Katze auf dem Dach
    o += rect(-200, 520, 1360, 400, "#0F0E2C") + "".join(rect(x, 494, 74, 34, ROT, 8) + "".join(rect(x+8+q*16, 500, 11, 13, "#FFF0C2", 2) for q in range(4)) for x in (520, 598)) + linie("M0 536H960", "#4B4590", 3)
    return o + g(pfad("M0 0C-4 -22 4 -34 16 -34L14 -46L22 -40L32 -40L38 -47L38 -32C40 -24 34 -20 32 -18L34 0Z", "#0B0A22") + linie("M2 -2C-16 0 -20 -14 -14 -24", "#0B0A22", 5), 656, 340)

@bild("symmetrie", (130, -150, 700, 715))
def spiegelbild():
    o = himmel("#143F58", "#1E6A70", "#4FA58A") + schein(480, 250, 430, "#FFF3B8", .5)
    halbe = "".join(tanne(x, 470, s, "#1C5F66", "#17535B") for x, s in ((40, 1.3), (130, .9), (220, .65))) + "".join(kreis(x, y, r, "#FFF3C0", f'opacity="{a}"') for x, y, r, a in ((90, 130, 5, .8), (170, 70, 4, .7), (300, 60, 5, .6), (60, 260, 4, .7), (250, 420, 4, .8)))
    o += spiegeln(halbe) + pfad("M-200 470Q480 400 1160 470V900H-200Z", "#17535B")
    # Lichtachse
    d, v = verlauf([(0, "#FFF6CC", .15), (.5, "#FFF6CC", .95), (1, "#FFF6CC", .15)]); o += schein(480, 260, 120, "#FFF6CC", .6) + d + rect(477, -300, 6, 1140, v)
    # linke Hälfte eines Tagpfauenauges, dann gespiegelt
    vf = pfad("M470 236C440 150 330 52 172 58C150 60 148 78 160 92C178 112 172 124 164 142C156 162 176 172 182 190C196 236 300 282 470 270Z", "#C8452F")
    hf = pfad("M470 262C380 250 262 262 226 300C206 322 216 340 206 356C200 372 220 380 228 396C244 436 300 452 352 440C410 426 456 350 472 300Z", "#C8452F")
    li = hf + in_form(hf, pfad("M470 262C380 250 262 262 226 300L330 300C400 296 440 290 472 300Z", "#8E2E24") + linie("M226 300C206 322 216 340 206 356C200 372 220 380 228 396C244 436 300 452 352 440C410 426 456 350 472 300", "#4A2A28", 34) + kreis(286, 354, 50, "#EBD9B4") + kreis(286, 354, 40, "#231C2C") + "".join(ell(a, b, c, e_, "#5B8FE8", w) for a, b, c, e_, w in ((274, 342, 15, 9, -30), (300, 362, 13, 8, -30), (276, 372, 8, 6, 0))) + linie("M462 290C420 320 380 370 340 410M462 280C410 296 370 320 344 344", "#8E2E24", 5))
    li += vf + in_form(vf, linie("M172 58C150 60 148 78 160 92C178 112 172 124 164 142C156 162 176 172 182 190", "#4A2A28", 40) + linie("M470 236C440 150 330 52 172 58", "#4A2A28", 26) + pfad("M330 80C352 104 350 128 332 146C310 140 296 112 300 74Z", "#2B2030") + pfad("M390 122C404 144 400 166 384 178C366 168 358 142 366 108Z", "#2B2030") + kreis(232, 118, 54, "#F4D58A") + kreis(232, 118, 42, "#A9362A") + kreis(226, 112, 24, "#231C2C") + ell(220, 104, 10, 6, "#8FB6F8", -30) + ell(236, 122, 9, 6, "#5B8FE8", -30) + "".join(kreis(a, b, 5, "#F4ECDD") for a, b in ((190, 150), (204, 168), (222, 182))) + linie("M462 256C400 236 330 220 270 176M462 248C410 206 350 180 310 150", "#A0331F", 5))
    o += g(spiegeln(vf.replace("#C8452F", "#0B2F3C") + hf.replace("#C8452F", "#0B2F3C")), 0, 16, 1, 0, 'opacity=".28"') + spiegeln(li)
    o += spiegeln(linie("M476 176C466 130 446 100 416 84", "#2B2030", 5) + kreis(414, 83, 7, "#2B2030")) + ell(480, 330, 14, 84, "#3A2630") + "".join(rect(467, y, 26, 5, "#5B3B40") for y in range(300, 400, 18)) + ell(480, 238, 20, 44, "#4A3038") + kreis(480, 186, 17, "#3A2630") + spiegeln(kreis(470, 182, 5, "#FFF3C0"))
    # Blumen beidseits, nur die Schnecke gibt es bloß einmal
    bl = blume(110, 560, 150, 1.1, "#F9BC3C", ROT, 8, 18) + blume(215, 570, 110, .9, "#FFFDF6", GELB, 9, -12) + blume(330, 580, 90, .8, ROT_H, GELB, 7, 10) + gras(60, 552, 1.3, "#0F4048") + gras(280, 556, 1.1, "#0F4048") + gras(420, 556, .9, "#0F4048")
    o += spiegeln(bl)
    return o + g(pfad("M-34 0C-30 -10 20 -8 30 -10C38 -14 36 -34 44 -36C56 -34 54 -4 40 0Z", "#F1D3A0") + linie("M46 -34L52 -48M42 -34L42 -48", "#F1D3A0", 3) + kreis(0, -22, 21, ORANGE) + linie("M0 -22m-4 0a5 5 0 1 1 8 4a11 11 0 1 1 -14 -12a15 15 0 0 1 20 6", ORANGE_D, 4), 566, 524)

AUGEN = {1: [(0, 0)], 2: [(-.5, -.5), (.5, .5)], 3: [(-.52, -.52), (0, 0), (.52, .52)], 4: [(-.5, -.5), (.5, .5), (-.5, .5), (.5, -.5)], 5: [(-.52, -.52), (.52, .52), (-.52, .52), (.52, -.52), (0, 0)], 6: [(-.5, -.56), (-.5, 0), (-.5, .56), (.5, -.56), (.5, 0), (.5, .56)]}
def spielwuerfel(x, y, r, w, f, augenf):
    """Spielwürfel im Raum, halbe Kante r, Drehung w; Gegenseiten ergeben 7. f = (hell, mittel, dunkel)"""
    A = ((1, (1, 0, 0), (0, 1, 0), (0, 0, 1)), (6, (-1, 0, 0), (0, 0, 1), (0, 1, 0)), (2, (0, 1, 0), (0, 0, 1), (1, 0, 0)), (5, (0, -1, 0), (1, 0, 0), (0, 0, 1)), (3, (0, 0, 1), (1, 0, 0), (0, 1, 0)), (4, (0, 0, -1), (0, 1, 0), (1, 0, 0)))
    sicht = []; o = ""
    for z_, n, u, v in A:
        N = dreh(n, *w)
        if N[2] > .04: sicht.append((N[0]*-.5+N[1]*.8+N[2]*.3, z_, n, u, v))
    sicht.sort(reverse=True)
    P = lambda n, u, v, a, b: (lambda q: (x+q[0]*r, y-q[1]*r))(dreh([n[i]+u[i]*a+v[i]*b for i in range(3)], *w))
    ecken = [P(n, u, v, a, b) for _, _, n, u, v in sicht for a, b in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
    for i, (_, z_, n, u, v) in enumerate(sicht):
        o += pol([P(n, u, v, a, b) for a, b in ((-.9, -.9), (.9, -.9), (.9, .9), (-.9, .9))], f[i], f'stroke="{f[i]}" stroke-width="{r_(r*.2)}" stroke-linejoin="round"')
    for i, (_, z_, n, u, v) in enumerate(sicht):
        t = .27 if z_ == 1 else .19
        for a, b in AUGEN[z_]: o += pol([P(n, u, v, a+t*cos(q*pi/8), b+t*sin(q*pi/8)) for q in range(16)], augenf[i])
    return o

@bild("zufall", (276, -30, 618, 630))
def zufall():
    G, GD = "#2F8F6B", "#236F56"
    o = grund(G) + ell(470, 230, 620, 420, "#3BA079") + ell(440, 190, 400, 270, "#4DB489")
    o += "".join(linie(f"M{x} {y}h{l}", GD, 3, 'opacity=".25"') for x, y, l in ((90, 80, 30), (820, 70, 22), (120, 330, 24), (700, 60, 26), (560, 480, 30), (880, 300, 26), (300, 40, 20)))
    # Bande des Spieltischs
    o += pfad("M-200 512Q480 462 1160 512V900H-200Z", "#8A5030") + pfad("M-200 512Q480 462 1160 512V528Q480 478 -200 528Z", HOLZ) + pfad("M-200 494Q480 444 1160 494V512Q480 462 -200 512Z", "#1B5C46", 'opacity=".5"')
    # Becher aus Leder, daraus fliegen die Würfel
    o += ell(150, 446, 170, 24, "#123B2C", 0, 'opacity=".35"')
    be = pfad("M0 -88L-206 -66C-236 -40 -236 40 -206 66L0 88Z", "#B5652F"); o += g(be + in_form(be, rect(-260, 14, 280, 90, "#8A4A20") + rect(-52, -100, 26, 200, GELB) + rect(-52, 14, 26, 90, GELB_D) + rect(-190, -44, 120, 12, "#D98A50", 6)) + ell(0, 0, 34, 88, HOLZ) + ell(4, 0, 26, 76, "#3A1F14"), 196, 318, 1, -28)
    o += "".join(linie(q, "#CFF3DF", b, f'opacity="{a}"') for q, b, a in (("M254 214C300 150 340 120 384 104", 10, .55), ("M286 268C310 240 330 226 350 216", 8, .45), ("M590 70C620 56 650 52 682 56", 8, .5), ("M622 104C640 98 654 96 670 98", 6, .35)))
    o += ell(500, 426, 150, 24, "#123B2C", -2, 'opacity=".38"') + ell(800, 412, 96, 16, "#123B2C", 2, 'opacity=".3"')
    o += spielwuerfel(482, 236, 118, (32, -34, 14), (ROT_H, ROT, ROT_D), ("#FFFDF6", "#FFFDF6", "#FBE3DA")) + spielwuerfel(786, 176, 84, (-40, 38, -20), ("#FFFDF6", "#F0E4CE", "#D9C9AC"), (NACHT, NACHT, NACHT_D))
    chip = lambda x, y, f, d: ell(x, y+9, 34, 15, d) + rect(x-34, y, 68, 9, d) + ell(x, y, 34, 15, f) + ell(x, y, 19, 8, "#FFFDF6", 0, 'opacity=".55"')
    o += "".join(ell(x+8, 452, 44, 14, "#123B2C", 0, 'opacity=".3"') + "".join(chip(x, 442-q*11, *((f, d) if q % 2 == 0 else (h, f))) for q in range(n)) for x, n, f, d, h in ((652, 3, BLAU, BLAU_D, BLAU_H), (890, 5, GELB, GELB_D, GELB_H)))
    return o

def spatz(x, y, s=1, flug=False, w=0):
    """Haussperling von der Seite, Blick nach rechts (s negativ: nach links), Füße bei (x, y)"""
    B1, B2, B3 = "#A9683F", "#7A4A2E", "#4A3528"; o = ""
    if flug:
        o += pfad("M-6 -50C-40 -100 -30 -150 -52 -170C0 -160 40 -110 34 -52Z", B2) + "".join(linie(f"M{-44+q*17} {-158+q*20}L{-10+q*10} {-86+q*10}", B3, 4) for q in range(3))
        o += pfad("M-46 -44L-104 -40L-98 -22L-40 -26Z", B3)
    else: o += linie("M-8 -14V0M10 -14V0", "#C98B5E", 5) + pfad("M-40 -42L-92 -6L-78 6L-30 -20Z", B3)
    k = pfad("M-52 -34C-50 -62 -20 -78 6 -84C10 -112 60 -112 62 -80C62 -66 56 -58 56 -48C54 -14 20 -4 -8 -6C-34 -8 -52 -18 -52 -34Z", "#E9DCC6"); o += k + in_form(k, ell(-10, 2, 70, 24, "#CDBDA2") + pfad("M-60 -20C-50 -70 -10 -84 8 -92L20 -74C0 -60 -20 -40 -60 -20Z", B1) + pfad("M2 -120H70V-88C50 -96 40 -92 26 -78L0 -70Z", "#8C94A0") + pfad("M14 -96C26 -94 28 -80 20 -64L0 -70Z", B1) + pfad("M46 -78C40 -60 34 -52 44 -40C58 -44 66 -60 64 -80Z", "#2E2730"))
    if flug: o += pfad("M14 -58C-10 -120 -70 -130 -104 -128C-90 -80 -50 -40 -4 -36Z", B1) + "".join(linie(f"M{-92+q*16} {-118+q*12}L{-40+q*12} {-72+q*8}", B2, 4) for q in range(3)) + linie("M-30 -84L-2 -56", "#F4E2C0", 5)
    else: o += pfad("M14 -60C-10 -72 -44 -50 -60 -22C-30 -10 6 -18 14 -60Z", B1) + linie("M-46 -28L-8 -44M-36 -22L2 -34", B2, 5) + linie("M-6 -56L10 -44", "#F4E2C0", 5)
    return g(o + kreis(42, -86, 5, "#1C171E") + kreis(40.5, -88, 1.8, "#FFF") + pfad("M58 -88L82 -79L58 -72Z", "#5B5560"), x, y, s, w)

@bild("einspluseins", (214, -6, 545, 560))
def spatzen():
    o = himmel("#FFC9A0", "#FFE0B0", "#FFF1CF") + schein(700, 400, 420, "#FFF6CF", .9) + kreis(700, 420, 120, "#FFDF8E")
    o += huegel(500, "#F7B98C", 30, 1) + "".join(tanne(x, 520, s, "#EFA27B", "#E5936C") for x, s in ((520, .6), (575, .8), (870, .9), (930, .7))) + huegel(545, "#EE9F78", 20, 3)
    A, A2 = "#7A4E35", BRAUN_D
    o += linie("M-30 392C140 372 320 380 560 334", A, 22) + linie("M-30 400C140 380 320 388 560 340", A2, 8) + linie("M-30 528C100 520 260 520 420 492", A, 18) + linie("M-30 535C100 527 260 527 420 498", A2, 7) + linie("M500 348C540 320 556 300 570 268", A, 10) + linie("M380 500C410 486 424 470 430 450", A, 9)
    for a in ((568, 270, 62, 18, -60), (562, 284, 60, 17, 8), (548, 304, 56, 16, -140), (430, 452, 56, 16, -70), (426, 462, 54, 15, 14), (60, 386, 60, 18, -130), (418, 494, 50, 14, -10), (560, 336, 54, 15, -6)): o += blatt(*a, "#8DB552", "#6F9A3E")
    # 5 oben und 3 unten sitzen schon, 5 kommen dazugeflogen
    for x, y, s in ((82, 380, .74), (188, 374, .74), (292, 372, .74), (394, 364, .74), (506, 344, -.74)): o += spatz(x, y, s)
    for x, y, s in ((112, 514, .74), (222, 513, .74), (356, 502, -.74)): o += spatz(x, y, s)
    for x, y, s, w in ((610, 210, -.78, 8), (768, 170, -.72, 12), (720, 330, -.8, 4), (890, 280, -.7, 10), (850, 440, -.66, -2)): o += spatz(x, y, s, True, w)
    return o + "".join(linie(q, "#FFFFFF", 4, 'opacity=".6"') for q in ("M700 204q20 -3 34 -10", "M806 326q18 -2 30 -8"))

@bild("zahlenraum-100", (200, -20, 560, 560))
def ballons():
    o = himmel("#7FAAF5", "#B9D3FD", "#E6F0FF") + schein(140, 60, 260, "#FFF6D0", .9) + kreis(120, 74, 44, "#FFD66B") + wolke(840, 110, 1.1) + wolke(110, 270, .9) + wolke(790, 330, .8, deck=.75) + wolke(260, 420, .6, deck=.7)
    o += huegel(505, "#A5D6A4", 26, 1) + "".join(rect(x, y, 26, 20, CREME) + rect(x+17, y, 9, 20, SAND) + pol([(x-5, y), (x+13, y-15), (x+31, y)], ROT) for x, y in ((708, 500), (752, 496), (800, 502))) + rect(772, 464, 14, 50, CREME) + pol([(768, 464), (779, 440), (790, 464)], ROT_D) + huegel(530, "#7CC08A", 20, 3) + "".join(busch(x, 540, .5, "#5FAE78", "#49976A") for x in (60, 180, 900))
    # Schnüre
    X = lambda c: 480+(c-4.5)*37
    o += pfad("".join(f"M{X(c):.0f} 388L{480+(c-4.5)*9:.0f} 446" for c in range(10)), "none", 'stroke="#22366B" stroke-width="2.500" opacity=".7"')
    bunt = ["#E9553D", "#F2743C", "#F7963A", "#F9BC3C", "#C3CC4B", "#6DBB6B", "#2FA58E", "#4C93DB", "#5470CF", "#7B55B5"]
    o += f'<g id="b">{ell(0, 0, 17.5, 19, "currentColor")}<path d="M5 -18A17.5 19 0 0 1 5 18Q14 0 5 -18Z" fill="#1B2440" opacity=".16"/>{ell(-6, -8, 3.5, 5.5, "#FFF", 30, "opacity=%s.6%s" % (chr(34), chr(34)))}<path d="M-4 22L0 17L4 22Z" fill="currentColor"/></g>'.replace('<g id="b">', '<defs><g id="b">') + "</defs>"
    for r in range(10): o += f'<g color="{bunt[r]}">' + "".join(f'<use href="#b" x="{X(c):.1f}" y="{30+r*37.5:.1f}"/>' for c in range(10)) + "</g>"
    # Korb mit zwei Kindern
    o += g(mensch(-26, 66, .3, 3, "schwarz", "locken", (GELB, GELB_D), ((-86, -100, -110, -170), (70, -30, 60, 20))) + mensch(28, 66, .3, 0, "rot", "zoepfe", (TUERKIS, TUERKIS_D), ((-70, -30, -60, 20), (86, -100, 104, -170))), 480, 424)
    ko = pfad("M424 462H536L524 526Q522 534 512 534H448Q438 534 436 526Z", HOLZ); o += linie("M439 446L428 464M521 446L532 464", BRAUN_D, 4) + ko + in_form(ko, rect(502, 440, 60, 120, HOLZ_D) + "".join(linie(f"M420 {y}H540", HOLZ_H, 3, 'stroke-dasharray="12 9" opacity=".8"') for y in (482, 497, 512))) + rect(418, 456, 124, 13, BRAUN, 6)
    return o + "".join(linie(f"M{x} {y}q9 -10 18 0q9 -10 18 0", "#3B5FB8", 4) for x, y in ((720, 210), (770, 236)))

@bild("rechnen-bis-100", (34, -130, 690, 704))
def kaenguru():
    o = himmel("#FF9E6B", "#FFC48A", "#FFE3B0") + schein(700, 150, 330, "#FFF3C8", .9) + kreis(700, 150, 66, "#FFF0C0")
    o += pfad("M-200 330L-60 300L60 250H230L300 300L420 318H1160V600H-200Z", "#E27A50") + pfad("M150 250H230L300 300L420 318H260Z", "#C9623F") + pfad("M560 330L640 288H820L900 330Z", "#E99066") + pfad("M740 288H820L900 330H780Z", "#D67850") + rect(-200, 322, 1360, 60, "#C8A35A") + pfad("M-200 322Q480 306 1160 326V350H-200Z", "#D9B566")
    # Eukalyptus
    o += linie("M900 352C896 300 906 260 892 200M898 280C920 250 930 240 944 210", "#E9DCC6", 13) + "".join(ell(x, y, a, b, f) for x, y, a, b, f in ((880, 176, 60, 34, "#6F9A5A"), (940, 190, 50, 30, "#5C8750"), (904, 146, 48, 28, "#86B06A")))
    o += rect(-200, 352, 1360, 600, "#2F9C9C") + rect(-200, 352, 1360, 12, "#7CD0C4") + "".join(linie(f"M{x} {y}h{l}", "#6CC8BE", 6, 'opacity=".7"') for x, y, l in ((30, 398, 70), (270, 392, 90), (520, 380, 60), (880, 396, 60), (300, 500, 120), (560, 512, 80), (20, 520, 90), (760, 520, 100), (440, 440, 60)))
    X = lambda n: 130+(n-36)*25.9; Y = 442
    def stein(x, r, zahl=""): return ell(x, Y+r*.52, r*1.16, r*.42, "#1F6A6E", 0, 'opacity=".6"') + (lambda k: k + in_form(k, ell(x+r*.5, Y+r*.6, r, r*.7, "#8F857C") + ell(x-r*.2, Y-r*.2, r*.95, r*.5, "#D8CFC2")))(pfad(f"M{x-r} {Y+4}C{x-r} {Y-r*.55} {x-r*.4} {Y-r*.6} {x} {Y-r*.6}C{x+r*.6} {Y-r*.6} {x+r} {Y-r*.4} {x+r} {Y+6}C{x+r} {Y+r*.6} {x+r*.5} {Y+r*.62} {x} {Y+r*.62}C{x-r*.6} {Y+r*.62} {x-r} {Y+r*.5} {x-r} {Y+4}Z", "#B5AA9E")) + (wort(zahl, x, Y+r*.36, r*1.02, NACHT) if zahl else "")
    # ein großer Sprung (+20), dann +4 und +3, die Abstände stimmen
    bogen = lambda a, b, h: linie(f"M{X(a):.0f} {Y-44}Q{(X(a)+X(b))/2:.0f} {Y-44-h*2} {X(b):.0f} {Y-34}", "#FFFDF6", 7, 'stroke-dasharray="2 17"')
    o += bogen(36, 56, 210) + bogen(56, 60, 62) + bogen(60, 63, 50) + stein(X(36), 74, "36") + stein(X(56), 36) + stein(X(60), 32) + stein(X(63), 58, "63")
    F, D, H_ = "#C27A48", "#9C5B33", "#EBC79C"
    k = pfad("M-52 6C-110 0 -150 40 -226 34C-236 34 -236 46 -226 48C-150 62 -110 50 -46 60Z", D)
    k += pfad("M-60 60C-90 74 -110 90 -116 104C-140 108 -176 128 -190 140C-186 150 -170 148 -150 142C-124 136 -104 128 -94 118C-80 100 -50 90 -20 84Z", "#8A4E2B")
    k += linie("M62 -52C84 -40 96 -28 108 -34", D, 15)
    le = pfad("M-70 20C-66 -30 -10 -60 30 -92C44 -110 56 -134 84 -144C104 -148 120 -138 134 -126C150 -118 166 -112 166 -102C164 -92 142 -92 122 -94C108 -92 98 -76 94 -56C86 -10 50 60 -4 74C-44 80 -72 60 -70 20Z", F)
    k += pfad("M80 -134C64 -160 60 -190 70 -206C86 -192 98 -166 98 -140Z", D) + le + in_form(le, pfad("M110 -90C96 -50 70 20 0 80H120V-90Z", H_) + pfad("M-70 40C-40 90 20 70 40 40L20 100H-80Z", D, 'opacity=".5"'))
    # Kleines im Beutel
    k += kreis(56, -8, 17, F) + ell(46, -28, 6, 14, D, -20) + ell(60, -30, 6, 14, F, 8) + ell(70, -4, 10, 8, H_) + kreis(60, -12, 3, "#231A17") + kreis(78, -6, 3, "#231A17") + pfad("M34 -4C50 14 70 12 82 -6C78 24 56 44 30 48Z", "#D9AE7E")
    k += pfad("M96 -138C88 -166 92 -194 106 -208C118 -190 122 -162 114 -136Z", F) + pfad("M102 -144C98 -166 100 -184 107 -194C112 -178 114 -160 110 -142Z", "#F3B7A6") + kreis(122, -124, 6, "#231A17") + kreis(120, -126, 2.2, "#FFF") + ell(164, -106, 7, 6, "#3A2620") + linie("M140 -98q10 4 18 0", D, 3)
    k += pfad("M-66 26C-60 -14 -10 -18 14 10C30 34 4 70 -20 84C-40 100 -60 116 -72 128C-96 140 -128 160 -146 168C-150 156 -132 142 -114 130C-104 118 -92 104 -84 90C-70 70 -70 50 -66 26Z", F) + pfad("M14 10C30 34 4 70 -20 84C-40 100 -60 116 -72 128L-84 112C-60 90 -10 60 14 10Z", D) + linie("M58 -60C76 -44 84 -26 98 -16", F, 16) + kreis(100, -14, 9, D)
    o += ell(330, 424, 96, 12, "#1F6A6E", 0, 'opacity=".45"') + g(k, 376, 226, .94, -8)
    return o + "".join(linie(q, "#FFF3D6", 6, 'opacity=".75"') for q in ("M92 196q34 -12 60 -14", "M70 236q30 -8 52 -8")) + "".join(linie(f"M{x} 560q{d} -40 {d*1.6} -{h}", "#5C8750", 7) for x, d, h in ((20, 6, 90), (36, -4, 110), (54, 12, 80), (920, -8, 100), (940, 6, 80)))

@bild("rechengesetze", (82, -185, 796, 810))
def wippe():
    o = himmel("#BFE3F5", "#E8F6E4") + schein(820, 70, 240, "#FFF6D0", 1) + kreis(820, 80, 46, "#FFD66B") + wolke(150, 90, .9) + wolke(600, 60, .6)
    o += huegel(380, "#BFE0A0", 34, 0) + "".join(laubbaum(x, y, s, "#8CC57F", "#6FAE6C", "#A9D79A") for x, y, s in ((60, 400, .9), (900, 396, 1.05), (600, 384, .5))) + huegel(440, "#93CC84", 22, 2) + rect(-200, 470, 1360, 500, "#7ABF74")
    o += ell(480, 494, 420, 34, "#E9CF9A") + ell(480, 490, 400, 26, "#F4E2C0")
    o += ell(490, 492, 90, 12, "#7A4A2E", 0, 'opacity=".3"') + pfad("M480 386L548 492H412Z", BLAU_D) + pfad("M480 386L548 492H480Z", NACHT) + kreis(480, 412, 13, GELB) + kreis(477, 409, 5, GELB_H)
    o += rect(100, 368, 760, 26, ROT, 13) + rect(100, 382, 760, 12, ROT_D, 6) + linie("M116 375H840", ROT_H, 4)
    q = 58
    def klotz(x, y, f, h, d): return rect(x, y, q-3, q-3, f, 8) + in_form(rect(x, y, q-3, q-3, "#000", 8), pfad(f"M{x+q} {y}V{y+q}H{x}Z", d) + rect(x+10, y+10, q-23, q-23, f, 5)) + linie(f"M{x+9} {y+7}H{x+q-14}", h, 5)
    for n, h_, mx, c in ((3, 4, 240, (GELB, GELB_H, GELB_D)), (4, 3, 720, (TUERKIS, "#6CC0BA", TUERKIS_D))):
        br = n*q+(n-1)*10
        for i in range(n): o += "".join(klotz(mx-br/2+i*(q+10), 368-(j+1)*q+2, *c) for j in range(h_))
    # Maus balanciert in der Mitte
    m = pfad("M-30 0C-34 -40 -14 -58 0 -58C16 -58 34 -40 30 0Z", "#9A9FB4") + pfad("M4 -58C20 -56 34 -38 30 0H8C22 -20 18 -44 4 -58Z", "#7C8199") + ell(-2, -16, 14, 18, CREME) + kreis(-20, -84, 15, "#9A9FB4") + kreis(20, -84, 15, "#7C8199") + kreis(-20, -84, 9, "#F3B7A6") + kreis(20, -84, 9, "#F3B7A6") + ell(0, -66, 25, 22, "#A9AEC2") + kreis(-9, -69, 3.5, "#231A17") + kreis(9, -69, 3.5, "#231A17") + kreis(0, -58, 4, "#E46A6A") + linie("M-24 -36L-52 -50M24 -36L52 -50", "#9A9FB4", 8) + linie("M28 -6C50 -4 46 -24 62 -20", "#F3B7A6", 5)
    return o + g(m, 480, 369) + blume(60, 545, 70, .8, "#FFFDF6", GELB, 9, 8) + blume(106, 550, 50, .7, ROT_H, GELB, 7, -6) + blume(900, 548, 74, .8, "#FFFDF6", GELB, 9, -8) + gras(30, 546, .8, "#4F9A5C") + gras(860, 548, .9, "#4F9A5C") + gras(940, 546, .8, "#4F9A5C")

def wuerfelblock(x, y, s, a, b, c, l, t, h, f, naht):
    """Block aus Einerwürfeln mit sichtbaren Rillen"""
    P = lambda *q: "{:.1f} {:.1f}".format(*iso(x, y, s, *q)); d = ""
    for i in range(1, l): d += f"M{P(a+i, b, c+h)}L{P(a+i, b+t, c+h)}L{P(a+i, b+t, c)}"
    for i in range(1, t): d += f"M{P(a, b+i, c+h)}L{P(a+l, b+i, c+h)}L{P(a+l, b+i, c)}"
    for i in range(1, h): d += f"M{P(a, b+t, c+i)}L{P(a+l, b+t, c+i)}L{P(a+l, b, c+i)}"
    return quader(x, y, s, a, b, c, l, t, h, f) + pfad(d, "none", f'stroke="{naht}" stroke-width="1.600"')

@bild("zahlenraum-1000", (180, -40, 580, 580))
def baustelle():
    o = himmel("#8FB6F8", "#CFE0FD", "#FFF0D0") + wolke(120, 110, .9) + wolke(850, 170, .7) + schein(200, 30, 300, "#FFF6D0", .6)
    o += "".join(rect(x, 400-h, b, h+40, f) + "".join(rect(x+10+q*20, 414-h+r*22, 9, 12, "#D6E4FD") for q in range(int(b/22)) for r in range(int(h/26))) for x, b, h, f in ((20, 90, 150, "#A9C4F3"), (116, 70, 100, "#9DBAEF"), (800, 100, 130, "#A9C4F3"), (904, 80, 190, "#9DBAEF")))
    o += rect(-200, 396, 1360, 600, "#E9C182") + pfad("M-200 396H1160V420Q700 440 480 424T-200 430Z", "#F4D59E") + koerner(["#D6A864", "#C6955A", "#F7E2B4"], 30, 0, 960, 440, 535, 6, (3, 8))
    # Kran
    M = "#F9BC3C"; o += linie("M806 420V-40M862 420V-40" + "".join(f"M806 {y}L862 {y-40}M862 {y}L806 {y-40}" for y in range(420, 0, -40)), M, 7) + linie("M862 420V-40", GELB_D, 7) + rect(778, 404, 112, 26, "#8C94A0", 4) + rect(778, 418, 112, 12, "#6F7784", 4)
    o += linie("M-60 26H960M-60 58H960" + "".join(f"M{x} 26L{x+32} 58L{x+64} 26" for x in range(-60, 940, 64)), M, 6) + linie("M-60 58H960", GELB_D, 6) + rect(792, 64, 84, 62, ROT, 8) + rect(846, 64, 30, 62, ROT_D, 8) + rect(800, 74, 40, 30, "#D6E8FF", 4) + rect(442, 50, 76, 20, "#4B5C7B", 6)
    s = 17.5; bx, by = 480, 330; f = ("#8FC0FF", BLAU, "#3B5FB8"); n = "#2F4A8C"
    o += pol([iso(bx+22, by+12, s, *q) for q in ((0, 0, 0), (10.4, 0, 0), (10.4, 10, 0), (0, 10, 0))], "#7A4A2E", 'opacity=".3"')
    o += wuerfelblock(bx, by, s, 0, 0, 0, 10, 10, 9, f, n)
    # die zehnte Hunderterplatte schwebt ein
    py = by-52; o += pol([iso(bx, by, s, *q) for q in ((.6, .6, 9), (10, .6, 9), (10, 10, 9), (.6, 10, 9))], NACHT, 'opacity=".28"') + wuerfelblock(bx, py, s, 0, 0, 9, 10, 10, 1, ("#FFB39F", ROT, ROT_D), "#A93224")
    e = [iso(bx, py, s, *q) for q in ((0, 0, 10), (10, 0, 10), (10, 10, 10), (0, 10, 10))]
    o += "".join(linie(f"M480 104L{x:.0f} {y:.0f}", NACHT, 4) for x, y in e) + linie("M480 66V96", NACHT, 6) + kreis(480, 100, 10, "#4B5C7B")
    # Zehnerstangen und Einer liegen bereit
    o += "".join(wuerfelblock(150+q*0, 420+q*0, s, 0, q*1.5, 0, 10, 1, 1, ("#FFE3A3", GELB, GELB_D), "#B87A12") for q in range(3))
    o += "".join(wuerfelblock(x, y, s, 0, 0, 0, 1, 1, 1, ("#8FD3AE", GRUEN, GRUEN_D), GRUEN_D) for x, y in ((720, 470), (764, 490), (712, 508), (812, 474)))
    huet = lambda x, y, k: g(rect(-34, -8, 68, 10, ORANGE_D, 4) + pfad("M-24 -8L-7 -70H7L24 -8Z", ORANGE) + pfad("M2 -70H7L24 -8H8Z", ORANGE_D) + pfad("M-18.500 -28L-13 -48H13L18.500 -28Z", "#FFFDF6"), x, y, k)
    return o + huet(900, 508, 1.1)

@bild("halbschriftlich", (230, -20, 560, 560))
def bergwege():
    o = himmel("#7C86D9", "#E6A6C4", "#FFD9B8") + schein(250, 230, 330, "#FFF0C8", .95) + kreis(250, 240, 52, "#FFF3CF")
    o += pfad("M-200 420L-40 260L60 330L190 230L330 360L440 300V600H-200Z", "#A98CC9") + pfad("M640 380L780 230L860 300L980 190L1160 340V600H600Z", "#A98CC9") + pfad("M780 230L860 300L900 380H820ZM980 190L1160 340V500Z", "#977ABB")
    # der Gipfel
    berg = pfad("M130 470C260 400 330 300 420 190L500 84L560 150L610 180C680 270 760 420 960 580H60Q90 500 130 470Z", "#6C63B8"); o += berg + in_form(berg, pfad("M500 84L560 150L610 180C680 270 760 420 960 580H560C600 460 520 340 550 260C560 210 500 180 500 84Z", "#544A9C") + pfad("M500 60L590 170L560 190L540 170L520 206L496 176L470 214L450 186L410 210Z", "#FFFDF6") + pfad("M500 60L590 170L560 190L540 170L520 206L510 180Z", "#DCD6F0"))
    o += wolke(180, 330, .8, deck=.6) + wolke(850, 260, .7, deck=.6)
    o += huegel(450, "#5FA98A", 30, 1.2) + "".join(tanne(x, y, s, "#2F7F6B", "#23665A") for x, y, s in ((60, 470, .8), (120, 486, 1), (200, 470, .7), (800, 470, .7), (858, 480, .95), (925, 486, 1.1))) + huegel(500, "#4B9679", 16, 2)
    # zwei Wege vom selben Start zum selben Gipfel
    W = "#FFE9C0"
    a = "M470 552C450 510 380 494 372 450C364 404 452 402 440 352C430 312 392 318 414 272C430 236 474 230 492 132"
    b = "M470 552C500 510 640 516 652 462C664 410 560 412 580 356C594 316 640 316 606 262C584 226 520 220 508 132"
    for d, f in ((b, "#FFC59A"), (a, W)): o += linie(d, "#3B2B63", 17, 'opacity=".22" transform="translate(4 6)"') + linie(d, f, 15)
    fahne = lambda x, y, s, f, d: g(linie("M0 0V-74", CREME, 6) + pfad("M2 -76C20 -86 34 -66 58 -74V-40C34 -32 20 -52 2 -42Z", f) + pfad("M34 -73C42 -71 50 -71 58 -74V-40C48 -36 40 -39 32 -42Z", d) + ell(2, 1, 13, 4, "#2B2050", 0, 'opacity=".3"'), x, y, s)
    o += fahne(500, 92, 1.05, ROT, ROT_D) + fahne(414, 274, .72, GELB, GELB_D) + fahne(442, 354, .82, GELB, GELB_D) + fahne(372, 450, .92, GELB, GELB_D) + fahne(606, 264, .72, TUERKIS, TUERKIS_D) + fahne(652, 462, .92, TUERKIS, TUERKIS_D)
    # Wegweiser an der Gabelung
    o += ell(520, 540, 40, 7, "#1D4B45", 0, 'opacity=".4"') + rect(512, 410, 13, 130, BRAUN) + rect(519, 410, 6, 130, BRAUN_D) + pfad("M528 420H450L432 436L450 452H528Z", GELB) + pfad("M432 436L450 452H528V444H441Z", GELB_D) + pfad("M508 462H590L608 478L590 494H508Z", TUERKIS) + pfad("M508 484H602L590 494H508Z", TUERKIS_D)
    # Murmeltier schaut zu
    m = pfad("M-24 0C-30 -40 -20 -62 -14 -74C-18 -92 18 -94 16 -74C24 -60 30 -40 26 0Z", "#A9683F") + pfad("M8 -86C18 -82 14 -74 16 -74C24 -60 30 -40 26 0H12C20 -30 14 -60 8 -86Z", "#7A4A2E") + ell(-3, -26, 13, 24, "#EBC79C") + kreis(-7, -76, 3, "#231A17") + kreis(6, -76, 3, "#231A17") + ell(-1, -68, 5, 4, "#3A2620") + kreis(-15, -86, 5, "#7A4A2E") + kreis(14, -86, 5, "#7A4A2E")
    return o + ell(300, 538, 60, 16, "#8C86A8") + ell(292, 532, 50, 12, "#B3AECB") + g(m, 296, 532, .95)

@bild("schriftliche-addition", (175, -45, 590, 590))
def plus_schriftlich():
    o = grund("#D9A066") + "".join(rect(-200, y, 1360, 6, "#C08848", 0, 'opacity=".6"') for y in (-60, 96, 262, 430)) + "".join(linie(f"M{x} {y}q80 -10 170 2", "#C98F50", 5, 'opacity=".6"') for x, y in ((20, 40), (700, 60), (60, 190), (780, 330), (30, 350), (640, 500), (90, 490)))
    # Heft aus Karopapier, ein Kästchen je Ziffer
    K = 74; X, Y = -296, -238; b, h = 592, 592
    blattform = rect(X, Y, b, h, "#FFFDF6", 8); s = rect(X+16, Y+20, b, h, "#5F3522", 10, 'opacity=".28"') + rect(X-14, Y+8, b, h, BLAU_D, 14) + rect(X+8, Y+8, b, h, "#EDE3CE", 8) + blattform
    s += in_form(blattform, pfad("".join(f"M{X+q*K/2:.0f} {Y}V{Y+h}" for q in range(1, 16)) + "".join(f"M{X} {Y+q*K/2:.0f}H{X+b}" for q in range(1, 16)), "none", 'stroke="#BCD0F5" stroke-width="2.500"') + rect(X+K*.75, Y, 4, h, ROT_H, 0, 'opacity=".7"'))
    z = lambda t, sp, ze, f=NACHT, gr=112: wort(t, X+K*(2.5+sp*1.5)+K*.25, Y+K*(1.3+ze*1.42), gr, f)
    for ze, zahl in enumerate(("457", "285")): s += "".join(z(c, i, ze) for i, c in enumerate(zahl))
    s += wort("+", X+K*1.62, Y+K*2.68, 92, NACHT) + wort("1", X+K*2.75, Y+K*3.42, 52, ROT) + wort("1", X+K*4.25, Y+K*3.42, 52, ROT)
    s += linie(f"M{X+K*1.2} {Y+K*3.6}H{X+K*6.7}", NACHT, 8) + "".join(wort(c, X+K*(2.75+i*1.5), Y+K*4.98, 112, ROT) for i, c in enumerate("742")) + linie(f"M{X+K*1.2} {Y+K*5.3}H{X+K*6.7}M{X+K*1.2} {Y+K*5.5}H{X+K*6.7}", ROT, 5)
    o += g(s, 462, 270, 1, -5)
    # Bleistift, Radiergummi, Saftglas von oben
    o += g(rect(6, 8, 300, 36, "#5F3522", 16, 'opacity=".3"'), 716, 398, 1, -52) + stift(706, 410, 330, -52)
    o += g(rect(6, 8, 104, 54, "#5F3522", 10, 'opacity=".3"') + rect(0, 0, 104, 54, "#FFFDF6", 10) + rect(0, 0, 40, 54, ROT_H, 10) + rect(28, 0, 48, 54, BLAU) + rect(28, 36, 48, 18, BLAU_D), 820, 420, 1, 18)
    o += kreis(94, 122, 74, "#5F3522", 'opacity=".28"') + kreis(84, 110, 72, "#DDEBFA") + kreis(84, 110, 60, "#F7963A") + in_form(kreis(84, 110, 60, "#000"), kreis(76, 102, 58, "#FBB04C") + ell(60, 80, 20, 9, "#FFE3A3", -35)) + linie("M100 126L170 30", ROT, 13) + linie("M100 126L170 30", ROT_H, 4)
    return o + koerner([ROT_H, "#F1C9BC"], 12, 770, 930, 490, 528, 3, (4, 7)) + koerner(["#F3C98B", "#8A5030"], 9, 30, 150, 400, 500, 8, (3, 6)) + licht(180, -120, a=.26)

@bild("schriftliche-subtraktion", (120, -40, 590, 590))
def minus_schriftlich():
    o = grund("#F6DDB0") + rect(-200, -300, 1360, 330, "#FAE8C6")
    o += rect(60, 40, 680, 430, "#7A4726", 14, 'opacity=".25"') + rect(46, 24, 680, 430, HOLZ, 14) + rect(46, 440, 680, 14, HOLZ_D, 7) + rect(66, 44, 640, 390, "#23604F", 6) + pfad("M66 44H460L300 434H66Z", "#2B6F5B")
    # Wischspuren und Kreidestaub
    o += in_form(rect(66, 44, 640, 390, "#000"), linie("M90 390C180 330 260 420 360 370S560 400 690 330", "#FFFFFF", 46, 'opacity=".06"') + linie("M560 80C600 100 640 90 700 110", "#FFFFFF", 60, 'opacity=".06"'))
    W = "#FFFDF6"; sp = 106; x0 = 306
    for r, zahl in enumerate(("732", "458")): o += "".join(wort(c, x0+i*sp, 152+r*112, 124, W) for i, c in enumerate(zahl))
    o += rect(178, 220, 58, 14, W, 7) + linie("M172 292H584", W, 9) + "".join(wort(c, x0+i*sp, 408, 124, "#FFD66B") for i, c in enumerate("274"))
    # Ablage mit Kreide und Schwamm
    o += rect(66, 454, 640, 22, HOLZ_D, 5) + rect(66, 454, 640, 8, "#B87842", 4) + rect(120, 430, 108, 30, "#F9BC3C", 9) + rect(120, 446, 108, 14, "#E29A1E", 7) + "".join(kreis(x, y, 3.5, "#E29A1E") for x, y in ((138, 438), (160, 440), (186, 437), (206, 441))) + rect(270, 446, 54, 12, W, 6) + rect(336, 447, 40, 11, "#FFD66B", 6) + rect(388, 446, 46, 12, "#F3A79A", 6)
    # Kind rechnet an der Tafel
    o += mensch(812, 420, 1.32, 2, "braun", "lang", (ROT, ROT_D), ((-128, -92, -162, -150), (72, -20, 62, 44)), "lacht", -1, (NACHT, NACHT_D), NACHT) + g(rect(-34, -7, 46, 13, W, 6), 594, 212, 1, 28)
    o += "".join(kreis(x, y, r, W, f'opacity="{a}"') for x, y, r, a in ((560, 236, 4, .7), (548, 262, 3, .6), (572, 268, 2.5, .6), (536, 290, 2.5, .4), (560, 304, 3, .35)))
    return o + licht(120, -140, a=.3, breit=260)

@bild("roemische-zahlen", (155, -60, 650, 650))
def rom():
    o = himmel("#F9A66C", "#FFCB8E", "#FFEBC2") + schein(230, 250, 330, "#FFF6D0", 1) + kreis(210, 270, 66, "#FFF1BE")
    o += huegel(400, "#EFB98A", 34, .5) + "".join(rect(x, y, b, 500-y, "#E9A979") + "".join(pfad(f"M{x+8+q*26} {y+58}v-20a9 9 0 0 1 18 0v20Z", "#F6C795") for q in range(int(b/26))) for x, y, b in ((-20, 330, 150), (828, 340, 160))) + rect(-200, 440, 1360, 500, "#D9B06C") + pfad("M-200 440H1160V456Q500 474 -200 452Z", "#E9C587")
    zyp = lambda x, y, s: g(rect(-6, -14, 12, 20, BRAUN_D) + halb(pfad("M0 -260C30 -190 40 -90 30 -40C24 -8 -24 -8 -30 -40C-40 -90 -30 -190 0 -260Z", "#4E8A5C"), 3, "#1C3B34", .3), x, y, s)
    o += zyp(70, 470, 1.1) + zyp(146, 480, .85) + zyp(890, 476, 1.15) + zyp(820, 480, .75)
    S, S2, S3 = "#FFF6E2", "#EBD8B4", "#CDB288"
    # Stufen, Säulen, Giebel mit XII
    o += ell(500, 516, 380, 20, "#7A4A2E", 0, 'opacity=".3"') + "".join(rect(480-w, y, 2*w, 24, S if q % 2 == 0 else "#F6E9CC") + rect(480-w, y+17, 2*w, 7, S3) for q, (w, y) in enumerate(((290, 438), (312, 462), (334, 486))))
    o += rect(222, 214, 516, 226, "#8E5A3C") + rect(222, 214, 516, 40, "#6E432B") + pfad("M416 440V330A64 64 0 0 1 544 330V440Z", "#4A2A22") + pfad("M426 440V332A54 54 0 0 1 534 332V440Z", "#FFC46B") + schein(480, 380, 110, "#FFE9AE", .8)
    for x in (256, 362, 598, 704):
        o += rect(x-24, 234, 48, 196, S) + rect(x+6, 234, 18, 196, S2) + "".join(rect(x-15+q*12, 244, 3.5, 178, S2 if q < 2 else S3) for q in range(4)) + rect(x-32, 214, 64, 20, S, 4) + rect(x+8, 214, 24, 20, S2, 4) + rect(x-32, 424, 64, 15, S, 4) + rect(x+8, 424, 24, 15, S2, 4)
    o += rect(200, 180, 560, 36, S) + rect(200, 206, 560, 10, S3) + "".join(rect(x, 186, 22, 16, S2) for x in range(214, 750, 42)) + pol([(180, 182), (480, 34), (780, 182)], S) + pol([(480, 34), (780, 182), (480, 182)], "#F3E4C4") + pol([(248, 168), (480, 54), (712, 168)], "#D9734F") + pol([(480, 54), (712, 168), (480, 168)], "#C55F40")
    o += wort("XII", 483, 164, 92, "#8E3B28") + wort("XII", 480, 161, 92, "#FFF6E2") + kreis(480, 26, 13, GELB) + kreis(184, 176, 10, GELB) + kreis(776, 176, 10, GELB_D)
    # Katze sonnt sich auf der Stufe
    ka = pfad("M-44 0C-50 -26 -20 -36 10 -32C30 -30 40 -14 40 0Z", "#E08A3C") + linie("M36 -6C62 -4 66 -24 58 -36", "#E08A3C", 9) + pfad("M-60 -18L-62 -46L-48 -38H-34L-22 -46L-22 -18C-26 -6 -56 -6 -60 -18Z", "#F09A48") + "".join(linie(f"M{x} -31v12", "#C46F28", 5) for x in (0, 12, 24)) + linie("M-53 -24q4 4 8 0M-39 -24q4 4 8 0", "#4A2A22", 3)
    return o + g(ka, 640, 487, .95) + "".join(linie(f"M{x} 545q-6 -26 {d} -44", "#8C9A4A", 6) for x, d in ((30, -12), (44, 4), (60, 14), (900, -10), (916, 6)))

@bild("schriftliche-multiplikation", (34, -125, 792, 810))
def malkreuz():
    o = grund("#D8CDBB") + koerner(["#CBBFA9", "#E4DBCB"], 60, -100, 1060, -90, 640, 12, (4, 10))
    # Maßeinheit: eine Fliese = 25; 24 × 13 Fliesen, geteilt in 20 + 4 und 10 + 3
    q = 25; x0, y0 = 160, 128; l = 14
    F = (("#5C8BE4", "#7AA3EF", "#4A78D2"), ("#F9BC3C", "#FFD067", "#E9A826"), ("#E9553D", "#F27460", "#D4452F"), ("#3FA36C", "#5CBB86", "#33905D"))
    o += rect(x0-10, y0-6, 24*q+l+34, 13*q+l+34, "#8F8470", 8, 'opacity=".5"') + rect(x0-14, y0-14, 24*q+l+28, 13*q+l+28, "#F3ECDE", 6)
    z = random.Random(4)
    for i, (sp, br, ze, ho) in enumerate(((0, 20, 0, 10), (20, 4, 0, 10), (0, 20, 10, 3), (20, 4, 10, 3))):
        X, Y = x0+sp*q+(l if sp else 0), y0+ze*q+(l if ze else 0); f, h, d = F[i]; o += rect(X, Y, br*q, ho*q, "#EDE4D3")
        for farbe, p in ((f, 1), (h, .16), (d, .16)):
            s = "".join(f"M{X+a*q+1.5:g} {Y+b*q+1.5:g}h22v22h-22z" for a in range(br) for b in range(ho) if p == 1 or z.random() < p); o += pfad(s, farbe)
    P = lambda x, y, t: wort(t, x, y, 78, NACHT)
    o += P(x0+10*q, 92, "20") + P(x0+22*q+l, 92, "4") + P(98, y0+5*q+28, "10") + P(112, y0+11.5*q+l+28, "3")
    # Eimer mit Mörtel, Kelle, Fliesenstapel
    o += g(kreis(872, 142, 78, "#7D735F", 'opacity=".45"') + kreis(862, 130, 76, ROT) + kreis(862, 130, 76, ROT_D, 'opacity=".25"') + kreis(860, 128, 64, "#A9A295") + in_form(kreis(860, 128, 64, "#000"), kreis(868, 136, 58, "#C9C2B4") + linie("M820 130C840 100 880 110 890 134S860 160 846 146", "#B5AD9D", 9)) + linie("M790 104C770 40 900 0 930 84", METALL_D, 7), 180, 12, .82)
    o += g(pfad("M6 8L-60 40L-90 -20L-34 -48Z", "#7D735F", 'opacity=".4"') + pfad("M0 0L-66 32L-96 -28L-40 -56Z", METALL) + pfad("M0 0L-66 32L-82 2Z", METALL_D) + linie("M-6 -16L24 -30L34 -14", "#8C94A0", 9) + rect(30, -24, 92, 28, HOLZ, 14) + rect(30, -10, 92, 14, HOLZ_D, 7), 908, 330, .95, 24)
    o += "".join(g(rect(5, 6, 52, 52, "#7D735F", 5, 'opacity=".4"') + rect(0, 0, 52, 52, f, 5) + pfad("M52 0V52H0Z", d, 'opacity=".5"'), x, y, 1, w) for x, y, w, f, d in ((22, 462, -8, BLAU, BLAU_D), (30, 452, 12, ROT, ROT_D), (104, 492, 24, GRUEN, GRUEN_D)))
    # Quietscheente
    en = ell(8, 12, 48, 38, "#7D735F", 0, 'opacity=".4"') + ell(0, 0, 46, 36, GELB) + pfad("M-40 -10C-56 -22 -60 -4 -44 8Z", GELB_D) + ell(-6, 4, 24, 17, GELB_D) + kreis(30, -10, 25, GELB_H) + kreis(28, -8, 24, "#FFCF5E") + pfad("M48 -18C64 -18 66 -4 50 -2Z", ORANGE) + kreis(38, -16, 3.5, "#231A17")
    return o + g(en, 872, 464, 1.05, -8) + licht(160, -200, a=.3)

@bild("schriftliche-division", (82, -110, 690, 704))
def foerderband():
    o = grund("#8E77C2") + ell(420, 220, 520, 340, "#9E88D0") + "".join(linie(q, "#7C64B2", 18) for q in ("M560 -40V60H760V150H980", "M700 -40V20H980")) + "".join(rect(x, y, 26, 34, "#6B549F", 5) for x, y in ((640, 43), (840, 133), (800, 3)))
    ball = lambda x, y, r, f, d: kreis(x, y, r, f) + in_form(kreis(x, y, r, "#000"), pfad(f"M{x+r*1.1} {y-r*.7}C{x+r*.7} {y+r*.4} {x} {y+r*.8} {x-r*.8} {y+r}H{x+r*1.1}Z", d)) + ell(x-r*.35, y-r*.4, r*.28, r*.16, "#FFF", -35, 'opacity=".7"')
    FA = ((ROT, ROT_D), (GELB, GELB_D), (TUERKIS, TUERKIS_D), (BLAU, BLAU_D))
    # Trichter voller Bälle
    z = random.Random(5); b = ""
    for r in range(4): b += "".join(ball(112+r*8+c*42+(r % 2)*18, 30+r*34, 23, *z.choice(FA)) for c in range(6-r))
    tr = pfad("M70 0H372L300 170H142Z", "#C9D9F7", 'opacity=".45"'); o += pfad("M70 0H372L300 170H142Z", "#6B549F", 'opacity=".5"') + in_form(pfad("M70 -40H372L300 170H142Z", "#000"), b) + tr + linie("M96 14L160 150", "#FFF", 8, 'opacity=".5"') + rect(56, -14, 332, 22, METALL, 8) + rect(56, 0, 332, 8, METALL_D, 4)
    # Maschine
    o += rect(120, 380, 34, 64, "#4B5C7B") + rect(298, 380, 34, 64, "#3B4A68") + rect(92, 168, 268, 220, ROT, 20) + rect(286, 168, 74, 220, ROT_D, 20) + rect(286, 168, 40, 220, ROT_D) + rect(92, 168, 268, 16, ROT_H, 8)
    o += rect(112, 200, 228, 92, NACHT_D, 14) + wort("72:6", 226, 270, 82, "#FFD66B") + kreis(136, 330, 16, GELB) + kreis(180, 330, 16, GRUEN_H) + kreis(224, 330, 16, "#FFFDF6") + rect(256, 312, 66, 36, "#A93224", 8) + "".join(rect(264+q*14, 318, 7, 24, "#8A2418", 3) for q in range(4))
    o += rect(346, 214, 104, 60, METALL, 10) + rect(346, 248, 104, 26, METALL_D, 8) + pfad("M396 262H460V318H404Z", "#C3CCD3") + pfad("M430 262H460V318H434Z", "#A5B0BA")
    # Band
    o += rect(-200, 438, 1360, 58, NACHT, 0) + rect(-200, 438, 1360, 12, "#4A5C9A") + "".join(kreis(x, 474, 17, "#8C94A0") + kreis(x-2, 472, 13, METALL_D) + kreis(x, 474, 5, NACHT) for x in range(-160, 1140, 64)) + rect(-200, 496, 1360, 500, "#5A4490") + rect(-200, 496, 1360, 12, "#4B3780")
    def kiste(x, voll):
        k = rect(x+10, 330, 172, 108, "#6B4326", 6)
        for i in range(voll): k += ball(x+44+(i % 3)*52, 402-(i//3)*47, 24, *FA[(i+x//200) % 4])
        return ell(x+100, 440, 104, 8, NACHT_D, 0, 'opacity=".5"') + k + rect(x, 420, 192, 18, HOLZ, 5) + rect(x+140, 420, 52, 18, HOLZ_D, 5) + rect(x, 322, 18, 116, HOLZ, 4) + rect(x+174, 322, 18, 116, HOLZ_D, 4) + rect(x+12, 424, 150, 4, HOLZ_H, 2)
    o += kiste(352, 5) + ball(502, 340, 24, ROT, ROT_D) + kiste(566, 6) + kiste(780, 6)
    return o + licht(520, -120, a=.2)

@bild("teilbarkeit", (118, -95, 724, 740))
def schokolade():
    o = grund("#F7B7B0") + ell(420, 260, 520, 360, "#FBCBC2") + "".join(kreis(x, y, 9, "#FFDDD5") for x in range(-60, 1040, 90) for y in range(-60, 600, 90))
    # Silberpapier und Banderole
    o += pfad("M150 74L300 50L430 66L560 44L700 60L838 46L856 180L842 300L860 420L836 498L690 482L560 502L420 486L280 504L136 488L150 360L134 220Z", "#8E3B3B", 'opacity=".22" transform="translate(12 16)"') + pfad("M150 74L300 50L430 66L560 44L700 60L838 46L856 180L842 300L860 420L836 498L690 482L560 502L420 486L280 504L136 488L150 360L134 220Z", "#E3E8EE")
    o += "".join(pol(p, f) for p, f in (([(150, 74), (300, 50), (250, 150)], "#F7FAFC"), ([(300, 50), (430, 66), (250, 150)], "#CBD3DB"), ([(560, 44), (700, 60), (610, 130)], "#F7FAFC"), ([(838, 46), (856, 180), (760, 130)], "#C3CCD3"), ([(842, 300), (860, 420), (780, 380)], "#F7FAFC"), ([(836, 498), (690, 482), (780, 420)], "#CBD3DB"), ([(280, 504), (136, 488), (220, 430)], "#F7FAFC"), ([(136, 488), (150, 360), (220, 430)], "#C3CCD3"), ([(134, 220), (150, 74), (210, 180)], "#CBD3DB"), ([(420, 486), (560, 502), (490, 440)], "#F7FAFC")))
    # 24 Stücke in drei gleichen Teilen zu je 8
    C, H_, D, N = "#7B4326", "#9A5B38", "#5A2E19", "#4A2413"; s = 84
    def teil(x, y, w):
        r = pfad(f"M0 6Q0 0 6 0H{2*s-6}Q{2*s} 0 {2*s} 6L{2*s-5} {s*.6}L{2*s+4} {s}L{2*s-4} {s*1.7}L{2*s+5} {s*2.3}L{2*s-3} {s*3}L{2*s+3} {s*3.6}L{2*s} {4*s-6}Q{2*s} {4*s} {2*s-6} {4*s}H6Q0 {4*s} 0 {4*s-6}L5 {s*3.5}L-4 {s*3}L4 {s*2.2}L-5 {s*1.6}L3 {s}L-3 {s*.5}Z", N)
        t = r.replace("<path", '<path opacity=".35" transform="translate(12 14)"') + r
        for a in range(2):
            for b in range(4):
                X, Y = a*s, b*s; t += rect(X+5, Y+5, s-10, s-10, D, 9) + pfad(f"M{X+5} {Y+79}V{Y+14}Q{X+5} {Y+5} {X+14} {Y+5}H{X+79}L{X+66} {Y+18}H{X+18}V{Y+66}Z", H_) + rect(X+17, Y+17, s-34, s-34, C, 5) + linie(f"M{X+24} {Y+27}H{X+44}", "#B87750", 5, 'opacity=".8"')
        return g(t, x, y, 1, w)
    o += teil(176, 118, -4) + teil(396, 100, 1) + teil(610, 98, 5)
    o += koerner([C, D], 16, 350, 640, 446, 486, 9, (3, 8)) + koerner([C, D], 7, 372, 392, 130, 420, 2, (3, 5)) + koerner([C, D], 7, 578, 598, 110, 400, 4, (3, 5))
    # Ameise schleppt einen Krümel davon
    A = "#3A1B12"; am = "".join(linie(q, A, 3.5) for q in ("M-8 0L-18 14M2 0L0 16M10 0L20 14M30 -8L42 -20M32 -8L46 -12")) + ell(-22, -4, 14, 9, A) + ell(2, -4, 10, 7, A) + kreis(22, -8, 9, A) + pfad("M-22 -22L-8 -46L18 -44L22 -24Z", C) + pfad("M18 -44L22 -24L2 -23Z", D) + linie("M26 -14L20 -24M34 -14L24 -26", A, 3)
    return o + g(am, 902, 462, 1.35, -6) + licht(200, -140, a=.28)

@bild("sachaufgaben", (306, -96, 640, 640))
def marktstand():
    o = himmel("#A9CBFA", "#D8E8FF", "#FFF3DC") + wolke(80, 60, .7)
    for x, b, h, f, d in ((-30, 150, 330, "#F6C795", "#E9AF76"), (126, 110, 270, "#F3A79A", "#E08E80"), (770, 120, 300, "#BFDDBB", "#A3C99F"), (896, 130, 350, "#F9D68A", "#EBC06A")): o += rect(x, 440-h, b, h+30, f) + rect(x+b*.7, 440-h, b*.3, h+30, d) + pol([(x-8, 440-h), (x+b/2, 380-h), (x+b+8, 440-h)], ROT_D if b > 125 else "#8A5030") + "".join(rect(x+16+q*44, 470-h+r*70, 26, 38, "#FFF6E2", 3) + rect(x+20+q*44, 474-h+r*70, 18, 30, "#8FB6F8") for q in range(int(b/50)) for r in range(3))
    o += rect(-200, 440, 1360, 600, "#D9C7A8") + "".join(ell(x, y, 38, 9, "#CBB690") for x, y in ((60, 470), (150, 500), (880, 480), (820, 520), (50, 530), (930, 528)))
    # Stand mit Markise
    o += rect(206, 120, 14, 330, HOLZ_D) + rect(716, 120, 14, 330, BRAUN)
    o += mensch(410, 352, .9, 1, "grau", "kurz", (TUERKIS, TUERKIS_D), ((-92, -34, -96, 34), (96, -44, 128, -92)), "lacht", 1, None, NACHT, kind=False)
    for q in range(8):
        x = 180+q*72.5; f, d = ((ROT, ROT_D), (CREME, SAND))[q % 2]; o += pfad(f"M{x+10*(4-q)*.8:.0f} 26H{x+72.5+10*(3-q)*.8:.0f}L{x+72.5} 118V140A36.25 30 0 0 1 {x} 140V118Z", f) + pfad(f"M{x} 118H{x+72.5}V140A36.25 30 0 0 1 {x} 140Z", d)
    o += rect(200, 20, 540, 14, ROT_D, 6)
    # Kisten mit Obst, Preise auf Schildern
    o += rect(186, 330, 560, 150, HOLZ) + rect(186, 330, 560, 12, HOLZ_H) + "".join(rect(x, 342, 5, 138, HOLZ_D) for x in range(278, 740, 93)) + rect(186, 466, 560, 14, HOLZ_D) + ell(470, 484, 300, 13, "#7A4A2E", 0, 'opacity=".25"')
    obst = lambda x, y, f, d: kreis(x, y, 21, f) + in_form(kreis(x, y, 21, "#000"), ell(x+14, y+10, 18, 22, d)) + ell(x-7, y-8, 5, 3, "#FFF", -30, 'opacity=".6"')
    for x, f, d, p in ((206, ROT, ROT_D, "2 €"), (386, ORANGE, ORANGE_D, "3 €"), (566, "#A9CB5A", "#86A93E", "1 €")):
        o += "".join(obst(x+28+q*36, 292, f, d) for q in range(4)) + "".join(obst(x+12+q*35, 314, f, d) + linie(f"M{x+12+q*35} 296q2 -8 6 -10", BRAUN_D, 3) for q in range(5))
        o += pfad(f"M{x-10} 324H{x+170}L{x+160} 384H{x}Z", "#D99B5C") + pfad(f"M{x+110} 324H{x+170}L{x+160} 384H{x+110}Z", HOLZ_D) + rect(x-12, 322, 184, 10, HOLZ_H, 3) + rect(x+34, 336, 94, 62, "#1D5B4B", 8) + rect(x+34, 336, 94, 62, HOLZ_H, 8, 'fill-opacity="0" stroke="#F1C88F" stroke-width="5"') + wort(p, x+81, 384, 50, "#FFFDF6")
    # Kind überlegt
    o += g(kreis(0, 0, 56, "#FFFDF6") + kreis(46, 22, 32, "#FFFDF6") + kreis(-44, 20, 34, "#FFFDF6") + kreis(4, 32, 36, "#FFFDF6") + kreis(36, 80, 10, "#FFFDF6") + kreis(48, 104, 6, "#FFFDF6") + wort("?", 0, 46, 122, ROT), 742, 136)
    o += mensch(826, 466, 1.16, 4, "schwarz", "zoepfe", ("#8A6BC0", LILA), ((-86, -10, -44, -72), (78, -30, 74, 40)), "ruhig", -1)
    ko = pfad("M-66 0H66L52 78H-52Z", HOLZ_H); o += g(linie("M-50 2C-50 -70 50 -70 50 2", HOLZ_D, 9) + "".join(obst(a, -8, f, d) for a, f, d in ((-34, ROT, ROT_D), (4, ROT, ROT_D), (40, ORANGE, ORANGE_D))) + ko + in_form(ko, "".join(linie(f"M-70 {y}H70", "#D9A562", 5, 'stroke-dasharray="14 10"') for y in (18, 36, 54)) + rect(24, -4, 60, 90, "#A5672F", 0, 'opacity=".35"')) + rect(-72, -6, 144, 14, HOLZ, 7), 904, 474, .95)
    return o

@bild("orientierung-raum", (172, -32, 575, 575))
def baumhaus():
    o = himmel("#A3D3F5", "#D9F0F3", "#F3F7D6") + schein(120, 70, 240, "#FFF6D0", 1) + kreis(110, 80, 46, "#FFD66B") + wolke(280, 60, .7) + wolke(880, 130, .8)
    o += huegel(420, "#C1DF9B", 30, .5) + "".join(tanne(x, 440, s, "#8CC57F", "#76B26C") for x, s in ((40, .7), (890, .8), (940, .6))) + huegel(465, "#8FC872", 20, 2)
    R, RD = "#8A5A3A", "#6B4128"
    kr = ((330, 120, 100), (460, 60, 120), (610, 90, 115), (700, 170, 80), (270, 200, 78), (560, 170, 120), (420, 180, 110)); form = "".join(kreis(a, b, c, "#000") for a, b, c in kr)
    o += form.replace("#000", GRUEN) + in_form(form, ell(640, 220, 230, 150, GRUEN_D) + ell(330, 90, 90, 46, "#63BD86", -28) + ell(480, 20, 80, 40, "#63BD86", -10))
    st = pfad("M420 500C446 440 446 380 440 300C432 260 400 230 360 210L376 192C420 210 452 230 470 262L480 160H508L512 262C536 226 580 206 620 196L630 216C580 236 552 262 546 300C540 380 546 440 580 500Z", R); o += st + in_form(st, pfad("M512 100C516 300 500 420 530 510H700V100Z", RD)) + linie("M464 340q4 50 -4 96M486 400q2 40 -4 70", RD, 5)
    # Haus auf der Plattform
    o += rect(356, 300, 300, 18, HOLZ_H, 4) + rect(356, 310, 300, 10, HOLZ_D, 4) + linie("M400 318L446 372M612 318L556 372", HOLZ_D, 12)
    o += rect(396, 176, 216, 124, HOLZ) + "".join(rect(396, y, 216, 4, HOLZ_D) for y in (200, 226, 252, 278)) + rect(556, 176, 56, 124, HOLZ_D) + pol([(372, 184), (504, 96), (636, 184)], ROT) + pol([(504, 96), (636, 184), (504, 184)], ROT_D) + rect(420, 206, 70, 62, CREME, 5) + rect(427, 213, 56, 48, NACHT, 3)
    o += pfad("M516 300V230A26 26 0 0 1 568 230V300Z", BRAUN_D)
    o += in_form(rect(427, 213, 56, 48, "#000"), schein(455, 240, 50, "#FFD98A", .9) + g(mensch(0, 0, .3, 0, "blond", "kurz", (BLAU, BLAU_D)), 455, 290)) + rect(420, 262, 70, 8, HOLZ_H, 3)
    # Katze oben, Hund unten, Schaukel links, Leiter rechts
    ka = pfad("M-24 0C-28 -30 -14 -46 0 -46C16 -46 26 -26 24 0Z", NACHT) + linie("M20 -4C44 -6 42 -32 54 -38", NACHT, 8) + pfad("M-22 -48L-24 -78L-10 -68H8L22 -78L20 -48C14 -36 -16 -36 -22 -48Z", NACHT) + ell(-9, -56, 4, 5, GELB) + ell(8, -56, 4, 5, GELB) + linie("M-34 -48L-18 -50M34 -48L18 -50", "#7F92C9", 2)
    o += g(ka, 504, 104, 1.05)
    o += linie("M300 130V360M372 130V360", "#EAD7B0", 5) + rect(286, 356, 100, 14, ROT, 6) + mensch(336, 330, .66, 3, "schwarz", "locken", (GELB, GELB_D), ((-68, -50, -52, -100), (68, -50, 54, -100)), "lacht", 0, None) + pfad("M306 352H366L392 404H372L340 374L322 412H302Z", BLAU) + pfad("M340 356H366L392 404H372L340 374Z", BLAU_D) + ell(312, 416, 15, 8, NACHT) + ell(388, 408, 15, 8, NACHT)
    o += linie("M634 306L668 500M688 306L722 500", HOLZ, 11) + "".join(linie(f"M{637+q*8.7:.0f} {332+q*46}H{690+q*8.7:.0f}", HOLZ_H, 9) for q in range(4))
    hu = pfad("M-52 0L-46 -56C-40 -76 30 -72 44 -56L50 0H32L26 -30H-22L-30 0Z", "#D9A066") + pfad("M26 -30L32 0H50L44 -56C36 -66 20 -68 10 -70Z", "#B87842") + linie("M46 -56C62 -66 66 -82 60 -94", "#D9A066", 10) + pfad("M-88 -92C-88 -120 -34 -124 -30 -92C-28 -66 -44 -54 -62 -54C-80 -54 -88 -70 -88 -92Z", "#E9B87E") + pfad("M-38 -112C-20 -112 -16 -80 -28 -66C-40 -72 -44 -96 -38 -112Z", BRAUN) + pfad("M-82 -108C-100 -108 -102 -80 -92 -70C-82 -76 -78 -96 -82 -108Z", "#A5672F") + kreis(-72, -88, 4.5, "#231A17") + kreis(-50, -88, 4.5, "#231A17") + ell(-62, -74, 7, 5, "#231A17") + pfad("M-68 -66H-56L-60 -54Q-64 -52 -66 -56Z", ROT_H) + rect(-66, -58, 34, 9, ROT, 4)
    o += ell(470, 512, 150, 14, "#3F7A3A", 0, 'opacity=".35"') + g(hu, 484, 512, .95)
    return o + blume(130, 540, 70, .85, ROT, GELB, 7, 8) + blume(190, 548, 54, .75, "#FFFDF6", GELB, 9, -8) + blume(830, 544, 74, .85, GELB, ROT, 7, -8) + gras(90, 546, .9, "#5FA050") + gras(790, 546, .9, "#5FA050") + gras(900, 548, 1, "#5FA050")

@bild("ebene-figuren", (180, -30, 560, 560))
def segelboot():
    papier = lambda form, dx=5, dy=7: form.replace("<path", f'<path transform="translate({dx} {dy})" opacity=".22"', 1).replace("<rect", f'<rect transform="translate({dx} {dy})" opacity=".22"', 1).replace("<circle", f'<circle transform="translate({dx} {dy})" opacity=".22"', 1)
    def P(form):
        i = form.index('fill="'); return papier(form[:i] + 'fill="#1B2440"' + form[i+14:]) + form
    o = grund("#CFE4FF") + P(rect(-200, 60, 1360, 700, "#BBD6FB")) + P(kreis(190, 130, 66, "#FFC94F")) + kreis(190, 130, 46, "#FFD878")
    for x, y, s in ((760, 90, 1), (322, 62, .62)): o += "".join(P(kreis(x+a*s, y+b*s, c*s, "#FFFDF6")) for a, b, c in ((-44, 6, 28), (44, 8, 26), (0, -8, 40)))
    # Leuchtturm und Häuser am Ufer
    o += P(rect(690, 370, 480, 80, "#8FD3AE")) + P(pol([(836, 370), (850, 200), (904, 200), (918, 370)], "#FFFDF6")) + pol([(840, 324), (845, 270), (909, 270), (914, 324)], ROT) + pol([(849, 224), (851, 200), (903, 200), (905, 224)], ROT) + P(rect(848, 162, 58, 38, GELB)) + P(pol([(838, 162), (877, 116), (916, 162)], NACHT))
    o += P(rect(728, 318, 52, 52, ORANGE)) + P(pol([(718, 318), (754, 278), (790, 318)], ROT_D)) + rect(744, 338, 20, 32, CREME)
    zacken = lambda y, x0, f, b=60, h=22: pol([(x0-b, y+400)] + [q for i in range(24) for q in ((x0+i*b-b, y+h), (x0+i*b-b/2, y))] + [(x0+24*b, y+400)], f)
    o += P(zacken(372, -40, BLAU_H)) + P(zacken(408, -70, "#7AA3EF"))
    # Boot: Vierecke, Dreiecke, Kreise
    o += P(rect(452, 76, 14, 300, HOLZ_D)) + P(pol([(440, 96), (440, 346), (270, 346)], "#FFFDF6")) + pol([(440, 220), (440, 270), (322, 270)], ROT) + P(pol([(480, 126), (480, 346), (632, 346)], ROT)) + P(pol([(466, 40), (466, 80), (530, 60)], GELB))
    o += P(rect(510, 312, 74, 74, GELB)) + P(kreis(547, 348, 19, "#FFFDF6")) + kreis(547, 348, 12, "#7AA3EF")
    o += P(pol([(236, 376), (684, 376), (614, 470), (306, 470)], NACHT)) + rect(270, 392, 380, 12, GELB) + "".join(kreis(x, 430, 14, "#FFFDF6") + kreis(x, 430, 8, BLAU) for x in (370, 440, 510, 580))
    o += P(zacken(444, -40, BLAU, 72, 28)) + P(zacken(488, -80, BLAU_D, 72, 28))
    # Fische aus Raute und Dreieck
    fisch = lambda x, y, s, f, h: P(pol([(x-28*s, y), (x-62*s, y-24*s), (x-62*s, y+24*s)], h)) + P(pol([(x-42*s, y), (x, y-30*s), (x+42*s, y), (x, y+30*s)], f)) + kreis(x+16*s, y-4*s, 5*s, "#FFFDF6") + kreis(x+17*s, y-4*s, 2.5*s, NACHT)
    return o + fisch(200, 508, 1, ORANGE, ORANGE_D) + fisch(300, 526, .6, GELB, GELB_D) + fisch(790, 512, .9, TUERKIS, "#6CC0BA")

@bild("koerper", (190, -20, 570, 570))
def schloss():
    o = himmel("#5B4A92", "#8A5EA6", "#C77DA8") + ell(480, 280, 560, 380, "#9C6BB0", 0, 'opacity=".45"')
    # Fenster mit Abendhimmel
    o += rect(40, 40, 190, 220, "#4A3A7C", 8) + in_form(rect(52, 52, 166, 196, "#000", 4), himmel("#3B4A9C", "#F08A6C", "#FFC98A") + kreis(110, 210, 36, "#FFE3A3") + pfad("M40 230L90 196L150 226L230 190V260H40Z", "#4A3A7C") + kreis(180, 80, 3, "#FFF") + kreis(90, 76, 2.5, "#FFF")) + rect(130, 52, 9, 196, "#4A3A7C") + rect(52, 146, 166, 9, "#4A3A7C")
    o += rect(-200, 424, 1360, 600, "#6B4A86") + rect(-200, 424, 1360, 12, "#7E5A9A") + ell(480, 486, 430, 60, "#E9705A") + ell(480, 484, 392, 50, "#F3907A") + ell(480, 484, 352, 41, "#E9705A")
    o += ell(520, 470, 290, 26, "#2B1B45", 0, 'opacity=".32"')
    def kasten(x, y, b, h, t, f):   # vorn unten links (x, y); f = (vorn, oben, Seite)
        u, v = t*.55, -t*.36; return pol([(x+b, y), (x+b+u, y+v), (x+b+u, y-h+v), (x+b, y-h)], f[2]) + pol([(x, y-h), (x+u, y-h+v), (x+b+u, y-h+v), (x+b, y-h)], f[1]) + rect(x, y-h, b, h, f[0])
    def walze(x, y, r, h, f): k = pfad(f"M{x-r} {y-h}V{y}A{r} {r*.3} 0 0 0 {x+r} {y}V{y-h}Z", f[0]); return k + in_form(k, rect(x+r*.3, y-h-20, r, h+80, f[2]) + rect(x-r*.75, y-h, r*.22, h+40, f[1], 0, 'opacity=".6"')) + ell(x, y-h, r, r*.3, f[1])
    def kegel(x, y, r, h, f): k = pfad(f"M{x} {y-h}L{x+r} {y}A{r} {r*.3} 0 0 1 {x-r} {y}Z", f[0]); return k + in_form(k, pfad(f"M{x} {y-h}L{x+r*.28} {y+r}H{x+r*2}V{y-h}Z", f[2]) + pfad(f"M{x} {y-h}L{x-r*.6} {y+r}H{x-r*.38}Z", f[1], 'opacity=".7"'))
    kugel = lambda x, y, r, f: kreis(x, y, r, f[2]) + in_form(kreis(x, y, r, "#000"), kreis(x-r*.28, y-r*.28, r, f[0]) + ell(x-r*.4, y-r*.45, r*.26, r*.16, "#FFF", -35, 'opacity=".7"'))
    Ro, Ge, Bl, Gr, Cr, Tu, Or = (ROT, ROT_H, ROT_D), (GELB, GELB_H, GELB_D), (BLAU, BLAU_H, BLAU_D), (GRUEN, GRUEN_H, GRUEN_D), (CREME, "#FFFDF6", "#E3CDA0"), (TUERKIS, "#6CC0BA", TUERKIS_D), (ORANGE, "#FFB36B", ORANGE_D)
    # hinten: Mittelturm aus Quader, Würfel und Pyramide
    o += kasten(424, 440, 112, 214, 60, Bl)
    o += kasten(424, 226, 112, 96, 60, Ge)
    o += pol([(416, 134), (482, 26), (546, 134)], ROT) + pol([(482, 26), (546, 134), (582, 108)], ROT_D)
    # Seitentürme aus Zylindern und Kegeln
    for x, z, k in ((316, Cr, Tu), (668, Cr, Tu)): o += walze(x, 452, 54, 210, z) + kegel(x, 242, 70, 122, k)
    # vorn: Mauer mit Tor (Quader), Kugeln darauf
    o += kasten(366, 476, 64, 104, 44, Or) + kasten(536, 476, 64, 104, 44, Or) + kasten(352, 372, 262, 40, 44, Gr)
    o += "".join(kugel(x, 306, 24, f) for x, f in ((392, Ro), (590, Ro)))
    o += "".join(rect(x-10, y, 20, 32, "#3B2B63", 10) for x, y in ((316, 300), (668, 300))) + rect(468, 256, 24, 40, "#3B2B63", 12)
    # was noch übrig ist: Würfel, Kugel, Kegel
    o += ell(196, 500, 70, 9, "#2B1B45", 0, 'opacity=".3"') + kasten(140, 502, 70, 70, 70, Ro) + kegel(174, 418, 26, 58, Ge) + ell(806, 502, 50, 8, "#2B1B45", 0, 'opacity=".3"') + kugel(800, 470, 36, Bl) + ell(890, 520, 46, 8, "#2B1B45", 0, 'opacity=".3"') + kasten(850, 520, 46, 46, 46, Gr)
    # Ritter Maus im Tor
    m = pfad("M-22 0C-26 -34 -12 -46 0 -46C12 -46 26 -34 22 0Z", "#A9AEC2") + kreis(-14, -66, 11, "#A9AEC2") + kreis(14, -66, 11, "#8C91A8") + kreis(-14, -66, 6, "#F3B7A6") + kreis(14, -66, 6, "#F3B7A6") + ell(0, -52, 19, 17, "#C0C4D6") + kreis(-7, -54, 2.8, "#231A17") + kreis(7, -54, 2.8, "#231A17") + kreis(0, -45, 3, "#E46A6A") + pol([(-12, -66), (-14, -82), (-6, -74), (0, -86), (6, -74), (14, -82), (12, -66)], GELB)
    return o + g(m, 484, 474, .95) + licht(150, 0, "#FFD9A8", .3, 180)

@bild("wuerfelgebaeude", (110, -120, 790, 800))
def wuerfelbau():
    o = grund("#FFDF9A") + ell(360, 230, 480, 330, "#FFEBBE") + rect(-200, 330, 1360, 700, "#F2B95A") + rect(-200, 330, 1360, 12, "#FFCF80")
    s = 70; x, y = 320, 266; plan = [[3, 2, 1], [2, 1, 0], [1, 0, 0]]
    o += pol([iso(x+26, y+16, s, *q) for q in ((0, 0, 0), (3, 0, 0), (3, 1, 0), (2, 1, 0), (2, 2, 0), (1, 2, 0), (1, 3, 0), (0, 3, 0))], "#8A5030", 'opacity=".3"')
    F = ((BLAU_H, BLAU, BLAU_D), (GELB_H, "#FFC94F", GELB_D), (ROT_H, ROT, ROT_D))
    for a in range(3):
        for b in range(3):
            for c in range(plan[b][a]):
                f = F[c]; k = quader(x, y, s, a, b, c, 1, 1, 1, f, misch(f[2], NACHT, .15)); P = iso(x, y, s, a+.12, b+1, c+.88); Q = iso(x, y, s, a+.6, b+1, c+.88)
                o += k + linie(f"M{P[0]:.0f} {P[1]:.0f}L{Q[0]:.0f} {Q[1]:.0f}", "#FFF", 4, 'opacity=".45"')
    # Bauplan
    K = 92; p = rect(12, 14, 330, 352, "#8A5030", 10, 'opacity=".28"') + rect(0, 0, 330, 352, "#FFFDF6", 10) + pfad("M330 300V342Q330 352 320 352H278Z", SAND)
    for b in range(3):
        for a in range(3):
            n = plan[b][a]; X, Y = 27+a*K, 32+b*K; p += rect(X+3, Y+3, K-6, K-6, {0: "#F1EADB", 1: "#CFE0FD", 2: "#FFE9B5", 3: "#FBC9BC"}[n], 8) + (wort(str(n), X+K/2, Y+72, 74, NACHT) if n else "")
    o += g(p, 560, 70, 1, 5) + g(rect(8, 10, 230, 34, "#8A5030", 16, 'opacity=".28"'), 640, 478, 1, -8) + stift(628, 500, 250, -8, ROT, ROT_D)
    # Frosch hat den höchsten Platz
    X, Y = iso(x, y, s, .5, .5, 3)
    fr = ell(0, -2, 38, 8, "#A93224", 0, 'opacity=".4"') + ell(-24, -10, 18, 11, GRUEN_D, -20) + ell(24, -10, 18, 11, GRUEN_D, 20) + ell(0, -20, 28, 22, GRUEN) + ell(2, -12, 18, 13, "#CDEBB0") + kreis(-15, -42, 11, GRUEN) + kreis(15, -42, 11, GRUEN) + ell(0, -34, 26, 15, GRUEN) + kreis(-15, -43, 6.5, "#FFF") + kreis(15, -43, 6.5, "#FFF") + kreis(-13, -43, 3.5, "#231A17") + kreis(17, -43, 3.5, "#231A17") + linie("M-13 -30Q0 -22 13 -30", "#1D5B4B", 3) + ell(-14, -2, 9, 4, GRUEN) + ell(14, -2, 9, 4, GRUEN)
    return o + g(fr, X, Y+4, 1.05) + licht(160, -160, a=.28)

@bild("koerpernetze", (96, -50, 600, 612))
def wuerfelnetz():
    o = grund("#2C8C8C") + ell(400, 240, 560, 360, "#379C99") + pfad("".join(f"M{x} -300V840" for x in range(-160, 1160, 60)) + "".join(f"M-200 {y}H1160" for y in range(-280, 840, 60)), "none", 'stroke="#55B3AC" stroke-width="2" opacity=".45"')
    s = 124; x, y = 392, 278; t = 33*pi/180; C, Z = cos(t), sin(t); C2, Z2 = cos(2*t), sin(2*t)
    fl = {  # Fläche: Ecken im Raum, Farbe
        "hinten": ([(0, 0, 0), (1, 0, 0), (1, -C, Z), (0, -C, Z)], "#6E9BF0"), "deckel": ([(0, -C, Z), (1, -C, Z), (1, -C-C2, Z+Z2), (0, -C-C2, Z+Z2)], "#F27460"), "links": ([(0, 0, 0), (0, 1, 0), (-C, 1, Z), (-C, 0, Z)], "#FFD067"),
        "boden": ([(0, 0, 0), (1, 0, 0), (1, 1, 0), (0, 1, 0)], ROT_D), "rechts": ([(1, 0, 0), (1, 1, 0), (1+C, 1, Z), (1+C, 0, Z)], GELB_D), "vorn": ([(0, 1, 0), (1, 1, 0), (1, 1+C, Z), (0, 1+C, Z)], BLAU)}
    for e, _ in fl.values(): o += pol([iso(x+20, y+14, s, a, b, 0) for a, b, c in e], "#144F55", 'opacity=".38"')
    for n in ("deckel", "hinten", "links", "boden", "rechts", "vorn"):
        e, f = fl[n]; P = [iso(x, y, s, *q) for q in e]; o += pol(P, f, f'stroke="{misch(f, "#FFFFFF", .35)}" stroke-width="4" stroke-linejoin="round"')
    for e in (((0, 0, 0), (1, 0, 0)), ((0, 0, 0), (0, 1, 0)), ((1, 0, 0), (1, 1, 0)), ((0, 1, 0), (1, 1, 0)), ((0, -C, Z), (1, -C, Z))):
        (a, b), (c, d) = (iso(x, y, s, *q) for q in e); o += linie(f"M{a:.0f} {b:.0f}L{c:.0f} {d:.0f}", "#FFFDF6", 5, 'stroke-dasharray="11 12"')
    # Pfeile: hier klappt es hoch
    for ex, ey, d in ((640, 250, "M0 60C22 40 26 10 8 -22"), (150, 250, "M0 60C-22 40 -26 10 -8 -22")): o += g(linie(d, "#FFFDF6", 9) + (pol([(-14, -14), (0, -46), (28, -22)], "#FFFDF6") if ex > 400 else pol([(14, -14), (0, -46), (-28, -22)], "#FFFDF6")), ex, ey)
    # der fertige Würfel und die Schere
    q = 92; o += pol([iso(806+14, 132+10, q, *e) for e in ((0, 0, 0), (1.15, 0, 0), (1.15, 1, 0), (0, 1, 0))], "#144F55", 'opacity=".38"') + quader(806, 132, q, 0, 0, 0, 1, 1, 1, (ROT, BLAU, GELB_D), "#FFFDF6")
    sch = "".join(f'<ellipse cx="{a}" cy="{b}" rx="26" ry="34" fill="none" stroke="{f}" stroke-width="13" transform="rotate({w} {a} {b})"/>' for a, b, f, w in ((-40, 112, ROT, 22), (40, 112, ROT_D, -22)))
    sch += pfad("M-24 84L22 -96C32 -84 32 -66 26 -48L-10 88Z", METALL) + pfad("M24 84L-22 -96C-32 -84 -32 -66 -26 -48L10 88Z", METALL_D) + kreis(0, 14, 7, "#6F7784")
    o += g(sch.replace(METALL_D, "#144F55").replace(METALL, "#144F55").replace(ROT_D, "#144F55").replace(ROT, "#144F55").replace("#6F7784", "#144F55"), 828, 398, 1, -40, 'opacity=".35"') + g(sch, 816, 386, 1, -40)
    o += koerner([ROT_H, GELB, BLAU_H], 9, 660, 760, 430, 520, 3, (4, 9))
    return o + licht(120, -160, a=.22)

@bild("geodreieck-zirkel", (120, -50, 610, 610))
def zirkel():
    o = grund("#8A5030") + "".join(rect(-200, y, 1360, 5, "#74401F") for y in (30, 300, 470))
    o += g(rect(14, 16, 800, 640, "#3A1F10", 10, 'opacity=".4"') + rect(0, 0, 800, 640, "#2B4690", 10) + pfad("".join(f"M{q} 0V640" for q in range(40, 800, 40)) + "".join(f"M0 {q}H800" for q in range(40, 640, 40)), "none", 'stroke="#4A67B8" stroke-width="2"') + pfad("".join(f"M{q} 0V640" for q in range(200, 800, 200)) + "".join(f"M0 {q}H800" for q in range(200, 640, 200)), "none", 'stroke="#6585D6" stroke-width="3"'), 64, 20, 1, -3)
    cx, cy, r = 372, 312, 186; W = "#FFFDF6"; a = -24*pi/180; px, py = cx+r*cos(a), cy+r*sin(a)
    o += schein(cx, cy, 290, "#8FB6F8", .5) + linie(f"M{cx-r-40} {cy}H{cx+r+30}M{cx} {cy-r-30}V{cy+r+30}", "#8FB6F8", 3, 'stroke-dasharray="14 10"')
    e = 14*pi/180; o += linie(f"M{px:.1f} {py:.1f}A{r} {r} 0 1 0 {cx+r*cos(e):.1f} {cy+r*sin(e):.1f}", W, 8)
    # Sechsstern aus Zirkelschlägen: der Radius passt sechsmal
    o += pfad("".join(f"M{cx+r*cos(q*pi/3):.1f} {cy+r*sin(q*pi/3):.1f}A{r} {r} 0 0 0 {cx+r*cos(q*pi/3+2*pi/3):.1f} {cy+r*sin(q*pi/3+2*pi/3):.1f}" for q in range(1, 5)), "none", 'stroke="#FFD66B" stroke-width="5" stroke-linecap="round"')
    # Zirkel
    hx, hy = 520, 34; o += linie(f"M{hx+24} {hy+40}L{cx+16} {cy+10}M{hx+24} {hy+40}L{px+16:.0f} {py+10:.0f}", "#14224F", 16, 'opacity=".4"')
    def schenkel(x, y, f, d, mine):
        l = math.hypot(x-hx, y-hy); w = math.degrees(math.atan2(y-hy, x-hx)); return g(rect(0, -11, l-62, 22, f, 6) + rect(0, 2, l-62, 9, d, 5) + rect(l-84, -14, 40, 28, "#4B5C7B", 5) + (pfad(f"M{l-46} -9H{l-26}L{l} 0L{l-26} 9H{l-46}Z", HOLZ_H) + pfad(f"M{l-10} -4L{l} 0L{l-10} 4Z", NACHT_D) if mine else pfad(f"M{l-46} -5L{l} 0L{l-46} 5Z", W)), hx, hy, 1, w)
    o += schenkel(px, py, METALL, "#A5B0BA", True) + schenkel(cx, cy, METALL, "#A5B0BA", False) + rect(hx-9, hy-62, 18, 50, "#4B5C7B", 6) + kreis(hx, hy, 27, GELB) + pfad(f"M{hx+10} {hy-25}A27 27 0 0 1 {hx-14} {hy+23}Q{hx+16} {hy+10} {hx+10} {hy-25}Z", GELB_D) + kreis(hx, hy, 9, NACHT) + kreis(cx, cy, 5, ROT)
    # Geodreieck: Grundseite 16 cm, Null in der Mitte, Winkelbogen
    c = 27; T = f"M{-8*c} 0H{8*c}L0 {-8*c}Z"; gd = pfad(T, "#14224F", 'opacity=".35" transform="translate(12 14)"') + pfad(T, "#D9F2EC", 'opacity=".62"') + pfad(T, "none", 'stroke="#FFFFFF" stroke-width="5" stroke-linejoin="round"')
    gd += pfad("".join(f"M{q*c/2:g} -2V{-20 if q % 2 == 0 else -12}" for q in range(-14, 15)), "none", 'stroke="#17325F" stroke-width="3"') + linie(f"M0 0V{-8*c+14}", "#17325F", 3)
    gd += linie(f"M{-4.6*c} -30A{4.6*c-6:g} {4.6*c-6:g} 0 0 1 {4.6*c} -30", "#C63E2C", 3) + pfad("".join(f"M{cos(q*pi/18)*4.05*c:.1f} {-sin(q*pi/18)*4.05*c:.1f}L{cos(q*pi/18)*4.5*c:.1f} {-sin(q*pi/18)*4.5*c:.1f}" for q in range(2, 17)), "none", 'stroke="#C63E2C" stroke-width="3"') + "".join(linie(f"M{-q} {-k}H{q}", "#17325F", 2, 'opacity=".55"') for q, k in ((62, 34), (62, 48), (62, 62)))
    return o + g(gd, 742, 420, 1.06, -45) + licht(160, -180, a=.2)

@bild("umfang-flaeche", (170, -40, 610, 610))
def garten():
    G1, G2 = "#8FD07A", "#7CC268"
    o = grund("#CDE8A6") + "".join(ell(x, y, a, b, "#BFDF94") for x, y, a, b in ((120, 90, 120, 50), (860, 460, 150, 60), (820, 60, 120, 40), (90, 470, 110, 50)))
    x0, y0, k = 214, 104, 84
    o += rect(x0-30, y0-26, 6*k+60, 4*k+56, "#E9CF9A", 6) + rect(x0, y0, 6*k, 4*k, ERDE) + koerner([ERDE_H, ERDE_D], 26, x0+3*k, x0+6*k-8, y0+2*k+8, y0+4*k-8, 5, (3, 8))
    fehlt = {(5, 3), (4, 3), (5, 2)}
    for b in range(4):
        for a in range(6):
            if (a, b) in fehlt: continue
            X, Y = x0+a*k, y0+b*k; f = G1 if (a+b) % 2 else G2; o += rect(X+1, Y+4, k-2, k-2, "#4F8A3F", 4) + rect(X+1, Y+1, k-2, k-5, f, 4) + "".join(linie(f"M{X+p} {Y+q}l3 -9l3 9", misch(f, "#24745A", .35), 2.5) for p, q in ((16+7*(a % 2), 30), (52, 24+6*(b % 2)), (32, 64)))
    # Maulwurf in der offenen Erde
    mx, my = x0+5.5*k, y0+3.55*k; o += ell(mx, my+8, 40, 17, ERDE_D) + ell(mx, my+4, 34, 13, "#4A2A1C") + pfad(f"M{mx-20} {my+6}C{mx-24} {my-36} {mx+24} {my-36} {mx+20} {my+6}Z", "#3E3A4A") + ell(mx, my-10, 7, 5, ROT_H) + kreis(mx-8, my-19, 2.5, "#FFF") + kreis(mx+8, my-19, 2.5, "#FFF") + ell(mx-22, my+4, 9, 6, ROT_H, 20) + ell(mx+22, my+4, 9, 6, ROT_H, -20)
    # Gänseblümchen
    o += "".join("".join(ell(x+cos(q*pi/3)*6, y+sin(q*pi/3)*6, 4.5, 3.5, "#FFFDF6", q*60) for q in range(6)) + kreis(x, y, 4, GELB) for x, y in ((268, 160), (420, 330), (560, 180), (640, 250), (330, 400)))
    # Zaun ringsum
    latte = lambda x, y, f="#FFFDF6", d="#E3D9C8": pfad(f"M{x-9} {y}V{y-46}L{x} {y-58}L{x+9} {y-46}V{y}Z", f) + pfad(f"M{x+2} {y}V{y-55}L{x+9} {y-46}V{y}Z", d)
    zaun = lambda y: rect(x0-34, y+6, 6*k+76, 8, "#5F7F3A", 4, 'opacity=".35"') + "".join(rect(x0-30, y-q, 6*k+60, 8, "#E3D9C8", 3) for q in (40, 20)) + "".join(latte(x, y+4) for x in range(x0-30, x0+6*k+40, 27))
    o += zaun(y0-22)
    for sx in (x0-30, x0+6*k+30): o += rect(sx-3, y0-60, 7, 4*k+70, "#E3D9C8", 3) + "".join(rect(sx+3, y0+q-2, 18, 8, "#5F7F3A", 4, 'opacity=".3"') + latte(sx, y0+q, "#FFFDF6", "#E3D9C8") for q in range(24, 4*k+20, 42))
    o += zaun(y0+4*k+34)
    # Stapel Rasenplatten und Schubkarre
    st = lambda x, y, n: ell(x+46, y+4, 70, 14, "#5F7F3A", 0, 'opacity=".35"') + "".join(rect(x, y-(q+1)*22, 92, 16, ERDE, 3) + rect(x, y-(q+1)*22-6, 92, 11, G1 if q % 2 else G2, 4) for q in range(n))
    o += st(812, 330, 3) + g(linie("M96 -30L140 -52", HOLZ_D, 9) + pfad("M0 -60H110L88 -14H24Z", ROT) + pfad("M70 -60H110L88 -14H62Z", ROT_D) + linie("M60 -14L78 8", "#4B5C7B", 7) + kreis(18, 0, 19, NACHT) + kreis(18, 0, 8, METALL_D) + ell(56, -62, 48, 14, ERDE_H), 812, 480, .95)
    for x, y, r in ((70, 210, 62), (110, 330, 46), (64, 420, 40)): o += kreis(x+10, y+12, r, "#5F7F3A", 'opacity=".3"') + kreis(x, y, r, GRUEN) + in_form(kreis(x, y, r, "#000"), kreis(x+r*.55, y+r*.55, r, GRUEN_D) + ell(x-r*.35, y-r*.4, r*.3, r*.18, "#63BD86", -35))
    return o + "".join(kreis(x, y, 6, ROT) for x, y in ((50, 190), (84, 222), (66, 166), (98, 186), (40, 230)))

@bild("vergroessern-parkette", (190, -50, 620, 630))
def parkett():
    o = grund("#F4E2C0") + rect(-200, -300, 1360, 1140, "#EBD5AB")
    k = 148
    # rechte Kante = linke Kante, obere Kante = untere Kante, darum passt jeder Fisch lückenlos an den nächsten
    def fischform(x, y, s=1):
        K = k*s; p = lambda a, b: f"{x+a*K:.1f} {y+b*K:.1f}"; oben = [(.12, .06), (.26, .03), (.40, -.02), (.46, -.20), (.70, -.18), (.74, -.02), (.86, .02), (.94, .02), (1, 0)]
        d = f"M{p(0, 0)}C{p(*oben[0])} {p(*oben[1])} {p(*oben[2])}C{p(.42, -.14)} {p(.52, -.2)} {p(.66, -.18)}C{p(.62, -.08)} {p(.78, .06)} {p(1, 0)}"
        d += f"C{p(1.02, .16)} {p(1.30, .30)} {p(1.32, .5)}C{p(1.30, .70)} {p(1.02, .84)} {p(1, 1)}"
        d += f"C{p(.78, 1.06)} {p(.62, .92)} {p(.66, .82)}C{p(.52, .8)} {p(.42, .86)} {p(.40, .98)}C{p(.26, 1.03)} {p(.12, 1.06)} {p(0, 1)}"
        return d + f"C{p(.02, .84)} {p(.30, .70)} {p(.32, .5)}C{p(.30, .30)} {p(.02, .16)} {p(0, 0)}Z"
    F = ((ORANGE, ORANGE_D, "#FFB36B"), (TUERKIS, TUERKIS_D, "#6CC0BA"), ("#FFFDF6", "#E3D3B0", "#F4E2C0"))
    def fisch(x, y, f, s=1, fuge="#8F7B55"):
        K = k*s; p = lambda a, b: f"{x+a*K:.1f} {y+b*K:.1f}"; d = fischform(x, y, s); fo = pfad(d, f[0]); n = NACHT
        return fo + in_form(fo, pfad(f"M{p(.0, 1.1)}C{p(.4, .8)} {p(1, .85)} {p(1.4, .55)}V{y+1.3*K:.1f}H{x:.1f}Z", f[1]) + linie(f"M{p(.93, .22)}C{p(.82, .4)} {p(.82, .6)} {p(.93, .8)}", f[1], 6*s) + "".join(linie(f"M{p(a, b)}q{9*s:.1f} {9*s:.1f} 0 {18*s:.1f}", f[2] if f[0] != "#FFFDF6" else f[1], 5*s) for a, b in ((.46, .28), (.46, .58), (.60, .43), (.62, .16), (.62, .7), (.74, .28), (.74, .56)))) + kreis(x+1.1*K, y+.40*K, 10*s, "#FFFDF6" if f[0] != "#FFFDF6" else "#E3D3B0") + kreis(x+1.115*K, y+.40*K, 5.5*s, n) + linie(f"M{p(1.27, .6)}C{p(1.22, .64)} {p(1.17, .65)} {p(1.12, .63)}", f[1] if f[0] != "#FFFDF6" else "#C98B5E", 4*s) + pfad(d, "none", f'stroke="{fuge}" stroke-width="{4*s:g}" stroke-linejoin="round"')
    wand = "<defs>" + "".join(f'<g id="f{i}">{fisch(0, 0, f)}</g>' for i, f in enumerate(F)) + "</defs>"; luecke = None
    for r in range(-2, 5):
        for c in range(-3, 6):
            x, y = 26+c*k, 44+r*k
            if (r, c) == (1, 3): luecke = (x, y); continue
            if c > 4-(r % 2) or (c > 3 and r > 2): continue
            wand += f'<use href="#f{(c+r*2) % 3}" x="{x}" y="{y}"/>'
    x, y = luecke; o += wand + pfad(fischform(x, y), "#D9C294", 'stroke="#8F7B55" stroke-width="4"')
    # das fehlende Stück wird eingesetzt
    hx, hy = x+46, y-34; o += pfad(fischform(hx+16, hy+26), "#5F4A28", 'opacity=".3"') + fisch(hx, hy, F[(3+2) % 3], 1, "#FFFDF6") + finger(hx+k*1.17, hy+k*.80, .92, 3, 22, (BLAU, BLAU_D))
    return o + licht(140, -160, a=.24)

def finger(x, y, s=1, haut=1, w=0, aermel=(BLAU, BLAU_D), griff=False):
    """große Hand von oben, Arm kommt von rechts (w dreht). Flach aufgelegt, Fingerspitzen um (x, y); griff=True: Daumen und Zeigefinger halten etwas bei (x, y)"""
    h, d = HAUT[haut]; n = misch(h, "#FFFFFF", .4); t = misch(d, "#2A1510", .25)
    arm = rect(190, -44, 330, 88, h, 20) + rect(190, 14, 330, 30, d) + rect(262, -60, 320, 120, aermel[0], 22) + rect(262, 16, 320, 44, aermel[1], 20) + rect(262, -60, 26, 120, misch(aermel[0], "#FFFFFF", .25), 12)
    if griff:   # Zeigefinger oben, Daumen unten, die übrigen Finger eingerollt dahinter
        o = linie("M150 34Q96 44 78 74", d, 32) + linie("M146 14Q84 26 60 58", t, 5) + linie("M152 12Q92 18 66 50", misch(h, d, .6), 32)
        o += arm + pfad("M120 -52C150 -64 200 -56 220 -44V44C196 58 150 60 124 44C104 30 100 -40 120 -52Z", h) + pfad("M220 14C190 30 150 34 118 30C122 44 150 58 190 52L220 44Z", d)
        o += linie("M136 -34Q74 -62 14 -24", h, 33) + linie("M126 -14Q78 -36 40 -14", t, 4) + ell(15, -29, 9, 6, n, -34) + linie("M140 26Q84 30 20 22", h, 34) + linie("M138 42Q86 46 28 38", d, 6) + ell(17, 18, 10, 6.5, n, 8)
        return g(o, x, y, s, w)
    o = linie("M168 44Q110 86 62 84", d, 34) + linie("M168 38Q110 78 62 78", h, 28) + ell(56, 75, 9, 6, n, 4) + arm
    o += pfad("M104 -58C150 -66 200 -56 222 -44V44C200 56 150 62 108 54Z", h) + pfad("M222 14C190 34 150 44 108 40V54C150 62 200 56 222 44Z", d)
    for tip, y0, y1 in ((20, 40, 34), (2, 14, 12), (-6, -14, -12), (12, -42, -36)): o += linie(f"M120 {y0}L{tip+14} {y1}", h, 28) + ell(tip+9, y1-1, 8, 7, n)
    o += "".join(linie(f"M134 {a}L{b} {c}", t, 3.5, 'opacity=".55"') for a, b, c in ((27, 38, 24), (0, 20, 0), (-28, 26, -25))) + "".join(linie(f"M{128} {q-6}q5 6 0 12", t, 3, 'opacity=".35"') for q in (-42, -14, 14, 40))
    return g(o, x, y, s, w)

def muenze(x, y, r, art, zahl="", w=0, b=1):
    """Euromünze von vorn: art = 1 (außen gold, innen silber), 2 (außen silber, innen gold), 50 (gold), 5 (kupfer)"""
    G, S, K = ("#F2C14E", "#D39A2A", "#FFE08C"), ("#DDE3E8", "#AEB8C1", "#F6F9FB"), ("#D08050", "#A75C32", "#EBAA80"); a, i = {1: (G, S), 2: (S, G), 50: (G, G), 5: (K, K)}[art]
    o = kreis(4, 5, r, a[1]) + kreis(0, 0, r, a[0]) + in_form(kreis(0, 0, r, "#000"), pfad(f"M{r} {-r}L{-r} {r}H{r}Z", a[1], 'opacity=".45"')) + (kreis(0, 0, r*.7, i[1]) + kreis(-1.5, -1.5, r*.68, i[0]) if art < 5 else f'<circle r="{r*.84:.1f}" fill="none" stroke="{a[1]}" stroke-width="3"/>') + linie(f"M{-r*.86:.1f} {-r*.2:.1f}A{r*.88:.1f} {r*.88:.1f} 0 0 1 {-r*.2:.1f} {-r*.86:.1f}", a[2], r*.09)
    return f'<g transform="translate({x} {y}) rotate({w}) scale({b} 1)">{o}{wort(zahl, 0, r*.36, r*1.02, "#5B4A2A" if art != 5 else "#5F2E16") if zahl else ""}</g>'

@bild("geld", (180, -30, 580, 580))
def sparschwein():
    o = grund("#9ADBC4") + ell(470, 230, 480, 330, "#B3E6D3") + rect(-200, 420, 1360, 600, "#4FA98C") + rect(-200, 420, 1360, 12, "#6CBFA4")
    # Regal mit Spielzeug, auf das gespart wird
    o += rect(716, 176, 250, 14, HOLZ) + rect(716, 186, 250, 7, HOLZ_D)
    rad = lambda x: f'<circle cx="{x}" cy="142" r="30" fill="none" stroke="{NACHT}" stroke-width="7"/>' + linie(f"M{x} 114V170M{x-28} 142H{x+28}", "#6F7FB0", 2)
    o += rad(768) + rad(870) + linie("M768 142L796 92H848L818 142ZM796 92L818 142M870 142L842 74H860", ROT, 8) + linie("M782 84H806", NACHT, 9)
    # Schwein
    P, PD, PH = "#F7A8B0", "#E3818F", "#FFD0D3"
    o += ell(490, 462, 250, 22, "#1F5E50", 0, 'opacity=".35"') + "".join(pfad(f"M{x} 390H{x+58}L{x+50} 456H{x+8}Z", f) for x, f in ((334, PD), (560, "#CF6F7F"))) + linie("M690 268C730 262 732 226 706 230C690 236 706 258 740 236", PD, 11)
    k = pfad("M268 292C268 190 370 134 486 134C612 134 706 204 706 300C706 392 612 430 486 430C360 430 268 388 268 292Z", P); o += k + in_form(k, pfad("M720 160C690 330 560 400 300 400V460H720Z", PD) + ell(420, 176, 90, 24, PH, -10)) + "".join(pfad(f"M{x} 380H{x+62}L{x+54} 460H{x+8}Z", P) + pfad(f"M{x+40} 380H{x+62}L{x+54} 460H{x+38}Z", PD) for x in (376, 590))
    o += pfad("M330 190C318 140 330 112 350 100C372 120 392 150 392 176Z", PD) + pfad("M262 214C236 176 236 146 248 128C278 136 306 160 318 190Z", P) + pfad("M266 200C252 176 250 160 254 146C274 152 290 168 300 184Z", PD)
    ko = pfad("M206 280C206 214 250 178 306 178C364 178 404 220 404 284C404 344 360 376 304 376C246 376 206 344 206 280Z", P); o += ko + in_form(ko, pfad("M410 200C400 320 340 356 230 356V400H420Z", PD, 'opacity=".55"')) + ell(262, 304, 46, 36, PD) + ell(259, 301, 44, 34, PH) + ell(246, 302, 7, 12, "#B8566A") + ell(273, 302, 7, 12, "#B8566A") + kreis(252, 240, 8, "#231A17") + kreis(249, 237, 3, "#FFF") + kreis(330, 246, 8, "#231A17") + kreis(327, 243, 3, "#FFF") + linie("M274 348Q296 362 318 346", "#B8566A", 5) + ell(348, 292, 18, 11, "#F0606A", 0, 'opacity=".35"')
    o += pfad("M452 140Q512 128 572 146L570 156Q512 140 454 151Z", "#8E3B4A")
    # 2-Euro-Münze fällt in den Schlitz
    o += muenze(512, 66, 54, 2, "2", -14) + "".join(linie(q, "#FFFDF6", 5, 'opacity=".8"') for q in ("M436 34v34", "M590 30v36", "M424 90v14", "M602 88v14"))
    # Münzen auf dem Tisch
    def stapel(x, y, n, r, f, d): return ell(x+8, y+6, r+8, r*.32, "#1F5E50", 0, 'opacity=".35"') + "".join(pfad(f"M{x-r} {y-q*13-13}V{y-q*13}A{r} {r*.28} 0 0 0 {x+r} {y-q*13}V{y-q*13-13}Z", d if q % 2 else misch(d, f, .4)) + ell(x, y-q*13-13, r, r*.28, f) for q in range(n))
    o += stapel(790, 474, 7, 44, "#F2C14E", "#D39A2A") + stapel(884, 494, 4, 38, "#D08050", "#A75C32")
    o += ell(140, 508, 60, 10, "#1F5E50", 0, 'opacity=".35"') + muenze(136, 458, 50, 1, "1", -8) + ell(60, 522, 40, 7, "#1F5E50", 0, 'opacity=".35"') + muenze(62, 490, 36, 5, "5", 10) + ell(712, 524, 54, 8, "#1F5E50", 0, 'opacity=".35"') + muenze(704, 482, 43, 50, "50", 8)
    return o + licht(200, -140, a=.26)

@bild("laengen", (130, -50, 600, 600))
def schnecke():
    o = himmel("#BFE8D2", "#DDF3D0", "#F2F8D0") + schein(180, 80, 300, "#FFF8D0", 1) + "".join(kreis(x, y, r, f, 'opacity=".55"') for x, y, r, f in ((860, 120, 80, "#A6DBB4"), (720, 60, 44, "#FFF6C8"), (60, 250, 70, "#A6DBB4"), (560, 40, 30, "#FFF6C8")))
    # Halme und Blumen, verschieden hoch
    o += "".join(pfad(f"M{x-13} 440Q{x+d*.3} {440-h*.6} {x+d} {440-h}Q{x+d*.5+12} {440-h*.5} {x+13} 440Z", f) for x, d, h, f in ((24, -20, 260, "#7CC58A"), (70, 26, 330, "#8FD0A0"), (700, 30, 210, "#8FD0A0"), (930, 24, 300, "#7CC58A"), (560, -20, 170, "#8FD0A0"), (640, -16, 140, "#7CC58A")))
    o += blume(850, 440, 330, 1.05, ROT, GELB, 8, 14) + blume(752, 440, 190, 1, "#FFFDF6", GELB, 9, -10) + blume(914, 440, 110, .95, GELB, ORANGE, 7, 10) + blume(110, 440, 180, .95, "#B9A2DC", GELB, 7, -14)
    o += rect(-200, 420, 1360, 700, "#5FB277") + pfad("M-200 420H1160V436Q700 452 300 434T-200 440Z", "#7CC58A")
    # Maßband, 1 cm = 74 Einheiten, die Schnecke reicht von 1 bis 7
    c = 74; x0 = 96; o += rect(-200, 470, 1360, 12, "#2F7F55", 0, 'opacity=".35"') + rect(-200, 396, 1360, 78, "#FFD35C") + rect(-200, 396, 1360, 8, "#FFE59A") + rect(-200, 462, 1360, 12, GELB_D)
    o += pfad("".join(f"M{x0+q*c/2:g} 404v{26 if q % 2 == 0 else 15}" for q in range(-6, 28)), "none", 'stroke="#22366B" stroke-width="4"') + "".join(wort(str(q), x0+q*c, 460, 36, NACHT) for q in range(0, 12))
    a, b = x0+c, x0+7*c
    o += ell((a+b)/2, 402, 226, 8, "#8A5030", 0, 'opacity=".35"')
    k = pfad(f"M{a} 402C{a+50} 384 {a+90} 360 {a+170} 350H{b-110}C{b-70} 348 {b-76} 300 {b-66} 266C{b-58} 236 {b-14} 232 {b-2} 262C{b+8} 296 {b} 340 {b} 372C{b} 392 {b-6} 402 {b-24} 402Z", "#F1CFA0"); o += k + in_form(k, pfad(f"M{a} 404C{a+120} 380 {b-140} 396 {b-60} 372C{b-20} 350 {b-30} 290 {b-10} 240H{b+20}V410H{a}Z", "#DDAE76") + "".join(linie(f"M{x} {y}q10 6 20 0", "#E3BA88", 4) for x, y in ((a+120, 382), (a+170, 376), (b-120, 374), (b-60, 330))))
    o += linie(f"M{b-44} 256L{b-58} 196M{b-18} 250L{b+2} 194", "#F1CFA0", 10) + kreis(b-59, 190, 10, "#F1CFA0") + kreis(b+4, 188, 10, "#F1CFA0") + kreis(b-57, 189, 5, "#231A17") + kreis(b+6, 187, 5, "#231A17") + linie(f"M{b-26} 300Q{b-12} 310 {b-3} 298", "#A5672F", 4.5) + ell(b-36, 292, 10, 6, "#F0806A", 0, 'opacity=".5"')
    # Haus mit Spirale
    hx, hy, r = a+206, 250, 128; f = kreis(hx, hy, r, ORANGE); o += ell(hx+8, 366, 100, 12, "#A5672F", 0, 'opacity=".4"') + f + in_form(f, kreis(hx+44, hy+44, r, ORANGE_D, 'opacity=".75"') + ell(hx-48, hy-70, 44, 20, "#FFC27A", -35))
    s = []; n = 150
    for i in range(n+1): t = i/n*5.2*pi; q = 8+(r-26)*(i/n)**1.05; s.append((hx+6+q*cos(t+.6), hy+4+q*sin(t+.6)))
    o += linie("M" + "L".join(f"{u:.1f} {v:.1f}" for u, v in s), "#8E4413", 13) + linie("M" + "L".join(f"{u-3:.1f} {v-4:.1f}" for u, v in s[20:-6]), "#FFB566", 4, 'opacity=".7"')
    # Marienkäfer kommt mit
    return o + g(kreis(0, 0, 15, ROT) + pfad("M0 -15A15 15 0 0 1 0 15Z", ROT_D) + kreis(14, 2, 8, NACHT) + kreis(-6, -5, 3, NACHT) + kreis(-3, 7, 3, NACHT) + kreis(5, -6, 3, NACHT), 806, 386, 1, 0) + "".join(gras(x, 552, 1.1, "#2F8458") for x in (30, 200, 420, 690, 900))

@bild("gewichte", (56, -180, 848, 860))
def waage():
    o = grund("#FFC3AE") + pfad("".join(f"M{x} -300V400" for x in range(-160, 1160, 96)) + "".join(f"M-200 {y}H1160" for y in range(-270, 400, 96)), "none", 'stroke="#FFD6C6" stroke-width="6"') + ell(480, 210, 430, 270, "#FFDCCB", 0, 'opacity=".6"')
    o += rect(-200, 404, 1360, 600, "#C9524A") + rect(-200, 404, 1360, 14, "#E0766A")
    o += ell(490, 478, 190, 18, "#6E2620", 0, 'opacity=".4"') + pfad("M340 474C340 440 400 432 440 424H520C560 432 620 440 620 474Z", NACHT) + pfad("M500 424H520C560 432 620 440 620 474H520Z", NACHT_D) + pfad("M462 430L470 110H490L498 430Z", GELB) + pfad("M481 110H490L498 430H481Z", GELB_D) + rect(448, 408, 64, 24, GELB_D, 8)
    # Balken im Gleichgewicht, Zeiger genau in der Mitte
    o += pfad("M432 210A50 50 0 0 0 528 210L520 206A42 42 0 0 1 440 206Z", CREME) + pol([(474, 120), (486, 120), (480, 246)], ROT)
    bal = pfad("M196 118C300 96 420 88 480 88C540 88 660 96 764 118C770 124 768 134 760 136C660 124 540 122 480 122C420 122 300 124 200 136C192 134 190 124 196 118Z", GELB); o += bal + in_form(bal, pfad("M190 140C300 116 420 110 480 110C540 110 660 116 770 140V160H190Z", GELB_D)) + kreis(480, 104, 25, NACHT) + kreis(477, 101, 13, GELB_H) + kreis(480, 62, 14, GELB) + rect(474, 70, 12, 16, GELB_D)
    for x in (212, 748): o += kreis(x, 134, 9, NACHT) + linie(f"M{x} 138L{x-122} 336M{x} 138L{x+122} 336M{x} 138V322", "#8E3B33", 4)
    # Melone links
    me = ell(212, 262, 112, 84, "#3E9A5B"); o += me + in_form(me, "".join(pfad(f"M{212+q*46} 170C{212+q*70-12} 220 {212+q*70-12} 300 {212+q*46} 354L{212+q*46+17} 354C{212+q*70+16} 300 {212+q*70+16} 220 {212+q*46+17} 170Z", "#256B45") for q in (-2, -1, 0, 1, 2)) + ell(270, 320, 110, 70, "#123B2C", -20, 'opacity=".25"') + ell(160, 212, 34, 15, "#A9DDB4", -30, 'opacity=".8"')) + linie("M212 180C210 164 222 158 234 160", "#6F8F3A", 8)
    # Gewichte rechts: 2 kg + 1 kg + 1 kg
    def gew(x, y, b, h, t, gr): k = rect(x-b/2, y-h, b, h, "#8FA0BC", 9); return linie(f"M{x} {y-h-8}V{y-h}", "#5F7090", 16) + kreis(x, y-h-14, 14, "#8FA0BC") + kreis(x-4, y-h-18, 5, "#C9D4E4") + k + in_form(k, rect(x+b*.22, y-h, b, h, "#6B7D9B") + rect(x-b/2, y-h, b, 9, "#C9D4E4")) + wort(t, x-3, y-h/2+gr*.36, gr, "#FFFDF6")
    o += gew(748, 336, 112, 118, "2 kg", 46) + gew(661, 336, 58, 70, "1", 52) + gew(836, 336, 58, 70, "1", 52)
    for x in (212, 748): s = pfad(f"M{x-134} 332H{x+134}C{x+120} 372 {x+60} 384 {x} 384C{x-60} 384 {x-120} 372 {x-134} 332Z", GELB); o += s + in_form(s, pfad(f"M{x+140} 320C{x+80} 372 {x-40} 372 {x-110} 372V400H{x+140}Z", GELB_D)) + rect(x-140, 328, 280, 11, GELB_H, 5)
    # Erdbeere und Feder: leicht
    eb = pfad("M0 40C-34 20 -34 -16 0 -16C34 -16 34 20 0 40Z", ROT); o += ell(104, 494, 40, 8, "#6E2620", 0, 'opacity=".4"') + g(eb + in_form(eb, rect(6, -20, 40, 70, ROT_D)) + "".join(ell(a, b, 2, 3, GELB_H) for a, b in ((-14, 0), (-4, 12), (8, 2), (14, 12), (0, 26), (-12, 14))) + pfad("M0 -10L-22 -20L-8 -22L0 -34L8 -22L22 -20Z", GRUEN), 100, 462, 1.05, -14)
    return o + ell(856, 498, 70, 8, "#6E2620", 0, 'opacity=".35"') + g(pfad("M0 0C10 -30 60 -48 108 -38C94 -2 40 14 0 0Z", "#FFFDF6") + pfad("M0 0L108 -38C94 -2 40 14 0 0Z", "#E3D9C8") + linie("M-20 8C20 -4 56 -18 92 -32", "#B9A98C", 4), 806, 490, 1.05) + licht(200, -160, a=.26)

@bild("hohlmasse", (180, -40, 580, 580))
def messbecher():
    o = grund(F2) + ell(430, 230, 470, 330, "#A9C8FC") + rect(-200, 420, 1360, 600, "#F4E2C0") + rect(-200, 420, 1360, 13, "#FFF3DC")
    o += rect(70, 40, 190, 200, CREME, 8) + in_form(rect(82, 52, 166, 176, "#000", 4), himmel("#CFE4FF", "#EAF4FF") + laubbaum(150, 250, .9, "#8CC57F", "#6FAE6C", "#A9D79A") + kreis(222, 84, 20, "#FFD66B")) + rect(160, 52, 8, 176, CREME)
    S, SD, SH = "#F9992C", "#E67C14", "#FFC163"
    o += ell(470, 478, 200, 20, "#8A6A40", 0, 'opacity=".35"')
    # Henkel, Glas, Saft
    o += linie("M598 214C690 206 700 372 590 380", "#E3F0FF", 26) + linie("M598 214C690 206 700 372 590 380", "#BFD6F7", 9)
    becher = "M318 150H608L580 450Q578 470 556 470H364Q342 470 340 450Z"; o += pfad(becher, "#EAF4FF", 'opacity=".75"')
    sp = 470-(470-190)*.75
    saft = in_form(pfad(becher, "#000"), rect(300, sp, 330, 300, S) + pfad(f"M520 {sp}H640V480H470C520 420 530 320 520 {sp}Z", SD) + ell(463, sp, 146, 13, SH) + "".join(kreis(x, y, r, SH, 'opacity=".7"') for x, y, r in ((400, 400, 8), (440, 350, 5), (380, 330, 6), (500, 420, 7), (468, 300, 5), (540, 350, 5))))
    o += saft
    # Strahl aus dem Krug
    o += pfad(f"M536 74C516 84 500 130 496 {sp+4}H470C468 130 480 78 520 52Z", S) + pfad(f"M536 74C516 84 500 130 496 {sp+4}H486C490 130 502 86 530 66Z", SD) + ell(483, sp+3, 44, 10, "#FFD890") + "".join(kreis(x, y, r, S) for x, y, r in ((440, sp-16, 6), (526, sp-20, 7), (424, sp-34, 4), (544, sp-42, 4)))
    kr = "M-96 -150H84Q104 -60 92 40Q88 62 66 62H-78Q-100 62 -104 40Q-116 -60 -96 -150L-128 -168Z"; o += g(linie("M96 -110C176 -110 176 20 94 22", "#E3F0FF", 22) + pfad(kr, "#EAF4FF", 'opacity=".85"') + in_form(pfad(kr, "#000"), pfad("M-130 -170L-90 -150L110 20V80H-120Z", S) + pfad("M-20 80L110 -20V80Z", SD)) + linie("M-78 -120L-86 20", "#FFF", 10, 'opacity=".7"'), 660, 72, .92, -58)
    # Skala: 1 l oben, ½ l in der Mitte, Striche alle 100 ml
    for q in range(1, 11): y = 470-28*q; o += linie(f"M{334+(470-y)*-.066+16:.0f} {y}h{54 if q % 5 == 0 else 26}", "#FFFDF6" if y > sp+4 else NACHT, 7 if q % 5 == 0 else 5)
    o += wort("1 l", 430, 212, 58, NACHT) + wort("½ l", 456, 350, 58, "#FFFDF6") + linie("M330 158H598", "#FFF", 8, 'opacity=".9"') + linie("M576 180L556 420", "#FFF", 11, 'opacity=".5"')
    # Gläser und Orangen
    def glas(x, y, voll): c = f"M{x-40} {y-104}H{x+40}L{x+32} {y}H{x-32}Z"; return ell(x+6, y+2, 48, 8, "#8A6A40", 0, 'opacity=".35"') + pfad(c, "#EAF4FF", 'opacity=".8"') + in_form(pfad(c, "#000"), rect(x-50, y-104*voll, 100, 120, S) + rect(x+12, y-104*voll, 50, 120, SD) + rect(x-50, y-10, 100, 12, "#EAF4FF")) + linie(f"M{x-26} {y-88}L{x-21} {y-26}", "#FFF", 6, 'opacity=".7"')
    o += glas(150, 486, .7) + glas(254, 506, .7) + linie("M160 420L196 340", ROT, 9)
    ora = kreis(0, 0, 50, ORANGE); o += ell(816, 500, 56, 9, "#8A6A40", 0, 'opacity=".35"') + g(ora + in_form(ora, kreis(22, 22, 52, ORANGE_D, 'opacity=".6"') + ell(-18, -24, 14, 8, "#FFD0A0", -30)) + kreis(4, -42, 4, GRUEN_D) + blatt(4, -44, 44, 13, -24), 806, 452)
    hal = kreis(0, 0, 44, ORANGE_D) + kreis(-2, -2, 41, "#FFE3B0") + "".join(pfad(f"M{cos(q*pi/4+.1)*8:.1f} {sin(q*pi/4+.1)*8:.1f}L{cos(q*pi/4+.1)*35:.1f} {sin(q*pi/4+.1)*35:.1f}A35 35 0 0 1 {cos(q*pi/4+.65)*35:.1f} {sin(q*pi/4+.65)*35:.1f}L{cos(q*pi/4+.65)*8:.1f} {sin(q*pi/4+.65)*8:.1f}Z", S) for q in range(8))
    return o + ell(904, 526, 48, 8, "#8A6A40", 0, 'opacity=".35"') + g(hal, 896, 486) + licht(160, -140, a=.24)

@bild("brueche-komma", (44, -140, 800, 810))
def kuchen():
    o = grund("#C7B1E6") + ell(440, 230, 500, 340, "#D8C7F0") + "".join(linie(q, "#BDA5E0", 6, 'stroke-dasharray="1 26"') for q in ("M-100 60H1060", "M-100 120H1060", "M-100 180H1060", "M-100 240H1060", "M-100 300H1060", "M-100 0H1060"))
    o += rect(-200, 372, 1360, 700, "#8C6BB8") + rect(-200, 372, 1360, 12, "#A587CD")
    X, Y, A, Bb, h = 344, 250, 232, 100, 116; tv = 12*pi/180
    P = lambda t, r=1, d=0, x=X, y=Y: (x+A*r*cos(t), y+Bb*r*sin(t)+d); f = lambda p: f"{p[0]:.1f} {p[1]:.1f}"
    # Tortenplatte
    o += ell(X+10, Y+h+74, 200, 26, "#3B2B63", 0, 'opacity=".4"') + pfad(f"M{X-40} {Y+h+20}H{X+40}L{X+90} {Y+h+76}H{X-90}Z", "#E3D9C8") + pfad(f"M{X+6} {Y+h+20}H{X+40}L{X+90} {Y+h+76}H{X+14}Z", "#C9BCA5") + ell(X, Y+h+16, 296, 122, "#CFC3AE") + ell(X, Y+h+6, 296, 122, "#FFFDF6") + ell(X, Y+h+8, 260, 104, "#EDE4D6")
    T, TD, G_, GD, SA = "#F3C98B", "#DDA662", "#F27F92", "#D95F77", "#FFFDF6"
    a, b = tv, tv+pi/2      # hier fehlt genau ein Viertel
    def seite(p, q, dunkel):   # Schnittfläche mit Schichten
        s = pol([p, q, (q[0], q[1]+h), (p[0], p[1]+h)], T if not dunkel else TD)
        for u, v, c in ((0, .13, G_ if not dunkel else GD), (.38, .47, SA if not dunkel else "#E9DDC8"), (.70, .79, ROT_H if not dunkel else ROT_D)): s += pol([(p[0], p[1]+h*u), (q[0], q[1]+h*u), (q[0], q[1]+h*v), (p[0], p[1]+h*v)], c)
        return s
    def mantel(t0, t1, x=X, y=Y):
        p, q = P(t0, x=x, y=y), P(t1, x=x, y=y); gr = 1 if abs(t1-t0) > pi else 0; m = lambda u, v, c: pfad(f"M{f((p[0], p[1]+h*u))}A{A} {Bb} 0 {gr} 1 {f((q[0], q[1]+h*u))}V{q[1]+h*v:.1f}A{A} {Bb} 0 {gr} 0 {f((p[0], p[1]+h*v))}Z", c); return m, m(0, 1, T)
    # drei Viertel bleiben stehen
    m, k = mantel(b, pi); o += k + m(.38, .47, SA) + m(.70, .79, ROT_H)
    tr = "".join(f"V{Y+Bb*sin(t)+z:.1f}" for t, z in ()); n = 7; z = random.Random(3)
    guss = f"M{f(P(b))}"
    for i in range(n): t0, t1 = b+(pi-b)*i/n, b+(pi-b)*(i+1)/n; d0 = (40, 22, 48, 26, 44, 20, 36)[i]; p1 = P(t1); p0 = P(t0); guss += f"L{p0[0]:.1f} {p0[1]+14:.1f}C{p0[0]:.1f} {p0[1]+d0+14:.1f} {p1[0]:.1f} {p1[1]+d0+14:.1f} {p1[0]:.1f} {p1[1]+14:.1f}"
    o += pfad(guss + f"L{f(P(pi))}A{A} {Bb} 0 0 0 {f(P(b))}Z", G_)
    C = (X, Y); o += seite(C, P(a), True) + seite(C, P(b), False)
    o += pfad(f"M{X} {Y}L{f(P(b))}A{A} {Bb} 0 1 1 {f(P(a))}Z", G_) + pfad(f"M{X-160} {Y-38}A{A*.72:.0f} {Bb*.72:.0f} 0 0 1 {X-20} {Y-78}", "none", 'stroke="#FFC2CB" stroke-width="12" stroke-linecap="round"')
    def kirsche(x, y): return ell(x+4, y+8, 27, 12, GD) + ell(x, y+2, 26, 13, SA) + ell(x, y-4, 18, 9, "#F1E8DA") + kreis(x, y-14, 15, ROT) + in_form(kreis(x, y-14, 15, "#000"), kreis(x+7, y-7, 14, ROT_D)) + ell(x-5, y-20, 4, 2.5, "#FFF", -30) + linie(f"M{x} {y-28}q2 -14 12 -18", GRUEN_D, 3.5)
    ks = sorted(((P(a+pi/8+i*pi/4, .74)) for i in range(2, 8)), key=lambda p: p[1]); o += "".join(kirsche(*p) for p in ks)
    # das Viertel auf dem Tortenheber
    x, y = X+226, Y-2
    Q = lambda t, r=1, d=0: P(t, r, d, x, y); m, k = mantel(a, b, x, y)
    o += ell(x+130, 500, 210, 20, "#3B2B63", 0, 'opacity=".32"') + linie(f"M{x+236} {y+h+44}L{x+330} {y+h+16}", METALL_D, 17) + linie(f"M{x+306} {y+h+24}L{x+440} {y+h-16}", NACHT, 32) + linie(f"M{x+312} {y+h+15}L{x+440} {y+h-23}", "#4A5C9A", 7)
    hb = f"M{x-18} {y+h-8}L{x+244} {y+h+14}Q{x+262} {y+h+40} {x+226} {y+h+66}L{x+4} {y+h+122}Q{x-58} {y+h+126} {x-56} {y+h+100}Z"; o += pfad(hb, "#A5B0BA", 'transform="translate(0 9)"') + pfad(hb, METALL) + linie(f"M{x-40} {y+h+112}Q{x+120} {y+h+100} {x+224} {y+h+58}", "#FFFFFF", 4)
    stueck = k + m(.38, .47, SA) + m(.70, .79, ROT_H) + in_form(k, pfad(f"M{Q(.9)[0]:.0f} {y-20}V{y+300}H{x+300}V{y-20}Z", TD, 'opacity=".45"')); guss = f"M{f(Q(a))}"
    for i in range(6): t0, t1 = a+(b-a)*i/6, a+(b-a)*(i+1)/6; d0 = (24, 46, 26, 44, 22, 40)[i]; p1, p0 = Q(t1), Q(t0); guss += f"L{p0[0]:.1f} {p0[1]+14:.1f}C{p0[0]:.1f} {p0[1]+d0+14:.1f} {p1[0]:.1f} {p1[1]+d0+14:.1f} {p1[0]:.1f} {p1[1]+14:.1f}"
    stueck += pfad(guss + f"L{f(Q(b))}A{A} {Bb} 0 0 0 {f(Q(a))}Z", G_) + pfad(f"M{x} {y}L{f(Q(a))}A{A} {Bb} 0 0 1 {f(Q(b))}Z", "#F58FA0")
    o += stueck + "".join(kirsche(*Q(a+pi/8+i*pi/4, .72)) for i in (0, 1))
    return o + koerner([T, G_], 7, 330, 520, 420, 452, 4, (4, 7)) + licht(160, -170, a=.24)

@bild("muster-folgen", (330, -50, 600, 600))
def perlen():
    o = grund("#5B4392") + ell(500, 220, 560, 360, "#6A4FA6") + ell(520, 200, 360, 230, "#7A5EB6")
    pf = lambda t: (-70+t*690, 206+92*sin(t*2*pi*1.02+.5)+t*20)
    o += linie("M" + "L".join(f"{pf(i/60)[0]:.0f} {pf(i/60)[1]+18:.0f}" for i in range(61)), "#2B1B55", 10, 'opacity=".45"') + linie("M" + "L".join(f"{pf(i/60)[0]:.0f} {pf(i/60)[1]:.0f}" for i in range(61)), CREME, 6)
    def perle(x, y, art, s=1):
        if art == 0: k = kreis(0, 0, 37, ROT); q = k + in_form(k, kreis(14, 14, 38, ROT_D) + kreis(-6, -6, 32, ROT)) + ell(-13, -16, 9, 6, "#FFF", -35, 'opacity=".75"')
        elif art == 1: k = kreis(0, 0, 27, GELB); q = k + in_form(k, kreis(10, 10, 28, GELB_D) + kreis(-4, -4, 23, GELB)) + ell(-9, -11, 7, 4.5, "#FFF", -35, 'opacity=".75"')
        else: k = pol([(0, -44), (36, 0), (0, 44), (-36, 0)], "#37B0A8", 'stroke="#37B0A8" stroke-width="8" stroke-linejoin="round"'); q = k + pol([(0, -44), (36, 0), (0, 44)], TUERKIS_D) + pol([(0, -44), (0, 0), (-36, 0)], "#7FDCD0")
        return ell(x+9, y+24*s, 38*s, 20*s, "#2B1B55", 0, 'opacity=".4"') + g(q, x, y, s)
    # Bogenlänge abtragen: rot, gelb, gelb, Raute, …
    folge = [0, 1, 1, 2]; br = {0: 37, 1: 27, 2: 41}; t, i, r0 = 0.0, 0, 0; pos = []
    x, y = pf(0); weg = 0; ziel = br[0]
    while t < .985:
        t += .0005; u, v = pf(t); weg += math.hypot(u-x, v-y); x, y = u, v
        if weg >= ziel: pos.append((x, y, folge[i % 4])); ziel += br[folge[i % 4]]+br[folge[(i+1) % 4]]+1; i += 1
    o += "".join(perle(*p) for p in pos)
    # Fadenende und die nächste Perle in der Hand
    ex, ey = pf(1); nxt = folge[i % 4]; o += linie(f"M{ex:.0f} {ey:.0f}C{ex+30:.0f} {ey+18:.0f} {ex+50:.0f} {ey+16:.0f} {ex+92:.0f} {ey-4:.0f}", CREME, 6)
    hx, hy = ex+132, ey-12; o += g(perle(0, 0, nxt, 1.06), hx, hy) + finger(hx+22, hy+4, 1.02, 2, 10, (GELB, GELB_D), True)
    # Schälchen, nach Sorten getrennt
    def schale(x, y, art, f, d):
        s = ell(x+8, y+62, 104, 16, "#2B1B55", 0, 'opacity=".45"') + ell(x, y, 100, 28, d); z = random.Random(x)
        s += "".join(g(perle(0, 0, art, .74).split("</ellipse>")[0] if 0 else perle(0, -8, art, .7), x+a, y+b) for a, b in ((-52, -6), (0, -14), (52, -6), (-26, 6), (28, 8)))
        k = pfad(f"M{x-100} {y}C{x-96} {y+50} {x-50} {y+66} {x} {y+66}C{x+50} {y+66} {x+96} {y+50} {x+100} {y}A100 28 0 0 1 {x-100} {y}Z", f); return s + k + in_form(k, pfad(f"M{x+110} {y-10}C{x+70} {y+50} {x+20} {y+50} {x-60} {y+70}H{x+120}Z", d))
    return o + schale(230, 440, 0, "#FFF3DC", "#D9C7A8") + schale(490, 452, 1, "#8FB6F8", BLAU_D) + schale(750, 440, 2, "#F58A72", ROT_D)

@bild("zahlenmauern", (160, -50, 640, 652))
def mauer():
    o = himmel("#8FC4F8", "#CBE5FB", "#F6F3DA") + sonne(120, 90, 44) + wolke(260, 70, .7) + wolke(860, 130, .9)
    o += huegel(400, "#BFE0A0", 40, 2.2) + "".join(rect(x, y, b, 480-y, f) for x, y, b, f in ((760, 292, 150, "#D6CDE0"), (744, 246, 44, "#C9BED8"), (880, 230, 50, "#BBAFCD"))) + "".join(rect(x, y, 10, 12, f) for x, y, f in ((744, 236, "#C9BED8"), (761, 236, "#C9BED8"), (778, 236, "#C9BED8"), (880, 220, "#BBAFCD"), (900, 220, "#BBAFCD"), (920, 220, "#BBAFCD"))) + pol([(904, 176), (940, 188), (904, 200)], ROT) + rect(902, 174, 4, 48, BRAUN_D) + huegel(440, "#93CC84", 24, 1) + rect(-200, 470, 1360, 600, "#6DB56E")
    b, h = 196, 118; yb = 500; x0 = 480-1.5*b
    z = random.Random(8)
    def stein(x, y, zahl, f, d, l):
        k = pfad(f"M{x+10} {y+3}Q{x+b/2} {y-2} {x+b-12} {y+4}Q{x+b-3} {y+6} {x+b-4} {y+16}Q{x+b} {y+h/2} {x+b-4} {y+h-14}Q{x+b-6} {y+h-4} {x+b-16} {y+h-3}Q{x+b/2} {y+h+1} {x+14} {y+h-4}Q{x+3} {y+h-6} {x+4} {y+h-18}Q{x} {y+h/2} {x+3} {y+16}Q{x+3} {y+5} {x+10} {y+3}Z", f)
        t = k + in_form(k, pfad(f"M{x+b} {y}V{y+h}H{x}V{y+h-20}Q{x+b*.7} {y+h-12} {x+b-26} {y+h-34}Q{x+b-16} {y+h/2} {x+b-22} {y}Z", d) + pfad(f"M{x} {y}H{x+b}V{y+8}Q{x+b/2} {y+4} {x+16} {y+15}Q{x+12} {y+h/2} {x+14} {y+h-20}H{x}Z", l) + "".join(ell(x+z.randint(24, b-40), y+z.randint(22, h-26), z.randint(4, 9), 3, d, z.randint(-20, 20), 'opacity=".7"') for _ in range(7)))
        return t + wort(zahl, x+b/2+3, y+h/2+36, 98, "#FFF6E2" if f == ROT else "#FFFDF6", ) if 0 else t + wort(zahl, x+b/2+3, y+h/2+37, 98, misch(d, NACHT, .3)) + wort(zahl, x+b/2, y+h/2+34, 98, "#FFFDF6")
    S, SD, SL = "#B9A58C", "#97836B", "#D3C3AC"; M, MD, ML = "#8FA3B8", "#6F849B", "#B3C4D4"
    o += ell(490, yb+4, 330, 18, "#2F6B45", 0, 'opacity=".45"') + rect(x0+4, yb-2*h-6, 0, 0, SD)
    o += "".join(rect(x0+8+(q % 1), y, w-16, 14, "#E9DFCB", 6) for q, y, w in ((0, yb-h-7, 3*b),)) + "".join(rect(x0+q*b-6, yb-h+6, 12, h-12, "#E9DFCB", 5) for q in (1, 2)) + rect(480-7, yb-2*h+4, 14, h-12, "#E9DFCB", 5)
    o += "".join(stein(x0+i*b, yb-h, t, S, SD, SL) for i, t in enumerate("345")) + "".join(stein(480-b+i*b, yb-2*h, t, M, MD, ML) for i, t in enumerate("79"))
    # Mörtel, dann kommt der Zielstein am Seil
    o += pfad(f"M{480-b/2+6} {yb-2*h+4}C{480-60} {yb-2*h-16} {480+50} {yb-2*h-14} {480+b/2-6} {yb-2*h+4}Z", "#E9DFCB")
    y = yb-3*h-30; o += linie(f"M480 -300V{y-44}", "#8A5030", 7) + linie(f"M480 {y-46}L{480-b/2+16} {y+4}M480 {y-46}L{480+b/2-16} {y+4}", "#8A5030", 6) + stein(480-b/2, y, "16", ROT, ROT_D, ROT_H) + kreis(480, y-46, 11, METALL_D)
    # Kelle, Efeu, Eidechse
    o += "".join(blatt(x, y_, 34, 13, w, f, d) for x, y_, w, f, d in ((190, 478, -60, GRUEN, GRUEN_D), (196, 452, -140, GRUEN, GRUEN_D), (198, 430, -40, GRUEN, GRUEN_D), (190, 408, -120, GRUEN, GRUEN_D), (204, 396, -60, GRUEN, GRUEN_D), (182, 492, -160, GRUEN, GRUEN_D))) + linie("M184 504C200 470 186 440 204 396", GRUEN_D, 5)
    ei = linie("M-60 6C-40 16 -26 4 -8 0", "#5FA050", 8) + ell(10, -4, 28, 10, "#7CC268", -6) + ell(42, -12, 16, 10, "#7CC268", -14) + linie("M-4 2L-12 12M24 0L32 10", "#5FA050", 5) + kreis(46, -15, 3, "#231A17") + linie("M-8 -8Q12 -14 30 -12", "#A9DD8F", 4)
    o += g(ei, 330, yb-2*h-6-0, .9)
    return o + ell(140, 526, 60, 8, "#2F6B45", 0, 'opacity=".4"') + g(pfad("M0 0L-74 22L-74 -22Z", METALL) + pfad("M0 0L-74 22V0Z", METALL_D) + linie("M-74 0L-92 0L-98 -14", "#8C94A0", 8) + rect(-176, -26, 80, 24, HOLZ, 12), 200, 520, .9, 4) + blume(836, 540, 70, .8, "#FFFDF6", GELB, 9, 8) + blume(884, 546, 52, .7, GELB, ROT, 7, -6) + gras(800, 546, .9, "#3F8F52") + gras(930, 546, 1, "#3F8F52")

@bild("zuordnungen", (66, -140, 850, 868))
def eisdiele():
    o = grund("#A9E3D2") + "".join(rect(x, -300, 52, 700, "#BCEBDD") for x in range(-160, 1160, 104))
    # Markise
    for q in range(-3, 14):
        x = -20+q*77; f, d = (("#F58FA0", "#E0708A"), (CREME, SAND))[q % 2]; o += rect(x, -300, 77.5, 380, f) + pfad(f"M{x} 66H{x+77.5}V84A38.7 30 0 0 1 {x} 84Z", d)
    o += rect(-200, 114, 1360, 8, "#1F6A6E", 0, 'opacity=".12"')
    # Theke
    o += rect(-200, 356, 1360, 700, "#F58FA0") + rect(-200, 356, 1360, 24, "#FFFDF6") + rect(-200, 374, 1360, 9, "#E3D9C8") + "".join(rect(x, 383, 6, 400, "#E57C90") for x in range(-160, 1160, 80))
    def eis(x, y, f, d, h):
        w = pol([(x-34, y-96), (x+34, y-96), (x, y+18)], "#EBB36B"); s = w + in_form(w, pfad(f"M{x+6} {y-100}H{x+50}V{y+30}H{x}Z", "#CF9148") + "".join(linie(f"M{x-60+q*20} {y-110}l70 140M{x+60-q*20} {y-110}l-70 140", "#C98A45", 3) for q in range(6)))
        k = kreis(x, y-124, 42, f) + "".join(kreis(x-31+q*20.5, y-96, 12, f) for q in range(4)); fo = kreis(x, y-124, 42, "#000") + "".join(kreis(x-31+q*20.5, y-96, 12, "#000") for q in range(4))
        return s + k + in_form(fo, ell(x+34, y-100, 34, 56, d, 18)) + ell(x-16, y-146, 12, 7, h, -35)
    SO = {"e": ("#F7707F", "#DB4F63", "#FFC2CB"), "v": ("#FFE9A8", "#F1CC6E", "#FFFDF0"), "s": ("#9A5F3C", "#7A4527", "#C48E6B")}
    # 1, 2, 3 Eistüten: 2 €, 4 €, 6 €
    for mx, n, p, art in ((170, 1, "2 €", "e"), (420, 2, "4 €", "ev"), (752, 3, "6 €", "evs")):
        br = n*92+24; o += ell(mx, 360, br/2+12, 9, "#1F6A6E", 0, 'opacity=".25"')
        o += "".join(eis(mx+(i-(n-1)/2)*92, 316, *SO[art[i]]) for i in range(n))
        o += rect(mx-br/2, 296, br, 16, HOLZ_H, 6) + rect(mx-br/2+8, 312, br-16, 44, HOLZ) + rect(mx+br/2-30, 312, 22, 44, HOLZ_D) + rect(mx-br/2, 350, br, 10, HOLZ_D, 4)
        o += rect(mx-72+5, 406+6, 144, 88, "#8E3B4A", 14, 'opacity=".35"') + rect(mx-72, 406, 144, 88, NACHT, 14) + rect(mx-65, 413, 130, 74, "#2F4A8C", 9) + wort(p, mx, 474, 68, "#FFF3C8")
    # Pinguin freut sich
    pi_ = pfad("M-30 0C-40 -50 -26 -84 0 -84C26 -84 40 -50 30 0Z", NACHT) + ell(0, -28, 20, 30, "#FFFDF6") + ell(-10, -58, 11, 12, "#FFFDF6") + ell(10, -58, 11, 12, "#FFFDF6") + kreis(-8, -60, 3.5, "#231A17") + kreis(8, -60, 3.5, "#231A17") + pol([(-7, -52), (7, -52), (0, -42)], ORANGE) + ell(-14, 0, 13, 6, ORANGE) + ell(14, 0, 13, 6, ORANGE) + pfad("M-30 -46L-54 -66L-34 -26ZM30 -46L52 -22L32 -22Z", NACHT_D)
    return o + g(pi_, 574, 354, 1.05) + licht(200, -100, a=.2)

@bild("programmieren", (38, -130, 790, 800))
def roboter():
    o = grund("#FFB9A8") + ell(470, 230, 520, 340, "#FFCBBD")
    s = 86; x, y = 500, 88; n = 4
    o += pol([iso(x+10, y+60, s, *q) for q in ((-.2, -.2, 0), (n+.2, -.2, 0), (n+.2, n+.2, 0), (-.2, n+.2, 0))], "#9C3A35", 'opacity=".3"') + quader(x, y, s, -.15, -.15, -.42, n+.3, n+.3, .4, ("#FFFDF6", "#E3D3B8", "#C9B594"))
    weg = [(0, 3), (1, 3), (2, 3), (2, 2), (2, 1)]     # Feld (a, b): 2 vor, links drehen, 2 vor
    for a in range(n):
        for b in range(n):
            f = "#FFD66B" if (a, b) in weg else ("#8FD3AE", "#A9E0C0")[(a+b) % 2]; o += pol([iso(x, y, s, *q, 0) for q in ((a+.05, b+.05), (a+.95, b+.05), (a+.95, b+.95), (a+.05, b+.95))], f, f'stroke="{f}" stroke-width="5" stroke-linejoin="round"')
    # Pfeile auf den Feldern (Richtung im Raum)
    def pfeil(a, b, w):
        P = lambda u, v: iso(x, y, s, a+.5+u*cos(w)-v*sin(w), b+.5+u*sin(w)+v*cos(w), 0); return pol([P(-.3, -.1), (P(.02, -.1)), P(.02, -.26), P(.34, 0), P(.02, .26), P(.02, .1), P(-.3, .1)], ORANGE_D)
    o += pfeil(1, 3, 0) + pfeil(2, 2, -pi/2)
    # Ziel: Blume im Topf; Hindernisse: Stein und Teich
    X, Y = iso(x, y, s, 2.5, 1.5, 0); ziel = ell(X+8, Y+6, 34, 12, "#8A5A20", 0, 'opacity=".35"') + blume(X, Y-26, 74, 1, ROT, GELB, 8, 6) + halb(pfad(f"M{X-27} {Y-34}H{X+27}L{X+19} {Y+8}H{X-19}Z", BLAU), X+6)
    X, Y = iso(x, y, s, 3.5, 3.5, 0); ziel += ell(X, Y, 42, 21, "#5C8BE4") + ell(X-4, Y-2, 32, 14, "#8FB6F8") + linie(f"M{X-14} {Y-4}h18", "#DCEBFF", 3)
    X, Y = iso(x, y, s, .5, 1.5, 0); ziel += tanne(X, Y+10, .55)
    X, Y = iso(x, y, s, 3.5, .5, 0); ziel += ell(X+8, Y+6, 40, 12, "#1D5B4B", 0, 'opacity=".3"') + halb(pfad(f"M{X-34} {Y+8}C{X-40} {Y-30} {X-10} {Y-40} {X+8} {Y-34}C{X+36} {Y-26} {X+38} {Y+8} {X+30} {Y+8}Z", "#B3AEBF"), X+6)
    o += ziel
    # Roboter am Start
    X, Y = iso(x, y, s, .5, 3.5, 0); R_, RD = "#E9EDF0", "#B9C4CE"
    ro = ell(8, 6, 66, 20, "#8A5A20", 0, 'opacity=".4"') + rect(-46, -26, 36, 32, NACHT, 12) + rect(10, -26, 36, 32, NACHT_D, 12) + rect(-50, -96, 100, 80, ROT, 18) + rect(16, -96, 34, 80, ROT_D, 16) + rect(16, -96, 18, 80, ROT_D) + rect(-30, -78, 44, 34, NACHT, 7) + pol([(-20, -56), (-8, -72), (4, -56)], GELB)
    ro += linie("M-52 -74C-76 -70 -80 -50 -72 -38M52 -74C78 -82 84 -104 76 -118", "#8C94A0", 12) + kreis(-72, -36, 11, GELB) + kreis(76, -120, 11, GELB_D) + rect(-12, -112, 24, 18, "#8C94A0") + rect(-62, -196, 124, 88, R_, 26) + rect(26, -196, 36, 88, RD, 24) + rect(26, -196, 14, 88, RD) + rect(-48, -180, 92, 54, NACHT, 18) + kreis(-24, -154, 11, "#7FDCD0") + kreis(20, -154, 11, "#7FDCD0") + kreis(-27, -157, 4, "#FFF") + kreis(17, -157, 4, "#FFF") + linie("M-12 -138Q-2 -131 8 -138", "#7FDCD0", 4) + linie("M0 -196V-220", "#8C94A0", 7) + kreis(0, -226, 11, GELB)
    o += g(ro, X, Y+6, .86)
    # Programm aus Karten
    def karte(i, art):
        kx, ky = 62, 32+i*96; k = rect(5, 7, 84, 84, "#9C3A35", 14, 'opacity=".3"') + rect(0, 0, 84, 84, "#FFFDF6", 14) + rect(7, 7, 70, 70, GRUEN if art == "vor" else BLAU, 10)
        k += pol([(42, 16), (64, 40), (50, 40), (50, 66), (34, 66), (34, 40), (20, 40)], "#FFFDF6") if art == "vor" else linie("M60 62V48Q60 34 46 34H36", "#FFFDF6", 13) + pol([(38, 16), (16, 34), (38, 52)], "#FFFDF6"); return g(k, kx, ky, 1, (-3, 2, -2, 3, -2)[i])
    o += "".join(karte(i, a) for i, a in enumerate(("vor", "vor", "links", "vor", "vor")))
    return o + licht(300, -160, a=.24)

@bild("daten-diagramme", (62, -190, 862, 880))
def obstdiagramm():
    o = grund("#1F6A6E") + ell(470, 230, 560, 380, "#26797B") + ell(480, 210, 400, 270, "#2F8C8A")
    y0, k = 456, 82
    o += "".join(linie(f"M150 {y0-q*k}H900", "#5FB3AC", 3, 'stroke-dasharray="4 12"') + wort(str(q), 112, y0-q*k+19, 54, "#CFF0E6") for q in range(1, 6))
    def apfel(f=ROT, d=ROT_D, h=ROT_H): k_ = pfad("M0 -20C-12 -32 -36 -26 -36 0C-36 22 -18 34 -6 32Q0 30 6 32C18 34 36 22 36 0C36 -26 12 -32 0 -20Z", f); return k_ + in_form(k_, pfad("M12 -40C30 0 20 24 0 40H60V-40Z", d)) + ell(-19, -8, 5, 9, h, 20) + linie("M0 -20Q0 -30 6 -36", BRAUN_D, 5) + blatt(4, -28, 24, 7, -20)
    def birne(): k_ = pfad("M0 -36C12 -36 14 -18 18 -8C30 2 32 34 0 34C-32 34 -30 2 -18 -8C-14 -18 -12 -36 0 -36Z", "#A9CB5A"); return k_ + in_form(k_, pfad("M8 -40C24 0 20 24 0 40H60V-40Z", "#86A93E")) + ell(-13, 10, 5, 9, "#D5EA9A", 20) + linie("M0 -34Q2 -40 8 -42", BRAUN_D, 5)
    def banane(): k_ = pfad("M-34 -20C-30 12 0 32 34 18C38 14 36 6 32 6C10 10 -12 -4 -22 -26C-26 -32 -34 -28 -34 -20Z", "#FFD35C"); return k_ + in_form(k_, pfad("M-36 -14C-24 14 4 28 38 12V40H-40Z", GELB_D)) + kreis(-29, -26, 5, BRAUN_D) + kreis(35, 12, 4.5, BRAUN_D)
    def orange(): k_ = kreis(0, 2, 33, ORANGE); return k_ + in_form(k_, kreis(15, 17, 33, ORANGE_D)) + ell(-12, -10, 8, 5, "#FFD0A0", -35) + kreis(2, -26, 3.5, GRUEN_D)
    def pflaume(): k_ = ell(0, 2, 28, 34, "#7B55B5"); return k_ + in_form(k_, ell(16, 12, 26, 38, "#5B3B92")) + ell(-11, -8, 5, 10, "#B9A2DC", 16) + linie("M0 -32Q0 -38 5 -42", BRAUN_D, 4)
    S = ((4, "#FFE3A3", "#F1CC7A", banane), (5, "#FFC9BD", "#F0AA9A", apfel), (2, "#E4F0B8", "#C9DC8E", birne), (3, "#FFD9A8", "#F2BC7C", orange), (1, "#DCCBF2", "#BFA8E0", pflaume))
    o += ell(530, y0+22, 420, 12, "#0F3F44", 0, 'opacity=".5"')
    for i, (n, f, d, z) in enumerate(S):
        X = 236+i*146
        for q in range(n): Y = y0-(q+1)*k; o += rect(X-52, Y+2, 104, k-4, f, 10) + in_form(rect(X-52, Y+2, 104, k-4, "#000", 10), rect(X+30, Y, 30, k, d) + rect(X-52, Y+2, 104, 6, "#FFF", 0, 'opacity=".5"')) + g(z(), X-3, Y+k/2+1, .92)
    o += rect(140, y0, 780, 16, HOLZ_H, 4) + rect(140, y0+12, 780, 12, HOLZ, 4) + linie(f"M150 {y0}V22", "#CFF0E6", 7) + pol([(138, 30), (150, 6), (162, 30)], "#CFF0E6")
    # Raupe schaut oben aus der höchsten Säule
    rx, ry = 236+146, y0-5*k; ra = "".join(kreis(a, b, 13, c) for a, b, c in ((-34, -8, "#7CC268"), (-18, -18, "#8FD07A"), (0, -20, "#7CC268"), (18, -20, "#8FD07A"))) + kreis(36, -28, 17, "#A9DD8F") + kreis(42, -31, 3, "#231A17") + kreis(31, -31, 3, "#231A17") + linie("M31 -22Q37 -18 43 -22", "#2F6B45", 3) + linie("M30 -44L26 -56M42 -44L47 -56", "#2F6B45", 3.5)
    return o + g(ra, rx, ry+3) + licht(260, -160, a=.14)

@bild("kombinatorik", (98, -120, 765, 765))
def kleiderschrank():
    o = grund("#FFD9A8") + "".join(rect(x, -300, 44, 760, "#FFE2BC") for x in range(-160, 1160, 88)) + rect(-200, 462, 1360, 600, "#C98A5A") + rect(-200, 462, 1360, 10, "#DDA574") + "".join(rect(x, 472, 5, 300, "#B87842") for x in range(-100, 1100, 150))
    # Schrank offen
    I, ID = "#2F4A8C", "#263F7A"
    o += ell(480, 512, 420, 20, "#6E432B", 0, 'opacity=".35"') + rect(214, 6, 532, 500, "#4A6FC9", 10) + rect(232, 24, 496, 466, ID, 4) + rect(232, 24, 496, 30, "#1F3468") + pol([(214, 12), (104, 46), (104, 524), (214, 500)], BLAU_H) + pol([(202, 40), (118, 66), (118, 266), (202, 256)], "#8FB6F8") + pol([(202, 276), (118, 290), (118, 498), (202, 478)], "#8FB6F8") + kreis(120+76, 268, 7, GELB) + pol([(746, 12), (856, 46), (856, 524), (746, 500)], BLAU_D) + pol([(758, 40), (842, 66), (842, 266), (758, 256)], "#4A6FC9") + pol([(758, 276), (842, 290), (842, 498), (758, 478)], "#4A6FC9") + kreis(764, 268, 7, GELB)
    o += rect(232, 256, 496, 13, "#4A6FC9") + rect(232, 266, 496, 7, "#1F3468") + "".join(rect(232, y, 496, 9, METALL_D) + rect(232, y+5, 496, 4, "#8C94A0") for y in (40, 284))
    def shirt(x, y, f, d, muster):
        k = pfad(f"M{x-24} {y}Q{x} {y+14} {x+24} {y}L{x+60} {y+20}L{x+47} {y+48}L{x+34} {y+40}V{y+98}H{x-34}V{y+40}L{x-47} {y+48}L{x-60} {y+20}Z", f); return linie(f"M{x} {y+4}V{y-14}C{x} {y-26} {x+14} {y-28} {x+12} {y-18}", METALL, 4) + linie(f"M{x-34} {y+14}L{x} {y-6}L{x+34} {y+14}", HOLZ_H, 6) + k + in_form(k, pfad(f"M{x+16} {y-10}C{x+26} {y+40} {x+18} {y+70} {x+20} {y+100}H{x+80}V{y-10}Z", d)) + muster(x, y+52)
    st = lambda x, y: pol([(x+(20 if i % 2 == 0 else 9)*sin(i*pi/5), y-(20 if i % 2 == 0 else 9)*cos(i*pi/5)) for i in range(10)], GELB)
    ri = lambda x, y: "".join(rect(x-34, y+q, 68, 9, "#FFFDF6") for q in (-14, 8, 30))
    hz = lambda x, y: pfad(f"M{x} {y+20}C{x-30} {y} {x-18} {y-20} {x} {y-6}C{x+18} {y-20} {x+30} {y} {x} {y+20}Z", ROT)
    lang = lambda x, y: (lambda k: k + in_form(k, rect(x+14, y, 40, 100, "#C98A2E") + rect(x-40, y, 80, 9, "#C98A2E")))(pfad(f"M{x-32} {y}H{x+32}L{x+34} {y+86}H{x+7}L{x} {y+30}L{x-7} {y+86}H{x-34}Z", "#F2B94E"))
    kurz = lambda x, y: (lambda k: k + in_form(k, rect(x+14, y, 40, 100, "#5F9E93") + rect(x-46, y, 92, 9, "#5F9E93")))(pfad(f"M{x-32} {y}H{x+32}L{x+42} {y+50}H{x+6}L{x} {y+26}L{x-6} {y+50}H{x-42}Z", "#8FD3C6"))
    # Spalten: 3 Hemden, Zeilen: 2 Hosen, zusammen alle 6
    for zeile, hose in ((66, lang), (310, kurz)):
        for x, f, d, mu in ((318, ROT, ROT_D, st), (480, GRUEN, GRUEN_D, ri), (642, "#FFF3DC", "#E3CDA0", hz)): o += hose(x, zeile+94) + shirt(x, zeile, f, d, mu)
    # Katze schläft unten im Schrank
    ka = pfad("M-62 0C-66 -40 -20 -50 20 -44C52 -38 66 -20 60 0Z", "#8C94A0") + linie("M56 -6C70 4 20 6 -4 -4", "#6F7784", 11) + pfad("M-76 -14L-78 -46L-62 -36H-46L-32 -46L-32 -14C-38 0 -70 0 -76 -14Z", "#A9B0BC") + linie("M-67 -20q5 4 9 0M-50 -20q5 4 9 0", "#2E2730", 3) + pol([(-57, -12), (-51, -12), (-54, -8)], ROT_H)
    return o + g(ka, 600, 490, .9) + "".join(rect(x, 474, 40, 14, f, 6) + rect(x+4, 462, 22, 16, f, 6) for x, f in ((262, ROT), (312, ROT))) + licht(90, -140, a=.24)
