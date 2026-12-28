"""Unterricht gestalten, Teil d: Didaktik (Differenzierung bis KI)."""
from bauen import bild
from kit import *

F1, F2, F3, F4 = "#DCCBF7", "#CBB4F0", "#9B78D6", "#3F2A73"

def poly(p, f, e=""): return pfad("M" + "L".join(f"{r_(round(float(x), 1))} {r_(round(float(y), 1))}" for x, y in p) + "Z", f, e)
def klipp(form, inhalt):
    i = neu_id(); return f'<clipPath id="{i}">{form}</clipPath><g clip-path="url(#{i})">{inhalt}</g>'
def himmel(*farben):
    d, v = verlauf([(i / (len(farben) - 1), c, 1) for i, c in enumerate(farben)]); return d + rect(0, 0, B, H, v)

# ---------- 1 Differenzierung: drei Wege über den Bach ----------
def igel(x, y, s=1):
    """Igel von der Seite, läuft nach rechts, Füße bei y"""
    z = random.Random(4); o = "".join(ell(a, -5, 10, 7, "#7A4A34") for a in (-30, -6, 22, 40))
    rueck = [(-58, -8)]
    for i in range(15):
        t = pi - i * pi * .93 / 14; rueck += [(-6 + 66 * cos(t - .09), -14 - 66 * sin(t - .09)), (-6 + 50 * cos(t + .02) , -14 - 50 * sin(t + .02))]
    o += poly(rueck + [(30, -10)], "#6B4230") + pfad("M-52 -12C-54 -74 32 -80 38 -16Z", "#8A5A3C")
    for q in range(34):
        a, b = z.uniform(-44, 22), z.uniform(-56, -18)
        if ((a + 8) / 44) ** 2 + ((b + 14) / 48) ** 2 < 1: o += linie(f"M{a:.0f} {b:.0f}l-9 -9", "#C99A6B" if q % 2 else "#4E2F22", 3.5)
    o += pfad("M18 -50C38 -56 54 -38 66 -30L80 -24C84 -20 80 -14 74 -14C60 -6 40 -4 22 -8C8 -18 6 -40 18 -50Z", "#F1C9A0") + pfad("M22 -8C40 -4 60 -6 74 -14C60 -14 40 -14 22 -8Z", "#D9A87E")
    return g(o + kreis(80, -21, 7, NACHT) + kreis(48, -30, 5.5, "#1B1320") + kreis(46.5, -32, 1.8, "#FFF") + ell(24, -46, 9, 11, "#C98B62", -20) + ell(24, -45, 4.5, 6, "#8A5A3C", -20) + linie("M58 -16q7 4 13 0", "#8A4A34", 2.5) + ell(52, -18, 6, 4, "#F0806A", 0, 'opacity=".5"'), x, y, s)
def fuchs(x, y, s=1):
    """Fuchs von der Seite, trabt nach rechts"""
    o = pfad("M-42 -44C-80 -36 -118 -62 -112 -102C-92 -108 -84 -74 -40 -70Z", ORANGE) + pfad("M-112 -102C-92 -108 -86 -88 -74 -80C-88 -82 -92 -72 -96 -66C-108 -74 -116 -88 -112 -102Z", CREME)
    bein = lambda d, f: linie(d, f, 12)
    o += bein("M-22 -38L-18 -18L-24 0", ORANGE_D) + bein("M30 -38L44 -20L44 -2", ORANGE_D) + linie("M-23 -9L-24 0", "#4A2A22", 12) + linie("M44 -12V-2", "#4A2A22", 12)
    o += ell(2, -52, 52, 27, ORANGE) + bein("M-36 -42L-44 -20L-36 0", ORANGE) + bein("M20 -40L20 -16L30 0", ORANGE) + linie("M-40 -10L-36 0", "#4A2A22", 12) + linie("M23 -10L30 0", "#4A2A22", 12)
    o += pfad("M22 -40C40 -36 54 -50 52 -66C44 -54 32 -48 22 -40Z", CREME)
    o += poly(((30, -96), (32, -132), (54, -106)), ORANGE_D) + poly(((48, -104), (66, -134), (72, -98)), ORANGE) + poly(((55, -104), (65, -122), (68, -102)), "#4A2A22")
    o += pfad("M28 -90C30 -114 70 -114 78 -90L104 -74C106 -70 102 -66 96 -66C82 -52 44 -52 34 -68C30 -74 28 -82 28 -90Z", ORANGE) + pfad("M46 -72C62 -78 80 -76 102 -72C100 -66 94 -66 92 -64C78 -52 52 -54 40 -66Z", CREME)
    return g(o + kreis(103, -73, 6, "#2A1A1A") + kreis(66, -85, 5, "#1B1320") + kreis(64.5, -87, 1.7, "#FFF") + linie("M60 -95q7 -4 13 0", "#9C4A12", 3), x, y, s)
def eichhorn(x, y, s=1):
    """Eichhörnchen von der Seite, hüpft nach rechts und trägt eine Nuss"""
    R, RD, RH = "#C4572A", "#9E3F1C", "#E0763F"
    o = pfad("M-20 -16C-78 -8 -100 -64 -74 -104C-54 -136 -12 -128 -12 -102C-12 -86 -32 -86 -38 -94C-52 -82 -48 -50 -14 -40Z", R) + pfad("M-30 -30C-62 -34 -78 -66 -64 -96C-52 -116 -28 -118 -22 -106", "none", f'stroke="{RH}" stroke-width="11" stroke-linecap="round"')
    o += ell(-6, -10, 24, 8, RD, -8) + pfad("M-26 -14C-34 -46 -6 -64 20 -58C38 -50 38 -26 26 -12C8 -2 -14 -2 -26 -14Z", R) + pfad("M14 -52C32 -46 34 -24 24 -14C14 -12 8 -20 10 -30Z", "#F6DDB8")
    o += ell(-12, -22, 18, 21, RD, 20) + ell(-4, -5, 19, 7, R)
    o += poly(((20, -84), (16, -116), (34, -92)), RD) + poly(((34, -88), (42, -116), (48, -84)), R) + linie("M16 -114l-4 -9M42 -114l2 -10", RD, 4)
    o += pfad("M14 -70C12 -100 52 -102 58 -76C70 -70 68 -60 58 -58C44 -46 18 -50 14 -70Z", R) + pfad("M36 -62C46 -70 62 -70 66 -66C62 -56 46 -52 36 -62Z", "#F6DDB8") + kreis(66, -68, 4, "#2A1A1A") + kreis(42, -76, 5, "#1B1320") + kreis(40.5, -78, 1.7, "#FFF")
    o += ell(48, -38, 12, 14, "#A9713A") + pfad("M35 -42C36 -56 60 -56 61 -42Z", BRAUN_D) + linie("M48 -52v-6", BRAUN_D, 3) + linie("M22 -42Q34 -30 46 -34", RH, 10)
    return g(o, x, y, s)

