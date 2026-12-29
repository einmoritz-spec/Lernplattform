// Zufälliger Zerfall: jeder Kern zerfällt in jedem Zeitschritt mit derselben Wahrscheinlichkeit
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const T = 4, ENDE = 5 * T; // Halbwertszeit in s
const neu = (s) => { const n = +s.n0; s.da = Array(n).fill(true); s.rest = n; s.kurve = [[0, n]]; s.zeit = 0; };
export default (el) => sim(el, {
  alt: 'Ein Feld aus Punkten für Atomkerne, die zufällig zerfallen, darunter die Zahl der übrigen Kerne über der Zeit.', hoehe: (b) => Math.max(330, Math.min(380, b * 0.68)),
  lauf: true,
  wahl: [{ id: 'n0', name: 'Kerne am Anfang', werte: { 25: '25', 100: '100', 400: '400', 1600: '1600' }, wert: '100' }],
  start: neu,
  geaendert: (s) => { s.halt(); s.t = 0; neu(s); },
  schritt: (s, dt) => {
    dt = Math.min(dt, ENDE - s.zeit); s.zeit += dt;
    const p = 1 - 0.5 ** (dt / T);
    for (let i = 0; i < s.da.length; i++) if (s.da[i] && Math.random() < p) { s.da[i] = false; s.rest--; }
    s.kurve.push([s.zeit, s.rest]);
    if (s.zeit >= ENDE - 1e-9) { s.fertig = true; return 'halt'; }
  },
  anzeige: (s) => [['Zeit', `${de(s.zeit || 0, 1)} s`], ['noch nicht zerfallen', String(s.rest ?? +s.n0)], ['nach Zerfallsgesetz', de(+s.n0 * 0.5 ** ((s.zeit || 0) / T), 0)]],
  zeichne(c, s) {
    if (!s.da) return;
    const n = s.da.length, hf = c.h * 0.4, sp = Math.ceil(Math.sqrt((n * (c.b - 16)) / hf)), ze = Math.ceil(n / sp);
    const z = Math.min((c.b - 16) / sp, hf / ze), x0 = (c.b - sp * z) / 2;
    s.da.forEach((da, i) => c.kreis(x0 + ((i % sp) + 0.5) * z, 6 + (Math.floor(i / sp) + 0.5) * z, z * 0.36, da ? c.F.gruen : c.F.linie));
    const th = []; for (let i = 0; i <= 80; i++) th.push([(i / 80) * ENDE, n * 0.5 ** ((i / 80) * ENDE / T)]);
    const d = c.diagramm({ x: 42, y: hf + 36, b: c.b - 56, h: c.h - hf - 68, xMax: ENDE, yMax: n, xName: 't in s', yName: 'übrige Kerne N', kurven: [{ p: th, farbe: c.F.grau, strich: [6, 5] }, { p: s.kurve, farbe: c.F.gruen }] });
    for (let k = 1; k <= 3; k++) c.linie(d.x(k * T), d.y(0), d.x(k * T), d.y(n / 2 ** k), c.F.blau, 1.5, [3, 4]);
  },
});
