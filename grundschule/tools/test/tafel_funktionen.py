"""Prüft Abläufe im Tafeltool, die man nicht am Layout sieht: Display wach, Timer behalten (Neuladen, zweiter Bildschirm),
Mikrofon, Namen ziehen, Tagesplan (Wochenende, angetippte Stunde), Rückgängig bei Stift und Gruppen,
Hand beim Stift, Schreiben und Ziehen vom Pult aus, Teilen mit Arbeitsblättern und Bildern.

Aufruf (Server im Wurzelordner des Repos):  python3 -m http.server 8765  &  python3 grundschule/tools/test/tafel_funktionen.py
"""
import asyncio, json, datetime, sys
from playwright.async_api import async_playwright

U = "http://localhost:8765/grundschule/index.html"
NAMEN = ["Ada", "Ben", "Cem", "Dana", "Emil", "Fatma", "Gio", "Hanna", "Ilyas", "Jule", "Kai", "Lea"]
ergebnis = []


def pruefe(name, ok, info=""):
    ergebnis.append(ok)
    print(("ok    " if ok else "FEHLT ") + name + (f"  [{info}]" if info and not ok else ""))


def klasse():
    karten = [{"s": "ankommen", "von": "07:45", "bis": "08:00"}, {"s": "deutsch"}, {"s": "mathe"}, {"s": "fruehstueck"}, {"s": "pause"},
              {"s": "sachunterricht"}, {"s": "sport"}, {"s": "abschluss", "von": "12:30", "bis": "12:40"}]
    k = {"id": "a", "name": "3a", "kinder": [{"id": "k%d" % i, "name": n} for i, n in enumerate(NAMEN)], "spalten": [{"id": "allg", "name": "Allgemein"}],
         "regeln": [], "weg": {"datum": "", "ids": []}, "gezogen": [], "verlauf": [], "teams": [], "einst": {},
         "ablauf": {"v2": True, "vorlagen": {str(d): karten for d in range(1, 6)}, "tage": {}}}
    return json.dumps({"aktiv": "a", "klassen": [k]})


async def neu(b, werkzeug, uhr=None, skript=None, w=1366, h=768):
    c = await b.new_context(viewport={"width": w, "height": h})
    if uhr:
        await c.clock.install(time=uhr)
    if skript:
        await c.add_init_script(skript)
    p = await c.new_page()
    p.fehler = []
    p.on("pageerror", lambda e: p.fehler.append(str(e)))
    await p.goto(U + "#/")
    await p.wait_for_timeout(700)
    await p.evaluate("k=>localStorage.setItem('gsp.klassenwerkzeuge',k)", klasse())
    await gehe(p, werkzeug)
    return c, p


async def gehe(p, werkzeug):
    await p.goto(U + "#/klasse/" + werkzeug)
    await p.reload()
    await p.wait_for_function("window.KL&&KL.aktiv")
    await p.wait_for_timeout(700)


WACH = """window._sperren=[];Object.defineProperty(navigator,'wakeLock',{configurable:true,value:{request:async()=>{const h=[];const s={aktiv:true,
 addEventListener:(n,f)=>h.push(f),release:async()=>{if(!s.aktiv)return;s.aktiv=false;h.forEach(f=>f())}};window._sperren.push(s);return s}}})"""


async def t_wach(b):
    c, p = await neu(b, "timer", skript=WACH)
    n = await p.evaluate("_sperren.filter(s=>s.aktiv).length")
    pruefe("Display bleibt wach, solange die Tafel offen ist", n == 1, f"{n} Sperren")
    await p.evaluate("KL.geh('#/klasse/ablauf')"); await p.wait_for_timeout(300)
    n = await p.evaluate("_sperren.filter(s=>s.aktiv).length")
    pruefe("Werkzeugwechsel: weiterhin genau eine Sperre", n == 1, f"{n}")
    await p.evaluate("location.hash='#/'"); await p.wait_for_timeout(400)
    n = await p.evaluate("_sperren.filter(s=>s.aktiv).length")
    pruefe("Tafel verlassen: Sperre gelöst", n == 0, f"{n}")
    await c.close()


