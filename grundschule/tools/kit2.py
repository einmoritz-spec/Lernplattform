"""Zeichen-Kit 2 (Dez. 2026): Formen mit weicher Schattierung und Glanz, saubere Figuren.

Grundsätze
- Kontur INK, Stärke um 2.5 (wie bisher, damit alles zum Portal passt).
- Jede Fläche kann eine Schattenseite (unten rechts) und einen Glanz (oben links) bekommen: form().
- Figuren haben immer genau zwei Arme, Gelenke an den richtigen Stellen.
- Themenbilder: transparenter Hintergrund, weicher Bodenschatten statt Bodenstreifen.
"""
import math
import random
from svgkit import T, TW, INK

W = 2.5
_n = [0]


def uid(p="q"):
    _n[0] += 1
    return f"{p}{_n[0]}"


def reset():
    _n[0] = 0


# ---------------------------------------------------------------- Farben
def _rgb(h):
    h = h.lstrip("#")
    return [int(h[i:i + 2], 16) for i in (0, 2, 4)]


def _hex(c):
    return "#" + "".join(f"{max(0, min(255, round(v))):02x}" for v in c)


def mix(a, b, t):
    A, B = _rgb(a), _rgb(b)
    return _hex([A[i] + (B[i] - A[i]) * t for i in range(3)])


def dunkel(f, t=.2):
    return mix(f, "#1b2236", t)


def hell(f, t=.35):
    return mix(f, "#ffffff", t)


# ---------------------------------------------------------------- Pfad-Helfer
def d_kreis(x, y, r):
    return f"M{x - r} {y}a{r} {r} 0 1 0 {2 * r} 0a{r} {r} 0 1 0 {-2 * r} 0Z"


def d_ell(x, y, rx, ry):
    return f"M{x - rx} {y}a{rx} {ry} 0 1 0 {2 * rx} 0a{rx} {ry} 0 1 0 {-2 * rx} 0Z"


def d_rr(x, y, w, h, r=0):
    r = min(r, w / 2, h / 2)
    if not r:
        return f"M{x} {y}h{w}v{h}h{-w}Z"
    return (f"M{x + r} {y}h{w - 2 * r}a{r} {r} 0 0 1 {r} {r}v{h - 2 * r}a{r} {r} 0 0 1 {-r} {r}"
            f"h{-(w - 2 * r)}a{r} {r} 0 0 1 {-r} {-r}v{-(h - 2 * r)}a{r} {r} 0 0 1 {r} {-r}Z")


def f2(v):
    return f"{v:.2f}".rstrip("0").rstrip(".")


# ---------------------------------------------------------------- Grundformen
def G(inhalt, x=0, y=0, s=1, rot=0, sx=None):
    t = f"translate({f2(x)} {f2(y)})"
    if rot:
        t += f" rotate({f2(rot)})"
    if sx is not None:
        t += f" scale({f2(sx)} {f2(s)})"
    elif s != 1:
        t += f" scale({f2(s)})"
    return f'<g transform="{t}">{inhalt}</g>'


def P(d, f="none", st=INK, sw=W, extra=""):
    s = f' stroke="{st}" stroke-width="{f2(sw)}"' if st else ' stroke="none"'
    return f'<path d="{d}" fill="{f}"{s}{extra}/>'


def L(x1, y1, x2, y2, st=INK, sw=W, extra=""):
    return f'<path d="M{f2(x1)} {f2(y1)}L{f2(x2)} {f2(y2)}" fill="none" stroke="{st}" stroke-width="{f2(sw)}"{extra}/>'


def C(x, y, r, f="none", st=INK, sw=W, extra=""):
    s = f' stroke="{st}" stroke-width="{f2(sw)}"' if st else ' stroke="none"'
    return f'<circle cx="{f2(x)}" cy="{f2(y)}" r="{f2(r)}" fill="{f}"{s}{extra}/>'


def E(x, y, rx, ry, f="none", st=INK, sw=W, rot=0, extra=""):
    s = f' stroke="{st}" stroke-width="{f2(sw)}"' if st else ' stroke="none"'
    t = f' transform="rotate({f2(rot)} {f2(x)} {f2(y)})"' if rot else ""
    return f'<ellipse cx="{f2(x)}" cy="{f2(y)}" rx="{f2(rx)}" ry="{f2(ry)}" fill="{f}"{s}{t}{extra}/>'


def R(x, y, w, h, f="none", r=0, st=INK, sw=W, extra=""):
    s = f' stroke="{st}" stroke-width="{f2(sw)}"' if st else ' stroke="none"'
    return f'<rect x="{f2(x)}" y="{f2(y)}" width="{f2(w)}" height="{f2(h)}" rx="{f2(r)}" fill="{f}"{s}{extra}/>'


def clip(d, inhalt):
    c = uid("c")
    return f'<clipPath id="{c}"><path d="{d}"/></clipPath><g clip-path="url(#{c})">{inhalt}</g>'


def form(d, f, sh=None, dx=-3.5, dy=-3.5, hl=None, st=INK, sw=W, innen=""):
    """Fläche mit Schattenseite: Grundfarbe wird nach oben links versetzt, darunter bleibt
    unten rechts ein Streifen der Schattenfarbe stehen. hl=(x,y,rx,ry) setzt einen Glanz."""
    if sh is False:
        teile = P(d, f, None)
    else:
        sh = sh or dunkel(f, .16)
        teile = P(d, sh, None) + f'<path d="{d}" fill="{f}" transform="translate({f2(dx)} {f2(dy)})"/>'
    if hl:
        x, y, rx, ry = hl[:4]
        teile += E(x, y, rx, ry, "#ffffff", None, rot=hl[4] if len(hl) > 4 else 0, extra=' opacity=".45"')
    teile += innen
    return clip(d, teile) + (P(d, "none", st, sw) if st else "")


def kreis(x, y, r, f, sh=None, hl=True, st=INK, sw=W, dx=None, innen=""):
    k = r * .14
    h = (x - r * .38, y - r * .42, r * .26, r * .17, -35) if hl else None
    return form(d_kreis(x, y, r), f, sh, -(dx or k), -(dx or k), h, st, sw, innen)


