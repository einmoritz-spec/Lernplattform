// Trainer: Abzählen – Urnenmodell, mit/ohne Zurücklegen, geordnet/ungeordnet

import { wahl, zufall, mischen, dezTex } from '../gemeinsam.js';
import { auswahlSchritt as A, folge } from '../funktionsklassen/gemeinsam.js';
import { S, gz, nz } from '../diagramme/teile.js';

export const titel = 'Abzählen und Urnenmodell';
export const stufen = ['leicht', 'mittel', 'schwer'];

// Näherungswert: exakte Dezimalzahl mit „=“, kleine Werte als Zehnerpotenz (nie als „7e-8“)
const klein = (v) => {
  if (v >= 1e-4 && Math.abs(v - +v.toFixed(6)) < 1e-12) return `= ${nz(v, 6)}`;
  if (v >= 1e-3) return `\\approx ${dezTex(v, 5)}`;
  const e = Math.floor(Math.log10(v)), m = v / 10 ** e;
  return `${Math.abs(m - +m.toFixed(2)) < 1e-9 ? '=' : '\\approx'} ${dezTex(m, 2)} \\cdot 10^{${e}}`;
};
const anzahlF = (label, soll) => ({ label, soll, typ: 'anzahl' });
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
  { s: 1, g: () => { const k = wahl([3, 4, 5]); return { art: 'mz', n: 4, k, text: `Eine Ampelanlage zeigt Lichtzeichen aus ${k} Lampen nebeneinander. Jede Lampe kann rot, gelb, grün oder blau leuchten.`, frage: 'Wie viele verschiedene Lichtzeichen gibt es?', p: 'Wie wahrscheinlich ist ein bestimmtes Zeichen, wenn die Farben zufällig gewählt werden?' }; } },
  { s: 1, g: () => { const k = wahl([4, 5, 6]); return { art: 'mz', n: 3, k, text: `Beim Fußball-Toto wird für ${k} Spiele getippt: Heimsieg, Unentschieden oder Auswärtssieg.`, frage: 'Wie viele verschiedene Tippreihen gibt es?', p: 'Wie wahrscheinlich ist es, bei zufälligem Tippen alles richtig zu haben?' }; } },
  { s: 1, g: () => { const n = wahl([8, 9, 10, 12]), k = wahl([3, 4]); return { art: 'ou', n, k, text: `Aus ${n} Büchern dürfen ${k} für die Ferien ausgeliehen werden.`, frage: 'Wie viele verschiedene Auswahlen sind möglich?', p: 'Wie wahrscheinlich ist eine bestimmte Auswahl bei zufälligem Greifen?' }; } },
  { s: 1, g: () => { const n = wahl([12, 16, 18, 20]); return { art: 'ou', n, k: 2, text: `Bei einem Schachturnier spielt jede der ${n} Personen genau einmal gegen jede andere.`, frage: 'Wie viele Partien werden gespielt?', p: 'Die erste Partie wird ausgelost. Wie wahrscheinlich ist eine bestimmte Paarung?' }; } },
  { s: 1, g: () => { const n = wahl([9, 10, 11, 12]), k = wahl([3, 5]); return { art: 'ou', n, k, text: `Für eine Umfrage werden ${k} von ${n} Kindern ausgelost.`, frage: 'Wie viele verschiedene Gruppen sind möglich?', p: 'Wie wahrscheinlich ist eine bestimmte Gruppe?' }; } },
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
  { id: 'anordnung', titel: 'Anordnungen und Fakultät' },
  { id: 'schloss', titel: 'Zahlenschloss' },
];

