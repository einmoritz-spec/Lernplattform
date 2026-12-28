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

# ---------- Helfer nur für Werken ----------
def poly(p, f, e=""): return pfad("M" + "L".join(f"{r_(x)} {r_(y)}" for x, y in p) + "Z", f, e)
def raster(form, f, ab=24, r=3.5, x=0, y=0):
    """Lochmuster über form"""
    i = neu_id(); return f'<pattern id="{i}" x="{x}" y="{y}" width="{ab}" height="{ab}" patternUnits="userSpaceOnUse">{kreis(ab/2, ab/2, r, f)}</pattern>' + form.replace("#000", f"url(#{i})")
def griff(haut=1, kleid=(BLAU, BLAU_D), arm=60, daumen=True):
    """Hand von links um einen Gegenstand, Fingerkuppen bei etwa (40, 0), Unterarm fällt um arm nach links ab. Rückgabe (hinten, vorn). Spiegeln mit g(…, s=-1)"""
    h, d = HAUT[haut]
    hinten = (linie("M-40 -26Q-14 -62 34 -72", d, 30) + linie("M-42 -30Q-16 -66 32 -76", h, 24)) if daumen else ""
    v = linie(f"M-60 6L-360 {arm}", h, 66) + linie(f"M-60 26L-360 {arm+20}", d, 26) + pfad("M-84 -26C-62 -52 -20 -52 -4 -36L6 46C-20 62 -62 50 -84 38Z", h)
    for i, (x, y) in enumerate(((44, -34), (54, -9), (50, 16), (36, 39))): v += linie(f"M-30 {-26+i*21}Q8 {y-6} {x} {y+5}", d, 23) + linie(f"M-32 {-28+i*21}Q8 {y-10} {x} {y}", h, 22) + ell(x+3, y-2, 6, 5, "#FFE9DA", 0, 'opacity=".55"')
    v += pfad("M-84 38C-62 50 -30 60 -4 46C-30 46 -60 36 -84 20Z", d)
    f, fd = kleid; v += linie(f"M-190 {8+arm*.42}L-400 {arm+12}", f, 96) + linie(f"M-190 {36+arm*.42}L-400 {arm+42}", fd, 40) + linie(f"M-186 {-36+arm*.42}L-178 {54+arm*.42}", fd, 18)
    return hinten, v
def hammer(kopf=("#7D8A97", "#5D6975"), stiel=(HOLZ, HOLZ_D), l=190):
    """Schlosserhammer, Stiel senkrecht nach unten, Bahn links, Finne rechts, Kopfmitte (0, 0)"""
    return pfad(f"M-10 0H10L15 {l}Q0 {l+12} -15 {l}Z", stiel[0]) + pfad(f"M2 0H10L15 {l}Q8 {l+8} 2 {l+6}Z", stiel[1]) + pfad("M-58 -26H22L74 -8V6L22 24H-58Z", kopf[0]) + pfad("M-58 4H76L22 24H-58Z", kopf[1]) + rect(-66, -30, 20, 58, kopf[0], 5) + rect(-66, 4, 20, 24, kopf[1], 5) + linie("M-38 -18H14", "#B4BEC8", 5)
def schraube(x, y, r=11): return kreis(x+2, y+4, r, "#1B2440", 'opacity=".25"') + kreis(x, y, r, GELB_D) + kreis(x-1.5, y-1.5, r*.78, GELB) + linie(f"M{r_(x-r*.45)} {r_(y+r*.3)}L{r_(x+r*.45)} {r_(y-r*.3)}", "#A8690F", 3.5)
def leiste(x0, y0, x1, y1, f, d, br=26, ab=28):
    """Lochstreifen aus dem Baukasten von Punkt zu Punkt"""
    l = math.hypot(x1-x0, y1-y0); w = math.atan2(y1-y0, x1-x0)*180/pi; n = max(2, round(l/ab)); s = rect(-br/2, -br/2, l+br, br, f, br/2) + in_form(rect(-br/2, -br/2, l+br, br, "#000", br/2), rect(-br, br*.16, l+2*br, br, d))
    return g(rect(-br/2+4, -br/2+8, l+br, br, "#1B2440", br/2, 'opacity=".16"') + s + "".join(kreis(l*i/n, 0, br*.2, "#1B2440", 'opacity=".55"') for i in range(n+1)), x0, y0, 1, w)

@bild("werkraum-sicherheit", (160, 0, 540, 540))
def werkraum():
    o = rect(0, 0, B, H, F1) + pfad("M640 0H960V400H760Z", F2)
    # Lochwand: Jedes Werkzeug hat seinen Umriss, der Platz des Hammers ist leer
    pl = rect(76, 26, 600, 286, "#000", 16); o += rect(88, 40, 600, 286, F4, 16, 'opacity=".25"') + pl.replace("#000", TUERKIS) + raster(pl, TUERKIS_D, 25, 3.6, 76, 26) + rect(76, 26, 600, 9, "#4FAEAB", 5)
    um = "#8FD0CB"
    zange = lambda a, b, m: linie("M-8 40C-34 80 -34 130 -26 176", a, 22) + linie("M8 40C34 80 34 130 26 176", b, 22) + pfad("M-20 34C-26 0 -14 -26 -3 -36V34Z", m[0]) + pfad("M20 34C26 0 14 -26 3 -36V34Z", m[1]) + kreis(0, 36, 17, m[1]) + kreis(-2, 34, 8, m[0])
    dreher = lambda a, b, m: rect(-6, 60, 12, 112, m[0]) + rect(1, 60, 5, 112, m[1]) + pfad("M-9 168H9L6 186H-6Z", m[1]) + rect(-19, -36, 38, 100, a, 15) + rect(4, -34, 15, 96, b, 12) + rect(-10, -26, 6, 74, "#FFFFFF", 3, 'opacity=".3"')
    saege = lambda a, b, m: pfad("M-20 30L-44 210H34L20 30Z", m[0]) + pfad("M10 30L18 210H34L20 30Z", m[1]) + pfad("M-34 44C-44 -10 -30 -44 0 -44C32 -44 40 -10 30 44ZM-12 22H12C16 -6 12 -22 0 -22C-12 -22 -16 -6 -12 22Z", a, 'fill-rule="evenodd"') + pfad("M14 44H30C40 -10 32 -44 0 -44C16 -34 22 -10 14 44Z", b)
    winkel = lambda a, b, m: rect(-50, -36, 34, 210, a, 4) + rect(-28, -36, 12, 210, b) + rect(-16, -36, 124, 30, m[0]) + rect(-16, -18, 124, 12, m[1]) + "".join(rect(0+q*13, -36, 3, 9, NACHT) for q in range(8))
    M = (METALL, METALL_D)
    for x, fn, a, b in ((152, zange, ROT, ROT_D), (252, dreher, GELB, GELB_D), (538, saege, ORANGE, ORANGE_D)):
        o += g(fn(um, um, (um, um)), x+9, 96+8, 1.06 if fn != saege else 1.05) + g(fn(a, b, M), x, 96)
    o += g(hammer((um, um), (um, um), 180).replace("#B4BEC8", um), 374, 104, 1.02)
    for x in (152, 252, 374, 538): o += kreis(x, 58, 6, CREME)
    # Schürze am Haken
    o += rect(752, 40, 150, 16, HOLZ_D, 6) + rect(752, 40, 150, 7, HOLZ, 4) + "".join(linie(f"M{x} 56V72a9 9 0 0 0 16 0", F4, 6) for x in (818,)) + linie("M786 140C790 84 818 66 826 66S866 84 872 140", ROT_D, 9)
    sh = pfad("M782 132H876L886 206C914 220 926 230 930 250L936 420H722L728 250C732 230 744 220 772 206Z", ROT); o += g(sh.replace(ROT, F4), 12, 8, 1, 0, 'opacity=".25"') + sh + in_form(sh, pfad("M860 100C850 220 890 300 880 440H960V100Z", ROT_D)) + g(stift(0, 0, 130, 0), 806, 214, .8, 82) + pfad("M776 280H880V338C880 356 866 366 850 366H806C790 366 776 356 776 338Z", ROT_H) + rect(776, 280, 104, 12, "#FBB8A4")
    # Werkbank mit Schraubstock
    o += rect(0, 392, B, 148, HOLZ) + rect(0, 392, B, 12, HOLZ_H) + rect(0, 506, B, 34, HOLZ_D) + rect(0, 506, B, 8, BRAUN_D, 0, 'opacity=".35"') + linie("M0 424C200 414 420 440 960 422M0 456C300 470 600 448 960 460M0 488C240 480 500 496 960 484", "#B07338", 4)
    o += schatten(92, 414, 100, 12, F4, .35) + rect(70, 368, 116, 16, METALL_D, 4) + rect(178, 340, 9, 70, METALL, 4) + kreis(182, 340, 8, ROT) + kreis(182, 410, 8, ROT) + rect(84, 270, 26, 112, HOLZ_H, 2) + rect(98, 270, 12, 112, HOLZ) + pfad("M6 416C6 398 22 396 26 384V346C26 336 34 332 44 332H84V372H92V416Z", BLAU) + pfad("M62 332H84V372H92V416H62Z", BLAU_D) + pfad("M110 332H132C146 332 150 344 150 356V382C150 390 146 392 138 392H110Z", BLAU) + pfad("M130 332C146 332 150 344 150 356V382C150 390 146 392 138 392H130Z", BLAU_D) + rect(76, 326, 10, 30, METALL, 2) + rect(108, 326, 10, 30, METALL_D, 2)
    # Schutzbrille, groß im Vordergrund
    gl = pfad("M-172 -34C-172 -74 -120 -84 -60 -80C-30 -78 -20 -66 0 -66C20 -66 30 -78 60 -80C120 -84 172 -74 172 -34C172 24 140 62 84 62C44 62 34 28 0 28C-34 28 -44 62 -84 62C-140 62 -172 24 -172 -34Z", GELB)
    inn = pfad("M-148 -34C-148 -58 -110 -62 -62 -60C-30 -58 -14 -46 0 -46C14 -46 30 -58 62 -60C110 -62 148 -58 148 -34C148 12 124 40 84 40C52 40 40 8 0 8C-40 8 -52 40 -84 40C-124 40 -148 12 -148 -34Z", "#CFEFF3")
    br = linie("M-166 -30C-230 -60 -250 10 -196 40", NACHT_D, 20) + linie("M166 -30C250 -80 280 20 196 48", NACHT, 20)
    br += gl + in_form(gl, pfad("M100 -100C130 -20 90 30 40 80H200V-100Z", GELB_D)) + inn + in_form(inn, pfad("M-120 -80H-76L-130 60H-174ZM-60 -80H-44L-98 60H-114ZM70 -80H110L56 60H16Z", "#FFFFFF", 'opacity=".75"') + pfad("M-160 20C-60 60 60 60 160 10V60H-160Z", "#8FCDD6", 'opacity=".5"'))
    o += schatten(452, 462, 220, 16, F4, .4) + g(br, 440, 396, 1.02)
    # Der Hammer liegt noch auf der Werkbank, eine Maus passt auf (natürlich mit Brille)
    o += g(hammer((F4, F4), (F4, F4), 190).replace("#B4BEC8", F4), 706, 476, .74, -96, 'opacity=".3"') + g(hammer(stiel=(HOLZ_H, "#DDA968"), l=190), 698, 466, .74, -96)
    ma = linie("M40 -8C80 -6 80 -40 104 -34", "#C98A8A", 6) + pfad("M-34 0C-40 -44 -10 -66 14 -60C44 -54 52 -20 46 0Z", "#A79AA6") + pfad("M20 -58C44 -54 52 -20 46 0H16C30 -20 30 -40 20 -58Z", "#8B7D8C") + kreis(2, -72, 15, "#8B7D8C") + kreis(2, -72, 9, "#E8B5B0") + pfad("M-58 -34C-44 -66 -10 -74 8 -54C10 -34 -20 -24 -58 -34Z", "#B8ACB7") + kreis(-26, -78, 16, "#A79AA6") + kreis(-26, -78, 10, "#E8B5B0") + kreis(-58, -35, 5, "#5B3A44") + rect(-44, -58, 30, 20, "#CFEFF3", 8, f'stroke="{ORANGE}" stroke-width="5"') + kreis(-32, -47, 4, "#231A17") + linie("M-14 -50L12 -54", ORANGE, 5)
    return o + schatten(894, 426, 50, 7, F4, .3) + g(ma, 890, 425, .9) + licht(300, -60, a=.28)

@bild("falten-falzen", (210, 0, 540, 540))
def falten():
    d, v = verlauf([(0, "#4FB0AE", 1), (1, "#CDEBDD", 1)]); o = d + rect(0, 0, B, H, v)
    o += kreis(482, 232, 214, "#1F6A6E", 'opacity=".14"') + kreis(474, 222, 210, "#FFF6E0") + in_form(kreis(474, 222, 210, "#000"), pfad("M474 0L700 460H474Z", "#FBE7BE"))
    # Wolken aus gefaltetem Papier
    for x, y, s in ((130, 96, 1), (836, 150, .85)): o += g(poly(((-86, 20), (-40, -24), (-6, 4), (30, -40), (92, 20)), "#FFFFFF") + poly(((-40, -24), (-6, 4), (-18, 20)), "#DDEFEA") + poly(((30, -40), (92, 20), (22, 20)), "#DDEFEA"), x, y, s)
    # Berge mit Falzkanten: links Licht, rechts Schatten
    berg = lambda x, y, b, h, f, m, t: poly(((x-b, 560), (x, y), (x+b*.1, 560)), f) + poly(((x, y), (x+b, 560), (x+b*.1, 560)), t) + poly(((x, y), (x-b*.34, y+h*.34), (x-b*.08, y+h*.27), (x+b*.03, y+h*.4), (x+b*.2, y+h*.25), (x+b*.36, y+h*.36)), m) + poly(((x, y), (x+b*.03, y+h*.4), (x+b*.2, y+h*.25), (x+b*.36, y+h*.36)), "#C9BCE4")
    o += berg(170, 250, 260, 290, "#9B82C9", "#F4EEFF", LILA) + berg(812, 236, 280, 300, "#9B82C9", "#F4EEFF", LILA) + berg(20, 330, 200, 220, LILA, "#E3D8F6", LILA_D)
    # Hügel als Faltfächer, davor der Faltfluss mit Schiff
    for i in range(12): x = -20+i*84; o += poly(((x, 400+18*(i % 3)), (x+42, 384+14*((i+1) % 3)), (x+42, 560), (x, 560)), "#5DBB87") + poly(((x+42, 384+14*((i+1) % 3)), (x+84, 400+18*((i+1) % 3)), (x+84, 560), (x+42, 560)), GRUEN)
    for i in range(14): x = -30+i*74; o += poly(((x, 474), (x+37, 458), (x+37, 560), (x, 560)), BLAU_H) + poly(((x+37, 458), (x+74, 474), (x+74, 560), (x+37, 560)), BLAU)
    schiff = poly(((-92, -34), (92, -34), (56, 22), (-56, 22)), GELB) + poly(((0, -34), (92, -34), (56, 22), (0, 22)), GELB_D) + poly(((-46, -34), (0, -96), (0, -34)), GELB_H) + poly(((0, -96), (46, -34), (0, -34)), GELB) + poly(((-92, -34), (-30, -34), (0, 0), (-56, 22)), GELB_H)
    o += g(schiff, 762, 488, .92, -4)
    for i in range(14): x = -60+i*74; o += poly(((x, 516), (x+37, 498), (x+37, 560), (x, 560)), BLAU) + poly(((x+37, 498), (x+74, 516), (x+74, 560), (x+37, 560)), BLAU_D)
    # Kranich
    k = poly(((-6, -8), (150, -262), (74, 10)), ROT_D) + poly(((150, -262), (74, 10), (110, -40)), "#A83224")
    k += poly(((22, 26), (262, -118), (58, 48)), ROT_D) + poly(((22, 26), (262, -118), (30, 6)), ROT)
    k += poly(((-24, 24), (-214, -128), (-60, 46)), ROT) + poly(((-24, 24), (-214, -128), (-20, 4)), ROT_H) + poly(((-214, -128), (-284, -92), (-196, -98)), ROT_D) + poly(((-214, -128), (-284, -92), (-206, -112)), ROT_H)
    k += poly(((-72, 34), (0, -36), (76, 34), (4, 92)), ROT) + poly(((4, 92), (76, 34), (4, 10)), "#A83224") + poly(((-72, 34), (4, 10), (4, 92)), ROT_D)
    k += poly(((-74, 34), (-120, -270), (78, 32), (4, 8)), ROT) + poly(((-74, 34), (-120, -270), (4, 8)), ROT_H) + poly(((-120, -270), (78, 32), (4, 8)), ROT) + linie("M-116 -262L4 8", "#FFB9A4", 3)
    # aufgedrucktes Papiermuster auf dem Flügel
    k += in_form(poly(((-120, -270), (78, 32), (4, 8)), "#000"), "".join(kreis(-90+a*44+(b % 2)*22, -230+b*34, 7, GELB) for a in range(5) for b in range(8)))
    return o + g(k, 484, 292, .94, -4) + licht(420, -60, a=.22)

@bild("filzen", (215, 0, 540, 540))
def filzen():
    o = rect(0, 0, B, H, "#8CCFC9") + "".join(rect(4+x*96+(y % 2)*-48, 4+y*62, 90, 56, "#9BD9D2" if (x*3+y) % 4 else "#A9E1D9", 6) for x in range(12) for y in range(7)) + schein(400, 160, 380, "#FFFFFF", .4)
    o += rect(0, 414, B, 126, F3) + rect(0, 414, B, 12, F1) + schatten(500, 508, 330, 18, F4, .35)
    # Schüssel hinten, Hände, Kugel, Schaum, Schüssel vorn
    o += ell(480, 356, 286, 52, "#D8E2E8") + ell(480, 362, 262, 42, "#7FBFD6")
    hi, vo = griff(1, (ROT, ROT_D), -34); h2, v2 = griff(3, (GELB, GELB_D), -34)
    o += g(hi, 356, 232, .98, 0) + g(h2, 622, 222, -.98, 0)
    kr = kreis(488, 214, 134, "#000"); o += kr.replace("#000", ORANGE) + in_form(kr, ell(420, 150, 130, 70, GELB, -30) + ell(560, 240, 80, 120, ROT, 24) + ell(470, 316, 110, 50, LILA, 8) + pfad("M570 60C610 200 580 300 500 360H660V60Z", "#1B2440", 'opacity=".14"')
        + "".join(linie(q, f, 4, 'opacity=".75"') for q, f in (("M396 200C440 160 500 190 540 140", "#FFF0C8"), ("M390 250C450 220 520 260 590 200", "#FFD9A0"), ("M410 300C470 270 530 320 586 270", "#FFC2B0"), ("M430 150C470 170 520 150 560 180", "#FFF0C8"), ("M420 316C470 296 500 322 560 304", "#CDB8EC"), ("M372 170C400 130 430 120 470 124", "#FFE3A3"), ("M384 226C430 210 440 240 500 226", "#FFF0C8"), ("M450 100C480 108 500 96 530 104", "#FFF0C8"), ("M540 250C570 246 590 262 612 244", "#FFC2B0"), ("M546 160C570 176 590 160 606 178", "#FFC2B0"), ("M440 268C480 284 500 262 540 282", "#FFE3A3"))))
    o += "".join(linie(q, f, 3.5) for q, f in (("M426 96q-14 -20 4 -30", GELB), ("M508 82q12 -22 -4 -30", GELB_D), ("M584 122q22 -10 26 6", ROT), ("M470 84q-4 -14 8 -20", ORANGE)))
    o += g(vo, 356, 232, .98) + g(v2, 622, 222, -.98)
    sb = [(250, 352, 34), (300, 338, 42), (356, 332, 40), (410, 322, 46), (468, 330, 44), (520, 318, 48), (580, 330, 44), (636, 334, 42), (690, 344, 36), (726, 358, 26), (226, 362, 22)]
    o += "".join(kreis(x+4, y+8, r, "#C6E3EE") + kreis(x, y, r, "#FFFFFF") + kreis(x-r*.3, y-r*.35, r*.2, "#E4F4F8") for x, y, r in sb) + rect(214, 350, 532, 54, "#FFFFFF", 16)
    sch = pfad("M190 366C196 450 260 506 340 510H620C700 506 764 450 770 366C680 402 280 402 190 366Z", "#FFFDF6"); o += sch + in_form(sch, pfad("M600 360C640 440 600 490 540 520H800V340Z", "#D9DEE6") + pfad("M190 398C300 436 660 436 770 398V414C660 452 300 452 190 414Z", BLAU)) + linie("M190 366C280 402 680 402 770 366", BLAU_D, 10) + linie("M232 440C246 468 266 482 290 490", "#FFFFFF", 8)
    o += "".join(kreis(x, y, r, "#FFFFFF", 'opacity=".35"') + f'<circle cx="{x}" cy="{y}" r="{r}" fill="none" stroke="#FFFFFF" stroke-width="3" opacity=".9"/>' + ell(x-r*.35, y-r*.4, r*.28, r*.16, "#FFFFFF", -40) for x, y, r in ((250, 110, 24), (300, 60, 14), (706, 84, 30), (648, 44, 13), (196, 70, 10), (770, 130, 12)))
    # Filztiere und Seife
    fu = pfad("M-40 0C-48 -46 -22 -66 4 -66C32 -66 50 -40 44 0Z", ORANGE) + pfad("M12 -66C34 -62 50 -40 44 0H18C30 -26 26 -50 12 -66Z", ORANGE_D) + ell(0, -17, 20, 17, CREME) + pfad("M44 -4C84 0 92 -40 74 -62C64 -46 40 -40 38 -12Z", ORANGE_D) + pfad("M74 -62C64 -52 58 -50 54 -42L80 -36C84 -46 80 -56 74 -62Z", CREME) + poly(((-44, -132), (-20, -112), (-44, -90)), ORANGE_D) + poly(((40, -132), (18, -112), (42, -90)), ORANGE_D) + pfad("M-48 -98C-40 -124 36 -124 44 -98C40 -70 14 -52 -2 -50C-18 -52 -44 -70 -48 -98Z", ORANGE) + pfad("M-48 -98C-36 -92 -14 -84 -2 -56C10 -84 32 -92 44 -98C40 -70 14 -52 -2 -50C-18 -52 -44 -70 -48 -98Z", CREME) + kreis(-2, -53, 7, NACHT) + kreis(-20, -90, 5, NACHT) + kreis(16, -90, 5, NACHT)
    o += schatten(858, 494, 70, 10, F4, .35) + g(fu, 850, 494, 1.06) + schatten(96, 498, 80, 10, F4, .35) + rect(28, 446, 128, 50, "#E88FA0", 18) + rect(28, 446, 128, 34, "#F7B4BE", 16) + ell(92, 462, 40, 9, "#FBD3D8") + "".join(kreis(x, y, r, "#FFFFFF") for x, y, r in ((40, 448, 13), (60, 440, 10), (22, 460, 9)))
    return o + licht(120, -60, a=.2)

