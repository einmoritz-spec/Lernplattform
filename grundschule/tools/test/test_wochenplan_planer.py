"""Tests für Wochenplan, Laufzettel/Stationskarten und den Vollbild-Planer (plan/WOCHENPLAN_PLAN.md, plan/WOCHENPLAN_VOLLBILD_PLAN.md).
Server: cd <repo> && (setsid python3 -m http.server 8765 >/dev/null 2>&1 &)
Aufruf:  cd grundschule && python3 -m pytest tools/test/test_wochenplan_planer.py -q"""
import io
import json
import zipfile
import pytest
from playwright.sync_api import sync_playwright

URL = "http://localhost:8765/grundschule/#/arbeitsblatt"
ZEILEN = "Mathematik | Buch S. 34, Nr. 1–3 | Buch | P\nDeutsch | Lies den Text „Der Igel“. | Arbeitsblatt | P\nSachunterricht | Steckbrief zum Igel | Sachbuch | W"

BLATT = r"""
async ([typ, extra]) => {
  await ABSpeicher.bereit?.();
  const def = AB.B[typ];
  const b = { id: "t1", typ, br: "1", ...JSON.parse(JSON.stringify(def.neu())) };
  if (def.anw !== undefined && b.anw === undefined) b.anw = def.anw;
  Object.assign(b, extra);
  const s = { schrift: "grundschrift", groesse: 15, lin: "2", titel: "Plan", kopf: { name: true, datum: true }, nummern: true, klasse: "2" };
  const d = await ABSpeicher.neu({ name: "Test", s, bs: [b, ...(extra._mit || [])], frei: [] });
  location.hash = "#/arbeitsblatt/" + d.id; return d.id;
}"""


@pytest.fixture
def pg():
    with sync_playwright() as p:
        br = p.chromium.launch()
        seite = br.new_page(bypass_csp=True, viewport={"width": 1440, "height": 1000}, accept_downloads=True)
        seite.fehler = []
        seite.on("pageerror", lambda e: seite.fehler.append(str(e)))
        seite.goto(URL)
        seite.wait_for_function("window.AB && AB.B && AB.B.wochenplan && window.ABEditor && !!AB.planVollbild", timeout=30000)
        yield seite
        assert not seite.fehler, seite.fehler
        br.close()


def blatt(pg, typ="wochenplan", **extra):
    pg.evaluate(BLATT, [typ, extra])
    pg.wait_for_selector('.ab-bs[data-id="t1"]', timeout=15000)
    pg.wait_for_timeout(600)


def waehlen(pg):
    pg.locator('.ab-bs[data-id="t1"]').first.scroll_into_view_if_needed(); pg.wait_for_timeout(200)
    bb = pg.locator('.ab-bs[data-id="t1"]').first.bounding_box()
    pg.mouse.click(bb["x"] + bb["width"] - 30, bb["y"] + bb["height"] - 8)
    pg.wait_for_selector(".ab-zl", timeout=5000)


def planer(pg):
    waehlen(pg)
    pg.locator(".ab-zl-voll").click()
    pg.wait_for_selector(".pv .pv-tab, .pv .pv-karte", timeout=5000)
    pg.wait_for_timeout(400)


def zeilen(pg, id="t1"):
    return pg.evaluate(f"AB.pipeZeilen(ABSpeicher.aktuell().bs.find(b => b.id === '{id}').zeilen, 6).map(t => t.slice(0, 6))")


# ---------- Zeilentext ----------
def test_zeilentext_altes_format_und_leere_zeilen(pg):
    r = pg.evaluate("""() => {
      const alt = AB.pipeZeilen("Mathe | Buch | Heft | W", 6);
      const t = AB.pipeText([["", "", "", "P", "", ""], ["A|B", "x\\ny"]]);
      return [alt[0], t, AB.pipeZeilen(t, 6).length, AB.pipeZeilen(t, 6)[1][1]];
    }""")
    assert r[0][:4] == ["Mathe", "Buch", "Heft", "W"]
    assert r[2] == 2 and r[3] == "x\ny"
    assert "A/B" in r[1]


# ---------- Seitenleiste und Blatt ----------
def test_neuer_wochenplan_ohne_beispielzeilen(pg):
    blatt(pg)
    b = pg.evaluate("ABSpeicher.aktuell().bs[0]")
    assert b["zeilen"] == "" and b["leer"] >= 5 and b["woche"].startswith("KW")


