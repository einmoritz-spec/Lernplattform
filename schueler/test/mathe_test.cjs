/* Mathe meldet an „Meine Schüler“: node --no-warnings schueler/test/mathe_test.cjs [Bilderordner] (Aufbau: umgebung.cjs) */
const path = require('path'), assert = require('assert/strict'), umgebung = require('./umgebung.cjs'), BILD = process.argv[2], PW = 'ein langes Passwort';
(async () => {
  const { BASIS, fehler, geraet, fall, ende } = await umgebung();
  const L = await geraet({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 2 }), M = await geraet({ viewport: { width: 1200, height: 900 } });
  const lies = () => M.evaluate(() => new Promise((ok) => { indexedDB.open('lernplattform-fortschritt').onsuccess = (e) => { e.target.result.transaction('e').objectStore('e').getAll().onsuccess = (x) => ok(x.target.result.sort((a, b) => b.z - a.z)); }; }));
  const geh = async (h) => { await M.evaluate((h) => { location.hash = h; }, h); await M.waitForTimeout(400); };
  const warte = () => M.waitForTimeout(150);
  await fall('Vor dem Verbinden wird nichts mitgeschrieben', async () => {
    await M.goto(BASIS + 'mathe/#/ueben/vieta/leicht/7'); await M.locator('.schritt.aktiv').first().waitFor(); await M.click('.schritt.aktiv [data-a=loesung]'); await warte();
    assert.equal(await M.evaluate(() => LPMelden.an()), false); assert.equal(await M.evaluate(async () => (await indexedDB.databases()).some((d) => d.name === 'lernplattform-fortschritt')), false); });
  await fall('Verbinden über das Menü, Früheres mitschicken', async () => {
    await L.goto(BASIS + 'schueler/'); for (const [k, v] of [['code', 'TEST-EINRICHTUNG'], ['name', 'Lehrkraft Beispiel'], ['pw', PW], ['pw2', PW]]) await L.fill(`[name=${k}]`, v); await L.click('form .haupt'); await L.click('dialog .haupt');
    await L.click('text=Schüler einladen'); await L.fill('dialog [name=name]', 'Mia'); await L.uncheck('[value=englisch]'); await L.click('dialog .haupt'); const code = await L.textContent('dialog .code'); await L.click('dialog [data-a=zu]');
    await M.click('[data-menue]'); if (BILD) await M.screenshot({ path: path.join(BILD, 'mathe-menue.png') }); await M.click('#knopfMelden'); await M.fill('.lpm-code', code); await M.click('.lpm-haupt'); await M.getByText('Mit Lehrkraft Beispiel verbinden').waitFor(); await M.check('.lpm-haken input'); await M.click('.lpm-haupt'); await M.getByText('Verbunden mit').waitFor(); await M.click('.lpm-haupt');
    const l = await lies(); assert.equal(l.length, 1); assert.equal(l[0].u, 'vieta'); assert.ok(l[0].h.loesung); });
  await fall('Übung: Fehlversuch mit Eingabe und Lösung, Tipp, dann Rest aufgedeckt', async () => {
    await geh('#/ueben/vieta/mittel/11'); const s = M.locator('.schritt.aktiv'); await s.locator('input').first().waitFor(); for (const i of await s.locator('input').all()) await i.fill('77'); await s.locator('[data-a=pruefen]').click(); await warte();
    let [e] = await lies(); assert.equal(e.f.length, 1); assert.match(e.f[0].e, /77/); assert.match(e.f[0].q, /\\\(.*x.*\\\) · /); assert.ok(e.f[0].r && !/<\w/.test(JSON.stringify(e.f))); assert.equal(e.fertig, false); assert.equal(e.st, 'mittel'); assert.ok(e.th);
    for (let i = 0; i < 12 && await M.locator('.schritt.aktiv').count(); i++) { await M.locator('.schritt.aktiv [data-a=loesung]').click(); await warte(); }
    [e] = await lies(); assert.equal(e.fertig, true); assert.ok(e.h.loesung); assert.equal(e.f.length, 1); assert.equal((await lies()).length, 2); });
  await fall('Verlauf ansehen meldet nichts', async () => { const n = (await lies()).length, eid = await M.evaluate(() => JSON.parse(localStorage['mathe:v1']).verlauf[0].eid); await geh('#/verlauf/' + eid); await geh('#/verlauf'); assert.equal((await lies()).length, n); });
  await fall('Nachhilfe: nach dem Neuladen derselbe Eintrag', async () => {
    await geh('#/nachhilfe'); await M.click('.uz-haupt[href^="#/nachhilfe/"] >> nth=0'); await M.locator('.schritt.aktiv').waitFor(); await M.click('.schritt.aktiv [data-a=loesung]'); await warte(); const [a] = await lies(); assert.equal(a.art, 'nachhilfe'); assert.ok(a.t);
    const n = (await lies()).length; await M.reload(); await M.locator('.schritt.aktiv').waitFor(); await warte(); await M.click('.schritt.aktiv [data-a=loesung]'); await warte(); const l = await lies(); assert.equal(l.length, n); assert.equal(l[0].i, a.i); assert.equal(l[0].z, a.z); });
  await fall('Klassenarbeit mit Punkten und falschen Teilen', async () => {
    const thema = await M.evaluate(async () => { const [{ alleThemen }, { hatArbeit }] = await Promise.all([import('./js/daten.js'), import('./js/arbeit/bausteine.js')]); return alleThemen().find((t) => hatArbeit(t.id)).id; }); await geh('#/arbeit/t/' + thema); await M.click('#arbBauen'); await M.locator('#arbStart').click(); await M.locator('#arbAbgeben').waitFor(); await M.click('#arbAbgeben'); await M.click('#arbAbgeben'); await M.waitForFunction(() => location.hash.includes('ergebnis')); await warte();
    const [e] = (await lies()).filter((x) => x.art === 'arbeit'); assert.ok(e.n > 5); assert.equal(e.ok, 0); assert.match(e.t, /^Klassenarbeit/); assert.equal(e.f[0].e, 'keine Antwort'); assert.equal(e.f.length, 8); });
  await fall('Texte: ohne Zeichnung, Formeln ganz, Bildauswahl benannt', async () => {
    const r = await M.evaluate(async () => { const { klartext, eingabeText, meldeLauf } = await import('./js/melden.js'), alt = LPMelden.eintrag; let e; LPMelden.eintrag = (o) => { e = o; };
      const bild = '<svg><text>3 cm</text></svg>', s = { titel: 'Netz', loesung: 'x', eingabe: { art: 'auswahl', optionen: [{ id: 'a', text: bild }, { id: 'b', text: bild }] } }, lauf = meldeLauf({ u: 'x', t: 'x', th: 'x', st: 'leicht' });
      lauf.fehler({ text: `Der Punkt \\(P\\) liegt hier. ${'Wort '.repeat(34)}\\(\\vec v = 2\\) und weiter` }, s, 'b'); lauf.protokoll({ fertig: true }); LPMelden.eintrag = alt;
      return [klartext(`Gegeben ist \\(f\\) und <b>g</b>.${bild}`), klartext('Plan:<table><tr><th>A</th><th>B</th></tr></table>'), eingabeText(s, 'b'), e.f[0].q]; });
    assert.deepEqual(r.slice(0, 3), ['Gegeben ist \\(f\\) und g.', 'Plan: A | B', 'Bild 2']); assert.match(r[3], /^Der Punkt \\\(P\\\) liegt hier\. (Wort )+… · Netz$/); });
  await fall('Lehrerseite zeigt alles mit gezeichneten Formeln', async () => {
    await M.evaluate(() => LPMelden.melden()); await L.reload(); await L.fill('[name=pw]', PW); await L.click('form .haupt'); await L.click('.zeile:has-text("Mia")'); await L.getByText('Daran hakt es').waitFor();
    assert.ok(await L.locator('.beispiel .katex').count() > 1); await L.getByText(/0 von \d+ Punkten/).first().waitFor(); assert.ok(!(await L.locator('main').innerText()).includes('\\(')); if (BILD) await L.screenshot({ path: path.join(BILD, 'mathe-schuelerseite.png'), fullPage: true });
    await L.locator('#stand').waitFor(); const [T] = await Promise.all([L.context().waitForEvent('page'), L.click('#stand')]); await T.getByRole('heading', { name: 'Lernstand' }).waitFor(); if (BILD) await T.screenshot({ path: path.join(BILD, 'mathe-lernstand.png') }); });
  await fall('Keine Skriptfehler', async () => assert.deepEqual(fehler, []));
  await ende();
})().catch((x) => { console.error(x); process.exit(1); });
