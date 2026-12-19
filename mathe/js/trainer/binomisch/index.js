// Trainer: Binomische Formeln – ausmultiplizieren und faktorisieren

import { wahl, zufall, nichtNull, mischen, artZweig } from '../gemeinsam.js';
import { formTeil, teilAufgabe } from '../potenzen/gemeinsam.js';
import { summeTex, summeText } from '../terme/index.js';

export const titel = 'Binomische Formeln';
export const stufen = ['leicht', 'mittel', 'schwer'];

// (p·u + q·w)² usw. mit u, w Variablen oder '' (Zahl)
const glied = (k, v) => (v ? `${k === 1 ? '' : k === -1 ? '-' : k}${v}` : `${k}`);

function quadrat(p, u, q, w, plus) {
  const s = plus ? 1 : -1;
  const sq = (v) => (v ? `${v}^2` : '');
  const misch = u && w ? `${u}${w}` : u || w;
  const soll = [[p * p, sq(u)], [2 * p * q * s, misch], [q * q, sq(w)]];
  return { tex: `(${glied(p, u)} ${plus ? '+' : '-'} ${glied(q, w)})^2`, soll, inner: `(${p}*${u || 1}${plus ? '+' : '-'}${q}*${w || 1})^2` };
}

const FALSCH_QUADRAT = (p, u, q, w, plus) => [{ term: `${p * p}*${u || 1}^2 + ${q * q}*${w || 1}^2`, hinweis: 'Das gemischte Glied \\(2ab\\) fehlt.' }, ...(plus ? [] : [{ term: `${p * p}*${u || 1}^2 - ${2 * p * q}*${u || 1}*${w || 1} - ${q * q}*${w || 1}^2`, hinweis: 'Das letzte Glied \\(b^2\\) ist immer positiv.' }])];

const LEICHT = [
  () => { const a = zufall(1, 9); const Q = quadrat(1, 'x', a, '', true); return formTeil({ tex: Q.tex, soll: summeText(Q.soll), tipps: ['1. binomische Formel: \\((a + b)^2 = a^2 + 2ab + b^2\\)'], loesung: summeTex(Q.soll), falsch: FALSCH_QUADRAT(1, 'x', a, '', true) }); },
  () => { const a = zufall(1, 9); const Q = quadrat(1, 'x', a, '', false); return formTeil({ tex: Q.tex, soll: summeText(Q.soll), tipps: ['2. binomische Formel: \\((a - b)^2 = a^2 - 2ab + b^2\\)'], loesung: summeTex(Q.soll), falsch: FALSCH_QUADRAT(1, 'x', a, '', false) }); },
  () => { const a = zufall(1, 9); const soll = [[1, 'x^2'], [-a * a, '']]; return formTeil({ tex: `(x + ${a})(x - ${a})`, soll: summeText(soll), tipps: ['3. binomische Formel: \\((a + b)(a - b) = a^2 - b^2\\)'], loesung: summeTex(soll), falsch: [{ term: `x^2+${a * a}`, hinweis: 'Bei der 3. binomischen Formel steht ein Minus: \\(a^2 - b^2\\).' }] }); },
  () => { const a = zufall(1, 9); const Q = quadrat(1, 'y', a, '', Math.random() < 0.5); return formTeil({ tex: Q.tex, soll: summeText(Q.soll), vars: ['y'], tipps: ['\\((a \\pm b)^2 = a^2 \\pm 2ab + b^2\\)'], loesung: summeTex(Q.soll) }); },
];