def test_seitenleiste_enter_macht_neue_zeile(pg):
    blatt(pg, zeilen=ZEILEN)
    waehlen(pg)
    ta = pg.locator('#abEig .ab-zl-z[data-r="2"] textarea')
    ta.click(); pg.keyboard.press("End"); pg.keyboard.press("Enter"); pg.wait_for_timeout(300)
    pg.keyboard.type("Englisch"); pg.wait_for_timeout(300)
    z = zeilen(pg)
    assert len(z) == 4 and z[3][0] == "Englisch"


def test_auf_dem_blatt_zelle_schreiben_und_pflicht_umschalten(pg):
    blatt(pg, zeilen=ZEILEN, leer=2)
    waehlen(pg)
    # Zonen: Anweisung, Nummer, Feld, Woche, dann je Zeile Fach, Aufgabe, Material, Pflicht/Wahl
    zone = lambda i: pg.locator('.ab-bs[data-id="t1"] .ab-zone').nth(i)
    zone(4 + 3 * 4 + 1).click(); pg.wait_for_timeout(300)
    pg.keyboard.type("Lesetagebuch"); pg.keyboard.press("Shift+Tab"); pg.keyboard.type("Deutsch"); pg.keyboard.press("Escape"); pg.wait_for_timeout(400)
    zone(4 + 3).click(); pg.wait_for_timeout(400)
    z = zeilen(pg)
    assert z[3][:2] == ["Deutsch", "Lesetagebuch"]
    assert z[0][3] == "W"
    assert pg.evaluate("ABSpeicher.aktuell().bs[0].leer") == 1


# ---------- Planer ----------
def test_planer_doppelklick_und_eigene_spalte(pg):
    blatt(pg, zeilen=ZEILEN)
    bb = pg.locator('.ab-bs[data-id="t1"]').first.bounding_box()
    pg.mouse.dblclick(bb["x"] + bb["width"] - 30, bb["y"] + bb["height"] - 8); pg.wait_for_timeout(800)
    assert pg.locator(".pv").count() == 1
    pg.locator(".pv-kz-plus").click(); pg.locator('.pv-pop [data-w="+eigen"]').click(); pg.wait_for_timeout(300)
    pg.keyboard.type("Partner"); pg.keyboard.press("Enter"); pg.wait_for_timeout(500)
    sp = pg.evaluate("ABSpeicher.aktuell().bs[0].spalten")
    assert sp[0]["name"] == "Partner" and sp[0]["art"] == "text"
    assert pg.locator(".pv-kopfz", has_text="PARTNER").count() == 1 or pg.locator(".pv-kopfz", has_text="Partner").count() == 1


def test_neue_woche_nur_faecher_und_zurueck(pg):
    blatt(pg, zeilen=ZEILEN)
    planer(pg)
    pg.locator('[data-pv="wr"]').click(); pg.locator('.pv-pop [data-w="faecher"]').click(); pg.wait_for_timeout(500)
    z = zeilen(pg)
    assert [t[0] for t in z] == ["Mathematik", "Deutsch", "Sachunterricht"] and all(not t[1] for t in z)
    pg.locator('[data-pv="wl"]').click(); pg.wait_for_timeout(500)
    assert zeilen(pg)[0][1] == "Buch S. 34, Nr. 1–3"


def test_fruehere_aufgabe_wird_vorgeschlagen(pg):
    blatt(pg, zeilen=ZEILEN)
    planer(pg)
    pg.locator('[data-pv="wr"]').click(); pg.locator('.pv-pop [data-w="faecher"]').click(); pg.wait_for_timeout(500)
    pg.locator('.pv-z[data-r="0"] textarea.haupt').click(); pg.keyboard.type("Bu"); pg.wait_for_timeout(400)
    assert pg.locator(".ab-zl-vor.verlauf button").count() >= 1
    pg.keyboard.press("ArrowDown"); pg.keyboard.press("Enter"); pg.wait_for_timeout(500)
    assert zeilen(pg)[0][1:3] == ["Buch S. 34, Nr. 1–3", "Buch"]


