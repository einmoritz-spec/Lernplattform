// Trainer: Logarithmen – Werte, Gesetze, einfache Gleichungen

import { wahl, zufall, mischen, dezTex } from '../gemeinsam.js';
import { zahlTeil, teilAufgabe } from '../potenzen/gemeinsam.js';

export const titel = 'Logarithmen';
export const stufen = ['leicht', 'mittel', 'schwer'];

const LEICHT = [
  () => { const b = wahl([2, 3, 5]), k = zufall(2, b === 2 ? 7 : 4); return zahlTeil({ tex: `\\log_{${b}}(${b ** k})`, soll: k, tipps: [`Frage: \\(${b}\\) hoch wie viel ergibt \\(${b ** k}\\)?`], loesung: `\\log_{${b}}(${b ** k}) = ${k}, \\text{ denn } ${b}^{${k}} = ${b ** k}` }); },
  () => { const b = wahl([2, 3, 4]), k = zufall(1, 3); return zahlTeil({ tex: `\\log_{${b}}\\left(\\frac{1}{${b ** k}}\\right)`, soll: -k, tipps: ['Ein Bruch \\(\\frac{1}{b^k}\\) ist \\(b^{-k}\\).'], loesung: `\\log_{${b}}\\left(\\frac{1}{${b ** k}}\\right) = ${-k}`, falsch: [{ wert: k, hinweis: '\\(\\frac{1}{b^k} = b^{-k}\\) – das Vorzeichen fehlt.' }] }); },
  () => { const k = zufall(-3, 5); const arg = 10 ** k; return zahlTeil({ tex: `\\lg(${arg < 1 ? String(arg).replace('.', '{,}') : arg})`, soll: k, tipps: ['\\(\\lg\\) ist der Logarithmus zur Basis 10.'], loesung: `\\lg(${arg < 1 ? String(arg).replace('.', '{,}') : arg}) = ${k}` }); },
  () => { const k = zufall(2, 6); return zahlTeil({ tex: `\\ln\\left(e^{${k}}\\right)`, soll: k, tipps: ['\\(\\ln\\) und \\(e^x\\) heben sich auf.'], loesung: `\\ln(e^{${k}}) = ${k}` }); },
  () => { const b = wahl([2, 3, 4, 9]); return zahlTeil({ tex: `\\log_{${b}}(\\sqrt{${b}})`, soll: 0.5, tipps: ['\\(\\sqrt{b} = b^{\\frac{1}{2}}\\)'], loesung: `\\log_{${b}}(\\sqrt{${b}}) = \\frac{1}{2}` }); },
  () => { const b = wahl([2, 5, 7, 10]); return zahlTeil({ tex: `\\log_{${b}}(1)`, soll: 0, tipps: ['Jede Zahl hoch 0 ist 1.'], loesung: `\\log_{${b}}(1) = 0` }); },
];

