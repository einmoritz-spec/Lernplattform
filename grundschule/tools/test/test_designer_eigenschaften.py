"""Task 6: Designer – Eigenschaften je Teil, Karte, Inhaltsliste mit Spalten, Aufgabenstellung mit Vorschlägen."""
import io
import pytest
from PIL import Image
from playwright.sync_api import sync_playwright
from designer_hilfe import URL, kopie

ALLE = kopie(karte={"w": 120, "h": 60, "rahmen": "linie", "ton": "blau"},
             spalten=[{"k": "s1", "l": "Wort", "art": "text"}, {"k": "s2", "l": "Bild", "art": "bild"},
                      {"k": "s3", "l": "Stimmt", "art": "rf"}, {"k": "s4", "l": "Falsch", "art": "text"}],
             items=[{"s1": "Harke", "s2": "bilder/schulgarten/geraete/harke.webp", "s3": True, "s4": "Hacke"},
                    {"s1": "Spaten", "s2": "bilder/schulgarten/geraete/spaten.webp", "s3": False, "s4": "Spatz"}],
             teile=[{"id": "text", "art": "text", "x": 2, "y": 2, "w": 40, "h": 8, "text": "Der Hund bellt [Wort]"},
                    {"id": "bild", "art": "bild", "x": 45, "y": 2, "w": 20, "h": 16, "sp": "s2"},
                    {"id": "form", "art": "form", "x": 70, "y": 2, "w": 10, "h": 10},
                    {"id": "symbol", "art": "symbol", "x": 85, "y": 2, "w": 8, "h": 8},
                    {"id": "antwort", "art": "antwort", "x": 2, "y": 22, "w": 40, "h": 8, "sp": "s1"},
                    {"id": "ankreuz", "art": "ankreuz", "x": 45, "y": 22, "w": 6, "h": 6, "sp": "s3"},
                    {"id": "auswahl", "art": "auswahl", "x": 55, "y": 22, "w": 50, "h": 8, "richtig": "s1", "falsch": ["s4"]},
                    {"id": "zeichnen", "art": "zeichnen", "x": 2, "y": 34, "w": 30, "h": 20}])

ERWARTET = {
    "text": ["Text", "Größe", "Ausrichtung", "Fett", "Spalte einsetzen", "Lücke"],
    "bild": ["Bild", "Aus Spalte"],
    "form": ["Form", "Strich", "Fläche"],
    "symbol": ["Symbol"],
    "antwort": ["Lösung aus Spalte", "Stil"],
    "ankreuz": ["Richtig, wenn angekreuzt"],
    "auswahl": ["Richtig", "Falsch", "Anordnung"],
    "zeichnen": ["Rahmen"],
}


@pytest.fixture
def ds():
    with sync_playwright() as p:
        br = p.chromium.launch()
        pg = br.new_page(bypass_csp=True, viewport={"width": 1440, "height": 1000})
        pg.fehler = []
        pg.on("pageerror", lambda e: pg.fehler.append(str(e)))
        pg.goto(URL)
        pg.wait_for_function("window.AB && AB.B && AB.B.eigen && window.ABEditor", timeout=30000)
        pg.evaluate("(f) => ABEditor.formatOeffnen(f)", ALLE)
        pg.wait_for_selector(".ds")
        pg.wait_for_timeout(300)
        yield pg
        br.close()


def waehle(pg, tid):
    pg.locator(f".ds-teil[data-tid='{tid}']").click(position={"x": 2, "y": 2})
    pg.wait_for_timeout(100)


def eig(pg):
    return pg.locator(".ds-eig-inhalt").inner_text()


def teil(pg, tid):
    return pg.evaluate("(id) => ABDesigner.zustand().teile.find(t => t.id === id)", tid)


def test_eigenschaften_je_art(ds):
    for tid, woerter in ERWARTET.items():
        waehle(ds, tid)
        text = eig(ds)
        for w in woerter:
            assert w in text, (tid, w)
    ds.locator(".ds-flaeche").click(position={"x": 10, "y": 10})
    text = eig(ds)
    for w in ("Aufgabenstellung", "Breite", "Höhe", "Rahmen", "Farbton", "Wiederholen"):
        assert w in text, w
    assert not ds.fehler


def test_aenderungen_wirken(ds):
    waehle(ds, "antwort")
    ds.locator(".ds-eig-inhalt [data-e='stil'] button[data-v='kasten']").click()
    assert teil(ds, "antwort")["stil"] == "kasten"
    waehle(ds, "form")
    ds.locator(".ds-eig-inhalt [data-e='form'] button[data-v='kreis']").click()
    assert teil(ds, "form")["form"] == "kreis"
    waehle(ds, "auswahl")
    ds.locator(".ds-eig-inhalt [data-e='anordnung'] button[data-v='unter']").click()
    assert teil(ds, "auswahl")["anordnung"] == "unter"
    ds.keyboard.press("Control+z")
    assert teil(ds, "auswahl")["anordnung"] == "neben"


def test_luecke_knopf(ds):
    waehle(ds, "text")
    ta = ds.locator(".ds-eig-inhalt textarea[data-e='text']")
    ta.evaluate("el => { el.focus(); el.setSelectionRange(4, 8); }")
    ds.locator(".ds-eig-inhalt [data-a='luecke']").click()
    assert teil(ds, "text")["text"] == "Der {Hund} bellt [Wort]"


def test_spalte_einsetzen(ds):
    waehle(ds, "text")
    ta = ds.locator(".ds-eig-inhalt textarea[data-e='text']")
    ta.evaluate("el => { el.focus(); el.setSelectionRange(0, 0); }")
    ds.locator(".ds-eig-inhalt [data-a='spalte']").click()
    ds.locator(".ds-spaltenwahl button[data-l='Falsch']").click()
    assert teil(ds, "text")["text"].startswith("[Falsch]")