ZUSTAND = "({laeuft:KL.T.laeuft,rest:KL.T.laeuft?KL.T.ende-Date.now():KL.T.rest,dauer:KL.T.dauer,fertig:KL.T.fertig})"


async def t_timer(b):
    c, p = await neu(b, "timer")
    await p.click(".kw-t-vor button[data-m='5']"); await p.click("#kwTStart"); await p.wait_for_timeout(1500)
    await p.reload(); await p.wait_for_function("window.KL&&KL.aktiv"); await p.wait_for_timeout(600)
    z = await p.evaluate(ZUSTAND)
    pruefe("Timer läuft nach Neuladen weiter", z["laeuft"] and 290e3 < z["rest"] < 298.6e3, str(z))
    await p.click("#kwTStart"); await p.wait_for_timeout(300); vor = await p.evaluate(ZUSTAND)
    await p.reload(); await p.wait_for_function("window.KL&&KL.aktiv"); await p.wait_for_timeout(600)
    z = await p.evaluate(ZUSTAND)
    pruefe("Pausierter Timer bleibt nach Neuladen stehen", not z["laeuft"] and abs(z["rest"] - vor["rest"]) < 50, f"{vor} -> {z}")
    await p.click("#kwTZurueck"); await p.reload(); await p.wait_for_function("window.KL&&KL.aktiv"); await p.wait_for_timeout(600)
    z = await p.evaluate(ZUSTAND)
    pruefe("Zurückgesetzter Timer kommt nicht wieder", not z["laeuft"] and z["rest"] == z["dauer"], str(z))
    await c.close()


async def t_zweiter(b):
    c, p = await neu(b, "timer")
    await p.click(".kw-t-vor button[data-m='10']"); await p.click("#kwTStart"); await p.wait_for_timeout(1200)
    async with c.expect_page() as neu_:
        await p.evaluate("Bildschirm.starten('timer')")
    tv = await neu_.value
    tv.on("pageerror", lambda e: p.fehler.append(str(e)))
    await tv.wait_for_function("window.KL&&KL.aktiv"); await tv.wait_for_timeout(900)
    z = await tv.evaluate(ZUSTAND)
    pruefe("Zweiter Bildschirm übernimmt den laufenden Timer", z["laeuft"] and 590e3 < z["rest"] < 599e3, str(z))
    lokal = await p.evaluate("KL.T.laeuft")
    pruefe("Erstes Fenster gibt den Timer ab (kein doppelter Gong)", not lokal)
    await p.reload(); await p.wait_for_function("window.KL&&KL.aktiv"); await p.wait_for_timeout(1500)
    pruefe("Erstes Fenster neu geladen: der Timer läuft dort nicht noch einmal", not await p.evaluate("KL.T.laeuft"))
    await p.evaluate("Bildschirm.beenden()"); await p.wait_for_timeout(900)
    z = await p.evaluate(ZUSTAND)
    pruefe("Zweiten Bildschirm beenden: Timer läuft im Portal weiter", z["laeuft"] and 570e3 < z["rest"] < 599e3, str(z))
    await c.close()


MIKRO = """navigator.mediaDevices.getUserMedia=()=>new Promise(ok=>setTimeout(()=>{const a=new AudioContext();const s=a.createMediaStreamDestination().stream;
 (window._spuren||=[]).push(...s.getTracks());ok(s)},700))"""


