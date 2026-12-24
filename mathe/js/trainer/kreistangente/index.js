// Trainer: Tangenten an Kreise im Koordinatensystem

import { FARBEN } from '../../ui/grafik.js';
import { wahl, zufall } from '../gemeinsam.js';
import * as H from '../vektoren/hilfe.js';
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
const fz = (v) => kz(v).replace(',', '{,}');
const linear = (u, v) => H.linear([u, v]);
const frac = (p, q) => H.bruch(p, q);
const zufallsPunkt = (M) => {
  const [u, v, r] = wahl(TRIPEL), sx = wahl([1, -1]), sy = wahl([1, -1]);
  return { r, P: [M[0] + sx * u, M[1] + sy * v] };
};
const radiusVektor = (M, P, nv) => zahlSchritt({ id: 'n', titel: 'Berührradius', frage: 'Berechne den Vektor \\(\\overrightarrow{MP}\\). Er steht senkrecht auf der Tangente.', felder: [{ label: 'x =', soll: nv[0] }, { label: 'y =', soll: nv[1] }], tipps: ['\\(\\overrightarrow{MP} = P - M\\)', `Rechne \\(${P[0]} - ${kk(M[0])}\\) und \\(${P[1]} - ${kk(M[1])}\\).`], loesung: `\\(\\overrightarrow{MP} = \\begin{pmatrix} ${nv[0]} \\\\ ${nv[1]} \\end{pmatrix}\\)`, falsch: ohne([
  { werte: [-nv[0], -nv[1]], hinweis: '„Spitze minus Fuß“: \\(\\overrightarrow{MP} = P - M\\).' },
  { werte: P, hinweis: 'Das sind die Koordinaten von \\(P\\). Gesucht ist der Verbindungsvektor \\(P - M\\).' },
  { werte: [-nv[1], nv[0]], hinweis: 'Das ist ein Richtungsvektor der Tangente. Gesucht ist der Berührradius.' },
], nv) });
// Tangente u x + v y = c, jedes Vielfache zählt
const tangentenSchritt = (nv, P) => {
  const c = nv[0] * P[0] + nv[1] * P[1], soll = [nv[0], nv[1], c];
  return H.frei({ id: 'g', titel: 'Tangentengleichung', frage: 'Stelle die Tangente in der Form \\(ax + by = c\\) auf.', felder: ['a', 'b', 'c'].map((x, i) => ({ label: `${x} =`, soll: soll[i] })),
    pruefe: (w) => (H.parallel(w, soll) && !H.nullv(w) ? true : H.parallel(w.slice(0, 2), nv) ? 'Die linke Seite passt. Setze \\(P\\) ein, um die rechte Seite zu bestimmen.' : null),
    tipps: ['\\(\\overrightarrow{MP}\\) ist ein Normalenvektor der Tangente: seine Koordinaten sind \\(a\\) und \\(b\\).', `\\(${linear(nv[0], nv[1])} = c\\). Setze \\(P(${P[0]} \\mid ${P[1]})\\) ein.`], loesung: `\\(t\\colon\\ ${linear(nv[0], nv[1])} = ${c}\\) (auch Vielfache sind richtig)` });
};

function normalform(stufe) {
  const M = stufe === 'leicht' ? [0, 0] : [zufall(-3, 3) || 2, zufall(-3, 3)];
  const { r, P } = zufallsPunkt(M), nv = [P[0] - M[0], P[1] - M[1]];
  const m = -nv[0] / nv[1], n = P[1] - m * P[0];
  const schwer = stufe === 'schwer';
  const schritte = [radiusVektor(M, P, nv), tangentenSchritt(nv, P)];
  if (schwer) {
    const oben = nv[1] > 0;
    schritte.unshift(zahlSchritt({ id: 'y', titel: 'Fehlende Koordinate', frage: `\\(P\\) liegt ${oben ? 'oberhalb' : 'unterhalb'} von \\(M\\). Bestimme \\(y_P\\).`, felder: [{ label: 'y_P =', soll: P[1] }], tipps: ['Setze \\(x_P\\) in die Kreisgleichung ein.', `\\((y - ${kk(M[1])})^2 = ${r * r} - ${nv[0] * nv[0]}\\)`], loesung: `\\((y_P - ${kk(M[1])})^2 = ${nv[1] * nv[1]} \\Rightarrow y_P = ${P[1]}\\)`, falsch: ohne([{ werte: [2 * M[1] - P[1]], hinweis: 'Das ist die andere Lösung. Achte auf die Lage von \\(P\\).' }], [P[1]]) }));
  }
  return folge({ text: 'Der Punkt \\(P\\) liegt auf dem Kreis \\(k\\). Bestimme die Tangente in \\(P\\).', tex: [kreisTex(M[0], M[1], r), `P(${P[0]} \\mid ${schwer ? 'y_P' : P[1]})`], grafik: bild(M, r, schwer ? null : P, null, 0), grafikNach: (sid) => (sid === 'g' ? bild(M, r, P, m, n) : null), schritte });
}

