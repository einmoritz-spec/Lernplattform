// Trainer: Logarithmen – Werte, Gesetze, einfache Gleichungen

import { wahl, zufall, mischen, dezTex } from '../gemeinsam.js';
import { termTeil } from '../potenzen/gemeinsam.js';
import { zahlTeil, teilAufgabe, felderTeil, als, artTeile } from '../potenzen/gemeinsam.js';

export const titel = 'Logarithmen';
export const stufen = ['leicht', 'mittel', 'schwer'];

// „… ⇒ x“-Teilaufgaben: Gleichung als Frage zeigen, im Feld nur „x =“, in der Lösung kein doppeltes „x = x =“
function sauber(t) {
  const m = t.tex && String(t.tex).match(/^([\s\S]*) \\Rightarrow ([xt])$/);
  if (!m || t.frage) return t;
  const [, gl, v] = m;
  t.frage = `Löse nach \\(${v}\\): \\(${gl}\\)`;
  t.eingabe.felder[0].label = t.eingabe.felder[0].label.includes('approx') ? `${v} \\approx` : `${v} =`;
  const l = t.loesung.slice(2, -2).replace(`${t.tex} = `, '');
  t.loesung = `\\(${l}\\)`;
  return t;
}
const gleichung = (art, g) => als(art, () => sauber(g()));

const tsd = (v) => (v >= 10000 ? String(v).replace(/\B(?=(\d{3})+$)/g, '\\,') : String(v));
// Bruch oder Dezimalzahl mit mindestens drei gültigen Ziffern
const bruchTeil = (o) => zahlTeil({ ...o, tol: Math.abs(o.soll) * 2e-3 });
const LEICHT = [
  als('definition', () => { const b = wahl([2, 3, 5]), k = zufall(2, b === 2 ? 7 : 4); return zahlTeil({ tex: `\\log_{${b}}(${b ** k})`, soll: k, tipps: [`Frage: \\(${b}\\) hoch wie viel ergibt \\(${b ** k}\\)?`], loesung: `\\log_{${b}}(${b ** k}) = ${k}, \\text{ denn } ${b}^{${k}} = ${b ** k}` }); }),
  als('definition', () => { const b = wahl([2, 3, 4]), k = zufall(1, 3); return zahlTeil({ tex: `\\log_{${b}}\\left(\\frac{1}{${b ** k}}\\right)`, soll: -k, tipps: ['Ein Bruch \\(\\frac{1}{b^k}\\) ist \\(b^{-k}\\).'], loesung: `\\log_{${b}}\\left(\\frac{1}{${b ** k}}\\right) = ${-k}`, falsch: [{ wert: k, hinweis: '\\(\\frac{1}{b^k} = b^{-k}\\) – das Vorzeichen fehlt.' }] }); }),
  als('definition', () => { const k = zufall(-3, 5); const arg = 10 ** k; const at = arg < 1 ? String(arg).replace('.', '{,}') : tsd(arg); return zahlTeil({ tex: `\\lg(${at})`, soll: k, tipps: ['\\(\\lg\\) ist der Logarithmus zur Basis 10.'], loesung: `\\lg(${at}) = ${k}` }); }),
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
    als('gesetze', () => { const k = zufall(2, 6); return zahlTeil({ tex: `\\tfrac{1}{2} \\lg ${tsd(10 ** (2 * Math.min(k, 3)))}`, soll: Math.min(k, 3), tipps: ['Erst den Logarithmus, dann halbieren – oder \\(\\frac{1}{2}\\lg a = \\lg\\sqrt{a}\\).'], loesung: `\\tfrac{1}{2} \\cdot ${2 * Math.min(k, 3)} = ${Math.min(k, 3)}` }); }),
    als('tr', () => { const a = wahl([1.5, 2, 3, 4]), c = wahl([0.2, 0.5]); return zahlTeil({ tex: `\\ln(${String(a).replace('.', '{,}')}) + \\lg(${String(c).replace('.', '{,}')})`, soll: Math.log(a) + Math.log10(c), runden: true, tipps: ['\\(\\ln\\) zur Basis \\(e\\), \\(\\lg\\) zur Basis 10 – beide getrennt eintippen.'], loesung: `\\ln(${String(a).replace('.', '{,}')}) + \\lg(${String(c).replace('.', '{,}')}) \\approx ${dezTex(Math.log(a) + Math.log10(c), 2)}` }); }),
  ],
};

