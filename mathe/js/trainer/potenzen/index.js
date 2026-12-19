// Trainer: Potenz- und Wurzelgesetze

import { wahl, zufall, mischen } from '../gemeinsam.js';
import { termTeil, zahlTeil, teilAufgabe, als, artTeile, wissTeil, wissTex } from './gemeinsam.js';

export const titel = 'Potenzgesetze';
export const stufen = ['leicht', 'mittel', 'schwer'];

const ex = (n) => (n === 1 ? '' : `^{${n}}`);
const exT = (n) => (n === 1 ? '' : `^(${n})`);
const fr = (z, n) => { const g = ggt(Math.abs(z), n); z /= g; n /= g; return n === 1 ? `${z}` : `\\frac{${z}}{${n}}`; };
const frT = (z, n) => `(${z}/${n})`;
function ggt(a, b) { return b ? ggt(b, a % b) : a; }
const pot = (v, z, n = 1) => { const g = ggt(Math.abs(z), n); z /= g; n /= g; return z === 0 ? '1' : n === 1 ? `${v}${ex(z)}` : `${v}^{${fr(z, n)}}`; };

const LEICHT = [
  als('basis', () => { const m = zufall(2, 9), n = zufall(2, 9); return termTeil({ tex: `a${ex(m)} \\cdot a${ex(n)}`, soll: `a^${m + n}`, vars: ['a'], tipps: ['Gleiche Basis multiplizieren: Exponenten addieren.'], loesung: pot('a', m + n), falsch: [{ term: `a^${m * n}`, hinweis: 'Beim Multiplizieren werden die Exponenten addiert, nicht multipliziert.' }] }); }),
  als('basis', () => { const n = zufall(2, 6), m = n + zufall(1, 7); return termTeil({ tex: `\\frac{a${ex(m)}}{a${ex(n)}}`, soll: `a^${m - n}`, vars: ['a'], tipps: ['Gleiche Basis dividieren: Exponenten subtrahieren.'], loesung: pot('a', m - n), falsch: [{ term: `a^(${m}/${n})`, hinweis: 'Exponenten subtrahieren, nicht teilen.' }] }); }),
  als('klammer', () => { const m = zufall(2, 5), n = zufall(2, 4); return termTeil({ tex: `\\left(a${ex(m)}\\right)${ex(n)}`, soll: `a^${m * n}`, vars: ['a'], tipps: ['Potenz potenzieren: Exponenten multiplizieren.'], loesung: pot('a', m * n), falsch: [{ term: `a^${m + n}`, hinweis: 'Beim Potenzieren werden die Exponenten multipliziert.' }] }); }),
  als('klammer', () => { const k = zufall(2, 3), m = zufall(2, 4), n = zufall(2, 3); return termTeil({ tex: `\\left(${k}a${ex(m)}\\right)${ex(n)}`, soll: `${k ** n}*a^${m * n}`, vars: ['a'], tipps: ['Jeder Faktor in der Klammer wird potenziert – auch die Zahl.'], loesung: `${k ** n}${pot('a', m * n)}`, falsch: [{ term: `${k}*a^${m * n}`, hinweis: `Auch die \\(${k}\\) wird hoch \\(${n}\\) genommen.` }] }); }),
  als('klammer', () => { const m = zufall(2, 6); return termTeil({ tex: `a${ex(m)} \\cdot b${ex(m)}`, soll: `(a*b)^${m}`, vars: ['a', 'b'], tipps: ['Gleiche Exponenten: \\(a^n \\cdot b^n = (ab)^n\\).'], loesung: `(ab)${ex(m)}` }); }),
];

