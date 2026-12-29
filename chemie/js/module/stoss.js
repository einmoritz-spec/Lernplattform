// Stoßtheorie: A und B reagieren nur bei genügend heftigem Zusammenstoß
import { $, regler, segment, binde, setzeAus, schleife, leinwand } from './hilfen.js';
export function zeige(el) {
  let n = 20, t = 3, kat = false, p = [], produkte = 0, zeit = 0, anfang = 20, blitz = [];
  el.innerHTML = `<div class="cm cm-stoss"><canvas role="img" aria-label="Teilchen stoßen zusammen"></canvas><p class="cm-satz"></p><div class="cm-steuer">${regler('n', { min: 6, max: 40, schritt: 2, wert: n, name: 'Konzentration' })}${regler('t', { min: 1, max: 6, wert: t, name: 'Temperatur' })}</div><div class="cm-steuer">${segment('kat', [['', 'Ohne Katalysator'], ['1', 'Mit Katalysator']], '', 'Katalysator')}<button type="button" class="cm-knopf" data-neu>Neu starten</button></div></div>`;
  const L = leinwand($('canvas', el), (b) => Math.min(280, Math.max(220, b * .42))), R = 8;
  const start = () => { p = Array.from({ length: 2 * n }, (_, i) => { const w = Math.random() * 6.3; return { a: i % 2, x: 12 + Math.random() * (L.b - 24), y: 12 + Math.random() * (L.h - 24), vx: Math.cos(w), vy: Math.sin(w), s: .5 + Math.random() }; }); produkte = 0; zeit = 0; anfang = n; blitz = []; };
  start();
  const stopp = schleife(el, (dt) => {
    const v = 45 * Math.sqrt(t) * dt * 1.6; if (produkte < anfang) zeit += dt;
    for (const q of p) { q.x += q.vx * q.s * v; q.y += q.vy * q.s * v; const r = q.p ? R * 1.6 : R; if (q.x < r) q.vx = Math.abs(q.vx); if (q.x > L.b - r) q.vx = -Math.abs(q.vx); if (q.y < r) q.vy = Math.abs(q.vy); if (q.y > L.h - r) q.vy = -Math.abs(q.vy); }
    for (let i = 0; i < p.length; i++) for (let j = i + 1; j < p.length; j++) {
      const a = p[i], b = p[j]; if (!a || !b) continue; const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1;
      if (d > 2 * R) continue;
      const rx = a.vx * a.s - b.vx * b.s, ry = a.vy * a.s - b.vy * b.s, nah = (rx * dx + ry * dy) / d; if (nah <= 0) continue;
      const energie = nah * nah * t, grenze = kat ? 3 : 8;
      if (!a.p && !b.p && a.a !== b.a && energie > grenze) { blitz.push({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, z: 1 }); p[i] = { p: true, a: 2, x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, vx: a.vx, vy: b.vy || .3, s: .5 }; p[j] = null; produkte++; break; }
      const f = nah / d; const va = [a.vx * a.s - f * dx, a.vy * a.s - f * dy], vb = [b.vx * b.s + f * dx, b.vy * b.s + f * dy];
      for (const [q, w] of [[a, va], [b, vb]]) { const l = Math.hypot(...w) || .01; q.s = Math.min(1.9, Math.max(.3, l)); q.vx = w[0] / l; q.vy = w[1] / l; }
    }
    p = p.filter(Boolean);
    const c = L.ctx; c.clearRect(0, 0, L.b, L.h);
    blitz = blitz.filter((b) => (b.z -= dt * 2) > 0); for (const b of blitz) { c.fillStyle = `rgba(250,190,40,${b.z * .6})`; c.beginPath(); c.arc(b.x, b.y, 22 - b.z * 10, 0, 7); c.fill(); }
    for (const q of p) { if (q.p) { c.fillStyle = '#2f6fd6'; c.beginPath(); c.arc(q.x - 5.5, q.y, R, 0, 7); c.fill(); c.fillStyle = '#e08a1e'; c.beginPath(); c.arc(q.x + 5.5, q.y, R, 0, 7); c.fill(); } else { c.fillStyle = q.a ? '#e08a1e' : '#2f6fd6'; c.beginPath(); c.arc(q.x, q.y, R, 0, 7); c.fill(); } }
    $('.cm-satz', el).textContent = `${produkte} von ${anfang} Paaren haben reagiert, ${Math.floor(zeit)} s`;
  });
  const tx = () => { setzeAus(el, 'n', `je ${n} Teilchen`); setzeAus(el, 't', ['', 'sehr niedrig', 'niedrig', 'mittel', 'erhöht', 'hoch', 'sehr hoch'][t]); }; tx();
  const klick = (e) => { if (e.target.closest('[data-neu]')) start(); }; el.addEventListener('click', klick);
  const weg = binde(el, { reg: { n: (v) => { n = v; tx(); start(); }, t: (v) => { t = v; tx(); start(); } }, seg: { kat: (v) => { kat = !!v; start(); } } });
  return () => { stopp(); weg(); L.weg(); el.removeEventListener('click', klick); };
}
