// Energiestufen des Wasserstoffatoms: Übergang wählen, Spektrallinie sehen
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const E = (n) => -13.6 / (n * n);
const paar = (s) => { const n = Math.max(s.n, s.m + 1); return [n, s.m]; };
const dE = (n, m) => E(n) - E(m), lam = (n, m) => 1239.84 / dE(n, m);
const farbe = (F, l) => (l < 380 || l > 780 ? F.grau : l < 450 ? F.violett : l < 495 ? F.blau : l < 570 ? F.gruen : l < 590 ? F.gelb : l < 620 ? F.orange : F.rot);
export default (el) => sim(el, {
  alt: 'Energiestufendiagramm des Wasserstoffatoms mit einem Übergang und darunter das Spektrum der Serie.', hoehe: 370,
  wahl: [{ id: 'a', name: 'Vorgang', werte: { em: 'Emission', ab: 'Absorption' }, wert: 'em' }],
  regler: [{ id: 'm', name: 'untere Stufe m', min: 1, max: 3, schritt: 1, wert: 2 }, { id: 'n', name: 'obere Stufe n', min: 2, max: 6, schritt: 1, wert: 3 }],
  geaendert: (s, id) => { if (s.n <= s.m) { if (id === 'n') s.regler('m', { wert: s.n - 1 }); else s.regler('n', { wert: s.m + 1 }); } },
  anzeige: (s) => { const [n, m] = paar(s), l = lam(n, m); return [['Photonenenergie', `${de(dE(n, m), 2)} eV`], ['Wellenlänge', `${de(l, 0)} nm`], ['Bereich', l < 380 ? 'Ultraviolett' : l > 780 ? 'Infrarot' : 'sichtbar']]; },
  zeichne(c, s) {
    const F = c.F, [n, m] = paar(s), l = lam(n, m), x0 = 62, x1 = c.b - 46;
    const Y = (e) => 26 + (-e / 13.6) ** 0.45 * 222; // gestaucht, damit die oberen Stufen lesbar sind
    c.text('Energie in eV', 8, 10, { aus: 'left', gr: 12, farbe: F.grau });
    c.linie(x0, Y(0), x1, Y(0), F.grau, 1.5, [4, 4]); c.text('0', x0 - 8, Y(0), { aus: 'right', gr: 12 });
    for (let k = 1; k <= 6; k++) {
      c.linie(x0, Y(E(k)), x1, Y(E(k)), k === n || k === m ? F.text : F.linie, k === n || k === m ? 2.5 : 1.5);
      if (k <= 3 || k === n) c.text(de(E(k), 2), x0 - 8, Y(E(k)), { aus: 'right', gr: 12 });
      if (k <= 3 || k === n) c.text(`n = ${k}`, x1 + 6, Y(E(k)), { aus: 'left', gr: 12 });
    }
    const xm = x0 + (x1 - x0) * 0.42, col = farbe(F, l);
    if (s.a === 'em') c.pfeil(xm, Y(E(n)), xm, Y(E(m)), col); else c.pfeil(xm, Y(E(m)), xm, Y(E(n)), col);
    const ym = Math.max(52, (Y(E(n)) + Y(E(m))) / 2), welle = [];
    for (let i = 0; i <= 60; i++) welle.push([xm + 16 + i, ym + 6 * Math.sin(i / 3.2)]);
    c.zug(welle, col, 2);
    c.text(s.a === 'em' ? 'Photon geht weg' : 'Photon kommt an', xm + 16, m === 1 ? ym - 17 : Y(E(m)) + 15, { aus: 'left', gr: 12, grund: true });
    // Spektrum der Serie, logarithmische Achse 90 nm bis 2000 nm
    const sx = 14, sb = c.b - 28, X = (v) => sx + (Math.log(v / 90) / Math.log(2000 / 90)) * sb, y = 294;
    c.text(s.a === 'em' ? 'Emissionsspektrum der Serie' : 'Absorptionslinien ab Stufe m', sx, y - 14, { aus: 'left', gr: 12, farbe: F.grau });
    c.kasten(sx, y, sb, 34, s.a === 'em' ? F.nacht : F.grund, { rand: F.linie, dicke: 1 });
    if (s.a === 'ab') for (const [a, b] of [[380, 450], [450, 495], [495, 570], [570, 590], [590, 620], [620, 780]]) c.kasten(X(a), y + 1, X(b) - X(a) + 0.5, 32, farbe(F, a));
    for (let k = m + 1; k <= 6; k++) { const v = lam(k, m); c.linie(X(v), y + 2, X(v), y + 32, s.a === 'ab' ? F.nacht : v < 380 || v > 780 ? F.metall : farbe(F, v), k === n ? 4 : 2); }
    c.zug([[X(l), y + 36], [X(l) - 6, y + 46], [X(l) + 6, y + 46]], F.text, 0, { zu: true, fuell: F.text });
    for (const v of [100, 200, 400, 800, 1600]) c.text(de(v), X(v), 352, { gr: 11, farbe: F.grau });
    c.text('λ in nm', c.b - 6, 365, { gr: 11, farbe: F.grau, aus: 'right' });
  },
});
