/* Große Bilder aus der Schwesterseite (BILDORT in js/szene-grund.js, sw.js, gemeinsam/offline.js): Der eigene Server ahmt GitHub nach, /Lernplattform/ und
   /Lernplattform-Dateien/ mit je eigener Veröffentlichungszeit. Die ausgelagerten Ordner gibt es unter /Lernplattform/ absichtlich nicht mehr.
   Aufruf: node grundschule/tools/test/bildort_test.js (Repo Lernplattform-Dateien daneben, sonst LP_DATEIEN=…). Mit VERGLEICH=/pfad/zu/altem/stand misst er zusätzlich
   Ladezeit und Bild gegen einen Stand vor dem Umzug (dort liegt alles noch in einem Repo). */
const { chromium } = require("./lebendig.js"), http = require("http"), fs = require("fs"), path = require("path"), crypto = require("crypto");
const WURZEL = path.join(__dirname, "../../.."), DATEIEN = path.join(process.env.LP_DATEIEN || path.join(WURZEL, "../Lernplattform-Dateien"), "docs"), ALT = process.env.VERGLEICH;
let schlecht = 0; const ok = (n, b, x = "") => { if (!b) schlecht++; console.log(b ? "ok" : "FEHLER", n, b ? "" : JSON.stringify(x)?.slice(0, 900)); };
const ART = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".webp": "image/webp", ".woff2": "font/woff2", ".webmanifest": "application/manifest+json" };
const WEG = /^\/grundschule\/bilder\/(voegel|tiere|wald|pflanzen)\//, zeit = { app: Date.parse("2026-12-01T10:00:00Z"), bild: Date.parse("2026-12-02T10:00:00Z") }; let log = [], verzug = 0;
const server = wurzel => http.createServer((q, r) => setTimeout(() => {
  let p = decodeURIComponent(q.url.split("?")[0]); if (p.endsWith("/")) p += "index.html"; log.push(q.url); const bild = p.startsWith("/Lernplattform-Dateien/"), rest = p.replace(/^\/Lernplattform(-Dateien)?/, "");
  let b; try { if (!bild && !wurzel && WEG.test(rest)) throw 0; b = fs.readFileSync(path.join(bild ? DATEIEN : wurzel || WURZEL, rest)); } catch { r.writeHead(404); return r.end(); }
  /* wie GitHub: je Datei bis zu 18 Sekunden Streuung */ const s = (bild ? zeit.bild : zeit.app) + (rest.length * 7 % 19) * 1000, e = `W/"${s.toString(16)}-${b.length.toString(16)}"`, k = { "content-type": ART[path.extname(p)] || "application/octet-stream", etag: e, "last-modified": new Date(s).toUTCString(), "cache-control": "max-age=600" };
  if (q.headers["if-none-match"] === e) { r.writeHead(304, k); return r.end(); } r.writeHead(200, k); r.end(b);
}, verzug));
const blobSha = b => crypto.createHash("sha1").update(`blob ${b.length}\0`).update(b).digest("hex");
(async () => {
  const S = server(); await new Promise(l => S.listen(0, l)); const H = `http://localhost:${S.address().port}`, U = H + "/Lernplattform/grundschule/", b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--host-resolver-rules=MAP api.github.com 127.0.0.1:1"] });
  // nie allgemein c.route benutzen: das schaltet den Speicher des Browsers ab, dann fragt sw.js für jede Datei nach
  const kontext = async (sw, tag = "2027-05-12T10:00:00+02:00", ort = "wald", neu = true) => { const c = await b.newContext({ viewport: { width: 1440, height: 900 }, serviceWorkers: sw ? "allow" : "block", timezoneId: "Europe/Berlin", locale: "de-DE" });
    await c.addInitScript(([neu, ort, tag]) => { if (neu) window.BILDORT = "/Lernplattform-Dateien/grundschule/"; localStorage.setItem("gsp.szene", JSON.stringify({ ort, feste: false })); if (tag) { const V = Date.parse(tag) - Date.now(), D = Date; window.Date = class extends D { constructor(...a) { a.length ? super(...a) : super(D.now() + V); } static now() { return D.now() + V; } }; } }, [neu, ort, tag]); return c; };
  const auf = async (c, u = U) => { const p = await c.newPage(); p.fehler = []; p.weg = []; p.on("pageerror", e => p.fehler.push(e.message)); p.on("response", r => { if (r.status() >= 400 && /bilder\/(voegel|tiere|wald|pflanzen)/.test(r.url())) p.weg.push(r.url()); }); await p.goto(u); await p.waitForFunction(() => document.body.classList.contains("vb-auf"), null, { timeout: 40000, polling: 30 }); return p; };

  for (const ort of ["wald", "see", "wiese", "kueste"]) { const c = await kontext(false, undefined, ort), p = await auf(c); await p.waitForFunction(() => SzVoegel.geladen() && SzTiere.geladen(), null, { timeout: 20000 }); await p.waitForTimeout(500);
    ok(ort + ": Tiere und Landschaft da, nichts fehlt", !p.weg.length && !p.fehler.length, [p.weg, p.fehler]);
    if (ort === "wald") { ok("Bilder kommen aus der Schwesterseite", log.some(u => /Dateien\/grundschule\/bilder\/wald/.test(u)) && log.some(u => /Dateien\/grundschule\/bilder\/voegel/.test(u)));
      const [v, s] = await p.evaluate(async () => { const s = u => new Promise((j, n) => { const e = document.createElement("script"); e.src = u; e.onload = j; e.onerror = n; document.head.append(e); }); if (!window.NahVogel3d) await s("js/nah-vogel3d.js"); if (!window.NahSaeuger3d) await s("js/nah-saeuger3d.js");
        const h = async (o, l, e) => { const I = await (await fetch(BILDORT + o + "index.json")).json(), id = Object.keys(I[l])[0]; return (await fetch(BILDORT + o + id + e + "?" + I[l][id])).ok; }; return [await h("bilder/voegel/3d/", "voegel", ".v3d"), await h("bilder/tiere/3d/", "tiere", ".s3d")]; }); ok("3D-Modelle erreichbar", v && s);
      ok("Leinwand bleibt lesbar (Teilen, Drucken)", await p.evaluate(async () => { const i = new Image(); i.src = BILDORT + "bilder/wald/borke-kiefer.webp"; await i.decode(); const c = document.createElement("canvas"); c.width = c.height = 8; const x = c.getContext("2d"); x.drawImage(i, 0, 0, 8, 8); return x.getImageData(0, 0, 1, 1).data[3] === 255 && c.toDataURL().length > 50; })); }
    await c.close(); }

  { /* Service Worker: umhängen, kaum Rückfragen, neue Bilder, ohne Netz */ const c = await kontext(true); const q = await c.newPage(); await q.goto(H + "/Lernplattform/grundschule/impressum.html").catch(() => { });
    await q.evaluate(async () => { const c = await caches.open("lernplattform-v1"); await c.put(location.origin + "/Lernplattform/grundschule/bilder/voegel/amsel.webp?alt1", new Response("x")); await c.put(location.origin + "/Lernplattform/grundschule/bilder/mathe/bleibt.webp", new Response("y")); }); await q.close();
    let p = await auf(c); await p.waitForFunction(() => navigator.serviceWorker.controller && Nachher.da); await p.waitForTimeout(1000);
    ok("schon Geladenes zieht im Speicher mit um", await p.evaluate(async () => { const c = await caches.open("lernplattform-v1"), k = (await c.keys()).map(x => new URL(x.url)), h = s => k.some(u => u.pathname + u.search === s); return h("/Lernplattform-Dateien/grundschule/bilder/voegel/amsel.webp?alt1") && !k.some(u => u.pathname.startsWith("/Lernplattform/grundschule/bilder/voegel/")) && h("/Lernplattform/grundschule/bilder/mathe/bleibt.webp"); }));
    ok("alte Adresse (noch offene Seite, alter Code): Bild und Verzeichnis kommen vom neuen Ort", await p.evaluate(async () => { const g = async u => (await fetch("/Lernplattform/grundschule/bilder/" + u)).ok; return await g("wald/winter-k.webp?x1") && await g("voegel/index.json") && await g("tiere/index.json"); }));
    await p.reload(); await p.waitForFunction(() => document.body.classList.contains("vb-auf")); await p.waitForFunction(() => Nachher.da); await p.waitForTimeout(1500); await p.close();
    log = []; p = await auf(c); await p.waitForTimeout(300); ok("erneut öffnen: kaum Rückfragen", log.length < 12, log); ok("davon an die Schwesterseite nur der Stand", log.filter(u => u.includes("Dateien")).every(u => u.endsWith("stand.txt")), log); await p.waitForTimeout(1200); await p.close();
    zeit.bild += 36e5; log = []; p = await auf(c); ok("neue Bilder veröffentlicht: Verzeichnisse kommen frisch", log.some(u => u.endsWith("bilder/voegel/index.json")), log); await p.waitForTimeout(1200);
    await c.setOffline(true); await p.reload(); await p.waitForFunction(() => document.body.classList.contains("vb-auf") && SzVoegel.geladen() && SzTiere.geladen(), null, { timeout: 30000 }); ok("ohne Netz stehen Landschaft und Tiere da", !p.fehler.length, p.fehler); await c.close(); }

  { /* Bäume kommen zu spät oder erst beim zweiten Versuch: erst Ersatzzeichnung, dann von selbst der richtige Wald */ const c = await kontext(false); let n = 0;
    await c.route(/bilder\/wald\//, r => n++ < 2 ? r.abort() : r.continue()); const p = await auf(c); ok("Bäume fehlen: Ersatzzeichnung", await p.evaluate(() => !SzWald.da()));
    await p.waitForFunction(() => SzWald.da() && SzHoehle.da(Szene.zustand()), null, { timeout: 20000 }).catch(() => { }); await p.waitForTimeout(2500); ok("Bäume laden von selbst nach", await p.evaluate(() => SzWald.da()) && n > 2, n); if (process.env.BILD) await p.screenshot({ path: process.env.BILD }); await c.close(); }

  { /* Offline-Paket: Liste aus beiden Repos, Umgezogenes wird umgehängt statt geladen, ohne zweite Liste bleibt alles liegen */
    const c = await kontext(false), P = "grundschule/bilder/voegel/", f = n => fs.readFileSync(path.join(DATEIEN, P + n)), A = f("amsel.webp"), B = f("blaumeise.webp"); let zweite = true;
    await c.route("https://api.github.com/**", r => { const d = /dateien/i.test(r.request().url()); if (d && !zweite) return r.fulfill({ status: 403, body: "{}" }); r.fulfill({ json: { tree: d ? [["amsel.webp", A], ["blaumeise.webp", B]].map(([n, x]) => ({ type: "blob", path: "docs/" + P + n, sha: blobSha(x), size: x.length })) : [{ type: "blob", path: P + "amsel.webp", sha: blobSha(A), size: A.length }] } }); });
    const p = await c.newPage(); await p.goto(U + "impressum.html").catch(() => { });
    const vor = (an, shas) => p.evaluate(async ([an, shas]) => { const m = await caches.open("lp-off-meta"); for (const id of ["kern", "bilder", "buecher"]) await m.put(location.origin + "/Lernplattform/__offline/" + id + ".json", new Response(JSON.stringify({ an: id === "bilder" && an, shas: id === "bilder" ? shas : {} }))); }, [an, shas]);
    await vor(true, { [P + "amsel.webp"]: blobSha(A) }); await p.evaluate(async P => (await caches.open("lp-off-bilder")).put(location.origin + "/Lernplattform/" + P + "amsel.webp", new Response("alte Kopie")), P);
    await p.addScriptTag({ url: H + "/Lernplattform/gemeinsam/offline.js" }); log = []; await p.evaluate(() => LernplattformOffline.abgleichen(true));
    const k = () => p.evaluate(async () => (await (await caches.open("lp-off-bilder")).keys()).map(x => new URL(x.url).pathname)); const da = await k();
    ok("Vorrat: umgehängt und ergänzt", da.length === 2 && da.every(x => x.startsWith("/Lernplattform-Dateien/")), da); ok("nur das Fehlende geladen", log.filter(u => u.includes("voegel")).length === 1 && log.some(u => u.includes("blaumeise")), log);
    zweite = false; await p.reload(); await p.addScriptTag({ url: H + "/Lernplattform/gemeinsam/offline.js" }); await p.evaluate(() => LernplattformOffline.abgleichen(true)); ok("Dateien-Repo nicht erreichbar: Vorrat bleibt", (await k()).length === 2); await c.close(); }

  if (ALT) { /* Vergleich mit dem Stand vor dem Umzug, je Anfrage 40 ms Laufzeit */ const T = server(ALT); await new Promise(l => T.listen(0, l)); const V = `http://localhost:${T.address().port}/Lernplattform/grundschule/`; verzug = 40; const erg = { alt: [], neu: [] }, zahl = {};
    for (let i = 0; i < 6; i++) for (const w of i % 2 ? ["alt", "neu"] : ["neu", "alt"]) { const c = await kontext(false, undefined, "wald", w === "neu"); log = []; const p = await auf(c, w === "neu" ? U : V); erg[w].push(await p.evaluate(() => performance.now()) | 0); zahl[w] = log.length; await c.close(); }
    const m = a => [...a].sort((x, y) => x - y)[a.length >> 1]; console.log("Zeit bis zum Aufblenden (ms, Mitte aus 6): vorher", m(erg.alt), "nachher", m(erg.neu), "| Anfragen vorher", zahl.alt, "nachher", zahl.neu, JSON.stringify(erg)); T.close(); }
  await b.close(); S.close(); console.log(schlecht ? schlecht + " Fehler" : "alles gut"); process.exit(schlecht ? 1 : 0);
})();
