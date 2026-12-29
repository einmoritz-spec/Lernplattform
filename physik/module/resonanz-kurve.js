// Erzwungene Schwingung im eingeschwungenen Zustand und Resonanzkurve
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const F0 = 1, W0 = 2 * Math.PI * F0, S = 1; // Eigenfrequenz in Hz, Amplitude des Erregers in cm
const amp = (f, d) => (S * W0 * W0) / Math.hypot(W0 * W0 - (2 * Math.PI * f) ** 2, 2 * d * 2 * Math.PI * f);
const phase = (f, d) => Math.atan2(2 * d * 2 * Math.PI * f, W0 * W0 - (2 * Math.PI * f) ** 2);
export default (el) => sim(el, {
  alt: 'Links ein Gewicht an einer Feder, deren oberes Ende auf und ab bewegt wird, rechts die Resonanzkurve.', hoehe: 300, lauf: 'gleich', tempo: 0.7,
  werte: { ph: 0 },
  regler: [{ id: 'f', name: 'Erregerfrequenz', min: 0.1, max: 2.5, schritt: 0.05, wert: 0.5, einheit: 'Hz' }, { id: 'd', name: 'Dämpfung δ', min: 0.3, max: 3, schritt: 0.1, wert: 0.5, einheit: '1/s' }],
  schritt: (s, dt) => { s.ph += 2 * Math.PI * s.f * dt; },
  anzeige: (s) => [['Eigenfrequenz', '1 Hz'], ['Amplitude', `${de(amp(s.f, s.d), 1)} cm`], ['Körper hinkt nach um', `${de((phase(s.f, s.d) * 180) / Math.PI, 0)}°`]],
  zeichne(c, s) {
    const F = c.F, a = amp(s.f, s.d), mx = 44, k = 7.5;
    const oben = 40 - S * k * Math.sin(s.ph), y = 170 - a * k * Math.sin(s.ph - phase(s.f, s.d));
    c.text('Erreger', mx, 12, { gr: 12 });
    c.kasten(mx - 22, oben - 8, 44, 8, F.metall, { rand: F.text, dicke: 1.5 });
    const p = [[mx, oben]]; for (let i = 1; i < 14; i++) p.push([mx + (i % 2 ? -10 : 10), oben + 3 + ((y - 16 - oben) * i) / 14]); p.push([mx, y - 12]);
    c.zug(p, F.text, 1.6);
    c.kasten(mx - 16, y - 12, 32, 24, F.violett, { r: 4 });
    c.linie(mx - 34, 170, mx + 34, 170, F.grau, 1, [4, 4]);
    const D = c.diagramm({ x: 114, y: 30, b: c.b - 126, h: c.h - 66, xMax: 2.5, yMax: 12, xName: 'Erregerfrequenz in Hz', yName: 'Amplitude in cm' });
    c.zug(Array.from({ length: 251 }, (_, i) => i / 100).map((f) => [D.x(f), D.y(amp(f, s.d))]), F.violett, 2.5);
    c.linie(D.x(F0), D.y(0), D.x(F0), D.y(12), F.grau, 1, [3, 4]);
    c.kreis(D.x(s.f), D.y(a), 6, F.orange);
  },
});
