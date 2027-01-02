/* Voreinstellung der Startseite: schlichter Hintergrund, Mathe, Deutsch, Sachunterricht, Schulgarten an, übrige Fächer aus. Eigene Wahl bleibt erhalten.
   Server: im Ordner des Repos  python3 -m http.server 8765 · Aufruf: node grundschule/tools/test/startseite_schlicht_test.js */
const { chromium } = require("playwright"); let schlecht = 0; const ok = (n, b, x = "") => { if (!b) schlecht++; console.log(b ? "ok" : "FEHLER", n, b ? "" : JSON.stringify(x)); };
(async () => {
  const b = await chromium.launch();
  const auf = async (speicher = {}, dunkel) => { const c = await b.newContext({ viewport: { width: 1280, height: 800 }, serviceWorkers: "block" }), p = await c.newPage(); p.on("pageerror", e => ok("Skriptfehler", false, e.message));
    await c.addInitScript(([s, d]) => { if (sessionStorage.getItem("t")) return; sessionStorage.setItem("t", 1); for (const k in s) localStorage.setItem(k, JSON.stringify(s[k])); if (d) localStorage.setItem("gsp.dunkel", "1"); }, [speicher, dunkel]);
    await p.goto("http://localhost:8765/grundschule/index.html#/"); await fertig(p); return p; };
  const fertig = async p => { await p.waitForSelector(".st-app"); await p.waitForFunction(() => window.Portal && !/vorab|vb-/.test(document.body.className), null, { timeout: 30000 }); await p.waitForTimeout(300); };
  const lage = p => p.evaluate(() => ({ land: !!document.querySelector("#szHimmel"), hg: document.body.classList.contains("hg"), grund: getComputedStyle(document.body).backgroundColor, apps: [...document.querySelectorAll(".st-app")].map(a => a.getAttribute("href").slice(2)).join() }));
  const VIER = "mathe,deutsch,sachunterricht,schulgarten,gestalten,blaetter";
  let p = await auf(), l = await lage(p); ok("neu: schlicht, ohne Landschaft", !l.land && !l.hg, l); ok("neu: genau die vier Fächer", l.apps === VIER, l.apps);
  await p.evaluate(() => location.hash = "#/werken"); await p.waitForFunction(() => /ausgeschaltet/.test(document.querySelector("#haupt").innerText)); ok("alter Link zu Werken erklärt sich", true); await p.evaluate(() => location.hash = "#/"); await p.waitForSelector(".st-app");
  await p.evaluate(() => Portal.einstellungen()); ok("Werken ist in den Einstellungen aus", !(await p.locator('[data-fachan="werken"]').isChecked()));
  await p.evaluate(() => document.querySelector('[data-fachan="werken"]').click()); await p.waitForTimeout(400); ok("Werken lässt sich einschalten", (await lage(p)).apps.includes("werken"));
  await p.reload(); await fertig(p); ok("und bleibt an", (await lage(p)).apps.includes("werken"));
  await p.evaluate(() => Portal.einstellungen()); ok("Hinweis nennt die schlichte Seite", /schlicht/.test(await p.locator("#ewStart .ew-hin").innerText()));
  await p.evaluate(() => document.querySelector('#ewStart [data-szo="see"]').click()); await p.waitForSelector("#szHimmel", { state: "attached" }); ok("Landschaft gewählt: sie erscheint", !(await p.locator("#ewStart .ew-hin").count()));
  await p.reload(); await fertig(p); ok("und bleibt nach dem Neuladen", (await lage(p)).land);
  p = await auf({}, true); l = await lage(p); ok("dunkles Design: auch schlicht", !l.land && l.grund === "rgb(27, 29, 32)", l);
  p = await auf({ "gsp.hg": { hell: { bg: "ohne" } } }); ok("gespeicherte Landschaft bleibt", (await lage(p)).land);
  p = await auf({ "gsp.hg": { hell: { bg: "lagune" } }, "gsp.faecherAus": ["schulgarten", "werken"], "gsp.faecherAn": ["musik"] }); l = await lage(p); ok("eigener Verlauf und eigene Fächer bleiben", l.hg && !l.land && l.apps === "mathe,deutsch,sachunterricht,musik,gestalten,blaetter", l);
  await b.close(); console.log(schlecht ? schlecht + " Fehler" : "alles in Ordnung"); process.exit(schlecht ? 1 : 0);
})();