const MITTEL = [
  () => { const p = zufall(2, 5), q = zufall(1, 7), plus = Math.random() < 0.5; const Q = quadrat(p, 'x', q, '', plus); return formTeil({ tex: Q.tex, soll: summeText(Q.soll), tipps: [`\\(a = ${p}x\\): Auch die \\(${p}\\) wird quadriert.`], loesung: summeTex(Q.soll), falsch: [{ term: `${p}*x^2 ${plus ? '+' : '-'} ${2 * p * q}*x + ${q * q}`, hinweis: `\\((${p}x)^2 = ${p * p}x^2\\) – die Zahl wird mitquadriert.` }, ...FALSCH_QUADRAT(p, 'x', q, '', plus)] }); },
  () => { const p = zufall(1, 4), q = zufall(1, 4), plus = Math.random() < 0.5; const Q = quadrat(p, 'a', q, 'b', plus); return formTeil({ tex: Q.tex, soll: summeText(Q.soll), vars: ['a', 'b'], tipps: ['\\((a \\pm b)^2 = a^2 \\pm 2ab + b^2\\) – mit Zahlen vor den Variablen.'], loesung: summeTex(Q.soll) }); },
  () => { const p = zufall(2, 5), q = zufall(1, 9); const soll = [[p * p, 'x^2'], [-q * q, '']]; return formTeil({ tex: `(${p}x + ${q})(${p}x - ${q})`, soll: summeText(soll), tipps: ['\\((a + b)(a - b) = a^2 - b^2\\)'], loesung: summeTex(soll) }); },
  () => { const a = zufall(1, 6), b = zufall(1, 6); const s1 = [[1, 'x^2'], [2 * a, 'x'], [a * a, '']], s2 = [[1, 'x^2'], [-2 * b, 'x'], [b * b, '']]; const soll = [[2, 'x^2'], [2 * a - 2 * b, 'x'], [a * a + b * b, '']]; return formTeil({ tex: `(x + ${a})^2 + (x - ${b})^2`, soll: summeText(soll), tipps: ['Beide Klammern einzeln ausrechnen, dann zusammenfassen.'], loesung: summeTex(soll), falsch: [{ term: `${summeText(s1)}-(${summeText(s2)})`, hinweis: 'Plus zwischen den Klammern.' }] }); },
];

const SCHWER = [
  () => { const a = zufall(1, 9), plus = Math.random() < 0.5; const Q = quadrat(1, 'x', a, '', plus); return formTeil({ tex: summeTex(Q.soll), soll: `(x${plus ? '+' : '-'}${a})^2`, form: 'produkt', tipps: [`\\(${a * a} = ${a}^2\\) und \\(${2 * a}x = 2 \\cdot x \\cdot ${a}\\) – welche binomische Formel?`], loesung: `(x ${plus ? '+' : '-'} ${a})^2` }); },
  () => { const a = zufall(2, 12); return formTeil({ tex: summeTex([[1, 'x^2'], [-a * a, '']]), soll: `(x+${a})*(x-${a})`, form: 'produkt', tipps: ['Differenz zweier Quadrate: 3. binomische Formel.'], loesung: `(x + ${a})(x - ${a})` }); },
  () => { const p = zufall(2, 5), q = zufall(1, 7), plus = Math.random() < 0.5; const Q = quadrat(p, 'x', q, '', plus); return formTeil({ tex: summeTex(Q.soll), soll: `(${p}*x${plus ? '+' : '-'}${q})^2`, form: 'produkt', tipps: [`\\(${p * p}x^2 = (${p}x)^2\\), \\(${q * q} = ${q}^2\\)`], loesung: `(${p}x ${plus ? '+' : '-'} ${q})^2` }); },
  () => { const p = zufall(2, 5), q = zufall(1, 5); return formTeil({ tex: summeTex([[p * p, 'a^2'], [-q * q, 'b^2']]), soll: `(${p}*a+${q}*b)*(${p}*a-${q}*b)`, vars: ['a', 'b'], form: 'produkt', tipps: [`\\(${p * p}a^2 = (${p}a)^2\\)`], loesung: `(${p}a + ${q === 1 ? '' : q}b)(${p}a - ${q === 1 ? '' : q}b)` }); },
];

function neueAufgabeStufe(stufe) {
  const vorrat = stufe === 'leicht' ? LEICHT : stufe === 'mittel' ? MITTEL : SCHWER;
  const teile = mischen(vorrat).slice(0, 4).map((g) => g());
  return teilAufgabe(stufe === 'schwer' ? 'Schreibe als Produkt (binomische Formeln rückwärts).' : 'Multipliziere mit den binomischen Formeln aus.', teile);
}

export { nichtNull, wahl };

// Aufgabenarten: jede Art entspricht einem Aufgabentyp (bisher über die Stufe gewählt)
export const arten = [
  { id: 'ausmultiplizieren', titel: 'Ausmultiplizieren' },
  { id: 'rueckwaerts', titel: 'Als Produkt schreiben' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { ausmultiplizieren: 'mittel', rueckwaerts: 'schwer' }, stufe));
  return neueAufgabeStufe(stufe);
}
