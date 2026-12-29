// Elektrisches Feld: Feldlinien aus dem coulombschen Feld berechnet, Probeladung zum Ziehen
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
// Ladungen der Anordnung in px, Ursprung in der Mitte. Platten: viele Linienladungen nebeneinander (ebenes Feld, ∝ 1/r)
function bauen(s, b, h) {
  const a = (s.d / 100) * Math.min(b * 0.36, 170);
  if (s.anordnung === 'eine') return { q: [[0, 0, 1]], n: 2 };
  if (s.anordnung === 'paar') return { q: [[-a, 0, 1], [a, 0, -1]], n: 2 };
  if (s.anordnung === 'gleich') return { q: [[-a, 0, 1], [a, 0, 1]], n: 2 };
  const g = (s.d / 100) * h * 0.36, w = Math.min(b * 0.34, 190), q = [];
  for (let i = 0; i <= 80; i++) { const x = -w + (w * i) / 40, f = i === 0 || i === 80 ? 0.5 : 1; q.push([x, -g, f], [x, g, -f]); }
  return { q, n: 1, g, w };
}
function E(L, x, y) {
  let u = 0, v = 0;
  for (const [qx, qy, q] of L.q) { const dx = x - qx, dy = y - qy, r = Math.max(4, Math.hypot(dx, dy)), k = q / r ** (L.n + 1); u += k * dx; v += k * dy; }
  return [u, v];
}
function linie(L, x, y, richtung, b, h) {
  const p = [[x, y]];
  for (let i = 0; i < 600; i++) {
    const [u, v] = E(L, x, y), l = Math.hypot(u, v); if (!l) break;
    const [u2, v2] = E(L, x + (richtung * 2 * u) / l, y + (richtung * 2 * v) / l), l2 = Math.hypot(u2, v2) || 1;
    x += (richtung * 4 * u2) / l2; y += (richtung * 4 * v2) / l2; p.push([x, y]);
    if (Math.abs(x) > b / 2 + 20 || Math.abs(y) > h / 2 + 20) break;
    if (L.g ? Math.abs(y - L.g * richtung) < 4 && Math.abs(x) <= L.w + 2 : L.q.some(([qx, qy, q]) => q * richtung < 0 && Math.hypot(x - qx, y - qy) < 13)) break;
  }
  return p;
}
const start = (s) => ({ eine: [0.22, -0.2], paar: [0, -0.22], gleich: [0, -0.22], platten: [0, 0] })[s.anordnung];
export default (el) => sim(el, {
  alt: 'Feldlinien zwischen Ladungen oder Platten, mit einer verschiebbaren Probeladung.', hoehe: (b) => Math.max(290, Math.min(370, b * 0.6)), werte: { px: 0, py: -0.22, B: 600, H: 340 },
  wahl: [{ id: 'anordnung', name: 'Anordnung', werte: { eine: 'eine Kugel', paar: 'plus und minus', gleich: 'zweimal plus', platten: 'Platten' }, wert: 'paar' }, { id: 'probe', name: 'Probeladung', werte: { p: 'positiv', m: 'negativ' }, wert: 'p' }],
  regler: [{ id: 'd', name: 'Abstand der Kugeln oder Platten', min: 40, max: 100, schritt: 5, wert: 70, einheit: '%' }],
  schalter: [{ id: 'linien', name: 'Feldlinien zeigen', wert: true }],
  geaendert: (s, id) => { if (id === 'anordnung') [s.px, s.py] = start(s); },
  zieh: (s, x, y, art, c) => { s.px = Math.max(-0.47, Math.min(0.47, x / c.b - 0.5)); s.py = Math.max(-0.45, Math.min(0.45, y / c.h - 0.5)); },
  anzeige: (s) => {
    const L = bauen(s, s.B, s.H), [sx, sy] = start(s), k = Math.hypot(...E(L, s.px * s.B, s.py * s.H)) / (Math.hypot(...E(L, sx * s.B, sy * s.H)) || 1);
    return [['Kraft im Vergleich zum Startpunkt', `${de(k * 100, 0)} %`]];
  },
  zeichne(c, s) {
    s.B = c.b; s.H = c.h;
    const L = bauen(s, c.b, c.h), mx = c.b / 2, my = c.h / 2;
    const zeig = (p, richtung) => {
      c.zug(p.map(([x, y]) => [mx + x, my + y]), c.F.tuerkis, 1.8);
      const i = Math.min(p.length - 2, Math.floor(p.length * (p.length > 120 ? 0.2 : 0.5))); if (i < 1) return;
      const a = Math.atan2((p[i + 1][1] - p[i][1]) * richtung, (p[i + 1][0] - p[i][0]) * richtung), x = mx + p[i][0], y = my + p[i][1];
      const e = (w, l) => [x + Math.cos(a + w) * l, y + Math.sin(a + w) * l];
      c.zug([e(0, 6), e(2.5, 7), e(-2.5, 7)], c.F.tuerkis, 0, { zu: true, fuell: c.F.tuerkis });
    };
    if (s.linien) {
      if (L.g) { for (let i = -4; i <= 4; i++) zeig(linie(L, (i * L.w) / 4.5, -L.g + 5, 1, c.b, c.h), 1); }
      else for (const [qx, qy, q] of L.q) if (q > 0) for (let k = 0; k < 12; k++) { const a = ((k + (s.anordnung === 'gleich' ? 0.5 : 0)) * Math.PI) / 6; zeig(linie(L, qx + 14 * Math.cos(a), qy + 14 * Math.sin(a), 1, c.b, c.h), 1); }
      // Linien, die von außerhalb des Bildes an der negativen Ladung enden
      for (const [qx, qy, q] of L.g ? [] : L.q) if (q < 0) for (let k = 0; k < 12; k++) { const a = (k * Math.PI) / 6, p = linie(L, qx + 14 * Math.cos(a), qy + 14 * Math.sin(a), -1, c.b, c.h), [ex, ey] = p.at(-1); if (Math.abs(ex) > c.b / 2 || Math.abs(ey) > c.h / 2) if (Math.abs(a - Math.PI) > 1.6) zeig(p, -1); }
    }
    if (L.g) for (const [vz, f, z] of [[-1, c.F.rot, '+'], [1, c.F.blau, '−']]) {
      c.kasten(mx - L.w, my + vz * L.g - 6, 2 * L.w, 12, f, { r: 3 });
      for (let i = -3; i <= 3; i++) c.text(z, mx + (i * L.w) / 3.5, my + vz * (L.g + 15), { gr: 17, fett: true, farbe: f });
    } else for (const [qx, qy, q] of L.q) { c.kreis(mx + qx, my + qy, 14, q > 0 ? c.F.rot : c.F.blau); c.text(q > 0 ? '+' : '−', mx + qx, my + qy + 1, { gr: 20, fett: true, farbe: c.F.karte }); }
    const x = mx + s.px * c.b, y = my + s.py * c.h, [u, v] = E(L, s.px * c.b, s.py * c.h), [sx, sy] = start(s), e0 = Math.hypot(...E(L, sx * c.b, sy * c.h)), e = Math.hypot(u, v);
    const vz = s.probe === 'p' ? 1 : -1, l = e > 1e-12 ? Math.min(90, 46 * (e / e0)) : 0;
    if (l > 3) c.pfeil(x, y, x + (vz * u * l) / e, y + (vz * v * l) / e, c.F.rot, { dicke: 3.5 });
    c.kreis(x, y, 9, c.F.karte, c.F.text, 2); c.text(vz > 0 ? '+' : '−', x, y + 1, { fett: true, gr: 15 });
    c.text('Probeladung ziehen', 10, c.h - 12, { aus: 'left', farbe: c.F.grau, gr: 12, grund: true });
  },
});
