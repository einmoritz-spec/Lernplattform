// Zwei Fahrzeuge auf gleicher Strecke: gleiche Zeit, verschiedene Wege
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const ENDE = 100;
export default (el) => sim(el, {
  alt: 'Zwei Punkte, A und B, bewegen sich auf einer 100 Meter langen Strecke. Alle 2 Sekunden bleibt eine Marke zurück.', hoehe: () => 250, lauf: true, tempo: 1.5,
  regler: [{ id: 'a', name: 'Geschwindigkeit von A', min: 1, max: 12, schritt: 1, wert: 4, einheit: 'm/s' }, { id: 'b', name: 'Geschwindigkeit von B', min: 1, max: 12, schritt: 1, wert: 7, einheit: 'm/s' }],
  geaendert: (s) => { s.halt(); s.t = 0; s.fertig = false; },
  schritt: (s) => { const t = ENDE / Math.max(s.a, s.b); if (s.t >= t) { s.t = t; s.fertig = true; return 'halt'; } },
  anzeige: (s) => [['Zeit', `${s.t.toFixed(1).replace('.', ',')} s`], ['Weg von A', `${de(s.a * s.t, 0)} m`], ['Weg von B', `${de(s.b * s.t, 0)} m`], ['A in km/h', `${de(s.a * 3.6, 1)} km/h`], ['B in km/h', `${de(s.b * 3.6, 1)} km/h`]],
  zeichne(c, s) {
    const x0 = 26, L = c.b - 48, X = (m) => x0 + (m / ENDE) * L;
    [['A', s.a, 70, c.F.violett], ['B', s.b, 150, c.F.orange]].forEach(([n, v, y, farbe]) => {
      c.linie(x0, y + 18, x0 + L, y + 18, c.F.linie, 3);
      for (let t = 0; t <= s.t + 1e-9 && v * t <= ENDE; t += 2) c.linie(X(v * t), y + 10, X(v * t), y + 26, farbe, 2.5);
      const x = X(Math.min(ENDE, v * s.t));
      c.kreis(x, y, 13, farbe); c.text(n, x, y, { fett: true, farbe: c.F.karte });
      const xp = Math.min(x, c.b - 6 - v * 6);
      c.pfeil(xp, y - 26, xp + v * 6, y - 26, c.F.blau, { dicke: 3 });
    });
    c.text('Pfeil: Geschwindigkeit', c.b / 2, 16, { gr: 12, farbe: c.F.blau });
    for (let m = 0; m <= ENDE; m += 20) { c.linie(X(m), 194, X(m), 202, c.F.grau, 1.5); c.text(String(m), X(m), 215, { gr: 12, farbe: c.F.grau }); }
    c.linie(x0, 194, x0 + L, 194, c.F.grau, 1.5);
    c.text('Weg in m, Marken alle 2 s', c.b / 2, 236, { gr: 12, farbe: c.F.grau });
  },
});
