#!/usr/bin/env python3
"""Prüft die Bildschirmtastatur (gemeinsam/tastatur.js) im Englischbereich mit echten Touch-Gesten.
Aufruf (im Repo): python3 gemeinsam/tools/tastatur_pruefen.py [--nur NAME] [--bilder ORDNER]
Braucht Python-Playwright und Chrome/Chromium. Startet selbst einen kleinen Webserver.
Bildschirmfotos landen in /tmp/tastatur (oder --bilder)."""
import asyncio, os, sys, socket, subprocess, time, json, argparse
from playwright.async_api import async_playwright

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
ap = argparse.ArgumentParser(); ap.add_argument("--nur", default=""); ap.add_argument("--bilder", default="/tmp/tastatur")
ARGS = ap.parse_args()
os.makedirs(ARGS.bilder, exist_ok=True)
CHROME = next((p for p in ["/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser"] if os.path.exists(p)), None)

def freier_port():
    s = socket.socket(); s.bind(("127.0.0.1", 0)); p = s.getsockname()[1]; s.close(); return p
PORT = freier_port()
BASIS = f"http://127.0.0.1:{PORT}/englisch/"
ERG = []
def pruefe(name, ok, info=""):
    ERG.append((name, bool(ok), info)); print(("  ✓ " if ok else "  ✗ ") + name + (f"  ({info})" if info and not ok else ""))

GERAETE = {
    "handy": dict(viewport={"width": 412, "height": 860}, device_scale_factor=2, is_mobile=True, has_touch=True),
    "tablet": dict(viewport={"width": 600, "height": 900}, device_scale_factor=2, is_mobile=True, has_touch=True),
    "quer": dict(viewport={"width": 960, "height": 540}, device_scale_factor=2, is_mobile=True, has_touch=True),
    "pc": dict(viewport={"width": 1280, "height": 800}, device_scale_factor=1, is_mobile=False, has_touch=False),
}

class Seite:
    def __init__(self, ctx, page, cdp): self.ctx, self.p, self.cdp = ctx, page, cdp
    async def geh(self, pfad, warte=900):
        await self.p.goto(BASIS + pfad); await self.p.wait_for_timeout(warte)
    async def js(self, code, arg=None): return await self.p.evaluate(code, arg)
    async def punkt(self, sel, nth=0):
        r = await self.js("([s,n]) => { const e = document.querySelectorAll(s)[n]; if(!e) return null; if(!e.closest('#lpt-tastatur, #lpt-chip')){ const q = e.getBoundingClientRect(), k = document.querySelector('#lpt-tastatur[data-offen]'), u = Math.min(innerHeight - 70, k ? k.getBoundingClientRect().top - 30 : 1e9); if(q.top < 70 || q.bottom > u) window.scrollBy(0, q.top - Math.max(90, u / 2 - q.height / 2)); } const r = e.getBoundingClientRect(); return [r.left + r.width/2, r.top + r.height/2]; }", [sel, nth])
        if not r: raise RuntimeError("nicht gefunden: " + sel)
        return r
    async def touch(self, art, x=0, y=0):
        pts = [] if art == "touchEnd" else [{"x": x, "y": y, "id": 1, "radiusX": 4, "radiusY": 4, "force": 1}]
        await self.cdp.send("Input.dispatchTouchEvent", {"type": art, "touchPoints": pts})
    async def tipp(self, x, y, dauer=40):
        await self.touch("touchStart", x, y); await self.p.wait_for_timeout(dauer); await self.touch("touchEnd"); await self.p.wait_for_timeout(30)
    async def tipp_el(self, sel, nth=0, warte=250):
        x, y = await self.punkt(sel, nth); await self.tipp(x, y); await self.p.wait_for_timeout(warte)
    async def taste(self, f):  # Funktionstaste oder Zeichen (data-k)
        sel = (f"#lpt-tastatur [data-f='{f}']" if f in ("vor", "nach", "weg") else f"#lpt-tastatur .lpt-an [data-f='{f}']") if len(f) > 1 else f"#lpt-tastatur .lpt-an [data-k=\"{f}\"]"
        x, y = await self.punkt(sel); await self.tipp(x, y)
    async def halte(self, sel, ms, wege=()):
        x, y = await self.punkt(sel); await self.touch("touchStart", x, y)
        await self.p.wait_for_timeout(ms)
        for dx, dy in wege:
            await self.touch("touchMove", x + dx, y + dy); await self.p.wait_for_timeout(60)
        await self.touch("touchEnd"); await self.p.wait_for_timeout(60)
    async def tippe(self, text, roh=False):
        for ch in text:
            if roh:
                await self.taste({" ": "space", "\n": "enter"}.get(ch, ch)); continue
            ebene = await self.js("() => document.querySelector('#lpt-tastatur')?.dataset.ebene")
            if ch == " ": await self.taste("space"); continue
            if ch == "\n": await self.taste("enter"); continue
            if ch.isalpha() and ch.isascii() or ch in "äöüß":
                if ebene != "buchstaben": await self.taste("buchstaben")
                if ch.isupper():
                    z = await self.js("() => document.querySelector('#lpt-tastatur .lpt-an [data-f=shift]').dataset.zustand")
                    if z == "aus": await self.taste("shift")
                elif await self.js("() => document.querySelector('#lpt-tastatur .lpt-an [data-f=shift]')?.dataset.zustand") == "einmal":
                    await self.taste("shift")
                await self.taste(ch.lower()); continue
            if await self.js("(c) => !!document.querySelector(`#lpt-tastatur .lpt-an [data-k=\"${CSS.escape(c)}\"]`)", ch):
                await self.taste(ch); continue
            await self.taste("zahlen"); await self.taste(ch)
    async def offen(self): return await self.js("() => document.querySelector('#lpt-tastatur')?.dataset.offen === '1'")
    async def wert(self): return await self.js("() => document.activeElement.value")
    async def foto(self, name): await self.p.screenshot(path=os.path.join(ARGS.bilder, name + ".png"))
    async def kb_oben(self): return await self.js("() => { const k = document.querySelector('#lpt-tastatur'); return k ? k.getBoundingClientRect().top : innerHeight; }")
    async def feld_rect(self): return await self.js("() => { const r = document.activeElement.getBoundingClientRect(); return [r.top, r.bottom]; }")

