/* Tier- und Pflanzenführer (tpf) auf seinen Themenseiten, mit Code: Anzahl, jedes Bild lädt, nichts ragt heraus, keine Art doppelt, Suche, Buchseite, Arbeitsblatt; am Handy nichts zu breit.
   Ohne Code: kein Steckbrief, kein Bild, kein PDF. Aufruf wie steckbriefschau_test.js (Port 8765, HEFTE). BILDER=ordner speichert Ansichten; NUR=wald,voegel prüft nur diese Themen. */
const { chromium } = require("playwright"), http = require("http"), fs = require("fs"), path = require("path");
const BASIS = process.env.BASIS || "http://localhost:8765/grundschule/", HEFTE = process.env.HEFTE, CODE = "testcode123", PORT = 8767;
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
}).listen(PORT);
let fehler = 0; const pruefe = (was, ok) => { console.log((ok ? "ok    " : "FEHLER") + " " + was); if (!ok) fehler++; };
const THEMEN = { voegel: 80, wald: 90, wiese: 60, "insekten-bienen": 24, baeume: 51, fruehblueher: 16, "tiere-winter": 20, amphibien: 18, "teich-see": 100 }, NUR = (process.env.NUR || Object.keys(THEMEN).join()).split(",");
(async () => {
  const b = await chromium.launch();
  const seite = async (frei, th, viewport = { width: 1280, height: 800 }) => {
    const p = await (await b.newContext({ viewport })).newPage(); p.on("pageerror", e => pruefe("kein Skriptfehler: " + e.message, false));
    await p.goto(BASIS + "index.html#/thema/sachunterricht/" + th); await p.evaluate(u => localStorage.setItem("lernplattform:hefte-server", u), "http://localhost:" + PORT);
    await p.waitForFunction(() => window.Hefte && navigator.serviceWorker.controller, null, { timeout: 30000 });
    if (frei) await p.evaluate(c => Hefte.oeffnen(c), CODE); await p.reload(); await p.waitForSelector(".arb-k", { timeout: 30000 }); return p;
  };
  const ohne = async () => {
    const p = await seite(false, "wald"), r = await p.evaluate(async () => ({ arten: (await (await fetch("daten/arten/tpf.json")).json()).arten.length, buch: (await fetch("buecher/van-saan-et-al-2022-tier-und-pflanzenfuehrer.pdf")).status,
      bild: (await fetch("bilder/sachunterricht/tpf/dachs.webp")).status, werke: [...document.querySelectorAll(".artenbrowser")].map(x => x.dataset.werk).join(), suche: (await Artenbrowser.suchListe()).filter(x => x.a.id.startsWith("tpf-")).length }));
    pruefe("ohne Code nichts aus dem Buch " + JSON.stringify(r), !r.arten && r.buch === 404 && r.bild === 404 && !r.werke.includes("tpf") && !r.suche);
  };
  const thema = async th => {
    const p = await seite(true, th), r = await p.evaluate(async () => {
      const el = [...document.querySelectorAll(".artenbrowser")].find(x => x.dataset.werk.includes("tpf")), aus = [], namen = {}; if (!el) return { zahl: 0, aus: ["kein Arten-Browser"], frei: [] };
      el.querySelector(".arb-g")?.click(); await new Promise(r => setTimeout(r, 200));   // „Alle“
      if (el.dataset.werk.startsWith("tpw")) { const k = [...el.querySelectorAll(".arb-k")].map(x => x.querySelector("b, .arb-name, span:last-child")?.textContent || x.textContent); for (const n of k) if (k.filter(x => x === n).length > 1) aus.push("doppelt " + n); return { zahl: k.length, aus, frei: [] }; }   // Seitenspalte statt großer Ansicht
      const d = await Artenbrowser.laden(el.dataset.werk, el.dataset.thema), ids = [], frei = [];
      for (const { id } of d.arten) { document.querySelector(".artv-zu")?.click(); if (!el._oeffne(id)) continue; ids.push(id); const v = document.querySelector(".artv"), i = v.querySelector("figure img"), f = v.querySelector("figure"), t = v.querySelector(".artv-text"), n = v.querySelector("h2").textContent;
        namen[n] = (namen[n] || 0) + 1; if (!v.querySelector(".artv-seite")) frei.push(n);
        if (i) { if (!i.complete || !i.naturalWidth) await i.decode().catch(() => aus.push("Bild fehlt " + n)); if (i.offsetHeight > f.offsetHeight + 1 || i.offsetWidth > f.offsetWidth + 1) aus.push("ragt heraus " + n); } else if (/^tpf-/.test(id)) aus.push("ohne Bild " + n);
        if (t.scrollWidth > t.clientWidth + 1) aus.push("zu breit " + n); }
      for (const n in namen) if (namen[n] > 1) aus.push("doppelt " + n); document.querySelector(".artv-zu")?.click(); return { zahl: ids.length, aus, frei }; });
    pruefe(`${th}: ${r.zahl} Steckbriefe ${r.aus.join(", ")}` + (r.frei.length ? ` (ohne Buchseite: ${r.frei.join(", ")})` : ""), r.zahl >= THEMEN[th] && !r.aus.length);
    if (process.env.BILDER) { await p.locator(".artenbrowser[data-werk*=tpf]").scrollIntoViewIfNeeded(); await p.waitForTimeout(900); await p.screenshot({ path: path.join(process.env.BILDER, th + ".png") }); } await p.close();
  };
  const handy = async () => {
    const p = await seite(true, "wald", { width: 360, height: 780 }), aus = await p.evaluate(async () => { const el = document.querySelector(".artenbrowser[data-werk*=tpf]"), aus = []; el._oeffne("tpf-dachs"); const ids = [...document.querySelectorAll(".artv-streifen button")].map(x => x.dataset.id);
      for (const id of ids) { document.querySelector(".artv-zu")?.click(); el._oeffne(id); const v = document.querySelector(".artv"); const w = [".artv-text", ".artv-fuss", ".artv-felder", ".artv-infos"].filter(s => { const x = v.querySelector(s); return x && x.scrollWidth > x.clientWidth + 1; }); if (w.length) aus.push(id + " " + w); } return aus; });
    pruefe("Handy: nichts zu breit " + aus.join(", "), !aus.length);
  };
  const nutzen = async () => {
    const p = await seite(true, "wald"); await p.evaluate(() => document.querySelector(".artenbrowser[data-werk*=tpf]")._oeffne("tpf-dachs"));
    await p.click(".artv-seite"); await p.waitForSelector(".pdl-seite canvas", { timeout: 30000 }); pruefe("Seite im Buch geht auf", /S\. 15\d/.test(await p.textContent(".pdl-pop"))); await p.keyboard.press("Escape"); await p.waitForSelector(".pdl-pop", { state: "detached" });
    const l = await p.evaluate(async () => (await Artenbrowser.suchListe()).filter(x => x.a.id.startsWith("tpf-")).map(x => x.thema + ":" + x.a.name)); pruefe("Suche kennt die Arten (" + l.length + ")", l.includes("wald:Dachs") && !l.some(x => x.endsWith(":Amsel")));
    await p.click(".artv .arb-los"); await p.waitForSelector(".artv .arb-oeffnen", { timeout: 60000 }); await p.click(".artv .arb-oeffnen"); await p.waitForSelector("svg image[href*='tpf/dachs']", { timeout: 30000 });
    const s = await p.evaluate(() => [...document.querySelectorAll("svg")].map(x => x.textContent).join(" ")); pruefe("Arbeitsblatt nennt das Buch", s.includes("Tier- und Pflanzenführer"));
    if (process.env.BILDER) await p.screenshot({ path: path.join(process.env.BILDER, "blatt.png") });
  };
  const teile = process.env.NUR ? [] : [ohne, handy, nutzen]; NUR.forEach(t => teile.push(() => thema(t)));
  const sicher = f => f().catch(e => pruefe("Ablauf: " + e.message.split("\n")[0], false)), los = async () => { while (teile.length) await sicher(teile.shift()); };
  await Promise.all([los(), los(), los(), los()]);
  await b.close(); server.close(); server.closeAllConnections?.(); console.log(fehler ? fehler + " Fehler" : "alles in Ordnung"); process.exit(fehler ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
