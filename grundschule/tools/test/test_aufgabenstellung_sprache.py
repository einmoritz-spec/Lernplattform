"""Aufgabenstellung folgt dem Aufgabentyp – und Wissens-/Merkkästen in der Blattsprache.
Server: cd <repo> && (setsid python3 -m http.server 8765 >/dev/null 2>&1 &)
Aufruf:  cd grundschule && python3 -m pytest tools/test/test_aufgabenstellung_sprache.py -q"""
import pytest
from playwright.sync_api import sync_playwright

URL = "http://localhost:8765/grundschule/#/arbeitsblatt"
BLATT = r"""
async ([bs, s]) => {
  await ABSpeicher.bereit?.();
  const out = bs.map((x, i) => { const def = AB.B[x.typ]; const b = { id: "t" + (i + 1), typ: x.typ, br: "1", ...JSON.parse(JSON.stringify(def.neu())) };
    if (def.anw !== undefined && b.anw === undefined) b.anw = def.anw; def.gen?.(b); Object.assign(b, JSON.parse(JSON.stringify(x.d || {}))); def.gen?.(b); return b; });
  const d = await ABSpeicher.neu({ name: "Test", s: { schrift: "grundschrift", groesse: 15, lin: "2", titel: "Test", kopf: {}, nummern: true, ...s }, bs: out, frei: [] });
  location.hash = "#/arbeitsblatt/" + d.id; return d.id;
}"""
# Text eines Bausteins in der Blattsprache (SVG-Text aller <text>-Elemente)
TEXT = r"""
async ([typ, d, s]) => {
  await AB.sprachDatenLaden();
  const def = AB.B[typ], b = { id: "x", typ, br: "1", ...JSON.parse(JSON.stringify(def.neu ? def.neu() : {})), ...d };
  def.gen?.(b); Object.assign(b, d);
  const doc = { s: { schrift: "GS", groesse: 15, lin: "2", ...s }, bs: [b] }, c0 = AB.ctxBasis(doc, false), { W } = AB.masse(doc.s);
  AB.cacheLeeren(); const r = AB.rendere(b, AB.ctxBaustein(c0, b, W - 28), 1);
  const box = document.createElement("div"); box.innerHTML = `<svg>${r.svg}</svg>`;
  return [...box.querySelectorAll("text")].map(t => t.textContent).join(" ").replace(/[؜\s]+/g, " ");
}"""
NUR_EN = {"sprache": "en", "spracheNur": True, "spracheArt": "nur"}


@pytest.fixture(scope="module")
def pg():
    with sync_playwright() as p:
        br = p.chromium.launch()
        seite = br.new_page(bypass_csp=True, viewport={"width": 1440, "height": 1000})
        seite.fehler = []
        seite.on("pageerror", lambda e: seite.fehler.append(str(e)))
        seite.goto(URL)
        seite.wait_for_function("!!(window.AB && AB.B && window.ABEditor && AB.bwgsBausteine && AB.anwAbgleich)", timeout=30000)
        yield seite
        assert not seite.fehler, seite.fehler
        br.close()


def oeffnen(pg, bs, s=None):
    pg.evaluate(BLATT, [bs, s or {}])
    pg.wait_for_selector('.ab-bs[data-id="t1"]', timeout=15000)
    pg.wait_for_timeout(600)


def waehlen(pg):
    bb = pg.locator('.ab-bs[data-id="t1"]').first.bounding_box()
    pg.mouse.click(bb["x"] + bb["width"] - 30, bb["y"] + bb["height"] - 8)
    pg.wait_for_timeout(400)


def wahl(pg, k, name):
    pg.locator(f'#abEig [data-k="{k}"]').first.click(); pg.wait_for_timeout(250)
    pg.get_by_text(name, exact=True).last.click(); pg.wait_for_timeout(400)


def anw(pg):
    return pg.evaluate("ABSpeicher.aktuell().bs[0].anw")


