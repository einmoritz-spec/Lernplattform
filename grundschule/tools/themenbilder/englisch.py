"""Themenbilder Englisch (Entwürfe, noch nicht eingebaut)"""
from kit import *
from bauen import bild
F1, F2, F3, F4 = FACH["englisch"]

def hund(neig=-5):
    """sitzender Hund von vorn, Pfoten bei (0, 0), rund 190 hoch"""
    hu = pfad("M-52 0C-60 -60 -40 -112 0 -112C44 -112 58 -56 52 0Z", HOLZ_H) + pfad("M14 -112C50 -100 58 -50 52 0H18C34 -40 32 -80 14 -112Z", "#DDA968") + linie("M50 -14C84 -14 92 -44 84 -60", "#DDA968", 14) + ell(-26, -2, 22, 11, "#FBE3B8") + ell(22, -2, 22, 11, HOLZ_H) + pfad("M-18 -98C-14 -60 14 -60 18 -98C12 -78 -12 -78 -18 -98Z", BLAU_D) + kreis(0, -72, 8, GELB)
    ko = pfad("M-50 -26C-54 -76 50 -76 50 -26C50 10 28 28 0 28C-28 28 -50 10 -50 -26Z", HOLZ_H) + in_form(pfad("M-50 -26C-54 -76 50 -76 50 -26C50 10 28 28 0 28C-28 28 -50 10 -50 -26Z", "#000"), pfad("M26 -80C42 -30 40 10 10 40H70V-80Z", "#DDA968") + ell(-20, -24, 21, 25, BRAUN, 12)) + pfad("M-44 -48C-74 -50 -80 -4 -66 14C-50 14 -44 -14 -34 -52Z", BRAUN) + pfad("M44 -48C74 -50 80 -4 66 14C50 14 44 -14 34 -52Z", BRAUN_D) + ell(0, 6, 25, 18, "#FFF3DC") + ell(0, -4, 11, 8, "#2A2230") + linie("M0 4V12M-12 12Q-6 20 0 12Q6 20 12 12", "#2A2230", 3.500) + pfad("M-6 17C-6 32 8 32 8 17Z", "#F0806A") + kreis(-19, -22, 6, "#2A2230") + kreis(19, -22, 6, "#2A2230") + kreis(-21, -24, 2, "#fff") + kreis(17, -24, 2, "#fff")
    return hu + g(ko, 0, -130, 1, neig)
def katze(neig=5):
    """sitzende Katze von vorn, Pfoten bei (0, 0), rund 170 hoch"""
    ka = linie("M46 -10C90 -8 84 -58 66 -70", "#6E7C8C", 12) + pfad("M-42 0C-50 -50 -34 -92 0 -92C36 -92 50 -46 44 0Z", "#8E9CAB") + pfad("M12 -92C44 -84 50 -40 44 0H16C30 -30 28 -66 12 -92Z", "#6E7C8C") + pfad("M-16 0C-20 -40 -14 -62 0 -62C14 -62 20 -40 16 0Z", "#F4F6F8") + ell(-20, -2, 17, 9, "#F4F6F8") + ell(18, -2, 17, 9, "#DDE3E9")
    kk = pfad("M-44 -20L-46 -66L-16 -46ZM44 -20L46 -66L16 -46Z", "#8E9CAB") + pfad("M-38 -34L-40 -54L-24 -44ZM38 -34L40 -54L24 -44Z", "#F3B6AE") + pfad("M-48 -14C-48 -58 48 -58 48 -14C48 14 26 28 0 28C-26 28 -48 14 -48 -14Z", "#8E9CAB") + in_form(pfad("M-48 -14C-48 -58 48 -58 48 -14C48 14 26 28 0 28C-26 28 -48 14 -48 -14Z", "#000"), pfad("M26 -60C40 -20 36 10 10 34H70V-60Z", "#6E7C8C") + "".join(linie(f"M{x} -56V-38", "#5B6977", 6) for x in (-12, 0, 12))) + ell(0, 10, 18, 13, "#F4F6F8") + pfad("M-6 3H6L0 10Z", "#E8837A") + linie("M0 10V13M-9 13Q-4 19 0 13Q4 19 9 13", "#2A2230", 3) + ell(-19, -12, 6, 7.500, "#2A2230") + ell(19, -12, 6, 7.500, "#2A2230") + kreis(-21, -15, 2, "#fff") + kreis(17, -15, 2, "#fff") + linie("M-28 8L-56 2M-28 13L-56 16M28 8L56 2M28 13L56 16", "#F4F6F8", 2.500)
    return ka + g(kk, 0, -104, 1, neig)
def plastisch(t, x, y, gr, f, d, tief=(10, 8), n=5):
    """großes Wort mit Dicke nach rechts unten"""
    return "".join(wort(t, x+tief[0]*q/n, y+tief[1]*q/n, gr, d) for q in range(n, 0, -1)) + wort(t, x, y, gr, f)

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

@bild("wetter-jahreszeiten", (205, 0, 540, 540))
def weather():
    d, v = verlauf([(0, "#5E9DB9", 1), (1, "#CFE9EE", 1)]); o = d + rect(0, 0, B, H, v)
    # Regenbogen, rechts bricht die Sonne durch
    o += schein(850, 150, 300, "#FFFFFF", .55) + wolke(868, 74, .8)
    for i, f in enumerate((ROT_H, "#F9B26A", "#FBDD82", "#8FD3AE", "#8DB8F0", "#A98FD0")): o += f'<circle cx="640" cy="470" r="{368-i*17}" fill="none" stroke="{f}" stroke-width="17.500" opacity=".8"/>'
    o += huegel(420, "#7DC49B", 22, 1) + laubbaum(90, 440, .85, "#F2A541", "#D9792B", "#FBCB6B") + "".join(ell(x, y, 8, 4.500, f, w) for x, y, f, w in ((150, 398, "#F2A541", 30), (44, 446, "#D9792B", -20), (176, 440, "#F2A541", 10), (128, 446, "#E9553D", -35), (200, 414, "#D9792B", 60))) + laubbaum(900, 436, .7)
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
    o += schatten(392, 488, 74, 8, F4, .3) + schatten(574, 488, 70, 8, F4, .3) + g(hund(), 388, 486, 1.08) + g(katze(), 572, 486, 1.06)
    return o

