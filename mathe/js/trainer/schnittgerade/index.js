// Trainer: Schnittgerade zweier Ebenen

import { wahl, zufall, nichtNull } from '../gemeinsam.js';
import { folge, zahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Schnittgerade zweier Ebenen';
export const stufen = ['leicht', 'mittel', 'schwer'];

const ebene = (n, c) => {
  const t = n.map((v, i) => [v, 'xyz'[i]]).filter(([v]) => v !== 0).map(([v, x], i) => `${i === 0 ? (v < 0 ? '-' : '') : v < 0 ? ' - ' : ' + '}${Math.abs(v) === 1 ? '' : Math.abs(v)}${x}`);
  return `${t.join('')} = ${c}`;
};
const kreuz = (u, v) => [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
const vt = (u) => `\\begin{pmatrix} ${u.join(' \\\\ ')} \\end{pmatrix}`;

export function neueAufgabe(stufe) {
  const kl = stufe === 'leicht' ? 2 : stufe === 'mittel' ? 3 : 4;
  for (;;) {
    const n1 = [nichtNull(-kl, kl), nichtNull(-kl, kl), zufall(-kl, kl)], n2 = [nichtNull(-kl, kl), nichtNull(-kl, kl), zufall(-kl, kl)];
    const r = kreuz(n1, n2), det = n1[0] * n2[1] - n1[1] * n2[0];
    if (r.every((x) => x === 0) || det === 0 || r.some((x) => Math.abs(x) > 12)) continue;
    const px = zufall(-4, 4), py = zufall(-4, 4);
    const c1 = n1[0] * px + n1[1] * py, c2 = n2[0] * px + n2[1] * py;
    return folge({ text: 'Bestimme die Schnittgerade der Ebenen \\(E_1\\) und \\(E_2\\).', tex: [`E_1\\colon\\ ${ebene(n1, c1)}`, `E_2\\colon\\ ${ebene(n2, c2)}`], schritte: [
      zahlSchritt({ id: 'r', titel: 'Richtungsvektor', frage: 'Die Richtung der Schnittgeraden steht senkrecht auf beiden Normalenvektoren: \\(\\vec{u} = \\vec{n}_1 \\times \\vec{n}_2\\).', felder: [{ label: 'u_1 =', soll: r[0] }, { label: 'u_2 =', soll: r[1] }, { label: 'u_3 =', soll: r[2] }], tipps: ['Normalenvektoren ablesen: Zahlen vor \\(x, y, z\\). Dann Kreuzprodukt.'], loesung: `\\(\\vec{u} = ${vt(n1)} \\times ${vt(n2)} = ${vt(r)}\\)`, falsch: [{ werte: r.map((x) => -x), hinweis: 'Das ist die Gegenrichtung – ein Vielfaches wäre richtig, hier aber bitte \\(\\vec{n}_1 \\times \\vec{n}_2\\).' }] }),
      zahlSchritt({ id: 'p', titel: 'Aufpunkt', frage: 'Setze \\(z = 0\\) in beide Gleichungen und löse das System für \\(x\\) und \\(y\\). Das liefert einen Punkt \\(A(x \\mid y \\mid 0)\\) auf der Schnittgeraden.', felder: [{ label: 'x =', soll: px }, { label: 'y =', soll: py }], tipps: ['Zwei Gleichungen mit zwei Unbekannten: Additions- oder Einsetzungsverfahren.'], loesung: `\\(A(${px} \\mid ${py} \\mid 0)\\)` }),
      zahlSchritt({ id: 'g', titel: 'Probe', frage: 'Setze den Aufpunkt in \\(E_2\\) ein: Welchen Wert liefert die linke Seite?', felder: [{ label: 'links =', soll: c2 }], tipps: ['\\(A\\) muss beide Gleichungen erfüllen.'], loesung: `\\(g\\colon\\ \\vec{x} = ${vt([px, py, 0])} + t \\cdot ${vt(r)}\\)` }),
    ] });
  }
}