@bild("did-differenzierung", (215, -70, 610, 610))
def differenzierung():
    o = himmel("#A9DDF0", "#E6F5E4") + rect(0, -200, B, 201, "#A9DDF0") + wolke(520, -26, .8) + sonne(150, 70, 40) + wolke(330, 66, .75) + wolke(880, 96, .9)
    o += huegel(176, "#B9DB9A", 24, 2) + "".join(tanne(x, y, s, "#77B583", "#5F9F72") for x, y, s in ((70, 172, .5), (108, 180, .38), (330, 178, .34), (362, 172, .46), (600, 168, .4), (880, 176, .5), (916, 170, .36)))
    o += huegel(204, "#9ECC6E", 10, 4)
    o += laubbaum(866, 260, .86) + laubbaum(118, 262, .78) + busch(226, 214, .55) + busch(628, 196, .42)
    # Wege vom Start (links) zum Ziel (rechts)
    weg = lambda d: linie(d, "#D9B97A", 25) + linie(d, "#EFD69A", 19)
    o += weg("M-20 380C90 370 130 280 380 268") + weg("M100 350C190 340 260 370 386 366") + weg("M60 362C130 400 160 494 300 492")
    o += weg("M576 268C630 262 660 262 704 270") + weg("M590 368C660 370 680 320 720 296") + weg("M660 490C780 480 790 360 752 300")
    # Bach
    bach = "M448 196C444 240 408 290 392 350C374 420 334 470 318 560H664C646 470 606 420 590 350C576 290 520 244 500 196Z"
    o += pfad(bach, "#C9A86A", 'transform="translate(-9 0)"') + pfad(bach, "#C9A86A", 'transform="translate(9 0)"') + pfad(bach, "#5FB2E0")
    o += klipp(pfad(bach, "#000"), pfad("M480 196C490 260 560 300 572 370C588 440 620 490 650 560H700V196Z", "#4A9BCF") + "".join(linie(f"M{x} {y}q{w*.25:.0f} -7 {w*.5:.0f} 0t{w*.5:.0f} 0", "#CDEBFA", 4) for x, y, w in ((458, 224, 30), (420, 312, 44), (512, 318, 40), (430, 404, 52), (522, 414, 56), (390, 534, 60), (540, 526, 66), (470, 300, 26))))
    # 1: hölzerne Bogenbrücke mit Geländer, der Fuchs läuft hinüber
    o0, o = o, ''
    o += ell(480, 292, 124, 14, "#1F4F7A", 0, 'opacity=".28"')
    def bogen(dy, f, w):
        return linie(f"M366 {286+dy}Q480 {222+dy} 594 {286+dy}", f, w)
    pf = lambda t, dy: (366 + 228 * t, (1-t)**2 * (286+dy) + 2*t*(1-t) * (222+dy) + t*t * (286+dy))
    for t in (.06, .28, .5, .72, .94):
        x, y = pf(t, -20); o += rect(x-4, y-40, 8, 42, BRAUN, 3)
    o += bogen(-58, BRAUN, 8)
    o += bogen(-8, HOLZ_H, 30) + "".join(linie(f"M{pf(t, -20)[0]:.0f} {pf(t, -20)[1]:.0f}l{(t-.5)*8:.0f} 24", HOLZ, 3) for t in [i/16 for i in range(1, 16)]) + bogen(8, HOLZ_D, 11)
    o += fuchs(470, pf(.5, -8)[1] + 1, .74)
    for t in (.02, .26, .74, .98):
        x, y = pf(t, 6); o += rect(x-6, y-46, 12, 50, HOLZ, 4) + rect(x+1, y-46, 5, 50, HOLZ_D, 2) + kreis(x, y-47, 7.5, HOLZ_H)
    o += bogen(-38, HOLZ_D, 9) + bogen(-42, HOLZ_H, 4)
    o = o0 + g(o, -86, -58, 1.18)
    # 2: Trittsteine, das Eichhörnchen springt
    for x, y, a in ((390, 388, 30), (444, 380, 31), (506, 388, 33), (572, 378, 30)):
        st = ell(x, y, a, 14, "#AEB6BC")
        o += ell(x, y+11, a+8, 13, "#2F77A8", 0, 'opacity=".6"') + linie(f"M{x-a-8} {y+12}q{a+8} 19 {2*a+16} 0", "#CDEBFA", 3) + ell(x, y+7, a, 15, "#7C8790") + st + ell(x-8, y-4, a*.5, 6, "#D2D8DC")
    o += ell(524, 388, 24, 5, "#3F4A52", 0, 'opacity=".35"') + eichhorn(522, 366, .84)
    o += linie("M450 372Q462 334 492 346", "#FFFFFF", 3.5, 'opacity=".8" stroke-dasharray="2 10"')
    # 3: dicker Baumstamm, darauf der Igel
    o0, o = o, ''
    o += ell(496, 516, 190, 15, "#1F4F7A", 0, 'opacity=".35"')
    st = pfad("M312 462C420 452 560 456 668 462V508C560 514 420 514 312 506Z", BRAUN)
    o += st + klipp(st, rect(300, 490, 400, 40, BRAUN_D) + "".join(linie(f"M{x} {y}h{w}", BRAUN_D if y < 490 else "#4A2818", 4) for x, y, w in ((350, 474, 50), (430, 482, 70), (540, 470, 40), (598, 480, 46), (368, 498, 60), (500, 500, 80))) + rect(300, 456, 400, 8, "#A56A40"))
    o += ell(668, 485, 13, 23, BRAUN_D) + ell(312, 484, 17, 23, BRAUN_D) + ell(314, 483, 14, 20, HOLZ_H) + f'<ellipse cx="314" cy="483" rx="8" ry="12" fill="none" stroke="{HOLZ}" stroke-width="3"/>' + ell(314, 483, 2.5, 4, HOLZ)
    o += linie("M604 462l14 -22l12 4", BRAUN, 9) + blatt(628, 444, 26, 10, -20) + igel(440, 463, 1.05)
    o = o0 + g(o, 0, 18)
    # Wegweiser am Start: drei Schilder, drei Wege
    o += schatten(272, 346, 30, 6, "#2F5A2A", .3) + rect(264, 244, 11, 102, BRAUN, 4) + rect(270, 244, 5, 102, BRAUN_D, 2)
    for y, f, f2, w in ((250, GELB, GELB_D, -8), (276, CREME, SAND, 2), (302, HOLZ_H, HOLZ, 10)):
        o += g(poly(((-24, -10), (30, -10), (46, 0), (30, 10), (-24, 10)), f) + poly(((-24, 2), (43, 2), (30, 10), (-24, 10)), f2), 270, y, 1, w)
    # Ziel: Fahne und Picknick am anderen Ufer
    o += schatten(758, 296, 96, 13, "#2F5A2A", .25)
    deck = poly(((676, 294), (728, 262), (842, 270), (800, 308)), CREME)
    o += deck + klipp(deck, "".join(rect(668 + i*30, 240, 14, 90, ROT, 0, 'opacity=".75" transform="skewX(0)"') for i in range(7)) + "".join(rect(660, 266 + i*20, 200, 9, ROT, 0, 'opacity=".55" transform="rotate(4 750 285)"') for i in range(3)))
    o += linie("M760 256Q786 222 812 256", HOLZ_D, 7) + halb(pfad("M756 254H818L808 290H766Z", HOLZ), 790) + rect(752, 250, 70, 10, HOLZ_H, 5) + linie("M766 270H806M770 280H802", HOLZ_D, 3)
    o += kreis(718, 280, 11, ROT) + kreis(734, 288, 10, GELB) + linie("M718 269q2 -8 7 -9", GRUEN_D, 4) + kreis(715, 277, 3, ROT_H)
    o += rect(694, 92, 10, 190, CREME, 5) + rect(700, 92, 4, 190, "#C9B58A", 2) + kreis(699, 90, 9, GELB)
    fa = pfad("M703 100C736 84 756 124 800 106V166C756 186 736 146 703 162Z", ROT)
    o += fa + klipp(fa, pfad("M736 80C756 110 756 150 746 190H820V80Z", ROT_D)) + g(poly([(20*(1 if k % 2 == 0 else .45)*sin(k*pi/5), -20*(1 if k % 2 == 0 else .45)*cos(k*pi/5)) for k in range(10)], GELB), 732, 130, 1, 8)
    # Vordergrund: Schilf, Blumen, ein Frosch auf dem Seerosenblatt
    o += pfad("M548 449A30 11 0 1 0 606 443L578 449Z", GRUEN_D) + g(ell(0, 0, 16, 11, "#7CC04A") + kreis(-8, -10, 7, "#7CC04A") + kreis(8, -10, 7, "#7CC04A") + kreis(-8, -11, 3, NACHT) + kreis(8, -11, 3, NACHT) + linie("M-7 0q7 5 14 0", "#3F6A20", 2.5), 578, 440)
    for x, y, h in ((668, 556, 96), (690, 560, 72), (650, 560, 60), (306, 560, 84), (284, 562, 58)):
        o += linie(f"M{x} {y}q4 {-h*.6:.0f} 2 {-h}", GRUEN_D, 5) + rect(x-4, y-h-20, 12, 34, BRAUN, 6)
    o += gras(40, 540, 1.3) + gras(230, 545, 1) + gras(740, 545, 1.2) + gras(930, 540, 1.3)
    for x, y, f in ((90, 470, CREME), (160, 520, GELB), (210, 436, ROT), (770, 520, CREME), (836, 440, GELB), (900, 500, ROT), (44, 420, GELB)):
        o += blume(x, y+30, 30, .8, f, GELB_D if f != GELB else ORANGE, 5)
    return o + licht(24, -240, a=.18, lang=940)

# ---------- 2 Inklusion: alle halten das Schwungtuch ----------
def griff(x, y, haut, w=0):
    """Kinderfaust, die den Saum bei (x, y) von oben umfasst"""
    h, d = HAUT[haut]
    return g(ell(0, -2, 15, 12, h) + "".join(linie(f"M{a} -2V12", "#8A5238", 10.5) + linie(f"M{a} -3V11", h, 8) for a in (-9, 0, 9)) + linie("M14 -4Q18 6 11 9", h, 7), x, y, 1, w)
def hoergeraet(x, y, s=1):
    """kleines Hörgerät hinter dem rechten Ohr, (x, y) = Ohrmitte"""
    return g(linie("M5 -13C15 -13 17 1 10 9", "#D5DEE6", 7) + linie("M9 -10C13 -6 14 0 11 5", "#8595A8", 2.5) + linie("M5 -13C-1 -15 -3 -8 -1 -2", "#EEF6FA", 2.2) + kreis(-1, 0, 3.2, "#EEF6FA"), x, y, s)
def ball(x, y, r, f, fd):
    return kreis(x, y, r, f) + klipp(kreis(x, y, r, "#000"), kreis(x+r*.55, y+r*.55, r*1.05, fd)) + ell(x-r*.38, y-r*.42, r*.26, r*.18, "#FFFFFF", -40, 'opacity=".8"')
def kurve(p, n=7):
    """Punkte auf einer Bezierkurve"""
    out = []
    for i in range(n+1):
        t, q = i/n, list(p)
        while len(q) > 1: q = [(a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t) for a, b in zip(q, q[1:])]
        out.append(q[0])
    return out

