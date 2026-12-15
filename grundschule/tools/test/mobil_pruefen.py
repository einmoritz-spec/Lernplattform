"""Portal auf Handy und Tablet prüfen (plan/MOBIL_PLAN.md).
Aufruf: python3 tools/test/mobil_pruefen.py [Basis-URL] [Ausgabeordner] [Geräte, z. B. nord,ipad]
Lädt alle wichtigen Ansichten in den Größen der Zielgeräte, macht Screenshots und meldet:
waagerechtes Überlaufen, zu kleine Tippflächen, verdeckte Bedienelemente, Skriptfehler."""
import asyncio, sys, json, os
from playwright.async_api import async_playwright

BASIS = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8765/grundschule/index.html"
AUS = sys.argv[2] if len(sys.argv) > 2 else "/tmp/mobil"
NUR = sys.argv[3].split(",") if len(sys.argv) > 3 else None
T = dict(is_mobile=True, has_touch=True)
GERAETE = {
    "iphone-se": dict(viewport={"width": 375, "height": 667}, device_scale_factor=2, **T),
    "iphone": dict(viewport={"width": 390, "height": 844}, device_scale_factor=3, **T),
    "nord": dict(viewport={"width": 412, "height": 915}, device_scale_factor=2.6, **T),
    "iphone-max": dict(viewport={"width": 430, "height": 932}, device_scale_factor=3, **T),
    "ipad-mini": dict(viewport={"width": 768, "height": 1024}, device_scale_factor=2, **T),
    "galaxy-tab": dict(viewport={"width": 800, "height": 1280}, device_scale_factor=2, **T),
    "ipad-air": dict(viewport={"width": 820, "height": 1180}, device_scale_factor=2, **T),
    "galaxy-tab-quer": dict(viewport={"width": 1280, "height": 800}, device_scale_factor=2, **T),
    "ipad-pro-quer": dict(viewport={"width": 1366, "height": 1024}, device_scale_factor=2, **T),
    "pc": dict(viewport={"width": 1440, "height": 900}),
}
ZIELE = [("start", "#/"), ("mathe", "#/mathe"), ("bereich", "#/sachunterricht/natur"),
         ("thema", "#/thema/sachunterricht/pflanzen-wachstum"), ("thema-wasser", "#/thema/sachunterricht/gewaesser"),
         ("thema-mathe", "#/thema/mathe/zahlen-bis-20"), ("lehrplan", "#/lehrplan/mathe"), ("lehrplan-pr", "#/lehrplan/sachunterricht/pr"),
         ("merkliste", "#/merkliste"), ("galerie", "#/galerie"), ("zeitschriften", "#/zeitschriften"),
         ("heft", None), ("gestalten", "#/gestalten"), ("gestalten-thema", "#/gestalten/medien"), ("zettel", "#/zettel"),
         ("schulgarten", "#/schulgarten")]

PRUEF = """() => {
  const W = innerWidth, aus = [], klein = [], verdeckt = [];
  const sichtbar = e => { const s = getComputedStyle(e); if (s.display === 'none' || s.visibility === 'hidden') return false; const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  // Überlaufen: Elemente, die rechts über den Bildschirm hinausragen, ohne dass ein Elternteil scrollt/abschneidet
  for (const e of document.querySelectorAll('#kopf *, #haupt *')) {
    const r = e.getBoundingClientRect(); if (r.right <= W + 1 || !r.width) continue;
    let p = e.parentElement, frei = true;
    while (p && p !== document.body) { const o = getComputedStyle(p).overflowX; if (o !== 'visible') { frei = false; break; } p = p.parentElement; }
    if (frei && sichtbar(e)) aus.push((e.id ? '#' + e.id : e.tagName.toLowerCase() + '.' + String(e.className.baseVal ?? e.className).split(' ')[0]) + ' →' + Math.round(r.right));
  }
  // Tippflächen in Kopfzeile und Leisten
  if (matchMedia('(hover: none)').matches) for (const e of document.querySelectorAll('#kopf button, #kopf a, .m-inhalt, .klassen button')) {
    if (!sichtbar(e)) continue; const r = e.getBoundingClientRect();
    if (r.width < 28 || r.height < 28) klein.push((e.id || e.className || e.tagName) + ' ' + Math.round(r.width) + '×' + Math.round(r.height));
  }
  // Verdeckt: Mitte des Elements liegt unter etwas anderem
  for (const e of document.querySelectorAll('#kopf button, #kopf a, .m-inhalt')) {
    if (!sichtbar(e)) continue; const r = e.getBoundingClientRect(); const x = r.left + r.width / 2, y = r.top + r.height / 2;
    if (y < 0 || y > innerHeight || x < 0 || x > W) continue;
    const t = document.elementFromPoint(x, y); if (t && !e.contains(t) && !t.contains(e)) verdeckt.push((e.id || e.className) + ' unter ' + (t.id || t.className));
  }
  return { breite: document.documentElement.scrollWidth, W, aus: [...new Set(aus)].slice(0, 8), klein: klein.slice(0, 8), verdeckt: verdeckt.slice(0, 6) };
}"""

async def main():
    os.makedirs(AUS, exist_ok=True)
    bericht, fehler = {}, []
    async with async_playwright() as p:
        br = await p.chromium.launch()
        for gname, opt in GERAETE.items():
            if NUR and gname not in NUR: continue
            ctx = await br.new_context(**opt, locale="de-DE")
            pg = await ctx.new_page()
            pg.on("pageerror", lambda e, g=gname: fehler.append(f"{g}: {e}"))
            await pg.goto(BASIS + "#/"); await pg.wait_for_timeout(1800)
            heft = await pg.evaluate("() => { const a = [...document.querySelectorAll('a')]; return null; }")
            for name, h in ZIELE:
                if h is None: h = "#/zeitschriften/" + (await pg.evaluate("fetch('daten/zeitschriften.json').then(r=>r.json()).then(d=>d[d.length-1].id)"))
                await pg.goto(BASIS + h); await pg.wait_for_timeout(1500)
                r = await pg.evaluate(PRUEF)
                bericht[f"{gname}/{name}"] = r
                await pg.screenshot(path=f"{AUS}/{gname}_{name}.jpg", type="jpeg", quality=70)
                if gname in ("iphone", "galaxy-tab", "nord"):
                    await pg.evaluate("window.scrollTo(0, 900)"); await pg.wait_for_timeout(500)
                    await pg.screenshot(path=f"{AUS}/{gname}_{name}_runter.jpg", type="jpeg", quality=70)
            await ctx.close()
        await br.close()
    probleme = 0
    for k, r in bericht.items():
        teile = []
        if r["breite"] > r["W"] + 1: teile.append(f"Seite {r['breite']} px breit (Bildschirm {r['W']})")
        if r["aus"]: teile.append("ragt heraus: " + ", ".join(r["aus"]))
        if r["klein"]: teile.append("zu klein: " + ", ".join(r["klein"]))
        if r["verdeckt"]: teile.append("verdeckt: " + ", ".join(r["verdeckt"]))
        if teile: probleme += 1; print(f"✗ {k}: " + " | ".join(teile))
    for f in fehler: print("✗ Fehler", f)
    print(f"{len(bericht)} Ansichten geprüft, {probleme} mit Auffälligkeiten, {len(fehler)} Skriptfehler. Screenshots: {AUS}")

asyncio.run(main())
