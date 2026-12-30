/* Sitzt der angelegte Flügel in jeder Bewegung im Gefieder? node fluegel-pruefen.js bild.png <id> [id ...]
   Je Art eine Zeile: Ruhe, aufgeplustert, Putzen an der Brust und unter dem Flügel, Ruhen, Singen, Picken. Nimmt die fertigen Modelle aus bilder/voegel/3d.
   Server im Ordner des Repos: python3 -m http.server 8765 */
"use strict";
const { chromium } = require("playwright"), [ziel, ...ids] = process.argv.slice(2), O = `http://localhost:${process.env.PORT || 8765}/grundschule/`;
(async () => {
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] }), N = +(process.env.GR || 280), p = await b.newPage({ viewport: { width: N * 7, height: N * ids.length } }); p.on("pageerror", e => console.log("FEHLER", e.message));
  await p.goto(O + "impressum.html").catch(() => { }); await p.setContent("<base href='/grundschule/'><body style='margin:0;background:#8c99a3'></body>"); await p.addScriptTag({ url: O + "js/nah-vogel3d.js" });
  await p.evaluate(async ([ids, N]) => {
    const z = document.createElement("canvas"); z.width = N * 7; z.height = N * ids.length; z.style.display = "block"; document.body.append(z); const x = z.getContext("2d"), c = document.createElement("canvas"); c.width = c.height = N * 1.4; const g = c.getContext("webgl2", { antialias: true, preserveDrawingBuffer: true });
    const S = [["schauen", .6, -12], ["schuetteln", .42, -12], ["putzen", 1, -25], ["putzen", 3, -25], ["ruhen", 3, 20], ["singen", 1.2, -50], ["picken", 1, 0]];
    for (const [r, id] of ids.entries()) { const M = (await NahVogel3d.hole({ m: { b: { n: id, L: 16 } }, z: {} })).bauen(g, false); let T = 0; for (const [i, [tat, t, gier]] of S.entries()) { M.leben.tu(tat, 1); const dE = g.drawElements; g.drawElements = g.drawElementsInstanced = () => { }; const m = Math.round(t * 20); for (let k = 0; k < m; k++) M.malen({ gier, neig: 6, T: T += .05 }, null, 64); delete g.drawElements; delete g.drawElementsInstanced; M.malen({ gier, neig: 6, T: T += .001 }, null, N * 1.4); x.drawImage(c, N * .15, N * .15, N * 1.1, N * 1.1, i * N, r * N, N, N); if (!r) x.fillText(tat + " " + t, i * N + 6, 12); } M.weg(); }
  }, [ids, N]); await p.screenshot({ path: ziel }); await b.close();
})();
