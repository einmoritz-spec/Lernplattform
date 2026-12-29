// Fernleitung: dieselbe Leistung mit verschiedenen Spannungen übertragen (vereinfachtes Modell mit einer Hin- und Rückleitung)
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const werte = (s) => { const P = s.p * 1e6, U = +s.u * 1000, I = P / U, PV = s.r * I * I; return { I, PV: PV / 1e6, anteil: (100 * PV) / P }; };
export default (el) => sim(el, {
  alt: 'Balken für eingespeiste, verlorene und ankommende Leistung einer Fernleitung.', hoehe: 240,
  wahl: [{ id: 'u', name: 'Spannung', werte: { 20: '20 kV', 110: '110 kV', 380: '380 kV' }, wert: '20' }],
  regler: [{ id: 'p', name: 'Eingespeiste Leistung', min: 10, max: 50, schritt: 5, wert: 30, einheit: 'MW' }, { id: 'r', name: 'Widerstand der Leitung', min: 1, max: 5, schritt: 0.5, wert: 4, einheit: 'Ω' }],
  anzeige: (s) => { const w = werte(s); return [['Stromstärke', `${de(w.I, 0)} A`], ['Verlustleistung', `${de(w.PV, w.PV < 0.1 ? 3 : 2)} MW`], ['Verlustanteil', `${de(w.anteil, w.anteil < 1 ? 2 : 1)} %`]]; },
  zeichne(c, s) {
    const w = werte(s), x = 16, L = c.b - 32, k = L / 50;
    const balken = (y, wert, farbe, name, text) => { c.text(name, x, y, { aus: 'left', fett: true }); c.kasten(x, y + 13, L, 30, c.F.grund, { r: 5 }); c.kasten(x, y + 13, Math.max(1.5, wert * k), 30, farbe, { r: Math.min(5, wert * k / 2) }); c.text(text, c.b - x, y, { aus: 'right' }); };
    balken(18, s.p, c.F.tuerkis, 'eingespeist', `${de(s.p)} MW`);
    balken(98, w.PV, c.F.orange, 'in der Leitung verloren', `${de(w.PV, w.PV < 0.1 ? 3 : 2)} MW`);
    balken(178, s.p - w.PV, c.F.gruen, 'kommt an', `${de(s.p - w.PV, 2)} MW`);
  },
});