def schatten(x, y, rx, ry=None, o=.12):
    return E(x, y, rx, ry or rx * .18, INK, None, extra=f' opacity="{o}"')


def T_(text, x, y, size=14, fill=INK, anchor="middle", weight=800):
    return T(text, x, y, size, fill, anchor, weight)


def svg(inhalt, w=300, h=200):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" '
            f'stroke-linecap="round" stroke-linejoin="round">{inhalt}</svg>')


def pfeil(x1, y1, x2, y2, st=INK, sw=2.5, spitze=7, bogen=0):
    """Pfeil mit sauberer Spitze; bogen>0 krümmt nach links (in Laufrichtung)."""
    if bogen:
        mx, my = (x1 + x2) / 2, (y1 + y2) / 2
        nx, ny = -(y2 - y1), (x2 - x1)
        l = math.hypot(nx, ny) or 1
        cx, cy = mx + nx / l * bogen, my + ny / l * bogen
        d = f"M{f2(x1)} {f2(y1)}Q{f2(cx)} {f2(cy)} {f2(x2)} {f2(y2)}"
        a = math.atan2(y2 - cy, x2 - cx)
    else:
        d = f"M{f2(x1)} {f2(y1)}L{f2(x2)} {f2(y2)}"
        a = math.atan2(y2 - y1, x2 - x1)
    s = spitze
    p1 = (x2 - s * math.cos(a - .5), y2 - s * math.sin(a - .5))
    p2 = (x2 - s * math.cos(a + .5), y2 - s * math.sin(a + .5))
    return (P(d, "none", st, sw) +
            P(f"M{f2(p1[0])} {f2(p1[1])}L{f2(x2)} {f2(y2)}L{f2(p2[0])} {f2(p2[1])}", "none", st, sw))


# ---------------------------------------------------------------- Figuren
HAUT = ["#f6d4b4", "#e9b98f", "#c98d62", "#9a6440", "#6e4529"]
HAAR = {"blond": "#e8b84a", "hellbraun": "#b47a3c", "braun": "#6b4428", "schwarz": "#2b2321", "rot": "#c9562c",
        "grau": "#c8c4bf"}


def _glied(pts, farbe, breite=7.5, kontur=12):
    d = "M" + " L".join(f"{f2(x)} {f2(y)}" for x, y in pts)
    return P(d, "none", INK, kontur) + P(d, "none", farbe, breite)


def _arm(seite, pose, haut, aermel, kurz=True):
    """seite: -1 links (Bildsicht), +1 rechts. Gibt (hinten, vorne) zurück.
    Posen: unten, winken, hoch, huefte, zeigen, halten (Hand vor dem Bauch), hand (Hand reichen)."""
    sx, sy = 15 * seite, -88
    P_ = {
        "unten": [(sx, sy), (sx + 9 * seite, sy + 20), (sx + 10 * seite, sy + 38)],
        "winken": [(sx, sy), (sx + 20 * seite, sy - 8), (sx + 26 * seite, sy - 30)],
        "hoch": [(sx, sy), (sx + 14 * seite, sy - 20), (sx + 22 * seite, sy - 42)],
        "huefte": [(sx, sy), (sx + 19 * seite, sy + 14), (sx + 7 * seite, sy + 30)],
        "zeigen": [(sx, sy), (sx + 20 * seite, sy + 6), (sx + 38 * seite, sy - 2)],
        "halten": [(sx, sy), (sx + 6 * seite, sy + 20), (sx - 6 * seite, sy + 26)],
        "hand": [(sx, sy), (sx + 8 * seite, sy + 19), (sx + 19 * seite, sy + 27)],
        "schwingen": [(sx, sy), (sx + 10 * seite, sy + 16), (sx + 22 * seite, sy + 22)],
    }[pose]
    (ax, ay), (ex, ey), (hx, hy) = P_
    oben = [(ax, ay), (ax + (ex - ax) * (.6 if kurz else 1.0), ay + (ey - ay) * (.6 if kurz else 1.0))]
    s = _glied([(ax, ay), (ex, ey), (hx, hy)], haut, 9, 13.5)
    if kurz:
        s += P(f"M{f2(oben[0][0])} {f2(oben[0][1])}L{f2(oben[1][0])} {f2(oben[1][1])}", "none", INK, 15.5)
        s += P(f"M{f2(oben[0][0])} {f2(oben[0][1])}L{f2(oben[1][0])} {f2(oben[1][1])}", "none", aermel, 11)
    else:
        dd = f"M{f2(ax)} {f2(ay)}L{f2(ex)} {f2(ey)}L{f2(ex + (hx - ex) * .8)} {f2(ey + (hy - ey) * .8)}"
        s += P(dd, "none", INK, 15) + P(dd, "none", aermel, 10.5)
    s += C(hx, hy, 6, haut, INK, 2.2)
    return s, (hx, hy)