def test_platz_hinweis_schlaegt_querformat_vor(pg):
    blatt(pg, zeilen=ZEILEN, abhaken="tage", sozial=True, zeit=True, tag=True,
          spalten=[{"id": "a", "name": "Partner", "art": "text", "o": "", "i": 7}, {"id": "b", "name": "Kontrolle", "art": "box", "o": "", "i": 8}])
    planer(pg)
    pg.wait_for_selector('[data-platz="quer"]', timeout=8000)
    pg.locator('[data-platz="quer"]').click(); pg.wait_for_timeout(2500)
    assert pg.evaluate("ABSpeicher.aktuell().s.format") == "quer"
    assert pg.locator(".pv-platz:not([hidden])").count() == 0


def test_zettel_bleibt_an_der_aufgabe_beim_sortieren(pg):
    blatt(pg, zeilen="Sachunterricht | Igel | | P\nMathematik | Rechnen | | P")
    planer(pg)
    rid = pg.evaluate(f"AB.pipeZeilen(ABSpeicher.aktuell().bs[0].zeilen, 6)[1][{30}]")
    zelle = pg.locator(f"#pvc-{rid}-0")
    bb = zelle.bounding_box()
    pg.evaluate("document.activeElement.blur()")
    pg.mouse.move(bb["x"] + bb["width"] - 8, bb["y"] + 6); pg.keyboard.press("n"); pg.wait_for_timeout(400)
    pg.keyboard.type("Hefte!"); pg.mouse.click(700, 900); pg.wait_for_timeout(500)
    pg.locator(".pv-fuss [data-pv='sortFach']").click(); pg.wait_for_timeout(800)   # Mathematik rückt nach oben
    assert zeilen(pg)[0][0] == "Mathematik"
    neu = pg.locator(f"#pvc-{rid}-0").bounding_box()
    zt = pg.locator(".zt:not([hidden])").first.bounding_box()
    assert abs(zt["y"] - (neu["y"] + 6)) < 30, (zt, neu)


def test_export_pdf_und_word_mit_eigener_spalte(pg):
    blatt(pg, zeilen=ZEILEN, spalten=[{"id": "a", "name": "Partner", "art": "text", "o": "", "i": 7}], tag=True)
    planer(pg)
    for art, endung in [("pdf", ".pdf"), ("word", ".docx")]:
        pg.locator('[data-pv="drucken"]').click(); pg.wait_for_timeout(200)
        with pg.expect_download(timeout=30000) as dl:
            pg.locator(f'.pv-pop [data-w="{art}"]').click()
        daten = open(dl.value.path(), "rb").read()
        assert dl.value.suggested_filename.endswith(endung) and len(daten) > 3000
        if art == "word":
            xml = zipfile.ZipFile(io.BytesIO(daten)).read("word/document.xml").decode("utf8")
            assert "Partner" in xml and "Steckbrief" in xml and "Tag" in xml


ANDERE = r"""
async ([jetzt, naechste, alt]) => {
  const mk = async (name, kl, mo, zeilen, plaene) => {
    const b = { id: "w" + Math.random().toString(36).slice(2, 6), typ: "wochenplan", br: "1", ...JSON.parse(JSON.stringify(AB.B.wochenplan.neu())), mo, zeilen, plaene: plaene || {} };
    b.woche = AB.planWoche.text(AB.planWoche.montag(b));
    return ABSpeicher.neu({ name, s: { schrift: "grundschrift", groesse: 15, lin: "2", titel: name, klasse: kl, kopf: { name: true } }, bs: [b], frei: [] });
  };
  await mk("Förderplan", "2", jetzt, "Mathematik | Zahlen bis 20 legen | Plättchen | P", { [naechste]: { zeilen: "Deutsch | Silben klatschen | | P", leer: 3 } });
  await mk("Klasse 4", "4", naechste, "Mathematik | Schriftlich addieren | Heft | P");
  await mk("Alter Plan", "3", alt, "Deutsch | Alt | | P");
}"""
WOCHEN = """() => { const h = new Date(); h.setHours(12); const t = h.getDay(); h.setDate(h.getDate() + (t === 6 ? 2 : t === 0 ? 1 : 1 - t));
  const k = n => { const d = new Date(h); d.setDate(d.getDate() + 7 * n); return AB.planWoche.iso(d); }; return [k(0), k(1), k(-2)]; }"""