def test_spalte_umbenennen(ds):
    feld = ds.locator(".ds-inhalt .ds-spalte input[data-spname='s1']")
    feld.fill("Nomen")
    assert teil(ds, "text")["text"] == "Der Hund bellt [Nomen]"
    assert ds.evaluate("() => ABDesigner.zustand().spalten[0].l") == "Nomen"


def test_spalte_loeschen(ds):
    fragen = []
    ds.on("dialog", lambda d: (fragen.append(d.message), d.accept()))
    ds.locator(".ds-inhalt [data-spweg='s1']").click()
    ds.wait_for_timeout(200)
    f = ds.evaluate("() => ABDesigner.zustand()")
    assert fragen and all(s["k"] != "s1" for s in f["spalten"])
    t = {x["id"]: x for x in f["teile"]}
    assert t["text"]["text"] == "Der Hund bellt Wort" and "sp" not in t["antwort"] and "richtig" not in t["auswahl"]
    assert all("s1" not in it for it in f["items"])


def test_spalte_neu_und_art(ds):
    ds.locator(".ds-inhalt [data-spneu]").click()
    f = ds.evaluate("() => ABDesigner.zustand()")
    assert len(f["spalten"]) == 5
    k = f["spalten"][-1]["k"]
    ds.locator(f".ds-inhalt select[data-spart='{k}']").select_option("zahl")
    assert ds.evaluate("() => ABDesigner.zustand().spalten.at(-1).art") == "zahl"


def test_vorschauzeile(ds):
    assert "Harke" in ds.locator(".ds-karte").inner_html()
    ds.locator(".ds-inhalt tr[data-r='1'] td").first.click()
    ds.wait_for_timeout(150)
    html = ds.locator(".ds-karte").inner_html()
    assert "Spaten" in html and "Harke" not in html.replace("harke.webp", "")


def test_inhalt_bearbeiten(ds):
    z = ds.locator(".ds-inhalt input[data-r='0'][data-sp='s1']")
    z.fill("Rechen")
    assert ds.evaluate("() => ABDesigner.zustand().items[0].s1") == "Rechen"
    assert "Rechen" in ds.locator(".ds-karte").inner_html()
    ds.locator(".ds-inhalt [data-neu]").click()
    assert len(ds.evaluate("() => ABDesigner.zustand().items")) == 3


def test_anw_vorschlaege(ds):
    ds.locator(".ds-flaeche").click(position={"x": 10, "y": 10})
    ds.wait_for_function("() => AB.bekannteSaetze().length > 100", timeout=15000)
    feld = ds.locator(".ds-eig-inhalt input[data-e='anw']")
    feld.fill("")
    feld.type("Verbinde")
    knopf = ds.locator(".ds-vorschlaege button").first
    knopf.wait_for(timeout=3000)
    satz = knopf.inner_text()
    knopf.click()
    anw = ds.evaluate("() => ABDesigner.zustand().anw")
    assert anw == satz and "Verbinde" in anw
    assert ds.evaluate("(s) => !!AB.uebersetze(s, 'en')", anw)


def test_grosses_bild(ds, tmp_path):
    datei = tmp_path / "gross.png"
    Image.new("RGB", (6000, 400), (200, 220, 240)).save(datei)
    ds.locator(".ds-inhalt button[data-bild][data-r='0']").click()
    ds.wait_for_selector(".bb-kn[data-a='hochladen']", timeout=5000)
    with ds.expect_file_chooser() as fc:
        ds.locator(".bb-kn[data-a='hochladen']").click()
    fc.value.set_files(str(datei))
    ds.wait_for_function("() => (ABDesigner.zustand().items[0].s2 || '').startsWith('data:')", timeout=10000)
    breite = ds.evaluate("""async () => { const i = new Image(); i.src = ABDesigner.zustand().items[0].s2; await i.decode(); return i.naturalWidth; }""")
    assert breite <= 1800
    svg = ds.locator(".ds-karte").inner_html()
    assert 'preserveAspectRatio="xMidYMid meet"' in svg


def test_zelle_tippen_benennt_spalte_nicht(ds):
    z = ds.locator(".ds-inhalt input[data-r='1'][data-sp='s1']")
    z.click()
    z.press("End")
    z.type("X")
    f = ds.evaluate("() => ABDesigner.zustand()")
    assert [s["l"] for s in f["spalten"]] == ["Wort", "Bild", "Stimmt", "Falsch"]
    assert next(t for t in f["teile"] if t["id"] == "text")["text"] == "Der Hund bellt [Wort]"
    assert f["items"][1]["s1"] == "SpatenX"


def test_spalte_schluessel_nie_wieder(ds):
    ds.on("dialog", lambda d: d.accept())
    ds.locator(".ds-inhalt [data-spweg='s4']").click()
    ds.locator(".ds-inhalt [data-spneu]").click()
    k = ds.evaluate("() => ABDesigner.zustand().spalten.at(-1).k")
    assert k not in ("s1", "s2", "s3", "s4")


def test_ueberlauf_markiert(ds):
    waehle(ds, "text")
    ta = ds.locator(".ds-eig-inhalt textarea[data-e='text']")
    ta.fill("Ein sehr langer Satz, der in dieses kleine Feld auch verkleinert ganz sicher nicht mehr hineinpasst und deshalb überläuft.")
    ds.wait_for_timeout(150)
    assert ds.locator(".ds-teil[data-tid='text'].ueberlauf").count() == 1
    ta.fill("Kurz")
    ds.wait_for_timeout(150)
    assert ds.locator(".ds-teil[data-tid='text'].ueberlauf").count() == 0
