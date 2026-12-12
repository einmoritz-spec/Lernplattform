import { wahl, zufall } from '../../gemeinsam.js';
import { bauePaket } from './_fabrik.js';
export const bausteine = bauePaket('daten-darstellen', {
  wfPool: () => [
    { text: 'Der Median teilt eine geordnete Datenreihe in zwei gleich große Hälften.', wahr: true },
    { text: 'Das arithmetische Mittel ist immer ein Wert der Datenreihe.', wahr: false, grund: 'Es muss nicht in den Daten vorkommen.' },
    { text: 'Der Modus ist der am häufigsten vorkommende Wert.', wahr: true },
    { text: 'Die Spannweite ist die Differenz aus größtem und kleinstem Wert.', wahr: true },
    { text: 'Ausreißer verändern den Median stärker als das arithmetische Mittel.', wahr: false, grund: 'Das Mittel reagiert stärker auf Ausreißer.' },
    { text: 'Ein Kreisdiagramm zeigt die Anteile am Ganzen.', wahr: true },
  ],
  fehlerSpez: () => { const a = zufall(2, 6), b = zufall(7, 11), c = zufall(12, 16); const m = (a + b + c) / 3;
    return { text: `Drei Messwerte: ${a}, ${b}, ${c}. Leo berechnet das arithmetische Mittel.`, zeilen: [`\\bar{x} = (${a} + ${b} + ${c}) : 2`, `\\bar{x} = ${String(+((a + b + c) / 2).toFixed(2)).replace('.', '{,}')}`], fz: 0, erkl: 'Es muss durch die Anzahl der Werte (3) geteilt werden.', frage2: 'Wie groß ist das Mittel richtig? (zwei Nachkommastellen)', label: '\\bar{x} =', soll: m, tol: 0.011, loes2: `\\(${a + b + c} : 3 \\approx ${String(+m.toFixed(2)).replace('.', '{,}')}\\)` }; },
  begr: () => ({ text: 'Die Daten 3, 4, 4, 5, 84 haben den Mittelwert 20 und den Median 4.', frage: 'Welcher Wert beschreibt die Daten besser?', optionen: ['Der Median, weil der Ausreißer 84 das Mittel stark verfälscht.', 'Das Mittel, weil es größer ist.', 'Beide sind gleich gut.', 'Keiner von beiden.'], loesung: 'Der Median ist robust gegenüber Ausreißern.' }),
  zuord: () => ({ text: 'Ordne jede Kenngröße ihrer Beschreibung zu.', optionen: ['häufigster Wert', 'mittlerer Wert der geordneten Reihe', 'größter minus kleinster Wert'], paare: [['Modus', 0], ['Median', 1], ['Spannweite', 2]], afb: 1 }),
});
void wahl;
