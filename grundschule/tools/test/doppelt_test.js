/* „2 × A5 auf A4“ (doc.s.doppelt): Umschalter, Druckseiten, PDF, Quer- und Hochformat, Lösungen, A5- und A3-Blätter.
   Aufruf: node grundschule/tools/test/doppelt_test.js [Ordner für Ausgaben]   Startet selbst einen Server. */
const { chromium } = require("playwright"), http = require("http"), fs = require("fs"), path = require("path");
const REPO = path.resolve(__dirname, "../../.."), AUS = process.argv[2];
const MIME = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webp": "image/webp", ".svg": "image/svg+xml", ".png": "image/png" };
let gut = 0, fehler = 0;
const ok = (was, ja, info = "") => { if (ja) { gut++; return; } fehler++; console.log("FEHLER " + was + (info !== "" ? " (" + info + ")" : "")); };
const gleich = (was, ist, soll) => ok(was, JSON.stringify(ist) === JSON.stringify(soll), JSON.stringify(ist));
const server = http.createServer((q, a) => {
  let u = decodeURIComponent(q.url.split("?")[0]); if (u.endsWith("/")) u += "index.html";
  const d = path.join(REPO, u); if (!d.startsWith(REPO) || !fs.existsSync(d) || !fs.statSync(d).isFile()) { a.writeHead(404); return a.end(); }
  a.writeHead(200, { "Content-Type": MIME[path.extname(d)] || "application/octet-stream" }); fs.createReadStream(d).pipe(a);
});
/* Papiergröße je PDF-Seite in mm */
const pdfSeiten = buf => [...buf.toString("latin1").matchAll(/\/MediaBox\s*\[\s*([\d.]+)\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)\s*\]/g)].map(m => [m[3], m[4]].map(x => Math.round(x / 72 * 25.4)).join("x"));
(async () => {
  await new Promise(r => server.listen(0, r));
  const br = await chromium.launch();
  try {
    const p = await (await br.newContext({ viewport: { width: 1440, height: 900 }, serviceWorkers: "block", acceptDownloads: true, deviceScaleFactor: AUS ? 2 : 1 })).newPage(); p.setDefaultTimeout(20000);
    p.on("pageerror", e => ok("Skriptfehler", false, e.message)); await p.addInitScript(() => { window.print = () => { window.GEDRUCKT = (window.GEDRUCKT || 0) + 1; }; });
    await p.goto(`http://localhost:${server.address().port}/grundschule/#/arbeitsblatt`); await p.waitForSelector("#abBib .ab-bib-el", { state: "attached", timeout: 60000 }); await p.waitForTimeout(600);
    const stelle = async (bs, s) => {
      await p.evaluate(async ([bs, s]) => { const v = ABSpeicher.leer("Doppelt"); Object.assign(v.s, { titel: "Rechnen und Schreiben" }, s); v.bs = bs.map((b, i) => { const n = { ...(AB.B[b.typ].neu?.() || {}), id: "b" + i, ...b }; AB.B[b.typ].gen?.(n); return n; }); const n = await ABSpeicher.neu(v); location.hash = "#/arbeitsblatt/" + n.id; }, [bs, s]);
      await p.waitForTimeout(700);
    };
    const auf = async () => { if (!await p.locator(".ab-exppop").count()) await p.locator('[data-band="export"]').first().click(); await p.waitForSelector(".ab-exppop"); };
    const setze = async (art, doppelt) => { await auf(); await p.locator(`.ab-exppop [data-art="${art}"]`).click(); if (doppelt != null) await p.locator(`.ab-exppop [data-doppelt="${doppelt}"]`).click(); };
    const ist = () => p.evaluate(() => !!ABSpeicher.aktuell().s.doppelt);
    /* Druck: Lage der Seiten im Druckbild und das PDF, das der Browser daraus macht */
    const druck = async name => {
      const n = await p.evaluate(() => window.GEDRUCKT || 0); await auf(); await p.locator('.ab-exppop [data-ex="druck"]').click();
      await p.waitForFunction(n => (window.GEDRUCKT || 0) > n, n);
      await p.emulateMedia({ media: "print" });
      const lage = await p.evaluate(() => [...document.querySelectorAll(".ab-druckseite")].map(d => { const o = d.getBoundingClientRect(), mm = x => Math.round(x / 96 * 25.4); return [...d.children].filter(x => !x.matches(".ab-schnitt")).map(x => { const r = x.getBoundingClientRect(); return [mm(r.left - o.left), mm(r.top - o.top), mm(r.width), mm(r.height)].join(" "); }).join(" | "); }));
      const schnitt = await p.evaluate(() => [...document.querySelectorAll(".ab-druckseite")].map(d => { const l = d.querySelector(".ab-schnitt line"); if (!l) return ""; const o = d.getBoundingClientRect(), r = l.getBoundingClientRect(), mm = x => Math.round(x / 96 * 254) / 10; return [mm(r.left - o.left), mm(r.top - o.top), mm(r.right - o.left), mm(r.bottom - o.top)].join(" "); }));
      const buf = await p.pdf({ preferCSSPageSize: true, printBackground: true }); await p.emulateMedia({ media: null });
      if (AUS) fs.writeFileSync(`${AUS}/druck-${name}.pdf`, buf);
      await p.evaluate(() => window.dispatchEvent(new Event("afterprint")));
      return { lage, schnitt, papier: pdfSeiten(buf) };
    };
    const pdf = async name => { await auf(); const [d] = await Promise.all([p.waitForEvent("download"), p.locator('.ab-exppop [data-ex="pdf"]').click()]); const buf = fs.readFileSync(await d.path()); if (AUS) fs.writeFileSync(`${AUS}/pdf-${name}.pdf`, buf); return pdfSeiten(buf); };
    const NEBEN = "0 0 148 210 | 148 0 148 210", UNTER = "0 0 210 148 | 0 148 210 148", EINZEL = "0 0 210 297";
    const AUFG = [{ typ: "ueberschrift", text: "Kleine Wörter, große Wörter" }, { typ: "text", text: "Lies den Satz *genau*." }, { typ: "linien" }];

    await stelle(AUFG, {});
    await auf(); ok("Zuerst einfach", !await ist()); await setze("blatt");
    let d = await druck("einfach"); gleich("Einfach: Lage", d.lage, [EINZEL]); gleich("Einfach: keine Schneidelinie", d.schnitt, [""]); gleich("Einfach: Papier", d.papier, ["210x297"]);
    await setze("blatt", "1"); ok("Umschalter an", await ist());
    ok("Umschalter zeigt den Stand", await p.locator('.ab-exppop [data-doppelt="1"].an').count() === 1);
    if (AUS) await p.screenshot({ path: AUS + "/menue.png" });
    d = await druck("hoch"); gleich("Hochformat: Lage", d.lage, [NEBEN]); gleich("Hochformat: Schneidelinie mittig", d.schnitt, ["148.5 0 148.5 210"]); gleich("Hochformat: Papier", d.papier, ["297x210"]);
    gleich("PDF Hochformat", await pdf("hoch"), ["297x210"]);
    await setze("beide"); d = await druck("beide"); gleich("Mit Lösungen: jede Seite doppelt", d.lage, [NEBEN, NEBEN]); gleich("Mit Lösungen: Papier", d.papier, ["297x210", "297x210"]);
    await p.evaluate(() => document.activeElement?.blur()); await p.keyboard.press("Control+z"); await p.waitForTimeout(300); ok("Rückgängig schaltet aus", !await ist());

    await stelle(AUFG, { format: "quer" }); ok("Neues Blatt beginnt einfach", !await ist());
    await setze("blatt", "1"); d = await druck("quer"); gleich("Querformat: Lage", d.lage, [UNTER]); gleich("Querformat: Schneidelinie mittig", d.schnitt, ["0 148.5 210 148.5"]); gleich("Querformat: Papier", d.papier, ["210x297"]); gleich("PDF Querformat", await pdf("quer"), ["210x297"]);

    await stelle([{ typ: "text", text: "Seite 1" }, { typ: "umbruch", fmt: "quer" }, { typ: "text", text: "Seite 2" }], { doppelt: true });
    const fmt = await p.evaluate(() => AB.layout(ABSpeicher.aktuell(), { loes: false }).seiten.map(x => x.W > x.H));
    d = await druck("gemischt"); gleich("Zwei Seiten: je Seite nach ihrem Format", d.lage, fmt.map(q => q ? UNTER : NEBEN)); gleich("Zwei Seiten: Papier", d.papier, fmt.map(q => q ? "210x297" : "297x210"));

    await stelle(AUFG, { papier: "a5", doppelt: true }); d = await druck("a5"); ok("A5-Blatt: zweimal auf A4 quer", d.lage.length && d.lage.every(x => x === NEBEN), d.lage.join(" / "));
    await auf(); ok("A5-Blatt: Umschalter nennt A5", await p.locator('.ab-exppop [data-doppelt=""]').innerText() === "A5"); await p.keyboard.press("Escape");
    await stelle(AUFG, { papier: "a3", doppelt: true }); d = await druck("a3"); gleich("A3-Blatt: bleibt einfach", d.lage, ["0 0 297 420"]);
    await auf(); ok("A3-Blatt: kein Umschalter", await p.locator(".ab-exppop [data-doppelt]").count() === 0); await p.keyboard.press("Escape");

    if (AUS) { await stelle(AUFG, { doppelt: true }); await p.evaluate(() => document.body.classList.add("ab-dunkel")); await auf(); await p.screenshot({ path: AUS + "/dunkel.png" }); await p.evaluate(() => document.body.classList.remove("ab-dunkel")); }

    /* Datei → Drucken */
    await stelle(AUFG, {}); await p.evaluate(() => ABEditor.dateiZeigen("drucken")); await p.waitForSelector(".ab-ausgabe");
    await p.locator('[data-doppelt="1"]').click(); await p.waitForTimeout(200); ok("Umschalter unter Datei → Drucken", await ist() && await p.locator('[data-doppelt="1"].an').count() === 1);
    if (AUS) await p.screenshot({ path: AUS + "/datei-drucken.png" });
  } catch (e) { ok("Ablauf", false, e.stack); }
  await br.close(); server.close(); console.log(`${gut} in Ordnung, ${fehler} Fehler`); process.exit(fehler ? 1 : 0);
})();
