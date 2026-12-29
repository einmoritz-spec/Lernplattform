// Längenänderung einer Stange beim Erwärmen, das Ende stark vergrößert
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
// Verlängerung in mm je Meter und je Grad
const A = { stahl: 0.012, kupfer: 0.017, alu: 0.023 };
const dl = (s) => A[s.stoff] * s.L * (s.T - 20);

export default (el) => sim(el, {
  alt: 'Eine links befestigte Stange wird beim Erwärmen länger. Das rechte Ende ist stark vergrößert gezeigt.', hoehe: (b) => Math.min(250, Math.max(220, b * 0.4)),
  wahl: [{ id: 'stoff', name: 'Stoff', werte: { stahl: 'Stahl', kupfer: 'Kupfer', alu: 'Aluminium' }, wert: 'stahl' }],
  regler: [{ id: 'T', name: 'Temperatur', min: -20, max: 80, schritt: 1, wert: 20, einheit: '°C' }, { id: 'L', name: 'Länge bei 20 °C', min: 1, max: 30, schritt: 1, wert: 10, einheit: 'm' }],
  anzeige: (s) => { const d = +dl(s).toFixed(1); return [['Änderung der Länge', `${d > 0 ? '+' : ''}${de(d, 1)} mm`]]; },
  zeichne(c, s) {
    const w = c.b, x0 = 22, xe = x0 + (w - 44) * (0.35 + 0.6 * s.L / 30), y = 46;
    const farbe = { stahl: c.F.metall, kupfer: c.F.braun, alu: c.F.grau }[s.stoff];
    c.kasten(x0 - 12, y - 22, 12, 44, c.F.text);
    c.kasten(x0, y - 9, xe - x0, 18, farbe, { rand: c.F.text, dicke: 1.5 });
    c.text(`${s.L} m`, (x0 + xe) / 2, y - 24, {});
    // Lupe auf das Ende: 1 mm ist viele Pixel
    const ly = 92, lh = c.h - ly - 8, mm = (w - 40) / 90, mitte = w / 2, ym = ly + 34;
    c.kasten(8, ly, w - 16, lh, c.F.grund, { r: 10, rand: c.F.linie });
    c.linie(xe, y + 10, Math.min(xe, w - 40), ly, c.F.grau, 1.5, [4, 4]);
    const ende = mitte + dl(s) * mm;
    c.kasten(10, ym - 14, Math.max(0, ende - 10), 28, farbe, { rand: c.F.text, dicke: 1.5 });
    c.linie(mitte, ly + 8, mitte, ym + 30, c.F.text, 2, [5, 4]);
    const sy = ym + 36;
    c.linie(mitte - 45 * mm, sy, mitte + 45 * mm, sy, c.F.grau, 1.5);
    for (let v = -45; v <= 45; v++) { const g = v % 15 === 0; c.linie(mitte + v * mm, sy, mitte + v * mm, sy + (g ? 9 : v % 5 ? 3 : 6), c.F.grau, g ? 1.5 : 1); if (g) c.text(de(v), mitte + v * mm, sy + 19, { gr: 11, farbe: c.F.grau }); }
    c.text('Ende vergrößert, Skala in mm', mitte, c.h - 18, { gr: 12, farbe: c.F.grau });
  },
});
