"""Task 1: Zeichner für eigene Formate – Karten, freie Teile, Raster, Skalierung."""
import re
import pytest
from designer_hilfe import seite, js, zeichne, kopie, FORMAT  # noqa: F401


def test_drei_karten_nebeneinander(seite):
    r = zeichne(seite, w=182)
    assert r["sp"] == 3 and r["s"] == 1
    for wort in ("Spaten", "Harke", "Gießkanne"):
        assert wort in r["svg"]


def test_schmal_rueckt_erst_zusammen(seite):
    r = zeichne(seite, w=125)
    assert r["sp"] == 2 and r["s"] == 1
    r = zeichne(seite, w=50)
    assert r["sp"] == 1 and r["s"] == pytest.approx(50 / 56)


def test_sp_fest(seite):
    assert zeichne(seite, w=182, o={"sp": "1"})["sp"] == 1


def test_umbruch_nur_zwischen_reihen(seite):
    items = [{"s1": f"Wort{i}", "s2": ""} for i in range(7)]
    r = zeichne(seite, w=125, items=items)
    assert r["sp"] == 2 and len(r["br"]) == 3
    reihe = r["reiheH"]
    for i, y in enumerate(r["br"]):
        # Umbruchstelle liegt hinter Reihe i, also nach i+1 ganzen Karten, im Abstand vor der nächsten
        assert (i + 1) * 40 <= y <= (i + 1) * reihe


def test_bild_nie_beschnitten(seite):
    svg = js(seite, """(fmt) => { const f = AB.formatNormal(fmt), c = { ...AB.ctxBasis({ s: {}, bs: [] }), w: 182 };
      return AB.teilZeichnen(f.teile[0], f, f.items[0], c, 1, {}); }""", FORMAT)
    assert 'preserveAspectRatio="xMidYMid meet"' in svg and "clip-path" not in svg


def _schrift(svg):
    return [float(m) for m in re.findall(r'font-size="([\d.]+)"', svg)]


def test_text_schrumpft_bis_60_prozent(seite):
    kurz = kopie(teile=[{"id": "t", "art": "text", "x": 0, "y": 0, "w": 20, "h": 8, "text": "Ab"}], spalten=[], items=[{}])
    lang = kopie(teile=[{"id": "t", "art": "text", "x": 0, "y": 0, "w": 20, "h": 8, "text": "Dies ist ein sehr langer Text, der niemals in ein so kleines Feld passt, auch nicht verkleinert."}], spalten=[], items=[{}])
    sk, sl = _schrift(zeichne(seite, kurz)["svg"]), _schrift(zeichne(seite, lang)["svg"])
    assert sk and sl and min(sl) < min(sk)
    assert min(sl) >= min(sk) * 0.6 - 0.01


def test_einmal(seite):
    r = zeichne(seite, kopie(wdh="einmal"))
    assert r["anzahl"] == 1 and "[Wort]" not in r["svg"] and "Spaten" not in r["svg"]


def test_normal(seite):
    f = js(seite, "(x) => AB.formatNormal(x)", {})
    assert f["karte"]["w"] == 80 and f["karte"]["h"] == 50 and f["wdh"] == "eintrag" and f["v"] == 1
    assert f["teile"] == [] and f["spalten"] == [] and f["items"] == []
    f = js(seite, "(x) => AB.formatNormal(x)", {"teile": [{"id": "a", "art": "text", "x": -5, "y": 2, "w": 10, "h": 5}, {"id": "b", "art": "quatsch"}]})
    assert len(f["teile"]) == 1 and f["teile"][0]["x"] == 0


def test_leeres_format(seite):
    r = zeichne(seite, {}, items=[])
    assert r["h"] > 0 and not seite.fehler


def test_baustein_eigen_auf_dem_blatt(seite):
    r = js(seite, """(fmt) => { const b = { id: "x", typ: "eigen", ...AB.B.eigen.neu(), fmt: AB.formatNormal(fmt) };
      b.liste = b.fmt.items; AB.B.eigen.gen(b); const doc = { s: { schrift: "grundschrift", groesse: 15, lin: "2" }, bs: [b] };
      const res = AB.rendere(b, AB.ctxBaustein(AB.ctxBasis(doc), b, 182), 1); return { h: res.h, svg: res.svg, versteckt: !!AB.B.eigen.versteckt }; }""", FORMAT)
    assert r["versteckt"] and r["h"] > 40 and "Harke" in r["svg"] and not seite.fehler


def test_anzahl_hoechstens_liste(seite):
    n = js(seite, """(fmt) => { const b = { ...AB.B.eigen.neu(), fmt: AB.formatNormal(fmt), liste: fmt.items }; b.n = 12; AB.B.eigen.gen(b); return b.n; }""", FORMAT)
    assert n == 3
