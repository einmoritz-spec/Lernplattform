/* Spielt die ganze Kampagne im Browser. Vorher im Repo-Ordner: python3 -m http.server 8765 – dann: node krimi/tools/nacht_spiel_test.js [Ordner für Bilder]
   Nur eine Ansicht: ART=handy node krimi/tools/nacht_spiel_test.js */
const { chromium } = require('playwright'), FAELLE = require('../js/nacht-faelle.js'), WURZEL = process.env.WURZEL || 'http://localhost:8765/krimi/', ORDNER = process.argv[2];
const ANSICHT = { computer: [1280, 800], handy: [390, 664, 1], klein: [375, 553, 1], quer: [750, 340, 1], tablet: [820, 1180, 1] };
let fehler = 0; const pruefe = (was, ok) => { if (!ok) fehler++; console.log((ok ? 'ok     ' : 'FEHLER ') + was); };
(async () => {
  const b = await chromium.launch();
  { // Dauernd bewegte Bildteile brauchen am Handy zu viel Speicher, dann flackert das Bild. Dort muss nach dem Einblenden alles still sein.
    const c = await b.newContext({ viewport: { width: 412, height: 839 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2.6, serviceWorkers: 'block' }), p = await c.newPage(), still = async () => { await p.waitForSelector('svg.szene'); await p.waitForTimeout(900); return p.evaluate(() => !document.getAnimations().some((a) => a.playState == 'running') && ![...document.querySelectorAll('.nbild')].some((e) => getComputedStyle(e).filter != 'none')); };
    let ok = 1; for (const [adresse, schritte] of [['#nacht', 0], ['#nacht1-vor', 7]]) { await p.goto(WURZEL + adresse); ok &= await still(); for (let i = 0; i < schritte; i++) { await p.click('[data-n="hin"]'); ok &= await still(); } } pruefe('Handy: Bilder stehen nach dem Einblenden still', ok); await c.close();
  }
  await Promise.all(Object.entries(ANSICHT).filter(([a]) => !process.env.ART || a == process.env.ART).map(async ([art, [breite, hoehe, handy]]) => {
    const c = await b.newContext({ viewport: { width: breite, height: hoehe }, hasTouch: !!handy, isMobile: !!handy, serviceWorkers: 'block', reducedMotion: 'reduce', deviceScaleFactor: ORDNER ? 2 : 1 }), p = await c.newPage(), schlecht = [];
    p.on('pageerror', (e) => schlecht.push('Skriptfehler ' + e.stack)); p.on('console', (m) => m.type() == 'error' && schlecht.push('Konsole ' + m.text()));
    let nr = 0; const bild = (n, o) => ORDNER && p.screenshot({ path: `${ORDNER}/${art}-${String(nr++).padStart(3, '0')}-${n}.png`, ...o }), wo = () => p.evaluate(() => location.hash);
    await p.goto(WURZEL + '#nacht3-nach'); await p.waitForSelector('.nhub'); pruefe(art + ': ohne Lösung kommt man nicht in spätere Fälle', await p.locator('.nfall.zu').count() == 9 && await wo() == '#nacht' && !/Alma war|Noch einmal sieben/.test(await p.textContent('.nhub')));
    await p.goto(WURZEL + '#'); await p.waitForSelector('.nbanner'); await p.evaluate(() => document.fonts.ready); await bild('start'); await p.click('.nbanner[href="#nacht"]'); await p.waitForSelector('.nhub'); await bild('nacht', { fullPage: true }); await p.click('.nlos .nknopf');
    const szene = async (n) => {
      await p.waitForSelector('.nszene'); const h = await wo();
      for (let i = 0; i < 40 && await wo() == h; i++) {
        const m = await p.evaluate(() => { const t = document.querySelector('.ntext'), f = document.querySelector('.nfuss').getBoundingClientRect(), aus = []; if (document.documentElement.scrollWidth > innerWidth) aus.push('zu breit'); if (f.bottom > innerHeight + 1) aus.push('Knöpfe nicht im Bild'); if (!t.querySelector('.nq,.nkram,.nurkunde,.nwahl') && t.scrollHeight > t.clientHeight + 2) aus.push('Text passt nicht'); if (/undefined|null/.test(t.textContent)) aus.push('undefined'); return aus.join(', '); }); if (m) schlecht.push(`${n} Schritt ${i}: ${m}`); await bild(`${n}-${i}`);
        const antworten = await p.locator('[data-a]').count(), karten = await p.locator('[data-k]').count();
        if (antworten || karten) { if (await p.isEnabled('[data-n="hin"]')) schlecht.push(`${n} Schritt ${i}: Weiter geht ohne Antwort`); for (let k = 0; k < antworten && !await p.isEnabled('[data-n="hin"]'); k++) await p.click(`[data-a="${k}"]`); for (let k = 0; k < karten; k++) await p.click(`[data-k="${k}"]`); await bild(`${n}-${i}-richtig`); }
        await p.click('[data-n="hin"]');
      }
    };
    for (const f of FAELLE) {
      await szene(f.id + '-vor'); await p.waitForSelector('.fall'); if (await wo() != '#' + f.id) schlecht.push(f.id + ' falsche Adresse'); if (await p.evaluate(() => document.documentElement.scrollWidth > innerWidth)) schlecht.push(f.id + ' läuft über'); await bild(f.id);
      if (f.jetzt && /\b(war|stand|waren)\b/.test(await p.evaluate(() => [...document.querySelectorAll('.auf,.spuren,.melde')].map((e) => e.textContent).join(' ')))) schlecht.push(f.id + ' steht nicht in der Gegenwart');
      for (const w of [...f.personen, '?']) { await p.click(`[data-f="${f.loesung[w]}"]`); await p.click(`.wahl [data-o="${w}"]`); }
      const e = await p.textContent('.melde.fertig'); if (/war’s|undefined/.test(e)) schlecht.push(f.id + ' Schluss: ' + e); if (await p.evaluate(() => { const m = document.querySelector('.melde').getBoundingClientRect(), w = document.querySelector('.weiter').getBoundingClientRect(); return document.body.classList.contains('app') && (m.top < 0 || w.bottom > innerHeight); })) schlecht.push(f.id + ' Schluss nicht im Bild'); await bild(f.id + '-ende');
      if (f.id == 'nacht5') { await p.goto(WURZEL + '?neu#nacht'); await p.waitForSelector('.nhub'); if (!/Fall 5 ist gelöst/.test(await p.textContent('.nlos'))) schlecht.push('Stand nach dem Neuladen'); await bild('nacht-mitte', { fullPage: true }); await p.click('.nlos .nknopf'); } else await p.click('.melde .weiter');
      await szene(f.id + '-nach');
    }
    await p.waitForSelector('.nhub'); await bild('nacht-ende', { fullPage: true }); pruefe(art + ': zehn Fälle durchgespielt ' + schlecht.join('; '), !schlecht.length);
    if (art == 'computer') {
      await p.goto(WURZEL + '#nacht7'); await p.waitForSelector('.fall'); await p.click('.melde [data-t="neu"]'); pruefe('ein Fall lässt sich noch einmal spielen, die späteren bleiben offen genug', !await p.locator('.melde.fertig').count());
      await p.goto(WURZEL + '#nacht'); await p.waitForSelector('.nhub'); await p.click('[data-neu]'); pruefe('von vorn erst nach Nachfrage', await p.locator('.nfall.gel').count() > 0); await p.click('[data-neu]'); pruefe('von vorn: alles wieder dunkel', await p.locator('.nfall.zu').count() == 9 && await p.evaluate(() => !KrimiApp.stand().nacht1));
      await p.goto(WURZEL + '#kuchen4'); await p.waitForSelector('.fall'); pruefe('gewöhnliche Fälle sehen aus wie immer', !await p.evaluate(() => document.body.classList.contains('nachtspiel')) && /Alle Fälle/.test(await p.textContent('#leiste')));
    }
    await c.close();
  }));
  await b.close(); console.log(fehler ? fehler + ' Fehler' : 'alles in Ordnung'); process.exit(fehler ? 1 : 0);
})();
