// Trainer: Kugeln – Gleichung, Lage von Punkten, Tangentialebene

import { wahl, zufall, nichtNull } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Kugeln im Raum';
export const stufen = ['leicht', 'mittel', 'schwer'];

const vz = (v) => (v < 0 ? `- ${-v}` : `+ ${v}`);
const vt = (u) => `\\begin{pmatrix} ${u.join(' \\\\ ')} \\end{pmatrix}`;
const kug = (M, r2) => `(x ${vz(-M[0])})^2 + (y ${vz(-M[1])})^2 + (z ${vz(-M[2])})^2 = ${r2}`;
// Punkte auf Kugeln mit ganzzahligem Radius: Quadrupel
const QU = [[1, 2, 2, 3], [2, 3, 6, 7], [2, 4, 4, 6], [1, 4, 8, 9], [4, 4, 7, 9], [3, 4, 12, 13], [2, 6, 9, 11]];

export function neueAufgabe(stufe) {
  const M = [zufall(-3, 3), zufall(-3, 3), zufall(-3, 3)];
  const q = wahl(QU), r = q[3], d = [q[0] * wahl([1, -1]), q[1] * wahl([1, -1]), q[2] * wahl([1, -1])];
  const P = M.map((m, i) => m + d[i]);
  if (stufe === 'leicht') {
    const kl = Math.random() < 0.5 ? [2, 3, 4, 5, 6][zufall(0, 4)] : r;
    return folge({ text: 'Eine Kugel hat den Mittelpunkt \\(M\\) und den Radius \\(r\\).', tex: `M(${M.join(' \\mid ')}),\\quad r = ${kl}`, schritte: [
      zahlSchritt({ id: 'r', titel: 'Radiusquadrat', frage: 'Wie lautet die Kugelgleichung \\((x - m_1)^2 + (y - m_2)^2 + (z - m_3)^2 = r^2\\)? Gib \\(r^2\\) an.', felder: [{ label: 'r^2 =', soll: kl * kl }], tipps: ['Rechts steht das Quadrat des Radius.'], loesung: `\\(${kug(M, kl * kl)}\\)` }),
      auswahlSchritt({ id: 'l', titel: 'Lage', frage: `Liegt \\(Q(${M[0] + kl} \\mid ${M[1]} \\mid ${M[2]})\\) auf der Kugel?`, optionen: [{ id: 'auf', text: 'auf der Kugel' }, { id: 'in', text: 'innerhalb' }, { id: 'aus', text: 'außerhalb' }], soll: 'auf', tipps: ['Abstand \\(|MQ|\\) mit dem Radius vergleichen.'], loesung: `\\(|MQ| = ${kl} = r\\)` }),
    ] });
  }
  if (stufe === 'mittel') {
    const lage = wahl(['auf', 'in', 'aus']);
    const Q = lage === 'auf' ? P : lage === 'in' ? M.map((m, i) => m + [1, 0, 0][i]) : P.map((p, i) => p + [0, 0, 1][i] * 2);
    const dist2 = Q.reduce((s, v, i) => s + (v - M[i]) ** 2, 0);
    return folge({ text: `Die Kugel \\(K\\) hat die Gleichung \\(${kug(M, r * r)}\\).`, tex: `Q(${Q.join(' \\mid ')})`, schritte: [
      zahlSchritt({ id: 'd', titel: 'Abstand', frage: 'Berechne \\(|MQ|^2 = (x_Q - m_1)^2 + (y_Q - m_2)^2 + (z_Q - m_3)^2\\).', felder: [{ label: '|MQ|^2 =', soll: dist2 }], tipps: ['Koordinatenweise Differenz, quadrieren, addieren.'], loesung: `\\(|MQ|^2 = ${dist2}\\)` }),
      auswahlSchritt({ id: 'l', titel: 'Lage', frage: `Vergleiche mit \\(r^2 = ${r * r}\\): Wo liegt \\(Q\\)?`, optionen: [{ id: 'auf', text: 'auf der Kugel' }, { id: 'in', text: 'innerhalb' }, { id: 'aus', text: 'außerhalb' }], soll: dist2 === r * r ? 'auf' : dist2 < r * r ? 'in' : 'aus', tipps: ['\\(|MQ|^2 = r^2\\): auf; kleiner: innerhalb; größer: außerhalb.'], loesung: dist2 === r * r ? 'Auf der Kugel.' : dist2 < r * r ? 'Innerhalb der Kugel.' : 'Außerhalb der Kugel.' }),
    ] });
  }
  // schwer: Tangentialebene in P: n = MP, n · x = n · P
  const dd = d.reduce((s, v, i) => s + v * P[i], 0);
  return folge({ text: 'Bestimme die Tangentialebene \\(T\\) der Kugel im Punkt \\(P\\) (Koordinatenform \\(n_1x + n_2y + n_3z = c\\)).', tex: [`K\\colon\\ ${kug(M, r * r)}`, `P(${P.join(' \\mid ')})`], schritte: [
    zahlSchritt({ id: 'n', titel: 'Normalenvektor', frage: 'Der Berührradius \\(\\overrightarrow{MP}\\) steht senkrecht auf \\(T\\). Berechne ihn.', felder: [{ label: 'n_1 =', soll: d[0] }, { label: 'n_2 =', soll: d[1] }, { label: 'n_3 =', soll: d[2] }], tipps: ['\\(\\overrightarrow{MP} = P - M\\)'], loesung: `\\(\\vec{n} = ${vt(d)}\\)` }),
    zahlSchritt({ id: 'c', titel: 'Konstante', frage: `\\(T\\colon\\ ${d[0]}x ${vz(d[1])}y ${vz(d[2])}z = c\\). Setze \\(P\\) ein und berechne \\(c\\).`, felder: [{ label: 'c =', soll: dd }], tipps: ['\\(c = \\vec{n} \\cdot \\vec{p}\\) (Skalarprodukt mit dem Ortsvektor von \\(P\\)).'], loesung: `\\(c = ${d[0]} \\cdot ${P[0] < 0 ? `(${P[0]})` : P[0]} + ${d[1] < 0 ? `(${d[1]})` : d[1]} \\cdot ${P[1] < 0 ? `(${P[1]})` : P[1]} + ${d[2] < 0 ? `(${d[2]})` : d[2]} \\cdot ${P[2] < 0 ? `(${P[2]})` : P[2]} = ${dd}\\)` }),
  ] });
}
