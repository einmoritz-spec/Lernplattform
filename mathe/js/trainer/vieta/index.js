// Trainer: Satz von Vieta
import { zufall, wahl, nichtNull, mischen } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';
import { polyTex, linf } from '../poly.js';
import { Bruch } from '../../core/bruch.js';

export const titel = 'Satz von Vieta';
export const stufen = ['leicht', 'mittel', 'schwer'];
const regel = 'Vieta: Für \\(x^2 + px + q = 0\\) gilt \\(x_1 + x_2 = -p\\) und \\(x_1 \\cdot x_2 = q\\).';
const zs = (o) => zahlSchritt({ tol: 6e-5, ...o });
const kl = (v) => (v < 0 ? `(${v})` : String(v));

function wurzeln(lo, hi) { let a, b; do { a = nichtNull(lo, hi); b = nichtNull(lo, hi); } while (a === b || a === -b); return [Math.min(a, b), Math.max(a, b)]; }

export const arten = [
  { id: 'summe', titel: 'Summe und Produkt der Lösungen' },
  { id: 'aufstellen', titel: 'Gleichung aufstellen, Linearfaktoren' },
  { id: 'parameter', titel: 'Zweite Lösung und Parameter' },
];

function finden(r1, r2, p, q) {
  return zs({ id: 'l', titel: 'Lösungen finden', frage: 'Welche zwei Zahlen haben diese Summe und dieses Produkt? (\\(x_1 < x_2\\))', felder: [{ label: 'x_1 =', soll: r1 }, { label: 'x_2 =', soll: r2 }], tipps: [`Suche Teilerpaare von \\(${q}\\).`, `Welches Paar hat die Summe \\(${-p}\\)?`], loesung: `\\(x_1 = ${r1}\\), \\(x_2 = ${r2}\\), denn \\(${r1} + ${kl(r2)} = ${-p}\\) und \\(${r1} \\cdot ${kl(r2)} = ${q}\\)`, falsch: [{ werte: [-r2, -r1], hinweis: 'Die Vorzeichen sind vertauscht. Prüfe die Summe.' }] });
}
const summeProdukt = (p, q) => zs({ id: 'sp', titel: 'Summe und Produkt', frage: 'Wie groß sind Summe und Produkt der Lösungen?', felder: [{ label: 'x_1 + x_2 =', soll: -p }, { label: 'x_1 \\cdot x_2 =', soll: q }], tipps: [regel], loesung: `\\(x_1 + x_2 = ${-p}\\), \\(x_1 \\cdot x_2 = ${q}\\)`, falsch: [{ werte: [p, q], hinweis: 'Die Summe ist \\(-p\\), das Vorzeichen dreht sich.' }] });

function summe(stufe) {
  if (stufe !== 'schwer') {
    const [r1, r2] = stufe === 'leicht' ? wurzeln(1, 8) : wurzeln(-12, 12), p = -(r1 + r2), q = r1 * r2;
    return folge({ text: 'Löse mit dem Satz von Vieta.', tex: `${polyTex([1, p, q])} = 0`, schritte: [summeProdukt(p, q), finden(r1, r2, p, q)] });
  }
  const [r1, r2] = wurzeln(-7, 7), p = -(r1 + r2), q = r1 * r2, a = wahl([2, 3, -2, 5]);
  return folge({ text: 'Löse mit dem Satz von Vieta. Bringe die Gleichung zuerst auf Normalform.', tex: `${polyTex([a, a * p, a * q])} = 0`, schritte: [
    summeProdukt(p, q), finden(r1, r2, p, q),
    zs({ id: 'qs', titel: 'Weiterdenken', frage: 'Berechne \\(x_1^2 + x_2^2\\).', felder: [{ label: 'x_1^2 + x_2^2 =', soll: r1 * r1 + r2 * r2 }], tipps: ['\\((x_1 + x_2)^2 = x_1^2 + 2x_1x_2 + x_2^2\\)', 'Ziehe \\(2 x_1 x_2\\) vom Quadrat der Summe ab.'], loesung: `\\(${kl(-p)}^2 - 2 \\cdot ${kl(q)} = ${r1 * r1 + r2 * r2}\\)` }),
  ] });
}

