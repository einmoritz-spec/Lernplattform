/* „Nachschlagen“ (js/nachschlagen.js) und die Duden-PDFs: ohne Code nichts da, mit Code alle Ansichten, Seite im Buch, aufs Arbeitsblatt, Handy.
   Vorher im Repo-Ordner: python3 -m http.server 8765
   Dann: HEFTE=/pfad/zu/Lernplattform-Privat/dateien node grundschule/tools/test/nachschlagen_test.js  (BILDER=<Ordner> legt Ansichten ab) */
const { chromium } = require("playwright"), http = require("http"), fs = require("fs"), path = require("path");
const BASIS = process.env.BASIS || "http://localhost:8765/grundschule/", HEFTE = process.env.HEFTE, CODE = "testcode123", ORDNER = process.env.BILDER;
if (!HEFTE) { console.log("HEFTE fehlt"); process.exit(1); }
const TYP = { json: "application/json", js: "text/javascript", webp: "image/webp", pdf: "application/pdf", svg: "image/svg+xml" };
const server = http.createServer((q, r) => {
  const k = { "Access-Control-Allow-Origin": q.headers.origin || "*", "Access-Control-Allow-Methods": "GET,POST,OPTIONS", "Access-Control-Allow-Headers": "Authorization, X-Verbindung" };
  if (q.method === "OPTIONS") { r.writeHead(204, k); return r.end(); }
  if (q.method === "POST") { let t = ""; q.on("data", d => t += d).on("end", () => { const ok = t.trim() === CODE; r.writeHead(ok ? 200 : 401, k); r.end(JSON.stringify(ok ? { schluessel: "s" } : {})); }); return; }
  const f = path.join(HEFTE, path.normalize(decodeURIComponent(new URL(q.url, "http://x").pathname)));
  if (q.headers.authorization !== "Bearer s") { r.writeHead(401, k); return r.end(); }
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404, k); return r.end(); }
  r.writeHead(200, { ...k, "Content-Type": TYP[f.split(".").pop()] || "application/octet-stream", "Content-Length": fs.statSync(f).size }); fs.createReadStream(f).pipe(r);
}).listen(8766);
const PDF = ["holzwarth-raether-2013-grundschulgrammatik", "holzwarth-raether-2016-so-schreibe-ich-fehlerfrei", "holzwarth-raether-2012-grundschulwoerterbuch", "clausen-2012-mach-mit-grammatik"].map(x => `buecher/${x}.pdf`);
let fehler = 0; const pruefe = (was, ok) => { console.log((ok ? "ok    " : "FEHLER") + " " + was); if (!ok) fehler++; };
(async () => {
  const b = await chromium.launch();
  const auf = async (frei, o = {}) => {
    const p = await (await b.newContext({ viewport: { width: 1280, height: 800 }, ...o })).newPage(); p.on("pageerror", e => pruefe("kein Skriptfehler: " + e.message, false));
    await p.goto(BASIS + "index.html#/deutsch"); await p.evaluate(() => localStorage.setItem("lernplattform:hefte-server", "http://localhost:8766"));
    await p.waitForFunction(() => window.Hefte && navigator.serviceWorker.controller, null, { timeout: 30000 });
    if (frei) await p.evaluate(c => Hefte.oeffnen(c), CODE); await p.reload(); await p.waitForSelector(".bereich-titel", { timeout: 30000 }); return p;
  };
  const bild = (p, n) => ORDNER && p.waitForTimeout(500).then(() => p.screenshot({ path: path.join(ORDNER, n + ".png") }));
  const geh = async (p, h, s = ".na-eintrag h2") => { await p.evaluate(h => { location.hash = h; }, h); await p.waitForSelector(s, { timeout: 40000 }); await p.waitForTimeout(150); };
  const text = (p, s = ".na-eintrag") => p.textContent(s);
  const status = (p, l) => p.evaluate(l => Promise.all(l.map(async x => (await fetch(x, { headers: { Range: "bytes=0-9" } })).status)), l);

  { const p = await auf(false);
    pruefe("ohne Code: kein Eingang bei Deutsch", await p.locator('a[href="#/nachschlagen"]').count() === 0);
    const s = await status(p, [...PDF, "daten/nachschlagen.json", "bilder/deutsch/duden/gwb/zeppelin.webp"]); pruefe("ohne Code: PDFs, Daten, Bilder fehlen " + s, s.every(x => x === 404));
    await p.evaluate(() => { location.hash = "#/nachschlagen"; }); await p.waitForSelector(".seite.leer"); pruefe("ohne Code: Hinweis statt Seite", (await text(p, ".seite.leer")).includes("Zugangscode")); await p.context().close(); }

  { const p = await auf(true); await bild(p, "deutsch");
    const s = await status(p, PDF); pruefe("mit Code: alle vier PDFs da " + s, s.every(x => x === 200 || x === 206));
    await p.click('a[href="#/nachschlagen"]'); await p.waitForSelector(".na-eintrag h2", { timeout: 40000 });
    const such = async q => { await p.fill(".na-such input", q); return p.locator(".na-z").first().textContent(); };
    pruefe("„flog“ führt zu fliegen", (await such("flog")).startsWith("fliegen")); pruefe("„Äpfel“ führt zu Apfel", (await such("Äpfel")).includes("Apfel")); pruefe("„das Ufo“ mit Artikel", (await such("das Ufo")).includes("Ufo"));
    await p.press(".na-such input", "Enter"); await p.waitForFunction(() => document.querySelector(".na-wort")?.textContent.includes("Ufo")); const t = await text(p); pruefe("Ufo: Mehrzahl, Seite, vier Bilder", t.includes("die Ufos") && t.includes("S. 170") && await p.locator(".na-bild").count() === 4); await bild(p, "wort-ufo");
    const offen = await p.evaluate(async () => { const d = await (await fetch("daten/nachschlagen.json")).json(), aus = []; for (const [n, w] of d.bilder) { const i = new Image(); i.src = `bilder/deutsch/duden/gwb/${n}.webp`; await i.decode().catch(() => aus.push(n)); if (!AB.GWB.e.some(e => e[0] === w)) aus.push("kein Wort " + w); } for (const l of Object.values(d.regelbild)) for (const s of l) { const i = new Image(); i.src = s; await i.decode().catch(() => aus.push(s)); } for (const k of Object.keys(d.regelbild)) if (!AB.REGELN[k]) aus.push("keine Regel " + k); return aus; });
    pruefe("jedes Bild lädt und hat sein Wort " + offen, !offen.length);
    await p.click(".na-eintrag header .quelle"); await p.waitForSelector(".pdl-seite canvas", { timeout: 30000 }); pruefe("S. 170 öffnet das Wörterbuch", (await text(p, ".pdl-pop")).includes("170")); await bild(p, "buchseite"); await p.keyboard.press("Escape"); await p.waitForSelector(".pdl-pop", { state: "detached" });
    await p.click(".na-rein"); await p.waitForSelector(".na-auf"); await p.hover(".na-bf"); await p.click("[data-nablatt]");
    await geh(p, "#/nachschlagen/woerter/fliegen"); await bild(p, "wort-fliegen"); await p.click(".na-rein"); await p.waitForSelector(".na-auf");
    await geh(p, "#/nachschlagen/wortfelder/sagen", ".na-wolke"); await bild(p, "wortfelder"); await p.click(".na-rein");
    await geh(p, "#/nachschlagen/verbformen", ".na-tab"); for (const v of ["fliegen", "essen", "gehen"]) await p.click(`tr[data-verb="${v}"]`).catch(() => pruefe("Verb " + v, false)); await bild(p, "verbformen"); await p.click(".na-rein");
    for (const teil of ["grammatik", "rechtschreiben"]) { await geh(p, "#/nachschlagen/" + teil); const l = await p.$$eval(".na-z", x => x.map(a => a.getAttribute("href"))), aus = [];
      for (const h of l) { await geh(p, h); const r = await p.evaluate(() => { const e = document.querySelector(".na-eintrag"); return [e.querySelector("h2")?.textContent, !!e.querySelector(".quelle"), e.scrollWidth <= e.clientWidth + 1, e.textContent.includes("{")]; }); if (!r[0] || !r[1] || !r[2] || r[3]) aus.push(h); } pruefe(`${teil}: ${l.length} Einträge ` + aus, l.length > 7 && !aus.length); }
    await bild(p, "rechtschreiben"); await geh(p, "#/nachschlagen/grammatik/nomen-faelle"); await bild(p, "grammatik"); await p.click(".na-rein");
    await geh(p, "#/nachschlagen/bilder"); await p.waitForTimeout(600); pruefe("Bilder: alle da", await p.locator(".na-bild").count() === 79); await bild(p, "bilder");
    const d = await p.evaluate(() => { const l = ABSpeicher.aktuell().bs; return { typ: l.map(x => x.typ).join(), karten: l.find(x => x.typ === "begriffskarten")?.karten, tab: l.find(x => x.typ === "tabelle")?.zellen.length, feld: l.find(x => x.typ === "wortfeld")?.wort }; });
    pruefe("auf dem Blatt: " + d.typ, ["begriffskarten", "bild", "wortfeld", "tabelle", "regel"].every(x => d.typ.includes(x)) && d.tab === 4 && d.feld === "sagen" && d.karten.includes("Ufo"));
    await p.evaluate(() => { location.hash = "#/arbeitsblatt"; }); await p.waitForSelector("svg image[href*='duden/gwb/ufo']", { timeout: 40000 }); await p.waitForTimeout(1200); const sv = await p.evaluate(() => [...document.querySelectorAll("svg")].map(x => x.textContent).join(" ")); pruefe("Blatt nennt die Quelle", /Grundschulwörterbuch/.test(sv)); await bild(p, "blatt");
    await p.evaluate(() => { location.hash = "#/thema/deutsch/woerterbuch"; }); await p.waitForSelector(".nach-knopf", { state: "visible", timeout: 30000 }); pruefe("Knopf im Themenkopf", await p.locator(".nach-knopf span").isVisible()); await bild(p, "thema");
    await p.click(".nach-knopf"); await p.waitForSelector(".na-eintrag h2"); pruefe("führt zu Nachschlagen", p.url().includes("#/nachschlagen/woerter")); await p.context().close(); }

  { const p = await auf(true, { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }); await geh(p, "#/nachschlagen", ".na-z"); await bild(p, "handy-liste");
    for (const h of ["woerter/fliegen", "verbformen", "grammatik/nomen-faelle", "bilder", "wortfelder/sagen"]) { await geh(p, "#/nachschlagen/" + h); const w = await p.evaluate(() => document.documentElement.scrollWidth); pruefe(`Handy ${h}: nichts ragt heraus (${w})`, w <= 390); await bild(p, "handy-" + h.split("/")[0]); } await p.context().close(); }
  { const p = await auf(true); await p.evaluate(() => localStorage.setItem("gsp.dunkel", "1")); await p.reload(); await geh(p, "#/nachschlagen/woerter/Sturm"); pruefe("dunkles Design an", await p.evaluate(() => document.documentElement.classList.contains("gs-dunkel"))); await bild(p, "dunkel-wort"); await geh(p, "#/nachschlagen/grammatik/adj-was"); await bild(p, "dunkel-grammatik"); await p.context().close(); }
  await b.close(); server.close(); console.log(fehler ? fehler + " Fehler" : "alles gut"); process.exit(fehler ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
