// Trainer: n-te Wurzeln, Nenner rational machen, Heron-Verfahren
import { wahl, zufall, mischen } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Wurzeln: n-te Wurzel, Nenner rational, Heron';
export const stufen = ['leicht', 'mittel', 'schwer'];
const r4 = (v) => Math.round(v * 1e4) / 1e4;
const dez = (v) => String(r4(v)).replace('.', '{,}');
const pot = (v, e) => (e === 1 ? v : `${v}^{${e}}`);
const wz = (n, t) => (n === 2 ? `\\sqrt{${t}}` : `\\sqrt[${n}]{${t}}`);
const zs = (o) => zahlSchritt({ tol: 6e-5, ...o });
const BRUCH = 'Gib einen Bruch oder eine Dezimalzahl ein.';

export const arten = [
  { id: 'nwurzel', titel: 'n-te Wurzeln und Potenzen' },
  { id: 'rational', titel: 'Nenner rational machen' },
  { id: 'heron', titel: 'Heron-Verfahren' },
];

const WURZELN = [[3, 2], [3, 3], [3, 4], [3, 5], [4, 2], [4, 3], [5, 2], [3, 10], [6, 2], [3, 6], [4, 4], [4, 5], [4, 10], [5, 3]];

function nwurzel(stufe) {
  if (stufe === 'leicht') {
    const [n, b] = wahl(WURZELN), a = b ** n;
    const [z, m] = wahl([[2, 3], [3, 4], [1, 5], [2, 5], [3, 2], [1, 2], [1, 3], [5, 2], [2, 7], [3, 5], [4, 3], [5, 3], [1, 4], [7, 2]]), v = wahl(['x', 'a', 't', 'z']);
    const aT = a >= 10000 ? String(a).replace(/\B(?=(\d{3})+$)/g, '\\,') : String(a);
    return folge({ text: 'Rechne ohne Taschenrechner.', tex: `\\sqrt[${n}]{${aT}}`, schritte: [
      zs({ id: 'w', titel: `${n}-te Wurzel`, frage: `Welche positive Zahl hoch \\(${n}\\) ergibt \\(${aT}\\)?`, felder: [{ label: `\\sqrt[${n}]{${aT}} =`, soll: b }], tipps: [`Probiere kleine Zahlen: \\(2^{${n}}\\), \\(3^{${n}}\\), …`], loesung: `\\(${b}^{${n}} = ${aT}\\), also \\(\\sqrt[${n}]{${aT}} = ${b}\\)` }),
      zs({ id: 'p', titel: 'Als Potenz schreiben', frage: `Schreibe \\(${wz(m, pot(v, z))}\\) als Potenz \\(${v}^{r}\\). Wie groß ist \\(r\\)? Gib \\(r\\) als Bruch ein.`, felder: [{ label: 'r =', soll: z / m }], tipps: ['\\(\\sqrt[n]{x^m} = x^{\\frac{m}{n}}\\)', 'Der Wurzelexponent steht im Nenner.'], loesung: `\\(${wz(m, pot(v, z))} = ${v}^{\\frac{${z}}{${m}}}\\), also \\(r = \\frac{${z}}{${m}}\\)`, falsch: [{ werte: [m / z], hinweis: 'Zähler und Nenner vertauscht: Der Wurzelexponent kommt in den Nenner.' }] }),
    ] });
  }
  if (stufe === 'mittel') {
    const n = wahl([3, 3, 4]), p = zufall(1, n === 3 ? 3 : 2), q = wahl((n === 3 ? [4, 5, 10] : [4, 5]).filter((x) => x > p && !(p === 2 && x % 2 === 0)));
    const [b, wn, k] = wahl([[2, 3, 2], [3, 3, 2], [4, 3, 2], [5, 3, 2], [2, 4, 3], [3, 4, 3], [2, 5, 2], [2, 5, 3], [2, 5, 4], [3, 2, 3], [4, 2, 3], [5, 2, 3], [10, 3, 2]]);
    const a = b ** wn;
    return folge({ text: 'Rechne ohne Taschenrechner.', tex: `\\sqrt[${n}]{\\frac{${p ** n}}{${q ** n}}},\\qquad ${a}^{\\frac{${k}}{${wn}}}`, schritte: [
      zs({ id: 'b', titel: 'Wurzel aus einem Bruch', frage: `Berechne \\(\\sqrt[${n}]{\\frac{${p ** n}}{${q ** n}}}\\). ${BRUCH}`, felder: [{ label: 'x =', soll: p / q }], tipps: ['Ziehe die Wurzel aus Zähler und Nenner einzeln.', `\\(\\sqrt[${n}]{${p ** n}} = ?\\) und \\(\\sqrt[${n}]{${q ** n}} = ?\\)`], loesung: `\\(\\frac{\\sqrt[${n}]{${p ** n}}}{\\sqrt[${n}]{${q ** n}}} = \\frac{${p}}{${q}}\\)` }),
      zs({ id: 'h', titel: 'Gebrochener Exponent', frage: `Berechne \\(${a}^{\\frac{${k}}{${wn}}}\\).`, felder: [{ label: 'y =', soll: b ** k }], tipps: ['Erst die Wurzel ziehen, dann potenzieren.', `\\(${a}^{\\frac{${k}}{${wn}}} = \\left(${wz(wn, a)}\\right)^{${k}}\\)`], loesung: `\\(\\left(${wz(wn, a)}\\right)^{${k}} = ${b}^{${k}} = ${b ** k}\\)`, falsch: [{ werte: [(a * k) / wn], hinweis: 'Der Exponent ist kein Faktor. Ziehe zuerst die Wurzel aus der Basis.' }] }),
    ] });
  }
  const [b, wn, k] = wahl([[2, 4, 3], [3, 4, 3], [2, 3, 2], [3, 3, 2], [5, 2, 3], [2, 5, 3], [4, 3, 2], [3, 2, 3], [2, 5, 2], [5, 3, 2]]);
  const a = b ** wn, i = wahl([2, 3]), j = wahl([2, 3]), e = zufall(1, 5), r = e / (i * j);
  return folge({ text: 'Vereinfache ohne Taschenrechner.', tex: `${a}^{-\\frac{${k}}{${wn}}},\\qquad ${wz(i, wz(j, pot('x', e)))}`, schritte: [
    zs({ id: 'n', titel: 'Negativer gebrochener Exponent', frage: `Berechne \\(${a}^{-\\frac{${k}}{${wn}}}\\) als Bruch.`, felder: [{ label: 'y =', soll: 1 / b ** k }], tipps: ['Minus im Exponenten heißt Kehrwert.', `Berechne erst \\(\\left(${wz(wn, a)}\\right)^{${k}}\\).`], loesung: `\\(\\frac{1}{\\left(${wz(wn, a)}\\right)^{${k}}} = \\frac{1}{${b}^{${k}}} = \\frac{1}{${b ** k}}\\)`, falsch: [{ werte: [-(b ** k)], hinweis: 'Ein negativer Exponent macht das Ergebnis nicht negativ, sondern bildet den Kehrwert.' }] }),
    zs({ id: 'v', titel: 'Wurzel aus einer Wurzel', frage: `Schreibe \\(${wz(i, wz(j, pot('x', e)))}\\) als \\(x^{r}\\) (\\(x > 0\\)). Gib \\(r\\) als Bruch ein.`, felder: [{ label: 'r =', soll: r }], tipps: ['Arbeite von innen nach außen.', `Innen steht \\(x^{\\frac{${e}}{${j}}}\\). Daraus wird noch die Wurzel gezogen.`], loesung: `\\(\\left(x^{\\frac{${e}}{${j}}}\\right)^{\\frac{1}{${i}}} = x^{\\frac{${e}}{${i * j}}}\\)`, falsch: [{ werte: [e / (i + j)], hinweis: 'Potenz einer Potenz: Exponenten multiplizieren, nicht die Wurzelexponenten addieren.' }] }),
  ] });
}

