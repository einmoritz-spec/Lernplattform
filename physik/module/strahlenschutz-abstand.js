// Gammaquelle (Cs-137, 1 GBq), Bleiwand, Person in wählbarem Abstand
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const P1 = 90, HWD = 6.5; // µSv/h in 1 m; Halbwertsdicke Blei in mm
const leistung = (s) => (P1 / (s.r * s.r)) * 2 ** (-s.d / HWD);
export default (el) => sim(el, {
  alt: 'Eine Strahlenquelle, eine Bleiwand und eine Person. Darunter die Dosisleistung über dem Abstand.', hoehe: (b) => Math.min(360, Math.max(300, b * 0.55)),
  regler: [{ id: 'r', name: 'Abstand', min: 0.5, max: 5, schritt: 0.1, wert: 1, einheit: 'm' }, { id: 'd', name: 'Bleiwand', min: 0, max: 30, schritt: 1, wert: 0, einheit: 'mm' }, { id: 't', name: 'Aufenthaltsdauer', min: 5, max: 120, schritt: 5, wert: 60, einheit: 'min' }],
  ziehAchse: 'x', zieh: (s, x, y, art, c) => { if (art !== 'ab') s.r = Math.round(Math.max(0.5, Math.min(5, ((x - 46) / (c.b - 62)) * 5)) * 10) / 10; },
  anzeige: (s) => [['Dosisleistung', `${de(leistung(s), 1)} µSv/h`], ['Dosis in dieser Zeit', `${de((leistung(s) * s.t) / 60, 1)} µSv`]],
  zeichne(c, s) {
    const x0 = 46, b = c.b - 62, X = (r) => x0 + (r / 5) * b, ym = 56;
    for (let i = 0; i < 24; i++) { const a = (i / 24) * 2 * Math.PI; c.linie(x0 + 12 * Math.cos(a), ym + 12 * Math.sin(a), x0 + 30 * Math.cos(a), ym + 30 * Math.sin(a), c.F.gelb, 1.5); }
    // Strahlen zur Person, hinter der Wand schwächer
    const xw = X(0.3), xp = X(s.r);
    for (const dy of [-10, 0, 10]) { c.linie(x0 + 10, ym + dy * 0.3, xw, ym + dy, c.F.gelb, 2); c.ctx.globalAlpha = Math.max(0.12, 2 ** (-s.d / HWD)); c.linie(xw, ym + dy, xp - 12, ym + dy * 1.6, c.F.gelb, 2); c.ctx.globalAlpha = 1; }
    c.kreis(x0, ym, 9, c.F.gelb, c.F.text);
    if (s.d) c.kasten(xw - 1, ym - 36, 2 + s.d * 0.4, 72, c.F.metall, { rand: c.F.text, dicke: 1 });
    c.kreis(xp, ym - 12, 9, c.F.violett); c.kasten(xp - 9, ym - 1, 18, 34, c.F.violett, { r: 6 });
    c.text('Quelle', x0, 104, { gr: 12 }); if (s.d) c.text('Blei', xw + 6, 12, { gr: 12 });
    c.text('Person', Math.min(xp, c.b - 26), s.r < 1.2 ? 12 : 104, { gr: 12 });
    const kurve = []; for (let r = 0.5; r <= 5.001; r += 0.05) kurve.push([r, (P1 / (r * r)) * 2 ** (-s.d / HWD)]);
    const D = c.diagramm({ x: x0, y: 140, b, h: c.h - 176, xMax: 5, yMax: 100, xName: 'Abstand in m', yName: 'Dosisleistung in µSv/h', kurven: [{ p: kurve, farbe: c.F.orange }] });
    c.kreis(D.x(s.r), D.y(Math.min(100, leistung(s))), 6, c.F.violett);
  },
});