@bild("kennenlernen", (170, 0, 620, 540))
def kennenlernen():
    d, v = verlauf([(0, "#A9DDEB", 1), (1, "#E6F6F4", 1)]); o = d + rect(0, 0, B, H, v) + wolke(96, 84, .9) + wolke(884, 118, .8)
    # Schulhof mit Haus, Zaun und Bäumen
    o += rect(300, 206, 360, 230, "#F3C9A0") + pfad("M276 212L480 116L684 212Z", "#D98A6A") + pfad("M480 116L684 212H480Z", "#C67656") + "".join(rect(x, 256, 50, 62, "#DDF1F6", 5) + rect(x+22, 256, 5, 62, CREME) for x in (326, 584)) + rect(442, 300, 76, 140, "#8FBECB", 6)
    o += laubbaum(60, 440, 1.25, "#5DB88A", "#3C936F", "#83CFA6") + laubbaum(904, 440, 1.15, "#5DB88A", "#3C936F", "#83CFA6") + rect(0, 424, B, 120, "#8FCB9C") + pfad("M430 424H530L640 540H320Z", "#F2DDB8")
    # Sprechblase
    o += g(sprechblase(246, 26, 468, 150, F4, "links"), 6, 9, 1, 0, 'opacity=".22"') + sprechblase(246, 26, 468, 150, CREME, "links") + in_form(rect(246, 26, 468, 150, "#000", 45), pfad("M600 0H800V220H520Z", SAND)) + pfad("M560 168L606 214L584 162Z", CREME) + wort("HELLO!", 480, 137, 120, ROT)
    # zwei Kinder winken
    o += mensch(322, 492, 1.22, 2, "schwarz", "zoepfe", (GELB, GELB_D), ((-92, -66, -112, -136), (76, -26, 66, 40)), "lacht", .5)
    o += mensch(638, 492, 1.22, 0, "blond", "kurz", (TUERKIS, TUERKIS_D), ((-76, -26, -66, 40), (92, -66, 112, -136)), "lacht", -.5, brille=ROT)
    o += "".join(linie(q, "#FFFFFF", 6, 'opacity=".9"') for q in ("M150 296Q138 318 144 342", "M810 296Q822 318 816 342", "M132 286Q116 318 126 352", "M828 286Q844 318 834 352"))
    # Ein Spatz hüpft auf dem Weg und grüßt mit dem Flügel
    sp = linie("M-6 0V-14M8 0V-14", BRAUN_D, 4) + pfad("M-34 -46C-34 -78 10 -84 22 -56C30 -36 46 -30 60 -34C46 -8 20 -8 0 -10C-22 -12 -34 -26 -34 -46Z", "#B98558") + pfad("M-30 -36C-26 -14 6 -8 24 -12C6 -30 -10 -40 -30 -36Z", CREME) + pfad("M-32 -60C-28 -82 10 -84 20 -60C4 -66 -14 -66 -32 -60Z", "#7F5434") + pfad("M-34 -54L-50 -48L-32 -44Z", NACHT) + kreis(-18, -54, 4, NACHT_D) + pfad("M8 -42C24 -66 44 -84 58 -84C58 -58 40 -34 18 -28Z", "#7F5434")
    return o + schatten(484, 517, 34, 5, F4, .25) + g(sp, 480, 516, .78)

@bild("essen-trinken", (170, 0, 540, 540))
def essen():
    o = rect(0, 0, B, H, "#8CCB8E") + "".join(gras(x, y, .55, "#6DB277") for x, y in ((40, 60), (30, 300), (70, 500), (912, 90), (930, 330), (900, 520), (20, 180)))
    # karierte Decke
    de = pfad("M96 -20L900 -36L872 560L70 552Z", "#000"); k = "".join(rect(80+i*92, -40, 46, 620, F3, 0, 'opacity=".5"') for i in range(10)) + "".join(rect(40, -30+i*92, 900, 46, F3, 0, 'opacity=".5"') for i in range(7))
    o += g(de.replace("#000", "#2E6B45"), 12, 12, 1, 0, 'opacity=".3"') + de.replace("#000", "#F7FCFD") + in_form(de, k)
    S = "#17566E"
    # Teller mit Sandwiches
    o += ell(412, 300, 190, 178, S, 0, 'opacity=".22"') + ell(400, 288, 190, 178, "#FFFFFF") + ell(404, 292, 146, 136, "#E8EEF2") + ell(400, 288, 142, 132, "#F8FAFB")
    def sand(x, y, w):
        """Dreieck-Sandwich, hochkant: Schnittfläche vorn"""
        q = pfad("M-104 52L0 -62L104 52Z", "#F0C98C") + pfad("M-104 52L0 -62L10 -52L-84 52Z", "#C98B4C") + pfad("M0 -62L104 52H86L-6 -50Z", "#B5763B")
        q += pfad("M-104 52H104V62H-104Z", "#FBE3B8") + pfad("M-108 62Q-94 78 -78 64T-46 64T-14 64T18 64T50 64T82 64T108 62V72Q0 88 -108 72Z", "#6FBF5B") + rect(-104, 70, 208, 9, ROT, 4) + rect(-106, 78, 212, 9, GELB, 3) + pfad("M30 86L56 100L84 86Z", GELB) + rect(-104, 86, 208, 13, "#F0C98C", 4) + rect(-104, 93, 208, 7, "#C98B4C", 3)
        return g(q, x+6, y+10, .98, w, 'opacity=".0"') + ell(x+8, y+92, 112, 16, S, w, 'opacity=".2"') + g(q, x, y, 1, w)
    o += sand(402, 206, -5) + sand(394, 318, 4)
    # Saftglas von schräg oben mit Halm und Orangenscheibe
    o += ell(716, 236, 74, 30, S, 0, 'opacity=".24"') + pfad("M628 70L644 222C650 244 742 244 748 222L764 70Z", "#EAF6FA", 'opacity=".9"') + pfad("M634 116L645 220C652 238 740 238 747 220L758 116Z", ORANGE) + pfad("M712 116H758L747 220C744 232 716 236 700 236Z", ORANGE_D) + ell(696, 116, 62, 17, "#FFB35C") + linie("M690 116L716 18L752 4", ROT, 11) + linie("M700 78L706 56", CREME, 11) + ell(696, 70, 68, 19, "#FFFFFF", 0, 'opacity=".35"') + linie("M648 100L658 196", "#FFFFFF", 7, 'opacity=".6"')
    o += g(kreis(0, 0, 40, ORANGE) + kreis(0, 0, 33, "#FFE3A3") + "".join(pfad(f"M{cos(i*pi/4+.12)*6:.1f} {sin(i*pi/4+.12)*6:.1f}L{cos(i*pi/4+.1)*28:.1f} {sin(i*pi/4+.1)*28:.1f}A28 28 0 0 1 {cos(i*pi/4+.68)*28:.1f} {sin(i*pi/4+.68)*28:.1f}Z", "#FBA23C") for i in range(8)), 634, 74)
    # Apfel, Erdbeeren, Banane
    ap = pfad("M0 -44C-26 -62 -72 -50 -72 -4C-72 40 -36 68 -14 64C-4 62 4 62 14 64C36 68 72 40 72 -4C72 -50 26 -62 0 -44Z", "#000")
    o += schatten(706, 446, 84, 16, S, .24) + g(ap.replace("#000", ROT) + in_form(ap, pfad("M22 -70C50 -20 40 40 4 80H90V-70Z", ROT_D) + ell(-42, -14, 11, 22, "#F9A48F", 20)) + linie("M0 -42Q2 -66 14 -78", BRAUN_D, 8) + blatt(6, -58, 48, 14, -18), 700, 380)
    er = pfad("M0 40C-30 22 -38 -8 -26 -22C-14 -34 14 -34 26 -22C38 -8 30 22 0 40Z", "#000")
    for x, y, w, s in ((602, 484, -20, 1), (548, 500, 30, .9), (806, 478, 12, 1.05)): o += g(er.replace("#000", S), x+5, y+7, s, w, 'opacity=".22"') + g(er.replace("#000", ROT) + in_form(er, rect(8, -50, 60, 100, ROT_D)) + "".join(ell(a, b, 2, 3.2, GELB_H) for a, b in ((-14, -8), (0, -12), (14, -6), (-8, 6), (8, 8), (0, 22))) + "".join(blatt(0, -26, 22, 6, q, GRUEN, GRUEN_D) for q in (-160, -120, -60, -20, 20, 160)), x, y, s, w)
    o += g(pfad("M-100 -20C-70 50 50 70 116 6L124 -10L108 -12C60 24 -30 16 -76 -40L-84 -56L-100 -50Z", S), 168, 474, .9, -14, 'opacity=".22"') + g(pfad("M-100 -20C-70 50 50 70 116 6L108 -12C60 24 -30 16 -76 -40Z", GELB) + pfad("M-100 -20C-70 50 50 70 116 6L113 -2C50 48 -50 36 -90 -28Z", GELB_D) + pfad("M-76 -40L-100 -20L-94 -50L-84 -56Z", BRAUN) + pfad("M116 6L124 -8L108 -12Z", BRAUN_D), 160, 464, .9, -14)
    # Ameisen tragen einen Krümel davon
    am = lambda x, y, w: g(linie("M-6 -7L-11 -14M0 -7L0 -15M6 -7L11 -14M-6 7L-11 14M0 7L0 15M6 7L11 14M15 -3L23 -9M15 3L23 9", BRAUN_D, 2.2) + ell(-11, 0, 8.500, 6, BRAUN_D) + ell(0, 0, 5.500, 4.500, BRAUN_D) + ell(11, 0, 6.500, 5.500, BRAUN_D), x, y, 1, w)
    return o + am(190, 96, 200) + am(248, 112, 194) + g(koerner("#F0C98C", 1, 0, 1, 0, 1, 1, (12, 13)), 154, 82) + licht(420, -90, a=.22)

