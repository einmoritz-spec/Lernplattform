import { wahl, zufall } from '../../gemeinsam.js';
import { bauePaket, kommaZ } from './_fabrik.js';
const T = 'koerper';
export const bausteine = bauePaket(T, {
  wfPool: () => [
    { text: 'Das Volumen eines Quaders ist \\(V = a \\cdot b \\cdot c\\).', wahr: true },
    { text: 'Das Volumen eines Zylinders ist \\(V = \\pi r h\\).', wahr: false, grund: 'Es gilt \\(V = \\pi r^2 h\\).' },
    { text: 'Ein Würfel hat 12 Kanten.', wahr: true },
    { text: 'Ein Würfel hat 8 Flächen.', wahr: false, grund: 'Er hat 6 Flächen.' },
    { text: 'Das Volumen einer Pyramide ist ein Drittel von Grundfläche mal Höhe.', wahr: true },
    { text: 'Verdoppelt man alle Kanten eines Würfels, verdoppelt sich das Volumen.', wahr: false, grund: 'Es wird 8-mal so groß.' },
  ],
  fehlerSpez: () => { const a = zufall(3, 8), h = zufall(5, 12), fz = wahl([0, 1]); const G = a * a, V = (G * h) / 3;
    const z = [`G = ${a}^2 = ${G}`, fz === 0 ? `V = ${G} \\cdot ${h} = ${G * h}` : `V = \\frac{1}{3} \\cdot ${G} \\cdot ${h} = ${kommaZ(V)}`];
    return { text: `Eine quadratische Pyramide hat die Grundkante ${a} cm und die Höhe ${h} cm. Mia berechnet das Volumen mit einem Fehler.`, zeilen: fz === 0 ? z : [`G = ${a} \\cdot 2 = ${2 * a}`, `V = \\frac{1}{3} \\cdot ${2 * a} \\cdot ${h} = ${kommaZ((2 * a * h) / 3)}`], fz: fz === 0 ? 1 : 0, erkl: fz === 0 ? 'Bei der Pyramide fehlt der Faktor \\(\\frac{1}{3}\\).' : 'Die Grundfläche ist \\(a \\cdot a\\), nicht \\(a \\cdot 2\\).', frage2: 'Wie groß ist das Volumen richtig? (in cm³, auf zwei Nachkommastellen)', label: 'V ≈', nach: '\\text{ cm}^3', soll: V, tol: 0.011, loes2: `\\(V = \\frac{1}{3} \\cdot ${G} \\cdot ${h} \\approx ${kommaZ(V)}\\text{ cm}^3\\)` }; },
  begr: () => ({ text: 'Bei einem Würfel wird jede Kante verdoppelt.', frage: 'Wie ändert sich das Volumen?', optionen: ['Es wird 8-mal so groß, weil drei Längen verdoppelt werden.', 'Es wird 2-mal so groß.', 'Es wird 4-mal so groß.', 'Es bleibt gleich.'], loesung: '\\((2a)^3 = 8a^3\\)' }),
  zuord: () => ({ text: 'Ordne jedem Körper die passende Volumenformel zu.', optionen: ['\\(a \\cdot b \\cdot c\\)', '\\(\\pi r^2 h\\)', '\\(\\frac{1}{3} G h\\)'], paare: [['Quader', 0], ['Zylinder', 1], ['Pyramide', 2]], afb: 1 }),
});
