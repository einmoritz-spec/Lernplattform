// Trainer: Verhalten im Unendlichen – ganzrationale, gebrochenrationale und Exponentialfunktionen

import { Polynom } from '../../core/polynom.js';
import { B } from '../../core/bruch.js';
import { FARBEN } from '../../ui/grafik.js';
import { wahl, zufall, nichtNull, mischen } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt, reihenSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Verhalten im Unendlichen';
export const stufen = ['leicht', 'mittel', 'schwer'];

const INF = { '+': '\\(+\\infty\\)', '-': '\\(-\\infty\\)', 0: '\\(0\\)' };
const optionen = (extra = []) => [...['+', '-', '0'].map((id) => ({ id, text: INF[id] })), ...extra];
const bruchTex = (z, n) => B(z, n).tex();
const kz = (v) => (v < 0 ? `(${v})` : `${v}`);

function bild(f, asym, gez, sid) {
  return {
    funktionen: [{ f, farbe: FARBEN[0] }, ...(asym != null && gez.has(sid) ? [{ f: () => asym, farbe: FARBEN[1], breite: 1.8, gestrichelt: true }] : [])],
    punkte: [], mitte: { x: 0, y: asym ?? 0 }, einheiten: { x: 14, y: 12 },
  };
}
function mitBild(a, f, asym, sid) {
  const gez = new Set();
  a.grafik = bild(f, asym, gez, sid);
  a.nachSchritt = (s) => { gez.add(s); return { funktionen: bild(f, asym, gez, sid).funktionen }; };
  return a;
}

// ganzrationale Funktion: Leitterm entscheidet
function ganzrational() {
  const n = zufall(2, 5), a = wahl([1, -1, 2, -2, 3, -3, B(1, 2), B(-1, 2)]);
  const k = Array.from({ length: n + 1 }, (_, i) => (i === n ? a : i === 0 ? zufall(-6, 6) : Math.random() < 0.55 ? nichtNull(-5, 5) : 0));
  if (k.slice(1, n).every((x) => x === 0)) k[n - 1] = nichtNull(-4, 4);
  const p = new Polynom(k), av = p.leit.wert;
  const glied = (i) => new Polynom(k.map((c, j) => (j === i ? c : 0))).tex();
  const terme = k.map((c, i) => i).filter((i) => B(0).add(k[i]).wert !== 0);
  const plus = av > 0 ? '+' : '-', minus = (av > 0) === (n % 2 === 0) ? '+' : '-';
  const a1 = folge({
    text: 'Untersuche das Verhalten der Funktion für \\(x \\to \\pm\\infty\\).', tex: `f(x) = ${p.tex()}`,
    schritte: [
      auswahlSchritt({ id: 'leit', titel: 'Entscheidender Summand', frage: 'Welcher Summand bestimmt das Verhalten für sehr große \\(|x|\\)?', optionen: mischen(terme.map((i) => ({ id: `t${i}`, text: `\\(${glied(i)}\\)` }))), soll: `t${n}`,
        tipps: ['Für große \\(|x|\\) wächst die höchste Potenz am stärksten – der Summand mit dem größten Exponenten gewinnt.', `Die Exponenten von \\(x\\) in den Summanden sind ${terme.map((i) => i).join(', ')}. Nicht der größte Koeffizient entscheidet, sondern der größte Exponent.`], loesung: `\\(${glied(n)}\\) (höchste Potenz)`,
        hinweise: Object.fromEntries(terme.filter((i) => i !== n).map((i) => [`t${i}`, i === 0 ? 'Die Konstante bleibt gleich – sie spielt im Unendlichen keine Rolle.' : 'Nicht der größte Koeffizient zählt, sondern der größte Exponent: Eine höhere Potenz wächst für große \\(|x|\\) immer schneller.'])) }),
      reihenSchritt({ id: 'lim', titel: 'Grenzverhalten', frage: 'Wohin streben die Funktionswerte?', reihen: [
        { label: '\\(x \\to +\\infty\\)', optionen: optionen(), soll: plus, hinweis: `Vorzeichen des Leitkoeffizienten: \\(${B(0).add(a).tex()}\\).` },
        { label: '\\(x \\to -\\infty\\)', optionen: optionen(), soll: minus, hinweis: `\\(x^{${n}}\\) ist für negative \\(x\\) ${n % 2 ? 'negativ' : 'positiv'} – dann mit dem Vorzeichen von \\(${B(0).add(a).tex()}\\) verrechnen.` },
      ], tipps: [`Nur \\(${glied(n)}\\) betrachten: Grad ${n} ist ${n % 2 ? 'ungerade' : 'gerade'}, Leitkoeffizient ${av > 0 ? 'positiv' : 'negativ'}.`, `Setze im Kopf \\(x = 100\\) und \\(x = -100\\) in \\(x^{${n}}\\) ein: Welches Vorzeichen hat das Ergebnis jeweils? Dann mit dem Vorzeichen von \\(${B(0).add(a).tex()}\\) verrechnen.`],
      loesung: `\\(\\lim\\limits_{x \\to +\\infty} f(x) = ${plus}\\infty,\\quad \\lim\\limits_{x \\to -\\infty} f(x) = ${minus}\\infty\\)` }),
    ],
  });
  return mitBild(a1, (x) => p.wert(x), null, '');
}

