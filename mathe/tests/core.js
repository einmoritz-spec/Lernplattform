import { einlesen, tex, auswerten } from '../js/core/ausdruck.js';
import { alsPolynom, Polynom } from '../js/core/polynom.js';
import { loesePolynom } from '../js/core/loesen.js';
import { gleichwertig, vergleicheMengen } from '../js/core/vergleich.js';
let fehler = 0;
const ok = (c, m) => { if (!c) { fehler++; console.log('✗', m); } };
// Einlesen + LaTeX
for (const [ein, soll] of [
  ['1/4x^3 - 3/8x^2 - 3/2x + 2', '\\frac{1}{4}x^{3} - \\frac{3}{8}x^{2} - \\frac{3}{2}x + 2'],
  ['2x²-3x+1', '2x^{2} - 3x + 1'],
  ['0,5x', '\\frac{1}{2}x'],
  ['2sin(x)', '2\\sin\\left(x\\right)'],
  ['e^(-x^2)', '\\mathrm{e}^{-x^{2}}'],
  ['√2', '\\sqrt{2}'],
  ['(x+1)(x-1)', '\\left(x + 1\\right)\\left(x - 1\\right)'],
  ['-x^2', '-x^{2}'],
  ['3·x', '3x'],
]) { const t = tex(einlesen(ein)); ok(t === soll, `tex ${ein} → ${t}`); }
ok(Math.abs(auswerten(einlesen('2x³'), {x: 2}) - 16) < 1e-12, 'auswerten');
ok(alsPolynom(einlesen('(x-1)(x+2)')).toString() === 'x^2 + x - 2', 'polynom ' + alsPolynom(einlesen('(x-1)(x+2)')).toString());
ok(gleichwertig('3x^2-6x', '3x(x-2)'), 'gleichwertig');
ok(!gleichwertig('3x^2-6x', '3x(x+2)'), 'nicht gleichwertig');
// Lösen
const L = (s) => loesePolynom(alsPolynom(einlesen(s))).loesungen.map((z) => z.text()).join(' ; ');
for (const [eq, soll] of [
  ['x^2-5x+6', '2 ; 3'], ['x^2-2x-1', '1 − √2 ; 1 + √2'], ['2x^3-3x^2-12x', '(3 − √105)/4 ; 0 ; (3 + √105)/4'],
  ['x^4-13x^2+36', '−3 ; −2 ; 2 ; 3'], ['1/4x^3-3/4x^2-x+3', '−2 ; 2 ; 3'], ['x^2+1', ''], ['x^2-4x+4', '2'],
  ['x^3-3x^2-x+3', '−1 ; 1 ; 3'], ['4x^2-9', '−3/2 ; 3/2'], ['x^4-5x^2', '−√5 ; 0 ; √5'],
]) { const r = L(eq); ok(r === soll, `lösen ${eq}: ${r}`); }
// Zufallstest: Polynome aus Nullstellen
for (let i = 0; i < 3000; i++) {
  const n = 1 + Math.floor(Math.random() * 4);
  const r = Array.from({ length: n }, () => Math.floor(Math.random() * 13) - 6 + (Math.random() < 0.3 ? 0.5 : 0));
  let p = new Polynom([Math.floor(Math.random()*3)+1]);
  for (const x of r) p = p.mal(new Polynom([-x, 1]));
  const res = loesePolynom(p);
  const soll = [...new Set(r)].sort((a, b) => a - b);
  const ist = res.loesungen.map((z) => z.wert);
  if (!res.exakt || ist.length !== soll.length || ist.some((x, k) => Math.abs(x - soll[k]) > 1e-9)) { ok(false, `zufall ${p.text()} → ${ist} statt ${soll}`); break; }
}
// Mengenvergleich
ok(vergleicheMengen(['2', '3'], loesePolynom(alsPolynom(einlesen('x^2-5x+6'))).loesungen).ok, 'menge ok');
ok(vergleicheMengen(['1+√2', '1-sqrt(2)'], loesePolynom(alsPolynom(einlesen('x^2-2x-1'))).loesungen).ok, 'menge wurzel');
ok(vergleicheMengen(['2,414', '-0,414'], loesePolynom(alsPolynom(einlesen('x^2-2x-1'))).loesungen).gerundet, 'menge gerundet');
ok(/Vorzeichen/.test(vergleicheMengen(['-2', '-3'], loesePolynom(alsPolynom(einlesen('x^2-5x+6'))).loesungen).hinweis), 'vorzeichen');
console.log(fehler ? `${fehler} Fehler` : 'Kern: alles richtig');
process.exitCode = fehler ? 1 : 0;
