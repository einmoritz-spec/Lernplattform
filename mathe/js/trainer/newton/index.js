// Trainer: Newton-Verfahren – Näherungswerte für Nullstellen

import { FARBEN } from '../../ui/grafik.js';
import { wahl, zufall, mischen } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt, termSchritt, stellen } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Newton-Verfahren';
export const stufen = ['leicht', 'mittel', 'schwer'];

const d = (v) => String(+v.toFixed(4)).replace('.', '{,}');
// „= 1,5“ oder „≈ 1,4167“
const gl = (v) => `${Math.abs(v - +v.toFixed(4)) < 1e-9 ? '=' : '\\approx'} ${d(v)}`;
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
    zahlSchritt({ id: 'x1', titel: 'Erste Näherung', frage: 'Berechne \\(x_1\\) (auf drei Nachkommastellen).', felder: [{ label: 'x_1 =', soll: x1 }], tol: t, tipps: ['\\(x_1 = x_0 - \\frac{f(x_0)}{f\'(x_0)}\\)', `Setze die Werte aus Schritt 1 ein: \\(x_1 = ${x0} - \\frac{f(${x0})}{f'(${x0})}\\). Erst den Bruch ausrechnen, dann von \\(${x0}\\) abziehen.`], loesung: `\\(x_1 = ${x0} - \\frac{${d(f(x0))}}{${d(df(x0))}} ${gl(x1)}\\)`, falsch: anders(schrittFehler(f, df, x0, 'x_0'), [x1], t) }),
  ] });
}

// zwei Schritte für eine Funktion mit Termdarstellung (ftex, dftex, subF, subDf)
function zweiSchritte({ text, f, df, ftex, dftex, subF, subDf, x0, vorSchritte = [] }) {
  const x1 = x0 - f(x0) / df(x0), x2 = x1 - f(x1) / df(x1), xr = wurzel(f, df, x0);
  return folge({ text, tex: [ftex, dftex], grafik: bild(f, df, x0, xr), grafikNach: nach(f, df, x0, x1, x2, true), schritte: [
    ...vorSchritte,
    zahlSchritt({ id: 'x1', titel: 'Erste Näherung', frage: 'Berechne \\(x_1\\) (auf drei Nachkommastellen).', felder: [{ label: 'x_1 =', soll: x1 }], tol: t, tipps: ['\\(x_1 = x_0 - \\frac{f(x_0)}{f\'(x_0)}\\)', `Berechne zuerst \\(f(${x0}) = ${subF(x0)}\\) und \\(f'(${x0}) = ${subDf(x0)}\\), dann \\(x_1 = ${x0} - \\frac{f(${x0})}{f'(${x0})}\\).`], loesung: `\\(x_1 = ${x0} - \\frac{${d(f(x0))}}{${d(df(x0))}} ${gl(x1)}\\)`, falsch: anders(schrittFehler(f, df, x0, 'x_0'), [x1], t) }),
    zahlSchritt({ id: 'x2', titel: 'Zweite Näherung', frage: 'Berechne \\(x_2\\) mit dem ungerundeten \\(x_1\\) bzw. mit dem Taschenrechner-Speicher (drei Nachkommastellen).', felder: [{ label: 'x_2 =', soll: x2 }], tol: 0.0031, tipps: ['Wieder dieselbe Formel, jetzt mit \\(x_1\\) statt \\(x_0\\).', `\\(x_2 = x_1 - \\frac{f(x_1)}{f'(x_1)}\\) mit \\(f(x_1) = ${subF('x_1')}\\) und \\(f'(x_1) = ${subDf('x_1')}\\), \\(x_1 \\approx ${d(x1)}\\).`], loesung: `\\(x_2 = ${d(x1)} - \\frac{f(${d(x1)})}{f'(${d(x1)})} \\approx ${d(x2)}\\)`,
      falsch: anders([...schrittFehler(f, df, x1, 'x_1'), { werte: [x0 - f(x1) / df(x1)], hinweis: 'Neu gestartet wird bei \\(x_1\\): \\(x_2 = x_1 - \\ldots\\), nicht von \\(x_0\\) aus.' }, { werte: [x1 - f(x0) / df(x0)], hinweis: 'Funktionswert und Ableitung werden jetzt an der Stelle \\(x_1\\) berechnet, nicht mehr an \\(x_0\\).' }, { werte: [x1 - f(x1) / df(x0)], hinweis: 'Auch die Ableitung wird an der neuen Stelle \\(x_1\\) ausgewertet.' }], [x2], 0.0031) }),
  ] });
}