function aufstellen(stufe) {
  if (stufe === 'schwer') {
    const n = wahl([2, 3, 4]); let z; do z = nichtNull(-7, 7); while (z % n === 0 || (n === 4 && z % 2 === 0));
    const r = nichtNull(-5, 5), x1 = new Bruch(z, n);
    // n·x² + b·x + c = 0
    const b = -(z + r * n), c = z * r;
    return folge({ text: 'Stelle eine Gleichung mit ganzzahligen Koeffizienten auf.', tex: `x_1 = ${x1.tex()},\\quad x_2 = ${r}`, schritte: [
      zs({ id: 'pq', titel: 'Normalform', frage: 'Bestimme \\(p\\) und \\(q\\) in \\(x^2 + px + q = 0\\). Brüche darfst du als Bruch eingeben.', felder: [{ label: 'p =', soll: b / n }, { label: 'q =', soll: c / n }], tipps: [regel, '\\(p = -(x_1 + x_2)\\), \\(q = x_1 \\cdot x_2\\)'], loesung: `\\(p = ${new Bruch(b, n).tex()}\\), \\(q = ${new Bruch(c, n).tex()}\\)` }),
      zs({ id: 'f', titel: 'Ohne Brüche', frage: `Multipliziere mit \\(${n}\\): \\(${n}x^2 + bx + c = 0\\).`, felder: [{ label: 'b =', soll: b }, { label: 'c =', soll: c }], tipps: [`Jedes Glied mal \\(${n}\\) rechnen.`], loesung: `\\(${polyTex([n, b, c])} = 0\\)` }),
    ] });
  }
  const [r1, r2] = stufe === 'leicht' ? wurzeln(1, 7) : wurzeln(-9, 9), p = -(r1 + r2), q = r1 * r2;
  const opts = mischen([[r1, r2], [-r1, -r2], [r1, -r2], [-r1, r2]].map(([a, b]) => ({ id: `${a}|${b}`, text: `\\(${linf(a)}${linf(b)}\\)` })));
  return folge({ text: 'Bestimme die Gleichung zu den gegebenen Lösungen.', tex: `x_1 = ${r1},\\quad x_2 = ${r2}`, schritte: [
    zs({ id: 'pq', titel: 'Gleichung aufstellen', frage: 'Bestimme \\(p\\) und \\(q\\) in \\(x^2 + px + q = 0\\).', felder: [{ label: 'p =', soll: p }, { label: 'q =', soll: q }], tipps: [regel, '\\(p = -(x_1 + x_2)\\): auf das Vorzeichen achten.'], loesung: `\\(p = -(${r1} + ${kl(r2)}) = ${p}\\), \\(q = ${r1} \\cdot ${kl(r2)} = ${q}\\), also \\(${polyTex([1, p, q])} = 0\\)`, falsch: [{ werte: [-p, q], hinweis: '\\(p\\) ist die negative Summe.' }] }),
    auswahlSchritt({ id: 'f', titel: 'Linearfaktoren', frage: `Welche Zerlegung gehört zu \\(${polyTex([1, p, q])}\\)?`, optionen: opts, soll: `${r1}|${r2}`, tipps: ['Zur Lösung \\(x_1\\) gehört der Faktor \\((x - x_1)\\).'], loesung: `\\(${linf(r1)}${linf(r2)}\\)` }),
  ] });
}

