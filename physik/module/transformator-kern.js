// Idealer Transformator: Windungszahlen wählen, Verbraucher zuschalten
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const U1 = 12, R = 100; // Primärspannung in V, Widerstand des Verbrauchers in Ω
const werte = (s) => { const U2 = (U1 * s.n2) / s.n1, I2 = s.last ? U2 / R : 0; return { U2, I2, I1: (U2 * I2) / U1 }; };
export default (el) => sim(el, {
  alt: 'Transformator mit zwei Spulen auf einem Eisenkern, Spannungen und Stromstärken auf beiden Seiten.', hoehe: (b) => Math.min(320, Math.max(270, b * 0.55)), lauf: 'gleich',
  regler: [{ id: 'n1', name: 'Windungen primär', min: 100, max: 1200, schritt: 100, wert: 600 }, { id: 'n2', name: 'Windungen sekundär', min: 100, max: 1200, schritt: 100, wert: 300 }],
  schalter: [{ id: 'last', name: 'Verbraucher mit 100 Ω angeschlossen', wert: false }],
  anzeige: (s) => { const w = werte(s); return [['Leistung primär', `${de(U1 * w.I1, 1)} W`], ['Leistung sekundär', `${de(w.U2 * w.I2, 1)} W`]]; },
  zeichne(c, s) {
    const w = werte(s), B = c.b, mitte = B / 2, kb = Math.min(230, B - 130), x0 = mitte - kb / 2, y0 = 40, kh = c.h - 112, d = 24;
    c.kasten(x0, y0, kb, kh, c.F.metall, { r: 6 }); c.kasten(x0 + d, y0 + d, kb - 2 * d, kh - 2 * d, c.F.karte, { r: 4 });
    const spule = (x, n, farbe) => { const zahl = n / 100, hoch = kh - 2 * d - 8; for (let i = 0; i < zahl; i++) { const y = y0 + d + 4 + hoch / 2 + (i - (zahl - 1) / 2) * (hoch / 12); c.ctx.strokeStyle = farbe; c.ctx.lineWidth = 3; c.ctx.beginPath(); c.ctx.ellipse(x, y, 24, 5, 0, 0, 7); c.ctx.stroke(); } };
    spule(x0 + d / 2, s.n1, c.F.braun); spule(x0 + kb - d / 2, s.n2, c.F.braun);
    // magnetisches Wechselfeld im Kern
    const f = Math.sin(s.t * 3), a = x0 + d / 2, b = x0 + kb - d / 2, o = y0 + d / 2, u = y0 + kh - d / 2;
    c.ctx.globalAlpha = 0.25 + 0.75 * Math.abs(f);
    const dir = f >= 0 ? 1 : -1;
    for (const [x, y] of [[mitte, o], [mitte, u]]) { const r = y === o ? dir : -dir; c.pfeil(x - 22 * r, y, x + 22 * r, y, c.F.tuerkis, { dicke: 3 }); }
    c.ctx.globalAlpha = 1;
    c.text('Magnetfeld', mitte, y0 + kh / 2, { farbe: c.F.tuerkis, gr: 12, fett: true });
    c.text('primär', a, 18, { fett: true }); c.text('sekundär', b, 18, { fett: true });
    const u1 = c.h - 52, u2 = c.h - 32, u3 = c.h - 12;
    for (const [x, n, U, I] of [[Math.max(62, a), s.n1, U1, w.I1], [Math.min(B - 62, b), s.n2, w.U2, w.I2]]) {
      c.text(`N = ${de(n)}`, x, u1);
      c.text(`U = ${de(U, 1)} V`, x, u2, { farbe: c.F.violett, fett: true });
      c.text(`I = ${de(I, 2)} A`, x, u3, { farbe: c.F.orange, fett: true });
    }
    if (s.last) { const x = Math.min(B - 20, b + 44); c.linie(b + 24, y0 + d + 8, x, y0 + d + 8); c.linie(x, y0 + d + 8, x, y0 + kh - d - 8); c.linie(b + 24, y0 + kh - d - 8, x, y0 + kh - d - 8); c.kasten(x - 8, y0 + kh / 2 - 20, 16, 40, c.F.karte, { rand: c.F.text }); }
    const l = Math.max(20, a - 44); c.linie(a - 24, y0 + d + 8, l, y0 + d + 8); c.linie(a - 24, y0 + kh - d - 8, l, y0 + kh - d - 8); c.kreis(l, y0 + kh / 2, 14, c.F.karte, c.F.text); c.text('~', l, y0 + kh / 2, { gr: 20 }); c.linie(l, y0 + d + 8, l, y0 + kh / 2 - 14); c.linie(l, y0 + kh / 2 + 14, l, y0 + kh - d - 8);
  },
});