def kind(x=0, y=0, s=1, haut=0, haar="braun", frisur="kurz", shirt="#2d6cdf", hose="#2b3d66",
         arme=("unten", "unten"), rock=False, schuhe="#3a3a44", blick=0, mund="laecheln", lang=False,
         extra_vorne="", extra_hinten="", streifen=None, flip=False, lb=0, sitzen=False, kragen=None):
    """Kind, Füße auf (x, y). Höhe ca. 150·s. Arme: (links, rechts) aus Bildsicht."""
    hc = HAUT[haut] if isinstance(haut, int) else haut
    hr = HAAR.get(haar, haar)
    hd = dunkel(hr, .22)
    o = extra_hinten
    beine = ""
    if sitzen:
        # sitzend: Oberschenkel nach vorn (rechts), Unterschenkel hängen
        beine += form("M-15 -56 L22 -56 Q28 -56 28 -48 L28 -42 L-15 -42 Z", hose, dx=0, dy=-2.5)
        beine += form(d_rr(16, -48, 13, 36, 4), hose, dx=-2.5, dy=0)
        beine += form("M14 -2 C12 -10 18 -13 24 -13 L30 -13 L31 -2 Z", schuhe, sh=False)
        o += beine
        lb = 0
    # Beine
    if sitzen:
        pass
    elif rock:
        o += _glied([(-8, -52 - lb), (-8, -10)], hc, 9, 13.5) + _glied([(8, -52 - lb), (8, -10)], hc, 9, 13.5)
    else:
        o += form(d_rr(-15, -56 - lb, 14, 48 + lb, 4), hose, dx=-2.5, dy=0) + form(d_rr(1, -56 - lb, 14, 48 + lb, 4), hose, dx=-2.5, dy=0)
        o += form(f"M-16 {-60 - lb} L16 {-60 - lb} L16 {-46 - lb} Q0 {-43 - lb} -16 {-46 - lb} Z", hose, dx=0, dy=-2)
    if not sitzen:
        o += form("M-17 0 C-19 -8 -14 -11 -8 -11 L-2 -11 L-1 0 Z", schuhe, sh=False)
        o += form("M17 0 C19 -8 14 -11 8 -11 L2 -11 L1 0 Z", schuhe, sh=False)
    unten, o = o, ""
    # Haare hinten (lang, Zöpfe)
    if frisur == "lang":
        o += form("M-24 -124 C-28 -96 -26 -84 -18 -78 L18 -78 C26 -84 28 -96 24 -124 Z", hr, hd, dx=2)
    if frisur == "pferdeschwanz":
        o += form("M20 -134 C40 -134 44 -110 34 -96 C30 -108 26 -118 16 -122 Z", hr, hd)

    # Arme (hinter dem Körper liegen nur hochgestreckte Arme nicht – alle vorne)
    la, (lhx, lhy) = _arm(-1, arme[0], hc, shirt, not lang)
    ra, (rhx, rhy) = _arm(1, arme[1], hc, shirt, not lang)
    # Hals
    o += R(-6, -102, 12, 12, hc, 3, INK, 2.2)
    # Rumpf
    if rock:
        rumpf = "M-21 -82 Q-21 -95 -9 -95 L9 -95 Q21 -95 21 -82 L25 -48 Q0 -43 -25 -48 Z"
    else:
        rumpf = "M-21 -82 Q-21 -95 -9 -95 L9 -95 Q21 -95 21 -82 L19 -53 Q0 -49 -19 -53 Z"
    innen = ""
    if streifen:
        for yy in (-80, -70, -60):
            innen += R(-24, yy, 48, 4.5, streifen, 0, None)
    VORNE = ("halten",)
    o += (la if arme[0] not in VORNE else "") + (ra if arme[1] not in VORNE else "")
    o += form(rumpf, shirt, dx=-4.5, dy=0, innen=innen)
    o += P("M-6 -94 Q0 -88 6 -94", "none", INK, 2)
    if kragen:
        o += kragen
    o += (la if arme[0] in VORNE else "") + (ra if arme[1] in VORNE else "")
    # Kopf
    o += C(-23, -121, 5.2, hc, INK, 2.2) + C(23, -121, 5.2, hc, INK, 2.2)
    o += form(d_kreis(0, -124, 24), hc, dunkel(hc, .1), dx=-3, dy=-2)
    # Gesicht
    bx = blick * 2.5
    for ex in (-8.5, 8.5):
        o += E(ex + bx, -122, 2.8, 3.4, INK, None) + C(ex + bx + .9, -123.3, 1, "#fff", None)
    o += E(-14, -113.5, 4.2, 2.6, "#f3998d", None, extra=' opacity=".45"')
    o += E(14, -113.5, 4.2, 2.6, "#f3998d", None, extra=' opacity=".45"')
    if mund == "laecheln":
        o += P(f"M{f2(-5 + bx)} -113.5 Q{f2(bx)} -108 {f2(5 + bx)} -113.5", "none", INK, 2.2)
    elif mund == "lachen":
        o += P(f"M{f2(-6 + bx)} -114 Q{f2(bx)} -105 {f2(6 + bx)} -114 Z", "#7a2e2a", INK, 2)
    elif mund == "o":
        o += E(bx, -111.5, 2.6, 3.2, "#7a2e2a", INK, 1.8)
    elif mund == "neutral":
        o += L(-3.5 + bx, -111.5, 3.5 + bx, -111.5, INK, 2.2)
    # Augenbrauen
    o += P(f"M{f2(-11 + bx)} -129.5 Q{f2(-8.5 + bx)} -131.5 {f2(-6 + bx)} -129.5", "none", dunkel(hr, .35), 1.8)
    o += P(f"M{f2(6 + bx)} -129.5 Q{f2(8.5 + bx)} -131.5 {f2(11 + bx)} -129.5", "none", dunkel(hr, .35), 1.8)
    # Frisuren vorne
    if frisur == "kurz":
        o += form("M-24.5 -121 C-27 -146 -6 -154 6 -150 C20 -148 28 -138 24.5 -121 C22 -132 14 -136 4 -135 "
                  "C-4 -134 -8 -138 -12 -136 C-18 -134 -22 -128 -24.5 -121 Z", hr, hd, dx=-2, dy=-2)
    elif frisur == "stoppel":
        o += form("M-23.5 -126 C-22 -146 22 -146 23.5 -126 C16 -138 -16 -138 -23.5 -126 Z", hr, hd, dx=-1, dy=-1)
    elif frisur in ("lang", "pferdeschwanz", "zoepfe"):
        o += form("M-25 -118 C-28 -146 -10 -152 0 -151 C10 -152 28 -146 25 -118 C22 -130 14 -138 3 -139 "
                  "L0 -134 L-3 -139 C-14 -138 -22 -130 -25 -118 Z", hr, hd, dx=-2, dy=-2)
        if frisur == "zoepfe":
            for sxx in (-1, 1):
                o += form(d_kreis(29 * sxx, -134, 8.5), hr, hd, dx=-1.5, dy=-1.5)
                o += R(22 * sxx - 3, -138, 6, 8, "#ef6f8f", 2, INK, 1.8) if False else ""
                o += C(23.5 * sxx, -131, 3, "#ef6f8f", INK, 1.8)
    elif frisur == "locken":
        d = ("M-26 -118 C-34 -124 -30 -136 -24 -138 C-26 -150 -12 -156 -6 -150 C-2 -158 12 -158 14 -150 "
             "C22 -154 32 -146 28 -138 C34 -134 34 -122 26 -118 C24 -128 18 -134 10 -134 C4 -131 -4 -131 -10 -134 "
             "C-18 -134 -24 -128 -26 -118 Z")
        o += form(d, hr, hd, dx=-2, dy=-2)
    elif frisur == "dutt":
        o += form(d_kreis(0, -152, 9), hr, hd)
        o += form("M-24.5 -120 C-27 -146 -10 -150 0 -149 C10 -150 27 -146 24.5 -120 C20 -134 10 -138 0 -138 "
                  "C-10 -138 -20 -134 -24.5 -120 Z", hr, hd, dx=-2, dy=-2)
    elif frisur == "baby":
        o += P("M-2 -148 C-6 -156 4 -158 3 -151", "none", hr, 2.5)
    o += extra_vorne
    o = unten + G(o, 0, -lb) if lb else unten + o
    return G(o, x, y, s, sx=-s if flip else None)


