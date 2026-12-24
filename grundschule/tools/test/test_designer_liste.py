"""Task 4: gespeicherte Formate in Bausteinliste, Browser, Suche und Verzeichnis; neue Fassung; Blatt ohne Format."""
import json
import pytest
from playwright.sync_api import sync_playwright
from designer_hilfe import URL, kopie

SPEICHERN = """async (f) => { await ABSpeicher.bereit?.(); await ABSpeicher.eigenesSpeichern({ art: "format", ...f }); }"""


@pytest.fixture
def pg():
    with sync_playwright() as p:
        br = p.chromium.launch()
        seite = br.new_page(bypass_csp=True, viewport={"width": 1440, "height": 1000})
        seite.fehler = []
        seite.on("pageerror", lambda e: seite.fehler.append(str(e)))
        seite.goto(URL)
        seite.wait_for_function("window.AB && AB.B && AB.B.eigen && window.ABEditor", timeout=30000)

        def neu_laden():
            seite.reload()
            seite.wait_for_function("window.AB && AB.B && AB.B.eigen && window.ABEditor && document.querySelector('#abBib .ab-bib-el')", timeout=30000)
            seite.wait_for_timeout(500)
        seite.neu_laden = neu_laden
        yield seite
        br.close()


def speichere(pg, **aend):
    f = kopie(**aend)
    pg.evaluate(SPEICHERN, f)
    pg.neu_laden()
    return f


def fach(pg, k):
    pg.locator(f"#abBib [data-rail='{k}']").first.click()
    pg.wait_for_timeout(300)


def test_format_erscheint_im_bereich(pg):
    speichere(pg, id="fmt1", name="Gartenwörter", fach="deutsch", bereich="Rechtschreiben")
    fach(pg, "deutsch")
    el = pg.locator("#abBib .ab-kat[data-kat='deutsch/Rechtschreiben'] .ab-bib-el[data-fmt='fmt1']")
    assert el.count() == 1 and el.locator(".ab-fmt-stift").count() == 1
    pg.locator("#abBibSuche").fill("Gartenwörter")
    pg.wait_for_timeout(300)
    assert pg.locator("#abBib .ab-bib-el[data-fmt='fmt1']:not([hidden])").count() == 1
    pg.locator("#abBibSuche").fill("")
    pg.locator("[data-browser]").first.click()
    pg.wait_for_timeout(500)
    pg.locator(".ab-bro input[type=search]").fill("Gartenwörter")
    pg.wait_for_timeout(800)
    karte = pg.locator(".ab-bro-karte", has_text="Gartenwörter")
    assert karte.count() == 1 and karte.locator("svg").count() >= 1
    assert not pg.fehler


def test_einfuegen(pg):
    speichere(pg, id="fmt2", name="Bildkarten", fach="deutsch", bereich="Rechtschreiben")
    fach(pg, "deutsch")
    pg.locator("#abBib .ab-kat[data-kat='deutsch/Rechtschreiben'] > .ab-kat-kopf").click()
    pg.locator("#abBib .ab-bib-el[data-fmt='fmt2']").click()
    pg.wait_for_timeout(800)
    b = pg.evaluate("() => ABSpeicher.aktuell().bs.at(-1)")
    assert b["typ"] == "eigen" and b["fmt"]["id"] == "fmt2" and len(b["liste"]) == 3 and b["n"] == 3 and b["anw"] == "Schreibe das Wort."
    assert "Harke" in pg.locator(".ab-seite").first.inner_html()


def test_ohne_bereich(pg):
    speichere(pg, id="fmt3", name="Ohne Ort", fach="mathe", bereich="")
    fach(pg, "mathe")
    assert pg.locator("#abBib .ab-kat[data-kat='mathe/Eigene Formate'] .ab-bib-el[data-fmt='fmt3']").count() == 1


def test_bibextra_ueberschreibt_nicht(pg):
    vorher = pg.evaluate("() => (AB.bibExtra('mathe') || []).map(x => x.bereich)")
    assert vorher, "keine Sammlung in Mathe gefunden"
    ber = vorher[0]
    speichere(pg, id="fmt4", name="Neben Sammlung", fach="mathe", bereich=ber)
    fach(pg, "mathe")
    kat = pg.locator(f"#abBib .ab-kat[data-kat='mathe/{ber}']")
    assert kat.locator(".ab-bib-el[data-fmt='fmt4']").count() == 1
    assert kat.locator(".ab-smg, [data-samml]").count() >= 1


