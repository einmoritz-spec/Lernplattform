import { wahl, zufall } from '../../gemeinsam.js';
import { bauePaket } from './_fabrik.js';
export const bausteine = bauePaket('einfache-gleichungen', {
  wfPool: () => [
    { text: 'Die Lösung von \\(x + 7 = 12\\) ist \\(x = 5\\).', wahr: true },
    { text: 'Die Lösung von \\(3x = 12\\) ist \\(x = 9\\).', wahr: false, grund: 'Es ist \\(x = 4\\).' },
    { text: 'Die Umkehroperation der Addition ist die Subtraktion.', wahr: true },
    { text: 'Die Lösung von \\(x : 4 = 3\\) ist \\(x = 12\\).', wahr: true },
    { text: 'Die Lösung von \\(x - 5 = 2\\) ist \\(x = -3\\).', wahr: false, grund: 'Es ist \\(x = 7\\).' },
    { text: 'Die Lösung von \\(2x + 1 = 9\\) ist \\(x = 4\\).', wahr: true },
  ],
  fehlerSpez: () => { const x = zufall(3, 9), a = zufall(2, 5), b = zufall(2, 9); const c = a * x + b;
    return { text: `Lea löst \\(${a}x + ${b} = ${c}\\).`, zeilen: [`${a}x = ${c} + ${b} = ${c + b}`, `x = ${c + b} : ${a}`], fz: 0, erkl: 'Die Zahl muss subtrahiert, nicht addiert werden.', frage2: 'Wie lautet die richtige Lösung?', label: 'x =', soll: x, loes2: `\\(x = ${x}\\)` }; },
  begr: () => ({ text: 'Eine Gleichung \\(x + 5 = 12\\) wird gelöst.', frage: 'Wie macht man die Probe?', optionen: ['Man setzt \\(x = 7\\) ein: \\(7 + 5 = 12\\) stimmt.', 'Man rechnet 12 + 5.', 'Man setzt \\(x = 0\\) ein.', 'Man braucht keine Probe.'], loesung: '\\(7 + 5 = 12\\)' }),
  zuord: () => ({ text: 'Ordne jeder Gleichung ihre Lösung zu.', optionen: ['\\(x = 4\\)', '\\(x = 6\\)', '\\(x = 10\\)'], paare: [['\\(x + 3 = 7\\)', 0], ['\\(2x = 12\\)', 1], ['\\(x - 2 = 8\\)', 2]], afb: 1 }),
});
void wahl;
