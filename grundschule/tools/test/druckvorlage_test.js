/* Druckvorlagen (plan/DRUCKVORLAGEN.md): Seitenfolge Duplex/Normal, Umschalter im Bearbeiten-Menü, Druck, PDF, Word, ohne Code.
   Aufruf: node grundschule/tools/test/druckvorlage_test.js [Ordner für Ausgaben]
   Startet selbst einen Server; das private Repo liegt daneben oder in LP_HEFTE (seine Dateien haben Vorrang, wie mit Code). */
const { chromium } = require("playwright"), http = require("http"), fs = require("fs"), path = require("path");
const REPO = path.resolve(__dirname, "../../.."), PRIVAT = path.join(process.env.LP_HEFTE || path.join(REPO, "../lernplattform-privat"), "dateien"), AUS = process.argv[2];
const MIME = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webp": "image/webp", ".svg": "image/svg+xml", ".png": "image/png" };
let gut = 0, fehler = 0;
const ok = (was, ja, info = "") => { if (ja) { gut++; return; } fehler++; console.log("FEHLER " + was + (info !== "" ? " (" + info + ")" : "")); };
const server = mitCode => new Promise(r => { const s = http.createServer((q, a) => {
  let u = decodeURIComponent(q.url.split("?")[0]); if (u.endsWith("/")) u += "index.html";
  const d = [...(mitCode ? [PRIVAT] : []), REPO].map(o => path.join(o, u)).find(f => fs.existsSync(f) && fs.statSync(f).isFile());
  if (!d) { a.writeHead(404); return a.end(); }
  a.writeHead(200, { "Content-Type": MIME[path.extname(d)] || "application/octet-stream" }); fs.createReadStream(d).pipe(a);
}).listen(0, () => r(s)); });
async function seite(br, s, traege) {
  const p = await (await br.newContext({ viewport: { width: 1440, height: 900 }, serviceWorkers: "block", acceptDownloads: true, deviceScaleFactor: AUS ? 2 : 1 })).newPage(); p.setDefaultTimeout(20000);
  p.on("pageerror", e => ok("Skriptfehler", false, e.message)); await p.addInitScript(() => { window.print = () => { window.GEDRUCKT = 1 + new Set([...document.querySelectorAll("#abDruckbox image")].map(i => i.getAttribute("href")).filter(h => Object.assign(new Image(), { src: h }).complete)).size; }; });
  if (traege) await p.route(/ida-wal\/\d\.webp/, async r => { await new Promise(x => setTimeout(x, traege)); await r.continue(); });
  await p.goto(`http://localhost:${s.address().port}/grundschule/#/arbeitsblatt`); await p.waitForSelector("#abBib .ab-bib-el", { state: "attached", timeout: 60000 }); await p.waitForTimeout(800);
  await p.evaluate(() => {
    const doc = () => { const a = ABSpeicher.aktuell; return typeof a === "function" ? a() : a; };
    window.T = { doc,
      rein: typ => { const e = [...document.querySelectorAll("#abBib .ab-bib-el")].find(x => x.dataset.typ === typ || JSON.stringify(x.dataset).includes("Ida und") || typ === "druckvorlage" && /Ida und/.test(x.textContent)), o = { bubbles: true, cancelable: true, button: 0, pointerId: 1, pointerType: "mouse", clientX: 50, clientY: 50 }; e.dispatchEvent(new PointerEvent("pointerdown", o)); document.dispatchEvent(new PointerEvent("pointerup", o)); },
      /* Seiten als Folge: Dateinummer, „-“ = leer, „AB“ = gewöhnliche Seite */
      folge: d => AB.layout(d || doc(), { loes: false }).seiten.map(p => !p.vorlage ? "AB" : p.stuecke[0]?.vorlage.src?.match(/(\d+)\.webp/)[1] || "-").join(" "),
      bau: (bs, s = {}) => ({ id: "t", name: "t", s: { ...doc().s, ...s }, bs: bs.map((b, i) => ({ ...(AB.B[b.typ].neu?.() || {}), id: "b" + i, ...b })), frei: [] }) };
  });
  return p;
}
const DUPLEX = "1 - 2 6 3 6 4 6 5 9", NORMAL = "1 2 3 4 5 6 6 6 9", OHNE = "2 6 3 6 4 6 5 9";
(async () => {
  const br = await chromium.launch(), s = await server(true), s0 = await server(false);
  try {
    const p = await seite(br, s), W = (t = 400) => p.waitForTimeout(t), folge = () => p.evaluate(() => T.folge());
    await p.evaluate(() => T.rein("druckvorlage")); await W(1200);
    ok("Duplex ist Standard", await folge() === DUPLEX, await folge());
    ok("Zehn Seiten im Editor", await p.locator(".ab-seite").count() === 10);
    ok("Leere Seite nur im Editor beschriftet", await p.locator(".ab-seite").nth(1).getByText("Diese Seite bleibt leer").count() === 1);
    const menue = () => p.locator("#abEig").innerText();
    ok("Name der Vorlage im Menü", /Memory: Ida und der fliegende Wal/.test(await menue()));
    ok("Keine Breite, keine fehlende Quelle", !/Breite|Quelle fehlt/.test(await menue()), await menue());
    if (AUS) { await p.screenshot({ path: AUS + "/editor-duplex.png" }); }
    const kn = v => p.locator(`#abEig [data-v="${v}"]`).first();
    await kn("normal").click(); await W(); ok("Umschalten auf Normal", await folge() === NORMAL, await folge());
    if (AUS) await p.screenshot({ path: AUS + "/editor-normal.png" });
    await kn("duplex").click(); await W(); ok("Zurück auf Duplex", await folge() === DUPLEX);

    const anl = p.locator('#abEig label:has([data-k="anleitung"])');
    ok("Anleitung ist an", await anl.locator("input").isChecked());
    await anl.click(); await W(); ok("Duplex ohne Anleitung", await folge() === OHNE, await folge());
    ok("Acht Seiten im Editor", await p.locator(".ab-seite").count() === 8);
    if (AUS) await p.screenshot({ path: AUS + "/editor-ohne-anleitung.png" });
    await kn("normal").click(); await W(); ok("Normal ohne Anleitung", await folge() === "2 3 4 5 6 6 6 9", await folge());
    await kn("duplex").click(); await W(); await anl.click(); await W(); ok("Anleitung wieder da", await folge() === DUPLEX, await folge());

    /* Zusammen mit anderen Bausteinen und Einstellungen */
    const F = (bs, set) => p.evaluate(([bs, set]) => T.folge(T.bau(bs, set)), [bs, set]);
    const m = { typ: "druckvorlage" }, t = { typ: "text", text: "Hallo" }, u = { typ: "umbruch" };
    ok("Nach einer Seite: Rückseite bleibt frei", await F([t, m]) === "AB - " + DUPLEX, await F([t, m]));
    ok("Nach zwei Seiten: keine Leerseite", await F([t, u, t, m]) === "AB AB " + DUPLEX);
    ok("Danach beginnt eine neue Seite", await F([m, t]) === DUPLEX + " AB");
    ok("Seitenumbruch davor und danach", await F([t, u, m, u, t]) === "AB - " + DUPLEX + " AB", await F([t, u, m, u, t]));
    ok("Normal ohne Leerseiten", await F([t, { ...m, druck: "normal" }, t]) === "AB " + NORMAL + " AB");
    ok("Ohne Anleitung hinter einer Seite", await F([t, { ...m, anleitung: false }, t]) === "AB - " + OHNE + " AB");
    ok("Zwei hintereinander", await F([m, { ...m, druck: "normal" }]) === DUPLEX + " " + NORMAL);
    ok("Kleiner gezogen und frei gestellt: ohne Wirkung", await F([{ ...m, bf: .5, sk: .5, frei: { seite: 0, x: 5, y: 5 } }]) === DUPLEX);
    const roh = await p.evaluate(() => { const d = T.bau([{ typ: "druckvorlage" }], { format: "quer", loch: true, seitenzahl: true, titel: "Titel", kopfAn: true, rand: 20 }), L = AB.layout(d, { loes: false }); return L.seiten.map(p => ({ w: p.W, h: p.H, svg: AB.seiteSvg(L, p, d, { id: "a" }) })); });
    ok("Querformat, Lochrand, Kopf und Seitenzahl ändern nichts", roh.every(x => x.w === 210 && x.h === 297 && !/<text/.test(x.svg)));
    ok("Bild füllt das Blatt", roh.filter(x => x.svg.includes("<image")).length === 9 && roh.every(x => !x.svg.includes("<image") || /x="0" y="0" width="210" height="297"/.test(x.svg) && !x.svg.includes("-k.webp")));
    const q = await p.evaluate(() => { const d = T.bau([{ typ: "druckvorlage", herkunftAus: false }]), L = AB.layout(d, { loes: false }); return AB.seiteSvg(L, L.seiten[2], d, { id: "a" }); });
    ok("Quelle lässt sich einschalten", /NordSüd 2018/.test(q));

    /* Druck, PDF, Word */
    await p.evaluate(() => { const d = T.doc(), L = AB.layout(d, { loes: false }); window.S_ = { svgs: L.seiten.map(p => AB.seiteSvg(L, p, d, { id: "a" })), dims: L.seiten.map(p => [p.W, p.H]) }; });
    const datei = async wie => Buffer.from(await p.evaluate(async wie => {
      if (!AB.exportPdf) await new Promise((r, f) => { const x = document.createElement("script"); x.src = "js/blatt/export.js"; x.onload = r; x.onerror = f; document.head.appendChild(x); });
      const b = wie === "pdf" ? await AB.exportPdf(T.doc(), S_) : await AB.exportWord(T.doc(), "blatt");
      return new Promise(r => { const l = new FileReader(); l.onload = () => r(l.result.split(",")[1]); l.readAsDataURL(b); });
    }, wie), "base64");
    const pdf = await datei("pdf"), docx = await datei("word");
    ok("PDF hat zehn Seiten", (pdf.toString("latin1").match(/\/Type \/Page\b/g) || []).length === 10);
    ok("Word-Datei erstellt", docx.length > 1e5);
    if (AUS) { fs.writeFileSync(AUS + "/duplex.pdf", pdf); fs.writeFileSync(AUS + "/duplex.docx", docx); }
    /* echter Druckweg: Datei → Drucken → Mit Lösungsblatt, dann die Druckansicht des Browsers als PDF */
    const d = await seite(br, s, 1200); await d.evaluate(() => T.rein("druckvorlage")); await d.waitForTimeout(800);
    await d.evaluate(() => ABEditor.dateiZeigen("drucken")); await d.locator('.ab-ausgabe[data-art="beide"]').click();
    await d.waitForFunction(() => window.GEDRUCKT, null, { timeout: 8000 }).catch(() => ok("Druck gestartet", false));
    ok("Druck wartet auf die großen Bilder", await d.evaluate(() => window.GEDRUCKT) === 8, await d.evaluate(() => window.GEDRUCKT));
    ok("Druck mit Lösungen: zehn Seiten", await d.locator("#abDruckbox .ab-druckseite").count() === 10, await d.locator("#abDruckbox .ab-druckseite").count());
    const druck = await d.pdf({ preferCSSPageSize: true, printBackground: true });
    ok("Browserdruck hat zehn Seiten", (druck.toString("latin1").match(/\/Type \/Page\b/g) || []).length === 10);
    if (AUS) fs.writeFileSync(AUS + "/druck.pdf", druck);

    /* ohne Code */
    const o = await seite(br, s0);
    ok("Ohne Code nicht in der Liste", !await o.evaluate(() => [...document.querySelectorAll("#abBib .ab-bib-el")].some(e => /Ida und/.test(e.textContent))));
    ok("Ohne Code nur ein Hinweis", await o.evaluate(() => { const d = T.bau([{ typ: "druckvorlage", vorlage: "ida-wal" }]), L = AB.layout(d, { loes: false }); return L.seiten.length === 1 && /nur mit Code/.test(AB.seiteSvg(L, L.seiten[0], d).replace(/<[^>]+>/g, "")); }));
  } catch (e) { ok("Ablauf", false, e.message); }
  await br.close(); s.close(); s0.close();
  console.log(`${gut} in Ordnung, ${fehler} Fehler`); process.exit(fehler ? 1 : 0);
})();
