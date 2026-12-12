"""Bausteine für Vogel-Illustrationen im Stil des Grundschulportals."""
import math

INK = "#1e2633"
W = 2.5  # Konturstärke
_uid = [0]


def uid(p="v"):
    _uid[0] += 1
    return f"{p}{_uid[0]}"


def svg(w, h, body, bg=None):
    b = f'<rect width="{w}" height="{h}" fill="{bg}"/>' if bg else ""
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" '
            f'stroke-linecap="round" stroke-linejoin="round">{b}{body}</svg>')


def silhouette(shapes, sw=W):
    """shapes: Liste (svg-element-ohne-fill, fill). Zeichnet eine gemeinsame Außenkontur
    (alle Formen dick umrandet, dann ohne Rand gefüllt) – so gibt es keine Nähte."""
    out = "".join(s.replace("/>", f' fill="{INK}" stroke="{INK}" stroke-width="{2*sw}"/>') for s, _ in shapes)
    out += "".join(s.replace("/>", f' fill="{f}" stroke="none"/>') for s, f in shapes)
    return out


def ell(cx, cy, rx, ry, rot=0):
    t = f' transform="rotate({rot} {cx} {cy})"' if rot else ""
    return f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}"{t}/>'


def circ(cx, cy, r):
    return f'<circle cx="{cx}" cy="{cy}" r="{r}"/>'


def path(d):
    return f'<path d="{d}"/>'


def fill(el, f, stroke=None, sw=2):
    s = f' stroke="{stroke}" stroke-width="{sw}"' if stroke else ' stroke="none"'
    return el.replace("/>", f' fill="{f}"{s}/>')


def eye(x, y, r=3.4, ring=None):
    o = ""
    if ring:
        o += f'<circle cx="{x}" cy="{y}" r="{r+1.8}" fill="{ring}"/>'
    o += f'<circle cx="{x}" cy="{y}" r="{r}" fill="{INK}"/><circle cx="{x+r*0.35}" cy="{y-r*0.38}" r="{r*0.32}" fill="#fff"/>'
    return o


def foot(x, y, col, toe=7, back=True):
    """Zehen, die einen Ast von oben umgreifen (Ast-Oberkante bei y)."""
    o = f'<path d="M{x-toe*0.2} {y} q{toe*0.6} -1 {toe*1.15} 3" fill="none" stroke="{col}" stroke-width="2.6"/>'
    o += f'<path d="M{x} {y} q{toe*0.8} 0 {toe*1.1} 4" fill="none" stroke="{col}" stroke-width="2.6"/>'
    if back:
        o += f'<path d="M{x} {y} q{-toe*0.7} 0 {-toe*0.9} 4" fill="none" stroke="{col}" stroke-width="2.6"/>'
    return o


# ------------------------------------------------------------------ Singvogel
# Lokale Koordinaten: Vogel schaut nach rechts, Körpermitte (0,0), Ast-Oberkante y=40.
SP = {
    "rotkehlchen": dict(base="#8b6b4a", wing="#7a5c3e", tail="#7a5c3e", beak="#3b3330", beakform="duenn", leg="#b98a6a"),
    "amsel": dict(base="#2b2b31", wing="#222227", tail="#222227", beak="#f2ad1d", beakform="amsel", leg="#4a3f38", ring="#f2ad1d"),
    "amsel_w": dict(base="#6b5341", wing="#5d4636", tail="#57412f", beak="#b88d3a", beakform="amsel", leg="#4a3f38"),
    "kohlmeise": dict(base="#8ea24c", wing="#6f8aa3", tail="#5f7488", beak="#2a2a2e", beakform="meise", leg="#6c7b8a"),
    "blaumeise": dict(base="#93ad62", wing="#3f8ad6", tail="#3f8ad6", beak="#2a2a2e", beakform="meise", leg="#6c7b8a"),
    "spatz": dict(base="#a0703f", wing="#93653a", tail="#6f4f33", beak="#3a3a40", beakform="korn", leg="#c49a7a"),
    "buchfink": dict(base="#a06a45", wing="#2f3238", tail="#3b3f46", beak="#8796a8", beakform="korn", leg="#b08f7d"),
    "elster": dict(base="#202127", wing="#1d2333", tail="#1e3a3a", beak="#202127", beakform="elster", leg="#26262b", tail_len=2.1, size=1.25),
    "rabe": dict(base="#24262e", wing="#1c1e26", tail="#1c1e26", beak="#24262e", beakform="elster", leg="#24262e", size=1.2),
    "star": dict(base="#2a2c38", wing="#2b3040", tail="#262a36", beak="#f2c01d", beakform="amsel", leg="#c48b6a"),
}

