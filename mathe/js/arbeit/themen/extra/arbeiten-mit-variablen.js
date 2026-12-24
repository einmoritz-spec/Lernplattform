import { wahl, zufall } from '../../gemeinsam.js';
import { bauePaket } from './_fabrik.js';
export const bausteine = bauePaket('arbeiten-mit-variablen', {
  wfPool: () => [
    { text: 'Es gilt \\((a + b)^2 = a^2 + 2ab + b^2\\).', wahr: true },
    { text: 'Es gilt \\((a + b)^2 = a^2 + b^2\\).', wahr: false, grund: 'Der Term \\(2ab\\) fehlt.' },
    { text: 'Es gilt \\((a - b)(a + b) = a^2 - b^2\\).', wahr: true },
    { text: 'Es gilt \\(3x + 4x = 7x^2\\).', wahr: false, grund: 'Es ist \\(7x\\).' },
    { text: 'Es gilt \\(2(x + 3) = 2x + 6\\).', wahr: true },
    { text: 'Es gilt \\((a - b)^2 = a^2 - b^2\\).', wahr: false, grund: 'Es ist \\(a^2 - 2ab + b^2\\).' },
  ],
  fehlerSpez: () => { const a = zufall(2, 6);
    return { text: `Ben multipliziert \\((x + ${a})^2\\) aus. Sein Ergebnis enthält einen Fehler.`, zeilen: [`(x + ${a})^2 = x^2 + ${a}^2`, `= x^2 + ${a * a}`], fz: 0, erkl: 'Das gemischte Glied \\(2 \\cdot a \\cdot x\\) fehlt.', frage2: `Wie lautet der Koeffizient von \\(x\\) im richtigen Ergebnis?`, label: '', soll: 2 * a, loes2: `\\(x^2 + ${2 * a}x + ${a * a}\\)` }; },
  begr: () => ({ text: 'Für \\(a = 3\\) und \\(b = 4\\) werden \\((a + b)^2\\) und \\(a^2 + b^2\\) verglichen.', frage: 'Was zeigt das?', optionen: ['\\((3+4)^2 = 49\\), aber \\(3^2 + 4^2 = 25\\): Die Terme sind nicht gleich.', 'Beide Terme sind immer gleich.', 'Man darf nie Zahlen einsetzen.', '\\(49 = 25\\).'], loesung: 'Ein Gegenbeispiel genügt.' }),
  zuord: () => ({ text: 'Ordne jeden Term seiner ausmultiplizierten Form zu.', optionen: ['\\(x^2 + 6x + 9\\)', '\\(x^2 - 9\\)', '\\(x^2 - 6x + 9\\)'], paare: [['\\((x + 3)^2\\)', 0], ['\\((x - 3)(x + 3)\\)', 1], ['\\((x - 3)^2\\)', 2]], afb: 1 }),
});
void wahl;
