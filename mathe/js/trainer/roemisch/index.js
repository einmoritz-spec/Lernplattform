// Trainer: Römische Zahlen
import { zufall, mischen, artZweig } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Römische Zahlen';
export const stufen = ['leicht', 'mittel', 'schwer'];
const TAB = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
export const roemisch = (n) => TAB.reduce((s, [w, z]) => { while (n >= w) { s += z; n -= w; } return s; }, '');
const optionen = (n) => {
  const kand = [n, n + 1, n - 1, n + 4, n - 4, n + 10, n - 10, n + 5, n - 5].filter((v) => v > 0);
  const einzig = [...new Set(kand.map(roemisch))];
  const richtig = roemisch(n);
  return mischen([richtig, ...mischen(einzig.filter((x) => x !== richtig)).slice(0, 3)]).map((t) => ({ id: t, text: t }));
};
const erklaere = (n) => TAB.reduce((l, [w, z]) => { while (n >= w) { l.push(`${z} = ${w}`); n -= w; } return l; }, []).join(', ');

function neueAufgabeStufe(stufe) {
  if (stufe === 'leicht') {
    const n = zufall(4, 39), r = roemisch(n);
    return folge({ text: 'Lies die römische Zahl.', tex: `\\text{${r}}`, schritte: [
      zahlSchritt({ id: 'z', titel: 'In die Dezimalzahl übersetzen', frage: 'Welche Zahl ist das?', felder: [{ label: '\\text{Zahl} =', soll: n }], tipps: ['I = 1, V = 5, X = 10. Steht ein kleinerer Wert vor einem größeren, wird er abgezogen (IV = 4).'], loesung: `\\(${erklaere(n)}\\) → \\(${n}\\)` }),
      auswahlSchritt({ id: 'v', titel: 'Vorgänger', frage: `Wie heißt die Zahl davor (${n - 1}) römisch?`, optionen: optionen(n - 1), soll: roemisch(n - 1), tipps: ['Gehe Schritt für Schritt vor.'], loesung: `\\(${n - 1} =\\) ${roemisch(n - 1)}` }),
    ] });
  }
  if (stufe === 'mittel') {
    const n = zufall(40, 999), r = roemisch(n);
    return folge({ text: `Schreibe \\(${n}\\) als römische Zahl.`, schritte: [
      auswahlSchritt({ id: 'r', titel: 'Römische Zahl', frage: `Welche Schreibweise ist richtig für \\(${n}\\)?`, optionen: optionen(n), soll: r, tipps: ['Von den großen Werten (M, D, C, L, X, V, I) nach vorn zu den kleinen. Nie mehr als dreimal dasselbe Zeichen hintereinander.'], loesung: `\\(${n}\\): ${erklaere(n)} → ${r}` }),
      zahlSchritt({ id: 'a', titel: 'Anzahl der Zeichen', frage: 'Aus wie vielen Buchstaben besteht die Zahl?', felder: [{ label: '\\text{Anzahl} =', soll: r.length }], tipps: ['Zähle die Buchstaben.'], loesung: `${r} hat ${r.length} Zeichen.` }),
    ] });
  }
  const a = zufall(14, 189), b = zufall(14, 189), s = a + b;
  return folge({ text: 'Berechne die Summe der römischen Zahlen.', tex: `\\text{${roemisch(a)}} + \\text{${roemisch(b)}}`, schritte: [
    zahlSchritt({ id: 'a', titel: 'Übersetzen', frage: 'Gib beide Zahlen als Dezimalzahlen an.', felder: [{ label: '\\text{erste} =', soll: a }, { label: '\\text{zweite} =', soll: b }], tipps: ['Jede Zahl einzeln übersetzen.'], loesung: `${roemisch(a)} = ${a}, ${roemisch(b)} = ${b}` }),
    zahlSchritt({ id: 's', titel: 'Addieren', frage: 'Wie groß ist die Summe?', felder: [{ label: '\\text{Summe} =', soll: s }], tipps: ['Normal addieren.'], loesung: `\\(${a} + ${b} = ${s}\\)` }),
    auswahlSchritt({ id: 'r', titel: 'Zurück ins Römische', frage: `Wie schreibt man \\(${s}\\) römisch?`, optionen: optionen(s), soll: roemisch(s), tipps: ['Größte Werte zuerst.'], loesung: `\\(${s}\\) = ${roemisch(s)}` }),
  ] });
}

// Aufgabenarten: jede Art entspricht einem Aufgabentyp (bisher über die Stufe gewählt)
export const arten = [
  { id: 'lesen', titel: 'Römische Zahlen lesen' },
  { id: 'schreiben', titel: 'Römisch schreiben' },
  { id: 'rechnen', titel: 'Römisch rechnen' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { lesen: 'leicht', schreiben: 'mittel', rechnen: 'schwer' }, stufe));
  return neueAufgabeStufe(stufe);
}