function steigung(stufe) {
  if (stufe === 'schwer') return paralleleTangenten();
  const M = stufe === 'leicht' ? [0, 0] : [zufall(-3, 3) || -2, zufall(-3, 3)];
  const { r, P } = zufallsPunkt(M), nv = [P[0] - M[0], P[1] - M[1]];
  const m = -nv[0] / nv[1], n = P[1] - m * P[0];
  const mF = ohne([
    { werte: [nv[1] / nv[0]], hinweis: 'Das ist die Steigung des Radius. Die Tangente steht senkrecht darauf.' },
    { werte: [nv[0] / nv[1]], hinweis: 'Das Vorzeichen fehlt: \\(m_1 \\cdot m_2 = -1\\).' },
    { werte: [-nv[1] / nv[0]], hinweis: 'Auch Zähler und Nenner müssen vertauscht werden.' },
  ], [m]);
  return folge({ text: 'Bestimme die Gleichung der Tangente \\(t\\colon\\ y = mx + n\\) an den Kreis im Punkt \\(P\\).', tex: [kreisTex(M[0], M[1], r), `P(${P[0]} \\mid ${P[1]})`], grafik: bild(M, r, P, null, 0), grafikNach: (sid) => (sid === 'n' ? bild(M, r, P, m, n) : null), schritte: [
    zahlSchritt({ id: 'm', titel: 'Steigung', frage: 'Welche Steigung \\(m\\) hat die Tangente? Gib einen Bruch an oder runde auf zwei Nachkommastellen.', felder: [{ label: 'm =', soll: m }], tipps: ['Die Tangente steht senkrecht auf dem Radius \\(MP\\).', `\\(MP\\) hat die Steigung \\(${frac(nv[1], nv[0])}\\). Bilde den negativen Kehrwert.`], falsch: mF, loesung: `\\(m = ${frac(-nv[0], nv[1])}\\)` }),
    zahlSchritt({ id: 'n', titel: 'y-Achsenabschnitt', frage: 'Berechne \\(n\\) mit dem genauen Wert von \\(m\\). Gib einen Bruch an oder runde auf zwei Nachkommastellen.', felder: [{ label: 'n =', soll: n }], tipps: ['\\(P\\) liegt auf der Tangente: \\(n = y_P - m \\cdot x_P\\).', `\\(n = ${P[1]} - \\left(${frac(-nv[0], nv[1])}\\right) \\cdot ${kk(P[0])}\\)`], falsch: ohne([{ werte: [P[1] + m * P[0]], hinweis: 'Vorzeichenfehler: \\(n = y_P - m x_P\\).' }], [n]), loesung: `\\(n = ${P[1]} - \\left(${frac(-nv[0], nv[1])}\\right) \\cdot ${kk(P[0])} = ${frac(P[1] * nv[1] + nv[0] * P[0], nv[1])}\\)` }),
  ] });
}

