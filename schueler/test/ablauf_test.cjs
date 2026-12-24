/* Ganzer Ablauf im Browser mit einem Lehrergerät und zwei erfundenen Schülern: node --no-warnings schueler/test/ablauf_test.cjs [Bilderordner]
   Der Server läuft dabei im Speicher (d1.mjs), es geht nichts ins Netz. Mathe bekommt fortschritt.js für den Test eingespielt, solange es dort noch fehlt. */
const { chromium, devices } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), assert = require('assert/strict');
const WURZEL = path.join(__dirname, '../..'), BILD = process.argv[2], TAG = 864e5, CODE = 'TEST-EINRICHTUNG', PW = 'ein langes Passwort', BOESE = BILD ? 'Prozent und Zinsen' : '<img src=x onerror="window.__boese=1">';
const ART = { html: 'text/html', js: 'text/javascript', css: 'text/css', svg: 'image/svg+xml', json: 'application/json', woff2: 'font/woff2', webmanifest: 'application/json' };
(async () => {
  const { neuerServer } = await import('./d1.mjs'), { sha } = await import('../../gemeinsam/fortschritt-kern.js'), S = neuerServer(await sha('TESTEINRICHTUNG'));
  const web = http.createServer((q, a) => { let p = path.join(WURZEL, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (p.endsWith('/')) p += 'index.html'; fs.readFile(p, (f, d) => { if (f) { a.writeHead(404).end(); return; } a.writeHead(200, { 'Content-Type': ART[p.split('.').pop()] || 'application/octet-stream' }); a.end(d); }); });
  await new Promise((ok) => web.listen(0, ok)); const BASIS = `http://localhost:${web.address().port}/`;
  const br = await chromium.launch(), fehler = [];
  async function geraet(opt = {}) {
    const c = await br.newContext({ locale: 'de-DE', timezoneId: 'Europe/Berlin', serviceWorkers: 'block', ...opt }); c.setDefaultTimeout(8000);
    await c.route((u) => u.hostname !== 'localhost', (r) => r.abort());
    await c.route('https://lernplattform-schueler.einmoritz.workers.dev/**', async (r) => { const q = r.request(), b = q.postDataBuffer(), h = q.headers(), st = c.stoer?.(q); if (st === 'weg') return r.abort(); if (st?.warte) await st.warte; const a = await S.fetch(q.url(), { method: q.method(), headers: { ...h, origin: BASIS.slice(0, -1) }, body: b || undefined, ...(b ? { duplex: 'half' } : {}) }); if (st === 'antwort') return r.abort(); await r.fulfill({ status: a.status, headers: Object.fromEntries(a.headers), body: Buffer.from(await a.arrayBuffer()) }); });
    await c.route(/\/mathe\/(\?.*)?$/, async (r) => { const a = await r.fetch(), t = await a.text(); await r.fulfill({ response: a, body: t.includes('gemeinsam/fortschritt.js') ? t : t.replace('</head>', '<script type="module" src="../gemeinsam/fortschritt.js"></script></head>') }); });
    const p = await c.newPage(); p.on('pageerror', (x) => fehler.push(x.message)); p.on('console', (m) => { if (/Content Security Policy/.test(m.text())) fehler.push(m.text()); }); return p;
  }
  let n = 0; const fall = async (name, fn) => { try { await fn(); n++; console.log('✓', name); } catch (x) { console.error('✗', name, '\n ', x.message.slice(0, 900)); await br.close(); process.exit(1); } }; // die Schritte bauen aufeinander auf
  const bild = (p, name) => (BILD ? p.screenshot({ path: path.join(BILD, name + '.png') }) : 0);
  const breit = (p) => p.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
  const zaehl = (t) => S.db.roh.prepare(`SELECT count(*) n FROM ${t}`).get().n;
  const eintraege = (p, l) => p.evaluate((l) => { for (const x of l) LPMelden.eintrag(x); return LPMelden.melden(); }, l);
  const L = await geraet({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2 }), links = {}; let ersatz;
  const anmelden = async (p, pw) => { await p.fill('[name=pw]', pw); await p.click('form .haupt'); };
  const uebungen = (vor, u, t, zahl, falsch, extra = {}) => Array.from({ length: zahl }, (_, i) => ({ i: `${u}-${vor}-${i}`, x: 'mathe', u, t, st: 'mittel', z: Date.now() - vor * TAG - i * 6e4, d: 200, fertig: true, f: i < falsch ? [{ q: 'x² − 5x + 6 = 0', e: '−2 und −3', r: '2 und 3' }] : [], ...extra }));

  await fall('Einrichten: falscher Code, ungleiche Passwörter, dann Ersatzschlüssel', async () => {
    await L.goto(BASIS + 'schueler/'); await L.fill('[name=code]', 'FALSCH'); await L.fill('[name=name]', 'Lehrkraft Beispiel'); await L.fill('[name=pw]', PW); await L.fill('[name=pw2]', PW + 'x'); await L.click('form .haupt');
    await L.getByText('Die beiden Passwörter sind verschieden.').waitFor(); await L.fill('[name=pw2]', PW); await L.click('form .haupt'); await L.getByText('Der Einrichtungs-Code stimmt nicht.').waitFor();
    
    let v = 0; L.context().stoer = (q) => (new URL(q.url()).pathname === '/l' && !v++ ? 'antwort' : q.method() === 'PUT' && q.url().includes('?von=') && v === 2 && v++ ? 'weg' : ''); // erst geht die Antwort verloren, dann das Speichern
    await L.fill('[name=code]', CODE); await L.click('form .haupt'); await L.getByText('nicht erreichbar').waitFor(); await L.click('form .haupt'); await L.getByText('Dein Ersatzschlüssel').waitFor(); await L.keyboard.press('Escape'); await L.keyboard.press('Escape'); assert.ok(await L.locator('dialog').isVisible()); L.context().stoer = null; ersatz = await L.textContent('.code'); assert.match(ersatz, /^(\w{4}-){5}\w{4}$/); await L.click('dialog .haupt'); });
  await fall('Zwei Schüler einladen', async () => {
    for (const [name, k] of [['Mia', '9'], [BILD ? 'Ben' : 'Ben ' + BOESE, '7']]) {
      await L.click('text=Schüler einladen'); await L.fill('dialog [name=name]', name); await L.selectOption('[name=klasse]', k); await L.uncheck('[value=englisch]'); await L.click('dialog .haupt');
      await L.locator('dialog .qr').waitFor(); links[name.slice(0, 3)] = await L.getAttribute('[data-a=kopieren]', 'data-l'); if (name === 'Mia') await bild(L, 'einladung'); await L.click('dialog [data-a=zu]'); }
    assert.match(links.Mia, /\/mathe\/\?nur=mathe#verbinden=\w{12}$/); await L.getByText('eingeladen bis').first().waitFor(); });
  const M = await geraet(devices['iPhone 14']), N = await geraet({ viewport: { width: 1024, height: 768 } });
  await fall('Schüler verbinden sich über den Link', async () => {
    await M.goto(links.Mia); await M.getByText('Mit Lehrkraft Beispiel verbinden').waitFor(); assert.ok(!M.url().includes('verbinden')); assert.ok(await M.getByText('App vom Home-Bildschirm').isVisible()); await bild(M, 'schueler-verbinden');
    await N.goto(links.Ben); for (const p of [M, N]) { await p.click('.lpm-haupt'); await p.getByText('Verbunden mit Lehrkraft Beispiel').waitFor(); await p.click('.lpm-haupt'); } assert.equal(zaehl('geraet'), 2); });
  await fall('Zwei Geräte öffnen dieselbe Einladung: nur das erste wird verbunden', async () => {
    await L.click('.zeile:has-text("Mia")'); await L.click('[data-a=einladen]'); await L.locator('dialog .qr').waitFor(); const l = await L.getAttribute('[data-a=kopieren]', 'data-l'); await L.click('dialog [data-a=zu]');
    const [X, Y] = [await geraet(), await geraet()]; for (const p of [X, Y]) { await p.goto(l); await p.getByText('Mit Lehrkraft Beispiel verbinden').waitFor(); }
    let los; X.context().stoer = (q) => (q.url().endsWith('/ok') ? { warte: new Promise((ok) => { los = ok; }) } : ''); await X.click('.lpm-haupt'); await X.waitForTimeout(200); await X.keyboard.press('Escape'); assert.ok(await X.locator('.lpm-ov').isVisible()); los(); await X.getByText('Verbunden mit').waitFor();
    const rev = () => S.db.roh.prepare('SELECT rev FROM geraet ORDER BY angelegt DESC LIMIT 1').get().rev, vorher = rev(); await Y.click('.lpm-haupt'); await Y.getByText('wurde inzwischen benutzt').waitFor(); assert.equal(await Y.evaluate(() => LPMelden.an()), false); assert.equal(rev(), vorher);
    await X.evaluate(() => LPMelden.trennen()); assert.equal(zaehl('geraet'), 2); await X.context().close(); await Y.context().close(); await L.click('.zurueck'); });
  await fall('Verlorene Antwort beim Verbinden schadet nicht', async () => {
    await L.click('.zeile:has-text("Mia")'); await L.click('[data-a=einladen]'); await L.locator('dialog .qr').waitFor(); const l = await L.getAttribute('[data-a=kopieren]', 'data-l'); await L.click('dialog [data-a=zu]');
    const X = await geraet(); X.context().stoer = (q) => (q.url().endsWith('/ok') ? 'antwort' : ''); await X.goto(l); await X.click('.lpm-haupt'); await X.getByText('Verbunden mit').waitFor(); await X.evaluate(() => LPMelden.trennen()); assert.equal(zaehl('geraet'), 2); await X.context().close(); await L.click('.zurueck'); });
  await fall('Einladen geht auch, wenn der Server den Raum nach langer Pause gelöscht hat', async () => {
    await L.click('text=Schüler einladen'); await L.fill('dialog [name=name]', 'Pause'); await L.click('dialog .haupt'); await L.locator('dialog .qr').waitFor(); await L.click('dialog [data-a=zu]'); await L.click('.zeile:has-text("Pause")');
    const id = L.url().split('/').pop(); for (const t of ['einladung WHERE raum', 'raum WHERE id']) S.db.roh.prepare(`DELETE FROM ${t} = ?`).run(id);
    await L.click('[data-a=einladen]'); await L.locator('dialog .qr').waitFor(); await L.click('dialog [data-a=zu]'); await L.click('[data-a=bearbeiten]'); await L.click('[data-a=loeschen]'); await L.click('[data-a=loeschen]'); await L.getByText('alle Daten sind gelöscht').waitFor(); });
  await fall('Benutzter Code gilt nicht noch einmal', async () => { const X = await geraet(); await X.goto(links.Mia); await X.getByText('wurde schon benutzt').waitFor(); await X.context().close(); });
  await fall('Übungen kommen an, Fehler werden sichtbar', async () => {
    await eintraege(M, [...uebungen(0, 'vieta', 'Satz von Vieta', 6, 4), ...uebungen(2, 'ergaenzung', 'Quadratische Ergänzung', 5, 2, { h: { muster: true } }), ...uebungen(3, 'parabel', 'Parabeln', 9, 1), ...uebungen(9, 'parabel', 'Parabeln', 4, 0), ...uebungen(1, 'text', 'Textaufgaben zu Parabeln', 2, 0, { fertig: false })]);
    await eintraege(N, [{ i: 'b1', x: 'mathe', u: 'u', t: BOESE, z: Date.now(), d: 60, fertig: true, f: [{ q: BOESE, e: BOESE, r: BOESE }] }, { i: 'b2', x: 'mathe', u: 'u', t: BOESE, z: Date.now(), d: 60, fertig: true, f: [{ q: BOESE, e: BOESE, r: BOESE }] }]);
    await L.reload(); await anmelden(L, PW); await L.getByText('20 Aufgaben').waitFor(); assert.equal(await L.locator('.zeile', { hasText: 'Mia' }).locator('.chip').count(), 2); await bild(L, 'uebersicht');
    await L.click('.zeile:has-text("Mia")'); await L.getByText('4 von 6 mit Fehlern').waitFor(); await L.getByText('eingegeben: −2 und −3').first().waitFor(); assert.equal(await L.locator('.zahlen dd').first().textContent(), '24'); });
  await fall('Schülerseite: Zeitraum, Stunde abhaken und zurücknehmen', async () => {
    await L.click('[data-w="7"]'); await L.getByText('Letzte 7 Tage').waitFor(); assert.equal(await L.locator('.zahlen dd').first().textContent(), '20'); await bild(L, 'schuelerseite');
    await L.click('[data-a=stunde]'); await L.getByText('Stunde heute abgehakt').waitFor(); assert.equal(await L.evaluate(() => document.activeElement.dataset.a), 'stunde'); await L.click('[data-a=stunde]'); await L.getByText('Stunde heute abhaken').waitFor(); });
  await fall('Eingeschleustes HTML bleibt Text', async () => { await L.click('.zurueck'); await L.click('.zeile:has-text("Ben")'); await L.getByText('2 von 2 mit Fehlern').waitFor(); assert.equal(await L.locator('main img').count(), 0); assert.equal(await L.evaluate(() => window.__boese), undefined); });
  await fall('Ohne Netz sammeln, später melden', async () => {
    await M.context().setOffline(true); await eintraege(M, uebungen(0, 'neu', 'Neues Thema', 1, 0)); assert.equal(await M.evaluate(() => LPMelden.zustand()), 'offline'); await M.context().setOffline(false);
    await M.waitForFunction(() => LPMelden.zustand() === 'ok'); await L.click('.zurueck'); await L.click('.zeile:has-text("Mia")'); await L.reload(); await anmelden(L, PW); await L.getByText('Neues Thema').waitFor(); });
  await fall('Sicherung enthält keine Zugangsdaten', async () => { const k = await M.evaluate(() => Object.keys(localStorage).filter((x) => x.startsWith('lernplattform:melden'))); assert.ok(k.length); 
    if (!await M.evaluate(() => !!window.LernplattformSicherung)) await M.addScriptTag({ url: BASIS + 'gemeinsam/sicherung.js' });
    const r = await M.evaluate(async () => { const c = JSON.parse(localStorage['lernplattform:melden']); localStorage['mathe:probe'] = '1'; const d = await LernplattformSicherung.erstellen(), t = d instanceof Blob ? await d.text() : JSON.stringify(d); return { probe: t.includes('mathe:probe'), leck: [c.tok, c.schl, 'lernplattform:melden', 'lernplattform-fortschritt', 'Satz von Vieta'].filter((x) => t.includes(x)) }; });
    assert.deepEqual(r, { probe: true, leck: [] }); });
  await fall('Falsches Passwort, Kopplung eines zweiten Lehrergeräts, Ersatzschlüssel', async () => {
    await L.click('[data-a=sperren]'); await anmelden(L, 'falsch falsch'); await L.getByText('Das Passwort stimmt nicht.').waitFor(); await anmelden(L, PW); await L.click('[data-a=einstellungen]'); await L.click('[data-a=kopplung]'); const code = await L.textContent('dialog .code'); await L.click('dialog [data-a=zu]');
    const Z = await geraet(devices['Pixel 7']); await Z.goto(BASIS + 'schueler/'); await Z.click('[data-a=geraet]'); await Z.fill('[name=code]', code); await anmelden(Z, PW); await Z.locator('.zeile').first().waitFor(); assert.ok(await breit(Z)); await bild(Z, 'uebersicht-handy');
    await Z.click('.zeile:has-text("Mia")'); await Z.getByText('Daran hakt es').waitFor(); assert.ok(await breit(Z)); await bild(Z, 'schuelerseite-handy');
    const E = await geraet(); await E.goto(BASIS + 'schueler/'); await E.click('[data-a=ersatz]'); await E.fill('[name=code]', ersatz.toLowerCase()); await E.fill('[name=pw]', PW + '2'); await E.fill('[name=pw2]', PW + '2'); await E.click('form .haupt'); await E.locator('.zeile').first().waitFor();
    await L.click('[data-a=sperren]'); await anmelden(L, PW); await L.getByText('Das Passwort stimmt nicht.').waitFor(); await anmelden(L, PW + '2'); await L.locator('.zahlen').waitFor(); });
  await fall('Schüler trennt: Daten auf Server und Gerät weg', async () => {
    await N.evaluate(() => LPMelden.oeffnen()); await N.click('[data-m=weg]'); await N.click('[data-m=weg]'); await N.getByText('Die Daten auf dem Server sind gelöscht').waitFor(); assert.equal(zaehl('geraet'), 1); assert.equal(await N.evaluate(() => LPMelden.an()), false);
    assert.equal(await N.evaluate(() => new Promise((ok) => { indexedDB.open('lernplattform-fortschritt').onsuccess = (e) => { e.target.result.transaction('e').objectStore('e').count().onsuccess = (x) => ok(x.target.result); }; })), 0); });
  await fall('Lehrer löscht: Schülergerät hört auf zu melden', async () => {
    await L.click('[data-a=bearbeiten]'); await L.click('[data-a=loeschen]'); await L.click('[data-a=loeschen]'); await L.getByText('alle Daten sind gelöscht').waitFor(); assert.equal(zaehl('geraet'), 0); assert.equal(zaehl('raum'), 1);
    await eintraege(M, uebungen(0, 'x', 'X', 1, 0)); await M.getByText('wurde beendet').waitFor(); assert.equal(await M.evaluate(() => LPMelden.an()), false); });
  await fall('Nach zehn Minuten Ruhe gesperrt', async () => { const [z] = [await geraet()]; await z.clock.install(); await z.goto(BASIS + 'schueler/'); await z.click('[data-a=ersatz]'); await z.fill('[name=code]', ersatz); await z.fill('[name=pw]', PW); await z.fill('[name=pw2]', PW); await z.click('form .haupt'); await z.locator('.zeile').first().waitFor(); await z.clock.runFor(11 * 60e3); await z.getByText('Anmelden').first().waitFor(); });
  await fall('Keine Skriptfehler, keine CSP-Verstöße', async () => assert.deepEqual(fehler, []));
  console.log(n, 'bestanden'); await br.close(); web.close();
})().catch((x) => { console.error(x); process.exit(1); });
