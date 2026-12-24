"""Etappe 4: Baustein-Designer auf Handy und Tablet."""
import json
import pytest
from playwright.sync_api import sync_playwright
from designer_hilfe import URL, FORMAT

T = dict(is_mobile=True, has_touch=True)
GERAETE = {
    "nord": dict(viewport={"width": 412, "height": 915}, device_scale_factor=2, **T),
    "iphone": dict(viewport={"width": 390, "height": 844}, device_scale_factor=2, **T),
    "galaxy-tab": dict(viewport={"width": 800, "height": 1280}, device_scale_factor=1, **T),
    "ipad-air": dict(viewport={"width": 820, "height": 1180}, device_scale_factor=1, **T),
    "galaxy-tab-quer": dict(viewport={"width": 1280, "height": 800}, device_scale_factor=1, **T),
    "pc": dict(viewport={"width": 1440, "height": 900}),
}


@pytest.fixture(scope="module")
def pw():
    with sync_playwright() as p:
        br = p.chromium.launch()
        yield br
        br.close()


def oeffne(pw, geraet, fmt=FORMAT):
    ctx = pw.new_context(bypass_csp=True, **GERAETE[geraet])
    pg = ctx.new_page()
    pg.fehler = []
    pg.on("pageerror", lambda e: pg.fehler.append(str(e)))
    pg.goto(URL)
    pg.wait_for_function("window.AB && AB.B && AB.B.eigen && window.ABEditor", timeout=30000)
    pg.set_default_timeout(8000)
    pg.evaluate("(f) => ABEditor.formatOeffnen(f)", fmt)
    pg.wait_for_selector(".ds")
    pg.wait_for_timeout(400)
    pg.ctx = ctx
    return pg


def klassen(pg):
    return pg.evaluate("() => [...document.querySelector('.ds').classList].filter(k => ['handy', 'tablet', 'touch'].includes(k)).sort()")


# ---------- Task 1 ----------
def test_klassen(pw):
    for g, erwartet in [("nord", ["handy", "touch"]), ("galaxy-tab", ["tablet", "touch"]), ("galaxy-tab-quer", ["touch"]), ("pc", [])]:
        pg = oeffne(pw, g)
        assert klassen(pg) == erwartet, g
        pg.ctx.close()


@pytest.mark.parametrize("g", list(GERAETE))
def test_kein_ueberlauf(pw, g):
    pg = oeffne(pw, g)
    r = pg.evaluate("""() => { const d = document.querySelector('.ds').getBoundingClientRect();
      const kn = [...document.querySelectorAll('.ds-kopf button, .ds-kopf input')].filter(b => b.offsetParent).map(b => b.getBoundingClientRect());
      return { sw: document.documentElement.scrollWidth, iw: innerWidth, ih: innerHeight, dw: d.width, dh: d.height,
        raus: kn.filter(b => b.right > innerWidth + 1 || b.left < -1).length }; }""")
    assert r["sw"] <= r["iw"] and abs(r["dw"] - r["iw"]) < 2 and abs(r["dh"] - r["ih"]) < 2 and r["raus"] == 0, r
    assert not pg.fehler
    pg.ctx.close()


def test_tablet_hoch(pw):
    pg = oeffne(pw, "galaxy-tab")
    teile = pg.locator(".ds-teile").bounding_box()
    eig = pg.locator(".ds-eig").bounding_box()
    fl = pg.locator(".ds-flaeche").bounding_box()
    bu = pg.locator(".ds-buehne").bounding_box()
    assert teile["width"] <= 64 and eig["width"] >= 200 and fl["width"] >= 400
    assert bu["x"] >= fl["x"] and bu["x"] + bu["width"] <= fl["x"] + fl["width"] and bu["y"] >= fl["y"] and bu["y"] + bu["height"] <= fl["y"] + fl["height"]
    # Teile als Symbole: Beschriftung versteckt, Hinweis vorhanden
    assert not pg.locator(".ds-teile [data-neu='text'] span").is_visible()
    assert pg.locator(".ds-teile [data-neu='text']").get_attribute("data-tip") == "Text"
    pg.ctx.close()


def test_griffe_gross(pw):
    pg = oeffne(pw, "galaxy-tab-quer")
    pg.locator(".ds-teil").first.click(position={"x": 3, "y": 3})
    g = pg.locator(".ds-griff[data-griff='se']").bounding_box()
    k = pg.locator(".ds-griff[data-griff='karte-se']").bounding_box()
    assert g["width"] >= 20 and k["width"] >= 20
    pg.ctx.close()


