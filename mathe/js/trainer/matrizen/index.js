// Trainer: Matrizen – Addition, Multiplikation, Matrix mal Vektor, Inverse
import { zufall, nichtNull, wahl } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Matrizen';
export const stufen = ['leicht', 'mittel', 'schwer'];
const M = (m) => `\\begin{pmatrix} ${m.map((r) => r.join(' & ')).join(' \\\\ ')} \\end{pmatrix}`;
const zuf = () => [[zufall(-4, 5), zufall(-4, 5)], [zufall(-4, 5), zufall(-4, 5)]];
const mul = (A, B) => A.map((r) => B[0].map((_, j) => r.reduce((s, v, k) => s + v * B[k][j], 0)));
const felder4 = (C, n = 'c') => [[0, 0], [0, 1], [1, 0], [1, 1]].map(([i, j]) => ({ label: `${n}_{${i + 1}${j + 1}} =`, soll: C[i][j] }));
const k = (v) => (v < 0 ? `(${v})` : v);

const tz = (m) => M(m.map((r) => r.map((x) => String(x).replace('.', '{,}'))));
const det = (A) => A[0][0] * A[1][1] - A[0][1] * A[1][0];
const vek = (v) => M([[v[0]], [v[1]]]);
const matVek = (A, v) => [A[0][0] * v[0] + A[0][1] * v[1], A[1][0] * v[0] + A[1][1] * v[1]];
const gleich = (a, b) => a.every((x, i) => Math.abs(x - b[i]) < 0.02);
const ohne = (liste, soll) => liste.filter((f) => !gleich(f.werte, soll));
const flach = (m) => [m[0][0], m[0][1], m[1][0], m[1][1]];
const matrix = (id, titel, frage, C, tipps, loesung, falsch = [], n = 'c') => zahlSchritt({ id, titel, frage, felder: felder4(C, n), tipps, loesung, falsch: ohne(falsch, flach(C)) });

export const arten = [
  { id: 'addition', titel: 'Vielfaches und Summe' },
  { id: 'produkt', titel: 'Matrizenprodukt' },
  { id: 'inverse', titel: 'Determinante und Inverse' },
];

function addition(stufe) {
  const A = zuf(), B = zuf();
  if (stufe === 'leicht') {
    const S = A.map((z, i) => z.map((v, j) => v + B[i][j])), D = A.map((z, i) => z.map((v, j) => v - B[i][j]));
    return folge({ text: 'Berechne Summe und Differenz.', tex: `A = ${M(A)},\\quad B = ${M(B)}`, schritte: [
      matrix('s', 'Summe', 'Berechne \\(A + B\\).', S, ['Elemente an derselben Stelle addieren.', `Oben links: \\(${A[0][0]} + ${k(B[0][0])}\\)`], `\\(${M(S)}\\)`),
      matrix('c', 'Differenz', 'Berechne \\(A - B\\).', D, ['Elemente an derselben Stelle subtrahieren.', `Oben links: \\(${A[0][0]} - ${k(B[0][0])}\\)`], `\\(${M(D)}\\)`, [{ werte: flach(S), hinweis: 'Jetzt ist die Differenz gefragt.' }], 'd')] });
  }
  if (stufe === 'mittel') {
    const r = wahl([2, 3, -2, -3]), s = wahl([2, 3]), C = A.map((z, i) => z.map((v, j) => r * v - s * B[i][j]));
    return folge({ text: 'Berechne die Matrix.', tex: `${r} \\cdot ${M(A)} - ${s} \\cdot ${M(B)}`, schritte: [
      matrix('s', 'Vielfaches', `Berechne zuerst \\(${r} \\cdot A\\).`, A.map((z) => z.map((v) => r * v)), ['Jedes Element mit der Zahl multiplizieren.', `Oben links: \\(${r} \\cdot ${k(A[0][0])}\\)`], `\\(${M(A.map((z) => z.map((v) => r * v)))}\\)`, [], 'a'),
      matrix('c', 'Ergebnis', 'Gib das Ergebnis an.', C, [`Ziehe von jedem Element das ${s}-fache des passenden Elements von \\(B\\) ab.`, `Oben links: \\(${r * A[0][0]} - ${s} \\cdot ${k(B[0][0])}\\)`], `\\(${M(C)}\\)`)] });
  }
  const r = wahl([2, 3, -2]), X = zuf(), C = X.map((z, i) => z.map((v, j) => r * v + B[i][j]));
  const diff = C.map((z, i) => z.map((v, j) => v - B[i][j]));
  return folge({ text: 'Löse die Matrizengleichung nach \\(X\\) auf.', tex: `${r} \\cdot X + ${M(B)} = ${M(C)}`, schritte: [
    matrix('s', 'Umstellen', `Bringe die bekannte Matrix auf die rechte Seite: Was ist \\(${r} \\cdot X\\)?`, diff, ['Subtrahiere die Matrix auf beiden Seiten.', `Oben links: \\(${C[0][0]} - ${k(B[0][0])}\\)`], `\\(${r}X = ${M(diff)}\\)`, [{ werte: flach(C.map((z, i) => z.map((v, j) => v + B[i][j]))), hinweis: 'Beim Umstellen wird subtrahiert.' }], 'd'),
    matrix('c', 'Lösung', 'Bestimme \\(X\\).', X, [`Jedes Element durch \\(${r}\\) teilen.`, `Oben links: \\(${diff[0][0]} : ${k(r)}\\)`], `\\(X = ${M(X)}\\)`, [], 'x')] });
}

