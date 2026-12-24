// Trainer: Zahlbereiche ℕ, ℤ, ℚ, ℝ – kleinster Bereich, Zugehörigkeit, periodische Dezimalzahlen, Aussagen

import { wahl, mischen, zufall, zahlWert } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt, reihenSchritt } from '../funktionsklassen/gemeinsam.js';
import { wahrFalschSchritt } from '../formate.js';
import { BEREICHE, ZAHLBEREICHE_LEER } from './bild.js';
import { ggt } from '../terme/helfer.js';

export const titel = 'Zahlbereiche';
export const stufen = ['leicht', 'mittel', 'schwer'];

const B = ['N', 'Z', 'Q', 'R'];
const ZEICHEN = { N: '\\mathbb{N}', Z: '\\mathbb{Z}', Q: '\\mathbb{Q}', R: '\\mathbb{R}' };
const NAME = { N: 'natürliche Zahl', Z: 'ganze Zahl', Q: 'rationale, aber keine ganze Zahl', R: 'irrationale Zahl' };
const OPT = B.map((b) => ({ id: b, text: `\\(${ZEICHEN[b]}\\)` }));
const JN = [{ id: 'j', text: 'ja' }, { id: 'n', text: 'nein' }];

// [tex, kleinster Bereich, Begründung]
const LEICHT = [['7', 'N'], ['12', 'N'], ['0', 'N'], ['105', 'N'], ['-3', 'Z'], ['-12', 'Z'], ['-1', 'Z'], ['\\tfrac{3}{4}', 'Q'], ['-0{,}5', 'Q'], ['2{,}25', 'Q'], ['\\tfrac{2}{5}', 'Q'], ['\\sqrt{2}', 'R'], ['\\pi', 'R'], ['\\sqrt{3}', 'R']];
const MITTEL = [['25', 'N'], ['-8', 'Z'], ['-\\tfrac{7}{3}', 'Q'], ['0{,}\\overline{3}', 'Q'], ['1{,}\\overline{18}', 'Q'], ['-4{,}125', 'Q'], ['-0{,}\\overline{6}', 'Q'], ['\\sqrt{7}', 'R'], ['-\\sqrt{5}', 'R'], ['\\tfrac{\\pi}{2}', 'R'], ['\\sqrt{10}', 'R'], ['\\sqrt{49}', 'N', '\\(\\sqrt{49} = 7\\)'], ['-\\tfrac{12}{3}', 'Z', '\\(-\\tfrac{12}{3} = -4\\)']];
const SCHWER = [['\\sqrt{9}', 'N', '\\(\\sqrt{9} = 3\\)'], ['\\tfrac{8}{4}', 'N', '\\(\\tfrac{8}{4} = 2\\)'], ['-\\sqrt{16}', 'Z', '\\(-\\sqrt{16} = -4\\)'], ['\\tfrac{-10}{5}', 'Z', '\\(\\tfrac{-10}{5} = -2\\)'], ['\\sqrt{0{,}25}', 'Q', '\\(\\sqrt{0{,}25} = 0{,}5\\)'], ['\\sqrt{\\tfrac{4}{9}}', 'Q', '\\(\\sqrt{\\tfrac{4}{9}} = \\tfrac{2}{3}\\)'], ['0{,}1010010001\\ldots', 'R', 'nicht abbrechend und nicht periodisch'], ['\\sqrt{12}', 'R', '\\(12\\) ist keine Quadratzahl'], ['2\\pi', 'R', 'ein Vielfaches von \\(\\pi\\) bleibt irrational'], ['0{,}\\overline{9}', 'N', '\\(0{,}\\overline{9} = 1\\)'], ['(\\sqrt{5})^2', 'N', '\\((\\sqrt{5})^2 = 5\\)'], ['\\sqrt{2{,}5}', 'R', '\\(2{,}5\\) ist kein Quadrat einer rationalen Zahl']];