export const arten = [
  { id: 'wurzel', titel: 'Wurzeln näherungsweise berechnen' },
  { id: 'polynom', titel: 'Nullstellen von Polynomen' },
  { id: 'intervall', titel: 'Vorzeichenwechsel und Newton' },
];

const HOCH = { 2: 'x^2', 3: 'x^3', 4: 'x^4' };
const wurzelTex = (n, a) => (n === 2 ? `\\sqrt{${a}}` : `\\sqrt[${n}]{${a}}`);

// Schritt „Welche Funktion hat die gesuchte Zahl als Nullstelle?“
function funktionWaehlen(n, a) {
  const richtig = `f(x) = ${HOCH[n]} - ${a}`;
  return auswahlSchritt({ id: 'fterm', titel: 'Passende Funktion', frage: `Das Newton-Verfahren sucht Nullstellen. Welche Funktion hat \\(${wurzelTex(n, a)}\\) als Nullstelle?`,
    optionen: mischen([{ id: 'ok', text: `\\(${richtig}\\)` }, { id: 'plus', text: `\\(f(x) = ${HOCH[n]} + ${a}\\)` }, { id: 'lin', text: `\\(f(x) = x - ${a}\\)` }, { id: 'um', text: `\\(f(x) = ${n}x - ${a}\\)` }]), soll: 'ok',
    tipps: [`Setze \\(x = ${wurzelTex(n, a)}\\) an und forme so um, dass die Wurzel verschwindet.`, `Aus \\(x = ${wurzelTex(n, a)}\\) folgt \\(${HOCH[n]} = ${a}\\). Bringe alles auf eine Seite.`],
    hinweise: { plus: `\\(${HOCH[n]} + ${a} = 0\\) hieße \\(${HOCH[n]} = -${a}\\).`, lin: `Diese Gerade hat die Nullstelle \\(${a}\\), nicht \\(${wurzelTex(n, a)}\\).`, um: `„Hoch ${n}“ ist nicht „mal ${n}“.` },
    loesung: `\\(x = ${wurzelTex(n, a)} \\Rightarrow ${HOCH[n]} - ${a} = 0\\)` });
}

