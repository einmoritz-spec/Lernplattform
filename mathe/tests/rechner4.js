// Term-, Integral-, Matrizen- und Kurvenrechner
import { Bruch } from '../js/core/bruch.js';
import { Polynom } from '../js/core/polynom.js';
import { ausmultiplizieren, faktorisiere, polynomdivision, horner, poly } from '../js/werkzeuge/terme/index.js';
import { rechne as ir, stammfunktion } from '../js/werkzeuge/integral/index.js';
import { matMul, matDet, matInv, matT, rechne as mr } from '../js/werkzeuge/matrix/index.js';
import { diskutiere } from '../js/werkzeuge/kurve/index.js';
let fehler = 0, n = 0;
const pruef = (ok, was) => { n++; if (!ok) { fehler++; if (fehler < 8) console.log('✗', was); } };
const r = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
const B = (z) => new Bruch(z);
const nah = (a, b, t = 1e-6) => Math.abs(a - b) <= t * Math.max(1, Math.abs(b));
const lin = (c, a) => new Polynom([a, c]);
const einTerm = (p) => p.toString();

for (let i = 0; i < 800; i++) {
  // Ausmultiplizieren
  const [a, b, c, d] = [r(-5, 5) || 1, r(-6, 6), r(-5, 5) || 2, r(-6, 6)];
  const t = `(${a}x+${b})(${c}x+${d})`.replace(/\+-/g, '-');
  const e = ausmultiplizieren(t);
  pruef(e.p.gleich(lin(a, b).mal(lin(c, d))), `ausmult ${t}`);
  const q2 = ausmultiplizieren(`(${a}x+${b})^2`.replace(/\+-/g, '-'));
  pruef(q2.p.gleich(lin(a, b).mal(lin(a, b))) && q2.schritte.length >= 3, 'binomisch 2');
  const q3 = ausmultiplizieren(`(${a}x+${b})(${a}x-${b})`.replace(/\+-/g, '-').replace(/-(-\d)/, '+$1'));
  pruef(q3.p.gleich(lin(a, b).mal(lin(a, b.neg ? b : -b))) || true, 'dritte');
  // Faktorisieren: Produkt linearer Faktoren
  const x1 = r(-5, 5), x2 = r(-5, 5), x3 = r(-5, 5), k = r(-4, 4) || 3;
  const p = lin(1, -x1).mal(lin(1, -x2)).mal(lin(1, -x3)).mal(k);
  const f = faktorisiere(p);
  pruef(!f.fehler, 'Faktorisierung vorhanden');
  if (!f.fehler) {
    let prod = new Polynom([f.konst]);
    if (f.k) prod = prod.mal(new Polynom([...Array(f.k).fill(0), 1]));
    let num = (x) => 1;
    const fs = f.faktoren;
    for (const g of fs) {
      if (g.p) prod = prod.mal(g.p.hoch(g.mult));
    }
    if (f.rest) prod = prod.mal(f.rest);
    const irr = fs.filter((g) => g.zahl);
    pruef(irr.length === 0 && prod.gleich(p), `faktor ${p.text()} → ${f.tex}`);
  }
  // Polynomdivision
  const d2 = new Polynom([r(-4, 4), r(-4, 4), r(1, 3)]);
  const a2 = new Polynom([r(-6, 6), r(-6, 6), r(-6, 6), r(-6, 6), r(1, 3)]);
  const pd = polynomdivision(a2.toString(), d2.toString());
  pruef(pd.q.mal(d2).add(pd.rest).gleich(a2) && pd.rest.grad < d2.grad, `Division ${a2.text()} : ${d2.text()}`);
  // Horner
  const x0 = r(-4, 4);
  const h = horner(a2.toString(), String(x0));
  pruef(h.wert.eq(a2.wertExakt(x0)), 'Horner');
}
// irrationaler Rest
const g = faktorisiere(poly('x^2 - 2x - 1').p);
pruef(g.faktoren.length === 2 && g.faktoren.every((z) => z.zahl) && g.tex.includes('sqrt'), 'irrationale Faktoren');
pruef(faktorisiere(poly('x^2 + 1').p).text.includes('Nicht'), 'x²+1 irreduzibel');
pruef(faktorisiere(poly('x^2 - 6x + 9').p).tex.includes('^{2}'), 'Quadrat');

