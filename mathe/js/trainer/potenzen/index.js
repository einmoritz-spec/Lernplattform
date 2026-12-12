// Trainer: Potenz- und Wurzelgesetze

import { wahl, zufall, mischen } from '../gemeinsam.js';
import { termTeil, teilAufgabe } from './gemeinsam.js';

export const titel = 'Potenzgesetze';
export const stufen = ['leicht', 'mittel', 'schwer'];

const ex = (n) => (n === 1 ? '' : `^{${n}}`);
const exT = (n) => (n === 1 ? '' : `^(${n})`);
const fr = (z, n) => { const g = ggt(Math.abs(z), n); z /= g; n /= g; return n === 1 ? `${z}` : `\\frac{${z}}{${n}}`; };
const frT = (z, n) => `(${z}/${n})`;
function ggt(a, b) { return b ? ggt(b, a % b) : a; }
const pot = (v, z, n = 1) => { const g = ggt(Math.abs(z), n); z /= g; n /= g; return z === 0 ? '1' : n === 1 ? `${v}${ex(z)}` : `${v}^{${fr(z, n)}}`; };

const LEICHT = [
  () => { const m = zufall(2, 9), n = zufall(2, 9); return termTeil({ tex: `a${ex(m)} \\cdot a${ex(n)}`, soll: `a^${m + n}`, vars: ['a'], tipps: ['Gleiche Basis multiplizieren: Exponenten addieren.'], loesung: pot('a', m + n), falsch: [{ term: `a^${m * n}`, hinweis: 'Beim Multiplizieren werden die Exponenten addiert, nicht multipliziert.' }] }); },
  () => { const n = zufall(2, 6), m = n + zufall(1, 7); return termTeil({ tex: `\\frac{a${ex(m)}}{a${ex(n)}}`, soll: `a^${m - n}`, vars: ['a'], tipps: ['Gleiche Basis dividieren: Exponenten subtrahieren.'], loesung: pot('a', m - n), falsch: [{ term: `a^(${m}/${n})`, hinweis: 'Exponenten subtrahieren, nicht teilen.' }] }); },
  () => { const m = zufall(2, 5), n = zufall(2, 4); return termTeil({ tex: `\\left(a${ex(m)}\\right)${ex(n)}`, soll: `a^${m * n}`, vars: ['a'], tipps: ['Potenz potenzieren: Exponenten multiplizieren.'], loesung: pot('a', m * n), falsch: [{ term: `a^${m + n}`, hinweis: 'Beim Potenzieren werden die Exponenten multipliziert.' }] }); },
  () => { const k = zufall(2, 3), m = zufall(2, 4), n = zufall(2, 3); return termTeil({ tex: `\\left(${k}a${ex(m)}\\right)${ex(n)}`, soll: `${k ** n}*a^${m * n}`, vars: ['a'], tipps: ['Jeder Faktor in der Klammer wird potenziert – auch die Zahl.'], loesung: `${k ** n}${pot('a', m * n)}`, falsch: [{ term: `${k}*a^${m * n}`, hinweis: `Auch die \\(${k}\\) wird hoch \\(${n}\\) genommen.` }] }); },
  () => { const m = zufall(2, 6); return termTeil({ tex: `a${ex(m)} \\cdot b${ex(m)}`, soll: `(a*b)^${m}`, vars: ['a', 'b'], tipps: ['Gleiche Exponenten: \\(a^n \\cdot b^n = (ab)^n\\).'], loesung: `(ab)${ex(m)}` }); },
];