def erwachsener(x=0, y=0, s=1, **kw):
    """Erwachsener: Kind-Baukasten, aber gestreckt (Beine/Rumpf länger)."""
    inner = kind(0, 0, 1, **kw)
    return G(inner, x, y, s)


# ---------------------------------------------------------------- Natur
def gras_buesche(x, y, s=1, f="#3fa36a"):
    return G(P("M-10 0 Q-9 -12 -14 -20 M-4 0 Q-3 -16 -2 -24 M3 0 Q5 -12 10 -18 M8 0 Q11 -8 16 -11",
               "none", f, 2.6), x, y, s)


def blatt_d(l=30, b=11):
    return f"M0 0 C{b} {-l * .25} {b} {-l * .75} 0 {-l} C{-b} {-l * .75} {-b} {-l * .25} 0 0 Z"


def blatt(x, y, rot=0, l=30, b=11, f="#3fa36a", ader=True, s=1):
    o = form(blatt_d(l, b), f, dunkel(f, .14), dx=-2, dy=0)
    if ader:
        o += P(f"M0 -2 L0 {-l + 4}", "none", dunkel(f, .3), 1.6)
    return G(o, x, y, s, rot)


def baby(x=0, y=0, s=1, haut=0, strampler="#a9d0f5", haar="braun"):
    """Sitzendes Baby, Boden bei y."""
    hc = HAUT[haut]
    o = ""
    o += form("M-24 0 C-30 -20 -18 -40 0 -40 C18 -40 30 -20 24 0 Z", strampler, dx=-3, dy=-1)
    o += form(d_ell(-18, -4, 11, 7), strampler, dx=-1.5, dy=-1.5) + form(d_ell(18, -4, 11, 7), strampler, dx=-1.5, dy=-1.5)
    o += C(-27, -5, 5, hc, INK, 2) + C(27, -5, 5, hc, INK, 2)
    o += _glied([(-16, -30), (-22, -16)], strampler, 9, 13.5) + C(-22, -14, 5, hc, INK, 2)
    o += _glied([(16, -30), (22, -16)], strampler, 9, 13.5) + C(22, -14, 5, hc, INK, 2)
    o += C(-20, -60, 4.5, hc, INK, 2) + C(20, -60, 4.5, hc, INK, 2)
    o += form(d_kreis(0, -62, 21), hc, dunkel(hc, .1), dx=-3, dy=-2)
    for ex in (-7, 7):
        o += E(ex, -60, 2.4, 2.9, INK, None) + C(ex + .8, -61.2, .9, "#fff", None)
    o += E(-12, -53, 3.6, 2.2, "#f3998d", None, extra=' opacity=".5"') + E(12, -53, 3.6, 2.2, "#f3998d", None, extra=' opacity=".5"')
    o += P("M-4 -52 Q0 -48 4 -52", "none", INK, 2)
    o += P("M-1 -82 C-6 -90 4 -93 4 -86", "none", HAAR.get(haar, haar), 2.6)
    return G(o, x, y, s)


def uform(ds, f, sh=None, dx=-3.5, dy=-3.5, innen="", sw=W, st=INK):
    """Vereinigung mehrerer Flächen mit gemeinsamer Außenkontur (keine Linien im Inneren).
    Jede Teilfläche wird einzeln beschnitten (robuster als ein clipPath mit mehreren Kindern)."""
    o = "".join(P(d, st or f, st or f, sw * 2) for d in ds)
    sh = dunkel(f, .16) if sh is None else sh
    body = "".join(P(d, sh, None) for d in ds)
    body += f'<g transform="translate({f2(dx)} {f2(dy)})">' + "".join(P(d, f, None) for d in ds) + "</g>"
    for d in ds:
        o += clip(d, body + innen)
    return o


def uclip(ds, inhalt):
    return "".join(clip(d, inhalt) for d in ds)


def d_ellr(cx, cy, rx, ry, rot):
    """Gedrehte Ellipse als Pfad."""
    pts = []
    a = math.radians(rot)
    for i in range(48):
        t = 2 * math.pi * i / 48
        x, y = rx * math.cos(t), ry * math.sin(t)
        pts.append((cx + x * math.cos(a) - y * math.sin(a), cy + x * math.sin(a) + y * math.cos(a)))
    return glatt(pts, True)


def glatt(pts, zu=False):
    """Catmull-Rom durch Punkte -> weicher Pfad."""
    n = len(pts)
    if n < 3:
        return "M" + " L".join(f"{f2(x)} {f2(y)}" for x, y in pts)
    d = f"M{f2(pts[0][0])} {f2(pts[0][1])}"
    rng = range(n) if zu else range(n - 1)
    for i in rng:
        p0 = pts[(i - 1) % n] if zu or i > 0 else pts[i]
        p1 = pts[i]
        p2 = pts[(i + 1) % n]
        p3 = pts[(i + 2) % n] if zu or i + 2 < n else p2
        c1 = (p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6)
        c2 = (p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6)
        d += f"C{f2(c1[0])} {f2(c1[1])} {f2(c2[0])} {f2(c2[1])} {f2(p2[0])} {f2(p2[1])}"
    return d + ("Z" if zu else "")


