// Trainer: Skalarprodukt – Berechnung, Orthogonalität, Winkel, Parameter

import { wahl, zufall, nichtNull, mischen, artZweig } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Skalarprodukt und Winkel';
export const stufen = ['leicht', 'mittel', 'schwer'];

const skalar = (u, v) => u.reduce((s, x, i) => s + x * v[i], 0);
const vt = (u) => `\\begin{pmatrix} ${u.join(' \\\\ ')} \\end{pmatrix}`;
const k = (v) => (v < 0 ? `(${v})` : `${v}`);
const rechnung = (u, v) => u.map((x, i) => `${k(x)} \\cdot ${k(v[i])}`).join(' + ');
const vec = () => [zufall(-4, 5), zufall(-4, 5), zufall(-4, 5)];
const WINKEL = [45, 60, 90, 120, 135];
// Paare mit bekanntem Winkel (Grundform), danach Koordinaten vertauschen, Vorzeichen drehen, strecken
const BASIS = [[[1, 1, 0], [1, 0, 0], 45], [[1, 1, 0], [1, 0, 1], 60], [[1, 1, 0], [-1, 1, 0], 90], [[1, 1, 0], [-1, 0, 1], 120], [[1, 0, 0], [-1, 1, 0], 135], [[1, 1, 1], [1, 1, -2], 90]];
function winkelPaar() {
  const [u0, v0, w] = wahl(BASIS), p = mischen([0, 1, 2]), s = [wahl([1, -1]), wahl([1, -1]), wahl([1, -1])], a = zufall(1, 3), b = zufall(1, 2);
  const um = (x) => p.map((i, j) => x[i] * s[j]);
  return { u: um(u0).map((x) => x * a), v: um(v0).map((x) => x * b), w };
}
const wSchritt = (w) => auswahlSchritt({ id: 'w', titel: 'Winkel', frage: 'Wie groß ist der Winkel \\(\\varphi\\) zwischen den Vektoren?', optionen: WINKEL.map((x) => ({ id: String(x), text: `\\(${x}^\\circ\\)` })), soll: String(w), tipps: ['\\(\\cos\\varphi = \\frac{\\vec{u} \\cdot \\vec{v}}{|\\vec{u}| \\cdot |\\vec{v}|}\\); typische Werte: \\(\\cos 45^\\circ \\approx 0{,}71\\), \\(\\cos 60^\\circ = 0{,}5\\), \\(\\cos 90^\\circ = 0\\).', 'Negatives Skalarprodukt heißt: Der Winkel ist stumpf (über \\(90^\\circ\\)).'], loesung: `\\(\\varphi = ${w}^\\circ\\)` });
const dotSchritt = (u, v) => zahlSchritt({ id: 'sp', titel: 'Skalarprodukt', frage: 'Berechne \\(\\vec{u} \\cdot \\vec{v}\\).', felder: [{ label: '\\vec{u} \\cdot \\vec{v} =', soll: skalar(u, v) }], tipps: ['Komponentenweise multiplizieren, dann addieren: \\(u_1v_1 + u_2v_2 + u_3v_3\\).', `\\(${rechnung(u, v)}\\)`], loesung: `\\(${rechnung(u, v)} = ${skalar(u, v)}\\)` });