@bild("did-inklusion", (148, -124, 664, 664))
def inklusion():
    o = rect(0, -200, B, 201, "#8FCBF0") + himmel("#8FCBF0", "#DDF1FB") + wolke(360, -52, .8) + wolke(720, -76, .6) + schein(480, 190, 380, "#FFF8DC", .7) + sonne(856, 70, 34) + wolke(120, 92, 1) + wolke(690, 56, .65)
    o += huegel(330, "#B5DA8E", 26, 1) + laubbaum(92, 330, .8) + laubbaum(890, 322, .66) + busch(808, 330, .7) + busch(150, 326, .5) + huegel(374, "#94C766", 14, 3)
    o += ell(490, 500, 236, 27, "#2F5A2A", 0, 'opacity=".34"')
    S = .84
    def kind(x, y, haut, haar, frisur, kleid, hl, hr, mund="lacht", **kw):
        """hl, hr = Hände am Saum (Bildkoordinaten); Ellbogen nach außen"""
        rel = lambda ex, ey, hx, hy: ((ex-x)/S, (ey-y)/S, (hx-x)/S, (hy-y)/S)
        return mensch(x, y, S, haut, haar, frisur, kleid, (rel(x-62, hl[1]+14, *hl), rel(x+62, hr[1]+14, *hr)), mund, **kw)
    bein = lambda x, y0, y1, f, fs: rect(x-12, y0, 24, y1-y0, f, 10) + ell(x+3, y1+2, 19, 9, fs)
    # die Hände am Saum: je Kind zwei, von links nach rechts
    HD = (((228, 352), (290, 340)), ((326, 302), (392, 298)), ((448, 290), (516, 290)), ((572, 298), (638, 302)), ((670, 340), (732, 352)))
    # Beine der drei hinteren Kinder, unter dem Tuch zu sehen
    for x, f in ((359, NACHT), (482, "#44598C"), (605, "#5C4A7D")):
        o += ell(x, 470, 46, 8, "#2F5A2A", 0, 'opacity=".3"') + bein(x-18, 366, 462, f, BRAUN_D) + bein(x+18, 366, 462, f, BRAUN_D)
    o += kind(359, 324, 2, "schwarz", "locken", (GELB, GELB_D), *HD[1], mund="offen", blick=.4, neig=5)
    o += kind(482, 316, 1, "braun", "kopftuch", (LILA_H, LILA), *HD[2], tuch=(TUERKIS, TUERKIS_D))
    o += kind(605, 324, 0, "rot", "zoepfe", (GRUEN, GRUEN_D), *HD[3], brille=NACHT, blick=-.4, neig=-5)
    o += hoergeraet(359+52*S+1, 324-142*S, .9)
    # rechtes Kind: steht neben dem Tuch
    o += ell(706, 524, 52, 9, "#2F5A2A", 0, 'opacity=".35"') + bein(686, 390, 514, NACHT, BRAUN_D) + bein(724, 390, 514, NACHT_D, BRAUN_D)
    o += kind(702, 374, 4, "schwarz", "dutt", (BLAU, BLAU_D), *HD[4], blick=-.7, neig=-5)
    # linkes Kind im Rollstuhl: Schiebegriff, großes Rad, Fußstütze
    x, y = 258, 378
    o += schatten(x-6, 530, 104, 11, "#2F5A2A", .38)
    o += linie(f"M{x-40} {y+90}L{x-62} {y-34}H{x-86}", "#8C9AA8", 11) + linie(f"M{x-90} {y-34}H{x-70}", NACHT, 17)
    o += linie(f"M{x+26} {y+62}L{x+54} {y+76}L{x+66} {y+128}", "#44598C", 27) + ell(x+76, y+134, 22, 10, CREME) + linie(f"M{x+46} {y+145}H{x+102}", "#7D8A97", 8) + linie(f"M{x+34} {y+82}L{x+52} {y+142}", "#8C9AA8", 9)
    o += kreis(x+58, 512, 17, NACHT) + kreis(x+58, 512, 7, METALL)
    o += rect(x-50, y+34, 96, 30, NACHT, 12)
    wx, wy = x-30, 464
    o += f'<circle cx="{wx}" cy="{wy}" r="62" fill="#DDF1FB" fill-opacity=".25" stroke="{NACHT}" stroke-width="15"/>' + f'<circle cx="{wx}" cy="{wy}" r="47" fill="none" stroke="{METALL}" stroke-width="7"/>'
    o += "".join(linie(f"M{wx} {wy}l{47*cos(q*pi/4+.2):.0f} {47*sin(q*pi/4+.2):.0f}", METALL_D, 4) for q in range(8)) + kreis(wx, wy, 12, ROT) + kreis(wx-3, wy-3, 4, ROT_H)
    o += kind(x, y, 3, "schwarz", "kurz", (ROT, ROT_D), *HD[0], blick=.7, neig=5)
    # ----- das Schwungtuch: wogender Stoff -----
    hinten = [(204, 362), HD[0][0], HD[0][1]]
    saum = kurve([(204, 362), (216, 350), (228, 352)], 4) + kurve([(228, 352), (260, 362), (290, 340)])
    for (a, b) in zip(HD, HD[1:]):
        (x0, y0), (x1, y1) = a[1], b[0]; saum += kurve([(x0, y0), ((x0+x1)/2, max(y0, y1)+4), (x1, y1)], 8)
        (x2, y2), (x3, y3) = b; saum += kurve([(x2, y2), ((x2+x3)/2, max(y2, y3)+15), (x3, y3)], 8)
    saum += kurve([(732, 352), (746, 350), (758, 364)], 4)
    vorn = (kurve([(758, 364), (752, 404), (712, 410)]) + kurve([(712, 410), (680, 390), (646, 424)]) + kurve([(646, 424), (606, 462), (562, 430)]) + kurve([(562, 430), (524, 406), (486, 438)])
            + kurve([(486, 438), (444, 470), (404, 432)]) + kurve([(404, 432), (366, 404), (330, 424)]) + kurve([(330, 424), (284, 446), (260, 402)]) + kurve([(260, 402), (240, 384), (204, 362)]))
    um = saum + vorn
    d = "M" + "L".join(f"{a:.0f} {b:.0f}" for a, b in um) + "Z"
    # Innenseite, unter dem vorderen Saum umgeschlagen
    innen = vorn[::-1]
    unter = [(round(a), round(b) + max(0, 22 + 14*sin(a/27)) * min(1, (a-204)/60, (758-a)/60)) for a, b in innen]
    o += poly(vorn + unter, "#8E2B25")
    o += klipp(poly(vorn + unter, "#000"), "".join(rect(a, 300, 46, 240, f) for a, f in ((262, GELB_D), (354, GRUEN_D), (446, BLAU_D), (538, ORANGE_D), (630, LILA))))
    o += poly(vorn + unter, "#1B2440", 'opacity=".22"')
    V = (480, 334)
    farben = (ROT, GELB, BLAU, GRUEN, ORANGE, LILA_H)
    teil = [(204, 362), (262, 345), (330, 301), (420, 300), (500, 290), (584, 300), (668, 336), (758, 364), (712, 410), (646, 426), (562, 430), (486, 440), (404, 432), (330, 424), (260, 402)]
    def strahl(p): return ((V[0]+p[0])/2, (V[1]+p[1])/2 - 30)
    bahnen, naht = "", ""
    for i, p0 in enumerate(teil):
        p1 = teil[(i+1) % len(teil)]; c0, c1 = strahl(p0), strahl(p1)
        a0 = (p0[0] + (p0[0]-V[0])*.25, p0[1] + (p0[1]-V[1])*.25); a1 = (p1[0] + (p1[0]-V[0])*.25, p1[1] + (p1[1]-V[1])*.25)
        bahnen += pfad(f"M{V[0]} {V[1]}Q{c0[0]:.0f} {c0[1]:.0f} {a0[0]:.0f} {a0[1]:.0f}L{a1[0]:.0f} {a1[1]:.0f}Q{c1[0]:.0f} {c1[1]:.0f} {V[0]} {V[1]}Z", farben[i % 6] if i < 14 else LILA_H if i % 6 else BLAU)
        naht += linie(f"M{V[0]} {V[1]}Q{c0[0]:.0f} {c0[1]:.0f} {p0[0]} {p0[1]}", "#FFFFFF", 3, 'opacity=".45"')
    # Falten: dunkle Täler und helle Wülste, die zum Saum auslaufen
    falten = "".join(pfad(f"M{a} {b}Q{a+dx*.5-10} {b+dy*.4} {a+dx} {b+dy}Q{a+dx*.5+14} {b+dy*.5} {a+8} {b}Z", "#1B2440", 'opacity=".17"') for a, b, dx, dy in ((446, 356, -90, 80), (500, 362, 8, 90), (540, 350, 70, 82), (410, 346, -150, 40), (560, 340, 140, 40)))
    d1, v1 = verlauf([(0, "#1B2440", 0), (.5, "#1B2440", 0), (1, "#1B2440", .3)])
    kuppel = "M284 404C292 332 386 306 480 306C574 306 668 332 676 404C624 378 560 424 480 406C412 390 352 428 284 404Z"
    innen_ = bahnen + naht + klipp(pfad(kuppel, "#000"), schein(440, 322, 130, "#FFFFFF", .75)) + linie("M300 372C330 322 400 310 470 310", "#FFFFFF", 6, 'opacity=".7"')
    wulst = pfad("M284 404C352 428 412 390 480 406C560 424 624 378 676 404C640 440 560 450 480 434C420 420 340 448 284 404Z", "#1B2440", 'opacity=".26"')
    o += pfad(d, ROT) + klipp(pfad(d, "#000"), innen_ + wulst + falten + d1 + rect(200, 340, 560, 120, v1) + ell(690, 380, 110, 80, "#1B2440", 0, 'opacity=".12"'))
    o += ell(V[0], V[1], 25, 8, CREME) + ell(V[0], V[1]+1, 13, 4, "#7A2015")
    o += linie("M" + "L".join(f"{a:.0f} {b:.0f}" for a, b in vorn), CREME, 7) + linie("M" + "L".join(f"{a:.0f} {b:.0f}" for a, b in saum), CREME, 6)
    for (l, r), h in zip(HD, (3, 2, 1, 0, 4)):
        o += griff(l[0], l[1], h, 8) + griff(r[0], r[1], h, -8)
    # Bälle hüpfen auf dem Tuch und darüber
    for x, y, r, f, fd, liegt in ((388, 366, 27, GELB, GELB_D, 1), (582, 362, 24, BLAU, BLAU_D, 1), (500, 394, 19, GRUEN_H, GRUEN, 1), (422, 72, 28, ROT, ROT_D, 0), (544, 100, 23, ORANGE, ORANGE_D, 0), (296, 126, 20, GRUEN, GRUEN_D, 0), (672, 130, 17, LILA_H, LILA, 0)):
        if liegt: o += ell(x+5, y+r+9, r*.9, r*.28, "#1B2440", 0, 'opacity=".28"') + linie(f"M{x-r-8} {y+r+2}l-9 7M{x+r+8} {y+r+2}l9 7", "#FFFFFF", 4.5)
        else: o += linie(f"M{x-r*.55:.0f} {y+r+8}v10M{x} {y+r+11}v17M{x+r*.55:.0f} {y+r+8}v10", "#FFFFFF", 4.5, 'opacity=".9"')
        o += ball(x, y, r, f, fd)
    o += gras(80, 540, 1.2) + gras(372, 550, .9) + gras(590, 552, 1) + gras(860, 540, 1.3)
    o += blume(150, 540, 56, .8, CREME, GELB, 5) + blume(800, 536, 50, .8, ROT, GELB, 5) + blume(778, 556, 40, .7, CREME, GELB, 5)
    return o + licht(4, -240, a=.18, lang=940)

# ---------- 3 Diagnose: den Fehler verstehen ----------
ZIFF = {"1": "M9 15L24 3V59", "2": "M7 15C9 -2 36 -2 34 17C32 32 14 44 6 59L36 57", "3": "M8 9C18 -4 36 2 33 16C31 26 22 29 15 29C28 28 37 36 35 46C33 62 12 64 5 52",
        "4": "M26 3L4 42L38 40M29 20L27 60", "5": "M33 4L11 3L8 29C18 22 36 24 36 42C36 62 14 65 5 53", "7": "M5 6L35 3C26 20 18 38 15 60", "8": "M22 29C4 24 6 3 21 3C36 3 36 23 21 29C2 35 3 59 20 59C38 59 39 36 22 29",
        "6": "M30 3C16 10 5 28 6 42C7 64 35 63 35 43C35 27 14 24 8 37",
        "9": "M33 17C31 -2 5 1 6 19C7 36 30 35 33 17C34 34 30 49 23 60", "+": "M6 33L34 31M20 18L21 46", "-": "M7 33L33 31", "=": "M7 24L33 23M8 41L34 39"}
def kinderschrift(t, x, y, k, f="#2F4A9C", w=6.5, saat=1):
    """Rechnung in Kinderhandschrift, links oben (x, y), Zifferhöhe 60·k; Leerzeichen sind schmal"""
    z = random.Random(saat); o = ""
    for c in t:
        if c == " ": x += 12*k; continue
        o += g(linie(ZIFF[c], f, w), x + z.uniform(-1, 1)*k, y + z.uniform(-2.5, 2.5)*k, k, z.uniform(-4, 4))
        x += (36 if c in "+-=" else 39)*k
    return o
def karo(x, y, b, h, a=30, f="#B9D3EE", w=2):
    return linie("".join(f"M{x+i} {y}v{h}" for i in range(a, int(b), a)) + "".join(f"M{x} {y+i}h{b}" for i in range(a, int(h), a)), f, w)

