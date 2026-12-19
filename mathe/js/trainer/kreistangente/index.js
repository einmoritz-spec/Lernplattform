// Trainer: Tangenten an Kreise im Koordinatensystem

import { FARBEN } from '../../ui/grafik.js';
import { wahl, zufall, artZweig } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Tangenten an Kreise';
export const stufen = ['leicht', 'mittel', 'schwer'];

const vz = (v) => (v < 0 ? `- ${-v}` : `+ ${v}`);
const kz = (v) => String(+v.toFixed(3)).replace('.', ',');
const kk = (v) => (v < 0 ? `(${v})` : `${v}`);
const ohne = (liste, soll) => liste.filter((f) => !f.werte.every((v, i) => Math.abs(v - soll[i]) < 0.02));
const TRIPEL = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 6, 10], [4, 3, 5], [12, 5, 13]];
const qu = (v, a) => (a === 0 ? `${v}^2` : `(${v} ${vz(-a)})^2`);
const kreisTex = (a, b, r) => `k\\colon\\ ${qu('x', a)} + ${qu('y', b)} = ${r * r}`;

function bild(M, r, P, m, n, extra = []) {
  const y = (x) => m * x + n;
  const kreis = Array.from({ length: 121 }, (_, i) => [M[0] + r * Math.cos((i * Math.PI) / 60), M[1] + r * Math.sin((i * Math.PI) / 60)]);
  return { raster: true, funktionen: m === null ? [] : [{ f: y, farbe: FARBEN[1] }], polygone: [{ punkte: kreis, farbe: FARBEN[0], fuellen: false, breite: 2.5 }], punkte: [{ x: M[0], y: M[1], farbe: '#0f172a', r: 4 }, ...(P ? [{ x: P[0], y: P[1], farbe: FARBEN[1], r: 5 }] : []), ...extra], texte: [{ x: M[0] + 0.5, y: M[1] - 0.6, text: 'M', farbe: '#0f172a' }, ...(P ? [{ x: P[0] + 0.5, y: P[1] + 0.5, text: 'P', farbe: FARBEN[1] }] : [])], mitte: { x: M[0], y: M[1] }, einheiten: { x: 4 * r + 6, y: 4 * r + 6 } };
}

