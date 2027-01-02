/* Startseite: Die Namen unter den Fächern lassen sich in den Einstellungen ausblenden („Namen der Fächer“).
   Server: im Ordner des Repos  python3 -m http.server 8765 · Aufruf: node tools/test/startseite_namen_test.js [Ordner für Bilder] */
const { chromium } = require("./landschaft.js");
const B = "http://localhost:8765/grundschule/index.html#/", BILDER = process.argv[2];
let schlecht = 0; const ok = (n, b, x = "") => { if (!b) schlecht++; console.log(b ? "ok" : "FEHLER", n, b ? "" : JSON.stringify(x)); };
(async () => {
  const b = await chromium.launch();
  const neu = async (viewport, mehr = {}, vorher = {}) => { const c = await b.newContext({ viewport, serviceWorkers: "block", deviceScaleFactor: 2, timezoneId: "Europe/Berlin", ...mehr }), p = await c.newPage(); p.setDefaultTimeout(15000); p.on("pageerror", e => ok("Skriptfehler", false, e.message));
    await p.clock.setFixedTime(new Date("2027-05-19T11:00:00+02:00")); await p.addInitScript(v => { if (location.protocol === "about:") return; for (const [k, x] of Object.entries(v)) if (!localStorage.getItem(k)) localStorage.setItem(k, JSON.stringify(x)); }, vorher); await auf(p); return p; };
  const auf = async p => { await p.goto("about:blank"); await p.goto(B); await p.waitForSelector(".st-seite"); await p.waitForFunction(() => !document.body.classList.contains("vb-schemen") && !document.body.classList.contains("vorab")); await p.waitForTimeout(1200); };
  const bild = (p, n) => BILDER && p.screenshot({ path: `${BILDER}/${n}.png` });
  const lage = p => p.evaluate(() => { const r = [...document.querySelectorAll(".st-app")].map(a => { const i = [...a.querySelectorAll("img")].find(x => x.offsetWidth).getBoundingClientRect(); return [i.top, i.bottom]; }), akt = document.querySelector(".st-akt").getBoundingClientRect(), f = document.querySelector(".st-app b");
    return { sicht: +getComputedStyle(f).opacity, text: f.textContent, luft: akt.top - Math.max(...r.map(x => x[1])), oben: Math.min(...r.map(x => x[0])), breit: document.documentElement.scrollWidth <= innerWidth, rollt: document.documentElement.scrollHeight - innerHeight }; });
  const schalte = async p => { await p.evaluate(() => Portal.einstellungen()); const k = p.locator('#ewStart [data-szk="namen"]'); await k.click(); await p.waitForTimeout(300); return k.getAttribute("aria-checked"); };
  const zu = async p => { await p.keyboard.press("Escape"); await p.waitForFunction(() => document.querySelector("#faecher").hidden); await p.waitForTimeout(1000); };

  for (const [name, v, m] of [["computer", { width: 1440, height: 900 }, {}], ["tablet", { width: 820, height: 1180 }, { hasTouch: true, isMobile: true }], ["handy", { width: 390, height: 780 }, { hasTouch: true, isMobile: true }], ["handy-klein", { width: 360, height: 640 }, { hasTouch: true, isMobile: true }]]) {
    const p = await neu(v, m), an = await lage(p); ok(name + ": anfangs sichtbar", an.sicht === 1, an); await bild(p, name + "-mit");
    ok(name + ": Schalter aus", await schalte(p) === "false"); await bild(p, name + "-einstellungen"); await zu(p);
    const aus = await lage(p); ok(name + ": Namen weg, für Vorlesen noch da", aus.sicht === 0 && aus.text === "Mathematik", aus); ok(name + ": nichts ragt hinaus oder liegt aufeinander", aus.breit && aus.luft >= 0 && aus.rollt <= Math.max(0, an.rollt), { an, aus }); await bild(p, name + "-ohne");
    await auf(p); const neuGeladen = await lage(p); ok(name + ": bleibt nach dem Neuladen, gleiche Lage", neuGeladen.sicht === 0 && Math.abs(neuGeladen.oben - aus.oben) < 2, { aus, neuGeladen });
    if (name === "computer") { await p.hover(".st-app >> nth=1"); await p.waitForTimeout(400); ok("Maus darauf zeigt den Namen", await p.$eval(".st-app:nth-child(2) b", e => getComputedStyle(e).opacity) === "1"); await bild(p, "computer-maus"); }
    ok(name + ": wieder an", await schalte(p) === "true"); await zu(p); const w = await lage(p); ok(name + ": wie vorher", w.sicht === 1 && Math.abs(w.oben - an.oben) < 2, { an, w }); await p.context().close();
  }
  /* Schon in der Vorschau vom Laden ohne Namen */
  const p = await neu({ width: 390, height: 780 }, {}, { "gsp.szene": { namen: false } }); await p.addInitScript(() => { new MutationObserver(() => { if (document.querySelector(".st-ohne:not(.st-namenlos)")) window.blitz = 1; }).observe(document, { childList: true, subtree: true }); }); await auf(p); ok("Namen blitzen beim Laden nicht auf", !(await p.evaluate(() => window.blitz)));
  await b.close(); console.log(schlecht ? schlecht + " Fehler" : "alles in Ordnung"); process.exit(schlecht ? 1 : 0);
})().catch(e => { console.log("FEHLER", e.message); process.exit(1); });
