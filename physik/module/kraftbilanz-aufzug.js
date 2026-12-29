// Person im Aufzug: Kräfte aus Sicht des Gebäudes und aus Sicht der Kabine
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const G = 9.81;
// Formelzeichen mit tiefgestelltem Index
const fz = (c, z, i, x, y, farbe) => { c.text(z, x, y, { farbe, fett: true, aus: 'right' }); c.text(i, x, y + 4, { farbe, fett: true, gr: 10, aus: 'left' }); };
export default (el) => sim(el, {
  alt: 'Eine Person steht in einer Aufzugkabine auf einer Waage. Kraftpfeile zeigen Gewichtskraft, Bodenkraft und im mitfahrenden System die Trägheitskraft.', hoehe: 340,
  wahl: [{ id: 'sys', name: 'Beobachter', werte: { haus: 'im Gebäude', kabine: 'in der Kabine' }, wert: 'haus' }],
  regler: [{ id: 'a', name: 'Beschleunigung (nach oben positiv)', min: -9.81, max: 4, schritt: 0.01, wert: 2, text: (v) => `${de(Math.abs(v) < 0.05 ? 0 : v, 1)} m/s²` }, { id: 'm', name: 'Masse der Person', min: 40, max: 100, schritt: 5, wert: 60, einheit: 'kg' }],
  geaendert: (s, id) => { if (id === 'a') { if (Math.abs(s.a) < 0.25) s.a = 0; if (s.a < -9.6) s.a = -9.81; } },
  anzeige: (s) => [['Gewichtskraft', `${de(s.m * G, 0)} N`], ['Kraft des Bodens', `${de(Math.abs(s.m * (G + s.a)), 0)} N`], s.sys === 'haus' ? ['Resultierende m·a', `${de(s.m * s.a, 0)} N`] : ['Trägheitskraft', `${de(Math.abs(s.m * s.a), 0)} N`]],
  zeichne(c, s) {
    const F = c.F, FB = s.m * (G + s.a), FG = s.m * G, k = 90 / FG;
    const mx = c.b * 0.34, kb = Math.min(150, c.b * 0.46), oben = 14, unten = c.h - 14;
    c.kasten(mx - kb / 2, oben, kb, unten - oben, F.grund, { r: 8, rand: F.text, dicke: 2 });
    const py = 170, boden = unten - 18;
    c.kasten(mx - 40, boden - 8, 80, 8, F.metall, { r: 2 });
    c.kreis(mx, py, 13, F.violett);
    c.linie(mx, py, mx, boden - 8, F.violett, 3, [3, 5]);
    c.text('Punktmasse', mx + 20, py, { gr: 12, farbe: F.grau, aus: 'left', grund: true });
    c.pfeil(mx - 8, py, mx - 8, py + FG * k, F.rot); fz(c, 'F', 'G', mx + 10, py + FG * k - 6, F.rot);
    if (FB > 1) { c.pfeil(mx + 8, py, mx + 8, py - FB * k, F.rot); fz(c, 'F', 'B', mx + 26, py - Math.max(20, FB * k - 8), F.rot); }
    if (s.sys === 'kabine' && s.a) { const y1 = py - s.a * -s.m * k; c.pfeil(mx - 26, py, mx - 26, y1, F.orange); fz(c, 'F', 'T', mx - 40, s.a > 0 ? py + 50 : py - 22, F.orange); }
    const rx = mx + kb / 2 + (c.b - mx - kb / 2) / 2;
    if (s.sys === 'haus') {
      c.text('Beschleunigung', rx, 40, { gr: 12, farbe: F.gruen, fett: true });
      if (s.a) c.pfeil(rx, 130, rx, 130 - s.a * 9, F.gruen); else c.text('a = 0', rx, 130, { farbe: F.gruen });
      c.text('Boden − Gewicht = m·a', rx, c.h - 76, { gr: 12, fett: true });
    } else {
      c.text('Person ruht', rx, 40, { gr: 12, fett: true });
      c.text('in diesem System', rx, 58, { gr: 12, farbe: F.grau });
      c.text('Summe = 0', rx, c.h - 76, { gr: 12, fett: true });
    }
    c.text(s.a < -9.8 ? 'freier Fall' : s.a > 0 ? 'Waage: mehr' : s.a < 0 ? 'Waage: weniger' : 'Waage: normal', rx, c.h - 50, { gr: 12, farbe: F.grau });
  },
});
