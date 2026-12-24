"""Task 5: Designer – Vollbild, Teile platzieren, verschieben mit Einrasten, Größe, Tasten, Kartengröße, Leisten."""
import pytest
from playwright.sync_api import sync_playwright
from designer_hilfe import URL, kopie

ZWEI = kopie(teile=[{"id": "A", "art": "text", "x": 10, "y": 5, "w": 20, "h": 8, "text": "Oben"},
                    {"id": "B", "art": "text", "x": 30, "y": 25, "w": 20, "h": 8, "text": "Unten"}],
             karte={"w": 80, "h": 40, "rahmen": "linie", "ton": "grau"})


@pytest.fixture
def ds():
    with sync_playwright() as p:
        br = p.chromium.launch()
        pg = br.new_page(bypass_csp=True, viewport={"width": 1440, "height": 1000})
        pg.fehler = []
        pg.on("pageerror", lambda e: pg.fehler.append(str(e)))
        pg.goto(URL)
        pg.wait_for_function("window.AB && AB.B && AB.B.eigen && window.ABEditor && document.querySelector('#abBib [data-designer]')", timeout=30000)

        def oeffne(fmt=None):
            if fmt is None:
                pg.locator("#abBib [data-designer]").click()
            else:
                pg.evaluate("(f) => ABEditor.formatOeffnen(f)", fmt)
            pg.wait_for_selector(".ds", timeout=10000)
            pg.wait_for_timeout(300)
        pg.oeffne = oeffne
        yield pg
        br.close()


def zustand(pg):
    return pg.evaluate("() => ABDesigner.zustand()")


def mm(pg, x, y):
    """mm auf der Karte → Bildschirmpunkt"""
    return pg.evaluate("([x, y]) => { const r = document.querySelector('.ds-buehne').getBoundingClientRect(), z = ABDesigner.zoom(); return [r.left + x * z, r.top + y * z]; }", [x, y])


def ziehe(pg, von, nach, schritte=8, mitte=None):
    pg.mouse.move(*von)
    pg.mouse.down()
    pg.mouse.move(*nach, steps=schritte)
    if mitte:
        mitte()
    pg.mouse.up()
    pg.wait_for_timeout(150)


def test_oeffnet_vollbild(ds):
    ds.oeffne()
    for sel in (".ds-kopf [data-ds='zurueck']", ".ds-kopf input.ds-name", ".ds-kopf [data-ds='undo']", ".ds-kopf [data-ds='vorschau']",
                ".ds-kopf [data-ds='speichern']", ".ds-teile", ".ds-flaeche .ds-buehne", ".ds-eig", ".ds-inhalt"):
        assert ds.locator(sel).count() == 1, sel
    box = ds.locator(".ds").bounding_box()
    assert box["width"] == 1440 and box["height"] == 1000
    assert not ds.fehler


def test_teil_ziehen_und_klicken(ds):
    ds.oeffne()
    quelle = ds.locator(".ds-teile [data-neu='text']").bounding_box()
    ziel = mm(ds, 20, 10)
    ziehe(ds, (quelle["x"] + 20, quelle["y"] + 10), ziel)
    t = zustand(ds)["teile"]
    assert len(t) == 1 and t[0]["art"] == "text" and abs(t[0]["x"] - 20) <= 2 and abs(t[0]["y"] - 10) <= 2
    ds.locator(".ds-teile [data-neu='antwort']").click()
    f = zustand(ds)
    a = f["teile"][1]
    assert a["art"] == "antwort" and abs(a["x"] + a["w"] / 2 - f["karte"]["w"] / 2) < 0.6


def test_verschieben_einrasten(ds):
    ds.oeffne(ZWEI)
    # B (x=30) so ziehen, dass die linke Kante bei 11 liegt → rastet an A (x=10) ein
    start = mm(ds, 35, 29)
    linien = []
    ziehe(ds, start, mm(ds, 16, 29), mitte=lambda: linien.append(ds.locator(".ds-hilfslinie").count()))
    b = next(t for t in zustand(ds)["teile"] if t["id"] == "B")
    assert b["x"] == pytest.approx(10, abs=0.01) and linien[0] > 0
    assert ds.locator(".ds-hilfslinie").count() == 0
    ds.keyboard.down("Alt")
    ziehe(ds, mm(ds, 15, 29), mm(ds, 21, 29))
    ds.keyboard.up("Alt")
    b = next(t for t in zustand(ds)["teile"] if t["id"] == "B")
    assert b["x"] == pytest.approx(16, abs=0.3)


def test_groesse_aendern(ds):
    ds.oeffne(ZWEI)
    ds.mouse.click(*mm(ds, 15, 9))
    g = ds.locator(".ds-griff[data-griff='se']").bounding_box()
    z = ds.evaluate("() => ABDesigner.zoom()")
    ziehe(ds, (g["x"] + g["width"] / 2, g["y"] + g["height"] / 2), (g["x"] + g["width"] / 2 + 10.3 * z, g["y"] + g["height"] / 2 + 4.7 * z))
    a = next(t for t in zustand(ds)["teile"] if t["id"] == "A")
    assert a["w"] == pytest.approx(30, abs=0.6) and a["h"] == pytest.approx(13, abs=0.6)
    g = ds.locator(".ds-griff[data-griff='se']").bounding_box()
    ziehe(ds, (g["x"] + 3, g["y"] + 3), (g["x"] + 900, g["y"] + 3))
    f = zustand(ds)
    a = next(t for t in f["teile"] if t["id"] == "A")
    assert a["x"] + a["w"] <= f["karte"]["w"] + 0.01


