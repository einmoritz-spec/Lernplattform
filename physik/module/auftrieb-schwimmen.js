// Körper mit wählbarer Dichte in verschiedenen Flüssigkeiten: schwimmen, schweben, sinken
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const FL = { oel: 0.9, wasser: 1.0, salz: 1.2 }, V = 500; // Dichten in g/cm³, Volumen in cm³
const werte = (s) => {
  const rk = s.r, rf = FL[s.fl], fg = (rk * V * 10) / 1000;
  const lage = Math.abs(rk - rf) < 1e-6 ? 'schwebt' : rk < rf ? 'schwimmt' : 'sinkt';
  return { fg, fa: lage === 'sinkt' ? (rf * V * 10) / 1000 : fg, teil: Math.min(1, rk / rf), lage };
};
export default (el) => sim(el, {
  alt: 'Ein Würfel in einem Becken mit Flüssigkeit. Pfeile zeigen Gewichtskraft und Auftriebskraft.', hoehe: 340,
  wahl: [{ id: 'fl', name: 'Flüssigkeit', werte: { oel: 'Öl', wasser: 'Wasser', salz: 'sehr salziges Wasser' }, wert: 'wasser' }],
  regler: [{ id: 'r', name: 'Dichte des Körpers', min: 0.2, max: 2, schritt: 0.05, wert: 0.6, einheit: 'g/cm³' }],
  anzeige: (s) => { const w = werte(s); return [['Gewichtskraft', `${de(w.fg, 2)} N`], ['Auftriebskraft', `${de(w.fa, 2)} N`], ['Eingetaucht', `${de(w.teil * 100, 0)} %`], ['Der Körper', w.lage]]; },
  zeichne(c, s) {
    const w = werte(s), cx = c.b / 2, tb = Math.min(c.b - 16, 380), oben = 30, flaeche = 88, boden = c.h - 34, a = 96;
    c.ctx.globalAlpha = s.fl === 'oel' ? 0.45 : 1; c.kasten(cx - tb / 2, flaeche, tb, boden - flaeche, s.fl === 'oel' ? c.F.gelb : c.F.wasser); c.ctx.globalAlpha = 1;
    c.zug([[cx - tb / 2, oben], [cx - tb / 2, boden], [cx + tb / 2, boden], [cx + tb / 2, oben]], c.F.grau, 3);
    const y = w.lage === 'sinkt' ? boden - a - 2 : w.lage === 'schwebt' ? (flaeche + boden) / 2 - a / 2 : flaeche - (1 - w.teil) * a;
    c.kasten(cx - a / 2, y, a, a, c.F.metall, { r: 4, rand: c.F.text, dicke: 1.5 });
    const m = y + a / 2, lang = (f) => f * 8;
    c.pfeil(cx - 20, m, cx - 20, m - lang(w.fa), c.F.rot, { dicke: 4.5 });
    c.pfeil(cx + 20, m, cx + 20, m + lang(w.fg), c.F.rot, { dicke: 4.5 });
    c.text('Auftrieb', cx - a / 2 - 8, m - Math.min(34, lang(w.fa) * 0.7), { aus: 'right', farbe: c.F.rot, fett: true, grund: true });
    c.text('Gewichtskraft', cx + a / 2 + 8, m + Math.min(34, lang(w.fg) * 0.7), { aus: 'left', farbe: c.F.rot, fett: true, grund: true });
    if (w.lage === 'sinkt') c.text('Den Rest trägt der Boden.', cx, flaeche + 22, { farbe: c.F.grau, gr: 12, grund: true });
  },
});
