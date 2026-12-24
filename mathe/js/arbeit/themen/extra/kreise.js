import { wahl, zufall } from '../../gemeinsam.js';
import { bauePaket, kommaZ } from './_fabrik.js';
const T = 'kreise';
export const bausteine = bauePaket(T, {
  wfPool: () => [
    { text: 'Der Umfang eines Kreises ist \\(U = 2\\pi r\\).', wahr: true },
    { text: 'Der Flächeninhalt eines Kreises ist \\(A = 2\\pi r\\).', wahr: false, grund: 'Es gilt \\(A = \\pi r^2\\).' },
    { text: 'Verdoppelt man den Radius, vervierfacht sich der Flächeninhalt.', wahr: true },
    { text: 'Verdoppelt man den Radius, verdoppelt sich der Flächeninhalt.', wahr: false, grund: 'Er vervierfacht sich.' },
    { text: 'Der Durchmesser ist doppelt so lang wie der Radius.', wahr: true },
    { text: 'Verdoppelt man den Radius, verdoppelt sich der Umfang.', wahr: true },
  ],
  fehlerSpez: () => { const r = zufall(3, 9), fz = wahl([0, 1]); const A = Math.PI * r * r;
    const zeilen = fz === 0 ? [`A = \\pi \\cdot ${r} \\cdot 2`, `A \\approx ${kommaZ(Math.PI * 2 * r)}`] : [`A = \\pi \\cdot ${r}^2`, `A \\approx ${kommaZ(A)} \\cdot 2 = ${kommaZ(2 * A)}`];
    return { text: `Ein Kreis hat den Radius ${r} cm. Ben berechnet den Flächeninhalt mit einem Fehler.`, zeilen, fz: fz === 0 ? 0 : 1, erkl: fz === 0 ? 'Der Radius muss quadriert werden, nicht verdoppelt.' : 'Am Ende wurde fälschlich mit 2 multipliziert.', frage2: 'Wie groß ist der Flächeninhalt richtig? (in cm², zwei Nachkommastellen)', label: 'A ≈', nach: '\\text{ cm}^2', soll: A, tol: 0.011, loes2: `\\(A = \\pi \\cdot ${r}^2 \\approx ${kommaZ(A)}\\text{ cm}^2\\)` }; },
  begr: () => ({ text: 'Ein Kreis hat den Radius \\(r\\). Der Radius wird verdreifacht.', frage: 'Wie ändert sich der Flächeninhalt?', optionen: ['Er wird 9-mal so groß, weil \\(r\\) quadratisch eingeht.', 'Er wird 3-mal so groß.', 'Er wird 6-mal so groß.', 'Er bleibt gleich.'], loesung: '\\((3r)^2 = 9r^2\\)' }),
  zuord: () => ({ text: 'Ordne jede Formel der richtigen Größe zu.', optionen: ['Umfang', 'Flächeninhalt', 'Durchmesser'], paare: [['\\(\\pi r^2\\)', 1], ['\\(2\\pi r\\)', 0], ['\\(2r\\)', 2]], afb: 1 }),
});