const MITTEL = [
  () => { const [x, y] = wahl([[4, 25], [2, 50], [5, 20], [8, 125]]); const s = Math.log10(x * y); return zahlTeil({ tex: `\\lg ${x} + \\lg ${y}`, soll: s, tipps: ['\\(\\lg a + \\lg b = \\lg(a \\cdot b)\\)'], loesung: `\\lg(${x} \\cdot ${y}) = \\lg ${x * y} = ${s}` }); },
  () => { const k = zufall(2, 4), m = wahl([3, 5, 7]); return zahlTeil({ tex: `\\log_2 ${m * 2 ** k} - \\log_2 ${m}`, soll: k, tipps: ['\\(\\log a - \\log b = \\log\\frac{a}{b}\\)'], loesung: `\\log_2 \\frac{${m * 2 ** k}}{${m}} = \\log_2 ${2 ** k} = ${k}` }); },
  () => { const b = wahl([2, 3]), k = zufall(2, 3), n = zufall(3, 6); return zahlTeil({ tex: `\\log_{${b}}\\left(${b ** k}^{${n}}\\right)`, soll: k * n, tipps: ['\\(\\log(a^n) = n \\cdot \\log a\\)'], loesung: `${n} \\cdot \\log_{${b}} ${b ** k} = ${n} \\cdot ${k} = ${k * n}`, falsch: [{ wert: k + n, hinweis: 'Der Exponent wird zum Faktor – multiplizieren.' }] }); },
  () => zahlTeil({ tex: '2 \\lg 5 + \\lg 4', soll: 2, tipps: ['Erst \\(2 \\lg 5 = \\lg 25\\), dann zusammenfassen.'], loesung: '\\lg 25 + \\lg 4 = \\lg 100 = 2' }),
  () => { const a = wahl([3, 5, 6, 7, 10, 20]), b = wahl([2, 3]); const s = Math.log(a) / Math.log(b); return zahlTeil({ tex: `\\log_{${b}}(${a})`, soll: s, runden: true, tipps: ['Basiswechsel: \\(\\log_b a = \\frac{\\ln a}{\\ln b}\\)'], loesung: `\\frac{\\ln ${a}}{\\ln ${b}} \\approx ${dezTex(s, 2)}` }); },
  () => { const k = zufall(2, 4); return zahlTeil({ tex: `\\ln\\left(\\sqrt[${k}]{e}\\right)`, soll: 1 / k, runden: true, tipps: ['\\(\\sqrt[k]{e} = e^{\\frac{1}{k}}\\)'], loesung: `\\frac{1}{${k}} \\approx ${dezTex(1 / k, 2)}` }); },
];

const SCHWER = [
  () => { const b = wahl([2, 3]), k = zufall(3, 6); return zahlTeil({ tex: `\\log_{${b}}(x) = ${k} \\Rightarrow x`, soll: b ** k, tipps: ['Definition: \\(\\log_b x = k \\Leftrightarrow x = b^k\\)'], loesung: `x = ${b}^{${k}} = ${b ** k}` }); },
  () => { const k = zufall(1, 3), c = zufall(1, 9); return zahlTeil({ tex: `\\lg(x + ${c}) = ${k} \\Rightarrow x`, soll: 10 ** k - c, tipps: [`\\(x + ${c} = 10^{${k}}\\)`], loesung: `x = 10^{${k}} - ${c} = ${10 ** k - c}` }); },
  () => { const k = zufall(2, 4), c = wahl([2, 3, 5]); return zahlTeil({ tex: `${c} \\cdot \\ln(x) = ${c * k} \\Rightarrow x`, soll: Math.exp(k), runden: true, tipps: ['Erst durch die Zahl teilen, dann \\(e\\) hoch.'], loesung: `x = e^{${k}} \\approx ${dezTex(Math.exp(k), 2)}` }); },
  () => { const b = wahl([2, 3]); const k = zufall(2, 4); return zahlTeil({ tex: `\\log_{${b}}(x) + \\log_{${b}}(${b}) = ${k + 1} \\Rightarrow x`, soll: b ** k, tipps: [`\\(\\log_{${b}} ${b} = 1\\)`], loesung: `\\log_{${b}} x = ${k} \\Rightarrow x = ${b ** k}` }); },
  () => { const k = zufall(2, 4); return zahlTeil({ tex: `\\log_x(${2 ** k}) = ${k} \\Rightarrow x`, soll: 2, tipps: [`\\(x^{${k}} = ${2 ** k}\\)`], loesung: `x^{${k}} = ${2 ** k} \\Rightarrow x = 2` }); },
];

export function neueAufgabe(stufe) {
  const vorrat = stufe === 'leicht' ? LEICHT : stufe === 'mittel' ? MITTEL : SCHWER;
  const teile = mischen(vorrat).slice(0, 4).map((g) => g());
  return teilAufgabe(stufe === 'schwer' ? 'Löse die Gleichungen (gerundet auf zwei Nachkommastellen, wo nötig).' : 'Berechne ohne Taschenrechner – außer beim Runden.', teile);
}
