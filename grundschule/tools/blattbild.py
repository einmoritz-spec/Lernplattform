"""Bilder für fertige Arbeitsblätter zusammensetzen: echte Fotos und Zeichnungen mit Quelle, dazu nur Linien, Text und Kästchen.

Regel (Moritz, 25.12.2026): Sachbilder auf Arbeitsblättern nie selbst zeichnen, siehe plan/BILDQUELLEN.md.
Die Quelle jedes eingesetzten Bilds landet von selbst im Feld bq (aus tools/bildquellen.json über bildquellen.zuordnen()).

    import blattbild as bb
    z = bb.Zeichnung(180, 60)                                 # Breite und Höhe in mm
    z.bild("schulgarten/fibel/spinne.webp", 0, 0, 60, 45)     # eingepasst; schnitt=(x0,y0,x1,y1) in Pixeln, dreh=Grad, ecke=Rundung in mm
    z.linie(10, 10, 40, 20); z.text(50, 20, "Kopf", 5); z.kasten(70, 5, 12, 10); z.schreiblinie(90, 20, 40)
    z.text(50, 20, "8", 5, lsg=True)                          # lsg=True: nur auf dem Lösungsblatt
    baustein = z.baustein(breite=100)                         # fertiger Baustein „bild“ mit src, ratio, bq und Lösungsbild

Aufruf aus dem Ordner grundschule/ mit sys.path auf tools/.
"""
import base64
import io
from functools import lru_cache
from html import escape
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw

import bildquellen

WURZEL = Path(__file__).resolve().parent.parent
TINTE, ROT = "#222", "#c0392b"


@lru_cache(None)
def _quellen():
    da, _, werke, regeln = bildquellen.zuordnen()
    return da, werke, regeln


def quelle(pfad):
    """Kurztext der Quelle eines App-Bilds, "" bei eigenen Fotos"""
    da, werke, regeln = _quellen()
    if pfad not in da:
        raise SystemExit(f"Bild ohne Quelle: {pfad} (in tools/bildquellen.json eintragen)")
    k, _, s = da[pfad].partition(" ")
    if k == "eigen":
        return ""
    w = regeln["werke"].get(k)
    t = w[0] if w else bildquellen.kurz(werke[k])
    return f"{t}, S. {s}" if s else t


