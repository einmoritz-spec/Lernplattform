// Trainer: Quadratische Ergänzung und Scheitelform

import { FARBEN } from '../../ui/grafik.js';
import { wahl, zufall, nichtNull } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Quadratische Ergänzung und Scheitelform';
export const stufen = ['leicht', 'mittel', 'schwer'];

const vz = (v) => (v < 0 ? `- ${-v}` : `+ ${v}`);
const fk = (v) => (v === 1 ? '' : v === -1 ? '-' : String(v));
const normal = (a, b, c) => `${fk(a)}x^2${b ? ` ${vz(b).replace(/(\d+)/, (m) => (m === '1' ? '' : m))}x` : ''}${c ? ` ${vz(c)}` : ''}`;
const sf = (a, d, e) => `${fk(a)}(x ${vz(d)})^2${e ? ` ${vz(e)}` : ''}`;

// Der Scheitelpunkt wird nicht vorab markiert (er ist gesucht) – erst nach dem Schritt „Scheitelpunkt“.
function bild(f, xs, ys) {
  const w = Math.max(6, Math.abs(xs) + 4);
  return { funktionen: [{ f, farbe: FARBEN[0] }], punkte: [], mitte: { x: xs, y: ys + (f(xs + w) - ys > 0 ? 3 : -3) }, einheiten: { x: 14, y: 14 } };
}
const scheitelPunkt = (xs, ys) => [{ x: xs, y: ys, farbe: FARBEN[1], r: 5.5 }];
const art = (a) => auswahlSchritt({ id: 'ar', titel: 'Öffnung', frage: 'Hat der Graph ein Minimum oder ein Maximum?', optionen: [{ id: 'min', text: 'Minimum (nach oben offen)' }, { id: 'max', text: 'Maximum (nach unten offen)' }], soll: a > 0 ? 'min' : 'max', tipps: ['Das Vorzeichen von \\(a\\) entscheidet: \\(a > 0\\) nach oben offen.'], loesung: a > 0 ? 'Minimum, da \\(a > 0\\).' : 'Maximum, da \\(a < 0\\).' });

// Normalform → Scheitelform
function vorwaerts(stufe) {
  const a = stufe === 'leicht' ? 1 : wahl([2, 3, -1, -2, 4]), d = nichtNull(-6, 6), e = nichtNull(-8, 8);
  const b = 2 * a * d, c = a * d * d + e;
  const xs = -d, ys = e;
  const f = (x) => a * x * x + b * x + c;
  const schritte = [];
  if (a !== 1) schritte.push(zahlSchritt({ id: 'a', titel: 'Faktor ausklammern', frage: `Klammere \\(${a}\\) aus den \\(x\\)-Gliedern aus: \\(${a}(x^2 + px) ${vz(c)}\\). Wie groß ist \\(p\\)?`, felder: [{ label: 'p =', soll: b / a }], tipps: [`\\(${b}x : ${a} = ?\\)`], loesung: `\\(p = ${b / a}\\)` }));
  const p = b / a;
  schritte.push(zahlSchritt({ id: 'erg', titel: 'Quadratische Ergänzung', frage: `Wie lautet die quadratische Ergänzung zu \\(x^2 ${vz(p)}x\\)?`, felder: [{ label: '', soll: d * d }], tipps: ['Halbiere die Zahl vor \\(x\\) und quadriere: \\(\\left(\\frac{p}{2}\\right)^2\\).'], loesung: `\\(\\left(\\frac{${p}}{2}\\right)^2 = ${d * d}\\)` }));
  schritte.push(zahlSchritt({ id: 'sf', titel: 'Scheitelform', frage: `Schreibe \\(f\\) als \\(${a === 1 ? '' : `${a}`}(x + d)^2 + e\\).`, felder: [{ label: 'd =', soll: d }, { label: 'e =', soll: e }], tipps: ['\\(x^2 + px + \\left(\\frac{p}{2}\\right)^2 = \\left(x + \\frac{p}{2}\\right)^2\\) – die Ergänzung wieder abziehen.'], loesung: `\\(f(x) = ${sf(a, d, e)}\\)` }));
  schritte.push(zahlSchritt({ id: 'S', titel: 'Scheitelpunkt', frage: 'Gib den Scheitelpunkt \\(S(x_S \\mid y_S)\\) an.', felder: [{ label: 'x_S =', soll: xs }, { label: 'y_S =', soll: ys }], tipps: ['In \\((x + d)^2\\) ist \\(x_S = -d\\) (Vorzeichen drehen).'], loesung: `\\(S(${xs} \\mid ${ys})\\)` , falsch: [{ werte: [d, e], hinweis: 'Das Vorzeichen von \\(d\\) dreht sich: \\(x_S = -d\\).' }] }));
  if (stufe !== 'leicht') schritte.push(art(a));
  const g = folge({ text: 'Bestimme die Scheitelform und den Scheitelpunkt.', tex: `f(x) = ${normal(a, b, c)}`, grafik: bild(f, xs, ys), schritte, grafikNach: (sid) => (sid === 'S' ? { punkte: scheitelPunkt(xs, ys) } : null) });
  return g;
}

