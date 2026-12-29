// Rendert die drei Ebenen nach ../../bilder/nah/  (Aufruf: node rendern.js)
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const HIER = __dirname, ZIEL = path.join(HIER, '../../bilder/nah');
const MODULE = process.env.MODULE_PFAD || path.join(HIER, 'node_modules');
(async () => {
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const page = await browser.newPage();
  page.on('console', m => console.log('[seite]', m.text()));
  await page.route('http://lokal/**', r => {
    const p = new URL(r.request().url()).pathname;
    const datei = p.startsWith('/nm/') ? path.join(MODULE, p.slice(4)) : path.join(HIER, p);
    if (!fs.existsSync(datei)) return r.fulfill({ status: 404 });
    r.fulfill({ path: datei, contentType: datei.endsWith('.html') ? 'text/html' : 'text/javascript' });
  });
  await page.goto('http://lokal/seite.html', { waitUntil: 'commit' });
  await page.waitForFunction(() => window.ergebnis || window.fehler, null, { timeout: 900000, polling: 1000 });
  const fehler = await page.evaluate(() => window.fehler);
  if (fehler) throw new Error(fehler);
  const { bilder, info } = await page.evaluate(() => window.ergebnis);
  fs.mkdirSync(ZIEL, { recursive: true });
  for (const [n, url] of Object.entries(bilder)) {
    const buf = Buffer.from(url.split(',')[1], 'base64');
    fs.writeFileSync(path.join(ZIEL, `fernglas-${n}.webp`), buf);
    console.log(n, buf.length);
  }
  fs.writeFileSync(path.join(ZIEL, 'fernglas.json'), JSON.stringify(info, null, 2) + '\n');
  console.log(JSON.stringify(info));
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
