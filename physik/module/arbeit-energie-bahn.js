// Wagen in einer Mulde: Lageenergie, Bewegungsenergie und Wärme durch Reibung
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const G = 9.81, A = 0.2, REIB = { keine: 0, wenig: 0.12, viel: 0.5 }; // Bahn y = A·x² (Meter)
const hoehe = (x) => A * x * x;
function energie(s) {
  const lage = s.m * G * hoehe(s.x), bew = 0.5 * s.m * (1 + (2 * A * s.x) ** 2) * s.vx * s.vx, ges = s.m * G * s.h;
  return s.reib === 'keine' && !s.gebremst ? { ges, lage, bew: Math.max(0, ges - lage), warm: 0 } : { ges, lage, bew: Math.min(bew, ges - lage), warm: Math.max(0, ges - lage - bew) };
}
const start = (s) => { s.x = -Math.sqrt(s.h / A); s.vx = 0; s.gebremst = false; }; // gebremst: seit dem Start lief der Wagen mit Reibung, die Wärme bleibt
export default (el) => sim(el, {
  alt: 'Ein Wagen rollt in einer Mulde hin und her. Balken zeigen die Energieformen.', hoehe: 370, lauf: true,
  wahl: [{ id: 'reib', name: 'Reibung', werte: { keine: 'Keine', wenig: 'Wenig', viel: 'Viel' }, wert: 'keine' }],
  regler: [{ id: 'h', name: 'Starthöhe', min: 0.5, max: 3, schritt: 0.5, wert: 2, einheit: 'm' }, { id: 'm', name: 'Masse des Wagens', min: 1, max: 5, schritt: 1, wert: 2, einheit: 'kg' }],
  start,
  geaendert: (s, id) => { if (id !== 'reib') { s.halt(); s.t = 0; start(s); } },
  schritt: (s, dt) => {
    if (s.reib !== 'keine') s.gebremst = true;
    for (let i = 0, d = dt / 200; i < 200; i++) {
      const y1 = 2 * A * s.x;
      s.vx += (-(y1 * (G + 2 * A * s.vx * s.vx)) / (1 + y1 * y1) - REIB[s.reib] * s.vx) * d;
      s.x += s.vx * d;
    }
  },
  anzeige: (s) => { const e = energie(s), v = Math.sqrt((2 * e.bew) / s.m); return [['Höhe', `${de(hoehe(s.x), 1)} m`], ['Geschwindigkeit', `${de(v, 1)} m/s`], ['Gesamtenergie', `${de(e.ges, 0)} J`]]; },
  zeichne(c, s) {
    const sx = (c.b - 30) / 8, sy = 52, X = (x) => c.b / 2 + x * sx, Y = (y) => 186 - y * sy;
    const p = []; for (let x = -4; x <= 4.001; x += 0.2) p.push([X(x), Y(hoehe(x))]);
    c.zug(p, c.F.text, 3);
    c.linie(X(-4), Y(s.h), X(4), Y(s.h), c.F.grau, 1.5, [5, 5]);
    c.text('Starthöhe', c.b / 2, Y(s.h) - 11, { gr: 12, farbe: c.F.grau, grund: true });
    const w = Math.atan((2 * A * s.x * sy) / sx), px = X(s.x) + Math.sin(w) * 9, py = Y(hoehe(s.x)) - Math.cos(w) * 9;
    c.kreis(px, py, 9, c.F.violett, c.F.text, 1.5);
    const e = energie(s), top = 232, unten = c.h - 38, hb = unten - top, b = Math.min(56, c.b / 6);
    [['Lage', e.lage, c.F.tuerkis], ['Bewegung', e.bew, c.F.blau], ['Wärme', e.warm, c.F.braun], ['Summe', e.lage + e.bew + e.warm, c.F.metall]].forEach(([n, wert, farbe], i) => {
      const x = c.b * (0.125 + i * 0.25), hh = (wert / e.ges) * hb;
      c.kasten(x - b / 2, unten - hh, b, hh, farbe);
      c.text(`${de(wert, 0)} J`, x, unten - hh - 10, { gr: 12, fett: true });
      c.text(n, x, unten + 13, { gr: 12 });
    });
    c.linie(8, unten, c.b - 8, unten, c.F.grau, 1.5);
  },
});
