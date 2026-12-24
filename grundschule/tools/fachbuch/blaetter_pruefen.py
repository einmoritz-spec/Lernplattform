#!/usr/bin/env python3
"""Fertige Blätter eines Buchs im Arbeitsblatt-Editor erzeugen und fotografieren (Aufgabe und Lösung).
Aufruf (aus grundschule/): python3 tools/fachbuch/blaetter_pruefen.py dre /tmp/dre [seiten…]
  dre = Quelle (AB.DRE); seiten = Buchseiten (leer = alle). Schreibt /tmp/dre_<s>_a.png und _l.png und meldet Fehler.
  SPRACHE=uk … setzt die Übersetzung (darunter klein) für die Prüfung der Merkkästen und Aufträge."""
import asyncio, subprocess, time, sys, json, os
from playwright.async_api import async_playwright
q, out = sys.argv[1], sys.argv[2]; seiten = [int(x) for x in sys.argv[3:]]
os.chdir(os.path.join(os.path.dirname(__file__), "..", ".."))
srv = subprocess.Popen(["python3", "-m", "http.server", "8797"], cwd="..", stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page(bypass_csp=True, viewport={"width": 1400, "height": 2000})
        errs = []; pg.on("pageerror", lambda e: errs.append(str(e))); pg.on("console", lambda m: m.type == "error" and errs.append(m.text))
        await pg.goto("http://localhost:8797/grundschule/#/arbeitsblatt")
        await pg.evaluate("localStorage.setItem('gsp.abBausteine', JSON.stringify({aus:[],weg:[],buecher:[],buecherAn:['%s']}))" % q)
        await pg.reload(); await pg.wait_for_function("window.ABEditor && window.AB && AB.DRE && AB.DRE.length", timeout=30000)
        liste = await pg.evaluate("(s) => AB.DRE.filter(x => !s.length || s.includes(x.s)).map(x => x.s)", seiten)
        for s in liste:
            await pg.evaluate("""async ([s, sp]) => { const x = AB.DRE.find(y => y.s === s), B = AB.B;
              const bs = x.aufgaben.map((a, i) => { const b = { id: AB.uid(), typ: a.typ, br: "1", ...(B[a.typ].neu ? B[a.typ].neu() : {}), ...JSON.parse(JSON.stringify(a.d)) };
                if (B[a.typ].anw !== undefined && b.anw === undefined) b.anw = B[a.typ].anw; if (i < x.aufgaben.length - 1) delete b.herkunft; B[a.typ].gen?.(b); return b; });
              const d = { name: x.titel, erstellt: Date.now(), s: { titel: x.titel, klasse: x.kl, kopf: { name: true, datum: true }, schrift: "grundschrift", groesse: 15, format: "hoch", rand: 14, lin: "2", nummern: true, seitenzahl: true, ...(sp ? { sprache: sp } : {}) }, bs, frei: [] };
              await ABSpeicher.neu(d); }""", [s, os.environ.get("SPRACHE", "")])
            await pg.reload(); await pg.wait_for_timeout(1800)
            for art in ("a", "l"):
                if art == "l": await pg.evaluate("document.querySelector('[data-band=loes]')?.click()"); await pg.wait_for_timeout(900)
                els = await pg.query_selector_all('.ab-seite')
                for i, e in enumerate(els[:3]):
                    await e.scroll_into_view_if_needed(); await pg.wait_for_timeout(250)
                    await e.screenshot(path=f"{out}_{s}_{art}{i+1}.png")
            print("S.", s, "Seiten", len(els), "Fehler" if errs else "", errs[:3]); errs.clear()
        await b.close()
asyncio.run(main()); srv.terminate()
