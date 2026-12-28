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

# ---------- Helfer nur für den Schulgarten ----------
def himmel(*f):
    d, v = verlauf([(i/(len(f)-1), c, 1) for i, c in enumerate(f)]); return d + rect(-20, -20, B+40, H+40, v)
def vorlage(inhalt):
    """einmal zeichnen, oft stempeln: gibt (defs, stempel(x, y, s, w)) zurück"""
    i = neu_id()
    def st(x, y, s=1, w=0, sy=None): return f'<use href="#{i}" transform="translate({r_(float(x))} {r_(float(y))})' + (f' rotate({r_(float(w))})' if w else "") + (f' scale({round(s, 2)} {round(abs(s) if sy is None else sy, 2)})' if s != 1 or sy else "") + '"/>'
    return f'<defs><g id="{i}">{inhalt}</g></defs>', st
def strahlen(r, n, f, f2, mitte=GELB, mitte2=GELB_D, br=None, rm=.36):
    """Korbblüte von oben, Mitte (0, 0): Zungenblüten, rechts unten im Schatten"""
    br = br or r*.17; o = ""
    for i in range(n):
        a = 360*i/n; c = f if cos(math.radians(a-225)) > -.35 else f2; o += ell(r*.62*cos(math.radians(a)), r*.62*sin(math.radians(a)), r*.4, br, c, a)
    m = kreis(0, 0, r*rm, mitte); return o + m + in_form(m, kreis(r*.16, r*.16, r*rm, mitte2) + kreis(-r*.1, -r*.1, r*rm*.75, mitte))
def topf(x, y, b, h, f="#D9774A", f2="#B95A33"):
    """Tontopf, Mitte unten (x, y)"""
    k = pfad(f"M{-b*.5} {-h}H{b*.5}L{b*.36} 0H{-b*.36}Z", f); return g(k + in_form(k, pfad(f"M{b*.12} {-h}H{b}V0H{b*.08}Z", f2)) + rect(-b*.56, -h-4, b*1.12, h*.24, f, 5) + rect(b*.12, -h-4, b*.44, h*.24, f2, 5) + rect(-b*.5, -h+h*.2, b, 5, "#7A3418", 0, 'opacity=".25"'), x, y)
def giesskanne(x, y, s=1, f=TUERKIS, f2=TUERKIS_D, fh="#5FB3B0"):
    """Gießkanne, Mitte unten (x, y), Tülle nach rechts"""
    k = pfad("M-72 -132H60L70 0H-82Z", f)
    o = linie("M-60 -118C-150 -140 -150 -20 -76 -26", f2, 15) + pfad("M56 -46L150 -152L166 -140L64 -10Z", f2) + pfad("M56 -46L150 -152L157 -147L60 -30Z", f) + pfad("M132 -160L182 -118L190 -130L146 -172Z", fh) + pfad("M146 -172L190 -130C196 -146 166 -180 146 -172Z", f2)
    o += linie("M-50 -128C-40 -206 40 -206 48 -128", f, 15) + linie("M-49 -140C-36 -200 20 -202 38 -166", fh, 4) + ell(-6, -132, 66, 13, f2) + ell(-6, -130, 56, 8, "#123F44") + k + in_form(k, rect(18, -140, 80, 150, f2) + rect(-58, -112, 13, 86, fh, 6)) + rect(-84, -14, 156, 14, f2, 6) + rect(-76, -104, 140, 7, f2, 3)
    return g(o, x, y, s)
def schmetterling(x, y, s=1, f=ORANGE, f2=ORANGE_D, w=0):
    fl = pfad("M0 0C-10 -46 -62 -64 -66 -34C-68 -8 -34 2 0 0Z", f) + pfad("M0 0C-30 2 -54 18 -42 36C-28 50 -6 26 0 0Z", f2) + ell(-46, -34, 8, 8, CREME) + ell(-30, 22, 6, 6, CREME)
    fr = pfad("M0 0C10 -46 62 -64 66 -34C68 -8 34 2 0 0Z", f2) + pfad("M0 0C30 2 54 18 42 36C28 50 6 26 0 0Z", "#B9520E" if f2 == ORANGE_D else f2) + ell(46, -34, 8, 8, SAND) + ell(30, 22, 6, 6, SAND)
    return g(fl + fr + linie("M-2 -22C-8 -36 -14 -42 -20 -44M2 -22C8 -36 14 -42 20 -44", "#3A2618", 2.5) + ell(0, 2, 5, 24, "#3A2618"), x, y, s, w)
