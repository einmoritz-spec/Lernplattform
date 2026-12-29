// Gedämpfter Schwingkreis neben einem Federschwinger. q = Ladung der oberen Platte, i = dq/dt.
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const U0 = 10, LUPE = 1 / 200; // 1 s Bildschirmzeit = 5 ms
const werte = (s, t) => { // t in s (echte Zeit)
  const C = s.C * 1e-6, d = s.R / (2 * s.L), w = Math.sqrt(1 / (s.L * C) - d * d), e = Math.exp(-d * t), Q = C * U0;
  const q = Q * e * (Math.cos(w * t) + (d / w) * Math.sin(w * t)), i = -Q * e * ((w * w + d * d) / w) * Math.sin(w * t);
  return { u: q / C / U0, i: i / (Q / Math.sqrt(s.L * C)), Eel: q * q / (2 * C), Emag: s.L * i * i / 2, E0: C * U0 * U0 / 2 };
};
export default (el) => sim(el, {
  alt: 'Links ein Schwingkreis aus Kondensator und Spule, rechts ein Federschwinger, darunter die Energieanteile.', hoehe: () => 360,
  lauf: true,
  regler: [
    { id: 'L', name: 'Induktivität L', min: 0.5, max: 4, schritt: 0.5, wert: 2, einheit: 'H' },
    { id: 'C', name: 'Kapazität C', min: 1, max: 8, schritt: 1, wert: 4, einheit: 'µF' },
    { id: 'R', name: 'Widerstand R (Dämpfung)', min: 0, max: 200, schritt: 20, wert: 0, einheit: 'Ω' },
  ],
  geaendert: (s) => { s.t = 0; },
  anzeige: (s) => [['Periodendauer T', `${de((2 * Math.PI / Math.sqrt(1 / (s.L * s.C * 1e-6) - (s.R / (2 * s.L)) ** 2)) * 1000, 1)} ms`], ['Zeit (Zeitlupe)', `${de(s.t * LUPE * 1000, 1)} ms`]],
  zeichne(c, s) {
    const e = werte(s, s.t * LUPE), h = c.b / 2;
    // Schwingkreis
    const x1 = h * 0.24, x2 = h * 0.76, oben = 40, unten = 160, m = 100;
    c.zug([[x1, m - 14], [x1, oben], [x2, oben], [x2, m - 36]], c.F.text, 2);
    c.zug([[x1, m + 14], [x1, unten], [x2, unten], [x2, m + 36]], c.F.text, 2);
    c.linie(x1 - 22, m - 14, x1 + 22, m - 14, c.F.text, 4); c.linie(x1 - 22, m + 14, x1 + 22, m + 14, c.F.text, 4);
    const a = Math.abs(e.u);
    if (a > 0.06) {
      c.ctx.globalAlpha = 0.3 + 0.7 * a;
      for (const dx of [-12, 0, 12]) c.pfeil(x1 + dx, m - 10 * Math.sign(e.u), x1 + dx, m + 10 * Math.sign(e.u), c.F.violett, { dicke: 2 });
      c.text(e.u > 0 ? '+' : '−', x1 - 32, m - 16, { gr: 18, fett: true, farbe: c.F.violett }); c.text(e.u > 0 ? '−' : '+', x1 - 32, m + 16, { gr: 18, fett: true, farbe: c.F.violett });
      c.ctx.globalAlpha = 1;
    }
    for (let k = 0; k < 6; k++) { c.ctx.beginPath(); c.ctx.ellipse(x2, m - 30 + k * 12, 14, 6, 0, 0, 7); c.ctx.strokeStyle = c.F.braun; c.ctx.lineWidth = 3; c.ctx.stroke(); }
    const b = Math.abs(e.i);
    if (b > 0.06) {
      c.ctx.globalAlpha = b; c.ctx.beginPath(); c.ctx.ellipse(x2, m, 28, 50, 0, 0, 7); c.ctx.strokeStyle = c.F.orange; c.ctx.lineWidth = 1 + 2 * b; c.ctx.setLineDash([5, 4]); c.ctx.stroke(); c.ctx.setLineDash([]); c.ctx.globalAlpha = 1;
      c.text('B-Feld', x2, unten + 14, { gr: 12, farbe: c.F.orange, grund: true });
      const xm = (x1 + x2) / 2, len = 8 + 18 * b, d = e.i > 0 ? -1 : 1; // i > 0: oben zum Kondensator hin
      c.pfeil(xm - d * len / 2, oben, xm + d * len / 2, oben, c.F.orange, { dicke: 4 });
    }
    c.text('Schwingkreis', h / 2, 14, { fett: true });
    // Federschwinger
    const w = h - 16, xw = h + 10, ruhe = h + w * 0.55, x = ruhe + e.u * w * 0.24, yb = 116;
    c.linie(xw, 60, xw, yb, c.F.text, 4); c.linie(xw, yb, c.b - 4, yb, c.F.text, 2);
    const p = [[xw, 96]]; for (let k = 1; k < 16; k++) p.push([xw + ((x - 18 - xw) * k) / 16, 96 + (k % 2 ? -10 : 10)]); p.push([x - 18, 96]); c.zug(p, c.F.grau, 2);
    c.kasten(x - 18, 78, 36, yb - 80, c.F.metall, { r: 4, rand: c.F.text });
    c.linie(ruhe, yb - 4, ruhe, yb + 10, c.F.grau, 2); c.text('Ruhelage', ruhe, yb + 22, { gr: 11, farbe: c.F.grau });
    if (b > 0.06) c.pfeil(x, 62, x + e.i * w * 0.2, 62, c.F.blau);
    c.text('Federschwinger', h + h / 2, 14, { fett: true });
    // Energien
    const bx = 8, bw = c.b - 16;
    const balken = (y, name, anteil, farbe) => { c.text(name, bx, y, { aus: 'left', gr: 12 }); c.kasten(bx, y + 11, bw, 16, c.F.grund, { r: 4 }); c.kasten(bx, y + 11, bw * Math.max(0, Math.min(1, anteil)), 16, farbe, { r: 4 }); };
    balken(196, 'elektrisches Feld ↔ Spannenergie', e.Eel / e.E0, c.F.violett);
    balken(246, 'Magnetfeld ↔ Bewegungsenergie', e.Emag / e.E0, c.F.orange);
    balken(296, 'Summe', (e.Eel + e.Emag) / e.E0, c.F.tuerkis);
    c.text(`${de(((e.Eel + e.Emag) / e.E0) * 100, 0)} % der Anfangsenergie`, c.b / 2, 343, { gr: 12, farbe: c.F.grau });
  },
});
