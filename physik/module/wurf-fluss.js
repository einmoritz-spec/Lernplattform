// Boot quert einen 60 m breiten Fluss: Eigengeschwindigkeit und Strömung überlagern sich
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const BR = 60;
const comp = (s) => { const w = (s.w * Math.PI) / 180, x = s.vf - s.vb * Math.sin(w), y = s.vb * Math.cos(w); return { x, y, t: BR / y }; };
export default (el) => sim(el, {
  alt: 'Von oben: Ein Boot überquert einen Fluss. Pfeile zeigen Bootsgeschwindigkeit, Strömung und die Summe.', hoehe: 350, lauf: true, tempo: 4,
  regler: [{ id: 'vb', name: 'Boot gegenüber Wasser', min: 2, max: 5, schritt: 0.5, wert: 3, einheit: 'm/s' }, { id: 'vf', name: 'Strömung', min: 0, max: 3, schritt: 0.5, wert: 1.5, einheit: 'm/s' }, { id: 'w', name: 'Bug flussaufwärts gedreht', min: 0, max: 50, schritt: 5, wert: 0, einheit: '°', text: (v) => `${v}°` }],
  geaendert: (s) => { s.halt(); s.t = 0; s.fertig = false; },
  schritt: (s) => { const T = comp(s).t; if (s.t >= T) { s.t = T; s.fertig = true; return 'halt'; } },
  anzeige: (s) => { const k = comp(s), ab = k.x * k.t; return [['gegenüber Ufer', `${de(Math.hypot(k.x, k.y), 2)} m/s`], ['Fahrzeit', `${de(k.t, 1)} s`], [ab < -0.5 ? 'oberhalb vom Ziel' : 'abgetrieben', `${de(Math.abs(ab), 0)} m`]]; },
  zeichne(c, s) {
    const k = comp(s), o = 52, u = c.h - 42, m = (u - o) / BR, mass = Math.min(m, (c.b * 0.55 - 24) / 90);
    // Start links von der Mitte, damit Abtrift in beide Richtungen passt
    const sx = c.b * 0.45, X = (v) => sx + v * mass, Y = (v) => u - v * m;
    c.kasten(0, o, c.b, u - o, c.F.himmel);
    c.linie(0, o, c.b, o, c.F.braun, 4); c.linie(0, u, c.b, u, c.F.braun, 4);
    c.linie(sx, u, sx, o, c.F.grau, 1.5, [5, 6]); c.kreis(sx, o, 6, c.F.gelb, c.F.text); c.text('Ziel', sx, o - 16);
    const ex = k.x * k.t;
    c.linie(sx, u, X(ex), o, c.F.text, 1.5, [2, 5]);
    for (const [fx, fy] of [[0.1, 0.25], [0.68, 0.5], [0.12, 0.78]]) if (s.vf) c.pfeil(c.b * fx, Y(BR * fy), c.b * fx + s.vf * 14, Y(BR * fy), c.F.grau, { dicke: 2 });
    const bx = X(k.x * s.t), by = Y(k.y * s.t), w = (s.w * Math.PI) / 180;
    c.ctx.save(); c.ctx.translate(bx, by); c.ctx.rotate(-w); c.zug([[0, -15], [8, -4], [8, 13], [-8, 13], [-8, -4]], c.F.text, 1.5, { zu: true, fuell: c.F.violett }); c.ctx.restore();
    // Geschwindigkeitspfeile am Boot: Boot, daran die Strömung, dazu die Summe
    const p = Math.min(17, (by - 6) / s.vb), hx = bx - Math.sin(w) * s.vb * p, hy = by - Math.cos(w) * s.vb * p;
    c.pfeil(bx, by, hx, hy, c.F.blau, { dicke: 2 }); if (s.vf) c.pfeil(hx, hy, hx + s.vf * p, hy, c.F.blau, { dicke: 2 });
    c.pfeil(bx, by, bx + k.x * p, by - k.y * p, c.F.blau, { dicke: 4.5 });
    c.text('dünn: Boot und Strömung', c.b / 2, c.h - 26, { gr: 12, farbe: c.F.blau, fett: true });
    c.text('dick: Geschwindigkeit zum Ufer', c.b / 2, c.h - 10, { gr: 12, farbe: c.F.blau, fett: true });
    c.text(`Fluss, ${BR} m breit`, c.b - 8, 14, { aus: 'right', gr: 12, farbe: c.F.grau });
  },
});