@bild("haustiere-bauernhof", (230, 0, 540, 540))
def bauernhof():
    d, v = verlauf([(0, "#A9DDEB", 1), (1, "#E9F7EE", 1)]); o = d + rect(0, 0, B, H, v) + huegel(330, "#A7D7A0", 24, 1) + sonne(82, 84, 42) + wolke(900, 90, .8)
    o += laubbaum(60, 420, 1) + tanne(916, 420, 1.1)
    # Scheune
    o += rect(150, 150, 660, 330, ROT) + pfad("M116 170L300 -20H660L844 170L820 186L648 4H312L140 186Z", CREME) + pfad("M150 172L312 4H648L810 172Z", ROT) + "".join(rect(x, 6, 4, 474, ROT_D, 0, 'opacity=".55"') for x in range(312, 660, 42)) + "".join(rect(x, 176, 4, 304, ROT_D, 0, 'opacity=".55"') for x in (186, 228, 270, 690, 732, 774)) + pfad("M648 4L820 186L844 170L660 -20Z", SAND)
    o += rect(268, 112, 424, 368, CREME, 6) + rect(286, 130, 388, 350, "#5B2A20") + schein(480, 200, 210, "#FFC46B", .45)
    # Heu im Dunkeln
    o += "".join(linie(f"M{300+i*19} {150+(i*37) % 44}l{(i*13) % 24-12} 30", "#C48A34", 4, 'opacity=".6"') for i in range(20))
    # offene Torflügel
    for x, s in ((268, -1), (692, 1)):
        q = rect(0, 126, 116, 354, ROT, 2) + rect(0, 126, 116, 354, "#1B2440", 0, f'opacity="{.05 if s < 0 else .2}"') + f'<path d="M8 134H108V472H8ZM8 134L108 472M108 134L8 472" fill="none" stroke="{CREME if s < 0 else SAND}" stroke-width="14"/>'; o += g(q, x, 0, s)
    # Kuh
    kf = pfad("M-66 -60C-64 -96 64 -96 66 -60C72 0 56 40 46 66H-46C-56 40 -72 0 -66 -60Z", "#000")
    kuh = rect(-92, 20, 184, 200, "#F4F1EC", 60) + ell(74, 120, 40, 56, "#3A3338") + pfad("M-58 -84C-84 -92 -92 -116 -84 -132C-74 -112 -58 -108 -40 -100Z", SAND) + pfad("M58 -84C84 -92 92 -116 84 -132C74 -112 58 -108 40 -100Z", "#D9C49A") + pfad("M-60 -62C-96 -84 -126 -66 -130 -50C-112 -30 -84 -32 -60 -42Z", "#3A3338") + pfad("M60 -62C96 -84 126 -66 130 -50C112 -30 84 -32 60 -42Z", "#2A2428") + kf.replace("#000", "#FBF8F3") + in_form(kf, pfad("M-80 -100H-14C-10 -50 -24 0 -80 6Z", "#3A3338") + pfad("M30 -100H80V80H34C50 20 50 -40 30 -100Z", "#1B2440", 'opacity=".12"'))
    kuh += ell(0, 56, 62, 40, "#F3B3A8") + in_form(ell(0, 56, 62, 40, "#000"), rect(24, 0, 60, 110, "#DE9488")) + ell(-24, 48, 8, 11, "#A85C55") + ell(24, 48, 8, 11, "#A85C55") + linie("M-22 76Q0 88 22 76", "#A85C55", 4) + kreis(-32, -16, 9, NACHT_D) + kreis(32, -16, 9, NACHT_D) + kreis(-35, -19, 3, "#FFF") + kreis(29, -19, 3, "#FFF") + pfad("M-26 -86C-14 -64 -4 -72 0 -58C6 -72 18 -66 26 -86Z", "#FBF8F3")
    o += g(kuh, 428, 262, 1)
    # Schaf
    wo = "".join(kreis(cos(q*pi/5)*58, sin(q*pi/5)*50, 32, "#F7F2E8") for q in range(10)) + ell(0, 0, 66, 58, "#F7F2E8"); sch = rect(-84, 30, 168, 180, "#EFE7D8", 60) + "".join(kreis(x, y, 26, "#F7F2E8") for x, y in ((-70, 60), (-76, 104), (0, 70), (-36, 90), (-40, 130), (0, 120))) + wo + pfad("M-46 0C-84 -16 -98 6 -96 18C-78 28 -58 22 -42 14Z", "#4A3F46") + pfad("M46 0C84 -16 98 6 96 18C78 28 58 22 42 14Z", "#3A3137") + pfad("M-44 -14C-40 -40 40 -40 44 -14C44 34 24 66 0 66C-24 66 -44 34 -44 -14Z", "#5A4D55") + in_form(pfad("M-44 -14C-40 -40 40 -40 44 -14C44 34 24 66 0 66C-24 66 -44 34 -44 -14Z", "#000"), rect(16, -50, 40, 130, "#4A3F46")) + "".join(kreis(x, -34, 20, "#F7F2E8") for x in (-26, 0, 26)) + "".join(kreis(x, 6, 9, "#FFF") + kreis(x+1, 7, 5, NACHT_D) for x in (-18, 18)) + linie("M-9 36L0 42L9 36M0 42V50", "#F3B3A8", 4)
    o += g(sch, 588, 300, .86)
    # Halbtür mit Ente obendrauf
    o += rect(280, 392, 400, 92, HOLZ) + "".join(rect(280, y, 400, 5, HOLZ_D) for y in (420, 450)) + rect(272, 380, 416, 18, HOLZ_H, 4) + rect(272, 392, 416, 6, HOLZ_D, 2) + "".join(kreis(x, y, 4, BRAUN_D) for x in (296, 664) for y in (408, 436, 466))
    en = pfad("M-52 -34C-40 -4 40 8 56 -30C64 -46 72 -52 70 -60C50 -58 30 -50 10 -50C0 -56 -2 -66 0 -76C2 -96 -36 -104 -44 -80C-48 -62 -56 -52 -52 -34Z", "#FFFDF6") + pfad("M-14 -40C10 -46 34 -40 46 -30C28 -12 -4 -14 -14 -40Z", "#DFE6E8") + pfad("M-44 -84L-72 -76C-70 -66 -54 -64 -44 -68Z", ORANGE) + kreis(-26, -84, 4.500, NACHT_D) + linie("M-6 -6V2M12 -6V2", ORANGE_D, 6)
    o += g(en, 318, 380, .86)
    # Hof und Hund
    o += rect(0, 474, B, 70, "#8CC57C") + pfad("M268 474H692L800 540H160Z", "#E9CE97") + "".join(gras(x, y, .5, "#5FA35C") for x, y in ((40, 508), (110, 530), (870, 506), (930, 530)))
    return o + schatten(716, 528, 70, 9, F4, .3) + g(hund(6).replace(HOLZ_H, "#544C5C").replace("#DDA968", "#3C3543").replace(BRAUN_D, "#2B2630").replace(BRAUN, "#F7F2E8").replace("#FBE3B8", "#F7F2E8"), 716, 526, .98) + licht(330, -100, a=.18)

