// Trainer: Symmetrie und Kongruenz
import { FARBEN } from '../../ui/grafik.js';
import { zufall, wahl, mischen, nichtNull } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Symmetrie und Kongruenz';
export const stufen = ['leicht', 'mittel', 'schwer'];
const m = (v) => String(v).replace('-', '−');
const P = (n, p) => `${n}(${m(p[0])} \\mid ${m(p[1])})`;
const FIGUREN = [['ein Quadrat', 4], ['ein Rechteck (kein Quadrat)', 2], ['ein gleichseitiges Dreieck', 3], ['eine Raute (kein Quadrat)', 2], ['ein gleichschenkliges Trapez', 1], ['ein Parallelogramm (kein Rechteck, keine Raute)', 0], ['ein regelmäßiges Sechseck', 6], ['ein Drachenviereck (keine Raute)', 1], ['ein gleichschenkliges Dreieck (nicht gleichseitig)', 1], ['ein regelmäßiges Fünfeck', 5]];
const PUNKTSYM = [['Quadrat', 'j'], ['Rechteck', 'j'], ['Parallelogramm', 'j'], ['Raute', 'j'], ['gleichseitiges Dreieck', 'n'], ['gleichschenkliges Trapez', 'n'], ['Drachenviereck', 'n'], ['regelmäßiges Sechseck', 'j']];
const SAETZE = [{ id: 'sss', text: 'SSS' }, { id: 'sws', text: 'SWS' }, { id: 'wsw', text: 'WSW' }, { id: 'ssw', text: 'SsW' }, { id: 'nein', text: 'nicht eindeutig (kein Kongruenzsatz)' }];
const KONG = [
  ['drei Seiten: \\(a = 5\\) cm, \\(b = 6\\) cm, \\(c = 7\\) cm', 'sss', 'Drei Seiten gegeben → SSS.'],
  ['\\(b = 4\\) cm, \\(c = 6\\) cm und der eingeschlossene Winkel \\(\\alpha = 50^\\circ\\)', 'sws', 'Zwei Seiten und der Winkel dazwischen → SWS.'],
  ['\\(c = 8\\) cm mit den anliegenden Winkeln \\(\\alpha = 40^\\circ\\) und \\(\\beta = 70^\\circ\\)', 'wsw', 'Eine Seite und die beiden anliegenden Winkel → WSW.'],
  ['\\(a = 7\\) cm, \\(b = 5\\) cm und \\(\\alpha = 80^\\circ\\) (gegenüber der längeren Seite)', 'ssw', 'Zwei Seiten und der Winkel gegenüber der längeren Seite → SsW.'],
  ['drei Winkel: \\(\\alpha = 50^\\circ\\), \\(\\beta = 60^\\circ\\), \\(\\gamma = 70^\\circ\\)', 'nein', 'Drei Winkel legen nur die Form fest, nicht die Größe – die Dreiecke können verschieden groß sein.'],
  ['\\(a = 4\\) cm, \\(b = 7\\) cm und \\(\\alpha = 30^\\circ\\) (gegenüber der kürzeren Seite)', 'nein', 'Der Winkel liegt der kürzeren Seite gegenüber – es kann zwei verschiedene Dreiecke geben.'],
];