@bild("stromkreis-modell", (170, 0, 540, 540))
def stromkreis():
    d, v = verlauf([(0, "#2B2A63", 1), (.6, "#5A4590", 1), (1, "#B0709A", 1)]); o = d + rect(0, 0, B, H, v) + sterne(22, 220, 5) + kreis(836, 92, 40, "#FFEFC2") + kreis(852, 82, 36, "#33306B")
    o += schein(430, 250, 420, "#FFC96B", .42) + rect(0, 404, B, 136, "#8A5A45") + rect(0, 404, B, 12, "#B27A58") + linie("M0 450C300 440 600 470 960 446M0 500C200 510 600 490 960 506", "#754A38", 4)
    d, v = verlauf([(0, "#FFC96B", .45), (1, "#FFC96B", 0)]); o += d + ell(400, 460, 380, 60, "#FFC96B", 0, 'opacity=".22"')
    # Papphaus, vorn offen: zwei Zimmer mit je einer Lampe
    P, PD, PH = "#D9A36A", "#B47D47", "#EBC08C"
    o += schatten(424, 440, 280, 16, "#1B1233", .45) + poly(((620, 190), (690, 170), (690, 404), (620, 432)), PD) + poly(((400, 26), (470, 14), (724, 176), (652, 200)), "#A83224")
    o += poly(((190, 190), (400, 40), (620, 190), (620, 432), (190, 432)), PH) + rect(208, 206, 188, 212, "#FFCE7A") + rect(414, 206, 188, 212, "#FFC568") + poly(((250, 188), (400, 80), (556, 188)), "#C98F57")
    o += in_form(rect(208, 206, 394, 212, "#000"), schein(302, 290, 150, "#FFF3C4", .9) + schein(508, 290, 150, "#FFF3C4", .9)) + rect(396, 200, 18, 232, P) + rect(208, 206, 394, 10, PD, 0, 'opacity=".5"')
    o += poly(((400, 26), (164, 194), (182, 216), (400, 62), (634, 216), (652, 200)), ROT) + poly(((400, 26), (400, 62), (634, 216), (652, 200)), ROT_D) + rect(516, 52, 44, 72, "#C98F57") + rect(544, 52, 16, 72, PD) + rect(510, 44, 56, 14, P, 3)
    # Einrichtung aus Pappe und Katze am Dachfenster
    o += rect(226, 372, 74, 12, BLAU_D, 4) + rect(234, 384, 10, 34, BLAU_D) + rect(282, 384, 10, 34, BLAU_D) + rect(324, 356, 48, 62, GRUEN, 8) + rect(354, 356, 18, 62, GRUEN_D, 8) + kreis(348, 346, 18, GRUEN) + rect(452, 376, 120, 34, LILA, 10) + rect(452, 350, 34, 60, LILA_H, 10) + rect(490, 366, 80, 22, CREME, 8)
    o += kreis(400, 142, 34, "#FFDE96") + in_form(kreis(400, 142, 34, "#000"), pfad("M380 180C374 150 384 142 384 128L390 116L399 124H407L416 116L420 130C420 146 426 156 422 180Z", NACHT)) + f'<circle cx="400" cy="142" r="34" fill="none" stroke="{PD}" stroke-width="8"/>' + kreis(396, 131, 2.5, GELB) + kreis(409, 131, 2.5, GELB)
    # Lampen in Fassungen, Kabel an beiden Klemmen
    K1, K2 = ROT, "#3E6FD6"
    lampe = lambda x, y: rect(x-30, y-46, 60, 12, NACHT, 4) + rect(x-16, y-38, 32, 26, METALL_D, 3) + "".join(linie(f"M{x-16} {y-32+q*8}L{x+16} {y-29+q*8}", "#8E99A6", 3) for q in range(3)) + schein(x, y+12, 90, "#FFF1A8", .95) + pfad(f"M{x-14} {y-12}C{x-16} {y-2} {x-28} {y+4} {x-28} {y+20}A28 28 0 0 0 {x+28} {y+20}C{x+28} {y+4} {x+16} {y-2} {x+14} {y-12}Z", "#FFFDF0", f'stroke="{GELB}" stroke-width="3"') + linie(f"M{x-7} {y-10}L{x-9} {y+14}L{x-3} {y+8}L{x+3} {y+14}L{x+9} {y+8}L{x+7} {y-10}", ORANGE, 3.5) + ell(x-13, y+14, 5, 10, "#FFFFFF", 20) + schraube(x-24, y-40, 7) + schraube(x+24, y-40, 7)
    # Kreis: Batterie (+) → Schalter → Lampe 1 → Lampe 2 → Batterie (−)
    o += linie("M326 230C360 218 440 218 484 230", GELB, 7) + linie("M278 230C226 226 214 236 214 270V470C214 500 236 504 276 504H330", K1, 7) + linie("M532 230C590 222 596 240 596 280V436C596 470 640 420 690 384C730 356 742 320 742 292", K2, 7) + lampe(302, 270) + lampe(508, 270)
    # Schalter, geschlossen
    o += schatten(420, 516, 110, 9, "#1B1233", .4) + rect(318, 494, 196, 24, HOLZ_H, 6) + rect(318, 508, 196, 12, HOLZ, 5) + rect(338, 478, 26, 20, GELB_D, 3) + rect(468, 476, 26, 22, GELB_D, 3) + rect(342, 474, 154, 10, "#F3D27A", 4) + rect(488, 466, 44, 22, ROT, 10) + rect(492, 478, 38, 10, ROT_D, 5) + kreis(351, 479, 7, GELB_H)
    # Flachbatterie: kurze Lasche plus, lange Lasche minus
    o += linie("M494 500C560 520 640 520 690 500C850 440 850 330 818 300", K1, 7) + schatten(782, 452, 112, 13, "#1B1233", .45) + poly(((848, 300), (884, 288), (884, 430), (848, 448)), NACHT_D) + poly(((700, 300), (738, 288), (884, 288), (848, 300)), "#FFD978") + rect(700, 300, 148, 148, BLAU_D, 4) + rect(700, 300, 148, 48, GELB) + rect(700, 344, 148, 7, CREME)
    o += pfad("M764 372L742 408H768L758 436L804 394H778L792 372Z", GELB) + rect(728, 264, 24, 34, METALL, 3) + rect(744, 264, 8, 34, METALL_D) + rect(806, 280, 24, 18, METALL, 3) + rect(822, 280, 8, 18, METALL_D) + linie("M818 292L830 316", K1, 7) + linie("M742 292V276", K2, 7) + linie("M728 322H748", NACHT, 7) + linie("M808 322H828M818 312V332", NACHT, 7)
    return o

@bild("konstruktionen", (205, 0, 540, 540))
def konstruktionen():
    o = rect(0, 0, B, H, "#A9D4EE") + kreis(480, 210, 250, "#BFE1F4") + kreis(480, 210, 170, "#D5ECF8") + wolke(120, 90, .9) + wolke(842, 64, .7)
    o += rect(0, 452, B, 88, F3) + rect(0, 452, B, 10, F1)
    # blaues Tuch als Fluss, Papierschiff und Ente
    o += pfad("M210 540C220 500 270 474 300 462H660C690 474 740 500 750 540Z", BLAU) + pfad("M300 462H660L676 470H284Z", BLAU_D) + "".join(linie(f"M{x} {y}q14 -9 28 0t28 0", BLAU_H, 5) for x, y in ((286, 500), (404, 524), (606, 520), (640, 490), (330, 482)))
    # Türme aus Bauklötzen
    kl = lambda x, y, b, h, f, d: rect(x, y, b, h, f, 6) + rect(x+b*.74, y, b*.26, h, d, 6) + rect(x+8, y+7, b*.5, 5, "#FFFFFF", 2, 'opacity=".35"')
    for s, x in ((0, -14), (1, 776)):
        o += schatten(x+100, 462, 130, 12, F4, .3) + kl(x, 388, 96, 72, *((ROT, ROT_D) if s else (GRUEN, GRUEN_D))) + kl(x+100, 388, 96, 72, *((GELB, GELB_D) if s else (BLAU, BLAU_D))) + kl(x+20, 312, 156, 72, *((LILA_H, LILA) if s else (GELB, GELB_D))) + kl(x+4, 254, 90, 54, *((BLAU, BLAU_D) if s else (ROT, ROT_D))) + kl(x+98, 254, 90, 54, *((GRUEN, GRUEN_D) if s else (LILA_H, LILA)))
    # Fachwerk: lauter Dreiecke
    ob, un = [(192+i*144, 240) for i in range(5)], [(264+i*144, 366) for i in range(4)]
    o += "".join(leiste(*ob[i], *un[i], GELB, GELB_D) + leiste(*un[i], *ob[i+1], "#F0A08B", ROT) for i in range(4))
    o += leiste(*un[0], *un[-1], TUERKIS, TUERKIS_D, 30) + leiste(-30, 240, 990, 240, TUERKIS, TUERKIS_D, 30)
    o += "".join(schraube(x, y, 13) for x, y in ob+un)
    # Holzeisenbahn auf der Brücke
    rad = lambda x, r=20: kreis(x, 224-r, r, BRAUN_D) + kreis(x-2, 222-r, r*.7, HOLZ_H) + kreis(x, 224-r, r*.24, BRAUN_D)
    o += rect(-10, 218, 980, 8, BRAUN_D) + rect(330, 186, 380, 10, NACHT, 4)
    lok = rect(548, 110, 130, 74, ROT, 12) + rect(548, 152, 130, 32, ROT_D, 10) + rect(520, 64, 66, 120, ROT, 8) + rect(520, 152, 66, 32, ROT_D, 6) + rect(508, 52, 90, 18, NACHT, 8) + rect(532, 82, 42, 38, "#CFEFF3", 6) + poly(((634, 110), (640, 66), (664, 66), (660, 110)), NACHT) + rect(630, 54, 42, 16, NACHT_D, 6) + kreis(680, 146, 12, GELB_H) + linie("M604 124H660", ROT_H, 7) + poly(((676, 184), (712, 204), (676, 204)), GELB)
    o += lok + kl(368, 128, 124, 58, GRUEN, GRUEN_D) + "".join(kl(x, y, 34, 34, *f) for x, y, f in ((376, 94, (GELB, GELB_D)), (414, 94, (ROT, ROT_D)), (452, 94, (BLAU, BLAU_D)), (394, 60, (CREME, SAND)))) + "".join(rad(x) for x in (396, 464, 550, 600, 654)) + schein(690, 146, 50, "#FFF3C0", .7)
    o += "".join(kreis(x, y, r, "#FFFFFF", 'opacity=".92"') for x, y, r in ((640, 38, 15), (614, 20, 20), (580, 4, 26)))
    sch = poly(((-60, -20), (60, -20), (38, 18), (-38, 18)), "#FFFDF6") + poly(((0, -20), (60, -20), (38, 18), (0, 18)), SAND) + poly(((-28, -20), (0, -66), (0, -20)), "#FFFFFF") + poly(((0, -66), (28, -20), (0, -20)), SAND)
    return o + g(sch, 486, 494, 1, 3) + linie("M430 516q14 -9 28 0t28 0t28 0t28 0", BLAU_H, 6) + licht(330, -60, a=.22)

@bild("ton", (215, 0, 540, 540))
def ton():
    T, TD, TH = "#D98255", "#B35F38", "#EDA47A"
    o = rect(0, 0, B, H, "#2E7479") + pfad("M0 0H560L300 540H0Z", "#38848A") + schein(430, 200, 380, "#FFE3B0", .35)
    # Regal mit gebrannten, glasierten Stücken
    o += rect(0, 146, B, 16, HOLZ_D) + rect(0, 146, B, 6, HOLZ) + rect(0, 162, B, 10, "#1B2440", 0, 'opacity=".18"')
    va = lambda d, f, x: halb(pfad(d, f), x, deck=.2)
    o += va("M40 146C14 110 20 74 52 62V34H92V62C124 74 130 110 104 146Z", GELB, 78) + linie("M30 104C50 94 90 114 116 100", CREME, 9) + va("M158 146C140 128 138 100 140 86H250C252 100 250 128 232 146Z", BLAU, 204) + rect(136, 80, 118, 12, BLAU_H, 6) + va("M700 146V72H776V146Z", CREME, 742) + linie("M776 88C808 84 808 126 776 126", SAND, 11) + "".join(kreis(x, y, 6, ROT) for x, y in ((716, 96), (740, 112), (720, 128), (758, 92), (760, 128))) + va("M838 146C816 116 830 78 854 70L848 26H892L886 70C910 78 924 116 902 146Z", GRUEN, 874) + va("M300 146C290 128 290 116 292 106H352C354 116 354 128 344 146Z", ROT_H, 326)
    o += rect(0, 432, B, 108, F3) + rect(0, 432, B, 12, F1) + linie("M0 480C300 470 600 494 960 476", "#C28A56", 4)
    # Ränderscheibe
    o += schatten(490, 506, 230, 18, F4, .4) + rect(440, 440, 80, 52, "#5D6975") + rect(486, 440, 34, 52, "#46505B") + ell(480, 494, 110, 18, "#46505B") + ell(480, 488, 110, 17, "#5D6975") + ell(480, 440, 214, 32, "#6E7A86") + ell(480, 430, 214, 32, METALL_D) + ell(476, 428, 200, 27, METALL)
    # Schale aus Tonwülsten, Hände halten sie
    hi, vo = griff(4, (GELB, GELB_D), 26); o += schatten(494, 424, 150, 16, "#1B2440", .3)
    ri = [(394, 104), (358, 132), (321, 156), (284, 174), (246, 186)]
    o += pfad("M296 250H664L596 400H364Z", TD)
    for y, a in ri:
        r = pfad(f"M{480-a} {y-8}C{480-a-18} {y-8} {480-a-18} {y+28} {480-a} {y+28}C{480-a*.4} {y+52} {480+a*.4} {y+52} {480+a} {y+28}C{480+a+18} {y+28} {480+a+18} {y-8} {480+a} {y-8}C{480+a*.4} {y+18} {480-a*.4} {y+18} {480-a} {y-8}Z", T)
        o += r + in_form(r, pfad(f"M{480-a-30} {y+18}C{480-a*.4} {y+42} {480+a*.4} {y+42} {480+a+30} {y+18}V{y+70}H{480-a-30}Z", TD) + pfad(f"M{480+a*.45} {y-40}V{y+80}H760V{y-40}Z", TD, 'opacity=".7"')) + linie(f"M{480-a*.8} {y+7}Q{480-a*.4} {y+17} {480-a*.05} {y+19}", TH, 6)
    # die oberste Wulst wird gerade aufgelegt
    o += ell(480, 238, 200, 46, TD) + ell(477, 235, 198, 44, T) + ell(480, 238, 172, 33, "#7A3A1E") + in_form(ell(480, 238, 172, 33, "#000"), ell(500, 262, 176, 34, "#94492A")) + linie("M300 226C330 206 400 194 470 193", TH, 7)
    o += linie("M640 216C660 240 610 262 540 270", TD, 27) + linie("M640 212C658 236 610 257 540 265", T, 24) + ell(538, 265, 9, 11, TH) + linie("M634 210C644 226 612 246 566 254", TH, 5)
    o += g(vo, 306, 330, 1.02, -8) + g(vo, 654, 330, -1.02, 8)
    # Schlicker mit Pinsel, Tonrolle, kleine Tonschnecke
    o += schatten(108, 520, 74, 10, F4, .35) + linie("M120 470L176 372", HOLZ_H, 11) + ell(104, 474, 64, 15, CREME) + ell(104, 476, 54, 10, TD) + halb(pfad("M40 474C44 512 72 522 104 522S164 512 168 474C140 494 68 494 40 474Z", CREME), 124, HOLZ_D, .3)
    o += schatten(836, 512, 88, 9, F4, .35) + linie("M762 500H886", TD, 24) + linie("M764 497H884", T, 20)
    o += g(pfad("M-52 0C-56 -14 -40 -18 -30 -14H40C62 -14 66 -34 60 -48C80 -46 86 0 52 0Z", TH) + linie("M62 -44L58 -66M72 -42L78 -62", TH, 5) + kreis(2, -32, 32, T) + linie("M2 -32C8 -40 18 -30 8 -20C-6 -12 -22 -26 -12 -44C0 -60 30 -52 28 -28", TD, 6) + kreis(68, -36, 3, NACHT), 690, 522, .95)
    return o + licht(260, -60, a=.24)

