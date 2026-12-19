// Trainer: Abzählen – Urnenmodell, mit/ohne Zurücklegen, geordnet/ungeordnet

import { wahl, zufall, dezTex } from '../gemeinsam.js';
import { zahlSchritt as Z, auswahlSchritt as A, folge } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Abzählen und Urnenmodell';
export const stufen = ['leicht', 'mittel', 'schwer'];

// Kleine Wahrscheinlichkeiten als Zehnerpotenz, nie als „7e-8“
const klein = (v) => { if (v >= 1e-3) return dezTex(v, 6); const e = Math.floor(Math.log10(v)); return `${dezTex(v / 10 ** e, 2)} \\cdot 10^{${e}}`; };
const fak = (n) => (n <= 1 ? 1 : n * fak(n - 1));
const binom = (n, k) => Math.round(fak(n) / (fak(k) * fak(n - k)));
const MODELL = [
  { id: 'mz', text: 'mit Zurücklegen, Reihenfolge wichtig: \\(n^k\\)' },
  { id: 'oz', text: 'ohne Zurücklegen, Reihenfolge wichtig: \\(\\frac{n!}{(n-k)!}\\)' },
  { id: 'ou', text: 'ohne Zurücklegen, Reihenfolge egal: \\(\\binom{n}{k}\\)' },
];

