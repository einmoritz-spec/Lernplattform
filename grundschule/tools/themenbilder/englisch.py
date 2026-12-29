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

# ---------- zweite Baustufe ----------
@bild("familie-freunde", (205, 0, 560, 540))
def familie():
    o = rect(0, 0, B, H, "#9FD3C8") + "".join(rect(x, 0, 26, 460, "#AADBD0") for x in range(8, 960, 62)) + rect(0, 452, B, 88, HOLZ) + rect(0, 452, B, 12, HOLZ_H) + rect(0, 464, B, 6, HOLZ_D)
    def ra(x, y, b, h, f, d_, hg, inn, w=0, rund=False):
        fo = (lambda q, c: ell(0, 0, b/2-q, h/2-q, c)) if rund else (lambda q, c: rect(-b/2+q, -h/2+q, b-2*q, h-2*q, c, max(2, 10-q)))
        return linie(f"M{x} {y-h/2-16}L{x-24} {y-h/2+6}M{x} {y-h/2-16}L{x+24} {y-h/2+6}", "#5B7F78", 3) + kreis(x, y-h/2-17, 5, METALL_D) + g(g(fo(0, F4), 8, 12, 1, 0, 'opacity=".25"') + fo(0, d_) + fo(3, f) + fo(16, "#FFFDF6") + in_form(fo(24, "#000"), rect(-b, -h, 2*b, 2*h, hg) + inn), x, y, 1, w)
    M = mensch
    # groß: zwei Mütter mit Kind; Oma und Enkel; Papa mit Zwillingen; Freunde; Großfamilie; Hund und Katze
    o += ra(480, 170, 300, 250, GELB, GELB_D, "#FBD9C4", M(-58, 112, .95, 1, "schwarz", "bob", (ROT, ROT_D), None, "lacht", .4, kind=False) + M(58, 112, .95, 3, "schwarz", "locken", (BLAU, BLAU_D), None, "lacht", -.4, kind=False) + M(0, 142, .8, 2, "schwarz", "zoepfe", (GELB, GELB_D), None, "lacht", 0), -1)
    o += ra(210, 128, 180, 190, ROT, ROT_D, "#CFE6F6", M(-26, 92, .74, 0, "grau", "dutt", (LILA, LILA_D), None, "lacht", .5, kind=False, brille=NACHT) + M(34, 106, .62, 0, "rot", "kurz", (GRUEN, GRUEN_D), None, "lacht", -.5), 2)
    o += ra(754, 134, 196, 184, TUERKIS, TUERKIS_D, "#FFE8B0", M(0, 84, .76, 4, "schwarz", "glatze", (ORANGE, ORANGE_D), None, "lacht", 0, kind=False) + M(-50, 104, .54, 4, "schwarz", "locken", (TUERKIS, TUERKIS_D), None, "lacht", .4) + M(52, 104, .54, 4, "schwarz", "zoepfe", ("#D8719F", "#A84A78"), None, "lacht", -.4), -2)
    o += ra(330, 380, 214, 132, "#8A62BE", LILA, "#D8F0C8", M(-52, 74, .56, 2, "schwarz", "kopftuch", (BLAU, BLAU_D), None, "lacht", .3, tuch=(GELB, GELB_D)) + M(0, 78, .56, 0, "blond", "kurz", (ROT, ROT_D), None, "lacht", 0) + M(52, 74, .56, 1, "braun", "lang", (GRUEN, GRUEN_D), None, "lacht", -.3, brille=ROT), -2)
    o += ra(610, 388, 156, 156, BLAU, BLAU_D, "#FBE3EE", g(hund(-6), -26, 84, .62) + g(katze(6), 36, 84, .56), 1.5, True)
    o += ra(96, 352, 160, 176, GRUEN, GRUEN_D, "#F9E0A8", M(-24, 84, .64, 1, "grau", "kurz", (NACHT, NACHT_D), None, "lacht", .3, kind=False) + M(26, 88, .62, 2, "schwarz", "lang", ("#D8719F", "#A84A78"), None, "lacht", -.3, kind=False), 1) + ra(862, 372, 170, 170, ORANGE, ORANGE_D, "#C9E9F2", M(-26, 80, .62, 2, "braun", "kurz", (TUERKIS, TUERKIS_D), None, "lacht", .4, kind=False, brille=NACHT) + M(34, 94, .54, 1, "schwarz", "kurz", (GELB, GELB_D), None, "lacht", -.4), -1.5)
    # leerer Haken und ein Bild, das noch auf der Kommode lehnt
    return o + licht(200, -90, a=.22)

@bild("gefuehle", (205, 0, 550, 540))
def gefuehle():
    o = rect(0, 0, B, H, F1) + kreis(480, 270, 400, "#DDF3F8") + kreis(480, 270, 270, "#EBF9FB")
    def teller(f, d_, h_, inn):
        k = kreis(0, 0, 112, "#000"); return kreis(8, 12, 112, F4, 'opacity=".22"') + k.replace("#000", d_) + "".join(linie(f"M{cos(a)*100:.0f} {sin(a)*100:.0f}L{cos(a)*110:.0f} {sin(a)*110:.0f}", h_, 4) for a in [i*2*pi/36 for i in range(36)]) + kreis(0, 0, 94, f) + in_form(kreis(0, 0, 94, "#000"), pfad("M40 -120C80 -40 60 50 -10 120H130V-120Z", d_, 'opacity=".55"') + ell(-44, -56, 30, 16, h_, -38, 'opacity=".7"')) + inn
    N = NACHT_D
    fr = kreis(-34, -18, 11, N) + kreis(34, -18, 11, N) + kreis(-38, -22, 4, "#FFF") + kreis(30, -22, 4, "#FFF") + pfad("M-46 14H46C42 66 -42 66 -46 14Z", "#7A2A2E") + pfad("M-38 14H38V26H-38Z", "#FFF") + pfad("M-24 48C-10 36 14 36 26 46C12 58 -12 58 -24 48Z", ROT_H) + ell(-62, 14, 13, 9, ROT, 0, 'opacity=".45"') + ell(62, 14, 13, 9, ROT, 0, 'opacity=".45"')
    tr = kreis(-32, -12, 10, N) + kreis(32, -12, 10, N) + kreis(-35, -16, 3.5, "#FFF") + kreis(29, -16, 3.5, "#FFF") + linie("M-52 -34Q-34 -52 -18 -46M52 -34Q34 -52 18 -46", N, 7) + linie("M-32 46Q0 16 32 46", N, 8) + pfad("M40 6C52 24 52 36 41 37C30 36 30 24 40 6Z", "#FFFFFF") + pfad("M-34 28C-26 42 -26 50 -34 51C-42 50 -42 42 -34 28Z", "#FFFFFF")
    wu = linie("M-58 -46L-16 -26M58 -46L16 -26", N, 10) + kreis(-32, -8, 10, N) + kreis(32, -8, 10, N) + pfad("M-40 24H40V54H-40Z", "#FFFFFF") + linie("M-40 24H40V54H-40ZM-40 39H40M-20 24V54M0 24V54M20 24V54", N, 5) + ell(-60, 20, 14, 10, "#8E1F1A", 0, 'opacity=".4"') + ell(60, 20, 14, 10, "#8E1F1A", 0, 'opacity=".4"')
    mu = linie("M-52 -12Q-34 2 -16 -12M16 -12Q34 2 52 -12", N, 8) + linie("M-52 -38Q-34 -44 -20 -36M52 -38Q34 -44 20 -36", N, 5) + ell(0, 36, 17, 21, "#4A2A4E") + ell(0, 48, 11, 7, ROT_H)
    st = lambda x, y, w: g(rect(-13, 60, 26, 420, HOLZ_H, 12) + rect(2, 60, 11, 420, HOLZ, 8), x, y, 1, w)
    o += st(364, 138, 3) + st(600, 130, -4)
    o += g(teller(GELB, GELB_D, "#FFE9A8", fr) + "".join(blatt(cos(a)*92, sin(a)*92, 40, 12, a*57.3, ORANGE, ORANGE_D) for a in (-2.2, -1.9, -1.57, -1.24, -.94)), 364, 142, 1, -5) + g(teller(ROT, ROT_D, ROT_H, wu) + pfad("M-60 -88L-74 -138L-30 -106ZM60 -88L74 -138L30 -106Z", ROT_D), 600, 146, 1, 6)
    o += st(356, 372, 4) + st(604, 376, -3)
    o += g(teller(BLAU, BLAU_D, BLAU_H, tr), 352, 384, 1, -4) + g(teller("#8A62BE", LILA, LILA_H, mu) + g(pfad("M-90 -52C-70 -120 40 -150 96 -96L132 -40L92 -62C40 -92 -40 -90 -90 -52Z", NACHT) + "".join(kreis(x, y, 6, GELB) for x, y in ((-40, -88), (10, -104), (62, -92))) + kreis(134, -36, 13, CREME), 0, 0), 608, 386, .98, 5)
    # Wolle, Schere und Buntstifte am Rand
    o += g(stift(0, 0, 200, 0, GRUEN, GRUEN_D), 40, 420, 1, 24) + g(stift(0, 0, 200, 0, ORANGE, ORANGE_D), 60, 500, 1, 8) + "".join(rect(x, y, 26, 26, f, 4, f'transform="rotate({w} {x} {y})"') for x, y, f, w in ((90, 110, ROT, 20), (150, 220, GELB, -14), (60, 260, BLAU, 40), (850, 120, "#8A62BE", 12), (800, 260, GRUEN, -30), (900, 330, ORANGE, 24), (840, 440, ROT, 8)))
    return o + licht(220, -90, a=.2)

@bild("kleidung", (205, 0, 560, 540))
def kleidung():
    d, v = verlauf([(0, "#7CC8E6", 1), (1, "#E4F6F6", 1)]); o = d + rect(0, 0, B, H, v) + sonne(120, 90, 46) + wolke(330, 62, .9) + wolke(790, 74, 1.1) + huegel(420, "#A9D98A", 34, .4) + huegel(470, "#7DBB66", 20, 2.4) + laubbaum(76, 470, 1.1) + laubbaum(906, 478, 1.2)
    Y = lambda x: 116+46*sin(pi*x/960); o += linie("M-10 116Q480 208 970 116", "#5B7F78", 5)
    kl = lambda x, y: g(rect(-6, -14, 12, 40, HOLZ_H, 4) + rect(1, -14, 5, 40, HOLZ, 3) + rect(-7, 0, 14, 4, METALL_D), x, y)
    S = lambda f, inh, x, w, an: g(g(f, 8, 10, 1, 0, 'opacity=".0"') + inh, x, Y(x), 1, w) + "".join(kl(x+a, Y(x+a)) for a in an)
    # Ringelsocken
    def socke(f, d_): so = pfad("M-20 6H22V86C22 100 40 104 58 112C70 122 58 138 40 134C18 132 -16 124 -20 100Z", "#000"); return so.replace("#000", f) + in_form(so, "".join(rect(-30, y, 100, 13, CREME) for y in (22, 48, 74)) + rect(8, 0, 60, 90, "#1B2440", 0, 'opacity=".12"') + ell(-14, 118, 22, 22, d_) + ell(58, 126, 20, 22, d_))
    o += S("", socke(ROT, ROT_D), 170, 10, (0,)) + S("", socke(ROT, ROT_D), 238, 6, (0,))
    # T-Shirt mit Rakete
    ts = pfad("M-54 4C-30 16 30 16 54 4L112 40L88 92L62 78C58 120 68 160 72 196C30 214 -30 210 -72 200C-62 160 -60 120 -62 78L-88 92L-112 40Z", "#000")
    o += S("", ts.replace("#000", GELB) + in_form(ts, pfad("M20 0C50 70 10 130 34 220H130V0Z", GELB_D) + linie("M-34 180C-30 150 -36 130 -30 110", GELB_D, 5)) + pfad("M-34 10C-20 34 20 34 34 10C16 18 -16 18 -34 10Z", ORANGE_D) + g(pfad("M0 -46C22 -24 20 14 14 34H-14C-20 14 -22 -24 0 -46Z", CREME) + kreis(0, -6, 9, BLAU) + pfad("M-15 12L-30 36L-13 30ZM15 12L30 36L13 30Z", ROT) + pfad("M-9 36L0 62L9 36Z", ORANGE), 0, 100, 1, 12), 374, 5, (-46, 46))
    # Hose
    ho = pfad("M-54 4H56C66 70 78 150 88 224L38 234L8 92L-14 236L-66 230C-68 150 -62 70 -54 4Z", "#000")
    o += S("", ho.replace("#000", BLAU) + in_form(ho, pfad("M8 92C30 100 44 60 50 0H100V240H40Z", BLAU_D) + rect(-60, 4, 130, 18, BLAU_D) + "".join(rect(x, 0, 8, 26, BLAU) for x in (-36, 0, 34)) + rect(-70, 214, 90, 9, BLAU_H) + linie("M36 220L90 208", BLAU_H, 9)) + kreis(2, 13, 5, GELB) + pfad("M-44 34C-40 54 -24 58 -14 56V34ZM50 34C48 52 34 58 22 56V34Z", BLAU_D) + rect(-46, 126, 32, 34, ROT, 4) + linie("M-42 130h24v26h-24Z", CREME, 2.5, 'stroke-dasharray="4 5"'), 566, 7, (-44, 46))
    # Kleid
    kd = pfad("M-36 4L-24 6C-14 30 14 30 24 6L38 4L44 66L40 92C70 140 92 176 104 210C40 238 -40 230 -92 216C-84 176 -62 134 -42 92L-46 66Z", "#000")
    o += S("", kd.replace("#000", "#D8719F") + in_form(kd, pfad("M16 0C30 70 20 140 50 240H130V0Z", "#B04C7C") + "".join(kreis(-74+i*30+(r % 2)*15, 118+r*28, 6, CREME) for r in range(4) for i in range(7)) + rect(-60, 80, 120, 16, NACHT)) + kreis(36, 88, 8, GELB), 742, 9, (-29, 31))
    # Mütze fliegt davon, der Vogel sieht zu
    mu = pfad("M-46 16C-52 -46 52 -46 46 16Z", GRUEN) + pfad("M12 -30C44 -26 48 -6 46 16H20C24 -4 20 -18 12 -30Z", GRUEN_D) + rect(-52, 10, 104, 22, CREME, 11) + kreis(0, -36, 13, CREME)
    o += g(mu, 470, 452 if 0 else 420, .95, -20) + linie("M300 448q40 -22 78 -6t60 -4M330 482q30 -14 60 -4", "#FFFFFF", 6, 'opacity=".85"')
    vo = pfad("M-34 -14C-34 -44 4 -50 16 -26C26 -14 42 -10 54 -12C42 4 16 6 0 4C-20 2 -34 -2 -34 -14Z", ROT) + pfad("M-30 -10C-24 4 4 6 18 2C6 -10 -12 -16 -30 -10Z", CREME) + pfad("M-32 -26L-50 -26L-32 -16Z", GELB) + kreis(-20, -24, 3.4, NACHT_D)
    return o + g(vo, 654, Y(654)-6, .95)

