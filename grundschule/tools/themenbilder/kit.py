"""Zeichenhelfer für die Themenbilder (Stilregeln: plan/THEMENBILDER.md).

Alles gibt SVG-Text zurück, Bilder entstehen durch Aneinanderhängen: hinten zuerst, vorn zuletzt.
Zeichenfläche 960 × 540, das Licht kommt immer von links oben. Keine Umrisse, keine <text>-Elemente."""
import math, random
from pathlib import Path
from math import sin, cos, pi

GS = Path(__file__).resolve().parent.parent.parent
B, H = 960, 540

# ---------- Farben ----------
CREME, SAND = "#FFF3DC", "#F4E2C0"
ROT, ROT_D, ROT_H = "#E9553D", "#C63E2C", "#F58A72"
GELB, GELB_D, GELB_H = "#F9BC3C", "#E29A1E", "#FFE3A3"
ORANGE, ORANGE_D = "#F58A2C", "#DD6C17"
GRUEN, GRUEN_D, GRUEN_H = "#3FA36C", "#24745A", "#8FD3AE"
BLAU, BLAU_D, BLAU_H = "#5C8BE4", "#3B5FB8", "#A3C4FB"
NACHT, NACHT_D = "#22366B", "#182850"
LILA, LILA_D, LILA_H = "#6A4C98", "#3B2B63", "#B9A2DC"
TUERKIS, TUERKIS_D = "#2C8C8C", "#1F6A6E"
HOLZ, HOLZ_D, HOLZ_H = "#C28449", "#A5672F", "#F1C88F"
BRAUN, BRAUN_D = "#8A5030", "#5F3522"
ERDE, ERDE_D, ERDE_H = "#7B4A32", "#633824", "#96603F"
METALL, METALL_D = "#E9EDF0", "#C3CCD3"
# je Fach: Himmel/Wand hell, Grundton, Boden, tief (Grundton trägt das Bild, die Dingfarben oben kommen dazu)
FACH = {
    "mathe":          ("#A3C4FB", "#8FB6F8", "#5C8BE4", "#2F4A8C"),
    "deutsch":        ("#FFCBBD", "#FFB9A8", "#E9705A", "#9C3A35"),
    "sachunterricht": ("#BDEAD1", "#8FD3AE", "#58B589", "#1D5B4B"),
    "schulgarten":    ("#E7EFA9", "#C6DB7A", "#9CC04E", "#4C6B1F"),
    "werken":         ("#F6D7B3", "#F2CBA0", "#D59A64", "#7A4726"),
}
HAUT = [("#F7CFB0", "#E8B08C"), ("#EDB98F", "#D79A6E"), ("#C98B5E", "#AD7147"), ("#8F5B3C", "#744629"), ("#6B4230", "#523022")]
HAAR = {"blond": ("#F0C36A", "#D9A244"), "braun": ("#7A4A2E", "#5C351F"), "schwarz": ("#2E2730", "#1C171E"), "rot": ("#D0693A", "#AD4F27"), "grau": ("#D9D6D2", "#B9B4AF")}

# ---------- Grundformen ----------
_n = [0]
def neu_id(): _n[0] += 1; return f"k{_n[0]}"
def r_(x): return f"{x:.1f}".rstrip("0").rstrip(".") if isinstance(x, float) else str(x)
def rect(x, y, w, h, f, r=0, e=""): return f'<rect x="{r_(x)}" y="{r_(y)}" width="{r_(w)}" height="{r_(h)}"{f" rx={chr(34)}{r_(r)}{chr(34)}" if r else ""} fill="{f}" {e}/>'
def kreis(x, y, r, f, e=""): return f'<circle cx="{r_(x)}" cy="{r_(y)}" r="{r_(r)}" fill="{f}" {e}/>'
def ell(x, y, a, b, f, w=0, e=""): return f'<ellipse cx="{r_(x)}" cy="{r_(y)}" rx="{r_(a)}" ry="{r_(b)}" fill="{f}"' + (f' transform="rotate({r_(w)} {r_(x)} {r_(y)})"' if w else "") + f" {e}/>"
def pfad(d, f, e=""): return f'<path d="{d}" fill="{f}" {e}/>'
def linie(d, f, w, e=""): return f'<path d="{d}" fill="none" stroke="{f}" stroke-width="{r_(w)}" stroke-linecap="round" stroke-linejoin="round" {e}/>'
def g(inhalt, x=0, y=0, s=1, w=0, e=""):
    """Gruppe: verschieben, vergrößern (s, negativ spiegelt waagerecht), drehen"""
    t = f"translate({r_(x)} {r_(y)})" + (f" rotate({r_(w)})" if w else "") + (f" scale({s} {abs(s)})" if s != 1 else "")
    return f'<g transform="{t}" {e}>{inhalt}</g>'