// s = ab welcher Stufe die Szene vorkommt (0 leicht, 1 mittel, 2 schwer)
const SZENEN = [
  { s: 0, g: () => { const k = wahl([3, 4, 5]); return { art: 'mz', n: 10, k, text: `Ein Zahlenschloss hat ${k} Ringe mit den Ziffern 0 bis 9.`, frage: 'Wie viele Einstellungen gibt es?', p: 'Wie groß ist die Wahrscheinlichkeit, die richtige Kombination beim ersten Versuch zu erraten?' }; } },
  { s: 0, g: () => { const k = wahl([3, 4]); return { art: 'mz', n: 10, k, text: `Der PIN-Code eines Handys besteht aus ${k} Ziffern (0 bis 9). Ziffern dürfen sich wiederholen.`, frage: 'Wie viele verschiedene PINs gibt es?', p: 'Wie wahrscheinlich ist es, die PIN beim ersten Versuch zu erraten?' }; } },
  { s: 0, g: () => { const n = zufall(6, 10); return { art: 'oz', n, k: 3, text: `Bei einem Lauf mit ${n} Kindern werden Gold, Silber und Bronze vergeben.`, frage: 'Wie viele verschiedene Siegerpodeste sind möglich?', p: 'Wie wahrscheinlich ist ein bestimmtes Podest, wenn alle gleich stark sind?' }; } },
  { s: 0, g: () => { const n = zufall(6, 10); return { art: 'oz', n, k: 2, text: `Aus einer Gruppe von ${n} Kindern werden ein Sprecher und eine Stellvertreterin gewählt (verschiedene Personen).`, frage: 'Wie viele Besetzungen sind möglich?', p: 'Wie wahrscheinlich ist eine bestimmte Besetzung, wenn zufällig gelost wird?' }; } },
  { s: 0, g: () => { const n = zufall(5, 9), k = wahl([2, 3]); return { art: 'ou', n, k, text: `Aus ${n} Kindern werden ${k} für den Tischdienst ausgelost.`, frage: 'Wie viele verschiedene Gruppen sind möglich?', p: 'Wie wahrscheinlich ist eine bestimmte Gruppe?' }; } },
  { s: 0, g: () => { const n = wahl([6, 7, 8]), k = wahl([2, 3]); return { art: 'ou', n, k, text: `Eine Pizzeria bietet ${n} Sorten Belag an. Eine Pizza wird mit ${k === 2 ? 'zwei' : 'drei'} verschiedenen Belägen belegt, die Reihenfolge spielt keine Rolle.`, frage: 'Wie viele verschiedene Pizzen sind möglich?', p: 'Wie wahrscheinlich ist es, dass eine zufällig belegte Pizza genau deine Lieblingskombination hat?' }; } },
  { s: 0, g: () => { const k = wahl([2, 3, 4]); return { art: 'mz', n: 6, k, text: 'Ein Würfel wird mehrmals hintereinander geworfen und die Augenzahlen werden notiert.', frage: 'Wie viele verschiedene Ergebnisse (Zahlenfolgen) gibt es?', p: 'Wie wahrscheinlich ist es, nur Sechsen zu werfen?' }; } },
  { s: 0, g: () => { const k = wahl([4, 5, 6]); return { art: 'mz', n: 2, k, text: `Eine Münze wird ${k}-mal hintereinander geworfen und jedes Mal „Zahl“ oder „Wappen“ notiert.`, frage: 'Wie viele verschiedene Ergebnisfolgen gibt es?', p: 'Wie wahrscheinlich ist es, jedes Mal „Zahl“ zu werfen?' }; } },
  { s: 0, g: () => { const n = wahl([3, 4, 5]), k = wahl([3, 4]); return { art: 'mz', n, k, text: `Ein Eisbecher wird mit ${k} Kugeln aus ${n} Sorten gefüllt. Sorten dürfen mehrfach vorkommen, die Reihenfolge der Kugeln im Becher zählt.`, frage: 'Wie viele verschiedene Becher gibt es?', p: 'Wie wahrscheinlich ist es, dass ein zufällig gefüllter Becher genau deine Wunschfolge hat?' }; } },
  { s: 0, g: () => { const k = wahl([3, 4]); return { art: 'mz', n: 6, k, text: `Ein Fahrradschloss hat ${k} Ringe mit den Ziffern 1 bis 6.`, frage: 'Wie viele Einstellungen gibt es?', p: 'Wie wahrscheinlich ist es, das Schloss mit einem zufälligen Versuch zu öffnen?' }; } },
  { s: 0, g: () => { const n = wahl([6, 8, 10]); return { art: 'mz', n, k: 3, text: `Ein Spielautomat hat 3 Walzen mit je ${n} verschiedenen Symbolen. Jede Walze bleibt auf genau einem Symbol stehen.`, frage: 'Wie viele verschiedene Symbolfolgen sind möglich?', p: 'Wie wahrscheinlich ist eine bestimmte Symbolfolge?' }; } },
  { s: 0, g: () => { const n = wahl([4, 5]); return { art: 'oz', n, k: n, text: `${n} Kinder stellen sich hintereinander in einer Schlange auf.`, frage: 'Wie viele Reihenfolgen sind möglich?', p: 'Wie wahrscheinlich ist es, dass die Kinder sich zufällig genau in der Reihenfolge der Größe aufstellen?' }; } },
  { s: 0, g: () => { const n = zufall(5, 9); return { art: 'oz', n, k: 2, text: `In einer Gruppe von ${n} Kindern werden ein Kapitän und ein Torwart bestimmt (verschiedene Kinder).`, frage: 'Wie viele Besetzungen sind möglich?', p: 'Wie wahrscheinlich ist eine bestimmte Besetzung, wenn gelost wird?' }; } },
  { s: 0, g: () => { const n = zufall(5, 9); return { art: 'ou', n, k: 2, text: `Von ${n} Kindern spielen zwei zufällig ausgeloste Kinder gegeneinander Tischtennis.`, frage: 'Wie viele verschiedene Paarungen sind möglich?', p: 'Wie wahrscheinlich ist eine bestimmte Paarung?' }; } },
  { s: 0, g: () => { const n = wahl([5, 6, 7, 8, 9]); return { art: 'ou', n, k: 3, text: `Aus ${n} verschiedenen Bällen dürfen die Kinder drei für das Spiel auswählen.`, frage: 'Wie viele Auswahlen sind möglich?', p: 'Wie wahrscheinlich ist eine bestimmte Auswahl bei zufälligem Greifen?' }; } },
  { s: 1, g: () => { const n = wahl([4, 5, 6]); return { art: 'oz', n, k: n, text: `${n} Bücher sollen nebeneinander ins Regal gestellt werden.`, frage: 'Wie viele Anordnungen gibt es?', p: 'Wie wahrscheinlich ist eine zufällige Anordnung genau die alphabetische?' }; } },
  { s: 1, g: () => { const n = wahl([4, 5, 6]); return { art: 'oz', n, k: n, text: `${n} Kinder setzen sich nebeneinander auf ${n} Stühle in einer Reihe.`, frage: 'Wie viele Sitzordnungen gibt es?', p: 'Wie wahrscheinlich ist es, dass sich die Kinder zufällig genau in der Reihenfolge ihrer Namen setzen?' }; } },
  { s: 1, g: () => { const n = wahl([7, 8, 9, 10]), k = wahl([3, 4]); return { art: 'oz', n, k, text: `Aus ${n} Kindern wird eine ${k}er-Staffel gebildet. Die Reihenfolge der Läufer zählt.`, frage: 'Wie viele verschiedene Staffeln sind möglich?', p: 'Wie wahrscheinlich ist eine bestimmte Staffel, wenn zufällig aufgestellt wird?' }; } },
  { s: 1, g: () => { const k = wahl([4, 5]); return { art: 'oz', n: 10, k, text: `Ein Code besteht aus ${k} verschiedenen Ziffern von 0 bis 9. Keine Ziffer darf zweimal vorkommen.`, frage: 'Wie viele Codes gibt es?', p: 'Wie wahrscheinlich ist es, den Code zu erraten?' }; } },
  { s: 1, g: () => { const k = wahl([5, 6, 7]); return { art: 'mz', n: 3, k, text: `Ein Ankreuztest hat ${k} Fragen mit je 3 Antwortmöglichkeiten, von denen genau eine angekreuzt wird.`, frage: 'Wie viele verschiedene Antwortbögen sind möglich?', p: 'Wie wahrscheinlich ist es, beim Raten alle Antworten richtig anzukreuzen?' }; } },
  { s: 1, g: () => { const n = zufall(10, 14), k = wahl([3, 4]); return { art: 'ou', n, k, text: `Aus einer Klasse mit ${n} Kindern wird ein Team aus ${k} Kindern zusammengestellt.`, frage: 'Wie viele verschiedene Teams sind möglich?', p: 'Wie wahrscheinlich ist ein bestimmtes Team, wenn zufällig ausgelost wird?' }; } },
  { s: 2, g: () => { const [n, k] = wahl([[49, 6], [45, 6], [42, 6], [39, 5], [35, 5]]); return { art: 'ou', n, k, text: `Bei der Lotterie „${k} aus ${n}“ werden ${k} von ${n} Kugeln ohne Zurücklegen gezogen.`, frage: 'Wie viele verschiedene Tipps gibt es?', p: `Wie wahrscheinlich sind „${k} Richtige“?` }; } },
  { s: 2, g: () => { const k = wahl([3, 4, 5]), [n, z] = wahl([[26, 'Großbuchstaben (A bis Z)'], [36, 'Zeichen (26 Buchstaben und 10 Ziffern)']]); return { art: 'mz', n, k, text: `Ein Zugangscode besteht aus ${k} ${z}. Zeichen dürfen sich wiederholen.`, frage: 'Wie viele verschiedene Codes gibt es?', p: 'Wie wahrscheinlich ist es, den Code beim ersten Versuch zu erraten?' }; } },
  { s: 2, g: () => { const [n, bl] = wahl([[52, 'mit 52'], [32, 'mit 32']]), k = wahl([3, 4, 5]); return { art: 'ou', n, k, text: `Aus einem Kartenspiel ${bl} Karten werden ${k} Karten gleichzeitig gezogen.`, frage: 'Wie viele verschiedene Kartenkombinationen sind möglich?', p: `Wie wahrscheinlich ist eine bestimmte Kombination aus ${k} Karten?` }; } },
  { s: 2, g: () => { const k = zufall(5, 8); return { art: 'mz', n: 10, k, text: `Ein Zahlencode besteht aus ${k} Ziffern von 0 bis 9. Ziffern dürfen sich wiederholen.`, frage: 'Wie viele verschiedene Codes gibt es?', p: 'Wie wahrscheinlich ist es, den Code beim ersten Versuch zu erraten?' }; } },
  { s: 2, g: () => { const k = zufall(6, 10); return { art: 'mz', n: 2, k, text: `Ein Bitmuster besteht aus ${k} Stellen, jede ist entweder 0 oder 1.`, frage: 'Wie viele verschiedene Bitmuster gibt es?', p: 'Wie wahrscheinlich ist ein bestimmtes Bitmuster bei zufälliger Wahl?' }; } },
  { s: 2, g: () => { const n = zufall(6, 9); return { art: 'oz', n, k: n, text: `${n} Personen setzen sich auf ${n} nummerierte Plätze.`, frage: 'Wie viele Sitzordnungen gibt es?', p: 'Wie wahrscheinlich ist es, dass eine bestimmte Person auf Platz 1, die nächste auf Platz 2 usw. sitzt?' }; } },
  { s: 2, g: () => { const n = zufall(9, 14), k = wahl([3, 4]); return { art: 'oz', n, k, text: `Ein Verein mit ${n} Kandidaten wählt ${k === 3 ? 'Vorsitz, Stellvertretung und Kasse (drei' : 'Vorsitz, Stellvertretung, Kasse und Schriftführung (vier'} verschiedene Personen).`, frage: 'Wie viele Besetzungen des Vorstands sind möglich?', p: 'Wie wahrscheinlich ist eine bestimmte Besetzung bei zufälliger Auswahl?' }; } },
  { s: 2, g: () => { const n = wahl([20, 25, 30, 35, 40]), k = wahl([4, 5]); return { art: 'ou', n, k, text: `In einem Spiel werden ${k} von ${n} nummerierten Kugeln ohne Zurücklegen gezogen.`, frage: 'Wie viele verschiedene Ziehungen sind möglich (ohne Beachtung der Reihenfolge)?', p: `Wie wahrscheinlich sind „${k} Richtige“?` }; } },
  { s: 2, g: () => { const n = zufall(12, 20), k = zufall(3, 5); return { art: 'ou', n, k, text: `Aus ${n} Bewerbern werden ${k} für ein Praktikum ausgewählt.`, frage: 'Wie viele verschiedene Auswahlen sind möglich?', p: 'Wie wahrscheinlich ist eine bestimmte Auswahl bei zufälliger Entscheidung?' }; } },
  { s: 2, g: () => { const n = zufall(8, 12), k = wahl([3, 4]); return { art: 'oz', n, k, text: `Bei einem Wettbewerb mit ${n} Teilnehmenden werden die ersten ${k} Plätze vergeben.`, frage: 'Wie viele verschiedene Platzierungen der ersten Plätze sind möglich?', p: 'Wie wahrscheinlich ist eine bestimmte Platzierung, wenn alle gleich gute Chancen haben?' }; } },
];

