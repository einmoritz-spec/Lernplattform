// Trainer: Bruchterme – Definitionsmenge, kürzen, addieren, multiplizieren

import { Polynom } from '../../core/polynom.js';
import { zufall, nichtNull, mischen, artZweig } from '../gemeinsam.js';
import { zahlTeil, formTeil, teilAufgabe } from '../potenzen/gemeinsam.js';

export const titel = 'Bruchterme';
export const stufen = ['leicht', 'mittel', 'schwer'];

const lin = (a) => new Polynom([a, 1]); // x + a
const lt = (a) => lin(a).tex();
const ls = (a) => `(x+(${a}))`;

const LEICHT = [
  () => { const a = nichtNull(-9, 9), z = nichtNull(2, 9); return zahlTeil({ tex: `\\frac{${z}}{${lt(a)}}:\\ x \\neq`, label: '', soll: -a, tipps: ['Der Nenner darf nicht 0 werden.'], loesung: `x \\neq ${-a}, \\text{ denn dann ist der Nenner } 0`, falsch: [{ wert: a, hinweis: `Setze \\(${lt(a)} = 0\\) – Vorzeichen beachten.` }] }); },
  () => { const k = zufall(2, 5), a = nichtNull(-8, 8); return zahlTeil({ tex: `\\frac{x}{${k}x ${a < 0 ? '-' : '+'} ${Math.abs(k * a)}}:\\ x \\neq`, label: '', soll: -a, tipps: ['Nenner gleich 0 setzen und nach \\(x\\) auflösen.'], loesung: `${k}x + ${k * a} = 0 \\Rightarrow x = ${-a}` }); },
  () => { const k = zufall(2, 9), n = zufall(2, 4); return formTeil({ tex: `\\frac{${k}x^{${n + 1}}}{${k}x}`, soll: `x^${n}`, form: 'summe', tipps: ['Gemeinsame Faktoren in Zähler und Nenner kürzen.'], loesung: `x^{${n}}` }); },
  () => { const a = nichtNull(-6, 6), k = zufall(2, 6); return formTeil({ tex: `\\frac{${k}(${lt(a)})}{${lt(a)}}`, soll: `${k}`, form: 'summe', vars: ['x'], tipps: ['Gleiche Klammern kürzen sich weg (für \\(x\\) aus der Definitionsmenge).'], loesung: `${k}` }); },
];

const MITTEL = [
  () => { const a = zufall(1, 9); const p = lin(a).mal(lin(-a)); return formTeil({ tex: `\\frac{${p.tex()}}{${lt(a)}}`, soll: `x-${a}`, tipps: ['Zähler mit der 3. binomischen Formel faktorisieren, dann kürzen.'], loesung: lt(-a) }); },
  () => { const a = nichtNull(-6, 6), k = zufall(2, 5); const z = new Polynom([k * a, k]); return formTeil({ tex: `\\frac{${z.tex()}}{${lin(a).mal(lin(a)).tex()}}`, soll: `${k}/(x+(${a}))`, form: 'bruch', tipps: [`Zähler: \\(${k}\\) ausklammern, Nenner: binomische Formel.`], loesung: `\\frac{${k}}{${lt(a)}}` }); },
  () => { const n = zufall(2, 6), a = nichtNull(1, 7), b = nichtNull(1, 7); return formTeil({ tex: `\\frac{${a}}{${n}x} + \\frac{${b}}{${n}x}`, soll: `${a + b}/(${n}*x)`, form: 'bruch', tipps: ['Gleiche Nenner: Zähler addieren, Nenner bleibt.'], loesung: `\\frac{${a + b}}{${n}x}`, falsch: [{ term: `${a + b}/(${2 * n}*x)`, hinweis: 'Der Nenner bleibt gleich – nur die Zähler addieren.' }] }); },
  () => { const a = nichtNull(1, 6), b = nichtNull(1, 6); return formTeil({ tex: `\\frac{${a}}{x} + \\frac{${b}}{x^2}`, soll: `(${a}*x+${b})/x^2`, form: 'bruch', tipps: ['Hauptnenner \\(x^2\\): den ersten Bruch mit \\(x\\) erweitern.'], loesung: `\\frac{${a}x + ${b}}{x^2}` }); },
];

const SCHWER = [
  () => { const a = nichtNull(-5, 5), b = nichtNull(-5, 5); if (a === b) return SCHWER[0](); return formTeil({ tex: `\\frac{1}{${lt(a)}} + \\frac{1}{${lt(b)}}`, soll: `1/${ls(a)}+1/${ls(b)}`, form: 'bruch', tipps: ['Hauptnenner: \\((x+a)(x+b)\\). Jeden Bruch mit dem fehlenden Faktor erweitern.'], loesung: `\\frac{2x ${a + b < 0 ? '-' : '+'} ${Math.abs(a + b)}}{(${lt(a)})(${lt(b)})}` }); },
  () => { const a = nichtNull(-5, 5), k = zufall(2, 6); return formTeil({ tex: `\\frac{x^2 - ${a * a}}{${k}x} \\cdot \\frac{${k * 2}x^2}{${lt(-a)}}`.replace('- 0', ''), soll: `2*x*${ls(a)}`, tipps: ['Erst faktorisieren und kürzen, dann multiplizieren.'], loesung: `2x(${lt(a)}) = 2x^2 ${2 * a < 0 ? '-' : '+'} ${Math.abs(2 * a)}x`, form: 'summe' }); },
  () => { const a = nichtNull(-5, 5); return formTeil({ tex: `\\frac{x}{${lt(a)}} - \\frac{${a === 0 ? 1 : -a}}{${lt(a)}}`.replace('- \\frac{-', '+ \\frac{'), soll: '1', form: 'summe', vars: ['x'], tipps: ['Gleicher Nenner: Zähler subtrahieren – vielleicht lässt sich danach kürzen.'], loesung: `\\frac{${lt(a)}}{${lt(a)}} = 1` }); },
  () => { const k = zufall(2, 5), a = nichtNull(1, 6); return formTeil({ tex: `\\frac{${k}x}{x^2 - ${a * a}} : \\frac{${k}}{${lt(a)}}`, soll: `x/(x-${a})`, form: 'bruch', tipps: ['Mit dem Kehrwert multiplizieren, Nenner faktorisieren, kürzen.'], loesung: `\\frac{x}{${lt(-a)}}` }); },
];

function neueAufgabeStufe(stufe) {
  const vorrat = stufe === 'leicht' ? LEICHT : stufe === 'mittel' ? MITTEL : SCHWER;
  return teilAufgabe(stufe === 'leicht' ? 'Bestimme die Definitionslücke bzw. kürze.' : 'Vereinfache so weit wie möglich (ein Bruchstrich).', mischen(vorrat).slice(0, 4).map((g) => g()));
}

// Aufgabenarten: jede Art entspricht einem Aufgabentyp (bisher über die Stufe gewählt)
export const arten = [
  { id: 'kuerzen', titel: 'Definitionslücke und Kürzen' },
  { id: 'vereinfachen', titel: 'Addieren und vereinfachen' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { kuerzen: 'leicht', vereinfachen: 'mittel' }, stufe));
  return neueAufgabeStufe(stufe);
}
