import { wahl, zufall } from '../../gemeinsam.js';
import { bauePaket } from './_fabrik.js';
export const bausteine = bauePaket('umfang-flaeche-volumen', {
  wfPool: () => [
    { text: 'Der Umfang eines Rechtecks ist \\(2(a + b)\\).', wahr: true },
    { text: 'Der Flächeninhalt eines Rechtecks ist \\(2(a + b)\\).', wahr: false, grund: 'Es ist \\(a \\cdot b\\).' },
    { text: '1 m² entspricht 10 000 cm².', wahr: true },
    { text: 'Das Volumen eines Würfels mit Kante \\(a\\) ist \\(a^3\\).', wahr: true },
    { text: '1 m³ entspricht 100 l.', wahr: false, grund: '1 m³ entspricht 1000 l.' },
    { text: 'Der Flächeninhalt eines Quadrats mit Seite 5 cm ist 25 cm².', wahr: true },
  ],
  fehlerSpez: () => { const a = zufall(4, 12), b = zufall(3, 9);
    return { text: `Ein Rechteck ist ${a} cm lang und ${b} cm breit. Ina berechnet den Umfang.`, zeilen: [`U = ${a} + ${b}`, `U = ${a + b}\\text{ cm}`], fz: 0, erkl: 'Der Umfang ist \\(2 \\cdot (a + b)\\), alle vier Seiten zählen.', frage2: 'Wie groß ist der Umfang richtig? (in cm)', label: 'U =', nach: '\\text{ cm}', soll: 2 * (a + b), loes2: `\\(2 \\cdot (${a} + ${b}) = ${2 * (a + b)}\\text{ cm}\\)` }; },
  begr: () => ({ text: 'Ein Würfel hat die Kantenlänge 2 cm.', frage: 'Warum ist das Volumen 8 cm³ und nicht 6 cm³?', optionen: ['Das Volumen ist \\(2 \\cdot 2 \\cdot 2\\), nicht \\(2 \\cdot 3\\).', 'Weil ein Würfel 8 Ecken hat.', 'Weil 2 + 2 + 2 = 6.', 'Es sind 6 cm³.'], loesung: '\\(2^3 = 8\\)' }),
  zuord: () => ({ text: 'Ordne jede Größe der passenden Einheit zu.', optionen: ['cm', 'cm²', 'cm³'], paare: [['Umfang', 0], ['Flächeninhalt', 1], ['Volumen', 2]], afb: 1 }),
});
void wahl;
