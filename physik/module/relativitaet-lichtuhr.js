// Zwei gleiche Lichtuhren: eine ruht, eine fliegt. Das Licht ist in beiden gleich schnell gezeichnet.
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const HOCH = 130, C = 160; // Spiegelabstand und Lichtgeschwindigkeit in px bzw. px/s
const zickzack = (u) => { const r = ((u % 2) + 2) % 2; return r < 1 ? r : 2 - r; };
export default (el) => sim(el, {
  alt: 'Oben eine ruhende Lichtuhr, unten eine gleich gebaute, die nach rechts fliegt. Ihr Lichtblitz läuft schräg.', hoehe: () => 370,
  lauf: true,
  regler: [{ id: 'b', name: 'Geschwindigkeit v/c', min: 0, max: 0.95, schritt: 0.05, wert: 0.8 }],
  geaendert: (s) => { s.t = 0; },
  anzeige: (s) => { const g = 1 / Math.sqrt(1 - s.b * s.b), n = (s.t * C) / HOCH / 2; return [['Lorentzfaktor γ', de(g, 2)], ['Ticks ruhende Uhr', de(Math.floor(n))], ['Ticks bewegte Uhr', de(Math.floor(n / g))], ['Länge 1 m, bewegt', `${de(100 / g, 0)} cm`]]; },
  zeichne(c, s) {
    const w = Math.sqrt(1 - s.b * s.b), weg = (s.t * C) / HOCH; // weg in Spiegelabständen
    const uhr = (x, y0, phase, breite) => { c.linie(x - breite, y0, x + breite, y0, c.F.text, 5); c.linie(x - breite, y0 + HOCH, x + breite, y0 + HOCH, c.F.text, 5); c.kreis(x, y0 + HOCH - 7 - zickzack(phase) * (HOCH - 14), 7, c.F.gelb, c.F.orange); };
    c.text('ruht', 8, 16, { aus: 'left', fett: true });
    uhr(46, 30, weg, 22);
    c.text('Weg je Tick: 2 Spiegelabstände', 84, 95, { aus: 'left', gr: 12, farbe: c.F.grau });
    c.linie(0, 180, c.b, 180, c.F.fein, 1);
    c.text(`fliegt mit ${de(s.b, 2)} c`, 8, 198, { aus: 'left', fett: true });
    const y0 = 218, start = 30, spanne = c.b - 60, lauf = s.b * s.t * C, x = start + (lauf % spanne);
    // Lichtweg seit dem letzten Umbruch
    const p = [], t0 = s.b > 0 ? (Math.floor(lauf / spanne) * spanne) / (s.b * C) : s.t;
    for (let i = 0; i <= 200; i++) { const t = t0 + ((s.t - t0) * i) / 200; p.push([start + s.b * C * (t - t0), y0 + HOCH - 7 - zickzack((w * t * C) / HOCH) * (HOCH - 14)]); }
    c.zug(p, c.F.orange, 2, { strich: [5, 4] });
    uhr(x, y0, w * weg, 22 * w); // die Spiegel sind in Flugrichtung verkürzt
    if (s.b > 0) c.pfeil(x - 20, 362, x + 24, 362, c.F.blau);
  },
});
