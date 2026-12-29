// Gleichmäßig beschleunigte Fahrt mit s-t-, v-t- und a-t-Diagramm
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const T = 8;
const ende = (s) => (s.a < 0 ? Math.min(T, s.v0 / -s.a) : T); // beim Bremsen endet die Fahrt im Stillstand
const v = (s, t) => (t <= ende(s) ? s.v0 + s.a * t : 0);
const weg = (s, t) => { const u = Math.min(t, ende(s)); return s.v0 * u + (s.a / 2) * u * u; };
export default (el) => sim(el, {
  alt: 'Ein Wagen fährt, darunter entstehen die Diagramme für Weg, Geschwindigkeit und Beschleunigung.', hoehe: 380, lauf: true,
  regler: [{ id: 'v0', name: 'Tempo am Start', min: 0, max: 12, schritt: 1, wert: 0, einheit: 'm/s' }, { id: 'a', name: 'Beschleunigung', min: -3, max: 3, schritt: 0.5, wert: 1.5, einheit: 'm/s²' }],
  geaendert: (s) => { s.t = 0; s.halt(); },
  schritt: (s) => { if (s.t >= T) { s.t = T; s.fertig = true; return 'halt'; } },
  anzeige: (s) => { const t = Math.min(s.t, T); return [['Zeit', `${de(t, 1)} s`], ['Weg', `${de(weg(s, t), 1)} m`], ['Geschwindigkeit', `${de(v(s, t), 1)} m/s`]]; },
  zeichne(c, s) {
    const t = Math.min(s.t, T), sMax = 200, x = 40, b = c.b - 56;
    const wx = x + (weg(s, t) / sMax) * (b - 16);
    c.linie(8, 34, c.b - 8, 34, c.F.grau); c.kasten(wx - 16, 12, 32, 14, c.F.tuerkis, { r: 5 }); c.kreis(wx - 8, 28, 5, c.F.text); c.kreis(wx + 8, 28, 5, c.F.text);
    const kurve = (f, bis) => { const p = []; for (let i = 0; i <= 80; i++) { const u = (bis * i) / 80; p.push([u, f(u)]); } return p; };
    const teil = (y, h, yMin, yMax, name, f, farbe, flaeche) => {
      const d = c.diagramm({ x, y, b, h, xMax: T, yMin, yMax, yName: name, kurven: [{ p: kurve(f, T), farbe: c.F.linie, dicke: 1.5 }] });
      if (flaeche && t > 0) { const u = Math.min(t, ende(s)); c.ctx.globalAlpha = 0.22; c.zug([[d.x(0), d.y(0)], ...kurve(f, u).map(([a, q]) => [d.x(a), d.y(q)]), [d.x(u), d.y(0)]], farbe, 0, { zu: true, fuell: farbe }); c.ctx.globalAlpha = 1; }
      c.zug(kurve(f, t).map(([a, q]) => [d.x(a), d.y(q)]), farbe, 3);
      c.kreis(d.x(t), d.y(f(t)), 4.5, farbe);
      return d;
    };
    teil(64, 80, 0, Math.max(20, Math.ceil(weg(s, T) / 50) * 50), 's in m', (u) => weg(s, u), c.F.tuerkis);
    teil(184, 66, 0, Math.max(12, Math.ceil(v(s, T) / 12) * 12), 'v in m/s (Fläche = Weg)', (u) => v(s, u), c.F.blau, true);
    const d = teil(292, 54, -3, 3, 'a in m/s²', (u) => (u <= ende(s) ? s.a : 0), c.F.gruen);
    for (const w of [3, -3]) c.text(de(w), x - 6, d.y(w), { gr: 11, farbe: c.F.grau, aus: 'right' });
    c.text('t in s', x + b, c.h - 7, { gr: 12, farbe: c.F.grau, aus: 'right' });
  },
});