async def neue_seite(browser, geraet, vorher=None):
    ctx = await browser.new_context(**GERAETE[geraet])
    if vorher: await ctx.add_init_script(vorher)
    page = await ctx.new_page()
    page.on("pageerror", lambda e: ERG.append(("Seitenfehler: " + str(e)[:160], False, "")) or print("  ✗ Seitenfehler:", e))
    cdp = await ctx.new_cdp_session(page)
    return Seite(ctx, page, cdp)

LUECKEN = "#/grammatik/zeiten/simple-present/lueckentexte"
SAETZE = "#/grammatik/zeiten/simple-present/uebungen"
FREI = "#/schreiben/schreibtraining/fragen-ganze-saetze"
SCHRITTE = "#/schreiben/schreibtraining/schritte-email-brieffreundin"

async def t_luecken(b):
    s = await neue_seite(b, "handy"); await s.geh("#/grammatik"); await s.js("(h) => { location.hash = h; }", LUECKEN[1:]); await s.p.wait_for_timeout(900)
    pruefe("Lücken haben inputmode=none", await s.js("() => [...document.querySelectorAll('input.blank')].every(i => i.inputMode === 'none')"))
    await s.tipp_el("input.blank", 0)
    pruefe("öffnet beim Antippen", await s.offen())
    pruefe("Sprungleiste bei mehreren Lücken", await s.js("() => !document.querySelector('#lpt-tastatur').hasAttribute('data-schmal')"))
    pruefe("Zähler 1 / 5", await s.js("() => document.querySelector('#lpt-tastatur .lpt-zahl').textContent.replace(/\\s/g,'') === '1/5'"))
    pruefe("Enter zeigt weiter", await s.js("() => document.querySelector('#lpt-tastatur .lpt-an [data-f=enter]').dataset.art === 'weiter'"))
    await s.tippe("get up")
    pruefe("Text getippt", await s.wert() == "get up", await s.wert())
    t, bo = await s.feld_rect(); pruefe("Feld über der Tastatur", bo <= await s.kb_oben() - 4, f"{bo} / {await s.kb_oben()}")
    await s.foto("handy-luecke")
    await s.taste("enter")
    pruefe("Enter springt zur 2. Lücke", await s.js("() => document.activeElement === document.querySelectorAll('input.blank')[1]"))
    pruefe("bleibt offen nach Enter", await s.offen())
    await s.taste("nach")
    pruefe("› springt zur 3. Lücke", await s.js("() => document.activeElement === document.querySelectorAll('input.blank')[2]"))
    await s.taste("vor"); await s.taste("vor")
    pruefe("‹ zurück zur 1. Lücke", await s.js("() => document.activeElement === document.querySelectorAll('input.blank')[0]"))
    await s.js("() => { const b = [...document.querySelectorAll('input.blank')]; b.slice(1).forEach((i, n) => i.value = ['have','walk','starts','do'][n]); }")
    await s.js("() => document.querySelectorAll('input.blank')[4].focus()")
    pruefe("Enter in letzter Lücke zeigt ✓", await s.js("() => document.querySelector('#lpt-tastatur .lpt-an [data-f=enter]').dataset.art === 'fertig'"))
    await s.taste("enter"); await s.p.wait_for_timeout(200)
    pruefe("letzte Lücke prüft", await s.js("() => document.querySelectorAll('input.blank.ok').length >= 4"))
    await s.foto("handy-geprueft")
    # Zurück-Geste
    h = await s.js("() => location.hash")
    await s.tipp_el("input.blank", 1); pruefe("wieder offen", await s.offen())
    await s.js("() => history.back()"); await s.p.wait_for_timeout(400)
    pruefe("Zurück schließt Tastatur", not await s.offen())
    pruefe("Zurück bleibt auf der Seite", await s.js("() => location.hash") == h)
    await s.js("() => history.back()"); await s.p.wait_for_timeout(600)
    hz = await s.js("() => location.hash"); pruefe("zweites Zurück wechselt die Seite", hz != h and hz.startswith("#/grammatik"), hz)
    # Antippen außerhalb schließt
    await s.geh(LUECKEN); await s.tipp_el("input.blank", 0)
    await s.tipp(200, 300); await s.p.wait_for_timeout(300)
    pruefe("Tippen daneben schließt", not await s.offen())
    await s.ctx.close()