def in_form(form, inhalt):
    """inhalt nur innerhalb von form (eine Form als SVG-Text) – für Schattenseiten, Muster, Glanz"""
    i = neu_id(); return f'<clipPath id="{i}">{form}</clipPath><g clip-path="url(#{i})">{inhalt}</g>'
def verlauf(farben, winkel="senkrecht"):
    """(defs, fill) weicher Verlauf; farben = [(0, "#..", 1), (1, "#..", .5)] mit Deckkraft. Nur für Himmel, Licht, Wasser."""
    i = neu_id(); xy = {"senkrecht": 'x1="0" y1="0" x2="0" y2="1"', "waagerecht": 'x1="0" y1="0" x2="1" y2="0"', "schraeg": 'x1="0" y1="0" x2="1" y2="1"'}[winkel]
    return f'<linearGradient id="{i}" {xy}>' + "".join(f'<stop offset="{o}" stop-color="{c}" stop-opacity="{a}"/>' for o, c, a in farben) + "</linearGradient>", f"url(#{i})"
def schein(x, y, r, f, a=.75):
    """weicher Lichtschein"""
    i = neu_id(); return f'<radialGradient id="{i}"><stop offset="0" stop-color="{f}" stop-opacity="{a}"/><stop offset="1" stop-color="{f}" stop-opacity="0"/></radialGradient>' + kreis(x, y, r, f"url(#{i})")
def licht(x=0, y=0, f="#FFF6D8", a=.38, breit=300, lang=760, w=28):
    """Lichtbahn aus einem Fenster, von (x, y) schräg nach rechts unten"""
    d, v = verlauf([(0, f, a), (1, f, 0)]); return d + g(pfad(f"M0 0H{breit}L{breit*1.5} {lang}H{-breit*.1}Z", v), x, y, 1, -w)
def schatten(x, y, a, b=None, f="#1B2440", deck=.18): return ell(x, y, a, b or a * .14, f, 0, f'opacity="{deck}"')
def halb(form, x, f="#1B2440", deck=.14):
    """rechte Hälfte von form (ab x) abdunkeln: die Schattenseite"""
    return form + in_form(form, rect(x, -600, 2000, 2000, f, 0, f'opacity="{deck}"'))

# ---------- Buchstaben und Ziffern als Pfade (Nunito 800) ----------
_F = {}
def _schrift():
    if not _F:
        from fontTools.ttLib import TTFont
        f = TTFont(GS / "fonts" / "nunito-latin-800-normal.woff2"); _F.update(g=f.getGlyphSet(), c=f.getBestCmap(), u=f["head"].unitsPerEm)
    return _F
def wort(t, x, y, gr, f, anker="mitte"):
    """Wort oder Zahl als Pfad, y = Grundlinie, gr = Schriftgröße. Sparsam: Karten sind klein, ab 90 aufwärts lesbar."""
    from fontTools.pens.svgPathPen import SVGPathPen
    from fontTools.pens.transformPen import TransformPen
    s = _schrift(); k = gr / s["u"]; br = [s["g"][s["c"][ord(c)]].width * k for c in t]; x -= {"links": 0, "mitte": sum(br) / 2, "rechts": sum(br)}[anker]; d = ""
    for c, b in zip(t, br):
        p = SVGPathPen(s["g"], ntos=lambda v: r_(round(v, 1))); s["g"][s["c"][ord(c)]].draw(TransformPen(p, (k, 0, 0, -k, x, y))); d += p.getCommands(); x += b
    return pfad(d, f)