// ---------- Anordnungen und Fakultät ----------
const reihe = (n) => Array.from({ length: n }, (_, i) => n - i).join(' \\cdot ');
const anzahl = (id, titel, frage, soll, tipps, loesung, falsch = []) => S({ id, titel, frage, felder: [anzahlF('N =', soll)], tipps, loesung, falsch: falsch.filter((f) => f.wert !== soll) });
function anordnung(stufe) {
  if (stufe === 'leicht') {
    const n = wahl([3, 4, 5, 6]), was = wahl(['Kinder stellen sich in einer Reihe auf', 'Bücher werden nebeneinander ins Regal gestellt', 'Lieder werden nacheinander abgespielt, jedes genau einmal', 'Bilder werden nebeneinander aufgehängt']);
    return folge({ text: `${n} ${was}.`, schritte: [
      anzahl('erste', 'Erster Platz', 'Wie viele Möglichkeiten gibt es für den ersten Platz, wie viele danach für den zweiten? Multipliziere beide.', n * (n - 1), ['Für den zweiten Platz bleibt eine Möglichkeit weniger.'], `\\(${n} \\cdot ${n - 1} = ${n * (n - 1)}\\)`),
      anzahl('alle', 'Alle Reihenfolgen', 'Wie viele Reihenfolgen gibt es insgesamt?', fak(n), ['Mache mit den weiteren Plätzen genauso weiter.', `Man schreibt dafür \\(${n}!\\) (sprich: ${n} Fakultät).`], `\\(${n}! = ${reihe(n)} = ${fak(n)}\\)`, [{ wert: n * n, hinweis: 'Nach jedem Platz bleibt eine Möglichkeit weniger. Es ist nicht n mal n.' }]),
    ] });
  }
  if (stufe === 'mittel') {
    const n = wahl([5, 6, 7]), name = wahl(['Lea', 'Omar', 'Mira', 'Paul']);
    return folge({ text: `${n} Kinder, darunter ${name}, stellen sich nebeneinander für ein Foto auf.`, schritte: [
      anzahl('alle', 'Alle Aufstellungen', 'Wie viele Reihenfolgen gibt es?', fak(n), ['Für den ersten Platz gibt es alle Kinder zur Wahl, für den nächsten eines weniger.'], `\\(${n}! = ${reihe(n)} = ${gz(fak(n))}\\)`),
      anzahl('links', 'Fester Platz', `Wie viele Reihenfolgen gibt es, wenn ${name} ganz links stehen soll?`, fak(n - 1), [`${name} hat seinen Platz. Nur die anderen werden noch verteilt.`], `\\(${n - 1}! = ${fak(n - 1)}\\)`),
      anzahl('rand', 'Am Rand', `Wie viele Reihenfolgen gibt es, wenn ${name} ganz links oder ganz rechts stehen soll?`, 2 * fak(n - 1), ['Zähle beide Fälle und addiere sie.'], `\\(2 \\cdot ${fak(n - 1)} = ${2 * fak(n - 1)}\\)`),
    ] });
  }
  if (Math.random() < 0.5) {
    const [wort, teiler] = wahl([['ANNA', [2, 2]], ['OTTO', [2, 2]], ['MAMA', [2, 2]], ['LAGER', []], ['TASSE', [2]], ['KOFFER', [2]], ['BANANE', [2, 2]], ['RENNEN', [2, 3]]]);
    const n = wort.length, nenner = teiler.reduce((a, t) => a * fak(t), 1), soll = fak(n) / nenner;
    const doppel = [...new Set(wort)].map((c) => [c, [...wort].filter((x) => x === c).length]).filter(([, k]) => k > 1);
    return folge({ text: `Aus den Buchstaben des Wortes ${wort} werden alle möglichen Buchstabenfolgen gebildet. Jeder Buchstabe wird genau so oft verwendet, wie er im Wort vorkommt.`, schritte: [
      anzahl('n', 'Wenn alle verschieden wären', `Wie viele Folgen gäbe es, wenn alle ${n} Buchstaben verschieden wären?`, fak(n), ['Das sind alle Anordnungen von verschiedenen Dingen.'], `\\(${n}! = ${fak(n)}\\)`),
      anzahl('w', 'Gleiche Buchstaben', 'Wie viele verschiedene Folgen gibt es wirklich?', soll, [doppel.length ? `Vertauschst du gleiche Buchstaben, ändert sich nichts: ${doppel.map(([c, k]) => `${c} kommt ${k}-mal vor`).join(', ')}.` : 'Kommt ein Buchstabe mehrfach vor?', 'Teile durch die Anzahl der Vertauschungen gleicher Buchstaben.'], doppel.length ? `\\(\\dfrac{${n}!}{${doppel.map(([, k]) => `${k}!`).join(' \\cdot ')}} = \\dfrac{${fak(n)}}{${nenner}} = ${soll}\\)` : `Alle Buchstaben sind verschieden: \\(${n}! = ${soll}\\)`),
    ] });
  }
  const n = wahl([5, 6, 7]), [a, b] = mischen(['Ida', 'Noah', 'Selin', 'Tim']);
  return folge({ text: `${n} Kinder sitzen nebeneinander in einer Kinoreihe. ${a} und ${b} wollen unbedingt nebeneinander sitzen.`, schritte: [
    anzahl('block', 'Als Paar', `Behandle ${a} und ${b} wie eine Person. Wie viele Anordnungen gibt es dann?`, fak(n - 1), [`Dann sind nur noch ${n - 1} „Personen“ zu verteilen.`], `\\(${n - 1}! = ${fak(n - 1)}\\)`),
    anzahl('paar', 'Im Paar tauschen', `Wie viele Sitzordnungen gibt es insgesamt, bei denen ${a} und ${b} nebeneinander sitzen?`, 2 * fak(n - 1), [`${a} kann links oder rechts von ${b} sitzen.`], `\\(2 \\cdot ${fak(n - 1)} = ${2 * fak(n - 1)}\\)`),
    anzahl('nicht', 'Getrennt', 'Wie viele Sitzordnungen gibt es, bei denen die beiden nicht nebeneinander sitzen?', fak(n) - 2 * fak(n - 1), ['Alle Sitzordnungen minus die mit den beiden nebeneinander.'], `\\(${n}! - ${2 * fak(n - 1)} = ${fak(n)} - ${2 * fak(n - 1)} = ${fak(n) - 2 * fak(n - 1)}\\)`),
  ] });
}

