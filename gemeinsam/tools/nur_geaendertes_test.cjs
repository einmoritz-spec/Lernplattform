/* Nach einer Veröffentlichung lädt sw.js nur, was sich geändert hat (ausBaum), und zeigt nie einen alten Stand. Eigener Server, der GitHub Pages
   und die GitHub-API nachstellt (braucht openssl für ein Wegwerf-Zertifikat).  Aufruf: node gemeinsam/tools/nur_geaendertes_test.cjs */
const { chromium } = require('playwright'), https = require('https'), fs = require('fs'), os = require('os'), path = require('path'), crypto = require('crypto'), { execFileSync } = require('child_process');
const WURZEL = path.join(__dirname, '../..'), SEITE = '/Lernplattform/', HOST = 'https://einmoritz-spec.github.io';
let schlecht = 0; const ok = (n, b, x = '') => { if (!b) schlecht++; console.log(b ? 'ok' : 'FEHLER', n, b ? '' : JSON.stringify(x)); };
const ART = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };
/* online: veröffentlichte Änderungen, main: Änderungen auf main. langsam: Bremse für Dateien, damit der Vergleich mit der Liste sicher zuerst fertig ist */
let stand = Date.parse('2026-12-01T10:00:00Z'), online = {}, main = {}, api = 200, langsam = 0, log = [], fragen = [];
const roh = (p, neu) => { const b = fs.readFileSync(path.join(WURZEL, p)); return neu[p] ? Buffer.concat([b, Buffer.from(neu[p])]) : b; };
const sha = (b) => crypto.createHash('sha1').update(`blob ${b.length}\0`).update(b).digest('hex');
const warte = (ms) => new Promise((l) => setTimeout(l, ms));
const alle = (d, v = '') => fs.readdirSync(path.join(WURZEL, d, v), { withFileTypes: true }).flatMap((x) => (x.isDirectory() ? alle(d, v + x.name + '/') : x.isFile() ? [v + x.name] : []));
async function antwort(q, r) {
  const u = new URL(q.url, HOST), p = decodeURIComponent(u.pathname);
  if (p.startsWith('/repos/')) {
    fragen.push(p.split('/trees/')[1]); if (api !== 200) { r.writeHead(api, { 'access-control-allow-origin': '*' }); return r.end('{}'); }
    const d = p.split('/trees/main')[1].replace(':', ''), l = u.searchParams.has('recursive') ? alle(d || '.') : fs.readdirSync(path.join(WURZEL, d), { withFileTypes: true }).filter((x) => x.isFile()).map((x) => x.name);
    r.writeHead(200, { 'content-type': 'application/json', 'access-control-allow-origin': '*' }); return r.end(JSON.stringify({ truncated: false, tree: l.map((n) => ({ path: n, sha: sha(roh(path.posix.join(d, n), main)) })) }));
  }
  let f = p.slice(SEITE.length); if (!f || f.endsWith('/')) f += 'index.html'; let b; try { if (!p.startsWith(SEITE)) throw 0; b = roh(f, online); } catch { r.writeHead(404); return r.end(); }
  if (langsam && !f.endsWith('.html')) await warte(langsam); if (r.destroyed) return; log.push(f);
  const e = `"${stand.toString(16)}-${b.length.toString(16)}"`, k = { 'content-type': ART[path.extname(f)] || 'application/octet-stream', etag: e, 'last-modified': new Date(stand).toUTCString(), 'cache-control': 'max-age=600' };
  if (q.headers['if-none-match'] === e) { r.writeHead(304, k); return r.end(); } r.writeHead(200, k); r.end(b);
}
const DATEIEN = ['sudoku/index.html', 'gemeinsam/dunkel.js', 'gemeinsam/teilen.js', 'krimi/js/app.js', 'grundschule/js/app.js', 'grundschule/js/blatt/kern.js', 'grundschule/css/app.css', 'grundschule/daten/vorschau.js', 'mathe/js/core/store.js'].filter((f) => fs.existsSync(path.join(WURZEL, f)));
(async () => {
  const ordner = fs.mkdtempSync(path.join(os.tmpdir(), 'zert-')), K = path.join(ordner, 'k.pem'), Z = path.join(ordner, 'z.pem');
  execFileSync('openssl', ['req', '-x509', '-newkey', 'rsa:2048', '-nodes', '-days', '2', '-subj', '/CN=einmoritz-spec.github.io', '-keyout', K, '-out', Z], { stdio: 'ignore' });
  const server = https.createServer({ key: fs.readFileSync(K), cert: fs.readFileSync(Z) }, antwort); fs.rmSync(ordner, { recursive: true }); await new Promise((l) => server.listen(0, '127.0.0.1', l)); const P = server.address().port;
  // der tote Proxy sorgt dafür, dass wirklich nur der eigene Server antwortet, nie die echte Webseite
  const b = await chromium.launch({ proxy: { server: 'http://127.0.0.1:1', bypass: 'einmoritz-spec.github.io,api.github.com' }, args: ['--ignore-certificate-errors', `--host-resolver-rules=MAP einmoritz-spec.github.io:443 127.0.0.1:${P},MAP api.github.com:443 127.0.0.1:${P},MAP raw.githubusercontent.com 127.0.0.1:1`] }), c = await b.newContext({ ignoreHTTPSErrors: true });
  // der Offline-Vorrat bleibt aus, sonst mischen sich seine Abrufe unter die gezählten
  await c.addInitScript(() => localStorage.setItem('lernplattform:offline-zeit', String(Date.now())));
  const auf = async () => { log = []; fragen = []; const p = await c.newPage(); p.fehler = []; p.on('pageerror', (e) => p.fehler.push(e.message)); await p.goto(HOST + SEITE + 'sudoku/', { waitUntil: 'load' }); await p.evaluate(() => navigator.serviceWorker.ready); return p; };
  const hole = (p) => p.evaluate(async ([l, s]) => Promise.all(l.map(async (f) => [f, await (await fetch(s + f)).text()])), [DATEIEN, SEITE]);
  const richtig = (l) => l.filter(([f, t]) => t !== roh(f, online).toString()).map((x) => x[0]), js = () => log.filter((f) => DATEIEN.includes(f) && f !== 'sudoku/index.html');
  const zu = async (p) => { await p.waitForTimeout(400); await p.close(); };

  let p = await auf(); await p.reload(); await p.waitForFunction(() => navigator.serviceWorker.controller); await hole(p); await zu(p);
  p = await auf(); await hole(p); ok('ohne Veröffentlichung keine Frage an GitHub', !fragen.length && !js().length, [fragen, js()]); await zu(p);

  const A = 'grundschule/js/app.js', T = 'gemeinsam/teilen.js';
  online = { [A]: '\n//1' }; main = { ...online }; stand += 36e5; langsam = 1500;
  p = await auf(); ok('nach einer Veröffentlichung überall der neue Stand', !richtig(await hole(p)).length); await p.waitForTimeout(1700); ok('nur das Geänderte kommt aus dem Netz', js().join() === A, js()); ok('je Ordner eine Frage', new Set(fragen).size === fragen.length && fragen.length < 9, fragen); ok('ohne Fehler', !p.fehler.length, p.fehler); await zu(p);
  p = await auf(); const l = await hole(p); ok('danach ohne Rückfrage, mit neuem Stand', !fragen.length && !js().length && !richtig(l).length, [fragen, js(), richtig(l)]); await zu(p);

  langsam = 300; main = { [A]: '\n//1', [T]: '\n//2' }; stand += 36e5;
  p = await auf(); ok('main ist schon weiter als die Seite: es gilt, was veröffentlicht ist', !richtig(await hole(p)).length); await zu(p);
  online = { ...main }; stand += 36e5; p = await auf(); ok('sobald es online ist, kommt es', !richtig(await hole(p)).length); await zu(p);
  online = main = { [T]: '\n//2' }; stand += 36e5; p = await auf(); ok('eine zurückgenommene Änderung verschwindet', !richtig(await hole(p)).length); await zu(p);

  api = 403; online = main = { [A]: '\n//3', [T]: '\n//4' }; stand += 36e5;
  p = await auf(); ok('GitHub antwortet nicht: alles aus dem Netz, neuer Stand', !richtig(await hole(p)).length && js().length === DATEIEN.length - 1, js()); await zu(p);
  await c.setOffline(true); p = await auf(); ok('ohne Netz geht die Seite auf, mit dem letzten Stand', !richtig(await hole(p)).length && await p.evaluate(() => document.body.innerText.length > 50)); ok('ohne Fehler', !p.fehler.length, p.fehler);
  await b.close(); server.close(); console.log(schlecht ? schlecht + ' Fehler' : 'alles gut'); process.exit(schlecht ? 1 : 0);
})();
