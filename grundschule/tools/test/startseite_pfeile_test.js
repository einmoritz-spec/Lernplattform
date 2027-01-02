/* Startseite: Pfeiltasten links und rechts wechseln die Landschaft (js/szene-start.js), in beiden Stilen.
   Server: im Ordner des Repos  python3 -m http.server 8765 · Aufruf: node tools/test/startseite_pfeile_test.js [Ordner für Bilder] */
const { chromium } = require("./landschaft.js"), BILDER = process.argv[2];
let schlecht = 0; const ok = (n, b, x = "") => { if (!b) schlecht++; console.log(b ? "ok" : "FEHLER", n, b ? "" : JSON.stringify(x)); };
(async () => {
  const b = await chromium.launch(), auf = async (szene, mehr = {}) => { const c = await b.newContext({ viewport: { width: 1280, height: 800 }, serviceWorkers: "block", timezoneId: "Europe/Berlin", locale: "de-DE" }), p = await c.newPage(); p.setDefaultTimeout(40000); p.on("pageerror", e => ok("Skriptfehler", false, e.message));
    await p.clock.setFixedTime(new Date("2027-05-19T11:00:00+02:00")); await p.addInitScript(v => { for (const [k, x] of Object.entries(v)) if (!localStorage.getItem(k)) localStorage.setItem(k, JSON.stringify(x)); }, { "gsp.szene": szene, ...mehr });
    await p.goto("http://localhost:8765/grundschule/index.html#/"); await da(p); return p; };
  const da = p => p.waitForFunction(() => document.querySelector("#szHimmel.da.fertig") && !document.body.classList.contains("vorab"));
  const ort = p => p.evaluate(() => Szene.zustand()?.ort ?? null), wahl = p => p.evaluate(() => JSON.parse(localStorage.getItem("gsp.szene")).ort || ""), t = (p, k) => p.keyboard.press(k);

  for (const stil of ["bunt", "leben"]) {
    const p = await auf({ stil, ort: "see" }), L = await p.evaluate(() => Szene.ORTE.map(o => o.id)), gang = [];
    for (let i = 0; i < L.length; i++) { await t(p, "ArrowRight"); gang.push(await ort(p)); if (i < 2) { await da(p); BILDER && await p.screenshot({ path: `${BILDER}/${stil}-${gang[i]}.png` }); } }
    ok(stil + ": rechts geht reihum durch alle", gang.join() === [...L.slice(1), L[0]].join(), gang);
    await t(p, "ArrowLeft"); ok(stil + ": links geht zurück, auch über den Anfang", await ort(p) === L.at(-1), await ort(p));
    await t(p, "ArrowUp"); await t(p, "ArrowDown"); ok(stil + ": hoch und runter ändern nichts", await ort(p) === L.at(-1));
    await t(p, "ArrowLeft"); await da(p); ok(stil + ": nach schnellem Drücken steht die letzte da", await ort(p) === L.at(-2)); ok(stil + ": Stil bleibt", await p.evaluate(() => !!Szene.zustand().bunt) === (stil === "bunt"));
    if (stil === "bunt") { await p.waitForTimeout(1500); const q = await p.$$eval(".sz-blatt img", l => l.map(i => i.src.split("/").pop())); ok("bunt: nur das gewählte Bild liegt da, samt seinen Tieren", q.length > 0 && q.every(n => n.startsWith(L.at(-2) + "-")), q); }
    BILDER && await p.screenshot({ path: `${BILDER}/${stil}-zuletzt.png` });
    await p.reload(); await da(p); ok(stil + ": bleibt nach dem Neuladen", await ort(p) === L.at(-2) && await wahl(p) === L.at(-2));
    if (stil === "bunt") {
      const vor = await ort(p), gleich = async n => { await t(p, "ArrowRight"); ok(n, await ort(p) === vor, await ort(p)); };
      await p.evaluate(() => Portal.einstellungen()); await gleich("Einstellungen offen: Pfeil tut nichts"); await t(p, "Escape");
      await p.waitForFunction(() => document.querySelector("#faecher").hidden); await p.click(".st-such"); await p.waitForSelector("#suche:not([hidden]) input"); await p.keyboard.type("Wald"); await gleich("in der Suche: Pfeil tut nichts"); await t(p, "Escape"); await p.waitForFunction(() => document.querySelector("#suche").hidden);
      await p.evaluate(() => GSHg.auf()); await gleich("Hintergrundwahl offen: Pfeil tut nichts"); await t(p, "Escape");
      await p.evaluate(() => { location.hash = "#/mathe"; }); await p.waitForFunction(() => !document.body.classList.contains("startseite")); await t(p, "ArrowRight"); ok("andere Seite: Wahl unverändert", await wahl(p) === vor);
    }
    await p.context().close();
  }
  /* Zufällig: Es geht von der ausgelosten Landschaft aus weiter */
  { const p = await auf({ stil: "bunt" }), L = await p.evaluate(() => Szene.ORTE.map(o => o.id)), h = await ort(p); await t(p, "ArrowRight"); ok("ohne Wahl: weiter ab der heutigen", await ort(p) === L[(L.indexOf(h) + 1) % L.length]); await p.context().close(); }
  await b.close(); console.log(schlecht ? schlecht + " Fehler" : "alles gut"); process.exit(schlecht ? 1 : 0);
})().catch(e => { console.log("FEHLER", e.message); process.exit(1); });
