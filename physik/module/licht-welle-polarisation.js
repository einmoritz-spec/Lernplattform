// Unpolarisiertes Licht, Polarisator und drehbarer Analysator: Gesetz von Malus
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
export default (el) => sim(el, {
  alt: 'Licht läuft durch zwei Polarisationsfilter. Der zweite Filter lässt sich drehen.', hoehe: 230,
  regler: [{ id: 'w', name: 'Winkel zwischen den Filtern', min: 0, max: 180, schritt: 5, wert: 30, einheit: '°' }],
  anzeige: (s) => [['Intensität hinter Filter 1', '100 %'], ['hinter Filter 2', `${de(100 * Math.cos((s.w * Math.PI) / 180) ** 2, 0)} %`]],
  zeichne(c, s) {
    const m = 100, r = Math.min(48, c.b * 0.11), x = [c.b * 0.16, c.b * 0.39, c.b * 0.62, c.b * 0.85], w = (s.w * Math.PI) / 180;
    const strich = (cx, a, l, farbe, dicke = 3) => c.linie(cx - Math.sin(a) * l, m - Math.cos(a) * l, cx + Math.sin(a) * l, m + Math.cos(a) * l, farbe, dicke);
    c.linie(8, m, c.b - 8, m, c.F.fein, 2);
    for (let i = 0; i < 6; i++) strich(x[0], (i * Math.PI) / 6, r * 0.75, c.F.gelb, 2.5);
    const filter = (cx, a) => { c.kreis(cx, m, r, c.F.grund, c.F.text, 2); for (let k = -2; k <= 2; k++) { const o = k * r * 0.32, l = Math.sqrt(r * r - o * o) - 4, dx = Math.cos(a) * o, dy = -Math.sin(a) * o; c.linie(cx + dx - Math.sin(a) * l, m + dy - Math.cos(a) * l, cx + dx + Math.sin(a) * l, m + dy + Math.cos(a) * l, c.F.metall, 1.5); } };
    filter(x[1], 0); strich(x[1], 0, r * 0.75, c.F.gelb, 4);
    filter(x[2], w); if (Math.abs(Math.cos(w)) > 0.01) strich(x[2], w, r * 0.75 * Math.abs(Math.cos(w)), c.F.gelb, 4);
    const a = r * 0.75 * Math.abs(Math.cos(w));
    if (a > 1) strich(x[3], w, a, c.F.gelb, 4); else c.kreis(x[3], m, 3, c.F.grau);
    ['unpolarisiert', 'Filter 1', 'Filter 2', 'danach'].forEach((t, i) => c.text(t, x[i], m + r + 22, { gr: c.b < 420 ? 11 : 13 }));
    c.text('Gelb: Schwingung des elektrischen Feldes,', c.b / 2, 14, { gr: 12, farbe: c.F.grau }); c.text('von vorn gesehen', c.b / 2, 30, { gr: 12, farbe: c.F.grau });
    // Helligkeit hinter Filter 2
    const I = Math.cos(w) ** 2; c.kasten(c.b * 0.2, 190, c.b * 0.6, 22, c.F.grund, { r: 4, rand: c.F.linie }); c.ctx.globalAlpha = 0.9; c.kasten(c.b * 0.2, 190, c.b * 0.6 * I, 22, c.F.gelb, { r: 4 }); c.ctx.globalAlpha = 1;
    c.text('Helligkeit', c.b * 0.2 - 8, 201, { aus: 'right', gr: 12 });
  },
});