def test_umschalten(pw):
    pg = oeffne(pw, "pc")
    assert klassen(pg) == []
    pg.set_viewport_size({"width": 412, "height": 915})
    pg.wait_for_timeout(400)
    assert "handy" in klassen(pg)
    pg.set_viewport_size({"width": 1440, "height": 900})
    pg.wait_for_timeout(400)
    assert "handy" not in klassen(pg)
    pg.ctx.close()


# ---------- Task 2: Handy ----------
def test_daumenleiste(pw):
    pg = oeffne(pw, "nord")
    for s in ("teile", "eig", "inhalt", "vorschau", "mehr"):
        assert pg.locator(f".ds-daumen [data-daumen='{s}']").is_visible(), s
    assert not pg.locator(".ds-teile").is_visible() or pg.locator(".ds-teile").bounding_box()["y"] >= 915 - 1
    # „Mehr“ enthält die seltenen Knöpfe
    pg.locator(".ds-daumen [data-daumen='mehr']").click()
    for a in ("redo", "sichern", "laden"):
        assert pg.locator(f".ds-mehr [data-ds='{a}']").is_visible(), a
    pg.ctx.close()


def test_teil_antippen(pw):
    pg = oeffne(pw, "nord")
    pg.locator(".ds-daumen [data-daumen='teile']").click()
    pg.wait_for_timeout(300)
    assert pg.evaluate("() => document.querySelector('.ds').dataset.feld") == "teile" and pg.locator(".ds-teile [data-neu='text']").is_visible()
    pg.locator(".ds-teile [data-neu='text']").click()
    pg.wait_for_timeout(300)
    f = pg.evaluate("() => ABDesigner.zustand()")
    assert f["teile"][-1]["art"] == "text"
    assert pg.evaluate("() => document.querySelector('.ds').dataset.feld") == "eig"
    assert "Text" in pg.locator(".ds-eig-inhalt h3").inner_text()
    pg.ctx.close()


def test_abwaehlen_schliesst(pw):
    pg = oeffne(pw, "nord")
    pg.locator(".ds-teil").first.click(position={"x": 3, "y": 3})
    pg.wait_for_timeout(300)
    assert pg.evaluate("() => document.querySelector('.ds').dataset.feld") == "eig"
    fl = pg.locator(".ds-flaeche").bounding_box()
    pg.mouse.click(fl["x"] + 6, fl["y"] + 6)
    pg.wait_for_timeout(300)
    assert pg.evaluate("() => document.querySelector('.ds').dataset.feld || ''") == ""
    pg.ctx.close()


def test_inhalte_feld(pw):
    pg = oeffne(pw, "nord")
    pg.locator(".ds-daumen [data-daumen='inhalt']").click()
    pg.wait_for_timeout(300)
    assert pg.locator(".ds-inhalt .ds-spalte").first.is_visible()
    z = pg.locator(".ds-inhalt input[data-r='0'][data-sp='s1']")
    z.fill("Rechen")
    assert pg.evaluate("() => ABDesigner.zustand().items[0].s1") == "Rechen"
    pg.ctx.close()


@pytest.mark.parametrize("feld", ["eig", "inhalt", "teile"])
def test_flaeche_rueckt(pw, feld):
    pg = oeffne(pw, "nord")
    if feld == "eig":
        pg.locator(".ds-teil").first.click(position={"x": 3, "y": 3})
    else:
        pg.locator(f".ds-daumen [data-daumen='{feld}']").click()
    pg.wait_for_timeout(500)
    karte = pg.locator(".ds-buehne").bounding_box()
    sel = {"eig": ".ds-eig", "inhalt": ".ds-inhalt", "teile": ".ds-teile"}[feld]
    oben = pg.locator(sel).bounding_box()["y"]
    assert karte["y"] + karte["height"] <= oben + 1 and karte["height"] > 60, (karte, oben)
    pg.ctx.close()


def test_vorschau_handy(pw):
    pg = oeffne(pw, "nord")
    pg.locator(".ds-daumen [data-daumen='vorschau']").click()
    vs = pg.locator(".ds-vs").bounding_box()
    assert vs["width"] >= 400 and vs["height"] >= 880
    assert pg.evaluate("() => document.documentElement.scrollWidth") <= 412
    pg.ctx.close()


def test_start_handy(pw):
    ctx = pw.new_context(bypass_csp=True, **GERAETE["nord"])
    pg = ctx.new_page()
    pg.goto(URL)
    pg.wait_for_function("window.AB && AB.B && AB.B.eigen && window.ABEditor", timeout=30000)
    pg.evaluate("() => ABEditor.formatOeffnen(null)")
    pg.wait_for_selector(".ds-start")
    spalten = pg.evaluate("() => getComputedStyle(document.querySelector('.ds-start-raster')).gridTemplateColumns.split(' ').length")
    r = pg.locator(".ds-start-raster").bounding_box()
    assert spalten == 2 and r["x"] >= 0 and r["x"] + r["width"] <= 412
    ctx.close()


