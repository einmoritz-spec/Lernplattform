"""Etappe 3, Task 2: Verbinden im Designer bedienen."""
import pytest
from playwright.sync_api import sync_playwright
from designer_hilfe import URL
from test_designer_verbinden import VERB


@pytest.fixture
def ds():
    with sync_playwright() as p:
        br = p.chromium.launch()
        pg = br.new_page(viewport={"width": 1440, "height": 1000})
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
