// Abbremsen eines Menschen: gleiche Impulsänderung, verschiedene Dauer
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const M = 70;
export default (el) => sim(el, {
  alt: 'Kraft über der Zeit beim Abbremsen. Die Fläche unter der Kurve ist die Impulsänderung.', hoehe: 280,
  regler: [{ id: 'v', name: 'Tempo vor dem Aufprall', min: 5, max: 20, schritt: 1, wert: 14, einheit: 'm/s' }, { id: 'd', name: 'Dauer des Abbremsens', min: 0.05, max: 0.5, schritt: 0.01, wert: 0.1, einheit: 's' }],
  anzeige: (s) => [['Impulsänderung (70 kg)', `${de(M * s.v, 0)} N·s`], ['Mittlere Kraft', `${de((M * s.v) / s.d / 1000, 1)} kN`], ['Größte Kraft', `${de((Math.PI / 2) * (M * s.v) / s.d / 1000, 1)} kN`]],
  zeichne(c, s) {
    const F = c.F, m = (M * s.v) / s.d / 1000, D = c.diagramm({ x: 36, y: 34, b: c.b - 50, h: c.h - 68, xMax: 0.55, yMax: 45, xName: 't in s', yName: 'F in kN' });
    const p = Array.from({ length: 61 }, (_, i) => (i / 60) * s.d).map((t) => [D.x(t), D.y((Math.PI / 2) * m * Math.sin((Math.PI * t) / s.d))]);
    c.ctx.save(); c.ctx.globalAlpha = 0.22; c.zug(p, '', 0, { zu: true, fuell: F.rot }); c.ctx.restore();
    c.zug(p, F.rot, 3);
    c.zug([[D.x(0), D.y(m)], [D.x(s.d), D.y(m)], [D.x(s.d), D.y(0)]], F.rot, 1.8, { strich: [5, 4] });
    c.text('gestrichelt: mittlere Kraft', c.b - 14, 14, { gr: 12, farbe: F.grau, aus: 'right' });
  },
});
