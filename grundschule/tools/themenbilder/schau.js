/* Zeigt Themenbilder in der echten App und groß.  node tools/themenbilder/schau.js <fach> [id …] [--aus=/tmp/schau]
   gross.png        gewählte Bilder groß (960 breit, je zwei nebeneinander, höchstens 8 je Datei: gross-2.png …), Fehler im Detail finden
   hoch.png         dieselben als Handy-Ausschnitt
   karten.png       ganze Fachseite am Computer, dunkel.png im dunklen Design, handy.png am Handy (nur fertige Themen)
   kopf.png         Themenseite des ersten gewählten Bildes
   --nur-tafel      nur gross und hoch, ohne App
   Meldet Bilder, die nicht laden. Eigener kleiner Server, läuft unter einer Minute. */
const { chromium } = require("playwright"), http = require("http"), fs = require("fs"), path = require("path");
const args = process.argv.slice(2), aus = (args.find(a => a.startsWith("--aus=")) || "--aus=/tmp/schau").slice(6), [fach, ...ids] = args.filter(a => !a.startsWith("--"));
const L = path.resolve(__dirname, "../../.."), T = { html: "text/html", js: "text/javascript", css: "text/css", json: "application/json", svg: "image/svg+xml", webp: "image/webp", png: "image/png", woff2: "font/woff2" };
const server = http.createServer((q, r) => { let u = decodeURIComponent(q.url.split("?")[0]); if (u.endsWith("/")) u += "index.html"; const f = path.join(L, u);
  if (u === "/sw.js" || !f.startsWith(L) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.statusCode = 404; return r.end(); }
  r.setHeader("content-type", T[f.split(".").pop()] || "application/octet-stream"); r.setHeader("cache-control", "no-store"); r.end(fs.readFileSync(f)); });
server.listen(0, async () => {
  const w = `http://localhost:${server.address().port}/grundschule/`, b = await chromium.launch(); fs.mkdirSync(aus, { recursive: true });
  const ordner = path.join(L, "grundschule/bilder/themen", fach), da = ids.length ? ids : fs.readdirSync(ordner).filter(f => !f.endsWith("-q.svg")).map(f => f.slice(0, -4)), jobs = [];
  const fertig = p => p.evaluate(async () => { const l = [...document.querySelectorAll(".il img, .g img")]; l.forEach(i => i.loading = "eager"); await Promise.all(l.map(i => i.decode().catch(() => 0))); await new Promise(r => setTimeout(r, 400)); return l.filter(i => !i.naturalWidth).map(i => i.src); });
  const tafel = async (n, liste, q, spalten, br, ho) => { const p = await b.newPage({ viewport: { width: spalten * (br + 10) + 10, height: 600 } }); await p.goto(w + "bilder/logo.svg"); await p.goto(w + "index.html"); 
    await p.setContent(`<base href="${w}"><body style="margin:10px;display:grid;grid-template-columns:repeat(${spalten},${br}px);gap:10px;font:14px sans-serif">` + liste.map(i => `<div class="g"><img src="bilder/themen/${fach}/${i}${q}.svg" style="width:${br}px;height:${ho}px;object-fit:cover;display:block">${i}</div>`).join("")); const k = await fertig(p); if (k.length) console.log("lädt nicht:", k); await p.screenshot({ path: `${aus}/${n}.png`, fullPage: true }); await p.close(); };
  for (let i = 0; i < da.length; i += 8) jobs.push(() => tafel(i ? `gross-${i / 8 + 1}` : "gross", da.slice(i, i + 8), "", 2, 960, 540));
  jobs.push(() => tafel("hoch", da, "-q", 6, 300, 320));
  const seite = async (n, breite, dunkel, hash) => { const c = await b.newContext({ viewport: { width: breite, height: 900 }, deviceScaleFactor: breite < 700 ? 2 : 1 }), p = await c.newPage(); p.on("pageerror", e => console.log(n, "Fehler:", e.message));
    await p.addInitScript(d => { if (d) localStorage.setItem("gsp.dunkel", "1"); }, dunkel); await p.goto(w + "index.html" + hash); await p.waitForSelector(".il img", { timeout: 15000 });
    if (n !== "kopf") await p.evaluate(() => { document.querySelectorAll(".karte").forEach(k => { if (!k.querySelector(".il")) k.remove(); }); document.querySelectorAll(".raster").forEach(r => { if (!r.children.length) { r.previousElementSibling?.remove(); r.remove(); } }); });
    const k = await fertig(p); if (k.length) console.log("lädt nicht:", k); await p.screenshot({ path: `${aus}/${n}.png`, fullPage: n !== "kopf" }); await c.close(); };
  if (!args.includes("--nur-tafel")) jobs.push(() => seite("karten", 1440, 0, `#/${fach}`), () => seite("dunkel", 1440, 1, `#/${fach}`), () => seite("handy", 390, 0, `#/${fach}`), () => seite("kopf", 1440, 0, fach === "gestalten" ? `#/gestalten/klassenleben/${da[0]}` : `#/thema/${fach}/${da[0]}`));
  const l = jobs.slice(); await Promise.all([1, 2, 3].map(async () => { while (l.length) await l.shift()().catch(e => console.log("Fehler:", e.message.split("\n")[0])); }));
  await b.close(); server.close(); console.log("Bilder in " + aus);
});
