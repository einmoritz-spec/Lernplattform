// Ablenkung im Magnetfeld (Feld zeigt in die Bildebene), Bahnradius r = p / (q B) mit relativistischem Impuls
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
// Radius in cm: Alphateilchen 5 MeV (p = 193 MeV/c, q = 2e), Elektron 1 MeV (p = 1,42 MeV/c, q = e)
const RA = (B) => (0.193 / (0.2998 * 2 * B)) * 100, RB = (B) => (0.001422 / (0.2998 * B)) * 100;
const H = 20; // gezeigte Höhe in cm
export default (el) => sim(el, {
  alt: 'Drei Strahlen starten nach oben in einem Magnetfeld, das in die Bildebene zeigt. Alpha wird schwach nach links abgelenkt, Beta stark nach rechts, Gamma gar nicht.', hoehe: (b) => Math.max(300, Math.min(360, b * 0.6)),
  regler: [{ id: 'B', name: 'Stärke des Magnetfelds', min: 0, max: 0.2, schritt: 0.01, wert: 0.08, einheit: 'T' }],
  anzeige: (s) => (s.B === 0 ? [['Bahnen', 'alle gerade']] : [['Bahnradius Alpha', `${de(RA(s.B) / 100, 2)} m`], ['Bahnradius Beta', `${de(RB(s.B), 1)} cm`]]),
  zeichne(c, s) {
    const y0 = c.h - 36, k = (y0 - 16) / H, x0 = c.b / 2;
    for (let x = 18; x < c.b; x += 44) for (let y = 20; y < y0 - 10; y += 44) { c.kreis(x, y, 6, null, c.F.grau, 1); c.linie(x - 3, y - 3, x + 3, y + 3, c.F.grau, 1); c.linie(x - 3, y + 3, x + 3, y - 3, c.F.grau, 1); }
    // Kreisbogen ab dem Start nach oben; richtung: -1 nach links, +1 nach rechts
    const bahn = (r, richtung, farbe) => {
      const p = [];
      for (let i = 0; i <= 200; i++) {
        const phi = (i / 200) * Math.min(Math.PI, r > 0 ? (2 * H) / r : 0);
        const x = r === Infinity ? 0 : richtung * r * (1 - Math.cos(phi)), y = r === Infinity ? (i / 200) * H : r * Math.sin(phi);
        if (y > H) break; p.push([x0 + x * k, y0 - y * k]);
      }
      c.zug(p, farbe, 3.5);
      return p;
    };
    const a = bahn(s.B ? RA(s.B) : Infinity, -1, c.F.rot), b = bahn(s.B ? RB(s.B) : Infinity, 1, c.F.blau);
    bahn(Infinity, 0, c.F.violett);
    const ende = a.at(-1), be = b[Math.min(b.length - 1, 70)];
    c.text('α', Math.min(ende[0], x0 - 12) - 6, ende[1] + 24, { farbe: c.F.rot, fett: true, gr: 16, grund: true });
    c.text('γ', x0 + 12, 14, { farbe: c.F.violett, fett: true, gr: 16, grund: true });
    c.text('β⁻', Math.min(c.b - 16, Math.max(be[0] + 16, x0 + 30)), Math.min(y0 - 16, be[1] + 4), { farbe: c.F.blau, fett: true, gr: 16, grund: true });
    c.kasten(x0 - 18, y0, 36, 16, c.F.gelb, { r: 4 });
    c.text('Quelle', x0 - 26, y0 + 9, { aus: 'right' });
    c.text('B zeigt ins Bild', c.b - 6, c.h - 10, { aus: 'right', gr: 12, grund: true });
    c.linie(8, c.h - 8, 8 + 5 * k, c.h - 8, c.F.text, 3); c.text('5 cm', 8 + 2.5 * k, c.h - 22, { gr: 12, grund: true });
  },
});
