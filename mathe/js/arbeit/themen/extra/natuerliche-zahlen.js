import { wahl, zufall } from '../../gemeinsam.js';
import { bauePaket } from './_fabrik.js';
export const bausteine = bauePaket('natuerliche-zahlen', {
  wfPool: () => [
    { text: 'Punktrechnung geht vor Strichrechnung.', wahr: true },
    { text: 'Eine Zahl ist durch 3 teilbar, wenn ihre Quersumme durch 3 teilbar ist.', wahr: true },
    { text: 'Die Zahl 51 ist eine Primzahl.', wahr: false, grund: 'Es gilt \\(51 = 3 \\cdot 17\\).' },
    { text: 'Der ggT von 12 und 18 ist 6.', wahr: true },
    { text: 'Das kgV von 4 und 6 ist 24.', wahr: false, grund: 'Das kgV ist 12.' },
    { text: 'Die Zahl 0 ist durch jede natürliche Zahl außer 0 teilbar.', wahr: true },
  ],
  fehlerSpez: () => { const a = zufall(2, 9), b = zufall(2, 9), c = zufall(2, 9);
    return { text: `Jonas berechnet \\(${a} + ${b} \\cdot ${c}\\).`, zeilen: [`${a} + ${b} \\cdot ${c} = ${a + b} \\cdot ${c}`, `= ${(a + b) * c}`], fz: 0, erkl: 'Punktrechnung geht vor Strichrechnung.', frage2: 'Wie groß ist der Wert richtig?', soll: a + b * c, loes2: `\\(${a} + ${b * c} = ${a + b * c}\\)` }; },
  begr: () => ({ text: 'Tim sagt: „Die Zahl 123 ist durch 9 teilbar.“', frage: 'Wie prüft man das schnell?', optionen: ['Die Quersumme 6 ist nicht durch 9 teilbar, also stimmt es nicht.', 'Weil 123 mit 3 endet.', 'Weil 123 ungerade ist.', 'Es stimmt.'], loesung: '\\(1+2+3 = 6\\)' }),
  zuord: () => ({ text: 'Ordne jedem Begriff die passende Zahl zu.', optionen: ['6', '12', '36'], paare: [['ggT(12; 18)', 0], ['kgV(4; 6)', 1], ['kgV(12; 18)', 2]], afb: 2 }),
});
void wahl;
