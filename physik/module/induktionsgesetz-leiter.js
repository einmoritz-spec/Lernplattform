// Leiterstab auf zwei Schienen im Magnetfeld (B zeigt in die Bildebene). Nach rechts bewegt: oberes Ende Pluspol.
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const R = 2; // Ohm
const U = (s) => s.B * s.l * s.v; // > 0: oberes Ende ist der Pluspol
export default (el) => sim(el, {
  alt: 'Ein Leiterstab gleitet auf zwei Schienen durch ein Magnetfeld, das in die Bildebene zeigt.', hoehe: (b) => Math.min(340, Math.max(290, b * 0.5)),
  lauf: 'gleich',
  regler: [
    { id: 'v', name: 'Geschwindigkeit v (+ nach rechts)', min: -4, max: 4, schritt: 0.5, wert: 2, einheit: 'm/s' },
    { id: 'B', name: 'Flussdichte B', min: 0.1, max: 1, schritt: 0.1, wert: 0.5, einheit: 'T' },
    { id: 'l', name: 'Länge l des Stabs', min: 0.1, max: 0.5, schritt: 0.1, wert: 0.4, einheit: 'm' },
  ],
  schalter: [{ id: 'zu', name: 'Stromkreis über 2 Ω schließen', wert: false }],
  start: (s) => { s.x = 0.35; },
  schritt: (s, dt) => { s.x = (((s.x + s.v * dt * 0.12) % 1) + 1) % 1; },
  anzeige: (s) => { const u = U(s), I = s.zu ? Math.abs(u) / R : 0; return [['Spannung |U| = B·l·v', `${de(Math.abs(u), 2)} V`], ['Stromstärke', `${de(I, 3)} A`], ['bremsende Kraft B·I·l', `${de(s.B * I * s.l, 4)} N`]]; },
  zeichne(c, s) {
    const x0 = 56, x1 = c.b - 30, m = c.h / 2 + 6, hh = 34 + s.l * 180, oben = m - hh / 2, unten = m + hh / 2;
    // Magnetfeld in die Bildebene
    c.ctx.globalAlpha = 0.25 + 0.6 * s.B;
    for (let x = x0 + 30; x < x1; x += 44) for (let y = 38; y < c.h - 16; y += 42) { c.linie(x - 4, y - 4, x + 4, y + 4, c.F.grau, 1.5); c.linie(x - 4, y + 4, x + 4, y - 4, c.F.grau, 1.5); }
    c.ctx.globalAlpha = 1;
    c.text('× B zeigt in die Bildebene', c.b - 8, 14, { aus: 'right', farbe: c.F.grau, gr: 12, grund: true });
    c.linie(x0, oben, x1, oben, c.F.text, 3); c.linie(x0, unten, x1, unten, c.F.text, 3);
    const xs = x0 + 50 + s.x * (x1 - x0 - 90);
    if (s.zu) { c.linie(x0, oben, x0, unten, c.F.text, 3); c.kasten(x0 - 9, m - 24, 18, 48, c.F.karte, { rand: c.F.text }); c.text('R', x0 - 22, m, { fett: true }); }
    else { c.kreis(x0, oben, 4, c.F.text); c.kreis(x0, unten, 4, c.F.text); c.text('offen', x0 - 6, m, { farbe: c.F.grau, gr: 12, grund: true }); }
    c.linie(xs, oben - 8, xs, unten + 8, c.F.braun, 9);
    const u = U(s), an = Math.abs(u) > 1e-9, plusOben = u > 0;
    if (an) {
      c.kreis(xs, oben - 20, 10, c.F.karte, c.F.violett); c.text(plusOben ? '+' : '−', xs, oben - 20, { fett: true, gr: 16, farbe: c.F.violett });
      c.kreis(xs, unten + 20, 10, c.F.karte, c.F.violett); c.text(plusOben ? '−' : '+', xs, unten + 20, { fett: true, gr: 16, farbe: c.F.violett });
      const d = s.v > 0 ? 1 : -1;
      c.pfeil(xs + d * 8, m, xs + d * (8 + Math.abs(s.v) * 11), m, c.F.blau);
      c.text('v', xs + d * (16 + Math.abs(s.v) * 11), m - 12, { fett: true, farbe: c.F.blau, grund: true });
      if (s.zu) {
        const I = Math.abs(u) / R, F = s.B * I * s.l, len = 14 + Math.min(1, F / 0.05) * 30;
        c.pfeil(xs - d * 8, m + 16, xs - d * (8 + len), m + 16, c.F.rot);
        c.text('F', xs - d * (18 + len), m + 16, { fett: true, farbe: c.F.rot, grund: true });
        // technische Stromrichtung: im Stab vom Minus- zum Pluspol
        const r = plusOben ? 1 : -1, xm = (x0 + xs) / 2;
        c.pfeil(xm + r * 16, oben, xm - r * 16, oben, c.F.orange, { dicke: 4 });
        c.pfeil(xm - r * 16, unten, xm + r * 16, unten, c.F.orange, { dicke: 4 });
        c.text('I', xm, oben - 13, { fett: true, farbe: c.F.orange, grund: true });
      }
    }
  },
});
