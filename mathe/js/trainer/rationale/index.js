// Trainer: Rechnen mit rationalen Zahlen (Vorzeichen, Brüche, Vorrangregeln)

import { Bruch } from '../../core/bruch.js';
import { zufall, nichtNull, mischen, T } from '../gemeinsam.js';
import { zahlTeil, teilAufgabe } from '../potenzen/gemeinsam.js';

export const titel = 'Rechnen mit rationalen Zahlen';
export const stufen = ['leicht', 'mittel', 'schwer'];

const k = (v) => (v < 0 ? `(${v})` : `${v}`);
const kb = (b) => (b.wert < 0 ? `\\left(${b.tex()}\\right)` : b.tex());
const bruch = () => { let n; do n = zufall(2, 9); while (false); return new Bruch(nichtNull(-n + 1, n - 1) || 1, n); };

const LEICHT = [
  () => { const a = nichtNull(-12, 12), b = nichtNull(-12, 12); return zahlTeil({ tex: `${a} + ${k(b)}`, soll: a + b, tipps: ['Plus eine negative Zahl heißt: subtrahieren.'], loesung: `${a} + ${k(b)} = ${a + b}` }); },
  () => { const a = nichtNull(-12, 12), b = nichtNull(-12, 12); return zahlTeil({ tex: `${a} - ${k(b)}`, soll: a - b, tipps: ['Minus eine negative Zahl heißt: addieren.'], loesung: `${a} - ${k(b)} = ${a - b}`, falsch: [{ wert: a + b, hinweis: 'Minus mal Minus wird Plus: \\(-(-b) = +b\\).' }] }); },
  () => { const a = nichtNull(-9, 9), b = nichtNull(-9, 9); return zahlTeil({ tex: `${k(a)} \\cdot ${k(b)}`, soll: a * b, tipps: ['Gleiche Vorzeichen → positiv, verschiedene → negativ.'], loesung: `${a * b}`, falsch: [{ wert: -a * b, hinweis: 'Vorzeichenregel: gleiche Vorzeichen ergeben Plus.' }] }); },
  () => { const b = nichtNull(-9, 9), q = nichtNull(-9, 9); return zahlTeil({ tex: `${k(b * q)} : ${k(b)}`, soll: q, tipps: ['Beim Teilen gilt dieselbe Vorzeichenregel wie beim Multiplizieren.'], loesung: `${q}`, falsch: [{ wert: -q, hinweis: 'Vorzeichenregel beachten.' }] }); },
  () => { const a = nichtNull(-9, 9), b = nichtNull(2, 6), c = nichtNull(-6, 6); return zahlTeil({ tex: `${a} + ${b} \\cdot ${k(c)}`, soll: a + b * c, tipps: ['Punkt vor Strich.'], loesung: `${a} + ${b * c < 0 ? `(${b * c})` : b * c} = ${a + b * c}`, falsch: [{ wert: (a + b) * c, hinweis: 'Punkt- vor Strichrechnung: erst \\(\\cdot\\), dann \\(+\\).' }] }); },
];