# ---------------------------------------------------------------- Singvogel (sitzend, nach rechts)
def singvogel(x, y, s=1, farben=None, schnabel="spitz", schwanz="mittel", beine="#b97a56", augring=None,
              extra="", haltung=0):
    """Parametrischer Singvogel. y = Oberkante des Astes. farben: Grund, Kappe, Wange, Kehle, Brust, Bauch,
    Fluegel, Fluegelband, Augenstreif, Nacken, Kehlfleck, Brustband."""
    F = dict(grund="#8b7558")
    F.update(farben or {})
    g = F["grund"]
    kopf = d_kreis(24, -84, 21)
    koerper = d_ellr(0, -50, 41, 32, -30)
    schw = {"kurz": "M-30 -36 L-58 -14 C-60 -8 -56 -4 -50 -6 L-20 -24 Z",
            "mittel": "M-30 -36 L-70 -4 C-72 2 -66 6 -60 2 L-20 -24 Z",
            "lang": "M-30 -36 L-104 22 C-108 28 -100 32 -94 26 L-18 -22 Z"}[schwanz]
    o = ""
    # Beine
    for bx in (-4, 10):
        o += L(bx, -22, bx - 2, 0, beine, 3.2)
        o += P(f"M{bx - 10} 1 L{bx - 2} -1 L{bx + 7} 1", "none", beine, 2.6)
    o += form(schw, F.get("schwanz", dunkel(g, .12)), dx=-2, dy=-2)
    zonen = ""
    def Z(key, d, sh=False):
        nonlocal zonen
        if key in F and F[key]:
            zonen += P(d, F[key], None)
    Z("nacken", "M-6 -98 L30 -110 L40 -100 L20 -76 L-8 -64 Z")
    Z("brust", "M26 -74 C40 -70 48 -56 44 -36 C38 -20 22 -12 8 -14 C14 -34 18 -56 26 -74 Z")
    Z("bauch", "M-30 -20 C-10 -26 20 -30 46 -40 L46 10 L-40 10 Z")
    Z("kehle", "M22 -78 C34 -78 46 -72 46 -60 C40 -54 30 -54 22 -60 Z")
    Z("kappe", "M-4 -86 C2 -112 46 -114 50 -88 C42 -92 34 -94 26 -94 C16 -94 6 -90 -4 -86 Z")
    Z("wange", d_ell(30, -80, 11, 8))
    Z("augenstreif", "M8 -88 C18 -90 34 -90 46 -86 L46 -82 C34 -85 18 -85 8 -83 Z")
    Z("kehlfleck", "M28 -74 C34 -74 40 -70 40 -64 C36 -60 30 -60 26 -64 Z")
    Z("brustband", "M30 -66 C34 -54 32 -38 24 -24 L18 -26 C24 -40 26 -54 24 -66 Z")
    Z("halsband", "M8 -70 C16 -64 30 -62 42 -68 L44 -64 C30 -58 14 -60 6 -66 Z")
    zonen += F.get("muster", "")
    o += uform([koerper, kopf], g, dunkel(g, .14), dx=-3.5, dy=-3.5, innen=zonen)
    # Flügel
    fl = "M10 -66 C-6 -76 -34 -62 -48 -30 C-50 -24 -44 -22 -38 -26 C-16 -34 6 -42 12 -56 Z"
    fl_innen = ""
    if F.get("band"):
        fl_innen += P("M2 -62 C-10 -60 -22 -52 -30 -42", "none", F["band"], 4.5)
        if F.get("band2"):
            fl_innen += P("M8 -54 C-2 -50 -12 -44 -18 -38", "none", F["band2"], 3.5)
    fl_innen += P("M-14 -40 C-24 -36 -34 -30 -42 -26 M-8 -46 C-18 -42 -28 -36 -36 -30", "none", dunkel(F.get("fluegel", g), .3), 1.6)
    o += form(fl, F.get("fluegel", dunkel(g, .08)), dx=-2.5, dy=-2.5, innen=fl_innen)
    # Auge
    if augring:
        o += C(33, -88, 5.2, augring, INK, 1.4)
    o += C(33, -88, 3.6, INK, None) + C(34.2, -89.3, 1.2, "#fff", None)
    # Schnabel
    sf = F.get("schnabel", "#3a3530")
    if schnabel == "spitz":
        o += P("M43 -88 L60 -83 L43 -79 Z", sf, INK, 2)
    elif schnabel == "kegel":
        o += P("M42 -91 C50 -90 58 -86 59 -83 C56 -80 48 -78 42 -78 Z", sf, INK, 2) + L(43, -84, 57, -83, INK, 1.2)
    elif schnabel == "kurz":
        o += P("M43 -87 L54 -83 L43 -80 Z", sf, INK, 2)
    elif schnabel == "lang":
        o += P("M42 -89 L70 -82 L42 -79 Z", sf, INK, 2)
    elif schnabel == "kraeftig":
        o += P("M42 -91 C54 -90 66 -86 68 -82 C60 -80 50 -78 42 -78 Z", sf, INK, 2)
    o += extra
    return G(o, x, y, s, haltung)


def ast(x1, x2, y, f="#8a5a3b", blaetter=True):
    d = (f"M{x1} {y + 1} C{x1 + (x2 - x1) * .3} {y - 3} {x1 + (x2 - x1) * .7} {y + 1} {x2} {y - 2} "
         f"L{x2 + 1} {y + 7} C{x1 + (x2 - x1) * .7} {y + 10} {x1 + (x2 - x1) * .3} {y + 8} {x1} {y + 10} Z")
    o = form(d, f, dx=0, dy=-2.5)
    if blaetter:
        o += G(form(blatt_d(16, 6.5), "#5fae6e", dx=-1.5, dy=0), x1 + 18, y + 2, 1, -65)
        o += G(form(blatt_d(14, 6), "#4c9b5d", dx=-1.5, dy=0), x2 - 16, y, 1, 62)
    return o


def zeiger(tx, ty, px, py, text, anchor="start", size=15, farbe=INK, linie="#8b95a5", weight=800):
    """Beschriftung mit Führungslinie: Text bei (tx,ty), Punkt bei (px,py)."""
    w = TW(text, size, 800 if weight == 800 else 700)
    if anchor == "start":
        lx = tx - 6
    elif anchor == "end":
        lx = tx + 6
    else:
        lx = tx
    o = L(lx, ty - size * .33, px, py, linie, 1.6) + C(px, py, 2.6, linie, "#ffffff", 1.4)
    o += T(text, tx, ty, size, farbe, anchor, weight)
    return o


