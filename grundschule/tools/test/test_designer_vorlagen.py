"""Etappe 3, Task 3: Startvorlagen beim neuen Format."""
import pytest
from playwright.sync_api import sync_playwright
from designer_hilfe import URL, kopie

VORLAGEN = ["bildwort", "frage", "richtigfalsch", "einkreisen", "verbinden"]


@pytest.fixture
def pg():
    with sync_playwright() as p:
        br = p.chromium.launch()
        seite = br.new_page(bypass_csp=True, viewport={"width": 1440, "height": 1000})
        seite.fehler = []
        seite.on("pageerror", lambda e: seite.fehler.append(str(e)))
        seite.goto(URL)
        seite.wait_for_function("window.AB && AB.B && AB.B.eigen && window.ABEditor && document.querySelector('#abBib [data-designer]')", timeout=30000)
        seite.set_default_timeout(8000)
        yield seite
        br.close()


def neu(pg):
    pg.locator("#abBib [data-designer]").click()
    pg.wait_for_selector(".ds")
    pg.wait_for_timeout(300)


def test_start_auswahl(pg):
    neu(pg)
    start = pg.locator(".ds-start")
    assert start.count() == 1
    for v in ["leer"] + VORLAGEN:
        k = start.locator(f"[data-vorlage='{v}']")
        assert k.count() == 1, v
        if v != "leer":
            assert k.locator("svg").count() == 1
    assert not pg.fehler


def test_vorlage_waehlen(pg):
    neu(pg)
    pg.locator(".ds-start [data-vorlage='verbinden']").click()
    assert pg.locator(".ds-start").count() == 0
    f = pg.evaluate("() => ABDesigner.zustand()")
    arten = [(t["art"], t.get("seite"), t.get("gemischt")) for t in f["teile"]]
    assert ("punkt", "links", None) in arten and ("punkt", "rechts", None) in arten
    assert any(t.get("gemischt") for t in f["teile"]) and f["items"] == [] and f["v"] == 0
    zweit = pg.evaluate("() => AB.FORMAT_VORLAGEN.find(v => v.id === 'verbinden').fmt.id")
    assert f["id"] != zweit


def test_leer(pg):
    neu(pg)
    pg.locator(".ds-start [data-vorlage='leer']").click()
    f = pg.evaluate("() => ABDesigner.zustand()")
    assert f["teile"] == [] and [s["l"] for s in f["spalten"]] == ["Wort"]


def test_kein_start_beim_bearbeiten(pg):
    pg.evaluate("(f) => ABEditor.formatOeffnen(f)", kopie())
    pg.wait_for_selector(".ds")
    assert pg.locator(".ds-start").count() == 0


def test_esc_schliesst(pg):
    neu(pg)
    pg.keyboard.press("Escape")
    pg.wait_for_timeout(200)
    assert pg.locator(".ds").count() == 0


def test_vorlagen_anw_bekannt(pg):
    pg.wait_for_function("() => { AB.bekannteSaetze(); return AB.bekannteSaetze().length > 100; }", timeout=20000)
    r = pg.evaluate("() => { const b = new Set(AB.bekannteSaetze()); return AB.FORMAT_VORLAGEN.map(v => [v.id, v.fmt.anw, !v.fmt.anw || b.has(v.fmt.anw), (v.fmt.items || []).length]); }")
    assert [x[0] for x in r] == VORLAGEN
    for vid, anw, ok, n in r:
        assert ok, (vid, anw)
        assert n == 0, vid


def test_teil_statt_vorlage(pg):
    neu(pg)
    pg.locator(".ds-teile [data-neu='text']").click()
    assert pg.locator(".ds-start").count() == 0
    assert len(pg.evaluate("() => ABDesigner.zustand().teile")) == 1