async def t_mikro(b):
    c, p = await neu(b, "laut", skript=MIKRO)
    await p.click("#kwLMic"); await p.wait_for_timeout(100)
    await p.evaluate("KL.geh('#/klasse/timer')"); await p.wait_for_timeout(1200)
    s = await p.evaluate("(window._spuren||[]).map(t=>t.readyState)")
    pruefe("Mikrofon geht aus, wenn man während des Startens wechselt", s == ["ended"], str(s))
    pruefe("… ohne Fehlermeldung", not p.fehler, str(p.fehler))
    await p.evaluate("KL.geh('#/klasse/laut')"); await p.wait_for_timeout(300)
    await p.click("#kwLMic"); await p.wait_for_timeout(1200)
    s = await p.evaluate("_spuren.at(-1).readyState")
    pruefe("Mikrofon startet danach normal", s == "live" and await p.locator(".kw-l-balken").count() == 1, s)
    await c.close()


async def t_ziehen(b):
    c, p = await neu(b, "ziehen")
    await p.click("#kwZLos"); await p.wait_for_timeout(200)
    await p.evaluate("KL.geh('#/klasse/timer')"); await p.wait_for_timeout(2500)
    n = await p.evaluate("KL.klasse().gezogen.length")
    pruefe("Abgebrochenes Ziehen zählt niemanden als dran", n == 0 and not p.fehler, f"{n} {p.fehler}")
    await p.evaluate("KL.geh('#/klasse/ziehen')"); await p.wait_for_timeout(300)
    await p.click("#kwZLos"); await p.wait_for_timeout(200); await p.evaluate("KL.neu()"); await p.wait_for_timeout(200)
    await p.click("#kwZLos"); await p.wait_for_timeout(3000)
    n = await p.evaluate("KL.klasse().gezogen.length")
    pruefe("Neu gezeichnet beim Rollen: danach normal ziehbar, genau ein Kind dran", n == 1 and not p.fehler, f"{n} {p.fehler}")
    await c.close()


JETZT = "(()=>{const x=document.querySelector('.kw-tp-kachel.jetzt');return x?+x.dataset.i:-1})()"
HAND = "!!document.querySelector('#kwTpAuto')"


async def bis(p, uhrzeit):
    """Uhr der Seite auf die Uhrzeit desselben Tages vorstellen und neu zeichnen lassen"""
    h, m = map(int, uhrzeit.split(":"))
    ms = await p.evaluate("([h,m])=>{const d=new Date();d.setHours(h,m,5,0);return d-Date.now()}", [h, m])
    await p.clock.fast_forward(int(ms))
    await p.wait_for_timeout(1300)


async def t_tagesplan(b):
    for tag, datum, soll in (("Freitag", 18, "Schönes Wochenende!"), ("Donnerstag", 17, "Bis morgen!")):
        c, p = await neu(b, "ablauf", uhr=datetime.datetime(2026, 12, datum, 13, 0))
        t = await p.inner_text(".kw-tp-fokus")
        pruefe(f"{tag} nach Schulschluss: „{soll}“", soll in t, t.replace("\n", " "))
        await c.close()
    c, p = await neu(b, "ablauf", uhr=datetime.datetime(2026, 12, 17, 8, 10))
    i = await p.evaluate(JETZT)
    await p.click(f".kw-tp-kachel[data-i='{i}']"); await p.wait_for_timeout(200)
    pruefe("Angetippte Stunde gilt erst einmal", await p.evaluate(JETZT) == i and await p.evaluate(HAND))
    await bis(p, "11:00")
    j = await p.evaluate(JETZT)
    pruefe("Nach ihrem Ende gilt wieder die Uhrzeit", j != i and not await p.evaluate(HAND), f"{i} -> {j}")
    await c.close()
    c, p = await neu(b, "ablauf", uhr=datetime.datetime(2026, 12, 17, 8, 10))
    i = await p.evaluate(JETZT)
    await p.click(f".kw-tp-kachel[data-i='{i + 1}']"); await bis(p, "08:20")
    pruefe("Vorgezogene Stunde bleibt stehen", await p.evaluate(JETZT) == i + 1)
    await c.close()
    c, p = await neu(b, "ablauf", uhr=datetime.datetime(2026, 12, 17, 8, 10))
    i = await p.evaluate(JETZT)
    ende = await p.evaluate("i=>(document.querySelector(`.kw-tp-kachel[data-i='${i}']`).dataset.tip.match(/– (\\d\\d:\\d\\d)/)||[])[1]", i)
    h, m = map(int, ende.split(":"))
    await bis(p, f"{h + (m + 1) // 60:02d}:{(m + 1) % 60:02d}")
    await p.click(f".kw-tp-kachel[data-i='{i}']"); await p.wait_for_timeout(200)
    pruefe("Überzogene Stunde lässt sich festhalten", await p.evaluate(JETZT) == i and await p.evaluate(HAND))
    await bis(p, "11:30")
    pruefe("… aber nicht den ganzen Tag", await p.evaluate(JETZT) != i and not await p.evaluate(HAND))
    await c.close()


