// Massenspektrograph: Geschwindigkeitsfilter (v = E/B), danach Halbkreis mit r = m·v/(q·B). Ionen einfach positiv.
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const e = 1.602e-19, u = 1.6605e-27;
const ELEMENT = { li: ['Li', 6, 7], ne: ['Ne', 20, 22], cl: ['Cl', 35, 37] };
const radius = (s, A) => (A * u * ((s.E * 1000) / (s.B / 1000))) / (e * (s.B / 1000)); // m
export default (el) => sim(el, {
  alt: 'Positive Ionen durchlaufen ein Geschwindigkeitsfilter und danach Halbkreise, deren Durchmesser von der Masse abhängt.',
  hoehe: (b) => Math.max(330, Math.min(380, b * 0.62)),
  wahl: [{ id: 'el', name: 'Ionen (einfach positiv)', werte: { li: 'Lithium', ne: 'Neon', cl: 'Chlor' }, wert: 'ne' }],
  regler: [{ id: 'E', name: 'Feldstärke E im Filter', min: 10, max: 25, schritt: 1, wert: 20, einheit: 'kV/m' }, { id: 'B', name: 'Flussdichte B (überall)', min: 200, max: 300, schritt: 10, wert: 220, einheit: 'mT' }],
  anzeige: (s) => { const [n, a, b] = ELEMENT[s.el]; return [['durchgelassen: v = E/B', `${de((s.E * 1000) / (s.B / 1000) / 1000, 1)} km/s`], [`2r für ${n}-${a}`, `${de(200 * radius(s, a), 1)} cm`], [`2r für ${n}-${b}`, `${de(200 * radius(s, b), 1)} cm`]]; },
  zeichne(c, s) {
    const [n, A1, A2] = ELEMENT[s.el], ys = 46, rmax = radius({ E: 25, B: 200 }, A2);
    const rp = Math.min((c.h - ys - 24) / 2, c.b * 0.46), k = rp / rmax, xs = Math.min(c.b - rp - 22, c.b * 0.56), x0 = 8, x1 = xs - 16;
    // Magnetfeld aus dem Bild heraus
    for (let x = 24; x < c.b - 8; x += 44) for (let y = 22; y < c.h - 8; y += 44) { c.ctx.globalAlpha = 0.28; c.kreis(x, y, 5, null, c.F.tuerkis, 1.2); c.kreis(x, y, 1.6, c.F.tuerkis); c.ctx.globalAlpha = 1; }
    // Filterplatten: unten positiv, E zeigt nach oben
    c.kasten(x0, ys - 26, x1 - x0, 6, c.F.blau); c.kasten(x0, ys + 20, x1 - x0, 6, c.F.rot);
    c.text('−', x0 + 8, ys - 34, { fett: true, gr: 16, farbe: c.F.blau }); c.text('+', x0 + 8, ys + 37, { fett: true, gr: 16, farbe: c.F.rot });
    c.text('Filter', (x0 + x1) / 2, ys + 56, { gr: 12, grund: true });
    // zu langsame Ionen: qE > qvB, nach oben; zu schnelle: nach unten
    for (const [r, dy] of [[-1, 0], [1, 1]]) { const p = []; for (let i = 0; i <= 20; i++) { const t = i / 20; p.push([x0 + (x1 - x0) * 0.85 * t, ys + (dy ? 20 : -20) * t * t]); } c.zug(p, c.F.grau, 1.5, { strich: [4, 4] }); }
    c.text('zu langsam', x0 + 22, ys - 34, { aus: 'left', gr: 11, farbe: c.F.grau, grund: true });
    c.text('zu schnell', x0 + 22, ys + 37, { aus: 'left', gr: 11, farbe: c.F.grau, grund: true });
    c.linie(x0, ys, xs, ys, c.F.text, 2);
    // Blende und Detektorschirm
    c.linie(xs, 6, xs, ys - 6, c.F.text, 5); c.linie(xs, ys + 6, xs, c.h - 4, c.F.text, 5);
    const strich = [[A1, c.F.violett], [A2, c.F.orange]];
    strich.forEach(([A, f], i) => {
      const r = radius(s, A) * k;
      c.ctx.beginPath(); c.ctx.arc(xs, ys + r, r, -Math.PI / 2, Math.PI / 2); c.ctx.strokeStyle = f; c.ctx.lineWidth = 2.5; c.ctx.stroke();
      c.kreis(xs, ys + 2 * r, 4.5, f);
      c.text(`${n}-${A}`, xs - 10, ys + 2 * r + (i ? 8 : -8), { aus: 'right', fett: true, gr: 12, farbe: f, grund: true });
    });
    // Ion mit den Kräften im Filter
    const ix = x0 + (x1 - x0) * 0.42;
    c.pfeil(ix, ys, ix, ys - 17, c.F.rot, { dicke: 3 }); c.pfeil(ix, ys, ix, ys + 17, c.F.rot, { dicke: 3 }); c.pfeil(ix, ys, ix + 30, ys, c.F.blau, { dicke: 3 });
    c.text('qE', ix - 13, ys - 11, { gr: 11, fett: true, farbe: c.F.rot }); c.text('qvB', ix - 16, ys + 11, { gr: 11, fett: true, farbe: c.F.rot }); c.text('v', ix + 36, ys - 8, { gr: 12, fett: true, farbe: c.F.blau });
    c.kreis(ix, ys, 6, c.F.rot); c.text('+', ix, ys + 0.5, { fett: true, gr: 11, farbe: c.F.karte });
  },
});