@bild("koerper", (205, 0, 540, 540))
def koerper():
    o = rect(0, 0, B, H, "#FBDD8E") + "".join(pfad(f"M480 270L{480+cos(a)*900:.0f} {270+sin(a)*900:.0f}L{480+cos(a+pi/14)*900:.0f} {270+sin(a+pi/14)*900:.0f}Z", "#FCE6A8") for a in [i*pi/7 for i in range(14)]) + pfad("M-10 446C240 426 720 426 970 446V550H-10Z", "#E8A945") + schatten(484, 494, 210, 20, BRAUN_D, .3)
    L, LD, LH = "#7D5FB2", "#5B4190", "#A58ED2"
    arm = lambda x0, y0, x1, y1, x2, y2, f: linie(f"M{x0} {y0}Q{x1} {y1} {x2} {y2}", f, 40)
    def pfote(x, y, w, f, d): return g("".join(linie(f"M0 0L{cos(a)*34:.0f} {sin(a)*34:.0f}", f, 19) + kreis(cos(a)*40, sin(a)*40, 6, CREME) for a in (-pi/2-.6, -pi/2, -pi/2+.6)) + kreis(0, 0, 26, f) + kreis(4, 6, 11, d), x, y, 1, w)
    # vier Arme, die hinteren zuerst
    o += arm(350, 330, 250, 380, 226, 330, LD) + pfote(222, 316, -18, LD, "#8C6FC0") + arm(610, 330, 716, 380, 736, 330, LD) + pfote(740, 316, 18, LD, "#8C6FC0")
    o += arm(350, 240, 240, 240, 214, 146, L) + pfote(208, 128, -10, L, LH) + arm(610, 240, 720, 240, 746, 146, L) + pfote(752, 128, 10, L, LH)
    # Beine und Füße
    for x, s in ((410, 1), (554, -1)): o += rect(x-22, 420, 46, 60, L if s > 0 else LD, 16) + g(pfad("M-62 28C-66 -8 -30 -20 0 -20C26 -20 34 0 32 28Z", ORANGE) + in_form(pfad("M-62 28C-66 -8 -30 -20 0 -20C26 -20 34 0 32 28Z", "#000"), rect(-70, 14, 120, 20, ORANGE_D)) + "".join(kreis(q, 20, 8, CREME) for q in (-48, -28, -8)), x, 468, s)
    # Körper mit Zottelrand
    n = 34; pts = [(480+cos(2*pi*i/n)*(150 if i % 2 else 166), 272+sin(2*pi*i/n)*(172 if i % 2 else 190)) for i in range(n)]
    kb = pfad("M"+"L".join(f"{x:.0f} {y:.0f}" for x, y in pts)+"Z", "#000", 'stroke-linejoin="round" stroke-width="16" stroke="#000"')
    o += kb.replace("#000", L) + in_form(pfad("M"+"L".join(f"{x:.0f} {y:.0f}" for x, y in pts)+"Z", "#000"), pfad("M560 60C640 200 620 380 500 480H700V60Z", LD)) + "".join(linie(f"M{x} {y}l7 16l9 -14", c, 5) for x, y, c in ((372, 210, LH), (394, 390, LH), (356, 300, LH), (584, 400, "#7D5FB2"), (600, 230, "#7D5FB2"), (430, 124, LH)))
    o += ell(480, 370, 84, 66, "#F6C7B4") + in_form(ell(480, 370, 84, 66, "#000"), rect(516, 290, 90, 160, "#E5A892")) + linie("M474 372q6 8 12 0", "#C47E68", 5)
    # Ohren, Hörner, Haare
    o += pfad("M344 176C300 150 284 176 290 200C304 226 330 220 346 210Z", L) + pfad("M336 184C314 170 302 180 306 196C314 208 328 206 338 200Z", "#F6C7B4") + pfad("M616 176C660 150 676 176 670 200C656 226 630 220 614 210Z", LD) + pfad("M624 184C646 170 658 180 654 196C646 208 632 206 622 200Z", "#E5A892")
    o += pfad("M392 120C372 90 370 60 384 40C396 60 412 76 432 88Z", CREME) + pfad("M568 120C588 90 590 60 576 40C564 60 548 76 528 88Z", SAND) + "".join(linie(f"M{470+i*7} 90Q{448+i*20} 56 {436+i*24} {34 if i % 2 else 44}", ORANGE if i < 2 else ORANGE_D, 10) for i in range(4))
    # drei Augen, Nase, Mund
    for x, y, r in ((404, 178, 33), (480, 154, 42), (556, 178, 33)): o += kreis(x+3, y+5, r, LD, 'opacity=".6"') + kreis(x, y, r, "#FFFDF6") + kreis(x+3, y+4, r*.56, GRUEN if r > 40 else BLAU) + kreis(x+3, y+4, r*.32, NACHT_D) + kreis(x-r*.12, y-r*.18, r*.14, "#FFF")
    o += ell(480, 218, 22, 16, ORANGE) + ell(474, 212, 8, 4, "#FFC98F", -20)
    mu = pfad("M396 246C430 262 530 262 564 246C560 306 524 322 480 322C436 322 400 306 396 246Z", "#000"); o += mu.replace("#000", "#5C1F35") + in_form(mu, ell(486, 318, 46, 24, ROT_H) + pfad("M418 244H444L431 274ZM516 244H542L529 274Z", "#FFFDF6"))
    # kleines Monster schaut hinten hervor
    o += g(pfad("M-46 40C-52 -40 52 -40 46 40Z", TUERKIS) + in_form(pfad("M-46 40C-52 -40 52 -40 46 40Z", "#000"), rect(14, -40, 50, 100, TUERKIS_D)) + linie("M-16 -20Q-26 -44 -38 -46M16 -20Q26 -44 38 -46", TUERKIS_D, 5) + kreis(-38, -46, 6, GELB) + kreis(38, -46, 6, GELB) + kreis(0, 0, 17, "#FFFDF6") + kreis(-4, 2, 8, NACHT_D) + linie("M-14 24Q0 34 14 24", "#0F4448", 4), 866, 430, 1.1) + rect(812, 470, 108, 9, BRAUN_D, 4, 'opacity=".25"')
    return o

