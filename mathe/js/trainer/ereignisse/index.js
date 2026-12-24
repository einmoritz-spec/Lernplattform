// Trainer: Ereignisse verknüpfen – Gegenereignis, und, oder, Additionssatz, Vierfeldertafel
import { wahl, zufall, mischen } from '../gemeinsam.js';
import { folge, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';
import { S, bruch, nz } from '../diagramme/teile.js';

export const titel = 'Ereignisse verknüpfen';
export const stufen = ['leicht', 'mittel', 'schwer'];
const bis = (N) => Array.from({ length: N }, (_, i) => i + 1);
const EIG = [
  { id: 'gerade', name: () => 'gerade Zahl', f: (x) => x % 2 === 0 },
  { id: 'ungerade', name: () => 'ungerade Zahl', f: (x) => x % 2 === 1 },
  { id: 'prim', name: () => 'Primzahl', f: (x) => [2, 3, 5, 7, 11, 13, 17, 19, 23].includes(x) },
  { id: 'drei', name: () => 'durch 3 teilbar', f: (x) => x % 3 === 0 },
  { id: 'vier', name: () => 'durch 4 teilbar', f: (x) => x % 4 === 0 },
  { id: 'gross', name: (g) => `größer als ${g}`, f: (x, g) => x > g },
  { id: 'klein', name: (g) => `kleiner als ${g}`, f: (x, g) => x < g },
];
function ereignis(N, ohne) {
  let e, g, m;
  do { e = wahl(EIG); g = zufall(2, N - 2); m = bis(N).filter((x) => e.f(x, g)); } while (e.id === ohne || m.length < 2 || m.length > N - 2);
  return { name: e.name(g), m, id: e.id };
}
// zwei Ereignisse, die sich überschneiden, aber nicht gleich sind und sich nicht enthalten
function paar(N) {
  let A, B, und;
  do { A = ereignis(N); B = ereignis(N, A.id); und = A.m.filter((x) => B.m.includes(x)); } while (!und.length || und.length === Math.min(A.m.length, B.m.length));
  const oder = bis(N).filter((x) => A.m.includes(x) || B.m.includes(x));
  return { A, B, und, oder };
}
const menge = (m) => (m.length ? `\\{${m.join(';\\allowbreak\\,')}\\}` : '\\{\\,\\}');
const P = (label, soll) => ({ label, soll, typ: 'w' });
const zahl = (label, soll) => ({ label, soll, typ: 'anzahl' });
const beschreibung = (N, A, B) => `\\text{Zahl von } 1 \\text{ bis } ${N}.\\quad A: \\text{${A.name}},\\quad B: \\text{${B.name}}`;
const HINWEIS = 'Wahrscheinlichkeiten gibst du als Bruch an.';
const ZEICHEN = [['\\overline{A}', 'nicht A'], ['A \\cap B', 'A und B'], ['A \\cup B', 'A oder B (oder beide)']];

function schreibweise(stufe) {
  if (stufe === 'schwer') {
    const N = wahl([12, 20]), { A, B, und, oder } = paar(N);
    const genau = oder.filter((x) => !und.includes(x)), kein = bis(N).filter((x) => !oder.includes(x));
    const [wort, m, sym, falsch] = wahl([
      ['weder A noch B', kein, '\\overline{A \\cup B}', ['\\overline{A \\cap B}', 'A \\cap B']],
      ['nicht beide zugleich', bis(N).filter((x) => !und.includes(x)), '\\overline{A \\cap B}', ['\\overline{A \\cup B}', '\\overline{A}']],
      ['A, aber nicht B', A.m.filter((x) => !B.m.includes(x)), 'A \\cap \\overline{B}', ['\\overline{A} \\cap B', 'A \\cup \\overline{B}']],
    ]);
    return folge({ text: `Eine Zahl wird zufällig gezogen. ${HINWEIS}`, tex: beschreibung(N, A, B), schritte: [
      auswahlSchritt({ id: 's', titel: 'Übersetzen', frage: `Welche Schreibweise bedeutet „${wort}“?`, optionen: mischen([sym, ...falsch]).map((t) => ({ id: t, text: `\\(${t}\\)` })), soll: sym, tipps: ['\\(\\cap\\) heißt „und“, \\(\\cup\\) heißt „oder“, der Strich heißt „nicht“.'], loesung: `\\(${sym}\\)` }),
      S({ id: 'n', titel: 'Ergebnisse zählen', frage: `Wie viele Ergebnisse gehören zu „${wort}“?`, felder: [zahl('\\text{Anzahl} =', m.length)], tipps: ['Schreibe zuerst \\(A\\) und \\(B\\) als Mengen auf.'], loesung: `\\(A = ${menge(A.m)},\\ B = ${menge(B.m)}\\), gesucht: \\(${menge(m)}\\), also ${m.length}` }),
      S({ id: 'g', titel: 'Genau eines', frage: 'Wie groß ist die Wahrscheinlichkeit, dass genau eines der beiden Ereignisse eintritt?', felder: [P('P =', genau.length / N)], tipps: ['Genau eines: in \\(A \\cup B\\), aber nicht in \\(A \\cap B\\).'], loesung: `\\(${menge(genau)}\\), also \\(P = ${bruch(genau.length, N)}\\)`, falsch: [{ wert: oder.length / N, hinweis: 'Das ist „A oder B“. Dort zählen auch die Zahlen, die beides erfüllen.' }] }),
    ] });
  }
  const N = stufe === 'leicht' ? 6 : wahl([10, 12]);
  const { A, B, und, oder } = paar(N);
  const s = wahl(ZEICHEN);
  const nicht = bis(N).filter((x) => !A.m.includes(x));
  const sch = [
    auswahlSchritt({ id: 'z', titel: 'Schreibweise', frage: `Was bedeutet \\(${s[0]}\\)?`, optionen: mischen(ZEICHEN).map((x) => ({ id: x[1], text: x[1] })), soll: s[1], tipps: ['\\(\\cap\\): beide zugleich, \\(\\cup\\): mindestens eins, Strich: Gegenteil.'], loesung: `\\(${s[0]}\\): ${s[1]}` }),
  ];
  if (stufe === 'leicht') sch.push(
    S({ id: 'g', titel: 'Gegenereignis', frage: `\\(A = ${menge(A.m)}\\). Wie viele Ergebnisse hat \\(\\overline{A}\\)?`, felder: [zahl('\\text{Anzahl} =', nicht.length)], tipps: ['\\(\\overline{A}\\) enthält alle Würfelzahlen, die nicht in \\(A\\) sind.'], loesung: `\\(\\overline{A} = ${menge(nicht)}\\)` }),
    S({ id: 'u', titel: 'A und B', frage: `\\(B = ${menge(B.m)}\\). Wie groß ist \\(P(A \\cap B)\\)?`, felder: [P('P(A \\cap B) =', und.length / N)], tipps: ['Welche Zahlen liegen in beiden Mengen?'], loesung: `\\(A \\cap B = ${menge(und)}\\), \\(P = ${bruch(und.length, N)}\\)` }),
  );
  else sch.push(
    S({ id: 'u', titel: 'Schnitt', frage: 'Wie viele Zahlen gehören zu \\(A \\cap B\\)?', felder: [zahl('\\text{Anzahl} =', und.length)], tipps: ['Schreibe \\(A\\) und \\(B\\) als Mengen auf und suche die gemeinsamen Zahlen.'], loesung: `\\(A = ${menge(A.m)},\\ B = ${menge(B.m)},\\ A \\cap B = ${menge(und)}\\)` }),
    S({ id: 'o', titel: 'Vereinigung', frage: 'Wie groß ist \\(P(A \\cup B)\\)?', felder: [P('P(A \\cup B) =', oder.length / N)], tipps: ['Alle Zahlen, die in \\(A\\) oder in \\(B\\) liegen. Zähle keine doppelt.'], loesung: `\\(A \\cup B = ${menge(oder)}\\), \\(P = ${bruch(oder.length, N)}\\)`, falsch: [{ wert: (A.m.length + B.m.length) / N, hinweis: 'Zahlen, die in beiden Mengen liegen, hast du doppelt gezählt.' }] }),
  );
  return folge({ text: stufe === 'leicht' ? `Ein Würfel wird geworfen. ${HINWEIS}` : `Eine Zahl wird zufällig gezogen. ${HINWEIS}`, tex: beschreibung(N, A, B), schritte: sch });
}

function addition(stufe) {
  if (stufe === 'leicht') {
    // Ereignisse ohne gemeinsames Ergebnis
    const N = wahl([8, 10, 12, 20]), a = zufall(1, Math.floor(N / 2) - 1), b = zufall(1, N - a - 2);
    const farben = mischen(['rot', 'blau', 'grün', 'gelb', 'weiß']);
    return folge({ text: `Ein Glücksrad hat ${N} gleich große Felder: ${a} ${a === 1 ? 'ist' : 'sind'} ${farben[0]}, ${b} ${b === 1 ? 'ist' : 'sind'} ${farben[1]}, die übrigen ${farben[2]}. ${HINWEIS}`, tex: `A: \\text{${farben[0]}},\\quad B: \\text{${farben[1]}}`, schritte: [
      S({ id: 'ab', titel: 'Einzeln', frage: 'Bestimme beide Wahrscheinlichkeiten.', felder: [P('P(A) =', a / N), P('P(B) =', b / N)], tipps: ['Passende Felder durch alle Felder.'], loesung: `\\(P(A) = \\frac{${a}}{${N}},\\ P(B) = \\frac{${b}}{${N}}\\)` }),
      S({ id: 'o', titel: 'Oder', frage: `Wie wahrscheinlich ist ${farben[0]} oder ${farben[1]}?`, felder: [P('P(A \\cup B) =', (a + b) / N)], tipps: ['Kein Feld hat zwei Farben. Du darfst einfach addieren.'], loesung: `\\(\\frac{${a}}{${N}} + \\frac{${b}}{${N}} = ${bruch(a + b, N)}\\)` }),
      S({ id: 'k', titel: 'Weder noch', frage: `Wie wahrscheinlich ist weder ${farben[0]} noch ${farben[1]}?`, felder: [P('P =', (N - a - b) / N)], tipps: ['Gegenereignis zu „A oder B“.'], loesung: `\\(1 - ${bruch(a + b, N)} = ${bruch(N - a - b, N)}\\)` }),
    ] });
  }
  if (stufe === 'mittel') {
    const N = wahl([10, 12, 20]), { A, B, und, oder } = paar(N);
    return folge({ text: `Eine Zahl wird zufällig gezogen (alle gleich wahrscheinlich). ${HINWEIS}`, tex: beschreibung(N, A, B), schritte: [
      S({ id: 'ab', titel: 'Einzelwahrscheinlichkeiten', frage: 'Bestimme \\(P(A)\\), \\(P(B)\\) und \\(P(A \\cap B)\\).', felder: [P('P(A) =', A.m.length / N), P('P(B) =', B.m.length / N), P('P(A \\cap B) =', und.length / N)], tipps: [`Anzahl der passenden Zahlen durch ${N}.`], loesung: `\\(P(A) = ${bruch(A.m.length, N)},\\ P(B) = ${bruch(B.m.length, N)},\\ P(A \\cap B) = ${bruch(und.length, N)}\\)` }),
      S({ id: 'o', titel: 'Additionssatz', frage: 'Berechne \\(P(A \\cup B)\\).', felder: [P('P(A \\cup B) =', oder.length / N)], tipps: ['\\(P(A \\cup B) = P(A) + P(B) - P(A \\cap B)\\). Sonst zählt die Schnittmenge doppelt.'], loesung: `\\(${bruch(A.m.length, N)} + ${bruch(B.m.length, N)} - ${bruch(und.length, N)} = ${bruch(oder.length, N)}\\)`, falsch: [{ wert: (A.m.length + B.m.length) / N, hinweis: 'Ziehe die Schnittmenge einmal ab.' }] }),
    ] });
  }
  // rückwärts im Sachkontext
  const [ga, gb] = wahl([['Fußball', 'Schwimmen'], ['ein Instrument', 'im Chor'], ['Latein', 'Informatik'], ['Rad fahren', 'Bus fahren']]);
  let a, b, u;
  do { a = 5 * zufall(6, 14); b = 5 * zufall(4, 12); u = 5 * zufall(1, 7); } while (u >= Math.min(a, b) || a + b - u > 95);
  const oder = a + b - u;
  const TEXT = {
    'Fußball': `${a} % spielen Fußball, ${b} % gehen schwimmen. ${oder} % machen mindestens eines von beidem.`,
    'ein Instrument': `${a} % spielen ein Instrument, ${b} % singen im Chor. ${oder} % machen mindestens eines von beidem.`,
    'Latein': `${a} % lernen Latein, ${b} % wählen Informatik. ${oder} % haben mindestens eines der beiden Fächer.`,
    'Rad fahren': `${a} % nutzen für den Schulweg manchmal das Rad, ${b} % manchmal den Bus. ${oder} % nutzen mindestens eines von beidem.`,
  };
  return folge({ text: `An einer Schule wird eine Person zufällig ausgewählt. ${TEXT[ga]}`, tex: `P(A) = ${nz(a / 100)},\\quad P(B) = ${nz(b / 100)},\\quad P(A \\cup B) = ${nz(oder / 100)}`, schritte: [
    S({ id: 'u', titel: 'Beides', frage: 'Wie groß ist \\(P(A \\cap B)\\)?', felder: [P('P(A \\cap B) =', u / 100)], tipps: ['Stelle den Additionssatz nach \\(P(A \\cap B)\\) um.', '\\(P(A \\cap B) = P(A) + P(B) - P(A \\cup B)\\)'], loesung: `\\(${nz(a / 100)} + ${nz(b / 100)} - ${nz(oder / 100)} = ${nz(u / 100)}\\)` }),
    S({ id: 'e', titel: 'Genau eines', frage: 'Wie wahrscheinlich trifft genau eines der beiden Merkmale zu?', felder: [P('P =', (oder - u) / 100)], tipps: ['„Mindestens eines“ ohne „beides“.'], loesung: `\\(${nz(oder / 100)} - ${nz(u / 100)} = ${nz((oder - u) / 100)}\\)` }),
    S({ id: 'k', titel: 'Keines', frage: 'Wie wahrscheinlich trifft keines der beiden zu?', felder: [P('P =', (100 - oder) / 100)], tipps: ['Gegenereignis zu „mindestens eines“.'], loesung: `\\(1 - ${nz(oder / 100)} = ${nz((100 - oder) / 100)}\\)` }),
  ] });
}

// Vierfeldertafel als TeX-Tabelle
const tafel = (w) => `\\begin{array}{c|cc|c} & B & \\overline{B} & \\text{Summe} \\\\ \\hline A & ${w[0]} & ${w[1]} & ${w[2]} \\\\ \\overline{A} & ${w[3]} & ${w[4]} & ${w[5]} \\\\ \\hline \\text{Summe} & ${w[6]} & ${w[7]} & ${w[8]} \\end{array}`;

function vierfeld(stufe) {
  if (stufe === 'leicht') {
    const [a, b] = wahl([['spielt Fußball', 'fährt Rad'], ['hat ein Haustier', 'hat Geschwister'], ['mag Mathe', 'mag Sport']]);
    const ab = zufall(3, 9), an = zufall(2, 8), nb = zufall(2, 8), nn = zufall(2, 8), n = ab + an + nb + nn;
    return folge({ text: `In einer Klasse mit ${n} Kindern gilt: ${ab + an} Kinder erfüllen A („${a}“), ${ab + nb} erfüllen B („${b}“), ${ab} erfüllen beides. Vervollständige die Tafel.`, tex: tafel([ab, '?', ab + an, '?', '?', '?', ab + nb, '?', n]), schritte: [
      S({ id: 'z1', titel: 'Zeile A', frage: 'Wie viele erfüllen A, aber nicht B?', felder: [zahl('A \\cap \\overline{B}:', an)], tipps: ['Die Zeile A ergibt zusammen die Summe rechts.'], loesung: `\\(${ab + an} - ${ab} = ${an}\\)` }),
      S({ id: 'z2', titel: 'Spalte B', frage: 'Wie viele erfüllen B, aber nicht A?', felder: [zahl('\\overline{A} \\cap B:', nb)], tipps: ['Die Spalte B ergibt zusammen die Summe unten.'], loesung: `\\(${ab + nb} - ${ab} = ${nb}\\)` }),
      S({ id: 'z3', titel: 'Weder noch', frage: 'Wie viele erfüllen weder A noch B? Und wie groß ist die Wahrscheinlichkeit, ein solches Kind auszulosen? Gib sie als Bruch an.', felder: [zahl('\\text{Anzahl} =', nn), P('P =', nn / n)], tipps: ['Alle vier inneren Felder ergeben zusammen die Gesamtzahl.'], loesung: `\\(${n} - ${ab} - ${an} - ${nb} = ${nn}\\), \\(P = \\frac{${nn}}{${n}}\\)` }),
    ] });
  }
  // Zehntel bzw. Zwanzigstel als ganze Zahlen (in Prozent) rechnen; alle vier Felder sind positiv
  const s = stufe === 'mittel' ? 10 : 5;
  let ab, an, nb, nn;
  do { ab = s * zufall(1, Math.floor(50 / s)); an = s * zufall(1, Math.floor(50 / s)); nb = s * zufall(1, Math.floor(50 / s)); nn = 100 - ab - an - nb; } while (nn < 5);
  const pa = ab + an, pb = ab + nb, f = (v) => nz(v / 100), W = (label, v) => ({ label, soll: v / 100, typ: 'w' });
  const felder = (ids) => ids.map(([l, v]) => W(l, v));
  if (stufe === 'mittel') return folge({ text: 'Vervollständige die Vierfeldertafel.', tex: [`P(A) = ${f(pa)},\\quad P(B) = ${f(pb)},\\quad P(A \\cap B) = ${f(ab)}`, tafel([f(ab), '?', f(pa), '?', '?', '?', f(pb), '?', '1'])], schritte: [
    S({ id: 'a', titel: 'Innere Felder', frage: 'Wie groß sind \\(P(A \\cap \\overline{B})\\) und \\(P(\\overline{A} \\cap B)\\)?', felder: felder([['P(A \\cap \\overline{B}) =', an], ['P(\\overline{A} \\cap B) =', nb]]), tipps: ['Zeile \\(A\\) ergibt \\(P(A)\\), Spalte \\(B\\) ergibt \\(P(B)\\).'], loesung: `\\(${f(pa)} - ${f(ab)} = ${f(an)},\\quad ${f(pb)} - ${f(ab)} = ${f(nb)}\\)` }),
    S({ id: 'k', titel: 'Weder noch', frage: 'Wie groß ist \\(P(\\overline{A} \\cap \\overline{B})\\)?', felder: [W('P(\\overline{A} \\cap \\overline{B}) =', nn)], tipps: ['Alle vier inneren Felder ergeben zusammen 1.'], loesung: `\\(1 - ${f(ab)} - ${f(an)} - ${f(nb)} = ${f(nn)}\\)` }),
    S({ id: 'o', titel: 'A oder B', frage: 'Wie groß ist \\(P(A \\cup B)\\)?', felder: [W('P(A \\cup B) =', 100 - nn)], tipps: ['Additionssatz oder \\(1 - P(\\overline{A} \\cap \\overline{B})\\).'], loesung: `\\(1 - ${f(nn)} = ${f(100 - nn)}\\)` }),
  ] });
  return folge({ text: 'Gegeben sind zwei Randwerte und „weder noch“. Vervollständige die Vierfeldertafel.', tex: [`P(A) = ${f(pa)},\\quad P(B) = ${f(pb)},\\quad P(\\overline{A} \\cap \\overline{B}) = ${f(nn)}`, tafel(['?', '?', f(pa), '?', f(nn), '?', f(pb), '?', '1'])], schritte: [
    S({ id: 'r', titel: 'Randwerte', frage: 'Wie groß sind \\(P(\\overline{A})\\) und \\(P(\\overline{B})\\)?', felder: felder([['P(\\overline{A}) =', 100 - pa], ['P(\\overline{B}) =', 100 - pb]]), tipps: ['Randwert und Gegenwert ergeben 1.'], loesung: `\\(1 - ${f(pa)} = ${f(100 - pa)},\\quad 1 - ${f(pb)} = ${f(100 - pb)}\\)` }),
    S({ id: 'i', titel: 'Zwei Felder', frage: 'Wie groß sind \\(P(\\overline{A} \\cap B)\\) und \\(P(A \\cap \\overline{B})\\)?', felder: felder([['P(\\overline{A} \\cap B) =', nb], ['P(A \\cap \\overline{B}) =', an]]), tipps: ['Du kennst \\(P(\\overline{A} \\cap \\overline{B})\\). Arbeite in der Zeile und in der Spalte.'], loesung: `\\(${f(100 - pa)} - ${f(nn)} = ${f(nb)},\\quad ${f(100 - pb)} - ${f(nn)} = ${f(an)}\\)` }),
    S({ id: 'u', titel: 'Beides', frage: 'Wie groß ist \\(P(A \\cap B)\\)?', felder: [W('P(A \\cap B) =', ab)], tipps: ['Zeile \\(A\\) ergibt \\(P(A)\\).'], loesung: `\\(${f(pa)} - ${f(an)} = ${f(ab)}\\)` }),
  ] });
}

const TYPEN = { schreibweise, addition, vierfeld };
export const arten = [
  { id: 'schreibweise', titel: 'Ereignisse beschreiben' },
  { id: 'addition', titel: 'Additionssatz' },
  { id: 'vierfeld', titel: 'Vierfeldertafel' },
];
export function neueAufgabe(stufe, art) {
  return (TYPEN[art] || TYPEN[wahl(arten).id])(stufe);
}
