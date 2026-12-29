// Idealer Transformator mit Lastwiderstand: Übersetzung und Rückwirkung auf die Primärseite
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const U1 = 12;
const rechne = (s) => { const U2 = (U1 * s.N2) / s.N1, I2 = s.last ? U2 / s.R : 0; return { U2, I2, I1: (I2 * s.N2) / s.N1, P: U2 * I2 }; };
export default (el) => sim(el, {
  alt: 'Transformator mit zwei Spulen auf einem Eisenkern und einem Lastwiderstand.', hoehe: () => 280,
  regler: [
    { id: 'N1', name: 'Windungen Primärspule', min: 250, max: 1000, schritt: 250, wert: 500 },
    { id: 'N2', name: 'Windungen Sekundärspule', min: 250, max: 1500, schritt: 250, wert: 1000 },
    { id: 'R', name: 'Lastwiderstand', min: 10, max: 200, schritt: 10, wert: 100, einheit: 'Ω' },
  ],
  schalter: [{ id: 'last', name: 'Last angeschlossen', wert: true }],
  anzeige: (s) => { const e = rechne(s); return [['P primär = U₁·I₁', `${de(U1 * e.I1, 2)} W`], ['P sekundär = U₂·I₂', `${de(e.P, 2)} W`]]; },
  zeichne(c, s) {
    const e = rechne(s), mx = c.b / 2, w = Math.min(c.b - 150, 210), l = mx - w / 2, r = mx + w / 2, y = 24, h = 160;
    c.kasten(l, y, w, h, c.F.metall, { r: 6 }); c.kasten(l + 30, y + 30, w - 60, h - 60, c.F.karte, { r: 4 });
    const spule = (x, N) => { const n = Math.round(N / 125) + 1, hoch = 92; for (let i = 0; i < n; i++) { const yy = y + 34 + (hoch * (i + 0.5)) / n; c.linie(x - 7, yy + 3, x + 37, yy - 3, c.F.braun, 3); } };
    spule(l, s.N1); spule(r - 30, s.N2);
    const ya = y + 34, yb = y + 126, xa = l - 40, xb = r + 40;
    c.zug([[l - 7, ya], [xa, ya], [xa, yb], [l - 7, yb]], c.F.text, 2);
    c.zug([[r + 7, ya], [xb, ya], [xb, s.last ? yb : (ya + yb) / 2 - 10], ...(s.last ? [[r + 7, yb]] : [])], c.F.text, 2);
    if (!s.last) c.zug([[xb, (ya + yb) / 2 + 18], [xb, yb], [r + 7, yb]], c.F.text, 2);
    c.kreis(xa, (ya + yb) / 2, 14, c.F.karte, c.F.text); c.text('~', xa, (ya + yb) / 2, { gr: 20, fett: true });
    if (s.last) { c.kasten(xb - 9, (ya + yb) / 2 - 24, 18, 48, c.F.karte, { rand: c.F.text }); c.text('R', xb, (ya + yb) / 2, { gr: 12 }); }
    const spalte = (x, U, I, N) => { c.text(`N = ${de(N)}`, x, y + h + 24, { fett: true }); c.text(`U = ${de(U, 1)} V`, x, y + h + 46, { farbe: c.F.violett, fett: true, gr: 15 }); c.text(`I = ${de(I, 3)} A`, x, y + h + 68, { farbe: c.F.orange, fett: true, gr: 15 }); };
    spalte(c.b * 0.25, U1, e.I1, s.N1); spalte(c.b * 0.75, e.U2, e.I2, s.N2);
  },
});
