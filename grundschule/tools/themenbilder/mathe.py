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