async def t_tippen(b):
    s = await neue_seite(b, "handy"); await s.geh(SAETZE); await s.tipp_el("input.blank", 0)
    await s.taste("shift")
    pruefe("Shift einmal", await s.js("() => document.querySelector('#lpt-tastatur .lpt-an [data-f=shift]').dataset.zustand === 'einmal'"))
    await s.taste("h"); await s.taste("e")
    pruefe("nur ein Großbuchstabe", await s.wert() == "He", await s.wert())
    x, y = await s.punkt("#lpt-tastatur .lpt-an [data-f=shift]"); await s.tipp(x, y); await s.p.wait_for_timeout(60); await s.tipp(x, y)
    pruefe("Doppeltipp = Feststelltaste", await s.js("() => document.querySelector('#lpt-tastatur .lpt-an [data-f=shift]').dataset.zustand === 'fest'"))
    await s.taste("l"); await s.taste("l")
    pruefe("Feststelltaste hält", await s.wert() == "HeLL", await s.wert())
    await s.taste("shift"); await s.taste("del"); await s.taste("del")
    pruefe("Löschen einzeln", await s.wert() == "He", await s.wert())
    # Langdruck é
    await s.halte("#lpt-tastatur .lpt-an [data-k=e]", 520, [(4, -40)])
    pruefe("Langdruck e → é", await s.wert() == "Heé", await s.wert())
    await s.foto("handy-tippen")
    # Tippen mitten im Wort: Schreibmarke per Browser setzen und dann tippen
    await s.js("() => { const i = document.activeElement; i.value = 'plas'; i.setSelectionRange(3, 3); }")
    await s.taste("y")
    pruefe("Einfügen an der Schreibmarke", await s.wert() == "plays", await s.wert())
    await s.js("() => document.activeElement.setSelectionRange(0, 5)")
    await s.taste("w"); await s.taste("o")
    pruefe("Markierung wird ersetzt", await s.wert() == "wo", await s.wert())
    # Leertaste wischen verschiebt die Schreibmarke
    await s.js("() => { const i = document.activeElement; i.value = 'works'; i.setSelectionRange(5, 5); }")
    await s.halte("#lpt-tastatur .lpt-an [data-f=space]", 60, [(-12, 0), (-24, 0), (-36, 0), (-48, 0)])
    pos = await s.js("() => document.activeElement.selectionStart")
    pruefe("Leertaste wischen bewegt Marke", pos is not None and pos < 5, str(pos))
    pruefe("Wischen fügt kein Leerzeichen ein", await s.wert() == "works", await s.wert())
    # Löschen gedrückt halten: erst Zeichen, dann Wörter
    await s.js("() => { const i = document.activeElement; i.value = 'one two three four five six'; i.setSelectionRange(i.value.length, i.value.length); i.dispatchEvent(new Event('input', {bubbles:true})); }")
    await s.halte("#lpt-tastatur .lpt-an [data-f=del]", 900)
    v1 = await s.wert(); pruefe("Halten löscht mehrere Zeichen", len(v1) < 23 and len(v1) > 5, v1)
    await s.halte("#lpt-tastatur .lpt-an [data-f=del]", 2600)
    v2 = await s.wert(); pruefe("langes Halten löscht wortweise bis leer", v2 == "" or len(v2) <= 4, v2)
    # Zahlen und Zeichen
    await s.taste("zahlen"); pruefe("Zahlenebene", await s.js("() => document.querySelector('#lpt-tastatur').dataset.ebene === 'zahlen'"))
    await s.taste("1"); await s.taste("2"); await s.taste("zeichen")
    pruefe("Zeichenebene", await s.js("() => document.querySelector('#lpt-tastatur').dataset.ebene === 'zeichen'"))
    await s.taste("+"); await s.foto("handy-zeichen"); await s.taste("buchstaben")
    pruefe("Zahlen und Zeichen getippt", (await s.wert()).endswith("12+"), await s.wert())
    await s.taste("'")
    pruefe("Apostroph", (await s.wert()).endswith("'"), await s.wert())
    await s.ctx.close()

