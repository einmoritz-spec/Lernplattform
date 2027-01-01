/* Große Steckbrief-Ansicht für „Welcher Pilz ist das?“ (Thema Wald) und „Welcher Stein ist das?“ (Thema Steine und Fossilien), mit und ohne Code.
   Vorher im Repo-Ordner: python3 -m http.server 8765
   Dann: HEFTE=/pfad/zu/Lernplattform-Privat/dateien node grundschule/tools/test/steckbriefschau_pilze_steine_test.js  (spielt den geschützten Speicher auf Port 8766 nach)
   BILDER=ordner legt Ansichten zum Durchsehen ab. */
const { chromium } = require("playwright"), http = require("http"), fs = require("fs"), path = require("path");
const BASIS = process.env.BASIS || "http://localhost:8765/grundschule/", HEFTE = process.env.HEFTE, CODE = "testcode123", ABLAGE = process.env.BILDER;
if (!HEFTE) { console.log("HEFTE fehlt"); process.exit(1); }
const BUECHER = [
  { werk: "wpi", thema: "wald", zahl: 82, art: "wpi-fliegenpilz", seite: "S. 36", buch: "oftring-2022-welcher-pilz-ist-das.pdf", bild: "fliegenpilz", nennt: "Welcher Pilz ist das?, Kosmos 2022", geheim: "Hexenring", suche: "Hexenring" },
  { werk: "wst", thema: "steine", zahl: 78, art: "wst-gold", seite: "S. ", buch: "hochleitner-2023-welcher-stein-ist-das.pdf", bild: "gold", nennt: "Welcher Stein ist das?, Kosmos 2023", geheim: "Klopfplätze", suche: "Ammonit" },
];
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
let fehler = 0; const pruefe = (was, ok) => { console.log((ok ? "ok    " : "FEHLER") + " " + was); if (!ok) fehler++; };
(async () => {
  const b = await chromium.launch();
  const seite = async (B, frei, opt = {}) => {
    const p = await (await b.newContext({ viewport: { width: 1280, height: 800 }, ...opt })).newPage(); p.on("pageerror", e => pruefe(B.werk + ": kein Skriptfehler: " + e.message, false));
    await p.goto(BASIS + "index.html#/thema/sachunterricht/" + B.thema); await p.evaluate(() => localStorage.setItem("lernplattform:hefte-server", "http://localhost:8766"));
    await p.waitForFunction(() => window.Hefte && navigator.serviceWorker.controller, null, { timeout: 30000 });
    if (frei) await p.evaluate(c => Hefte.oeffnen(c), CODE);
    await p.reload(); await p.waitForSelector(frei ? `.artenbrowser[data-werk*=${B.werk}] .arb-k` : ".sub, article, main", { state: "attached", timeout: 30000 }); return p;
  };
  const bild = (p, n) => ABLAGE ? p.screenshot({ path: path.join(ABLAGE, n + ".png") }) : null;
  const ohne = async B => {
    const p = await seite(B, false); await p.waitForFunction(() => document.body.textContent.includes("Typische Fehler"), null, { timeout: 30000 });
    const r = await p.evaluate(async B => ({ werke: [...document.querySelectorAll(".artenbrowser")].map(x => x.dataset.werk).filter(w => w.includes(B.werk)).length, arten: (await (await fetch(`daten/arten/${B.werk}.json`)).json()).arten.length,
      buch: (await fetch("buecher/" + B.buch)).status, bild: (await fetch(`bilder/sachunterricht/${B.werk}/${B.bild}.webp`)).status, text: document.body.textContent.includes(B.geheim) }), B);
    pruefe(B.werk + " ohne Code: nichts aus dem Buch " + JSON.stringify(r), !r.werke && !r.arten && r.buch === 404 && r.bild === 404 && !r.text); await bild(p, B.werk + "-ohne");
  };
  const mit = async B => {
    const p = await seite(B, true), sel = `.artenbrowser[data-werk*=${B.werk}]`;
    const aus = await p.evaluate(async ({ B, sel }) => { const aus = [], el = document.querySelector(sel), d = await Artenbrowser.laden(B.werk);
      for (const a of d.arten) { document.querySelector(".artv-zu")?.click(); el._oeffne(a.id); const v = document.querySelector(".artv"), i = v.querySelector("figure img"), f = v.querySelector("figure"), t = v.querySelector(".artv-text");
        if (i) { await i.decode().catch(() => aus.push("Bild " + a.name)); if (i.offsetHeight > f.offsetHeight + 1 || i.offsetWidth > f.offsetWidth + 1) aus.push("ragt heraus " + a.name); } else aus.push("ohne Bild " + a.name);
        if (t.scrollWidth > t.clientWidth + 1) aus.push("zu breit " + a.name); }
      return d.arten.length === B.zahl ? aus : ["Zahl der Arten: " + d.arten.length]; }, { B, sel });
    pruefe(B.werk + ": alle Arten in der großen Ansicht " + aus.join(", "), !aus.length);
    await p.evaluate(({ B, sel }) => { document.querySelector(".artv-zu")?.click(); document.querySelector(sel)._oeffne(B.art); }, { B, sel }); const name = () => p.textContent(".artv h2");
    const n = await name(); await p.keyboard.press("ArrowRight"); pruefe(B.werk + ": Pfeiltaste blättert", await name() !== n); await p.keyboard.press("ArrowLeft"); await bild(p, B.werk + "-schau");
    await p.click(".artv-seite"); await p.waitForSelector(".pdl-seite canvas", { timeout: 30000 }); pruefe(B.werk + ": Seite im Buch geht auf", (await p.textContent(".pdl-pop")).includes(B.seite)); await bild(p, B.werk + "-buch");
    await p.keyboard.press("Escape"); await p.waitForSelector(".pdl-pop", { state: "detached" });
    await p.click(".artv .arb-los"); await p.waitForSelector(".artv .arb-oeffnen", { timeout: 60000 }); await p.click(".artv .arb-oeffnen"); await p.waitForSelector(`svg image[href*='${B.werk}/${B.bild}']`, { timeout: 30000 }); await bild(p, B.werk + "-blatt");
    const s = await p.evaluate(() => [...document.querySelectorAll("svg")].map(x => x.textContent).join(" ")); pruefe(B.werk + ": Arbeitsblatt nennt das Buch", s.includes(B.nennt));
  };
  const handy = async B => {
    const p = await seite(B, true, { viewport: { width: 390, height: 800 } }); await p.evaluate(() => localStorage.setItem("gsp.dunkel", "1")); await p.reload(); await p.waitForSelector(`.artenbrowser[data-werk*=${B.werk}] .arb-k`, { timeout: 30000 });
    await p.evaluate(({ B, sel }) => document.querySelector(sel)._oeffne(B.art), { B, sel: `.artenbrowser[data-werk*=${B.werk}]` }); await p.waitForTimeout(500);
    pruefe(B.werk + " am Handy: nichts ragt über den Rand", await p.evaluate(() => { const v = document.querySelector(".artv-blatt"); return v.scrollWidth <= innerWidth + 1 && document.documentElement.scrollWidth <= innerWidth + 1; })); await bild(p, B.werk + "-handy");
  };
  for (const B of BUECHER) await Promise.all([ohne(B), mit(B), handy(B)]);
  await b.close(); server.close(); server.closeAllConnections?.(); console.log(fehler ? fehler + " Fehler" : "alles in Ordnung"); process.exit(fehler ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
