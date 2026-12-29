// Reflexion an einer dünnen Schicht in Zweistrahlnäherung, senkrechter Einfall
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
import { css, farbe } from './licht-welle-farbe.js';
const FAELLE = { seife: { n: [1, 1.33, 1], name: 'Seifenhaut' }, mgf: { n: [1, 1.38, 1.52], name: 'Schicht auf Glas' } };
const refl = (f, d, l) => { const [a, b, c] = FAELLE[f].n, r1 = (a - b) / (a + b), r2 = (b - c) / (b + c); return r1 * r1 + r2 * r2 + 2 * r1 * r2 * Math.cos((4 * Math.PI * b * d) / l); };
export default (el) => sim(el, {
  alt: 'Skizze einer dünnen Schicht mit zwei reflektierten Strahlen und Diagramm des reflektierten Anteils für jede Wellenlänge.', hoehe: 340,
  wahl: [{ id: 'f', name: 'Aufbau', werte: { seife: 'Seifenhaut in Luft', mgf: 'Vergütung auf Glas' }, wert: 'seife' }],
  regler: [{ id: 'd', name: 'Schichtdicke', min: 0, max: 800, schritt: 5, wert: 300, einheit: 'nm' }],
  anzeige: (s) => { const n = FAELLE[s.f].n[1]; return [['optischer Weg 2·n·d', `${de(2 * n * s.d, 0)} nm`], ['reflektiert bei 550 nm', `${de(100 * refl(s.f, s.d, 550), 1)} %`]]; },
  zeichne(c, s) {
    const gl = s.f === 'mgf', dick = 8 + s.d / 20, o = 58, xm = c.b * 0.36;
    // Skizze (Strahlen schräg gezeichnet, gerechnet wird senkrecht)
    c.ctx.globalAlpha = 0.35; c.kasten(10, o, c.b * 0.66, dick, c.F.wasser); if (gl) c.kasten(10, o + dick, c.b * 0.66, 100 - o - dick + 12, c.F.metall); c.ctx.globalAlpha = 1;
    c.linie(10, o, 10 + c.b * 0.66, o, c.F.text, 1); c.linie(10, o + dick, 10 + c.b * 0.66, o + dick, c.F.text, 1);
    c.pfeil(xm - 40, 8, xm, o, c.F.text, { dicke: 2 });
    c.pfeil(xm, o, xm + 40, 8, c.F.blau, { dicke: 2 }); c.text('1', xm + 27, 11, { farbe: c.F.blau, fett: true });
    c.linie(xm, o, xm + 9, o + dick, c.F.orange, 2); c.linie(xm + 9, o + dick, xm + 18, o, c.F.orange, 2); c.pfeil(xm + 18, o, xm + 58, 8, c.F.orange, { dicke: 2 }); c.text('2', xm + 68, 14, { farbe: c.F.orange, fett: true });
    c.text(`d = ${de(s.d)} nm`, c.b - 10, o + 8, { aus: 'right', gr: 12 }); c.text(gl ? 'n = 1,38' : 'n = 1,33', c.b - 10, o + 26, { aus: 'right', gr: 12, farbe: c.F.grau }); if (gl) c.text('Glas 1,52', c.b - 10, o + 44, { aus: 'right', gr: 12, farbe: c.F.grau });
    // Diagramm
    const x = 36, b = c.b - 50, yo = 148, h = 100, max = gl ? 6 : 10;
    const X = (l) => x + ((l - 380) / 400) * b, Y = (v) => yo + h - (v / max) * h;
    c.text('reflektierter Anteil in %', 4, yo - 16, { aus: 'left', gr: 12, farbe: c.F.grau });
    for (let v = 0; v <= max; v += 2) { c.linie(x, Y(v), x + b, Y(v), c.F.fein, 1); c.text(de(v), x - 6, Y(v), { aus: 'right', gr: 11, farbe: c.F.grau }); }
    for (let l = 380; l < 780; l += 5) c.kasten(X(l), yo + h + 3, (b * 5) / 400 + 0.8, 8, css(l));
    for (const l of [400, 500, 600, 700]) c.text(de(l), X(l), yo + h + 22, { gr: 11, farbe: c.F.grau });
    c.text('λ in nm', x + b, yo + h + 37, { aus: 'right', gr: 12, farbe: c.F.grau });
    if (gl) c.linie(x, Y(4.26), x + b, Y(4.26), c.F.grau, 1.5, [6, 4]);
    const p = []; for (let l = 380; l <= 780; l += 4) p.push([X(l), Y(100 * refl(s.f, s.d, l))]); c.zug(p, c.F.blau, 3);
    if (gl) c.text('gestrichelt: ohne Schicht', x + b, yo - 16, { aus: 'right', gr: 11, farbe: c.F.grau });
    else {
      // Farbe des reflektierten weißen Lichts
      let sum = [0, 0, 0], weiss = [0, 0, 0];
      for (let l = 380; l <= 780; l += 5) { const f = farbe(l), R = refl(s.f, s.d, l) / 0.08; f.forEach((v, i) => { sum[i] += v * R; weiss[i] += v; }); }
      c.kasten(c.b - 44, 4, 34, 34, `rgb(${sum.map((v, i) => Math.round(255 * Math.min(1, v / weiss[i]) ** 0.8)).join(',')})`, { r: 6, rand: c.F.text, dicke: 1 });
      c.text('Farbe', c.b - 50, 14, { aus: 'right', gr: 11, farbe: c.F.grau }); c.text('im Reflex', c.b - 50, 28, { aus: 'right', gr: 11, farbe: c.F.grau });
    }
  },
});
