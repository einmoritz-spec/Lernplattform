import { wahl, zufall } from '../../gemeinsam.js';
import { bauePaket } from './_fabrik.js';
export const bausteine = bauePaket('winkelbeziehungen', {
  wfPool: () => [
    { text: 'Die Winkelsumme im Dreieck beträgt \\(180^\\circ\\).', wahr: true },
    { text: 'Die Winkelsumme im Viereck beträgt \\(180^\\circ\\).', wahr: false, grund: 'Sie beträgt \\(360^\\circ\\).' },
    { text: 'Scheitelwinkel sind gleich groß.', wahr: true },
    { text: 'Nebenwinkel ergänzen sich zu \\(90^\\circ\\).', wahr: false, grund: 'Sie ergänzen sich zu \\(180^\\circ\\).' },
    { text: 'Stufenwinkel an parallelen Geraden sind gleich groß.', wahr: true },
    { text: 'Im gleichschenkligen Dreieck sind die Basiswinkel gleich groß.', wahr: true },
  ],
  fehlerSpez: () => { const a = zufall(40, 80), b = zufall(30, 60); const g = 180 - a - b;
    return { text: `In einem Dreieck sind \\(\\alpha = ${a}^\\circ\\) und \\(\\beta = ${b}^\\circ\\). Sara berechnet \\(\\gamma\\).`, zeilen: [`\\gamma = 360^\\circ - ${a}^\\circ - ${b}^\\circ`, `\\gamma = ${360 - a - b}^\\circ`], fz: 0, erkl: 'Die Winkelsumme im Dreieck ist \\(180^\\circ\\), nicht \\(360^\\circ\\).', frage2: 'Wie groß ist \\(\\gamma\\) richtig? (in Grad)', label: '\\gamma =', nach: '^\\circ', soll: g, loes2: `\\(\\gamma = 180^\\circ - ${a}^\\circ - ${b}^\\circ = ${g}^\\circ\\)` }; },
  begr: () => ({ text: 'Zwei Geraden schneiden sich. Ein Winkel misst \\(50^\\circ\\).', frage: 'Warum ist der gegenüberliegende Winkel ebenfalls \\(50^\\circ\\)?', optionen: ['Scheitelwinkel sind gleich groß, da beide den gleichen Nebenwinkel \\(130^\\circ\\) haben.', 'Weil sich alle Winkel zu \\(100^\\circ\\) ergänzen.', 'Weil er \\(90^\\circ\\) sein muss.', 'Das ist reiner Zufall.'], loesung: '\\(180^\\circ - 130^\\circ = 50^\\circ\\)' }),
  zuord: () => ({ text: 'Ordne jede Winkelbeziehung der richtigen Aussage zu.', optionen: ['gleich groß', 'Summe \\(180^\\circ\\)', 'Summe \\(360^\\circ\\)'], paare: [['Scheitelwinkel', 0], ['Nebenwinkel', 1], ['Winkelsumme im Viereck', 2]], afb: 1 }),
});
void wahl;