# ---------- Aufgabenstellung folgt dem Aufgabentyp ----------
def test_geheimschrift_aus_dem_duden_wechselt_und_kommt_zurueck(pg):
    duden = pg.evaluate("AB.bwgsBausteine(77)[0]")
    oeffnen(pg, [duden]); waehlen(pg)
    buch = anw(pg)
    assert "(Vokale) und Umlaute" in buch
    wahl(pg, "art", "Rückwärts")
    assert anw(pg) == "Hier ist alles rückwärts geschrieben. Schreibe den Satz richtig auf."
    wahl(pg, "art", "Zahlen-Abc")
    assert anw(pg).startswith("Hier sind alle Buchstaben durch Zahlen")
    wahl(pg, "art", "Selbstlaute vertauscht")
    assert anw(pg) == buch            # Wortlaut aus dem Buch kommt zurück


def test_eigene_aufgabenstellung_bleibt_beim_umschalten(pg):
    oeffnen(pg, [{"typ": "geheimschrift"}]); waehlen(pg)
    pg.locator('.ab-bs[data-id="t1"] .ab-zone').first.click(); pg.wait_for_timeout(300)
    pg.keyboard.press("Control+A"); pg.keyboard.type("Lies und schreibe den Satz auf."); pg.keyboard.press("Escape"); pg.wait_for_timeout(400)
    waehlen(pg); wahl(pg, "art", "Spiegelschrift")
    b = pg.evaluate("ABSpeicher.aktuell().bs[0]")
    assert b["art"] == "spiegel" and b["anw"] == "Lies und schreibe den Satz auf."


@pytest.mark.parametrize("typ,k,v,erwartet", [
    ("geheimschrift", "art", "spiegel", "Diese Schrift ist gespiegelt. Schreibe den Satz richtig auf."),
    ("stromkreis", "modus", "zeichen", "Wie heißen die Schaltzeichen? Schreibe die Namen auf."),
    ("stromkreis", "modus", "zeichnen", "Zeichne mit den Schaltzeichen einen Stromkreis, in dem die Lampe leuchtet."),
    ("meinung", "modus", "procontra", "Was spricht dafür, was spricht dagegen? Schreibe Gründe auf."),
    ("kreislauf", "modus", "nummern", "In welcher Reihenfolge passiert es? Nummeriere."),
    ("gruppen", "modus", "tabelle", "Zu welcher Gruppe gehört es? Kreuze an."),
    ("karte", "modus", "einzeichnen", "Zeichne in den Plan ein."),
    ("markieren", "art", "kreis", "Kreise die gesuchten Wörter ein."),
    ("einmaleins", "modus", "nachbar", "Nutze die Kernaufgabe. Rechne die Nachbaraufgaben."),
    ("zerlegen", "modus", "tabelle", "Ergänze die Zerlegungstabelle."),
    ("messen", "modus", "zeichnen", "Zeichne die Strecken mit dem Lineal."),
    ("rechenwege", "modus", "vergleichen", "Vergleiche die Rechenwege."),
    ("familie", "modus", "ergaenzen", "Ergänze die Aufgabenfamilie."),
])
def test_aufgabenstellung_je_aufgabentyp(pg, typ, k, v, erwartet):
    r = pg.evaluate("""([typ, k, v]) => { const def = AB.B[typ], b = { typ, ...def.neu() }; def.gen(b);
      const vor = JSON.parse(JSON.stringify(b)); b[k] = v; AB.anwAbgleich(b, vor); const hin = b.anw;
      const vor2 = JSON.parse(JSON.stringify(b)); b[k] = vor[k]; AB.anwAbgleich(b, vor2); return [hin, b.anw === vor.anw]; }""", [typ, k, v])
    assert r[0] == erwartet and r[1]


