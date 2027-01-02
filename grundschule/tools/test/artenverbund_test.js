/* Eine Ansicht je Tier und Pflanze (js/artenverbund.js, js/steckbriefschau.js): mit Code stehen Bücher, Fotos, Spuren, Stimmen, Klexikon und Unterricht zusammen.
   Vorher im Repo-Ordner: python3 -m http.server 8765 – dann: HEFTE=…/Lernplattform-Privat/dateien node grundschule/tools/test/artenverbund_test.js (spielt den Speicher auf 8766 selbst) */
const { chromium } = require("playwright"), http = require("http"), fs = require("fs"), path = require("path");
const H = process.env.HEFTE, BASIS = process.env.BASIS || "http://localhost:8765/grundschule/"; if (!H) { console.error("HEFTE fehlt"); process.exit(1); }
let fehler = 0; const pruefe = (was, ok) => { console.log((ok ? "ok    " : "FEHLER") + " " + was); if (!ok) fehler++; };
const BILD = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==", "base64"), TYP = { json: "application/json", js: "text/javascript", webp: "image/webp" };
const speicher = http.createServer((q, r) => {
  const k = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "Authorization, X-Verbindung" };
  if (q.method !== "GET") { q.resume(); r.writeHead(200, k); return r.end(JSON.stringify({ schluessel: "s" })); }
  const u = new URL(q.url, "http://x").pathname;   // die eigene Foto-Website, nachgestellt
  if (u === "/grundschule/meinefotos") { r.writeHead(200, { ...k, "Content-Type": "application/json" }); return r.end(JSON.stringify({ kat: [], fotos: [eigen("p1", "Eichhörnchen", "Sciurus vulgaris"), eigen("p2", "Amsel", "Turdus merula"), eigen("p3", "Grauhörnchen", "Sciurus carolinensis")] })); }
  if (u.startsWith("/grundschule/meinefotos/bild/")) { r.writeHead(200, { ...k, "Content-Type": "image/png" }); return r.end(BILD); }
  const f = path.join(H, decodeURIComponent(new URL(q.url, "http://x").pathname)); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404, k); return r.end(); }
  r.writeHead(200, { ...k, "Content-Type": TYP[f.split(".").pop()] || "application/octet-stream" }); fs.createReadStream(f).pipe(r);
}).listen(8766);
const eigen = (id, name, lat) => ({ id, name, lat, auch: "", bereich: "Säugetiere", gruppe: "Nagetiere", ort: "Erfurt", zeit: "2025-05-03", kat: [], klein: "k.jpg", gross: "m.jpg" });
(async () => {
  const b = await chromium.launch(), c = await b.newContext({ viewport: { width: 1280, height: 800 } }), p = await c.newPage(); p.on("pageerror", e => pruefe("kein Skriptfehler: " + e.message, false));
  await c.route(u => u.protocol === "https:", r => { const u = new URL(r.request().url()), k = { "Access-Control-Allow-Origin": "*" };
    if (/klexikon/.test(u.host) && u.searchParams.get("action") === "parse") return r.fulfill({ headers: k, json: { parse: { title: u.searchParams.get("page"), text: "<div class='mw-parser-output'><p>Ein Artikel.</p></div>" } } });
    return /inaturalist|wikimedia/.test(u.host) ? r.fulfill({ contentType: "image/png", headers: k, body: BILD }) : r.abort(); });
  await p.goto(BASIS + "#/thema/sachunterricht/tierspuren"); await p.evaluate(() => localStorage.setItem("lernplattform:hefte-server", "http://localhost:8766"));
  await p.waitForFunction(() => window.Hefte && navigator.serviceWorker.controller); await p.evaluate(() => Hefte.oeffnen("x")); await p.reload(); await p.waitForSelector(".arb-k", { state: "attached" });
  const zu = async () => { await p.keyboard.press("Escape"); await p.waitForSelector(".artv", { state: "detached" }); };
  const auf = async (l, i, o) => { await p.evaluate(([l, i, o]) => Artenverbund.auf(l, i, o), [l, i || 0, o || {}]); await p.waitForSelector(".artv h2"); await p.waitForTimeout(900); };
  const stand = () => p.evaluate(() => ({ name: document.querySelector(".artv h2").textContent.trim(), bilder: [...document.querySelectorAll(".artv-saetze button")].map(x => x.dataset.satz), reiter: [...document.querySelectorAll(".artv-reiter button")].map(x => x.dataset.reiter), rufe: document.querySelectorAll(".artv-ruf").length, text: document.querySelector(".artv-text").textContent }));

  await p.locator(".arb-k", { hasText: "Eichhörnchen" }).first().click(); await p.waitForSelector('.artv [data-satz="spuren"]'); let s = await stand();
  pruefe("Spurenbuch, Eichhörnchen: Buch, Fotos, Spuren links; alle Seiten rechts; Ruf beim Namen", s.bilder.join() === "buch,fotos,spuren" && ["steckbrief", "stimmen", "klexikon", "wo"].every(x => s.reiter.includes(x)) && s.rufe > 0);
  pruefe("auch die Angaben aus dem Tierführer stehen da", /Tier- und Pflanzenführer/.test(s.text));
  await p.click('.artv [data-reiter="wo"]'); pruefe("Unterricht: Thema Wald und die Stunde zum Eichhörnchen", await p.locator('.artv-wo a[href="#/thema/sachunterricht/wald"]').count() === 1 && /Vorräte/.test(await p.textContent(".artv-seiteninhalt")));
  await p.click(".artv-nach"); await p.waitForTimeout(700); pruefe("Blättern behält die gewählte Seite", (await p.locator(".artv-reiter .an").getAttribute("data-reiter")) === "wo" && (await stand()).name !== s.name); await zu();

  const wer = { name: "Eichhörnchen", latein: "Sciurus vulgaris" }; await auf([wer], 0, { reiter: "klexikon" }); s = await stand();
  pruefe("aus der Mediathek dieselbe Ansicht, Klexikon ohne zweites Fenster", s.bilder.join() === "buch,fotos,spuren" && await p.isVisible(".artv .kx-text") && await p.locator(".overlay:not([hidden])").count() === 0); await zu();
  await auf([{ name: "Schwan", latein: "Cygnus olor" }]); pruefe("Schwan ist der Vogel, kein Falter und kein Sternbild", !/Falter|Sternbild/.test((await stand()).text)); await zu();
  await auf([{ name: "Fliegenpilz", latein: "Amanita muscaria" }], 0, { reiter: "klexikon" }); pruefe("Pilz: giftig und der Hinweis stehen auf jeder Seite", await p.isVisible(".artv-marken .giftig") && /Nicht zum Bestimmen von Speisepilzen/.test((await stand()).text)); await zu();
  await auf([{ name: "Gibtsnicht", latein: "Nix nix" }]); pruefe("unbekannte Art: ruhige Meldung statt leerer Fläche", /noch nicht/.test((await stand()).text) && await p.isVisible(".artv-leer")); await zu();
  /* Bilder aus den Themen stehen bei den Fotos, eigene Fotos als eigener Satz */
  await auf([wer], 0, { satz: "fotos" }); const titel = () => p.locator(".artv-daumen button").evaluateAll(l => l.map(x => x.getAttribute("aria-label")));
  const quellen = []; for (let i = 0, n = (await titel()).length; i < n; i++) { await p.click(`.artv-daumen [data-bild="${i}"]`); quellen.push(await p.textContent(".artv-unter")); }
  pruefe("Themenbilder bei den Fotos, mit Quelle", quellen.filter(q => /Waldfibel|Gartenfibel/.test(q)).length >= 1 && (await stand()).bilder.join() === "buch,fotos,spuren");
  await p.click('.artv [data-nimm]'); await p.waitForFunction(() => window.ABSpeicher?.aktuell()?.bs.some(b => b.typ === "bild"));
  pruefe("Themenbild liegt mit seinem Pfad auf dem Blatt", await p.evaluate(() => ABSpeicher.aktuell().bs.find(b => b.typ === "bild").src.startsWith("bilder/"))); await zu();
  await auf([{ name: "Biber", latein: "Castor fiber" }], 0, { satz: "spuren" }); pruefe("Bild, das schon im Buch steht, kommt nicht doppelt", await p.evaluate(async () => { const d = await Artenbrowser.alle(), a = Artenbrowser.finde(d, { name: "Biber", latein: "Castor fiber" }); await Artenbrowser.vervollstaendige(a); const x = await Artenverbund.sammle(a), l = [...a.bilder, ...x.fotos, ...x.spuren].map(b => b.src); return new Set(l).size === l.length; })); await zu();
  await auf([{ name: "Wilde Möhre", latein: "Daucus carota" }], 0, { satz: "fotos" }); pruefe("Wilde Möhre bekommt keine Bilder der Gemüse-Möhre", !(await titel()).some(t => /: Möhre$|Möhren/.test(t))); await zu();
  await p.evaluate(() => localStorage.setItem("lernplattform:meinefotos", JSON.stringify({ v: "a".repeat(64), b: "b".repeat(64) })));
  await auf([wer], 0, { satz: "meine" }); s = await stand();
  pruefe("verbunden: eigene Fotos der Art als „Meine“, fremde Art nicht", s.bilder.join() === "buch,fotos,spuren,meine" && (await p.textContent('.artv [data-satz="meine"] small')) === "1" && /Eigenes Foto/.test(await p.textContent(".artv-unter")));
  await p.click('.artv [data-nimm]'); await p.waitForFunction(() => ABSpeicher.aktuell().bs.some(b => b.typ === "bild" && b.src.startsWith("data:image/")));
  pruefe("eigenes Foto eingebettet auf dem Blatt, ohne Zugang darin", await p.evaluate(() => !JSON.stringify(ABSpeicher.aktuell()).includes("b".repeat(64)))); await zu();
  await b.close(); speicher.close(); console.log(fehler ? fehler + " Fehler" : "alles in Ordnung"); process.exit(fehler ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
