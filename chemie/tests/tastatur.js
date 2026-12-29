// Tippt mit simulierten Berührungen auf der Chemie-Tastatur. Aufruf im Repo: node chemie/tests/tastatur.js [Bilderordner]
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const WURZEL = path.join(__dirname, '../..'), BILDER = process.argv[2];
const TYP = { js: 'text/javascript', css: 'text/css', html: 'text/html', svg: 'image/svg+xml', json: 'application/json', woff2: 'font/woff2', webp: 'image/webp' };
const server = http.createServer((q, a) => { let p = path.join(WURZEL, decodeURIComponent(q.url.split('?')[0])); if (p.endsWith('/')) p += 'index.html'; fs.readFile(p, (f, d) => { a.writeHead(f ? 404 : 200, { 'content-type': TYP[p.split('.').pop()] || 'application/octet-stream' }); a.end(d); }); });
const GERAETE = { handy: [390, 844], klein: [360, 640], tablet: [800, 1280], tabletquer: [1280, 800], handyquer: [844, 390] };
let fehler = 0;
const pruefe = (n, ist, soll) => { const ok = ist === soll; if (!ok) fehler++; console.log(`${ok ? '✓' : '✗'} ${n}${ok ? '' : `: ${JSON.stringify(ist)} statt ${JSON.stringify(soll)}`}`); };
(async () => {
  await new Promise((r) => server.listen(0, r));
  const url = `http://localhost:${server.address().port}/chemie/`, b = await chromium.launch();
  await Promise.all(Object.entries(GERAETE).flatMap(([g, m]) => [[g, m, false], [g, m, true]]).map(async ([g, [width, height], dunkel]) => {
    {
      const c = await b.newContext({ viewport: { width, height }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 });
      if (dunkel) await c.addInitScript(() => localStorage.setItem('gsp.dunkel', '1'));
      const s = await c.newPage(), meldungen = [];
      s.on('pageerror', (e) => meldungen.push(e.message));
      s.setDefaultTimeout(6000); await s.goto(`${url}#/k/9`); await s.waitForSelector('#ansicht > *');
      const n = `${g}${dunkel ? ' dunkel' : ''}`;
      const aufgabe = async (a) => {
        await s.evaluate(async (a) => {
          const { aufgabeZeigen } = await import('../gemeinsam/nawi/js/uebung.js'), { ARTEN } = await import('../gemeinsam/nawi/js/arten.js'), { arten } = await import('./js/arten.js');
          document.activeElement?.blur(); scrollTo(0, 0); window.nachZahl = 0;
          aufgabeZeigen(document.querySelector('#ansicht'), a, { ...ARTEN, ...arten }, { nach: () => { window.nachZahl++; } });
        }, a);
        await s.waitForTimeout(250); await s.tap('#ansicht input, #ansicht textarea'); await s.waitForTimeout(320);
      };
      const T = async (...tasten) => { for (const t of tasten) { const sel = /^(del|enter|links|rechts|zu:.*)$/.test(t) ? (t.startsWith('zu:') ? `[data-zu="${t.slice(3)}"]` : `[data-f="${t}"]`) : `[data-m="${t}"], .lpt-an [data-k="${t}"]`; await s.locator(`#lpt-tastatur .lpt-an :is(${sel.replace(/\.lpt-an /g, '')})`).first().tap(); } };
      const wert = () => s.inputValue('#ansicht input');
      const bild = async (k) => { if (BILDER) await s.screenshot({ path: `${BILDER}/${g}${dunkel ? '-dunkel' : ''}-${k}.png` }); };
      const passt = async (k) => { await s.waitForFunction(() => Math.round(document.querySelector('#lpt-tastatur').getBoundingClientRect().bottom) === innerHeight).catch(() => {}); const r = await s.evaluate(() => { const t = document.querySelector('#lpt-tastatur').getBoundingClientRect(), a = document.activeElement, f = a.tagName === 'TEXTAREA' ? { top: Bildschirmtastatur.markePos()[0], bottom: Bildschirmtastatur.markePos()[1] } : a.getBoundingClientRect(), eng = [...document.querySelectorAll('#lpt-tastatur .lpt-an .lpt-t')].filter((x) => x.scrollWidth > x.clientWidth + 1).map((x) => x.textContent); return { frei: f.bottom <= t.top && f.top >= 0, unten: Math.round(t.bottom) === innerHeight, anteil: t.height / innerHeight, breit: document.documentElement.scrollWidth - innerWidth, eng: eng.join() }; }); pruefe(`${n} ${k} Feld frei, Tastatur passt`, JSON.stringify([r.frei, r.unten, r.anteil < 0.62, r.breit <= 0, r.eng]), '[true,true,true,true,""]'); };

      await aufgabe({ art: 'formel', frage: 'Schreibe die Formel des Sulfat-Ions.', formel: 'SO4^2-' });
      await T('S', 'O', '4', 'minusI'); pruefe(`${n} Ladung`, await wert(), 'SO₄⁻'); // die 4 bleibt unten
      await T('del', '2', 'minusI'); pruefe(`${n} Sulfat`, await wert(), 'SO₄²⁻'); await passt('Formel'); await bild('formel');
      await T('del'); pruefe(`${n} Ladung am Stück löschen`, await wert(), 'SO₄'); await T('del', 'del', 'del');
      const wide = await s.locator('#lpt-tastatur .lpt-an.lpt-e-breit').count();
      if (!wide) { await T('zu:pse'); await s.waitForTimeout(100); await passt('Periodensystem'); await bild('pse'); await T('Li'); pruefe(`${n} zurück nach einem Element`, await s.getAttribute('#lpt-tastatur', 'data-ebene'), 'formel'); await T('zu:pse', 'zu:neben'); await bild('neben'); await T('Mn'); } else await T('Li', 'Mn');
      await T('O', '2'); pruefe(`${n} Periodensystem`, await wert(), 'LiMnO₂'); await T('del', 'del', 'del'); pruefe(`${n} Element am Stück löschen`, await wert(), 'Li');

      await aufgabe({ art: 'reaktion', frage: 'Aluminium verbrennt. Schreibe die ganze Gleichung.', gleichung: '4 Al + 3 O2 -> 2 Al2O3' });
      await T('4', 'Al', 'und', '3', 'O', '2', 'pfeil', '2', 'Al', '2', 'O', '3'); pruefe(`${n} Gleichung`, await wert(), '4 Al + 3 O₂ → 2 Al₂O₃'); await passt('Gleichung'); await bild('gleichung');
      await T('enter'); await s.waitForTimeout(200); pruefe(`${n} Gleichung richtig`, await s.textContent('.ue-rueck b'), 'Richtig!');

      await aufgabe({ art: 'gleichung', frage: 'Methan verbrennt. Gleiche aus.', gleichung: 'CH4 + 2 O2 -> CO2 + 2 H2O' });
      await T('1', 'enter', '2', 'enter', '1', 'enter', '2'); await passt('Anzahl'); await bild('anzahl'); await T('enter'); await s.waitForTimeout(200); pruefe(`${n} Ausgleichen mit Weiter`, await s.textContent('.ue-rueck b'), 'Richtig!');

      await aufgabe({ art: 'zahl', frage: 'Berechne die Stoffmenge von 12,5 g Kupfer.', wert: 0.1969, einheit: 'mol' });
      await T('1', '2', ',', '5', 'rdurch', '6', '3', ',', '5'); pruefe(`${n} Zwischenergebnis`, await s.textContent('.ue-rechnung'), '= 0,1969'); await passt('Rechnen'); await bild('rechnen');
      await T('enter'); await s.waitForTimeout(200); pruefe(`${n} Rechnung richtig`, await s.textContent('.ue-rueck b'), 'Richtig!');
      await aufgabe({ art: 'zahl', frage: 'pH?', wert: 4.7447 }); await T('rminus', 'rlg', '1', ',', '8', 'rzehn', 'rminus', '5'); pruefe(`${n} Zehnerpotenz`, `${await wert()} ${await s.textContent('.ue-rechnung')}`, '-lg(1,8·10⁻⁵) = 4,745');

      await aufgabe({ art: 'offen', frage: 'Beschreibe die Reaktion.', muster: 'x', punkte: ['y'] }); await passt('Text'); await bild('offen');
      pruefe(`${n} ohne Fehler`, meldungen.join(), ''); await c.close();
    }
  }));
  await b.close(); server.close(); console.log(`${fehler} Fehler`); process.exit(fehler ? 1 : 0);
})();