function produkt(stufe) {
  const A = zuf(), B = zuf();
  if (stufe === 'leicht') {
    const v = [nichtNull(-4, 4), nichtNull(-4, 4)], y = matVek(A, v);
    const zeile = (i) => zahlSchritt({ id: i ? 'c' : 'e', titel: `${i + 1}. Zeile`, frage: `Berechne \\(y_${i + 1}\\) von \\(A \\cdot \\vec{v}\\).`, felder: [{ label: `y_${i + 1} =`, soll: y[i] }], tipps: [`${i + 1}. Zeile von \\(A\\) mal den Vektor: zwei Produkte addieren.`, `\\(${k(A[i][0])} \\cdot ${k(v[0])} + ${k(A[i][1])} \\cdot ${k(v[1])}\\)`], loesung: `\\(y_${i + 1} = ${k(A[i][0])} \\cdot ${k(v[0])} + ${k(A[i][1])} \\cdot ${k(v[1])} = ${y[i]}\\)` });
    return folge({ text: 'Berechne Matrix mal Vektor.', tex: `A = ${M(A)},\\quad \\vec{v} = ${vek(v)}`, schritte: [zeile(0), zeile(1)] });
  }
  const C = mul(A, B), D = mul(B, A);
  const prod = (id, titel, X, Y, Z, name, falsch = []) => matrix(id, titel, `Gib die Matrix \\(${name}\\) an.`, Z, ['Element \\(c_{ij}\\): Zeile \\(i\\) der ersten mal Spalte \\(j\\) der zweiten Matrix.', `Oben links: \\(${k(X[0][0])} \\cdot ${k(Y[0][0])} + ${k(X[0][1])} \\cdot ${k(Y[1][0])}\\)`], `\\(${name} = ${M(Z)}\\)`,
    [{ werte: flach(X.map((z, i) => z.map((v, j) => v * Y[i][j]))), hinweis: 'Matrizen werden nicht Element für Element multipliziert, sondern Zeile mal Spalte.' }, ...falsch]);
  if (stufe === 'mittel') {
    return folge({ text: 'Berechne das Produkt \\(A \\cdot B\\).', tex: `A = ${M(A)},\\quad B = ${M(B)}`, schritte: [
      zahlSchritt({ id: 'e', titel: 'Erstes Element', frage: 'Berechne \\(c_{11}\\): erste Zeile von \\(A\\) mal erste Spalte von \\(B\\).', felder: [{ label: 'c_{11} =', soll: C[0][0] }], tipps: ['Zeile mal Spalte: \\(a_{11}b_{11} + a_{12}b_{21}\\).', `\\(${k(A[0][0])} \\cdot ${k(B[0][0])} + ${k(A[0][1])} \\cdot ${k(B[1][0])}\\)`], falsch: ohne([{ werte: [A[0][0] * B[0][0]], hinweis: 'Das ist nur das erste Produkt. Zwei Produkte addieren.' }], [C[0][0]]), loesung: `\\(${k(A[0][0])} \\cdot ${k(B[0][0])} + ${k(A[0][1])} \\cdot ${k(B[1][0])} = ${C[0][0]}\\)` }),
      prod('c', 'Produktmatrix', A, B, C, 'A \\cdot B')] });
  }
  if (gleich(flach(C), flach(D))) return produkt(stufe);
  return folge({ text: 'Vergleiche \\(A \\cdot B\\) und \\(B \\cdot A\\).', tex: `A = ${M(A)},\\quad B = ${M(B)}`, schritte: [
    prod('e', 'Erstes Produkt', A, B, C, 'A \\cdot B'), prod('c', 'Umgekehrte Reihenfolge', B, A, D, 'B \\cdot A', [{ werte: flach(C), hinweis: 'Die Reihenfolge ist wichtig: Jetzt stehen die Zeilen von \\(B\\) vorne.' }]),
    auswahlSchritt({ id: 'q', titel: 'Folgerung', frage: 'Was zeigt das Ergebnis?', optionen: [{ id: 'nein', text: 'Die Matrizenmultiplikation ist nicht kommutativ.' }, { id: 'ja', text: 'Es gilt immer \\(A \\cdot B = B \\cdot A\\).' }], soll: 'nein', tipps: ['Vergleiche beide Ergebnisse.', 'Ein Gegenbeispiel genügt, um eine allgemeine Regel zu widerlegen.'], loesung: '\\(A \\cdot B \\neq B \\cdot A\\): Die Reihenfolge darf nicht vertauscht werden.' })] });
}

