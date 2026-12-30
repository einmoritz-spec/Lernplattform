/* Leere Seiten (js/leer-szene.js): Merkliste, Klassenliste, Gruppen, Namen ziehen, Sitzplan, Tagesplan; Computer, Tablet, Handy hoch und quer, dunkel, geteilte Tafel.
   Aufruf: node grundschule/tools/test/leer_szene_test.js [Ordner für Bilder]   Startet selbst einen Server, dauert unter einer Minute. */
const { chromium } = require("./lebendig.js"), http = require("http"), fs = require("fs"), path = require("path");
const REPO = path.resolve(__dirname, "../../.."), AUS = process.argv[2]; if (AUS) fs.mkdirSync(AUS, { recursive: true });
const MIME = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webp": "image/webp", ".svg": "image/svg+xml", ".png": "image/png", ".woff2": "font/woff2" };
let gut = 0, fehler = 0;
const ok = (was, ja, info = "") => { if (ja) { gut++; return; } fehler++; console.log("FEHLER " + was + (info !== "" ? " (" + info + ")" : "")); };
const server = http.createServer((q, a) => {
  let u = decodeURIComponent(q.url.split("?")[0]); if (u.endsWith("/")) u += "index.html";
  const d = path.join(REPO, u); if (!d.startsWith(REPO) || !fs.existsSync(d) || !fs.statSync(d).isFile()) { a.writeHead(404); return a.end(); }
  a.writeHead(200, { "Content-Type": MIME[path.extname(d)] || "application/octet-stream" }); fs.createReadStream(d).pipe(a);
});
const SEITEN = { merkliste: "merkliste", klassenliste: "klasse/liste", gruppen: "klasse/gruppen", ziehen: "klasse/ziehen", sitzplan: "klasse/sitzplan", tagesplan: "klasse/ablauf" };
const ANSICHTEN = { pc: [1440, 900], beamer: [1920, 1080], tablet: [820, 1180], handy: [390, 844], klein: [320, 568], quer: [844, 390], dunkel: [1440, 900, 1], handydunkel: [390, 844, 1] };
/* was auf der Seite steht: Lage von Szene, Text und Knöpfen */
const LAGE = () => { const r = x => { const b = x.getBoundingClientRect(); return [b.left, b.top, b.right, b.bottom].map(Math.round); }, s = document.querySelector(".ls-streifen"), t = document.querySelector(".ls-text, .kw-tp-leer");
  return { szene: s && !s.hidden ? r(s) : null, text: r(t), knoepfe: [...t.querySelectorAll("button,a,input:not([type=file])")].map(r), b: innerWidth, h: innerHeight, breit: document.documentElement.scrollWidth, hoch: document.documentElement.scrollHeight, oben: !!document.querySelector(".kw-tp-leer") }; };
