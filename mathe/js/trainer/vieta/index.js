// Trainer: Satz von Vieta
import { zufall, nichtNull, mischen, artZweig } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';
import { polyTex, linf } from '../poly.js';

export const titel = 'Satz von Vieta';
export const stufen = ['leicht', 'mittel', 'schwer'];
const regel = 'Vieta: Für \\(x^2 + px + q = 0\\) gilt \\(x_1 + x_2 = -p\\) und \\(x_1 \\cdot x_2 = q\\).';

function wurzeln() { let a, b; do { a = nichtNull(-9, 9); b = nichtNull(-9, 9); } while (a === b); return [Math.min(a, b), Math.max(a, b)]; }

export const arten = [
  { id: 'summe', titel: 'Summe und Produkt der Lösungen' },
  { id: 'aufstellen', titel: 'Gleichung aufstellen, Linearfaktoren' },
  { id: 'parameter', titel: 'Zweite Lösung und Parameter' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { summe: 'leicht', aufstellen: 'mittel', parameter: 'schwer' }, stufe));
  const [r1, r2] = wurzeln(), p = -(r1 + r2), q = r1 * r2, gl = `${polyTex([1, p, q])} = 0`;
  if (stufe === 'leicht') {
    return folge({ text: 'Löse mit dem Satz von Vieta.', tex: gl, schritte: [
      zahlSchritt({ id: 'sp', titel: 'Summe und Produkt', frage: 'Wie groß sind Summe und Produkt der Lösungen?', felder: [{ label: 'x_1 + x_2 =', soll: -p }, { label: 'x_1 \\cdot x_2 =', soll: q }], tipps: [regel], loesung: `\\(x_1 + x_2 = ${-p}\\), \\(x_1 \\cdot x_2 = ${q}\\)` }),
      zahlSchritt({ id: 'l', titel: 'Lösungen finden', frage: 'Welche zwei Zahlen haben diese Summe und dieses Produkt? (\\(x_1 < x_2\\))', felder: [{ label: 'x_1 =', soll: r1 }, { label: 'x_2 =', soll: r2 }], tipps: [`Suche Teilerpaare von \\(${q}\\) und prüfe die Summe \\(${-p}\\).`], loesung: `\\(x_1 = ${r1}\\), \\(x_2 = ${r2}\\)` }),
    ] });
  }
  if (stufe === 'mittel') {
    const opts = mischen([[r1, r2], [-r1, -r2], [r1, -r2], [-r1, r2]].map(([a, b]) => ({ id: `${a}|${b}`, text: `\\(${linf(a)}${linf(b)}\\)` })).filter((o, i, l) => l.findIndex((x) => x.id === o.id) === i));
    return folge({ text: 'Bestimme die Gleichung zu den gegebenen Lösungen.', tex: `x_1 = ${r1},\\quad x_2 = ${r2}`, schritte: [
      zahlSchritt({ id: 'pq', titel: 'Gleichung aufstellen', frage: 'Bestimme \\(p\\) und \\(q\\) in \\(x^2 + px + q = 0\\).', felder: [{ label: 'p =', soll: p }, { label: 'q =', soll: q }], tipps: [regel, '\\(p = -(x_1 + x_2)\\) – auf das Vorzeichen achten.'], loesung: `\\(${gl}\\)` }),
      auswahlSchritt({ id: 'f', titel: 'Linearfaktoren', frage: `Welche Zerlegung gehört zu \\(${polyTex([1, p, q])}\\)?`, optionen: opts, soll: `${r1}|${r2}`, tipps: ['Zur Lösung \\(x_1\\) gehört der Faktor \\((x - x_1)\\).'], loesung: `\\(${linf(r1)}${linf(r2)}\\)` }),
    ] });
  }
  return folge({ text: 'Eine Lösung ist bekannt.', tex: `x^2 ${p ? `${p < 0 ? '-' : '+'} ${Math.abs(p) === 1 ? '' : Math.abs(p)}x` : ''} + q = 0,\\quad x_1 = ${r1}`, schritte: [
    zahlSchritt({ id: 'x2', titel: 'Zweite Lösung', frage: 'Bestimme die zweite Lösung mit der Summe.', felder: [{ label: 'x_2 =', soll: r2 }], tipps: [`\\(x_1 + x_2 = -p = ${-p}\\)`], loesung: `\\(x_2 = ${-p} - (${r1}) = ${r2}\\)` }),
    zahlSchritt({ id: 'q', titel: 'Parameter q', frage: 'Wie groß ist \\(q\\)?', felder: [{ label: 'q =', soll: q }], tipps: ['\\(q = x_1 \\cdot x_2\\)'], loesung: `\\(q = ${r1} \\cdot ${r2} = ${q}\\)` }),
  ] });
}
