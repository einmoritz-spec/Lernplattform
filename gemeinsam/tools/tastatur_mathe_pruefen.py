#!/usr/bin/env python3
"""Prüft die Bildschirmtastatur im Mathebereich mit echten Touch-Gesten.
Aufruf (im Repo): python3 gemeinsam/tools/tastatur_mathe_pruefen.py [--nur NAME] [--bilder ORDNER]
Braucht Python-Playwright und Chrome/Chromium. Startet selbst einen kleinen Webserver.
Plan: gemeinsam/plan/TASTATUR_MATHE_PLAN.md"""
import asyncio, os, sys, socket, subprocess, time, argparse
from playwright.async_api import async_playwright

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
ap = argparse.ArgumentParser(); ap.add_argument("--nur", default=""); ap.add_argument("--bilder", default="/tmp/tastatur-mathe")
ARGS = ap.parse_args()
os.makedirs(ARGS.bilder, exist_ok=True)
CHROME = next((p for p in ["/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser"] if os.path.exists(p)), None)

def freier_port():
    s = socket.socket(); s.bind(("127.0.0.1", 0)); p = s.getsockname()[1]; s.close(); return p
PORT = freier_port()
BASIS = f"http://127.0.0.1:{PORT}/mathe/index.html"
ERG = []
def pruefe(name, ok, info=""):
    ERG.append((name, bool(ok), info)); print(("  ✓ " if ok else "  ✗ ") + name + (f"  ({info})" if info and not ok else ""))

GERAETE = {
    "handy": dict(viewport={"width": 412, "height": 915}, device_scale_factor=2, is_mobile=True, has_touch=True),
    "tablet": dict(viewport={"width": 800, "height": 1280}, device_scale_factor=1.5, is_mobile=True, has_touch=True),
    "quer": dict(viewport={"width": 1280, "height": 800}, device_scale_factor=1.5, is_mobile=True, has_touch=True),
    "pc": dict(viewport={"width": 1280, "height": 800}, device_scale_factor=1, is_mobile=False, has_touch=False),
}
KB = "#lpt-tastatur"

class Seite:
    def __init__(self, ctx, page, cdp): self.ctx, self.p, self.cdp = ctx, page, cdp
    async def geh(self, route, warte=1300):
        await self.p.goto(BASIS + "#" + route); await self.p.reload(); await self.p.wait_for_timeout(warte)
    async def js(self, code, arg=None): return await self.p.evaluate(code, arg)
    async def punkt(self, sel, nth=0):
        r = await self.js("([s,n]) => { const e = document.querySelectorAll(s)[n]; if(!e) return null; if(!e.closest('#lpt-tastatur')){ const q = e.getBoundingClientRect(); if(q.top < 70 || q.bottom > innerHeight - 330) window.scrollBy(0, q.top - 160); } const r = e.getBoundingClientRect(); return [r.left + r.width/2, r.top + r.height/2]; }", [sel, nth])
        if not r: raise RuntimeError("nicht gefunden: " + sel)
        return r
    async def touch(self, art, x=0, y=0):
        pts = [] if art == "touchEnd" else [{"x": x, "y": y, "id": 1, "radiusX": 4, "radiusY": 4, "force": 1}]
        await self.cdp.send("Input.dispatchTouchEvent", {"type": art, "touchPoints": pts})
    async def tipp(self, x, y, dauer=40):
        await self.touch("touchStart", x, y); await self.p.wait_for_timeout(dauer); await self.touch("touchEnd"); await self.p.wait_for_timeout(40)
    async def tipp_el(self, sel, nth=0, warte=300):
        x, y = await self.punkt(sel, nth); await self.tipp(x, y); await self.p.wait_for_timeout(warte)
    async def taste(self, t):
        """t: 'm:name' (Mathe-Taste), 'f:name' (Funktionstaste) oder Zeichen."""
        if t.startswith("m:"): sel = f"{KB} .lpt-an [data-m='{t[2:]}']"
        elif t.startswith("f:"): sel = f"{KB} .lpt-an [data-f='{t[2:]}'], {KB} .lpt-extra [data-f='{t[2:]}']"
        else: sel = f"{KB} .lpt-an [data-k=\"{t}\"], {KB} .lpt-extra [data-k=\"{t}\"]"
        x, y = await self.punkt(sel); await self.tipp(x, y)
    async def tasten(self, *ts):
        for t in ts: await self.taste(t)
    async def halte(self, sel, ms, wege=()):
        x, y = await self.punkt(sel); await self.touch("touchStart", x, y)
        await self.p.wait_for_timeout(ms)
        for dx, dy in wege:
            await self.touch("touchMove", x + dx, y + dy); await self.p.wait_for_timeout(60)
        await self.touch("touchEnd"); await self.p.wait_for_timeout(80)
    async def offen(self): return await self.js("() => document.querySelector('#lpt-tastatur')?.dataset.offen === '1'")
    async def ebene(self): return await self.js("() => document.querySelector('#lpt-tastatur')?.dataset.ebene")
    async def wert(self): return await self.js("() => document.activeElement.value")
    async def marke(self): return await self.js("() => document.activeElement.selectionStart")
    async def foto(self, name): await self.p.screenshot(path=os.path.join(ARGS.bilder, name + ".png"))

