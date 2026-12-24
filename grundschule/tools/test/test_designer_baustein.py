"""Task 3: eingefügter eigener Baustein – Einstellungen, Inhaltsliste, Direktbearbeitung, PDF und Word."""
import io
import json
import zipfile
import pytest
from playwright.sync_api import sync_playwright
from designer_hilfe import URL, FORMAT, kopie

NEU = """async (fmt) => {
  const def = AB.B.eigen, b = { id: "e1", typ: "eigen", ...JSON.parse(JSON.stringify(def.neu())), anw: fmt.anw, fmt: AB.formatNormal(fmt) };
  b.liste = JSON.parse(JSON.stringify(b.fmt.items)); b.n = b.liste.length; def.gen(b);
  const s = { schrift: "grundschrift", groesse: 15, lin: "2", titel: "Test", kopf: { name: true, datum: true }, nummern: true, klasse: "2" };
  const d = await ABSpeicher.neu({ name: "Test eigen", s, bs: [b], frei: [] }); location.hash = "#/arbeitsblatt/" + d.id; return d.id;
}"""


@pytest.fixture
def ed():
    with sync_playwright() as p:
        br = p.chromium.launch()
        pg = br.new_page(bypass_csp=True, viewport={"width": 1440, "height": 1000}, accept_downloads=True)
        pg.fehler = []
        pg.on("pageerror", lambda e: pg.fehler.append(str(e)))
        pg.goto(URL)
        pg.wait_for_function("window.AB && AB.B && AB.B.eigen && window.ABEditor", timeout=30000)

        def oeffne(fmt=FORMAT):
            pg.evaluate(NEU, fmt)
            pg.wait_for_timeout(1500)
            pg.locator("#abMitte").click(position={"x": 5, "y": 5})
            pg.keyboard.press("Tab")
            pg.wait_for_timeout(700)
        pg.oeffne = oeffne
        yield pg
        br.close()


def baustein(pg):
    return pg.evaluate("() => { const d = ABSpeicher.aktuell(); return JSON.parse(JSON.stringify(d.bs[0])); }")


def test_felder_vorhanden(ed):
    lin = kopie(teile=FORMAT["teile"] + [{"id": "a", "art": "antwort", "x": 2, "y": 30, "w": 50, "h": 9, "sp": "s1", "stil": "lineatur"}])
    ed.oeffne(lin)
    text = ed.locator("#abEig").inner_text()
    for l in ("Inhalte", "Anzahl", "Mischen", "Karten pro Reihe", "Lineatur", "Farben"):
        assert l in text, l
    assert not ed.fehler


def test_anzahl_und_ohne(ed):
    f = kopie(items=[{"s1": w, "s2": ""} for w in ["Ast", "Baum", "Blatt", "Blüte", "Wurzel"]])
    ed.oeffne(f)
    ed.locator("[data-fmtliste] [data-ohne='1']").click()
    n = ed.locator("#abEig input[data-k='n']")
    n.fill("3"); n.dispatch_event("change")
    ed.wait_for_timeout(500)
    b = baustein(ed)
    assert len(b["items"]) == 3 and all(i["s1"] != "Baum" for i in b["items"]) and b["ohne"] == [1]


def test_einfuegen_aus_tabelle(ed):
    f = kopie(spalten=[{"k": "s1", "l": "Deutsch", "art": "text"}, {"k": "s2", "l": "Englisch", "art": "text"}], items=[],
              teile=[{"id": "t", "art": "text", "x": 2, "y": 2, "w": 50, "h": 9, "text": "[Deutsch] – [Englisch]"}])
    ed.oeffne(f)
    ed.evaluate("""() => { const el = document.querySelector("[data-fmtliste]"), dt = new DataTransfer(); dt.setData("text/plain", "Hund\\tdog\\nKatze\\tcat");
      el.dispatchEvent(new ClipboardEvent("paste", { clipboardData: dt, bubbles: true, cancelable: true })); }""")
    ed.wait_for_timeout(500)
    b = baustein(ed)
    assert b["liste"][-2:] == [{"s1": "Hund", "s2": "dog"}, {"s1": "Katze", "s2": "cat"}]
    assert len(b["items"]) == 2


