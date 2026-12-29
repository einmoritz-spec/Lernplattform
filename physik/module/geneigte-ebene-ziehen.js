// Waagerecht an einem Klotz ziehen: Haftreibung wächst mit, beim Losreißen fällt sie auf die Gleitreibung
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const MU = { holz: [0.5, 0.3], stahl: [0.15, 0.1], gummi: [0.9, 0.7] };
const werte = (s) => { const FN = s.m * 9.81, [h, g] = MU[s.p]; return { max: h * FN, gl: g * FN }; };
const reibung = (s) => (s.gleitet ? werte(s).gl : s.F);
const pruefe = (s) => { const w = werte(s); if (s.F > w.max) s.gleitet = true; else if (s.F <= w.gl) s.gleitet = false; };
export default (el) => sim(el, {
  alt: 'Ein Klotz wird waagerecht gezogen. Ein Diagramm zeigt die Reibungskraft über der Zugkraft.', hoehe: 350,
  wahl: [{ id: 'p', name: 'Flächen', werte: { holz: 'Holz auf Holz', stahl: 'Stahl auf Stahl', gummi: 'Gummi auf Asphalt' }, wert: 'holz' }],
  regler: [{ id: 'F', name: 'Zugkraft', min: 0, max: 40, schritt: 0.5, wert: 8, einheit: 'N' }, { id: 'm', name: 'Masse des Klotzes', min: 1, max: 4, schritt: 0.5, wert: 3, einheit: 'kg' }],
  werte: { gleitet: false },
  start: pruefe,
  geaendert: (s, id) => { if (id !== 'F') s.gleitet = false; pruefe(s); },
  anzeige: (s) => [['Zustand', s.gleitet ? 'gleitet' : 'haftet'], ['Reibungskraft', `${de(reibung(s), 1)} N`], ['höchste Haftreibung', `${de(werte(s).max, 1)} N`], ['resultierende Kraft', `${de(s.F - reibung(s), 1)} N`]],
  zeichne(c, s) {
    const w = werte(s), R = reibung(s), mx = c.b / 2, k = (c.b / 2 - 50) / 40, y = 84;
    c.linie(8, y, c.b - 8, y, c.F.linie, 4);
    c.kasten(mx - 30, y - 44, 60, 42, c.F.braun, { r: 4 }); c.text(`${de(s.m)} kg`, mx, y - 23, { farbe: c.F.karte, fett: true });
    if (s.F) { c.pfeil(mx + 30, y - 23, mx + 30 + Math.max(10, s.F * k), y - 23, c.F.rot); c.text('Zug', mx + 34, y - 40, { farbe: c.F.rot, fett: true, aus: 'left' }); }
    if (R) { c.pfeil(mx - 30, y - 8, mx - 30 - Math.max(10, R * k), y - 8, c.F.rot); c.text('Reibung', mx - 34, y - 27, { farbe: c.F.rot, fett: true, aus: 'right' }); }
    c.text(s.gleitet ? 'Der Klotz rutscht und wird schneller.' : 'Der Klotz bleibt liegen.', mx, 104, { fett: true });
    const bis = Math.min(40, w.max);
    const p = w.max < 40 ? [[0, 0], [w.max, w.max], [w.max, w.gl], [40, w.gl]] : [[0, 0], [40, 40]];
    const d = c.diagramm({ x: 40, y: 140, b: c.b - 56, h: c.h - 176, xMax: 40, yMax: 40, xName: 'Zugkraft in N', yName: 'Reibungskraft in N', kurven: [{ p, farbe: c.F.rot }], punkte: [{ x: s.F, y: R, farbe: c.F.text, r: 6 }] });
    if (bis > 6) c.text('haftet', d.x(Math.min(bis, 34)) - 8, d.y(Math.min(bis, 34)) - 10, { gr: 12, farbe: c.F.grau, aus: 'right', grund: true });
    if (w.max < 30) c.text('gleitet', d.x((w.max + 40) / 2), d.y(w.gl) - 12, { gr: 12, farbe: c.F.grau, grund: true });
  },
});
