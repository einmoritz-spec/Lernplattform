// Misst, wie weit jeder Gegenstand an den Rand seiner Felder reicht, und schreibt js/vorrat-masse.js (schlichte Bilder) und js/neu-masse.js (detailreiche).
// plan() in zeichnen.js rückt damit Dinge an der Wand so zurecht, dass die Wand nichts abschneidet.
// Nach jedem neuen oder geänderten Gegenstand: NODE_PATH=$(npm root -g) node krimi/tools/masse.js
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), K = require('../js/zeichnen.js'), RAND = 40, KAMPAGNE = new Set();
for (const d of ['nacht-vorrat', 'fest-orte']) { global.Krimi = K; const da = Object.keys(K.M); require('../js/' + d + '.js'); for (const n in K.M) if (!da.includes(n)) KAMPAGNE.add(n); }
(async () => {
  const b = await chromium.launch(), p = await b.newPage(), M = K.M;
  for (const [bilderstil, datei, ziel, namen] of [['alt', 'vorrat-masse', 'MASSE', Object.keys(M).filter((n) => !KAMPAGNE.has(n))], ['neu', 'neu-masse', 'MASSE_NEU', Object.keys(M).filter((n) => K.NEU[n])]]) {
  const bilder = namen.map((n) => { const w = (M[n].w || 1) * 100, h = (M[n].h || 1) * 100; return [n, w, h, K.ding(n, { bilder: bilderstil }).replace(/viewBox="[^"]*"/, `viewBox="${-RAND} ${-RAND} ${w + 2 * RAND} ${h + 2 * RAND}" width="${w + 2 * RAND}" height="${h + 2 * RAND}"`)]; });
  const m = await p.evaluate(async ([bilder, RAND]) => { const aus = {}; for (const [n, w, h, svg] of bilder) {
    const i = new Image(); i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); await i.decode(); const W = w + 2 * RAND, H = h + 2 * RAND, c = new OffscreenCanvas(W, H).getContext('2d'); c.drawImage(i, 0, 0, W, H);
    const d = c.getImageData(0, 0, W, H).data; let l = W, o = H, r = 0, u = 0; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (d[(y * W + x) * 4 + 3] > 200) { l = Math.min(l, x); r = Math.max(r, x + 1); o = Math.min(o, y); u = Math.max(u, y + 1); }
    aus[n] = [l - RAND, o - RAND, W - RAND - r, H - RAND - u]; } return aus; }, [bilder, RAND]);   // Abstand zum Feldrand: links, oben, rechts, unten
  fs.writeFileSync(path.join(__dirname, `../js/${datei}.js`), `/* Von krimi/tools/masse.js gemessen, nicht von Hand ändern: Abstand jedes Gegenstands zum Rand seiner Felder (links, oben, rechts, unten) */\n{\n  const Kr = typeof Krimi != 'undefined' ? Krimi : require('./zeichnen.js');\n  Object.assign(Kr.${ziel}, ${JSON.stringify(m).replace(/"([A-Za-z_]\w*)":/g, '$1:').replace(/\],/g, '], ')});\n}\n`);
  const eng = Object.entries(m).filter(([, a]) => Math.min(...a) < 8); console.log(Object.keys(m).length, 'gemessen,', eng.length, 'reichen bis an die Wand', eng.map(([n, a]) => n + ' ' + a).join(' | ')); }
  await b.close();
})();
