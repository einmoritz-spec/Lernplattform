// Eingaben aus Links werden streng geprüft.  Aufruf:  node tools/links_pruefen.mjs
// Erst die reinen Prüffunktionen; ist Playwright installiert, zusätzlich im Browser (eigener kleiner Server).
import { readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { deflateRawSync } from 'node:zlib';
import { extname } from 'node:path';

const code = o => deflateRawSync(Buffer.from(typeof o === 'string' ? o : JSON.stringify(o))).toString('base64url');
const E = await import('data:text/javascript,' + encodeURIComponent(readFileSync(new URL('../js/write/eingaben.js', import.meta.url), 'utf8')));
let fehler = 0;
const ok = (bed, text) => { if(!bed){ fehler++; console.log('✗ ' + text); } };
const wirft = async (f, text) => { try { await f(); ok(false, text); } catch {} };

const X = '"><img src=x onerror="window.__lief=1">';
const tx = 'I has a dog. Müller 🎉 likes it.';
const boese = JSON.parse(`{"__proto__": {"gemein": 1}, "constructor": 2}`);

// ---------- Rückmeldung
const fbRoh = { v: 1, id: 't1', ti: X, ta: X, tx, c: X, d: 1700000000000, extra: X,
  m: [[0, 1, X, X, X, X], [2, 5, 'grammatik', 'have', 'ok', '__proto__'], ['0', 3], [-1, 2], [4, 9999, 'constructor', 5, {}, []], null, 7] };
const fb = E.cleanFeedback(await E.unpack(code(fbRoh)));
ok(!('extra' in fb), 'unbekannte Felder werden verworfen');
ok(fb.m.length === 3, 'nur Anmerkungen mit gültigen Stellen');
ok(fb.m.every(m => E.CATS.includes(m.c) && m.e <= tx.length), 'nur erlaubte Arten und Stellen im Text');
ok(fb.m[1].r === '' && fb.m[2].fix === '' && fb.m[2].note === '', 'falsche Typen werden geleert');
for(const roh of [null, [], 'x', { v: 2 }, { v: 1, id: 1, tx, m: [] }, { v: 1, id: 'a', tx: {}, m: [] }, { v: 1, id: 'a', tx, m: 'x' }])
  await wirft(() => E.cleanFeedback(roh), 'Rückmeldung abgelehnt: ' + JSON.stringify(roh));
await wirft(() => E.unpack('%%%'), 'kaputter Code');
await wirft(() => E.unpack(code('x'.repeat(5e6))), 'zu großer Inhalt');

// ---------- Korrektur (alte Links ohne Namen gehen weiter)
const alt = E.cleanSubmission(await E.unpack(code({ v: 1, id: 'schreiben/a/b/0', ti: 'Titel', ta: 'Task', tx, d: 1700000000000 })));
ok(alt.tx === tx && alt.ti === 'Titel' && alt.n === '', 'alter Korrektur-Link unverändert');
ok(E.cleanSubmission({ v: 1, id: 'a', tx, n: 'x'.repeat(500) }).n.length === 40, 'Name gekürzt');
const altFb = E.cleanFeedback({ v: 1, id: 'a', ti: 'T', ta: '', tx, m: [[2, 5, 'zeichen', 'have', 'Hinweis', 'lt-its oder it\'s?']], c: 'Gut', d: 1 });
ok(altFb.m[0].r === 'lt-its oder it\'s?' && altFb.m[0].fix === 'have' && altFb.c === 'Gut', 'alte Rückmeldung unverändert');

// ---------- Lernstand
const lsRoh = { v: 1, p: { 'a/b/0': [3, 5, 1], x: [X, X, 'ja'], y: 'z', ...boese }, w: [['dog', 'Hund', 'Quelle'], ['go', 'gehen', '', 'went', 'gone'], [1, 2], 'x', ['constructor', 'Konstrukteur', '']],
  l: { dog: X, cat: 9 }, d: { dog: 'Hund', bad: { a: 1 } }, s: { r: X }, k: X, x: ['a/b', 5, '__proto__'], b: { r: [{ t: 1, ok: X, bad: 2, parts: X }] },
  m: [{ k: 's:x', f: 's', it: { sentence: 'I ___.', answers: ['go', {}] } }, { k: 'm:q', f: 'm', it: { question: 'q', options: ['a', 'b'], correctIndex: X } }, { k: 'z', f: X, it: {} }] };
const ls = E.cleanTransfer(await E.unpack(code(lsRoh)));
ok(ls.p['a/b/0'][0] === 3 && ls.p.x[0] === 0 && !('y' in ls.p) && !Object.hasOwn(ls.p, '__proto__') && !Object.hasOwn(ls.p, 'constructor'), 'Fortschritt: nur Zahlen, keine Sonderschlüssel');
ok(({}).gemein === undefined && ls.p.gemein === undefined, 'keine Prototyp-Änderung');
ok(ls.w.length === 3 && ls.w[1][3] === 'went' && ls.w[2][0] === 'constructor', 'Wörter');
ok(ls.l.dog === 1 && ls.l.cat === 5 && !('bad' in ls.d) && ls.s.r === 0 && ls.k === null, 'Fächer, Wörterbuch, Rekorde, Klasse');
ok(ls.x.join() === 'a/b' && ls.b.r[0].ok === 0 && ls.b.r[0].parts === null && ls.m.length === 1 && ls.m[0].it.answers.join() === 'go', 'Haken, Blitz-Statistik, Fehlerliste');

// ---------- schon gespeicherte Texte
const gesp = E.cleanEntries([{ id: 'a', href: 'javascript:alert(1)', title: 5, mehr: 1, text: tx,
  versions: [{ t: 1, words: X, errs: X, rules: boese }], feedback: [{ t: 1, text: tx, marks: [{ s: 0, e: 1, c: X }] }] }, 'x', null]);
ok(gesp.length === 1 && gesp[0].href === '' && gesp[0].title === '' && gesp[0].mehr === 1 && gesp[0].text === tx, 'Eintrag bereinigt, nichts verloren');
ok(gesp[0].versions[0].words === 0 && gesp[0].feedback[0].marks[0].c === 'grammatik', 'Version und Anmerkung bereinigt');

// ---------- im Browser: präparierte Links öffnen, nichts darf ausgeführt werden
let pw = null;
try { const m = await import('playwright'); pw = m.chromium || m.default.chromium; }
catch { try { const { createRequire } = await import('node:module'); pw = createRequire(import.meta.url)('playwright').chromium; } catch {} }
if(pw){
  const root = new URL('../../', import.meta.url);
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml' };
  const server = createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]); if(p.endsWith('/')) p += 'index.html';
    try { const body = readFileSync(new URL('.' + p, root)); res.writeHead(200, { 'content-type': TYPES[extname(p)] || 'application/octet-stream' }); res.end(body); }
    catch { res.writeHead(404); res.end(); }
  });
  await new Promise(r => server.listen(0, r));
  const base = `http://localhost:${server.address().port}/englisch/`;
  const browser = await pw.launch();
  const page = await (await browser.newContext({ serviceWorkers: 'block' })).newPage();
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  const geh = async h => { await page.goto(base + h); await page.waitForTimeout(900); };
  const sauber = async wo => ok(await page.evaluate(() => !window.__lief && !document.querySelector('#main img[src="x"], #overlay img[src="x"]')), 'nichts ausgeführt: ' + wo);
  await geh('#/rueckmeldung/' + code(fbRoh)); await sauber('Rückmeldung');
  await geh('#/schreibheft'); await sauber('Schreibheft');
  await geh('#/korrektur/' + code({ v: 1, id: X, ti: X, ta: X, tx: X + ' ' + tx, n: X, d: X })); await sauber('Korrektur');
  await page.locator('[data-auto]').click(); await sauber('Korrektur, vormarkiert');
  await geh('#/uebertragen/' + code({ ...lsRoh, w: [[X, X, X, X, X]], x: [X], k: X })); await sauber('Übertragen');
  await page.locator('[data-merge]').click(); await page.waitForTimeout(400);
  for(const h of ['#/', '#/wortliste', '#/karteikarten', '#/statistik', '#/verbformen', '#/training/wiederholen/meine-fehler']){ await geh(h); await sauber(h); }
  // schon gespeicherte Daten
  await page.evaluate(x => localStorage.setItem('lae.texts', JSON.stringify([{ id: 'alt', title: x, task: x, text: x, href: 'javascript:window.__lief=1', updated: 1, created: 1,
    versions: [{ t: 1, text: x, words: x, errs: x, rules: { [x]: 1 } }], feedback: [{ t: 2, text: x, comment: x, marks: [{ s: 0, e: 2, c: x, fix: x, note: x, r: x }] }] }])), X);
  await geh('#/schreibheft'); await sauber('gespeicherte Texte');
  await geh('#/schreibheft/alt'); await sauber('gespeicherter Text');
  ok(await page.evaluate(() => !document.querySelector('a[href^="javascript:"]')), 'keine javascript:-Adresse');
  ok(!errs.length, 'keine Seitenfehler: ' + errs.join(' | '));
  await browser.close(); server.close();
} else console.log('(Playwright nicht gefunden – nur die Funktionsprüfung)');

console.log(fehler ? `${fehler} Fehler` : `✓ Eingaben aus Links: alles in Ordnung${pw ? ' (mit Browser)' : ''}`);
process.exit(fehler ? 1 : 0);
