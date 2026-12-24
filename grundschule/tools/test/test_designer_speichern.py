"""Task 7: Designer – Vorschau, Speichern, Bearbeiten aus der Liste, Einfügen; Breiten ohne Überstand."""
import re
import pytest
from playwright.sync_api import sync_playwright
from designer_hilfe import URL, kopie
from test_designer_eigenschaften import ALLE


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


def oeffne(pg, fmt):
    pg.evaluate("(f) => ABEditor.formatOeffnen(f)", fmt)
    pg.wait_for_selector(".ds")
    pg.wait_for_timeout(300)


def speichern(pg, name="Gartengeräte", fach="deutsch", bereich="Rechtschreiben", kl="2"):
    pg.locator(".ds-kopf [data-ds='speichern']").click()
    dlg = pg.locator(".ds-ablage")
    dlg.wait_for()
    dlg.locator("input[data-ab='name']").fill(name)
    dlg.locator("select[data-ab='fach']").select_option(fach)
    dlg.locator("select[data-ab='bereich']").select_option(bereich)
    dlg.locator(f"[data-ab='kl'] button[data-v='{kl}']").click()
    dlg.locator("[data-ab='ok']").click()
    pg.wait_for_timeout(400)


def test_vorschau(pg):
    oeffne(pg, ALLE)
    pg.locator(".ds-kopf [data-ds='vorschau']").click()
    vs = pg.locator(".ds-vs")
    vs.wait_for()
    blatt = vs.locator(".ds-vs-blatt").inner_html()
    woerter = " ".join(_karteText(blatt))
    assert all(w in woerter for w in ("Schreibe", "Wort.", "Harke", "Spaten")), woerter[:200]
    ganz = pg.evaluate("() => ABDesigner.vorschauMass()")
    vs.locator("[data-vs='breite'] button[data-v='0.5']").click()
    halb = pg.evaluate("() => ABDesigner.vorschauMass()")
    vs.locator("[data-vs='breite'] button[data-v='0.25']").click()
    viertel = pg.evaluate("() => ABDesigner.vorschauMass()")
    assert ganz["w"] > halb["w"] > viertel["w"] and viertel["s"] < 1 and viertel["sp"] == 1
    rot0 = blatt.count("#d22f27")
    vs.locator("label:has([data-vs='loes'])").click()
    assert vs.locator(".ds-vs-blatt").inner_html().count("#d22f27") > rot0
    ohne = vs.locator(".ds-vs-blatt").inner_html()
    vs.locator("label:has([data-vs='lh'])").click()
    assert vs.locator(".ds-vs-blatt").inner_html() != ohne
    pg.keyboard.press("Escape")
    assert pg.locator(".ds-vs").count() == 0 and pg.locator(".ds").count() == 1
    assert not pg.fehler


def test_ohne_name_kein_speichern(pg):
    oeffne(pg, kopie(name=""))
    pg.locator(".ds-kopf [data-ds='speichern']").click()
    dlg = pg.locator(".ds-ablage")
    dlg.locator("input[data-ab='name']").fill("")
    assert dlg.locator("[data-ab='ok']").is_disabled()
    dlg.locator("input[data-ab='name']").fill("X")
    assert dlg.locator("[data-ab='ok']").is_enabled()


