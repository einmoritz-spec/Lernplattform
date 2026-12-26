"""Rundgang-Bilder der Themenseite neu aufnehmen (thema, werkzeug, aufgaben, mobil_thema) und Lagen der Hinweise ausgeben.
Aufruf: python3 tools/rundgang_thema.py [http://localhost:8765/grundschule/]  (Server im Repo-Wurzelordner)"""
import sys, asyncio, json, io
from pathlib import Path
from PIL import Image
from playwright.async_api import async_playwright

BASIS = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8765/grundschule/"
ZIEL = Path(__file__).resolve().parent.parent / "rundgang" / "b"

LAGE = """sel => { const e = document.querySelector(sel); if (!e) return null; const r = e.getBoundingClientRect(); return [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)]; }"""

async def aufnahme(pg, name, q=82):
    png = await pg.screenshot()
    Image.open(io.BytesIO(png)).convert("RGB").save(ZIEL / f"{name}.webp", "WEBP", quality=q, method=6)

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={"width": 1440, "height": 900})
        await pg.goto(BASIS + "#/thema/mathe/einmaleins"); await pg.wait_for_timeout(3500)
        await aufnahme(pg, "thema")
        lagen = {s: await pg.evaluate(LAGE, s) for s in ["#themaZurueck", "#themaKopf h1", "#themaReiter", "#leiste", "#a-sachinfo .quelle", "#tafelKnopf", "#planKnopf", "#merkKnopf", "#a-sachinfo .si-raster"]}
        print("thema", json.dumps(lagen))
        for name, ab, sel in [("werkzeug", "werkzeug", ["#werkzeuge > :nth-child(1)", "#werkzeuge > :nth-child(2)", "#werkzeuge > :nth-child(3)"]),
                              ("aufgaben", "aufgaben", [".vk", ".vk .vk-plus", ".vk .vk-neu"])]:
            await pg.goto(BASIS + "#/thema/mathe/einmaleins?abschnitt=" + ab); await pg.reload(); await pg.wait_for_timeout(6000)
            await aufnahme(pg, name)
            print(name, json.dumps({s: await pg.evaluate(LAGE, s) for s in sel}))
        m = await b.new_page(viewport={"width": 390, "height": 844}, device_scale_factor=2, is_mobile=True, has_touch=True)
        await m.goto(BASIS + "#/thema/mathe/einmaleins"); await m.wait_for_timeout(3500)
        await aufnahme(m, "mobil_thema")
        pr = """sel => { const e = document.querySelector(sel); if (!e) return null; const r = e.getBoundingClientRect(); return [+(100 * (r.left + r.width / 2) / innerWidth).toFixed(1), +(100 * (r.top + r.height / 2) / innerHeight).toFixed(1)]; }"""
        print("mobil_thema", json.dumps({s: await m.evaluate(pr, s) for s in ["#themaZurueck", "#themaReiter", "#themaInhalt", "#themaKopf .aktionen"]}))
        await b.close()

asyncio.run(main())