async def t_frei(b):
    s = await neue_seite(b, "tablet"); await s.geh(FREI); await s.tipp_el("textarea", 0)
    pruefe("Freitext: schmale Fassung ohne Sprungleiste", await s.js("() => document.querySelector('#lpt-tastatur').hasAttribute('data-schmal')"))
    pruefe("Freitext: Enter = neue Zeile", await s.js("() => document.querySelector('#lpt-tastatur .lpt-an [data-f=enter]').dataset.art === 'zeile'"))
    pruefe("Großbuchstabe am Anfang", await s.js("() => document.querySelector('#lpt-tastatur .lpt-an [data-f=shift]').dataset.zustand === 'einmal'"))
    await s.tippe("mia is twelve. she", roh=True)
    pruefe("Satzanfang groß", await s.wert() == "Mia is twelve. She", await s.wert())
    await s.taste("enter"); await s.tippe("ok", roh=True)
    pruefe("Zeilenumbruch", await s.wert() == "Mia is twelve. She\nOk", repr(await s.wert()))
    # langer Text: Schreibmarke bleibt sichtbar
    lang = "\\n".join(["Line number %d is here." % i for i in range(30)])
    await s.js(f"() => {{ const t = document.activeElement; t.value = '{lang}'; t.setSelectionRange(t.value.length, t.value.length); t.dispatchEvent(new Event('input', {{bubbles:true}})); }}")
    await s.tippe(" end", roh=True)
    await s.p.wait_for_timeout(300)
    m = await s.js("() => window.Bildschirmtastatur && Bildschirmtastatur.markePos && Bildschirmtastatur.markePos()")
    kb = await s.kb_oben()
    fr = await s.feld_rect()
    pruefe("Schreibmarke über der Tastatur", m and m[1] <= kb and m[0] >= 0, f"{m} / {kb}")
    pruefe("Schreibmarke im sichtbaren Teil des Feldes", m and m[0] >= fr[0] - 1 and m[1] <= fr[1] + 1, f"{m} / {fr}")
    await s.foto("tablet-freitext")
    await s.ctx.close()
    # Gliedern: mehrere Felder in einer Karte → Sprungleiste, Ideen: deutsche Belegung
    s = await neue_seite(b, "handy"); await s.geh(SCHRITTE); await s.tipp_el("textarea[data-k=ideen]")
    pruefe("Ideen: deutsche Belegung", await s.js("() => document.querySelector('#lpt-tastatur').dataset.sprache === 'de' && !!document.querySelector('#lpt-tastatur .lpt-an [data-k=ü]')"))
    await s.tippe("Hobbys: Gitarre")
    pruefe("Ideen getippt", await s.wert() == "Hobbys: Gitarre", await s.wert())
    await s.taste("sprache")
    pruefe("Umschalten auf Englisch", await s.js("() => document.querySelector('#lpt-tastatur').dataset.sprache === 'en'"))
    await s.foto("handy-ideen")
    await s.tipp_el("textarea[data-k=plan0]")
    pruefe("Gliedern: Sprungleiste", await s.js("() => !document.querySelector('#lpt-tastatur').hasAttribute('data-schmal')"))
    await s.ctx.close()

