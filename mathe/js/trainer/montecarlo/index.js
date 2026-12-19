// Trainer: Monte-Carlo-Simulation – Zufallspunkte, Hochrechnung, Zufallsziffern
import { zufall, wahl, artZweig } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Monte-Carlo-Simulation';
export const stufen = ['leicht', 'mittel', 'schwer'];
const dez = (v) => String(+v.toFixed(3)).replace('.', '{,}');

function neueAufgabeStufe(stufe) {
  if (stufe === 'leicht') {
    const n = wahl([50, 100, 200, 250, 500]), k = zufall(Math.ceil(n * 0.15), Math.floor(n * 0.8));
    const pz = (100 * k) / n;
    return folge({ text: `Ein Zufallsexperiment wurde ${n}-mal simuliert. Dabei trat das Ereignis \\(E\\) genau ${k}-mal ein.`, schritte: [
      zahlSchritt({ id: 'h', titel: 'Relative Häufigkeit', frage: 'Wie groß ist die relative Häufigkeit von \\(E\\) in Prozent?', felder: [{ label: 'h(E) =', soll: pz, nach: '%' }], tipps: ['\\(h = \\frac{\\text{Treffer}}{\\text{Versuche}}\\)'], loesung: `\\(h(E) = \\frac{${k}}{${n}} = ${dez(pz / 100)} = ${dez(pz)}\\,\\%\\)` }),
      zahlSchritt({ id: 'e', titel: 'Hochrechnung', frage: 'Mit dieser Schätzung: Wie oft tritt \\(E\\) bei 1000 Versuchen etwa ein?', felder: [{ label: '\\text{Anzahl} ≈', soll: (1000 * k) / n }], tipps: ['Schätzwert für die Wahrscheinlichkeit mal Anzahl der Versuche.'], loesung: `\\(${dez(pz / 100)} \\cdot 1000 = ${dez((1000 * k) / n)}\\)` }),
    ] });
  }
  if (stufe === 'mittel') {
    // Zufallspunkte in einem Rechteck → Flächenschätzung
    const a = zufall(4, 12), b = zufall(3, 10), n = wahl([100, 200, 250, 400, 500]);
    const k = Math.round(n * (0.25 + Math.random() * 0.5));
    const fl = (k / n) * a * b;
    return folge({ text: `Ein See liegt in einem Rechteck von ${a} km mal ${b} km. Per Computer wurden ${n} Zufallspunkte im Rechteck gesetzt; ${k} davon lagen im See.`, schritte: [
      zahlSchritt({ id: 'r', titel: 'Rechteckfläche', frage: 'Wie groß ist das Rechteck (in km²)?', felder: [{ label: 'A_R =', soll: a * b }], tipps: ['Länge mal Breite.'], loesung: `\\(${a} \\cdot ${b} = ${a * b}\\ \\text{km}^2\\)` }),
      zahlSchritt({ id: 'h', titel: 'Trefferanteil', frage: 'Welcher Anteil der Punkte lag im See (Dezimalzahl, auf 3 Stellen gerundet)?', felder: [{ label: 'h =', soll: +(k / n).toFixed(3) }], tol: 0.0011, tipps: ['\\(\\frac{k}{n}\\)'], loesung: `\\(\\frac{${k}}{${n}} \\approx ${dez(k / n)}\\)` }),
      zahlSchritt({ id: 'a', titel: 'Fläche des Sees', frage: 'Schätze die Fläche des Sees (in km², auf 2 Stellen gerundet).', felder: [{ label: 'A ≈', soll: +fl.toFixed(2) }], tol: 0.06, tipps: ['Anteil mal Rechteckfläche.'], loesung: `\\(A \\approx ${dez(k / n)} \\cdot ${a * b} \\approx ${dez(fl)}\\ \\text{km}^2\\)` }),
    ] });
  }
  // Zufallsziffern: mindestens eine 6 bei w Würfen
  const w = wahl([3, 4]), v = 10;
  const reihen = Array.from({ length: v }, () => Array.from({ length: w }, () => zufall(1, 6)));
  const treffer = reihen.filter((r) => r.includes(6)).length;
  const exakt = 100 * (1 - Math.pow(5 / 6, w));
  const liste = reihen.map((r) => r.join('')).join(' · ');
  return folge({ text: `Simulation: Es wird ${w}-mal gewürfelt, ein Versuch ist ein Durchgang mit ${w} Würfen. Gesucht ist die Wahrscheinlichkeit für mindestens eine 6. Zehn simulierte Durchgänge: ${liste}`, schritte: [
    zahlSchritt({ id: 't', titel: 'Treffer zählen', frage: 'In wie vielen der 10 Durchgänge kommt mindestens eine 6 vor?', felder: [{ label: '\\text{Treffer} =', soll: treffer }], tipps: ['Jeder Block ist ein Durchgang – zähle die Blöcke mit einer 6.'], loesung: `Blöcke mit einer 6: ${treffer}` }),
    zahlSchritt({ id: 's', titel: 'Schätzung', frage: 'Welche Wahrscheinlichkeit (in %) schätzt die Simulation?', felder: [{ label: 'P ≈', soll: treffer * 10, nach: '%' }], tipps: ['Treffer geteilt durch 10 Durchgänge.'], loesung: `\\(\\frac{${treffer}}{10} = ${treffer * 10}\\,\\%\\)` }),
    zahlSchritt({ id: 'x', titel: 'Exakter Wert', frage: `Berechne die exakte Wahrscheinlichkeit über das Gegenereignis (in %, auf 1 Stelle gerundet).`, felder: [{ label: 'P =', soll: +exakt.toFixed(1), nach: '%' }], tol: 0.11, tipps: [`Gegenereignis: bei allen ${w} Würfen keine 6.`, `\\(P = 1 - \\left(\\frac{5}{6}\\right)^{${w}}\\)`], loesung: `\\(1 - \\left(\\frac{5}{6}\\right)^{${w}} \\approx ${dez(exakt / 100)} = ${dez(+exakt.toFixed(1))}\\,\\%\\)` }),
    auswahlSchritt({ id: 'g', titel: 'Aussagekraft', frage: 'Wie wird die Schätzung zuverlässiger?', optionen: [{ id: 'a', text: 'mehr Durchgänge simulieren' }, { id: 'b', text: 'weniger Durchgänge simulieren' }, { id: 'c', text: 'nur Treffer zählen' }], soll: 'a', tipps: ['Gesetz der großen Zahlen.'], loesung: 'Je mehr Durchgänge, desto näher liegt die relative Häufigkeit an der Wahrscheinlichkeit.' }),
  ] });
}

// Aufgabenarten: jede Art entspricht einem Aufgabentyp (bisher über die Stufe gewählt)
export const arten = [
  { id: 'hochrechnen', titel: 'Hochrechnen' },
  { id: 'flaeche', titel: 'Flächen schätzen' },
  { id: 'simulation', titel: 'Simulation auswerten' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { hochrechnen: 'leicht', flaeche: 'mittel', simulation: 'schwer' }, stufe));
  return neueAufgabeStufe(stufe);
}
