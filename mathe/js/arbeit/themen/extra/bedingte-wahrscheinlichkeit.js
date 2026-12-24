import { wahl, zufall } from '../../gemeinsam.js';
import { bauePaket } from './_fabrik.js';
export const bausteine = bauePaket('bedingte-wahrscheinlichkeit', {
  wfPool: () => [
    { text: 'Es gilt \\(P_A(B) = \\frac{P(A \\cap B)}{P(A)}\\).', wahr: true },
    { text: 'Sind \\(A\\) und \\(B\\) unabhängig, gilt \\(P(A \\cap B) = P(A) \\cdot P(B)\\).', wahr: true },
    { text: 'Es gilt immer \\(P_A(B) = P_B(A)\\).', wahr: false, grund: 'Im Allgemeinen sind beide verschieden.' },
    { text: 'Eine Vierfeldertafel zeigt Häufigkeiten oder Wahrscheinlichkeiten zweier Merkmale.', wahr: true },
    { text: 'Sind \\(A\\) und \\(B\\) unabhängig, gilt \\(P_A(B) = P(B)\\).', wahr: true },
    { text: 'Zwei unvereinbare Ereignisse mit positiver Wahrscheinlichkeit sind unabhängig.', wahr: false, grund: 'Es gilt \\(P(A \\cap B) = 0 \\neq P(A)\\cdot P(B)\\).' },
  ],
  fehlerSpez: () => { const a = wahl([0.4, 0.5, 0.6]), ab = wahl([0.1, 0.2]);
    const K = (x) => String(x).replace('.', '{,}');
    return { text: `Es gilt \\(P(A) = ${K(a)}\\) und \\(P(A \\cap B) = ${K(ab)}\\). Leo berechnet \\(P_A(B)\\).`, zeilen: [`P_A(B) = \\frac{P(A)}{P(A \\cap B)}`, `P_A(B) = \\frac{${K(a)}}{${K(ab)}} = ${K(+(a / ab).toFixed(2))}`], fz: 0, erkl: 'Zähler und Nenner sind vertauscht. Richtig ist \\(P_A(B) = \\frac{P(A \\cap B)}{P(A)}\\).', frage2: 'Wie groß ist \\(P_A(B)\\) richtig? (zwei Nachkommastellen)', label: 'P_A(B) =', soll: ab / a, tol: 0.006, loes2: `\\(\\frac{${K(ab)}}{${K(a)}} \\approx ${K(+(ab / a).toFixed(2))}\\)` }; },
  begr: () => ({ text: 'In einer Vierfeldertafel steht \\(P(A \\cap B) = 0{,}2\\), \\(P(A) = 0{,}5\\), \\(P(B) = 0{,}5\\).', frage: 'Sind \\(A\\) und \\(B\\) unabhängig?', optionen: ['Nein, denn \\(P(A) \\cdot P(B) = 0{,}25 \\neq 0{,}2\\).', 'Ja, weil beide 0,5 sind.', 'Ja, weil \\(0{,}2 < 0{,}5\\).', 'Das kann man nie prüfen.'], loesung: '\\(0{,}5 \\cdot 0{,}5 = 0{,}25\\)' }),
  zuord: () => ({ text: 'Ordne jeder Schreibweise ihre Bedeutung zu.', optionen: ['\\(A\\) und \\(B\\) treten beide ein', '\\(B\\) unter der Bedingung \\(A\\)', 'Gegenereignis von \\(A\\)'], paare: [['\\(P(A \\cap B)\\)', 0], ['\\(P_A(B)\\)', 1], ['\\(P(\\overline{A})\\)', 2]], afb: 2 }),
});
void zufall;