def test_wochenplaene_drucken_aus_allen_blaettern(pg):
    from pypdf import PdfReader
    jetzt, naechste, alt = pg.evaluate(WOCHEN)
    pg.evaluate(ANDERE, [jetzt, naechste, alt])
    blatt(pg, zeilen=ZEILEN, mo=jetzt, plaene={naechste: {"zeilen": "Mathematik | Nächste Woche | Buch | P", "leer": 5}, alt: {"zeilen": "Deutsch | Vergangen | | P", "leer": 5}})
    planer(pg)
    pg.locator('[data-pv="drucken"]').click(); pg.locator('.pv-pop [data-w="wochen"]').click(); pg.wait_for_timeout(300)
    pop = pg.locator(".pv-pop")
    assert pop.locator("[data-wk]").count() == 2                          # laufende und nächste Woche, keine vergangene
    assert "Alter Plan" not in pop.inner_text()
    assert pop.locator("input[data-q]:checked").count() == 2              # dieses Blatt und Förderplan; Klasse 4 erst nächste Woche
    pop.locator(f'[data-wk="{naechste}"]').click(); pg.wait_for_timeout(200)
    assert pop.locator("input[data-q]:checked").count() == 3
    with pg.expect_download(timeout=60000) as dl:
        pop.locator('[data-w="pdf"]').click()
    seiten = [" ".join(p.extract_text().split()) for p in PdfReader(dl.value.path()).pages]
    assert len(seiten) == 5
    erste, zweite = " ".join(seiten[:2]), " ".join(seiten[2:])          # erst alle Pläne dieser Woche, dann die der nächsten
    assert "Steckbrief" in erste and "Zahlen bis 20" in erste
    assert all(x in zweite for x in ["Nächste Woche", "Silben klatschen", "Schriftlich addieren"])


def test_fuer_wen_und_kopie_fuer_andere_gruppe(pg):
    blatt(pg, zeilen=ZEILEN)
    pg.evaluate("ABSpeicher.aktuell().name = 'Wochenplan'")
    planer(pg)
    pg.locator("#pvFuer").click(); pg.locator('.pv-fuerpop input[data-fu="kl"]').type("3a"); pg.keyboard.press("Escape")
    assert pg.evaluate("ABSpeicher.aktuell().s.fuerKl") == "3a"
    pg.locator("#pvFuer").click(); pg.locator('[data-fu-w="neu"]').click(); pg.wait_for_timeout(200)
    pg.locator('[data-fu="zus"]').type("leicht"); pg.locator('[data-fu="auf"]').uncheck()
    pg.locator('[data-fu-w="kopie"]').click(); pg.wait_for_timeout(2500)
    d = pg.evaluate("(() => { const d = ABSpeicher.aktuell(); return { name: d.name, g: AB.planGruppeDoc(d).text, z: AB.pipeZeilen(d.bs[0].zeilen, 6).map(t => t.slice(0, 4)) }; })()")
    assert d["name"] == "Wochenplan – 3a (differenziert · leicht)" and d["g"] == "3a (differenziert · leicht)"
    assert [t[0] for t in d["z"]] == ["Mathematik", "Deutsch", "Sachunterricht"] and not any(t[1] for t in d["z"])
    assert pg.locator(".pv").count() == 1                                  # die Kopie ist gleich im Planer offen
    assert pg.evaluate("ABSpeicher.liste().find(x => x.name === 'Wochenplan').s.fuerKl") == "3a"


