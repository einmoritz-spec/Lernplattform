"""Portal-Suche prüfen: Bausteine, eigene Blätter, Planungen, Zettel, Filter, Tastatur, Öffnen (PC und Handy).
   python3 tools/test/suche_pruefen.py [--bilder ordner]   (braucht playwright; Chrome-Pfad notfalls über CHROME)"""
import functools, http.server, json, os, sys, threading
from pathlib import Path
from playwright.sync_api import sync_playwright
WURZEL = Path(__file__).resolve().parents[3]; BILD = sys.argv[sys.argv.index("--bilder") + 1] if "--bilder" in sys.argv else ""
class Still(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Still, directory=str(WURZEL)))
threading.Thread(target=srv.serve_forever, daemon=True).start()
U = f"http://localhost:{srv.server_port}/grundschule/index.html"
schlecht = 0
def pruefe(n, ok, info=""):
    global schlecht; schlecht += not ok; print("ok    " if ok else "FEHLER", n, "" if ok else info)
DATEN = {"gsp.planungen": [{"id": "p1", "titel": "Stockwerke des Waldes", "thema": "sachunterricht/wald", "kl": "k1", "klasse": "3", "datum": "2026-11-12", "geaendert": 5, "ziele": ["Die Kinder ordnen Tiere zu."], "phasen": [{"id": "x", "phase": "Erarbeitung", "lehrer": "Fernglas basteln"}], "lv": {"lg": "", "blick": {"g": "Geheimname Kunigunde"}}}],
  "gsp.einheiten": [{"id": "e1", "titel": "Lebensraum Wald erkunden", "thema": "sachunterricht/wald", "stunden": ["p1"], "geaendert": 6}],
  "gsp.planung.klassen": {"aktiv": "k1", "liste": [{"id": "k1", "name": "3a", "stufe": "3", "plan": {}}]},
  "gsp.zettel": [{"id": "z1", "t": "Waldausflug: Förster anrufen", "r": "#/thema/sachunterricht/wald", "h_": "#/thema/sachunterricht/wald", "wo": {"g": "Sachunterricht", "d": "Lebensraum Wald"}, "w": 180, "h": 120, "c": 2, "a": {}, "at": 9}]}
