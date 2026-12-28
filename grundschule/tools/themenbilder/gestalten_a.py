"""Unterricht gestalten, Teil a: Begrüßung, Tagesrituale, Stundeneinstieg, Klassenführung, Kooperativ, Gruppen, Jahresplan, Planung"""
from bauen import bild
from kit import *

FL_H, FL_M, FL, FL_T = "#DCCBF7", "#CBB4F0", "#9B78D6", "#3F2A73"

def poly(p, f, e=""): return pfad("M" + "L".join(f"{r_(float(round(x, 1)))} {r_(float(round(y, 1)))}" for x, y in p) + "Z", f, e)
def herz(x, y, s, f, f2=None):
    d = "M0 30C-10 22 -38 4 -38 -14C-38 -36 -10 -40 0 -20C10 -40 38 -36 38 -14C38 4 10 22 0 30Z"
    o = pfad(d, f)
    if f2: o += in_form(pfad(d, "#000"), rect(6, -45, 40, 90, f2))
    return g(o, x, y, s)
def note(x, y, s, f):
    return g(ell(-18, 22, 15, 11, f, -20) + ell(24, 14, 15, 11, f, -20) + rect(-8, -30, 7, 52, f, 3) + rect(34, -38, 7, 52, f, 3) + poly(((-8, -30), (41, -38), (41, -24), (-8, -16)), f), x, y, s)
def palme(x, y, s=1, haut=1, w=0, spiegel=False):
    """offene Hand von vorn, Handgelenk bei (x, y), Finger nach oben; Daumen links (spiegel=True: rechts)"""
    h, d = HAUT[haut]
    o = "".join(linie(f"M{a} -28L{b} {c}", h if i < 3 else d, 9.5) for i, (a, b, c) in enumerate(((-12, -16, -55), (-4, -5, -62), (5, 6, -60), (13, 17, -50))))
    o += linie("M-10 -14L-29 -34", h, 11) + pfad("M-17 -36C-18 -40 18 -40 18 -34V-16C18 -4 12 4 0 4C-12 4 -17 -4 -17 -16Z", h)
    o += linie("M-9 -10Q-2 -20 -5 -30", d, 3)
    return g(g(o, 0, 0, -1) if spiegel else o, x, y, s, w)
def funken(x, y, r0, r1, winkel, f, br=6):
    return "".join(linie(f"M{r_(x+cos(a*pi/180)*r0)} {r_(y+sin(a*pi/180)*r0)}L{r_(x+cos(a*pi/180)*r1)} {r_(y+sin(a*pi/180)*r1)}", f, br) for a in winkel)
def stern(x, y, r, f, w=0, innen=.45):
    return poly([(x+(r if k % 2 == 0 else r*innen)*sin(k*pi/5+w), y-(r if k % 2 == 0 else r*innen)*cos(k*pi/5+w)) for k in range(10)], f)

# ------------------------------------------------------------------ 1 Begrüßung
@bild("begruessung", (166, 0, 540, 540))
def begruessung():
    d, v = verlauf([(0, "#FFD47E", 1), (1, "#F2A446", 1)]); o = d + rect(0, 0, B, H, v)
    o += "".join(rect(x, 0, 30, 440, "#FFE2A0", 0, 'opacity=".28"') for x in range(14, 960, 92))
    # Sockel und Boden
    o += rect(0, 372, B, 80, "#D9772F") + rect(0, 372, B, 10, "#FFE3A3")
    o += rect(0, 446, B, 94, "#A65A33") + rect(0, 446, B, 9, "#7E3F24") + "".join(linie(f"M{x} 456L{r_(480+(x-480)*1.35)} 540", "#8F4A29", 3.5) for x in range(-40, 1040, 96)) + linie("M0 497H960", "#8F4A29", 3.5)
    # Klassenzimmer hinter der Tür
    o += rect(262, 22, 364, 432, "#8A4A22", 12) + rect(280, 40, 328, 412, "#FFF0C4")
    innen = rect(280, 40, 328, 412, "#000")
    s = rect(470, 76, 118, 130, "#CDEBFA", 6) + kreis(548, 112, 26, "#FFE27A") + ell(500, 206, 66, 34, GRUEN_H) + ell(580, 210, 60, 40, GRUEN) + rect(526, 76, 7, 130, CREME) + rect(470, 138, 118, 7, CREME) + f'<rect x="470" y="76" width="118" height="130" rx="6" fill="none" stroke="#E9B86A" stroke-width="9"/>'
    s += "".join(linie(f"M{x} 70Q{x+40} 92 {x+80} 70", "#E29A1E", 3) for x in (290, 370)) + "".join(poly(((x, y), (x+24, y), (x+12, y+28)), f) for x, y, f in ((302, 76, ROT), (338, 80, TUERKIS), (382, 76, BLAU), (418, 80, ROT)))
    s += rect(280, 392, 328, 60, "#F2C57A") + rect(280, 392, 328, 7, "#E0A95C") + rect(498, 300, 110, 12, HOLZ, 4) + rect(510, 312, 9, 84, HOLZ_D) + rect(584, 312, 9, 84, HOLZ_D) + rect(520, 272, 52, 28, BLAU, 5) + rect(526, 262, 46, 10, ROT, 3)
    d, v = verlauf([(0, "#FFFFFF", .85), (1, "#FFFFFF", 0)], "schraeg"); s += d + poly(((590, 60), (600, 190), (360, 452), (280, 452), (280, 360)), v)
    o += in_form(innen, s)
    o += rect(262, 446, 364, 12, "#C9772F", 3)
    # offenes Türblatt, nach außen aufgeschwungen
    tb = poly(((280, 40), (168, 6), (168, 500), (280, 452)), TUERKIS)
    o += poly(((168, 500), (280, 452), (330, 460), (196, 514)), "#3A1C10", 'opacity=".25"') + tb + poly(((168, 6), (154, 12), (154, 496), (168, 500)), TUERKIS_D)
    o += poly(((262, 56), (188, 34), (188, 224), (262, 228)), "#4FAAA5") + poly(((252, 74), (198, 58), (198, 206), (252, 208)), "#CDEBFA") + poly(((252, 74), (232, 68), (198, 130), (198, 170)), "#FFFFFF", 'opacity=".55"') + poly(((262, 266), (188, 268), (188, 462), (262, 428)), "#247C7E")
    o += ell(190, 252, 10, 13, GELB_D) + ell(188, 249, 8, 10, GELB) + linie("M190 252H214", GELB_D, 8)
    # gemalte Sonne an der Tür
    o += g(rect(-27, -30, 54, 62, CREME, 3) + kreis(0, 0, 13, GELB) + funken(0, 0, 17, 23, range(0, 360, 45), ORANGE, 4) + rect(-10, -36, 20, 11, ROT_H, 2), 225, 345, 1, -5)
    vorher, o = o, ""
    # Plakat: vier Begrüßungen
    o += rect(690, 72, 232, 306, "#8A4A22", 14, 'opacity=".22"') + rect(680, 60, 232, 306, CREME, 14)
    for i, (x, y, f) in enumerate(((735, 140, "#FFD0C4"), (857, 140, "#BDE6E0"), (735, 286, "#E4D6FA"), (857, 286, "#CFE0FF"))):
        o += rect(x-53, y-66, 106, 132, f, 16)
    o += herz(735, 143, 1.12, ROT, ROT_D) + ell(722, 126, 9, 6, ROT_H, -35)
    o += palme(857, 176, 1.25, 2)
    # Faust von vorn: vier eingerollte Finger, Daumen quer davor, Handgelenk mit Ärmel
    h, hd = HAUT[1]; tief = "#9A5A3C"
    fa = rect(-21, 18, 42, 26, h, 6) + rect(3, 18, 18, 26, hd, 4) + rect(-27, 38, 54, 20, BLAU, 6) + rect(5, 38, 22, 20, BLAU_D, 6)
    fa += pfad("M-36 -18C-36 -30 36 -30 36 -18V8C36 24 22 30 0 30C-22 30 -36 24 -36 8Z", hd)
    for i, l in enumerate((38, 43, 42, 36)):
        fx = -36+i*18
        fa += rect(fx, 4-l, 18, l+6, tief, 9) + rect(fx+1.6, 5.6-l, 14.8, l+2.8, h, 7.4) + linie(f"M{fx+5} {r_(float(21-l))}h8", hd, 3)
    daumen = "M-37 2C-39 -8 -28 -12 -18 -9L12 -2C24 1 24 17 11 18L-12 20C-28 22 -36 14 -37 2Z"
    fa += g(pfad(daumen, tief), 0, 2.5) + pfad(daumen, h) + in_form(pfad(daumen, "#000"), rect(-40, 12, 70, 14, hd)) + ell(12, 6, 7, 5.5, "#FBE0CC", 14)
    o += g(fa, 735, 280, 1.12)
    o += note(857, 290, 1.2, "#3B5FB8")
    o += "".join(kreis(x, 68, 9, ROT) + kreis(x-3, 65, 3, ROT_H) for x in (704, 888))
    o = vorher + g(o, 24, 0)
    # Garderobe links
    o += rect(18, 186, 126, 18, HOLZ, 6) + rect(18, 198, 126, 8, HOLZ_D, 3) + "".join(kreis(x, 205, 7, NACHT) for x in (46, 112))
    ja = pfad("M46 204C30 212 16 232 12 268L8 330H26L30 280V356H78V280L82 330H100L94 262C90 228 66 210 46 204Z", "#4A90C2")
    o += g(ja, 7, 9, 1, 0, 'opacity=".16"') + ja + in_form(ja, rect(56, 190, 60, 180, "#2F6F9E")) + linie("M54 222V354", CREME, 4) + pfad("M36 214Q54 240 72 214Q56 204 36 214Z", "#245A83")
    o += linie("M112 206L96 260M112 206L128 260", ROT_D, 5) + rect(86, 254, 52, 68, ROT, 20) + rect(116, 254, 22, 68, ROT_D, 11) + rect(96, 288, 32, 24, GELB, 7) + stern(112, 272, 9, CREME)
    # Lehrkraft in der Tür
    lx, ly, ls = 448, 282, 1.14
    o += schatten(lx+8, 476, 84, 12, "#3A1C10", .3)
    o += mensch(lx, ly, ls, 3, "schwarz", "dutt", ("#7B5BC4", "#5E429F"), ((-108, -20, -67, -60), (86, -8, 66, 36)), "lacht", -.8, hose=(NACHT, NACHT_D), brille=GELB_D, kind=False, neig=-5)
    o += kreis(lx+52*ls, ly-146*ls+22, 7, GELB)
    # Kind links: High Five
    kx, ky, ks = 252, 352, .86
    tasche = lambda x, y, f, f2: rect(x-62, y-78, 124, 108, f, 30) + rect(x+24, y-78, 38, 108, f2, 18)
    o += schatten(kx+6, 500, 66, 10, "#3A1C10", .3) + tasche(kx, ky, ROT, ROT_D)
    o += mensch(kx, ky, ks, 0, "rot", "kurz", (GELB, GELB_D), ((-78, -6, -70, 40), (96, -88, 77, -150)), "lacht", .9, hose=(BLAU_D, NACHT), neig=7)
    o += "".join(linie(f"M{kx+a*ks} {ky-86*ks}C{kx+a*1.12*ks} {ky-50*ks} {kx+a*1.05*ks} {ky-20*ks} {kx+a*.9*ks} {ky}", ROT, 10) for a in (-34, 34))
    # die beiden Handflächen treffen sich
    o += palme(lx-67*ls+2, ly-60*ls+6, 1.08, 3, -36) + palme(kx+77*ks-2, ky-150*ks+8, .98, 0, 34, True)
    o += funken(343, 165, 24, 44, (-150, -118, -86, -54, -22), "#FFFFFF", 7) + funken(343, 165, 24, 44, (-150, -118, -86, -54, -22), ORANGE, 3)
    # Kind rechts winkt
    rx, ry = 582, 366
    o += schatten(rx+6, 508, 66, 10, "#3A1C10", .3) + tasche(rx, ry, TUERKIS, TUERKIS_D)
    o += mensch(rx, ry, .84, 2, "braun", "locken", (ROT, ROT_D), ((-80, -6, -76, 40), (96, -44, 82, -118)), "lacht", -.8, hose=(NACHT, NACHT_D), neig=-6)
    o += "".join(linie(f"M{rx+a*.84} {ry-86*.84}C{rx+a*1.12*.84} {ry-50*.84} {rx+a*1.05*.84} {ry-20*.84} {rx+a*.9*.84} {ry}", TUERKIS, 10) for a in (-34, 34))
    hx, hy = rx+82*.84, ry-118*.84
    o += palme(hx, hy+4, .95, 2, 12) + linie(f"M{hx+26} {hy-56}Q{hx+40} {hy-40} {hx+38} {hy-18}", "#E08A2A", 5) + linie(f"M{hx+40} {hy-68}Q{hx+58} {hy-46} {hx+54} {hy-14}", "#E08A2A", 5)
    # Vordergrund: Fußmatte, Pflanze, Maus mit Ranzen
    o += poly(((330, 484), (548, 484), (576, 528), (304, 528)), "#6E3A22") + poly(((340, 490), (538, 490), (560, 522), (320, 522)), "#C9843F") + herz(440, 504, .42, ROT)
    o += schatten(880, 516, 70, 11, "#3A1C10", .35) + "".join(blatt(874, 452, l, b, w, GRUEN, GRUEN_D) for l, b, w in ((100, 24, -150), (118, 26, -112), (124, 27, -74), (96, 24, -36), (80, 20, -170), (72, 20, -8))) + pfad("M828 444H922L908 512C906 520 900 522 892 522H858C850 522 844 520 842 512Z", "#2F6F9E") + rect(822, 436, 106, 20, "#4A90C2", 7) + poly(((890, 456), (921, 456), (908, 514), (886, 522)), "#245A83")
    m = kreis(-16, -24, 11, "#B9B4AF") + kreis(-16, -24, 6, ROT_H) + ell(0, -4, 25, 17, "#D9D6D2") + rect(-4, -26, 24, 22, ROT, 7) + rect(8, -26, 12, 22, ROT_D, 6) + kreis(-20, -10, 14, "#D9D6D2") + kreis(-25, -13, 2.8, NACHT) + kreis(-34, -7, 3.5, ROT_H) + linie("M24 2C44 6 46 -12 58 -8", "#C9A6A0", 4)
    o += schatten(112, 508, 34, 5, "#3A1C10", .3) + g(m, 112, 500, -1.15)
    return o + licht(300, -70, a=.22)

