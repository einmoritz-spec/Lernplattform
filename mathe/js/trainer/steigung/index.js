// Trainer: Steigung am Graphen ablesen und aus Punkten berechnen
import { wahl, zufall, nichtNull } from '../gemeinsam.js';
import { folge, zahlSchritt } from '../funktionsklassen/gemeinsam.js';
import { Bruch } from '../../core/bruch.js';
import { FARBEN } from '../../ui/grafik.js';
import { steigungAufgabe } from '../lineare-funktionen/index.js';

export const titel = 'Steigung ablesen';
export const stufen = ['leicht', 'mittel', 'schwer'];

export const arten = [
  { id: 'ablesen', titel: 'Am Graphen ablesen' },
  { id: 'rechnen', titel: 'Aus zwei Punkten berechnen' },
];

const zs = (o) => zahlSchritt({ tol: 6e-5, ...o });
const kl = (v) => (v < 0 ? `(${v})` : String(v));
const pt = (n, x, y) => `${n}(${x} \\mid ${y})`;
const T = (z, n = 1) => new Bruch(z, n).tex();

// Skizze mit Punkten; die Gerade erscheint erst nach dem letzten Schritt
function mitGrafik(aufgabe, m, n, punkte, letzte) {
  const xs = punkte.map((p) => p.x), ys = punkte.map((p) => p.y);
  const w = (l) => Math.max(10, (Math.max(...l) - Math.min(...l)) * 1.5);
  const g = { punkte: punkte.map((p) => ({ ...p, farbe: FARBEN[5] })), mitte: { x: (Math.min(...xs) + Math.max(...xs)) / 2, y: (Math.min(...ys) + Math.max(...ys)) / 2 }, einheiten: { x: w(xs), y: w(ys) } };
  aufgabe.grafik = { ...g, funktionen: [] };
  aufgabe.nachSchritt = (sid) => (sid === letzte ? { ...g, funktionen: [{ f: (x) => m * x + n, farbe: FARBEN[0] }] } : null);
  return aufgabe;
}

function rechnen(stufe) {
  if (stufe !== 'schwer') {
    let x1, y1, dx, dy;
    if (stufe === 'leicht') { x1 = zufall(0, 4); y1 = zufall(0, 4); dx = zufall(1, 4); dy = dx * zufall(1, 3) * wahl([1, 1, -1]); } else {
      do { x1 = zufall(-6, 2); y1 = zufall(-6, 6); dx = zufall(2, 6); dy = nichtNull(-8, 8); } while (dy % dx === 0 || (x1 >= 0 && y1 >= 0));
    }
    const x2 = x1 + dx, y2 = y1 + dy, m = dy / dx;
    const a = folge({ text: 'Berechne die Steigung der Geraden durch \\(P\\) und \\(Q\\).', tex: `${pt('P', x1, y1)},\\qquad ${pt('Q', x2, y2)}`, schritte: [
      zs({ id: 'd', titel: 'Differenzen', frage: 'Bestimme \\(\\Delta x = x_Q - x_P\\) und \\(\\Delta y = y_Q - y_P\\).', felder: [{ label: '\\Delta x =', soll: dx }, { label: '\\Delta y =', soll: dy }], tipps: ['Rechne beide Male „Koordinate von \\(Q\\) minus Koordinate von \\(P\\)“.'], loesung: `\\(\\Delta x = ${x2} - ${kl(x1)} = ${dx}\\), \\(\\Delta y = ${y2} - ${kl(y1)} = ${dy}\\)`, falsch: [{ werte: [-dx, dy], hinweis: 'Ziehe bei \\(x\\) und \\(y\\) in derselben Reihenfolge ab.' }, { werte: [dx, -dy], hinweis: 'Ziehe bei \\(x\\) und \\(y\\) in derselben Reihenfolge ab.' }] }),
      zs({ id: 'm', titel: 'Steigung', frage: `Wie groß ist die Steigung \\(m\\)?${Number.isInteger(m) ? '' : ' Gib einen Bruch ein.'}`, felder: [{ label: 'm =', soll: m }], tipps: ['\\(m = \\frac{\\Delta y}{\\Delta x}\\)'], loesung: `\\(m = \\frac{${dy}}{${dx}}${Number.isInteger(m) || T(dy, dx) !== `\\frac{${dy}}{${dx}}` ? ` = ${T(dy, dx)}` : ''}\\)`, falsch: [{ werte: [dx / dy], hinweis: 'Umgekehrt: \\(\\Delta y\\) steht im Zähler.' }] }),
    ] });
    return mitGrafik(a, m, y1 - m * x1, [{ x: x1, y: y1, label: 'P' }, { x: x2, y: y2, label: 'Q' }], 'm');
  }
  // schwer: Steigung bekannt, fehlende Koordinaten gesucht
  const q = wahl([2, 3, 4, 5]);
  let p; do p = nichtNull(-5, 5); while (p % q === 0);
  const m = p / q, x1 = zufall(-4, 3), y1 = zufall(-4, 4);
  const i = wahl([1, 2]), j = wahl([-1, -2, 3]);
  const x2 = x1 + i * q, y2 = y1 + i * p, x3 = x1 + j * q, y3 = y1 + j * p;
  const a = folge({ text: `Eine Gerade mit der Steigung \\(m = ${T(p, q)}\\) geht durch \\(${pt('P', x1, y1)}\\). Die Punkte \\(Q\\) und \\(R\\) liegen auch auf ihr.`, tex: `Q(${x2} \\mid y_Q),\\qquad R(x_R \\mid ${y3})`, schritte: [
    zs({ id: 'y', titel: 'Fehlende y-Koordinate', frage: 'Bestimme \\(y_Q\\).', felder: [{ label: 'y_Q =', soll: y2 }], tipps: [`Wie weit geht es von \\(P\\) nach rechts bis \\(x = ${x2}\\)?`, '\\(\\Delta y = m \\cdot \\Delta x\\)'], loesung: `\\(y_Q = ${y1} + (${T(p, q)}) \\cdot ${x2 - x1} = ${y2}\\)` }),
    zs({ id: 'x', titel: 'Fehlende x-Koordinate', frage: 'Bestimme \\(x_R\\).', felder: [{ label: 'x_R =', soll: x3 }], tipps: [`Von \\(P\\) zu \\(R\\) ändert sich \\(y\\) um \\(${y3 - y1}\\).`, '\\(\\Delta x = \\Delta y : m\\)'], loesung: `\\(\\Delta x = ${y3 - y1} : (${T(p, q)}) = ${x3 - x1}\\), also \\(x_R = ${x1} + ${kl(x3 - x1)} = ${x3}\\)` }),
  ] });
  return mitGrafik(a, m, y1 - m * x1, [{ x: x1, y: y1, label: 'P' }], 'x');
}

export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(arten).id;
  if (art === 'rechnen') return rechnen(stufe);
  return steigungAufgabe(stufe);
}