const dz = (v) => String(v).replace('.', '{,}');
const VORS = [['k', 'Kilo', 3, 'm', 'Meter'], ['M', 'Mega', 6, 'W', 'Watt'], ['G', 'Giga', 9, 'B', 'Byte'], ['m', 'Milli', -3, 'g', 'Gramm'], ['\\mu', 'Mikro', -6, 'm', 'Meter'], ['n', 'Nano', -9, 'm', 'Meter']];
const mant = () => wahl([1.2, 2.5, 3.4, 4.7, 5.06, 6.8, 7.25, 8.1, 9.3]);
const ZEHNER_L = [
  als('zehner', () => { const a = mant(), k = zufall(4, 9); const v = +(a * 10 ** k).toPrecision(10); return wissTeil({ titel: 'Große Zahl', frage: `Schreibe \\(${v.toLocaleString('de-DE').replace(/\./g, '\\,')}\\) in wissenschaftlicher Schreibweise.`, wert: v, tipps: ['Setze das Komma hinter die erste Ziffer und zähle, um wie viele Stellen es nach links wandert.'] }); }),
  als('zehner', () => { const a = mant(), k = -zufall(2, 7); const v = +(a * 10 ** k).toPrecision(10); return wissTeil({ titel: 'Kleine Zahl', frage: `Schreibe \\(${dz(v.toFixed(-k + 2).replace(/0+$/, ''))}\\) in wissenschaftlicher Schreibweise.`, wert: v, tipps: ['Das Komma wandert nach rechts hinter die erste Ziffer ungleich 0 – dann ist der Exponent negativ.'] }); }),
  als('negativ', () => { const b = wahl([2, 3, 4, 5, 10]), n = zufall(1, b === 10 ? 4 : 3); return zahlTeil({ tex: `${b}^{-${n}}`, soll: b ** -n, tol: 5e-4, tipps: ['\\(a^{-n} = \\frac{1}{a^n}\\)'], loesung: `\\frac{1}{${b}^{${n}}} = \\frac{1}{${b ** n}}`, falsch: [{ wert: -(b ** n), hinweis: 'Ein negativer Exponent macht die Zahl nicht negativ – er bedeutet den Kehrwert.' }, { wert: -b * n, hinweis: 'Ein negativer Exponent bedeutet den Kehrwert: \\(a^{-n} = \\frac{1}{a^n}\\).' }] }); }),
  als('negativ', () => { const b = wahl([2, 3, 4, 5]), n = zufall(1, 3); return zahlTeil({ tex: `\\left(\\frac{1}{${b}}\\right)^{-${n}}`, soll: b ** n, tipps: ['Kehrwert bilden, dann wird der Exponent positiv.'], loesung: `${b}^{${n}} = ${b ** n}` }); }),
];
const ZEHNER_M = [
  als('zehner', () => { const a = wahl([1.5, 2, 2.5, 3, 4, 6]), b = wahl([2, 3, 4, 5, 1.5]), m = zufall(2, 8), n = -zufall(2, 9); const v = +(a * b * 10 ** (m + n)).toPrecision(10); return wissTeil({ titel: 'Produkt', frage: `Berechne \\((${dz(a)} \\cdot 10^{${m}}) \\cdot (${dz(b)} \\cdot 10^{${n}})\\).`, wert: v, tipps: ['Vorfaktoren multiplizieren, Exponenten addieren.', 'Liegt der neue Vorfaktor über 10, das Komma eine Stelle verschieben und den Exponenten um 1 erhöhen.'] }); }),
  als('zehner', () => { const [p, name, e, eh, ehName] = wahl(VORS), a = mant(); const v = +(a * 10 ** e).toPrecision(10); return wissTeil({ titel: 'Einheitenvorsatz', frage: `Rechne \\(${dz(a)}\\,\\mathrm{${p}${eh}}\\) in ${ehName} um.`, wert: v, einheit: eh, tipps: [`${name} bedeutet \\(10^{${e}}\\).`] }); }),
  als('negativ', () => { const n = zufall(2, 6); return termTeil({ tex: `\\frac{1}{a^{${n}}}`, soll: `a^(-${n})`, vars: ['a'], tipps: ['\\(\\frac{1}{a^n} = a^{-n}\\)'], loesung: `a^{-${n}}`, falsch: [{ term: `a^${n}`, hinweis: 'Im Nenner heißt der Exponent negativ.' }] }); }),
  als('negativ', () => { const b = wahl([2, 4, 5]), c = zufall(2, 9); const s = 1 + c ** 0 * (1 / b); return zahlTeil({ tex: `${c}^{0} + ${b}^{-1}`, soll: s, tipps: ['\\(a^0 = 1\\) und \\(a^{-1} = \\frac{1}{a}\\).'], loesung: `1 + \\frac{1}{${b}} = ${dz(s)}`, falsch: [{ wert: 1 / b, hinweis: '\\(a^0 = 1\\), nicht 0.' }] }); }),
];
const ZEHNER_S = [
  als('zehner', () => { const q = wahl([2, 4, 1.5, 3, 2.5]), b = wahl([2, 3, 1.2, 4]), m = zufall(3, 9), n = -zufall(1, 6); const a = +(q * b).toPrecision(6); const v = +(q * 10 ** (m - n)).toPrecision(10); return wissTeil({ titel: 'Quotient', frage: `Berechne \\((${dz(a)} \\cdot 10^{${m}}) : (${dz(b)} \\cdot 10^{${n}})\\).`, wert: v, tipps: ['Vorfaktoren dividieren, Exponenten subtrahieren – Minus mal Minus beachten.'] }); }),
  als('zehner', () => { const t = wahl([[60, 'einer Minute'], [3600, 'einer Stunde'], [86400, 'einem Tag']]); const v = 3e8 * t[0]; return wissTeil({ titel: 'Lichtweg', frage: `Licht legt in einer Sekunde etwa \\(3 \\cdot 10^{8}\\,\\mathrm{m}\\) zurück. Wie weit kommt es in ${t[1]} (\\(${t[0]}\\,\\mathrm{s}\\))?`, wert: v, einheit: 'm', tipps: [`\\(3 \\cdot 10^{8} \\cdot ${t[0]}\\) – erst \\(3 \\cdot ${t[0]}\\) rechnen, dann wieder normieren.`] }); }),
  als('negativ', () => { const p = zufall(2, 4), q = p + zufall(1, 4); return termTeil({ tex: `\\frac{a^{-${p}}}{a^{-${q}}}`, soll: `a^(${q - p})`, vars: ['a'], tipps: ['Exponenten subtrahieren: \\(-' + p + ' - (-' + q + ')\\).'], loesung: `a^{${q - p}}`, falsch: [{ term: `a^(${-p - q})`, hinweis: 'Minus minus ergibt plus.' }] }); }),
];