def bretter(farben, breit=96, naht="#8E5A2F"):
    o = ""
    for i in range(0, B//breit+1): o += rect(i*breit, 0, breit+1, H, farben[i % len(farben)]) + rect(i*breit, 0, 4, H, naht, 0, 'opacity=".55"') + linie(f"M{i*breit+34} {60+i*37%90}C{i*breit+44} 200 {i*breit+24} 330 {i*breit+38} 460M{i*breit+66} {120+i*53%120}C{i*breit+60} 220 {i*breit+76} 300 {i*breit+68} 400", naht, 3, 'opacity=".22"')
    return o

@bild("gartengeraete", (236, 0, 500, 540))
def geraete():
    o = bretter(["#D79B62", "#CE9058", "#DBA26A"]) + rect(0, 462, B, 78, "#8F5C33") + rect(0, 462, B, 9, "#6E431F") + "".join(rect(x, 471, 4, 70, "#6E431F", 0, 'opacity=".5"') for x in (150, 380, 610, 840))
    # Fenster mit Garten
    f = rect(770, 60, 160, 190, "#CFE7F2"); o += rect(756, 46, 188, 220, "#7A4B28", 6) + f + in_form(f, kreis(820, 110, 26, "#FFE08A") + g(huegel(200, "#A9C95A", 14) + huegel(232, "#7FAA45", 10, 2)) + laubbaum(890, 232, .5, "#6FA44A", "#4E8339", "#93C262")) + rect(845, 60, 10, 190, "#7A4B28") + rect(770, 150, 160, 10, "#7A4B28") + rect(746, 262, 208, 16, "#5F3A1D", 4)
    # Spinnennetz in der Ecke
    o += linie("M0 0L128 34M0 0L96 88M0 0L36 124M0 54Q26 50 54 50Q58 22 74 20M0 88Q40 78 74 68Q88 40 104 28M0 0", "#FFF3DC", 2.5, 'opacity=".75"') + linie("M74 68V112", "#FFF3DC", 2) + kreis(74, 120, 9, "#3A2618") + kreis(74, 109, 5, "#3A2618") + linie("M68 116L54 108M67 121L52 122M68 126L56 136M80 116L94 108M81 121L96 122M80 126L92 136", "#3A2618", 2.5)
    # Leiste mit Holznägeln
    o += rect(204, 74, 500, 12, "#6E431F", 0, 'opacity=".35"') + rect(200, 54, 500, 26, "#9A6233", 5) + rect(200, 54, 500, 8, "#B97A45", 4)
    def hang(x, stiel, kopf, sh, w=0):
        return g(g(f'<g opacity=".26">{sh}</g>', 15, 13) + stiel + kopf + kreis(0, -2, 9, "#6E431F") + kreis(-2, -4, 6, "#E2B07A"), x, 74, 1, w)
    st = lambda l, f=HOLZ_H, d="#D29A5C": rect(-9, 8, 18, l, f, 6) + rect(2, 8, 7, l, d, 4)
    # Spaten: D-Griff, Stiel, Blatt
    d_g = pfad("M-32 0Q-34 -12 -22 -12H22Q34 -12 32 0L10 44H-10Z M-17 2L-3 30H3L17 2Z", ROT, 'fill-rule="evenodd"') + pfad("M0 -12H22Q34 -12 32 0L10 44H0V30H3L17 2H0Z", ROT_D)
    bl = pfad("M-46 262H46V340C46 372 22 388 0 400C-22 388 -46 372 -46 340Z", METALL); bl += in_form(bl, rect(6, 250, 60, 160, METALL_D) + rect(-34, 274, 8, 70, "#FFFFFF", 4)) + rect(-50, 256, 100, 11, "#9FABB5", 4) + pfad("M-13 226H13L8 300H-8Z", "#9FABB5")
    o += hang(302, st(240) + d_g, bl, rect(-9, 0, 18, 260, "#000") + "<path d='M-32 0Q0 -30 32 0L10 44H-10ZM-46 262H46V340C46 372 22 388 0 400C-22 388 -46 372 -46 340Z'/>")
    # Rechen
    zi = "".join(pfad(f"M{x-5} 322H{x+5}L{x+2} 368H{x-2}Z", "#4C5B72" if x > 0 else "#5E6F88") for x in range(-66, 67, 22))
    o += hang(414, st(296), zi + pfad("M-10 280H10L40 312H-40Z", "#4C5B72") + rect(-76, 306, 152, 20, "#5E6F88", 6) + rect(0, 306, 76, 20, "#4C5B72", 6) + rect(-70, 309, 60, 5, "#8FA0B8", 2), rect(-9, 0, 18, 310, "#000") + rect(-76, 306, 152, 20, "#000") + rect(-66, 322, 132, 44, "#1B2440", 0, 'opacity=".5"'))
    # Grabegabel mit T-Griff und vier Zinken
    ga = linie("M-42 384V290Q-42 276 -28 276H28Q42 276 42 290V384M-14 390V280M14 390V280", METALL_D, 10) + linie("M-44 378V290Q-44 274 -28 274H0M-16 384V280", METALL, 4) + pfad("M-12 224H12L8 282H-8Z", "#9FABB5")
    o += hang(518, st(236) + rect(-34, -12, 68, 22, GRUEN, 10) + rect(2, -12, 32, 22, GRUEN_D, 10), ga, rect(-9, 0, 18, 270, "#000") + linie("M-42 384V276H42V384M-14 390V280M14 390V280", "#000", 10))
    # Handschuhe an der Wäscheklammer
    hs = pfad("M-30 0H28V34C36 40 46 34 50 24C58 16 68 28 62 40C54 60 40 64 33 74C34 92 34 100 31 110C28 118 19 117 18 109L17 84L15 119C14 129 2 129 1 119L0 86L-4 119C-5 128 -16 127 -16 118L-16 84L-21 108C-23 117 -34 115 -34 106C-35 80 -34 40 -30 0Z", GELB)
    o += f'<g opacity=".25">{g(hs.replace(GELB, "#1B2440"), 658, 100, .95, 6)}</g>' + g(hs + in_form(hs, pfad("M6 -4C16 40 4 90 10 140H80V-4Z", GELB_D)) + rect(-34, -4, 66, 18, ORANGE_D, 5) + "".join(kreis(a, b, 4, ORANGE_D) for a, b in ((-14, 44), (4, 52), (-12, 66), (8, 74), (20, 52))), 648, 88, .95, 6) + rect(642, 60, 13, 40, HOLZ_H, 3)
    # Vorn: Stiefel, Gießkanne, Tontöpfe mit Handschaufel
    def stiefel(x, f, d): 
        k = pfad("M-32 -150H30L28 -56C40 -44 74 -44 80 -16V0H-36C-40 -40 -30 -90 -32 -150Z", f); return g(k + in_form(k, pfad("M4 -160H90V10H50C40 -30 6 -40 4 -80Z", d) + rect(-60, -10, 160, 12, "#1F2C3F")) + ell(-1, -150, 31, 9, "#1F2C3F") + rect(-31, -138, 60, 9, CREME, 3), x, 508)
    o += schatten(150, 508, 130, 12, "#2A1408", .4) + stiefel(112, BLAU, BLAU_D) + stiefel(168, BLAU, BLAU_D)
    o += schatten(700, 512, 130, 14, "#2A1408", .4) + giesskanne(676, 512, 1.06)
    o += schatten(868, 510, 80, 11, "#2A1408", .4) + g(rect(-7, -70, 14, 80, ROT, 7) + rect(1, -70, 6, 80, ROT_D, 4) + rect(-4, 0, 8, 40, METALL_D), 872, 400, 1, 16) + topf(866, 508, 92, 72) + topf(866, 474, 92, 72)
    return o + licht(700, -60, a=.32, breit=260) 

@bild("gaertnern-ohne-garten", (322, 20, 500, 520))
def balkon():
    o = himmel("#F98F6B", "#FDB87C", "#FFE2A0", "#FFE9B8") + schein(330, 250, 300, "#FFF3C4", .9) + kreis(330, 250, 70, "#FFF0B4") + wolke(150, 90, 1, "#FFD3B0", .8) + wolke(640, 60, .8, "#FFD3B0", .8) + wolke(860, 150, 1.1, "#FFDDB6", .7)
    z = random.Random(8)
    def stadt(y, f, f2, fe, saat, mi, ma):
        z.seed(saat); x = -20; t = ""
        while x < 970:
            b = z.randint(54, 96); h = z.randint(mi, ma); t += rect(x, y-h, b, h+300, f) + rect(x+b*.66, y-h, b*.34, h+300, f2)
            t += {0: pfad(f"M{x-4} {y-h}L{x+b/2} {y-h-34}L{x+b+4} {y-h}Z", f2), 1: rect(x+10, y-h-14, 16, 16, f2), 2: ""}[z.randint(0, 2)]
            if fe: t += "".join(rect(x+10+i*20, y-h+16+j*26, 10, 14, "#FFE9A6" if z.random() < .55 else f2, 2) for i in range(int((b-14)//20)) for j in range(5))
            x += b + z.choice((0, 0, 6))
        return t
    o += stadt(330, "#F0976F", "#E38A66", 0, 3, 40, 130) + pfad("M716 330V170L742 96L768 170V330Z", "#D9775E") + pfad("M742 96L768 170V330H742Z", "#C96853") + kreis(742, 200, 13, "#FFE9A6") + linie("M742 96V76M735 84H749", "#C96853", 4) + stadt(370, "#A9587A", "#934A6C", 1, 12, 50, 120)
    o += "".join(linie(f"M{x} {y}q8 -8 14 0q8 -8 14 0", "#A9587A", 3.5) for x, y in ((470, 130), (510, 108), (548, 138)))
    # Geländer und Boden
    o += rect(0, 470, B, 70, "#D8A27A") + "".join(rect(x, 478, 4, 62, "#B57F5A") for x in range(40, 960, 120)) + rect(0, 470, B, 8, "#8E5A48")
    o += "".join(rect(x, 300, 9, 176, "#3B2B4F") + rect(x, 300, 3, 176, "#6A5480") for x in range(14, 960, 46)) + rect(0, 440, B, 9, "#3B2B4F") + rect(0, 288, B, 18, "#3B2B4F", 6) + rect(0, 288, B, 6, "#7A6392", 3)
    # Kästen am Geländer: Geranien links, Salat rechts
    kasten = lambda x, b: rect(x, 304, b, 58, "#F4E2C0", 8) + rect(x+b*.7, 304, b*.3, 58, "#DDC69C", 8) + rect(x-5, 300, b+10, 14, CREME, 5) + rect(x-5, 312, b+10, 4, "#7A3418", 0, 'opacity=".2"')
    d, bl = vorlage(kreis(0, 0, 15, GRUEN) + pfad("M0 0L14 -6A15 15 0 0 1 -4 14Z", GRUEN_D)); o += d
    d, ge = vorlage("".join(kreis(a, b, 9, f) for a, b, f in ((-12, 0, ROT_H), (0, -10, ROT_H), (12, 0, ROT_D), (0, 10, ROT_D), (0, 0, ROT)))); o += d
    z.seed(5); o += "".join(bl(x+z.randint(-5, 5), 292-z.randint(0, 24), 1, z.randint(0, 90)) for x in range(40, 212, 13)) + "".join(linie(f"M{x} 290V{y}", GRUEN_D, 4) + ge(x, y, 1.15) for x, y in ((54, 244), (96, 226), (142, 246), (188, 230))) + kasten(28, 196)
    d, sa = vorlage(pfad("M0 0C-44 -2 -50 -34 -34 -38C-30 -58 -8 -50 0 -44C8 -58 32 -58 34 -38C50 -34 44 -2 0 0Z", "#8CC152") + pfad("M0 0C-22 -8 -24 -30 -12 -34C0 -44 20 -36 20 -24C24 -10 12 -2 0 0Z", "#B5DB76") + linie("M0 0V-24M0 -8L-24 -24M0 -8L24 -24", "#DDEFB0", 3)); o += d + "".join(sa(x, 306, 1) for x in (690, 752, 814)) + kasten(650, 206)
    # Tomate im großen Kübel
    o += schatten(470, 512, 116, 13, "#4A1D2A", .35) + rect(464, 70, 9, 380, "#E9C08A", 4) + linie("M462 440C452 360 484 300 464 230C454 180 476 140 466 104", "#5E9A3A", 12)
    tb = "".join(blatt(x, y, l, 15, w, GRUEN, GRUEN_D) for x, y, l, w in ((18, 0, 38, -58), (18, 0, 38, 58), (46, 0, 36, -50), (46, 0, 36, 50), (62, 0, 46, 0))) + linie("M0 0H70", GRUEN_D, 5)
    d, to = vorlage(tb); o += d + "".join(to(x, y, s, w) for x, y, s, w in ((464, 112, .8, -60), (464, 116, .8, -124), (468, 160, 1.1, -18), (462, 170, 1.1, -166), (470, 232, 1.25, -10), (460, 226, 1.25, 188), (478, 312, 1.3, -14), (462, 306, 1.3, 194), (474, 376, 1.1, 8), (460, 380, 1.1, 172)))
    def tomate(x, y, r, f=ROT, f2=ROT_D):
        k = ell(0, 0, r, r*.9, f); return g(k + in_form(k, ell(r*.5, r*.35, r*.95, r, f2)) + ell(-r*.4, -r*.4, r*.22, r*.13, "#FFD3C4", -30) + "".join(blatt(0, -r*.82, r*.62, r*.15, w, GRUEN_D, None) for w in (10, 60, 120, 170, 270)), x, y)
    for x, y, r, f in ((520, 206, 21, 0), (548, 226, 19, 0), (404, 262, 24, 0), (434, 284, 20, 1), (526, 292, 25, 0), (560, 316, 21, 2), (406, 356, 24, 0), (522, 372, 22, 0)): o += linie(f"M{x} {y-r}q4 -14 -6 -24", "#5E9A3A", 5) + tomate(x, y, r, *((ROT, ROT_D), (ORANGE, ORANGE_D), ("#B9CC55", "#93AC3C"))[f])
    o += ell(470, 412, 74, 10, ERDE_D) + topf(470, 512, 160, 100)
    # Kartoffeln im Eimer
    k = pfad("M-72 -112H72L58 0H-58Z", BLAU); o += schatten(700, 512, 100, 12, "#4A1D2A", .35)
    d, kb = vorlage("".join(blatt(x, y, 32, 12, w, "#5DA85A", "#3C8048") for x, y, w in ((14, 0, -62), (14, 0, 62), (34, 0, -50), (34, 0, 50), (48, 0, 0))) + linie("M0 0H50", "#3C8048", 5)); o += d
    o += "".join(linie(f"M{700+a*.4} 404Q{700+a*.6} 360 {700+a} {h}", "#3C8048", 8) for a, h in ((-44, 344), (0, 322), (46, 346))) + "".join(kb(x, y, s, w) for x, y, s, w in ((656, 350, .95, -130), (654, 366, 1, 172), (660, 384, .9, 200), (698, 326, 1, -66), (698, 330, 1, -122), (700, 356, .9, -20), (744, 350, .95, -50), (746, 364, 1, 4), (740, 386, .9, 16), (700, 372, .9, 150)))
    o += "".join(g("".join(ell(9*cos(a*pi*.4), 9*sin(a*pi*.4), 8, 6, "#FFFFFF" if a < 3 else "#E9E2F2", a*72) for a in range(5)) + kreis(0, 0, 5, GELB), x, y) for x, y in ((690, 306), (714, 296), (648, 330), (752, 326)))
    o += g(ell(0, -112, 72, 11, ERDE_D) + k + in_form(k, rect(18, -120, 80, 130, BLAU_D) + rect(-54, -96, 11, 70, BLAU_H, 5)) + rect(-77, -120, 154, 15, BLAU, 6) + rect(14, -120, 63, 15, BLAU_D, 6) + linie("M-72 -104C-60 -20 60 -20 72 -104", METALL, 5), 700, 512)
    kar = lambda x, y, w, s=1: g(ell(0, 0, 25, 17, "#E3B873") + in_form(ell(0, 0, 25, 17, "#000"), ell(8, 10, 26, 16, "#C8965A")) + ell(-8, -6, 3, 1.8, "#A87440") + ell(6, 0, 3, 1.8, "#A87440") + ell(-10, 4, 3, 1.8, "#A87440"), x, y, s, w)
    o += schatten(616, 520, 46, 7, "#4A1D2A", .35) + kar(598, 508, 12) + kar(634, 512, -14, .85) + kar(616, 492, -6, .8)
    # Katze schläft
    ka = ell(0, -30, 78, 34, "#5C4A6E") + ell(20, -20, 60, 24, "#463757") + pfad("M-92 -40L-84 -72L-66 -56H-52L-36 -70L-32 -36C-32 -8 -92 -8 -92 -40Z", "#6A567E") + pfad("M-82 -58L-81 -66L-74 -58ZM-40 -56L-39 -63L-48 -56Z", "#F0A08C") + linie("M-82 -34q6 5 12 0M-54 -34q6 5 12 0", "#1F1730", 3) + pfad("M-66 -28H-58L-62 -23Z", "#F0A08C") + linie("M76 -24C98 -2 40 6 -30 -4", "#6A567E", 15) + linie("M-20 -56q8 6 6 14M4 -62q8 6 6 14M28 -58q8 6 6 14", "#463757", 6)
    o += schatten(250, 516, 100, 9, "#4A1D2A", .35) + g(ka, 258, 516)
    # Ampel mit Erdbeeren
    o += linie("M868 -10L826 84M868 -10L914 84", "#E9C08A", 5) + "".join(bl(x, y, 1.15, x) for x, y in ((834, 80), (852, 70), (872, 66), (892, 72), (908, 82), (822, 96), (918, 98)))
    k = pfad("M812 88H926C924 140 900 164 869 164C838 164 814 140 812 88Z", "#C28449"); o += k + in_form(k, rect(884, 80, 60, 100, "#A5672F") + linie("M800 112H940M800 136H940", "#8A5030", 4))
    erd = lambda x, y, s=1: linie(f"M{x} {y-14*s}q2 -18 -4 -34", "#5E9A3A", 4) + g(pfad("M-14 -10C-10 -20 10 -20 14 -10C16 4 6 18 0 22C-6 18 -16 4 -14 -10Z", ROT) + pfad("M2 -17C10 -18 13 -14 14 -10C16 4 6 18 0 22C6 8 6 -6 2 -17Z", ROT_D) + "".join(kreis(a, b, 1.7, GELB_H) for a, b in ((-7, -4), (1, -7), (-3, 5), (6, 2), (1, 12))) + pfad("M-14 -12L-6 -18L0 -24L6 -18L14 -12L4 -12L0 -6L-4 -12Z", GRUEN), x, y, s)
    return o + erd(830, 136) + erd(862, 122, 1.1) + erd(904, 142) 

@bild("kletterpflanzen", (205, 0, 550, 540))
def kletterpflanzen():
    o = himmel("#BFE3E4", "#E3F0BE", "#F6F3C2") + schein(480, 250, 420, "#FFF7D0", .9) + wolke(130, 90, 1) + wolke(840, 70, .8) + huegel(330, F2, 40, 1) + laubbaum(70, 350, .8, "#8DB552", "#6F9A3E", "#A9CB6A") + laubbaum(900, 346, 1, "#8DB552", "#6F9A3E", "#A9CB6A") + tanne(820, 336, .6, "#93B94F", "#7AA33E") + huegel(390, F3, 24, 3) + pfad("M0 452C240 424 700 424 960 456V540H0Z", "#7FAA45")
    o += schatten(480, 494, 300, 26, "#2C4413", .35)
    # Inneres des Tipis
    o += pfad("M480 70L250 486H710Z", "#3D6B2C") + pfad("M480 150L392 492H568Z", "#274A20")
    # Kind schaut heraus
    o += g(ell(0, 0, 128, 26, "#1B3517"), 480, 490) + mensch(478, 474, .86, 3, "schwarz", "locken", (GELB, GELB_D), ((-62, -20, -26, 24), (62, -20, 26, 24)), blick=.4)
    o += ell(480, 512, 150, 26, "#7FAA45")
    d1, bb = vorlage("".join(g(pfad("M0 0C-20 4 -36 -10 -28 -28C-22 -44 -6 -50 0 -64C6 -50 22 -44 28 -28C36 -10 20 4 0 0Z", GRUEN) + pfad("M0 0C20 4 36 -10 28 -28C22 -44 6 -50 0 -64Z", GRUEN_D), x, y, s, w) for x, y, s, w in ((-9, 4, .8, -78), (9, 4, .8, 78), (0, -6, .95, 0))))
    d2, bh = vorlage("".join(g(pfad("M0 0C-20 4 -36 -10 -28 -28C-22 -44 -6 -50 0 -64C6 -50 22 -44 28 -28C36 -10 20 4 0 0Z", "#63BD74") + pfad("M0 0C20 4 36 -10 28 -28C22 -44 6 -50 0 -64Z", GRUEN), x, y, s, w) for x, y, s, w in ((-9, 4, .8, -78), (9, 4, .8, 78), (0, -6, .95, 0))))
    d3, ro = vorlage(linie("M0 0C4 -20 2 -40 6 -58", "#6FA94A", 4) + "".join(g(ell(-5, 0, 10, 8, ROT, -20) + ell(6, 1, 9, 7, ROT_D, 25) + ell(0, 5, 6, 5, ROT_H), x, y) for x, y in ((-8, -14), (14, -22), (-6, -32), (13, -42), (4, -58))))
    d4, hu = vorlage(pfad("M-6 0C-12 30 -8 60 4 84C12 60 12 30 6 0Z", "#8CC152") + pfad("M2 0C6 30 6 60 4 84C12 60 12 30 6 0Z", "#6CA23A") + linie("M-1 16V18M0 34V36M2 52V54", "#B5DB76", 6))
    o += d1 + d2 + d3 + d4; z = random.Random(4)
    # Stangen: unten breit, oben zusammengebunden, Spitzen ragen über den Knoten. Ranken winden sich nach rechts oben (Rechtsschraube).
    stangen = ((-268, 484), (-176, 500), (-96, 512), (96, 512), (176, 500), (268, 484))
    P = lambda dx, y1, t: (480 + dx*t, 78 + (y1-78)*t)
    for dx, y1 in stangen:
        o += linie(f"M{r_(480-dx*.11)} 32L{480+dx} {y1}", HOLZ_D, 15) + linie(f"M{r_(477-dx*.11)} 32L{477+dx} {y1}", "#D9A066", 7)
        for i in range(2, 25):
            x, y = P(dx, y1, i/25+.02); o += linie(f"M{r_(x-9)} {r_(y+6)}Q{r_(x+2)} {r_(y+2)} {r_(x+9)} {r_(y-8)}", "#8CC63F", 6.5)
    for dx, y1 in stangen:
        innen = abs(dx) < 100
        for i in range(1, 12):
            if innen and i in (6, 8, 10): continue
            t = i/13+z.uniform(-.015, .015); x, y = P(dx, y1, t); se = 1 if (i % 2) else -1
            if innen: se = 1 if dx > 0 else -1
            w = se*z.randint(48, 100); q = (.5 + .36*t) * (.74 if innen else 1); o += (bh if (x < 470) == (z.random() < .75) else bb)(x+se*8, y, q, w)
            if i in ((2, 5) if innen else (3, 6, 9, 11)): o += ro(x-se*4, y+10, .75+.3*t, -se*z.randint(20, 46))
            if i in (5, 8) and not innen: o += hu(x+se*20, y+6, .62)
    o += "".join(bb(480+a, 104+b, .6, w) for a, b, w in ((-10, 0, -70), (12, 4, 70))) + bh(478, 92, .6, 0) + linie("M462 72L498 82M462 84L498 70M463 78H498", "#F4E2C0", 5) + linie("M480 66C470 50 486 40 478 20C476 12 486 8 490 14", "#7DB33F", 5)
    # Meise auf der Stange
    vo = pfad("M-24 6C-26 -20 -4 -30 10 -22C24 -14 22 12 2 16C-10 18 -22 16 -24 6Z", "#F9D54A") + pfad("M-6 -6C-26 -8 -40 6 -52 20C-34 22 -10 20 4 2Z", BLAU) + pfad("M-22 10L-52 20L-56 28L-28 18Z", BLAU_D) + kreis(12, -20, 14, "#FFFDF6") + pfad("M-2 -24C0 -38 24 -38 26 -24C16 -30 8 -30 -2 -24Z", BLAU) + linie("M0 -20H25", NACHT, 4) + kreis(15, -20, 2.6, NACHT) + pfad("M25 -20L35 -17L25 -14Z", NACHT)
    o += g(linie("M-4 14V26M4 14V26", NACHT, 3) + vo, 508, 34, .9)
    d5, gr = vorlage(gras(0, 0, .7, "#5E8A33")); return o + d5 + "".join(gr(x, y, s) for x, y, s in ((60, 520, 1.4), (170, 536, 1), (330, 540, .9), (640, 540, 1), (800, 530, 1.3), (910, 520, 1))) + blume(130, 536, 70, .7, "#FFFFFF") + blume(860, 540, 80, .7, "#FFFFFF") + blume(30, 540, 60, .7, "#FFFFFF")

def kaefer7(x, y, s=1, w=0):
    """Siebenpunkt von oben, Kopf nach oben: sieben Punkte, einer davon auf der Naht hinter dem Halsschild"""
    S, G_ = "#231C2A", "#3E3446"
    b = "".join(linie(d, S, 11) for d in ("M-70 -50L-122 -78L-140 -112", "M-92 6L-146 6L-172 32", "M-80 62L-128 88L-140 126", "M70 -50L122 -78L140 -112", "M92 6L146 6L172 32", "M80 62L128 88L140 126"))
    b += linie("M-22 -140C-34 -158 -48 -164 -60 -160M22 -140C34 -158 48 -164 60 -160", S, 6) + kreis(-61, -160, 6, S) + kreis(61, -160, 6, S)
    ko = ell(0, -118, 42, 30, S) + ell(-24, -128, 9, 8, "#FFFDF6") + ell(24, -128, 9, 8, "#FFFDF6")
    ha = pfad("M-72 -72C-70 -112 -36 -120 0 -120C36 -120 70 -112 72 -72Z", S); ha += in_form(ha, pfad("M-90 -66L-72 -124L-34 -116C-40 -96 -46 -84 -54 -66Z", "#FFFDF6") + pfad("M90 -66L72 -124L34 -116C40 -96 46 -84 54 -66Z", "#EDE3D8"))
    f = pfad("M0 -88C70 -88 104 -46 104 14C104 82 56 122 0 126C-56 122 -104 82 -104 14C-104 -46 -70 -88 0 -88Z", ROT)
    pu = ell(0, -62, 21, 17, S) + "".join(ell(a, c, 19, 22, S) for a, c in ((-56, -26), (56, -26), (-40, 40), (40, 40), (-62, 84), (62, 84)))
    f += in_form(f, pfad("M34 -100C70 -20 60 70 10 140H130V-100Z", ROT_D) + pu + linie("M0 -88V126", "#8E2418", 5) + pfad("M-74 -40C-92 -10 -90 30 -76 56C-86 20 -84 -10 -62 -44Z", "#FFC2B2", 'opacity=".9"') + ell(-40, -66, 16, 7, "#FFC2B2", -24))
    return g(b + ko + ha + f, x, y, s, w)

@bild("nuetzlinge", (250, 0, 540, 540))
def nuetzlinge():
    o = himmel("#8CC46A", "#3F8F55", "#1F6348") + schein(190, 60, 420, "#F3F7B0", .75)
    z = random.Random(3); o += "".join(kreis(x, y, r, f, f'opacity="{a}"') for x, y, r, f, a in ((90, 380, 90, "#A9D07A", .18), (250, 470, 60, "#F9D54A", .16), (880, 120, 100, "#A9D07A", .14), (760, 470, 80, "#F9D54A", .1), (330, 90, 46, "#FFF6C8", .22), (640, 60, 34, "#FFF6C8", .18), (60, 150, 40, "#FFF6C8", .2), (900, 330, 50, "#A9D07A", .14)))
    def gb(x, y, l, b, w, f, f2, ad):
        """großes Blatt mit Adern"""
        s = pfad(f"M0 0C{l*.2} {-b} {l*.7} {-b} {l} 0C{l*.7} {b} {l*.2} {b} 0 0Z", f); s += in_form(s, pfad(f"M0 0H{l}V{b}H0Z", f2) + "".join(linie(f"M{r_(l*t)} 0L{r_(l*(t+.16))} {-b*.8}M{r_(l*t)} 0L{r_(l*(t+.16))} {b*.8}", ad, 4) for t in (.12, .26, .4, .54, .68)) + linie(f"M0 0H{l*.96}", ad, 6)); return g(s, x, y, 1, w)
    o += gb(560, 250, 400, 120, -22, "#3FA36C", "#24745A", "#63BD86") + gb(330, 420, 330, 104, 158, "#4FAE5E", "#2B7F55", "#7CCB7E")
    # Stängel von unten links nach oben rechts
    o += linie("M190 590C330 440 470 330 640 -40", "#5E9A3A", 58) + linie("M176 580C316 430 456 320 626 -40", "#93C75A", 20) + linie("M208 600C350 450 490 340 660 -40", "#457C2C", 14)
    o += pfad("M700 600C720 500 820 440 990 430V600Z", "#174F3C") + pfad("M-20 -20H170C130 60 60 90 -20 96Z", "#174F3C") + pfad("M-20 -20H90C60 30 20 50 -20 56Z", "#1F6348")
    # Blattläuse, dahinter der Marienkäfer
    def laus(x, y, s, w, f="#C9E27A", f2="#9DBF4A"):
        k = pfad("M0 -26C14 -26 24 -4 22 12C20 28 -20 28 -22 12C-24 -4 -14 -26 0 -26Z", f); return g("".join(linie(d, "#5F7F2C", 3) for d in ("M-14 -10L-30 -20", "M-18 2L-36 2", "M-16 12L-32 24", "M14 -10L30 -20", "M18 2L36 2", "M16 12L32 24", "M-4 -24C-10 -40 -20 -46 -28 -46", "M4 -24C10 -40 20 -46 28 -46")) + linie("M-11 18L-16 32M11 18L16 32", "#5F7F2C", 4) + k + in_form(k, pfad("M6 -30C14 0 10 20 0 30H40V-30Z", f2)) + kreis(-8, -17, 2.6, "#3A2618") + kreis(8, -17, 2.6, "#3A2618") + ell(-9, 0, 4, 8, "#EEF7C0", 14), x, y, s, w)
    o += "".join(laus(*a) for a in ((566, 122, .95, 205), (604, 84, .85, 190), (598, 26, .9, 212), (548, 176, .7, 230), (632, 40, .7, 160), (632, 128, .72, 120)))
    o += g(ell(0, 0, 150, 132, "#0F3A2A", 0, 'opacity=".32"'), 452, 330, 1, 30) + kaefer7(428, 304, 1.16, 33)
    # Florfliege auf dem Blatt und ihre Eier an Fäden
    fl = lambda w, s, a: g(pfad("M0 0C30 -34 120 -40 168 -14C172 6 110 26 0 0Z", "#E8F8DC", f'opacity="{a}"') + linie("M6 -2C60 -14 120 -18 164 -10M20 -12C60 -28 110 -30 150 -22M20 2C70 8 110 6 146 -2M50 -24L60 6M80 -30L92 6M110 -30L122 2M138 -26L146 -2", "#7DBB5C", 2.5), 0, 0, s, w)
    ff = linie("M-8 0C-60 -36 -100 -34 -140 -56M-8 -2C-56 -48 -96 -56 -124 -86", "#B9DC74", 3) + linie("M10 8L-6 40M26 10L22 44M40 8L56 40", "#6FA94A", 4) + fl(16, .95, .55) + pfad("M0 -10C40 -14 110 -4 140 10C100 16 40 14 0 10Z", "#A9D65C") + pfad("M0 0C40 2 100 8 140 10C100 16 40 14 0 10Z", "#7FB53C") + fl(-6, 1.08, .8) + ell(-8, 0, 17, 14, "#B9DC74") + kreis(-14, -6, 7.5, GELB) + kreis(-16, -8, 2.5, "#FFFDF6")
    o += g(ell(80, 40, 100, 12, "#0F3A2A", 0, 'opacity=".25"') + ff, 742, 142, 1, -14)
    o += "".join(linie(f"M{x} {y}q{a} 24 {a*.4} {l}", "#E9F6D8", 2.2) + ell(x+a*.4, y+l+6, 5, 8, "#F4FBE4") for x, y, a, l in ((760, 268, 6, 62), (786, 262, -5, 74), (812, 254, 6, 60), (838, 244, -4, 70)))
    return o

@bild("lebensraeume-biotope", (250, 0, 530, 540))
def biotope():
    o = himmel("#BFE6EE", "#E4F3D2", "#F4F5C8") + schein(150, 60, 300, "#FFF7D0", .9) + wolke(300, 60, .8) + wolke(720, 50, .7) + huegel(236, F2, 26, 1) + laubbaum(120, 236, .7, "#8DB552", "#6F9A3E", "#A9CB6A") + busch(250, 244, .8, "#8DB552", "#6F9A3E") + tanne(610, 230, .6, "#93B94F", "#7AA33E") + tanne(566, 232, .45, "#93B94F", "#7AA33E") + huegel(262, F3, 10, 2)
    # Schilf und Rohrkolben hinter dem Teich
    kolben = lambda x, y, h, n: linie(f"M{x} {y}Q{x+n*.2} {y-h*.6} {x+n} {y-h}", "#5E8A33", 6) + g(rect(-9, -4, 18, 64, BRAUN, 9) + rect(1, -4, 8, 64, BRAUN_D, 6) + linie("M0 -6V-26", "#8A6A3A", 4), x+n, y-h, 1, n*.18)
    halm = lambda x, y, h, n, f: pfad(f"M{x-7} {y}Q{x+n*.2-4} {y-h*.6} {x+n} {y-h}Q{x+n*.3+8} {y-h*.5} {x+7} {y}Z", f)
    o += "".join(halm(*a) for a in ((306, 320, 190, -40, "#6FA44A"), (330, 320, 230, -14, "#4E8339"), (352, 320, 170, 40, "#6FA44A"), (382, 320, 214, 22, "#4E8339"), (404, 320, 150, 44, "#6FA44A"))) + kolben(342, 320, 236, -26) + kolben(372, 320, 190, 10) + kolben(396, 320, 220, 34)
    # Ufer und Wasser im Schnitt
    o += pfad("M-10 262C90 250 230 262 300 312L330 550H-10Z", "#8DB552") + pfad("M-10 292C90 282 220 292 288 330L340 550H-10Z", ERDE_H) + pfad("M-10 330C80 322 200 340 270 400L340 550H-10Z", ERDE)
    o += pfad("M970 262C880 250 780 262 716 312L690 550H970Z", "#8DB552") + pfad("M970 292C880 282 790 292 730 330L680 550H970Z", ERDE_H) + pfad("M970 330C890 322 800 350 750 400L690 550H970Z", ERDE_D)
    d, v = verlauf([(0, "#7FD0D6", 1), (.35, "#3FA3B4", 1), (1, "#1D5F7C", 1)]); wa = pfad("M282 306H736C730 380 720 440 672 500C600 530 420 530 344 500C296 440 288 380 282 306Z", v)
    o += pfad("M262 300C280 400 290 560 340 560H690C730 560 740 400 756 300L720 306H290Z", "#4E3A2A") + d + wa + in_form(wa, "".join(pfad(f"M{x} 300H{x+b}L{x+b-90} 560H{x-150}Z", "#FFFFFF", 'opacity=".1"') for x, b in ((400, 50), (500, 90), (640, 40))) + ell(520, 536, 260, 50, "#6B5238") + "".join(ell(x, y, a, a*.6, f) for x, y, a, f in ((400, 500, 26, "#9AA3A0"), (446, 512, 18, "#7F8A88"), (640, 500, 30, "#8A9492"), (590, 512, 16, "#A9B1AE")))
        + "".join(linie(f"M{x} 510C{x-20} {510-h*.4} {x+20} {510-h*.7} {x+4} {510-h}", "#2E8B57", 6) + "".join(blatt(x-2, 510-h*t, 24, 6, w, "#58B589", None) for t in (.25, .42, .6, .78, .95) for w in (-30, -150)) for x, h in ((344, 130), (374, 90), (686, 140))))
    o += rect(280, 302, 458, 7, "#D9F4F2", 3, 'opacity=".85"')
    # Bergmolch: blaugraue Seite, orangeroter Bauch
    mo = pfad("M-74 -4C-60 -24 -36 -20 -22 -14C10 -24 50 -18 74 -6C110 -22 150 -8 176 10C140 24 106 20 76 14C44 24 4 22 -22 12C-40 20 -68 14 -74 -4Z", "#4A6FA5"); mo += in_form(mo, pfad("M-70 6C-40 6 0 10 40 8C60 8 80 6 100 10V40H-70Z", ORANGE)) + "".join(kreis(a, b, 2.6, "#243B66") for a, b in ((-30, 0), (-8, -4), (14, -2), (36, -6), (56, 0), (90, 0), (112, -2))) + kreis(-54, -9, 4.5, "#F9D54A") + kreis(-54, -9, 2.4, "#1B1B24")
    mo = linie("M-6 10L-24 32L-36 32M52 10L40 32L28 34", "#38578A", 8) + mo + linie("M-10 6L-2 30L-14 36M56 6L68 28L56 36", "#4A6FA5", 8)
    o += g(mo, 470, 428, .92, -8) + "".join(kreis(x, y, r, "#D9F4F2", 'opacity=".7"') for x, y, r in ((378, 400, 5), (386, 380, 7), (374, 354, 4)))
    # Posthornschnecke
    o += g(ell(4, 22, 36, 8, "#7A3B2A") + kreis(0, 0, 22, "#A5532F") + linie("M0 0C6 -6 12 4 2 10C-12 12 -14 -8 0 -14C18 -14 20 10 6 18", "#D98A5A", 5) + linie("M36 20L44 6", "#7A3B2A", 3), 612, 470)
    # Seerose und Frosch
    pad = lambda x, y, a, w=0: g(ell(0, 5, a, a*.2, "#1D5F5C", 0, 'opacity=".5"') + ell(0, 0, a, a*.2, "#4FAE5E") + pfad(f"M{a*.2} 0L{a} {-a*.1}V{a*.12}Z", "#3A9A9F") + pfad(f"M{-a} 0A{a} {a*.2} 0 0 0 {a} 0Z", "#2B7F55"), x, y)
    o += pad(552, 306, 110) + pad(338, 308, 44) + linie("M668 312C664 380 690 440 664 500", "#2E8B57", 5)
    sr = "".join(g(pfad("M0 0C-14 -18 -10 -42 0 -54C10 -42 14 -18 0 0Z", f), 0, 0, 1, w) for w, f in ((-74, "#F6B6CE"), (74, "#E68BB0"), (-50, "#F9CBDD"), (50, "#F0A3C2"), (-25, "#FCE0EA"), (25, "#F6B6CE"), (0, "#FFF0F6"))) + ell(0, -6, 12, 9, GELB); o += pad(676, 308, 44) + g(sr, 676, 304, .95)
    G1, G2, G3 = "#7CC142", "#4F9A34", "#D6EDA0"
    fr = pfad("M52 -4C100 -4 120 -30 96 -52C80 -66 50 -58 40 -30Z", G2) + pfad("M40 0C90 6 110 -4 124 6C110 14 70 12 40 8Z", G2) + pfad("M-60 -58C-40 -92 10 -88 40 -62C70 -36 74 -8 50 2H-26C-50 -8 -66 -30 -60 -58Z", G1) + pfad("M-58 -46C-40 -34 -16 -30 -2 -34C6 -16 0 0 -16 2H-26C-50 -8 -62 -26 -58 -46Z", G3)
    fr += pfad("M44 2C20 -4 24 -46 56 -46C88 -44 94 -8 64 4Z", G1) + pfad("M64 4C50 -4 60 -36 80 -38C92 -20 84 -4 64 4Z", G2) + linie("M-14 -24C-10 -10 -20 -4 -22 4M-22 4H-44M-22 4L-38 11", G2, 11) + linie("M20 -70C44 -56 58 -40 66 -26", "#C6E88A", 5)
    fr += pfad("M-108 -62C-110 -86 -70 -100 -40 -90C-20 -82 -22 -54 -40 -46C-64 -38 -104 -44 -108 -62Z", G1) + pfad("M-107 -58C-90 -52 -60 -52 -36 -62C-34 -50 -40 -46 -44 -45C-66 -38 -100 -44 -107 -58Z", G3) + linie("M-106 -60C-88 -52 -62 -52 -38 -64", "#3A7527", 4) + kreis(-62, -94, 17, G1) + kreis(-64, -96, 11, "#F9D54A") + ell(-65, -96, 7, 4.5, "#1B1B24") + kreis(-68, -99, 2.4, "#fff") + kreis(-100, -72, 2, "#3A7527")
    o += g(fr, 560, 304, 1.1)
    # Libelle (Azurjungfer): vier Flügel, langer Hinterleib
    li = "".join(g(pfad("M0 0C10 -30 20 -96 4 -128C-14 -120 -16 -40 0 0Z", "#FFFFFF", 'opacity=".72"') + linie("M0 -4C4 -40 4 -90 0 -120", "#8FC1D6", 2) + rect(-3, -118, 7, 10, "#3B5FB8", 2), x, 0, 1, w) for x, w in ((10, 40), (-6, 22), (10, -34), (-6, -14)))
    li += linie("M0 0L140 26", "#3B7FD0", 9) + "".join(rect(a, a*.186-5, 5, 11, NACHT_D, 0) for a in (40, 66, 92, 118)) + ell(0, 0, 22, 12, "#4F9BE8", 10) + ell(4, 4, 18, 6, BLAU_D, 10) + kreis(-24, -5, 10, "#4F9BE8") + kreis(-28, -10, 7, NACHT) + kreis(-22, 2, 6, NACHT_D) + kreis(-30, -12, 2, "#fff")
    o += g(li, 480, 150, 1.12, -8)
    # Trockenmauer mit Zauneidechse, davor Fetthenne
    z = random.Random(6); y = 268
    for rh in (40, 38, 34, 30, 34):
        x = 786 + z.randint(-6, 8) + (268-y)*.12; y -= rh
        while x < 965: b = z.randint(46, 84); c = z.choice(("#C9BFAE", "#B9AE9C", "#D6CDBD")); o += rect(x+2, y+4, b, rh, "#5F5648", 9) + rect(x, y, b, rh-3, c, 9) + rect(x+4, y+rh*.62, b-8, rh*.26, "#8E8371", 5, 'opacity=".55"') + rect(x+8, y+5, b*.4, 5, "#EFE8DA", 3); x += b+4
    o += "".join(blatt(x, yy, 16, 6, w, "#7FB53C", "#5E9A3A") for x, yy in ((850, 152), (906, 192), (812, 230)) for w in (-20, -70, -120, -165)) + "".join(kreis(x, yy, 5, GELB) for x, yy in ((846, 138), (856, 136), (902, 178), (912, 176)))
    ei = linie("M50 4C90 16 120 4 150 26C164 40 150 52 140 46", "#7FA845", 9) + linie("M-10 6L-22 20M34 6L46 22M-14 -4L-30 -14M30 -6L44 -18", "#6B8F38", 6) + pfad("M-66 0C-62 -14 -42 -16 -28 -8C0 -14 40 -12 60 2C40 14 0 14 -28 8C-42 14 -62 12 -66 0Z", "#8DBB4C") + linie("M-22 -1C6 -4 30 -4 54 2", BRAUN, 6) + "".join(kreis(a, -1, 2, CREME) for a in (-12, 4, 20, 36)) + kreis(-50, -5, 3, "#1B1B24")
    o += g(ei, 838, 84, .85)
    # Totholz mit Pilzen und Specht-Löchern
    st = pfad("M34 262C44 220 30 170 40 96L58 70L74 100L92 64L106 100L126 84C122 160 122 210 146 262Z", BRAUN); o += schatten(96, 264, 90, 9) + st + in_form(st, pfad("M88 40C96 120 92 200 104 270H170V40Z", BRAUN_D) + linie("M52 120C56 170 48 210 56 250M72 130C70 170 78 210 72 250M112 120C108 170 118 200 122 240", "#5F3522", 4) + pfad("M36 100L58 70L74 100L92 64L106 100L126 84V104L106 118L92 92L74 118L58 94L36 118Z", "#D9A66A")) + ell(84, 150, 13, 17, "#2E1A12") + ell(64, 196, 8, 10, "#2E1A12")
    pi_ = lambda x, y, s: g(pfad("M-28 0C-28 -20 28 -20 28 0Z", ORANGE) + pfad("M-28 0C-10 8 14 8 28 0Z", CREME) + pfad("M6 -14C20 -12 28 -6 28 0H10Z", ORANGE_D), x, y, s)
    o += pi_(128, 180, .9) + pi_(132, 206, 1.1) + pi_(136, 234, .8)
    o += g(rect(-120, -40, 240, 44, BRAUN, 20) + rect(-120, -14, 240, 18, BRAUN_D, 9) + ell(-104, -18, 20, 22, "#D9A66A") + ell(-104, -18, 12, 13, "#B97D45") + ell(-104, -18, 5, 6, "#D9A66A") + pfad("M-40 -40C-20 -50 30 -48 60 -40C40 -30 -20 -30 -40 -40Z", "#6FA44A"), 176, 290, .9, 3)
    d5, gr = vorlage(gras(0, 0, .6, "#5E8A33")); return o + d5 + "".join(gr(x, y, s) for x, y, s in ((28, 296, 1), (270, 306, 1), (760, 304, 1), (850, 280, .9), (930, 278, 1.1))) + wurm(60, 440, .8) + koerner(["#54301F", "#A8764F"], 16, 10, 250, 380, 530, 4, (4, 10)) + koerner(["#54301F", "#A8764F"], 14, 760, 950, 390, 530, 5, (4, 10))

@bild("kraeuter-wildpflanzen", (205, 0, 550, 540))
def kraeuter():
    o = rect(0, 0, B, H, "#B9D46C") + schein(180, 0, 520, "#F1F5B8", .9)
    o += "".join(ell(x, y, a, b, f) for x, y, a, b, f in ((90, 470, 260, 90, "#A6C657"), (880, 90, 240, 80, "#A6C657"), (850, 500, 220, 70, "#94B848")))
    cx, cy, k = 480, 352, .5; R0, R1, W = 326, 66, 2.15   # Radius außen/innen, Windungen
    T = W*2*pi; start = -pi*.2
    rad = lambda t: R0 + (R1-R0)*t/T
    hoe = lambda t: 26 + 196*max(0, min(1, t/T))**1.05
    P = lambda t, r_a, h: (cx + r_a*cos(t+start), cy + r_a*sin(t+start)*k - h)
    pt = lambda *l: "M" + "L".join(f"{r_(x)} {r_(y)}" for x, y in l) + "Z"
    # Pflanzen: unten feucht und halbschattig (Minze, Petersilie), oben warm und trocken (Thymian, Lavendel, Rosmarin)
    def st(i): 
        d, s = vorlage(i); nonlocal o; o += d; return s
    ros = st("".join(linie(f"M0 0Q{r_(a*.3)} {-h*.6} {a} {-h}", "#4F7A4A", 5) + "".join(linie(f"M{r_(a*t*t)} {r_(-h*t)}l{s*13} -9", "#6E9A5E" if s < 0 else "#4F7A4A", 4) for t in (.3, .45, .6, .75, .9) for s in (-1, 1)) for a, h in ((-40, 78), (-18, 104), (6, 116), (28, 100), (46, 72))) + "".join(kreis(a, b, 4.5, BLAU_H) for a, b in ((-20, -70), (-8, -94), (14, -84), (30, -72), (-34, -52))))
    lav = st("".join(linie(f"M{a*.2} 0Q{a*.5} {-h*.6} {a} {-h}", "#7BA05B", 3.5) + "".join(ell(a+(3 if q % 2 else -3), -h-q*7, 6, 5, LILA_H if q % 2 else "#8E6CC4", 20) for q in range(6)) for a, h in ((-34, 48), (-18, 62), (0, 70), (18, 60), (34, 46))))
    thy = st("".join(kreis(a, b, c, "#6E9A5E") for a, b, c in ((-30, -8, 16), (-8, -16, 20), (18, -13, 19), (36, -5, 13))) + ell(18, -4, 34, 10, "#527D48") + "".join(kreis(a, b, 3.6, "#E9A9CF") for a, b in ((-34, -16), (-20, -24), (-8, -32), (4, -24), (16, -30), (28, -20), (-26, -6), (-6, -14), (12, -14), (38, -10))))
    bas = st("".join(blatt(0, y, l, l*.36, w, "#5DB85A", "#37894A") for y, l, w in ((-6, 36, -160), (-6, 36, -20), (-24, 34, -150), (-24, 34, -30), (-40, 28, -130), (-40, 28, -50), (-46, 24, -90))))
    sch = st("".join(linie(f"M{r_(a*.3)} 0Q{r_(a*.5)} {-h*.7} {a} {-h}", f, 4.5) for a, h, f in ((-30, 44, "#4E9A3E"), (-20, 60, "#6DB84C"), (-8, 66, "#4E9A3E"), (4, 70, "#6DB84C"), (16, 60, "#4E9A3E"), (28, 46, "#3C8036"))) + "".join(kreis(a, b, 9, "#C58BD6") + kreis(a+2, b+2, 6, "#A266BA") for a, b in ((-20, -64), (4, -76), (18, -62))))
    pet = st("".join(linie(f"M0 0Q{r_(a*.4)} {-h*.6} {a} {-h}", "#3C8036", 4) + "".join(kreis(a+c, -h+e, 9, f) for c, e, f in ((-9, 2, "#58B04E"), (8, 3, "#3C8E45"), (0, -8, "#6DC25C"))) for a, h in ((-28, 26), (-14, 42), (4, 48), (20, 38), (32, 22))))
    min_ = st("".join(linie(f"M{a*.4} 0L{a} {-h}", "#4E8F6A", 4) + "".join(blatt(a*(.4+.6*t), -h*t, 20, 8, w, "#7CCBA0", "#4BA57C") for t in (.4, .7, 1) for w in (-25, -155)) + blatt(a, -h, 14, 6, -90, "#9ADDB6", None) for a, h in ((-30, 38), (0, 54), (30, 40))))
    vorn, hinten = [], {}
    def setz(art, grad, u, s):
        t = (grad-math.degrees(start))*pi/180; ra = rad(t)*(1-u) + max(0, rad(min(T, t+2*pi)))*u; x, y = P(t, ra, hoe(t)); q = art(x, y+4, s)
        if sin(t+start) > -.12: vorn.append((y, q))
        else: hinten.setdefault(int(t/T*96), []).append((y, q))
    for e in ((min_, -6, .42, .9), (min_, 14, .5, 1), (min_, 34, .55, 1.05), (min_, 57, .5, 1.05), (pet, 76, .36, 1.05), (pet, 90, .5, 1.1), (sch, 104, .36, .95), (pet, 117, .5, 1.05), (bas, 131, .36, 1.05), (bas, 147, .5, 1.1), (bas, 164, .4, 1.05), (pet, 181, .5, 1), (sch, 198, .45, .85), (pet, 216, .5, .85), (bas, 234, .5, .85), (sch, 252, .5, .8), (pet, 270, .5, .8), (bas, 288, .5, .8), (pet, 305, .5, .8), (sch, 320, .5, .8),
              (thy, 345, .4, .8), (sch, 368, .45, .85), (thy, 392, .4, .85), (bas, 412, .4, .85), (thy, 434, .36, .9), (sch, 452, .5, .85), (thy, 472, .36, .9), (lav, 494, .5, .85), (lav, 516, .4, .85), (lav, 538, .5, .8), (thy, 566, .4, .75), (lav, 596, .5, .7), (thy, 630, .5, .7), (thy, 700, .4, .7)): setz(*e)
    o += ell(cx+34, cy+34, R0+40, (R0+30)*k, "#3E5A1C", 0, 'opacity=".35"')
    z = random.Random(7); N = 96; dt = T/N; stein = ["#CFC4B2", "#BDB1A0", "#DDD4C4", "#C9B79C"]
    for i in range(N):
        t0, t1 = i*dt, (i+1)*dt+.012; h0, h1 = hoe(t0), hoe(t1); a = t0+dt/2+start
        aus = max(0, hoe(t0-2*pi)) if t0 > 2*pi else 0
        # Erde: von der Mauer zur Mitte
        o += pfad(pt(P(t0, rad(t0), h0), P(t1, rad(t1), h1), (cx, cy-h1)), ERDE if cos(a) < .3 else "#6E412B")
        if sin(a) > -.25:
            n = max(1, round((h0-aus)/22)); 
            for j in range(n):
                u, v = aus+(h0-aus)*j/n, aus+(h0-aus)*(j+1)/n
                if (i+j) % 2 == 0 or i == N-1:
                    c = z.choice(stein); q = min(T, t0+2*dt); f = pt(P(t0+.008, rad(t0), u+2), P(q-.008, rad(q), u+2), P(q-.008, rad(q), v-1), P(t0+.008, rad(t0), v-1))
                    o += pfad(f, c, f'stroke="{c}" stroke-width="3" stroke-linejoin="round"')
                    if cos(a) > .25: o += pfad(f, "#4A3A2E", f'opacity="{.14+.16*cos(a):.2f}"')
        # Mauerkrone
        if i % 2 == 0:
            q = t0+2*dt; c = z.choice(["#EFE8DA", "#E4DACA", "#F4EEE2"]); o += pfad(pt(P(t0+.012, rad(t0)+4, h0+2), P(q-.012, rad(q)+4, hoe(q)+2), P(q-.012, rad(q)-15, hoe(q)+2), P(t0+.012, rad(t0)-15, h0+2)), c, f'stroke="{c}" stroke-width="4" stroke-linejoin="round"')
        if i in hinten: o += "".join(s for _, s in sorted(hinten[i]))
    o += "".join(s for _, s in sorted(vorn)) + ros(478, 142, .98) + thy(510, 160, .7) + lav(438, 164, .7)
    # kleiner Teich am Fuß, Minze am feuchten Platz
    o += ell(730, 474, 122, 48, "#8E8371") + "".join(ell(730+112*cos(a), 472+40*sin(a), 25, 15, "#DDD4C4" if cos(a) < .2 else "#BDB1A0") for a in [i*2*pi/14 for i in range(14)]) + ell(730, 474, 92, 30, "#3FA3B4") + ell(716, 467, 66, 16, "#7FD0D6") + ell(760, 482, 26, 9, "#4FAE5E") + pfad("M760 482L788 476V486Z", "#5DB6C2")
    o += min_(832, 452, 1) + min_(640, 440, .95)
    # Wildpflanzen auf der Wiese: Gänseblümchen, Löwenzahn, Wegerich
    d, gb = vorlage(linie("M0 0V-24", "#4E8339", 4) + g(strahlen(16, 11, "#FFFFFF", "#EDE7DC", GELB, GELB_D, 4), 0, -30)); o += d + "".join(gb(x, y, s) for x, y, s in ((70, 330, 1.2), (110, 372, 1), (880, 260, 1.1), (926, 300, 1.3), (900, 520, 1.3), (60, 210, .8), (790, 60, .8)))
    d, lz = vorlage("".join(g(pfad("M0 0L14 -9L20 -5L32 -12L38 -5L56 -5L70 0L56 5L38 6L32 12L20 6L14 9Z", f), 0, 0, 1, w) for w, f in ((-165, "#6FA44A"), (-15, "#4E8339"), (165, "#5E9640"), (20, "#4E8339"), (-125, "#6FA44A"), (-52, "#4E8339"))) + linie("M0 0Q4 -30 0 -52", "#A9CF6A", 6) + g(strahlen(21, 18, GELB_H, GELB, "#F9BC3C", GELB_D, 3.4, .3), 0, -56)); o += d + lz(92, 474, 1.35) + lz(196, 512, 1) + lz(900, 390, 1.05) + lz(846, 170, .8)
    return o + g(ell(0, 0, 40, 9, "#1B2440", 0, 'opacity=".12"'), 200, 196) + schmetterling(190, 130, .92, ORANGE, ORANGE_D, 18) + schmetterling(760, 130, .55, "#8FB6F8", "#5C8BE4", -20)

@bild("bienenfreundlich", (160, 0, 540, 540))
def bienen():
    o = himmel("#CDBDF0", "#E7D3F0", "#FBE3D6") + schein(200, 80, 380, "#FFF6DC", .95) + huegel(420, "#C9B2E4", 40, 1) + huegel(470, "#AD90D6", 26, 3)
    d, lv = vorlage(linie("M0 0V-60", "#8DA86A", 5) + "".join(ell((-5 if q % 2 else 5), -60-q*9, 9, 7, "#9C7AD2" if q % 2 else "#7F5BBB", 20) for q in range(7))); o += d
    z = random.Random(2); o += '<g opacity=".55">' + "".join(lv(x, 500-z.randint(0, 30), z.uniform(.6, .9), z.randint(-8, 8)) for x in range(10, 960, 34)) + "</g>"
    # Nisthilfe für Wildbienen: Hartholzklotz mit Bohrgängen ins Längsholz
    o += rect(842, 250, 16, 300, BRAUN_D) + rect(842, 250, 6, 300, BRAUN) + pfad("M770 150L856 92L942 150V160H770Z", ROT_D) + pfad("M770 150L856 92V160H770Z", ROT) + rect(782, 158, 148, 130, "#D9A66A", 4) + rect(886, 158, 44, 130, "#B97D45", 4)
    for i in range(6):
        for j in range(5):
            x, y, r = 800+i*22+(j % 2)*5, 176+j*24, (6, 4, 7, 5)[(i*2+j) % 4]; zu = (i+j*3) % 7 == 0; o += kreis(x, y, r, "#C9A27A" if zu else "#4A2C1C") + ("" if zu else kreis(x+1, y+1.5, r*.7, "#2E1A12"))
    # kleine Wildbiene am Loch
    o += g(linie("M-6 4L-12 12M4 6L2 14", NACHT_D, 2.5) + ell(-20, 0, 16, 9, "#6E4326") + linie("M-24 -7V7M-16 -8V8", "#F1D6A0", 3) + kreis(0, -1, 9, "#C77F3C") + kreis(11, 0, 6.5, "#3A2618") + ell(-10, -10, 16, 5, "#FFFFFF", 20, 'opacity=".8"'), 800, 222, 1.05)
    # Hummel: Dunkle Erdhummel, zwei gelbe Binden, weißes Hinterende
    S, S2, Y, Y2 = "#2C2434", "#1A1522", "#FBC02D", "#E29A1E"
    def pelz(a, b, n, l, f, x=0, y=0, w=0, v=0, bis=360): return g("".join(pfad(f"M{r_(a*cos(t-.09))} {r_(b*sin(t-.09))}L{r_((a+l)*cos(t+.03))} {r_((b+l)*sin(t+.03))}L{r_(a*cos(t+.09))} {r_(b*sin(t+.09))}Z", f) for t in [math.radians(v+(bis-v)*i/n) for i in range(n)]), x, y, 1, w)
    hin = ell(0, 0, 118, 88, S)
    hi = pelz(114, 84, 84, 11, S, bis=360) + hin + in_form(hin, pfad("M40 -100C66 -40 66 40 40 100H8C36 40 36 -40 8 -100Z", Y) + pfad("M-62 -100C-40 -40 -40 40 -62 100H-130V-100Z", "#FFFDF6") + pfad("M-130 20C-60 60 60 70 130 20V100H-130Z", "#0E0A14", 'opacity=".28"')) + pelz(114, 84, 40, 13, "#FFFDF6", v=108, bis=250)
    br = ell(0, 0, 76, 70, S); bu = pelz(73, 67, 60, 10, S) + br + in_form(br, pfad("M20 -90C52 -40 56 30 36 90H100V-90Z", Y) + pfad("M-100 26C-40 50 40 56 100 20V90H-100Z", "#0E0A14", 'opacity=".25"')) + pelz(73, 67, 21, 10, Y, v=-62, bis=60)
    ko = linie("M30 -26C44 -52 62 -58 78 -52M20 -30C30 -60 44 -72 62 -72", S2, 7) + ell(0, 0, 42, 46, S) + ell(12, -6, 15, 22, "#4A3E5C", 12) + ell(8, -13, 5, 7, "#CFC6E4", 12) + linie("M24 36C40 56 44 70 46 88", S2, 5)
    fluegel = lambda l, b, w, a: g(pfad(f"M0 0C{l*.2} {-b*1.3} {l*.8} {-b*1.4} {l} {-b*.3}C{l*.9} {b*.5} {l*.3} {b*.5} 0 0Z", "#FFFFFF", f'opacity="{a}"') + linie(f"M4 -2C{l*.3} {-b*.6} {l*.6} {-b*.7} {l*.92} {-b*.35}M{l*.3} {-b*.52}L{l*.5} {b*.1}M{l*.55} {-b*.62}L{l*.7} 0M4 0C{l*.3} 0 {l*.6} {b*.2} {l*.86} {-b*.1}", "#A996CC", 3), 0, 0, 1, w)
    hu = g(fluegel(190, 56, -118, .6), 34, -56) + g(fluegel(120, 40, -146, .5), 10, -50)
    hu += linie("M-10 60L-40 110L-62 122M40 62L36 112L22 136M78 52L96 96L90 124", S2, 13) + ell(-36, 98, 24, 15, ORANGE, 52) + ell(-40, 94, 13, 7, "#FFB068", 52)
    hu += g(hi, -92, 22, 1, -12) + g(bu, 50, 0) + g(ko, 140, 22) + g(fluegel(212, 62, -132, .82), 26, -52)
    o += "".join(kreis(x, y, r, f, 'opacity=".9"') for x, y, r, f in ((196, 390, 5, GELB), (228, 414, 3.5, GELB), (180, 430, 4, GELB), (252, 380, 3, GELB)))
    o += linie("M20 210C60 160 110 170 120 210S70 260 90 290S150 300 176 280", "#FFFFFF", 5, 'stroke-dasharray="1 15" opacity=".95"') + g(hu, 398, 250, 1.02, -6)
    # Lavendel vorn: große Ähren
    def aehre(x, y, h, s, w):
        q_ = linie(f"M0 0Q8 {-h*.5} 0 {-h}", "#6F9A4A", 8) + blatt(2, -h*.3, 80, 7, -66, "#8DB552", "#6F9A3E") + blatt(2, -h*.24, 74, 7, -116, "#8DB552", "#6F9A3E")
        for r in range(6):
            yy = -h - r*25; q_ += "".join(ell(a*(1-r*.08), yy-abs(a)*.25, 13, 17-r, f, a*1.3) for a, f in ((-21, "#A583DC"), (21, "#6A46A6"), (-8, "#8E68CC"), (9, "#7B55BA"))) + ell(-14, yy-9, 5, 6, "#D9C6F6", -20)
        return g(q_ + ell(0, -h-150, 9, 14, "#A583DC"), x, y, s, w)
    o += aehre(612, 600, 260, 1.1, 5) + aehre(700, 600, 190, 1, 12) + aehre(530, 590, 110, .95, -4) + aehre(70, 590, 210, 1, -8) + aehre(160, 600, 110, .95, 2) + aehre(300, 600, 70, .85, -3) + aehre(410, 600, 60, .9, 4) + aehre(800, 600, 90, .95, 8) + aehre(920, 600, 130, 1, 10)
    return o

@bild("gartenarten", (190, 0, 580, 540))
def gartenarten():
    o = himmel("#F6F2B8", "#DCE99A") + kreis(480, 250, 300, "#EDF3B4") + kreis(480, 250, 220, "#F6F6CC")
    c = 40.5; oy = 82
    P = lambda x, y, h=0: (480+(x-y)*c, oy+(x+y)*c*.5-h)
    fl = lambda l, f, h=0, e="": pfad("M" + "L".join("%s %s" % tuple(map(r_, map(float, P(x, y, h)))) for x, y in l) + "Z", f, e)
    q = lambda x0, y0, x1, y1, f, h=0, e="": fl(((x0, y0), (x1, y0), (x1, y1), (x0, y1)), f, h, e)
    def kasten(x0, y0, x1, y1, h, o_, l_, r2, u=0): 
        a, b, d_, e_ = P(x0, y1, h), P(x1, y1, h), P(x1, y0, h), None
        w = lambda p, s, f: pfad("M" + "L".join(f"{r_(X)} {r_(Y)}" for X, Y in (p, s, (s[0], s[1]+h-u), (p[0], p[1]+h-u))) + "Z", f)
        return w(a, b, l_) + w(b, d_, r2) + q(x0, y0, x1, y1, o_, h)
    # Sockel aus Erde
    o += g(fl(((0, 0), (10, 0), (10, 10), (0, 10)), "#4C6B1F", -44, 'opacity=".3"'), 34, 2)
    o += kasten(0, 0, 10, 10, 0, "#A6CB55", ERDE, ERDE_D, -44) + kasten(0, 0, 10, 10, 0, "#A6CB55", "#8DB552", "#6F9A3E", -13)
    o += "".join(ell(x, y, 6, 4, f) for x, y, f in ((150, 345, "#A8764F"), (240, 386, "#96603F"), (330, 434, "#A8764F"), (420, 476, "#96603F"), (550, 472, "#8A5030"), (640, 430, "#8A5030"), (730, 384, "#8A5030"), (820, 338, "#8A5030")))
    # Wegekreuz
    o += q(4.5, 0, 5.5, 10, "#F1DDB0") + q(0, 4.5, 10, 5.5, "#F1DDB0") + "".join(ell(*P(x, y), 6, 3, "#DDC48E") for x, y in ((5, 1), (4.8, 2.3), (5.2, 3.6), (1.2, 5), (2.6, 4.8), (3.8, 5.2), (6.5, 5), (7.8, 5.2), (9.1, 4.8), (5, 6.6), (4.8, 8), (5.2, 9.2)))
    D = []; setze = lambda x, y, s: D.append((x+y, s))
    # hinten: Lebensraum mit Teich, Baum, Wildblumen
    o += q(.2, .2, 4.4, 4.4, "#8FBF4C")
    X, Y = P(3, 2.7); o += ell(X, Y+3, 70, 34, "#DDD4C4") + ell(X, Y+2, 60, 28, "#3FA3B4") + ell(X-8, Y-3, 44, 17, "#7FD0D6") + ell(X+18, Y+8, 14, 6, "#4FAE5E") + kreis(X+17, Y+3, 5, "#F6B6CE")
    X, Y = P(1.1, 1.3); setze(1.1, 1.3, schatten(X+16, Y+2, 46, 12) + laubbaum(X, Y, .66))
    X, Y = P(4.2, 1.5); setze(4.2, 1.5, "".join(linie(f"M{X+a} {Y}q{a*.3} -30 {a*.6} -{h}", "#5E8A33", 4) + rect(X+a*1.6-4, Y-h-6, 8, 22, BRAUN, 4) for a, h in ((-12, 52), (0, 66), (12, 48))))
    z = random.Random(5)
    for i in range(22):
        x, y = z.uniform(.4, 4.2), z.uniform(.4, 4.2)
        if (x-3)**2+(y-2.7)**2 < 1.9 or x+y < 2.6: continue
        X, Y = P(x, y); f = z.choice((ROT, GELB, "#FFFFFF", LILA_H, "#5C8BE4")); setze(x, y, linie(f"M{r_(X)} {r_(Y)}v-15", "#4E8339", 3) + kreis(X, Y-17, 6, f) + kreis(X, Y-17, 2.4, GELB_D if f != GELB else BRAUN))
    # rechts: Ertragsgarten mit Beetreihen
    o += q(5.6, .2, 9.8, 4.4, ERDE_H)
    d, kohl = vorlage(ell(0, 3, 19, 8, "#3A2010", 0, 'opacity=".3"') + "".join(ell(a, b, 11, 8, f, w) for a, b, f, w in ((-10, -4, "#7CB551", 20), (10, -4, "#5A9440", -20), (0, 1, "#7CB551", 0))) + kreis(0, -9, 10, "#B5DB76") + pfad("M2 -19A10 10 0 0 1 2 1C6 -6 6 -12 2 -19Z", "#8CC152")); o += d
    d, rot = vorlage(ell(0, 3, 17, 7, "#3A2010", 0, 'opacity=".3"') + "".join(ell(a, b, 10, 7, f, w) for a, b, f, w in ((-9, -3, "#8E5A9E", 20), (9, -3, "#6A3F7C", -20), (0, 1, "#8E5A9E", 0))) + kreis(0, -8, 9, "#B07CC0")); o += d
    d, moe = vorlage(pfad("M-6 2C-6 -5 6 -5 6 2L0 8Z", ORANGE) + "".join(linie(f"M0 -2Q{a*.3} -14 {a} {-h}", f, 4) for a, h, f in ((-13, 20, GRUEN), (-5, 28, GRUEN), (6, 27, GRUEN_D), (13, 19, GRUEN_D)))); o += d
    d, mais = vorlage(linie("M0 2V-62", "#6FA44A", 6) + "".join(linie(f"M0 {y}Q{s*14} {y-20} {s*24} {y-4}", f, 6) for y, s, f in ((-8, -1, "#8CC152"), (-14, 1, "#5E9640"), (-28, -1, "#8CC152"), (-36, 1, "#5E9640"))) + ell(6, -34, 5, 12, GELB, 14) + linie("M0 -62L-7 -74M0 -62V-78M0 -62L7 -74", GELB_D, 3)); o += d
    for r_i, (y, st) in enumerate(((.75, mais), (1.7, moe), (2.7, kohl), (3.75, rot))):
        o += q(5.8, y-.3, 9.6, y+.36, ERDE) + q(5.8, y+.24, 9.6, y+.36, ERDE_D)
        for i in range(6): X, Y = P(6.1+i*.65, y); setze(6.1+i*.65, y, st(X, Y, 1))
    # links: Klassenplatz im Grünen
    o += q(.2, 5.6, 4.4, 9.8, "#B9D968"); X, Y = P(2.3, 7.7); o += ell(X, Y, 108, 54, "#F1DDB0")
    def hocker(x, y): X, Y = P(x, y); setze(x, y, ell(X+6, Y+3, 20, 9, "#4C6B1F", 0, 'opacity=".3"') + rect(X-15, Y-18, 30, 20, BRAUN) + rect(X+3, Y-18, 12, 20, BRAUN_D) + ell(X, Y+2, 15, 6.5, BRAUN) + ell(X, Y-18, 15, 7, "#E9C08A") + ell(X, Y-18, 8, 3.6, "#CF9E62"))
    for a in range(7): hocker(2.3+1.55*cos(a*2*pi/7+.4), 7.7+1.55*sin(a*2*pi/7+.4))
    X, Y = P(2.3, 7.7); sc = pfad(f"M{X-104} {Y-86}Q{X} {Y-196} {X+104} {Y-86}Q{X+78} {Y-72} {X+52} {Y-78}Q{X+26} {Y-64} {X} {Y-72}Q{X-26} {Y-64} {X-52} {Y-78}Q{X-78} {Y-72} {X-104} {Y-86}Z", ROT)
    setze(2.6, 8, ell(X, Y, 24, 10, "#7A6A42", 0, 'opacity=".35"') + rect(X-4, Y-130, 8, 132, CREME) + sc + in_form(sc, pfad(f"M{X} {Y-150}L{X-52} {Y-60}H{X}Z", CREME) + pfad(f"M{X} {Y-150}L{X-160} {Y-90}L{X-104} {Y-60}Z", CREME) + pfad(f"M{X} {Y-150}L{X+52} {Y-60}L{X+110} {Y-60}Z", CREME) + pfad(f"M{X+14} {Y-160}C{X+60} {Y-130} {X+70} {Y-90} {X+60} {Y-50}H{X+120}V{Y-160}Z", "#7A2A1E", 'opacity=".18"')) + kreis(X, Y-142, 6, GELB))
    # vorn: Naschgarten mit Beerensträuchern, Erdbeeren und Hochbeet
    o += q(5.6, 5.6, 9.8, 9.8, "#9CC94E")
    for i in range(5):
        x, y = 6.1+i*.8, 6.05; X, Y = P(x, y); f = (ROT, "#5B3E9A", ROT, "#5B3E9A", ROT)[i]; setze(x, y, schatten(X+5, Y+1, 32, 9) + busch(X, Y+4, .44, "#4FA35C", "#2B7F4E") + "".join(kreis(X+a, Y+b, 4.4, f) for a, b in ((-20, -10), (-10, -20), (2, -12), (10, -24), (20, -12), (-4, -29))))
    s = ell(0, 1, 17, 7, "#3E6A1E", 0, 'opacity=".35"') + "".join(ell(a, b, 9, 7, f) for a, b, f in ((-9, -4, GRUEN), (9, -4, GRUEN_D), (0, -10, GRUEN))) + "".join(pfad(f"M{a-5} {b}Q{a} {b-5} {a+5} {b}L{a} {b+9}Z", ROT) for a, b in ((-8, -2), (7, 0)))
    d, eb = vorlage(s); o += d
    for i in range(3):
        for j in range(4): x, y = 8.2+i*.62, 7.1+j*.72; X, Y = P(x, y); setze(x, y, eb(X, Y))
    hb = kasten(6, 7.2, 7.4, 9.5, 34, ERDE, HOLZ, HOLZ_D); a, b = P(6, 9.5, 17), P(7.4, 9.5, 17); e = P(7.4, 7.2, 17); hb += linie(f"M{a[0]} {a[1]}L{b[0]} {b[1]}L{e[0]} {e[1]}", BRAUN, 2.5) + "".join((kohl if i % 2 else moe)(*P(x, y, 34), .95) for i, (x, y) in enumerate(((6.35, 7.6), (7, 7.6), (6.35, 8.35), (7, 8.35), (6.35, 9.1), (7, 9.1)))); setze(6.8, 8.6, hb)
    # Zaunpfosten vorn und Schnecke auf dem Weg
    X, Y = P(5, 8.9); setze(5, 8.9, linie(f"M{X-14} {Y}H{X+14}", "#C9A27A", 6) + linie(f"M{X+13} {Y}L{X+17} {Y-10}M{X+13} {Y}L{X+22} {Y-7}", "#C9A27A", 2.5) + kreis(X-2, Y-8, 9, "#A5532F") + kreis(X-2, Y-8, 4.5, "#D98A5A"))
    return o + "".join(s for _, s in sorted(D, key=lambda e: e[0])) + schmetterling(560, 60, .32, ORANGE, ORANGE_D, 20)

@bild("garten-sinne", (222, 0, 540, 540))
def sinne():
    o = himmel("#FFD9A8", "#FFC3B0", "#F7A9B4") + schein(200, 70, 440, "#FFF6D0", 1) + huegel(300, "#F2A1A8", 40, 1) + huegel(360, "#DD8297", 30, 3)
    # Windspiel oben rechts
    o += linie("M760 -10V52", CREME, 4) + rect(690, 50, 140, 14, HOLZ, 7) + rect(760, 50, 70, 14, HOLZ_D, 7) + "".join(linie(f"M{x} 62V{y}", CREME, 2.5) + rect(x-7, y, 14, l, METALL, 5) + rect(x+1, y, 6, l, METALL_D, 4) for x, y, l in ((704, 84, 130), (732, 84, 106), (788, 84, 90), (816, 84, 74))) + linie("M760 62V232", CREME, 2.5) + kreis(760, 134, 15, GELB) + kreis(763, 137, 10, GELB_D) + kreis(757, 130, 9, GELB) + pfad("M760 226C742 240 742 262 760 276C778 262 778 240 760 226Z", ROT) + pfad("M760 226C778 240 778 262 760 276Z", ROT_D)
    o += "".join(linie(d, "#FFF6E2", 5, 'opacity=".85"') for d in ("M850 110Q864 134 850 158", "M872 98Q894 134 872 170", "M670 116Q658 138 670 160", "M650 106Q632 138 650 170"))
    # Kind mit geschlossenen Augen
    m = mensch(0, 0, 1, 1, "rot", "lang", (TUERKIS, TUERKIS_D), ((-70, -10, -30, 40), (70, -10, 30, 40)), "ruhig", neig=-7)
    import re
    n = [0]
    def zu(_): n[0] += 1; x = -19 if n[0] == 1 else 19; return linie(f"M{x-10} -2Q{x} 9 {x+10} -2" + (f"M{x-9} 0L{x-14} 3M{x-5} 4L{x-8} 8" if x < 0 else f"M{x+9} 0L{x+14} 3M{x+5} 4L{x+8} 8"), "#5C2E1E", 3.4)
    m = re.sub(r'<ellipse cx="-?19" cy="0" rx="5.5" ry="7" fill="#2A2230" />', zu, m); assert n[0] == 2
    m = m.replace('d="M-11 29Q0 37 11 29"', 'd="M-15 27Q0 40 15 27"')
    o += g(m, 470, 490, 1.95)
    sp = "".join(kreis(x, y, 3, "#D98F62", 'opacity=".8"') for x, y in ((424, 240), (436, 248), (414, 251), (508, 230), (522, 236), (532, 226))); o += sp
    # Schmetterling im Haar
    o += schmetterling(566, 108, .72, BLAU, BLAU_D, 24)
    # Blüten vorn: Duft, Farbe, weiche Blätter
    def rose(x, y, s, f, f2, f3):
        k = kreis(0, 0, 60, f2); q_ = "".join(ell(38*cos(a), 38*sin(a), 36, 30, f if cos(a-3.9) > -.2 else f2, math.degrees(a)+90) for a in [i*2*pi/6 for i in range(6)]) + "".join(ell(20*cos(a), 20*sin(a), 25, 20, f3 if cos(a-3.9) > .1 else f, math.degrees(a)+90) for a in [i*2*pi/5+.4 for i in range(5)]) + kreis(0, 0, 18, f2) + linie("M-9 2C-8 -12 10 -12 10 0C10 9 -2 10 -3 2", f3, 5)
        return g(ell(8, 12, 72, 70, "#5A1F3A", 0, 'opacity=".18"') + k + q_, x, y, s)
    o += "".join(blatt(x, y, l, b, w, f, d) for x, y, l, b, w, f, d in ((330, 560, 190, 46, -120, GRUEN, GRUEN_D), (420, 560, 150, 40, -100, "#4FAE5E", "#2B7F55"), (560, 570, 180, 46, -70, GRUEN, GRUEN_D), (660, 570, 190, 48, -52, "#4FAE5E", "#2B7F55"), (250, 570, 160, 44, -140, "#4FAE5E", "#2B7F55")))
    o += linie("M476 370L470 480", "#5E9A3A", 9) + blatt(472, 430, 60, 16, -20) + blatt(472, 440, 60, 16, -160)
    o += rose(476, 352, .74, "#F4738C", "#D94F72", "#FFB0BC") + rose(352, 470, 1.15, GELB, GELB_D, GELB_H) + rose(590, 474, 1.2, "#FFF3E4", "#EBCDB8", "#FFFFFF") + rose(470, 522, 1, ROT, ROT_D, ROT_H)
    d, lv = vorlage(linie("M0 0V-70", "#5E9A3A", 6) + "".join(ell((-7 if q % 2 else 7), -70-q*11, 11, 9, "#A583DC" if q % 2 else "#7B55BA", 20) for q in range(8))); o += d + "".join(lv(x, y, s, w) for x, y, s, w in ((40, 560, 1.3, -8), (96, 560, 1.7, -3), (160, 566, 1.4, 4), (222, 570, 1.1, 8)))
    # Wollziest: weiche, silbrige Blätter zum Fühlen; Erdbeeren zum Schmecken
    o += "".join(blatt(x, y, l, 30, w, "#D3E2D0", "#A9C3AC") + linie(f"M{x} {y}l{r_(l*.8*cos(math.radians(w)))} {r_(l*.8*sin(math.radians(w)))}", "#EEF6EA", 4) for x, y, l, w in ((800, 580, 200, -135), (820, 580, 210, -100), (850, 580, 200, -66), (890, 580, 190, -36), (760, 590, 170, -160)))
    eb = lambda x, y, s, w: g(pfad("M-30 -20C-22 -42 22 -42 30 -20C36 10 14 40 0 48C-14 40 -36 10 -30 -20Z", ROT) + pfad("M6 -37C20 -40 27 -30 30 -20C36 10 14 40 0 48C12 20 14 -10 6 -37Z", ROT_D) + "".join(ell(a, b, 2.4, 4, GELB_H) for a, b in ((-16, -8), (0, -16), (-6, 8), (14, 0), (2, 26), (-14, 16), (18, -18))) + "".join(blatt(0, -36, 26, 7, w_, GRUEN if w_ > 90 else GRUEN_D, None) for w_ in (10, 50, 130, 170, -90)), x, y, s, w)
    return o + eb(716, 494, 1, 14) + eb(664, 520, .8, -16)

@bild("schulgarten-gestalten", (330, 30, 510, 510))
def planen():
    o = himmel("#CFEBF2", "#EAF4CF") + wolke(140, 60, .8) + wolke(660, 46, .7) + huegel(150, F2, 20, 1) + laubbaum(60, 176, .7, "#8DB552", "#6F9A3E", "#A9CB6A") + laubbaum(900, 172, .8, "#8DB552", "#6F9A3E", "#A9CB6A") + tanne(330, 160, .5, "#93B94F", "#7AA33E")
    # Schule im Hintergrund
    o += rect(420, 78, 190, 90, CREME) + rect(560, 78, 50, 90, SAND) + pfad("M408 82L440 44H590L622 82Z", ROT) + pfad("M560 82L570 44H590L622 82Z", ROT_D) + "".join(rect(x, 96, 20, 24, BLAU_H, 2) for x in (436, 468, 530, 566)) + rect(500, 118, 22, 50, BRAUN) + kreis(511, 66, 9, CREME) + huegel(176, F3, 8, 2)
    # Tisch
    o += rect(0, 184, B, 360, "#E8B98A") + "".join(pfad(f"M{480+(x-480)*.8} 184H{480+(x-480)*.8+4}L{480+(x-480)*1.5+5} 540H{480+(x-480)*1.5}Z", "#C78F5C", 'opacity=".7"') for x in range(-60, 1100, 128)) + rect(0, 184, B, 8, "#F6D3AC")
    # Plan in Aufsicht mit Fluchtpunkt: u 0…1 nach rechts, v 0…1 nach vorn
    def Q(u, v, h=0): y = 214 + 300*v**1.12; b = 500 + 300*(y-214)/300; return 480 + (u-.5)*b, y - h*(.72+.28*v)
    F = lambda l, f, h=0, e="": pfad("M" + "L".join("%s %s" % tuple(map(r_, map(float, Q(u, v, h)))) for u, v in l) + "Z", f, e)
    R = lambda u0, v0, u1, v1, f, h=0, e="": F(((u0, v0), (u1, v0), (u1, v1), (u0, v1)), f, h, e)
    L = lambda l, w=3, f="#FFFFFF", e="": linie("M" + "L".join("%s %s" % tuple(map(r_, map(float, Q(*p)))) for p in l), f, w, e)
    o += g(R(0, 0, 1, 1, "#5A2E14", 0, 'opacity=".3"'), 12, 14) + R(0, 0, 1, 1, "#2F62B8") + F(((.55, 0), (1, 0), (1, 1), (.3, 1)), "#2A57A6")
    o += "".join(L(((i/12, 0), (i/12, 1)), 1.5, e='opacity=".22"') for i in range(1, 12)) + "".join(L(((0, i/8), (1, i/8)), 1.5, e='opacity=".22"') for i in range(1, 8)) + L(((.02, .03), (.98, .03), (.98, .97), (.02, .97), (.02, .03)), 4)
    ecke = lambda u, v, a, b: F(((u, v), (u+a, v), (u, v+b)), "#1E4488")
    # links noch Zeichnung: Teich, Beete, Weg, Baum von oben
    ri = lambda u, v, a, b, w=3, e="": L([(u+a*cos(t), v+b*sin(t)) for t in [i*2*pi/22 for i in range(23)]], w, "#FFFFFF", e)
    o += ri(.15, .24, .09, .13) + ri(.15, .24, .06, .085, 2, 'opacity=".7"') + ri(.34, .18, .06, .09) + "".join(L(((.34, .18), (.34+.055*cos(a), .18+.082*sin(a))), 2) for a in [i*pi/4 for i in range(8)])
    for v in (.48, .7): o += L(((.07, v), (.3, v), (.3, v+.15), (.07, v+.15), (.07, v)), 3.5) + "".join(ri(.11+i*.05, v+.075, .014, .035, 2) for i in range(4))
    o += L(((.4, .02), (.42, .4), (.4, .7), (.42, .98)), 3, e='stroke-dasharray="10 9"') + L(((.47, .02), (.49, .4), (.47, .7), (.49, .98)), 3, e='stroke-dasharray="10 9"')
    # rechts wächst der Garten aus dem Plan
    def kasten(u0, v0, u1, v1, h, o_=ERDE):
        a, b, c_, d_ = Q(u0, v1, h), Q(u1, v1, h), Q(u1, v1), Q(u0, v1); p = lambda *l: "M" + "L".join(f"{r_(x)} {r_(y)}" for x, y in l) + "Z"
        s = g(R(u0, v0, u1, v1, "#0E2350", 0, 'opacity=".4"'), 14, 8)
        if u0 >= .5: s += pfad(p(Q(u0, v0, h), a, d_, Q(u0, v0)), HOLZ_H)
        return s + pfad(p(a, b, c_, d_), HOLZ) + pfad(p(((a[0]+b[0])/2, a[1]), b, c_, ((d_[0]+c_[0])/2, d_[1])), "#B3763D") + linie(f"M{r_(a[0])} {r_((a[1]+d_[1])/2)}H{r_(b[0])}", HOLZ_D, 2.5) + R(u0, v0, u1, v1, HOLZ_H, h) + R(u0+.012, v0+.02, u1-.012, v1-.02, o_, h)
    X, Y = Q(.62, .13); o += schatten(X+18, Y+2, 56, 12, "#0E2350", .4) + laubbaum(X, Y, .92) + "".join(kreis(X+a, Y+b, 6, ROT) for a, b in ((-46, -112), (-10, -138), (22, -100), (44, -122), (-16, -90)))
    # Sonnenblumen im hinteren Beet
    o += kasten(.74, .1, .95, .27, 22)
    d, sb = vorlage(linie("M0 0V-84", "#5E9A3A", 6) + blatt(0, -30, 30, 9, -30) + blatt(0, -40, 30, 9, -150) + g(strahlen(27, 14, GELB, GELB_D, BRAUN, BRAUN_D, 6, .42), 0, -88)); o += d + "".join(sb(*Q(u, .2, 22), s) for u, s in ((.775, .95), (.83, 1.12), (.875, .9), (.92, 1.05)))
    # Salat und Möhren vorn
    o += kasten(.53, .4, .95, .58, 26)
    d, sa = vorlage(ell(0, 2, 24, 8, "#3A2010", 0, 'opacity=".3"') + pfad("M0 4C-26 2 -32 -18 -22 -22C-20 -34 -6 -30 0 -26C6 -34 20 -34 22 -22C32 -18 26 2 0 4Z", "#8CC152") + pfad("M0 4C-14 0 -16 -14 -8 -18C0 -26 14 -20 14 -12C16 -4 8 2 0 4Z", "#B5DB76")); o += d
    d, rs = vorlage(ell(0, 2, 24, 8, "#3A2010", 0, 'opacity=".3"') + pfad("M0 4C-26 2 -32 -18 -22 -22C-20 -34 -6 -30 0 -26C6 -34 20 -34 22 -22C32 -18 26 2 0 4Z", "#8E5A9E") + pfad("M0 4C-14 0 -16 -14 -8 -18C0 -26 14 -20 14 -12C16 -4 8 2 0 4Z", "#B07CC0")); o += d
    o += "".join((rs if i % 2 else sa)(*Q(.565+i*.07, .5, 26), 1.05) for i in range(6))
    o += kasten(.53, .72, .95, .92, 30)
    d, mo = vorlage(pfad("M-9 4C-9 -8 9 -8 9 4Z", ORANGE) + pfad("M2 -5C8 -4 9 0 9 4H2Z", ORANGE_D) + "".join(linie(f"M0 -2Q{a*.3} {-h*.6} {a} {-h}", f, 4) + "".join(ell(a*t+s*5, -h*t, 7, 3.6, f, -s*30) for t in (.6, .82, 1) for s in (-1, 1)) for a, h, f in ((-20, 34, GRUEN), (-7, 48, GRUEN), (8, 48, GRUEN_D), (20, 32, GRUEN_D)))); o += d + "".join(mo(*Q(.565+i*.07, .83, 30), 1.1) for i in range(6))
    # Lineal, Radiergummi, Hand mit Stift
    o += g(rect(6, 8, 300, 34, "#5A2E14", 0, 'opacity=".25"') + rect(0, 0, 300, 34, GELB, 4) + rect(0, 22, 300, 12, GELB_D, 4) + "".join(rect(12+i*14, 0, 2.5, 14 if i % 5 == 0 else 8, BRAUN_D) for i in range(20)), 860, 250, 1, 74)
    x, y = Q(.3, .775); o += L(((.36, .56), (.36, .85)), 3.5) if False else ""
    o += g(ell(0, 0, 150, 16, "#0E2350", 0, 'opacity=".3"'), x-110, y+36, 1, -24) + g(stift(0, 0, 190, 180, ROT, ROT_D), x, y, 1, -52+14) + hand(x-46, y+34, -.62, 3, -26, (GELB, GELB_D))
    return o

@bild("blumen-zierpflanzen", (215, 0, 540, 540))
def blumen():
    o = himmel("#8FD0F0", "#C9EAF3", "#F3F6D0") + schein(150, 50, 340, "#FFFDE8", .95) + wolke(300, 90, .9) + wolke(850, 70, .8) + huegel(340, F2, 30, 2) + "".join(busch(x, 424, s, "#6FAA48", "#4E8A3A") for x, s in ((20, 1), (150, .8), (270, 1), (400, .85), (560, 1), (690, .8), (810, 1), (940, .9))) + rect(0, 408, B, 140, "#4E8A3A")
    z = random.Random(11)
    def st(i):
        nonlocal o; d, s = vorlage(i); o += d; return s
    # Rittersporn: Einzelblüten mit hellem Auge, oben Knospen
    bl = lambda f, f2: "".join(ell(8.5*cos(a), 8.5*sin(a), 8, 6.5, f if cos(a-3.9) > -.3 else f2, math.degrees(a)) for a in [i*2*pi/5-.3 for i in range(5)]) + kreis(0, 0, 4, "#FFFDF6")
    r1, r2 = st(bl("#4F6FE0", "#3450B4")), st(bl("#7C93F2", "#4F6FE0"))
    def rittersporn(x, y, h, s, n):
        q_ = linie(f"M0 0Q{n*.3} {-h*.5} {n} {-h-170}", "#4E8339", 9)
        for i in range(10):
            yy = -h-i*17; br = 26-i*1.9; q_ += "".join((r1 if (i+j) % 3 else r2)(n*(.55+.045*i)+a*br, yy+abs(a)*4, 1.12-i*.055) for j, a in enumerate((-1, 1, 0)))
        q_ += "".join(ell(n+a, -h-170-b, 5, 7, "#5A78E4") for a, b in ((-5, -4), (5, -8), (0, 4), (0, 14)))
        return g(q_, x, y, s)
    for x, y, h, s, n in ((210, 520, 210, 1, -10), (300, 520, 270, 1.05, 6), (382, 520, 220, .95, 10), (640, 520, 230, 1, -6), (720, 520, 280, 1.02, 8), (812, 520, 200, .95, 12)): o += rittersporn(x, y, h, s, n)
    # Dahlie in der Mitte
    o += linie("M508 540C500 420 520 300 510 190", "#5E9A3A", 17) + linie("M504 540C496 420 516 300 506 190", "#8CC152", 6) + blatt(510, 350, 118, 40, -34) + blatt(508, 380, 118, 40, -148)
    def dahlie(x, y, s):
        q_ = kreis(0, 0, 84, "#A82A55")
        for ra, n_, l, b, f, f2, v in ((58, 16, 58, 20, "#E0457B", "#B92F62", 0), (46, 15, 50, 18, "#EC5C8D", "#CC3B6E", .2), (33, 13, 42, 15, "#F47BA3", "#DB4C7E", .05), (20, 10, 33, 12, "#F99ABA", "#EA6492", .3), (9, 7, 22, 9, "#FDBBD0", "#F584A8", .1)):
            for i in range(n_):
                a = v+2*pi*i/n_; c = f if cos(a-3.9) > -.25 else f2
                q_ += g(pfad(f"M0 0C{r_(l*.2)} {-b} {r_(l*.8)} {-b} {l} 0C{r_(l*.8)} {b} {r_(l*.2)} {b} 0 0Z", c) + linie(f"M{r_(l*.35)} 0H{r_(l*.82)}", "#8E1F48" if c == f2 else "#FFFFFF", 2.5, 'opacity=".3"'), ra*cos(a), ra*sin(a), 1, math.degrees(a))
        return g(q_ + kreis(0, 0, 11, "#EA6492") + kreis(-2, -2, 7, "#FDBBD0"), x, y, s)
    o += dahlie(510, 158, 1.08)
    # Mitte: Purpursonnenhut mit hängenden Zungen, Margeriten
    kn = pfad("M-24 6C-24 -30 24 -30 24 6Z", ORANGE_D)
    sh = st(linie("M0 0V170", "#4E8339", 8) + "".join(ell(28*sin(a), 20+abs(cos(a))*8, 11, 30, f, -math.degrees(a)*.95) for a, f in ((-1.25, "#E27FB0"), (1.25, "#B94A86"), (-.85, "#E991BD"), (.85, "#C65A94"), (-.45, "#E27FB0"), (.45, "#D06AA0"), (0, "#E991BD"))) + kn + in_form(kn, pfad("M8 -40H40V20H4Z", "#A84A12") + "".join(kreis(a, b, 2.8, GELB) for a, b in ((-14, -4), (-6, -14), (-16, 4), (-4, 0), (6, -8), (4, 5), (14, -2), (-1, -21), (14, -14)))))
    ma = st(linie("M0 0V150", "#4E8339", 6) + strahlen(36, 15, "#FFFFFF", "#E4E2EE", GELB, GELB_D, 6.5, .33))
    for x, y, s in ((420, 330, .95), (616, 318, 1.05), (250, 348, 1), (770, 340, 1)): o += sh(x, y, s, z.randint(-6, 6))
    for x, y, s in ((150, 368, 1), (330, 360, 1.1), (560, 384, 1), (690, 372, 1.15), (880, 366, 1.05), (468, 398, .95), (60, 350, 1.1)): o += ma(x, y, s, z.randint(-8, 8))
    # vorn: Ringelblumen und Leberbalsam vor dunklem Laub
    o += "".join(blatt(x, 560, z.randint(90, 140), 24, z.randint(-130, -50), f, d) for x, (f, d) in zip(range(0, 970, 34), ((GRUEN, GRUEN_D), ("#4FAE5E", "#2B7F55"))*15))
    rb = st("".join(ell(30*cos(a), 30*sin(a), 17, 8, f, math.degrees(a)) for f, v, n_ in ((ORANGE_D, .2, 14), (ORANGE, 0, 14)) for a in [v+i*2*pi/n_ for i in range(n_)]) + "".join(ell(17*cos(a), 17*sin(a), 12, 6.5, "#FFA84E" if cos(a-3.9) > -.2 else ORANGE, math.degrees(a)) for a in [i*2*pi/10 for i in range(10)]) + kreis(0, 0, 11, "#A5521A") + kreis(-2, -2, 7, "#C76A22"))
    lb = st("".join(kreis(a, b, 11, f) for a, b, f in ((-26, 4, "#9C8AE0"), (-10, -8, "#B4A5EE"), (10, -9, "#9C8AE0"), (26, 4, "#7F6BC8"), (0, 6, "#8E7AD6"), (-16, 12, "#8E7AD6"), (16, 12, "#7460BC"))) + "".join(kreis(a, b, 3, "#DCD4FA") for a, b in ((-28, 0), (-12, -11), (8, -12), (-2, 2), (24, 0), (-16, 8))))
    for i, x in enumerate(range(30, 960, 92)): o += lb(x+46, 522, 1.25) + rb(x, 478 if i % 2 else 494, 1.12 if i % 2 else 1, z.randint(0, 40))
    # Biene auf der Dahlie, Schmetterlinge
    o += g(ell(-16, 0, 20, 13, GELB) + in_form(ell(-16, 0, 20, 13, "#000"), "".join(rect(x, -14, 6, 28, "#3A2618") for x in (-34, -22, -10))) + kreis(6, -1, 11, "#9A6230") + kreis(19, 0, 8, "#3A2618") + ell(-6, -15, 20, 8, "#FFFFFF", 24, 'opacity=".85"') + linie("M23 -5L32 -11M24 -2L34 -5", "#3A2618", 2.5), 468, 104, 1.05, 24)
    return o + schmetterling(894, 196, .75, "#FFF3DC", "#F4D9A0", 22) + schmetterling(110, 190, .7, ORANGE, ORANGE_D, -14)

@bild("boden-kompost", (212, 0, 540, 540))
def kompost():
    o = himmel("#A9D9D6", "#D5ECD2", "#F6EBC4") + schein(720, 120, 340, "#FFF3CC", .95) + kreis(720, 130, 48, "#FFE7A0") + huegel(300, "#A9CDA0", 40, 2) + "".join(tanne(x, y, s, "#7FB08A", "#669873") for x, y, s in ((60, 300, .8), (130, 306, .6), (900, 290, .7))) + huegel(360, "#8DB97A", 24, 0) + rect(0, 440, B, 100, "#6F9A4E") + pfad("M0 448C240 426 640 430 960 450V540H0Z", "#7FAA58")
    o += schatten(500, 512, 330, 22, "#1E3A1E", .35)
    # Haufen in vier Schichten, vorn aufgeschnitten: x 262…698
    x0, x1 = 262, 698
    def lage(yo, yu, f, saat):
        z = random.Random(saat); p = [(x0+(x1-x0)*i/8, yo+z.randint(-9, 9)) for i in range(9)]; d = f"M{x0} {yu}L{p[0][0]} {p[0][1]}"
        for (a, b), (c_, e) in zip(p, p[1:]): d += f"Q{(a+c_)/2} {(b+e)/2-10} {c_} {e}"
        return pfad(d + f"L{x1} {yu}Z", f)
    o += pfad("M262 190C300 120 380 84 480 80C590 84 660 124 698 190V240H262Z", "#8E9E4A")
    o += lage(176, 300, "#A8722F", 1) + lage(270, 380, "#7B4A2A", 2) + lage(352, 470, "#553220", 3) + lage(440, 520, "#3A2216", 4)
    z = random.Random(9)
    # oben: Küchenabfälle und Grünschnitt
    o += "".join(linie(f"M{x} {y}q{z.randint(-14, 14)} {z.randint(-16, -4)} {z.randint(-26, 26)} {z.randint(-10, 8)}", f, 5) for x, y, f in ((z.randint(290, 670), z.randint(116, 176), z.choice(("#A9CB6A", "#6F9A3E", "#C5E07A"))) for _ in range(34)))
    apfel = pfad("M-20 -28C-8 -32 8 -32 20 -28C8 -12 8 12 20 28C8 33 -8 33 -20 28C-8 12 -8 -12 -20 -28Z", CREME) + pfad("M-22 -28C-8 -35 8 -35 22 -28C16 -20 -16 -20 -22 -28ZM-22 28C-8 35 8 35 22 28C16 20 -16 20 -22 28Z", ROT) + ell(-3, -2, 3, 6, BRAUN_D, 10) + ell(5, 4, 3, 6, BRAUN_D, -10) + linie("M0 -32Q2 -42 8 -46", BRAUN, 4)
    ei = lambda f, d: pfad("M-26 0L-16 -9L-8 0L2 -10L12 0L22 -8L27 0C26 26 -24 28 -26 0Z", f) + pfad("M8 -4L12 0L22 -8L27 0C26 14 14 22 2 21C10 14 10 4 8 -4Z", d)
    moe = pfad("M0 -14C20 -16 66 -8 100 0C66 8 20 16 0 14C-8 8 -8 -8 0 -14Z", ORANGE) + pfad("M0 2C40 4 70 2 100 0C66 8 20 16 0 14Z", ORANGE_D) + "".join(blatt(0, 0, l, 7, w, GRUEN, GRUEN_D) for l, w in ((44, 160), (50, 182), (42, 206)))
    schale = linie("M0 0C16 -20 36 8 52 -10S84 -4 92 -16", ROT, 11) + linie("M0 4C16 -16 36 12 52 -6S84 0 92 -12", ROT_H, 4)
    salat = pfad("M0 0C-34 -4 -42 -34 -26 -44C-18 -60 8 -58 16 -46C34 -44 36 -10 0 0Z", "#A5CF5B") + linie("M0 0C-2 -20 -4 -34 -8 -44M-2 -16L-20 -30M-3 -24L12 -38", "#DDEFB0", 4)
    o += g(salat, 344, 148, 1.1, -30) + g(moe, 560, 124, 1, 12) + g(apfel, 470, 90, 1.15, 14) + g(ei("#FFF8EC", "#E6D6BE"), 398, 116, 1.1, -12) + g(ei("#E3B48C", "#C8926A"), 532, 158, 1, 160) + g(schale, 560, 178, 1.05, 8) + g(salat, 636, 170, .8, 40) + g(apfel, 318, 180, .85, 70)
    # zweite Lage: Herbstlaub
    lb = lambda f, d: pfad("M0 26L-3 12C-14 18 -24 14 -30 6L-24 2C-32 -4 -32 -12 -30 -18L-18 -14C-18 -22 -10 -30 0 -38C10 -30 18 -22 18 -14L30 -18C32 -12 32 -4 24 2L30 6C24 14 14 18 3 12Z", f) + pfad("M0 -38C10 -30 18 -22 18 -14L30 -18C32 -12 32 -4 24 2L30 6C24 14 14 18 3 12L0 26Z", d)
    d1, a1 = vorlage(lb("#D98A2C", "#BC6E1C")); d2, a2 = vorlage(lb("#C75B2E", "#A34420")); d3, a3 = vorlage(lb("#E3B04A", "#C98F2C")); o += d1 + d2 + d3
    o += "".join((a1, a2, a3)[i % 3](x0+26+(i % 11)*41+(20 if i > 10 else 0), 222+(i//11)*34+z.randint(-8, 8), z.uniform(.72, .95), z.randint(-90, 90)) for i in range(21))
    # dritte Lage: halb verrottet
    o += "".join((a1, a2)[i % 2](z.randint(290, 670), z.randint(306, 340), .5, z.randint(0, 180)) for i in range(7)) + koerner(["#A8764F", "#5F3522", "#8E9E4A", "#C9A27A"], 60, x0+14, x1-14, 292, 350, 3, (4, 11)) + "".join(linie(f"M{x} {y}l{a} {b}", "#A5672F", 6) for x, y, a, b in ((300, 330, 50, -12), (430, 316, 44, 14), (600, 338, 54, -10)))
    # unten: reifer Kompost mit Würmern und Asseln
    o += koerner(["#7B4A32", "#3A2216", "#8E6242"], 60, x0+14, x1-14, 376, 440, 8, (3, 8)) + koerner(["#553220", "#23130B", "#6B4630"], 40, x0+14, x1-14, 458, 506, 5, (3, 8))
    o += wurm(306, 408, 1.15) + wurm(520, 398, 1.3) + g(wurm(0, 0, 1), 470, 470, 1, 24) + g(wurm(0, 0, 1.05), 660, 440, 1, 160) + g(wurm(0, 0, .85), 330, 478, 1, -14)
    assel = pfad("M-26 8C-26 -18 26 -18 26 8Z", "#8A93A0"); assel = linie("M-18 8L-22 16M-8 8L-10 17M2 8L2 17M12 8L15 17M24 2L36 -4M24 5L36 6", "#5C6470", 3) + assel + in_form(assel, linie("M-16 -20Q-20 0 -16 10M-6 -20Q-9 0 -6 10M4 -20Q3 0 4 10M14 -20Q15 0 14 10", "#5C6470", 3) + ell(-8, -10, 14, 4, "#C3CCD3"))
    o += g(assel, 436, 440, 1, -8) + g(assel, 610, 470, .9, 10)
    # Lattenkiste: Seitenpfosten und Rückwand angedeutet
    latte = lambda y: rect(226, y, 40, 26, HOLZ_D, 3) + rect(694, y, 40, 26, HOLZ_D, 3) + rect(226, y, 40, 8, HOLZ, 3) + rect(694, y, 40, 8, HOLZ, 3)
    o += "".join(latte(y) for y in range(196, 500, 42)) + "".join(rect(x, 160, 30, 356, HOLZ, 5) + rect(x+16, 160, 14, 356, HOLZ_D, 5) + rect(x-3, 154, 36, 12, HOLZ_H, 4) for x in (240, 690))
    # Dampf
    o += "".join(linie(d, "#FFFFFF", w, f'opacity="{a}"') for d, w, a in (("M392 72C372 50 412 36 392 8", 11, .6), ("M478 38C456 18 500 6 480 -20", 13, .55), ("M566 82C546 58 588 44 566 14", 11, .6)))
    # links Grabegabel und Eimer, rechts Schubkarre mit Laub
    o += rect(147, 160, 14, 240, HOLZ_H, 6) + rect(155, 160, 6, 240, "#D29A5C", 3) + rect(122, 146, 64, 20, ROT, 10) + rect(156, 146, 30, 20, ROT_D, 10) + linie("M118 500V416Q118 400 132 400H176Q190 400 190 416V500M142 506V402M166 506V402", METALL_D, 9) + rect(146, 372, 16, 34, "#9FABB5", 3) + pfad("M84 520C100 482 210 482 226 520Z", "#553220") + koerner(["#7B4A32", "#3A2216"], 12, 104, 206, 502, 518, 2, (3, 7))
    sk = pfad("M0 0H190L150 88H44Z", TUERKIS); o += schatten(868, 512, 120, 11, "#1E3A1E", .35) + "".join((a1, a2, a3)[i % 3](790+i*24, 356+(i % 2)*-12-(8 if 1 < i < 6 else 0), 1, i*47) for i in range(8)) + linie("M940 470L800 446M944 456L820 500", BRAUN_D, 9) + g(sk + in_form(sk, pfad("M110 0H200V100H96Z", TUERKIS_D)) + rect(-8, -8, 206, 14, "#5FB3B0", 6), 770, 372) + kreis(806, 482, 32, NACHT_D) + kreis(806, 482, 16, METALL_D) + kreis(806, 482, 5, NACHT_D)
    # Rotkehlchen wartet auf dem Pfosten
    ro = linie("M-4 14V26M5 14V26", NACHT_D, 3) + pfad("M-30 10C-30 -14 -8 -30 10 -28C30 -26 28 16 4 17C-10 18 -26 18 -30 10Z", "#8A6A4E") + pfad("M4 -26C22 -30 30 -18 27 -4C24 8 14 10 6 6C0 -4 0 -16 4 -26Z", ORANGE_D) + pfad("M-26 4L-54 14L-52 22L-22 16Z", "#6B4E38") + pfad("M27 -16L38 -12L27 -8Z", NACHT_D) + kreis(17, -16, 3, NACHT_D)
    return o + g(ro, 706, 130, 1.1)

@bild("obst-beeren", (180, 0, 540, 540))
def obst():
    o = himmel("#FFE0A0", "#FFEFC4", "#F6F2C0") + schein(120, 120, 380, "#FFFBE0", .95) + huegel(330, "#E2D27A", 36, 1) + laubbaum(60, 340, .7, "#E8A94A", "#CF8A30", "#F6C878") + laubbaum(890, 330, .75, "#D9874A", "#BC6830", "#EDAA74") + huegel(384, "#BFC860", 20, 3) + pfad("M0 440C260 412 640 418 960 442V540H0Z", "#93B548")
    # Stamm mit Ästen
    o += schatten(500, 474, 230, 22, "#4A5A18", .4) + pfad("M448 476C474 440 470 380 462 300C440 260 400 240 350 220L360 202C410 216 446 226 472 250C478 220 476 180 470 150H506C508 190 508 220 512 246C540 220 580 210 620 196L632 214C590 236 552 262 538 302C530 380 540 440 572 476C540 468 480 468 448 476Z", BRAUN) + pfad("M506 150C508 190 508 220 512 246C540 220 580 210 620 196L632 214C590 236 552 262 538 302C530 380 540 440 572 476C548 470 530 469 516 469C500 400 496 330 500 270C498 220 494 180 492 150Z", BRAUN_D) + linie("M478 330C482 360 478 390 484 420", "#6E3E24", 5)
    ks = ((480, 60, 150), (330, 110, 118), (636, 104, 124), (400, 170, 90), (566, 176, 92), (250, 160, 74), (722, 160, 78)); f_ = "".join(kreis(*k, "#000") for k in ks)
    o += f_.replace("#000", "#4FA35C") + in_form(f_, ell(640, 190, 230, 120, "#2F8050", -16) + "".join(kreis(x, y, r, "#6DBB6E") for x, y, r in ((300, 70, 60), (420, 30, 70), (232, 130, 40), (380, 140, 34), (560, 60, 46))) + "".join(kreis(x, y, r, "#256B48") for x, y, r in ((700, 220, 60), (590, 250, 50), (440, 262, 40))))
    d, bl = vorlage(blatt(0, 0, 34, 11, 0, "#7CC47A", "#3F9455")); o += d; z = random.Random(6); o += "".join(bl(x, y, z.uniform(.8, 1.15), z.randint(-160, 160)) for x, y in ((z.randint(220, 760), z.randint(10, 226)) for _ in range(40)) if any((x-a)**2+(y-b)**2 < (c-22)**2 for a, b, c in ks))
    def apfel(x, y, s=1, w=0):
        k = pfad("M0 -20C10 -32 34 -28 34 0C34 24 16 36 4 32C2 31 -2 31 -4 32C-16 36 -34 24 -34 0C-34 -28 -10 -32 0 -20Z", ROT); return g(linie("M0 -20Q2 -32 8 -38", BRAUN_D, 5) + blatt(4, -32, 30, 9, -12, "#8CC152", "#5E9640") + k + in_form(k, pfad("M12 -40C26 -10 22 20 0 40H50V-40Z", ROT_D) + ell(-18, -8, 6, 11, "#FFB4A2", 20)), x, y, s, w)
    o += "".join(apfel(*a) for a in ((300, 116, 1), (384, 66, .95, 8), (356, 196, .95, -6), (462, 128, 1.1), (560, 72, 1, 6), (600, 166, 1.05, -8), (690, 116, 1, 6), (508, 222, .95, 4), (246, 180, .85, -10), (726, 196, .85, 10), (470, 26, .85)))
    # Leiter lehnt links in der Krone
    H1 = lambda t, s: (252+s*(34-10*t)+t*112, 486-t*330)
    for s, f, d_ in ((-1, HOLZ_H, HOLZ), (1, HOLZ, HOLZ_D)): a, b = H1(0, s), H1(1, s); o += linie(f"M{a[0]} {a[1]}L{b[0]} {b[1]}", d_, 14) + linie(f"M{a[0]-3} {a[1]}L{b[0]-3} {b[1]}", f, 6)
    for t in (.12, .28, .44, .6, .76, .9): a, b = H1(t, -1), H1(t, 1); o += linie(f"M{r_(a[0])} {r_(a[1])}L{r_(b[0])} {r_(b[1])}", "#7A4B28", 10) + linie(f"M{r_(a[0])} {r_(a[1]-2)}L{r_(b[0])} {r_(b[1]-2)}", HOLZ_H, 5)
    o += "".join(bl(x, y, 1.2, w) for x, y, w in ((330, 170, 40), (376, 168, 150), (346, 150, 10), (390, 146, 200))) + apfel(336, 158, .8, -10)
    # Korb mit Äpfeln
    k = pfad("M-92 -78H92L74 0H-74Z", "#D49A56"); fl = "".join(rect(-96+i*24+(12 if j % 2 else 0), -78+j*16, 22, 14, "#E9B878" if (i+j) % 2 else "#C2833F", 5) for j in range(5) for i in range(9))
    o += schatten(610, 496, 122, 14, "#4A5A18", .45) + g(linie("M-80 -84C-70 -190 70 -190 80 -84", "#A5672F", 12) + linie("M-82 -86C-72 -190 40 -196 66 -130", "#E9B878", 4) + "".join(apfel(*a) for a in ((-58, -94, .95, -14), (0, -104, 1, 6), (54, -94, .95, 14), (-28, -88, .95, 10), (28, -86, .95, -8))) + k + in_form(k, fl + pfad("M30 -90H110V10H20Z", "#7A4420", 'opacity=".25"')) + rect(-98, -86, 196, 16, "#B97A3C", 8) + rect(-98, -86, 130, 6, "#E9B878", 3), 610, 496)
    o += apfel(724, 484, .9, 40) + apfel(456, 502, .85, -30)
    # Brombeeren im Vordergrund (reif zur Apfelzeit)
    def brom(x, y, s, reif=2):
        f = (("#C5D977", "#9FB850", "#E3EFAE"), (ROT, ROT_D, ROT_H), ("#4A2A6B", "#2E1848", "#9A7CC4"))[reif]; pk = [(a, b) for b, n in ((-18, 3), (-6, 4), (8, 3), (19, 2)) for a in [(i-(n-1)/2)*13 for i in range(n)]]
        return g("".join(kreis(a, b, 8.6, f[1] if a > 6 else f[0]) + kreis(a-2.5, b-2.5, 2.3, f[2]) for a, b in pk) + "".join(blatt(0, -24, 18, 5, w, "#7CB551", None) for w in (10, 60, 120, 170, -90)), x, y, s)
    ran = lambda d_: linie(d_, "#7A3F4E", 9) + linie(d_, "#A5626E", 3)
    o += ran("M-20 420C80 380 150 420 210 500") + ran("M-20 500C60 470 110 480 150 550") + ran("M980 400C880 380 820 420 780 500") + ran("M980 490C900 460 850 490 830 550")
    d, bb = vorlage("".join(g(pfad("M0 0C8 -20 22 -28 34 -26L40 -20L48 -22L54 -14L64 -12L72 0L64 12L54 14L48 22L40 20L34 26C22 28 8 20 0 0Z", "#4FAE5E") + pfad("M0 0H72L64 12L54 14L48 22L40 20L34 26C22 28 8 20 0 0Z", "#2B7F55") + linie("M4 0H62", "#8FD3AE", 2.5), 0, 0, s, w) for w, s in ((-58, .85), (58, .85), (0, 1)))); o += d
    o += "".join(bb(x, y, s, w) for x, y, s, w in ((40, 396, 1.1, -100), (120, 398, 1, -50), (10, 470, 1.1, 60), (180, 456, .95, 0), (84, 500, 1, -30), (930, 384, 1.1, -80), (850, 404, 1, -130), (960, 460, 1.1, 120), (794, 470, .95, 180), (880, 500, 1, -150)))
    return o + "".join(linie(f"M{x} {y-24*s}q-3 -14 2 -26", "#7A3F4E", 4) + brom(x, y, s, r) for x, y, s, r in ((58, 456, 1.25, 2), (112, 444, 1.15, 2), (150, 494, 1.2, 1), (34, 520, 1.15, 2), (202, 526, 1, 0), (904, 448, 1.25, 2), (850, 462, 1.15, 1), (936, 512, 1.2, 2), (822, 528, 1.05, 2)))

@bild("faerbe-faser-oelpflanzen", (226, 0, 540, 540))
def faerben():
    o = himmel("#FBE6D2", "#F8DCC4") + pfad("M0 0H560L240 540H0Z", "#FFF1E0") + rect(0, 408, B, 132, "#B9774A") + rect(0, 408, B, 10, "#D39A68") + "".join(rect(x, 418, 4, 130, "#955A33", 0, 'opacity=".5"') for x in (110, 330, 560, 790))
    # Wolle auf der Leine: Farben aus Pflanzen
    o += linie("M-10 42Q480 84 970 36", BRAUN_D, 6)
    def strang(x, y, f, d, h, l=200):
        k = pfad(f"M-20 0C-30 {l*.12} -40 {l*.5} -34 {l*.88}H34C40 {l*.5} 30 {l*.12} 20 0Z", f)
        lo = "".join(f'<ellipse cx="{a}" cy="{r_(l*.88)}" rx="7.5" ry="{b}" fill="none" stroke="{c}" stroke-width="5"/>' for a, b, c in ((-27, 15, f), (-16, 21, h), (-5, 24, f), (6, 23, f), (17, 20, d), (27, 14, d)))
        s = lo + k + in_form(k, pfad(f"M8 -10C24 {l*.4} 20 {l*.8} 14 {l+20}H60V-10Z", d) + "".join(linie(f"M{a*.6} 0C{a*1.3+8} {l*.3} {a*1.3-10} {l*.6} {a*1.1} {l*.9}", c, 3) for a, c in ((-30, h), (-21, d), (-12, h), (-2, d), (8, h), (17, f), (26, "#00000022"))))
        return g(g(k.replace(f, "#7A4B28"), 16, 10, 1, 0, 'opacity=".14"') + s + rect(-28, r_(l*.17), 56, 9, d, 4) + rect(-28, r_(l*.17), 34, 4, h, 2) + rect(-9, -14, 7, 28, HOLZ_H, 2) + rect(8, -14, 7, 28, HOLZ_H, 2), x, y)
    ly = lambda x: 42 + (x/960)*(1-x/960)*4*33 - x/960*3
    for x, (f, d, h), l in ((70, ("#8A5A3A", "#6A4026", "#A9754E"), 180), (176, ("#5F83C9", "#3F5FA3", "#8FAAE0"), 210), (282, ("#6FA05A", "#4F7D40", "#93BE7E"), 190), (388, (GELB, GELB_D, GELB_H), 214), (494, (ORANGE, ORANGE_D, "#FFB068"), 196), (600, (ROT, ROT_D, ROT_H), 212), (706, ("#D9738A", "#B5506A", "#F0A0B0"), 186), (812, ("#8E6CB4", "#6A4C92", "#B596D4"), 206), (918, ("#F3E3C4", "#DDC79E", "#FFFDF6"), 184)): o += strang(x, ly(x), f, d, h, l)
    # drei Töpfe mit Farbbad
    def kessel(x, y, s, f, fh, fd, em, ed, drin=""):
        k = pfad("M-112 -118A112 27 0 0 0 112 -118L98 -16C96 -4 88 0 78 0H-78C-88 0 -96 -4 -98 -16Z", em)
        q_ = "".join(linie(f"M{sx*108} -92C{sx*146} -96 {sx*146} -52 {sx*106} -56", ed, 11) for sx in (-1, 1)) + ell(0, -118, 114, 28, ed) + ell(0, -118, 100, 21, "#3A2216") + in_form(ell(0, -118, 100, 21, "#000"), ell(0, -112, 100, 21, f) + ell(-24, -108, 56, 9, fh) + ell(-26, -108, 32, 4.5, f) + ell(58, -106, 22, 4, fd))
        return schatten(x+14, y, 124*s, 14*s, "#4A2312", .4) + g(q_ + drin + k + in_form(k, pfad("M36 -130C56 -80 50 -30 30 10H130V-130Z", ed) + rect(-88, -92, 14, 62, "#FFFFFF", 7, 'opacity=".45"')) + linie("M-113 -118A113 27 0 0 0 113 -118", ed, 8) + linie("M-113 -119A113 27 0 0 0 0 -92", "#FFFFFF", 4, 'opacity=".7"'), x, y, s)
    o += "".join(linie(f"M{x} 296C{x-18} 278 {x+18} 268 {x} 246", "#FFFFFF", 9, 'opacity=".75"') for x in (240, 276, 474, 510, 700, 738))
    o += kessel(256, 470, .98, "#5F83C9", "#8FAAE0", "#3F5FA3", CREME, "#E3D0AC") + kessel(716, 470, .98, ROT, ROT_H, ROT_D, CREME, "#E3D0AC") 
    # im mittleren Topf hängt gelbe Wolle am Holzlöffel
    wo = "".join(linie(f"M{a} 0C{a-10} 24 {a+8} 50 {a+2} 88", f, 10) for a, f in ((-27, GELB_D), (-16, GELB), (-5, GELB_H), (6, GELB), (17, GELB_H), (27, GELB_D)))
    lo = g(wo, -14, -188) + linie("M-84 -154L62 -200", "#A5672F", 13) + linie("M-84 -157L62 -203", HOLZ_H, 5) + ell(78, -206, 27, 16, HOLZ, -17) + ell(76, -208, 19, 10, "#A5672F", -17) + "".join(linie(f"M{-14+a} -184q3 -13 7 -16", f, 10) for a, f in ((-25, GELB_D), (-14, GELB), (-3, GELB_H), (8, GELB), (19, GELB_D))) + ell(-12, -98, 44, 9, GELB) + linie("M-56 -98A44 9 0 0 0 32 -98", GELB_H, 3)
    o += kessel(488, 492, 1.14, GELB, GELB_H, GELB_D, TUERKIS, TUERKIS_D, lo)
    # vorn: Färberkamille, Lein (blaue Blüten), Ölfläschchen mit Sonnenblumenkernen
    d, fk = vorlage(linie("M0 0Q4 60 14 150", "#6F9A3E", 5) + "".join(linie(f"M{b} {a}l{s*18} -8M{b} {a}l{s*17} 2", "#6F9A3E", 3) for a, b in ((44, 3), (68, 5), (92, 8)) for s in (-1, 1)) + strahlen(27, 18, GELB, GELB_D, "#E8A420", "#C9820F", 4.4, .42)); o += d
    o += "".join(fk(x, y, s, w) for x, y, s, w in ((34, 396, 1, 10), (84, 366, 1.15, 2), (134, 402, 1.05, -10), (62, 446, 1.15, 6), (116, 458, 1.2, -6))) + topf(98, 556, 118, 66, CREME, "#E3D0AC")
    d, le = vorlage(linie("M0 0Q-4 60 -10 150", "#7FA05A", 4) + "".join(linie(f"M{-a*.05} {a}l{s*13} -14", "#7FA05A", 3) for a in (34, 54, 74, 94) for s in (-1, 1)) + "".join(g(pfad("M0 0C-14 -8 -15 -24 0 -25C15 -24 14 -8 0 0Z", f), 0, 0, 1, i*72) for i, f in enumerate(("#8FB6F8", "#5C8BE4", "#5C8BE4", "#7AA3F0", "#A3C4FB"))) + kreis(0, 0, 5, CREME)); o += d
    fla = pfad("M-13 -128H13V-92C34 -80 38 -66 38 -50V-8C38 -2 34 0 30 0H-30C-34 0 -38 -2 -38 -8V-50C-38 -66 -34 -80 -13 -92Z", "#E9F2DC", 'opacity=".9"'); fo = fla
    o += schatten(866, 520, 60, 10, "#4A2312", .4) + g(fo + in_form(pfad("M-13 -128H13V-92C34 -80 38 -66 38 -50V-8C38 -2 34 0 30 0H-30C-34 0 -38 -2 -38 -8V-50C-38 -66 -34 -80 -13 -92Z", "#000"), rect(-40, -72, 90, 90, "#F5C445") + rect(12, -130, 40, 140, "#C98F1C", 0, 'opacity=".4"') + ell(0, -72, 36, 5, "#FFE08A") + rect(-28, -62, 9, 48, "#FFF6D0", 5)) + rect(-15, -144, 30, 22, "#C28449", 5) + rect(2, -144, 13, 22, "#A5672F", 4), 850, 520, 1.05)
    o += "".join(le(x, y, s, w) for x, y, s, w in ((926, 392, 1.05, -4), (950, 440, 1, -12), (900, 436, .9, 8)))
    kern = lambda x, y, w: g(pfad("M-13 0C-8 -8 6 -8 13 0C6 8 -8 8 -13 0Z", "#3A2A2A") + linie("M-9 -1.500H8M-7 3H6", "#E9E2D4", 2), x, y, 1, w)
    return o + "".join(kern(*a) for a in ((784, 520, 20), (806, 508, -30), (768, 506, 70), (912, 526, 10), (890, 512, -50), (796, 530, -8)))

@bild("ernte-verwertung", (216, 0, 540, 540))
def ernte():
    o = rect(0, 0, B, H, "#C9583A") + pfad("M0 0H700L420 540H0Z", "#D66A45")
    # Fenster mit Herbstgarten
    f = rect(300, -20, 360, 300, "#FFE3A3"); o += rect(280, -20, 400, 320, "#7A3A22", 6) + f + in_form(f, himmel("#FFD98A", "#FFF0C4", "#FFF0C4") + schein(400, 90, 200, "#FFFDE8", .95) + kreis(400, 90, 34, "#FFF6CC") + g(huegel(200, "#E2B455", 20, 1) + huegel(236, "#C9A03E", 14, 3)) + laubbaum(600, 250, 1, "#E8883A", "#C9661E", "#F8B060") + laubbaum(520, 236, .5, "#D9563A", "#B53E28", "#F08A6A") + tanne(330, 240, .5, "#8E9A44", "#707C30")) + rect(472, -20, 14, 300, "#7A3A22") + rect(300, 108, 360, 12, "#7A3A22") + rect(262, 280, 436, 20, "#8E4A2C", 4) + rect(262, 280, 436, 6, "#B0643E", 3)
    o += licht(330, 20, "#FFF1C0", .34, 330, 600, 24)
    # Kräuter und Zwiebeln hängen zum Trocknen
    o += rect(-10, 26, 270, 12, "#7A3A22", 5) + rect(706, 26, 270, 12, "#7A3A22", 5)
    d, bu = vorlage("".join(linie(f"M0 6Q{a*.3} 60 {a} {h}", "#5E8A4A", 4) + "".join(blatt(a*t, 6+(h-6)*t, 24, 8, 90-a*.6+s_*46, "#7FAE62" if s_ < 0 else "#557F40", None) for t in (.45, .62, .8, .97) for s_ in (-1, 1)) for a, h in ((-34, 112), (-17, 128), (0, 136), (18, 126), (34, 110))) + "".join(linie(f"M0 4L{a} -26", "#8A7A4A", 4) for a in (-9, -3, 4, 10)) + rect(-12, -8, 24, 14, ROT_D, 4)); o += d + linie("M60 32V52M180 32V52", CREME, 3) + bu(60, 60, 1) + bu(180, 60, .92)
    zw = lambda x, y, s: g(pfad("M-3 -44H5C8 -30 34 -22 34 4C34 26 14 32 0 32C-14 32 -34 26 -34 4C-34 -22 -6 -30 -3 -44Z", "#D98A3A") + pfad("M3 -44H5C8 -30 34 -22 34 4C34 26 14 32 0 32C18 20 22 -14 3 -44Z", "#B5661E") + linie("M-6 -26C-24 -10 -24 14 -10 28M-1 -28C-6 -8 -6 14 0 30", "#F0B06A", 3), x, y, s)
    o += linie("M790 32V210", "#E9C08A", 7) + "".join(zw(*a) for a in ((768, 86, .8), (812, 108, .8), (770, 138, .8), (810, 164, .85), (786, 204, .9)))
    o += linie("M890 32V60", CREME, 3) + "".join(g(pfad("M-6 0C-12 30 -6 60 4 86C12 60 14 30 6 0Z", ROT) + pfad("M2 0C10 30 8 60 4 86C12 60 14 30 6 0Z", "#8E2A1E") + rect(-7, -8, 14, 11, "#5E8A4A", 4), 890+a, 60+b, .85, w) for a, b, w in ((-16, 10, 24), (14, 12, -22), (-4, 30, 8), (18, 48, -26), (-18, 52, 28), (0, 72, 0)))
    # Tisch
    o += rect(0, 414, B, 130, "#9A5A34") + rect(0, 414, B, 12, "#C98550") + "".join(linie(f"M0 {y}C260 {y-10} 620 {y+12} 960 {y-2}", "#7E4526", 4, 'opacity=".6"') for y in (456, 500))
    # Einmachgläser rechts und links
    def glas(x, y, b, h, f, d, deckel, inh, s=1):
        k = pfad(f"M{-b*.4} {-h}H{b*.4}C{b*.4} {-h*.93} {b*.5} {-h*.92} {b*.5} {-h*.82}V-10Q{b*.5} 0 {b*.5-10} 0H{-b*.5+10}Q{-b*.5} 0 {-b*.5} -10V{-h*.82}C{-b*.5} {-h*.92} {-b*.4} {-h*.93} {-b*.4} {-h}Z", f)
        return schatten(x+10, y, b*.62, 9, "#3A170C", .4) + g(k + in_form(k, inh + rect(b*.2, -h, b, h, d, 0, 'opacity=".38"') + rect(-b*.42, -h*.8, b*.1, h*.62, "#FFFFFF", b*.05, 'opacity=".6"')) + rect(-b*.45, -h-16, b*.9, 22, deckel[0], 6) + rect(b*.12, -h-16, b*.33, 22, deckel[1], 6), x, y, s)
    gurke = "".join(g(rect(-13, -40, 26, 84, "#7FA845", 13) + rect(1, -40, 12, 84, "#5F8A32", 8) + "".join(kreis(a, b, 2, "#B9D46C") for a, b in ((-6, -24), (-4, -4), (-7, 16))), x, y, 1, w) for x, y, w in ((-30, -50, 6), (0, -46, -4), (30, -50, 5), (-14, -104, -12), (20, -100, 10)))
    bohn = "".join(ell(x, y, 10, 6.5, c, w) for x, y, c, w in ((random.Random(i).randint(-50, 50), -8-(i*7) % 128, ("#7A2A3A", "#A5475A", "#5E1E2C")[i % 3], i*53 % 180) for i in range(72)))
    o += glas(706, 452, 116, 170, "#DDE8B0", "#6F8A3A", (GELB, GELB_D), rect(-60, -146, 120, 150, "#C9D98A") + gurke) + glas(828, 446, 104, 142, "#E9DCD0", "#5A1E2A", (CREME, SAND), bohn)
    mar = rect(-60, -118, 120, 130, "#D93A4A") + "".join(kreis(x, y, 9, "#A82436") for x, y in ((-26, -30), (4, -60), (20, -24), (-12, -86), (26, -94), (-34, -64))) + rect(-30, -84, 56, 46, CREME, 5) + g(pfad("M0 -10C10 -16 16 -4 10 6L0 16L-10 6C-16 -4 -10 -16 0 -10Z", ROT) + blatt(0, -10, 12, 4, -30, GRUEN, None) + blatt(0, -10, 12, 4, -150, GRUEN, None), -2, -60, 1.1)
    st = pfad("M-52 -4C-40 -26 40 -26 52 -4L58 12L44 6L30 14L14 6L0 14L-14 6L-30 14L-44 6L-58 12Z", ROT) + "".join(kreis(a, b, 3.4, "#FFFDF6") for a, b in ((-34, -8), (-16, -14), (4, -10), (22, -15), (38, -6), (-24, 2), (14, 1))) + rect(-46, 4, 92, 5, GELB, 2)
    o += glas(228, 450, 108, 124, "#F2B0B0", "#7A1626", (CREME, SAND), mar) + g(st, 228, 320, 1)
    # Kürbis in der Mitte
    o += schatten(486, 494, 190, 18, "#3A170C", .45)
    ku = ell(0, -92, 172, 96, "#000"); rp = "".join(ell(a, -90, b, c, f) for a, b, c, f in ((-118, 58, 80, "#EE8424"), (118, 58, 80, "#B9520E"), (-70, 62, 91, "#F7953A"), (74, 62, 91, "#D0650F"), (0, 60, 97, ORANGE))) + ell(16, -86, 46, 92, "#E8791C") + ell(-10, -92, 42, 92, "#FA9A40")
    o += g(rp + linie("M-120 -140C-146 -112 -146 -76 -128 -50", "#FFC27A", 9) + linie("M-74 -160C-92 -124 -92 -80 -78 -44", "#FFC27A", 6, 'opacity=".7"') + ell(0, -176, 44, 14, "#B9520E") + pfad("M-20 -172C-14 -196 -18 -214 -34 -226L-12 -238C6 -222 14 -196 20 -172Z", "#7F9A3E") + pfad("M2 -172C6 -200 0 -222 -12 -238C6 -222 14 -196 20 -172Z", "#5E7A2A") + linie("M22 -182C60 -200 70 -170 92 -186S110 -214 92 -212", "#7F9A3E", 5), 480, 498, 1.02)
    # davor Möhren, Äpfel, Maus
    mo = pfad("M0 -17C24 -20 80 -10 130 0C80 10 24 20 0 17C-10 10 -10 -10 0 -17Z", ORANGE) + pfad("M0 4C50 6 90 4 130 0C80 10 24 20 0 17C-6 14 -6 8 0 4Z", ORANGE_D) + linie("M24 -10V-2M52 -8V0M84 -4V2", "#C85B10", 4) + "".join(blatt(-2, 0, l, 9, w, GRUEN, GRUEN_D) for l, w in ((74, 158), (86, 178), (72, 200)))
    o += schatten(190, 520, 150, 9, "#3A170C", .35) + g(mo, 150, 484, 1, 4) + g(mo, 130, 508, 1.05, -4)
    ap = lambda x, y, s: schatten(x+6, y+33*s, 38*s, 6, "#3A170C", .4) + g(linie("M0 -20Q2 -32 8 -38", BRAUN_D, 5) + blatt(4, -32, 28, 8, -12, "#8CC152", "#5E9640") + in_form(pfad("M0 -20C10 -32 34 -28 34 0C34 24 16 36 4 32C2 31 -2 31 -4 32C-16 36 -34 24 -34 0C-34 -28 -10 -32 0 -20Z", "#000"), rect(-40, -40, 80, 80, "#C9D65C") + pfad("M12 -40C26 -10 22 20 0 40H50V-40Z", "#A5B53C") + ell(-18, -8, 6, 11, "#F1F6B8", 20)), x, y, s)
    o += ap(700, 486, 1.05) + ap(766, 494, .95)
    ma = linie("M-30 -4C-56 4 -60 -20 -84 -12", "#E9A79A", 5) + ell(0, -16, 34, 22, "#A79A94") + in_form(ell(0, -16, 34, 22, "#000"), ell(8, -4, 34, 18, "#857873")) + pfad("M18 -30C34 -34 52 -16 54 -8C44 0 24 0 16 -6Z", "#A79A94") + kreis(20, -34, 11, "#A79A94") + kreis(20, -34, 7, "#E9A79A") + kreis(38, -17, 3, "#1B1B24") + kreis(54, -9, 3.5, "#E9A79A")
    return o + schatten(878, 512, 46, 6, "#3A170C", .4) + g(ma, 880, 512, -.95) + g(pfad("M0 0L30 -12V6L0 14Z", GELB) + pfad("M0 0L30 -12L22 -18Z", GELB_H), 794, 506) 

@bild("saatgut-vermehrung", (226, 0, 540, 540))
def saatgut():
    o = himmel("#1F6F74", "#2F8F8B", "#5DB3A0") + schein(200, 60, 420, "#BFEBD2", .7)
    # Regal mit Samengläsern hinten
    o += rect(-10, 150, 240, 14, "#17555A") + rect(740, 130, 240, 14, "#17555A") + "".join(rect(x, y-h, b, h, "#A9DCCB", 8, 'opacity=".55"') + in_form(rect(x, y-h, b, h, "#000", 8), rect(x, y-h*q, b, h, f)) + rect(x-2, y-h-12, b+4, 15, CREME, 4) for x, y, b, h, q, f in ((20, 150, 52, 78, .6, "#E3B04A"), (86, 150, 46, 64, .7, "#8E4A3A"), (146, 150, 54, 84, .5, "#F1E2C0"), (764, 130, 50, 74, .55, "#6F9A3E"), (828, 130, 56, 60, .7, "#3A2A2A"), (898, 130, 48, 80, .6, "#D98A3A")))
    # Tisch
    o += rect(0, 396, B, 144, HOLZ) + rect(0, 396, B, 12, HOLZ_H) + "".join(linie(f"M0 {y}C300 {y+12} 600 {y-12} 960 {y+4}", HOLZ_D, 4, 'opacity=".55"') for y in (436, 486, 524))
    # Sonnenblumenkopf: reife Kerne in Spiralen (goldener Winkel)
    o += schatten(520, 470, 210, 18, "#5A2E14", .4)
    k = "".join(g(pfad(f"M146 -17C176 -24 {r_(l)} -12 {r_(l+8)} {q}C{r_(l)} 14 176 24 146 17Z", f), 0, 0, 1, i*360/30+w) for w, f, l in ((6, GELB_D, 190), (0, GELB, 206)) for i, q in ((i, (i*7) % 9-4) for i in range(30))) + kreis(0, 0, 160, "#7F9A3E") + kreis(0, 0, 152, "#4A2C1C")
    d, ke = vorlage(pfad("M-10.500 0C-6 -7 5 -7 10.500 0C5 7 -6 7 -10.500 0Z", "#2B2028") + linie("M-7 -1.500H7", "#EDE6D8", 2)); o += d
    d, kh = vorlage(pfad("M-9 0C-5 -6 4 -6 9 0C4 6 -5 6 -9 0Z", "#A5752F") + ell(-1, -1.5, 5, 2, "#D9A84E")); o += d
    s = ""
    for i in range(3, 172):
        ra, a = 11.1*math.sqrt(i), i*2.399963; x, y = ra*cos(a), ra*sin(a)
        if (x+58)**2+(y-92)**2 < 900 or ra > 145: continue   # hier fehlen schon Kerne
        s += (kh if i < 30 else ke)(x, y, .82+.32*ra/146, math.degrees(a))
    leer = "".join(kreis(-58+a, 92+b, 6.5, "#2E1A12") + kreis(-57+a, 94+b, 3.6, "#6E4326") for a, b in ((0, 0), (-15, 6), (14, 8), (-6, 16), (8, -13), (-12, -10)))
    o += g(k + s + leer + in_form(kreis(0, 0, 152, "#000"), ell(110, 90, 150, 170, "#1A0E0A", 0, 'opacity=".22"')), 528, 256, 1.02, 6)
    # Wasserglas mit bewurzeltem Steckling (Minze)
    def glas(x, y):
        st = linie("M0 0C4 -70 -4 -150 2 -250", "#8DB552", 10) + linie("M-3 0C1 -70 -7 -150 -1 -250", "#B9D978", 3)
        wu = "".join(linie(d_, CREME, w) for d_, w in (("M0 -40C-18 -24 -24 -6 -40 14", 4), ("M0 -36C-6 -14 -14 4 -14 28", 4), ("M2 -34C6 -12 10 8 8 30", 4), ("M2 -40C20 -26 26 -4 40 12", 4), ("M0 -58C-16 -50 -30 -40 -44 -22", 3.5), ("M2 -60C18 -52 30 -42 46 -24", 3.5), ("M-12 -8C-20 0 -26 8 -28 22M12 -4C18 6 24 12 24 24", 2.5)))
        bl = "".join(blatt(2, yy, l, l*.4, w, "#6FC49A", "#3A9A72") for yy, l in ((-150, 82), (-196, 70), (-234, 50)) for w in (-20, -160)) + blatt(2, -246, 34, 12, -66, "#8FD9B4", "#6FC49A") + blatt(2, -246, 34, 12, -114, "#8FD9B4", "#6FC49A") + "".join(linie(f"M2 {yy}L{2+s_*l*.8*.94} {r_(yy-l*.8*.34)}", "#A9E3C6", 2.5) for yy, l in ((-150, 82), (-196, 70), (-234, 50)) for s_ in (-1, 1))
        fo = "M-70 -146H70L60 44C60 52 54 56 46 56H-46C-54 56 -60 52 -60 44Z"
        return schatten(x+20, y+56, 90, 12, "#5A2E14", .4) + g(pfad(fo, "#D9F4F2", 'opacity=".32"') + st + in_form(pfad(fo, "#000"), rect(-80, -92, 160, 160, "#8FD6E0", 0, 'opacity=".5"') + ell(0, -92, 68, 10, "#D9F4F2", 0, 'opacity=".85"') + wu + pfad("M34 -150H90V70H24Z", "#17555A", 'opacity=".18"') + rect(-54, -128, 11, 150, "#FFFFFF", 6, 'opacity=".7"')) + f'<ellipse cx="0" cy="-146" rx="69" ry="11" fill="none" stroke="#EAFBF8" stroke-width="4"/>' + rect(-52, 44, 104, 9, "#EAFBF8", 5, 'opacity=".6"') + bl, x, y)
    o += glas(306, 440)
    # Samentüten: Bohne und Ringelblume
    def tuete(x, y, w, f, f2, bi):
        return g(rect(-60, -170, 130, 180, "#5A2E14", 5, 'opacity=".28"') + rect(-68, -180, 130, 180, f, 5) + rect(30, -180, 32, 180, f2, 5) + pfad("M-68 -180H62V-150L50 -156L38 -150L26 -156L14 -150L2 -156L-10 -150L-22 -156L-34 -150L-46 -156L-58 -150L-68 -156Z", CREME) + rect(-50, -132, 94, 98, "#FFFDF6", 8) + g(bi, -3, -83) + rect(-40, -22, 74, 7, CREME, 3), x, y, 1, w)
    boh = "".join(g(pfad("M-8 0C-16 34 -10 62 6 84C16 60 16 30 8 0Z", "#7FB53C") + pfad("M2 0C10 30 8 62 6 84C16 60 16 30 8 0Z", "#5E9A3A") + linie("M-2 20V22M0 40V42M3 58V60", "#CDE58E", 7), x, -40, .95, w) for x, w in ((-18, 12), (16, -14)))
    o += schatten(850, 502, 110, 12, "#5A2E14", .35) + tuete(876, 500, 9, ROT, ROT_D, strahlen(40, 14, ORANGE, ORANGE_D, "#A5521A", "#8A4010", 7)) + tuete(776, 510, -7, GELB, GELB_D, boh)
    # Kerne auf dem Tisch, Ableger im Topf links
    o += "".join(ke(x, y, 1.5, w) for x, y, w in ((436, 486, 20), (470, 500, -30), (512, 488, 60), (548, 506, 10), (590, 490, -20), (404, 508, 80), (630, 508, 35), (488, 522, 0), (668, 494, -50)))
    o += schatten(110, 508, 84, 11, "#5A2E14", .4) + "".join(blatt(100, 424, l, 17, w, GRUEN, GRUEN_D) for l, w in ((86, -150), (100, -118), (108, -88), (98, -60), (82, -30))) + topf(100, 506, 118, 84)
    # Marienkäfer am Glasrand
    return o + g(kreis(0, 0, 9, ROT) + pfad("M0 -9A9 9 0 0 1 0 9Z", ROT_D) + kreis(-8, 0, 5, NACHT_D) + kreis(3, -3, 2, NACHT_D) + kreis(3, 4, 2, NACHT_D), 704, 404, 1, 20)

@bild("forschen-im-garten", (176, 0, 540, 540))
def forschen():
    # Aufsicht auf das Kartoffelbeet
    o = rect(0, 0, B, H, ERDE) + koerner([ERDE_H, "#54301F", "#A8764F", ERDE_D], 90, 0, B, 0, 540, 12, (5, 13)) + pfad("M0 0H960V60C700 90 300 40 0 84Z", ERDE_D, 'opacity=".5"')
    z = random.Random(5)
    fb = lambda f, f2, a: pfad("M0 0C16 -40 78 -44 124 0C78 44 16 40 0 0Z", f) + pfad("M0 0C16 40 78 44 124 0Z", f2) + linie("M4 0H114M28 0L46 -20M56 0L76 -21M84 0L98 -14M28 0L46 20M56 0L76 21M84 0L98 14", a, 3.5)
    d1, b1 = vorlage(fb("#5DA85A", "#3C8048", "#8CCB7E")); d2, b2 = vorlage(fb("#4A9650", "#2F7042", "#7DBE74")); o += d1 + d2
    def trieb(x, y, s, w, st=b1):
        q_ = linie("M0 0H190", "#3C8048", 9) + "".join(st(a, 0, q, v) for a, q, v in ((40, .72, -66), (40, .72, 66), (96, .86, -58), (96, .86, 58), (156, .9, -46), (156, .9, 46), (184, 1.1, 0))); return g(ell(140, 18, 150, 70, "#2E1A12", 0, 'opacity=".25"') + q_, x, y, s, w)
    o += trieb(930, 60, 1, 158, b2) + trieb(960, 330, 1, 196, b2) + trieb(700, 600, .95, -110, b2) + trieb(20, -30, 1, 40, b2) + trieb(-30, 330, .8, -10, b2) + trieb(330, -60, .9, 74, b1) + trieb(960, 540, 1, 204, b1)
    # Klemmbrett mit Zeichnung des Käfers
    def kaefer(x, y, s, w=0, striche=True):
        """Kartoffelkäfer von oben: je Flügeldecke fünf schwarze Streifen, gepunkteter orangefarbener Halsschild"""
        S = "#2A1C18"; be = "".join(linie(d_, "#C9742A", 9) + linie(d_.split("L")[0] + "L" + d_.split("L")[1], "#C9742A", 9) for d_ in ("M-40 -40L-74 -62L-86 -84", "M-54 10L-92 12L-108 30", "M-46 50L-78 74L-84 98", "M40 -40L74 -62L86 -84", "M54 10L92 12L108 30", "M46 50L78 74L84 98"))
        fu = linie("M-14 -112C-24 -130 -40 -138 -52 -136M14 -112C24 -130 40 -138 52 -136", S, 6)
        ko = ell(0, -100, 28, 22, "#E8842C") + kreis(-20, -104, 6, S) + kreis(20, -104, 6, S) + pfad("M0 -112L8 -98H-8Z", S)
        hs = pfad("M-52 -62C-54 -92 -34 -100 0 -100C34 -100 54 -92 52 -62C30 -52 -30 -52 -52 -62Z", "#E8842C"); hs += in_form(hs, pfad("M24 -110H80V-40H20Z", "#C9661E")) + linie("M-7 -88L-3 -70M7 -88L3 -70", S, 5) + "".join(kreis(a, b, 4, S) for a, b in ((-26, -84), (-34, -70), (-20, -68), (26, -84), (34, -70), (20, -68)))
        f = "M0 -62C44 -66 72 -36 72 16C72 70 36 104 0 108C-36 104 -72 70 -72 16C-72 -36 -44 -66 0 -62Z"; fl_ = pfad(f, "#F8E08A")
        st_ = "".join(linie(f"M{s_*a} -56Q{s_*b} 20 {s_*c_} {e}", S, 6.5) for s_ in (-1, 1) for a, b, c_, e in ((5, 7, 4, 100), (16, 26, 11, 92), (28, 43, 22, 86), (40, 59, 36, 76), (52, 73, 52, 56)))
        return g(be + fu + ko + hs + fl_ + in_form(fl_, pfad("M30 -70C60 0 50 60 10 110H90V-70Z", "#DDB64E") + st_) + ell(-34, -22, 5, 20, "#FFFDF0", 16, 'opacity=".9"'), x, y, s, w)
    kl = g(rect(-112, -150, 250, 330, "#2E1A12", 14, 'opacity=".32"') + rect(-126, -164, 250, 330, HOLZ, 14) + rect(40, -164, 84, 330, HOLZ_D, 14) + rect(-108, -140, 214, 288, "#FFFDF6", 4) + rect(66, -140, 40, 288, "#F1E8D8", 4) + rect(-46, -178, 92, 36, METALL_D, 9) + rect(-46, -178, 92, 14, METALL, 7) + kreis(0, -164, 8, "#8A96A0"), 0, 0)
    ze = "".join(linie(d_, "#5C6B8A", 4) for d_ in ("M0 -44C32 -46 50 -24 50 12C50 50 24 74 0 76C-24 74 -50 50 -50 12C-50 -24 -32 -46 0 -44Z", "M-36 -40C-38 -62 -24 -70 0 -70C24 -70 38 -62 36 -40", "M0 -44V76M-14 -42Q-20 14 -10 70M-28 -36Q-36 14 -24 64M14 -42Q20 14 10 70M28 -36Q36 14 24 64", "M-46 -14L-66 -26M-50 14L-74 18M-42 42L-62 58M46 -14L66 -26M50 14L74 18M42 42L62 58", "M-10 -72C-16 -86 -26 -90 -34 -88M10 -72C16 -86 26 -90 34 -88"))
    kl += g(ze, -2, -28, .98) + "".join(linie(f"M-86 {y}H{e}", "#C9C1B0", 5) for y, e in ((82, 84), (102, 60), (122, 76))) + in_form(rect(-52, -72, 52, 124, "#000"), ell(-2, -14, 48, 58, GELB, 0, 'opacity=".45"'))
    o += g(kl, 150, 300, 1, -9) + g(ell(100, 14, 100, 9, "#2E1A12", 0, 'opacity=".3"') + stift(0, 0, 200, 0, BLAU, BLAU_D), 204, 418, 1, 28)
    # Pflanzschild: Kartoffel
    o += g(pfad("M-6 40H18V150L6 168L-6 150Z", "#2E1A12", 'opacity=".3"') + rect(-12, 30, 24, 120, HOLZ) + pfad("M-12 150H12L0 168Z", HOLZ_D) + rect(-64, -44, 140, 92, "#2E1A12", 10, 'opacity=".28"') + rect(-72, -52, 144, 92, HOLZ_H, 10) + rect(20, -52, 52, 92, "#DDA968", 10) + ell(-8, 2, 38, 25, "#C8965A", -8) + in_form(ell(-8, 2, 38, 25, "#000", -8), ell(4, 14, 40, 26, "#A87440", -8)) + "".join(ell(a, b, 4, 2.4, "#8A5A30") for a, b in ((-24, -4), (-6, -8), (8, 6), (-14, 12))) + linie("M22 -10C34 -20 34 -32 46 -36", "#5E9640", 5) + blatt(40, -30, 22, 8, 10, GRUEN, GRUEN_D) + blatt(36, -24, 20, 7, -100, GRUEN, GRUEN_D), 838, 176, .95, 6)
    # Blatt mit Käfer, darüber die Lupe
    o += trieb(330, 470, 1.05, -38, b1)
    cx, cy, R = 476, 226, 156
    o += kreis(cx+16, cy+22, R+24, "#2E1A12", 'opacity=".35"')
    gl = kreis(cx, cy, R, "#CDEBC0"); inn = rect(cx-R, cy-R, 2*R, 2*R, "#5DA85A") + pfad(f"M{cx-R} {cy+110}L{cx+R} {cy-96}V{cy+R}H{cx-R}Z", "#3F8A4C") + linie(f"M{cx-R} {cy+110}L{cx+R} {cy-96}", "#8CCB7E", 13) + linie(f"M{cx-84} {cy+60}L{cx-70} {cy-80}M{cx+20} {cy-8}L{cx+40} {cy-150}M{cx-40} {cy+30}L{cx+80} {cy+150}M{cx+60} {cy-36}L{cx+170} {cy+70}", "#8CCB7E", 7) + pfad(f"M{cx+80} {cy-160}q-34 26 -20 58q34 10 40 -6q40 6 50 -20Z", "#7B4A32")
    inn += ell(cx+10, cy+18, 84, 104, "#1E4A2A", 28, 'opacity=".35"') + kaefer(cx-4, cy+2, 1.02, 30)
    inn += pfad(f"M{cx-R} {cy-40}A{R} {R} 0 0 1 {cx-20} {cy-R}L{cx-50} {cy-R+40}A{R-30} {R-30} 0 0 0 {cx-R+30} {cy-10}Z", "#FFFFFF", 'opacity=".3"')
    # Griff und Hand
    w = 40; gx, gy = cx+(R+10)*cos(math.radians(w)), cy+(R+10)*sin(math.radians(w))
    o += g(rect(0, -4, 250, 40, "#2E1A12", 18, 'opacity=".3"'), gx, gy+20, 1, w) + in_form(gl, inn) + f'<circle cx="{cx}" cy="{cy}" r="{R+7}" fill="none" stroke="{GELB_D}" stroke-width="20"/><path d="M{r_(cx-(R+7)*cos(.6))} {r_(cy+(R+7)*sin(.6))}A{R+7} {R+7} 0 0 1 {r_(cx+(R+7)*cos(.9))} {r_(cy-(R+7)*sin(.9))}" fill="none" stroke="{GELB}" stroke-width="20" stroke-linecap="round"/>'
    o += g(rect(-2, -15, 40, 30, METALL_D, 4) + rect(-2, -15, 40, 12, METALL, 4) + rect(30, -21, 210, 42, ROT, 18) + rect(30, 2, 210, 19, ROT_D, 10) + rect(48, -14, 150, 7, ROT_H, 4), gx, gy, 1, w)
    h, hd = HAUT[1]
    fa = rect(120, -52, 420, 104, h, 44) + rect(120, 8, 420, 44, hd, 22) + rect(210, -66, 400, 132, TUERKIS, 26) + rect(210, 6, 400, 60, TUERKIS_D, 26) + "".join(rect(a, -36, 34, 74, h, 17) + rect(a+19, -30, 15, 64, hd, 8) for a in (74, 108, 142)) + pfad("M96 44C100 62 170 70 200 48V20H110Z", hd) + pfad("M176 -48C140 -66 96 -58 74 -40C64 -30 76 -18 90 -24C116 -32 150 -30 176 -18Z", h)
    o += g(fa, gx, gy, 1, w)
    return o + g(linie("M-34 14C-10 18 20 18 40 12", "#D9B98A", 13) + linie("M36 10L46 -8M38 12L54 0", "#D9B98A", 3.5) + kreis(-6, -4, 21, "#A5532F") + linie("M-6 -4C0 -10 6 0 -4 6C-18 8 -20 -12 -6 -18C12 -18 14 6 0 14", "#E3A06A", 5), 470, 500, .95)

@bild("gartenjahr-klima", (180, 0, 600, 540))
def gartenjahr():
    # vier Streifen: Winter, Frühling, Sommer, Herbst; ein Baum und ein Beet laufen durch alle
    X = (0, 300, 480, 660, 960)
    grenz = lambda i: [(-30, 0), (X[1], 0), (X[2], 0), (X[3], 0), (990, 0)][i][0]
    def feld(i, inhalt): return in_form(rect(grenz(i), -20, grenz(i+1)-grenz(i), 600, "#000"), inhalt)
    hi_ = [("#7FA3D9", "#BCD3F0", "#E6EFFA"), ("#A9E0F0", "#D4F0EC", "#F3F9DC"), ("#4FB4EC", "#9BD8F5", "#E3F4EE"), ("#F6A65C", "#FBCF8E", "#FDEBC4")]
    bo_ = [("#F2F7FF", "#D9E5F5", "#C3D4EC"), ("#B5DB76", "#9CCB5C", "#86B94A"), ("#7DBB4C", "#63A53E", "#4E9034"), ("#D9B04A", "#C4973A", "#AD8030")]
    kr_ = [None, ("#F7B5CC", "#E88FB0", "#FDDCE8"), ("#43A565", "#267A4E", "#74C98A"), ("#EC7F33", "#C95A20", "#F9B05A")]
    ks = ((480, 130, 118), (374, 168, 92), (586, 168, 92), (426, 90, 84), (540, 88, 86), (330, 226, 58), (630, 226, 58), (480, 214, 84)); form = "".join(kreis(*k, "#000") for k in ks)
    stamm = pfad("M446 440C464 400 462 340 456 288C430 250 402 236 380 214L392 200C420 216 446 224 466 246L468 150H494L496 246C516 222 546 214 572 198L582 212C556 236 528 252 508 288C502 340 500 400 518 440Z", "#000")
    z = random.Random(3); o = ""
    for i in range(4):
        f = himmel(*hi_[i]); a, b, c_ = bo_[i]
        f += {0: wolke(120, 80, 1.1, "#E6EFFA") + wolke(280, 130, .7, "#E6EFFA"), 1: wolke(400, 40, .7), 2: "", 3: wolke(850, 160, 1, "#FFE9CC", .8)}[i]
        f += huegel(330, b, 34, 1) 
        if i == 0: f += "".join(tanne(x, y, s, "#5E8FA0", "#456F86") + g(pfad("M0 -170L16 -132L4 -138L-8 -130L-18 -134ZM-32 -84L-46 -64L-20 -72L-4 -62L16 -74L30 -64H46L30 -86Z", "#FFFFFF"), x, y, s) for x, y, s in ((60, 330, .8), (130, 326, .6)))
        if i == 3: f += laubbaum(880, 326, .7, "#D9563A", "#B53E28", "#F08A6A") + laubbaum(796, 320, .5, "#EFA93C", "#CF8A24", "#FAD07A") + kreis(720, 90, 44, "#FFE2A0")
        f += pfad("M-30 372C200 350 700 352 990 376V560H-30Z", a) + pfad("M-30 408C260 392 700 396 990 410V560H-30Z", b)
        # Baum
        vor, f = f, ""; sf = ("#7A5A4E", "#5C4038") if i == 0 else (BRAUN, BRAUN_D); f += ell(494, 440, 150, 16, "#1B2440", 0, 'opacity=".18"') + stamm.replace("#000", sf[0]) + in_form(stamm, rect(486, 100, 200, 400, sf[1]))
        if i == 0:
            ae = "M462 262C430 214 400 190 340 170M428 214C420 170 410 130 392 90M398 192C372 160 352 140 318 126M470 210C462 150 456 90 440 40M456 110C440 90 428 70 420 40M412 140C396 120 372 100 352 90M380 184C350 186 330 196 306 212M476 180C480 120 480 70 476 30"
            f += linie(ae, sf[0], 11) + linie("M392 90L376 62M318 126L296 124M352 90L336 66M440 40L432 16M306 212L286 212M340 170L318 158", sf[0], 6) + linie("M340 164C372 176 392 184 414 200M388 88C396 104 400 118 406 134M318 120C340 128 354 138 368 150M304 206C326 192 342 184 360 180M438 38C446 64 452 88 456 110", "#FFFFFF", 5)
            f += "".join(kreis(x, y, r, "#FFFFFF", 'opacity=".95"') for x, y, r in ((z.randint(10, 340), z.randint(10, 340), z.choice((3, 4, 5, 6))) for _ in range(34)))
        else:
            h, d, g_ = kr_[i]; f += form.replace("#000", h) + in_form(form, ell(630, 240, 190, 130, d, -20) + "".join(kreis(x, y, r, g_) for x, y, r in ((370, 80, 40), (440, 50, 44), (530, 60, 38), (576, 120, 34), (390, 160, 30), (640, 190, 24))) + "".join(kreis(x, y, r, d) for x, y, r in ((420, 236, 34), (500, 262, 40), (540, 180, 26), (440, 150, 20))))
            if i == 1: f += "".join(g("".join(ell(6*cos(a), 6*sin(a), 5.5, 4.5, "#FFFFFF", math.degrees(a)) for a in [k*2*pi/5 for k in range(5)]) + kreis(0, 0, 3, GELB), x, y) for x, y in ((372, 110), (398, 72), (430, 100), (412, 144), (452, 60), (462, 130), (366, 176), (436, 186), (400, 210), (466, 214), (360, 232), (450, 244), (420, 30), (470, 26)))
            if i == 2: f += sonne(560, 0, 1) if False else "".join(g(kreis(0, 0, 11, ROT) + pfad("M3 -10A11 11 0 0 1 3 10C8 4 8 -4 3 -10Z", ROT_D) + kreis(-4, -4, 2.6, "#FFC2B2") + linie("M0 -10Q1 -16 5 -20", BRAUN_D, 3), x, y) for x, y in ((506, 90), (560, 70), (540, 140), (590, 150), (508, 180), (566, 216), (520, 246), (600, 226)))
            if i == 3:
                d_, bl = vorlage(blatt(-10, 0, 22, 8, 0, "#F9C04A", "#D9861E")); f += d_ + "".join(bl(x, y, s, w) for x, y, s, w in ((660, 190, 1.2, 30), (700, 250, 1.2, -40), (740, 200, 1.1, 70), (690, 316, 1.2, 10), (770, 290, 1.1, 130), (820, 240, 1, 20), (650, 350, 1.1, -20), (640, 120, 1.2, 60), (628, 170, 1.2, 0), (860, 380, 1.1, 0), (720, 394, 1.2, 10), (650, 412, 1.2, 160), (800, 402, 1.2, -20)))
        f = vor + g(g(f, -480, -440), 480, 440, 1.24)
        # Beet
        f += pfad("M-30 450H990V560H-30Z", "#5F3522") + pfad("M-30 450H990V466C700 476 300 458 -30 470Z", ERDE_H if i else "#FFFFFF") + koerner([ERDE_H, "#3E2114"], 14, max(0, X[i]), X[i+1], 484, 532, i+3, (4, 9))
        o += feld(i, f)
    # Winter: Schneemann, Vogelhaus, Grünkohl unter Schnee
    sm = ell(0, 0, 62, 54, "#FFFFFF") + in_form(ell(0, 0, 62, 54, "#000"), ell(26, 14, 60, 60, "#D3E0F2")) + kreis(0, -72, 40, "#FFFFFF") + in_form(kreis(0, -72, 40, "#000"), ell(18, -62, 40, 42, "#D3E0F2")) + kreis(-12, -80, 4.5, NACHT_D) + kreis(14, -80, 4.5, NACHT_D) + pfad("M0 -74L34 -64L0 -62Z", ORANGE) + linie("M-34 -40C-10 -26 14 -26 36 -42", ROT, 13) + linie("M24 -34L34 4", ROT_D, 13) + pfad("M-34 -106C-30 -124 30 -124 34 -106Z", BLAU_D) + rect(-22, -146, 44, 34, BLAU, 8) + kreis(0, -14, 4.5, NACHT_D) + kreis(0, 8, 4.5, NACHT_D) + linie("M-56 -20L-92 -48M-80 -38L-94 -30", BRAUN, 6)
    o += ell(180, 452, 90, 12, "#8FA9CF", 0, 'opacity=".5"') + g(sm, 170, 400, 1.02)
    d, kohl = vorlage("".join(ell(a, b, 14, 9, f, w) for a, b, f, w in ((-16, -8, "#4F8A6A", 24), (16, -8, "#2F6650", -24), (-10, -20, "#5E9A78", 40), (10, -20, "#3F7A5E", -40), (0, -14, "#5E9A78", 0))) + pfad("M-20 -22C-14 -38 14 -38 20 -22C10 -16 -10 -16 -20 -22Z", "#FFFFFF")); o += d + "".join(kohl(x, 480, 1.15) for x in (50, 262)) 
    # Frühling: Krokusse, Tulpen, Keimlinge
    d, tu = vorlage(linie("M0 0V-50", "#5E9A3A", 5) + blatt(0, 0, 44, 7, -68, "#7DB33F", "#5E9A3A") + blatt(0, 0, 40, 7, -114, "#7DB33F", "#5E9A3A") + pfad("M-15 -74L-8 -64L0 -78L8 -64L15 -74C20 -50 10 -44 0 -44C-10 -44 -20 -50 -15 -74Z", ROT) + pfad("M0 -78L8 -64L15 -74C20 -50 10 -44 0 -44Z", ROT_D)); o += d
    d, tg = vorlage(linie("M0 0V-50", "#5E9A3A", 5) + blatt(0, 0, 44, 7, -68, "#7DB33F", "#5E9A3A") + blatt(0, 0, 40, 7, -114, "#7DB33F", "#5E9A3A") + pfad("M-15 -74L-8 -64L0 -78L8 -64L15 -74C20 -50 10 -44 0 -44C-10 -44 -20 -50 -15 -74Z", GELB) + pfad("M0 -78L8 -64L15 -74C20 -50 10 -44 0 -44Z", GELB_D)); o += d
    o += tg(340, 470, .95) + tu(376, 470, .95) + tg(414, 470, .95) + tu(324, 484, 1.15) + tg(358, 486, 1.15) + tu(394, 486, 1.15) + tg(430, 484, 1.15)
    # Sommer: Salat, Sonnenblume, Gießkanne
    d, sa = vorlage(pfad("M0 4C-30 2 -38 -20 -26 -26C-24 -40 -8 -36 0 -30C8 -36 24 -40 26 -26C38 -20 30 2 0 4Z", "#8CC152") + pfad("M0 4C-16 0 -20 -16 -10 -21C0 -30 16 -24 16 -14C18 -5 10 2 0 4Z", "#C9E58E")); o += d
    o += linie("M622 478V350", "#4E8339", 7) + blatt(622, 416, 36, 12, -30) + blatt(622, 430, 40, 13, -150) + g(strahlen(38, 16, GELB, GELB_D, BRAUN, BRAUN_D, 8, .42), 618, 344, .92) + sa(516, 486, 1) + sa(574, 490, 1.05) + sa(632, 488, .9)
    # Herbst: Kürbisse, Regentonne
    kb = "".join(ell(a, -26, b, 27, f) for a, b, f in ((-28, 18, "#EE8424"), (28, 18, "#B9520E"), (-13, 18, "#F7953A"), (14, 18, "#D0650F"), (0, 16, ORANGE))) + pfad("M-5 -50C-3 -60 -6 -66 -12 -70L-3 -74C4 -68 5 -58 6 -50Z", "#5E7A2A"); o += g(kb, 728, 488, 1.2) + g(kb, 802, 496, .85)
    to = pfad("M-52 -130H52C64 -90 64 -40 52 0H-52C-64 -40 -64 -90 -52 -130Z", "#3F8A7A"); o += rect(902, 176, 70, 286, "#A5563A") + "".join(rect(x, 176, 3, 286, "#7E3D28") for x in (918, 938)) + rect(902, 176, 12, 286, "#C06A48") + pfad("M868 172L980 96V178H868Z", "#7A3A2A") + pfad("M868 172L980 96V108L880 176Z", "#9A4E38") + rect(860, 172, 110, 12, METALL_D, 6) + rect(860, 172, 110, 4, METALL, 3) + linie("M884 184V214Q884 226 876 232V320", "#9FABB5", 11) + ell(870, 462, 78, 11, "#5A2E14", 0, 'opacity=".3"') + g(ell(0, -130, 52, 11, "#1F5F55") + ell(0, -127, 45, 8, "#6FC4D6") + to + in_form(to, rect(16, -140, 60, 150, "#2C6A5E") + rect(-44, -110, 8, 80, "#7FC4B2", 4)) + "".join(linie(f"M{-a} {y}Q0 {y+10} {a} {y}", "#1F5F55", 6) for y, a in ((-98, 58), (-32, 58))) + ell(0, -130, 52, 11, "none", 0, 'stroke="#7FC4B2" stroke-width="5"') + rect(-10, -22, 20, 10, GELB_D, 3), 872, 460)
    return o + "".join(rect(x-2, 0, 4, 540, "#FFFFFF", 0, 'opacity=".55"') for x in X[1:4]) + g(linie("M0 0Q10 -14 20 0Q30 -14 40 0", "#5B6E9A", 4), 250, 60, .9)
