// Trainer: Terme umformen (zusammenfassen, ausmultiplizieren, ausklammern)

import { Polynom } from '../../core/polynom.js';
import { wahl, zufall, nichtNull, mischen, artZweig } from '../gemeinsam.js';
import { formTeil, teilAufgabe } from '../potenzen/gemeinsam.js';

export const titel = 'Terme umformen';
export const stufen = ['leicht', 'mittel', 'schwer'];

// Summe von Monomen: [[k, 'x'], [k, 'y'], [k, '']] → TeX und Text
export function summeTex(glieder) {
  const g = glieder.filter(([k]) => k !== 0);
  if (!g.length) return '0';
  return g.map(([k, v], i) => {
    const a = Math.abs(k), z = v && a === 1 ? '' : `${a}`;
    return `${i ? (k < 0 ? ' - ' : ' + ') : k < 0 ? '-' : ''}${z}${v.replace(/\^(\d)/g, '^{$1}')}`;
  }).join('');
}
export const summeText = (glieder) => glieder.filter(([k]) => k !== 0).map(([k, v]) => `(${k})${v ? `*${v}` : ''}`).join('+') || '0';
const kl = (k) => (k < 0 ? `(${k})` : `${k}`);
const lin = (a, b, v = 'x') => summeTex([[a, v], [b, '']]);

const LEICHT = [
  () => {
    const g = mischen([[nichtNull(-9, 9), 'x'], [nichtNull(-9, 9), 'y'], [nichtNull(-9, 9), 'x'], [nichtNull(-9, 9), 'y'], [zufall(-9, 9), '']]);
    const sx = g.filter(([, v]) => v === 'x').reduce((s, [k]) => s + k, 0), sy = g.filter(([, v]) => v === 'y').reduce((s, [k]) => s + k, 0), c = g.filter(([, v]) => !v).reduce((s, [k]) => s + k, 0);
    const soll = [[sx, 'x'], [sy, 'y'], [c, '']];
    return formTeil({ tex: summeTex(g), soll: summeText(soll), vars: ['x', 'y'], tipps: ['Gleichartige Terme zusammenfassen: \\(x\\) zu \\(x\\), \\(y\\) zu \\(y\\), Zahlen zu Zahlen.'], loesung: summeTex(soll) });
  },
  () => {
    const a = nichtNull(-6, 6), b = nichtNull(-6, 6), c = nichtNull(-5, 5);
    const g = [[a, 'x^2'], [b, 'x'], [c, 'x^2'], [nichtNull(-6, 6), 'x']];
    const soll = [[a + c, 'x^2'], [b + g[3][0], 'x']];
    return formTeil({ tex: summeTex(g), soll: summeText(soll), vars: ['x'], tipps: ['\\(x^2\\) und \\(x\\) sind verschiedene Terme – nur Gleichartiges zusammenfassen.'], loesung: summeTex(soll), falsch: [{ term: `(${a + c + b + g[3][0]})*x^3`, hinweis: '\\(x^2\\) und \\(x\\) lassen sich nicht zusammenfassen.' }] });
  },
  () => {
    const a = nichtNull(2, 6), b = nichtNull(2, 6);
    return formTeil({ tex: `${a}x \\cdot ${b}y`, soll: `${a * b}*x*y`, vars: ['x', 'y'], tipps: ['Zahlen multiplizieren, Variablen dahinter.'], loesung: `${a * b}xy` });
  },
  () => {
    const a = nichtNull(2, 6), b = zufall(1, 3), c = zufall(1, 3);
    return formTeil({ tex: `${a}x^{${b}} \\cdot x^{${c}}`, soll: `${a}*x^${b + c}`, vars: ['x'], tipps: ['Gleiche Basis: Exponenten addieren.'], loesung: `${a}x^{${b + c}}` });
  },
];