async def neue_seite(browser, geraet):
    ctx = await browser.new_context(**GERAETE[geraet])
    page = await ctx.new_page()
    page.on("pageerror", lambda e: ERG.append(("Seitenfehler: " + str(e)[:160], False, "")) or print("  ✗ Seitenfehler:", e))
    cdp = await ctx.new_cdp_session(page)
    return Seite(ctx, page, cdp)

FELD = "main .feld input"

async def t_term(b):
    s = await neue_seite(b, "handy"); await s.geh("/ueben/ableiten")
    pruefe("öffnet nicht von selbst beim Laden", not await s.offen())
    pruefe("Termfeld hat inputmode=none", await s.js("() => document.querySelector('main .feld input').inputMode === 'none'"))
    await s.tipp_el(FELD)
    pruefe("öffnet beim Antippen", await s.offen())
    pruefe("Ebene term", await s.ebene() == "term", await s.ebene())
    pruefe("alte Symbolleiste aus", await s.js("() => !document.querySelector('.symbolleiste.an')"))
    await s.tasten("5", "m:var", "m:hoch", "4")
    pruefe("5x^(4) getippt", await s.wert() == "5x^(4)", await s.wert())
    pruefe("Schreibmarke in der Hochzahl", await s.marke() == 5, await s.marke())
    await s.foto("handy-term")
    await s.taste("f:enter"); await s.p.wait_for_timeout(500)
    pruefe("✓ prüft", await s.js("() => !!document.querySelector('main .feld.falsch, main .feld.richtig, main .schritt.ok, main .ok, main .falsch')"))
    await s.ctx.close()

async def t_bruch(b):
    s = await neue_seite(b, "handy"); await s.geh("/ueben/ableiten"); await s.tipp_el(FELD)
    await s.js("() => { const i = document.activeElement; i.value = ''; }")
    await s.tasten("3", "m:bruch", "4")
    pruefe("Bruch nach Zahl: 3/(4)", await s.wert() == "3/(4)", await s.wert())
    await s.js("() => { const i = document.activeElement; i.value = ''; }")
    await s.tasten("m:bruch", "1", "f:rechts", "2")
    pruefe("leerer Bruch, › in den Nenner: (1)/(2)", await s.wert() == "(1)/(2)", await s.wert())
    await s.taste("f:links")
    pruefe("‹ zurück vor die 2", await s.marke() == 5, await s.marke())
    await s.taste("f:links")
    pruefe("‹ springt in den Zähler", await s.marke() == 2, await s.marke())
    await s.foto("handy-bruch")
    await s.js("() => { const i = document.activeElement; i.value = 'x+1'; i.setSelectionRange(0, 3); }")
    await s.taste("m:wurzel")
    pruefe("√ schließt Markierung ein", await s.wert() == "√(x+1)", await s.wert())
    await s.ctx.close()

async def t_variable(b):
    s = await neue_seite(b, "handy"); await s.geh("/ueben/ableiten")
    await s.js("() => { const i = document.createElement('input'); i.id = 'tv'; i.placeholder = 'Term mit t'; i.style.cssText = 'position:fixed;top:300px;left:20px;width:200px;height:40px;z-index:999'; document.body.append(i); }")
    await s.p.wait_for_timeout(100)
    await s.tipp_el("#tv")
    pruefe("Variablentaste zeigt t", await s.js("() => document.querySelector('#lpt-tastatur .lpt-an [data-m=var]').dataset.var === 't'"))
    await s.taste("m:var")
    pruefe("t getippt", await s.wert() == "t", await s.wert())
    await s.halte(f"{KB} .lpt-an [data-m='var']", 600, [(0, -60)])
    v = await s.wert()
    pruefe("Langdruck auf Variable fügt eine Variante ein", len(v) == 2 and v[1] in "xyzabkn", v)
    await s.ctx.close()

async def t_ebenen(b):
    s = await neue_seite(b, "handy"); await s.geh("/ueben/ableiten"); await s.tipp_el(FELD)
    await s.taste("f:fx"); pruefe("f(x)-Ebene", await s.ebene() == "fx", await s.ebene())
    await s.foto("handy-fx")
    await s.taste("m:sin")
    pruefe("sin( mit Marke in der Klammer", await s.wert() == "sin()" and await s.marke() == 4, await s.wert())
    await s.taste("f:term"); pruefe("zurück zu term", await s.ebene() == "term")
    await s.taste("f:fx"); await s.taste("f:buchstaben")
    pruefe("Buchstaben-Ebene erreichbar", await s.ebene() == "buchstaben")
    await s.taste("f:zahlen"); pruefe("123 führt zurück zu term", await s.ebene() == "term", await s.ebene())
    await s.ctx.close()

