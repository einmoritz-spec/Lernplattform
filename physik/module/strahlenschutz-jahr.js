// Jahresdosis zusammensetzen: natürliche und medizinische Anteile als Balken
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const CT = { keine: 0, kopf: 2, brust: 5, bauch: 12 };
const posten = (s, F) => [
  ['Radon', 1.1 * s.radon / 50, F.violett], ['Boden, Nahrung', 0.7, F.braun], ['Weltall', 0.3, F.blau],
  ['Flüge', s.flug * 0.1, F.tuerkis], ['Untersuchung', CT[s.ct], F.orange],
];
const summe = (s) => posten(s, {}).reduce((a, p) => a + p[1], 0);
export default (el) => sim(el, {
  alt: 'Balken für die Anteile der jährlichen Strahlendosis.', hoehe: 250,
  wahl: [{ id: 'ct', name: 'Computertomografie in diesem Jahr', werte: { keine: 'keine', kopf: 'Kopf', brust: 'Brustkorb', bauch: 'Bauch' }, wert: 'keine' }],
  regler: [{ id: 'radon', name: 'Radon in der Wohnung', min: 10, max: 300, schritt: 10, wert: 50, einheit: 'Bq/m³' }, { id: 'flug', name: 'Flüge Frankfurt–New York und zurück', min: 0, max: 10, schritt: 1, wert: 0 }],
  anzeige: (s) => [['Jahresdosis (Modellwerte)', `${de(summe(s), 1)} mSv`]],
  zeichne(c, s) {
    const p = posten(s, c.F), max = Math.max(4, Math.ceil(Math.max(...p.map((q) => q[1])))), x0 = 108, b = c.b - x0 - 62, h = (c.h - 30) / p.length;
    const X = (v) => x0 + (v / max) * b;
    const schritt = max > 8 ? 2 : 1;
    for (let v = 0; v <= max; v += schritt) { c.linie(X(v), 6, X(v), c.h - 26, c.F.fein, 1); c.text(de(v), X(v), c.h - 14, { gr: 11, farbe: c.F.grau }); }
    c.text('mSv', c.b - 6, c.h - 14, { gr: 11, farbe: c.F.grau, aus: 'right' });
    p.forEach(([n, v, farbe], i) => {
      const y = 6 + i * h;
      c.text(n, x0 - 8, y + h / 2, { aus: 'right', gr: 12 });
      c.kasten(x0, y + h * 0.18, Math.max(v ? 2 : 0, X(v) - x0), h * 0.64, farbe, { r: 3 });
      c.text(de(v, 1), X(v) + 6, y + h / 2, { aus: 'left', gr: 12, fett: true });
    });
    c.linie(x0, 6, x0, c.h - 26, c.F.grau, 1.5);
  },
});
