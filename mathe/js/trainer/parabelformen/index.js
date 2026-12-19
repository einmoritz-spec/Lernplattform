// Trainer: Formen der Parabelgleichung, Parabel durch drei Punkte, Extremwertaufgaben
import { wahl, zufall, nichtNull, artZweig } from '../gemeinsam.js';
import { folge, zahlSchritt } from '../funktionsklassen/gemeinsam.js';
import { polyTex, linf } from '../poly.js';
import { FARBEN } from '../../ui/grafik.js';

export const titel = 'Parabeln: Formen, drei Punkte, Extremwerte';
export const stufen = ['leicht', 'mittel', 'schwer'];

export const arten = [
  { id: 'nullstellen', titel: 'Aus Nullstellen: Normalform und Scheitel' },
  { id: 'dreipunkte', titel: 'Parabel durch drei Punkte' },
  { id: 'extremwert', titel: 'Größte Fläche (Sachaufgabe)' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { nullstellen: 'leicht', dreipunkte: 'mittel', extremwert: 'schwer' }, stufe));
  if (stufe === 'leicht') {
    const a = wahl([1, 1, 2, -1, -2, 3]); let r1 = nichtNull(-6, 6), r2; do r2 = zufall(-6, 6); while (r2 === r1);
    [r1, r2] = [Math.min(r1, r2), Math.max(r1, r2)];
    const b = -a * (r1 + r2), c = a * r1 * r2, f = (x) => a * (x - r1) * (x - r2);
    const ansicht = { funktionen: [], punkte: [], mitte: { x: (r1 + r2) / 2, y: 0 }, einheiten: { x: 16, y: 16 } };
    const nst = [{ x: r1, y: 0, farbe: FARBEN[1], r: 5 }, { x: r2, y: 0, farbe: FARBEN[1], r: 5 }], kurve = { f, farbe: FARBEN[0] };
    return folge({ text: 'Die Parabel ist in Produktform gegeben.', tex: `f(x) = ${a === 1 ? '' : a === -1 ? '-' : a}${linf(r1)}${linf(r2)}`,
      grafik: ansicht, schritte: [
      zahlSchritt({ id: 'n', titel: 'Nullstellen ablesen', frage: 'Wo schneidet die Parabel die x-Achse? (\\(x_1 < x_2\\))', felder: [{ label: 'x_1 =', soll: r1 }, { label: 'x_2 =', soll: r2 }], tipps: ['Ein Produkt ist 0, wenn ein Faktor 0 ist.'], loesung: `\\(x_1 = ${r1}\\), \\(x_2 = ${r2}\\)` }),
      zahlSchritt({ id: 'nf', titel: 'Normalform', frage: 'Multipliziere aus: \\(f(x) = ax^2 + bx + c\\).', felder: [{ label: 'a =', soll: a }, { label: 'b =', soll: b }, { label: 'c =', soll: c }], tipps: ['Erst die Klammern ausmultiplizieren, dann mit \\(a\\) malnehmen.'], loesung: `\\(f(x) = ${polyTex([a, b, c])}\\)` }),
      zahlSchritt({ id: 's', titel: 'Scheitelpunkt', frage: 'Der Scheitel liegt genau zwischen den Nullstellen. Wo?', felder: [{ label: 'x_S =', soll: (r1 + r2) / 2 }, { label: 'y_S =', soll: f((r1 + r2) / 2) }], tipps: ['\\(x_S = \\frac{x_1 + x_2}{2}\\), dann \\(y_S = f(x_S)\\).'], loesung: `\\(S(${(r1 + r2) / 2} \\mid ${f((r1 + r2) / 2)})\\)` }),
    ], grafikNach: (sid) => (sid === 'n' ? { funktionen: [], punkte: nst } : sid === 'nf' ? { funktionen: [kurve], punkte: nst } : sid === 's' ? { funktionen: [kurve], punkte: [...nst, { x: (r1 + r2) / 2, y: f((r1 + r2) / 2), farbe: '#0f172a', r: 5 }] } : null) });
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
  // schwer: Extremwertaufgabe, die auf A(x) = a·x² + b·x führt
  const V = wahl(['wand', 'wand', 'umfang', 'zwei', 'summe']);
  let text, tex, a, b, einh = '\\text{ m}', fl = '\\text{ m}^2', tipp1, titel1 = 'Fläche als Parabel', fmax = 'A_{max}', ns;
  if (V === 'wand') {
    const [was, lo, hi] = wahl([['Ein rechteckiges Beet an einer Hauswand wird', 5, 30], ['Ein Kaninchengehege an einer Gartenmauer wird', 3, 8], ['Ein Hühnerauslauf an einer Garagenwand wird', 3, 8], ['Ein Gemüsebeet an einer Hauswand wird', 4, 15]]), L = 4 * zufall(lo, hi);
    text = `${was} an drei Seiten mit \\(${L}\\) m Zaun umrandet. Wie groß wird die Fläche höchstens?`; tex = `A(x) = x\\,(${L} - 2x)`; a = -2; b = L;
    tipp1 = `\\(x\\) ist die Breite, die Länge parallel zur Wand ist \\(${L} - 2x\\).`; ns = L / 2;
  } else if (V === 'umfang') {
    const U = 4 * zufall(4, 20), was = wahl(['Ein rechteckiges Beet', 'Ein rechteckiger Sandkasten', 'Eine rechteckige Weide', 'Ein rechteckiges Zeltlager']);
    text = `${was} hat einen Umfang von \\(${U}\\) m. Wie groß kann die Fläche höchstens werden?`; tex = `A(x) = x\\,(${U / 2} - x)`; a = -1; b = U / 2;
    tipp1 = `\\(x\\) ist eine Seite, die andere Seite ist \\(${U / 2} - x\\) (halber Umfang minus \\(x\\)).`; ns = U / 2;
  } else if (V === 'zwei') {
    const L = 6 * zufall(4, 14), was = wahl(['Zwei gleich große Gehege', 'Zwei gleich große Beete', 'Zwei gleich große Koppeln']);
    text = `${was} liegen nebeneinander an einer Hauswand. Insgesamt stehen \\(${L}\\) m Zaun für die drei Querzäune (Länge \\(x\\)) und die lange Seite zur Verfügung. Wie groß wird die Gesamtfläche höchstens?`; tex = `A(x) = x\\,(${L} - 3x)`; a = -3; b = L;
    tipp1 = `Es gibt drei Querzäune der Länge \\(x\\); die lange Seite parallel zur Wand ist \\(${L} - 3x\\).`; ns = L / 3;
  } else {
    const S = 2 * zufall(4, 20);
    text = `Zwei Zahlen haben die Summe \\(${S}\\). Wie groß kann ihr Produkt höchstens werden?`; tex = `P(x) = x\\,(${S} - x)`; a = -1; b = S;
    tipp1 = `Die zweite Zahl ist \\(${S} - x\\).`; ns = S; einh = ''; fl = ''; titel1 = 'Produkt als Parabel'; fmax = 'P_{max}';
  }
  const xS = b / (-2 * a), Amax = a * xS * xS + b * xS;
  return folge({ text, tex, schritte: [
    zahlSchritt({ id: 'nf', titel: titel1, frage: `Multipliziere aus: \\(${tex.startsWith('P') ? 'P' : 'A'}(x) = ax^2 + bx\\).`, felder: [{ label: 'a =', soll: a }, { label: 'b =', soll: b }], tipps: [tipp1], loesung: `\\(${tex.startsWith('P') ? 'P' : 'A'}(x) = ${polyTex([a, b, 0])}\\)` }),
    zahlSchritt({ id: 'x', titel: 'Scheitelstelle', frage: V === 'summe' ? 'Bei welchem Wert von \\(x\\) ist das Produkt am größten?' : 'Bei welcher Länge \\(x\\) ist die Fläche am größten?', felder: [{ label: 'x =', soll: xS, nach: einh }], tipps: [`Scheitel: \\(x_S = -\\frac{b}{2a}\\) oder genau zwischen den Nullstellen \\(0\\) und \\(${zt0(ns)}\\).`], loesung: `\\(x_S = ${zt0(xS)}${V === 'summe' ? '' : '\\text{ m}'}\\)` }),
    zahlSchritt({ id: 'A', titel: V === 'summe' ? 'Größtes Produkt' : 'Größte Fläche', frage: V === 'summe' ? 'Wie groß ist das größte Produkt?' : 'Wie groß ist die größte Fläche?', felder: [{ label: `${fmax} =`, soll: Amax, nach: fl }], tipps: [`\\(${tex.startsWith('P') ? 'P' : 'A'}(${zt0(xS)}) = ${zt0(xS)} \\cdot ${zt0(b + a * xS)}\\)`], loesung: `\\(${fmax} = ${zt0(xS)} \\cdot ${zt0(b + a * xS)} = ${zt0(Amax)}${V === 'summe' ? '' : '\\text{ m}^2'}\\)` }),
  ] });
}
const zt0 = (v) => String(+(+v).toFixed(2)).replace('.', '{,}');
