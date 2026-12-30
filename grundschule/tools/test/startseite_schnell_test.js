/* Schneller Start: Vor dem Aufblenden der Startseite lädt nichts, was sie nicht braucht (js/nachher.js), danach ist alles da. sw.js fragt beim erneuten Öffnen
   nicht für jede Datei nach, zeigt nach einer Veröffentlichung aber sofort den neuen Stand. Bringt einen eigenen Server mit (eine gemeinsame Last-Modified-Zeit wie
   GitHub Pages).  Aufruf: node grundschule/tools/test/startseite_schnell_test.js */
const { chromium } = require("playwright"), http = require("http"), fs = require("fs"), path = require("path"), WURZEL = path.join(__dirname, "../../..");
let schlecht = 0; const ok = (n, b, x = "") => { if (!b) schlecht++; console.log(b ? "ok" : "FEHLER", n, b ? "" : JSON.stringify(x)); };
const ART = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".webp": "image/webp", ".woff2": "font/woff2", ".webmanifest": "application/manifest+json" };
let stand = Date.parse("2026-12-01T10:00:00Z"), log = []; const neu = {};   // neu: Pfad → angehängter Text, eine geänderte Datei
const server = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split("?")[0]); if (p.endsWith("/")) p += "index.html"; log.push(p); let b; try { b = fs.readFileSync(path.join(WURZEL, p)); } catch { r.writeHead(404); return r.end(); }
  if (neu[p]) b = Buffer.concat([b, Buffer.from(neu[p])]); const e = `W/"${stand.toString(16)}-${b.length.toString(16)}"`, k = { "content-type": ART[path.extname(p)] || "application/octet-stream", etag: e, "last-modified": new Date(stand).toUTCString(), "cache-control": "max-age=600" };
  if (q.headers["if-none-match"] === e) { r.writeHead(304, k); return r.end(); } r.writeHead(200, k); r.end(b);
});
(async () => {
  await new Promise(l => server.listen(0, l)); const U = `http://localhost:${server.address().port}/grundschule/`, b = await chromium.launch({ args: ["--host-resolver-rules=MAP api.github.com 127.0.0.1:1"] });
  const HTML = fs.readFileSync(path.join(WURZEL, "grundschule/index.html"), "utf8"), NACH = [...HTML.matchAll(/type="text\/nachher" src="([^"]+)"/g)].map(m => m[1]), SPAET = [...NACH, "css/blatt.css", "daten/lehrplaene.json", "daten/literatur.json"];
  const auf = async (sw, ziel = "", vorher) => { const c = sw?.newPage ? sw : await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, serviceWorkers: sw ? "allow" : "block", timezoneId: "Europe/Berlin", locale: "de-DE" }), p = await c.newPage(); p.fehler = []; p.on("pageerror", e => p.fehler.push(e.message));
    await p.addInitScript(() => { new MutationObserver(() => { const k = document.body?.classList; if (k?.contains("vb-auf") && !window.aufgeblendet) window.aufgeblendet = { l: performance.getEntriesByType("resource").map(e => e.name), tiere: SzVoegel.geladen() && SzTiere.geladen() }; }).observe(document, { subtree: true, childList: true, attributes: true, attributeFilter: ["class"] }); });
    await vorher?.(p); await p.goto(U + ziel); return p; };
  const da = p => p.waitForFunction(() => window.aufgeblendet, null, { timeout: 30000, polling: 50 });

  { const p = await auf(); await da(p); const v = await p.evaluate(() => aufgeblendet); ok("vor dem Aufblenden lädt nur, was die Startseite braucht", NACH.length > 20 && !v.l.some(u => SPAET.some(s => u.endsWith("/grundschule/" + s))), v.l.filter(u => SPAET.some(s => u.endsWith(s))));
    ok("Tierbilder sind beim Aufblenden da", v.tiere); await p.waitForFunction(() => window.Nachher.da && window.Nah && window.Modelle && window.PdfLeser, null, { timeout: 10000 }); ok("danach ist alles da", true);
    ok("Reihenfolge wie in index.html", JSON.stringify(await p.evaluate(() => [...document.querySelectorAll("script:not([type])")].map(s => s.getAttribute("src")))).includes(JSON.stringify(NACH).slice(1, -1)));
    ok("blatt.css behält seinen Platz", await p.evaluate(() => { const l = [...document.styleSheets].map(s => s.href || ""), i = l.findIndex(h => h.endsWith("/css/blatt.css")); return l[i - 1].endsWith("bildschirm.css") && l[i + 1].endsWith("suche.css"); })); ok("ohne Fehler", !p.fehler.length, p.fehler); await p.context().close(); }
  { const p = await auf(null, "#/thema/mathe/" + JSON.parse(fs.readFileSync(path.join(WURZEL, "grundschule/daten/index.json"))).find(t => t.fach === "mathe").id); await p.waitForSelector("#themaReiter a", { state: "attached", timeout: 20000 }); ok("Themenseite direkt geöffnet: alles geladen, bevor sie erscheint", await p.evaluate(() => Nachher.da && !!window.Mediathek && !!window.Werkzeuge)); ok("ohne Fehler", !p.fehler.length, p.fehler); await p.context().close(); }
  { /* Suche öffnen, bevor die Lehrpläne da sind */ let los; const tor = new Promise(r => los = r); const p = await auf(null, "", p => p.route("**/daten/lehrplaene.json", async r => { await tor; await r.continue(); })); await da(p); await p.evaluate(() => document.getElementById("kSuche").click()); await p.waitForSelector("#suche:not([hidden])"); await p.fill("#suchEingabe", "lesen"); await p.waitForTimeout(400); const vor = await p.locator("#suchTreffer a[href^='#/lehrplan']").count(); los(); let n = 0; for (let i = 0; i < 40 && !n; i++) { await p.waitForTimeout(150); n = await p.locator("#suchTreffer a[href^='#/lehrplan']").count(); }
    ok("frühe Suche findet Lehrpläne, sobald sie da sind", !vor && n > 0, [vor, n]); ok("ohne Fehler", !p.fehler.length, p.fehler); await p.context().close(); }
  { /* Service Worker */ let p = await auf(true); await da(p); await p.waitForFunction(() => navigator.serviceWorker.controller && Nachher.da); await p.waitForTimeout(800); const c = p.context(); await p.reload(); await da(p); await p.waitForFunction(() => Nachher.da); await p.waitForTimeout(1200); await p.close();
    log = []; p = await auf(c); await da(p); await p.waitForTimeout(300); ok("erneut öffnen: kaum Rückfragen", log.length < 12, log); await p.waitForTimeout(1500); await p.close();
    stand += 36e5; neu["/grundschule/js/uebergang.js"] = "\nwindow.NEUER_STAND=1;"; log = []; p = await auf(c); await da(p); ok("nach einer Veröffentlichung sofort der neue Stand", await p.evaluate(() => window.NEUER_STAND === 1)); await p.waitForFunction(() => Nachher.da); await p.waitForTimeout(1200); await p.close();
    log = []; p = await auf(c); await da(p); ok("danach wieder ohne Rückfragen, mit neuem Stand", log.length < 12 && await p.evaluate(() => window.NEUER_STAND === 1), log);
    await p.waitForTimeout(1500); await c.setOffline(true); await p.reload(); await da(p); ok("ohne Netz geht die Startseite auf", true); ok("ohne Fehler", !p.fehler.length, p.fehler); await c.close(); }
  await b.close(); server.close(); console.log(schlecht ? schlecht + " Fehler" : "alles gut"); process.exit(schlecht ? 1 : 0);
})();