# ------------------------------------------------------------------ 2 Tagesrituale
def klammer(x, y, s=1, w=0):
    """rote Wäscheklammer, klemmt nach links, Klemmspitze bei (x, y)"""
    o = poly(((0, -13), (10, -18), (104, -22), (108, -4), (0, -1)), ROT) + poly(((0, 1), (108, 4), (104, 22), (10, 18), (0, 13)), ROT_D) + poly(((10, -18), (104, -22), (104, -15), (12, -11)), ROT_H)
    o += linie("M30 -9V9", ROT_D, 5) + rect(48, -25, 15, 50, METALL_D, 6) + rect(50, -25, 6, 50, METALL, 3)
    return g(o, x, y, s, w)

@bild("tagesrituale", (305, 0, 540, 540))
def tagesrituale():
    o = rect(0, 0, B, H, FL) + pfad("M0 0H560L280 540H0Z", "#A886E0") + schein(470, 250, 420, "#FFFFFF", .25)
    o += rect(0, 486, B, 54, "#6B4BA8") + rect(0, 486, B, 9, FL_H)
    # Stoffband an der Wand mit Holzstab
    o += poly(((340, 14), (610, 14), (610, 540), (475, 514), (340, 540)), "#1B1233", 'opacity=".2" transform="translate(10 0)"') + poly(((340, 14), (610, 14), (610, 530), (475, 508), (340, 530)), FL_T) + poly(((580, 14), (610, 14), (610, 530), (580, 525)), "#2E1D58") + linie("M356 24V510M594 24V510", GELB, 3, 'stroke-dasharray="7 10"')
    o += rect(318, 6, 314, 20, HOLZ, 10) + rect(318, 18, 314, 8, HOLZ_D, 4) + kreis(318, 16, 14, HOLZ_H) + kreis(632, 16, 14, HOLZ_D)
    KY = [36, 130, 224, 318, 412]; K = 86; x0, bw = 366, 218
    FA = ("#FFE9BF", "#CFE4FF", "#FFD9CC", "#CFEFDC", "#FBE0F0")
    def karte(i, inhalt):
        y = KY[i]; aktiv = i == 2
        x, w, hh = (x0-14, bw+28, K) if aktiv else (x0, bw, K)
        k = rect(x+5, y+8, w, hh, "#1B1233", 16, 'opacity=".3"')
        if aktiv: k = schein(475, y+43, 190, "#FFF0B0", .85) + k + rect(x-7, y-6, w+14, hh+12, GELB, 21)
        k += rect(x, y, w, hh, CREME, 16) + rect(x+8, y+7, w-16, hh-14, FA[i], 11)
        return k + g(inhalt, 475, y+43)
    # 1 Sitzkreis
    s = ell(0, 6, 72, 32, "#D9771F") + ell(0, 3, 70, 30, ORANGE) + ell(0, 3, 50, 20, GELB) + ell(0, 3, 30, 11, ORANGE)
    s += kreis(0, 2, 9, CREME) + ell(0, 1, 4, 6, ROT)
    for a, f, f2 in ((-90, ROT, ROT_D), (-30, BLAU, BLAU_D), (30, GRUEN, GRUEN_D), (90, LILA, LILA_D), (150, TUERKIS, TUERKIS_D), (210, ROT, ROT_D)):
        px, py = 61*cos(a*pi/180), 27*sin(a*pi/180)+2; s += ell(px, py+4, 18, 10, f2) + ell(px, py, 18, 10, f) + ell(px-5, py-3, 6, 3, "#FFFFFF", 0, 'opacity=".4"')
    o += karte(0, s)
    # 2 Rechnen
    def zk(x, f, f2, z): return rect(x-25, -25, 50, 50, f2, 12) + rect(x-25, -28, 50, 50, f, 12) + z
    s = zk(-58, BLAU, BLAU_D, rect(-72, -7, 28, 8, CREME, 3) + rect(-62, -17, 8, 28, CREME, 3)) + zk(0, ROT, ROT_D, rect(-14, -7, 28, 8, CREME, 3)) + zk(58, GRUEN, GRUEN_D, rect(44, -13, 28, 8, CREME, 3) + rect(44, 1, 28, 8, CREME, 3))
    o += karte(1, s)
    # 3 Frühstückspause: Brot und Apfel
    brot = "M-58 26V-6C-72 -20 -56 -36 -32 -32C-20 -38 0 -36 8 -28C22 -26 24 -10 14 -4V26C14 32 8 34 2 34H-46C-54 34 -58 32 -58 26Z"
    s = ell(8, 34, 80, 7, "#1B2440", 0, 'opacity=".16"') + pfad(brot, "#C9772F") + g(pfad(brot, "#F9DDA6"), -2, 2, .84) + rect(-48, 2, 52, 10, GRUEN, 5) + rect(-46, 9, 48, 9, "#E9705A", 4) + rect(-49, 16, 54, 7, GELB, 3)
    apfel = "M40 -14C52 -26 74 -20 74 2C74 22 62 36 52 34C46 32 40 30 34 34C22 36 10 20 10 2C10 -20 30 -24 40 -14Z"
    s += g(pfad(apfel, ROT) + in_form(pfad(apfel, "#000"), rect(50, -30, 40, 80, ROT_D)) + ell(22, -4, 5, 10, ROT_H, 20) + linie("M40 -14Q40 -26 46 -32", BRAUN_D, 5) + blatt(44, -26, 22, 8, -10), 6, 0)
    o += karte(2, s)
    # 4 Lesen
    o += karte(3, buch(0, 26, .44, TUERKIS, TUERKIS_D))
    # 5 Musik
    s = note(-6, 0, 1.0, "#6A4C98") + note(-66, 6, .48, ROT) + note(58, -8, .48, TUERKIS)
    o += karte(4, s)
    # Häkchen an den erledigten Karten
    for y in KY[:2]: o += kreis(x0+2, y+10, 17, GRUEN) + linie(f"M{x0-7} {y+10}L{x0} {y+17}L{x0+12} {y+3}", CREME, 6)
    # Wanduhr: 9:40 Uhr
    ux, uy = 742, 116
    o += kreis(ux+9, uy+12, 92, "#1B1233", 'opacity=".22"') + kreis(ux, uy, 92, ROT) + pfad(f"M{ux+65} {uy-65}A92 92 0 0 1 {ux-65} {uy+65}Z", ROT_D) + kreis(ux, uy, 76, CREME)
    for i in range(12):
        a = i*pi/6; l = 14 if i % 3 == 0 else 8
        o += linie(f"M{r_(ux+sin(a)*67)} {r_(uy-cos(a)*67)}L{r_(ux+sin(a)*(67-l))} {r_(uy-cos(a)*(67-l))}", NACHT, 6 if i % 3 == 0 else 4)
    for wi, l, br in ((290, 38, 11), (240, 58, 7)):
        a = wi*pi/180; o += linie(f"M{ux} {uy}L{r_(ux+sin(a)*l)} {r_(uy-cos(a)*l)}", NACHT, br)
    o += kreis(ux, uy, 9, ROT) + linie(f"M{ux-58} {uy-32}A66 66 0 0 1 {ux-26} {uy-60}", "#FFFFFF", 7)
    # die Hand versetzt die Klammer zur aktuellen Karte
    cy = KY[2]+43
    o += g(rect(0, 0, 60, 40, "#1B1233", 12), 600, cy+6, 1, 0, 'opacity=".12"')
    hh, hd = HAUT[2]
    # Finger hinter der Klammer, Klammer, Daumen davor
    o += "".join(linie(f"M766 {cy+16+i*9}Q730 {cy+30+i*13} {700+i*12} {cy+24+i*14}", hd if i else hh, 19-i) for i in (2, 1))
    o += linie(f"M770 {cy+4}Q724 {cy+30} 670 {cy+20}", hh, 21)
    o += klammer(578, cy, 1.1)
    o += pfad(f"M724 {cy-6}C744 {cy-30} 796 {cy-22} 822 {cy-4}L836 {cy+58}C806 {cy+74} 752 {cy+60} 736 {cy+32}Z", hh) + pfad(f"M736 {cy+32}C752 {cy+60} 806 {cy+74} 836 {cy+58}L831 {cy+36}C800 {cy+50} 760 {cy+44} 736 {cy+20}Z", hd)
    o += linie(f"M760 {cy-8}Q716 {cy-34} 672 {cy-18}", hh, 25) + ell(674, cy-21, 9, 6, "#F5D5BC", 18)
    o += linie(f"M812 {cy+22}L1010 {cy+92}", GRUEN, 82) + linie(f"M818 {cy+45}L1010 {cy+114}", GRUEN_D, 34) + linie(f"M810 {cy-18}L796 {cy+60}", GRUEN_D, 20)
    o += funken(590, cy-16, 14, 30, (-150, -112, -74), "#FFF3C4", 6)
    # Dienste: Drehscheibe
    dx, dy, R = 168, 190, 118
    o += kreis(dx+9, dy+12, R+10, "#1B1233", 'opacity=".22"') + kreis(dx, dy, R+10, HOLZ) + pfad(f"M{dx+90} {dy-90}A128 128 0 0 1 {dx-90} {dy+90}Z", HOLZ_D)
    sektor = lambda a0, a1, f: pfad(f"M{dx} {dy}L{r_(dx+R*sin(a0))} {r_(dy-R*cos(a0))}A{R} {R} 0 0 1 {r_(dx+R*sin(a1))} {r_(dy-R*cos(a1))}Z", f)
    for i, f in enumerate(("#CFEFDC", "#FFE9BF", "#CFE4FF", "#FFD9CC", "#BDE6E0", "#FBE0F0")): o += sektor((i-.5)*pi/3, (i+.5)*pi/3, f)
    pos = [(dx+76*sin(i*pi/3), dy-76*cos(i*pi/3)) for i in range(6)]
    kanne = rect(-20, -10, 34, 32, TUERKIS, 7) + rect(2, -10, 12, 32, TUERKIS_D, 5) + linie("M-18 -10Q-4 -30 10 -10", TUERKIS_D, 6) + linie("M12 6L32 -14", TUERKIS, 7) + ell(34, -16, 8, 5, TUERKIS_D, 45) + "".join(kreis(a, b, 3.2, BLAU) for a, b in ((36, -2), (40, 8), (30, 2)))
    besen = linie("M16 -30L-4 4", HOLZ_D, 8) + poly(((-14, -4), (8, 10), (-8, 32), (-36, 14)), GELB) + "".join(linie(f"M{-28+q*7} {12+q*5}L{-20+q*8} {0+q*5}", GELB_D, 3) for q in range(3)) + linie("M-14 -3L8 11", ROT, 7)
    tafel = rect(-28, -22, 52, 36, HOLZ_D, 5) + rect(-23, -17, 42, 26, GRUEN_D, 2) + linie("M-16 -6Q-8 -14 0 -6T16 -6", CREME, 3.5) + rect(4, 8, 30, 18, GELB, 6) + rect(4, 19, 30, 7, ORANGE, 3)
    milch = poly(((-16, -14), (0, -28), (16, -14)), BLAU_D) + rect(-16, -15, 32, 42, "#FFFDF6", 3) + rect(4, -15, 12, 42, SAND) + rect(-16, -1, 32, 16, BLAU)
    blumen = blume(-2, 30, 34, .62, ROT, GELB, 6, -8) + rect(-14, 10, 26, 22, "#D9774A", 4)
    brief = rect(-27, -18, 54, 38, CREME, 5) + linie("M-25 -15L0 6L25 -15", "#D9B98A", 4) + kreis(0, 6, 7, ROT)
    for (px, py), d_ in zip(pos, (kanne, besen, tafel, milch, blumen, brief)): o += g(d_, px, py)
    o += kreis(dx, dy, 24, CREME) + stern(dx, dy, 15, GELB_D)
    # Namensklammern am Rand der Scheibe
    for i, f in enumerate((ROT, BLAU, GRUEN, GELB, ORANGE, TUERKIS)):
        a = i*60; o += g(rect(-11, -R-30, 22, 44, f, 7) + rect(-11, -R-12, 22, 6, METALL) + kreis(0, -R-20, 5, CREME), dx, dy, 1, a+14)
    # Sitzkissen am Boden und eine Katze, die schläft
    o += schatten(176, 512, 130, 14, "#1B1233", .3)
    o += "".join(rect(84, y, 180, 32, f, 16) + rect(84, y+18, 180, 14, f2, 7) for y, f, f2 in ((478, BLAU, BLAU_D), (446, GELB, GELB_D)))
    katze = ell(10, -20, 46, 24, ORANGE) + in_form(ell(10, -20, 46, 24, "#000"), "".join(linie(f"M{q} -48q10 14 0 28", ORANGE_D, 7) for q in (0, 18, 36))) + linie("M50 -14C66 4 20 8 -10 0", ORANGE_D, 12)
    katze += poly(((-50, -30), (-48, -56), (-30, -40)), ORANGE) + poly(((-22, -42), (-8, -56), (-6, -30)), ORANGE) + kreis(-28, -22, 24, ORANGE) + linie("M-42 -24q6 6 12 0M-22 -24q6 6 12 0", NACHT, 3) + poly(((-31, -15), (-25, -15), (-28, -11)), ROT_H) + linie("M-34 -9q6 5 6 -2q0 7 6 2", BRAUN, 2)
    o += g(katze, 172, 446) + wort("z", 222, 392, 34, CREME) + wort("z", 244, 368, 26, CREME)
    # rechts unten: Pflanze auf dem Boden
    o += g(schatten(878, 522, 62, 9, "#1B1233", .3) + "".join(blatt(874, 470, l, b, w) for l, b, w in ((68, 19, -150), (84, 21, -106), (76, 20, -62), (60, 17, -18))) + pfad("M840 464H908L898 520H850Z", "#D9774A") + pfad("M882 464H908L898 520H880Z", "#B95A33") + rect(834, 456, 80, 15, "#E9895A", 5), 26, 0)
    return o + licht(120, -80, a=.16)

