"""Referendariat: je Station ein Bild (js/referendariat.js). Stilregeln: plan/THEMENBILDER.md. Das Türkis des Bereichs trägt Prüfung und Unterlagen."""
from bauen import bild
from kit import *

IDS = "bewerbung ausbildung besuch entwurf lehrprobe pruefung muendlich unterlagen".split()

T_H, T_M, T_, T_T = "#CDEBEA", "#7CC4C2", "#2C8C8C", "#0F4A50"

# ---------- Helfer (wie in gestalten_a.py, dort hängen Bilder daran) ----------
def poly(p, f, e=""): return pfad("M" + "L".join(f"{r_(float(round(x, 1)))} {r_(float(round(y, 1)))}" for x, y in p) + "Z", f, e)
def herz(x, y, s, f, f2=None):
    d = "M0 30C-10 22 -38 4 -38 -14C-38 -36 -10 -40 0 -20C10 -40 38 -36 38 -14C38 4 10 22 0 30Z"
    o = pfad(d, f)
    if f2: o += in_form(pfad(d, "#000"), rect(6, -45, 40, 90, f2))
    return g(o, x, y, s)
def palme(x, y, s=1, haut=1, w=0, spiegel=False):
    """offene Hand von vorn, Handgelenk bei (x, y), Finger nach oben; Daumen links (spiegel=True: rechts)"""
    h, d = HAUT[haut]
    o = "".join(linie(f"M{a} -28L{b} {c}", h if i < 3 else d, 9.5) for i, (a, b, c) in enumerate(((-12, -16, -55), (-4, -5, -62), (5, 6, -60), (13, 17, -50))))
    o += linie("M-10 -14L-29 -34", h, 11) + pfad("M-17 -36C-18 -40 18 -40 18 -34V-16C18 -4 12 4 0 4C-12 4 -17 -4 -17 -16Z", h)
    o += linie("M-9 -10Q-2 -20 -5 -30", d, 3)
    return g(g(o, 0, 0, -1) if spiegel else o, x, y, s, w)
def stern(x, y, r, f, w=0, innen=.45):
    return poly([(x+(r if k % 2 == 0 else r*innen)*sin(k*pi/5+w), y-(r if k % 2 == 0 else r*innen)*cos(k*pi/5+w)) for k in range(10)], f)
def hinterkopf(x, y, s=1, haar="braun", frisur="kurz", kleid=(BLAU, BLAU_D), haut=1, brille=False):
    """Mensch von hinten bis zur Schulter, (x, y) = Kopfmitte"""
    k, kd = HAAR[haar]; h, hd = HAUT[haut]; f, fd = kleid
    kp = pfad("M-124 300C-124 150 -110 98 -58 84C-26 76 26 76 58 84C110 98 124 150 124 300Z", "#000")
    o = kp.replace("#000", f) + in_form(kp, rect(30, 0, 200, 400, fd)) + pfad("M-24 30H24V84C24 100 -24 100 -24 84Z", hd)
    if frisur == "dutt": o += kreis(0, -78, 27, k) + in_form(kreis(0, -78, 27, "#000"), rect(8, -110, 60, 70, kd))
    kpf = pfad("M-60 -6C-62 -82 62 -82 60 -6C60 36 34 60 0 60C-34 60 -60 36 -60 -6Z", "#000")
    if frisur == "lang": kpf = pfad("M-62 -6C-64 -84 64 -84 62 -6L68 96C40 112 -40 112 -68 96Z", "#000")
    if frisur == "bob": kpf = pfad("M-66 -4C-68 -86 68 -86 66 -4L64 50C40 66 -40 66 -64 50Z", "#000")
    if frisur == "locken": kpf = "".join(kreis(50*cos(a*pi/5), 46*sin(a*pi/5)-8, 26, "#000") for a in range(10)) + kreis(0, -6, 54, "#000")
    o += kreis(-60, 6, 12, h) + kreis(60, 6, 12, hd)
    if frisur == "glatze": o += kpf.replace("#000", h) + in_form(kpf, rect(20, -100, 100, 200, hd) + pfad("M-70 0C-40 30 40 30 70 0V70H-70Z", k))
    else: o += kpf.replace("#000", k) + in_form(kpf, pfad("M16 -100C48 -50 44 40 26 130H120V-100Z", kd) + ell(-28, -44, 20, 9, "#FFFFFF", -32, 'opacity=".16"'))
    if frisur in ("kurz", "lang", "bob"): o += linie("M-6 -58C-14 -36 -14 -18 -8 0", kd, 4)
    return g(o, x, y, s)

def fenster(x, y, b, h, inhalt, rahmen=CREME, bank="#E0B98A"):
    f = rect(x, y, b, h, "#000", 8)
    return rect(x-10, y-10, b+20, h+20, rahmen, 12) + in_form(f, inhalt) + rect(x-18, y+h+6, b+36, 13, bank, 5)

