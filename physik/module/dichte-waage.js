// Würfel aus verschiedenen Stoffen: Masse ablesen, im m-V-Diagramm vergleichen
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const S = { holz: ['Fichtenholz', 0.5, 'braun'], alu: ['Aluminium', 2.7, 'metall'], eisen: ['Eisen', 7.9, 'grau'], gold: ['Gold', 19.3, 'gelb'] };
export default (el) => sim(el, {
  alt: 'Ein Würfel liegt auf einer Waage. Daneben zeigt ein Diagramm die Masse über dem Volumen.', hoehe: () => 290,
  wahl: [{ id: 'stoff', name: 'Stoff', werte: { holz: 'Fichtenholz', alu: 'Aluminium', eisen: 'Eisen', gold: 'Gold' }, wert: 'alu' }],
  regler: [{ id: 'a', name: 'Kantenlänge des Würfels', min: 1, max: 5, schritt: 0.5, wert: 3, einheit: 'cm' }],
  anzeige: (s) => { const V = s.a ** 3, rho = S[s.stoff][1]; return [['Volumen V', `${de(V, 1)} cm³`], ['Masse m', `${de(V * rho, 1)} g`], ['m geteilt durch V', `${de(rho)} g/cm³`]]; },
  zeichne(c, s) {
    const [nm, rho, f] = S[s.stoff], V = s.a ** 3, m = V * rho, links = c.b * 0.36, mx = links / 2, k = Math.min(17, (links - 40) / 5);
    const g = s.a * k, t = g * 0.35, yb = 190;
    const x = mx - g / 2 - t / 2;
    c.kasten(x, yb - g, g, g, c.F[f], { rand: c.F.text, dicke: 1.5 });
    c.zug([[x, yb - g], [x + t, yb - g - t], [x + g + t, yb - g - t], [x + g, yb - g]], c.F.text, 1.5, { zu: true, fuell: c.F[f] });
    c.zug([[x + g, yb - g], [x + g + t, yb - g - t], [x + g + t, yb - t], [x + g, yb]], c.F.text, 1.5, { zu: true, fuell: c.F[f] });
    c.kasten(10, yb + 2, links - 20, 8, c.F.metall, { r: 3 });
    c.kasten(16, yb + 12, links - 32, 44, c.F.grund, { r: 8, rand: c.F.linie });
    c.text(`${de(m, 1)} g`, mx, yb + 34, { fett: true, gr: 16 });
    c.text(nm, mx, yb + 74, { gr: 12 });
    const grenze = [50, 100, 200, 500, 1000, 2500].find((q) => q >= 125 * rho * 0.999) || 2500;
    const d = c.diagramm({ x: links + 36, y: 34, b: c.b - links - 50, h: c.h - 72, xMax: 125, yMax: grenze, xName: 'V in cm³', yName: 'm in g', kurven: [{ p: [[0, 0], [125, 125 * rho]], farbe: c.F[f] }], punkte: [{ x: V, y: m, farbe: c.F.violett, r: 6 }] });
    c.linie(d.x(V), d.y(0), d.x(V), d.y(m), c.F.violett, 1.5, [4, 4]); c.linie(d.x(0), d.y(m), d.x(V), d.y(m), c.F.violett, 1.5, [4, 4]);
  },
});
