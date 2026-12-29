// Potenziometer als Spannungsteiler, wahlweise mit angeschlossenem Verbraucher
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
import { male, draht, punkt, HALB } from './schaltzeichen.js';
const R = 100, RL = 100; // Potenziometer und Verbraucher in Ohm
function aus(x, U, last) {
  let unten = x * R; const oben = R - unten;
  if (last) unten = (unten * RL) / (unten + RL);
  return (U * unten) / (oben + unten);
}
const schmal = (b) => b < 520;
export default (el) => sim(el, {
  alt: 'Schaltplan eines Potenziometers als Spannungsteiler und Diagramm der abgegriffenen Spannung.', hoehe: (b) => (schmal(b) ? 380 : 300),
  regler: [{ id: 'x', name: 'Stellung des Schleifers', min: 0, max: 100, schritt: 5, wert: 50, einheit: '%' }, { id: 'u', name: 'Spannung der Quelle', min: 1, max: 12, schritt: 1, wert: 6, einheit: 'V' }],
  schalter: [{ id: 'last', name: 'Verbraucher mit 100 Ω anschließen', wert: false }],
  anzeige: (s) => [['Abgegriffene Spannung', `${de(aus(s.x / 100, s.u, s.last), 2)} V`], ['Widerstand unter dem Schleifer', `${s.x} Ω von ${R} Ω`]],
  zeichne(c, s) {
    const sm = schmal(c.b), bs = sm ? Math.min(c.b, 340) : c.b * 0.52, x0 = sm ? (c.b - bs) / 2 : 0;
    const q = x0 + 34, p = x0 + bs * 0.38, v = x0 + bs * 0.66, l = x0 + bs - 30, y0 = 34, y1 = 184, m = (y0 + y1) / 2, ua = aus(s.x / 100, s.u, s.last);
    const top = m - 45, bot = m + 45, ys = bot - (s.x / 100) * 90, ax = p + 34, ende = s.last ? l : v;
    draht(c, [[q, m - HALB], [q, y0], [p, y0], [p, top]]); draht(c, [[q, m + HALB], [q, y1], [ende, y1]]); draht(c, [[p, bot], [p, y1]]);
    draht(c, [[p + 9, ys], [ax, ys], [ax, y0 + 30], [ende, y0 + 30], [ende, m - HALB]]); draht(c, [[v, y0 + 30], [v, m - HALB]]); draht(c, [[v, m + HALB], [v, y1]]);
    if (s.last) { draht(c, [[l, m + HALB], [l, y1]]); punkt(c, v, y0 + 30); punkt(c, v, y1); male(c, 'widerstand', l, m, { dreh: 90 }); c.text('100 Ω', l, y1 + 16, { gr: 12 }); }
    punkt(c, p, y1);
    male(c, 'quelle', q, m, { dreh: 90 }); c.text('+', q - 22, m - 14, { fett: true }); c.text('−', q - 22, m + 14, { fett: true });
    c.kasten(p - 9, top, 18, 90, c.F.karte, { rand: c.F.text }); c.kasten(p - 7, ys, 14, bot - ys, c.F.violett);
    c.pfeil(p + 30, ys, p + 9, ys, c.F.text, { dicke: 2 });
    male(c, 'voltmeter', v, m, { dreh: 90 });
    c.text(`${s.u} V`, q, y1 + 16, { farbe: c.F.violett, fett: true }); c.text('Poti', p, y1 + 16, { gr: 12 }); c.text(`${de(ua, 1)} V`, v, y1 + 16, { farbe: c.F.violett, fett: true });
    const dx = sm ? 40 : bs + 40, dy = sm ? 236 : 34, db = c.b - dx - 20, dh = sm ? c.h - dy - 40 : c.h - 74;
    const k = (last) => Array.from({ length: 51 }, (_, i) => [i * 2, aus(i / 50, s.u, last)]);
    c.diagramm({ x: dx, y: dy, b: db, h: dh, xMax: 100, yMax: 12, xName: 'Stellung in %', yName: 'abgegriffen in V', kurven: s.last ? [{ p: k(false), farbe: c.F.grau, strich: [5, 5], dicke: 1.5 }, { p: k(true), farbe: c.F.violett }] : [{ p: k(false), farbe: c.F.violett }], punkte: [{ x: s.x, y: ua, farbe: c.F.violett, r: 6 }] });
  },
});