@bild("did-diagnose", (210, -80, 620, 620))
def diagnose():
    o = rect(0, -200, B, 740, F3) + pfad("M0 -200H727L330 540H0Z", "#A886DF") + schein(440, 320, 420, F1, .55)
    o += "".join(linie(f"M-10 {y}C260 {y-14} 640 {y+16} 970 {y-4}", "#8C68C6", 4, 'opacity=".45"') for y in (90, 260, 450))
    # Rechenblatt: zwei richtige Aufgaben oben
    bl = rect(196, -224, 506, 800, "#FFFDF6", 6)
    blatt_ = bl + klipp(bl, karo(196, -214, 506, 790) + linie("M248 -224V580", "#F0A0A0", 3) + rect(618, -224, 90, 800, "#1B2440", 0, 'opacity=".04"'))
    blatt_ += kinderschrift("34 + 25 = 59", 266, 24, .84, saat=3) + kinderschrift("48 - 23 = 25", 266, 96, .84, saat=8)
    blatt_ += kinderschrift("26 + 13 = 39", 266, -66, .84, saat=13)
    for y in (-34, 50, 122):
        blatt_ += linie(f"M612 {y}l15 17C634 {y-2} 650 {y-22} 668 {y-32}", GRUEN, 11)
    o += g(rect(208, -214, 506, 800, F4, 6, 'opacity=".3"') + blatt_, 0, 0, 1, 0)
    # Radiergummi und Krümel
    o += g(rect(-46, -20, 98, 48, F4, 10, 'opacity=".25"') + rect(-52, -28, 98, 48, BLAU_H, 10) + rect(-52, -4, 98, 24, BLAU, 10) + rect(-18, -28, 40, 48, ROT) + rect(-18, -4, 40, 24, ROT_D), 154, 446, 1, -24)
    o += koerner(["#8FB6F8", "#A3C4FB", CREME], 16, 130, 232, 476, 516, 5, (3, 8))
    # Lupe: Griff, Glas mit vergrößerter Aufgabe, Fassung
    cx, cy, r = 434, 356, 172
    o += kreis(cx+16, cy+22, r+12, F4, 'opacity=".32"') + linie(f"M{cx+126} {cy+134}L{cx+256} {cy+256}", F4, 62, 'opacity=".32"')
    gr = lambda d, f, w: g(linie(d, f, w), cx, cy, 1, 42)
    o += gr(f"M{r} 0H{r+40}", METALL_D, 40) + gr(f"M{r+56} 0H{r+230}", ROT, 60) + gr(f"M{r+56} 16H{r+230}", ROT_D, 24) + gr(f"M{r+62} -15H{r+190}", ROT_H, 9)
    glas = kreis(cx, cy, r, "#FFFDF6")
    inhalt = karo(cx-r-20, cy-r-6, 2*r+40, 2*r+20, 52, "#B9D3EE", 3.5)
    inhalt += rect(cx-r, cy-46, 2*r, 92, "#FFFDF6", 0, 'opacity=".55"')
    inhalt += kinderschrift("52 - 17 = 45", cx-158, cy-27, .87, "#22366B", 8, saat=11)
    # rot eingekreist: das falsche Ergebnis
    ex = cx+110
    inhalt += linie(f"M{ex-14} {cy-52}C{ex+34} {cy-60} {ex+54} {cy-20} {ex+48} {cy+8}C{ex+40} {cy+50} {ex-20} {cy+58} {ex-42} {cy+34}C{ex-64} {cy+4} {ex-50} {cy-42} {ex+6} {cy-55}", ROT, 8.5)
    o += glas + klipp(glas, inhalt + schein(cx-60, cy-70, 190, "#FFFFFF", .35) + kreis(cx, cy, r, "none", 'stroke="#A3C4FB" stroke-width="30" opacity=".35"'))
    ring = lambda rr, f, w: f'<circle cx="{cx}" cy="{cy}" r="{rr}" fill="none" stroke="{f}" stroke-width="{w}"/>'
    o += ring(r+6, NACHT, 24) + klipp(poly(((cx+200, cy-200), (cx+200, cy+200), (cx-200, cy+200)), "#000"), ring(r+6, NACHT_D, 24)) + ring(r+12, "#5C74B8", 4) + ring(r-6, METALL_D, 5)
    o += linie(f"M{cx-148} {cy-40}A154 154 0 0 1 {cx-46} {cy-147}", "#FFFFFF", 12, 'opacity=".8"') + linie(f"M{cx-153} {cy-8}l1 -8", "#FFFFFF", 12, 'opacity=".8"')
    # Klebezettel mit Fragezeichen
    z = rect(-70, -70, 140, 140, F4, 4, 'opacity=".25" transform="translate(8 12)"') + pfad("M-70 -70H70V44L44 70H-70Z", GELB) + pfad("M70 44L44 70C48 56 46 48 44 44C52 46 60 48 70 44Z", GELB_D) + rect(-70, -70, 140, 24, GELB_D, 0, 'opacity=".35"')
    z += wort("?", 0, 46, 128, NACHT)
    o += g(z, 718, 236, 1, 7)
    o += g(rect(8, -6, 196, 30, F4, 10, 'opacity=".22"'), 724, 420, 1, -68) + stift(718, 410, 220, -62, ORANGE, ORANGE_D)
    # ein Marienkäfer krabbelt über das Blatt
    k = ell(4, 6, 22, 18, F4, 0, 'opacity=".22"') + kreis(18, 0, 10, NACHT_D) + linie("M22 -7l7 -9M24 4l10 3", NACHT_D, 2.5) + ell(0, 0, 21, 18, ROT) + linie("M-21 0H18", NACHT_D, 2.5) + "".join(kreis(a, c, 4.5, NACHT_D) for a, c in ((-9, -9), (6, -8), (-9, 9), (6, 8)))
    o += g(k, 660, 446, .9, -30) + linie("M626 510q10 -22 0 -34t18 -18", "#8C68C6", 3, 'stroke-dasharray="2 9"')
    return o + licht(-16, -240, a=.16, lang=940)

# ---------- 4 Deutsch als Zweitsprache: Hallo, Merhaba, Ciao ----------
# grobe Küstenlinien (Länge, Breite)
LAND = [
 # Europa und Asien
 [(-9,37),(-9,43),(-2,43.5),(-1,46),(-4.5,48.3),(-1.5,49.5),(2,51),(5,53),(8.5,54),(8,57),(10.5,57.5),(10.5,54.5),(14,54),(19,54.5),(21,57),(24,58),(30,60),(22,60.5),(21,63),(24,65.7),(18,62.5),(19,60),(16,56),(12.5,56),(11,59),(6,58),(5,62),(12,66),(18,70),(28,71),(40,67),(33,66),(44,66),(60,69),(80,73),(105,77),(130,72),(130,45),(122,30),(108,20),(105,9),(98,16),(90,22),(80,13),(77,8),(72,20),(66,25),(57,26),(50,30),(48,30),(52,24),(59,22),(52,17),(43,13),(39,21),(35,28),(34,28),(34,31),(36,36),(30,36),(27,37),(26,40),(29,41),(28,43),(31,46),(33,45),(37,45),(41,43),(41,41),(35,42),(31,41),(29,41.2),(26,40.8),(23,40.5),(24,38),(22,36.5),(21,39),(19,42),(13.5,45.5),(12.5,44),(16,41.5),(18.5,40),(16,39.5),(16,38),(14,41),(10,44),(7,43.5),(3,43),(0,39),(-2,37),(-5.5,36)],
 # Afrika
 [(-5.5,36),(0,36),(10,37),(11,33),(20,31),(25,32),(32,31),(34,28),(37,22),(43,12),(51,12),(48,5),(41,-2),(39,-6),(40,-15),(35,-20),(33,-26),(28,-33),(20,-35),(18,-33),(14,-23),(12,-16),(13,-6),(9,-1),(9,4),(5,6),(-8,4),(-13,8),(-17,15),(-17,21),(-13,27),(-10,31),(-6,34)],
 # Britische Inseln, Irland, Island, Madagaskar
 [(-5,50),(1,51),(2,53),(-2,56),(-2,58),(-5,58.5),(-6,55),(-3,54),(-5,52),(-3,51.5)], [(-10,52),(-6,52),(-6,55),(-10,54)], [(-24,65.5),(-14,66),(-14,64),(-22,63.5)], [(44,-16),(50,-15),(47,-25),(44,-24)],
 # Südamerika (Osten) und Grönland
 [(-80,8),(-60,9),(-50,0),(-35,-5),(-39,-15),(-48,-28),(-58,-38),(-70,-40),(-80,-5)], [(-55,60),(-42,60),(-20,70),(-18,80),(-60,80),(-55,70)],
]
def globus(cx, cy, r, l0=14, b0=24):
    def p(l, b):
        l, b, a = (l-l0)*pi/180, b*pi/180, b0*pi/180
        x, y, z = cos(b)*sin(l), cos(a)*sin(b)-sin(a)*cos(b)*cos(l), sin(a)*sin(b)+cos(a)*cos(b)*cos(l)
        if z < 0:  # auf den Rand legen
            n = (x*x+y*y)**.5 or 1; x, y = x/n, y/n
        return cx+r*x, cy-r*y
    land = ""
    for um in LAND:
        pts = []
        for (a0, a1), (c0, c1) in zip(um, um[1:] + um[:1]):
            n = max(1, int(max(abs(c0-a0), abs(c1-a1)) / 14))
            pts += [p(a0+(c0-a0)*i/n, a1+(c1-a1)*i/n) for i in range(n)]
        land += poly(pts, "#57B583", f'stroke="#57B583" stroke-width="4" stroke-linejoin="round"')
    netz = ""
    for l in range(-180, 180, 30):
        q = [(l, b) for b in range(-80, 81, 10)]; q = [p(*v) for v in q if cos((v[0]-l0)*pi/180)*cos(v[1]*pi/180) > -.2]
        if len(q) > 2: netz += "M" + "L".join(f"{x:.0f} {y:.0f}" for x, y in q)
    for b in (-30, 0, 30, 60):
        q = [p(l, b) for l in range(l0-100, l0+101, 10)]; netz += "M" + "L".join(f"{x:.0f} {y:.0f}" for x, y in q)
    meer = kreis(cx, cy, r, BLAU)
    return meer + klipp(meer, linie(netz, BLAU_H, 2.5, 'opacity=".55"') + land + pfad(f"M{cx+r*.5} {cy-r*1.1}C{cx+r*.9} {cy-r*.2} {cx+r*.5} {cy+r*.7} {cx-r*.8} {cy+r*.8}L{cx} {cy+r*1.4}L{cx+r*1.4} {cy}Z", NACHT, 'opacity=".22"') + ell(cx-r*.5, cy-r*.6, r*.24, r*.13, "#FFFFFF", -40, 'opacity=".45"'))
def blase(x, y, b, h, f, fd, spitze, text, gr, tf="#FFFFFF"):
    """große Sprechblase, Mitte (x, y), Spitze zeigt auf spitze=(x, y)"""
    sx, sy = spitze; u = y + h/2
    form = lambda f_, e="": rect(x-b/2, y-h/2, b, h, f_, h*.46, e) + pfad(f"M{x-30} {u-14}Q{(x+sx)/2-6} {(u+sy)/2} {sx} {sy}Q{(x+sx)/2+16} {(u+sy)/2-4} {x+30} {u-14}Z", f_, e)
    return form("#A8690F", 'opacity=".25" transform="translate(9 12)"') + form(fd, 'transform="translate(0 6)"') + form(f) + linie(f"M{x-b/2+22} {y-h*.16}Q{x-b/2+26} {y-h*.38} {x-b/2+56} {y-h*.4}", "#FFFFFF", 7, 'opacity=".55"') + wort(text, x, y+gr*.34, gr, tf)

