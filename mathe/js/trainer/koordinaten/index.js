// Trainer: Koordinatensystem – Punkte ablesen, Quadranten, Spiegeln, Rechteck ergänzen
import { FARBEN } from '../../ui/grafik.js';
import { zufall, wahl, nichtNull } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Koordinatensystem';
export const stufen = ['leicht', 'mittel', 'schwer'];
const m = (v) => String(v).replace('-', '−').replace('.', ',');
const P = (n, p) => `${n}(${m(p[0]).replace(',', '{,}')} \\mid ${m(p[1]).replace(',', '{,}')})`;

function bild(punkte, namen = 'ABCD') {
  const max = Math.max(6, ...punkte.flatMap((p) => p.map(Math.abs)));
  return { funktionen: [], polygone: [], punkte: punkte.map(([x, y], i) => ({ x, y, farbe: FARBEN[0], r: 5, label: namen[i] })), mitte: { x: 0, y: 0 }, einheiten: { x: 2 * max + 2, y: 2 * max + 2 } };
}
const Q = [{ id: '1', text: 'I (oben rechts)' }, { id: '2', text: 'II (oben links)' }, { id: '3', text: 'III (unten links)' }, { id: '4', text: 'IV (unten rechts)' }];
const quadrant = ([x, y]) => (x > 0 ? (y > 0 ? '1' : '4') : y > 0 ? '2' : '3');
const ROEM = ['', 'I', 'II', 'III', 'IV'];
const QTIPP = 'Die Quadranten werden gegen den Uhrzeigersinn nummeriert, oben rechts beginnt I.';
const punktSchritt = (id, name, p, tipps = ['Erst nach rechts oder links (x), dann nach oben oder unten (y).'], frage = `Gib die Koordinaten von \\(${name}\\) an.`, titel2 = `Punkt ${name}`) =>
  zahlSchritt({ id, titel: titel2, frage, felder: [{ label: 'x =', soll: p[0] }, { label: 'y =', soll: p[1] }], tipps, loesung: `\\(${P(name, p)}\\)`, falsch: p[0] !== p[1] ? [{ werte: [p[1], p[0]], hinweis: 'Vertauscht: Zuerst kommt der x-Wert (waagrecht), dann der y-Wert.' }] : [] });
const verschieden = (n, gen) => { const l = []; while (l.length < n) { const p = gen(); if (!l.some((q) => Math.abs(q[0] - p[0]) + Math.abs(q[1] - p[1]) < 3)) l.push(p); } return l; };

function ablesen(stufe) {
  if (stufe === 'leicht') {
    const [A, B] = verschieden(2, () => [zufall(1, 6), zufall(0, 6)]);
    return folge({ text: 'Lies die Koordinaten der beiden Punkte ab.', grafik: bild([A, B]), schritte: [punktSchritt('a', 'A', A), punktSchritt('b', 'B', B)] });
  }
  if (stufe === 'mittel') {
    const A = [nichtNull(-6, 6), nichtNull(-6, 6)];
    const B = wahl([true, false]) ? [0, nichtNull(-5, 5)] : [nichtNull(-5, 5), 0];
    if (Math.abs(A[0] - B[0]) + Math.abs(A[1] - B[1]) < 3) return ablesen(stufe);
    return folge({ text: 'Lies die Koordinaten ab.', grafik: bild([A, B]), schritte: [
      punktSchritt('a', 'A', A), punktSchritt('b', 'B', B, ['Liegt ein Punkt auf einer Achse, ist eine seiner Koordinaten 0.']),
      auswahlSchritt({ id: 'q', titel: 'Quadrant', frage: 'In welchem Quadranten liegt \\(A\\)?', optionen: Q, soll: quadrant(A), tipps: [QTIPP], loesung: `Quadrant ${ROEM[+quadrant(A)]}` }),
    ] });
  }
  let A, B;
  do { A = [zufall(-6, 6), zufall(-6, 6)]; B = [zufall(-6, 6), zufall(-6, 6)]; } while (Math.abs(A[0] - B[0]) < 3 || Math.abs(A[1] - B[1]) < 2);
  const M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
  return folge({ text: 'Lies die Punkte ab. Bestimme dann die Mitte der Strecke \\(\\overline{AB}\\).', grafik: bild([A, B]), schritte: [
    punktSchritt('a', 'A', A), punktSchritt('b', 'B', B),
    punktSchritt('m', 'M', M, ['Die Mitte liegt waagrecht und senkrecht jeweils auf halbem Weg.', 'Nimm für jede Koordinate die Zahl genau zwischen den beiden Werten. Halbe Zahlen sind möglich.'], 'Welche Koordinaten hat die Mitte \\(M\\)?', 'Mittelpunkt'),
  ] });
}

