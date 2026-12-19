// Trainer: Logarithmen – Werte, Gesetze, einfache Gleichungen

import { wahl, zufall, mischen, dezTex } from '../gemeinsam.js';
import { zahlTeil, teilAufgabe, felderTeil, als, artTeile } from '../potenzen/gemeinsam.js';

export const titel = 'Logarithmen';
export const stufen = ['leicht', 'mittel', 'schwer'];

const LEICHT = [
  als('definition', () => { const b = wahl([2, 3, 5]), k = zufall(2, b === 2 ? 7 : 4); return zahlTeil({ tex: `\\log_{${b}}(${b ** k})`, soll: k, tipps: [`Frage: \\(${b}\\) hoch wie viel ergibt \\(${b ** k}\\)?`], loesung: `\\log_{${b}}(${b ** k}) = ${k}, \\text{ denn } ${b}^{${k}} = ${b ** k}` }); }),
  als('definition', () => { const b = wahl([2, 3, 4]), k = zufall(1, 3); return zahlTeil({ tex: `\\log_{${b}}\\left(\\frac{1}{${b ** k}}\\right)`, soll: -k, tipps: ['Ein Bruch \\(\\frac{1}{b^k}\\) ist \\(b^{-k}\\).'], loesung: `\\log_{${b}}\\left(\\frac{1}{${b ** k}}\\right) = ${-k}`, falsch: [{ wert: k, hinweis: '\\(\\frac{1}{b^k} = b^{-k}\\) – das Vorzeichen fehlt.' }] }); }),
  als('definition', () => { const k = zufall(-3, 5); const arg = 10 ** k; return zahlTeil({ tex: `\\lg(${arg < 1 ? String(arg).replace('.', '{,}') : arg})`, soll: k, tipps: ['\\(\\lg\\) ist der Logarithmus zur Basis 10.'], loesung: `\\lg(${arg < 1 ? String(arg).replace('.', '{,}') : arg}) = ${k}` }); }),
  als('definition', () => { const k = zufall(2, 6); return zahlTeil({ tex: `\\ln\\left(e^{${k}}\\right)`, soll: k, tipps: ['\\(\\ln\\) und \\(e^x\\) heben sich auf.'], loesung: `\\ln(e^{${k}}) = ${k}` }); }),
  als('definition', () => { const b = wahl([2, 3, 4, 9]); return zahlTeil({ tex: `\\log_{${b}}(\\sqrt{${b}})`, soll: 0.5, tipps: ['\\(\\sqrt{b} = b^{\\frac{1}{2}}\\)'], loesung: `\\log_{${b}}(\\sqrt{${b}}) = \\frac{1}{2}` }); }),
  als('definition', () => { const b = wahl([2, 5, 7, 10]); return zahlTeil({ tex: `\\log_{${b}}(1)`, soll: 0, tipps: ['Jede Zahl hoch 0 ist 1.'], loesung: `\\log_{${b}}(1) = 0` }); }),
];

