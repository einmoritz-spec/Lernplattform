// Trainer: Abbildungen – Achsenspiegelung, Verschiebung, Drehung, Punktspiegelung

import { FARBEN } from '../../ui/grafik.js';
import { wahl, zufall, nichtNull } from '../gemeinsam.js';
import { folge, zahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Abbildungen im Koordinatensystem';
export const stufen = ['leicht', 'mittel', 'schwer'];

const m = (v) => String(v).replace('-', '−');
const P = (n, p) => `${n}(${m(p[0])} \\mid ${m(p[1])})`;
const N = 'ABC';

// Dreieck(e) und Hilfslinien/Zentrum
function bild(orig, img = null, { linie = null, zentrum = null, teil = null } = {}) {
  const alle = [...orig, ...(img || []), ...(teil || []).map((t) => t[1]), ...(zentrum ? [zentrum] : [])];
  const max = Math.max(6, ...alle.flatMap((p) => p.map(Math.abs)));
  const poly = (pts, f) => ({ punkte: [...pts, pts[0]], farbe: f, fuellen: true, breite: 2.5 });
  const pkt = (pts, f, strich) => pts.map(([x, y], i) => ({ x, y, farbe: f, r: 4, label: N[i] + strich }));
  return { funktionen: [], polygone: [...(linie ? [{ punkte: linie, farbe: FARBEN[2], fuellen: false, breite: 2.5 }] : []), poly(orig, FARBEN[0]), ...(img ? [poly(img, FARBEN[1])] : [])],
    punkte: [...pkt(orig, FARBEN[0], ''), ...(img ? pkt(img, FARBEN[1], '′') : []), ...(teil || []).map(([n, [x, y]]) => ({ x, y, farbe: FARBEN[1], r: 4, label: n })), ...(zentrum ? [{ x: zentrum[0], y: zentrum[1], farbe: FARBEN[5], r: 4, label: 'Z' }] : [])],
    mitte: { x: 0, y: 0 }, einheiten: { x: 2 * max + 3, y: 2 * max + 3 } };
}
const dreieck = () => { const a = [zufall(1, 3), zufall(1, 3)]; return [a, [a[0] + zufall(2, 4), a[1] + zufall(0, 1)], [a[0] + zufall(0, 2), a[1] + zufall(2, 4)]]; };
const text = (T) => T.map((p, i) => `\\(${P(N[i], p)}\\)`).join(', ');
const punktSchritt = (i, soll, tipps, falsch = []) => zahlSchritt({ id: N[i], titel: `Bildpunkt ${N[i]}'`, frage: `Gib die Koordinaten von \\(${N[i]}'\\) an.`, felder: [{ label: 'x =', soll: soll[0] }, { label: 'y =', soll: soll[1] }], tipps, loesung: `\\(${P(`${N[i]}'`, soll)}\\)`, falsch: falsch.map(([w, hinweis]) => ({ werte: w, hinweis })) });

// Standardaufgabe: die ersten n Ecken abbilden; das Bilddreieck erscheint am Ende
function abbilde({ satz, T = dreieck(), fn, anzahl = 3, tipps, opt = {}, falsch = () => [] }) {
  const img = T.map(fn);
  return folge({ text: `${satz} Die Ecken sind ${text(T)}.`, grafik: bild(T, null, opt), grafikNach: (id) => (id === N[anzahl - 1] ? bild(T, img, opt) : null),
    schritte: Array.from({ length: anzahl }, (_, i) => punktSchritt(i, img[i], tipps, falsch(T[i]))) });
}
const richtung = ([x, y]) => `${Math.abs(x)} nach ${x > 0 ? 'rechts' : 'links'} und ${Math.abs(y)} nach ${y > 0 ? 'oben' : 'unten'}`;

function verschieben(stufe) {
  if (stufe === 'leicht') {
    const v = [zufall(1, 5), zufall(1, 4)];
    return abbilde({ satz: `Verschiebe das Dreieck \\(ABC\\) um ${richtung(v)}.`, fn: (p) => [p[0] + v[0], p[1] + v[1]], anzahl: 2, tipps: ['Gehe von jeder Ecke aus denselben Weg.', 'Nach rechts ändert sich x, nach oben ändert sich y.'] });
  }
  if (stufe === 'mittel') {
    const v = [-zufall(2, 8), wahl([-1, 1]) * zufall(2, 6)];
    return abbilde({ satz: `Verschiebe das Dreieck \\(ABC\\) mit dem Verschiebungsvektor \\(\\begin{pmatrix} ${v[0]} \\\\ ${v[1]} \\end{pmatrix}\\).`, fn: (p) => [p[0] + v[0], p[1] + v[1]],
      tipps: ['Die obere Zahl gibt an, wie weit es nach rechts (negativ: links) geht, die untere nach oben (negativ: unten).', 'Addiere die obere Zahl zu x und die untere zu y.'], falsch: (p) => [[[p[0] - v[0], p[1] - v[1]], 'Du hast in die Gegenrichtung verschoben.']] });
  }
  const T = dreieck(), v = [wahl([-1, 1]) * zufall(2, 6), -zufall(2, 7)], img = T.map((p) => [p[0] + v[0], p[1] + v[1]]);
  const vorher = bild(T, null, { teil: [['A′', img[0]]] });
  return folge({ text: `Das Dreieck \\(ABC\\) mit ${text(T)} wird so verschoben, dass \\(A\\) auf \\(${P("A'", img[0])}\\) landet.`, grafik: vorher, grafikNach: (id) => (id === 'C' ? bild(T, img) : null), schritte: [
    zahlSchritt({ id: 'v', titel: 'Verschiebung bestimmen', frage: 'Wie weit wird nach rechts und nach oben verschoben? Links und unten zählen negativ.', felder: [{ label: '\\text{rechts} =', soll: v[0] }, { label: '\\text{oben} =', soll: v[1] }], tipps: ['Vergleiche A mit A′.', 'Rechne „Koordinate von A′ minus Koordinate von A“.'], loesung: `\\(${v[0]}\\) nach rechts, \\(${v[1]}\\) nach oben`, falsch: [{ werte: [-v[0], -v[1]], hinweis: 'Die Verschiebung geht von A nach A′, nicht umgekehrt.' }] }),
    punktSchritt(1, img[1], ['B wird genauso verschoben wie A.']),
    punktSchritt(2, img[2], ['C wird genauso verschoben wie A.']),
  ] });
}

function spiegeln(stufe) {
  const x = Math.random() < 0.5;
  if (stufe === 'leicht') {
    return abbilde({ satz: `Spiegle das Dreieck \\(ABC\\) an der \\(${x ? 'x' : 'y'}\\)-Achse.`, fn: x ? (p) => [p[0], -p[1]] : (p) => [-p[0], p[1]], anzahl: 2, opt: { linie: x ? [[-30, 0], [30, 0]] : [[0, -30], [0, 30]] },
      tipps: ['Der Bildpunkt liegt genauso weit von der Achse entfernt, nur auf der anderen Seite.', x ? 'An der x-Achse ändert sich nur das Vorzeichen von y.' : 'An der y-Achse ändert sich nur das Vorzeichen von x.'], falsch: (p) => [[x ? [-p[0], p[1]] : [p[0], -p[1]], 'Das ist die Spiegelung an der anderen Achse.']] });
  }
  if (stufe === 'mittel') {
    const k = wahl([-2, -1]);
    return abbilde({ satz: `Spiegle das Dreieck \\(ABC\\) an der Geraden \\(${x ? 'y' : 'x'} = ${k}\\) (grün).`, fn: x ? (p) => [p[0], 2 * k - p[1]] : (p) => [2 * k - p[0], p[1]], opt: { linie: x ? [[-30, k], [30, k]] : [[k, -30], [k, 30]] },
      tipps: ['Zähle den Abstand jedes Punktes zur grünen Geraden.', 'Gehe von der Geraden aus noch einmal genauso weit.'], falsch: (p) => [[x ? [p[0], -p[1]] : [-p[0], p[1]], 'Gespiegelt wird an der grünen Geraden, nicht an der Achse.']] });
  }
  const T = dreieck(), a = T.map((p) => [p[0], -p[1]]), b = a.map((p) => [-p[0], p[1]]);
  const linie = [[-30, 0], [30, 0]];
  return folge({ text: `Das Dreieck \\(ABC\\) mit ${text(T)} wird zuerst an der \\(x\\)-Achse und das Bild dann an der \\(y\\)-Achse gespiegelt. Die Endpunkte heißen \\(A''\\), \\(B''\\), \\(C''\\).`, grafik: bild(T, null, { linie }), grafikNach: (id) => (id === 'w' ? bild(T, b) : null), schritte: [
    ...[0, 1].map((i) => zahlSchritt({ id: N[i], titel: `Punkt ${N[i]}''`, frage: `Gib die Koordinaten von \\(${N[i]}''\\) an.`, felder: [{ label: 'x =', soll: b[i][0] }, { label: 'y =', soll: b[i][1] }], tipps: ['Spiegle in zwei Schritten.', 'Erst ändert sich das Vorzeichen von y, dann das von x.'], loesung: `\\(${N[i]}' ${P('', a[i])},\\ ${P(`${N[i]}''`, b[i])}\\)`, falsch: [{ werte: a[i], hinweis: 'Das ist erst die erste Spiegelung.' }] })),
    zahlSchritt({ id: 'w', titel: 'Eine Abbildung für zwei', frage: 'Beide Spiegelungen zusammen wirken wie eine Drehung um den Ursprung. Um wie viel Grad?', felder: [{ label: '\\alpha =', soll: 180, nach: '^\\circ' }], tipps: ['Vergleiche A mit A″: Wo liegt der Ursprung?'], loesung: `\\(180^\\circ\\) (Punktspiegelung am Ursprung)` }),
  ] });
}

function drehen(stufe) {
  if (stufe === 'leicht') return abbilde({ satz: 'Spiegle das Dreieck \\(ABC\\) am Ursprung \\(O\\) (Drehung um \\(180^\\circ\\)).', fn: (p) => [-p[0], -p[1]], anzahl: 2, tipps: ['Verbinde jede Ecke mit O und verlängere um dieselbe Länge.', 'Beide Vorzeichen ändern sich.'] });
  if (stufe === 'mittel') {
    const w = wahl([90, 270]);
    const fn = w === 90 ? (p) => [-p[1], p[0]] : (p) => [p[1], -p[0]];
    return abbilde({ satz: `Drehe das Dreieck \\(ABC\\) um den Ursprung um \\(${w}^\\circ\\) gegen den Uhrzeigersinn.`, fn, tipps: ['Das Dreieck wandert ' + (w === 90 ? 'einen Quadranten' : 'drei Quadranten') + ' weiter.', w === 90 ? 'Regel: \\((x \\mid y) \\to (-y \\mid x)\\)' : 'Regel: \\((x \\mid y) \\to (y \\mid -x)\\)'], falsch: (p) => [[w === 90 ? [p[1], -p[0]] : [-p[1], p[0]], 'Du hast in die falsche Richtung gedreht.']] });
  }
  const Z = [nichtNull(-2, 2), nichtNull(-2, 1)], fn = (p) => [2 * Z[0] - p[0], 2 * Z[1] - p[1]];
  return abbilde({ satz: `Spiegle das Dreieck \\(ABC\\) am Punkt \\(${P('Z', Z)}\\).`, fn, opt: { zentrum: Z }, tipps: ['Gehe von der Ecke zu Z und dann denselben Weg noch einmal.', 'Z ist die Mitte zwischen Punkt und Bildpunkt.'], falsch: (p) => [[[-p[0], -p[1]], 'Gespiegelt wird an Z, nicht am Ursprung.']] });
}

const GEN = { verschieben, spiegeln, drehen };
export const arten = [
  { id: 'verschieben', titel: 'Verschieben' },
  { id: 'spiegeln', titel: 'Achsenspiegelung' },
  { id: 'drehen', titel: 'Drehen und Punktspiegelung' },
];
export function neueAufgabe(stufe, art) {
  const id = GEN[art] ? art : wahl(arten).id;
  return GEN[id](stufe);
}
