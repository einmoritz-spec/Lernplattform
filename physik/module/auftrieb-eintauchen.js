// Würfel (Kantenlänge 10 cm, Aluminium) am Kraftmesser wird in Wasser gesenkt: Druckkräfte oben, unten, seitlich
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const FG = 27; // N, 1 Liter Aluminium hat die Masse 2,7 kg
// Kräfte des Wassers auf Unter- und Oberseite in N: ρ·g·Tiefe·Fläche = 1000 · 10 · t · 0,01 (t in m)
const kraefte = (s) => { const unten = s.t_ * 1, oben = Math.max(0, s.t_ - 10) * 1; return { unten, oben, fa: unten - oben }; };
export default (el) => sim(el, {
  alt: 'Ein Würfel hängt an einem Kraftmesser und wird in Wasser gesenkt. Pfeile zeigen die Druckkräfte des Wassers.', hoehe: 360,
  regler: [{ id: 't_', name: 'Tiefe der Unterseite', min: 0, max: 25, schritt: 0.5, wert: 5, einheit: 'cm' }],
  anzeige: (s) => { const k = kraefte(s); return [['Wasser drückt von unten', `${de(k.unten, 1)} N`], ['Wasser drückt von oben', `${de(k.oben, 1)} N`], ['Auftriebskraft', `${de(k.fa, 1)} N`], ['Kraftmesser zeigt', `${de(FG - k.fa, 1)} N`]]; },
  zeichne(c, s) {
    const k = kraefte(s), cx = c.b / 2, tb = Math.min(c.b - 16, 360), flaeche = 110, px = 6.4, a = 10 * px, unten = flaeche + s.t_ * px, y = unten - a;
    c.kasten(cx - tb / 2, flaeche, tb, c.h - flaeche - 6, c.F.wasser);
    c.zug([[cx - tb / 2, flaeche - 20], [cx - tb / 2, c.h - 6], [cx + tb / 2, c.h - 6], [cx + tb / 2, flaeche - 20]], c.F.grau, 3);
    c.linie(cx, 34, cx, y, c.F.text, 2);
    c.kasten(cx - 74, 6, 148, 30, c.F.karte, { r: 6, rand: c.F.text, dicke: 1.5 }); c.text(`Kraftmesser: ${de(FG - k.fa, 1)} N`, cx, 21, { fett: true });
    c.kasten(cx - a / 2, y, a, a, c.F.metall, { r: 3, rand: c.F.text, dicke: 1.5 });
    const L = (f) => f * 3;
    for (const q of [-0.3, 0, 0.3]) {
      const x = cx + q * a;
      if (k.unten) c.pfeil(x, unten + L(k.unten), x, unten + 1, c.F.rot, { dicke: 3.5 });
      if (k.oben) c.pfeil(x, y - L(k.oben), x, y - 1, c.F.rot, { dicke: 3.5 });
    }
    // seitlich: in der Mitte des eingetauchten Teils, links und rechts gleich groß
    const tief = Math.min(10, s.t_);
    if (tief) { const ym = unten - (tief * px) / 2, f = ((s.t_ + Math.max(0, s.t_ - 10)) / 2) * (tief / 10); if (f > 0.4) for (const v of [-1, 1]) c.pfeil(cx + v * (a / 2 + L(f) + 2), ym, cx + v * (a / 2 + 1), ym, c.F.rot, { dicke: 3.5 }); }
    c.linie(cx - tb / 2 + 2, unten, cx - a / 2 - 4, unten, c.F.grau, 1, [4, 4]);
    c.text(`${de(s.t_, 1)} cm`, cx - tb / 2 + 8, unten + 11, { aus: 'left', gr: 12, grund: true });
    c.text('Wasser', cx + tb / 2 - 8, flaeche + 14, { aus: 'right', farbe: c.F.grau, grund: true });
  },
});