// Rückwärts: Scheitelpunkt und Punkt gegeben
function rueckwaerts() {
  const xs = nichtNull(-4, 4), ys = nichtNull(-6, 6), a = wahl([1, 2, -1, -2, 3]), k = wahl([1, 2, 3]) * wahl([1, -1]);
  const px = xs + k, py = ys + a * k * k, b = -2 * a * xs, c = a * xs * xs + ys;
  const f = (x) => a * (x - xs) ** 2 + ys;
  return folge({
    text: 'Der Graph einer quadratischen Funktion hat den Scheitelpunkt \\(S\\) und verläuft durch den Punkt \\(P\\).', tex: [`S(${xs} \\mid ${ys})`, `P(${px} \\mid ${py})`],
    // gegeben sind nur S und P – die Parabel selbst ist das Ergebnis und erscheint erst nach dem letzten Schritt
    grafik: { funktionen: [], punkte: [{ x: xs, y: ys, label: 'S', farbe: FARBEN[1], r: 5.5 }, { x: px, y: py, label: 'P', farbe: FARBEN[1], r: 5.5 }], mitte: { x: (xs + px) / 2, y: (ys + py) / 2 }, einheiten: { x: 14, y: Math.max(14, Math.abs(py - ys) * 1.7 + 4) } },
    grafikNach: (sid) => (sid === 'n' ? { funktionen: [{ f, farbe: FARBEN[0] }] } : null),
    schritte: [
      zahlSchritt({ id: 'a', titel: 'Streckfaktor', frage: `Setze \\(P\\) in \\(f(x) = a(x ${vz(-xs)})^2 ${vz(ys)}\\) ein. Wie groß ist \\(a\\)?`, felder: [{ label: 'a =', soll: a }], tipps: [`\\(${py} = a \\cdot (${px} ${vz(-xs)})^2 ${vz(ys)}\\) nach \\(a\\) umstellen.`], loesung: `\\(a = \\frac{${py - ys}}{${k * k}} = ${a}\\)` }),
      zahlSchritt({ id: 'n', titel: 'Normalform', frage: 'Multipliziere die Klammer aus: \\(f(x) = ax^2 + bx + c\\).', felder: [{ label: 'b =', soll: b }, { label: 'c =', soll: c }], tipps: [`\\((x ${vz(-xs)})^2 = x^2 ${vz(-2 * xs)}x + ${xs * xs}\\), dann mit \\(${a}\\) malnehmen und \\(${ys}\\) addieren.`], loesung: `\\(f(x) = ${normal(a, b, c)}\\)` }),
    ],
  });
}

export const arten = [
  { id: 'ergaenzung', titel: 'Quadratische Ergänzung → Scheitelform' },
  { id: 'rueckwaerts', titel: 'Scheitelform → Normalform' },
];
export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = Math.random() < 0.5 ? 'ergaenzung' : 'rueckwaerts';
  if (art === 'rueckwaerts') return rueckwaerts();
  if (art === 'ergaenzung') return vorwaerts(stufe);
  if (stufe === 'schwer' && Math.random() < 0.5) return rueckwaerts();
  return vorwaerts(stufe);
}
