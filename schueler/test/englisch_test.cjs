/* Englisch meldet an „Meine Schüler“: node --no-warnings schueler/test/englisch_test.cjs [Bilderordner] (Aufbau: umgebung.cjs)
   Jede Übungsart wird einmal falsch beantwortet; die Meldung muss Frage, Eingabe und richtige Lösung enthalten. */
const path = require('path'), assert = require('assert/strict'), umgebung = require('./umgebung.cjs'), BILD = process.argv[2], PW = 'ein langes Passwort';
(async () => {
  const { BASIS, fehler, geraet, fall, ende } = await umgebung();
  const L = await geraet({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 2 }), M = await geraet({ viewport: { width: 1200, height: 900 } });
  const lies = () => M.evaluate(() => new Promise((ok) => { indexedDB.open('lernplattform-fortschritt').onsuccess = (e) => { e.target.result.transaction('e').objectStore('e').getAll().onsuccess = (x) => ok(x.target.result); }; }));
  const warte = (ms = 150) => M.waitForTimeout(ms);
  const geh = async (h) => { await M.evaluate((h) => { location.hash = '#/' + h; }, h); await warte(350); };
  const neu = async (tun) => { const da = new Set((await lies()).map((x) => x.i)); await tun(); await warte(); return (await lies()).filter((x) => !da.has(x.i)); };
  const heil = (e, wo) => { const t = JSON.stringify(e); assert.equal(e.x, 'englisch', wo); assert.ok(e.t && !/<\w|undefined|null|\[object/.test(t.replace(/"h":null/, '')), wo + ' ' + t); for (const f of e.f || []) assert.ok(f.q && f.e && f.r && f.e !== f.r, wo + ' ' + JSON.stringify(f)); };
  const pruefen = () => M.locator('[data-a=check]:visible').first().click();
  const fuellen = async (t = 'zzz', n = 2) => { const l = M.locator('.card.ex input.blank:visible, .card.ex textarea.blank:visible'); for (let i = 0; i < Math.min(n, await l.count()); i++) await l.nth(i).fill(t); };
  const einladen = async (name, nurMathe) => { await L.click('text=Schüler einladen'); await L.fill('dialog [name=name]', name); if (nurMathe) await L.uncheck('[value=englisch]'); await L.click('dialog .haupt'); const c = await L.textContent('dialog .code'); await L.click('dialog [data-a=zu]'); return c; };

  await fall('Früheres: vor dem Verbinden geübt, danach mitgeschickt', async () => {
    await M.goto(BASIS + 'englisch/#/grammatik/zeiten/simple-present/multiple-choice'); await M.locator('.mc-q:visible').first().waitFor();
    for (const q of await M.locator('.mc-q:visible').all()) await q.locator('.opt').first().click(); await pruefen(); assert.equal(await M.evaluate(() => LPMelden.an()), false);
    await L.goto(BASIS + 'schueler/'); for (const [k, v] of [['code', 'TEST-EINRICHTUNG'], ['name', 'Lehrkraft Beispiel'], ['pw', PW], ['pw2', PW]]) await L.fill(`[name=${k}]`, v); await L.click('form .haupt'); await L.click('dialog .haupt');
    const code = await einladen('Mia'); await M.click('.tool-menu'); if (BILD) { await warte(500); await M.screenshot({ path: path.join(BILD, 'englisch-menue.png') }); } await M.click('[data-act=lehrer]'); await M.fill('.lpm-code', code); await M.click('.lpm-haupt');
    await M.getByText('welche Aufgaben in Mathe und Englisch').waitFor(); await M.check('.lpm-haken input'); await M.click('.lpm-haupt'); await M.getByText('Verbunden mit').waitFor(); await M.click('.lpm-haupt');
    const [e, ...r] = await lies(); assert.equal(r.length, 0); assert.equal(e.t, 'Simple Present'); assert.ok(e.n > 3); heil(e, 'früher');
    assert.deepEqual(await M.evaluate(() => JSON.parse(localStorage['lernplattform:melden']).davor), ['mathe']); });
  await fall('Sätze ergänzen: Fehler bleibt gezählt, auch wenn er verbessert ist', async () => {
    await geh('grammatik/zeiten/simple-past/uebungen/mittel'); const daten = await M.evaluate(async () => { const { load, entryByKey } = await import('./js/data.js'), { blanksOf } = await import('./js/check.js'); return (await load(entryByKey('grammatik/zeiten/simple-past').file)).exercises.mittel[0].map((x) => blanksOf(x).map((a) => a[0])); });
    const felder = M.locator('#r1 input.blank'), alle = daten.flat(); const [e] = await neu(async () => { for (let i = 0; i < alle.length; i++) await felder.nth(i).fill(i ? alle[i] : 'goed'); await M.click('#r1 [data-a=check]'); });
    heil(e, 'Sätze'); assert.equal(e.st, 'Mittel'); assert.equal(e.n, daten.length); assert.equal(e.ok, e.n - 1); assert.equal(e.f.length, 1); assert.match(e.f[0].e, /goed/); assert.match(e.f[0].q, /___/); assert.equal(e.fertig, true);
    assert.equal((await neu(async () => { await felder.nth(0).fill(alle[0]); await M.click('#r1 [data-a=check]'); })).length, 0); const e2 = (await lies()).find((x) => x.i === e.i); assert.equal(e2.ok, e.n - 1); assert.equal(e2.f.length, 1);
    const [z] = await neu(async () => { await M.click('#r1 [data-a=reset]'); await felder.nth(0).fill('x'); await M.click('#r1 [data-a=check]'); }); assert.equal(z.fertig, false); assert.equal(z.f.length, 1);
    await M.click('#r1 [data-a=solve]'); await warte(); assert.equal((await lies()).find((x) => x.i === z.i).h.loesung, true); });
  const einmal = { 'wortschatz/wortarbeit/wortfamilien': fuellen, 'schreiben/sprachvergleich/fallen': fuellen, 'wortschatz/verben/formen': fuellen, 'lesen/uebungen/cloze': fuellen, 'hoeren/diktat/3-person-singular-das-kleine-s': fuellen,
    'wortschatz/wortarbeit/odd-one-out': async () => { for (const q of await M.locator('.mc-q:visible').all()) await q.locator('.opt').first().click(); },
    'wortschatz/false-friends/richtig-falsch': async () => { for (const q of await M.locator('.tf:visible').all()) await q.locator('.opt').first().click(); },
    'training/denken/form-und-grund': async () => { for (const q of await M.locator('.mc-q:visible').all()) for (const g of await q.locator('.opts').all()) await g.locator('.opt').first().click(); },
    'wortschatz/wortarbeit/wortarten': async () => { while (await M.locator('.sort-pool:visible').first().locator('.tok').count()) { await M.locator('.sort-pool:visible').first().locator('.tok').first().click(); await M.locator('.sort-cat:visible').first().click(); } },
    'training/saetze/satzstellung': async () => { const o = M.locator('.order:visible').first(); while (await o.locator('.order-pool .tok:not(:disabled)').count()) await o.locator('.order-pool .tok:not(:disabled)').last().click(); },
    'wortschatz/wortarbeit/anagramme': async () => { const o = M.locator('.order:visible').first(); for (let i = 0; i < 2; i++) await o.locator('.order-pool .tok:not(:disabled)').last().click(); } };
  await fall('Alle Übungsarten mit „Prüfen“', async () => { for (const [h, tun] of Object.entries(einmal)) { await geh(h); const l = await neu(async () => { await tun(); await pruefen(); }); assert.equal(l.length, 1, h); heil(l[0], h); assert.ok(l[0].f?.length, h + ' ohne Beispiel'); assert.ok(l[0].ok < l[0].n, h); } });
  await fall('Fehler finden und Reihenfolge', async () => {
    const h = await M.evaluate(async () => { const { entries, load } = await import('./js/data.js'); for (const e of entries.filter((x) => x.type === 'topic')) if ((await load(e.file)).more?.some((s) => s.format === 'spot')) return e.key; });
    await geh(h + '/mehr/fehler'); await M.evaluate(() => document.querySelector('.spot-row').closest('.card.ex').dispatchEvent(new CustomEvent('showround'))); const [e] = await neu(async () => { const r = M.locator('.spot-row:visible').first(); await r.locator('.sp').first().click(); await r.locator('input').fill('zzz'); await pruefen(); }); heil(e, 'spot'); assert.match(e.f[0].e, / → zzz/);
    const [s] = await neu(() => M.evaluate(async () => { const { sequence } = await import('./js/ex/sequence.js'), k = sequence({ title: 'S', items: ['one', 'two', 'three', 'four'] }, {}); document.querySelector('#main').append(k); k.querySelector('[data-a=check]').click(); })); heil(s, 'sequence'); assert.ok(s.f.length); });
  await fall('Alle Trainer: eine Sitzung ist ein Eintrag', async () => {
    const l = await M.evaluate(async () => (await import('./js/data.js')).entries.filter((e) => /trainer$|^generator$/.test(e.format || '')).map((e) => e.key)); assert.ok(l.length >= 12);
    for (const h of l) { await geh(h); await M.locator('.ff-task > *, .gen-task > *').first().waitFor(); await warte(400);
      const antwort = async () => { const i = M.locator('.ff-task input, .gen-task input'); if (await i.count()) { for (const x of await i.all()) await x.fill('zzz'); await M.click('[data-go]'); } else if (await M.locator('.ord-pool').count()) { await M.locator('.ord-tok:not(:disabled)').last().click(); await M.click('[data-go]'); } else await M.locator('.ff-opt').first().click(); await warte(450); };
      const e = await neu(async () => { for (let k = 0; k < 3; k++) { await antwort(); await M.click('[data-go]'); await warte(420); } }); assert.equal(e.length, 1, h); assert.equal(e[0].n, 3, h); heil(e[0], h); } });
  await fall('Zuordnen, Dialog, Hörtest, Vokabeltest', async () => {
    await geh('wortschatz/wortarbeit/signalwoerter'); let [e] = await neu(async () => { const k = M.locator('.card.ex:visible').first(); const i = await k.locator('[data-s=l]').first().getAttribute('data-i'); await k.locator(`[data-s=l][data-i="${i}"]`).click(); await k.locator(`[data-s=r]:not([data-i="${i}"])`).first().click(); await warte(600); await k.locator(`[data-s=l][data-i="${i}"]`).click(); await k.locator(`[data-s=r][data-i="${i}"]`).click(); }); heil(e, 'match'); assert.equal(e.n, 1); assert.equal(e.ok, 0);
    await geh('hoeren/dialoge/im-restaurant'); [e] = await neu(async () => { for (let k = 0; k < 40 && !(await M.locator('.card.ex:visible .result').first().textContent()); k++) { const o = M.locator('.card.ex:visible .c-opt:not(:disabled)').last(); if (await o.count()) await o.click().catch(() => {}); await warte(200); } }); heil(e, 'dialog'); assert.ok(e.n > 1);
    await geh('hoeren/aussprache/kurzer-vs-langer-vokal'); [e] = await neu(async () => { await M.locator('[data-test]').first().click(); await warte(400); await M.locator('[data-g=a]').first().click(); }); heil(e, 'minpairs'); assert.equal(e.n, 1);
    await geh('wortschatz/themen/schule-alltag'); [e] = await neu(async () => { for (let k = 0; k < 2; k++) { await M.fill('.vt-in', 'zzz'); await M.locator('#test [data-go]').click(); await warte(400); await M.locator('#test [data-go]').click(); await warte(400); } }); heil(e, 'Vokabeltest'); assert.equal(e.n, 2); assert.equal(e.f.length, 2); });
  await fall('Eigene Wortliste und eigene Texte bleiben auf dem Gerät', async () => {
    await M.evaluate(async () => { const { store } = await import('./js/store.js'); store.addWord('geheimwort', 'Geheimnis', ''); store.addWord('go', 'gehen', '', { forms: { past: 'went', pp: 'gone' } }); });
    await geh('vokabeltest'); let [e] = await neu(async () => { await M.fill('.vt-in', 'zzz'); await M.click('[data-go]'); }); assert.equal(e.n, 1); assert.equal(e.f, undefined); await geh('verbformen'); [e] = await neu(async () => { for (const x of await M.locator('.fm-row input').all()) await x.fill('zzz'); await M.click('[data-go]'); }); assert.equal(e.f, undefined);
    [e] = await neu(() => M.evaluate(async () => { const m = await import('./js/melden.js'), d = await import('./js/data.js'); m.meldeText(d.entries.find((x) => x.type === 'writing')); })); assert.equal(e.fertig, true); assert.equal(e.f, undefined);
    const alles = JSON.stringify(await lies()); assert.ok(!/geheim/i.test(alles)); });
  await fall('Blitzrunde und Tagesmix', async () => {
    await M.clock.install(); await geh2('wortschatz/verben/blitzrunde'); const [e] = await neu2(async () => { await M.click('.sp-go'); await M.clock.runFor(500); await M.fill('.sp-row input', 'zzz'); await M.click('[data-ok]'); await M.clock.runFor(62000); }); heil(e, 'Blitz'); assert.equal(e.n, 1); assert.equal(e.f.length, 1);
    await M.evaluate(async () => (await import('./js/store.js')).store.set('klasse', 7)); await geh2('training/wiederholen/tagesmix'); const [t] = await neu2(async () => { await fuellen('zzz', 1); await pruefen(); }); heil(t, 'Tagesmix'); assert.equal(t.t, 'Tagesmix'); });
  async function geh2(h) { await M.evaluate((h) => { location.hash = '#/' + h; }, h); await M.clock.runFor(600); await M.locator('.card.ex').first().waitFor(); }
  async function neu2(tun) { const da = new Set((await lies()).map((x) => x.i)); await tun(); await M.clock.runFor(300); return (await lies()).filter((x) => !da.has(x.i)); }
  await fall('Prüfung mit Punkten, Unbeantwortetes am Ende', async () => {
    await geh2x('training/pruefung/mc'); const [e] = await neu2(async () => { await M.click('[data-start]'); await M.locator('.mc-q').first().waitFor(); for (let k = 0; k < 4; k++) await M.locator('.mc-q').nth(k).locator('.opt').first().click(); await M.click('[data-submit]'); await M.clock.runFor(500); await M.click('[data-ja]'); });
    heil(e, 'Prüfung'); assert.equal(e.art, 'arbeit'); assert.equal(e.n, 20); assert.equal(e.t, 'Grammatik-Prüfung'); assert.equal(e.f.length, 8); assert.equal(e.f.at(-1).e, 'keine Antwort'); });
  async function geh2x(h) { await M.evaluate((h) => { location.hash = '#/' + h; }, h); await M.clock.runFor(600); await M.locator('[data-start]').waitFor(); }
  await fall('Lehrerseite zeigt Englisch', async () => {
    await M.evaluate(() => LPMelden.melden()); await L.reload(); await L.fill('[name=pw]', PW); await L.click('form .haupt'); await L.click('.zeile:has-text("Mia")'); await L.getByText('Daran hakt es').waitFor(); await L.getByText('eingegeben: zzz').first().waitFor(); await L.getByText(/von 20 Punkten/).waitFor(); await L.getByText('0 von 2 Antworten richtig').first().waitFor(); await L.click('.zurueck'); });
  await fall('Einladung nur für Mathe: Englisch meldet nichts', async () => {
    const code = await einladen('Ben', true), N = await geraet(); await N.goto(BASIS + 'englisch/#/hoeren/aussprache/kurzer-vs-langer-vokal'); await N.locator('[data-test]').first().waitFor(); await N.evaluate(() => LPMelden.oeffnen()); await N.fill('.lpm-code', code); await N.click('.lpm-haupt'); await N.getByText('welche Aufgaben in Mathe du').waitFor(); await N.click('.lpm-haupt'); await N.getByText('Verbunden mit').waitFor(); await N.click('.lpm-haupt');
    await N.locator('[data-test]').first().click(); await N.waitForTimeout(400); await N.locator('[data-g=a]').first().click(); await N.waitForTimeout(200);
    assert.equal(await N.evaluate(() => new Promise((ok) => { indexedDB.open('lernplattform-fortschritt').onsuccess = (e) => { e.target.result.transaction('e').objectStore('e').count().onsuccess = (x) => ok(x.target.result); }; })), 0); });
  await fall('Keine Skriptfehler', async () => assert.deepEqual(fehler, []));
  await ende();
})().catch((x) => { console.error(x); process.exit(1); });
