import { wahl, zufall } from '../../gemeinsam.js';
import { bauePaket, kommaZ } from './_fabrik.js';
const T = 'aehnlichkeit';
export const bausteine = bauePaket(T, {
  wfPool: () => [
    { text: 'Ähnliche Figuren haben gleiche Winkel und im gleichen Verhältnis stehende Seiten.', wahr: true },
    { text: 'Beim Streckungsfaktor \\(k = 3\\) wird der Flächeninhalt 3-mal so groß.', wahr: false, grund: 'Er wird \\(k^2 = 9\\)-mal so groß.' },
    { text: 'Beim Streckungsfaktor \\(k = 2\\) wird der Umfang doppelt so groß.', wahr: true },
    { text: 'Beim Streckungsfaktor \\(k = 2\\) wird das Volumen 8-mal so groß.', wahr: true },
    { text: 'Zwei Rechtecke sind immer zueinander ähnlich.', wahr: false, grund: 'Die Seitenverhältnisse müssen übereinstimmen.' },
    { text: 'Zwei Quadrate sind immer zueinander ähnlich.', wahr: true },
  ],
  fehlerSpez: () => { const a = zufall(3, 6), k = wahl([2, 3]), b = a * k;
    return { text: `Ein Quadrat mit der Seite ${a} cm wird mit dem Faktor ${k} vergrößert. Paul berechnet den neuen Flächeninhalt.`, zeilen: [`a' = ${a} \\cdot ${k} = ${b}`, `A' = ${b} \\cdot ${k} = ${b * k}`], fz: 1, erkl: `Der Flächeninhalt ist \\(a \\cdot a\\), also \\(${b} \\cdot ${b}\\).`, frage2: 'Wie groß ist der neue Flächeninhalt? (in cm²)', soll: b * b, nach: '\\text{ cm}^2', label: "A' =", loes2: `\\(${b}^2 = ${b * b}\\text{ cm}^2\\)` }; },
  begr: () => ({ text: 'Alle Kanten eines Körpers werden verdoppelt.', frage: 'Warum wird das Volumen 8-mal so groß?', optionen: ['Das Volumen hängt von drei Längen ab: \\(2 \\cdot 2 \\cdot 2 = 8\\).', 'Weil sich nur eine Länge verdoppelt.', 'Weil 2 + 2 + 2 = 6.', 'Das Volumen wird 2-mal so groß.'], loesung: '\\(k^3 = 8\\)' }),
  zuord: () => ({ text: 'Um welchen Faktor ändert sich die Größe bei Streckung mit \\(k = 3\\)?', optionen: ['3-mal so groß', '9-mal so groß', '27-mal so groß'], paare: [['Länge einer Kante', 0], ['Flächeninhalt', 1], ['Volumen', 2]], afb: 2 }),
});
void kommaZ;
