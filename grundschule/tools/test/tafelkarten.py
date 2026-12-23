"""Prüfung aller Tafelkarten (Klassenwerkzeuge): jede Karte allein, nebeneinander und im Viererraster,
bei 1366×768, 1920×1080, Tablet hochkant und Handy. Meldet Inhalt, der über sein Feld hinausragt, und Fehler in der Konsole.
Plan: plan/TAFELTOOL_PLAN.md, Abschnitt 6. Vor jedem Push mit neuen Tafelkarten laufen lassen.

Aufruf (Server im Wurzelordner des Repos):  python3 -m http.server 8765  &  python3 grundschule/tools/test/tafelkarten.py [--bilder ordner] [--nur 1366|1920|tablet|handy]
"""
import asyncio, sys, json
from playwright.async_api import async_playwright

U = "http://localhost:8765/grundschule/index.html"
GROESSEN = {"1366": (1366, 768, False), "1920": (1920, 1080, False), "tablet": (800, 1280, True), "handy": (390, 844, True)}
ANORDNUNG = [None, "zwei", "vier"]

SETUP = """async () => {
  await window.Portal.blattKern();
  const d = ABSpeicher.leer(); d.name = "Prüfblatt"; d.s.klasse = 2;
  for (const t of ["paeckchen", "zahlenmauer", "uhr"]) { const def = AB.B[t]; if (!def) continue; const b = { typ: t, id: AB.uid(), ...(def.neu ? def.neu() : {}) }; if (def.gen) def.gen(b); d.bs.push(b); }
  await ABSpeicher.neu(d);
  const kinder = Array.from({ length: 22 }, (_, i) => ({ id: "k" + i, name: ["Ada", "Ben", "Cem", "Dana", "Emil", "Fatma", "Gio", "Hanna", "Ilyas", "Jule", "Kai"][i % 11] + (i > 10 ? " " + (i - 10) : "") }));
  const index = await fetch("daten/index.json").then(r => r.json()), th = index.find(x => x.fach === "sachunterricht");
  const kl = await fetch("daten/klassenleben.json").then(r => r.json()).catch(() => null), ak = kl?.eintraege.find(e => e.tafel || e.kinder?.length);
  const k = { id: "a", name: "3a", kinder, spalten: [], regeln: [], weg: { datum: "", ids: [] }, gezogen: [], verlauf: [], teams: [],
    einst: { blatt: { doc: d.id, b: "", seite: 0 }, blatt2: { doc: d.id, b: d.bs[0].id, seite: 0 }, thema: { fach: "sachunterricht", id: "wald", reiter: "bilder", i: 5 }, thema2: { fach: "sachunterricht", id: "wald", reiter: "bilder", i: -1 }, bild: { src: "bilder/sachunterricht/wasserkreislauf.svg", titel: "Wasserkreislauf" }, aktiv: { eintrag: ak?.id || "" } } };
  localStorage.setItem("gsp.klassenwerkzeuge", JSON.stringify({ aktiv: "a", klassen: [k] }));
}"""

PRUEF = """() => {
  const felder = [...document.querySelectorAll(".kw-feld-inhalt")], boxen = felder.length ? felder : [document.querySelector("#kwSeite")];
  const fehler = [];
  for (const box of boxen) {
    if (!box) continue;
    const B = box.getBoundingClientRect();
    for (const x of box.querySelectorAll("*")) {
      if (x.closest(".kw-stift-ebene, .kw-dock, .kw-t-rahmen, [hidden]") || !x.getClientRects().length) continue;
      const cs = getComputedStyle(x); if (cs.visibility === "hidden" || cs.display === "none" || +cs.opacity === 0) continue;
      let r = x.getBoundingClientRect(); if (r.width < 2 || r.height < 2) continue;
      let l = r.left, t = r.top, rr = r.right, u = r.bottom;
      for (let a = x.parentElement; a && a !== box; a = a.parentElement) {   // durch Eltern mit overflow abgeschnitten?
        const ac = getComputedStyle(a); if (ac.overflow === "visible" && ac.overflowX === "visible" && ac.overflowY === "visible") continue;
        const ar = a.getBoundingClientRect(); l = Math.max(l, ar.left); t = Math.max(t, ar.top); rr = Math.min(rr, ar.right); u = Math.min(u, ar.bottom);
      }
      if (rr <= l || u <= t) continue;
      const raus = Math.max(B.left - l, t < B.top ? B.top - t : 0, rr - B.right, u - B.bottom);
      if (raus > 3) { fehler.push(`${(x.className?.baseVal ?? x.className) || x.tagName} ragt ${Math.round(raus)} px heraus`); if (fehler.length > 3) break; }
    }
  }
  return fehler;
}"""


async def main():
    bilder = sys.argv[sys.argv.index("--bilder") + 1] if "--bilder" in sys.argv else None
    nur = sys.argv[sys.argv.index("--nur") + 1] if "--nur" in sys.argv else None
    meldungen, n = [], 0
    async with async_playwright() as p:
        b = await p.chromium.launch()
        for gname, (w, h, touch) in GROESSEN.items():
            if nur and gname != nur: continue
            c = await b.new_context(viewport={"width": w, "height": h}, has_touch=touch, is_mobile=gname == "handy")
            pg = await c.new_page(); konsole = []
            pg.on("pageerror", lambda e: konsole.append(str(e)))
            pg.on("console", lambda m: m.type == "error" and "403" not in m.text and konsole.append(m.text))
            await pg.goto(U + "#/"); await pg.wait_for_timeout(1200)
            await pg.evaluate(SETUP)
            await pg.goto(U + "#/klasse/timer"); await pg.reload(); await pg.wait_for_timeout(1500)
            karten = await pg.evaluate("KL.REIHE.filter(w => !['raster', 'liste'].includes(w))")
            for karte in karten:
                for art in ANORDNUNG:
                    konsole.clear()
                    if art:
                        andere = {"zwei": ["timer"], "vier": ["timer", "laut", "ablauf"]}[art]
                        await pg.evaluate(f"() => {{ const r = KL.einst('raster', {{}}); r.art = '{art}'; r.felder = {json.dumps([karte] + [x for x in andere if x != karte])}; KL.speichern(true); location.hash = '#/klasse/liste'; }}")
                        await pg.wait_for_timeout(250)
                        await pg.evaluate("location.hash = '#/klasse/raster'")
                    else:
                        await pg.evaluate("location.hash = '#/klasse/liste'"); await pg.wait_for_timeout(250)
                        await pg.evaluate(f"location.hash = '#/klasse/{karte}'")
                    await pg.wait_for_timeout(1800)
                    f = await pg.evaluate(PRUEF); n += 1
                    name = f"{karte} · {art or 'allein'} · {gname}"
                    if f or konsole: meldungen.append(f"{name}: " + "; ".join(f + konsole[:2]))
                    if bilder: await pg.screenshot(path=f"{bilder}/{karte}_{art or 'allein'}_{gname}.png")
            await c.close()
        await b.close()
    print(f"{n} Ansichten geprüft, {len(meldungen)} mit Befund")
    for m in meldungen: print(" –", m)
    sys.exit(1 if meldungen else 0)

asyncio.run(main())