const MITTEL = [
  als('gesetze', () => { const [x, y] = wahl([[4, 25], [2, 50], [5, 20], [8, 125]]); const s = Math.log10(x * y); return zahlTeil({ tex: `\\lg ${x} + \\lg ${y}`, soll: s, tipps: ['\\(\\lg a + \\lg b = \\lg(a \\cdot b)\\)'], loesung: `\\lg(${x} \\cdot ${y}) = \\lg ${x * y} = ${s}` }); }),
  als('gesetze', () => { const k = zufall(2, 4), m = wahl([3, 5, 7]); return zahlTeil({ tex: `\\log_2 ${m * 2 ** k} - \\log_2 ${m}`, soll: k, tipps: ['\\(\\log a - \\log b = \\log\\frac{a}{b}\\)'], loesung: `\\log_2 \\frac{${m * 2 ** k}}{${m}} = \\log_2 ${2 ** k} = ${k}` }); }),
  als('gesetze', () => { const b = wahl([2, 3]), k = zufall(2, 3), n = zufall(3, 6); return zahlTeil({ tex: `\\log_{${b}}\\left(${b ** k}^{${n}}\\right)`, soll: k * n, tipps: ['\\(\\log(a^n) = n \\cdot \\log a\\)'], loesung: `${n} \\cdot \\log_{${b}} ${b ** k} = ${n} \\cdot ${k} = ${k * n}`, falsch: [{ wert: k + n, hinweis: 'Der Exponent wird zum Faktor – multiplizieren.' }] }); }),
  als('gesetze', () => zahlTeil({ tex: '2 \\lg 5 + \\lg 4', soll: 2, tipps: ['Erst \\(2 \\lg 5 = \\lg 25\\), dann zusammenfassen.'], loesung: '\\lg 25 + \\lg 4 = \\lg 100 = 2' })),
  als('tr', () => { const b = wahl([2, 3]), a = wahl([5, 6, 7, 10, 20, b === 2 ? 3 : 2]); const s = Math.log(a) / Math.log(b); return zahlTeil({ tex: `\\log_{${b}}(${a})`, soll: s, runden: true, tipps: ['Basiswechsel: \\(\\log_b a = \\frac{\\ln a}{\\ln b}\\)'], loesung: `\\frac{\\ln ${a}}{\\ln ${b}} \\approx ${dezTex(s, 2)}` }); }),
  als('definition', () => { const k = zufall(2, 4); return zahlTeil({ tex: `\\ln\\left(\\sqrt[${k}]{e}\\right)`.replace('\\sqrt[2]', '\\sqrt'), soll: 1 / k, runden: true, tipps: ['\\(\\sqrt[k]{e} = e^{\\frac{1}{k}}\\)'], loesung: `\\ln\\left(\\sqrt[${k}]{e}\\right) = \\frac{1}{${k}} ${k === 3 ? '\\approx' : '='} ${dezTex(1 / k, 2)}` }); }),
];

const SCHWER = [
  gleichung('gleichung', () => { const b = wahl([2, 3]), k = zufall(3, 6); return zahlTeil({ tex: `\\log_{${b}}(x) = ${k} \\Rightarrow x`, soll: b ** k, tipps: ['Definition: \\(\\log_b x = k \\Leftrightarrow x = b^k\\)'], loesung: `x = ${b}^{${k}} = ${b ** k}` }); }),
  gleichung('gleichung', () => { const k = zufall(1, 3), c = zufall(1, 9); return zahlTeil({ tex: `\\lg(x + ${c}) = ${k} \\Rightarrow x`, soll: 10 ** k - c, tipps: [`\\(x + ${c} = 10^{${k}}\\)`], loesung: `x = 10^{${k}} - ${c} = ${10 ** k - c}` }); }),
  gleichung('gleichung', () => { const k = zufall(2, 4), c = wahl([2, 3, 5]); return zahlTeil({ tex: `${c} \\cdot \\ln(x) = ${c * k} \\Rightarrow x`, soll: Math.exp(k), runden: true, tipps: ['Erst durch die Zahl teilen, dann \\(e\\) hoch.'], loesung: `x = e^{${k}} \\approx ${dezTex(Math.exp(k), 2)}` }); }),
  gleichung('gleichung', () => { const b = wahl([2, 3]); const k = zufall(2, 4); return zahlTeil({ tex: `\\log_{${b}}(x) + \\log_{${b}}(${b}) = ${k + 1} \\Rightarrow x`, soll: b ** k, tipps: [`\\(\\log_{${b}} ${b} = 1\\)`], loesung: `\\log_{${b}} x = ${k} \\Rightarrow x = ${b ** k}` }); }),
  gleichung('gleichung', () => { const b = wahl([2, 3, 4, 5]), k = zufall(2, b < 4 ? 4 : 3); return zahlTeil({ tex: `\\log_x(${b ** k}) = ${k} \\Rightarrow x`, soll: b, tipps: ['Schreibe als Potenz.', `\\(x^{${k}} = ${b ** k}\\)`], loesung: `x^{${k}} = ${b ** k} \\Rightarrow x = ${b}` }); }),
];