@bild("schule", (210, 0, 540, 540))
def schule():
    d, v = verlauf([(0, F2, 1), (1, F1, 1)]); o = d + rect(0, 0, B, H, v) + kreis(480, 250, 300, "#E2F5FA", 'opacity=".7"') + kreis(480, 250, 210, "#F4FCFD", 'opacity=".8"') + rect(0, 446, B, 100, HOLZ_H) + rect(0, 446, B, 9, "#FBE0B4") + linie("M0 490C240 480 560 500 960 486", "#DDAE74", 4)
    # was herausfliegt
    li = rect(-22, -150, 44, 300, GELB, 5) + rect(8, -150, 14, 300, GELB_D, 5) + "".join(rect(-22, -140+i*14, 20 if i % 5 == 0 else 12, 3, NACHT) for i in range(21))
    sc = linie("M0 0L-26 -118", METALL_D, 19) + linie("M0 0L26 -118", METALL, 19) + "".join(f'<ellipse cx="{x}" cy="56" rx="26" ry="34" fill="none" stroke="{f}" stroke-width="15" transform="rotate({w} {x} 56)"/>' for x, f, w in ((-28, ROT_D, 14), (28, ROT, -14))) + linie("M0 0L-14 28", ROT_D, 15) + linie("M0 0L14 28", ROT, 15) + kreis(0, 0, 8, NACHT)
    kl = rect(-26, -80, 52, 130, CREME, 10) + rect(8, -80, 18, 130, SAND, 8) + rect(-26, -40, 52, 54, TUERKIS) + rect(8, -40, 18, 54, TUERKIS_D) + rect(-24, -112, 48, 38, ROT, 8) + rect(8, -112, 16, 38, ROT_D, 8)
    he = rect(-78, -104, 156, 208, F4, 10, 'opacity=".2" transform="translate(6 8)"') + rect(-78, -104, 156, 208, GRUEN, 10) + rect(-78, -104, 26, 208, GRUEN_D, 10) + rect(-30, -66, 88, 46, CREME, 6) + linie("M-16 -50H44M-16 -36H26", "#CDBB92", 5)
    o += g(he, 300, 150, .95, -24) + g(li, 418, 120, 1, -8) + g(stift(0, 0, 250, -90, ROT, ROT_D), 500, 26, 1, 180) if False else g(he, 292, 152, .95, -24) + g(li, 402, 128, 1, -9)
    o += g(stift(0, 0, 250, 90, ORANGE, ORANGE_D), 498, 14, 1.05, 3) + g(sc, 612, 150, 1, 20) + g(kl, 720, 200, 1, 34) + g(stift(0, 0, 190, 0, LILA_H, LILA), 850, 128, .9, 146) + g(stift(0, 0, 190, 0, GRUEN, GRUEN_D), 156, 98, .9, 48)
    o += "".join(linie(q, "#FFFFFF", 6) for q in ("M210 250L188 268", "M190 190L160 192", "M772 282L796 296", "M560 60L570 34", "M856 226L884 224"))
    # Schulrucksack
    b = pfad("M322 316C322 268 360 244 400 244H560C600 244 638 268 638 316V470C638 496 624 508 600 508H360C336 508 322 496 322 470Z", "#000")
    o += schatten(486, 508, 210, 16, BRAUN_D, .35) + pfad("M348 262C380 236 580 236 612 262C600 290 360 290 348 262Z", "#101C3D") + b.replace("#000", BLAU) + in_form(b, pfad("M566 230C590 320 580 440 540 520H660V230Z", BLAU_D)) + pfad("M340 268C400 300 560 300 620 268C600 316 360 316 340 268Z", BLAU_H) + linie("M340 268C400 300 560 300 620 268", "#E4EEFF", 5)
    o += pfad("M322 372C300 376 296 390 296 410V456C296 476 306 484 322 486Z", BLAU_D) + pfad("M638 372C660 376 664 390 664 410V456C664 476 654 484 638 486Z", "#2C4A96")
    ta = rect(366, 384, 228, 108, "#000", 18); o += g(ta.replace("#000", NACHT), 4, 6, 1, 0, 'opacity=".25"') + ta.replace("#000", GELB) + in_form(ta, rect(536, 380, 80, 130, GELB_D) + rect(360, 380, 240, 24, "#FFD877")) + linie("M388 412H572", NACHT, 4, 'stroke-dasharray="7 9" opacity=".5"') + rect(470, 402, 20, 36, METALL, 5) + rect(481, 402, 9, 36, METALL_D, 4)
    # Bücherwurm schaut aus der Seitentasche
    return o + g(linie("M0 30C-4 10 6 0 0 -18", "#8CC152", 24) + kreis(0, -26, 19, "#9BD05E") + kreis(-7, -28, 6, "#FFF") + kreis(9, -28, 6, "#FFF") + kreis(-6, -27, 3, NACHT) + kreis(10, -27, 3, NACHT) + linie("M-4 -16Q2 -11 8 -16", "#4F7A22", 3) + f'<circle cx="-7" cy="-28" r="8" fill="none" stroke="{ROT}" stroke-width="3"/><circle cx="9" cy="-28" r="8" fill="none" stroke="{ROT}" stroke-width="3"/>', 650, 352) + pfad("M638 372C660 376 664 390 664 410V420H638Z", "#2C4A96")