async def t_vokabel(b):
    s = await neue_seite(b, "handy", "localStorage.setItem('lae.settings', JSON.stringify({vtDir:'de'}))")
    await s.geh("#/wortschatz/themen/schule-alltag")
    n = await s.js("() => document.querySelectorAll('.vt-in').length")
    if not n:
        pruefe("Vokabeltest gefunden", False, "kein .vt-in"); await s.ctx.close(); return
    pruefe("kein Öffnen bei automatischem Fokus", not await s.offen())
    await s.tipp_el(".vt-in")
    pruefe("Vokabeltest Englisch→Deutsch: QWERTZ", await s.js("() => document.querySelector('#lpt-tastatur').dataset.sprache === 'de'"))
    await s.tippe("xyz"); await s.taste("enter"); await s.p.wait_for_timeout(250)
    pruefe("Enter prüft im Vokabeltest", await s.js("() => !!document.querySelector('.vt-fb .gen-fb')"))
    await s.taste("enter"); await s.p.wait_for_timeout(250)
    pruefe("Enter: nächstes Wort, Tastatur bleibt", await s.offen() and await s.wert() == "")
    await s.foto("handy-vokabeltest")
    await s.ctx.close()

async def t_suche_wortliste(b):
    s = await neue_seite(b, "handy"); await s.geh("#/grammatik")
    await s.js("() => document.querySelector('[data-tool=menu]').click()"); await s.p.wait_for_timeout(250)
    ok = await s.js("() => { const a = document.querySelector('[data-act=search]'); if(a){ a.click(); return true; } return false; }")
    await s.p.wait_for_timeout(500)
    if ok:
        await s.tipp_el(".dialog-head input")
        pruefe("Suche: offen, Lupe", await s.offen() and await s.js("() => document.querySelector('#lpt-tastatur .lpt-an [data-f=enter]').dataset.art === 'suche'"))
        await s.tippe("simple past"); await s.p.wait_for_timeout(300)
        pruefe("Suche findet Treffer", await s.js("() => document.querySelectorAll('.result-item').length > 0"))
        await s.foto("handy-suche")
        await s.taste("enter"); await s.p.wait_for_timeout(600)
        pruefe("Enter öffnet Treffer", await s.js("() => !document.querySelector('.overlay:not([hidden]) .dialog-head input')"))
    else: pruefe("Suche im Menü gefunden", False)
    await s.geh("#/wortliste")
    await s.tipp_el("input[data-en]"); await s.tippe("rabbit")
    await s.taste("nach")
    pruefe("Wortliste: Deutsch-Feld QWERTZ", await s.js("() => document.querySelector('#lpt-tastatur').dataset.sprache === 'de'"))
    await s.tippe("Kaninchen"); await s.taste("enter"); await s.p.wait_for_timeout(300)
    pruefe("Wortliste: Enter fügt hinzu", await s.js("() => JSON.parse(localStorage.getItem('lae.words')||'[]').some(w => w.en === 'rabbit')"))
    await s.ctx.close()

