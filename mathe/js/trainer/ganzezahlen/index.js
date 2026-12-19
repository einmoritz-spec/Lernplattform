// Trainer: Negative Zahlen – Zahlengerade, Vergleichen, Addieren und Subtrahieren

import { FARBEN } from '../../ui/grafik.js';
import { wahl, zufall, nichtNull, artZweig } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Negative Zahlen';
export const stufen = ['leicht', 'mittel', 'schwer'];

const k = (v) => (v < 0 ? `(${v})` : String(v)).replace('-', '−');
const m = (v) => String(v).replace('-', '−');

function gerade(punkte) {
  const L = (p, q, f, br = 2) => ({ punkte: [p, q], farbe: f, fuellen: false, breite: br });
  const ticks = []; const texte = [];
  for (let i = -10; i <= 10; i++) { ticks.push(L([i, -0.25], [i, 0.25], '#64748b', i === 0 ? 2.4 : 1.4)); if (i % 2 === 0) texte.push({ x: i, y: -0.9, text: m(i), farbe: '#475569' }); }
  const pt = Object.entries(punkte);
  return { raster: false, funktionen: [], polygone: [L([-10.6, 0], [10.6, 0], '#0f172a', 2), ...ticks], texte: [...texte, ...pt.map(([n, x], i) => ({ x, y: 0.95, text: n, farbe: FARBEN[i % 3] }))], punkte: pt.map(([, x], i) => ({ x, y: 0, farbe: FARBEN[i % 3], r: 6 })), mitte: { x: 0, y: 0 }, einheiten: { x: 24, y: 9 } };
}

function neueAufgabeStufe(stufe) {
  if (stufe === 'leicht') {
    let a, b; do { a = zufall(-9, 9); b = zufall(-9, 9); } while (a === b || Math.abs(a - b) < 2);
    return folge({ text: 'Lies die Punkte \\(A\\) und \\(B\\) auf der Zahlengeraden ab.', tex: null, grafik: gerade({ A: a, B: b }), schritte: [
      zahlSchritt({ id: 'a', titel: 'Ablesen', frage: 'Welche Zahlen gehören zu \\(A\\) und \\(B\\)?', felder: [{ label: 'A =', soll: a }, { label: 'B =', soll: b }], tipps: ['Links von 0 stehen die negativen Zahlen.'], loesung: `\\(A = ${m(a)},\\ B = ${m(b)}\\)` }),
      auswahlSchritt({ id: 'g', titel: 'Vergleichen', frage: 'Welche Zahl ist größer?', optionen: [{ id: 'A', text: `A (${m(a)})` }, { id: 'B', text: `B (${m(b)})` }], soll: a > b ? 'A' : 'B', tipps: ['Auf der Zahlengeraden ist die Zahl weiter rechts größer.'], loesung: `${a > b ? 'A' : 'B'} liegt weiter rechts.` }),
      zahlSchritt({ id: 'd', titel: 'Abstand', frage: 'Wie weit liegen \\(A\\) und \\(B\\) auseinander?', felder: [{ label: 'Abstand =', soll: Math.abs(a - b) }], tipps: ['Schritte von einem Punkt zum anderen zählen.'], loesung: `\\(${Math.abs(a - b)}\\)` }),
    ] });
  }
  if (stufe === 'mittel') {
    const t0 = zufall(-8, 6), dt1 = nichtNull(-9, 9), t1 = t0 + dt1;
    const a = zufall(-9, -1), b = zufall(2, 9);
    return folge({ text: 'Rechne.', tex: null, schritte: [
      zahlSchritt({ id: 'p', titel: 'Addieren', frage: `\\(${m(a)} + ${b} = ?\\)`, felder: [{ label: '=', soll: a + b }], tipps: ['Von der negativen Zahl aus nach rechts gehen.'], loesung: `\\(${m(a + b)}\\)` }),
      zahlSchritt({ id: 's', titel: 'Subtrahieren', frage: `\\(${m(a)} - ${b} = ?\\)`, felder: [{ label: '=', soll: a - b }], tipps: ['Subtrahieren heißt nach links gehen.'], loesung: `\\(${m(a - b)}\\)` }),
      zahlSchritt({ id: 't', titel: 'Temperatur', frage: `Die Temperatur ändert sich von \\(${m(t0)}\\,^\\circ\\text{C}\\) auf \\(${m(t1)}\\,^\\circ\\text{C}\\). Um wie viel ${dt1 > 0 ? 'steigt' : 'sinkt'} sie? (Gib die Änderung mit Vorzeichen an.)`, felder: [{ label: 'Änderung =', soll: dt1, nach: '^\\circ\\text{C}' }], tipps: ['Endwert minus Anfangswert.'], loesung: `\\(${m(t1)} - ${k(t0)} = ${m(dt1)}\\)` }),
    ] });
  }
  const a = zufall(-9, 9), b = nichtNull(-9, 9), c = nichtNull(-6, 6);
  return folge({ text: 'Rechne mit Vorzeichen.', tex: null, schritte: [
    zahlSchritt({ id: 'k', titel: 'Minus Minus', frage: `\\(${m(a)} - ${k(b)} = ?\\)`, felder: [{ label: '=', soll: a - b }], tipps: ['Minus eine negative Zahl ist Plus: \\(a - (-b) = a + b\\).'], loesung: `\\(${m(a - b)}\\)` }),
    zahlSchritt({ id: 'm', titel: 'Malnehmen', frage: `\\(${k(b)} \\cdot ${k(c)} = ?\\)`, felder: [{ label: '=', soll: b * c }], tipps: ['Gleiche Vorzeichen: Ergebnis positiv. Verschiedene Vorzeichen: negativ.'], loesung: `\\(${m(b * c)}\\)` }),
    zahlSchritt({ id: 'd', titel: 'Teilen', frage: `\\(${m(b * c * 2)} : ${k(c)} = ?\\)`, felder: [{ label: '=', soll: b * 2 }], tipps: ['Dieselbe Vorzeichenregel wie beim Malnehmen.'], loesung: `\\(${m(b * 2)}\\)` }),
  ] });
}

// Aufgabenarten: jede Art entspricht einem Aufgabentyp (bisher über die Stufe gewählt)
export const arten = [
  { id: 'zahlengerade', titel: 'Zahlengerade' },
  { id: 'addieren', titel: 'Addieren und Subtrahieren' },
  { id: 'multiplizieren', titel: 'Malnehmen und Teilen' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { zahlengerade: 'leicht', addieren: 'mittel', multiplizieren: 'schwer' }, stufe));
  return neueAufgabeStufe(stufe);
}