function spiegeln(stufe) {
  const ax = wahl(['x', 'y']);
  const sp = (p, a = ax) => (a === 'x' ? [p[0], -p[1]] : [-p[0], p[1]]);
  const tipp = (a) => (a === 'x' ? 'An der x-Achse ändert sich nur das Vorzeichen von y.' : 'An der y-Achse ändert sich nur das Vorzeichen von x.');
  const A = [nichtNull(-6, 6), nichtNull(-6, 6)];
  if (stufe === 'leicht') {
    const B = sp(A);
    return folge({ text: `Spiegle \\(${P('A', A)}\\) an der \\(${ax}\\)-Achse.`, grafik: bild([A]), grafikNach: (id) => (id === 'b' ? bild([A, B], ['A', 'A′']) : null), schritte: [
      auswahlSchritt({ id: 'q', titel: 'Wohin?', frage: "In welchem Quadranten liegt der Bildpunkt \\(A'\\)?", optionen: Q, soll: quadrant(B), tipps: [`Klappe das Blatt an der ${ax}-Achse um.`, QTIPP], loesung: `Quadrant ${ROEM[+quadrant(B)]}` }),
      punktSchritt('b', "A'", B, [tipp(ax)], "Welche Koordinaten hat \\(A'\\)?", 'Bildpunkt'),
    ] });
  }
  if (stufe === 'mittel') {
    const andere = ax === 'x' ? 'y' : 'x', B = sp(A), C = sp(B, andere);
    return folge({ text: `Spiegle \\(${P('A', A)}\\) zuerst an der \\(${ax}\\)-Achse. Spiegle das Ergebnis \\(A'\\) dann an der \\(${andere}\\)-Achse.`, grafik: bild([A]), grafikNach: (id) => (id === 'c' ? bild([A, B, C], ['A', 'A′', 'A″']) : null), schritte: [
      punktSchritt('b', "A'", B, [tipp(ax)], "Welche Koordinaten hat \\(A'\\)?", 'Erste Spiegelung'),
      punktSchritt('c', "A''", C, [tipp(andere)], "Welche Koordinaten hat \\(A''\\)?", 'Zweite Spiegelung'),
    ] });
  }
  const A1 = sp(A), B = [nichtNull(-6, 6), nichtNull(-6, 6)], B1 = sp(B);
  const d = 2 * Math.abs(ax === 'x' ? B[1] : B[0]);
  return folge({ text: `Bei einer Achsenspiegelung an einer der beiden Koordinatenachsen wird \\(${P('A', A)}\\) auf \\(${P("A'", A1)}\\) abgebildet.`, grafik: bild([A, A1], ['A', 'A′']), schritte: [
    auswahlSchritt({ id: 'x', titel: 'Spiegelachse', frage: 'An welcher Achse wurde gespiegelt?', optionen: [{ id: 'x', text: '\\(x\\)-Achse' }, { id: 'y', text: '\\(y\\)-Achse' }], soll: ax, tipps: ['Welche Koordinate hat ihr Vorzeichen gewechselt?'], loesung: `an der \\(${ax}\\)-Achse` }),
    punktSchritt('b', "B'", B1, ['Dieselbe Spiegelung wirkt auf B.', tipp(ax)], `Auch \\(${P('B', B)}\\) wird so gespiegelt. Gib \\(B'\\) an.`, 'Bildpunkt von B'),
    zahlSchritt({ id: 'd', titel: 'Abstand', frage: "Wie weit sind \\(B\\) und \\(B'\\) voneinander entfernt (in Längeneinheiten)?", felder: [{ label: "|BB'| =", soll: d }], tipps: ['Beide liegen gleich weit von der Spiegelachse entfernt, auf verschiedenen Seiten.'], loesung: `\\(2 \\cdot ${d / 2} = ${d}\\)`, falsch: [{ werte: [d / 2], hinweis: 'Das ist nur der Abstand bis zur Achse.' }] }),
  ] });
}

