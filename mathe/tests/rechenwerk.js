// Taschenrechner-Rechenwerk
import { rechne, anzeige } from '../js/core/rechenwerk.js';
import { Bruch } from '../js/core/bruch.js';
let fehler = 0, n = 0;
const pruef = (ok, was) => { n++; if (!ok) { fehler++; if (fehler < 8) console.log('✗', was); } };
const r = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
const nah = (a, b, t = 1e-9) => Math.abs(a - b) <= t * Math.max(1, Math.abs(b));
const f = (s, w = 'deg', env = {}) => rechne(s, env, w).f;
const text = (s, w = 'deg', pi = false) => anzeige(rechne(s, {}, w), { mitPi: pi }).text;
const wirft = (s) => { try { rechne(s); return false; } catch { return true; } };

const bekannt = [
  ['2+3×4', 14], ['(2+3)×4', 20], ['−2^2', -4], ['2^3^2', 512], ['10÷4', 2.5], ['0,1+0,2', 0.3], ['5!', 120], ['nCr(5;2)', 10], ['nPr(5;2)', 20],
  ['ggT(12;18)', 6], ['kgV(4;6)', 12], ['mod(17;5)', 2], ['mod(-7;3)', 2], ['abs(-4)', 4], ['√16', 4], ['∛27', 3], ['wurzel(4;16)', 2], ['log(1000)', 3], ['ln(e)', 1],
  ['log(2;32)', 5], ['sin(30)', 0.5], ['cos(60)', 0.5], ['tan(45)', 1], ['cos(90)', 0], ['asin(0,5)', 30], ['acos(0)', 90], ['atan(1)', 45], ['2π', 2 * Math.PI],
  ['50%', 0.5], ['200×15%', 30], ['2(3+4)', 14], ['3!+2', 8], ['10^-2', 0.01], ['1,5×10^3', 1500], ['sinh(0)', 0], ['cosh(0)', 1], ['asinh(0)', 0],
  ['summe(k^2;k;1;10)', 385], ['produkt(k;k;1;5)', 120], ['ableit(x^3;2)', 12], ['integral(x^2;0;3)', 9], ['integral(sin(x);0;180)', 360 / Math.PI], ['solve(x^2-9=0;2)', 3], ['solve(2x-6;0)', 3],
  ['(1/3)×3', 1], ['1/3+1/6', 0.5], ['7/2−3/4', 2.75], ['(−8)^(1/3)', -2], ['2^(1/2)^2', 2 ** 0.25],
];
for (const [s, w] of bekannt) { let v; try { v = f(s); } catch (e) { v = NaN; } pruef(nah(v, w, 1e-8), `${s} = ${v}, erwartet ${w}`); }

// Winkelmodi
pruef(nah(f('sin(π/6)', 'rad'), 0.5) && nah(f('sin(100)', 'gra'), 1) && nah(f('asin(1)', 'rad'), Math.PI / 2) && nah(f('cos(180°)', 'deg'), -1) && nah(f('sin(30°)', 'rad'), 0.5), 'Winkelmodi');

// Exaktheit und Anzeige
pruef(text('1/3+1/6') === '1/2' && text('0,1+0,2') === '3/10' && text('√12') === '2√3' && text('2π', 'deg', true) === '2π' && text('π/4', 'deg', true) === 'π/4' && text('√50/10') === '√2/2', 'Anzeige exakt');
pruef(text('√2^2') === '2' && text('3/6') === '1/2' && text('−3/4') === '−3/4', 'Anzeige weiter');
pruef(anzeige(rechne('1/7'), { bruch: false }).text === '0,1428571429', 'Dezimaldarstellung');
pruef(anzeige(rechne('2^40×1000')).text.includes('×10^'), 'Wissenschaftliche Schreibweise');

