// Trainer: Binärsystem (Zweiersystem)
import { zufall, wahl } from '../gemeinsam.js';
import { folge, zahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Binärzahlen';
export const stufen = ['leicht', 'mittel', 'schwer'];
const bin = (n) => n.toString(2);
const werte = (b) => b.split('').map((c, i) => (c === '1' ? 2 ** (b.length - 1 - i) : 0)).filter(Boolean);
const summe = (n) => werte(bin(n)).join(' + ');
const B = (n) => `${bin(n)}_2`;
const STUFEN = 'Die Stellenwerte sind von rechts 1, 2, 4, 8, 16, 32, 64, 128, …';

const dez = (id, titelS, frage, n, extra = []) => zahlSchritt({ id, titel: titelS, frage, felder: [{ label: '\\text{Zahl} =', soll: n }], tipps: [STUFEN, 'Addiere die Werte aller Stellen, an denen eine 1 steht.', ...extra], loesung: `\\(${B(n)} = ${summe(n)} = ${n}\\)` });
const binaer = (id, titelS, frage, n, tipps = [STUFEN, 'Gehe die Zweierpotenzen von groß nach klein durch: Passt sie noch in den Rest, schreibe 1, sonst 0.'], loesung = `\\(${n} = ${summe(n)}\\), also \\(${B(n)}\\)`) => zahlSchritt({ id, titel: titelS, frage, felder: [{ label: '\\text{binär} =', soll: Number(bin(n)) }], tipps, loesung, falsch: [{ werte: [Number(bin(n).split('').reverse().join(''))], hinweis: 'Die Reihenfolge ist vertauscht. Die größte Zweierpotenz steht ganz links.' }].filter((f) => f.werte[0] !== Number(bin(n))) });
const zahl = (id, titelS, frage, soll, tipps, loesung, label = '=') => zahlSchritt({ id, titel: titelS, frage, felder: [{ label, soll }], tipps, loesung });

const lampen = (n) => `Lampen von links nach rechts: <b>${bin(n).split('').map((c) => (c === '1' ? 'an' : 'aus')).join(', ')}</b>. „An“ steht für 1, „aus“ für 0.`;

const ART = {
  lesen: {
    leicht: () => {
      const a = zufall(3, 15), b = zufall(9, 31);
      return folge({ text: 'Übersetze ins Zehnersystem.', schritte: [
        Math.random() < 0.5 ? dez('a', 'Lampen', `${lampen(a)} Welche Zahl ist das?`, a) : dez('a', 'Binärzahl', `Welche Zahl ist \\(${B(a)}\\)?`, a),
        dez('b', 'Noch eine', `Welche Zahl ist \\(${B(b)}\\)?`, b),
      ] });
    },
    mittel: () => {
      const n = zufall(33, 127);
      return folge({ text: `Gegeben ist die Binärzahl \\(${B(n)}\\).`, schritte: [
        zahl('w', 'Stellenwert', 'Welchen Wert hat die 1 ganz links?', 2 ** (bin(n).length - 1), [STUFEN, 'Zähle die Stellen von rechts.'], `${bin(n).length} Stellen, vorne also \\(2^{${bin(n).length - 1}} = ${2 ** (bin(n).length - 1)}\\)`),
        dez('d', 'Dezimalzahl', 'Welche Zahl ist das im Zehnersystem?', n),
      ] });
    },
    schwer: () => {
      const n = zufall(131, 254), k = zufall(5, 9);
      return folge({ text: 'Große Binärzahlen verstehen.', schritte: [
        dez('a', 'Acht Stellen', `Welche Zahl ist \\(${B(n)}\\)?`, n),
        zahl('g', 'Größte Zahl', `Wie heißt (im Zehnersystem) die größte Zahl, die man mit ${k} Binärstellen schreiben kann?`, 2 ** k - 1, ['Alle Stellen sind dann 1.', 'Probiere mit 2 und 3 Stellen. Was fällt auf?'], `\\(${'1'.repeat(k)}_2 = 2^{${k}} - 1 = ${2 ** k - 1}\\)`),
        zahl('s', 'Stellen zählen', `Wie viele Binärstellen braucht man mindestens für die Zahl \\(${2 ** k + zufall(1, 9)}\\)?`, k + 1, ['Suche die größte Zweierpotenz, die hineinpasst.'], `\\(2^{${k}} = ${2 ** k}\\) passt hinein, \\(2^{${k + 1}}\\) nicht. Man braucht \\(${k + 1}\\) Stellen.`, '\\text{Stellen} ='),
      ] });
    },
  },
  umwandeln: {
    leicht: () => {
      const a = zufall(3, 9), b = zufall(10, 20);
      return folge({ text: 'Wandle ins Binärsystem um. Gib nur die Ziffern 0 und 1 ein.', schritte: [binaer('a', `Zahl ${a}`, `Schreibe \\(${a}\\) als Binärzahl.`, a), binaer('b', `Zahl ${b}`, `Schreibe \\(${b}\\) als Binärzahl.`, b)] });
    },
    mittel: () => {
      const n = zufall(21, 120), g = 2 ** (bin(n).length - 1);
      return folge({ text: `Wandle \\(${n}\\) ins Binärsystem um. Gib nur die Ziffern 0 und 1 ein.`, schritte: [
        zahl('g', 'Größte Zweierpotenz', `Welche ist die größte Zweierpotenz, die in \\(${n}\\) passt?`, g, ['1, 2, 4, 8, 16, 32, 64, 128, …'], `\\(${g} \\le ${n} < ${g * 2}\\)`, '2^k ='),
        binaer('b', 'Binärzahl', 'Schreibe nun die ganze Binärzahl.', n),
      ] });
    },
    schwer: () => {
      const n = zufall(130, 500), m = 2 ** zufall(4, 7) - 1;
      return folge({ text: 'Wandle um und denke weiter.', schritte: [
        binaer('a', 'Große Zahl', `Schreibe \\(${n}\\) als Binärzahl.`, n),
        binaer('b', 'Nachfolger', `Wie heißt der Nachfolger von \\(${B(m)}\\)? Gib ihn binär an.`, m + 1, [`Addiere 1 zu \\(${B(m)}\\). Was passiert mit den Überträgen?`, 'Aus lauter Einsen wird eine 1 mit Nullen.'], `\\(${B(m)} + 1_2 = ${B(m + 1)}\\)`),
        binaer('c', 'Verdoppeln', `Wie sieht das Doppelte von \\(${B(n)}\\) binär aus?`, 2 * n, ['Beim Verdoppeln rückt jede 1 auf die nächstgrößere Zweierpotenz.', 'Vergleiche mit dem Malnehmen mit 10 im Zehnersystem.'], `Eine 0 anhängen: \\(${B(2 * n)}\\)`),
      ] });
    },
  },
  addieren: {
    leicht: () => {
      let x, y; do { x = zufall(2, 10); y = zufall(1, 5); } while ((x & y) !== 0);
      return folge({ text: `Addiere die Binärzahlen. Hier gibt es noch keinen Übertrag.`, tex: `${B(x)} + ${B(y)}`, schritte: [
        binaer('b', 'Schriftlich binär', 'Addiere Stelle für Stelle und gib die Summe binär an.', x + y, ['Schreibe die Zahlen rechtsbündig untereinander.', '0 + 0 = 0 und 1 + 0 = 1.'], `\\(${B(x)} + ${B(y)} = ${B(x + y)}\\)`),
        dez('d', 'Probe im Zehnersystem', 'Welche Zahl ist die Summe im Zehnersystem?', x + y),
      ] });
    },
    mittel: () => {
      const x = zufall(5, 30), y = zufall(5, 30), s = x + y;
      return folge({ text: 'Addiere die Binärzahlen und kontrolliere im Zehnersystem.', tex: `${B(x)} + ${B(y)}`, schritte: [
        zahlSchritt({ id: 'd', titel: 'Ins Zehnersystem', frage: 'Gib beide Zahlen im Zehnersystem an.', felder: [{ label: '\\text{erste} =', soll: x }, { label: '\\text{zweite} =', soll: y }], tipps: [STUFEN], loesung: `\\(${B(x)} = ${x},\\quad ${B(y)} = ${y}\\)` }),
        zahl('s', 'Summe', 'Wie groß ist die Summe im Zehnersystem?', s, ['Addiere die beiden Zahlen.'], `\\(${x} + ${y} = ${s}\\)`),
        binaer('b', 'Summe binär', 'Schreibe die Summe als Binärzahl.', s),
      ] });
    },
    schwer: () => {
      const x = zufall(17, 60), y = zufall(9, 45), z = zufall(5, 30);
      const a = zufall(40, 100), b = zufall(9, 39);
      return folge({ text: 'Rechne und gib die Ergebnisse binär an.', schritte: [
        binaer('s', 'Drei Summanden', `Berechne \\(${B(x)} + ${B(y)} + ${B(z)}\\).`, x + y + z, ['Addiere zuerst zwei Zahlen, dann die dritte.', 'Binär gilt: 1 + 1 = 10, also 0 schreiben und 1 übertragen.'], `\\(${x} + ${y} + ${z} = ${x + y + z} = ${B(x + y + z)}\\)`),
        binaer('m', 'Subtrahieren', `Berechne \\(${B(a)} - ${B(b)}\\).`, a - b, ['Du kannst beide Zahlen ins Zehnersystem übersetzen.', 'Wandle das Ergebnis wieder zurück.'], `\\(${a} - ${b} = ${a - b} = ${B(a - b)}\\)`),
      ] });
    },
  },
};
export const arten = [
  { id: 'lesen', titel: 'Binärzahlen lesen' },
  { id: 'umwandeln', titel: 'Ins Binärsystem umwandeln' },
  { id: 'addieren', titel: 'Mit Binärzahlen rechnen' },
];
export function neueAufgabe(stufe = 'mittel', art) {
  if (!ART[art]) art = wahl(arten).id;
  return (ART[art][stufe] || ART[art].mittel)();
}
