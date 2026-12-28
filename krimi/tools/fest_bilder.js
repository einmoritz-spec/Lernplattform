// Zeigt die Bilder der Weihnachtskampagne auf einem Blatt: node krimi/tools/fest_bilder.js bild.png [nur,diese]
// Besondere Namen: karte, sachen, um. Ohne Angabe kommt alles.
const fs = require('fs'), path = require('path'), { chromium } = require('playwright'), [, , ziel, nur] = process.argv, J = path.join(__dirname, '../js');
const js = ['leute', 'zeichnen', ...fs.readdirSync(J).filter((d) => /^vorrat-.*\.js$/.test(d)).map((d) => d.slice(0, -3)), 'nacht-vorrat', 'fest-leute', 'fest-orte', 'fest-bilder'];
(async () => {
  const b = await chromium.launch(), s = await b.newPage({ viewport: { width: 1840, height: 900 } }); let fehler = 0; s.on('pageerror', (e) => { fehler = 1; console.log('FEHLER', e.message); });
  await s.setContent(`<style>@font-face{font-family:Grandstander;src:url(data:font/woff2;base64,${fs.readFileSync(path.join(J, '../fonts/grandstander-latin-wght-normal.woff2')).toString('base64')});font-weight:100 900}body{margin:8px;background:#333;color:#fff;font:14px Grandstander;display:flex;flex-wrap:wrap;gap:10px}div{width:600px}svg{width:100%;height:auto;display:block}.k div{width:140px}.k{width:100%!important;display:flex;flex-wrap:wrap;background:#ecdcb6;color:#333}</style>`);
  for (const d of js) await s.addScriptTag({ path: path.join(J, d + '.js') });
  await s.evaluate((nur) => { const will = (n) => !nur || nur.split(',').includes(n), F = FestBilder, zeig = (t, h) => document.body.insertAdjacentHTML('beforeend', `<div>${h}${t}</div>`);
    if (will('karte')) for (const g of [0, 6, 10]) zeig('karte ' + g, F.karte({ gang: g }));
    F.namen.filter(will).forEach((n) => zeig(n, F.bild(n)));
    if (will('um')) for (const f of ['fest4', 'fest9']) zeig(f, Krimi.plan({ name: f, ...FEST_ORTE[f] }, { um: F.um(f), schatten: false }));
    if (will('sachen')) document.body.insertAdjacentHTML('beforeend', `<div class="k">${F.sachen.map((n) => `<div>${F.klein(n)}${n}</div>`).join('')}</div>`);
    return document.fonts.ready.then(() => 0); }, nur);
  await s.screenshot({ path: ziel, fullPage: true }); await b.close(); process.exit(fehler);
})();