@bild("did-daz", (155, -130, 670, 670))
def daz():
    o = rect(0, -200, B, 740, "#FBC64F") + "".join(pfad(f"M480 300L{480+900*cos(t):.0f} {300+900*sin(t):.0f}L{480+900*cos(t+.17):.0f} {300+900*sin(t+.17):.0f}Z", "#FDD372") for t in [i*2*pi/18 for i in range(18)]) + schein(480, 270, 360, "#FFF6D8", .85)
    o += kreis(494, 296, 214, "#A8690F", 'opacity=".22"') + globus(480, 278, 212)
    # drei Kinder, jedes winkt anders
    o += schatten(480, 534, 330, 22, "#7A4A12", .28)
    o += mensch(266, 478, 1.08, 0, "blond", "bob", (TUERKIS, TUERKIS_D), ((-90, -48, -100, -116), (76, -22, 58, 34)), "lacht", .7, neig=5)
    o += mensch(702, 480, 1.08, 4, "schwarz", "locken", (LILA_H, LILA), ((-76, -22, -56, 32), (94, -46, 102, -118)), "lacht", -.7, neig=-5)
    o += mensch(486, 490, 1.14, 2, "braun", "kurz", (ROT, ROT_D), ((-94, -30, -92, -92), (94, -30, 92, -92)), "lacht", 0)
    # winkende Finger
    def winke(x, y, haut, w):
        h, d = HAUT[haut]
        return g("".join(linie(f"M{a*.6} -4L{a} {-l}", h, 10) for a, l in ((-15, 23), (-5, 29), (6, 29), (16, 23))) + linie("M-10 4L-23 -6", h, 11) + kreis(0, 0, 17, h), x, y, 1.08, w)
    o += winke(266-108, 478-125, 0, -20) + winke(702+110, 480-127, 4, 20) + winke(486-105, 490-105, 2, -16) + winke(486+105, 490-105, 2, 16)
    o += blase(284, 160, 208, 108, ROT, ROT_D, (274, 244), "Hallo", 68)
    o += blase(492, 72, 312, 116, BLAU_D, NACHT, (486, 224), "Merhaba", 70)
    o += blase(708, 160, 184, 108, GRUEN_D, "#195040", (700, 236), "Ciao", 70)
    # ein Vöglein sagt leise mit
    o += g(ell(0, 0, 25, 21, ORANGE) + pfad("M-20 4C-40 0 -46 -12 -50 -18C-34 -18 -24 -10 -18 -6Z", ORANGE_D) + kreis(12, -15, 15, ORANGE) + ell(6, 8, 16, 10, CREME) + ell(-7, -1, 14, 9, ORANGE_D, 20) + poly(((24, -19), (40, -14), (24, -9)), NACHT) + kreis(16, -18, 3.5, NACHT) + linie("M-4 20v10M8 20v10", BRAUN_D, 3.5), 726, 74, 1.05) + linie("M766 56l12 -10M772 70h14", NACHT, 4.5)
    return o + licht(-36, -240, a=.2, lang=940)

# ---------- 5 Sprache im Fach: Wortkarten an der Sonnenblume ----------
def pin(x, y): return kreis(x+3, y+4, 10, "#0C2E30", 'opacity=".3"') + kreis(x, y, 10, ROT) + kreis(x-3, y-3, 3.5, ROT_H)
def karte(x, y, text, w, b=206, faden=None, ziel=None, ankn=None):
    """Wortkarte mit Klammer, Mitte (x, y), um w Grad gedreht"""
    o = rect(-b/2+10, -28, b, 76, "#0C2E30", 12, 'opacity=".3"') + rect(-b/2, -40, b, 80, "#FFFDF6", 12) + rect(-b/2, 30, b, 10, SAND, 4) + wort(text, 0, 22, 56, NACHT)
    o += rect(-13, -66, 26, 36, GELB, 6) + rect(2, -66, 11, 36, GELB_D, 4) + rect(-13, -48, 26, 7, METALL_D)
    return g(o, x, y, 1, w)

@bild("did-sprache", (160, -120, 660, 660))
def sprache():
    o = rect(0, -200, B, 740, "#2C8C8C") + pfad("M0 -200H704L320 540H0Z", "#349A98") + schein(480, 230, 330, "#BFF0E4", .55)
    o += "".join(rect(x, -200, 3, 640, "#1F6A6E", 0, 'opacity=".35"') for x in range(60, 960, 120)) + "".join(rect(0, y, 960, 3, "#1F6A6E", 0, 'opacity=".35"') for y in (-130, -10, 110, 230, 350))
    # Experimentiertisch mit Lupe und Messbecher
    o += rect(0, 468, B, 72, HOLZ) + rect(0, 468, B, 14, HOLZ_H) + linie("M20 510C240 500 420 524 640 508S880 516 960 508", HOLZ_D, 4, 'opacity=".6"')
    # Topf im Schnitt: Tonwand, Erde, Wurzeln
    o += schatten(486, 494, 140, 14, "#3A1F0E", .4)
    topf_ = pfad("M360 352H600L566 492H394Z", "#D9774A")
    o += topf_ + klipp(topf_, rect(520, 340, 100, 160, "#B95A33"))
    erde = pfad("M378 366H582L553 478H407Z", ERDE)
    o += erde + klipp(erde, rect(370, 430, 220, 60, ERDE_D) + koerner([ERDE_H, "#A9744E", "#4E2A1A"], 46, 384, 576, 372, 474, 7, (3, 8)))
    W = "#FFF3DC"
    o += linie("M480 364C478 400 486 430 478 466", W, 9) + linie("M480 376C452 388 440 404 412 410M479 398C504 410 520 430 556 434M481 420C458 432 446 454 424 462M480 440C498 448 506 464 530 468M480 380C506 386 526 392 552 388", W, 5.5)
    o += linie("M440 401l-18 16M430 409l-20 -4M520 424l6 22M538 432l20 16M446 446l-24 2M504 456l-4 16M526 391l14 14M432 455l-6 14", W, 2.8)
    o += rect(346, 336, 268, 30, "#E58A5C", 8) + rect(530, 336, 84, 30, "#C9683F", 8) + ell(480, 338, 122, 8, ERDE_D)
    # Sonnenblume: Stängel, Blätter, Blüte
    o += linie("M480 340C476 290 488 240 478 150", "#4F9A3A", 17) + linie("M485 340C481 290 493 240 484 160", "#3C7A2C", 6)
    def blattg(x, y, l, b, w):
        return blatt(x, y, l, b, w, "#5DB84A", "#3F9038") + g(linie(f"M4 0H{l*.8:.0f}", "#2F7A2C", 3.5) + "".join(linie(f"M{l*t:.0f} 0l{l*.16:.0f} {s*b*.5:.0f}", "#2F7A2C", 2.5) for t in (.25, .48) for s in (-1, 1)), x, y, 1, w)
    o += blattg(481, 262, 118, 42, -18) + blattg(481, 278, 104, 38, -164)
    fx, fy = 478, 140
    o += "".join(blatt(fx, fy, 100, 21, i*360/16+11, GELB_D, "") for i in range(16)) + "".join(blatt(fx, fy, 92, 20, i*360/16, GELB, "#F5AE2A") for i in range(16))
    o += kreis(fx, fy, 50, BRAUN) + klipp(kreis(fx, fy, 50, "#000"), kreis(fx+22, fy+22, 52, BRAUN_D)) + "".join(kreis(fx+6.4*n**.5*cos(n*2.39996), fy+6.4*n**.5*sin(n*2.39996), 3, "#C9833F") for n in range(1, 52))
    # eine Biene besucht die Blüte
    o += g(ell(-8, -15, 9, 13, "#FFFFFF", -30, 'opacity=".9"') + ell(8, -16, 9, 13, "#FFFFFF", 25, 'opacity=".9"') + ell(0, 0, 19, 13, GELB) + linie("M-6 -12V12M6 -11V11", NACHT, 5.5) + kreis(18, -2, 9, NACHT) + kreis(21, -4, 2.5, "#FFF"), 520, 84, 1.05, -15)
    # Wortkarten mit Fäden
    F = "#FFF3DC"
    fd = lambda d: linie(d, "#0C2E30", 4, 'opacity=".25" transform="translate(5 7)"') + linie(d, ROT, 4.5)
    o += fd("M336 116Q370 160 422 136") + fd("M642 222Q620 268 572 232") + fd("M352 430Q390 470 436 414")
    o += pin(422, 136) + pin(572, 232) + pin(436, 414)
    o += karte(286, 98, "Blüte", -5, 188) + karte(690, 208, "Blatt", 5, 180) + karte(278, 420, "Wurzel", -3, 208)
    # eine Hand befestigt gerade „Stängel“
    o += fd("M580 388Q540 326 483 316") + pin(483, 316)
    o += karte(668, 392, "Stängel", -7, 236)
    o += hand(752, 374, .62, 2, 12, (GELB, GELB_D))
    # auf dem Tisch: Samentüte und Kerne
    o += g(rect(-44, -30, 92, 62, "#3A1F0E", 6, 'opacity=".25"') + rect(-48, -36, 92, 62, CREME, 6) + rect(-48, -36, 92, 14, GRUEN, 5) + "".join(ell(cos(q*pi/5)*13, 3+sin(q*pi/5)*13, 6, 3.5, GELB, q*36) for q in range(10)) + kreis(0, 3, 8, BRAUN), 224, 506, 1, -10)
    o += "".join(g(pfad("M0 -11C9 -6 9 6 0 11C-9 6 -9 -6 0 -11Z", "#3A2F38") + linie("M0 -7V7", "#D9D6D2", 2), x, y, 1, w) for x, y, w in ((292, 514, 70), (316, 500, 30), (308, 526, -50), (338, 520, 100)))
    return o + licht(-36, -240, a=.14, lang=940)

# ---------- 6 Übergänge: über die Brücke in die Schule ----------
def lampion(x, y, f, fd, s=1):
    o = schein(0, 18, 42, "#FFE9A8", .75) + linie("M0 -10V0", "#5A2A3A", 3) + ell(0, 20, 18, 21, f) + klipp(ell(0, 20, 18, 21, "#000"), rect(5, -5, 20, 50, fd)) + linie("M-9 2Q-16 20 -9 38M9 2Q16 20 9 38M0 0V40", "#FFFFFF", 2, 'opacity=".4"')
    return g(o + rect(-9, -3, 18, 7, NACHT, 2) + rect(-9, 37, 18, 7, NACHT, 2), x, y, s)
def erstklaessler(x, y, s=1):
    """Kind von der Seite, geht nach rechts und trägt die Schultüte; (x, y) = Boden"""
    h, hd = HAUT[2]; k, kd = HAAR["schwarz"]
    hinten = linie("M-4 -72L-24 -38L-48 -12", NACHT_D, 22) + pfad("M-58 -22L-40 -4C-34 2 -40 8 -46 6L-66 -10C-70 -18 -64 -24 -58 -22Z", BRAUN_D)
    vorn = linie("M4 -72L22 -40L24 -10", NACHT, 24) + pfad("M13 -15H34C48 -13 52 -4 50 0H13Z", BRAUN)
    ranzen = rect(-52, -134, 38, 62, ROT, 14) + rect(-52, -134, 14, 62, ROT_D, 8) + rect(-55, -104, 26, 28, ROT_D, 7) + rect(-48, -96, 12, 8, GELB, 3)
    rumpf = pfad("M-24 -68C-30 -102 -24 -132 -2 -134C22 -136 28 -108 26 -68Z", GELB)
    o = hinten + vorn + ranzen + rumpf + klipp(rumpf, rect(-32, -140, 24, 80, GELB_D)) + linie("M-20 -128C-4 -112 -4 -98 -18 -84", ROT_D, 7)
    o += rect(-7, -146, 17, 18, hd, 6)
    kopf = kreis(2, -176, 38, h) + pfad("M36 -186C46 -176 50 -168 44 -164C42 -162 38 -163 36 -163Z", h)
    o += kopf + pfad("M-37 -168C-48 -228 40 -234 40 -190C28 -192 16 -196 10 -204C6 -188 -2 -184 -10 -184C-12 -170 -16 -156 -26 -152C-33 -156 -36 -162 -37 -168Z", k) + ell(-8, -170, 8, 10, h) + ell(-8, -170, 3.5, 5, hd)
    o += ell(23, -179, 4.5, 6, "#2A2230") + kreis(24.5, -181, 1.6, "#FFF") + linie("M17 -190Q24 -195 31 -191", kd, 3.5) + ell(20, -164, 8, 5, "#F0806A", 0, 'opacity=".5"') + pfad("M24 -156Q34 -154 39 -159Q37 -146 29 -147Q24 -149 24 -156Z", "#7A2A2E")
    # Schultüte mit Krepppapier und Sternen
    t = pfad("M0 0L-32 -128Q0 -138 32 -128Z", BLAU)
    krepp = pfad("M-32 -126C-46 -146 -36 -160 -24 -150C-28 -172 -8 -170 -6 -154C-2 -176 18 -170 14 -154C26 -170 42 -160 30 -148C46 -150 46 -134 32 -126Q0 -136 -32 -126Z", LILA_H) + linie("M-18 -132L-20 -150M0 -134V-154M17 -132L22 -148", LILA, 3)
    stern = lambda a, b, r: poly([(a + r*(1 if i % 2 == 0 else .45)*sin(i*pi/5), b - r*(1 if i % 2 == 0 else .45)*cos(i*pi/5)) for i in range(10)], GELB)
    tuete = krepp + t + klipp(t, poly(((2, 8), (40, -140), (8, -140)), BLAU_D) + linie("M-40 -96Q0 -108 40 -96", CREME, 9) + linie("M-40 -46Q0 -58 40 -46", ROT, 9)) + stern(-6, -74, 15) + stern(8, -114, 10) + stern(0, -30, 7) + linie("M-32 -127Q0 -138 32 -127", GELB, 8)
    o += g(tuete, 48, -58, .98, 14)
    o += linie("M-4 -118L6 -88L40 -84", GELB, 18) + linie("M-4 -112L6 -84", GELB_D, 6) + ell(46, -84, 12, 11, h) + linie("M44 -90h10M45 -83h11M44 -76h9", hd, 3)
    return g(o, x, y, s)

