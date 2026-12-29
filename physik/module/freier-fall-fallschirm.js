// Fallschirmsprung: Kräfte und v-t-Diagramm, Schirm öffnet sich innerhalb von 3 s
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const G = 9.81, RHO = 1.2, T = 60, DT = 0.02;
const flaeche = (s, t) => { const q = Math.max(0, Math.min(1, (t - s.auf) / 3)); return 0.7 + (1.3 * s.A - 0.7) * q ** 3; }; // c_w · A in m²
const reihe = (s) => { const p = []; let v = 0; for (let i = 0; i * DT <= T + 1e-9; i++) { const t = i * DT, F = 0.5 * RHO * flaeche(s, t) * v * v; p.push([t, v, F]); v += (G - F / s.m) * DT; } return p; };
const bei = (s) => s.p[Math.max(0, Math.min(s.p.length - 1, Math.round(s.t / DT)))];
export default (el) => sim(el, {
  alt: 'Ein Springer mit Gewichtskraft und Luftwiderstand, daneben das Geschwindigkeit-Zeit-Diagramm.', hoehe: 320, lauf: true, tempo: 4,
  regler: [{ id: 'auf', name: 'Schirm öffnet nach', min: 5, max: 40, schritt: 1, wert: 20, einheit: 's' }, { id: 'm', name: 'Masse mit Ausrüstung', min: 60, max: 120, schritt: 5, wert: 80, einheit: 'kg' }, { id: 'A', name: 'Fläche des Schirms', min: 20, max: 50, schritt: 5, wert: 40, einheit: 'm²' }],
  start: (s) => { s.p = reihe(s); }, geaendert: (s) => { s.t = 0; s.halt(); s.p = reihe(s); },
  schritt: (s) => { if (s.t >= T) { s.t = T; s.fertig = true; return 'halt'; } },
  anzeige: (s) => { const [t, v, F] = bei(s); return [['Zeit', `${de(t, 0)} s`], ['Geschwindigkeit', `${de(v * 3.6, 0)} km/h`], ['Gewichtskraft', `${de(s.m * G, 0)} N`], ['Luftwiderstand', `${de(F, 0)} N`]]; },
  zeichne(c, s) {
    const [t, v, F] = bei(s), x = 56, m = c.h / 2, k = 60 / (s.m * G);
    const offen = s.t > s.auf + 1;
    if (offen) { c.ctx.strokeStyle = c.F.tuerkis; c.ctx.lineWidth = 5; c.ctx.beginPath(); c.ctx.arc(x, 44, 28, Math.PI, 0); c.ctx.stroke(); c.linie(x - 28, 44, x, m, c.F.grau, 1); c.linie(x + 28, 44, x, m, c.F.grau, 1); }
    c.kreis(x, m, 10, c.F.braun);
    c.pfeil(x + 16, m, x + 16, m + s.m * G * k, c.F.rot);
    const lf = Math.min(120, F * k); if (lf > 2) c.pfeil(x - 16, m, x - 16, m - lf, c.F.rot);
    c.text('↑ Luftwiderstand', 8, m + 82, { gr: 12, farbe: c.F.rot, fett: true, aus: 'left' }); c.text('↓ Gewichtskraft', 8, m + 102, { gr: 12, farbe: c.F.rot, fett: true, aus: 'left' });
    const d = c.diagramm({ x: 146, y: 34, b: c.b - 160, h: c.h - 74, xMax: T, yMax: 60, yName: 'v in m/s', xName: 't in s', kurven: [{ p: s.p.filter((_, i) => i % 10 === 0).map(([a, b]) => [a, b]), farbe: c.F.linie, dicke: 1.5 }, { p: s.p.filter((q, i) => i % 5 === 0 && q[0] <= t).map(([a, b]) => [a, b]), farbe: c.F.blau, dicke: 3 }] });
    c.linie(d.x(s.auf), 34, d.x(s.auf), c.h - 40, c.F.tuerkis, 1.5, [4, 4]); c.text('Öffnen', d.x(s.auf) + 4, 42, { gr: 11, farbe: c.F.tuerkis, aus: s.auf > 30 ? 'right' : 'left', grund: true });
    c.kreis(d.x(t), d.y(v), 5, c.F.blau);
  },
});
