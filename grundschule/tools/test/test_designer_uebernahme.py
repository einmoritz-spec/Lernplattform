"""Etappe 3, Task 4: Bildersätze und Wortschätze in die Inhaltsliste übernehmen; Spaltennamen eindeutig."""
import pytest
from playwright.sync_api import sync_playwright
from designer_hilfe import URL, kopie


@pytest.fixture
def ds():
    with sync_playwright() as p:
        br = p.chromium.launch()
        pg = br.new_page(bypass_csp=True, viewport={"width": 1440, "height": 1000})
        pg.fehler = []
        pg.on("pageerror", lambda e: pg.fehler.append(str(e)))
        pg.goto(URL)
        pg.wait_for_function("window.AB && AB.B && AB.B.eigen && window.ABEditor", timeout=30000)
        pg.set_default_timeout(8000)
        pg.evaluate("(f) => ABEditor.formatOeffnen(f)", kopie(items=[]))
        pg.wait_for_selector(".ds")
        pg.wait_for_timeout(300)
        yield pg
        br.close()


def oeffne(ds):
    ds.locator(".ds-inhalt [data-uebernehmen]").click()
    ds.wait_for_selector(".ds-uebernahme")


def test_knopf_und_liste(ds):
    oeffne(ds)
    ue = ds.locator(".ds-uebernahme")
    assert "Bildersätze" in ue.inner_text() and "Wortschätze" in ue.inner_text()
    assert ue.locator(".ds-ue-gruppe.offen").count() == 0
    ue.locator("input[type=search]").fill("Gartengerä")
    ds.wait_for_timeout(150)
    assert ue.locator("[data-satz='gartengeraete']").is_visible()
    assert not ds.fehler


def test_bildsatz(ds):
    oeffne(ds)
    ds.locator(".ds-uebernahme input[type=search]").fill("Gartengerä")
    ds.locator(".ds-uebernahme [data-satz='gartengeraete']").click()
    f = ds.evaluate("() => ABDesigner.zustand()")
    sp = {s["l"]: s for s in f["spalten"]}
    assert sp["Bild"]["k"] == "s2" and sp["Bild"]["art"] == "bild" and sp["Wort"]["k"] == "s1"
    assert "Artikel" in sp and "Wofür" in sp
    assert len(f["items"]) == 18 and f["items"][0][sp["Bild"]["k"]].endswith("spaten.webp")
    assert f["items"][0]["s1"] == "Spaten" and f["items"][0][sp["Artikel"]["k"]] == "der"
    assert ds.locator(".ds-uebernahme").count() == 0


def test_wortschatz(ds):
    oeffne(ds)
    ds.locator(".ds-uebernahme input[type=search]").fill("Haustiere")
    ds.locator(".ds-uebernahme [data-wort='haustiere']").click()
    f = ds.evaluate("() => ABDesigner.zustand()")
    sp = {s["l"]: s["k"] for s in f["spalten"]}
    assert "Hinweis" in sp
    assert f["items"][0][sp["Wort"]] == "Hund" and f["items"][0][sp["Hinweis"]] == "bellt und geht gern Gassi"


def test_grosser_wortschatz_fluessig(ds):
    tid = ds.evaluate("() => Object.values(AB.WORT.themen).sort((a, b) => b.paare.length - a.paare.length)[0].id")
    n = ds.evaluate("(id) => AB.WORT.themen[id].paare.length", tid)
    oeffne(ds)
    ds.evaluate("""(id) => document.querySelector(`.ds-uebernahme [data-wort="${id}"]`).click()""", tid)
    oeffne(ds)   # zweimal → über 100 Zeilen
    ms = ds.evaluate("""(id) => { const t = performance.now(); document.querySelector(`.ds-uebernahme [data-wort="${id}"]`).click(); return performance.now() - t; }""", tid)
    assert 2 * n >= 100 and len(ds.evaluate("() => ABDesigner.zustand().items")) == 2 * n
    assert ms < 500, ms


def test_rueckgaengig(ds):
    oeffne(ds)
    ds.locator(".ds-uebernahme input[type=search]").fill("Gartengerä")
    ds.locator(".ds-uebernahme [data-satz='gartengeraete']").click()
    ds.locator(".ds-flaeche").click(position={"x": 10, "y": 10})
    ds.keyboard.press("Control+z")
    f = ds.evaluate("() => ABDesigner.zustand()")
    assert f["items"] == [] and [s["l"] for s in f["spalten"]] == ["Wort", "Bild"]


def test_spaltenname_doppelt(ds):
    feld = ds.locator(".ds-inhalt .ds-spalte input[data-spname='s1']")
    feld.fill("Bild")
    assert ds.evaluate("() => ABDesigner.zustand().spalten[0].l") == "Wort"
    assert "fehler" in feld.get_attribute("class")
    feld.fill("Nomen")
    assert ds.evaluate("() => ABDesigner.zustand().spalten[0].l") == "Nomen"
    assert "fehler" not in (feld.get_attribute("class") or "")
