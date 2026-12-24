import { wahl, zufall } from '../../gemeinsam.js';
import { bauePaket } from './_fabrik.js';
const T = 'potenzen-und-logarithmen';
export const bausteine = bauePaket(T, {
  wfPool: () => [
    { text: 'Es gilt \\(a^m \\cdot a^n = a^{m+n}\\).', wahr: true },
    { text: 'Es gilt \\(a^m \\cdot a^n = a^{m \\cdot n}\\).', wahr: false, grund: 'Die Exponenten werden addiert.' },
    { text: 'Es gilt \\(a^0 = 1\\) für \\(a \\neq 0\\).', wahr: true },
    { text: 'Es gilt \\(\\log_2 8 = 4\\).', wahr: false, grund: 'Es ist \\(\\log_2 8 = 3\\).' },
    { text: 'Es gilt \\(\\log_{10} 1000 = 3\\).', wahr: true },
    { text: 'Es gilt \\(2^{-3} = -8\\).', wahr: false, grund: 'Es ist \\(2^{-3} = \\frac{1}{8}\\).' },
    { text: 'Es gilt \\(\\log_a(x \\cdot y) = \\log_a x + \\log_a y\\).', wahr: true },
  ],
  fehlerSpez: () => { const b = wahl([2, 3]), m = zufall(2, 4), n = zufall(m === 2 ? 3 : 2, 4), fz = wahl([0, 1]);
    // fz 0: Exponenten multipliziert (Zeile 1); fz 1: Potenz falsch ausgerechnet (Zeile 2)
    const z = [`${b}^{${m}} \\cdot ${b}^{${n}} = ${b}^{${fz === 0 ? m * n : m + n}}`, fz === 0 ? `= ${b ** (m * n)}` : `= ${b} \\cdot ${m + n} = ${b * (m + n)}`];
    return { text: `Lisa berechnet \\(${b}^{${m}} \\cdot ${b}^{${n}}\\) mit einem Fehler.`, zeilen: z, fz, erkl: fz === 0 ? 'Beim Multiplizieren gleicher Basen werden die Exponenten addiert.' : 'Eine Potenz ist kein Produkt aus Basis und Exponent.', frage2: 'Wie groß ist der Wert richtig?', soll: b ** (m + n), loes2: `\\(${b}^{${m + n}} = ${b ** (m + n)}\\)` }; },
  begr: () => ({ text: 'Tom behauptet: \\(2^3 \\cdot 2^4 = 4^7\\).', frage: 'Warum stimmt das nicht?', optionen: ['Gleiche Basen bleiben beim Multiplizieren erhalten, nur die Exponenten werden addiert: \\(2^7\\).', 'Weil 4 größer als 2 ist.', 'Weil man Exponenten multiplizieren muss.', 'Es stimmt doch.'], loesung: '\\(2^3 \\cdot 2^4 = 2^7 = 128\\)' }),
  zuord: () => ({ text: 'Ordne jedem Logarithmus seinen Wert zu.', optionen: ['\\(2\\)', '\\(3\\)', '\\(4\\)'], paare: [['\\(\\log_2 4\\)', 0], ['\\(\\log_3 27\\)', 1], ['\\(\\log_2 16\\)', 2]], afb: 2 }),
});
