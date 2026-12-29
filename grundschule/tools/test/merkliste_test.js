/* Merkliste: Lesezeichen an Beispielstunden und Arbeitsblättern (Themenseite, Übersicht, Ansicht, großes Blatt), Seite #/merkliste, Widget, Handy.
   Aufruf: node grundschule/tools/test/merkliste_test.js [Ordner für Bilder]   Startet selbst einen Server. */
const { chromium } = require("playwright"), http = require("http"), fs = require("fs"), path = require("path");
const REPO = path.resolve(__dirname, "../../.."), AUS = process.argv[2];
const MIME = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webp": "image/webp", ".svg": "image/svg+xml", ".png": "image/png", ".woff2": "font/woff2" };
let gut = 0, fehler = 0;
const ok = (was, ja, info = "") => { if (ja) { gut++; return; } fehler++; console.log("FEHLER " + was + (info !== "" ? " (" + info + ")" : "")); };
const gleich = (was, ist, soll) => ok(was, JSON.stringify(ist) === JSON.stringify(soll), JSON.stringify(ist));
const server = http.createServer((q, a) => {
  let u = decodeURIComponent(q.url.split("?")[0]); if (u.endsWith("/")) u += "index.html";
  const d = path.join(REPO, u); if (!d.startsWith(REPO) || !fs.existsSync(d) || !fs.statSync(d).isFile()) { a.writeHead(404); return a.end(); }
  a.writeHead(200, { "Content-Type": MIME[path.extname(d)] || "application/octet-stream" }); fs.createReadStream(d).pipe(a);
});
const STUNDE = "st:deutsch/adjektive-2", BLATT = "bl:deutsch/adjektive|b1", EIGEN = "bl:ab:deutsch/adjektive|k4";
const MISCHUNG = ["sachunterricht/wetter", "mathe/geld", STUNDE, "st:mathe/geld", BLATT, EIGEN, "kl:wetterbericht"];
(async () => {
  await new Promise(r => server.listen(0, r));
  const B = `http://localhost:${server.address().port}/grundschule/index.html`, br = await chromium.launch();
  const seite = async (opt = {}, merk = null, mehr = {}) => {
    const p = await (await br.newContext({ viewport: { width: 1440, height: 900 }, serviceWorkers: "block", deviceScaleFactor: AUS ? 2 : 1, ...opt })).newPage(); p.setDefaultTimeout(15000);
    p.on("pageerror", e => ok("Skriptfehler", false, e.stack.slice(0, 600)));
    await p.addInitScript(([m, x]) => { if (sessionStorage.getItem("los")) return; sessionStorage.setItem("los", 1); if (m) localStorage.setItem("gsp.merk", JSON.stringify(m)); for (const [k, v] of Object.entries(x)) localStorage.setItem(k, v); }, [merk, mehr]);
    p.merk = () => p.evaluate(() => JSON.parse(localStorage.getItem("gsp.merk") || "[]"));
    p.bild = async (n, o = {}) => { if (AUS) await p.screenshot({ path: path.join(AUS, n + ".png"), ...o }); };
    return p;
  };
  const mz = key => `[data-mz="${key}"]`;
  const teile = []; const teil = (name, fn) => teile.push([name, fn]);
  {
    const idee = JSON.parse(fs.readFileSync(path.join(REPO, "grundschule/daten/klassenleben.json"))).eintraege[0].id; MISCHUNG[6] = "kl:" + idee;
    teil("Themenseite", async () => {
      const p = await seite(); await p.goto(B + "#/thema/deutsch/adjektive");
      const s = p.locator(`#themaBeispiel ${mz(STUNDE)}`); await s.waitFor({ state: "attached" });
      const h = await p.evaluate(() => location.hash);
      await s.evaluate(x => x.click()); gleich("Stunde gemerkt", await p.merk(), [STUNDE]); gleich("Klick öffnet die Stunde nicht", await p.evaluate(() => location.hash), h);
      await p.locator("#themaReiter a", { hasText: "Aufgaben" }).first().click(); await p.evaluate(() => document.querySelector("#themaBlaetter")?.scrollIntoView());
      await p.locator('#themaBlaetter .tb-bild svg').first().waitFor({ state: "attached" });
      await p.locator(`#themaBlaetter ${mz(BLATT)}`).evaluate(x => x.click()); gleich("Blatt gemerkt", await p.merk(), [STUNDE, BLATT]);
      gleich("Klick öffnet das Blatt nicht", await p.locator(".pb-gross").count(), 0);
      await p.locator(`#themaBlaetter ${mz(BLATT)}`).evaluate(x => { x.blur(); x.closest(".abschnitt").scrollIntoView(); }); await p.waitForTimeout(500); await p.bild("themenseite-blaetter");
      await p.locator(`#themaBlaetter [data-mzkarte="${EIGEN}"] .tb-bild`).evaluate(x => x.click()); await p.locator(`.pb-gross ${mz(EIGEN)}`).click();
      gleich("im großen Blatt gemerkt", await p.merk(), [STUNDE, BLATT, EIGEN]); ok("Karte dahinter zeigt es auch", await p.locator(`#themaBlaetter ${mz(EIGEN)}.an`).count() === 1);
      await p.bild("grosses-blatt"); await p.keyboard.press("Escape"); gleich("Esc schließt", await p.locator(".pb-gross").count(), 0);
      await p.context().close();
    });
    teil("Beispielstunden", async () => {
      const p = await seite(); await p.goto(B + "#/gestalten/planung/beispiele"); await p.locator(mz(STUNDE)).click(); gleich("Übersicht", await p.merk(), [STUNDE]);
      await p.locator(`[data-mzkarte="${STUNDE}"] .pb-karte`).click(); const k = p.locator(`.pl-kopf ${mz(STUNDE)}`); await k.waitFor(); ok("Ansicht zeigt gemerkt", await k.evaluate(x => x.classList.contains("an")));
      await p.bild("beispielstunde"); await k.click(); gleich("Ansicht entfernt", await p.merk(), []); await p.context().close();
    });
    teil("Merkliste", async () => {
      const p = await seite({}, [...MISCHUNG, "st:gibt/es-nicht", "bl:gibt/es-nicht|b1"]); await p.goto(B + "#/merkliste"); await p.waitForSelector("#merk-ideen");
      gleich("Gruppen", await p.$$eval(".mz-teil>h3", l => l.map(x => x.textContent)), ["Themen2", "Beispielstunden2", "Arbeitsblätter2", "Klassenleben1"]);
      await p.waitForFunction(() => document.querySelectorAll("#merk-blaetter .tb-bild svg").length === 2); await p.bild("merkliste", { fullPage: true });
      ok("nichts läuft seitlich über", await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      await p.locator(`#merk-stunden ${mz(STUNDE)}`).click(); ok("entfernt", !(await p.merk()).includes(STUNDE)); gleich("Karte blass", await p.locator(".mz-weg").count(), 1);
      await p.locator(`#merk-stunden ${mz(STUNDE)}`).click(); ok("zurückgeholt", (await p.merk()).includes(STUNDE)); gleich("Karte wieder da", await p.locator(".mz-weg").count(), 0);
      await p.locator(`#merk-themen ${mz("mathe/geld")}`).click(); ok("Thema entfernt", !(await p.merk()).includes("mathe/geld"));
      await p.locator(`#merk-blaetter [data-mzkarte="${EIGEN}"] .tb-bild`).click(); await p.locator(".pb-gross [data-bearbeiten]").click(); await p.waitForSelector("#abEditor");
      gleich("Kopie im Ordner des Themas", await p.evaluate(() => ABSpeicher.aktuell().s.ordner), "Adjektive und Vergleichsstufen");
      await p.context().close();
    });
    teil("Leer", async () => { const p = await seite({}, []); await p.goto(B + "#/merkliste"); await p.waitForSelector(".mz-leer .ls-streifen svg"); await p.bild("leer"); await p.context().close(); });
    teil("Widget", async () => {
      const p = await seite({}, MISCHUNG, { "gsp.start": JSON.stringify({ w: [{ id: "merk", g: "M" }] }) }); await p.goto(B + "#/"); const b = p.locator(`[data-mzblatt="${BLATT}"]`); await b.waitFor();
      gleich("Widget zeigt alles", await p.locator(".stw-mk a").count(), MISCHUNG.length); await p.bild("startseite");
      await b.click(); await p.waitForSelector(".pb-gross .pb-seite svg"); await p.context().close();
    });
    for (const dunkel of [0, 1]) teil(dunkel ? "Handy dunkel" : "Handy", async () => {
      const p = await seite({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }, MISCHUNG, dunkel ? { "gsp.dunkel": "1" } : {}); await p.goto(B + "#/merkliste");
      await p.waitForFunction(() => document.querySelectorAll("#merk-blaetter .tb-bild svg").length === 2);
      ok("Handy läuft nicht über", await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); await p.bild(dunkel ? "handy-dunkel" : "handy", { fullPage: true });
      if (!dunkel) { await p.locator(`#merk-blaetter [data-mzkarte="${BLATT}"] .tb-bild`).tap(); await p.waitForSelector(".pb-gross .pb-seite svg"); await p.bild("handy-blatt");
        ok("Knöpfe am Handy im Bild", await p.$$eval(".pb-gross-k button", l => l.every(x => { const r = x.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth && x.scrollHeight <= x.clientHeight + 2; }))); }
      await p.context().close();
    });
  }
  /* die Teile sind unabhängig (eigener Speicher): drei gleichzeitig */
  await Promise.all([0, 1, 2].map(async () => { for (let t; (t = teile.shift());) try { await t[1](); } catch (e) { ok(t[0], false, e.message); } }));
  console.log(`${gut} gut, ${fehler} Fehler`); await br.close(); server.close(); process.exit(fehler ? 1 : 0);
})();
