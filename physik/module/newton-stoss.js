// Zwei auf Rollen stoßen sich ab: gleiche Kraft, verschiedene Beschleunigung
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const TS = 0.5; // Dauer des Abstoßens in s
const weg = (a, t) => (t < TS ? 0.5 * a * t * t : 0.5 * a * TS * TS + a * TS * (t - TS));
export default (el) => sim(el, {
  alt: 'Zwei Personen auf Rollen stoßen sich voneinander ab und rollen auseinander.', hoehe: 250, lauf: true,
  regler: [{ id: 'm1', name: 'Masse links', min: 30, max: 90, schritt: 10, wert: 40, einheit: 'kg' }, { id: 'm2', name: 'Masse rechts', min: 30, max: 90, schritt: 10, wert: 80, einheit: 'kg' }, { id: 'F', name: 'Kraft beim Abstoßen', min: 40, max: 160, schritt: 20, wert: 120, einheit: 'N' }],
  geaendert: (s) => { s.halt(); s.t = 0; s.fertig = false; },
  schritt: (s) => { if (s.t >= 2) { s.t = 2; s.fertig = true; return 'halt'; } },
  anzeige: (s) => [['a links', `${de(s.F / s.m1, 1)} m/s²`], ['a rechts', `${de(s.F / s.m2, 1)} m/s²`], ['Tempo links', `${de((s.F / s.m1) * Math.min(s.t, TS), 1)} m/s`], ['Tempo rechts', `${de((s.F / s.m2) * Math.min(s.t, TS), 1)} m/s`]],
  zeichne(c, s) {
    const m = c.b / 2, y = 190, px = (c.b / 2 - 85) / 4.7, stoss = s.t <= TS;
    c.linie(8, y + 9, c.b - 8, y + 9, c.F.linie, 3);
    c.linie(m, y + 4, m, y + 18, c.F.grau, 2); c.text('Start', m, y + 32, { gr: 12, farbe: c.F.grau });
    for (const [v, masse, farbe, name] of [[-1, s.m1, c.F.violett, 'links'], [1, s.m2, c.F.tuerkis, 'rechts']]) {
      const r = 12 + masse / 9, x = m + v * (r + 2 + weg(s.F / masse, s.t) * px);
      c.kreis(x - 9, y + 1, 7, c.F.text); c.kreis(x + 9, y + 1, 7, c.F.text);
      c.kreis(x, y - 6 - r, r, farbe); c.text(`${masse} kg`, x, y - 6 - r, { farbe: c.F.karte, fett: true, gr: 12 });
      if (stoss) { const l = s.F * 0.45, yf = 62; c.pfeil(x, yf, x + v * l, yf, c.F.rot); c.linie(x, yf, x, y - 8 - 2 * r, c.F.grau, 1, [3, 4]); c.text(`${s.F} N`, x + (v * l) / 2, yf - 18, { farbe: c.F.rot, fett: true }); }
      else { const l = (s.F / masse) * TS * 22; c.pfeil(x, y - 20 - 2 * r, x + v * l, y - 20 - 2 * r, c.F.blau); c.text(`v ${name}`, x, y - 38 - 2 * r, { farbe: c.F.blau, fett: true, grund: true }); }
    }
    c.text(stoss ? (s.t ? 'Sie stoßen sich ab' : 'Kräfte beim Abstoßen') : 'Jetzt wirkt keine Kraft mehr', m, 16, { fett: true });
  },
});