const MITTEL = [
  als('negativ', () => { const m = zufall(2, 6), n = -zufall(1, 8); return termTeil({ tex: `a${ex(m)} \\cdot a${ex(n)}`, soll: `a^(${m + n})`, vars: ['a'], tipps: ['Exponenten addieren – negative Exponenten mit Vorzeichen.'], loesung: pot('a', m + n) }); }),
  als('basis', () => { const m = zufall(2, 5), n = zufall(2, 3), p = zufall(1, 4); return termTeil({ tex: `\\frac{\\left(a${ex(m)}\\right)${ex(n)}}{a${ex(p)}}`, soll: `a^(${m * n - p})`, vars: ['a'], tipps: ['Erst Klammer, dann teilen.'], loesung: pot('a', m * n - p) }); }),
  als('klammer', () => { const m = zufall(1, 3), n = -zufall(1, 2), k = zufall(2, 3); return termTeil({ tex: `\\left(a${ex(m)} b${ex(n)}\\right)${ex(k)}`, soll: `a^(${m * k})*b^(${n * k})`, vars: ['a', 'b'], tipps: ['Jeden Faktor einzeln potenzieren.'], loesung: `${pot('a', m * k)}${pot('b', n * k)}` }); }),
  als('wurzel', () => { const n = wahl([2, 3]), m = n * zufall(2, 4); return termTeil({ tex: `\\sqrt${n === 3 ? '[3]' : ''}{a${ex(m)}}`, soll: `a^(${m / n})`, vars: ['a'], tipps: [`\\(\\sqrt[n]{a^m} = a^{\\frac{m}{n}}\\)`], loesung: pot('a', m / n) }); }),
  als('wurzel', () => { const z1 = wahl([1, 3, 5]), z2 = wahl([1, 3, 5]); return termTeil({ tex: `a^{\\frac{${z1}}{2}} \\cdot a^{\\frac{${z2}}{2}}`, soll: `a^(${(z1 + z2) / 2})`, vars: ['a'], tipps: ['Exponenten addieren: \\(\\frac{1}{2} + \\frac{3}{2} = 2\\)'], loesung: pot('a', z1 + z2, 2) }); }),
];

