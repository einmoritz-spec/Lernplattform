// Trainer: Newton-Verfahren – Näherungswerte für Nullstellen

import { FARBEN } from '../../ui/grafik.js';
import { wahl, zufall } from '../gemeinsam.js';
import { folge, zahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Newton-Verfahren';
export const stufen = ['leicht', 'mittel', 'schwer'];

const d = (v) => String(+v.toFixed(4)).replace('.', '{,}');
const vz = (v) => (v < 0 ? `- ${-v}` : `+ ${v}`);

function bild(f, df, x0, x1) {
  const y0 = f(x0);
  return { funktionen: [{ f, farbe: FARBEN[0] }, { f: (x) => y0 + df(x0) * (x - x0), farbe: FARBEN[1] }], punkte: [{ x: x0, y: y0, farbe: '#0f172a', r: 5 }, { x: x1, y: 0, farbe: FARBEN[1], r: 5 }], mitte: { x: (x0 + x1) / 2, y: y0 / 3 }, einheiten: { x: Math.max(8, Math.abs(x1 - x0) * 5), y: Math.max(8, Math.abs(y0) * 2.6) } };
}
const t = 0.0011;
const anders = (liste, soll, tol) => liste.filter((e) => e.werte.every((v) => Number.isFinite(v)) && !e.werte.every((v, i) => Math.abs(v - soll[i]) < tol));
// typische Fehler beim Newton-Schritt von x aus: Plus statt Minus, Korrekturterm allein, Bruch gestürzt, falsche Ableitung
const schrittFehler = (f, df, x, zeigeX) => [
  { werte: [x + f(x) / df(x)], hinweis: 'Beim Newton-Verfahren wird der Korrekturterm abgezogen: \\(x_{n+1} = x_n - \\frac{f(x_n)}{f\'(x_n)}\\).' },
  { werte: [f(x) / df(x)], hinweis: `Das ist nur der Korrekturterm \\(\\frac{f(${zeigeX})}{f\'(${zeigeX})}\\). Er wird noch von \\(${zeigeX}\\) abgezogen.` },
  { werte: [x - df(x) / f(x)], hinweis: 'Im Bruch steht \\(f\\) oben und \\(f\'\\) unten, nicht umgekehrt.' },
  { werte: [x - f(x) / f(x)], hinweis: 'Im Nenner steht die Ableitung \\(f\'\\), nicht noch einmal \\(f\\).' },
  { werte: [x - f(x)], hinweis: 'Der Funktionswert muss noch durch den Wert der Ableitung geteilt werden.' },
];

export function neueAufgabe(stufe) {
  let f, df, ftex, dftex, x0;
  if (stufe === 'leicht') {
    const a = wahl([2, 3, 5, 6, 7, 10]); x0 = wahl([2, 3, 4]); if (x0 * x0 < a) x0 = Math.ceil(Math.sqrt(a)) + 1;
    f = (x) => x * x - a; df = (x) => 2 * x; ftex = `f(x) = x^2 - ${a}`; dftex = "f'(x) = 2x";
    const x1 = x0 - f(x0) / df(x0);
    return folge({ text: `Näherung für \\(\\sqrt{${a}}\\): Berechne mit dem Newton-Verfahren den Wert \\(x_1\\) ausgehend von \\(x_0 = ${x0}\\).`, tex: [ftex, dftex, 'x_{n+1} = x_n - \\frac{f(x_n)}{f\'(x_n)}'], grafik: bild(f, df, x0, x1), schritte: [
      zahlSchritt({ id: 'f', titel: 'Funktionswert', frage: `Berechne \\(f(x_0)\\) und \\(f'(x_0)\\) für \\(x_0 = ${x0}\\).`, felder: [{ label: 'f(x_0) =', soll: f(x0) }, { label: "f'(x_0) =", soll: df(x0) }], tipps: ['\\(x_0\\) in \\(f\\) und in die Ableitung einsetzen.', `\\(f(${x0}) = ${x0}^2 - ${a}\\) und \\(f'(${x0}) = 2 \\cdot ${x0}\\) – beide Werte getrennt ausrechnen.`], loesung: `\\(f(${x0}) = ${f(x0)},\\ f'(${x0}) = ${df(x0)}\\)`,
        falsch: anders([{ werte: [df(x0), f(x0)], hinweis: 'Die Werte sind vertauscht: zuerst \\(f(x_0)\\), dann \\(f\'(x_0)\\).' }, { werte: [x0 * x0, df(x0)], hinweis: `Bei \\(f(x_0)\\) fehlt noch \\(-${a}\\).` }, { werte: [f(x0), x0], hinweis: 'Die Ableitung von \\(x^2\\) ist \\(2x\\): Der Exponent kommt als Faktor nach vorne.' }, { werte: [f(x0), f(x0)], hinweis: 'Für \\(f\'(x_0)\\) brauchst du die Ableitung \\(f\'(x) = 2x\\), nicht noch einmal \\(f\\).' }], [f(x0), df(x0)], 1e-6) }),
      zahlSchritt({ id: 'x1', titel: 'Erste Näherung', frage: 'Berechne \\(x_1\\) (auf drei Nachkommastellen).', felder: [{ label: 'x_1 =', soll: x1 }], tol: t, tipps: ['\\(x_1 = x_0 - \\frac{f(x_0)}{f\'(x_0)}\\)', `Setze die Werte aus Schritt 1 ein: \\(x_1 = ${x0} - \\frac{f(${x0})}{f'(${x0})}\\). Erst den Bruch ausrechnen, dann von \\(${x0}\\) abziehen.`], loesung: `\\(x_1 = ${x0} - \\frac{${f(x0)}}{${df(x0)}} = ${d(x1)}\\)`, falsch: anders(schrittFehler(f, df, x0, 'x_0'), [x1], t) }),
    ] });
  }
  if (stufe === 'mittel') {
    const a = wahl([2, 3, 5]); x0 = wahl([1, 2]); const c = a * 3;
    f = (x) => x ** 3 - c; df = (x) => 3 * x * x; ftex = `f(x) = x^3 - ${c}`; dftex = "f'(x) = 3x^2";
    const x1 = x0 - f(x0) / df(x0), x2 = x1 - f(x1) / df(x1);
    return folge({ text: `Bestimme eine Nullstelle von \\(f\\) näherungsweise: zwei Schritte des Newton-Verfahrens mit \\(x_0 = ${x0}\\) (auf drei Nachkommastellen runden).`, tex: [ftex, dftex], grafik: bild(f, df, x0, x1), schritte: [
      zahlSchritt({ id: 'x1', titel: 'Erste Näherung', frage: 'Berechne \\(x_1\\).', felder: [{ label: 'x_1 =', soll: x1 }], tol: t, tipps: ['\\(x_1 = x_0 - \\frac{f(x_0)}{f\'(x_0)}\\)', `Berechne zuerst \\(f(${x0}) = ${x0}^3 - ${c}\\) und \\(f'(${x0}) = 3 \\cdot ${x0}^2\\), dann \\(x_1 = ${x0} - \\frac{f(${x0})}{f'(${x0})}\\).`], loesung: `\\(x_1 = ${x0} - \\frac{${f(x0)}}{${df(x0)}} = ${d(x1)}\\)`, falsch: anders(schrittFehler(f, df, x0, 'x_0'), [x1], t) }),
      zahlSchritt({ id: 'x2', titel: 'Zweite Näherung', frage: 'Berechne \\(x_2\\) mit dem ungerundeten \\(x_1\\) bzw. mit dem Taschenrechner-Speicher.', felder: [{ label: 'x_2 =', soll: x2 }], tol: 0.0031, tipps: ['Wieder dieselbe Formel, jetzt mit \\(x_1\\) statt \\(x_0\\).', `\\(x_2 = x_1 - \\frac{f(x_1)}{f'(x_1)}\\) mit \\(f(x_1) = x_1^3 - ${c}\\) und \\(f'(x_1) = 3x_1^2\\), \\(x_1 \\approx ${d(x1)}\\).`], loesung: `\\(x_2 \\approx ${d(x2)}\\)`,
        falsch: anders([...schrittFehler(f, df, x1, 'x_1'), { werte: [x0 - f(x1) / df(x1)], hinweis: 'Neu gestartet wird bei \\(x_1\\): \\(x_2 = x_1 - \\ldots\\), nicht von \\(x_0\\) aus.' }, { werte: [x1 - f(x0) / df(x0)], hinweis: 'Funktionswert und Ableitung werden jetzt an der Stelle \\(x_1\\) berechnet, nicht mehr an \\(x_0\\).' }, { werte: [x1 - f(x1) / df(x0)], hinweis: 'Auch die Ableitung wird an der neuen Stelle \\(x_1\\) ausgewertet.' }], [x2], 0.0031) }),
    ] });
  }
  // schwer: f(x) = x^3 + p x - q, Startwert und Fehlerabschätzung durch Probe
  const p = zufall(1, 3), q = zufall(2, 6); x0 = 1;
  f = (x) => x ** 3 + p * x - q; df = (x) => 3 * x * x + p; ftex = `f(x) = x^3 ${vz(p)}x - ${q}`; dftex = `f'(x) = 3x^2 + ${p}`;
  const x1 = x0 - f(x0) / df(x0), x2 = x1 - f(x1) / df(x1);
  return folge({ text: 'Zeige: \\(f\\) hat im Intervall \\([0;\\,3]\\) eine Nullstelle, und nähere sie mit dem Newton-Verfahren (Start \\(x_0 = 1\\)).', tex: [ftex, dftex], grafik: bild(f, df, x0, x1), schritte: [
    zahlSchritt({ id: 'vz', titel: 'Vorzeichenwechsel', frage: 'Berechne \\(f(0)\\) und \\(f(3)\\). Ein Vorzeichenwechsel zeigt (wegen Stetigkeit) eine Nullstelle.', felder: [{ label: 'f(0) =', soll: f(0) }, { label: 'f(3) =', soll: f(3) }], tipps: ['Zwischenwertsatz: Hat die stetige Funktion \\(f\\) an den beiden Intervallenden verschiedene Vorzeichen, liegt dazwischen eine Nullstelle.', `Setze \\(x = 0\\) und \\(x = 3\\) in \\(f\\) ein: \\(f(3) = 3^3 ${vz(p)} \\cdot 3 - ${q}\\). Beachte \\(3^3 = 27\\), nicht \\(3 \\cdot 3\\).`], loesung: `\\(f(0) = ${f(0)},\\ f(3) = ${f(3)}\\)`,
      falsch: anders([{ werte: [f(3), f(0)], hinweis: 'Die Werte sind vertauscht: zuerst \\(f(0)\\), dann \\(f(3)\\).' }, { werte: [0, f(3)], hinweis: 'Für \\(x = 0\\) bleibt nur die Konstante \\(-' + q + '\\) übrig – sie fällt nicht weg.' }, { werte: [f(0), 27 + 3 * p], hinweis: `Bei \\(f(3)\\) fehlt noch \\(-${q}\\).` }, { werte: [f(0), 9 + 3 * p - q], hinweis: 'Achtung: \\(3^3 = 27\\), nicht \\(3 \\cdot 3 = 9\\).' }], [f(0), f(3)], 1e-6) }),
    zahlSchritt({ id: 'x1', titel: 'Erste Näherung', frage: 'Berechne \\(x_1\\) (drei Nachkommastellen).', felder: [{ label: 'x_1 =', soll: x1 }], tol: t, tipps: ['\\(x_1 = x_0 - \\frac{f(x_0)}{f\'(x_0)}\\)', `Berechne zuerst \\(f(1) = 1 ${vz(p)} - ${q}\\) und \\(f'(1) = 3 + ${p}\\), dann \\(x_1 = 1 - \\frac{f(1)}{f'(1)}\\).`], loesung: `\\(x_1 = ${d(x1)}\\)`, falsch: anders(schrittFehler(f, df, x0, 'x_0'), [x1], t) }),
    zahlSchritt({ id: 'x2', titel: 'Zweite Näherung', frage: 'Berechne \\(x_2\\) (drei Nachkommastellen).', felder: [{ label: 'x_2 =', soll: x2 }], tol: 0.0031, tipps: ['Dieselbe Formel mit \\(x_1\\).', `\\(x_2 = x_1 - \\frac{f(x_1)}{f'(x_1)}\\) mit \\(f(x_1) = x_1^3 ${vz(p)}x_1 - ${q}\\) und \\(f'(x_1) = 3x_1^2 + ${p}\\), \\(x_1 \\approx ${d(x1)}\\).`], loesung: `\\(x_2 \\approx ${d(x2)}\\)`,
    falsch: anders([...schrittFehler(f, df, x1, 'x_1'), { werte: [x0 - f(x1) / df(x1)], hinweis: 'Neu gestartet wird bei \\(x_1\\): \\(x_2 = x_1 - \\ldots\\), nicht von \\(x_0\\) aus.' }, { werte: [x1 - f(x0) / df(x0)], hinweis: 'Funktionswert und Ableitung werden jetzt an der Stelle \\(x_1\\) berechnet, nicht mehr an \\(x_0\\).' }], [x2], 0.0031) }),
  ] });
}
