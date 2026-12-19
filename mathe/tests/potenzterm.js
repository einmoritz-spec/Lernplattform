// Terme mit Potenzen und Wurzeln: Ergebnis stimmt mit dem Ausgangsterm überein, typische Schulergebnisse
import { einlesen, wertZahl, echteVariablen, setzeDezimal } from '../js/core/symbolik.js';
import { texZuEingabe } from '../js/core/texzueingabe.js';
import { vereinfachePotenzterm, wertErgebnis, brauchtPotenzterm } from '../js/werkzeuge/loeser/potenzterm.js';
globalThis.window ||= {};
window.katex ||= { renderToString: (t) => t };
let fehler = 0, n = 0;
const pruef = (ok, was) => { n++; if (!ok) { fehler++; if (fehler < 15) console.log('✗', was); } };

const ERWARTET = [
  ['sqrt(8)', '2\\sqrt{2}'], ['sqrt(50)', '5\\sqrt{2}'], ['sqrt(12)+sqrt(27)', '5\\sqrt{3}'], ['3sqrt(2)+5sqrt(2)', '8\\sqrt{2}'],
  ['sqrt(75)-2sqrt(12)+sqrt(3)', '2\\sqrt{3}'], ['sqrt(2)*sqrt(8)', '4'], ['sqrt(6)*sqrt(15)', '3\\sqrt{10}'], ['sqrt(18x^3)', '3x\\sqrt{2x}'],
  ['1/sqrt(2)', '\\frac{\\sqrt{2}}{2}'], ['3/sqrt(6)', '\\frac{\\sqrt{6}}{2}'], ['5/(2+sqrt(3))', '10 - 5\\sqrt{3}'],
  ['(sqrt(3)+1)^2', '4 + 2\\sqrt{3}'], ['root(3,54)', '3\\sqrt[3]{2}'], ['8^(1/3)', '2'], ['27^(2/3)', '9'], ['4^(-1/2)', '\\frac{1}{2}'],
  ['a^3*a^4', null], ['2^3*2^x', '2^{x + 3}'], ['2^(x+1)-2^x', '2^{x}'], ['2^(x+3)-2^x', '7 \\cdot 2^{x}'], ['e^x*e^(2x)', '\\mathrm{e}^{3x}'],
  ['a^(-2)', '\\frac{1}{a^{2}}'], ['a^2*a^(-5)', '\\frac{1}{a^{3}}'], ['x^n*x^2', 'x^{n + 2}'], ['x^(1/2)*x^(3/2)', 'x^{2}'], ['(a^(2/3))^3', 'a^{2}'],
  ['sqrt(x^2)', 'x'], ['sqrt(4x^2)', '2x'], ['sqrt(a)*sqrt(a^3)', 'a^{2}'], ['(2x^2)^(-2)', '\\frac{1}{4x^{4}}'], ['5^x*5^(x+1)', '5^{2x + 1}'],
  ['1/sqrt(x)', '\\frac{\\sqrt{x}}{x}'], ['sqrt(2)/sqrt(8)', '\\frac{1}{2}'],
];
for (const [e, soll] of ERWARTET) {
  setzeDezimal(false);
  try {
    const k = einlesen(e);
    const r = vereinfachePotenzterm(k);
    pruef(!soll || r.ergebnisTex === soll, `${e}: ${r.ergebnisTex} statt ${soll}`);
  } catch (x) { pruef(false, `${e}: ${x.message}`); }
}

// Zufällige Terme: Wert vorher = Wert nachher
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const W = () => ['sqrt(' + R(2, 99) + ')', `${R(2, 9)}sqrt(${R(2, 50)})`, `sqrt(${R(1, 9)}x^${R(1, 5)})`, `x^(${R(-4, 4)}/${R(1, 4)})`, `${R(2, 5)}^(x+${R(-3, 3)})`, `root(${R(3, 4)},${R(2, 200)})`, `(sqrt(${R(2, 12)})+${R(-4, 4)})`, `x^${R(-3, 5)}`, `sqrt(x)`][R(0, 8)];
for (let i = 0; i < 3000; i++) {
  const teile = Array.from({ length: R(1, 3) }, () => (Math.random() < 0.4 ? `${W()}*${W()}` : Math.random() < 0.2 ? `${W()}/${W()}` : Math.random() < 0.15 ? `${W()}^2` : W()));
  const e = teile.join(Math.random() < 0.5 ? '+' : '-');
  let k;
  try { k = einlesen(e); } catch { continue; }
  if (!brauchtPotenzterm(k)) continue;
  try {
    const r = vereinfachePotenzterm(k);
    for (const x of [0.37, 1.7, 3.1]) {
      const a = wertZahl(k, { x }), b = wertErgebnis(r.ergebnis, { x });
      const zur = texZuEingabe(r.ergebnisTex);
      let c = NaN;
      try { c = zur ? wertZahl(einlesen(zur), { x }) : NaN; } catch (err) { if (/zu lang/.test(err.message)) continue; throw err; }
      if (Number.isFinite(a)) pruef(Math.abs(a - c) < 1e-7 * Math.max(1, Math.abs(a)), `Anzeige ${e} → ${r.ergebnisTex} (${zur}): ${a} ≠ ${c}`);
      if (!Number.isFinite(a)) continue;
      pruef(Math.abs(a - b) < 1e-7 * Math.max(1, Math.abs(a)), `${e} → ${r.ergebnisTex}: ${a} ≠ ${b} (x=${x})`);
    }
  } catch (x) {
    if (!/zu groß|nicht festgelegt|Division durch 0|nur für Zahlen/.test(x.message)) pruef(false, `${e}: ${x.message}`);
  }
}
console.log(fehler ? `Potenz- und Wurzelterme: ${fehler} Fehler von ${n}` : `Potenz- und Wurzelterme: ${n} Prüfungen ✓`);
if (fehler) process.exitCode = 1;