// Tangenten mit vorgegebener Steigung
function paralleleTangenten() {
  const [p, q, w] = wahl([[3, 4, 5], [4, 3, 5], [12, 5, 13], [5, 12, 13]]), s = wahl([1, -1]);
  const m = (s * p) / q, k = wahl([1, 1, 2]), r = q * k;
  const M = [zufall(-2, 2), zufall(-3, 3)];
  const n0 = M[1] - m * M[0], h = w * k; // Abstand r in y-Richtung: r · √(1 + m²)
  const soll = [n0 + h, n0 - h];
  return folge({ text: `Bestimme die beiden Tangenten an den Kreis mit der Steigung \\(m = ${frac(s * p, q)}\\).`, tex: kreisTex(M[0], M[1], r), grafik: bild(M, r, null, null, 0),
    grafikNach: (sid) => (sid === 'n' ? { ...bild(M, r, null, m, soll[0]), funktionen: soll.map((n) => ({ f: (x) => m * x + n, farbe: FARBEN[1] })) } : null), schritte: [
      zahlSchritt({ id: 'w', titel: 'Faktor', frage: 'Der Abstand der Geraden \\(y = mx + n\\) von \\(M\\) ist \\(\\frac{|m x_M - y_M + n|}{\\sqrt{m^2 + 1}}\\). Berechne \\(\\sqrt{m^2 + 1}\\) als Bruch oder auf zwei Nachkommastellen.', felder: [{ label: '\\sqrt{m^2+1} =', soll: w / q }], tipps: ['Quadriere \\(m\\), addiere 1 und ziehe die Wurzel.', `\\(\\sqrt{\\frac{${p * p}}{${q * q}} + 1}\\)`], loesung: `\\(\\sqrt{m^2 + 1} = ${frac(w, q)}\\)` }),
      H.zweiZahlen({ id: 'n', titel: 'Achsenabschnitte', frage: 'Die Tangenten haben von \\(M\\) den Abstand \\(r\\). Gib beide Werte für \\(n\\) an (Bruch oder zwei Nachkommastellen).', namen: ['n_1', 'n_2'], soll, tipps: [`Setze den Abstand gleich \\(r = ${r}\\).`, `\\(|${frac(s * p, q)} \\cdot ${kk(M[0])} - ${kk(M[1])} + n| = ${r} \\cdot ${frac(w, q)} = ${h}\\)`], loesung: `\\(n_1 = ${frac(Math.round(soll[0] * q), q)},\\ n_2 = ${frac(Math.round(soll[1] * q), q)}\\)` }),
    ] });
}

