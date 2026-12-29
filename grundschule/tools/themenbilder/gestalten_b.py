"""Bilder für „Unterricht gestalten“, Teil b"""
from bauen import bild
from kit import *

# ---------- Helfer nur für Teil b ----------
def poly(p, f, e=""): return pfad("M" + "L".join(f"{r_(float(x))} {r_(float(y))}" for x, y in p) + "Z", f, e)
def deckung(f, a): return f'<g opacity="{a}">{f}</g>'
def ring(x, y, a, b, f, w, deck=1, e=""): return f'<ellipse cx="{r_(x)}" cy="{r_(y)}" rx="{r_(a)}" ry="{r_(b)}" fill="none" stroke="{f}" stroke-width="{r_(w)}" opacity="{deck}" {e}/>'
def funkel(x, y, r, f="#FFF3C4", deck=1):
    return pfad(f"M{x} {y-r}Q{x+r*.18} {y-r*.18} {x+r} {y}Q{x+r*.18} {y+r*.18} {x} {y+r}Q{x-r*.18} {y+r*.18} {x-r} {y}Q{x-r*.18} {y-r*.18} {x} {y-r}Z", f, f'opacity="{deck}"')

# ---------- 1 Ruhe und Aufmerksamkeit ----------
def katze():
    """schlafende, eingerollte Katze, Bodenmitte (0, 0), etwa 250 breit, Kopf links"""
    f, d, h = "#F5A24B", "#DD7F2E", "#FFE7C4"
    leib = "M-96 -4C-124 -50 -84 -112 6 -116C92 -120 138 -74 126 -30C118 -6 92 0 60 0H-70C-84 0 -92 0 -96 -4Z"
    o = schatten(6, 2, 150, 16, "#101A3D", .35) + pfad(leib, f)
    o += in_form(pfad(leib, "#000"), ell(70, 4, 130, 46, d) + "".join(linie(f"M{x} -124Q{x+22} -100 {x+14} -74", d, 13) for x in (-6, 34, 74)) + ell(-20, -92, 52, 12, "#FFC27A", -8))
    o += linie("M46 -4C36 -46 66 -70 100 -56", d, 6)
    # Schwanz liegt vorn herum
    s = "M118 -36C142 -8 118 14 66 12C20 10 -20 8 -58 6"
    o += linie(s, d, 30) + linie("M116 -38C136 -14 114 8 66 6C22 4 -18 2 -56 1", f, 20) + linie("M-56 4C-66 4 -72 3 -78 1", h, 26) + "".join(linie(f"M{x} {y}l-6 {18}", "#C96A22", 7) for x, y in ((96, -2), (58, 0), (20, -2)))
    # Kopf ruht auf der Pfote
    k = pfad("M-52 -30L-48 -74L-16 -50Z", f) + pfad("M52 -30L48 -74L16 -50Z", d) + pfad("M-43 -39L-42 -62L-25 -49Z", "#F58A72") + pfad("M43 -39L42 -62L25 -49Z", ROT_D)
    form = "M-58 0C-58 -40 -30 -56 0 -56C30 -56 58 -40 58 0C58 30 30 42 0 42C-30 42 -58 30 -58 0Z"
    k += pfad(form, f) + in_form(pfad(form, "#000"), pfad("M26 -70C56 -30 52 20 14 50H80V-70Z", d) + ell(0, 30, 32, 20, h) + "".join(linie(f"M{x} -58V-36", d, 8) for x in (-16, 0, 16)))
    k += linie("M-38 -6Q-26 6 -14 -5M14 -5Q26 6 38 -6", "#5A2A18", 4.5) + pfad("M-7 12H7L0 20Z", "#C4545A") + linie("M0 20Q-6 30 -14 24M0 20Q6 30 14 24", "#8A3F2A", 3)
    k += linie("M-30 20L-78 14M-30 28L-74 34M30 20L78 14M30 28L74 34", "#FFF3DC", 2.5) + ell(-36, 16, 10, 6, "#F0685A", 0, 'opacity=".4"') + ell(36, 16, 10, 6, "#F0685A", 0, 'opacity=".4"')
    o += ell(-92, -2, 30, 14, h) + ell(-38, 0, 28, 13, h) + g(k, -68, -44, 1, -8)
    o += linie("M-100 2v8M-88 4v8M-46 6v8M-34 6v8", "#D9B98A", 2.5)
    return o

@bild("ruhe", (180, -80, 650, 650))
def ruhe():
    d, v = verlauf([(0, "#2A3F78", 1), (.65, "#5479BE", 1), (1, "#8DA6D6", 1)]); o = d + rect(0, -100, B, 700, v)
    # Fenster mit Abendhimmel
    d, v = verlauf([(0, "#3E4C92", 1), (.6, "#C97F9E", 1), (1, "#FFC98A", 1)])
    himmel = rect(668, 40, 226, 236, v, 110)
    o += rect(656, 28, 250, 260, "#D5DFF5", 122) + d + himmel + in_form(rect(668, 40, 226, 236, "#000", 110), pfad("M832 78A32 32 0 1 0 856 126A28 28 0 0 1 832 78Z", "#FFF1C9") + kreis(815, 108, 4, "#F4D9A0") + kreis(825, 126, 3, "#F4D9A0") + pfad("M660 248Q720 208 790 238T900 224V290H660Z", "#3B3F7A") + pfad("M660 270Q760 236 900 262V290H660Z", "#2C2F62") + "".join(funkel(x, y, r) for x, y, r in ((712, 98, 7), (752, 62, 5), (866, 150, 6), (728, 150, 4))))
    o += rect(778, 40, 8, 240, "#D5DFF5") + rect(668, 166, 226, 8, "#D5DFF5") + rect(644, 272, 274, 18, "#EDF2FF", 6) + rect(644, 290, 274, 8, "#1B2440", 0, 'opacity=".2"')
    # Pflanze auf der Fensterbank
    o += "".join(blatt(872, 236, l, b, w, "#4FAE83", "#2F7F63") for l, b, w in ((70, 15, -125), (80, 16, -92), (66, 15, -52), (48, 12, -165), (46, 12, -18))) + halb(pfad("M848 236H896L889 274H855Z", "#E9705A"), 874) + rect(844, 230, 56, 11, "#F58A72", 4)
    # Klangringe und Abendschein
    o += schein(390, 270, 380, "#FFE2A6", .6)
    for a, deck, w in ((228, .7, 9), (285, .45, 7), (345, .27, 6), (408, .15, 5)):
        o += ring(390, 270, a, a*.66, "#FFF2CC", w, deck)
    # Boden mit rundem Teppich
    o += rect(0, 406, B, 200, "#3A4C86") + rect(0, 406, B, 10, "#6F84BC") + "".join(linie(f"M0 {y}H960", "#2F3F74", 3) for y in (446, 496))
    o += ell(440, 500, 420, 62, "#5B6DA8") + ring(440, 500, 380, 52, "#8294C8", 7) + ring(440, 500, 330, 42, "#4C5E99", 5)
    # Kissen
    o += schatten(398, 498, 232, 30, "#101A3D", .4)
    kis = "M178 448C178 410 280 396 390 396S602 410 602 448C602 494 510 514 390 514S178 494 178 448Z"
    o += pfad(kis, "#C9435A") + in_form(pfad(kis, "#000"), ell(390, 434, 214, 42, "#E9606A") + rect(470, 380, 160, 160, "#1B2440", 0, 'opacity=".16"') + "".join(linie(f"M{390+a*.55} 440Q{390+a*.86} 478 {390+a*.78} 520", "#A93550", 5) for a in (-220, -130, 0, 130, 220)))
    o += linie("M181 448C190 480 280 492 390 492S590 480 599 448", GELB, 6) + kreis(182, 452, 9, GELB_D) + linie("M182 458L170 492M182 458L184 496M182 458L196 488", GELB, 4)
    # Klangschale
    M1, M2, M3, MH = "#D9A441", "#B57E28", "#7E541C", "#F6D57E"
    o += ell(390, 438, 110, 16, "#6B1F30", 0, 'opacity=".45"')
    leib = "M202 254C204 368 262 440 390 440S576 368 578 254Z"
    o += pfad(leib, M1) + in_form(pfad(leib, "#000"), pfad("M470 240C520 320 500 410 420 460H620V240Z", M2) + pfad("M540 240C570 300 550 390 500 440H620V240Z", M3, 'opacity=".6"')
        + linie("M236 272C242 346 276 400 326 420", MH, 22) + linie("M270 280C274 326 286 356 302 374", "#FFF0BE", 7)
        + linie("M196 306C260 348 520 348 584 306", M3, 5) + linie("M200 320C266 364 514 364 580 320", MH, 4) + "".join(kreis(x, 340+22*(1-((x-390)/180)**2)-10, 4.5, M3) for x in range(238, 560, 32))
        + linie("M250 396C310 434 470 434 530 396", "#FFC16B", 7, 'opacity=".5"'))
    o += ell(390, 254, 189, 44, MH) + ell(390, 256, 172, 34, "#8D5F1F") + in_form(ell(390, 256, 172, 34, "#000"), ell(390, 270, 172, 34, "#B8842E") + ell(350, 278, 80, 14, "#E9BC55") + ell(466, 264, 40, 6, "#FFE6A4", 12))
    o += linie("M206 256C220 280 296 297 380 298", "#FFF3C9", 5) + ring(390, 262, 112, 19, "#E3B456", 3, .7)
    # Klöppel schlägt gerade an
    o += funkel(556, 218, 30, "#FFF7DA") + linie("M582 205l22-14M560 186l4-26M594 232l26 0", "#FFF3C9", 5)
    kl = pfad("M20 -10L190 -15C204 -15 204 15 190 15L20 10Z", HOLZ) + pfad("M20 0L196 3C200 9 196 15 190 15L20 10Z", HOLZ_D) + linie("M44 -6L160 -9", HOLZ_H, 3) + rect(-30, -23, 58, 46, "#E9606A", 20) + rect(-30, 2, 58, 21, "#C9435A", 10) + "".join(rect(x, -23, 7, 46, "#F9BC3C", 3) for x in (-14, 6)) + rect(150, -17, 12, 34, GELB_D, 4)
    o += g(kl, 570, 228, 1, -28)
    o += g(katze(), 674, 502, 1)
    o += "".join(linie(f"M{x} {y}h{s}l{-s} {s}h{s}", "#E4ECFF", w) for x, y, s, w in ((620, 366, 13, 4), (644, 332, 18, 5), (676, 290, 24, 6)))
    # kleine Maus schläft mit
    m = schatten(876, 512, 34, 6, "#101A3D", .35) + linie("M900 506C928 508 928 488 910 488", "#E8A0A0", 4) + pfad("M848 510C840 478 876 466 894 478C908 488 910 510 896 510Z", "#B9B4C4") + kreis(868, 476, 11, "#B9B4C4") + kreis(868, 476, 6, "#F0B4B4") + pfad("M862 482C846 486 836 500 834 506C846 512 864 510 874 502Z", "#C9C4D4") + kreis(835, 505, 3.5, "#C4545A") + linie("M850 494q6 5 12 0", "#3A2E44", 3)
    o += g(m, -48, 2)
    # Kerze
    o += schatten(122, 510, 60, 10, "#101A3D", .4) + schein(118, 388, 100, "#FFD37A", .75) + halb(rect(92, 420, 52, 84, CREME, 8), 122) + ell(118, 422, 26, 8, "#FFFDF4") + linie("M118 420V408", BRAUN_D, 3) + pfad("M118 374C136 394 132 410 118 410S100 394 118 374Z", "#FFB13D") + pfad("M118 388C127 398 125 408 118 408S109 398 118 388Z", "#FFF0A8") + ell(118, 505, 46, 10, "#8E6BBF") + rect(92, 494, 52, 10, "#8E6BBF", 4)
    return o

