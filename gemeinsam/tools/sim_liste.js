// Baut <fach>/simulationen.js und die Vorschaubilder <fach>/bilder/sim/<thema>-<n>.webp für die Seite „Simulationen“.
//   python3 -m http.server 8765   (im Repo)
//   node gemeinsam/tools/sim_liste.js physik            alle
//   NUR=linsen,wurf node gemeinsam/tools/sim_liste.js physik   Bilder nur für diese Themen neu, Liste immer ganz
import fs from 'fs'; import path from 'path'; import { execFileSync } from 'child_process'; import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const fach = process.argv[2], W = path.resolve(import.meta.dirname, '../..'), ZIEL = path.join(W, fach, 'bilder/sim'), nur = (process.env.NUR || '').split(',').filter(Boolean);
(async () => {
  fs.mkdirSync(ZIEL, { recursive: true });
  const b = await chromium.launch(), p0 = await b.newPage(); await p0.goto(`http://localhost:8765/${fach}/`);
  const liste = await p0.evaluate(async (f) => { const F = (await import(`/${f}/fach.js`)).default, { module } = await import('/gemeinsam/nawi/js/teile.js'), l = []; for (const t of F.themen) module((await t.laden()).default).forEach((m, n) => l.push({ t: t.id, n, titel: m.titel || t.titel })); return l; }, fach);
  fs.writeFileSync(path.join(W, fach, 'simulationen.js'), `// Gebaut mit gemeinsam/tools/sim_liste.js, nicht von Hand ändern\nexport default [\n${liste.map((x) => `  ${JSON.stringify(x)},`).join('\n')}\n];\n`);
  const offen = liste.filter((x) => !nur.length || nur.includes(x.t)), leer = [];
  await Promise.all([0, 1, 2, 3].map(async () => {
    const p = await b.newPage({ viewport: { width: 620, height: 900 }, serviceWorkers: 'block' });
    await p.addInitScript(() => { const f = window.fetch; window.fetch = (u, o) => (/^https:/.test(u?.url || u) ? Promise.reject(new Error('ohne Netz')) : f(u, o)); });
    for (let x; (x = offen.shift());) {
      await p.goto(`http://localhost:8765/${fach}/#/sim/${x.t}/${x.n}`); const cv = p.locator('.t-modul canvas').first();
      try { await cv.waitFor({ timeout: 6000 }); } catch { leer.push(`${x.t}-${x.n}`); continue; }
      await p.waitForTimeout(250); const k = p.locator('.t-modul [data-s="play"]'); if (await k.count()) { await k.first().click(); await p.waitForTimeout(1500); }
      await cv.screenshot({ path: path.join(ZIEL, `${x.t}-${x.n}.png`) });
    }
  }));
  await b.close();
  execFileSync('python3', ['-c', `
import sys,glob,os
from PIL import Image
for f in glob.glob(sys.argv[1]+'/*.png'):
    i=Image.open(f).convert('RGB'); b,h=i.size; z=8/5
    if b/h>z: nb,nh=b,int(b/z)
    else: nb,nh=int(h*z),h
    c=Image.new('RGB',(nb,nh),(255,255,255)); c.paste(i,((nb-b)//2,(nh-h)//2)); c.resize((480,300),Image.LANCZOS).save(f[:-3]+'webp',quality=72,method=6); os.remove(f)
`, ZIEL]);
  const da = new Set(liste.map((x) => `${x.t}-${x.n}.webp`)); for (const f of fs.readdirSync(ZIEL)) if (!da.has(f)) fs.unlinkSync(path.join(ZIEL, f));
  console.log(`${liste.length} Simulationen${leer.length ? `, ohne Bild: ${leer.join(', ')}` : ''}`);
})();
