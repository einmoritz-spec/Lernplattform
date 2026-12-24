import { wahl, zufall } from '../../gemeinsam.js';
import { bauePaket } from './_fabrik.js';
export const bausteine = bauePaket('kreise-in-koordinaten', {
  wfPool: () => [
    { text: 'Der Kreis \\((x-2)^2 + (y+1)^2 = 9\\) hat den Mittelpunkt \\(M(2 \\mid -1)\\).', wahr: true },
    { text: 'Der Kreis \\((x-2)^2 + (y+1)^2 = 9\\) hat den Radius 9.', wahr: false, grund: 'Der Radius ist 3.' },
    { text: 'Der Kreis \\(x^2 + y^2 = 25\\) geht durch den Punkt \\(P(3 \\mid 4)\\).', wahr: true },
    { text: 'Der Kreis \\(x^2 + y^2 = 25\\) geht durch den Punkt \\(P(4 \\mid 4)\\).', wahr: false, grund: '\\(16 + 16 = 32 \\neq 25\\)' },
    { text: 'Eine Tangente steht senkrecht auf dem Radius zum Berührpunkt.', wahr: true },
    { text: 'Der Kreis \\(x^2 + y^2 = 16\\) hat den Mittelpunkt \\((0 \\mid 0)\\).', wahr: true },
  ],
  fehlerSpez: () => { const r = zufall(3, 9);
    return { text: `Ein Kreis um den Ursprung hat die Gleichung \\(x^2 + y^2 = ${r * r}\\). Eva bestimmt den Radius.`, zeilen: [`r^2 = ${r * r}`, `r = ${r * r} : 2 = ${String((r * r) / 2).replace('.', '{,}')}`], fz: 1, erkl: 'Man muss die Wurzel ziehen, nicht durch 2 teilen.', frage2: 'Wie groß ist der Radius richtig?', label: 'r =', soll: r, loes2: `\\(r = \\sqrt{${r * r}} = ${r}\\)` }; },
  begr: () => ({ text: 'Ein Punkt \\(P\\) hat von \\(M\\) den Abstand 5, der Kreis um \\(M\\) hat den Radius 4.', frage: 'Wo liegt \\(P\\)?', optionen: ['Außerhalb des Kreises, weil der Abstand größer als der Radius ist.', 'Auf dem Kreis.', 'Im Inneren des Kreises.', 'Das lässt sich nicht sagen.'], loesung: '\\(5 > 4\\)' }),
  zuord: () => ({ text: 'Ordne jeder Kreisgleichung ihren Radius zu.', optionen: ['\\(r = 2\\)', '\\(r = 3\\)', '\\(r = 5\\)'], paare: [['\\(x^2 + y^2 = 4\\)', 0], ['\\((x-1)^2 + y^2 = 9\\)', 1], ['\\(x^2 + (y+2)^2 = 25\\)', 2]], afb: 2 }),
});
void wahl; void zufall;