// gebrochenrationale Funktion mit Zählergrad ≤ Nennergrad
function gebrochen() {
  const m = wahl([0, 1, 1, 2]), kk = m === 2 ? 2 : wahl([Math.max(m, 1), 2]);
  const N = kk === 2 ? new Polynom([zufall(1, 4), 0, wahl([1, 2, 4])]) : new Polynom([zufall(-3, 3), wahl([1, 2])]);
  let Z;
  do Z = new Polynom(m === 0 ? [nichtNull(-6, 6)] : m === 1 ? [zufall(-4, 4), nichtNull(-6, 6)] : [zufall(-3, 3), zufall(-3, 3), nichtNull(-6, 6)]); while (Z.leit.wert % N.leit.wert !== 0 && m === kk && Math.random() < 0.5);
  const gleich = m === kk, c = gleich ? Z.leit.wert / N.leit.wert : 0, cTex = gleich ? bruchTex(Z.leit.wert, N.leit.wert) : '0';
  const f = (x) => Z.wert(x) / N.wert(x), ftex = `\\frac{${Z.tex()}}{${N.tex()}}`;
  const ext = gleich && c !== 0 ? [{ id: 'c', text: `\\(${cTex}\\)` }, ...(N.koef(0).wert && Z.koef(0).wert && Math.abs(Z.koef(0).wert / N.koef(0).wert - c) > 1e-9 ? [{ id: 'd', text: `\\(${bruchTex(Z.koef(0).wert, N.koef(0).wert)}\\)` }] : [])] : [];
  const soll = gleich ? 'c' : '0';
  const a1 = folge({
    text: 'Untersuche das Verhalten für \\(x \\to \\pm\\infty\\).', tex: `f(x) = ${ftex}`,
    schritte: [
      auswahlSchritt({ id: 'grad', titel: 'Grade vergleichen', frage: 'Vergleiche Zählergrad und Nennergrad.', optionen: [{ id: 'k', text: 'Zählergrad < Nennergrad' }, { id: 'g', text: 'Zählergrad = Nennergrad' }, { id: 'h', text: 'Zählergrad > Nennergrad' }], soll: gleich ? 'g' : 'k',
        tipps: ['Grad = höchster Exponent von \\(x\\) im Zähler bzw. Nenner.', `Im Zähler \\(${Z.tex()}\\) und im Nenner \\(${N.tex()}\\): Lies jeweils den größten Exponenten von \\(x\\) ab (Koeffizienten und Konstanten zählen nicht) und vergleiche.`], loesung: `Zählergrad ${m}, Nennergrad ${kk}`,
        hinweise: { h: 'Der Grad ist der größte Exponent, nicht die Anzahl der Summanden oder der größte Koeffizient. Der Zähler hat hier nicht die höhere Potenz.', [gleich ? 'k' : 'g']: gleich ? 'Die höchsten Exponenten in Zähler und Nenner sind gleich – dann haben beide denselben Grad.' : 'Die höchsten Exponenten sind verschieden – der Nenner hat die höhere Potenz.' } }),
      auswahlSchritt({ id: 'lim', titel: 'Grenzwert', frage: 'Bestimme \\(\\lim\\limits_{x \\to \\pm\\infty} f(x)\\).', optionen: optionen(ext), soll: gleich && c !== 0 ? 'c' : '0',
        tipps: [gleich ? 'Gleiche Grade: Quotient der Leitkoeffizienten.' : 'Nenner wächst schneller als der Zähler – der Bruch geht gegen 0.', gleich ? `Die Leitkoeffizienten sind \\(${Z.leit.tex()}\\) (Zähler) und \\(${N.leit.tex()}\\) (Nenner): Zähler durch Nenner teilen.` : `Teile Zähler und Nenner durch \\(x^{${kk}}\\): Welche Summanden gehen dann gegen 0, welcher bleibt?`, 'Tipp: Zähler und Nenner durch die höchste Potenz des Nenners teilen.'],
        loesung: `\\(\\lim\\limits_{x \\to \\pm\\infty} f(x) = ${cTex}\\)`, hinweise: { '0': 'Bei gleichen Graden wird der Bruch nicht klein: Er nähert sich dem Quotienten der Leitkoeffizienten.', d: 'Im Unendlichen zählen nur die höchsten Potenzen, nicht die Konstanten.', '+': 'Zählergrad ist nicht größer als Nennergrad – der Bruch bleibt beschränkt.', '-': 'Zählergrad ist nicht größer als Nennergrad – der Bruch bleibt beschränkt.' } }),
      zahlSchritt({ id: 'asym', titel: 'Waagerechte Asymptote', frage: 'Gib die Gleichung der waagerechten Asymptote an.', felder: [{ label: 'y =', soll: c }], tol: 1e-6, tipps: ['Die Asymptote ist die Gerade \\(y = \\) Grenzwert.', 'Welchen Grenzwert hast du im vorigen Schritt bestimmt? Genau diese Zahl steht rechts vom Gleichheitszeichen – kein \\(x\\), keine Funktionsgleichung.'], loesung: `\\(y = ${cTex}\\)`,
        falsch: [
          { werte: [Z.leit.wert / N.leit.wert], hinweis: 'Der Quotient der Leitkoeffizienten gilt nur bei gleichem Grad. Hier wächst der Nenner schneller.' },
          ...(gleich && N.koef(0).wert ? [{ werte: [Z.koef(0).wert / N.koef(0).wert], hinweis: 'Das ist der Quotient der konstanten Glieder. Im Unendlichen zählen nur die höchsten Potenzen.' }] : []),
          ...(gleich ? [{ werte: [Z.leit.wert], hinweis: 'Das ist nur der Leitkoeffizient des Zählers – noch durch den Leitkoeffizienten des Nenners teilen.' }] : []),
        ].filter((x) => Math.abs(x.werte[0] - c) > 1e-6) }),
    ],
  });
  void soll;
  return mitBild(a1, (x) => (Math.abs(N.wert(x)) < 0.04 ? NaN : f(x)), c, 'asym');
}

