/* Lädt die Seite ihre Dateien gleichzeitig? node krimi/tools/laden_test.js (eigener Server, jede Antwort 100 ms verzögert)
   Eine nach der anderen wären es über 6 Sekunden. Grund für defer: siehe index.html */
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const WURZEL = path.join(__dirname, '../..'), ART = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml' }, HTML = fs.readFileSync(path.join(WURZEL, 'krimi/index.html'), 'utf8');
let fehler = 0; const pruefe = (was, ok) => { if (!ok) fehler++; console.log((ok ? 'ok     ' : 'FEHLER ') + was); };
pruefe('jedes Skript im Inhalt der Seite hat defer', !/<script(?![^>]*\bdefer\b)/.test(HTML.split('<body>')[1]));
const server = http.createServer((q, r) => setTimeout(() => {
  const datei = path.join(WURZEL, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html'));
  fs.readFile(datei, (e, b) => { r.writeHead(e ? 404 : 200, { 'Content-Type': ART[path.extname(datei)] || 'application/octet-stream' }); r.end(b); });
}, 100)).listen(0, '127.0.0.1', async () => {
  const b = await chromium.launch(), p = await b.newPage(); p.on('pageerror', (e) => pruefe('Skriptfehler ' + e.message, false));
  await p.goto(`http://127.0.0.1:${server.address().port}/krimi/`, { waitUntil: 'commit' }); await p.waitForSelector('.faelle a');
  const ms = Math.round(await p.evaluate(() => performance.now())); pruefe(`Übersicht steht nach ${ms} ms (höchstens 3500)`, ms <= 3500);
  await b.close(); server.close(); process.exitCode = fehler ? 1 : 0;
});