def test_dateinamen(pg):
    jetzt, naechste, alt = pg.evaluate(WOCHEN)
    pg.evaluate(ANDERE, [jetzt, naechste, alt])
    pg.evaluate("() => { const d = ABSpeicher.liste().find(x => x.name === 'Förderplan'); Object.assign(d.bs[0], { fuerKl: '3a', fuerArt: 'diff', fuerZus: 'leicht' }); }")
    blatt(pg, zeilen=ZEILEN, mo=jetzt, fuerKl="Klasse 3A", plaene={naechste: {"zeilen": "Mathematik | X | | P"}})
    kw = pg.evaluate(f"AB.kwDatei(AB.planWoche.montag({{ mo: '{jetzt}' }}))")
    kw2 = pg.evaluate(f"AB.kwDatei(AB.planWoche.montag({{ mo: '{naechste}' }}))")
    planer(pg)
    pg.locator('[data-pv="drucken"]').click()
    with pg.expect_download(timeout=30000) as dl:
        pg.locator('.pv-pop [data-w="pdf"]').click()
    assert dl.value.suggested_filename == f"Kl3a Wochenplan {kw}.pdf"
    # Druckdialog: der Seitentitel ist der Dateiname, danach wieder der alte
    pg.evaluate("window.__titel = []; window.print = () => window.__titel.push(document.title); 0")
    titel0 = pg.title()
    pg.locator('[data-pv="drucken"]').click(); pg.locator('.pv-pop [data-w="drucken"]').click(); pg.wait_for_timeout(300)
    assert pg.evaluate("window.__titel") == [f"Kl3a Wochenplan {kw}"]
    pg.evaluate("dispatchEvent(new Event('afterprint'))"); assert pg.title() == titel0
    # Sammel-PDF über zwei Wochen und zwei Fassungen derselben Klasse
    pg.locator('[data-pv="drucken"]').click(); pg.locator('.pv-pop [data-w="wochen"]').click(); pg.wait_for_timeout(300)
    pop = pg.locator(".pv-pop")
    pop.locator(f'[data-wk="{naechste}"]').click()
    k4 = pg.evaluate("ABSpeicher.liste().find(x => x.name === 'Klasse 4').id")
    pop.locator(f'input[data-q="{k4}"]').uncheck(); pg.wait_for_timeout(200)
    with pg.expect_download(timeout=60000) as dl:
        pop.locator('[data-w="pdf"]').click()
    assert dl.value.suggested_filename == f"Kl3a Wochenpläne {kw} bis {kw2[5:]} (2 Fassungen).pdf"


def test_fuer_wen_am_arbeitsblatt_und_alte_wochenplaene(pg):
    mathe = pg.evaluate("Object.keys(AB.B).find(k => AB.B[k].kat === 'mathe' && AB.B[k].neu)")
    blatt(pg, typ=mathe)
    pg.evaluate("ABSpeicher.aktuell().s.titel = 'Stellenwerttafel'; ABSpeicher.aktuell().s.klasse = '3'")
    pg.locator('[data-band="klasse"]').first.click(); pg.wait_for_timeout(300)
    pg.locator('.ab-klassepop input[data-k="fuerKl"]').type("3 A")
    pg.locator('.ab-klassepop .ab-seg[data-k="fuerArt"] button[data-v="diff"]').click(); pg.wait_for_timeout(300)
    pg.locator('.ab-klassepop input[data-k="fuerZus"]').type("leicht"); pg.keyboard.press("Escape")
    assert pg.evaluate("AB.dateiname(ABSpeicher.aktuell(), 'loes')") == "Kl3a Mathe – Stellenwerttafel (differenziert, leicht) – Lösungen"
    # ältere Wochenpläne hatten „Für wen“ am Baustein: beim Öffnen wandert es aufs Blatt
    blatt(pg, zeilen=ZEILEN, fuerKl="4b", fuerArt="kind", fuerZus="Ben")
    assert pg.evaluate("[ABSpeicher.aktuell().s.fuerKl, ABSpeicher.aktuell().s.fuerZus, ABSpeicher.aktuell().bs[0].fuerKl ?? null]") == ["4b", "Ben", None]


def test_laufzettel_stationskarten_schreiben_zurueck(pg):
    blatt(pg, typ="laufzettel")
    waehlen(pg)
    pg.locator('[data-a="stationenDazu"]').click(); pg.wait_for_timeout(600)
    assert pg.evaluate("ABSpeicher.aktuell().bs.filter(b => b.typ === 'stationskarte' && b.quelle === 'laufzettel').length") == 1
    waehlen(pg)
    pg.locator(".ab-zl-voll").click(); pg.wait_for_timeout(500)
    pg.locator('[data-pv-ansicht] [data-v="karten"]').click(); pg.wait_for_timeout(400)
    pg.locator(".pv-k-titel").fill("Messen mit dem Maßband"); pg.wait_for_timeout(300)
    assert zeilen(pg)[0][0] == "Messen mit dem Maßband"