@bild("halloween", (215, 0, 540, 540))
def halloween():
    d, v = verlauf([(0, "#1B2350", 1), (.7, "#51407F", 1), (1, "#7A4E86", 1)]); o = d + rect(0, 0, B, H, v) + schein(250, 150, 250, "#FFE9A8", .5) + kreis(250, 150, 96, "#FFE9B4") + "".join(kreis(x, y, r, "#F3D592") for x, y, r in ((218, 124, 17), (282, 176, 22), (270, 108, 10), (222, 190, 9))) + sterne(16, 260, 7)
    # Hexenhäuschen-Siedlung im Dunkeln
    o += pfad("M-10 420V330L46 280L104 330V350H132V300L190 246L250 300V420Z", "#2A2454") + "".join(rect(x, y, 22, 28, "#FFC95A", 3) for x, y in ((34, 340), (176, 312), (204, 312))) + huegel(420, "#211C46", 16, 1)
    # Fledermäuse
    fl = pfad("M0 6C-10 -8 -18 -4 -24 -14C-44 -26 -70 -18 -84 2C-68 -6 -58 0 -52 12C-42 2 -28 4 -22 16C-14 10 -8 14 0 26C8 14 14 10 22 16C28 4 42 2 52 12C58 0 68 -6 84 2C70 -18 44 -26 24 -14C18 -4 10 -8 0 6Z", "#171334") + pfad("M-9 -4L-12 -20L-3 -10H3L12 -20L9 -4Z", "#171334") + kreis(-4, -2, 1.800, GELB) + kreis(4, -2, 1.800, GELB)
    o += g(fl, 268, 134, .92, -8) + g(fl, 420, 74, .55, 12) + g(fl, 110, 226, .5, 6)
    # Tür rechts, warmes Licht fällt heraus
    o += rect(560, -10, 410, 480, "#3A2D5C") + "".join(rect(560, y, 410, 4, "#2C2249") for y in range(30, 460, 44)) + rect(640, 40, 250, 420, "#241B40", 8) + rect(656, 56, 218, 404, "#FFB648") + schein(765, 250, 260, "#FFE59B", .8) + pfad("M874 56V460H812V84Z", "#6A3D78") + pfad("M874 56V460H862V60Z", "#50295E") + kreis(826, 276, 7, GELB)
    # Süßigkeitenschale im Flur, darüber Schatten einer Katze
    o += pfad("M0 452H960V550H0Z", "#4B3A6E") + pfad("M560 452H960V480H520Z", "#8B6A9C") + pfad("M480 480H960V550H430Z", "#6C5186") + pfad("M640 452H880L960 550H470L520 480H640Z", "#FFC46B", 'opacity=".45"') + rect(0, 452, 560, 5, "#5E4B85")
    ka = pfad("M-30 0C-34 -40 -26 -62 -8 -74C-22 -84 -26 -98 -24 -122L-10 -108H8L22 -122C26 -98 22 -84 8 -74C32 -60 38 -30 34 0Z", "#17122F") + linie("M30 -6C64 -8 66 -44 54 -62", "#17122F", 10) + ell(-9, -94, 4, 5, GELB) + ell(8, -94, 4, 5, GELB)
    o += g(ka, 712, 470, 1.05)
    # großer Kürbis
    X, Y = 420, 352
    ku = "".join(ell(X+a, Y, b, 128, f) for a, b, f in ((-112, 82, "#E8741C"), (118, 82, "#B94E12"), (-60, 88, "#F48A2A"), (66, 88, "#D6631A"), (0, 84, "#F9993A")))
    o += schatten(428, 482, 224, 18, "#0F0B26", .5) + schein(X, Y+10, 330, "#FF9A2E", .45) + pfad(f"M{X-20} {Y-112}C{X-14} {Y-150} {X-30} {Y-172} {X-56} {Y-182}L{X-30} {Y-196}C{X+2} {Y-184} {X+22} {Y-150} {X+28} {Y-112}Z", "#5C8A3A") + pfad(f"M{X+4} {Y-112}C{X+6} {Y-150} {X-10} {Y-182} {X-30} {Y-196}C{X+2} {Y-184} {X+22} {Y-150} {X+28} {Y-112}Z", "#3F6B2A") + ku
    o += linie(f"M{X-150} {Y-58}C{X-172} {Y-20} {X-172} {Y+20} {X-158} {Y+54}", "#FFB56B", 9) + linie(f"M{X-80} {Y-92}C{X-90} {Y-80} {X-96} {Y-66} {X-98} {Y-56}", "#FFC98C", 8)
    ge = f"M{X-118} {Y-10}L{X-78} {Y-72}L{X-34} {Y-14}ZM{X+38} {Y-14}L{X+82} {Y-72}L{X+122} {Y-10}ZM{X-18} {Y+22}L{X+2} {Y-12}L{X+22} {Y+22}ZM{X-128} {Y+30}L{X-86} {Y+44}L{X-78} {Y+66}H{X-50}L{X-46} {Y+52}H{X+42}L{X+46} {Y+68}H{X+76}L{X+86} {Y+44}L{X+130} {Y+30}C{X+112} {Y+92} {X+60} {Y+112} {X} {Y+112}C{X-60} {Y+112} {X-112} {Y+92} {X-128} {Y+30}Z"
    o += g(pfad(ge, "#8E3A0C"), -5, -5) + pfad(ge, "#FFD34F") + in_form(pfad(ge, "#000"), schein(X, Y+70, 130, "#FFFBE0", 1))
    # kleines Gespenst lugt hinter dem Kürbis hervor
    gs = pfad("M-34 60V-10C-34 -58 34 -58 34 -10V60L22 48L11 60L0 48L-11 60L-22 48Z", "#F3EFFF") + pfad("M12 -44C30 -36 34 -24 34 -10V60L22 48L14 56Z", "#CFC6EC") + ell(-11, -12, 5, 7, "#2A2250") + ell(12, -12, 5, 7, "#2A2250") + ell(1, 6, 5, 7, "#2A2250")
    return o + g(gs, 176, 436, .95, -6) + "".join(ell(x, y, a, a*.55, f, w) for x, y, a, f, w in ((90, 500, 12, "#E8741C", 20), (152, 522, 10, "#C9503A", -30), (300, 520, 11, "#E3A034", 12), (640, 516, 12, "#C9503A", 25), (820, 508, 11, "#E8741C", -15), (44, 528, 9, "#E3A034", 40)))