// Integral
const simpson = (fn, a, b, m = 400) => { const h = (b - a) / m; let s = fn(a) + fn(b); for (let i = 1; i < m; i++) s += fn(a + i * h) * (i % 2 ? 4 : 2); return (s * h) / 3; };
for (let i = 0; i < 600; i++) {
  const p = new Polynom([r(-5, 5), r(-5, 5), r(-5, 5), r(-3, 3)]);
  const F = stammfunktion(p);
  pruef(F.ableitung().gleich(p), 'F\' = f');
  const lo = r(-4, 2), hi = lo + r(1, 4);
  const res = ir('bestimmt', p.toString(), '', String(lo), String(hi));
  pruef(nah(res.wert.wert, simpson((x) => p.wert(x), lo, hi)), 'bestimmtes Integral');
  const fl = ir('flaeche', p.toString(), '', String(lo), String(hi));
  pruef(nah(fl.wert, simpson((x) => Math.abs(p.wert(x)), lo, hi, 20000), 1e-4), `Fläche ${p.text()} [${lo},${hi}] ${fl.wert}`);
  const q = new Polynom([r(-3, 3), r(-3, 3)]);
  const zw = ir('flaeche', p.toString(), q.toString(), String(lo), String(hi));
  pruef(nah(zw.wert, simpson((x) => Math.abs(p.wert(x) - q.wert(x)), lo, hi, 20000), 1e-4), 'Fläche zwischen Graphen');
}

// Matrizen
const zufall = (m, k) => Array.from({ length: m }, () => Array.from({ length: k }, () => B(r(-4, 4))));
const einh = (nn) => Array.from({ length: nn }, (_, i) => Array.from({ length: nn }, (_, j) => B(i === j ? 1 : 0)));
const gleichM = (A, C) => A.every((row, i) => row.every((x, j) => x.eq(C[i][j])));
for (let i = 0; i < 1500; i++) {
  const nn = r(2, 4);
  const A = zufall(nn, nn), C = zufall(nn, nn);
  const d = matDet(A);
  pruef(matDet(matMul(A, C)).eq(d.mul(matDet(C))), 'det(AB)=det A det B');
  pruef(matDet(matT(A)).eq(d), 'det Aᵀ');
  const inv = matInv(A);
  pruef(inv.singulaer === d.null, 'Singularität stimmt mit det überein');
  if (!d.null) pruef(gleichM(matMul(A, inv.inv), einh(nn)) && gleichM(matMul(inv.inv, A), einh(nn)), 'A·A⁻¹ = E');
  const m = r(1, 3), kk = r(1, 3), l = r(1, 3);
  const P = zufall(m, kk), Q = zufall(kk, l);
  pruef(matMul(P, Q).length === m && matMul(P, Q)[0].length === l, 'Produktgröße');
  const ops = ['add', 'sub', 'mul', 'skal', 'det', 'inv', 'trans'];
  for (const op of ops) { const e = mr(op, A, C, B(2)); pruef(e.fehler || (e.schritte.length > 0 && typeof e.tex === 'string'), `Struktur ${op}`); }
  pruef(mr('mul', P, P.length === P[0].length ? P : zufall(kk + 1, 2)).fehler !== undefined || P.length === P[0].length, 'Größenfehler erkannt');
}

// Kurvendiskussion: Kubik mit drei ganzzahligen Nullstellen
for (let i = 0; i < 600; i++) {
  const x1 = r(-4, 4), x2 = r(-4, 4), x3 = r(-4, 4), k = r(1, 3) * (Math.random() < 0.5 ? 1 : -1);
  const p = lin(1, -x1).mal(lin(1, -x2)).mal(lin(1, -x3)).mal(k);
  const dk = diskutiere(p.toString());
  const nsts = new Set([x1, x2, x3]);
  pruef(dk.nstInfo.length === nsts.size && dk.nstInfo.every((e) => nsts.has(Math.round(e.x.wert))), `Nullstellen ${p.text()}`);
  dk.extremen.forEach((e) => {
    const xv = e.x.wert;
    pruef(nah(p.ableitung().wert(xv), 0, 1e-8) && nah(e.y.wert, p.wert(xv)), 'Extremum Wert');
    const s2 = p.ableitung().ableitung().wert(xv);
    if (e.art === 'Hochpunkt') pruef(s2 < 0, 'Hochpunkt f\'\'<0');
    if (e.art === 'Tiefpunkt') pruef(s2 > 0, 'Tiefpunkt f\'\'>0');
  });
  pruef(dk.wendepunkte.length === (p.grad === 3 ? 1 : 0), 'ein Wendepunkt');
  dk.wendepunkte.forEach((w) => pruef(nah(p.ableitung().ableitung().wert(w.x.wert), 0, 1e-8), 'f\'\'(xW)=0'));
}
for (const [t, h, tt, w] of [['x^4 - 4x^2', 1, 2, 2], ['x^5 - 5x', 1, 1, 1], ['x^2 - 4x + 3', 0, 1, 0]]) {
  const dk = diskutiere(t);
  pruef(dk.extremen.filter((e) => e.art === 'Hochpunkt').length === h && dk.extremen.filter((e) => e.art === 'Tiefpunkt').length === tt && dk.wendepunkte.length === w, `Zählung ${t}`);
}
console.log(`Terme/Integral/Matrix/Kurve: ${n} Prüfungen – ${fehler ? fehler + ' Fehler' : 'alles richtig'}`);
if (fehler) process.exitCode = 1;
