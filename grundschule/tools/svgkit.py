"""Hilfen zum Zeichnen der Portal-Illustrationen (Text wird zu Pfaden)."""
from functools import lru_cache
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

FONTS = Path(__file__).resolve().parent.parent / "fonts"
INK = "#1e2633"
C = dict(blau="#2d6cdf", blauh="#cfe0fb", blaud="#1b4aa3", rot="#e2513b", roth="#fbd5cf", rotd="#b23a27",
         gruen="#23935a", gruenh="#bfe8cf", gruend="#17693f", gelb="#f6c445", gelbd="#d9a21b", orange="#f08a3c",
         lila="#8b5cf6", lilah="#ddd3fd", braun="#9a6b4a", braunh="#d9b896", himmel="#a9d8f5", haut="#f2c9a0",
         grau="#c9c3b8", grauh="#ebe7df", weiss="#ffffff", ink=INK, papier="#faf8f4", rosa="#f7a8b8")


@lru_cache(None)
def font(name):
    f = TTFont(FONTS / name)
    return f, f.getGlyphSet(), f.getBestCmap()


def T(text, x, y, size=24, fill=INK, anchor="middle", weight=800, schrift="nunito"):
    fname = {("nunito", 800): "nunito-latin-800-normal.woff2", ("nunito", 700): "nunito-latin-700-normal.woff2",
             ("nunito", 400): "nunito-latin-400-normal.woff2", ("andika", 400): "andika-latin-400-normal.woff2",
             ("andika", 700): "andika-latin-700-normal.woff2"}[(schrift, weight)]
    f, gs, cmap = font(fname)
    upm = f["head"].unitsPerEm
    s = size / upm
    hmtx = f["hmtx"]
    namen = [cmap.get(ord(ch), "space") for ch in text]
    breite = sum(hmtx[n][0] for n in namen) * s
    x0 = x - (breite / 2 if anchor == "middle" else breite if anchor == "end" else 0)
    pen = SVGPathPen(gs)
    cx = 0
    for n in namen:
        tp = TransformPen(pen, (s, 0, 0, -s, x0 + cx * s, y))
        gs[n].draw(tp)
        cx += hmtx[n][0]
    return f'<path d="{pen.getCommands()}" fill="{fill}" stroke="none"/>'


def svg(inhalt, w=240, h=160):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" '
            f'stroke-linecap="round" stroke-linejoin="round">{inhalt}</svg>')


def rect(x, y, w, h, fill, r=0, stroke=None, sw=2.5, extra=""):
    st = f' stroke="{stroke}" stroke-width="{sw}"' if stroke else ""
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{fill}"{st}{extra}/>'


def circ(x, y, r, fill, stroke=None, sw=2.5, extra=""):
    st = f' stroke="{stroke}" stroke-width="{sw}"' if stroke else ""
    return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fill}"{st}{extra}/>'


def path(d, fill="none", stroke=INK, sw=2.5, extra=""):
    st = f' stroke="{stroke}" stroke-width="{sw}"' if stroke else ' stroke="none"'
    return f'<path d="{d}" fill="{fill}"{st}{extra}/>'


def line(x1, y1, x2, y2, stroke=INK, sw=2.5, extra=""):
    return f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{stroke}" stroke-width="{sw}"{extra}/>'


def poly(pts, fill, stroke=None, sw=2.5):
    st = f' stroke="{stroke}" stroke-width="{sw}"' if stroke else ""
    return f'<polygon points="{" ".join(f"{a},{b}" for a, b in pts)}" fill="{fill}"{st}/>'


def ell(x, y, rx, ry, fill, stroke=None, sw=2.5, extra=""):
    st = f' stroke="{stroke}" stroke-width="{sw}"' if stroke else ""
    return f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="{fill}"{st}{extra}/>'


def g(inhalt, tf):
    return f'<g transform="{tf}">{inhalt}</g>'


def TW(text, size=24, weight=800, schrift="nunito"):
    fname = {("nunito", 800): "nunito-latin-800-normal.woff2", ("nunito", 700): "nunito-latin-700-normal.woff2"}[(schrift, weight)]
    f, gs, cmap = font(fname)
    return sum(f["hmtx"][cmap.get(ord(c), "space")][0] for c in text) * size / f["head"].unitsPerEm