function rechteck(stufe) {
  const a = zufall(3, 6), b = zufall(2, 5);
  if (stufe === 'schwer') {
    if (Math.random() < 0.5) {
      const s = zufall(3, 7), x = zufall(-6, 6 - s), y = zufall(-6, 6 - s);
      const A = [x, y], C = [x + s, y + s], B = [x + s, y], D = [x, y + s];
      return folge({ text: `\\(${P('A', A)}\\) und \\(${P('C', C)}\\) sind gegenüberliegende Ecken eines Quadrats \\(ABCD\\), dessen Seiten parallel zu den Achsen liegen. Die Ecken sind gegen den Uhrzeigersinn benannt.`, grafik: bild([A, C], 'AC'), grafikNach: (id) => (id === 'd' ? bild([A, B, C, D]) : null), schritte: [
        punktSchritt('b', 'B', B, ['Gehe von A waagrecht, bis du unter C stehst.'], 'Bestimme \\(B\\).'),
        punktSchritt('d', 'D', D, ['Gehe von A senkrecht, bis du auf Höhe von C stehst.'], 'Bestimme \\(D\\).'),
        zahlSchritt({ id: 'f', titel: 'Flächeninhalt', frage: 'Wie groß ist das Quadrat (in Flächeneinheiten)?', felder: [{ label: 'A =', soll: s * s }], tipps: ['Wie lang ist eine Seite?'], loesung: `\\(${s} \\cdot ${s} = ${s * s}\\)` }),
      ] });
    }
    const x = zufall(-6, 0), y = zufall(-6, 0), A = [x, y], B = [x + a, y], C = [x + a, y + b], D = [x, y + b];
    return folge({ text: `Die Ecken \\(${P('A', A)}\\) und \\(${P('B', B)}\\) gehören zu einem Rechteck \\(ABCD\\) mit dem Flächeninhalt \\(${a * b}\\). \\(C\\) und \\(D\\) liegen oberhalb von \\(\\overline{AB}\\).`, grafik: bild([A, B]), grafikNach: (id) => (id === 'd' ? bild([A, B, C, D]) : null), schritte: [
      zahlSchritt({ id: 'h', titel: 'Höhe des Rechtecks', frage: 'Wie lang ist die Seite \\(\\overline{BC}\\)?', felder: [{ label: '|BC| =', soll: b }], tipps: ['Lies zuerst die Länge von AB ab.', 'Flächeninhalt geteilt durch die bekannte Seite.'], loesung: `\\(|AB| = ${a},\\ |BC| = ${a * b} : ${a} = ${b}\\)` }),
      punktSchritt('c', 'C', C, ['Gehe von B senkrecht nach oben.'], 'Bestimme \\(C\\).'),
      punktSchritt('d', 'D', D, ['Gehe von A genauso weit nach oben.'], 'Bestimme \\(D\\).'),
    ] });
  }
  const x = stufe === 'leicht' ? zufall(0, 1) : zufall(-6, -1), y = stufe === 'leicht' ? zufall(0, 1) : zufall(-5, -1);
  const A = [x, y], B = [x + a, y], C = [x + a, y + b], D = [x, y + b];
  const frage = punktSchritt('d', 'D', D, ['D liegt senkrecht über A.', 'D liegt auf gleicher Höhe wie C.'], 'Bestimme die Koordinaten von \\(D\\).', 'Vierte Ecke');
  const laengen = zahlSchritt({ id: 'u', titel: 'Seitenlängen', frage: 'Wie lang sind \\(\\overline{AB}\\) und \\(\\overline{BC}\\) (in Längeneinheiten)?', felder: [{ label: '|AB| =', soll: a }, { label: '|BC| =', soll: b }], tipps: ['Zähle die Einheiten: Unterschied der x-Werte bzw. der y-Werte.'], loesung: `\\(|AB| = ${a},\\ |BC| = ${b}\\)` });
  const schritte = stufe === 'leicht' ? [frage, laengen] : [frage, laengen, zahlSchritt({ id: 'f', titel: 'Umfang und Fläche', frage: 'Berechne Umfang und Flächeninhalt.', felder: [{ label: 'u =', soll: 2 * (a + b) }, { label: 'A =', soll: a * b }], tipps: ['Umfang: einmal außen herum. Fläche: Länge mal Breite.'], loesung: `\\(u = 2 \\cdot (${a} + ${b}) = ${2 * (a + b)},\\ A = ${a} \\cdot ${b} = ${a * b}\\)` })];
  return folge({ text: `Die Punkte \\(${P('A', A)}\\), \\(${P('B', B)}\\) und \\(${P('C', C)}\\) sind drei Ecken eines Rechtecks \\(ABCD\\).`, grafik: bild([A, B, C]), grafikNach: (id) => (id === 'd' ? bild([A, B, C, D]) : null), schritte });
}

const GEN = { ablesen, spiegeln, rechteck };
export const arten = [
  { id: 'ablesen', titel: 'Koordinaten ablesen' },
  { id: 'spiegeln', titel: 'An einer Achse spiegeln' },
  { id: 'rechteck', titel: 'Rechteck ergänzen' },
];
export function neueAufgabe(stufe, art) {
  const id = GEN[art] ? art : wahl(arten).id;
  return GEN[id](stufe);
}