// [tex, Bereich, Ergebnis]
const RECHNUNG = {
  leicht: [['3 - 5', 'Z', '= -2'], ['7 : 2', 'Q', '= 3{,}5'], ['(-3) \\cdot (-4)', 'N', '= 12'], ['8 - 8', 'N', '= 0'], ['-20 : 4', 'Z', '= -5'], ['1 : 4', 'Q', '= 0{,}25']],
  mittel: [['\\tfrac{1}{3} + \\tfrac{2}{3}', 'N', '= 1'], ['-6 : 4', 'Q', '= -1{,}5'], ['\\sqrt{36} - 10', 'Z', '= -4'], ['\\sqrt{2} + 1', 'R', '\\approx 2{,}414'], ['0{,}5 \\cdot (-8)', 'Z', '= -4'], ['\\sqrt{16} : \\sqrt{25}', 'Q', '= 0{,}8']],
  schwer: [['\\sqrt{2} \\cdot \\sqrt{8}', 'N', '= 4'], ['(\\sqrt{3})^2 - 5', 'Z', '= -2'], ['\\sqrt{18} : \\sqrt{2}', 'N', '= 3'], ['\\sqrt{3} - \\sqrt{3}', 'N', '= 0'], ['\\sqrt{12} \\cdot \\sqrt{3} : 4', 'Q', '= 1{,}5'], ['\\sqrt{5} \\cdot 2', 'R', '\\approx 4{,}472']],
};
const AUSSAGEN = {
  leicht: [['Jede natürliche Zahl ist eine ganze Zahl.', true], ['Jede ganze Zahl ist eine natürliche Zahl.', false, 'Gegenbeispiel: \\(-1\\).'], ['\\(0{,}5\\) ist eine ganze Zahl.', false, '\\(0{,}5\\) liegt zwischen 0 und 1.'], ['Jede ganze Zahl ist eine rationale Zahl.', true], ['\\(-7\\) ist eine natürliche Zahl.', false, 'Natürliche Zahlen sind nicht negativ.'], ['Jeder Bruch mit ganzem Zähler und Nenner (nicht 0) ist rational.', true]],
  mittel: [['Jede rationale Zahl ist eine ganze Zahl.', false, 'Gegenbeispiel: \\(\\tfrac{1}{2}\\).'], ['Jeder periodische Dezimalbruch ist rational.', true], ['\\(\\sqrt{2}\\) ist eine rationale Zahl.', false, '\\(\\sqrt{2}\\) ist irrational.'], ['\\(\\mathbb{Z} \\subset \\mathbb{Q}\\)', true], ['\\(\\mathbb{R} \\subset \\mathbb{Q}\\)', false, 'Umgekehrt: \\(\\mathbb{Q} \\subset \\mathbb{R}\\).'], ['Die Differenz zweier natürlicher Zahlen ist immer natürlich.', false, 'Gegenbeispiel: \\(3 - 5 = -2\\).'], ['\\(\\pi = 3{,}14\\)', false, '\\(3{,}14\\) ist nur ein Näherungswert.']],
  schwer: [['Jede Wurzel aus einer natürlichen Zahl ist irrational.', false, 'Gegenbeispiel: \\(\\sqrt{4} = 2\\).'], ['Die Summe zweier irrationaler Zahlen ist immer irrational.', false, 'Gegenbeispiel: \\(\\sqrt{2} + (-\\sqrt{2}) = 0\\).'], ['Die Summe einer rationalen und einer irrationalen Zahl ist irrational.', true], ['Das Produkt zweier irrationaler Zahlen kann rational sein.', true], ['Zwischen zwei rationalen Zahlen liegen unendlich viele rationale Zahlen.', true], ['\\(0{,}\\overline{9}\\) ist kleiner als 1.', false, '\\(0{,}\\overline{9}\\) ist genau 1.'], ['Jede Dezimalzahl mit unendlich vielen Nachkommastellen ist irrational.', false, 'Gegenbeispiel: \\(0{,}\\overline{3} = \\tfrac{1}{3}\\).']],
};

