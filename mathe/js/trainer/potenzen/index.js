// Trainer: Potenz- und Wurzelgesetze

import { wahl, zufall, mischen } from '../gemeinsam.js';
import { termTeil, zahlTeil, teilAufgabe, als, artTeile, wissTeil, wissTex } from './gemeinsam.js';

export const titel = 'Potenzgesetze';
export const stufen = ['leicht', 'mittel', 'schwer'];

const ex = (n) => (n === 1 ? '' : `^{${n}}`);
const exT = (n) => (n === 1 ? '' : `^(${n})`);
const fr = (z, n) => { const g = ggt(Math.abs(z), n); z /= g; n /= g; return n === 1 ? `${z}` : `\\frac{${z}}{${n}}`; };
const frT = (z, n) => `(${z}/${n})`;
const kT = (z, n) => { const g = ggt(Math.abs(z), n); return n / g === 1 ? `(${z / g})` : `(${z / g}/${n / g})`; };
function ggt(a, b) { return b ? ggt(b, a % b) : a; }
const pot = (v, z, n = 1) => { const g = ggt(Math.abs(z), n); z /= g; n /= g; return z === 0 ? '1' : n === 1 ? `${v}${ex(z)}` : `${v}^{${fr(z, n)}}`; };

// termTeil vergleicht nur den Wert. Hier zusätzlich: Die Aufgabe selbst (oder ein halb fertiger Term) zählt nicht.
function potTeil({ klammerBasis = false, ...o }) {
  const t = termTeil(o);
  const basis = t.pruefe;
  t.pruefe = (w) => {
    const r = basis(w);
    if (!r.ok) return r;
    const e = w.v.replace(/\s/g, '').replace(/−/g, '-');
    const hochKlammer = /\([^()]*[ab][^()]*\)(\^|[²³⁴⁵⁶⁷⁸⁹])/.test(e);
    if (klammerBasis) return hochKlammer ? r : { ok: false, hinweis: 'Fasse zu einer Potenz zusammen: \\((\\ldots)^n\\).' };
    if (hochKlammer) return { ok: false, hinweis: 'Löse die Klammer noch auf.' };
    if (/\^[({][^)}]*\d[+\-*·:][^)}]*[)}]/.test(e)) return { ok: false, hinweis: 'Rechne den Exponenten noch aus.' };
    const br = [...e.matchAll(/\^[({]?-?(\d+)\/(\d+)/g)];
    if (br.some((m) => ggt(+m[1], +m[2]) > 1)) return { ok: false, hinweis: 'Kürze den Bruch im Exponenten noch.' };
    if (o.tex.startsWith('\\frac{1}{a') && /\/[({]*a/.test(e)) return { ok: false, hinweis: 'Schreibe ohne Bruchstrich, mit negativem Exponenten.' };
    return r;
  };
  return t;
}
// Zahlenwert einer Potenz: Bruch oder Dezimalzahl mit mindestens drei gültigen Ziffern
const wertTeil = (o) => zahlTeil({ ...o, tol: Math.abs(o.soll) * 2e-3 });

const LEICHT = [
  als('basis', () => { const m = zufall(2, 9), n = zufall(2, 9); return potTeil({ tex: `a${ex(m)} \\cdot a${ex(n)}`, soll: `a^${m + n}`, vars: ['a'], tipps: ['Gleiche Basis multiplizieren: Exponenten addieren.'], loesung: pot('a', m + n), falsch: [{ term: `a^${m * n}`, hinweis: 'Beim Multiplizieren werden die Exponenten addiert, nicht multipliziert.' }] }); }),
  als('basis', () => { const n = zufall(2, 6), m = n + zufall(1, 7); return potTeil({ tex: `\\frac{a${ex(m)}}{a${ex(n)}}`, soll: `a^${m - n}`, vars: ['a'], tipps: ['Gleiche Basis dividieren: Exponenten subtrahieren.'], loesung: pot('a', m - n), falsch: [{ term: `a^(${m}/${n})`, hinweis: 'Exponenten subtrahieren, nicht teilen.' }] }); }),
  als('klammer', () => { const m = zufall(2, 5), n = zufall(2, 4); return potTeil({ tex: `\\left(a${ex(m)}\\right)${ex(n)}`, soll: `a^${m * n}`, vars: ['a'], tipps: ['Potenz potenzieren: Exponenten multiplizieren.'], loesung: pot('a', m * n), falsch: [{ term: `a^${m + n}`, hinweis: 'Beim Potenzieren werden die Exponenten multipliziert.' }] }); }),
  als('klammer', () => { const k = zufall(2, 3), m = zufall(2, 4), n = zufall(2, 3); return potTeil({ tex: `\\left(${k}a${ex(m)}\\right)${ex(n)}`, soll: `${k ** n}*a^${m * n}`, vars: ['a'], tipps: ['Jeder Faktor in der Klammer wird potenziert – auch die Zahl.'], loesung: `${k ** n}${pot('a', m * n)}`, falsch: [{ term: `${k}*a^${m * n}`, hinweis: `Auch die \\(${k}\\) wird hoch \\(${n}\\) genommen.` }] }); }),
  als('klammer', () => { const m = zufall(2, 6); return potTeil({ tex: `a${ex(m)} \\cdot b${ex(m)}`, soll: `(a*b)^${m}`, vars: ['a', 'b'], tipps: ['Gleiche Exponenten: \\(a^n \\cdot b^n = (ab)^n\\).'], loesung: `(ab)${ex(m)}`, klammerBasis: true }); }),
];

const dz = (v) => String(v).replace('.', '{,}');
const tsd = (v) => (v >= 10000 ? String(v).replace(/\B(?=(\d{3})+$)/g, '\\,') : String(v));
const VORS = [['k', 'Kilo', 3, 'm', 'Meter'], ['M', 'Mega', 6, 'W', 'Watt'], ['G', 'Giga', 9, 'B', 'Byte'], ['m', 'Milli', -3, 'g', 'Gramm'], ['\\mu ', 'Mikro', -6, 'm', 'Meter'], ['n', 'Nano', -9, 'm', 'Meter']];
const mant = () => wahl([1.2, 2.5, 3.4, 4.7, 5.06, 6.8, 7.25, 8.1, 9.3]);
const ZEHNER_L = [
  als('zehner', () => { const a = mant(), k = zufall(4, 9); const v = +(a * 10 ** k).toPrecision(10); return wissTeil({ titel: 'Große Zahl', frage: `Schreibe \\(${v.toLocaleString('de-DE').replace(/\./g, '\\,')}\\) in wissenschaftlicher Schreibweise.`, wert: v, tipps: ['Setze das Komma hinter die erste Ziffer und zähle, um wie viele Stellen es nach links wandert.'] }); }),
  als('zehner', () => { const a = mant(), k = -zufall(2, 7); const v = +(a * 10 ** k).toPrecision(10); return wissTeil({ titel: 'Kleine Zahl', frage: `Schreibe \\(${dz(v.toFixed(-k + 2).replace(/0+$/, ''))}\\) in wissenschaftlicher Schreibweise.`, wert: v, tipps: ['Das Komma wandert nach rechts hinter die erste Ziffer ungleich 0 – dann ist der Exponent negativ.'] }); }),
  als('negativ', () => { const b = wahl([2, 3, 4, 5, 10]), n = zufall(1, b === 10 ? 4 : 3); return wertTeil({ tex: `${b}^{-${n}}`, soll: b ** -n, tipps: ['\\(a^{-n} = \\frac{1}{a^n}\\)'], loesung: `\\frac{1}{${b}^{${n}}} = \\frac{1}{${tsd(b ** n)}}`, falsch: [{ wert: -(b ** n), hinweis: 'Ein negativer Exponent macht die Zahl nicht negativ – er bedeutet den Kehrwert.' }, { wert: -b * n, hinweis: 'Ein negativer Exponent bedeutet den Kehrwert: \\(a^{-n} = \\frac{1}{a^n}\\).' }] }); }),
  als('negativ', () => { const b = wahl([2, 3, 4, 5]), n = zufall(1, 3); return zahlTeil({ tex: `\\left(\\frac{1}{${b}}\\right)^{-${n}}`, soll: b ** n, tipps: ['Kehrwert bilden, dann wird der Exponent positiv.'], loesung: `${b}^{${n}} = ${b ** n}` }); }),
];
const ZEHNER_M = [
  als('zehner', () => { const a = wahl([1.5, 2, 2.5, 3, 4, 6]), b = wahl([2, 3, 4, 5, 1.5]), m = zufall(2, 8), n = -zufall(2, 9); const v = +(a * b * 10 ** (m + n)).toPrecision(10); return wissTeil({ titel: 'Produkt', frage: `Berechne \\((${dz(a)} \\cdot 10^{${m}}) \\cdot (${dz(b)} \\cdot 10^{${n}})\\).`, wert: v, tipps: ['Vorfaktoren multiplizieren, Exponenten addieren.', 'Liegt der neue Vorfaktor über 10, das Komma eine Stelle verschieben und den Exponenten um 1 erhöhen.'] }); }),
  als('zehner', () => { const [p, name, e, eh, ehName] = wahl(VORS), a = mant(); const v = +(a * 10 ** e).toPrecision(10); return wissTeil({ titel: 'Einheitenvorsatz', frage: `Rechne \\(${dz(a)}\\,\\mathrm{${p}${eh}}\\) in ${ehName} um.`, wert: v, einheit: eh, tipps: [`${name} bedeutet \\(10^{${e}}\\).`] }); }),
  als('negativ', () => { const n = zufall(2, 6); return potTeil({ tex: `\\frac{1}{a^{${n}}}`, soll: `a^(-${n})`, vars: ['a'], tipps: ['\\(\\frac{1}{a^n} = a^{-n}\\)'], loesung: `a^{-${n}}`, falsch: [{ term: `a^${n}`, hinweis: 'Im Nenner heißt der Exponent negativ.' }] }); }),
  als('negativ', () => { const b = wahl([2, 4, 5]), c = zufall(2, 9); const s = 1 + c ** 0 * (1 / b); return zahlTeil({ tex: `${c}^{0} + ${b}^{-1}`, soll: s, tipps: ['\\(a^0 = 1\\) und \\(a^{-1} = \\frac{1}{a}\\).'], loesung: `1 + \\frac{1}{${b}} = ${dz(s)}`, falsch: [{ wert: 1 / b, hinweis: '\\(a^0 = 1\\), nicht 0.' }] }); }),
];
const ZEHNER_S = [
  als('zehner', () => { const q = wahl([2, 4, 1.5, 3, 2.5]), b = wahl([2, 3, 1.2, 4]), m = zufall(3, 9), n = -zufall(1, 6); const a = +(q * b).toPrecision(6); const v = +(q * 10 ** (m - n)).toPrecision(10); return wissTeil({ titel: 'Quotient', frage: `Berechne \\((${dz(a)} \\cdot 10^{${m}}) : (${dz(b)} \\cdot 10^{${n}})\\).`, wert: v, tipps: ['Vorfaktoren dividieren, Exponenten subtrahieren – Minus mal Minus beachten.'] }); }),
  als('zehner', () => { const t = wahl([[60, 'einer Minute'], [3600, 'einer Stunde'], [86400, 'einem Tag']]); const v = 3e8 * t[0]; return wissTeil({ titel: 'Lichtweg', frage: `Licht legt in einer Sekunde etwa \\(3 \\cdot 10^{8}\\,\\mathrm{m}\\) zurück. Wie weit kommt es in ${t[1]} (\\(${t[0]}\\,\\mathrm{s}\\))?`, wert: v, einheit: 'm', tipps: [`\\(3 \\cdot 10^{8} \\cdot ${t[0]}\\) – erst \\(3 \\cdot ${t[0]}\\) rechnen, dann wieder normieren.`] }); }),
  als('negativ', () => { const p = zufall(2, 4), q = p + zufall(1, 4); return potTeil({ tex: `\\frac{a^{-${p}}}{a^{-${q}}}`, soll: `a^(${q - p})`, vars: ['a'], tipps: ['Exponenten subtrahieren: \\(-' + p + ' - (-' + q + ')\\).'], loesung: `a^{${q - p}}`, falsch: [{ term: `a^(${-p - q})`, hinweis: 'Minus minus ergibt plus.' }] }); }),
];

const MITTEL = [
  als('negativ', () => { const m = zufall(2, 6), n = -zufall(1, 8); return potTeil({ tex: `a${ex(m)} \\cdot a${ex(n)}`, soll: `a^(${m + n})`, vars: ['a'], tipps: ['Exponenten addieren – negative Exponenten mit Vorzeichen.'], loesung: pot('a', m + n) }); }),
  als('basis', () => { const m = zufall(2, 5), n = zufall(2, 3), p = zufall(1, 4); return potTeil({ tex: `\\frac{\\left(a${ex(m)}\\right)${ex(n)}}{a${ex(p)}}`, soll: `a^(${m * n - p})`, vars: ['a'], tipps: ['Erst Klammer, dann teilen.'], loesung: pot('a', m * n - p) }); }),
  als('klammer', () => { const m = zufall(1, 3), n = -zufall(1, 2), k = zufall(2, 3); return potTeil({ tex: `\\left(a${ex(m)} b${ex(n)}\\right)${ex(k)}`, soll: `a^(${m * k})*b^(${n * k})`, vars: ['a', 'b'], tipps: ['Jeden Faktor einzeln potenzieren.'], loesung: `${pot('a', m * k)}${pot('b', n * k)}` }); }),
  als('wurzel', () => { const n = wahl([2, 3]), m = n * zufall(2, 4); return potTeil({ tex: `\\sqrt${n === 3 ? '[3]' : ''}{a${ex(m)}}`, soll: `a^(${m / n})`, vars: ['a'], tipps: [`\\(\\sqrt[n]{a^m} = a^{\\frac{m}{n}}\\)`], loesung: pot('a', m / n) }); }),
  als('wurzel', () => { const z1 = wahl([1, 3, 5]), z2 = wahl([1, 3, 5]); return potTeil({ tex: `a^{\\frac{${z1}}{2}} \\cdot a^{\\frac{${z2}}{2}}`, soll: `a^(${(z1 + z2) / 2})`, vars: ['a'], tipps: ['Exponenten addieren: \\(\\frac{1}{2} + \\frac{3}{2} = 2\\)'], loesung: pot('a', z1 + z2, 2) }); }),
];

const SCHWER = [
  als('wurzel', () => { const m = zufall(2, 4), n = zufall(1, 3); return potTeil({ tex: `\\sqrt{a${ex(m)}} \\cdot \\sqrt[3]{a${ex(n)}}`, soll: `a^${kT(3 * m + 2 * n, 6)}`, vars: ['a'], tipps: ['Wurzeln als Potenzen schreiben, dann Exponenten addieren (Hauptnenner 6).'], loesung: pot('a', 3 * m + 2 * n, 6) }); }),
  als('negativ', () => { const p = zufall(1, 3), q = zufall(1, 3), r = zufall(1, 3), s = zufall(1, 3); return potTeil({ tex: `\\frac{a^{-${p}} b^{${q}}}{a^{${r}} b^{-${s}}}`, soll: `a^(${-p - r})*b^(${q + s})`, vars: ['a', 'b'], tipps: ['Für jede Basis: Exponent oben minus Exponent unten.'], loesung: `${pot('a', -p - r)}${pot('b', q + s)}`, falsch: [{ term: `a^(${r - p})*b^(${q - s})`, hinweis: 'Vorzeichen: Minus mal Minus beim Subtrahieren beachten.' }] }); }),
  als('negativ', () => { const k = zufall(2, 4), m = zufall(2, 5); return potTeil({ tex: `\\left(\\frac{a${ex(m)}}{b}\\right)^{-${k}}`, soll: `a^(${-m * k})*b^(${k})`, vars: ['a', 'b'], tipps: ['Negativer Exponent: Kehrwert, dann potenzieren.'], loesung: `${pot('a', -m * k)}${pot('b', k)}` }); }),
  als('wurzel', () => { const n = zufall(2, 4), m = zufall(1, 3); return potTeil({ tex: `\\frac{\\sqrt[${n}]{a${ex(m)}}}{a}`, soll: `a^${kT(m - n, n)}`, vars: ['a'], tipps: ['\\(\\frac{a^p}{a^1} = a^{p-1}\\)'], loesung: pot('a', m - n, n) }); }),
  als('wurzel', () => { const x = zufall(2, 5), y = wahl([1, 3]); return potTeil({ tex: `\\left(a^{${x}}\\right)^{\\frac{1}{2}} \\cdot a^{-\\frac{${y}}{2}}`, soll: `a^${kT(x - y, 2)}`, vars: ['a'], tipps: ['Erst die Klammer: \\(\\frac{1}{2} \\cdot x\\), dann addieren.'], loesung: pot('a', x - y, 2) }); }),
];

// ---------- weitere Aufgaben, damit jede Art drei eigene Stufen hat ----------
LEICHT.push(
  als('wurzel', () => { const k = zufall(2, 6); return potTeil({ tex: `\\sqrt{a^{${2 * k}}}`, soll: `a^${k}`, vars: ['a'], tipps: ['Die Quadratwurzel halbiert den Exponenten.', '\\(\\sqrt{a^m} = a^{\\frac{m}{2}}\\)'], loesung: `a^{\\frac{${2 * k}}{2}} = a^{${k}}` }); }),
  als('wurzel', () => { const k = zufall(2, 5), n = zufall(3, 5); return potTeil({ tex: `\\sqrt[${n}]{a^{${n * k}}}`, soll: `a^${k}`, vars: ['a'], tipps: ['\\(\\sqrt[n]{a^m} = a^{\\frac{m}{n}}\\)'], loesung: `a^{\\frac{${n * k}}{${n}}} = a^{${k}}` }); }),
  als('wurzel', () => { const n = zufall(2, 9); return potTeil({ tex: n === 2 ? '\\sqrt{a}' : `\\sqrt[${n}]{a}`, soll: `a^(1/${n})`, vars: ['a'], tipps: ['\\(\\sqrt[n]{a} = a^{\\frac{1}{n}}\\)'], loesung: `a^{\\frac{1}{${n}}}` }); }),
);
MITTEL.push(
  als('basis', () => { const m = zufall(2, 6), n = zufall(2, 6), p = zufall(2, m + n - 1); return potTeil({ tex: `\\frac{a^{${m}} \\cdot a^{${n}}}{a^{${p}}}`, soll: `a^${m + n - p}`, vars: ['a'], tipps: ['Erst den Zähler zusammenfassen.', 'Dann die Exponenten subtrahieren.'], loesung: `\\frac{a^{${m + n}}}{a^{${p}}} = ${pot('a', m + n - p)}` }); }),
  als('basis', () => { const m = zufall(4, 9), n = zufall(3, 7), p = zufall(1, m - 2), q = zufall(1, n - 2); return potTeil({ tex: `\\frac{a^{${m}} b^{${n}}}{a^{${p}} b^{${q}}}`, soll: `a^${m - p}*b^${n - q}`, vars: ['a', 'b'], tipps: ['Fasse jede Basis für sich zusammen.'], loesung: `${pot('a', m - p)}${pot('b', n - q)}` }); }),
  als('klammer', () => { const k = wahl([2, 3, 5]), m = zufall(2, 4); return potTeil({ tex: `\\left(${k}a^{${m}} b\\right)^{2}`, soll: `${k * k}*a^${2 * m}*b^2`, vars: ['a', 'b'], tipps: ['Auch die Zahl wird quadriert.'], loesung: `${k * k}a^{${2 * m}}b^{2}`, falsch: [{ term: `${2 * k}*a^${2 * m}*b^2`, hinweis: `\\(${k}^2\\) ist nicht \\(2 \\cdot ${k}\\).` }] }); }),
  als('klammer', () => { const m = zufall(2, 4), n = zufall(2, 4), k = zufall(2, 3); return potTeil({ tex: `\\left(\\frac{a^{${m}}}{b^{${n}}}\\right)^{${k}}`, soll: `a^${m * k}*b^(-${n * k})`, vars: ['a', 'b'], tipps: ['Zähler und Nenner einzeln potenzieren.'], loesung: `\\frac{a^{${m * k}}}{b^{${n * k}}}` }); }),
);
SCHWER.push(
  als('basis', () => { const m = zufall(3, 8), n = zufall(3, 8), p = zufall(1, 4), q = zufall(1, 4); return potTeil({ tex: `\\frac{a^{${m}} \\cdot a^{${n}}}{a^{${p}} \\cdot a \\cdot a^{${q}}}`, soll: `a^(${m + n - p - q - 1})`, vars: ['a'], tipps: ['Zähler und Nenner getrennt zusammenfassen.', 'Ein einzelnes \\(a\\) ist \\(a^1\\).'], loesung: `\\frac{a^{${m + n}}}{a^{${p + q + 1}}} = ${pot('a', m + n - p - q - 1)}` }); }),
  als('basis', () => { const n = zufall(2, 6), k = zufall(1, 4); return potTeil({ tex: `a^{n+${n}} : a^{n-${k}}`, soll: `a^${n + k}`, vars: ['a'], tipps: ['Exponenten subtrahieren, den zweiten in Klammern.', `\\((n+${n}) - (n-${k})\\)`], loesung: `a^{(n+${n}) - (n-${k})} = a^{${n + k}}` }); }),
  als('klammer', () => { const m = zufall(2, 4), k = wahl([2, 3]), p = zufall(1, 3); return potTeil({ tex: `\\frac{\\left(${k}a^{${m}}\\right)^{3}}{${k * k}a^{${p}}}`, soll: `${k}*a^${3 * m - p}`, vars: ['a'], tipps: ['Erst die Klammer potenzieren, auch die Zahl.', 'Dann Zahlen kürzen und Exponenten subtrahieren.'], loesung: `\\frac{${k ** 3}a^{${3 * m}}}{${k * k}a^{${p}}} = ${k}${pot('a', 3 * m - p)}` }); }),
  als('klammer', () => { const m = zufall(2, 4), n = zufall(2, 3); return potTeil({ tex: `\\left(a^{${m}} b\\right)^{${n}} \\cdot \\left(a b^{2}\\right)^{${n}}`, soll: `a^${(m + 1) * n}*b^${3 * n}`, vars: ['a', 'b'], tipps: ['Jede Klammer auflösen.', 'Dann gleiche Basen zusammenfassen.'], loesung: `a^{${m * n}}b^{${n}} \\cdot a^{${n}}b^{${2 * n}} = a^{${(m + 1) * n}}b^{${3 * n}}` }); }),
);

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