function parameter(stufe) {
  if (stufe === 'schwer') {
    // Bedingung an die Lösungen → Parameter
    const x1 = nichtNull(-6, 6), k = wahl([2, 3, -2]), x2 = k * x1;
    return folge({ text: `In der Gleichung ist eine Lösung ${k === -2 ? 'das \\((-2)\\)-Fache' : k === 2 ? 'doppelt so groß wie' : 'dreimal so groß wie'}${k === -2 ? ' der anderen' : ' die andere'}. Die Summe der Lösungen ist \\(${x1 + x2}\\).`, tex: 'x^2 + p x + q = 0', schritte: [
      zs({ id: 'x2', titel: 'Lösungen', frage: `Bestimme \\(x_1\\) und \\(x_2 = ${k} x_1\\).`, felder: [{ label: 'x_1 =', soll: x1 }, { label: 'x_2 =', soll: x2 }], tipps: [`\\(x_1 + ${kl(k)} \\cdot x_1 = ${x1 + x2}\\)`, 'Fasse links zusammen und löse nach \\(x_1\\).'], loesung: `\\(x_1 = ${x1}\\), \\(x_2 = ${x2}\\)` }),
      zs({ id: 'q', titel: 'Parameter', frage: 'Wie groß sind \\(p\\) und \\(q\\)?', felder: [{ label: 'p =', soll: -(x1 + x2) }, { label: 'q =', soll: x1 * x2 }], tipps: [regel], loesung: `\\(p = ${-(x1 + x2)}\\), \\(q = ${x1 * x2}\\)` }),
    ] });
  }
  const [r1, r2] = stufe === 'leicht' ? wurzeln(1, 9) : wurzeln(-9, 9), p = -(r1 + r2), q = r1 * r2;
  const bekannt = stufe === 'leicht' || Math.random() < 0.5 ? 'p' : 'q';
  const tex = bekannt === 'p' ? `x^2 ${p < 0 ? '-' : '+'} ${Math.abs(p) === 1 ? '' : Math.abs(p)}x + q = 0,\\quad x_1 = ${r1}` : `x^2 + px ${q < 0 ? '-' : '+'} ${Math.abs(q)} = 0,\\quad x_1 = ${r1}`;
  return folge({ text: 'Eine Lösung ist bekannt.', tex, schritte: bekannt === 'p' ? [
    zs({ id: 'x2', titel: 'Zweite Lösung', frage: 'Bestimme die zweite Lösung mit der Summe.', felder: [{ label: 'x_2 =', soll: r2 }], tipps: [`\\(x_1 + x_2 = -p = ${-p}\\)`], loesung: `\\(x_2 = ${-p} - ${kl(r1)} = ${r2}\\)` }),
    zs({ id: 'q', titel: 'Parameter q', frage: 'Wie groß ist \\(q\\)?', felder: [{ label: 'q =', soll: q }], tipps: ['\\(q = x_1 \\cdot x_2\\)'], loesung: `\\(q = ${r1} \\cdot ${kl(r2)} = ${q}\\)` }),
  ] : [
    zs({ id: 'x2', titel: 'Zweite Lösung', frage: 'Bestimme die zweite Lösung mit dem Produkt.', felder: [{ label: 'x_2 =', soll: r2 }], tipps: [`\\(x_1 \\cdot x_2 = q = ${q}\\)`], loesung: `\\(x_2 = ${q} : ${kl(r1)} = ${r2}\\)` }),
    zs({ id: 'q', titel: 'Parameter p', frage: 'Wie groß ist \\(p\\)?', felder: [{ label: 'p =', soll: p }], tipps: ['\\(p = -(x_1 + x_2)\\)'], loesung: `\\(p = -(${r1} + ${kl(r2)}) = ${p}\\)`, falsch: [{ werte: [-p], hinweis: '\\(p\\) ist die negative Summe.' }] }),
  ] });
}

export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(arten).id;
  if (!art) art = { leicht: 'summe', mittel: 'aufstellen', schwer: 'parameter' }[stufe];
  return { summe, aufstellen, parameter }[art](stufe);
}
