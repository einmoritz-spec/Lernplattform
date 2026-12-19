// Trainer: Matrizen – Addition, Multiplikation, Matrix mal Vektor, Inverse
import { zufall, nichtNull, artZweig } from '../gemeinsam.js';
import { folge, zahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Matrizen';
export const stufen = ['leicht', 'mittel', 'schwer'];
const M = (m) => `\\begin{pmatrix} ${m.map((r) => r.join(' & ')).join(' \\\\ ')} \\end{pmatrix}`;
const zuf = () => [[zufall(-4, 5), zufall(-4, 5)], [zufall(-4, 5), zufall(-4, 5)]];
const mul = (A, B) => A.map((r) => B[0].map((_, j) => r.reduce((s, v, k) => s + v * B[k][j], 0)));
const felder4 = (C, n = 'c') => [[0, 0], [0, 1], [1, 0], [1, 1]].map(([i, j]) => ({ label: `${n}_{${i + 1}${j + 1}} =`, soll: C[i][j] }));
const k = (v) => (v < 0 ? `(${v})` : v);

export const arten = [
  { id: 'addition', titel: 'Vielfaches und Summe' },
  { id: 'produkt', titel: 'Matrizenprodukt' },
  { id: 'inverse', titel: 'Determinante und Inverse' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { addition: 'leicht', produkt: 'mittel', inverse: 'schwer' }, stufe));
  if (stufe === 'leicht') {
    const A = zuf(), B = zuf(), r = nichtNull(-3, 3), C = A.map((z, i) => z.map((v, j) => r * v + B[i][j]));
    return folge({ text: 'Berechne die Matrix.', tex: `${r} \\cdot ${M(A)} + ${M(B)}`, schritte: [
      zahlSchritt({ id: 's', titel: 'Vielfaches', frage: `Berechne \\(${r} \\cdot A\\): erste Zeile.`, felder: [{ label: 'a_{11} =', soll: r * A[0][0] }, { label: 'a_{12} =', soll: r * A[0][1] }], tipps: ['Jedes Element mit der Zahl multiplizieren.', `\\(${r} \\cdot ${k(A[0][0])}\\) und \\(${r} \\cdot ${k(A[0][1])}\\)`], loesung: `\\(${M(A.map((z) => z.map((v) => r * v)))}\\)` }),
      zahlSchritt({ id: 'c', titel: 'Summe', frage: 'Gib das Ergebnis an.', felder: felder4(C), tipps: ['Elementweise addieren.', `Oben links: \\(${r * A[0][0]} + ${k(B[0][0])}\\) – also das Ergebnis von eben plus das Element von \\(B\\) an derselben Stelle.`], loesung: `\\(${M(C)}\\)` }),
    ] });
  }
  if (stufe === 'mittel') {
    const A = zuf(), B = zuf(), C = mul(A, B);
    return folge({ text: 'Berechne das Produkt \\(A \\cdot B\\).', tex: `A = ${M(A)},\\quad B = ${M(B)}`, schritte: [
      zahlSchritt({ id: 'e', titel: 'Erstes Element', frage: 'Berechne \\(c_{11}\\): erste Zeile von \\(A\\) mal erste Spalte von \\(B\\).', felder: [{ label: 'c_{11} =', soll: C[0][0] }], tipps: ['Zeile mal Spalte: \\(a_{11}b_{11} + a_{12}b_{21}\\).', `\\(${k(A[0][0])} \\cdot ${k(B[0][0])} + ${k(A[0][1])} \\cdot \\ldots\\)`], falsch: [{ werte: [A[0][0] * B[0][0]], hinweis: 'Das ist nur das erste Produkt – Zeile mal Spalte heißt: zwei Produkte addieren.' }, { werte: [A[0][0] * B[0][0] + A[0][1] * B[0][1]], hinweis: 'Erste Zeile von \\(A\\) mal erste Spalte von \\(B\\) – du hast mit der ersten Zeile von \\(B\\) gerechnet.' }].filter((x) => x.werte[0] !== C[0][0]), loesung: `\\(${k(A[0][0])} \\cdot ${k(B[0][0])} + ${k(A[0][1])} \\cdot ${k(B[1][0])} = ${C[0][0]}\\)` }),
      zahlSchritt({ id: 'c', titel: 'Produktmatrix', frage: 'Gib die ganze Matrix \\(A \\cdot B\\) an.', felder: felder4(C), tipps: ['Element \\(c_{ij}\\): Zeile \\(i\\) von \\(A\\) mal Spalte \\(j\\) von \\(B\\).', `Oben rechts \\(c_{12}\\): \\(${k(A[0][0])} \\cdot ${k(B[0][1])} + ${k(A[0][1])} \\cdot ${k(B[1][1])}\\)`], falsch: [{ werte: [A[0][0] * B[0][0], A[0][1] * B[0][1], A[1][0] * B[1][0], A[1][1] * B[1][1]], hinweis: 'Matrizen werden nicht Element für Element multipliziert, sondern Zeile mal Spalte.' }], loesung: `\\(A \\cdot B = ${M(C)}\\)` }),
    ] });
  }
  let A, d;
  do { A = zuf(); d = A[0][0] * A[1][1] - A[0][1] * A[1][0]; } while (Math.abs(d) !== 1 && Math.abs(d) !== 2);
  const inv = [[A[1][1] / d, -A[0][1] / d], [-A[1][0] / d, A[0][0] / d]];
  const v = [zufall(-4, 4), zufall(-4, 4)], Av = [A[0][0] * v[0] + A[0][1] * v[1], A[1][0] * v[0] + A[1][1] * v[1]];
  return folge({ text: 'Untersuche die Matrix \\(A\\).', tex: `A = ${M(A)}`, schritte: [
    zahlSchritt({ id: 'v', titel: 'Matrix mal Vektor', frage: `Berechne \\(A \\cdot ${M([[v[0]], [v[1]]])}\\).`, felder: [{ label: 'y_1 =', soll: Av[0] }, { label: 'y_2 =', soll: Av[1] }], tipps: ['Jede Zeile von \\(A\\) mal den Vektor.', `\\(y_1 = ${k(A[0][0])} \\cdot ${k(v[0])} + ${k(A[0][1])} \\cdot ${k(v[1])}\\)`], loesung: `\\(${M([[Av[0]], [Av[1]]])}\\)` }),
    zahlSchritt({ id: 'd', titel: 'Determinante', frage: 'Berechne \\(\\det A = a_{11}a_{22} - a_{12}a_{21}\\).', felder: [{ label: '\\det A =', soll: d }], tipps: ['Hauptdiagonale minus Nebendiagonale.', `\\(${k(A[0][0])} \\cdot ${k(A[1][1])} - ${k(A[0][1])} \\cdot ${k(A[1][0])}\\)`], falsch: [{ werte: [A[0][0] * A[1][1] + A[0][1] * A[1][0]], hinweis: 'Die Produkte der Diagonalen werden subtrahiert, nicht addiert.' }].filter((x) => x.werte[0] !== d), loesung: `\\(${k(A[0][0])} \\cdot ${k(A[1][1])} - ${k(A[0][1])} \\cdot ${k(A[1][0])} = ${d}\\)` }),
    zahlSchritt({ id: 'i', titel: 'Inverse', frage: 'Bestimme \\(A^{-1} = \\frac{1}{\\det A}\\begin{pmatrix} a_{22} & -a_{12} \\\\ -a_{21} & a_{11} \\end{pmatrix}\\).', felder: felder4(inv, 'b'), tipps: ['Diagonale tauschen, Nebendiagonale mit Minus, alles durch \\(\\det A\\) teilen.', `Hier ist \\(\\det A = ${d}\\): oben links steht \\(\\frac{${A[1][1]}}{${d}}\\).`], falsch: [{ werte: [A[1][1], -A[0][1], -A[1][0], A[0][0]], hinweis: `Fast – noch alles durch \\(\\det A = ${d}\\) teilen.` }].filter(() => d !== 1), loesung: `\\(A^{-1} = ${M(inv.map((r) => r.map((x) => String(x).replace('.', '{,}'))))}\\)` }),
  ] });
}