def test_tasten(ds):
    ds.oeffne(ZWEI)
    ds.mouse.click(*mm(ds, 15, 9))
    ds.keyboard.press("ArrowRight")
    ds.keyboard.press("Shift+ArrowDown")
    a = next(t for t in zustand(ds)["teile"] if t["id"] == "A")
    assert a["x"] == pytest.approx(11) and a["y"] == pytest.approx(10)
    ds.keyboard.press("Control+d")
    assert len(zustand(ds)["teile"]) == 3
    ds.keyboard.press("Control+z")
    assert len(zustand(ds)["teile"]) == 2
    ds.keyboard.press("Control+y")
    assert len(zustand(ds)["teile"]) == 3
    ds.keyboard.press("Control+a")
    assert ds.evaluate("() => ABDesigner.auswahl().length") == 3
    ds.keyboard.press("Delete")
    assert zustand(ds)["teile"] == []
    ds.keyboard.press("Control+z")
    ds.mouse.click(*mm(ds, 35, 29))
    ds.keyboard.press("Control+c")
    ds.keyboard.press("Control+v")
    t = zustand(ds)["teile"]
    b = next(x for x in t if x["id"] == "B")
    assert len(t) == 4 and t[-1]["text"] == "Unten" and t[-1]["x"] == pytest.approx(b["x"] + 3) and t[-1]["id"] != "B"
    meldungen = []
    ds.on("dialog", lambda d: (meldungen.append(d.message), d.accept()))
    ds.keyboard.press("Escape")          # erst Auswahl aufheben
    assert ds.evaluate("() => ABDesigner.auswahl().length") == 0 and not meldungen
    ds.keyboard.press("Escape")          # dann schließen – mit Rückfrage, weil geändert
    ds.wait_for_timeout(300)
    assert meldungen and ds.locator(".ds").count() == 0


def test_esc_ohne_aenderung_fragt_nicht(ds):
    ds.oeffne(ZWEI)
    meldungen = []
    ds.on("dialog", lambda d: (meldungen.append(d.message), d.accept()))
    ds.keyboard.press("Escape")
    ds.wait_for_timeout(300)
    assert not meldungen and ds.locator(".ds").count() == 0


def test_kartengroesse(ds):
    ds.oeffne(ZWEI)
    g = ds.locator(".ds-griff[data-griff='karte-se']").bounding_box()
    z = ds.evaluate("() => ABDesigner.zoom()")
    ziehe(ds, (g["x"] + g["width"] / 2, g["y"] + g["height"] / 2), (g["x"] + g["width"] / 2 - 35 * z, g["y"] + g["height"] / 2))
    f = zustand(ds)
    b = next(t for t in f["teile"] if t["id"] == "B")
    assert f["karte"]["w"] == pytest.approx(45, abs=0.6) and b["x"] == 30
    assert ds.locator(".ds-teil[data-tid='B'].draussen").count() == 1


def test_leisten_einklappbar(ds):
    ds.oeffne(ZWEI)
    w0 = ds.locator(".ds-flaeche").bounding_box()["width"]
    ds.locator(".ds-teile [data-ds='links']").click()
    ds.locator(".ds-eig [data-ds='rechts']").click()
    ds.wait_for_timeout(300)
    assert ds.locator(".ds-flaeche").bounding_box()["width"] > w0 + 300
    assert ds.locator(".ds.links-zu.rechts-zu").count() == 1


def test_portal_tasten_gesperrt(ds):
    ds.oeffne(ZWEI)
    hash0 = ds.evaluate("() => location.hash")
    ds.mouse.click(*mm(ds, 60, 2))
    for k in ("m", "f", "h", "a", "Control+ArrowRight", "Control+ArrowLeft"):
        ds.keyboard.press(k)
        ds.wait_for_timeout(100)
    assert ds.evaluate("() => location.hash") == hash0 and ds.locator(".ds").count() == 1
    assert ds.evaluate("() => document.querySelector('#suche').hidden")


def test_schliessen_waehrend_ziehen(ds):
    ds.oeffne(ZWEI)
    ds.mouse.click(*mm(ds, 15, 9))
    ds.keyboard.press("ArrowRight")   # geändert → Rückfrage
    ds.on("dialog", lambda d: d.accept())
    ds.mouse.move(*mm(ds, 15, 9))
    ds.mouse.down()
    ds.mouse.move(*mm(ds, 25, 15), steps=4)
    ds.keyboard.press("Escape")
    ds.keyboard.press("Escape")
    ds.mouse.move(300, 300, steps=4)
    ds.mouse.up()
    ds.wait_for_timeout(200)
    assert ds.locator(".ds").count() == 0 and not ds.fehler