// ---------- weitere Aufgaben, damit jede Art drei eigene Stufen hat ----------
const logTerm = (o) => { const t = termTeil(o); t.eingabe.felder[0].label = 'x ='; t.frage = `Fasse zu einem Logarithmus zusammen: \\(${o.tex} = \\lg x\\). Gib \\(x\\) an.`; t.loesung = `\\(${o.loesung}\\)`; return t; };
EXTRA.leicht.push(
  gleichung('gleichung', () => { const b = wahl([2, 3, 5]), k = zufall(2, b === 2 ? 5 : 3); return zahlTeil({ tex: `\\log_{${b}}(x) = ${k} \\Rightarrow x`, soll: b ** k, tipps: ['\\(\\log_b x = k\\) heißt \\(b^k = x\\).'], loesung: `x = ${b}^{${k}} = ${b ** k}` }); }),
  gleichung('gleichung', () => { const k = zufall(1, 4); return zahlTeil({ tex: `\\lg(x) = ${k} \\Rightarrow x`, soll: 10 ** k, tipps: ['\\(\\lg\\) hat die Basis 10.'], loesung: `x = 10^{${k}} = ${tsd(10 ** k)}` }); }),
  gleichung('gleichung', () => { const b = wahl([2, 3, 4, 5, 10]), a = zufall(2, 9); return zahlTeil({ tex: `\\log_{${b}}(x) = \\log_{${b}}(${a}) + \\log_{${b}}(1) \\Rightarrow x`, soll: a, tipps: ['\\(\\log_b 1 = 0\\)'], loesung: `\\log_{${b}} x = \\log_{${b}} ${a} \\Rightarrow x = ${a}` }); }),
  als('gesetze', () => { const [x, y] = wahl([[4, 25], [2, 5], [5, 20], [2, 50]]); return zahlTeil({ tex: `\\lg(${x}) + \\lg(${y})`, soll: Math.log10(x * y), tipps: ['Summe wird zum Produkt: \\(\\lg(a \\cdot b)\\).'], loesung: `\\lg ${x * y} = ${Math.log10(x * y)}` }); }),
  als('gesetze', () => { const [x, y] = wahl([[500, 5], [30, 3], [2000, 2], [700, 7], [80, 8]]); return zahlTeil({ tex: `\\lg(${x}) - \\lg(${y})`, soll: Math.log10(x / y), tipps: ['Differenz wird zum Quotienten.'], loesung: `\\lg ${x / y} = ${Math.log10(x / y)}` }); }),
  als('gesetze', () => { const b = wahl([2, 3, 5]), n = zufall(2, 9); return zahlTeil({ tex: `\\log_{${b}}\\left(${b}^{${n}}\\right)`, soll: n, tipps: ['\\(\\log_b(b^n) = n\\)'], loesung: `${n}` }); }),
);
EXTRA.mittel.push(
  als('definition', () => { const k = zufall(2, 5); return zahlTeil({ tex: `\\lg\\left(\\sqrt{${tsd(10 ** k)}}\\right)`, soll: k / 2, tipps: ['\\(\\sqrt{10^k} = 10^{\\frac{k}{2}}\\)'], loesung: `\\lg 10^{\\frac{${k}}{2}} = ${dezTex(k / 2, 1)}` }); }),
  als('definition', () => { const b = wahl([2, 3, 4, 5]), k = zufall(1, 3); return zahlTeil({ tex: `\\log_{\\frac{1}{${b}}}(${b ** k})`, soll: -k, tipps: [`\\(\\left(\\frac{1}{${b}}\\right)^x = ${b ** k}\\)`, 'Ein negativer Exponent dreht den Bruch um.'], loesung: `${-k}, \\text{ denn } \\left(\\tfrac{1}{${b}}\\right)^{${-k}} = ${b ** k}`, falsch: [{ wert: k, hinweis: 'Die Basis ist ein Bruch kleiner 1: Der Exponent muss negativ sein.' }] }); }),
  als('definition', () => { const k = zufall(2, 6); return zahlTeil({ tex: `e^{\\ln ${k}} + \\ln 1`, soll: k, tipps: ['\\(e^x\\) und \\(\\ln\\) heben sich auf, und \\(\\ln 1 = 0\\).'], loesung: `${k} + 0 = ${k}` }); }),
  gleichung('gleichung', () => { const b = wahl([2, 3, 5]), k = zufall(2, 3), c = zufall(1, 9); return zahlTeil({ tex: `\\log_{${b}}(x - ${c}) = ${k} \\Rightarrow x`, soll: b ** k + c, tipps: ['Als Potenz schreiben.', `\\(x - ${c} = ${b}^{${k}}\\)`], loesung: `x - ${c} = ${b ** k} \\Rightarrow x = ${b ** k + c}` }); }),
  gleichung('gleichung', () => { const b = wahl([2, 3]), k = zufall(2, 3), c = zufall(2, 5); return zahlTeil({ tex: `${c} \\cdot \\log_{${b}}(x) = ${c * k} \\Rightarrow x`, soll: b ** k, tipps: [`Erst durch \\(${c}\\) teilen.`, `\\(\\log_{${b}} x = ${k}\\)`], loesung: `\\log_{${b}} x = ${k} \\Rightarrow x = ${b ** k}` }); }),
);
EXTRA.schwer.push(
  als('definition', () => { const [b, p, q] = wahl([[4, 2, 3], [9, 2, 3], [8, 3, 2], [4, 2, 5], [27, 3, 2], [16, 4, 3], [25, 2, 3], [8, 3, 5]]); const g = Math.round(b ** (1 / p)); return bruchTeil({ tex: `\\log_{${b}}(${g ** q})`, soll: q / p, tipps: [`Schreibe beide Zahlen als Potenz von \\(${g}\\).`, `\\((${g}^{${p}})^x = ${g}^{${q}}\\)`], loesung: `\\log_{${b}}(${g ** q}) = \\frac{${q}}{${p}}, \\text{ denn } ${g}^{${p} \\cdot \\frac{${q}}{${p}}} = ${g}^{${q}}` }); }),
  als('definition', () => { const b = wahl([2, 3, 5]), n = zufall(2, 4), k = wahl([1, 2, 3].filter((x) => x !== n)); return bruchTeil({ tex: `\\log_{${b}}\\left(\\sqrt[${n}]{${b ** k}}\\right)`, soll: k / n, tipps: ['Wurzel als Potenz mit gebrochenem Exponenten.', '\\(\\sqrt[n]{b^k} = b^{\\frac{k}{n}}\\)'], loesung: `\\frac{${k}}{${n}}` }); }),
  als('definition', () => { const b = wahl([2, 3, 5]), k = zufall(2, 3); return bruchTeil({ tex: `\\log_{${b ** k}}\\left(\\frac{1}{${b}}\\right)`, soll: -1 / k, tipps: [`\\((${b}^{${k}})^x = ${b}^{-1}\\)`], loesung: `\\log_{${b ** k}}\\left(\\frac{1}{${b}}\\right) = -\\frac{1}{${k}}, \\text{ denn } \\left(${b}^{${k}}\\right)^{-\\frac{1}{${k}}} = ${b}^{-1}` }); }),
  gleichung('gleichung', () => { const c = wahl([[4, 25, 2], [5, 20, 2], [2, 50, 2], [8, 125, 3]]); return zahlTeil({ tex: `\\lg(x) + \\lg(${c[0]}) = ${c[2]} \\Rightarrow x`, soll: c[1], tipps: ['Links zu einem Logarithmus zusammenfassen.', `\\(\\lg(${c[0]}x) = ${c[2]}\\)`], loesung: `${c[0]}x = ${tsd(10 ** c[2])} \\Rightarrow x = ${c[1]}` }); }),
);
// Gesetze rückwärts: zusammenfassen
EXTRA.leicht.push(
  gleichung('zusammenfassen', () => { const x = zufall(2, 9), y = zufall(2, 9); return zahlTeil({ tex: `\\lg ${x} + \\lg ${y} = \\lg x \\Rightarrow x`, soll: x * y, tipps: ['\\(\\lg a + \\lg b = \\lg(a \\cdot b)\\)'], loesung: `x = ${x} \\cdot ${y} = ${x * y}`, falsch: [{ wert: x + y, hinweis: 'Aus der Summe der Logarithmen wird der Logarithmus des Produkts.' }] }); }),
  gleichung('zusammenfassen', () => { const y = zufall(2, 9), q = zufall(2, 9); return zahlTeil({ tex: `\\lg ${y * q} - \\lg ${y} = \\lg x \\Rightarrow x`, soll: q, tipps: ['\\(\\lg a - \\lg b = \\lg \\frac{a}{b}\\)'], loesung: `x = \\frac{${y * q}}{${y}} = ${q}` }); }),
  gleichung('zusammenfassen', () => { const y = zufall(2, 9), n = wahl([2, 3]); return zahlTeil({ tex: `${n} \\lg ${y} = \\lg x \\Rightarrow x`, soll: y ** n, tipps: ['\\(n \\cdot \\lg a = \\lg(a^n)\\)'], loesung: `x = ${y}^{${n}} = ${y ** n}`, falsch: [{ wert: y * n, hinweis: 'Der Faktor wird zum Exponenten, nicht zum Faktor im Argument.' }] }); }),
  gleichung('zusammenfassen', () => { const x = zufall(2, 6), y = zufall(2, 6), z = wahl([2, x]); return zahlTeil({ tex: `\\lg ${x} + \\lg ${y * z} - \\lg ${z} = \\lg x \\Rightarrow x`, soll: x * y, tipps: ['Plus wird mal, minus wird geteilt.'], loesung: `x = \\frac{${x} \\cdot ${y * z}}{${z}} = ${x * y}` }); }),
);
EXTRA.mittel.push(
  gleichung('zusammenfassen', () => { const a = zufall(2, 5), b = zufall(2, 6); return zahlTeil({ tex: `2 \\lg ${a} + \\lg ${b} = \\lg x \\Rightarrow x`, soll: a * a * b, tipps: ['Erst den Faktor in den Exponenten ziehen.', `\\(\\lg ${a * a} + \\lg ${b}\\)`], loesung: `x = ${a}^2 \\cdot ${b} = ${a * a * b}` }); }),
  gleichung('zusammenfassen', () => { const n = wahl([2, 3]); return logTerm({ tex: `${n} \\lg a + \\lg b`, soll: `a^${n}*b`, vars: ['a', 'b'], tipps: ['Erst den Faktor in den Exponenten ziehen.', 'Dann die Summe zum Produkt machen.'], loesung: `x = a^{${n}} b` }); }),
  gleichung('zusammenfassen', () => { const n = wahl([2, 3, 4]); return logTerm({ tex: `\\lg a - ${n} \\lg b`, soll: `a/b^${n}`, vars: ['a', 'b'], tipps: ['Erst den Faktor in den Exponenten ziehen.', 'Die Differenz wird zum Bruch.'], loesung: `x = \\frac{a}{b^{${n}}}` }); }),
);
EXTRA.schwer.push(
  gleichung('zusammenfassen', () => { const n = wahl([2, 3]), m = wahl([2, 3]); return logTerm({ tex: `${n} \\lg a + \\lg b - ${m} \\lg c`, soll: `a^${n}*b/c^${m}`, vars: ['a', 'b', 'c'], tipps: ['Alle Faktoren in die Exponenten ziehen.', 'Plus-Glieder in den Zähler, Minus-Glieder in den Nenner.'], loesung: `x = \\frac{a^{${n}} b}{c^{${m}}}` }); }),
  gleichung('zusammenfassen', () => { const n = zufall(2, 3); return logTerm({ tex: `\\tfrac{1}{2} \\lg a - ${n} \\lg b`, soll: `a^(1/2)/b^${n}`, vars: ['a', 'b'], tipps: ['\\(\\tfrac12 \\lg a = \\lg \\sqrt{a}\\)'], loesung: `x = \\frac{\\sqrt{a}}{b^{${n}}}` }); }),
  gleichung('zusammenfassen', () => { const k = zufall(1, 2), a = wahl([2, 4, 5]); return zahlTeil({ tex: `${k} + \\lg ${a} = \\lg x \\Rightarrow x`, soll: 10 ** k * a, tipps: ['Schreibe die Zahl zuerst als Zehnerlogarithmus.', `\\(${k} = \\lg ${10 ** k}\\)`], loesung: `x = ${10 ** k} \\cdot ${a} = ${10 ** k * a}` }); }),
);

