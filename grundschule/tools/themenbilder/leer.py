"""Gegenstände für die leeren Seiten (Merkliste, Tafel ohne Klasse): bilder/leer/<teil>.svg
  python3 tools/themenbilder/leer.py
Schreibt je Teil ein SVG und die Maße in js/leer-szene.js (TEILE). Zusammengesetzt wird die Szene dort, passend zur Breite.
box = (links, oben, Breite, Höhe) um den Ankerpunkt (0, 0); der Anker steht auf dem Boden oder am Haken. Kein Hintergrund: Die Seite selbst ist die Wand, auch im dunklen Design."""
import re, sys, types
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
import kit
from kit import *
sys.modules.setdefault("bauen", types.SimpleNamespace(bild=lambda *a, **k: (lambda f: f)))
from gestalten_a import losstab, fuchs, frosch, eule, baer
TEILE = {}
def teil(name, *box):
    def deko(f): TEILE[name] = (f, box); return f
    return deko
def poly(p, f, e=""): return pfad("M" + "L".join(f"{r_(float(x))} {r_(float(y))}" for x, y in p) + "Z", f, e)

# ---------- Merkliste ----------
@teil("buecher", -4, -136, 210, 190)
def buecher_links():
    o = buecher(0, 0, ((34, 118, ROT, ROT_D), (26, 102, CREME, SAND), (42, 130, BLAU, BLAU_D), (30, 110, TUERKIS, TUERKIS_D)))
    o += g(rect(-32, -108, 32, 108, GELB, 4) + rect(-10, -108, 10, 108, GELB_D, 4) + rect(-32, -86, 32, 10, GELB_D), 198, -1, 1, -14)
    return o + pfad("M75 -2H93V52L84 42L75 52Z", ROT) + rect(86, -2, 7, 44, ROT_D)   # Lesezeichen hängt über die Regalkante

@teil("wurm", -122, -328, 244, 330)
def wurm():
    """Bücherwurm auf einem Stapel; darunter gezeichnet mit dem Loch bei (664, 374)"""
    st = ""
    for i, (b, f, f2) in enumerate(((236, BLAU_D, NACHT), (206, GRUEN_D, "#1B5A46"), (222, ROT, ROT_D))):
        y = -34*(i+1); st += rect(-b/2, y, b, 34, f, 6) + rect(-b/2+14, y+6, b-14, 22, CREME, 3) + linie(f"M{-b/2+26} {y+14}H{b/2-8}M{-b/2+26} {y+21}H{b/2-8}", "#E3D5BC", 2.5) + rect(-b/2, y+27, b, 7, f2, 3)
    o = ""
    pts = [(664, 366), (676, 336), (686, 304), (684, 270), (668, 238), (650, 206)]
    wurm = ""
    for i, (x, y) in enumerate(pts):
        r = 37 - i*.6; f = GRUEN if i % 2 else "#58B97F"
        wurm += kreis(x, y, r, f) + in_form(kreis(x, y, r, "#000"), ell(x+30, y+10, 28, 46, GRUEN_D, 0, 'opacity=".55"'))
    o += in_form(rect(560, 0, 260, 374, "#000") + ell(664, 374, 50, 13, "#000"), wurm)
    kx, ky = 634, 170
    o += linie(f"M{kx-22} {ky-50}Q{kx-34} {ky-84} {kx-54} {ky-86}M{kx+20} {ky-50}Q{kx+30} {ky-86} {kx+50} {ky-90}", GRUEN_D, 7) + kreis(kx-56, ky-87, 11, GELB) + kreis(kx+52, ky-91, 11, GELB)
    kopf = ell(kx, ky, 66, 60, "#63C48A"); o += kopf + in_form(kopf, ell(kx+58, ky+18, 42, 74, GRUEN, 14)) + ell(kx-34, ky-34, 16, 9, "#B9EBCB", -32)
    for s_ in (-1, 1): o += f'<circle cx="{kx-6+s_*27}" cy="{ky-4}" r="23" fill="#FFFFFF" stroke="{NACHT}" stroke-width="6.5"/>' + kreis(kx-12+s_*26, ky+3, 9.5, "#2A2230") + kreis(kx-15+s_*26, ky-1, 3.2, "#fff")
    o += linie(f"M{kx-10} {ky-6}H{kx-2}M{kx+44} {ky-6}L{kx+60} {ky-12}", NACHT, 6) + pfad(f"M{kx-22} {ky+28}Q{kx-4} {ky+34} {kx+14} {ky+27}Q{kx-2} {ky+52} {kx-22} {ky+28}Z", "#7A2A2E") + ell(kx-50, ky+24, 9, 6, ROT_H, 0, 'opacity=".6"') + ell(kx+40, ky+24, 9, 6, ROT_H, 0, 'opacity=".6"')
    # kleines Lesezeichen, das der Wurm bereithält
    lz = "M-26 -40H26V40L0 20L-26 40Z"
    o += linie("M676 282Q600 300 584 262", "#58B97F", 17) + g(pfad(lz, GELB) + in_form(pfad(lz, "#000"), rect(6, -50, 40, 100, GELB_D)) + rect(-26, -40, 52, 9, GELB_H), 566, 262, 1, -12) + kreis(586, 266, 13, "#63C48A")
    return st + g(in_form(rect(400, 0, 500, 366, "#000"), o), 12-664*.72, -102-366*.72, .72)

