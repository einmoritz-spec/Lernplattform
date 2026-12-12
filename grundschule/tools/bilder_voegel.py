"""Vogel-Illustrationen (Sachunterricht „Vögel“ u. a.)."""
from vogelkit import *

B = {}
HG = "#f3f7ef"
GR = "#6b7280"


def rahmen(w, h, inhalt, hg=HG):
    c = uid("r")
    return svg(w, h, f'<clipPath id="{c}"><rect width="{w}" height="{h}" rx="18"/></clipPath>'
               f'<g clip-path="url(#{c})">{inhalt}</g>')


def boden(w, h, y, f="#cfe9d4"):
    return f'<path d="M0 {y} Q{w*0.25} {y-8} {w*0.5} {y} T{w} {y} V{h} H0 Z" fill="{f}"/>'


def ast_vogel(sp, s=1.5, w=300, h=200, dx=0):
    tl = SP[sp].get("tail_len", 1.0)
    unten = 10 + 46 * tl
    s = min(s, (h - 24) / (50 + unten))
    x = w / 2 - 2 * s + dx
    y = 12 + 50 * s
    ay = y + 40 * s
    return rahmen(w, h, branch(24, ay, w - 24, t=7) + songbird(sp, x, y, s))


# Einzelporträts heimischer Vögel
for sp in ["rotkehlchen", "amsel", "kohlmeise", "blaumeise", "spatz", "buchfink", "star"]:
    B["vogel-" + sp] = ast_vogel(sp)
B["vogel"] = B.pop("vogel-rotkehlchen")
B["vogel-elster"] = ast_vogel("elster", dx=20)
B["vogel-buntspecht"] = rahmen(300, 200, stamm(150 + 34 * 1.35 - 2, -4, 204, 46) + buntspecht(150, 98, 1.35))
B["vogel-storch"] = rahmen(300, 200, boden(300, 200, 184) + storch(128, 188, 0.95))
B["vogel-schwalbe"] = rahmen(300, 200, schwalbe(150, 86, 1.15, rot=0), "#e6f1fb")


def zeiger(x1, y1, x2, y2, text, anchor):
    tx = x2 + (6 if anchor == "start" else -6)
    return (f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{INK}" stroke-width="1.6"/>'
            f'<circle cx="{x1}" cy="{y1}" r="3" fill="{INK}"/>' + label(tx, y2 + 5, text, 15, anchor))


# Körperbau (Rotkehlchen mit Beschriftung); Vogel bei (300,120), Maßstab 2.2
def koerperbau():
    s, bx, by = 1.9, 300, 128
    P = lambda lx, ly: (bx + lx * s, by + ly * s)
    o = branch(150, by + 40 * s, 450, t=9) + songbird("rotkehlchen", bx, by, s)
    teile = [((31, -36), (470, 34), "Auge", "start"), ((48, -32), (470, 76), "Schnabel", "start"),
             ((36, -8), (470, 120), "Brust", "start"), ((20, 16), (470, 168), "Bauch", "start"),
             ((9, 40), (470, 214), "Krallen", "start"),
             ((18, -46), (130, 30), "Kopf", "end"), ((-6, -28), (130, 76), "Rücken", "end"),
             ((-12, 2), (130, 126), "Flügel", "end"), ((-40, 46), (130, 196), "Schwanz", "end")]
    for (lx, ly), (tx, ty), t, a in teile:
        x1, y1 = P(lx, ly)
        o += zeiger(x1, y1, tx, ty, t, a)
    return rahmen(600, 270, o, "#ffffff")


B["vogel-koerperbau"] = koerperbau()


# Schnabelformen
def schnaebel():
    o = ""
    eintraege = [
        (songbird("buchfink", 0, 0, 2.4), (-77, 72), "Buchfink", "kurz und kräftig", "Körner knacken"),
        (songbird("rotkehlchen", 0, 0, 2.4), (-77, 72), "Rotkehlchen", "spitz und dünn", "Insekten picken"),
        (buntspecht(0, 0, 2.3), (-66, 120), "Buntspecht", "wie ein Meißel", "Holz aufhacken"),
        (bussard_kopf(0, 0, 1.25), (-28, 4), "Mäusebussard", "Hakenschnabel", "Fleisch reißen"),
        (ente_kopf(0, 0, 1.2), (-26, 2), "Stockente", "breit und flach", "Wasser durchsieben"),
    ]
    for i, (vogel, (dx, dy), name, form, wozu) in enumerate(eintraege):
        cx = 84 + i * 158
        o += lupe(f'<g transform="translate({cx + dx} {104 + dy})">{vogel}</g>', cx, 104, 66)
        o += label(cx, 198, name, 17, weight=800) + label(cx, 222, form, 14, col=GR) + label(cx, 244, wozu, 14, col=GR)
    return rahmen(790, 262, o, "#ffffff")