# ---------------------------------------------------------------- Pflanzen-Kit
GR = "#3fa36a"
GRD = "#2f8a55"


def stiel(x1, y1, x2, y2, bogen=0, f=GRD, sw=3.4):
    mx, my = (x1 + x2) / 2 + bogen, (y1 + y2) / 2
    d = f"M{f2(x1)} {f2(y1)} Q{f2(mx)} {f2(my)} {f2(x2)} {f2(y2)}"
    return P(d, "none", INK, sw + 3.6) + P(d, "none", f, sw)


def tulpe2(x, y, h=80, f="#e2513b", s=1, blattseite=1):
    o = stiel(0, 0, 0, -h, 2)
    o += G(form("M0 0 C10 -14 12 -34 4 -52 C-2 -34 -4 -14 0 0 Z", GR, GRD, dx=-1.5, dy=0, sw=2.2), 2 * blattseite, -4, 1, 18 * blattseite)
    k = ("M-15 -6 C-17 -20 -14 -30 -8 -34 L-4 -22 L0 -36 L4 -22 L8 -34 C14 -30 17 -20 15 -6 C10 2 -10 2 -15 -6 Z")
    o += G(form(k, f, dunkel(f, .18), dx=-3, dy=-2, sw=2.4, innen=P("M0 -30 L0 -4", "none", dunkel(f, .2), 1.6)), 0, -h + 2)
    return G(o, x, y, s)


def gaensebluemchen(x, y, h=60, s=1, f="#ffffff", mitte="#f6c445", bl=12):
    o = stiel(0, 0, 0, -h, 3)
    for i in range(bl):
        a = i * 360 / bl
        o += G(form("M0 0 C4 -4 4 -16 0 -19 C-4 -16 -4 -4 0 0 Z", f, dunkel(f, .1), dx=-1, dy=0, sw=1.8), 0, -h, 1, a)
    o += kreis(0, -h, 6.5, mitte, sw=2)
    return G(o, x, y, s)


def schneegloeckchen2(x, y, h=70, s=1):
    o = stiel(0, 0, 4, -h, 6)
    o += G(form("M0 0 C6 -16 6 -36 2 -52 C-3 -36 -4 -16 0 0 Z", GR, GRD, dx=-1.5, dy=0, sw=2.2), -3, 0, 1, -8)
    o += stiel(4, -h, 12, -h + 8, 0, GRD, 2.4)
    bl = G(form("M0 0 C-9 4 -10 18 -4 26 L0 22 L4 26 C10 18 9 4 0 0 Z", "#ffffff", "#e5e7eb", dx=-1.5, dy=-1, sw=2.2)
           + P("M-3 24 L0 20 L3 24", "none", "#3fa36a", 1.6), 12, -h + 8)
    return G(o + bl, x, y, s)


def krokus2(x, y, h=50, f="#8b5cf6", s=1):
    o = ""
    for a in (-14, 10):
        o += G(form("M0 0 C3 -14 3 -32 0 -46 C-3 -32 -3 -14 0 0 Z", GR, GRD, dx=-1, dy=0, sw=2), 0, 0, 1, a)
    o += stiel(0, 0, 0, -h + 18, 0, "#f1f5f9", 3)
    k = "M0 0 C-12 -6 -14 -26 -4 -40 L0 -32 L4 -40 C14 -26 12 -6 0 0 Z"
    o += G(form(k, f, dunkel(f, .18), dx=-2.5, dy=-2, sw=2.2, innen=P("M0 -4 L0 -30", "none", hell(f, .4), 1.6)), 0, -h + 18)
    return G(o, x, y, s)


def laubbaum(x, y, s=1, f="#4caf6e", fruechte=None, stamm="#8a5a3b"):
    o = form("M-10 0 C-8 -30 -8 -50 -12 -70 L12 -70 C8 -50 8 -30 10 0 Z", stamm, dunkel(stamm, .2), dx=-3, dy=0, sw=2.6,
             innen=P("M-2 -20 C2 -30 -2 -40 2 -50", "none", dunkel(stamm, .3), 1.8))
    o += P("M0 -52 L-18 -76 M2 -58 L20 -82", "none", INK, 7) + P("M0 -52 L-18 -76 M2 -58 L20 -82", "none", stamm, 3.4)
    krone = [d_kreis(-30, -92, 30), d_kreis(0, -116, 36), d_kreis(32, -92, 30), d_kreis(-6, -80, 30), d_kreis(20, -74, 22)]
    o += uform(krone, f, dunkel(f, .16), dx=-5, dy=-5,
               innen=E(-14, -124, 14, 8, "#ffffff", None, rot=-25, extra=' opacity=".22"'))
    if fruechte:
        for fx, fy in [(-30, -100), (-8, -128), (16, -108), (34, -86), (-20, -76), (6, -84), (-38, -84)]:
            o += kreis(fx, fy, 5.4, fruechte, sw=1.8)
    return G(o, x, y, s)


def nadelbaum(x, y, s=1, f="#2f7d4f"):
    o = form(d_rr(-7, -22, 14, 22, 3), "#8a5a3b", dx=-2, dy=0, sw=2.4)
    for i, (w, yy) in enumerate([(46, -18), (38, -52), (28, -84)]):
        d = f"M{-w} {yy} L0 {yy - 52} L{w} {yy} C{w * .5} {yy + 6} {-w * .5} {yy + 6} {-w} {yy} Z"
        o += form(d, f, dunkel(f, .16), dx=-4, dy=0, sw=2.6)
    return G(o, x, y, s)


def apfel(x, y, r=14, f="#e2513b", s=1):
    d = f"M0 {-r * .7} C{r * .6} {-r * 1.15} {r * 1.25} {-r * .7} {r * 1.1} {r * .1} C{r} {r * .9} {r * .4} {r * 1.1} 0 {r * .9} C{-r * .4} {r * 1.1} {-r} {r * .9} {-r * 1.1} {r * .1} C{-r * 1.25} {-r * .7} {-r * .6} {-r * 1.15} 0 {-r * .7} Z"
    o = form(d, f, dunkel(f, .16), dx=-r * .18, dy=-r * .18, sw=2.4, hl=(-r * .5, -r * .3, r * .22, r * .14, -30))
    o += P(f"M0 {-r * .65} Q{r * .1} {-r * 1.05} {r * .3} {-r * 1.3}", "none", "#6b4428", 2.6)
    o += G(form("M0 0 C6 -4 14 -2 18 4 C12 8 4 6 0 0 Z", GR, GRD, dx=-1, dy=0, sw=1.8), r * .25, -r * 1.05)
    return G(o, x, y, s)


