/* Als App installieren: Welches Manifest, Symbol und welcher Name gilt auf welcher Seite? Alle Fächer frei → Lernplattform (Gipfel),
   Gerät nur für ein Fach oder Einzelwerkzeug → das Fach selbst.
   Aufruf im Repo: python3 -m http.server 8765, dann  node gemeinsam/tools/installieren_test.cjs */
const { chromium } = require('playwright');
const U = (process.env.URL || 'http://localhost:8765') + '/';
const NAMEN = { mathe: 'Mathe', englisch: 'Englisch', physik: 'Physik', biologie: 'Biologie', chemie: 'Chemie', grundschule: 'Grundschule' };
let fehler = 0;
const ok = (b, t) => { console.log((b ? 'ok     ' : 'FEHLER ') + t); if (!b) fehler++; };
(async () => {
  const br = await chromium.launch();
  const seite = async (ziel, speicher = {}) => {
    const c = await br.newContext({ viewport: { width: 390, height: 800 }, serviceWorkers: 'block' });
    await c.addInitScript((s) => { try { if (!localStorage.getItem('_da')) { localStorage.setItem('_da', 1); for (const k in s) localStorage.setItem(k, s[k]); } } catch { /* about:blank */ } }, speicher);
    const p = await c.newPage(); p.cdp = await c.newCDPSession(p);
    await p.goto(U + ziel); await p.waitForFunction(() => window.LernplattformFachwahl); await p.waitForTimeout(700);
    return p;
  };
  const stand = async (p) => {
    const m = await p.cdp.send('Page.getAppManifest'), d = JSON.parse(m.data || '{}'), id = await p.cdp.send('Page.getAppId');
    const inst = (await p.cdp.send('Page.getInstallabilityErrors')).installabilityErrors.map((x) => x.errorId).filter((x) => x !== 'in-incognito');
    const icon = await p.evaluate(() => document.querySelector('link[rel="apple-touch-icon"]').href);
    const laedt = await p.evaluate(async (l) => (await Promise.all(l.map((u) => fetch(u).then((r) => r.ok)))).every(Boolean), [icon, ...d.icons.map((i) => new URL(i.src, m.url).href)]);
    return { name: d.name, url: m.url, id: m.manifest?.id || id.appId, errors: [...m.errors, ...inst], icon, laedt, titel: await p.evaluate(() => document.querySelector('meta[name="apple-mobile-web-app-title"]').content) };
  };
  const ganz = (s, t) => ok(s.name === 'Lernplattform' && s.titel === 'Lernplattform' && s.icon === U + 'icons/app-180.png' && s.laedt && !s.errors.length, `${t}: Lernplattform mit Gipfel ${JSON.stringify([s.name, s.titel, s.icon, s.id, s.errors])}`);
  const nurFach = (s, f, t) => ok(s.name === NAMEN[f] && s.titel === NAMEN[f] && s.icon.startsWith(U + f + '/') && s.laedt && !s.errors.length, `${t}: ${NAMEN[f]} mit eigenem Symbol ${JSON.stringify([s.name, s.titel, s.icon, s.id, s.errors])}`);
  let idGanz, idFach;
  await Promise.all(Object.keys(NAMEN).map(async (f) => {
    let p = await seite(f + '/'); let s = await stand(p); idGanz = s.id; ganz(s, f + ', alles frei'); await p.context().close();
    p = await seite(f + '/', { 'lernplattform:nur': f }); s = await stand(p); idFach = s.id; nurFach(s, f, f + ', nur dieses Fach'); await p.context().close();
  }));
  ok(idGanz !== idFach, 'Lernplattform gilt als eigene App, nicht als neue Fassung eines Fachs: ' + idGanz + ' / ' + idFach);
  let p = await seite('grundschule/?nur=grundschule'); nurFach(await stand(p), 'grundschule', 'geteilter Link ?nur=');
  await p.evaluate(() => { localStorage.removeItem('lernplattform:nur'); dispatchEvent(new Event('lernplattform-sperre')); }); await p.waitForTimeout(500);
  ganz(await stand(p), 'danach freigeschaltet, ohne Neuladen'); await p.context().close();
  p = await seite('grundschule/?tafel'); nurFach(await stand(p), 'grundschule', 'geteiltes Tafeltool auf fremdem Gerät'); await p.context().close();
  p = await seite('grundschule/?tafel', { 'lernplattform:fach': 'grundschule' }); ganz(await stand(p), 'Tafel auf eigenem Gerät'); await p.context().close();
  await br.close(); console.log(fehler ? fehler + ' Fehler' : 'alles gut'); process.exit(fehler ? 1 : 0);
})();
