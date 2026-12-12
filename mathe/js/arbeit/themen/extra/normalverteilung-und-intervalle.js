import { wahl, zufall } from '../../gemeinsam.js';
import { bauePaket } from './_fabrik.js';
export const bausteine = bauePaket('normalverteilung-und-intervalle', {
  wfPool: () => [
    { text: 'Die Dichtefunktion der Normalverteilung ist glockenförmig und symmetrisch zu \\(\\mu\\).', wahr: true },
    { text: 'Im Intervall \\([\\mu - \\sigma; \\mu + \\sigma]\\) liegen etwa 68 % der Werte.', wahr: true },
    { text: 'Im Intervall \\([\\mu - 2\\sigma; \\mu + 2\\sigma]\\) liegen etwa 68 % der Werte.', wahr: false, grund: 'Dort liegen etwa 95 %.' },
    { text: 'Eine größere Standardabweichung macht die Glockenkurve breiter und flacher.', wahr: true },
    { text: 'Die Fläche unter der Glockenkurve ist 1.', wahr: true },
    { text: 'Der Erwartungswert liegt immer am Rand der Verteilung.', wahr: false, grund: 'Er liegt in der Mitte, am Hochpunkt.' },
  ],
  fehlerSpez: () => { const m = wahl([50, 100, 170]), s = wahl([5, 10, 15]);
    return { text: `Eine Größe ist normalverteilt mit \\(\\mu = ${m}\\) und \\(\\sigma = ${s}\\). Mia gibt das \\(1\\sigma\\)-Intervall an.`, zeilen: [`[\\mu - \\sigma;\\ \\mu + \\sigma]`, `[${m} - ${s};\\ ${m} + ${s}] = [${m - s};\\ ${m - s}]`], fz: 1, erkl: 'Die obere Grenze ist \\(\\mu + \\sigma\\), nicht \\(\\mu - \\sigma\\).', frage2: 'Wie lautet die obere Intervallgrenze?', label: '', soll: m + s, loes2: `\\([${m - s};\\ ${m + s}]\\)` }; },
  begr: () => ({ text: 'Zwei Normalverteilungen haben denselben Erwartungswert, aber \\(\\sigma_1 = 2\\) und \\(\\sigma_2 = 5\\).', frage: 'Welche Kurve ist höher und schmaler?', optionen: ['Die mit \\(\\sigma = 2\\), weil die Fläche 1 bleibt und die Werte enger beieinander liegen.', 'Die mit \\(\\sigma = 5\\).', 'Beide sind gleich.', 'Das hängt vom Erwartungswert ab.'], loesung: 'Kleineres \\(\\sigma\\): höhere, schmalere Glocke.' }),
  zuord: () => ({ text: 'Ordne jedem Intervall den ungefähren Anteil der Werte zu.', optionen: ['ca. 68 %', 'ca. 95 %', 'ca. 99,7 %'], paare: [['\\(\\mu \\pm \\sigma\\)', 0], ['\\(\\mu \\pm 2\\sigma\\)', 1], ['\\(\\mu \\pm 3\\sigma\\)', 2]], afb: 1 }),
});
void zufall;
