/* Offline-Vorrat von Englisch (sw.js, englischVorladen): Beim ersten Besuch kommt alles, danach nur noch, was sich geändert hat, und ohne Netz geht es auf.
   Eigener Server mit einer gemeinsamen Last-Modified-Zeit wie GitHub Pages.  Aufruf: node gemeinsam/tools/englisch_vorrat_test.cjs */
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), crypto = require('crypto'), WURZEL = path.join(__dirname, '../..');
const ART = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };
let schlecht = 0; const ok = (n, b, x = '') => { if (!b) schlecht++; console.log(b ? 'ok' : 'FEHLER', n, b ? '' : JSON.stringify(x)); };
let stand = Date.parse('2026-12-01T10:00:00Z'), log = []; const neu = {};
const server = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  log.push(p); let b; try { b = neu[p] || fs.readFileSync(path.join(WURZEL, p)); } catch { r.writeHead(404); return r.end(); }
  const e = `"${stand.toString(16)}-${b.length.toString(16)}"`, k = { 'content-type': ART[path.extname(p)] || 'application/octet-stream', etag: e, 'last-modified': new Date(stand).toUTCString(), 'cache-control': 'max-age=600' };
  if (q.headers['if-none-match'] === e) { r.writeHead(304, k); return r.end(); }
  r.writeHead(200, k); r.end(b);
});
(async () => {
  await new Promise((l) => server.listen(0, l));
  const U = `http://localhost:${server.address().port}/englisch/`, b = await chromium.launch({ args: ['--host-resolver-rules=MAP api.github.com 127.0.0.1:1'] }), c = await b.newContext();
  const LISTE = JSON.parse(fs.readFileSync(path.join(WURZEL, 'englisch/data/dateien.json'))), anzahl = LISTE.app.length + LISTE.files.length, inhalte = () => log.filter((p) => p.startsWith('/englisch/data/'));
  const auf = async () => { const p = await c.newPage(); p.fehler = []; p.on('pageerror', (e) => p.fehler.push(e.message)); await p.goto(U); await p.waitForSelector('#main :is(a,button)', { timeout: 20000 }); return p; };
  const fassung = (p) => p.evaluate(async () => (await (await caches.open('lernplattform-englisch')).match(new URL('../__englisch/stand', location.href).href))?.text());
  const vollstaendig = async (p, v) => { for (let i = 0; i < 120; i++) { if (await fassung(p) === v) return; await p.waitForTimeout(300); } throw new Error('Vorrat wird nicht vollständig: ' + v); };
  const text = (p, d) => p.evaluate(async (d) => (await (await caches.open('lernplattform-englisch')).match(d)).text(), d);

  let p = await auf(); await vollstaendig(p, LISTE.version); ok('erster Besuch: alles gespeichert', await p.evaluate(async () => (await (await caches.open('lernplattform-englisch')).keys()).length) >= anzahl); ok('ohne Fehler', !p.fehler.length, p.fehler); await p.close();
  p = await auf(); await p.waitForTimeout(2500); await p.close();
  log = []; p = await auf(); await p.waitForTimeout(3000); ok('erneut öffnen: nur noch wenige Anfragen', log.length < 80 && inhalte().length < 10, [log.length, inhalte().length]); await p.close();

  /* Veröffentlichung: eine Datei ist neu */
  const datei = LISTE.files.filter((f) => f.endsWith('.json') && !/^(manifest|suche|dateien)/.test(f))[40], voll = '/englisch/data/' + datei, sha = (x) => crypto.createHash('sha1').update(x).digest('hex').slice(0, 8);
  neu[voll] = Buffer.concat([fs.readFileSync(path.join(WURZEL, voll)), Buffer.from('\n ')]);
  neu['/englisch/data/dateien.json'] = Buffer.from(JSON.stringify({ ...LISTE, version: 'neuefassun', sha: { ...LISTE.sha, ['data/' + datei]: sha(neu[voll]) } })); stand += 36e5;
  log = []; p = await auf(); await vollstaendig(p, 'neuefassun'); ok('nach einer Veröffentlichung kommt von den Inhalten nur das Geänderte', log.includes(voll) && inhalte().length < 12, inhalte());
  ok('die neue Fassung liegt im Speicher', (await text(p, 'data/' + datei)).endsWith('\n ')); await p.close();

  /* Der Server liefert noch die alte Datei, die Liste ist schon neu: nicht als vollständig merken, beim nächsten Öffnen nachholen */
  const spaeter = Buffer.concat([neu[voll], Buffer.from(' ')]); neu['/englisch/data/dateien.json'] = Buffer.from(JSON.stringify({ ...LISTE, version: 'dritte', sha: { ...LISTE.sha, ['data/' + datei]: sha(spaeter) } })); stand += 36e5;
  p = await auf(); await p.waitForTimeout(5000); ok('halbe Veröffentlichung gilt nicht als vollständig', await fassung(p) !== 'dritte'); await p.close();
  neu[voll] = spaeter; p = await auf(); await vollstaendig(p, 'dritte'); ok('beim nächsten Öffnen kommt der Rest', (await text(p, 'data/' + datei)).endsWith('\n  '));
  await c.setOffline(true); await p.reload(); await p.waitForSelector('#main :is(a,button)', { timeout: 20000 }); ok('ohne Netz geht Englisch auf', true); ok('ohne Fehler', !p.fehler.length, p.fehler);
  await b.close(); server.close(); console.log(schlecht ? schlecht + ' Fehler' : 'alles gut'); process.exit(schlecht ? 1 : 0);
})();