const EXTRA = {
  leicht: [
    als('umschreiben', () => { const b = wahl([2, 3, 5, 10]), k = zufall(2, b === 2 ? 6 : 3); return felderTeil({ titel: 'Als Logarithmus', frage: `Schreibe \\(${b}^{${k}} = ${b ** k}\\) in Logarithmenschreibweise \\(\\log_b(a) = c\\).`, felder: [{ label: 'b =', soll: b }, { label: 'a =', soll: b ** k }, { label: 'c =', soll: k }], tipps: ['Der Logarithmus fragt nach dem Exponenten: \\(\\log_{\\text{Basis}}(\\text{Ergebnis}) = \\text{Exponent}\\).'], loesung: `\\(\\log_{${b}}(${b ** k}) = ${k}\\)`, falsch: [{ werte: [b, k, b ** k], hinweis: 'Der Exponent steht rechts vom Gleichheitszeichen, das Ergebnis der Potenz in der Klammer.' }] }); }),
    als('umschreiben', () => { const b = wahl([2, 3, 4, 5]), k = zufall(2, 4); return felderTeil({ titel: 'Als Potenz', frage: `Schreibe \\(\\log_{${b}}(${b ** k}) = ${k}\\) als Potenz \\(b^c = a\\).`, felder: [{ label: 'b =', soll: b }, { label: 'c =', soll: k }, { label: 'a =', soll: b ** k }], tipps: ['\\(\\log_b(a) = c\\) bedeutet \\(b^c = a\\).'], loesung: `\\(${b}^{${k}} = ${b ** k}\\)` }); }),
    als('tr', () => { const a = wahl([2, 3, 5, 7, 20, 50, 500]); return zahlTeil({ tex: `\\lg ${a}`, soll: Math.log10(a), runden: true, tipps: ['Mit der Taste \\(\\log\\) bzw. \\(\\lg\\) des Taschenrechners.'], loesung: `\\lg ${a} \\approx ${dezTex(Math.log10(a), 2)}` }); }),
  ],
  mittel: [
    als('umschreiben', () => { const n = wahl([2, 3, 4]), b = zufall(2, n === 2 ? 9 : 4); return felderTeil({ titel: 'Wurzel als Potenz', frage: `Schreibe \\(\\sqrt[${n}]{${b ** n}} = ${b}\\) als Potenz mit gebrochenem Exponenten \\(a^{\\frac{1}{n}} = b\\).`.replace('\\sqrt[2]', '\\sqrt'), felder: [{ label: 'a =', soll: b ** n }, { label: 'n =', soll: n }, { label: 'b =', soll: b }], tipps: ['\\(\\sqrt[n]{a} = a^{\\frac{1}{n}}\\)'], loesung: `\\(${b ** n}^{\\frac{1}{${n}}} = ${b}\\)` }); }),
    als('umschreiben', () => { const n = wahl([2, 3]), b = zufall(2, 5); return felderTeil({ titel: 'Drei Schreibweisen', frage: `Es gilt \\(${b}^{${n}} = ${b ** n}\\). Ergänze: \\(\\sqrt[${n}]{${b ** n}} = x\\) und \\(\\log_{${b}}(${b ** n}) = y\\).`.replace('\\sqrt[2]', '\\sqrt'), felder: [{ label: 'x =', soll: b }, { label: 'y =', soll: n }], tipps: ['Die Wurzel fragt nach der Basis, der Logarithmus nach dem Exponenten.'], loesung: `\\(x = ${b},\\ y = ${n}\\)`, falsch: [{ werte: [n, b], hinweis: 'Vertauscht: Die Wurzel liefert die Basis, der Logarithmus den Exponenten.' }] }); }),
    als('tr', () => { const b = wahl([2, 3, 5, 7]), a = wahl([3, 5, 10, 30, 100].filter((x) => x !== b)); const s = Math.log(a) / Math.log(b); return zahlTeil({ tex: `\\log_{${b}}(${a})`, soll: s, runden: true, tipps: ['\\(\\log_b a = \\frac{\\lg a}{\\lg b}\\) – oder mit \\(\\ln\\).'], loesung: `\\frac{\\lg ${a}}{\\lg ${b}} \\approx ${dezTex(s, 2)}`, falsch: [{ wert: Math.log(b) / Math.log(a), hinweis: 'Zähler und Nenner vertauscht: \\(\\frac{\\lg a}{\\lg b}\\).' }] }); }),
  ],
  schwer: [
    als('gesetze', () => { const b = wahl([2, 3]), k = zufall(2, 3), m = wahl([2, 5, 7]); return zahlTeil({ tex: `\\log_{${b}}(${m * b ** k}) - \\log_{${b}}(${m})`, soll: k, tipps: ['\\(\\log a - \\log b = \\log\\frac{a}{b}\\)'], loesung: `\\log_{${b}} ${b ** k} = ${k}` }); }),
    als('gesetze', () => { const k = zufall(2, 6); return zahlTeil({ tex: `\\tfrac{1}{2} \\lg ${10 ** (2 * Math.min(k, 3))}`, soll: Math.min(k, 3), tipps: ['Erst den Logarithmus, dann halbieren – oder \\(\\frac{1}{2}\\lg a = \\lg\\sqrt{a}\\).'], loesung: `\\tfrac{1}{2} \\cdot ${2 * Math.min(k, 3)} = ${Math.min(k, 3)}` }); }),
    als('tr', () => { const a = wahl([1.5, 2, 3, 4]), c = wahl([0.2, 0.5]); return zahlTeil({ tex: `\\ln(${String(a).replace('.', '{,}')}) + \\lg(${String(c).replace('.', '{,}')})`, soll: Math.log(a) + Math.log10(c), runden: true, tipps: ['\\(\\ln\\) zur Basis \\(e\\), \\(\\lg\\) zur Basis 10 – beide getrennt eintippen.'], loesung: `\\approx ${dezTex(Math.log(a) + Math.log10(c), 2)}` }); }),
  ],
};