// leicht: ein Schritt; mittel: zwei Schritte mit x² − a; schwer: höhere Wurzel, Funktion selbst finden
function wurzelArt(stufe) {
  let a;
  if (stufe !== 'schwer') {
    do a = zufall(2, 60); while (Number.isInteger(Math.sqrt(a)));
    if (stufe === 'leicht') return wurzelAufgabe(a, wahl([Math.round(Math.sqrt(a)), Math.ceil(Math.sqrt(a))]), zufall(0, 2));
    const x0 = Math.ceil(Math.sqrt(a));
    return zweiSchritte({ text: `Berechne \\(\\sqrt{${a}}\\) näherungsweise: zwei Schritte des Newton-Verfahrens mit \\(x_0 = ${x0}\\) (auf drei Nachkommastellen runden).`,
      f: (x) => x * x - a, df: (x) => 2 * x, ftex: `f(x) = x^2 - ${a}`, dftex: "f'(x) = 2x", subF: (z) => `${z}^2 - ${a}`, subDf: (z) => `2 \\cdot ${z}`, x0 });
  }
  const n = wahl([3, 4]);
  do a = zufall(3, n === 3 ? 60 : 90); while (Math.abs(Math.round(a ** (1 / n)) - a ** (1 / n)) < 0.12);
  const x0 = Math.max(1, Math.round(a ** (1 / n)));
  const df = (x) => n * x ** (n - 1);
  const f = (x) => x ** n - a, x1 = x0 - f(x0) / df(x0), x2 = x1 - f(x1) / df(x1);
  const r = a ** (1 / n);
  return folge({ text: `Bestimme \\(${wurzelTex(n, a)}\\) näherungsweise mit zwei Schritten des Newton-Verfahrens. Starte bei \\(x_0 = ${x0}\\) und runde auf drei Nachkommastellen.`, grafik: bild(f, df, x0, r), grafikNach: nach(f, df, x0, x1, x2, true), schritte: [
    funktionWaehlen(n, a),
    zahlSchritt({ id: 'x1', titel: 'Erste Näherung', frage: 'Berechne \\(x_1\\) (auf drei Nachkommastellen).', felder: [{ label: 'x_1 =', soll: x1 }], tol: t, tipps: ["\\(x_1 = x_0 - \\frac{f(x_0)}{f'(x_0)}\\)", `\\(f'(x) = ${n}x^{${n - 1}}\\). Setze \\(x_0 = ${x0}\\) in \\(f\\) und \\(f'\\) ein.`], loesung: `\\(x_1 = ${x0} - \\frac{${f(x0)}}{${df(x0)}} ${gl(x1)}\\)`, falsch: anders(schrittFehler(f, df, x0, 'x_0'), [x1], t) }),
    zahlSchritt({ id: 'x2', titel: 'Zweite Näherung', frage: 'Berechne \\(x_2\\) (auf drei Nachkommastellen).', felder: [{ label: 'x_2 =', soll: x2 }], tol: 0.0031, tipps: ['Dieselbe Formel, jetzt mit \\(x_1\\).', `\\(x_1 \\approx ${d(x1)}\\): Setze diesen Wert in \\(f\\) und \\(f'\\) ein.`], loesung: `\\(x_2 \\approx ${d(x2)}\\)`, falsch: anders([...schrittFehler(f, df, x1, 'x_1'), { werte: [x1 - f(x1) / df(x0)], hinweis: 'Auch die Ableitung wird an der neuen Stelle \\(x_1\\) ausgewertet.' }], [x2], 0.0031) }),
  ] });
}

// positive Nullstelle von x² + p x − q, Start rechts davon
function quadratDaten() {
  let p, q, xr;
  do { p = zufall(-4, 4); q = zufall(2, 14); xr = (-p + Math.sqrt(p * p + 4 * q)) / 2; } while (p === 0 || Math.abs(xr - Math.round(xr)) < 0.1);
  return { p, q, x0: Math.ceil(xr), xr };
}