(async () => {
  await new Promise(r => server.listen(0, r));
  const B = `http://localhost:${server.address().port}/grundschule/index.html#/`, br = await chromium.launch(), jobs = [], fehlt = new Set();
  const seite = async ([w, h, dunkel], speicher = {}) => {
    const c = await br.newContext({ viewport: { width: w, height: h }, serviceWorkers: "block", deviceScaleFactor: AUS ? 2 : 1, hasTouch: w < 900, isMobile: w < 900 }), p = await c.newPage(); p.setDefaultTimeout(12000);
    p.on("pageerror", e => ok("Skriptfehler", false, e.stack.slice(0, 500))); p.on("response", r => { if (r.status() === 404 && /bilder\/leer/.test(r.url())) fehlt.add(r.url()); });
    await p.addInitScript(([d, s]) => { if (sessionStorage.getItem("los")) return; sessionStorage.setItem("los", 1); if (d) localStorage.setItem("gsp.dunkel", "1"); for (const [k, v] of Object.entries(s)) localStorage.setItem(k, v); }, [dunkel, speicher]);
    return p;
  };
  for (const [v, m] of Object.entries(ANSICHTEN)) jobs.push(async () => {
    const p = await seite(m);
    for (const [n, u] of Object.entries(SEITEN)) {
      await p.goto(B + u); await p.waitForSelector(n === "merkliste" ? ".mz-leer .ls-text" : n === "tagesplan" ? ".kw-tp-leer" : ".kw-leer .ls-text"); await p.waitForTimeout(350);
      await p.evaluate(() => document.activeElement?.blur());
      const l = await p.evaluate(LAGE), w = `${n} ${v}`;
      ok(`${w}: Szene da`, !!l.szene, JSON.stringify(l)); if (!l.szene) continue;
      ok(`${w}: über die volle Breite`, l.szene[0] <= 0 && l.szene[2] >= l.b, l.szene.join());
      ok(`${w}: Text und Szene überdecken sich nicht`, l.oben ? l.szene[3] <= l.text[1] : l.text[3] <= l.szene[1], `${l.text} / ${l.szene}`);
      if (!l.oben) ok(`${w}: Szene steht am unteren Rand`, Math.abs(l.szene[3] - Math.max(l.h, l.hoch)) <= 1, `${l.szene[3]} von ${l.h}/${l.hoch}`);
      ok(`${w}: höchstens die halbe Seite`, l.szene[3] - l.szene[1] <= l.h * .5, l.szene.join());
      ok(`${w}: Knöpfe im Bild`, l.knoepfe.length > 1 && l.knoepfe.every(k => k[0] >= 0 && k[2] <= l.b), JSON.stringify(l.knoepfe));
      ok(`${w}: nichts zu breit`, l.breit <= l.b, l.breit);
      if (n !== "tagesplan" && l.h >= 560) ok(`${w}: kein Scrollen`, l.hoch <= l.h, `${l.hoch} von ${l.h}`);
      if (AUS) await p.screenshot({ path: path.join(AUS, `${n}-${v}.png`) });
    }
    await p.context().close();
  });
  jobs.push(async () => { // Größe ändern: neu gezeichnet
    const p = await seite([1440, 900]); await p.goto(B + "klasse/liste"); await p.waitForSelector(".ls-streifen svg"); const zahl = () => p.locator(".ls-streifen .ls-haken").count(), vor = await zahl();
    await p.evaluate(() => document.querySelector("#kwSeite").style.width = "500px"); await p.waitForTimeout(400); const nach = await zahl(); ok("weniger Haken auf schmaler Seite", vor > nach && nach >= 4, `${vor} → ${nach}`);
    await p.fill("#kwKlName", "4b"); await p.click("#kwKlAn"); await p.waitForSelector(".ls-streifen", { state: "detached" }); ok("Klasse angelegt", await p.waitForFunction(() => (localStorage.getItem("gsp.klassenwerkzeuge") || "").includes("4b")).then(() => true, () => false));
    await p.goto(B + "klasse/gruppen"); await p.waitForSelector(".kw-leer .ls-text"); ok("Klasse ohne Namen: Knopf zur Liste", await p.locator(".ls-text a[href='#/klasse/liste']").count() === 1); await p.context().close();
  });
  jobs.push(async () => { // Tagesplan: Beispieltag, danach keine Leine mehr
    const p = await seite([1440, 900]); await p.goto(B + "klasse/ablauf"); await p.waitForSelector(".ls-streifen svg"); await p.click("#kwTpBeispiel"); await p.waitForSelector(".kw-tp-band"); ok("Leine weg, sobald ein Plan da ist", await p.locator(".ls-streifen").count() === 0); await p.context().close();
  });
  jobs.push(async () => { // Merkliste: Wege führen weiter, mit Inhalt keine Szene
    const p = await seite([1440, 900]);
    for (const [i, h] of ["blaetter", "gestalten/planung/beispiele", "gestalten"].entries()) { await p.goto(B + "merkliste"); await p.waitForSelector(".ls-wege"); await p.locator(".ls-wege a").nth(i).click(); await p.waitForSelector(".mz-leer", { state: "detached" }); ok("Weg " + h, (await p.evaluate(() => location.hash)).startsWith("#/" + h)); }
    await p.evaluate(() => Portal.merkUmschalten("mathe/geld")); await p.goto(B + "merkliste"); await p.waitForSelector("#merk-themen"); ok("mit Inhalt keine Szene", await p.locator(".ls-streifen").count() === 0); await p.context().close();
  });
  for (const [art, felder] of [["zwei", ["gruppen", "sitzplan"]], ["vier", ["ziehen", "ablauf", "gruppen", "sitzplan"]]]) for (const m of [[1440, 900], [1024, 700]]) jobs.push(async () => { // geteilte Tafel
    const p = await seite(m); await p.goto(B + "klasse/timer"); await p.waitForFunction(() => window.KL?.einst);
    await p.evaluate(([art, felder]) => { Object.assign(KL.einst("raster", {}), { art, felder }); KL.speichern(); }, [art, felder]);
    await p.goto(B + "klasse/raster"); await p.waitForSelector(".kw-feld .ls-text, .kw-feld .kw-tp-leer"); await p.waitForTimeout(500);
    const l = await p.evaluate(() => [...document.querySelectorAll(".kw-feld-inhalt")].map(f => { const r = f.getBoundingClientRect(), s = f.querySelector(".ls-streifen"), t = f.querySelector(".ls-text,.kw-tp-leer"), b = s && !s.hidden && s.getBoundingClientRect(), q = t?.getBoundingClientRect();
      return { t: !!t, szene: !!b, breit: !b || Math.abs(b.width - f.clientWidth) <= 2, frei: !b || (t.matches(".kw-tp-leer") ? b.bottom <= q.top + 1 : q.bottom <= b.top + 1), drin: !!q && q.top >= r.top - 1 && q.bottom <= r.bottom + 1 }; }));
    ok(`geteilte Tafel ${art} ${m[0]}`, l.length === felder.length && l.every(x => x.t && x.breit && x.frei && x.drin), JSON.stringify(l));
    if (AUS) await p.screenshot({ path: path.join(AUS, `geteilt-${art}-${m[0]}.png`) }); await p.context().close();
  });
  jobs.push(async () => { // Zeichnungen: Ausschnitt wie im Code, nichts abgeschnitten
    const js = fs.readFileSync(path.join(REPO, "grundschule/js/leer-szene.js"), "utf8"), T = [...js.match(/const TEILE = \{([\s\S]*?)\n {2}\};/)[1].matchAll(/"([^"]+)": \[([^\]]+)\]/g)].map(m => [m[1], m[2].split(", ").map(Number)]), p = await seite([1000, 800]);
    ok("Teile vorhanden", T.length > 10, T.length);
    for (const [n, b] of T) { const s = fs.readFileSync(path.join(REPO, `grundschule/bilder/leer/${n}.svg`), "utf8"); ok(`${n}: Maße wie im Code`, s.includes(`viewBox="${b.join(" ")}"`));
      /* mit Rand gezeichnet: außerhalb des Ausschnitts darf nichts liegen */
      await p.setContent(`<body style="margin:0;background:#fff">${s.replace(/viewBox="[^"]+" width="\d+" height="\d+"/, `viewBox="${b[0] - 60} ${b[1] - 60} ${b[2] + 120} ${b[3] + 120}" width="${b[2] + 120}" height="${b[3] + 120}"`)}`);
      const roh = (await p.screenshot({ clip: { x: 0, y: 0, width: b[2] + 120, height: b[3] + 120 } })).toString("base64");
      const aussen = await p.evaluate(async ([d, B, H]) => { const i = new Image(); i.src = "data:image/png;base64," + d; await i.decode(); const c = document.createElement("canvas"), k = i.width / (B + 120); c.width = i.width; c.height = i.height; const x = c.getContext("2d"); x.drawImage(i, 0, 0); const D = x.getImageData(0, 0, c.width, c.height).data; let n = 0;
        for (let y = 0; y < c.height; y++) for (let q = 0; q < c.width; q++) { if (q >= 60 * k && q < (B + 60) * k && y >= 60 * k && y < (H + 60) * k) continue; const o = (y * c.width + q) * 4; if (D[o] + D[o + 1] + D[o + 2] < 750) n++; } return n; }, [roh, b[2], b[3]]);
      ok(`${n}: nichts abgeschnitten`, aussen < 6, aussen + " Punkte außerhalb"); }
    await p.context().close();
  });
  const l = jobs.slice(); await Promise.all([1, 2, 3, 4].map(async () => { while (l.length) await l.shift()().catch(e => ok("Abbruch", false, e.message.slice(0, 400))); }));
  ok("alle Zeichnungen geladen", !fehlt.size, [...fehlt].join(" "));
  await br.close(); server.close(); console.log(`${gut} gut, ${fehler} Fehler`); process.exit(fehler ? 1 : 0);
})();