async def strich(p, x, y):
    await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x + 120, y + 30, steps=6); await p.mouse.up()


STRICHE = "document.querySelectorAll('.kw-stift-ebene path').length"


async def t_stift(b):
    c, p = await neu(b, "timer")
    await p.keyboard.press("s"); await p.wait_for_timeout(300)
    for y in (200, 260, 320):
        await strich(p, 150, y)
    await p.keyboard.press("Control+z")
    n = await p.evaluate(STRICHE); pruefe("Strg+Z nimmt den letzten Strich zurück", n == 2, str(n))
    await p.click(".kw-stift-leiste [data-x]"); n0 = await p.evaluate(STRICHE)
    await p.click(".kw-stift-leiste [data-u]"); n = await p.evaluate(STRICHE)
    pruefe("„Alles löschen“ lässt sich zurückholen", n0 == 0 and n == 2, f"{n0} -> {n}")
    await p.click(".kw-stift-leiste [data-w='radierer']")
    await p.mouse.move(150, 200); await p.mouse.down(); await p.mouse.move(155, 262, steps=12); await p.mouse.up()
    n0 = await p.evaluate(STRICHE); await p.keyboard.press("z"); n = await p.evaluate(STRICHE)
    pruefe("Radieren (ein Zug) lässt sich zurückholen", n0 < 2 and n == 2, f"{n0} -> {n}")
    await c.close()


async def t_hand(b):
    c, p = await neu(b, "timer")
    await p.keyboard.press("s"); await p.wait_for_timeout(300)
    await strich(p, 150, 200)
    await p.click(".kw-stift-leiste [data-h]")
    await p.click(".kw-t-vor button[data-m='5']", timeout=3000); await p.wait_for_timeout(300)
    pruefe("Hand: Knöpfe unter dem Stift lassen sich bedienen", await p.evaluate("KL.T.dauer") == 300e3)
    n = await p.evaluate(STRICHE); await strich(p, 150, 260)
    pruefe("Hand: Striche bleiben, Ziehen zeichnet nichts", n == 1 and await p.evaluate(STRICHE) == 1, str(n))
    await p.click(".kw-stift-leiste [data-w='stift']"); await strich(p, 150, 320)
    pruefe("Stift wieder gewählt: zeichnet", await p.evaluate(STRICHE) == 2 and not p.fehler, str(p.fehler))
    await c.close()


async def pult_ziehen(p, a, b_, schritte=8):
    """Im Live-Bild des Pults ziehen; a und b sind Anteile (0…1) der Tafel"""
    r = await p.locator(".bs-fang").bounding_box()
    await p.mouse.move(r["x"] + a[0] * r["width"], r["y"] + a[1] * r["height"]); await p.mouse.down()
    await p.mouse.move(r["x"] + b_[0] * r["width"], r["y"] + b_[1] * r["height"], steps=schritte); await p.mouse.up()
    await p.wait_for_timeout(700)