# ---------- 2 Bewegung und Entspannung ----------
def fuss(x, y, w, f, d):
    """Turnschuh, Ferse am Knöchel (x, y), w = Drehung"""
    return g(pfad("M-15 -10C-4 -16 8 -12 12 -4C28 -2 36 6 34 14H-14C-20 6 -20 -4 -15 -10Z", f) + pfad("M-17 8H35V14C35 18 30 19 26 19H-10C-16 19 -18 14 -17 8Z", "#FFFDF6") + linie("M-2 -6l10 6M-6 0l9 5", "#FFFFFF", 3), x, y, 1, w)
def springkind(x, y, s, haut, haar, frisur, kleid, hose, arme, beine, schuh, neig=0, mund="lacht", brille=None, tuch=(TUERKIS, TUERKIS_D), w=0, blick=0):
    """Kind im Sprung: (x, y) Taille, beine = ((kx, ky, fx, fy, drehung), …) Knie und Fuß je Seite, arme wie bei mensch"""
    h, hd = HAUT[haut]; o = ""
    for i, (kx, ky, fx, fy, dr) in enumerate(beine):
        hx = -24 if i == 0 else 24; hf, hfd = (h, hd) if i == 0 else (hd, hd); c = hose[0] if i == 0 else hose[1]
        o += linie(f"M{hx} 36L{kx} {ky}L{fx} {fy}", hf, 27)
        o += linie(f"M{hx} 34L{r_(hx+(kx-hx)*.72)} {r_(34+(ky-34)*.72)}", c, 41)
        o += linie(f"M{r_(kx+(fx-kx)*.68)} {r_(ky+(fy-ky)*.68)}L{fx} {fy}", "#FFFDF6", 27)
        o += g(fuss(0, 0, 0, *schuh), fx, fy, -1.05 if i == 0 else 1.05, -dr if i == 0 else dr)
    o += pfad("M-50 0H50L48 46Q24 56 0 40Q-24 56 -48 46Z", hose[0]) + pfad("M2 0H50L48 46Q24 56 2 42Z", hose[1])
    # gespreizte Finger
    for i, (ex, ey, hx, hy) in enumerate(arme):
        a = math.atan2(hy-ey, hx-ex); c = h if i == 0 else hd
        o += "".join(linie(f"M{hx} {hy}L{r_(hx+l*cos(a+d))} {r_(hy+l*sin(a+d))}", c, 9) for d, l in ((-.62, 26), (-.2, 30), (.22, 29), (1.25, 23) if i == 0 else (-1.25, 23)))
    cid = neu_id()
    ober = mensch(0, 0, 1, haut, haar, frisur, kleid, arme, mund, blick, None, brille, tuch, True, neig)
    o += f'<clipPath id="{cid}"><path d="M-300 -400H300V8H-300Z"/></clipPath><g clip-path="url(#{cid})">{ober}</g>' + rect(-50, 0, 100, 13, hose[1], 6)
    return g(o, x, y, s, w)

def schwung(x, y, r, a0, a1, f="#FFFFFF", w=7, deck=.85):
    return linie(f"M{r_(x+r*cos(a0))} {r_(y+r*sin(a0))}A{r} {r} 0 0 1 {r_(x+r*cos(a1))} {r_(y+r*sin(a1))}", f, w, f'opacity="{deck}"')

@bild("bewegung", (130, -130, 704, 704))
def bewegung():
    d, v = verlauf([(0, "#27B4B8", 1), (1, "#C6F2E6", 1)]); o = d + rect(0, -140, B, 740, v)
    # Sonnenstrahlen und Sonne
    o += g("".join(pfad("M0 0L760 -46V46Z", "#FFFFFF", f'opacity=".11" transform="rotate({a})"') for a in range(0, 360, 30)), 480, 250)
    o += sonne(84, 80, 44) + wolke(250, 76, .9) + wolke(842, 70, 1.15) + wolke(660, 140, .5, deck=.7)
    o += huegel(352, "#8FD3AE", 34, .4) + "".join(tanne(x, y, s, "#4FAE83", "#2F8A66") for x, y, s in ((50, 340, .55), (96, 352, .4), (902, 350, .62), (940, 362, .42))) + laubbaum(824, 372, .7, "#4FAE83", "#2F8A66", "#8FD3AE")
    o += huegel(396, "#63B95F", 24, 3.3) + pfad("M-10 452C200 420 420 470 640 440S880 438 970 446V600H-10Z", "#4FA650")
    o += "".join(blume(x, y, h, s, f, m, 6) for x, y, h, s, f, m in ((42, 520, 56, .8, CREME, GELB), (96, 540, 40, .8, GELB, ORANGE), (330, 540, 36, .7, CREME, GELB), (640, 542, 42, .75, ROT_H, GELB), (914, 522, 60, .85, CREME, GELB), (862, 544, 38, .7, GELB, ORANGE)))
    # Schatten: je höher das Kind, desto kleiner und blasser
    o += schatten(262, 486, 62, 13, "#123F2A", .3) + schatten(482, 502, 54, 11, "#123F2A", .26) + schatten(702, 484, 68, 14, "#123F2A", .32)
    # links: Hampelmann
    o += springkind(262, 302, .93, 3, "schwarz", "locken", (GELB, GELB_D), (NACHT, NACHT_D),
        ((-100, -98, -112, -180), (100, -98, 112, -180)), ((-50, 88, -84, 134, 16), (50, 88, 84, 134, 16)), (ROT, ROT_D), neig=-5)
    # Mitte: Strecksprung, am höchsten
    o += springkind(482, 296, .98, 0, "rot", "zoepfe", (ROT, ROT_D), (BLAU, BLAU_D),
        ((-78, -144, -58, -234), (78, -144, 58, -234)), ((-24, 90, -27, 140, 68), (24, 90, 27, 140, 68)), (GELB, GELB_D), mund="lacht")
    # rechts: Sprung mit angezogenen Beinen
    o += springkind(702, 306, .93, 2, "braun", "kurz", (LILA, LILA_D), ("#2F8A66", "#246B50"),
        ((-100, -98, -112, -180), (106, -90, 122, -170)), ((-70, 62, -46, 122, 34), (66, 66, 40, 120, 34)), (NACHT, NACHT_D), neig=7, brille=NACHT)
    # Schwungstriche
    for x, y in ((262, 440), (482, 466), (702, 440)):
        o += "".join(linie(f"M{x+a} {y}v{l}", "#FFFFFF", 6, 'opacity=".8"') for a, l in ((-30, 18), (0, 28), (30, 18)))
    o += schwung(262, 270, 176, pi*1.08, pi*1.22) + schwung(262, 270, 196, pi*1.1, pi*1.2, w=5) + schwung(702, 280, 170, -pi*.2, -pi*.06) + schwung(702, 280, 190, -pi*.18, -pi*.08, w=5) + funkel(386, 74, 15) + funkel(612, 62, 19) + funkel(600, 120, 9)
    # Frosch macht mit
    fr = linie("M-18 4L-42 20L-24 36M18 4L42 20L24 36", "#5E9E2E", 11) + linie("M-24 36l-12 4M24 36l12 4", "#5E9E2E", 6) + linie("M-18 -8L-40 -28M18 -8L40 -28", "#8CCB45", 9) + ell(0, -2, 27, 23, "#8CCB45") + ell(0, 7, 17, 12, "#E4F3A8") + kreis(-14, -23, 12, "#8CCB45") + kreis(14, -23, 12, "#8CCB45") + kreis(-14, -24, 7, "#FFFDF6") + kreis(14, -24, 7, "#FFFDF6") + kreis(-13, -23, 3.5, NACHT) + kreis(13, -23, 3.5, NACHT) + linie("M-11 -8Q0 2 11 -8", "#2F5E1C", 3.5)
    o += schatten(592, 510, 30, 6, "#123F2A", .25) + g(fr, 592, 458, .95, -12)
    o += gras(150, 540, 1, "#2F7F3A") + gras(424, 548, .9, "#2F7F3A") + gras(788, 540, 1.1, "#2F7F3A") + gras(20, 548, 1.2, "#2F7F3A")
    return o

# ---------- Würfel (auch für den Koffer) ----------
# Flächen als (Augen, Normale, u, v); 1–6, 2–5, 3–4 liegen gegenüber, 1→2→3 um die gemeinsame Ecke gegen den Uhrzeiger
_SEITEN = [(1, (1, 0, 0), (0, 1, 0), (0, 0, 1)), (6, (-1, 0, 0), (0, 0, 1), (0, 1, 0)), (2, (0, 1, 0), (0, 0, 1), (1, 0, 0)),
           (5, (0, -1, 0), (1, 0, 0), (0, 0, 1)), (3, (0, 0, 1), (1, 0, 0), (0, 1, 0)), (4, (0, 0, -1), (0, 1, 0), (1, 0, 0))]
_AUGEN = {1: [(0, 0)], 2: [(-1, -1), (1, 1)], 3: [(-1, -1), (0, 0), (1, 1)], 4: [(-1, -1), (1, -1), (-1, 1), (1, 1)],
          5: [(-1, -1), (1, -1), (0, 0), (-1, 1), (1, 1)], 6: [(-1, -1), (-1, 0), (-1, 1), (1, -1), (1, 0), (1, 1)]}
