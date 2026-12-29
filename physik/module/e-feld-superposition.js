// Zwei Punktladungen: Feldstärkevektoren E1 und E2 addieren, Kraft auf eine Probeladung. Rechnet mit dem coulombschen Gesetz.
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const K = 8.988e9, A = 0.08; // Ladungen bei x = ∓8 cm
const breite = 0.36; // gezeigte Breite in m
const teil = (Q, qx, x, y) => { const dx = x - qx, r = Math.hypot(dx, y), e = (K * Q * 1e-9) / r ** 3; return [e * dx, e * y]; };
const felder = (s, x, y) => { const a = teil(s.q1, -A, x, y), b = teil(s.q2, A, x, y); return [a, b, [a[0] + b[0], a[1] + b[1]]]; };
// Feldlinie ab (x|y), r = +1 mit dem Feld, −1 gegen das Feld
function linie(s, x, y, r, xm, ym) {
  const p = [[x, y]], h = 0.003;
  for (let i = 0; i < 500; i++) {
    let [, , [u, v]] = felder(s, x, y), l = Math.hypot(u, v); if (!l) break;
    [, , [u, v]] = felder(s, x + (r * h * u) / (2 * l), y + (r * h * v) / (2 * l)); l = Math.hypot(u, v) || 1;
    x += (r * h * u) / l; y += (r * h * v) / l; p.push([x, y]);
    if (Math.abs(x) > xm || Math.abs(y) > ym) return { p, ende: null };
    for (const [q, qx] of [[s.q1, -A], [s.q2, A]]) if (q * r < 0 && Math.hypot(x - qx, y) < 0.009) return { p, ende: qx };
  }
  return { p, ende: null };
}
const halte = (s) => { for (const qx of [-A, A]) { const d = Math.hypot(s.px - qx, s.py); if (d < 0.035) { const w = d < 1e-6 ? Math.PI / 2 : Math.atan2(s.py, s.px - qx); s.px = qx + 0.035 * Math.cos(w); s.py = 0.035 * Math.sin(w); } } };
export default (el) => sim(el, {
  alt: 'Zwei Punktladungen und ein verschiebbarer Punkt P mit den Feldstärkepfeilen E1, E2 und ihrer Summe E.',
  hoehe: (b) => Math.max(320, Math.min(380, b * 0.6)), werte: { px: 0, py: 0.075 },
  wahl: [{ id: 'probe', name: 'Probeladung in P', werte: { ohne: 'keine', p: '+1 nC', m: '−1 nC' }, wert: 'ohne' }],
  regler: [{ id: 'q1', name: 'Ladung Q₁ (links)', min: -8, max: 8, schritt: 1, wert: 5, einheit: 'nC' }, { id: 'q2', name: 'Ladung Q₂ (rechts)', min: -8, max: 8, schritt: 1, wert: -5, einheit: 'nC' }],
  schalter: [{ id: 'linien', name: 'Feldlinien zeigen', wert: true }],
  zieh: (s, x, y, art, c) => { const k = c.b / breite; s.px = Math.max(-0.16, Math.min(0.16, (x - c.b / 2) / k)); const ym = (c.h / 2 - 20) / k; s.py = Math.max(-ym, Math.min(ym, (c.h / 2 - y) / k)); halte(s); },
  anzeige: (s) => {
    const [a, b, g] = felder(s, s.px, s.py), n = (v) => `${de(Math.hypot(...v), 0)} N/C`;
    const l = [['E₁', n(a)], ['E₂', n(b)], ['E gesamt', n(g)]];
    if (s.probe !== 'ohne') l.push(['Kraft F', `${de(Math.hypot(...g) * 1e-3, 2)} µN`]);
    return l;
  },
  zeichne(c, s) {
    const k = c.b / breite, mx = c.b / 2, my = c.h / 2, P = (x, y) => [mx + x * k, my - y * k];
    if (s.linien) {
      const zeig = (p, r) => {
        c.ctx.globalAlpha = 0.45; c.zug(p.map(([x, y]) => P(x, y)), c.F.tuerkis, 1.4);
        const i = Math.floor(p.length * (p.length > 90 ? 0.25 : 0.55));
        if (i > 0 && i < p.length - 1) { const [x, y] = P(...p[i]), [x2, y2] = P(...p[i + 1]), w = Math.atan2((y2 - y) * r, (x2 - x) * r), e = (d, l) => [x + Math.cos(w + d) * l, y + Math.sin(w + d) * l]; c.zug([e(0, 6), e(2.5, 6), e(-2.5, 6)], c.F.tuerkis, 0, { zu: true, fuell: c.F.tuerkis }); }
        c.ctx.globalAlpha = 1;
      };
      const xm = breite / 2 + 0.02, ym = c.h / 2 / k + 0.02;
      for (const [q, qx] of [[s.q1, -A], [s.q2, A]]) {
        const n = Math.round(Math.abs(q) * 1.6), r = Math.sign(q);
        for (let i = 0; i < n; i++) {
          const w = ((i + 0.5) * 2 * Math.PI) / n, l = linie(s, qx + 0.01 * Math.cos(w), 0.01 * Math.sin(w), r, xm, ym);
          // Linien zwischen plus und minus nur einmal zeichnen (von plus aus)
          if (!(r < 0 && l.ende !== null)) zeig(l.p, r);
        }
      }
    }
    for (const [q, qx, name] of [[s.q1, -A, 'Q₁'], [s.q2, A, 'Q₂']]) {
      const [x, y] = P(qx, 0); c.kreis(x, y, 12, q > 0 ? c.F.rot : q < 0 ? c.F.blau : c.F.metall);
      c.text(q > 0 ? '+' : q < 0 ? '−' : '0', x, y + 1, { gr: 18, fett: true, farbe: c.F.karte }); c.text(name, x, y + 24, { gr: 13, fett: true, grund: true });
    }
    const [a, b, g] = felder(s, s.px, s.py), [x, y] = P(s.px, s.py);
    const gr = Math.max(Math.hypot(...a), Math.hypot(...b), Math.hypot(...g)), m = Math.min(0.022, gr ? 85 / gr : 0.022);
    const ende = (v) => [x + v[0] * m, y - v[1] * m];
    const [ax, ay] = ende(a), [bx, by] = ende(b), [gx, gy] = ende(g);
    c.linie(ax, ay, gx, gy, c.F.grau, 1, [4, 4]); c.linie(bx, by, gx, gy, c.F.grau, 1, [4, 4]);
    const name = (t, v, farbe) => { const l = Math.hypot(...v) * m; if (l < 6) return; const [ex, ey] = ende(v), u = v[0] / Math.hypot(...v), w = -v[1] / Math.hypot(...v); c.text(t, Math.max(10, Math.min(c.b - 10, ex + u * 13)), Math.max(10, Math.min(c.h - 10, ey + w * 13)), { fett: true, farbe, grund: true }); };
    if (s.probe !== 'ohne') { const v = s.probe === 'p' ? 1 : -1; c.pfeil(x, y, x + v * g[0] * m, y - v * g[1] * m, c.F.rot, { dicke: 6 }); name('F', [v * g[0], v * g[1]], c.F.rot); }
    for (const v of [a, b]) c.pfeil(x, y, ...ende(v), c.F.grau, { dicke: 2 });
    c.pfeil(x, y, gx, gy, c.F.tuerkis, { dicke: 3 });
    name('E₁', a, c.F.grau); name('E₂', b, c.F.grau); if (s.probe !== 'p') name('E', g, c.F.tuerkis);
    c.kreis(x, y, 7, c.F.karte, c.F.text, 2); if (s.probe !== 'ohne') c.text(s.probe === 'p' ? '+' : '−', x, y + 0.5, { gr: 13, fett: true });
    c.text('Punkt P ziehen', 8, c.h - 11, { aus: 'left', gr: 12, farbe: c.F.grau, grund: true });
  },
});
