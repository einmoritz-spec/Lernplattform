"""Prüft Abläufe im Tafeltool, die man nicht am Layout sieht: Display wach, Timer behalten (Neuladen, zweiter Bildschirm),
Mikrofon, Namen ziehen, Tagesplan (Wochenende, angetippte Stunde), Rückgängig bei Stift und Gruppen.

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
        for f in (t_wach, t_timer, t_zweiter, t_mikro, t_ziehen, t_tagesplan, t_stift, t_gruppen):
            if nur and f.__name__[2:] not in nur:
                continue
            try:
                await f(b)
            except Exception as e:
                pruefe(f.__name__ + " abgebrochen", False, str(e).split("\n")[0][:200])
        await b.close()
    print(f"\n{sum(ergebnis)} von {len(ergebnis)} Prüfungen bestanden")
    sys.exit(0 if all(ergebnis) else 1)


asyncio.run(main())