def wuerfel(cx, cy, s, gier, kipp, rolle=0, toene=("#FFFDF6", "#F4E2C0", "#DCC193"), auge=NACHT):
    """s = halbe Kante. gier um die Hochachse, kipp nach vorn, rolle in der Bildebene (Grad)"""
    a, b, c = (math.radians(t) for t in (gier, kipp, rolle))
    def dreh(p):
        x, y, z = p
        x, z = x*cos(a)+z*sin(a), -x*sin(a)+z*cos(a)
        y, z = y*cos(b)-z*sin(b), y*sin(b)+z*cos(b)
        return x*cos(c)-y*sin(c), x*sin(c)+y*cos(c), z
    pr = lambda p: (cx+s*dreh(p)[0], cy-s*dreh(p)[1])
    sicht = []
    for n, nn, u, v in _SEITEN:
        r = dreh(nn)
        if r[2] > .03: sicht.append((-.45*r[0]+.7*r[1]+.45*r[2], n, nn, u, v))
    sicht.sort(reverse=True)
    ecken = lambda nn, u, v, k: [pr(tuple(nn[i]+k*(a_*u[i]+b_*v[i]) for i in range(3))) for a_, b_ in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
    o = "".join(poly(ecken(nn, u, v, 1), toene[i], f'stroke="{toene[i]}" stroke-width="{r_(s*.26)}" stroke-linejoin="round"') for i, (_, n, nn, u, v) in enumerate(sicht))
    for i, (_, n, nn, u, v) in enumerate(sicht):
        if i == 0: o += poly(ecken(nn, u, v, .97), "none", f'stroke="#FFFFFF" stroke-width="{r_(s*.07)}" stroke-linejoin="round" opacity=".9"')
        for p, q in _AUGEN[n]:
            o += poly([pr(tuple(nn[k]+(p*.54+.17*cos(t*pi/6))*u[k]+(q*.54+.17*sin(t*pi/6))*v[k] for k in range(3))) for t in range(12)], ROT if n == 1 else auge)
    return o

# ---------- 3 Spiele ----------
def _pr(x, z):
    Z = 1+.75*z; return 480+x/Z, -296+816/Z
def _scheibe(x, z, rx, rz, f, dy=0, e=""):
    return poly([(lambda p: (p[0], p[1]+dy))(_pr(x+rx*cos(t*pi/10), z+rz*sin(t*pi/10))) for t in range(20)], f, e)
def figur(x, y, s, f, d, h):
    """Spielfigur, Fußmitte (x, y), etwa 160·s hoch"""
    o = schatten(20, 4, 54, 15, "#4A1410", .35)
    fuss_ = "M-44 -16C-44 -30 44 -30 44 -16V-4C44 12 -44 12 -44 -4Z"
    o += pfad(fuss_, d) + ell(0, -16, 44, 13, f)
    leib = "M-34 -18C-30 -40 -14 -62 -13 -92H13C14 -62 30 -40 34 -18C20 -4 -20 -4 -34 -18Z"
    o += pfad(leib, f) + in_form(pfad(leib, "#000"), pfad("M6 -100C8 -60 24 -36 16 0H60V-100Z", d)) + linie("M-22 -26C-16 -42 -9 -58 -7 -78", h, 6)
    o += ell(0, -90, 25, 9, d) + ell(0, -93, 25, 8, f)
    o += kreis(0, -124, 33, f) + in_form(kreis(0, -124, 33, "#000"), kreis(12, -112, 36, d) + kreis(-4, -128, 29, f)) + ell(-13, -137, 10, 7, h, -35) + kreis(-19, -125, 3, h)
    return g(o, x, y, s)
def kaefer(x, y, s=1, w=0):
    return g(linie("M-14 -8l-8 -6M-14 4l-9 3M2 -14l1 -9M2 12l1 9M12 -8l8 -7M12 6l9 4", NACHT, 3) + kreis(15, -1, 9, NACHT) + ell(0, -1, 16, 14, ROT) + pfad("M-16 -1H16A16 14 0 0 1 -16 -1Z", ROT_D) + linie("M-16 -1H12", NACHT, 2.5) + "".join(kreis(a, b, 3.2, NACHT) for a, b in ((-7, -7), (3, -8), (-6, 6), (5, 7))) + kreis(18, -5, 2, "#FFF"), x, y, s, w)

@bild("spiele", (215, -50, 590, 590))
def spiele():
    o = rect(0, -80, B, 700, "#E9624C") + pfad("M0 -60H638L222 600H0Z", "#F07761") + schein(420, 190, 420, "#FFD9B0", .5)
    o += "".join(linie(f"M0 {y}C300 {y-14} 640 {y+16} 960 {y}", "#DD5541", 4) for y in (-4, 70, 140, 488, 562))
    # Spielbrett mit Kante
    ecken = [_pr(-452, 0), _pr(452, 0), _pr(462, 1.02), _pr(-462, 1.02)]
    o += poly([(x+16, y+26) for x, y in ecken], "#7E231A", 'opacity=".35"')
    o += poly([ecken[0], ecken[1], (ecken[1][0], ecken[1][1]+20), (ecken[0][0], ecken[0][1]+20)], "#1F6A6E") + poly(ecken, "#2C8C8C") + poly([_pr(-432, .03), _pr(432, .03), _pr(442, .99), _pr(-442, .99)], "#BFE8D2") + poly([_pr(-432, .03), _pr(-150, .03), _pr(-330, .99), _pr(-442, .99)], "#D2F2E0")
    # Wiese, Teich, Bäumchen auf dem Brett
    o += _scheibe(170, .2, 120, .09, "#7FC4E8") + _scheibe(150, .19, 76, .05, "#A8DAF2") + _scheibe(40, .52, 70, .09, "#9ED9B4") + _scheibe(-370, .36, 62, .1, "#9ED9B4") + _scheibe(360, .26, 56, .08, "#9ED9B4")
    for x, z, s in ((64, .42, .44), (6, .47, .34), (-370, .34, .56), (378, .25, .52), (-384, .9, .4), (-60, .96, .34), (-330, .94, .3)):
        p = _pr(x, z); o += schatten(p[0]+10*s, p[1], 36*s, 9*s, "#14503F", .3) + tanne(p[0], p[1], s)
    ent = _pr(160, .2); o += g(ell(0, 0, 20, 13, GELB) + kreis(14, -14, 11, GELB) + pfad("M22 -16L36 -12L22 -8Z", ORANGE) + kreis(17, -17, 2.5, NACHT) + linie("M-12 -1Q0 8 10 -1", GELB_D, 4) + linie("M-30 10H28", "#FFFFFF", 4), ent[0], ent[1])
    # Weg: Felder gleichmäßig entlang einer Kurve
    P = [(-366, .13), (-236, .1), (-112, .15), (-44, .3), (-106, .46), (-228, .54), (-262, .70), (-166, .83), (-20, .83), (90, .68), (178, .49), (300, .47), (356, .62), (306, .76), (222, .84)]
    fein = []
    for i in range(len(P)-1):
        p0, p1, p2, p3 = P[max(0, i-1)], P[i], P[i+1], P[min(len(P)-1, i+2)]
        for k in range(20):
            t = k/20
            fein.append(tuple(.5*(2*p1[j]+(p2[j]-p0[j])*t+(2*p0[j]-5*p1[j]+4*p2[j]-p3[j])*t*t+(3*p1[j]-p0[j]-3*p2[j]+p3[j])*t**3) for j in range(2)))
    fein.append(P[-1])
    mass = lambda a, b: math.hypot(a[0]-b[0], (a[1]-b[1])*520)
    lang = [0]
    for a, b in zip(fein, fein[1:]): lang.append(lang[-1]+mass(a, b))
    n = 20; felder = [fein[min(range(len(fein)), key=lambda k: abs(lang[k]-lang[-1]*i/n))] for i in range(n+1)]
    o += linie("M"+"L".join(f"{r_(_pr(*p)[0])} {r_(_pr(*p)[1])}" for p in fein[::4]), "#FFF3DC", 30, 'opacity=".9"')
    F = [(ROT, ROT_D), (GELB, GELB_D), (BLAU, BLAU_D), (GRUEN, GRUEN_D), (CREME, "#E3CFA2")]
    for i, (x, z) in enumerate(felder[:-1]):
        f, fd = F[i % 5]; o += _scheibe(x, z, 45, .058, fd, 7) + _scheibe(x, z, 45, .058, f) + _scheibe(x-7, z+.012, 22, .024, "#FFFFFF", 0, 'opacity=".35"')
    # Start: Fähnchen
    a = _pr(-430, .2); o += linie(f"M{a[0]} {a[1]}v-74", BRAUN, 7) + pfad(f"M{a[0]+3} {a[1]-74}l52 14l-52 18Z", ROT)
    # Schatz am Ziel
    zx, zy = _pr(*felder[-1]); zy += 8
    o += _scheibe(felder[-1][0], felder[-1][1], 92, .1, GELB_H, 0, 'opacity=".75"') + schein(zx, zy-46, 120, "#FFE27A", .95) + schatten(zx+8, zy+2, 66, 12, "#14503F", .35)
    o += pfad(f"M{zx-54} {zy-52}V{zy-78}C{zx-54} {zy-118} {zx+54} {zy-118} {zx+54} {zy-78}V{zy-52}Z", BRAUN) + pfad(f"M{zx-44} {zy-56}V{zy-76}C{zx-44} {zy-106} {zx+44} {zy-106} {zx+44} {zy-76}V{zy-56}Z", BRAUN_D)
    o += "".join(kreis(zx+a_, zy-52+b_, 12, GELB_D) + kreis(zx+a_-1, zy-54+b_, 9, GELB) for a_, b_ in ((-34, -2), (-18, -12), (0, -16), (20, -11), (36, -2), (-6, -2), (10, -4), (-24, 0), (24, 0))) + poly(((zx-6, zy-82), (zx+6, zy-92), (zx+18, zy-82), (zx+6, zy-66)), "#5FD0E0") + poly(((zx-6, zy-82), (zx+6, zy-92), (zx+6, zy-66)), "#A8ECF4")
    o += rect(zx-54, zy-50, 108, 52, HOLZ, 6) + rect(zx+22, zy-50, 32, 52, HOLZ_D, 6) + rect(zx-54, zy-50, 108, 10, GELB_D) + rect(zx-38, zy-50, 10, 52, GELB_D) + rect(zx+28, zy-50, 10, 52, "#B8781A") + rect(zx-10, zy-46, 20, 24, GELB, 4) + kreis(zx, zy-36, 4, BRAUN_D) + rect(zx-2, zy-36, 4, 9, BRAUN_D)
    o += funkel(zx-66, zy-100, 17) + funkel(zx+62, zy-118, 12) + funkel(zx+78, zy-60, 9)
    # Spielfiguren auf Feldern
    for i, (f, d, h) in sorted(((16, (GRUEN, GRUEN_D, GRUEN_H)), (8, (GELB, GELB_D, "#FFF0C0")), (5, (BLAU, BLAU_D, BLAU_H)), (2, (ROT, ROT_D, "#FFB3A2"))), key=lambda t: -felder[t[0]][1]):
        x, z = felder[i]; p = _pr(x, z); o += figur(p[0], p[1]+3, 1.2/(1+.75*z), f, d, h)
    a = _pr(*felder[3]); o += kaefer(a[0]+2, a[1]-6, 1.15, -30)
    # zwei rollende Würfel
    o += schatten(684, 500, 62, 15, "#14503F", .3) + schatten(764, 228, 30, 8, "#14503F", .25)
    o += wuerfel(672, 410, 52, -36, 34, -14) + wuerfel(720, 100, 40, 38, 40, 20)
    o += schwung(672, 410, 92, pi*1.05, pi*1.4) + schwung(672, 410, 112, pi*1.1, pi*1.32, w=6) + schwung(720, 100, 74, pi*1.15, pi*1.55) + schwung(720, 100, 92, pi*1.22, pi*1.46, w=5)
    return o

# ---------- 4 Stundenabschluss und Feedback ----------
def zeigehand(x, y, w, haut, kleid, s=1, spiegel=False):
    """Kinderhand, die mit dem Zeigefinger einen Punkt andrückt: Fingerkuppe bei (x, y), Arm läuft nach unten weg (w = Drehung)"""
    h, d = HAUT[haut]; f, fd = kleid
    o = linie("M16 112L26 200", h, 46) + linie("M32 118L42 196", d, 16)
    o += pfad("M-14 186L60 174L110 470H20Z", f) + pfad("M36 178L60 174L110 470H70Z", fd) + pfad("M-15 180L60 168L65 198L-9 210Z", fd) + pfad("M-13 186L61 174L62 180L-12 192Z", "#FFFFFF", 'opacity=".35"')
    o += linie("M-6 112C-26 100 -34 84 -34 64", h, 25) + ell(14, 92, 38, 40, h) + in_form(ell(14, 92, 38, 40, "#000"), ell(52, 112, 34, 50, d))
    o += linie("M20 76L24 56", h, 23) + linie("M36 84L44 68", d, 23) + linie("M44 100L55 88", d, 22) + linie("M12 68q10 6 8 18M31 74q10 8 6 18M42 92q8 8 2 16", d, 3)
    o += linie("M0 12L4 80", h, 27) + ell(-1, 14, 6, 9, "#FFE9DA", 0, 'opacity=".7"') + linie("M-9 46q8 4 17 0", d, 3)
    return g((f'<g transform="scale(-1 1)">{o}</g>' if spiegel else o), x, y, s, w)

@bild("abschluss", (282, 0, 544, 540))
def abschluss():
    d, v = verlauf([(0, "#F9A64A", 1), (1, "#F2863A", 1)], "schraeg"); o = d + rect(0, 0, B, H, v)
    o += rect(0, 462, B, 78, "#A8572F") + rect(0, 462, B, 12, "#7E3E22") + "".join(linie(f"M{x} 476L{x-40} 540", "#8F4826", 4) for x in range(60, 1100, 130))
    # Fenster mit tiefer Sonne
    d, v = verlauf([(0, "#F58A72", 1), (.55, "#FFBE5C", 1), (1, "#FFE9A8", 1)])
    himmel = rect(44, 64, 198, 250, v, 6)
    o += rect(28, 48, 230, 282, CREME, 12) + d + himmel + in_form(rect(44, 64, 198, 250, "#000"), sonne(108, 236, 34, "#FFF3C0") + wolke(190, 120, .55, "#FFE0B8") + pfad("M30 268Q110 236 180 262T260 250V330H30Z", "#B9566A") + laubbaum(204, 300, .55, "#8E3F5C", "#74304C", "#A4506B") + pfad("M30 292Q120 270 260 296V330H30Z", "#7C3350"))
    o += rect(139, 60, 9, 258, CREME) + rect(44, 164, 198, 8, CREME) + rect(18, 318, 250, 20, "#FFF9EC", 6) + rect(18, 338, 250, 9, "#7E3E22", 0, 'opacity=".25"')
    # Vogel auf der Fensterbank hat auch einen Punkt abbekommen
    o += linie("M82 310v10M98 310v10", NACHT, 4) + g(pfad("M-32 -4L-56 -16L-50 6Z", BLAU_D) + ell(0, 0, 34, 27, BLAU) + ell(8, 8, 22, 17, CREME) + pfad("M-22 -6C-6 -16 10 -4 10 8C-4 16 -20 10 -22 -6Z", BLAU_D) + kreis(20, -20, 19, BLAU) + pfad("M36 -24L52 -18L36 -12Z", GELB_D) + kreis(26, -21, 3.6, NACHT) + kreis(25, -22, 1.2, "#FFF") + kreis(14, -34, 8, ROT), 90, 288, 1)
    # Lichtbahn über die Wand
    o += g(pfad("M0 0L560 150V420L0 250Z", "#FFF2C4", 'opacity=".16"'), 244, 64)
    # Plakat mit Zielscheibe
    o += rect(344, 30, 440, 436, "#7E2E14", 10, 'opacity=".25"') + rect(332, 16, 440, 436, "#FFFBF0", 10)
    cx, cy = 552, 234
    for r, f in ((196, "#3B5FB8"), (193, "#8FB0F0"), (150, "#FFF3DC"), (106, "#F58A72"), (62, "#FFE39A"), (22, "#E9553D")): o += kreis(cx, cy, r, f)
    o += linie(f"M{cx} {cy-204}V{cy+204}M{cx-204} {cy}H{cx+204}", "#3B5FB8", 6)
    # je Ecke ein Zeichen: Stimmung, Lernen, Miteinander, Material
    o += kreis(372, 56, 25, GELB) + kreis(363, 50, 3.5, NACHT) + kreis(381, 50, 3.5, NACHT) + linie("M360 62q12 13 24 0", NACHT, 4.5)
    o += g(poly([((27 if k % 2 == 0 else 12)*sin(k*pi/5), -(27 if k % 2 == 0 else 12)*cos(k*pi/5)) for k in range(10)], GELB_D), 732, 58)
    o += kreis(362, 396, 11, GRUEN) + pfad("M344 430C344 404 380 404 380 430Z", GRUEN) + kreis(390, 400, 10, TUERKIS) + pfad("M374 432C374 408 406 408 406 432Z", TUERKIS)
    o += pfad("M704 398Q718 390 732 400Q746 390 760 398V428Q746 422 732 432Q718 422 704 428Z", ROT) + pfad("M710 400Q720 397 729 404V424Q720 418 710 420ZM735 404Q744 397 754 400V420Q744 418 735 424Z", CREME)
    o += "".join(g(rect(-30, -12, 60, 24, "#FFF3C4", 3, 'opacity=".82"') + rect(-30, 4, 60, 8, "#E8CF8A", 0, 'opacity=".5"'), x, y, 1, w) for x, y, w in ((338, 24, -45), (766, 24, 45), (338, 444, 45), (766, 444, -45)))
    # Klebepunkte: viele nah der Mitte
    pkt = lambda x, y, f, fd: kreis(x+1.5, y+2, 12, "#4A1A10", 'opacity=".22"') + kreis(x, y, 12, fd) + kreis(x, y, 9.5, f) + linie(f"M{x-6} {y-1}A6 6 0 0 1 {x-1} {y-6}", "#FFFFFF", 2.5, 'opacity=".75"')
    R, G_, BL, LI = (ROT, ROT_D), (GRUEN, GRUEN_D), (BLAU, BLAU_D), ("#8A5FC0", "#5F3D92")
    for a, b, f in ((-30, -26, G_), (-18, -54, BL), (-56, -18, LI), (-42, -68, G_), (-84, -46, R), (-24, -110, BL),
                    (24, -30, R), (52, -16, G_), (30, -60, LI), (70, -52, BL), (18, -92, G_), (118, -82, R),
                    (-28, 24, BL), (-50, 50, G_), (-18, 56, R), (-72, 20, LI), (-96, 66, BL),
                    (26, 28, LI), (56, 24, BL), (34, 62, G_), (16, 120, R)):
        o += pkt(cx+a, cy+b, *f)
    # zwei Kinderhände kleben gerade
    a, b = (cx-80, cy+88), (cx+92, cy+58)
    o += pkt(a[0], a[1], GRUEN, GRUEN_D).replace('r="12"', 'r="17"') + pkt(b[0], b[1], "#8A5FC0", "#5F3D92").replace('r="12"', 'r="17"')
    o += "".join(linie(f"M{x+c} {y+e}l{c*.45} {e*.45}", "#FFFDF0", 5) for x, y in (a, b) for c, e in ((-26, -10), (-12, -27), (10, -28)))
    o += zeigehand(a[0]-1, a[1]+8, 9, 3, (TUERKIS, TUERKIS_D), 1.02, True) + zeigehand(b[0]+1, b[1]+8, -8, 0, (LILA, LILA_D), 1.02)
    # Schulranzen steht bereit
    rz = schatten(8, 6, 92, 14, "#3A1408", .4) + linie("M-34 -150C-30 -186 30 -186 34 -150", NACHT, 13)
    rz += rect(-78, -158, 156, 160, "#2C8C8C", 34) + in_form(rect(-78, -158, 156, 160, "#000", 34), rect(30, -170, 80, 190, TUERKIS_D))
    rz += pfad("M-78 -122C-78 -170 78 -170 78 -122V-82C40 -60 -40 -60 -78 -82Z", ROT) + pfad("M30 -156C62 -154 78 -142 78 -122V-82C66 -74 50 -70 30 -67Z", ROT_D) + rect(-52, -56, 104, 46, TUERKIS_D, 12) + rect(-46, -52, 70, 8, "#4FB0AE", 4)
    rz += "".join(rect(x, -92, 22, 34, CREME, 5) + rect(x+4, -76, 14, 11, GELB, 2) for x in (-40, 18)) + kreis(0, -126, 17, GELB) + linie("M-78 -96C-102 -80 -100 -30 -78 -16", NACHT, 12)
    o += g(rz, 874, 510, .92)
    return o

# ---------- 5 Jahreskreis und Feste ----------
def schneeflocke(x, y, r, f="#FFFFFF"):
    return linie("".join(f"M{r_(x-r*cos(a))} {r_(y-r*sin(a))}L{r_(x+r*cos(a))} {r_(y+r*sin(a))}" for a in (pi/2, pi/6, -pi/6)), f, max(2.5, r*.28))
def tulpe(x, y, h, f, d):
    return linie(f"M{x} {y}V{y-h}", "#3C8F4C", 6) + blatt(x, y, h*.75, 10, -112, "#4FA85C", "#3C8F4C") + blatt(x, y, h*.6, 9, -64, "#4FA85C", "#3C8F4C") + pfad(f"M{x-17} {y-h-30}L{x-8} {y-h-18}L{x} {y-h-34}L{x+8} {y-h-18}L{x+17} {y-h-30}C{x+22} {y-h+8} {x-22} {y-h+8} {x-17} {y-h-30}Z", f) + pfad(f"M{x} {y-h-34}L{x+8} {y-h-18}L{x+17} {y-h-30}C{x+21} {y-h} {x+12} {y-h+4} {x} {y-h+4}Z", d)

@bild("jahreskreis", (185, -70, 620, 620))
def jahreskreis():
    G = (325, 480, 635)
    d, v = verlauf([(0, "#BFE3F7", 1), (.2, "#BFE3F7", 1), (.45, "#D9E6EC", 1), (.62, "#FBE3C6", 1), (.77, "#DDD3D8", 1), (.93, "#AFC0E8", 1), (1, "#AFC0E8", 1)], "waagerecht")
    o = d + rect(0, -100, B, 700, v) + schein(480, 190, 420, "#FFF8E4", .8) + wolke(86, 112, .7) + sonne(890, 96, 26, "#FFF0C8") + wolke(866, 122, .8, "#EDF2FF")
    # Boden in vier Streifen wie das Jahr
    o += rect(-10, 538, 360, 62, "#A9D468") + rect(340, 538, 160, 62, "#7FC15A") + rect(480, 538, 160, 62, "#E2B455") + rect(630, 538, 340, 62, "#EFF5FF")
    o += pfad("M-10 430Q240 392 480 408T970 420V550H-10Z", "#A9D468")
    o += pfad("M322 408Q420 398 480 408T640 414C610 450 660 500 630 550H340C370 500 300 450 322 408Z", "#7FC15A") + pfad("M480 408Q560 420 640 414C610 450 660 500 630 550H480C510 500 450 450 480 408Z", "#E2B455") + pfad("M642 414Q780 430 970 420V550H632C662 500 612 450 642 414Z", "#EFF5FF")
    o += linie("M660 510q60 -16 130 0M780 466q50 -12 100 2", "#D3E0F5", 6)
    # Stamm mit Ästen
    st = "M446 476C462 440 462 380 456 300L356 220L372 204L462 268L466 130H494L498 262L590 196L606 214L506 304C500 380 502 440 522 476Q500 466 484 480Q466 468 446 476Z"
    # Krone
    ks = [(480, 130, 112), (380, 134, 92), (582, 134, 92), (284, 186, 84), (676, 186, 84), (246, 250, 62), (714, 250, 62), (318, 270, 76), (642, 270, 76), (420, 250, 92), (540, 250, 92), (480, 200, 110)]
    form = "".join(kreis(a, b, c, "#000") for a, b, c in ks)
    def teil(x0, x1, inhalt):
        ci = neu_id()
        ab = f"V0C{x0+26} 90 {x0-26} 150 {x0} 210C{x0+26} 270 {x0+24} 320 {x0} 420" if x0 > 0 else "V420"
        auf = f"C{x1+24} 320 {x1+26} 270 {x1} 210C{x1-26} 150 {x1+26} 90 {x1} 0V-20" if x1 < 960 else "V-20"
        return f'<clipPath id="{ci}"><path d="M{x0} -20{ab}H{x1}{auf}Z"/></clipPath><g clip-path="url(#{ci})">{inhalt}</g>'
    z = random.Random(7)
    def streu(x0, x1, n, abstand):
        p = []
        for _ in range(3000):
            x, y = z.uniform(x0, x1), z.uniform(30, 345)
            if any((x-a)**2+(y-b)**2 < (c-12)**2 for a, b, c in ks) and all((x-a)**2+(y-b)**2 > abstand**2 for a, b in p): p.append((x, y))
            if len(p) == n: break
        return p
    krone = lambda f: form.replace("#000", f)
    schatten_k = lambda f: in_form(form, ell(520, 366, 320, 110, f, 0, 'opacity=".5"'))
    # Frühling: Blüten
    bluete = lambda x, y, s, f: g("".join(kreis(9*cos(2*pi*i/5-pi/2), 9*sin(2*pi*i/5-pi/2), 8, f) for i in range(5)) + kreis(0, 0, 5, GELB), x, y, s)
    fr = krone("#9CD46A") + schatten_k("#6DB54F") + "".join(bluete(x, y, z.uniform(.8, 1.25), ("#FFFFFF", "#FFC2D4", "#FF9DBB")[i % 3]) for i, (x, y) in enumerate(streu(150, 340, 34, 27)))
    # Sommer: volles Grün mit Kirschen
    so = krone("#3FA35A") + schatten_k("#23704A") + "".join(blatt(x, y, 30, 10, z.uniform(-60, 60), "#63C06A" if i % 3 else "#8FD67A", "#4FAE60") for i, (x, y) in enumerate(streu(300, 480, 34, 25)))
    so += "".join(linie(f"M{x-9} {y}Q{x-4} {y-20} {x+3} {y-24}Q{x+6} {y-12} {x+10} {y+3}", "#1F5A36", 3) + kreis(x-9, y+4, 10, ROT) + kreis(x+10, y+7, 10, ROT_D) + kreis(x-12, y+1, 3, ROT_H) for x, y in ((372, 150), (428, 232), (404, 92), (350, 262), (452, 160)))
    # Herbst: buntes Laub
    he = krone("#F2A93B") + schatten_k("#C9652A") + "".join(blatt(x, y, 36, 14, z.uniform(-180, 180), *((ROT, ROT_D), (GELB, GELB_D), (ORANGE, ORANGE_D), ("#A8502C", "#8A3F22"))[i % 4]) for i, (x, y) in enumerate(streu(470, 660, 46, 24)))
    # Winter: Schnee auf kahlen Ästen
    wi = krone("#E4ECFB") + schatten_k("#B5C6EA")
    wi += linie("M620 290L700 210L760 190M700 210L696 130M660 250L740 280M640 170L690 176L736 130M668 224L642 150L666 100", "#8A6A5C", 11) + linie("M724 198l8 -34M696 164l-30 -24M722 273l14 26M736 130l24 -4M666 100l26 -18", "#8A6A5C", 6)
    wi += linie("M668 236L698 208L752 190M697 196L696 140M668 270L736 275M644 164L688 170L730 134M660 214L642 152L662 106", "#FFFFFF", 7) + "".join(kreis(x, y, r, "#FFFFFF") for x, y, r in ((700, 206, 13), (748, 186, 10), (696, 130, 11), (740, 280, 11), (736, 128, 11), (666, 98, 12), (642, 150, 10)))
    o += schatten(492, 478, 74, 11, "#1F4A2A", .28)
    o += teil(0, G[0]+2, fr) + teil(G[0], G[1]+2, so) + teil(G[1], G[2]+2, he) + teil(G[2], 960, wi)
    o += pfad(st, BRAUN) + in_form(pfad(st, "#000"), rect(486, 100, 140, 400, BRAUN_D) + linie("M462 440q8 -30 4 -70M476 390q4 -40 -2 -70", "#A5673E", 6))
    o += "".join(blatt(x, y, 34, 12, w, "#63C06A", "#4FAE60") for x, y, w in ((366, 214, -160), (368, 208, -95), (362, 218, 140), (372, 206, -45)))
    o += "".join(blatt(x, y, 36, 13, w, f, d_) for x, y, w, f, d_ in ((596, 204, -20, ROT, ROT_D), (592, 200, -85, GELB, GELB_D), (600, 210, 40, ORANGE, ORANGE_D), (588, 200, -135, "#A8502C", "#8A3F22")))
    # Astloch mit Eule
    o += ell(478, 372, 19, 25, "#3E2012") + kreis(478, 374, 15, "#C9955E") + kreis(471, 370, 6.500, "#FFFDF6") + kreis(485, 370, 6.500, "#FFFDF6") + kreis(472, 371, 3, NACHT) + kreis(484, 371, 3, NACHT) + pfad("M474 376L482 376L478 384Z", GELB_D)
    # fallende Blätter und Flocken
    o += "".join(blatt(x, y, 24, 10, w, f, d_) for x, y, w, f, d_ in ((586, 352, 40, ORANGE, ORANGE_D), (622, 394, -30, ROT, ROT_D), (548, 372, 110, GELB, GELB_D)))
    o += "".join(schneeflocke(x, y, r) for x, y, r in ((786, 246, 9), (756, 328, 7), (816, 180, 6), (690, 340, 8), (840, 296, 9), (728, 380, 6)))
    o += "".join(ell(x, y, 8, 5, "#FF9DBB", w) for x, y, w in ((196, 322, 30), (232, 372, -40), (316, 356, 60)))
    # Frühling: Tulpen und Osterei
    m = ""
    m += schatten(262, 494, 66, 10, "#2C5A1E", .3) + tulpe(214, 492, 58, ROT, ROT_D) + tulpe(312, 490, 50, "#FF8FB0", "#E86A90") + tulpe(238, 484, 76, GELB, GELB_D)
    ei = "M274 432C300 432 314 468 314 484C314 508 296 520 274 520S234 508 234 484C234 468 248 432 274 432Z"
    m += pfad(ei, "#5CB8E4") + in_form(pfad(ei, "#000"), linie("M226 470l12 -10 12 10 12 -10 12 10 12 -10 12 10 12 -10 12 10", "#FFF3DC", 7) + rect(226, 484, 100, 13, ROT) + "".join(kreis(x, 509, 5, GELB) for x in (248, 268, 288, 308)) + rect(290, 420, 40, 110, "#1B2440", 0, 'opacity=".14"')) + ell(256, 452, 7, 12, "#FFFFFF", 30, 'opacity=".55"')
    o += g(m, 22, 0)
    # Sommer: Wasserball und Eimer
    m = ""
    m += schatten(388, 508, 48, 9, "#2C5A1E", .3)
    m += kreis(388, 462, 46, "#FFFDF6") + in_form(kreis(388, 462, 46, "#000"), pfad("M388 428C356 440 340 480 352 520H320V410Z", ROT) + pfad("M388 428C380 454 380 490 392 520H430C412 488 402 450 388 428Z", BLAU) + pfad("M388 428C412 438 440 450 452 462V410Z", GELB) + pfad("M396 418C436 440 450 490 424 530H460V418Z", "#1B2440", 'opacity=".14"')) + kreis(388, 428, 7, ROT_D) + ell(368, 440, 10, 7, "#FFFFFF", -30, 'opacity=".8"')
    o += g(m, 8, 0)
    # Herbst: Kürbis und Laterne
    m = ""
    m += schatten(566, 510, 62, 10, "#7A4A1A", .3)
    m += linie("M566 448c-4 -16 4 -24 14 -26", "#4C7A2A", 10) + ell(532, 480, 27, 31, ORANGE_D) + ell(600, 480, 27, 31, "#C25A10") + ell(548, 478, 27, 35, ORANGE) + ell(584, 478, 27, 35, ORANGE_D) + ell(566, 478, 24, 36, "#FF9E45") + linie("M556 456q-8 20 0 44", "#FFBE78", 5)
    m += linie("M668 502L642 352Q638 336 622 340V356", BRAUN_D, 7) + schein(622, 396, 70, "#FFDC6E", .9) + ell(622, 398, 33, 37, "#FFC933") + in_form(ell(622, 398, 33, 37, "#000"), rect(584, 362, 24, 74, ROT) + rect(636, 362, 24, 74, ROT) + ell(622, 398, 16, 40, "#FFE680")) + rect(604, 354, 36, 12, NACHT, 4) + rect(606, 430, 32, 11, NACHT, 4) + linie("M622 441v12", GELB_D, 4) + kreis(622, 458, 5, ROT)
    m += schatten(668, 504, 14, 4, "#7A4A1A", .3)
    o += g(m, -6, 0)
    # Winter: Schneemann
    m = ""
    m += schatten(724, 508, 68, 11, "#5A6E9E", .35)
    kugel = lambda x, y, r: kreis(x, y, r, "#FFFFFF") + in_form(kreis(x, y, r, "#000"), kreis(x+r*.45, y+r*.3, r*1.02, "#D5E1F8") + kreis(x-r*.12, y-r*.14, r*.86, "#FFFFFF"))
    m += linie("M700 432L668 404M678 414l-12 4M748 432L780 402M768 413l14 4", "#6B4530", 6) + kugel(724, 472, 40) + kugel(724, 422, 29) + kugel(724, 376, 23)
    m += rect(703, 392, 42, 12, ROT, 6) + pfad("M733 398L742 436L728 438L724 402Z", ROT_D) + kreis(716, 372, 3.5, NACHT) + kreis(734, 372, 3.5, NACHT) + pfad("M724 376L752 383L723 387Z", ORANGE) + linie("M713 387q11 8 20 1", NACHT, 3) + "".join(kreis(724, y, 4, NACHT) for y in (418, 434, 458)) + rect(704, 348, 40, 8, NACHT, 3) + rect(711, 324, 26, 28, NACHT, 3) + rect(711, 341, 26, 8, ROT)
    o += g(m, -12, 0)
    # Wimpelkette
    o += linie("M-10 14Q240 70 480 30T970 14", "#8A5A40", 4)
    pts = []
    for p0, c, p1 in (((-10, 14), (240, 70), (480, 30)), ((480, 30), (720, -10), (970, 14))):
        for k in range(8):
            t = (k+.5)/8; pts.append(tuple((1-t)**2*p0[i]+2*(1-t)*t*c[i]+t*t*p1[i] for i in range(2)))
    for i, (x, y) in enumerate(pts):
        f, fd = ((ROT, ROT_D), (GELB, GELB_D), (TUERKIS, TUERKIS_D), ("#8A5FC0", "#5F3D92"))[i % 4]
        o += pfad(f"M{r_(x-17)} {r_(y)}H{r_(x+17)}L{r_(x)} {r_(y+34)}Z", f) + pfad(f"M{r_(x)} {r_(y)}H{r_(x+17)}L{r_(x)} {r_(y+34)}Z", fd)
    return o

# ---------- 6 Vertretungsstunden ----------
def wecker(x, y, r):
    """roter Wecker, Zifferblattmitte (x, y), steht auf fünf vor zwölf"""
    o = schatten(x+10, y+r+34, r*1.15, 15, "#06282C", .45)
    o += linie(f"M{x-r*.55} {y+r*.7}L{x-r*.82} {y+r+28}M{x+r*.55} {y+r*.7}L{x+r*.82} {y+r+28}", NACHT, 20)
    for s_ in (-1, 1):
        o += g(pfad("M-42 8C-42 -42 42 -42 42 8Z", GELB) + pfad("M6 -29C34 -24 42 -10 42 8H10Z", GELB_D) + rect(-46, 2, 92, 12, GELB_D, 6) + kreis(0, -34, 7, GELB_D) + ell(-18, -14, 6, 11, GELB_H, 35), x+s_*r*.68, y-r*.82, 1, s_*40)
    o += linie(f"M{x} {y-r}v-22", NACHT, 10) + kreis(x, y-r-30, 13, GELB_D) + kreis(x-3, y-r-33, 6, GELB)
    o += kreis(x, y, r, ROT) + in_form(kreis(x, y, r, "#000"), kreis(x+r*.3, y+r*.3, r, ROT_D) + kreis(x-r*.05, y-r*.06, r*.92, ROT)) + linie(f"M{x-r*.87} {y-r*.12}A{r*.88} {r*.88} 0 0 1 {x-r*.2} {y-r*.85}", ROT_H, 9)
    o += kreis(x, y, r*.77, ROT_D) + kreis(x, y, r*.72, "#FFF8EA") + in_form(kreis(x, y, r*.72, "#000"), pfad(f"M{x+r} {y-r}L{x-r} {y+r}H{x+r}Z", SAND, 'opacity=".55"'))
    # der Bereich „fünf vor zwölf“ leuchtet
    p = lambda t, l: f"{r_(x+l*sin(math.radians(t)))} {r_(y-l*cos(math.radians(t)))}"
    o += pfad(f"M{x} {y}L{p(330, r*.66)}A{r*.66} {r*.66} 0 0 1 {p(360, r*.66)}Z", "#FFC9B8")
    for q in range(12):
        t = q*30; o += linie(f"M{p(t, r*.64)}L{p(t, r*(.52 if q % 3 == 0 else .58))}", ROT if q == 0 else NACHT, 9 if q % 3 == 0 else 4.5)
    o += linie(f"M{p(177.5, r*.08)}L{p(357.5, r*.36)}", NACHT, 12) + linie(f"M{p(150, r*.1)}L{p(330, r*.59)}", NACHT, 8) + kreis(x, y, 10, ROT) + kreis(x-2, y-2, 4, ROT_H)
    return o

@bild("vertretung", (180, -90, 660, 660))
def vertretung():
    o = rect(0, -110, B, 720, "#1F6A6E") + pfad("M0 -100H612L268 564L250 600H0Z", "#277A7D") + schein(430, 210, 390, "#FFE9A8", .55)
    o += g("".join(pfad("M0 0L600 -40V40Z", "#FFF3C4", f'opacity=".09" transform="rotate({a})"') for a in range(0, 360, 24)), 410, 270)
    o += rect(0, 440, B, 160, HOLZ) + rect(0, 440, B, 12, HOLZ_D) + linie("M0 494C300 484 620 508 960 490", HOLZ_D, 4, 'opacity=".6"')
    LE, LD, LH = "#C9702F", "#A35420", "#E8964E"
    # Deckel steht offen
    deckel = "M222 352L206 130Q204 104 230 103L590 103Q616 104 614 130L598 352Z"
    o += schatten(424, 494, 270, 24, "#3A1E08", .35) + pfad(deckel, LE) + pfad("M598 352L614 130Q616 104 590 103L604 110Q632 116 628 140L612 350Z", LD)
    o += pfad("M238 340L225 132Q224 120 236 120H584Q596 120 595 132L582 340Z", "#8A2F3F") + pfad("M238 340L225 132Q224 120 236 120H330L280 340Z", "#9D3A4B") + "".join(linie(f"M{x} 128L{x+(410-x)*.06} 336", "#A84457", 5) for x in range(262, 580, 44))
    # Buch
    bu = rect(-64, -90, 128, 180, BLAU, 8) + rect(-64, -90, 20, 180, BLAU_D, 6) + rect(64, -82, 12, 172, "#FFF8EA", 3) + rect(-64, 82, 140, 12, BLAU_D, 5) + rect(-28, -62, 74, 74, CREME, 10) + poly([(9+(28 if k % 2 == 0 else 12)*sin(k*pi/5), -25-(28 if k % 2 == 0 else 12)*cos(k*pi/5)) for k in range(10)], GELB_D) + rect(-20, 34, 58, 10, BLAU_H, 5) + rect(-10, 54, 38, 10, BLAU_H, 5)
    o += g(bu, 298, 252, 1, -17)
    # Buntstifte
    for x, y, w, f, d in ((470, 330, -86, ROT, ROT_D), (494, 332, -74, GELB, GELB_D), (516, 336, -62, GRUEN, GRUEN_D)):
        o += stift(0, 0, 170, 0, f, d).join((f'<g transform="translate({x} {y}) rotate({w}) translate(170 0) scale(-1 1)">', "</g>"))
    # Handpuppe: ein Fuchs
    fx = pfad("M-48 100C-54 50 -52 20 -40 -4H40C52 20 54 50 48 100Z", GRUEN) + pfad("M10 -4H40C52 20 54 50 48 100H14Z", GRUEN_D) + linie("M-42 30C-70 24 -84 6 -86 -12M42 30C70 24 84 6 86 -12", GRUEN, 26) + kreis(-86, -16, 16, ORANGE) + kreis(86, -16, 16, ORANGE_D) + linie("M-30 40Q0 56 30 40", CREME, 8)
    fx += pfad("M-58 -44L-66 -122L-16 -90ZM58 -44L66 -122L16 -90Z", ORANGE) + pfad("M-52 -62L-56 -104L-30 -87ZM52 -62L56 -104L30 -87Z", NACHT)
    ko = "M-66 -58C-66 -98 -30 -104 0 -104C30 -104 66 -98 66 -58C66 -30 30 6 0 16C-30 6 -66 -30 -66 -58Z"
    fx += pfad(ko, ORANGE) + in_form(pfad(ko, "#000"), pfad("M20 -110C66 -80 60 -20 4 20H80V-110Z", ORANGE_D) + pfad("M-70 -50C-40 -44 -16 -50 0 -30C16 -50 40 -44 70 -50L40 20H-40Z", "#FFFDF6"))
    fx += kreis(-24, -62, 9, NACHT) + kreis(24, -62, 9, NACHT) + kreis(-27, -65, 3, "#FFF") + kreis(21, -65, 3, "#FFF") + ell(0, -18, 12, 9, NACHT) + linie("M0 -10Q-2 2 -16 0M0 -10Q2 2 16 0", NACHT, 3.5)
    o += g(fx, 408, 270, 1, 4)
    # Bastelschere mit runder Spitze, halb geöffnet
    def arm(w, f, f2):
        return g(pfad("M-10 -6L-7 -112Q0 -124 8 -112L12 -6Z", METALL) + pfad("M2 -6L1 -119Q6 -118 8 -112L12 -6Z", METALL_D) + linie("M0 -4Q4 26 0 36", f, 18) + f'<ellipse cx="0" cy="66" rx="25" ry="32" fill="none" stroke="{f}" stroke-width="18"/>' + linie("M-20 54A26 33 0 0 1 -4 35", f2, 5), 0, 0, 1, w)
    o += g(arm(-20, ROT, ROT_H) + arm(20, ROT_D, ROT) + kreis(0, 0, 9, GELB) + kreis(0, 0, 4, GELB_D), 556, 216, 1.02, 22)
    # Würfel und Ball
    o += wuerfel(490, 320, 34, 34, 30, 12)
    o += kreis(262, 338, 42, GELB) + in_form(kreis(262, 338, 42, "#000"), kreis(284, 360, 46, GELB_D) + kreis(258, 334, 39, GELB) + linie("M216 330Q262 356 310 318", ROT, 13)) + ell(246, 320, 10, 7, "#FFF", -35, 'opacity=".7"')
    # Maus guckt über den Rand
    o += kreis(557, 318, 17, "#B9B4C4") + kreis(593, 318, 17, "#A9A3B8") + kreis(557, 318, 9, "#F0B4B4") + kreis(593, 318, 9, "#E09C9C") + ell(575, 346, 27, 25, "#C9C4D4") + kreis(565, 340, 4, NACHT) + kreis(585, 340, 4, NACHT) + ell(575, 354, 5, 4, "#C4545A") + linie("M566 356l-20 -2M566 360l-18 6M584 356l20 -2M584 360l18 6", "#FFF", 2)
    # Kofferunterteil
    o += rect(190, 350, 452, 144, LE, 24) + in_form(rect(190, 350, 452, 144, "#000", 24), rect(190, 446, 452, 60, LD) + rect(590, 340, 60, 170, LD))
    o += rect(190, 350, 452, 22, LH, 11) + "".join(rect(x, 350, 34, 144, "#7A3A16") + rect(x+4, 350, 7, 144, "#9B5126") + rect(x-4, 392, 42, 34, GELB, 6) + rect(x+6, 401, 22, 16, "#7A3A16", 3) + rect(x+14, 396, 6, 26, GELB_H) for x in (250, 548))
    o += linie("M370 372v-6C370 344 462 344 462 366v6", "#7A3A16", 14)
    # Aufkleber
    o += g(kreis(0, 0, 31, CREME) + kreis(0, 0, 14, GELB) + linie("".join(f"M{r_(19*cos(a*pi/4))} {r_(19*sin(a*pi/4))}L{r_(25*cos(a*pi/4))} {r_(25*sin(a*pi/4))}" for a in range(8)), GELB_D, 4), 350, 430, 1, -10)
    o += g(rect(-34, -25, 68, 50, TUERKIS, 8) + pfad("M-26 16L-8 -10L4 6L12 -4L26 16Z", CREME) + kreis(14, -12, 6, GELB), 426, 438, 1, 8) + g(pfad("M0 22C-44 -4 -24 -38 0 -16C24 -38 44 -4 0 22Z", ROT) + linie("M-18 -10q4 -8 11 -6", ROT_H, 4), 500, 428, 1, -8)
    # Springseil hängt heraus
    o += linie("M214 354C172 362 160 420 188 452S214 506 150 512", "#F58A72", 10) + g(rect(-28, -9, 46, 18, BLAU, 8) + rect(10, -9, 12, 18, BLAU_D), 130, 512, 1, -6)
    # Papierflieger startet
    o += linie("M350 170C316 200 288 180 302 142S290 100 274 92", "#FFFFFF", 5, 'stroke-dasharray="2 14" opacity=".9"')
    o += g(pfad("M72 -20L-62 -48L22 34Z", "#D9E6F5") + pfad("M72 -20L-62 -48L32 -4Z", "#FFFFFF") + pfad("M32 -4L-62 -48L22 34L26 14Z", "#BFD2EC"), 286, 82, 1.05, 182)
    o += funkel(388, 66, 17) + funkel(660, 140, 13) + funkel(510, 64, 10) + funkel(172, 232, 9)
    # Wecker: fünf vor zwölf
    o += wecker(712, 366, 98)
    o += linie("M596 244l-20 -12M616 214l-10 -18M814 244l20 -12M798 214l10 -18", "#FFF3C4", 7)
    return o

# ---------- 7 Beobachtungen je Kind (mit Passwort) ----------
@bild("beobachtungen", (132, -88, 696, 696))
def beobachtungen():
    d, v = verlauf([(0, "#9B78D6", 1), (1, "#5A3F92", 1)], "schraeg"); o = d + rect(0, -90, B, 700, v)
    # Fenster in die Nacht mit Eule
    d, v = verlauf([(0, "#182850", 1), (1, "#3F2A73", 1)])
    o += rect(690, 40, 222, 248, "#CBB4F0", 111) + d + rect(704, 54, 194, 220, v, 97)
    o += in_form(rect(704, 54, 194, 220, "#000", 97), pfad("M862 84A30 30 0 1 0 884 130A26 26 0 0 1 862 84Z", "#FFF1C9") + "".join(funkel(x, y, r) for x, y, r in ((742, 116, 8), (776, 82, 5), (728, 176, 5), (832, 164, 4), (868, 190, 7))) + pfad("M690 252Q760 222 826 246T910 236V290H690Z", "#241A52") + linie("M690 242Q760 232 836 250", "#120C30", 11))
    o += g(ell(0, 0, 25, 31, "#B07A55") + ell(0, 9, 15, 19, "#E8C9A0") + pfad("M-22 -18L-24 -40L-6 -28ZM22 -18L24 -40L6 -28Z", "#B07A55") + kreis(-10, -12, 11, "#FFF3DC") + kreis(10, -12, 11, "#FFF3DC") + kreis(-9, -11, 5, NACHT) + kreis(9, -11, 5, NACHT) + pfad("M-4 -4H4L0 5Z", GELB), 752, 212)
    o += rect(678, 272, 246, 17, "#E4D7FB", 6)
    # Tisch
    o += rect(0, 424, B, 200, "#8A4F6E") + rect(0, 424, B, 12, "#B06F8C") + linie("M0 478C300 466 620 494 960 474M0 520C260 510 640 534 960 514", "#764260", 4)
    # Lichtkegel der Lampe
    d, v = verlauf([(0, "#FFE9A8", .72), (1, "#FFE9A8", .06)]); o += d + pfad("M172 116L276 82L660 470H150Z", v) + ell(420, 468, 270, 40, "#FFE9A8", 0, 'opacity=".34"')
    # Lampe
    o += schatten(100, 474, 92, 14, "#1E1038", .4) + ell(96, 462, 72, 20, "#1F6A6E") + ell(96, 453, 72, 19, TUERKIS)
    o += linie("M96 452L52 270L168 92", TUERKIS_D, 18) + linie("M92 448L48 270L164 90", "#3FA3A0", 7) + kreis(52, 270, 17, GELB) + kreis(52, 270, 6, GELB_D) + kreis(96, 446, 13, GELB_D)
    o += g(ell(0, 58, 70, 20, "#FFF3C4") + pfad("M-22 -26C-52 -18 -68 20 -74 58C-40 72 40 72 74 58C68 20 52 -18 22 -26Z", TUERKIS) + pfad("M8 -27L22 -26C52 -18 68 20 74 58C60 63 46 66 32 67C36 30 28 -4 8 -27Z", TUERKIS_D) + rect(-24, -44, 48, 24, GELB, 10) + linie("M-50 36C-44 8 -32 -8 -18 -14", "#7FD0CC", 8), 204, 98, 1, -42)
    o += schein(234, 142, 76, "#FFF6C8", .95) + ell(233, 140, 24, 15, "#FFFBE6", -42)
    # Notizbuch, steht leicht schräg
    bu = schatten(20, 224, 190, 22, "#1E1038", .45)
    bu += rect(-138, -188, 302, 408, "#2B1D5C", 24)
    bu += rect(-132, -196, 290, 396, "#FFF8EA", 14) + "".join(linie(f"M150 {y}H158", "#D9C8AB", 3) for y in range(-176, 190, 12)) + "".join(linie(f"M{x} 202V214", "#D9C8AB", 3) for x in range(-120, 156, 12))
    # Registerfähnchen, eines je Kind
    for y, f, fd in ((-170, ROT, ROT_D), (-112, GELB, GELB_D), (-54, GRUEN, GRUEN_D), (62, BLAU, BLAU_D), (120, ORANGE, ORANGE_D)):
        bu += rect(130, y, 66, 44, f, 12) + rect(130, y+28, 66, 16, fd, 8) + kreis(176, y+19, 9, CREME)
    bu += rect(-160, -204, 310, 410, "#4A2F8C", 20) + in_form(rect(-160, -204, 310, 410, "#000", 20), rect(-160, -204, 42, 410, "#35206A") + pfad("M-118 -204H40L-110 206H-118Z", "#FFFFFF", 'opacity=".06"') + rect(112, -204, 40, 410, "#3D2678"))
    bu += linie("M-118 -196V198", "#6A4FB0", 4) + "".join(kreis(-139, y, 5, "#8A70C8") for y in (-160, -80, 0, 80, 160))
    # Schild: ein Kind und eine wachsende Pflanze
    bu += rect(-78, -164, 188, 164, "#FFF3DC", 20) + rect(-66, -152, 164, 140, "none", 14, f'stroke="{GELB}" stroke-width="5"')
    bu += g(ell(-22, 6, 9, 17, "#D9A244", 20) + ell(22, 6, 9, 17, "#D9A244", -20) + kreis(0, 0, 25, "#EDB98F") + pfad("M-27 0C-30 -36 30 -36 27 0C14 -6 4 -14 -2 -20C-8 -10 -18 -4 -27 0Z", "#7A4A2E") + kreis(-9, 4, 3.500, NACHT) + kreis(9, 4, 3.500, NACHT) + linie("M-8 13Q0 20 8 13", "#9A4A40", 3.500) + pfad("M-36 66C-36 22 36 22 36 66Z", ROT), -22, -96)
    bu += linie("M58 -36V-96", GRUEN_D, 7) + blatt(58, -90, 36, 13, -38) + blatt(58, -76, 32, 12, -146) + blatt(58, -98, 24, 9, -100, "#7FC95F", GRUEN) + rect(34, -40, 48, 14, "#C9702F", 4)
    # Riegel mit goldenem Schloss
    riegel = "M164 40H44C30 40 30 104 44 104H164Z"
    bu += rect(146, 38, 28, 68, "#7A3A16", 8) + pfad(riegel, "#A35420") + in_form(pfad(riegel, "#000"), rect(0, 86, 200, 30, "#7A3A16")) + linie("M48 50H160M48 94H160", "#E8964E", 3, 'stroke-dasharray="9 8"')
    bu += linie("M24 50V20C24 -22 90 -22 90 20V50", "#C3CCD3", 15) + linie("M24 34V20C24 -14 70 -20 84 4", "#F4F7F9", 5)
    bu += rect(10, 40, 94, 80, GELB, 18) + in_form(rect(10, 40, 94, 80, "#000", 18), rect(70, 30, 60, 100, GELB_D)) + rect(20, 48, 40, 9, GELB_H, 4) + kreis(57, 74, 11, "#5A3A10") + pfad("M52 78H62L66 102H48Z", "#5A3A10")
    o += g(bu, 408, 252, 1, -4)
    d, v = verlauf([(0, "#FFF0B0", .34), (.75, "#FFF0B0", 0)], "schraeg"); o += d + g(rect(-160, -204, 310, 410, v, 20), 408, 252, 1, -4) + funkel(444, 290, 15) + funkel(306, 62, 11)
    # Fernglas
    fg = schatten(0, 70, 108, 15, "#1E1038", .45)
    for s_, f, fd in ((-1, TUERKIS, TUERKIS_D), (1, "#247A7C", "#175456")):
        fg += g(rect(-27, -76, 54, 42, NACHT, 10) + rect(-32, -84, 64, 18, NACHT_D, 8) + pfad("M-30 -42H30L43 46H-43Z", f) + pfad("M8 -42H30L43 46H16Z", fd) + rect(-47, 30, 94, 36, NACHT, 14) + ell(0, 66, 41, 9, NACHT_D) + ell(0, 66, 30, 6, "#8FD3F0") + rect(-33, -30, 66, 14, GELB, 5) + linie("M-18 -10L-27 24", "#7FD0CC", 7), s_*50, 0)
    fg += rect(-20, -38, 40, 32, NACHT, 8) + kreis(0, -22, 12, GELB) + kreis(-3, -25, 4, GELB_H)
    o += g(fg, 674, 420, 1.02, 3)
    # Schlüssel liegt daneben, ein Nachtfalter kreist um die Lampe
    sl = '<path fill-rule="evenodd" d="M-34 -28A34 28 0 1 0 -34 28A34 28 0 1 0 -34 -28ZM-42 -11A14 11 0 1 1 -42 11A14 11 0 1 1 -42 -11Z" fill="{}"/>'
    o += g(sl.format("#3A1E3A") + rect(-6, -8, 112, 16, "#3A1E3A", 6) + rect(70, 6, 14, 24, "#3A1E3A", 3) + rect(92, 6, 14, 18, "#3A1E3A", 3), 316, 511, 1, -8).replace("<g ", '<g opacity=".45" ', 1)
    o += g(sl.format(GELB) + rect(-6, -9, 112, 17, GELB, 6) + rect(-6, 0, 112, 8, GELB_D, 4) + rect(70, 6, 14, 24, GELB_D, 3) + rect(92, 6, 14, 18, GELB_D, 3) + linie("M-62 -12A26 20 0 0 1 -30 -19", GELB_H, 6), 310, 502, 1, -8)
    o += linie("M300 170C340 150 330 110 300 118S270 160 250 190", "#FFF3DC", 3, 'stroke-dasharray="2 10" opacity=".7"')
    o += g(ell(-13, -5, 16, 10, "#F4E2C0", 30) + ell(13, -5, 16, 10, "#E3CC9C", -30) + ell(-9, 8, 9, 7, "#E3CC9C", -20) + ell(9, 8, 9, 7, "#D0B47E", 20) + ell(0, 0, 4, 14, BRAUN) + linie("M-2 -12L-9 -23M2 -12L9 -23", BRAUN, 2.500), 306, 172, 1, -18)
    return o

# ---------- 8 Bilderbücher: Pop-up-Buch ----------
def papier(d, f, dx=9, dy=8, deck=.24, e=""):
    """ausgeschnittenes Papier mit weichem Wurfschatten nach rechts unten"""
    return g(pfad(d, "#0E0A33", f'opacity="{deck}" {e}'), dx, dy) + pfad(d, f, e)
def welle(x0, x1, y, amp, n, fuss0, fuss1, f, kante, hub=10):
    """Papierwelle: n eingerollte Kämme zwischen x0 und x1 auf Höhe y, unten liegt sie auf der Buchseite"""
    w = (x1-x0)/n; ys = [y - hub*sin(i*2.1+x0) for i in range(n+1)]; ys[0] += 44; ys[-1] += 44
    k = f"M{r_(x0)} {r_(ys[0])}"
    for i in range(n):
        x, a, b = x0+i*w, ys[i], ys[i+1]; t = min(a, b)-amp
        k += f"C{r_(x+w*.25)} {r_(a)} {r_(x+w*.32)} {r_(t)} {r_(x+w*.68)} {r_(t)}C{r_(x+w*.9)} {r_(t)} {r_(x+w*.92)} {r_(t+amp*.55)} {r_(x+w*.74)} {r_(t+amp*.6)}C{r_(x+w*.72)} {r_(t+amp*.95)} {r_(x+w*.84)} {r_(b)} {r_(x+w)} {r_(b)}"
    form = k + f"L{x1} {fuss1-14}Q{x1} {fuss1} {x1-24} {fuss1+3}Q{(x0+x1)/2} {fuss1+22} {x0+24} {fuss0+3}Q{x0} {fuss0} {x0} {fuss0-14}Z"
    return papier(form, f) + linie(k, kante, 6) + in_form(pfad(form, "#000"), g(linie(k, "#FFFFFF", 3, 'opacity=".22"'), 0, 22))
def faden(x, y): return linie(f"M{x} -90V{y}", "#E7DBFF", 2, 'opacity=".8"')
def papierwolke(x, y, s):
    d = "M-70 24C-96 22 -94 -14 -64 -12C-64 -42 -24 -50 -10 -28C4 -54 52 -46 52 -16C86 -22 96 24 62 24Z"
    return faden(x, y-24*s) + g(papier(d, "#CBB4F0", 10, 9) + in_form(pfad(d, "#000"), ell(-22, -22, 76, 40, "#E6DAFB")) + linie("M-52 6q14 -12 28 0M10 0q16 -14 34 0", "#B39BE4", 4), x, y, s)

@bild("did-bilderbuch", (212, -90, 686, 686))
def bilderbuch():
    d, v = verlauf([(0, "#141E4A", 1), (.55, "#2F2C6E", 1), (1, "#7E62BC", 1)]); o = d + rect(0, -90, B, 700, v)
    o += schein(470, 250, 440, "#B9A2F0", .62) + schein(470, 260, 230, "#E6D6FF", .5)
    z = random.Random(11)
    o += "".join(kreis(z.randint(10, 950), z.randint(8, 320), z.choice((1.8, 2.4, 3)), "#FFF3C4", f'opacity="{z.choice((.45, .7, .95))}"') for _ in range(46))
    o += funkel(284, 56, 11) + funkel(662, 44, 13) + funkel(912, 262, 10) + funkel(60, 232, 9) + funkel(226, 178, 7)
    # Mond und Wolken an Fäden
    o += faden(142, 50) + schein(146, 106, 120, "#FFF0B8", .6)
    mo = "M160 46C110 40 76 76 82 118C88 160 134 180 178 160C132 160 112 132 116 104C118 78 134 58 160 46Z"
    o += papier(mo, "#FFE9A8", 10, 9) + in_form(pfad(mo, "#000"), ell(96, 90, 40, 80, "#FFF6D2")) + kreis(100, 116, 6, "#F4CF7A") + kreis(122, 146, 5, "#F4CF7A") + linie("M94 92q7 6 14 0", "#8A6420", 3.500)
    o += papierwolke(668, 112, .92) + papierwolke(858, 182, .74) + papierwolke(50, 270, .52)
    for x, y, r in ((236, 92, 17), (770, 68, 20), (586, 40, 11), (906, 96, 12)):
        o += faden(x, y-r) + g(papier("M" + "L".join(f"{r_((r if k % 2 == 0 else r*.45)*sin(k*pi/5))} {r_(-(r if k % 2 == 0 else r*.45)*cos(k*pi/5))}" for k in range(10)) + "Z", GELB, 5, 5) + pfad(f"M0 {-r}L{r_(r*.26)} {r_(-r*.36)}L0 0Z", GELB_H), x, y)
    # Tisch
    o += rect(0, 466, B, 140, "#271C55") + rect(0, 466, B, 8, "#4A3787") + ell(480, 516, 470, 34, "#0E0A2C", 0, 'opacity=".55"')
    # Buch: Einband, Seitenblock, helle Doppelseite
    o += pfad("M132 374C270 344 420 352 480 378C540 352 690 344 828 374L938 512C780 490 560 500 480 532C400 500 180 490 22 512Z", "#B8405C") + pfad("M22 512C180 490 400 500 480 532C560 500 780 490 938 512L936 526C780 505 560 514 480 540C400 514 180 505 24 526Z", "#8A2A46")
    l = "M480 388C420 362 280 354 144 378L44 496C190 476 390 484 480 516Z"
    r = "M480 388C540 362 680 354 816 378L916 496C770 476 570 484 480 516Z"
    for k, f in ((14, "#D9C8AB"), (10, "#F4E9D4"), (6, "#D9C8AB")):
        o += g(pfad(l, f) + pfad(r, f), 0, k)
    o += pfad(l, "#FFF8EA") + pfad(r, "#F6EAD3") + in_form(pfad(l, "#000"), pfad("M480 370C456 390 448 450 456 520H480Z", "#E6D5B6")) + in_form(pfad(r, "#000"), pfad("M480 370C520 390 530 450 520 520H480Z", "#E2CFAE")) + linie("M480 390V514", "#C9B48E", 3)
    # Textzeilen am vorderen Rand
    o += linie("M112 478C190 468 262 468 330 474M128 462C190 454 238 454 282 457M636 476C700 469 780 468 846 477M690 459C736 454 790 455 830 460", "#D3BF9C", 5)
    # hinterste Welle
    o += welle(182, 786, 334, 34, 7, 424, 424, "#2E4A9E", "#6F8CD8", 9)
    # Schwanzflosse taucht rechts auf
    wal, wd, wh = "#8E7BE0", "#6C57C4", "#B5A6F2"
    fl = "M682 392C690 340 708 300 716 268C694 254 650 262 628 226C668 206 716 214 734 240C748 208 792 190 838 200C824 244 786 262 752 266C744 300 742 344 750 392Z"
    o += papier(fl, wal, 12, 10) + in_form(pfad(fl, "#000"), pfad("M734 240C748 208 792 190 838 200C824 244 786 262 752 266C744 300 742 344 750 396H724C722 330 726 280 734 240Z", wd) + linie("M650 230C684 226 712 236 724 252", wh, 7))
    # Wasserfontäne trägt das Boot
    fo = "M372 196C368 164 344 140 300 138C318 112 366 118 382 146C382 120 392 108 400 104C410 108 420 122 418 148C436 118 486 112 504 140C460 140 428 164 426 196Z"
    o += papier(fo, "#A9DCF5", 9, 8) + in_form(pfad(fo, "#000"), pfad("M400 90C412 120 410 160 410 200H520V90Z", "#7FC0EA")) + linie("M386 190C384 160 366 142 336 134M414 190C416 160 436 142 468 132M400 186V128", "#FFFFFF", 4.500, 'opacity=".85"')
    o += "".join(pfad(f"M{x} {y-13}C{x+9} {y} {x+9} {y+9} {x} {y+9}S{x-9} {y} {x} {y-13}Z", "#A9DCF5") for x, y in ((290, 162), (322, 178), (484, 172), (516, 160), (304, 108), (500, 104)))
    # der Wal
    wk = "M246 262C236 218 272 182 340 176C428 168 512 196 566 252C606 294 632 340 646 396C570 434 440 440 372 414C296 386 254 324 246 262Z"
    o += papier(wk, wal, 14, 12, .3)
    innen = pfad("M340 176C440 172 540 220 596 300C626 346 640 372 646 396L700 420V150H340Z", wd) + ell(352, 204, 70, 20, wh, -10)
    bauch = "M246 270C300 316 370 330 436 330C486 334 530 366 546 440H330C280 390 250 330 246 270Z"
    innen += pfad(bauch, "#FFF1DC") + in_form(pfad(bauch, "#000"), rect(452, 300, 160, 160, "#E9D3C8")) + "".join(linie(a, "#DCC3C0", 5) for a in ("M262 306C316 348 384 356 450 356C488 360 516 376 530 404", "M284 342C330 376 392 382 450 382C480 386 500 396 512 420", "M318 376C356 400 400 406 446 406"))
    o += in_form(pfad(wk, "#000"), innen) + linie("M248 270C300 316 370 330 436 330C460 331 478 338 492 346", "#3E2E86", 6) + linie("M430 316Q446 322 448 342", "#3E2E86", 5)
    o += kreis(398, 270, 23, "#FFFDF8") + kreis(394, 272, 15, "#1A1440") + kreis(389, 266, 5.500, "#FFFFFF") + kreis(399, 278, 2.500, "#FFFFFF") + linie("M376 244Q398 232 420 246", "#3E2E86", 5) + ell(440, 298, 19, 11, "#F58AA8", -8, 'opacity=".6"')
    o += ell(381, 185, 17, 6, "#3E2E86", -4)
    flo = "M492 318C540 322 580 352 584 404C544 408 500 386 480 348C474 332 478 318 492 318Z"
    o += papier(flo, wh, 10, 9) + in_form(pfad(flo, "#000"), pfad("M492 318C530 344 558 372 584 404L600 300Z", wal)) + linie("M498 334C528 350 554 374 570 394", wd, 4)
    # Boot mit Kind
    boot = g(mensch(0, 0, 1, 3, "schwarz", "locken", (GELB, GELB_D), ((-92, -40, -112, -108), (86, -20, 92, 26)), "lacht", -.3, neig=-6), 374, 106, .46) + kreis(322, 56, 7.500, HAUT[3][0]) + "".join(linie(f"M322 56l{a} {b}", HAUT[3][0], 4) for a, b in ((-10, -5), (-6, -11), (1, -12), (8, -8)))
    boot += linie("M434 108V18", BRAUN, 6) + papier("M438 24C472 40 496 66 504 96H438Z", "#FFF8EA", 5, 5) + pfad("M438 56C470 64 490 78 504 96H438Z", "#F4E2C0") + pfad("M434 14L408 22L434 32Z", ROT)
    rumpf = "M318 100H494C486 130 462 144 432 144H372C344 142 326 128 318 100Z"
    boot += papier(rumpf, ROT, 8, 7) + in_form(pfad(rumpf, "#000"), rect(300, 122, 220, 30, ROT_D) + rect(300, 108, 220, 7, CREME)) + rect(314, 96, 184, 10, "#F58A72", 5) + "".join(kreis(x, 127, 5.500, GELB) for x in (368, 392, 416))
    o += g(boot, 0, 4)
    # vordere Wellen
    o += welle(204, 718, 392, 32, 6, 446, 446, "#4C74CC", "#A3C4FB", 7)
    # Leuchtturm rechts
    lt = schein(846, 312, 74, "#FFE9A8", .9) + pfad("M846 314L738 280V352Z", "#FFF0B0", 'opacity=".26"')
    turm = "M820 446L830 330H862L872 446Z"
    lt += papier(turm, "#FFF8EA") + in_form(pfad(turm, "#000"), rect(800, 352, 90, 24, ROT) + rect(800, 400, 90, 24, ROT) + rect(850, 300, 40, 160, "#1B2440", 0, 'opacity=".16"')) + rect(824, 320, 44, 13, NACHT, 3) + rect(832, 298, 28, 24, "#FFE27A", 3) + rect(844, 298, 4, 24, NACHT) + pfad("M824 300L846 276L868 300Z", ROT) + pfad("M846 276L868 300H846Z", ROT_D) + rect(839, 418, 14, 28, NACHT, 7)
    lt += papier("M786 462C790 436 812 432 826 442C840 428 870 432 876 444C892 438 906 448 908 462Z", "#6E5AA8", 6, 5)
    o += lt
    # Fisch und Seestern links
    fi = "M-34 0C-20 -28 24 -28 40 -4L62 -22C58 -6 58 6 62 22L40 6C24 28 -20 28 -34 0Z"
    o += linie("M150 440C150 420 160 390 160 372", "#D9C8AB", 6) + g(papier(fi, ORANGE, 7, 6) + pfad("M40 -4L62 -22C58 -6 58 6 62 22L40 6Z", ORANGE_D) + linie("M-2 -20Q8 0 -2 20M14 -18Q24 0 14 18", "#FFC27A", 5) + kreis(-17, -4, 6.500, "#FFF") + kreis(-18, -4, 3.500, NACHT), 160, 356, 1.04, 18)
    o += welle(112, 236, 428, 20, 2, 462, 464, "#4C74CC", "#A3C4FB", 3)
    o += welle(236, 772, 438, 26, 7, 478, 478, "#74B8E8", "#E4F4FF", 5)
    # Krebs und Muschel vorn
    kr = linie("M-18 4l-14 10M-12 8l-8 14M18 4l14 10M12 8l8 14M-18 -4l-14 -14M18 -4l14 -14", ROT_D, 5) + kreis(-34, -22, 9, ROT) + kreis(34, -22, 9, ROT) + pfad("M-34 -22l-4 -12l9 6ZM34 -22l4 -12l-9 6Z", "#FFF8EA") + ell(0, 0, 24, 15, ROT) + linie("M-7 -12v-8M7 -12v-8", ROT, 4) + kreis(-7, -22, 5.500, "#FFF") + kreis(7, -22, 5.500, "#FFF") + kreis(-7, -22, 2.800, NACHT) + kreis(7, -22, 2.800, NACHT) + linie("M-7 2q7 6 14 0", "#7A2A2E", 3)
    o += g(kr, 758, 482, .9, -6)
    o += g(pfad("M-24 0C-30 -34 30 -34 24 0L10 8H-10Z", "#F58AA8") + linie("M0 6V-25M0 6L-15 -20M0 6L15 -20", "#D9628A", 3), 214, 488, .9, 8)
    # Lesebändchen
    o += pfad("M496 510L508 508C514 522 522 530 528 540H506C502 532 498 520 496 510Z", GELB) + pfad("M502 509L508 508C514 522 522 530 528 540H520C512 530 506 520 502 509Z", GELB_D)
    return o
