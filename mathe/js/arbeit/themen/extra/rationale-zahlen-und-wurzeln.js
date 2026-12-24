import { wahl, zufall } from '../../gemeinsam.js';
import { bauePaket } from './_fabrik.js';
export const bausteine = bauePaket('rationale-zahlen-und-wurzeln', {
  wfPool: () => [
    { text: 'Es gilt \\(\\sqrt{9} = 3\\).', wahr: true },
    { text: 'Es gilt \\(\\sqrt{16} = 8\\).', wahr: false, grund: 'Es ist \\(\\sqrt{16} = 4\\).' },
    { text: 'Das Produkt zweier negativer Zahlen ist positiv.', wahr: true },
    { text: 'Es gilt \\(-3 - (-5) = -8\\).', wahr: false, grund: 'Es ist \\(-3 + 5 = 2\\).' },
    { text: '\\(\\sqrt{2}\\) ist eine rationale Zahl.', wahr: false, grund: '\\(\\sqrt{2}\\) ist irrational.' },
    { text: 'Es gilt \\(\\sqrt{a \\cdot b} = \\sqrt{a} \\cdot \\sqrt{b}\\) für \\(a, b \\geq 0\\).', wahr: true },
  ],
  fehlerSpez: () => { const a = zufall(2, 9), b = zufall(2, 9); const s = a * a, t = b * b;
    return { text: `Lena berechnet \\(\\sqrt{${s}} + \\sqrt{${t}}\\) mit einem Fehler.`, zeilen: [`\\sqrt{${s}} + \\sqrt{${t}} = \\sqrt{${s} + ${t}}`, `= \\sqrt{${s + t}}`], fz: 0, erkl: '\\(\\sqrt{a} + \\sqrt{b}\\) ist nicht dasselbe wie \\(\\sqrt{a + b}\\).', frage2: 'Wie groß ist der Wert richtig?', label: '', soll: a + b, loes2: `\\(${a} + ${b} = ${a + b}\\)` }; },
  begr: () => ({ text: 'Tim behauptet: \\(\\sqrt{-4} = -2\\).', frage: 'Warum stimmt das nicht?', optionen: ['Das Quadrat jeder reellen Zahl ist nicht negativ, daher gibt es keine reelle Wurzel aus \\(-4\\).', 'Weil \\(-2\\) negativ ist.', 'Weil \\(\\sqrt{4} = 4\\).', 'Es stimmt doch.'], loesung: 'Es gilt \\((-2)^2 = +4\\).' }),
  zuord: () => ({ text: 'Ordne jedem Term sein Ergebnis zu.', optionen: ['\\(2\\)', '\\(-2\\)', '\\(8\\)'], paare: [['\\(-5 + 7\\)', 0], ['\\(-10 + 8\\)', 1], ['\\(-4 \\cdot (-2)\\)', 2]], afb: 1 }),
});
void wahl;