@bild("planen-orientierungshilfen", (330, 0, 540, 540))
def planen():
    o = rect(0, 0, B, H, F2) + pfad("M0 0H640L360 540H0Z", F1) + rect(0, 440, B, 100, F3) + rect(0, 440, B, 12, "#E9B680") + linie("M0 494C300 484 620 508 960 490", "#C28A56", 4)
    # Bauplan an der Wand
    pl = rect(0, 0, 500, 370, BLAU_D, 6); W = "#E6F0FF"; o += g(rect(12, 14, 500, 370, F4, 6, 'opacity=".28"') + pl + in_form(pl, "".join(rect(q*25, 0, 1.5, 370, "#6C8FDC", 0, 'opacity=".55"') + (rect(0, q*25, 500, 1.5, "#6C8FDC", 0, 'opacity=".55"') if q < 15 else "") for q in range(20)) + pfad("M0 0H260L60 370H0Z", "#FFFFFF", 'opacity=".07"'))
        + linie("M92 164V312H252V164M64 180L172 72L280 180", W, 7) + f'<circle cx="172" cy="196" r="27" fill="none" stroke="{W}" stroke-width="7"/>'
        + linie("M92 338H252M92 330V346M252 330V346M40 72V312M32 72H48M32 312H48", GELB, 5) + pfad("M92 338L104 331V345ZM252 338L240 331V345ZM40 72L33 84H47ZM40 312L33 300H47Z", GELB)
        # Schritte als Bildzeichen: messen, sägen, nageln, fertig
        + "".join(rect(330, 26+q*82, 142, 68, "#4C74CC", 10) + kreis(330, 60+q*82, 17, GELB) + wort(str(q+1), 330, 69+q*82, 25, NACHT) for q in range(4))
        + rect(368, 50, 86, 22, W, 3) + "".join(rect(376+q*10, 50, 3, 10 if q % 2 else 14, BLAU_D) for q in range(8)) + poly(((366, 128), (430, 136), (430, 158), (366, 142)), W) + rect(428, 128, 26, 34, ROT_H, 7)
        + g(hammer((W, "#BFD2F7"), (ROT_H, ROT), 90).replace("#B4BEC8", W), 404, 210, .42, 30) + rect(436, 206, 5, 32, W) + rect(430, 204, 17, 6, W, 2) + linie("M384 304L402 322L438 288", GELB, 10)
        + "".join(kreis(x, y, 9, ROT) + kreis(x-3, y-3, 3, ROT_H) for x, y in ((16, 16), (484, 16))), 44, 34, 1, -1.5)
    # Vogelhaus, die zweite Dachhälfte fehlt noch
    o += schatten(728, 474, 170, 16, F4, .38) + poly(((800, 262), (858, 242), (858, 452), (800, 470)), HOLZ_D) + poly(((590, 262), (695, 158), (800, 262), (800, 470), (590, 470)), HOLZ_H) + in_form(poly(((590, 262), (695, 158), (800, 262), (800, 470), (590, 470)), "#000"), linie("M600 470C610 380 596 330 606 240M640 470C650 400 630 320 644 200M746 470C738 400 758 330 744 210M780 470C772 400 786 330 776 240", "#E0B073", 5))
    o += poly(((695, 158), (753, 140), (858, 242), (800, 262)), "#8A5A30") + poly(((709, 172), (753, 156), (846, 246), (800, 262)), "#5F3A1E")
    o += kreis(695, 306, 42, HOLZ) + in_form(kreis(695, 306, 42, "#000"), kreis(700, 311, 40, "#3E2415"))
    o += poly(((695, 132), (753, 114), (630, 236), (560, 282)), ROT_D) + poly(((695, 132), (712, 148), (578, 288), (558, 272)), ROT) + poly(((695, 132), (753, 114), (768, 130), (712, 148)), ROT_H)
    o += kreis(606, 440, 4, "#7D8A97") + kreis(784, 440, 4, "#7D8A97") + kreis(606, 280, 4, "#7D8A97") + kreis(784, 280, 4, "#7D8A97")
    # fehlendes Dachbrett lehnt daneben, Nägel
    o += poly(((872, 470), (906, 484), (960, 300), (930, 286)), ROT) + poly(((906, 484), (920, 482), (974, 300), (960, 300)), ROT_D) + "".join(g(rect(-9, 0, 18, 5, METALL_D, 2) + poly(((-3, 4), (3, 4), (3, 32), (0, 40), (-3, 32)), "#9AA6B2"), x, y, 1, w) for x, y, w in ((560, 508, 70), (630, 506, -64), (596, 520, 100)))
    # Eine Blaumeise ist schon eingezogen und bringt einen Halm
    m = linie("M-6 36V52M8 36V52", "#4A5A78", 4) + poly(((36, 14), (84, 34), (76, 46), (28, 28)), BLAU_D) + pfad("M-46 -14C-46 -44 -10 -52 10 -34C34 -22 52 4 46 20C34 42 -12 46 -30 28C-42 16 -46 2 -46 -14Z", "#F8D24A") + pfad("M-2 -12C22 -20 50 4 62 24C36 36 2 28 -2 -12Z", BLAU) + pfad("M8 6C26 8 46 16 62 24C40 32 16 28 8 6Z", BLAU_D) + kreis(-22, -34, 24, "#FFFDF6") + pfad("M-46 -38C-44 -66 -2 -66 2 -38C-12 -46 -32 -46 -46 -38Z", BLAU) + linie("M-46 -34L2 -32", NACHT_D, 6) + kreis(-28, -34, 4.5, "#0E1526") + kreis(-29.5, -35.5, 1.6, "#FFF") + pfad("M-44 -30L-60 -24L-43 -20Z", NACHT) + pfad("M-34 -12C-26 -8 -16 -8 -8 -14L-14 -4H-28Z", NACHT_D) + linie("M-88 -34C-72 -26 -56 -22 -34 -26", GELB_D, 5)
    return o + g(m, 706, 86, .98) + licht(440, -60, a=.26)

@bild("messen-anreissen", (205, 0, 540, 540))
def messen():
    o = rect(0, 0, B, H, TUERKIS) + "".join(rect(q*60, 0, 2, H, "#4FA5A3") for q in range(17)) + "".join(rect(0, q*60+12, B, 2, "#4FA5A3") for q in range(10)) + pfad("M0 0H420L120 540H0Z", "#FFFFFF", 'opacity=".07"')
    # Brett, linke Kante bei x = 120 (Nullpunkt des Maßstabs), 1 cm = 60
    br = rect(120, 142, 880, 258, "#F6D29D", 3); o += rect(134, 158, 880, 262, "#123F44", 4, 'opacity=".45"') + rect(120, 392, 880, 22, HOLZ, 3) + br + in_form(br, linie("M100 176C300 160 560 200 980 172M100 214C300 200 420 236 560 230S800 214 980 220M100 330C240 316 400 350 980 322M100 368C340 380 600 356 980 372", "#E8BC7F", 5) + ell(840, 272, 60, 20, "#E2AC69") + ell(840, 272, 38, 11, "#CF9450") + ell(840, 272, 16, 5, "#A5672F") + linie("M740 272C780 236 900 236 960 268M740 278C780 306 900 310 960 282", "#E8BC7F", 5)) + rect(120, 142, 880, 6, "#FCE6C0") + rect(120, 142, 8, 258, "#FCE6C0")
    # Stahlmaßstab, 0 liegt genau an der Brettkante
    o += rect(130, 432, 900, 74, "#123F44", 2, 'opacity=".45"') + rect(120, 420, 900, 74, METALL) + rect(120, 470, 900, 24, METALL_D) + pfad("M300 420H420L390 494H270Z", "#FFFFFF", 'opacity=".7"')
    o += "".join(rect(118.5+q*6, 420, 2.4, 26 if q % 10 == 0 else (19 if q % 5 == 0 else 12), NACHT) for q in range(1, 140)) + "".join(wort(str(q), 120+q*60, 474, 30, ROT if q == 6 else NACHT) for q in range(1, 14))
    # Anschlagwinkel: dicker Schenkel an der Kante, Zunge quer über dem Brett, rechte Kante bei 6 cm
    o += pfad("M250 112H494V142H486V170H250Z", "#123F44", 'opacity=".32"') + rect(424, 142, 56, 258, METALL) + rect(462, 142, 18, 258, METALL_D) + pfad("M424 200L462 160V220L424 262Z", "#FFFFFF", 'opacity=".8"') + rect(240, 94, 240, 48, HOLZ_D, 5) + rect(240, 94, 240, 24, HOLZ, 5) + rect(240, 136, 240, 6, GELB) + "".join(schraube(x, 116, 8) for x in (268, 440, 464))
    # der Riss und der kleine Strich bei 6 cm
    o += rect(480, 142, 6, 188, "#33272B") + rect(478, 384, 6, 16, "#33272B")
    o += pfad("M486 334L560 292L700 210L760 250L600 320Z", F4, 'opacity=".22"')
    o += stift(484, 328, 270, -52) + hand(556, 246, 1.02, 0, 14, (ROT, ROT_D)) + linie("M548 246C560 218 590 208 622 216", HAUT[0][0], 26)
    # Spannerraupe misst mit
    return o + linie("M196 416C206 416 206 372 226 372S246 416 262 416", "#2F7F4F", 20) + linie("M194 412C204 412 206 368 226 368S246 411 260 412", "#8CCB55", 16) + kreis(266, 406, 13, "#8CCB55") + kreis(270, 402, 3, NACHT) + linie("M268 394L272 382M260 394L256 383", "#2F7F4F", 3.5) + "".join(linie(f"M{x} 400l3 -6", "#2F7F4F", 3) for x in (212, 236)) + licht(500, -60, a=.2)

@bild("praesentieren-bewerten", (205, 0, 540, 540))
def praesentieren():
    d, v = verlauf([(0, "#4A2F63", 1), (1, "#7C4568", 1)]); o = d + rect(0, 0, B, H, v)
    # Wimpel und Bilder an der Wand, Scheinwerfer
    o += "".join(rect(x, y, b, h, CREME, 4, 'opacity=".9"') + rect(x+9, y+9, b-18, h-18, f, 2) for x, y, b, h, f in ((40, 150, 120, 96, TUERKIS), (806, 144, 116, 100, ORANGE))) + poly(((52, 234), (92, 180), (120, 212), (134, 196), (150, 234)), GRUEN_H) + kreis(130, 176, 9, GELB) + "".join(ell(864+cos(q*pi/3)*20, 194+sin(q*pi/3)*20, 14, 10, CREME, q*60) for q in range(6)) + kreis(864, 194, 11, ROT)
    for x, w in ((220, -16), (480, 0), (740, 16)):
        d, v = verlauf([(0, "#FFE9A8", .62), (1, "#FFE9A8", 0)]); o += d + g(pfad("M-24 0H24L150 440H-150Z", v), x, 34, 1, w) + g(rect(-6, -40, 12, 30, "#1B1233") + rect(-26, -18, 52, 48, "#2B1D45", 8) + rect(8, -18, 18, 48, "#1B1233", 6) + ell(0, 30, 27, 8, "#FFF3C4"), x, 6, 1, w)
    # drei Kinder: eins zeigt sein Schiff, zwei schauen
    o += mensch(236, 372, .98, 3, "schwarz", "locken", (GELB, GELB_D), ((-92, -30, -40, 16), (92, -60, 62, -112)), "offen", .8, neig=6)
    o += mensch(724, 372, .98, 0, "rot", "zoepfe", (GRUEN, GRUEN_D), ((-90, -20, -26, -40), (90, -20, 30, -38)), "lacht", -.9, brille=NACHT, neig=-6) + kreis(700, 336, 18, HAUT[0][0]) + kreis(752, 337, 17, HAUT[0][1])
    o += mensch(480, 386, 1.02, 1, "schwarz", "kopftuch", (ROT, ROT_D), ((-112, -120, -78, -226), (112, -120, 78, -226)), "lacht", 0)
    sch = poly(((-132, 0), (132, 0), (96, 46), (-92, 46)), HOLZ) + poly(((-132, 0), (132, 0), (124, 12), (-124, 12)), HOLZ_H) + poly(((40, 12), (124, 12), (96, 46), (26, 46)), HOLZ_D) + rect(-6, -126, 9, 128, BRAUN) + pfad("M8 -122C52 -96 78 -56 86 -12H8Z", CREME) + pfad("M44 -92C66 -68 80 -40 86 -12H44Z", SAND) + pfad("M-12 -108C-40 -80 -62 -46 -70 -12H-12Z", ROT) + poly(((-2, -128), (-2, -150), (30, -139)), GELB)
    o += schein(480, 110, 190, "#FFF3C4", .5) + g(sch, 480, 142, .8) + "".join(kreis(x, 155, 15, HAUT[1][q]) for x, q in ((402, 0), (558, 1)))
    # Tisch mit weiteren Werkstücken und Kärtchen
    o += rect(0, 420, B, 120, "#C9543F") + rect(0, 420, B, 16, ROT_H) + "".join(pfad(f"M{x} 436C{x+10} 470 {x-6} 510 {x+4} 540H{x+26}C{x+14} 510 {x+26} 470 {x+14} 436Z", ROT_D, 'opacity=".5"') for x in range(30, 960, 112))
    ka = lambda x, n: rect(x-46, 452, 92, 50, "#5A1F22", 5, 'opacity=".35"') + rect(x-50, 446, 92, 50, CREME, 5) + "".join(poly([(x-4+(q-(n-1)/2)*26+(12 if k % 2 == 0 else 5)*sin(k*pi/5), 471-(12 if k % 2 == 0 else 5)*cos(k*pi/5)) for k in range(10)], GELB_D) for q in range(n))
    # Igel aus Ton, Windrad, Webkorb, Kastanienfigur
    ig = pfad("M-66 0C-80 -58 -10 -92 40 -60C58 -48 66 -26 78 -14C84 -4 74 0 66 0Z", "#A85A38") + "".join(poly(((x-9, y), (x-15, y-26), (x+9, y-3)), "#7A3A1E" if q % 2 else "#8F4526") for q, (x, y) in enumerate(((-52, -14), (-34, -18), (-14, -14), (6, -18), (-54, -34), (-36, -40), (-14, -38), (8, -42), (-36, -58), (-14, -60), (8, -62), (28, -56), (26, -34)))) + kreis(52, -28, 5, NACHT) + kreis(80, -9, 7, NACHT)
    wr = rect(-4, -110, 8, 112, HOLZ_H) + g("".join(g(poly(((0, 0), (0, -52), (38, -38)), f) + poly(((0, 0), (38, -38), (19, -19)), f2), 0, 0, 1, q*90) for q, (f, f2) in enumerate(((ROT, ROT_D), (GELB, GELB_D), (TUERKIS, TUERKIS_D), (BLAU_H, BLAU)))) + kreis(0, 0, 8, CREME), 0, -112, 1, 12)
    ko = halb(pfad("M-62 -62H62L48 0H-48Z", HOLZ_H), 18, HOLZ_D, .5) + "".join(rect(-58+q*24+(r % 2)*12, -56+r*18, 14, 13, HOLZ, 3, 'opacity=".8"') for r in range(3) for q in range(4)) + linie("M-54 -62C-50 -124 50 -124 54 -62", HOLZ, 9) + rect(-68, -70, 136, 13, HOLZ, 6)
    o += "".join(schatten(x, 430, a, 9, "#5A1F22", .5) for x, a in ((112, 80), (330, 40), (626, 40), (850, 72))) + g(ig, 100, 430, 1) + g(ko, 850, 430, 1)
    o += g(wr, 604, 430, .9) + g(pfad("M-30 0C-44 -30 -34 -60 -18 -66V-84H18V-66C34 -60 44 -30 30 0Z", TUERKIS) + pfad("M8 -84H18V-66C34 -60 44 -30 30 0H8Z", TUERKIS_D) + linie("M-34 -38C-14 -28 12 -48 34 -36", CREME, 6), 356, 430, 1) + ka(112, 3) + ka(484, 3) + ka(850, 3)
    return o

@bild("papier-sorten", (420, 0, 540, 540))
def papiersorten():
    d, v = verlauf([(0, "#BFE6DC", 1), (1, "#EAF6E4", 1)]); o = d + rect(0, 0, B, H, v) + kreis(650, 190, 170, "#FFF6E0", 'opacity=".8"') + wolke(150, 80, .8) + wolke(500, 60, .6)
    # Wald aus Papier: jede Tanne in der Mitte gefalzt
    bt = lambda x, y, s, f, d: g(poly(((3, 10), (62, 4), (6, -6)), "#1F5E50", 'opacity=".18"') + rect(-7, -20, 14, 26, HOLZ) + "".join(poly(((0, -200+q*52), (-34-q*13, -118+q*52), (0, -126+q*52)), f) + poly(((0, -200+q*52), (34+q*13, -118+q*52), (0, -126+q*52)), d) for q in (2, 1, 0)), x, y, s)
    o += pfad("M0 300C200 250 420 300 620 268S880 250 960 280V400H0Z", "#A9D8BE") + "".join(bt(x, 306, s, "#8CCAA8", "#74B894") for x, s in ((40, .6), (330, .62), (600, .55), (424, .74), (940, .7)))
    o += pfad("M0 338C240 300 480 330 960 316V420H0Z", "#7FC79F") + bt(92, 352, 1.12, GRUEN, GRUEN_D) + bt(206, 354, .84, "#57B583", GRUEN) + bt(278, 356, .62, GRUEN, GRUEN_D)
    # gefällter Stamm: Daraus wird Papier
    o += schatten(396, 354, 90, 9, "#1F5E50", .25) + "".join(kreis(x+5, y, 31, BRAUN_D) + kreis(x, y, 31, BRAUN) + kreis(x-1, y, 25, HOLZ_H) + "".join(f'<circle cx="{x-1}" cy="{y}" r="{r}" fill="none" stroke="{HOLZ}" stroke-width="3"/>' for r in (7, 13, 19)) for x, y in ((340, 322), (402, 322), (371, 269)))
    # die Schichten: dünnes Papier, Tonpapier, Karton, Graupappe, Wellpappe im Schnitt
    y = 352
    o += rect(-10, y, 980, 200, "#8A5A34")
    for h, f, f2 in ((5, "#FFFFFF", 0), (3, "#D8E6E0", 0), (5, "#FFFFFF", 0), (3, "#D8E6E0", 0), (9, GELB, GELB_D), (9, ORANGE, ORANGE_D), (9, ROT, ROT_D), (18, BLAU, BLAU_D), (18, LILA_H, LILA), (34, "#B9B4AA", "#979188")):
        o += rect(-10, y, 980, h, f) + (rect(-10, y+h*.7, 980, h*.3+.5, f2) if f2 else ""); y += h
    o += koerner(["#A39D93", "#CBC6BC"], 60, 0, 960, y-31, y-12, 9, (2, 5)) + rect(-10, y, 980, 10, "#E2B27A") + rect(-10, y+10, 980, 70, "#7E4F2C")
    we = f"M-20 {y+42}" + "".join(f"q15 {-54 if q % 2 else 54} 30 0" for q in range(34)); o += linie(we, "#B47D47", 11) + linie(we, "#E2B27A", 6) + rect(-10, y+72, 980, 60, "#D9A36A") + rect(-10, y+72, 980, 8, "#EBC08C")
    # große Papierrolle, die Bahn rollt sich auf dem Boden aus
    o += schatten(700, 352, 230, 12, "#1F5E50", .25) + pfad("M470 352C520 350 600 346 676 342V352Z", "#FFFFFF") + poly(((560, 352), (980, 352), (980, 344), (600, 344)), "#FFFFFF")
    o += pfad("M620 80C540 80 540 350 640 350H886V80Z", "#FFFDF6") + pfad("M590 280C600 330 620 350 640 350H886V280Z", "#DCE8E2") + rect(620, 104, 230, 14, "#FFFFFF", 7) + ell(886, 215, 72, 135, "#F1EBDC") + "".join(f'<ellipse cx="{886+q*.6}" cy="215" rx="{r_(72-q*8.4)}" ry="{135-q*16}" fill="none" stroke="#D5CBB4" stroke-width="3"/>' for q in range(1, 6)) + ell(890, 215, 24, 44, HOLZ_D) + ell(893, 217, 17, 34, "#5F3A1E")
    # Ein Arbeiter daneben zeigt, wie riesig die Rolle ist
    o += ell(528, 352, 40, 5, "#1F5E50", 0, 'opacity=".3"') + g(rect(-17, -46, 15, 44, NACHT, 4) + rect(2, -46, 15, 44, NACHT_D, 4) + rect(-22, -7, 21, 9, BRAUN_D, 4) + rect(2, -7, 21, 9, BRAUN_D, 4) + linie("M-16 -84L-34 -58L-22 -44", ORANGE_D, 12) + pfad("M-22 -44V-80C-22 -94 22 -94 22 -80V-44Z", ORANGE) + pfad("M8 -91C18 -90 22 -86 22 -80V-44H8Z", ORANGE_D) + rect(-22, -66, 44, 7, GELB_H) + linie("M17 -82L40 -104", ORANGE_D, 12) + kreis(45, -109, 6.5, HAUT[3][0]) + kreis(-21, -43, 6, HAUT[3][0]) + halb(kreis(0, -108, 17, HAUT[3][0]), 6) + kreis(3, -107, 2, NACHT) + kreis(12, -107, 2, NACHT) + linie("M3 -100Q8 -97 12 -100", "#4A2A1C", 2.5) + pfad("M-19 -112C-19 -136 19 -136 19 -112Z", GELB) + pfad("M8 -129C16 -126 19 -120 19 -112H10Z", GELB_D) + rect(-20, -115, 48, 6, GELB_D, 3), 526, 352, 1.05)
    # Blätter fliegen von der Rolle weg, eins ist schon ein Vogel
    o += pfad("M590 350C500 350 470 330 452 296C440 276 416 276 410 292C404 310 424 318 432 306", "none", 'stroke="#DCE8E2" stroke-width="12" stroke-linecap="round" transform="translate(4 5)"') + pfad("M620 350C500 350 470 330 452 296C440 276 416 276 410 292C404 310 424 318 432 306", "none", 'stroke="#FFFFFF" stroke-width="10" stroke-linecap="round"')
    o += g(poly(((478, 150), (524, 130), (512, 160)), GELB) + poly(((478, 150), (452, 112), (506, 142)), GELB_H) + poly(((524, 130), (548, 128), (518, 146)), GELB_D), -10, -30, 1.05)
    return o + licht(260, -60, a=.24)

