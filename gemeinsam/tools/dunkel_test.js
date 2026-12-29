/* Prüft das dunkle Design von Mathe, Englisch, Krimi und Meine Schüler:
     node gemeinsam/tools/dunkel_test.js      (Server im Repo-Ordner: python3 -m http.server 8765, sonst WURZEL=…)
   Sind die gebauten Stylesheets aktuell, gilt ein Schalter überall, bleibt der Druck hell, stimmt alles nach dem Zurückschalten? */
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright'), WURZEL = process.env.WURZEL || 'http://localhost:8765/';
let fehler = 0; const pruefe = (was, ok) => { if (!ok) fehler++; console.log((ok ? 'ok     ' : 'FEHLER ') + was); };

let aktuell = true; try { execFileSync('node', [fileURLToPath(new URL('dunkel_bauen.js', import.meta.url)), '--pruefen']); } catch { aktuell = false; }
pruefe('dunkel.css ist überall gebaut (sonst: node gemeinsam/tools/dunkel_bauen.js)', aktuell);

const SEITEN = { mathe: 'mathe/', ableiten: 'mathe/apps/ableiten/index.html', wegweiser: 'mathe/apps/wegweiser/index.html', englisch: 'englisch/', krimi: 'krimi/', schueler: 'schueler/', physik: 'physik/', grundschule: 'grundschule/index.html' };
const b = await chromium.launch(), c = await b.newContext({ viewport: { width: 1100, height: 800 }, locale: 'de-DE', serviceWorkers: 'block' });
const S = await Promise.all(Object.entries(SEITEN).map(async ([name, u]) => { const p = await c.newPage(); p.on('pageerror', (e) => pruefe(`${name}: Skriptfehler ${e.message}`, false)); await p.goto(WURZEL + u); await p.waitForTimeout(1500); return [name, p]; }));
const licht = (p) => p.evaluate(() => { const x = document.createElement('canvas').getContext('2d', { willReadFrequently: true }), farbe = (e) => getComputedStyle(e).backgroundColor; let f = farbe(document.body); if (/, 0\)$/.test(f)) f = farbe(document.documentElement); x.fillStyle = '#fff'; x.fillRect(0, 0, 1, 1); x.fillStyle = f; x.fillRect(0, 0, 1, 1); const [r, g, bl] = x.getImageData(0, 0, 1, 1).data; return (r + g + bl) / 765; });
const neu = Object.fromEntries(S), alle = async (ok) => { const falsch = []; for (const [n, p] of S) if (!ok(await licht(p))) falsch.push(n); return falsch.join(', '); };

pruefe('ohne Einstellung ist alles hell ' + await alle((l) => l > .6), !await alle((l) => l > .6));
await neu.krimi.evaluate(() => Dunkel.stell(true)); await neu.krimi.waitForTimeout(800);
const offen = S.filter(([n]) => n != 'grundschule'), dunkel = [];
for (const [n, p] of offen) if (await licht(p) > .3) dunkel.push(n);
pruefe('ein Schalter macht alle offenen Seiten dunkel ' + dunkel, !dunkel.length);
await neu.grundschule.reload(); await neu.grundschule.waitForTimeout(800); pruefe('auch die Grundschule', await licht(neu.grundschule) < .3);
const druck = []; for (const [n, p] of offen) { await p.evaluate(() => dispatchEvent(new Event('beforeprint'))); if (await licht(p) < .6) druck.push(n); await p.evaluate(() => dispatchEvent(new Event('afterprint'))); if (await licht(p) > .3) druck.push(n + ' danach'); }
pruefe('beim Drucken hell, danach wieder dunkel ' + druck, !druck.length);
await neu.englisch.evaluate(() => Dunkel.stell(false)); await neu.englisch.waitForTimeout(800);
const hell = []; for (const [n, p] of offen) if (await licht(p) < .6) hell.push(n);
pruefe('zurückgeschaltet ist alles wieder hell ' + hell, !hell.length);
await b.close(); console.log(fehler ? fehler + ' Fehler' : 'alles in Ordnung'); process.exit(fehler ? 1 : 0);