async def t_hardware(b):
    s = await neue_seite(b, "tablet"); await s.geh(SAETZE); await s.tipp_el("input.blank", 0)
    await s.p.keyboard.press("a"); await s.p.wait_for_timeout(250)
    pruefe("echte Taste: Tastatur tritt zurück", not await s.offen())
    pruefe("echte Taste: Systemverhalten zurück", await s.js("() => document.activeElement.inputMode !== 'none'"))
    pruefe("echte Taste wird getippt", await s.wert() == "a", await s.wert())
    pruefe("Knopf zum Zurückholen", await s.js("() => { const c = document.querySelector('#lpt-chip'); return !!c && !c.hidden && c.getBoundingClientRect().width > 0; }"))
    await s.foto("tablet-hardware")
    await s.tipp_el("#lpt-chip"); await s.p.wait_for_timeout(250)
    pruefe("Knopf holt Tastatur zurück", await s.offen())
    await s.ctx.close()

async def t_quer(b):
    s = await neue_seite(b, "quer"); await s.geh(SAETZE)
    await s.tipp_el("input.blank", 2)
    await s.p.wait_for_timeout(350)
    pruefe("Querformat: Kopfzeile weicht", await s.js("() => document.documentElement.classList.contains('lpt-eng') && document.querySelector('.topbar').getBoundingClientRect().bottom <= 1"))
    t, bo = await s.feld_rect(); pruefe("Querformat: Feld sichtbar", t >= 0 and bo <= await s.kb_oben() - 4, f"{t},{bo}")
    await s.foto("quer-luecke")
    await s.tipp(900, 80); await s.p.wait_for_timeout(400)
    pruefe("Querformat: Kopfzeile kommt zurück", await s.js("() => !document.documentElement.classList.contains('lpt-eng') && document.querySelector('.topbar').getBoundingClientRect().bottom > 10"))
    await s.ctx.close()

async def t_einstellungen(b):
    s = await neue_seite(b, "handy", "localStorage.setItem('lernplattform:tastatur', JSON.stringify({an:false}))")
    await s.geh(SAETZE)
    pruefe("aus: kein inputmode=none", await s.js("() => [...document.querySelectorAll('input.blank')].every(i => i.inputMode !== 'none')"))
    await s.tipp_el("input.blank", 0); pruefe("aus: öffnet nicht", not await s.offen())
    await s.ctx.close()
    s = await neue_seite(b, "pc"); await s.geh(SAETZE)
    pruefe("PC: standardmäßig aus", await s.js("() => [...document.querySelectorAll('input.blank')].every(i => i.inputMode !== 'none') && !document.querySelector('#lpt-tastatur[data-offen=\"1\"]')"))
    await s.p.click("input.blank"); await s.p.keyboard.type("plays")
    pruefe("PC: normales Tippen", await s.js("() => document.activeElement.value") == "plays")
    await s.ctx.close()
    s = await neue_seite(b, "handy", "localStorage.setItem('lernplattform:tastatur', JSON.stringify({aussehen:'navy'}))")
    await s.geh(LUECKEN); await s.tipp_el("input.blank", 0)
    pruefe("Aussehen Navy", await s.js("() => document.querySelector('#lpt-tastatur').classList.contains('lpt-navy')"))
    await s.foto("handy-navy")
    await s.ctx.close()

