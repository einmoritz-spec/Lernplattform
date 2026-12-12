// Kontrolle am Graphen: linke und rechte Seite als Funktionen, Lösungen als Schnittstellen,
// bei Ungleichungen die Lösungsbereiche auf der x-Achse markiert

import { wertZahl, tex, echteVariablen } from '../../core/symbolik.js';
import { achsenSchritt } from '../gemeinsam.js';
import { formel } from '../../ui/formel.js';

const fmt = (v) => String(Math.round(v * 100) / 100).replace('.', ',').replace('-', '−');

export function graphHtml(r, baum, { grad = false } = {}) {
  const trig = !!r.analyse?.trig || /trigonometr/i.test(r.typ || '');
  const v = r.variable || (echteVariablen(baum).length === 1 ? echteVariablen(baum)[0] : null);
  if (!v || baum.t !== 'gl' || r.analyse?.formel || r.parameter) return '';
  const env = (x) => ({ [v]: x, __grad: grad });
  const f = (k) => (x) => { try { const y = wertZahl(k, env(x)); return Number.isFinite(y) ? y : NaN; } catch { return NaN; } };
  const fl = f(baum.l), fr = f(baum.r);
  // x-Bereich
  const punkte = (r.loesungen || []).map((l) => l.wert).filter(Number.isFinite);
  const grenzen = (r.intervalle || []).flatMap((iv) => [iv.lo, iv.hi]).filter(Number.isFinite);
  let x0, x1;
  if (trig) { x0 = 0; x1 = grad ? 360 : 2 * Math.PI; }
  else {
    const xs = [...punkte, ...grenzen];
    if (!xs.length) { x0 = -10; x1 = 10; }
    else {
      const lo = Math.min(...xs), hi = Math.max(...xs), b = Math.max(hi - lo, 6);
      x0 = lo - b * 0.5; x1 = hi + b * 0.5;
      if (x0 > 0 && lo < 2 * b) x0 = -b * 0.15;
      if (x1 < 0 && hi > -2 * b) x1 = b * 0.15;
    }
  }
  // y-Bereich aus den Funktionswerten (Ausreißer abschneiden)
  const n = 360, ys = [];
  for (let i = 0; i <= n; i++) { const x = x0 + ((x1 - x0) * i) / n; [fl(x), fr(x)].forEach((y) => Number.isFinite(y) && ys.push(y)); }
  if (!ys.length) return '';
  ys.sort((a, b) => a - b);
  let y0 = ys[Math.floor(ys.length * 0.04)], y1 = ys[Math.ceil(ys.length * 0.96) - 1];
  punkte.forEach((x) => { const y = fl(x); if (Number.isFinite(y)) { y0 = Math.min(y0, y); y1 = Math.max(y1, y); } });
  y0 = Math.min(y0, 0); y1 = Math.max(y1, 0);
  if (y1 - y0 < 1e-9) { y0 -= 1; y1 += 1; }
  const pad = (y1 - y0) * 0.12; y0 -= pad; y1 += pad;
  const W = 640, H = 340, rand = 30;
  const X = (x) => rand + ((x - x0) / (x1 - x0)) * (W - 2 * rand), Y = (y) => H - rand - ((y - y0) / (y1 - y0)) * (H - 2 * rand);
  // Gitter
  const sX = trig && !grad ? Math.PI / 2 : achsenSchritt(x1 - x0), sY = achsenSchritt(y1 - y0);
  let gitter = '', beschr = '';
  const xLabel = (x) => (trig && !grad ? (Math.abs(x) < 1e-9 ? '' : { 1: 'π/2', 2: 'π', 3: '3π/2', 4: '2π' }[Math.round(x / (Math.PI / 2))] || '') : fmt(x));
  const yAchse = Math.min(Math.max(Y(0), rand / 2), H - rand / 2), xAchse = Math.min(Math.max(X(0), rand / 2), W - rand / 2);
  for (let x = Math.ceil(x0 / sX) * sX; x <= x1 + 1e-9; x += sX) { gitter += `<path d="M${X(x).toFixed(1)} ${rand / 2}V${H - rand / 2}"/>`; if (Math.abs(x) > 1e-9) beschr += `<text x="${X(x).toFixed(1)}" y="${Math.min(H - 6, yAchse + 15)}" text-anchor="middle">${xLabel(x)}</text>`; }
  for (let y = Math.ceil(y0 / sY) * sY; y <= y1 + 1e-9; y += sY) { gitter += `<path d="M${rand / 2} ${Y(y).toFixed(1)}H${W - rand / 2}"/>`; if (Math.abs(y) > 1e-9) beschr += `<text x="${Math.max(24, xAchse - 6)}" y="${(Y(y) + 4).toFixed(1)}" text-anchor="end">${fmt(y)}</text>`; }
  const achsen = `<path d="M${rand / 2} ${yAchse}H${W - rand / 2}"/>${x0 < 0 && x1 > 0 ? `<path d="M${xAchse} ${rand / 2}V${H - rand / 2}"/>` : ''}`;
  // Kurven (Sprünge unterbrechen)
  const pfad = (fn) => {
    let d = '', offen = false, vor = null;
    const m = 600;
    for (let i = 0; i <= m; i++) {
      const x = x0 + ((x1 - x0) * i) / m, y = fn(x);
      if (!Number.isFinite(y) || (vor !== null && Math.abs(y - vor) > (y1 - y0) * 1.2)) { offen = false; vor = Number.isFinite(y) ? y : null; if (!Number.isFinite(y)) continue; }
      const py = Math.max(-H, Math.min(2 * H, Y(y)));
      d += `${offen ? 'L' : 'M'}${X(x).toFixed(1)} ${py.toFixed(1)}`;
      offen = true; vor = y;
    }
    return d;
  };
  const konstant = (k) => !/[a-zA-Z]/.test(tex(k).replace(/\\(pi|mathrm\{e\}|frac|sqrt|left|right|cdot)/g, ''));
  // Ungleichung: Bereiche markieren
  let baender = '';
  if (r.intervalle) {
    r.intervalle.forEach((iv) => {
      if (iv.lo === iv.hi) { baender += `<circle cx="${X(iv.lo).toFixed(1)}" cy="${yAchse}" r="5" fill="#16a34a"/>`; return; }
      const a = Math.max(x0, iv.lo), b = Math.min(x1, iv.hi);
      if (b <= a) return;
      baender += `<rect x="${X(a).toFixed(1)}" y="${rand / 2}" width="${(X(b) - X(a)).toFixed(1)}" height="${H - rand}" fill="rgba(22,163,74,.08)"/><path d="M${X(a).toFixed(1)} ${yAchse}H${X(b).toFixed(1)}" stroke="#16a34a" stroke-width="5" stroke-linecap="butt"/>`;
      [[iv.lo, iv.loIn], [iv.hi, iv.hiIn]].forEach(([g, drin]) => { if (Number.isFinite(g) && g >= x0 && g <= x1) baender += `<circle cx="${X(g).toFixed(1)}" cy="${yAchse}" r="5" fill="${drin ? '#16a34a' : '#fff'}" stroke="#16a34a" stroke-width="2"/>`; });
    });
  }
  const schnitt = punkte.filter((x) => x >= x0 && x <= x1).map((x) => { const y = fl(x); return Number.isFinite(y) ? `<circle cx="${X(x).toFixed(1)}" cy="${Math.max(6, Math.min(H - 6, Y(y))).toFixed(1)}" r="5.5" fill="#e11d48" stroke="#fff" stroke-width="2"/><path d="M${X(x).toFixed(1)} ${Y(y).toFixed(1)}V${yAchse}" stroke="#e11d48" stroke-width="1.4" stroke-dasharray="4 4"/>` : ''; }).join('');
  const svg = `<svg viewBox="0 0 ${W} ${H}" class="lo-graph-svg" role="img" aria-label="Graph beider Seiten"><g stroke="#edf1f6" stroke-width="1">${gitter}</g>${baender}<g stroke="#94a3b8" stroke-width="1.5">${achsen}</g><g class="beschr">${beschr}</g><path d="${pfad(fl)}" fill="none" stroke="#2563eb" stroke-width="2.6" stroke-linejoin="round"/><path d="${pfad(fr)}" fill="none" stroke="#f59e0b" stroke-width="2.6" stroke-linejoin="round"${konstant(baum.r) ? ' stroke-dasharray="7 5"' : ''}/>${schnitt}</svg>`;
  const legende = `<div class="lo-graph-leg"><span><i style="background:#2563eb"></i>${formel(`y = ${tex(baum.l)}`)}</span><span><i style="background:#f59e0b"></i>${formel(`y = ${tex(baum.r)}`)}</span></div>`;
  const hinweis = r.art === 'unendlich' && !r.intervalle ? 'Die Graphen liegen aufeinander (oder überschneiden sich in einem ganzen Bereich).' : r.intervalle ? 'Grün: Hier ist die Ungleichung erfüllt – die blaue Kurve liegt dort passend über bzw. unter der orangen.' : punkte.length ? 'Die Lösungen sind die x-Werte der Schnittpunkte beider Graphen.' : 'Die Graphen schneiden sich nicht – deshalb gibt es keine Lösung.';
  return `<details class="lo-graph" open><summary>Kontrolle am Graphen</summary>${svg}${legende}<p class="lo-graph-hinweis">${hinweis}</p></details>`;
}