def moehre2(x, y, s=1, rot=0):
    o = ""
    for a in (-22, 0, 20):
        o += G(form("M0 0 C4 -8 5 -20 0 -30 C-5 -20 -4 -8 0 0 Z", GR, GRD, dx=-1, dy=0, sw=2), 0, -36, 1, a)
    d = "M-11 -36 C-12 -14 -6 14 0 30 C6 14 12 -14 11 -36 C6 -40 -6 -40 -11 -36 Z"
    o += form(d, "#f08a3c", "#d96f24", dx=-2, dy=0, sw=2.4, innen=P("M-8 -20 l5 1 M6 -10 l-5 1 M-5 2 l4 1 M4 12 l-3 1", "none", "#c2601c", 1.8))
    return G(o, x, y, s, rot)


def aehre2(x, y, h=110, s=1, f="#e8b84a", rot=0, grannen=True):
    """Weizen-/Gerstenähre: Körner abwechselnd links/rechts an der Spindel, oben Grannen."""
    o = stiel(0, 0, 0, -h + 38, 2, "#c99a2e", 2.6)
    koerner = ""
    for i in range(8):
        yy = -h + 38 - i * 6.2
        sx = -1 if i % 2 else 1
        if grannen:
            koerner += L(sx * 4, yy - 6, sx * 9, yy - 30, "#c99a2e", 1.3)
        koerner += G(form("M0 0 C6 -2 8 -10 4 -15 C0 -12 -2 -6 0 0 Z", f, dunkel(f, .16), dx=-1, dy=0, sw=1.7), sx * 1, yy, 1, sx * 18)
    o += koerner
    return G(o, x, y, s, rot)


# ---------------------------------------------------------------- Kleintiere
def schmetterling2(x, y, s=1, f="#f6a23c", f2_="#e2513b", rot=0):
    o = ""
    for sx in (-1, 1):
        o += G(form("M0 0 C10 -26 36 -30 38 -12 C40 2 20 6 0 2 Z", f, dunkel(f, .14), dx=-2, dy=-2, sw=2.2,
                    innen=C(26, -14, 5, f2_, None) + C(26, -14, 2, "#ffffff", None)), 0, 0, 1, sx=sx)
        o += G(form("M0 2 C16 4 28 14 22 26 C16 34 4 24 0 8 Z", hell(f, .25), dunkel(f, .1), dx=-2, dy=-2, sw=2.2), 0, 0, 1, sx=sx)
    o += form(d_rr(-3.5, -14, 7, 32, 3.5), "#3a3530", sh=False, sw=1.8)
    o += P("M-1 -14 C-4 -22 -8 -26 -12 -28 M1 -14 C4 -22 8 -26 12 -28", "none", INK, 1.8) + C(-12, -28, 1.8, INK, None) + C(12, -28, 1.8, INK, None)
    return G(o, x, y, s, rot)


def marienkaefer2(x, y, s=1, rot=0):
    o = form(d_kreis(0, -15, 8), "#22252b", sh=False, sw=2) + C(-3, -17, 1.5, "#fff", None) + C(3, -17, 1.5, "#fff", None)
    o += form(d_ell(0, 2, 14, 15), "#e2513b", "#c23a27", dx=-2, dy=-2, sw=2.2,
              innen=L(0, -13, 0, 17, INK, 1.8) + C(-6, -3, 2.8, INK, None) + C(6, -3, 2.8, INK, None) + C(-7, 8, 2.4, INK, None) + C(7, 8, 2.4, INK, None) + C(0, -10, 3, INK, None))
    return G(o, x, y, s, rot)


def biene2(x, y, s=1, rot=0):
    o = ""
    o += G(form(d_ell(0, 0, 9, 13), "#ffffff", "#dbeafe", dx=0, dy=0, sw=1.8, innen=""), -4, -14, 1, -30)
    o += G(form(d_ell(0, 0, 8, 11), "#ffffff", "#dbeafe", dx=0, dy=0, sw=1.8), 6, -14, 1, 20)
    k = d_ell(0, 0, 16, 11)
    o += form(k, "#f6c445", "#d9a21b", dx=-2, dy=-2, sw=2.2, innen=R(-6, -12, 5, 24, INK, 0, None) + R(4, -12, 5, 24, INK, 0, None))
    o += P("M16 0 L22 0", "none", INK, 2.2)
    o += form(d_kreis(-17, -1, 7), "#3a3530", sh=False, sw=2) + C(-19, -3, 1.6, "#fff", None)
    o += P("M-20 -7 C-22 -14 -26 -16 -28 -16", "none", INK, 1.6)
    return G(o, x, y, s, rot)


def raupe(x, y, s=1, f="#7cc25a"):
    o = ""
    for i in range(6):
        o += form(d_kreis(-i * 11, -8 - (3 if i % 2 else 0), 8), f, dunkel(f, .18), dx=-1.5, dy=-1.5, sw=2)
        o += L(-i * 11 - 2, 0 - (3 if i % 2 else 0), -i * 11 - 3, 3, INK, 1.8)
    o += form(d_kreis(9, -12, 9.5), f, dunkel(f, .18), dx=-1.5, dy=-1.5, sw=2) + C(12, -14, 2, INK, None)
    o += P("M8 -21 l-2 -6 M12 -21 l2 -6", "none", INK, 1.8)
    return G(o, x, y, s)


