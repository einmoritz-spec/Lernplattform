// Toleranzkurven einiger Tiere zur Temperatur (gerundete Werte)
import { sim } from '../../gemeinsam/nawi/js/sim.js';
const A = { forelle: ['Bachforelle', 1, 13, 24], karpfen: ['Karpfen', 3, 27, 36], ameise: ['Rote Waldameise', 8, 28, 45], eidechse: ['Zauneidechse', 8, 34, 42] };
const w = ([, a, o, e], t) => t <= a || t >= e ? 0 : t < o ? Math.sin((t - a) / (o - a) * Math.PI / 2) ** 1.8 : Math.cos((t - o) / (e - o) * Math.PI / 2) ** 0.9;
export default (el) => sim(el, {
  alt: 'Toleranzkurve einer Tierart zur Temperatur', hoehe: 280, wahl: [{ id: 'art', name: 'Art', werte: Object.fromEntries(Object.entries(A).map(([k, v]) => [k, v[0]])), wert: 'forelle' }],
  regler: [{ id: 't', name: 'Temperatur', min: 0, max: 50, schritt: 1, wert: 10, einheit: '°C' }], ziehAchse: 'x', zieh(s, x, y, a, c) { s.t = Math.max(0, Math.min(50, Math.round((x - 20) / (c.b - 40) * 50))); },
  zeichne(c, s) {
    const F = c.F, a = A[s.art], x = 20, b = c.b - 40, y = 40, h = c.h - 92, X = (t) => x + t / 50 * b, Y = (v) => y + h - v * h; c.text('Vitalität', x, 16, { aus: 'left', gr: 12, farbe: F.grau });
    c.kasten(X(a[1]), y, X(a[3]) - X(a[1]), h, F.gruen + '1f'); c.zug(Array.from({ length: 201 }, (_, i) => [X(i / 4), Y(w(a, i / 4))]), F.gruen, 3); c.linie(x, y + h, x + b, y + h, F.grau, 1.5);
    c.linie(X(a[2]), y, X(a[2]), y + h, F.grau, 1.5, [4, 4]); c.text('Optimum', X(a[2]), y - 10, { gr: 12, fett: true }); for (let t = 0; t <= 50; t += 10) c.text(`${t} °C`, X(t), y + h + 14, { gr: 11.5, farbe: F.grau });
    c.pfeil(X(a[1]) + 1, y + h + 32, X(a[3]), y + h + 32, F.gruen, { dicke: 2.5 }); c.pfeil(X(a[3]) - 1, y + h + 32, X(a[1]), y + h + 32, F.gruen, { dicke: 2.5 }); c.text('Toleranzbereich', (X(a[1]) + X(a[3])) / 2, y + h + 32, { gr: 12, grund: true, fett: true });
    c.linie(X(s.t), y, X(s.t), y + h, F.rot, 2); c.kreis(X(s.t), Y(w(a, s.t)), 7, F.rot);
  },
  anzeige(s) { const v = w(A[s.art], s.t); return [['Zustand', v === 0 ? 'überlebt nicht auf Dauer' : v > 0.85 ? 'Optimum, wächst und vermehrt sich' : v > 0.3 ? 'lebt, aber nicht optimal' : 'Pessimum, überlebt nur knapp']]; },
});
