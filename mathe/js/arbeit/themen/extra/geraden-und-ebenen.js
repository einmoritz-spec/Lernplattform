import { wahl, zufall } from '../../gemeinsam.js';
import { bauePaket } from './_fabrik.js';
export const bausteine = bauePaket('geraden-und-ebenen', {
  wfPool: () => [
    { text: 'Zwei Geraden mit parallelen Richtungsvektoren können identisch sein.', wahr: true },
    { text: 'Zwei Geraden im Raum, die sich nicht schneiden, sind immer parallel.', wahr: false, grund: 'Sie können auch windschief sein.' },
    { text: 'Der Normalenvektor einer Ebene steht senkrecht auf der Ebene.', wahr: true },
    { text: 'Eine Gerade und eine Ebene können keinen, genau einen oder unendlich viele gemeinsame Punkte haben.', wahr: true },
    { text: 'Zwei Ebenen im Raum schneiden sich immer in einer Geraden.', wahr: false, grund: 'Sie können auch parallel sein.' },
    { text: 'Ist das Skalarprodukt zweier Vektoren (beide nicht der Nullvektor) 0, stehen sie senkrecht aufeinander.', wahr: true },
  ],
  fehlerSpez: () => { let a, b, c, d; // Summe und Produkt der Teilprodukte müssen sich unterscheiden
    do { a = zufall(1, 4); b = zufall(1, 4); c = zufall(1, 4); d = zufall(1, 4); } while (a * c + b * d === a * c * b * d);
    const p = a * c + b * d;
    return { text: `Gesucht ist das Skalarprodukt von \\(\\vec{u} = (${a} \\mid ${b})\\) und \\(\\vec{v} = (${c} \\mid ${d})\\).`, zeilen: [`\\vec{u} \\cdot \\vec{v} = ${a} \\cdot ${c} + ${b} \\cdot ${d}`, `= ${a * c} \\cdot ${b * d} = ${a * c * b * d}`], fz: 1, erkl: 'Die Teilprodukte werden addiert, nicht multipliziert.', frage2: 'Wie groß ist das Skalarprodukt richtig?', soll: p, loes2: `\\(${a * c} + ${b * d} = ${p}\\)` }; },
  begr: () => ({ text: 'Zwei Geraden im Raum haben keinen gemeinsamen Punkt und nicht parallele Richtungsvektoren.', frage: 'Wie liegen sie zueinander?', optionen: ['Sie sind windschief.', 'Sie sind parallel.', 'Sie sind identisch.', 'Sie schneiden sich.'], loesung: 'Nicht parallel und ohne Schnittpunkt: windschief.' }),
  zuord: () => ({ text: 'Ordne jeder Lage die Anzahl gemeinsamer Punkte zu.', optionen: ['kein Punkt', 'genau ein Punkt', 'unendlich viele'], paare: [['echt parallele Geraden', 0], ['sich schneidende Geraden', 1], ['identische Geraden', 2]], afb: 1 }),
});
void wahl;
