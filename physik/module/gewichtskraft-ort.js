// Derselbe Körper an verschiedenen Orten: Federkraftmesser und Balkenwaage im Vergleich
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const ORT = { erde: ['Erde', 9.81], mond: ['Mond', 1.62], mars: ['Mars', 3.71], jupiter: ['Jupiter', 24.8] };
export default (el) => sim(el, {
  alt: 'Links hängt ein Körper an einem Federkraftmesser, rechts liegt derselbe Körper auf einer Balkenwaage mit Wägestücken.', hoehe: (b) => Math.max(400, Math.min(440, b * 0.7)),
  wahl: [{ id: 'ort', name: 'Ort', werte: { erde: 'Erde', mond: 'Mond', mars: 'Mars', jupiter: 'Jupiter' }, wert: 'erde' }],
  regler: [{ id: 'm', name: 'Masse des Körpers', min: 0.5, max: 5, schritt: 0.5, wert: 2, einheit: 'kg' }],
  anzeige: (s) => [['Ortsfaktor g', `${de(ORT[s.ort][1], 2)} N/kg`], ['Masse m', `${de(s.m)} kg`], ['Gewichtskraft', `${de(s.m * ORT[s.ort][1], 1)} N`]],
  zeichne(c, s) {
    const g = ORT[s.ort][1], F = s.m * g, m = c.b / 2, x1 = c.b * 0.27, x2 = c.b * 0.75;
    c.text('Federkraftmesser', x1, 14, { fett: true }); c.text('Balkenwaage', x2, 14, { fett: true });
    c.linie(m, 30, m, c.h - 12, c.F.fein, 1.5);
    // Feder mit Skala: Dehnung proportional zur Kraft. Schwere Körper brauchen die härtere Feder.
    const bis = s.m <= 2 ? 50 : 125, schritt = bis / 5, oben = 48, null_ = oben + 40, E = c.h - 220;
    const ende = null_ + (F / bis) * E, t = 24 + s.m * 6, xs = x1 - 34;
    c.text(`Skala bis ${bis} N`, x1, 32, { gr: 11, farbe: c.F.grau });
    c.linie(x1 - 26, oben, x1 + 26, oben, c.F.text, 4);
    c.linie(xs, null_, xs, null_ + E, c.F.grau, 1.5);
    for (let i = 0; i <= 25; i++) { const y = null_ + (i / 25) * E, gross = i % 5 === 0; c.linie(xs - (gross ? 8 : 4), y, xs, y, c.F.grau, 1.2); if (gross) c.text(String((i / 5) * schritt), xs - 11, y, { gr: 11, aus: 'right', farbe: c.F.grau }); }
    c.text('N', xs, null_ - 12, { gr: 11, farbe: c.F.grau });
    const p = [[x1, oben]];
    for (let i = 0; i < 16; i++) p.push([x1 + (i % 2 ? 12 : -12), oben + 6 + ((i + 0.5) / 16) * (ende - oben - 12)]);
    p.push([x1, ende]); c.zug(p, c.F.text, 2);
    c.linie(xs, ende, x1 - 14, ende, c.F.rot, 2);
    c.kasten(x1 - t / 2, ende, t, t, c.F.violett, { r: 4 });
    c.pfeil(x1, ende + t, x1, ende + t + 12 + F * 0.3, c.F.rot);
    c.text(`zeigt ${de(F, 1)} N`, x1, c.h - 16, { fett: true, farbe: c.F.rot, grund: true });
    // Balkenwaage: bleibt an jedem Ort im Gleichgewicht
    const yb = c.h * 0.56, a = Math.min(c.b * 0.17, 150);
    c.zug([[x2, yb], [x2 - 26, yb + 90], [x2 + 26, yb + 90]], '', 0, { zu: true, fuell: c.F.metall });
    c.linie(x2 - a, yb, x2 + a, yb, c.F.text, 5);
    c.kreis(x2, yb, 5, c.F.text);
    c.kasten(x2 - a - t / 2, yb - t - 3, t, t, c.F.violett, { r: 4 });
    const n = Math.round(s.m * 2), bw = Math.min(48, a * 0.8);
    for (let i = 0; i < n; i++) c.kasten(x2 + a - bw / 2, yb - 14 - i * 13, bw, 11, c.F.braun, { r: 2 });
    c.text('Körper', x2 - a, yb + 20, { gr: 12 }); c.text('Wägestücke', Math.min(x2 + a, c.b - 42), yb + 20, { gr: 12 });
    c.text('je 0,5 kg', Math.min(x2 + a, c.b - 42), yb + 36, { gr: 11, farbe: c.F.grau });
    c.text(`zeigt ${de(s.m)} kg`, x2, c.h - 16, { fett: true, grund: true });
  },
});
