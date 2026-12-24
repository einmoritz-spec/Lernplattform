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
// leicht: zwei Summanden, sortiert; mittel: mehrere Summanden; schwer: Produktform, erst ausmultiplizieren
function ganzrational(stufe) {
  if (stufe === 'schwer') return produktform();
  const leicht = stufe === 'leicht';
  const n = zufall(2, leicht ? 4 : 6), a = leicht ? wahl([1, -1, 2, -2, 3]) : wahl([2, -2, 3, -3, B(1, 2), B(-1, 2), B(-1, 4), -5]);
  const k = Array.from({ length: n + 1 }, (_, i) => (i === n ? a : 0));
  if (leicht) k[zufall(0, n - 1)] = nichtNull(-9, 9);
  else {
    k[0] = zufall(-8, 8);
    for (let i = 1; i < n; i++) k[i] = Math.random() < 0.5 ? nichtNull(-9, 9) : 0;
    if (k.slice(1, n).every((x) => x === 0)) k[n - 1] = nichtNull(-9, 9);
  }
  const p = new Polynom(k), av = p.leit.wert;
  const glied = (i) => new Polynom(k.map((c, j) => (j === i ? c : 0))).tex();
  const terme = k.map((c, i) => i).filter((i) => B(0).add(k[i]).wert !== 0);
  // mittel: Summanden ungeordnet, damit nicht einfach der erste gewählt wird
  const reihe = leicht ? [...terme].reverse() : mischen(terme);
  const ftex = reihe.map((i, j) => { const t = glied(i); return j === 0 ? t : t.startsWith('-') ? `- ${t.slice(1)}` : `+ ${t}`; }).join(' ');
  const plus = av > 0 ? '+' : '-', minus = (av > 0) === (n % 2 === 0) ? '+' : '-';
  const a1 = folge({
    text: 'Untersuche das Verhalten der Funktion für \\(x \\to \\pm\\infty\\).', tex: `f(x) = ${ftex}`,
    schritte: [
      auswahlSchritt({ id: 'leit', titel: 'Entscheidender Summand', frage: 'Welcher Summand bestimmt das Verhalten für sehr große \\(|x|\\)?', optionen: mischen(terme.map((i) => ({ id: `t${i}`, text: `\\(${glied(i)}\\)` }))), soll: `t${n}`,
        tipps: ['Für große \\(|x|\\) wächst die höchste Potenz am stärksten – der Summand mit dem größten Exponenten gewinnt.', `Die Exponenten von \\(x\\) in den Summanden sind ${terme.join(', ')}. Nicht der größte Koeffizient entscheidet, sondern der größte Exponent.`], loesung: `\\(${glied(n)}\\) (höchste Potenz)`,
        hinweise: Object.fromEntries(terme.filter((i) => i !== n).map((i) => [`t${i}`, i === 0 ? 'Die Konstante bleibt gleich – sie spielt im Unendlichen keine Rolle.' : 'Nicht der größte Koeffizient zählt, sondern der größte Exponent: Eine höhere Potenz wächst für große \\(|x|\\) immer schneller.'])) }),
      grenzSchritt({ leit: glied(n), grad: n, av, plus, minus }),
    ],
  });
  return mitBild(a1, (x) => p.wert(x), null, '');
}

function grenzSchritt({ leit, grad, av, plus, minus }) {
  const vz = av > 0 ? 'positiv' : 'negativ';
  return reihenSchritt({ id: 'lim', titel: 'Grenzverhalten', frage: 'Wohin streben die Funktionswerte?', reihen: [
    { label: '\\(x \\to +\\infty\\)', optionen: optionen(), soll: plus, hinweis: `Für \\(x \\to +\\infty\\) zählt nur das Vorzeichen des Leitkoeffizienten: Er ist ${vz}.` },
    { label: '\\(x \\to -\\infty\\)', optionen: optionen(), soll: minus, hinweis: `\\(x^{${grad}}\\) ist für negative \\(x\\) ${grad % 2 ? 'negativ' : 'positiv'}. Verrechne das mit dem Vorzeichen des Leitkoeffizienten.` },
  ], tipps: [`Nur \\(${leit}\\) betrachten: Grad ${grad} ist ${grad % 2 ? 'ungerade' : 'gerade'}, der Leitkoeffizient ${vz}.`, `Setze im Kopf \\(x = 100\\) und \\(x = -100\\) in \\(${leit}\\) ein: Welches Vorzeichen hat das Ergebnis jeweils?`],
  loesung: `\\(\\lim\\limits_{x \\to +\\infty} f(x) = ${plus}\\infty,\\quad \\lim\\limits_{x \\to -\\infty} f(x) = ${minus}\\infty\\)` });
}