EXTRA.schwer.push(
  als('umschreiben', () => { const b = wahl([2, 3, 4, 5]), k = zufall(2, 3); return felderTeil({ titel: 'Negativer Exponent', frage: `Schreibe \\(\\frac{1}{${b ** k}} = ${b}^{${-k}}\\) als \\(\\log_b(a) = c\\).`, felder: [{ label: 'b =', soll: b }, { label: 'a =', soll: 1 / b ** k }, { label: 'c =', soll: -k }], tol: 5e-5, tipps: ['Der Logarithmus fragt nach dem Exponenten.', '\\(a\\) darf als Bruch eingegeben werden.'], loesung: `\\(\\log_{${b}}\\left(\\frac{1}{${b ** k}}\\right) = ${-k}\\)` }); }),
  als('umschreiben', () => { const [a, n, b] = wahl([[8, 3, 2], [9, 2, 3], [16, 4, 2], [27, 3, 3], [25, 2, 5], [32, 5, 2], [64, 3, 4]]); return felderTeil({ titel: 'Basis gesucht', frage: `Es gilt \\(\\log_x(${b}) = \\frac{1}{${n}}\\). Schreibe als Potenz \\(x^{\\frac{1}{${n}}} = y\\) und bestimme \\(x\\).`, felder: [{ label: 'y =', soll: b }, { label: 'x =', soll: a }], tipps: ['\\(\\log_x y = c\\) heißt \\(x^c = y\\).', `Potenziere beide Seiten mit \\(${n}\\).`], loesung: `\\(x^{\\frac{1}{${n}}} = ${b} \\Rightarrow x = ${b}^{${n}} = ${a}\\)` }); }),
);