HX, HY, HR = 24, -32, 17
BODY = ("M40 -36 C41 -45 33 -50 24 -50 C16 -50 10 -46 7 -41 C0 -31 -18 -22 -27 -8 "
        "C-33 2 -28 16 -18 20 C-6 26 14 26 28 14 C40 4 46 -8 44 -16 C43 -22 39 -26 39 -29 C39 -31 40 -33 40 -36 Z")
BEAKS = {
    "duenn": "M38 -37 L54 -32 L38.5 -27.5 Z",
    "meise": "M38 -37 L49 -32.5 L38 -28 Z",
    "korn": "M36 -40 L53 -32 L36 -24 Z",
    "amsel": "M38 -38 L57 -32.5 L38.5 -27.5 Z",
    "elster": "M37 -39 L58 -32 L37 -25 Z",
}


def songbird(sp, x=0, y=0, s=1.0, flip=False, feet=True, extra_marks=""):
    p = dict(SP[sp])
    tl = p.get("tail_len", 1.0)
    cid = uid("c")
    tail_d = (f"M-24 4 L{-24-28*tl} {4+44*tl} Q{-22-30*tl} {12+46*tl} {-14-28*tl} {10+44*tl} L-4 22 Z")
    body = path(BODY)
    shapes = [(path(tail_d), p["tail"]), (body, p["base"])]
    o = ""
    if feet:
        o += f'<line x1="0" y1="20" x2="-2" y2="40" stroke="{p["leg"]}" stroke-width="3"/>'
        o += f'<line x1="9" y1="18" x2="9" y2="40" stroke="{p["leg"]}" stroke-width="3"/>'
        o += foot(-2, 40, p["leg"]) + foot(9, 40, p["leg"])
    bd = BEAKS[p["beakform"]]
    o += f'<path d="{bd}" fill="{p["beak"]}" stroke="{INK}" stroke-width="{W}"/>'
    o += silhouette(shapes)
    clip = path(tail_d) + body
    o += f'<clipPath id="{cid}">{clip}</clipPath><g clip-path="url(#{cid})">{marks(sp)}{extra_marks}</g>'
    o += wing(sp, p)
    o += f'<line x1="41" y1="-32.3" x2="{45 if p["beakform"]=="meise" else 50}" y2="-32.1" stroke="{INK}" stroke-width="1.3"/>'
    o += eye(31, -36, 3.3, p.get("ring"))
    t = f"translate({x} {y}) scale({-s if flip else s} {s})"
    return f'<g transform="{t}">{o}</g>'


def wing(sp, p):
    d = "M17 -20 C4 -30 -20 -14 -36 26 C-22 24 -6 14 5 4 C13 -4 19 -12 17 -20 Z"
    o = f'<path d="{d}" fill="{p["wing"]}" stroke="{INK}" stroke-width="2.2"/>'
    for a, b, c in [("-8 6", "-24 16", "-32 22"), ("-3 0", "-16 8", "-24 14"), ("2 -6", "-10 0", "-16 6")]:
        o += f'<path d="M{a} Q{b} {c}" fill="none" stroke="{INK}" stroke-opacity=".4" stroke-width="1.4"/>'
    if sp in ("kohlmeise", "blaumeise"):
        o += '<path d="M10 -14 C4 -18 -4 -14 -10 -6" fill="none" stroke="#f4f4f0" stroke-width="3"/>'
    if sp == "buchfink":
        o += '<path d="M14 -18 C10 -22 4 -20 0 -16" fill="none" stroke="#f4f4f0" stroke-width="4"/>'
        o += '<path d="M6 -6 C0 -10 -8 -4 -14 4" fill="none" stroke="#f4f4f0" stroke-width="3"/>'
        o += '<path d="M-18 12 C-22 16 -26 20 -30 23" fill="none" stroke="#c9b36a" stroke-width="2"/>'
    if sp == "spatz":
        o += '<path d="M12 -16 C6 -20 -2 -16 -8 -8" fill="none" stroke="#f4f0e6" stroke-width="2.6"/>'
        for xx, yy in [(4, -6), (-4, 2), (-12, 10)]:
            o += f'<path d="M{xx} {yy} l-6 8" stroke="#3a2b20" stroke-width="2.4" fill="none"/>'
    if sp == "elster":
        o += '<path d="M16 -19 C8 -26 -4 -22 -10 -14 C-2 -10 10 -12 16 -19 Z" fill="#f7f7f4" stroke="none"/>'
        o += '<path d="M-12 10 C-20 16 -26 20 -33 24" fill="none" stroke="#3d5a9a" stroke-width="3"/>'
    if sp == "star":
        for xx, yy in [(8, -14), (2, -8), (-4, -2), (-10, 6), (-16, 14), (-4, -14), (-12, 2)]:
            o += f'<circle cx="{xx}" cy="{yy}" r="1.1" fill="#e9d9a8"/>'
    return o


