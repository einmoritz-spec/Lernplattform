// Gleiche Lampe an Wechselspannung und an Gleichspannung: mittlere Leistung vergleichen
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const R = 10, SPITZE = 10; // Widerstand in Ω, Scheitelwert in V
export default (el) => sim(el, {
  alt: 'Leistung einer Lampe an Wechselspannung und an Gleichspannung im Verlauf der Zeit.', hoehe: 250,
  regler: [{ id: 'U', name: 'Gleichspannung', min: 0, max: 10, schritt: 0.1, wert: 4, einheit: 'V' }],
  anzeige: (s) => { const g = (s.U * s.U) / R, w = (SPITZE * SPITZE) / R / 2, d = g - w; return [['Mittlere Leistung bei Wechselspannung', `${de(w, 1)} W`], ['Leistung bei Gleichspannung', `${de(g, 1)} W`], ['Vergleich', Math.abs(d) < 0.15 ? 'gleich hell' : d > 0 ? 'Gleichstrom heller' : 'Wechselstrom heller']]; },
  zeichne(c, s) {
    const x = 40, y = 30, b = c.b - 54, h = c.h - y - 36, p = [];
    for (let i = 0; i <= 400; i++) { const t = i / 10; p.push([t, ((SPITZE * Math.sin((2 * Math.PI * t) / 20)) ** 2) / R]); }
    const g = (s.U * s.U) / R;
    const d = c.diagramm({ x, y, b, h, xMax: 40, yMax: 11, yName: 'Leistung in W', xName: 't in ms', kurven: [{ p, farbe: c.F.violett }, { p: [[0, 5], [40, 5]], farbe: c.F.violett, strich: [6, 5], dicke: 2 }, { p: [[0, g], [40, g]], farbe: c.F.blau, dicke: 3 }] });
    c.text('Wechselspannung', d.x(30), y - 14, { farbe: c.F.violett, fett: true, gr: 12 });
    c.text('Gleichspannung', d.x(20), d.y(g) - 10, { farbe: c.F.blau, fett: true, gr: 12, grund: true });
  },
});
