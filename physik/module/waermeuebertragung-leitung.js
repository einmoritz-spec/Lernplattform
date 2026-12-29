// Wärmeleitung in einem Stab: ein Ende in 90 °C heißem Wasser, Wachskugeln als Anzeiger
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const A = { kupfer: 111e-6, alu: 97e-6, stahl: 13e-6, glas: 0.5e-6 }; // Temperaturleitfähigkeit in m²/s
const erfc = (x) => { const t = 1 / (1 + 0.5 * x); return t * Math.exp(-x * x - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277))))))))); };
const temp = (stoff, x, sek) => (sek <= 0 ? (x <= 0 ? 90 : 20) : 20 + 70 * erfc(x / (2 * Math.sqrt(A[stoff] * sek))));
const KUGELN = [0.05, 0.1, 0.15], SCHMILZT = 50, DAUER = 600;

export default (el) => sim(el, {
  alt: 'Ein Stab wird links erhitzt. Wachs hält drei Kugeln fest, die nacheinander herunterfallen.', hoehe: (b) => Math.min(210, Math.max(190, b * 0.34)), lauf: true, tempo: 20,
  wahl: [{ id: 'stoff', name: 'Stab aus', werte: { kupfer: 'Kupfer', alu: 'Aluminium', stahl: 'Stahl', glas: 'Glas' }, wert: 'kupfer' }],
  start: (s) => { s.fall = KUGELN.map(() => null); },
  geaendert: (s) => { s.halt(); s.t = 0; s.fertig = false; s.fall = KUGELN.map(() => null); },
  schritt: (s) => {
    KUGELN.forEach((x, i) => { if (s.fall[i] === null && temp(s.stoff, x, s.t) >= SCHMILZT) s.fall[i] = s.t; });
    if (s.t >= DAUER) { s.t = DAUER; s.fertig = true; return 'halt'; }
  },
  anzeige: (s) => [['Zeit', `${de(Math.floor(s.t / 60), 0)} min ${de(Math.floor(s.t % 60), 0)} s`], ...KUGELN.map((x, i) => [`Kugel bei ${de(x * 100, 0)} cm`, s.fall[i] === null ? 'hält' : `fiel nach ${de(s.fall[i], 0)} s`])],
  zeichne(c, s) {
    const w = c.b, x0 = 46, L = w - x0 - 16, X = (m) => x0 + (m / 0.2) * L, y = 66, boden = c.h - 34;
    c.kasten(6, y - 34, x0 - 6, 68, c.F.wasser, { r: 6 }); c.ctx.globalAlpha = 0.45; c.kasten(6, y - 34, x0 - 6, 68, c.F.rot, { r: 6 }); c.ctx.globalAlpha = 1;
    c.text('90 °C', 27, y - 48, { fett: true });
    for (let i = 0; i < 80; i++) {
      const x = x0 + (L * i) / 80, T = temp(s.stoff, (i / 80) * 0.2, s.t);
      c.kasten(x, y - 10, L / 80 + 0.6, 20, c.F.metall); c.ctx.globalAlpha = Math.max(0, (T - 20) / 70); c.kasten(x, y - 10, L / 80 + 0.6, 20, c.F.rot); c.ctx.globalAlpha = 1;
    }
    c.kasten(x0, y - 10, L, 20, null, { rand: c.F.text, dicke: 1.5 });
    c.linie(8, boden + 10, w - 8, boden + 10, c.F.linie, 3);
    KUGELN.forEach((m, i) => {
      const t = s.fall[i] === null ? 0 : (s.t - s.fall[i]) / 20; // Fall in Bildsekunden
      const ky = Math.min(boden, y + 20 + 400 * t * t);
      if (s.fall[i] === null) c.kreis(X(m), y + 12, 5, c.F.gelb);
      c.kreis(X(m), ky, 8, c.F.violett);
      c.text(`${de(temp(s.stoff, m, s.t), 0)} °C`, X(m), y - 24, {});
      c.text(`${de(m * 100, 0)} cm`, X(m), c.h - 11, { gr: 12, farbe: c.F.grau });
    });
  },
});