# ------------------------------------------------------------------ 3 Stundeneinstieg
def funkel(x, y, r, f="#FFF3B8", e=""): return pfad(f"M{x} {y-r}Q{x} {y} {x+r} {y}Q{x} {y} {x} {y+r}Q{x} {y} {x-r} {y}Q{x} {y} {x} {y-r}Z", f, e)

@bild("einstieg", (190, -40, 580, 580))
def einstieg():
    d, v = verlauf([(0, "#0D2E2A", 1), (1, "#1D5B4B", 1)]); o = rect(0, -60, B, 80, "#0D2E2A") + d + rect(0, 0, B, H, v)
    # Tafel an der Wand, im Halbdunkel
    o += rect(60, 34, 840, 330, "#0E3A32", 10) + f'<rect x="60" y="34" width="840" height="330" rx="10" fill="none" stroke="#5F3B25" stroke-width="12"/>'
    o += linie("M108 110q30 -14 60 0t60 0M110 148q40 -8 90 4", "#4F8A77", 5, 'opacity=".55"') + wort("?", 808, 190, 150, "#5E9C86") + wort("?", 862, 122, 70, "#4F8A77") + wort("?", 152, 270, 90, "#4F8A77")
    o += schein(478, 190, 400, "#FFD45A", .62)
    # Lichtstrahlen aus dem Spalt
    for a, br in ((-78, 5), (-52, 8), (-24, 6), (2, 9), (28, 6), (55, 8), (78, 5)):
        t = a*pi/180; x, y = 470+a*1.7, 184
        d, v = verlauf([(0, "#FFF0A8", 0), (1, "#FFF0A8", .6)]); o += d + g(poly(((-br*3.4, -250), (br*3.4, -250), (br*.6, 0), (-br*.6, 0)), v), x, y, 1, a*.82)
    # Pult
    o += rect(0, 368, B, 172, "#7A4A2C") + rect(0, 344, B, 40, "#B9773F") + rect(0, 344, B, 7, "#FFD98A") + linie("M20 440C300 428 620 456 940 436", "#6A3E24", 5)
    o += ell(480, 360, 300, 16, "#FFD45A", 0, 'opacity=".35"') + ell(488, 362, 232, 14, "#2A1408", 0, 'opacity=".45"')
    vorher, o = o, ""
    # Kiste: Korpus mit Beschlägen
    o += rect(288, 214, 384, 170, "#B9673A", 10) + rect(590, 214, 82, 170, "#8F4A28", 10) + "".join(rect(288, y, 384, 5, "#8F4A28") for y in (268, 324))
    o += "".join(rect(x, 214, 26, 170, GELB_D) + rect(x, 214, 12, 170, GELB) + "".join(kreis(x+13, y, 5, "#8A5A10") for y in (236, 300, 362)) for x in (312, 616))
    o += rect(288, 370, 384, 14, "#7A3C1F", 6)
    # der leuchtende Spalt
    o += poly(((296, 216), (664, 216), (672, 170), (288, 196)), "#FFE784") + poly(((312, 216), (648, 216), (640, 193), (320, 205)), "#FFFBE0") + schein(440, 202, 150, "#FFFDE8", .85)
    # Deckel, einseitig angehoben
    deckel = pfad("M284 198C286 150 330 126 372 122L596 96C640 92 674 122 676 170Z", "#C9763F")
    o += deckel + in_form(deckel, poly(((560, 0), (700, 0), (700, 240), (600, 240)), "#9C5230") + linie("M290 170L672 142", "#A55A2E", 5))
    o += poly(((284, 198), (676, 170), (676, 184), (284, 212)), "#7A3C1F") + linie("M290 212L670 185", "#FFF3B0", 4)
    for x in (324, 626):
        yt = 198-(x-284)*28/392; yo = 128 if x < 400 else 100
        o += poly(((x-13, yt), (x+13, yt-2), (x+10, yo-4 if x > 400 else yo), (x-10, yo if x < 400 else yo-2)), GELB_D) + poly(((x-13, yt), (x, yt-1), (x-1, yo), (x-10, yo)), GELB)
    o += rect(452, 208, 56, 58, GELB, 9) + rect(484, 208, 24, 58, GELB_D, 8) + kreis(480, 231, 9, "#5F3522") + rect(476, 233, 8, 18, "#5F3522", 3)
    # ein Ringelschwanz lugt aus dem Spalt
    o += linie("M320 202C276 208 252 240 262 272C272 302 310 292 302 268C296 254 280 260 284 270", "#2F9E6E", 17) + linie("M318 198C278 204 258 232 262 258", "#7FD8A8", 5) + "".join(kreis(x, y, 3.2, "#1D6A4A") for x, y in ((276, 220), (264, 238), (261, 260), (272, 286), (292, 290)))
    # Tuch über der rechten Hälfte
    tu = "M500 108C540 92 610 76 650 90C692 106 692 160 696 196C702 270 724 340 752 402C722 418 700 388 674 398C648 410 640 384 614 388C590 392 598 420 570 412C550 400 562 330 556 280C550 220 520 170 500 108Z"
    o += g(pfad(tu, "#1B0E08"), -12, 10, 1, 0, 'opacity=".25"') + pfad(tu, ROT)
    o += in_form(pfad(tu, "#000"), pfad("M628 90C650 180 640 290 672 420H790V80Z", ROT_D) + pfad("M568 130C592 210 588 300 592 420H616C606 300 622 200 588 120Z", ROT_D, 'opacity=".75"') + pfad("M500 108C526 170 552 220 556 280L570 412L582 412C570 290 560 200 520 104Z", "#FFB08A", 'opacity=".9"') + "".join(funkel(x, y, 9, GELB) for x, y in ((596, 130), (650, 168), (590, 230), (668, 262), (628, 320), (700, 356), (590, 372), (540, 138))))
    o += linie("M752 402C722 418 700 388 674 398C648 410 640 384 614 388C590 392 598 420 570 412", GELB, 6) + "".join(linie(f"M{x} {y}v18", GELB, 4) + kreis(x, y+20, 4.5, GELB_D) for x, y in ((586, 406), (645, 398), (688, 397), (730, 408)))
    o += "".join(funkel(x, y, r) for x, y, r in ((258, 112, 15), (322, 62, 9), (452, 46, 13), (400, 96, 7), (718, 66, 10), (222, 196, 8), (742, 196, 12), (540, 58, 7))) + "".join(kreis(x, y, 3.5, "#FFF3B8") for x, y in ((296, 140), (372, 40), (512, 26), (232, 68), (708, 140), (684, 34)))
    o = vorher + g(o, 0, -26)
    # drei neugierige Kinder von hinten, vom goldenen Licht gesäumt
    rand = "#FFD873"
    def kind(x, y, s, haut, pulli, pulli_d, kopf, seite):
        h, hd = HAUT[haut]
        schulter = "M-132 120C-130 46 -82 16 -34 8H34C82 16 130 46 132 120Z"
        k = pfad(schulter, rand) + g(pfad(schulter, pulli), 0, 9) + in_form(g(pfad(schulter, "#000"), 0, 9), rect(-200 if seite > 0 else 40, -20, 160, 200, pulli_d))
        k += rect(-22, -20, 44, 44, hd, 14)
        return g(k + kopf(h, hd, seite), x, y, s)
    def saum(form, f, x, s): return form.replace("#000", rand) + g(form.replace("#000", f), -x*6, 7)
    def rund(h, hd, seite):   # Locken-Puffs
        k = "".join(kreis(a, -110, 34, rand) + kreis(a-seite*3, -104, 32, "#2E2730") for a in (-56, 56))
        k += "".join(ell(a, -36, 12, 17, h) for a in (-66, 66))
        k += kreis(0, -46, 68, rand) + kreis(-seite*5, -40, 66, "#2E2730") + linie("M0 -102V-8", "#4A4050", 4) + "".join(linie(f"M{a-14} {b}q14 -12 28 0", "#4A4050", 4) for a, b in ((-38, -62), (30, -52), (-24, -20), (36, -14)))
        return k + "".join(rect(a-13, -96, 26, 12, GELB, 6) for a in (-46, 46))
    def brille(h, hd, seite):  # kurze Haare, ein Brillenglas schaut am Kopf vorbei
        k = f'<circle cx="74" cy="-44" r="17" fill="#FFF3B8" fill-opacity=".35" stroke="{NACHT}" stroke-width="6"/>'
        k += "".join(ell(a, -36, 13, 19, rand) + ell(a-seite*2, -34, 12, 17, h) + ell(a-seite*2, -34, 5, 9, hd) for a in (-66, 66))
        form = "M-66 -36C-76 -100 -38 -122 2 -120C48 -122 76 -94 66 -36C62 -2 36 14 0 14C-36 14 -62 -2 -66 -36Z"
        k += pfad(form, rand) + g(pfad(form, "#D0693A"), -seite*5, 7, .96) + pfad("M-4 -112q22 -26 40 -8q-16 -2 -22 14z", "#D0693A")
        k += linie("M-72 -32Q-80 -52 -58 -52M76 -52Q66 -58 54 -52", NACHT, 6) + linie("M-20 -96q18 24 -2 46M16 -100q22 20 14 52", "#AD4F27", 5)
        return k
    def tuch_(h, hd, seite):  # Kopftuch
        form = "M-72 -34C-84 -104 -44 -126 0 -126C44 -126 84 -104 72 -34C70 6 84 36 92 58C50 34 30 52 0 52C-30 52 -50 34 -92 58C-84 36 -70 6 -72 -34Z"
        k = pfad(form, rand) + g(pfad(form, TUERKIS), -seite*5, 7, .96) + in_form(g(pfad(form, "#000"), -seite*5, 7, .96), rect(-200 if seite > 0 else 26, -150, 176, 240, TUERKIS_D))
        return k + linie(f"M-12 -112C-26 -60 -18 -6 -32 36M24 -104C36 -56 26 -2 46 32", "#5FB3B0", 5, 'opacity=".8"')
    o += kind(298, 468, 1.02, 1, GELB_D, "#B97A14", brille, 1)
    o += kind(668, 480, 1.04, 3, BLAU, BLAU_D, rund, -1)
    o += kind(482, 518, 1.08, 2, ROT, ROT_D, tuch_, 1)
    # eine Hand zeigt auf die Kiste
    h, hd = HAUT[1]
    o += g(linie("M130 540C74 500 52 446 76 408", GELB, 44) + linie("M76 408L122 374", h, 27) + kreis(130, 367, 21, h) + linie("M138 360L182 332", h, 13) + linie("M134 382q16 -2 16 -12M126 390q18 2 22 -10", hd, 10) + linie("M124 354q14 -8 24 0", h, 11) + linie("M84 402L66 424", "#B97A14", 48), 74, 0)
    return o

