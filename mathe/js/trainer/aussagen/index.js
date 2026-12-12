// Trainer: Aussagen, Umkehrung und Gegenbeispiele
import { zufall, wahl, mischen } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Aussagen und Umkehrung';
export const stufen = ['leicht', 'mittel', 'schwer'];
const WF = [{ id: 'w', text: 'wahr' }, { id: 'f', text: 'falsch' }];
const AUSSAGEN = [
  ['Jede durch 6 teilbare Zahl ist durch 3 teilbar.', 'w', 'Wer durch 6 teilbar ist, hat den Faktor 3.'],
  ['Jede durch 3 teilbare Zahl ist durch 6 teilbar.', 'f', 'Gegenbeispiel: 9 ist durch 3, aber nicht durch 6 teilbar.'],
  ['Jedes Quadrat ist ein Rechteck.', 'w', 'Ein Quadrat hat vier rechte Winkel.'],
  ['Jedes Rechteck ist ein Quadrat.', 'f', 'Gegenbeispiel: Rechteck mit den Seiten 2 cm und 3 cm.'],
  ['Die Summe zweier ungerader Zahlen ist gerade.', 'w', 'z. B. \\(3 + 5 = 8\\); allgemein \\((2a+1) + (2b+1) = 2(a+b+1)\\).'],
  ['Das Quadrat jeder Zahl ist positiv.', 'f', 'Gegenbeispiel: \\(0^2 = 0\\).'],
  ['Jede Primzahl ist ungerade.', 'f', 'Gegenbeispiel: 2 ist eine gerade Primzahl.'],
  ['Die Winkelsumme im Dreieck beträgt 180°.', 'w', 'Das gilt in jedem ebenen Dreieck.'],
];
const SAETZE = [
  ['eine Zahl ist durch 4 teilbar', 'sie ist gerade', 'f', 'Gegenbeispiel: 6 ist gerade, aber nicht durch 4 teilbar.'],
  ['ein Viereck ist ein Quadrat', 'es hat vier gleich lange Seiten', 'f', 'Gegenbeispiel: eine Raute mit schiefen Winkeln.'],
  ['ein Dreieck hat zwei gleich große Winkel', 'es ist gleichschenklig', 'w', 'Gleiche Basiswinkel gelten genau im gleichschenkligen Dreieck.'],
  ['ein Viereck ist ein Rechteck', 'es hat vier rechte Winkel', 'w', 'Vier rechte Winkel machen das Viereck zum Rechteck.'],
  ['\\(x = 3\\)', '\\(x^2 = 9\\)', 'f', 'Gegenbeispiel: \\(x = -3\\).'],
  ['eine Zahl ist durch 10 teilbar', 'sie endet auf 0', 'w', 'Beides ist gleichwertig.'],
];
const PAARE = [[4, 6], [6, 9], [4, 10], [6, 10], [10, 15], [6, 8], [9, 12], [8, 12]];
const ggT = (a, b) => (b ? ggT(b, a % b) : a);

export function neueAufgabe(stufe) {
  if (stufe === 'leicht') {
    const auswahl = mischen(AUSSAGEN).slice(0, 3);
    return folge({ text: 'Entscheide, ob die Aussagen wahr oder falsch sind.', schritte: auswahl.map(([t, s, l], i) => auswahlSchritt({ id: `a${i}`, titel: `Aussage ${i + 1}`, frage: t, optionen: WF, soll: s, tipps: ['Eine Aussage ist falsch, sobald es ein Gegenbeispiel gibt.'], loesung: l })) });
  }
  if (stufe === 'mittel') {
    const [A, B, s, l] = wahl(SAETZE);
    const wenn = (x, y) => `Wenn ${x}, dann ${y}.`;
    const richtig = wenn(B, A);
    const optionen = mischen([richtig, wenn(A, B), wenn(`nicht (${A})`, `nicht (${B})`)]).map((t) => ({ id: t, text: t }));
    return folge({ text: `Gegeben ist die Aussage: ${wenn(A, B)}`, schritte: [
      auswahlSchritt({ id: 'u', titel: 'Umkehrung', frage: 'Wie lautet die Umkehrung?', optionen, soll: richtig, tipps: ['Bei der Umkehrung tauschen Voraussetzung und Folgerung die Plätze.'], loesung: richtig }),
      auswahlSchritt({ id: 'w', titel: 'Wahrheitsgehalt', frage: 'Ist die Umkehrung wahr?', optionen: WF, soll: s, tipps: ['Suche ein Gegenbeispiel.'], loesung: l }),
    ] });
  }
  const [a, b] = wahl(PAARE), kgv = (a * b) / ggT(a, b);
  return folge({ text: `Behauptung: „Wenn eine Zahl durch ${a} und durch ${b} teilbar ist, dann ist sie durch ${a * b} teilbar.“ Widerlege sie mit einem Gegenbeispiel.`, schritte: [
    zahlSchritt({ id: 'g', titel: 'Kleinstes Gegenbeispiel', frage: `Welche kleinste positive Zahl ist durch ${a} und ${b} teilbar?`, felder: [{ label: 'n =', soll: kgv }], tipps: ['Kleinstes gemeinsames Vielfaches.'], loesung: `\\(\\text{kgV}(${a}, ${b}) = ${kgv}\\)` }),
    auswahlSchritt({ id: 'p', titel: 'Prüfen', frage: `Ist ${kgv} durch ${a * b} teilbar?`, optionen: [{ id: 'j', text: 'ja' }, { id: 'n', text: 'nein' }], soll: 'n', tipps: [`\\(${kgv} : ${a * b}\\)`], loesung: `\\(${kgv} < ${a * b}\\) – also nicht teilbar. Die Behauptung ist falsch.` }),
  ] });
}