const MITTEL = [
  als('gesetze', () => { const [x, y] = wahl([[4, 25], [2, 50], [5, 20], [8, 125]]); const s = Math.log10(x * y); return zahlTeil({ tex: `\\lg ${x} + \\lg ${y}`, soll: s, tipps: ['\\(\\lg a + \\lg b = \\lg(a \\cdot b)\\)'], loesung: `\\lg(${x} \\cdot ${y}) = \\lg ${x * y} = ${s}` }); }),
  als('gesetze', () => { const k = zufall(2, 4), m = wahl([3, 5, 7]); return zahlTeil({ tex: `\\log_2 ${m * 2 ** k} - \\log_2 ${m}`, soll: k, tipps: ['\\(\\log a - \\log b = \\log\\frac{a}{b}\\)'], loesung: `\\log_2 \\frac{${m * 2 ** k}}{${m}} = \\log_2 ${2 ** k} = ${k}` }); }),
  als('gesetze', () => { const b = wahl([2, 3]), k = zufall(2, 3), n = zufall(3, 6); return zahlTeil({ tex: `\\log_{${b}}\\left(${b ** k}^{${n}}\\right)`, soll: k * n, tipps: ['\\(\\log(a^n) = n \\cdot \\log a\\)'], loesung: `${n} \\cdot \\log_{${b}} ${b ** k} = ${n} \\cdot ${k} = ${k * n}`, falsch: [{ wert: k + n, hinweis: 'Der Exponent wird zum Faktor – multiplizieren.' }] }); }),
  als('gesetze', () => zahlTeil({ tex: '2 \\lg 5 + \\lg 4', soll: 2, tipps: ['Erst \\(2 \\lg 5 = \\lg 25\\), dann zusammenfassen.'], loesung: '\\lg 25 + \\lg 4 = \\lg 100 = 2' })),
  als('tr', () => { const b = wahl([2, 3]), a = wahl([5, 6, 7, 10, 20, b === 2 ? 3 : 2]); const s = Math.log(a) / Math.log(b); return zahlTeil({ tex: `\\log_{${b}}(${a})`, soll: s, runden: true, tipps: ['Basiswechsel: \\(\\log_b a = \\frac{\\ln a}{\\ln b}\\)'], loesung: `\\frac{\\ln ${a}}{\\ln ${b}} \\approx ${dezTex(s, 2)}` }); }),
  als('definition', () => { const k = zufall(2, 4); return zahlTeil({ tex: `\\ln\\left(\\sqrt[${k}]{e}\\right)`, soll: 1 / k, runden: true, tipps: ['\\(\\sqrt[k]{e} = e^{\\frac{1}{k}}\\)'], loesung: `\\frac{1}{${k}} \\approx ${dezTex(1 / k, 2)}` }); }),
];

const SCHWER = [
  als('gleichung', () => { const b = wahl([2, 3]), k = zufall(3, 6); return zahlTeil({ tex: `\\log_{${b}}(x) = ${k} \\Rightarrow x`, soll: b ** k, tipps: ['Definition: \\(\\log_b x = k \\Leftrightarrow x = b^k\\)'], loesung: `x = ${b}^{${k}} = ${b ** k}` }); }),
  als('gleichung', () => { const k = zufall(1, 3), c = zufall(1, 9); return zahlTeil({ tex: `\\lg(x + ${c}) = ${k} \\Rightarrow x`, soll: 10 ** k - c, tipps: [`\\(x + ${c} = 10^{${k}}\\)`], loesung: `x = 10^{${k}} - ${c} = ${10 ** k - c}` }); }),
  als('gleichung', () => { const k = zufall(2, 4), c = wahl([2, 3, 5]); return zahlTeil({ tex: `${c} \\cdot \\ln(x) = ${c * k} \\Rightarrow x`, soll: Math.exp(k), runden: true, tipps: ['Erst durch die Zahl teilen, dann \\(e\\) hoch.'], loesung: `x = e^{${k}} \\approx ${dezTex(Math.exp(k), 2)}` }); }),
  als('gleichung', () => { const b = wahl([2, 3]); const k = zufall(2, 4); return zahlTeil({ tex: `\\log_{${b}}(x) + \\log_{${b}}(${b}) = ${k + 1} \\Rightarrow x`, soll: b ** k, tipps: [`\\(\\log_{${b}} ${b} = 1\\)`], loesung: `\\log_{${b}} x = ${k} \\Rightarrow x = ${b ** k}` }); }),
  als('gleichung', () => { const k = zufall(2, 4); return zahlTeil({ tex: `\\log_x(${2 ** k}) = ${k} \\Rightarrow x`, soll: 2, tipps: [`\\(x^{${k}} = ${2 ** k}\\)`], loesung: `x^{${k}} = ${2 ** k} \\Rightarrow x = 2` }); }),
];

export const arten = [
  { id: 'definition', titel: 'Logarithmen ohne Taschenrechner' },
  { id: 'umschreiben', titel: 'Potenz, Wurzel und Logarithmus umschreiben' },
  { id: 'gesetze', titel: 'Logarithmengesetze' },
  { id: 'tr', titel: 'Mit dem Taschenrechner (Basiswechsel)' },
  { id: 'gleichung', titel: 'Einfache Logarithmusgleichungen' },
];
const TEXT = { definition: 'Berechne ohne Taschenrechner.', umschreiben: 'Wechsle die Schreibweise.', gesetze: 'Berechne mit den Logarithmengesetzen.', tr: 'Berechne mit dem Taschenrechner (auf zwei Nachkommastellen).', gleichung: 'Löse die Gleichungen (gerundet auf zwei Nachkommastellen, wo nötig).' };

export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(arten).id;
  if (art) return teilAufgabe(TEXT[art], artTeile({ leicht: [...LEICHT, ...EXTRA.leicht], mittel: [...MITTEL, ...EXTRA.mittel], schwer: [...SCHWER, ...EXTRA.schwer] }, stufe, art));
  const vorrat = stufe === 'leicht' ? LEICHT : stufe === 'mittel' ? MITTEL : SCHWER;
  const teile = mischen(vorrat).slice(0, 4).map((g) => g());
  return teilAufgabe(stufe === 'schwer' ? 'Löse die Gleichungen (gerundet auf zwei Nachkommastellen, wo nötig).' : 'Berechne ohne Taschenrechner – außer beim Runden.', teile);
}
