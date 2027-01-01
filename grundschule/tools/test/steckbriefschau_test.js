/* Große Steckbrief-Ansicht (js/steckbriefschau.js) je Buch auf seiner Themenseite (BUECHER, auswählen mit BUCH=wbl,wba) mit Code: alle Arten öffnen, Bild da, nichts ragt heraus, Blättern, Esc, Seite im Buch, aufs Arbeitsblatt.
   Dazu Kontrolle ohne Code: keine Buchinhalte. Vorher im Repo-Ordner: python3 -m http.server 8765
   Dann: HEFTE=/pfad/zu/Lernplattform-Privat/dateien node grundschule/tools/test/steckbriefschau_test.js  (spielt den geschützten Speicher auf Port 8766 nach) */
const { chromium } = require("playwright"), http = require("http"), fs = require("fs"), path = require("path");
const BASIS = process.env.BASIS || "http://localhost:8765/grundschule/", HEFTE = process.env.HEFTE, CODE = "testcode123";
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
const BUECHER = [   // Seite, Beispielart und ein Wort, das nur mit Code da sein darf
  { id: "wfd", seite: "sachunterricht/voegel", arten: 82, pdf: "haag-2022-was-fliegt-denn-da", art: "eisvogel", s: "S. 56", nennt: ["Was fliegt denn da?, Kosmos 2022", "Paschalis Dougalis"], geheim: "Vogeluhr" },
  { id: "wbl", seite: "sachunterricht/wiese", arten: 82, pdf: "stichmann-marny-2022-was-blueht-denn-da", art: "klatschmohn", s: "S. 54", nennt: ["Was blüht denn da?, Kosmos 2022", "Rita Lüder"], geheim: "Pflanzenfamilien an der Blüte" },
  { id: "wba", seite: "sachunterricht/baeume", arten: 82, pdf: "haag-2022-welcher-baum-ist-das", art: "stiel-eiche", s: "S. 60", nennt: ["Welcher Baum ist das?, Kosmos 2022", "Sonja Schadwinkel"], geheim: "Nach dem Blatt ordnen" },
  { id: "wes", seite: "schulgarten/kraeuter-wildpflanzen", arten: 27, pdf: "hecker-2024-welche-essbare-pflanze-ist-das", art: "giersch", s: "S. 14", nennt: ["Welche essbare Pflanze ist das?, Kosmos 2024", "Marianne Golte-Bechtle"], geheim: "Haltbar machen" },
].filter(x => !process.env.BUCH || process.env.BUCH.split(",").includes(x.id));
let fehler = 0; const pruefe = (was, ok) => { console.log((ok ? "ok    " : "FEHLER") + " " + was); if (!ok) fehler++; };
(async () => {
  const b = await chromium.launch();
  const seite = async (B, frei) => {
    const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage(); p.on("pageerror", e => pruefe("kein Skriptfehler: " + e.message, false));
    await p.goto(BASIS + "index.html#/thema/" + B.seite); await p.evaluate(() => localStorage.setItem("lernplattform:hefte-server", "http://localhost:8766"));
    await p.waitForFunction(() => window.Hefte && navigator.serviceWorker.controller, null, { timeout: 30000 });
    if (frei) { await p.evaluate(c => Hefte.oeffnen(c), CODE); } await p.reload(); await p.waitForSelector(".arb-k", { timeout: 30000 }); return p;
  };
  const ohne = async B => {
    const p = await seite(B, false), r = await p.evaluate(async B => ({ werke: [...document.querySelectorAll(".artenbrowser")].map(x => x.dataset.werk).join(), arten: (await (await fetch(`daten/arten/${B.id}.json`)).json()).arten.length,
      buch: (await fetch(`buecher/${B.pdf}.pdf`)).status, bild: (await fetch(`bilder/sachunterricht/${B.id}/${B.art}.webp`)).status, text: document.body.textContent.includes(B.geheim) }), B);
    pruefe(B.id + " ohne Code: freie Steckbriefe, nichts aus dem Buch " + JSON.stringify(r), r.werke === "frei" && !r.arten && r.buch === 404 && r.bild === 404 && !r.text);
  };
  const mit = async B => {
    const p = await seite(B, true), pruefeB = (was, ok) => pruefe(B.id + " " + was, ok);
    const aus = await p.evaluate(async B => { const aus = [], el = document.querySelector(".artenbrowser"), d = await Artenbrowser.laden(B.id);
      for (const a of d.arten) { document.querySelector(".artv-zu")?.click(); if (!el._oeffne(a.id) && a.nurFibel) continue; const v = document.querySelector(".artv"), i = v.querySelector("figure img"), f = v.querySelector("figure"), t = v.querySelector(".artv-text");
        if (i) { await i.decode().catch(() => aus.push("Bild " + a.name)); if (i.offsetHeight > f.offsetHeight + 1 || i.offsetWidth > f.offsetWidth + 1) aus.push("ragt heraus " + a.name); } else if (!a.fibel) aus.push("ohne Bild " + a.name);
        if (t.scrollWidth > t.clientWidth + 1) aus.push("zu breit " + a.name); }
      return d.arten.length >= B.arten ? aus : ["zu wenige Arten"]; }, B);
    pruefeB("alle Arten in der großen Ansicht " + aus.join(", "), !aus.length);
    await p.evaluate(B => document.querySelector(".artenbrowser")._oeffne(B.id + "-" + B.art), B); const name = () => p.textContent(".artv h2");
    const n = await name(); await p.keyboard.press("ArrowRight"); pruefeB("Pfeiltaste blättert", await name() !== n); await p.keyboard.press("ArrowLeft"); pruefeB("und zurück", await name() === n);
    await p.click(".artv-seite"); await p.waitForSelector(".pdl-seite canvas", { timeout: 30000 }); pruefeB("Seite im Buch geht auf", (await p.textContent(".pdl-pop")).includes(B.s));
    await p.keyboard.press("Escape"); await p.waitForSelector(".pdl-pop", { state: "detached" }); pruefeB("danach ist der Steckbrief noch offen", await p.locator(".artv").count() === 1);
    await p.click(".artv .arb-los"); await p.waitForSelector(".artv .arb-oeffnen", { timeout: 60000 }); await p.click(".artv .arb-oeffnen"); await p.waitForSelector("svg image[href*='" + B.id + "/" + B.art + "']", { timeout: 30000 });
    const s = await p.evaluate(() => [...document.querySelectorAll("svg")].map(x => x.textContent).join(" ")); pruefeB("Arbeitsblatt nennt Buch und Zeichner", B.nennt.every(x => s.includes(x)));
  };
  const ohneNeu = async () => {
    const p = await seite({ seite: "sachunterricht/insekten-bienen" }, false), r = await p.evaluate(async () => ({
      neu: await Promise.all(["buecher/oftring-2022-was-krabbelt-denn-da.pdf", "buecher/haag-2024-welcher-gartenvogel-ist-das.pdf", "bilder/sachunterricht/kda/honigbiene.webp", "bilder/sachunterricht/wgv/saatkraehe.webp"].map(async x => (await fetch(x)).status)),
      arten: (await Promise.all(["kda", "wgv"].map(async w => (await (await fetch(`daten/arten/${w}.json`)).json()).arten.length))).join() }));
    pruefe("Gartenvogel und Krabbelbuch ohne Code: nichts da " + JSON.stringify(r), r.neu.every(x => x === 404) && r.arten === "0,0");
  };
  /* Insektenseite: „Was krabbelt denn da?“; Vogelseite: „Gartenvogel“ mit „Was fliegt denn da?“ zusammengeführt */
  const krabbelt = async () => {
    const p = await seite({ seite: "sachunterricht/insekten-bienen" }, true);
    const aus = await p.evaluate(async () => { const aus = [], el = document.querySelector(".artenbrowser"), d = await Artenbrowser.laden(el.dataset.werk, el.dataset.thema), w = ms => new Promise(r => setTimeout(r, ms));
      for (const a of d.arten) { document.querySelector(".artv-zu")?.click(); if (!el._oeffne(a.id)) continue; const v = document.querySelector(".artv"), t = v.querySelector(".artv-text"), f = v.querySelector("figure"); if (!v.querySelector("figure img") && !a.nurFibel) aus.push("ohne Bild " + a.name);
        for (let n = 0; n < a.bilder.length; n++) { if (n) v.querySelectorAll(".artv-daumen button")[n].click(); const i = v.querySelector("figure img"), g = v.querySelector("figure"); await i.decode().catch(() => aus.push("Bild " + a.name)); if (i.offsetHeight > g.offsetHeight + 1 || i.offsetWidth > g.offsetWidth + 1) aus.push("ragt heraus " + a.name + n); }
        if (t.scrollWidth > t.clientWidth + 1) aus.push("zu breit " + a.name); if (a.kasten2 && !t.querySelector(".k-" + a.kasten2)) aus.push("Warnung fehlt " + a.name); }
      if (document.querySelector(".artenbrowser").dataset.werk === "kda+tpf" && d.arten.find(a => a.id === "kda-tagpfauenauge").bilder.filter(b => !b.src.includes("insekten-bienen")).length !== 2) aus.push("Bild doppelt");
      const doppelt = d.arten.map(a => a.latein).filter((l, i, x) => l && x.indexOf(l) !== i); if (doppelt.length) aus.push("doppelt " + doppelt);
      return d.arten.filter(a => a.id.startsWith("kda-")).length === 82 ? aus : ["nicht 82 Arten"]; });
    pruefe("Was krabbelt: alle Arten und Bilder in der großen Ansicht " + aus.join(", "), !aus.length);
    await p.evaluate(() => { document.querySelector(".artv-zu")?.click(); document.querySelector(".artenbrowser")._oeffne("kda-honigbiene"); });
    await p.click(".artv-seite"); await p.waitForSelector(".pdl-seite canvas", { timeout: 30000 }); pruefe("Was krabbelt: Seite im Buch geht auf", (await p.textContent(".pdl-pop")).includes("S. 56"));
    await p.keyboard.press("Escape"); await p.waitForSelector(".pdl-pop", { state: "detached" });
    await p.click(".artv .arb-los"); await p.waitForSelector(".artv .arb-oeffnen", { timeout: 60000 }); await p.click(".artv .arb-oeffnen"); await p.waitForSelector("svg image[href*='kda/honigbiene']", { timeout: 30000 });
    const s = await p.evaluate(() => [...document.querySelectorAll("svg")].map(x => x.textContent).join(" ")); pruefe("Was krabbelt: Arbeitsblatt nennt Buch und Zeichnerin", s.includes("Was krabbelt denn da?, Kosmos 2022") && s.includes("Marianne Golte-Bechtle"));
  };
  const gartenvogel = async () => {
    const p = await seite({ seite: "sachunterricht/voegel" }, true);
    const r = await p.evaluate(async () => { const el = document.querySelector(".artenbrowser"), d = await Artenbrowser.laden(el.dataset.werk, el.dataset.thema), a = d.arten.find(x => x.id === "wfd-amsel"), lat = d.arten.map(x => x.latein.split(" ").slice(0, 2).join(" ")).filter(Boolean);
      const such = (await Artenbrowser.suchListe()).filter(x => x.a.name === "Amsel" && x.thema === "voegel").length;
      return { werk: el.dataset.werk, buch: d.arten.filter(x => !x.nurFibel).length, doppelt: lat.filter((l, i) => lat.indexOf(l) !== i), weitere: a.weitere.map(w => w.werk).join(), such, neu: d.arten.filter(x => x.werk === "wgv").length }; });
    pruefe("Gartenvogel: 104 Arten, keine doppelt " + JSON.stringify(r), r.werk.startsWith("wfd+wgv") && r.buch >= 104 && !r.doppelt.length && r.weitere.includes("wgv") && r.such === 1 && r.neu === 22);
    await p.evaluate(() => document.querySelector(".artenbrowser")._oeffne("wgv-saatkraehe")); await p.click(".artv-seite"); await p.waitForSelector(".pdl-seite canvas", { timeout: 30000 }); pruefe("Gartenvogel: Seite im Buch geht auf", (await p.textContent(".pdl-pop")).includes("S. 85"));
  };
  await Promise.all(BUECHER.flatMap(B => [ohne(B), mit(B)]).concat(process.env.BUCH ? [] : [ohneNeu(), krabbelt(), gartenvogel()]));
  await b.close(); server.close(); server.closeAllConnections?.(); console.log(fehler ? fehler + " Fehler" : "alles in Ordnung"); process.exit(fehler ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
