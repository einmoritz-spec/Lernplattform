// Arbeit als Fläche im F(s)-Diagramm: Heben, Feder spannen, Reibung mit wachsender Kraft
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const ART = {
  hub: { F: () => 40, W: (s) => 40 * s, text: '4,1-kg-Körper langsam heben', formel: 'Rechteck: W = F · s' },
  feder: { F: (s) => 100 * s, W: (s) => 50 * s * s, text: 'Feder mit D = 100 N/m spannen', formel: 'Dreieck: W = ½ · D · s²' },
  matte: { F: (s) => (s < 0.4 ? 20 : s < 0.6 ? 20 + 150 * (s - 0.4) : 50), W: (s) => (s < 0.4 ? 20 * s : s < 0.6 ? 8 + 20 * (s - 0.4) + 75 * (s - 0.4) ** 2 : 15 + 50 * (s - 0.6)), text: 'Kiste vom Glatten aufs Raue ziehen', formel: 'Teilflächen addieren' },
};
export default (el) => sim(el, {
  alt: 'Diagramm der Kraft über dem Weg, die Fläche darunter ist die Arbeit.', hoehe: 300,
  wahl: [{ id: 'art', name: 'Vorgang', werte: { hub: 'Heben', feder: 'Feder', matte: 'Ziehen' }, wert: 'feder' }],
  regler: [{ id: 's', name: 'Weg', min: 0, max: 1, schritt: 0.05, wert: 0.4, einheit: 'm' }],
  anzeige: (s) => [['Kraft am Ende', `${de(ART[s.art].F(s.s), 1)} N`], ['Arbeit', `${de(ART[s.art].W(s.s), 2)} J`]],
  zeichne(c, s) {
    const F = c.F, a = ART[s.art], n = (bis) => Array.from({ length: 101 }, (_, i) => (i / 100) * bis);
    c.text(a.text, c.b / 2, 14, { fett: true });
    const D = c.diagramm({ x: 40, y: 56, b: c.b - 56, h: c.h - 92, xMax: 1, yMax: 100, xName: 's in m', yName: 'F in N' });
    c.ctx.save(); c.ctx.globalAlpha = 0.25; c.zug([[D.x(0), D.y(0)], ...n(s.s).map((q) => [D.x(q), D.y(a.F(q))]), [D.x(s.s), D.y(0)]], '', 0, { zu: true, fuell: F.rot }); c.ctx.restore();
    c.zug(n(1).map((q) => [D.x(q), D.y(a.F(q))]), F.rot, 2, { strich: [4, 4] });
    c.zug(n(s.s).map((q) => [D.x(q), D.y(a.F(q))]), F.rot, 3.5);
    c.kreis(D.x(s.s), D.y(a.F(s.s)), 5, F.rot);
    c.text(a.formel, c.b - 16, 46, { gr: 12, aus: 'right', grund: true });
  },
});