# ---------- Landschaft ----------
def huegel(y, f, hub=40, start=0, unten=H):
    """sanfte Hügelkante über die ganze Breite"""
    s = start; p = [(x, y - hub * sin((x / B) * pi * 1.6 + s)) for x in range(-40, 1041, 180)]
    d = f"M-40 {unten + 10}L{p[0][0]} {r_(p[0][1])}"
    for (x0, y0), (x1, y1) in zip(p, p[1:]): d += f"C{x0+90} {r_(y0)} {x1-90} {r_(y1)} {x1} {r_(y1)}"
    return pfad(d + f"V{unten + 10}Z", f)
def sonne(x, y, r=60, f="#FFC94F"): return schein(x, y, r * 3.2, "#FFF0B8", .8) + kreis(x, y, r, f)
def wolke(x, y, s=1, f="#FFFFFF", deck=.9): return g(f'<g opacity="{deck}">' + "".join(kreis(a, b, c, f) for a, b, c in ((-52, 0, 26), (-20, -18, 36), (22, -10, 30), (54, 6, 20))) + rect(-78, 0, 152, 26, f, 13) + "</g>", x, y, s)
def blatt(x, y, l, b, w, f=GRUEN, f2=GRUEN_D):
    """Blatt ab Stielansatz (x, y), Länge l, halbe Breite b, Winkel w (0 = nach rechts, -90 = nach oben)"""
    s = pfad(f"M0 0C{r_(l*.25)} {-b} {r_(l*.75)} {-b} {l} 0C{r_(l*.75)} {b} {r_(l*.25)} {b} 0 0Z", f)
    if f2: s += pfad(f"M0 0C{r_(l*.25)} {b} {r_(l*.75)} {b} {l} 0Z", f2)
    return g(s, x, y, 1, w)
def tanne(x, y, s=1, f=GRUEN, f2=GRUEN_D):
    d = "M0 -170L30 -112H18L46 -64H30L62 -14H-62L-30 -64H-46L-18 -112H-30Z"
    return g(rect(-8, -16, 16, 22, BRAUN_D) + pfad(d, f) + in_form(pfad(d, f), rect(0, -200, 90, 220, f2)), x, y, s)
def laubbaum(x, y, s=1, f=GRUEN, f2=GRUEN_D, fh="#63BD86"):
    k = "".join(kreis(a, b, c, f) for a, b, c in ((0, -150, 52), (-44, -112, 44), (44, -112, 44), (0, -98, 50)))
    form = "".join(kreis(a, b, c, "#000") for a, b, c in ((0, -150, 52), (-44, -112, 44), (44, -112, 44), (0, -98, 50)))
    return g(pfad("M-10 0C-6 -30 -8 -60 -6 -90H8C8 -60 8 -30 14 0Z", BRAUN) + pfad("M4 -90H8C8 -60 8 -30 14 0H4Z", BRAUN_D) + k + in_form(form, ell(62, -86, 70, 92, f2, 14) + ell(-34, -160, 26, 14, fh, -30)), x, y, s)
def busch(x, y, s=1, f=GRUEN, f2=GRUEN_D):
    ks = ((-46, -26, 32), (0, -42, 42), (46, -26, 32)); form = "".join(kreis(a, b, c, "#000") for a, b, c in ks) + rect(-76, -28, 152, 28, "#000", 14)
    return g(form.replace("#000", f) + in_form(form, ell(56, -8, 62, 46, f2)), x, y, s)
