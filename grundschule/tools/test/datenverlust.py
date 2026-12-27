"""Datenverlust-Prüfung mit zwei simulierten Geräten und nachgebautem Sync-Server.
   python3 tools/test/datenverlust.py [Wurzel der Lernplattform]   (braucht playwright; Chrome-Pfad notfalls über CHROME)"""
import functools, http.server, json, os, re, sys, threading
from pathlib import Path
from playwright.sync_api import sync_playwright

WURZEL = Path(sys.argv[1] if len(sys.argv) > 1 else Path(__file__).parents[3]).resolve()
class Still(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Still, directory=str(WURZEL)))
threading.Thread(target=srv.serve_forever, daemon=True).start()
URL = f"http://localhost:{srv.server_port}/grundschule/index.html"
RAUM = {"rev": 0, "daten": None}
KOPF = {"Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "*", "Access-Control-Allow-Methods": "*", "Access-Control-Expose-Headers": "X-Rev"}
def server(route):
    q = route.request
    if q.method == "OPTIONS": return route.fulfill(status=204, headers=KOPF)
    if q.method == "GET":
        seit = int(re.search(r"seit=(-?\d+)", q.url)[1])
        if RAUM["daten"] is None or seit == RAUM["rev"]: return route.fulfill(status=204, headers={**KOPF, "X-Rev": str(RAUM["rev"])})
        return route.fulfill(status=200, body=RAUM["daten"], headers={**KOPF, "X-Rev": str(RAUM["rev"])})
    if int(re.search(r"von=(-?\d+)", q.url)[1]) != RAUM["rev"]: return route.fulfill(status=409, headers={**KOPF, "X-Rev": str(RAUM["rev"])})
    RAUM["rev"] += 1; RAUM["daten"] = q.post_data_buffer
    route.fulfill(status=200, body="{}", headers={**KOPF, "X-Rev": str(RAUM["rev"])})
KONF = json.dumps({"raum": "testraumtestraum", "salz": "x" * 20, "schl": "A" * 43, "tok": "0" * 64, "rev": -1})
schlecht = 0
def pruefe(name, ok, info=""):
    global schlecht; schlecht += not ok
    print("ok    " if ok else "FEHLER", name, info if not ok else "")
def stunde(i, titel, t): return {"id": i, "titel": titel, "thema": "", "klasse": "3", "datum": "2026-12-21", "beginn": "08:00", "dauer": 45, "ziele": [""], "phasen": [], "material": "", "einheit": "", "geaendert": t}

with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=os.environ.get("CHROME") or None, args=["--no-sandbox"])
    fehler = []
    def geraet():
        c = b.new_context(viewport={"width": 1280, "height": 860}, service_workers="block")
        c.route("**/sync.test/**", server); c.route("**/*.workers.dev/**", lambda r: r.abort())
        c.add_init_script("try { localStorage.setItem('lernplattform:sync.server', 'http://sync.test') } catch { }")
        s = c.new_page(); s.on("pageerror", lambda e: fehler.append(str(e))); oeffne(s); return c, s
    def oeffne(s, h="#/"): s.goto("about:blank"); s.goto(URL + h); s.wait_for_function("window.LernplattformSync && window.LernplattformSicherung && window.ABSpeicher && window.Zettel"); s.wait_for_timeout(500)
    def sync(s, bei=False):
        s.evaluate("b => { return Promise.race([LernplattformSync.sync('test', { darfNeuLaden: true, beitreten: b }), new Promise(r => setTimeout(r, 8000))]).then(() => 0) }", bei)
        s.wait_for_timeout(1200); s.wait_for_function("window.LernplattformSync && window.LernplattformSicherung && window.ABSpeicher && window.Zettel")
    ls = lambda s, k: s.evaluate("k => JSON.parse(localStorage.getItem(k))", k)
    setz = lambda s, k, v: s.evaluate("([k, v]) => localStorage.setItem(k, typeof v === 'string' ? v : JSON.stringify(v))", [k, v])
    korb = lambda s: s.evaluate("window.Papierkorb ? Papierkorb.liste() : []")
    def koppeln(s): setz(s, "lernplattform:sync", KONF)
    titel = lambda s: sorted(x["titel"] for x in ls(s, "gsp.planungen"))

    ca, A = geraet(); cb, B = geraet()
    setz(A, "gsp.planungen", [stunde("a", "A", 1), stunde("b", "B", 1)]); setz(B, "gsp.planungen", [stunde("c", "nur auf B", 1)])
    koppeln(A); koppeln(B); sync(A); sync(B, True); sync(A)
    pruefe("Verbinden: Stunden beider Geräte bleiben", titel(A) == titel(B) == ["A", "B", "nur auf B"], f"{titel(A)} {titel(B)}")

    def aendern(s, i, t, z): setz(s, "gsp.planungen", [{**x, "titel": t, "geaendert": z} if x["id"] == i else x for x in ls(s, "gsp.planungen")])
    aendern(A, "a", "A neu", 10); aendern(B, "b", "B neu", 11); sync(A); sync(B); sync(A)
    pruefe("Verschiedene Stunden auf zwei Geräten", titel(A) == titel(B) == ["A neu", "B neu", "nur auf B"], f"{titel(A)} {titel(B)}")

    aendern(A, "a", "Fassung A", 20); aendern(B, "a", "Fassung B", 21); sync(A); sync(B); sync(A)
    pruefe("Dieselbe Stunde: neuere gilt", "Fassung B" in titel(A) and "Fassung B" in titel(B), f"{titel(A)} {titel(B)}")
    pruefe("… ältere im Papierkorb beider Geräte", [x["name"] for x in korb(A)] == [x["name"] for x in korb(B)] == ["Fassung A"], f"{korb(A)} {korb(B)}")

    setz(A, "gsp.planungen", [x for x in ls(A, "gsp.planungen") if x["id"] != "c"]); aendern(B, "b", "B 3", 30); sync(A); sync(B); sync(A)
    pruefe("Gelöschtes kommt nicht zurück", titel(A) == titel(B) == ["B 3", "Fassung B"], f"{titel(A)} {titel(B)}")

    # Arbeitsblatt auf beiden Geräten
    blatt = "async ([n, t]) => { await ABSpeicher.init(); const d = ABSpeicher.aktuell(); d.name = n; await new Promise(r => setTimeout(r, t)); ABSpeicher.speichere(d); await new Promise(r => setTimeout(r, 700)); }"
    A.evaluate(blatt, ["Blatt", 0]); sync(A); sync(B); idb = A.evaluate("ABSpeicher.aktuell().id")
    fuer = blatt.replace("ABSpeicher.aktuell()", f"ABSpeicher.holen('{idb}')")
    A.evaluate(fuer, ["Blatt von A", 0]); B.evaluate(fuer, ["Blatt von B", 50]); sync(A); sync(B); sync(A)
    n = [s.evaluate("async i => { await ABSpeicher.init(); return ABSpeicher.holen(i)?.name }", idb) for s in (A, B)]
    pruefe("Dasselbe Blatt: neuere gilt, ältere im Papierkorb", n == ["Blatt von B"] * 2 and "Blatt von A" in [x["name"] for x in korb(A)], str(n))

    # Speicher voll beim Übernehmen: der alte Stand darf den neuen nie verdrängen
    aendern(A, "b", "wichtig", 40); sync(A)
    B.evaluate("() => { if (window.Zusammen) { Zusammen.setRoh = () => { throw new DOMException('voll', 'QuotaExceededError') } } }"); sync(B)
    pruefe("Speicher voll beim Übernehmen: Hinweis", B.locator(".spw").count() == 1)
    oeffne(B); sync(B); sync(A)
    pruefe("… Änderung bleibt erhalten", "wichtig" in titel(A) and "wichtig" in titel(B), f"{titel(A)} {titel(B)}")

    # zwei Fenster auf einem Gerät
    c, X = geraet(); setz(X, "gsp.planungen", [stunde("a", "A", 1), stunde("b", "B", 1)])
    Y = c.new_page(); Y.on("pageerror", lambda e: fehler.append(str(e)))
    for s in (X, Y): oeffne(s, "#/gestalten/planung/alle"); s.wait_for_function("window.PL")
    Y.evaluate("() => { PL.fuer('b').titel = 'im zweiten Fenster'; PL.speichern(); }"); Y.wait_for_timeout(500)
    X.evaluate("() => { PL.fuer('a').titel = 'im ersten Fenster'; PL.speichern(); }"); X.wait_for_timeout(500); X.goto("about:blank"); Y.goto("about:blank"); oeffne(Y)
    pruefe("Zwei Fenster überschreiben sich nicht", titel(Y) == ["im ersten Fenster", "im zweiten Fenster"], str(titel(Y)))

    # Papierkorb: löschen, zurückholen
    if Y.evaluate("!!window.Papierkorb"):
        setz(Y, "gsp.einheiten", [{"id": "e", "titel": "Wald", "stunden": ["a"], "geaendert": 1}]); setz(Y, "gsp.planungen", [{**stunde("a", "Stunde im Wald", 1), "einheit": "e"}])
        oeffne(Y, "#/gestalten/planung/alle"); Y.wait_for_selector("[data-weg='a']")
        for _ in range(2): Y.evaluate("document.querySelector(\"[data-weg='a']\").click()"); Y.wait_for_timeout(500)
        pruefe("Stunde gelöscht und im Papierkorb", ls(Y, "gsp.planungen") == [] and korb(Y)[0]["name"] == "Stunde im Wald")
        Y.click("#kMenue"); Y.click("#kFaecher"); Y.click("#kKorb"); Y.click(".pk-holen"); Y.wait_for_timeout(300); Y.keyboard.press("Escape"); Y.wait_for_timeout(700)
        pruefe("Zurückgeholt samt Einheit", titel(Y) == ["Stunde im Wald"] and ls(Y, "gsp.einheiten")[0]["stunden"] == ["a"] and Y.locator("[data-weg='a']").count() == 1 and korb(Y) == [])
        for _ in range(2): Y.evaluate("document.querySelector(\"[data-weg='e']\").click()"); Y.wait_for_timeout(500)
        e0 = ls(Y, "gsp.planungen")[0]["einheit"]; Y.evaluate("Papierkorb.liste().then(l => Papierkorb.zurueck(l[0].id))"); Y.wait_for_timeout(500)
        pruefe("Einheit zurückgeholt, Stunde wieder zugeordnet", e0 == "" and ls(Y, "gsp.planungen")[0]["einheit"] == "e" and ls(Y, "gsp.einheiten")[0]["titel"] == "Wald")
        # Klasse im Tafeltool
        oeffne(Y, "#/klasse/liste"); Y.wait_for_function("window.KL"); Y.evaluate("() => KL.klasseAnlegen?.('3a')"); Y.wait_for_timeout(500); oeffne(Y, "#/klasse/liste"); Y.wait_for_timeout(1200)
        if Y.locator("#kwLiLoesch").count():
            Y.click("#kwLiLoesch"); Y.wait_for_timeout(300); Y.click(".gefahr[data-ok]"); Y.wait_for_timeout(700)
            leer = ls(Y, "gsp.klassenwerkzeuge")["klassen"]; Y.evaluate("Papierkorb.liste().then(l => Papierkorb.zurueck(l[0].id))"); Y.wait_for_timeout(500)
            pruefe("Klasse im Tafeltool gelöscht und zurück", leer == [] and ls(Y, "gsp.klassenwerkzeuge")["klassen"][0]["name"] == "3a")
        else: pruefe("Klasse im Tafeltool", False, "kein Löschknopf")
        # Teilen-Link ohne Papierkorb, Sicherung mit
        n = Y.evaluate("async () => { await Papierkorb.hinein('zettel', 'x', { e: { id: 'z', t: 'x' } }); const f = async o => JSON.parse(await (await LernplattformSicherung.erstellen(o)).text()).indexedDB.map(d => d.name); return [await f({ fach: 'grundschule' }), await f({ fach: 'grundschule', mitPapierkorb: false }), await f({})]; }")
        pruefe("Sicherung mit, Link ohne Papierkorb", "gsp-papierkorb" in n[0] and "gsp-papierkorb" not in n[1] and "lernplattform-sync" not in n[2], str(n))
        # Speicher voll beim Schreiben: Hinweis, danach von selbst gespeichert
        oeffne(Y); Y.evaluate("async () => { await ABSpeicher.init(); window.__p = IDBObjectStore.prototype.put; IDBObjectStore.prototype.put = () => { throw new DOMException('voll', 'QuotaExceededError') }; const d = ABSpeicher.aktuell(); d.name = 'gerettet'; ABSpeicher.speichere(d); }"); Y.wait_for_timeout(800)
        da = Y.locator(".spw").count(); Y.evaluate("async () => { IDBObjectStore.prototype.put = window.__p; await Speicherwache.versuchen(); }"); Y.wait_for_timeout(200)
        weg = Y.locator(".spw").count(); oeffne(Y)
        pruefe("Blatt nicht speicherbar: Hinweis, dann nachgeholt", da == 1 and weg == 0 and Y.evaluate("ABSpeicher.init().then(() => ABSpeicher.aktuell().name)") == "gerettet", f"{da} {weg}")
    pruefe("keine Skriptfehler", not fehler, str(fehler[:3]))
    b.close()
sys.exit(1 if schlecht else 0)
