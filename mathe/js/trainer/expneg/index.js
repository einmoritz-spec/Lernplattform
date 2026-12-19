// Trainer: negative Exponenten und wissenschaftliche Schreibweise
import { zufall, wahl, artZweig } from '../gemeinsam.js';
import { folge, zahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Zehnerpotenzen';
export const stufen = ['leicht', 'mittel', 'schwer'];
const dez = (v) => String(+v.toFixed(4)).replace('.', '{,}');

export const arten = [
  { id: 'negativ', titel: 'Negative Exponenten' },
  { id: 'wissenschaftlich', titel: 'Wissenschaftliche Schreibweise' },
  { id: 'rechnen', titel: 'Rechnen mit Zehnerpotenzen' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { negativ: 'leicht', wissenschaftlich: 'mittel', rechnen: 'schwer' }, stufe));
  if (stufe === 'leicht') {
    const a = wahl([2, 3, 4, 5, 10]), n = zufall(2, a === 10 ? 4 : 3), p = wahl([[2, 3], [3, 4], [2, 5], [4, 3]]), m = zufall(2, 3);
    return folge({ text: 'Schreibe ohne negativen Exponenten.', tex: `${a}^{-${n}}\\quad\\text{und}\\quad \\left(\\frac{${p[0]}}{${p[1]}}\\right)^{-${m}}`, schritte: [
      zahlSchritt({ id: 'n', titel: 'Negativer Exponent', frage: `Wie groß ist \\(N\\) in \\(${a}^{-${n}} = \\frac{1}{N}\\)?`, felder: [{ label: 'N =', soll: a ** n }], tipps: ['\\(a^{-n} = \\frac{1}{a^n}\\)'], loesung: `\\(${a}^{-${n}} = \\frac{1}{${a}^${n}} = \\frac{1}{${a ** n}}\\)` }),
      zahlSchritt({ id: 'b', titel: 'Bruch hoch minus', frage: `Berechne \\(\\left(\\frac{${p[0]}}{${p[1]}}\\right)^{-${m}}\\) als Bruch \\(\\frac{Z}{Nn}\\).`, felder: [{ label: 'Z =', soll: p[1] ** m }, { label: 'Nn =', soll: p[0] ** m }], tipps: ['Bruch umdrehen, dann Exponent positiv.'], loesung: `\\(\\left(\\frac{${p[1]}}{${p[0]}}\\right)^{${m}} = \\frac{${p[1] ** m}}{${p[0] ** m}}\\)` }),
    ] });
  }
  if (stufe === 'mittel') {
    const mant = wahl([1.2, 2.5, 3.6, 4.5, 5, 7.8, 9.1]), e = wahl([-7, -6, -5, -4, -3, 3, 4, 5, 6, 8]);
    const ziffern = String(mant).replace('.', '');
    const txt = e < 0 ? '0{,}' + '0'.repeat(-e - 1) + ziffern : (ziffern + '0'.repeat(Math.max(0, e - (ziffern.length - 1)))).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
    return folge({ text: 'Schreibe in wissenschaftlicher Schreibweise \\(m \\cdot 10^n\\) mit \\(1 \\le m \\lt 10\\).', tex: txt, schritte: [
      zahlSchritt({ id: 'm', titel: 'Mantisse', frage: 'Welche Zahl \\(m\\) zwischen 1 und 10 entsteht?', felder: [{ label: 'm =', soll: mant }], tipps: ['Das Komma hinter die erste Ziffer ungleich 0 setzen.'], loesung: `\\(m = ${dez(mant)}\\)` }),
      zahlSchritt({ id: 'e', titel: 'Exponent', frage: 'Um wie viele Stellen wurde das Komma verschoben? Gib den Exponenten \\(n\\) an.', felder: [{ label: 'n =', soll: e }], tipps: ['Kleine Zahlen: negativer Exponent, große Zahlen: positiver.'], loesung: `\\(${txt} = ${dez(mant)} \\cdot 10^{${e}}\\)` }),
    ] });
  }
  const m1 = zufall(2, 9), m2 = zufall(2, 9), e1 = zufall(-6, 6), e2 = zufall(-6, 6);
  const M = m1 * m2, E = e1 + e2, norm = M >= 10, m = norm ? M / 10 : M, e = norm ? E + 1 : E;
  const f = (x) => (x < 0 ? `(${x})` : x);
  return folge({ text: 'Berechne und gib das Ergebnis in wissenschaftlicher Schreibweise an.', tex: `(${m1} \\cdot 10^{${e1}}) \\cdot (${m2} \\cdot 10^{${e2}})`, schritte: [
    zahlSchritt({ id: 'p', titel: 'Mantissen und Exponenten', frage: 'Multipliziere die Zahlen und addiere die Exponenten: \\(M \\cdot 10^{E}\\).', felder: [{ label: 'M =', soll: M }, { label: 'E =', soll: E }], tipps: ['\\(10^a \\cdot 10^b = 10^{a+b}\\)'], loesung: `\\(${m1} \\cdot ${m2} = ${M}\\), \\(${e1} + ${f(e2)} = ${E}\\)` }),
    zahlSchritt({ id: 'n', titel: 'Normieren', frage: 'Schreibe mit \\(1 \\le m \\lt 10\\).', felder: [{ label: 'm =', soll: m }, { label: 'n =', soll: e }], tipps: norm ? ['\\(M\\) ist 10 oder größer: Komma um eine Stelle nach links, Exponent um 1 erhöhen.'] : ['Hier ist schon \\(1 \\le M \\lt 10\\).'], loesung: `\\(${dez(m)} \\cdot 10^{${e}}\\)` }),
  ] });
}
