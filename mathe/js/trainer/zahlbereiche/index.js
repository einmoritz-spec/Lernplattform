// Trainer: Zahlbereiche ℕ, ℤ, ℚ, ℝ – kleinster Bereich, Zugehörigkeit, Aussagen

import { wahl, mischen, artZweig } from '../gemeinsam.js';
import { folge, auswahlSchritt, reihenSchritt } from '../funktionsklassen/gemeinsam.js';
import { wahrFalschSchritt } from '../formate.js';
import { BEREICHE, ZAHLBEREICHE_LEER } from './bild.js';

export const titel = 'Zahlbereiche';
export const stufen = ['leicht', 'mittel', 'schwer'];

const B = ['N', 'Z', 'Q', 'R'];
const ZEICHEN = { N: '\\mathbb{N}', Z: '\\mathbb{Z}', Q: '\\mathbb{Q}', R: '\\mathbb{R}' };
const NAME = { N: 'natürliche Zahl', Z: 'ganze Zahl', Q: 'rationale Zahl', R: 'reelle (irrationale) Zahl' };
const OPT = B.map((b) => ({ id: b, text: `\\(${ZEICHEN[b]}\\)` }));
const JN = [{ id: 'j', text: 'ja' }, { id: 'n', text: 'nein' }];

// [tex, kleinster Bereich, Hinweis zum Vereinfachen]
const LEICHT = [['7', 'N'], ['12', 'N'], ['0', 'N'], ['-3', 'Z'], ['-12', 'Z'], ['\\tfrac{3}{4}', 'Q'], ['-0{,}5', 'Q'], ['2{,}25', 'Q'], ['\\sqrt{2}', 'R'], ['\\pi', 'R']];
const MITTEL = [['25', 'N'], ['-8', 'Z'], ['-\\tfrac{7}{3}', 'Q'], ['0{,}\\overline{3}', 'Q'], ['1{,}\\overline{18}', 'Q'], ['-4{,}125', 'Q'], ['\\sqrt{7}', 'R'], ['-\\sqrt{5}', 'R'], ['e', 'R'], ['\\tfrac{\\pi}{2}', 'R']];
const SCHWER = [['\\sqrt{9}', 'N', '\\(\\sqrt{9} = 3\\)'], ['\\tfrac{8}{4}', 'N', '\\(\\tfrac{8}{4} = 2\\)'], ['-\\sqrt{16}', 'Z', '\\(-\\sqrt{16} = -4\\)'], ['\\tfrac{-10}{5}', 'Z', '\\(\\tfrac{-10}{5} = -2\\)'], ['\\sqrt{0{,}25}', 'Q', '\\(\\sqrt{0{,}25} = 0{,}5\\)'], ['\\sqrt{\\tfrac{4}{9}}', 'Q', '\\(\\sqrt{\\tfrac{4}{9}} = \\tfrac{2}{3}\\)'], ['0{,}1010010001\\ldots', 'R', 'nicht abbrechend und nicht periodisch'], ['\\sqrt{12}', 'R', '\\(12\\) ist keine Quadratzahl'], ['2\\pi', 'R', 'ein Vielfaches von \\(\\pi\\) bleibt irrational']];
const RECHNUNG = [['3 - 5', 'Z', '-2'], ['7 : 2', 'Q', '3{,}5'], ['(-3) \\cdot (-4)', 'N', '12'], ['\\sqrt{2} \\cdot \\sqrt{8}', 'N', '4'], ['(\\sqrt{3})^2 - 5', 'Z', '-2'], ['\\tfrac{1}{3} + \\tfrac{2}{3}', 'N', '1'], ['\\sqrt{2} + 1', 'R', '\\approx 2{,}414\\ldots'], ['-6 : 4', 'Q', '-1{,}5']];
const AUSSAGEN = [
  ['\\text{Jede natürliche Zahl ist eine ganze Zahl.}', true], ['\\text{Jede rationale Zahl ist eine ganze Zahl.}', false, 'Gegenbeispiel: \\(\\tfrac{1}{2}\\).'],
  ['\\sqrt{2} \\in \\mathbb{Q}', false, '\\(\\sqrt{2}\\) ist irrational.'], ['\\text{Jeder periodische Dezimalbruch ist rational.}', true],
  ['\\mathbb{Z} \\subset \\mathbb{Q}', true], ['\\mathbb{R} \\subset \\mathbb{Q}', false, 'Umgekehrt: \\(\\mathbb{Q} \\subset \\mathbb{R}\\).'],
  ['\\text{Die Differenz zweier natürlicher Zahlen ist immer natürlich.}', false, 'Gegenbeispiel: \\(3 - 5 = -2\\).'],
  ['\\text{Der Quotient zweier ganzer Zahlen (Divisor} \\neq 0\\text{) ist rational.}', true], ['\\pi = 3{,}14', false, '\\(3{,}14\\) ist nur ein Näherungswert.'],
];