# ------------------------------------------------------------------ 4 Klassenführung
@bild("klassenfuehrung", (125, -150, 730, 730))
def klassenfuehrung():
    d, v = verlauf([(0, "#6FA8EE", 1), (1, "#CFE9FB", 1)]); o = rect(0, -160, B, 260, "#6FA8EE") + d + rect(0, 0, B, H, v) + sonne(116, 86, 44)
    o += wolke(520, -70, .7) + wolke(200, -40, .5) + wolke(286, 70, .8) + wolke(792, 64, 1.0) + wolke(910, 160, .55)
    o += "".join(linie(f"M{x} {y}q10 -10 20 0q10 -10 20 0", NACHT, 4) for x, y in ((730, 130), (778, 156)))
    # ferne Berge, Hügel, Ufer
    o += poly(((-20, 330), (110, 196), (190, 262), (300, 170), (430, 330)), "#8FB4EA") + poly(((560, 330), (720, 188), (800, 252), (880, 204), (980, 300), (980, 330)), "#8FB4EA") + poly(((720, 188), (756, 220), (732, 214), (712, 230), (690, 215)), "#FFFFFF")
    o += huegel(300, "#8CCB7A", 30, .4, 380) + huegel(338, "#5FB36A", 18, 2.4, 390)
    o += "".join(tanne(x, y, s) for x, y, s in ((42, 330, .5), (80, 340, .38), (900, 322, .55), (940, 336, .42))) + laubbaum(838, 344, .36, "#F2A93B", "#D9841C", "#FFC766")
    # Häuschen am Ufer
    o += rect(850, 298, 46, 34, CREME) + poly(((842, 300), (873, 274), (904, 300)), ROT) + rect(866, 312, 14, 20, BRAUN)
    # Fluss
    d, v = verlauf([(0, "#57B5DE", 1), (1, "#1F5FA8", 1)]); o += d + pfad("M-10 352C200 338 360 366 520 352C700 338 860 362 970 348V640H-10Z", v)
    o += "".join(linie(f"M{x} {y}q22 -9 44 0t44 0", "#BDE8F7", 4.5, 'opacity=".75"') for x, y in ((24, 380), (150, 420), (842, 386), (806, 448), (50, 486), (896, 510)))
    # Mast, Segel, Wimpel
    o += rect(474, 14, 14, 390, BRAUN) + rect(482, 14, 6, 390, BRAUN_D)
    o += poly(((488, 16), (488, 46), (540, 30)), ROT) + kreis(481, 14, 8, GELB)
    seg = "M350 52H614C650 100 656 150 622 204C540 190 430 190 342 206C370 158 372 102 350 52Z"
    o += pfad(seg, CREME) + in_form(pfad(seg, "#000"), rect(350, 52, 320, 24, ROT) + pfad("M584 52C624 100 630 150 596 214H680V52Z", SAND) + linie("M438 52C456 100 456 150 440 200M530 52C552 100 552 150 532 200", "#EBD9B4", 4))
    o += stern(482, 132, 50, GELB_D) + stern(478, 128, 50, GELB) + rect(338, 44, 292, 13, HOLZ, 6) + rect(338, 51, 292, 6, HOLZ_D, 3)
    o += linie("M488 20L772 360", "#7A5A3A", 3) + linie("M474 20L188 318", "#7A5A3A", 3)
    # Lehrkraft am Steuerrad (Heck, links)
    o += mensch(206, 290, .88, 1, "braun", "bob", (NACHT, NACHT_D), ((-70, 0, 72, 8), (112, -14, 119, -46)), "lacht", .9, kind=False)
    # Mannschaft
    o += mensch(392, 328, .7, 4, "schwarz", "zoepfe", (GELB, GELB_D), ((-60, -20, -50, 30), (60, -20, 50, 30)), "lacht", .6)
    o += mensch(508, 326, .72, 0, "blond", "kurz", (GRUEN, GRUEN_D), ((-60, -20, -50, 30), (60, -20, 50, 30)), "offen", .4, brille=NACHT)
    o += mensch(622, 328, .7, 2, "schwarz", "kopftuch", (LILA, LILA_D), ((-60, -20, -50, 30), (60, -20, 50, 30)), "lacht", -.2, tuch=(ORANGE, ORANGE_D))
    # Ausguck im Bug mit Fernrohr
    o += mensch(728, 312, .72, 3, "schwarz", "locken", (ROT, ROT_D), ((-30, -78, 30, -138), (96, -90, 82, -144)), "lacht", 1)
    o += g(rect(-20, -13, 46, 26, NACHT, 5) + rect(22, -17, 44, 34, TUERKIS, 6) + rect(22, 3, 44, 14, TUERKIS_D, 4) + rect(62, -20, 14, 40, GELB, 5), 742, 208, 1.1, -6) + kreis(744, 213, 12, HAUT[3][0]) + kreis(801, 207, 12, HAUT[3][1])
    # Rumpf
    ru = "M112 320L200 336C300 352 600 352 700 340C750 332 786 316 824 292C814 372 772 442 690 456H262C186 446 134 396 112 320Z"
    o += pfad(ru, HOLZ) + in_form(pfad(ru, "#000"), rect(100, 380, 760, 100, "#A5672F") + rect(100, 418, 760, 60, "#8A5030") + linie("M110 376C300 404 640 404 830 340", "#8A5030", 4) + linie("M140 414C320 440 620 440 800 390", "#6E3E22", 4) + poly(((640, 300), (840, 280), (720, 470), (640, 470)), "#3A1C10", 'opacity=".16"'))
    o += linie("M112 320L200 336C300 352 600 352 700 340C750 332 786 316 824 292", ROT, 17) + linie("M114 315L200 330C300 346 600 346 698 335C748 327 782 312 820 289", ROT_H, 5)
    o += "".join(kreis(x, 392, 17, HOLZ_D) + kreis(x, 392, 12, "#BDE8F7") + linie(f"M{x-7} 388q5 -6 11 -4", "#FFFFFF", 3) for x in (690, 736))
    # Ruder, die ins Wasser tauchen; Hände am Griff
    for x, h, f in ((392, 4, GELB), (508, 0, GRUEN), (622, 2, LILA)):
        o += kreis(x-4, 374, 14, HOLZ_D) + linie(f"M{x+34} 338L{x-74} 468", "#3A1C10", 11, 'opacity=".25"') + linie(f"M{x+30} 332L{x-76} 464", HOLZ_H, 11) + g(ell(0, 0, 36, 15, GELB) + pfad("M-36 0C-30 20 30 20 36 0Z", GELB_D), x-82, 474, 1, -51)
        for sx, ex, ey, hx, hy in ((-30, -34, 338, 12, 355), (30, 52, 318, 28, 335)):
            o += linie(f"M{x+sx} 286L{x+ex} {ey}L{r_(x+ex+(hx-ex)*.7)} {r_(ey+(hy-ey)*.7)}", "#3A1C10", 24, 'opacity=".22" transform="translate(3 4)"') + linie(f"M{x+hx} {hy}L{r_(x+ex+(hx-ex)*.6)} {r_(ey+(hy-ey)*.6)}", HAUT[h][1], 15) + linie(f"M{x+sx} 286L{x+ex} {ey}L{r_(x+ex+(hx-ex)*.6)} {r_(ey+(hy-ey)*.6)}", f, 22)
        o += kreis(x+28, 335, 11.5, HAUT[h][0]) + kreis(x+12, 355, 11.5, HAUT[h][1])
    # Steuerrad
    rad = "".join(linie(f"M0 0L{r_(62*cos(a*pi/4))} {r_(62*sin(a*pi/4))}", BRAUN, 9) + kreis(62*cos(a*pi/4), 62*sin(a*pi/4), 8, BRAUN_D) for a in range(8))
    rad += f'<circle r="44" fill="none" stroke="{BRAUN}" stroke-width="14"/><circle r="48" fill="none" stroke="{HOLZ_H}" stroke-width="4"/>' + kreis(0, 0, 15, GELB) + kreis(3, 3, 7, GELB_D)
    o += rect(302, 320, 18, 30, BRAUN_D) + g(rad, 311, 298, .9) + kreis(311, 258, 12, HAUT[1][0]) + kreis(271, 299, 12, HAUT[1][1])
    # Namensstern und Rettungsring am Heck
    o += kreis(212, 390, 30, CREME) + f'<circle cx="212" cy="390" r="21" fill="none" stroke="{ROT}" stroke-width="13" stroke-dasharray="16.500 16.500"/>' + kreis(212, 390, 13, "#A5672F")
    # Bugwelle und Wasser vor dem Rumpf
    o += pfad("M-10 462C80 444 150 470 240 456C340 440 420 474 520 458C620 444 660 470 720 450C770 434 800 420 812 392C826 430 870 450 970 436V640H-10Z", "#2F7FC0", 'opacity=".9"')
    o += linie("M694 452C744 446 790 424 808 388M712 464C766 464 812 446 838 420", "#FFFFFF", 7, 'opacity=".9"') + "".join(kreis(x, y, r, "#FFFFFF") for x, y, r in ((826, 386, 6), (842, 404, 4), (804, 368, 4), (854, 430, 5)))
    o += linie("M118 458q30 -12 60 0t60 0M300 488q30 -12 60 0t60 0M470 510q30 -12 60 0t60 0M620 486q30 -12 60 0", "#BDE8F7", 5) + "".join(linie(f"M{x-112} {486}q24 -10 48 0", "#FFFFFF", 4) for x in (366, 492, 612))
    # Ente mit Küken
    ente = lambda x, y, s, f, f2: g(ell(0, 0, 26, 16, f) + pfad("M-26 0C-20 22 20 22 26 0Z", f2) + kreis(16, -18, 13, f) + poly(((27, -20), (40, -15), (27, -11)), ORANGE) + kreis(20, -21, 2.6, NACHT) + linie("M-14 -4q10 10 24 0", f2, 4), x, y, s)
    o += ente(880, 494, 1.0, CREME, "#E0C89C") + ente(824, 508, .55, GELB, GELB_D) + ente(784, 512, .5, GELB, GELB_D)
    o += "".join(linie(f"M{x} {y}q30 -12 60 0t60 0", "#BDE8F7", 5, 'opacity=".8"') for x, y in ((200, 556), (420, 576), (620, 552), (760, 582), (60, 580)))
    # Schilf links
    o += "".join(linie(f"M{x} 548Q{x+b} {y+50} {x+b*2} {y}", "#24745A", 6) for x, b, y in ((22, -5, 448), (40, 3, 428), (60, 8, 462), (80, 12, 488))) + "".join(rect(x-6, y, 12, 40, BRAUN, 6) for x, y in ((15, 434), (45, 414), (77, 448)))
    return o