B["vogel-schnaebel"] = schnaebel()


def federn():
    o = (feder(110, 112, 1.0, 14, "schwung") + feder(270, 116, 1.15, 8, "deck") + feder(430, 100, 1.7, 0, "daune"))
    for x, t, u in [(110, "Schwungfeder", "zum Fliegen"), (270, "Deckfeder", "formt und schützt"), (430, "Daune", "hält warm")]:
        o += label(x, 224, t, 17, weight=800) + label(x, 246, u, 14, col=GR)
    return rahmen(540, 264, o, "#ffffff")


B["vogel-federn"] = federn()


def ei(x, y, s=1.0, f="#f6ecd8"):
    return f'<ellipse cx="{x}" cy="{y}" rx="{13*s}" ry="{17*s}" fill="{f}" stroke="{INK}" stroke-width="{W}"/>'


def stroh(w, y):
    o = f'<path d="M0 {y} Q{w/2} {y-10} {w} {y} V200 H0 Z" fill="#ecd48a"/>'
    for i in range(18):
        x = 10 + i * (w - 20) / 17
        o += f'<path d="M{x} {y+6+(i%3)*4} l{8 if i%2 else -8} -10" stroke="#c9a74c" stroke-width="2"/>'
    return o


B["bauernhof"] = rahmen(300, 200, stroh(300, 176) + huhn(126, 184, 1.35) + ei(232, 166, 1.1) + ei(258, 172, 0.9, "#e9d2b0"))


def pfeil(x1, x2, y):
    return (f'<line x1="{x1}" y1="{y}" x2="{x2}" y2="{y}" stroke="{INK}" stroke-width="3"/>'
            f'<path d="M{x2-8} {y-6} L{x2} {y} L{x2-8} {y+6}" fill="none" stroke="{INK}" stroke-width="3"/>')


def raupe(x, y, s=1.0):
    o = ""
    for i in range(6):
        cx = x - i * 9 * s
        cy = y + (3 if i % 2 else 0) * s
        o += f'<circle cx="{cx}" cy="{cy}" r="{7.5*s}" fill="#8cc63f" stroke="{INK}" stroke-width="2"/>'
        o += f'<line x1="{cx}" y1="{cy+7*s}" x2="{cx}" y2="{cy+10*s}" stroke="{INK}" stroke-width="2"/>'
    o += f'<circle cx="{x+6*s}" cy="{y-3*s}" r="{9*s}" fill="#9bd14f" stroke="{INK}" stroke-width="2.2"/>'
    o += eye(x + 9 * s, y - 5 * s, 2)
    o += f'<path d="M{x+3*s} {y-11*s} l-2 -6 M{x+9*s} {y-11*s} l2 -6" stroke="{INK}" stroke-width="1.8"/>'
    return o


def blatt_gross(x, y, s=1.0, rot=-20):
    return (f'<g transform="translate({x} {y}) rotate({rot}) scale({s})"><path d="M-30 0 Q0 -22 30 0 Q0 22 -30 0 Z" fill="#3e9b5f" stroke="{INK}" stroke-width="2.4"/>'
            f'<path d="M-30 0 L26 0 M-10 0 l8 -8 M-10 0 l8 8 M6 0 l7 -7 M6 0 l7 7" fill="none" stroke="{INK}" stroke-width="1.4"/>'
            f'<path d="M-30 0 l-8 3" stroke="{INK}" stroke-width="2.4"/></g>')


B["nahrungskette"] = rahmen(300, 200, blatt_gross(46, 112, 0.9) + pfeil(84, 102, 112) + raupe(158, 110, 1.0)
                            + pfeil(176, 194, 112) + branch(200, 96 + 40 * 0.85, 296, leaves=False, t=6)
                            + songbird("kohlmeise", 250, 96, 0.85))