# ------------------------------------------------------------------ 1 Bewerbung
@bild("bewerbung", (195, -22, 562, 562))
def bewerbung():
    d, v = verlauf([(0, "#7FB4F5", 1), (1, "#D8ECFF", 1)]); o = d + rect(-200, -200, 1400, 800, v)
    o += sonne(110, 96, 46) + wolke(268, 78, .8) + wolke(800, 62, 1.05) + wolke(690, 150, .5)
    o += huegel(352, "#A9D9B4", 30, 1.2) + huegel(392, "#7CC494", 26, 3)
    # Ziel am Horizont: eine kleine Schule
    o += g(rect(-62, -66, 124, 66, "#FFE9C4") + rect(20, -66, 42, 66, "#F0CE98") + poly(((-74, -64), (0, -112), (74, -64)), ROT) + poly(((0, -112), (74, -64), (14, -64)), ROT_D) + rect(-14, -146, 28, 60, CREME) + rect(2, -146, 12, 60, SAND) + poly(((-20, -144), (0, -172), (20, -144)), ROT_D) + kreis(0, -118, 9, "#FFFFFF") + linie("M0 -118V-124M0 -118H4", NACHT, 2.5) + rect(-10, -30, 20, 30, BRAUN, 3) + "".join(rect(a, -46, 18, 20, BLAU, 3) for a in (-48, 30)), 150, 384, 1.12)
    o += tanne(48, 398, .6) + laubbaum(238, 398, .5) + tanne(890, 402, .85) + tanne(944, 412, .62) + laubbaum(800, 408, .55)
    # Weg von der Schule nach vorn
    o += pfad("M146 384C150 420 210 430 190 462C170 494 60 500 20 560H330C300 510 340 480 300 448C262 420 170 420 166 384Z", "#F6E3BC")
    o += huegel(484, "#58B07A", 14, .4) + "".join(gras(x, y, s, "#2F8A62") for x, y, s in ((60, 530, .8), (640, 530, .9), (742, 520, .7), (900, 534, .9)))
    o += blume(92, 530, 66, .8, ROT, GELB) + blume(690, 536, 74, .85, "#FFFFFF", GELB) + blume(850, 536, 60, .8, LILA_H, GELB)
    # Briefkasten
    vorher, o = o, ""
    o += rect(440, 400, 74, 146, "#5E6B7D", 6) + rect(480, 400, 34, 146, "#465063", 6)
    ks = pfad("M300 118C300 74 326 56 370 56H584C628 56 654 74 654 118V404C654 420 644 430 628 430H326C310 430 300 420 300 404Z", "#000")
    o += ks.replace("#000", "#FFC93C") + in_form(ks, rect(556, 40, 120, 420, "#EDA51F") + rect(290, 408, 400, 30, "#D98E14") + pfad("M290 40H680V96C560 82 420 82 290 96Z", "#FFD971"))
    o += rect(334, 128, 286, 30, "#E59A17", 10) + rect(334, 154, 286, 46, "#3B2A14", 10)
    # Brief, oben im Schlitz
    br = rect(-128, -92, 256, 178, "#FFFDF6", 8) + in_form(rect(-128, -92, 256, 178, "#000", 8), rect(80, -92, 60, 190, "#F1E6D2"))
    br += rect(62, -8, 50, 58, "#8FD3AE", 3) + rect(67, -3, 40, 48, "#DDF3E6") + herz(87, 24, .42, ROT, ROT_D)
    br += "".join(linie(f"M{-104} {y}H{b}", "#B9C2D6", 8) for y, b in ((8, 14), (32, -10), (56, 26)))
    o += '<clipPath id="schl"><rect x="200" y="186" width="600" height="400"/></clipPath><g clip-path="url(#schl)">' + g(rect(-126, -84, 256, 178, "#8A5A0A", 8, 'opacity=".28"'), 484, 268, 1, -5) + g(br, 476, 258, 1, -5) + '</g>'
    o += rect(334, 180, 286, 9, "#2A1D0C") 
    kl = poly(((326, 112), (628, 112), (642, 160), (312, 160)), "#FFD971") + poly(((560, 112), (628, 112), (642, 160), (574, 160)), "#F2B32C") + rect(312, 156, 330, 9, "#D98E14", 4)
    o += kl
    o += rect(338, 368, 118, 40, CREME, 6) + "".join(linie(f"M350 {y}H{b}", "#C9A24A", 5) for y, b in ((381, 444), (395, 420)))
    o += g(rect(500, -60, 600, 120, TUERKIS) + rect(500, 10, 600, 50, TUERKIS_D), 578, 318, .62, 24)
    # Hand schiebt den Brief ein
    o += hand(578, 318, .62, 2, 24, (TUERKIS, TUERKIS_D))
    # Rotkehlchen mit Glücksklee
    v_ = pfad("M-34 0C-38 -34 -10 -52 14 -44C34 -38 40 -14 30 4C20 22 -20 24 -34 0Z", "#8C6A52") + pfad("M0 -26C24 -38 42 -20 32 2C24 20 4 22 -6 14C-14 4 -14 -16 0 -26Z", ORANGE) + pfad("M-30 -2L-66 -14L-58 4L-28 12Z", "#6B4E3B") + pfad("M-26 -10C-8 -18 4 -4 -4 10C-16 14 -28 4 -26 -10Z", "#6B4E3B")
    v_ += kreis(18, -28, 4.5, NACHT) + kreis(16.500, -29.500, 1.5, "#fff") + poly(((34, -28), (52, -22), (33, -18)), GELB_D) + linie("M-4 18V34M10 18V34", BRAUN_D, 4)
    v_ += linie("M50 -22Q62 -18 66 -34", GRUEN_D, 4) + g("".join(g(herz(0, -15, .42, GRUEN, GRUEN_D), 0, 0, 1, a) for a in (0, 90, 180, 270)), 68, -46)
    o += g(v_, 382, 22, 1.1)
    o = vorher + schatten(486, 526, 120, 15, deck=.2) + g(o, 44, 66, .9)
    return o

