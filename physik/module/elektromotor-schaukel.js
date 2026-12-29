// Leiterschaukel im Querschnitt: Magnetfeld von oben nach unten oder umgekehrt, Strom senkrecht zum Bild
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const BF = { schwach: 0.05, stark: 0.1 }, L = 0.05; // Flussdichte in T, Leiterlänge im Feld in m
// Kraft nach rechts positiv, in mN. Strom positiv = auf dich zu; bei Nordpol oben zeigt F = I × B dann nach rechts.
const kraft = (s) => (s.pol === 'oben' ? 1 : -1) * s.i * BF[s.m] * L * 1000;
const richtung = (i) => (i > 0 ? 'auf dich zu' : i < 0 ? 'von dir weg' : 'aus');
export default (el) => sim(el, {
  alt: 'Querschnitt durch eine Leiterschaukel: Ein Leiter hängt zwischen zwei Magnetpolen und wird zur Seite gedrückt.', hoehe: (b) => Math.max(300, Math.min(340, b * 0.7)),
  wahl: [{ id: 'pol', name: 'Magnet', werte: { oben: 'Nordpol oben', unten: 'Nordpol unten' }, wert: 'oben' }, { id: 'm', name: 'Stärke', werte: { schwach: 'schwach', stark: 'stark' }, wert: 'schwach' }],
  regler: [{ id: 'i', name: 'Strom (Vorzeichen = Richtung)', min: -3, max: 3, schritt: 0.5, wert: 2, text: (v) => (v ? `${de(Math.abs(v))} A, ${richtung(v)}` : 'aus') }],
  anzeige: (s) => { const f = kraft(s); return [['Kraft auf den Leiter', `${de(Math.abs(f), 1)} mN`], ['Richtung', f > 0 ? 'nach rechts' : f < 0 ? 'nach links' : 'keine Kraft']]; },
  zeichne(c, s) {
    const cx = c.b / 2, cy = c.h / 2, pb = Math.min(c.b - 16, 360), ph = 54, f = kraft(s), k = f / 15;
    const pol = (y, n) => { c.kasten(cx - pb / 2, y, pb, ph, c.F.metall, { r: 8 }); c.text(n, cx, y + ph / 2, { gr: 26, fett: true, grund: true }); };
    pol(8, s.pol === 'oben' ? 'N' : 'S'); pol(c.h - ph - 8, s.pol === 'oben' ? 'S' : 'N');
    // Feldlinien von N nach S
    const dichte = s.m === 'stark' ? [-0.45, -0.32, -0.19, -0.06, 0.06, 0.19, 0.32, 0.45] : [-0.42, -0.14, 0.14, 0.42];
    const oben = ph + 10, unten = c.h - ph - 10, ab = s.pol === 'oben';
    for (const q of dichte) { const x = cx + q * pb, ya = oben + 32; c.linie(x, oben, x, unten, c.F.tuerkis, 1.5); c.zug(ab ? [[x - 6, ya - 6], [x, ya + 4], [x + 6, ya - 6]] : [[x - 6, ya + 4], [x, ya - 6], [x + 6, ya + 4]], c.F.tuerkis, 2); }
    c.text('Magnetfeld', cx - pb / 2 + 2, unten - 16, { aus: 'left', farbe: c.F.tuerkis, grund: true, fett: true });
    c.linie(cx, cy - 40, cx, cy + 40, c.F.grau, 1.5, [4, 4]);
    const x = cx + k * pb * 0.17, r = 18;
    c.kreis(x, cy, r, c.F.karte, c.F.orange, 4);
    if (s.i > 0) c.kreis(x, cy, 5, c.F.orange);
    if (s.i < 0) { c.linie(x - 7, cy - 7, x + 7, cy + 7, c.F.orange, 3.5); c.linie(x - 7, cy + 7, x + 7, cy - 7, c.F.orange, 3.5); }
    if (f) { const v = Math.sign(f), e = x + v * (r + 22 + Math.abs(k) * pb * 0.14); c.pfeil(x + v * (r + 3), cy, e, cy, c.F.rot, { dicke: 5 }); c.text('Kraft', (x + v * (r + 3) + e) / 2, cy - 19, { farbe: c.F.rot, fett: true, grund: true }); }
    c.text(s.i ? `Strom ${richtung(s.i)}` : 'kein Strom', x, cy + r + 18, { grund: true, farbe: c.F.orange, fett: true });
  },
});
