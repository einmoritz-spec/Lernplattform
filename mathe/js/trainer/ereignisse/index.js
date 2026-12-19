// Trainer: Ereignisse verknüpfen – Gegenereignis, und, oder, Additionssatz, Vierfeldertafel
import { wahl, zufall, mischen, artZweig } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';
import { B as Br } from '../../core/bruch.js';

export const titel = 'Ereignisse verknüpfen';
export const stufen = ['leicht', 'mittel', 'schwer'];
const T = (z, n) => Br(z, n).tex();
const EIG = [
  ['gerade', (x) => x % 2 === 0], ['ungerade', (x) => x % 2 === 1], ['Primzahl', (x) => [2, 3, 5, 7, 11, 13, 17, 19].includes(x)],
  ['durch 3 teilbar', (x) => x % 3 === 0], ['größer als {g}', null], ['kleiner als {g}', null],
];
function ereignis(N, ohne) {
  for (;;) {
    const [n, f0] = wahl(EIG.filter((e) => e[0] !== ohne)), g = zufall(2, N - 2);
    const f = f0 || (n.startsWith('größer') ? (x) => x > g : (x) => x < g);
    const m = Array.from({ length: N }, (_, i) => i + 1).filter(f);
    if (m.length && m.length < N) return { name: n.replace('{g}', g), m, roh: n };
  }
}
const menge = (m) => `\\{${m.join(';\\,')}\\}`;

