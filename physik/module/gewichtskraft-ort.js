// Derselbe Körper an verschiedenen Orten: Federkraftmesser und Balkenwaage im Vergleich
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const ORT = { erde: ['Erde', 9.81], mond: ['Mond', 1.62], mars: ['Mars', 3.71], jupiter: ['Jupiter', 24.8] };
export default (el) => sim(el, {
  alt: 'Links hängt ein Körper an einem Federkraftmesser, rechts liegt derselbe Körper auf einer Balkenwaage mit Wägestücken.', hoehe: (b) => Math.max(290, Math.min(330, b * 0.6)),
  wahl: [{ id: 'ort', name: 'Ort', werte: { erde: 'Erde', mond: 'Mond', mars: 'Mars', jupiter: 'Jupiter' }, wert: 'erde' }],
  regler: [{ id: 'm', name: 'Masse des Körpers', min: 0.5, max: 5, schritt: 0.5, wert: 2, einheit: 'kg' }],
  anzeige: (s) => [['Ortsfaktor g', `${de(ORT[s.ort][1], 2)} N/kg`], ['Masse m', `${de(s.m)} kg`], ['Gewichtskraft', `${de(s.m * ORT[s.ort][1], 1)} N`]],
  zeichne(c, s) {
    const g = ORT[s.ort][1], F = s.m * g, m = c.b / 2, x1 = c.b * 0.25, x2 = c.b * 0.75;
    c.text('Federkraftmesser', x1, 14, { fett: true }); c.text('Balkenwaage', x2, 14, { fett: true });
    c.linie(m, 30, m, c.h - 12, c.F.fein, 1.5);
    // Feder: Dehnung proportional zur Kraft
    const oben = 34, ende = oben + 34 + (F / 124) * (c.h - 190), t = 20 + s.m * 5;
    c.linie(x1 - 26, oben, x1 + 26, oben, c.F.text, 4);
    const p = [[x1, oben]];
    for (let i = 0; i < 12; i++) p.push([x1 + (i % 2 ? 10 : -10), oben + 5 + ((i + 0.5) / 12) * (ende - oben - 10)]);
    p.push([x1, ende]); c.zug(p, c.F.text, 2);
    c.kasten(x1 - t / 2, ende, t, t, c.F.violett, { r: 4 });
    c.pfeil(x1, ende + t / 2, x1, ende + t / 2 + 14 + (F / 124) * 62, c.F.rot);
    c.text(`zeigt ${de(F, 1)} N`, x1, c.h - 18, { fett: true, farbe: c.F.rot, grund: true });
    // Balkenwaage: bleibt an jedem Ort im Gleichgewicht
    const yb = c.h * 0.5, a = Math.min(c.b * 0.17, 120);
    c.zug([[x2, yb], [x2 - 16, yb + 52], [x2 + 16, yb + 52]], '', 0, { zu: true, fuell: c.F.metall });
    c.linie(x2 - a, yb, x2 + a, yb, c.F.text, 4);
    c.kreis(x2, yb, 4, c.F.text);
    c.kasten(x2 - a - t / 2, yb - t - 2, t, t, c.F.violett, { r: 4 });
    const n = Math.round(s.m * 2), bw = Math.min(34, a * 0.7);
    for (let i = 0; i < n; i++) c.kasten(x2 + a - bw / 2, yb - 10 - i * 9, bw, 7, c.F.braun, { r: 2 });
    c.text('Körper', x2 - a, yb + 18, { gr: 12 }); c.text('Wägestücke', Math.min(x2 + a, c.b - 42), yb + 18, { gr: 12 });
    c.text(`zeigt ${de(s.m)} kg`, x2, c.h - 18, { fett: true, grund: true });
  },
});
