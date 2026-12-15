"""Touch-Bedienung des Arbeitsblatt-Editors prüfen (plan/TOUCH_PLAN.md).
Aufruf: python3 tools/test/touch_pruefen.py [URL] [Ausgabeordner]
Spielt Handy, Tablet hoch und Tablet quer mit echten Touch-Ereignissen durch und legt Screenshots ab."""
import asyncio, sys, json
from playwright.async_api import async_playwright

URL = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8766/grundschule/index.html#/arbeitsblatt"
AUS = sys.argv[2] if len(sys.argv) > 2 else "/tmp/tt"
GER = {"handy": dict(viewport={"width": 390, "height": 844}, device_scale_factor=2, is_mobile=True, has_touch=True),
       "tab_hoch": dict(viewport={"width": 820, "height": 1180}, device_scale_factor=1.5, is_mobile=True, has_touch=True),
       "tab_quer": dict(viewport={"width": 1194, "height": 834}, device_scale_factor=1.5, is_mobile=True, has_touch=True)}
fehler = []

async def geraet(br, name, opt):
    ctx = await br.new_context(**opt); pg = await ctx.new_page(); cdp = await ctx.new_cdp_session(pg)
    pg.on("pageerror", lambda e: fehler.append(f"{name}: {e}"))
    n = [0]
    async def bild(t):
        n[0] += 1; await pg.wait_for_timeout(350); await pg.screenshot(path=f"{AUS}/{name}_{n[0]:02d}_{t}.jpg", type="jpeg", quality=62)
    async def touch(typ, pts):
        await cdp.send("Input.dispatchTouchEvent", {"type": typ, "touchPoints": [{"x": x, "y": y} for x, y in pts]})
    async def tipp(x, y): await touch("touchStart", [(x, y)]); await pg.wait_for_timeout(60); await touch("touchEnd", []); await pg.wait_for_timeout(500)
    async def halten(x, y, ms=650, nach=None):
        await touch("touchStart", [(x, y)]); await pg.wait_for_timeout(ms)
        if nach:
            for i in range(1, 13):
                await touch("touchMove", [(x + (nach[0] - x) * i / 12, y + (nach[1] - y) * i / 12)]); await pg.wait_for_timeout(30)
        await touch("touchEnd", []); await pg.wait_for_timeout(500)
    async def box(sel, i=0):
        return await pg.locator(sel).nth(i).bounding_box()
    async def abwaehlen():
        await pg.evaluate("document.querySelector('.ab-pop')?.remove()")
        x = pg.locator(".ab-eig-kopf .ab-ik[data-p=abwahl]")
        if await x.count() and await x.first.is_visible() and await pg.locator("#abEditor.eig-auf, #abEditor:not(.schmal)").count():
            r = await x.first.bounding_box(); await tipp(r["x"] + 10, r["y"] + 10)
        else:
            m = await box("#abMitte"); await tipp(m["x"] + 6, m["y"] + 30)
    async def zustand():
        return await pg.evaluate("""()=>({ed:document.querySelector('#abEditor').className, bs:[...document.querySelectorAll('.ab-bs[data-id]')].map(e=>e.querySelector('.ab-bs-name')?.textContent||e.dataset.id).length, w:document.querySelector('.ab-seite')?.getBoundingClientRect().width|0, pop:!!document.querySelector('.ab-pop')})""")

    await pg.goto(URL); await pg.wait_for_timeout(2200)
    await pg.evaluate("localStorage.removeItem('abTouchNeu')"); await pg.reload(); await pg.wait_for_timeout(2200)
    await bild("start")
    # zwei Bausteine einfügen
    for nm in ["Rechenpäckchen", "Zahlenmauer"]:
        d = pg.locator('#abDaumen [data-dm="bib"]')
        if await d.is_visible(): b = await d.bounding_box(); await tipp(b["x"] + b["width"] / 2, b["y"] + 20)
        elif await pg.locator("#abFab").is_visible(): b = await box("#abFab"); await tipp(b["x"] + 20, b["y"] + 20)
        elif await pg.locator("#abEditor.bib-zu").count():
            r = await box('[data-rail="mathe"]'); await tipp(r["x"] + r["width"] / 2, r["y"] + r["height"] / 2)
        if n[0] < 2: await bild("bibliothek")
        el = pg.locator(".ab-bib-el:visible", has_text=nm).first
        await el.scroll_into_view_if_needed(); await pg.wait_for_timeout(300)
        b = await el.bounding_box(); await tipp(b["x"] + b["width"] / 2, b["y"] + b["height"] / 2)
        if nm == "Rechenpäckchen" and await pg.locator("#abEig").evaluate("e=>!e.closest('.eig-weg')"):
            x = await box(".ab-eig-kopf .ab-ik[data-p=abwahl]"); await tipp(x["x"] + 10, x["y"] + 10)
    print(name, "nach Einfügen", await zustand())
    await bild("zwei_bausteine")
    # Tipp leer: abwählen
    m = await box("#abMitte"); await tipp(m["x"] + 6, m["y"] + m["height"] * .45); 
    w0 = (await zustand())["w"]
    # Baustein 2 antippen
    b2 = await box(".ab-bs[data-id]", 1); await tipp(b2["x"] + b2["width"] - 10, b2["y"] + b2["height"] / 2)
    z = await zustand(); print(name, "gewählt", z, "Seitenbreite vorher", w0); await bild("gewaehlt")
    if name == "handy":
        g = await box(".ab-eig-kopf"); await tipp(g["x"] + g["width"] / 2, g["y"] + 6); print(" voll:", "eig-voll" in (await zustand())["ed"]); await bild("feld_voll")
        await tipp(g["x"] + g["width"] / 2, (await box(".ab-eig-kopf"))["y"] + 6)
        f = await box('.ab-eig-fuss [data-p="menue"]'); await tipp(f["x"] + 10, f["y"] + 10); await bild("menue_punkte"); await pg.keyboard.press("Escape"); await pg.mouse.click(5, 5) if False else None
        await pg.evaluate("document.querySelector('.ab-pop')?.remove()")
        x = await box(".ab-eig-kopf .ab-ik[data-p=abwahl]"); await tipp(x["x"] + 10, x["y"] + 10)
        print(" nach Schließen Seitenbreite", (await zustand())["w"], "soll", w0)
    else:
        await pg.evaluate("document.querySelector('.ab-pop')?.remove()")
        mt = pg.locator('.ab-bs-wz button[data-a="menue"]')
        if await mt.count():
            r = await mt.first.bounding_box(); await tipp(r["x"] + 10, r["y"] + 10); await bild("menue_punkte"); await pg.evaluate("document.querySelector('.ab-pop')?.remove()")
        m = await box("#abMitte"); await tipp(m["x"] + 6, m["y"] + m["height"] * .6)
    # lang drücken: Menü
    b1 = await box(".ab-bs[data-id]", 0); await halten(b1["x"] + b1["width"] * .5, b1["y"] + b1["height"] * .5)
    print(name, "Menü nach Lang-Drücken:", (await zustand())["pop"]); await bild("lang_menue")
    await abwaehlen()
    await abwaehlen()
    # lang drücken + ziehen: Baustein 2 nach oben
    reihe = lambda: pg.evaluate("[...document.querySelectorAll('.ab-bs[data-id]')].map(e=>e.dataset.id).join(',')")
    vor = await reihe(); b1 = await box(".ab-bs[data-id]", 0); b2 = await box(".ab-bs[data-id]", 1)
    await halten(b2["x"] + b2["width"] * .5, b2["y"] + b2["height"] * .5, nach=(b1["x"] + b1["width"] * .5, b1["y"] + 4))
    nach = await reihe(); print(name, "umsortiert:", vor != nach)
    await abwaehlen()
    m = await box("#abMitte")
    # zwei Finger zoomen
    w1 = (await zustand())["w"]; cx, cy = m["x"] + m["width"] / 2, m["y"] + m["height"] / 2
    await touch("touchStart", [(cx - 40, cy), (cx + 40, cy)])
    for i in range(1, 11): await touch("touchMove", [(cx - 40 - 6 * i, cy), (cx + 40 + 6 * i, cy)]); await pg.wait_for_timeout(25)
    await touch("touchEnd", []); await pg.wait_for_timeout(600)
    w2 = (await zustand())["w"]; print(name, "Zoom Seitenbreite", w1, "->", w2); await bild("gezoomt")
    if name == "handy":
        d = await box('#abDaumen [data-dm="blatt"]'); await tipp(d["x"] + 20, d["y"] + 15); await bild("blatt_feld"); await tipp(d["x"] + 20, d["y"] + 15)
        d = await box('#abDaumen [data-dm="mehr"]'); await tipp(d["x"] + 20, d["y"] + 15); await bild("mehr")
        s = await box(".ab-pop .ab-touch-schalter"); await tipp(s["x"] + 20, s["y"] + 10); await bild("alt_bedienung")
        print(" aus:", "tn" not in (await zustand())["ed"].split())
        await pg.evaluate("localStorage.removeItem('abTouchNeu')")
    await ctx.close()

async def main():
    async with async_playwright() as p:
        br = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
        for n, o in GER.items(): await geraet(br, n, o)
        await br.close()
    print("Fehler:", fehler or "keine")
asyncio.run(main())