export const arten = [
  { id: 'winkel', titel: 'Winkel zwischen Vektoren' },
  { id: 'orthogonal', titel: 'Orthogonalität prüfen' },
  { id: 'parameter', titel: 'Parameter und rechter Winkel' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { winkel: 'leicht', orthogonal: 'mittel', parameter: 'schwer' }, stufe));
  if (stufe === 'leicht') {
    const orth = Math.random() < 0.5;
    let u = vec(), v = vec();
    if (orth) { u = [nichtNull(-4, 4), nichtNull(-4, 4), zufall(-3, 3)]; const q = wahl([1, 2]); v = [-u[1] * q, u[0] * q, 0]; }
    else { while (!u.some(Boolean)) u = vec(); while (skalar(u, v) === 0) v = vec(); }
    return folge({ text: 'Gegeben sind zwei Vektoren.', tex: [`\\vec{u} = ${vt(u)}`, `\\vec{v} = ${vt(v)}`], schritte: [dotSchritt(u, v), auswahlSchritt({ id: 'o', titel: 'Orthogonal?', frage: 'Stehen die Vektoren senkrecht aufeinander?', optionen: [{ id: 'ja', text: 'ja, orthogonal' }, { id: 'nein', text: 'nein' }], soll: skalar(u, v) === 0 ? 'ja' : 'nein', tipps: ['Senkrecht genau dann, wenn das Skalarprodukt \\(0\\) ist.', `Eben berechnet: \\(\\vec{u} \\cdot \\vec{v} = ${skalar(u, v)}\\).`], loesung: skalar(u, v) === 0 ? 'Skalarprodukt \\(0\\): orthogonal.' : 'Skalarprodukt \\(\\neq 0\\): nicht orthogonal.' })] });
  }
  if (stufe === 'mittel') {
    const { u, v, w } = winkelPaar();
    return folge({ text: 'Berechne den Winkel zwischen den Vektoren.', tex: [`\\vec{u} = ${vt(u)}`, `\\vec{v} = ${vt(v)}`], schritte: [dotSchritt(u, v), wSchritt(w)] });
  }
  // schwer: Parameter für Orthogonalität oder rechter Winkel im Dreieck
  if (Math.random() < 0.5) {
    const u = [nichtNull(-4, 4), nichtNull(-4, 4), nichtNull(-3, 3)], t = nichtNull(-4, 4), c = nichtNull(-3, 3);
    // v = (p, q, t) mit u·v = 0 → p·u1 + q·u2 + t·u3 = 0; p, q gewählt, c = Koeffizient wird t
    let p, q;
    do { p = nichtNull(-4, 4); q = nichtNull(-4, 4); } while ((p * u[0] + q * u[1]) % u[2] !== 0);
    const tt = -(p * u[0] + q * u[1]) / u[2];
    return folge({ text: 'Für welchen Wert von \\(t\\) stehen die Vektoren senkrecht aufeinander?', tex: [`\\vec{u} = ${vt(u)}`, `\\vec{v} = ${vt([p, q, 't'])}`], schritte: [zahlSchritt({ id: 'c0', titel: 'Skalarprodukt ansetzen', frage: 'Berechne \\(\\vec{u} \\cdot \\vec{v}\\) und fasse zusammen: Zahl \\(+\\) Zahl \\(\\cdot t\\). Welche Zahl steht ohne \\(t\\)?', felder: [{ label: 'Zahl ohne t =', soll: u[0] * p + u[1] * q }], tipps: [`\\(${u[0]} \\cdot ${k(p)} + ${k(u[1])} \\cdot ${k(q)}\\)`], loesung: `\\(${u[0] * p + u[1] * q}\\)` }), zahlSchritt({ id: 't', titel: 'Parameter', frage: 'Setze \\(\\vec{u} \\cdot \\vec{v} = 0\\) und löse nach \\(t\\).', felder: [{ label: 't =', soll: tt }], tipps: [`\\(${u[0]} \\cdot ${k(p)} + ${k(u[1])} \\cdot ${k(q)} + ${k(u[2])} \\cdot t = 0\\)`], loesung: `\\(${u[0] * p + u[1] * q} ${u[2] < 0 ? '-' : '+'} ${Math.abs(u[2])}t = 0 \\Rightarrow t = ${tt}\\)` })] });
  }
  const A = vec(), u = nichtNull(-3, 3), w = nichtNull(-3, 3), rechts = Math.random() < 0.5;
  const AB = [u, w, nichtNull(-2, 2)], AC = [-w * 2, u * 2, rechts ? 0 : wahl([1, -1])];
  const B = A.map((x, i) => x + AB[i]), C = A.map((x, i) => x + AC[i]);
  return folge({ text: 'Zeige, dass das Dreieck \\(ABC\\) bei \\(A\\) einen rechten Winkel hat.', tex: [`A(${A.join(' \\mid ')}),\\ B(${B.join(' \\mid ')}),\\ C(${C.join(' \\mid ')})`], schritte: [zahlSchritt({ id: 'ab', titel: 'Vektoren', frage: 'Berechne \\(\\overrightarrow{AB} \\cdot \\overrightarrow{AC}\\).', felder: [{ label: '\\overrightarrow{AB} \\cdot \\overrightarrow{AC} =', soll: skalar(AB, AC) }], tipps: ['\\(\\overrightarrow{AB} = B - A\\), \\(\\overrightarrow{AC} = C - A\\), dann das Skalarprodukt.'], loesung: `\\(\\overrightarrow{AB} = ${vt(AB)},\\ \\overrightarrow{AC} = ${vt(AC)}\\)` }), auswahlSchritt({ id: 'r', titel: 'Rechter Winkel?', frage: 'Hat das Dreieck bei \\(A\\) einen rechten Winkel?', optionen: [{ id: 'ja', text: 'ja' }, { id: 'nein', text: 'nein' }], soll: skalar(AB, AC) === 0 ? 'ja' : 'nein', tipps: ['Skalarprodukt \\(= 0\\) heißt rechter Winkel.'], loesung: skalar(AB, AC) === 0 ? 'Ja, das Skalarprodukt ist \\(0\\).' : 'Nein, das Skalarprodukt ist nicht \\(0\\).' })] });
}