@teil("pflanze", -96, -172, 192, 180)
def pflanze():
    o = schatten(0, 1, 50, 5) + "".join(blatt(0, -58, l, 15, w) for w, l in ((-160, 62), (-20, 64), (-138, 84), (-42, 86), (-112, 92), (-68, 94), (-90, 102)))
    return o + halb(poly(((-38, -62), (38, -62), (28, 0), (-28, 0)), GELB), 2) + rect(-44, -70, 88, 16, GELB_H, 5) + rect(0, -70, 44, 16, GELB, 5)

# ---------- Klassenliste: Garderobe ----------
def jacke(f, d):
    k = "M0 -4C-30 0 -40 16 -46 50L-62 142C-62 152 -40 156 -36 148L-32 110V178C-14 186 14 186 32 178V110L36 148C40 156 62 152 62 142L46 50C40 16 30 0 0 -4Z"
    return g(pfad(k, "#7A4A10", 'opacity=".18"'), 9, 8) + pfad(k, f) + in_form(pfad(k, "#000"), pfad("M8 -10V190H80V-10Z", d)) + linie("M0 26V178", CREME, 4.5) + pfad("M-22 4Q0 40 22 4Q0 -16 -22 4Z", d) + rect(-27, 118, 18, 6, d, 3) + rect(12, 118, 18, 6, f, 3)
@teil("jacke", -64, -10, 134, 200)
def jacke_blau(): return g(jacke(BLAU, BLAU_D), 0, 0, .95)
@teil("ranzen", -58, -26, 126, 172)
def ranzen():
    rz = linie("M-26 6Q0 -34 26 6", ROT_D, 9)
    rk = rect(-52, 4, 104, 122, ROT, 24); rz += g(rk.replace(ROT, "#7A4A10"), 9, 8, 1, 0, 'opacity=".18"') + rk + in_form(rk, rect(16, 0, 50, 140, ROT_D))
    rz += pfad("M-52 26C-52 10 -40 4 -28 4H28C40 4 52 10 52 26V58C20 74 -20 74 -52 58Z", ROT_H) + in_form(pfad("M-52 26C-52 10 -40 4 -28 4H28C40 4 52 10 52 26V58C20 74 -20 74 -52 58Z", "#000"), rect(16, 0, 50, 90, ROT)) + rect(-10, 56, 20, 26, GELB, 5) + rect(-34, 86, 68, 28, ROT_D, 9) + rect(-46, 34, 10, 14, "#FFF9E0", 3) + rect(36, 34, 10, 14, "#FFF9E0", 3)
    return g(rz, 0, 4, 1.05)
@teil("muetze", -54, -32, 108, 90)
def muetze():
    mu = pfad("M-44 40C-46 -22 46 -22 44 40Z", TUERKIS) + in_form(pfad("M-44 40C-46 -22 46 -22 44 40Z", "#000"), rect(12, -20, 40, 70, TUERKIS_D)) + "".join(rect(a, -12, 7, 50, CREME, 3, 'opacity=".45"') for a in (-26, -4, 18)) + rect(-50, 32, 100, 22, CREME, 10) + rect(12, 32, 38, 22, SAND, 10) + kreis(0, -14, 15, CREME)
    return mu
def stiefel(f, d): 
    k = "M-20 -78H18V-26C18 -20 46 -18 48 0H-20Z"; return pfad(k, f) + in_form(pfad(k, "#000"), pfad("M6 -80H60V10H-6V-22C6 -24 6 -40 6 -80Z", d)) + rect(-23, -82, 44, 11, d, 4) + rect(-22, -6, 72, 9, NACHT, 4)
