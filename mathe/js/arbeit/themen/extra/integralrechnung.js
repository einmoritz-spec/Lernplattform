import { nz, wahl } from '../../gemeinsam.js';
import { bauePaket } from './_fabrik.js';
const T = 'integralrechnung';
export const bausteine = bauePaket(T, {
  wfPool: () => [
    { text: 'Eine Stammfunktion von \\(f(x) = 2x\\) ist \\(F(x) = x^2\\).', wahr: true },
    { text: 'Eine Stammfunktion von \\(f(x) = x^2\\) ist \\(F(x) = 2x\\).', wahr: false, grund: 'Es ist \\(F(x) = \\frac{1}{3}x^3\\).' },
    { text: 'Stammfunktionen einer Funktion unterscheiden sich nur um eine Konstante.', wahr: true },
    { text: 'Es gilt \\(\\int_a^b f(x)\\,dx = F(b) - F(a)\\).', wahr: true },
    { text: 'Es gilt \\(\\int_a^b f(x)\\,dx = F(a) - F(b)\\).', wahr: false, grund: 'Es ist \\(F(b) - F(a)\\).' },
    { text: 'Liegt der Graph im ganzen Intervall \\([a; b]\\) mit \\(a < b\\) unter der \\(x\\)-Achse, ist \\(\\int_a^b f(x)\\,dx\\) negativ.', wahr: true },
  ],
  fehlerSpez: () => { const a = nz(2, 6) * 2, b = wahl([2, 3, 4]); const wert = (a * b * b) / 2;
    return { text: `Berechnet wird \\(\\int_0^{${b}} ${a}x\\,dx\\). Jan hat sich verrechnet.`, zeilen: [`F(x) = ${a}x^2`, `\\int_0^{${b}} ${a}x\\,dx = F(${b}) - F(0) = ${a * b * b}`], fz: 0, erkl: 'Beim Aufleiten von \\(x\\) muss durch den neuen Exponenten 2 geteilt werden.', frage2: 'Wie groß ist das Integral richtig?', soll: wert, label: 'I =', loes2: `\\(F(x) = ${a / 2}x^2\\), also \\(I = F(${b}) - F(0) = ${wert}\\)` }; },
  begr: () => ({ text: 'Für \\(f(x) = x\\) gilt \\(\\int_{-1}^{1} x\\,dx = 0\\), obwohl die Fläche nicht null ist.', frage: 'Warum?', optionen: ['Flächen über und unter der \\(x\\)-Achse haben verschiedene Vorzeichen und heben sich auf.', 'Weil die Funktion linear ist.', 'Weil die Grenzen gleich groß sind.', 'Das Integral ist immer 0.'], loesung: 'Die orientierten Flächen sind gleich groß, aber entgegengesetzt.' }),
  zuord: () => ({ text: 'Ordne jeder Funktion eine Stammfunktion zu.', optionen: ['\\(\\frac{1}{2}x^2\\)', '\\(x^3\\)', '\\(2x\\)'], paare: [['\\(f(x) = x\\)', 0], ['\\(f(x) = 3x^2\\)', 1], ['\\(f(x) = 2\\)', 2]], afb: 1 }),
});
