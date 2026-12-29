// Gangunterschied hinter zwei Spalten in weiter Entfernung: Δs = d · sin α
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
import { css } from './licht-welle-farbe.js';
export default (el) => sim(el, {
  alt: 'Zwei Spalte, von denen parallele Strahlen unter dem Winkel Alpha ausgehen. Der längere Weg ist markiert.', hoehe: 330,
  regler: [{ id: 'a', name: 'Winkel α', min: 0, max: 40, schritt: 0.5, wert: 12, einheit: '°' }, { id: 'd', name: 'Spaltabstand d', min: 1, max: 4, schritt: 0.5, wert: 2, einheit: 'µm' }, { id: 'l', name: 'Wellenlänge', min: 400, max: 700, schritt: 10, wert: 500, einheit: 'nm' }],
  anzeige: (s) => { const q = (s.d * 1000 * Math.sin((s.a * Math.PI) / 180)) / s.l, f = q % 1; return [['Δs', `${de(q * s.l, 0)} nm`], ['Δs : λ', de(q, 2)], ['weit weg', f < 0.08 || f > 0.92 ? 'hell' : Math.abs(f - 0.5) < 0.08 ? 'dunkel' : 'dazwischen']]; },
  zeichne(c, s) {
    const a = (s.a * Math.PI) / 180, k = 34, x = 46, m = 120, y1 = m - (s.d * k) / 2, y2 = m + (s.d * k) / 2, L = c.b - x - 30;
    c.kasten(x - 5, 0, 6, y1 - 5, c.F.text); c.kasten(x - 5, y1 + 5, 6, y2 - y1 - 10, c.F.text); c.kasten(x - 5, y2 + 5, 6, 225 - y2 - 5, c.F.text);
    for (let i = 8; i < x - 10; i += 9) c.linie(i, y1 - 14, i, y2 + 14, css(s.l), 2);
    const r = [Math.cos(a), -Math.sin(a)], ds = s.d * k * Math.sin(a);
    // Strahlen als Wellenlinien, Wellenlänge im selben Maßstab wie d
    const welle = (y0, len) => { const lam = (s.l / 1000) * k, p = []; for (let t = 0; t <= len; t += 1) { const w = 6 * Math.cos((2 * Math.PI * t) / lam); p.push([x + r[0] * t + r[1] * w, y0 + r[1] * t - r[0] * w]); } c.zug(p, css(s.l), 2); };
    const len = Math.min(L / Math.cos(a) - 20, (y1 - 12) / Math.max(0.01, Math.sin(a)));
    welle(y1, len); welle(y2, len + ds);
    // Lot vom oberen Spalt auf den unteren Strahl
    const fx = x + r[0] * ds, fy = y2 + r[1] * ds;
    c.linie(x, y1, fx, fy, c.F.text, 1.5, [5, 4]); c.linie(x, y2, fx, fy, c.F.rot, 5); c.linie(x, y1, x, y2, c.F.grau, 1.5);
    c.linie(x, y2, x + 70, y2, c.F.grau, 1, [3, 3]);
    c.text('d', x - 17, m, { fett: true, grund: true });
    c.text(`α = ${de(s.a)}°`, x + 78, y2 + 2, { aus: 'left', gr: 12, grund: true });
    c.text('Δs', Math.max(fx + 16, x + 22), (y2 + fy) / 2 + 14, { farbe: c.F.rot, fett: true, grund: true });
    // beide Wellen am fernen Ort übereinander
    const y = 285, ph = (2 * Math.PI * s.d * 1000 * Math.sin(a)) / s.l;
    c.text('Am fernen Ort: beide Wellen und ihre Summe', 12, 240, { aus: 'left', gr: 12, farbe: c.F.grau });
    const kurve = (f, farbe, dicke, strich) => { const p = []; for (let i = 0; i <= 200; i++) { const u = (i / 200) * 6 * Math.PI; p.push([12 + (i / 200) * (c.b - 24), y - 15 * f(u)]); } c.zug(p, farbe, dicke, { strich }); };
    c.linie(12, y, c.b - 12, y, c.F.fein, 1);
    kurve((u) => Math.sin(u), c.F.grau, 1.5); kurve((u) => Math.sin(u + ph), c.F.grau, 1.5, [5, 4]); kurve((u) => Math.sin(u) + Math.sin(u + ph), css(s.l), 3.5);
  },
});