@bild("schneiden-kleben", (290, 0, 540, 540))
def schneiden():
    o = rect(0, 0, B, H, "#FBC95A") + pfad("M0 0H560L240 540H0Z", "#FDD67C")
    # Papierbogen mit Wellenlinie, rechts ist er schon aufgeschnitten
    bo = pfad("M70 66L820 34L846 452L96 486Z", TUERKIS); o += g(pfad("M70 66L820 34L846 452L96 486Z", "#A8690F", 'opacity=".35"'), 12, 16) + bo + in_form(bo, pfad("M60 40H480L260 500H60Z", "#3E9E9C"))
    o += in_form(bo, linie("M110 300C170 180 240 180 290 262S392 358 460 284Q490 264 530 262", CREME, 7, 'stroke-dasharray="16 15"'))
    o += pfad("M556 262C650 246 740 250 834 190L844 268C750 292 650 272 556 262Z", "#FBC95A") + pfad("M556 262C650 246 740 250 834 190L836 204C742 262 650 256 556 262Z", "#C98F2A", 'opacity=".55"')
    # Schere
    kl = lambda f, d: pfad("M-262 6C-190 -22 -90 -30 26 -20L40 14C-60 16 -170 14 -262 6Z", f) + pfad("M-262 6C-170 14 -60 16 40 14L36 2C-60 4 -170 6 -262 6Z", d)
    gr = lambda f, d, hh, r1, r2: pfad(f"M0 -18C50 -22 84 -8 120 -26C140 -76 280 -84 292 -8C300 62 170 76 126 24C90 10 40 20 0 16ZM150 -8C158 38 262 32 260 -8C256 -48 158 -46 150 -8Z", f, 'fill-rule="evenodd"') + pfad("M292 -8C300 62 170 76 126 24C90 10 40 20 0 16V4C50 6 96 -4 134 12C176 56 276 40 276 -22C284 -20 291 -16 292 -8Z", d) + linie("M150 -50C180 -66 230 -64 256 -44", hh, 8)
    pv = (556, 262)
    o += g(g(kl(F4, F4) + gr(F4, F4, F4, 0, 0), 0, 0, 1, 14) + g(kl(F4, F4) + gr(F4, F4, F4, 0, 0), 0, 0, 1, -30), pv[0]+12, pv[1]+20, 1, 0, 'opacity=".25"')
    o += g(kl("#CDD6DD", "#A9B5BF") + gr(ROT_D, "#A83224", ROT, 0, 0), *pv, 1, -30) + g(kl(METALL, METALL_D) + gr(ROT, ROT_D, ROT_H, 0, 0), *pv, 1, 14) + schraube(pv[0]+4, pv[1]-2, 16)
    # Streifen ringeln sich, Schnipsel
    ri = lambda x, y, s, f, d, w: g(linie("M0 0C40 -10 60 26 34 46C6 64 -16 34 8 18C34 2 74 34 60 70C46 104 10 100 0 82", d, 22) + linie("M0 -5C40 -15 60 21 34 41C6 59 -16 29 8 13C34 -3 74 29 60 65C46 99 10 95 0 77", f, 17), x, y, s, w)
    o += ri(150, 410, 1, ROT, ROT_D, 10) + ri(318, 440, .8, BLAU, BLAU_D, -40) + ri(120, 90, .75, LILA_H, LILA, 30)
    z = random.Random(8); o += "".join(g(poly(((-13, -9), (12, -13), (15, 8), (-9, 12)), (ROT, CREME, LILA, TUERKIS_D, ORANGE, BLAU)[q % 6]), z.randint(20, 640) if q % 3 else z.randint(850, 950), z.randint(494, 534) if q % 3 else z.randint(40, 400), 1, z.randint(0, 180)) for q in range(24))
    # Klebestift, die Kappe liegt daneben
    ks = rect(-160, -34, 176, 68, BLAU, 10) + rect(-160, 6, 176, 28, BLAU_D, 10) + rect(-110, -34, 74, 68, CREME) + rect(-110, 6, 74, 28, SAND) + rect(14, -28, 26, 56, "#FFFFFF") + rect(14, 6, 26, 22, "#D9DEE6") + pfad("M40 -23H66C78 -23 80 23 66 23H40Z", "#FFFDF6") + pfad("M40 6H75C74 16 71 23 66 23H40Z", "#E3DDCF") + linie("M-146 -20H-120", BLAU_H, 7) + rect(-176, -24, 18, 48, NACHT, 5)
    o += g(rect(-176, -20, 250, 68, F4, 14, 'opacity=".28"'), 700, 486, 1, -7) + g(ks, 694, 474, 1, -7) + schatten(890, 508, 44, 10, F4, .3) + rect(852, 440, 72, 66, BLAU, 10) + rect(900, 440, 24, 66, BLAU_D, 10) + ell(888, 441, 36, 9, NACHT) + rect(862, 456, 8, 36, BLAU_H, 4)
    # aus einem Rest ist ein kleiner Fisch geworden, mit gelochtem Auge
    return o + g(pfad("M-60 0C-40 -40 20 -44 50 -8L84 -32V34L50 8C20 44 -40 40 -60 0Z", "#A8690F", 'opacity=".3"'), 238, 128, .8, -8) + g(pfad("M-60 0C-40 -40 20 -44 50 -8L84 -32V34L50 8C20 44 -40 40 -60 0Z", ORANGE) + pfad("M-60 0C-20 14 20 10 50 0L84 34L50 8C20 44 -40 40 -60 0Z", ORANGE_D) + kreis(-30, -8, 8, CREME) + linie("M-4 -22C6 -8 6 8 -4 22M20 -20C28 -8 28 8 20 18", GELB_H, 5), 230, 118, .8, -8) + licht(420, -60, "#FFFBEA", .24)

@bild("kleisterpapier-schoepfen", (212, 0, 540, 540))
def schoepfen():
    o = rect(0, 0, B, H, "#C5DBF7") + pfad("M0 0H600L330 540H0Z", "#D6E6FB")
    # Kleisterpapiere trocknen an der Leine
    o += linie("M-10 34C240 62 700 62 970 30", NACHT, 5)
    wl = lambda f: "".join(linie(f"M-10 {q*20+4}q18 -16 36 0t36 0t36 0t36 0t36 0", f, 6) for q in range(10))
    zz = lambda f: "".join(linie(f"M-10 {q*22+6}l22 -14l22 14l22 -14l22 14l22 -14l22 14l22 -14l22 14", f, 6) for q in range(10))
    kr = lambda f: "".join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="none" stroke="{f}" stroke-width="6"/>' for x, y in ((38, 44), (112, 78), (44, 134), (118, 164)) for r in (10, 22, 34))
    for x, y, b, h, f, m, w in ((18, 46, 150, 190, ROT, wl(ROT_H), 1), (196, 52, 150, 176, GRUEN, zz(GRUEN_H), -1), (420, 54, 150, 120, ORANGE, kr(GELB_H), 0), (620, 52, 150, 176, LILA, wl(LILA_H), 1), (796, 44, 150, 190, TUERKIS, zz("#8FD3CB"), -1)):
        bl = rect(0, 0, b, h, f, 2); o += g(rect(8, 10, b, h, "#22366B", 2, 'opacity=".15"') + bl + in_form(bl, m + rect(b*.72, 0, b, h, "#1B2440", 0, 'opacity=".12"')) + "".join(rect(q, -14, 11, 32, HOLZ_H, 3) + rect(q+6, -14, 5, 32, HOLZ, 2) for q in (22, b-34)), x, y, 1, w)
    # Wanne, hinterer Rand und Wasser
    o += rect(0, 478, B, 62, F3) + rect(0, 478, B, 8, F1) + schatten(490, 520, 420, 16, F4, .35) + poly(((150, 372), (810, 372), (880, 440), (80, 440)), "#2F4F9E") + poly(((166, 384), (794, 384), (856, 440), (104, 440)), "#8FC4EA")
    o += "".join(ell(x, y, a, b, "#BBDDF5") for x, y, a, b in ((480, 408, 230, 17), (480, 408, 150, 10))) + ell(480, 408, 96, 6, "#8FC4EA") + "".join(ell(x, y, 16, 4, "#E8F3FB") for x, y in ((220, 420), (300, 396), (700, 402), (760, 424), (640, 428)))
    # Tropfen und Rinnsale
    o += "".join(linie(f"M{x} 344V{y}", "#8FC4EA", w) + linie(f"M{x-1.5} 344V{y-6}", "#D9EEFB", w*.4) for x, y, w in ((286, 358, 9), (352, 366, 8), (420, 354, 10), (486, 368, 9), (548, 356, 10), (612, 364, 8), (676, 356, 9))) + "".join(pfad(f"M{x} {y-13}C{x+4} {y-4} {x+8} {y} {x+8} {y+5}A8 8 0 0 1 {x-8} {y+5}C{x-8} {y} {x-4} {y-4} {x} {y-13}Z", "#5FA6DC") for x, y in ((318, 372), (352, 392), (420, 380), (454, 402), (520, 376), (548, 394), (584, 370), (612, 398), (648, 378)))
    # Schöpfrahmen mit frischem Papier und Blüten darin
    o += poly(((286, 172), (674, 172), (748, 330), (212, 330)), HOLZ_D) + poly(((286, 162), (674, 162), (748, 314), (212, 314)), HOLZ_H) + poly(((212, 314), (748, 314), (748, 344), (212, 344)), HOLZ) + poly(((674, 162), (748, 314), (712, 314), (650, 180)), HOLZ)
    bl = poly(((312, 182), (648, 182), (704, 296), (256, 296)), "#FBF4E2"); o += poly(((308, 178), (652, 178), (710, 298), (250, 298)), HOLZ_D) + bl + in_form(bl, koerner(["#EADFC3", "#FFFFFF", "#DCCFAE"], 70, 260, 700, 184, 296, 3, (3, 9)) + pfad("M600 170L720 300H560Z", "#D9CDB0", 'opacity=".5"'))
    bt = lambda x, y, s, f, m: g("".join(ell(cos(q*pi/2.5)*15, sin(q*pi/2.5)*9, 12, 7, f, q*72*.7) for q in range(5)) + ell(0, 0, 7, 5, m), x, y, s)
    o += bt(388, 224, 1.3, ROT, GELB) + bt(560, 250, 1.4, LILA, GELB) + bt(478, 208, 1, GELB, ORANGE) + "".join(blatt(*q) for q in ((432, 268, 56, 9, -14), (604, 212, 44, 8, 22), (330, 262, 44, 8, 24))) + bt(500, 270, .9, BLAU, CREME)
    hi, vo = griff(2, (GRUEN, GRUEN_D), 40); h2, v2 = griff(2, (GRUEN, GRUEN_D), 40)
    o += g(vo, 212, 284, .9, -4) + g(v2, 748, 284, -.9, 4)
    # vordere Wannenwand
    wa = pfad("M66 432H894L852 512C848 520 842 524 832 524H128C118 524 112 520 108 512Z", BLAU); o += wa + in_form(wa, pfad("M700 420C720 480 690 520 640 540H900V420Z", BLAU_D)) + rect(56, 426, 848, 20, BLAU_H, 10) + rect(56, 437, 848, 9, BLAU, 5) + linie("M128 466L142 500", BLAU_H, 8)
    return o + licht(300, -60, a=.2)

@bild("buchbinden", (190, 0, 540, 540))
def buchbinden():
    o = rect(0, 0, B, H, "#C98B6B") + pfad("M0 0H600L300 540H0Z", "#D69C7C") + rect(0, 392, B, 148, "#8A4B3C") + rect(0, 392, B, 12, "#A9614E") + linie("M0 452C300 440 620 470 960 448M0 506C240 516 620 494 960 510", "#7A3F32", 4)
    # fertige Bücher hinten, eins mit Leinenecken
    o += schatten(860, 402, 130, 10, "#3A1712", .4) + rect(736, 108, 44, 292, TUERKIS_D, 5) + rect(776, 108, 168, 292, TUERKIS, 5) + "".join(kreis(806+a*38+(b % 2)*19, 136+b*34, 7, "#7CC4BE") for a in range(4) for b in range(8)) + poly(((944, 108), (944, 164), (888, 108)), GELB_D) + poly(((944, 400), (944, 344), (888, 400)), GELB_D) + rect(776, 108, 16, 292, TUERKIS_D) + rect(736, 108, 14, 292, GELB_D, 5) + rect(744, 108, 36, 292, GELB)
    o += rect(24, 96, 38, 296, NACHT, 4) + rect(50, 96, 12, 296, NACHT_D, 3) + rect(66, 134, 46, 258, CREME, 4) + rect(98, 134, 14, 258, SAND, 3) + rect(66, 160, 46, 12, ROT) + rect(66, 350, 46, 12, ROT)
    # Buchblock: sieben gefalzte Lagen, Rücken zum Betrachter
    x0, x1 = 150, 716; o += schatten(440, 470, 340, 20, "#3A1712", .5)
    o += poly(((x0+66, 128), (x1-66, 128), (x1, 196), (x0, 196)), "#FFFFFF") + poly(((x0+66, 128), (x0+200, 128), (x0+150, 196), (x0, 196)), "#FFFFFF") + poly(((480, 128), (x1-66, 128), (x1, 196), (520, 196)), "#F3EAD8")
    F = [CREME, "#F7C7B8", CREME, "#BFE0D6", CREME, "#F9DE9C", CREME]
    for q in range(7):
        y = 192+q*39; l = rect(x0, y, x1-x0, 37, F[q], 17); o += rect(x0+4, y+4, x1-x0-8, 38, "#6B4A3A", 17) + l + in_form(l, rect(x0, y+22, 800, 20, "#5F3522", 0, 'opacity=".16"') + rect(x0+430, y, 300, 40, "#5F3522", 0, 'opacity=".08"') + linie(f"M{x0+20} {y+8}H{x1-60}", "#FFFFFF", 5, 'opacity=".8"'))
    # Fadenheftung über zwei Bänder, am Ende Kettstiche
    for x in (292, 520): o += rect(x-6, 188, 54, 276, "#5F3522", 0, 'opacity=".18"') + rect(x-10, 184, 54, 278, HOLZ_H) + rect(x+26, 184, 18, 278, HOLZ) + "".join(rect(x-10, 186+k*8, 54, 2, HOLZ, 0, 'opacity=".45"') for k in range(34))
    for q in range(1, 7):
        y = 211+q*39
        for x in (292, 520): o += linie(f"M{x-16} {y+3}H{x+50}", "#7A2015", 8, 'opacity=".35"') + linie(f"M{x-16} {y}H{x+50}", ROT, 7.5) + linie(f"M{x-14} {y-2}H{x+22}", ROT_H, 2.5)
        for x in (196, 664): o += linie(f"M{x-7} {y-33}C{x-10} {y-10} {x} {y-4} {x} {y+2}C{x} {y-4} {x+10} {y-10} {x+7} {y-33}", ROT, 6.5)
    # oberste Lage wird gerade angeheftet, die Nadel zieht den Faden
    o += linie("M276 211H342", ROT, 7.5) + linie("M504 211H570", ROT, 7.5) + linie("M664 212C730 220 742 150 690 100C640 54 560 60 500 84C470 96 450 100 424 96", "#7A2015", 7, 'opacity=".25" transform="translate(5 9)"') + linie("M664 212C730 220 742 150 690 100C640 54 560 60 500 84C470 96 450 100 424 96", ROT, 7)
    na = pfad("M0 0C40 -9 150 -10 190 -8C204 -7 204 7 190 8C150 10 40 9 0 0ZM150 0C158 5 180 5 188 0C180 -5 158 -5 150 0Z", METALL, 'fill-rule="evenodd"') + pfad("M0 0C40 9 150 10 190 8C197 7 200 4 200 0H188C180 5 158 5 150 0Z", "#A9B5BF"); o += g(na, 246, 62, 1.1, 9) + g(hand(0, 0, .74, 3, -14, (GELB, GELB_D)), 352, 74, -1) + linie("M424 96C434 100 446 98 452 92", ROT, 7)
    # Ein Bücherwurm schaut zu
    o += linie("M66 128C74 104 92 128 96 104C98 90 94 84 92 78", "#4E8F3E", 20) + linie("M64 125C72 101 90 125 94 101C96 88 92 82 90 76", "#8CCB55", 16) + kreis(92, 72, 17, "#8CCB55") + "".join(f'<circle cx="{x}" cy="70" r="8" fill="#FFFDF6" stroke="{NACHT}" stroke-width="3.500"/>' + kreis(x+2, 71, 3, NACHT) for x in (87, 105)) + linie("M92 82q6 4 11 0", "#2F6A2A", 3)
    # Falzbein und Garnrolle
    o += g(pfad("M4 14C60 -6 200 -4 250 12C262 20 256 34 244 36C180 44 60 42 4 14Z", "#3A1712", 'opacity=".4"') + pfad("M0 0C60 -20 200 -18 250 -4C262 4 256 18 244 20C180 28 60 26 0 0Z", "#FFF6E0") + pfad("M0 0C60 26 180 28 244 20C252 19 257 13 257 7C180 14 60 12 0 0Z", "#E0D0AE"), 330, 494, 1, 3)
    o += schatten(812, 520, 66, 10, "#3A1712", .45) + rect(766, 424, 88, 18, HOLZ_H, 6) + rect(766, 500, 88, 18, HOLZ_H, 6) + rect(824, 424, 30, 18, HOLZ, 6) + rect(824, 500, 30, 18, HOLZ, 6) + rect(774, 440, 72, 62, ROT, 4) + rect(824, 440, 22, 62, ROT_D, 4) + "".join(linie(f"M776 {450+k*10}L844 {446+k*10}", ROT_D, 3) for k in range(6)) + linie("M776 496C740 520 700 514 660 526", ROT, 6)
    return o + licht(360, -60, a=.24)

def faust(haut=1, kleid=(ROT, ROT_D), arm=(260, 70)):
    """Faust um einen waagerechten Stiel (der Stiel wird vorher gezeichnet, Mitte (0, 0)), Arm nach arm hin"""
    h, d = HAUT[haut]; ax, ay = arm; k = .42; f, fd = kleid
    o = linie(f"M34 16L{ax} {ay}", h, 64) + linie(f"M34 36L{ax} {ay+20}", d, 24) + rect(-54, -34, 108, 74, h, 30)
    for i in range(4): o += linie(f"M{-40+i*26} -22V26", d, 27) + linie(f"M{-42+i*26} -24V22", h, 24) + ell(-43+i*26, 27, 7, 5, "#FFE9DA", 0, 'opacity=".5"')
    o += linie("M40 -30C20 -48 -10 -46 -34 -40", d, 25) + linie("M40 -33C20 -51 -10 -49 -34 -43", h, 22)
    return o + linie(f"M{34+ax*k} {16+ay*k}L{ax*2} {16+ay*2}", f, 94) + linie(f"M{34+ax*k} {42+ay*k}L{ax*2} {44+ay*2}", fd, 42)
def zahnrad(x, y, z, m, f, d, w=0, nabe=METALL):
    """Zahnrad mit z Zähnen, Teilkreis m·z/2, w = Winkel des ersten Zahns"""
    r = m*z/2; a, i = r+m*.9, r-m*1.05; p = []
    for k in range(z):
        for q, rr in ((-.27, i), (-.15, a), (.15, a), (.27, i)): t = (k+q)*2*pi/z + w*pi/180; p.append((rr*cos(t), rr*sin(t)))
    form = poly(p, "#000"); lo = "".join(kreis(r*.56*cos(t), r*.56*sin(t), r*.17, "#1B2440", 'opacity=".28"') for t in [q*pi/2.5+.3 for q in range(5)]) if z > 14 else ""
    return g(g(form.replace("#000", "#1B2440"), 7, 10, 1, 0, 'opacity=".2"') + form.replace("#000", d) + in_form(form, kreis(-r*.16, -r*.16, r*1.06, f)) + lo + kreis(2, 3, m*1.5, "#1B2440", 'opacity=".25"') + kreis(0, 0, m*1.5, nabe) + kreis(0, 0, m*.55, NACHT), x, y)

