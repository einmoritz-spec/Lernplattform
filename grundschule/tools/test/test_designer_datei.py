"""Etappe 3, Task 5: Format als Datei sichern und laden."""
import json
import pytest
from playwright.sync_api import sync_playwright
from designer_hilfe import URL, kopie


@pytest.fixture
def ds():
    with sync_playwright() as p:
        br = p.chromium.launch()
        pg = br.new_page(bypass_csp=True, viewport={"width": 1440, "height": 1000}, accept_downloads=True)
        pg.fehler = []
        pg.on("pageerror", lambda e: pg.fehler.append(str(e)))
        pg.goto(URL)
        pg.wait_for_function("window.AB && AB.B && AB.B.eigen && window.ABEditor", timeout=30000)
        pg.set_default_timeout(8000)
        pg.evaluate("(f) => ABEditor.formatOeffnen(f)", kopie(id="dat1", name="Gartenkarten"))
        pg.wait_for_selector(".ds")
        pg.wait_for_timeout(300)
        yield pg
        br.close()


def laden(ds, inhalt, tmp_path, name="f.format.json"):
    datei = tmp_path / name
    datei.write_text(inhalt if isinstance(inhalt, str) else json.dumps(inhalt), encoding="utf8")
    with ds.expect_file_chooser() as fc:
        ds.locator(".ds-kopf [data-ds='laden']").click()
    fc.value.set_files(str(datei))
    ds.wait_for_timeout(400)


def test_sichern(ds):
    with ds.expect_download() as dl:
        ds.locator(".ds-kopf [data-ds='sichern']").click()
    assert dl.value.suggested_filename == "Gartenkarten.format.json"
    d = json.loads(open(dl.value.path(), encoding="utf8").read())
    z = ds.evaluate("() => ABDesigner.zustand()")
    assert d["art"] == "lernplattform-format" and d["version"] == 1
    z.pop("v"); d["format"].pop("v", None)
    assert d["format"] == z


def test_laden(ds, tmp_path):
    f = kopie(id="anders", name="Geladen", teile=[{"id": "t", "art": "text", "x": 2, "y": 2, "w": 30, "h": 8, "text": "Hallo"}])
    laden(ds, {"art": "lernplattform-format", "version": 1, "format": f}, tmp_path)
    z = ds.evaluate("() => ABDesigner.zustand()")
    assert z["name"] == "Geladen" and z["id"] == "anders" and len(z["teile"]) == 1
    assert ds.locator(".ds-name").input_value() == "Geladen"


def test_laden_vorhandene_id(ds, tmp_path):
    ds.evaluate("async (f) => ABSpeicher.eigenesSpeichern({ art: 'format', ...f })", kopie(id="schonda", name="Alt"))
    laden(ds, {"art": "lernplattform-format", "version": 1, "format": kopie(id="schonda", name="Neu")}, tmp_path)
    assert ds.evaluate("() => ABDesigner.zustand().id") != "schonda"


def test_falsche_datei(ds, tmp_path):
    vorher = ds.evaluate("() => ABDesigner.zustand()")
    laden(ds, {"irgendwas": 1}, tmp_path)
    assert "Keine Formatdatei" in ds.locator(".ds-meldung").inner_text()
    assert ds.evaluate("() => ABDesigner.zustand()") == vorher
    laden(ds, "kein json {", tmp_path, "b.json")
    assert ds.evaluate("() => ABDesigner.zustand()") == vorher
    laden(ds, {"art": "lernplattform-format", "version": 1, "format": {"name": "Kaputt", "teile": [{"art": "quatsch"}, {"art": "text", "x": "a"}]}}, tmp_path, "c.json")
    z = ds.evaluate("() => ABDesigner.zustand()")
    assert z["name"] == "Kaputt" and [t["art"] for t in z["teile"]] == ["text"] and not ds.fehler


def test_laden_rueckgaengig(ds, tmp_path):
    laden(ds, {"art": "lernplattform-format", "version": 1, "format": kopie(id="x9", name="Neu")}, tmp_path)
    ds.locator(".ds-flaeche").click(position={"x": 10, "y": 10})
    ds.keyboard.press("Control+z")
    assert ds.evaluate("() => ABDesigner.zustand().name") == "Gartenkarten"


def test_laden_doppelte_spalten(ds, tmp_path):
    f = kopie(id="doppelt", name="Doppelt",
              spalten=[{"k": "a", "l": "Wort", "art": "text"}, {"k": "b", "l": "Wort", "art": "text"}, {"k": "a", "l": "Bild", "art": "bild"}],
              teile=[{"id": "t", "art": "text", "x": 2, "y": 2, "w": 40, "h": 8, "text": "[Wort]"}],
              items=[{"a": "Ente", "b": "Gans"}])
    laden(ds, {"art": "lernplattform-format", "version": 1, "format": f}, tmp_path)
    z = ds.evaluate("() => ABDesigner.zustand()")
    namen = [s["l"] for s in z["spalten"]]
    schluessel = [s["k"] for s in z["spalten"]]
    assert namen == ["Wort", "Wort 2", "Bild"]
    assert len(set(schluessel)) == 3 and schluessel[:2] == ["a", "b"]
    svg = ds.evaluate("""() => { const z = ABDesigner.zustand(), doc = { s: { schrift: "grundschrift", groesse: 15, lin: "2" }, bs: [] };
      return AB.formatZeichnen(z, z.items, { ...AB.ctxBasis(doc), w: 182 }).svg; }""")
    assert "Ente" in svg and "Gans" not in svg
    assert not ds.fehler