const SCHWER = [
  als('wurzel', () => { const m = zufall(2, 4), n = zufall(1, 3); return termTeil({ tex: `\\sqrt{a${ex(m)}} \\cdot \\sqrt[3]{a${ex(n)}}`, soll: `a^(${m}/2+${n}/3)`, vars: ['a'], tipps: ['Wurzeln als Potenzen schreiben, dann Exponenten addieren (Hauptnenner 6).'], loesung: pot('a', 3 * m + 2 * n, 6) }); }),
  als('negativ', () => { const p = zufall(1, 3), q = zufall(1, 3), r = zufall(1, 3), s = zufall(1, 3); return termTeil({ tex: `\\frac{a^{-${p}} b^{${q}}}{a^{${r}} b^{-${s}}}`, soll: `a^(${-p - r})*b^(${q + s})`, vars: ['a', 'b'], tipps: ['Für jede Basis: Exponent oben minus Exponent unten.'], loesung: `${pot('a', -p - r)}${pot('b', q + s)}`, falsch: [{ term: `a^(${r - p})*b^(${q - s})`, hinweis: 'Vorzeichen: Minus mal Minus beim Subtrahieren beachten.' }] }); }),
  als('negativ', () => { const k = zufall(2, 4), m = zufall(2, 5); return termTeil({ tex: `\\left(\\frac{a${ex(m)}}{b}\\right)^{-${k}}`, soll: `a^(${-m * k})*b^(${k})`, vars: ['a', 'b'], tipps: ['Negativer Exponent: Kehrwert, dann potenzieren.'], loesung: `${pot('a', -m * k)}${pot('b', k)}` }); }),
  als('wurzel', () => { const n = zufall(2, 4), m = zufall(1, 3); return termTeil({ tex: `\\frac{\\sqrt[${n}]{a${ex(m)}}}{a}`, soll: `a^(${m}/${n}-1)`, vars: ['a'], tipps: ['\\(\\frac{a^p}{a^1} = a^{p-1}\\)'], loesung: pot('a', m - n, n) }); }),
  als('wurzel', () => { const x = zufall(2, 5), y = wahl([1, 3]); return termTeil({ tex: `\\left(a^{${x}}\\right)^{\\frac{1}{2}} \\cdot a^{-\\frac{${y}}{2}}`, soll: `a^(${x}/2-${y}/2)`, vars: ['a'], tipps: ['Erst die Klammer: \\(\\frac{1}{2} \\cdot x\\), dann addieren.'], loesung: pot('a', x - y, 2) }); }),
];

export const arten = [
  { id: 'basis', titel: 'Gleiche Basis multiplizieren und dividieren' },
  { id: 'klammer', titel: 'Potenzen potenzieren, Produkte und Quotienten' },
  { id: 'negativ', titel: 'Negative Exponenten und Kehrwerte' },
  { id: 'wurzel', titel: 'Wurzeln als Potenzen' },
  { id: 'zehner', titel: 'Zehnerpotenzen und wissenschaftliche Schreibweise' },
];
const TEXT = {
  zehner: 'Rechne mit Zehnerpotenzen.',
  negativ: 'Berechne bzw. schreibe als Potenz (\\(a > 0\\)).',
};

export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(arten).id;
  const vorrat = stufe === 'leicht' ? LEICHT : stufe === 'mittel' ? MITTEL : SCHWER;
  if (art) {
    const teile = artTeile({ leicht: [...LEICHT, ...ZEHNER_L], mittel: [...MITTEL, ...ZEHNER_M], schwer: [...SCHWER, ...ZEHNER_S] }, stufe, art);
    return teilAufgabe(TEXT[art] || 'Vereinfache so weit wie möglich. Schreibe das Ergebnis als Potenz (\\(a > 0,\\ b > 0\\)).', teile);
  }
  const teile = mischen(vorrat).slice(0, 4).map((g) => g());
  return teilAufgabe('Vereinfache so weit wie möglich. Schreibe das Ergebnis als Potenz (\\(a > 0,\\ b > 0\\)).', teile);
}

export { exT, frT };
