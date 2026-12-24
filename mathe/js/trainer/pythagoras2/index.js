// Trainer: Umkehrung des Pythagoras, Pythagoras im Raum, Pyramidenhöhe
import { wahl, zufall } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';
import { nt, nk, glatt } from '../koerper/teil.js';
import { quader, pyramide } from '../koerper-skizzen.js';

export const titel = 'Pythagoras: Umkehrung und im Raum';
export const stufen = ['leicht', 'mittel', 'schwer'];
const r2 = (v) => Math.round(v * 100) / 100;
const ART = [{ id: 'r', text: 'rechtwinklig' }, { id: 's', text: 'spitzwinklig' }, { id: 'st', text: 'stumpfwinklig' }];
const artVon = (q, c2) => (Math.abs(q - c2) < 1e-9 ? 'r' : c2 < q ? 's' : 'st');
const artText = (id) => ART.find((x) => x.id === id).text;
const TRIPEL = [[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [7, 24, 25], [9, 12, 15], [20, 21, 29], [12, 16, 20]];

const Z = (id, titel, frage, label, soll, tipps, weg, einheit = '') => {
  const g = glatt(soll), e = einheit ? `\\text{ ${einheit.replace(/\^.*/, '')}}${einheit.includes('^') ? einheit.slice(einheit.indexOf('^')) : ''}` : '';
  return zahlSchritt({ id, titel, frage: g ? frage : `${frage} Runde auf zwei Nachkommastellen.`, felder: [{ label: `${label} ${g ? '=' : '\\approx'}`, soll: r2(soll), nach: e }], tipps, loesung: `\\(${label} = ${weg} ${g ? '=' : '\\approx'} ${nt(soll)}${e}\\)` });
};
const entscheiden = (art, loesung) => auswahlSchritt({ id: 'art', titel: 'Entscheiden', frage: 'Was für ein Dreieck ist es?', optionen: ART, soll: art, tipps: ['Vergleiche \\(c^2\\) mit \\(a^2 + b^2\\).', 'Gleich: rechtwinklig. \\(c^2\\) kleiner: spitzwinklig. \\(c^2\\) größer: stumpfwinklig.'], loesung });

// ---------- Umkehrung ----------
function dreieck(k) {
  // c bleibt stets die längste Seite
  for (;;) {
    const [p, q, r] = wahl(TRIPEL), a = r2(p * k), b = r2(q * k), c = r2(r * k + wahl([0, 0, 1, -1]));
    if (c > Math.max(a, b)) return [a, b, c];
  }
}
function umkehrung(stufe) {
  if (stufe === 'leicht') {
    const [a, b, c] = dreieck(wahl([1, 1, 2])), s = a * a + b * b, cc = c * c, art = artVon(s, cc);
    return folge({ text: 'Ist das Dreieck rechtwinklig? \\(c\\) ist die längste Seite.', tex: `a = ${a}\\text{ cm},\\quad b = ${b}\\text{ cm},\\quad c = ${c}\\text{ cm}`, schritte: [
      zahlSchritt({ id: 'q', titel: 'Quadrate vergleichen', frage: 'Berechne \\(a^2 + b^2\\) und \\(c^2\\).', felder: [{ label: 'a^2 + b^2 =', soll: s }, { label: 'c^2 =', soll: cc }], tipps: ['Erst jede Seite quadrieren.', 'Nur die beiden kürzeren Quadrate addieren.'], loesung: `\\(a^2 + b^2 = ${a}^2 + ${b}^2 = ${s}\\), \\(c^2 = ${c}^2 = ${cc}\\)` }),
      entscheiden(art, `${artText(art)}, denn \\(${cc} ${art === 'r' ? '=' : art === 's' ? '<' : '>'} ${s}\\)`),
    ] });
  }
  if (stufe === 'mittel') {
    const [a, b, c] = dreieck(wahl([0.5, 1.5, 2.5])), s = r2(a * a + b * b), cc = r2(c * c), art = artVon(s, cc);
    const seiten = wahl([[a, b, c], [c, a, b], [b, c, a]]), namen = ['x', 'y', 'z'];
    return folge({ text: 'Ein Dreieck hat diese drei Seiten. Prüfe, ob es rechtwinklig ist.', tex: seiten.map((v, i) => `${namen[i]} = ${nt(v)}\\text{ cm}`).join(',\\quad '), schritte: [
      Z('c', 'Längste Seite', 'Welche Länge muss die Hypotenuse sein, wenn das Dreieck rechtwinklig ist?', 'c', c, ['Die Hypotenuse ist immer die längste Seite.'], '\\max(x, y, z)', 'cm'),
      zahlSchritt({ id: 'q', titel: 'Quadrate vergleichen', frage: 'Berechne die Summe der Quadrate der kürzeren Seiten und das Quadrat der längsten Seite.', felder: [{ label: 'a^2 + b^2 =', soll: s }, { label: 'c^2 =', soll: cc }], tipps: ['Nur die beiden kürzeren Quadrate addieren.'], loesung: `\\(a^2 + b^2 = ${nt(a)}^2 + ${nt(b)}^2 = ${nt(s)}\\), \\(c^2 = ${nt(c)}^2 = ${nt(cc)}\\)` }),
      entscheiden(art, `${artText(art)}, denn \\(${nt(cc)} ${art === 'r' ? '=' : art === 's' ? '<' : '>'} ${nt(s)}\\)`),
    ] });
  }
  if (wahl([true, false])) {
    // Winkel auf der Baustelle prüfen
    const [p, q, r] = wahl([[3, 4, 5], [6, 8, 10], [5, 12, 13]]), k = wahl([20, 30, 40]) / (r > 10 ? 2 : 1);
    const a = p * k, b = q * k, soll = r * k, d = soll + wahl([-3, -2, 2, 3]);
    const [wer, was] = wahl([['Ein Maurer', 'eine Mauerecke'], ['Eine Schreinerin', 'einen Rahmen'], ['Ein Fliesenleger', 'eine Zimmerecke'], ['Eine Gärtnerin', 'die Ecke eines Beets']]);
    const art = d > soll ? 'st' : 's';
    return folge({ text: `${wer} prüft, ob ${was} rechtwinklig ist. Auf den beiden Kanten werden von der Ecke aus ${a} cm und ${b} cm abgemessen. Die Verbindung der beiden Marken ist ${d} cm lang.`, schritte: [
      Z('d', 'Soll-Länge', 'Wie lang müsste die Verbindung bei einem rechten Winkel sein?', 'd', soll, ['Bei einem rechten Winkel ist die Verbindung die Hypotenuse.', `\\(d = \\sqrt{${a}^2 + ${b}^2}\\)`], `\\sqrt{${a}^2 + ${b}^2}`, 'cm'),
      auswahlSchritt({ id: 'art', titel: 'Winkel beurteilen', frage: 'Wie groß ist der Winkel an der Ecke?', optionen: [{ id: 'r', text: 'genau 90°' }, { id: 's', text: 'kleiner als 90°' }, { id: 'st', text: 'größer als 90°' }], soll: art, tipps: ['Je weiter die Ecke geöffnet ist, desto länger ist die Verbindung.'], loesung: `${d} cm ist ${d > soll ? 'länger' : 'kürzer'} als ${soll} cm, also ist der Winkel ${d > soll ? 'größer' : 'kleiner'} als 90°.` }),
    ] });
  }
  // drei Punkte im Koordinatensystem
  for (;;) {
    const u = zufall(1, 4), v = zufall(1, 4), m = wahl([1, 2]), A = [zufall(-3, 2), zufall(-3, 2)];
    const C = [A[0] + u, A[1] + v], B = [C[0] - v * m, C[1] + u * m];
    const stoer = wahl([0, 0, 1]); B[0] += stoer;
    const q = (P, Q) => (P[0] - Q[0]) ** 2 + (P[1] - Q[1]) ** 2;
    const werte = [q(A, B), q(B, C), q(C, A)], max = Math.max(...werte), sum = werte[0] + werte[1] + werte[2] - max;
    if (sum === 0 || (B[0] - A[0]) * (C[1] - A[1]) === (B[1] - A[1]) * (C[0] - A[0])) continue;
    const art = artVon(sum, max), P = ([x, y]) => `(${x} \\mid ${y})`;
    return folge({ text: 'Prüfe mit den Längenquadraten, ob das Dreieck \\(ABC\\) rechtwinklig ist.', tex: `A${P(A)},\\quad B${P(B)},\\quad C${P(C)}`, schritte: [
      zahlSchritt({ id: 'q', titel: 'Längenquadrate', frage: 'Berechne die Quadrate der drei Seitenlängen.', felder: [{ label: '\\overline{AB}^2 =', soll: werte[0] }, { label: '\\overline{BC}^2 =', soll: werte[1] }, { label: '\\overline{CA}^2 =', soll: werte[2] }], tipps: ['Abstandsquadrat: \\((x_2 - x_1)^2 + (y_2 - y_1)^2\\)', 'Du brauchst keine Wurzel.'], loesung: `\\(\\overline{AB}^2 = ${werte[0]},\\; \\overline{BC}^2 = ${werte[1]},\\; \\overline{CA}^2 = ${werte[2]}\\)` }),
      entscheiden(art, `${artText(art)}: größtes Quadrat \\(${max}\\), Summe der anderen \\(${sum}\\).`),
    ] });
  }
}

// ---------- Raumdiagonale ----------
// (a, b, c, f, e): Flächen- und Raumdiagonale ganzzahlig
const QUADRUPEL = [[3, 4, 12, 5, 13], [6, 8, 24, 10, 26], [9, 12, 8, 15, 17], [12, 16, 21, 20, 29], [8, 6, 24, 10, 26], [12, 9, 8, 15, 17], [16, 12, 15, 20, 25], [4, 3, 12, 5, 13]];
const kiste = (a, b, c, grund = 'f', raum = 'e', th = `${nk(c)} cm`) => quader({ l: a, b, h: c, tl: `${nk(a)} cm`, tb: `${nk(b)} cm`, th, grund, raum, label: 'Quader mit Grundflächen- und Raumdiagonale' });
function raum(stufe) {
  if (stufe === 'leicht') {
    const fk = wahl([1, 2, 3]), [a, b, c, f, e] = wahl(QUADRUPEL).map((v) => v * fk);
    return folge({ text: `Ein Quader ist ${a} cm lang, ${b} cm breit und ${c} cm hoch.${kiste(a, b, c)}`, schritte: [
      Z('f', 'Flächendiagonale', 'Wie lang ist die Diagonale \\(f\\) der Grundfläche?', 'f', f, ['\\(f^2 = a^2 + b^2\\)'], `\\sqrt{${a}^2 + ${b}^2}`, 'cm'),
      Z('e', 'Raumdiagonale', 'Wie lang ist die Raumdiagonale \\(e\\)?', 'e', e, ['\\(f\\), \\(c\\) und \\(e\\) bilden ein rechtwinkliges Dreieck.', '\\(e^2 = f^2 + c^2\\)'], `\\sqrt{${f}^2 + ${c}^2}`, 'cm'),
    ] });
  }
  if (stufe === 'mittel') {
    const [a, b, c] = [zufall(3, 12), zufall(2, 9), zufall(3, 11)], f = Math.hypot(a, b), e = Math.hypot(a, b, c);
    return folge({ text: `Berechne die Raumdiagonale des Quaders.${kiste(a, b, c)}`, schritte: [
      Z('f', 'Flächendiagonale', 'Wie lang ist die Diagonale der Grundfläche?', 'f', f, ['\\(f = \\sqrt{a^2 + b^2}\\)'], `\\sqrt{${a * a + b * b}}`, 'cm'),
      Z('e', 'Raumdiagonale', 'Wie lang ist die Raumdiagonale?', 'e', e, ['Rechne mit dem ungerundeten \\(f\\) weiter.', '\\(e = \\sqrt{a^2 + b^2 + c^2}\\)'], `\\sqrt{${a * a + b * b + c * c}}`, 'cm'),
    ] });
  }
  if (wahl([true, false])) {
    const fk = wahl([1, 2, 3]), [a, b, c, f, e] = wahl(QUADRUPEL).map((v) => v * fk);
    return folge({ text: `Ein Quader ist ${a} cm lang und ${b} cm breit. Seine Raumdiagonale ist ${e} cm lang.${kiste(a, b, c, 'f', `${e} cm`, 'c = ?')}`, schritte: [
      Z('f', 'Flächendiagonale', 'Wie lang ist die Diagonale der Grundfläche?', 'f', f, ['\\(f^2 = a^2 + b^2\\)'], `\\sqrt{${a}^2 + ${b}^2}`, 'cm'),
      Z('c', 'Höhe', 'Wie hoch ist der Quader?', 'c', c, ['Jetzt ist \\(e\\) die Hypotenuse.', '\\(c^2 = e^2 - f^2\\)'], `\\sqrt{${e}^2 - ${f}^2}`, 'cm'),
      Z('V', 'Volumen', 'Wie groß ist das Volumen?', 'V', a * b * c, ['\\(V = a \\cdot b \\cdot c\\)'], `${a} \\cdot ${b} \\cdot ${c}`, 'cm^3'),
    ] });
  }
  const k = zufall(3, 12), e = r2(k * Math.sqrt(3));
  return folge({ text: `Ein Würfel hat eine Raumdiagonale von ${nk(e)} cm.${quader({ l: 4, b: 4, h: 4, raum: `${nk(e)} cm`, tl: 'a', label: 'Würfel mit Raumdiagonale' })}`, schritte: [
    zahlSchritt({ id: 'a', titel: 'Kantenlänge', frage: 'Wie lang ist eine Kante? Runde auf eine Nachkommastelle.', felder: [{ label: 'a \\approx', soll: k, nach: '\\text{ cm}' }], tol: 0.05, tipps: ['Im Würfel gilt \\(e^2 = a^2 + a^2 + a^2\\).', 'Also \\(a = e : \\sqrt{3}\\).'], loesung: `\\(a = \\frac{${nt(e)}}{\\sqrt{3}} \\approx ${k}\\text{ cm}\\)` }),
    Z('O', 'Oberfläche', 'Wie groß ist die Oberfläche? Nimm die gerundete Kante.', 'O', 6 * k * k, ['Sechs gleich große Quadrate.'], `6 \\cdot ${k}^2`, 'cm^2'),
  ] });
}

// ---------- Pyramide ----------
function pyr(stufe) {
  const bild = (a, h, o) => pyramide({ a, h, ...o });
  if (stufe === 'leicht') {
    const fk = wahl([1, 2]), [x, y, z] = wahl([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [12, 5, 13], [4, 3, 5]]).map((v) => v * fk), a = 2 * x, h = y;
    return folge({ text: `Eine quadratische Pyramide hat die Grundkante ${a} cm und die Höhe ${h} cm.${bild(a, h, { ta: `${a} cm`, th: `${h} cm`, ths: 'hₛ' })}`, schritte: [
      Z('hs', 'Seitenhöhe', 'Wie lang ist die Höhe \\(h_s\\) einer Seitenfläche?', 'h_s', z, ['Rechtwinkliges Dreieck aus \\(h\\), \\(\\tfrac a2\\) und \\(h_s\\).', '\\(h_s^2 = h^2 + (\\tfrac a2)^2\\)'], `\\sqrt{${h}^2 + ${x}^2}`, 'cm'),
      Z('M', 'Mantelfläche', 'Wie groß sind alle vier Seitenflächen zusammen?', 'M', 2 * a * z, ['Eine Seitenfläche ist ein Dreieck mit \\(\\tfrac12 a h_s\\).', 'Davon gibt es vier.'], `4 \\cdot \\tfrac12 \\cdot ${a} \\cdot ${z}`, 'cm^2'),
    ] });
  }
  if (stufe === 'mittel') {
    const a = 2 * zufall(2, 6), s = zufall(a, a + 8), hd = a / Math.SQRT2, h = Math.sqrt(s * s - (a * a) / 2), V = (a * a * h) / 3;
    return folge({ text: `Eine quadratische Pyramide hat die Grundkante ${a} cm und die Seitenkante ${s} cm.${bild(a, h, { ta: `${a} cm`, ts: `${s} cm`, th: 'h', td: 'd/2' })}`, schritte: [
      Z('d', 'Halbe Diagonale', 'Wie lang ist die halbe Diagonale der Grundfläche?', '\\tfrac{d}{2}', hd, ['\\(d = a\\sqrt{2}\\)'], `\\tfrac{${a}\\sqrt{2}}{2}`, 'cm'),
      Z('h', 'Höhe', 'Wie hoch ist die Pyramide?', 'h', h, ['Dreieck aus \\(h\\), \\(\\tfrac{d}{2}\\) und \\(s\\).', '\\(h = \\sqrt{s^2 - (\\tfrac{d}{2})^2}\\)'], `\\sqrt{${s * s} - ${(a * a) / 2}}`, 'cm'),
      zahlSchritt({ id: 'v', titel: 'Volumen', frage: 'Wie groß ist das Volumen? Runde auf zwei Nachkommastellen.', felder: [{ label: 'V \\approx', soll: r2(V), nach: '\\text{ cm}^3' }], tol: r2((a * a) / 3 * 0.006 + 0.01), tipps: ['\\(V = \\frac{1}{3} a^2 h\\)'], loesung: `\\(V = \\frac{1}{3} \\cdot ${a * a} \\cdot h \\approx ${nt(V)}\\text{ cm}^3\\) (mit dem ungerundeten \\(h\\) gerechnet)` }),
    ] });
  }
  const fk = wahl([1, 2]), [x, y, z] = wahl([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 9, 15]]).map((v) => v * fk), a = 2 * x, h = y, V = (a * a * h) / 3;
  return folge({ text: `Eine quadratische Pyramide hat die Grundkante ${a} cm und das Volumen ${nk(V)} cm³.${bild(a, h, { ta: `${a} cm`, th: 'h', ths: 'hₛ' })}`, schritte: [
    Z('h', 'Höhe', 'Wie hoch ist die Pyramide?', 'h', h, ['\\(V = \\tfrac13 a^2 h\\)', 'Nach \\(h\\) umstellen: \\(h = 3V : a^2\\).'], `\\frac{3 \\cdot ${nt(V)}}{${a}^2}`, 'cm'),
    Z('hs', 'Seitenhöhe', 'Wie lang ist die Höhe \\(h_s\\) einer Seitenfläche?', 'h_s', z, ['\\(h_s^2 = h^2 + (\\tfrac a2)^2\\)'], `\\sqrt{${h}^2 + ${x}^2}`, 'cm'),
    Z('O', 'Oberfläche', 'Wie groß ist die gesamte Oberfläche?', 'O', a * a + 2 * a * z, ['Grundfläche plus vier Dreiecke.', '\\(O = a^2 + 2 a h_s\\)'], `${a}^2 + 2 \\cdot ${a} \\cdot ${z}`, 'cm^2'),
  ] });
}

// Aufgabenarten: jede Art hat eigene Aufgaben in drei Stufen
const BAU = { umkehrung, raum, pyramide: pyr };
export const arten = [
  { id: 'umkehrung', titel: 'Ist das Dreieck rechtwinklig?' },
  { id: 'raum', titel: 'Raumdiagonale' },
  { id: 'pyramide', titel: 'Pyramidenhöhe und Volumen' },
];
export function neueAufgabe(stufe, art) {
  if (!BAU[art]) art = wahl(Object.keys(BAU));
  return BAU[art](stufe);
}