const enthalten = (klein, b) => B.indexOf(b) >= B.indexOf(klein);
const tipp = 'Vom innersten Kreis nach außen: \\(\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q} \\subset \\mathbb{R}\\). Das Bild unter „Anleitung“ hilft.';

function kleinster(id, [tex, b, h]) {
  return auswahlSchritt({ id, titel: 'Kleinster Zahlbereich', frage: `Zu welchem kleinsten Zahlbereich gehört \\(${tex}\\)?`, optionen: OPT, soll: b,
    tipps: [h && b !== 'R' ? 'Vereinfache die Zahl zuerst.' : tipp, 'Brüche, abbrechende und periodische Dezimalzahlen sind rational. Nicht abbrechend und nicht periodisch heißt irrational.'],
    loesung: `\\(${tex}\\) ist eine ${NAME[b]}${h ? ` (${h})` : ''}. Kleinster Bereich: \\(${ZEICHEN[b]}\\).` });
}
function gehoert(id, [tex, b, h]) {
  return reihenSchritt({ id, titel: 'Gehört die Zahl dazu?', frage: `Liegt \\(${tex}\\) in …`, reihen: B.map((x) => ({ label: `\\(${ZEICHEN[x]}\\)`, optionen: JN, soll: enthalten(b, x) ? 'j' : 'n' })),
    tipps: ['Liegt die Zahl in einem Bereich, liegt sie auch in allen größeren.', tipp],
    loesung: `\\(${tex}\\) liegt in ${B.filter((x) => enthalten(b, x)).map((x) => `\\(${ZEICHEN[x]}\\)`).join(', ')}${h ? ` (${h})` : ''}.` });
}

// Zahlen per Drag & Drop in den kleinsten Bereich ziehen
function ziehen(id, zahlen) {
  const soll = Object.fromEntries(zahlen.map((z, i) => [`k${i}`, z[1]]));
  const namen = Object.fromEntries(B.map((b) => [b, `\\(${ZEICHEN[b]}\\)`]));
  return {
    id, titel: 'Zahlen einsortieren', frage: 'Ziehe jede Zahl in den kleinsten Zahlbereich, zu dem sie gehört.', _soll: soll,
    eingabe: { art: 'ziehen', bild: ZAHLBEREICHE_LEER, bereiche: BEREICHE.map(({ id: b, cx, cy, rx, ry }) => ({ id: b, cx, cy, rx, ry })), karten: zahlen.map((z, i) => ({ id: `k${i}`, text: `\\(${z[0]}\\)` })), namen },
    pruefe: (w) => {
      const falsche = Object.keys(soll).filter((k) => w[k] !== soll[k]);
      if (!falsche.length) return { ok: true, wert: w };
      return { ok: false, falsche, hinweis: `${falsche.length === 1 ? 'Eine Zahl liegt' : `${falsche.length} Zahlen liegen`} noch im falschen Bereich (rot markiert).` };
    },
    tipps: [tipp, 'Erst vereinfachen, dann einordnen: Wurzeln aus Quadratzahlen und kürzbare Brüche können ganze Zahlen sein.'],
    loesung: B.map((b) => `\\(${ZEICHEN[b]}\\): ${zahlen.filter((z) => z[1] === b).map((z) => `\\(${z[0]}\\)`).join(', ') || 'keine'}`).join('; '),
    loesungWert: soll, zusammenfassung: () => 'Alle Zahlen richtig einsortiert.',
  };
}
// je Bereich mindestens eine Zahl, dann auffüllen
function auswahl(pool, n) {
  const je = B.map((b) => wahl(pool.filter((x) => x[1] === b)));
  const rest = mischen(pool.filter((x) => !je.includes(x))).slice(0, n - 4);
  return mischen([...je, ...rest]);
}
const wfSchritt = (stufe, n) => {
  const l = mischen(AUSSAGEN[stufe]).slice(0, n);
  return wahrFalschSchritt({ aussagen: l.map(([t, w, h]) => ({ tex: t, wahr: w, hinweis: h })), tipps: ['Suche bei jeder Aussage nach einem Gegenbeispiel.', tipp], loesung: l.map(([t, w, h]) => `${t} ${w ? 'wahr' : `falsch. ${h || ''}`}`).join('; ') });
};
const rechnungSchritt = (stufe, id = 'r') => {
  const r = wahl(RECHNUNG[stufe]);
  return auswahlSchritt({ id, titel: 'Ergebnis einer Rechnung', frage: `In welchem kleinsten Zahlbereich liegt das Ergebnis von \\(${r[0]}\\)?`, optionen: OPT, soll: r[1], tipps: ['Erst ausrechnen, dann einordnen.'], loesung: `\\(${r[0]} ${r[2]}\\), also \\(${ZEICHEN[r[1]]}\\).` });
};

