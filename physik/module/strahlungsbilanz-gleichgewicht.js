// Absorbierte und abgestrahlte Leistung über der Temperatur; die Temperatur läuft zum Schnittpunkt
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const SIG = 5.67e-8;
const ein = (s) => (s.S * (1 - s.a)) / 4;
const gl = (s) => (ein(s) / SIG) ** 0.25;
export default (el) => sim(el, {
  alt: 'Diagramm: abgestrahlte Leistung nach Stefan-Boltzmann und absorbierte Leistung über der Temperatur.', hoehe: (b) => Math.min(350, Math.max(290, b * 0.55)),
  lauf: true,
  regler: [{ id: 'a', name: 'Albedo', min: 0, max: 0.8, schritt: 0.01, wert: 0.3 }, { id: 'S', name: 'Solarkonstante', min: 600, max: 2000, schritt: 1, wert: 1361, einheit: 'W/m²' }, { id: 'T0', name: 'Starttemperatur', min: 180, max: 340, schritt: 5, wert: 200, einheit: 'K' }],
  start: (s) => { s.T = s.T0; },
  geaendert: (s, id) => { if (id === 'T0') { s.halt(); s.t = 0; s.T = s.T0; } },
  schritt(s, dt) { s.T += ((ein(s) - SIG * s.T ** 4) / 3) * dt; },
  anzeige: (s) => [['Gleichgewicht', `${de(gl(s), 0)} K = ${de(Math.round(gl(s)) - 273.15, 0)} °C`], ['Temperatur jetzt', `${de(s.T, 0)} K`], ['Bilanz', `${de(ein(s) - SIG * s.T ** 4, 0)} W/m²`]],
  zeichne(c, s) {
    const p = []; for (let T = 180; T <= 340; T += 4) p.push([T, SIG * T ** 4]);
    const e = ein(s), D = c.diagramm({ x: 46, y: 46, b: c.b - 62, h: c.h - 82, xMin: 180, xMax: 340, yMax: 600, xName: 'T in K', yName: 'W/m²', kurven: [{ p, farbe: c.F.rot }, { p: [[180, e], [340, e]], farbe: c.F.orange }] });
    c.linie(50, 12, 70, 12, c.F.orange, 3); c.text('absorbiert', 76, 12, { aus: 'left', gr: 12 });
    c.linie(160, 12, 180, 12, c.F.rot, 3); c.text('abgestrahlt σT⁴', 186, 12, { aus: 'left', gr: 12 });
    const Tg = gl(s);
    if (Tg >= 180 && Tg <= 340) { c.linie(D.x(Tg), D.y(e), D.x(Tg), D.y(0), c.F.grau, 1.5, [4, 4]); c.kreis(D.x(Tg), D.y(e), 5, c.F.text); }
    c.kreis(D.x(s.T), D.y(SIG * s.T ** 4), 7, c.F.rot, c.F.text, 1.5);
    c.linie(D.x(s.T), D.y(SIG * s.T ** 4), D.x(s.T), D.y(e), c.F.violett, 3);
  },
});