BLATT = """async () => { await ABSpeicher.init(); const d = ABSpeicher.leer('Tiere im Wald'); d.s.klasse = 3; d.bs = [{ id: 'b1', typ: 'text', text: 'Das Eichhörnchen versteckt Nüsse.' }]; await ABSpeicher.neu(d); window.__b = d.id;
  await ABSpeicher.eigenesSpeichern({ art: 'format', name: 'Waldformat', fach: 'sache', bereich: 'Eigene Formate', karte: { w: 60, h: 40 }, spalten: [], teile: [], eintraege: [] }); await ABSpeicher.eigenesSpeichern({ art: 'blatt', name: 'Waldvorlage', daten: {} });
  await ABSpeicher.eigenesSpeichern({ art: 'baustein', name: 'Mein Waldrätsel', typ: 'text', daten: { typ: 'text', text: 'x' } }); }"""
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get("CHROME") or None, args=["--no-sandbox"]); fehler = []
    for name, vp in (("pc", (1440, 900)), ("handy", (390, 844))):
        h = name == "handy"; c = b.new_context(viewport={"width": vp[0], "height": vp[1]}, is_mobile=h, has_touch=h, service_workers="block", device_scale_factor=2 if h else 1)
        s = c.new_page(); s.on("pageerror", lambda e: fehler.append(str(e)))
        s.goto(U); s.wait_for_function("window.ABSpeicher && window.Zettel")
        s.evaluate("d => { for (const k in d) localStorage.setItem(k, JSON.stringify(d[k])) }", DATEN); s.evaluate(BLATT); idb = s.evaluate("window.__b")
        s.goto("about:blank"); s.goto(U + "#/"); s.wait_for_timeout(1500)
        def suche(q):
            if s.locator("#suche").is_hidden(): s.click("#kSuche")
            s.fill("#suchEingabe", q); s.wait_for_timeout(700)
        gruppen = lambda: s.evaluate("[...document.querySelectorAll('#suchChips button')].map(x => x.dataset.b)")
        text = lambda: s.inner_text("#suchTreffer")
        suche("wald"); g = gruppen()
        if BILD: s.wait_for_timeout(600); s.screenshot(path=f"{BILD}/suche_{name}.png")
        pruefe(f"{name}: alle Gruppen", all(x in g for x in ["themen", "bausteine", "blaetter", "planung", "zettel"]), str(g))
        pruefe(f"{name}: Titel aus allen eigenen Bereichen", all(x in text() for x in ["Tiere im Wald", "Stockwerke des Waldes", "Lebensraum Wald erkunden", "Waldausflug"]), text()[:600])
        pruefe(f"{name}: kein Querlauf", s.evaluate("document.querySelector('#suchTreffer').scrollWidth <= document.querySelector('#suchTreffer').clientWidth"))
        suche("waldrätsel"); pruefe(f"{name}: eigener Baustein", "Mein Waldrätsel" in text(), text()[:200])
        suche("waldformat"); pruefe(f"{name}: eigenes Format", "Waldformat" in text(), text()[:200])
        suche("waldvorlage"); pruefe(f"{name}: eigene Vorlage", "Waldvorlage" in text(), text()[:200])
        suche("Eichhörnchen Nüsse"); pruefe(f"{name}: Text im Blatt", "Tiere im Wald" in text())
        suche("fernglas"); pruefe(f"{name}: Text in der Planung", "Stockwerke des Waldes" in text(), text()[:300])
        suche("kunigunde"); pruefe(f"{name}: Kinder-Angaben bleiben draußen", "Stockwerke" not in text(), text()[:200])
        suche("<b>x&"); pruefe(f"{name}: Sonderzeichen", not fehler, str(fehler))
        suche("zahlenmauer"); s.click('#suchChips [data-b="bausteine"]'); s.wait_for_timeout(150)
        if BILD: s.screenshot(path=f"{BILD}/bausteine_{name}.png")
        s.locator("#suchTreffer a", has_text="Zahlenmauer").first.click(); s.wait_for_selector(".ab-bro-karte.ziel", timeout=60000); s.wait_for_timeout(900)
        r = s.evaluate("(() => { const e = document.querySelector('.ab-bro-karte.ziel'), r = e.getBoundingClientRect(); return [e.innerText, r.top >= 0 && r.bottom <= innerHeight, location.hash] })()")
        if BILD: s.screenshot(path=f"{BILD}/gefunden_{name}.png")
        pruefe(f"{name}: Baustein öffnet sich im Browser", "mauer" in r[0].lower() and r[1] and "bausteine" not in r[2], str(r))
        for ziel, q, pr in (("eigener Baustein", "Waldrätsel", lambda: s.locator("#abBib .ab-fach.an [data-eigen]").is_visible()), ("Blatt", "tiere im wald", lambda: s.evaluate("location.hash") == "#/arbeitsblatt/" + idb), ("Planung", "stockwerke des waldes", lambda: s.evaluate("location.hash") == "#/gestalten/planung/p1"), ("Zettel", "förster anrufen", lambda: s.evaluate("location.hash") == "#/thema/sachunterricht/wald")):
            s.goto("about:blank"); s.goto(U + "#/mathe"); s.wait_for_timeout(1200); suche(q)
            s.press("#suchEingabe", "Enter") if ziel == "Blatt" and not h else s.locator("#suchTreffer a", has_text={"eigener Baustein": "Waldrätsel", "Blatt": "Tiere im Wald", "Planung": "Stockwerke", "Zettel": "Förster"}[ziel]).first.click()
            s.wait_for_timeout(5500 if ziel in ("eigener Baustein", "Blatt") else 2500)
            if BILD and ziel == "eigener Baustein": s.screenshot(path=f"{BILD}/eigen_{name}.png")
            pruefe(f"{name}: {ziel} öffnen", pr() and s.locator("#suche").is_hidden(), s.evaluate("location.hash"))
        s.goto("about:blank"); s.goto(U + "#/mathe"); s.wait_for_timeout(1200); s.evaluate("localStorage.setItem('gsp.abNamen', JSON.stringify({ 't:zahlenmauer': 'Steinpyramide' }))"); suche("steinpyramide")
        pruefe(f"{name}: umbenannter Baustein", "Steinpyramide" in text(), text()[:200]); c.close()
    # Alltagseingaben: Füllwörter, Tippfehler, andere Wörter, Beispielstunden, Klassenleben, Referendariat, Seiten
    c = b.new_context(viewport={"width": 1366, "height": 768}, service_workers="block"); s = c.new_page(); s.on("pageerror", lambda e: fehler.append(str(e)))
    s.goto(U); s.wait_for_function("window.ABSpeicher"); s.wait_for_timeout(800); s.keyboard.press("f"); s.wait_for_timeout(3000)
    def liste(q):
        s.fill("#suchEingabe", q); s.wait_for_timeout(350)
        return s.evaluate("""(() => { let g = ""; const o = []; for (const c of document.querySelector('#suchTreffer').children) { if (c.matches('.su-gr')) g = c.firstChild.textContent; else if (c.matches('a')) o.push(g + ': ' + c.querySelector('b').textContent); else o.push(c.textContent); } return o; })()""")
    for q, soll in (("Einmaleins Klasse 2 Arbeitsblatt", "Bausteine: Einmaleins"), ("Arbeitsblatt Nomen", "Themen: Nomen und Artikel"), ("Uhrzeit Arbeitsblatt", "Themen: Zeit – Uhr"), ("1x1", "Themen: Einmaleins"), ("die uhr", "Themen: Zeit – Uhr"),
                    ("das und dass", "Themen: Kleine Wortarten"), ("das und dass", "Themen: Haupt- und Nebensatz"), ("Symetrie", "Symmetrie"), ("Eichörnchen", "Eichhörnchen"), ("Grosschreibung", "Themen: Groß- und Kleinschreibung"),
                    ("Fahrradprüfung", "Themen: Fahrrad"), ("Sexualkunde", "Pubertät"), ("Vertretungsstunde", "Klassenleben: "), ("Sankt Martin", "Klassenleben: Liederbuch"), ("Weihnachten", "Klassenleben: Liederbuch"), ("Igel", "Beispielstunden: "), ("Igel", "Themen: Tiere im Winter"),
                    ("Lehrprobe", "Referendariat: "), ("Niederschrift", "Referendariat: Niederschrift"), ("Einstellungen", "Öffnen: Einstellungen"), ("Backup", "Öffnen: Sichern"), ("Offline", "Öffnen: Offline"), ("Dunkler Modus", "Öffnen: Dunkler Modus")):
        l = liste(q); pruefe(f"Eingabe „{q}“ → {soll}", any(soll in x for x in l[:14]), str(l[:6]))
    l = liste("Igel"); i = lambda t: next((n for n, x in enumerate(l) if t in x), 99)
    pruefe("Eingabe „Igel“: ganzes Wort vor Wortteil", i("Tiere im Winter") < i("Seeigel"), str(l))
    liste("Einstellungen"); s.click("#suchTreffer a[data-knopf]"); s.wait_for_timeout(500); pruefe("Einstellungen öffnen aus der Suche", s.locator("#faecher").is_visible())
    s.keyboard.press("Escape"); s.keyboard.press("f"); liste("Niederschrift"); s.click("#suchTreffer a[data-buch]"); s.wait_for_timeout(3000); pruefe("Referendariat-Dokument öffnet den Leser", s.locator(".pdl-pop").count() > 0 and s.locator("#suche").is_hidden(), s.evaluate("[...document.body.children].map(x => x.tagName + '.' + x.className).join(' ')"))
    c.close()
    pruefe("keine Skriptfehler", not [f for f in fehler if "Access is denied" not in f], str(fehler[:3])); b.close()
sys.exit(1 if schlecht else 0)