def test_zelle_bearbeiten(ed):
    ed.oeffne()
    zelle = ed.locator("[data-fmtliste] input[data-r='1'][data-sp='s1']")
    zelle.fill("Rechen")
    ed.wait_for_timeout(500)
    assert baustein(ed)["liste"][1]["s1"] == "Rechen"
    assert "Rechen" in ed.locator(".ab-seite").first.inner_html()


def test_direkt_bearbeiten(ed):
    ed.oeffne()
    html = ed.locator(".ab-seite").first.inner_html()
    assert 'data-ti="' in html and 'data-b="e1"' in html


def test_viele_eintraege(ed):
    f = kopie(items=[{"s1": f"Wort {i}", "s2": ""} for i in range(250)])
    ed.oeffne(f)
    ms = ed.evaluate("""() => { const d = ABSpeicher.aktuell(), b = d.bs[0], c = { ...AB.ctxBasis(d), w: 182 }, t = performance.now();
      AB.B.eigen.render({ ...b, items: b.liste }, c); return performance.now() - t; }""")
    assert ms < 500


EXPORT = """async (wie) => {
  if (!AB.exportPdf) await new Promise((ok, f) => { const el = document.createElement("script"); el.src = "js/blatt/export.js"; el.onload = ok; el.onerror = f; document.head.appendChild(el); });
  const doc = ABSpeicher.aktuell(); let blob;
  if (wie === "pdf") { const L = AB.layout(doc, { loes: false }); blob = await AB.exportPdf(doc, { svgs: L.seiten.map(p => AB.seiteSvg(L, p, doc, { id: "a" })), dims: L.seiten.map(p => [p.W, p.H]), W: L.W, H: L.H }); }
  else blob = await AB.exportWord(doc, "blatt");
  const u = new Uint8Array(await blob.arrayBuffer()); let s = ""; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(s);
}"""


def _export(ed, wie):
    import base64
    return base64.b64decode(ed.evaluate(EXPORT, wie))


def test_pdf_und_word(ed):
    ed.oeffne()
    pdf = _export(ed, "pdf")
    assert pdf[:4] == b"%PDF"
    docx = _export(ed, "word")
    xml = zipfile.ZipFile(io.BytesIO(docx)).read("word/document.xml").decode("utf8")
    assert "Harke" in xml and "abText" in xml
    assert not ed.fehler


def test_rueckgaengig_liste(ed):
    ed.oeffne()
    zelle = ed.locator("[data-fmtliste] input[data-r='0'][data-sp='s1']")
    zelle.click(); zelle.press("End"); zelle.type("Q")
    ed.wait_for_timeout(400)
    assert baustein(ed)["liste"][0]["s1"] == "SpatenQ"
    ed.locator("#abMitte").click(position={"x": 5, "y": 5})
    ed.keyboard.press("Control+z")
    ed.wait_for_timeout(400)
    assert baustein(ed)["liste"][0]["s1"] == "Spaten"
    ed.keyboard.press("Tab")
    ed.wait_for_timeout(500)
    ed.locator("[data-fmtliste] [data-weg='0']").click(force=True)
    ed.wait_for_timeout(400)
    assert len(baustein(ed)["liste"]) == 2
    ed.locator("#abMitte").click(position={"x": 5, "y": 5})
    ed.keyboard.press("Control+z")
    ed.wait_for_timeout(400)
    assert len(baustein(ed)["liste"]) == 3


def test_bildzelle_mit_hochladen(ed):
    ed.oeffne()
    ed.locator("[data-fmtliste] button[data-bild][data-r='0']").click()
    ed.wait_for_selector(".bb-kn[data-a='hochladen']", timeout=5000)


def test_verbinden_neu_mischen(ed):
    from test_designer_verbinden import VERB
    f = json.loads(json.dumps(VERB))
    f["items"] = [{"s1": w, "s2": ""} for w in ["Ast", "Baum", "Blatt", "Blüte", "Wurzel"]]
    ed.oeffne(f)
    p0 = baustein(ed)["perm"]
    for _ in range(8):
        ed.locator("#abEig [data-a='wuerfel']").click()
        ed.wait_for_timeout(250)
        if baustein(ed)["perm"] != p0:
            break
    p1 = baustein(ed)["perm"]
    assert p1 != p0 and sorted(p1) == [0, 1, 2, 3, 4] and all(p != i for i, p in enumerate(p1))
