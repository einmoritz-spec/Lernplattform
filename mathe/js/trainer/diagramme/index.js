// Trainer: Daten erfassen, darstellen und ablesen (Klasse 5/6)

import { wahl, zufall, mischen, artZweig } from '../gemeinsam.js';
import { zahlSchritt as Z, auswahlSchritt as A, folge, z } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Daten darstellen';
export const stufen = ['leicht', 'mittel', 'schwer'];

const THEMEN = [
  { frage: 'Lieblingsobst der Klasse 6b', kat: ['Apfel', 'Banane', 'Erdbeere', 'Kiwi', 'Mango'] },
  { frage: 'Schulweg der Klasse 5a', kat: ['Fuß', 'Rad', 'Bus', 'Auto'] },
  { frage: 'Haustiere der Klasse 6c', kat: ['Hund', 'Katze', 'Fisch', 'Hase', 'keins'] },
  { frage: 'Lieblingssport', kat: ['Fußball', 'Schwimmen', 'Turnen', 'Tanzen', 'Reiten'] },
];
const strich = (n) => '|'.repeat(n).replace(/\|\|\|\|\|/g, '卌 ').trim();

function neueAufgabeStufe(stufe) {
  const t = wahl(THEMEN);
  const kat = t.kat.slice(0, stufe === 'leicht' ? 4 : t.kat.length);
  const werte = kat.map(() => zufall(1, stufe === 'leicht' ? 9 : 12));
  const n = werte.reduce((a, b) => a + b, 0);
  const iMax = werte.indexOf(Math.max(...werte));
  const [i1, i2] = mischen(kat.map((_, i) => i)).slice(0, 2);
  const sch = [
    Z({ id: 'anz', titel: 'Ablesen', frage: `Wie viele haben „${kat[i1]}“ gewählt?`, felder: [{ label: 'Anzahl =', soll: werte[i1] }], tipps: ['Lies die Höhe der Säule ab bzw. zähle die Striche.'], loesung: `${werte[i1]}` }),
    Z({ id: 'ges', titel: 'Gesamtzahl', frage: 'Wie viele Kinder wurden insgesamt befragt?', felder: [{ label: 'n =', soll: n }], tipps: ['Alle Anzahlen addieren.'], loesung: `\\(n = ${werte.join(' + ')} = ${n}\\)` }),
    A({ id: 'max', titel: 'Häufigster Wert', frage: 'Welche Antwort wurde am häufigsten gegeben (Modalwert)?', optionen: kat.map((k, i) => ({ id: String(i), text: k })), soll: String(iMax),
      tipps: ['Höchste Säule.'], loesung: `${kat[iMax]} (${werte[iMax]}-mal)` }),
    Z({ id: 'diff', titel: 'Vergleichen', frage: `Wie viele mehr haben „${kat[i1]}“ als „${kat[i2]}“ gewählt? (negativ, falls weniger)`, felder: [{ label: '\\text{Unterschied} =', soll: werte[i1] - werte[i2] }], tipps: ['Differenz der beiden Anzahlen.'], loesung: `\\(${werte[i1]} - ${werte[i2]} = ${werte[i1] - werte[i2]}\\)` }),
  ];
  if (stufe !== 'leicht') sch.push(Z({ id: 'anteil', titel: 'Anteil', frage: `Welcher Anteil der Befragten hat „${kat[i1]}“ gewählt? (als Bruch oder in Prozent, z. B. 25%)`, felder: [{ label: '\\text{Anteil} =', soll: werte[i1] / n }], tol: 0.0006,
    tipps: ['Anzahl durch Gesamtzahl.'], loesung: `\\(\\dfrac{${werte[i1]}}{${n}} \\approx ${z(+(werte[i1] / n * 100).toFixed(1))}\\,\\%\\)` }));
  if (stufe === 'schwer') sch.push(Z({ id: 'mittel', titel: 'Durchschnitt pro Antwort', frage: 'Wie viele Stimmen entfallen im Durchschnitt auf eine Antwortmöglichkeit? (zwei Nachkommastellen)', felder: [{ label: '\\bar x \\approx', soll: n / kat.length }],
    tipps: ['Gesamtzahl durch Anzahl der Antwortmöglichkeiten.'], loesung: `\\(\\bar x = \\dfrac{${n}}{${kat.length}} \\approx ${z(+(n / kat.length).toFixed(2))}\\)` }));
  const tab = stufe === 'leicht';
  return folge({ text: `Umfrage: ${t.frage}.${tab ? ' Ergebnis als Strichliste:' : ' Das Säulendiagramm zeigt das Ergebnis.'}`,
    tex: tab ? [`\\begin{array}{l|l}${kat.map((k, i) => `\\text{${k}} & \\text{${strich(werte[i])}}`).join('\\\\')}\\end{array}`] : null,
    balken: { werte, labels: kat, alleFarbig: true }, schritte: sch });
}

// Aufgabenarten: jede Art entspricht einem Aufgabentyp (bisher über die Stufe gewählt)
export const arten = [
  { id: 'strichliste', titel: 'Strichliste auswerten' },
  { id: 'saeulen', titel: 'Säulendiagramm und Anteile' },
  { id: 'durchschnitt', titel: 'Durchschnitt pro Antwort' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { strichliste: 'leicht', saeulen: 'mittel', durchschnitt: 'schwer' }, stufe));
  return neueAufgabeStufe(stufe);
}