export function neueAufgabe(stufe) {
  if (stufe === 'leicht') {
    const [f1, f2] = mischen(FIGUREN), [ps] = mischen(PUNKTSYM);
    return folge({ text: 'Wie viele Symmetrieachsen haben die Figuren?', schritte: [
      zahlSchritt({ id: 'a', titel: 'Symmetrieachsen', frage: `Wie viele Symmetrieachsen hat ${f1[0]}?`, felder: [{ label: '\\text{Achsen} =', soll: f1[1] }], tipps: ['Eine Symmetrieachse teilt die Figur so, dass beide Hälften beim Falten genau aufeinanderliegen.'], loesung: `${f1[1]} Symmetrieachse${f1[1] === 1 ? '' : 'n'}` }),
      zahlSchritt({ id: 'b', titel: 'Symmetrieachsen', frage: `Wie viele Symmetrieachsen hat ${f2[0]}?`, felder: [{ label: '\\text{Achsen} =', soll: f2[1] }], tipps: ['Prüfe Diagonalen und Mittellinien.'], loesung: `${f2[1]} Symmetrieachse${f2[1] === 1 ? '' : 'n'}` }),
      auswahlSchritt({ id: 'p', titel: 'Punktsymmetrie', frage: `Ist ein ${ps[0]} punktsymmetrisch (nach einer halben Drehung deckungsgleich)?`, optionen: [{ id: 'j', text: 'ja' }, { id: 'n', text: 'nein' }], soll: ps[1], tipps: ['Drehe die Figur in Gedanken um 180° um ihren Mittelpunkt.'], loesung: ps[1] === 'j' ? 'Ja, nach einer Drehung um 180° liegt sie wieder auf sich selbst.' : 'Nein, nach einer Drehung um 180° steht sie anders da.' }),
    ] });
  }
  if (stufe === 'mittel') {
    const senk = Math.random() < 0.5, k = zufall(-2, 2);
    const punkt = () => (senk ? [k + nichtNull(-5, 5), zufall(-4, 4)] : [zufall(-6, 6), k + nichtNull(-4, 4)]);
    const A = punkt(); let B; do { B = punkt(); } while (B[0] === A[0] && B[1] === A[1]);
    const sp = ([x, y]) => (senk ? [2 * k - x, y] : [x, 2 * k - y]);
    const Ap = senk ? sp(A) : [A[0], 2 * k - A[1]], Bp = senk ? sp(B) : [B[0], 2 * k - B[1]];
    const ach = senk ? [[k, -40], [k, 40]] : [[-40, k], [40, k]];
    return folge({ text: `Spiegle \\(A\\) und \\(B\\) an der ${senk ? 'senkrechten' : 'waagrechten'} Achse \\(${senk ? `x = ${k}` : `y = ${k}`}\\).`, tex: `${P('A', A)},\\quad ${P('B', B)}`,
      grafik: { funktionen: [], polygone: [{ punkte: ach, farbe: FARBEN[2], fuellen: false, breite: 2 }, { punkte: [A, B], farbe: FARBEN[0], fuellen: false, breite: 2.4 }], punkte: [{ x: A[0], y: A[1], farbe: FARBEN[0], r: 4.5, label: 'A' }, { x: B[0], y: B[1], farbe: FARBEN[0], r: 4.5, label: 'B' }], mitte: { x: 0, y: 0 }, einheiten: { x: 16, y: 14 } },
      grafikNach: (sid) => sid !== 'b' ? null : ({ funktionen: [], polygone: [{ punkte: ach, farbe: FARBEN[2], fuellen: false, breite: 2 }, { punkte: [A, B], farbe: FARBEN[0], fuellen: false, breite: 2.4 }, { punkte: [Ap, Bp], farbe: FARBEN[1], fuellen: false, breite: 2.4 }], punkte: [{ x: A[0], y: A[1], farbe: FARBEN[0], r: 4.5, label: 'A' }, { x: B[0], y: B[1], farbe: FARBEN[0], r: 4.5, label: 'B' }, { x: Ap[0], y: Ap[1], farbe: FARBEN[1], r: 4.5, label: "A'" }, { x: Bp[0], y: Bp[1], farbe: FARBEN[1], r: 4.5, label: "B'" }], mitte: { x: 0, y: 0 }, einheiten: { x: 16, y: 14 } }), schritte: [
        zahlSchritt({ id: 'a', titel: "Bildpunkt A'", frage: "Bestimme \\(A'\\).", felder: [{ label: "x_{A'} =", soll: Ap[0] }, { label: "y_{A'} =", soll: Ap[1] }], tipps: ['Der Bildpunkt liegt genauso weit hinter der Achse wie der Punkt davor.', senk ? 'Nur die x-Koordinate ändert sich.' : 'Nur die y-Koordinate ändert sich.'], loesung: `\\(${P("A'", Ap)}\\)` }),
        zahlSchritt({ id: 'b', titel: "Bildpunkt B'", frage: "Bestimme \\(B'\\).", felder: [{ label: "x_{B'} =", soll: Bp[0] }, { label: "y_{B'} =", soll: Bp[1] }], tipps: ['Gleiches Vorgehen wie bei \\(A\\).'], loesung: `\\(${P("B'", Bp)}\\)` }),
      ] });
  }
  const [t, s, l] = wahl(KONG);
  return folge({ text: `Von einem Dreieck sind gegeben: ${t}.`, schritte: [
    auswahlSchritt({ id: 'k', titel: 'Kongruenzsatz', frage: 'Ist das Dreieck dadurch eindeutig festgelegt? Nach welchem Kongruenzsatz?', optionen: SAETZE, soll: s, tipps: ['SSS, SWS, WSW, SsW – der Großbuchstabe S steht bei SsW für die längere Seite.', 'Bei SWS muss der Winkel zwischen den Seiten liegen.'], loesung: l }),
    auswahlSchritt({ id: 'f', titel: 'Kongruent heißt …', frage: 'Was bedeutet „zwei Figuren sind kongruent“?', optionen: [{ id: 'd', text: 'Sie sind deckungsgleich (gleiche Form und Größe).' }, { id: 'f', text: 'Sie haben nur die gleiche Form.' }, { id: 'u', text: 'Sie haben den gleichen Umfang.' }], soll: 'd', tipps: ['Man kann sie durch Verschieben, Drehen oder Spiegeln aufeinanderlegen.'], loesung: 'Kongruent = deckungsgleich: gleiche Form und gleiche Größe.' }),
  ] });
}
