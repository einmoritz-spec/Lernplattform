// Trainer: Abzählen – Urnenmodell, mit/ohne Zurücklegen, geordnet/ungeordnet

import { wahl, zufall, dezTex } from '../gemeinsam.js';
import { zahlSchritt as Z, auswahlSchritt as A, folge } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Abzählen und Urnenmodell';
export const stufen = ['leicht', 'mittel', 'schwer'];

const fak = (n) => (n <= 1 ? 1 : n * fak(n - 1));
const binom = (n, k) => Math.round(fak(n) / (fak(k) * fak(n - k)));
const MODELL = [
  { id: 'mz', text: 'mit Zurücklegen, Reihenfolge wichtig: \\(n^k\\)' },
  { id: 'oz', text: 'ohne Zurücklegen, Reihenfolge wichtig: \\(\\frac{n!}{(n-k)!}\\)' },
  { id: 'ou', text: 'ohne Zurücklegen, Reihenfolge egal: \\(\\binom{n}{k}\\)' },
];

const SZENEN = [
  () => { const k = wahl([3, 4]); return { art: 'mz', n: 10, k, text: `Ein Zahlenschloss hat ${k} Ringe mit den Ziffern 0 bis 9.`, frage: 'Wie viele Einstellungen gibt es?', p: `Wie groß ist die Wahrscheinlichkeit, die richtige Kombination beim ersten Versuch zu erraten?` }; },
  () => { const n = zufall(6, 10); return { art: 'oz', n, k: 3, text: `Bei einem Lauf mit ${n} Kindern werden Gold, Silber und Bronze vergeben.`, frage: 'Wie viele verschiedene Siegerpodeste sind möglich?', p: 'Wie wahrscheinlich ist ein bestimmtes Podest, wenn alle gleich stark sind?' }; },
  () => { const n = zufall(5, 9), k = wahl([2, 3]); return { art: 'ou', n, k, text: `Aus ${n} Kindern werden ${k} für den Tischdienst ausgelost.`, frage: 'Wie viele verschiedene Gruppen sind möglich?', p: 'Wie wahrscheinlich ist eine bestimmte Gruppe?' }; },
  () => ({ art: 'mz', n: 6, k: wahl([2, 3]), text: 'Ein Würfel wird mehrmals hintereinander geworfen und die Augenzahlen werden notiert.', frage: 'Wie viele verschiedene Ergebnisse (Zahlenfolgen) gibt es?', p: 'Wie wahrscheinlich ist es, nur Sechsen zu werfen?' }),
  () => { const n = wahl([4, 5, 6]); return { art: 'oz', n, k: n, text: `${n} Bücher sollen nebeneinander ins Regal gestellt werden.`, frage: 'Wie viele Anordnungen gibt es?', p: 'Wie wahrscheinlich ist eine zufällige Anordnung genau die alphabetische?' }; },
  () => ({ art: 'ou', n: 49, k: 6, text: 'Beim Lotto „6 aus 49“ werden 6 von 49 Kugeln ohne Zurücklegen gezogen.', frage: 'Wie viele verschiedene Tipps gibt es?', p: 'Wie wahrscheinlich sind „6 Richtige“?' }),
];

export function neueAufgabe(stufe) {
  const sz = wahl(stufe === 'leicht' ? SZENEN.slice(0, 4) : stufe === 'mittel' ? SZENEN.slice(0, 5) : SZENEN)();
  const { n, k, art } = sz;
  const anz = art === 'mz' ? n ** k : art === 'oz' ? fak(n) / fak(n - k) : binom(n, k);
  const rechnung = art === 'mz' ? `${n}^{${k}}` : art === 'oz' ? (k === n ? `${n}!` : `${Array.from({ length: k }, (_, i) => n - i).join(' \\cdot ')}`) : `\\binom{${n}}{${k}}`;
  const sch = [];
  if (stufe !== 'leicht') sch.push(A({ id: 'modell', titel: 'Modell erkennen', frage: 'Welches Urnenmodell passt?', optionen: MODELL, soll: art,
    tipps: ['Darf sich etwas wiederholen? Spielt die Reihenfolge eine Rolle?'], loesung: MODELL.find((m) => m.id === art).text }));
  sch.push(Z({ id: 'anz', titel: 'Anzahl', frage: sz.frage, felder: [{ label: 'N =', soll: anz }], tol: 0.5,
    tipps: [art === 'mz' ? 'Für jede Stelle gibt es wieder alle Möglichkeiten (Produktregel).' : art === 'oz' ? 'Für jede weitere Stelle gibt es eine Möglichkeit weniger.' : 'Erst geordnet zählen, dann durch die Anzahl der Reihenfolgen \\(k!\\) teilen.'],
    loesung: `\\(N = ${rechnung} = ${anz.toLocaleString('de-DE').replace(/\./g, '\\,')}\\)`,
    falsch: art === 'ou' ? [{ werte: [fak(n) / fak(n - k)], hinweis: 'Hier ist die Reihenfolge egal – noch durch \\(k!\\) teilen.' }] : art === 'oz' && k < n ? [{ werte: [n ** k], hinweis: 'Ohne Zurücklegen: Es wird bei jeder Stelle eine Möglichkeit weniger.' }] : [] }));
  sch.push(Z({ id: 'p', titel: 'Wahrscheinlichkeit', frage: `${sz.p} (als Bruch, z. B. 1/${anz > 9999 ? 'N' : anz})`, felder: [{ label: 'P =', soll: 1 / anz }], tol: 1e-9,
    tipps: ['Nur eines von allen gleich wahrscheinlichen Ergebnissen ist günstig.'], loesung: `\\(P = \\dfrac{1}{${anz}} \\approx ${dezTex(1 / anz, 8)}\\)` }));
  return folge({ text: sz.text, schritte: sch });
}
