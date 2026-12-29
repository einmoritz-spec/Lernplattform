"""Zeichenhelfer für die Bilder der Wortschatzthemen (Regeln: README.md in diesem Ordner).
Fläche 120 × 120, das Motiv bleibt zwischen 12 und 108. Licht von links oben, keine Umrisse, kein <text>."""
from pathlib import Path
from math import sin, cos, pi, radians

EN = Path(__file__).resolve().parents[2]
# Farbname: hell, Grundton, dunkel
F = dict(
    navy=("#34497C", "#1F3159", "#131F3D"), blau=("#7FA6EA", "#4F7BCB", "#345796"), eis=("#E6EFFA", "#C3D6EF", "#97B3D8"),
    rot=("#F4796A", "#E2513F", "#B43527"), rosa=("#F9CFC5", "#F0AE9F", "#D98875"), gelb=("#FFDD86", "#F8BE3F", "#DC9820"),
    orange=("#F9AE6B", "#EE8640", "#C96424"), gruen=("#6CC09A", "#36946C", "#20694C"), salbei=("#C5DEC9", "#9CC3A6", "#6E9C7C"),
    petrol=("#4FA0A6", "#27757E", "#185058"), lila=("#9A86CC", "#6C579F", "#483873"), creme=("#FFFDF7", "#F6EEDD", "#DDD0B6"),
    sand=("#F3E1BF", "#E4C894", "#C6A266"), holz=("#D9A06A", "#B97B45", "#8C582C"), grau=("#EEF1F5", "#CBD2DD", "#97A2B4"),
    stahl=("#A9B4C6", "#7C889D", "#525D72"), schwarz=("#454D61", "#2B3142", "#1A1E2B"), weiss=("#FFFFFF", "#F4F6FA", "#D5DBE6"),
    haut1=("#FBDCC3", "#F1C09C", "#D89F78"), haut2=("#DDA679", "#C48657", "#A0683E"), haut3=("#996546", "#7A4B31", "#5B3521"),
)
# Hintergründe: oben links, unten rechts
G = dict(navy=("#33487B", "#1A2A4F"), blau=("#A9C6F0", "#7FA5DF"), eis=("#DCE8F7", "#B9CFEC"), rot=("#F08373", "#DB5443"), rosa=("#FBDDD4", "#F2B9AB"),
    gelb=("#FFE09A", "#F7C351"), gruen=("#7CC5A3", "#469D78"), salbei=("#D5E7D6", "#A9CBB1"), petrol=("#4E9AA1", "#256A74"), lila=("#A896D4", "#7560AB"),
    creme=("#FBF3E2", "#EADBBD"), abend=("#F9B27C", "#E2674F"), nacht=("#24365F", "#0F1A35"))
_d, _n, _c = [], [0], {}

def _id(): _n[0] += 1; return f"a{_n[0]}"
def z(x): return f"{x:.1f}".rstrip("0").rstrip(".") if isinstance(x, float) else str(x)
def verlauf(c1, c2, w=45, a1=1, a2=1):
    k = (c1, c2, w, a1, a2)
    if k not in _c:
        i = _c[k] = _id(); x, y = cos(radians(w)) / 2, sin(radians(w)) / 2
        _d.append(f'<linearGradient id="{i}" x1="{z(.5-x)}" y1="{z(.5-y)}" x2="{z(.5+x)}" y2="{z(.5+y)}"><stop stop-color="{c1}"' + (f' stop-opacity="{a1}"' if a1 != 1 else "") + f'/><stop offset="1" stop-color="{c2}"' + (f' stop-opacity="{a2}"' if a2 != 1 else "") + '/></linearGradient>')
    return f"url(#{_c[k]})"
def f(n):
    """'rot' Verlauf hell → Grundton, 'rot.' Grundton, 'rot+' hell, 'rot-' dunkel, 'rot~' Verlauf Grundton → dunkel, sonst Farbwert"""
    if n[0] == "#" or n.startswith("url(") or n == "none": return n
    e = n[-1]
    if e in ".+-~":
        h, m, d = F[n[:-1]]; return {".": m, "+": h, "-": d}.get(e) or verlauf(m, d)
    return verlauf(*F[n][:2])
