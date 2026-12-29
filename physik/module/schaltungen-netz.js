// Zwei Widerstände in Reihe oder parallel: alle Spannungen, Ströme und Leistungen
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
import { male, draht, punkt, HALB } from './schaltzeichen.js';
function werte(s) {
  if (s.art === 'reihe') { const R = s.r1 + s.r2, I = s.u / R; return { R, I, I1: I, I2: I, U1: I * s.r1, U2: I * s.r2 }; }
  const I1 = s.u / s.r1, I2 = s.u / s.r2; return { R: s.u / (I1 + I2), I: I1 + I2, I1, I2, U1: s.u, U2: s.u };
}
const mA = (i) => `${de(i * 1000, 0)} mA`, V = (u) => `${de(u, 1)} V`;
export default (el) => sim(el, {
  alt: 'Schaltplan mit zwei Widerständen in Reihen- oder Parallelschaltung und allen Messwerten.', hoehe: 340,
  wahl: [{ id: 'art', name: 'Schaltung', werte: { reihe: 'Reihe', parallel: 'Parallel' }, wert: 'reihe' }],
  regler: [{ id: 'u', name: 'Spannung U', min: 1, max: 12, schritt: 1, wert: 6, einheit: 'V' }, { id: 'r1', name: 'Widerstand R₁', min: 10, max: 200, schritt: 10, wert: 40, einheit: 'Ω' }, { id: 'r2', name: 'Widerstand R₂', min: 10, max: 200, schritt: 10, wert: 80, einheit: 'Ω' }],
  anzeige: (s) => { const w = werte(s); return [['Ersatzwiderstand', `${de(w.R, 1)} Ω`], ['Gesamtstromstärke', mA(w.I)], ['Leistung an R₁', `${de(w.U1 * w.I1, 2)} W`], ['Leistung an R₂', `${de(w.U2 * w.I2, 2)} W`]]; },
  zeichne(c, s) {
    const br = Math.min(c.b - 24, 460), x0 = (c.b - br) / 2, x1 = x0 + br, m = c.b / 2, y0 = 40, w = werte(s);
    const O = c.F.orange, P = c.F.violett, werteText = (x, y, n, R, U, I) => { c.text(`R${n} = ${R} Ω`, x, y, { gr: 12 }); c.text(`U${n} = ${V(U)}`, x, y + 17, { gr: 12, farbe: P, fett: true }); c.text(`I${n} = ${mA(I)}`, x, y + 34, { gr: 12, farbe: O, fett: true }); };
    const quelle = () => { male(c, 'quelle', m, y0); c.text(`U = ${V(s.u)}`, m, y0 - 26, { farbe: P, fett: true }); c.text('+', m - 16, y0 + 19, { fett: true }); c.text('−', m + 16, y0 + 19, { fett: true }); };
    const gesamt = (y) => { c.pfeil(x0, y - 16, x0, y + 16, O, { dicke: 3 }); c.text(`I = ${mA(w.I)}`, x0 + 10, y, { aus: 'left', farbe: O, fett: true, gr: 12 }); };
    let teil, gross, f;
    if (s.art === 'reihe') {
      const y1 = 138, a = x0 + br * 0.28, b = x0 + br * 0.72;
      draht(c, [[m - HALB, y0], [x0, y0], [x0, y1], [x1, y1], [x1, y0], [m + HALB, y0]]);
      quelle(); male(c, 'widerstand', a, y1); male(c, 'widerstand', b, y1); gesamt(88);
      werteText(a, y1 + 24, '₁', s.r1, w.U1, w.I1); werteText(b, y1 + 24, '₂', s.r2, w.U2, w.I2);
      teil = w.U1 / s.u; gross = 'Die Spannung teilt sich auf'; f = P;
    } else {
      const y1 = 108, y2 = 196;
      draht(c, [[m - HALB, y0], [x0, y0], [x0, y2], [x1, y2], [x1, y0], [m + HALB, y0]]); draht(c, [[x0, y1], [x1, y1]]); punkt(c, x0, y1); punkt(c, x1, y1);
      quelle(); male(c, 'widerstand', m, y1); male(c, 'widerstand', m, y2); gesamt(74);
      for (const [y, n, R, U, I] of [[y1, '₁', s.r1, w.U1, w.I1], [y2, '₂', s.r2, w.U2, w.I2]]) {
        c.text(`R${n} = ${R} Ω`, m, y - 19, { gr: 12 });
        c.text(`U${n} = ${V(U)}`, m - 28, y + 19, { aus: 'right', gr: 12, farbe: P, fett: true }); c.text(`I${n} = ${mA(I)}`, m + 28, y + 19, { aus: 'left', gr: 12, farbe: O, fett: true });
      }
      teil = w.I1 / w.I; gross = 'Der Strom teilt sich auf'; f = O;
    }
    const yb = 270, bx = x0, bb = br;
    c.text(gross, m, yb - 14, { gr: 12 });
    c.kasten(bx, yb, bb * teil, 22, f, { r: 4 }); c.kasten(bx + bb * teil, yb, bb * (1 - teil), 22, c.F.grund, { rand: f, r: 4 });
    const k = s.art === 'reihe' ? 'U' : 'I';
    c.text(`${k}₁: ${de(teil * 100, 0)} %`, bx, yb + 38, { aus: 'left', gr: 12 }); c.text(`${k}₂: ${de(100 - Math.round(teil * 100), 0)} %`, bx + bb, yb + 38, { aus: 'right', gr: 12 });
  },
});