const MITTEL = [
  () => {
    const k = nichtNull(-5, 6), a = nichtNull(-4, 5), b = nichtNull(-6, 6), m = nichtNull(-4, 4), c = nichtNull(-3, 4), d = nichtNull(-6, 6);
    const p = new Polynom([b, a]).mal(k).sub(new Polynom([d, c]).mal(m));
    return formTeil({ tex: `${k}(${lin(a, b)}) - ${kl(m)}(${lin(c, d)})`, soll: p.toString(), tipps: ['Jeden Summanden in der Klammer mit dem Faktor davor multiplizieren – Minus vor der Klammer dreht alle Vorzeichen.'], loesung: p.tex(), falsch: [{ term: new Polynom([b, a]).mal(k).add(new Polynom([d, c]).mal(-m).mal(-1)).toString(), hinweis: 'Minus vor der Klammer: Alle Vorzeichen in der Klammer drehen sich.' }] });
  },
  () => {
    const a = nichtNull(-7, 7), b = nichtNull(-7, 7);
    const p = new Polynom([a, 1]).mal(new Polynom([b, 1]));
    return formTeil({ tex: `(${lin(1, a)})(${lin(1, b)})`, soll: p.toString(), tipps: ['Jeder mit jedem: \\(x \\cdot x + x \\cdot b + a \\cdot x + a \\cdot b\\).'], loesung: p.tex(), falsch: [{ term: `x^2+${a * b}`, hinweis: 'Die gemischten Glieder fehlen – jeder mit jedem multiplizieren.' }] });
  },
  () => {
    const a = nichtNull(2, 5), b = nichtNull(-6, 6), c = nichtNull(-4, 4), d = nichtNull(-6, 6);
    const p = new Polynom([b, a]).mal(new Polynom([d, c]));
    return formTeil({ tex: `(${lin(a, b)})(${lin(c, d)})`, soll: p.toString(), tipps: ['Jeden Summanden der ersten Klammer mit jedem der zweiten multiplizieren.'], loesung: p.tex() });
  },
  () => {
    const k = nichtNull(2, 5), a = nichtNull(-5, 5);
    const p = new Polynom([0, a, k]).mal(new Polynom([0, 1]));
    return formTeil({ tex: `x \\cdot (${summeTex([[k, 'x'], [a, '']])}) \\cdot x`, soll: `x*(${k}*x+(${a}))*x`, tipps: ['\\(x \\cdot x = x^2\\), dann ausmultiplizieren.'], loesung: p.tex() });
  },
];

const SCHWER = [
  () => {
    const g = zufall(2, 6), a = nichtNull(-5, 5), b = nichtNull(-5, 5);
    if (ggt(Math.abs(a), Math.abs(b)) !== 1) return SCHWER[0]();
    return formTeil({ tex: summeTex([[g * a, 'x^2'], [g * b, 'x']]), soll: `${g}*x*(${a}*x+(${b}))`, form: 'produkt', tipps: [`Gemeinsamer Faktor: \\(${g}x\\).`], loesung: `${g}x(${summeTex([[a, 'x'], [b, '']])})` });
  },
  () => {
    const g = zufall(2, 6), a = nichtNull(2, 5), b = nichtNull(-7, 7);
    if (ggt(a, Math.abs(b)) !== 1) return SCHWER[1]();
    return formTeil({ tex: summeTex([[g * a, 'ab'], [g * b, 'b']]), soll: `${g}*b*(${a}*a+(${b}))`, vars: ['a', 'b'], form: 'produkt', tipps: [`Gemeinsamer Faktor: \\(${g}b\\).`], loesung: `${g}b(${summeTex([[a, 'a'], [b, '']])})` });
  },
  () => {
    const a = nichtNull(-6, 6), b = nichtNull(-6, 6);
    if (a === -b) return SCHWER[2]();
    const p = new Polynom([-a, 1]).mal(new Polynom([-b, 1]));
    return formTeil({ tex: p.tex(), soll: `(x-(${a}))*(x-(${b}))`, form: 'produkt', tipps: [`Gesucht: zwei Zahlen mit Produkt \\(${p.koef(0).wert}\\) und Summe \\(${p.koef(1).wert}\\) (Satz von Vieta).`], loesung: `(${lin(1, -a)})(${lin(1, -b)})` });
  },
  () => {
    const k = zufall(2, 4), a = nichtNull(-4, 4), b = nichtNull(-6, 6);
    const p = new Polynom([b, a]).mal(k);
    return formTeil({ tex: `\\frac{${p.tex()}}{${k}} ${b < 0 ? '-' : '+'} ${Math.abs(b)}`, soll: `(${p.toString()})/${k}+(${b})`, tipps: ['Bruch kürzen: jeden Summanden durch den Nenner teilen.'], loesung: summeTex([[a, 'x'], [2 * b, '']]) });
  },
];
function ggt(a, b) { return b ? ggt(b, a % b) : a; }

function neueAufgabeStufe(stufe) {
  const vorrat = stufe === 'leicht' ? LEICHT : stufe === 'mittel' ? MITTEL : SCHWER;
  const teile = mischen(vorrat).slice(0, 4).map((g) => g());
  return teilAufgabe(stufe === 'schwer' ? 'Klammere aus, faktorisiere oder vereinfache.' : stufe === 'mittel' ? 'Multipliziere aus und fasse zusammen.' : 'Fasse zusammen.', teile);
}

// Aufgabenarten: jede Art entspricht einem Aufgabentyp (bisher über die Stufe gewählt)
export const arten = [
  { id: 'zusammenfassen', titel: 'Zusammenfassen' },
  { id: 'ausmultiplizieren', titel: 'Ausmultiplizieren' },
  { id: 'faktorisieren', titel: 'Ausklammern und faktorisieren' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { zusammenfassen: 'leicht', ausmultiplizieren: 'mittel', faktorisieren: 'schwer' }, stufe));
  return neueAufgabeStufe(stufe);
}