def marks(sp):
    if sp == "rotkehlchen":
        return (fill(ell(34, -16, 19, 28, -10), "#a3adb6") + fill(ell(36, -18, 15.5, 25, -10), "#ef7a30")
                + fill(ell(14, 16, 32, 13, -22), "#f3eee4"))
    if sp in ("amsel", "amsel_w"):
        return ""
    if sp == "kohlmeise":
        return (fill(ell(14, 4, 26, 24, -30), "#f2cf3a") + fill(circ(HX, HY, HR + 1), "#1f2229")
                + fill(path("M36 -22 C32 -8 24 6 14 22 L6 20 C14 6 22 -8 26 -20 Z"), "#1f2229")
                + fill(ell(27, -28, 9.5, 6, -10), "#f7f7f4"))
    if sp == "blaumeise":
        return (fill(ell(14, 4, 26, 24, -30), "#f3d64a") + fill(circ(HX, HY, HR + 1), "#f7f7f4")
                + fill(ell(22, -46, 14, 8, -10), "#3f8ad6")
                + fill(path("M14 -35 Q24 -38 40 -35 L40 -33 Q24 -35 14 -32 Z"), "#1f2a44")
                + fill(path("M8 -18 C18 -14 30 -16 38 -22 L40 -18 C30 -11 18 -10 6 -14 Z"), "#1f2a44")
                + fill(ell(33, -20, 3.5, 2.5), "#1f2a44"))
    if sp == "spatz":
        return (fill(ell(6, 8, 28, 20, -30), "#d4d0c7") + fill(circ(HX, HY, HR + 1), "#c9c6bf")
                + fill(path("M8 -40 C16 -44 28 -38 42 -44 L44 -56 L4 -56 Z"), "#8b9098")
                + fill(path("M12 -30 C18 -34 24 -34 31 -32 L31 -27 C24 -28 18 -26 10 -20 Z"), "#8a4a28")
                + fill(path("M33 -29 C41 -23 39 -10 31 -4 C29 -12 29 -21 33 -29 Z"), "#1f2229")
                + fill(ell(31, -32, 5, 1.5, -8), "#f4f0e6"))
    if sp == "buchfink":
        return (fill(ell(18, -4, 26, 26, -30), "#d9876a") + fill(ell(2, 16, 22, 10, -30), "#efe1d4")
                + fill(path("M4 -44 C12 -54 34 -54 42 -40 C34 -42 30 -42 26 -40 C20 -34 14 -28 6 -24 Z"), "#6f8fb2"))
    if sp == "elster":
        return fill(ell(-4, 8, 20, 13, -30), "#f7f7f4")
    if sp == "star":
        o = ""
        for (xx, yy) in [(26, 0), (18, 6), (10, 12), (2, 16), (30, -10), (22, -6), (14, 0), (6, 4), (-6, 12), (34, -20), (20, -44), (14, -36)]:
            o += f'<circle cx="{xx}" cy="{yy}" r="1.3" fill="#e9e1c2"/>'
        return o
    return ""


def branch(x1, y, x2, col="#8a5a3b", leaves=True, t=5.5):
    y = y + t / 2
    o = f'<path d="M{x1} {y+3} Q{(x1+x2)/2} {y-3} {x2} {y+1}" fill="none" stroke="{INK}" stroke-width="{t+5}"/>'
    o += f'<path d="M{x1} {y+3} Q{(x1+x2)/2} {y-3} {x2} {y+1}" fill="none" stroke="{col}" stroke-width="{t}"/>'
    if leaves:
        for lx, a in [(x1 + 14, -30), (x2 - 18, 210)]:
            o += f'<g transform="translate({lx} {y}) rotate({a})"><path d="M0 0 Q9 -7 20 0 Q9 7 0 0Z" fill="#3e9b5f" stroke="{INK}" stroke-width="2"/><line x1="2" y1="0" x2="17" y2="0" stroke="{INK}" stroke-width="1.2"/></g>'
    return o


