// Zwei Kräfte an einem Punkt: Pfeilspitzen ziehen, Kräfteparallelogramm ablesen
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const FAELLE = { frei: [4.5, 1, 1, 4], gleich: [3, 0, 2, 0], gegen: [4.5, 0, -3, 0], recht: [4, 0, 0, 3] };
const setze = (s, f) => { [s.x1, s.y1, s.x2, s.y2] = FAELLE[f]; };
const betrag = (x, y) => Math.hypot(x, y);
// Ausschnitt so wählen, dass die Pfeile die Fläche füllen. Während des Ziehens bleibt er fest (s.fest).
const lage = (s, c) => {
  if (s.fest) return s.fest;
  const sx = s.x1 + s.x2, sy = s.y1 + s.y2, p = [[0, 0], [s.x1, s.y1], [s.x2, s.y2], [sx, sy], ...(s.gegenkraft ? [[-sx, -sy]] : [])];
  const x = p.map((q) => q[0]), y = p.map((q) => q[1]), x0 = Math.min(...x), x9 = Math.max(...x), y0 = Math.min(...y), y9 = Math.max(...y);
  const k = Math.min(52, (c.b - 80) / Math.max(x9 - x0, 6), (c.h - 90) / Math.max(y9 - y0, 6));
  return { mx: c.b / 2 - ((x0 + x9) / 2) * k, my: c.h / 2 + ((y0 + y9) / 2) * k, k };
};
const winkel = (s) => { const a = betrag(s.x1, s.y1), b = betrag(s.x2, s.y2); return a && b ? Math.round((Math.acos(Math.max(-1, Math.min(1, (s.x1 * s.x2 + s.y1 * s.y2) / (a * b)))) * 180) / Math.PI) : 0; };
export default (el) => sim(el, {
  alt: 'Zwei Kraftpfeile greifen an einem Punkt an. Ein Parallelogramm zeigt die resultierende Kraft.', hoehe: (b) => Math.max(340, Math.min(400, b * 0.9)),
  wahl: [{ id: 'fall', name: 'Beispiel', werte: { frei: 'Schräg', gleich: 'Gleich', gegen: 'Entgegen', recht: '90°' }, wert: 'frei' }],
  schalter: [{ id: 'gegenkraft', name: 'Kraft fürs Gleichgewicht zeigen', wert: false }],
  start: (s) => setze(s, s.fall),
  geaendert: (s, id) => { s.fest = null; if (id === 'fall') setze(s, s.fall); },
  zieh: (s, x, y, art, c) => {
    if (art === 'an') s.fest = lage(s, c);
    const { mx, my, k } = lage(s, c), nx = (x - mx) / k, ny = (my - y) / k;
    if (art === 'an') { const d1 = betrag(nx - s.x1, ny - s.y1), d2 = betrag(nx - s.x2, ny - s.y2); s.griff = Math.min(d1, d2) * k < 44 ? (d1 <= d2 ? 1 : 2) : 0; }
    if (art === 'ab') s.fest = null;
    if (!s.griff || art === 'ab') return;
    const r = Math.min(5, Math.round(betrag(nx, ny) * 2) / 2), w = Math.round(Math.atan2(ny, nx) / (Math.PI / 36)) * (Math.PI / 36);
    s[`x${s.griff}`] = r * Math.cos(w); s[`y${s.griff}`] = r * Math.sin(w); s.fall = '';
  },
  anzeige: (s) => [['F₁', `${de(betrag(s.x1, s.y1), 1)} N`], ['F₂', `${de(betrag(s.x2, s.y2), 1)} N`], ['Winkel dazwischen', `${winkel(s)}°`], ['Resultierende', `${de(betrag(s.x1 + s.x2, s.y1 + s.y2), 1)} N`]],
  zeichne(c, s) {
    const { mx, my, k } = lage(s, c), P = (x, y) => [mx + x * k, my - y * k];
    for (let i = -Math.floor(mx / k); i <= (c.b - mx) / k; i++) for (let j = -Math.floor((c.h - my) / k); j <= my / k; j++) c.kreis(mx + i * k, my - j * k, 1.2, c.F.linie);
    c.text('Punktabstand: 1 N', 8, c.h - 10, { gr: 11, aus: 'left', farbe: c.F.grau, grund: true });
    const p1 = P(s.x1, s.y1), p2 = P(s.x2, s.y2), pr = P(s.x1 + s.x2, s.y1 + s.y2), R = betrag(s.x1 + s.x2, s.y1 + s.y2);
    const flach = Math.abs(s.x1 * s.y2 - s.y1 * s.x2) < 0.3;
    if (!flach) { c.linie(...p1, ...pr, c.F.grau, 1.5, [5, 5]); c.linie(...p2, ...pr, c.F.grau, 1.5, [5, 5]); }
    const marke = (t, unten, x, y, farbe) => { x = Math.max(14, Math.min(c.b - 18, x)); y = Math.max(12, Math.min(c.h - 12, y)); c.text(t, x, y, { farbe, fett: true, gr: 14, aus: 'right', grund: true }); c.text(unten, x, y + 4, { farbe, fett: true, gr: 10, aus: 'left' }); };
    const an = (x, y, weit = 17) => { const l = betrag(x, y) || 1, [px, py] = P(x, y); return [px + (x / l) * weit, py - (y / l) * weit]; };
    // bei parallelen Kräften die Pfeile nebeneinander legen
    const v = flach ? 16 : 0, ex = betrag(s.x1, s.y1) ? s.x1 / betrag(s.x1, s.y1) : 1, ey = betrag(s.x1, s.y1) ? s.y1 / betrag(s.x1, s.y1) : 0, qx = -ey * v, qy = -ex * v;
    if (R > 0.05) c.pfeil(mx, my, ...pr, c.F.rot, { dicke: 6 });
    if (s.gegenkraft && R > 0.05) { const pg = P(-(s.x1 + s.x2), -(s.y1 + s.y2)); c.linie(mx, my, ...pg, c.F.rot, 3, [7, 5]); c.pfeil(mx + (pg[0] - mx) * 0.9, my + (pg[1] - my) * 0.9, ...pg, c.F.rot); marke('F', '3', ...an(-(s.x1 + s.x2), -(s.y1 + s.y2)), c.F.rot); }
    [[p1, 1, s.x1, s.y1], [p2, -1, s.x2, s.y2]].forEach(([p, seite, x, y]) => {
      c.pfeil(mx + qx * seite, my + qy * seite, p[0] + qx * seite, p[1] + qy * seite, c.F.rot, { dicke: 3 });
      c.kreis(p[0] + qx * seite, p[1] + qy * seite, 11, null, c.F.rot, 1.5);
      const [tx, ty] = an(x, y, 22); marke('F', seite > 0 ? '1' : '2', tx + qx * seite * 1.4, ty + qy * seite * 1.4, c.F.rot);
    });
    if (R > 0.05) { let [tx, ty] = an(s.x1 + s.x2, s.y1 + s.y2, 18); if (flach) { tx += ey * 22; ty += ex * 22; if (Math.abs(ey) < 0.5) ty = my - 36; } marke('F', 'R', tx, ty, c.F.rot); }
    c.kreis(mx, my, 6, c.F.text);
  },
});
