/* Spielt jeden Fall im Browser. Vorher im Repo-Ordner: python3 -m http.server 8765 – dann: node krimi/tools/spiel_test.js [Ordner für Bilder] */
const { chromium } = require('playwright'), FAELLE = require('../js/faelle.js'), WURZEL = process.env.WURZEL || 'http://localhost:8765/krimi/', ORDNER = process.argv[2];
let fehler = 0; const pruefe = (was, ok) => { if (!ok) fehler++; console.log((ok ? 'ok     ' : 'FEHLER ') + was); };
(async () => {
  const b = await chromium.launch();
  await Promise.all([['computer', 1280, 900], ['handy', 390, 844, 1], ['tablet', 820, 1180, 1]].map(async ([art, breite, hoehe, handy]) => {
    const c = await b.newContext({ viewport: { width: breite, height: hoehe }, hasTouch: !!handy, isMobile: !!handy, serviceWorkers: 'block', deviceScaleFactor: ORDNER ? 2 : 1 }), p = await c.newPage();
    p.on('pageerror', (e) => pruefe('Skriptfehler ' + e.stack, false)); p.on('console', (m) => m.type() == 'error' && pruefe('Konsole ' + m.text(), false));
    const breit = () => p.evaluate(() => document.documentElement.scrollWidth > innerWidth || [...document.querySelectorAll('.ka,.melde,.spuren,.faelle a')].some((e) => e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 1));
    const bild = (n, o) => ORDNER && p.screenshot({ path: `${ORDNER}/${art}-${n}.png`, ...o }), schlecht = [];
    await p.goto(WURZEL); await p.waitForSelector('.faelle'); await p.evaluate(() => document.fonts.ready); pruefe(art + ': 14 Fälle in der Übersicht, nichts läuft über', await p.locator('.faelle li').count() == FAELLE.length && !await breit()); await bild('start', { fullPage: true });
    for (const f of FAELLE) {
      await p.goto(WURZEL + '#' + f.id); await p.waitForSelector('.fall'); if (await breit()) schlecht.push(f.id + ' läuft über'); await bild(f.id, { fullPage: true });
      for (const w of [...f.personen, '?']) { await p.click(`[data-f="${f.loesung[w]}"]`); if (w == f.personen[1]) { const r = await p.evaluate(() => { const r = document.querySelector('.wahl').getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight; }); if (!r) schlecht.push(f.id + ' Auswahl ragt hinaus'); await bild(f.id + '-wahl'); } await p.click(`.wahl [data-o="${w}"]`); }
      if (!await p.locator('.melde.fertig').count()) schlecht.push(f.id + ' nicht gelöst'); if (await breit()) schlecht.push(f.id + ' Ende läuft über'); await bild(f.id + '-ende');
      const m = await p.evaluate((id) => { const f = KrimiApp.FAELLE.find((x) => x.id == id), d = document.createElement('div'), aus = []; d.style.width = '1123px'; document.body.append(d);
        for (const o of [{}, { sw: 1, loesung: 1 }]) { d.innerHTML = KrimiApp.blatt(f, o); const B = d.firstChild, r = B.getBoundingClientRect(); for (const e of B.querySelectorAll('.li,.re,.auf,.ka,h3,.ka>span,.un,.pl svg,.lo,.sps')) { const q = e.getBoundingClientRect(); if (e.tagName != 'svg' && (e.scrollHeight > e.clientHeight + 2 && getComputedStyle(e).display != 'inline' || e.scrollWidth > e.clientWidth + 2) || q.bottom > r.bottom || q.right > r.right + 1) aus.push(e.className.baseVal ?? (e.className || e.tagName)); }
          const a = B.querySelector('.pl svg').getBoundingClientRect(), u = B.querySelector('.un').getBoundingClientRect(); if (a.bottom > u.top + 4) aus.push('Plan verdeckt Notizplan'); if ([...B.querySelectorAll('.po')].some((e) => e.getBoundingClientRect().height < 60)) aus.push('Bild zu flach'); } d.remove(); return [...new Set(aus)].join(); }, f.id);
      if (m) schlecht.push(f.id + ' Blatt: ' + m);
    }
    pruefe(art + ': alle Fälle gespielt und gelöst ' + schlecht.join('; '), !schlecht.length);
    await p.goto(WURZEL + '#'); await p.waitForSelector('.faelle'); pruefe(art + ': alle als gelöst gemerkt', await p.locator('.gel').count() == FAELLE.length); await c.close();
  }));
  const p = await b.newPage({ viewport: { width: 1280, height: 900 } }); p.on('pageerror', (e) => pruefe('Skriptfehler ' + e.stack, false)); await p.goto(WURZEL + '#kuchen4');
  const melde = () => p.textContent('.melde'), S = (a) => p.evaluate((a) => { const s = KrimiApp.stand().kuchen4; return new Function('s', 'return ' + a)(s); }, a), setze = async (k, o) => { await p.click(`[data-f="${k}"]`); await p.click(`.wahl [data-o="${o}"]`); };
  await setze('0,0', 'ada'); pruefe('Feld antippen, Figur wählen, Auswahl geht zu', await S("s.an.ada=='0,0'") && !await p.isVisible('.wahl')); pruefe('von sich aus keine Kreuze', !await p.locator('.kreuz').count());
  await setze('0,3', 'bruno'); pruefe('gleiche Spalte geht nicht, Auswahl bleibt offen', /Spalte ist schon A/.test(await p.textContent('.wahl')) && await S('!s.an.bruno')); await p.keyboard.press('Escape'); pruefe('Escape schließt', !await p.isVisible('.wahl'));
  await p.click('[data-f="1,1"]'); pruefe('Tisch ist kein Platz', /kein Platz: Tisch/.test(await melde()) && !await p.isVisible('.wahl'));
  await p.click('.hilfe'); pruefe('Hilfe an: Reihe und Spalte ausgestrichen', await p.locator('.kreuz').count() > 3); await p.reload(); await p.waitForSelector('.kreuz'); await p.click('.hilfe'); pruefe('Hilfe aus: alle weg', !await p.locator('.kreuz').count());
  await p.click('[data-t="pruefen"]'); pruefe('Prüfen nennt A', /Noch nicht richtig: A/.test(await melde())); await setze('2,1', 'ada'); pruefe('Figur wandert ins neue Feld', await S("s.an.ada=='2,1'")); await setze('2,1', 'bruno'); pruefe('anderer kommt an ihre Stelle', await S("s.an.bruno=='2,1'&&!s.an.ada")); await setze('2,1', 'leer'); pruefe('Leeren', await S('!s.an.bruno'));
  await p.click('[data-f="1,0"]'); await p.click('.wahl [data-v]'); await p.click('.wahl [data-o="bruno"]'); await p.click('.wahl [data-o="ada"]'); pruefe('Vielleicht: a und b, Auswahl bleibt offen', await S("s.v['1,0']=='AB'") && await p.locator('.vl').count() == 2 && await p.isVisible('.wahl')); if (ORDNER) await p.screenshot({ path: ORDNER + '/vielleicht.png' });
  await p.click('h1'); pruefe('daneben tippen schließt', !await p.isVisible('.wahl')); await setze('3,2', 'x'); await p.reload(); await p.waitForSelector('.vl'); pruefe('nach dem Neuladen alles noch da', await S("s.v['1,0']=='AB'&&s.x[0]=='3,2'") && await p.locator('.kreuz').count() == 1);
  await p.focus('[data-f="0,0"]'); await p.keyboard.press('ArrowRight'); await p.keyboard.press('Enter'); await p.click('.wahl [data-v]'); await p.focus('.wahl [data-o="ada"]'); await p.keyboard.press('Enter'); pruefe('mit der Tastatur gesetzt', await S("s.an.ada=='1,0'&&!s.v['1,0']"));
  await p.click('[data-t="blatt"]'); await p.click('text=Schwarz-Weiß'); pruefe('Blatt in Schwarz-Weiß', await p.locator('#druck .blatt.sw').count() == 1); await p.click('[data-d="zu"]');
  for (const id of ['kuchen4', 'papagei', 'knochen9']) { await p.goto(WURZEL + '#' + id); await p.waitForFunction((t) => document.title.startsWith(t), FAELLE.find((f) => f.id == id).titel); await p.click('[data-t="blatt"]'); const pdf = await p.pdf({ preferCSSPageSize: true, printBackground: true, ...(ORDNER ? { path: `${ORDNER}/${id}.pdf` } : {}) }); pruefe(id + ': Druck ist genau eine Seite', (pdf.toString('latin1').match(/\/Type\s*\/Page\b/g) || []).length == 1); }
  await p.evaluate(() => localStorage.setItem('krimi.v1', '{"kuchen4":{"an":{"ada":"9,9","bruno":5},"x":"q","v":{"0,0":"<b>"}},"limo":null}')); await p.reload(); await p.goto(WURZEL + '#kuchen4'); pruefe('kaputter Speicher schadet nicht', await p.locator('.fall').count() == 1);
  await p.goto(WURZEL + '?von=grundschule'); pruefe('Pfeil zurück nur aus der Lernplattform', await p.getAttribute('#leiste a', 'href') == '../grundschule/');
  for (const [art, breite, hoehe] of [['computer', 1280, 900], ['handy', 390, 844]]) {
    const c = await b.newContext({ viewport: { width: breite, height: hoehe }, deviceScaleFactor: ORDNER ? 2 : 1 }), t = await c.newPage(); t.on('pageerror', (e) => pruefe('Skriptfehler ' + e.stack, false));
    const adr = () => t.$eval('.lpt-url', (e) => e.title), bild = (n) => ORDNER && t.screenshot({ path: `${ORDNER}/${art}-${n}.png` });
    await t.goto(WURZEL); await t.click('[data-teilen]'); await t.waitForSelector('.lpt-qr svg'); pruefe(art + ': Teilen der ganzen Seite mit QR-Code', await adr() == WURZEL); await bild('teilen-seite');
    await t.goto(WURZEL + '#teddy'); await t.waitForSelector('.fall'); pruefe(art + ': Fallwechsel schließt den Dialog', !await t.locator('.lpt-ov').count());
    await t.click('[data-teilen]'); await t.waitForSelector('.lpt-qr svg'); const u = await adr(); pruefe(art + ': im Fall ist dieser Fall gewählt', u == WURZEL + '#teddy'); await bild('teilen-fall');
    await t.click('.lpt-wahl [data-w=""]'); await t.waitForFunction((w) => document.querySelector('.lpt-url').title == w, WURZEL); pruefe(art + ': umschalten auf alle Fälle', true);
    const e = await (await b.newContext()).newPage(); await e.goto(u); await e.waitForSelector('.fall'); pruefe(art + ': geteilter Link öffnet den Fall, ohne Weg in die Lernplattform', await e.textContent('h1') == FAELLE.find((f) => f.id == 'teddy').titel && !await e.locator('a[href*="grundschule"],a[href*="mathe"]').count());
  }
  await b.close(); console.log(fehler ? fehler + ' Fehler' : 'Alles in Ordnung'); process.exit(fehler ? 1 : 0);
})();