# ------------------------------------------------------------------ 2 Ausbildung
@bild("ausbildung", (60, -10, 560, 550))
def ausbildung():
    d, v = verlauf([(0, "#FFD9A0", 1), (1, "#FFF1D6", 1)]); o = d + rect(-100, -100, 1200, 700, v)
    o += schein(90, 70, 330, "#FFFFFF", .8) + sonne(84, 84, 40, "#FFB938") + wolke(214, 66, .6)
    o += huegel(420, "#A6D7A0", 26, 2) + laubbaum(60, 452, .95) + laubbaum(196, 446, .62) 
    # Schulhaus
    o += rect(372, 60, 640, 420, "#E9785A") + rect(372, 60, 640, 22, "#C9573D") + poly(((340, 64), (420, -20), (1040, -20), (1040, 64)), "#8E3B33") + rect(340, 58, 700, 14, CREME)
    o += "".join(rect(x, y, 34, 11, "#D9654A", 3) for x, y in ((392, 104), (440, 262), (650, 98), (654, 282), (930, 108), (398, 350), (640, 330), (926, 300)))
    o += rect(372, 446, 640, 40, "#B9AFA3")
    # Fenster mit winkenden Kindern
    zi = rect(400, 60, 600, 300, "#2F6F8E")
    k1 = mensch(538, 238, .62, 3, "schwarz", "zoepfe", (GELB, GELB_D), ((-80, -40, -76, -112), (76, -10, 40, 20)), "lacht", -.5)
    k2 = mensch(902, 236, .62, 0, "rot", "locken", (BLAU, BLAU_D), ((-76, -8, -40, 20), (82, -44, 78, -114)), "lacht", -.8)
    o += fenster(466, 112, 146, 124, rect(460, 100, 170, 150, "#3E7F9B") + poly(((460, 100), (540, 100), (470, 250), (460, 250)), "#5FA0BA") + k1)
    o += fenster(830, 112, 146, 124, rect(822, 100, 170, 150, "#3E7F9B") + poly(((912, 100), (972, 100), (892, 250), (832, 250)), "#5FA0BA") + k2)
    # Tür mit Licht
    o += rect(640, 176, 132, 296, CREME, 10) + rect(654, 190, 104, 282, "#FFE6A0") + schein(706, 330, 150, "#FFF6D0", .9) + poly(((758, 190), (800, 172), (800, 492), (758, 472)), TUERKIS) + poly(((766, 206), (792, 194), (792, 300), (766, 300)), "#BFE6EE") + kreis(772, 344, 5, GELB)
    o += rect(664, 92, 86, 66, CREME, 33) + kreis(707, 125, 27, "#fff") + linie("M707 125V107M707 125L694 118", NACHT, 5) + kreis(707, 125, 4, ROT)
    o += rect(616, 470, 196, 18, "#DDD3C5", 4) + rect(592, 486, 246, 20, "#C9BEAF", 4)
    # Wimpelkette
    o += linie("M372 262Q500 306 640 256", NACHT, 3.5) + "".join(poly(((x, y), (x+28, y+w), (x+12, y+34)), f) for x, y, w, f in ((394, 270, 7, GELB), (440, 281, 4, BLAU), (488, 286, 1, CREME), (536, 283, -4, TUERKIS), (584, 274, -7, GELB)))
    # Vorplatz
    o += rect(-100, 500, 1200, 60, "#E8D3AE") + rect(-100, 500, 1200, 7, "#D3B988") + busch(884, 508, .95) + blume(806, 520, 64, .7, "#fff", GELB) + blume(948, 522, 70, .7, ROT_H, GELB)
    # neue Lehrkraft mit Umzugskarton
    x, y, s = 306, 392, 1.48
    o += schatten(x+10, 536, 170, 14, "#3A1C10", .25)
    o += mensch(x, y, s, 1, "braun", "bob", (TUERKIS, TUERKIS_D), ((-96, -14, -72, 34), (96, -14, 72, 34)), "lacht", .55, hose=(NACHT, NACHT_D), brille="#3A2A26", kind=False, neig=4)
    # Karton mit Inhalt
    kx, ky = 306, 392
    o += g(kreis(0, 0, 42, BLAU) + in_form(kreis(0, 0, 42, "#000"), pfad("M-40 -20C-20 -34 -6 -20 -14 -4C-22 10 -34 4 -40 14Z", GRUEN_H) + pfad("M6 -36C24 -38 34 -20 22 -8C16 6 28 14 14 26C2 18 4 -8 6 -36Z", GRUEN) + rect(18, -60, 60, 120, NACHT, 0, 'opacity=".18"')) + '<path d="M-20 -46A50 50 0 0 1 30 40" fill="none" stroke="#E29A1E" stroke-width="6" stroke-linecap="round"/>', kx+66, ky-34)
    o += "".join(blatt(kx-74, ky-8, l, b, w) for l, b, w in ((78, 17, -140), (92, 19, -108), (90, 19, -76), (70, 16, -44))) 
    o += g(rect(-15, -98, 30, 110, GELB, 4) + "".join(rect(4, -90+i*16, 11 if i % 2 else 7, 3.5, "#A66A08") for i in range(6)), kx-8, ky, 1, -7)
    ka = rect(kx-126, ky-2, 252, 130, "#D9A066", 6) + rect(kx+56, ky-2, 70, 130, "#C0854B", 6) + rect(kx-126, ky-2, 252, 13, "#A66B36", 4)
    o += ka + rect(kx-22, ky+10, 44, 118, "#EBC08E") + herz(kx-74, ky+68, .8, ROT, ROT_D)
    for sx, h in ((-1, HAUT[1][0]), (1, HAUT[1][1])):
        o += "".join(rect(kx+sx*120-17, ky+36+i*15, 34, 14, h, 7) for i in range(4))
    # Igel begrüßt
    ig = "".join(poly(((cos(a)*20-5, -sin(a)*18-3), (cos(a)*38, -sin(a)*35), (cos(a+.24)*20+5, -sin(a+.24)*18-3)), BRAUN_D) for a in [i*.27+.1 for i in range(11)]) + pfad("M-28 6C-30 -26 30 -26 30 6Z", BRAUN) + pfad("M-20 6C-24 -12 -34 -8 -50 2C-50 8 -40 8 -20 8Z", HAUT[1][0]) + kreis(-49, 1, 4, NACHT) + kreis(-32, -4, 3, NACHT) + ell(-14, 8, 7, 4, BRAUN_D) + ell(16, 8, 7, 4, BRAUN_D)
    return o + schatten(556, 528, 40, 6, "#3A1C10", .25) + g(ig, 556, 518, 1.05)