MAUS = kreis(-15, -24, 13, "#A9A3AE") + kreis(15, -24, 13, "#8F8896") + kreis(-15, -24, 7, ROT_H) + kreis(15, -24, 7, ROT_H) + ell(0, -4, 21, 20, "#B9B3BD") + kreis(-8, -7, 3.4, NACHT) + kreis(8, -7, 3.4, NACHT) + ell(0, 3, 4, 3, ROT) + linie("M-10 5L-26 2M-10 8L-25 11M10 5L26 2M10 8L25 11", "#8F8896", 2)
@teil("stiefel", -50, -122, 160, 134)
def stiefel_mit_maus(): return schatten(30, 2, 78, 7) + g(stiefel(GELB_D, "#C27F12"), 46, 0, .95) + g(MAUS, -1, -82, .92) + g(stiefel(GELB, GELB_D), 0, 0, .95)
def schuh(f, d): return pfad("M-34 -30C-28 -24 -16 -26 -10 -34L22 -16C40 -12 44 -8 44 2H-36C-38 -8 -38 -20 -34 -30Z", f) + pfad("M8 -24L22 -16C40 -12 44 -8 44 2H16Z", d) + rect(-38, -2, 84, 9, "#FFFDF6", 4) + linie("M-4 -28L4 -34M6 -22L14 -28", "#FFFDF6", 4)
def paar(f, f2): return g(schuh(f, f2), -22, -6, .9) + g(schuh(f, f2), 22, 0, .9)
@teil("schuhe-lila", -60, -42, 126, 52)
def schuhe_lila(): return paar(LILA, LILA_D)
@teil("schuhe-gruen", -60, -42, 126, 52)
def schuhe_gruen(): return paar(GRUEN, GRUEN_D)

# ---------- Gruppen: vier Becher mit Losstäben ----------
def becher(f, f2, tier, staebe=()):
    k = "M-60 -112C-40 -92 40 -92 60 -112L48 -8C30 6 -30 6 -48 -8Z"
    o = schatten(6, 2, 66, 8) + ell(0, -112, 60, 15, f2) + ell(0, -112, 50, 10, "#5F3522") + "".join(losstab(x, -18, w, tier, f, f2, l, .9) for x, w, l in staebe)
    return o + pfad(k, f) + in_form(pfad(k, "#000"), rect(20, -130, 60, 150, f2) + rect(-46, -92, 10, 84, "#FFFFFF", 5, 'opacity=".3"')) + kreis(0, -46, 34, CREME) + tier(0, -44, .86)
@teil("becher-fuchs", -90, -208, 164, 220)
def becher_fuchs(): return becher(ROT, ROT_D, fuchs, ((-14, -12, 165),))
@teil("becher-eule", -66, -130, 140, 142)
def becher_eule(): return becher(BLAU, BLAU_D, eule)
@teil("becher-baer", -66, -204, 146, 216)
def becher_baer(): return becher(GELB, GELB_D, baer, ((12, 9, 158),))
@teil("becher-frosch", -100, -214, 200, 226)
def becher_frosch(): return becher(GRUEN, GRUEN_D, frosch, ((-18, -15, 180), (18, 15, 180)))
@teil("becher-frosch-schmal", -66, -214, 140, 226)
def becher_frosch_schmal(): return becher(GRUEN, GRUEN_D, frosch, ((-6, -5, 176),))
@teil("eulenstab", -112, -56, 230, 90)
def eulenstab(): return schatten(0, 20, 110, 7) + losstab(-92, 8, 84, lambda x, y: g(eule(0, 0), x, y, 1, -72), BLAU, BLAU_D, 178, .9)