async def anteil(tv, sel):
    return await tv.evaluate("s=>{const r=document.querySelector(s).getBoundingClientRect();return [(r.x+r.width/2)/innerWidth,(r.y+r.height/2)/innerHeight]}", sel)


async def zweiter(c, p, werkzeug):
    async with c.expect_page() as neu_:
        await p.evaluate("w=>Bildschirm.starten(w)", werkzeug)
    tv = await neu_.value
    tv.on("pageerror", lambda e: p.fehler.append(str(e)))
    await tv.set_viewport_size({"width": 1280, "height": 720})
    await tv.wait_for_function("window.KL&&KL.aktiv")
    await p.wait_for_selector(".bs-pult iframe"); await p.wait_for_timeout(1500)
    return tv


async def t_pult(b):
    c, p = await neu(b, "timer")
    await p.evaluate("location.hash='#/'"); await p.wait_for_timeout(500)
    tv = await zweiter(c, p, "timer")
    await p.click(".bs-stift"); await p.wait_for_timeout(900)
    pruefe("Pult: Stift an – Reihe erscheint, Tafel schreibt", await p.locator(".bs-st").is_visible() and await tv.evaluate("KL.stift.zeichnet"))
    pruefe("Pult: keine Stiftleiste auf der großen Tafel", not await tv.locator(".kw-stift-leiste").is_visible())
    await pult_ziehen(p, (.2, .2), (.45, .3))
    d = await tv.evaluate("[...document.querySelectorAll('.kw-stift-ebene path')].map(x=>x.getBBox().width)")
    pruefe("Vom Pult aus gezeichneter Strich kommt auf der Tafel an", len(d) == 1 and d[0] > 250, str(d))
    await p.click(".bs-st [data-st='farbe'][data-v='2']"); await p.wait_for_timeout(500)
    await pult_ziehen(p, (.2, .4), (.45, .4))
    f = await tv.evaluate("[...document.querySelectorAll('.kw-stift-ebene path')].at(-1).getAttribute('stroke')")
    pruefe("Farbe vom Pult", f == "#2d6cdf", f)
    await p.click(".bs-st [data-st='rueck']"); await p.wait_for_timeout(600)
    pruefe("Rückgängig vom Pult", await tv.evaluate(STRICHE) == 1)
    await p.click(".bs-st [data-st='hand']"); await p.wait_for_timeout(600)
    ziel = await anteil(tv, ".kw-t-vor button[data-m='5']")
    await pult_ziehen(p, ziel, ziel, 1)
    pruefe("Pult mit Hand: Antippen wirkt", await tv.evaluate("KL.T.dauer") == 300e3)
    await p.click(".bs-stift"); await p.wait_for_timeout(700)
    pruefe("Stift wieder aus, Reihe weg", not await p.locator(".bs-st").is_visible() and not await tv.evaluate("KL.stift.an"))
    # Kind in eine andere Gruppe ziehen
    await p.click(".bs-wz [data-w='gruppen']"); await tv.wait_for_function("KL.aktiv=='gruppen'"); await p.wait_for_timeout(600)
    los = await anteil(tv, "#kwGLos"); await pult_ziehen(p, los, los, 1); await p.wait_for_timeout(2600)
    a = await tv.evaluate(GRUPPEN)
    kind = await anteil(tv, ".kw-g-karte li"); ziel = await anteil(tv, ".kw-g-karte[data-g='1']")
    await pult_ziehen(p, kind, ziel)
    n = await tv.evaluate(GRUPPEN)
    pruefe("Vom Pult aus ein Kind in eine andere Gruppe ziehen", a != n and len(json.loads(n)[1]) == len(json.loads(a)[1]) + 1, f"{a} -> {n}")
    pruefe("Keine Fehler in beiden Fenstern", not p.fehler, str(p.fehler))
    await c.close()


