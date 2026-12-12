// Trainer: Besondere Punkte und Linien im Dreieck
import { zufall, wahl, mischen } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Besondere Punkte im Dreieck';
export const stufen = ['leicht', 'mittel', 'schwer'];
const LINIEN = [{ id: 'm', text: 'Mittelsenkrechten' }, { id: 'w', text: 'Winkelhalbierenden' }, { id: 'h', text: 'Höhen' }, { id: 's', text: 'Seitenhalbierenden' }];
const PUNKTE = [
  { f: 'Der Umkreismittelpunkt', soll: 'm', l: 'Er hat von allen drei Ecken gleichen Abstand – das gilt auf jeder Mittelsenkrechten.' },
  { f: 'Der Inkreismittelpunkt', soll: 'w', l: 'Er hat von allen drei Seiten gleichen Abstand – das gilt auf jeder Winkelhalbierenden.' },
  { f: 'Der Schwerpunkt', soll: 's', l: 'Die Seitenhalbierenden schneiden sich im Schwerpunkt und teilen sich dort 2:1.' },
  { f: 'Der Höhenschnittpunkt', soll: 'h', l: 'Die drei Höhen schneiden sich in einem Punkt.' },
];
const PYTH = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15]];

export function neueAufgabe(stufe) {
  if (stufe === 'leicht') {
    return folge({ text: 'Welche Linien schneiden sich im jeweiligen Punkt des Dreiecks?', schritte: mischen(PUNKTE).slice(0, 3).map((p, i) =>
      auswahlSchritt({ id: `p${i}`, titel: p.f.replace('Der ', ''), frage: `${p.f} ist der Schnittpunkt der …`, optionen: LINIEN, soll: p.soll, tipps: ['Überlege, welche Eigenschaft der Punkt haben soll (gleicher Abstand zu Ecken, zu Seiten, …).'], loesung: p.l })) });
  }
  if (stufe === 'mittel') {
    const [a, b, c] = wahl(PYTH);
    return folge({ text: `Ein Dreieck ist rechtwinklig mit den Katheten \\(a = ${a}\\) cm und \\(b = ${b}\\) cm.`, schritte: [
      zahlSchritt({ id: 'c', titel: 'Hypotenuse', frage: 'Berechne die Hypotenuse \\(c\\) in cm.', felder: [{ label: 'c =', soll: c }], tipps: ['Satz des Pythagoras.'], loesung: `\\(c = \\sqrt{${a}^2 + ${b}^2} = ${c}\\)` }),
      zahlSchritt({ id: 'R', titel: 'Umkreisradius', frage: 'Der Umkreismittelpunkt liegt auf der Hypotenuse (Thales). Wie groß ist der Umkreisradius \\(R\\) in cm?', felder: [{ label: 'R =', soll: c / 2 }], tipps: ['Der Mittelpunkt halbiert die Hypotenuse.'], loesung: `\\(R = \\frac{c}{2} = ${c / 2}\\)` }),
      zahlSchritt({ id: 'r', titel: 'Inkreisradius', frage: 'Berechne den Inkreisradius \\(r = \\frac{a + b - c}{2}\\) in cm.', felder: [{ label: 'r =', soll: (a + b - c) / 2 }], tipps: ['Formel für rechtwinklige Dreiecke einsetzen.'], loesung: `\\(r = \\frac{${a} + ${b} - ${c}}{2} = ${(a + b - c) / 2}\\)` }),
    ] });
  }
  const al = 2 * zufall(15, 40), be = 2 * zufall(15, 40), ga = 180 - al - be;
  if (ga >= 90 || ga <= 10) return neueAufgabe(stufe);
  return folge({ text: `Im Dreieck \\(ABC\\) ist \\(\\alpha = ${al}^\\circ\\) und \\(\\beta = ${be}^\\circ\\). \\(I\\) ist der Inkreismittelpunkt, \\(M\\) der Umkreismittelpunkt.`, schritte: [
    zahlSchritt({ id: 'g', titel: 'Dritter Winkel', frage: 'Berechne \\(\\gamma\\) in Grad.', felder: [{ label: '\\gamma =', soll: ga, nach: '^\\circ' }], tipps: ['Winkelsumme 180°.'], loesung: `\\(\\gamma = 180^\\circ - ${al}^\\circ - ${be}^\\circ = ${ga}^\\circ\\)` }),
    zahlSchritt({ id: 'i', titel: 'Winkel am Inkreismittelpunkt', frage: 'Berechne \\(\\angle AIB\\) in Grad.', felder: [{ label: '\\angle AIB =', soll: 90 + ga / 2, nach: '^\\circ' }], tipps: ['\\(I\\) liegt auf den Winkelhalbierenden: im Dreieck \\(ABI\\) sind die Winkel \\(\\frac{\\alpha}{2}\\) und \\(\\frac{\\beta}{2}\\).'], loesung: `\\(180^\\circ - \\frac{${al}^\\circ}{2} - \\frac{${be}^\\circ}{2} = ${90 + ga / 2}^\\circ\\)` }),
    zahlSchritt({ id: 'm', titel: 'Winkel am Umkreismittelpunkt', frage: 'Berechne \\(\\angle AMB\\) in Grad.', felder: [{ label: '\\angle AMB =', soll: 2 * ga, nach: '^\\circ' }], tipps: ['Zentriwinkelsatz: Der Mittelpunktswinkel ist doppelt so groß wie der Umfangswinkel \\(\\gamma\\).'], loesung: `\\(2 \\cdot ${ga}^\\circ = ${2 * ga}^\\circ\\)` }),
  ] });
}
