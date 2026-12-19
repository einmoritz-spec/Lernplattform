// Trainer: n-te Wurzeln, Nenner rational machen, Heron-Verfahren
import { wahl, zufall, mischen, artZweig } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Wurzeln: n-te Wurzel, Nenner rational, Heron';
export const stufen = ['leicht', 'mittel', 'schwer'];
const r4 = (v) => Math.round(v * 1e4) / 1e4;
const dez = (v) => String(r4(v)).replace('.', '{,}');

const pot = (v, e) => (e === 1 ? v : `${v}^{${e}}`);

export const arten = [
  { id: 'nwurzel', titel: 'n-te Wurzeln und Potenzen' },
  { id: 'rational', titel: 'Nenner rational machen' },
  { id: 'heron', titel: 'Heron-Verfahren' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { nwurzel: 'leicht', rational: 'mittel', heron: 'schwer' }, stufe));
  if (stufe === 'leicht') {
    const [n, b] = wahl([[3, 2], [3, 3], [3, 4], [3, 5], [4, 2], [4, 3], [5, 2], [3, 10], [6, 2], [3, 6], [3, 7], [3, 8], [3, 9], [4, 4], [4, 5], [4, 10], [5, 3], [6, 3], [5, 10], [4, 6]]), a = b ** n;
    const [z, m] = wahl([[2, 3], [3, 4], [1, 5], [2, 5], [3, 2], [1, 2], [1, 3], [5, 2], [2, 7], [3, 5], [4, 3], [5, 3], [1, 4], [7, 2]]), v = wahl(['x', 'x', 'a', 't', 'z']);
    return folge({ text: 'Rechne ohne Taschenrechner.', tex: `\\sqrt[${n}]{${a}}`, schritte: [
      zahlSchritt({ id: 'w', titel: `${n}-te Wurzel`, frage: `Welche Zahl hoch \\(${n}\\) ergibt \\(${a}\\)?`, felder: [{ label: `\\sqrt[${n}]{${a}} =`, soll: b }], tipps: [`Probiere: \\(2^${n}\\), \\(3^${n}\\), …`], loesung: `\\(${b}^${n} = ${a}\\), also \\(\\sqrt[${n}]{${a}} = ${b}\\)` }),
      zahlSchritt({ id: 'p', titel: 'Als Potenz schreiben', frage: `Schreibe \\(\\sqrt${m === 2 ? '' : `[${m}]`}{${pot(v, z)}}\\) als Potenz \\(${v}^{r}\\). Wie groß ist \\(r\\)?`, felder: [{ label: 'r =', soll: z / m, tol: 0.001 }], tipps: ['\\(\\sqrt[n]{x^m} = x^{\\frac{m}{n}}\\) – Bruch eingeben, z. B. 2/3.'], loesung: `\\(r = \\frac{${z}}{${m}}\\)` }),
    ] });
  }
  if (stufe === 'mittel') {
    const b = wahl([2, 3, 5, 6, 7]), k = zufall(2, 5), a = k * b;
    const m = wahl([2, 3, 5, 7]), n = wahl([1, 2, 3].filter((x) => x * x !== m)), c = m - n * n;
    const opts = mischen([`\\sqrt{${m}} - ${n}`, `\\sqrt{${m}} + ${n}`, `\\sqrt{${m}}`, `${n}`]).map((t) => ({ id: t, text: `\\(${t}\\)` }));
    return folge({ text: 'Mache den Nenner rational.', tex: `\\frac{${a}}{\\sqrt{${b}}},\\qquad \\frac{1}{\\sqrt{${m}} + ${n}}`, schritte: [
      zahlSchritt({ id: 'a', titel: 'Mit der Wurzel erweitern', frage: `\\(\\frac{${a}}{\\sqrt{${b}}} = k\\sqrt{${b}}\\). Wie groß ist \\(k\\)?`, felder: [{ label: 'k =', soll: k }], tipps: [`Mit \\(\\sqrt{${b}}\\) erweitern: \\(\\frac{${a}\\sqrt{${b}}}{${b}}\\), dann kürzen.`], loesung: `\\(\\frac{${a}\\sqrt{${b}}}{${b}} = ${k}\\sqrt{${b}}\\)` }),
      auswahlSchritt({ id: 'e', titel: 'Dritte binomische Formel', frage: `Womit erweiterst du \\(\\frac{1}{\\sqrt{${m}} + ${n}}\\)?`, optionen: opts, soll: `\\sqrt{${m}} - ${n}`, tipps: ['\\((a + b)(a - b) = a^2 - b^2\\) – dann verschwindet die Wurzel im Nenner.'], loesung: `\\(\\sqrt{${m}} - ${n}\\)` }),
      zahlSchritt({ id: 'n', titel: 'Neuer Nenner', frage: 'Welcher Nenner entsteht?', felder: [{ label: 'Nenner =', soll: c }], tipps: [`\\((\\sqrt{${m}})^2 - ${n}^2\\)`], loesung: `\\(${m} - ${n * n} = ${c}\\)` }),
    ] });
  }
  const a = wahl([2, 3, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15, 17, 18, 19, 20, 21, 22, 23, 24, 26, 27, 28, 29, 30, 40, 50]);
  // Startwert: ganze Zahl unter oder über der Wurzel (beides sinnvoll), nie 0
  const w0 = Math.floor(Math.sqrt(a)), x0 = wahl([w0, w0 + 1].filter((x) => x >= 1));
  const x1 = (x0 + a / x0) / 2, x2 = (x1 + a / x1) / 2;
  return folge({ text: `Nähere \\(\\sqrt{${a}}\\) mit dem Heron-Verfahren an.`, tex: `x_{n+1} = \\frac{1}{2}\\left(x_n + \\frac{${a}}{x_n}\\right),\\quad x_0 = ${x0}`, schritte: [
    zahlSchritt({ id: 'x1', titel: 'Erster Schritt', frage: 'Berechne \\(x_1\\) (auf 4 Nachkommastellen).', felder: [{ label: 'x_1 =', soll: r4(x1), tol: 0.0006 }], tipps: [`\\(x_1 = \\frac{1}{2}\\left(${x0} + \\frac{${a}}{${x0}}\\right)\\)`], loesung: `\\(x_1 = ${dez(x1)}\\)` }),
    zahlSchritt({ id: 'x2', titel: 'Zweiter Schritt', frage: 'Berechne \\(x_2\\) (auf 4 Nachkommastellen).', felder: [{ label: 'x_2 =', soll: r4(x2), tol: 0.0006 }], tipps: ['Setze \\(x_1\\) in die Formel ein.'], loesung: `\\(x_2 = ${dez(x2)}\\) (genau: \\(\\sqrt{${a}} \\approx ${dez(Math.sqrt(a))}\\))` }),
  ] });
}
