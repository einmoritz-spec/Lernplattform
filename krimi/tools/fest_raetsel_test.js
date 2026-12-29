// Bedienung der neuen Rätselarten im Browser: node krimi/tools/fest_raetsel_test.js   (Server: python3 -m http.server 8765 im Hauptordner)
// Spielt alle zehn Fälle am Handy und am Computer, dazu verwischtes Wort, Zahlen an den Räumen und Tipps bis zur Lösung.
const { chromium } = require('playwright'), F = require('../js/fest-faelle.js'), WURZEL = process.env.WURZEL || 'http://localhost:8765/krimi/', ERSATZ = process.env.FEST_JS;   // FEST_JS: andere fest.js unterschieben
let schlecht = 0; const pruefe = (was, ok, mehr = '') => { if (!ok) schlecht++; console.log((ok ? 'ok     ' : 'FEHLER ') + was + (ok ? '' : ' ' + mehr)); };
(async () => {
  const b = await chromium.launch();
  await Promise.all([[390, 844], [320, 568], [844, 390], [1280, 900]].map(async ([w, h]) => {
    const klein = w < 900, c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: klein }), s = await c.newPage(), G = `${w}×${h} `, fehl = []; s.on('pageerror', (e) => fehl.push(e.message));
    if (ERSATZ) await s.route('**/js/fest.js', (r) => r.fulfill({ contentType: 'text/javascript', path: ERSATZ }));
    // Ein Fall geht erst auf, wenn der davor gelöst ist: die davor als angesehen eintragen
    const frei = (id) => s.evaluate((n) => { const r = JSON.parse(localStorage.getItem('krimi.v1') || '{}'); for (let i = 1; i < n; i++) r['fest' + i] ||= { an: {}, x: [], v: {}, fertig: 2 }; localStorage.setItem('krimi.v1', JSON.stringify(r)); }, +id.slice(4));
    await s.goto(WURZEL); const auf = async (id) => { await frei(id); await s.goto('about:blank'); await s.goto(WURZEL + '#' + id); await s.waitForSelector('.fall'); };
    const stand = (id) => s.evaluate((q) => JSON.parse(localStorage.getItem('krimi.v1'))?.[q], id), melde = () => s.locator('.melde').innerText();
    const setze = async (o, k) => { await s.locator(`[data-f="${k}"]`).click(); await s.locator(`.wahl [data-o="${o}"]`).click(); };
    for (const f of F) {   // jeden Fall einmal lösen
      await auf(f.id); for (const o of [...f.personen, '?']) await setze(o, f.loesung[o] + '');
      const m = await stand(f.id), breit = await s.evaluate(() => document.documentElement.scrollWidth <= innerWidth); pruefe(G + f.id + ' gelöst', m.fertig == 1 && await s.locator('.melde.fertig').count() == 1 && breit, JSON.stringify(m));
    }
    await s.evaluate(() => localStorage.clear());
    const karte = (o) => s.locator(`.ka[data-p="fest_${o}"]`).innerText(), tausch = (o) => s.click(`.ka [data-les="fest_${o}"]`);
    // Fall 3: verwischtes Wort
    await s.evaluate(() => localStorage.clear()); await auf('fest3'); pruefe(G + 'Wort verwischt', await s.locator('.ka .nass').count() == 1 && !/Warmbecken|Schwimmbecken/.test(await karte('dilara'))); await tausch('dilara'); pruefe(G + 'erstes Wort', /Warmbecken/.test(await karte('dilara'))); await tausch('dilara'); pruefe(G + 'zweites Wort', /Schwimmbecken/.test(await karte('dilara')));
    await s.reload(); await s.waitForSelector('.fall'); pruefe(G + 'Wort bleibt nach dem Neuladen', /Schwimmbecken/.test(await karte('dilara')));
    // Tipps bis zum Schluss, auch der zur Lesart
    for (const id of ['fest3', 'fest4', 'fest8', 'fest9']) { await s.evaluate(() => localStorage.clear()); await auf(id); let passt = true;
      for (let i = 0; i < 90 && !await s.locator('.melde.fertig').count(); i++) { if (!await s.locator('.tipp:visible').count()) await s.click('[data-t=tipp]'); if (klein) passt &&= await s.evaluate(() => { const p = document.querySelector('.tipp p'); return !p || p.scrollHeight <= p.clientHeight + 2; }); await s.click('.tipp .haupt'); }
      const e = await stand(id); pruefe(G + id + ' nur mit Tipps gelöst', e.fertig == 1); if (w == 390) pruefe(G + id + ' Tipps ohne Rollen', passt); }
    // Fall 6: Zahl wird grün
    await s.evaluate(() => localStorage.clear()); await auf('fest6'); const vor = await s.locator('.stimmt').count(); await setze('fest_ernst', F[5].loesung.fest_ernst + ''); pruefe(G + 'Zahl wird grün', await s.locator('.stimmt').count() == vor + 1);
    pruefe(G + 'keine Skriptfehler', !fehl.length, fehl.join('; ')); await c.close();
  })); await b.close(); process.exitCode = schlecht ? 1 : 0;
})();