// Exponentialfunktionen und Zählergrad > Nennergrad
function exponential() {
  const art = wahl(['linexp', 'konst', 'x2ex', 'hoch']);
  let ftex, f, plus, minus, asym, asymTex, tPlus, tMinus;
  if (art === 'linexp') {
    const a = nichtNull(-3, 3), b = zufall(-4, 4);
    ftex = `f(x) = (${new Polynom([b, a]).tex()}) \\cdot e^{-x}`; f = (x) => (a * x + b) * Math.exp(-x);
    plus = '0'; minus = a > 0 ? '-' : '+'; asym = 0; asymTex = 'y = 0';
    tPlus = '\\(e^{-x} \\to 0\\) „gewinnt“ gegen jede Potenz von \\(x\\).'; tMinus = `\\(e^{-x} \\to +\\infty\\), der Faktor \\(${new Polynom([b, a]).tex()}\\) geht gegen \\(${a > 0 ? '-' : '+'}\\infty\\).`;
  } else if (art === 'konst') {
    const c = nichtNull(-4, 4), d = wahl([1, -1, 2, -2, 3]);
    ftex = `f(x) = ${d === 1 ? '' : d === -1 ? '-' : d}e^{x} ${c < 0 ? '-' : '+'} ${Math.abs(c)}`; f = (x) => d * Math.exp(x) + c;
    plus = d > 0 ? '+' : '-'; minus = 'c'; asym = c; asymTex = `y = ${c}`;
    tPlus = `\\(e^x \\to +\\infty\\), Vorzeichen von \\(${d}\\) beachten.`; tMinus = `\\(e^x \\to 0\\), übrig bleibt \\(${c}\\).`;
  } else if (art === 'x2ex') {
    const a = wahl([1, -1, 2, -2, B(1, 2)]), av = B(0).add(a).wert;
    ftex = `f(x) = ${av === 1 ? '' : av === -1 ? '-' : B(0).add(a).tex()}x^2 e^{x}`; f = (x) => av * x * x * Math.exp(x);
    plus = av > 0 ? '+' : '-'; minus = '0'; asym = 0; asymTex = 'y = 0';
    tPlus = 'Beide Faktoren werden groß.'; tMinus = '\\(e^x \\to 0\\) schneller, als \\(x^2\\) wächst.';
  } else {
    const a = nichtNull(-3, 3), b = zufall(-4, 4), c = zufall(1, 4);
    const Z = new Polynom([b, 0, 0, a]), N = new Polynom([c, 0, 1]);
    ftex = `f(x) = \\frac{${Z.tex()}}{${N.tex()}}`; f = (x) => Z.wert(x) / N.wert(x);
    plus = a > 0 ? '+' : '-'; minus = a > 0 ? '-' : '+'; asym = null; asymTex = 'keine';
    tPlus = `Zählergrad 3 > Nennergrad 2: verhält sich wie \\(${a === 1 ? '' : a === -1 ? '-' : a}x\\).`; tMinus = tPlus;
  }
  const cVal = art === 'konst' ? asym : null;
  const opts = optionen(cVal != null ? [{ id: 'c', text: `\\(${cVal}\\)` }] : []);
  const asymOpt = mischen([{ id: 'y0', text: '\\(y = 0\\)' }, ...(cVal != null ? [{ id: 'yc', text: `\\(y = ${cVal}\\)` }] : [{ id: 'y1', text: '\\(y = 1\\)' }]), { id: 'k', text: 'keine waagerechte Asymptote' }]);
  const asymSoll = asym == null ? 'k' : asym === 0 ? 'y0' : 'yc';
  const wort = (id) => ({ '+': '\\(+\\infty\\)', '-': '\\(-\\infty\\)', 0: '\\(0\\)', c: `\\(${cVal}\\)` }[id]);
  const teilTipp = {
    linexp: 'Zwei Faktoren einzeln untersuchen: Wohin geht \\(e^{-x}\\) für \\(x \\to +\\infty\\) und für \\(x \\to -\\infty\\)? Wohin geht der lineare Faktor?',
    konst: `Nur \\(e^{x}\\) verändert sich, die Zahl \\(${cVal}\\) bleibt stehen. Wohin geht \\(e^{x}\\) für \\(x \\to +\\infty\\), wohin für \\(x \\to -\\infty\\)?`,
    x2ex: 'Zwei Faktoren einzeln untersuchen: \\(x^2\\) und \\(e^{x}\\). Bei \\(x \\to -\\infty\\) „kämpfen“ beide gegeneinander – wer gewinnt?',
    hoch: 'Zähler- und Nennergrad vergleichen: Teile Zähler und Nenner durch \\(x^2\\). Was bleibt vom Bruch für große \\(|x|\\) übrig?',
  }[art];
  const asymHinweise = asym == null
    ? { y0: 'Der Bruch geht nicht gegen 0: Der Zählergrad ist größer als der Nennergrad.', y1: 'Ein fester Grenzwert wie 1 entsteht nur bei gleichem Grad. Hier wächst der Zähler schneller – \\(f(x)\\) wird beliebig groß.' }
    : asym === 0
      ? { k: 'Es gibt eine waagerechte Asymptote: Für eine der beiden Richtungen strebt \\(f(x)\\) gegen eine feste Zahl.', y1: 'Die Asymptote liegt dort, wohin \\(f(x)\\) strebt – das ist hier nicht 1.' }
      : { k: 'Für \\(x \\to -\\infty\\) strebt \\(f(x)\\) gegen eine feste Zahl – das ist eine waagerechte Asymptote.', y0: `Der Summand \\(${cVal}\\) verschiebt den Graphen: Die Asymptote ist nicht die \\(x\\)-Achse, sondern der Grenzwert \\(${cVal}\\).` };
  const a1 = folge({
    text: 'Untersuche das Verhalten für \\(x \\to \\pm\\infty\\).', tex: ftex,
    schritte: [
      reihenSchritt({ id: 'lim', titel: 'Grenzverhalten', frage: 'Wohin streben die Funktionswerte?', reihen: [
        { label: '\\(x \\to +\\infty\\)', optionen: opts, soll: plus, hinweis: tPlus },
        { label: '\\(x \\to -\\infty\\)', optionen: opts, soll: minus, hinweis: tMinus },
      ], tipps: ['Große Zahlen einsetzen hilft, z. B. \\(x = 100\\) und \\(x = -100\\). Die Exponentialfunktion wächst schneller als jede Potenz.', teilTipp],
      loesung: `\\(x \\to +\\infty\\): ${tPlus}<br>\\(x \\to -\\infty\\): ${tMinus}` }),
      auswahlSchritt({ id: 'asym', titel: 'Waagerechte Asymptote', frage: 'Welche waagerechte Asymptote hat der Graph?', optionen: asymOpt, soll: asymSoll, hinweise: asymHinweise, tipps: ['Eine waagerechte Asymptote gibt es nur, wenn \\(f(x)\\) für \\(x \\to +\\infty\\) oder \\(x \\to -\\infty\\) gegen eine Zahl strebt.', `Deine Grenzwerte aus Schritt 1: für \\(x \\to +\\infty\\) ${wort(plus)}, für \\(x \\to -\\infty\\) ${wort(minus)}. Ist einer davon eine Zahl, und welche?`], loesung: asymTex === 'keine' ? 'Keine – \\(f(x)\\) geht auf beiden Seiten gegen unendlich.' : `\\(${asymTex}\\)` }),
    ],
  });
  return mitBild(a1, f, asym, 'asym');
}

const VORRAT = { leicht: [ganzrational], mittel: [gebrochen, ganzrational], schwer: [exponential, exponential, gebrochen] };
export const arten = [
  { id: 'ganzrational', titel: 'Ganzrationale Funktionen' },
  { id: 'gebrochen', titel: 'Gebrochenrationale Funktionen' },
  { id: 'exponential', titel: 'Exponentialfunktionen' },
];
const ARTEN = { ganzrational, gebrochen, exponential };
export const neueAufgabe = (stufe, art) => (ARTEN[art] || (art === 'mix' ? wahl(Object.values(ARTEN)) : wahl(VORRAT[stufe] || VORRAT.mittel)))();
void kz;