def label(x, y, t, size=14, anchor="middle", col=INK, weight=700):
    from svgkit import T
    return T(t, x, y, size, col, anchor, weight)


# ------------------------------------------------------------------ Buntspecht (am Stamm)
def buntspecht(x=0, y=0, s=1.0):
    cid = uid("c")
    body = path("M33 -50 C33 -59 27 -64 20 -64 C12 -64 7 -59 6 -52 C2 -42 -7 -26 -8 -6 "
                "C-9 12 -3 26 5 32 C13 37 22 31 26 20 C30 8 31 -12 29 -28 C29 -36 31 -44 33 -50 Z")
    tail = path("M-2 26 L4 66 Q8 70 12 66 L16 30 Z")
    o = ""
    # Füße am Stamm (Stamm-Kante bei x=34)
    for yy in (4, 18):
        o += f'<path d="M22 {yy} L33 {yy+2}" stroke="#6c7480" stroke-width="3" fill="none"/>'
        o += f'<path d="M33 {yy+2} q3 -5 6 -6 M33 {yy+2} q4 2 6 6" stroke="#6c7480" stroke-width="2.4" fill="none"/>'
    o += f'<path d="M30 -56 L52 -51 L30 -45 Z" fill="#3a3d44" stroke="{INK}" stroke-width="{W}"/>'
    o += silhouette([(tail, "#1f2229"), (body, "#1f2229")])
    m = (fill(path("M30 -40 C34 -20 32 4 26 22 L18 26 C22 6 22 -20 22 -36 Z"), "#efe6d6")
         + fill(ell(18, -50, 13, 9), "#f7f5ef")
         + fill(path("M31 -44 C24 -42 16 -40 10 -34 C8 -28 10 -24 14 -22 C16 -28 20 -34 28 -38 Z"), "#1f2229")
         + fill(ell(9, -56, 7, 6), "#d8343a")
         + fill(ell(20, 30, 9, 9), "#d8343a")
         + fill(ell(-2, -26, 7, 11, -20), "#f7f5ef"))
    o += f'<clipPath id="{cid}">{body}{tail}</clipPath><g clip-path="url(#{cid})">{m}</g>'
    # Flügel mit weißen Bändern
    o += f'<path d="M6 -40 C-6 -26 -10 0 -4 26 C2 18 8 0 10 -16 C10 -26 9 -34 6 -40 Z" fill="#1f2229" stroke="{INK}" stroke-width="2"/>'
    for i in range(5):
        yy = -20 + i * 9
        o += f'<path d="M{-6+i*0.4} {yy} l9 -3" stroke="#f7f5ef" stroke-width="2.6" fill="none"/>'
    o += f'<line x1="32" y1="-51" x2="46" y2="-51" stroke="{INK}" stroke-width="1.2"/>'
    o += eye(22, -54, 3)
    return f'<g transform="translate({x} {y}) scale({s})">{o}</g>'


def stamm(x, y1, y2, w=40):
    o = f'<rect x="{x}" y="{y1}" width="{w}" height="{y2-y1}" fill="#9a6b4a" stroke="{INK}" stroke-width="{W}"/>'
    for i, yy in enumerate(range(int(y1) + 14, int(y2) - 6, 22)):
        o += f'<path d="M{x+8+(i%2)*14} {yy} q4 6 0 12" fill="none" stroke="{INK}" stroke-opacity=".5" stroke-width="1.6"/>'
    return o