function rational(stufe) {
  if (stufe === 'leicht') {
    const b = wahl([2, 3, 5, 6, 7, 10, 11]), k = zufall(2, 6), a = k * b, c = wahl([2, 3, 5, 7, 11, 13].filter((x) => x !== b));
    return folge({ text: 'Mache den Nenner rational.', tex: `\\frac{${a}}{\\sqrt{${b}}},\\qquad \\frac{1}{\\sqrt{${c}}}`, schritte: [
      zs({ id: 'a', titel: 'Mit der Wurzel erweitern', frage: `\\(\\frac{${a}}{\\sqrt{${b}}} = k\\sqrt{${b}}\\). Wie groß ist \\(k\\)?`, felder: [{ label: 'k =', soll: k }], tipps: [`Erweitere mit \\(\\sqrt{${b}}\\).`, `\\(\\frac{${a}\\sqrt{${b}}}{${b}}\\), dann kürzen.`], loesung: `\\(\\frac{${a}\\sqrt{${b}}}{${b}} = ${k}\\sqrt{${b}}\\)` }),
      zs({ id: 'n', titel: 'Neuer Nenner', frage: `\\(\\frac{1}{\\sqrt{${c}}} = \\frac{\\sqrt{${c}}}{N}\\). Wie groß ist \\(N\\)?`, felder: [{ label: 'N =', soll: c }], tipps: [`\\(\\sqrt{${c}} \\cdot \\sqrt{${c}} = ?\\)`], loesung: `\\(\\frac{1 \\cdot \\sqrt{${c}}}{\\sqrt{${c}} \\cdot \\sqrt{${c}}} = \\frac{\\sqrt{${c}}}{${c}}\\)` }),
    ] });
  }
  if (stufe === 'mittel') {
    const m = wahl([2, 3, 5, 7, 11]), n = wahl([1, 2, 3].filter((x) => x * x !== m)), c = m - n * n;
    const plus = Math.random() < 0.5, z1 = plus ? '+' : '-', z2 = plus ? '-' : '+';
    const soll = `\\sqrt{${m}} ${z2} ${n}`;
    const opts = mischen([`\\sqrt{${m}} - ${n}`, `\\sqrt{${m}} + ${n}`, `\\sqrt{${m}}`, `${n}`]).map((t) => ({ id: t, text: `\\(${t}\\)` }));
    return folge({ text: 'Mache den Nenner rational.', tex: `\\frac{1}{\\sqrt{${m}} ${z1} ${n}}`, schritte: [
      auswahlSchritt({ id: 'e', titel: 'Dritte binomische Formel', frage: 'Womit erweiterst du den Bruch?', optionen: opts, soll, tipps: ['\\((a + b)(a - b) = a^2 - b^2\\). Dann verschwindet die Wurzel im Nenner.'], loesung: `Mit \\(${soll}\\) erweitern.` }),
      zs({ id: 'n', titel: 'Neuer Nenner', frage: 'Welcher Nenner entsteht?', felder: [{ label: 'Nenner =', soll: c }], tipps: [`\\((\\sqrt{${m}})^2 - ${n}^2\\)`], loesung: `\\((\\sqrt{${m}} ${z1} ${n})(\\sqrt{${m}} ${z2} ${n}) = ${m} - ${n * n} = ${c}\\)` }),
    ] });
  }
  const [m, n] = wahl([[5, 3], [7, 3], [7, 5], [5, 2], [6, 2], [10, 7], [11, 7], [13, 11], [3, 2], [11, 6], [7, 2], [10, 6]]), d = m - n, k = zufall(2, 5), a = k * d;
  const richtig = `\\sqrt{${m}} + \\sqrt{${n}}`;
  const opts = mischen([richtig, `\\sqrt{${m}} - \\sqrt{${n}}`, `\\sqrt{${m}}`, `\\sqrt{${m * n}}`]).map((t) => ({ id: t, text: `\\(${t}\\)` }));
  return folge({ text: 'Mache den Nenner rational und kürze.', tex: `\\frac{${a}}{\\sqrt{${m}} - \\sqrt{${n}}}`, schritte: [
    auswahlSchritt({ id: 'e', titel: 'Erweitern', frage: 'Womit erweiterst du den Bruch?', optionen: opts, soll: richtig, tipps: ['Nutze die dritte binomische Formel.'], loesung: `Mit \\(${richtig}\\) erweitern.` }),
    zs({ id: 'n', titel: 'Neuer Nenner', frage: 'Welcher Nenner entsteht?', felder: [{ label: 'Nenner =', soll: d }], tipps: ['\\((\\sqrt{a})^2 - (\\sqrt{b})^2 = a - b\\)'], loesung: `\\(${m} - ${n} = ${d}\\)` }),
    zs({ id: 'k', titel: 'Kürzen', frage: `Der Term ist \\(k \\cdot (${richtig})\\). Wie groß ist \\(k\\)?`, felder: [{ label: 'k =', soll: k }], tipps: [`Teile \\(${a}\\) durch den neuen Nenner.`], loesung: `\\(\\frac{${a}(${richtig})}{${d}} = ${k}(${richtig})\\)` }),
  ] });
}

