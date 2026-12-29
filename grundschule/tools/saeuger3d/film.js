/* Kurzer Film je Tätigkeit: NODE_PATH=$(npm root -g) node film.js <art> <taetigkeit,…> <ziel.mp4> [sicht] [sekunden]
   Rechnet jede Tätigkeit in einem eigenen Browser, deshalb laufen sie nebeneinander. */
"use strict";
const { chromium } = require("playwright"), http = require("http"), fs = require("fs"), os = require("os"), path = require("path"), { execFileSync } = require("child_process");
const [id, taten, ziel, sicht = "seite", sek = "4"] = process.argv.slice(2), FPS = 25, W = 1280, H = 720, tmp = fs.mkdtempSync(path.join(os.tmpdir(), "film-"));
const S = http.createServer((q, r) => { const u = q.url.split("?")[0].slice(1), f = /^saeuger3d/.test(u) ? path.join(__dirname, "../../js", path.basename(u)) : path.join(__dirname, path.normalize("/" + u)); fs.readFile(f, (e, b) => { r.writeHead(e ? 404 : 200, { "content-type": f.endsWith(".html") ? "text/html" : f.endsWith(".js") ? "text/javascript" : "application/octet-stream" }); r.end(b); }); }).listen(0, async () => {
  const L = taten.split(",");
  await Promise.all(L.map(async (tat, n) => { const b = await chromium.launch(), p = await b.newPage({ viewport: { width: W, height: H } }); p.on("pageerror", e => console.log("Fehler", e.message)); await p.goto(`http://localhost:${S.address().port}/vorschau.html?film#${id}`); await p.waitForFunction("window.Buehne&&Buehne.fertig", null, { timeout: 60000 });
    await p.evaluate(([tat, si]) => { const { K, L } = Buehne; Buehne.sicht(si); K.w = K.zw; K.e = K.ze; K.r = K.zr; for (let i = 0; i < 40; i++) L.weiter(1 / 60); L.tu(tat); for (let i = 0; i < 40; i++) L.weiter(1 / 60); Buehne.zeichne(2); }, [tat, sicht]);
    for (let i = 0; i < sek * FPS; i++) { const d = await p.evaluate(f => { const { K, L } = Buehne; K.zw += .0025; Buehne.zeichne(1 / f); return Buehne.gl.canvas.toDataURL("image/jpeg", .93); }, FPS); fs.writeFileSync(path.join(tmp, `${n}-${String(i).padStart(4, "0")}.jpg`), Buffer.from(d.slice(23), "base64")); } await b.close(); }));
  let i = 0; for (const f of fs.readdirSync(tmp).sort()) fs.renameSync(path.join(tmp, f), path.join(tmp, `b${String(i++).padStart(5, "0")}.jpg`));
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-framerate", FPS, "-i", path.join(tmp, "b%05d.jpg"), "-c:v", "libx264", "-crf", "20", "-pix_fmt", "yuv420p", "-movflags", "+faststart", ziel]); fs.rmSync(tmp, { recursive: true }); S.close(); console.log(ziel, i, "Bilder");
});
