// Rechner: Randfälle der Eingabe, Nullstellen, Bruch-Perioden, Kopieren von Formeln
import { Bruch } from '../js/core/bruch.js';
import { Polynom } from '../js/core/polynom.js';
import { lies, dezTex, reelleNullstellen } from '../js/werkzeuge/gemeinsam.js';
import { dezimal } from '../js/werkzeuge/bruch/index.js';
import { gauss } from '../js/werkzeuge/lgs/index.js';
import { rechne as zahlen } from '../js/werkzeuge/zahlen/index.js';
import { rechne as integral } from '../js/werkzeuge/integral/index.js';
import { diskutiere } from '../js/werkzeuge/kurve/index.js';
import { lesen } from '../js/werkzeuge/statistik/index.js';
import { formelText } from '../js/ui/kopieren.js';

let fehler = 0, n = 0;
const pruef = (ok, was) => { n++; if (!ok) { fehler++; console.log('✗', was); } };
const nah = (a, b, t = 1e-6) => Math.abs(a - b) < t;
const ist = (t, soll, opt) => { let b; try { b = lies(t, opt); } catch (e) { b = `Absturz: ${e.message}`; } pruef(soll === null ? b === null : String(b) === soll, `lies("${t}") = ${b}, soll ${soll}`); };

// Eingaben lesen
ist('1/0', null); ist('3/0,0', null); ist('1e5', null); ist('abc', null); ist('1000000000000000', null);
ist('', '0'); ist('5,', '5'); ist(',5', '1/2'); ist('−3/−4', '3/4'); ist('30%', '3/10');
ist('1.000,5', '2001/2'); ist('1.000.000', '1000000'); ist('1.000', '1'); ist('1.000', '1000', { tausender: true });
ist('0.125', '1/8', { tausender: true }); ist('3.14', '157/50', { tausender: true });
pruef(dezTex(10, 0) === '10' && dezTex(2.5, 2) === '2{,}5', 'dezTex');
pruef(JSON.stringify(lesen('1, 2, 3')) === '[1,2,3]' && lesen('0x10') === null && lesen('1,2,3') === null, 'Messwerte lesen');

// Nullstellen auch weit außen und doppelt
const passt = (p, soll) => { const x = reelleNullstellen(new Polynom(p)).map((z) => z.wert); pruef(x.length === soll.length && x.every((v, i) => nah(v, soll[i])), `Nullstellen ${p}: ${x}`); };
passt([1, -3000, 0, 1], [-54.772422, 0.000333, 54.772089]);
passt([-1000000000, 0, 0, 1], [1000]);
passt([4, 0, -4, 0, 1], [-Math.SQRT2, Math.SQRT2]);
for (let i = 0; i < 300; i++) {
  const w = [...new Set([0, 1, 2].map(() => Math.floor(Math.random() * 201) - 100))].sort((a, b) => a - b);
  let p = new Polynom([1]);
  for (const x of w) p = p.mal(new Polynom([-x, 1]));
  passt(p.k.map((c) => c.wert), w);
}
const k = diskutiere('f(x) = x^3 - 3000x + 1');
pruef(k.nst.length === 3 && k.extremen.length === 2, 'Kurve mit Nullstellen außerhalb von ±50');
pruef(diskutiere('y = x^4').extremen[0].art === 'Tiefpunkt' && diskutiere('x^4').wendepunkte.length === 0, 'x^4: Tiefpunkt, kein Wendepunkt');
pruef(diskutiere('x^4').schritte.some((s) => s.titel === 'Kein Wendepunkt'), 'x^4: Begründung');

// Integral: leere Grenzen sind ein Fehler, Fläche bei weit außen liegenden Nullstellen
let meldung = ''; try { integral('bestimmt', 'x', '', '', '2'); } catch (e) { meldung = e.message; }
pruef(meldung.includes('untere Grenze'), 'leere Grenze');
const F = (x) => x ** 4 / 4 - 1500 * x * x + x;
const nst = reelleNullstellen(new Polynom([1, -3000, 0, 1])).map((z) => z.wert);
const g = [-60, ...nst, 60];
const soll = g.slice(1).reduce((s, x, i) => s + Math.abs(F(x) - F(g[i])), 0);
pruef(nah(integral('flaeche', 'x^3-3000x+1', '', '-60', '60').wert, soll, 1e-3), 'Fläche mit Nullstellen bei ±54,8');

// Periode länger als die Anzeige: keine falsche Periode behaupten
pruef(dezimal(1, 97).startsWith('0{,}\\overline{0103092783') && dezimal(1, 97).length === 96 + '0{,}\\overline{}'.length, '1/97');
pruef(dezimal(1, 983).endsWith('\\dots') && !dezimal(1, 983).includes('overline'), '1/983');

// Gleichungssystem mit zwei freien Variablen
const B = (z) => new Bruch(z);
const u = gauss([[1, 1, 1, 6], [2, 2, 2, 12], [3, 3, 3, 18]].map((r) => r.map(B)));
pruef(u.art === 'unendlich' && u.tex.includes('6 - s - t') && u.tex.includes('s, t'), `zwei freie Variablen ${u.tex}`);

// Große Zahlen exakt
pruef(zahlen(999999999, 999999998).k === '999999997000000002', 'kgV großer Zahlen');

// Kopieren
const kop = (t, s) => pruef(formelText(t) === s, `Kopieren ${t} → ${formelText(t)}`);
kop('1\\frac{7}{12}', '19/12'); kop('f(x) = \\frac{1}{4}x^{3} - 3x', 'f(x) = (1/4)x^3 - 3x');
kop('A = \\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}', 'A = (1 2; 3 4)');
kop('A = \\frac{46}{3} \\approx 15{,}333\\ \\text{FE}', 'A = 46/3 ≈ 15,333 FE');
kop('\\mathbb{L} = \\left\\{\\left(1 \\mid 2\\right)\\right\\}', 'L = {(1 | 2)}');
kop('\\text{ggT}(84;\\,90) = 6', 'ggT(84; 90) = 6');

console.log(`Rechner-Randfälle: ${n} Prüfungen – ${fehler ? fehler + ' Fehler' : 'alles richtig'}`);
if (fehler) process.exitCode = 1;