const RADIKANDEN = [2, 3, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15, 17, 18, 19, 20, 21, 22, 23, 24, 26, 27, 28, 29, 30, 40, 50];
const R4 = ' Runde auf vier Nachkommastellen.';
function heron(stufe) {
  const formel = (a) => `x_{n+1} = \\frac{1}{2}\\left(x_n + \\frac{${a}}{x_n}\\right)`;
  const hx = (x, a) => (x + a / x) / 2;
  const schritt = (i, a, xv, x, label) => zs({ id: `x${i}`, titel: label, frage: `Berechne \\(x_${i}\\).${R4}`, felder: [{ label: `x_${i} \\approx`, soll: r4(x) }], tol: 0.0006, tipps: [i === 1 ? `\\(x_1 = \\frac{1}{2}\\left(${dez(xv)} + \\frac{${a}}{${dez(xv)}}\\right)\\)` : `Setze \\(x_${i - 1}\\) in die Formel ein.`], loesung: `\\(x_${i} = \\frac{1}{2}\\left(${dez(xv)} + \\frac{${a}}{${dez(xv)}}\\right) \\approx ${dez(x)}\\)` });
  if (stufe === 'leicht') {
    const [a, x0] = wahl([[12, 3], [12, 4], [10, 2], [10, 4], [20, 4], [20, 5], [30, 5], [30, 6], [18, 3], [42, 6], [56, 7], [8, 2], [24, 4], [24, 6], [40, 5], [40, 8], [15, 3], [6, 2], [6, 3], [45, 5]]);
    const y0 = a / x0, x1 = hx(x0, a);
    return folge({ text: `Ein Rechteck hat den Flächeninhalt \\(${a}\\). Mit dem Heron-Verfahren wird es schrittweise zum Quadrat. Eine Seite ist anfangs \\(x_0 = ${x0}\\).`, tex: formel(a), schritte: [
      zs({ id: 'y', titel: 'Zweite Seite', frage: 'Wie lang ist die andere Seite?', felder: [{ label: 'y_0 =', soll: y0 }], tipps: [`\\(${x0} \\cdot y_0 = ${a}\\)`], loesung: `\\(y_0 = ${a} : ${x0} = ${dez(y0)}\\)` }),
      zs({ id: 'x1', titel: 'Neue Seite', frage: 'Die neue Seite \\(x_1\\) ist der Mittelwert beider Seiten.', felder: [{ label: 'x_1 =', soll: x1 }], tipps: ['Addiere beide Seiten und halbiere.'], loesung: `\\(x_1 = \\frac{${x0} + ${dez(y0)}}{2} = ${dez(x1)}\\)` }),
    ] });
  }
  if (stufe === 'mittel') {
    const a = wahl(RADIKANDEN), w0 = Math.floor(Math.sqrt(a)), x0 = wahl([w0, w0 + 1]);
    const x1 = hx(x0, a), x2 = hx(x1, a);
    return folge({ text: `Nähere \\(\\sqrt{${a}}\\) mit dem Heron-Verfahren an.`, tex: `${formel(a)},\\quad x_0 = ${x0}`, schritte: [schritt(1, a, x0, x1, 'Erster Schritt'), schritt(2, a, x1, x2, 'Zweiter Schritt')] });
  }
  // rückwärts: aus x0 und x1 auf den Radikanden schließen, dann weiterrechnen
  const x0 = wahl([2, 4, 5, 8]), a = wahl([5, 7, 11, 12, 13, 17, 21, 23, 27, 31, 37, 43, 47, 52, 61].filter((v) => Math.abs(v - x0 * x0) > 1));
  const x1 = hx(x0, a), x2 = hx(x1, a), x3 = hx(x2, a);
  return folge({ text: `Beim Heron-Verfahren wird aus dem Startwert \\(x_0 = ${x0}\\) der nächste Wert \\(x_1 = ${dez(x1)}\\).`, tex: 'x_{1} = \\frac{1}{2}\\left(x_0 + \\frac{a}{x_0}\\right)', schritte: [
    zs({ id: 'a', titel: 'Welche Wurzel?', frage: 'Von welcher Zahl \\(a\\) wird die Wurzel angenähert?', felder: [{ label: 'a =', soll: a }], tipps: ['Stelle die Formel nach \\(a\\) um.', `\\(a = (2 x_1 - x_0) \\cdot x_0\\)`], loesung: `\\(a = (2 \\cdot ${dez(x1)} - ${x0}) \\cdot ${x0} = ${a}\\)` }),
    schritt(2, a, x1, x2, 'Nächster Schritt'),
    schritt(3, a, x2, x3, 'Noch ein Schritt'),
  ] });
}

export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(arten).id;
  if (!art) art = { leicht: 'nwurzel', mittel: 'rational', schwer: 'heron' }[stufe];
  return { nwurzel, rational, heron }[art](stufe);
}