# ------------------------------------------------------------------ 3 Unterrichtsbesuch
@bild("besuch", (345, -40, 590, 590))
def besuch():
    d, v = verlauf([(0, "#D3F0DC", 1), (1, "#A9DDBE", 1)]); o = d + rect(-100, -100, 1200, 700, v) + rect(-100, 372, 1200, 200, "#D39A62") + rect(-100, 364, 1200, 14, "#F3DDB4") + "".join(linie(f"M{x} 380L{r_(420+(x-420)*1.8)} 560", "#BF854E", 4) for x in range(-60, 1000, 104))
    # Tafel
    o += rect(104, 34, 452, 268, "#1B2440", 14, 'opacity=".16" transform="translate(10 12)"') + rect(104, 34, 452, 268, HOLZ_D, 14) + rect(120, 50, 420, 236, "#24745A", 5) + poly(((120, 50), (330, 50), (190, 286), (120, 286)), "#2F866A") + rect(104, 292, 452, 15, HOLZ_H, 5) + rect(180, 284, 40, 10, CREME, 3) + rect(232, 286, 28, 8, GELB, 3)
    # Tafelbild: Baum mit Wurzeln, als Kreidezeichnung
    kr = "#F3FBF4"
    o += linie("M206 214V146M206 178L184 158M206 168L230 146", kr, 6) + linie("M170 152C146 146 150 112 176 114C180 88 230 86 236 112C264 112 266 148 242 152C230 164 184 166 170 152Z", "#BFF0C8", 6) + linie("M206 214L182 238M206 214L230 238M206 214V246", kr, 5) + linie("M150 214H262", GELB_H, 4, 'stroke-dasharray="2 10"')
    o += linie("M300 128H352M300 180H336M294 232H352", kr, 6) + "".join(kreis(x, y, 5, GELB) for x, y in ((284, 128), (284, 180), (278, 232)))
    # Lehrkraft zeigt an die Tafel
    o += schatten(452, 476, 74, 11, "#3A1C10", .28)
    o += mensch(448, 296, 1.04, 4, "schwarz", "locken", (ROT, ROT_D), ((-104, -58, -128, -118), (94, -20, 66, 26)), "offen", .3, hose=(NACHT, NACHT_D), kind=False, neig=-3)
    o += rect(502, 296, 50, 66, NACHT, 6) + rect(507, 301, 40, 56, "#BFE0FF", 3) + ell(516, 326, 11, 9, HAUT[4][1])
    # Kinder von hinten, eines dreht sich neugierig um
    o += g(rect(-10, 390, 620, 26, HOLZ_H, 8) + rect(-10, 408, 620, 12, HOLZ, 4), 0, 20)
    o += hinterkopf(82, 420, .8, "blond", "zoepfe" if 0 else "bob", (BLAU, BLAU_D), 0) + hinterkopf(402, 432, .8, "schwarz", "dutt", (GELB, GELB_D), 3)
    o += mensch(242, 532, .98, 2, "braun", "kurz", (TUERKIS, TUERKIS_D), None, "lacht", 1, neig=7)
    # Klemmbrett im Vordergrund
    k = rect(-160, -196, 320, 440, "#1B2440", 20, 'opacity=".25" transform="translate(-14 14)"') + rect(-160, -196, 320, 440, "#8A5030", 20) + in_form(rect(-160, -196, 320, 440, "#000", 20), rect(96, -196, 64, 440, "#744024")) + rect(-138, -160, 276, 404, "#FFFDF6", 6) + rect(86, -160, 52, 404, "#F4EAD8", 6)
    k += rect(-58, -218, 116, 50, METALL_D, 10) + rect(-58, -218, 116, 22, METALL, 10) + kreis(0, -218, 20, METALL_D) + kreis(0, -218, 9, "#8A5030")
    k += rect(-112, -136, 150, 15, T_, 7) + stern(98, -126, 22, GELB)
    for i, (b, an) in enumerate(((104, 1), (76, 1), (96, 1), (40, 0))):
        y = -84+i*56; k += rect(-112, y-17, 36, 36, "#DDF3E6" if an else "#E7EAF1", 9) + (linie(f"M-103 {y+1}L-96 {y+9}L-83 {y-8}", GRUEN, 7) if an else "") + linie(f"M-58 {y-6}H{b}", "#8D98B3", 9) + linie(f"M-58 {y+12}H{b-46}", "#C6CDDC", 7)
    o += g(k, 740, 282, 1.02, 7)
    o += stift(718, 432, 190, -33, NACHT, NACHT_D) + hand(748, 432, .74, 0, 20, (LILA, LILA_D))
    return o

# ------------------------------------------------------------------ 4 Entwurf
@bild("entwurf", (190, -20, 570, 570))
def entwurf():
    o = rect(-100, -100, 1200, 700, "#E9A05A") + "".join(rect(-100, y, 1200, 4, "#D58A44") for y in (60, 176, 292, 408, 520)) + "".join(linie(f"M{x} {y}h{l}", "#DB9250", 4) for x, y, l in ((40, 110, 90), (780, 90, 120), (30, 350, 70), (850, 340, 90), (60, 470, 120), (800, 470, 70)))
    o += schein(250, 60, 560, "#FFF3C4", .75)
    # Bauplan einer Stunde: Klassenraum als Blaupause
    W_ = "#EAF4FF"; b = rect(-318, -196, 636, 412, "#5A2E10", 4, 'opacity=".28" transform="translate(12 14)"') + rect(-318, -196, 636, 412, "#2C62B8", 4) + poly(((-318, -196), (60, -196), (-200, 216), (-318, 216)), "#376FC8")
    b += "".join(rect(x, -196, 1.6, 412, "#6C9BE4", 0, 'opacity=".5"') for x in range(-290, 318, 34)) + "".join(rect(-318, y, 636, 1.6, "#6C9BE4", 0, 'opacity=".5"') for y in range(-170, 216, 34))
    def kasten(x, y, w, h, r=5, d=5): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="none" stroke="{W_}" stroke-width="{d}"/>'
    b += kasten(-288, -166, 576, 352, 4, 3)
    # Tafel von vorn
    b += kasten(-170, -140, 250, 130, 6, 6) + linie("M-94 -140V-10M4 -140V-10", W_, 4) + wort("1", -132, -52, 62, W_) + linie("M-72 -84H-18M-72 -62H-34", W_, 5) + kreis(42, -74, 20, "none", f'stroke="{GELB}" stroke-width="6"') + "".join(linie(f"M{r_(42+28*cos(a))} {r_(-74+28*sin(a))}L{r_(42+36*cos(a))} {r_(-74+36*sin(a))}", GELB, 5) for a in [i*pi/4 for i in range(8)])
    # Maßlinie
    b += linie("M-170 14H80M-170 6V22M80 6V22", W_, 3.5) + linie("M-158 8L-170 14L-158 20M68 8L80 14L68 20", W_, 3.5)
    # Lehrkraft als Strichfigur, Tische im Kreis
    b += kreis(142, -108, 20, "none", f'stroke="{W_}" stroke-width="5"') + linie("M142 -88V-34M142 -34L124 4M142 -34L160 4M142 -72L104 -92M142 -72L172 -50", W_, 5)
    for x in (-230, -120, -10):
        b += kasten(x, 74, 78, 38, 5, 5) + kreis(x+20, 136, 13, "none", f'stroke="{W_}" stroke-width="5"') + kreis(x+58, 136, 13, "none", f'stroke="{W_}" stroke-width="5"')
    b += linie("M142 26C142 90 118 96 92 94", GELB, 5, 'stroke-dasharray="3 12"')
    b += pfad("M250 -196H318V-128C296 -134 256 -160 250 -196Z", "#D9E8FF") + pfad("M250 -196C268 -170 290 -150 318 -128L318 -122C286 -132 254 -160 250 -196Z", "#1B2440", 'opacity=".2"')
    o += g(b, 456, 264, 1.06, -4)
    # aufgerollte untere Kante
    # Geodreieck links unten
    o += g(poly(((-150, 10), (150, 10), (0, 160)), "#5A2E10", 'opacity=".2" transform="translate(8 10)"') + f'<path d="M-150 0H150L0 150ZM-62 34H62L0 96Z" fill="#9FE0DC" fill-opacity=".82" fill-rule="evenodd"/>' + "".join(rect(-126+i*14, 0, 3, 18 if i % 5 == 4 else 10, T_T) for i in range(19)) + poly(((-150, 0), (150, 0), (146, 4), (-146, 4)), "#fff", 'opacity=".6"'), 128, 398, .98, -28)
    # Tasse, Radiergummi
    o += ell(866, 98, 74, 70, "#5A2E10", 0, 'opacity=".22"') + kreis(858, 86, 70, CREME) + kreis(858, 86, 50, SAND) + kreis(858, 86, 44, ROT) + kreis(858, 86, 35, "#7A4326") + ell(846, 74, 11, 6, "#B5764B", -35) + linie("M902 122L926 146", ROT_D, 17)
    o += g(rect(-34, -20, 68, 40, "#5A2E10", 8, 'opacity=".25" transform="translate(5 7)"') + rect(-34, -20, 68, 40, BLAU, 8) + rect(-34, -20, 28, 40, CREME, 8), 826, 236, 1, 24) + "".join(ell(x, y, 6, 3, ROT_H, w) for x, y, w in ((780, 260, 20), (792, 282, -30), (770, 284, 60)))
    # Hand zeichnet die gelbe Linie
    o += stift(566, 372, 230, 24 - 60, GELB, GELB_D)
    o += hand(606, 372, .8, 3, 18, (GRUEN, GRUEN_D))
    # Marienkäfer läuft den Plan ab
    o += g(ell(0, 0, 15, 12, ROT) + pfad("M0 -12C16 -12 16 12 0 12Z", ROT_D) + kreis(-14, 0, 7, NACHT) + linie("M-9 0H14", NACHT, 2.5) + "".join(kreis(a, c, 2.6, NACHT) for a, c in ((-3, -6), (5, -6), (-3, 6), (5, 6))), 262, 160, 1.05, 40)
    return o