def test_kontextmenue(pg):
    speichere(pg, id="fmt5", name="Menütest", fach="deutsch", bereich="Rechtschreiben")
    fach(pg, "deutsch")
    el = pg.locator("#abBib .ab-bib-el[data-fmt='fmt5']")
    el.dispatch_event("contextmenu", {"button": 2, "clientX": 200, "clientY": 300})
    pg.wait_for_timeout(300)
    menue = pg.locator(".ab-kmenue").inner_text()
    for t in ("Im Designer bearbeiten", "Duplizieren", "Ausblenden"):
        assert t in menue
    pg.evaluate("() => document.querySelector(\".ab-kmenue [data-bm='fmtDupl']\").click()")
    pg.wait_for_timeout(500)
    assert pg.evaluate("() => ABSpeicher.eigene('format').filter(f => f.name.startsWith('Menütest')).length") == 2
    el.dispatch_event("contextmenu", {"button": 2, "clientX": 200, "clientY": 300})
    pg.evaluate("() => document.querySelector(\".ab-kmenue [data-bm='fmtAus']\").click()")
    pg.wait_for_timeout(500)
    assert pg.locator("#abBib .ab-bib-el[data-fmt='fmt5']").count() == 0
    # Verzeichnis: wieder einblenden, dann endgültig löschen
    pg.evaluate("() => ABEditor.dateiZeigen('bausteine')")
    pg.wait_for_timeout(400)
    pg.locator("[data-bbans] button[data-v='formate']").click()
    karte = pg.locator(".ab-bbk[data-fmt='fmt5']")
    karte.locator("[data-bbfmt='an']").click()
    pg.wait_for_timeout(300)
    assert pg.evaluate("() => !ABSpeicher.eigene('format').find(f => f.id === 'fmt5').aus")
    pg.on("dialog", lambda d: d.accept())
    pg.mouse.move(5, 5)
    pg.locator(".ab-bbk[data-fmt='fmt5']").hover()
    pg.locator(".ab-bbk[data-fmt='fmt5'] [data-bbfmt='weg']").click()
    pg.wait_for_timeout(300)
    assert pg.evaluate("() => !ABSpeicher.eigene('format').some(f => f.id === 'fmt5')")


def test_neue_fassung(pg):
    f = speichere(pg, id="fmt6", name="Fassung", fach="deutsch", bereich="Rechtschreiben")
    pg.evaluate("""async () => { const b = AB.formatBaustein(ABSpeicher.eigene('format').find(f => f.id === 'fmt6')); b.id = 'b6';
      b.liste[0].s1 = 'Eigenes Wort'; AB.B.eigen.gen(b); const d = ABSpeicher.aktuell(); d.bs.push(b); ABSpeicher.speichere(d); await new Promise(r => setTimeout(r, 700)); }""")
    f2 = json.loads(json.dumps(f))
    f2["v"] = 2
    f2["spalten"] = [f["spalten"][0]]
    f2["karte"]["ton"] = "gruen"
    pg.evaluate(SPEICHERN, f2)
    pg.neu_laden()
    pg.evaluate("() => ABEditor.waehle('b6')")
    pg.wait_for_timeout(600)
    knopf = pg.locator("#abEig [data-a='fmtNeu']")
    assert knopf.count() == 1
    knopf.click()
    pg.wait_for_timeout(600)
    b = pg.evaluate("() => ABSpeicher.aktuell().bs.find(x => x.id === 'b6')")
    assert b["fmt"]["v"] == 2 and b["fmt"]["karte"]["ton"] == "gruen"
    assert b["liste"][0] == {"s1": "Eigenes Wort"}
    assert pg.locator("#abEig [data-a='fmtNeu']").count() == 0


def test_blatt_ohne_format(pg):
    speichere(pg, id="fmt7", name="Weg", fach="deutsch", bereich="")
    pg.evaluate("""async () => { const b = AB.formatBaustein(ABSpeicher.eigene('format').find(f => f.id === 'fmt7')); b.id = 'b7';
      const d = ABSpeicher.aktuell(); d.bs.push(b); ABSpeicher.speichere(d); await ABSpeicher.eigenesLoeschen('fmt7'); await new Promise(r => setTimeout(r, 700)); }""")
    pg.neu_laden()
    assert "Gießkanne" in pg.locator(".ab-seite").first.inner_html() and not pg.fehler