def test_speichern_dialog(pg):
    oeffne(pg, kopie(id="neu1", name="", v=0))
    pg.locator(".ds-kopf [data-ds='speichern']").click()
    pg.locator(".ds-ablage select[data-ab='fach']").select_option("deutsch")
    opts = pg.locator(".ds-ablage select[data-ab='bereich'] option").all_inner_texts()
    assert "Rechtschreiben" in opts and "Eigene Formate" in opts
    pg.keyboard.press("Escape")
    speichern(pg)
    f = pg.evaluate("() => ABSpeicher.eigene('format').find(f => f.id === 'neu1')")
    assert f and f["v"] == 1 and f["name"] == "Gartengeräte" and f["fach"] == "deutsch" and f["bereich"] == "Rechtschreiben" and f["kl"] == "2"
    assert pg.locator("#abBib .ab-bib-el[data-fmt='neu1']").count() == 1
    speichern(pg)
    alle = pg.evaluate("() => ABSpeicher.eigene('format').filter(f => f.id === 'neu1')")
    assert len(alle) == 1 and alle[0]["v"] == 2
    # gespeichert → Schließen fragt nicht
    fragen = []
    pg.on("dialog", lambda d: (fragen.append(1), d.accept()))
    pg.keyboard.press("Escape")
    pg.wait_for_timeout(200)
    assert not fragen and pg.locator(".ds").count() == 0


def test_bearbeiten_aus_liste(pg):
    oeffne(pg, kopie(id="neu2", name="", v=0, teile=ALLE["teile"], spalten=ALLE["spalten"], items=ALLE["items"]))
    speichern(pg, name="Alles drin")
    pg.locator(".ds-kopf [data-ds='zurueck']").click()
    pg.wait_for_timeout(200)
    pg.locator("#abBib [data-rail='deutsch']").first.click()
    el = pg.locator("#abBib .ab-bib-el[data-fmt='neu2']")
    el.dispatch_event("contextmenu", {"button": 2, "clientX": 200, "clientY": 300})
    pg.evaluate("() => document.querySelector(\".ab-kmenue [data-bm='fmtEdit']\").click()")
    pg.wait_for_selector(".ds")
    f = pg.evaluate("() => ABDesigner.zustand()")
    assert f["id"] == "neu2" and f["name"] == "Alles drin" and len(f["teile"]) == 8 and len(f["items"]) == 2 and f["v"] == 1


def _karteText(svg):
    return sorted(re.findall(r">([^<>]+)</text>", svg))


def test_einfuegen_nach_speichern(pg):
    oeffne(pg, kopie(id="neu3", name="", v=0))
    speichern(pg, name="Einfügetest")
    pg.locator(".ds-kopf [data-ds='vorschau']").click()
    vorschau = _karteText(pg.locator(".ds-vs-blatt").inner_html())
    pg.keyboard.press("Escape")
    pg.locator(".ds-kopf [data-ds='zurueck']").click()
    pg.locator("#abBib [data-rail='deutsch']").first.click()
    pg.locator("#abBib .ab-kat[data-kat='deutsch/Rechtschreiben'] > .ab-kat-kopf").click()
    pg.locator("#abBib .ab-bib-el[data-fmt='neu3']").click()
    pg.wait_for_timeout(800)
    blatt = _karteText(pg.locator(".ab-seite").first.inner_html())
    for wort in vorschau:
        assert wort in blatt


BREITE = """(fr) => { const doc = { s: { schrift: "grundschrift", groesse: 15, lin: "2" }, bs: [] }, c0 = AB.ctxBasis(doc), cw = AB.masse(doc.s).W - 28;
  const w = fr === 1 ? cw : (cw + 4) * fr - 4, b = { id: "n", ...AB.formatBaustein(AB.formatNormal(window.__F)), bf: fr };
  const r = AB.rendere(b, AB.ctxBaustein(c0, b, w), 1), box = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  box.setAttribute("viewBox", "0 0 200 200"); box.style.cssText = "position:absolute;width:2000px;height:2000px"; document.body.appendChild(box); box.innerHTML = r.svg;
  const bb = box.getBBox(); box.remove(); return { ueber: Math.max(0, bb.x + bb.width - w, -bb.x), ov: !!AB.ueberlappt?.(r.svg) }; }"""


@pytest.mark.parametrize("fr", [1, .75, .5, 1 / 3, .25])
def test_breiten_ohne_ueberstand(pg, fr):
    pg.evaluate("(f) => { window.__F = f; }", ALLE)
    r = pg.evaluate(BREITE, fr)
    assert r["ueber"] <= 0.5 and not r["ov"]
