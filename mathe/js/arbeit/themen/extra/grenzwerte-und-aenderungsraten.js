import { wahl, zufall } from '../../gemeinsam.js';
import { bauePaket } from './_fabrik.js';
export const bausteine = bauePaket('grenzwerte-und-aenderungsraten', {
  wfPool: () => [
    { text: 'Die mittlere Änderungsrate ist der Quotient \\(\\frac{f(b) - f(a)}{b - a}\\).', wahr: true },
    { text: 'Die mittlere Änderungsrate entspricht der Steigung der Sekante.', wahr: true },
    { text: 'Die momentane Änderungsrate entspricht der Steigung der Sekante.', wahr: false, grund: 'Sie entspricht der Steigung der Tangente.' },
    { text: 'Es gilt \\(\\lim_{x \\to \\infty} \\frac{1}{x} = 0\\).', wahr: true },
    { text: 'Es gilt \\(\\lim_{x \\to \\infty} x^2 = 0\\).', wahr: false, grund: '\\(x^2\\) wächst über alle Grenzen.' },
    { text: 'Der Differenzenquotient geht für \\(h \\to 0\\) in den Differentialquotienten über.', wahr: true },
  ],
  fehlerSpez: () => { const a = zufall(1, 3), b = a + zufall(1, 3);
    const s = (b * b - a * a) / (b - a);
    return { text: `Für \\(f(x) = x^2\\) wird die mittlere Änderungsrate zwischen \\(x = ${a}\\) und \\(x = ${b}\\) berechnet.`, zeilen: [`\\frac{f(${b}) - f(${a})}{${b} - ${a}} = \\frac{${b * b} - ${a * a}}{${b} - ${a}}`, `= \\frac{${b * b}}{${b}} - ${a * a} = ${b - a * a}`], fz: 1, erkl: 'Der ganze Zähler muss durch den ganzen Nenner geteilt werden.', frage2: 'Wie groß ist die mittlere Änderungsrate richtig?', soll: s, loes2: `\\(\\frac{${b * b - a * a}}{${b - a}} = ${s}\\)` }; },
  begr: () => ({ text: 'Der Punkt \\(Q\\) läuft auf dem Graphen auf \\(P\\) zu. Dabei ändert sich die Steigung der Sekante durch \\(P\\) und \\(Q\\).', frage: 'Wogegen strebt sie?', optionen: ['Gegen die Tangentensteigung in \\(P\\).', 'Gegen 0.', 'Gegen unendlich.', 'Gegen den Funktionswert in \\(P\\).'], loesung: 'Grenzwert des Differenzenquotienten.' }),
  zuord: () => ({ text: 'Ordne jedem Begriff die geometrische Bedeutung zu.', optionen: ['Steigung der Sekante', 'Steigung der Tangente', 'Funktionswert'], paare: [['mittlere Änderungsrate', 0], ['momentane Änderungsrate', 1], ['\\(f(a)\\)', 2]], afb: 1 }),
});
void wahl;