# ------------------------------------------------------------------ Weißstorch
def storch(x=0, y=0, s=1.0):
    """Steht auf dem Boden (Fußsohle y=0), schaut nach rechts."""
    o = ""
    # Beine
    for lx, fx in ((-12, -16), (2, 4)):
        o += f'<path d="M{lx} -70 L{lx+1} -34 L{fx} 0" stroke="{INK}" stroke-width="7" fill="none"/>'
        o += f'<path d="M{lx} -70 L{lx+1} -34 L{fx} 0" stroke="#e2513b" stroke-width="3.2" fill="none"/>'
        o += f'<path d="M{fx-8} 0 L{fx+10} 0" stroke="#e2513b" stroke-width="3" fill="none"/>'
    body = path("M-62 -96 C-52 -112 -22 -116 4 -112 C14 -116 20 -124 22 -138 C24 -150 28 -162 36 -168 "
                "C44 -176 58 -176 62 -168 C64 -162 60 -158 54 -156 C46 -150 42 -138 40 -124 "
                "C38 -108 36 -96 26 -84 C14 -70 -10 -66 -30 -72 C-46 -76 -56 -84 -62 -96 Z")
    beak = f'<path d="M58 -170 L104 -156 L58 -160 Z" fill="#e2513b" stroke="{INK}" stroke-width="{W}"/>'
    o += beak + silhouette([(body, "#fbfbf8")])
    # schwarze Schwungfedern
    o += f'<path d="M8 -104 C-12 -104 -44 -98 -80 -84 C-56 -74 -24 -72 0 -80 C10 -86 12 -98 8 -104 Z" fill="#1f2229" stroke="{INK}" stroke-width="2"/>'
    o += f'<path d="M-40 -86 l-22 8 M-24 -86 l-20 9 M-10 -88 l-16 9" stroke="#fbfbf8" stroke-opacity=".3" stroke-width="1.4"/>'
    o += f'<path d="M10 -106 C0 -112 -20 -110 -34 -104" fill="none" stroke="{INK}" stroke-opacity=".35" stroke-width="1.6"/>'
    o += eye(52, -166, 2.8)
    o += f'<line x1="60" y1="-163" x2="96" y2="-157" stroke="{INK}" stroke-width="1.2"/>'
    return f'<g transform="translate({x} {y}) scale({s})">{o}</g>'


# ------------------------------------------------------------------ Rauchschwalbe (fliegend, von unten)
def schwalbe(x=0, y=0, s=1.0, rot=-8):
    o = ""
    wingL = path("M-6 -6 C-30 -20 -60 -24 -96 -14 C-70 -6 -40 0 -8 6 Z")
    wingR = path("M6 -6 C30 -20 60 -24 96 -14 C70 -6 40 0 8 6 Z")
    tail = path("M-9 14 C-14 32 -24 54 -40 80 C-26 64 -14 48 -5 38 L0 44 L5 38 C14 48 26 64 40 80 C24 54 14 32 9 14 Z")
    body = path("M0 -34 C10 -34 13 -24 12 -12 C11 6 8 22 0 30 C-8 22 -11 6 -12 -12 C-13 -24 -10 -34 0 -34 Z")
    o += silhouette([(wingL, "#24365e"), (wingR, "#24365e"), (tail, "#24365e"), (body, "#f2e7d6")])
    cid = uid("c")
    m = fill(ell(0, -26, 12, 10), "#c9452f") + fill(path("M-12 -18 C-6 -14 6 -14 12 -18 L12 -12 C6 -9 -6 -9 -12 -12 Z"), "#24365e")
    o += f'<clipPath id="{cid}">{body}</clipPath><g clip-path="url(#{cid})">{m}</g>'
    for sgn in (-1, 1):
        for i in range(3):
            o += f'<path d="M{sgn*(30+i*18)} {-10-i*2} l{sgn*14} {-3}" stroke="#ffffff" stroke-opacity=".25" stroke-width="1.4"/>'
    o += f'<path d="M-3 -34 L0 -40 L3 -34 Z" fill="{INK}"/>'
    return f'<g transform="translate({x} {y}) rotate({rot}) scale({s})">{o}</g>'


