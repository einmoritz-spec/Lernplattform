// Trainer: Rechnen mit rationalen Zahlen (Vorzeichen, Brüche, Vorrangregeln)

import { Bruch } from '../../core/bruch.js';
import { zufall, nichtNull, mischen, wahl, dezTex, T } from '../gemeinsam.js';
import { zahlTeil, teilAufgabe, als, artTeile } from '../potenzen/gemeinsam.js';

export const titel = 'Rechnen mit rationalen Zahlen';
export const stufen = ['leicht', 'mittel', 'schwer'];

const k = (v) => (v < 0 ? `(${v})` : `${v}`);
const kb = (b) => (b.wert < 0 ? `\\left(${b.tex()}\\right)` : b.tex());
const bruch = () => { let n; do n = zufall(2, 9); while (false); return new Bruch(nichtNull(-n + 1, n - 1) || 1, n); };

const LEICHT = [
  als('addsub', () => { const a = nichtNull(-12, 12), b = nichtNull(-12, 12); return zahlTeil({ tex: `${a} + ${k(b)}`, soll: a + b, tipps: ['Plus eine negative Zahl heißt: subtrahieren.'], loesung: `${a} + ${k(b)} = ${a + b}` }); }),
  als('addsub', () => { const a = nichtNull(-12, 12), b = nichtNull(-12, 12); return zahlTeil({ tex: `${a} - ${k(b)}`, soll: a - b, tipps: ['Minus eine negative Zahl heißt: addieren.'], loesung: `${a} - ${k(b)} = ${a - b}`, falsch: [{ wert: a + b, hinweis: 'Minus mal Minus wird Plus: \\(-(-b) = +b\\).' }] }); }),
  als('multdiv', () => { const a = nichtNull(-9, 9), b = nichtNull(-9, 9); return zahlTeil({ tex: `${k(a)} \\cdot ${k(b)}`, soll: a * b, tipps: ['Gleiche Vorzeichen → positiv, verschiedene → negativ.'], loesung: `${a * b}`, falsch: [{ wert: -a * b, hinweis: 'Vorzeichenregel: gleiche Vorzeichen ergeben Plus.' }] }); }),
  als('multdiv', () => { const b = nichtNull(-9, 9), q = nichtNull(-9, 9); return zahlTeil({ tex: `${k(b * q)} : ${k(b)}`, soll: q, tipps: ['Beim Teilen gilt dieselbe Vorzeichenregel wie beim Multiplizieren.'], loesung: `${q}`, falsch: [{ wert: -q, hinweis: 'Vorzeichenregel beachten.' }] }); }),
  als('vorrang', () => { const a = nichtNull(-9, 9), b = nichtNull(2, 6), c = nichtNull(-6, 6); return zahlTeil({ tex: `${a} + ${b} \\cdot ${k(c)}`, soll: a + b * c, tipps: ['Punkt vor Strich.'], loesung: `${a} + ${b * c < 0 ? `(${b * c})` : b * c} = ${a + b * c}`, falsch: [{ wert: (a + b) * c, hinweis: 'Punkt- vor Strichrechnung: erst \\(\\cdot\\), dann \\(+\\).' }] }); }),
];