def gras(x, y, s=1, f=GRUEN_D): return g("".join(pfad(f"M{a-5} 0Q{a+b*.3} {-h*.6} {a+b} {-h}Q{a+b*.5+4} {-h*.5} {a+5} 0Z", f) for a, b, h in ((-22, -14, 34), (-10, -4, 48), (2, 4, 56), (14, 12, 40), (24, 20, 28))), x, y, s)
def blume(x, y, h=120, s=1, f=ROT, mitte=GELB, n=6, neig=0):
    """Blüte auf Stängel, Fuß bei (x, y)"""
    bl = "".join(ell(cos(2*pi*i/n)*19, sin(2*pi*i/n)*19, 15, 11, f, 360*i/n) for i in range(n))
    return g(linie(f"M0 0Q{r_(neig*.2)} {-h*.5} {neig} {-h}", GRUEN_D, 7) + blatt(neig*.1, -h*.35, 40, 11, -35) + blatt(neig*.08, -h*.28, 36, 10, -148) + g(bl + kreis(0, 0, 12, mitte), neig, -h), x, y, s)
def koerner(f, n=26, x0=0, x1=B, y0=340, y1=530, saat=1, r=(4, 10)):
    """verstreute Körner: Erde, Späne, Krümel"""
    z = random.Random(saat); f = [f] if isinstance(f, str) else f
    return "".join(ell(z.randint(x0, x1), z.randint(y0, y1), z.randint(*r), r[0], f[i % len(f)], z.randint(0, 180)) for i in range(n))
def sterne(n=14, y1=260, saat=2, f="#FFE9C4"):
    z = random.Random(saat); return "".join(kreis(z.randint(20, 940), z.randint(16, y1), z.choice((2.5, 3, 4, 5)), f) for _ in range(n))

# ---------- Dinge ----------
def buch(x, y, s=1, f=ROT, f2=ROT_D, w=0):
    """aufgeschlagenes Buch von vorn, Mitte unten bei (x, y)"""
    return g(pfad("M-176 -96L0 -78L176 -96V6L0 26L-176 6Z", f2) + pfad("M-176 -96L0 -78V26L-176 6Z", f)
        + pfad("M0 -84C-50 -122 -120 -120 -164 -108V-6C-116 -18 -48 -16 0 14Z", "#FFFDF6") + pfad("M0 -84C50 -122 120 -120 164 -108V-6C116 -18 48 -16 0 14Z", "#F1E6D2")
        + "".join(linie(f"M-142 {-86+q*22}C-106 {-94+q*22} -62 {-90+q*22} -26 {-70+q*22}", "#E3D5BC", 5) + linie(f"M142 {-86+q*22}C106 {-94+q*22} 62 {-90+q*22} 26 {-70+q*22}", "#D9C8AB", 5) for q in range(3)), x, y, s, w)
def buecher(x, y, liste=((52, 210, NACHT, NACHT_D), (74, 240, CREME, SAND), (54, 268, GELB, GELB_D))):
    """stehende Bücher auf einem Brett, linke untere Ecke (x, y): (Breite, Höhe, Farbe, Schattenfarbe)"""
    o = ""
    for w, h, f, d in liste: o += rect(x, y-h, w, h, f, 5) + rect(x+w*.72, y-h, w*.28, h, d, 5) + rect(x, y-h+26, w, 12, d) + rect(x, y-46, w, 12, d); x += w + 3
    return o
def stift(x, y, l=220, w=-45, f=GELB, f2=GELB_D):
    """Bleistift, Spitze bei (x, y), w = Richtung vom Spitzenende weg"""
    return g(pfad("M0 0L38 -17V17Z", HOLZ_H) + pfad("M0 0L38 0V17Z", "#DDA968") + pfad("M0 0L14 -6.300V6.300Z", NACHT) + rect(38, -17, l-70, 34, f) + rect(38, 5, l-70, 12, f2) + rect(l-32, -17, 14, 34, METALL_D) + rect(l-18, -17, 24, 34, ROT_H, 8), x, y, 1, w)
def sprechblase(x, y, b, h, f=CREME, seite="links"):
    s = -1 if seite == "links" else 1
    return rect(x, y, b, h, f, min(b, h)*.3) + pfad(f"M{x+b/2+s*b*.18} {y+h-8}L{x+b/2+s*b*.34} {y+h+34}L{x+b/2+s*b*.02} {y+h-8}Z", f)
