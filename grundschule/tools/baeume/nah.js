/* Backt Baumstumpf und liegenden Stamm groß für das Heranzoomen: node nah.js [sommer|winter]. Ohne Schnee sehen sie das ganze Jahr gleich aus
   Ergebnis: ../../bilder/wald/nah-<art>-<jahreszeit>.webp und der Eintrag NAH in ../../js/szene-wald.js: { <art>-<jahreszeit>: [ankerX, ankerY, Bildpunkte je Meter] } */
const { chromium } = require("playwright"), fs = require("fs"), path = require("path"), ZIEL = path.join(__dirname, "../../bilder/wald"), JS = path.join(__dirname, "../../js/szene-wald.js"), STELLE = /\/\*NAH\*\/([^]*?)\/\*\*\//;
(async () => {
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] }), wahl = process.argv.slice(2), I = JSON.parse(STELLE.exec(fs.readFileSync(JS, "utf8"))[1]);
  for (const j of wahl.length ? wahl : ["sommer", "winter"]) for (const [id, px, o] of [["stubben", 1500, { saat: 4, hoehe: .55, r: .38, nah: true }], ["liegend", 1200, { saat: 8, lang: 5.2, r: .34, nah: true }]]) {
    const p = await b.newPage(); p.on("pageerror", e => console.log("FEHLER", e.message)); await p.goto("file://" + path.join(__dirname, "seite.html"));
    const r = await p.evaluate(([j, id, px, o]) => { const m = new Buehne().male((id === "stubben" ? stubben : liegend)(j, o).fertig(), px); return { u: m.c.toDataURL("image/webp", .8), w: m.w, h: m.h, a: [Math.round(m.ax), Math.round(m.ay), px] }; }, [j, id, px, o]);
    const A = Buffer.from(r.u.split(",")[1], "base64"); fs.writeFileSync(`${ZIEL}/nah-${id}-${j}.webp`, A); I[`${id}-${j}`] = r.a; console.log(id, j, r.w + "×" + r.h, Math.round(A.length / 1024) + " KB"); await p.close();
  }
  fs.writeFileSync(JS, fs.readFileSync(JS, "utf8").replace(STELLE, () => "/*NAH*/" + JSON.stringify(I) + "/**/")); await b.close();
})();
