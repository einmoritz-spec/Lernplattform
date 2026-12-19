// Trainer: Abbildungen – Achsenspiegelung, Verschiebung, Drehung, Punktspiegelung

import { FARBEN } from '../../ui/grafik.js';
import { wahl, zufall, nichtNull, artZweig } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Abbildungen im Koordinatensystem';
export const stufen = ['leicht', 'mittel', 'schwer'];

const m = (v) => String(v).replace('-', '−');
const P = (n, p) => `${n}(${m(p[0])} \\mid ${m(p[1])})`;

function bild(orig, img, ln) {
  const alle = [...orig, ...(img || [])], xs = alle.map((p) => p[0]), ys = alle.map((p) => p[1]);
  const sp = Math.max(...xs, 6) - Math.min(...xs, -6), hp = Math.max(...ys, 6) - Math.min(...ys, -6);
  const poly = (pts, f) => ({ punkte: [...pts, pts[0]], farbe: f, fuellen: true, breite: 2.5 });
  return { funktionen: [], polygone: [poly(orig, FARBEN[0]), ...(img ? [poly(img, FARBEN[1])] : []), ...(ln ? [{ punkte: ln, farbe: '#16a34a', fuellen: false, breite: 2.5 }] : [])],
    texte: [...orig.map((p, i) => ({ x: p[0] + 0.3, y: p[1] + 0.5, text: 'ABC'[i], farbe: FARBEN[0] })), ...(img || []).map((p, i) => ({ x: p[0] + 0.3, y: p[1] + 0.5, text: `${'ABC'[i]}'`, farbe: FARBEN[1] }))],
    punkte: [...orig.map(([x, y]) => ({ x, y, farbe: FARBEN[0], r: 4 })), ...(img || []).map(([x, y]) => ({ x, y, farbe: FARBEN[1], r: 4 }))],
    mitte: { x: 0, y: 0 }, einheiten: { x: Math.max(14, sp + 4), y: Math.max(14, hp + 4) } };
}
const dreieck = () => { const a = [zufall(1, 4), zufall(1, 4)]; return [a, [a[0] + zufall(2, 4), a[1] + zufall(0, 1)], [a[0] + zufall(0, 2), a[1] + zufall(2, 4)]]; };

function neueAufgabeStufe(stufe) {
  const T = dreieck();
  const aufgabe = (text, tex, fn, ln, hinw, nameT) => {
    const img = T.map(fn);
    const a = folge({ text, tex, grafik: bild(T, null, ln), schritte: ['A', 'B'].map((n, i) => zahlSchritt({ id: n, titel: `Bildpunkt ${n}'`, frage: `Gib die Koordinaten von \\(${n}'\\) an.`, felder: [{ label: 'x =', soll: img[i][0] }, { label: 'y =', soll: img[i][1] }], tipps: [hinw], loesung: `\\(${P(`${n}'`, img[i])}\\)` })) });
    let n = 0; a.nachSchritt = () => { n++; return bild(T, n >= 2 ? img : null, ln); };
    return a;
  };
  if (stufe === 'leicht') {
    const v = [nichtNull(-5, 5), nichtNull(-5, 5)];
    return aufgabe(`Das Dreieck \\(ABC\\) wird um den Vektor \\(\\begin{pmatrix} ${v[0]} \\\\ ${v[1]} \\end{pmatrix}\\) verschoben.`, T.map((p, i) => P('ABC'[i], p)).join(',\\ '), (p) => [p[0] + v[0], p[1] + v[1]], null, 'Zu jedem Punkt die Verschiebung addieren: \\(x + v_1\\), \\(y + v_2\\).');
  }
  if (stufe === 'mittel') {
    const ax = Math.random() < 0.5;
    return aufgabe(`Das Dreieck \\(ABC\\) wird an der ${ax ? 'x' : 'y'}-Achse gespiegelt.`, T.map((p, i) => P('ABC'[i], p)).join(',\\ '), ax ? (p) => [p[0], -p[1]] : (p) => [-p[0], p[1]], ax ? [[-12, 0], [12, 0]] : [[0, -12], [0, 12]], ax ? 'Spiegelung an der x-Achse: Das Vorzeichen der y-Koordinate dreht sich.' : 'Spiegelung an der y-Achse: Das Vorzeichen der x-Koordinate dreht sich.');
  }
  const art = wahl(['punkt', 'dreh']);
  if (art === 'punkt') return aufgabe('Das Dreieck \\(ABC\\) wird am Ursprung \\(O(0 \\mid 0)\\) punktgespiegelt.', T.map((p, i) => P('ABC'[i], p)).join(',\\ '), (p) => [-p[0], -p[1]], null, 'Punktspiegelung am Ursprung: beide Vorzeichen drehen sich.');
  return aufgabe('Das Dreieck \\(ABC\\) wird um den Ursprung \\(O\\) um \\(90^\\circ\\) gegen den Uhrzeigersinn gedreht.', T.map((p, i) => P('ABC'[i], p)).join(',\\ '), (p) => [-p[1], p[0]], null, 'Drehung um \\(90^\\circ\\) gegen den Uhrzeigersinn: \\((x \\mid y) \\to (-y \\mid x)\\).');
}

// Aufgabenarten: jede Art entspricht einem Aufgabentyp (bisher über die Stufe gewählt)
export const arten = [
  { id: 'verschieben', titel: 'Verschieben' },
  { id: 'spiegeln', titel: 'Achsenspiegelung' },
  { id: 'drehen', titel: 'Drehen und Punktspiegelung' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { verschieben: 'leicht', spiegeln: 'mittel', drehen: 'schwer' }, stufe));
  return neueAufgabeStufe(stufe);
}
