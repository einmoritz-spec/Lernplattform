import { wahl, zufall } from '../../gemeinsam.js';
import { bauePaket } from './_fabrik.js';
const K = (x) => String(+x.toFixed(3)).replace('.', '{,}');
export const bausteine = bauePaket('dezimalbrueche', {
  wfPool: () => [
    { text: 'Es gilt \\(0{,}5 > 0{,}45\\).', wahr: true },
    { text: 'Es gilt \\(0{,}3 > 0{,}25\\).', wahr: true },
    { text: 'Es gilt \\(0{,}7 \\cdot 10 = 0{,}07\\).', wahr: false, grund: 'Es ist \\(7\\).' },
    { text: 'Es gilt \\(2{,}5 : 10 = 0{,}25\\).', wahr: true },
    { text: 'Es gilt \\(0{,}1 + 0{,}2 = 0{,}03\\).', wahr: false, grund: 'Es ist \\(0{,}3\\).' },
    { text: 'Beim Multiplizieren mit 100 wandert das Komma zwei Stellen nach rechts.', wahr: true },
  ],
  fehlerSpez: () => { const a = zufall(11, 49) / 10, b = zufall(11, 49) / 10;
    return { text: `Paula addiert \\(${K(a)} + ${K(b)}\\) schriftlich. Das Komma steht in ihrer Rechnung falsch.`, zeilen: [`${K(a)} + ${K(b)}`, `= ${K((a + b) * 10)}`], fz: 1, erkl: 'Das Komma muss bei der Summe wieder an der Stelle stehen, wo die Kommas der Summanden stehen.', frage2: 'Wie groß ist die Summe richtig?', soll: a + b, loes2: `\\(${K(a + b)}\\)` }; },
  begr: () => ({ text: 'Tom meint: „0,25 ist kleiner als 0,3, weil 25 größer als 3 ist.“', frage: 'Was ist falsch daran?', optionen: ['Man muss die Stellen angleichen: 0,25 < 0,30, also ist 0,25 kleiner.', 'Nichts, 25 ist größer als 3.', '0,25 ist größer, weil es mehr Stellen hat.', 'Dezimalzahlen kann man nicht vergleichen.'], loesung: '0,25 < 0,30' }),
  zuord: () => ({ text: 'Ordne jede Rechnung ihrem Ergebnis zu.', optionen: ['\\(0{,}6\\)', '\\(6\\)', '\\(0{,}06\\)'], paare: [['\\(0{,}6 \\cdot 1\\)', 0], ['\\(0{,}6 \\cdot 10\\)', 1], ['\\(0{,}6 : 10\\)', 2]], afb: 1 }),
});
void wahl;
