// Trainer: Tangenten an Kreise im Koordinatensystem

import { FARBEN } from '../../ui/grafik.js';
import { wahl, zufall } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Tangenten an Kreise';
export const stufen = ['leicht', 'mittel', 'schwer'];

const vz = (v) => (v < 0 ? `- ${-v}` : `+ ${v}`);
const kz = (v) => String(+v.toFixed(3)).replace('.', ',');
const TRIPEL = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 6, 10], [4, 3, 5], [12, 5, 13]];
const qu = (v, a) => (a === 0 ? `${v}^2` : `(${v} ${vz(-a)})^2`);
const kreisTex = (a, b, r) => `k\\colon\\ ${qu('x', a)} + ${qu('y', b)} = ${r * r}`;

function bild(M, r, P, m, n, extra = []) {
  const y = (x) => m * x + n;
  const kreis = Array.from({ length: 121 }, (_, i) => [M[0] + r * Math.cos((i * Math.PI) / 60), M[1] + r * Math.sin((i * Math.PI) / 60)]);
  return { raster: true, funktionen: m === null ? [] : [{ f: y, farbe: FARBEN[1] }], polygone: [{ punkte: kreis, farbe: FARBEN[0], fuellen: false, breite: 2.5 }], punkte: [{ x: M[0], y: M[1], farbe: '#0f172a', r: 4 }, ...(P ? [{ x: P[0], y: P[1], farbe: FARBEN[1], r: 5 }] : []), ...extra], texte: [{ x: M[0] + 0.5, y: M[1] - 0.6, text: 'M', farbe: '#0f172a' }, ...(P ? [{ x: P[0] + 0.5, y: P[1] + 0.5, text: 'P', farbe: FARBEN[1] }] : [])], mitte: { x: M[0], y: M[1] }, einheiten: { x: 4 * r + 6, y: 4 * r + 6 } };
}

export function neueAufgabe(stufe) {
  const M = [zufall(-3, 3), zufall(-3, 3)], [u, v, r0] = wahl(TRIPEL), sx = wahl([1, -1]), sy = wahl([1, -1]);
  const r = r0, P = [M[0] + sx * u, M[1] + sy * v];
  const nv = [P[0] - M[0], P[1] - M[1]]; // Normalenvektor der Tangente
  const m = -nv[0] / nv[1], n = P[1] - m * P[0];
  if (stufe === 'leicht') {
    return folge({ text: 'Der Punkt \\(P\\) liegt auf dem Kreis \\(k\\). Bestimme die Tangente in \\(P\\).', tex: [kreisTex(M[0], M[1], r), `P(${P[0]} \\mid ${P[1]})`], grafik: bild(M, r, P, m, n), schritte: [
      zahlSchritt({ id: 'n', titel: 'Berührradius', frage: 'Berechne den Vektor \\(\\overrightarrow{MP}\\). Er steht senkrecht auf der Tangente.', felder: [{ label: 'x =', soll: nv[0] }, { label: 'y =', soll: nv[1] }], tipps: ['\\(\\overrightarrow{MP} = P - M\\)'], loesung: `\\(\\overrightarrow{MP} = \\begin{pmatrix} ${nv[0]} \\\\ ${nv[1]} \\end{pmatrix}\\)` }),
      zahlSchritt({ id: 'm', titel: 'Steigung', frage: 'Welche Steigung \\(m\\) hat die Tangente? (Senkrecht zu \\(\\overrightarrow{MP}\\))', felder: [{ label: 'm =', soll: m }], tol: 0.011, tipps: ['Steigung des Radius \\(\\frac{y}{x}\\); die Tangente hat den negativen Kehrwert.'], loesung: `\\(m = -\\frac{${nv[0]}}{${nv[1]}} \\approx ${kz(m)}\\)` }),
    ] });
  }
  if (stufe === 'mittel') {
    return folge({ text: 'Bestimme die Gleichung der Tangente \\(t\\colon\\ y = mx + n\\) an den Kreis im Punkt \\(P\\).', tex: [kreisTex(M[0], M[1], r), `P(${P[0]} \\mid ${P[1]})`], grafik: bild(M, r, P, m, n), schritte: [
      zahlSchritt({ id: 'm', titel: 'Steigung', frage: 'Steigung \\(m\\) der Tangente:', felder: [{ label: 'm =', soll: m }], tol: 0.011, tipps: ['Tangente \\(\\perp\\) Radius \\(MP\\): \\(m = -\\frac{x_P - x_M}{y_P - y_M}\\).'], loesung: `\\(m \\approx ${kz(m)}\\)` }),
      zahlSchritt({ id: 'n', titel: 'y-Achsenabschnitt', frage: 'Setze \\(P\\) in \\(y = mx + n\\) ein und berechne \\(n\\).', felder: [{ label: 'n =', soll: n }], tol: 0.011, tipps: ['\\(n = y_P - m \\cdot x_P\\)'], loesung: `\\(n = ${P[1]} - ${kz(m)} \\cdot ${P[0] < 0 ? `(${P[0]})` : P[0]} \\approx ${kz(n)}\\)` }),
    ] });
  }
  // schwer: Punkt außerhalb – Tangentenlänge; Berührpunkt auf Kreis prüfen
  const rr = u, e = r0, PP = [M[0] + sx * e, M[1]], len = v;
  return folge({ text: `Vom Punkt \\(P\\) außerhalb des Kreises wird eine Tangente an \\(k\\) gelegt. Berühre \\(B\\) den Kreis; \\(\\overline{PB}\\) ist die Tangentenstrecke.`, tex: [kreisTex(M[0], M[1], rr), `P(${PP[0]} \\mid ${PP[1]})`], grafik: { ...bild(M, rr, PP, 0, 0), funktionen: [] }, schritte: [
    zahlSchritt({ id: 'd', titel: 'Abstand', frage: 'Wie weit ist \\(P\\) vom Mittelpunkt \\(M\\) entfernt?', felder: [{ label: '|MP| =', soll: e }], tipps: ['Beide Punkte haben dieselbe y-Koordinate: Betrag der Differenz der x-Werte.'], loesung: `\\(|MP| = ${e}\\)` }),
    zahlSchritt({ id: 'l', titel: 'Tangentenlänge', frage: `Berechne \\(|PB|\\). Das Dreieck \\(MBP\\) hat bei \\(B\\) einen rechten Winkel (Tangente \\(\\perp\\) Radius), \\(r = ${rr}\\).`, felder: [{ label: '|PB| =', soll: len }], tol: 0.011, tipps: ['Pythagoras: \\(|PB|^2 = |MP|^2 - r^2\\)'], loesung: `\\(|PB| = \\sqrt{${e}^2 - ${rr}^2} = \\sqrt{${len * len}} = ${len}\\)` }),
    auswahlSchritt({ id: 'a', titel: 'Anzahl', frage: 'Wie viele Tangenten gibt es von \\(P\\) an den Kreis?', optionen: [{ id: '0', text: 'keine' }, { id: '1', text: 'genau eine' }, { id: '2', text: 'genau zwei' }], soll: '2', tipps: ['Von einem Punkt außerhalb des Kreises gibt es zwei Tangenten.'], loesung: 'Zwei Tangenten (symmetrisch zur Geraden \\(MP\\)).' }),
  ] });
}
