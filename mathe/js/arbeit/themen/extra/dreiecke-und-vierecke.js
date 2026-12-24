import { wahl, zufall } from '../../gemeinsam.js';
import { bauePaket } from './_fabrik.js';
export const bausteine = bauePaket('dreiecke-und-vierecke', {
  wfPool: () => [
    { text: 'Der Flächeninhalt eines Dreiecks ist \\(\\frac{1}{2} \\cdot g \\cdot h\\).', wahr: true },
    { text: 'Der Flächeninhalt eines Parallelogramms ist \\(\\frac{1}{2} \\cdot g \\cdot h\\).', wahr: false, grund: 'Es gilt \\(A = g \\cdot h\\).' },
    { text: 'Jede Raute ist ein Parallelogramm.', wahr: true },
    { text: 'Jedes Rechteck ist eine Raute.', wahr: false, grund: 'Nur Rechtecke mit gleich langen Seiten sind Rauten.' },
    { text: 'Die Diagonalen eines Rechtecks sind gleich lang.', wahr: true },
    { text: 'Ein Trapez hat mindestens ein Paar paralleler Seiten.', wahr: true },
  ],
  fehlerSpez: () => { const g = zufall(4, 10), h = zufall(3, 8); const A = (g * h) / 2;
    return { text: `Ein Dreieck hat die Grundseite ${g} cm und die Höhe ${h} cm. Nina berechnet den Flächeninhalt.`, zeilen: [`A = ${g} \\cdot ${h}`, `A = ${g * h}\\text{ cm}^2`], fz: 0, erkl: 'Beim Dreieck fehlt der Faktor \\(\\frac{1}{2}\\).', frage2: 'Wie groß ist der Flächeninhalt richtig? (in cm²)', label: 'A =', nach: '\\text{ cm}^2', soll: A, tol: 0.011, loes2: `\\(A = \\frac{1}{2} \\cdot ${g} \\cdot ${h} = ${String(A).replace('.', '{,}')}\\text{ cm}^2\\)` }; },
  begr: () => ({ text: 'Ein Parallelogramm und ein Rechteck haben dieselbe Grundseite und dieselbe Höhe.', frage: 'Warum haben sie denselben Flächeninhalt?', optionen: ['Das überstehende Dreieck lässt sich abschneiden und auf der anderen Seite ansetzen.', 'Weil beide vier Ecken haben.', 'Weil die Seiten gleich lang sind.', 'Sie haben nicht denselben Flächeninhalt.'], loesung: 'Beide haben \\(A = g \\cdot h\\).' }),
  zuord: () => ({ text: 'Ordne jede Figur der passenden Flächenformel zu.', optionen: ['\\(g \\cdot h\\)', '\\(\\frac{1}{2} g h\\)', '\\(\\frac{a+c}{2} \\cdot h\\)'], paare: [['Parallelogramm', 0], ['Dreieck', 1], ['Trapez', 2]], afb: 1 }),
});
void wahl;
