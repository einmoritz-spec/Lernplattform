// Verdrängung: Volumen eines unregelmäßigen Körpers im Messzylinder bestimmen
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const K = { stein: ['Stein', 54, 20, 'braun'], schraube: ['Eisenschraube', 79, 10, 'grau'], alu: ['Alustück', 81, 30, 'metall'] };
export default (el) => sim(el, {
  alt: 'Ein Messzylinder mit Wasser. Wird ein Körper eingetaucht, steigt der Wasserspiegel.', hoehe: () => 340,
  wahl: [{ id: 'k', name: 'Körper', werte: { stein: 'Stein', schraube: 'Schraube', alu: 'Alustück' }, wert: 'stein' }],
  regler: [{ id: 'v0', name: 'Wasser im Zylinder', min: 30, max: 70, schritt: 5, wert: 50, einheit: 'ml' }],
  schalter: [{ id: 'rein', name: 'Körper eintauchen', wert: false }, { id: 'rechne', name: 'Rechnung zeigen', wert: false }],
  anzeige: (s) => { const [, m, v] = K[s.k]; return [['Masse (Waage)', `${m} g`], ['Wasser vorher', `${s.v0} ml`], ['Wasserstand jetzt', `${s.v0 + (s.rein ? v : 0)} ml`], ...(s.rechne ? [['Volumen des Körpers', s.rein ? `${s.v0 + v} − ${s.v0} = ${v} cm³` : 'erst eintauchen'], ['Dichte', s.rein ? `${m} : ${v} = ${de(m / v, 1)} g/cm³` : 'erst eintauchen']] : [])]; },
  zeichne(c, s) {
    const [nm, , v, f] = K[s.k], yu = c.h - 20, Y = (ml) => yu - (ml / 110) * (c.h - 50), b = 84, x = c.b / 2 - b / 2 - 20;
    const stand = s.v0 + (s.rein ? v : 0);
    c.kasten(x, Y(stand), b, yu - Y(stand), c.F.wasser);
    const g = 20 + v * 0.9, form = (cx, unten) => c.zug([[cx - g * 0.45, unten], [cx - g * 0.55, unten - g * 0.45], [cx - g * 0.2, unten - g * 0.85], [cx + g * 0.35, unten - g * 0.75], [cx + g * 0.55, unten - g * 0.3], [cx + g * 0.35, unten]], c.F.text, 1.5, { zu: true, fuell: c.F[f] });
    if (s.rein) form(x + b / 2, yu - 3); else { form(x - 56, yu - 3); c.text(nm, Math.max(44, x - 56), yu - g - 14, { gr: 12 }); }
    c.linie(x, 16, x, yu, c.F.text, 2.5); c.linie(x + b, 16, x + b, yu, c.F.text, 2.5); c.linie(x - 12, yu, x + b + 12, yu, c.F.text, 4);
    for (let ml = 5; ml <= 100; ml += 5) { c.linie(x + b - (ml % 10 ? 9 : 16), Y(ml), x + b, Y(ml), c.F.text, 1); if (ml % 10 === 0) c.text(String(ml), x + b + 8, Y(ml), { gr: 11, aus: 'left', farbe: c.F.grau }); }
    c.text('ml', x + b + 8, Y(108), { gr: 12, aus: 'left', farbe: c.F.grau });
    c.linie(x + b + 30, Y(stand), x + b + 42, Y(stand), c.F.blau, 2);
    c.text(`${stand} ml`, x + b + 46, Y(stand), { aus: 'left', fett: true, farbe: c.F.blau });
    if (s.rein) { c.linie(x - 40, Y(s.v0), x, Y(s.v0), c.F.grau, 1.5, [4, 3]); c.text('vorher', x - 44, Y(s.v0), { aus: 'right', gr: 12, farbe: c.F.grau }); }
  },
});
