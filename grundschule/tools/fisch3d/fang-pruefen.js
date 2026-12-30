/* Bildfolge eines Vogels mit Fisch, so wie nah-vogel3d.js ihn malt: node fang-pruefen.js <id> <fr oder "-"> <nass|wat|luft|land> <ziel.png> [von] [Abstand] [gier] [ausschnitt]
   fr: Bild auf der Startseite beim Antippen (y0, y3 ...). Server im Ordner des Repos: python3 -m http.server 8765 */
"use strict";
const { chromium } = require("playwright"), [id, fr, wo, ziel, von = "0", ab = ".6", gier = "0", aus = "1"] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] }), p = await b.newPage({ viewport: { width: 1600, height: 1200 } }); p.on("pageerror", e => console.log("FEHLER", e.message)); p.on("console", m => /Driver|404/.test(m.text()) || console.log(m.text()));
  await p.goto(`http://localhost:${process.env.PORT || 8765}/grundschule/impressum.html`).catch(() => { }); await p.setContent("<base href='/grundschule/'><body style='margin:0;background:#7f9aa6'></body>"); await p.addScriptTag({ url: `http://localhost:${process.env.PORT || 8765}/grundschule/js/nah-vogel3d.js` });
  console.log(await p.evaluate(async ([id, fr, wo, von, ab, gier, aus]) => {
    if (fr === "-") Math.random = (r => () => r() * .7)(Math.random); const N = aus < 1 ? 1000 : 400, c = document.createElement("canvas"); c.width = c.height = N; const g = c.getContext("webgl2", { antialias: true, preserveDrawingBuffer: true }), z = document.createElement("canvas"); z.width = 1600; z.height = 1200; document.body.append(z); const x = z.getContext("2d"); let satt = 0;
    const m = { b: { n: id, L: 80 }, get satt() { return satt; }, set satt(v) { satt = 1; } }, M = (await NahVogel3d.hole({ m, z: { fr, nass: wo === "nass", wat: wo === "wat", luft: wo === "luft" } })).bauen(g, false), o = { gier, neig: 6, T: 0, linie: 4 }, L = []; let t = 0, seit = 0, s0 = "";
    /* Zwischenschritte rechnen, ohne zu zeichnen */ const weiter = (n, e = 1 / 60) => { g.drawElementsInstanced = g.drawElements = () => { }; while (n-- > 0) M.malen({ ...o, T: t += e }, null, N); delete g.drawElementsInstanced; delete g.drawElements; };
    if (fr === "-") while (!M.fang?.fisch && t < 90) weiter(1, .05);
    for (let i = 0; i < 12; i++) { const bis = von + i * ab; weiter(Math.round((bis - seit) * 60)); seit = bis; M.malen({ ...o, T: t }, null, N); const w = N * aus; x.drawImage(c, (N - w) * (aus < 1 ? .85 : 0), aus < 1 ? N * .06 : 0, w, w, i % 4 * 400, Math.floor(i / 4) * 400, 400, 400); x.fillText(`${bis.toFixed(1)} s ${M.fang?.stand} ${M.fisch} ${M.leben.tat}`, i % 4 * 400 + 8, Math.floor(i / 4) * 400 + 16); L.push(M.fang?.stand + ":" + M.fisch); }
    return L.join(" ") + " satt " + satt + " Fehler " + g.getError();
  }, [id, fr, wo, +von, +ab, +gier, +aus])); await p.screenshot({ path: ziel }); await b.close();
})();