def tisch(y, f=HOLZ, f2=HOLZ_D, vorn=None): return rect(0, y, B, H-y, f) + rect(0, y, B, 14, f2) + (vorn or "")

# ---------- Menschen ----------
def mensch(x, y, s=1, haut=1, haar="braun", frisur="kurz", kleid=(ROT, ROT_D), arme=None, mund="lacht", blick=0, hose=None, brille=None, tuch=(TUERKIS, TUERKIS_D), kind=True, neig=0):
    """Mensch von vorn. (x, y) = Mitte Taille; Kopfoberkante rund 215 höher. hose=(f, f2) zeichnet Beine (Füße rund 170 tiefer), sonst Halbfigur bis y+70.
    haut 0–4, haar Schlüssel aus HAAR, frisur: kurz, lang, locken, dutt, zoepfe, bob, kopftuch, glatze, muetze
    arme = ((ex, ey, hx, hy), (ex, ey, hx, hy)) Ellbogen und Hand links/rechts relativ zu (x, y); None = hängen locker
    mund: lacht, offen, ruhig; blick −1…1 nach links/rechts; neig = Kopf neigen (Grad); kind=False: kleinerer Kopf, breitere Schultern"""
    h, hd = HAUT[haut]; k, kd = HAAR[haar]; f, fd = kleid; br = 58 if kind else 72
    arme = arme or ((-br-18, -36, -br-14, 30), (br+18, -36, br+14, 30)); o = ""
    if hose:
        a, b = hose
        o += pfad(f"M{-br+10} 20H{br-10}L{br-16} 150H8L0 60L-8 150H{-br+16}Z", a) + pfad(f"M0 20H{br-10}L{br-16} 150H8L0 60Z", b)
        o += pfad(f"M{-br+12} 148H-6V170H{-br-8}C{-br-8} 156 {-br+2} 150 {-br+12} 148Z", NACHT) + pfad(f"M{br-12} 148H6V170H{br+8}C{br+8} 156 {br-2} 150 {br-12} 148Z", NACHT_D)
    kopf = 1 if kind else .88
    if frisur == "lang": o += g(pfad("M-60 0C-66 -70 66 -70 60 0L64 78C40 92 -40 92 -64 78Z", kd), 0, -146, kopf)
    if frisur == "locken": o += g("".join(kreis(54*cos(t), 54*sin(t)*.98-8, 25, kd) for t in [pi*.86+i*pi*1.28/8 for i in range(9)]), 0, -146, kopf)
    if frisur == "dutt": o += kreis(0, -218*(.5+.5*kopf), 24, kd)
    if frisur == "zoepfe": o += g(ell(-66, 34, 17, 42, k, 14) + ell(66, 34, 17, 42, kd, -14) + kreis(-58, 0, 9, GELB) + kreis(58, 0, 9, GELB), 0, -146, kopf)
    unten = 34 if hose else 70
    rumpf = pfad(f"M{-br} -56C{-br+2} -88 -34 -94 0 -94C34 -94 {br-2} -88 {br} -56L{br-6} {unten}H{-br+6}Z", f)
    o += rumpf + in_form(rumpf, pfad(f"M18 -110C28 -50 20 0 26 {unten+4}H120V-110Z", fd))
    o += pfad("M-17 -112H17V-90C17 -78 -17 -78 -17 -90Z", hd)
    for i, (ex, ey, hx, hy) in enumerate(arme):
        sx = -br+12 if i == 0 else br-12; c = f if i == 0 else fd
        mx, my = ex+(hx-ex)*.55, ey+(hy-ey)*.55
        o += linie(f"M{r_(ex)} {r_(ey)}L{r_(hx)} {r_(hy)}", h if i == 0 else hd, 21) + kreis(hx, hy, 15, h if i == 0 else hd) + linie(f"M{sx} -60L{r_(ex)} {r_(ey)}L{r_(mx)} {r_(my)}", c, 31)
    # Kopf
    form = pfad("M-52 -10C-52 -76 52 -76 52 -10C52 30 28 54 0 54C-28 54 -52 30 -52 -10Z", h)
    q = kreis(-52, 4, 11, h) + kreis(52, 4, 11, hd) + form + in_form(form, pfad("M30 -80C44 -30 44 20 14 60H80V-80Z", hd))
    d = blick*8
    q += ell(-19+d, 0, 5.5, 7, "#2A2230") + ell(19+d, 0, 5.5, 7, "#2A2230") + linie(f"M{-27+d} -17Q{-19+d} -22 {-11+d} -18M{11+d} -18Q{19+d} -22 {27+d} -17", kd, 4.5)
    q += ell(-32+d*.6, 17, 9, 6, "#F0806A", 0, 'opacity=".45"') + ell(32+d*.6, 17, 9, 6, "#F0806A", 0, 'opacity=".45"') + linie(f"M{-2+d} 9Q{4+d} 14 {-2+d} 15", hd, 4)
    q += {"lacht": pfad(f"M{-16+d*.8} 25H{16+d*.8}C{13+d*.8} 43 {-13+d*.8} 43 {-16+d*.8} 25Z", "#7A2A2E") + pfad(f"M{-13+d*.8} 25H{13+d*.8}V30H{-13+d*.8}Z", "#FFFDF6"), "offen": ell(d*.8, 32, 9, 11, "#7A2A2E"), "ruhig": linie(f"M{-11+d*.8} 29Q{d*.8} 37 {11+d*.8} 29", "#9A4A40", 4.5)}[mund]
    if brille: q += "".join(f'<circle cx="{r_(s_*20+d)}" cy="0" r="15" fill="#fff" fill-opacity=".25" stroke="{brille}" stroke-width="5"/>' for s_ in (-1, 1)) + linie(f"M{-5+d} -2H{5+d}", brille, 5)
    pony = {"kurz": "M-56 -6C-66 -86 64 -92 56 -6C50 -22 46 -32 40 -38C10 -28 -24 -30 -42 -42C-48 -32 -52 -20 -56 -6Z",
            "lang": "M-58 14C-70 -90 70 -90 58 14C52 -14 40 -32 8 -46C-14 -30 -46 -22 -58 14Z", "bob": "M-62 34C-74 -92 74 -92 62 34C48 36 46 4 44 -24C14 -30 -16 -30 -44 -24C-46 4 -48 36 -62 34Z",
            "dutt": "M-55 -8C-62 -84 62 -84 55 -8C46 -32 22 -44 0 -44C-22 -44 -46 -32 -55 -8Z", "zoepfe": "M-56 -2C-64 -86 64 -86 56 -2C48 -26 30 -38 0 -48C-30 -38 -48 -26 -56 -2Z"}.get(frisur)
    if pony: q += pfad(pony, k) + in_form(pfad(pony, "#000"), pfad("M14 -100C40 -60 40 -20 40 40H90V-100Z", kd))
    if frisur == "locken": q += "".join(kreis(46*cos(t), 40*sin(t)-14, 19, k if cos(t) < .45 else kd) for t in [pi*1.02+i*pi*.96/6 for i in range(7)])
    if frisur == "kopftuch":
        a, b = tuch; ring = "M-64 20C-76 -92 76 -92 64 20C62 62 40 82 0 84C-40 82 -62 62 -64 20ZM-41 -6C-41 30 -22 48 0 48C22 48 41 30 41 -6C40 -50 -40 -50 -41 -6Z"
        q += pfad(ring, a, 'fill-rule="evenodd"') + f'<clipPath id="{(i := neu_id())}"><path d="{ring}" clip-rule="evenodd"/></clipPath><g clip-path="url(#{i})">{pfad("M34 -100C52 -30 46 40 10 90H90V-100Z", b)}</g>'
    if frisur == "muetze": q += pfad("M-56 -20C-62 -92 62 -92 56 -20Z", tuch[0]) + pfad("M12 -73C50 -66 58 -48 56 -20H22C26 -40 22 -60 12 -73Z", tuch[1]) + rect(-62, -30, 124, 20, tuch[1], 10) + kreis(0, -80, 13, CREME)
    return g(o + g(q, 0, -146, kopf, neig), x, y, s)