function produktform() {
  const c = wahl([1, -1, 2, -2, -3]), m = zufall(1, 3), j = wahl([1, 2]), d = nichtNull(-6, 6), e = nichtNull(-6, 6);
  const art = wahl(['minus', 'zwei']);
  // c·x^m·(d − x^j)   bzw.   (d − x^j)(c·x^m + e)
  const vorn = `${c === 1 ? '' : c === -1 ? '-' : c}${m === 1 ? 'x' : `x^{${m}}`}`;
  const xj = j === 1 ? 'x' : 'x^{2}';
  const klam = `\\left(${d} - ${xj}\\right)`;
  const ftex = art === 'minus' ? `${vorn} \\cdot ${klam}` : `${klam}\\left(${vorn} ${e < 0 ? '-' : '+'} ${Math.abs(e)}\\right)`;
  const grad = m + j, lk = -c;
  const f = art === 'minus' ? (x) => c * x ** m * (d - x ** j) : (x) => (d - x ** j) * (c * x ** m + e);
  const mono = (k, n) => new Polynom([...Array(n).fill(0), k]).tex();
  const leit = mono(lk, grad);
  const falsche = [...new Set([mono(c, grad), mono(c, m), mono(-1, j), mono(c * d, m), mono(lk, m * j)])].filter((t) => t !== leit).slice(0, 3);
  const opts = mischen([{ id: 'ok', text: `\\(${leit}\\)` }, ...falsche.map((t, i) => ({ id: `f${i}`, text: `\\(${t}\\)` }))]);
  const plus = lk > 0 ? '+' : '-', minus = (lk > 0) === (grad % 2 === 0) ? '+' : '-';
  const a1 = folge({
    text: 'Untersuche das Verhalten für \\(x \\to \\pm\\infty\\). Du musst nicht vollständig ausmultiplizieren.', tex: `f(x) = ${ftex}`,
    schritte: [
      auswahlSchritt({ id: 'leit', titel: 'Höchster Summand', frage: 'Welcher Summand mit der höchsten Potenz entsteht beim Ausmultiplizieren?', optionen: opts, soll: 'ok',
        tipps: ['Die höchste Potenz entsteht, wenn du aus jeder Klammer den Summanden mit dem größten Exponenten nimmst.', `Multipliziere \\(-${xj}\\) aus der ersten Klammer mit \\(${vorn}\\). Achte auf Vorzeichen und addiere die Exponenten.`],
        loesung: `\\(-${xj} \\cdot ${c < 0 ? `\\left(${vorn}\\right)` : vorn} = ${leit}\\)`,
        hinweise: Object.fromEntries(falsche.map((t, i) => [`f${i}`, 'Prüfe Vorzeichen und Exponent: Beim Multiplizieren von Potenzen werden die Exponenten addiert.'])) }),
      grenzSchritt({ leit, grad, av: lk, plus, minus }),
    ],
  });
  return mitBild(a1, f, null, '');
}

// gebrochenrationale Funktion mit Zählergrad ≤ Nennergrad
// leicht: linearer Nenner x + d; mittel: Grade bis 2; schwer: Parameter rückwärts oder Zählergrad > Nennergrad
function gebrochen(stufe) {
  if (stufe === 'schwer') return wahl([asymParameter, asymParameter, schief])();
  const leicht = stufe === 'leicht';
  const m = leicht ? wahl([0, 1, 1]) : wahl([0, 1, 2, 2]), kk = leicht ? 1 : m === 2 ? 2 : wahl([Math.max(m, 1), 2]);
  let N, Z;
  do {
    N = kk === 2 ? new Polynom([zufall(1, 4), 0, wahl([1, 2, 4])]) : new Polynom([leicht ? nichtNull(-5, 5) : zufall(-3, 3), leicht ? 1 : wahl([2, 3, 4])]);
    Z = new Polynom(m === 0 ? [nichtNull(-6, 6)] : m === 1 ? [zufall(-4, 4), nichtNull(-6, 6)] : [zufall(-3, 3), zufall(-3, 3), nichtNull(-6, 6)]);
  } while (m === 1 && kk === 1 && Math.abs(Z.koef(0).wert * N.leit.wert - Z.leit.wert * N.koef(0).wert) < 1e-9);
  const gleich = m === kk, c = gleich ? Z.leit.wert / N.leit.wert : 0, cTex = gleich ? bruchTex(Z.leit.wert, N.leit.wert) : '0';
  const f = (x) => Z.wert(x) / N.wert(x), ftex = `\\frac{${Z.tex()}}{${N.tex()}}`;
  const ext = gleich && c !== 0 ? [{ id: 'c', text: `\\(${cTex}\\)` }, ...(N.koef(0).wert && Z.koef(0).wert && Math.abs(Z.koef(0).wert / N.koef(0).wert - c) > 1e-9 ? [{ id: 'd', text: `\\(${bruchTex(Z.koef(0).wert, N.koef(0).wert)}\\)` }] : [])] : [];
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
  return mitBild(a1, (x) => (Math.abs(N.wert(x)) < 0.04 ? NaN : f(x)), c, 'asym');
}