# ---------- Namen ziehen ----------
@teil("hut", -236, -440, 472, 460)
def hut():
    """Hase im Zylinder; gezeichnet um die Mitte (480, 484)"""
    o = ell(480, 486, 230, 15, "#1B2440", 0, 'opacity=".12"')
    # Hase hinter der Krempe
    fell, fd = "#FFF8EC", "#E8D6C6"
    hase = pfad("M-44 -60C-74 -130 -72 -196 -46 -200C-20 -202 -12 -130 -14 -70Z", fell) + pfad("M-42 -78C-60 -130 -58 -178 -46 -180C-32 -180 -26 -130 -24 -80Z", ROT_H, 'opacity=".75"')
    hase += g(pfad("M44 -60C74 -130 72 -196 46 -200C20 -202 12 -130 14 -70Z", fd) + pfad("M42 -78C60 -130 58 -178 46 -180C32 -180 26 -130 24 -80Z", ROT_H, 'opacity=".75"'), 6, 2, 1, 9)
    hase += ell(0, -14, 68, 66, fell) + in_form(ell(0, -14, 68, 66, "#000"), ell(66, 0, 42, 84, fd)) + ell(-24, -26, 8, 11, "#2A2230") + ell(24, -26, 8, 11, "#2A2230") + kreis(-27, -30, 3, "#fff") + kreis(21, -30, 3, "#fff") + ell(0, -4, 9, 6.5, ROT) + linie("M0 2V10M0 10Q-10 20 -18 12M0 10Q10 20 18 12", "#B98A78", 4) + ell(-42, -2, 12, 8, ROT_H, 0, 'opacity=".5"') + ell(42, -2, 12, 8, ROT_H, 0, 'opacity=".5"')
    zyl = "M352 300C360 330 372 400 372 470C400 492 560 492 588 470C588 400 600 330 608 300Z"
    o += ell(480, 296, 176, 34, NACHT_D) + ell(480, 292, 176, 32, "#33488A") + ell(480, 294, 128, 21, "#0F1A3A")
    o += in_form(rect(300, 0, 400, 296, "#000") + ell(480, 294, 128, 21, "#000"), g(hase, 480, 268, .98))
    # vorderer Teil des Hutes verdeckt den Hasen
    o += pfad(zyl, "#2C4080") + in_form(pfad(zyl, "#000"), rect(500, 280, 140, 220, NACHT_D) + rect(384, 300, 16, 190, "#FFFFFF", 8, 'opacity=".16"') + pfad("M340 392C400 424 560 424 620 392V442C560 470 400 470 340 442Z", ROT) + pfad("M500 412C550 408 600 400 620 392V442C590 456 540 464 500 465Z", ROT_D))
    o += pfad("M304 292C304 340 656 340 656 292C656 312 580 316 480 316C380 316 304 312 304 292Z", "#3F58A4") + pfad("M500 328C600 326 656 312 656 292C652 310 580 316 500 316Z", "#22366B")
    o += ell(440, 300, 17, 13, fell) + ell(524, 300, 17, 13, fd) + linie("M435 296V304M444 296V304M519 296V304M528 296V304", "#D9BFAE", 3)
    return g(o, -480, -484)

# ---------- Sitzplan, Tagesplan ----------
@teil("flieger", -4, -30, 100, 76)
def flieger(): return g(poly(((0, 0), (88, -14), (22, 22)), "#DCE8FB") + poly(((22, 22), (88, -14), (12, 40)), BLAU_H) + poly(((22, 22), (88, -14), (32, 32)), BLAU), 0, 0, 1, -8)
@teil("spatz", -34, -48, 74, 56)
def spatz(): return g(linie("M-5 -4V3M5 -4V3", BRAUN_D, 3) + pfad("M16 -18L42 -8L38 -18L18 -30Z", BRAUN_D) + ell(0, -20, 22, 17, "#B07A4C", 12) + ell(-5, -15, 14, 11, CREME, 12) + kreis(-13, -36, 13, "#B07A4C") + pfad("M-25 -39C-22 -52 -4 -52 0 -38Z", BRAUN) + kreis(-17, -37, 2.6, NACHT) + poly(((-25, -37), (-35, -33), (-24, -31)), GELB_D) + ell(10, -22, 14, 8, BRAUN, 18), 0, 0, .85)

def main():
    ziel = kit.GS / "bilder" / "leer"; ziel.mkdir(parents=True, exist_ok=True); zeilen = []
    for n, (f, (x, y, b, h)) in TEILE.items():
        kit._n[0] = 0; i = f()
        (ziel / f"{n}.svg").write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x} {y} {b} {h}" width="{b}" height="{h}">{i}</svg>', encoding="utf-8")
        zeilen.append(f'    "{n}": [{x}, {y}, {b}, {h}],'); print(f"{n}: {len(i)/1024:.1f} KB")
    js = kit.GS / "js" / "leer-szene.js"; t = js.read_text(encoding="utf-8")
    neu, k = re.subn(r"(const TEILE = \{\n)[^}]*(  \};)", lambda m: m[1] + "\n".join(zeilen) + "\n" + m[2], t); assert k == 1, "TEILE fehlt in js/leer-szene.js"
    js.write_text(neu, encoding="utf-8")

if __name__ == "__main__": main()
