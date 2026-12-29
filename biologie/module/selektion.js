// Birkenspanner: Vögel fressen je Generation, auffällige Falter häufiger
import { sim } from '../../gemeinsam/nawi/js/sim.js';
const neu = (dunkel) => ({ d: dunkel, x: Math.random(), y: Math.random(), w: Math.random() * 6.3, a: 1 });
export default (el) => sim(el, {
  alt: 'Helle und dunkle Birkenspanner auf Baumrinde und Kurve der Häufigkeit', hoehe: 360, lauf: true,
  wahl: [{ id: 'grund', name: 'Rinde', werte: { hell: 'hell mit Flechten', dunkel: 'schwarz von Ruß' }, wert: 'dunkel' }], regler: [{ id: 'druck', name: 'Gefressen je Generation', min: 10, max: 70, schritt: 10, wert: 40, einheit: '%' }],
  start: (s) => { s.f = Array.from({ length: 50 }, (_, i) => neu(i < 5)); s.g = 0; s.u = 0; s.p = [[0, 10]]; },
  schritt(s, dt) {
    s.u += dt; const T = 1.6;
    if (s.u < T * 0.6 && !s.jagd) { s.jagd = true; const n = Math.round(s.druck / 100 * s.f.length), l = s.f.map((f) => [Math.random() ** (1 / ((s.grund === 'dunkel') === f.d ? 1 : 2.4)), f]).sort((a, b) => b[0] - a[0]); l.slice(0, n).forEach((x) => { x[1].weg = true; }); }
    for (const f of s.f) if (f.weg) f.a = Math.max(0, f.a - dt * 1.4);
    if (s.u >= T) { const l = s.f.filter((f) => !f.weg); const q = l.filter((f) => f.d).length / l.length; s.f = Array.from({ length: 50 }, () => { const d = Math.random() < q; return neu(Math.random() < 0.01 ? !d : d); }); s.g++; s.u = 0; s.jagd = false; s.p.push([s.g, s.f.filter((f) => f.d).length * 2]); if (s.g >= 30) { s.fertig = true; return 'halt'; } }
  },
  zeichne(c, s) {
    const x = c.ctx, F = c.F, h = 168, du = s.grund === 'dunkel'; x.save(); x.beginPath(); x.roundRect(0, 0, c.b, h, 10); x.clip(); x.fillStyle = du ? '#3b3734' : '#cfccc0'; x.fillRect(0, 0, c.b, h);
    for (let i = 0; i < 90; i++) { const a = (i * 73.7) % c.b, b = (i * 41.3) % h; x.fillStyle = du ? (i % 2 ? '#2c2927' : '#4a4541') : ['#e4e2d8', '#aeb09c', '#bab7a8'][i % 3]; x.beginPath(); x.ellipse(a, b, 7 + i % 9, 3 + i % 5, i, 0, 7); x.fill(); }
    for (const f of s.f || []) { x.save(); x.globalAlpha = f.a; x.translate(14 + f.x * (c.b - 28), 12 + f.y * (h - 24)); x.rotate(f.w); x.fillStyle = f.d ? '#262321' : '#dddacd'; x.strokeStyle = f.d ? '#171514' : '#98958a'; x.lineWidth = 1; x.beginPath(); x.moveTo(0, -5); x.quadraticCurveTo(9, -5, 15, 6); x.quadraticCurveTo(8, 10, 1.5, 5); x.lineTo(0, 9); x.lineTo(-1.5, 5); x.quadraticCurveTo(-8, 10, -15, 6); x.quadraticCurveTo(-9, -5, 0, -5); x.closePath(); x.fill(); x.stroke(); if (!f.d) { x.fillStyle = '#6d6a62'; for (const [a, b] of [[5, 2], [-6, 3], [2, 4], [-2, 1]]) x.fillRect(a, b, 1.6, 1.6); } x.restore(); } x.restore();
    c.diagramm({ x: 42, y: h + 38, b: c.b - 58, h: c.h - h - 84, xMax: 30, yMax: 100, xName: 'Generation', yName: 'dunkle Falter in %', kurven: [{ p: s.p || [[0, 10]], farbe: F.violett }] });
  },
  anzeige: (s) => [['Generation', String(s.g || 0)], ['Dunkle Falter', `${s.p?.at(-1)[1] ?? 10} %`]],
});
