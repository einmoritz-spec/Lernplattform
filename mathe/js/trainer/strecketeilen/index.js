// Trainer: Strecken teilen – Mittelpunkt, Teilungspunkt, Schwerpunkt
import { zufall, nichtNull, artZweig } from '../gemeinsam.js';
import { folge, zahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Strecken teilen';
export const stufen = ['leicht', 'mittel', 'schwer'];
const P = (n, p) => `${n}(${p[0]}\\mid ${p[1]})`;
const vt = (u) => `\\begin{pmatrix} ${u.join(' \\\\ ')} \\end{pmatrix}`;

export const arten = [
  { id: 'mitte', titel: 'Mittelpunkt' },
  { id: 'teilung', titel: 'Teilungspunkt' },
  { id: 'schwerpunkt', titel: 'Schwerpunkt' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { mitte: 'leicht', teilung: 'mittel', schwerpunkt: 'schwer' }, stufe));
  if (stufe === 'leicht') {
    const A = [zufall(-6, 6), zufall(-6, 6)];
    const B = [A[0] + 2 * nichtNull(-4, 5), A[1] + 2 * zufall(-4, 5)];
    const M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
    return folge({ text: 'Bestimme den Mittelpunkt der Strecke \\(\\overline{AB}\\).', tex: `${P('A', A)},\\quad ${P('B', B)}`, schritte: [
      zahlSchritt({ id: 'm', titel: 'Mittelpunkt', frage: 'Berechne die Koordinaten von \\(M\\).', felder: [{ label: 'x_M =', soll: M[0] }, { label: 'y_M =', soll: M[1] }], tipps: ['Mittelwert der Koordinaten: \\(\\frac{x_A + x_B}{2}\\).', 'Erst addieren, dann durch 2 teilen – für \\(x\\) und \\(y\\) getrennt.'], falsch: [{ werte: [(B[0] - A[0]) / 2, (B[1] - A[1]) / 2], hinweis: 'Das ist der halbe Verbindungsvektor. Beim Mittelpunkt werden die Koordinaten addiert, nicht subtrahiert.' }], loesung: `\\(M\\left(\\frac{${A[0]}+${B[0] < 0 ? `(${B[0]})` : B[0]}}{2} \\mid \\frac{${A[1]}+${B[1] < 0 ? `(${B[1]})` : B[1]}}{2}\\right) = ${P('M', M)}\\)` }),
      zahlSchritt({ id: 'b', titel: 'Umkehrung', frage: 'Jetzt umgekehrt: \\(A\\) und \\(M\\) sind bekannt, \\(M\\) ist die Mitte. Berechne \\(B\\).', felder: [{ label: 'x_B =', soll: B[0] }, { label: 'y_B =', soll: B[1] }], tipps: ['\\(\\vec{b} = 2\\vec{m} - \\vec{a}\\)', 'Von \\(A\\) nach \\(M\\) ist genauso weit wie von \\(M\\) nach \\(B\\).'], falsch: [{ werte: [(A[0] + M[0]) / 2, (A[1] + M[1]) / 2], hinweis: 'Das ist die Mitte zwischen \\(A\\) und \\(M\\). \\(B\\) liegt hinter \\(M\\): \\(B = 2M - A\\).' }], loesung: `\\(B = 2M - A = ${P('B', B)}\\)` }),
    ] });
  }
  if (stufe === 'mittel') {
    const m = zufall(1, 3), n = zufall(1, 4), s = m + n;
    const A = [zufall(-5, 5), zufall(-5, 5)], d = [nichtNull(-3, 3), nichtNull(-3, 3)];
    const B = [A[0] + s * d[0], A[1] + s * d[1]], T = [A[0] + m * d[0], A[1] + m * d[1]];
    return folge({ text: `Der Punkt \\(T\\) teilt die Strecke \\(\\overline{AB}\\) im Verhältnis \\(${m} : ${n}\\) (von \\(A\\) aus gesehen).`, tex: `${P('A', A)},\\quad ${P('B', B)}`, schritte: [
      zahlSchritt({ id: 'v', titel: 'Verbindungsvektor', frage: 'Bestimme \\(\\overrightarrow{AB}\\).', felder: [{ label: 'AB_1 =', soll: B[0] - A[0] }, { label: 'AB_2 =', soll: B[1] - A[1] }], tipps: ['Endpunkt minus Anfangspunkt.', `\\(${B[0]} - (${A[0]})\\) und \\(${B[1]} - (${A[1]})\\)`], falsch: [{ werte: [A[0] - B[0], A[1] - B[1]], hinweis: '„Spitze minus Fuß“: \\(B - A\\), nicht \\(A - B\\).' }], loesung: `\\(\\overrightarrow{AB} = ${vt([B[0] - A[0], B[1] - A[1]])}\\)` }),
      zahlSchritt({ id: 't', titel: 'Teilungspunkt', frage: `\\(T\\) liegt bei \\(\\frac{${m}}{${s}}\\) der Strecke. Berechne \\(T\\).`, felder: [{ label: 'x_T =', soll: T[0] }, { label: 'y_T =', soll: T[1] }], tipps: [`\\(\\vec{t} = \\vec{a} + \\frac{${m}}{${s}} \\cdot \\overrightarrow{AB}\\)`, `Verhältnis \\(${m}:${n}\\) heißt \\(${m}\\) von insgesamt \\(${s}\\) Teilen.`], falsch: [{ werte: [A[0] + (m / n) * (B[0] - A[0]), A[1] + (m / n) * (B[1] - A[1])], hinweis: `Nicht \\(\\frac{${m}}{${n}}\\): Das Verhältnis \\(${m}:${n}\\) teilt die Strecke in \\(${s}\\) Teile – also \\(\\frac{${m}}{${s}}\\).` }], loesung: `\\(T = A + \\frac{${m}}{${s}}\\overrightarrow{AB} = ${P('T', T)}\\)` }),
    ] });
  }
  const S = [zufall(-3, 4), zufall(-3, 4)];
  const A = [zufall(-6, 6), zufall(-6, 6)], B = [zufall(-6, 6), zufall(-6, 6)];
  const C = [3 * S[0] - A[0] - B[0], 3 * S[1] - A[1] - B[1]];
  const M = [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2];
  return folge({ text: 'Bestimme den Schwerpunkt \\(S\\) des Dreiecks. Er teilt jede Seitenhalbierende im Verhältnis \\(2:1\\).', tex: `${P('A', A)},\\quad ${P('B', B)},\\quad ${P('C', C)}`, schritte: [
    zahlSchritt({ id: 'm', titel: 'Mitte von BC', frage: 'Berechne den Mittelpunkt \\(M\\) von \\(\\overline{BC}\\).', felder: [{ label: 'x_M =', soll: M[0] }, { label: 'y_M =', soll: M[1] }], tipps: ['Mittelwert der Koordinaten von \\(B\\) und \\(C\\).', `\\(\\frac{${B[0]} + ${C[0] < 0 ? `(${C[0]})` : C[0]}}{2}\\) und \\(\\frac{${B[1]} + ${C[1] < 0 ? `(${C[1]})` : C[1]}}{2}\\)`], loesung: `\\(${P('M', M)}\\)` }),
    zahlSchritt({ id: 's', titel: 'Schwerpunkt', frage: 'Berechne \\(S\\) als Mittelwert der drei Eckpunkte.', felder: [{ label: 'x_S =', soll: S[0] }, { label: 'y_S =', soll: S[1] }], tipps: ['\\(S = \\frac{1}{3}(A + B + C)\\)', 'Oder: \\(S = A + \\frac{2}{3}\\overrightarrow{AM}\\).'], loesung: `\\(S = \\frac{1}{3}(A + B + C) = ${P('S', S)}\\)` }),
  ] });
}
