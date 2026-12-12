// Vektor-, Statistik- und Baum-Rechner
import { Bruch } from '../js/core/bruch.js';
import { rechne as vr } from '../js/werkzeuge/vektor/index.js';
import { kenn, lesen } from '../js/werkzeuge/statistik/index.js';
import { baum, ereignis } from '../js/werkzeuge/baum/index.js';
let fehler = 0, n = 0;
const pruef = (ok, was) => { n++; if (!ok) { fehler++; if (fehler < 8) console.log('✗', was); } };
const r = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
const B = (z) => new Bruch(z);
const nah = (a, b) => Math.abs(a - b) < 1e-9;
for (let i = 0; i < 1500; i++) {
  const a = [r(-6, 6), r(-6, 6), r(-6, 6)], b = [r(-6, 6), r(-6, 6), r(-6, 6)];
  const A = a.map(B), Bv = b.map(B);
  for (const op of ['laenge', 'einheit', 'summe', 'skalar', 'winkel', 'kreuz', 'abhaengig', 'punkte']) {
    const e = vr(op, 3, A, Bv, B(2)); if (e.fehler) continue;
    pruef(e.schritte.length > 0 && typeof e.tex === 'string', `Struktur ${op}`);
  }
  const k = vr('kreuz', 3, A, Bv);
  const kr = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  pruef(k.tex.includes(`${kr[0]}`) || kr.every((x) => x === 0), 'Kreuzprodukt');
  const par = vr('abhaengig', 3, A, A.map((x) => x.mul(B(3))), B(1)); pruef(par.art === 'unendlich', 'parallel erkannt');
}
const k = kenn([4, 7, 7, 8, 9, 10, 10, 10, 12, 15]);
pruef(nah(k.mw, 9.2) && nah(k.med, 9.5) && k.modal[0] === 10 && nah(k.q1, 7) && nah(k.q3, 10) && nah(k.var, 8.16), 'Kennzahlen Beispiel');
pruef(nah(kenn([2, 4, 4, 4, 5, 5, 7, 9]).sd, 2) && nah(kenn([1, 2, 3, 4], true).var, 5 / 3), 'Standardabweichung');
pruef(JSON.stringify(lesen('3,5 4;6')) === '[3.5,4,6]' && lesen('3 x') === null, 'Einlesen');
const u = baum('ohne', 2, null, [{ name: 'r', n: 3 }, { name: 'b', n: 2 }]);
pruef(u.blaetter.length === 4 && u.blaetter.reduce((s, b) => s.add(b.p), B(0)).eq(1), 'Urne ohne Zurücklegen');
pruef(ereignis(u.blaetter, new Set(['0-0'])).p.eq(new Bruch(3, 10)), 'P(rr)=3/10');
for (let i = 0; i < 300; i++) {
  const z = r(1, 4), aest = [{ name: 'a', p: new Bruch(z, 5) }, { name: 'b', p: new Bruch(5 - z, 5) }], st = r(2, 5);
  const t = baum('mit', st, aest); pruef(t.blaetter.length === 2 ** st && t.blaetter.reduce((s, b) => s.add(b.p), B(0)).eq(1), 'Summe 1');
}
console.log(`Vektor/Statistik/Baum: ${n} Prüfungen – ${fehler ? fehler + ' Fehler' : 'alles richtig'}`);
if (fehler) process.exitCode = 1;
