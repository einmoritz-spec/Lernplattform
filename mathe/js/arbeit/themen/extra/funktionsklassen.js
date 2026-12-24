import { wahl } from '../../gemeinsam.js';
import { bauePaket } from './_fabrik.js';
export const bausteine = bauePaket('funktionsklassen', {
  wfPool: () => [
    { text: 'Der Graph von \\(f(x) = 2^x\\) schneidet die \\(x\\)-Achse nicht.', wahr: true },
    { text: 'Der Graph von \\(f(x) = x^2\\) ist achsensymmetrisch zur \\(y\\)-Achse.', wahr: true },
    { text: 'Der Graph von \\(f(x) = x^3\\) ist achsensymmetrisch zur \\(y\\)-Achse.', wahr: false, grund: 'Er ist punktsymmetrisch zum Ursprung.' },
    { text: 'Die Funktion \\(f(x) = \\sin x\\) hat die Periode \\(2\\pi\\).', wahr: true },
    { text: 'Der Graph von \\(f(x) = 2^x\\) geht durch den Punkt \\((0 \\mid 2)\\).', wahr: false, grund: 'Er geht durch \\((0 \\mid 1)\\).' },
    { text: 'Die Umkehrfunktion von \\(f(x) = 2^x\\) ist \\(\\log_2 x\\).', wahr: true },
  ],
  fehlerSpez: () => { const b = wahl([2, 3]); const x = wahl([3, 4]);
    return { text: `Ben berechnet für \\(f(x) = ${b}^x\\) den Funktionswert an der Stelle \\(x = ${x}\\).`, zeilen: [`f(${x}) = ${b} \\cdot ${x}`, `f(${x}) = ${b * x}`], fz: 0, erkl: `\\(${b}^{${x}}\\) heißt: Die ${b} steht ${x}-mal als Faktor da. Das ist nicht \\(${b} \\cdot ${x}\\).`, frage2: `Wie groß ist \\(f(${x})\\) richtig?`, label: `f(${x}) =`, soll: b ** x, loes2: `\\(${b}^{${x}} = ${b ** x}\\)` }; },
  begr: () => ({ text: 'Eine Exponentialfunktion \\(f(x) = a^x\\) mit \\(a > 1\\) wird betrachtet.', frage: 'Warum nimmt sie nie negative Werte an?', optionen: ['Eine positive Zahl hoch einer beliebigen Zahl ist immer positiv.', 'Weil der Graph steigt.', 'Weil \\(x\\) positiv sein muss.', 'Sie nimmt negative Werte an.'], loesung: '\\(a^x > 0\\) für alle \\(x\\).' }),
  zuord: () => ({ text: 'Ordne jeden Funktionstyp seiner Gleichung zu.', optionen: ['\\(f(x) = x^2\\)', '\\(f(x) = 2^x\\)', '\\(f(x) = \\sin x\\)'], paare: [['Parabel', 0], ['Exponentialfunktion', 1], ['Sinusfunktion', 2]], afb: 1 }),
});
