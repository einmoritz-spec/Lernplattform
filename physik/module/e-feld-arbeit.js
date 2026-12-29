// Arbeit im homogenen Feld: Probeladung von A aus verschieben. Nur der Weg längs der Feldlinien zählt. W = q·E·s
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const Q = 2e-9;
const werte = (s) => { const E = s.U / (s.d / 100), q = s.probe === 'p' ? Q : -Q, weg = ((s.u - s.u0) * s.d) / 100; return { E, q, weg, quer: Math.abs((s.v - s.v0) * 6), W: q * E * weg }; };
const geo = (c, s) => { const bm = Math.min(c.b - 56, 520), b = bm * (0.4 + 0.06 * s.d), x0 = (c.b - b) / 2; return { x0, b, o: 34, h: c.h - 84 }; };
export default (el) => sim(el, {
  alt: 'Zwei geladene Platten. Eine Probeladung wird vom Punkt A aus verschoben, angezeigt wird die Arbeit des Feldes.',
  hoehe: (b) => Math.max(290, Math.min(340, b * 0.55)), werte: { u0: 0.3, v0: 0.72, u: 0.75, v: 0.28 },
  wahl: [{ id: 'probe', name: 'Probeladung', werte: { p: '+2 nC', m: '−2 nC' }, wert: 'p' }],
  regler: [{ id: 'U', name: 'Spannung zwischen den Platten', min: 100, max: 1000, schritt: 100, wert: 600, einheit: 'V' }, { id: 'd', name: 'Plattenabstand', min: 4, max: 10, schritt: 1, wert: 8, einheit: 'cm' }],
  zieh: (s, x, y, art, c) => { const g = geo(c, s); s.u = Math.max(0.03, Math.min(0.97, (x - g.x0) / g.b)); s.v = Math.max(0.08, Math.min(0.92, (y - g.o) / g.h)); if (Math.abs(s.u - s.u0) < 0.025) s.u = s.u0; },
  anzeige: (s) => { const w = werte(s); return [['Feldstärke E', `${de(w.E, 0)} V/m`], ['Weg längs des Feldes', `${de(w.weg * 100, 1)} cm`], ['Arbeit des Feldes', `${de(w.W * 1e6, 3)} µJ`], ['Änderung von E<sub>pot</sub>', `${de(-w.W * 1e6, 3)} µJ`]]; },
  zeichne(c, s) {
    const g = geo(c, s), X = (u) => g.x0 + u * g.b, Y = (v) => g.o + v * g.h, w = werte(s);
    for (let i = 1; i < 6; i++) { const y = Y(i / 6); c.ctx.globalAlpha = 0.4; c.pfeil(g.x0 + 8, y, g.x0 + g.b - 8, y, c.F.tuerkis, { dicke: 1.4 }); c.ctx.globalAlpha = 1; }
    c.text('E', X(0.12), Y(1 / 12), { fett: true, farbe: c.F.tuerkis, gr: 15 });
    for (const [x, f, z] of [[g.x0 - 10, c.F.rot, '+'], [g.x0 + g.b, c.F.blau, '−']]) { c.kasten(x, g.o, 10, g.h, f, { r: 3 }); c.text(z, x + 5, g.o - 14, { gr: 20, fett: true, farbe: f }); }
    c.text(`${de(s.U)} V`, g.x0 - 5, g.o + g.h + 14, { gr: 12, farbe: c.F.violett, fett: true }); c.text('0 V', g.x0 + g.b + 5, g.o + g.h + 14, { gr: 12, farbe: c.F.violett, fett: true });
    const ax = X(s.u0), ay = Y(s.v0), px = X(s.u), py = Y(s.v);
    c.linie(ax, ay, px, ay, c.F.text, 3); c.linie(px, ay, px, py, c.F.grau, 2, [5, 5]); c.linie(ax, ay, px, py, c.F.grau, 1, [2, 4]);
    if (Math.abs(px - ax) > 40) c.text('s', (ax + px) / 2, ay + (s.v > s.v0 ? -13 : 13), { fett: true, grund: true });
    const r = s.probe === 'p' ? 1 : -1;
    c.pfeil(px, py, px + r * Math.min(70, 12 + w.E / 250), py, c.F.rot, { dicke: 4 });
    c.text('F', px + r * (Math.min(70, 12 + w.E / 250) + 10), py - 11, { fett: true, farbe: c.F.rot, grund: true });
    c.kreis(ax, ay, 5, c.F.text); c.text('A', ax - 12, ay + 12, { fett: true, grund: true });
    c.kreis(px, py, 9, c.F.karte, c.F.text, 2); c.text(r > 0 ? '+' : '−', px, py + 1, { fett: true, gr: 14 });
    c.text('Ladung ziehen', c.b / 2, c.h - 12, { gr: 12, farbe: c.F.grau });
  },
});