@bild("did-uebergaenge", (152, -110, 650, 650))
def uebergaenge():
    o = rect(0, -200, B, 201, "#E86A5C") + wolke(400, -50, .9, "#FFD0C0", .8) + himmel("#E86A5C", "#F99A76", "#FFD6A0") + sonne(466, 300, 96, "#FFE7A8") + wolke(150, 80, .9, "#FFD0C0", .8) + wolke(640, 56, .7, "#FFD0C0", .7) + wolke(860, 130, .9, "#FFD0C0", .8)
    o += huegel(336, "#C9606A", 30, 2) + "".join(tanne(x, y, s, "#A94A62", "#92405A") for x, y, s in ((60, 340, .5), (98, 348, .36), (346, 334, .3), (584, 330, .34), (610, 334, .26), (900, 338, .52)))
    # Fluss
    o += rect(0, 372, B, 170, "#6F7FC4") + "".join(linie(f"M{x} {y}h{w}", "#FFD9B0", 5, 'opacity=".75"') for x, y, w in ((420, 390, 90), (450, 408, 60), (380, 436, 44), (500, 452, 70), (430, 478, 110), (560, 424, 30), (390, 506, 52), (540, 512, 60)))
    ufer_l = pfad("M0 360C120 344 240 366 312 384C352 398 340 440 300 470C270 500 300 540 320 560H0Z", "#5E9B62")
    ufer_r = pfad("M960 356C840 344 700 366 646 386C610 402 620 440 660 470C690 500 660 540 640 560H960Z", "#4F8A5A")
    o += ufer_l + ufer_r
    # Kindergarten: kleines buntes Haus, Bauklötze, Sandkasten
    o0, o = o, ''
    o += schatten(224, 388, 96, 10, "#2A3A2A", .3) + rect(160, 270, 128, 118, GELB, 6) + rect(246, 270, 42, 118, GELB_D, 4) + pfad("M146 278L224 202L302 278Z", TUERKIS) + pfad("M224 202L302 278H246Z", TUERKIS_D) + kreis(224, 250, 17, CREME) + kreis(224, 250, 11, "#FFE9A8") + linie("M224 239v22M213 250h22", CREME, 3)
    o += rect(174, 296, 34, 34, CREME, 6) + rect(179, 301, 24, 24, BLAU_H, 3) + rect(240, 296, 34, 34, CREME, 6) + rect(245, 301, 24, 24, BLAU_H, 3) + pfad("M208 388V350C208 328 242 328 242 350V388Z", ROT) + kreis(234, 362, 3.5, GELB) + blume(172, 388, 18, .55, ROT, GELB, 5) + blume(272, 388, 16, .55, CREME, GELB, 5)
    o = o0 + g(o, 22, 0)
    # Schule: größer, mit Uhr und Fensterreihen
    o0, o = o, ''
    o += schatten(724, 388, 120, 11, "#2A2A3A", .32) + rect(640, 236, 168, 152, "#F1C88F", 4) + rect(770, 236, 38, 152, "#DBA96C") + rect(632, 224, 184, 18, NACHT, 4) + pfad("M680 228L724 158L768 228Z", CREME) + pfad("M724 158L768 228H724Z", SAND) + linie("M674 230L724 152L774 230", NACHT, 11) + kreis(724, 204, 19, NACHT) + kreis(724, 204, 14, "#FFFDF6") + linie("M724 204V195M724 204H732", NACHT, 3.5)
    for yy in (256, 308):
        for xx in (652, 692, 736, 776):
            if yy == 308 and xx in (692, 736): continue
            o += rect(xx, yy, 24, 34, NACHT, 4) + rect(xx+3, yy+3, 18, 28, "#FFE7A8", 2) + linie(f"M{xx+12} {yy+3}v28M{xx+3} {yy+15}h18", NACHT, 2.5)
    o += rect(696, 318, 56, 70, NACHT, 8) + rect(701, 323, 22, 65, ROT, 4) + rect(725, 323, 22, 65, ROT_D, 4) + kreis(718, 356, 3, GELB) + kreis(730, 356, 3, GELB) + rect(688, 386, 72, 8, METALL_D, 3)
    o = o0 + g(o, 49, 31, .91)
    o += laubbaum(866, 396, .6, "#E2943F", "#C4742C", "#F4B560") + laubbaum(96, 396, .5, "#E2943F", "#C4742C", "#F4B560")
    # Sandkasten mit Eimer und Schaufel, Bauklötze
    o += poly(((40, 452), (168, 448), (186, 494), (22, 500)), HOLZ) + poly(((50, 456), (158, 453), (170, 486), (38, 490)), "#F6D58E") + rect(22, 496, 164, 14, HOLZ_D, 4) + ell(86, 470, 26, 11, "#E9C070")
    o += pfad("M112 448H148L142 482H118Z", ROT) + pfad("M134 448H148L142 482H130Z", ROT_D) + linie("M112 450Q130 420 148 450", NACHT, 3.5) + linie("M62 474L48 440", BLAU, 9) + pfad("M56 468L74 466L78 484L64 488Z", BLAU_D)
    kl = lambda x, y, b, f, fd: rect(x, y, b, 34, f, 4) + rect(x+b*.68, y, b*.32, 34, fd, 3)
    o += schatten(236, 504, 60, 8, "#1E3A22", .35) + kl(194, 468, 40, BLAU, BLAU_D) + kl(238, 468, 40, ROT, ROT_D) + kl(215, 434, 44, GELB, GELB_D) + pfad("M215 434L237 406L259 434Z", GRUEN) + pfad("M237 406L259 434H237Z", GRUEN_D)
    # Bogenbrücke
    q = lambda t, dy=0: (268 + 424*t, (1-t)**2*(428+dy) + 2*t*(1-t)*(268+dy) + t*t*(428+dy))
    bogen = lambda dy, f, w: linie(f"M268 {428+dy}Q480 {268+dy} 692 {428+dy}", f, w)
    o += ell(480, 478, 200, 14, "#2F3A7A", 0, 'opacity=".4"')
    o += pfad("M256 420Q480 250 704 420V484H650Q480 340 310 484H256Z", "#D9B48C") + pfad("M480 335Q600 345 704 420V484H650Q570 415 480 412Z", "#C09674") + linie("M310 484Q480 340 650 484", "#8F6448", 12)
    o += "".join(linie(f"M{x} {y}l{dx} {dy}", "#A87C5A", 3.5) for x, y, dx, dy in ((290, 408, 18, 30), (338, 382, 14, 34), (400, 362, 6, 36), (480, 354, 0, 36), (560, 362, -6, 36), (622, 382, -14, 34), (670, 408, -18, 30)))
    for t in (.03, .19, .35, .5, .65, .81, .97):
        x, y = q(t, -12); o += rect(x-6, y-66, 12, 70, "#A5563F", 3) + kreis(x, y-68, 8, "#C9705A")
    o += bogen(-64, "#8A3F32", 12) + bogen(-68, "#C9705A", 4)
    for i, t in enumerate((.11, .27, .73, .89)):
        x, y = q(t, -12); f, fd = ((GELB, GELB_D), (BLAU_H, BLAU), (GRUEN_H, GRUEN), (GELB, GELB_D))[i]; o += lampion(x, y-52, f, fd)
    # Girlande an zwei Stangen
    for x, y in (q(.19, -12), q(.81, -12)): o += rect(x-4, y-200, 8, 136, "#8A3F32", 3)
    (ax, ay), (bx, by) = q(.19, -12), q(.81, -12); o += linie(f"M{ax:.0f} {ay-196:.0f}Q480 {ay-130:.0f} {bx:.0f} {by-196:.0f}", "#5A2A3A", 3.5)
    for i, t in enumerate((.1, .24, .76, .9)):
        lx, ly = (1-t)**2*ax + 2*t*(1-t)*480 + t*t*bx, (1-t)**2*(ay-196) + 2*t*(1-t)*(ay-130) + t*t*(by-196)
        f, fd = ((ROT, ROT_D), (GELB, GELB_D), (LILA_H, LILA), (ROT, ROT_D))[i]; o += lampion(lx, ly+8, f, fd, .9)
    o += bogen(-6, "#F1D3AE", 22) + bogen(10, "#B5855F", 8)
    o += ell(482, 340, 56, 6, "#5A2A3A", 0, 'opacity=".35"') + erstklaessler(474, 343, 1.04)
    # Enten auf dem Wasser
    ente = lambda x, y, s, f: g(ell(0, 16, 36, 5, "#BFD0F6") + pfad("M-30 0C-30 20 26 22 30 0C20 4 8 -2 0 0C-10 -4 -20 -6 -34 -12Z", f) + kreis(20, -10, 13, f) + pfad("M30 -12L46 -8L30 -4Z", ORANGE) + kreis(23, -13, 2.5, NACHT), x, y, s)
    o += ente(448, 500, 1, CREME) + ente(512, 512, .55, GELB) + ente(550, 518, .55, GELB)
    o += gras(300, 512, .9, "#2F6A48") + gras(666, 520, 1, "#2F6A48") + gras(880, 540, 1.3, "#2F6A48") + blume(720, 512, 34, .8, CREME, GELB, 5) + blume(812, 486, 30, .8, GELB, ORANGE, 5) + blume(856, 524, 34, .8, CREME, GELB, 5)
    return o + licht(-36, -240, f="#FFE9C8", a=.2, lang=940)