def R(x, y, w, h, c, r=0, e=""): return f'<rect x="{z(x)}" y="{z(y)}" width="{z(w)}" height="{z(h)}"' + (f' rx="{z(r)}"' if r else "") + f' fill="{f(c)}"{" "+e if e else ""}/>'
def K(x, y, r, c, e=""): return f'<circle cx="{z(x)}" cy="{z(y)}" r="{z(r)}" fill="{f(c)}"{" "+e if e else ""}/>'
def E(x, y, a, b, c, w=0, e=""): return f'<ellipse cx="{z(x)}" cy="{z(y)}" rx="{z(a)}" ry="{z(b)}" fill="{f(c)}"' + (f' transform="rotate({z(w)} {z(x)} {z(y)})"' if w else "") + f'{" "+e if e else ""}/>'
def P(d, c, e=""): return f'<path d="{d}" fill="{f(c)}"{" "+e if e else ""}/>'
def L(d, c, w=3, e=""): return f'<path d="{d}" fill="none" stroke="{f(c)}" stroke-width="{z(w)}" stroke-linecap="round" stroke-linejoin="round"{" "+e if e else ""}/>'
def T(s, x=0, y=0, w=0, k=1, kx=None):
    t = (f"translate({z(x)} {z(y)})" if x or y else "") + (f" rotate({z(w)})" if w else "") + (f" scale({kx if kx is not None else k} {k})" if k != 1 or kx is not None else "")
    return f'<g transform="{t.strip()}">{s}</g>'
def in_(form, s):
    """s nur innerhalb von form"""
    i = _id(); _d.append(f'<clipPath id="{i}">{form}</clipPath>'); return f'<g clip-path="url(#{i})">{s}</g>'
def S(form, x, a=.16, s=None):
    """form mit Schattenseite rechts von x (oder eigener Schattenform s)"""
    return form + in_(form, s or R(x, -60, 240, 240, "#0F1B33", 0, f'opacity="{a}"'))
def boden(x, y, a, b=None, k=.34):
    """weicher Schatten am Boden"""
    if "b" not in _c:
        _c["b"] = _id(); _d.append(f'<radialGradient id="{_c["b"]}"><stop stop-color="#0F1B33"/><stop offset=".45" stop-color="#0F1B33" stop-opacity=".6"/><stop offset="1" stop-color="#0F1B33" stop-opacity="0"/></radialGradient>')
    return E(x, y, a, b or a * .16, f"url(#{_c['b']})", 0, f'opacity="{k}"')
def glanz(d, w=2.4, a=.55): return L(d, "#fff", w, f'opacity="{a}"')
def hof(x=60, y=56, r=44, a=.3): return K(x, y, r, "#fff", f'opacity="{a}"')
def grund(n): return R(0, 0, 120, 120, verlauf(*G[n], 50))
_s = {}
def wort(t, x, y, gr, c, mitte=True):
    """Buchstaben als Pfad (Bricolage Grotesque 800), y = Grundlinie"""
    from fontTools.ttLib import TTFont
    from fontTools.pens.svgPathPen import SVGPathPen
    from fontTools.pens.transformPen import TransformPen
    if not _s: q = TTFont(EN / "assets/fonts/bricolage-grotesque-latin-800-normal.woff2"); _s.update(g=q.getGlyphSet(), c=q.getBestCmap(), u=q["head"].unitsPerEm)
    k = gr / _s["u"]; br = [_s["g"][_s["c"][ord(a)]].width * k for a in t]; d = ""
    if mitte: x -= sum(br) / 2
    for a, b in zip(t, br):
        p = SVGPathPen(_s["g"], ntos=lambda v: z(round(float(v), 1))); _s["g"][_s["c"][ord(a)]].draw(TransformPen(p, (k, 0, 0, -k, x, y))); d += p.getCommands(); x += b
    return P(d, c)

BILDER = {}
def bild(i, g):
    def deko(fn): BILDER[i] = (g, fn); return fn
    return deko
def svg(i):
    _d.clear(); _c.clear(); _n[0] = 0
    g, fn = BILDER[i]; s = grund(g) + fn()
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><defs>{"".join(_d)}</defs>{s}</svg>\n'
