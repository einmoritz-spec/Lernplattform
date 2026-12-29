"""Verzeichnis aller Bausteine für die Portal-Suche: daten/bausteine-suche.json.
Öffnet den Arbeitsblatt-Editor im Browser (Playwright) und liest ABEditor.bausteinListe().
Nach neuen oder umbenannten Bausteinen laufen lassen:  python3 tools/bausteine_index.py
Nur prüfen, ob das Verzeichnis noch stimmt:  python3 tools/bausteine_index.py --pruefen   (Chrome-Pfad notfalls über CHROME)"""
import functools, http.server, json, os, pathlib, sys, threading
from playwright.sync_api import sync_playwright

WURZEL = pathlib.Path(__file__).resolve().parents[2]
ZIEL = WURZEL / "grundschule" / "daten" / "bausteine-suche.json"

class Still(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass

srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Still, directory=str(WURZEL)))
threading.Thread(target=srv.serve_forever, daemon=True).start()
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get("CHROME") or None, args=["--no-sandbox"]); g = b.new_context(bypass_csp=True, service_workers="block", viewport={"width": 1440, "height": 900}).new_page()
    # auch die anfangs ausgeschalteten Fächer aufnehmen, die Portal-Suche lässt sie weg, solange sie aus sind
    g.add_init_script(path=str(WURZEL / "grundschule" / "js" / "faecher.js"))
    g.add_init_script("try { localStorage.setItem('gsp.faecherAn', JSON.stringify(Object.keys(Faecher.F).filter(f => Faecher.F[f].spaeter))); } catch { }")
    g.goto(f"http://127.0.0.1:{srv.server_port}/grundschule/#/arbeitsblatt")
    g.wait_for_function("window.ABEditor && document.querySelector('#abBib .ab-bib-el')", timeout=120000)
    l = [e for e in g.evaluate("ABEditor.bausteinListe()") if e["f"] != "eigene"]
    b.close()
srv.shutdown()
# Symbole nur einmal speichern
ics = sorted({e["ic"] for e in l}); nr = {x: i for i, x in enumerate(ics)}
for e in l: e["ic"] = nr[e["ic"]]
neu = json.dumps({"ic": ics, "l": l}, ensure_ascii=False, separators=(",", ":"))
if "--pruefen" in sys.argv:
    ok = ZIEL.exists() and ZIEL.read_text(encoding="utf-8") == neu
    print("aktuell" if ok else "veraltet – python3 tools/bausteine_index.py laufen lassen"); sys.exit(0 if ok else 1)
ZIEL.write_text(neu, encoding="utf-8")
print(len(l), "Bausteine,", round(ZIEL.stat().st_size / 1024), "KB")
