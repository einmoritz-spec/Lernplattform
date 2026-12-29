// Schattenraum: eine oder zwei Lampen, Gegenstand zum Verschieben, Schirm
import { sim } from '../../gemeinsam/nawi/js/sim.js';
export default (el) => sim(el, {
  alt: 'Eine Lampe beleuchtet einen Gegenstand, auf dem Schirm entsteht ein Schatten.', hoehe: (b) => Math.min(340, b * 0.72),
  wahl: [{ id: 'n', name: 'Lampen', werte: { 1: 'Eine', 2: 'Zwei' }, wert: '1' }],
  regler: [{ id: 'g', name: 'Abstand Lampe bis Gegenstand', min: 20, max: 80, schritt: 1, wert: 45, einheit: 'cm' }, { id: 'd', name: 'Größe des Gegenstands', min: 4, max: 16, schritt: 1, wert: 10, einheit: 'cm' }],
  schalter: [{ id: 'strahlen', name: 'Randstrahlen zeigen', wert: true }],
  ziehAchse: 'x', zieh: (s, x, y, art, c) => { if (art !== 'ab') s.g = Math.max(20, Math.min(80, Math.round(((x - 34) / (c.b - 90)) * 100))); },
  anzeige: (s) => { const G = (s.d * 100) / s.g; return s.n === '1' ? [['Abstand Lampe bis Schirm', '100 cm'], ['Höhe des Schattens', `${String(Math.round(G * 10) / 10).replace('.', ',')} cm`]] : [['Kernschatten', `${kern(s).toString().replace('.', ',')} cm`], ['Ganzer Schatten', `${(Math.round(10 * (G + (LA * (100 - s.g)) / s.g)) / 10).toString().replace('.', ',')} cm`]]; },
  zeichne(c, s) {
    const x0 = 34, L = c.b - 90, xs = x0 + L, m = c.h / 2, k = Math.min(L / 100, c.h / 62) , xg = x0 + (L * s.g) / 100, h = (s.d / 2) * k;
    const lampen = s.n === '1' ? [m] : [m - (LA / 2) * k, m + (LA / 2) * k];
    const treff = (yl, yg) => yl + ((yg - yl) * 100) / s.g;
    c.kasten(0, 0, c.b, c.h, s.n && c.F.himmel);
    // Lichtbündel und Schattenräume
    c.ctx.save(); c.ctx.beginPath(); c.ctx.rect(0, 0, xs, c.h); c.ctx.clip();
    for (const yl of lampen) { c.ctx.globalAlpha = 0.42; c.zug([[xg, m - h], [xs, treff(yl, m - h)], [xs, treff(yl, m + h)], [xg, m + h]], '', 0, { zu: true, fuell: c.F.nacht }); c.ctx.globalAlpha = 1; }
    if (s.strahlen) lampen.forEach((yl, i) => { for (const yg of [m - h, m + h]) c.linie(x0, yl, xs, treff(yl, yg), i ? c.F.orange : c.F.gelb, 2); });
    c.ctx.restore();
    // Schirm: Helligkeit an jeder Stelle
    for (let y = 0; y < c.h; y += 2) { const hell = lampen.filter((yl) => { const yg = yl + ((y - yl) * s.g) / 100; return Math.abs(yg - m) > h; }).length / lampen.length; c.kasten(xs, y, 14, 2.5, hell === 1 ? c.F.licht : hell ? c.F.metall : c.F.nacht); }
    c.kasten(xg - 5, m - h, 10, 2 * h, c.F.violett, { r: 3 });
    lampen.forEach((yl, i) => { c.kreis(x0, yl, 17, c.F.licht); c.kreis(x0, yl, 9, i ? c.F.orange : c.F.gelb, '#fff'); });
    const u = c.h - 14; c.text('Lampe', x0, u, { grund: true }); c.text('Gegenstand', xg, u, { grund: true }); c.text('Schirm', xs + 6, u, { grund: true });
    if (s.n === '2') { const o = treff(lampen[0], m - h), v = treff(lampen[1], m - h); if (v < o && Math.abs(o - v) > 22) c.text('Halbschatten', xs - 8, (o + v) / 2, { aus: 'right', grund: true }); if (kern(s) > 0) c.text('Kernschatten', xs - 8, m, { aus: 'right', grund: true }); }
    else c.text('Schatten', xs - 8, m, { aus: 'right', grund: true });
  },
});
const LA = 9; // Abstand der beiden Lampen in cm
const kern = (s) => Math.max(0, Math.round(10 * ((s.d * 100) / s.g - (LA * (100 - s.g)) / s.g)) / 10);
