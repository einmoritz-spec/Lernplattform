// Magnetfeld der Erde als Stabmagnet-Modell (Dipol), Kompass an verschiedenen Orten
import { sim } from '../../gemeinsam/nawi/js/sim.js';
const NEIG = (10 * Math.PI) / 180; // Magnetachse gegen Drehachse
// Feld eines Dipols, Moment zeigt zum geografischen Süden (magnetischer Südpol im Norden); y nach oben
const feld = (x, y) => { const mx = -Math.sin(-NEIG), my = -Math.cos(NEIG), r = Math.hypot(x, y), ux = x / r, uy = y / r, p = mx * ux + my * uy; return [(3 * p * ux - mx) / r ** 3, (3 * p * uy - my) / r ** 3]; };

export default (el) => sim(el, {
  alt: 'Erde mit Feldlinien ihres Magnetfelds und einer Kompassnadel, die man an verschiedene Orte setzt.', hoehe: (b) => Math.min(360, Math.max(280, b * 0.56)),
  regler: [{ id: 'br', name: 'Ort des Kompasses', min: -90, max: 90, schritt: 5, wert: 50, text: (v) => (v === 0 ? 'Äquator' : `${Math.abs(v)}° ${v > 0 ? 'Nord' : 'Süd'}`) }],
  schalter: [{ id: 'stab', name: 'Stabmagnet als Modell zeigen', wert: true }],
  anzeige: (s) => [['Eine frei drehbare Nadel zeigt', s.br === 0 ? 'fast waagerecht nach Norden' : s.br >= 75 ? 'fast senkrecht in den Boden' : s.br <= -75 ? 'fast senkrecht nach oben' : s.br > 0 ? 'nach Norden und schräg nach unten' : 'nach Norden und schräg nach oben']],
  zeichne(c, s) {
    const cx = c.b / 2, cy = c.h / 2, R = Math.min(c.h * 0.29, c.b * 0.22);
    const P = (x, y) => [cx + x * R, cy - y * R];
    // Feldlinien: r = L · cos²(magnetische Breite), gedreht um die Neigung
    for (const L of [1.35, 1.9, 2.9, 5]) for (const seite of [1, -1]) {
      const pkt = [], g = Math.acos(Math.sqrt(1 / L));
      for (let i = 0; i <= 60; i++) { const b = -g + (2 * g * i) / 60, r = L * Math.cos(b) ** 2, x = seite * r * Math.cos(b), y = r * Math.sin(b); pkt.push(P(x * Math.cos(NEIG) - y * Math.sin(NEIG), x * Math.sin(NEIG) + y * Math.cos(NEIG))); }
      c.zug(pkt, c.F.grau, 1.3);
      const [x, y] = pkt[30], [ux, uy] = pkt[31], w = Math.atan2(uy - y, ux - x); // Richtung nach Norden
      if (x > 8 && x < c.b - 8) c.zug([[x + 6 * Math.cos(w), y + 6 * Math.sin(w)], [x + 6 * Math.cos(w + 2.5), y + 6 * Math.sin(w + 2.5)], [x + 6 * Math.cos(w - 2.5), y + 6 * Math.sin(w - 2.5)]], c.F.text, 0, { zu: true, fuell: c.F.text });
    }
    c.kreis(cx, cy, R, c.F.himmel, c.F.blau, 2);
    c.linie(...P(0, -1.3), ...P(0, 1.3), c.F.blau, 1.5, [5, 4]);
    c.linie(cx - R, cy, cx + R, cy, c.F.blau, 1, [2, 4]);
    if (s.stab) {
      c.ctx.save(); c.ctx.translate(cx, cy); c.ctx.rotate(-NEIG);
      c.kasten(-R * 0.13, -R * 0.62, R * 0.26, R * 0.62, c.F.gruen); c.kasten(-R * 0.13, 0, R * 0.26, R * 0.62, c.F.rot);
      c.ctx.restore();
      c.text('S', ...P(-Math.sin(NEIG) * 0.42, Math.cos(NEIG) * 0.42), { farbe: c.F.karte, fett: true });
      c.text('N', ...P(Math.sin(NEIG) * 0.42, -Math.cos(NEIG) * 0.42), { farbe: c.F.karte, fett: true });
    }
    c.text('geografischer Nordpol', cx + 6, cy - R * 1.45, { gr: 12, grund: true });
    c.text('geografischer Südpol', cx + 6, cy + R * 1.45, { gr: 12, grund: true });
    const a = (s.br * Math.PI) / 180, x = 1.06 * Math.cos(a), y = 1.06 * Math.sin(a), [bx, by] = feld(x, y), w = Math.atan2(-by, bx);
    const [kx, ky] = P(x, y), r = 17;
    c.kreis(kx, ky, r, c.F.karte, c.F.text, 1.5);
    const spitze = (q, f) => c.zug([[kx + Math.cos(q) * r * 0.95, ky + Math.sin(q) * r * 0.95], [kx - Math.sin(q) * 4.5, ky + Math.cos(q) * 4.5], [kx + Math.sin(q) * 4.5, ky - Math.cos(q) * 4.5]], f, 0, { zu: true, fuell: f });
    spitze(w, c.F.rot); spitze(w + Math.PI, c.F.metall);
    c.text('Nadel', Math.min(c.b - 34, kx + 24), ky + (s.br > 60 ? -4 : s.br < -60 ? 4 : 0) + (kx + 80 > c.b ? 28 : 0), { gr: 12, aus: kx + 80 > c.b ? 'center' : 'left', grund: true });
  },
});