// leicht: ein Schritt; mittel: zwei Schritte; schwer: Schnittstelle zweier Graphen
function polynomArt(stufe) {
  if (stufe === 'leicht') {
    const { p, q, x0, xr } = quadratDaten();
    const f = (x) => x * x + p * x - q, df = (x) => 2 * x + p, x1 = x0 - f(x0) / df(x0);
    return folge({ text: `Führe für \\(f\\) einen Schritt des Newton-Verfahrens mit \\(x_0 = ${x0}\\) aus.`, tex: [`f(x) = x^2 ${lin(p)} - ${q}`], grafik: bild(f, df, x0, xr), grafikNach: nach(f, df, x0, x1, x1, false), schritte: [
      zahlSchritt({ id: 'f', titel: 'Funktionswert und Steigung', frage: `Berechne \\(f(${x0})\\) und \\(f'(${x0})\\).`, felder: [{ label: `f(${x0}) =`, soll: f(x0) }, { label: `f'(${x0}) =`, soll: df(x0) }], tipps: ["Leite zuerst \\(f\\) ab, dann \\(x_0\\) in \\(f\\) und \\(f'\\) einsetzen.", `\\(f'(x) = 2x ${vz(p)}\\)`], loesung: `\\(f(${x0}) = ${f(x0)},\\ f'(${x0}) = ${df(x0)}\\)`,
        falsch: anders([{ werte: [df(x0), f(x0)], hinweis: 'Die Werte sind vertauscht.' }, { werte: [f(x0), 2 * x0], hinweis: 'Beim Ableiten liefert auch der lineare Summand einen Beitrag.' }], [f(x0), df(x0)], 1e-6) }),
      zahlSchritt({ id: 'x1', titel: 'Erste Näherung', frage: 'Berechne \\(x_1\\) (auf drei Nachkommastellen).', felder: [{ label: 'x_1 =', soll: x1 }], tol: t, tipps: ["\\(x_1 = x_0 - \\frac{f(x_0)}{f'(x_0)}\\)", `\\(x_1 = ${x0} - \\frac{${f(x0)}}{${df(x0)}}\\)`], loesung: `\\(x_1 = ${x0} - \\frac{${f(x0)}}{${df(x0)}} ${gl(x1)}\\)`, falsch: anders(schrittFehler(f, df, x0, 'x_0'), [x1], t) }),
    ] });
  }
  if (stufe === 'mittel') {
    if (wahl([0, 1]) === 0) {
      let c;
      do c = zufall(2, 30); while (Math.abs(Math.cbrt(c) - Math.round(Math.cbrt(c))) < 0.05);
      const x0 = Math.round(Math.cbrt(c));
      return zweiSchritte({ text: `Bestimme die Nullstelle von \\(f\\) näherungsweise: zwei Schritte des Newton-Verfahrens mit \\(x_0 = ${x0}\\) (auf drei Nachkommastellen runden).`,
        f: (x) => x ** 3 - c, df: (x) => 3 * x * x, ftex: `f(x) = x^3 - ${c}`, dftex: "f'(x) = 3x^2", subF: (z) => `${z}^3 - ${c}`, subDf: (z) => `3 \\cdot ${z}^2`, x0 });
    }
    const { p, q, x0 } = quadratDaten();
    return zweiSchritte({ text: `Bestimme die positive Nullstelle von \\(f\\) näherungsweise: zwei Schritte des Newton-Verfahrens mit \\(x_0 = ${x0}\\) (auf drei Nachkommastellen runden).`,
      f: (x) => x * x + p * x - q, df: (x) => 2 * x + p, ftex: `f(x) = x^2 ${lin(p)} - ${q}`, dftex: `f'(x) = 2x ${vz(p)}`, subF: (z) => `${z}^2 ${vz(p)} \\cdot ${z} - ${q}`, subDf: (z) => `2 \\cdot ${z} ${vz(p)}`, x0 });
  }
  // schwer: x³ = m·x + c als Nullstellenproblem
  let m, c, xr;
  do {
    m = zufall(1, 5); c = zufall(2, 20);
    xr = 4; for (let i = 0; i < 40; i++) xr -= (xr ** 3 - m * xr - c) / (3 * xr * xr - m);
  } while (Math.abs(xr - Math.round(xr)) < 0.1 || xr > 3.9 || xr < 1.2);
  const x0 = Math.ceil(xr), f = (x) => x ** 3 - m * x - c, df = (x) => 3 * x * x - m;
  const mx = m === 1 ? 'x' : `${m}x`;
  const term = termSchritt({ id: 'fterm', titel: 'Als Nullstellenproblem schreiben', frage: 'Schreibe die Gleichung so um, dass rechts 0 steht. Gib die Funktion \\(f\\) an (linke Seite minus rechte Seite).', label: 'f(x) =', f, xs: stellen(-3, 3), plain: `x^3-${m}*x-${c}`,
    tipps: ['An einer Schnittstelle sind beide Funktionswerte gleich, ihre Differenz ist 0.', `\\(f(x) = x^3 - (${mx} + ${c})\\). Klammer auflösen.`], loesung: `\\(f(x) = x^3 - ${mx} - ${c}\\)`,
    falsch: [{ f: (x) => x ** 3 - m * x + c, hinweis: 'Beim Auflösen der Minusklammer ändern beide Summanden ihr Vorzeichen.' }] });
  term._term = `x^3-${m}*x-${c}`; term._soll = { t: term._term };
  return zweiSchritte({ text: `Die Graphen von \\(g(x) = x^3\\) und \\(h(x) = ${mx} + ${c}\\) schneiden sich genau einmal für \\(x > 1\\). Bestimme diese Schnittstelle mit zwei Newton-Schritten ab \\(x_0 = ${x0}\\) (drei Nachkommastellen).`,
    f, df, ftex: `g(x) = x^3`, dftex: `h(x) = ${mx} + ${c}`, subF: (z) => `${z}^3 - ${m} \\cdot ${z} - ${c}`, subDf: (z) => `3 \\cdot ${z}^2 - ${m}`, x0, vorSchritte: [term] });
}