# ------------------------------------------------------------------ 5 Kooperative Lernformen
def schreibhand(haut, aermel, stiftf, x, y, w, s=1.0, schatten_dx=(10, 14)):
    """Hand mit Stift von oben gesehen. Stiftspitze bei (x, y); bei w=0 kommt der Arm von unten, 90 = von links, 180 = von oben, -90 = von rechts"""
    h, d = HAUT[haut]; f, fd = aermel; sf, sfd = stiftf
    def teile(h, d, f, fd, sf, sfd, spitze):
        o = linie("M92 128L170 420", h, 62) + linie("M108 130L186 420", d, 22)
        o += "".join(linie(f"M80 {a}Q{b} {c} {e} {g_}", col, 25) for a, b, c, e, g_, col in ((126, 126, 106, 110, 138, d), (112, 122, 82, 112, 112, d), (98, 108, 62, 98, 86, h)))
        o += pfad("M44 94C52 70 90 62 108 84C130 110 132 138 118 156L74 166C62 150 50 122 44 94Z", h)
        o += linie("M76 84Q52 52 36 58", d, 23)
        o += g(rect(16, -11, 134, 22, sf, 5) + rect(16, 2, 134, 9, sfd, 4) + rect(122, -12, 34, 24, sfd, 8) + poly(((18, -11), (18, 11), (-2, 3), (-2, -3)), spitze) + rect(30, -11, 8, 22, "#FFFFFF", 0, 'opacity=".55"'), 0, 0, 1, 54)
        o += linie("M82 92Q62 52 30 42", h, 25) + ell(31, 41, 8, 6, "#FFE3D2", 25)
        o += linie("M82 146C56 132 36 104 26 68", h, 27) + linie("M88 150C70 140 56 126 46 108", d, 10) + ell(27, 66, 7.5, 9, "#FFE3D2", -22)
        o += linie("M129 214L180 420", f, 92) + linie("M150 214L202 420", fd, 40) + linie("M90 224L170 202", fd, 24)
        return o
    sh = "#101B2E"
    return g(g(teile(sh, sh, sh, sh, sh, sh, sh), x+schatten_dx[0], y+schatten_dx[1], s, w), 0, 0, 1, 0, 'opacity=".16"') + g(teile(h, d, f, fd, sf, sfd, sfd), x, y, s, w)

@bild("kooperativ", (90, -130, 780, 780))
def kooperativ():
    d, v = verlauf([(0, "#57B583", 1), (1, "#2F8A63", 1)], "schraeg"); o = rect(0, -140, B, 150, "#57B583") + rect(0, 530, B, 130, "#2F8A63") + d + rect(0, 0, B, H, v)
    o += "".join(linie(f"M-10 {y}C240 {y-14} 640 {y+16} 970 {y-6}", "#24745A", 4, 'opacity=".35"') for y in (-100, -40, 30, 150, 300, 420, 520, 580, 632))
    X0, Y0, X1, Y1, A0, B0, A1, B1 = 208, 42, 752, 498, 372, 192, 588, 348
    o += rect(X0+12, Y0+16, X1-X0, Y1-Y0, "#0E3A28", 10, 'opacity=".35"')
    o += rect(X0, Y0, X1-X0, Y1-Y0, "#FFFDF6", 10)
    o += poly(((X0+8, Y0), (X1-8, Y0), (A1, B0), (A0, B0)), "#E6F0FF") + poly(((X1, Y0+8), (X1, Y1-8), (A1, B1), (A1, B0)), "#FFE7E0") + poly(((X0+8, Y1), (X1-8, Y1), (A1, B1), (A0, B1)), "#FFF3CF") + poly(((X0, Y0+8), (X0, Y1-8), (A0, B1), (A0, B0)), "#E3F5E8")
    o += "".join(linie(f"M{a} {b}L{c} {e}", NACHT, 5) for a, b, c, e in ((X0+8, Y0+7, A0, B0), (X1-8, Y0+7, A1, B0), (X0+8, Y1-7, A0, B1), (X1-8, Y1-7, A1, B1)))
    o += rect(A0, B0, A1-A0, B1-B0, "#FFFFFF", 8) + f'<rect x="{A0}" y="{B0}" width="{A1-A0}" height="{B1-B0}" rx="8" fill="none" stroke="{NACHT}" stroke-width="5"/>'
    zeile = lambda x, y, l, f, br=6: linie(f"M{x} {y}q{l/8} -5 {l/4} 0t{l/4} 0t{l/4} 0t{l/4} 0", f, br)
    # oben (blau): Notizen und ein Fisch
    o += zeile(536, 80, 112, BLAU_D) + zeile(540, 104, 78, BLAU_D) + zeile(528, 164, 46, BLAU_D)
    o += g(pfad("M-26 0C-10 -20 18 -18 28 0C18 18 -10 20 -26 0ZM-24 0L-44 -15V15Z", "none", f'stroke="{BLAU_D}" stroke-width="5" stroke-linejoin="round"') + kreis(14, -4, 3.5, BLAU_D), 612, 136)
    o += zeile(302, 76, 76, BLAU_D)
    # rechts (rot): Blume und Zeilen
    o += g("".join(f'<circle cx="{r_(float(round(14*cos(a*pi/3), 1)))}" cy="{r_(float(round(14*sin(a*pi/3), 1)))}" r="9" fill="none" stroke="{ROT_D}" stroke-width="4"/>' for a in range(6)) + kreis(0, 0, 7, ROT_D) + linie("M0 24Q6 40 0 56M2 44q14 -12 22 -6", ROT_D, 4.5), 718, 152)
    o += zeile(626, 346, 100, ROT_D) + zeile(628, 372, 76, ROT_D) + zeile(640, 398, 90, ROT_D)
    # unten (gelb/orange): Sonne und Zeilen
    o += f'<circle cx="274" cy="446" r="17" fill="none" stroke="{ORANGE_D}" stroke-width="5"/>' + funken(274, 446, 25, 35, range(0, 360, 45), ORANGE_D, 5)
    o += zeile(324, 384, 90, ORANGE_D) + zeile(336, 410, 66, ORANGE_D) + zeile(330, 468, 108, ORANGE_D)
    # links (grün): Haus und Zeilen
    o += linie("M232 186V156L258 132L284 156V186H232M252 186V168H266V186", GRUEN_D, 5) + zeile(228, 108, 82, GRUEN_D) + zeile(232, 328, 92, GRUEN_D) + zeile(232, 354, 66, GRUEN_D) + zeile(230, 204, 70, GRUEN_D)
    # Mitte: die gemeinsame Lösung, eine Glühbirne mit Strahlen in vier Farben
    o += schein(480, 254, 84, "#FFE27A", .9)
    o += "".join(funken(480, 248, 46, 66, (a,), f, 7) for a, f in ((-160, GRUEN), (-125, BLAU), (-55, BLAU), (-20, ROT), (20, ROT), (160, GRUEN), (-90, ORANGE)))
    o += pfad("M480 208C452 208 444 230 444 246C444 266 462 272 464 290H496C498 272 516 266 516 246C516 230 508 208 480 208Z", GELB) + pfad("M492 211C508 218 516 232 516 246C516 266 498 272 496 290H484C488 270 500 260 500 242C500 228 498 218 492 211Z", GELB_D) + ell(464, 232, 7, 12, "#FFF6D0", 30)
    o += rect(463, 291, 34, 9, METALL_D, 3) + rect(465, 302, 30, 8, "#9AA6B2", 3) + pfad("M470 311H490L484 318H476Z", NACHT)
    o += linie("M470 250L476 262L484 248L490 260", ORANGE_D, 4) + zeile(428, 332, 104, NACHT, 5)
    # Vier Hände, vier Farben
    o += schreibhand(1, (BLAU, BLAU_D), (BLAU, BLAU_D), 566, 165, 180, .96)
    o += schreibhand(3, (GRUEN, GRUEN_D), (GRUEN, GRUEN_D), 305, 204, 90, .96)
    o += schreibhand(4, (ROT, ROT_D), (ROT, ROT_D), 686, 320, -90, .96)
    o += schreibhand(0, (GELB, GELB_D), (ORANGE, ORANGE_D), 440, 410, 0, .96)
    # am Rand: Eieruhr, Haftzettel, Stiftkappen, Marienkäfer
    o += schatten(100, 140, 52, 46, "#0E3A28", .35) + kreis(88, 122, 52, ROT) + pfad("M125 85A52 52 0 0 1 51 159Z", ROT_D) + kreis(88, 122, 40, CREME) + pfad("M88 122V86A36 36 0 0 1 119 140Z", GELB) + "".join(linie(f"M{r_(float(round(88+sin(a*pi/6)*34, 1)))} {r_(float(round(122-cos(a*pi/6)*34, 1)))}L{r_(float(round(88+sin(a*pi/6)*28, 1)))} {r_(float(round(122-cos(a*pi/6)*28, 1)))}", NACHT, 3.5) for a in range(12)) + linie("M88 122L107 133", NACHT, 6) + kreis(88, 122, 7, NACHT) + rect(78, 58, 20, 16, METALL_D, 5)
    o += "".join(g(rect(-28, -28, 56, 56, f, 4) + poly(((28, 12), (28, 28), (12, 28)), f2), x, y, 1, w) for x, y, w, f, f2 in ((836, 58, 12, GELB_H, GELB), (900, 66, -8, BLAU_H, BLAU)))
    o += "".join(g(rect(-22, -10, 44, 20, f, 8) + rect(-22, 1, 44, 9, f2, 5), x, y, 1, w) for x, y, w, f, f2 in ((110, 466, -24, BLAU, BLAU_D), (854, 474, 30, GRUEN, GRUEN_D)))
    o += g(ell(0, 0, 13, 15, ROT) + linie("M0 -12V14", NACHT, 2.5) + kreis(0, -15, 8, NACHT) + "".join(kreis(a, b, 3, NACHT) for a, b in ((-6, -3), (6, -3), (-6, 7), (6, 7))), 722, 472, 1, -40)
    return o + licht(100, -90, a=.2)

# ------------------------------------------------------------------ 6 Gruppen bilden
def fuchs(x, y, s=1):
    o = poly(((-26, -6), (-24, -34), (-4, -18)), ORANGE) + poly(((26, -6), (24, -34), (4, -18)), ORANGE_D) + poly(((-21, -12), (-20, -27), (-10, -18)), BRAUN_D) + poly(((21, -12), (20, -27), (10, -18)), BRAUN_D)
    o += pfad("M-28 -8C-28 -24 28 -24 28 -8C24 12 10 26 0 26C-10 26 -24 12 -28 -8Z", ORANGE) + pfad("M-28 -8C-14 -4 -6 6 0 8C6 6 14 -4 28 -8C24 12 10 26 0 26C-10 26 -24 12 -28 -8Z", CREME)
    return g(o + kreis(-11, -6, 3.6, NACHT) + kreis(11, -6, 3.6, NACHT) + ell(0, 20, 6, 4.5, NACHT), x, y, s)
def frosch(x, y, s=1):
    o = kreis(-15, -15, 12, "#7BC043") + kreis(15, -15, 12, "#7BC043") + ell(0, 4, 29, 22, "#7BC043") + in_form(ell(0, 4, 29, 22, "#000"), ell(0, 22, 30, 16, "#C8E68A"))
    o += "".join(kreis(a, -16, 7.5, "#FFFDF6") + kreis(a+1, -15, 4, NACHT) for a in (-15, 15)) + linie("M-15 6Q0 19 15 6", "#2F6A2A", 4) + kreis(-20, 5, 4, "#F58A72") + kreis(20, 5, 4, "#F58A72")
    return g(o, x, y, s)
def eule(x, y, s=1):
    o = poly(((-27, -12), (-24, -32), (-8, -21)), BRAUN) + poly(((27, -12), (24, -32), (8, -21)), BRAUN_D) + ell(0, 0, 28, 26, BRAUN) + in_form(ell(0, 0, 28, 26, "#000"), rect(8, -30, 30, 60, BRAUN_D))
    o += kreis(-11, -5, 12.5, CREME) + kreis(11, -5, 12.5, CREME) + kreis(-10, -5, 5.5, NACHT) + kreis(10, -5, 5.5, NACHT) + kreis(-12, -7, 2, "#FFFFFF") + kreis(8, -7, 2, "#FFFFFF") + poly(((-6, 5), (6, 5), (0, 16)), GELB_D)
    return g(o, x, y, s)
