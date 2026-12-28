/* Spielt die Weihnachtskampagne im Browser. Vorher im Repo-Ordner: python3 -m http.server 8765 – dann: node krimi/tools/fest_spiel_test.js [Ordner für Bilder]
   Nur eine Ansicht: ART=handy node krimi/tools/fest_spiel_test.js */
const { chromium } = require('playwright'), WURZEL = process.env.WURZEL || 'http://localhost:8765/krimi/', ORDNER = process.argv[2];
const ANSICHT = { computer: [1280, 800], handy: [390, 664, 1], klein: [375, 553, 1], quer: [750, 340, 1], tablet: [820, 1180, 1] }, GABE = { computer: 'socken', handy: 'buch', klein: 'frei', quer: 'buch', tablet: 'frei' };
let fehler = 0; const pruefe = (was, ok) => { if (!ok) fehler++; console.log((ok ? 'ok     ' : 'FEHLER ') + was); };
(async () => {
  const b = await chromium.launch();
  { // Nichts darf sich dauerhaft bewegen: Das kostet am Handy so viel Speicher, dass das Bild flackert. Hier gilt das in jeder Ansicht.
    let ok = 1; for (const [w, h, m] of [[412, 839, 1], [1280, 800, 0]]) { const c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: !!m, isMobile: !!m, deviceScaleFactor: m ? 2.6 : 1, serviceWorkers: 'block' }), p = await c.newPage(), still = async () => { await p.waitForSelector('svg.szene'); await p.waitForTimeout(900); return p.evaluate(() => !document.getAnimations().some((a) => a.playState == 'running' && a.effect.getComputedTiming().iterations == Infinity) && !document.querySelector('animate,animateTransform,animateMotion')); };
      for (const [adresse, schritte] of [['#fest', 0], ['#fest1-vor', 17]]) { await p.goto(WURZEL + adresse); ok &= await still(); for (let i = 0; i < schritte; i++) { if (await p.locator('[data-g]').count()) await p.click('[data-g]'); await p.click('[data-n="hin"]'); ok &= await still(); } } await c.close(); }
    pruefe('Bilder stehen nach dem Einblenden still', ok);
  }
  await Promise.all(Object.entries(ANSICHT).filter(([a]) => !process.env.ART || a == process.env.ART).map(async ([art, [breite, hoehe, handy]]) => {
    const c = await b.newContext({ viewport: { width: breite, height: hoehe }, hasTouch: !!handy, isMobile: !!handy, serviceWorkers: 'block', reducedMotion: 'reduce', deviceScaleFactor: ORDNER ? 2 : 1 }), p = await c.newPage(), schlecht = [];
    p.setDefaultTimeout(15000); p.on('pageerror', (e) => schlecht.push('Skriptfehler ' + e.stack)); p.on('console', (m) => m.type() == 'error' && schlecht.push('Konsole ' + m.text()));
    let nr = 0; const bild = (n, o) => ORDNER && p.screenshot({ path: `${ORDNER}/${art}-${String(nr++).padStart(3, '0')}-${n}.png`, ...o }), wo = () => p.evaluate(() => location.hash);
    await p.goto(WURZEL + '#fest3-nach'); await p.waitForSelector('.nhub'); pruefe(art + ': ohne Lösung kommt man nicht in spätere Fälle, nichts ist verraten', await p.locator('.fmarke.zu').count() == 9 && await wo() == '#fest' && !/Dienstraum|Nach Mitternacht|Nordstation, wie/.test(await p.textContent('.nhub')));
    const FAELLE = await p.evaluate(() => KrimiFest.FAELLE), REIHE = await p.evaluate(() => Object.fromEntries(Object.entries(FEST.faelle).map(([k, f]) => [k, { vor: f.vor, nach: f.nach }]).map(([k, f]) => [k, [...f.vor, ...f.nach].filter((s) => s.reihe).flatMap((s) => s.reihe.map((r) => r.wer))])));
    await p.goto(WURZEL + '#'); await p.waitForSelector('.fbanner'); await p.evaluate(() => document.fonts.ready); await bild('start'); await p.click('.fbanner'); await p.waitForSelector('.nhub'); await bild('fest', { fullPage: true }); await p.click('.nlos .nknopf');
    const szene = async (n) => {
      await p.waitForSelector('.nszene'); const h = await wo(); let gesagt = '';
      for (let i = 0; i < 60 && await wo() == h; i++) {
        const sieh = async (mehr = '') => { const m = await p.evaluate(() => { const t = document.querySelector('.ntext'), f = document.querySelector('.nfuss').getBoundingClientRect(), aus = []; if (document.documentElement.scrollWidth > innerWidth) aus.push('zu breit'); if (f.bottom > innerHeight + 1) aus.push('Knöpfe nicht im Bild'); if (t.scrollHeight > t.clientHeight + 2) aus.push(`Text passt nicht (${t.scrollHeight - t.clientHeight})`); if (/undefined|null/.test(t.textContent)) aus.push('undefined'); return aus.join(', '); }); if (m) schlecht.push(`${n} Schritt ${i}${mehr}: ${m}`); await bild(`${n}-${i}${mehr}`); };
        await sieh(); gesagt += await p.textContent('.ntext');
        const zahl = (s) => p.locator(s).count(), auf = () => p.isEnabled('[data-n="hin"]');
        if (await zahl('[data-g]') || await zahl('[data-a]') || await zahl('[data-p]') || await zahl('[data-k]')) {
          if (!await zahl('[data-g].ok') && await auf()) schlecht.push(`${n} Schritt ${i}: Weiter geht ohne Antwort`);
          if (await zahl('[data-g]')) await p.click(`[data-g="${GABE[art]}"]`);
          for (let k = 0, l = await zahl('[data-a]'); k < l && !await auf(); k++) { await p.click(`[data-a="${k}"]`); await sieh('-antwort' + k); }
          if (await zahl('[data-p]')) for (const w of REIHE[n.split('-')[0]]) { const falsch = await p.locator(`[data-p]:not([data-p="${w}"])`).first(); await falsch.click(); if (!await p.textContent('.nant')) schlecht.push(`${n} Schritt ${i}: kein Hinweis bei falscher Antwort`); await p.click(`[data-p="${w}"]`); await sieh('-' + w); }
          for (let k = 0, l = await zahl('[data-k]'); k < l; k++) { await p.click(`[data-k="${k}"]`); await sieh('-paket' + k); }
        }
        if (await zahl('[data-e]')) { await p.click('[data-e]'); await sieh('-auf'); }
        await p.click('[data-n="hin"]');
      } return gesagt;
    };
    for (const f of FAELLE) {
      await szene(f.id + '-vor'); await p.waitForSelector('.fall'); if (await wo() != '#' + f.id) schlecht.push(f.id + ' falsche Adresse'); if (await p.evaluate(() => document.documentElement.scrollWidth > innerWidth)) schlecht.push(f.id + ' läuft über'); await bild(f.id);
      const zu = p.locator('#beispiel[open] [data-b=zu]'); if (await zu.count()) await zu.click();
      if (f.jetzt && /\b(war|stand|waren)\b/.test(await p.evaluate(() => [...document.querySelectorAll('.auf,.spuren,.melde')].map((e) => e.textContent).join(' ')))) schlecht.push(f.id + ' steht nicht in der Gegenwart');
      for (const w of [...f.personen, '?']) { if (await p.locator('.melde.fertig').count()) break; await p.click(`[data-f="${f.loesung[w]}"]`); await p.click(`.wahl [data-o="${w}"]`); }
      const e = await p.textContent('.melde.fertig'); if (/war’s|undefined/.test(e)) schlecht.push(f.id + ' Schluss: ' + e); if (await p.evaluate(() => { const m = document.querySelector('.melde').getBoundingClientRect(), w = document.querySelector('.weiter').getBoundingClientRect(); return document.body.classList.contains('app') && (m.top < 0 || w.bottom > innerHeight || document.querySelector('.melde').scrollHeight > document.querySelector('.melde').clientHeight + 2); })) schlecht.push(f.id + ' Schluss nicht im Bild'); await bild(f.id + '-ende');
      if (f.id == 'fest5') { await p.goto(WURZEL + '?neu#fest'); await p.waitForSelector('.nhub'); if (!/Fall 5 ist gelöst/.test(await p.textContent('.nlos'))) schlecht.push('Stand nach dem Neuladen'); await bild('fest-mitte', { fullPage: true }); await p.click('.nlos .nknopf'); } else await p.click('.melde .weiter');
      const g = await szene(f.id + '-nach'); if (f.id == 'fest10' && !{ socken: /Dicke Socken/, buch: /liest euch vor/, frei: /freier Tag/ }[GABE[art]].test(g)) schlecht.push('Schluss passt nicht zum gewählten Geschenk');
    }
    await p.waitForSelector('.nhub'); await bild('fest-ende', { fullPage: true }); pruefe(art + ': zehn Fälle durchgespielt ' + schlecht.join('; '), !schlecht.length);
    if (art == 'computer') {
      await p.goto(WURZEL + '#fest7'); await p.waitForSelector('.fall'); await p.click('.melde [data-t="neu"]'); pruefe('ein Fall lässt sich noch einmal spielen', !await p.locator('.melde.fertig').count());
      await p.goto(WURZEL + '#fest'); await p.waitForSelector('.nhub'); await p.click('[data-neu]'); pruefe('von vorn erst nach Nachfrage', await p.locator('.fmarke.gel').count() > 0); await p.click('[data-neu]'); pruefe('von vorn: alles wieder leer', await p.locator('.fmarke.zu').count() == 9 && await p.evaluate(() => !KrimiApp.stand().fest1));
      await p.goto(WURZEL + '#nacht'); await p.waitForSelector('.nhub'); pruefe('die erste Kampagne sieht aus wie immer', await p.evaluate(() => document.body.classList.contains('nachtseite') && !document.body.classList.contains('festseite')));
      await p.goto(WURZEL + '#kuchen4'); await p.waitForSelector('.fall'); pruefe('gewöhnliche Fälle sehen aus wie immer', !await p.evaluate(() => /fest(seite|spiel)|nacht/.test(document.body.className)) && /Alle Fälle/.test(await p.textContent('#leiste')));
    }
    await c.close();
  }));
  await b.close(); console.log(fehler ? fehler + ' Fehler' : 'alles in Ordnung'); process.exit(fehler ? 1 : 0);
})();