# ------------------------------------------------------------------ Huhn
def huhn(x=0, y=0, s=1.0):
    """Steht (Fußsohle y=0), schaut nach rechts."""
    o = ""
    for lx, fx in ((-8, -10), (8, 8)):
        o += f'<path d="M{lx} -30 L{fx} 0" stroke="#e8a23a" stroke-width="4" fill="none"/>'
        o += f'<path d="M{fx-9} 0 L{fx+11} 0 M{fx} 0 L{fx+7} -4" stroke="#e8a23a" stroke-width="3" fill="none"/>'
    body = path("M-46 -78 C-44 -92 -30 -98 -22 -86 C-16 -76 -4 -70 10 -72 C18 -78 18 -96 26 -104 "
                "C34 -112 48 -110 52 -98 C56 -86 52 -74 50 -62 C48 -40 30 -26 4 -26 C-26 -26 -46 -40 -50 -58 C-52 -66 -50 -72 -46 -78 Z")
    tailf = path("M-40 -70 C-56 -88 -58 -106 -48 -114 C-40 -104 -34 -92 -30 -80 Z")
    o += f'<path d="M50 -100 L64 -94 L50 -88 Z" fill="#e8a23a" stroke="{INK}" stroke-width="{W}"/>'
    kamm = path("M28 -108 C26 -118 34 -122 38 -114 C40 -124 48 -124 48 -114 C52 -120 58 -116 54 -106 C48 -104 38 -104 28 -108 Z")
    o += f'<g>{kamm.replace("/>", f" fill=\'#d8343a\' stroke=\'{INK}\' stroke-width=\'{W}\'/>")}</g>'
    o += silhouette([(tailf, "#b5653a"), (body, "#c97842")])
    cid = uid("c")
    m = fill(path("M30 -108 C20 -96 22 -80 36 -70 C46 -66 54 -74 56 -86 C56 -100 48 -112 30 -108 Z"), "#d98a4e")
    o += f'<clipPath id="{cid}">{body}</clipPath><g clip-path="url(#{cid})">{m}</g>'
    o += f'<path d="M50 -84 C56 -80 56 -72 50 -70 C46 -74 46 -80 50 -84 Z" fill="#d8343a" stroke="{INK}" stroke-width="2"/>'
    o += f'<path d="M-24 -64 C-10 -70 10 -66 20 -54 C8 -46 -10 -46 -24 -52 Z" fill="#a85a32" stroke="{INK}" stroke-width="2"/>'
    o += f'<path d="M-14 -58 C-6 -60 4 -58 10 -54" fill="none" stroke="{INK}" stroke-opacity=".4" stroke-width="1.4"/>'
    o += fill(ell(44, -94, 4.5, 4.5), "#f3d9b0") + eye(44, -94, 2.6)
    return f'<g transform="translate({x} {y}) scale({s})">{o}</g>'


# ------------------------------------------------------------------ Köpfe (für Schnabelvergleich)
def bussard_kopf(x=0, y=0, s=1.0):
    head = path("M-34 60 C-36 20 -26 -16 2 -26 C20 -32 36 -22 40 -8 C42 4 38 16 32 26 C28 38 26 50 24 62 Z")
    o = f'<path d="M34 -14 C46 -20 58 -12 58 2 C58 10 52 16 47 13 C50 6 46 0 38 2 Z" fill="#3a3d44" stroke="{INK}" stroke-width="{W}"/>'
    o += silhouette([(head, "#8a5a36")])
    cid = uid("c")
    m = (fill(ell(10, 34, 26, 20), "#efe2cc") + fill(ell(-4, 8, 22, 14, 20), "#6f4529")
         + "".join(fill(ell(-14 + i * 9, 30 + (i % 2) * 8, 3, 5), "#8a5a36") for i in range(5)))
    o += f'<clipPath id="{cid}">{head}</clipPath><g clip-path="url(#{cid})">{m}</g>'
    o += f'<path d="M30 -16 C36 -18 40 -14 40 -8 L34 -4 Z" fill="#f2c01d" stroke="{INK}" stroke-width="2"/>'
    o += f'<path d="M8 -20 C16 -24 26 -22 30 -16" fill="none" stroke="{INK}" stroke-width="2.4"/>'
    o += eye(20, -12, 4, ring="#c9a227")
    return f'<g transform="translate({x} {y}) scale({s})">{o}</g>'


def ente_kopf(x=0, y=0, s=1.0):
    head = path("M-28 62 C-30 24 -26 -6 -8 -20 C6 -30 28 -26 34 -12 C38 -2 36 8 30 16 C24 28 22 44 22 62 Z")
    o = f'<path d="M30 -8 C42 -10 58 -8 66 0 C69 5 65 10 58 9 C48 7 38 8 30 8 Z" fill="#f2c01d" stroke="{INK}" stroke-width="{W}"/>'
    o += f'<path d="M62 0 C66 2 67 6 64 8" fill="none" stroke="{INK}" stroke-width="2"/>'
    o += f'<path d="M36 2 C46 2 56 3 64 4" fill="none" stroke="{INK}" stroke-opacity=".5" stroke-width="1.3"/>'
    o += silhouette([(head, "#2f7d4f")])
    cid = uid("c")
    m = (fill(ell(10, -10, 16, 10, -20), "#3f9a62") + fill(path("M-40 36 C-10 30 14 30 40 36 L40 42 C14 36 -10 36 -40 42 Z"), "#f7f7f4")
         + fill(path("M-40 42 C-10 36 14 36 40 42 L40 80 L-40 80 Z"), "#7b4a32"))
    o += f'<clipPath id="{cid}">{head}</clipPath><g clip-path="url(#{cid})">{m}</g>'
    o += eye(18, -10, 3.4)
    return f'<g transform="translate({x} {y}) scale({s})">{o}</g>'


