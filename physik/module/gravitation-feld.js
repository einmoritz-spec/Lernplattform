// Radialfeld eines Himmelskörpers: Sonde verschieben, Feldstärke ablesen
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const K = { erde: ['Erde', 9.82, 6371], mond: ['Mond', 1.62, 1737], mars: ['Mars', 3.73, 3390], jupiter: ['Jupiter', 24.8, 69911] };
const gAn = (s) => K[s.k][1] / (s.x * s.x);
// Maßstab im oberen Bild: Radius R in px, Mittelpunkt bei x0
const bild = (b) => { const R = Math.min((b - 16) / 5, 72); return { R, x0: R + 4 }; };
export default (el) => sim(el, {
  alt: 'Himmelskörper mit Feldlinien und Äquipotenziallinien, eine Sonde mit Kraftpfeil. Darunter die Feldstärke über dem Abstand.', hoehe: (b) => Math.min(380, Math.max(340, b * 0.55)),
  wahl: [{ id: 'k', name: 'Himmelskörper', werte: { erde: 'Erde', mond: 'Mond', mars: 'Mars', jupiter: 'Jupiter' }, wert: 'erde' }],
  regler: [{ id: 'x', name: 'Abstand vom Mittelpunkt in Radien', min: 1, max: 4, schritt: 0.1, wert: 1.5, text: (v) => `${de(v, 1)} R` }],
  ziehAchse: 'x', zieh: (s, x, y, art, c) => { if (art === 'ab') return; const m = y < 190 ? bild(c.b) : { R: (c.b - 62) / 4, x0: 46 }; s.x = Math.round(Math.max(1, Math.min(4, (x - m.x0) / m.R)) * 10) / 10; },
  anzeige: (s) => [['Höhe über der Oberfläche', `${de((s.x - 1) * K[s.k][2], 0)} km`], ['Feldstärke g', `${de(gAn(s), 2)} m/s²`], ['Anteil vom Wert am Boden', `${de(100 / (s.x * s.x), 0)} %`]],
  zeichne(c, s) {
    const { R, x0 } = bild(c.b), ym = 90;
    c.ctx.save(); c.ctx.beginPath(); c.ctx.rect(0, 0, c.b, 180); c.ctx.clip();
    for (let i = 0; i < 16; i++) { const a = (i / 16) * 2 * Math.PI, co = Math.cos(a), si = Math.sin(a), r1 = R; c.linie(x0 + co * r1, ym + si * r1, x0 + co * R * 5, ym + si * R * 5, c.F.fein, 1.5); const rm = r1 + 24; c.pfeil(x0 + co * (rm + 8), ym + si * (rm + 8), x0 + co * (rm - 4), ym + si * (rm - 4), c.F.grau, { dicke: 1.5 }); }
    for (const n of [1.5, 2, 3, 4]) c.kreis(x0, ym, R * n, null, c.F.violett, 1);
    c.ctx.restore();
    c.kreis(x0, ym, R, c.F.blau);
    // Sonde auf der waagerechten Achse, Pfeil zum Mittelpunkt
    const xs = x0 + R * s.x, l = 70 / (s.x * s.x) + 4;
    c.pfeil(xs, ym, xs - l, ym, c.F.rot);
    c.kreis(xs, ym, 7, c.F.gelb, c.F.text, 1.5);
    c.text('g', xs - l / 2, ym - 14, { farbe: c.F.rot, fett: true, grund: true });
    c.text(K[s.k][0], 6, 14, { aus: 'left', fett: true, grund: true });
    const p = []; for (let x = 1; x <= 4.001; x += 0.05) p.push([x, K[s.k][1] / (x * x)]);
    const D = c.diagramm({ x: 46, y: 208, b: c.b - 62, h: c.h - 244, xMax: 4, yMax: Math.ceil(K[s.k][1] * 1.05), xName: 'Abstand in Radien R', yName: 'g in m/s²', kurven: [{ p, farbe: c.F.rot }] });
    c.kreis(D.x(s.x), D.y(gAn(s)), 6, c.F.gelb, c.F.text, 1.5);
  },
});