const MITTEL = [
  () => { const p = bruch(), q = bruch(); const s = p.add(q); return zahlTeil({ tex: `${p.tex()} + ${kb(q)}`, soll: s.wert, tipps: ['Hauptnenner bilden, dann Zähler addieren.'], loesung: `${p.tex()} + ${kb(q)} = ${s.tex()}`, falsch: [{ wert: (p.z + q.z) / (p.n + q.n), hinweis: 'Nenner werden nicht addiert – erst gleichnamig machen.' }] }); },
  () => { const p = bruch(), q = bruch(); const s = p.sub(q); return zahlTeil({ tex: `${p.tex()} - ${kb(q)}`, soll: s.wert, tipps: ['Gleichnamig machen; Minus einer negativen Zahl wird Plus.'], loesung: `${s.tex()}` }); },
  () => { const p = bruch(), q = bruch(); const s = p.mul(q); return zahlTeil({ tex: `${kb(p)} \\cdot ${kb(q)}`, soll: s.wert, tipps: ['Zähler mal Zähler, Nenner mal Nenner – dann kürzen.'], loesung: `${s.tex()}` }); },
  () => { const p = bruch(), q = bruch(); const s = p.div(q); return zahlTeil({ tex: `${kb(p)} : ${kb(q)}`, soll: s.wert, tipps: ['Durch einen Bruch teilen = mit dem Kehrwert multiplizieren.'], loesung: `${kb(p)} \\cdot ${kb(new Bruch(1).div(q))} = ${s.tex()}`, falsch: [{ wert: p.mul(q).wert, hinweis: 'Mit dem Kehrwert multiplizieren, nicht mit dem Bruch selbst.' }] }); },
  () => { const a = zufall(1, 9) / 10 * (Math.random() < 0.5 ? -1 : 1), b = zufall(11, 49) / 10; const s = +(a * b).toFixed(4); return zahlTeil({ tex: `${String(a).replace('.', '{,}')} \\cdot ${String(b).replace('.', '{,}')}`, soll: s, tol: 1e-9, tipps: ['Ohne Komma rechnen, dann so viele Nachkommastellen wie beide Faktoren zusammen.'], loesung: `${String(s).replace('.', '{,}')}` }); },
];

const SCHWER = [
  () => { const a = zufall(2, 4), n = zufall(2, 3); return zahlTeil({ tex: `-${a}^{${n}} + (-${a})^{${n}}`, soll: -(a ** n) + (-a) ** n, tipps: [`\\(-${a}^{${n}}\\): Erst potenzieren, dann das Minus. \\((-${a})^{${n}}\\): Die Klammer wird potenziert.`], loesung: `${-(a ** n)} + ${k((-a) ** n)} = ${-(a ** n) + (-a) ** n}` }); },
  () => { const a = nichtNull(-6, 6), b = nichtNull(-5, 5), c = nichtNull(2, 4), d = nichtNull(-5, 5); return zahlTeil({ tex: `${a} - ${c} \\cdot (${b} - ${k(d)})`, soll: a - c * (b - d), tipps: ['Klammer zuerst, dann Punkt vor Strich.'], loesung: `${a} - ${c} \\cdot ${k(b - d)} = ${a - c * (b - d)}`, falsch: [{ wert: (a - c) * (b - d), hinweis: 'Punkt vor Strich: Erst \\(\\cdot\\), dann \\(-\\).' }] }); },
  () => { const p = bruch(), q = bruch(), r = bruch(); const s = p.add(q.mul(r)); return zahlTeil({ tex: `${p.tex()} + ${kb(q)} \\cdot ${kb(r)}`, soll: s.wert, tipps: ['Punkt vor Strich – erst multiplizieren.'], loesung: `${s.tex()}`, falsch: [{ wert: p.add(q).mul(r).wert, hinweis: 'Punkt vor Strich: Erst multiplizieren.' }] }); },
  () => { const p = bruch(); const s = p.mul(p); return zahlTeil({ tex: `\\left(${p.tex()}\\right)^2`, soll: s.wert, tipps: ['Zähler und Nenner quadrieren; ein negatives Vorzeichen fällt weg.'], loesung: `${s.tex()}` }); },
  () => { const a = nichtNull(-6, 6), b = nichtNull(-6, 6); const s = (a * a - b) / 2; return zahlTeil({ tex: `\\frac{${k(a)}^2 - ${k(b)}}{2}`, soll: s, tipps: ['Erst den Zähler ausrechnen.'], loesung: `\\frac{${a * a - b}}{2} = ${new Bruch(a * a - b, 2).tex()}` }); },
];

export function neueAufgabe(stufe) {
  const vorrat = stufe === 'leicht' ? LEICHT : stufe === 'mittel' ? MITTEL : SCHWER;
  return teilAufgabe(stufe === 'mittel' ? 'Berechne. Brüche bitte gekürzt (z. B. -7/12).' : 'Berechne.', mischen(vorrat).slice(0, 4).map((g) => g()));
}

export { T };