async def t_extra(b):
    # Antippen mitten im Wort: Browser setzt die Schreibmarke, die Tastatur tippt dort weiter
    s = await neue_seite(b, "handy"); await s.geh(SAETZE); await s.tipp_el("input.blank", 0)
    await s.tippe("plas")
    r = await s.js("() => { const i = document.activeElement, cs = getComputedStyle(i), c = document.createElement('canvas').getContext('2d'); c.font = cs.font; const w = c.measureText('plas').width, b = i.getBoundingClientRect(); const links = b.left + (b.width - w) / 2; return [links + c.measureText('pla').width + 1, b.top + b.height / 2]; }")
    await s.tipp(r[0], r[1]); await s.p.wait_for_timeout(250)
    pruefe("Antippen im Wort setzt die Marke", await s.js("() => document.activeElement.selectionStart") == 3, str(await s.js("() => document.activeElement.selectionStart")))
    await s.taste("y")
    pruefe("Tippen an der angetippten Stelle", await s.wert() == "plays", await s.wert())
    pruefe("bleibt offen beim Antippen im Feld", await s.offen())
    # ruckelfrei: keine Eingabe-Ereignisse über 50 ms
    await s.js("() => { window.__lang = []; new PerformanceObserver(l => l.getEntries().forEach(e => window.__lang.push([e.name, Math.round(e.processingEnd - e.processingStart)]))).observe({ type: 'event', durationThreshold: 16, buffered: false }); }")
    await s.tipp_el("input.blank", 2); await s.tippe("works hard"); await s.taste("enter"); await s.tippe("like it")
    lang = await s.js("() => window.__lang.filter(x => x[1] > 12)")
    pruefe("Tippen ohne Ruckeln (keine Taste braucht über 12 ms Rechenzeit)", not lang, str(lang)[:200])
    # Ziffernblock für Zahlenfelder (Mathe später)
    await s.js("() => { const c = document.querySelector('.card'); const i = document.createElement('input'); i.id = 'zf'; i.setAttribute('data-tastatur', 'ziffern'); c.prepend(i); }")
    await s.p.wait_for_timeout(100)
    await s.tipp_el("#zf")
    pruefe("Ziffernblock", await s.js("() => document.querySelector('#lpt-tastatur').dataset.ebene === 'ziffern'"))
    await s.tippe("12,5")
    pruefe("Ziffern tippen", await s.js("() => document.querySelector('#zf').value") == "12,5", await s.js("() => document.querySelector('#zf').value"))
    w = await s.js("() => document.querySelector('#lpt-tastatur .lpt-an .lpt-reihe').getBoundingClientRect().width")
    pruefe("Ziffernblock schmal genug", w <= 460, str(w))
    await s.foto("handy-ziffern")
    await s.ctx.close()
    # Schreibheft: Feld wächst mit, Schreibmarke bleibt sichtbar
    seed = "localStorage.setItem('lae.texts', JSON.stringify([{id:'t1', title:'Mein Text', text:'', created:1, updated:1, versions:[], feedback:[]}]))"
    s = await neue_seite(b, "handy", seed); await s.geh("#/schreibheft/t1")
    await s.tipp_el("textarea.nb-ta")
    pruefe("Schreibheft: offen", await s.offen())
    for i in range(6): await s.tippe("this is my text", roh=True); await s.taste("enter")
    await s.p.wait_for_timeout(300)
    m = await s.js("() => Bildschirmtastatur.markePos()"); kb = await s.kb_oben()
    pruefe("Schreibheft: Schreibmarke über der Tastatur", m and 0 <= m[0] and m[1] <= kb, f"{m} / {kb}")
    await s.foto("handy-schreibheft")
    await s.ctx.close()
    # Einstellungen: Schalter im Dialog
    s = await neue_seite(b, "handy"); await s.geh(SAETZE)
    await s.js("() => document.querySelector('[data-tool=menu]').click()"); await s.p.wait_for_timeout(250)
    await s.js("() => document.querySelector('[data-act=einstellungen], [data-act=settings]')?.click() || [...document.querySelectorAll('[data-act]')].find(a => /Einstellungen/.test(a.textContent))?.click()")
    await s.p.wait_for_timeout(400)
    pruefe("Einstellungen: Zeile Bildschirmtastatur", await s.js("() => !!document.querySelector('.dialog [data-tk=an]')"))
    await s.foto("handy-einstellungen")
    await s.js("() => { const x = document.querySelector('.dialog [data-tk=an]'); x.value = '0'; x.dispatchEvent(new Event('change')); }")
    pruefe("Einstellungen: aus blendet Unterpunkte aus", await s.js("() => [...document.querySelectorAll('.dialog [data-tk-mehr]')].every(r => r.hidden)"))
    pruefe("Einstellungen: aus gibt Felder frei", await s.js("() => [...document.querySelectorAll('input.blank')].every(i => i.inputMode !== 'none')"))
    await s.js("() => { const x = document.querySelector('.dialog [data-tk=an]'); x.value = '1'; x.dispatchEvent(new Event('change')); }")
    pruefe("Einstellungen: an stellt Felder um", await s.js("() => [...document.querySelectorAll('input.blank')].every(i => i.inputMode === 'none')"))
    await s.ctx.close()