# ------------------------------------------------------------------ 5 Lehrprobe
@bild("lehrprobe", (195, -20, 570, 560))
def lehrprobe():
    d, v = verlauf([(0, "#3B1240", 1), (1, "#6E2148", 1)]); o = d + rect(-100, -100, 1200, 700, v)
    o += "".join(rect(x, -100, 26, 500, "#571A46", 0, 'opacity=".55"') for x in range(190, 780, 58))
    o += rect(-100, 366, 1200, 200, "#A65A33") + rect(-100, 366, 1200, 10, "#E09A5A") + "".join(linie(f"M{x} 378L{r_(480+(x-480)*1.7)} 560", "#8C4727", 4) for x in range(60, 920, 88))
    # Scheinwerferkegel
    d, v = verlauf([(0, "#FFF6C8", .75), (1, "#FFE9A0", .22)]); o += d + poly(((452, -20), (508, -20), (742, 410), (218, 410)), v) + ell(480, 412, 264, 40, "#FFE9A8", 0, 'opacity=".55"')
    # Tafel auf Ständer
    o += linie("M330 300L306 416M560 300L584 416", HOLZ_D, 13) + schatten(446, 418, 160, 12, "#2A0D18", .3)
    o += rect(276, 96, 330, 222, HOLZ, 12) + rect(276, 306, 330, 12, HOLZ_D, 5) + rect(290, 110, 302, 194, "#1F6A55", 5) + poly(((290, 110), (436, 110), (340, 304), (290, 304)), "#2C8068") + rect(276, 312, 330, 12, HOLZ_H, 5)
    # Kreide: Sonne, Wolke, Regen – Wasserkreislauf
    kr = "#F3FBF4"
    o += kreis(338, 154, 17, GELB_H) + "".join(linie(f"M{r_(338+25*cos(a))} {r_(154+25*sin(a))}L{r_(338+33*cos(a))} {r_(154+33*sin(a))}", GELB_H, 4.5) for a in [i*pi/4 for i in range(8)])
    o += linie("M400 172C384 172 384 150 402 150C406 132 434 134 436 150C452 150 452 172 436 172Z", kr, 5) + linie("M406 188L400 202M422 188L416 202M438 188L432 202", "#A9D8FF", 5) + linie("M308 268Q326 254 344 268T380 268T416 268T452 268", "#A9D8FF", 6) + linie("M352 246C344 226 346 214 356 200M349 208L357 199L364 210", kr, 4.5)
    # Lehrkraft
    o += schatten(544, 474, 78, 12, "#2A0D18", .4)
    o += mensch(540, 312, .98, 2, "schwarz", "kurz", (GELB, GELB_D), ((-98, -52, -124, -104), (94, -14, 58, 20)), "lacht", -.1, hose=(NACHT, NACHT_D), brille="#2A2230", kind=False)
    # Maus schaut hinter dem Vorhang hervor
    o += g(kreis(-17, -20, 12, "#B9B4AF") + kreis(16, -20, 12, "#C9C5C0") + kreis(-17, -20, 6, ROT_H) + kreis(16, -20, 6, ROT_H) + ell(0, 0, 23, 20, "#D9D6D2") + kreis(-7, -4, 3.2, NACHT) + kreis(8, -4, 3.2, NACHT) + kreis(2, 6, 3.6, ROT_H), 118, 372, 1.05, 16)
    # Vorhänge
    for sp in (1, -1):
        vh = pfad("M-40 -60H232C236 90 210 200 120 276C96 300 92 330 104 400C110 450 108 500 112 580H-40Z", "#000")
        q = vh.replace("#000", "#D43D35") + in_form(vh, "".join(pfad(f"M{a} -60C{a+4} 120 {a*.62-4} 240 {a*.5} 320C{a*.46} 420 {a*.5} 500 {a*.5} 600H{a*.5+16}C{a*.5+14} 500 {a*.46+16} 420 {a*.5+16} 320C{a*.62+18} 240 {a+30} 120 {a+30} -60Z", "#A92A2C") for a in (10, 66, 122, 176))) + pfad("M-40 300C20 316 70 312 108 292L112 316C70 336 20 340 -40 324Z", GELB) + pfad("M-40 312C20 328 70 324 110 306L112 316C70 336 20 340 -40 324Z", GELB_D)
        o += g(q, 0 if sp == 1 else 960, 0, sp)
    o += pfad("M-20 -40H980V46Q940 96 880 56Q820 104 760 56Q700 104 640 56Q580 104 520 56Q440 104 400 56Q340 104 280 56Q220 104 160 56Q100 104 60 56Q20 90 -20 46Z", "#B8302F") + pfad("M-20 -40H980V22Q940 72 880 32Q820 80 760 32Q700 80 640 32Q580 80 520 32Q440 80 400 32Q340 80 280 32Q220 80 160 32Q100 80 60 32Q20 66 -20 22Z", "#DE4A3E")
    # Publikum: drei Fachleute von hinten
    o += hinterkopf(262, 462, .84, "grau", "bob", ("#33477F", "#26376A"), 0) + hinterkopf(450, 474, .84, "braun", "glatze", ("#2A6F70", "#1D5558"), 1) + hinterkopf(694, 462, .84, "schwarz", "dutt", ("#5B3F88", "#46306D"), 3)
    return o

