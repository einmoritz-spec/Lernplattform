import { wahl, zufall } from '../../gemeinsam.js';
import { bauePaket } from './_fabrik.js';
export const bausteine = bauePaket('binomialverteilung', {
  wfPool: () => [
    { text: 'Der Erwartungswert einer binomialverteilten Zufallsgröße ist \\(n \\cdot p\\).', wahr: true },
    { text: 'Der Erwartungswert einer binomialverteilten Zufallsgröße ist \\(n + p\\).', wahr: false, grund: 'Er ist \\(n \\cdot p\\).' },
    { text: 'Bei einer Bernoulli-Kette sind die Versuche voneinander unabhängig.', wahr: true },
    { text: 'Bei einer Bernoulli-Kette gibt es pro Versuch genau zwei mögliche Ausgänge.', wahr: true },
    { text: 'Für \\(p = 0{,}5\\) ist die Verteilung \\(B(n; p)\\) symmetrisch.', wahr: true },
    { text: 'Ziehen ohne Zurücklegen aus einer kleinen Urne ist immer binomialverteilt.', wahr: false, grund: 'Die Wahrscheinlichkeit ändert sich von Zug zu Zug.' },
  ],
  fehlerSpez: () => { const n = wahl([10, 20, 50]), p = wahl([0.1, 0.2, 0.3, 0.5]); const e = n * p;
    return { text: `Ein Merkmal tritt mit \\(p = ${String(p).replace('.', '{,}')}\\) auf. Bei \\(n = ${n}\\) Versuchen berechnet Mia den Erwartungswert.`, zeilen: [`E(X) = n + p = ${n} + ${String(p).replace('.', '{,}')}`, `E(X) = ${String(n + p).replace('.', '{,}')}`], fz: 0, erkl: 'Der Erwartungswert ist \\(n \\cdot p\\).', frage2: 'Wie groß ist der Erwartungswert richtig?', label: 'E(X) =', soll: e, tol: 0.011, loes2: `\\(${n} \\cdot ${String(p).replace('.', '{,}')} = ${String(+e.toFixed(2)).replace('.', '{,}')}\\)` }; },
  begr: () => ({ text: 'Aus einer Urne wird 5-mal mit Zurücklegen gezogen.', frage: 'Warum ist die Trefferzahl binomialverteilt?', optionen: ['Jeder Zug hat dieselbe Trefferwahrscheinlichkeit und die Züge sind unabhängig.', 'Weil es 5 Züge sind.', 'Weil die Urne bunt ist.', 'Sie ist nicht binomialverteilt.'], loesung: 'Bernoulli-Kette der Länge 5.' }),
  zuord: () => ({ text: 'Ordne jedem Begriff seine Bedeutung zu.', optionen: ['Anzahl der Versuche', 'Trefferwahrscheinlichkeit', 'Anzahl der Treffer'], paare: [['\\(n\\)', 0], ['\\(p\\)', 1], ['\\(k\\)', 2]], afb: 1 }),
});
void zufall;
