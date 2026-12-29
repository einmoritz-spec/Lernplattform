"""Themenbilder Englisch (Entwürfe, noch nicht eingebaut)"""
from kit import *
from bauen import bild
F1, F2, F3, F4 = FACH.setdefault("englisch", ("#CBECF5", "#9FD8EA", "#4BA9C8", "#17566E"))

@bild("london", (300, 0, 540, 540))
def london():
    d, v = verlauf([(0, "#86CDE4", 1), (1, "#E9F6F3", 1)]); o = d + rect(0, 0, B, H, v) + sonne(150, 110, 46) + wolke(330, 96, 1.05) + wolke(842, 82, .85) + wolke(40, 214, .7)
    # Riesenrad (London Eye) und Häuser im Dunst
    ST = "#7FBAD0"; mx, my, r = 196, 292, 128
    o += f'<circle cx="{mx}" cy="{my}" r="{r}" fill="none" stroke="#F4FBFD" stroke-width="8"/><circle cx="{mx}" cy="{my}" r="{r-13}" fill="none" stroke="#F4FBFD" stroke-width="3"/>' + "".join(linie(f"M{mx} {my}L{mx+cos(i*pi/12)*r:.0f} {my+sin(i*pi/12)*r:.0f}", "#F4FBFD", 1.800) for i in range(24)) + "".join(ell(mx+cos(i*pi/16)*(r+9), my+sin(i*pi/16)*(r+9), 8, 5.500, "#5FA6C0", i*11.25+90) for i in range(32))
    o += linie(f"M{mx} {my}L{mx-62} 436M{mx} {my}L{mx+62} 436", "#DCEFF5", 11) + kreis(mx, my, 12, "#F4FBFD")
    o += "".join(rect(x, y, w, 200, f) for x, y, w, f in ((-10, 356, 60, "#A9D6E3"), (46, 384, 54, "#9CCDDD"), (330, 366, 62, "#A9D6E3"), (388, 392, 60, "#9CCDDD"), (820, 336, 70, "#A9D6E3"), (886, 368, 90, "#9CCDDD")))
    # Parlament mit Türmchen
    P, PD, PH = "#E6B965", "#C8923F", "#F6D692"
    o += rect(664, 330, 310, 130, P) + rect(664, 330, 310, 10, PD) + "".join(rect(x, 296, 14, 160, PH) + pfad(f"M{x-3} 296L{x+7} 262L{x+17} 296Z", PD) + (rect(x+20, 356, 9, 34, F4, 4) + rect(x+36, 356, 9, 34, F4, 4) + rect(x+20, 406, 9, 34, F4, 4) + rect(x+36, 406, 9, 34, F4, 4)) for x in range(676, 960, 56))
    # Uhrturm: Schaft, Uhrgeschoss, Dach
    tu = rect(538, 214, 112, 246, P) + rect(612, 214, 38, 246, PD) + "".join(rect(x, 226, 7, 234, PH if x < 600 else P) for x in (538, 562, 586, 612, 640)) + "".join(rect(x, y, 9, 30, F4, 4, 'opacity=".75"') for x in (549, 573, 597, 625) for y in (246, 296, 346, 396))
    tu += rect(526, 90, 136, 128, PH) + rect(616, 90, 46, 128, P) + rect(520, 82, 148, 12, PD, 3) + rect(520, 212, 148, 12, PD, 3) + kreis(594, 153, 53, NACHT) + kreis(594, 153, 46, "#FFFDF3") + in_form(kreis(594, 153, 46, "#000"), pfad("M594 100L660 220H594Z", "#EFE6D0"))
    tu += "".join(linie(f"M{594+cos(i*pi/6)*37:.1f} {153+sin(i*pi/6)*37:.1f}L{594+cos(i*pi/6)*42:.1f} {153+sin(i*pi/6)*42:.1f}", NACHT, 4 if i % 3 else 6) for i in range(12)) + linie("M594 153L578.500 127", NACHT, 7) + linie("M594 153V118", NACHT, 0) + linie("M594 153V117", NACHT, 5) + kreis(594, 153, 5, GELB)
    # Dach mit Glockengeschoss
    tu += pfad("M530 82L548 52H640L658 82Z", "#4C6A78") + pfad("M606 52H640L658 82H616Z", "#38515D") + rect(552, 30, 84, 24, P) + rect(606, 30, 30, 24, PD) + "".join(rect(x, 34, 8, 20, F4, 4) for x in (560, 577, 594, 611)) + pfad("M546 30L594 -60L642 30Z", "#4C6A78") + pfad("M600 -50L642 30H606Z", "#38515D")
    tu += rect(590, -92, 8, 40, GELB_D, 3) + kreis(594, -92, 7, GELB)
    o += g(tu, 594*.2, 460*.2-3, .8)
    # Brücke und Ufer
    o += rect(0, 436, B, 110, "#5A7F8E") + rect(0, 428, B, 14, "#DCEAEA") + rect(0, 440, B, 6, "#A9C2C8") + rect(0, 506, B, 40, "#486975") + "".join(rect(x, 520, 70, 7, "#E8F2F2", 3) for x in range(20, 960, 130))
    # Doppeldeckerbus
    b = rect(-196, -176, 392, 158, "#000", 20); bus = b.replace("#000", ROT) + in_form(b, rect(-200, -30, 400, 40, ROT_D) + rect(-200, -100, 400, 9, ROT_D) + rect(-200, -176, 400, 8, ROT_H) + pfad("M150 -180H200V0H150Z", ROT_D))
    fe = lambda x, y, w, h: rect(x, y, w, h, "#CDEBF4", 6) + in_form(rect(x, y, w, h, "#000", 6), pfad(f"M{x+w*.55} {y-4}H{x+w+4}V{y+h+4}H{x+w*.2}Z", "#9CCFE0"))
    bus += "".join(fe(-180+i*55, -160, 47, 48) for i in range(6)) + "".join(fe(-126+i*55, -84, 47, 42) for i in range(5)) + rect(-182, -84, 46, 74, "#A93024", 6) + fe(-177, -79, 36, 44) + fe(154, -160, 36, 48) + fe(156, -84, 36, 44)
    # Fahrgäste
    for x, h_, k_ in ((-157, 1, "schwarz"), (-47, 3, "schwarz"), (63, 0, "rot"), (-18+0, 2, "grau")):
        y = -124 if x != -18 else -54; x = x if x != -18 else 8
        o_ = kreis(x, y, 12, HAUT[h_][0]) + pfad(f"M{x-13} {y}C{x-14} {y-20} {x+14} {y-20} {x+13} {y}C{x+6} {y-9} {x-6} {y-9} {x-13} {y}Z", HAAR[k_][0]) + pfad(f"M{x-19} {-112 if y < -100 else -42}C{x-18} {y+10} {x+18} {y+10} {x+19} {-112 if y < -100 else -42}Z", GELB if y < -100 else TUERKIS); bus += o_
    bus += "".join(kreis(x, -14, 30, "#8E2A1F") + kreis(x, -10, 26, "#2B2A33") + kreis(x, -10, 13, METALL_D) + kreis(x-2, -12, 8, METALL) for x in (-96, 110)) + rect(184, -38, 14, 12, GELB_H, 4) + rect(-198, -40, 10, 14, "#FFB199", 4)
    o += schatten(424, 512, 222, 12, "#16323D", .4) + g(bus, 404, 512, -1.08)
    # Telefonzelle vorn rechts, eine Taube obendrauf
    T = rect(0, 0, 92, 250, ROT, 6) + rect(62, 0, 30, 250, ROT_D, 6) + rect(-5, 6, 102, 10, ROT_D) + pfad("M0 6C10 -16 82 -16 92 6Z", ROT) + pfad("M56 -10C78 -8 88 -2 92 6H60Z", ROT_D) + rect(10, 20, 72, 16, CREME, 2) + "".join(rect(12+c*23, 46+q*24.6, 20, 20, "#CDEBF4" if c < 2 else "#9CCFE0", 2) for c in range(3) for q in range(8))
    ta = linie("M-4 0V-10M6 0V-10", ROT_H, 3.500) + pfad("M-44 -10L-10 -30C2 -40 14 -44 20 -52C24 -62 40 -60 40 -48C40 -26 26 -8 0 -8C-16 -8 -30 -10 -44 -10Z", "#7F93A8") + pfad("M-44 -10L-8 -28C6 -30 14 -24 16 -16C2 -6 -26 -10 -44 -10Z", "#5F7389") + pfad("M39 -52L52 -48L39 -45Z", GELB_D) + kreis(32, -51, 2.800, NACHT)
    return o + schatten(806, 524, 74, 9, "#16323D", .4) + g(T, 760, 274, 1) + g(ta, 806, 264, 1)

