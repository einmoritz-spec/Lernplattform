// Teilchenmodell eines Metalldrahts: Elektronen treiben zum Pluspol und stoßen mit den schwingenden Atomrümpfen
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const rel = (T) => 1 + 0.004 * (T - 20); // Widerstand eines Metalls im Vergleich zu 20 °C, Näherung
export default (el) => sim(el, {
  alt: 'Atomrümpfe in einem Gitter, dazwischen wandern Elektronen.', hoehe: 250, lauf: 'gleich', werte: { e: [] },
  regler: [{ id: 'u', name: 'Spannung', min: 0, max: 6, schritt: 0.5, wert: 3, einheit: 'V' }, { id: 'T', name: 'Temperatur', min: 20, max: 500, schritt: 20, wert: 20, einheit: '°C' }],
  start: (s) => { s.e = Array.from({ length: 22 }, (_, i) => ({ x: (i * 0.618) % 1, y: (i % 4) + 0.5, p: i * 2.4 })); },
  schritt: (s, dt) => { for (const e of s.e) e.x = (((e.x - (dt * 0.035 * s.u) / rel(s.T)) % 1) + 1) % 1; },
  anzeige: (s) => [['Widerstand im Vergleich zu 20 °C', `${de(rel(s.T), 1)}-fach`], ['Stromstärke im Vergleich zu 3 V und 20 °C', `${de(s.u / 3 / rel(s.T), 2)}-fach`]],
  zeichne(c, s) {
    const x0 = 30, b = c.b - 60, y0 = 36, h = c.h - 72, n = Math.max(5, Math.round(b / 58)), amp = 1.5 + (s.T - 20) / 60;
    c.kasten(x0, y0, b, h, c.F.grund, { r: 8, rand: c.F.linie });
    for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) {
      const p = i * 7 + j * 3, x = x0 + ((i + 0.5) * b) / n + amp * Math.sin(s.t * 17 + p), y = y0 + ((j + 1) * h) / 4 + amp * Math.cos(s.t * 13 + p * 2);
      c.kreis(x, y, 11, c.F.metall); c.text('+', x, y + 1, { gr: 15, fett: true, farbe: c.F.karte });
    }
    for (const e of s.e) c.kreis(x0 + 6 + e.x * (b - 12), y0 + (e.y * h) / 4 + Math.sin(s.t * 6 + e.p) * (h / 16), 4.5, c.F.blau);
    c.text('+', 14, y0 + h / 2, { gr: 22, fett: true, farbe: c.F.rot }); c.text('−', c.b - 14, y0 + h / 2, { gr: 22, fett: true, farbe: c.F.blau });
    c.kreis(x0 + 6, 18, 4.5, c.F.blau); c.text('Elektron', x0 + 16, 18, { aus: 'left', gr: 12 });
    c.kreis(x0 + 96, 18, 8, c.F.metall); c.text('Atomrumpf', x0 + 109, 18, { aus: 'left', gr: 12 });
    if (s.u) c.pfeil(c.b / 2 + 38, c.h - 17, c.b / 2 - 38, c.h - 17, c.F.blau, { dicke: 3 });
    c.text(s.u ? 'Elektronen' : 'keine Wanderung', c.b / 2 + (s.u ? 48 : 0), c.h - 17, { aus: s.u ? 'left' : 'center', gr: 12 });
  },
});
