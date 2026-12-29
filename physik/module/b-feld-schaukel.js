// Leiterschaukel im Magnetfeld, Blick längs der Stange. F = B·I·l, Richtung aus I × B (rechte Hand).
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const G = 0.02 * 9.81; // Stange 20 g
// Koordinaten: x nach rechts, y nach oben, z aus dem Bild. Nordpol oben: B zeigt nach unten. I aus dem Bild: I × B zeigt nach rechts.
const werte = (s) => { const F = (s.B / 1000) * s.I * (Number(s.l) / 100), vz = s.pol === 'oben' ? 1 : -1; return { F: F * vz, phi: Math.atan((F * vz) / G) }; };
export default (el) => sim(el, {
  alt: 'Querschnitt durch einen Hufeisenmagneten mit einer Stange, die an Drähten im Feld hängt und bei Strom ausgelenkt wird.',
  hoehe: (b) => Math.max(300, Math.min(340, b * 0.55)),
  wahl: [{ id: 'pol', name: 'Oben liegt der', werte: { oben: 'Nordpol', unten: 'Südpol' }, wert: 'oben' }, { id: 'l', name: 'Länge im Feld', werte: { 4: '4 cm', 8: '8 cm' }, wert: '8' }],
  regler: [{ id: 'I', name: 'Stromstärke (+ aus dem Bild heraus)', min: -8, max: 8, schritt: 1, wert: 5, einheit: 'A' }, { id: 'B', name: 'Flussdichte B', min: 20, max: 200, schritt: 10, wert: 100, einheit: 'mT' }],
  anzeige: (s) => { const w = werte(s); return [['Kraft F = B·I·l', `${de(Math.abs(w.F) * 1000, 1)} mN`], ['Ausschlag', `${de((Math.abs(w.phi) * 180) / Math.PI, 0)}°`], ['Richtung', w.F > 0 ? 'nach rechts' : w.F < 0 ? 'nach links' : 'keine Kraft']]; },
  zeichne(c, s) {
    const w = werte(s), mx = c.b / 2, halb = Math.min(c.b * 0.4, 190), oben = 44, unten = c.h - 26, L = c.h * 0.42, ay = 62;
    const N = s.pol === 'oben';
    for (const [y, n] of [[oben - 30, N], [unten - 8, !N]]) { c.kasten(mx - halb, y, 2 * halb, 30, n ? c.F.rot : c.F.gruen, { r: 4 }); c.text(n ? 'N' : 'S', mx - halb + 18, y + 16, { fett: true, gr: 17, farbe: c.F.karte }); }
    // Feldlinien vom Nordpol zum Südpol
    const r = N ? 1 : -1;
    for (let i = -3; i <= 3; i++) {
      const x = mx + (i * halb) / 3.6, y1 = oben + 3, y2 = unten - 11;
      c.ctx.globalAlpha = 0.55; c.linie(x, y1, x, y2, c.F.tuerkis, 1.5);
      const ym = y1 + (y2 - y1) * 0.82; c.zug([[x, ym + 6 * r], [x - 4.5, ym - 4 * r], [x + 4.5, ym - 4 * r]], c.F.tuerkis, 0, { zu: true, fuell: c.F.tuerkis }); c.ctx.globalAlpha = 1;
    }
    c.text('Stange: 20 g', mx + halb - 6, unten - 20, { aus: 'right', gr: 12, farbe: c.F.grau, grund: true });
    c.text('B', mx - halb + 8, oben + 20, { fett: true, gr: 15, farbe: c.F.tuerkis, grund: true });
    const x = mx + Math.sin(w.phi) * L, y = ay + Math.cos(w.phi) * L;
    c.linie(mx, ay, mx, ay + L, c.F.grau, 1.5, [4, 4]); c.kreis(mx, ay, 4, c.F.text); c.linie(mx, ay, x, y, c.F.text, 2.5);
    // Stange mit Stromsymbol: Punkt = Strom kommt heraus, Kreuz = geht hinein
    c.kreis(x, y, 13, c.F.karte, c.F.orange, 3.5);
    if (s.I > 0) c.kreis(x, y, 4, c.F.orange);
    if (s.I < 0) { c.linie(x - 6, y - 6, x + 6, y + 6, c.F.orange, 3); c.linie(x - 6, y + 6, x + 6, y - 6, c.F.orange, 3); }
    c.text('I', x + (w.F < 0 ? -15 : 15), y - 21, { fett: true, farbe: c.F.orange, grund: true });
    if (w.F) { const d = Math.sign(w.F), len = 22 + Math.min(42, Math.abs(w.F) * 330); c.pfeil(x + 15 * d, y, x + (15 + len) * d, y, c.F.rot, { dicke: 4 }); c.text('F', x + (15 + len / 2) * d, y - 15, { fett: true, farbe: c.F.rot, grund: true }); }
  },
});
