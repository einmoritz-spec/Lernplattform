// Trainer: Besondere Punkte und Linien im Dreieck
import { zufall, wahl, mischen, artZweig } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Besondere Punkte im Dreieck';
export const stufen = ['leicht', 'mittel', 'schwer'];
const LINIEN = [{ id: 'm', text: 'Mittelsenkrechten' }, { id: 'w', text: 'Winkelhalbierenden' }, { id: 'h', text: 'Höhen' }, { id: 's', text: 'Seitenhalbierenden' }];
const PUNKTE = [
  { f: 'Der Umkreismittelpunkt', kurz: 'Umkreismittelpunkt', soll: 'm', eig: 'von allen drei Ecken gleich weit entfernt ist', l: 'Er hat von allen drei Ecken gleichen Abstand – das gilt auf jeder Mittelsenkrechten.' },
  { f: 'Der Inkreismittelpunkt', kurz: 'Inkreismittelpunkt', soll: 'w', eig: 'von allen drei Seiten gleich weit entfernt ist', l: 'Er hat von allen drei Seiten gleichen Abstand – das gilt auf jeder Winkelhalbierenden.' },
  { f: 'Der Schwerpunkt', kurz: 'Schwerpunkt', soll: 's', eig: 'jede Seitenhalbierende im Verhältnis 2 : 1 teilt', l: 'Die Seitenhalbierenden schneiden sich im Schwerpunkt und teilen sich dort 2:1.' },
  { f: 'Der Höhenschnittpunkt', kurz: 'Höhenschnittpunkt', soll: 'h', eig: null, l: 'Die drei Höhen schneiden sich in einem Punkt.' },
];
const LINIE_NAME = { m: 'Mittelsenkrechten', w: 'Winkelhalbierenden', h: 'Höhen', s: 'Seitenhalbierenden' };
const PUNKT_OPT = PUNKTE.map((p) => ({ id: p.soll, text: p.kurz }));
// Rechtwinklige Dreiecke (a, b, c); r = (a + b - c)/2 ist immer ganzzahlig
const PYTH = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [12, 16, 20], [15, 20, 25], [7, 24, 25], [10, 24, 26], [20, 21, 29], [9, 40, 41], [12, 35, 37], [18, 24, 30], [15, 36, 39]];

// Eine Frage zu einem Punkt: Form A (Punkt -> Linien), B (Eigenschaft -> Linien), C (Linien -> Punkt)
function punktFrage(p, i) {
  const formen = p.eig ? ['A', 'B', 'C'] : ['A', 'C'];
  const form = wahl(formen);
  if (form === 'C') {
    return auswahlSchritt({ id: `p${i}`, titel: LINIE_NAME[p.soll], frage: `Die ${LINIE_NAME[p.soll]} eines Dreiecks schneiden sich im …`, optionen: PUNKT_OPT, soll: p.soll, tipps: ['Überlege, welche Eigenschaft der Schnittpunkt dieser Linien hat.'], loesung: `${p.f} – ${p.l[0].toLowerCase()}${p.l.slice(1)}` });
  }
  const frage = form === 'A' ? `${p.f} ist der Schnittpunkt der …` : `Welche Linien schneiden sich in dem Punkt, der ${p.eig}?`;
  return auswahlSchritt({ id: `p${i}`, titel: p.kurz, frage, optionen: LINIEN, soll: p.soll, tipps: ['Überlege, welche Eigenschaft der Punkt haben soll (gleicher Abstand zu Ecken, zu Seiten, …).'], loesung: p.l });
}

function neueAufgabeStufe(stufe) {
  if (stufe === 'leicht') {
    return folge({ text: 'Beantworte die Fragen zu den besonderen Punkten im Dreieck.', schritte: mischen(PUNKTE).slice(0, 3).map((p, i) => punktFrage(p, i)) });
  }
  if (stufe === 'mittel') {
    const [x, y, c] = wahl(PYTH), tausch = wahl([true, false]);
    const [a, b] = tausch ? [y, x] : [x, y];
    const R = c / 2, r = (a + b - c) / 2;
    const schrittR = zahlSchritt({ id: 'R', titel: 'Umkreisradius', frage: 'Der Umkreismittelpunkt liegt auf der Hypotenuse (Thales). Wie groß ist der Umkreisradius \\(R\\) in cm?', felder: [{ label: 'R =', soll: R }], tipps: ['Der Mittelpunkt halbiert die Hypotenuse.'], loesung: `\\(R = \\frac{c}{2} = ${String(R).replace('.', '{,}')}\\)` });
    const schrittr = zahlSchritt({ id: 'r', titel: 'Inkreisradius', frage: 'Berechne den Inkreisradius \\(r = \\frac{a + b - c}{2}\\) in cm.', felder: [{ label: 'r =', soll: r }], tipps: ['Formel für rechtwinklige Dreiecke einsetzen.'], loesung: `\\(r = \\frac{${a} + ${b} - ${c}}{2} = ${r}\\)` });
    if (wahl([true, false])) {
      return folge({ text: `Ein Dreieck ist rechtwinklig mit den Katheten \\(a = ${a}\\) cm und \\(b = ${b}\\) cm.`, schritte: [
        zahlSchritt({ id: 'c', titel: 'Hypotenuse', frage: 'Berechne die Hypotenuse \\(c\\) in cm.', felder: [{ label: 'c =', soll: c }], tipps: ['Satz des Pythagoras.'], loesung: `\\(c = \\sqrt{${a}^2 + ${b}^2} = ${c}\\)` }),
        schrittR, schrittr,
      ] });
    }
    return folge({ text: `Ein Dreieck ist rechtwinklig. Eine Kathete ist \\(a = ${a}\\) cm lang, die Hypotenuse \\(c = ${c}\\) cm.`, schritte: [
      zahlSchritt({ id: 'b', titel: 'Zweite Kathete', frage: 'Berechne die zweite Kathete \\(b\\) in cm.', felder: [{ label: 'b =', soll: b }], tipps: ['Satz des Pythagoras, nach der Kathete umgestellt.'], loesung: `\\(b = \\sqrt{${c}^2 - ${a}^2} = ${b}\\)` }),
      schrittR, schrittr,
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

// Aufgabenarten: jede Art entspricht einem Aufgabentyp (bisher über die Stufe gewählt)
export const arten = [
  { id: 'begriffe', titel: 'Besondere Punkte' },
  { id: 'radien', titel: 'Umkreis- und Inkreisradius' },
  { id: 'winkel', titel: 'Winkel am Inkreismittelpunkt' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { begriffe: 'leicht', radien: 'mittel', winkel: 'schwer' }, stufe));
  return neueAufgabeStufe(stufe);
}
