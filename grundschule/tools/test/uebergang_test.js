/* Seitenwechsel (js/uebergang.js, wechsel() in js/app.js, Bilder zuerst aus dem Speicher in sw.js).
   Server: im Ordner des Repos  python3 -m http.server 8765 · Aufruf: node tools/test/uebergang_test.js */
const { chromium } = require("./landschaft.js");
const B = "http://localhost:8765/grundschule/index.html";
const w = ms => new Promise(r => setTimeout(r, ms));
let schlecht = 0; const ok = (n, x, mehr = "") => { console.log((x ? "ok     " : "FEHLER ") + n + (x ? "" : "  " + mehr)); if (!x) schlecht++; };
const HANDY = { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true };
/* schreibt je Bild mit, wie viele Bilder im Blickfeld einer neuen Seite schon da sind */
const waechter = () => { window.luecken = []; let seite = null; (function b() { const h = document.querySelector("#haupt"), s = h?.firstElementChild;
  if (s && s !== seite) { seite = s; const l = [...h.querySelectorAll(".kbild img,.tbild img,.st-app img")].filter(i => { const r = i.getBoundingClientRect(); return r.width && r.top < innerHeight && r.bottom > 0; }); window.luecken.push([location.hash, l.filter(i => !i.complete).length, l.length]); }
  requestAnimationFrame(b); })(); };