// Zwischenwertsatz, dann Newton. leicht: x² + x − q; mittel: x³ + p x − q; schwer: mit e-Funktion oder Kosinus
function intervallArt(stufe) {
  const vzSchritt = (f, u, o, tipp, extra = []) => zahlSchritt({ id: 'vz', titel: 'Vorzeichenwechsel', frage: `Berechne \\(f(${u})\\) und \\(f(${o})\\)${extra.length ? '' : ' (auf zwei Nachkommastellen)'}. Ein Vorzeichenwechsel zeigt (wegen der Stetigkeit) eine Nullstelle.`, felder: [{ label: `f(${u}) =`, soll: f(u) }, { label: `f(${o}) =`, soll: f(o) }], tipps: ['Zwischenwertsatz: Hat die stetige Funktion \\(f\\) an den beiden Intervallenden verschiedene Vorzeichen, liegt dazwischen eine Nullstelle.', tipp], loesung: `\\(f(${u}) ${gl(f(u))},\\ f(${o}) ${gl(f(o))}\\)`,
    falsch: anders([{ werte: [f(o), f(u)], hinweis: `Die Werte sind vertauscht: zuerst \\(f(${u})\\), dann \\(f(${o})\\).` }, ...extra], [f(u), f(o)], 1e-6) });
  if (stufe === 'schwer') {
    const art = wahl(['exp', 'exp', 'cos']);
    let f, df, ftex, dftex, subF, subDf, u, o, x0;
    if (art === 'exp') {
      const c = zufall(3, 12);
      f = (x) => Math.exp(x) + x - c; df = (x) => Math.exp(x) + 1; ftex = `f(x) = \\mathrm{e}^{x} + x - ${c}`; dftex = "f'(x) = \\mathrm{e}^{x} + 1";
      subF = (z) => `\\mathrm{e}^{${z}} + ${z} - ${c}`; subDf = (z) => `\\mathrm{e}^{${z}} + 1`;
      o = 1; while (f(o) < 0) o++; u = o - 1; x0 = o;
    } else {
      const k = wahl([1, 2, 3]);
      f = (x) => Math.cos(x) - x / k; df = (x) => -Math.sin(x) - 1 / k; ftex = `f(x) = \\cos(x) - ${k === 1 ? 'x' : `\\frac{x}{${k}}`}`; dftex = `f'(x) = -\\sin(x) - ${k === 1 ? '1' : `\\frac{1}{${k}}`}`;
      subF = (z) => `\\cos(${z}) - ${k === 1 ? z : `\\frac{${z}}{${k}}`}`; subDf = (z) => `-\\sin(${z}) - ${k === 1 ? 1 : `\\frac{1}{${k}}`}`;
      u = 0; o = 2; x0 = 1;
    }
    const r = wurzel(f, df, x0);
    return zweiSchritte({ text: `Zeige: \\(f\\) hat im Intervall \\([${u};\\,${o}]\\) eine Nullstelle. Nähere sie dann mit zwei Newton-Schritten ab \\(x_0 = ${x0}\\) (drei Nachkommastellen)${art === 'cos' ? '. Rechne im Bogenmaß' : ''}.`,
      f, df, ftex, dftex, subF, subDf, x0, vorSchritte: [vzSchritt(f, u, o, `Setze \\(x = ${u}\\) und \\(x = ${o}\\) ein${art === 'cos' ? ' (Taschenrechner auf RAD)' : ''}.`)], xr: r });
  }
  let p, q, xr, x0;
  const n = stufe === 'leicht' ? 2 : 3;
  do {
    p = zufall(1, stufe === 'leicht' ? 3 : 5); q = zufall(3, stufe === 'leicht' ? 15 : 40);
    const g = (x) => x ** n + p * x - q;
    let lo = 0, hi = 5; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (g(m) < 0) lo = m; else hi = m; }
    xr = lo; x0 = Math.round(xr);
  } while (x0 < 1 || Math.abs(xr - x0) < 0.08 || xr > 3.9);
  const f = (x) => x ** n + p * x - q, df = (x) => n * x ** (n - 1) + p, m = Math.ceil(xr);
  const ftex = `f(x) = x^${n} ${lin(p)} - ${q}`;
  const vor = vzSchritt(f, 0, m, `Setze \\(x = 0\\) und \\(x = ${m}\\) in \\(f\\) ein: \\(f(${m}) = ${m}^${n} ${vz(p)} \\cdot ${m} - ${q}\\).`, [{ werte: [0, f(m)], hinweis: `Für \\(x = 0\\) bleibt die Konstante \\(-${q}\\) übrig.` }, { werte: [f(0), f(m) + q], hinweis: `Bei \\(f(${m})\\) fehlt noch \\(-${q}\\).` }]);
  const kopf = `Zeige: \\(f\\) hat im Intervall \\([0;\\,${m}]\\) eine Nullstelle`;
  if (stufe === 'leicht') {
    const x1 = x0 - f(x0) / df(x0);
    return folge({ text: `${kopf}. Führe dann einen Newton-Schritt ab \\(x_0 = ${x0}\\) aus.`, tex: [ftex], grafik: bild(f, df, x0, xr), grafikNach: nach(f, df, x0, x1, x1, false), schritte: [
      vor,
      zahlSchritt({ id: 'x1', titel: 'Erste Näherung', frage: 'Berechne \\(x_1\\) (auf drei Nachkommastellen).', felder: [{ label: 'x_1 =', soll: x1 }], tol: t, tipps: ["\\(x_1 = x_0 - \\frac{f(x_0)}{f'(x_0)}\\)", `\\(f'(x) = 2x ${vz(p)}\\)`], loesung: `\\(x_1 = ${x0} - \\frac{${f(x0)}}{${df(x0)}} ${gl(x1)}\\)`, falsch: anders(schrittFehler(f, df, x0, 'x_0'), [x1], t) }),
    ] });
  }
  return zweiSchritte({ text: `${kopf}, und nähere sie mit dem Newton-Verfahren an (Start \\(x_0 = ${x0}\\), drei Nachkommastellen).`, f, df, ftex, dftex: `f'(x) = 3x^2 + ${p}`, subF: (z) => `${z}^3 ${vz(p)} \\cdot ${z} - ${q}`, subDf: (z) => `3 \\cdot ${z}^2 + ${p}`, x0, vorSchritte: [vor] });
}

const ARTEN = { wurzel: wurzelArt, polynom: polynomArt, intervall: intervallArt };
export function neueAufgabe(stufe, art) {
  if (art === 'mix') art = wahl(Object.keys(ARTEN));
  // ohne gewählte Art: jede Stufe steht für ein Verfahren
  if (!ARTEN[art]) return ({ leicht: () => wurzelArt('leicht'), mittel: () => polynomArt('mittel'), schwer: () => intervallArt('mittel') }[stufe] || (() => polynomArt('mittel')))();
  return ARTEN[art](stufe || 'mittel');
}