def maus(x, y, s=1, f="#a3a8b3"):
    o = P("M-30 -4 C-46 -6 -54 4 -66 -2", "none", "#d99a9a", 2.6)
    o += form("M-32 0 C-34 -20 -14 -30 6 -26 C20 -24 30 -16 34 -8 C36 -2 32 2 26 2 L-28 2 C-30 2 -32 1 -32 0 Z", f, dunkel(f, .16), dx=-2.5, dy=-2.5, sw=2.4)
    o += form(d_kreis(10, -26, 8.5), f, dunkel(f, .16), dx=-1, dy=-1, sw=2.2, innen=C(10, -26, 4.6, "#f2b7b7", None))
    o += C(24, -14, 2.4, INK, None) + C(34, -7, 2.4, "#d97a8a", INK, 1.4)
    o += P("M30 -6 L42 -10 M30 -4 L42 -2", "none", INK, 1.2)
    o += L(-14, 2, -16, 6, INK, 2) + L(12, 2, 14, 6, INK, 2)
    return G(o, x, y, s)


def frosch2(x, y, s=1):
    f = "#5fb35f"
    o = form("M-30 0 C-30 -22 -16 -32 0 -32 C16 -32 30 -22 30 0 Z", f, dunkel(f, .16), dx=-2.5, dy=-2.5, sw=2.4)
    o += form(d_kreis(-12, -32, 8), f, dunkel(f, .16), dx=-1, dy=-1, sw=2.2) + form(d_kreis(12, -32, 8), f, dunkel(f, .16), dx=-1, dy=-1, sw=2.2)
    o += C(-12, -33, 4, "#fff", INK, 1.4) + C(-11, -33, 2.2, INK, None) + C(12, -33, 4, "#fff", INK, 1.4) + C(13, -33, 2.2, INK, None)
    o += P("M-12 -14 Q0 -8 12 -14", "none", INK, 2)
    o += form("M-30 0 C-40 -4 -42 4 -34 6 L-18 6 Z", f, sh=False, sw=2) + form("M30 0 C40 -4 42 4 34 6 L18 6 Z", f, sh=False, sw=2)
    return G(o, x, y, s)


def fisch2(x, y, s=1, f="#f08a3c", flip=False):
    o = form("M-26 0 L-40 -12 L-38 12 Z", dunkel(f, .05), sh=False, sw=2.2)
    o += form("M-28 0 C-20 -16 14 -18 26 0 C14 18 -20 16 -28 0 Z", f, dunkel(f, .16), dx=-2, dy=-2, sw=2.4,
              innen=P("M8 -12 C4 -4 4 4 8 12", "none", dunkel(f, .25), 1.8))
    o += C(16, -3, 2.6, INK, None) + C(16.8, -3.8, .9, "#fff", None)
    return G(o, x, y, s, sx=-s if flip else None)


def ente2(x, y, s=1, flip=False):
    o = form("M-34 -4 C-40 -22 -20 -28 0 -24 C20 -20 30 -12 30 -2 C30 10 -26 12 -34 -4 Z", "#b9a58a", "#9f8a6e", dx=-2.5, dy=-2.5, sw=2.4,
             innen=P("M-26 -8 C-14 -16 4 -16 14 -10", "none", "#8a7458", 2) + R(-6, -16, 10, 6, "#3f62c9", 2, None))
    o += form("M10 -14 C8 -24 12 -34 20 -38 L28 -30 C22 -26 20 -20 22 -12 Z", "#1f7a4d", sh=False, sw=2.2)
    o += form(d_kreis(24, -40, 10), "#1f7a4d", "#15603b", dx=-1.5, dy=-1.5, sw=2.2, hl=(20, -45, 3, 2))
    o += P("M10 -14 C14 -18 22 -18 26 -14", "none", "#ffffff", 2.6)
    o += P("M32 -42 C40 -44 46 -42 46 -38 C42 -34 36 -34 32 -36 Z", "#f2c230", INK, 2)
    o += C(27, -42, 2.2, INK, None)
    return G(o, x, y, s, sx=-s if flip else None)


def pilz2(x, y, s=1, f="#e2513b"):
    o = form("M-7 0 C-8 -10 -6 -20 -5 -26 L5 -26 C6 -20 8 -10 7 0 Z", "#f5ecdc", "#e3d6bf", dx=-1.5, dy=0, sw=2.2)
    o += form("M-24 -22 C-24 -44 24 -44 24 -22 C14 -18 -14 -18 -24 -22 Z", f, dunkel(f, .16), dx=-2, dy=-2, sw=2.4,
              innen=C(-12, -32, 3.4, "#fff", None) + C(4, -38, 3.8, "#fff", None) + C(14, -28, 2.6, "#fff", None) + C(-2, -26, 2.2, "#fff", None))
    return G(o, x, y, s)


def eichhoernchen2(x, y, s=1, f="#c9662c"):
    o = form("M-10 -6 C-40 -10 -50 -50 -30 -70 C-18 -80 -6 -70 -14 -60 C-26 -48 -20 -28 -4 -20 Z", f, dunkel(f, .18), dx=-3, dy=-3, sw=2.4)
    o += form("M-14 0 C-16 -22 -4 -36 10 -34 C22 -32 24 -18 18 -6 C14 2 -6 4 -14 0 Z", f, dunkel(f, .18), dx=-2.5, dy=-2.5, sw=2.4,
              innen=P("M6 -24 C12 -20 14 -10 10 -2 L2 0 C4 -10 4 -18 6 -24 Z", "#f3dcc0", None))
    o += form(d_kreis(14, -40, 11), f, dunkel(f, .18), dx=-1.5, dy=-1.5, sw=2.2)
    o += form("M8 -48 L6 -60 L14 -50 Z", f, sh=False, sw=2)
    o += C(18, -42, 2.4, INK, None) + C(25, -37, 2, INK, None)
    o += form(d_ell(18, -16, 5, 6), "#8a5a3b", sh=False, sw=1.8)
    return G(o, x, y, s)


def gras_boden(x1, x2, y, f="#4c9b5d", n=None, seed=1, h=14):
    rnd = random.Random(seed)
    n = n or int((x2 - x1) / 9)
    o = ""
    for i in range(n):
        x = x1 + (x2 - x1) * (i + rnd.random() * .6) / n
        hh = h * rnd.uniform(.6, 1.2)
        o += P(f"M{f2(x)} {y} Q{f2(x + rnd.uniform(-3, 3))} {f2(y - hh * .6)} {f2(x + rnd.uniform(-6, 6))} {f2(y - hh)}", "none", f, 2.4)
    return o
