// Zeigt die Bilder der Kampagne auf einem Blatt: node krimi/tools/nacht_bilder.js bild.png [nur,diese]
const fs = require('fs'), path = require('path'), { chromium } = require('playwright'), [, , ziel, nur] = process.argv, J = path.join(__dirname, '../js');
const js = ['leute', 'zeichnen', ...fs.readdirSync(J).filter((d) => /^vorrat-.*\.js$/.test(d)).map((d) => d.slice(0, -3)), 'nacht-vorrat', 'nacht-bilder'];
(async () => {
  const b = await chromium.launch(), s = await b.newPage({ viewport: { width: nur ? 1220 : 1840, height: 900 } }); s.on('pageerror', (e) => console.log('FEHLER', e.message));
  await s.setContent(`<style>@font-face{font-family:Grandstander;src:url(data:font/woff2;base64,${fs.readFileSync(path.join(J, '../fonts/grandstander-latin-wght-normal.woff2')).toString('base64')});font-weight:100 900}body{margin:8px;background:#333;color:#fff;font:14px Grandstander;display:flex;flex-wrap:wrap;gap:10px}div{width:600px}svg{width:100%;height:auto;display:block}.k div{width:110px}.k{width:100%!important;display:flex;background:#ecdcb6}</style>`);
  for (const d of js) await s.addScriptTag({ path: path.join(J, d + '.js') });
  await s.evaluate((nur) => { document.body.insertAdjacentHTML('beforeend', NachtBilder.namen.filter((n) => !nur || nur.split(',').includes(n)).map((n) => `<div>${NachtBilder.bild(n)}${n}</div>`).join('') + `<div class="k">${['handschuhe', 'goldpuder', 'hammer', 'oelkanne', 'waage', 'loeffel', 'lupe', 'keksdose', 'farbeimer', 'zahnrad'].map((n) => `<div>${NachtBilder.klein(n)}</div>`).join('')}</div>`); return document.fonts.ready.then(() => 0); }, nur);
  await s.screenshot({ path: ziel, fullPage: true }); await b.close();
})();
