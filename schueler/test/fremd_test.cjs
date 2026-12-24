/* Fremde Daten bleiben Text: node --no-warnings schueler/test/fremd_test.cjs
   Ein Schülergerät umgeht die App und meldet in jedem Feld HTML; dazu Einladung, Adresse und Kopplungs-Code beim Synchronisieren. */
const assert = require('assert/strict'), umgebung = require('./umgebung.cjs');
const B = '"\'><img src=x onerror="window.__boese=1"><svg onload="window.__boese=1">', PW = 'ein langes Passwort';
(async () => {
  const { BASIS, geraet, fall, ende } = await umgebung(), L = await geraet(), M = await geraet(); let link;
  const heil = async (p, wo) => { await p.waitForTimeout(150); assert.deepEqual(await p.evaluate(() => [window.__boese, document.querySelectorAll('img[src=x],svg[onload],[onerror]').length]), [undefined, 0], wo); };
  await fall('Name in der Einladung und Code aus der Adresse', async () => {
    await L.goto(BASIS + 'schueler/'); for (const [n, v] of [['code', 'TEST-EINRICHTUNG'], ['name', B.slice(0, 60)], ['pw', PW], ['pw2', PW]]) await L.fill(`[name=${n}]`, v);
    await L.click('form .haupt'); await L.click('dialog .haupt'); await L.click('text=Schüler einladen'); await L.fill('dialog [name=name]', 'Ben'); await L.click('dialog .haupt'); await L.locator('dialog .qr').waitFor();
    link = await L.getAttribute('[data-a=kopieren]', 'data-l'); await L.click('dialog [data-a=zu]');
    await M.goto(link.split('#')[0] + '#verbinden=' + encodeURIComponent(B)); await M.locator('.lpm-fehler').waitFor(); await heil(M, 'Adresse');
    await M.goto('about:blank'); await M.goto(link); await M.getByText('Das wird übertragen').waitFor(); await heil(M, 'Einladung'); await M.click('.lpm-haupt'); await M.getByText('Verbunden mit').waitFor(); await heil(M, 'Zustand'); });
  await fall('Meldung mit HTML in jedem Feld', async () => {
    const st = await M.evaluate(async ({ B }) => {
      const k = await import('/gemeinsam/fortschritt-kern.js'), c = JSON.parse(localStorage['lernplattform:melden']), z = Date.now();
      const e = (i, mehr) => ({ i: B + i, x: 'mathe', u: B, t: B, th: B, st: B, art: B, z, d: 60, n: 2, ok: 1, fertig: true, h: { tipps: B, muster: B, loesung: B }, f: [{ q: B, e: B, r: B }, { q: `\\(\\href{javascript:window.__boese=1}{x}\\) \\(${B}\\)`, e: `\\(\\htmlData{a=${B}}{x}\\)`, r: B }], ...mehr });
      const w = { k: B, wo: '2026-99-99', x: 'mathe', u: B, t: B, th: B, a: B, n: B, ok: B, d: B };
      const d = { v: B, zeit: B, e: [e(1), e(2), e(3, { z: B, d: B, n: B, ok: B, fertig: B }), e(4, { x: B }), e(5, { x: 'constructor' }), e(6, { art: 'arbeit', u: 'a', n: 9 }), e(7, { u: { toString: B }, t: [B], f: B, h: B })],
        w: [w, { ...w, wo: B }, { ...w, wo: '2026-12-01', a: 3, n: 4, ok: 2, d: 9 }], s: { [B]: B, mathe: { [B]: { [B]: B }, themen: { [B]: { [B]: B } }, name: B, verlauf: [B, { titel: B, text: B, id: B, t: B }] } } };
      return (await k.ruf('PUT', '/g/' + c.geraet, { tok: c.tok, block: await k.verpacken(c.schl, 'g:' + c.geraet, d) })).status; }, { B });
    assert.ok(st < 300, 'Status ' + st);
    await L.reload(); await L.fill('[name=pw]', PW); await L.click('form .haupt'); await L.locator('.zeile .chip').first().waitFor(); await heil(L, 'Übersicht');
    await L.click('.zeile'); await L.getByText('Daran hakt es').waitFor(); await L.locator('summary').click(); await heil(L, 'Schülerseite'); assert.equal(await L.locator('main a[href^="javascript"]').count(), 0);
    assert.ok((await L.textContent('main')).includes('<img src=x')); });
  await fall('Ganzer Lernstand öffnet sich in Mathe ohne fremden Code', async () => {
    await L.locator('#stand:not([hidden])').waitFor(); const p = await geraet(); await p.goto(await L.getAttribute('#stand', 'href')); await p.waitForTimeout(1200); await heil(p, 'Lernstand'); });
  await fall('Synchronisieren: Kopplungs-Code und Adresse', async () => {
    let code = B; const p = await geraet(); await p.context().route('https://lernplattform-sync.einmoritz.workers.dev/**', (r) => (r.request().url().endsWith('/code') ? r.fulfill({ json: { code, gueltig: 6e5 }, headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*' } }) : r.abort()));
    await p.goto(BASIS + 'grundschule/#lpsync=' + encodeURIComponent(B)); await p.getByText('Gerät verbinden').first().waitFor(); await heil(p, 'Adresse');
    await p.evaluate(() => { localStorage['lernplattform:sync'] = JSON.stringify({ raum: 'a'.repeat(24), salz: 'b'.repeat(22), schl: 'c'.repeat(43), tok: 'd', rev: 0 }); LernplattformSync.ansicht(); });
    await p.click('[data-lsy=code]'); await p.getByText('Nochmal versuchen').waitFor(); await heil(p, 'falscher Code');
    code = 'ABC234'; await p.click('[data-lsy=code]'); await p.locator('.lsy-code').waitFor(); assert.equal(await p.textContent('.lsy-code'), 'ABC234'); });
  await ende();
})().catch((x) => { console.error(x); process.exit(1); });