def hand(x, y, s=1, haut=1, w=0, aermel=(BLAU, BLAU_D)):
    """große Hand, die etwas hält oder legt: Fingerspitzen bei (x, y), der Arm kommt aus Richtung w (0 = von rechts)"""
    h, d = HAUT[haut]
    return g(rect(150, -46, 330, 92, h, 30) + rect(150, 10, 330, 36, d, 18) + pfad("M20 -14C40 -34 90 -62 150 -60C190 -58 200 -40 200 0C200 44 170 58 130 56C90 54 60 40 40 28C24 22 26 8 44 8L84 10C60 2 34 4 20 6C2 6 4 -10 20 -14Z", h)
        + pfad("M40 28C24 22 26 8 44 8L96 12C120 20 160 20 200 8C198 46 170 58 130 56C90 54 60 40 40 28Z", d) + rect(250, -60, 300, 120, aermel[0], 24) + rect(250, 10, 300, 50, aermel[1], 24), x, y, s, w)

# ---------- Kunst, Musik, Englisch (Entwürfe, 29.12.2026) ----------
FACH.update(kunst=("#F9D9E8", "#F3BBD6", "#D8719F", "#7B2A55"), musik=("#FDEBC0", "#F9D98C", "#E0A53A", "#74490F"), englisch=("#CBECF5", "#9FD8EA", "#4BA9C8", "#17566E"))
def pinsel(l=300, f=ROT, stiel=(HOLZ, HOLZ_D), br=30):
    """Pinsel, Spitze bei (0, 0), Stiel nach rechts; f = Farbe an den Borsten"""
    b = br/2; haar = pfad(f"M0 0C{b*1.2} {-b*1.3} {b*2.6} {-b*1.25} {b*4} {-b}V{b}C{b*2.6} {b*1.25} {b*1.2} {b*1.3} 0 0Z", "#5B3A2A")
    s = haar + in_form(haar, rect(0, -40, b*2.5, 80, f) + rect(0, b*.25, 200, 40, "#1B2440", 0, 'opacity=".2"'))
    s += rect(b*3.9, -b, b*3.2, br, METALL, 3) + rect(b*3.9, b*.2, b*3.2, b*.8, METALL_D, 2) + "".join(rect(b*x, -b, 3, br, "#9BA7B0") for x in (4.6, 6.3))
    return s + pfad(f"M{b*7} {-b*.95}C{b*10} {-b*1.15} {b*12} {-b*.8} {l} {-b*.3}Q{l+8} 0 {l} {b*.3}C{b*12} {b*.8} {b*10} {b*1.15} {b*7} {b*.95}Z", stiel[0]) + pfad(f"M{b*7} {b*.15}L{l+4} 0Q{l+4} {b*.3} {l} {b*.3}C{b*12} {b*.8} {b*10} {b*1.15} {b*7} {b*.95}Z", stiel[1]) + linie(f"M{b*8} {-b*.5}L{l*.8} {-b*.35}", "#FFFFFF", 4, 'opacity=".35"')
