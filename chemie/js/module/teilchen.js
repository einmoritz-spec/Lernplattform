// Teilchenmodell: kleine Molekulardynamik (Lennard-Jones in zwei Richtungen). Fest, flüssig und gasförmig ergeben sich aus der Temperatur.
import { $, segment, regler, binde, setzeAus, schleife, leinwand, kugel, cssFarbe, zahl } from './hilfen.js';

const STOFFE = {
  wasser: { name: 'Wasser', fp: 0, sp: 100, min: -60, max: 180, start: 20, f: '#3d8fe0' },
  stickstoff: { name: 'Stickstoff', fp: -210, sp: -196, min: -250, max: 20, start: -230, f: '#5c74d8' },
  eisen: { name: 'Eisen', fp: 1538, sp: 2861, min: 20, max: 3600, start: 20, f: '#b0714a' },
  schwefel: { name: 'Schwefel', fp: 115, sp: 445, min: -50, max: 650, start: 20, f: '#d6a915' },
};
export function zeige(el, { stoff = 'wasser' } = {}) {
  let S = STOFFE[stoff], t = S.start;
  el.innerHTML = `<div class="cm cm-teilchen"><div class="cm-steuer">${segment('stoff', Object.entries(STOFFE).map(([k, s]) => [k, s.name]), stoff, 'Stoff')}</div>
    <div class="tm-buehne"><canvas role="img" aria-label="Bewegte Teilchen in einem Gefäß"></canvas><span class="tm-zustand" aria-live="polite"></span></div>
    <div class="cm-steuer">${regler('t', { min: S.min, max: S.max, wert: t, name: 'Temperatur' })}</div><p class="cm-satz"></p></div>`;
  const L = leinwand($('canvas', el), (b) => Math.min(340, Math.max(230, b * .5)));
  const N = 52, D = 21; let p = [];
  const phase = () => (t < S.fp ? 0 : t < S.sp ? 1 : 2);
  // Temperatur → Modelltemperatur, abschnittsweise, damit der Übergang genau bei Schmelz- und Siedetemperatur liegt
  const soll = () => { const f = phase(); return f === 0 ? .03 + .2 * Math.max(0, (t - S.min) / (S.fp - S.min)) : f === 1 ? .43 + .08 * (t - S.fp) / (S.sp - S.fp) : 1.1 + .7 * (t - S.sp) / (S.max - S.sp); };
  const stelleAuf = () => {
    const sp = Math.max(7, Math.min(13, Math.floor(L.b * .62 / (D * 1.1))));
    p = Array.from({ length: N }, (_, i) => { const r = Math.floor(i / sp), s = i % sp; return { x: L.b / 2 + (s - sp / 2 + (r % 2 ? .75 : .25)) * D * 1.1, y: L.h - D * .6 - r * D * .96, vx: (Math.random() - .5), vy: (Math.random() - .5) }; });
  };
  L.neu = () => stelleAuf(); stelleAuf();
  const schritt = (h) => {
    const W = L.b / D, H = L.h / D, T = soll(), g = [.12, .3, .004][phase()];
    for (const a of p) { a.fx = 0; a.fy = g; }
    for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
      const a = p[i], b = p[j], dx = (a.x - b.x) / D, dy = (a.y - b.y) / D, r2 = Math.max(.72, dx * dx + dy * dy);
      if (r2 > 6.2) continue;
      const i2 = 1 / r2, i6 = i2 * i2 * i2, k = 24 * i2 * i6 * (2 * i6 - 1);
      a.fx += k * dx; a.fy += k * dy; b.fx -= k * dx; b.fy -= k * dy;
    }
    let e = 0;
    for (const a of p) {
      a.vx += a.fx * h; a.vy += a.fy * h;
      let x = a.x / D + a.vx * h, y = a.y / D + a.vy * h;
      if (x < .5) { x = .5; a.vx = Math.abs(a.vx); } if (x > W - .5) { x = W - .5; a.vx = -Math.abs(a.vx); }
      if (y < .5) { y = .5; a.vy = Math.abs(a.vy); } if (y > H - .5) { y = H - .5; a.vy = -Math.abs(a.vy) * (phase() === 2 ? 1 : .4); }
      a.x = x * D; a.y = y * D; e += a.vx * a.vx + a.vy * a.vy;
    }
    const f = Math.sqrt((2 * N * T) / Math.max(1e-6, e)), k = Math.min(1.12, Math.max(.88, 1 + (f - 1) * .08));
    for (const a of p) { a.vx *= k; a.vy *= k; }
    // im Festen klingt eine Drift des ganzen Kristalls ab
    if (phase() === 0) { const mx = p.reduce((s, a) => s + a.vx, 0) / N; for (const a of p) a.vx -= mx * .2; }
  };
  const malen = () => { const c = L.ctx; c.clearRect(0, 0, L.b, L.h); for (const a of p) kugel(c, a.x, a.y, D * .47, S.f); };
  const text = () => {
    const f = phase();
    $('.tm-zustand', el).textContent = ['fest', 'flüssig', 'gasförmig'][f];
    $('.cm-satz', el).textContent = ['Die Teilchen liegen dicht und geordnet. Jedes schwingt an seinem Platz.', 'Die Teilchen bleiben dicht beieinander, verschieben sich aber gegeneinander.', 'Die Teilchen sind weit voneinander entfernt und fliegen frei durch den ganzen Raum.'][f];
    setzeAus(el, 't', `${zahl(t)} °C`);
  };
  text();
  const stopp = schleife(el, () => { for (let i = 0; i < 6; i++) schritt(.006); malen(); });
  const weg = binde(el, { seg: { stoff: (v) => { S = STOFFE[v]; t = S.start; const r = $('[data-r="t"]', el); r.min = S.min; r.max = S.max; r.value = t; stelleAuf(); text(); } }, reg: { t: (v) => { t = v; text(); } } });
  return () => { stopp(); weg(); L.weg(); };
}