def baer(x, y, s=1):
    o = kreis(-20, -17, 11, "#B07A4C") + kreis(20, -17, 11, "#93603A") + kreis(-20, -17, 5, HOLZ_H) + kreis(20, -17, 5, HOLZ_H) + kreis(0, 1, 27, "#B07A4C") + in_form(kreis(0, 1, 27, "#000"), rect(10, -30, 30, 60, "#93603A"))
    o += ell(0, 12, 14, 11, HOLZ_H) + ell(0, 7, 6, 4.5, NACHT) + linie("M0 11V16M-5 18Q0 21 5 18", NACHT, 2.5) + kreis(-11, -4, 3.6, NACHT) + kreis(11, -4, 3.6, NACHT)
    return g(o, x, y, s)
def losstab(x, y, w, tier, f, f2, l=190, s=1):
    """Holzstab, Fuß bei (x, y), oben eine farbige Scheibe mit Tierkopf"""
    o = rect(-10, -l, 20, l, HOLZ_H, 9) + rect(2, -l, 8, l, "#DDA968", 4) + linie(f"M-3 {-l+56}V-12", "#E0B073", 2.5)
    o += rect(-11, -l+28, 22, 34, f) + rect(2, -l+28, 9, 34, f2) + kreis(0, -l, 40, f2) + kreis(-2, -l-2, 37, f) + kreis(0, -l, 31, CREME, 'opacity=".35"') + tier(0, -l+1)
    return g(o, x, y, s, w)

@bild("gruppen", (345, 0, 540, 540))
def gruppen():
    d, v = verlauf([(0, "#F5C978", 1), (1, "#E3A04E", 1)]); o = d + rect(0, 0, B, H, v) + schein(450, 200, 390, "#FFF3D0", .75)
    o += "".join(rect(x, 0, 3, 386, "#D9963F", 0, 'opacity=".35"') for x in range(60, 960, 140))
    # Tisch
    o += rect(0, 372, B, 168, "#B5743D") + rect(0, 372, B, 13, "#E0A766") + linie("M0 434C240 420 560 448 960 428M0 500C300 486 640 520 960 492", "#A5672F", 5)
    # vier Gruppenbecher mit Fähnchen: Fuchs rot, Frosch grün, Eule blau, Bär gelb
    def becher(x, y, f, f2, tier, inhalt=""):
        o = schatten(x+8, y+2, 70, 11, "#4A2410", .35) + ell(x, y-112, 60, 15, f2) + ell(x, y-112, 50, 10, "#5F3522") + inhalt
        form = f"M{x-60} {y-112}C{x-40} {y-92} {x+40} {y-92} {x+60} {y-112}L{x+48} {y-8}C{x+30} {y+6} {x-30} {y+6} {x-48} {y-8}Z"
        o += pfad(form, f) + in_form(pfad(form, "#000"), rect(x+20, y-130, 60, 150, f2) + rect(x-46, y-92, 10, 84, "#FFFFFF", 5, 'opacity=".3"'))
        return o + kreis(x, y-46, 34, CREME) + tier(x, y-44, .86)
    o += becher(170, 414, ROT, ROT_D, fuchs, losstab(150, 396, -12, fuchs, ROT, ROT_D, 168, .92))
    o += becher(312, 396, BLAU, BLAU_D, eule, "")
    o += becher(650, 396, GELB, GELB_D, baer, losstab(664, 376, 9, baer, GELB, GELB_D, 160, .9))
    o += becher(800, 420, GRUEN, GRUEN_D, frosch, losstab(778, 402, -15, frosch, GRUEN, GRUEN_D, 182, .96) + losstab(822, 402, 15, frosch, GRUEN, GRUEN_D, 182, .96))
    # zwei gleiche Tiere haben sich gefunden
    o += herz(800, 196, .5, ROT, ROT_D) + funken(800, 196, 30, 44, (-150, -90, -30), "#FFFFFF", 6)
    # das Losglas
    o += schatten(488, 498, 138, 18, "#4A2410", .4)
    glas = "M392 270C392 256 372 250 372 232H588C588 250 568 256 568 270C590 290 598 310 598 340V456C598 484 580 494 550 494H410C380 494 362 484 362 456V340C362 310 370 290 392 270Z"
    o += pfad(glas, "#DDF3F5", 'opacity=".55"') + ell(480, 232, 108, 17, "#BFE3E8")
    o += losstab(432, 470, -17, eule, BLAU, BLAU_D, 252) + losstab(470, 476, -4, baer, GELB, GELB_D, 214) + losstab(508, 472, 9, frosch, GRUEN, GRUEN_D, 272) + losstab(536, 468, 17, fuchs, ROT, ROT_D, 206) + losstab(458, 478, 5, eule, BLAU, BLAU_D, 168, .92) + losstab(424, 474, -8, frosch, GRUEN, GRUEN_D, 156, .9)
    o += pfad(glas, "#CDEFF2", 'opacity=".22"') + f'<path d="{glas}" fill="none" stroke="#F4FFFF" stroke-width="7" opacity=".85"/>'
    o += linie("M386 334V440", "#FFFFFF", 13, 'opacity=".7"') + linie("M386 462V470", "#FFFFFF", 13, 'opacity=".7"') + linie("M572 330C580 345 582 356 582 372", "#FFFFFF", 7, 'opacity=".6"')
    o += rect(370, 224, 220, 20, "#E8FAFB", 10, 'opacity=".75"')
    o += rect(420, 378, 120, 66, CREME, 10) + wort("?", 480, 432, 62, "#A5672F")
    # eine Hand zieht einen Stab
    o += losstab(566, 238, 35, fuchs, ROT, ROT_D, 196)
    h, hd = HAUT[3]
    # Stabrichtung 35°: Punkt auf halber Höhe
    px, py = 566+sin(35*pi/180)*84, 238-cos(35*pi/180)*84
    hand_ = linie(f"M{px+34} {py+22}Q{px+2} {py+44} {px-22} {py+28}", hd, 22) + linie(f"M{px+44} {py+2}Q{px+10} {py+26} {px-18} {py+8}", hd, 23)
    o += linie(f"M{px+30} {py+30}Q{px} {py+56} {px-24} {py+44}", hd, 19)
    o += g(hand_, 0, 0) + pfad(f"M{px+4} {py-28}C{px+34} {py-52} {px+84} {py-42} {px+102} {py-24}L{px+108} {py+38}C{px+74} {py+58} {px+34} {py+48} {px+18} {py+26}Z", h) + pfad(f"M{px+18} {py+26}C{px+34} {py+48} {px+74} {py+58} {px+108} {py+38}L{px+106} {py+16}C{px+78} {py+34} {px+44} {py+34} {px+20} {py+8}Z", hd)
    o += linie(f"M{px+38} {py-28}Q{px+6} {py-34} {px-20} {py-6}", h, 27) + ell(px-19, py-7, 7, 10, "#E9C3A8", 45)
    o += linie(f"M{px+92} {py+6}L{px+400} {py-190}", BLAU, 80) + linie(f"M{px+102} {py+27}L{px+410} {py-169}", BLAU_D, 34) + linie(f"M{px+80} {py-30}L{px+110} {py+38}", BLAU_D, 22)
    o += funken(550, 182, 46, 66, (150, 180, 210), "#FFFFFF", 6)
    # am Rand: Perlen und ein Eichhörnchen, das eine Nuss zieht
    o += "".join(schatten(x+4, y+9, 14, 5, "#4A2410", .3) + kreis(x, y, 12, f) + kreis(x-4, y-4, 4, "#FFFFFF", 'opacity=".5"') for x, y, f in ((240, 488, ROT), (274, 512, BLAU), (206, 516, GRUEN), (662, 502, GELB)))
    ei = linie("M30 -4C70 -2 74 -52 46 -66C30 -74 22 -60 32 -52", "#C9642C", 26) + linie("M34 -8C62 -10 64 -46 48 -58", ORANGE, 9) + ell(8, -22, 24, 24, "#D9752F") + ell(2, -16, 13, 16, CREME) + kreis(-6, -50, 19, "#D9752F") + poly(((-12, -62), (-8, -82), (2, -64)), "#B85C22") + poly(((2, -64), (10, -80), (13, -58)), "#B85C22") + kreis(-13, -53, 3.5, NACHT) + kreis(-24, -46, 3.5, NACHT) + ell(-14, -22, 10, 11, BRAUN) + rect(-24, -35, 20, 8, BRAUN_D, 4) + linie("M2 -26L-12 -22", "#B85C22", 7) + ell(-4, 0, 13, 6, "#B85C22")
    o += schatten(734, 510, 50, 8, "#4A2410", .35) + g(ei, 724, 504, 1.15)
    return o + licht(150, -80, a=.22)

# ------------------------------------------------------------------ 7 Jahresplan
def schultuete(x, y, s=1, w=0):
    """Schultüte, Spitze bei (x, y), Öffnung oben"""
    kegel = "M0 0L-38 -128H38Z"
    o = pfad("M-38 -126C-58 -150 -40 -170 -24 -160C-24 -184 2 -188 8 -168C22 -186 48 -170 34 -152C52 -152 52 -128 38 -126Z", "#8FD3AE")
    o += kreis(-14, -146, 9, GELB) + kreis(14, -150, 8, ROT) + rect(-2, -176, 8, 30, "#5C8BE4", 3)
    o += pfad(kegel, ROT) + in_form(pfad(kegel, "#000"), rect(6, -140, 40, 150, ROT_D) + "".join(pfad(f"M-44 {a}L44 {a-16}V{a-4}L-44 {a+12}Z", GELB) for a in (-78, -36))) + rect(-40, -134, 80, 12, CREME, 6)
    o += stern(-4, -98, 14, CREME) + stern(2, -54, 9, CREME)
    return g(o, x, y, s, w)
def faehnchen(x, y, f, s=1): return g(schatten(2, 0, 9, 3) + rect(-2, -46, 4, 46, BRAUN) + pfad("M2 -46Q16 -52 28 -42Q16 -38 2 -30Z", f) + kreis(0, -47, 4, GELB), x, y, s)