@bild("zuhause", (205, 0, 550, 540))
def zuhause():
    d, v = verlauf([(0, "#24407A", 1), (1, "#7FA6CF", 1)]); o = d + rect(0, 0, B, H, v) + sterne(24, 200, 9) + kreis(120, 90, 36, "#FFE9B0") + huegel(470, "#3F7A6C", 14, 1) + laubbaum(92, 496, 1.25, "#3F8F74", "#2A6B5A", "#5DB08E") + laubbaum(880, 496, 1.15, "#3F8F74", "#2A6B5A", "#5DB08E")
    o += schein(480, 330, 420, "#FFE3A3", .4)
    # Hülle
    o += pfad("M170 212L480 26L790 212Z", ROT) + pfad("M480 26L790 212H700L470 60Z", ROT_D) + rect(620, 44, 44, 90, "#B5654A") + rect(614, 38, 56, 14, "#8E4632", 3) + rect(196, 206, 568, 308, "#E9C9A0") + rect(196, 206, 568, 10, BRAUN_D)
    R = lambda x, y, b, h, f, inn: rect(x, y, b, h, f) + in_form(rect(x, y, b, h, "#000"), schein(x+b/2, y+18, b*.7, "#FFF6D0", .75) + inn)
    la = lambda x, y: linie(f"M{x} {y}v22", "#5D6975", 3) + pfad(f"M{x-17} {y+36}L{x-9} {y+20}H{x+9}L{x+17} {y+36}Z", ORANGE) + ell(x, y+37, 12, 4, "#FFF6D8")
    # Dachzimmer
    da = pfad("M262 200L480 70L698 200Z", "#000"); o += da.replace("#000", "#F6D9E4") + in_form(da, schein(480, 130, 130, "#FFF6D0", .8) + "".join(kreis(x, y, 3, "#E9A9C0") for y in range(90, 200, 18) for x in range(290+(y//18 % 2)*10, 690, 20)) + rect(330, 172, 118, 30, HOLZ, 4) + rect(334, 158, 110, 22, BLAU, 8) + ell(352, 156, 16, 9, "#FFFDF6") + rect(548, 156, 60, 44, TUERKIS) + rect(548, 176, 60, 3, TUERKIS_D) + kreis(578, 168, 3, GELB)) + g(kreis(0, 0, 9, "#B9835A") + kreis(-7, -8, 4, "#B9835A") + kreis(7, -8, 4, "#B9835A") + ell(0, 15, 9, 10, "#B9835A") + kreis(-3, -1, 1.5, NACHT_D) + kreis(3, -1, 1.5, NACHT_D), 578, 134) + rect(448, 108, 62, 56, "#FFFDF6", 28) + rect(454, 114, 50, 50, "#3B5FA0", 25) + rect(477, 110, 4, 54, "#FFFDF6") + rect(452, 136, 54, 4, "#FFFDF6")
    # oben: Bad, Schlafzimmer
    o += R(206, 216, 196, 136, "#BFE6E8", "".join(rect(206+i*22, 296, 20, 18, "#A5D6DA") + rect(206+i*22, 316, 20, 18, "#A5D6DA") for i in range(10)) + la(300, 216) + pfad("M222 300H330C330 344 312 344 300 344H250C236 344 222 338 222 300Z", "#FFFFFF") + pfad("M290 300H330C330 344 312 344 300 344H280Z", "#D9E6EA") + rect(214, 294, 124, 10, "#FFFFFF", 5) + "".join(kreis(x, y, r, "#FFFFFF", 'opacity=".9"') for x, y, r in ((244, 290, 11), (262, 284, 13), (282, 289, 10))) + g(ell(0, 0, 13, 9, GELB) + kreis(8, -10, 7, GELB) + pfad("M14 -11l8 2l-8 3Z", ORANGE), 306, 288) + linie("M352 344V256Q352 244 364 244", METALL_D, 5) + rect(368, 270, 26, 40, "#FFFFFF", 4) + rect(370, 272, 22, 36, "#8FBFD6", 3))
    o += R(558, 216, 196, 136, "#CBB9E6", la(660, 216) + rect(584, 306, 146, 34, HOLZ_D, 4) + rect(578, 266, 16, 86, HOLZ_D, 4) + rect(592, 290, 138, 34, GELB, 9) + rect(670, 290, 60, 34, GELB_D, 9) + ell(612, 288, 20, 11, "#FFFDF6") + rect(696, 236, 40, 44, "#FFFDF6") + rect(700, 240, 32, 36, "#3B5FA0") + pfad("M700 276L712 256L724 276Z", GRUEN))
    # Treppenhaus in der Mitte
    o += R(410, 216, 140, 288, "#FBE6C2", la(480, 216) + "".join(rect(412+i*17, 486-i*17, 140, 18, HOLZ if i % 2 else "#CB9258") + rect(412+i*17, 486-i*17, 140, 4, HOLZ_H) for i in range(8)) + linie("M418 432L548 302", BRAUN, 6) + "".join(linie(f"M{426+i*24} {484-i*24}V{426-i*24}", BRAUN, 3.5) for i in range(6)) + rect(420, 262, 34, 44, ROT_H, 2) + rect(425, 267, 24, 34, CREME) + kreis(437, 284, 8, TUERKIS)) + g(katze(5), 492, 412, .44)
    # unten: Küche, Wohnzimmer
    o += R(206, 362, 196, 142, "#CDE8B8", la(300, 362) + rect(214, 440, 180, 66, "#FFFDF6") + rect(214, 434, 180, 9, HOLZ_D) + "".join(rect(220+i*44, 450, 38, 50, "#5FB0A8", 3) + kreis(250+i*44, 470, 2.5, CREME) for i in range(3)) + rect(352, 448, 38, 52, NACHT, 4) + rect(357, 460, 28, 24, "#F7B84A", 3) + rect(354, 414, 34, 20, ROT, 5) + rect(346, 420, 10, 5, NACHT, 2) + ell(371, 414, 17, 4, ROT_H) + "".join(kreis(371+a, 400-i*12, 5+i, "#FFFFFF", 'opacity=".6"') for i, a in enumerate((0, 5, -3))) + rect(220, 384, 60, 8, HOLZ_D) + "".join(rect(224+i*18, 368, 13, 16, f, 3) for i, f in enumerate((ROT, GELB, BLAU))) + rect(228, 418, 34, 18, GELB, 4) + "".join(kreis(x, 416, 6, f) for x, f in ((236, ROT), (246, GRUEN), (255, ORANGE))))
    o += R(558, 362, 196, 142, "#F7C9A0", la(660, 362) + rect(570, 446, 122, 40, TUERKIS, 10) + rect(576, 424, 110, 34, "#3FA3A0", 10) + rect(560, 440, 22, 48, TUERKIS_D, 9) + rect(680, 440, 22, 48, TUERKIS_D, 9) + rect(596, 446, 26, 22, GELB, 5, 'transform="rotate(-10 609 457)"') + rect(716, 416, 34, 88, HOLZ_D, 3) + "".join(rect(720+i*7, 424+r*28, 5, 20, f) for r in range(3) for i, f in enumerate((ROT, BLAU, GELB, GRUEN))) + rect(590, 378, 46, 32, "#FFFDF6") + rect(594, 382, 38, 24, "#8FCDEB") + ell(630, 498, 70, 7, ROT))
    o += "".join(rect(*q, "#A97A4E") for q in ((196, 352, 568, 10), (402, 216, 8, 298), (550, 216, 8, 298), (196, 504, 568, 12), (196, 206, 10, 308), (754, 206, 10, 308)))
    return o + rect(160, 200, 640, 14, "#8E2E22", 6) + rect(0, 512, B, 30, "#2F6156")

@bild("hobbys-medien", (205, 0, 560, 540))
def hobbys():
    o = rect(0, 0, B, H, "#F6B66E") + "".join(rect(x+(r % 2)*50, r*46, 96, 42, f, 3) for r in range(6) for x, f in ((q*100-50, ("#F0A75A", "#EDA052", "#F3AE63")[(q+r) % 3]) for q in range(11)))
    # zwei breite Stufen
    o += rect(0, 262, B, 24, "#E9E3D8") + rect(0, 286, B, 114, "#C3B9AA") + rect(0, 286, B, 8, "#1B2440", 0, 'opacity=".18"') + rect(0, 400, B, 28, "#F4EFE6") + rect(0, 428, B, 114, "#CFC6B8") + rect(0, 428, B, 8, "#1B2440", 0, 'opacity=".18"') + "".join(linie(f"M{x} {y}v{h_}", "#B0A595", 4) for x, y, h_ in ((180, 294, 106), (520, 294, 106), (850, 294, 106), (330, 436, 104), (690, 436, 104)))
    # Gitarre lehnt an der Wand
    gi = pfad("M0 -96C-34 -96 -52 -78 -50 -52C-49 -34 -40 -26 -42 -10C-46 6 -78 18 -78 62C-78 108 -44 124 0 124C44 124 78 108 78 62C78 18 46 6 42 -10C40 -26 49 -34 50 -52C52 -78 34 -96 0 -96Z", "#000")
    gt = rect(-12, -268, 24, 190, BRAUN_D) + pfad("M-15 -268L-20 -326H20L15 -268Z", BRAUN) + "".join(rect(s*22-(12 if s < 0 else 0), y, 12, 8, METALL, 3) for s in (-1, 1) for y in (-316, -300, -284)) + gi.replace("#000", ORANGE_D).replace(ORANGE_D, "#D9862E") + in_form(gi, pfad("M20 -110C60 -60 10 0 50 60C60 100 30 120 0 130H100V-110Z", "#B5661B") + linie("M-62 40C-56 24 -46 16 -36 8", "#F3B266", 8)) + kreis(0, -6, 27, "#5F3522") + f'<circle cx="0" cy="-6" r="32" fill="none" stroke="{CREME}" stroke-width="4"/>' + rect(-30, 66, 60, 13, BRAUN_D, 4) + "".join(linie(f"M{-8+i*3.2:.1f} -300V72", "#F4E9D2", 1.4) for i in range(6)) + "".join(rect(-12, y, 24, 2.5, "#C3A27A") for y in range(-250, -96, 20))
    o += g(rect(-14, -330, 28, 260, F4, 6) + gi.replace("#000", F4), 376, 282, .98, 13, 'opacity=".22"') + g(gt, 356, 276, .98, 9) + schatten(350, 400, 92, 9, F4, .3)
    # Fußball
    X, Y = 560, 326; ku = kreis(X, Y, 74, "#000"); fk = lambda x, y, r, w=0: pfad("M"+"L".join(f"{x+cos(w+i*2*pi/5)*r:.0f} {y+sin(w+i*2*pi/5)*r:.0f}" for i in range(5))+"Z", NACHT)
    o += schatten(570, 402, 80, 9, F4, .35) + ku.replace("#000", "#FFFFFF") + in_form(ku, pfad(f"M{X+30} {Y-90}C{X+70} {Y-10} {X+30} {Y+60} {X-30} {Y+90}H{X+90}V{Y-90}Z", "#D5DDE3") + fk(X-6, Y-4, 25, -pi/2) + "".join(fk(X-6+cos(a)*70, Y-4+sin(a)*70, 25, a+pi) + linie(f"M{X-6+cos(a)*25:.0f} {Y-4+sin(a)*25:.0f}L{X-6+cos(a)*46:.0f} {Y-4+sin(a)*46:.0f}", NACHT, 4) for a in [-pi/2+i*2*pi/5 for i in range(5)]))
    # Skateboard lehnt schräg über die Stufen
    sk = pfad("M-190 -30C-170 -6 -150 0 -130 0H130C150 0 170 -6 190 -30L200 -22C182 8 160 16 132 16H-132C-160 16 -182 8 -200 -22Z", TUERKIS) + pfad("M-200 -22C-182 8 -160 16 -132 16H132C160 16 182 8 200 -22L194 -26C176 2 156 8 132 8H-132C-156 8 -176 2 -194 -26Z", ROT) + "".join(rect(x-22, 16, 44, 9, METALL_D, 3) + kreis(x-1, 38, 20, "#FFFDF6") + kreis(x-1, 38, 20, GELB) + kreis(x-1, 38, 8, "#FFFDF6") for x in (-104, 104))
    o += schatten(500, 530, 210, 10, "#6B5F50", .4) + g(sk, 498, 470, 1)
    # Kopfhörer auf der Stufe
    o += schatten(752, 402, 70, 8, F4, .35) + linie("M694 350C690 236 812 236 808 350", NACHT, 17) + linie("M700 320C704 256 760 246 780 266", "#5C74B8", 5) + "".join(rect(x-17, 326, 34, 72, f, 15) + rect(x+(12 if x < 750 else -20), 332, 9, 60, NACHT_D, 4) for x, f in ((692, ROT), (810, ROT_D)))
    # Comic und Taube
    ta = pfad("M-40 -10C-40 -44 -6 -54 12 -36C24 -28 40 -20 58 -20C46 0 14 6 -8 4C-28 4 -40 2 -40 -10Z", "#8E9CAB") + pfad("M-6 -22C14 -34 34 -24 48 -18C34 -2 8 0 -6 -22Z", "#6E7C8C") + kreis(-30, -44, 17, "#6E7C8C") + pfad("M-44 -30C-36 -20 -20 -22 -14 -36L-16 -30C-20 -12 -36 -10 -42 -18Z", "#5FB0A0") + pfad("M-46 -46L-62 -40L-45 -38Z", ORANGE) + kreis(-34, -47, 3.4, NACHT_D) + linie("M-6 4V18M8 4V18", ROT_D, 4)
    return o + g(ta, 880, 244, 1.05) + g(pfad("M-70 -8L0 4L70 -8V40L0 52L-70 40Z", CREME) + pfad("M0 4L70 -8V40L0 52Z", SAND) + "".join(rect(x, y, 24, 14, f) for x, y, f in ((-58, 4, ROT), (-30, 8, GELB), (-58, 22, BLAU), (-30, 26, GRUEN), (10, 10, ORANGE), (40, 4, TUERKIS))), 132, 354) + licht(120, -90, a=.22)

@bild("zahlen-farben", (190, 0, 560, 540))
def zahlen_farben():
    o = rect(0, 0, B, H, "#7E8798") + koerner(["#8A93A4", "#727B8C", "#959EAE"], 150, 0, 960, 0, 540, 2, (2, 5)) + g(rect(-60, -40, 1200, 40, "#8FCB9C"), 0, 20)
    fa = ((ROT, ROT_D), (GELB, GELB_D), (BLAU, BLAU_D), (GRUEN, GRUEN_D), (ORANGE, ORANGE_D), ("#8A62BE", LILA), (TUERKIS, TUERKIS_D), ("#D8719F", "#B04C7C"))
    z = random.Random(3); s = 134
    def feld(x, y, i):
        f, d_ = fa[i]; q = rect(-s/2+4, -s/2+4, s-8, s-8, f, 7, 'opacity=".93"')
        q += in_form(rect(-s/2+4, -s/2+4, s-8, s-8, "#000", 7), "".join(linie(f"M{-100+k*15} {-90}L{-150+k*15} 90", "#FFFFFF", 3, f'opacity="{z.choice((.1, .16, .22))}"') for k in range(19)))
        return g(q + rect(-s/2+4, -s/2+4, s-8, s-8, "none", 7, 'stroke="#FFFDF6" stroke-width="8" stroke-linejoin="round" stroke-dasharray="64 3 90 2"') + wort(str(i+1), 0, 40, 114, "#FFFDF6"), x, y)
    fel = [(174, 0), (312, 0), (450, -70), (450, 70), (588, 0), (726, -70), (726, 70), (864, 0)]
    pl = "".join(feld(x, y, i) for i, (x, y) in enumerate(fel))
    o += g(pl, 20, 300, 1, -3)
    # Schuhe stehen am Start, Steinchen liegt auf der 7
    def schuh(sp): return g(ell(6, 10, 30, 56, "#1B2440", 0, 'opacity=".35"') + pfad("M0 -58C24 -58 30 -30 26 -6C24 12 28 26 24 44C20 60 -20 60 -24 44C-26 26 -22 12 -26 -6C-30 -30 -24 -58 0 -58Z", CREME) + pfad("M0 -50C18 -50 23 -28 20 -6C18 12 22 26 18 40C14 52 -14 52 -18 40C-21 26 -17 12 -20 -6C-23 -28 -18 -50 0 -50Z", TUERKIS) + pfad("M2 -50C18 -50 23 -28 20 -6C18 12 22 26 18 40C14 50 6 51 2 51Z", TUERKIS_D) + linie("M-11 -22H11M-12 -10H12M-11 2H11", CREME, 5) + ell(0, 30, 13, 15, NACHT) + kreis(0, 30, 10, "#EDB98F"), 0, 0, sp)
    o += "".join(linie(d_, "#FFFDF6", 6, 'opacity=".9"') for d_ in ("M28 214q-10 -16 -4 -34M62 206v-32M96 212q12 -14 8 -32"))
    o += g(schuh(1), 60, 274, .88, 82) + g(schuh(-1), 58, 342, .88, 94)
    st = pfad("M-26 8C-32 -14 -8 -24 10 -20C30 -16 34 6 20 16C4 26 -20 24 -26 8Z", "#C9BDAE") + pfad("M10 -20C30 -16 34 6 20 16C12 20 2 22 -6 20C12 8 16 -6 10 -20Z", "#A3968A"); o += g(g(st, 4, 8, 1, 0, 'opacity=".0"') + ell(4, 14, 30, 12, "#1B2440", 0, 'opacity=".3"') + st, 788, 402, .8)
    # Kreidestücke
    return o + "".join(g(rect(4, 6, 74, 22, "#1B2440", 9, 'opacity=".3"') + rect(0, 0, 74, 22, f, 9) + rect(0, 13, 74, 9, d_, 5), x, y, 1, w) for x, y, w, (f, d_) in ((330, 500, -10, fa[0]), (452, 490, 14, fa[1]), (560, 508, -4, fa[6]), (120, 480, 20, fa[7]))) + licht(200, -90, a=.15)

@bild("uhr-tagesablauf", (205, 0, 550, 540))
def uhr():
    l, r = pfad("M0 0H520L440 440H0Z", "#000"), pfad("M520 0H960V440H440Z", "#000")
    d, v = verlauf([(0, "#FBC36B", 1), (1, "#FFF0C4", 1)]); d2, v2 = verlauf([(0, "#1D2C62", 1), (1, "#5468AE", 1)])
    o = d + in_form(l, rect(0, 0, 540, 450, v) + sonne(150, 170, 66) + "".join(linie(f"M{150+cos(a)*92:.0f} {170+sin(a)*92:.0f}L{150+cos(a)*122:.0f} {170+sin(a)*122:.0f}", GELB, 9) for a in [i*pi/6 for i in range(12)]) + pfad("M0 440V360C120 310 260 350 460 330V440Z", "#A9D07C"))
    o += d2 + in_form(r, rect(430, 0, 540, 450, v2) + "".join(kreis(x, y, q, "#FFE9C4") for x, y, q in ((640, 60, 4), (720, 130, 3), (900, 70, 4), (760, 50, 3), (930, 200, 3), (700, 240, 3), (880, 290, 4), (560, 40, 3))) + schein(826, 170, 150, "#FFF0C4", .6) + pfad("M850 108C796 114 778 190 836 222C788 236 744 196 752 150C760 108 806 88 850 108Z", "#FFE9B0") + pfad("M430 440V330C600 350 760 310 970 356V440Z", "#2F4A86"))
    o += rect(0, 430, B, 110, HOLZ) + rect(0, 430, B, 13, HOLZ_H) + linie("M0 490C300 478 640 506 960 488", "#B07338", 4)
    X, Y = 480, 270; o += schatten(496, 474, 160, 15, BRAUN_D, .4)
    # Wecker
    o += linie(f"M{X-88} {Y+140}L{X-122} {Y+196}M{X+88} {Y+140}L{X+122} {Y+196}", NACHT, 20) + linie(f"M{X} {Y-160}V{Y-200}", "#5D6975", 9) + rect(X-14, Y-222, 28, 26, METALL_D, 7) + linie(f"M{X-92} {Y-162}Q{X} {Y-262} {X+92} {Y-162}", "#8D99A4", 8)
    for s in (-1, 1): o += g(pfad("M-62 24C-62 -46 62 -46 62 24Z", GELB if s < 0 else GELB_D) + pfad("M10 -28C54 -22 62 0 62 24H30C36 0 26 -16 10 -28Z", GELB_D) + rect(-66, 18, 132, 12, GELB_D, 6) + linie("M-40 6Q-34 -14 -16 -20", "#FFE9A8", 6), X+s*104, Y-166, 1, s*34) + linie(f"M{X+s*176} {Y-196}q{s*20} -10 {s*28} -32M{X+s*192} {Y-166}q{s*30} -8 {s*46} -30", CREME if s > 0 else ORANGE_D, 7)
    z = kreis(X, Y, 172, "#000"); o += z.replace("#000", ROT) + in_form(z, pfad(f"M{X+60} {Y-190}C{X+140} {Y-40} {X+70} {Y+110} {X-40} {Y+190}H{X+200}V{Y-190}Z", ROT_D)) + kreis(X, Y, 142, "#D9CFC0") + kreis(X-2, Y-2, 138, "#FFFDF6")
    for i in range(1, 13): a = -pi/2+i*pi/6; o += wort(str(i), X+cos(a)*108, Y+sin(a)*108+13, 38, NACHT)
    o += "".join(kreis(X+cos(i*pi/30)*131, Y+sin(i*pi/30)*131, 2 if i % 5 else 4, "#8D99A4") for i in range(60))
    # sieben Uhr
    zg = lambda w, le, br, f: g(rect(-br/2, -le, br, le+18, f, br/2), X, Y, 1, w)
    return o + g(zg(210, 66, 15, F4) + zg(0, 96, 11, F4), 4, 6, 1, 0, 'opacity=".2"') + zg(210, 66, 15, NACHT) + zg(0, 96, 11, NACHT) + kreis(X, Y, 12, ROT) + g(rect(-22, -46, 44, 56, F3, 8) + rect(8, -46, 14, 56, F4, 7) + pfad("M22 -36C48 -40 48 -2 22 -6V-14C36 -12 36 -28 22 -26Z", F3) + "".join(linie(f"M{a} -58q-8 -12 0 -22t0 -20", "#FFFFFF", 5, 'opacity=".8"') for a in (-10, 8)), 212, 484, 1.15) + g(rect(-62, -20, 124, 22, "#8A62BE", 4) + rect(-58, -15, 116, 12, CREME) + rect(-54, -40, 110, 20, TUERKIS, 4) + rect(-50, -36, 104, 11, CREME), 790, 486, 1.1)

@bild("einkaufen", (205, 0, 550, 540))
def einkaufen():
    d, v = verlauf([(0, "#A9DDEB", 1), (1, "#EAF7F5", 1)]); o = d + rect(0, 0, B, H, v) + "".join(rect(x, y, b_, 320, f) + "".join(rect(x+16+c*38, y+26+r*56, 22, 32, "#FFFFFF", 3, 'opacity=".55"') for c in range(int((b_-16)//38)) for r in range(3)) for x, y, b_, f in ((-20, 90, 150, "#EBC3A8"), (820, 70, 160, "#D8C6E4")))
    # Bude: Rückwand, Händlerin, Kisten
    o += rect(120, 100, 720, 330, "#B9DCCB") + "".join(rect(x, 100, 5, 330, "#A6CDBB") for x in range(160, 840, 60)) + rect(120, 60, 18, 480, HOLZ_D) + rect(822, 60, 18, 480, HOLZ_D)
    o += mensch(480, 372, 1.16, 2, "schwarz", "bob", (GRUEN, GRUEN_D), ((-90, -46, -66, 20), (104, -44, 124, -84)), "lacht", 0, kind=False) + pfad("M446 290H514L520 440H440Z", CREME) + pfad("M494 290H514L520 440H500Z", SAND)
    def frucht(n, x, y):
        if n == "a": return kreis(x, y, 21, ROT) + in_form(kreis(x, y, 21, "#000"), ell(x+13, y+9, 21, 21, ROT_D)) + kreis(x-7, y-8, 4, "#FFD0C4") + linie(f"M{x} {y-17}l3 -9", BRAUN_D, 4)
        if n == "o": return kreis(x, y, 20, ORANGE) + in_form(kreis(x, y, 20, "#000"), ell(x+13, y+9, 20, 20, ORANGE_D)) + kreis(x-7, y-8, 4, "#FFD9AE") + kreis(x, y-15, 3, GRUEN_D)
        if n == "b": return pfad(f"M{x-28} {y-14}C{x-18} {y+14} {x+16} {y+18} {x+30} {y-8}L{x+24} {y-14}C{x+10} {y+2} {x-10} {y-2} {x-20} {y-18}Z", "#FBD25C") + pfad(f"M{x-26} {y-6}C{x-14} {y+16} {x+16} {y+18} {x+30} {y-8}C{x+14} {y+8} {x-8} {y+8} {x-26} {y-6}Z", GELB_D)
        return ell(x, y+2, 19, 23, "#9CC84A") + ell(x, y-15, 11, 13, "#9CC84A") + in_form(ell(x, y+2, 19, 23, "#000"), ell(x+13, y+8, 18, 24, "#79A530")) + linie(f"M{x} {y-26}l4 -9", BRAUN_D, 4)
    for x, n, t in ((150, "a", "£1"), (322, "o", "£2"), (494, "b", "£1"), (666, "p", "£3")):
        o += "".join(frucht(n, x+26+c*37+(r % 2)*17, 366+r*22) for r in range(3) for c in range(4 if r % 2 else 5) if x+26+c*37+(r % 2)*17 < x+160) + pfad(f"M{x} 398H{x+162}L{x+152} 462H{x+10}Z", HOLZ) + "".join(rect(x+6, y, 150, 6, HOLZ_D, 3) for y in (418, 440)) + rect(x, 394, 162, 10, HOLZ_H, 4)
        o += g(rect(-34, -24, 68, 48, "#2B3A4A", 6) + wort(t, 0, 13, 38, "#FFFDF6"), x+81, 446, 1, -3)
    o += rect(110, 462, 740, 80, TUERKIS) + rect(110, 462, 740, 12, "#4FB0A8") + "".join(rect(x, 474, 5, 70, TUERKIS_D) for x in range(140, 850, 48))
    # Markise
    o += "".join(pfad(f"M{120+i*72+(4-i)*0} 28H{192+i*72}L{200+i*78-(18)} 118V122A39 26 0 0 1 {104+i*78} 122Z", ROT if i % 2 == 0 else CREME) for i in range(0)) + "".join(rect(96+i*77, 24, 77.5, 92, (ROT, CREME)[i % 2]) + pfad(f"M{96+i*77} 114H{173+i*77}A38.5 30 0 0 1 {96+i*77} 114Z", (ROT_D, SAND)[i % 2]) for i in range(10)) + rect(96, 16, 770, 14, HOLZ_D, 5) + rect(96, 106, 770, 9, "#1B2440", 0, 'opacity=".1"')
    # Hände: Münzen von links, Tüte von rechts
    def arm(sp, ha, ae): h, hd = HAUT[ha]; return linie("M-330 120L-60 14", ae[0], 74) + linie("M-330 146L-70 40", ae[1], 24) + linie("M-76 22L-20 2", h, 46) + pfad("M-46 -20C-20 -34 20 -26 58 -14C72 -8 70 6 56 6L20 6C40 12 44 26 26 28C-6 32 -40 34 -52 20Z", h) + pfad("M-52 20C-40 34 -6 32 26 28C36 26 38 20 32 14C10 22 -20 20 -48 8Z", hd)
    o += g(arm(1, 4, (GELB, GELB_D)), 336, 300) + "".join(ell(x+3, y+4, 19, 9, "#1B2440", 0, 'opacity=".25"') + ell(x, y+4, 19, 9, d_) + ell(x, y, 19, 9, f) + ell(x, y, 12, 5, d_, 0, 'opacity=".5"') for x, y, f, d_ in ((352, 286, GELB, GELB_D), (376, 283, METALL, METALL_D), (362, 274, GELB, GELB_D)))
    tu = pfad("M-52 -70L-42 -78L-30 -70L-18 -78L-6 -70L6 -78L18 -70L30 -78L42 -70L52 -78V76H-52Z", "#000"); q = "".join(blatt(x, -66, 60, 13, w, GRUEN, GRUEN_D) for x, w in ((-14, -110), (-6, -88), (4, -70))) + pfad("M14 -120L44 -128L40 -60H16Z", "#E3B06A") + linie("M22 -110l18 -5M20 -94l20 -5", "#C98F4A", 4) + frucht("a", -30, -78) + tu.replace("#000", "#D9A86C") + in_form(tu, rect(22, -90, 40, 180, "#BC8748")) + kreis(-12, 6, 21, CREME) + g(pfad("M0 12C-22 -4 -12 -18 0 -8C12 -18 22 -4 0 12Z", ROT), -12, 6)
    h, hd = HAUT[2]
    return o + g(q, 666, 300, 1.02) + "".join(linie(f"M612 {264+i*14}H{640-i*3}", hd, 16) + linie(f"M612 {262+i*14}H{638-i*3}", h, 13) for i in range(4))

@bild("stadt-wege", (260, 0, 560, 540))
def stadt():
    o = rect(0, 0, B, H, "#CFE3B4") + rect(0, 0, B, H, "#E9DEC8")
    # Straßen schräg von oben, Kreuzung in der Mitte
    st = lambda d_, w: linie(d_, "#F7F2E6", w+26) + linie(d_, "#6F7B8C", w)
    o += pfad("M560 330H980V560H520Z", "#A9D27E") + st("M-40 292H1000", 84) + st("M430 -40L500 600", 84) + rect(-20, 250, 1000, 84, "#6F7B8C") + "".join(rect(x, 289, 34, 6, "#FFFDF6", 3) for x in list(range(-10, 380, 62))+list(range(570, 960, 62))) + "".join(g(rect(-3, -17, 6, 34, "#FFFDF6", 3), 430+(y+40)*70/640, y, 1, -6) for y in (20, 86, 152, 410, 472, 530))
    o += "".join(rect(372, 256+i*17, 34, 9, "#FFFDF6", 2) for i in range(5)) + "".join(g(rect(-5, -17, 10, 34, "#FFFDF6", 2), 454+i*16, 356, 1, -6) for i in range(5))
    def haus(x, y, b, t, h, dach, wand, wd, inn=""):
        """Haus von schräg oben: Dachfläche (x, y, b, t), darunter die Vorderwand h"""
        return pfad(f"M{x} {y+t+h}H{x+b}L{x+b+26} {y+t+h-10}V{y+26}H{x+b}Z", "#1B2440", 'opacity=".16"') + rect(x, y+t, b, h, wand) + rect(x+b*.72, y+t, b*.28, h, wd) + rect(x, y, b, t, dach, 3) + rect(x, y, b, 7, "#FFFFFF", 3, 'opacity=".35"') + inn
    fe = lambda x, y, n, a=30, f="#8FC4DC": "".join(rect(x+i*a, y, 16, 20, f, 2) for i in range(n))
    # Schule, Bäckerei, Kino, Bücherei
    o += haus(40, 26, 180, 74, 92, "#D9654A", "#F6DDB0", "#E3C28C", fe(56, 114, 5, 32) + fe(56, 150, 2, 32) + rect(118, 148, 26, 44, "#8E4A28", 3) + fe(152, 150, 2, 32) + rect(112, 6, 38, 40, "#F6DDB0") + kreis(131, 26, 13, "#FFFDF6") + linie("M131 26V18M131 26H137", NACHT, 3) + pfad("M106 8L131 -14L156 8Z", ROT_D))
    o += haus(258, 40, 118, 62, 90, "#4FA8A0", CREME, SAND, rect(270, 146, 94, 38, "#8FC4DC", 3) + "".join(rect(258+i*20, 128, 20, 16, (ROT, CREME)[i % 2]) for i in range(6)) + g(ell(0, 0, 24, 13, "#D9A047") + linie("M-10 -8l5 12M0 -10l5 13M10 -9l4 11", "#A9722A", 4), 316, 110))
    o += haus(560, 20, 158, 70, 108, "#6A5AA8", "#C9B8E8", "#A992D2", rect(572, 104, 134, 30, NACHT, 4) + "".join(kreis(584+i*22, 119, 5, GELB) for i in range(6)) + rect(590, 146, 34, 52, "#4A3A7A") + rect(654, 146, 34, 52, "#4A3A7A"))
    o += haus(756, 44, 168, 66, 92, "#E9A23C", "#F9E7C6", "#E6CB98", fe(770, 124, 5, 31, "#7FB4C9") + rect(826, 152, 30, 50, "#5F3522", 3) + "".join(rect(772+i*7, 160, 6, 22, f) for i, f in enumerate((ROT, BLAU, GELB, GRUEN, ROT))))
    o += haus(24, 366, 130, 60, 74, "#5C8BE4", "#FFFDF6", "#DCE4EC", fe(38, 444, 4, 30) + rect(76, 468, 24, 32, ROT)) + haus(196, 372, 210, 66, 78, "#C98A5A", "#F2C9B4", "#DDA88E", fe(212, 456, 6, 33) + rect(286, 474, 30, 42, TUERKIS_D, 3))
    # Park
    o += pfad("M600 470C640 400 740 420 780 440S880 470 860 510S640 540 600 470Z", "#5FB1DA") + pfad("M612 470C650 412 730 430 772 448S850 474 840 500", "none", 'stroke="#BFE3F2" stroke-width="5"')
    kr = lambda x, y, s=1: g(ell(12, 12, 40, 26, "#1B2440", 0, 'opacity=".18"') + rect(-5, -8, 10, 22, BRAUN) + kreis(0, -28, 32, GRUEN) + in_form(kreis(0, -28, 32, "#000"), ell(16, -14, 30, 30, GRUEN_D)) + ell(-11, -42, 10, 6, "#63BD86", -30), x, y, s); o += kr(610, 392, .9) + kr(908, 394, 1.05) + kr(700, 384, .8) + kr(576, 520, .8) + kr(920, 512, 1.1)
    en = pfad("M-14 0C-16 -8 -4 -8 0 -7C2 -16 14 -16 14 -8C15 0 8 4 -2 4C-10 4 -13 3 -14 0Z", CREME) + pfad("M13 -9l7 2l-7 2Z", ORANGE); o += g(en, 720, 466, 1.3) + g(en, 768, 484, -1)
    # Bus fährt links
    X, Y = 640, 262; o += pfad(f"M{X} {Y+34}h196l16 -12v-54h-196Z", "#1B2440", 'opacity=".25"') + rect(X, Y-56, 194, 44, "#F0705A", 9) + rect(X, Y-28, 194, 56, ROT, 8) + rect(X+150, Y-28, 44, 56, ROT_D, 8) + rect(X+10, Y-46, 60, 22, ROT_H, 4) + rect(X+96, Y-46, 60, 22, ROT_H, 4) + "".join(rect(X+30+i*32, Y-16, 26, 20, "#CFEAF3", 3) for i in range(5)) + rect(X+6, Y-16, 18, 34, "#CFEAF3", 3) + kreis(X+44, Y+28, 13, "#23262F") + kreis(X+44, Y+28, 5, METALL_D) + kreis(X+152, Y+28, 13, "#23262F") + kreis(X+152, Y+28, 5, METALL_D) + kreis(X+4, Y+18, 4, "#FFE9A8")
    # Weg mit Punkten vom Kind zur Fahne im Park
    o += "".join(kreis(x, y, 8, "#FFFDF6") + kreis(x, y, 5.5, ROT) for x, y in [(131, 216), (160, 224), (190, 228), (220, 229), (250, 229), (280, 229), (310, 229), (340, 229), (364, 238), (376, 262), (382, 288), (386, 314), (394, 340), (420, 352), (450, 355), (480, 356), (510, 357), (542, 366), (572, 384 + 26), (590, 440), (606, 466 - 46)] if not (590 < x < 612)) if 0 else "".join(kreis(x, y, 8.5, "#FFFDF6") + kreis(x, y, 6, ROT) for x, y in ((131, 216), (162, 228), (194, 231), (226, 231), (258, 231), (290, 231), (322, 231), (354, 236), (374, 258), (384, 284), (390, 312), (402, 340), (430, 354), (462, 357), (494, 358), (526, 360), (556, 372), (584, 390 + 30), (612, 440 - 8), (644, 424), (676, 414)))
    pin = pfad("M0 0C-30 -40 -38 -54 -38 -70A38 38 0 0 1 38 -70C38 -54 30 -40 0 0Z", ROT) + pfad("M8 -107A38 38 0 0 1 38 -70C38 -54 30 -40 0 0C14 -40 24 -70 8 -107Z", ROT_D) + kreis(0, -70, 15, "#FFFDF6"); o += ell(706, 414, 24, 8, "#1B2440", 0, 'opacity=".3"') + g(pin, 706, 412, 1)
    return o + g(ell(4, 4, 17, 8, "#1B2440", 0, 'opacity=".3"') + rect(-10, -30, 20, 32, GELB, 8) + kreis(0, -40, 12, "#8F5B3C") + pfad("M-13 -40A13 13 0 0 1 13 -40Z", "#2E2730") + linie("M9 -22L22 -36", GELB, 6), 131, 222, 1.15) + licht(200, -90, a=.16)

@bild("wilde-tiere", (395, 0, 560, 540))
def wilde_tiere():
    d, v = verlauf([(0, "#FBD98A", 1), (1, "#BFE0A0", 1)]); o = d + rect(0, 0, B, H, v) + sonne(480, 120, 70) + "".join(blatt(x, y, l, b, w, "#8CC57E", "#74B26C") for x, y, l, b, w in ((60, 560, 420, 80, -80), (300, 560, 380, 70, -104), (700, 560, 420, 80, -84), (900, 560, 440, 90, -100), (500, 580, 300, 60, -70)))
    # Elefant
    E, ED, EH = "#9DA9C4", "#7C89A8", "#C3CCE0"
    e = pfad("M-90 -90C-190 -150 -250 -60 -210 40C-190 100 -110 90 -80 40Z", E) + pfad("M-104 -76C-180 -116 -220 -50 -192 24C-176 66 -120 60 -98 24Z", "#E9B5BE") + pfad("M90 -90C190 -150 250 -60 210 40C190 100 110 90 80 40Z", ED) + pfad("M104 -76C180 -116 220 -50 192 24C176 66 120 60 98 24Z", "#CF97A6")
    ko = pfad("M-104 -40C-104 -150 104 -150 104 -40C104 30 70 70 56 90C52 160 60 220 60 300H-60C-60 220 -52 160 -56 90C-70 70 -104 30 -104 -40Z", "#000"); e += ko.replace("#000", E) + in_form(ko, pfad("M50 -150C100 -60 70 40 20 100C10 180 16 240 14 300H140V-150Z", ED) + "".join(linie(f"M-52 {y}Q0 {y+16} 52 {y}", "#6E7B9C", 5, 'opacity=".7"') for y in (104, 134, 164, 194, 224)) + ell(-56, -104, 34, 14, EH, -30))
    e += pfad("M-58 78C-84 100 -92 140 -78 170C-62 160 -52 130 -46 100Z", "#FFFDF6") + pfad("M58 78C84 100 92 140 78 170C62 160 52 130 46 100Z", "#E3DCCB") + "".join(kreis(s*46, -24, 13, "#FFFDF6") + kreis(s*46+2, -22, 8.5, NACHT_D) + kreis(s*46-1, -26, 3, "#FFF") + linie(f"M{s*46-18} -48Q{s*46} -60 {s*46+18} -48", ED if s < 0 else "#66738F", 6) for s in (-1, 1))
    o += g(e, 500, 300, 1.02)
    # Giraffe von links
    G_, GD, FL = "#F6C667", "#DFA53E", "#B9692C"
    ha = pfad("M-60 560C-10 420 70 330 96 210L176 226C176 340 140 470 150 560Z", "#000"); o += ha.replace("#000", G_) + in_form(ha, pfad("M150 200C150 340 90 460 90 560H200V200Z", GD) + "".join(pfad(f"M{x} {y}l{a} -14l{b} 16l-8 {c}l-{a} 8Z", FL) for x, y, a, b, c in ((110, 268, 24, 16, 22), (84, 330, 26, 18, 28), (128, 344, 22, 14, 26), (44, 400, 30, 18, 30), (96, 420, 28, 18, 32), (14, 476, 34, 20, 34), (72, 500, 30, 20, 30))))
    kf = pfad("M84 196C70 130 130 96 178 112C226 128 262 156 280 184C290 206 270 226 244 222C214 220 200 232 176 236C130 244 96 236 84 196Z", "#000")
    o += linie("M116 110L104 58M160 104L164 50", GD, 13) + kreis(104, 54, 12, BRAUN) + kreis(164, 46, 12, BRAUN_D) + pfad("M92 146C50 120 26 136 14 156C40 176 76 174 96 166Z", G_) + pfad("M82 146C56 134 38 142 28 154C48 164 70 162 84 158Z", "#E9A98A") + kf.replace("#000", G_) + in_form(kf, pfad("M80 220C140 200 220 210 300 190V260H80Z", GD) + pfad("M226 146C250 156 290 180 292 210C270 236 236 226 222 224C240 196 238 170 226 146Z", "#FFE9C4") + "".join(ell(x, y, a, b_, FL, w) for x, y, a, b_, w in ((112, 200, 15, 11, 20), (146, 214, 13, 8, 0), (104, 152, 10, 12, 0)))) + kreis(168, 148, 12, NACHT_D) + kreis(164, 144, 4, "#FFF") + linie("M152 130Q168 120 184 132", BRAUN_D, 5) + ell(264, 180, 5, 4, BRAUN_D) + linie("M236 206Q256 210 272 200", BRAUN_D, 4)
    # Papagei rechts auf einem Ast
    o += linie("M980 330C880 344 820 322 700 340", BRAUN, 22) + linie("M980 336C880 350 820 330 704 344", BRAUN_D, 8)
    pa = pfad("M-10 60C0 130 10 170 20 214L36 210C44 160 40 100 30 60Z", BLAU) + pfad("M14 60C24 130 30 170 38 206L52 196C56 140 50 90 40 50Z", GELB) + pfad("M-60 -20C-64 -100 -10 -130 30 -112C70 -92 72 0 40 70C10 80 -40 60 -60 -20Z", ROT) + pfad("M10 -60C50 -60 72 -10 44 76C10 60 -10 0 10 -60Z", BLAU) + pfad("M10 -60C46 -58 62 -34 60 -4C40 -8 14 -14 2 -26Z", GELB) + ell(-26, -84, 25, 21, "#FFFDF6") + kreis(-22, -88, 8, NACHT_D) + kreis(-25, -91, 3, "#FFF") + pfad("M-46 -104C-78 -100 -86 -64 -66 -48C-62 -64 -54 -70 -44 -72Z", "#2B2838") + pfad("M-58 -64C-60 -52 -54 -46 -46 -50V-68Z", "#454154") + rect(-16, 64, 13, 20, "#5D6975", 5) + rect(8, 66, 13, 20, "#5D6975", 5)
    o += g(pa, 806, 250, 1)
    # große Blätter vorn
    def mon(x, y, s, w, f, f2): return g(pfad("M0 0C-30 -30 -110 -50 -120 -130C-124 -190 -60 -230 0 -230C60 -230 124 -190 120 -130C110 -50 30 -30 0 0Z", f) + pfad("M0 0C30 -30 110 -50 120 -130C124 -190 60 -230 0 -230Z", f2) + linie("M0 20V-210M0 -60L-70 -100M0 -60L70 -100M0 -110L-80 -156M0 -110L80 -156M0 -160L-50 -204M0 -160L50 -204", "#BFE3A0", 5, 'opacity=".55"'), x, y, s, w)
    return o + mon(330, 560, .86, -16, "#3F9A5C", "#2B7A4A") + mon(676, 566, .84, 20, "#3F9A5C", "#2B7A4A") + mon(30, 580, 1, 14, "#2F8650", "#1F6A40") + mon(930, 580, 1.05, -18, "#2F8650", "#1F6A40") + mon(506, 590, .5, 2, "#5DB56A", "#3F9A5C") + g(mon(0, 0, .8, 0, "#2F8650", "#1F6A40"), 960, 20, 1, -130) + g(mon(0, 0, .6, 0, "#3F9A5C", "#2B7A4A"), 0, 10, 1, 140)

@bild("natur-umwelt", (205, 0, 550, 540))
def natur():
    d, v = verlauf([(0, "#A3DAEC", 1), (1, "#E9F7EE", 1)]); o = d + rect(0, 0, B, H, v) + sonne(130, 86, 46) + wolke(400, 76, .9) + wolke(700, 56, .7) + huegel(296, "#A9D59A", 34, .6) + rect(0, 316, B, 60, "#8CC57A")
    # Sammeltonnen
    zei = (lambda: rect(-15, -18, 30, 36, "#FFFDF6", 3) + "".join(rect(-9, -10+i*9, 18, 4, "#8D99A4") for i in range(3)), lambda: pfad("M-7 -20H7V-8C16 -4 16 2 16 8V20H-16V8C-16 2 -16 -4 -7 -8Z", "#FFFDF6"), lambda: blatt(-14, 14, 42, 13, -45, "#FFFDF6", "#E3EFD8"), lambda: rect(-12, -18, 24, 38, "#FFFDF6", 5) + rect(-12, -10, 24, 5, "#C9D3D8"))
    for i, (f, d_) in enumerate(((BLAU, BLAU_D), (GELB, GELB_D), (GRUEN, GRUEN_D), (ORANGE, ORANGE_D))):
        x = 236+i*166; q = kreis(-44, 100, 15, "#23262F") + kreis(44, 100, 15, "#23262F") + pfad("M-62 -52H62L50 104H-50Z", f) + pfad("M28 -52H62L50 104H20Z", d_) + rect(-70, -70, 140, 22, d_, 8) + rect(-62, -78, 124, 14, f, 7) + rect(-24, -88, 48, 12, d_, 5) + g(zei[i](), 0, 20, 1.15); o += ell(x+8, 368, 72, 11, "#2C5B2C", 0, 'opacity=".3"') + g(q, x, 252, 1)
    # Erde vorn, Loch, Setzling, Hände
    o += pfad("M0 392C200 366 360 384 480 380S800 366 960 390V540H0Z", ERDE) + pfad("M0 392C200 366 360 384 480 380S800 366 960 390V404C800 380 600 392 480 394S200 380 0 406Z", ERDE_H) + koerner([ERDE_H, ERDE_D, "#A97A55"], 60, 0, 960, 420, 534, 5, (4, 10)) + ell(480, 474, 136, 34, ERDE_D)
    o += linie("M482 458C478 400 492 350 480 284", "#4E8F3A", 11) + blatt(481, 380, 98, 27, -28, "#6CBB4E", "#4E9A3A") + blatt(480, 372, 98, 27, -154, "#7CC95C", "#5AA845") + blatt(480, 320, 76, 22, -38, "#7CC95C", "#5AA845") + blatt(480, 318, 74, 22, -144, "#8AD66A", "#66B34E") + blatt(480, 290, 52, 15, -92, "#A4E07E", "#7CC95C") + pfad("M426 480C430 444 456 436 482 438C512 436 534 446 538 480C510 496 452 496 426 480Z", "#5F3824") + koerner(["#7B4A32", "#8E5A40"], 16, 440, 524, 450, 482, 3, (4, 8))
    h, hd = HAUT[3]
    for s in (1, -1):
        a, b = (h, hd) if s > 0 else (hd, "#5F3822")
        q = linie("M-330 74L-130 22", ROT if s > 0 else ROT_D, 84) + linie("M-330 104L-140 50", ROT_D if s > 0 else "#A83226", 22) + linie("M-140 22L-90 10", h, 56) + pfad("M-110 -22C-80 -44 -30 -40 6 -24C22 -14 14 2 -2 -2L-34 -8C-6 4 18 14 22 26C24 38 10 40 0 34C10 44 4 54 -8 50C-6 60 -20 62 -30 56C-60 50 -100 48 -114 32Z", h) + linie("M2 32L-34 16M-8 48L-42 32", hd, 4) + pfad("M-114 32C-100 48 -60 50 -30 56C-20 62 -8 58 -8 50C-50 46 -90 36 -112 14Z", hd)
        o += g(q, 480-s*56, 446, s)
    # Gießkanne
    ka = linie("M66 -40C120 -60 130 20 64 30", TUERKIS_D, 13) + pfad("M-62 10L-128 -52L-116 -62L-52 -22Z", TUERKIS_D) + g(pfad("M-22 -10L22 -10L15 10H-15Z", GELB), -126, -64, 1, -48) + pfad("M-64 -46H62L70 56H-72Z", TUERKIS) + pfad("M26 -46H62L70 56H20Z", TUERKIS_D) + ell(-1, -46, 63, 14, "#4FB0A8") + ell(-1, -46, 50, 9, "#134A4E") + linie("M-44 -20L-48 34", "#7CC5C2", 7)
    o += ell(838, 500, 110, 14, ERDE_D, 0, 'opacity=".7"') + g(ka, 832, 440, 1.05)
    wu = linie("M0 0C10 -16 24 -16 34 0S58 14 66 -4", "#E89A8C", 10) + kreis(68, -8, 6, "#E89A8C") + kreis(70, -10, 1.8, NACHT_D)
    return o + g(wu, 34, 424, 1)

@bild("geburtstag-kalender", (205, 0, 550, 540))
def geburtstag():
    o = rect(0, 0, B, H, "#BFE6EF") + kreis(480, 300, 330, "#D8F1F6") + kreis(480, 300, 220, "#EAF9FA") + rect(0, 440, B, 100, "#F6D9A8") + rect(0, 440, B, 9, "#FFEFD0")
    # zwölf Wimpel mit Monatszeichen
    Y = lambda x: 40+72*sin(pi*x/960); fa = (BLAU, "#8A62BE", GRUEN, "#D8719F", GELB, ROT, ORANGE, TUERKIS, "#B9692C", ORANGE_D, NACHT, ROT_D)
    o += linie("M-10 40Q480 184 970 40", "#5B7F78", 5)
    z = [lambda: "".join(linie(f"M0 0L{cos(a)*13:.0f} {sin(a)*13:.0f}", "#FFF", 3.5) for a in [i*pi/3 for i in range(6)]), lambda: pfad("M-13 -4C-8 -12 -2 -6 0 -4C2 -6 8 -12 13 -4C10 4 4 4 0 0C-4 4 -10 4 -13 -4Z", "#FFF"), lambda: blatt(0, 12, 24, 7, -120, "#FFF", None) + blatt(0, 12, 24, 7, -60, "#FFF", None), lambda: ell(0, 0, 10, 13, "#FFF") + linie("M-8 0l5 -4l4 4l4 -4l4 4", "#D8719F", 2.5), lambda: "".join(kreis(cos(a)*8, sin(a)*8, 5.5, "#FFF") for a in [i*2*pi/5 for i in range(5)]) + kreis(0, 0, 4, ORANGE), lambda: kreis(0, 0, 8, "#FFF") + "".join(linie(f"M{cos(a)*12:.0f} {sin(a)*12:.0f}L{cos(a)*16:.0f} {sin(a)*16:.0f}", "#FFF", 3) for a in [i*pi/4 for i in range(8)]), lambda: pfad("M-9 -2H9L0 18Z", "#FFF") + kreis(0, -6, 9, "#FBD0E0"), lambda: linie("M-13 -3q6 -8 13 0t13 0M-13 8q6 -8 13 0t13 0", "#FFF", 4), lambda: kreis(-4, 3, 9, "#FFF") + kreis(5, 3, 9, "#FFF") + linie("M0 -6l3 -8", "#FFF", 3.5), lambda: ell(-6, 2, 7, 10, "#FFF") + ell(6, 2, 7, 10, "#FFF") + rect(-2, -14, 4, 8, "#FFF"), lambda: linie("M-6 -12v14l-6 -4M8 -10v14l-6 -4", "#FFF", 3.5) + kreis(0, 10, 3, "#FFF"), lambda: pfad("M0 -15L12 11H-12Z", "#FFF") + rect(-2, 11, 4, 6, "#FFF")]
    for i in range(12):
        x = 40+i*80; y = 40+4*72*(x+10)/980*(1-(x+10)/980)*.99; w = 57.3*math.atan((1-2*(x+10)/980)*.29); o += g(pfad("M-33 0H33L0 82Z", F4, 'opacity=".18" transform="translate(5 8)"') + pfad("M-33 0H33L0 82Z", fa[i]) + pfad("M8 0H33L0 82Z", "#1B2440", 'opacity=".13"') + g(z[i](), 0, 26), x, y, 1, w)
    # Torte
    X = 480; o += schatten(X, 500, 230, 18, BRAUN_D, .3) + ell(X, 480, 226, 28, "#FFFFFF") + ell(X, 476, 210, 22, "#E3EBEE")
    o += pfad("M306 372V462C306 496 654 496 654 462V372Z", "#F7A9C4") + in_form(pfad("M306 372V462C306 496 654 496 654 462V372Z", "#000"), rect(570, 360, 100, 150, "#D8719F", 0, 'opacity=".7"') + "".join(kreis(322+i*29, 474-(abs(i-5.5)*-1.2), 14, CREME) for i in range(13))) + ell(X, 372, 174, 34, "#FBC4D6")
    o += pfad("M352 286V362C352 390 608 390 608 362V286Z", CREME) + in_form(pfad("M352 286V362C352 390 608 390 608 362V286Z", "#000"), rect(552, 270, 80, 130, SAND) + "".join(kreis(x, y, 6, f) for x, y, f in ((372, 340, ROT), (404, 356, BLAU), (436, 342, GELB), (470, 360, GRUEN), (504, 344, "#8A62BE"), (538, 358, ROT), (574, 340, TUERKIS)))) + ell(X, 286, 128, 26, "#7A4630")
    o += pfad("M352 286C352 330 372 330 376 306C382 340 408 344 412 312C420 356 448 350 452 316C458 344 484 348 490 318C498 356 526 350 530 312C536 336 558 338 562 306C570 326 606 322 608 286Z", "#7A4630") + ell(X, 284, 118, 21, "#8E5640")
    for i in range(9):
        a = pi+(i+.0)*pi/8 if 0 else 0; x = X-96+i*24; y = 284-(9 if i % 2 else -5); f = (ROT, GELB, BLAU, GRUEN, ORANGE, "#8A62BE", TUERKIS, "#D8719F", ROT)[i]
        o += schein(x, y-66, 30, "#FFF0B0", .8) + rect(x-5, y-50, 10, 50, "#FFFDF6", 3) + "".join(rect(x-5, y-46+q*14, 10, 6, f) for q in range(3)) + pfad(f"M{x} {y-78}C{x+9} {y-66} {x+6} {y-54} {x} {y-54}C{x-6} {y-54} {x-9} {y-66} {x} {y-78}Z", "#FFB52E") + ell(x, y-60, 2.6, 5, "#FFF6D8")
    # Geschenke
    ge = lambda b, h_, f, d_, s: rect(-b/2, -h_, b, h_, f, 4) + rect(b*.2, -h_, b*.3, h_, d_, 4) + rect(-9, -h_, 18, h_, s) + rect(-b/2-6, -h_-16, b+12, 22, f, 4) + rect(b*.2, -h_-16, b*.3+6, 22, d_, 4) + rect(-9, -h_-16, 18, 22, s) + ell(-20, -h_-28, 22, 12, s, 26) + ell(20, -h_-28, 22, 12, s, -26) + kreis(0, -h_-20, 8, s)
    o += schatten(150, 512, 90, 10, BRAUN_D, .3) + g(ge(130, 104, TUERKIS, TUERKIS_D, GELB), 142, 510) + schatten(820, 514, 84, 10, BRAUN_D, .3) + g(ge(120, 84, ORANGE, ORANGE_D, CREME), 820, 512)
    z_ = random.Random(3); return o + "".join(rect(z_.randint(10, 940), z_.randint(150, 420), 12, 7, z_.choice((ROT, GELB, BLAU, GRUEN, "#8A62BE")), 2, f'transform="rotate({z_.randint(0, 90)} 0 0)" opacity="0"') for _ in range(0))

@bild("feste-im-jahr", (262, 0, 560, 540))
def feste():
    d, v = verlauf([(0, "#A6DBEA", 1), (1, "#EDF8F2", 1)]); o = d + rect(0, 0, B, H, v) + wolke(140, 70, .9) + wolke(850, 96, .8)
    # Häuserzeile und Wimpel
    for i, (x, b_, h_, f, da) in enumerate(((-20, 150, 170, "#F2C9B4", ROT_D), (130, 130, 140, "#F6E3B0", BRAUN), (260, 150, 180, "#CFE0C0", ROT_D), (410, 140, 150, "#E3CFE8", BRAUN), (550, 150, 176, "#F6D6A8", ROT_D), (700, 130, 146, "#C9E0EA", BRAUN), (830, 150, 172, "#F2C9B4", ROT_D))): y = 352-h_; o += rect(x, y, b_, h_, f) + pfad(f"M{x-8} {y}L{x+b_/2} {y-52}L{x+b_+8} {y}Z", da) + "".join(rect(x+20+c*(b_-62), y+22, 24, 34, "#FFFDF6", 3) + rect(x+23+c*(b_-62), y+25, 18, 28, "#9CC9DA") for c in (0, 1)) + rect(x+b_/2-13, 304, 26, 48, (TUERKIS_D, ROT_D, NACHT)[i % 3], 3)
    o += linie("M-10 120Q240 190 480 110T970 130", "#5B7F78", 4) + "".join(pfad(f"M{x-15} {y}h30l-15 34Z", f) for x, y, f in ((40, 136, ROT), (100, 150, GELB), (160, 156, BLAU), (220, 156, GRUEN), (280, 151, ORANGE), (340, 143, ROT), (400, 132, "#8A62BE"), (560, 90, GELB), (620, 80, BLAU), (680, 77, ROT), (740, 79, GRUEN), (800, 87, ORANGE), (860, 98, GELB), (920, 114, BLAU)))
    o += rect(0, 346, B, 200, "#B9C1C9") + rect(0, 346, B, 14, "#D9DFE3") + "".join(linie(f"M{x} 360L{(x-480)*1.5+480:.0f} 540", "#FFFDF6", 7) for x in (-60, 200, 760, 1020)) + "".join(rect(x, 452, 60, 8, "#FFFDF6", 4) for x in range(-30, 960, 130))
    # drei Kinder beim Pfannkuchenrennen, alle mit Schürze und Pfanne
    pf = ell(6, 12, 112, 18, "#1B2440", 0, 'opacity=".25"') + rect(-196, -12, 106, 20, "#2B2838", 10) + pfad("M-110 -8H112C104 40 72 46 0 46C-72 46 -102 40 -110 -8Z", "#3A3748") + pfad("M40 -8H112C104 40 72 46 0 46C40 34 48 12 40 -8Z", "#23212E") + ell(1, -8, 111, 19, "#5B576C") + ell(1, -6, 96, 13, "#23212E")
    kuchen = ell(0, -10, 84, 17, "#B9743C") + ell(0, -15, 84, 15, "#F6C96F")
    latz = lambda f, u: linie("M-30 -90V-60M30 -90V-60", f, 8) + pfad(f"M-34 -64H34V-24L46 -16V{u}H-46V-16L-34 -24Z", f) + pfad(f"M18 -64H34V-24L46 -16V{u}H22Z", "#1B2440", 'opacity=".08"')
    for x, hh, ha, fr, kl, ho, s_ in ((150, 1, "rot", "zoepfe", (GRUEN, GRUEN_D), (NACHT, NACHT_D), -1), (858, 4, "schwarz", "locken", ("#8A62BE", LILA), (BLAU, BLAU_D), 1)):
        arme = ((-94, -44, -72, -88), (92, -40, 84, 4)) if s_ < 0 else ((-92, -40, -84, 4), (94, -44, 72, -88))
        o += ell(x, 530, 76, 9, "#5D6975", 0, 'opacity=".35"') + g(pf + kuchen, x+s_*122, 306, .42*s_, 6*s_) + mensch(x, 396, .8, hh, ha, fr, kl, arme, "lacht", 0, ho) + g(latz(CREME, 40), x, 396, .8)
    o += g(pf, 706, 322, .84, -8) + mensch(400, 496, 1.5, 2, "schwarz", "bob", (ORANGE, ORANGE_D), ((-98, -34, -72, 16), (104, -44, 112, -102)), "lacht", .8) + g(latz("#FFFDF6", 70) + "".join(kreis(x, y, 5, ROT) for x, y in ((-18, -46), (14, -38), (-28, -4), (4, 0), (32, 12), (-10, 24))), 400, 496, 1.5)
    # fliegender Pfannkuchen dreht sich
    pk = ell(0, 0, 96, 32, "#000"); o += "".join(linie(d_, "#FFFFFF", 7, 'opacity=".9"') for d_ in ("M640 262Q632 220 646 186", "M776 246Q788 206 776 166", "M708 274V238")) + g(g(pk.replace("#000", "#B9743C"), 0, 9) + pk.replace("#000", "#F6C96F") + in_form(pk, ell(0, 0, 80, 23, "#E9A84A") + "".join(ell(x, y, a, a*.4, "#C97F34") for x, y, a in ((-40, -6, 14), (10, 8, 18), (44, -8, 11), (-12, -13, 9), (-56, 8, 8)))), 706, 146, .92, -17)
    return o

def _erde(x, y, r):
    """Globus mit Blick auf den Atlantik: Amerika links, Europa und Afrika rechts (vereinfacht)"""
    k = kreis(0, 0, 100, "#000"); L, LD = "#8CC56E", "#6FAE55"
    land = (pfad("M-78 -62C-60 -84 -30 -92 -14 -84C-20 -74 -32 -72 -30 -62C-22 -60 -20 -52 -30 -48C-40 -42 -42 -30 -48 -24C-54 -22 -52 -14 -56 -16C-60 -24 -70 -22 -70 -14C-68 -8 -62 -8 -58 -8C-56 -2 -50 0 -48 4L-54 2C-66 -4 -78 -14 -84 -28C-90 -42 -86 -54 -78 -62Z", L)
        + pfad("M-48 4C-36 0 -24 6 -18 14C-8 18 -6 24 -12 32C-16 44 -24 50 -30 58C-34 68 -36 76 -40 84C-48 80 -48 62 -48 50C-58 38 -62 26 -56 14Z", L) + pfad("M-12 -92C0 -98 14 -92 10 -84C4 -76 -8 -74 -12 -82Z", "#FFFFFF")
        + pfad("M40 -30C52 -38 70 -34 84 -30C92 -20 96 -8 100 0V30C92 28 90 40 86 52C80 64 72 66 68 56C64 44 66 34 60 24C48 24 36 16 34 4C32 -10 34 -22 40 -30Z", LD)
        + pfad("M42 -40C40 -48 48 -50 52 -54C54 -60 62 -62 66 -70C72 -80 78 -76 80 -70L100 -50V-36C88 -38 84 -42 78 -40C74 -36 70 -46 64 -44C58 -38 50 -36 42 -40Z", LD) + pfad("M44 -62C46 -70 52 -70 52 -62C54 -58 50 -55 46 -56Z", "#F2A65A") + pfad("M38 -58a4 4 0 1 0 .1 0Z", "#F2A65A"))
    netz = "".join(f'<ellipse cx="0" cy="0" rx="{a}" ry="100" fill="none" stroke="#FFFFFF" stroke-width="1.6" opacity=".35"/>' for a in (34, 70)) + "".join(linie(f"M-100 {y}H100", "#FFFFFF", 1.6, 'opacity=".35"') for y in (-50, 0, 50))
    return g(k.replace("#000", "#4A9CCB") + in_form(k, land + netz + pfad("M50 -110C100 -30 70 60 -20 104H120V-110Z", "#123A5E", 'opacity=".2"') + ell(-44, -62, 26, 13, "#FFFFFF", -40, 'opacity=".35"')), x, y, r/100, 0)

@bild("englischsprachige-welt", (205, 0, 550, 540))
def welt():
    o = rect(0, 0, B, H, "#F3DDB6") + pfad("M0 0H600L360 540H0Z", "#F8E7C8") + rect(0, 418, B, 122, HOLZ) + rect(0, 418, B, 11, HOLZ_H) + linie("M0 476C300 462 620 490 960 470", "#B07338", 4)
    def karte(x, y, w, inn, b=196, h=136, mk=ROT):
        return g(rect(-b/2+7, -h/2+10, b, h, BRAUN_D, 4, 'opacity=".28"') + rect(-b/2, -h/2, b, h, "#FFFDF6", 4) + in_form(rect(-b/2+9, -h/2+9, b-18, h-18, "#000", 2), inn), x, y, 1, w)
    hi = lambda a, b_: (lambda t: t[0]+rect(-110, -80, 220, 160, t[1]))(verlauf([(0, a, 1), (1, b_, 1)]))
    # New York, Kanada, Irland, Südafrika, Australien, Indien
    ny = hi("#F7A86B", "#FDE3B4") + "".join(rect(x, y, b_, 90, f) + "".join(rect(x+4+c*8, y+8+r*11, 4, 5, "#FFE9A8") for c in range(int(b_//9)) for r in range(4)) for x, y, b_, f in ((-88, -6, 26, "#4A5A8C"), (-60, -30, 22, "#3B4A7A"), (-34, 0, 26, "#5B6C9E"), (-4, -20, 28, "#4A5A8C"), (28, 4, 24, "#3B4A7A"), (56, -12, 30, "#5B6C9E"))) + pfad("M4 -20L10 -54L16 -20Z", "#4A5A8C") + rect(-110, 42, 220, 40, "#5FA8C9") + g(pfad("M-24 0H24L16 12H-18Z", ROT) + rect(-10, -12, 22, 12, CREME) + rect(2, -20, 6, 9, ORANGE), -30, 46)
    ca = hi("#A9D8EE", "#E9F6FA") + pfad("M-110 30L-50 -34L-10 10L36 -44L110 30Z", "#7F96B4") + pfad("M-50 -34L-34 -17L-46 -12L-56 -16L-66 -17ZM36 -44L56 -25L42 -20L32 -26L20 -26Z", "#FFFFFF") + rect(-110, 26, 220, 60, "#3FA0B4") + "".join(tanne(x, y, s, "#2F7A5E", "#1F5E4A") for x, y, s in ((-80, 40, .36), (-60, 44, .44), (70, 42, .42), (90, 46, .5))) + pfad("M-30 46C-10 54 24 54 44 46L36 58H-22Z", ROT)
    ir = hi("#BFDDE8", "#EEF6F2") + rect(-110, 20, 220, 60, "#4F94B8") + pfad("M-110 -14C-60 -26 -20 -20 20 -8L30 60H-110Z", "#6DB35A") + pfad("M-20 -14L20 -8L36 70H-6Z", "#8E8474") + linie("M-6 10L28 14M-2 30L32 34", "#746A5C", 4) + "".join(g(ell(0, 0, 13, 9, "#FFFFFF") + kreis(-12, -4, 6, "#3B3440") + linie("M-5 8v7M6 8v7", "#3B3440", 3), x, y, 1) for x, y in ((-76, 8), (-40, 26), (-84, 40)))
    sa = hi("#8FCDEB", "#DDF1F6") + pfad("M-110 20L-70 -20H52L84 20V60H-110Z", "#8C7F9C") + pfad("M20 -20H52L84 20V60H40Z", "#71657F") + ell(-10, -22, 66, 7, "#FFFFFF") + rect(-110, 28, 220, 60, "#3FA0B4") + rect(-110, 46, 220, 40, "#F1D19A") + g(ell(0, 0, 11, 16, NACHT_D) + ell(-2, 3, 7, 12, "#FFF") + kreis(0, -17, 8, NACHT_D) + pfad("M-7 -17l-9 3l9 2Z", ORANGE), 44, 48) + g(ell(0, 0, 9, 13, NACHT_D) + ell(-2, 2, 6, 10, "#FFF") + kreis(0, -14, 7, NACHT_D) + pfad("M-6 -14l-8 3l8 1Z", ORANGE), 66, 54)
    au = hi("#F4875A", "#FBD08A") + kreis(48, -18, 20, "#FFE28A") + rect(-110, 30, 220, 60, "#C9602E") + g(pfad("M-34 44C-54 50 -70 44 -78 34C-60 40 -48 32 -40 18C-36 -2 -16 -14 0 -20C2 -34 6 -44 16 -46L18 -58L26 -46C36 -44 40 -38 38 -34C32 -30 26 -30 22 -26C24 -10 22 0 14 12C14 26 6 32 0 36L12 44H-14L-16 32C-24 34 -28 40 -26 44Z", "#6B3320") + linie("M14 -8L28 -2", "#6B3320", 5), -22, 4, 1)
    ne = hi("#2F8FB4", "#7CD0D8") + "".join(linie(f"M{x} 70C{x-8} 40 {x+10} 30 {x} {y}", f, 9) for x, y, f in ((-80, 20, "#F2799F"), (-64, 34, "#F7B84A"), (70, 16, "#F2799F"), (86, 32, "#8A62BE"))) + g(pfad("M-36 0C-20 -26 20 -24 34 0L54 -16V18L34 2C20 26 -20 24 -36 0Z", ORANGE) + rect(-8, -22, 9, 42, "#FFFDF6") + rect(16, -18, 8, 34, "#FFFDF6") + kreis(-22, -4, 4, NACHT_D), 0, -6)
    o += karte(150, 116, -7, ny) + karte(806, 112, 6, ca) + karte(118, 300, 5, ir) + karte(846, 292, -5, sa)
    # Globus
    X, Y = 480, 214; o += schatten(496, 470, 150, 14, BRAUN_D, .4) + pfad("M436 452C452 440 508 440 524 452L548 466H412Z", BRAUN) + rect(400, 458, 160, 15, BRAUN_D, 7) + rect(470, 400, 20, 52, GELB_D) + f'<path d="M{X-72:.0f} {Y-182:.0f}A196 196 0 1 0 {X+72:.0f} {Y+182:.0f}" fill="none" stroke="{GELB}" stroke-width="15" stroke-linecap="round" transform="rotate(0)"/>' + _erde(X, Y, 168) + kreis(X-62, Y-160, 9, GELB_D) + kreis(X+62, Y+160, 9, GELB_D)
    # vorn zwei angelehnte Karten, Nadeln
    o += karte(344, 432, -6, au, 184, 128) + karte(630, 436, 7, ne, 184, 128)
    return o + licht(200, -90, a=.2)

@bild("reime-lieder", (270, 0, 560, 540))
def reime():
    d, v = verlauf([(0, "#5C86A6", 1), (1, "#A9C9D2", 1)]); o = d + rect(0, 0, B, H, v) + "".join(wolke(x, y, s, "#46657F", .9) for x, y, s in ((90, 40, 1.4), (300, 20, 1.3)))
    # Hauswand mit Ziegeln, Dachrinne, Fallrohr
    o += rect(420, 0, 540, H, "#C9705A") + "".join(rect(424+c*76+(r % 2)*38, 6+r*36, 70, 30, ("#D17D66", "#C56853", "#CB755E")[(c*2+r) % 3], 3) for r in range(15) for c in range(-1, 8) if 420 <= 424+c*76+(r % 2)*38) + rect(420, 0, 10, H, "#1B2440", 0, 'opacity=".2"')
    o += rect(690, 150, 200, 240, "#FFFDF6", 5) + rect(704, 164, 172, 212, "#FBE09A") + schein(790, 250, 120, "#FFF6D0", .8) + rect(784, 164, 11, 212, "#FFFDF6") + rect(704, 262, 172, 10, "#FFFDF6") + rect(676, 386, 228, 18, "#F1E8DA", 4) + "".join(blume(x, 390, h_, .5, f) for x, h_, f in ((724, 80, ROT), (764, 100, GELB), (812, 84, "#D8719F"), (852, 98, ROT)))
    o += rect(560, 40, 60, 520, "#1B2440", 0, 'opacity=".18"') + rect(536, 40, 62, 480, "#8FA3B0") + rect(576, 40, 22, 480, "#6F8493") + rect(544, 40, 9, 480, "#C5D3DB") + "".join(rect(526, y, 82, 20, "#5D7282", 5) + rect(526, y, 82, 6, "#8FA3B0", 3) for y in (120, 300, 452)) + pfad("M536 500H598V524C598 540 570 548 540 548H470V500C500 500 536 512 536 500Z", "#8FA3B0") + rect(380, 20, 600, 40, "#6F8493", 12) + rect(380, 20, 600, 12, "#A9BBC6", 6)
    # Wasser läuft aus
    o += pfad("M470 506C420 508 380 520 330 540H480Z", "#9FD3EA") + ell(300, 534, 190, 18, "#8CC5DE") + "".join(ell(x, 532, a, 5, "#CBE9F4") for x, a in ((220, 40), (330, 50)))
    # Regen, Tropfen werden zu Noten
    o += "".join(linie(f"M{x} {y}l-8 30", "#D8ECF4", 5, 'opacity=".75"') for x, y in ((40, 110), (110, 180), (60, 270), (140, 330), (30, 400), (210, 90), (330, 90), (390, 200), (250, 250), (330, 330), (180, 430), (400, 400), (100, 460), (290, 430)))
    tr = lambda x, y, s, f, fl: g(pfad("M4 -76H11V2H4Z", f) + (pfad("M4 -76C10 -52 40 -48 36 -16C32 -34 22 -40 4 -44Z", f) if fl else "") + pfad("M-8 -22C10 2 12 8 11 14C9 30 -24 30 -26 14C-26 6 -22 -2 -8 -22Z", f) + ell(-15, 12, 4, 7, "#FFFFFF", 20, 'opacity=".7"'), x, y, s); o += tr(170, 190, 1.05, NACHT, 1) + tr(296, 150, 1.05, "#FFFDF6", 0) + tr(236, 330, 1.05, "#FFFDF6", 1) + tr(368, 296, 1.05, NACHT, 0) + tr(96, 380, .9, NACHT, 0)
    # Spinne klettert, mit Regenmütze und Gummistiefeln
    X, Y = 566, 232; be = ""
    for s in (-1, 1):
        for i, (a, b_, c, e) in enumerate(((-64, -70, -46, -104), (-88, -26, -58, -58), (-90, 26, -58, 44), (-70, 66, -44, 100))): be += linie(f"M{s*24} {-20+i*18}L{-s*a} {b_}L{-s*c} {e}", "#3B2B63", 9) + ell(-s*c, e+(-5 if i < 2 else 5), 12, 10, GELB if s < 0 else GELB_D)
    sp = be + ell(0, 26, 48, 50, "#6A4C98") + in_form(ell(0, 26, 48, 50, "#000"), ell(26, 38, 46, 56, "#4F3680") + "".join(kreis(x, y, 7, LILA_H) for x, y in ((-20, 10), (-24, 40), (0, 26), (-2, 56), (20, 8)))) + kreis(0, -36, 38, "#7E5FB0") + in_form(kreis(0, -36, 38, "#000"), ell(24, -24, 34, 40, "#5E4390")) + kreis(-14, -36, 13, "#FFF") + kreis(14, -36, 13, "#FFF") + kreis(-13, -40, 6.500, NACHT_D) + kreis(15, -40, 6.500, NACHT_D) + pfad("M-14 -18H14C10 -4 -10 -4 -14 -18Z", "#2A1838") + pfad("M-46 -54C-40 -96 40 -96 46 -54L58 -46H-58Z", ROT) + pfad("M12 -84C40 -78 44 -64 46 -54L58 -46H24C28 -62 22 -76 12 -84Z", ROT_D)
    return o + g(sp, X, Y, 1.12, 4) + linie("M566 300Q562 420 566 540", "#FFFFFF", 0)

@bild("classroom-english", (320, 0, 560, 540))
def classroom():
    o = rect(0, 0, B, H, "#F6E3BE") + rect(110, 30, 740, 330, HOLZ_D, 8) + rect(124, 44, 712, 302, "#2E6B5A") + pfad("M124 44H520L380 346H124Z", "#357866") + rect(110, 352, 740, 16, HOLZ_H, 5) + rect(160, 344, 60, 10, CREME, 4) + rect(236, 344, 40, 10, GELB, 4)
    # Kreidebilder an der Tafel: Ohr, Mund, Stift
    k = lambda d_: linie(d_, "#E9F4EC", 6, 'opacity=".85"'); o += g(k("M-10 30C-30 10 -30 -36 4 -38C36 -38 36 -4 18 10C8 18 12 34 -4 36M-6 -4C-8 -22 14 -24 14 -8"), 196, 116) + g(k("M-36 0C-20 -20 -8 -16 0 -10C8 -16 20 -20 36 0C20 24 -20 24 -36 0ZM-36 0H36"), 196, 222) + g(k("M-30 30L-22 6L22 -38L36 -24L-8 20ZM14 -30L28 -16"), 196, 306, .8)
    # Sprechblase
    o += rect(541, 74, 286, 120, "#17392F", 40, 'opacity=".35"') + rect(536, 66, 286, 120, CREME, 40) + pfad("M560 130L510 176L590 172Z", CREME) + wort("Listen!", 679, 148, 78, ROT)
    # Handpuppe: Fuchs? nein, ein Frosch an der Hand
    G_, GD = "#6DB84E", "#4A9438"; X, Y = 440, 214
    o += pfad("M380 560L398 330H486L506 560Z", NACHT) + pfad("M456 330H486L506 560H466Z", NACHT_D) + rect(388, 316, 106, 26, CREME, 12)
    fr = pfad("M-56 116C-64 60 -40 30 0 30C40 30 64 60 56 116Z", G_) + pfad("M16 32C48 38 62 66 56 116H24C32 80 28 52 16 32Z", GD) + pfad("M-30 114C-34 74 -20 56 0 56C20 56 32 74 30 114Z", "#D8EFA8") + linie("M-48 64C-84 70 -100 44 -108 20", G_, 25) + linie("M48 64C84 72 104 60 118 40", GD, 25) + "".join(kreis(-108+a, 14+b, 9, G_) for a, b in ((-13, 0), (0, -9), (12, -2))) + "".join(kreis(120+a, 34+b, 9, GD) for a, b in ((-8, -8), (6, -10), (14, 2)))
    ko = pfad("M-84 -6C-84 -62 84 -62 84 -6C84 16 60 22 0 22C-60 22 -84 16 -84 -6Z", G_) + pfad("M30 -46C70 -40 84 -22 84 -6C84 12 66 20 24 22C50 4 50 -26 30 -46Z", GD) + kreis(-42, -52, 27, G_) + kreis(42, -52, 27, GD) + kreis(-42, -54, 18, "#FFF") + kreis(42, -54, 18, "#FFF") + kreis(-36, -54, 9, NACHT_D) + kreis(48, -54, 9, NACHT_D) + kreis(-39, -58, 3, "#FFF") + kreis(45, -58, 3, "#FFF") + pfad("M-78 0C-40 14 40 14 78 0C76 42 40 56 0 56C-40 56 -76 42 -78 0Z", "#7A2A3A") + pfad("M-44 40C-20 22 24 22 46 40C30 54 -30 54 -44 40Z", ROT_H) + pfad("M-80 10C-76 60 -40 72 0 72C40 72 76 60 80 10C72 46 40 56 0 56C-40 56 -72 46 -80 10Z", GD) + kreis(-8, -20, 3, "#2F6B26") + kreis(8, -20, 3, "#2F6B26")
    o += g(fr + g(ko, 0, -16, 1, -4) + pfad("M-34 50L0 62L-34 76ZM34 50L0 62L34 76Z", ROT) + kreis(0, 62, 8, ROT_D), X, Y, 1.02)
    # Kinder von hinten, Hände oben
    for x, y, s, a in ((170, 512, 1.08, (1, "blond", "zoepfe", (BLAU, BLAU_D), ((-74, -30, -70, 36), (80, -90, 66, -190)))), (322, 530, 1.08, (4, "schwarz", "locken", (GELB, GELB_D), ((-84, -90, -92, -186), (74, -30, 70, 36)))), (608, 530, 1.08, (2, "schwarz", "kopftuch", (ORANGE, ORANGE_D), ((-74, -30, -70, 36), (88, -88, 96, -184)))), (786, 512, 1.08, (0, "rot", "kurz", (GRUEN, GRUEN_D), ((-80, -90, -74, -188), (74, -30, 70, 36))))): o += ruecken(x, y, s, *a)
    return o

@bild("hoeren-sprechen", (40, 0, 560, 540))
def hoeren_sprechen():
    d, v = verlauf([(0, "#A9DDEB", 1), (1, "#F1FAF4", 1)]); o = d + rect(0, 0, B, H, v) + wolke(480, 70, 1) + wolke(150, 60, .7) + huegel(400, "#A9D98A", 26, .5) + huegel(450, "#7DBB66", 16, 2.2) + laubbaum(480, 440, .8, "#8CC98A", "#74B676", "#A5DBA0")
    # Schnur als Klangwelle
    P = "M"+"L".join(f"{x} {268+sin((x-312)/302*pi*6)*58*sin(max(0, min(1, (x-312)/302))*pi)+28*max(0, 1-(x-312)/110):.0f}" for x in range(312, 616, 3)); o += g(linie(P, F4, 7, 'opacity=".2"'), 4, 8) + linie(P, ROT, 7)
    dose = lambda f, d_: pfad("M-46 -36H40C50 -20 50 20 40 36H-46Z", METALL) + pfad("M-46 8H45C44 22 42 30 40 36H-46Z", METALL_D) + rect(-26, -37, 44, 74, f) + rect(-26, 8, 44, 29, d_) + ell(-46, 0, 11, 37, "#8D99A4") + ell(-46, 0, 7, 29, "#5D6975") + ell(41, 0, 8, 35, "#D9E0E4") + kreis(43, 0, 4, ROT_D)
    # links spricht ein Kind, rechts lauscht eins
    o += mensch(178, 474, 1.56, 3, "schwarz", "zoepfe", (GELB, GELB_D), ((-86, -30, -70, 40), (98, -52, 64, -92)), "offen", .8)
    o += g(dose(ROT, ROT_D), 264, 300, 1.04, -4) + "".join(linie(f"M{252+i*2} {284+i*13}h26", HAUT[3][i % 2], 14) for i in range(4))
    o += mensch(780, 474, 1.56, 0, "blond", "kurz", (BLAU, BLAU_D), ((-108, -70, -90, -128), (86, -30, 70, 40)), "lacht", -.6) + augen_zu(780-0, 474, 1.56, 0, "blond").replace("translate(780", "translate(772")
    o += g(dose(GRUEN, GRUEN_D), 656, 262, -1.04, -4) + "".join(linie(f"M{640+i*2} {244+i*13}h26", HAUT[0][i % 2], 14) for i in range(4))
    # Marienkäfer balanciert auf der Schnur
    return o + g(ell(0, 0, 20, 14, ROT) + pfad("M-20 4C-10 18 14 16 20 2Z", ROT_D) + kreis(18, -4, 9, NACHT) + kreis(21, -6, 2, "#FFF") + "".join(kreis(a, b, 3.4, NACHT) for a, b in ((-9, -4), (3, -6), (-2, 5))) + linie("M-10 12v8M0 13v8M10 12v8", NACHT, 3), 470, 206, 1) + "".join(blume(x, 536, h_, .7, f) for x, h_, f in ((400, 80, ROT), (470, 60, CREME), (560, 84, "#D8719F")))

@bild("sprache-entdecken", (335, 0, 560, 540))
def sprache():
    o = rect(0, 0, B, H, "#8FCAD9") + pfad("M0 0H600L340 540H0Z", "#9FD5E2") + ell(480, 500, 520, 120, "#7FBCCC")
    def stein(x, y, t, b, f, d_, h_=112, s=1): return g(rect(10, 14, b, h_, F4, 14, 'opacity=".22"') + rect(0, 10, b, h_, d_, 14) + rect(0, 0, b, h_, f, 14) + rect(8, 7, b-16, 9, "#FFFFFF", 4, 'opacity=".35"') + wort(t, b/2, h_*.66, 78, "#FFFDF6"), x, y, s)
    # oben: ein Hund, Baustein dog
    o += g(hund(-6), 176, 232, 1) + stein(76, 262, "dog", 204, BLAU, BLAU_D)
    # Pfeil aus Punkten zur Lupe
    o += "".join(kreis(312+i*24, 306-(0, 7, 10, 7)[i], 6, CREME) for i in range(4))
    # Lupe mit zwei Hunden und dog + s
    X, Y, R = 596, 232, 190
    o += f'<circle cx="{X+12}" cy="{Y+18}" r="{R+8}" fill="none" stroke="{F4}" stroke-width="26" opacity=".22"/>' + g(rect(R+10, -20, 220, 50, F4, 22), X+12, Y+18, 1, 46, 'opacity=".22"')
    o += in_form(kreis(X, Y, R, "#000"), rect(X-R, Y-R, 2*R, 2*R, "#EAF8FB") + kreis(X, Y-50, 120, "#FFF6D8") + g(hund(-7), X-72, Y+32, .82) + g(hund(7), X+72, Y+32, -.82) + stein(X-158, Y+46, "dog", 204, BLAU, BLAU_D) + stein(X+54, Y+46, "s", 92, ROT, ROT_D) + pfad(f"M{X-190} {Y+20}L{X-20} {Y-200}H{X+40}L{X-170} {Y+90}Z", "#FFFFFF", 'opacity=".22"'))
    o += g(rect(R+4, -13, 44, 26, METALL_D) + rect(R+40, -24, 200, 48, ROT, 20) + rect(R+40, 3, 200, 21, ROT_D, 10), X, Y, 1, 46) + f'<circle cx="{X}" cy="{Y}" r="{R+5}" fill="none" stroke="{GELB_D}" stroke-width="24"/><circle cx="{X-2}" cy="{Y-2}" r="{R+7}" fill="none" stroke="{GELB}" stroke-width="14"/>'
    # weitere Bausteine warten
    return o + g(stein(0, 0, "cat", 190, GRUEN, GRUEN_D), 60, 414, .82, -4) + g(stein(0, 0, "s", 92, ROT, ROT_D), 262, 420, .82, 7) + g(stein(0, 0, "red", 196, ORANGE, ORANGE_D), 414, 446, .7, 4) + licht(200, -90, a=.18)
