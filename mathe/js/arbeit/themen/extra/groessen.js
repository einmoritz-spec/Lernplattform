import { wahl, zufall } from '../../gemeinsam.js';
import { bauePaket } from './_fabrik.js';
export const bausteine = bauePaket('groessen', {
  wfPool: () => [
    { text: '1 m entspricht 100 cm.', wahr: true },
    { text: '1 km² entspricht 1000 m².', wahr: false, grund: '1 km² entspricht \\(1\\,000\\,000\\) m².' },
    { text: '1 l entspricht 1000 ml.', wahr: true },
    { text: '1 h entspricht 100 min.', wahr: false, grund: '1 h entspricht 60 min.' },
    { text: 'Bei einem Maßstab 1 : 100 entspricht 1 cm auf der Karte 1 m in Wirklichkeit.', wahr: true },
    { text: '1 t entspricht 1000 kg.', wahr: true },
  ],
  fehlerSpez: () => { const k = zufall(2, 9);
    return { text: `Mara rechnet ${k} m in Zentimeter um.`, zeilen: [`${k}\\text{ m} = ${k} \\cdot 10\\text{ cm}`, `= ${k * 10}\\text{ cm}`], fz: 0, erkl: '1 m sind 100 cm, nicht 10 cm.', frage2: `Wie viele Zentimeter sind ${k} m?`, label: '', nach: '\\text{ cm}', soll: k * 100, loes2: `\\(${k} \\cdot 100 = ${k * 100}\\text{ cm}\\)` }; },
  begr: () => ({ text: 'Auf einer Karte (Maßstab \\(1 : 50\\,000\\)) sind zwei Orte 4 cm entfernt.', frage: 'Wie rechnet man die wirkliche Entfernung aus?', optionen: ['\\(4 \\cdot 50\\,000 = 200\\,000\\) cm, das sind 2 km.', '4 cm geteilt durch \\(50\\,000\\).', '4 cm plus \\(50\\,000\\) cm.', '4 km.'], loesung: '\\(200\\,000\\text{ cm} = 2\\text{ km}\\)' }),
  zuord: () => ({ text: 'Ordne jeder Angabe die gleich große Angabe zu.', optionen: ['100 cm', '1000 g', '60 min'], paare: [['1 m', 0], ['1 kg', 1], ['1 h', 2]], afb: 1 }),
});
void wahl;
