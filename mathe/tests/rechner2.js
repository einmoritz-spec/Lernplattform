// Zahlen-Rechner: Bruchrechner, Prozent/Zinsen, Primfaktoren/ggT/kgV
import { rechne as br, dezimal } from '../js/werkzeuge/bruch/index.js';
import { rechne as pr } from '../js/werkzeuge/prozent/index.js';
import { rechne as zr, faktoren, teiler } from '../js/werkzeuge/zahlen/index.js';
let fehler = 0, n = 0;
const pruef = (ok, was) => { n++; if (!ok) { fehler++; if (fehler < 8) console.log('✗', was); } };
const r = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
const ggt = (a, b) => (b ? ggt(b, a % b) : Math.abs(a));
for (let i = 0; i < 3000; i++) {
  const [z1, z2] = [r(-20, 20), r(-20, 20)], [n1, n2] = [r(1, 15), r(1, 15)];
  for (const op of ['+', '-', '*', ':']) {
    if (op === ':' && z2 === 0) continue;
    const e = br(z1, n1, z2, n2, op);
    const w = { '+': z1 / n1 + z2 / n2, '-': z1 / n1 - z2 / n2, '*': (z1 / n1) * (z2 / n2), ':': z1 / n1 / (z2 / n2) }[op];
    pruef(Math.abs(e.z / e.n - w) < 1e-9 && ggt(e.z, e.n) <= 1 && e.n > 0, `${z1}/${n1} ${op} ${z2}/${n2}`);
  }
  const k = br(z1, n1, 0, 1, 'kuerzen'); pruef(Math.abs(k.z / k.n - z1 / n1) < 1e-12 && ggt(k.z, k.n) <= 1, 'kürzen');
}
pruef(dezimal(1, 6) === '0{,}1\\overline{6}' && dezimal(1, 4) === '0{,}25' && dezimal(-7, 3) === '-2{,}\\overline{3}' && dezimal(5, 1) === '5', 'Dezimalzahlen');
pruef(!!br(1, 2, 0, 3, ':').fehler, 'Division durch 0');
const nah = (a, b) => Math.abs(a - b) < 1e-6;
pruef(nah(pr('wert', { g: 80, p: 15 }).wert, 12) && nah(pr('grund', { w: 12, p: 15 }).wert, 80) && nah(pr('satz', { w: 12, g: 80 }).wert, 15), 'Grundaufgaben');
pruef(nah(pr('aenderung', { g: 200, p: 10 }, { richtung: 'auf' }).wert, 220) && nah(pr('aenderung', { g: 200, p: 10 }, { richtung: 'ab' }).wert, 180), 'Änderung');
pruef(nah(pr('zinsen', { k: 1000, p: 3, t: 90 }, { einheit: 'tage' }).wert, 7.5) && nah(pr('zinsen', { k: 1200, p: 5, t: 6 }, { einheit: 'monate' }).wert, 30), 'Zinsen');
pruef(nah(pr('zinseszins', { k: 1000, p: 5, t: 3 }).wert, 1157.625) && pr('zinseszins', { k: 1000, p: 5, t: 3 }).tabelle.length === 3, 'Zinseszins');
for (let i = 0; i < 2000; i++) {
  const a = r(1, 100000), b = r(1, 100000);
  const prod = faktoren(a).reduce((s, [p, e]) => s * p ** e, 1); pruef(prod === a, `Faktoren ${a}`);
  const e = zr(a, b); pruef(e.g === ggt(a, b) && e.k * e.g === a * b, `ggT/kgV ${a} ${b}`);
  pruef(teiler(a).every((t) => a % t === 0), `Teiler ${a}`);
}
console.log(`Zahlen-Rechner: ${n} Prüfungen – ${fehler ? fehler + ' Fehler' : 'alles richtig'}`);
if (fehler) process.exitCode = 1;