@bild("fasern-faeden", (46, 0, 540, 540))
def fasern():
    d, v = verlauf([(0, "#A9DDF0", 1), (1, "#F2F6DA", 1)]); o = d + rect(0, 0, B, H, v) + sonne(792, 96, 46) + wolke(120, 84, .9) + wolke(560, 66, .7)
    o += huegel(300, "#CFE39A", 34, 1) + laubbaum(700, 296, .56) + laubbaum(764, 300, .44) + laubbaum(40, 316, .6) + huegel(368, "#A9CF72", 26, 3) + "".join(rect(x, 312+(x-560)*.03, 9, 52, HOLZ_H, 3) for x in range(560, 960, 66)) + linie("M556 330L960 342M556 348L960 360", HOLZ_H, 6)
    o += huegel(420, "#86BA58", 14, 2)
    # Schaf
    W, WD = "#FFFBF0", "#E9E2D2"
    o += schatten(320, 466, 190, 18, "#2F5A2A", .3) + "".join(rect(x, 380, 24, 86, c, 8) + rect(x-2, 450, 28, 18, NACHT_D, 6) for x, c in ((232, "#4A3D46"), (282, "#3A2F38"), (376, "#4A3D46"), (428, "#3A2F38")))
    ks = [(190, 300, 56), (206, 238, 58), (268, 200, 62), (344, 192, 62), (414, 214, 60), (456, 268, 58), (450, 334, 56), (394, 372, 52), (322, 382, 54), (250, 368, 54)]
    fo = "".join(kreis(*k, "#000") for k in ks) + ell(326, 290, 140, 100, "#000"); o += fo.replace("#000", W) + in_form(fo, pfad("M190 420C360 420 470 350 480 200H560V460H190Z", WD))
    o += "".join(linie(f"M{x} {y}c14 -20 44 -10 36 12c-6 16 -28 10 -24 -4", WD if x < 400 else "#CFC6B1", 6) for x, y in ((250, 250), (330, 236), (400, 270), (296, 316), (372, 330), (226, 318), (430, 330)))
    sa = pfad("M112 300C140 344 200 344 232 296L252 318C222 372 142 376 102 330Z", ROT); o += pfad("M196 338L226 326L246 408L206 414Z", ROT_D) + "".join(linie(f"M{210+q*9} 410l2 16", ROT_D, 5) for q in range(5)) + linie("M206 366L236 360M210 388L241 382", CREME, 7) + sa + in_form(sa, "".join(linie(f"M{x} {y}l{q} 40", CREME, 8) for x, y, q in ((132, 312, -10), (168, 322, 2), (206, 306, 14))))
    ko = pfad("M92 236C92 196 126 176 160 184C196 194 204 230 194 268C186 304 168 328 144 328C114 328 92 280 92 236Z", "#5B4A55")
    o += ell(214, 228, 40, 16, "#4A3D46", 24) + ell(76, 226, 38, 16, "#5B4A55", -22) + ell(78, 228, 24, 8, "#E8B5B0", -22) + halb(ko, 150) + "".join(kreis(*k, W) for k in ((112, 186, 24), (142, 170, 28), (174, 180, 24))) + kreis(120, 236, 9, "#FFF") + kreis(165, 238, 9, "#FFF") + kreis(118, 238, 5.5, "#1B1320") + kreis(163, 240, 5.5, "#1B1320") + linie("M130 292L142 300L154 292M142 300V308", "#E8B5B0", 5) + linie("M146 308C126 322 104 312 84 324", GRUEN_D, 5) + "".join(ell(80+cos(q*pi/3)*9, 326+sin(q*pi/3)*9, 7, 5, "#FFFFFF", q*60) for q in range(6)) + kreis(80, 326, 5, GELB)
    # vom Vlies zum Faden: Wollflocke, Handspindel, Knäuel
    o += pfad("M470 300C510 276 540 284 566 268C556 292 520 312 474 330Z", W) + pfad("M476 326C520 312 556 292 566 268C574 296 520 330 478 338Z", WD) + linie("M560 272C600 246 626 190 640 128", "#F7EBD0", 6) + linie("M560 276C602 250 630 192 643 130", "#D9C9A4", 2.5)
    o += schatten(640, 474, 96, 12, "#2F5A2A", .32) + rect(633, 100, 14, 366, HOLZ_H, 6) + rect(641, 100, 6, 366, HOLZ, 3) + linie("M640 100C640 84 656 84 656 96", HOLZ_H, 7) + poly(((633, 462), (647, 462), (640, 478)), HOLZ)
    sp = pfad("M640 176C676 210 700 290 692 372H588C580 290 604 210 640 176Z", "#F6E7C6"); o += sp + in_form(sp, "".join(linie(f"M580 {200+q*17}L700 {186+q*17}", "#D9BE8C" if q % 2 else "#FFFBF0", 5) for q in range(13)) + pfad("M656 160C684 220 690 300 672 380H720V160Z", "#7A4726", 'opacity=".25"')) + ell(640, 388, 84, 20, HOLZ_D) + ell(640, 378, 84, 20, HOLZ_H) + ell(640, 376, 56, 11, "#D9BE8C")
    o += linie("M690 366C740 396 760 470 700 494C640 516 560 480 500 500C470 510 440 512 420 506", "#C9AC78", 8) + linie("M690 364C740 394 760 468 700 491C640 513 560 477 500 497C470 507 440 509 420 503", "#F6E7C6", 5)
    o += knaeuel(380, 482, 44, "#F6E7C6", "#D9BE8C") + gras(640, 482, .7, "#5C9A45")
    # Baumwollzweig
    bw = lambda x, y, s, w: g("".join(blatt(0, 26, 58, 11, q, "#A0713F", "#7E5429") for q in (-160, -128, -90, -52, -20)) + kreis(-24, -2, 25, WD) + kreis(24, -2, 25, WD) + kreis(0, 14, 26, WD) + kreis(-24, -6, 24, "#FFF") + kreis(20, -8, 23, "#FFF") + kreis(0, -24, 25, "#FFF") + kreis(-2, 6, 24, "#FFF") + linie("M-6 -40V20M-30 -2H26", WD, 3.5), x, y, s, w)
    o += linie("M850 560C846 440 870 340 852 226", "#8A5A34", 11) + linie("M856 400C890 370 906 350 916 330M854 330C820 310 806 296 798 280", "#8A5A34", 8) + blatt(852, 460, 96, 28, -150) + blatt(856, 430, 100, 30, -14) + blatt(858, 300, 70, 20, -20) + bw(850, 204, 1.2, 4) + bw(920, 318, 1.04, 16) + bw(794, 268, .92, -14) + bw(872, 470, 1.05, 8)
    return o + gras(40, 540, 1.1, "#5C9A45") + gras(560, 546, 1, "#5C9A45") + gras(286, 548, .9, "#5C9A45")

@bild("knoten-flechten", (210, 0, 540, 540))
def knoten():
    o = rect(0, 0, B, H, "#B9A2DC") + pfad("M0 0H600L300 540H0Z", "#C7B4E6") + schein(480, 220, 360, "#FFFFFF", .28)
    o += rect(-10, 26, 980, 34, LILA_D, 0, 'opacity=".25"')
    # Kordel mit Überhandknoten links, Schleife rechts
    def kordel(x, y0, y1, f, d): return rect(x-9, y0, 18, y1-y0, f) + "".join(linie(f"M{x-8} {y+8}L{x+8} {y-3}", d, 4) for y in range(y0+8, y1, 13))
    o += rect(120, 40, 18, 440, LILA_D, 8, 'opacity=".2"') + kordel(110, 30, 214, CREME, "#D9B98A") + kordel(110, 262, 452, CREME, "#D9B98A")
    kn = lambda f, w: linie("M110 206C110 226 84 226 78 246C72 270 104 278 128 268C152 256 150 226 128 222C104 218 92 240 98 262", f, w)
    o += kn("#A98A5E", 25) + kn(CREME, 19) + linie("M110 278C110 268 122 262 118 248", "#A98A5E", 25) + linie("M110 290C110 270 122 262 118 248", CREME, 19) + "".join(linie(f"M{x} {y}l9 -9", "#D9B98A", 4) for x, y in ((78, 256), (92, 272), (118, 272), (138, 252), (134, 232), (110, 222), (88, 232))) + "".join(linie(f"M110 452Q{110+q*7} 474 {110+q*13} 496", c, 6) for q, c in ((-2, CREME), (-1, "#D9B98A"), (0, CREME), (1, "#D9B98A"), (2, CREME)))
    bs = pfad("M848 236C800 160 722 176 734 232C742 276 806 270 848 236Z", BLAU) + pfad("M848 236C806 208 764 206 752 232C762 256 806 254 848 236Z", BLAU_D) + pfad("M848 236C896 160 974 176 962 232C954 276 890 270 848 236Z", BLAU) + pfad("M848 236C890 208 932 206 944 232C934 256 890 254 848 236Z", BLAU_D) + pfad("M840 240C820 310 790 370 764 410L790 414L800 432C830 390 854 320 858 244Z", BLAU) + pfad("M856 240C872 310 900 370 930 400L902 410L898 430C864 390 842 320 838 244Z", "#4A77D0") + rect(824, 212, 48, 48, BLAU_H, 14) + pfad("M850 212H858C868 212 872 218 872 226V246C872 254 868 260 858 260H850Z", BLAU)
    o += g(bs, 8, 14, 1, 0, 'opacity=".18"').replace(BLAU_H, LILA_D).replace(BLAU_D, LILA_D).replace(BLAU, LILA_D).replace("#4A77D0", LILA_D) + rect(841, 30, 14, 190, BLAU) + rect(849, 30, 6, 190, BLAU_D) + bs
    # Dreierzopf: Jeder Strang wandert von außen in die Mitte, abwechselnd von links und rechts
    FA = ((ROT, ROT_D, ROT_H), (GELB, GELB_D, GELB_H), (TUERKIS, TUERKIS_D, "#63BDB7")); A, br, k, T1 = 62, 60, 56, 2*pi
    P = lambda i, t: (480+A*sin(t+2*pi*i/3), 40+t*k)
    bez = lambda a, b, c, d: [tuple((1-t)**3*a[q]+3*(1-t)**2*t*b[q]+3*(1-t)*t*t*c[q]+t**3*d[q] for q in (0, 1)) for t in [n/12 for n in range(1, 13)]]
    punkte = []
    for i in range(3):
        l = [P(i, T1*n/34) for n in range(35)]; x, y = l[-1]; dx = A*cos(T1+2*pi*i/3)/k*40; z = {2: (288, 470), 0: (480, 600), 1: (672, 470)}[i]
        l += bez((x, y), (x+dx, y+40), (z[0]+(480-z[0])*.3, z[1]-46), z) + ([(z[0]+(-10 if i == 2 else 10), 510), (z[0]+(-14 if i == 2 else 14), 600)] if i != 0 else [])
        punkte.append(l)
    def versetzt(l, v):
        o_ = []
        for n, (x, y) in enumerate(l):
            (x0, y0), (x1, y1) = l[max(0, n-1)], l[min(len(l)-1, n+1)]; q = math.hypot(x1-x0, y1-y0) or 1; o_.append((x-(y1-y0)/q*v, y+(x1-x0)/q*v))
        return o_
    zug = lambda l: "M" + "L".join(f"{x:.1f} {y:.1f}" for x, y in l)
    def strang(l, i):
        f, dd, fh = FA[i]; q = lambda v, c, w, e="": f'<path d="{zug(versetzt(l, v) if v else l)}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linejoin="round" {e}/>'
        return q(0, dd, br+7) + q(0, f, br) + q(20, fh, 6, 'opacity=".85"') + q(4, dd, 3.5, 'opacity=".7"') + q(-13, dd, 3.5, 'opacity=".7"') + q(-25, dd, 11, 'opacity=".55"')
    zo = "".join(strang(punkte[i], i) for i in range(3))
    # An jeder Kreuzung den Strang nach oben holen, der dort oben liegt
    for i, j in ((0, 1), (0, 2), (1, 2)):
        for n in range(-1, 6):
            t = (pi*(1+2*n)-2*pi*(i+j)/3)/2
            if not -.2 < t < T1+.3: continue
            ob_, un_ = (i, j) if sin(2*(t+2*pi*i/3)) > 0 else (j, i)
            if ob_ > un_: continue
            st = lambda w, r: [q for q in punkte[w] if abs(q[1]-(40+t*k)) < r]
            u = st(un_, 72); zo += in_form(poly(versetzt(u, br/2+5)+versetzt(u, -br/2-5)[::-1], "#000"), strang(st(ob_, 110), ob_))
    hi, vo = griff(3, (GRUEN, GRUEN_D), -40); h2, v2 = griff(0, (ORANGE, ORANGE_D), -40)
    o += ell(492, 300, 130, 260, LILA_D, 0, 'opacity=".13"') + g(hi, 262, 462, .95, 6) + g(h2, 700, 462, -.95, -6) + zo + g(vo, 262, 462, .95, 6) + g(v2, 700, 462, -.95, -6)
    # Holzstab, an dem alles hängt
    o += rect(-10, 16, 980, 32, HOLZ) + rect(-10, 16, 980, 10, HOLZ_H) + rect(-10, 38, 980, 10, HOLZ_D) + rect(94, 10, 32, 44, CREME, 8) + rect(112, 10, 14, 44, "#D9B98A", 7) + rect(836, 10, 26, 44, BLAU, 8) + rect(850, 10, 12, 44, BLAU_D, 6) + "".join(rect(x, 8, 46, 50, f, 12) + rect(x+30, 8, 16, 50, dd, 8) for x, (f, dd, _) in zip((406, 457, 508), FA))
    return o + licht(330, -60, a=.16)

@bild("naehen-sticken", (150, 0, 540, 540))
def naehen():
    o = rect(0, 0, B, H, "#4A72B8") + "".join(linie(f"M{-300+q*22} 560L{260+q*22} -20", "#5580C6", 3) for q in range(58)) + pfad("M0 0H520L240 540H0Z", "#FFFFFF", 'opacity=".07"')
    o += linie("M-10 34H970M-10 508H970", "#2F4F8E", 6, 'opacity=".5" transform="translate(2 6)"') + linie("M-10 34H970M-10 508H970", GELB, 6, 'stroke-dasharray="26 16"')
    # Stickrahmen mit Stoff
    cx, cy, R = 410, 272, 222
    o += kreis(cx+14, cy+20, R+14, "#1E3566", 'opacity=".45"') + rect(cx-34, cy-R-40, 68, 40, HOLZ_D, 6) + rect(cx-34, cy-R-40, 68, 16, HOLZ, 6) + rect(cx-58, cy-R-30, 116, 12, METALL_D, 6) + kreis(cx+62, cy-R-24, 15, GELB) + rect(cx+58, cy-R-38, 7, 28, GELB_D, 2)
    o += kreis(cx, cy, R+14, HOLZ_D) + in_form(kreis(cx, cy, R+14, "#000"), kreis(cx-10, cy-10, R+14, HOLZ_H)) + kreis(cx, cy, R-8, HOLZ_D) + kreis(cx, cy, R-14, "#FFF8E8") + raster(kreis(cx, cy, R-14, "#000"), "#E6D9BC", 20, 2, cx-330, cy-330)
    o += in_form(kreis(cx, cy, R-14, "#000"), pfad(f"M{cx-240} {cy-240}H{cx+240}V{cy-160}C{cx} {cy-230} {cx-170} {cy-120} {cx-190} {cy+160}H{cx-240}Z", "#B08A5A", 'opacity=".25"'))
    # Kreuzstich nach Zählmuster, unten ist die Blüte noch nicht fertig
    M = ["......RRR........", ".....RHHRR.......", ".....RHRRR.......", "..RRRRRRRRRRR....", ".RHHRRYYYRRHRR...", ".RHRRYYOYYRRRR...", ".RRRRYOOOYRRRR...", "..RRRYYOYYRRR....", "....RRYYYRR......", "...RHHRGRRRR.....", "...RHRRGRRRR.....", "....RRRGRRR......", ".......G...GG....", "..GG...G..GGDG...", ".GGDG..G.GGDG....", "..GGDG.GGGGG.....", "...GGGGGG........", ".......G.........", ".......G........."]
    F = {"R": ROT, "H": ROT_H, "Y": GELB, "O": ORANGE, "G": GRUEN, "D": GRUEN_D}; a = 20; x0, y0 = cx-150, cy-188
    for q, c in F.items():
        zu = [(x0+i*a, y0+j*a) for j, z in enumerate(M) for i, w in enumerate(z) if w == q]
        o += linie("".join(f"M{x+4} {y+17}l13 -13" for x, y in zu), "#5F3522", 6, 'opacity=".22" transform="translate(2 3)"') + linie("".join(f"M{x+4} {y+4}l12 12" for x, y in zu), c, 6.5, 'opacity=".78"') + linie("".join(f"M{x+4} {y+16}l12 -12" for x, y in zu), c, 6.5)
    # eine gestickte Biene fliegt vorbei
    o += linie("M596 262C572 236 560 214 548 186", NACHT, 4, 'stroke-dasharray="7 9"') + g(ell(-6, -20, 15, 9, BLAU_H, 60) + ell(12, -18, 15, 9, "#C9DDFD", 110) + ell(0, 0, 24, 15, GELB) + in_form(ell(0, 0, 24, 15, "#000"), rect(-9, -20, 7, 40, NACHT) + rect(5, -20, 7, 40, NACHT)) + kreis(-22, -2, 9, NACHT) + linie("M-28 -9L-36 -16", NACHT, 3), 536, 164, 1, 40)
    # Nadel mit rotem Faden kommt gerade aus dem Stoff
    fa = f"M{x0+14*a+4} {y0+9*a+4}C640 250 700 330 640 390C600 430 560 380 620 340C700 290 800 420 842 300C860 240 830 196 800 176"
    o += linie(fa, "#1E3566", 7, 'opacity=".3" transform="translate(6 12)"') + linie(fa, ROT, 7) + linie(fa, ROT_H, 2, 'transform="translate(-1 -2)"')
    na = pfad("M0 0C40 -9 170 -12 220 -10C236 -8 236 8 220 10C170 12 40 9 0 0ZM176 0C186 6 210 6 220 0C210 -6 186 -6 176 0Z", METALL, 'fill-rule="evenodd"') + pfad("M0 0C40 9 170 12 220 10C228 9 232 4 232 0H220C210 6 186 6 176 0Z", "#A9B5BF")
    o += g(poly(((0, 0), (220, -10), (220, 10)), "#1E3566"), 640, 78, .9, 28, 'opacity=".28"') + g(na, 632, 62, 1, 28) + linie("M800 176C806 160 812 152 820 154", ROT, 7)
    # Knopf mit vier Löchern, Flicken mit Schlingstich
    o += kreis(806, 424, 52, "#1E3566", 'opacity=".4"') + kreis(798, 414, 52, GELB_D) + kreis(795, 411, 48, GELB) + f'<circle cx="796" cy="412" r="37" fill="none" stroke="{GELB_D}" stroke-width="5"/>' + "".join(kreis(x, y, 7, "#7A4A12") for x in (782, 810) for y in (398, 426)) + linie("M782 398L810 426M810 398L782 426", CREME, 7) + linie("M762 384A44 44 0 0 1 790 368", GELB_H, 6)
    he = "M70 420C30 388 20 350 46 332C62 322 76 332 82 346C90 332 108 326 122 338C144 360 122 398 70 420Z"; o += g(pfad(he, "#1E3566", 'opacity=".35" transform="translate(6 9)"') + pfad(he, TUERKIS) + linie("M66 408C38 384 34 354 50 344C62 338 74 348 82 364C92 346 106 340 116 350C128 368 108 392 70 408", CREME, 4, 'stroke-dasharray="9 8"'), 28, 40, 1.05, 0)
    return o + licht(480, -60, a=.14)

