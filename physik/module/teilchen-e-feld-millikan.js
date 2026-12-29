// Millikan-Versuch: negativ geladenes Öltröpfchen, obere Platte positiv. v = (q·E − m·g) / (6π·η·r)
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const e = 1.602e-19, g = 9.81, rho = 875, eta = 1.81e-5, d = 0.006;
const TR = { A: [0.9, 3], B: [0.7, 1], C: [1.1, 5], D: [0.8, 2], E: [1.2, 4], F: [1.0, 6] }; // Radius in µm, Anzahl Elementarladungen
const werte = (s) => { const [r, n] = TR[s.tr], R = r * 1e-6, m = rho * (4 / 3) * Math.PI * R ** 3, v = ((n * e * s.U) / d - m * g) / (6 * Math.PI * eta * R); return { r, m, v }; };
export default (el) => sim(el, {
  alt: 'Ein Öltröpfchen zwischen zwei Platten sinkt, steigt oder schwebt. Darunter die gemessenen Ladungen auf einer Achse.',
  hoehe: 350, lauf: 'gleich',
  wahl: [{ id: 'tr', name: 'Tröpfchen', werte: { A: 'A', B: 'B', C: 'C', D: 'D', E: 'E', F: 'F' }, wert: 'A' }],
  regler: [{ id: 'U', name: 'Spannung (obere Platte positiv)', min: 0, max: 700, schritt: 1, wert: 0, einheit: 'V' }],
  werte: { y: 0, liste: {} },
  start: (s) => { s.y = 0; s.liste = {}; },
  geaendert: (s, id) => { if (id === 'tr') { s.y = 0; s.regler('U', { wert: 0 }); return; } const w = werte(s); if (Math.abs(w.v) < 0.4e-6) s.liste[s.tr] = (w.m * g * d) / s.U; },
  schritt: (s, dt) => { s.y = Math.max(-500, Math.min(500, s.y + werte(s).v * 1e6 * dt)); },
  anzeige: (s) => { const w = werte(s), steht = Math.abs(w.v) < 0.4e-6; return [['Radius r', `${de(w.r)} µm`], ['Masse m', `${de(w.m * 1e15, 2)} · 10⁻¹⁵ kg`], ['Bewegung', steht ? 'schwebt' : `${w.v > 0 ? 'steigt' : 'sinkt'} mit ${de(Math.abs(w.v) * 1e6, 0)} µm/s`], ['q aus Schweben', s.liste[s.tr] ? `${de(s.liste[s.tr] * 1e19, 2)} · 10⁻¹⁹ C` : 'noch offen']]; },
  zeichne(c, s) {
    const w = werte(s), b = Math.min(c.b - 20, 420), x0 = (c.b - b) / 2, o = 30, u = 210, mx = c.b / 2, my = (o + u) / 2, y = my - (s.y / 500) * ((u - o) / 2 - 10);
    c.kasten(x0, o - 10, b, 10, c.F.rot, { r: 3 }); c.kasten(x0, u, b, 10, c.F.blau, { r: 3 });
    c.text('+', x0 + 10, o + 11, { fett: true, gr: 18, farbe: c.F.rot }); c.text('−', x0 + 10, u - 11, { fett: true, gr: 18, farbe: c.F.blau });
    c.text('Plattenabstand 6 mm', mx, 9, { gr: 12, farbe: c.F.grau });
    c.linie(x0 + 26, my, x0 + b - 26, my, c.F.linie, 1, [3, 5]);
    const G = w.m * g, Fel = G + w.v * 6 * Math.PI * eta * w.r * 1e-6, L = (F) => Math.min(62, (F / G) * 36);
    if (s.U > 0) { c.pfeil(mx, y, mx, y - L(Fel), c.F.rot, { dicke: 3.5 }); c.text('F', mx + 18, y - L(Fel) * 0.6, { fett: true, farbe: c.F.rot, gr: 13 }); c.text('el', mx + 23, y - L(Fel) * 0.6 + 4, { aus: 'left', fett: true, farbe: c.F.rot, gr: 10 }); }
    c.pfeil(mx, y, mx, y + 36, c.F.rot, { dicke: 3.5 }); c.text('F', mx + 18, y + 28, { fett: true, farbe: c.F.rot, gr: 13 }); c.text('G', mx + 23, y + 32, { aus: 'left', fett: true, farbe: c.F.rot, gr: 10 });
    c.kreis(mx, y, 8, c.F.gelb, c.F.text, 1.5); c.text('−', mx, y + 0.5, { fett: true, gr: 13 });
    // gemessene Ladungen
    const a = 22, z = c.b - 22, yy = c.h - 46, X = (q) => a + (q / 10e-19) * (z - a);
    c.text('gemessene Ladungen q in 10⁻¹⁹ C', a - 10, yy - 42, { aus: 'left', gr: 12, farbe: c.F.grau });
    c.linie(a, yy, z, yy, c.F.text, 1.5);
    for (let i = 0; i <= 10; i += 1) { c.linie(X(i * 1e-19), yy - 4, X(i * 1e-19), yy + 4, c.F.text, 1); c.text(String(i), X(i * 1e-19), yy + 17, { gr: 11, farbe: c.F.grau }); }
    for (const [n, q] of Object.entries(s.liste)) { c.kreis(X(q), yy, 5, c.F.violett); c.text(n, X(q), yy - 17, { fett: true, gr: 12 }); }
    if (!Object.keys(s.liste).length) c.text('Bringe ein Tröpfchen zum Schweben.', c.b / 2, c.h - 11, { gr: 12, farbe: c.F.grau });
  },
});