def lupe(inhalt, cx, cy, r, hg="#eef4ea"):
    cid = uid("l")
    return (f'<clipPath id="{cid}"><circle cx="{cx}" cy="{cy}" r="{r}"/></clipPath>'
            f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{hg}"/>'
            f'<g clip-path="url(#{cid})">{inhalt}</g>'
            f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="{INK}" stroke-width="3"/>')


def feder(x, y, s, rot, art):
    """art: deck, schwung, daune"""
    o = ""
    if art == "daune":
        for i in range(26):
            a = i * (360 / 26) + (i * 37) % 11
            ln = 22 + (i * 13) % 16
            rad = math.radians(a)
            ex, ey = ln * math.cos(rad), ln * math.sin(rad)
            bx, by = ex * 0.5 + ey * 0.22, ey * 0.5 - ex * 0.22
            o += f'<path d="M0 0 Q{bx} {by} {ex} {ey}" fill="none" stroke="#b9b2a5" stroke-width="3.2"/>'
            o += f'<path d="M0 0 Q{bx} {by} {ex} {ey}" fill="none" stroke="#fbf9f4" stroke-width="1.6"/>'
            for t in (0.45, 0.7):
                px, py = ex * t + (by - ey * 0.5) * 0.3, ey * t - (bx - ex * 0.5) * 0.3
                o += f'<path d="M{px} {py} l{ey*0.12+ex*0.1} {-ex*0.12+ey*0.1}" stroke="#d9d3c7" stroke-width="1.2"/>'
        o += f'<circle cx="0" cy="0" r="4.5" fill="#e8e2d6" stroke="{INK}" stroke-width="1.6"/>'
        o += f'<path d="M0 4.5 L0 22" stroke="{INK}" stroke-width="2.4"/>'
        return f'<g transform="translate({x} {y}) rotate({rot}) scale({s})">{o}</g>'
    if art == "schwung":
        vane = "M0 -100 C10 -86 14 -40 12 20 L2 64 L-2 64 C-6 20 -6 -40 -4 -86 Z"
        col, dark = "#5b6b7c", "#46525f"
    else:
        vane = "M0 -64 C22 -56 28 -16 20 18 C14 34 6 42 2 46 L-2 46 C-8 40 -18 30 -22 14 C-28 -14 -20 -56 0 -64 Z"
        col, dark = "#c98a4a", "#a86f37"
    o += f'<path d="{vane}" fill="{col}" stroke="{INK}" stroke-width="{W}"/>'
    # Flaum am Kielansatz
    base = 64 if art == "schwung" else 46
    for i in range(5):
        o += f'<path d="M0 {base-8+i*2} q{-10+i*4} 6 {-14+i*7} 14" fill="none" stroke="#d9d4ca" stroke-width="2.2"/>'
    # Äste
    top = -96 if art == "schwung" else -58
    cid = uid("f")
    aeste = "".join(f'<path d="M0 {yy} q-8 4 -16 11 M0 {yy} q8 4 16 11" fill="none" stroke="{dark}" stroke-width="1.2" stroke-opacity=".8"/>'
                    for yy in range(int(top) + 8, base - 8, 6))
    o += f'<clipPath id="{cid}"><path d="{vane}"/></clipPath><g clip-path="url(#{cid})">{aeste}</g>'
    o += f'<path d="{vane}" fill="none" stroke="{INK}" stroke-width="{W}"/>'
    if art == "deck":
        o += f'<path d="M-6 -30 l-14 8 M6 -12 l15 6" stroke="#f3ead8" stroke-width="2"/>'
    o += f'<path d="M0 {top} L0 {base+18}" stroke="{INK}" stroke-width="2.4"/>'
    o += f'<path d="M0 {base} L0 {base+18}" stroke="#f3ead8" stroke-width="1.2"/>'
    return f'<g transform="translate({x} {y}) rotate({rot}) scale({s})">{o}</g>'
