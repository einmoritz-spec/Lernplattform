import { wahl, zufall } from '../../gemeinsam.js';
import { bauePaket } from './_fabrik.js';
export const bausteine = bauePaket('haeufigkeitsverteilungen', {
  wfPool: () => [
    { text: 'Die relative Häufigkeit ist die absolute Häufigkeit geteilt durch die Gesamtzahl.', wahr: true },
    { text: 'Die Summe aller relativen Häufigkeiten ist 1.', wahr: true },
    { text: 'Relative Häufigkeiten können größer als 1 sein.', wahr: false, grund: 'Sie liegen zwischen 0 und 1.' },
    { text: 'Die absolute Häufigkeit gibt an, wie oft ein Wert vorkommt.', wahr: true },
    { text: 'Bei einer Strichliste zählt man die absoluten Häufigkeiten.', wahr: true },
    { text: 'Eine relative Häufigkeit von 0,25 entspricht 2,5 %.', wahr: false, grund: 'Sie entspricht 25 %.' },
  ],
  fehlerSpez: () => { const [n, k] = wahl([[20, 4], [20, 8], [25, 4], [25, 10], [40, 8], [40, 16], [40, 5], [50, 8], [50, 16], [50, 4]]);
    return { text: `Bei ${n} Würfen fällt ${k}-mal die Sechs. Tim berechnet die relative Häufigkeit.`, zeilen: [`h = \\frac{${n}}{${k}}`, `h = ${String(n / k).replace('.', '{,}')}`], fz: 0, erkl: 'Man teilt die absolute Häufigkeit durch die Gesamtzahl, nicht umgekehrt.', frage2: 'Wie groß ist die relative Häufigkeit richtig?', label: 'h =', soll: k / n, tol: 6e-4, loes2: `\\(\\frac{${k}}{${n}} = ${String(k / n).replace('.', '{,}')}\\)` }; },
  begr: () => ({ text: 'Bei 10 Würfen fällt 3-mal Kopf, bei 1000 Würfen 520-mal.', frage: 'Welche Aussage ist plausibel?', optionen: ['Bei vielen Versuchen nähert sich die relative Häufigkeit der Wahrscheinlichkeit an.', 'Die kleine Versuchszahl ist genauer.', 'Die relative Häufigkeit ist immer genau 0,5.', 'Zufall folgt keiner Regel.'], loesung: 'Gesetz der großen Zahlen.' }),
  zuord: () => ({ text: 'Ordne jedem Ausdruck seine Bedeutung zu.', optionen: ['Anzahl des Auftretens', 'Anteil an allen Versuchen', 'Anteil in Prozent'], paare: [['absolute Häufigkeit', 0], ['relative Häufigkeit', 1], ['relative Häufigkeit mal 100', 2]], afb: 1 }),
});
void zufall;
