// Trainer: Koordinatensystem – Punkte ablesen, Quadranten, Spiegeln, Rechteck ergänzen
import { FARBEN } from '../../ui/grafik.js';
import { zufall, wahl, nichtNull, artZweig } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Koordinatensystem';
export const stufen = ['leicht', 'mittel', 'schwer'];
const m = (v) => String(v).replace('-', '−');
const P = (n, p) => `${n}(${m(p[0])} \\mid ${m(p[1])})`;

function bild(punkte, polygon) {
  return { funktionen: [], polygone: polygon ? [{ punkte: [...punkte, punkte[0]], farbe: FARBEN[0], fuellen: true, breite: 2.5 }] : [],
    texte: punkte.map((p, i) => ({ x: p[0] + 0.35, y: p[1] + 0.55, text: 'ABCD'[i], farbe: FARBEN[0] })),
    punkte: punkte.map(([x, y]) => ({ x, y, farbe: FARBEN[0], r: 5 })),
    mitte: { x: 0, y: 0 }, einheiten: { x: 14, y: 14 } };
}
const Q = [{ id: '1', text: 'I (x > 0, y > 0)' }, { id: '2', text: 'II (x < 0, y > 0)' }, { id: '3', text: 'III (x < 0, y < 0)' }, { id: '4', text: 'IV (x > 0, y < 0)' }];
const quadrant = ([x, y]) => (x > 0 ? (y > 0 ? '1' : '4') : (y > 0 ? '2' : '3'));

function neueAufgabeStufe(stufe) {
  if (stufe === 'leicht') {
    const A = [nichtNull(-6, 6), nichtNull(-6, 6)];
    return folge({ text: 'Lies die Koordinaten des Punktes \\(A\\) ab.', grafik: bild([A]), schritte: [
      zahlSchritt({ id: 'k', titel: 'Koordinaten', frage: 'Erst nach rechts/links (x), dann nach oben/unten (y).', felder: [{ label: 'x =', soll: A[0] }, { label: 'y =', soll: A[1] }], tipps: ['x-Wert: auf der waagrechten Achse ablesen, y-Wert: auf der senkrechten.'], loesung: `\\(${P('A', A)}\\)` }),
      auswahlSchritt({ id: 'q', titel: 'Quadrant', frage: 'In welchem Quadranten liegt \\(A\\)?', optionen: Q, soll: quadrant(A), tipps: ['Die Quadranten werden gegen den Uhrzeigersinn nummeriert, oben rechts beginnt I.'], loesung: `Vorzeichen \\((${A[0] > 0 ? '+' : '-'} \\mid ${A[1] > 0 ? '+' : '-'})\\) → Quadrant ${['', 'I', 'II', 'III', 'IV'][+quadrant(A)]}` }),
    ] });
  }
  if (stufe === 'mittel') {
    const A = [nichtNull(-6, 6), nichtNull(-6, 6)], ax = wahl(['x', 'y']);
    const B = ax === 'x' ? [A[0], -A[1]] : [-A[0], A[1]];
    return folge({ text: `Spiegle \\(A\\) an der \\(${ax}\\)-Achse.`, tex: P('A', A), grafik: bild([A]), schritte: [
      zahlSchritt({ id: 'b', titel: 'Spiegelpunkt', frage: 'Welche Koordinaten hat \\(A\'\\)?', felder: [{ label: "x_{A'} =", soll: B[0] }, { label: "y_{A'} =", soll: B[1] }], tipps: [ax === 'x' ? 'An der x-Achse ändert sich nur das Vorzeichen von y.' : 'An der y-Achse ändert sich nur das Vorzeichen von x.'], loesung: `\\(${P("A'", B)}\\)` }),
      auswahlSchritt({ id: 'q', titel: 'Quadrant', frage: "In welchem Quadranten liegt \\(A'\\)?", optionen: Q, soll: quadrant(B), tipps: ['Vorzeichen von x und y ansehen.'], loesung: `Quadrant ${['', 'I', 'II', 'III', 'IV'][+quadrant(B)]}` }),
    ] });
  }
  const x0 = zufall(-6, 2), y0 = zufall(-6, 2), a = zufall(3, 6), b = zufall(2, 5);
  const pts = [[x0, y0], [x0 + a, y0], [x0 + a, y0 + b]], D = [x0, y0 + b];
  return folge({ text: 'Die Punkte \\(A\\), \\(B\\), \\(C\\) sind drei Ecken eines Rechtecks \\(ABCD\\).', tex: `${P('A', pts[0])},\\ ${P('B', pts[1])},\\ ${P('C', pts[2])}`, grafik: bild(pts, false), schritte: [
    zahlSchritt({ id: 'd', titel: 'Vierte Ecke', frage: 'Bestimme die Koordinaten von \\(D\\).', felder: [{ label: 'x_D =', soll: D[0] }, { label: 'y_D =', soll: D[1] }], tipps: ['\\(D\\) hat die x-Koordinate von \\(A\\) und die y-Koordinate von \\(C\\).'], loesung: `\\(${P('D', D)}\\)` }),
    zahlSchritt({ id: 'u', titel: 'Seitenlängen', frage: 'Wie lang sind \\(\\overline{AB}\\) und \\(\\overline{BC}\\) (in Kästchen)?', felder: [{ label: '|AB| =', soll: a }, { label: '|BC| =', soll: b }], tipps: ['Unterschied der x-Werte bzw. y-Werte.'], loesung: `\\(|AB| = ${a}\\), \\(|BC| = ${b}\\)` }),
    zahlSchritt({ id: 'f', titel: 'Flächeninhalt', frage: 'Berechne den Flächeninhalt (in Kästchen²).', felder: [{ label: 'A =', soll: a * b }], tipps: ['Länge mal Breite.'], loesung: `\\(${a} \\cdot ${b} = ${a * b}\\)` }),
  ] });
}

// Aufgabenarten: jede Art entspricht einem Aufgabentyp (bisher über die Stufe gewählt)
export const arten = [
  { id: 'ablesen', titel: 'Koordinaten ablesen' },
  { id: 'spiegeln', titel: 'An einer Achse spiegeln' },
  { id: 'rechteck', titel: 'Rechteck ergänzen' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { ablesen: 'leicht', spiegeln: 'mittel', rechteck: 'schwer' }, stufe));
  return neueAufgabeStufe(stufe);
}
