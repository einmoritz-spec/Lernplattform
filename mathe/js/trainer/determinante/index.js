// Trainer: Flächen mit der 2×2-Determinante
import { zufall, nichtNull, artZweig } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Fläche mit Determinante';
export const stufen = ['leicht', 'mittel', 'schwer'];
const vt = (u) => `\\begin{pmatrix} ${u.join(' \\\\ ')} \\end{pmatrix}`;
const k = (v) => (v < 0 ? `(${v})` : `${v}`);
const det = (u, v) => u[0] * v[1] - u[1] * v[0];

export const arten = [
  { id: 'drehsinn', titel: 'Determinante und Drehsinn' },
  { id: 'flaeche', titel: 'Flächeninhalt' },
  { id: 'punkte', titel: 'Fläche aus Eckpunkten' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { drehsinn: 'leicht', flaeche: 'mittel', punkte: 'schwer' }, stufe));
  if (stufe === 'leicht') {
    let u, v;
    do { u = [zufall(-4, 5), zufall(-4, 5)]; v = [zufall(-4, 5), zufall(-4, 5)]; } while (det(u, v) === 0);
    const d = det(u, v);
    return folge({ text: 'Berechne die Determinante.', tex: `\\det\\!\\left(${vt(u)}, ${vt(v)}\\right)`, schritte: [
      zahlSchritt({ id: 'd', titel: 'Determinante', frage: 'Wie groß ist \\(u_1 v_2 - u_2 v_1\\)?', felder: [{ label: 'D =', soll: d }], tipps: ['\\(D = u_1 \\cdot v_2 - u_2 \\cdot v_1\\)', `\\(${k(u[0])} \\cdot ${k(v[1])} - ${k(u[1])} \\cdot ${k(v[0])}\\)`], loesung: `\\(D = ${k(u[0])} \\cdot ${k(v[1])} - ${k(u[1])} \\cdot ${k(v[0])} = ${d}\\)`, falsch: [{ werte: [-d], hinweis: 'Das Vorzeichen stimmt nicht: erst „links oben mal rechts unten“, dann abziehen.' }] }),
      auswahlSchritt({ id: 'o', titel: 'Drehsinn', frage: 'Wie dreht man von \\(\\vec{u}\\) zu \\(\\vec{v}\\) auf kürzestem Weg?', optionen: [{ id: 'g', text: 'gegen den Uhrzeigersinn' }, { id: 'u', text: 'im Uhrzeigersinn' }], soll: d > 0 ? 'g' : 'u', tipps: ['\\(D > 0\\): gegen den Uhrzeigersinn, \\(D < 0\\): im Uhrzeigersinn.', `Hier ist \\(D = ${d}\\).`], loesung: `\\(D = ${d} ${d > 0 ? '>' : '<'} 0\\)` }),
    ] });
  }
  if (stufe === 'mittel') {
    let u, v;
    do { u = [zufall(-4, 6), zufall(-4, 6)]; v = [zufall(-4, 6), zufall(-4, 6)]; } while (det(u, v) === 0);
    const d = det(u, v), f = Math.abs(d);
    return folge({ text: 'Die Vektoren spannen ein Parallelogramm auf. Berechne seine Fläche.', tex: `\\vec{u} = ${vt(u)},\\quad \\vec{v} = ${vt(v)}`, schritte: [
      zahlSchritt({ id: 'd', titel: 'Determinante', frage: 'Berechne \\(D = u_1 v_2 - u_2 v_1\\).', felder: [{ label: 'D =', soll: d }], tipps: ['\\(D = u_1 \\cdot v_2 - u_2 \\cdot v_1\\)', `\\(u_1 = ${u[0]},\\ v_2 = ${v[1]},\\ u_2 = ${u[1]},\\ v_1 = ${v[0]}\\)`], loesung: `\\(D = ${k(u[0])} \\cdot ${k(v[1])} - ${k(u[1])} \\cdot ${k(v[0])} = ${d}\\)`, falsch: [{ werte: [u[0] * v[1] + u[1] * v[0]], hinweis: 'Die beiden Produkte werden subtrahiert, nicht addiert.' }, { werte: [u[0] * u[1] - v[0] * v[1]], hinweis: 'Über Kreuz multiplizieren: \\(u_1\\) mit \\(v_2\\) und \\(u_2\\) mit \\(v_1\\).' }].filter((x) => x.werte[0] !== d && x.werte[0] !== -d) }),
      zahlSchritt({ id: 'a', titel: 'Flächeninhalt', frage: 'Wie groß ist die Fläche (in FE)?', felder: [{ label: 'A =', soll: f }], tipps: ['Die Fläche ist der Betrag der Determinante.', 'Eine Fläche ist nie negativ – das Minuszeichen fällt weg.'], loesung: `\\(A = |${d}| = ${f}\\) FE` }),
    ] });
  }
  let A, B, C;
  do { A = [zufall(-3, 5), zufall(-3, 5)]; B = [zufall(-3, 6), zufall(-3, 6)]; C = [zufall(-3, 6), zufall(-3, 6)]; } while (det([B[0] - A[0], B[1] - A[1]], [C[0] - A[0], C[1] - A[1]]) === 0);
  const u = [B[0] - A[0], B[1] - A[1]], v = [C[0] - A[0], C[1] - A[1]], d = det(u, v), f = Math.abs(d) / 2;
  const P = (n, p) => `${n}(${p[0]}\\mid ${p[1]})`;
  return folge({ text: 'Berechne die Fläche des Dreiecks.', tex: `${P('A', A)},\\quad ${P('B', B)},\\quad ${P('C', C)}`, schritte: [
    zahlSchritt({ id: 'v', titel: 'Seitenvektoren', frage: 'Bestimme \\(\\overrightarrow{AB}\\) und \\(\\overrightarrow{AC}\\).', felder: [{ label: 'AB_1 =', soll: u[0] }, { label: 'AB_2 =', soll: u[1] }, { label: 'AC_1 =', soll: v[0] }, { label: 'AC_2 =', soll: v[1] }], tipps: ['Endpunkt minus Anfangspunkt.', `\\(AB_1 = ${B[0]} - ${k(A[0])}\\), \\(AC_1 = ${C[0]} - ${k(A[0])}\\) usw.`], loesung: `\\(\\overrightarrow{AB} = ${vt(u)},\\ \\overrightarrow{AC} = ${vt(v)}\\)` }),
    zahlSchritt({ id: 'd', titel: 'Determinante', frage: 'Berechne \\(D = AB_1 \\cdot AC_2 - AB_2 \\cdot AC_1\\).', felder: [{ label: 'D =', soll: d }], tipps: ['\\(D = u_1 v_2 - u_2 v_1\\)'], loesung: `\\(D = ${k(u[0])} \\cdot ${k(v[1])} - ${k(u[1])} \\cdot ${k(v[0])} = ${d}\\)` }),
    zahlSchritt({ id: 'a', titel: 'Flächeninhalt', frage: 'Wie groß ist die Dreiecksfläche (in FE)?', felder: [{ label: 'A =', soll: f }], tipps: ['Dreieck = Hälfte des Parallelogramms: \\(A = \\frac{1}{2}|D|\\).', `\\(\\frac{1}{2} \\cdot |${d}|\\)`], falsch: [{ werte: [Math.abs(d)], hinweis: 'Das ist das Parallelogramm – das Dreieck ist die Hälfte davon.' }], loesung: `\\(A = \\frac{1}{2} \\cdot |${d}| = ${f}\\) FE` }),
  ] });
}
