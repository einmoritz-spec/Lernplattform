import asyncio, subprocess, time, sys
from playwright.async_api import async_playwright
# secshot.py thema abschnitt out [width]
srv=subprocess.Popen(["python3","-m","http.server","8771","-d","/home/claude/Lernplattform/grundschule"],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1)
t,a,out=sys.argv[1:4]; w=int(sys.argv[4]) if len(sys.argv)>4 else 1400
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        pg=await b.new_page(viewport={"width":w,"height":1000})
        errs=[]; pg.on("pageerror",lambda e:errs.append(str(e)))
        await pg.goto(f"http://localhost:8771/#/thema/schulgarten/{t}"); await pg.wait_for_timeout(1500)
        await pg.evaluate("window.scrollTo(0,document.body.scrollHeight)"); await pg.wait_for_timeout(1500)
        el=await pg.query_selector(f"#a-{a}"); await el.scroll_into_view_if_needed(); await pg.wait_for_timeout(2000)
        await el.screenshot(path=out)
        print(errs, (await el.bounding_box())); await b.close()
asyncio.run(main()); srv.terminate()
