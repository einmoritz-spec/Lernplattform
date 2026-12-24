"""Etappe 3, Task 2: Verbinden im Designer bedienen."""
import pytest
from playwright.sync_api import sync_playwright
from designer_hilfe import URL
from test_designer_verbinden import VERB


@pytest.fixture
def ds():
    with sync_playwright() as p:
        br = p.chromium.launch()
        pg = br.new_page(bypass_csp=True, viewport={"width": 1440, "height": 1000})
        pg.fehler = []
        pg.on("pageerror", lambda e: pg.fehler.append(str(e)))
        pg.goto(URL)
        pg.wait_for_function("window.AB && AB.B && AB.B.eigen && window.ABEditor", timeout=30000)
        pg.evaluate("(f) => ABEditor.formatOeffnen(f)", VERB)
        pg.wait_for_selector(".ds")
        pg.wait_for_timeout(300)
        yield pg
        br.close()


def test_punkt_einfuegen(ds):
    ds.locator(".ds-teile [data-neu='punkt']").click()
    t = ds.evaluate("() => ABDesigner.zustand().teile.at(-1)")
    assert t["art"] == "punkt" and t["seite"] == "links"
    assert "Seite" in ds.locator(".ds-eig-inhalt").inner_text()
    ds.locator(".ds-eig-inhalt [data-e='seite'] button[data-v='rechts']").click()
    assert ds.evaluate("() => ABDesigner.zustand().teile.at(-1).seite") == "rechts"
    assert not ds.fehler


def test_gemischt_schalter(ds):
    for tid in ("w", "b"):
        ds.locator(f".ds-teil[data-tid='{tid}']").click(position={"x": 2, "y": 2})
        assert "Gemischt (rechte Seite)" in ds.locator(".ds-eig-inhalt").inner_text()
    ds.locator(".ds-eig-inhalt label:has([data-e='gemischt'])").click()
    assert ds.evaluate("() => ABDesigner.zustand().teile.find(t => t.id === 'b').gemischt") is True
    ds.locator(".ds-teil[data-tid='w']").click(position={"x": 2, "y": 2})
    ds.locator(".ds-eig-inhalt label:has([data-e='gemischt'])").click()
    assert ds.evaluate("() => !ABDesigner.zustand().teile.find(t => t.id === 'w').gemischt")
    ds.locator(".ds-teil[data-tid='b']").click(position={"x": 2, "y": 2})
    ds.locator(".ds-eig-inhalt label:has([data-e='gemischt'])").click()
    ds.locator(".ds-teil[data-tid='w']").click(position={"x": 2, "y": 2})
    ds.locator(".ds-eig-inhalt label:has([data-e='gemischt'])").click()
    # Karte zeigt beim gemischten Wort den Eintrag der nächsten Zeile
    assert ">Harke<" in ds.locator(".ds-karte").inner_html()


def test_start_blockiert_kuerzel_und_vorlage_rueckgaengig(ds):
    ds.evaluate("() => ABDesigner.schliessen(true)")
    ds.locator("#abBib [data-designer]").click()
    ds.wait_for_selector(".ds-start")
    ds.keyboard.press("Control+v")
    ds.keyboard.press("Control+a")
    assert ds.evaluate("() => ABDesigner.zustand().teile.length") == 0
    ds.locator(".ds-start [data-vorlage='verbinden']").click()
    ds.locator(".ds-flaeche").click(position={"x": 10, "y": 10})
    ds.keyboard.press("Control+z")
    assert ds.evaluate("() => ABDesigner.zustand().teile.length") == 0


def test_spalte_neu_name_eindeutig(ds):
    ds.on("dialog", lambda d: d.accept())
    for _ in range(2):
        ds.locator(".ds-inhalt [data-spneu]").click()
    k = ds.evaluate("() => ABDesigner.zustand().spalten.at(-2).k")
    ds.locator(f".ds-inhalt [data-spweg='{k}']").click()
    ds.locator(".ds-inhalt [data-spneu]").click()
    namen = ds.evaluate("() => ABDesigner.zustand().spalten.map(s => s.l)")
    assert len(namen) == len(set(namen)), namen


def test_umbenennen_doppelt_blur_setzt_zurueck(ds):
    feld = ds.locator(".ds-inhalt .ds-spalte input[data-spname='s1']")
    feld.click(); feld.press("End")
    for _ in range(4):
        feld.press("Backspace")
    feld.type("Bild")
    ds.locator(".ds-flaeche").click(position={"x": 10, "y": 10})
    l = ds.evaluate("() => ABDesigner.zustand().spalten[0].l")
    assert feld.input_value() == l and l != "Bild"


def test_uebernahme_fenster_im_bild(ds):
    ds.set_viewport_size({"width": 1440, "height": 560})
    ds.wait_for_timeout(300)
    ds.locator(".ds-inhalt [data-uebernehmen]").click()
    box = ds.locator(".ds-uebernahme").bounding_box()
    assert box["y"] >= 0


def test_uebernahme_ohne_ausgeblendete_quellen(ds):
    ids = ds.evaluate("""() => { const q = Object.keys(AB.bildsaetze).find(id => AB.quelleVonBildsatz(id, AB.bildsaetze[id]).length);
      const w = Object.values(AB.WORT.themen).find(t => t.q); return [q, w && w.id, w && w.q]; }""")
    satz, wort, wq = ids
    assert satz and wort
    ds.evaluate("""([satz, wq]) => { for (const q of [...AB.quelleVonBildsatz(satz, AB.bildsaetze[satz]), wq]) { const h = q.split(":")[0]; if (!AB.buecherAus().includes(h)) AB.buecherAus().push(h); } }""", [satz, wq])
    assert ds.evaluate("(id) => AB.bildsatzAus(id, AB.bildsaetze[id])", satz)
    ds.locator(".ds-inhalt [data-uebernehmen]").click()
    assert ds.locator(f".ds-uebernahme [data-satz='{satz}']").count() == 0
    assert ds.locator(f".ds-uebernahme [data-wort='{wort}']").count() == 0
