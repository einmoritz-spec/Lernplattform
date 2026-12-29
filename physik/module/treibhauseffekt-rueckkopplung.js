// Erwärmung nach Verdopplung des CO₂: C dΔT/dt = F − λ ΔT, Rückkopplungen verkleinern λ
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const F2 = 3.7; // zusätzliche Leistung bei doppeltem CO₂ in W/m²
const lam = (s) => 3.2 - (s.dampf ? 1.3 : 0) - (s.eis ? 0.35 : 0) - (s.wolken ? 0.4 : 0);
const cap = (d) => 0.7 * d * 4.18e6; // Wärmekapazität je m² Erdoberfläche (70 % Meer)
const dT = (l, d, jahre) => (F2 / l) * (1 - Math.exp((-l * jahre * 3.156e7) / cap(d)));
export default (el) => sim(el, {
  alt: 'Diagramm: Erwärmung über der Zeit nach einer Verdopplung des CO₂-Gehalts.', hoehe: (b) => Math.min(320, Math.max(260, b * 0.5)),
  regler: [{ id: 'd', name: 'Wassertiefe, die sich mit erwärmt', min: 50, max: 700, schritt: 10, wert: 300, einheit: 'm' }],
  schalter: [{ id: 'dampf', name: 'Wasserdampf', wert: false }, { id: 'eis', name: 'Eis-Albedo', wert: false }, { id: 'wolken', name: 'Wolken (unsicher)', wert: false }],
  anzeige: (s) => [['am Ende (Modell)', `+${de(F2 / lam(s), 1)} K`], ['nach 20 Jahren', `+${de(dT(lam(s), s.d, 20), 1)} K`]],
  zeichne(c, s) {
    const k = (l) => { const p = []; for (let j = 0; j <= 150; j += 2) p.push([j, dT(l, s.d, j)]); return p; };
    const ende = F2 / lam(s);
    const D = c.diagramm({ x: 40, y: 46, b: c.b - 56, h: c.h - 82, xMax: 150, yMax: 4, xName: 'Jahre nach der Verdopplung', yName: 'Erwärmung in K', kurven: [{ p: [[0, ende], [150, ende]], farbe: c.F.grau, strich: [5, 5], dicke: 1.5 }, { p: k(3.2), farbe: c.F.blau }, { p: k(lam(s)), farbe: c.F.rot }] });
    c.linie(44, 12, 62, 12, c.F.blau, 3); c.text('nur CO₂', 68, 12, { aus: 'left', gr: 12 });
    c.linie(c.b / 2 + 44, 12, c.b / 2 + 62, 12, c.F.rot, 3); c.text('mit Auswahl', c.b / 2 + 68, 12, { aus: 'left', gr: 12 });
    c.kreis(D.x(20), D.y(dT(lam(s), s.d, 20)), 5, c.F.rot);
  },
});