const MITTEL = [
  () => { const m = zufall(2, 6), n = -zufall(1, 8); return termTeil({ tex: `a${ex(m)} \\cdot a${ex(n)}`, soll: `a^(${m + n})`, vars: ['a'], tipps: ['Exponenten addieren – negative Exponenten mit Vorzeichen.'], loesung: pot('a', m + n) }); },
  () => { const m = zufall(2, 5), n = zufall(1, 3), p = zufall(1, 4); return termTeil({ tex: `\\frac{\\left(a${ex(m)}\\right)${ex(n)}}{a${ex(p)}}`, soll: `a^(${m * n - p})`, vars: ['a'], tipps: ['Erst Klammer, dann teilen.'], loesung: pot('a', m * n - p) }); },
  () => { const m = zufall(1, 3), n = -zufall(1, 2), k = zufall(2, 3); return termTeil({ tex: `\\left(a${ex(m)} b${ex(n)}\\right)${ex(k)}`, soll: `a^(${m * k})*b^(${n * k})`, vars: ['a', 'b'], tipps: ['Jeden Faktor einzeln potenzieren.'], loesung: `${pot('a', m * k)}${pot('b', n * k)}` }); },
  () => { const n = wahl([2, 3]), m = n * zufall(2, 4); return termTeil({ tex: `\\sqrt${n === 3 ? '[3]' : ''}{a${ex(m)}}`, soll: `a^(${m / n})`, vars: ['a'], tipps: [`\\(\\sqrt[n]{a^m} = a^{\\frac{m}{n}}\\)`], loesung: pot('a', m / n) }); },
  () => { const z1 = wahl([1, 3, 5]), z2 = wahl([1, 3, 5]); return termTeil({ tex: `a^{\\frac{${z1}}{2}} \\cdot a^{\\frac{${z2}}{2}}`, soll: `a^(${(z1 + z2) / 2})`, vars: ['a'], tipps: ['Exponenten addieren: \\(\\frac{1}{2} + \\frac{3}{2} = 2\\)'], loesung: pot('a', z1 + z2, 2) }); },
];

const SCHWER = [
  () => { const m = zufall(2, 4), n = zufall(1, 3); return termTeil({ tex: `\\sqrt{a${ex(m)}} \\cdot \\sqrt[3]{a${ex(n)}}`, soll: `a^(${m}/2+${n}/3)`, vars: ['a'], tipps: ['Wurzeln als Potenzen schreiben, dann Exponenten addieren (Hauptnenner 6).'], loesung: pot('a', 3 * m + 2 * n, 6) }); },
  () => { const p = zufall(1, 3), q = zufall(1, 3), r = zufall(1, 3), s = zufall(1, 3); return termTeil({ tex: `\\frac{a^{-${p}} b^{${q}}}{a^{${r}} b^{-${s}}}`, soll: `a^(${-p - r})*b^(${q + s})`, vars: ['a', 'b'], tipps: ['Für jede Basis: Exponent oben minus Exponent unten.'], loesung: `${pot('a', -p - r)}${pot('b', q + s)}`, falsch: [{ term: `a^(${r - p})*b^(${q - s})`, hinweis: 'Vorzeichen: Minus mal Minus beim Subtrahieren beachten.' }] }); },
  () => { const k = zufall(2, 4), m = zufall(2, 5); return termTeil({ tex: `\\left(\\frac{a${ex(m)}}{b}\\right)^{-${k}}`, soll: `a^(${-m * k})*b^(${k})`, vars: ['a', 'b'], tipps: ['Negativer Exponent: Kehrwert, dann potenzieren.'], loesung: `${pot('a', -m * k)}${pot('b', k)}` }); },
  () => { const n = zufall(2, 4), m = zufall(1, 3); return termTeil({ tex: `\\frac{\\sqrt[${n}]{a${ex(m)}}}{a}`, soll: `a^(${m}/${n}-1)`, vars: ['a'], tipps: ['\\(\\frac{a^p}{a^1} = a^{p-1}\\)'], loesung: pot('a', m - n, n) }); },
  () => { const x = zufall(2, 4), y = zufall(1, 3); return termTeil({ tex: `\\left(a^{${x}}\\right)^{\\frac{1}{2}} \\cdot a^{-\\frac{${y}}{2}}`, soll: `a^(${x}/2-${y}/2)`, vars: ['a'], tipps: ['Erst die Klammer: \\(\\frac{1}{2} \\cdot x\\), dann addieren.'], loesung: pot('a', x - y, 2) }); },
];

export function neueAufgabe(stufe) {
  const vorrat = stufe === 'leicht' ? LEICHT : stufe === 'mittel' ? MITTEL : SCHWER;
  const teile = mischen(vorrat).slice(0, 4).map((g) => g());
  return teilAufgabe('Vereinfache so weit wie möglich. Schreibe das Ergebnis als Potenz (\\(a > 0,\\ b > 0\\)).', teile);
}

export { exT, frT };