export const arten = [
  { id: 'mz', titel: 'Mit Zurücklegen, Reihenfolge wichtig' },
  { id: 'oz', titel: 'Ohne Zurücklegen, Reihenfolge wichtig' },
  { id: 'ou', titel: 'Ohne Zurücklegen, Reihenfolge egal' },
  { id: 'erkennen', titel: 'Modell erkennen' },
];

export function neueAufgabe(stufe, aart) {
  if (aart === 'mix') aart = wahl(arten).id;
  const pool = SZENEN.filter((x) => (stufe === 'leicht' ? x.s === 0 : stufe === 'mittel' ? x.s <= 1 : x.s >= 2));
  // eine Szene ziehen; bei fester Art so lange, bis das Modell passt
  let sz = wahl(pool).g();
  for (let v = 0; ['mz', 'oz', 'ou'].includes(aart) && sz.art !== aart && v < 200; v++) sz = wahl(v < 100 ? pool : SZENEN).g();
  const { n, k, art } = sz;
  const anz = art === 'mz' ? n ** k : art === 'oz' ? fak(n) / fak(n - k) : binom(n, k);
  const rechnung = art === 'mz' ? `${n}^{${k}}` : art === 'oz' ? (k === n ? `${n}!` : `${Array.from({ length: k }, (_, i) => n - i).join(' \\cdot ')}`) : `\\binom{${n}}{${k}}`;
  const sch = [];
  if ((stufe !== 'leicht' && !['mz', 'oz', 'ou'].includes(aart)) || aart === 'erkennen') sch.push(A({ id: 'modell', titel: 'Modell erkennen', frage: 'Welches Urnenmodell passt?', optionen: MODELL, soll: art,
    tipps: ['Darf sich etwas wiederholen? Spielt die Reihenfolge eine Rolle?'], loesung: MODELL.find((m) => m.id === art).text }));
  sch.push(Z({ id: 'anz', titel: 'Anzahl', frage: sz.frage, felder: [{ label: 'N =', soll: anz }], tol: 0.5,
    tipps: [art === 'mz' ? 'Für jede Stelle gibt es wieder alle Möglichkeiten (Produktregel).' : art === 'oz' ? 'Für jede weitere Stelle gibt es eine Möglichkeit weniger.' : 'Erst geordnet zählen, dann durch die Anzahl der Reihenfolgen \\(k!\\) teilen.'],
    loesung: `\\(N = ${rechnung} = ${anz.toLocaleString('de-DE').replace(/\./g, '\\,')}\\)`,
    falsch: art === 'ou' ? [{ werte: [fak(n) / fak(n - k)], hinweis: 'Hier ist die Reihenfolge egal – noch durch \\(k!\\) teilen.' }] : art === 'oz' && k < n ? [{ werte: [n ** k], hinweis: 'Ohne Zurücklegen: Es wird bei jeder Stelle eine Möglichkeit weniger.' }] : [] }));
  sch.push(Z({ id: 'p', titel: 'Wahrscheinlichkeit', frage: `${sz.p} (als Bruch, z. B. 1/${anz > 9999 ? 'N' : anz})`, felder: [{ label: 'P =', soll: 1 / anz }], tol: 0.005 / anz,
    tipps: ['Nur eines von allen gleich wahrscheinlichen Ergebnissen ist günstig.'], loesung: `\\(P = \\dfrac{1}{${anz}} \\approx ${klein(1 / anz)}\\)` }));
  return folge({ text: sz.text, schritte: sch });
}
