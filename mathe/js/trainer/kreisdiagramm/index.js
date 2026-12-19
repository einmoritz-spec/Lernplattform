// Trainer: Kreisdiagramm – Anteile, Winkel, Anzahlen
import { zufall, wahl, artZweig } from '../gemeinsam.js';
import { folge, zahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Kreisdiagramm';
export const stufen = ['leicht', 'mittel', 'schwer'];
const THEMEN = ['Lieblingsfächer', 'Haustiere', 'Schulwege', 'Eissorten', 'Sportarten'];

function neueAufgabeStufe(stufe) {
  const th = wahl(THEMEN);
  if (stufe === 'leicht') {
    const p = 5 * zufall(2, 14), w = 3.6 * p;
    return folge({ text: `In einer Umfrage zu „${th}“ entfallen ${p} % der Stimmen auf eine Antwort. Sie soll im Kreisdiagramm dargestellt werden.`, tex: '\\text{ganzer Kreis} = 360^\\circ = 100\\,\\%', schritte: [
      zahlSchritt({ id: 'e', titel: '1 Prozent', frage: 'Wie viel Grad entsprechen 1 %?', felder: [{ label: '1\\,\\% =', soll: 3.6, nach: '^\\circ' }], tipps: ['\\(360^\\circ : 100\\)'], loesung: `\\(360^\\circ : 100 = 3{,}6^\\circ\\)` }),
      zahlSchritt({ id: 'w', titel: 'Winkel', frage: `Wie groß ist der Winkel für ${p} %?`, felder: [{ label: '\\alpha =', soll: w, nach: '^\\circ' }], tipps: ['Prozentzahl mal 3,6°.'], loesung: `\\(${p} \\cdot 3{,}6^\\circ = ${w}^\\circ\\)` }),
    ] });
  }
  if (stufe === 'mittel') {
    const N = wahl([20, 24, 30, 36, 40, 45, 60]), k = zufall(2, N / 2), w = (360 * k) / N;
    return folge({ text: `${N} Kinder wurden zu „${th}“ befragt. ${k} Kinder haben dieselbe Antwort gegeben.`, schritte: [
      zahlSchritt({ id: 'a', titel: 'Anteil', frage: 'Wie viel Prozent sind das?', felder: [{ label: 'p =', soll: (100 * k) / N, nach: '\\%' }], tipps: ['\\(\\frac{k}{N} \\cdot 100\\)'], loesung: `\\(\\frac{${k}}{${N}} = ${+((100 * k) / N).toFixed(2)}\\,\\%\\)` }),
      zahlSchritt({ id: 'w', titel: 'Winkel', frage: 'Wie groß ist der Kreisausschnitt?', felder: [{ label: '\\alpha =', soll: w, nach: '^\\circ' }], tipps: ['\\(\\alpha = \\frac{k}{N} \\cdot 360^\\circ\\)'], loesung: `\\(\\frac{${k}}{${N}} \\cdot 360^\\circ = ${w}^\\circ\\)` }),
    ] });
  }
  const N = wahl([40, 60, 72, 90, 120, 180]), k = zufall(3, N / 3), w = (360 * k) / N;
  return folge({ text: `Im Kreisdiagramm zu „${th}“ hat ein Ausschnitt den Winkel \\(${w}^\\circ\\). Insgesamt wurden ${N} Personen befragt.`, schritte: [
    zahlSchritt({ id: 'p', titel: 'Anteil', frage: 'Wie viel Prozent gehören zu diesem Ausschnitt?', felder: [{ label: 'p =', soll: w / 3.6, nach: '\\%' }], tipps: ['\\(\\frac{\\alpha}{360^\\circ} \\cdot 100\\)'], loesung: `\\(${w} : 3{,}6 = ${+(w / 3.6).toFixed(2)}\\,\\%\\)` }),
    zahlSchritt({ id: 'z', titel: 'Anzahl', frage: 'Wie viele Personen sind das?', felder: [{ label: '\\text{Anzahl} =', soll: k }], tipps: [`\\(\\frac{\\alpha}{360^\\circ} \\cdot ${N}\\)`], loesung: `\\(\\frac{${w}}{360} \\cdot ${N} = ${k}\\)` }),
    zahlSchritt({ id: 'r', titel: 'Rest', frage: 'Wie viel Grad bleiben für alle anderen Antworten zusammen?', felder: [{ label: '\\beta =', soll: 360 - w, nach: '^\\circ' }], tipps: ['Der Vollkreis hat 360°.'], loesung: `\\(360^\\circ - ${w}^\\circ = ${360 - w}^\\circ\\)` }),
  ] });
}

// Aufgabenarten: jede Art entspricht einem Aufgabentyp (bisher über die Stufe gewählt)
export const arten = [
  { id: 'prozent', titel: 'Winkel aus Prozent' },
  { id: 'anzahl', titel: 'Winkel aus Anzahlen' },
  { id: 'rueckwaerts', titel: 'Aus dem Winkel zurückrechnen' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { prozent: 'leicht', anzahl: 'mittel', rueckwaerts: 'schwer' }, stufe));
  return neueAufgabeStufe(stufe);
}