def ruecken(x, y, s=1, haut=1, haar="braun", frisur="kurz", kleid=(ROT, ROT_D), arme=None, neig=0):
    """Kind von hinten, Maße wie mensch() als Halbfigur. frisur: kurz, lang, locken, zoepfe, bob, dutt, kopftuch (Farbe = haar nicht genutzt, TUERKIS)"""
    h, hd = HAUT[haut]; k, kd = HAAR[haar]; f, fd = kleid; br = 58; arme = arme or ((-76, -36, -72, 34), (76, -36, 72, 34)); o = ""
    for i, (ex, ey, hx, hy) in enumerate(arme):
        sx = -46 if i == 0 else 46; c, e = (f, h) if i == 0 else (fd, hd); mx, my = ex+(hx-ex)*.55, ey+(hy-ey)*.55
        o += linie(f"M{r_(ex)} {r_(ey)}L{r_(hx)} {r_(hy)}", e, 21) + kreis(hx, hy, 15, e) + linie(f"M{sx} -60L{r_(ex)} {r_(ey)}L{r_(mx)} {r_(my)}", c, 31)
    ru = pfad(f"M{-br} -56C{-br+2} -88 -34 -94 0 -94C34 -94 {br-2} -88 {br} -56L{br-6} 70H{-br+6}Z", f)
    o = pfad("M-17 -112H17V-86H-17Z", hd) + ru + in_form(ru, pfad("M18 -110C28 -50 20 0 26 74H120V-110Z", fd)) + o
    kopf = {"lang": "M-60 -6C-62 -84 62 -84 60 -6L64 78C40 92 -40 92 -64 78Z", "bob": "M-60 -6C-66 -86 66 -86 60 -6L62 40C36 52 -36 52 -62 40Z"}.get(frisur, "M-56 -10C-60 -84 60 -84 56 -10C54 22 34 44 0 44C-34 44 -54 22 -56 -10Z")
    a, b = (TUERKIS, TUERKIS_D) if frisur == "kopftuch" else (k, kd)
    q = "" if frisur in ("lang", "bob", "kopftuch") else kreis(-55, 4, 11, h) + kreis(55, 4, 11, hd)
    if frisur == "zoepfe": q += ell(-66, 34, 17, 42, k, 14) + ell(66, 34, 17, 42, kd, -14)
    if frisur == "locken": q += "".join(kreis(48*cos(t), 48*sin(t)-10, 24, k if cos(t) < .3 else kd) for t in [i*2*pi/11 for i in range(11)])
    if frisur == "kopftuch": kopf = "M-58 -8C-62 -86 62 -86 58 -8C58 30 74 60 62 78C30 92 -30 92 -62 78C-74 60 -58 30 -58 -8Z"
    q += pfad(kopf, a) + in_form(pfad(kopf, "#000"), pfad("M18 -100C46 -30 40 40 16 100H100V-100Z", b))
    if frisur == "zoepfe": q += linie("M0 -64V40", kd, 3) + kreis(-58, 0, 9, GELB) + kreis(58, 0, 9, GELB)
    if frisur == "dutt": q += kreis(0, -50, 30, k) + in_form(kreis(0, -50, 30, "#000"), rect(8, -90, 40, 80, kd))
    return g(o + g(q, 0, -146, 1, neig), x, y, s)
