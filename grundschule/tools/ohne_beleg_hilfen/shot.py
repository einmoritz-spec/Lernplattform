import asyncio, subprocess, time, sys
from playwright.async_api import async_playwright
# shot.py fach thema buch-id out  → hover über den ersten „S.“-Link dieses Werks, Bildschirmfoto
fach,thema,buch,out=sys.argv[1:5]
srv=subprocess.Popen(["python3","-m","http.server","8772","-d",str(__import__("pathlib").Path(__file__).resolve().parents[2])],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        pg=await b.new_page(viewport={"width":1400,"height":900})
        errs=[]; pg.on("pageerror",lambda e:errs.append(str(e)))
        await pg.goto(f"http://localhost:8772/#/thema/{fach}/{thema}"); await pg.wait_for_timeout(2500)
        els=await pg.query_selector_all(f'a.quelle[data-buch^="{buch}|"]')
        el=None
        for e in els:
            if await e.is_visible(): el=e; break
        if not el: print("kein Link",buch); await b.close(); return
        await el.scroll_into_view_if_needed(); await pg.evaluate("window.scrollBy(0,-250)"); await pg.wait_for_timeout(800)
        await el.hover(force=True); await pg.wait_for_timeout(900)
        await pg.screenshot(path=out)
        print("ok",out,errs[:2]); await b.close()
asyncio.run(main()); srv.terminate()