// rückwärts: Parameter so wählen, dass eine vorgegebene Asymptote entsteht
function asymParameter() {
  const n = wahl([2, 3, 4, 5, -2, -3]), ziel = wahl([2, -2, 3, -3, B(1, 2), B(-1, 2), B(3, 2), 4]);
  const zb = B(0).add(ziel), a0 = zb.mul(n);
  const b = nichtNull(-6, 6), d = zufall(1, 7), e = nichtNull(-5, 5);
  const Z = `a x^2 ${b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}x`;
  const N = new Polynom([d, e, n]);
  const c = zb.wert, zt = zb.tex();
  const a1 = folge({
    text: `Bestimme \\(a\\) so, dass der Graph die waagerechte Asymptote \\(y = ${zt}\\) hat.`, tex: `f(x) = \\frac{${Z}}{${N.tex()}}`,
    schritte: [
      auswahlSchritt({ id: 'grad', titel: 'Grade vergleichen', frage: 'Welcher Fall liegt für \\(a \\ne 0\\) vor?', optionen: [{ id: 'k', text: 'Zählergrad < Nennergrad' }, { id: 'g', text: 'Zählergrad = Nennergrad' }, { id: 'h', text: 'Zählergrad > Nennergrad' }], soll: 'g',
        tipps: ['Grad = höchster Exponent von \\(x\\).', 'Vergleiche den größten Exponenten oben mit dem größten unten.'], loesung: 'Zählergrad 2, Nennergrad 2' }),
      zahlSchritt({ id: 'a', titel: 'Parameter', frage: 'Für welches \\(a\\) ist der Grenzwert der gewünschte?', felder: [{ label: 'a =', soll: a0.wert }], tol: 1e-6,
        tipps: ['Bei gleichen Graden ist der Grenzwert der Quotient der Leitkoeffizienten.', `Stelle die Gleichung \\(\\frac{a}{${n}} = ${zt}\\) auf und löse nach \\(a\\).`],
        loesung: `\\(\\frac{a}{${n}} = ${zt} \\Rightarrow a = ${a0.tex()}\\)`,
        falsch: [{ werte: [c], hinweis: `Der Grenzwert ist nicht \\(a\\) selbst, sondern \\(a\\) geteilt durch den Leitkoeffizienten \\(${n}\\) des Nenners.` }, { werte: [c / n], hinweis: `Aus \\(\\frac{a}{${n}} = ${zt}\\) folgt: mit \\(${n}\\) multiplizieren, nicht teilen.` }, { werte: [c * d], hinweis: 'Im Unendlichen zählen die höchsten Potenzen, nicht die Zahlen ohne \\(x\\).' }].filter((x) => Math.abs(x.werte[0] - a0.wert) > 1e-6) }),
    ],
  });
  const f = (x) => (Math.abs(N.wert(x)) < 0.05 ? NaN : (a0.wert * x * x + b * x) / N.wert(x));
  return mitBild(a1, f, c, 'a');
}

