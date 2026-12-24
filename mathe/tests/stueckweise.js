// Abschnittsweise Funktionen: Einlesen, Werte, Merkmale, Ränder, Integral, Schnittpunkte
import { einlesenFunktion, funktionTex, kurveAus, schnittpunkte, parameterVonFunktion } from '../js/core/stueckweise.js';
let fehler = 0, n = 0;
const ok = (c, m) => { n++; if (!c) { fehler++; console.log('✗', m); } };
const ber = { xMin: -10, xMax: 10 };
const K = (t, w) => kurveAus(einlesenFunktion(t), w);
const P = (l) => l.map((p) => `${p.art ? p.art + ' ' : ''}(${p.xTex}|${p.yTex})`).join(' ');
const gl = (a, b, m) => ok(a === b, `${m}: ${a} statt ${b}`);
const wirft = (t, teil, w) => { n++; try { K(t, w); fehler++; console.log('✗ kein Fehler:', t); } catch (e) { if (!e.message.includes(teil)) { fehler++; console.log('✗', t, '→', e.message); } } };

// gewöhnliche Terme bleiben, wie sie waren
gl(K('x^2-2').constructor.name, 'Kurve', 'gewöhnlicher Term');

const a = K('x^2 für x < 1; 2x - 1 für x ≥ 1');
ok(a.f(0) === 0 && a.f(1) === 1 && a.f(3) === 5, 'Werte');
gl(a.raender().length, 0, 'glatte Nahtstelle ohne Kreise');
gl(P(a.extrema(ber)), 'TP (0|0)', 'Extrema');
gl(a.tangente(1).tex, 'y = 2x - 1', 'Tangente an der Nahtstelle');
gl(a.integral(0, 2).tex, '\\frac{7}{3}', 'Integral über die Naht');
gl(P(a.nullstellen(ber)), '(0|0)', 'Nullstelle nur im Abschnitt');
gl(funktionTex(einlesenFunktion('x^2 für x < 1; 2x - 1 für x >= 1')), '\\begin{cases} x^{2} & \\text{für } x < 1 \\\\ 2x - 1 & \\text{für } x \\ge 1 \\end{cases}', 'LaTeX');

// Knick, Sprung, Lücke
const b = K('-x für x<0; x für x>=0');
gl(P(b.extrema(ber)), 'TP (0|0)', 'Tiefpunkt am Knick');
ok(b.tangente(0).fehlt && Number.isNaN(b.fp(0)) && b.fp(1) === 1 && b.fp(-1) === -1, 'Ableitung am Knick');
gl(b.ableitungTex(), '\\begin{cases} -1 & \\text{für } x < 0 \\\\ 1 & \\text{für } x > 0 \\end{cases}', 'Ableitung');
const c = K('x für x <= 2; 5 für x > 2');
gl(JSON.stringify(c.raender()), '[{"x":2,"y":2,"voll":true},{"x":2,"y":5,"voll":false}]', 'Sprung');
gl(c.extrema(ber).length, 0, 'kein Extrempunkt am Sprung');
gl(c.integral(0, 4).tex, '12', 'Integral über den Sprung');
const d = K('x^2 für x ≠ 1; 3 für x = 1');
gl(JSON.stringify(d.raender()), '[{"x":1,"y":1,"voll":false},{"x":1,"y":3,"voll":true}]', 'einzelner Punkt');
gl(d.f(1), 3, 'Wert am einzelnen Punkt');
gl(funktionTex(einlesenFunktion('x^2 für x ≠ 1; 3 für x = 1')), '\\begin{cases} x^{2} & \\text{für } x \\neq 1 \\\\ 3 & \\text{für } x = 1 \\end{cases}', 'LaTeX ungleich');
ok(Number.isNaN(K('x^2 für x != 1').f(1)), 'Lücke');

// Definitionsbereich, sonst, Schreibweisen
const e = K('x^2 - 1 für 0 ≤ x < 3');
ok(Number.isNaN(e.f(-1)) && e.f(0) === -1 && Number.isNaN(e.f(3)), 'eingeschränkt');
gl(P(e.nullstellen(ber)), '(1|0)', 'Nullstelle im Bereich');
ok(e.integral(-1, 2).fehlt, 'kein Integral außerhalb');
const f = K('0 für 3 > x > 1; x sonst');
ok(f.f(2) === 0 && f.f(1) === 1 && f.f(3) === 3 && f.f(5) === 5 && f.f(0) === 0, 'sonst');
ok(K('1 falls x<0; 2 wenn x>0; 7 sonst').f(0) === 7, 'sonst für einen Punkt');
ok(K('x+1, für x >= 0 und x < 2').f(1) === 2 && Number.isNaN(K('x+1 für x>=0 und x<2').f(2)), 'und');
ok(K('0,5x für x<1,5; 2 für 1,5<=x').f(1.5) === 2, 'Komma und x rechts');

// Parameter in Term und Grenze
gl([...parameterVonFunktion(einlesenFunktion('a x für x < b; c für x ≥ b'))].sort().join(), 'a,b,c,x', 'Parameter');
gl(K('a x für x < b; 3 für x ≥ b', { a: 2, b: 1 }).f(1), 3, 'Grenze als Parameter');

// Schnittpunkte und Wendepunkt an der Naht
gl(P(schnittpunkte(a, K('4'), ber)), '(-2|4) (\\frac{5}{2}|4)', 'Schnittpunkte');
gl(P(schnittpunkte(a, b, ber)), '(-1|1) (0|0) (1|1)', 'zwei abschnittsweise Funktionen');
gl(P(K('-x^2 für x < 0; x^2 für x >= 0').wendepunkte(ber)), 'SP (0|0)', 'Sattelpunkt an der Naht');
ok(Math.abs(K('sin(x) für x < 0; x für x >= 0').integral(-Math.PI, 1).wert + 1.5) < 1e-6, 'Integral gemischt');

// Verständliche Meldungen
wirft('x^2; 3 für x>1', 'für welche x');
wirft('x für x < 2; 3 für x > 1', 'überschneiden');
wirft('x für x <= 1; 3 für x >= 1', 'zwei verschiedene Werte');
wirft('x für x', 'Bedingung');
wirft('x für 3 < x < 1', 'kein x');
wirft('x sonst', 'Vor „sonst“');
wirft('für x < 1', 'Term fehlt');
wirft('2( für x < 1; 3 für x>1', 'Abschnitt 1');
console.log(fehler ? `Abschnitte: ${fehler} von ${n} fehlgeschlagen` : `Abschnitte: ${n} Prüfungen ✓`);
if (fehler) process.exitCode = 1;