// Fehler
for (const s of ['1/0', '√(−4)', 'ln(0)', 'asin(2)', '5!!!(', '2++', '()', 'foo(1)', 'sin', '(-1)!', 'nCr(3;5)', 'tan(90)', 'log(−1)', '3x']) pruef(wirft(s), `Fehler bei ${s}`);
// Variablen & Ans
pruef(nah(rechne('3x+A', { x: { f: 4, b: new Bruch(4) }, A: { f: 1, b: null } }).f, 13) && nah(rechne('Ans×2', { Ans: { f: 21, b: { z: 21, n: 1 } } }).f, 42), 'Variablen');

// Zufallsvergleich mit JS
for (let i = 0; i < 4000; i++) {
  const a = r(-50, 50), b = r(1, 40), c = r(-9, 9), d = r(1, 9);
  pruef(nah(f(`${a}+${b}×${c}−${d}`), a + b * c - d), 'Punkt vor Strich');
  pruef(nah(f(`(${a}+${b})×(${c}−${d})`), (a + b) * (c - d)), 'Klammern');
  pruef(nah(f(`${a}/${b}+${c}/${d}`), a / b + c / d), 'Brüche');
  const exakt = rechne(`${a}/${b}+${c}/${d}`).b;
  pruef(exakt && exakt.eq(new Bruch(a * d + c * b, b * d)), 'exakter Bruch');
  const x = r(1, 89);
  pruef(nah(f(`sin(${x})^2+cos(${x})^2`), 1), 'sin²+cos²');
  pruef(nah(f(`sin(${x})`), Math.sin((x * Math.PI) / 180)) && nah(f(`tan(${x})`), Math.tan((x * Math.PI) / 180), 1e-8), 'Sinus Tangens');
  pruef(nah(f(`asin(sin(${x}))`), x, 1e-8) && nah(f(`acos(cos(${x}))`), x, 1e-8), 'Umkehrung');
  pruef(nah(f(`ln(${b})`), Math.log(b)) && nah(f(`log(${b})`), Math.log10(b)) && nah(f(`${b}^${d}`), b ** d, 1e-9), 'ln log Potenz');
  const k = r(0, 12), m = r(0, 12);
  if (m <= k) { let ex = 1; for (let j = 0; j < m; j++) ex = (ex * (k - j)) / (j + 1); pruef(nah(f(`nCr(${k};${m})`), Math.round(ex)), 'nCr'); }
  pruef(nah(f(`ableit(x^2×${c};${a})`), 2 * c * a, 1e-6), 'Ableitung');
  const lo = r(-3, 1), hi = lo + r(1, 4);
  pruef(nah(f(`integral(${c}x+${d};${lo};${hi})`), (c * (hi * hi - lo * lo)) / 2 + d * (hi - lo), 1e-8), 'Integral');
  pruef(nah(f(`solve(x−${a}=0;0)`), a), 'Solve linear');
}
// Fälle aus der Durchsicht: Buchstaben ohne Malzeichen, Tippfehler, Winkelmaß, Anzeige
const env = { x: 2, y: 5, A: 3, B: 4 };
for (const [s, w] of [['xy', 10], ['πe', Math.PI * Math.E], ['2πx', 4 * Math.PI], ['xπ', 2 * Math.PI], ['AB', 12], ['x√4', 4], ['xsin(30)', 1], ['Asin(30)', 1.5], ['(2)(3)', 6]]) {
  let v; try { v = f(s, 'deg', env); } catch { v = NaN; }
  pruef(nah(v, w), `${s} = ${v}, erwartet ${w}`);
}
pruef(wirft('2,5,3') && wirft('1..2') && wirft('2^3,5,1'), 'zwei Zahlen hintereinander sind ein Fehler');
pruef(nah(f('90°', 'gra'), 100) && nah(f('sin(90°)', 'gra'), 1), 'Grad im Neugrad-Modus');
pruef(anzeige({ f: 17.647917106541243, b: null }).symbolisch === false, 'keine falsche Wurzeldarstellung');
pruef(text('0,0000000123456') === '0,0000000123456', 'sehr kleine Zahl behält ihre Stellen');

console.log(`Taschenrechner: ${n} Prüfungen – ${fehler ? fehler + ' Fehler' : 'alles richtig'}`);
if (fehler) process.exitCode = 1;