EIGEN = """async ([px, rauschen]) => {
  await ABSpeicher.init();
  const d = ABSpeicher.leer('Einmaleins'); d.bs = [{id:'t1', typ:'titel', text:'Einmaleins'}]; await ABSpeicher.zurueck(d);
  const cv = document.createElement('canvas'); cv.width = cv.height = px; const g = cv.getContext('2d');
  g.fillStyle = '#2d6cdf'; g.fillRect(0, 0, px, px);
  if (rauschen) { const i = g.createImageData(px, px); for (let k = 0; k < i.data.length; k++) i.data[k] = k % 4 == 3 ? 255 : Math.random() * 256; g.putImageData(i, 0, 0); }
  const src = await TafelBild.ablegen('idb:bild1', cv.toDataURL('image/png'));
  Object.assign(KL.einst('blatt', {}), { doc: d.id, b: '', seite: 0 }); Object.assign(KL.einst('bild', {}), { src, titel: 'Blau' }); KL.speichern(true);
  return d.id;
}"""
KOPIEREN = "Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async t=>{window._kopiert=t}}})"
DA = """async id => { await ABSpeicher.init(); const k = KL.klasse(), s = k.einst.bild?.src || '';
  return { klasse: k.name, blatt: ABSpeicher.holen(k.einst.blatt?.doc)?.name || '', gleich: k.einst.blatt?.doc === id, bild: (await TafelBild.url(s)).slice(0, 22),
    anzahl: ABSpeicher.liste().filter(d => d.name === 'Einmaleins').length } }"""


async def empfangen(b, url):
    c = await b.new_context(viewport={"width": 1366, "height": 768})
    p = await c.new_page(); p.fehler = []
    p.on("pageerror", lambda e: p.fehler.append(str(e)))
    await p.goto(url); await p.wait_for_function("window.KL&&KL.aktiv"); await p.wait_for_timeout(1500)
    return c, p


async def t_teilen(b):
    c, p = await neu(b, "timer", skript=KOPIEREN)
    did = await p.evaluate(EIGEN, [40, False])
    await p.eval_on_selector(".kw-x-teilen", "b => b.click()"); await p.wait_for_selector("[data-kopieren]:not([disabled])")
    t = await p.inner_text(".kw-te-dabei")
    pruefe("Teilen nennt, was mitgeht", "Einmaleins" in t and "1 Bild" in t, t)
    await p.click("[data-kopieren]"); url = await p.evaluate("_kopiert")
    c2, p2 = await empfangen(b, url)
    r = await p2.evaluate(DA, did)
    pruefe("Empfänger bekommt Arbeitsblatt und Bild", r["blatt"] == "Einmaleins" and r["bild"].startswith("data:image/png"), str(r))
    await p2.goto(url); await p2.reload(); await p2.wait_for_function("window.KL&&KL.aktiv"); await p2.wait_for_timeout(1500)
    r = await p2.evaluate(DA, did)
    pruefe("Zweimal geöffnet: Blatt nicht doppelt", r["anzahl"] == 1, str(r))
    pruefe("… ohne Fehler", not p2.fehler, str(p2.fehler))
    await c2.close(); await c.close()

    c, p = await neu(b, "timer", skript=KOPIEREN)
    did = await p.evaluate(EIGEN, [300, True])
    await p.eval_on_selector(".kw-x-teilen", "b => b.click()"); await p.wait_for_selector("[data-datei]:not([disabled])")
    t = await p.inner_text(".kw-te-dabei")
    pruefe("Zu groß für einen Link: wird gesagt, Datei angeboten", t.startswith("Zu groß"), t)
    await p.click("[data-kopieren]"); url = await p.evaluate("_kopiert")
    pruefe("Link ohne Beigaben bleibt kurz", len(url) < 6000, str(len(url)))
    await p.eval_on_selector(".kw-x-teilen", "b => b.click()"); await p.wait_for_selector("[data-datei]:not([disabled])")
    async with p.expect_download() as dl:
        await p.click("[data-datei]")
    d = await dl.value
    pfad = "/tmp/tafel-probe.tafel"; await d.save_as(pfad)
    pruefe("Datei heißt nach der Klasse", d.suggested_filename == "Tafeltool 3a.tafel", d.suggested_filename)
    c2, p2 = await empfangen(b, U + "?tafel#/klasse/timer")
    await p2.eval_on_selector(".kw-x-teilen", "b => b.click()")
    async with p2.expect_file_chooser() as fc:
        await p2.click("[data-oeffnen]")
    await (await fc.value).set_files(pfad); await p2.wait_for_timeout(1500)
    r = await p2.evaluate(DA, did)
    pruefe("Datei öffnen: Blatt und Bild sind da", r["blatt"] == "Einmaleins" and r["bild"].startswith("data:image/png") and not p2.fehler, f"{r} {p2.fehler}")
    await c2.close(); await c.close()

    c, p = await neu(b, "timer", skript=KOPIEREN)
    did = await p.evaluate(EIGEN, [40, False])
    await p.eval_on_selector(".kw-x-teilen", "b => b.click()"); await p.click("[data-a='klasse']"); await p.fill("#kwTePw", "geheim123")
    await p.wait_for_selector("[data-kopieren]:not([disabled])"); await p.click("[data-kopieren]"); url = await p.evaluate("_kopiert")
    pruefe("Mit Klasse: im Link nichts Lesbares", "?k=v" in url)
    c2, p2 = await empfangen(b, url)
    await p2.fill("#kwPw", "geheim123"); await p2.keyboard.press("Enter"); await p2.wait_for_timeout(2000)
    r = await p2.evaluate(DA, did)
    pruefe("… nach dem Passwort sind Klasse, Blatt und Bild da", r["klasse"].startswith("3a") and r["blatt"] == "Einmaleins" and r["bild"].startswith("data:image"), str(r))
    await c2.close(); await c.close()


