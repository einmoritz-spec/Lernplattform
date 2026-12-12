import { wahl, zufall } from '../../gemeinsam.js';
import { bauePaket } from './_fabrik.js';
export const bausteine = bauePaket('proportionalitaet', {
  wfPool: () => [
    { text: 'Bei einer proportionalen Zuordnung ist der Quotient \\(\\frac{y}{x}\\) konstant.', wahr: true },
    { text: 'Bei einer antiproportionalen Zuordnung ist der Quotient \\(\\frac{y}{x}\\) konstant.', wahr: false, grund: 'Dort ist das Produkt \\(x \\cdot y\\) konstant.' },
    { text: 'Doppelte Arbeiterzahl bedeutet bei gleicher Arbeit die halbe Zeit.', wahr: true },
    { text: 'Der Graph einer proportionalen Zuordnung ist eine Gerade durch den Ursprung.', wahr: true },
    { text: 'Die Zuordnung „Alter → Körpergröße“ ist proportional.', wahr: false, grund: 'Kinder wachsen nicht gleichmäßig.' },
    { text: 'Der Graph einer antiproportionalen Zuordnung ist eine Gerade.', wahr: false, grund: 'Er ist eine Hyperbel.' },
  ],
  fehlerSpez: () => { const m = zufall(3, 6), p = zufall(2, 5) * 2, t = m * 2; const w = t * p / m;
    return { text: `${m} Pumpen leeren ein Becken in ${p} Stunden. Kai berechnet die Zeit für ${t} Pumpen.`, zeilen: [`${m} \\text{ Pumpen} \\to ${p}\\text{ h}`, `${t} \\text{ Pumpen} \\to ${p} \\cdot 2 = ${p * 2}\\text{ h}`], fz: 1, erkl: 'Mehr Pumpen brauchen weniger Zeit (antiproportional).', frage2: `Wie lange brauchen ${t} Pumpen? (in Stunden)`, label: 't =', nach: '\\text{ h}', soll: p / 2, tol: 0.011, loes2: `\\(${p}\\text{ h} : 2 = ${String(p / 2).replace('.', '{,}')}\\text{ h}\\)`, _: w }; },
  begr: () => ({ text: 'Ein Auto fährt 100 km in 2 Stunden und 200 km in 4 Stunden.', frage: 'Warum ist die Zuordnung Zeit → Strecke proportional (bei konstanter Geschwindigkeit)?', optionen: ['Zur doppelten Zeit gehört die doppelte Strecke.', 'Weil beide Zahlen gerade sind.', 'Weil die Strecke größer ist als die Zeit.', 'Sie ist antiproportional.'], loesung: '\\(\\frac{100}{2} = \\frac{200}{4} = 50\\)' }),
  zuord: () => ({ text: 'Ist die Zuordnung proportional, antiproportional oder keins von beidem?', optionen: ['proportional', 'antiproportional', 'weder noch'], paare: [['Anzahl Brötchen → Preis', 0], ['Anzahl Arbeiter → Zeit', 1], ['Alter → Schuhgröße', 2]], afb: 2 }),
});
void wahl;