const EXTRA = {
  leicht: [
    als('potenz', () => { const a = nichtNull(-5, 5), n = wahl([2, 3]); return zahlTeil({ tex: `${k(a)}^{${n}}`, soll: a ** n, tipps: ['Gerade Hochzahl → positiv, ungerade Hochzahl → das Vorzeichen bleibt.'], loesung: `${Array(n).fill(k(a)).join(' \\cdot ')} = ${a ** n}`, falsch: [{ wert: -(a ** n), hinweis: 'Vorzeichen prüfen: Minus mal Minus ergibt Plus.' }] }); }),
    als('wurzel', () => { const a = zufall(2, 15); return zahlTeil({ tex: `\\sqrt{${a * a}}`, soll: a, tipps: ['Welche positive Zahl mal sich selbst ergibt die Zahl unter der Wurzel?'], loesung: `\\sqrt{${a * a}} = ${a}, \\text{ denn } ${a}^2 = ${a * a}` }); }),
    als('wurzel', () => { const a = zufall(2, 9); return zahlTeil({ tex: `\\sqrt{${a * a * 100}}`, soll: a * 10, tipps: [`\\(\\sqrt{${a * a} \\cdot 100} = \\sqrt{${a * a}} \\cdot \\sqrt{100}\\)`], loesung: `${a} \\cdot 10 = ${a * 10}` }); }),
  ],
  mittel: [
    als('wurzel', () => { const a = zufall(1, 9); return zahlTeil({ tex: `\\sqrt{${dezTex((a * a) / 100, 2)}}`, soll: a / 10, tipps: ['Kommastellen: Die Wurzel hat halb so viele Nachkommastellen.'], loesung: `\\sqrt{${dezTex((a * a) / 100, 2)}} = ${dezTex(a / 10, 1)}` }); }),
    als('wurzel', () => { const z = zufall(1, 7), n = z + zufall(1, 5); return zahlTeil({ tex: `\\sqrt{\\frac{${z * z}}{${n * n}}}`, soll: z / n, tipps: ['Wurzel aus Zähler und Nenner einzeln ziehen.'], loesung: `\\frac{${z}}{${n}}` }); }),
    als('potenz', () => { const p = bruch(), n = wahl([2, 3]); const w = p.wert ** n; return zahlTeil({ tex: `\\left(${p.tex()}\\right)^{${n}}`, soll: w, tol: 1e-9, tipps: ['Zähler und Nenner einzeln potenzieren, Vorzeichen beachten.'], loesung: `${new Bruch(p.z ** n, p.n ** n).tex()}` }); }),
  ],
  schwer: [
    als('wurzel', () => { const a = wahl([2, 3, 5, 7, 10, 20, 50, 70]); return zahlTeil({ titel: 'Näherungswert', frage: `Berechne einen Näherungswert für \\(\\sqrt{${a}}\\) auf zwei Nachkommastellen.`, tex: `\\sqrt{${a}}`, soll: Math.sqrt(a), runden: true, tipps: [`\\(\\sqrt{${a}}\\) liegt zwischen \\(${Math.floor(Math.sqrt(a))}\\) und \\(${Math.floor(Math.sqrt(a)) + 1}\\).`, 'Mit dem Taschenrechner oder durch Intervallschachtelung.'], loesung: `\\sqrt{${a}} \\approx ${dezTex(Math.sqrt(a), 2)}` }); }),
    als('wurzel', () => { const a = zufall(3, 12); return zahlTeil({ tex: `\\sqrt{${a * a}} - \\sqrt{${a * a * 4}} + (-${a})^2`, soll: a - 2 * a + a * a, tipps: ['Erst die Wurzeln und die Potenz einzeln ausrechnen.'], loesung: `${a} - ${2 * a} + ${a * a} = ${a * a - a}` }); }),
    als('potenz', () => { const a = zufall(2, 5), e = zufall(11, 20); const w = (-1) ** e * a * a - (-a) ** 3; return zahlTeil({ tex: `(-1)^{${e}} \\cdot ${a}^2 - (-${a})^3`, soll: w, tipps: [`\\((-1)^{${e}} = ${(-1) ** e}\\), weil ${e} ${e % 2 ? 'ungerade' : 'gerade'} ist.`, `\\((-${a})^3 = ${-(a ** 3)}\\)`], loesung: `${(-1) ** e} \\cdot ${a * a} - (${-(a ** 3)}) = ${w}` }); }),
  ],
};

const MITTEL = [
  als('addsub', () => { const p = bruch(), q = bruch(); const s = p.add(q); return zahlTeil({ tex: `${p.tex()} + ${kb(q)}`, soll: s.wert, tipps: ['Hauptnenner bilden, dann Zähler addieren.'], loesung: `${p.tex()} + ${kb(q)} = ${s.tex()}`, falsch: [{ wert: (p.z + q.z) / (p.n + q.n), hinweis: 'Nenner werden nicht addiert – erst gleichnamig machen.' }] }); }),
  als('addsub', () => { const p = bruch(), q = bruch(); const s = p.sub(q); return zahlTeil({ tex: `${p.tex()} - ${kb(q)}`, soll: s.wert, tipps: ['Gleichnamig machen; Minus einer negativen Zahl wird Plus.'], loesung: `${s.tex()}` }); }),
  als('multdiv', () => { const p = bruch(), q = bruch(); const s = p.mul(q); return zahlTeil({ tex: `${kb(p)} \\cdot ${kb(q)}`, soll: s.wert, tipps: ['Zähler mal Zähler, Nenner mal Nenner – dann kürzen.'], loesung: `${s.tex()}` }); }),
  als('multdiv', () => { const p = bruch(), q = bruch(); const s = p.div(q); return zahlTeil({ tex: `${kb(p)} : ${kb(q)}`, soll: s.wert, tipps: ['Durch einen Bruch teilen = mit dem Kehrwert multiplizieren.'], loesung: `${kb(p)} \\cdot ${kb(new Bruch(1).div(q))} = ${s.tex()}`, falsch: [{ wert: p.mul(q).wert, hinweis: 'Mit dem Kehrwert multiplizieren, nicht mit dem Bruch selbst.' }] }); }),
  als('multdiv', () => { const a = zufall(1, 9) / 10 * (Math.random() < 0.5 ? -1 : 1), b = zufall(11, 49) / 10; const s = +(a * b).toFixed(4); return zahlTeil({ tex: `${String(a).replace('.', '{,}')} \\cdot ${String(b).replace('.', '{,}')}`, soll: s, tol: 1e-9, tipps: ['Ohne Komma rechnen, dann so viele Nachkommastellen wie beide Faktoren zusammen.'], loesung: `${String(s).replace('.', '{,}')}` }); }),
];

