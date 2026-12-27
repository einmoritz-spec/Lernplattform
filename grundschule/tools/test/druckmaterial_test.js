/* Druckmaterial (plan/DRUCKMATERIAL.md): Karten an ihren Orten, Übersicht, Druckfenster, gedruckte Seiten, Tafel, Suche, ohne Code.
   Aufruf: node grundschule/tools/test/druckmaterial_test.js [Ordner für Screenshots]
   Startet selbst einen Server; privates Repo daneben oder in LP_HEFTE, die PDFs in LP_MATERIAL (Unterordner druck). */
const { chromium } = require("playwright"), http = require("http"), fs = require("fs"), path = require("path");
const REPO = path.resolve(__dirname, "../../.."), PRIVAT = path.join(process.env.LP_HEFTE || path.join(REPO, "../lernplattform-privat"), "dateien"), MATERIAL = process.env.LP_MATERIAL || path.join(REPO, "../lernplattform-material"), AUS = process.argv[2];
const MIME = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".json": "application/json", ".webp": "image/webp", ".svg": "image/svg+xml", ".png": "image/png", ".pdf": "application/pdf", ".woff2": "font/woff2" };
const D = JSON.parse(fs.readFileSync(path.join(PRIVAT, "grundschule/daten/druckmaterial.json"), "utf8"));
let gut = 0, fehler = 0;
const ok = (was, ja, info = "") => { if (ja) { gut++; return; } fehler++; console.log("FEHLER " + was + (info !== "" ? " (" + info + ")" : "")); };
const server = mitCode => new Promise(r => { const s = http.createServer((q, a) => {
  let u = decodeURIComponent(q.url.split("?")[0]); if (u.endsWith("/")) u += "index.html";
  const orte = [...(mitCode ? [path.join(PRIVAT, u), path.join(MATERIAL, u.replace(/^\/grundschule\/material\//, "/"))] : []), path.join(REPO, u)], d = orte.find(f => fs.existsSync(f) && fs.statSync(f).isFile());
  if (!d) { a.writeHead(404); return a.end(); }
  const g = fs.statSync(d).size, k = { "Content-Type": MIME[path.extname(d)] || "application/octet-stream", "Accept-Ranges": "bytes" }, b = /bytes=(\d+)-(\d*)/.exec(q.headers.range || "");
  if (b) { const v = +b[1], e = b[2] ? Math.min(+b[2], g - 1) : g - 1; a.writeHead(206, { ...k, "Content-Range": `bytes ${v}-${e}/${g}`, "Content-Length": e - v + 1 }); return fs.createReadStream(d, { start: v, end: e }).pipe(a); }
  a.writeHead(200, { ...k, "Content-Length": g }); fs.createReadStream(d).pipe(a);
}).listen(0, () => r(s)); });
(async () => {
  const br = await chromium.launch(), s = await server(true), s0 = await server(false);
  const neu = async (srv, code, hash, groesse = { width: 1440, height: 900 }, mehr = {}) => {
    const c = await br.newContext({ viewport: groesse, serviceWorkers: "block", deviceScaleFactor: AUS ? 2 : 1, ...mehr }), p = await c.newPage(); p.setDefaultTimeout(20000);
    p.on("pageerror", e => ok("Skriptfehler", false, e.message));
    await p.addInitScript(frei => { let H; Object.defineProperty(window, "Hefte", { configurable: true, get: () => H, set: h => { H = h; if (frei) h.frei = () => true; } }); window.print = () => { }; }, code);
    await p.goto(`http://localhost:${srv.address().port}/grundschule/${hash}`); return p;
  };
  const bild = async (p, n) => { if (AUS) { await p.waitForTimeout(700); await p.screenshot({ path: path.join(AUS, n + ".png") }); } };
  const teile = {
    async uebersicht() {
      const p = await neu(s, true, "#/gestalten/ausdrucken"); await p.waitForSelector(".dm-karte");
      ok("alle in der Übersicht", await p.locator(".dm-seite .dm-karte").count() === D.length);
      await p.waitForFunction(() => [...document.querySelectorAll(".dm-karte img")].slice(0, 6).every(i => i.naturalWidth)); await bild(p, "uebersicht");
      await p.fill(".dm-such input", D[0].titel); ok("Suche grenzt ein", await p.locator(".dm-seite .dm-karte").count() === 1); await p.fill(".dm-such input", "");
      await p.click('[data-f="klasse"][data-w="1"]'); ok("Klasse filtert", await p.locator(".dm-seite .dm-karte").count() === D.filter(m => +m.klassen.split("–")[0] <= 1).length);
      await p.click('[data-f="klasse"][data-w="1"]');
      const m = D.find(x => x.karten?.length && !x.gesperrt); await p.click(`[data-druckmaterial="${m.id}"]`); await p.waitForSelector(".dm-box"); await bild(p, "druckfenster");
      const n = new Set(m.teile.filter(t => t[2] !== 0).flatMap(t => t[1])).size, kn = p.locator('[data-a="druck"]');
      ok("Vorauswahl", (await kn.innerText()).trim() === `${n} ${n === 1 ? "Blatt" : "Blätter"} drucken`, await kn.innerText());
      await p.click('[data-o="pro"][data-w="4"]'); ok("4 auf ein Blatt", (await kn.innerText()).trim().startsWith(String(Math.ceil(n / 4)) + " "), await kn.innerText());
      await p.locator(".dm-gross").first().click(); await p.waitForSelector("#pdfLeser canvas"); await p.keyboard.press("Escape"); await p.waitForSelector("#pdfLeser", { state: "detached" });
      ok("Esc im Leser lässt das Druckfenster offen", await p.locator(".dm-box").count() === 1);
      await p.keyboard.press("Escape"); await p.waitForSelector(".dm-box", { state: "detached" }); await p.waitForTimeout(300); ok("Esc schließt, Seite bleibt", /ausdrucken/.test(p.url()));
      await p.click(`[data-druckmaterial="${m.id}"]`); await p.waitForSelector(".dm-box"); await p.goBack(); await p.waitForSelector(".dm-box", { state: "detached" }); ok("Zurück schließt, Seite bleibt", /ausdrucken/.test(p.url()));
      await p.click(`[data-druckmaterial="${m.id}"]`); await p.click('[data-a="tafel"]'); await p.waitForSelector(".kw-ka canvas"); await bild(p, "tafel");
      const z = () => p.locator(".kw-ka-zahl").innerText(); ok("Tafel beginnt vorn", await z() === `1 von ${m.karten.length}`, await z());
      await p.keyboard.press("ArrowRight"); ok("nächste Karte", await z() === `2 von ${m.karten.length}`, await z());
      await p.click('[data-t="alle"]'); ok("alle Karten", await p.locator(".kw-ka-alle button").count() === m.karten.length); await bild(p, "tafel-alle");
      await p.locator(".kw-ka-alle button").nth(2).click(); ok("Karte ausgesucht", await z() === `3 von ${m.karten.length}`, await z());
      await p.click('[data-t="saetze"]'); ok("Sätze zur Wahl", await p.locator("[data-satz]").count() === D.filter(x => x.karten?.length).length); await bild(p, "tafel-saetze");
    },
    async orte() {
      const kl = [...new Set(D.flatMap(m => m.orte))], p = await neu(s, true, "#/gestalten"); await p.waitForTimeout(1500);
      const J = JSON.parse(fs.readFileSync(path.join(PRIVAT, "grundschule/daten/klassenleben.json"), "utf8")), ids = new Set(J.kategorien.map(k => k.id)), eintraege = new Set((J.eintraege || J.kategorien.flatMap(k => k.eintraege || [])).map(e => e.id));
      for (const o of kl) { const [a, b] = o.split(":"); if (a === "kl") ok("Kategorie gibt es", ids.has(b), o); if (a === "eintrag") ok("Eintrag gibt es", eintraege.has(b), o); }
      const k = kl.find(o => o.startsWith("kl:")).slice(3), n = D.filter(m => m.orte.includes("kl:" + k)).length;
      await p.goto(p.url().split("#")[0] + "#/gestalten/klassenleben/" + k); await p.waitForSelector("[data-dm-ort] .dm-karte"); ok("Karten in der Kategorie", await p.locator("[data-dm-ort] .dm-karte").count() === n);
      if (AUS) { await p.locator("[data-dm-ort]").scrollIntoViewIfNeeded(); await bild(p, "kategorie"); }
      const t = kl.find(o => o.startsWith("thema:")).slice(6); await p.goto(p.url().split("#")[0] + "#/thema/" + t); await p.waitForSelector("#themaDruck .dm-karte", { state: "attached" });
      ok("Karten auf der Themenseite", await p.locator("#themaDruck .dm-karte").count() === D.filter(m => m.orte.includes("thema:" + t)).length);
      if (AUS) { await p.getByText("Aufgaben & Material", { exact: true }).first().click(); await p.waitForTimeout(600); await p.evaluate(() => document.querySelector("#themaDruck").scrollIntoView({ block: "center" })); await bild(p, "thema"); }
    },
    async handy() {
      const p = await neu(s, true, "#/gestalten/ausdrucken", { width: 390, height: 844 }, { hasTouch: true, isMobile: true }); await p.waitForSelector(".dm-karte"); await bild(p, "handy-uebersicht");
      ok("nichts ragt über den Rand", await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      await p.locator(".dm-karte").first().click(); await p.waitForSelector(".dm-box"); await bild(p, "handy-druckfenster");
      const b = await p.locator('[data-a="druck"]').boundingBox(); ok("Druckknopf sichtbar", b && b.y + b.height <= 844, JSON.stringify(b));
      ok("Platz für die Seiten", (await p.locator(".dm-seiten").boundingBox()).height > 220);
    },
    async druck() {
      const p = await neu(s, true, "#/gestalten/ausdrucken"); await p.waitForSelector(".dm-karte");
      for (const m of [D.find(x => x.gesperrt), D.find(x => !x.gesperrt)]) {
        const se = m.teile[0][1].slice(0, 2);
        const r = await p.evaluate(async ([id, se]) => { const m = Druckmaterial.finde(id), b = await Druckmaterial._test.bogen(m, se, { pro: 1 }), i = await Promise.all(b.urls.map(async u => { const x = new Image(); x.src = u; await x.decode(); return [x.naturalWidth, x.naturalHeight]; })), g = await Druckmaterial._test.bogen(m, se.slice(0, 1), { pro: 1, grau: true }), c = document.createElement("canvas"), x = new Image(); x.src = g.urls[0]; await x.decode(); c.width = c.height = 200; const k = c.getContext("2d"); k.drawImage(x, 0, 0, 200, 200); const d = k.getImageData(0, 0, 200, 200).data; let bunt = 0, dunkel = 0; for (let j = 0; j < d.length; j += 4) { bunt = Math.max(bunt, Math.abs(d[j] - d[j + 1]), Math.abs(d[j] - d[j + 2])); if (d[j] < 200) dunkel++; } return { i, bunt, dunkel }; }, [m.id, se]);
        ok("300 dpi je Seite: " + m.id, r.i.every(([w, h]) => Math.max(w / 200, h / 287) * 25.4 > 298 || Math.max(h / 200, w / 287) * 25.4 > 298), JSON.stringify(r.i));
        ok("Schwarz-Weiß ist grau und nicht leer: " + m.id, r.bunt < 8 && r.dunkel > 100, r.bunt + "/" + r.dunkel);
      }
      const m = D.filter(x => !x.gesperrt), r = await p.evaluate(async ids => { const aus = []; for (const id of ids) { const x = Druckmaterial.finde(id), se = x.teile[0][1].slice(0, 2), b = await Druckmaterial._test.auszug(x, se), d = await PDFLib.PDFDocument.load(await b.arrayBuffer()), g = d.getPage(0).getSize(); aus.push([id, d.getPageCount() === se.length, Math.abs(g.width / g.height - x.mass[se[0]][0] / x.mass[se[0]][1]) < .02 || d.getPage(0).getRotation().angle % 180 !== 0]); } return aus; }, m.map(x => x.id));
      r.forEach(([id, a, b]) => ok("Auszug aus dem Original: " + id, a && b, a + "/" + b));
    },
    async ohneCode() {
      const gefragt = [], p = await neu(s0, false, "#/gestalten"); p.on("request", q => { if (/druckmaterial\.json|druckmaterial\/|material\/druck/.test(q.url())) gefragt.push(q.url()); });
      await p.waitForTimeout(1500); ok("kein Reiter ohne Code", await p.getByText("Zum Ausdrucken", { exact: true }).count() === 0);
      await p.goto(p.url().split("#")[0] + "#/gestalten/ausdrucken"); await p.waitForTimeout(800); ok("Hinweis auf den Code", await p.getByText("Zugangscode").count() > 0);
      await p.goto(p.url().split("#")[0] + "#/klasse"); await p.waitForTimeout(1200); ok("kein Tafelwerkzeug ohne Code", await p.evaluate(() => !document.querySelector('[href="#/klasse/karten"], [data-w="karten"]')));
      ok("keine Anfrage ohne Code", gefragt.length === 0, gefragt.join());
      const oeff = ["js/druckmaterial.js", "js/klasse/karten.js", "css/druckmaterial.css", "js/app.js"].map(f => fs.readFileSync(path.join(REPO, "grundschule", f), "utf8")).join(" "); D.forEach(m => ok("Titel nicht im öffentlichen Code", !oeff.includes(m.titel), m.titel));
    }
  };
  await Promise.all(Object.entries(teile).map(([n, f]) => f().catch(e => ok("Teil " + n, false, e.message.split("\n").slice(0, 3).join(" ")))));
  await br.close(); s.close(); s0.close(); console.log(`${gut} gut, ${fehler} Fehler`); process.exit(fehler ? 1 : 0);
})();
