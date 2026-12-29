// Elektron im eindimensionalen Potenzialtopf mit unendlich hohen Wänden
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const E = (n, L) => (0.37603 * n * n) / (L * L); // eV, L in nm
export default (el) => sim(el, {
  alt: 'Wellenfunktion und ihr Quadrat im Potenzialtopf.', hoehe: 320,
  regler: [{ id: 'n', name: 'Quantenzahl n', min: 1, max: 5, schritt: 1, wert: 1 }, { id: 'L', name: 'Breite L des Topfs', min: 0.2, max: 1, schritt: 0.05, wert: 0.5, einheit: 'nm' }],
  anzeige: (s) => [['Energie', `${de(E(s.n, s.L), 2)} eV`], ['de-Broglie-Wellenlänge', `${de((2 * s.L) / s.n, 2)} nm`], ['Knoten im Inneren', de(s.n - 1)]],
  zeichne(c, s) {
    const F = c.F, b = (c.b - 40) * s.L, x0 = c.b / 2 - b / 2;
    const bild = (y, h, f, farbe, name, fuell) => {
      c.text(name, 10, y - h - 14, { aus: 'left', gr: 12, farbe: F.grau });
      const p = []; for (let i = 0; i <= 200; i++) p.push([x0 + (b * i) / 200, y - h * f(i / 200)]);
      if (fuell) { c.ctx.globalAlpha = 0.25; c.zug([[x0, y], ...p, [x0 + b, y]], farbe, 0, { zu: true, fuell: farbe }); c.ctx.globalAlpha = 1; }
      c.linie(x0, y, x0 + b, y, F.grau, 1, [4, 4]); c.zug(p, farbe, 2.5);
    };
    bild(92, 44, (u) => Math.sin(s.n * Math.PI * u), F.blau, 'Wellenfunktion ψ');
    bild(268, 84, (u) => Math.sin(s.n * Math.PI * u) ** 2, F.tuerkis, 'ψ²: Nachweiswahrscheinlichkeitsdichte', true);
    for (const x of [x0, x0 + b]) { c.linie(x, 46, x, 136, F.text, 5); c.linie(x, 176, x, 268, F.text, 5); }
    c.pfeil(c.b / 2, 290, x0, 290, F.grau, { dicke: 1.5 }); c.pfeil(c.b / 2, 290, x0 + b, 290, F.grau, { dicke: 1.5 });
    c.text(`L = ${de(s.L, 2)} nm`, c.b / 2, 307, { gr: 12 });
  },
});
