// Trainer: Bruchterme – Definitionsmenge, kürzen, addieren, multiplizieren und dividieren

import { Polynom } from '../../core/polynom.js';
import { zufall, nichtNull, termGleich, wahl } from '../gemeinsam.js';
import { zahlTeil } from '../potenzen/gemeinsam.js';
import { artAufgabe, ggt } from '../terme/helfer.js';

export const titel = 'Bruchterme';
export const stufen = ['leicht', 'mittel', 'schwer'];

const lin = (a) => new Polynom([a, 1]); // x + a
const lt = (a) => lin(a).tex();
const ls = (a) => `(x+(${a}))`;
const vz = (v) => `${v < 0 ? '-' : '+'} ${Math.abs(v)}`;

// Vollständig gekürzter Term als Antwort. Erkennt ungekürzte Antworten daran, dass sie mehr x
// oder größere Zahlen enthalten als die Musterlösung
function kurzTeil({ tex, soll, tipps, loesung, falsch = [], bruch = true }) {
  const zahlen = (s) => (s.replace(/\^\(?\d+\)?/g, '').match(/\d+/g) || []).map(Number);
  const grenze = Math.max(1, ...zahlen(soll), ...zahlen(loesung.replace(/[{}\\a-z]/g, ' ')));
  const xMax = Math.max((soll.match(/x/g) || []).length, (loesung.match(/x(?![a-z])/g) || []).length);
  return {
    art: 'term', tex, _soll: soll,
    eingabe: { art: 'felder', felder: [{ name: 'v', label: `${tex} =`, breit: true }] },
    pruefe: (w) => {
      const e = w.v.replace(/\s/g, '').replace(/·/g, '*').replace(/:/g, '/');
      if (!termGleich(e, soll, ['x'])) {
        for (const f of falsch) if (termGleich(e, f.term, ['x'])) return { ok: false, hinweis: f.hinweis };
        return { ok: false, hinweis: tipps[0] };
      }
      if ((e.match(/\//g) || []).length > (bruch ? 1 : 0)) return { ok: false, hinweis: bruch ? 'Richtig umgeformt. Fasse alles auf einem Bruchstrich zusammen.' : 'Richtig umgeformt. Kürze so weit, dass kein Bruch mehr übrig ist.' };
      if ((e.match(/x/g) || []).length > xMax || zahlen(e).some((n) => n > grenze)) return { ok: false, hinweis: 'Der Wert stimmt, aber du kannst noch kürzen oder zusammenfassen.' };
      return { ok: true };
    },
    tipps, loesung: `\\(${tex} = ${loesung}\\)`,
  };
}
const dq = (frage, soll, tipps, loesung, falsch = [], tex = 'x') => zahlTeil({ tex, frage, soll, label: '\\neq', tipps, loesung, falsch });
// Definitionslücke
const DEF = {
  leicht: [
    () => { const a = nichtNull(-9, 9), z = nichtNull(2, 9); return dq(`Welche Zahl darf man in \\(\\frac{${z}}{${lt(a)}}\\) nicht einsetzen?`, -a, ['Der Nenner darf nicht 0 werden.'], `x \\neq ${-a}, \\text{ denn dann ist der Nenner 0}`, [{ wert: a, hinweis: `Löse \\(${lt(a)} = 0\\) und achte auf das Vorzeichen.` }]); },
  ],
  mittel: [
    () => { const k = zufall(2, 5), a = nichtNull(-8, 8); return dq(`Welche Zahl darf man in \\(\\frac{x}{${k}x ${vz(k * a)}}\\) nicht einsetzen?`, -a, ['Setze den Nenner gleich 0 und löse nach \\(x\\).'], `x \\neq ${-a}, \\text{ denn } ${k} \\cdot (${-a}) ${vz(k * a)} = 0`); },
    () => { const a = zufall(2, 9); return dq(`Der Term \\(\\frac{x + 1}{x^2 - ${a * a}}\\) hat zwei Definitionslücken. Gib die positive an.`, a, ['Zerlege den Nenner mit der 3. binomischen Formel.'], `x \\neq ${a} \\text{ und } x \\neq ${-a}`); },
  ],
  schwer: [
    () => { const a = wahl([-9, -8, -7, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8, 9]); return dq(`Der Term \\(\\frac{3}{x^2 ${vz(a)}x}\\) hat zwei Definitionslücken: \\(0\\) und welche noch?`, -a, ['Klammere im Nenner \\(x\\) aus.'], `x^2 ${vz(a)}x = x(${lt(a)}), \\text{ also } x \\neq ${-a}`); },
    () => { const a = nichtNull(-6, 6), k = zufall(2, 4); return dq(`Welche Zahl darf man in \\(\\frac{5}{${new Polynom([k * a * a, 2 * k * a, k]).tex()}}\\) nicht einsetzen?`, -a, ['Klammere aus und nutze eine binomische Formel.'], `${k}(${lt(a)})^2 = 0 \\Rightarrow x = ${-a}`); },
  ],
};

const KUERZ = {
  leicht: [
    ...DEF.leicht,
    () => { const k = zufall(2, 9), n = zufall(2, 4); return kurzTeil({ tex: `\\frac{${k}x^{${n + 1}}}{${k}x}`, soll: `x^${n}`, bruch: false, tipps: ['Kürze die Zahl und die Variable getrennt.'], loesung: `x^{${n}}` }); },
    () => { const a = nichtNull(-6, 6), k = zufall(2, 6); return kurzTeil({ tex: `\\frac{${k}(${lt(a)})}{${lt(a)}}`, soll: `${k}`, bruch: false, tipps: ['Gleiche Klammern in Zähler und Nenner kürzen sich.'], loesung: `${k}` }); },
    () => { const k = zufall(2, 6), m = zufall(2, 5); return kurzTeil({ tex: `\\frac{${k * m}x^2}{${k}x}`, soll: `${m}*x`, bruch: false, tipps: ['Kürze die Zahlen und ein \\(x\\).'], loesung: `${m}x` }); },
  ],
  mittel: [
    ...DEF.mittel,
    () => { const a = zufall(1, 9), p = lin(a).mal(lin(-a)); return kurzTeil({ tex: `\\frac{${p.tex()}}{${lt(a)}}`, soll: `x-${a}`, bruch: false, tipps: ['Zerlege den Zähler mit der 3. binomischen Formel, dann kürzen.'], loesung: lt(-a) }); },
    () => { const a = nichtNull(-6, 6), k = zufall(2, 5); return kurzTeil({ tex: `\\frac{${new Polynom([k * a, k]).tex()}}{${lin(a).mal(lin(a)).tex()}}`, soll: `${k}/(x${a < 0 ? '-' : '+'}${Math.abs(a)})`, tipps: [`Zähler: \\(${k}\\) ausklammern. Nenner: binomische Formel.`], loesung: `\\frac{${k}}{${lt(a)}}` }); },
    () => { const k = zufall(2, 6), a = nichtNull(-7, 7); return kurzTeil({ tex: `\\frac{${new Polynom([0, k * a, k]).tex()}}{${new Polynom([k * a, k]).tex()}}`, soll: 'x', bruch: false, tipps: ['Klammere in Zähler und Nenner aus.'], loesung: 'x' }); },
  ],
  schwer: [
    ...DEF.schwer,
    () => { const a = nichtNull(-6, 6); return kurzTeil({ tex: `\\frac{${lin(a).mal(lin(a)).tex()}}{${lin(a).mal(lin(-a)).tex()}}`, soll: `(x${a < 0 ? '-' : '+'}${Math.abs(a)})/(x${a < 0 ? '+' : '-'}${Math.abs(a)})`, tipps: ['Oben eine binomische Formel, unten die 3. binomische Formel.'], loesung: `\\frac{${lt(a)}}{${lt(-a)}}`, falsch: [{ term: '-1', hinweis: 'Du darfst nicht einzelne Summanden wegkürzen, nur Faktoren.' }] }); },
    () => { const a = zufall(1, 7), k = zufall(2, 5); return kurzTeil({ tex: `\\frac{${new Polynom([k * a, -k]).tex()}}{${new Polynom([-a, 1]).tex()}}`, soll: `-${k}`, bruch: false, tipps: [`Klammere im Zähler \\(-${k}\\) aus.`], loesung: `-${k}`, falsch: [{ term: `${k}`, hinweis: 'Prüfe das Vorzeichen: \\(a - x = -(x - a)\\).' }] }); },
  ],
};

// ---------- Addieren und subtrahieren ----------
const ADD = {
  leicht: [
    () => { const a = nichtNull(1, 9), b = nichtNull(1, 9), m = wahl([1, 2, 3, 5]), n = m === 1 ? '' : m; const s = a + b, g = ggt(s, m); return kurzTeil({ tex: `\\frac{${a}}{${n}x} + \\frac{${b}}{${n}x}`, soll: m / g === 1 ? `${s / g}/x` : `${s / g}/(${m / g}*x)`, tipps: ['Gleiche Nenner: Zähler addieren, Nenner bleibt.', 'Kürze am Ende, wenn es geht.'], loesung: `\\frac{${s / g}}{${m / g === 1 ? '' : m / g}x}`, falsch: [{ term: `${s}/(${2 * m}*x)`, hinweis: 'Der Nenner bleibt gleich. Nur die Zähler werden addiert.' }] }); },
    () => { const a = nichtNull(-6, 6), b = zufall(2, 9), c = zufall(1, b - 1); return kurzTeil({ tex: `\\frac{${b}}{${lt(a)}} - \\frac{${c}}{${lt(a)}}`, soll: `${b - c}/${ls(a)}`, tipps: ['Gleiche Nenner: Zähler subtrahieren.'], loesung: `\\frac{${b - c}}{${lt(a)}}` }); },
  ],
  mittel: [
    () => { const a = nichtNull(1, 6), b = nichtNull(1, 9); return kurzTeil({ tex: `\\frac{${a}}{x} + \\frac{${b}}{x^2}`, soll: `(${a}*x+${b})/x^2`, tipps: ['Der Hauptnenner ist \\(x^2\\).', 'Erweitere den ersten Bruch mit \\(x\\).'], loesung: `\\frac{${a === 1 ? '' : a}x + ${b}}{x^{2}}` }); },
    () => { const [m, n] = wahl([[2, 3], [3, 4], [2, 5], [3, 5], [4, 5]]), a = zufall(1, 5), b = zufall(1, 5); const Z = a * n + b * m, N = m * n, g = ggt(Z, N); return kurzTeil({ tex: `\\frac{${a}}{${m}x} + \\frac{${b}}{${n}x}`, soll: N / g === 1 ? `${Z / g}/x` : `${Z / g}/(${N / g}*x)`, tipps: [`Der Hauptnenner ist \\(${N}x\\).`, 'Erweitere jeden Bruch passend.'], loesung: `\\frac{${Z / g}}{${N / g === 1 ? '' : N / g}x}` }); },
    () => { const a = nichtNull(-5, 5), k = zufall(2, 6); return kurzTeil({ tex: `\\frac{x}{${lt(a)}} + \\frac{${k}}{x}`, soll: `(x^2+${k}*x+(${k * a}))/(x*${ls(a)})`, tipps: ['Der Hauptnenner ist das Produkt beider Nenner.'], loesung: `\\frac{x^2 + ${k}x ${vz(k * a)}}{x(${lt(a)})}` }); },
  ],
  schwer: [
    () => { const a = nichtNull(-5, 5), b = nichtNull(-5, 5); if (a === b || a === -b) return ADD.schwer[0](); return kurzTeil({ tex: `\\frac{1}{${lt(a)}} + \\frac{1}{${lt(b)}}`, soll: `(2*x+(${a + b}))/(${ls(a)}*${ls(b)})`, tipps: ['Hauptnenner ist das Produkt beider Klammern.', 'Erweitere jeden Bruch mit dem fehlenden Faktor.'], loesung: `\\frac{2x ${vz(a + b)}}{(${lt(a)})(${lt(b)})}` }); },
    () => { const a = zufall(1, 6), k = zufall(2, 6); return kurzTeil({ tex: `\\frac{${k}}{${lt(-a)}} - \\frac{${k}}{${lt(a)}}`, soll: `${2 * k * a}/(x^2-${a * a})`, tipps: [`Der Hauptnenner ist \\((${lt(-a)})(${lt(a)})\\).`, 'Setze den zweiten Zähler in eine Klammer.'], loesung: `\\frac{${2 * k * a}}{x^2 - ${a * a}}` }); },
    () => { const a = nichtNull(-6, 6); return kurzTeil({ tex: `\\frac{x}{${lt(a)}} - \\frac{${-a}}{${lt(a)}}`.replace('- \\frac{-', '+ \\frac{'), soll: '1', bruch: false, tipps: ['Gleicher Nenner: Zähler zusammenfassen. Danach lässt sich kürzen.'], loesung: '1' }); },
  ],
};

// ---------- Multiplizieren und dividieren ----------
const MD = {
  leicht: [
    () => { const a = zufall(2, 7), b = zufall(2, 7), g = ggt(a, b); return kurzTeil({ tex: `\\frac{${a}}{x} \\cdot \\frac{x}{${b}}`, soll: b / g === 1 ? `${a / g}` : `${a / g}/${b / g}`, bruch: b / g !== 1, tipps: ['Zähler mal Zähler, Nenner mal Nenner. Kürze vor dem Ausrechnen.'], loesung: b / g === 1 ? `${a / g}` : `\\frac{${a / g}}{${b / g}}` }); },
    () => { const k = zufall(2, 6), m = zufall(2, 6); return kurzTeil({ tex: `\\frac{${k * m}}{x} : \\frac{${k}}{x}`, soll: `${m}`, bruch: false, tipps: ['Durch einen Bruch teilen heißt: mit dem Kehrwert multiplizieren.'], loesung: `${m}` }); },
    () => { const a = zufall(2, 9), b = zufall(2, 9); return kurzTeil({ tex: `\\frac{x}{${a}} \\cdot \\frac{x}{${b}}`, soll: `x^2/${a * b}`, tipps: ['Zähler mal Zähler, Nenner mal Nenner.'], loesung: `\\frac{x^{2}}{${a * b}}` }); },
  ],
  mittel: [
    () => { const a = nichtNull(-6, 6), k = zufall(2, 6); return kurzTeil({ tex: `\\frac{${lt(a)}}{${k}x} \\cdot \\frac{${k * 2}x^2}{${lt(a)}}`, soll: '2*x', bruch: false, tipps: ['Kürze erst, multipliziere dann.'], loesung: '2x' }); },
    () => { const k = zufall(2, 5), a = nichtNull(-6, 6), m = zufall(2, 5); return kurzTeil({ tex: `\\frac{${new Polynom([k * a, k]).tex()}}{x} : \\frac{${lt(a)}}{${m}x}`, soll: `${k * m}`, bruch: false, tipps: ['Mit dem Kehrwert multiplizieren.', 'Klammere dann aus und kürze.'], loesung: `${k * m}` }); },
    () => { const a = nichtNull(-6, 6), b = nichtNull(-6, 6); if (a === b) return MD.mittel[0](); return kurzTeil({ tex: `\\frac{x}{${lt(a)}} : \\frac{x^2}{${lt(b)}}`, soll: `${ls(b)}/(x*${ls(a)})`, tipps: ['Mit dem Kehrwert multiplizieren, dann ein \\(x\\) kürzen.'], loesung: `\\frac{${lt(b)}}{x(${lt(a)})}` }); },
  ],
  schwer: [
    () => { const a = zufall(2, 6), k = zufall(2, 5); return kurzTeil({ tex: `\\frac{x^2 - ${a * a}}{${k}x} \\cdot \\frac{${k * 2}x^2}{${lt(-a)}}`, soll: `2*x*${ls(a)}`, bruch: false, tipps: ['Erst faktorisieren und kürzen, dann multiplizieren.'], loesung: `2x(${lt(a)})` }); },
    () => { const k = zufall(2, 5), a = zufall(1, 6); return kurzTeil({ tex: `\\frac{${k}x}{x^2 - ${a * a}} : \\frac{${k}}{${lt(a)}}`, soll: `x/(x-${a})`, tipps: ['Mit dem Kehrwert multiplizieren.', 'Zerlege \\(x^2 - a^2\\) und kürze.'], loesung: `\\frac{x}{${lt(-a)}}` }); },
    () => { const a = nichtNull(-6, 6); return kurzTeil({ tex: `\\frac{${lin(a).mal(lin(a)).tex()}}{x} : \\frac{${lt(a)}}{x^2}`, soll: `x*${ls(a)}`, bruch: false, tipps: ['Im ersten Zähler steckt eine binomische Formel.'], loesung: `x(${lt(a)})` }); },
  ],
};

const POOLS = { kuerzen: KUERZ, vereinfachen: ADD, multdiv: MD };
const TEXTE = { kuerzen: 'Bestimme Definitionslücken bzw. kürze vollständig.', vereinfachen: 'Addiere bzw. subtrahiere und vereinfache (ein Bruchstrich).', multdiv: 'Multipliziere bzw. dividiere und kürze vollständig.', alle: 'Bearbeite die Aufgaben zu Bruchtermen.' };

export const arten = [
  { id: 'kuerzen', titel: 'Definitionslücke und Kürzen' },
  { id: 'vereinfachen', titel: 'Addieren und vereinfachen' },
  { id: 'multdiv', titel: 'Multiplizieren und dividieren' },
];
export const neueAufgabe = (stufe, art) => artAufgabe(POOLS, TEXTE, stufe, art);
