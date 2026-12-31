/* Wo hört in den Winterbildern des Stils „Buntstift“ der Himmel auf? Schreibt js/szene-horizont.js, gebraucht von js/szene-raketen.js: Die Raketen steigen dahinter auf.
   node horizont.js   (Server im Hauptordner auf 8765, Bilderordner verknüpft). Neu laufen lassen, wenn sich eine Landschaft im Winter ändert oder dazukommt.
   Je Bild 160 Stellen von links nach rechts, je drei Hexzeichen: Höhe des Landes von oben, 0 bis 4095 */
const { chromium } = require("../test/lebendig.js"), fs = require("fs"), path = require("path"), { FORMAT } = require("./zeiten.js"), N = 160;
const ORTE = ["see", "wiese", "kueste", "wald", "fluss", "schilf", "alpen"], AUS = path.join(__dirname, "../../js/szene-horizont.js");
async function eins(b, ort, f) {
  const [w, h] = FORMAT[f], hy = f === "hy", c = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, serviceWorkers: "block", timezoneId: "Europe/Berlin", locale: "de-DE", isMobile: hy, hasTouch: hy }), p = await c.newPage();
  await p.clock.setFixedTime(new Date("2027-01-20T12:20:00+01:00")); await p.addInitScript(o => localStorage.setItem("gsp.szene", JSON.stringify({ ort: o, feste: false, spiel: false, voegel: false, tiere: false })), ort);
  await p.goto("http://localhost:8765/grundschule/index.html#/"); await p.waitForSelector("#szHimmel.da.fertig", { state: "attached", timeout: 120000 });
  await p.addStyleTag({ content: `body>*:not(#szHimmel),body>*:not(#szHimmel) *{visibility:hidden!important}#szHimmel,#szHimmel *{transition:none!important;animation:none!important;opacity:1!important}#szHimmel{background:#f0f!important}#szHimmel>*{display:none!important}#szHimmel>:is(.sz-la,.sz-fu,.sz-me,.sz-ws,.sz-sf,.sz-gr){display:block!important;visibility:visible!important}` });
  const bild = await p.screenshot({ clip: { x: 0, y: 0, width: w, height: await p.evaluate(() => Szene.zustand().hoch) } });
  const z = await p.evaluate(async ([url, N]) => { const i = new Image(); i.src = url; await i.decode(); const c = document.createElement("canvas"); c.width = i.width; c.height = i.height; const x = c.getContext("2d"); x.drawImage(i, 0, 0); const d = x.getImageData(0, 0, c.width, c.height).data;
    const oben = Array.from({ length: c.width }, (_, a) => { let y = 0; while (y < c.height && d[(y * c.width + a) * 4] - d[(y * c.width + a) * 4 + 1] > 110 && d[(y * c.width + a) * 4 + 2] > 200) y++; return y / c.height; });
    return Array.from({ length: N }, (_, k) => { const m = (k + .5) / N * c.width, T = oben.slice(Math.max(0, Math.floor(m - c.width / N / 2)), Math.ceil(m + c.width / N / 2)).sort((a, b) => a - b); return Math.min(4095, Math.round(T[T.length >> 1] * 4095)).toString(16).padStart(3, "0"); }).join(""); }, ["data:image/png;base64," + bild.toString("base64"), N]);
  await c.close(); return z;
}
(async () => {
  const b = await chromium.launch({ args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] }), L = [], E = {}; for (const o of ORTE) for (const f in FORMAT) L.push([o, f]); let fehler = 0;
  await Promise.all(Array.from({ length: 3 }, async () => { while (L.length) { const [o, f] = L.shift(); try { E[`${o}-${f}`] = await eins(b, o, f); console.log(o, f); } catch (e) { fehler++; console.log("FEHLER", o, f, e.message.slice(0, 160)); } } })); await b.close(); if (fehler) process.exit(1);
  fs.writeFileSync(AUS, `/* Horizont der gemalten Winterbilder, erzeugt mit tools/buntstift/horizont.js, nicht von Hand ändern */\nwindow.SZ_HORIZONT = ${JSON.stringify(Object.fromEntries(Object.keys(E).sort().map(k => [k, E[k]])), null, 1)};\n`);
})();
