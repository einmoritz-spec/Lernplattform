import { wahl, zufall } from '../../gemeinsam.js';
import { bauePaket } from './_fabrik.js';
export const bausteine = bauePaket('zufallsgroessen', {
  wfPool: () => [
    { text: 'Der Erwartungswert ist \\(E(X) = \\sum x_i \\cdot P(X = x_i)\\).', wahr: true },
    { text: 'Die Summe aller Wahrscheinlichkeiten einer Verteilung ist 1.', wahr: true },
    { text: 'Ein Spiel ist fair, wenn der Erwartungswert des Gewinns 0 ist.', wahr: true },
    { text: 'Der Erwartungswert muss ein möglicher Wert der Zufallsgröße sein.', wahr: false, grund: 'Beim Würfeln ist \\(E = 3{,}5\\).' },
    { text: 'Die Standardabweichung ist die Wurzel aus der Varianz.', wahr: true },
    { text: 'Die Varianz kann negativ sein.', wahr: false, grund: 'Sie ist nie negativ.' },
  ],
  fehlerSpez: () => { const a = wahl([1, 2, 3]), b = wahl([5, 10]);
    const E = a * 0.5 + b * 0.5;
    return { text: `Eine Zufallsgröße nimmt die Werte ${a} und ${b} jeweils mit der Wahrscheinlichkeit 0,5 an. Ina berechnet \\(E(X)\\).`, zeilen: [`E(X) = ${a} \\cdot 0{,}5 \\cdot ${b} \\cdot 0{,}5`, `E(X) = ${String(a * b * 0.25).replace('.', '{,}')}`], fz: 0, erkl: 'Die Produkte \\(x_i \\cdot p_i\\) werden addiert, nicht multipliziert.', frage2: 'Wie groß ist der Erwartungswert richtig?', label: 'E(X) =', soll: E, tol: 0.011, loes2: `\\(${a} \\cdot 0{,}5 + ${b} \\cdot 0{,}5 = ${String(E).replace('.', '{,}')}\\)` }; },
  begr: () => ({ text: 'Ein Spiel kostet 2 € Einsatz, der Erwartungswert der Auszahlung beträgt 1,50 €.', frage: 'Was bedeutet das auf lange Sicht?', optionen: ['Man verliert im Mittel 0,50 € pro Spiel.', 'Man gewinnt 1,50 € pro Spiel.', 'Man gewinnt immer.', 'Das Spiel ist fair.'], loesung: '\\(1{,}50 - 2 = -0{,}50\\)' }),
  zuord: () => ({ text: 'Ordne jedem Begriff die Bedeutung zu.', optionen: ['mittlerer Wert auf lange Sicht', 'mittlere quadratische Abweichung vom Erwartungswert', 'Wurzel der Varianz'], paare: [['Erwartungswert', 0], ['Varianz', 1], ['Standardabweichung', 2]], afb: 1 }),
});
void zufall;
