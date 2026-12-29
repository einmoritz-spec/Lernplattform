// Körper gleitet reibungsfrei von einer Rampe in einen Looping
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const G = 9.81, L = 3.4; // Länge der Rampe (waagerecht) in m
const start = (s) => { Object.assign(s, { x: -L, v: 0, w: 0, teil: 'rampe', txt: '', fertig: false }); };
const hoehe = (s) => (s.teil === 'rampe' ? s.h * (s.x / L) ** 2 : s.teil === 'kreis' ? s.r * (1 - Math.cos(s.w)) : s.teil === 'flug' ? s.y : 0);
export default (el) => sim(el, {
  alt: 'Ein Körper gleitet eine Rampe hinab in eine Kreisschleife.', hoehe: (b) => Math.min(320, 56 + 3.6 * Math.min((b - 20) / 6.6, 73)), lauf: true, tempo: 0.7,
  regler: [{ id: 'h', name: 'Starthöhe', min: 0.5, max: 3.5, schritt: 0.1, wert: 2, einheit: 'm' }, { id: 'r', name: 'Radius des Loopings', min: 0.5, max: 1.4, schritt: 0.1, wert: 1, einheit: 'm' }],
  start, geaendert: (s) => { s.halt(); s.t = 0; start(s); },
  schritt: (s, dt) => {
    const d = dt / 100;
    for (let i = 0; i < 100; i++) {
      if (s.teil === 'rampe') {
        const m = (2 * s.h * s.x) / (L * L), q = Math.hypot(1, m);
        s.v += (-G * m / q) * d; s.x += (s.v / q) * d;
        if (s.x >= 0) { s.teil = 'kreis'; s.w = 0; s.v = Math.sqrt(2 * G * s.h); }
      } else if (s.teil === 'kreis') {
        const v2 = 2 * G * (s.h - s.r * (1 - Math.cos(s.w)));
        if (s.w > Math.PI / 2 && s.w < 1.5 * Math.PI && v2 / s.r + G * Math.cos(s.w) < 0) { s.teil = 'flug'; s.v = Math.sqrt(v2); s.px = s.r * Math.sin(s.w); s.y = s.r * (1 - Math.cos(s.w)); s.vx = s.v * Math.cos(s.w); s.vy = s.v * Math.sin(s.w); s.txt = 'Körper hebt ab'; continue; }
        if (v2 <= 0.02) { s.txt = 'kommt nicht höher und rutscht zurück'; s.fertig = true; return 'halt'; }
        s.v = Math.sqrt(v2); s.w += (s.v / s.r) * d;
        if (s.w >= 2 * Math.PI) { s.teil = 'ende'; s.px = 0; s.txt = 'Looping geschafft'; }
      } else if (s.teil === 'flug') {
        s.vy -= G * d; s.px += s.vx * d; s.y += s.vy * d; s.v = Math.hypot(s.vx, s.vy);
        if (Math.hypot(s.px, s.y - s.r) > s.r + 0.001 || s.y <= 0) { s.fertig = true; return 'halt'; }
      } else { s.px += s.v * d; if (s.px > 1.6) { s.fertig = true; return 'halt'; } }
    }
  },
  anzeige: (s) => {
    const n = s.teil === 'kreis' ? (s.v * s.v) / (s.r * G) + Math.cos(s.w) : null;
    return [['Geschwindigkeit', `${de(s.v, 1)} m/s`], ['Höhe', `${de(Math.max(0, hoehe(s)), 2)} m`], ['Bahnkraft', n === null ? (s.teil === 'flug' ? '0' : '–') : `${de(Math.max(0, n), 1)} · m·g`]];
  },
  zeichne(c, s) {
    const F = c.F, k = Math.min((c.b - 20) / (L + 3.2), (c.h - 56) / 3.6), x0 = 10 + L * k, yB = c.h - 24;
    const X = (x) => x0 + x * k, Y = (y) => yB - y * k;
    c.zug(Array.from({ length: 31 }, (_, i) => -L + (i / 30) * L).map((x) => [X(x), Y(s.h * (x / L) ** 2)]), F.text, 3);
    c.kreis(X(0), Y(s.r), s.r * k, null, F.text, 3);
    c.linie(X(0), yB, X(1.6) + 60, yB, F.text, 3);
    c.linie(X(-L), Y(s.h), X(1.5), Y(s.h), F.grau, 1.5, [5, 5]);
    c.text('Starthöhe', X(-2.1), Y(s.h) - 10, { gr: 12, farbe: F.grau });
    c.linie(X(-s.r * 0.2), Y(2.5 * s.r), X(1.5), Y(2.5 * s.r), F.orange, 1.5, [2, 4]);
    c.text('2,5 r', X(1.5) + 4, Y(2.5 * s.r), { gr: 12, farbe: F.orange, aus: 'left', grund: true });
    let p;
    if (s.teil === 'rampe') p = [s.x, s.h * (s.x / L) ** 2];
    else if (s.teil === 'kreis') p = [s.r * Math.sin(s.w), s.r * (1 - Math.cos(s.w))];
    else if (s.teil === 'flug') p = [s.px, s.y]; else p = [s.px, 0];
    c.kreis(X(p[0]), Y(p[1]), 7, F.violett, F.text, 1.5);
    if (s.txt) c.text(s.txt, c.b / 2, 14, { fett: true });
  },
});