function aussen(stufe) {
  const M = [zufall(-3, 3), zufall(-3, 3)];
  const pyth = (e, r) => zahlSchritt({ id: 'l', titel: 'Tangentenlänge', frage: `Wie lang ist die Tangentenstrecke \\(\\overline{PB}\\) zum Berührpunkt \\(B\\)?${Number.isInteger(Math.sqrt(e - r * r)) ? '' : ' Runde auf zwei Nachkommastellen.'}`, felder: [{ label: '|PB| =', soll: Math.sqrt(e - r * r) }], tipps: ['Das Dreieck \\(MBP\\) hat bei \\(B\\) einen rechten Winkel.', `\\(|PB|^2 = |MP|^2 - r^2 = ${e} - ${r * r}\\)`], loesung: `\\(|PB| = \\sqrt{${e} - ${r * r}} ${Number.isInteger(Math.sqrt(e - r * r)) ? '=' : '\\approx'} ${fz(Math.sqrt(e - r * r))}\\)`, falsch: ohne([{ werte: [Math.sqrt(e + r * r)], hinweis: '\\(MP\\) ist die Hypotenuse: subtrahieren.' }, { werte: [e - r * r], hinweis: 'Noch die Wurzel ziehen.' }], [Math.sqrt(e - r * r)]) });
  const abst = (d, PP) => zahlSchritt({ id: 'd', titel: 'Abstand', frage: `Wie weit ist \\(P\\) von \\(M\\) entfernt?${Number.isInteger(d) ? '' : ' Runde auf zwei Nachkommastellen.'}`, felder: [{ label: '|MP| =', soll: d }], tipps: ['Abstand zweier Punkte mit Pythagoras.', `\\(\\sqrt{(${PP[0]} - ${kk(M[0])})^2 + (${PP[1]} - ${kk(M[1])})^2}\\)`], loesung: `\\(|MP| = \\sqrt{${(PP[0] - M[0]) ** 2 + (PP[1] - M[1]) ** 2}} ${Number.isInteger(d) ? '=' : '\\approx'} ${fz(d)}\\)`, falsch: ohne([{ werte: [d * d], hinweis: 'Noch die Wurzel ziehen.' }], [d]) });
  const text = 'Vom Punkt \\(P\\) außerhalb des Kreises wird eine Tangente an \\(k\\) gelegt. Sie berührt den Kreis im Punkt \\(B\\).';
  const anzahl = auswahlSchritt({ id: 'a', titel: 'Anzahl', frage: 'Wie viele Tangenten gibt es von \\(P\\) an den Kreis?', optionen: [{ id: '0', text: 'keine' }, { id: '1', text: 'genau eine' }, { id: '2', text: 'genau zwei' }], soll: '2', tipps: ['Überlege, ob \\(P\\) innerhalb, auf oder außerhalb des Kreises liegt.', 'Außerhalb: Man kann auf beiden Seiten am Kreis vorbei.'], loesung: 'Zwei Tangenten (symmetrisch zur Geraden \\(MP\\)).' });
  if (stufe === 'schwer') {
    const [r, len, e] = wahl([[3, 4, 5], [4, 3, 5], [6, 8, 10]]), waag = wahl([true, false]), sg = wahl([1, -1]);
    const PP = waag ? [M[0] + sg * e, M[1]] : [M[0], M[1] + sg * e];
    const a = (r * r) / e, b = (r * len) / e;
    const B = [1, -1].map((z) => (waag ? [M[0] + sg * a, M[1] + z * b] : [M[0] + z * b, M[1] + sg * a]).map((x) => +x.toFixed(4)));
    B.sort((x, y) => x[0] - y[0] || x[1] - y[1]);
    return folge({ text: 'Von \\(P\\) werden beide Tangenten an den Kreis gelegt. Bestimme die Berührpunkte.', tex: [kreisTex(M[0], M[1], r), `P(${PP[0]} \\mid ${PP[1]})`], grafik: bild(M, r, PP, null, 0), schritte: [
      pyth(e * e, r),
      zahlSchritt({ id: 'd', titel: 'Fußpunkt', frage: `Die Berührsehne schneidet \\(\\overline{MP}\\) in einem Punkt \\(F\\). Wie weit ist \\(F\\) von \\(M\\) entfernt?`, felder: [{ label: '|MF| =', soll: a }], tipps: ['Im rechtwinkligen Dreieck \\(MBP\\) hilft der Kathetensatz.', `\\(r^2 = |MF| \\cdot |MP|\\), also \\(|MF| = \\frac{${r * r}}{${e}}\\).`], loesung: `\\(|MF| = \\frac{r^2}{|MP|} = ${fz(a)}\\)` }),
      zahlSchritt({ id: 'b', titel: 'Berührpunkte', frage: `Gib beide Berührpunkte an, zuerst den mit dem kleineren ${waag ? '\\(y\\)' : '\\(x\\)'}-Wert.`, felder: ['x_1', 'y_1', 'x_2', 'y_2'].map((x, i) => ({ label: `${x} =`, soll: B.flat()[i] })), tipps: [`Von \\(F\\) aus gehst du senkrecht zu \\(MP\\) um die Höhe \\(h\\) des Dreiecks \\(MBP\\).`, `\\(h = \\frac{r \\cdot |PB|}{|MP|} = ${fz(b)}\\)`], loesung: `\\(B_1(${B[0].map(fz).join(' \\mid ')}),\\ B_2(${B[1].map(fz).join(' \\mid ')})\\)` }),
    ] });
  }
  let PP, r, d;
  if (stufe === 'leicht') {
    const [rr, , e] = wahl([[3, 4, 5], [6, 8, 10], [5, 12, 13], [4, 3, 5]]), waag = wahl([true, false]), sg = wahl([1, -1]);
    r = rr; d = e; PP = waag ? [M[0] + sg * e, M[1]] : [M[0], M[1] + sg * e];
  } else {
    r = zufall(2, 5);
    let dx, dy;
    do { dx = zufall(-8, 8); dy = zufall(-8, 8); } while (!dx || !dy || dx * dx + dy * dy <= r * r + 4);
    PP = [M[0] + dx, M[1] + dy]; d = Math.hypot(dx, dy);
  }
  const e2 = (PP[0] - M[0]) ** 2 + (PP[1] - M[1]) ** 2;
  return folge({ text, tex: [kreisTex(M[0], M[1], r), `P(${PP[0]} \\mid ${PP[1]})`], grafik: bild(M, r, PP, null, 0), schritte: [abst(d, PP), pyth(e2, r), anzahl] });
}

const BAU = { normalform, steigung, aussen };
export function neueAufgabe(stufe, art) {
  const [a, s] = H.waehle(stufe, art, arten, ['normalform', 'steigung', 'aussen']);
  return BAU[a](s);
}
