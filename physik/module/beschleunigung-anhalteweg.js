// Anhalteweg: Reaktionsweg und Bremsweg vor einem Hindernis in 50 m
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const AB = { trocken: 8, nass: 5, schnee: 2 }, D = 50; // Verzögerung in m/s² (gerundete Richtwerte), Abstand in m
const rechne = (s) => { const u = s.v / 3.6, a = AB[s.bahn], sr = u * s.tr, sb = (u * u) / (2 * a); return { u, a, sr, sb, sa: sr + sb, ende: s.tr + u / a }; };
const lage = (s, t) => { const r = rechne(s); if (t <= s.tr) return [r.u * t, r.u]; const u = Math.min(t - s.tr, r.u / r.a); return [r.sr + r.u * u - (r.a / 2) * u * u, r.u - r.a * u]; };
const rest = (s) => Math.sqrt(Math.max(0, lage(s, s.tr)[1] ** 2 - 2 * AB[s.bahn] * Math.max(0, D - rechne(s).sr))); // Tempo am Hindernis
export default (el) => sim(el, {
  alt: 'Ein Auto reagiert und bremst vor einem Hindernis, Reaktionsweg und Bremsweg sind als Balken dargestellt.', hoehe: 200, lauf: true,
  wahl: [{ id: 'bahn', name: 'Fahrbahn', werte: { trocken: 'trocken', nass: 'nass', schnee: 'Schnee' }, wert: 'trocken' }],
  regler: [{ id: 'v', name: 'Geschwindigkeit', min: 10, max: 100, schritt: 5, wert: 50, einheit: 'km/h' }, { id: 'tr', name: 'Reaktionszeit', min: 0.5, max: 2, schritt: 0.1, wert: 1, einheit: 's' }],
  geaendert: (s) => { s.t = 0; s.halt(); },
  schritt: (s) => { const e = rechne(s).ende; if (s.t >= e || lage(s, s.t)[0] >= D) { s.t = Math.min(s.t, e); s.fertig = true; return 'halt'; } },
  anzeige: (s) => { const r = rechne(s); return [['Reaktionsweg', `${de(r.sr, 1)} m`], ['Bremsweg', `${de(r.sb, 1)} m`], ['Anhalteweg', `${de(r.sa, 1)} m`], ['Am Hindernis', r.sa <= D ? 'hält davor' : `noch ${de(rest(s) * 3.6, 0)} km/h`]]; },
  zeichne(c, s) {
    const r = rechne(s), max = Math.max(70, r.sa * 1.05), x0 = 40, k = (c.b - x0 - 14) / max, X = (m) => x0 + m * k;
    const [p0, u0] = lage(s, s.t), pos = Math.min(p0, D), u = p0 > D ? rest(s) : u0, ax = X(pos); // am Hindernis endet die Fahrt
    c.linie(0, 70, c.b, 70, c.F.grau);
    c.kasten(X(D), 30, 6, 40, c.F.rot); c.text('Hindernis 50 m', Math.min(X(D), c.b - 52), 16, { gr: 12, fett: true });
    c.kasten(ax - 36, 44, 36, 16, c.F.tuerkis, { r: 5 }); c.kreis(ax - 28, 63, 6, c.F.text); c.kreis(ax - 9, 63, 6, c.F.text);
    if (u > 0.05) c.pfeil(ax - 18, 34, ax - 18 + u * 1.6, 34, c.F.blau);
    c.kasten(X(0), 92, r.sr * k, 26, c.F.gelb); c.kasten(X(r.sr), 92, r.sb * k, 26, c.F.violett);
    c.linie(X(D), 84, X(D), 126, c.F.rot, 2, [4, 3]);
    for (let m = 0; m <= max; m += max > 100 ? 40 : 20) { c.linie(X(m), 70, X(m), 76, c.F.grau, 1.5); c.text(`${m} m`, X(m), 134, { gr: 11, farbe: c.F.grau }); }
    c.kasten(12, 156, 14, 14, c.F.gelb); c.text('Reaktionsweg', 32, 163, { aus: 'left', gr: 12 });
    c.kasten(142, 156, 14, 14, c.F.violett); c.text('Bremsweg', 162, 163, { aus: 'left', gr: 12 });
    c.text('Pfeil: Geschwindigkeit', 12, 187, { aus: 'left', gr: 12, farbe: c.F.blau });
  },
});