// ---------- Zahlenschloss ----------
function schloss(stufe) {
  const k = stufe === 'leicht' ? wahl([2, 3, 4, 5]) : wahl([3, 4]);
  const text = `${wahl(['Ein Zahlenschloss am Fahrrad', 'Ein Kofferschloss', 'Das Zahlenschloss an einem Spind', 'Ein Vorhängeschloss'])} hat ${k} Ringe. Jeder Ring zeigt eine Ziffer von 0 bis 9.`;
  const hoch = (n, e) => `${n}^{${e}} = ${gz(n ** e)}`;
  if (stufe === 'leicht') return folge({ text, schritte: [
    anzahl('alle', 'Alle Einstellungen', 'Wie viele Einstellungen gibt es?', 10 ** k, ['Jeder Ring hat 10 Möglichkeiten, unabhängig von den anderen.'], `\\(${hoch(10, k)}\\)`, [{ wert: 10 * k, hinweis: 'Die Möglichkeiten der Ringe werden multipliziert, nicht addiert.' }]),
    S({ id: 'p', titel: 'Ein Versuch', frage: 'Du stellst zufällig eine Kombination ein. Wie wahrscheinlich geht das Schloss auf? Gib einen Bruch an.', felder: [{ label: 'P =', soll: 10 ** -k, typ: 'w' }], tipps: ['Nur eine Einstellung ist richtig.'], loesung: `\\(P = \\dfrac{1}{${gz(10 ** k)}}\\)` }),
  ] });
  if (stufe === 'mittel') {
    const [was, m, tipp] = wahl([['Die erste Ziffer ist gerade', 5, 'Gerade Ziffern: 0, 2, 4, 6, 8.'], ['Die erste Ziffer ist größer als 6', 3, 'Passend sind 7, 8 und 9.'], ['Die erste Ziffer ist eine Primzahl', 4, 'Primzahlen unter 10: 2, 3, 5, 7.']]);
    const z = wahl([2, 3, 5]);
    return folge({ text: `${text} Man weiß: ${was}.`, schritte: [
      anzahl('rest', 'Noch möglich', 'Wie viele Einstellungen kommen noch in Frage?', m * 10 ** (k - 1), [tipp, 'Die anderen Ringe haben weiter 10 Möglichkeiten.'], `\\(${m} \\cdot ${hoch(10, k - 1).replace('=', '= ')},\\quad N = ${gz(m * 10 ** (k - 1))}\\)`),
      S({ id: 'zeit', titel: 'Alle durchprobieren', frage: `Ein Versuch dauert ${z} Sekunden. Wie viele Minuten braucht man höchstens? Runde auf eine Nachkommastelle, falls nötig.`, felder: [{ label: 't \\approx', soll: (m * 10 ** (k - 1) * z) / 60, typ: 'r', st: 1, nach: '\\text{ min}' }], tipps: ['Höchstens heißt: erst der letzte Versuch passt.', 'Anzahl mal Sekunden, dann durch 60.'], loesung: `\\(${gz(m * 10 ** (k - 1))} \\cdot ${z}\\,\\text{s} = ${gz(m * 10 ** (k - 1) * z)}\\,\\text{s} ${Math.abs(((m * 10 ** (k - 1) * z) / 6) % 1) < 1e-9 ? '=' : '\\approx'} ${nz((m * 10 ** (k - 1) * z) / 60, 1)}\\,\\text{min}\\)` }),
    ] });
  }
  const verschieden = Array.from({ length: k }, (_, i) => 10 - i).reduce((a, b) => a * b, 1), c = zufall(0, 9);
  return folge({ text, schritte: [
    anzahl('versch', 'Lauter verschiedene', 'Wie viele Einstellungen bestehen aus lauter verschiedenen Ziffern?', verschieden, ['Jede Ziffer darf nur einmal vorkommen.', 'Für jeden weiteren Ring gibt es eine Möglichkeit weniger.'], `\\(${Array.from({ length: k }, (_, i) => 10 - i).join(' \\cdot ')} = ${gz(verschieden)}\\)`),
    anzahl('ohne', 'Ohne eine Ziffer', `Wie viele Einstellungen enthalten die Ziffer ${c} gar nicht?`, 9 ** k, ['Jeder Ring hat dann nur noch 9 Möglichkeiten.'], `\\(${hoch(9, k)}\\)`),
    anzahl('mind', 'Mindestens einmal', `Wie viele Einstellungen enthalten die Ziffer ${c} mindestens einmal?`, 10 ** k - 9 ** k, ['Nutze das Gegenteil: „kein einziges Mal“.', 'Alle Einstellungen minus die ohne diese Ziffer.'], `\\(${gz(10 ** k)} - ${gz(9 ** k)} = ${gz(10 ** k - 9 ** k)}\\)`, [{ wert: k * 9 ** (k - 1), hinweis: 'So zählst du nur „genau einmal“.' }]),
  ] });
}