async def t_zahl(b):
    s = await neue_seite(b, "handy"); await s.geh("/werkzeug/zahlen")
    await s.tipp_el("#za")
    pruefe("Zahlenfeld: Ebene zahl", await s.ebene() == "zahl", await s.ebene())
    pruefe("Zahlenblock schmal", await s.js("() => document.querySelector('#lpt-tastatur .lpt-innen').getBoundingClientRect().width <= 462"))
    pruefe("Sprungleiste bei mehreren Feldern", await s.js("() => !document.querySelector('#lpt-tastatur').hasAttribute('data-schmal')"))
    await s.foto("handy-zahl")
    await s.geh("/ueben/lgs"); await s.tipp_el(FELD)
    pruefe("Gauß: Feldreihe läuft nicht aus dem Bild", await s.js("() => [...document.querySelectorAll('main .feld input')].every(i => i.getBoundingClientRect().right <= innerWidth)"))
    await s.foto("handy-gauss")
    await s.ctx.close()

async def t_loeser(b):
    s = await neue_seite(b, "handy"); await s.geh("/werkzeug/loeser"); await s.tipp_el("#loEin")
    pruefe("Löser: Themenzeile da", await s.js("() => !document.querySelector('#lpt-tastatur .lpt-extra').hidden"))
    await s.js("() => { const i = document.activeElement; i.value = 'x'; i.setSelectionRange(1, 1); }")
    await s.tasten("≤", "3")
    pruefe("x≤3 getippt", await s.wert() == "x≤3", await s.wert())
    await s.foto("handy-loeser")
    await s.ctx.close()

async def t_suche(b):
    s = await neue_seite(b, "handy"); await s.geh("/b/funktionen")
    await s.js("() => document.querySelector('#knopfSuche, [data-suche], .kopf-knoepfe button[aria-label*=uch]')?.click()"); await s.p.wait_for_timeout(500)
    await s.tipp_el("#sucheEingabe")
    pruefe("Suche: Buchstaben", await s.ebene() == "buchstaben", await s.ebene())
    pruefe("Suche: keine EN/DE-Taste", await s.js("() => !document.querySelector('#lpt-tastatur .lpt-an [data-f=sprache]')"))
    await s.tasten("n", "u", "l", "l")
    pruefe("Suche getippt", await s.wert() == "null", await s.wert())
    await s.foto("handy-suche")
    await s.ctx.close()

async def t_rechner(b):
    s = await neue_seite(b, "handy"); await s.geh("/ueben/ableiten")
    pruefe("Taschenrechner-Feld ausgenommen", await s.js("() => document.querySelector('#trEin')?.closest('[data-tastatur]')?.dataset.tastatur === 'aus'"))
    await s.ctx.close()

async def t_breit(b):
    for g in ("quer", "tablet"):
        s = await neue_seite(b, g); await s.geh("/ueben/ableiten"); await s.tipp_el(FELD)
        breit = await s.js("() => !!document.querySelector('#lpt-tastatur .lpt-an [data-m=sin]')")
        pruefe(f"{g}: {'breite Ebene mit sin' if g == 'quer' else 'normale Ebene'}", breit == (g == "quer"))
        k = await s.js("() => document.querySelector('#lpt-tastatur').getBoundingClientRect().height / innerHeight")
        pruefe(f"{g}: Tastatur höchstens 42 % hoch", k <= 0.42, round(k, 2))
        f = await s.js("() => document.activeElement.getBoundingClientRect().bottom <= document.querySelector('#lpt-tastatur').getBoundingClientRect().top")
        pruefe(f"{g}: Feld sichtbar über der Tastatur", f)
        await s.foto(f"{g}-term")
        await s.ctx.close()

async def t_pc(b):
    s = await neue_seite(b, "pc"); await s.geh("/ueben/ableiten")
    await s.p.click(FELD); await s.p.wait_for_timeout(300)
    pruefe("PC: keine Bildschirmtastatur", not await s.offen())
    pruefe("PC: Symbolleiste wie bisher", await s.js("() => !!document.querySelector('.symbolleiste.an')"))
    await s.ctx.close()

TESTS = [t_term, t_bruch, t_variable, t_ebenen, t_zahl, t_loeser, t_suche, t_rechner, t_breit, t_pc]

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
    print(f"\n{len(ERG) - len(falsch)} von {len(ERG)} Prüfungen bestanden. Bilder: {ARGS.bilder}")
    sys.exit(1 if falsch else 0)

asyncio.run(main())
