// Trainer: Newton-Verfahren – Näherungswerte für Nullstellen

import { FARBEN } from '../../ui/grafik.js';
import { wahl, zufall, artZweig } from '../gemeinsam.js';
import { folge, zahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Newton-Verfahren';
export const stufen = ['leicht', 'mittel', 'schwer'];

const d = (v) => String(+v.toFixed(4)).replace('.', '{,}');
const vz = (v) => (v < 0 ? `- ${-v}` : `+ ${v}`);

// Zu Beginn nur der Graph und der Startpunkt; Tangenten und Näherungen erscheinen erst nach dem passenden Schritt
function fenster(f, df, x0, xr) {
  const y0 = f(x0);
  return { mitte: { x: (x0 + xr) / 2, y: y0 / 3 }, einheiten: { x: Math.max(8, Math.abs(xr - x0) * 6), y: Math.max(8, Math.abs(y0) * 2.6) } };
}
function bild(f, df, x0, xr) {
  return { funktionen: [{ f, farbe: FARBEN[0] }], punkte: [{ x: x0, y: f(x0), farbe: '#0f172a', r: 5 }], ...fenster(f, df, x0, xr) };
}
function tangente(f, df, x) { const y = f(x); return { f: (u) => y + df(x) * (u - x), farbe: FARBEN[1] }; }
function nach(f, df, x0, x1, x2, zweimal) {
  const t1 = tangente(f, df, x0), P0 = { x: x0, y: f(x0), farbe: '#0f172a', r: 5 };
  const stufe1 = { funktionen: [{ f, farbe: FARBEN[0] }, t1], punkte: [P0, { x: x1, y: 0, farbe: FARBEN[1], r: 5 }] };
  const stufe2 = { funktionen: [{ f, farbe: FARBEN[0] }, t1, { ...tangente(f, df, x1), farbe: FARBEN[2] }], punkte: [P0, { x: x1, y: f(x1), farbe: '#0f172a', r: 4 }, { x: x1, y: 0, farbe: FARBEN[1], r: 5 }, { x: x2, y: 0, farbe: FARBEN[2], r: 5 }] };
  return (sid) => (sid === 'x1' ? stufe1 : zweimal && sid === 'x2' ? stufe2 : null);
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


const wurzel = (f, df, x) => { for (let i = 0; i < 40; i++) x -= f(x) / df(x); return x; };

// Polynom-Anzeige: Beiwert 1 ohne "1", Vorzeichen als Rechenzeichen
const lin = (p) => (p === 1 ? '+ x' : p === -1 ? '- x' : `${p < 0 ? '-' : '+'} ${Math.abs(p)}x`);

// Verfahren mit f(x) = x^2 - a
function wurzelAufgabe(a, x0, textvariante) {
  const f = (x) => x * x - a, df = (x) => 2 * x;
  const x1 = x0 - f(x0) / df(x0), xr = Math.sqrt(a);
  const texte = [
    `Näherung für \\(\\sqrt{${a}}\\): Berechne mit dem Newton-Verfahren den Wert \\(x_1\\) ausgehend von \\(x_0 = ${x0}\\).`,
    `\\(\\sqrt{${a}}\\) ist die positive Nullstelle von \\(f\\). Bestimme mit dem Newton-Verfahren die Näherung \\(x_1\\) mit dem Startwert \\(x_0 = ${x0}\\).`,
    `Bestimme einen Näherungswert für \\(\\sqrt{${a}}\\): Führe einen Schritt des Newton-Verfahrens mit \\(x_0 = ${x0}\\) aus.`,
  ];
  return folge({ text: texte[textvariante], tex: [`f(x) = x^2 - ${a}`, "f'(x) = 2x", 'x_{n+1} = x_n - \\frac{f(x_n)}{f\'(x_n)}'], grafik: bild(f, df, x0, xr), grafikNach: nach(f, df, x0, x1, x1, false), schritte: [
    zahlSchritt({ id: 'f', titel: 'Funktionswert', frage: `Berechne \\(f(x_0)\\) und \\(f'(x_0)\\) für \\(x_0 = ${x0}\\).`, felder: [{ label: 'f(x_0) =', soll: f(x0) }, { label: "f'(x_0) =", soll: df(x0) }], tipps: ['\\(x_0\\) in \\(f\\) und in die Ableitung einsetzen.', `\\(f(${x0}) = ${x0}^2 - ${a}\\) und \\(f'(${x0}) = 2 \\cdot ${x0}\\) – beide Werte getrennt ausrechnen.`], loesung: `\\(f(${x0}) = ${f(x0)},\\ f'(${x0}) = ${df(x0)}\\)`,
      falsch: anders([{ werte: [df(x0), f(x0)], hinweis: 'Die Werte sind vertauscht: zuerst \\(f(x_0)\\), dann \\(f\'(x_0)\\).' }, { werte: [x0 * x0, df(x0)], hinweis: `Bei \\(f(x_0)\\) fehlt noch \\(-${a}\\).` }, { werte: [f(x0), x0], hinweis: 'Die Ableitung von \\(x^2\\) ist \\(2x\\): Der Exponent kommt als Faktor nach vorne.' }, { werte: [f(x0), f(x0)], hinweis: 'Für \\(f\'(x_0)\\) brauchst du die Ableitung \\(f\'(x) = 2x\\), nicht noch einmal \\(f\\).' }], [f(x0), df(x0)], 1e-6) }),
    zahlSchritt({ id: 'x1', titel: 'Erste Näherung', frage: 'Berechne \\(x_1\\) (auf drei Nachkommastellen).', felder: [{ label: 'x_1 =', soll: x1 }], tol: t, tipps: ['\\(x_1 = x_0 - \\frac{f(x_0)}{f\'(x_0)}\\)', `Setze die Werte aus Schritt 1 ein: \\(x_1 = ${x0} - \\frac{f(${x0})}{f'(${x0})}\\). Erst den Bruch ausrechnen, dann von \\(${x0}\\) abziehen.`], loesung: `\\(x_1 = ${x0} - \\frac{${f(x0)}}{${df(x0)}} = ${d(x1)}\\)`, falsch: anders(schrittFehler(f, df, x0, 'x_0'), [x1], t) }),
  ] });
}

// zwei Schritte für eine Funktion mit Termdarstellung (ftex, dftex, subF, subDf)
function zweiSchritte({ text, f, df, ftex, dftex, subF, subDf, x0, extra = [], vorSchritte = [] }) {
  const x1 = x0 - f(x0) / df(x0), x2 = x1 - f(x1) / df(x1), xr = wurzel(f, df, x0);
  return folge({ text, tex: [ftex, dftex], grafik: bild(f, df, x0, xr), grafikNach: nach(f, df, x0, x1, x2, true), schritte: [
    ...vorSchritte,
    zahlSchritt({ id: 'x1', titel: 'Erste Näherung', frage: 'Berechne \\(x_1\\) (auf drei Nachkommastellen).', felder: [{ label: 'x_1 =', soll: x1 }], tol: t, tipps: ['\\(x_1 = x_0 - \\frac{f(x_0)}{f\'(x_0)}\\)', `Berechne zuerst \\(f(${x0}) = ${subF(x0)}\\) und \\(f'(${x0}) = ${subDf(x0)}\\), dann \\(x_1 = ${x0} - \\frac{f(${x0})}{f'(${x0})}\\).`], loesung: `\\(x_1 = ${x0} - \\frac{${f(x0)}}{${df(x0)}} = ${d(x1)}\\)`, falsch: anders(schrittFehler(f, df, x0, 'x_0'), [x1], t) }),
    zahlSchritt({ id: 'x2', titel: 'Zweite Näherung', frage: 'Berechne \\(x_2\\) mit dem ungerundeten \\(x_1\\) bzw. mit dem Taschenrechner-Speicher (drei Nachkommastellen).', felder: [{ label: 'x_2 =', soll: x2 }], tol: 0.0031, tipps: ['Wieder dieselbe Formel, jetzt mit \\(x_1\\) statt \\(x_0\\).', `\\(x_2 = x_1 - \\frac{f(x_1)}{f'(x_1)}\\) mit \\(f(x_1) = ${subF('x_1')}\\) und \\(f'(x_1) = ${subDf('x_1')}\\), \\(x_1 \\approx ${d(x1)}\\).`], loesung: `\\(x_2 \\approx ${d(x2)}\\)`,
      falsch: anders([...schrittFehler(f, df, x1, 'x_1'), { werte: [x0 - f(x1) / df(x1)], hinweis: 'Neu gestartet wird bei \\(x_1\\): \\(x_2 = x_1 - \\ldots\\), nicht von \\(x_0\\) aus.' }, { werte: [x1 - f(x0) / df(x0)], hinweis: 'Funktionswert und Ableitung werden jetzt an der Stelle \\(x_1\\) berechnet, nicht mehr an \\(x_0\\).' }, { werte: [x1 - f(x1) / df(x0)], hinweis: 'Auch die Ableitung wird an der neuen Stelle \\(x_1\\) ausgewertet.' }], [x2], 0.0031) }),
  ] });
}

export const arten = [
  { id: 'wurzel', titel: 'Wurzeln näherungsweise berechnen' },
  { id: 'polynom', titel: 'Nullstellen von Polynomen' },
  { id: 'intervall', titel: 'Vorzeichenwechsel und Newton' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { wurzel: 'leicht', polynom: 'mittel', intervall: 'schwer' }, stufe));
  if (stufe === 'leicht') {
    // a keine Quadratzahl; Startwert nahe an √a
    let a;
    do a = zufall(2, 50); while (Number.isInteger(Math.sqrt(a)));
    const x0 = wahl([Math.round(Math.sqrt(a)), Math.ceil(Math.sqrt(a))]);
    return wurzelAufgabe(a, x0, zufall(0, 2));
  }
  if (stufe === 'mittel') {
    if (wahl([0, 1]) === 0) {
      // x^3 - c, Startwert = gerundete dritte Wurzel
      let c;
      do c = zufall(2, 30); while (Number.isInteger(Math.cbrt(c)));
      const x0 = Math.round(Math.cbrt(c));
      return zweiSchritte({ text: wahl([`Bestimme eine Nullstelle von \\(f\\) näherungsweise: zwei Schritte des Newton-Verfahrens mit \\(x_0 = ${x0}\\) (auf drei Nachkommastellen runden).`, `Näherung für \\(\\sqrt[3]{${c}}\\): Führe zwei Schritte des Newton-Verfahrens mit \\(x_0 = ${x0}\\) aus (auf drei Nachkommastellen runden).`]),
        f: (x) => x ** 3 - c, df: (x) => 3 * x * x, ftex: `f(x) = x^3 - ${c}`, dftex: "f'(x) = 3x^2", subF: (s) => `${s}^3 - ${c}`, subDf: (s) => `3 \\cdot ${s}^2`, x0 });
    }
    // x^2 + p x - q: positive Nullstelle, Start rechts davon (nahe bei, f'(x0) > 0)
    let p, q, xr;
    do { p = zufall(-4, 4); q = zufall(2, 14); xr = (-p + Math.sqrt(p * p + 4 * q)) / 2; } while (p === 0 || Math.abs(xr - Math.round(xr)) < 0.1);
    const x0 = Math.ceil(xr);
    return zweiSchritte({ text: `Bestimme die positive Nullstelle von \\(f\\) näherungsweise: zwei Schritte des Newton-Verfahrens mit \\(x_0 = ${x0}\\) (auf drei Nachkommastellen runden).`,
      f: (x) => x * x + p * x - q, df: (x) => 2 * x + p, ftex: `f(x) = x^2 ${lin(p)} - ${q}`, dftex: `f'(x) = 2x ${vz(p)}`, subF: (s) => `${s}^2 ${vz(p)} \\cdot ${s} - ${q}`, subDf: (s) => `2 \\cdot ${s} ${vz(p)}`, x0 });
  }
  // schwer: f(x) = x^3 + p x - q (streng monoton wachsend, genau eine Nullstelle); Intervall und Startwert aus der Lage der Nullstelle
  let p, q, xr, x0;
  do {
    p = zufall(1, 5); q = zufall(2, 40);
    const g = (x) => x ** 3 + p * x - q;
    let lo = 0, hi = 5; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (g(m) < 0) lo = m; else hi = m; }
    xr = lo; x0 = Math.round(xr);
  } while (x0 < 1 || Math.abs(xr - x0) < 0.08 || xr > 3.9);
  const f = (x) => x ** 3 + p * x - q, df = (x) => 3 * x * x + p, m = Math.ceil(xr);
  const ftex = `f(x) = x^3 ${lin(p)} - ${q}`;
  const vor = zahlSchritt({ id: 'vz', titel: 'Vorzeichenwechsel', frage: `Berechne \\(f(0)\\) und \\(f(${m})\\). Ein Vorzeichenwechsel zeigt (wegen Stetigkeit) eine Nullstelle.`, felder: [{ label: 'f(0) =', soll: f(0) }, { label: `f(${m}) =`, soll: f(m) }], tipps: ['Zwischenwertsatz: Hat die stetige Funktion \\(f\\) an den beiden Intervallenden verschiedene Vorzeichen, liegt dazwischen eine Nullstelle.', `Setze \\(x = 0\\) und \\(x = ${m}\\) in \\(f\\) ein: \\(f(${m}) = ${m}^3 ${vz(p)} \\cdot ${m} - ${q}\\). Beachte \\(${m}^3 = ${m ** 3}\\), nicht \\(${m} \\cdot ${m}\\).`], loesung: `\\(f(0) = ${f(0)},\\ f(${m}) = ${f(m)}\\)`,
    falsch: anders([{ werte: [f(m), f(0)], hinweis: `Die Werte sind vertauscht: zuerst \\(f(0)\\), dann \\(f(${m})\\).` }, { werte: [0, f(m)], hinweis: `Für \\(x = 0\\) bleibt nur die Konstante \\(-${q}\\) übrig – sie fällt nicht weg.` }, { werte: [f(0), m ** 3 + p * m], hinweis: `Bei \\(f(${m})\\) fehlt noch \\(-${q}\\).` }, { werte: [f(0), m * m + p * m - q], hinweis: `Achtung: \\(${m}^3 = ${m ** 3}\\), nicht \\(${m} \\cdot ${m} = ${m * m}\\).` }], [f(0), f(m)], 1e-6) });
  return zweiSchritte({ text: `Zeige: \\(f\\) hat im Intervall \\([0;\\,${m}]\\) eine Nullstelle, und nähere sie mit dem Newton-Verfahren (Start \\(x_0 = ${x0}\\)).`, f, df, ftex, dftex: `f'(x) = 3x^2 + ${p}`, subF: (s) => `${s}^3 ${vz(p)} \\cdot ${s} - ${q}`, subDf: (s) => `3 \\cdot ${s}^2 + ${p}`, x0, vorSchritte: [vor] });
}
