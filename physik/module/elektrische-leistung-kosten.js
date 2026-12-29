// Energie als Fläche: Leistung mal Zeit, dazu Jahresverbrauch und Kosten
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const GER = { led: 10, tv: 100, pc: 300, hl: 2000 };
const jahr = (s) => (s.p * s.h * 365) / 1000;
export default (el) => sim(el, {
  alt: 'Diagramm mit Zeit nach rechts und Leistung nach oben. Die Fläche des Rechtecks ist die Energie an einem Tag.', hoehe: (b) => Math.max(260, Math.min(320, b * 0.55)),
  wahl: [{ id: 'ger', name: 'Gerät', werte: { led: 'LED-Lampe', tv: 'Fernseher', pc: 'Spiele-PC', hl: 'Heizlüfter' }, wert: 'tv' }],
  regler: [{ id: 'p', name: 'Leistung', min: 10, max: 2000, schritt: 10, wert: 100, einheit: 'W' }, { id: 'h', name: 'Betrieb pro Tag', min: 0, max: 24, schritt: 0.5, wert: 4, einheit: 'h' }, { id: 'ct', name: 'Preis für 1 kWh', min: 25, max: 50, schritt: 1, wert: 35, einheit: 'ct' }],
  geaendert: (s, id) => { if (id === 'ger') { s.p = GER[s.ger]; el.querySelector('[data-r="p"]').value = s.p; } else if (id === 'p') s.ger = ''; },
  anzeige: (s) => [['Energie pro Tag', `${de((s.p * s.h) / 1000, 2)} kWh`], ['Energie pro Jahr', `${de(jahr(s), 0)} kWh`], ['Kosten pro Jahr', `${((jahr(s) * s.ct) / 100).toFixed(2).replace('.', ',')} €`]],
  zeichne(c, s) {
    const d = c.diagramm({ x: 46, y: 32, b: c.b - 62, h: c.h - 80, xMax: 24, yMax: 2000, xName: 'Zeit in h', yName: 'Leistung in W' });
    const x = d.x(0), y = d.y(s.p), w = d.x(s.h) - x, h = d.y(0) - y;
    if (s.h > 0) { c.ctx.globalAlpha = 0.35; c.kasten(x, y, w, h, c.F.orange); c.ctx.globalAlpha = 1; c.zug([[x, y], [x + w, y], [x + w, y + h]], c.F.orange, 2.5); }
    c.text('Fläche = Energie pro Tag', c.b - 14, 44, { aus: 'right', grund: true, farbe: c.F.orange, fett: true });
  },
});