# ------------------------------------------------------------------ 6 Praktische Prüfung
def rosette(x, y, s, zahl):
    o = poly(((-46, 60), (-84, 236), (-44, 212), (-22, 246), (6, 70)), "#2C62B8") + poly(((46, 60), (84, 236), (44, 212), (22, 246), (-6, 70)), "#23509A") + poly(((-34, 80), (-58, 222), (-44, 212), (-22, 80)), "#5C8BE4")
    z = [((118 if i % 2 else 102)*cos(i*pi/18), (118 if i % 2 else 102)*sin(i*pi/18)) for i in range(36)]
    o += poly(z, GELB_D) + in_form(poly(z, "#000"), poly(((-130, -130), (90, -130), (-50, 130), (-130, 130)), GELB)) + "".join(linie(f"M{r_(82*cos(a))} {r_(82*sin(a))}L{r_(100*cos(a))} {r_(100*sin(a))}", "#C9800F", 4) for a in [i*pi/18 for i in range(0, 36, 2)])
    o += kreis(0, 0, 82, "#FFFDF6") + in_form(kreis(0, 0, 82, "#000"), pfad("M20 -90C60 -40 50 50 0 90H100V-90Z", "#F4E8D2")) + f'<circle r="68" fill="none" stroke="{GELB}" stroke-width="5"/>'
    return g(o + wort(zahl, -2, 40, 112, ROT), x, y, s)
@bild("pruefung", (125, -78, 710, 710))
def pruefung():
    d, v = verlauf([(0, "#157F82", 1), (1, "#0E5E66", 1)]); o = d + rect(-100, -100, 1200, 700, v)
    o += "".join(poly(((480, 250), (480+900*cos(a), 250+900*sin(a)), (480+900*cos(a+.13), 250+900*sin(a+.13))), "#4FB3AC", 'opacity=".32"') for a in [i*pi/12 for i in range(24)]) + schein(480, 240, 400, "#FFF0B0", .7)
    o += rect(-100, 440, 1200, 260, "#D59A5C") + rect(-100, 440, 1200, 12, "#F1C88F") + "".join(linie(f"M{x} {y}h{l}", "#C2854A", 4) for x, y, l in ((60, 488, 130), (420, 520, 160), (760, 494, 120)))
    # zwei gehaltene Stunden
    def karte(f, fd, zeichen):
        k = rect(-118, -158, 236, 316, "#0B3338", 18, 'opacity=".25" transform="translate(10 12)"') + rect(-118, -158, 236, 316, "#FFFDF6", 18) + in_form(rect(-118, -158, 236, 316, "#000", 18), rect(74, -158, 44, 316, "#F4E8D2")) + rect(-100, -140, 200, 132, f, 12) + in_form(rect(-100, -140, 200, 132, "#000", 12), poly(((40, -140), (110, -140), (110, 0), (-20, 0)), fd)) + zeichen
        return k + "".join(linie(f"M-92 {y}H{b}", "#C9BEA8", 9) for y, b in ((24, 60), (50, 30))) 
    hk = lambda: kreis(0, 0, 44, GRUEN_D) + kreis(0, -4, 44, GRUEN) + linie("M-20 -4L-6 12L22 -18", "#FFFDF6", 13)
    bu = g(buch(0, 0, .42, NACHT, NACHT_D), 0, -44)
    re = wort("3 + 4", 0, -54, 60, "#FFFDF6")
    for x, w, f, fd, z in ((238, -9, ROT, ROT_D, bu), (722, 9, BLAU, BLAU_D, re)):
        o += g(karte(f, fd, z) + g(hk(), 52 if x > 480 else -52, 104), x, 262, 1.08, w)
    o += schatten(480, 470, 190, 16, "#3A1C10", .3)
    o += rosette(480, 208, 1.34, "1")
    # Blumen und Apfel am Tisch
    ap = "M0 -32C16 -48 46 -40 46 -8C46 24 28 42 14 40C6 38 -6 38 -14 40C-28 42 -46 24 -46 -8C-46 -40 -16 -48 0 -32Z"
    o += schatten(92, 512, 56, 9, "#3A1C10", .3) + g(pfad(ap, ROT) + in_form(pfad(ap, "#000"), pfad("M14 -60C34 -20 30 20 8 50H60V-60Z", ROT_D)) + ell(-22, -14, 9, 14, ROT_H, 25) + linie("M0 -32Q2 -46 10 -54", BRAUN_D, 6) + blatt(4, -44, 34, 10, -12), 88, 468, 1.05)
    o += schatten(884, 510, 60, 9, "#3A1C10", .3)
    st = ((-34, -96, ROT, GELB), (4, -122, "#FFFFFF", GELB), (42, -92, LILA_H, GELB), (-6, -74, GELB, ORANGE_D))
    o += g("".join(linie(f"M0 -20Q{a*.4} {b*.6} {a} {b}", GRUEN_D, 6) for a, b, *_ in st) + blatt(0, -40, 58, 14, -30) + blatt(0, -40, 58, 14, -150) + "".join(g("".join(ell(17*cos(i*pi/3), 17*sin(i*pi/3), 14, 10, f, 60*i) for i in range(6)) + kreis(0, 0, 10, m), a, b) for a, b, f, m in st) + pfad("M-34 -50H34L26 22C25 28 22 30 16 30H-16C-22 30 -25 28 -26 22Z", "#CDEBEA") + pfad("M12 -50H34L26 22C25 28 22 30 16 30H4Z", "#8FCBCB") + rect(-38, -56, 76, 13, "#FFFDF6", 6), 884, 478, 1.05)
    z = random.Random(5); F = (GELB, ROT_H, "#FFFDF6", BLAU_H, GRUEN_H)
    for i in range(30):
        x, y = z.randint(10, 950), z.randint(6, 120 if i % 3 else 400)
        if 330 < x < 640 and y > 60 or 100 < x < 860 and y > 110: continue
        o += g(rect(-9, -4, 18, 8, F[i % 5], 2), x, y, 1, z.randint(0, 180))
    # Ameise trägt Konfetti
    o += g(ell(-13, 0, 10, 7, NACHT) + kreis(0, -1, 5.5, NACHT) + kreis(11, -4, 7, NACHT) + linie("M-6 4L-12 13M0 4V13M6 3L12 13M14 -9L20 -17", NACHT, 2.6) + rect(-12, -20, 24, 9, GELB, 2), 560, 510, 1.1)
    return o