@bild("weihnachten", (175, 0, 610, 540))
def weihnachten():
    o = rect(0, 0, B, H, "#2F6B5E") + "".join(rect(x, 0, 30, 440, "#357568") for x in range(8, 960, 60)) + rect(0, 440, B, 110, "#8A5030") + "".join(rect(0, y, B, 4, "#6E3C22") for y in (468, 506))
    # Kamin
    zi = lambda x0, y0, b, h: in_form(rect(x0, y0, b, h, "#000"), "".join(rect(x0-34+(r % 2)*34+q*68, y0+r*30, 63, 25, ("#C9604A", "#B9523E", "#D46E56")[(q*2+r) % 3], 3) for r in range(int(h/30)+1) for q in range(int(b/68)+3)))
    o += rect(220, 0, 520, 470, "#8E3D2E") + zi(220, 0, 520, 470) + rect(676, 0, 64, 470, "#1B2440", 0, 'opacity=".18"')
    o += pfad("M318 470V266C318 210 400 184 480 184C560 184 642 210 642 266V470Z", "#2B1712") + schein(480, 440, 260, "#FF9A3C", .85)
    o += "".join(rect(x, y, l, 26, f, 12, f'transform="rotate({w} {x} {y})"') + kreis(x, y, 0, f) for x, y, l, f, w in ((388, 440, 190, BRAUN_D, -3), (396, 420, 170, BRAUN, 6)))
    o += pfad("M400 436C388 380 424 368 430 316C462 344 462 366 474 372C484 340 476 310 500 276C530 320 520 350 536 372C546 356 546 346 548 334C576 372 574 408 560 436Z", "#F58A2C") + pfad("M430 438C424 400 448 392 454 362C474 380 478 396 488 398C496 380 494 356 506 336C524 366 520 384 528 402C534 394 536 388 538 380C550 402 548 422 542 438Z", "#FBC43E") + pfad("M458 440C456 418 472 412 480 392C496 410 506 418 508 440Z", "#FFF2B8")
    o += rect(300, 462, 360, 14, "#5B4038", 4)
    # Sims mit Grün, Lichtern
    o += rect(180, 116, 600, 30, HOLZ, 5) + rect(180, 116, 600, 10, HOLZ_H, 5) + rect(200, 146, 560, 12, HOLZ_D)
    o += "".join(blatt(196+i*19, 118+7*sin(i*.62), 34, 6, (-150 if i % 2 else -34)+(i*47) % 40, "#4BAA74" if i % 3 else GRUEN, GRUEN_D) + blatt(196+i*19, 118+7*sin(i*.62), 30, 6, (150 if i % 2 else 34), GRUEN, GRUEN_D) for i in range(31)) + "".join(schein(x, y, 26, "#FFE9A0", .8) + kreis(x, y, 7, f) for x, y, f in [(230+i*62, 122+7*sin(i*2.1), (GELB, ROT_H, "#FFF2B8")[i % 3]) for i in range(9)])
    for x, h_ in ((236, 46), (690, 60), (724, 40)): o += rect(x-13, 104-h_, 26, h_, CREME, 4) + rect(x+3, 104-h_, 10, h_, SAND, 4) + schein(x, 90-h_, 40, "#FFE9A0", .8) + pfad(f"M{x} {78-h_}C{x+12} {92-h_} {x+8} {102-h_} {x} {102-h_}C{x-8} {102-h_} {x-12} {92-h_} {x} {78-h_}Z", GELB)
    # Strümpfe
    def strumpf(f, d, b, muster):
        fo = pfad("M-32 0H34V92C34 108 46 116 62 122C86 132 84 168 56 170C28 172 -6 162 -22 142C-32 128 -32 112 -32 92Z", "#000")
        return fo.replace("#000", f) + in_form(fo, muster + pfad("M14 0H40V96C44 118 70 116 90 130V180H30C30 130 10 110 14 0Z", "#1B2440", 'opacity=".16"') + kreis(70, 152, 26, b) + kreis(-24, 146, 26, b)) + rect(-40, -10, 82, 32, CREME, 12) + rect(12, -10, 30, 32, SAND, 12) + linie("M34 -8q12 -18 -2 -26", CREME, 5)
    ge = linie("M-8 -8V-44C-8 -66 24 -66 24 -46", CREME, 11) + linie("M-8 -30L-6 -20M-6 -52L2 -50M14 -61L16 -54", ROT, 9)
    o += g(ge + strumpf(ROT, ROT_D, CREME, "".join(rect(-40, y, 140, 12, CREME) for y in (40, 70, 100))), 272, 166, 1.06, 3)
    te = kreis(-16, -30, 9, HOLZ) + kreis(18, -30, 9, HOLZ_D) + kreis(1, -22, 22, HOLZ) + ell(1, -14, 9, 7, HOLZ_H) + kreis(-7, -26, 2.600, NACHT) + kreis(9, -26, 2.600, NACHT) + ell(1, -17, 3, 2.200, NACHT)
    o += g(te + strumpf(BLAU_D, NACHT, GELB, "".join(g(linie("M-7 0H7M0 -7V7M-5 -5L5 5M-5 5L5 -5", CREME, 2.500), x, y) for x, y in ((-12, 46), (16, 66), (-8, 90), (22, 112), (4, 134), (48, 142)))), 384, 168, 1.06, -2)
    pa = rect(-20, -40, 42, 44, GELB, 3) + rect(-4, -40, 10, 44, ROT) + pfad("M1 -40C-18 -62 -24 -42 1 -40C26 -62 32 -42 1 -40Z", ROT_D)
    o += g(pa + strumpf(GRUEN, GRUEN_D, ROT, "".join(kreis(x, y, 7, GELB) for x, y in ((-14, 44), (12, 58), (-12, 80), (16, 96), (-6, 116), (26, 134), (4, 146)))), 608, 168, 1.06, 2)
    # Teppich, Teller mit Mince Pies und Möhre
    o += ell(480, 524, 330, 40, "#B03A4A") + ell(480, 522, 290, 32, "#D9586A") + ell(480, 506, 128, 24, "#5B2A20", 0, 'opacity=".35"') + ell(476, 496, 128, 25, "#FFFFFF") + ell(476, 493, 100, 17, "#E6EDF2")
    def mp(x, y): 
        st = pfad("M0 -13L4 -4L14 -4L6 2L9 11L0 6L-9 11L-6 2L-14 -4L-4 -4Z", "#F6D9A0"); return pfad(f"M{x-34} {y-6}L{x-26} {y+18}Q{x} {y+26} {x+26} {y+18}L{x+34} {y-6}Z", "#D99B54") + pfad(f"M{x+6} {y}L{x+4} {y+22}Q{x+18} {y+22} {x+26} {y+18}L{x+34} {y-6}Z", "#B97B3C") + ell(x, y-6, 35, 12, "#EDBB74") + ell(x, y-7, 27, 8, "#7A2B2B") + g(st, x, y-7, 1.7).replace("scale(1.7 1.7)", "scale(1.7 .62)") + "".join(kreis(x+a, y-9+b, 1.500, "#FFF") for a, b in ((-20, -2), (14, 3), (-6, 5), (20, -4)))
    o += mp(420, 488) + mp(486, 484) + g(pfad("M0 -13C40 -16 78 -6 104 4C78 12 40 16 0 13C-8 6 -8 -6 0 -13Z", ORANGE) + pfad("M0 2C40 6 70 6 104 4C78 12 40 16 0 13C-6 8 -6 4 0 2Z", ORANGE_D) + linie("M24 -10v8M48 -7v7M36 12v-6", ORANGE_D, 3) + "".join(blatt(-2, 0, 40, 7, w) for w in (150, 180, 208)), 536, 494, .98, 8)
    return o + rect(0, 0, B, H, "#FFB24A", 0, 'opacity=".06"')