export function neueAufgabe(stufe, aart) {
  if (aart === 'mix') aart = wahl(arten).id;
  if (!aart && Math.random() < 0.25) aart = wahl(['anordnung', 'schloss']);
  if (aart === 'anordnung') return anordnung(stufe);
  if (aart === 'schloss') return schloss(stufe);
  const pool = SZENEN.filter((x) => (stufe === 'leicht' ? x.s === 0 : stufe === 'mittel' ? x.s === 1 : x.s >= 2));
  // eine Szene ziehen; bei fester Art so lange, bis das Modell passt
  let sz = wahl(pool).g();
  for (let v = 0; ['mz', 'oz', 'ou'].includes(aart) && sz.art !== aart && v < 200; v++) sz = wahl(v < 100 ? pool : SZENEN).g();
  const { n, k, art } = sz;
  const anz = art === 'mz' ? n ** k : art === 'oz' ? fak(n) / fak(n - k) : binom(n, k);
  const rechnung = art === 'mz' ? `${n}^{${k}}` : art === 'oz' ? (k === n ? `${n}!` : `${Array.from({ length: k }, (_, i) => n - i).join(' \\cdot ')}`) : `\\binom{${n}}{${k}}`;
  const sch = [];
  if ((stufe !== 'leicht' && !['mz', 'oz', 'ou'].includes(aart)) || aart === 'erkennen') sch.push(A({ id: 'modell', titel: 'Modell erkennen', frage: 'Welches Urnenmodell passt?', optionen: MODELL, soll: art,
    tipps: ['Darf sich etwas wiederholen? Spielt die Reihenfolge eine Rolle?'], loesung: MODELL.find((m) => m.id === art).text }));
  sch.push(S({ id: 'anz', titel: 'Anzahl', frage: sz.frage, felder: [anzahlF('N =', anz)],
    tipps: [art === 'mz' ? 'Für jede Stelle gibt es wieder alle Möglichkeiten (Produktregel).' : art === 'oz' ? 'Für jede weitere Stelle gibt es eine Möglichkeit weniger.' : 'Erst geordnet zählen, dann durch die Anzahl der Reihenfolgen \\(k!\\) teilen.'],
    loesung: `\\(N = ${rechnung} = ${gz(anz)}\\)`,
    falsch: art === 'ou' ? [{ wert: fak(n) / fak(n - k), hinweis: 'Hier ist die Reihenfolge egal. Teile noch durch \\(k!\\).' }] : art === 'oz' && k < n ? [{ wert: n ** k, hinweis: 'Ohne Zurücklegen: Bei jeder Stelle gibt es eine Möglichkeit weniger.' }] : [] }));
  sch.push(S({ id: 'p', titel: 'Wahrscheinlichkeit', frage: `${sz.p} Gib die Wahrscheinlichkeit als Bruch an.`, felder: [{ label: 'P =', soll: 1 / anz, typ: 'w' }],
    tipps: ['Nur eines von allen gleich wahrscheinlichen Ergebnissen ist günstig.'], loesung: `\\(P = \\dfrac{1}{${gz(anz)}} ${klein(1 / anz)}\\)` }));
  return folge({ text: sz.text, schritte: sch });
}