function invertierbar(werte) { let A, d; do { A = zuf(); d = det(A); } while (!werte.includes(d)); return { A, d }; }
const inversVon = (A, d) => [[A[1][1] / d + 0, -A[0][1] / d + 0], [-A[1][0] / d + 0, A[0][0] / d + 0]];
const detSchritt = (A, d) => zahlSchritt({ id: 'd', titel: 'Determinante', frage: 'Berechne \\(\\det A = a_{11}a_{22} - a_{12}a_{21}\\).', felder: [{ label: '\\det A =', soll: d }], tipps: ['Hauptdiagonale minus Nebendiagonale.', `\\(${k(A[0][0])} \\cdot ${k(A[1][1])} - ${k(A[0][1])} \\cdot ${k(A[1][0])}\\)`], falsch: ohne([{ werte: [A[0][0] * A[1][1] + A[0][1] * A[1][0]], hinweis: 'Die Produkte werden subtrahiert, nicht addiert.' }], [d]), loesung: `\\(${k(A[0][0])} \\cdot ${k(A[1][1])} - ${k(A[0][1])} \\cdot ${k(A[1][0])} = ${d}\\)` });
const invSchritt = (A, d) => matrix('i', 'Inverse', 'Bestimme \\(A^{-1}\\). Brüche sind erlaubt.', inversVon(A, d), ['Diagonale tauschen, Nebendiagonale mit Minus, alles durch \\(\\det A\\) teilen.', `Hier ist \\(\\det A = ${d}\\): oben links steht \\(\\frac{${A[1][1]}}{${d}}\\).`], `\\(A^{-1} = \\frac{1}{${d}} ${M([[A[1][1], -A[0][1] + 0], [-A[1][0] + 0, A[0][0]]])} = ${tz(inversVon(A, d))}\\)`,
  [{ werte: [A[1][1], -A[0][1] + 0, -A[1][0] + 0, A[0][0]], hinweis: `Fast. Noch alles durch \\(\\det A = ${d}\\) teilen.` }], 'b');

function inverse(stufe) {
  if (stufe === 'leicht') {
    const sing = Math.random() < 0.4;
    let A;
    if (sing) { const z = [nichtNull(-4, 4), nichtNull(-4, 4)], f = wahl([2, 3, -1, -2]); A = [z, z.map((x) => f * x)]; }
    else do A = zuf(); while (det(A) === 0);
    const d = det(A);
    return folge({ text: 'Hat die Matrix \\(A\\) eine Inverse?', tex: `A = ${M(A)}`, schritte: [detSchritt(A, d),
      auswahlSchritt({ id: 'q', titel: 'Invertierbar?', frage: 'Ist \\(A\\) invertierbar?', optionen: [{ id: 'ja', text: 'ja, es gibt \\(A^{-1}\\)' }, { id: 'nein', text: 'nein' }], soll: d ? 'ja' : 'nein', tipps: ['Die Inverse enthält den Faktor \\(\\frac{1}{\\det A}\\).', 'Eine Matrix ist genau dann invertierbar, wenn \\(\\det A \\neq 0\\).'], loesung: d ? `\\(\\det A = ${d} \\neq 0\\): invertierbar.` : '\\(\\det A = 0\\): nicht invertierbar.' })] });
  }
  if (stufe === 'mittel') {
    const { A, d } = invertierbar([1, -1, 2, -2]);
    return folge({ text: 'Bestimme die inverse Matrix.', tex: `A = ${M(A)}`, schritte: [detSchritt(A, d), invSchritt(A, d)] });
  }
  const { A, d } = invertierbar([1, -1, 2, -2, 4, -4, 5, -5]);
  const x = [nichtNull(-5, 5), nichtNull(-5, 5)], b = matVek(A, x);
  return folge({ text: 'Löse das Gleichungssystem \\(A \\cdot \\vec{x} = \\vec{b}\\) mit der inversen Matrix.', tex: `A = ${M(A)},\\quad \\vec{b} = ${vek(b)}`, schritte: [detSchritt(A, d), invSchritt(A, d),
    zahlSchritt({ id: 'v', titel: 'Lösung', frage: 'Berechne \\(\\vec{x} = A^{-1} \\cdot \\vec{b}\\).', felder: [{ label: 'x_1 =', soll: x[0] }, { label: 'x_2 =', soll: x[1] }], tipps: ['Zeile mal Vektor, diesmal mit \\(A^{-1}\\).', 'Probe: \\(A \\cdot \\vec{x}\\) muss wieder \\(\\vec{b}\\) ergeben.'], loesung: `\\(\\vec{x} = ${tz(inversVon(A, d))} ${vek(b)} = ${vek(x)}\\)` })] });
}

const BAU = { addition, produkt, inverse };
export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(arten).id;
  return (BAU[art] || BAU[arten[['leicht', 'mittel', 'schwer'].indexOf(stufe)]?.id] || produkt)(stufe);
}