# ------------------------------------------------------------------ 7 Mündliche Prüfung
@bild("muendlich", (150, -80, 660, 660))
def muendlich():
    d, v = verlauf([(0, "#5B4AA0", 1), (.55, "#E0708A", 1), (1, "#FFB27A", 1)]); o = d + rect(-100, -100, 1200, 700, v)
    # Raum: großes Fenster im Abendlicht
    o += rect(-100, -100, 1200, 700, "#F7C99B", 0, 'opacity=".25"')
    o += rect(-100, 420, 1200, 160, "#8C4A4F")
    # Bücherregal links und rechts angeschnitten
    for x0, saat in ((-40, 3), (790, 8)):
        o += rect(x0, 60, 210, 380, "#7A3B4A", 6) + rect(x0+12, 72, 186, 356, "#54253B")
        z = random.Random(saat)
        for y in (182, 300, 418):
            x = x0+18
            while x < x0+176:
                w, h = z.randint(16, 28), z.randint(62, 92); f = z.choice([(ROT, ROT_D), (GELB, GELB_D), (TUERKIS, TUERKIS_D), (BLAU, BLAU_D), (CREME, SAND), (LILA_H, LILA)]); w = min(w, x0+192-x)
                o += rect(x, y-h, w, h, f[0], 3) + rect(x+w*.68, y-h, w*.32, h, f[1], 3) + rect(x, y-h+14, w, 6, f[1]); x += w+2
            o += rect(x0+4, y, 202, 11, "#8E4A58", 3)
    # große Sprechblase mit allem, worüber gesprochen wird
    bl = rect(196, 18, 568, 186, "#000", 84) + poly(((440, 196), (526, 196), (474, 246)), "#000")
    o += g(bl.replace("#000", "#3A1836"), 8, 12, 1, 0, 'opacity=".22"') + bl.replace("#000", "#FFFDF6") + in_form(bl, rect(690, 0, 100, 230, "#F6EBDA"))
    # § Buch, Glühbirne, Kinder, Zahnrad-Herz
    o += g(rect(-46, -58, 92, 116, NACHT, 8) + rect(-46, -58, 16, 116, NACHT_D, 6) + rect(-34, 44, 76, 10, CREME, 3), 288, 112, 1, -7) + g(wort("§", 6, 24, 78, GELB), 288, 108, 1, -7)
    o += schein(412, 96, 74, "#FFE27A", .9) + pfad("M412 54C440 54 454 74 452 94C450 112 434 118 432 134H392C390 118 374 112 372 94C370 74 384 54 412 54Z", GELB) + pfad("M412 54C440 54 454 74 452 94C450 112 434 118 432 134H416C430 104 432 78 412 54Z", GELB_D) + linie("M402 132V104L412 112L422 104V132", "#fff", 4) + rect(395, 138, 34, 8, "#8D98B3", 4) + rect(399, 149, 26, 8, "#6C7894", 4)
    kid = mensch(0, 0, .56, 3, "schwarz", "zoepfe", (GRUEN, GRUEN_D)); kid2 = mensch(0, 0, .56, 0, "blond", "kurz", (ROT, ROT_D))
    o += '<clipPath id="kk"><rect x="470" y="30" width="170" height="136" rx="0"/></clipPath><g clip-path="url(#kk)">' + g(kid2, 584, 152) + g(kid, 520, 156) + '</g>' + linie("M474 168H632", "#E3D5BC", 7)
    o += g(rect(-7, 4, 14, 52, HOLZ, 4) + poly(((-46, -46), (30, -46), (52, -26), (30, -6), (-46, -6)), GRUEN) + poly(((-34, 2), (42, 2), (42, 34), (-34, 34), (-54, 18)), ORANGE), 696, 108, .94)
    # Prüfling am Tisch
    o += mensch(480, 432, 1.0, 1, "rot", "lang", ("#2A6F9E", "#1E5680"), ((-108, -34, -118, -66), (100, -6, 60, 14)), "lacht", 0, kind=False, neig=4)
    o += palme(480-118, 432-58, 1.05, 1, -18)
    # Tisch
    o += rect(-100, 440, 1200, 220, "#C67A45") + rect(-100, 440, 1200, 13, "#EDB078")
    # Wasserglas, Karteikarten
    o += g(poly(((-24, -74), (24, -74), (18, 0), (-18, 0)), "#D9F1FA", 'opacity=".85"') + poly(((-21, -46), (21, -46), (18, 0), (-18, 0)), "#8FD0EC") + poly(((6, -46), (21, -46), (18, 0), (4, 0)), "#5FB3D9"), 668, 462)
    o += g(rect(-60, -8, 120, 16, "#3A1836", 3, 'opacity=".25"') + poly(((-54, -22), (46, -22), (62, 4), (-66, 4)), "#FFFDF6") + poly(((-42, -28), (58, -26), (74, 0), (-54, -2)), "#FBE7B9") + linie("M-26 -20H40M-32 -11H26", "#D3B56A", 4), 356, 474)
    # Prüfende von hinten
    o += hinterkopf(196, 474, .92, "schwarz", "bob", (LILA, LILA_D), 2) + hinterkopf(768, 478, .92, "grau", "kurz", ("#24745A", "#1A5A45"), 0)
    return o