// Zählergrad > Nennergrad: keine waagerechte Asymptote
function schief() {
  const a = nichtNull(-3, 3), b = zufall(-4, 4), c = zufall(1, 4);
  const Z = new Polynom([b, 0, 0, a]), N = new Polynom([c, 0, 1]);
  const plus = a > 0 ? '+' : '-', minus = a > 0 ? '-' : '+';
  const lin = a === 1 ? 'x' : a === -1 ? '-x' : `${a}x`;
  const a1 = folge({
    text: 'Untersuche das Verhalten für \\(x \\to \\pm\\infty\\).', tex: `f(x) = \\frac{${Z.tex()}}{${N.tex()}}`,
    schritte: [
      auswahlSchritt({ id: 'grad', titel: 'Grade vergleichen', frage: 'Vergleiche Zählergrad und Nennergrad.', optionen: [{ id: 'k', text: 'Zählergrad < Nennergrad' }, { id: 'g', text: 'Zählergrad = Nennergrad' }, { id: 'h', text: 'Zählergrad > Nennergrad' }], soll: 'h',
        tipps: ['Grad = höchster Exponent von \\(x\\).', 'Vergleiche den größten Exponenten im Zähler mit dem größten im Nenner.'], loesung: 'Zählergrad 3, Nennergrad 2' }),
      reihenSchritt({ id: 'lim', titel: 'Grenzverhalten', frage: 'Wohin streben die Funktionswerte?', reihen: [
        { label: '\\(x \\to +\\infty\\)', optionen: optionen(), soll: plus, hinweis: `Für große \\(|x|\\) verhält sich \\(f\\) wie \\(${lin}\\).` },
        { label: '\\(x \\to -\\infty\\)', optionen: optionen(), soll: minus, hinweis: `Setze eine große negative Zahl in \\(${lin}\\) ein und prüfe das Vorzeichen.` },
      ], tipps: ['Teile den höchsten Summanden des Zählers durch den höchsten Summanden des Nenners.', `\\(\\frac{${new Polynom([0, 0, 0, a]).tex()}}{x^2} = ${lin}\\)`],
      loesung: `\\(f\\) verhält sich wie \\(${lin}\\): \\(\\lim\\limits_{x \\to +\\infty} f(x) = ${plus}\\infty,\\; \\lim\\limits_{x \\to -\\infty} f(x) = ${minus}\\infty\\)` }),
    ],
  });
  return mitBild(a1, (x) => Z.wert(x) / N.wert(x), null, '');
}

