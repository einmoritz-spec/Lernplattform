// Einfacher Stromkreis mit Amperemeter und Voltmeter: Antrieb (Spannung) und Hemmung (Bauteil) verändern
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
import { male, draht, punkt, strom, HALB } from './schaltzeichen.js';
// Lämpchen für 6 V und 0,1 A: Der Widerstand wächst mit der Temperatur des Glühdrahts (Modell)
const R = { lampe: (u) => 6 + 54 * Math.sqrt(u / 6), r30: () => 30, r100: () => 100 };
const werte = (s) => { const i = s.zu ? s.u / R[s.teil](s.u) : 0; return { i, u: s.zu ? s.u : 0 }; };
const mA = (i) => `${de(i * 1000, 0)} mA`;
export default (el) => sim(el, {
  alt: 'Schaltplan mit Spannungsquelle, Schalter, Bauteil, Amperemeter in Reihe und Voltmeter parallel.', hoehe: 310, lauf: 'gleich', werte: { weg: 0 },
  wahl: [{ id: 'teil', name: 'Bauteil', werte: { lampe: 'Lämpchen', r30: '30 Ω', r100: '100 Ω' }, wert: 'lampe' }],
  regler: [{ id: 'u', name: 'Spannung der Quelle', min: 0, max: 6, schritt: 0.5, wert: 4.5, einheit: 'V' }],
  schalter: [{ id: 'zu', name: 'Schalter geschlossen', wert: true }],
  schritt: (s, dt) => { s.weg += dt * werte(s).i * 450; },
  anzeige: (s) => { const w = werte(s); return [['Stromstärke I', mA(w.i)], ['Spannung U am Bauteil', `${de(w.u)} V`]]; },
  zeichne(c, s) {
    const br = Math.min(c.b - 36, 440), x0 = (c.b - br) / 2, x1 = x0 + br, m = c.b / 2, y0 = 44, y1 = 210, yv = 270, sx = m - br * 0.2, kx = m + br * 0.22, w = werte(s);
    const weg = [[sx - HALB, y0], [x0, y0], [x0, y1], [x1, y1], [x1, y0], [sx + HALB, y0]];
    draht(c, weg); draht(c, [[m - 62, y1], [m - 62, yv], [m + 62, yv], [m + 62, y1]]);
    strom(c, weg, s.weg);
    punkt(c, m - 62, y1); punkt(c, m + 62, y1);
    male(c, 'quelle', sx, y0); male(c, s.zu ? 'schalter' : 'offen', kx, y0);
    male(c, 'amperemeter', x1, (y0 + y1) / 2, { dreh: 270 });
    male(c, s.teil === 'lampe' ? 'lampe' : 'widerstand', m, y1, { hell: s.teil === 'lampe' ? Math.min(1, (w.i * w.u) / 0.6) : 0 });
    male(c, 'voltmeter', m, yv);
    c.text('+', sx - 14, y0 - 20, { gr: 16, fett: true }); c.text('−', sx + 14, y0 - 20, { gr: 16, fett: true });
    c.text('Quelle', sx, y0 + 28, { farbe: c.F.grau, gr: 12 }); c.text('Schalter', kx, y0 + 28, { farbe: c.F.grau, gr: 12 });
    c.text(`I = ${mA(w.i)}`, x1 - 20, (y0 + y1) / 2, { aus: 'right', farbe: c.F.orange, fett: true });
    c.text(s.teil === 'lampe' ? 'Lämpchen' : `Widerstand ${s.teil.slice(1)} Ω`, m, y1 - 32);
    c.text(`U = ${de(w.u)} V`, m, yv + 27, { farbe: c.F.violett, fett: true });
    c.pfeil(x0, 100, x0, 138, c.F.orange, { dicke: 3 }); c.text('I', x0 + 12, 120, { farbe: c.F.orange, fett: true });
  },
});