@bild("jahr", (0, -270, 960, 970))
def jahr():
    d, v = verlauf([(0, "#7DB4F0", 1), (.5, "#BFE0FA", 1), (1, "#FFF1D2", 1)], "senkrecht")
    o = rect(0, -290, B, 300, "#7DB4F0") + d + rect(0, 0, B, 330, v)
    # oben: die Sonne wandert übers Jahr
    o += linie("M60 90C250 -60 700 -60 900 90", "#FFFFFF", 4, 'stroke-dasharray="2 16" opacity=".8"') + sonne(836, 70, 40)
    o += wolke(120, 80, .75) + wolke(500, 52, .9, "#EAF2FB") + wolke(690, 130, .5) + wolke(300, -80, .8) + wolke(760, -110, .6) + wolke(90, -130, .5)
    # im Überstand fürs Handy: ein Heißluftballon in den vier Farben des Jahres
    hb = "M0 70C-24 44 -96 6 -96 -52C-96 -106 -52 -140 0 -140C52 -140 96 -106 96 -52C96 6 24 44 0 70Z"
    bahnen = rect(-100, -150, 52, 230, ORANGE) + rect(-48, -150, 48, 230, "#EDF4FC") + rect(0, -150, 48, 230, "#8CCB7A") + rect(48, -150, 52, 230, GELB)
    o += g(linie("M-26 48L-18 100M26 48L18 100", "#7A5A3A", 3) + in_form(pfad(hb, "#000"), bahnen + ell(70, -30, 70, 130, "#1B2440", 0, 'opacity=".12"')) + ell(-46, -90, 12, 24, "#FFFFFF", 35, 'opacity=".5"') + rect(-24, 98, 48, 34, HOLZ, 7) + rect(4, 98, 20, 34, HOLZ_D, 6) + rect(-28, 94, 56, 10, HOLZ_H, 5), 500, -135, .9)
    o += wolke(170, -200, .9) + wolke(850, -170, 1.0) + wolke(330, -100, .55)
    # Drachen über dem Herbst, Schwalben über dem Frühling
    o += linie("M322 130C308 170 340 190 316 236", "#7A5A3A", 2.5) + g(poly(((0, -44), (30, 0), (0, 0)), ROT) + poly(((0, -44), (-30, 0), (0, 0)), GELB) + poly(((0, 44), (30, 0), (0, 0)), GELB_D) + poly(((0, 44), (-30, 0), (0, 0)), ORANGE), 334, 92, 1, 24) + "".join(poly(((x-7, y-5), (x, y), (x-7, y+5)), f) + poly(((x+7, y-5), (x, y), (x+7, y+5)), f) for x, y, f in ((318, 170, ROT), (326, 196, BLAU), (320, 220, GRUEN)))
    o += "".join(linie(f"M{x-12} {y-6}Q{x-4} {y-6} {x} {y}Q{x+4} {y-6} {x+12} {y-6}", NACHT, 4) for x, y in ((612, 92), (648, 72), (668, 110)))
    # ferne Berge je Jahreszeit
    o += poly(((140, 300), (290, 170), (430, 300)), "#C99A6B") + poly(((360, 300), (510, 136), (660, 300)), "#A9C4E4") + poly(((510, 136), (554, 184), (532, 178), (514, 196), (492, 178), (466, 184)), "#FFFFFF") + poly(((590, 300), (710, 196), (840, 300)), "#9CCB9A") + poly(((-30, 300), (90, 200), (230, 300)), "#B7A2D8")
    # vier Landstriche in der Reihenfolge Herbst, Winter, Frühling, Sommer
    boden = "M-10 290C120 262 240 296 360 280C480 262 600 296 720 276C840 260 900 284 970 272V700H-10Z"
    zonen = rect(-10, 200, 220, 520, "#9CC04E")
    zonen += pfad("M196 200H420C400 330 440 430 400 700H170C220 520 160 380 196 200Z", "#E2A04A")
    zonen += pfad("M420 200H610C580 330 660 440 620 700H400C440 430 400 330 420 200Z", "#EDF4FC")
    zonen += pfad("M610 200H790C760 330 830 440 800 700H620C660 440 580 330 610 200Z", "#A9DB72")
    zonen += pfad("M790 200H970V700H800C830 440 760 330 790 200Z", "#D9C94E")
    o += in_form(pfad(boden, "#000"), zonen + pfad("M-10 350C200 320 420 372 600 346C760 326 880 352 970 338V368C880 382 760 356 600 376C420 402 200 350 -10 380Z", "#1B2440", 'opacity=".07"') + pfad("M-10 470C240 440 500 500 970 448V700H-10Z", "#1B2440", 'opacity=".07"'))
    # der See im Sommer
    o += ell(866, 354, 122, 46, "#F4E2C0") + ell(868, 352, 108, 37, "#4AA8E0") + ell(868, 348, 90, 24, "#6FC1EC") + linie("M790 362q14 -7 28 0t28 0M900 372q14 -7 28 0", "#FFFFFF", 4, 'opacity=".8"')
    # der Weg
    weg = "M150 500C230 520 300 470 318 440C340 402 420 396 470 420C520 446 560 460 610 430C660 398 640 366 690 350C720 340 750 352 772 356"
    o += linie(weg, "#B9804A", 52) + linie(weg, "#F6DDAE", 40) + linie(weg, "#FFFFFF", 4, 'stroke-dasharray="3 18" opacity=".9"')
    # Herbst: bunte Bäume, Laub, Pilz, Igel
    def baum(x, y, s, f, f2, fh): return schatten(x+10, y, 50*s, 8*s) + laubbaum(x, y, s, f, f2, fh)
    o += baum(248, 344, .62, GELB, GELB_D, GELB_H) + baum(340, 364, .84, ORANGE, ORANGE_D, "#FFB45C") + baum(214, 400, .5, ROT, ROT_D, ROT_H)
    o += "".join(g(pfad("M0 0C6 -10 20 -10 26 0C20 10 6 10 0 0Z", f), x, y, 1, w) for x, y, w, f in ((266, 420, 20, ORANGE_D), (366, 390, -40, ROT), (240, 446, 60, GELB_D), (380, 476, 10, ROT_D), (300, 376, -20, ORANGE), (396, 444, 80, ORANGE_D), (330, 500, 30, ROT), (290, 260, 50, ORANGE), (368, 232, -30, GELB_D)))
    o += schatten(372, 517, 30, 5) + g(pfad("M-36 0C-40 -34 0 -48 22 -30C32 -22 38 -12 44 -6C40 2 30 0 26 0Z", BRAUN) + "".join(poly(((a-5, b), (a-9, b-13), (a+5, b-2)), BRAUN_D) for a, b in ((-28, -10), (-18, -22), (-4, -30), (10, -30), (-14, -10), (2, -16))) + pfad("M20 -28C30 -20 38 -10 44 -6C40 2 30 0 24 0Z", HOLZ_H) + kreis(26, -14, 2.8, NACHT) + kreis(44, -6, 4, NACHT), 366, 516, 1.05)
    o += g(rect(-7, -20, 14, 20, CREME, 6) + pfad("M-22 -18C-18 -42 18 -42 22 -18Z", ROT) + kreis(-8, -28, 3.5, CREME) + kreis(7, -25, 3, CREME), 224, 470)
    # Winter: Tannen, Schneemann, Flocken
    def wtanne(x, y, s): return schatten(x+8, y, 34*s, 7*s, "#41618F") + tanne(x, y, s, "#2F7A66", "#205B4E") + g(poly(((0, -170), (20, -132), (0, -140), (-20, -132)), "#FFFFFF") + poly(((-28, -80), (0, -96), (28, -80), (12, -84), (0, -78), (-12, -86)), "#FFFFFF"), x, y, s)
    o += wtanne(452, 340, .62) + wtanne(566, 352, .78) + wtanne(596, 376, .46)
    o += schatten(512, 392, 46, 9, "#41618F", .3) + kreis(504, 362, 33, "#FFFFFF") + in_form(kreis(504, 362, 33, "#000"), kreis(526, 374, 33, "#CFDDF0")) + kreis(504, 316, 23, "#FFFFFF") + in_form(kreis(504, 316, 23, "#000"), kreis(520, 324, 23, "#CFDDF0"))
    o += rect(486, 278, 36, 24, NACHT, 4) + rect(476, 297, 56, 8, NACHT, 4) + rect(486, 292, 36, 6, ROT) + kreis(496, 312, 3, NACHT) + kreis(512, 312, 3, NACHT) + poly(((503, 317), (528, 323), (503, 325)), ORANGE) + rect(483, 334, 42, 11, ROT, 5) + rect(512, 338, 11, 28, ROT_D, 4) + kreis(503, 356, 3.5, NACHT) + kreis(503, 372, 3.5, NACHT) + linie("M474 352L446 330M452 335L450 322M534 352L560 334", BRAUN_D, 4)
    o += "".join(kreis(x, y, r, "#FFFFFF", 'opacity=".95"') for x, y, r in ((436, 150, 4), (470, 210, 5), (540, 100, 3.5), (590, 200, 4.5), (446, 252, 3.5), (568, 160, 5), (410, 106, 3), (610, 268, 3.5), (486, 104, 3), (556, 242, 4)))
    # Frühling: blühender Baum, Blumen, Häschen
    o += baum(712, 318, .74, "#F7B9CF", "#EC93B4", "#FFDCE7") + "".join(kreis(x, y, 7, "#FFFFFF") + kreis(x, y, 2.8, "#E86A9B") for x, y in ((692, 208), (728, 196), (746, 232), (684, 244), (714, 228), (736, 260)))
    o += "".join(blume(x, y, h, s_, f, m) for x, y, h, s_, f, m in ((646, 482, 66, .7, ROT, GELB), (684, 508, 84, .8, "#FFFFFF", GELB), (726, 468, 56, .62, GELB, ORANGE), (762, 522, 76, .76, "#B9A2DC", GELB), (630, 530, 56, .66, GELB, ORANGE), (740, 414, 46, .5, ROT_H, GELB)))
    o += schatten(668, 392, 26, 5) + g(ell(0, -18, 24, 19, "#B98A66") + ell(8, -58, 7, 22, "#B98A66", 8) + ell(-8, -58, 7, 22, "#A87856", -10) + ell(8, -58, 3, 15, ROT_H, 8) + kreis(4, -34, 16, "#B98A66") + kreis(10, -37, 2.8, NACHT) + kreis(18, -30, 3, ROT_H) + kreis(-24, -20, 8, CREME), 666, 392)
    # Sommer: Boot mit Segel, Ente, Sonnenblumen, Sandburg
    o += schatten(866, 368, 48, 6, "#1B5C8A", .4) + rect(862, 268, 5, 80, BRAUN) + poly(((870, 270), (908, 336), (870, 336)), "#FFFFFF") + poly(((858, 280), (826, 336), (858, 336)), ROT) + pfad("M818 344H918C908 366 894 370 868 370C842 370 828 366 818 344Z", GELB) + pfad("M822 354H914C908 364 894 370 868 370C842 370 828 364 822 354Z", GELB_D) + poly(((867, 268), (888, 274), (867, 282)), ROT)
    o += kreis(826, 322, 10, HAUT[2][0]) + pfad("M814 318C814 304 838 304 838 318Z", BLAU) + rect(816, 328, 20, 18, GRUEN, 6)
    o += "".join(blume(x, y, h, s_, GELB, BRAUN, 10, n) for x, y, h, s_, n in ((848, 494, 110, .82, -6), (898, 520, 134, .92, 4), (938, 478, 100, .76, 8)))
    o += g(schatten(0, 2, 40, 6) + rect(-30, -24, 60, 24, "#F1C88F", 3) + rect(-36, -40, 20, 40, "#F1C88F", 3) + rect(16, -40, 20, 40, "#DDA968", 3) + rect(-12, -44, 24, 24, "#F1C88F", 3) + poly(((-38, -38), (-26, -56), (-14, -38)), "#E2A960") + poly(((14, -38), (26, -56), (38, -38)), "#C98F50") + rect(-7, -14, 14, 14, "#A5672F", 7) + rect(-1, -68, 3, 26, BRAUN) + poly(((2, -68), (18, -62), (2, -56)), ROT), 800, 450, .9)
    # Schule vorn links, davor ein Kind mit Schultüte
    o += schatten(104, 448, 130, 14)
    o += rect(16, 290, 168, 156, "#FBE3B8") + rect(132, 290, 52, 156, "#EBCB96") + poly(((2, 296), (100, 222), (198, 296)), ROT) + poly(((100, 222), (198, 296), (150, 296)), ROT_D) + rect(2, 290, 196, 12, ROT_D, 4)
    o += rect(78, 190, 44, 54, "#FBE3B8") + rect(108, 190, 14, 54, "#EBCB96") + poly(((70, 194), (100, 162), (130, 194)), ROT) + kreis(100, 214, 14, "#FFFFFF") + linie("M100 205V214L107 218", NACHT, 3.5) + rect(98, 142, 4, 24, BRAUN) + poly(((102, 142), (126, 149), (102, 157)), GELB)
    o += kreis(100, 268, 17, "#FFFFFF") + kreis(100, 268, 13, BLAU_H)
    o += "".join(rect(x, y, 32, 34, "#FFFFFF", 4) + rect(x+4, y+4, 24, 26, "#8FC1F4") + rect(x+14, y+4, 4, 26, "#FFFFFF") for x, y in ((28, 316), (28, 374), (140, 316), (140, 374)))
    o += pfad("M76 446V370C76 340 124 340 124 370V446Z", TUERKIS) + rect(99, 350, 3, 96, TUERKIS_D) + kreis(92, 402, 4, GELB) + kreis(109, 402, 4, GELB) + rect(64, 442, 72, 12, "#C9A06A", 3)
    o += schatten(96, 508, 70, 9)
    o += mensch(86, 440, .56, 3, "schwarz", "zoepfe", (TUERKIS, TUERKIS_D), ((-72, -14, -66, 30), (78, -20, 84, -26)), "lacht", .8, hose=(BLAU_D, NACHT))
    o += schultuete(138, 500, .9, 14) + kreis(133, 427, 9, HAUT[3][0]) + kreis(147, 430, 9, HAUT[3][1])
    # Fähnchen am Weg
    o += "".join(faehnchen(x, y, f, s_) for x, y, f, s_ in ((292, 442, ORANGE, 1.1), (452, 394, BLAU, 1), (586, 470, "#E86A9B", 1), (700, 330, GRUEN, .8)))
    # Wiese im Überstand darunter
    o += "".join(gras(x, y, .8, f) for x, y, f in ((40, 566, "#6E9A2E"), (250, 610, "#B87522"), (300, 548, "#B87522"), (470, 590, "#A9BEDB"), (540, 540, "#A9BEDB"), (700, 620, "#5FA03A"), (880, 570, "#A89A22"))) + "".join(blume(x, y, h, .8, f) for x, y, h, f in ((110, 630, 60, CREME), (690, 576, 50, ROT), (750, 650, 70, GELB))) + wtanne(520, 660, .6) + baum(330, 650, .6, ROT, ROT_D, ROT_H) + busch(900, 660, .8)
    return o

