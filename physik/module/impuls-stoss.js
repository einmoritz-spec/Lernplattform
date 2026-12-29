// Zentraler Stoß zweier Wagen: elastisch oder unelastisch, Impulse und Energie vorher und nachher
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const W = 1.2; // Wagenbreite in m
function werte(s) {
  const { m1, m2, v1, v2 } = s, M = m1 + m2, trifft = v1 > v2;
  const u1 = !trifft ? v1 : s.art === 'un' ? (m1 * v1 + m2 * v2) / M : ((m1 - m2) * v1 + 2 * m2 * v2) / M;
  const u2 = !trifft ? v2 : s.art === 'un' ? u1 : ((m2 - m1) * v2 + 2 * m1 * v1) / M;
  // Der Treffpunkt liegt immer in der Bildmitte: daraus folgen die Startorte
  const tc = trifft ? Math.min(1.5, 3.4 / Math.max(Math.abs(v1), Math.abs(v2))) : Infinity;
  const x1 = trifft ? 5 - W / 2 - v1 * tc : 3, x2 = trifft ? 5 + W / 2 - v2 * tc : 7;
  return { u1, u2, tc, x1, x2, trifft };
}
const orte = (s, t) => { const w = werte(s), a = Math.min(t, w.tc), b = Math.max(0, t - w.tc); return [w.x1 + s.v1 * a + w.u1 * b, w.x2 + s.v2 * a + w.u2 * b]; };
const raus = (p) => p[0] < 0.7 || p[1] > 9.3 || p[0] > 9.3 || p[1] < 0.7;
export default (el) => sim(el, {
  alt: 'Zwei Wagen auf einer Bahn stoßen zusammen. Darunter Balken für die Impulse.', hoehe: 350, lauf: true, tempo: 0.7,
  wahl: [{ id: 'art', name: 'Stoß', werte: { el: 'Elastisch', un: 'Unelastisch' }, wert: 'el' }],
  regler: [{ id: 'm1', name: 'Masse Wagen 1', min: 1, max: 5, schritt: 1, wert: 2, einheit: 'kg' }, { id: 'v1', name: 'Geschwindigkeit 1', min: -2, max: 4, schritt: 0.5, wert: 3, einheit: 'm/s' }, { id: 'm2', name: 'Masse Wagen 2', min: 1, max: 5, schritt: 1, wert: 1, einheit: 'kg' }, { id: 'v2', name: 'Geschwindigkeit 2', min: -3, max: 2, schritt: 0.5, wert: 0, einheit: 'm/s' }],
  geaendert: (s) => { s.halt(); s.t = 0; s.fertig = false; },
  schritt: (s) => { const w = werte(s); if ((s.t > w.tc + 0.4 && (raus(orte(s, s.t)) || s.t > w.tc + 2)) || (!w.trifft && (raus(orte(s, s.t)) || s.t > 4))) { s.fertig = true; return 'halt'; } },
  anzeige: (s) => {
    const w = werte(s), E = (a, b) => (s.m1 * a * a + s.m2 * b * b) / 2;
    return [['Bewegungsenergie vorher', `${de(E(s.v1, s.v2), 1)} J`], ['nachher', `${de(E(w.u1, w.u2), 1)} J`], ['Stoß', w.trifft ? (s.t >= w.tc ? 'erfolgt' : 'steht bevor') : 'findet nicht statt']];
  },
  zeichne(c, s) {
    const F = c.F, w = werte(s), [a, b] = orte(s, s.t), nach = s.t >= w.tc, X = (m) => (m / 10) * c.b, boden = 108;
    c.linie(0, boden, c.b, boden, F.text, 2.5);
    [[a, s.m1, nach ? w.u1 : s.v1, F.violett, '1'], [b, s.m2, nach ? w.u2 : s.v2, F.tuerkis, '2']].forEach(([x, m, v, farbe, n], i) => {
      const br = X(W), h = 20 + m * 7, l = X(x) - br / 2;
      c.kasten(l, boden - 8 - h, br, h, farbe, { r: 4 });
      for (const q of [0.22, 0.78]) c.kreis(l + q * br, boden - 6, 6, F.metall, F.text, 1.5);
      c.text(n, X(x), boden - 8 - h / 2, { farbe: F.karte, fett: true });
      const y = boden - 20 - h, len = v * X(W) * 0.3;
      if (v) c.pfeil(X(x), y, X(x) + len, y, F.blau, { dicke: 3 });
      c.text(`${de(v, 1)} m/s`, Math.max(34, Math.min(c.b - 34, X(x) + (i ? 14 : -14))), y - 13, { gr: 12, farbe: F.blau, grund: true });
    });
    // Impulsbalken
    const P = [['p₁', s.m1 * (nach ? w.u1 : s.v1), F.violett], ['p₂', s.m2 * (nach ? w.u2 : s.v2), F.tuerkis], ['Summe', s.m1 * s.v1 + s.m2 * s.v2, F.metall]];
    const max = Math.max(6, ...[s.m1 * s.v1, s.m2 * s.v2, s.m1 * w.u1, s.m2 * w.u2, s.m1 * s.v1 + s.m2 * s.v2].map(Math.abs));
    const x0 = c.b * 0.52, halb = c.b * 0.28;
    c.text('Impuls in kg·m/s', 8, 138, { fett: true, aus: 'left' });
    P.forEach(([n, p, farbe], i) => {
      const y = 170 + i * 58, l = (p / max) * halb;
      c.text(n, 8, y, { aus: 'left', fett: true });
      c.kasten(Math.min(x0, x0 + l), y - 13, Math.abs(l), 26, farbe);
      c.text(de(p, 1), c.b - 8, y, { aus: 'right' });
    });
    c.linie(x0, 152, x0, 302, F.grau, 1.5);
    c.text(nach ? 'nach dem Stoß' : 'vor dem Stoß', x0, c.h - 40, { farbe: F.grau });
    if (!w.trifft) c.text('Wagen 1 holt Wagen 2 nicht ein', x0, c.h - 20, { farbe: F.grau, gr: 12 });
  },
});