GRUPPEN = "JSON.stringify(KL.klasse().aktuell?.gruppen||null)"


async def t_gruppen(b):
    c, p = await neu(b, "gruppen")
    await p.click("#kwGLos"); await p.wait_for_timeout(2600); a = await p.evaluate(GRUPPEN)
    pruefe("Nach dem ersten Bilden noch kein Rückgängig-Knopf", await p.locator("#kwGZurueck").count() == 0)
    await p.click("#kwGLos"); await p.wait_for_timeout(2600); b_ = await p.evaluate(GRUPPEN)
    await p.keyboard.press("Control+z"); await p.wait_for_timeout(400)
    pruefe("Strg+Z holt die alte Einteilung zurück", a != b_ and await p.evaluate(GRUPPEN) == a)
    await p.click("#kwGLos"); await p.wait_for_timeout(2600)
    da = await p.locator("#kwGZurueck").count()
    if da:
        await p.click("#kwGZurueck"); await p.wait_for_timeout(400)
    pruefe("Knopf „Rückgängig“ holt sie auch zurück", da == 1 and await p.evaluate(GRUPPEN) == a)
    await c.close()


async def main():
    nur = sys.argv[1:]
    async with async_playwright() as pw:
        b = await pw.chromium.launch(args=["--autoplay-policy=no-user-gesture-required"])
        for f in (t_wach, t_timer, t_zweiter, t_mikro, t_ziehen, t_tagesplan, t_stift, t_gruppen, t_hand, t_pult, t_teilen):
            if nur and f.__name__[2:] not in nur:
                continue
            try:
                await f(b)
            except Exception as e:
                pruefe(f.__name__ + " abgebrochen", False, str(e)[:700])
        await b.close()
    print(f"\n{sum(ergebnis)} von {len(ergebnis)} Prüfungen bestanden")
    sys.exit(0 if all(ergebnis) else 1)


asyncio.run(main())
