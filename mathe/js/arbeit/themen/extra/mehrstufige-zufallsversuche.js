import { wahl, zufall } from '../../gemeinsam.js';
import { bauePaket } from './_fabrik.js';
export const bausteine = bauePaket('mehrstufige-zufallsversuche', {
  wfPool: () => [
    { text: 'Entlang eines Pfades werden die Wahrscheinlichkeiten multipliziert.', wahr: true },
    { text: 'Die Wahrscheinlichkeiten mehrerer Pfade für dasselbe Ereignis werden addiert.', wahr: true },
    { text: 'Die Wahrscheinlichkeiten an den Ästen, die von einem Knoten ausgehen, ergeben zusammen 1.', wahr: true },
    { text: 'Beim zweimaligen Werfen einer Münze ist \\(P(\\text{zweimal Kopf}) = \\frac{1}{2}\\).', wahr: false, grund: 'Es ist \\(\\frac{1}{4}\\).' },
    { text: 'Beim Ziehen ohne Zurücklegen ändern sich die Wahrscheinlichkeiten im zweiten Zug.', wahr: true },
    { text: 'Beim Ziehen mit Zurücklegen ändern sich die Wahrscheinlichkeiten im zweiten Zug.', wahr: false, grund: 'Sie bleiben gleich.' },
  ],
  fehlerSpez: () => { const a = wahl([2, 3, 4]), b = a + 2;
    return { text: `Aus einer Urne mit ${a} roten und ${b - a} blauen Kugeln wird zweimal mit Zurücklegen gezogen. Gesucht: \\(P(\\text{rr})\\).`, zeilen: [`P(\\text{rr}) = \\frac{${a}}{${b}} + \\frac{${a}}{${b}}`, `= \\frac{${2 * a}}{${b}}`], fz: 0, erkl: 'Entlang eines Pfades wird multipliziert.', frage2: 'Wie groß ist die Wahrscheinlichkeit richtig? (Dezimalzahl, drei Nachkommastellen)', label: 'P =', soll: (a * a) / (b * b), tol: 6e-4, loes2: `\\(\\left(\\frac{${a}}{${b}}\\right)^2 = \\frac{${a * a}}{${b * b}}\\)` }; },
  begr: () => ({ text: 'Ein Baumdiagramm hat zwei Stufen.', frage: 'Warum ergibt die Summe aller Pfadwahrscheinlichkeiten 1?', optionen: ['Jeder Ausgang gehört zu genau einem Pfad, und alle Ausgänge zusammen sind das sichere Ereignis.', 'Weil man immer 1 rechnet.', 'Weil es zwei Stufen sind.', 'Sie ergibt nicht 1.'], loesung: 'Vollständigkeit aller Pfade.' }),
  zuord: () => ({ text: 'Welche Pfadregel wird angewendet?', optionen: ['1. Pfadregel (multiplizieren)', '2. Pfadregel (addieren)', 'Gegenereignis (1 − P)'], paare: [['Wahrscheinlichkeit eines einzelnen Pfades', 0], ['mehrere Pfade für „genau einmal rot“ zusammenfassen', 1], ['schnell zu „mindestens einmal rot“, ohne viele Pfade', 2]], afb: 2 }),
});
void zufall;