@bild("weather", (205, 0, 540, 540))
def weather():
    d, v = verlauf([(0, "#5E9DB9", 1), (1, "#CFE9EE", 1)]); o = d + rect(0, 0, B, H, v)
    # Regenbogen, rechts bricht die Sonne durch
    o += schein(850, 150, 300, "#FFFFFF", .55) + wolke(868, 74, .8)
    for i, f in enumerate((ROT_H, "#F9B26A", "#FBDD82", "#8FD3AE", "#8DB8F0", "#A98FD0")): o += f'<circle cx="640" cy="470" r="{368-i*17}" fill="none" stroke="{f}" stroke-width="17.500" opacity=".8"/>'
    o += huegel(420, "#7DC49B", 22, 1) + laubbaum(90, 440, .85) + laubbaum(900, 436, .7)
    o += pfad("M-10 456C200 440 700 440 970 458V550H-10Z", "#5B9CB2") + pfad("M-10 456C200 440 700 440 970 458V466C700 450 200 450 -10 466Z", "#A9D3DE")
    # Regenwolken
    for x, y, s, f in ((150, 66, 1.9, "#4F7F96"), (420, 40, 2.1, "#476F85"), (640, 74, 1.4, "#5B8CA3")): o += wolke(x, y, s, f, 1)
    z = random.Random(4); o += "".join(linie(f"M{x} {y}l-9 30", "#E4F5FA", 4.500, 'opacity=".85"') for x, y in ((40+i % 9*84+z.randint(-20, 20)-(i//9)*14, 126+(i//9)*92+z.randint(-26, 26)) for i in range(36)) if not (262 < x < 712 and y > 170))
    # Pfütze
    o += ell(478, 500, 300, 30, "#CDEAF2") + ell(486, 504, 270, 23, "#8CC4D6") + "".join(f'<ellipse cx="{x}" cy="{y}" rx="{a}" ry="{a*.2:.0f}" fill="none" stroke="#FFFFFF" stroke-width="3" opacity=".8"/>' for x, y, a in ((260, 498, 30), (700, 504, 34), (640, 514, 16)))
    # Schirm: acht Bahnen, Griff unten
    X, Y = 478, 246; ob = 74
    o += linie(f"M{X} {ob-22}V{Y+206}c0 30 -40 30 -40 4", BRAUN_D, 11) + linie(f"M{X-2} {ob}V{Y+206}", BRAUN, 5)
    sch = f"M{X-232} {Y}C{X-216} {ob+52} {X-104} {ob} {X} {ob}C{X+104} {ob} {X+216} {ob+52} {X+232} {Y}"
    bg = [-232, -136, -46, 46, 136, 232]; u = "".join(f"Q{X+(bg[i]+bg[i-1])/2} {Y-30} {X+bg[i-1]} {Y}" for i in range(5, 0, -1))
    fo = pfad(sch+u+"Z", "#000"); o += pfad(f"M{X-232} {Y}Q{X} {Y-70} {X+232} {Y}Q{X} {Y+30} {X-232} {Y}Z", "#8E2A1F") + fo.replace("#000", ROT)
    kn = lambda a, b: pfad(f"M{X} {ob}C{X+a*.75} {ob+30} {X+a} {ob+90} {X+a} {Y}V{Y+20}H{X+b}V{Y}C{X+b} {ob+90} {X+b*.75} {ob+30} {X} {ob}Z", "#000")
    o += in_form(fo, kn(-136, -46).replace("#000", CREME) + kn(46, 136).replace("#000", SAND) + pfad(f"M{X+136} {Y+20}V{Y}C{X+136} {ob+90} {X+100} {ob+30} {X} {ob}H{X+300}V{Y+20}Z", ROT_D) + linie(f"M{X-196} {Y-50}C{X-176} {ob+66} {X-130} {ob+40} {X-90} {ob+26}", ROT_H, 9)) + rect(X-5, ob-26, 10, 30, BRAUN_D, 5)
    # It's raining cats and dogs: Hund und Katze im Trockenen
    hu = pfad("M-52 0C-60 -60 -40 -112 0 -112C44 -112 58 -56 52 0Z", HOLZ_H) + pfad("M14 -112C50 -100 58 -50 52 0H18C34 -40 32 -80 14 -112Z", "#DDA968") + linie("M50 -14C84 -14 92 -44 84 -60", "#DDA968", 14) + ell(-26, -2, 22, 11, "#FBE3B8") + ell(22, -2, 22, 11, HOLZ_H) + pfad("M-18 -98C-14 -60 14 -60 18 -98C12 -78 -12 -78 -18 -98Z", BLAU_D) + kreis(0, -72, 8, GELB)
    ko = pfad("M-50 -26C-54 -76 50 -76 50 -26C50 10 28 28 0 28C-28 28 -50 10 -50 -26Z", HOLZ_H) + in_form(pfad("M-50 -26C-54 -76 50 -76 50 -26C50 10 28 28 0 28C-28 28 -50 10 -50 -26Z", "#000"), pfad("M26 -80C42 -30 40 10 10 40H70V-80Z", "#DDA968") + ell(-20, -24, 21, 25, BRAUN, 12)) + pfad("M-44 -48C-74 -50 -80 -4 -66 14C-50 14 -44 -14 -34 -52Z", BRAUN) + pfad("M44 -48C74 -50 80 -4 66 14C50 14 44 -14 34 -52Z", BRAUN_D) + ell(0, 6, 25, 18, "#FFF3DC") + ell(0, -4, 11, 8, "#2A2230") + linie("M0 4V12M-12 12Q-6 20 0 12Q6 20 12 12", "#2A2230", 3.500) + pfad("M-6 17C-6 32 8 32 8 17Z", "#F0806A") + kreis(-19, -22, 6, "#2A2230") + kreis(19, -22, 6, "#2A2230") + kreis(-21, -24, 2, "#fff") + kreis(17, -24, 2, "#fff")
    ka = linie("M46 -10C90 -8 84 -58 66 -70", "#6E7C8C", 12) + pfad("M-42 0C-50 -50 -34 -92 0 -92C36 -92 50 -46 44 0Z", "#8E9CAB") + pfad("M12 -92C44 -84 50 -40 44 0H16C30 -30 28 -66 12 -92Z", "#6E7C8C") + pfad("M-16 0C-20 -40 -14 -62 0 -62C14 -62 20 -40 16 0Z", "#F4F6F8") + ell(-20, -2, 17, 9, "#F4F6F8") + ell(18, -2, 17, 9, "#DDE3E9")
    kk = pfad("M-44 -20L-46 -66L-16 -46ZM44 -20L46 -66L16 -46Z", "#8E9CAB") + pfad("M-38 -34L-40 -54L-24 -44ZM38 -34L40 -54L24 -44Z", "#F3B6AE") + pfad("M-48 -14C-48 -58 48 -58 48 -14C48 14 26 28 0 28C-26 28 -48 14 -48 -14Z", "#8E9CAB") + in_form(pfad("M-48 -14C-48 -58 48 -58 48 -14C48 14 26 28 0 28C-26 28 -48 14 -48 -14Z", "#000"), pfad("M26 -60C40 -20 36 10 10 34H70V-60Z", "#6E7C8C") + "".join(linie(f"M{x} -56V-38", "#5B6977", 6) for x in (-12, 0, 12))) + ell(0, 10, 18, 13, "#F4F6F8") + pfad("M-6 3H6L0 10Z", "#E8837A") + linie("M0 10V13M-9 13Q-4 19 0 13Q4 19 9 13", "#2A2230", 3) + ell(-19, -12, 6, 7.500, "#2A2230") + ell(19, -12, 6, 7.500, "#2A2230") + kreis(-21, -15, 2, "#fff") + kreis(17, -15, 2, "#fff") + linie("M-28 8L-56 2M-28 13L-56 16M28 8L56 2M28 13L56 16", "#F4F6F8", 2.500)
    o += schatten(392, 488, 74, 8, F4, .3) + schatten(574, 488, 70, 8, F4, .3) + g(hu + g(ko, 0, -130, 1, -5), 388, 486, 1.08) + g(ka + g(kk, 0, -104, 1, 5), 572, 486, 1.06)
    return o