@bild("holz-baum-brett", (110, 0, 540, 540))
def holz():
    d, v = verlauf([(0, "#CFE7C8", 1), (1, "#F7EBC6", 1)]); o = d + rect(0, 0, B, H, v) + schein(620, 130, 320, "#FFF6CF", .9)
    st = lambda x, b, f, dd: rect(x, -20, b, 400, f) + rect(x+b*.62, -20, b*.38, 400, dd)
    o += "".join(st(x, b, "#AFCBA2", "#A0BE94") for x, b in ((70, 26), (190, 20), (420, 24), (560, 20), (690, 28), (900, 22))) + pfad("M0 310C300 286 640 300 960 280V400H0Z", "#9CC287")
    o += "".join(tanne(x, 330, s, "#6FA977", "#5C9768") for x, s in ((130, 1.1), (520, 1.2), (640, .9), (820, 1.3), (930, 1))) + st(10, 66, "#8A6348", "#6E4B35") + st(738, 54, "#8A6348", "#6E4B35") + "".join(linie(f"M{x} {y}q-6 26 2 52", "#5F402D", 4) for x, y in ((28, 40), (44, 120), (24, 200), (754, 60), (768, 160), (750, 230)))
    o += pfad("M0 352C260 330 660 350 960 330V540H0Z", "#6FA356") + pfad("M0 440C300 420 640 450 960 424V540H0Z", "#5A8F48")
    # Specht am Stamm
    o += g(pfad("M10 60L22 104L34 58Z", NACHT_D) + pfad("M-8 -26C-22 10 -6 56 20 62C40 52 40 0 24 -30Z", NACHT) + pfad("M-8 -26C-22 10 -10 40 4 50C10 20 8 -6 2 -28Z", CREME) + pfad("M2 40C12 52 24 58 30 56C34 48 34 42 32 36Z", ROT) + kreis(4, -40, 20, CREME) + pfad("M-14 -48C-8 -66 20 -66 24 -40C16 -30 14 -46 -14 -48Z", NACHT) + pfad("M8 -61C22 -60 26 -44 22 -32L12 -44Z", ROT) + poly(((-14, -44), (-40, -36), (-13, -33)), "#4A4F5C") + kreis(-2, -43, 3.5, NACHT_D) + linie("M20 -8L30 24M14 2L26 36", CREME, 5) + linie("M-6 26L-20 30M-4 34L-18 40", "#7D8A97", 4), 834, 190, 1.05)
    # Der Stamm: Stirnseite mit Jahresringen, dahinter die Rinde
    cx, cy, R = 300, 326, 158; ri = lambda r, s=0: "M" + "L".join(f"{cx+r*(1+.028*sin(3*t+s)+.018*sin(5*t))*cos(t):.0f} {cy+r*(1+.028*sin(3*t+s)+.018*sin(5*t))*sin(t):.0f}" for t in [q*pi/36 for q in range(72)]) + "Z"
    o += schatten(500, 486, 420, 22, "#24461F", .4)
    ro = pfad(f"M{cx} {cy-R}C520 {cy-R+6} 700 {cy-R+44} 846 {cy-R+58}C890 270 890 400 846 436C700 456 520 482 {cx} {cy+R}Z", "#8A5A3C"); o += ro + in_form(ro, pfad(f"M{cx} {cy+30}C520 {cy+30} 700 {cy+30} 900 {cy+20}V520H{cx}Z", BRAUN_D) + pfad(f"M{cx} 160C520 168 700 206 900 220V240C700 232 520 206 {cx} 200Z", "#A87350") + "".join(linie(f"M{x} {y}C{x+50} {y-8+q%3*6} {x+90} {y+8} {x+140} {y+2}", "#5A3522", 7) for q, (x, y) in enumerate(((470, 226), (600, 262), (480, 290), (690, 300), (500, 348), (640, 376), (480, 420), (720, 400), (740, 246))))) + pfad("M700 206C730 190 744 160 740 130L764 128C772 160 766 196 750 218Z", "#8A5A3C") + ell(752, 128, 12, 6, HOLZ_H)
    o += pfad(ri(R+2), BRAUN_D) + pfad(ri(R-14), "#F4CF96") + in_form(pfad(ri(R-14), "#000"), pfad(f"M{cx+40} 140C{cx+100} 260 {cx+80} 400 {cx-20} 500H500V140Z", "#E3B273", 'opacity=".55"'))
    o += "".join(pfad(ri(r, r*.01), "none", f'stroke="#C98F55" stroke-width="{w}"') for r, w in ((126, 4), (112, 6), (97, 4), (84, 5), (70, 4), (57, 6), (43, 4), (30, 5), (17, 4))) + pfad(ri(9), "#A5672F") + pfad(f"M{cx+10} {cy+4}L{cx+138} {cy+46}L{cx+12} {cy+16}Z", "#8A5030") + linie(f"M{cx-8} {cy-12}L{cx-46} {cy-84}", "#A5672F", 4)
    # frisch gesägte Bretter
    brt = lambda x, y, l, f, fo, dd, w: g(rect(4, 12, l-4, 20, "#5F3522", 2, 'opacity=".4"') + poly(((0, 0), (34, -26), (l+34, -26), (l, 0)), f) + rect(0, 0, l, 24, fo) + poly(((l, 0), (l+34, -26), (l+34, -4), (l, 24)), dd) + linie(f"M30 -10C{l*.3} -18 {l*.6} -4 {l} -14", "#E3B273", 4) + linie(f"M14 12H{l*.4}M{l*.5} 9H{l*.86}", "#DDA968", 3.5), x, y, 1, w)
    o += schatten(730, 522, 250, 14, "#24461F", .4) + brt(520, 496, 400, "#FCE3B4", "#EFC68A", HOLZ, 0) + brt(546, 462, 380, "#FBDDA8", "#E9BC7C", HOLZ, 0) + brt(506, 430, 390, "#FFE9C2", "#F1C88F", HOLZ, -2)
    o += koerner(["#FBE3B8", "#F1C88F", "#E3B273"], 40, 60, 560, 494, 530, 4, (3, 8)) + g("".join((kreis(0, -34, 26, ROT), in_form(kreis(0, -34, 26, "#000"), rect(-40, -26, 80, 40, "#5A8F48")), pfad("M-10 -28H10L13 0H-13Z", CREME), pfad("M3 -28H10L13 0H5Z", SAND), kreis(-12, -46, 5, "#FFF"), kreis(6, -50, 4, "#FFF"), kreis(12, -36, 4, "#FFF"))), 74, 498, 1) + gras(30, 530, .9, "#3F7434") + gras(446, 540, .8, "#3F7434")
    return o + licht(480, -80, a=.34, breit=200)

@bild("bohren-nageln-leimen", (244, 0, 540, 540))
def bohren():
    o = rect(0, 0, B, H, "#3E5C94") + pfad("M0 0H600L300 540H0Z", "#4A6AA6") + "".join(rect(0, y, B, 4, "#375287") for y in (120, 250)) + schein(420, 250, 330, "#FFE9B0", .3)
    # Tischbohrmaschine
    o += schatten(150, 398, 170, 14, NACHT_D, .45) + rect(26, 366, 236, 30, TUERKIS_D, 8) + rect(26, 366, 236, 10, TUERKIS, 5) + rect(58, 60, 30, 310, METALL) + rect(74, 60, 14, 310, METALL_D) + rect(50, 300, 180, 18, TUERKIS_D, 6) + rect(50, 300, 180, 7, TUERKIS, 4)
    o += rect(24, 34, 218, 122, TUERKIS, 24) + pfad("M24 110H242V132C242 146 232 156 218 156H48C34 156 24 146 24 132Z", TUERKIS_D) + rect(44, 52, 80, 14, "#63BDB7", 7) + kreis(214, 74, 11, ROT) + kreis(214, 74, 6, ROT_H) + rect(170, 156, 40, 44, METALL_D, 5) + rect(192, 156, 18, 44, "#9AA6B2", 5) + poly(((174, 200), (206, 200), (200, 222), (180, 222)), "#7D8A97") + rect(185, 222, 10, 56, METALL) + "".join(linie(f"M185 {230+q*11}L195 {225+q*11}", "#7D8A97", 3) for q in range(5)) + poly(((185, 278), (195, 278), (190, 288)), "#7D8A97") + rect(140, 282, 106, 18, HOLZ_H, 2)
    o += kreis(140, 116, 20, "#7D8A97") + "".join(linie(f"M140 116L{r_(140+66*cos(a))} {r_(116+66*sin(a))}", METALL_D, 7) + kreis(140+66*cos(a), 116+66*sin(a), 11, ROT) for a in (.5, 2.6, 4.7)) + kreis(140, 116, 11, METALL)
    # Leimflasche mit Tropfen
    o += rect(0, 392, B, 148, "#8C5733") + schatten(860, 404, 66, 10, "#3A1712", .4) + halb(pfad("M812 400V246C812 222 830 214 846 206V188H874V206C890 214 908 222 908 246V400C908 404 904 408 898 408H822C816 408 812 404 812 400Z", "#FFFDF6"), 872, deck=.16) + rect(812, 268, 96, 92, GELB) + rect(872, 268, 36, 92, GELB_D) + poly(((846, 190), (874, 190), (866, 142), (854, 142)), ROT) + poly(((862, 190), (874, 190), (866, 142), (861, 142)), ROT_D) + pfad("M860 290C876 312 884 322 884 332A24 24 0 0 1 836 332C836 322 844 312 860 290Z", "#FFFDF6")
    # Werkstück: zwei Bretter
    o += rect(0, 392, B, 10, "#A56B42") + poly(((236, 404), (300, 366), (990, 366), (960, 404)), "#FCE6C0") + rect(236, 404, 740, 52, "#F1C88F") + rect(236, 456, 740, 52, "#DDA968") + rect(236, 452, 740, 6, "#FFFDF6") + "".join(ell(x, 459, 8, 7, "#FFFDF6") for x in (318, 520, 742)) + rect(236, 508, 740, 16, "#3A1712", 0, 'opacity=".35"') + linie("M260 430C420 420 600 440 940 426M260 484C460 474 640 494 940 478M330 384C480 376 700 392 940 380", "#E0B073", 4)
    # Nägel: zwei sitzen, einer wird getroffen
    na = lambda x, y, l: rect(x-5, y, 10, l, "#AEB9C4") + rect(x+1, y, 4, l, "#8592A0") + rect(x-16, y-9, 32, 10, METALL, 4) + rect(x+3, y-9, 13, 10, METALL_D, 3)
    o += ell(300, 388, 16, 5, "#C98F55") + ell(298, 385, 15, 5, METALL) + ell(740, 388, 16, 5, "#C98F55") + ell(738, 385, 15, 5, METALL) + ell(452, 388, 30, 6, "#A5672F", 0, 'opacity=".5"') + na(438, 296, 92)
    o += "".join(poly(((438+cos(a)*62, 292+sin(a)*36), (438+cos(a+.09)*66, 292+sin(a+.09)*40), (438+cos(a)*l, 292+sin(a)*l*.72)), GELB) for a, l in ((2.6, 130), (3.0, 150), (2.2, 110), (.5, 120), (.12, 140), (.9, 104)))
    # Hammer, Bahn nach unten, Faust am Stielende
    ha = hammer(("#8A97A5", "#66737F"), (HOLZ_H, "#DDA968"), 250); o += g(hammer((NACHT_D,)*2, (NACHT_D,)*2, 250).replace("#B4BEC8", NACHT_D), 452, 214, 1.22, -98, 'opacity=".22"') + g(ha, 438, 200, 1.22, -98) + g(faust(2, (ROT, ROT_D), (250, -40)), 700, 163, 1.12, -8)
    # Schraube und Holzdübel vorn
    o += g(rect(0, -7, 66, 14, GELB_D) + "".join(linie(f"M{8+q*9} -9L{12+q*9} 9", "#A8690F", 4) for q in range(7)) + poly(((66, -7), (84, 0), (66, 7)), GELB_D) + poly(((-14, -16), (0, -7), (0, 7), (-14, 16)), GELB), 60, 486, 1, 12) + g(rect(0, -12, 74, 24, HOLZ_H, 8) + rect(0, 2, 74, 10, "#DDA968", 5) + linie("M10 -5H62M10 4H62", HOLZ, 2.5), 116, 446, 1, -16)
    return o + licht(330, -70, a=.18)

