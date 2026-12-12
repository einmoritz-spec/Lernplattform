// Trainer: Formen der Parabelgleichung, Parabel durch drei Punkte, Extremwertaufgaben
import { wahl, zufall, nichtNull } from '../gemeinsam.js';
import { folge, zahlSchritt } from '../funktionsklassen/gemeinsam.js';
import { polyTex, linf } from '../poly.js';
import { FARBEN } from '../../ui/grafik.js';

export const titel = 'Parabeln: Formen, drei Punkte, Extremwerte';
export const stufen = ['leicht', 'mittel', 'schwer'];

export function neueAufgabe(stufe) {
  if (stufe === 'leicht') {
    const a = wahl([1, 1, 2, -1, -2, 3]); let r1 = nichtNull(-6, 6), r2; do r2 = zufall(-6, 6); while (r2 === r1);
    [r1, r2] = [Math.min(r1, r2), Math.max(r1, r2)];
    const b = -a * (r1 + r2), c = a * r1 * r2, f = (x) => a * (x - r1) * (x - r2);
    return folge({ text: 'Die Parabel ist in Produktform gegeben.', tex: `f(x) = ${a === 1 ? '' : a === -1 ? '-' : a}${linf(r1)}${linf(r2)}`,
      grafik: { funktionen: [{ f, farbe: FARBEN[0] }], punkte: [{ x: r1, y: 0, farbe: FARBEN[1], r: 5 }, { x: r2, y: 0, farbe: FARBEN[1], r: 5 }], mitte: { x: (r1 + r2) / 2, y: 0 }, einheiten: { x: 16, y: 16 } }, schritte: [
      zahlSchritt({ id: 'n', titel: 'Nullstellen ablesen', frage: 'Wo schneidet die Parabel die x-Achse? (\\(x_1 < x_2\\))', felder: [{ label: 'x_1 =', soll: r1 }, { label: 'x_2 =', soll: r2 }], tipps: ['Ein Produkt ist 0, wenn ein Faktor 0 ist.'], loesung: `\\(x_1 = ${r1}\\), \\(x_2 = ${r2}\\)` }),
      zahlSchritt({ id: 'nf', titel: 'Normalform', frage: 'Multipliziere aus: \\(f(x) = ax^2 + bx + c\\).', felder: [{ label: 'a =', soll: a }, { label: 'b =', soll: b }, { label: 'c =', soll: c }], tipps: ['Erst die Klammern ausmultiplizieren, dann mit \\(a\\) malnehmen.'], loesung: `\\(f(x) = ${polyTex([a, b, c])}\\)` }),
      zahlSchritt({ id: 's', titel: 'Scheitelpunkt', frage: 'Der Scheitel liegt genau zwischen den Nullstellen. Wo?', felder: [{ label: 'x_S =', soll: (r1 + r2) / 2 }, { label: 'y_S =', soll: f((r1 + r2) / 2) }], tipps: ['\\(x_S = \\frac{x_1 + x_2}{2}\\), dann \\(y_S = f(x_S)\\).'], loesung: `\\(S(${(r1 + r2) / 2} \\mid ${f((r1 + r2) / 2)})\\)` }),
    ] });
  }
  if (stufe === 'mittel') {
    const a = nichtNull(-3, 3), b = zufall(-5, 5), c = zufall(-6, 6), f = (x) => a * x * x + b * x + c, xs = wahl([[0, 1, 2], [-1, 0, 1], [0, 1, -2], [0, 2, -1]]);
    const P = xs.map((x) => `(${x} \\mid ${f(x)})`), ys = xs.map(f), lo = Math.min(...ys), hi = Math.max(...ys);
    const ansicht = { mitte: { x: 0.5, y: (lo + hi) / 2 }, einheiten: { x: 12, y: Math.max(12, (hi - lo) * 1.6 + 4) } };
    return folge({ text: 'Bestimme die Parabel \\(f(x) = ax^2 + bx + c\\) durch die drei Punkte.', tex: P.join(',\\ '),
      grafik: { funktionen: [], punkte: xs.map((x) => ({ x, y: f(x), farbe: FARBEN[1], r: 5 })), ...ansicht }, schritte: [
      zahlSchritt({ id: 'c', titel: 'Punkt mit x = 0', frage: 'Was liefert der Punkt mit \\(x = 0\\)?', felder: [{ label: 'c =', soll: c }], tipps: ['\\(f(0) = c\\)'], loesung: `\\(c = ${c}\\)` }),
      zahlSchritt({ id: 'ab', titel: 'Gleichungssystem', frage: 'Setze die anderen zwei Punkte ein und löse nach \\(a\\) und \\(b\\).', felder: [{ label: 'a =', soll: a }, { label: 'b =', soll: b }], tipps: [`Zum Beispiel: \\(a \\cdot ${xs[1]}^2 + b \\cdot ${xs[1]} + ${c} = ${f(xs[1])}\\)`, 'Zwei Gleichungen, zwei Unbekannte – addieren oder einsetzen.'], loesung: `\\(f(x) = ${polyTex([a, b, c])}\\)` }),
    ], grafikNach: (sid) => (sid === 'ab' ? { funktionen: [{ f, farbe: FARBEN[0] }], punkte: xs.map((x) => ({ x, y: f(x), farbe: FARBEN[1], r: 5 })), ...ansicht } : null) });
  }
  const L = 4 * zufall(5, 30), x = L / 4, A = x * (L - 2 * x);
  return folge({ text: `Ein rechteckiges Beet an einer Hauswand wird an drei Seiten mit \\(${L}\\) m Zaun umrandet. Wie groß wird die Fläche höchstens?`, tex: `A(x) = x\\,(${L} - 2x)`, schritte: [
    zahlSchritt({ id: 'nf', titel: 'Fläche als Parabel', frage: 'Multipliziere aus: \\(A(x) = ax^2 + bx\\).', felder: [{ label: 'a =', soll: -2 }, { label: 'b =', soll: L }], tipps: ['\\(x\\) ist die Breite, die Länge parallel zur Wand ist \\(' + L + ' - 2x\\).'], loesung: `\\(A(x) = -2x^2 + ${L}x\\)` }),
    zahlSchritt({ id: 'x', titel: 'Scheitelstelle', frage: 'Bei welcher Breite ist die Fläche am größten?', felder: [{ label: 'x =', soll: x, nach: '\\text{ m}' }], tipps: ['Scheitel: \\(x_S = -\\frac{b}{2a}\\) oder genau zwischen den Nullstellen \\(0\\) und \\(' + L / 2 + '\\).'], loesung: `\\(x_S = \\frac{${L}}{4} = ${x}\\) m` }),
    zahlSchritt({ id: 'A', titel: 'Größte Fläche', frage: 'Wie groß ist die größte Fläche?', felder: [{ label: 'A_{max} =', soll: A, nach: '\\text{ m}^2' }], tipps: [`\\(A(${x}) = ${x} \\cdot ${L - 2 * x}\\)`], loesung: `\\(A_{max} = ${x} \\cdot ${L - 2 * x} = ${A}\\) m²` }),
  ] });
}
