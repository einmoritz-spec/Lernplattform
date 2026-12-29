/* Backt die Bäume der Landschaft Wald: node backen.js [jahreszeit …]. Der Spechtbaum liegt in eigenen Bildern: node backen.js specht
   Je Jahreszeit entstehen ../../bilder/wald/<jahreszeit>.webp (Computer), <jahreszeit>-k.webp (Handy, halb so groß) und der Eintrag BLATT in ../../js/szene-wald.js:
   { <jahreszeit>: { g: [breite, hoehe], s: Stempel, f: { art: [x, y, breite, hoehe, ankerX, ankerY, Bildpunkte je Meter] } } } */
const { chromium } = require("playwright"), fs = require("fs"), path = require("path"), ZIEL = path.join(__dirname, "../../bilder/wald");
(async () => {
  fs.mkdirSync(ZIEL, { recursive: true }); const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] }), wahl = process.argv.slice(2), JS = path.join(__dirname, "../../js/szene-wald.js"), STELLE = /\/\*BLATT\*\/([^]*?)\/\*\*\//, I = JSON.parse(STELLE.exec(fs.readFileSync(JS, "utf8"))[1]);
  /* Spechtbaum (spechtbaum.js): specht-<art>-<jahreszeit>.webp der ganze Baum, für das Heranzoomen specht-<art>-nah.webp der Stamm um die Höhlen (-nah-winter mit Schnee) und -ast-<jahreszeit> der Ast der Jungen.
     BAUM in ../../js/szene-hoehle.js: { <art>: { u: Umriss je 10 cm [links, rechts], sitz: Oberkante des Asts für die Jungen [[x, y] …], b: { <jahreszeit>: [Breite, Höhe, ankerX, ankerY, Bildpunkte je Meter, Stempel] } } }
     node backen.js specht [art] [jahreszeit | nah …] */
  if (wahl[0] === "specht") {
    const H = path.join(__dirname, "../../js/szene-hoehle.js"), O2 = /\/\*BAUM\*\/([^]*?)\/\*\*\//, lies = () => JSON.parse(O2.exec(fs.readFileSync(H, "utf8"))[1]), nur = wahl.slice(1), ist = v => !nur.length || nur.includes(v), AR = ["buche", "fichte"].filter(a => ist(a) || !nur.some(n => /buche|fichte/.test(n))), JA = ["fruehling", "sommer", "herbst", "winter", "nah", "nah-winter", "ast-fruehling", "ast-sommer"].filter(j => ist(j) || nur.every(n => /buche|fichte/.test(n)));
    await Promise.all(AR.flatMap(art => JA.map(j => [art, j])).map(async ([art, j]) => {
      const p = await b.newPage(); p.setDefaultTimeout(0); p.on("pageerror", e => console.log("FEHLER", e.message)); await p.goto("file://" + path.join(__dirname, "seite.html"));
      const r = await p.evaluate(([art, j]) => { const nah = j.startsWith("nah"), ast = j.startsWith("ast"), px = nah || ast ? 1000 : 270, B = SPECHTBAUM[art](nah ? j === "nah" ? "sommer" : "winter" : j.replace("ast-", ""), { laub: !nah }), m = new Buehne().male(B.fertig(), px, nah ? [-.46, 1.3, .46, 2.86] : ast ? [-1.2, 2.5, -.16, 3.4] : undefined); return { u: m.c.toDataURL("image/webp", nah || ast ? .72 : .78), g: [m.w, m.h], a: [+m.ax.toFixed(1), +m.ay.toFixed(1), px], um: B.umriss, sitz: B.sitz }; }, [art, j]), A = Buffer.from(r.u.split(",")[1], "base64"); fs.writeFileSync(`${ZIEL}/specht-${art}-${j}.webp`, A); await p.close();
      const O = lies(), e = O[art] = O[art]?.b ? O[art] : { b: {} }, s = require("crypto").createHash("md5").update(A).digest("hex").slice(0, 6); e.u = r.um; e.sitz = r.sitz; e.b[j] = [...r.g, ...r.a, s]; fs.writeFileSync(H, fs.readFileSync(H, "utf8").replace(O2, () => "/*BAUM*/" + JSON.stringify(O) + "/**/")); console.log(art, j, r.g.join("×"), Math.round(A.length / 1024) + " KB");
    })); await b.close(); return;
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