@bild("oberflaechen", (290, 0, 540, 540))
def oberflaechen():
    o = rect(0, 0, B, H, "#E9C79A") + pfad("M0 0H560L240 540H0Z", "#F0D3AA")
    # Zeitung als Unterlage, darauf das Brett
    o += g(rect(8, 12, 800, 600, F4, 0, 'opacity=".2"') + rect(0, 0, 800, 600, "#F5F0E4") + "".join(rect(40+(q % 4)*186, 26+(q//4)*34, 160, 8, "#D9D2C1", 3) for q in range(64)), 90, -20, 1, 7)
    br = rect(0, 0, 860, 292, "#000", 6); L, LD, LH = "#2F7FB8", "#20639A", "#6DB3DE"
    lk = "M-10 -10H470C500 20 452 44 486 72C512 98 462 122 492 150C520 176 468 196 498 224C522 250 470 270 494 302H-10Z"
    ma = "M-10 40C200 20 400 60 870 30M-10 84C240 70 420 110 870 78M-10 214C260 230 460 190 870 222M-10 258C220 246 520 274 870 252"
    ast = lambda f, f2: ell(660, 150, 60, 24, f) + ell(660, 150, 38, 13, f2) + ell(660, 150, 15, 5, "#8A5A30") + linie("M560 150C590 104 730 104 770 146M560 156C600 200 730 200 770 156", f, 6)
    p = rect(14, 20, 860, 292, F4, 6, 'opacity=".35"') + br.replace("#000", "#F6D29D") + in_form(br, linie(ma, "#E4B577", 6) + ast("#E4B577", "#CF9450") + pfad(lk, LD, 'transform="translate(5 5)"') + pfad(lk, L)
        + in_form(pfad(lk, "#000"), linie(ma, LD, 6) + ell(180, 146, 64, 24, LD) + ell(180, 146, 38, 13, "#184F7E") + linie("M70 146C110 96 250 96 296 142M70 152C110 200 250 200 296 152", LD, 6) + pfad("M60 -20H190L20 320H-110ZM240 -20H270L100 320H70Z", "#FFFFFF", 'opacity=".2"')) + rect(0, 284, 860, 8, "#7A4726", 0, 'opacity=".3"') + rect(0, 0, 860, 6, "#FFFFFF", 0, 'opacity=".4"'))
    # Pfotenabdrücke: Die Katze war schon da
    pf = lambda x, y, w: g(ell(0, 6, 11, 9, LH) + "".join(kreis(a, b, 4.8, LH) for a, b in ((-12, -5), (-5, -12), (5, -12), (12, -5))), x, y, 1, w)
    p += "".join(pf(x, y, w) for x, y, w in ((560, 236, 80), (604, 262, 96), (658, 238, 84), (704, 264, 96), (756, 240, 80), (802, 264, 94)))
    o += g(p, 52, 170, 1, -7)
    # Pinsel in der Hand, zieht die nasse Kante
    pi_ = pfad("M-8 6C-14 -30 0 -54 24 -56L96 -50V50L24 58C2 56 -12 38 -8 6Z", "#C98F55") + pfad("M-8 6C-14 -30 0 -54 24 -56L46 -54C30 -20 34 20 46 56L24 58C2 56 -12 38 -8 6Z", L) + "".join(linie(f"M{24+q%2*8} {-38+q*15}L94 {-34+q*13}", "#A5672F", 3) for q in range(6)) + rect(92, -56, 62, 112, METALL, 4) + rect(92, 14, 62, 42, METALL_D, 4) + "".join(kreis(x, y, 4, "#8592A0") for x in (104, 142) for y in (-40, 40)) + rect(92, -20, 62, 5, "#B7C1CA") + pfad("M154 -50C200 -48 210 -22 260 -20H400V20H260C210 22 200 48 154 50Z", ROT) + pfad("M154 14H400V20H260C210 22 200 48 154 50Z", ROT_D) + linie("M176 -34C204 -30 220 -12 260 -10H320", ROT_H, 7)
    o += g(pi_.replace("#C98F55", F4).replace(METALL_D, F4).replace(METALL, F4).replace(ROT_D, F4).replace(ROT_H, F4).replace(ROT, F4).replace(LD, F4).replace(L, F4), 556, 312, 1, -34, 'opacity=".2"') + g(pi_, 536, 286, 1, -34) + hand(748, 144, .98, 4, -14, (GELB, GELB_D))
    # Dose mit Lasur
    o += schatten(150, 502, 130, 18, F4, .4) + pfad("M44 372V478C44 506 246 506 246 478V372Z", METALL) + pfad("M190 372V498C226 494 246 488 246 478V372Z", METALL_D) + pfad("M44 400C44 428 246 428 246 400V458C246 486 44 486 44 458Z", GELB) + pfad("M190 420C226 416 246 410 246 400V458C246 468 226 474 190 478Z", GELB_D) + ell(145, 372, 101, 25, METALL_D) + ell(145, 372, 88, 19, LD) + ell(140, 370, 74, 13, L) + ell(112, 366, 26, 4, LH) + pfad("M200 386C214 392 226 390 230 382V436C230 448 214 448 214 436V414C214 404 200 404 200 396Z", L)
    return o + licht(300, -70, a=.26)

@bild("fahrzeugbau", (220, 0, 540, 540))
def fahrzeug():
    o = rect(0, 0, B, H, "#F9D98E") + pfad("M0 0H620L330 540H0Z", "#FCE4AA") + kreis(520, 230, 210, "#FFEFC6")
    # Zielbogen am Ende
    o += rect(0, 446, B, 94, F3) + rect(0, 446, B, 10, F1) + linie("M0 500C300 490 640 514 960 496", "#C28A56", 4)
    o += rect(786, 176, 14, 280, ROT) + rect(936, 176, 14, 280, ROT_D) + rect(776, 150, 184, 56, CREME, 6) + in_form(rect(776, 150, 184, 56, "#000", 6), "".join(rect(776+q*18.6, 150+r*18.6, 18.6, 18.6, NACHT) for q in range(10) for r in range(3) if (q+r) % 2))
    # Rampe auf Büchern, 18 Grad
    al = 18*pi/180; ram = lambda t: (40+t*cos(al), 210+t*sin(al))
    o += schatten(130, 456, 170, 14, F4, .35) + "".join(rect(x, y, b, 46, f, 6) + rect(x, y+32, b, 14, dd, 5) + rect(x+20, y, 12, 46, dd) + rect(x+b-44, y, 12, 46, dd) for x, y, b, f, dd in ((6, 408, 250, TUERKIS, TUERKIS_D), (22, 360, 214, ROT, ROT_D), (0, 312, 190, BLAU, BLAU_D), (20, 266, 130, LILA_H, LILA)))
    rp = lambda n: g(rect(-120, 0, 900, 24, HOLZ_H, 4) + rect(-120, 15, 900, 9, HOLZ, 3) + "".join(linie(f"M{q*150-90} 7h90", "#E0B073", 3) for q in range(6)), 40, 210, 1, 18)
    o += poly(((230, 296), (786, 456), (230, 456)), F4, 'opacity=".12"') + rp(0) + poly(((779, 450), (812, 460), (770, 460)), HOLZ_H)
    # Auto, Räder stehen genau auf der Rampe
    rad = lambda x: kreis(x+5, -42+4, 46, NACHT_D) + kreis(x, -46, 46, NACHT) + kreis(x, -46, 34, HOLZ) + in_form(kreis(x, -46, 34, "#000"), kreis(x-6, -52, 34, HOLZ_H)) + "".join(f'<circle cx="{x}" cy="-46" r="{r}" fill="none" stroke="#DDA968" stroke-width="3"/>' for r in (24, 16)) + kreis(x, -46, 9, METALL_D) + kreis(x-2, -48, 5, METALL) + linie(f"M{x-7} -30L{x+7} -32", ROT, 6)
    # kleiner Bär am Steuer
    ba = kreis(-22, -52, 13, "#A9683F") + kreis(24, -52, 13, "#8A5030") + kreis(-22, -52, 6, "#E3A97C") + rect(-30, 0, 62, 60, TUERKIS, 18) + rect(8, 0, 24, 60, TUERKIS_D, 12) + halb(ell(1, -26, 36, 33, "#A9683F"), 14) + ell(10, -16, 17, 13, "#F1C88F") + ell(16, -21, 7, 5, NACHT) + kreis(-6, -35, 4, NACHT) + kreis(21, -37, 4, NACHT) + linie("M8 -10Q15 -4 22 -11", "#6B3A22", 3.5) + pfad("M-36 -34C-34 -72 36 -72 38 -34C20 -44 -18 -44 -36 -34Z", ROT) + pfad("M12 -62C34 -60 38 -46 38 -34C30 -38 24 -40 18 -41Z", ROT_D) + linie("M-36 -30C-62 -34 -78 -20 -100 -32M-36 -24C-60 -20 -72 -4 -94 -10", GELB, 11)
    ka = pfad("M-176 -44C-180 -86 -172 -112 -150 -116L-60 -118C-52 -90 40 -86 56 -118L70 -122C120 -120 176 -104 184 -76C188 -60 186 -50 182 -44Z", ROT)
    au = g(ba, -4, -150, 1.12) + ka + in_form(ka, pfad("M-190 -70C-60 -56 80 -56 200 -76V-30H-190Z", ROT_D)) + linie("M-160 -100L-76 -104", ROT_H, 8) + linie("M74 -108C110 -106 140 -98 160 -88", ROT_H, 7) + poly(((56, -120), (76, -166), (86, -164), (72, -120)), "#CFEFF3") + linie("M50 -150L38 -124", NACHT, 8) + ell(48, -154, 7, 20, NACHT, 24) + kreis(6, -82, 24, CREME) + wort("7", 6, -70, 36, NACHT) + ell(178, -78, 10, 14, GELB_H) + rect(-186, -52, 376, 14, HOLZ, 6) + rect(-186, -52, 376, 6, HOLZ_H, 4) + rad(-112) + rad(118)
    x, y = ram(388); o += g(ell(0, 0, 190, 9, F4, 0, 'opacity=".35"') + au, x, y, 1.03, 18)
    # Fahrtwind und Staub
    o += "".join(linie(f"M{x} {y}l{l*cos(al):.0f} {l*sin(al):.0f}", "#FFFFFF", w, 'opacity=".9"') for x, y, l, w in ((60, 118, 110, 9), (20, 156, 90, 7), (104, 78, 70, 6), (30, 196, 56, 6)))
    o += "".join(kreis(x, y, r, "#FFFFFF", 'opacity=".85"') for x, y, r in ((176, 222, 20), (150, 206, 15), (128, 214, 11), (200, 238, 14)))
    # Kegel, Schnecke im Ziel
    o += "".join(schatten(x+4, 524, 36, 6, F4, .35) + poly(((x-26, 524), (x-6, 462), (x+6, 462), (x+26, 524)), ORANGE) + poly(((x+4, 462), (x+6, 462), (x+26, 524), (x+10, 524)), ORANGE_D) + poly(((x-17, 497), (x-12, 480), (x+12, 480), (x+17, 497)), CREME) + rect(x-34, 520, 68, 8, ORANGE_D, 3) for x in (330, 700))
    o += g(pfad("M-52 0C-56 -14 -40 -18 -30 -14H40C62 -14 66 -34 60 -48C80 -46 86 0 52 0Z", "#EDC79A") + linie("M62 -44L58 -66M72 -42L78 -62", "#EDC79A", 5) + kreis(2, -32, 32, LILA_H) + linie("M2 -32C8 -40 18 -30 8 -20C-6 -12 -22 -26 -12 -44C0 -60 30 -52 28 -28", LILA, 6) + kreis(68, -36, 3, NACHT), 868, 500, .9)
    return o + licht(420, -60, "#FFFDF0", .26)

@bild("foerdertechnik", (236, 0, 540, 540))
def kran():
    d, v = verlauf([(0, "#F2795B", 1), (.55, "#FBB36B", 1), (1, "#FFE0A3", 1)]); o = d + rect(0, 0, B, H, v) + schein(300, 300, 330, "#FFF0B8", .9) + kreis(300, 300, 84, "#FFF1C4")
    o += wolke(140, 110, .9, "#FFD9BD", .75) + wolke(840, 70, .8, "#FFD9BD", .7)
    # Stadt aus Bauklötzen im Gegenlicht
    o += "".join(rect(x, y, b, 470-y, f) + rect(x+b*.7, y, b*.3, 470-y, "#8A3B52", 0, 'opacity=".22"') + "".join(rect(x+12+q*24, y+16+r*30, 11, 15, "#FFE3A3", 2) for q in range(int((b-14)/24)) for r in range(int((440-y)/30)) if (q*7+r*5+x) % 3) for x, y, b, f in ((-10, 330, 86, "#D9705F"), (80, 280, 74, "#C9605C"), (160, 352, 90, "#D9705F"), (330, 368, 80, "#D9705F"), (790, 316, 80, "#C9605C"), (876, 268, 96, "#D9705F"))) + poly(((80, 280), (117, 236), (154, 280)), "#A84A55") + poly(((876, 268), (924, 220), (972, 268)), "#A84A55")
    o += rect(0, 456, B, 84, "#7A4A5C") + rect(0, 456, B, 10, "#9A6470")
    # Turm und Ausleger aus Lochleisten
    def gitter(x0, y0, x1, y1, b, n, f, dd):
        l = math.hypot(x1-x0, y1-y0); nx, ny = -(y1-y0)/l*b/2, (x1-x0)/l*b/2; q = lambda t, s_: (x0+(x1-x0)*t+nx*s_, y0+(y1-y0)*t+ny*s_); o_ = ""
        for k in range(n): a, c, e_ = q(k/n, -1), q((k+.5)/n, 1), q((k+1)/n, -1); o_ += linie(f"M{r_(a[0])} {r_(a[1])}L{r_(c[0])} {r_(c[1])}L{r_(e_[0])} {r_(e_[1])}", dd, 8)
        return o_ + leiste(*q(0, 1), *q(1, 1), f, dd, 20, 26) + leiste(*q(0, -1), *q(1, -1), f, dd, 20, 26)
    Y = 118
    o += schatten(650, 476, 170, 16, "#3B1B33", .5) + linie("M640 48L812 100M640 48L400 100", "#5B2F45", 6)
    # Seil: Trommel → Umlenkrolle im Turm → Rolle an der Spitze → Haken
    o += gitter(642, 400, 642, 66, 58, 5, GELB, GELB_D) + gitter(846, Y+4, 372, Y+4, 44, 8, GELB, GELB_D)
    o += rect(800, 126, 92, 74, "#6B7682", 6) + rect(864, 126, 28, 74, "#525C68", 6) + rect(800, 158, 92, 7, "#525C68")
    # Führerhaus
    o += rect(588, 146, 108, 92, ROT, 12) + rect(672, 146, 24, 92, ROT_D, 10) + rect(600, 158, 62, 46, "#CFEFF3", 6) + pfad("M610 158H632L612 204H600V186Z", "#FFFFFF", 'opacity=".7"') + rect(580, 138, 124, 14, NACHT, 6)
    # Fuß mit Seilwinde, Kurbel und Sperrklinke
    o += rect(520, 392, 250, 74, TUERKIS, 10) + rect(520, 432, 250, 34, TUERKIS_D, 8) + "".join(schraube(x, 412, 9) for x in (540, 750))
    T = (642, 352); se = "#4A2A2A"
    # Das Seil läuft links von der Trommel hoch, über beide Rollen, dann senkrecht zum Haken
    o += linie(f"M{T[0]-24} {T[1]}L620 96", se, 5) + linie("M642 74L372 74", se, 5)
    rolle = lambda x, y, r: kreis(x+3, y+5, r+4, "#3B1B33", 'opacity=".25"') + kreis(x, y, r+3, "#9AA6B2") + kreis(x-1, y-1, r-3, METALL) + "".join(kreis(x+cos(a)*r*.52, y+sin(a)*r*.52, r*.17, "#9AA6B2") for a in (0, pi/2, pi, 3*pi/2)) + kreis(x, y, r*.24, NACHT)
    o += rect(364, 92, 16, 40, NACHT, 4) + rect(634, 90, 16, 40, NACHT, 4) + rolle(642, 96, 22) + rolle(372, 96, 22)
    o += linie("M620 98A22 22 0 0 1 642 74M372 74A22 22 0 0 0 350 96V262", se, 5)
    tr = zahnrad(*T, 16, 8.4, ROT_H, ROT_D, 0) + kreis(*T, 34, HOLZ_D) + kreis(T[0]-2, T[1]-2, 30, HOLZ_H) + "".join(f'<circle cx="{T[0]}" cy="{T[1]}" r="{r}" fill="none" stroke="{se}" stroke-width="3.500"/>' for r in (26, 20, 14)) + linie(f"M{T[0]} {T[1]}L{T[0]+58} {T[1]+34}", METALL_D, 13) + linie(f"M{T[0]} {T[1]-2}L{T[0]+56} {T[1]+31}", METALL, 6) + kreis(T[0]+60, T[1]+34, 16, ROT_D) + kreis(T[0]+57, T[1]+31, 13, ROT) + kreis(*T, 9, NACHT)
    o += tr + linie("M748 330L712 340", BLAU_D, 15) + linie("M748 327L714 337", BLAU, 9) + rect(740, 322, 16, 74, HOLZ_D, 4) + schraube(748, 330, 9)
    # Haken und Kiste mit Äpfeln
    o += rect(334, 254, 32, 32, ROT, 8) + rect(354, 254, 12, 32, ROT_D, 6) + linie("M350 286V298A13 13 0 1 1 337 311", "#5D6975", 8) + linie("M350 322L262 372M350 322L438 372", se, 5)
    o += "".join(kreis(x, y, 27, ROT_D) + in_form(kreis(x, y, 27, "#000"), kreis(x-6, y-5, 26, ROT)) + ell(x-10, y-11, 7, 4, "#FFFFFF", -30, 'opacity=".5"') + linie(f"M{x} {y-24}q2 -10 8 -13", BRAUN_D, 4) for x, y in ((290, 362), (404, 364), (346, 354))) + blatt(354, 326, 26, 7, -14)
    o += rect(250, 366, 200, 86, HOLZ_D, 5) + "".join(rect(250, 366+q*30, 200, 26, HOLZ_H, 3) + rect(250, 384+q*30, 200, 8, HOLZ, 3) for q in range(3)) + rect(250, 362, 22, 94, HOLZ, 3) + rect(428, 362, 22, 94, HOLZ_D, 3) + "".join(kreis(x, y, 3, BRAUN_D) for x in (261, 439) for y in (378, 408, 438))
    o += ell(350, 500, 104, 11, "#3B1B33", 0, 'opacity=".38"')
    # Eine Holzfigur mit Helm weist ein, ein Vogel sitzt auf dem Ausleger
    fi = schatten(0, 4, 36, 6, "#3B1B33", .4) + pfad("M-24 0C-28 -50 -18 -66 0 -66S28 -50 24 0Z", BLAU) + pfad("M6 -66C22 -62 28 -46 24 0H8Z", BLAU_D) + linie("M-20 -46L-44 -84", BLAU, 13) + linie("M20 -46L46 -78", BLAU_D, 13) + kreis(-46, -88, 8, HOLZ_H) + kreis(48, -82, 8, HOLZ) + halb(kreis(0, -86, 24, HOLZ_H), 8, HOLZ_D, .4) + kreis(-7, -84, 3, NACHT) + kreis(8, -84, 3, NACHT) + linie("M-6 -75Q0 -70 7 -75", BRAUN, 3) + pfad("M-26 -92C-26 -124 26 -124 26 -92Z", GELB) + pfad("M10 -115C24 -110 26 -100 26 -92H14Z", GELB_D) + rect(-34, -95, 68, 8, GELB_D, 4)
    o += g(fi, 150, 512, 1.12) + g(pfad("M-18 0C-24 -20 -4 -30 6 -18L28 -8L10 2Z", NACHT) + kreis(-12, -20, 10, NACHT) + poly(((-20, -22), (-32, -18), (-20, -16)), GELB) + kreis(-14, -22, 2, "#FFF"), 520, 92, 1)
    return o

@bild("energie-kraftwerk", (420, 0, 540, 540))
def energie():
    d, v = verlauf([(0, "#7CC4E8", 1), (1, "#FFF1CF", 1)]); o = d + rect(0, 0, B, H, v) + sonne(400, 84, 44) + wolke(90, 70, .8) + wolke(560, 54, .7)
    # Stausee mit Mauer in den Bergen
    o += poly(((250, 330), (420, 150), (520, 250), (580, 206), (720, 340)), "#9FB9DA") + poly(((420, 150), (520, 250), (470, 340), (410, 340)), "#86A3CB") + poly(((420, 150), (384, 188), (410, 180), (426, 196), (450, 180)), "#FFFFFF")
    o += huegel(306, "#A9D08A", 30, 2) + pfad("M330 262H452V326H330Z", "#5C8BE4") + pfad("M322 258H460L446 330H336Z", "#D9DEE6") + pfad("M410 258H460L446 330H414Z", "#B9C3CE") + "".join(pfad(f"M{x} 270H{x+16}L{x+14} 332H{x+2}Z", "#EAF5FF") for x in (352, 384, 416)) + rect(318, 252, 146, 8, "#B9C3CE", 3)
    o += huegel(360, "#86BC62", 26, 0) + huegel(430, "#6BA84F", 18, 2)
    # Windräder
    def wind(x, y, h, w):
        fl = "".join(g(pfad("M-4 0C-11 -18 -8 -34 -2 -96C4 -60 8 -20 4 0Z", "#FFFFFF") + pfad("M-2 -96C4 -60 8 -20 4 0H0Z", "#CDD8E2"), 0, 0, h/190, w+q*120) for q in range(3))
        return schatten(x+6, y, h*.16, 5, "#2F5A2A", .3) + poly(((x-3, y-h), (x+3, y-h), (x+7, y), (x-7, y)), "#FFFFFF") + poly(((x, y-h), (x+3, y-h), (x+7, y), (x+1, y)), "#CDD8E2") + g(fl + kreis(0, 0, 7, "#B9C3CE"), x, y-h)
    o += wind(238, 348, 150, 40) + wind(168, 384, 210, 14) + wind(62, 404, 268, -10)
    # Solarfeld
    for x, y, s in ((206, 440, 1), (326, 426, .9), (96, 470, 1.15)): o += g(rect(16, 0, 6, 26, "#7D8A97") + rect(84, 0, 6, 26, "#7D8A97") + poly(((14, -44), (112, -44), (98, 10), (-8, 10)), NACHT) + poly(((14, -44), (64, -44), (44, 10), (-8, 10)), "#2F4F9E") + "".join(linie(f"M{14+q*24.5} -44L{-8+q*26.5} 10", "#8FB6F8", 2.5) for q in range(5)) + linie("M7 -26L108 -26M-1 -8L103 -8", "#8FB6F8", 2.5), x, y, s)
    # Freileitung wird zum Haus hin größer
    def mast(x, y, s): return g(schatten(4, 0, 34, 5, "#2F5A2A", .3) + linie("M-22 0L-5 -150V-196M22 0L5 -150V-196M-5 -196L0 -208L5 -196", "#5D6B7A", 5) + linie("M-20 -18L11 -96L-8 -120L6 -150M20 -18L-11 -96L8 -120L-6 -150M-15 -60H15", "#5D6B7A", 3) + linie("M-46 -150H46M-34 -180H34M-46 -150L-5 -162M46 -150L5 -162", "#5D6B7A", 5) + "".join(linie(f"M{a} {b}v12", "#C9604A", 5) for a, b in ((-44, -150), (44, -150), (-32, -180), (32, -180))), x, y, s)
    m = ((284, 372, .62), (484, 414, .98), (606, 470, 1.42)); an = lambda q, a, b: (q[0]+a*q[2], q[1]+b*q[2])
    for a, b in ((-44, -138), (44, -138), (-32, -168), (32, -168)):
        p = [an(q, a, b) for q in m]
        for (x0, y0), (x1, y1) in zip(p, p[1:]): o += linie(f"M{r_(x0)} {r_(y0)}Q{r_((x0+x1)/2)} {r_((y0+y1)/2+26)} {r_(x1)} {r_(y1)}", "#46525F", 2.6)
    o += "".join(mast(*q) for q in m)
    # Haus im Schnitt: Leitung bis zur Steckdose, die Lampe brennt
    x1, y1 = an(m[2], 44, -138); o += linie(f"M{r_(x1)} {r_(y1)}Q700 300 742 228", "#46525F", 4)
    o += schatten(850, 516, 200, 16, "#2F5A2A", .4) + poly(((706, 214), (840, 90), (990, 224), (990, 516), (706, 516)), CREME) + poly(((840, 66), (672, 222), (694, 242), (840, 108), (1000, 252), (1000, 208)), ROT) + poly(((840, 66), (840, 108), (1000, 252), (1000, 208)), ROT_D) + rect(726, 232, 260, 268, "#FFD98F") + schein(832, 306, 170, "#FFFBE0", .95) + rect(706, 500, 290, 18, F3)
    o += rect(736, 214, 14, 26, NACHT, 4) + kreis(743, 226, 11, GELB_D)
    # Lampe
    o += linie("M832 232V268", NACHT, 5) + pfad("M794 306C798 272 866 272 870 306Z", TUERKIS) + pfad("M842 281C862 284 868 294 870 306H852Z", TUERKIS_D) + pfad("M812 306A20 20 0 0 0 852 306Z", "#FFFDF0")
    # Steckdose groß, mit Stecker; Kabel zum Wasserkocher/Mixer wäre Kleinkram: es führt zur Stehlampe hinaus
    o += linie("M743 232V404H776", ORANGE, 8) + rect(770, 356, 104, 104, "#C9A36A", 18, 'opacity=".5"') + rect(764, 348, 104, 104, "#FFFFFF", 18) + rect(772, 356, 88, 88, "#EDF1F4", 14) + kreis(816, 400, 36, "#CDD5DC") + kreis(815, 399, 32, "#E3E8EC") + kreis(803, 400, 5.5, NACHT) + kreis(829, 400, 5.5, NACHT) + rect(810, 366, 12, 10, METALL_D, 2) + rect(810, 424, 12, 10, METALL_D, 2)
    o += g(rect(-2, -9, 22, 5, METALL_D, 2) + rect(-2, 5, 22, 5, METALL_D, 2) + pfad("M18 -24H44C62 -22 68 -12 76 -8V8C68 12 62 22 44 24H18Z", ROT) + pfad("M18 4H76V8C68 12 62 22 44 24H18Z", ROT_D), 882, 398, .9) + linie("M948 398C968 398 962 440 976 470", NACHT, 8)
    # Die Schafe stört das Windrad nicht
    sf = lambda x, y, s: g(rect(-14, -8, 5, 14, NACHT) + rect(9, -8, 5, 14, NACHT) + "".join(kreis(a, b, c, "#FFFDF6") for a, b, c in ((-12, -16, 12), (0, -22, 13), (12, -16, 12), (0, -12, 12))) + ell(-24, -20, 8, 10, "#4A3D46"), x, y, s)
    return o + sf(474, 486, 1.2) + sf(414, 506, 1.4) + gras(30, 536, 1, "#4C8A3A") + gras(330, 536, .8, "#4C8A3A") + gras(660, 536, .8, "#4C8A3A")

@bild("motor-getriebe", (272, 0, 540, 540))
def motor():
    o = rect(0, 0, B, H, "#F7B5A4") + kreis(360, 236, 330, "#FAC4B4") + kreis(360, 236, 262, "#FDD5C6")
    o += "".join(linie(q, "#C63E2C", 4) for q in ("M-10 20Q220 110 480 10", "M480 10Q740 110 970 20")) + "".join(g(poly(((-17, 0), (17, 0), (0, 36)), f), x, y, 1, w) for x, y, f, w in ((60, 44, TUERKIS, 14), (130, 62, CREME, 8), (206, 68, ROT, 0), (754, 68, ROT, 0), (830, 60, CREME, -8), (900, 44, TUERKIS, -14), (560, 38, GELB, 16), (640, 58, BLAU, 10)))
    o += rect(0, 446, B, 94, F3) + rect(0, 446, B, 10, F1) + linie("M0 500C300 490 640 514 960 496", "#C28A56", 4)
    cx, cy, R = 360, 236, 172
    # Gestell, dann Riesenrad mit acht Gondeln
    o += schatten(360, 478, 230, 16, F4, .4) + linie(f"M{cx} {cy}L228 470M{cx} {cy}L492 470", TUERKIS_D, 24) + linie(f"M{cx-3} {cy}L224 470M{cx-3} {cy}L487 470", TUERKIS, 13)
    o += f'<circle cx="{cx+6}" cy="{cy+10}" r="{R}" fill="none" stroke="{F4}" stroke-width="15" opacity=".18"/><circle cx="{cx}" cy="{cy}" r="{R}" fill="none" stroke="{ROT_D}" stroke-width="17"/><circle cx="{cx-2}" cy="{cy-2}" r="{R}" fill="none" stroke="{ROT}" stroke-width="10"/><circle cx="{cx}" cy="{cy}" r="122" fill="none" stroke="{GELB_D}" stroke-width="9"/>'
    wi = [pi/8+q*pi/4 for q in range(8)]
    o += "".join(linie(f"M{cx} {cy}L{r_(cx+R*cos(a))} {r_(cy+R*sin(a))}", GELB_D if q % 2 else GELB, 9) for q, a in enumerate(wi)) + "".join(kreis(cx+R*cos(a+pi/8*k), cy+R*sin(a+pi/8*k), 5, GELB_H) for a in wi for k in (.5, 1, 1.5))
    go = ((TUERKIS, TUERKIS_D), (BLAU, BLAU_D), (GELB, GELB_D), (GRUEN, GRUEN_D))
    ti = lambda q: ("", kreis(0, 14, 13, "#A9683F") + kreis(-10, 4, 5, "#A9683F") + kreis(10, 4, 5, "#8A5030") + kreis(-4, 13, 2, NACHT) + kreis(5, 13, 2, NACHT), kreis(0, 14, 13, "#FFFDF6") + ell(-5, -6, 4, 12, "#FFFDF6", -6) + ell(6, -6, 4, 12, "#E9DCC8", 8) + kreis(-4, 13, 2, NACHT) + kreis(5, 13, 2, NACHT), kreis(0, 14, 13, "#8CCB55") + kreis(-7, 3, 5, "#8CCB55") + kreis(7, 3, 5, "#8CCB55") + kreis(-7, 3, 2.4, NACHT) + kreis(7, 3, 2.4, NACHT))[q % 4]
    for q, a in enumerate(wi):
        f, dd = go[q % 4]; x, y = cx+R*cos(a), cy+R*sin(a)
        o += g(linie("M-22 36L0 0L22 36", "#7D8A97", 4) + g(ti(q) + pfad("M-27 24H27L20 50C18 54 -18 54 -20 50Z", f) + pfad("M8 24H27L20 50C18 54 10 54 8 53Z", dd) + rect(-30, 21, 60, 7, CREME, 3), 0, 14) + kreis(0, 0, 6, NACHT), x, y, 1)
    # Riemen: kleine Scheibe treibt große Scheibe, gleiche Drehrichtung
    rx, ry, r1, r2 = 690, 330, 84, 34; D = math.hypot(rx-cx, ry-cy); w = math.atan2(ry-cy, rx-cx); b = math.acos((r1-r2)/D); pu = lambda x, y, r, a: f"{x+r*cos(a):.1f} {y+r*sin(a):.1f}"
    ri = f"M{pu(cx, cy, r1, w-b)}L{pu(rx, ry, r2, w-b)}A{r2} {r2} 0 0 1 {pu(rx, ry, r2, w+b)}L{pu(cx, cy, r1, w+b)}A{r1} {r1} 0 1 1 {pu(cx, cy, r1, w-b)}Z"
    sb = lambda x, y, r, f, dd: kreis(x, y, r, dd) + in_form(kreis(x, y, r, "#000"), kreis(x-r*.12, y-r*.12, r, f))
    o += f'<path d="{ri}" fill="none" stroke="{F4}" stroke-width="12" opacity=".25" transform="translate(7 12)"/>' + sb(cx, cy, r1-2, LILA_H, LILA) + "".join(kreis(cx+50*cos(a), cy+50*sin(a), 13, LILA_D, 'opacity=".55"') for a in [q*pi/3 for q in range(6)]) + kreis(cx, cy, 18, METALL_D) + kreis(cx-2, cy-2, 11, METALL)
    # Zahnräder: 24 Zähne greifen in 12 Zähne (Modul 7,6)
    M = 7.6; gx, gy = rx, ry; wm = 62*pi/180; ab = M*(24+12)/2; mx, my = gx+ab*cos(wm), gy+ab*sin(wm)
    # Lager
    o += rect(666, 330, 48, 130, TUERKIS_D, 6) + rect(666, 330, 28, 130, TUERKIS, 6) + rect(640, 446, 100, 18, TUERKIS_D, 5)
    # Motor hinter dem kleinen Zahnrad
    o += schatten(842, 484, 124, 14, F4, .45) + rect(mx-20, my-46, 176, 92, METALL_D, 26) + rect(mx-20, my-46, 176, 38, METALL, 20) + rect(mx+96, my-46, 64, 92, BLAU, 22) + rect(mx+96, my+8, 64, 38, BLAU_D, 18) + rect(mx+96, my-46, 18, 92, BLAU_D) + "".join(rect(mx+20+q*18, my-30, 8, 54, "#9AA6B2", 4) for q in range(3)) + rect(mx-10, my+40, 150, 16, "#7D8A97", 4)
    o += linie(f"M{r_(mx+158)} {r_(my-18)}C940 380 930 340 970 330", ROT, 7) + linie(f"M{r_(mx+158)} {r_(my+16)}C930 {r_(my+20)} 940 {r_(my+50)} 970 {r_(my+50)}", NACHT, 7)
    # Phase so, dass Zahn auf Lücke trifft
    o += zahnrad(gx, gy, 24, M, ORANGE, ORANGE_D, 62) + zahnrad(mx, my, 12, M, GELB, GELB_D, 242+15) + sb(rx, ry, r2-2, LILA_H, LILA) + kreis(rx, ry, 9, NACHT)
    o += f'<path d="{ri}" fill="none" stroke="{NACHT}" stroke-width="11" stroke-linejoin="round"/>' + f'<path d="{ri}" fill="none" stroke="#4A63A8" stroke-width="3" stroke-dasharray="12 12"/>'
    # Drehrichtung
    pfl = lambda x, y, r, a0, a1, f: linie(f"M{pu(x, y, r, a0)}A{r} {r} 0 0 {1 if a1 > a0 else 0} {pu(x, y, r, a1)}", f, 9) + g(poly(((0, -14), (20, 0), (0, 14)), f), x+r*cos(a1), y+r*sin(a1), 1, a1*180/pi+(90 if a1 > a0 else -90))
    return o + pfl(gx, gy, 116, -1.5, -.35, ROT) + licht(200, -60, a=.16)

@bild("roboterspiel-algorithmen", (200, 0, 540, 540))
def roboterspiel():
    o = rect(0, 0, B, H, "#BFE3F0") + pfad("M0 0H600L420 300H0Z", "#D0ECF5") + rect(0, 240, B, 300, "#8FC6DC") + rect(0, 240, B, 10, "#A9D8EA")
    # Fenster und Kiste an der Wand
    o += rect(36, 34, 150, 150, CREME, 8) + rect(48, 46, 126, 126, "#FFE9BE") + in_form(rect(48, 46, 126, 126, "#000"), kreis(140, 80, 22, GELB) + kreis(80, 170, 44, GRUEN_H) + kreis(140, 180, 40, GRUEN)) + rect(106, 46, 10, 126, CREME) + rect(48, 104, 126, 9, CREME)
    # Spielfeld in Fluchtlinien: 5 Spalten, 3 Reihen
    YY = (296, 352, 424, 520); fl = lambda c, y: 480+(c-2.5)*(96+(y-296)*.33)
    o += poly(((fl(-.08, 290), 290), (fl(5.08, 290), 290), (fl(5.08, 530), 530), (fl(-.08, 530), 530)), NACHT) + poly(((fl(-.08, 530), 530), (fl(5.08, 530), 530), (fl(5.08, 530), 540), (fl(-.08, 530), 540)), NACHT_D)
    pfe = {"r": ((.18, .4), (.55, .4), (.55, .2), (.85, .5), (.55, .8), (.55, .6), (.18, .6)), "h": ((.4, .85), (.4, .45), (.2, .45), (.5, .15), (.8, .45), (.6, .45), (.6, .85)), "l": ((.82, .4), (.45, .4), (.45, .2), (.15, .5), (.45, .8), (.45, .6), (.82, .6))}
    weg = {(0, 2): "r", (1, 2): "r", (2, 2): "h", (2, 1): "l", (1, 1): "h", (1, 0): "l"}
    for c in range(5):
        for r in range(3):
            pt = lambda u, w: (fl(c+u, YY[r]+(YY[r+1]-YY[r])*w), YY[r]+(YY[r+1]-YY[r])*w); f = GELB if (c, r) in weg else ("#FFF6E0" if (c+r) % 2 else "#F6E3C2"); f = GRUEN_H if (c, r) == (0, 0) else f
            o += poly([pt(*q) for q in ((.04, .05), (.96, .05), (.96, .95), (.04, .95))], f)
            if (c, r) in weg and (c, r) != (2, 2): o += poly([pt(*q) for q in pfe[weg[c, r]]], ROT)
    # Ziel: Schatzkiste
    zx, zy = fl(.5, 336)+4, 338; o += schatten(zx, zy, 50, 7, NACHT_D, .35) + schein(zx, zy-52, 80, "#FFE27A", .9) + pfad(f"M{zx-42} {zy-56}C{zx-42} {zy-96} {zx+42} {zy-96} {zx+42} {zy-56}Z", BRAUN) + "".join(kreis(zx+a, zy-48+b, 10, GELB if a % 4 else GELB_D) for a, b in ((-28, 0), (-12, -7), (5, -5), (22, -2), (-20, -10), (14, -12))) + rect(zx-42, zy-44, 84, 44, HOLZ, 4) + rect(zx+16, zy-44, 26, 44, HOLZ_D, 4) + rect(zx-42, zy-44, 84, 8, GELB_D) + rect(zx-8, zy-40, 16, 18, GELB, 3) + kreis(zx, zy-31, 3, BRAUN_D)
    # Kind als Roboter auf Feld (2, Reihe unten)
    rx = fl(2.5, 480); o += schatten(rx, 494, 84, 11, NACHT_D, .4)
    o += mensch(rx, 334, .94, 2, "braun", "kurz", (BLAU, BLAU_D), ((-104, -46, -104, -104), (104, -46, 112, 8)), "lacht", .5, hose=(NACHT, NACHT_D))
    k = lambda x, y, b, h, r=8: rect(x, y, b, h, HOLZ_H, r) + rect(x+b*.7, y, b*.3, h, HOLZ, r) + rect(x+8, y+7, b*.45, 6, "#FCE3B4", 3)
    he = pfad("M-78 -70H78V66H-78ZM-46 -40V40H50V-40Z", HOLZ_H, 'fill-rule="evenodd"') + pfad("M50 -70H78V66H50Z", HOLZ) + rect(-78, -70, 156, 10, "#FCE3B4") + f'<rect x="-46" y="-40" width="96" height="80" rx="4" fill="none" stroke="{NACHT}" stroke-width="7"/>' + linie("M-30 -70V-100M34 -70V-94", "#7D8A97", 6) + kreis(-30, -104, 12, ROT) + kreis(-33, -107, 4, ROT_H) + kreis(34, -98, 12, GELB) + kreis(-62, -14, 9, ROT) + kreis(-62, 14, 9, GRUEN) + rect(-92, -20, 16, 40, METALL_D, 5) + rect(76, -20, 16, 40, "#9AA6B2", 5) + rect(-30, 48, 60, 9, NACHT, 4)
    o += g(k(-64, -92, 128, 104, 10) + rect(-44, -70, 56, 34, TUERKIS, 5) + linie("M-38 -53H-28L-22 -64L-12 -42L-6 -53H6", GELB_H, 4) + kreis(30, -62, 8, ROT) + kreis(30, -40, 8, GELB) + "".join(rect(-44+q*22, -24, 15, 15, (GRUEN, BLAU, ORANGE)[q], 4) for q in range(3)), rx, 346, .98) + g(he, rx, 334-146*.94, .94)
    # Zweites Kind im Rollstuhl gibt den Befehl
    x, y = 842, 420
    o = o + schatten(x, 526, 110, 12, NACHT_D, .35) + ell(x-74, y+44, 19, 62, NACHT) + ell(x-76, y+44, 11, 50, "#7D8A97") + ell(x+74, y+44, 19, 62, NACHT_D) + ell(x+72, y+44, 11, 50, "#5D6975") + rect(x-62, y-70, 124, 110, ROT_D, 16)
    o += rect(x-42, y+36, 36, 66, "#5C4A7D", 14) + rect(x+6, y+36, 36, 66, LILA_D, 14) + rect(x-50, y+96, 46, 20, CREME, 9) + rect(x+4, y+96, 46, 20, SAND, 9) + rect(x-54, y+114, 108, 9, "#7D8A97", 4)
    o += rect(x-52, y+8, 104, 44, "#5C4A7D", 20) + rect(x+4, y+14, 48, 38, LILA_D, 18) + g(rect(-58, 0, 16, 60, "#7D8A97", 6) + rect(44, 0, 16, 60, "#5D6975", 6), x, y-10)
    kt = rect(-46, -58, 92, 116, NACHT_D, 10, 'opacity=".25" transform="translate(6 8)"') + rect(-46, -58, 92, 116, "#FFFDF6", 10) + rect(-38, -50, 76, 100, GELB, 7) + poly(((-9, 34), (-9, -2), (-28, -2), (0, -36), (28, -2), (9, -2), (9, 34)), ROT)
    o += f'<clipPath id="{(i := neu_id())}"><rect x="600" y="0" width="360" height="{y+26}"/></clipPath><g clip-path="url(#{i})">' + mensch(x, y-22, .9, 4, "schwarz", "zoepfe", (ORANGE, ORANGE_D), ((-92, -20, -104, -76), (84, -10, 62, 34)), "offen", -.8, neig=-5) + "</g>"
    o += g(kt, 716, 300, .92, -8) + kreis(746, 340, 14, HAUT[4][0]) + ell(740, 330, 13, 7, HAUT[4][0], -30)
    # Spielzeughund fährt hinterher
    hu = rect(-34, -40, 60, 32, METALL, 8) + rect(4, -40, 22, 32, METALL_D, 8) + rect(-62, -68, 44, 36, METALL, 9) + rect(-34, -68, 16, 36, METALL_D, 7) + kreis(-48, -52, 5, NACHT) + poly(((-30, -68), (-20, -84), (-18, -62)), ROT) + linie("M26 -34L42 -56", ROT, 6) + "".join(kreis(q, -8, 11, NACHT) + kreis(q, -8, 4, GELB) for q in (-22, 14))
    return o + g(schatten(0, 2, 50, 6, NACHT_D, .35) + hu, 262, 500, -1.1) + licht(300, -60, a=.24)

@bild("grafisch-programmieren", (420, 0, 540, 540))
def grafisch():
    d, v = verlauf([(0, "#1D2B5E", 1), (1, "#33276B", 1)]); o = d + rect(0, 0, B, H, v) + raster(rect(0, 0, B, H, "#000"), "#4A5CA8", 40, 2.2) + schein(690, 250, 330, "#FF7A66", .35)
    # Blöcke mit Nase und Kerbe
    def blk(x, y, b, h, f, dd, hut=False):
        ob = f"M{x} {y+8}Q{x} {y} {x+8} {y}H{x+26}l8 12h26l8 -12H{x+b-8}Q{x+b} {y} {x+b} {y+8}" if not hut else f"M{x} {y+8}V{y-6}C{x+30} {y-34} {x+110} {y-34} {x+140} {y}H{x+b-8}Q{x+b} {y} {x+b} {y+8}"
        fo = f"{ob}V{y+h-8}Q{x+b} {y+h} {x+b-8} {y+h}H{x+68}l-8 12h-26l-8 -12H{x+8}Q{x} {y+h} {x} {y+h-8}Z"
        return pfad(fo, NACHT_D, 'opacity=".45" transform="translate(8 11)"') + pfad(fo, dd) + in_form(pfad(fo, "#000"), rect(x, y-60, b, h+54, f)) + linie(f"M{x+80} {y+7}H{x+b-16}", "#FFFFFF", 4, 'opacity=".35"')
    kr = lambda x, y, r=22: kreis(x, y, r, "#FFFFFF", 'opacity=".95"')
    pf = lambda x, y, f, w=0, s=1: g(poly(((-15, -5), (1, -5), (1, -15), (16, 0), (1, 15), (1, 5), (-15, 5)), f), x, y, s, w)
    fahne = lambda x, y: linie(f"M{x-10} {y-22}V{y+24}", "#7A4A12", 6) + pfad(f"M{x-10} {y-22}C{x+4} {y-30} {x+14} {y-14} {x+30} {y-22}V{y+4}C{x+14} {y+12} {x+4} {y-4} {x-10} {y+4}Z", GRUEN)
    herz = lambda x, y, s, f: g(pfad("M0 14C-24 -4 -18 -18 -9 -18C-4 -18 0 -14 0 -10C0 -14 4 -18 9 -18C18 -18 24 -4 0 14Z", f), x, y, s)
    o += blk(56, 82, 300, 66, GELB, GELB_D, True) + fahne(108, 112) + rect(166, 98, 92, 34, "#FFF3CF", 17) + kreis(184, 115, 9, GELB_D) + kreis(212, 115, 9, GELB_D) + kreis(240, 115, 9, GELB_D)
    # Schleife umfasst zwei Blöcke
    x, y = 56, 150; fo = f"M{x} {y+8}Q{x} {y} {x+8} {y}H{x+26}l8 12h26l8 -12H{x+332}Q{x+340} {y} {x+340} {y+8}V{y+52}Q{x+340} {y+60} {x+332} {y+60}H{x+104}l-8 12h-26l-8 -12H{x+44}Q{x+36} {y+60} {x+36} {y+68}V{y+190}Q{x+36} {y+198} {x+44} {y+198}H{x+332}Q{x+340} {y+198} {x+340} {y+206}V{y+232}Q{x+340} {y+240} {x+332} {y+240}H{x+68}l-8 12h-26l-8 -12H{x+8}Q{x} {y+240} {x} {y+232}Z"
    o += pfad(fo, NACHT_D, 'opacity=".45" transform="translate(8 11)"') + pfad(fo, ORANGE_D) + pfad(fo, ORANGE, 'transform="translate(0 -5)"') + linie(f"M{x+82} {y+5}H{x+322}", "#FFFFFF", 4, 'opacity=".35"')
    o += linie("M98 160A19 19 0 1 1 84 176", "#FFFDF6", 7, 'transform="translate(8 -2)"') + poly(((92, 150), (112, 158), (94, 172)), "#FFFDF6") + rect(162, 162, 60, 36, "#FFF3E0", 18) + wort("3", 192, 192, 34, ORANGE_D) + "".join(kreis(256+q*30, 180, 9, "#FFD3A6") for q in range(3))
    o += blk(94, 211, 270, 62, ROT, ROT_D) + herz(150, 244, 1.1, "#FFFDF6") + rect(196, 226, 92, 34, "#FBC0B0", 17) + "".join(rect(210+q*13, 236, 9, 14, ROT_D if q < 4 else "#FFF", 2) for q in range(5))
    o += blk(94, 275, 250, 62, BLAU, BLAU_D) + pf(150, 304, "#FFFDF6", 0, 1.5) + rect(196, 288, 72, 34, BLAU_H, 17) + pf(232, 305, NACHT, -90, .8)
    # Der letzte Block wird gerade angelegt
    o += rect(66, 400, 290, 60, "#FFFFFF", 10, 'opacity=".08"') + g(blk(0, 0, 280, 62, GRUEN, GRUEN_D) + linie("M46 22V40M60 14V48M74 20V42M88 26V36", "#FFFDF6", 7) + rect(116, 14, 92, 34, GRUEN_H, 17) + kreis(140, 31, 9, GRUEN_D) + linie("M152 31H190", GRUEN_D, 6), 96, 426, 1, 5)
    # Minicomputer mit 25 Leuchtpunkten
    bx, by, bb, bh = 540, 92, 336, 300
    pl = pfad(f"M{bx+40} {by}H{bx+bb-40}L{bx+bb} {by+40}V{by+bh-16}Q{bx+bb} {by+bh} {bx+bb-16} {by+bh}H{bx+16}Q{bx} {by+bh} {bx} {by+bh-16}V{by+40}Z", TUERKIS_D)
    o += pl.replace(TUERKIS_D, NACHT_D).replace("/>", ' opacity=".55" transform="translate(14 22)"/>') + pl.replace(TUERKIS_D, "#154B50").replace("/>", ' transform="translate(0 9)"/>') + pl + in_form(pl, pfad(f"M{bx} {by}H{bx+230}L{bx+60} {by+bh}H{bx}Z", TUERKIS) + linie(f"M{bx+20} {by+90}H{bx+60}L{bx+78} {by+110}M{bx+18} {by+236}H{bx+70}L{bx+92} {by+216}M{bx+bb} {by+84}H{bx+bb-54}L{bx+bb-74} {by+104}M{bx+bb} {by+238}H{bx+bb-70}L{bx+bb-92} {by+218}", "#4FAEAB", 4))
    o += rect(bx+138, by-14, 60, 26, METALL, 5) + rect(bx+178, by-14, 20, 26, METALL_D, 5)
    H5 = ("01010", "11111", "11111", "01110", "00100"); o += schein(bx+bb/2, by+142, 150, "#FF6A50", .6)
    for r in range(5):
        for c in range(5):
            lx, ly = bx+bb/2+(c-2)*33, by+76+r*33; an = H5[r][c] == "1"
            o += (kreis(lx, ly, 19, "#FF6A50", 'opacity=".4"') + rect(lx-11, ly-11, 22, 22, "#FF8A6E", 5) + rect(lx-6, ly-6, 12, 12, "#FFF1D6", 3)) if an else rect(lx-9, ly-9, 18, 18, "#17474C", 5)
    for tx in (bx+38, bx+bb-38): o += rect(tx-25, by+118, 50, 50, METALL_D, 8) + rect(tx-25, by+118, 50, 44, METALL, 8) + kreis(tx, by+142, 15, NACHT) + kreis(tx-4, by+138, 5, "#4A63A8")
    # Goldene Kontakte am unteren Rand
    for q in range(5): o += rect(bx+24+q*64, by+bh-50, 32, 50, GELB_D, 4) + rect(bx+24+q*64, by+bh-50, 22, 50, GELB) + kreis(bx+40+q*64, by+bh-28, 9.5, "#1B1F4A")
    o += "".join(rect(bx+64+q*64+k*8, by+bh-30, 4, 30, GELB_D) for q in range(4) for k in range(3))
    # Kabel verbindet Programm und Platine
    o += linie(f"M{bx+168} {by-14}C{bx+168} 34 {bx+60} 24 {bx-20} 34C460 44 440 70 420 96C404 114 380 114 356 114", NACHT_D, 13) + linie(f"M{bx+168} {by-14}C{bx+168} 34 {bx+60} 24 {bx-20} 34C460 44 440 70 420 96C404 114 380 114 356 114", "#C9D3F2", 7)
    # Ein kleiner Käfer (Bug) krabbelt davon
    kae = "".join(linie(f"M{q} 0L{q-4} -24M{q} 0L{q-4} 24", NACHT_D, 4) for q in (-14, 2, 18)) + kreis(-30, 0, 13, NACHT_D) + linie("M-38 -8L-52 -18M-38 8L-52 18", NACHT_D, 3.5) + ell(2, 0, 30, 21, ROT) + in_form(ell(2, 0, 30, 21, "#000"), rect(-40, 3, 80, 30, ROT_D)) + linie("M-26 0H32", NACHT_D, 3) + "".join(kreis(*q, 4.5, NACHT_D) for q in ((-10, -10), (8, -12), (-8, 11), (12, 10)))
    return o + linie("M700 500C740 480 770 520 806 502", "#6C7BC4", 4, 'stroke-dasharray="3 12"') + g(kae, 664, 494, 1, 12)