# ------------------------------------------------------------------ 8 Stundenplanung
@bild("planung", (176, -12, 580, 572))
def planung():
    d, v = verlauf([(0, "#AD8AE3", 1), (1, "#8965C6", 1)], "schraeg"); o = rect(0, -20, B, 600, "#9B78D6") + d + rect(0, 0, B, H, v)
    o += "".join(linie(f"M-10 {y}C260 {y-18} 620 {y+18} 970 {y-8}", "#7D58BA", 4, 'opacity=".4"') for y in (46, 168, 318, 440, 516))
    # aufgeschlagener Wochenplan
    bx, by = 190, 66
    o += rect(bx+14, by+20, 566, 424, "#1B1233", 20, 'opacity=".32"') + rect(bx-12, by-10, 576, 436, FL_T, 22) + rect(bx-2, by+8, 556, 412, "#D9CBB0", 12)
    o += rect(bx, by, 552, 414, "#FFFAEE", 10)
    o += pfad(f"M{bx+244} {by}C{bx+268} {by+6} {bx+276} {by+14} {bx+276} {by+14}C{bx+276} {by+14} {bx+284} {by+6} {bx+308} {by}V{by+414}H{bx+244}Z", "#EFE3CB") + rect(bx+275, by+12, 2.5, 402, "#D5C2A0")
    SP = [bx+18+i*106 for i in range(5)]; SB = 92
    # Kopfzeile: fünf Wochentage
    for x, t, f in zip(SP, ("Mo", "Di", "Mi", "Do", "Fr"), (ROT, ORANGE, GELB_D, GRUEN, BLAU)):
        o += rect(x, by+18, SB, 40, f, 11) + wort(t, x+SB/2, by+48, 29, CREME)
    for i in range(1, 5): o += linie(f"M{SP[i]-7} {by+70}V{by+398}", "#E6D7B8", 3)
    for y in (by+136, by+204, by+272, by+340): o += linie(f"M{bx+14} {y}H{bx+538}", "#EFE4CC", 2.5, 'stroke-dasharray="5 9"')
    # Stundenblöcke mit Fachzeichen
    def zeichen(k):
        if k == "M": return rect(-15, -4, 14, 4.5, CREME, 2) + rect(-10.3, -9, 4.5, 14, CREME, 2) + rect(3, -7, 13, 4, CREME, 2) + rect(3, 1, 13, 4, CREME, 2)
        if k == "D": return pfad("M0 -8C-6 -13 -15 -12 -18 -9V10C-13 7 -5 7 0 11C5 7 13 7 18 10V-9C15 -12 6 -13 0 -8Z", CREME) + linie("M0 -7V9", "#B9A27A", 2.5)
        if k == "S": return blatt(-14, 9, 34, 12, -36, CREME, "#D9F0D9") + linie("M-15 10L6 -5", "#5FA585", 2.5)
        if k == "Mu": return note(-2, -1, .36, CREME)
        if k == "Sp": return kreis(0, 0, 14, CREME) + linie("M-13 -4Q0 4 13 -4M-6 -12Q4 0 -4 13", "#C9873F", 2.5)
        if k == "K": return g(rect(-4, -15, 8, 21, CREME, 3) + poly(((-4, 6), (4, 6), (0, 15)), CREME) + rect(-4, -17, 8, 5, ROT_H, 2), 0, 0, 1, 40)
        return stern(0, 1, 15, CREME)
    FACHF = {"M": (BLAU, BLAU_D), "D": (ROT, ROT_D), "S": (GRUEN, GRUEN_D), "Mu": ("#8A63C4", "#6A4C98"), "Sp": (ORANGE, ORANGE_D), "K": (TUERKIS, TUERKIS_D), "R": ("#E86A9B", "#C94B7D")}
    def block(x, y, hh, k, w=0):
        f, f2 = FACHF[k]; b = SB
        return g(rect(-b/2, -hh/2, b, hh, f, 10) + rect(-b/2, hh/2-11, b, 11, f2, 6) + g(zeichen(k), -24, -2) + linie(f"M-2 -7H32M-2 6H22", "#FFFFFF", 4.5, 'opacity=".75"'), x+SB/2, y+hh/2, 1, w)
    Z = [by+74, by+140, by+208, by+276, by+344]
    plan = [[("D", 0, 2), ("M", 2, 1), ("Sp", 3, 1), ("K", 4, 1)], [("M", 0, 1), ("D", 1, 2), ("Mu", 3, 1), ("S", 4, 1)], [("S", 0, 2), ("M", 2, 1), ("D", 3, 1)], [("D", 0, 1), ("Sp", 1, 1), ("S", 2, 1), ("M", 3, 2)], [("M", 0, 1), ("K", 1, 2), ("R", 3, 1)]]
    for i, spalte in enumerate(plan):
        for k, z, n in spalte: o += block(SP[i], Z[z], 58+(n-1)*68, k)
    # die Lücke am Mittwoch wird gerade gefüllt
    o += f'<rect x="{SP[2]}" y="{Z[4]}" width="{SB}" height="58" rx="10" fill="#FFF1C2" stroke="#E29A1E" stroke-width="3.500" stroke-dasharray="9 7"/>' + schein(SP[2]+46, Z[4]+28, 80, "#FFE27A", .8)
    # Lesebändchen
    o += poly(((bx+266, by+410), (bx+286, by+410), (bx+292, by+484), (bx+281, by+470), (bx+270, by+482)), ROT)
    # Block und Hand
    cx, cy = SP[2]+62, Z[4]+14
    o += g(rect(-46, -29, 92, 58, "#1B1233", 10), cx+12, cy+16, 1, -9, 'opacity=".25"')
    h, hd = HAUT[1]
    hinten = linie(f"M{cx+92} {cy+66}Q{cx+52} {cy+60} {cx+22} {cy+30}", hd, 27)
    o += hinten + block(cx-46, cy-29, 58, "S", -9)
    arm = pfad(f"M{cx+44} {cy+4}C{cx+74} {cy-14} {cx+128} {cy+14} {cx+150} {cy+50}L{cx+124} {cy+112}C{cx+90} {cy+108} {cx+58} {cy+88} {cx+50} {cy+52}Z", h)
    finger = "".join(linie(f"M{cx+96+i*14} {cy+58+i*16}Q{cx+66+i*12} {cy+56+i*18} {cx+44+i*16} {cy+44+i*20}", c, 25) for i, c in ((2, hd), (1, h)))
    o += finger + arm + linie(f"M{cx+82} {cy+22}Q{cx+52} {cy-4} {cx+24} {cy+2}", h, 30) + ell(cx+24, cy+1, 8, 11, "#FFE0CB", -62) + linie(f"M{cx+70} {cy+30}Q{cx+92} {cy+44} {cx+98} {cy+62}", hd, 5)
    o += linie(f"M{cx+120} {cy+66}L{cx+400} {cy+220}", TUERKIS, 92) + linie(f"M{cx+112} {cy+92}L{cx+390} {cy+246}", TUERKIS_D, 38) + linie(f"M{cx+142} {cy+32}L{cx+104} {cy+106}", TUERKIS_D, 24)
    # Teetasse mit Teebeutel und Dampf
    o += schatten(100, 166, 76, 68, "#1B1233", .25) + ell(88, 148, 78, 76, CREME) + ell(88, 148, 62, 60, SAND)
    o += linie("M134 138C172 130 176 178 136 172", ROT_D, 17) + kreis(86, 144, 54, ROT) + kreis(86, 144, 43, "#FFFDF6") + kreis(86, 144, 37, "#C9772F") + ell(74, 132, 13, 8, "#E9A35C", -35)
    o += linie("M98 112Q128 96 150 62", CREME, 2.5) + g(rect(-16, -12, 32, 30, GELB, 4) + herz(0, 2, .24, ROT), 156, 56, 1, 24)
    o += linie("M66 106C50 86 84 74 66 52M96 96C82 80 110 68 96 48", "#FFFFFF", 6, 'opacity=".7"')
    # Brille
    br = "".join(f'<circle cx="{x}" cy="0" r="36" fill="#DDF3FF" fill-opacity=".45" stroke="{NACHT}" stroke-width="9"/>' for x in (-44, 44)) + linie("M-9 -6Q0 -16 9 -6", NACHT, 8) + linie("M-79 -8Q-96 -20 -92 -66M79 -8Q96 -20 92 -66", NACHT, 8) + linie("M-64 -12q8 -12 20 -13M24 -12q8 -12 20 -13", "#FFFFFF", 6)
    o += g(g(br.replace(NACHT, "#1B1233").replace("#DDF3FF", "none").replace("#FFFFFF", "#1B1233"), 9, 13, 1, 0, 'opacity=".2"') + br, 98, 404, .88, -14)
    # Stifte und Klebezettel rechts
    o += "".join(g(rect(0, -14, 210, 28, "#1B1233", 10, 'opacity=".2" transform="translate(8 10)"'), x, y, 1, w) for x, y, w in ((792, 318, -78), (838, 330, -84)))
    o += stift(792, 318, 220, -78, GELB, GELB_D) + stift(838, 330, 220, -84, ROT, ROT_D)
    o += g(rect(-34, -34, 68, 68, GELB_H, 4) + poly(((34, 14), (34, 34), (14, 34)), GELB) + linie("M-20 -12H18M-20 2H10", "#B08A3A", 4), 918, 356, 1, 9)
    o += g(rect(-30, -30, 60, 60, "#A3E3C2", 4) + stern(0, 0, 14, GRUEN_D), 876, 420, 1, -12)
    # Pflanze (von oben) am Rand
    o += schatten(880, 92, 70, 60, "#1B1233", .25) + kreis(866, 74, 56, "#D9774A") + pfad("M906 34A56 56 0 0 1 826 114Z", "#B95A33") + kreis(866, 74, 44, ERDE)
    o += "".join(blatt(866, 74, l, b, w, f, GRUEN_D) for w, l, b, f in ((-170, 104, 26, GRUEN), (-105, 82, 24, "#57B583"), (-40, 92, 24, GRUEN), (25, 100, 27, "#57B583"), (92, 110, 28, GRUEN), (148, 92, 25, "#57B583"))) + "".join(blatt(866, 74, 52, 16, w, "#6FC695", GRUEN) for w in (-138, -8, 120)) + kreis(866, 74, 9, GRUEN_D)
    # Büroklammern, Keks mit Krümeln, Ameise
    o += "".join(g(linie("M0 0H30A8 8 0 0 1 30 16H-2A11 11 0 0 1 -2 -6H26", f, 4.5), x, y, 1, w) for x, y, w, f in ((66, 262, 24, GELB), (100, 290, -30, "#E9EDF0")))
    keks = kreis(110, 494, 30, "#D9984F") + kreis(132, 476, 14, FL)
    o += schatten(118, 508, 32, 14, "#1B1233", .22) + pfad("M110 464A30 30 0 1 0 140 494C130 496 124 490 126 482C116 484 108 476 110 464Z", "#E2A85E") + "".join(kreis(x, y, 4.5, BRAUN) for x, y in ((100, 484), (112, 506), (124, 498), (96, 502))) + koerner("#E2A85E", 8, 140, 182, 486, 520, 4, (3, 5))
    o += g("".join(ell(x, 0, a, b, NACHT) for x, a, b in ((-9, 7, 5), (0, 4, 3.5), (8, 6, 5))) + linie("M-3 0L-8 -9M0 0V-10M3 0L8 -9M-3 0L-8 9M0 0V10M3 0L8 9M12 -2L18 -7M12 2L18 7", NACHT, 2) + rect(10, -16, 10, 9, "#E2A85E", 3), 190, 500, 1.1, -10)
    return o + licht(160, -90, a=.2)