@bild("storytelling", (210, 0, 540, 540))
def storytelling():
    d, v = verlauf([(0, "#2F7F9B", 1), (1, "#BFE6E4", 1)]); o = d + rect(0, 0, B, H, v) + schein(480, 220, 330, "#FFF3C4", .8) + kreis(480, 200, 150, "#FFE9A8", 'opacity=".8"') + "".join(kreis(x, y, r, "#FFFFFF") for x, y, r in ((60, 60, 3), (130, 130, 4), (210, 50, 3), (274, 116, 2.5), (90, 230, 3), (700, 46, 3), (770, 110, 4), (850, 50, 3), (910, 150, 3), (880, 250, 2.5), (640, 96, 2.5)))
    # Tisch
    o += rect(0, 452, B, 90, HOLZ_D) + rect(0, 452, B, 9, HOLZ) + schatten(480, 506, 390, 22, BRAUN_D, .5)
    # Wald in drei Schichten, wächst aus der Buchmitte
    F = lambda f, d: dict(f=f, f2=d)
    for x, y, s in ((286, 372, .85), (350, 356, 1.05), (612, 356, 1.1), (680, 372, .85), (430, 346, .8), (538, 346, .85)): o += tanne(x, y, s, "#7FC3B4", "#5DA79B")
    for x, y, s in ((236, 404, 1.0), (318, 398, 1.35), (650, 398, 1.4), (728, 406, 1.05)): o += tanne(x, y, s, "#3FA38C", "#2B8073")
    # Bär, freundlich, mit rotem Schal
    ba = pfad("M-74 120C-92 30 -70 -16 -4 -16C64 -16 90 30 74 120Z", "#9A6238") + pfad("M20 -14C74 0 88 40 74 120H34C54 60 48 10 20 -14Z", "#7B4A29") + ell(-2, 76, 42, 48, "#C99463") + linie("M-62 18C-92 6 -104 -24 -100 -50", "#9A6238", 34) + kreis(-100, -56, 19, "#9A6238") + ell(-100, -58, 10, 9, "#6A3F22") + linie("M64 30C86 50 84 78 72 92", "#7B4A29", 32)
    ko = kreis(-44, -44, 20, "#9A6238") + kreis(-44, -44, 11, "#C99463") + kreis(44, -44, 20, "#7B4A29") + kreis(44, -44, 11, "#B07D4E") + pfad("M-60 0C-62 -66 62 -66 60 0C58 42 30 54 0 54C-30 54 -58 42 -60 0Z", "#A66B3E") + in_form(pfad("M-60 0C-62 -66 62 -66 60 0C58 42 30 54 0 54C-30 54 -58 42 -60 0Z", "#000"), pfad("M32 -70C54 -20 46 30 10 60H80V-70Z", "#8A5530")) + ell(0, 24, 30, 23, "#E3BC8A") + ell(0, 12, 12, 8, "#2A2230") + linie("M0 20V28M-12 28Q-6 37 0 28Q6 37 12 28", "#2A2230", 3.500) + kreis(-23, -6, 5.500, "#2A2230") + kreis(23, -6, 5.500, "#2A2230") + ell(-38, 14, 9, 6, "#E9806A", 0, 'opacity=".5"') + ell(38, 14, 9, 6, "#E9806A", 0, 'opacity=".5"')
    o += g(ba + g(ko, -2, -46, 1, -4) + pfad("M-50 -2C-20 18 24 18 48 -4L52 14C24 36 -24 36 -54 16Z", ROT) + pfad("M22 18L44 68L22 74L6 26Z", ROT_D), 484, 306, 1.08)
    # Buch
    for s in (1, -1): o += g(pfad("M0 424C-90 384 -240 380 -368 404V500C-240 478 -90 484 0 516Z", ROT_D if s < 0 else ROT) + pfad("M0 412C-90 374 -236 370 -352 392V484C-236 464 -90 470 0 502Z", "#F1E6D2" if s < 0 else "#FFFDF6") + "".join(linie(f"M-326 {416+q*19}C-240 {402+q*19} -140 {406+q*19} -44 {436+q*18}", "#E0D2B8", 5) for q in range(3)), 480, 0, s)
    # vorderste Schicht wächst über den Seiten: Farne, Pilze, Fuchsschwanz
    o += tanne(178, 432, 1.0, GRUEN, GRUEN_D) + tanne(792, 434, 1.05, GRUEN, GRUEN_D) + busch(384, 424, .7) + busch(596, 424, .72) + busch(262, 418, .55, "#5DBB87", GRUEN) + busch(708, 420, .55, "#5DBB87", GRUEN)
    pi_ = lambda x, y, s: g(rect(-9, -26, 18, 28, CREME, 7) + pfad("M-32 -22C-30 -58 30 -58 32 -22Z", ROT) + pfad("M8 -48C26 -44 32 -32 32 -22H12Z", ROT_D) + kreis(-12, -36, 5, CREME) + kreis(8, -42, 4, CREME) + kreis(16, -29, 4, CREME), x, y, s)
    o += pi_(330, 432, .8) + pi_(650, 434, .7)
    # Eule im Baum schaut zu
    ow = pfad("M-24 20C-32 -16 -28 -40 -22 -48L-10 -38H10L22 -48C28 -40 32 -16 24 20C10 30 -10 30 -24 20Z", "#B07D4E") + ell(0, 6, 15, 18, "#E3BC8A") + kreis(-10, -22, 11, CREME) + kreis(10, -22, 11, CREME) + kreis(-9, -22, 5, NACHT_D) + kreis(9, -22, 5, NACHT_D) + pfad("M-4 -14H4L0 -6Z", GELB)
    return o + g(ow, 792, 236, .95) + "".join(schein(x, y, 20, "#FFF3B0", .9) + kreis(x, y, 3.500, "#FFF9D8") for x, y in ((404, 200), (590, 170), (250, 260), (700, 300), (360, 120)))

@bild("lesen-schreiben", (170, 0, 610, 540))
def lesen_schreiben():
    o = rect(0, 0, B, H, F1) + pfad("M0 0H560L300 540H0Z", "#DDF3F8") + rect(0, 420, B, 120, HOLZ_H) + rect(0, 420, B, 9, "#FBE0B4") + linie("M0 470C240 460 560 484 960 466M0 512C300 520 660 500 960 514", "#DDAE74", 4)
    # Fenster
    o += rect(640, 40, 250, 220, CREME, 8) + rect(656, 56, 218, 188, "#A9DDEB") + huegel(0, "none", 0) .replace("none", "none") + in_form(rect(656, 56, 218, 188, "#000"), kreis(700, 104, 24, "#FFE08A") + ell(720, 260, 120, 60, "#8FCB9C") + ell(860, 256, 90, 50, "#6DB87F")) + rect(760, 56, 10, 188, CREME) + rect(656, 146, 218, 9, CREME) + rect(626, 254, 278, 14, SAND, 4)
    # Holzbuchstaben
    o += "".join(schatten(x, 458, r, 14, BRAUN_D, .35) for x, r in ((262, 108), (474, 112), (682, 82)))
    for q, x, f, d_ in (("c", 258, ROT, "#A93024"), ("a", 466, GELB, "#C07F10"), ("t", 676, TUERKIS, "#175255")):
        o += plastisch(q, x, 454, 372, f, d_, (20, 9), 8) + in_form(wort(q, x, 454, 372, "#000"), linie(f"M{x-140} 250C{x-60} 236 {x+60} 268 {x+140} 246M{x-140} 320C{x-40} 334 {x+60} 306 {x+140} 324M{x-140} 390C{x-40} 376 {x+60} 402 {x+140} 386M{x-140} 180C{x-40} 170 {x+40} 194 {x+140} 178", d_, 4, 'opacity=".35"') + ell(x-70, 260, 20, 50, "#FFFFFF", 30, 'opacity=".22"'))
    # Katze schläft auf dem a
    K, KD = "#8E9CAB", "#6E7C8C"
    kz = linie("M104 10C142 14 150 62 126 92", KD, 19) + kreis(126, 92, 9.500, "#F4F6F8") + pfad("M-96 24C-100 -34 -30 -62 30 -56C92 -50 122 -14 116 24Z", K) + in_form(pfad("M-96 24C-100 -34 -30 -62 30 -56C92 -50 122 -14 116 24Z", "#000"), pfad("M-110 30C-40 12 60 0 130 -20V60H-110Z", KD) + "".join(linie(f"M{x} -64Q{x+12} -40 {x+4} -22", "#5B6977", 8) for x in (0, 28, 56, 82)))
    kk = pfad("M-44 -18L-50 -62L-16 -44ZM44 -18L50 -62L16 -44Z", K) + pfad("M-38 -32L-42 -52L-24 -42ZM38 -32L42 -52L24 -42Z", "#F3B6AE") + ell(0, -4, 52, 40, K) + in_form(ell(0, -4, 52, 40, "#000"), pfad("M28 -50C44 -10 36 20 8 44H70V-50Z", KD) + "".join(linie(f"M{x} -48V-30", "#5B6977", 7) for x in (-13, 0, 13))) + ell(0, 14, 19, 13, "#F4F6F8") + pfad("M-6 7H6L0 14Z", "#E8837A") + linie("M-31 -4Q-21 6 -11 -4M11 -4Q21 6 31 -4M-8 18Q-4 23 0 18Q4 23 8 18", "#2A2230", 4) + linie("M-28 12L-58 8M-28 17L-58 20M28 12L58 8M28 17L58 20", "#F4F6F8", 2.500)
    o += g(kz + g(kk, -70, -8, 1, -8) + ell(-26, 26, 24, 11, "#F4F6F8"), 464, 246, .92)
    o += "".join(linie(f"M{x} {y}h{b}l{-b} {b*1.1:.0f}h{b}", NACHT, w) for x, y, b, w in ((338, 150, 18, 5), (300, 96, 26, 6.500)))
    # Heft mit Stift
    return o + g(stift(0, 0, 210, 0, ORANGE, ORANGE_D), 120, 506, 1, -5) + linie("M40 508c10 -14 20 -14 24 0s14 10 22 -2s18 4 30 2", NACHT, 4) + licht(470, -80, a=.28)