# ---------- 7 Digitale Medien: ein Trickfilm mit dem Tablet ----------
def stego(x, y, s=1):
    """Knet-Stegosaurus, schaut nach links, Füße bei y"""
    f, fd, fh = "#6CC24A", "#45973A", "#A6DE7C"
    bein = lambda a, c: rect(a, -40, 27, 40, c, 12)
    o = bein(-42, fd) + bein(40, fd)
    platte = lambda a, b, r, w: g(pfad(f"M0 {-r}C{r*.5} {-r*.6} {r*.85} {-r*.1} {r*.55} {r*.45}H{-r*.55}C{-r*.85} {-r*.1} {-r*.5} {-r*.6} 0 {-r}Z", ORANGE) + pfad(f"M0 {-r}C{r*.5} {-r*.6} {r*.85} {-r*.1} {r*.55} {r*.45}H0Z", ORANGE_D), a, b, 1, w)
    o += "".join(platte(*p) for p in ((-58, -82, 19, -40), (-32, -108, 27, -20), (8, -120, 33, 0), (48, -108, 28, 20), (76, -84, 21, 40)))
    o += pfad("M52 -84C90 -74 104 -50 146 -62C150 -52 146 -46 140 -44C104 -20 74 -26 56 -34Z", f) + pfad("M70 -32C96 -28 116 -34 140 -44C112 -32 94 -46 70 -52Z", fd)
    o += "".join(poly(((a-6, b+2), (a+w, b-24), (a+7, b+2)), CREME) for a, b, w in ((124, -60, 2), (140, -60, 14)))
    koerper = pfad("M-70 -36C-76 -88 -30 -116 10 -114C56 -112 82 -76 72 -38C50 -16 -48 -14 -70 -36Z", f)
    o += koerper + klipp(koerper, ell(10, -8, 90, 34, fd)) + ell(-22, -92, 22, 9, fh, -22)
    o += pfad("M-54 -70C-78 -70 -82 -50 -92 -44C-104 -56 -132 -48 -132 -30C-132 -12 -108 -10 -92 -18C-76 -22 -60 -28 -48 -40Z", f) + pfad("M-130 -24C-116 -12 -96 -18 -84 -22C-70 -26 -58 -32 -50 -40C-66 -18 -108 4 -130 -24Z", fd)
    o += kreis(-112, -37, 7.5, "#FFFFFF") + kreis(-113.5, -36, 4.5, NACHT) + linie("M-126 -23Q-116 -17 -104 -23", "#2F6A2A", 3) + kreis(-128, -34, 2, "#2F6A2A")
    o += bein(-62, f) + bein(20, f) + "".join(kreis(a, -4, 4, CREME) for q in (-62, 20) for a in (q+6, q+15, q+23))
    o += "".join(kreis(a, b, r, fd, 'opacity=".55"') for a, b, r in ((-20, -60, 7), (16, -74, 5), (34, -52, 8)))
    return g(o, x, y, s)
def kneifhand(x, y, s=1.2, haut=1, w=-16):
    """Hand von oben: Daumen (vorn) und Zeigefinger (hinten) fassen die Rückenplatte bei (x, y); Ärmel aus einem Stück"""
    h, d = HAUT[haut]
    hinten = rect(-34, -520, 68, 408, TUERKIS, 14) + rect(8, -520, 26, 408, TUERKIS_D, 10) + rect(-37, -134, 74, 26, TUERKIS_D, 9) + rect(-21, -116, 42, 34, h, 8) + rect(2, -116, 19, 34, d, 6)
    # drei gebeugte Finger, hinter der Hand gestaffelt
    for pf, f in (("M12 -66Q54 -62 52 -40Q49 -29 34 -34", "#C08660"), ("M12 -79Q62 -80 61 -55Q59 -43 44 -47", d), ("M10 -92Q64 -100 68 -73Q67 -60 52 -62", "#E2A67C")):
        hinten += linie(pf, "#A96F4B", 19) + linie(pf, f, 15)
    zeige = pfad("M-8 -94C24 -94 38 -70 35 -46C33 -26 25 -6 16 4C9 11 0 5 2 -4C9 -18 14 -30 13 -44C12 -54 6 -60 -4 -66Z", d, 'stroke="#A96F4B" stroke-width="2.5"')
    daumen = pfad("M-18 -100C-36 -88 -44 -62 -38 -40C-33 -22 -22 -2 -11 5C-2 9 4 1 0 -7C-9 -19 -15 -30 -14 -41C-12 -50 2 -52 12 -62C24 -76 24 -94 14 -102Z", h, 'stroke="#A96F4B" stroke-width="2.5"')
    nagel = ell(-8, -5, 4.5, 8, "#FFE9DA", -36) + linie("M-22 -60Q-14 -54 -6 -56", d, 3.5)
    platte = g(pfad("M0 -33C16 -20 28 -3 18 15H-18C-28 -3 -16 -20 0 -33Z", ORANGE) + pfad("M0 -33C16 -20 28 -3 18 15H0Z", ORANGE_D), x, y+7)
    return g(hinten + zeige, x, y, s, w) + platte + g(daumen + nagel, x, y, s, w)
def szene(dx=0):
    """Papierbühne, links oben (0, 0): Kulisse 340 × 232, davor der Boden bis 292, darauf Palme und Knet-Dino"""
    k = rect(0, 0, 340, 232, "#9FD6F0") + kreis(56, 62, 26, GELB) + wolke(146, 58, .42)
    k += pfad("M150 232L222 86L248 90L326 232Z", "#B5654A") + pfad("M238 88L248 90L326 232H266Z", "#94503A") + pfad("M222 86L248 90L254 112L240 104L234 120L224 102L213 104Z", ORANGE)
    k += "".join(kreis(a, b_, r, "#FFFFFF", 'opacity=".9"') for a, b_, r in ((244, 66, 13), (262, 50, 16), (288, 42, 12)))
    k += pfad("M0 188C60 160 110 208 180 194S290 172 340 192V232H0Z", "#8FD07A")
    o = klipp(rect(0, 0, 340, 232, "#000"), k)
    boden = poly(((0, 232), (340, 232), (368, 292), (-28, 292)), "#5DAE55")
    o += boden + klipp(boden, rect(-30, 232, 400, 9, "#2F6A2A", 0, 'opacity=".35"') + "".join(ell(a, b_, 16, 4, "#7FC76A") for a, b_ in ((40, 270), (120, 284), (300, 262), (330, 282))))
    o += ell(56, 254, 34, 7, "#2F6A2A", 0, 'opacity=".4"') + rect(30, 244, 52, 12, "#4A9648", 4) + linie("M52 248C46 200 52 160 68 128", "#A5672F", 13) + "".join(blatt(68, 128, 56, 14, w, GRUEN, GRUEN_D) for w in (-175, -135, -92, -45, -2)) + kreis(64, 132, 7, BRAUN) + kreis(76, 134, 7, BRAUN_D)
    return o + ell(194+dx, 264, 112, 10, "#1F4A1C", 0, 'opacity=".4"') + stego(186+dx, 264, .98)

@bild("did-digital", (140, -140, 680, 680))
def digital():
    o = rect(0, -200, B, 201, "#1E1F52") + g(sterne(12, 100, 9, "#FFF3C4"), 0, -110) + himmel("#1E1F52", "#3D2B70", "#6A4C98") + sterne(30, 220, 6, "#FFF3C4") + pfad("M0 340C200 300 700 320 960 290V540H0Z", "#34256A", 'opacity=".55"')
    # Lampe leuchtet auf die Bühne
    d, v = verlauf([(0, "#FFE9A8", .55), (1, "#FFE9A8", .04)]); o += d + pfad("M700 96L764 116L820 430H440Z", v) + schein(640, 290, 250, "#FFE9A8", .4)
    o += linie("M970 236L842 40L736 74", "#C3CCD3", 13) + kreis(842, 40, 14, METALL) + kreis(842, 40, 5, NACHT)
    o += g(pfad("M-22 -26C10 -40 40 -20 44 8L52 42L-52 8L-40 -4C-38 -14 -32 -22 -22 -26Z", ROT) + pfad("M0 -30C28 -28 42 -10 44 8L52 42L12 30Z", ROT_D) + ell(0, 25, 55, 13, "#FFF3C4", 18) + linie("M-28 -14Q-18 -26 -4 -28", ROT_H, 6), 716, 84, 1.05)
    o += tisch(440, HOLZ, HOLZ_H) + linie("M-10 490C200 478 500 506 970 484", HOLZ_D, 4, 'opacity=".7"')
    # Papierbühne: Kulisse, gefalzte Seiten, Boden
    o += schatten(644, 450, 210, 14, "#3A1F0E", .45)
    o0, o = o, ''
    o += poly(((446, 166), (468, 144), (468, 382), (446, 440)), "#C3D9EC") + rect(466, 144, 356, 240, CREME, 6) + g(szene(), 474, 152)
    o += poly(((446, 444), (842, 444), (842, 452), (446, 452)), "#357A38")
    # die Hand rückt den Dino ein Stück weiter
    o += kneifhand(668, 293)
    o += linie("M520 336q-18 14 -16 34M502 324q-28 24 -24 56", "#FFFFFF", 5, 'opacity=".85"')
    o = o0 + g(o, -30, 0)
    # Stativ mit Tablet: auf dem Bildschirm dieselbe Szene
    o += g(schatten(296, 508, 130, 12, "#3A1F0E", .45) +
             linie("M290 420L214 506", "#7D8A97", 15) + linie("M298 420L382 506", "#5D6975", 15) + linie("M294 380V496", METALL_D, 18) + "".join(ell(a, 507, 17, 7, NACHT) for a in (214, 294, 382)) + rect(270, 400, 48, 34, NACHT, 8), 26, 0)
    tab = rect(-162, -130, 324, 262, NACHT_D, 24) + rect(-156, -130, 312, 250, "#2E4480", 22) + kreis(-143, -6, 4, "#8FB6F8")
    sc = klipp(rect(0, 30, 340, 255, "#000"), rect(-30, 232, 400, 80, "#5DAE55") + szene())
    tab += g(sc, -132, -139.3, .776)
    tab += f'<circle cx="108" cy="-96" r="14" fill="#fff" opacity=".9"/>' + kreis(108, -96, 8.5, ROT)
    # Bilderstreifen: Bild für Bild
    for i, dx in enumerate((66, 42, 20, 0)):
        x = -124 + i*64
        tab += rect(x-3, 89, 62, 27, GELB if i == 3 else "#8FA0C8", 5) + rect(x, 92, 56, 21, "#9FD6F0", 3) + rect(x, 106, 56, 7, "#5DAE55") + g(ell(0, -8, 12, 8, "#6CC24A") + kreis(-12, -5, 5, "#6CC24A") + kreis(0, -16, 4, ORANGE) + kreis(7, -13, 3.5, ORANGE), x+22+dx*.3, 109)
    tab += poly(((-156, -110), (-70, -130), (-136, 80), (-156, 92)), "#FFFFFF", 'opacity=".07"')
    o += g(rect(-156, -116, 324, 262, "#140C30", 24, 'opacity=".32"'), 322, 278, 1, -2) + g(tab, 322, 274, 1, -2)
    # Filmklappe (Stativ und Tablet etwas nach innen)
    streifen = lambda y, h: rect(-70, y, 140, h, "#FFFDF6", 3) + klipp(rect(-70, y, 140, h, "#000", 3), "".join(poly(((-86+i*40, y+h), (-66+i*40, y), (-46+i*40, y), (-66+i*40, y+h)), NACHT_D) for i in range(5)))
    kl = rect(-70, -24, 140, 74, NACHT, 8) + rect(30, -24, 40, 74, NACHT_D, 6) + streifen(-24, 20) + linie("M-54 14H52M-54 32H10", "#FFFDF6", 4.5, 'opacity=".7"') + g(g(streifen(-20, 20), 70, 0), -70, -26, 1, -17) + kreis(-62, -26, 6, METALL)
    o += schatten(706, 524, 90, 9, "#3A1F0E", .5) + g(kl, 696, 478, .94, 3)
    # Knetreste und Modellierholz auf dem Tisch
    o += ell(462, 510, 19, 14, "#6CC24A") + ell(457, 506, 7, 4, "#A6DE7C", -30) + ell(500, 518, 13, 10, ORANGE) + kreis(528, 511, 8, "#6CC24A") + linie("M112 508L190 490", HOLZ_H, 12) + ell(196, 489, 17, 8, HOLZ_H, -13)
    return o

