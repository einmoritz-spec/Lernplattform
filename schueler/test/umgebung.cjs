// Gemeinsames für die Browsertests: Webserver für das Repo, Server von „Meine Schüler“ im Speicher, Geräte ohne Zugang ins Netz.
// geraet() gibt eine Seite in einem eigenen Browserprofil. c.stoer(anfrage) kann Anfragen stören: 'weg', 'antwort' oder { warte }
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const WURZEL = path.join(__dirname, '../..');
const ART = { html: 'text/html', js: 'text/javascript', css: 'text/css', svg: 'image/svg+xml', json: 'application/json', woff2: 'font/woff2', webmanifest: 'application/json' };
module.exports = async () => {
  const { neuerServer } = await import('./d1.mjs'), { sha } = await import('../../gemeinsam/fortschritt-kern.js'), S = neuerServer(await sha('TESTEINRICHTUNG'));
  const web = http.createServer((q, a) => { let p = path.join(WURZEL, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (p.endsWith('/')) p += 'index.html'; fs.readFile(p, (f, d) => { if (f) { a.writeHead(404).end(); return; } a.writeHead(200, { 'Content-Type': ART[p.split('.').pop()] || 'application/octet-stream' }); a.end(d); }); });
  await new Promise((ok) => web.listen(0, ok)); const BASIS = `http://localhost:${web.address().port}/`;
  const br = await chromium.launch(), fehler = [];
  async function geraet(opt = {}) {
    const c = await br.newContext({ locale: 'de-DE', timezoneId: 'Europe/Berlin', serviceWorkers: 'block', ...opt }); c.setDefaultTimeout(8000);
    await c.route((u) => u.hostname !== 'localhost', (r) => r.abort());
    await c.route('https://lernplattform-schueler.einmoritz.workers.dev/**', async (r) => { const q = r.request(), b = q.postDataBuffer(), h = q.headers(), st = c.stoer?.(q); if (st === 'weg') return r.abort(); if (st?.warte) await st.warte; const a = await S.fetch(q.url(), { method: q.method(), headers: { ...h, origin: BASIS.slice(0, -1) }, body: b || undefined, ...(b ? { duplex: 'half' } : {}) }); if (st === 'antwort') return r.abort(); await r.fulfill({ status: a.status, headers: Object.fromEntries(a.headers), body: Buffer.from(await a.arrayBuffer()) }); });
    const p = await c.newPage(); p.on('pageerror', (x) => fehler.push(x.message)); p.on('console', (m) => { if (/Content Security Policy/.test(m.text())) fehler.push(m.text()); }); return p;
  }
  let n = 0; const fall = async (name, fn) => { try { await fn(); n++; console.log('✓', name); } catch (x) { console.error('✗', name, '\n ', x.message.slice(0, 900), fehler.slice(0, 5)); await br.close(); process.exit(1); } }; // die Schritte bauen aufeinander auf
  const ende = async () => { console.log(n, 'bestanden'); await br.close(); web.close(); };
  return { S, BASIS, br, fehler, geraet, fall, ende };
};
