"""Wortabstand im PDF: Gemessen wird ohne Unterschneidung (Kerning), denn jsPDF und Word zeichnen ohne.
Sonst ragen Wörter wie „Verbinde“ im PDF in die Lücke („Verbindedas“)."""
from pathlib import Path
import pytest
from fontTools.ttLib import TTFont
from playwright.sync_api import sync_playwright
from designer_hilfe import URL

FONTS = Path(__file__).resolve().parents[2] / "fonts"
WOERTER = ["Verbinde", "das", "Wort.", "Finde", "Vogel", "Tante", "AVATAR"]


def breite_ohne_kerning(datei, wort, size_pt):
    f = TTFont(FONTS / datei)
    upm, cmap, hmtx = f["head"].unitsPerEm, f.getBestCmap(), f["hmtx"]
    return sum(hmtx[cmap[ord(c)]][0] for c in wort) / upm * size_pt * 0.3528


@pytest.fixture(scope="module")
def pg():
    with sync_playwright() as p:
        b = p.chromium.launch()
        s = b.new_page(bypass_csp=True)
        s.goto(URL)
        s.wait_for_function("window.AB && AB.ctxBasis && window.ABEditor", timeout=30000)
        s.evaluate("() => document.fonts.ready")
        yield s
        b.close()


@pytest.mark.parametrize("fam,datei", [("GS", "grundschrift.ttf"), ("Andika", "andika-400-normal.ttf")])
def test_messung_wie_pdf(pg, fam, datei):
    for w in WOERTER:
        gemessen = pg.evaluate("([w, f]) => AB.mess(w, f, 15)", [w, fam])
        assert gemessen == pytest.approx(breite_ohne_kerning(datei, w, 15), abs=0.05), (fam, w)


def test_seite_ohne_kerning(pg):
    svg = pg.evaluate("""() => { const d = { s: {}, bs: [{ id: 'x', typ: 'text', d: { text: 'Verbinde das Bild.' } }] };
      const L = AB.layout(d, {}); return AB.seiteSvg(L, L.seiten[0], d, { id: "t" }); }""")
    kopf = svg[:svg.index(">")]
    assert "font-kerning:none" in kopf


def test_bildschirm_ohne_kerning(pg):
    k = pg.evaluate("""() => { const d = document.createElement('div');
      d.innerHTML = '<svg><text x="0" y="10" font-family="GS">Verbinde</text></svg>'; document.body.append(d);
      const r = getComputedStyle(d.querySelector('text')).fontKerning; d.remove(); return r; }""")
    assert k == "none"


def test_bearbeiten_ohne_kerning(pg):
    k = pg.evaluate("""() => { const m = document.querySelector('#abMitte') || document.body, d = document.createElement('div');
      d.innerHTML = '<div class="ab-inline-ce" contenteditable="true">Verbinde</div><div><span contenteditable="true">das</span></div>'; m.append(d);
      const r = [...d.querySelectorAll('[contenteditable]')].map(e => getComputedStyle(e).fontKerning); d.remove(); return r; }""")
    assert k == ["none", "none"]
