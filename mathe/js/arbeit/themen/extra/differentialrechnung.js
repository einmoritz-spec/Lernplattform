// Klassenarbeit Differentialrechnung: weitere Aufgabentypen
import { zahl, auswahl, aufgabe, wahl, zufall, nz, mischen, reihen, wahrfalsch } from '../../gemeinsam.js';
const T = 'differentialrechnung';
const ter = (a, n) => `${a === 1 ? '' : a === -1 ? '-' : a}x${n === 1 ? '' : `^${n}`}`;

function wf() {
  const pool = [
    { text: 'Es gilt \\((x^n)\' = n \\cdot x^{n-1}\\).', wahr: true },
    { text: 'Die Ableitung einer konstanten Funktion ist 1.', wahr: false, grund: 'Sie ist 0.' },
    { text: 'An einer Extremstelle mit waagerechter Tangente ist \\(f\'(x) = 0\\).', wahr: true },
    { text: 'Es gilt \\((\\sin x)\' = -\\cos x\\).', wahr: false, grund: 'Es gilt \\((\\sin x)\' = \\cos x\\).' },
    { text: 'Es gilt \\((e^x)\' = e^x\\).', wahr: true },
    { text: 'Ist \\(f\'(x) > 0\\) auf einem Intervall, so fällt der Graph dort.', wahr: false, grund: 'Der Graph steigt dort.' },
    { text: 'Die Ableitung von \\(f(x) = 5x\\) ist \\(f\'(x) = 5\\).', wahr: true },
  ];
  return aufgabe({ text: 'Entscheide jeweils, ob die Aussage wahr oder falsch ist.', teile: [wahrfalsch('Ordne jeder Aussage zu.', mischen(pool).slice(0, 4))] });
}
function fehler() {
  const a = nz(2, 5), n = wahl([2, 3, 4]), b = nz(-5, 5), c = nz(2, 9), fz = wahl([1, 2, 3]);
  const lA = fz === 1 ? `(${ter(a, n)})' = ${ter(a * n, n)}` : `(${ter(a, n)})' = ${ter(a * n, n - 1)}`;
  const lB = fz === 2 ? `(${ter(b, 1)})' = ${ter(b, 1)}` : `(${ter(b, 1)})' = ${b}`;
  const lC = fz === 3 ? `(${c})' = ${c}` : `(${c})' = 0`;
  const x0 = 2, w = a * n * x0 ** (n - 1) + b;
  return aufgabe({
    text: `Für \\(f(x) = ${ter(a, n)} ${b < 0 ? '-' : '+'} ${ter(Math.abs(b), 1)} + ${c}\\) leitet Emil Term für Term ab. Genau eine Zeile ist falsch.`, tex: [lA, lB, lC],
    teile: [
      auswahl('Welche Zeile ist falsch?', ['Die erste Zeile', 'Die zweite Zeile', 'Die dritte Zeile'], fz - 1, { mischen: false, p: 1, afb: 2, loesung: ['Der Exponent muss um 1 sinken.', 'Die Ableitung von \\(bx\\) ist \\(b\\).', 'Die Ableitung einer Konstanten ist 0.'][fz - 1] }),
      zahl(`Berechne \\(f'(${x0})\\).`, [{ label: `f'(${x0}) =`, soll: w }], { p: 2, afb: 2, loesung: `\\(f'(x) = ${ter(a * n, n - 1)} ${b < 0 ? '-' : '+'} ${Math.abs(b)}\\), also \\(f'(${x0}) = ${w}\\)` }),
    ],
  });
}
function begruenden() {
  return aufgabe({ text: 'Für \\(f(x) = x^3\\) gilt \\(f\'(0) = 0\\), trotzdem hat der Graph bei \\(x = 0\\) keinen Extrempunkt.', teile: [auswahl('Welche Begründung passt?', [
    'Die Ableitung \\(f\'(x) = 3x^2\\) wechselt bei \\(x = 0\\) ihr Vorzeichen nicht.', 'Weil \\(f(0) = 0\\) ist.', 'Weil \\(x^3\\) eine ungerade Zahl enthält.', 'Weil die Ableitung dort nicht existiert.'], 0, { p: 2, afb: 3, loesung: 'Ohne Vorzeichenwechsel von \\(f\'\\) liegt ein Sattelpunkt vor.' })] });
}
function zuordnen() {
  const a = nz(2, 5), b = nz(2, 5), c = nz(2, 6);
  const F = mischen([[`${a}x^2`, `${2 * a}x`], [`${b}x^3`, `${3 * b}x^2`], [`${c}x`, `${c}`]]);
  const opt = mischen(F.map((f, i) => ({ id: String(i), text: `\\(${f[1]}\\)` })));
  return aufgabe({ text: 'Ordne jeder Funktion ihre Ableitung zu.', teile: [reihen('Welche Ableitung gehört zur Funktion?', F.map((f, i) => ({ label: `${i + 1}. \\(f(x) = ${f[0]}\\)`, soll: String(i) })), opt, { afb: 1, loesung: F.map((f, i) => `${i + 1}. ${f[1]}`).join('<br>') })] });
}
void zufall;
export const bausteine = [
  { id: `${T}:wahrfalsch`, typ: 'wahrfalsch', afb: 2, pt: 4, erzeuge: wf },
  { id: `${T}:fehler`, typ: 'fehler', afb: [2, 2], pt: 3, erzeuge: fehler },
  { id: `${T}:begruenden`, typ: 'begruenden', afb: 3, pt: 2, erzeuge: begruenden },
  { id: `${T}:zuordnen`, typ: 'zuordnen', afb: 1, pt: 3, erzeuge: zuordnen },
];
