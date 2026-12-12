// Trainer: Pascalsches Dreieck und Binomialkoeffizienten
import { zufall } from '../gemeinsam.js';
import { folge, zahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Pascalsches Dreieck';
export const stufen = ['leicht', 'mittel', 'schwer'];
const zeile = (n) => { let r = [1]; for (let i = 0; i < n; i++) r = [1, ...r.slice(1).map((v, j) => v + r[j]), 1]; return r; };
const eintraege = (r) => r.join('\;\; ');

export function neueAufgabe(stufe) {
  if (stufe === 'leicht') {
    const n = zufall(3, 6), r = zeile(n), nx = zeile(n + 1);
    return folge({ text: `Zeile ${n} des Pascalschen Dreiecks (die oberste Zeile ist Zeile 0):`, tex: eintraege(r), schritte: [
      zahlSchritt({ id: 'z', titel: 'Nächste Zeile', frage: `Berechne die inneren Einträge von Zeile ${n + 1} (die Randeinträge sind 1).`, felder: nx.slice(1, -1).map((v, i) => ({ label: `e_${i + 1} =`, soll: v })), tipps: ['Jeder Eintrag ist die Summe der beiden Einträge darüber.'], loesung: `\\(${eintraege(nx)}\\)` }),
      zahlSchritt({ id: 's', titel: 'Summe', frage: `Wie groß ist die Summe aller Einträge von Zeile ${n + 1}?`, felder: [{ label: 'S =', soll: 2 ** (n + 1) }], tipps: ['Die Summe verdoppelt sich von Zeile zu Zeile.'], loesung: `\\(S = 2^{${n + 1}} = ${2 ** (n + 1)}\\)` }),
    ] });
  }
  if (stufe === 'mittel') {
    const n = zufall(4, 7), k = zufall(1, n - 1), r = zeile(n);
    return folge({ text: `Im Term \\((a + b)^{${n}}\\) kommt \\(a^{${n - k}} b^{${k}}\\) vor.`, tex: `(a + b)^{${n}}`, schritte: [
      zahlSchritt({ id: 'z', titel: 'Passende Zeile', frage: `Welche Zeile des Pascalschen Dreiecks liefert die Koeffizienten? (Hinweis: Zeile ${n} hat ${n + 1} Einträge.) Gib die Summe der Einträge dieser Zeile an.`, felder: [{ label: 'S =', soll: 2 ** n }], tipps: [`Zeile \\(${n}\\) gehört zu \\((a+b)^{${n}}\\).`], loesung: `Zeile ${n}: \\(${eintraege(r)}\\), Summe \\(${2 ** n}\\)` }),
      zahlSchritt({ id: 'k', titel: 'Koeffizient', frage: `Wie lautet der Koeffizient von \\(a^{${n - k}} b^{${k}}\\)?`, felder: [{ label: 'K =', soll: r[k] }], tipps: [`Der Eintrag Nummer \\(${k}\\) (von 0 gezählt) der Zeile ${n}.`], loesung: `Eintrag ${k} der Zeile ${n}: \\(${r[k]}\\) (also \\(\\binom{${n}}{${k}} = ${r[k]}\\))` }),
    ] });
  }
  const n = zufall(4, 6), k = zufall(2, n - 1), c = zufall(2, 4), r = zeile(n);
  return folge({ text: `Bestimme den Koeffizienten von \\(x^{${n - k}}\\) in der Entwicklung.`, tex: `(x + ${c})^{${n}}`, schritte: [
    zahlSchritt({ id: 'b', titel: 'Binomialkoeffizient', frage: `Lies \\(\\binom{${n}}{${k}}\\) aus dem Pascalschen Dreieck ab.`, felder: [{ label: '\\binom{n}{k} =', soll: r[k] }], tipps: [`Zeile ${n}, Eintrag ${k} (von 0 gezählt).`], loesung: `Zeile ${n}: \\(${eintraege(r)}\\) → \\(${r[k]}\\)` }),
    zahlSchritt({ id: 'p', titel: 'Potenz der Zahl', frage: `Berechne \\(${c}^{${k}}\\).`, felder: [{ label: `${c}^{${k}} =`, soll: c ** k }], tipps: [`\\(x^{${n - k}}\\) hat die Zahl \\(${c}\\) mit Exponent \\(${k}\\).`], loesung: `\\(${c}^{${k}} = ${c ** k}\\)` }),
    zahlSchritt({ id: 'k', titel: 'Koeffizient', frage: 'Multipliziere beides.', felder: [{ label: 'K =', soll: r[k] * c ** k }], tipps: ['\\(\\binom{n}{k} \\cdot c^k\\)'], loesung: `\\(${r[k]} \\cdot ${c ** k} = ${r[k] * c ** k}\\)` }),
  ] });
}
