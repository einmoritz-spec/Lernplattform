// Zwei Autos und ein Baum, betrachtet von wählbaren Bezugssystemen
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const vBeob = (s) => ({ boden: 0, a: s.a, b: s.b })[s.wer];
const RAUM = 60; // Breite des Ausschnitts in m
export default (el) => sim(el, {
  alt: 'Zwei Autos auf zwei Spuren und Bäume am Straßenrand, gesehen aus dem gewählten Bezugssystem.', hoehe: 260, lauf: 'gleich',
  wahl: [{ id: 'wer', name: 'Beobachter', werte: { boden: 'am Straßenrand', a: 'in Auto A', b: 'in Auto B' }, wert: 'boden' }],
  regler: [{ id: 'a', name: 'Geschwindigkeit von Auto A', min: -15, max: 15, schritt: 1, wert: 10, einheit: 'm/s' }, { id: 'b', name: 'Geschwindigkeit von Auto B', min: -15, max: 15, schritt: 1, wert: 4, einheit: 'm/s' }],
  anzeige: (s) => { const o = vBeob(s), t = (v) => (v === o ? '0 m/s' : `${de(Math.abs(v - o))} m/s nach ${v > o ? 'rechts' : 'links'}`); return [['Auto A', t(s.a)], ['Auto B', t(s.b)], ['Baum', t(0)]]; },
  zeichne(c, s) {
    const k = c.b / RAUM, o = vBeob(s), lage = (x0, v) => ((((x0 + (v - o) * s.t) % RAUM) + RAUM) % RAUM) * k;
    for (const x0 of [8, 38]) for (const d of [-c.b, 0, c.b]) { const x = lage(x0, 0) + d; c.kasten(x - 3, 40, 6, 26, c.F.braun); c.kreis(x, 30, 18, c.F.gruen); }
    c.kasten(0, 66, c.b, c.h - 76, c.F.grund);
    for (let i = 0; i < 12; i++) for (const d of [-c.b, 0]) c.kasten(lage(i * 5, 0) + d, 155, 2 * k, 3, c.F.linie);
    const auto = (x0, v, y, farbe, name) => {
      for (const d of [-c.b, 0, c.b]) { const x = lage(x0, v) + d; c.kasten(x - 34, y, 68, 24, farbe, { r: 8 }); c.kreis(x - 19, y + 25, 8, c.F.text); c.kreis(x + 19, y + 25, 8, c.F.text); c.text(name, x, y + 12, { farbe: c.F.karte, fett: true });
        if (v !== o) { const l = (v - o) * 3; c.pfeil(x - l / 2, y - 12, x + l / 2, y - 12, c.F.blau); } }
    };
    auto(20, s.a, 100, c.F.tuerkis, 'A'); auto(40, s.b, 190, c.F.braun, 'B');
    c.text('Pfeile: Geschwindigkeit für diesen Beobachter', c.b / 2, c.h - 10, { gr: 12, farbe: c.F.grau, grund: true });
  },
});