async def t_installierbar(b):
    s = await neue_seite(b, "handy"); await s.p.goto(f"http://127.0.0.1:{PORT}/englisch/"); await s.p.wait_for_timeout(500)
    d = await s.js("() => fetch('../manifest.webmanifest').then(r => r.json())")
    pruefe("Manifest Lernplattform: PNG und maskable", d.get("name") == "Lernplattform" and any(i.get("purpose") == "maskable" for i in d["icons"]))
    await s.ctx.close()
    for fach, name in [("englisch/?nur=englisch", "Englisch"), ("mathe/?nur=mathe", "Mathe"), ("grundschule/?nur=grundschule", "Grundschule"), ("mathe/", "Lernplattform")]:
        s = await neue_seite(b, "handy"); await s.p.goto(f"http://127.0.0.1:{PORT}/{fach}"); await s.p.wait_for_timeout(1500)
        m = await s.cdp.send("Page.getAppManifest")
        d = json.loads(m.get("data") or "{}")
        ok = d.get("name") == name and any(i.get("type") == "image/png" and i.get("sizes") == "512x512" for i in d.get("icons", [])) and any("maskable" in i.get("purpose", "") for i in d.get("icons", []))
        pruefe(f"Manifest {name}: eigener Name, PNG und maskable", ok and not m.get("errors"), str(m.get("errors") or d.get("name")))
        try:
            fehler = (await s.cdp.send("Page.getInstallabilityErrors")).get("installabilityErrors", [])
            fehler = [f for f in fehler if f.get("errorId") not in ("not-from-secure-origin", "no-acceptable-icon") or True]
            pruefe(f"{name} installierbar", not [f for f in fehler if f.get("errorId") not in ("not-from-secure-origin", "in-incognito")], str([f.get("errorId") for f in fehler]))
        except Exception as e: pruefe(f"{name} installierbar (Abfrage)", False, repr(e)[:120])
        await s.ctx.close()

async def t_ebenenwechsel(b):
    # Fehler vom 17.12.: 123 tippen → Tasten werden neu gebaut → Langdruck-Übersetzung der Seite öffnete „abc“
    s = await neue_seite(b, "handy"); await s.geh(SAETZE); await s.tipp_el("input.blank", 0)
    for f in ["zahlen", "buchstaben", "zahlen", "zeichen", "zahlen", "buchstaben"]:
        await s.taste(f); await s.p.wait_for_timeout(700)
        pruefe(f"Ebenenwechsel ({f}): keine Wort-Übersetzung", await s.js("() => document.querySelector('#popover').hidden"))
    pruefe("Ebenenwechsel: Feld bleibt aktiv", await s.js("() => document.activeElement.matches('input.blank')"))
    await s.taste("shift"); await s.p.wait_for_timeout(700)
    await s.halte("#lpt-tastatur .lpt-an [data-k=e]", 700)
    pruefe("Langdruck auf Taste: keine Wort-Übersetzung", await s.js("() => document.querySelector('#popover').hidden"))
    # Popup der Wort-Übersetzung: eigenes Feld ohne Sprungleiste über die ganze Seite
    await s.js("() => { const p = document.querySelector('#popover'); const i = document.createElement('input'); i.id = 'pz'; i.dataset.tastatur = 'de'; p.replaceChildren(i); p.style.left = '20px'; p.style.top = (scrollY + 200) + 'px'; p.hidden = false; }")
    await s.tipp_el("#pz")
    pruefe("Popover-Feld: keine Sprungleiste über die Seite", await s.js("() => document.querySelector('#lpt-tastatur').hasAttribute('data-schmal')"))
    await s.ctx.close()

TESTS = [t_ebenenwechsel, t_luecken, t_tippen, t_frei, t_vokabel, t_suche_wortliste, t_hardware, t_quer, t_einstellungen, t_extra, t_installierbar]

async def main():
    srv = subprocess.Popen([sys.executable, "-m", "http.server", str(PORT), "--bind", "127.0.0.1"], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(0.6)
    try:
        async with async_playwright() as p:
            b = await p.chromium.launch(**({"executable_path": CHROME} if CHROME else {}), args=["--no-sandbox"])
            for t in TESTS:
                if ARGS.nur and ARGS.nur not in t.__name__: continue
                print(t.__name__[2:])
                try: await t(b)
                except Exception as e: pruefe(t.__name__ + " lief durch", False, repr(e)[:300])
            await b.close()
    finally: srv.terminate()
    falsch = [e for e in ERG if not e[1]]
    print(f"\n{len(ERG) - len(falsch)} von {len(ERG)} Prüfungen bestanden." + (" Bilder: " + ARGS.bilder))
    sys.exit(1 if falsch else 0)

asyncio.run(main())
