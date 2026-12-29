// Zwei Wassermengen mit Wärmekontakt: Die Temperaturen gleichen sich an
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const ende = (s) => (s.ma * s.Ta + s.mb * s.Tb) / (s.ma + s.mb);
// Ausgleich nach Newton: Unterschied nimmt exponentiell ab, schneller bei kleinen Mengen
const temp = (s, T0, min) => ende(s) + (T0 - ende(s)) * Math.exp((-min * (s.ma + s.mb)) / (s.ma * s.mb * 12));
const DAUER = 30;

export default (el) => sim(el, {
  alt: 'Zwei Gefäße mit Wasser berühren sich. Ein Diagramm zeigt, wie sich ihre Temperaturen angleichen.', hoehe: (b) => Math.min(360, Math.max(300, b * 0.56)), lauf: true, tempo: 3,
  regler: [{ id: 'Ta', name: 'Gefäß A am Anfang', min: 40, max: 90, schritt: 5, wert: 80, einheit: '°C' }, { id: 'Tb', name: 'Gefäß B am Anfang', min: 5, max: 35, schritt: 5, wert: 20, einheit: '°C' }, { id: 'ma', name: 'Wasser in A', min: 1, max: 4, schritt: 1, wert: 1, einheit: 'kg' }, { id: 'mb', name: 'Wasser in B', min: 1, max: 4, schritt: 1, wert: 1, einheit: 'kg' }],
  geaendert: (s) => { s.halt(); s.t = 0; s.fertig = false; },
  schritt: (s) => { if (s.t >= DAUER) { s.t = DAUER; s.fertig = true; return 'halt'; } },
  anzeige: (s) => [['Zeit', `${de(s.t, 0)} min`], ['A', `${de(temp(s, s.Ta, s.t), 0)} °C`], ['B', `${de(temp(s, s.Tb, s.t), 0)} °C`]],
  zeichne(c, s) {
    const w = c.b, mitte = w / 2;
    const gefaess = (x, b, m, T, name) => {
      const h = 14 + m * 12;
      c.kasten(x, 78 - h, b, h, c.F.wasser); c.ctx.globalAlpha = Math.max(0, (T - 20) / 110); c.kasten(x, 78 - h, b, h, c.F.rot); c.ctx.globalAlpha = 1;
      c.zug([[x, 8], [x, 78], [x + b, 78], [x + b, 8]], c.F.text, 2.5);
      c.text(`${name}: ${de(T, 0)} °C`, x + b / 2, 78 - h / 2, { grund: true, fett: true });
    };
    const b = Math.min(150, mitte - 30), Ta = temp(s, s.Ta, s.t), Tb = temp(s, s.Tb, s.t);
    gefaess(mitte - b - 1, b, s.ma, Ta, 'A'); gefaess(mitte + 1, b, s.mb, Tb, 'B');
    if (Ta - Tb > 1) c.pfeil(mitte - 16, 16, mitte + 18, 16, c.F.orange, { dicke: 4 });
    const kurve = (T0) => Array.from({ length: Math.floor(s.t * 4) + 2 }, (_, i) => { const m = Math.min(s.t, i / 4); return [m, temp(s, T0, m)]; });
    const d = c.diagramm({ x: 34, y: 108, b: w - 50, h: c.h - 140, xMax: DAUER, yMax: 100, xName: 'Zeit in min', yName: 'Temperatur in °C', kurven: [{ p: kurve(s.Ta), farbe: c.F.rot }, { p: kurve(s.Tb), farbe: c.F.blau }], punkte: [{ x: s.t, y: Ta, farbe: c.F.rot }, { x: s.t, y: Tb, farbe: c.F.blau }] });
    c.text('A', d.x(0) + 12, d.y(s.Ta) - 10, { farbe: c.F.rot, fett: true }); c.text('B', d.x(0) + 12, d.y(s.Tb) + 12, { farbe: c.F.blau, fett: true });
  },
});
