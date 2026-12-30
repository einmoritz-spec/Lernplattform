/* Tafel aller Fische: node pruefen.js [ziel.png] [art …]   (NODE_PATH=$(npm root -g), falls „playwright“ fehlt) */
"use strict";
const { chromium } = require("playwright"), path = require("path"), fs = require("fs"), J = path.join(__dirname, "../../js"), [ziel = "/tmp/fische.png", ...wahl] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] }), p = await b.newPage({ viewport: { width: 1500, height: 100 } }); p.on("pageerror", e => console.log("FEHLER", e.message)); p.on("console", m => console.log(m.text()));
  await p.setContent("<body style='margin:0;background:#8a9a86'></body>"); for (const f of ["vogel3d.js", "fisch3d.js"]) await p.addScriptTag({ content: fs.readFileSync(path.join(J, f), "utf8") });
  await p.evaluate(wahl => {
    const { M, v, q } = Vogel3D, alle = wahl.length ? wahl : Object.keys(Fisch3D.ARTEN), S = wahl.length === 1 ? 1 : 2, W = 1500 / S, H = S === 1 ? 800 : 330, c = document.createElement("canvas"); c.width = 1500; c.height = Math.ceil(alle.length / S) * H; c.style.display = "block"; document.body.append(c);
    const g = c.getContext("webgl2", { antialias: true, preserveDrawingBuffer: true }), tS = g.createTexture(); g.bindTexture(g.TEXTURE_2D, tS); g.texImage2D(g.TEXTURE_2D, 0, g.DEPTH_COMPONENT24, 1, 1, 0, g.DEPTH_COMPONENT, g.UNSIGNED_INT, new Uint32Array([0xffffffff])); for (const [k, w] of [[g.TEXTURE_MIN_FILTER, g.NEAREST], [g.TEXTURE_MAG_FILTER, g.NEAREST], [g.TEXTURE_COMPARE_MODE, g.COMPARE_REF_TO_TEXTURE], [g.TEXTURE_COMPARE_FUNC, g.LEQUAL]]) g.texParameteri(g.TEXTURE_2D, k, w);
    const licht = { sonne: v.e([.35, .8, .62]), sf: [1.75, 1.66, 1.52], himmel: [.43, .46, .5], grund: [.15, .14, .11], hell: .77, tS }; g.clearColor(.5, .56, .5, 1); g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT); g.enable(g.SCISSOR_TEST);
    alle.forEach((id, i) => { const F = Fisch3D.neu(g, id); [[0, 6, .5, 0, .68], [-38, 24, .85, 1.6, .32]].forEach(([w, e, z, k, b], j) => { const x = i % S * W + (j ? W * .68 : 0), y = c.height - (Math.floor(i / S) + 1) * H; g.viewport(x, y, W * b, H); g.scissor(x, y, W * b, H); w *= Math.PI / 180; e *= Math.PI / 180; const a = [Math.sin(w) * Math.cos(e) * 40, Math.sin(e) * 40, Math.cos(w) * Math.cos(e) * 40], V = M.mal(M.linse(j ? .30 : .16, W * b / H, 10, 80), M.blick(a, [0, 0, 0])); F.zeichne({ M: M.aus([0, 0, 0, 1], [0, 0, 0]), mass: 10, V, auge: a, uL: M.flach(20, 1, 40), bieg: [k, .02, 1, .5], griff: .45, licht }); }); });
    console.log("Fehler", g.getError());
  }, wahl); await p.setViewportSize({ width: 1500, height: await p.evaluate(() => document.querySelector("canvas").height) }); await p.screenshot({ path: ziel }); await b.close();
})();
