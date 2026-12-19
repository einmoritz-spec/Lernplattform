// Trainer: Umkehrung des Pythagoras, Pythagoras im Raum, Pyramidenhöhe
import { wahl, zufall, artZweig } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Pythagoras: Umkehrung und im Raum';
export const stufen = ['leicht', 'mittel', 'schwer'];
const r2 = (v) => Math.round(v * 100) / 100;
const d = (v) => String(r2(v)).replace('.', '{,}');
const ART = [{ id: 'r', text: 'rechtwinklig' }, { id: 's', text: 'spitzwinklig' }, { id: 'st', text: 'stumpfwinklig' }];

function neueAufgabeStufe(stufe) {
  if (stufe === 'leicht') {
    const [p, q, r] = wahl([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [7, 24, 25], [9, 12, 15]]), k = wahl([1, 1, 2]);
    const c = r * k + wahl([0, 0, 1, -1]), a = p * k, b = q * k, s = a * a + b * b, cc = c * c, art = cc === s ? 'r' : cc < s ? 's' : 'st';
    return folge({ text: 'Ist das Dreieck rechtwinklig?', tex: `a = ${a}\\text{ cm},\\quad b = ${b}\\text{ cm},\\quad c = ${c}\\text{ cm}`, schritte: [
      zahlSchritt({ id: 'q', titel: 'Quadrate vergleichen', frage: 'Berechne \\(a^2 + b^2\\) und \\(c^2\\) (\\(c\\) ist die längste Seite).', felder: [{ label: 'a^2 + b^2 =', soll: s }, { label: 'c^2 =', soll: cc }], tipps: ['Umkehrung des Pythagoras: Gilt \\(a^2 + b^2 = c^2\\), ist das Dreieck rechtwinklig.'], loesung: `\\(a^2 + b^2 = ${s}\\), \\(c^2 = ${cc}\\)` }),
      auswahlSchritt({ id: 'a', titel: 'Entscheiden', frage: 'Welche Art von Dreieck ist es?', optionen: ART, soll: art, tipps: ['\\(c^2 < a^2 + b^2\\): spitzwinklig, \\(c^2 > a^2 + b^2\\): stumpfwinklig.'], loesung: ART.find((x) => x.id === art).text }),
    ] });
  }
  if (stufe === 'mittel') {
    const [l, b, h] = wahl([[1, 2, 2], [2, 3, 6], [1, 4, 8], [4, 4, 7], [2, 6, 9], [6, 6, 7], [3, 4, 12], [2, 10, 11]]).map((x) => x * wahl([1, 2])), fd = Math.sqrt(l * l + b * b), e = Math.sqrt(l * l + b * b + h * h);
    return folge({ text: 'Berechne die Raumdiagonale des Quaders.', tex: `a = ${l}\\text{ cm},\\quad b = ${b}\\text{ cm},\\quad c = ${h}\\text{ cm}`, schritte: [
      zahlSchritt({ id: 'f', titel: 'Flächendiagonale', frage: 'Wie lang ist die Diagonale der Grundfläche? (auf 2 Stellen)', felder: [{ label: 'f =', soll: r2(fd), tol: 0.011, nach: '\\text{ cm}' }], tipps: ['\\(f = \\sqrt{a^2 + b^2}\\)'], loesung: `\\(f = \\sqrt{${l * l + b * b}} \\approx ${d(fd)}\\) cm` }),
      zahlSchritt({ id: 'e', titel: 'Raumdiagonale', frage: 'Wie lang ist die Raumdiagonale?', felder: [{ label: 'e =', soll: r2(e), tol: 0.011, nach: '\\text{ cm}' }], tipps: ['Rechtwinkliges Dreieck aus \\(f\\), \\(c\\) und \\(e\\): \\(e = \\sqrt{f^2 + c^2} = \\sqrt{a^2 + b^2 + c^2}\\)'], loesung: `\\(e = \\sqrt{${l * l + b * b + h * h}} = ${d(e)}\\) cm` }),
    ] });
  }
  const a = 2 * zufall(2, 6), s = zufall(a, a + 8), hd = a / Math.SQRT2, h = Math.sqrt(s * s - a * a / 2), V = (a * a * r2(h)) / 3;
  return folge({ text: 'Eine quadratische Pyramide hat die Grundkante \\(a\\) und die Seitenkante \\(s\\).', tex: `a = ${a}\\text{ cm},\\quad s = ${s}\\text{ cm}`, schritte: [
    zahlSchritt({ id: 'd', titel: 'Halbe Diagonale', frage: 'Wie lang ist die halbe Diagonale der Grundfläche?', felder: [{ label: '\\tfrac{d}{2} =', soll: r2(hd), tol: 0.011, nach: '\\text{ cm}' }], tipps: ['\\(d = a\\sqrt{2}\\)'], loesung: `\\(\\tfrac{d}{2} = \\tfrac{${a}\\sqrt{2}}{2} \\approx ${d(hd)}\\) cm` }),
    zahlSchritt({ id: 'h', titel: 'Höhe', frage: 'Wie hoch ist die Pyramide?', felder: [{ label: 'h =', soll: r2(h), tol: 0.011, nach: '\\text{ cm}' }], tipps: ['Dreieck aus \\(h\\), \\(\\tfrac{d}{2}\\) und \\(s\\): \\(h = \\sqrt{s^2 - (\\tfrac{d}{2})^2}\\)'], loesung: `\\(h = \\sqrt{${s * s} - ${a * a / 2}} \\approx ${d(h)}\\) cm` }),
    zahlSchritt({ id: 'v', titel: 'Volumen', frage: 'Wie groß ist das Volumen? (mit gerundetem \\(h\\))', felder: [{ label: 'V =', soll: r2(V), tol: 0.06, nach: '\\text{ cm}^3' }], tipps: ['\\(V = \\frac{1}{3} a^2 h\\)'], loesung: `\\(V = \\frac{1}{3} \\cdot ${a * a} \\cdot ${d(h)} \\approx ${d(V)}\\) cm³` }),
  ] });
}

// Aufgabenarten: jede Art entspricht einem Aufgabentyp (bisher über die Stufe gewählt)
export const arten = [
  { id: 'umkehrung', titel: 'Ist das Dreieck rechtwinklig?' },
  { id: 'raum', titel: 'Raumdiagonale' },
  { id: 'pyramide', titel: 'Pyramidenhöhe und Volumen' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { umkehrung: 'leicht', raum: 'mittel', pyramide: 'schwer' }, stufe));
  return neueAufgabeStufe(stufe);
}
