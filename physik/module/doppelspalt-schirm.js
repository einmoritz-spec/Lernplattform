// Interferenzbild von N sehr schmalen Spalten auf einem Schirm
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
import { css } from './licht-welle-farbe.js';
const E = 1, W = 0.4; // Schirmabstand in m, halbe Schirmbreite in m
const staerke = (x, d, l, N) => { const phi = (Math.PI * d * 1e-6 * (x / Math.hypot(x, E))) / (l * 1e-9), n = Math.sin(phi); return Math.abs(n) < 1e-6 ? 1 : (Math.sin(N * phi) / (N * n)) ** 2; };
export default (el) => sim(el, {
  alt: 'Interferenzbild auf einem Schirm und darunter der Verlauf der Intensität.', hoehe: 280,
  wahl: [{ id: 'N', name: 'Zahl der Spalte', werte: { 2: '2', 5: '5', 20: '20' }, wert: '2' }, { id: 'licht', name: 'Licht', werte: { eins: 'Eine Farbe', weiss: 'Weiß' }, wert: 'eins' }],
  regler: [{ id: 'l', name: 'Wellenlänge', min: 400, max: 700, schritt: 10, wert: 630, einheit: 'nm' }, { id: 'd', name: 'Spaltabstand d', min: 3, max: 10, schritt: 0.5, wert: 5, einheit: 'µm' }],
  geaendert: (s, id) => { if (id === 'licht') s.regler('l', { aus: s.licht === 'weiss' }); },
  anzeige: (s) => { if (s.licht === 'weiss') return [['Mitte', 'weiß'], ['daneben', 'Spektren']]; const q = (s.l * 1e-9) / (s.d * 1e-6); return [['Winkel 1. Maximum', `${de((Math.asin(q) * 180) / Math.PI, 1)}°`], ['Abstand zur Mitte', `${de((E * q) / Math.sqrt(1 - q * q) * 100, 1)} cm`]]; },
  zeichne(c, s) {
    const x0 = 12, b = c.b - 24, N = +s.N, weiss = s.licht === 'weiss';
    c.text('Schirm in 1 m Abstand', x0, 14, { aus: 'left', gr: 12, farbe: c.F.grau });
    c.kasten(x0, 26, b, 70, '#000');
    const farben = weiss ? [420, 460, 500, 540, 580, 620, 660] : [s.l];
    c.ctx.save(); c.ctx.globalCompositeOperation = 'lighter';
    for (const l of farben) {
      c.ctx.fillStyle = css(l);
      for (let px = 0; px < b; px++) { let I = 0; for (let k = 0; k < 4; k++) I = Math.max(I, staerke(((px + k / 4) / b) * 2 * W - W, s.d, l, N)); c.ctx.globalAlpha = I * (weiss ? 0.6 : 1); c.ctx.fillRect(x0 + px, 26, 1.2, 70); }
    }
    c.ctx.restore();
    const yu = 230, h = 90, X = (x) => x0 + ((x + W) / (2 * W)) * b;
    c.text(weiss ? 'Intensität für 460 nm und 620 nm' : 'Intensität', x0, 118, { aus: 'left', gr: 12, farbe: c.F.grau });
    for (const l of weiss ? [460, 620] : [s.l]) { const p = []; for (let i = 0; i <= b * 3; i++) { const x = (i / (b * 3)) * 2 * W - W; p.push([X(x), yu - h * staerke(x, s.d, l, N)]); } c.zug(p, css(l), 2); }
    c.linie(x0, yu, x0 + b, yu, c.F.grau, 1.5);
    for (const v of [-0.3, -0.2, -0.1, 0, 0.1, 0.2, 0.3]) { c.linie(X(v), yu, X(v), yu + 5, c.F.grau, 1); c.text(de(v * 100), X(v), yu + 17, { gr: 11, farbe: c.F.grau }); }
    c.text('Abstand von der Mitte in cm', x0 + b, yu + 36, { aus: 'right', gr: 12, farbe: c.F.grau });
  },
});