class Zeichnung:
    def __init__(self, b, h):
        self.b, self.h, self.teile, self.q = b, h, [], []

    def roh(self, svg, lsg=False):
        self.teile.append((svg, lsg))
        return self

    def bild(self, pfad, x, y, b, h, schnitt=None, dreh=0, ecke=0, dpi=220, spiegeln=False, lsg=False):
        """setzt ein Bild aus bilder/ mittig in das Feld x, y, b, h ein und gibt das belegte Rechteck zurück"""
        im = Image.open(WURZEL / "bilder" / pfad).convert("RGBA")
        if schnitt:
            im = im.crop(schnitt)
        if spiegeln:
            im = im.transpose(Image.FLIP_LEFT_RIGHT)
        if dreh:
            im = im.rotate(dreh, expand=True, resample=Image.BICUBIC, fillcolor=(255, 255, 255, 0))
        f = min(b / im.width, h / im.height)
        bb, hh = im.width * f, im.height * f
        px = round(bb / 25.4 * dpi)
        if px < im.width:
            im = im.resize((px, max(1, round(px * im.height / im.width))), Image.LANCZOS)
        if ecke:   # in das Bild gerechnet: kern.js kennt kein clipPath, der Text im SVG bekäme sonst nicht die Blattschrift
            maske = Image.new("L", (im.width * 4, im.height * 4), 0)
            ImageDraw.Draw(maske).rounded_rectangle((0, 0, maske.width - 1, maske.height - 1), round(ecke / bb * maske.width), fill=255)
            im.putalpha(ImageChops.multiply(im.getchannel("A"), maske.resize(im.size, Image.LANCZOS)))
        if im.getextrema()[3][0] == 255:
            im = im.convert("RGB")
        o = io.BytesIO()
        im.save(o, "WEBP", quality=80, method=6)
        xx, yy = x + (b - bb) / 2, y + (h - hh) / 2
        self.roh(f'<image href="data:image/webp;base64,{base64.b64encode(o.getvalue()).decode()}" x="{xx:.2f}" y="{yy:.2f}" width="{bb:.2f}" height="{hh:.2f}"/>', lsg)
        q = quelle(pfad)
        if q and q not in self.q:
            self.q.append(q)
        return xx, yy, bb, hh

    def linie(self, x1, y1, x2, y2, dick=0.35, farbe=TINTE, punkt=False, rand=False, lsg=False):
        """punkt: Punkt am Ende (x2, y2); rand: weißer Rand, damit die Linie auf einem Foto lesbar bleibt"""
        s = ""
        if rand:
            s += f'<path d="M{x1} {y1}L{x2} {y2}" stroke="#fff" stroke-width="{dick + 0.7}" fill="none"/>'
        s += f'<path d="M{x1} {y1}L{x2} {y2}" stroke="{farbe}" stroke-width="{dick}" fill="none"/>'
        if punkt:
            s += f'<circle cx="{x2}" cy="{y2}" r="0.9" fill="{farbe}" stroke="#fff" stroke-width="0.35"/>'
        return self.roh(s, lsg)

    def schreiblinie(self, x, y, b, lsg=False):
        return self.linie(x, y, x + b, y, 0.3, lsg=lsg)

    def text(self, x, y, t, gr=5, anker="start", farbe=None, lsg=False):
        """gr: Schriftgröße in mm, anker: start, middle oder end"""
        return self.roh(f'<text x="{x}" y="{y}" font-size="{gr}" text-anchor="{anker}" fill="{farbe or (ROT if lsg else TINTE)}">{escape(t)}</text>', lsg)

    def kasten(self, x, y, b, h, r=1, fuell="#fff", dick=0.4, lsg=False):
        return self.roh(f'<rect x="{x}" y="{y}" width="{b}" height="{h}" rx="{r}" fill="{fuell}" stroke="{TINTE}" stroke-width="{dick}"/>', lsg)

    def kreis(self, x, y, rx, ry=None, farbe=None, dick=0.6, lsg=False):
        return self.roh(f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry or rx}" fill="none" stroke="{farbe or (ROT if lsg else TINTE)}" stroke-width="{dick}"/>', lsg)

    def kreuz(self, x, y, g=4, lsg=True):
        """Kreuz im Kästchen mit linker oberer Ecke x, y und Seite g"""
        return self.roh(f'<path d="M{x + .7} {y + .7}L{x + g - .7} {y + g - .7}M{x + g - .7} {y + .7}L{x + .7} {y + g - .7}" stroke="{ROT if lsg else TINTE}" stroke-width="0.6" stroke-linecap="round"/>', lsg)

    def svg(self, loesung=False):
        return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {self.b} {self.h}" width="{self.b * 10}" height="{self.h * 10}">'
                + "".join(s for s, l in self.teile if loesung or not l) + "</svg>")

    def bq(self):
        if not self.q:
            return {"a": "eigen"}
        if len(self.q) == 1:
            t, _, seite = self.q[0].partition(", S. ")
            return {"a": "buch", "t": t, "s": seite}
        return {"a": "buch", "t": " · ".join(self.q), "s": ""}

    def baustein(self, breite=100, align="mitte", **mehr):
        uri = lambda s: "data:image/svg+xml;base64," + base64.b64encode(s.encode()).decode()
        ratio, hat = round(self.h / self.b, 4), any(l for _, l in self.teile)
        o = {"src": uri(self.svg()), "ratio": ratio, "bq": self.bq(), "breite": breite, "align": align, "rahmen": False, "unter": "", "bmm": 0, "loesung": "", "typ": "bild"}
        if hat:
            o["bilder"] = [{"src": uri(self.svg(True)), "ratio": ratio, "bq": self.bq()}]
        return o | mehr


def aufgabe(anw, niveau, loesung="", z=0):
    return {"anw": anw, "loesung": loesung, "niveau": niveau, "z": z, "lin": "", "typ": "aufgabe"}