# ------------------------------------------------------------------ 8 Unterlagen
@bild("unterlagen", (165, -30, 590, 580))
def unterlagen():
    d, v = verlauf([(0, "#1D3F6E", 1), (1, "#16305A", 1)]); o = d + rect(-100, -100, 1200, 700, v) + schein(430, 160, 480, "#7CC4C2", .55)
    # Archivwand: viele kleine Schubladen
    for r in range(4):
        for c in range(9):
            x, y = -36+c*116, 14+r*110
            o += rect(x, y, 106, 100, "#2A5588", 9) + rect(x, y+88, 106, 12, "#1E4371", 6) + rect(x+30, y+22, 46, 22, "#8FB6D6", 4) + rect(x+39, y+58, 28, 9, "#143058", 4)
    o += rect(-100, 456, 1200, 120, "#8A5030") + rect(-100, 456, 1200, 11, "#C28449")
    # großer Schrank
    o += schatten(456, 520, 270, 18, "#0B1730", .4)
    o += rect(232, 212, 440, 312, T_, 16) + in_form(rect(232, 212, 440, 312, "#000", 16), rect(560, 212, 112, 312, TUERKIS_D)) + rect(232, 212, 440, 16, "#5BB3AF", 8)
    # Mappen in der offenen Schublade
    M = ((ROT, ROT_D, -150, 250, 0), (GELB, GELB_D, -96, 214, 1), (GRUEN, GRUEN_D, -30, 236, 2), (LILA_H, LILA, 40, 196, 3), (ORANGE, ORANGE_D, 104, 226, 4))
    Z = {0: lambda: wort("A", 0, 16, 46, CREME), 1: lambda: herz(0, 0, .6, CREME), 2: lambda: wort("§", 0, 15, 46, CREME), 3: lambda: stern(0, 0, 22, CREME), 4: lambda: wort("1", 0, 16, 46, CREME)}
    for i, (f, fd, dx, h, k) in enumerate(M):
        w = (-9, -4, 1, 5, 10)[i]
        p = rect(-74, -h, 148, h+40, "#0B1730", 10, 'opacity=".22" transform="translate(7 4)"') + rect(-60, -h-18, 122, 60, "#FFFDF6", 4) + linie(f"M-44 {-h-4}H40", "#C6CDDC", 5) + rect(-74+(i % 3)*40, -h-24+22, 66, 50, f, 10) + rect(-74, -h+20, 148, h+20, f, 10) + rect(34, -h+20, 40, h+20, fd, 10) + g(Z[k](), -30, -h+64)
        o += g(p, 470+dx, 330, 1, w)
    # Schubladenfront
    o += rect(204, 300, 496, 124, "#0B1730", 14, 'opacity=".3" transform="translate(0 12)"') + rect(204, 300, 496, 124, "#3FA3A0", 14) + in_form(rect(204, 300, 496, 124, "#000", 14), rect(574, 300, 126, 124, T_)) + rect(204, 300, 496, 13, T_M, 7)
    o += rect(372, 328, 160, 38, CREME, 7) + linie("M392 347H512", "#8D98B3", 8) + rect(400, 382, 104, 16, "#0F4A50", 8) + rect(400, 380, 104, 9, METALL_D, 5)
    o += rect(256, 444, 392, 64, "#23797A", 10) + rect(412, 468, 80, 13, METALL_D, 6)
    # Lupe
    lx, ly = 716, 212
    gl = kreis(lx, ly, 88, "#000")
    o += linie(f"M{lx+72} {ly+72}L{lx+170} {ly+178}", "#0B1730", 38, 'opacity=".25" transform="translate(6 10)"') + kreis(lx, ly, 88, "#DDF4F6")
    bl = rect(-70, -96, 150, 220, "#FFFDF6", 6) + rect(-52, -70, 70, 14, T_, 6) + "".join(linie(f"M-48 {y}H{b}", "#A9B3C9", 9) for y, b in ((-30, 58), (-2, 40), (54, 60), (80, 30))) + rect(-54, 14, 104, 24, "#FFE27A", 5) + linie("M-46 26H40", "#8A6A1A", 9)
    o += in_form(gl, g(bl, lx, ly, 1, -8) + pfad(f"M{lx-80} {ly-20}A84 84 0 0 1 {lx} {ly-84}L{lx-20} {ly-60}A60 60 0 0 0 {lx-60} {ly-16}Z", "#fff", 'opacity=".5"'))
    o += f'<circle cx="{lx}" cy="{ly}" r="90" fill="none" stroke="{GELB_D}" stroke-width="19"/><path d="M{lx-90} {ly}A90 90 0 0 1 {lx+30} {ly-85}" fill="none" stroke="{GELB}" stroke-width="19"/>'
    o += linie(f"M{lx+78} {ly+80}L{lx+168} {ly+176}", ROT_D, 34) + linie(f"M{lx+72} {ly+80}L{lx+160} {ly+174}", ROT, 18)
    o += hand(lx+128, ly+176, .74, 2, 34, (GELB, GELB_D))
    # Eule als Archivarin auf dem Schrank
    e = ell(0, 0, 38, 46, "#A5744A") + in_form(ell(0, 0, 38, 46, "#000"), rect(14, -60, 40, 120, "#875A36") + ell(-4, 18, 24, 28, "#EBC99A")) + "".join(linie(f"M{a} {b}q6 7 12 0", "#C2935F", 3.5) for a, b in ((-20, 10), (-4, 10), (-12, 22), (4, 22))) + poly(((-34, -26), (-30, -58), (-10, -40)), "#A5744A") + poly(((34, -26), (30, -58), (10, -40)), "#875A36")
    e += "".join(kreis(s*16, -20, 16, CREME) + kreis(s*16+2, -19, 7, NACHT) + kreis(s*16, -22, 2.4, "#fff") + f'<circle cx="{s*16}" cy="-20" r="17" fill="none" stroke="{GELB}" stroke-width="4"/>' for s in (-1, 1)) + poly(((-6, -12), (6, -12), (0, 0)), ORANGE) + linie("M-12 46V52M10 46V52", ORANGE, 6)
    return o + g(e, 236, 246, 1.05)