const SCHWER = [
  als('potenz', () => { const a = zufall(2, 4), n = zufall(2, 3); return zahlTeil({ tex: `-${a}^{${n}} + (-${a})^{${n}}`, soll: -(a ** n) + (-a) ** n, tipps: [`\\(-${a}^{${n}}\\): Erst potenzieren, dann das Minus. \\((-${a})^{${n}}\\): Die Klammer wird potenziert.`], loesung: `${-(a ** n)} + ${k((-a) ** n)} = ${-(a ** n) + (-a) ** n}` }); }),
  als('vorrang', () => { const a = nichtNull(-6, 6), b = nichtNull(-5, 5), c = nichtNull(2, 4), d = nichtNull(-5, 5); return zahlTeil({ tex: `${a} - ${c} \\cdot (${b} - ${k(d)})`, soll: a - c * (b - d), tipps: ['Klammer zuerst, dann Punkt vor Strich.'], loesung: `${a} - ${c} \\cdot ${k(b - d)} = ${a - c * (b - d)}`, falsch: [{ wert: (a - c) * (b - d), hinweis: 'Punkt vor Strich: Erst \\(\\cdot\\), dann \\(-\\).' }] }); }),
  als('vorrang', () => { const p = bruch(), q = bruch(), r = bruch(); const s = p.add(q.mul(r)); return zahlTeil({ tex: `${p.tex()} + ${kb(q)} \\cdot ${kb(r)}`, soll: s.wert, tipps: ['Punkt vor Strich – erst multiplizieren.'], loesung: `${s.tex()}`, falsch: [{ wert: p.add(q).mul(r).wert, hinweis: 'Punkt vor Strich: Erst multiplizieren.' }] }); }),
  als('potenz', () => { const p = bruch(); const s = p.mul(p); return zahlTeil({ tex: `\\left(${p.tex()}\\right)^2`, soll: s.wert, tipps: ['Zähler und Nenner quadrieren; ein negatives Vorzeichen fällt weg.'], loesung: `${s.tex()}` }); }),
  als('vorrang', () => { const a = nichtNull(-6, 6), b = nichtNull(-6, 6); const s = (a * a - b) / 2; return zahlTeil({ tex: `\\frac{${k(a)}^2 - ${k(b)}}{2}`, soll: s, tipps: ['Erst den Zähler ausrechnen.'], loesung: `\\frac{${a * a - b}}{2} = ${new Bruch(a * a - b, 2).tex()}` }); }),
];

export const arten = [
  { id: 'addsub', titel: 'Addieren und subtrahieren' },
  { id: 'multdiv', titel: 'Multiplizieren und dividieren' },
  { id: 'vorrang', titel: 'Klammern und Vorrangregeln' },
  { id: 'potenz', titel: 'Potenzen mit negativer Basis' },
  { id: 'wurzel', titel: 'Quadratwurzeln und Näherungswerte' },
];

export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(arten).id;
  if (art) return teilAufgabe(art === 'wurzel' ? 'Ziehe die Wurzel bzw. berechne.' : 'Berechne. Brüche bitte gekürzt (z. B. -7/12).', artTeile({ leicht: [...LEICHT, ...EXTRA.leicht], mittel: [...MITTEL, ...EXTRA.mittel], schwer: [...SCHWER, ...EXTRA.schwer] }, stufe, art));
  const vorrat = stufe === 'leicht' ? LEICHT : stufe === 'mittel' ? MITTEL : SCHWER;
  return teilAufgabe(stufe === 'mittel' ? 'Berechne. Brüche bitte gekürzt (z. B. -7/12).' : 'Berechne.', mischen(vorrat).slice(0, 4).map((g) => g()));
}

export { T };