function neueAufgabeStufe(stufe) {
  const N = stufe === 'leicht' ? 6 : wahl([10, 12, 20]), A = ereignis(N), B = ereignis(N, A.roh);
  const und = A.m.filter((x) => B.m.includes(x)), oder = [...new Set([...A.m, ...B.m])].sort((a, b) => a - b);
  const geg = `\\text{Zufallszahl aus } 1, \\dots, ${N}:\\quad A: \\text{${A.name}},\\quad B: \\text{${B.name}}`;
  if (stufe === 'leicht') {
    const nicht = Array.from({ length: N }, (_, i) => i + 1).filter((x) => !A.m.includes(x));
    const sym = mischen([['\\overline{A}', 'nicht A'], ['A \\cap B', 'A und B'], ['A \\cup B', 'A oder B (oder beide)']]);
    const [s] = sym;
    return folge({ text: 'Ein Würfel wird geworfen.', tex: geg, schritte: [
      auswahlSchritt({ id: 'z', titel: 'Schreibweise', frage: `Was bedeutet \\(${s[0]}\\)?`, optionen: sym.map((x) => ({ id: x[1], text: x[1] })), soll: s[1], tipps: ['\\(\\cap\\): beide zugleich, \\(\\cup\\): mindestens eins, Strich: Gegenteil.'], loesung: `\\(${s[0]}\\): ${s[1]}` }),
      zahlSchritt({ id: 'g', titel: 'Gegenereignis', frage: `\\(A = ${menge(A.m)}\\). Wie viele Ergebnisse hat \\(\\overline{A}\\) und wie groß ist \\(P(\\overline{A})\\)?`, felder: [{ label: '|\\overline{A}| =', soll: nicht.length }, { label: 'P(\\overline{A}) =', soll: nicht.length / N, tol: 0.006 }], tipps: ['\\(P(\\overline{A}) = 1 - P(A)\\) – als Bruch eingeben, z. B. 1/2.'], loesung: `\\(\\overline{A} = ${menge(nicht)}\\), \\(P(\\overline{A}) = ${T(nicht.length, N)}\\)` }),
      zahlSchritt({ id: 'u', titel: 'A und B', frage: 'Wie groß ist \\(P(A \\cap B)\\)?', felder: [{ label: 'P(A \\cap B) =', soll: und.length / N, tol: 0.006 }], tipps: [`\\(B = ${menge(B.m)}\\). Welche Zahlen liegen in beiden?`], loesung: `\\(A \\cap B = ${und.length ? menge(und) : '\\emptyset'}\\), \\(P = ${T(und.length, N)}\\)` }),
    ] });
  }
  if (stufe === 'mittel') {
    return folge({ text: 'Eine Zahl wird zufällig gezogen (alle gleich wahrscheinlich).', tex: geg, schritte: [
      zahlSchritt({ id: 'ab', titel: 'Einzelwahrscheinlichkeiten', frage: 'Bestimme \\(P(A)\\), \\(P(B)\\) und \\(P(A \\cap B)\\).', felder: [{ label: 'P(A) =', soll: A.m.length / N, tol: 0.006 }, { label: 'P(B) =', soll: B.m.length / N, tol: 0.006 }, { label: 'P(A \\cap B) =', soll: und.length / N, tol: 0.006 }], tipps: ['Anzahl der günstigen Ergebnisse durch \\(' + N + '\\). Bruch eingeben, z. B. 3/10.'], loesung: `\\(P(A) = ${T(A.m.length, N)}\\), \\(P(B) = ${T(B.m.length, N)}\\), \\(P(A \\cap B) = ${T(und.length, N)}\\)` }),
      zahlSchritt({ id: 'o', titel: 'Additionssatz', frage: 'Berechne \\(P(A \\cup B)\\).', felder: [{ label: 'P(A \\cup B) =', soll: oder.length / N, tol: 0.006 }], tipps: ['\\(P(A \\cup B) = P(A) + P(B) - P(A \\cap B)\\) – sonst zählt die Schnittmenge doppelt.'], loesung: `\\(${T(A.m.length, N)} + ${T(B.m.length, N)} - ${T(und.length, N)} = ${T(oder.length, N)}\\)` }),
    ] });
  }
  const pa = wahl([0.3, 0.4, 0.5, 0.6]), pb = wahl([0.2, 0.3, 0.5, 0.7]), pab = Math.round(Math.min(pa, pb) * 10 * wahl([0.2, 0.4, 0.5, 0.6])) / 10;
  const r = (v) => Math.round(v * 100) / 100, f = (v) => String(r(v)).replace('.', '{,}');
  return folge({ text: 'Vervollständige die Vierfeldertafel.', tex: `P(A) = ${f(pa)},\\quad P(B) = ${f(pb)},\\quad P(A \\cap B) = ${f(pab)}`, schritte: [
    zahlSchritt({ id: 'a', titel: 'A ohne B', frage: 'Wie groß ist \\(P(A \\cap \\overline{B})\\)?', felder: [{ label: 'P(A \\cap \\overline{B}) =', soll: r(pa - pab), tol: 0.006 }], tipps: ['Zeile \\(A\\): \\(P(A \\cap B) + P(A \\cap \\overline{B}) = P(A)\\)'], loesung: `\\(${f(pa)} - ${f(pab)} = ${f(pa - pab)}\\)` }),
    zahlSchritt({ id: 'b', titel: 'B ohne A', frage: 'Wie groß ist \\(P(\\overline{A} \\cap B)\\)?', felder: [{ label: 'P(\\overline{A} \\cap B) =', soll: r(pb - pab), tol: 0.006 }], tipps: ['Spalte \\(B\\) summiert sich zu \\(P(B)\\).'], loesung: `\\(${f(pb)} - ${f(pab)} = ${f(pb - pab)}\\)` }),
    zahlSchritt({ id: 'k', titel: 'Weder noch', frage: 'Wie groß ist \\(P(\\overline{A} \\cap \\overline{B})\\)?', felder: [{ label: 'P(\\overline{A} \\cap \\overline{B}) =', soll: r(1 - pa - pb + pab), tol: 0.006 }], tipps: ['Alle vier Felder zusammen ergeben 1.'], loesung: `\\(1 - ${f(pa)} - ${f(pb)} + ${f(pab)} = ${f(1 - pa - pb + pab)}\\)` }),
    zahlSchritt({ id: 'o', titel: 'A oder B', frage: 'Wie groß ist \\(P(A \\cup B)\\)?', felder: [{ label: 'P(A \\cup B) =', soll: r(pa + pb - pab), tol: 0.006 }], tipps: ['Additionssatz oder \\(1 - P(\\overline{A} \\cap \\overline{B})\\).'], loesung: `\\(${f(pa + pb - pab)}\\)` }),
  ] });
}

// Aufgabenarten: jede Art entspricht einem Aufgabentyp (bisher über die Stufe gewählt)
export const arten = [
  { id: 'schreibweise', titel: 'Ereignisse beschreiben' },
  { id: 'addition', titel: 'Additionssatz' },
  { id: 'vierfeld', titel: 'Vierfeldertafel' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { schreibweise: 'leicht', addition: 'mittel', vierfeld: 'schwer' }, stufe));
  return neueAufgabeStufe(stufe);
}