// ---------- Art: Zahlen zuordnen ----------
function zuordnen(stufe) {
  const pool = stufe === 'leicht' ? LEICHT : stufe === 'mittel' ? MITTEL : SCHWER;
  const [a, b] = mischen(pool);
  const mitR = stufe === 'schwer' ? [...SCHWER, ...MITTEL.filter((x) => x[1] === 'Z')] : pool;
  return folge({ text: 'Ordne die Zahlen den Zahlbereichen zu.', schritte: [kleinster('k', a), gehoert('g', b), ziehen('z', auswahl(mitR, stufe === 'leicht' ? 5 : stufe === 'mittel' ? 7 : 8))] });
}

// ---------- Art: rationale Zahlen ----------
const bruchSchritt = (id, frage, z, n, tipps, weg) => zahlSchritt({ id, titel: 'Als Bruch', frage: `${frage} Gib Zähler und Nenner des vollständig gekürzten Bruchs an.`, felder: [{ label: '\\text{Zähler} =', soll: z / ggt(z, n) }, { label: '\\text{Nenner} =', soll: n / ggt(z, n) }], tipps, loesung: (z / ggt(z, n) === z && n / ggt(z, n) === n) ? `\\(${weg}\\)` : `\\(${weg} = \\frac{${z / ggt(z, n)}}{${n / ggt(z, n)}}\\)` });
function rational(stufe) {
  if (stufe === 'leicht') {
    const [dez, z, n] = wahl([['0{,}75', 75, 100], ['0{,}4', 4, 10], ['0{,}125', 125, 1000], ['1{,}6', 16, 10], ['0{,}05', 5, 100], ['2{,}25', 225, 100], ['0{,}36', 36, 100], ['0{,}8', 8, 10]]);
    const [p, q, abbr] = wahl([[3, 8, true], [1, 3, false], [7, 20, true], [2, 9, false], [3, 25, true], [5, 6, false], [9, 40, true], [4, 11, false]]);
    return folge({ text: 'Brüche und Dezimalzahlen sind zwei Schreibweisen für rationale Zahlen.', schritte: [
      bruchSchritt('b', `Schreibe \\(${dez}\\) als Bruch.`, z, n, ['Lies die Stellenwerte: Zehntel, Hundertstel, Tausendstel.', `\\(${dez} = \\frac{${z}}{${n}}\\), dann kürzen.`], `\\frac{${z}}{${n}}`),
      auswahlSchritt({ id: 'a', titel: 'Abbrechend oder periodisch?', frage: `Ist die Dezimalzahl zu \\(\\frac{${p}}{${q}}\\) abbrechend oder periodisch?`, optionen: [{ id: 'a', text: 'abbrechend' }, { id: 'p', text: 'periodisch' }], soll: abbr ? 'a' : 'p', tipps: ['Lässt sich der Nenner auf 10, 100, 1000 … erweitern?', 'Das geht nur, wenn im gekürzten Nenner nur die Primfaktoren 2 und 5 stecken.'], loesung: abbr ? `Der Nenner ${q} enthält nur die Primfaktoren 2 und 5: abbrechend.` : `Der Nenner ${q} enthält noch einen anderen Primfaktor als 2 und 5: periodisch.` }),
    ] });
  }
  if (stufe === 'mittel') {
    const zwei = wahl([true, false]);
    const k = zwei ? wahl([18, 27, 45, 36, 54, 63, 12, 24, 15, 72]) : zufall(1, 8), n = zwei ? 99 : 9;
    const dez = `0{,}\\overline{${k}}`;
    const nurQ = wahl(MITTEL.filter((x) => x[1] === 'Q')), andere = ['N', 'Z', 'R'].map((x) => wahl([...LEICHT, ...MITTEL].filter((y) => y[1] === x && !y[2])));
    return folge({ text: 'Rationale Zahlen lassen sich immer als Bruch schreiben.', schritte: [
      auswahlSchritt({ id: 'q', titel: 'Rational, aber nicht ganz', frage: 'Welche Zahl liegt in \\(\\mathbb{Q}\\), aber nicht in \\(\\mathbb{Z}\\)?', optionen: mischen([nurQ, ...andere]).map((x) => ({ id: x[0], text: `\\(${x[0]}\\)` })), soll: nurQ[0], tipps: ['Gesucht ist ein Bruch oder eine abbrechende bzw. periodische Dezimalzahl, die keine ganze Zahl ist.'], loesung: `\\(${nurQ[0]}\\)` }),
      bruchSchritt('b', `Schreibe \\(${dez}\\) als Bruch.`, k, n, [`Setze \\(x = ${dez}\\). Was ergibt \\(${n + 1}x - x\\)?`, `\\(${n}x = ${k}\\)`], `x = \\frac{${k}}{${n}}`),
    ] });
  }
  // gemischt periodisch 0,a\overline{b}
  const a = zufall(1, 8), b = zufall(1, 8), z = 10 * a + b - a;
  const u = zufall(2, 7) / 10, ob = +(u + 0.1).toFixed(1), mitte = +(u + 0.05).toFixed(2);
  const zwischen = zahlSchritt({ id: 'w', titel: 'Dazwischen', frage: `Gib irgendeine rationale Zahl an, die zwischen \\(${String(u).replace('.', '{,}')}\\) und \\(${String(ob).replace('.', '{,}')}\\) liegt.`, felder: [{ label: 'r =', soll: mitte }], tipps: ['Schreibe beide Zahlen mit zwei Nachkommastellen.'], loesung: `z. B. \\(${String(mitte).replace('.', '{,}')}\\)` });
  zwischen.pruefe = (w) => { const v = zahlWert(w.v0); return Number.isFinite(v) && v > u + 1e-12 && v < ob - 1e-12 && !/√|sqrt|pi|π/.test(w.v0) ? { ok: true } : { ok: false, hinweis: 'Die Zahl muss echt zwischen den beiden Grenzen liegen und rational sein.' }; };
  return folge({ text: 'Rationale Zahlen genau untersucht.', schritte: [
    bruchSchritt('b', `Schreibe \\(0{,}${a}\\overline{${b}}\\) als Bruch.`, z, 90, [`Setze \\(x = 0{,}${a}\\overline{${b}}\\). Vergleiche \\(100x\\) und \\(10x\\): Die Perioden heben sich auf.`, `\\(100x - 10x = ${z}\\)`], `x = \\frac{${z}}{90}`),
    zwischen,
  ] });
}

// ---------- Art: Rechenergebnisse und Aussagen ----------
function genau(stufe) {
  return folge({ text: 'Zahlbereiche: genau hinschauen.', schritte: [rechnungSchritt(stufe), wfSchritt(stufe, stufe === 'leicht' ? 2 : 3), ...(stufe === 'schwer' ? [kleinster('k', wahl(SCHWER))] : [])] });
}

const ARTEN = { zuordnen, rational, genau };
export const arten = [
  { id: 'zuordnen', titel: 'Zahlen zuordnen' },
  { id: 'rational', titel: 'Rationale Zahlen' },
  { id: 'genau', titel: 'Rechenergebnisse und Aussagen' },
];
export function neueAufgabe(stufe, art) {
  return (ARTEN[art] || ARTEN[wahl(Object.keys(ARTEN))])(stufe);
}
