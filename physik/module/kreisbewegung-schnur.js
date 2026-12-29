// Kugel an der Schnur, von oben gesehen: v tangential, Radialkraft zur Mitte, beim Reißen geradeaus
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const tempo = (s) => (2 * Math.PI * s.r) / s.T;
const kraft = (s) => (s.m * tempo(s) ** 2) / s.r;
export default (el) => sim(el, {
  alt: 'Von oben gesehen: Eine Kugel läuft an einer Schnur im Kreis. Pfeile zeigen Geschwindigkeit und Radialkraft.', hoehe: (b) => Math.min(370, Math.max(300, b * 0.6)), lauf: true,
  regler: [{ id: 'r', name: 'Radius', min: 0.5, max: 1.5, schritt: 0.25, wert: 1, einheit: 'm' }, { id: 'T', name: 'Umlaufzeit', min: 1, max: 4, schritt: 0.5, wert: 2, einheit: 's' }, { id: 'm', name: 'Masse', min: 0.1, max: 0.5, schritt: 0.1, wert: 0.2, einheit: 'kg' }],
  schalter: [{ id: 'weg', name: 'Schnur reißen lassen', wert: false }],
  start: (s) => { s.p = -Math.PI / 2; s.frei = null; },
  geaendert: (s, id) => { if (id === 'weg') s.frei = s.weg ? { p: s.p, d: 0 } : null; },
  schritt: (s, dt) => { if (s.weg) { s.frei ||= { p: s.p, d: 0 }; s.frei.d += tempo(s) * dt; if (s.frei.d > 3) { s.fertig = true; return 'halt'; } } else s.p += (2 * Math.PI * dt) / s.T; },
  anzeige: (s) => [['Bahngeschwindigkeit', `${de(tempo(s), 2)} m/s`], ['Frequenz', `${de(1 / s.T, 2)} Hz`], ['Radialbeschleunigung', `${de(tempo(s) ** 2 / s.r, 1)} m/s²`], ['Radialkraft', s.frei ? '0 N' : `${de(kraft(s), 2)} N`]],
  zeichne(c, s) {
    const mx = c.b / 2, my = c.h / 2, k = (Math.min(c.b, c.h) / 2 - 34) / 1.5, R = s.r * k;
    c.kreis(mx, my, R, null, c.F.linie, 2); c.kreis(mx, my, 5, c.F.text);
    const p = s.frei ? s.frei.p : s.p, u = [Math.cos(p), Math.sin(p)], t = [-u[1], u[0]], a0 = mx + u[0] * R, b0 = my + u[1] * R, rand = (q, r, max) => (r > 1e-3 ? (max - 16 - q) / r : r < -1e-3 ? (16 - q) / r : 1e9), d = s.frei ? Math.min(s.frei.d * k, rand(a0, t[0], c.b), rand(b0, t[1], c.h)) : 0;
    const x = mx + u[0] * R + t[0] * d, y = my + u[1] * R + t[1] * d;
    if (s.frei) c.linie(mx + u[0] * R, my + u[1] * R, x, y, c.F.blau, 1.5, [5, 5]);
    else c.linie(mx, my, x, y, c.F.metall, 2);
    const v = Math.min(c.h * 0.22, 14 * tempo(s) + 8);
    c.pfeil(x, y, x + t[0] * v, y + t[1] * v, c.F.blau);
    c.text('v', x + t[0] * (v + 12), y + t[1] * (v + 12), { farbe: c.F.blau, fett: true, gr: 15, grund: true });
    if (!s.frei) { const F = Math.min(R - 10, 24 + 18 * kraft(s)); c.pfeil(x, y, x - u[0] * F, y - u[1] * F, c.F.rot); c.text('F', x - u[0] * F * 0.6 - t[0] * 14, y - u[1] * F * 0.6 - t[1] * 14, { farbe: c.F.rot, fett: true, gr: 15, grund: true }); }
    c.kreis(x, y, 7 + s.m * 12, c.F.violett);
    c.text(s.frei ? 'Ohne Schnur: tangential geradeaus' : 'Ansicht von oben', 8, 12, { aus: 'left', farbe: c.F.grau, gr: 12 });
  },
});
