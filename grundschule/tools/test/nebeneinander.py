"""Zwei Bausteine nebeneinander (je halbe Breite): python3 nebeneinander.py typA typB ausgabe.png"""
import asyncio, sys
from playwright.async_api import async_playwright
a, b2, out = sys.argv[1:4]
JS = r"""
async ([ta, tb]) => {
  const mk = typ => { const def = AB.B[typ], b = { id: "t" + Math.random().toString(36).slice(2, 7), typ, ...(def.neu ? JSON.parse(JSON.stringify(def.neu())) : {}) }; if (def.anw !== undefined && b.anw === undefined) b.anw = def.anw; def.gen?.(b); b.bf = .5; delete b.br; return b; };
  const s = { schrift: "grundschrift", groesse: 15, lin: "2", titel: "Test", kopf: { name: true, datum: true }, nummern: true, klasse: "2" };
  const d = await ABSpeicher.neu({ name: "Test", s, bs: [mk(ta), mk(tb)], frei: [] }); location.hash = "#/arbeitsblatt/" + d.id; return "ok";
}
"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page(viewport={"width": 1440, "height": 1000}, device_scale_factor=1.25)
        fe = []; pg.on("pageerror", lambda e: fe.append(str(e)))
        await pg.goto("http://localhost:8765/grundschule/#/arbeitsblatt"); await pg.wait_for_timeout(3000)
        print(await pg.evaluate(JS, [a, b2])); await pg.wait_for_timeout(1500)
        await pg.locator(".ab-seite").first.screenshot(path=out); print("Fehler:", fe or "keine"); await b.close()
asyncio.run(main())
