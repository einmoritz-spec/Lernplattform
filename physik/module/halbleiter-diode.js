// Siliciumdiode: Grenzschicht und Kennlinie in Abhängigkeit von der Spannung (Modellkurve nach Shockley)
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const strom = (U) => 6e-6 * (Math.exp(U / 0.0466) - 1); // in mA, etwa 20 mA bei 0,7 V
const breite = (U) => Math.sqrt(Math.max(0.06, 0.75 - U) / 0.75); // 1 = ohne Spannung
const zahl = (I) => (Math.abs(I) < 0.01 ? 'fast 0 mA' : `${de(I, I < 1 ? 2 : 1)} mA`);
export default (el) => sim(el, {
  alt: 'p- und n-Gebiet einer Diode mit Grenzschicht, darunter die Kennlinie.', hoehe: 360, lauf: 'gleich',
  regler: [{ id: 'U', name: 'Spannung an der Diode', min: -4, max: 0.75, schritt: 0.05, wert: 0, einheit: 'V' }],
  start: (s) => { s.x = 0; }, schritt: (s, dt) => { s.x += dt * Math.min(1, strom(s.U) / 25) * 0.6; },
  anzeige: (s) => [['Stromstärke', zahl(strom(s.U))], ['Zustand', strom(s.U) > 0.3 ? 'Durchlass' : s.U < 0 ? 'sperrt' : 'fast kein Strom']],
  zeichne(c, s) {
    const x0 = 34, b = c.b - 68, m = x0 + b / 2, y0 = 30, h = 92, w = Math.min(b * 0.46, b * 0.09 * breite(s.U) * 2);
    c.text('p-Gebiet', x0 + b * 0.22, 14, { fett: true }); c.text('n-Gebiet', x0 + b * 0.78, 14, { fett: true });
    c.kasten(x0, y0, b / 2, h, c.F.grund, { rand: c.F.linie }); c.kasten(m, y0, b / 2, h, c.F.grund, { rand: c.F.linie });
    c.kasten(m - w / 2, y0, w, h, c.F.karte, { rand: c.F.grau, dicke: 1 });
    // ortsfeste Ladungen in der Grenzschicht
    for (let j = 0; j < 4; j++) for (let a = 9; a < w / 2; a += 15) { c.text('−', m - a, y0 + 14 + j * 21, { gr: 14, farbe: c.F.grau }); c.text('+', m + a, y0 + 14 + j * 21, { gr: 13, farbe: c.F.grau }); }
    const frei = (b - w) / 2;
    for (let k = 0; k < 20; k++) {
      const y = y0 + 12 + (k % 4) * 22, p = ((Math.floor(k / 4) + (k % 4) * 0.23) / 5 + s.x) % 1;
      c.kreis(x0 + 6 + p * (frei - 12), y, 6, c.F.karte, c.F.rot, 2.5);
      c.kreis(x0 + b - 6 - p * (frei - 12), y, 5, c.F.blau);
    }
    c.linie(4, y0 + h / 2, x0, y0 + h / 2); c.linie(x0 + b, y0 + h / 2, c.b - 4, y0 + h / 2);
    if (s.U) { c.text(s.U > 0 ? '+' : '−', 16, y0 + h / 2 - 16, { gr: 20, fett: true }); c.text(s.U > 0 ? '−' : '+', c.b - 16, y0 + h / 2 - 16, { gr: 20, fett: true }); }
    c.text('Grenzschicht', m, y0 + h + 14, { gr: 12, farbe: c.F.grau });
    const p = []; for (let U = -4; U <= 0.751; U += 0.025) p.push([U, strom(U)]);
    const d = c.diagramm({ x: 40, y: 176, b: c.b - 56, h: c.h - 176 - 34, xMin: -4, xMax: 1, yMax: 60, yName: 'I in mA', xName: 'U in V', kurven: [{ p, farbe: c.F.orange }] });
    c.kreis(d.x(s.U), d.y(strom(s.U)), 6, c.F.violett);
  },
});
