// Senkrechter Wurf im fahrenden Zug, gesehen vom Bahnsteig oder aus dem Zug
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const G = 9.81, V0 = 5, DAUER = (2 * V0) / G;
export default (el) => sim(el, {
  alt: 'Ein Ball wird in einem Zugwagen senkrecht hochgeworfen. Seine Spur wird gezeichnet.', hoehe: 180, lauf: true, tempo: 0.5,
  wahl: [{ id: 'sicht', name: 'Gesehen', werte: { steig: 'vom Bahnsteig', zug: 'aus dem Zug' }, wert: 'steig' }],
  regler: [{ id: 'v', name: 'Geschwindigkeit des Zuges', min: 0, max: 8, schritt: 1, wert: 6, einheit: 'm/s' }],
  geaendert: (s) => { s.t = 0; s.halt(); },
  schritt: (s) => { if (s.t >= DAUER) { s.t = DAUER; s.fertig = true; return 'halt'; } },
  anzeige: (s) => [['Bahnform', s.sicht === 'zug' || s.v === 0 ? 'senkrechte Gerade' : 'Parabel'], ['Waagerecht zurückgelegt', `${de(s.sicht === 'zug' ? 0 : s.v * DAUER, 1)} m`]],
  zeichne(c, s) {
    const k = (c.b - 20) / 14, boden = c.h - 40, t = Math.min(s.t, DAUER), v = s.sicht === 'zug' ? 0 : s.v;
    const wx = 10 + 3 * k + (s.sicht === 'zug' ? 4 * k : 0), hoch = (t2) => boden - 34 - (V0 * t2 - (G / 2) * t2 * t2) * Math.min(k, 100);
    const X = (t2) => wx + v * t2 * k, mitte = X(t);
    // Wagen
    c.kasten(mitte - 2.6 * k, 26, 5.2 * k, boden - 26, c.F.grund, { r: 10, rand: c.F.grau });
    c.kreis(mitte - 1.6 * k, boden + 8, 8, c.F.text); c.kreis(mitte + 1.6 * k, boden + 8, 8, c.F.text);
    c.linie(0, boden + 17, c.b, boden + 17, c.F.grau, 2);
    for (let i = 0; i <= 14; i += 2) { const px = s.sicht === 'zug' ? 10 + ((((i - s.v * t) % 14) + 14) % 14) * k : 10 + i * k; c.linie(px, boden + 17, px, boden + 27, c.F.grau, 3); }
    const spur = []; for (let i = 0; i <= 40; i++) { const t2 = (t * i) / 40; spur.push([X(t2), hoch(t2)]); }
    c.zug(spur, c.F.violett, 2.5, { strich: [6, 5] });
    c.kreis(X(t), hoch(t), 9, c.F.gelb, c.F.text);
    c.text(!s.v ? 'Der Zug steht.' : s.sicht === 'zug' ? 'Die Schwellen ziehen nach hinten.' : 'Der Wagen fährt nach rechts.', c.b / 2, 12, { gr: 12, farbe: c.F.grau });
  },
});