const enthalten = (klein, b) => B.indexOf(b) >= B.indexOf(klein);
const tipp = 'Vom innersten Kreis nach außen: \\(\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q} \\subset \\mathbb{R}\\). Das Bild unter „Anleitung“ hilft.';

function kleinster(id, [tex, b, h]) {
  return auswahlSchritt({ id, titel: 'Kleinster Zahlbereich', frage: `Zu welchem kleinsten Zahlbereich gehört \\(${tex}\\)?`, optionen: OPT, soll: b,
    tipps: [h ? `Erst vereinfachen: ${h}.` : tipp, 'Brüche, abbrechende und periodische Dezimalzahlen sind rational; nicht abbrechend und nicht periodisch heißt irrational.'],
    loesung: `\\(${tex}\\) ist eine ${NAME[b]}${h ? ` (${h})` : ''}: kleinster Bereich \\(${ZEICHEN[b]}\\).` });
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
    loesung: B.map((b) => `\\(${ZEICHEN[b]}\\): ${zahlen.filter((z) => z[1] === b).map((z) => `\\(${z[0]}\\)`).join(', ') || '–'}`).join('; '),
    loesungWert: soll, zusammenfassung: () => 'Alle Zahlen richtig einsortiert.',
  };
}
// je Bereich mindestens eine Zahl, dann auffüllen
function auswahl(pool, n) {
  const je = B.map((b) => wahl(pool.filter((x) => x[1] === b)));
  const rest = mischen(pool.filter((x) => !je.includes(x))).slice(0, n - 4);
  return mischen([...je, ...rest]);
}

function neueAufgabeStufe(stufe) {
  if (stufe === 'leicht') {
    const [a, b] = mischen(LEICHT);
    return folge({ text: 'Ordne die Zahlen den Zahlbereichen zu.', tex: null, schritte: [kleinster('k', a), gehoert('g', b), ziehen('z', auswahl(LEICHT, 6))] });
  }
  if (stufe === 'mittel') {
    const [a, b] = mischen(MITTEL);
    const nurQ = wahl(MITTEL.filter((x) => x[1] === 'Q')), andere = ['N', 'Z', 'R'].map((k) => wahl([...LEICHT, ...MITTEL].filter((x) => x[1] === k)));
    const opts = mischen([nurQ, ...andere]).map((x) => ({ id: x[0], text: `\\(${x[0]}\\)` }));
    return folge({ text: 'Ordne die Zahlen den Zahlbereichen zu.', tex: null, schritte: [kleinster('k', a), gehoert('g', b),
      auswahlSchritt({ id: 'q', titel: 'Rational, aber nicht ganz', frage: 'Welche Zahl liegt in \\(\\mathbb{Q}\\), aber nicht in \\(\\mathbb{Z}\\)?', optionen: opts, soll: nurQ[0],
        tipps: ['Gesucht ist ein Bruch oder eine abbrechende bzw. periodische Dezimalzahl, die keine ganze Zahl ist.'], loesung: `\\(${nurQ[0]}\\)` }),
      ziehen('z', auswahl([...LEICHT, ...MITTEL], 8))] });
  }
  const a = wahl(SCHWER), r = wahl(RECHNUNG), aus = mischen(AUSSAGEN).slice(0, 3);
  return folge({ text: 'Zahlbereiche – genau hinschauen.', tex: null, schritte: [kleinster('k', a),
    auswahlSchritt({ id: 'r', titel: 'Ergebnis einer Rechnung', frage: `In welchem kleinsten Zahlbereich liegt das Ergebnis von \\(${r[0]}\\)?`, optionen: OPT, soll: r[1],
      tipps: ['Erst ausrechnen, dann einordnen.'], loesung: `\\(${r[0]} ${r[2].startsWith('\\approx') ? '' : '= '}${r[2]}\\), also \\(${ZEICHEN[r[1]]}\\).` }),
    wahrFalschSchritt({ aussagen: aus.map(([t, w, h]) => ({ tex: `\\(${t}\\)`, wahr: w, hinweis: h })), tipps: [tipp], loesung: aus.map(([t, w]) => `\\(${t}\\): ${w ? 'wahr' : 'falsch'}`).join('; ') }),
    ziehen('z', auswahl([...MITTEL, ...SCHWER], 8))] });
}

// Aufgabenarten: jede Art entspricht einem Aufgabentyp (bisher über die Stufe gewählt)
export const arten = [
  { id: 'zuordnen', titel: 'Zahlen zuordnen' },
  { id: 'rational', titel: 'Rationale Zahlen' },
  { id: 'genau', titel: 'Rechenergebnisse und Aussagen' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { zuordnen: 'leicht', rational: 'mittel', genau: 'schwer' }, stufe));
  return neueAufgabeStufe(stufe);
}
