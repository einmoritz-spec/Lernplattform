/* Backt die Bäume der Landschaft Wald: node backen.js [jahreszeit …]. Der Spechtbaum liegt in eigenen Bildern: node backen.js specht
   Je Jahreszeit entstehen ../../bilder/wald/<jahreszeit>.webp (Computer), <jahreszeit>-k.webp (Handy, halb so groß) und der Eintrag BLATT in ../../js/szene-wald.js:
   { <jahreszeit>: { g: [breite, hoehe], s: Stempel, f: { art: [x, y, breite, hoehe, ankerX, ankerY, Bildpunkte je Meter] } } } */
const { chromium } = require("playwright"), fs = require("fs"), path = require("path"), ZIEL = path.join(__dirname, "../../bilder/wald");
(async () => {
  fs.mkdirSync(ZIEL, { recursive: true }); const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] }), wahl = process.argv.slice(2), JS = path.join(__dirname, "../../js/szene-wald.js"), STELLE = /\/\*BLATT\*\/([^]*?)\/\*\*\//, I = JSON.parse(STELLE.exec(fs.readFileSync(JS, "utf8"))[1]);
  /* Spechtbaum: ../../bilder/wald/specht-<art>.webp und BAUM in ../../js/szene-hoehle.js: { <art>: { g: [Breite, Höhe], a: [ankerX, ankerY], q: Bildpunkte je Meter, u: Umriss je 10 cm [links, rechts], s: Stempel } } */
  if (wahl[0] === "specht") {
    const p = await b.newPage(), O = {}, H = path.join(__dirname, "../../js/szene-hoehle.js"), O2 = /\/\*BAUM\*\/([^]*?)\/\*\*\//; p.on("pageerror", e => console.log("FEHLER", e.message)); await p.goto("file://" + path.join(__dirname, "seite.html"));
    for (const art of ["buche", "fichte"]) { const r = await p.evaluate(art => { const B = SPECHTBAUM[art](), m = new Buehne().male(B.fertig(), 300); return { u: m.c.toDataURL("image/webp", .82), d: { g: [m.w, m.h], a: [+m.ax.toFixed(1), +m.ay.toFixed(1)], q: 300, u: B.umriss } }; }, art), A = Buffer.from(r.u.split(",")[1], "base64"); fs.writeFileSync(`${ZIEL}/specht-${art}.webp`, A); O[art] = { ...r.d, s: require("crypto").createHash("md5").update(A).digest("hex").slice(0, 6) }; console.log(art, r.d.g.join("×"), Math.round(A.length / 1024) + " KB"); }
    fs.writeFileSync(H, fs.readFileSync(H, "utf8").replace(O2, () => "/*BAUM*/" + JSON.stringify(O) + "/**/")); await b.close(); return;
  }
  for (const j of wahl.length ? wahl : ["fruehling", "sommer", "herbst", "winter"]) {
    const p = await b.newPage(); p.on("pageerror", e => console.log("FEHLER", e.message)); await p.goto("file://" + path.join(__dirname, "seite.html"));
    const r = await p.evaluate(j => {
      const S = new Buehne(), L = []; for (const [id, [px, bau]] of Object.entries(ARTEN)) { const B = bau(j); if (!B) continue; const m = S.male(B.fertig(), px); L.push({ id, px, ...m }); }
      const W = 2000; let X = 0, Y = 0, H = 0; for (const m of [...L].sort((a, b) => b.h - a.h)) { if (X + m.w + 4 > W) { X = 0; Y += H; H = 0; } m.X = X + 2; m.Y = Y + 2; X += m.w + 4; H = Math.max(H, m.h + 4); }
      const c = document.createElement("canvas"); c.width = W; c.height = Y + H; const x = c.getContext("2d"); for (const m of L) x.drawImage(m.c, m.X, m.Y); const k = document.createElement("canvas"); k.width = W / 2; k.height = Math.ceil(c.height / 2); const y = k.getContext("2d"); y.imageSmoothingQuality = "high"; y.drawImage(c, 0, 0, W / 2, c.height / 2);
      return { a: c.toDataURL("image/webp", .78), k: k.toDataURL("image/webp", .78), d: { g: [W, c.height], f: Object.fromEntries(L.map(m => [m.id, [m.X, m.Y, m.w, m.h, +m.ax.toFixed(1), +m.ay.toFixed(1), m.px]])) } };
    }, j); const auf = u => Buffer.from(u.split(",")[1], "base64"), A = auf(r.a), K = auf(r.k); fs.writeFileSync(`${ZIEL}/${j}.webp`, A); fs.writeFileSync(`${ZIEL}/${j}-k.webp`, K); r.d.s = require("crypto").createHash("md5").update(A).digest("hex").slice(0, 6); I[j] = r.d; console.log(j, r.d.g.join("×"), Math.round(A.length / 1024) + " KB", Math.round(K.length / 1024) + " KB"); await p.close();
  }
  fs.writeFileSync(JS, fs.readFileSync(JS, "utf8").replace(STELLE, () => "/*BLATT*/" + JSON.stringify(I) + "/**/")); await b.close();
})();