def flache_hand(haut=1, aermel=(BLAU, BLAU_D), daumen="rechts", arm=260):
    """offene Hand von hinten, Finger nach oben, Handmitte (0, 0), Arm nach unten"""
    h, d = HAUT[haut]; s = 1 if daumen == "rechts" else -1
    o = rect(-34, 30, 68, arm, h, 20) + linie(f"M{s*30} 26Q{s*66} 6 {s*70} -30", d if s > 0 else h, 25)
    o += "".join(linie(f"M{x} 0L{x*1.12:.0f} {-l}", h, 22.5) for x, l in ((-34, 72 if s > 0 else 92), (-11.5, 96), (11.5, 98), (34, 92 if s > 0 else 72)))
    o += "".join(linie(f"M{x} -20L{x*1.06:.0f} -62", d, 3) for x in (-23, 0, 23)) + rect(-46, -24, 92, 78, h, 24) + pfad("M46 -10V40Q46 54 26 54H4C30 44 34 10 30 -14Z", d)
    return o + rect(-46, 74, 92, arm, aermel[0], 16) + rect(8, 74, 38, arm, aermel[1], 16) + rect(-50, 70, 100, 20, aermel[1], 9)
def augen_zu(x, y, s, haut, haar="braun"):
    """schließt die Augen einer mensch()-Figur an derselben Stelle"""
    h = HAUT[haut][0]; return g("".join(ell(a, 1, 9, 10, h) + linie(f"M{a-9} 1Q{a} 9 {a+9} 1", HAAR[haar][1], 4.5) for a in (-19, 19)), x, y-146*s, s)