export const arten = [
  { id: 'definition', titel: 'Logarithmen ohne Taschenrechner' },
  { id: 'umschreiben', titel: 'Potenz, Wurzel und Logarithmus umschreiben' },
  { id: 'gesetze', titel: 'Logarithmengesetze' },
  { id: 'zusammenfassen', titel: 'Zu einem Logarithmus zusammenfassen' },
  { id: 'tr', titel: 'Mit dem Taschenrechner (Basiswechsel)' },
  { id: 'gleichung', titel: 'Einfache Logarithmusgleichungen' },
];
const TEXT = { definition: 'Berechne ohne Taschenrechner.', umschreiben: 'Wechsle die Schreibweise.', gesetze: 'Berechne mit den Logarithmengesetzen.', zusammenfassen: 'Wende die Logarithmengesetze rückwärts an.', tr: 'Berechne mit dem Taschenrechner (auf zwei Nachkommastellen).', gleichung: 'Löse die Gleichungen (gerundet auf zwei Nachkommastellen, wo nötig).' };

export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(arten).id;
  if (art) return teilAufgabe(TEXT[art], artTeile({ leicht: [...LEICHT, ...EXTRA.leicht], mittel: [...MITTEL, ...EXTRA.mittel], schwer: [...SCHWER, ...EXTRA.schwer] }, stufe, art));
  const vorrat = stufe === 'leicht' ? LEICHT : stufe === 'mittel' ? MITTEL : SCHWER;
  const teile = mischen(vorrat).slice(0, 4).map((g) => g());
  return teilAufgabe(stufe === 'schwer' ? 'Löse die Gleichungen (gerundet auf zwei Nachkommastellen, wo nötig).' : 'Berechne ohne Taschenrechner – außer beim Runden.', teile);
}