# ---------- 8 KI: die Katze mit den fünf Beinen ----------
def katze():
    """gemalte Katze mit genau fünf Beinen, Bildkoordinaten"""
    f, fd = ORANGE, ORANGE_D
    o = linie("M556 268C600 262 596 214 578 188C566 168 580 150 596 160", f, 26) + linie("M592 222l-14 6M582 188l-14 8", fd, 8)
    for x in (372, 415, 458, 501, 544):  # fünf gleiche Beine
        o += rect(x-12, 290, 24, 118, f, 11) + rect(x+3, 300, 9, 100, fd, 4) + ell(x-3, 408, 16, 11, CREME) + linie(f"M{x-8} 411v6M{x+1} 411v6", "#C9B58A", 2.5)
    k = ell(462, 280, 112, 50, f)
    o += k + klipp(k, ell(470, 336, 130, 36, fd) + "".join(linie(f"M{x} 222q10 24 -2 46", fd, 13) for x in (432, 476, 520)) )
    o += poly(((320, 204), (326, 140), (368, 176)), f) + poly(((368, 176), (414, 140), (416, 208)), fd) + poly(((330, 190), (332, 158), (352, 176)), ROT_H) + poly(((386, 176), (404, 158), (406, 192)), ROT_H)
    o += ell(368, 224, 62, 54, f) + klipp(ell(368, 224, 62, 54, "#000"), ell(420, 250, 34, 66, fd)) + linie("M354 174v20M368 171v26M382 174v20", fd, 7)
    o += ell(368, 248, 27, 19, CREME) + ell(346, 217, 8, 11, NACHT) + ell(390, 217, 8, 11, NACHT) + kreis(349, 213, 3, "#FFF") + kreis(393, 213, 3, "#FFF") + poly(((361, 236), (375, 236), (368, 245)), ROT)
    o += linie("M368 245v7M356 254q6 7 12 -2q6 9 12 2", "#7A2A2E", 3.5) + linie("M340 244L304 236M340 254L306 260M396 244L432 236M396 254L430 260", "#7A4A2E", 3)
    return o

@bild("did-ki", (145, -120, 660, 660))
def ki():
    o = rect(0, -200, B, 740, "#BFE3F6") + pfad("M0 -200H722L330 540H0Z", "#CDEBFA") + schein(455, 230, 340, "#FFFFFF", .7)
    o += linie("M-10 40Q240 80 480 40T970 40", NACHT, 3.5) + "".join(poly(((x-20, y), (x+20, y), (x, y+34)), f) for x, y, f in ((60, 49, ROT), (130, 56, GELB), (200, 57, GRUEN), (720, 34, GELB), (790, 33, ROT), (862, 36, LILA_H), (930, 39, GRUEN)))
    o += "".join(g(rect(6, 9, 84, 100, NACHT, 4, 'opacity=".14"') + rect(0, 0, 84, 100, "#FFFDF6", 4) + inhalt + rect(30, -8, 24, 16, GELB_H, 2), x, y, 1, w) for x, y, w, inhalt in ((48, 150, -5, kreis(42, 40, 18, GELB) + pfad("M6 94Q42 50 78 94Z", GRUEN)), (840, 140, 6, poly(((16, 56), (42, 26), (68, 56)), ROT) + rect(22, 56, 40, 36, BLAU_H) + rect(36, 70, 12, 22, NACHT))))
    # Staffelei mit dem Bild
    o += schatten(455, 520, 210, 12, "#1B2440", .25) + linie("M340 420L296 540M570 420L614 540", HOLZ, 17) + linie("M455 40V140", HOLZ_D, 16)
    o += rect(304, 70, 326, 372, NACHT, 8, 'opacity=".18"') + rect(292, 58, 326, 372, "#FFFDF6", 8) + g(katze(), 0, -20)
    o += rect(280, 428, 350, 22, HOLZ_H, 6) + rect(280, 442, 350, 8, HOLZ, 3) + rect(434, 44, 42, 26, HOLZ_D, 6)
    # rot eingekreist: das Bein zu viel
    o += linie("M453 322C480 318 488 348 488 368C488 394 478 411 457 411C436 411 428 392 428 368C429 340 438 318 466 324", ROT, 8)
    # Roboter mit Pinsel und Palette, ein bisschen verlegen
    o0, o = o, ''
    m, md = "#E9EDF0", "#B7C3CE"
    o += schatten(216, 520, 100, 12, "#1B2440", .3)
    o += rect(160, 436, 40, 90, md, 12) + rect(232, 436, 40, 90, "#93A2B0", 12) + rect(146, 508, 60, 22, NACHT, 10) + rect(226, 508, 60, 22, NACHT_D, 10)
    o += rect(142, 302, 148, 152, TUERKIS, 34) + klipp(rect(142, 302, 148, 152, "#000", 34), rect(240, 290, 70, 180, TUERKIS_D)) + rect(174, 340, 78, 54, NACHT, 12) + kreis(194, 367, 8, ROT) + kreis(216, 367, 8, GELB) + kreis(238, 367, 8, GRUEN_H)
    o += rect(198, 282, 34, 28, md, 8)
    o += rect(216, 118, 8, 40, md, 4) + schein(220, 114, 38, "#FFE27A", .9) + kreis(220, 114, 15, GELB) + kreis(215, 109, 5, GELB_H)
    o += rect(120, 190, 24, 52, TUERKIS, 10) + rect(286, 190, 24, 52, TUERKIS_D, 10) + rect(134, 150, 164, 138, m, 44) + klipp(rect(134, 150, 164, 138, "#000", 44), rect(266, 140, 50, 160, md))
    o += rect(156, 174, 120, 92, NACHT, 28) + linie("M180 214q13 -20 26 0M228 214q13 -20 26 0", "#8CEBFF", 8) + linie("M194 238q22 18 44 0", "#8CEBFF", 7) + ell(174, 236, 9, 6, "#FF8A9E", 0, 'opacity=".8"') + ell(258, 236, 9, 6, "#FF8A9E", 0, 'opacity=".8"')
    o += pfad("M306 152C312 164 320 170 320 180A11 11 0 0 1 298 180C298 170 304 164 306 152Z", "#5FA6DC") + linie("M302 178q0 6 5 8", "#FFFFFF", 3)
    # Arm mit Pinsel zum Bild
    o += linie("M276 336L306 384L330 350", md, 24) + kreis(276, 336, 17, m) + kreis(306, 384, 12, m)
    o += linie("M322 372L352 306", HOLZ, 10) + linie("M347 317L355 299", METALL_D, 14) + pfad("M348 300C344 284 356 276 368 270C368 284 368 296 362 306Z", ORANGE) + kreis(331, 351, 18, m) + linie("M320 346h20M321 356h20", md, 5)
    # Arm mit Palette
    o += linie("M156 336L112 380L130 416", m, 24) + kreis(156, 336, 17, m) + kreis(112, 380, 12, md)
    o += g(pfad("M-60 0C-62 -34 -12 -46 30 -34C70 -22 70 20 34 30C14 36 14 18 -2 20C-18 22 -10 40 -30 36C-48 32 -59 18 -60 0Z", HOLZ_H) + "".join(kreis(a, b, 10, f) for a, b, f in ((-38, -10, ROT), (-10, -24, GELB), (22, -20, BLAU), (42, 2, ORANGE), (-32, 17, GRUEN))), 134, 420, 1, -8) + kreis(132, 434, 16, m)
    o = o0 + g(o, 57, 73.5, .86)
    # das Kind schaut ganz genau hin
    o0, o = o, ''
    x, y, s = 700, 440, 1.14
    cx, cy = x, y-146*s
    o += schatten(x, 540, 110, 12, "#1B2440", .25)
    rel = lambda a, b: ((a-x)/s, (b-y)/s)
    o += mensch(x, y, s, 1, "rot", "lang", (GELB, GELB_D), ((*rel(624, 462), *rel(560, 432)), (*rel(806, 420), *rel(766, 352))), "ruhig", -.9, hose=(NACHT, NACHT_D))
    # Zeigefinger
    h, hd = HAUT[1]
    o += linie("M560 430L495 404", h, 14) + linie("M562 440L530 434M566 449L540 445", hd, 11) + kreis(563, 431, 17, h) + linie("M556 420L536 418", h, 11)
    # eine Augenbraue hochgezogen
    P = lambda a, b: f"{cx+a*s:.0f} {cy+b*s:.0f}"
    o += linie(f"M{P(-35, -17)}Q{P(-27, -22)} {P(-18, -18)}", h, 8) + linie(f"M{P(-37, -27)}Q{P(-28, -42)} {P(-15, -31)}", HAAR["rot"][1], 6)
    # Lupe vor dem Auge
    lx, ly = cx+14*s, cy
    o += linie(f"M{lx+22} {ly+26}L768 358", NACHT, 15)
    glas = kreis(lx, ly, 34, "#EAF8FF")
    o += glas + klipp(glas, ell(lx-3, ly+2, 13, 16, "#2A2230") + kreis(lx+2, ly-5, 5, "#FFF") + linie(f"M{lx-24} {ly-19}Q{lx-4} {ly-32} {lx+17} {ly-23}", HAAR["rot"][1], 6)) + f'<circle cx="{r_(lx)}" cy="{r_(ly)}" r="36" fill="none" stroke="{NACHT}" stroke-width="10"/>' + linie(f"M{lx-22} {ly-4}A22 22 0 0 1 {lx-6} {ly-22}", "#FFFFFF", 5)
    o += kreis(767, 354, 17, h) + linie(f"M758 348h18M757 357h18", hd, 4.5)
    o = o0 + g(o, -14, 0)
    # Maltisch mit Farbgläsern
    o += rect(0, 500, B, 40, HOLZ) + rect(0, 500, B, 11, HOLZ_H)
    for x_, f, fd in ((338, ROT, ROT_D), (392, BLAU, BLAU_D), (840, GRUEN, GRUEN_D)):
        o += schatten(x_+4, 524, 28, 6, "#3A1F0E", .4) + linie(f"M{x_+4} 480l12 -34", HOLZ_D, 6) + rect(x_-20, 476, 42, 46, "#EAF6FB", 7) + rect(x_-17, 490, 36, 29, f, 5) + rect(x_+6, 490, 13, 29, fd, 4) + rect(x_-22, 474, 46, 8, METALL_D, 4)
    return o + licht(-36, -240, a=.16, lang=940)