(async () => {
  const br = await chromium.launch();
  const auf = async (opt = {}, vor) => { const c = await br.newContext({ serviceWorkers: "block", ...opt }), p = await c.newPage(); p.fehler = []; p.on("pageerror", e => p.fehler.push(e.message)); if (vor) await p.addInitScript(vor); await p.goto(B + "#/"); await p.waitForSelector(".st-app"); await w(1500); return p; };
  const klick = (p, s) => p.evaluate(s => document.querySelector(s).click(), s);
  const da = (p, h, s) => p.waitForFunction(([h, s]) => location.hash === h && document.querySelector(s) && !document.querySelector("#haupt .lader") && !document.documentElement.matches(":active-view-transition"), [h, s], { timeout: 9000 });
  const faelle = {
    async "Seiten erscheinen mit ihren Bildern"() { for (const [n, o] of [["Computer", {}], ["Handy", HANDY]]) { const p = await auf(o, waechter); await p.evaluate(() => { luecken.length = 0; });
      await klick(p, '.st-app[href="#/mathe"]'); await da(p, "#/mathe", ".karte"); await klick(p, "#haupt a.karte"); await p.waitForSelector("#themaKopf"); await w(500); await p.evaluate(() => history.back()); await da(p, "#/mathe", ".karte"); await p.evaluate(() => { location.hash = "#/"; }); await p.waitForSelector(".st-app"); await w(500);
      const l = await p.evaluate(() => luecken); ok(n + ": vier Seiten, keine Lücke", l.length >= 4 && l.every(x => !x[1] && x[2]), JSON.stringify(l)); ok(n + ": keine Skriptfehler", !p.fehler.length, p.fehler.join()); await p.context().close(); } },
    async "Schnell hintereinander tippen"() { const p = await auf(); await p.evaluate(() => { for (const h of ["#/mathe", "#/deutsch", "#/thema/mathe/geld", "#/schulgarten"]) location.hash = h; }); await da(p, "#/schulgarten", ".karte"); await w(500);
      ok("letzte Seite gewinnt", await p.evaluate(() => !!document.querySelector('#haupt a.karte[href^="#/thema/schulgarten/"]') && !document.querySelector("#themaKopf") && document.body.dataset.fach === "schulgarten")); ok("nichts bleibt hängen", await p.evaluate(() => !document.body.matches(".wartet,.laedt") && !document.querySelector("[style*='view-transition-name: ueb']") && !document.querySelector("img.ueb-wartet:not([loading=lazy])"))); ok("keine Skriptfehler", !p.fehler.length, p.fehler.join()); await p.context().close(); },
    async "Fenster beim Wechsel"() { const p = await auf(); await p.evaluate(() => { location.hash = "#/deutsch"; }); await w(5); await p.keyboard.press("f"); await p.waitForSelector("#haupt .karte"); await w(500); ok("gerade geöffnete Suche bleibt offen", await p.evaluate(() => !document.querySelector("#suche").hidden)); await p.context().close(); },
    async "Zurück an die alte Stelle"() { const p = await auf(HANDY); await p.evaluate(() => { location.hash = "#/mathe"; }); await da(p, "#/mathe", ".karte"); await p.evaluate(() => scrollTo(0, 1500)); await w(200); const y = await p.evaluate(() => scrollY);
      await p.evaluate(() => [...document.querySelectorAll("#haupt a.karte")].find(k => k.getBoundingClientRect().top > 100).click()); await p.waitForSelector("#themaKopf"); await w(500); ok("Thema beginnt oben", await p.evaluate(() => scrollY) === 0);
      await p.evaluate(() => history.back()); await da(p, "#/mathe", ".karte"); await w(300); const z = await p.evaluate(() => scrollY); ok("Fach an alter Stelle", Math.abs(z - y) < 3, z + " statt " + y); await p.context().close(); },
    async "Langsames Netz"() { const p = await auf(); await p.route("**/daten/themen/**", async r => { await w(1200); r.continue(); }); await p.evaluate(() => { location.hash = "#/mathe"; }); await da(p, "#/mathe", ".karte"); await w(300); await klick(p, "#haupt a.karte"); await w(500);
      ok("alte Seite steht, Linie läuft", await p.evaluate(() => !!document.querySelector("#haupt .karte") && document.body.classList.contains("wartet"))); await p.waitForSelector("#themaKopf"); await w(300); ok("Linie wieder weg", await p.evaluate(() => !document.body.classList.contains("wartet"))); await p.context().close(); },
    async "Himmel der Startseite bleibt nicht liegen"() { const p = await auf(HANDY), rand = () => p.evaluate(() => !!document.querySelector("#szRand"));
      for (const [n, h, s] of [["Arbeitsblatt", "#/arbeitsblatt", "#abSeiten .ab-seite"], ["Fach", "#/mathe", "#haupt .karte"]]) { await p.waitForSelector("#szRand", { state: "attached", timeout: 30000 }); await w(1000); ok(n + ": Rand auf der Startseite da", await rand());
        await p.evaluate(h => { scrollTo(0, 300); location.hash = h; }, h); await p.waitForSelector(s, { timeout: 30000 }); await w(700); ok(n + ": Rand weg", !await rand()); await p.evaluate(() => { location.hash = "#/"; }); }
      ok("keine Skriptfehler", !p.fehler.length, p.fehler.join()); await p.context().close(); },
    async "Ohne Bewegung und ältere Browser"() { for (const [n, o, v] of [["reduzierte Bewegung", { reducedMotion: "reduce" }], ["ohne View Transitions", {}, () => { document.startViewTransition = undefined; }]]) { const p = await auf(o, v); await klick(p, '.st-app[href="#/deutsch"]'); await p.waitForSelector("#haupt .karte"); ok(n, !p.fehler.length, p.fehler.join()); await p.context().close(); } },
    async "Bilder zuerst aus dem Speicher"() { const c = await br.newContext(), p = await c.newPage(); await p.goto(B + "#/"); await p.waitForSelector(".st-app"); await p.waitForFunction(() => navigator.serviceWorker.controller); const u = "bilder/themen/mathe/geld.svg";
      await p.evaluate(u => fetch(u).then(r => r.text()), u); await w(400); let n = 0; await c.route("**/" + u, async r => { n++; await w(1500); r.continue(); });
      const t = await p.evaluate(async u => { const t = performance.now(); await fetch(u).then(r => r.text()); await fetch(u).then(r => r.text()); return performance.now() - t; }, u); ok("sofort da, ohne den Server zu fragen", t < 500 && n === 0, Math.round(t) + " ms, " + n + " Anfragen"); await c.close(); },
  };
  /* der erste Fall misst Bilder und läuft allein, sonst bremsen ihn die anderen */
  const [erster, ...rest] = Object.entries(faelle); await erster[1]().catch(e => ok(erster[0], false, e.message.split("\n")[0]));
  await Promise.all(rest.map(([n, f]) => f().catch(e => ok(n, false, e.message.split("\n")[0]))));
  await br.close(); console.log(schlecht ? schlecht + " Fehler" : "Alles gut"); process.exit(schlecht ? 1 : 0);
})();
