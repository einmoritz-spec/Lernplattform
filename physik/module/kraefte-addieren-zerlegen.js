// Lampe an zwei Seilen: die Gewichtskraft wird auf die Seilrichtungen verteilt
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const seil = (s) => s.G / (2 * Math.sin((s.a * Math.PI) / 180));
export default (el) => sim(el, {
  alt: 'Eine Lampe hängt an zwei schrägen Seilen. Kraftpfeile zeigen Gewichtskraft und Seilkräfte.', hoehe: 320,
  regler: [{ id: 'a', name: 'Winkel der Seile zur Waagerechten', min: 15, max: 80, schritt: 5, wert: 30, einheit: '°' }, { id: 'G', name: 'Gewichtskraft der Lampe', min: 10, max: 30, schritt: 5, wert: 20, einheit: 'N' }],
  anzeige: (s) => [['Gewichtskraft', `${s.G} N`], ['Kraft in jedem Seil', `${de(seil(s), 1)} N`]],
  zeichne(c, s) {
    const w = (s.a * Math.PI) / 180, mx = c.b / 2, my = 165, F = seil(s), k = Math.min(2.3, (c.b / 2 - 20) / 56);
    const L = Math.min((c.b / 2 - 8) / Math.cos(w), (my - 14) / Math.sin(w)), dx = L * Math.cos(w), dy = L * Math.sin(w);
    for (const v of [-1, 1]) { c.linie(mx, my, mx + v * dx, my - dy, c.F.metall, 2); c.kreis(mx + v * dx, my - dy, 5, c.F.text); }
    const fx = F * k * Math.cos(w), fy = F * k * Math.sin(w), Gp = s.G * k;
    for (const v of [-1, 1]) c.linie(mx + v * fx, my - fy, mx, my - Gp, c.F.grau, 1.5, [5, 5]);
    for (const v of [-1, 1]) c.pfeil(mx, my, mx + v * fx, my - fy, c.F.rot);
    c.pfeil(mx, my, mx, my - Gp, c.F.rot, { dicke: 1.8 });
    c.kreis(mx, my + 62, 17, c.F.gelb, c.F.text); c.linie(mx, my, mx, my + 45, c.F.metall, 2);
    c.pfeil(mx, my + 62, mx, my + 62 + Gp, c.F.rot);
    c.kreis(mx, my, 5, c.F.text);
    c.text('Gewichtskraft', mx + 9, my + 62 + Math.max(24, Gp * 0.7), { farbe: c.F.rot, fett: true, aus: 'left', grund: true });
    for (const v of [-1, 1]) c.text('Seilkraft', Math.max(36, Math.min(c.b - 36, mx + v * Math.max(48, fx))), Math.min(my + 20, my - fy + 24), { farbe: c.F.rot, fett: true, grund: true });
    c.text('oben: Summe der Seilkräfte', 6, c.h - 10, { gr: 11, aus: 'left', farbe: c.F.grau });
  },
});
