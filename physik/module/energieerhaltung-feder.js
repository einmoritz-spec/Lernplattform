// Federkanone: Spannenergie wird zu Bewegungs- und Lageenergie
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const G = 9.81;
const k = (s) => {
  const x = s.s / 100, m = s.m / 1000, E = 0.5 * s.D * x * x, hmax = E / (m * G), w = Math.sqrt(s.D / m);
  // Höhen ab der gestauchten Lage; bis x schiebt die Feder, danach freier Flug
  const g0 = (m * G) / s.D, A = x - g0;
  return { x, m, E, hmax, w, g0, A };
};
const zustand = (s, t) => {
  const q = k(s);
  if (q.A <= 0) return { h: 0, v: 0 };
  // Schwingung um die Ruhelage bis zur entspannten Feder
  const t1 = Math.acos(-q.g0 / q.A) / q.w;
  if (t < t1) return { h: q.A - q.A * Math.cos(q.w * t), v: q.A * q.w * Math.sin(q.w * t) };
  const v1 = q.A * q.w * Math.sin(q.w * t1), dt = Math.min(t - t1, v1 / G);
  return { h: q.x + v1 * dt - (G / 2) * dt * dt, v: v1 - G * dt, ende: t - t1 >= v1 / G };
};
export default (el) => sim(el, {
  alt: 'Eine gestauchte Feder schießt eine Kugel nach oben. Balken zeigen Spann-, Bewegungs- und Lageenergie.', hoehe: 350, lauf: true, tempo: 0.4,
  regler: [{ id: 's', name: 'Stauchung', min: 2, max: 10, schritt: 1, wert: 5, einheit: 'cm' }, { id: 'D', name: 'Federkonstante', min: 100, max: 500, schritt: 100, wert: 200, einheit: 'N/m' }, { id: 'm', name: 'Masse der Kugel', min: 20, max: 100, schritt: 10, wert: 50, einheit: 'g' }],
  geaendert: (s) => { s.halt(); s.t = 0; s.fertig = false; },
  schritt: (s) => { if (zustand(s, s.t).ende) { s.fertig = true; return 'halt'; } },
  anzeige: (s) => { const q = k(s), z = zustand(s, s.t); return [['Spannenergie am Anfang', `${de(q.E, 2)} J`], ['Höhe jetzt', `${de(z.h, 2)} m`], ['Gipfelhöhe', `${de(q.hmax, 2)} m`]]; },
  zeichne(c, s) {
    const q = k(s), z = zustand(s, s.t), x = Math.min(78, c.b * 0.22), u = 318;
    // Höhenmaßstab passt sich in Stufen an, die Feder ist vergrößert gezeichnet
    const max = [0.5, 1, 2, 5, 10, 20, 50].find((v) => v >= q.hmax * 1.05) || 130, m = 270 / max, lang = 46, gest = lang - s.s * 2.6;
    const feder = gest + Math.min(1, z.h / q.x) * (lang - gest), oben = u - feder, ball = u - gest - z.h * m - 8;
    c.linie(8, u, c.b - 8, u, c.F.braun, 4);
    c.zug(Array.from({ length: 13 }, (_, i) => [x + (i === 0 || i === 12 ? 0 : i % 2 ? 12 : -12), u - (i / 12) * feder]), c.F.metall, 3);
    c.linie(x - 16, oben, x + 16, oben, c.F.text, 3);
    const gipfel = u - gest - q.hmax * m - 8;
    c.linie(x - 26, gipfel, x + 30, gipfel, c.F.grau, 1.5, [5, 5]); c.text(`${de(q.hmax, 2)} m`, x + 34, gipfel, { aus: 'left', gr: 12, farbe: c.F.grau });
    c.kreis(x, Math.min(ball, oben - 8), 8, c.F.violett);
    const pot = q.m * G * z.h, kin = 0.5 * q.m * z.v * z.v, sp = Math.max(0, q.E - pot - kin);
    const bx = Math.max(x + 90, c.b * 0.4), breite = (c.b - bx - 10) / 3, bh = 230;
    [['Spann', sp, c.F.gelb], ['Beweg.', kin, c.F.blau], ['Lage', pot, c.F.tuerkis]].forEach(([n, w, f], i) => {
      const xx = bx + i * breite + 4, hh = Math.min(1, w / q.E) * bh;
      c.kasten(xx, 64, breite - 8, bh, c.F.grund, { r: 4 }); c.kasten(xx, 64 + bh - hh, breite - 8, hh, f);
      c.text(n, xx + (breite - 8) / 2, 307, { gr: 12 }); c.text(`${de(w, 2)} J`, xx + (breite - 8) / 2, 48, { gr: 11 });
    });
    c.text('ohne Reibung', c.b - 8, 16, { aus: 'right', gr: 12, farbe: c.F.grau });
  },
});