def test_handy_ziehen_scrollt_nicht(pw):
    pg = oeffne(pw, "nord")
    t = pg.locator(".ds-teil").first.bounding_box()
    y0 = pg.evaluate("() => document.querySelector('.ds-flaeche').scrollTop")
    pg.mouse.move(t["x"] + 4, t["y"] + 4); pg.mouse.down(); pg.mouse.move(t["x"] + 30, t["y"] + 40, steps=6); pg.mouse.up()
    f = pg.evaluate("() => ABDesigner.zustand().teile[0]")
    assert f["y"] > FORMAT["teile"][0]["y"] and pg.evaluate("() => document.querySelector('.ds-flaeche').scrollTop") == y0
    pg.ctx.close()


def test_kleine_teile_nur_eckgriffe(pw):
    pg = oeffne(pw, "nord")
    pg.locator(".ds-teil").nth(1).click(position={"x": 3, "y": 3})
    griffe = pg.evaluate("() => [...document.querySelectorAll('.ds-griffe .ds-griff')].map(g => g.dataset.griff).sort()")
    assert griffe == sorted(["nw", "ne", "se", "sw", "n", "s"]) or griffe == sorted(["nw", "ne", "se", "sw"]), griffe
    pg.ctx.close()


# ---------- Befunde der Abschlussprüfung ----------
def test_drehen_leiste_zu_felder_sichtbar(pw):
    """Quer (Tablet-Klasse) Leisten einklappen, zurückdrehen: die Felder am Handy sind nicht leer; „Mehr“ schließt beim Drehen."""
    pg = oeffne(pw, "nord")
    pg.locator(".ds-daumen [data-daumen='mehr']").click()
    assert pg.locator(".ds-mehr").count() == 1
    pg.set_viewport_size({"width": 915, "height": 412}); pg.wait_for_timeout(400)
    assert pg.locator(".ds-mehr").count() == 0
    pg.locator(".ds-teile .ds-klapp").click(); pg.locator(".ds-eig .ds-klapp").click()
    pg.set_viewport_size({"width": 412, "height": 915}); pg.wait_for_timeout(400)
    for f, inhalt in (("teile", ".ds-teile-inhalt"), ("eig", ".ds-eig-inhalt")):
        pg.locator(f".ds-daumen [data-daumen='{f}']").click(); pg.wait_for_timeout(300)
        assert pg.evaluate(f"() => getComputedStyle(document.querySelector('{inhalt}')).visibility") == "visible", f
    pg.ctx.close()


def test_kleines_teil_verschiebbar(pw):
    """Kleines, ausgewähltes Teil am Handy: die Mitte gehört dem Teil, nicht einem Griff."""
    fmt = json.loads(json.dumps(FORMAT))
    fmt["karte"] = {"w": 180, "h": 60, "rahmen": "linie", "ton": "grau"}
    fmt["teile"] = [{"id": "k", "art": "ankreuz", "x": 80, "y": 20, "w": 7, "h": 7}]
    pg = oeffne(pw, "nord", fmt)
    pg.locator(".ds-teil[data-tid='k']").click(); pg.wait_for_timeout(300)
    r = pg.locator(".ds-teil[data-tid='k']").bounding_box()
    mitte = pg.evaluate("([x, y]) => { const e = document.elementFromPoint(x, y); return e.closest('.ds-griff') ? 'griff' : e.closest('.ds-teil') ? 'teil' : e.className }",
                        [r["x"] + r["width"] / 2, r["y"] + r["height"] / 2])
    assert mitte == "teil"
    assert pg.locator(".ds-griff[data-griff='se']").count() == 1
    pg.ctx.close()


def test_uebernehmen_ueber_tastatur(pw):
    """Tastatur verkleinert die Ansicht: Suchfeld im Übernehmen-Fenster bleibt sichtbar."""
    pg = oeffne(pw, "nord")
    pg.locator(".ds-daumen [data-daumen='inhalt']").click(); pg.wait_for_timeout(300)
    pg.locator("[data-uebernehmen]").first.click(); pg.wait_for_timeout(300)
    pg.set_viewport_size({"width": 412, "height": 560}); pg.wait_for_timeout(400)
    b = pg.locator(".ds-uebernahme input[type=search]").bounding_box()
    assert b and b["y"] >= 0 and b["y"] + b["height"] <= 560
    pg.ctx.close()