def test_eigene_aufgabenstellung_uebersteht_neu_wuerfeln(pg):
    # „Lagebeziehungen“ setzt die Aufgabenstellung beim Erzeugen fest – eine eigene bleibt trotzdem
    r = pg.evaluate("""() => { const d = { typ: 'lage', ...AB.B.lage.neu() }; AB.B.lage.gen(d);
      d.anw = 'Mein Auftrag.'; AB.anwEigenMerken(d, 'anw', d.anw); AB.B.lage.gen(d); return d.anw; }""")
    assert r == "Mein Auftrag."


def test_jede_einstellung_liefert_stabil_dieselbe_aufgabenstellung(pg):
    # Probe für alle Bausteine: dieselbe Einstellung ergibt immer dieselbe Aufgabenstellung (sonst würde sie beim Umschalten springen)
    instabil = pg.evaluate("""() => { const out = [];
      for (const [typ, def] of Object.entries(AB.B)) { if (!def.gen || def.versteckt) continue;
        let b0; try { b0 = { typ, ...def.neu() }; def.gen(b0); } catch { continue; }
        for (const f of (def.f || []).filter(f => f.k && f.t === 'wahl')) { let o; try { o = typeof f.o === 'function' ? f.o(b0) : f.o; } catch { continue; }
          for (const [v] of (o || []).slice(0, 12)) { const a = [0, 1].map(() => { const b = JSON.parse(JSON.stringify(b0)), vor = JSON.parse(JSON.stringify(b)); b[f.k] = v; AB.anwAbgleich(b, vor); return b.anw + '|' + b.frageText; });
            if (a[0] !== a[1]) out.push(typ + '.' + f.k + '=' + v); } } }
      return out; }""")
    assert instabil == []


# ---------- Wissens- und Merkkästen in der Blattsprache ----------
def test_merkkasten_uebersetzt_nur_ganze_zeilen(pg):
    t = pg.evaluate(TEXT, ["kasten", {"titel": "Merke", "text": "Nomen schreibt man **groß**.\nEin Rabe hatte ein großes Stück Käse gestohlen."}, NUR_EN])
    assert "Remember" in t and "Nouns are written with a capital letter." in t
    assert "Rabe" in t                      # Geschichten und Beispiele bleiben deutsch


def test_merkkasten_mit_aufzaehlung(pg):
    t = pg.evaluate(TEXT, ["kasten", {"titel": "Kontrollkarte", "text": "**1.** Ich lese den ganzen Text von vorne nach hinten.\n⁽²⁾ Schreibe genauer. Was sind das für „Sachen“?"}, NUR_EN])
    assert "1. I read the whole text from beginning to end." in t and "(2)" not in t and "Write more precisely." in t


def test_wissen_karte_und_fit_uebersetzt(pg):
    t = pg.evaluate(TEXT, ["wissen", {"karte": "w04"}, NUR_EN])
    assert "Good to know: Number puzzles" in t and "An arrow diagram helps you" in t
    assert "Wenn man zu einer Zahl 145 addiert" in t   # Beispielaufgabe bleibt deutsch
    f = pg.evaluate(TEXT, ["fit", {"test": "f1"}, NUR_EN])
    assert "Read the text and do the tasks." in f and "Tick the correct way of calculating." in f and "Are you ready?" in f


def test_feste_beschriftungen_uebersetzt(pg):
    t = pg.evaluate(TEXT, ["kwl", {"thema": "Igel"}, NUR_EN])
    assert "I already know this" in t and "I have learned this" in t
    t = pg.evaluate(TEXT, ["meinung", {"modus": "procontra"}, {"sprache": "uk", "spracheArt": "zusatz"}])
    assert "Dafür spricht (Pro)" in t and "За (pro)" in t and "Моя думка:" in t


def test_wissen_und_kwl_sind_getrennte_bausteine(pg):
    r = pg.evaluate("[AB.B.wissen.name, AB.B.kwl.name]")
    assert r == ["Wissen-Karte (Textaufgaben)", "Weiß ich – will ich wissen"]
