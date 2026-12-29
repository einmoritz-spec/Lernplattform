// Oersted-Versuch von oben gesehen: Draht in Nord-Süd-Richtung über oder unter einer Kompassnadel
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const ERDE = 20; // waagerechter Anteil des Erdmagnetfelds in Mitteleuropa, etwa 20 µT
const feld = (s) => (2e-7 * s.i) / (s.r / 100) * 1e6; // gerader langer Leiter, in µT
// positiv: Nordpol der Nadel dreht nach Osten. Draht oben und Strom nach Norden: nach Westen
const winkel = (s) => (Math.atan(feld(s) / ERDE) * 180) / Math.PI * (s.richtung === 'n' ? -1 : 1) * (s.lage === 'oben' ? 1 : -1);
export default (el) => sim(el, {
  alt: 'Blick von oben auf einen Kompass, über die Nadel führt ein gerader Draht.', hoehe: 300,
  wahl: [{ id: 'richtung', name: 'Stromrichtung', werte: { n: 'nach Norden', s: 'nach Süden' }, wert: 'n' }, { id: 'lage', name: 'Draht liegt', werte: { oben: 'über der Nadel', unten: 'unter der Nadel' }, wert: 'oben' }],
  regler: [{ id: 'i', name: 'Stromstärke', min: 0, max: 3, schritt: 0.1, wert: 0, einheit: 'A' }, { id: 'r', name: 'Abstand Draht bis Nadel', min: 1, max: 5, schritt: 0.5, wert: 1.5, einheit: 'cm' }],
  anzeige: (s) => { const w = winkel(s); return [['Feld des Drahtes', `${de(feld(s), 1)} µT`], ['Erdfeld (waagerecht)', `etwa ${ERDE} µT`], ['Ausschlag', Math.round(w) ? `${de(Math.abs(w), 0)}° nach ${w < 0 ? 'Westen' : 'Osten'}` : 'keiner']]; },
  zeichne(c, s) {
    const x = c.b / 2, y = c.h / 2, r = 112, a = (winkel(s) * Math.PI) / 180;
    const leiter = () => {
      c.linie(x, 8, x, c.h - 8, s.i ? c.F.orange : c.F.metall, 9);
      if (!s.i) return;
      const d = s.richtung === 'n' ? -1 : 1;
      for (const yy of [y - 92 * 1, y + 92]) c.pfeil(x + 17, yy - 16 * d, x + 17, yy + 16 * d, c.F.orange, { dicke: 3 });
      c.text('I', x + 32, y - 92, { farbe: c.F.orange, fett: true, gr: 15 });
    };
    c.kreis(x, y, r, c.F.grund, c.F.linie, 3);
    for (const [n, dx, dy] of [['N', 0, -1], ['O', 1, 0], ['S', 0, 1], ['W', -1, 0]]) c.text(n, x + dx * (r - 14) - (dy ? 16 : 0), y + dy * (r - 14), { fett: true, gr: 15 });
    if (s.lage === 'unten') leiter();
    const p = (l, q) => [x + Math.sin(a) * l + Math.cos(a) * q, y - Math.cos(a) * l + Math.sin(a) * q];
    c.zug([p(76, 0), p(0, 9), p(0, -9)], c.F.rot, 0, { zu: true, fuell: c.F.rot });
    c.zug([p(-76, 0), p(0, 9), p(0, -9)], c.F.metall, 0, { zu: true, fuell: c.F.metall });
    c.kreis(x, y, 4, c.F.text);
    if (s.lage === 'oben') { c.ctx.globalAlpha = 0.75; leiter(); c.ctx.globalAlpha = 1; }
    if (c.b > 440) { c.text('Blick von oben', 14, 20, { aus: 'left', farbe: c.F.grau, gr: 12 }); c.text('Rot: Nordpol der Nadel', 14, c.h - 16, { aus: 'left', farbe: c.F.grau, gr: 12 }); }
  },
});