export const arten = [
  { id: 'normalform', titel: 'Tangente in Normalenform' },
  { id: 'steigung', titel: 'Tangente als y = mx + n' },
  { id: 'aussen', titel: 'Tangente von außen' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { normalform: 'leicht', steigung: 'mittel', aussen: 'schwer' }, stufe));
  const M = [zufall(-3, 3), zufall(-3, 3)], [u, v, r0] = wahl(TRIPEL), sx = wahl([1, -1]), sy = wahl([1, -1]);
  const r = r0, P = [M[0] + sx * u, M[1] + sy * v];
  const nv = [P[0] - M[0], P[1] - M[1]]; // Normalenvektor der Tangente
  const m = -nv[0] / nv[1], n = P[1] - m * P[0];
  const radSt = `\\frac{${nv[1]}}{${nv[0]}}`;
  const mFalsch = ohne([
    { werte: [nv[1] / nv[0]], hinweis: 'Das ist die Steigung des Radius \\(MP\\). Die Tangente steht senkrecht darauf: negativer Kehrwert.' },
    { werte: [-nv[1] / nv[0]], hinweis: 'Das Vorzeichen stimmt, aber für senkrechte Geraden gilt \\(m_1 \\cdot m_2 = -1\\): Auch Zähler und Nenner müssen vertauscht werden.' },
    { werte: [nv[0] / nv[1]], hinweis: 'Zähler und Nenner sind vertauscht, aber das Vorzeichen fehlt: Für senkrechte Geraden gilt \\(m_1 \\cdot m_2 = -1\\).' },
  ], [m]);
  const mTipp = `Der Radius \\(MP\\) hat die Steigung \\(${radSt}\\). Die Tangente ist dazu senkrecht: \\(m_1 \\cdot m_2 = -1\\).`;
  if (stufe === 'leicht') {
    return folge({ text: 'Der Punkt \\(P\\) liegt auf dem Kreis \\(k\\). Bestimme die Tangente in \\(P\\).', tex: [kreisTex(M[0], M[1], r), `P(${P[0]} \\mid ${P[1]})`], grafik: bild(M, r, P, null, 0), grafikNach: (sid) => (sid === 'm' ? bild(M, r, P, m, n) : null), schritte: [
      zahlSchritt({ id: 'n', titel: 'Berührradius', frage: 'Berechne den Vektor \\(\\overrightarrow{MP}\\). Er steht senkrecht auf der Tangente.', felder: [{ label: 'x =', soll: nv[0] }, { label: 'y =', soll: nv[1] }], tipps: ['\\(\\overrightarrow{MP} = P - M\\)', `Rechne \\(${P[0]} - ${kk(M[0])}\\) und \\(${P[1]} - ${kk(M[1])}\\).`], loesung: `\\(\\overrightarrow{MP} = \\begin{pmatrix} ${nv[0]} \\\\ ${nv[1]} \\end{pmatrix}\\)`, falsch: ohne([
        { werte: [-nv[0], -nv[1]], hinweis: '„Spitze minus Fuß“: \\(\\overrightarrow{MP} = P - M\\), nicht \\(M - P\\).' },
        { werte: [P[0], P[1]], hinweis: 'Das sind die Koordinaten von \\(P\\). Der Berührradius ist der Verbindungsvektor \\(P - M\\).' },
        { werte: [-nv[1], nv[0]], hinweis: 'Das ist ein Richtungsvektor der Tangente. Gesucht ist der Berührradius \\(MP\\), der senkrecht darauf steht.' },
        { werte: [nv[1], -nv[0]], hinweis: 'Das ist ein Richtungsvektor der Tangente. Gesucht ist der Berührradius \\(MP\\), der senkrecht darauf steht.' },
        { werte: [P[0] + M[0], P[1] + M[1]], hinweis: 'Beim Verbindungsvektor wird subtrahiert, nicht addiert: \\(P - M\\).' },
      ], nv) }),
      zahlSchritt({ id: 'm', titel: 'Steigung', frage: 'Welche Steigung \\(m\\) hat die Tangente? (Senkrecht zu \\(\\overrightarrow{MP}\\))', felder: [{ label: 'm =', soll: m }], tol: 0.011, tipps: ['Steigung des Radius \\(\\frac{y}{x}\\); die Tangente hat den negativen Kehrwert.', mTipp], falsch: mFalsch, loesung: `\\(m = -\\frac{${nv[0]}}{${nv[1]}} \\approx ${kz(m)}\\)` }),
    ] });
  }
  if (stufe === 'mittel') {
    return folge({ text: 'Bestimme die Gleichung der Tangente \\(t\\colon\\ y = mx + n\\) an den Kreis im Punkt \\(P\\).', tex: [kreisTex(M[0], M[1], r), `P(${P[0]} \\mid ${P[1]})`], grafik: bild(M, r, P, null, 0), grafikNach: (sid) => (sid === 'n' ? bild(M, r, P, m, n) : null), schritte: [
      zahlSchritt({ id: 'm', titel: 'Steigung', frage: 'Steigung \\(m\\) der Tangente:', felder: [{ label: 'm =', soll: m }], tol: 0.011, tipps: ['Tangente \\(\\perp\\) Radius \\(MP\\): \\(m = -\\frac{x_P - x_M}{y_P - y_M}\\).', mTipp], falsch: mFalsch, loesung: `\\(m \\approx ${kz(m)}\\)` }),
      zahlSchritt({ id: 'n', titel: 'y-Achsenabschnitt', frage: 'Setze \\(P\\) in \\(y = mx + n\\) ein und berechne \\(n\\).', felder: [{ label: 'n =', soll: n }], tol: 0.011, tipps: ['\\(n = y_P - m \\cdot x_P\\)', `\\(${P[1]} = ${kz(m).replace(",", "{,}")} \\cdot ${kk(P[0])} + n\\) – nach \\(n\\) auflösen.`], falsch: ohne([
        { werte: [P[1] + m * P[0]], hinweis: 'Vorzeichenfehler beim Umstellen: aus \\(y_P = m x_P + n\\) folgt \\(n = y_P - m x_P\\).' },
        { werte: [P[1]], hinweis: 'Das ist nur \\(y_P\\). Der Term \\(m \\cdot x_P\\) muss noch abgezogen werden.' },
        { werte: [-m * P[0]], hinweis: 'Das ist nur \\(-m x_P\\). Es fehlt noch \\(y_P\\): \\(n = y_P - m x_P\\).' },
      ], [n]), loesung: `\\(n = ${P[1]} - ${kz(m)} \\cdot ${P[0] < 0 ? `(${P[0]})` : P[0]} \\approx ${kz(n)}\\)` }),
    ] });
  }
  // schwer: Punkt außerhalb – Tangentenlänge; Berührpunkt auf Kreis prüfen
  const rr = u, e = r0, waag = wahl([true, false]), PP = waag ? [M[0] + sx * e, M[1]] : [M[0], M[1] + sy * e], len = v;
  const koord = waag ? 'y' : 'x', pi = waag ? 0 : 1;
  return folge({ text: `Vom Punkt \\(P\\) außerhalb des Kreises wird eine Tangente an \\(k\\) gelegt. Die Tangente berührt den Kreis im Punkt \\(B\\); \\(\\overline{PB}\\) ist die Tangentenstrecke.`, tex: [kreisTex(M[0], M[1], rr), `P(${PP[0]} \\mid ${PP[1]})`], grafik: { ...bild(M, rr, PP, 0, 0), funktionen: [] }, schritte: [
    zahlSchritt({ id: 'd', titel: 'Abstand', frage: 'Wie weit ist \\(P\\) vom Mittelpunkt \\(M\\) entfernt?', felder: [{ label: '|MP| =', soll: e }], tipps: [`Beide Punkte haben dieselbe ${koord}-Koordinate: Betrag der Differenz der ${waag ? 'x' : 'y'}-Werte.`, `\\(|MP| = |${PP[pi]} - ${kk(M[pi])}|\\)`], falsch: ohne([
      { werte: [Math.abs(PP[pi])], hinweis: `Das ist die ${waag ? 'x' : 'y'}-Koordinate von \\(P\\), nicht der Abstand zu \\(M\\). Subtrahiere die ${waag ? 'x' : 'y'}-Koordinate von \\(M\\).` },
      { werte: [e * e], hinweis: 'Das ist das Quadrat des Abstands. Gefragt ist \\(|MP|\\) selbst.' },
      { werte: [Math.abs(PP[pi] + M[pi])], hinweis: `Der Abstand ist der Betrag der Differenz der ${waag ? 'x' : 'y'}-Werte, nicht ihrer Summe.` },
    ], [e]), loesung: `\\(|MP| = ${e}\\)` }),
    zahlSchritt({ id: 'l', titel: 'Tangentenlänge', frage: `Berechne \\(|PB|\\). Das Dreieck \\(MBP\\) hat bei \\(B\\) einen rechten Winkel (Tangente \\(\\perp\\) Radius), \\(r = ${rr}\\).`, felder: [{ label: '|PB| =', soll: len }], tol: 0.011, tipps: ['Pythagoras: \\(|PB|^2 = |MP|^2 - r^2\\)', `Die Hypotenuse ist \\(MP\\) (gegenüber dem rechten Winkel bei \\(B\\)): \\(|PB|^2 = ${e}^2 - ${rr}^2\\). Danach die Wurzel ziehen.`], falsch: ohne([
      { werte: [e - rr], hinweis: 'Abstand minus Radius ist die Länge der Strecke von \\(P\\) zum Kreis auf der Geraden \\(MP\\), nicht die Tangentenstrecke. Nutze den Satz des Pythagoras.' },
      { werte: [Math.sqrt(e * e + rr * rr)], hinweis: '\\(|MP|\\) ist die Hypotenuse, also \\(|PB|^2 = |MP|^2 - r^2\\) (Minus, nicht Plus).' },
      { werte: [e * e - rr * rr], hinweis: 'Das ist \\(|PB|^2\\). Noch die Wurzel ziehen.' },
      { werte: [rr], hinweis: 'Das ist der Radius. Gesucht ist die Tangentenstrecke \\(PB\\) – eine Kathete im Dreieck \\(MBP\\).' },
      { werte: [e], hinweis: 'Das ist \\(|MP|\\), die Hypotenuse. Die Tangentenstrecke \\(PB\\) ist eine Kathete.' },
    ], [len]), loesung: `\\(|PB| = \\sqrt{${e}^2 - ${rr}^2} = \\sqrt{${len * len}} = ${len}\\)` }),
    auswahlSchritt({ id: 'a', titel: 'Anzahl', frage: 'Wie viele Tangenten gibt es von \\(P\\) an den Kreis?', optionen: [{ id: '0', text: 'keine' }, { id: '1', text: 'genau eine' }, { id: '2', text: 'genau zwei' }], soll: '2', tipps: ['Von einem Punkt außerhalb des Kreises gibt es zwei Tangenten.', `Vergleiche \\(|MP| = ${e}\\) mit \\(r = ${rr}\\): Liegt \\(P\\) innerhalb, auf oder außerhalb des Kreises?`], hinweise: { 0: 'Keine Tangente gäbe es nur, wenn \\(P\\) innerhalb des Kreises läge. Hier ist \\(|MP|\\) größer als \\(r\\).', 1: 'Genau eine Tangente gibt es nur, wenn \\(P\\) auf dem Kreis liegt (\\(|MP| = r\\)). Hier liegt \\(P\\) außerhalb.' }, loesung: 'Zwei Tangenten (symmetrisch zur Geraden \\(MP\\)).' }),
  ] });
}