// Exponentialfunktionen
// leicht: c·e^{±x} + d; mittel: linearer oder quadratischer Faktor; schwer: zusätzlich verschoben
function exponential(stufe) {
  const E = '\\mathrm{e}';
  const fk = (v) => (v === 1 ? '' : v === -1 ? '-' : String(v));
  const pm = (v) => (v < 0 ? `- ${-v}` : `+ ${v}`);
  const eh = (s) => (s > 0 ? `${E}^{x}` : `${E}^{-x}`);
  const s = wahl([1, -1]); // Vorzeichen im Exponenten
  const vz = (v) => (v > 0 ? '+' : '-');
  let art, ftex, f, plus, minus, asym, tWachs, tKlein, teilTipp;
  if (stufe === 'leicht') {
    art = 'konst';
    const c = nichtNull(-5, 5), d = wahl([1, -1, 2, -2, 3]);
    asym = c; ftex = `f(x) = ${fk(d)}${eh(s)} ${pm(c)}`; f = (x) => d * Math.exp(s * x) + c;
    const unb = d > 0 ? '+' : '-';
    [plus, minus] = s > 0 ? [unb, 'c'] : ['c', unb];
    tWachs = `\\(${eh(s)} \\to +\\infty\\), der Faktor \\(${d}\\) bestimmt das Vorzeichen.`; tKlein = `\\(${eh(s)} \\to 0\\), übrig bleibt \\(${c}\\).`;
    teilTipp = `Nur \\(${eh(s)}\\) verändert sich, die Zahl \\(${c}\\) bleibt stehen. In welcher Richtung geht \\(${eh(s)}\\) gegen 0, in welcher wird es riesig?`;
  } else {
    const quadr = Math.random() < 0.5;
    const a = nichtNull(-3, 3), b = nichtNull(-6, 6);
    const d = stufe === 'schwer' ? nichtNull(-5, 5) : 0;
    // Faktor p(x) = a·x + b bzw. a·x² + b
    const P = quadr ? new Polynom([b, 0, a]) : new Polynom([b, a]);
    art = 'prod'; asym = d;
    ftex = stufe === 'schwer' && Math.random() < 0.5
      ? `f(x) = ${d} + (${P.tex()}) \\cdot ${eh(s)}`
      : `f(x) = (${P.tex()}) \\cdot ${eh(s)}${d ? ` ${pm(d)}` : ''}`;
    f = (x) => P.wert(x) * Math.exp(s * x) + d;
    // Richtung, in der die e-Funktion wächst: x → s·∞
    const unb = quadr ? vz(a) : vz(a * s);
    const klein = d ? 'c' : '0';
    [plus, minus] = s > 0 ? [unb, klein] : [klein, unb];
    tWachs = `\\(${eh(s)} \\to +\\infty\\) und \\(${P.tex()} \\to ${unb}\\infty\\): Das Produkt geht gegen \\(${unb}\\infty\\).`;
    tKlein = `\\(${eh(s)} \\to 0\\) schneller, als \\(|${P.tex()}|\\) wächst: Das Produkt geht gegen \\(0\\)${d ? `, übrig bleibt \\(${d}\\)` : ''}.`;
    teilTipp = `Untersuche beide Faktoren einzeln: \\(${P.tex()}\\) und \\(${eh(s)}\\). Geht die e-Funktion gegen 0, „gewinnt“ sie gegen jede Potenz.`;
  }
  const tPlus = s > 0 ? tWachs : tKlein, tMinus = s > 0 ? tKlein : tWachs;
  const hatC = plus === 'c' || minus === 'c';
  const opts = optionen(hatC ? [{ id: 'c', text: `\\(${asym}\\)` }] : []);
  const asymOpt = mischen([{ id: 'y0', text: '\\(y = 0\\)' }, ...(asym ? [{ id: 'yc', text: `\\(y = ${asym}\\)` }] : [{ id: 'y1', text: '\\(y = 1\\)' }]), { id: 'k', text: 'keine waagerechte Asymptote' }]);
  const asymSoll = asym === 0 ? 'y0' : 'yc';
  const wort = (id) => ({ '+': '\\(+\\infty\\)', '-': '\\(-\\infty\\)', 0: '\\(0\\)', c: `\\(${asym}\\)` }[id]);
  const asymHinweise = asym === 0
    ? { k: 'Es gibt eine waagerechte Asymptote: Für eine der beiden Richtungen strebt \\(f(x)\\) gegen eine feste Zahl.', y1: 'Die Asymptote liegt dort, wohin \\(f(x)\\) strebt – das ist hier nicht 1.' }
    : { k: 'In einer Richtung strebt \\(f(x)\\) gegen eine feste Zahl – das ist eine waagerechte Asymptote.', y0: `Der Summand \\(${asym}\\) verschiebt den Graphen: Die Asymptote ist nicht die \\(x\\)-Achse.` };
  const a1 = folge({
    text: 'Untersuche das Verhalten für \\(x \\to \\pm\\infty\\).', tex: ftex,
    schritte: [
      reihenSchritt({ id: 'lim', titel: 'Grenzverhalten', frage: 'Wohin streben die Funktionswerte?', reihen: [
        { label: '\\(x \\to +\\infty\\)', optionen: opts, soll: plus, hinweis: tPlus },
        { label: '\\(x \\to -\\infty\\)', optionen: opts, soll: minus, hinweis: tMinus },
      ], tipps: ['Große Zahlen einsetzen hilft, z. B. \\(x = 100\\) und \\(x = -100\\). Die Exponentialfunktion wächst schneller als jede Potenz.', teilTipp],
      loesung: `\\(x \\to +\\infty\\): ${tPlus}<br>\\(x \\to -\\infty\\): ${tMinus}` }),
      auswahlSchritt({ id: 'asym', titel: 'Waagerechte Asymptote', frage: 'Welche waagerechte Asymptote hat der Graph?', optionen: asymOpt, soll: asymSoll, hinweise: asymHinweise, tipps: ['Eine waagerechte Asymptote gibt es, wenn \\(f(x)\\) für \\(x \\to +\\infty\\) oder \\(x \\to -\\infty\\) gegen eine Zahl strebt.', `Deine Grenzwerte: für \\(x \\to +\\infty\\) ${wort(plus)}, für \\(x \\to -\\infty\\) ${wort(minus)}. Ist einer davon eine Zahl, und welche?`], loesung: `\\(y = ${asym}\\)` }),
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
export const neueAufgabe = (stufe, art) => (ARTEN[art] || (art === 'mix' ? wahl(Object.values(ARTEN)) : wahl(VORRAT[stufe] || VORRAT.mittel)))(stufe || 'mittel');
